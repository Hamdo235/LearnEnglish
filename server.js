// Fluent Coach local server — no dependencies.
// Serves the app and forwards /api/* to Ollama on this PC, so the iPhone
// (same Wi-Fi) can use the free local AI without exposing Ollama itself.
const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");

const PORT = Number(process.env.PORT) || 8080;
const OLLAMA = { host: "127.0.0.1", port: Number(process.env.OLLAMA_PORT) || 11434 };
const ROOT = __dirname;
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".png": "image/png", ".svg": "image/svg+xml", ".json": "application/json", ".webmanifest": "application/manifest+json",
  ".md": "text/plain; charset=utf-8", ".ico": "image/x-icon",
};
const ALLOWED_API = new Set(["/api/chat", "/api/tags", "/api/generate", "/api/version"]);

function proxy(req, res) {
  const target = req.url.split("?")[0];
  if (!ALLOWED_API.has(target)) { res.writeHead(404); return res.end("not found"); }
  const up = http.request({ ...OLLAMA, path: req.url, method: req.method, headers: { "content-type": req.headers["content-type"] || "application/json" } }, (r) => {
    res.writeHead(r.statusCode || 502, { "content-type": r.headers["content-type"] || "application/json", "cache-control": "no-store" });
    r.pipe(res);
  });
  up.on("error", () => { if (!res.headersSent) res.writeHead(502, { "content-type": "application/json" }); res.end(JSON.stringify({ error: "Ollama ne répond pas. Lance l'application Ollama sur le PC." })); });
  req.pipe(up);
}

function serveStatic(req, res) {
  let rel = decodeURIComponent(req.url.split("?")[0]);
  if (rel.endsWith("/")) rel += "index.html";
  const file = path.normalize(path.join(ROOT, rel));
  if (!file.startsWith(ROOT) || path.basename(file).startsWith(".") || /server\.js$|\.bat$/i.test(file)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end("404"); }
    res.writeHead(200, { "content-type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream", "cache-control": "no-cache" });
    res.end(data);
  });
}

http.createServer((req, res) => (req.url.startsWith("/api/") ? proxy(req, res) : serveStatic(req, res)))
  .listen(PORT, "0.0.0.0", () => {
    const ips = Object.values(os.networkInterfaces()).flat().filter((i) => i && i.family === "IPv4" && !i.internal).map((i) => i.address);
    console.log("\n  Fluent Coach est lancé !\n");
    console.log("  Sur ce PC      : http://localhost:" + PORT);
    ips.forEach((ip) => console.log("  Sur ton iPhone : http://" + ip + ":" + PORT + "   (même Wi-Fi)"));
    console.log("\n  Garde cette fenêtre ouverte pendant que tu utilises l'appli.\n");
  });
