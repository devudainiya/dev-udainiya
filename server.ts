import express from "express";
import path from "path";
import fs from "fs";
import { exec } from "child_process";
import { createServer as createViteServer } from "vite";
import net from "net";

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

  // Body parsing middleware
  app.use(express.json());

  // Subscription API Endpoint
  app.post("/api/subscribe", async (req, res) => {
    try {
      const { email } = req.body;
      
      if (!email || typeof email !== "string" || !email.includes("@")) {
        return res.status(400).json({ 
          success: false, 
          error: "Invalid email address. Please enter a valid email." 
        });
      }

      const cleanEmail = email.trim().toLowerCase();
      
      // Ensure the storage path exists
      const dataDir = path.join(process.cwd(), "data");
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }

      const filePath = path.join(dataDir, "subscriptions.json");
      let subscriptions: Array<{ email: string; date: string }> = [];

      if (fs.existsSync(filePath)) {
        try {
          const fileContent = fs.readFileSync(filePath, "utf-8");
          subscriptions = JSON.parse(fileContent);
        } catch (parseError) {
          console.error("Error parsing subscriptions.json, resetting to empty array", parseError);
          subscriptions = [];
        }
      }

      // Check if email already exists
      const alreadySubscribed = subscriptions.some(sub => sub.email === cleanEmail);
      if (alreadySubscribed) {
        return res.status(200).json({ 
          success: true, 
          message: "You are already on the waiting list! Thank you." 
        });
      }

      // Add new subscription
      subscriptions.push({
        email: cleanEmail,
        date: new Date().toISOString()
      });

      fs.writeFileSync(filePath, JSON.stringify(subscriptions, null, 2), "utf-8");
      console.log(`New subscriber added: ${cleanEmail}`);

      return res.status(201).json({ 
        success: true, 
        message: "Successfully joined the waiting list!" 
      });
    } catch (error) {
      console.error("Subscription error:", error);
      return res.status(500).json({ 
        success: false, 
        error: "An unexpected server error occurred. Please try again." 
      });
    }
  });

  // Serve subscriptions list (helpful for testing or visual feedback in dev)
  app.get("/api/subscriptions", (req, res) => {
    const filePath = path.join(process.cwd(), "data", "subscriptions.json");
    if (fs.existsSync(filePath)) {
      try {
        const fileContent = fs.readFileSync(filePath, "utf-8");
        return res.json({ success: true, subscriptions: JSON.parse(fileContent) });
      } catch (err) {
        return res.status(500).json({ success: false, error: "Failed to read database." });
      }
    }
    return res.json({ success: true, subscriptions: [] });
  });

  // Integrate Vite or Serve Static Production assets
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite dev server middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving static production assets...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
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
