import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

// ------------------------------------------------------------------ data & font dulu
const KEC = await (await fetch("kec.json")).json();
let FRAMES = await (await fetch("/frames/count.json")).json();
await Promise.all([document.fonts.load("100px IS"), document.fonts.load("100px IN"), document.fonts.load("600 100px IN"), document.fonts.load("700 100px IN"), document.fonts.load("100px GM")]);

// ------------------------------------------------------------------ util
const W = 1920, H = 1080;
const E = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const EO = (p) => 1 - Math.pow(1 - p, 3);
const P = (t, a, d) => Math.min(1, Math.max(0, (t - a) / d));
const L = (a, b, k) => a + (b - a) * k;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const fmt = (v, d) => v.toFixed(d).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const C = { navy: "#0f172a", em: "#10b981", em2: "#059669", amber: "#D97706", amb2: "#f59e0b", white: "#ffffff", slate: "#94a3b8", red: "#DC2626" };
// interpolasi keyframe [t, ...vals]
function kf(t, frames) {
  if (t <= frames[0][0]) return frames[0].slice(1);
  for (let i = 1; i < frames.length; i++) if (t <= frames[i][0]) {
    const [a, ...va] = frames[i - 1], [b, ...vb] = frames[i]; const k = E((t - a) / (b - a));
    return va.map((v, j) => L(v, vb[j], k));
  }
  return frames[frames.length - 1].slice(1);
}

// ------------------------------------------------------------------ renderer
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, powerPreference: "high-performance" });
renderer.setPixelRatio(1); renderer.setSize(W, H);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.domElement.style.position = "absolute";
document.body.prepend(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color("#05080f");
scene.fog = new THREE.FogExp2("#05080f", 0.011);
const camera = new THREE.PerspectiveCamera(35, W / H, 0.1, 900);
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.7, 0.5, 1.05);
composer.addPass(bloom);
composer.addPass(new OutputPass());

scene.add(new THREE.HemisphereLight("#9fb4d9", "#0b1220", 0.7));
const key = new THREE.DirectionalLight("#ffffff", 1.6); key.position.set(30, 60, 40); scene.add(key);

// lantai + grid
const floor = new THREE.Mesh(new THREE.PlaneGeometry(4000, 600), new THREE.MeshStandardMaterial({ color: "#070c18", roughness: 0.55, metalness: 0.3, transparent: true, opacity: 0.86 }));
floor.rotation.x = -Math.PI / 2; floor.position.set(800, 0, 0); scene.add(floor);
const grid = new THREE.GridHelper(4000, 1000, "#10b981", "#10b981");
grid.material.transparent = true; grid.material.opacity = 0.07; grid.position.set(800, 0.01, 0); scene.add(grid);

// partikel bokeh
function dotTex() {
  const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d");
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.4, "rgba(255,255,255,.5)"); r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}
const DOT = dotTex();
const NP = 4000; const pPos = new Float32Array(NP * 3), pCol = new Float32Array(NP * 3), pBase = [];
for (let i = 0; i < NP; i++) {
  const x = -80 + hash(i) * 1800, y = hash(i + 7) * 36, z = -90 + hash(i + 13) * 130;
  pBase.push([x, y, z, 0.2 + hash(i + 21) * 0.6]);
  const c = new THREE.Color(hash(i + 3) < 0.35 ? "#34d399" : hash(i + 5) < 0.2 ? "#f59e0b" : "#94a3b8");
  pCol.set([c.r, c.g, c.b], i * 3);
}
const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3)); pGeo.setAttribute("color", new THREE.BufferAttribute(pCol, 3));
const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: 0.35, map: DOT, vertexColors: true, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }));
scene.add(particles);

// ------------------------------------------------------------------ teks
const FONT = { serif: "IS, serif", sans: "IN, sans-serif", mono: "GM, monospace" };
const PPU = 90; // piksel kanvas per unit dunia
/** lines: [{t, size(px), font, color, weight, ls(letterSpacing px), gap}] */
function drawLines(g, lines, w, align) {
  let y = 0;
  for (const l of lines) {
    g.font = `${l.weight || 400} ${l.size}px ${FONT[l.font || "sans"]}`;
    g.fillStyle = l.color || C.white; g.letterSpacing = (l.ls || 0) + "px"; g.textBaseline = "top";
    y += l.gap || 0;
    const segs = Array.isArray(l.t) ? l.t : [[l.t, l.color || C.white]];
    let tw = 0; for (const [s] of segs) tw += g.measureText(s).width;
    let x = align === "center" ? (w - tw) / 2 : align === "right" ? w - tw : 0;
    for (const [s, col] of segs) { g.fillStyle = col; g.fillText(s, x, y); x += g.measureText(s).width; }
    y += l.size * (l.lh || 1.18);
  }
  return y;
}
function measure(lines) {
  const c = document.createElement("canvas").getContext("2d"); let w = 0, h = 0;
  for (const l of lines) {
    c.font = `${l.weight || 400} ${l.size}px ${FONT[l.font || "sans"]}`; c.letterSpacing = (l.ls || 0) + "px";
    const segs = Array.isArray(l.t) ? l.t : [[l.t]]; let tw = 0; for (const [s] of segs) tw += c.measureText(s).width;
    w = Math.max(w, tw); h += (l.gap || 0) + l.size * (l.lh || 1.18);
  }
  return [Math.ceil(w) + 8, Math.ceil(h) + 8];
}
function textMesh(lines, { align = "left", glow = 1, minW = 0, anchor = "center" } = {}) {
  let [w, h] = measure(lines); w = Math.max(w, minW);
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d");
  drawLines(g, lines, w, align);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false });
  mat.color.setScalar(glow);
  const geo = new THREE.PlaneGeometry(w / PPU, h / PPU);
  if (anchor === "left") geo.translate(w / PPU / 2, 0, 0);
  const m = new THREE.Mesh(geo, mat);
  m.userData.redraw = (nl) => { g.clearRect(0, 0, w, h); drawLines(g, nl, w, align); tex.needsUpdate = true; };
  return m;
}
function setOp(obj, o) { obj.traverse((m) => { if (m.material) { m.material.transparent = true; m.material.opacity = o * (m.userData.baseOp ?? 1); } }); obj.visible = o > 0.002; }
function rrShape(w, h, r) {
  const s = new THREE.Shape(); const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s;
}
function rrGeo(w, h, r) {
  const g = new THREE.ShapeGeometry(rrShape(w, h, r), 12); const p = g.attributes.position; const uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5); return g;
}
function glowTex(col) {
  const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d");
  const r = g.createRadialGradient(128, 128, 10, 128, 128, 128); r.addColorStop(0, col); r.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = r; g.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
// kartu kaca berisi teks
function card(lines, { w = 8, h = 4.5, border = C.em, bg = "#0b1324", op = 0.94, align = "left", pad = 0.5, glowB = 1.6 } = {}) {
  const g = new THREE.Group();
  const back = new THREE.Mesh(rrGeo(w, h, 0.35), new THREE.MeshBasicMaterial({ color: bg, transparent: true, opacity: op, depthWrite: false }));
  back.userData.baseOp = op; back.renderOrder = 10; g.add(back);
  const edgePts = rrShape(w, h, 0.35).getPoints(48).map((p) => V(p.x, p.y, 0.01));
  const edge = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(edgePts), new THREE.LineBasicMaterial({ color: border, transparent: true, toneMapped: false }));
  edge.material.color.multiplyScalar(glowB); edge.renderOrder = 11; g.add(edge);
  const tx = textMesh(lines, { align, anchor: align === "left" ? "left" : "center" });
  tx.position.set(align === "left" ? -w / 2 + pad : 0, 0, 0.02); tx.renderOrder = 12; g.add(tx); g.userData.text = tx;
  return g;
}

