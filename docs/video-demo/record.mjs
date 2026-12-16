// Rekam ulang demo S-Talent AI per scene + screenshot.
// Prasyarat (di folder terpisah, bukan di proyek):
//   npm i playwright-core && npx playwright-core install ffmpeg
// Jalankan server:  npm run build && npx next start -p 3100
// Lalu:             node record.mjs <folder-output>
import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const BASE = "http://localhost:3100";
const OUT = process.argv[2] ?? ".";
const VID = path.join(OUT, "raw");
const SHOT = path.join(OUT, "screenshots");
fs.mkdirSync(VID, { recursive: true });
fs.mkdirSync(SHOT, { recursive: true });

const browser = await chromium.launch({ channel: "msedge", headless: true });

// Kursor visual (video Playwright tidak merekam kursor sistem)
const CURSOR = `
(() => {
  if (window.__cur) return;
  const c = document.createElement('div');
  c.style.cssText='position:fixed;z-index:2147483647;width:22px;height:22px;border-radius:50%;background:rgba(15,23,42,.85);border:3px solid #fff;box-shadow:0 2px 10px rgba(0,0,0,.35);pointer-events:none;left:960px;top:540px;transform:translate(-50%,-50%);transition:left .55s cubic-bezier(.4,0,.2,1),top .55s cubic-bezier(.4,0,.2,1)';
  const r = document.createElement('div');
  r.style.cssText='position:fixed;z-index:2147483646;width:22px;height:22px;border-radius:50%;border:3px solid #059669;pointer-events:none;opacity:0;transform:translate(-50%,-50%) scale(1)';
  const add=()=>{document.body.appendChild(r);document.body.appendChild(c);};
  document.body ? add() : addEventListener('DOMContentLoaded', add);
  window.__cur = { move:(x,y)=>{c.style.left=x+'px';c.style.top=y+'px';},
    click:(x,y)=>{r.style.left=x+'px';r.style.top=y+'px';r.animate([{opacity:1,transform:'translate(-50%,-50%) scale(1)'},{opacity:0,transform:'translate(-50%,-50%) scale(3)'}],{duration:450,easing:'ease-out'});} };
})();`;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function newScene(name) {
  const ctx = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    recordVideo: { dir: VID, size: { width: 1920, height: 1080 } },
  });
  await ctx.addInitScript(CURSOR);
  const page = await ctx.newPage();
  return { ctx, page, name };
}

async function endScene({ ctx, page, name }) {
  const v = page.video();
  await ctx.close();
  fs.renameSync(await v.path(), path.join(VID, `${name}.webm`));
  console.log("recorded", name);
}

async function smoothScrollTo(page, y, ms = 1200) {
  await page.evaluate(
    ([y, ms]) =>
      new Promise((res) => {
        const s = scrollY, d = y - s, t0 = performance.now();
        const step = (t) => {
          const p = Math.min(1, (t - t0) / ms);
          const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
          scrollTo(0, s + d * e);
          p < 1 ? requestAnimationFrame(step) : res();
        };
        requestAnimationFrame(step);
      }),
    [y, ms]
  );
}

async function scrollToEl(page, loc, offset = 160, ms = 1200) {
  await loc.waitFor({ state: "attached" });
  const y = await loc.evaluate((el, o) => el.getBoundingClientRect().top + scrollY - o, offset);
  await smoothScrollTo(page, Math.max(0, y), ms);
}

async function clickVisual(page, loc, pause = 700) {
  await loc.scrollIntoViewIfNeeded();
  const b = await loc.boundingBox();
  const x = b.x + b.width / 2, y = b.y + b.height / 2;
  await page.evaluate(([x, y]) => window.__cur.move(x, y), [x, y]);
  await wait(650);
  await page.evaluate(([x, y]) => window.__cur.click(x, y), [x, y]);
  await loc.click();
  await wait(pause);
}

const shot = (page, name, full = false) =>
  page.screenshot({ path: path.join(SHOT, `${name}.png`), fullPage: full });

async function open(page, route) {
  await page.goto(BASE + route, { waitUntil: "networkidle" });
  await wait(1500);
}

// ---------- Beranda (paradoks + hero) ----------
{
  const s = await newScene("01-beranda");
  const p = s.page;
  await open(p, "/");
  await shot(p, "01-beranda-hero");
  await wait(2000);
  await scrollToEl(p, p.getByText("Menjembatani Paradoks SDM Semarang", { exact: false }).first(), 140, 1600);
  await wait(2500);
  await shot(p, "02-beranda-paradoks-kpi");
  await scrollToEl(p, p.getByText("Tren Historis TPT", { exact: false }).first(), 140, 1600);
  await wait(3000);
  await shot(p, "03-beranda-tren-tpt");
  await smoothScrollTo(p, 0, 1600);
  await wait(1200);
  await p.evaluate(() => window.__cur.move(400, 700));
  await wait(2500);
  await shot(p, "00-beranda-fullpage", true);
  await endScene(s);
}

