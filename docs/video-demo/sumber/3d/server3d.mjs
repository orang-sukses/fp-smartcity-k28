import http from "node:http"; import fs from "node:fs"; import path from "node:path";
const ROOT = process.cwd();
const MAP = [["/three/", "node_modules/three/"], ["/frames/", "frames/"], ["/", "stage/"]];
const TYPES = { ".js": "text/javascript", ".html": "text/html", ".json": "application/json", ".jpg": "image/jpeg", ".woff2": "font/woff2" };
http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split("?")[0]);
  const [pre, dir] = MAP.find(([p]) => u.startsWith(p));
  let f = path.join(ROOT, dir, u.slice(pre.length) || "index.html");
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream", "cache-control": "max-age=3600" }); res.end(d); });
}).listen(3200, () => console.log("stage on 3200"));