// ------------------------------------------------------------------ layar website
const frameCache = {};
function makeScreen(name) {
  const g = new THREE.Group();
  const tex = new THREE.Texture(); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
  const scr = new THREE.Mesh(rrGeo(16, 9, 0.28), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  scr.material.color.setScalar(0.96);
  const bez = new THREE.Mesh(new THREE.ExtrudeGeometry(rrShape(16.36, 9.36, 0.42), { depth: 0.35, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 3, curveSegments: 12 }),
    new THREE.MeshStandardMaterial({ color: "#0b1220", metalness: 0.75, roughness: 0.28 }));
  bez.position.z = -0.42;
  const edgePts = rrShape(16.4, 9.4, 0.44).getPoints(64).map((p) => V(p.x, p.y, 0.0));
  const edge = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(edgePts), new THREE.LineBasicMaterial({ color: "#10b981", toneMapped: false, transparent: true, opacity: 0.9 }));
  edge.material.color.multiplyScalar(2.2);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(30, 19), new THREE.MeshBasicMaterial({ map: glowTex("rgba(16,185,129,0.55)"), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.position.z = -0.9; halo.userData.baseOp = 0.5;
  scr.position.z = 0.01;
  g.add(halo, bez, scr, edge);
  // pantulan di lantai
  const refl = new THREE.Mesh(scr.geometry, new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.14, toneMapped: false, depthWrite: false }));
  refl.userData.baseOp = 0.14; refl.scale.y = -1; refl.userData.isRefl = true;
  g.userData = { tex, name, last: -1, refl };
  return g;
}
async function setScreenFrame(s, idx) {
  const n = Math.max(1, Math.min(FRAMES[s.userData.name], idx + 1));
  if (s.userData.last === n) return;
  const key = s.userData.name + n;
  let img = frameCache[key];
  if (!img) { img = new Image(); img.src = `/frames/${s.userData.name}/${String(n).padStart(5, "0")}.jpg`; await img.decode(); }
  s.userData.tex.image = img; s.userData.tex.needsUpdate = true; s.userData.last = n;
}

// ------------------------------------------------------------------ SET builder
const SETS = [];
function addSet(o) { o.group = new THREE.Group(); o.group.position.set(o.x0, 0, 0); scene.add(o.group); SETS.push(o); return o; }
function placeScreen(set, name, pos) {
  const s = makeScreen(name); s.position.copy(pos); set.group.add(s);
  const r = s.userData.refl; set.group.add(r); r.position.set(pos.x, -pos.y, pos.z); set.screen = s; return s;
}
function syncRefl(s) { const r = s.userData.refl; r.position.set(s.position.x, -s.position.y, s.position.z); r.rotation.set(-s.rotation.x, s.rotation.y, -s.rotation.z); r.scale.set(s.scale.x, -s.scale.y, s.scale.z); r.visible = s.visible; r.material.opacity = 0.14 * (s.userData.op ?? 1); }
function screenOp(s, o) { s.userData.op = o; setOp(s, o); s.visible = o > 0.002; }

// ===== SET 0 · Judul
const S0 = addSet({ name: "title", x0: 0, t0: 0, t1: 9.0 });
{
  const N = 900, geo = new THREE.BoxGeometry(1, 1, 1); geo.translate(0, 0.5, 0);
  const city = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: "#0e1729", metalness: 0.4, roughness: 0.5, emissive: "#081120" }), N);
  const tops = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.06, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color("#10b981").multiplyScalar(1.8), toneMapped: false }), N);
  const m = new THREE.Matrix4(); let k = 0;
  for (let i = 0; i < 45; i++) for (let j = 0; j < 20; j++) {
    const x = -66 + i * 3 + (hash(k) - 0.5), z = -92 + j * 4 + (hash(k + 9) - 0.5);
    const h = 0.6 + Math.pow(hash(k + 4), 3) * 14 * (1 - Math.abs(x) / 90);
    const s = 1.4 + hash(k + 2) * 0.9;
    m.compose(V(x, 0, z), new THREE.Quaternion(), V(s, h, s)); city.setMatrixAt(k, m);
    const lit = hash(k + 11) < 0.07;
    m.compose(V(x, lit ? h : -5, z), new THREE.Quaternion(), V(s, 1, s)); tops.setMatrixAt(k, m); k++;
  }
  S0.group.add(city, tops);
  S0.k = textMesh([{ t: "SMART ECONOMY · KOTA SEMARANG · 2025", size: 30, font: "mono", color: "#34d399", ls: 9 }], { anchor: "left" });
  S0.h1 = textMesh([{ t: "Kota Semarang tumbuh pesat.", size: 190, font: "serif" }], { anchor: "left" });
  S0.h2 = textMesh([{ t: [["Tapi, ada satu ", "#cbd5e1"], ["paradoks", C.amb2], [" yang belum terjawab.", "#cbd5e1"]], size: 66 }], { anchor: "left" });
  S0.line = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.035), new THREE.MeshBasicMaterial({ color: new THREE.Color("#10b981").multiplyScalar(2), toneMapped: false }));
  S0.line.geometry.translate(0.5, 0, 0);
  S0.k.position.set(-12, 10.9, 0); S0.line.position.set(-12, 10.35, 0); S0.h1.position.set(-12.2, 8.6, 0); S0.h2.position.set(-12, 6.55, 0);
  S0.group.add(S0.k, S0.h1, S0.h2, S0.line);
  S0.cam = (t) => { const k = t / 9; return [V(L(-5, 1.5, E(k)), L(6.6, 8.4, k), L(31, 24.5, E(k))), V(L(-1.5, 0, k), 8.9, -6)]; };
  S0.update = (t) => {
    S0.line.scale.x = 0.001 + E(P(t, 0.3, 1.5)) * 25;
    const ap = (o, a, d = 0.9, dy = 0.5) => { const p = E(P(t, a, d)); setOp(o, p); o.position.y = o.userData.y0 - (1 - p) * dy; };
    for (const o of [S0.k, S0.h1, S0.h2]) o.userData.y0 ??= o.position.y;
    ap(S0.k, 0.7, 0.8, 0.2); ap(S0.h1, 1.9); ap(S0.h2, 4.2);
  };
}

