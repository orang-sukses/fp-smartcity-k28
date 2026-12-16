// Timeline global (detik). Voiceover: v01 2.0 · v02 9.6 · v03 18.4 · v04 30.6 · v05 40.2 · v06 45.1
// v07 51.9 · v08 61.8 · v09 71.4 · v10 81.4 · v11 86.6 · v12 96.9 · v13 111.4

// ---------------------------------------------------------------- kartu (dijalankan di halaman)
function cardCommon() {
  window.__e = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  window.__p = (t, a, d) => Math.max(0, Math.min(1, (t - a) / d));
  window.__in = (el, t, a, d = 0.8, dy = 34) => {
    const p = window.__e(window.__p(t, a, d));
    el.style.opacity = p; el.style.transform = `translateY(${(1 - p) * dy}px)`;
    el.style.filter = `blur(${(1 - p) * 8}px)`;
  };
  window.__fmt = (v, dec) => v.toFixed(dec).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

const TITLE_SETUP = `(${cardCommon.toString()})();
document.body.innerHTML = \`
<div id="c" style="position:fixed;inset:0;overflow:hidden;background:radial-gradient(1300px 760px at 28% 38%,#1e293b 0%,#0f172a 58%,#0a0f1d 100%);font-family:var(--font-sans),sans-serif">
  <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:96px 96px"></div>
  <div id="w" style="position:absolute;inset:0;transform-origin:30% 50%">
    <div id="k" style="position:absolute;left:170px;top:360px;font-family:var(--font-mono),monospace;font-size:20px;letter-spacing:.32em;color:#34d399">SMART ECONOMY · KOTA SEMARANG · 2025</div>
    <div id="ln" style="position:absolute;left:170px;top:414px;height:2px;width:0;background:linear-gradient(90deg,#059669,rgba(5,150,105,0))"></div>
    <div id="h1" style="position:absolute;left:162px;top:448px;font-family:var(--font-serif),Georgia,serif;font-size:124px;line-height:1;color:#fff;letter-spacing:-.01em">Kota Semarang tumbuh pesat.</div>
    <div id="h2" style="position:absolute;left:170px;top:612px;font-size:46px;color:#94a3b8;font-weight:400">Tapi, ada satu <span style="color:#D97706;font-weight:600">paradoks</span> yang belum terjawab.</div>
  </div>
  <div style="position:absolute;left:170px;bottom:70px;font-family:var(--font-mono),monospace;font-size:15px;letter-spacing:.2em;color:#475569">S-TALENT AI® · KELOMPOK 28 · ITS SURABAYA</div>
</div>\`;
window.__card = (t) => {
  const g = (id) => document.getElementById(id);
  g('w').style.transform = 'scale(' + (1 + t * 0.005) + ')';
  g('ln').style.width = (window.__e(window.__p(t, 0.3, 1.5)) * 1500) + 'px';
  window.__in(g('k'), t, 0.7, 0.8, 16);
  window.__in(g('h1'), t, 1.9, 0.9);
  window.__in(g('h2'), t, 4.2, 0.9);
};`;

const PARADOX_SETUP = `(${cardCommon.toString()})();
document.body.innerHTML = \`
<div id="c" style="position:fixed;inset:0;overflow:hidden;font-family:var(--font-sans),sans-serif">
  <div id="lightbg" style="position:absolute;inset:0;background:#f8fafc"></div>
  <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(15,23,42,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(15,23,42,.045) 1px,transparent 1px);background-size:96px 96px" id="lgrid"></div>
  <div id="A" style="position:absolute;inset:0">
    <div id="a1" style="position:absolute;left:170px;top:300px">
      <div style="font-family:var(--font-mono),monospace;font-size:19px;letter-spacing:.28em;color:#64748b">IPM KOTA SEMARANG · 2025</div>
      <div id="n1" style="font-family:var(--font-serif),Georgia,serif;font-size:250px;line-height:1;color:#0f172a;margin-top:18px;letter-spacing:-.02em">0,00</div>
      <div style="font-size:26px;color:#059669;font-weight:600;margin-top:22px">Sangat tinggi <span style="color:#64748b;font-weight:400">— +11,03 poin di atas Jawa Tengah (74,77)</span></div>
    </div>
    <div id="dv" style="position:absolute;left:1010px;top:300px;width:1px;height:0;background:#cbd5e1"></div>
    <div id="a2" style="position:absolute;left:1090px;top:300px">
      <div style="font-family:var(--font-mono),monospace;font-size:19px;letter-spacing:.28em;color:#64748b">PERTUMBUHAN EKONOMI · 2025</div>
      <div id="n2" style="font-family:var(--font-serif),Georgia,serif;font-size:250px;line-height:1;color:#0f172a;margin-top:18px;letter-spacing:-.02em">0,00%</div>
      <div style="font-size:26px;color:#059669;font-weight:600;margin-top:22px">Ekonomi terus tumbuh <span style="color:#64748b;font-weight:400">— pusat pendidikan &amp; industri</span></div>
    </div>
  </div>
  <div id="B" style="position:absolute;inset:0;opacity:0;background:radial-gradient(1100px 700px at 50% 45%,#1a2234 0%,#0b1120 70%)">
    <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px);background-size:96px 96px"></div>
    <div id="rec" style="position:absolute;left:0;right:0;top:120px;text-align:center;font-family:var(--font-mono),monospace;font-size:19px;letter-spacing:.24em;color:#64748b">IPM 85,80 ↑ &nbsp;·&nbsp; EKONOMI 6,49% ↑ &nbsp;·&nbsp; <span style="color:#D97706">NAMUN</span></div>
    <div id="bw" style="position:absolute;left:0;right:0;top:215px;text-align:center">
      <div style="font-family:var(--font-mono),monospace;font-size:21px;letter-spacing:.3em;color:#D97706">TINGKAT PENGANGGURAN TERBUKA · 2025</div>
      <div id="n3" style="font-family:var(--font-serif),Georgia,serif;font-size:330px;line-height:1;color:#D97706;margin-top:6px;text-shadow:0 0 80px rgba(217,119,6,.35)">5,65%</div>
      <div id="b2" style="font-family:var(--font-serif),Georgia,serif;font-size:64px;color:#fff;margin-top:6px">≈ <span id="n4">0</span> jiwa angkatan kerja</div>
      <div id="b3" style="font-size:32px;color:#94a3b8;margin-top:34px">Banyak di antaranya <span style="color:#fff;font-weight:600">lulusan terdidik</span> — SMA/SMK · D3 · S1</div>
    </div>
    <div id="src" style="position:absolute;left:0;right:0;bottom:64px;text-align:center;font-family:var(--font-mono),monospace;font-size:15px;letter-spacing:.18em;color:#475569">SUMBER: BPS &amp; PPID KOTA SEMARANG, 2025</div>
  </div>
  <div id="fl" style="position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none"></div>
</div>\`;
window.__card = (t) => {
  const g = (id) => document.getElementById(id), e = window.__e, p = window.__p;
  const HIT = 17.78;
  window.__in(g('a1'), t, 9.35, 0.8);
  g('n1').textContent = window.__fmt(85.8 * e(p(t, 9.6, 1.6)), 2);
  g('dv').style.height = (e(p(t, 12.9, 0.8)) * 330) + 'px';
  window.__in(g('a2'), t, 13.2, 0.8);
  g('n2').textContent = window.__fmt(6.49 * e(p(t, 13.4, 1.5)), 2) + '%';
  g('A').style.transform = 'scale(' + (1 + 0.012 * (t - 9)) + ')';
  const dark = t >= HIT;
  g('B').style.opacity = dark ? 1 : 0;
  g('A').style.opacity = dark ? 0 : 1;
  g('fl').style.opacity = dark ? Math.max(0, 0.55 - (t - HIT) * 2.2) : 0;
  const k = e(p(t, HIT, 0.7));
  g('bw').style.transform = 'scale(' + (1.12 - 0.12 * k) + ') translateY(' + (t - HIT) * -1.2 + 'px)';
  g('n3').style.opacity = k;
  window.__in(g('rec'), t, HIT + 0.2, 0.6, 10);
  window.__in(g('b2'), t, 18.7, 0.7, 20);
  g('n4').textContent = window.__fmt(56228 * e(p(t, 18.9, 1.6)), 0);
  window.__in(g('b3'), t, 21.2, 0.8, 20);
  window.__in(g('src'), t, 21.8, 0.6, 8);
};`;

const CLOSING_SETUP = `(${cardCommon.toString()})();
document.body.innerHTML = \`
<div id="c" style="position:fixed;inset:0;overflow:hidden;background:radial-gradient(1200px 700px at 50% 42%,#1e293b 0%,#0f172a 60%,#080d19 100%);font-family:var(--font-sans),sans-serif;text-align:center">
  <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px);background-size:96px 96px"></div>
  <div id="w" style="position:absolute;left:0;right:0;top:250px">
    <div id="logo" style="font-family:var(--font-serif),Georgia,serif;font-size:190px;line-height:1.05;color:#fff;letter-spacing:-.01em;display:inline-block">S-Talent AI<span style="font-size:60px;vertical-align:top;color:#94a3b8;margin-left:6px">®</span></div>
    <div id="ln" style="height:2px;width:0;margin:26px auto 0;background:linear-gradient(90deg,rgba(5,150,105,0),#059669,rgba(5,150,105,0))"></div>
    <div id="tg" style="font-size:38px;color:#e2e8f0;margin-top:30px">Mempertemukan talenta terdidik dengan peluang yang tepat.</div>
    <div id="tg2" style="font-family:var(--font-serif),Georgia,serif;font-style:italic;font-size:54px;color:#34d399;margin-top:14px">Untuk Semarang yang lebih cerdas.</div>
  </div>
  <div id="cr" style="position:absolute;left:0;right:0;bottom:66px;line-height:1.9">
    <div style="font-family:var(--font-mono),monospace;font-size:16px;letter-spacing:.22em;color:#34d399">PILAR SMART ECONOMY · PROPOSAL FINAL PROJECT SMART CITY · KELOMPOK 28</div>
    <div style="font-size:20px;color:#cbd5e1">Hansen Chang · Ahmad Yazid Arifuddin · Reza Aziz Simatupang</div>
    <div style="font-size:17px;color:#64748b">Departemen Teknologi Informasi · FTEIC · Institut Teknologi Sepuluh Nopember Surabaya</div>
  </div>
  <div id="bk" style="position:absolute;inset:0;background:#000;opacity:0"></div>
</div>\`;
window.__card = (t) => {
  const g = (id) => document.getElementById(id), e = window.__e, p = window.__p;
  const r = e(p(t, 111.0, 1.1));
  g('logo').style.clipPath = 'inset(0 0 ' + (100 - 100 * r) + '% 0)';
  g('logo').style.transform = 'translateY(' + (1 - r) * 40 + 'px)';
  g('w').style.transform = 'scale(' + (1 + (t - 110.6) * 0.004) + ')';
  g('ln').style.width = e(p(t, 111.9, 1.2)) * 620 + 'px';
  window.__in(g('tg'), t, 112.5, 0.9);
  window.__in(g('tg2'), t, 116.3, 0.9);
  window.__in(g('cr'), t, 113.8, 1.0, 14);
  g('bk').style.opacity = e(p(t, 119.15, 0.85));
};`;

// ---------------------------------------------------------------- helper query
const T = (text, extra = {}) => ({ text, ...extra });
const B = (text, extra = {}) => ({ css: "button", text, ...extra });

export const SCENES = {
  title: { start: 0, end: 9.0, card: { setup: TITLE_SETUP } },
  paradox: { start: 9.0, end: 23.6, card: { setup: PARADOX_SETUP } },

  beranda: {
    start: 23.6, end: 30.0, route: "/",
    scroll0: { el: T("IPM Kota Semarang (2025)", { exact: true }), at: 470 },
    lt: [{ t0: 24.2, t1: 29.2, k: "01 · Latar Belakang", title: "Paradoks SDM Kota Semarang", sub: "IPM 85,80 vs TPT 5,65% — data BPS & PPID 2025" }],
    events: [
      { t: 23.8, cam: { z: 1.9, focus: T("Tingkat Pengangguran Terbuka", { exact: true }), dy: 40, d: 1.6 } },
      { t: 26.3, cam: { z: 1, scroll: { el: T("Tren Historis TPT"), at: 170 }, d: 1.4 } },
      { t: 27.8, cam: { z: 1.35, focus: T("Tren Historis TPT"), dy: 190, d: 1.8 } },
    ],
  },

  hero: {
    start: 30.0, end: 39.6, route: "/", z0: 1.3, focus0: { css: "h1" },
    lt: [{ t0: 31.0, t1: 37.6, k: "Pilar Smart Economy", title: "S-Talent AI®", sub: "Smart Job Matching & Talent Analytics berbasis AI" }],
    events: [
      { t: 30.0, cam: { z: 1.0, d: 3.4 } },
      { t: 35.6, cur: { to: { css: "a,button", text: "Mulai Simulasi AI Matching" }, d: 1.1 } },
      { t: 37.6, cam: { z: 1.25, focus: { css: "a,button", text: "Mulai Simulasi AI Matching" }, d: 1.8 } },
    ],
  },

  talenta: {
    start: 39.6, end: 70.6, route: "/talenta",
    lt: [
      { t0: 40.1, t1: 44.4, k: "02 · Portal Talenta", title: "AI Smart Job-Matching", sub: "Verifikasi NIK Dukcapil · Ekstraksi skill NLP" },
      { t0: 46.0, t1: 50.6, k: "Cosine Similarity", title: "Match Score < 2 detik", sub: "Lowongan terverifikasi taksonomi SKKNI" },
      { t0: 65.8, t1: 69.9, k: "Upskilling", title: "Rekomendasi BLK Disnaker", sub: "Match Score < 75% → tutup skill gap" },
    ],
    events: [
      { t: 40.1, cur: { to: B("S1 IT & Data", { exact: true }), d: 0.9 } },
      { t: 41.1, click: "mouse" },
      { t: 41.7, cam: { scroll: { el: { css: "label", text: "Validasi NIK Dukcapil" }, at: 640 }, d: 1.1 } },
      { t: 42.6, cur: { to: { css: "label input[type=checkbox]", nth: 0 }, d: 0.8 } },
      { t: 43.5, check: { css: "label", text: "Validasi NIK Dukcapil" }, click: "ripple" },
      { t: 43.7, cur: { to: { css: "label input[type=checkbox]", nth: 1 }, d: 0.6 } },
      { t: 44.4, check: { css: "label", text: "Persetujuan Privasi" }, click: "ripple" },
      { t: 45.0, cam: { scroll: { el: T("Rekomendasi AI Job Matching"), at: 150 }, d: 1.6 } },
      { t: 45.6, cur: { to: T("Rekomendasi AI Job Matching"), d: 1.2, ax: 1.3, ay: 4 } },
      { t: 47.3, curHide: true },
      { t: 47.6, cam: { z: 1.6, focus: T("94% Match", { exact: true }), dx: -380, dy: 70, d: 1.6 } },
      { t: 50.4, cam: { z: 2.6, focus: T("94% Match", { exact: true }), dx: -60, dy: 10, d: 1.5 } },
      { t: 53.4, cam: { z: 1.45, focus: B("Lamar Instan"), dy: -90, d: 1.2 } },
      { t: 53.9, cur: { to: B("Lamar Instan"), d: 0.9 } },
      { t: 55.0, click: "mouse" },
      { t: 57.0, cam: { z: 1, scroll: { el: T("Notifikasi WhatsApp Gateway"), at: 180 }, d: 1.6 } },
      { t: 57.2, curHide: true },
      { t: 58.8, cam: { z: 1.75, focus: T("Lamaran Terkirim: Data Analyst Junior"), dx: 230, dy: 30, d: 1.2 } },
      { t: 61.3, cam: { z: 1, scroll: { el: T("Rekomendasi AI Job Matching"), at: 150 }, d: 1.3 } },
      { t: 62.0, cur: { to: B("Gap ("), d: 0.9 } },
      { t: 63.1, click: "mouse" },
      { t: 63.8, cam: { z: 1.55, focus: T("Match < 75%"), dy: -120, d: 1.3 } },
      { t: 63.9, curHide: true },
      { t: 65.6, cam: { z: 1, scroll: { el: T("Tutup Skill Gap via Pelatihan BLK Disnaker"), at: 150 }, d: 1.5 } },
      { t: 67.3, cam: { z: 1.3, focus: T("Bootcamp Cloud & Cybersecurity Dasar"), dy: 60, d: 2.2 } },
    ],
  },

  gis: {
    start: 70.6, end: 86.0, route: "/gis",
    lt: [{ t0: 71.1, t1: 75.6, k: "03 · Dashboard Pemkot", title: "Talent Analytics & GIS 16 Kecamatan", sub: "Skill gap · Tracer study · Intervensi BLK" }],
    events: [
      { t: 71.4, cam: { z: 1.45, focus: T("Akurasi AI Matching"), dx: -200, dy: 40, d: 1.8 } },
      { t: 74.6, cam: { z: 1, scroll: { el: T("Peta GIS Spasial: 16 Kecamatan"), at: 110 }, d: 1.5 } },
      { t: 76.3, cam: { z: 1.28, focus: { css: "svg[aria-label^='Peta Spasial']" }, d: 2.0 } },
      { t: 79.6, cam: { z: 1, d: 1.0 } },
      { t: 80.0, cur: { to: B("Genuk", { exact: true }), d: 1.1 } },
      { t: 81.5, click: "mouse" },
      { t: 81.9, cam: { z: 1.45, focus: T("Kecamatan Genuk", { exact: true }), dy: 190, d: 1.3 } },
      { t: 83.3, cur: { to: B("Simulasikan AI Matching untuk Kec. Genuk"), d: 1.0 } },
    ],
  },

  mitra: {
    start: 86.0, end: 96.4, route: "/mitra",
    lt: [{ t0: 86.5, t1: 90.6, k: "04 · Mitra Industri", title: "Unggah Lowongan Terverifikasi SKKNI", sub: "KADIN · Apindo · UMKM · BKK Kampus" }],
    events: [
      { t: 86.2, cam: { scroll: { el: T("Unggah Lowongan Kerja Terverifikasi", { exact: true }), at: 170 }, d: 1.3 } },
      { t: 87.1, cur: { to: { css: "input[placeholder='cth. Cloud Infrastructure Engineer']" }, d: 0.8 } },
      { t: 87.6, cam: { z: 1.5, focus: { css: "input[placeholder='cth. Cloud Infrastructure Engineer']" }, dx: 250, dy: 40, d: 1.2 } },
      { t: 88.0, click: "mouse" },
      { t: 88.2, type: { sel: "input[placeholder='cth. Cloud Infrastructure Engineer']", text: "Data Analyst Smart City", d: 1.5 } },
      { t: 89.8, cur: { to: { css: "input[placeholder='cth. PT Semarang Tech Sejahtera']" }, d: 0.5 } },
      { t: 90.4, click: "mouse" },
      { t: 90.5, type: { sel: "input[placeholder='cth. PT Semarang Tech Sejahtera']", text: "PT Semarang Tech Sejahtera", d: 1.5 } },
      { t: 92.0, cam: { z: 1.15, focus: B("Publikasikan Lowongan Terverifikasi"), dy: -200, d: 1.0 } },
      { t: 92.2, cur: { to: B("Publikasikan Lowongan Terverifikasi"), d: 0.8 } },
      { t: 93.2, click: "mouse" },
      { t: 93.5, cam: { z: 1.7, focus: T("berhasil dipublikasikan"), dy: 10, d: 1.2 } },
      { t: 93.6, curHide: true },
    ],
  },

  arsitektur: {
    start: 96.4, end: 110.6, route: "/arsitektur",
    scroll0: { el: T("Pemilihan Solusi AHP"), at: 260 },
    lt: [
      { t0: 97.0, t1: 101.2, k: "05 · Arsitektur & Keputusan", title: "Terpilih via AHP · Skor 4,30 / 5,00", sub: "CR = 0,05 · Weighted Decision Matrix" },
      { t0: 105.0, t1: 109.8, k: "Keamanan & Kinerja", title: "AES-256 · UU PDP No. 27/2022", sub: "Uptime 99,5% · Respons < 2 detik · 100.000 akun" },
    ],
    events: [
      { t: 96.6, cam: { z: 1.75, focus: T("Alt. A: S-Talent AI (Full Cloud AI)"), dx: 200, dy: 40, d: 1.8 } },
      { t: 101.4, cam: { z: 1, scroll: { el: T("Arsitektur Sistem Empat Lapis", { exact: true }), at: 120 }, d: 1.7 } },
      { t: 102.8, cur: { to: B("Lapisan 2: Jaringan"), d: 1.0 } },
      { t: 104.0, click: "mouse" },
      { t: 104.4, cam: { z: 1.45, focus: T("Lapisan 2: Jaringan", { last: true }), dy: 170, d: 1.4 } },
      { t: 104.6, curHide: true },
      { t: 108.4, cam: { z: 1.0, d: 2.2 } },
    ],
  },

  closing: { start: 110.6, end: 120.0, tail: 0, card: { setup: CLOSING_SETUP } },
};
