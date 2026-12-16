// node render3d.mjs <t0> <t1> <out.mp4> [snapTimes]
import { chromium } from "playwright-core"; import { spawn } from "node:child_process"; import fs from "node:fs";
const [t0, t1] = [parseFloat(process.argv[2]), parseFloat(process.argv[3])]; const out = process.argv[4];
const SNAP = new Set((process.argv[5] || "").split(",").filter(Boolean).map((x) => Math.round(parseFloat(x) * 60)));
const b = await chromium.launch({ channel: "msedge", headless: true, args: ["--enable-gpu", "--use-angle=d3d11", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on("console", (m) => { if (m.type() === "error") console.log("PAGE", m.text()); });
p.on("pageerror", (e) => console.log("PAGEERR", e.message));
await p.goto("http://localhost:3200/index.html");
await p.waitForFunction(() => window.__ready === true, null, { timeout: 120000 });
const cdp = await p.context().newCDPSession(p);
const ff = spawn("ffmpeg", ["-y", "-v", "error", "-f", "image2pipe", "-framerate", "60", "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "15", "-pix_fmt", "yuv420p", "-r", "60", out], { stdio: ["pipe", "inherit", "inherit"] });
fs.mkdirSync("snaps3d", { recursive: true });
const f0 = Math.round(t0 * 60), f1 = Math.round(t1 * 60); const st = Date.now();
for (let f = f0; f < f1; f++) {
  await p.evaluate((t) => window.renderAt(t), f / 60);
  const s = await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 93, optimizeForSpeed: true });
  const buf = Buffer.from(s.data, "base64");
  if (SNAP.has(f)) fs.writeFileSync(`snaps3d/${(f / 60).toFixed(2)}.jpg`, buf);
  if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
  if ((f - f0) % 300 === 0) console.log(`${t0}-${t1}: ${f - f0}/${f1 - f0} ${((Date.now() - st) / (f - f0 + 1)).toFixed(0)}ms/f`);
}
ff.stdin.end(); await new Promise((r) => ff.on("close", r)); await b.close(); console.log("DONE", out);