// ===== SET 1 · Paradoks
const S1 = addSet({ name: "paradox", x0: 210, t0: 9.0, t1: 23.6 });
{
  const HIT = 17.78;
  const mk = (label, sub) => card([{ t: label, size: 28, font: "mono", color: "#94a3b8", ls: 7 }, { t: "0,00", size: 210, font: "serif", gap: 14 }, { t: sub, size: 30, color: "#34d399", weight: 600, gap: 8 }], { w: 11.5, h: 6.4, pad: 0.7 });
  S1.c1 = mk("IPM KOTA SEMARANG · 2025", "Sangat tinggi  ·  +11,03 di atas Jateng");
  S1.c2 = mk("PERTUMBUHAN EKONOMI · 2025", "Ekonomi terus tumbuh");
  S1.c1.position.set(-6.6, 7.2, 0); S1.c2.position.set(6.6, 7.2, 0); S1.c1.rotation.y = 0.12; S1.c2.rotation.y = -0.12;
  S1.beam = [];
  for (const [c, x] of [[S1.c1, -6.6], [S1.c2, 6.6]]) {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color("#10b981").multiplyScalar(2.4), toneMapped: false, transparent: true }));
    b.geometry.translate(0, 0.5, 0); b.position.set(x, 0, 0); S1.group.add(b); S1.beam.push(b);
  }
  S1.group.add(S1.c1, S1.c2);
  // setelah HIT
  S1.big = textMesh([{ t: "5,65%", size: 420, font: "serif", color: C.amb2 }], { align: "center", glow: 1.25 });
  S1.lab = textMesh([{ t: "TINGKAT PENGANGGURAN TERBUKA · 2025", size: 32, font: "mono", color: C.amb2, ls: 9 }], { align: "center" });
  S1.cnt = textMesh([{ t: "≈ 56.228 jiwa angkatan kerja", size: 110, font: "serif" }], { align: "center" });
  S1.line = textMesh([{ t: [["Banyak di antaranya ", "#cbd5e1"], ["lulusan terdidik", "#ffffff"], ["  —  SMA/SMK · D3 · S1", "#cbd5e1"]], size: 54 }], { align: "center" });
  S1.src = textMesh([{ t: "SUMBER: BPS & PPID KOTA SEMARANG, 2025", size: 24, font: "mono", color: "#64748b", ls: 6 }], { align: "center" });
  S1.rec = textMesh([{ t: [["IPM 85,80 ↑   ·   EKONOMI 6,49% ↑   ·   ", "#64748b"], ["NAMUN", C.amb2]], size: 30, font: "mono", ls: 6 }], { align: "center" });
  S1.big.position.set(0, 10.2, 0); S1.lab.position.set(0, 13.5, 0); S1.cnt.position.set(0, 7.0, 0); S1.line.position.set(0, 5.45, 0); S1.src.position.set(0, 4.3, 0); S1.rec.position.set(0, 15.0, 0);
  S1.group.add(S1.big, S1.lab, S1.cnt, S1.line, S1.src, S1.rec);
  // kerumunan 5.625 figur (1 figur = 10 jiwa)
  const n = 75, N = n * n;
  const crowd = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.16, 0.42, 3, 8).translate(0, 0.37, 0), new THREE.MeshStandardMaterial({ color: "#d97706", emissive: "#92400e", emissiveIntensity: 0.5, roughness: 0.6 }), N);
  S1.crowd = crowd; S1.crowdData = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = (i - n / 2) * 0.95 + (hash(i * 99 + j) - 0.5) * 0.4, z = -4 - j * 0.95 + (hash(j * 37 + i) - 0.5) * 0.4;
    S1.crowdData.push([x, z, Math.hypot(x, z + 4) / 50, 0.85 + hash(i + j * 7) * 0.3]);
  }
  const col = new THREE.Color();
  for (let i = 0; i < N; i++) { col.set(hash(i + 0.5) < 0.12 ? "#34d399" : hash(i + 0.7) < 0.5 ? "#fbbf24" : "#f59e0b"); crowd.setColorAt(i, col); }
  S1.group.add(crowd);
  S1.amberL = new THREE.PointLight("#f59e0b", 0, 80, 1.4); S1.amberL.position.set(0, 14, 10); S1.group.add(S1.amberL);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
  S1.cam = (t) => {
    if (t < HIT) { const k = P(t, 9, 8.8); return [V(L(-4, 3, E(k)), L(7.2, 7.8, k), L(25, 21.5, E(k))), V(0, 6.6, 0)]; }
    const k = E(P(t, HIT + 0.9, 4.2)); const sh = Math.exp(-(t - HIT) * 6) * 0.35;
    return [V(Math.sin(t * 61) * sh, L(10.4, 15.5, k) + Math.cos(t * 47) * sh, L(22, 36, k)), V(0, L(9.6, 6.6, k), L(0, -6, k))];
  };
  S1.update = (t) => {
    const pre = t < HIT;
    const a1 = E(P(t, 9.35, 0.8)), a2 = E(P(t, 13.2, 0.8)), out = E(P(t, HIT, 0.45));
    for (const [c, a, v, d, sx] of [[S1.c1, a1, 85.8 * E(P(t, 9.6, 1.6)), 2, ""], [S1.c2, a2, 6.49 * E(P(t, 13.4, 1.5)), 2, "%"]]) {
      setOp(c, a * (1 - out)); c.position.y = 7.2 + (1 - a) * -0.8 - out * 3;
      c.userData.text.userData.redraw([{ t: c === S1.c1 ? "IPM KOTA SEMARANG · 2025" : "PERTUMBUHAN EKONOMI · 2025", size: 28, font: "mono", color: "#94a3b8", ls: 7 }, { t: fmt(v, d) + sx, size: 210, font: "serif", gap: 14 }, { t: c === S1.c1 ? "Sangat tinggi  ·  +11,03 di atas Jateng" : "Ekonomi terus tumbuh", size: 30, color: "#34d399", weight: 600, gap: 8 }]);
    }
    S1.beam[0].scale.y = 0.01 + 4.0 * E(P(t, 9.6, 1.6)) * (1 - out); S1.beam[1].scale.y = 0.01 + 4.0 * E(P(t, 13.4, 1.5)) * (1 - out);
    S1.beam.forEach((b, i) => { b.material.opacity = (i ? a2 : a1) * (1 - out); b.visible = b.material.opacity > 0.01; });
    const s = E(P(t, HIT, 0.35));
    setOp(S1.big, pre ? 0 : s); S1.big.position.z = L(-26, 0, s); S1.big.scale.setScalar(L(1.6, 1, s));
    setOp(S1.lab, pre ? 0 : E(P(t, HIT + 0.15, 0.5))); setOp(S1.rec, pre ? 0 : E(P(t, HIT + 0.3, 0.6)));
    const c = E(P(t, 18.7, 0.6)); setOp(S1.cnt, c); S1.cnt.position.y = 7.0 - (1 - c) * 0.5;
    S1.cnt.userData.redraw([{ t: "≈ " + fmt(56228 * E(P(t, 18.9, 1.6)), 0) + " jiwa angkatan kerja", size: 110, font: "serif" }]);
    setOp(S1.line, E(P(t, 21.2, 0.8))); setOp(S1.src, E(P(t, 21.8, 0.6)));
    S1.amberL.intensity = pre ? 0 : 260 * (0.6 + 0.4 * Math.exp(-(t - HIT) * 3));
    key.intensity = pre ? 1.6 : 0.35;
    // kerumunan
    S1.crowd.visible = !pre;
    if (!pre) {
      S1.crowdData.forEach(([x, z, d, hs], i) => {
        const g = EO(P(t, 18.7 + d * 1.9, 0.45));
        m4.compose(V(x, 0, z), q, V(g, g * hs, g)); S1.crowd.setMatrixAt(i, m4);
      });
      S1.crowd.instanceMatrix.needsUpdate = true;
    }
  };
}

// ===== SET 2 · Beranda (layar)
const S2 = addSet({ name: "beranda", x0: 420, t0: 23.6, t1: 30.0 });
placeScreen(S2, "beranda", V(0, 5.7, 0));
S2.cam = (t) => { const k = P(t, 23.6, 6.4); return [V(L(10, 1.2, E(k)), L(7.2, 5.9, k), L(17.5, 16.6, k)), V(L(1.2, 0, k), 5.5, 0)]; };
S2.update = (t) => { S2.screen.rotation.y = L(-0.18, -0.02, E(P(t, 23.6, 5))); syncRefl(S2.screen); };
S2.clip = ["beranda", 23.6];

