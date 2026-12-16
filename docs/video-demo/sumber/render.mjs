// Render deterministik 60 fps per scene: node render.mjs <sceneName> <out.mp4>
import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import { SCENES } from "./scenes.mjs";

const FPS = 60;
const W = 1920, H = 1080;
const BASE = "http://localhost:3100";
const name = process.argv[2];
const outFile = process.argv[3];
const S = SCENES[name];
if (!S) throw new Error("scene? " + name);

const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ---------------------------------------------------------------- page-side stage
const STAGE = `
(() => {
  const st = document.createElement('style');
  st.textContent = 'html{scroll-behavior:auto!important} ::-webkit-scrollbar{display:none} *{caret-color:transparent}';
  const addSt = () => (document.head||document.documentElement).appendChild(st);
  if (document.documentElement) addSt(); else document.addEventListener('DOMContentLoaded', addSt);
  window.__find = (q) => {
    let els = [...document.querySelectorAll(q.css || '*')];
    if (q.text) els = els.filter(e => { const t = (e.innerText || e.textContent || '').replace(/\\s+/g,' ').trim(); return q.exact ? t === q.text : t.includes(q.text); });
    if (q.text && !q.css) els = els.filter(e => ![...e.children].some(c => els.includes(c)));
    els = els.filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
    const e = q.last ? els[els.length - 1] : els[q.nth || 0];
    if (!e) return null;
    const r = e.getBoundingClientRect();
    return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height };
  };
  window.__anim = (dt) => {
    for (const a of document.getAnimations()) {
      if (a.__own) continue;
      if (!a.__v) { a.__v = 1; a.pause(); a.__t = a.currentTime || 0; }
      a.__t += dt; try { a.currentTime = a.__t; } catch(e) {}
    }
  };
  window.__ui = (s) => {
    let root = document.getElementById('__ui');
    if (!root) {
      root = document.createElement('div'); root.id = '__ui';
      root.innerHTML = \`
      <div id="__cur" style="position:fixed;z-index:2147483647;left:0;top:0;width:26px;height:26px;pointer-events:none;transform:translate(-4px,-3px)">
        <svg width="26" height="26" viewBox="0 0 26 26"><path d="M3 2 L3 21 L8.2 16.4 L11.6 24 L15 22.5 L11.7 15 L19 15 Z" fill="#0f172a" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg>
      </div>
      <div id="__rip" style="position:fixed;z-index:2147483646;left:0;top:0;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;border:3px solid #059669;background:rgba(5,150,105,.12);pointer-events:none;opacity:0"></div>
      <div id="__ov" style="position:fixed;z-index:2147483647;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0;pointer-events:none;overflow:hidden">
        <div id="__lt" style="position:absolute;left:96px;bottom:92px;display:flex;align-items:stretch;opacity:0">
          <div style="width:5px;background:#059669;border-radius:3px"></div>
          <div id="__ltbox" style="background:rgba(15,23,42,.94);padding:18px 30px 20px 26px;border-radius:0 14px 14px 0;box-shadow:0 18px 50px rgba(15,23,42,.28);backdrop-filter:blur(8px);overflow:hidden">
            <div id="__ltk" style="font-family:var(--font-mono),monospace;font-size:15px;letter-spacing:.22em;color:#34d399;text-transform:uppercase"></div>
            <div id="__ltt" style="font-family:var(--font-serif),Georgia,serif;font-size:42px;line-height:1.08;color:#fff;margin-top:6px;white-space:nowrap"></div>
            <div id="__lts" style="font-family:var(--font-sans),sans-serif;font-size:19px;color:#cbd5e1;margin-top:8px;white-space:nowrap"></div>
          </div>
        </div>
      </div>\`;
      document.body.appendChild(root);
    }
    const cur = document.getElementById('__cur'), rip = document.getElementById('__rip');
    cur.style.opacity = s.cur ? s.cur.o : 0;
    if (!s.cur) rip.style.opacity = 0;
    if (s.cur) { cur.style.left = s.cur.x + 'px'; cur.style.top = s.cur.y + 'px';
      const k = s.cur.press; cur.style.transform = 'translate(-4px,-3px) scale(' + (1 - 0.18 * k) + ')';
      rip.style.left = s.cur.x + 'px'; rip.style.top = s.cur.y + 'px';
      const r = s.cur.rip; rip.style.opacity = r > 0 && r < 1 ? (1 - r) : 0; rip.style.transform = 'scale(' + (0.4 + 1.6 * r) + ')'; }
    const ov = document.getElementById('__ov');
    ov.style.left = s.clip.vx + 'px'; ov.style.top = s.clip.vy + 'px'; ov.style.transform = 'scale(' + (1 / s.clip.z) + ')';
    const lt = document.getElementById('__lt');
    if (s.lt) {
      document.getElementById('__ltk').textContent = s.lt.k;
      document.getElementById('__ltt').textContent = s.lt.t;
      document.getElementById('__lts').textContent = s.lt.s;
      lt.style.opacity = s.lt.o; lt.style.transform = 'translateX(' + (-28 * (1 - s.lt.o)) + 'px)';
      document.getElementById('__ltbox').style.clipPath = 'inset(0 ' + (100 - 100 * s.lt.w) + '% 0 0)';
    } else lt.style.opacity = 0;
  };
})();`;

