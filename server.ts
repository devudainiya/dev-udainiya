import express from "express";
import path from "path";
import fs from "fs";
import { exec } from "child_process";
import { createServer as createViteServer } from "vite";
import net from "net";
import { buildSitemapXml } from "./src/lib/seo/sitemap";
import { buildRssXml } from "./src/lib/seo/rss";
import { injectPageMeta, isAssetOrApiRequest } from "./src/lib/seo/injectMeta";

function openBrowser(url: string) {
  const openCommand = process.platform === "win32"
    ? `start "" "${url}"`
    : process.platform === "darwin"
    ? `open "${url}"`
    : `xdg-open "${url}"`;

  exec(openCommand, (error) => {
    if (error) {
      console.error("Unable to open browser automatically:", error);
    }
  });
}

function findAvailablePort(startPort: number): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once("error", (err: NodeJS.ErrnoException) => {
      if (err.code === "EADDRINUSE") {
        server.close(() => {
          resolve(findAvailablePort(startPort + 1));
        });
      } else {
        reject(err);
      }
    });

    server.once("listening", () => {
      const address = server.address();
      server.close(() => {
        if (address && typeof address === "object") {
          resolve(address.port);
        } else {
          reject(new Error("Unexpected address object while finding available port."));
        }
      });
    });

    server.listen(startPort, "0.0.0.0");
  });
}

async function startServer() {
  const app = express();
  const PORT = await findAvailablePort(3000);

  // sitemap.xml — always fresh, built from static routes + every work in
  // the share registry. Lives before the dev/prod branch since it doesn't
  // depend on Vite or the dist build.
  app.get("/sitemap.xml", (_req, res) => {
    res.set("Content-Type", "application/xml").send(buildSitemapXml());
  });

  // rss.xml — the writing feed, built from the same share registry as the
  // sitemap, so every new poem/story/article appears in it automatically.
  app.get("/rss.xml", (_req, res) => {
    res.set("Content-Type", "application/rss+xml; charset=utf-8").send(buildRssXml());
  });

  // Integrate Vite or Serve Static Production assets
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite dev server middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });

    // Inject real per-page SEO/OG/JSON-LD tags into the HTML shell for
    // every non-asset GET request before handing off to Vite's SPA
    // transform.
    app.use(async (req, res, next) => {
      if (req.method !== "GET" || isAssetOrApiRequest(req.path)) return next();

      try {
        const templatePath = path.join(process.cwd(), "index.html");
        let html = fs.readFileSync(templatePath, "utf-8");
        html = await vite.transformIndexHtml(req.originalUrl, html);
        const canonicalUrl = `${req.protocol}://${req.get("host")}${req.path}`;
        html = injectPageMeta(html, req.path, canonicalUrl);
        res.status(200).set({ "Content-Type": "text/html" }).end(html);
      } catch (error) {
        next(error);
      }
    });

    app.use(vite.middlewares);
  } else {
    console.log("Serving static production assets...");
    const distPath = path.join(process.cwd(), "dist");

    app.use(express.static(distPath));

    // Same SEO/OG/JSON-LD injection as dev, reading the already-built
    // HTML shell. Runs after static assets so real files (JS/CSS/images)
    // are served as-is and never pass through here.
    app.get("/{*path}", (req, res, next) => {
      if (isAssetOrApiRequest(req.path)) return next();
      try {
        const templatePath = path.join(distPath, "index.html");
        let html = fs.readFileSync(templatePath, "utf-8");
        const canonicalUrl = `${req.protocol}://${req.get("host")}${req.path}`;
        html = injectPageMeta(html, req.path, canonicalUrl);
        res.status(200).set({ "Content-Type": "text/html" }).end(html);
      } catch (error) {
        next(error);
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    const localUrl = `http://localhost:${PORT}`;
    console.log(`Server running at ${localUrl}`);
    openBrowser(localUrl);
  }).on("error", (err: NodeJS.ErrnoException) => {
    if (err.code === "EADDRINUSE") {
      console.error(`Port ${PORT} is already in use. Please stop the other process or use a different port.`);
    } else {
      console.error("Server listen error:", err);
    }
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error);
});