// ===== SET 3 · Reveal logo + hero
const S3 = addSet({ name: "hero", x0: 630, t0: 30.0, t1: 39.6 });
{
  S3.logo = textMesh([{ t: "S-Talent AI", size: 300, font: "serif" }], { align: "center" });
  { const r = textMesh([{ t: "®", size: 90, font: "serif", color: "#94a3b8" }], { align: "center" }); r.position.set(7.35, 1.0, 0); S3.logo.add(r); }
  S3.kick = textMesh([{ t: "SMART JOB MATCHING · TALENT ANALYTICS · AI", size: 34, font: "mono", color: "#34d399", ls: 10 }], { align: "center" });
  S3.logo.position.set(0, 8.2, 0); S3.kick.position.set(0, 5.2, 0); S3.group.add(S3.logo, S3.kick);
  S3.rings = [];
  for (const [r, tilt] of [[15, 1.22], [18, 1.32], [21, 1.12]]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.035, 8, 220), new THREE.MeshBasicMaterial({ color: new THREE.Color("#10b981").multiplyScalar(2.6), toneMapped: false, transparent: true }));
    ring.rotation.x = tilt; ring.position.set(0, 7.6, -9); S3.group.add(ring); S3.rings.push(ring);
  }
  const NB = 1400, bp = new Float32Array(NB * 3); S3.bdir = [];
  for (let i = 0; i < NB; i++) { const u = hash(i * 3.1) * 2 - 1, th = hash(i * 7.7) * Math.PI * 2, r = Math.sqrt(1 - u * u); S3.bdir.push([r * Math.cos(th), u, r * Math.sin(th), 0.4 + hash(i) * 0.9]); }
  const bg = new THREE.BufferGeometry(); bg.setAttribute("position", new THREE.BufferAttribute(bp, 3));
  S3.burst = new THREE.Points(bg, new THREE.PointsMaterial({ size: 0.22, map: DOT, color: new THREE.Color("#6ee7b7").multiplyScalar(2), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
  S3.burst.position.set(0, 7.5, -1); S3.group.add(S3.burst);
  placeScreen(S3, "hero", V(0, 5.7, -1));
}
S3.cam = (t) => kf(t, [[30, 0, 7.6, 26, 0, 7.4, 0], [33.0, 0, 7.6, 21, 0, 7.4, 0], [34.8, 0, 6.6, 16.2, 0, 6.2, -1], [39.6, -1.2, 6.2, 15.6, 0, 5.9, -1]]).reduce((a, v, i) => (i < 3 ? a[0].setComponent(i, v) : a[1].setComponent(i - 3, v), a), [V(0, 0, 0), V(0, 0, 0)]);
S3.update = (t) => {
  const a = E(P(t, 30.0, 0.9)), up = E(P(t, 33.0, 1.5));
  setOp(S3.logo, a); S3.logo.scale.setScalar(L(1.15, 1, a) * L(1, 0.42, up)); S3.logo.position.y = L(8.2, 12.0, up); S3.logo.position.z = L(0, -1.2, up);
  setOp(S3.kick, E(P(t, 30.8, 0.8)) * (1 - E(P(t, 32.8, 0.6))));
  S3.rings.forEach((r, i) => { r.rotation.z = t * (0.25 + i * 0.12) * (i % 2 ? -1 : 1); r.scale.setScalar(L(0.2, 1, EO(P(t, 30 + i * 0.12, 1.2))) * L(1, 0.25, up)); r.material.opacity = (1 - up) * EO(P(t, 30, 0.5)); r.visible = r.material.opacity > 0.01; });
  const pa = S3.burst.geometry.attributes.position, k = EO(P(t, 30.0, 2.6));
  S3.bdir.forEach(([x, y, z, s], i) => pa.setXYZ(i, x * k * 26 * s, y * k * 26 * s, z * k * 26 * s)); pa.needsUpdate = true;
  S3.burst.material.opacity = (1 - P(t, 31, 2.4)) * (t >= 30 ? 1 : 0);
  const sc = E(P(t, 33.2, 1.4)); screenOp(S3.screen, sc); S3.screen.position.y = L(-4, 5.7, sc); S3.screen.rotation.x = L(-0.5, 0, sc); syncRefl(S3.screen);
};
S3.clip = ["hero", 30.0];

// ===== SET 4 · Portal talenta
const S4 = addSet({ name: "talenta", x0: 840, t0: 39.6, t1: 70.6 });
{
  placeScreen(S4, "talenta", V(0, 5.7, 0));
  S4.match = card([{ t: "94%", size: 220, font: "serif", color: "#34d399" }, { t: "MATCH SCORE", size: 30, font: "mono", color: "#a7f3d0", ls: 8, gap: 4 }, { t: "Data Analyst Junior · PT KIW", size: 32, color: "#e2e8f0", gap: 10 }, { t: "≥ 75%  →  Lamar Instan 1-Klik", size: 32, color: "#34d399", weight: 600, gap: 6 }], { w: 8.2, h: 6.2, align: "center", border: "#10b981", glowB: 2.4, op: 1 });
  S4.wa = card([{ t: [["●  ", "#22c55e"], ["WhatsApp · Notifikasi", "#94a3b8"]], size: 28, font: "mono", ls: 3 }, { t: "Undangan Wawancara HRD", size: 50, weight: 600, gap: 12 }, { t: "PT KIW Semarang · Besok, 10:00 WIB", size: 34, color: "#cbd5e1", gap: 6 }, { t: "Lamaran terkirim · Match Score 94%", size: 30, color: "#34d399", gap: 6 }], { w: 9.6, h: 4.6, border: "#22c55e", glowB: 2, op: 1 });
  S4.ringM = new THREE.Mesh(new THREE.RingGeometry(3.9, 4.0, 96), new THREE.MeshBasicMaterial({ color: new THREE.Color("#10b981").multiplyScalar(3), toneMapped: false, transparent: true, side: THREE.DoubleSide }));
  S4.group.add(S4.match, S4.wa, S4.ringM);
  // diagram percabangan
  S4.fork = new THREE.Group(); S4.fork.position.set(5.2, 0.4, 1); S4.fork.scale.setScalar(0.86); S4.group.add(S4.fork);
  const node = (txt, col, w) => card([{ t: txt[0], size: 26, font: "mono", color: col, ls: 6 }, { t: txt[1], size: 40, weight: 600, gap: 8 }, { t: txt[2], size: 30, color: "#cbd5e1", gap: 4 }], { w, h: 3.0, border: col, glowB: 2.2 });
  S4.nMid = node(["MATCH SCORE", "Cosine Similarity", "Profil × lowongan SKKNI"], "#94a3b8", 6.6);
  S4.nHi = node(["≥ 75%", "Lamar Instan 1-Klik", "+ Notifikasi WhatsApp/Email"], "#10b981", 7.2);
  S4.nLo = node(["< 75%", "Upskilling BLK Disnaker", "Tutup skill gap → naikkan skor"], "#D97706", 7.2);
  S4.nMid.position.set(0, 5.8, 0); S4.nHi.position.set(8.6, 9.0, 0); S4.nLo.position.set(8.6, 2.6, 0);
  S4.fork.add(S4.nMid, S4.nHi, S4.nLo);
  S4.paths = [];
  for (const [to, col] of [[S4.nHi.position, "#10b981"], [S4.nLo.position, "#D97706"]]) {
    const curve = new THREE.CubicBezierCurve3(V(3.3, 5.8, 0), V(5.2, 5.8, 0), V(3.6, to.y, 0), V(to.x - 3.6, to.y, 0));
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 0.05, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(2.2), toneMapped: false, transparent: true }));
    const dots = [0, 1, 2].map(() => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(4), toneMapped: false, transparent: true })); S4.fork.add(d); return d; });
    S4.fork.add(tube); S4.paths.push({ curve, tube, dots });
  }
}
S4.cam = (t) => {
  const v = kf(t, [[39.6, -11, 7.4, 16.5, 0, 5.4, 0], [44.4, -2.5, 6.3, 16.6, 0, 5.5, 0], [47.4, 0, 5.75, 15.7, 0, 5.6, 0], [51.5, 0, 5.75, 15.6, 0, 5.6, 0], [52.6, 2.6, 6.2, 15.4, 1.2, 5.8, 0], [54.6, 0.4, 5.8, 15.8, 0, 5.6, 0], [59.2, 0.8, 5.9, 15.8, 0.2, 5.6, 0], [60.4, 3.2, 6.4, 15.2, 1.6, 5.6, 0], [61.8, 3.2, 6.4, 15.2, 1.6, 5.6, 0], [63.4, 1.6, 7.4, 29.5, 1.6, 5.9, 0], [70.6, 2.6, 7.6, 28.0, 1.8, 5.9, 0]]);
  return [V(v[0], v[1], v[2]), V(v[3], v[4], v[5])];
};
S4.update = (t) => {
  const s = S4.screen, k = E(P(t, 61.9, 1.3));
  s.position.set(L(0, -7.4, k), 5.7, L(0, -1.2, k)); s.rotation.y = L(0, 0.3, k) + (1 - E(P(t, 39.6, 4.5))) * -0.2; syncRefl(s);
  // 94% pop-out
  const mo = EO(P(t, 51.95, 0.55)) * (1 - E(P(t, 54.4, 0.5)));
  setOp(S4.match, mo); S4.match.scale.setScalar(0.82); S4.match.position.set(L(2.0, 3.1, mo), L(6.6, 6.2, mo), L(0.2, 5.4, mo)); S4.match.rotation.y = L(0.6, -0.1, mo);
  const rr = P(t, 51.95, 0.9); S4.ringM.position.copy(S4.match.position).add(V(0, 0, -0.05)); S4.ringM.rotation.y = S4.match.rotation.y; S4.ringM.scale.setScalar(L(0.6, 1.8, EO(rr))); S4.ringM.material.opacity = (1 - rr) * (t >= 51.95 ? 1 : 0); S4.ringM.visible = S4.ringM.material.opacity > 0.01;
  // WhatsApp
  const wo = EO(P(t, 59.7, 0.6)) * (1 - E(P(t, 61.6, 0.45)));
  setOp(S4.wa, wo); S4.wa.scale.setScalar(0.8); S4.wa.position.set(L(9, 3.6, wo), L(3.8, 4.7, wo), L(0, 5.2, wo)); S4.wa.rotation.y = L(-0.6, -0.15, wo); S4.wa.rotation.z = L(0.08, 0, wo);
  // fork
  const f = E(P(t, 62.6, 0.8)); setOp(S4.fork, f); S4.fork.visible = f > 0.01;
  setOp(S4.nHi, E(P(t, 63.0, 0.6))); setOp(S4.nLo, E(P(t, 63.4, 0.6)));
  S4.paths.forEach((p, pi) => {
    p.tube.material.opacity = f; p.dots.forEach((d, di) => { const u = ((t * 0.55 + di / 3 + pi * 0.17) % 1); d.position.copy(p.curve.getPoint(u)); d.material.opacity = f * Math.sin(u * Math.PI); });
  });
  if (t > 66) { const hl = 0.5 + 0.5 * Math.sin((t - 66) * 3); S4.nLo.children[1].material.color.set("#D97706").multiplyScalar(2 + hl * 1.5); }
};
S4.clip = ["talenta", 39.6];