// ---------------------------------------------------------------- main
const browser = await chromium.launch({ channel: "msedge", headless: true });
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
await ctx.addInitScript(STAGE);
await page.clock.install();
await page.goto(BASE + (S.route || "/"), { waitUntil: "load", timeout: 90000 });
await page.waitForTimeout(2500);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
const cdp = await ctx.newCDPSession(page);

if (S.card) {
  await page.evaluate(S.card.setup);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
}
await page.clock.pauseAt(new Date(Date.now() + 2000));

const dur = S.end - S.start + (S.tail ?? 0.3);
const N = Math.round(dur * FPS);

const ff = spawn("ffmpeg", ["-y", "-v", "error", "-f", "image2pipe", "-framerate", String(FPS), "-i", "-",
  "-vf", `scale=${W}:${H}:flags=lanczos,format=yuv420p`, "-c:v", "libx264", "-preset", "medium", "-crf", "15",
  "-r", String(FPS), outFile], { stdio: ["pipe", "inherit", "inherit"] });

// state
const resolve = async (q) => (typeof q === "number" ? q : await page.evaluate((q) => window.__find(q), q));
let cam = { s: S.scroll0 ?? 0, z: S.z0 ?? 1, fx: 960, fy: null }; // fx/fy dalam koordinat dokumen
if (typeof cam.s === "object") { const r = await resolve(cam.s.el); cam.s = Math.max(0, r.y - cam.s.at); }
cam.fy = cam.s + 540;
if (S.focus0) { const r = await resolve(S.focus0); cam.fx = r.x + r.w / 2; cam.fy = r.y + r.h / 2; }
let camMove = null;
let cur = { x: 1180, y: cam.s + 760, o: 0 }; let curMove = null; let lastClick = -9, lastPress = -9;
let mouseAt = null;
const evs = (S.events || []).map((e) => ({ ...e, t: e.t - S.start, done: false })).sort((a, b) => a.t - b.t);
const lts = (process.env.NOLT ? [] : (S.lt || [])).map((l) => ({ ...l, t0: l.t0 - S.start, t1: l.t1 - S.start }));

async function startCam(e) {
  const from = { ...cam };
  const to = { ...cam };
  if (e.scroll !== undefined) {
    if (typeof e.scroll === "number") to.s = e.scroll;
    else { const r = await resolve(e.scroll.el); to.s = Math.max(0, r.y - e.scroll.at); }
    const maxS = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    to.s = clamp(to.s, 0, maxS);
  }
  if (e.z !== undefined) to.z = e.z;
  if (e.focus) { const r = await resolve(e.focus); to.fx = r.x + r.w / 2 + (e.dx || 0); to.fy = r.y + r.h / 2 + (e.dy || 0); }
  else if (e.scroll !== undefined || e.z === 1) { to.fx = 960; to.fy = to.s + 540; }
  camMove = { t0: e.t, t1: e.t + e.d, from, to };
}
async function startCur(e) {
  const r = await resolve(e.to);
  curMove = { t0: e.t, t1: e.t + e.d, from: { ...cur }, to: { x: r.x + r.w * (e.ax ?? 0.5), y: r.y + r.h * (e.ay ?? 0.5) } };
  cur.o = 1;
}