// ---------- Portal Talenta & AI Matching ----------
{
  const s = await newScene("02-talenta");
  const p = s.page;
  await open(p, "/talenta");
  await shot(p, "04-talenta-awal");
  await wait(1000);
  await clickVisual(p, p.getByRole("button", { name: "S1 IT & Data" }), 1500);
  await shot(p, "05-talenta-persona-rina");
  const nik = p.locator("label", { hasText: "Validasi NIK Dukcapil" }).locator("input");
  const pdp = p.locator("label", { hasText: "Persetujuan Privasi" }).locator("input");
  await scrollToEl(p, nik, 400, 1000);
  if (!(await nik.isChecked())) await clickVisual(p, nik, 900);
  if (!(await pdp.isChecked())) await clickVisual(p, pdp, 900);
  await shot(p, "06-talenta-nik-terverifikasi");
  await scrollToEl(p, p.getByText(/% Match/).first(), 300, 1400);
  await wait(2000);
  await shot(p, "07-talenta-match-score");
  await clickVisual(p, p.getByRole("button", { name: /Lamar Instan/ }).first(), 2000);
  await shot(p, "08a-talenta-lamaran-terkirim");
  await scrollToEl(p, p.getByText("Notifikasi WhatsApp Gateway", { exact: false }).first(), 120, 1600);
  await wait(2500);
  await shot(p, "08b-talenta-notifikasi-whatsapp");
  const gap = p.getByRole("button", { name: /^Gap \(/ });
  await scrollToEl(p, gap, 300, 1600);
  await clickVisual(p, gap, 2200);
  await shot(p, "09-talenta-gap-upskilling");
  await scrollToEl(p, p.getByText(/Upskilling|BLK/).last(), 300, 1400);
  await wait(2500);
  await shot(p, "10-talenta-modul-blk");
  await shot(p, "00-talenta-fullpage", true);
  await endScene(s);
}

// ---------- Dashboard Analytics & GIS ----------
{
  const s = await newScene("03-gis");
  const p = s.page;
  await open(p, "/gis");
  await shot(p, "11-gis-kpi");
  await wait(1500);
  await scrollToEl(p, p.getByText("Peta GIS Spasial: 16 Kecamatan", { exact: false }), 120, 1600);
  await wait(1500);
  await shot(p, "12-gis-peta-16-kecamatan");
  await clickVisual(p, p.getByRole("button", { name: "Genuk", exact: true }), 2000);
  await shot(p, "13-gis-genuk-detail");
  const sim = p.getByRole("button", { name: /Simulasikan AI Matching/ });
  await scrollToEl(p, sim, 500, 900);
  await clickVisual(p, sim, 2500);
  await shot(p, "14-gis-simulasi");
  await shot(p, "00-gis-fullpage", true);
  await endScene(s);
}

// ---------- Portal Mitra ----------
{
  const s = await newScene("04-mitra");
  const p = s.page;
  await open(p, "/mitra");
  await shot(p, "15-mitra-form");
  const title = p.getByPlaceholder("cth. Cloud Infrastructure Engineer");
  const comp = p.getByPlaceholder("cth. PT Semarang Tech Sejahtera");
  await scrollToEl(p, title, 300, 1000);
  await clickVisual(p, title, 200);
  await title.pressSequentially("Data Analyst Smart City", { delay: 45 });
  await clickVisual(p, comp, 200);
  await comp.pressSequentially("PT Semarang Tech Sejahtera", { delay: 45 });
  await wait(800);
  await shot(p, "16-mitra-form-terisi");
  const submit = p.getByRole("button", { name: /Publikasikan Lowongan/ });
  await scrollToEl(p, submit, 600, 900);
  await clickVisual(p, submit, 2800);
  await shot(p, "17-mitra-terpublikasi");
  await shot(p, "00-mitra-fullpage", true);
  await endScene(s);
}

// ---------- Arsitektur ----------
{
  const s = await newScene("05-arsitektur");
  const p = s.page;
  await open(p, "/arsitektur");
  await shot(p, "18-arsitektur-atas");
  await wait(1500);
  await scrollToEl(p, p.getByText("Ambang batas keputusan AI", { exact: false }), 250, 1800);
  await wait(2500);
  await shot(p, "19-arsitektur-pipeline");
  const h = await p.evaluate(() => document.body.scrollHeight - innerHeight);
  await smoothScrollTo(p, h * 0.75, 3000);
  await wait(2000);
  await shot(p, "20-arsitektur-keamanan");
  await shot(p, "00-arsitektur-fullpage", true);
  await endScene(s);
}

await browser.close();
console.log("done");