// ===== SET 5 · GIS 3D
const S5 = addSet({ name: "gis", x0: 1060, t0: 70.6, t1: 86.0 });
{
  placeScreen(S5, "gis", V(0, 5.7, 0));
  S5.map = new THREE.Group(); S5.map.position.set(0, 0, -26); S5.group.add(S5.map);
  const CL = { prioritas: "#ef4444", industri: "#cbd5e1", kampus: "#10b981", penyangga: "#f59e0b" };
  S5.cols = [];
  const pts = [];
  for (const k of KEC) {
    const x = (k.cx - 247) / 8.2, z = (k.cy - 190) / 8.2; pts.push([x, z]);
    const h = 0.6 + (k.jobs / 620) * 9.5;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.95, 1, 40).translate(0, 0.5, 0), new THREE.MeshStandardMaterial({ color: CL[k.cluster], metalness: 0.2, roughness: 0.4, emissive: CL[k.cluster], emissiveIntensity: 0.25, transparent: true }));
    const cap = new THREE.Mesh(new THREE.CircleGeometry(0.85, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(CL[k.cluster]).multiplyScalar(2.2), toneMapped: false, transparent: true }));
    cap.rotation.x = -Math.PI / 2;
    const lab = textMesh([{ t: k.name, size: 34, weight: 600 }, { t: String(k.jobs) + " lowongan", size: 26, font: "mono", color: "#94a3b8" }], { align: "center" });
    lab.scale.setScalar(1.5);
    const base = new THREE.Mesh(new THREE.RingGeometry(1.05, 1.25, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(CL[k.cluster]).multiplyScalar(1.6), toneMapped: false, transparent: true, side: THREE.DoubleSide }));
    base.rotation.x = -Math.PI / 2; base.position.y = 0.03;
    const g = new THREE.Group(); g.position.set(x, 0, z); g.add(col, cap, lab, base); S5.map.add(g);
    S5.cols.push({ k, g, col, cap, lab, base, h, d: Math.hypot(x, z) / 22 });
  }
  // garis batas (hull) + label laut
  const hull = (() => { const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); const lo = [], up = []; for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); } for (const q of p.reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); } return lo.slice(0, -1).concat(up.slice(0, -1)); })();
  const hp = hull.map(([x, z]) => V(x * 1.22, 0.05, z * 1.22)); hp.push(hp[0].clone());
  S5.outline = new THREE.Line(new THREE.BufferGeometry().setFromPoints(new THREE.CatmullRomCurve3(hp, true).getPoints(200)), new THREE.LineDashedMaterial({ color: new THREE.Color("#10b981").multiplyScalar(1.8), dashSize: 0.6, gapSize: 0.4, toneMapped: false, transparent: true }));
  S5.outline.computeLineDistances(); S5.map.add(S5.outline);
  const plate = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(new THREE.CatmullRomCurve3(hp, true).getPoints(120).map((p) => new THREE.Vector2(p.x, -p.z)))), new THREE.MeshBasicMaterial({ color: "#0f1b33", transparent: true, opacity: 0.85 }));
  plate.rotation.x = -Math.PI / 2; plate.position.y = 0.02; plate.userData.baseOp = 0.85; S5.map.add(plate); S5.plate = plate;
  S5.sea = textMesh([{ t: "LAUT JAWA · KORIDOR PELABUHAN TANJUNGMAS", size: 40, font: "mono", color: "#38bdf8", ls: 12 }], { align: "center" });
  S5.sea.rotation.x = -Math.PI / 2; S5.sea.position.set(0, 0.05, -18); S5.map.add(S5.sea);
  S5.title = textMesh([{ t: "PETA 3D · 16 KECAMATAN KOTA SEMARANG", size: 34, font: "mono", color: "#34d399", ls: 10 }, { t: "Tinggi kolom = jumlah lowongan terverifikasi", size: 36, color: "#cbd5e1", gap: 8 }], { align: "center" });
  S5.title.position.set(0, 16, -6); S5.map.add(S5.title);
  const gk = S5.cols.find((c) => c.k.id === "genuk");
  S5.gk = gk;
  S5.info = card([{ t: "KLASTER KAWASAN INDUSTRI TIMUR", size: 26, font: "mono", color: "#94a3b8", ls: 6 }, { t: "Kecamatan Genuk", size: 92, font: "serif", gap: 8 }, { t: [["Pencari kerja terdidik  ", "#94a3b8"], ["4.410", "#ffffff"]], size: 36, gap: 14 }, { t: [["Lowongan terverifikasi  ", "#94a3b8"], ["590", "#ffffff"]], size: 36, gap: 4 }, { t: "Intervensi BLK: Reskilling Otomasi Manufaktur & K3", size: 30, color: "#34d399", weight: 600, gap: 14 }], { w: 10.4, h: 6.0 });
  S5.info.position.set(gk.g.position.x + 7.4, 7.2, gk.g.position.z + 1.5); S5.map.add(S5.info);
  S5.pulse = new THREE.Mesh(new THREE.RingGeometry(1.2, 1.4, 64), new THREE.MeshBasicMaterial({ color: new THREE.Color("#10b981").multiplyScalar(3), toneMapped: false, transparent: true, side: THREE.DoubleSide }));
  S5.pulse.rotation.x = -Math.PI / 2; S5.pulse.position.set(gk.g.position.x, 0.06, gk.g.position.z); S5.map.add(S5.pulse);
}
S5.cam = (t) => {
  const gx = S5.gk.g.position.x, gz = S5.gk.g.position.z - 26;
  if (t < 75.6) { const k = P(t, 70.6, 5); return [V(L(-6, 0.5, E(k)), L(6.6, 5.9, k), L(17, 15.8, k)), V(0, 5.6, 0)]; }
  if (t < 81.4) {
    const k = E(P(t, 75.6, 1.9)); const a = L(-0.35, 0.45, E(P(t, 76.8, 4.6)));
    const orb = V(Math.sin(a) * 44, 31, -26 + Math.cos(a) * 44);
    return [V(0, 5.9, 15.8).lerp(orb, k), V(0, 5.6, 0).lerp(V(0, 3, -26), k)];
  }
  const a = 0.45, orb = V(Math.sin(a) * 44, 31, -26 + Math.cos(a) * 44);
  const k = E(P(t, 81.4, 1.9));
  return [orb.lerp(V(gx - 4, 13, gz + 27), k), V(0, 3, -26).lerp(V(gx + 3.6, 6.2, gz), k)];
};
S5.update = (t) => {
  const s = S5.screen, k = E(P(t, 75.6, 1.3));
  screenOp(s, 1 - k); s.position.y = L(5.7, 1.0, k); s.rotation.x = L(0, -1.2, k); syncRefl(s);
  setOp(S5.plate, E(P(t, 75.9, 0.8))); S5.outline.material.opacity = E(P(t, 76.0, 0.8)); S5.outline.visible = t > 75.9;
  setOp(S5.sea, E(P(t, 76.4, 0.8))); setOp(S5.title, E(P(t, 77.0, 0.8)) * (1 - E(P(t, 81.2, 0.6))));
  const sel = t >= 81.5;
  S5.cols.forEach((c) => {
    const g = EO(P(t, 76.3 + c.d * 1.6, 0.9)); c.g.visible = g > 0.001;
    const isG = c === S5.gk, dim = sel && !isG ? 0.35 : 1, boost = sel && isG ? 1 + 0.25 * E(P(t, 81.5, 0.6)) : 1;
    c.col.scale.set(1, Math.max(0.001, c.h * g * boost), 1); c.cap.position.y = c.h * g * boost + 0.01;
    c.col.material.opacity = dim; c.cap.material.opacity = dim; c.base.material.opacity = dim * g;
    c.lab.position.y = c.h * g * boost + 1.9; c.lab.quaternion.copy(camera.quaternion);
    setOp(c.lab, E(P(t, 77.2 + c.d, 0.6)) * (sel && !isG ? 0.25 : 1));
    if (isG && sel) { const q = E(P(t, 81.5, 0.6)); c.col.material.color.set("#cbd5e1").lerp(new THREE.Color("#10b981"), q); c.col.material.emissive.set("#cbd5e1").lerp(new THREE.Color("#10b981"), q); c.col.material.emissiveIntensity = 0.25 + 0.5 * q; }
  });
  const pr = ((t - 81.5) % 1.2) / 1.2; S5.pulse.visible = sel; S5.pulse.scale.setScalar(1 + pr * 2.4); S5.pulse.material.opacity = 1 - pr;
  const io = E(P(t, 82.3, 0.8)); setOp(S5.info, io); S5.info.quaternion.copy(camera.quaternion); S5.info.position.y = 7.2 - (1 - io) * 1;
};
S5.clip = ["gis", 70.6];