const t0 = Date.now();
const fsm = await import("node:fs"); fsm.mkdirSync("snaps", { recursive: true });
const SNAP = new Set((process.env.SNAP || "").split(",").filter(Boolean).map((x) => Math.round((parseFloat(x) - S.start) * FPS)));
for (let i = 0; i < N; i++) {
  const t = i / FPS;
  for (const e of evs) {
    if (e.done || e.t > t) continue;
    e.done = true;
    if (e.cam) await startCam(e.cam.d ? { ...e.cam, t: e.t } : { ...e.cam, d: 1.2, t: e.t });
    if (e.cur) await startCur({ ...e.cur, t: e.t });
    if (e.curHide) cur.o = 0;
    if (e.click) {
      lastClick = t; lastPress = t;
      const vx = cur.x, vy = cur.y - cam.s;
      if (e.click === "mouse") await page.mouse.click(vx, vy);
      else if (e.click === "ripple") { /* hanya efek visual */ }
      else await page.evaluate((q) => { const r = window.__find(q); if (!r) return; const el = document.elementFromPoint(r.x - scrollX + r.w / 2, r.y - scrollY + r.h / 2); (el.closest('button,label,a,input') || el).click(); }, e.click);
    }
    if (e.check) await page.evaluate((q) => { const r = window.__find(q); const lab = document.elementFromPoint(r.x - scrollX + r.w / 2, r.y - scrollY + r.h / 2).closest('label'); const inp = lab && lab.querySelector('input'); if (inp && !inp.checked) inp.click(); }, e.check);
    if (e.type) {
      const { sel, text, d } = e.type;
      const per = d / text.length;
      text.split("").forEach((ch, k) => evs.push({ t: e.t + k * per, done: false, typeChar: { sel, value: text.slice(0, k + 1) } }));
      evs.sort((a, b) => a.t - b.t);
    }
    if (e.typeChar) await page.evaluate(({ sel, value }) => {
      const el = document.querySelector(sel); const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      set.call(el, value); el.dispatchEvent(new Event('input', { bubbles: true })); }, e.typeChar);
    if (e.js) await page.evaluate(e.js);
  }
  // camera
  if (camMove) {
    const p = ease(clamp((t - camMove.t0) / (camMove.t1 - camMove.t0), 0, 1));
    for (const k of ["s", "z", "fx", "fy"]) cam[k] = camMove.from[k] + (camMove.to[k] - camMove.from[k]) * p;
    if (p >= 1) camMove = null;
  }
  if (curMove) {
    const p = ease(clamp((t - curMove.t0) / (curMove.t1 - curMove.t0), 0, 1));
    cur.x = curMove.from.x + (curMove.to.x - curMove.from.x) * p;
    cur.y = curMove.from.y + (curMove.to.y - curMove.from.y) * p;
    if (p >= 1) curMove = null;
  }
  const z = cam.z, cw = W / z, ch = H / z;
  const vx = clamp(cam.fx - cw / 2, 0, W - cw);
  const vy = clamp(cam.fy - cam.s - ch / 2, 0, H - ch);
  // lower third
  let lt = null;
  for (const l of lts) if (t >= l.t0 - 0.01 && t <= l.t1 + 0.4) {
    const a = clamp((t - l.t0) / 0.45, 0, 1), b = clamp((l.t1 - t) / 0.35 + 1, 0, 1);
    lt = { k: l.k, t: l.title, s: l.sub, o: ease(Math.min(a, t > l.t1 ? 1 - clamp((t - l.t1) / 0.35, 0, 1) : 1)), w: ease(clamp((t - l.t0 - 0.1) / 0.55, 0, 1)) };
  }
  const press = clamp(1 - Math.abs(t - lastPress - 0.06) / 0.12, 0, 1);
  const rip = (t - lastClick) / 0.5;
  await page.evaluate(([s, ui, cardT, dt]) => {
    scrollTo(0, s); window.__ui(ui); window.__anim(dt);
    if (cardT !== null && window.__card) window.__card(cardT);
  }, [Math.round(cam.s), { cur: cur.o ? { x: cur.x - cam.s >= -50 ? cur.x : cur.x, y: cur.y - cam.s, o: cur.o, press, rip } : null, clip: { vx, vy, z }, lt }, S.card ? t + S.start : null, 1000 / FPS]);
  // hover nyata
  if (cur.o) { const mx = Math.round(cur.x), my = Math.round(cur.y - cam.s); if (!mouseAt || mouseAt[0] !== mx || mouseAt[1] !== my) { await page.mouse.move(mx, my); mouseAt = [mx, my]; } }
  await page.clock.runFor(Math.round(((i + 1) * 1000) / FPS) - Math.round((i * 1000) / FPS));
  const shot = await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 94, optimizeForSpeed: true,
    clip: { x: vx, y: vy + Math.round(cam.s), width: cw, height: ch, scale: z } });
  if (SNAP.has(i)) fsm.writeFileSync(`snaps/${name}_${(i / FPS + S.start).toFixed(1)}.jpg`, Buffer.from(shot.data, "base64"));
  if (!ff.stdin.write(Buffer.from(shot.data, "base64"))) await new Promise((r) => ff.stdin.once("drain", r));
  if (i % 120 === 0) console.log(`${name} ${i}/${N} ${((Date.now() - t0) / (i + 1)).toFixed(0)}ms/f`);
}
ff.stdin.end();
await new Promise((r) => ff.on("close", r));
await browser.close();
console.log("DONE", name, N);
