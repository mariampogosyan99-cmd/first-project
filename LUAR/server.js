/*
 * LUAR — տեղական սերվեր (localhost:4000)
 * ------------------------------------------------------------
 * Գործարկում․  node server.js
 * Հետո բացեք․  http://localhost:4000
 * Կանգնեցնել․  Ctrl + C
 *
 * Լրացուցիչ ծրագրեր կամ փաթեթներ պետք չեն՝ միայն Node.js։
 */
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT) || 4000;
const ROOT = __dirname;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

// Այս ֆայլերը/թղթապանակները չեն տրվում բրաուզերին
const BLOCKED = ["_originals", "server.js", ".gitignore"];

const server = http.createServer((req, res) => {
  let urlPath;
  try {
    urlPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch (e) {
    res.writeHead(400); return res.end("Bad request");
  }
  if (urlPath.endsWith("/")) urlPath += "index.html";

  const file = path.normalize(path.join(ROOT, urlPath));
  const rel = path.relative(ROOT, file);
  if (rel.startsWith("..") || path.isAbsolute(rel) || BLOCKED.some((b) => rel === b || rel.startsWith(b + path.sep))) {
    res.writeHead(403); return res.end("Forbidden");
  }

  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("404 — Էջը չի գտնվել");
    }
    res.writeHead(200, {
      "Content-Type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-cache"
    });
    res.end(data);
  });
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`Port ${PORT}-ը զբաղված է։ Փակեք մյուս սերվերը կամ գործարկեք այլ port-ով (PowerShell)՝ $env:PORT=4001; node server.js`);
  } else {
    console.error(err);
  }
  process.exit(1);
});

server.listen(PORT, "localhost", () => {
  console.log(`LUAR կայքը աշխատում է․ http://localhost:${PORT}`);
});