// ===== SET 6 · Mitra
const S6 = addSet({ name: "mitra", x0: 1280, t0: 86.0, t1: 96.4 });
{
  placeScreen(S6, "mitra", V(0, 5.7, 0));
  S6.core = new THREE.Group(); S6.core.position.set(13, 6.2, -3); S6.group.add(S6.core);
  S6.ico = new THREE.Mesh(new THREE.IcosahedronGeometry(2.3, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color("#10b981").multiplyScalar(2.4), wireframe: true, toneMapped: false, transparent: true }));
  S6.inner = new THREE.Mesh(new THREE.IcosahedronGeometry(1.3, 3), new THREE.MeshStandardMaterial({ color: "#064e3b", emissive: "#10b981", emissiveIntensity: 1.2, metalness: 0.3, roughness: 0.3, transparent: true }));
  S6.coreLab = textMesh([{ t: "AI JOB-MATCHING ENGINE", size: 30, font: "mono", color: "#34d399", ls: 8 }, { t: "Lowongan langsung terindeks", size: 38, gap: 6 }], { align: "center" });
  S6.coreLab.position.set(0, -3.6, 0); S6.core.add(S6.ico, S6.inner, S6.coreLab);
  S6.job = card([{ t: "LOWONGAN BARU · SKKNI ✓", size: 24, font: "mono", color: "#34d399", ls: 5 }, { t: "Data Analyst Smart City", size: 46, weight: 600, gap: 8 }, { t: "PT Semarang Tech Sejahtera · Tugu", size: 30, color: "#cbd5e1", gap: 4 }], { w: 7.6, h: 3.0 });
  S6.group.add(S6.job);
}
S6.cam = (t) => { const v = kf(t, [[86, 8, 6.8, 17.2, 0, 5.6, 0], [90, 1.5, 5.9, 15.9, 0, 5.6, 0], [92.6, 0, 5.8, 15.8, 0, 5.6, 0], [94.0, 6.5, 7.0, 22, 6.0, 5.8, -1], [96.4, 7.5, 7.2, 21, 7.0, 5.8, -1]]); return [V(v[0], v[1], v[2]), V(v[3], v[4], v[5])]; };
S6.update = (t) => {
  syncRefl(S6.screen);
  S6.ico.rotation.set(t * 0.3, t * 0.45, 0); S6.inner.rotation.y = -t * 0.6;
  const co = E(P(t, 92.6, 0.8)); setOp(S6.core, co); S6.core.visible = co > 0.01;
  const pulse = Math.exp(-Math.max(0, t - 94.4) * 3) * (t >= 94.4 ? 1 : 0); S6.core.scale.setScalar(1 + pulse * 0.35);
  S6.inner.material.emissiveIntensity = 1.2 + pulse * 4;
  setOp(S6.coreLab, E(P(t, 94.5, 0.6)));
  const j = P(t, 93.3, 1.1), je = E(j);
  const path = new THREE.CubicBezierCurve3(V(0, 6.5, 0.6), V(3, 10, 4), V(10, 9, 1), V(13, 6.2, -3));
  setOp(S6.job, t < 93.3 ? 0 : (j < 0.85 ? Math.min(1, j * 6) : (1 - j) / 0.15));
  S6.job.position.copy(path.getPoint(je)); S6.job.scale.setScalar(L(1, 0.25, je)); S6.job.rotation.y = L(0, -0.6, je); S6.job.rotation.z = Math.sin(je * Math.PI) * 0.15;
};
S6.clip = ["mitra", 86.0];

