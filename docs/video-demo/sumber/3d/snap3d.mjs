import { chromium } from "playwright-core"; import fs from "node:fs";
const times = process.argv[2].split(",").map(Number);
const b = await chromium.launch({ channel: "msedge", headless: true, args: ["--enable-gpu", "--use-angle=d3d11", "--ignore-gpu-blocklist"] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on("console", (m) => { if (m.type() === "error" && !m.text().includes("404")) console.log("PAGE", m.text()); });
p.on("pageerror", (e) => console.log("PAGEERR", e.message));
p.on("requestfailed", (r) => console.log("FAIL", r.url()));
p.on("response", (r) => { if (r.status() >= 400) console.log("HTTP", r.status(), r.url()); });
await p.goto("http://localhost:3200/index.html");
await p.waitForFunction(() => window.__ready === true, null, { timeout: 120000 });
fs.mkdirSync("snaps3d", { recursive: true });
for (const t of times) { await p.evaluate((t) => window.renderAt(t), t); await p.screenshot({ path: `snaps3d/${t.toFixed(2)}.jpg`, type: "jpeg", quality: 85 }); }
await b.close();
