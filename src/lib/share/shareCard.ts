import { ShareableWork } from "./types";
import { buildShareUrl } from "./shareContent";

/**
 * Draws a manuscript-styled share card entirely on a <canvas> (no
 * screenshot library) and resolves a downloadable PNG blob. Used for
 * "Download Share Card" and the Instagram flow.
 */
export async function generateShareCardBlob(
  work: ShareableWork,
  opts: { includeQr?: boolean } = {}
): Promise<Blob> {
  const width = 1080;
  const height = 1350; // 4:5, works well on Instagram/Pinterest

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  // Wait for the theme's serif/sans web fonts so text doesn't fall back
  // to a system font on first generation.
  try {
    await document.fonts.load('700 64px "Cinzel"');
    await document.fonts.load('400 34px "Inter"');
    await document.fonts.ready;
  } catch {
    // fonts API not available — proceed with system fallback
  }

  // ---- paper background ----
  const bg = ctx.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, "#f7f0de");
  bg.addColorStop(0.5, "#efe1bf");
  bg.addColorStop(1, "#d8ba83");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // subtle paper texture (soft mottled circles)
  const spots: [number, number, number][] = [
    [0.14, 0.18, 90],
    [0.82, 0.3, 110],
    [0.25, 0.78, 80],
    [0.9, 0.85, 100],
    [0.55, 0.5, 140],
  ];
  spots.forEach(([fx, fy, r]) => {
    const grad = ctx.createRadialGradient(
      fx * width,
      fy * height,
      0,
      fx * width,
      fy * height,
      r
    );
    grad.addColorStop(0, "rgba(148,108,54,0.06)");
    grad.addColorStop(1, "rgba(148,108,54,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  });

  // ---- gold border ----
  ctx.strokeStyle = "#b08a2e";
  ctx.lineWidth = 3;
  ctx.strokeRect(28, 28, width - 56, height - 56);
  ctx.strokeStyle = "rgba(176,138,46,0.4)";
  ctx.lineWidth = 1;
  ctx.strokeRect(42, 42, width - 84, height - 84);

  const ink = "#2a2015";
  const gold = "#8a6e2f";
  const centerX = width / 2;

  // ---- category label ----
  ctx.fillStyle = gold;
  ctx.font = "600 26px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.letterSpacing = "6px";
  ctx.fillText(work.category.toUpperCase(), centerX, 190);
  ctx.letterSpacing = "0px";

  // ---- title (wraps, centered) ----
  ctx.fillStyle = ink;
  ctx.font = "700 68px Cinzel, serif";
  const titleLines = wrapText(ctx, work.title, width - 220);
  let y = 300;
  titleLines.forEach((line) => {
    ctx.fillText(line, centerX, y);
    y += 82;
  });

  // ---- divider ----
  y += 24;
  ctx.strokeStyle = "#c7a26a";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(centerX - 70, y);
  ctx.lineTo(centerX + 70, y);
  ctx.stroke();

  // ---- excerpt (quote) ----
  y += 90;
  ctx.font = "italic 400 40px Inter, serif";
  const quote = `"${work.excerpt.trim()}"`;
  const quoteLines = wrapText(ctx, quote, width - 260);
  quoteLines.slice(0, 6).forEach((line) => {
    ctx.fillText(line, centerX, y);
    y += 58;
  });

  // ---- author ----
  y = height - 300;
  ctx.font = "600 34px Cinzel, serif";
  ctx.fillStyle = gold;
  ctx.fillText(`— ${work.author}`, centerX, y);

  // ---- site branding ----
  ctx.font = "500 26px Inter, sans-serif";
  ctx.fillStyle = "rgba(42,32,21,0.55)";
  ctx.fillText("Lekhani · www.devudainiya.com", centerX, height - 200);

  // ---- optional QR code (loaded from a public QR image API at draw time) ----
  if (opts.includeQr) {
    try {
      const url = buildShareUrl(work);
      const qrImg = await loadImage(
        `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=0&data=${encodeURIComponent(
          url
        )}`
      );
      const qrSize = 200;
      ctx.drawImage(qrImg, centerX - qrSize / 2, height - 170, qrSize, qrSize);
    } catch {
      // QR is optional per spec — fail silently if offline / blocked
    }
  }

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Failed to render share card"));
    }, "image/png");
  });
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