// ===== SET 7 · Arsitektur (AHP + 4 lapis)
const S7 = addSet({ name: "arsi", x0: 1500, t0: 96.4, t1: 110.6 });
{
  S7.title = textMesh([{ t: "PEMILIHAN SOLUSI · AHP (CR = 0,05) & WDM", size: 34, font: "mono", color: "#34d399", ls: 10 }], { align: "center" });
  S7.title.position.set(0, 14.2, -3); S7.group.add(S7.title);
  S7.bars = [];
  for (const [i, v, name, col] of [[0, 4.3, "Alt. A · S-Talent AI", "#10b981"], [1, 3.7, "Alt. B · STH-Vokasi", "#475569"], [2, 3.5, "Alt. C · Si-Naker", "#475569"]]) {
    const x = (i - 1) * 6.2;
    const b = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1, 3.2).translate(0, 0.5, 0), new THREE.MeshStandardMaterial({ color: col, metalness: 0.35, roughness: 0.3, emissive: col, emissiveIntensity: i ? 0.1 : 0.35, transparent: true }));
    const top = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), new THREE.MeshBasicMaterial({ color: new THREE.Color(i ? "#94a3b8" : "#34d399").multiplyScalar(i ? 0.8 : 2.4), toneMapped: false, transparent: true }));
    top.rotation.x = -Math.PI / 2;
    const val = textMesh([{ t: "0,00", size: 120, font: "serif", color: i ? "#cbd5e1" : "#34d399" }], { align: "center" });
    const nm = textMesh([{ t: name, size: 40, weight: 600, color: i ? "#94a3b8" : "#ffffff" }], { align: "center" });
    nm.position.set(x, -0.9, 2.2);
    b.position.x = x; top.position.x = x; val.position.x = x;
    S7.group.add(b, top, val, nm); S7.bars.push({ b, top, val, nm, v, i, h: v * 2.3 });
  }
  S7.win = textMesh([{ t: "TERPILIH · RANK 1", size: 30, font: "mono", color: "#052e16", weight: 700, ls: 6 }], { align: "center" });
  const winBg = new THREE.Mesh(rrGeo(4.6, 0.9, 0.45), new THREE.MeshBasicMaterial({ color: new THREE.Color("#34d399").multiplyScalar(1.6), toneMapped: false, transparent: true }));
  S7.winG = new THREE.Group(); S7.winG.add(winBg, S7.win); S7.win.position.z = 0.02; S7.group.add(S7.winG);
  // tumpukan 4 lapis
  S7.stack = new THREE.Group(); S7.stack.position.set(0, 0, -44); S7.group.add(S7.stack);
  S7.layers = [];
  const names = [["LAPISAN 1", "Perangkat & Cloud Infra", "Managed Public Cloud · Region Jakarta"], ["LAPISAN 2", "Jaringan & Keamanan", "HTTPS/TLS 1.3 · Cloudflare WAF · AES-256"], ["LAPISAN 3", "Platform & AI", "Cosine Similarity · NLP · Kubernetes"], ["LAPISAN 4", "Aplikasi", "Portal Talenta · Dashboard Pemkot · Mitra"]];
  names.forEach((n, i) => {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(13, 0.55, 8.5), new THREE.MeshStandardMaterial({ color: "#0f1f3a", metalness: 0.5, roughness: 0.25, transparent: true, opacity: 0.82, emissive: "#0b2a4a", emissiveIntensity: 0.4 }));
    slab.userData.baseOp = 0.82;
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(slab.geometry), new THREE.LineBasicMaterial({ color: new THREE.Color("#10b981").multiplyScalar(2), toneMapped: false, transparent: true }));
    const lab = textMesh([{ t: n[0], size: 26, font: "mono", color: "#34d399", ls: 6 }, { t: n[1], size: 54, font: "serif", gap: 4 }, { t: n[2], size: 26, color: "#94a3b8", gap: 2 }], { anchor: "left" });
    lab.position.set(7.4, 0, 0);
    const g = new THREE.Group(); g.add(slab, edges, lab); S7.stack.add(g); S7.layers.push({ g, slab, edges, lab });
  });
  S7.badges = [["ENKRIPSI DATA", "AES-256", 103.0], ["REGULASI", "UU PDP No. 27/2022", 104.8], ["KINERJA", "99,5% uptime · < 2 detik", 107.4]].map(([k, v, at], i) => {
    const c = card([{ t: k, size: 26, font: "mono", color: "#34d399", ls: 6 }, { t: v, size: 56, font: "serif", gap: 6 }], { w: 8.6, h: 2.4 });
    c.position.set(-12.5, 11 - i * 3.3, 0); c.userData.at = at; S7.stack.add(c); return c;
  });
}
S7.cam = (t) => {
  if (t < 100.5) { const v = kf(t, [[96.4, -14, 9, 31, -2.6, 6.8, 0], [100.5, -6.5, 9.5, 27, -2.6, 7, 0]]); return [V(v[0], v[1], v[2]), V(v[3], v[4], v[5])]; }
  const k = E(P(t, 100.5, 1.6)); const a = L(0.55, -0.3, E(P(t, 101.4, 9.2)));
  const orb = V(Math.sin(a) * 33 - 2.5, L(11, 9, P(t, 101.4, 9)), -44 + Math.cos(a) * 33), look = V(-2.6, 6.6, -44);
  return [V(-6.5, 9.5, 27).lerp(orb, k), V(-2.6, 7, 0).lerp(look, k)];
};
S7.update = (t) => {
  S7.bars.forEach((o) => {
    const g = EO(P(t, 97.0 + o.i * 0.35, 1.4)); const h = Math.max(0.01, o.h * g);
    o.b.scale.y = h; o.top.position.y = h + 0.01; o.val.position.y = h + 1.3; o.val.quaternion.copy(camera.quaternion);
    o.val.userData.redraw([{ t: fmt(o.v * g, 2), size: 120, font: "serif", color: o.i ? "#cbd5e1" : "#34d399" }]);
    o.nm.quaternion.copy(camera.quaternion); o.nm.position.y = 0.9; setOp(o.val, P(t, 97.2, 0.5)); setOp(o.nm, E(P(t, 97.4 + o.i * 0.2, 0.6)));
  });
  setOp(S7.title, E(P(t, 96.8, 0.8)));
  const w = EO(P(t, 99.4, 0.5)); setOp(S7.winG, w); S7.winG.position.set(-6.2, S7.bars[0].h + 3.0, 0); S7.winG.quaternion.copy(camera.quaternion); S7.winG.scale.setScalar(L(0.6, 1, w));
  S7.bars[0].b.material.emissiveIntensity = 0.35 + 0.5 * w * (0.6 + 0.4 * Math.sin(t * 4));
  const ex = E(P(t, 101.6, 1.6));
  S7.layers.forEach((l, i) => {
    l.g.position.y = 1.2 + i * L(0.62, 3.1, ex);
    setOp(l.lab, E(P(t, 102.0 + i * 0.25, 0.6))); l.lab.quaternion.copy(camera.quaternion);
    const hl = (i === 1 && t > 103 && t < 107.2) || (i === 0 && t > 107.4) || (i === 2 && t > 101.6 && t < 103) ? 1 : 0;
    l.edges.material.color.set("#10b981").multiplyScalar(2 + hl * 2.5 * (0.7 + 0.3 * Math.sin(t * 6)));
    l.slab.material.emissiveIntensity = 0.4 + hl * 0.9;
  });
  S7.badges.forEach((b) => { const o = EO(P(t, b.userData.at, 0.6)); setOp(b, o); b.position.x = L(-16, -12.5, o); b.quaternion.copy(camera.quaternion); });
};

// ===== SET 8 · Penutup
const S8 = addSet({ name: "closing", x0: 1720, t0: 110.6, t1: 120 });
{
  S8.logo = textMesh([{ t: "S-Talent AI", size: 300, font: "serif" }], { align: "center" });
  { const r = textMesh([{ t: "®", size: 90, font: "serif", color: "#94a3b8" }], { align: "center" }); r.position.set(7.35, 1.0, 0); S8.logo.add(r); }
  S8.tg = textMesh([{ t: "Mempertemukan talenta terdidik dengan peluang yang tepat.", size: 62, color: "#e2e8f0" }], { align: "center" });
  S8.tg2 = textMesh([{ t: "Untuk Semarang yang lebih cerdas.", size: 90, font: "serif", color: "#34d399" }], { align: "center", glow: 1.15 });
  S8.cr = textMesh([{ t: "PILAR SMART ECONOMY · PROPOSAL FINAL PROJECT SMART CITY · KELOMPOK 28", size: 26, font: "mono", color: "#34d399", ls: 6 }, { t: "Hansen Chang · Ahmad Yazid Arifuddin · Reza Aziz Simatupang", size: 32, color: "#e2e8f0", gap: 10 }, { t: "Departemen Teknologi Informasi · FTEIC · Institut Teknologi Sepuluh Nopember Surabaya", size: 26, color: "#94a3b8", gap: 6 }], { align: "center" });
  S8.logo.position.set(0, 10.2, 0); S8.tg.position.set(0, 6.9, 0); S8.tg2.position.set(0, 5.4, 0); S8.cr.position.set(0, 2.3, 0.5); S8.cr.scale.setScalar(1.3);
  S8.group.add(S8.logo, S8.tg, S8.tg2, S8.cr);
  S8.rings = [16, 19.5].map((r, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.03, 8, 240), new THREE.MeshBasicMaterial({ color: new THREE.Color("#10b981").multiplyScalar(2.2), toneMapped: false, transparent: true })); m.rotation.x = 1.25 + i * 0.1; m.position.set(0, 7.2, -9); S8.group.add(m); return m; });
}
S8.cam = (t) => { const k = P(t, 110.6, 9.4); return [V(0, L(7.2, 7.0, k), L(29, 25, E(k))), V(0, 6.6, 0)]; };
S8.update = (t) => {
  const r = E(P(t, 111.0, 1.2)); setOp(S8.logo, r); S8.logo.position.y = 10.2 - (1 - r) * 0.8; S8.logo.scale.setScalar(L(0.92, 1, r));
  setOp(S8.tg, E(P(t, 112.5, 0.9))); setOp(S8.tg2, E(P(t, 116.3, 0.9))); setOp(S8.cr, E(P(t, 113.8, 1.0)));
  S8.rings.forEach((m, i) => { m.rotation.z = t * 0.2 * (i ? -1 : 1); m.material.opacity = E(P(t, 111 + i * 0.3, 1.5)); m.scale.setScalar(L(1.4, 1, E(P(t, 111, 2)))); });
};

// ------------------------------------------------------------------ lower-third (HTML)
const LT = [
  [24.2, 29.2, "01 · Latar Belakang", "Paradoks SDM Kota Semarang", "IPM 85,80 vs TPT 5,65% — data BPS & PPID 2025"],
  [34.4, 38.9, "Pilar Smart Economy", "S-Talent AI®", "Smart Job Matching & Talent Analytics berbasis AI"],
  [40.1, 44.4, "02 · Portal Talenta", "AI Smart Job-Matching", "Verifikasi NIK Dukcapil · Ekstraksi skill NLP"],
  [46.0, 50.6, "Cosine Similarity", "Match Score < 2 detik", "Lowongan terverifikasi taksonomi SKKNI"],
  [64.2, 69.9, "Keputusan AI", "Ambang Match Score 75%", "≥ 75% lamar instan · < 75% upskilling BLK"],
  [71.1, 75.4, "03 · Dashboard Pemkot", "Talent Analytics & GIS", "Skill gap · Tracer study · Intervensi BLK"],
  [86.5, 90.6, "04 · Mitra Industri", "Unggah Lowongan Terverifikasi SKKNI", "KADIN · Apindo · UMKM · BKK Kampus"],
  [97.2, 100.9, "05 · Arsitektur & Keputusan", "Terpilih via AHP · Skor 4,30 / 5,00", "CR = 0,05 · Weighted Decision Matrix"],
  [103.4, 109.8, "Keamanan & Kinerja", "Cloud 4 Lapis · Region Jakarta", "AES-256 · UU PDP 27/2022 · Uptime 99,5%"],
];
const $ = (id) => document.getElementById(id);
function updateLT(t) {
  let cur = null;
  for (const l of LT) if (t >= l[0] - 0.01 && t <= l[1] + 0.4) cur = l;
  const lt = $("lt");
  if (!cur) { lt.style.opacity = 0; return; }
  const a = E(P(t, cur[0], 0.45)), b = t > cur[1] ? 1 - E(P(t, cur[1], 0.35)) : 1;
  $("ltk").textContent = cur[2]; $("ltt").textContent = cur[3]; $("lts").textContent = cur[4];
  lt.style.opacity = Math.min(a, b); lt.style.transform = `translateX(${-28 * (1 - a)}px)`;
  $("ltbox").style.clipPath = `inset(0 ${100 - 100 * E(P(t, cur[0] + 0.1, 0.55))}% 0 0)`;
}

// ------------------------------------------------------------------ kamera global & render
const tmpA = V(0, 0, 0), tmpB = V(0, 0, 0);
function camAt(t) {
  // transisi whip antar set (±0,35 s)
  for (let i = 1; i < SETS.length; i++) {
    const B = SETS[i].t0, A = SETS[i - 1];
    if (t > B - 0.35 && t < B + 0.35) {
      const [pa, la] = A.cam(B - 0.35), [pb, lb] = SETS[i].cam(B + 0.35);
      pa.x += A.x0; la.x += A.x0; pb.x += SETS[i].x0; lb.x += SETS[i].x0;
      const k = E(P(t, B - 0.35, 0.7));
      const pos = pa.clone().lerp(pb, k), look = la.clone().lerp(lb, k);
      pos.y += Math.sin(k * Math.PI) * 5; pos.z += Math.sin(k * Math.PI) * 6;
      return [pos, look, [A, SETS[i]]];
    }
  }
  const S = SETS.find((s) => t >= s.t0 && t < s.t1) || SETS[SETS.length - 1];
  const [p, l] = S.cam(t); p.x += S.x0; l.x += S.x0; return [p, l, [S]];
}
window.renderAt = async (t) => {
  const [pos, look, active] = camAt(t);
  camera.position.copy(pos); camera.lookAt(look);
  camera.fov = 35; camera.updateProjectionMatrix();
  for (const s of SETS) s.group.visible = active.includes(s);
  for (const s of SETS) if (s.screen) s.screen.userData.refl.visible = s.group.visible;
  for (const s of active) {
    s.update(Math.max(s.t0, Math.min(t, s.t1 + 0.3)));
    if (s.clip) await setScreenFrame(s.screen, Math.round((Math.max(t, s.clip[1]) - s.clip[1]) * 60));
  }
  // partikel
  const pa = particles.geometry.attributes.position;
  for (let i = 0; i < NP; i++) { const [x, y, z, sp] = pBase[i]; pa.setXYZ(i, x + Math.sin(t * 0.2 + i) * 0.6, (y + t * sp) % 36, z); }
  pa.needsUpdate = true;
  updateLT(t);
  $("fl").style.opacity = t >= 17.78 && t < 18.06 ? 0.42 * (1 - (t - 17.78) / 0.28) : 0;
  $("bk").style.opacity = E(P(t, 119.15, 0.85)) + (1 - E(P(t, 0, 0.6)));
  composer.render();
};

window.__ready = true;
