/* Physics 2 Lab: interactive figures for E&M, optics, relativity and quantum computing.
   Each widget mounts into <div class="w" data-w="name" data-o='{...}'> through EMW.mount(root).
   The canvas helpers, the mount code and the exam timer come from the Calc 3 and 4 Lab; the physics widgets are new. */
(function(){
"use strict";
const R = {};
const css = (el, v) => getComputedStyle(el).getPropertyValue(v).trim();
const DPR = () => Math.min(devicePixelRatio || 1, 2);
/* h is a height in px, or a function of the canvas width that returns one; fit() sizes and clears the canvas */
function canvas(el, h){
  const c = document.createElement('canvas'); el.appendChild(c);
  const ctx = c.getContext('2d');
  const H = () => typeof h === 'function' ? h(c.clientWidth || el.clientWidth || 600) : h;
  c.style.height = H() + 'px';
  let lw = -1, lh = -1, ld = -1;
  const fit = () => { const d = DPR(), hh = H(), cw = c.clientWidth;
    if (cw !== lw || hh !== lh || d !== ld){ c.style.height = hh + 'px'; c.width = Math.max(1, Math.round(cw * d)); c.height = Math.max(1, Math.round(hh * d)); lw = cw; lh = hh; ld = d; }
    ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, cw, hh); return [cw, hh]; };
  return { c, ctx, fit };
}
function ctl(el, html){ const d = document.createElement('div'); d.className = 'wc'; d.innerHTML = html; el.appendChild(d); return d; }
function note(el, t){ const d = document.createElement('div'); d.className = 'wn'; if (/<sub>/.test(t)) d.innerHTML = t; else d.textContent = t; el.appendChild(d); return d; }
function out(el){ const d = document.createElement('div'); d.className = 'wn wout'; el.appendChild(d); return d; }
function title(el, t){ const d = document.createElement('div'); d.className = 'wt'; d.textContent = t || ''; if (!t) d.style.display = 'none'; el.appendChild(d); return d; }
function onResize(el, f){ let t; const h = () => { if (!document.body.contains(el)){ removeEventListener('resize', h); return; } clearTimeout(t); t = setTimeout(f, 120); }; addEventListener('resize', h); }
/* --u, --wa (orange) and --wg (green) get lighter dark-mode values inside .w in lab.css */
function colors(el){ const p = document.createElement('span'); el.appendChild(p); const g = (v, fb) => { p.style.color = fb ? `var(${v}, ${fb})` : `var(${v})`; return getComputedStyle(p).color; }; const C = { ink: g('--ink'), mute: g('--muted'), co: g('--u'), warn: g('--danger'), zone: g('--card'), line: g('--line'), acc: g('--wa', '#dd7f1e'), grn: g('--wg', '#23996a') }; p.remove(); return C; }
function arrow(g, x1, y1, x2, y2, c, w){ g.strokeStyle = c; g.fillStyle = c; g.lineWidth = w || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); const a = Math.atan2(y2 - y1, x2 - x1), L = Math.max(6, Math.min(10, Math.hypot(x2 - x1, y2 - y1) * .45)); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - L * Math.cos(a - .45), y2 - L * Math.sin(a - .45)); g.lineTo(x2 - L * Math.cos(a + .45), y2 - L * Math.sin(a + .45)); g.closePath(); g.fill(); }
const sel = (list, v) => `<select aria-label="Choose">${list.map((o, i) => `<option value="${i}" ${i === (v || 0) ? 'selected' : ''}>${o.n}</option>`).join('')}</select>`;
const boxFor = (w, h, R) => { const a = w / h; return a >= 1 ? { x0: -R * a, x1: R * a, y0: -R, y1: R } : { x0: -R, x1: R, y0: -R / a, y1: R / a }; };

/* ---------- small shared helpers for the physics widgets ---------- */
const TAU = 2 * Math.PI, DEG = Math.PI / 180;
const font = el => css(el, '--ui') || 'system-ui,sans-serif';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const line = (g, x1, y1, x2, y2) => { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
const head = (g, x, y, a, L) => { g.beginPath(); g.moveTo(x, y); g.lineTo(x - L * Math.cos(a - .45), y - L * Math.sin(a - .45)); g.lineTo(x - L * Math.cos(a + .45), y - L * Math.sin(a + .45)); g.closePath(); g.fill(); };
/* canvas text. "V_C" or "R_{crit}" draws the part after _ as a subscript; o.a align, o.bl baseline, o.s size, o.b bold,
   o.bg draws a plate of that colour behind it (for labels on busy areas). Returns the box [x, y, w, h] for layout checks. */
const runs = s => String(s).split(/_(\{[^}]*\}|[A-Za-z0-9]+)/).map((p, i) => [i % 2 ? p.replace(/^\{|\}$/g, '') : p, i % 2 === 1]).filter(r => r[0]);
const text = (g, el, s, x, y, col, o = {}) => {
  const sz = o.s || 12, ss = Math.round(sz * .75), F = n => (o.b ? '700 ' : '') + n + 'px ' + font(el), R = runs(s), bl = o.bl || 'alphabetic';
  let W = 0; R.forEach(r => { g.font = F(r[1] ? ss : sz); r.push(g.measureText(r[0]).width); W += r[2]; });
  const x0 = o.a === 'center' ? x - W / 2 : o.a === 'right' ? x - W : x, top = bl === 'middle' ? y - sz * .55 : bl === 'top' ? y : bl === 'bottom' ? y - sz : y - sz * .78, bh = sz + (R.some(r => r[1]) ? sz * .25 : 0);
  const box = [x0 - 3, top - 1.5, W + 6, bh + 3];
  if (o.dry) return box;
  const ga = g.globalAlpha;
  if (o.bg){ g.fillStyle = o.bg; g.globalAlpha = .88; g.fillRect(box[0], box[1], box[2], box[3]); g.globalAlpha = ga; }
  g.fillStyle = col; g.textAlign = 'left'; g.textBaseline = bl; let xx = x0;
  R.forEach(([t, sub, wd]) => { g.font = F(sub ? ss : sz); g.fillText(t, xx, sub ? y + sz * .28 : y); xx += wd; });
  g.textBaseline = 'alphabetic'; return box; };
/* keeps the boxes of labels already drawn; pick() returns the first candidate [x, y, opts] whose box is free and on the canvas */
const hit = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
function placer(g, el, w, h){ const used = [];
  return { add(b){ used.push(b); return b; }, free: b => b[0] >= 0 && b[1] >= 0 && b[0] + b[2] <= w && b[1] + b[3] <= h && !used.some(u => hit(u, b)),
    pick(s, cands, col, o = {}){ for (const [x, y, oo] of cands){ const q = Object.assign({}, o, oo), b = text(g, el, s, x, y, col, Object.assign({ dry: 1 }, q)); if (this.free(b)) return this.add(text(g, el, s, x, y, col, q)); }
      /* nowhere is free: take the candidate that overlaps the fewest labels */
      const n = c => { const b = text(g, el, s, c[0], c[1], col, Object.assign({ dry: 1 }, o, c[2])); return used.filter(u => hit(u, b)).length + (this.free(b) ? 0 : .5); };
      const [x, y, oo] = cands.reduce((a, c) => n(c) < n(a) ? c : a); return this.add(text(g, el, s, x, y, col, Object.assign({}, o, oo))); } }; }
/* the × marks of a field into the page, centred so that none is cut at an edge; boxes in skip stay clear */
function crosses(g, C, x0, y0, x1, y1, st, al, skip = []){
  const nx = Math.floor((x1 - x0 - 8) / st) + 1, ny = Math.floor((y1 - y0 - 8) / st) + 1, ox = x0 + (x1 - x0 - (nx - 1) * st) / 2, oy = y0 + (y1 - y0 - (ny - 1) * st) / 2;
  g.strokeStyle = C.mute; g.globalAlpha = al; g.lineWidth = 1.1;
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++){ const x = ox + i * st, y = oy + j * st; if (skip.some(b => hit(b, [x - 5, y - 5, 10, 10]))) continue; line(g, x - 3.5, y - 3.5, x + 3.5, y + 3.5); line(g, x - 3.5, y + 3.5, x + 3.5, y - 3.5); }
  g.globalAlpha = 1; }
const pos = (c, e) => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
const show = (n, on) => { if (n) n.style.display = on ? '' : 'none'; };
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const sup = n => String(n).split('').map(ch => ch === '-' ? '⁻' : SUP[+ch] || ch).join('');
const neg = s => String(s).replace(/^-/, '−');
const sci = (v, n = 3) => { if (!v) return '0'; let e = Math.floor(Math.log10(Math.abs(v))), m = v / 10 ** e; if (Math.abs(+m.toFixed(n - 1)) >= 10){ m /= 10; e++; } return neg(m.toFixed(n - 1)) + ' × 10' + sup(e); };
const sig = (v, n = 3) => { if (!isFinite(v)) return '∞'; if (Math.abs(v) < 1e-12) return '0'; const a = Math.abs(v); return a >= 1e5 || a < 1e-3 ? sci(v, n) : neg(String(+v.toPrecision(n))); };
const num = v => Math.abs(v) < 1e-9 ? '0' : neg(String(+v.toPrecision(4)));
const nice = (span, n) => { const raw = span / n, p = 10 ** Math.floor(Math.log10(raw)), f = raw / p; return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p; };
const piLab = v => { const k = Math.round(v / Math.PI); return k === 0 ? '0' : k === 1 ? 'π' : k === -1 ? '−π' : neg(k) + 'π'; };
/* a slider: <label>name <input data-k> <output data-k></label>; wire() keeps the outputs up to date and calls f(key) on input */
const rg = (k, lab, min, max, step, v) => `<label><span>${lab}</span> <input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${lab.replace(/<[^>]+>/g, '')}"> <output data-k="${k}"></output></label>`;
function wire(cc, fmt, f){
  const I = {}, sh = k => { const o2 = cc.querySelector(`output[data-k="${k}"]`); if (o2) o2.textContent = fmt[k] ? fmt[k](+I[k].value) : I[k].value; };
  cc.querySelectorAll('input[type=range][data-k]').forEach(i => { const k = i.dataset.k; I[k] = i; sh(k); i.addEventListener('input', () => { sh(k); f(k); }); });
  return { I, v: k => +I[k].value, set(k, x){ I[k].value = x; sh(k); }, lab: k => I[k].closest('label') };
}
/* plot frame with a light grid; returns the maps X, Y, the inverse ix and the plot edges */
function frame(g, el, C, w, h, xr, yr, o = {}){
  /* the y title sits above the plot (o.yin: inside it, on a plate); the x title sits at the right end of the tick row */
  const L = o.l ?? 46, Rm = o.r ?? 12, y0 = o.y || 0, ph = o.h || h, T = y0 + (o.t ?? (o.yl && !o.yin ? 24 : 10)), B = y0 + ph - (o.b ?? 24);
  const X = x => L + (x - xr[0]) / (xr[1] - xr[0]) * (w - Rm - L), Y = y => B - (y - yr[0]) / (yr[1] - yr[0]) * (B - T);
  const grid = (lo, hi, st, f) => { if (!(st > 0)) return; for (let k = Math.ceil(lo / st - 1e-9); k * st <= hi + 1e-9; k++) f(k * st); };
  const xtW = o.xt && !o.nox ? text(g, el, o.xt, 0, 0, C.ink, { b: 1, dry: 1 })[2] : 0;
  g.font = '11px ' + font(el); g.lineWidth = 1; g.setLineDash([]); g.globalAlpha = 1;
  g.textAlign = 'right'; grid(yr[0], yr[1], o.ys || nice(yr[1] - yr[0], o.yn || 4), v => { const py = Y(v); g.strokeStyle = C.line; line(g, L, py, w - Rm, py); g.fillStyle = C.mute; g.fillText((o.yf || num)(v), L - 5, Math.abs(py - B) < 1 && !o.nox ? py - 1 : py + 4); });
  g.textAlign = 'center'; grid(xr[0], xr[1], o.xs || nice(xr[1] - xr[0], o.xn || 6), v => { const px = X(v); g.strokeStyle = C.line; line(g, px, T, px, B); if (!o.nox){ const s = (o.xf || num)(v); if (px + g.measureText(s).width / 2 < w - Rm - xtW - 6){ g.fillStyle = C.mute; g.fillText(s, px, B + 14); } } });
  g.strokeStyle = C.mute; line(g, L, T, L, B); const zy = yr[0] <= 0 && yr[1] >= 0 ? Y(0) : B; line(g, L, zy, w - Rm, zy);
  g.textAlign = 'left';
  if (o.yl) o.yin ? text(g, el, o.yl, L + 6, T + 13, C.ink, { b: 1, bg: C.zone }) : text(g, el, o.yl, L + 4, T - 8, C.ink, { b: 1 });
  if (o.xt) o.nox ? text(g, el, o.xt, w - Rm - 2, zy - 6, C.ink, { b: 1, a: 'right', bg: C.zone }) : text(g, el, o.xt, w - Rm, B + 15, C.ink, { b: 1, a: 'right' });
  return { X, Y, L, R: w - Rm, T, B, ix: px => xr[0] + (px - L) / (w - Rm - L) * (xr[1] - xr[0]) };
}
const clip = (g, P, f) => { g.save(); g.beginPath(); g.rect(P.L, P.T - 3, P.R - P.L, P.B - P.T + 6); g.clip(); f(); g.restore(); };
function curve(g, P, f, x0, x1, col, lw, dash, n){ g.strokeStyle = col; g.lineWidth = lw || 2; g.setLineDash(dash || []); g.beginPath(); let on = false; const N = n || 400; for (let i = 0; i <= N; i++){ const x = x0 + (x1 - x0) * i / N, y = f(x); if (!isFinite(y)){ on = false; continue; } const px = P.X(x), py = clamp(P.Y(y), -1e4, 1e4); on ? g.lineTo(px, py) : g.moveTo(px, py); on = true; } g.stroke(); g.setLineDash([]); }
const dot = (g, x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
/* pointer down + drag, and plain mouse hover, all report a position on the canvas */
function scrub(c, f){ let on = false; c.addEventListener('pointerdown', e => { on = true; try { c.setPointerCapture(e.pointerId); } catch(_){} f(pos(c, e)); }); c.addEventListener('pointermove', e => { if (on || e.pointerType === 'mouse') f(pos(c, e)); }); ['pointerup', 'pointercancel'].forEach(t => c.addEventListener(t, () => on = false)); }
/* redraw on width change (window resize, a hidden tab being shown) and on a dark mode switch */
function live(el, f){
  let lw = -1; const chk = () => { const W = el.clientWidth; if (W !== lw){ lw = W; f(); } };
  if ('ResizeObserver' in window){ const ro = new ResizeObserver(() => { if (!document.body.contains(el)){ ro.disconnect(); return; } chk(); }); ro.observe(el); } else onResize(el, f);
  themeWatch(el, f); lw = el.clientWidth; f();
}
/* animation loop that sleeps while paused or scrolled out of view; starts paused if the reader asked for reduced motion */
const reduced = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
function anim(el, step){
  let on = !reduced(), vis = true, raf = 0, last = 0;
  const loop = t => { raf = 0; if (!document.body.contains(el)) return; const dt = last ? Math.min(.05, (t - last) / 1000) : 0; last = t; step(dt); if (on && vis) raf = requestAnimationFrame(loop); else last = 0; };
  const kick = () => { if (!raf && on && vis) raf = requestAnimationFrame(loop); };
  if ('IntersectionObserver' in window){ const io = new IntersectionObserver(es => { if (!document.body.contains(el)){ io.disconnect(); return; } vis = es.some(x => x.isIntersecting); kick(); }); io.observe(el); }
  return { get on(){ return on; }, set(v){ on = v; if (v) kick(); else last = 0; }, kick };
}
function playBtn(btn, A, redraw){ const lab = () => { btn.textContent = A.on ? 'Pause' : 'Play'; btn.setAttribute('aria-pressed', A.on ? 'false' : 'true'); }; btn.onclick = () => { A.set(!A.on); lab(); redraw(); }; lab(); }

/* ---------- 1. electric field lines and equipotentials of point charges ---------- */
const EQ = [
  { n: 'Dipole: +q and −q', q: [[-1, 0, 1], [1, 0, -1]] },
  { n: 'Two like charges: +q and +q', q: [[-1, 0, 1], [1, 0, 1]] },
  { n: '+2q and −q', q: [[-1, 0, 2], [1, 0, -1]] },
  { n: 'Quadrupole', q: [[-1, 1, 1], [1, 1, -1], [1, -1, 1], [-1, -1, -1]] }];
R.efield = (el, o) => {
  title(el, o.title || 'Electric field of point charges: drag the charges');
  const PR = (Array.isArray(o.q) && o.q.length ? [{ n: 'This setup', q: o.q }] : []).concat(EQ);
  const { c, ctx, fit } = canvas(el, 340); c.style.touchAction = 'none';
  const cc = ctl(el, sel(PR, 0) + '<button type="button" class="wbtn" data-a="m"></button>');
  const s = cc.querySelector('select'), mb = cc.querySelector('button');
  note(el, 'Drag a charge and the picture follows it. Field lines leave + charges and end on − charges; equipotentials cross them at right angles. Tap empty space to read E and V there (units with k = 1 and q = 1).');
  const res = out(el);
  let Q = [], mode = o.mode === 'equip' ? 'equip' : 'lines', probe = null, pick = -1, box = boxFor(600, 340, 3), sx = 1, raf = 0;
  const load = () => { Q = PR[+s.value].q.map(([x, y, q]) => ({ x: +x, y: +y, q: +q })); };
  const Ef = (x, y) => { let ex = 0, ey = 0; for (const k of Q){ const dx = x - k.x, dy = y - k.y, r2 = dx * dx + dy * dy, r3 = r2 * Math.sqrt(r2) || 1e-12; ex += k.q * dx / r3; ey += k.q * dy / r3; } return [ex, ey]; };
  const Vf = (x, y) => { let v = 0; for (const k of Q) v += k.q / (Math.hypot(x - k.x, y - k.y) || 1e-9); return v; };
  const dir = (x, y, sg) => { const [a, b] = Ef(x, y), m = Math.hypot(a, b); return m < 1e-9 || !isFinite(m) ? null : [sg * a / m, sg * b / m]; };
  /* RK4 along the unit field direction; stops at a charge, past the edge, or where E = 0 */
  const trace = (x, y, sg, ds) => { const pts = [[x, y]]; let end = 'edge';
    for (let i = 0; i < 1400; i++){
      const k1 = dir(x, y, sg); if (!k1){ end = 'null'; break; }
      const k2 = dir(x + k1[0] * ds / 2, y + k1[1] * ds / 2, sg), k3 = k2 && dir(x + k2[0] * ds / 2, y + k2[1] * ds / 2, sg), k4 = k3 && dir(x + k3[0] * ds, y + k3[1] * ds, sg);
      if (!k4){ end = 'null'; break; }
      const nx = x + ds * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]) / 6, ny = y + ds * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]) / 6;
      if (i > 20 && Math.hypot(nx - x, ny - y) < ds * .2){ end = 'null'; break; } // stuck at a null point
      x = nx; y = ny; pts.push([x, y]);
      if (x < box.x0 - .4 || x > box.x1 + .4 || y < box.y0 - .4 || y > box.y1 + .4) break;
      let hit = null; if (i > 3) for (const k of Q) if (Math.hypot(x - k.x, y - k.y) < .09){ hit = k; break; }
      if (hit){ pts.push([hit.x, hit.y]); end = 'charge'; break; }
    } return { pts, end }; };
  const toP = (x, y) => [(x - box.x0) * sx, (box.y1 - y) * sx], toW = (px, py) => [box.x0 + px / sx, box.y1 - py / sx];
  const LV = [.15, .3, .5, .75, 1, 1.5, 2.5, 4];
  const SEG = { 1: [[3, 2]], 2: [[2, 1]], 3: [[3, 1]], 4: [[0, 1]], 6: [[0, 2]], 7: [[0, 3]], 8: [[0, 3]], 9: [[0, 2]], 11: [[0, 1]], 12: [[3, 1]], 13: [[2, 1]], 14: [[3, 2]] };
  const draw = () => {
    const [w, h] = fit(), C = colors(el), g = ctx; box = boxFor(w, h, 3); sx = w / (box.x1 - box.x0);
    mb.textContent = mode === 'lines' ? 'Show equipotentials' : 'Show field lines';
    /* faint direction arrows on a grid */
    g.strokeStyle = C.mute; g.fillStyle = C.mute; g.globalAlpha = mode === 'lines' ? .28 : .3; g.lineWidth = 1;
    for (let px = 17; px < w; px += 34) for (let py = 17; py < h; py += 34){ const [x, y] = toW(px, py); if (Q.some(k => Math.hypot(x - k.x, y - k.y) < .3)) continue; const d = dir(x, y, 1); if (!d) continue; line(g, px - d[0] * 7, py + d[1] * 7, px + d[0] * 7, py - d[1] * 7); head(g, px + d[0] * 7, py - d[1] * 7, Math.atan2(-d[1], d[0]), 4); }
    g.globalAlpha = 1;
    if (mode === 'lines'){
      const ds = .025, lines = [];
      Q.filter(k => k.q > 0).forEach(k => { const n = Math.max(4, Math.round(10 * k.q)); for (let i = 0; i < n; i++){ const a = (i + .5) * TAU / n; lines.push(Object.assign(trace(k.x + .1 * Math.cos(a), k.y + .1 * Math.sin(a), 1, ds), { sg: 1 })); } });
      /* lines that reach a − charge from far away (not from a + charge) are traced backwards from it */
      Q.filter(k => k.q < 0).forEach(k => { const n = Math.max(4, Math.round(-10 * k.q)); for (let i = 0; i < n; i++){ const a = (i + .5) * TAU / n, t = trace(k.x + .1 * Math.cos(a), k.y + .1 * Math.sin(a), -1, ds); if (t.end !== 'charge') lines.push(Object.assign(t, { sg: -1 })); } });
      g.strokeStyle = C.ink; g.fillStyle = C.ink; g.lineWidth = 1.4; g.globalAlpha = .78;
      lines.forEach(L => { const P = L.pts.map(p => toP(p[0], p[1])); g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke();
        let acc = 0, next = 46; for (let i = 1; i < P.length; i++){ acc += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (acc >= next){ next += 92; const a = Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0]) + (L.sg < 0 ? Math.PI : 0); head(g, P[i][0], P[i][1], a, 7); } } });
      g.globalAlpha = 1;
    } else {
      /* equipotentials by marching squares on a 6 px grid */
      const cs = 6, nx = Math.ceil(w / cs) + 1, ny = Math.ceil(h / cs) + 1, V = new Float32Array(nx * ny);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++){ const [x, y] = toW(i * cs, j * cs); V[j * nx + i] = clamp(Vf(x, y), -60, 60); }
      [0].concat(LV, LV.map(v => -v)).forEach(Lv => {
        const k = LV.indexOf(Math.abs(Lv)); g.lineWidth = Lv ? 1.5 : 1.8; g.strokeStyle = Lv > 0 ? C.warn : Lv < 0 ? C.co : C.mute; g.globalAlpha = Lv ? .45 + .55 * (k + 1) / LV.length : .9; g.setLineDash(Lv ? [] : [5, 4]);
        g.beginPath();
        for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++){
          const a = V[j * nx + i], b = V[j * nx + i + 1], d = V[(j + 1) * nx + i], cR = V[(j + 1) * nx + i + 1];
          const id = (a > Lv ? 8 : 0) | (b > Lv ? 4 : 0) | (cR > Lv ? 2 : 0) | (d > Lv ? 1 : 0); if (!id || id === 15) continue;
          const ep = e => { const X0 = i * cs, Y0 = j * cs; if (e === 0) return [X0 + cs * (Lv - a) / (b - a), Y0]; if (e === 1) return [X0 + cs, Y0 + cs * (Lv - b) / (cR - b)]; if (e === 2) return [X0 + cs * (Lv - d) / (cR - d), Y0 + cs]; return [X0, Y0 + cs * (Lv - a) / (d - a)]; };
          let segs = SEG[id]; if (id === 5 || id === 10){ const ctr = (a + b + cR + d) / 4 > Lv; segs = (id === 5) === ctr ? [[0, 3], [2, 1]] : [[0, 1], [3, 2]]; }
          segs.forEach(([e1, e2]) => { const p = ep(e1), q = ep(e2); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); });
        }
        g.stroke();
      });
      g.globalAlpha = 1; g.setLineDash([]);
    }
    /* the charges */
    Q.forEach(k => { const [px, py] = toP(k.x, k.y); dot(g, px, py, 12, k.q > 0 ? C.warn : C.co); g.lineWidth = 2; g.strokeStyle = C.zone; g.beginPath(); g.arc(px, py, 12, 0, TAU); g.stroke();
      text(g, el, (k.q > 0 ? '+' : '−') + (Math.abs(k.q) === 1 ? '' : Math.abs(k.q)), px, py + 1, '#fff', { a: 'center', bl: 'middle', b: 1, s: Math.abs(k.q) === 1 ? 16 : 12 }); });
    let pr = '';
    if (probe){ const [x, y] = probe, [ex, ey] = Ef(x, y), m = Math.hypot(ex, ey), [px, py] = toP(x, y);
      g.strokeStyle = C.ink; g.lineWidth = 1.5; line(g, px - 6, py, px + 6, py); line(g, px, py - 6, px, py + 6);
      if (m > 1e-9) arrow(g, px, py, px + ex / m * 40, py - ey / m * 40, C.acc, 3);
      pr = ` At (${neg(x.toFixed(2))}, ${neg(y.toFixed(2))}): E = ⟨${neg(ex.toFixed(3))}, ${neg(ey.toFixed(3))}⟩, |E| = <b>${sig(m)}</b>, V = <b>${sig(Vf(x, y))}</b> (orange arrow: the direction of E).`; }
    const net = Q.reduce((a, k) => a + k.q, 0);
    res.innerHTML = 'Charges: ' + Q.map(k => `${k.q > 0 ? '+' : '−'}${Math.abs(k.q) === 1 ? '' : Math.abs(k.q)}q at (${neg(k.x.toFixed(1))}, ${neg(k.y.toFixed(1))})`).join(', ') + `. Net charge ${net > 0 ? '+' : net < 0 ? '−' : ''}${Math.abs(net)}${net ? 'q' : ''}.` + (mode === 'equip' ? ' Red curves: V &gt; 0, blue: V &lt; 0, grey dashed: V = 0. Levels at V = ±0.15, ±0.3, ±0.5, ±0.75, ±1, ±1.5, ±2.5, ±4.' : '') + pr;
  };
  const req = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(); }); };
  c.addEventListener('pointerdown', e => { const [px, py] = pos(c, e); let best = -1, bd = 24; Q.forEach((k, i) => { const [qx, qy] = toP(k.x, k.y), d = Math.hypot(px - qx, py - qy); if (d < bd){ bd = d; best = i; } });
    if (best >= 0){ pick = best; try { c.setPointerCapture(e.pointerId); } catch(_){} } else { probe = toW(px, py); req(); } });
  c.addEventListener('pointermove', e => { if (pick < 0) return; let [x, y] = toW(...pos(c, e)); x = clamp(x, box.x0 + .2, box.x1 - .2); y = clamp(y, box.y0 + .2, box.y1 - .2); if (Q.every((k, i) => i === pick || Math.hypot(x - k.x, y - k.y) > .3)){ Q[pick].x = x; Q[pick].y = y; } req(); });
  ['pointerup', 'pointercancel'].forEach(t => c.addEventListener(t, () => pick = -1));
  s.addEventListener('input', () => { load(); probe = null; draw(); });
  mb.onclick = () => { mode = mode === 'lines' ? 'equip' : 'lines'; draw(); };
  load(); live(el, draw);
};

/* ---------- 2. R-C and R-L circuits: the time constant ---------- */
R.rc = (el, o) => {
  const TT = { rc: 'R-C circuit: charging and discharging', rl: 'R-L circuit: current growth and decay' };
  let kind = o.kind === 'rl' ? 'rl' : 'rc';
  const tt = title(el, o.title || TT[kind]);
  const { c, ctx, fit } = canvas(el, 330); c.style.touchAction = 'pan-y';
  const cc = ctl(el, `<select data-s="k" aria-label="Circuit"><option value="rc">R-C circuit</option><option value="rl">R-L circuit</option></select><select data-s="m" aria-label="What happens"><option value="charge"></option><option value="decay"></option></select>` +
    rg('R', 'R', 1, 100, 1, 10) + rg('Rl', 'R', 1, 100, 1, 10) + rg('C', 'C', 1, 100, 1, 10) + rg('L', 'L', 10, 1000, 10, 100) + rg('E', 'ℰ', 1, 24, 1, 12));
  const ks = cc.querySelector('[data-s=k]'), ms = cc.querySelector('[data-s=m]'); ks.value = kind; ms.value = o.mode === 'decay' ? 'decay' : 'charge';
  const S = wire(cc, { R: v => v + ' kΩ', Rl: v => v + ' Ω', C: v => v + ' μF', L: v => eng(v * 1e-3, 'H'), E: v => v + ' V' }, () => draw());
  note(el, 'Drag or hover across the plot to read the values at any moment. Time is measured in units of τ, so the curves keep their shape: the sliders change τ itself and the scale. After one τ a growing curve is 63% of the way there; a decaying one is down to 37%.');
  const res = out(el); let tc = 1, P1 = null;
  const setup = () => { kind = ks.value; const rc = kind === 'rc'; show(S.lab('R'), rc); show(S.lab('C'), rc); show(S.lab('Rl'), !rc); show(S.lab('L'), !rc);
    ms.options[0].text = rc ? 'Charging (switch to ℰ)' : 'Current growing (switch closed)'; ms.options[1].text = rc ? 'Discharging (ℰ removed)' : 'Current decaying (ℰ shorted out)'; if (!o.title) tt.textContent = TT[kind]; };
  const tf = s => eng(s, 's');
  const draw = () => {
    const [w, h] = fit(), C = colors(el), g = ctx, rc = kind === 'rc', ch = ms.value === 'charge', E = S.v('E');
    const Rv = rc ? S.v('R') * 1e3 : S.v('Rl'), Cv = S.v('C') * 1e-6, Lv = S.v('L') * 1e-3, tau = rc ? Rv * Cv : Lv / Rv, I0 = E / Rv;
    const [is, iu] = I0 >= 1 ? [1, 'A'] : [1e3, 'mA'], grow = t => 1 - Math.exp(-t), fall = t => Math.exp(-t);
    /* top panel: V_C (rc) or i (rl); bottom panel: i (rc) or v_L (rl) */
    const topF = rc ? (ch ? t => E * grow(t) : t => E * fall(t)) : (ch ? t => I0 * is * grow(t) : t => I0 * is * fall(t));
    const botF = rc ? (ch ? t => I0 * is * fall(t) : t => -I0 * is * fall(t)) : (ch ? t => E * fall(t) : t => -E * fall(t));
    const tM = rc ? E : I0 * is, bM = rc ? I0 * is : E;
    const tl = rc ? 'V_C (V)' : `i (${iu})`, bl = rc ? `i (${iu})` : 'v_L (V)';
    const hh = Math.floor((h - 8) / 2), xf = v => v === 0 ? '0' : v === 1 ? 'τ' : v + 'τ';
    P1 = frame(g, el, C, w, h, [0, 5], [0, tM * 1.15], { y: 0, h: hh, b: 6, nox: 1, xs: 1, yl: tl });
    const P2 = frame(g, el, C, w, h, [0, 5], ch ? [0, bM * 1.15] : [-bM * 1.15, 0], { y: hh + 2, h: h - hh - 2, xs: 1, xf, yl: bl, xt: 't' });
    const cT = rc ? C.co : C.acc, cB = rc ? C.acc : C.co;
    /* the τ mark and the 63% / 37% level */
    g.strokeStyle = C.mute; g.setLineDash([5, 4]); g.lineWidth = 1.2; line(g, P1.X(1), P1.T, P1.X(1), P2.B);
    const lvl = ch ? .632 : .368; line(g, P1.L, P1.Y(lvl * tM), P1.X(1), P1.Y(lvl * tM)); g.setLineDash([]);
    text(g, el, ch ? '63%' : '37%', P1.L + 4, P1.Y(lvl * tM) - 4, C.mute, { s: 11 });
    text(g, el, 'τ = ' + tf(tau), P1.X(1) + 5, P1.T + 14, C.mute, { s: 11, bg: C.zone });
    clip(g, P1, () => curve(g, P1, topF, 0, 5, cT, 2.6)); clip(g, P2, () => curve(g, P2, botF, 0, 5, cB, 2.6));
    /* the cursor */
    const x = P1.X(tc); g.strokeStyle = C.ink; g.globalAlpha = .45; g.lineWidth = 1; line(g, x, P1.T, x, P2.B); g.globalAlpha = 1;
    dot(g, x, P1.Y(topF(tc)), 5, cT); dot(g, x, P2.Y(botF(tc)), 5, cB);
    const t = tc * tau, a = topF(tc), b = botF(tc);
    res.innerHTML = `τ = ${rc ? 'RC' : 'L/R'} = <b>${tf(tau)}</b>. At t = <b>${tf(t)}</b> (${tc.toFixed(2)} τ): ` + (rc
      ? `V<sub>C</sub> = <b>${sig(a)} V</b>, q = CV<sub>C</sub> = ${eng(Cv * a, 'C')}, i = <b>${sig(b)} ${iu}</b>, energy in C = ½CV<sub>C</sub>² = ${eng(.5 * Cv * a * a, 'J')}.`
      : `i = <b>${sig(a)} ${iu}</b>, v<sub>L</sub> = L di/dt = <b>${sig(b)} V</b>, energy in L = ½Li² = ${eng(.5 * Lv * (a / is) ** 2, 'J')}.`)
      + (ch ? ` Final value: ${rc ? `V<sub>C</sub> = ℰ = ${E} V` : `i = ℰ/R = ${sig(I0 * is)} ${iu}`}.` : ` It started at ${rc ? `V<sub>C</sub> = ${E} V` : `i = ${sig(I0 * is)} ${iu}`}.`);
  };
  scrub(c, ([px]) => { if (!P1) return; tc = clamp(P1.ix(px), 0, 5); draw(); });
  ks.addEventListener('input', () => { setup(); draw(); }); ms.addEventListener('input', draw);
  setup(); live(el, draw);
};

/* ---------- 3. L-C oscillation and the damped L-R-C circuit ---------- */
/* q(t)/Q and i(t)/Q for a capacitor that starts with charge Q and no current */
function lrc(L, C, R){
  const w0 = 1 / Math.sqrt(L * C), a = R / (2 * L), r = a / w0;
  if (Math.abs(r - 1) < 1e-9) return { w0, a, reg: 'crit', q: t => (1 + a * t) * Math.exp(-a * t), i: t => -a * a * t * Math.exp(-a * t) };
  if (r < 1){ const wd = Math.sqrt(w0 * w0 - a * a); return { w0, a, wd, reg: 'under', q: t => Math.exp(-a * t) * (Math.cos(wd * t) + a / wd * Math.sin(wd * t)), i: t => -Math.exp(-a * t) * w0 * w0 / wd * Math.sin(wd * t) }; }
  const k = Math.sqrt(a * a - w0 * w0), s1 = -a + k, s2 = -a - k;
  return { w0, a, reg: 'over', q: t => (s2 * Math.exp(s1 * t) - s1 * Math.exp(s2 * t)) / (s2 - s1), i: t => s1 * s2 * (Math.exp(s1 * t) - Math.exp(s2 * t)) / (s2 - s1) };
}
R.lcr = (el, o) => {
  const TT = { lc: 'L-C circuit: charge sloshing back and forth', damped: 'L-R-C circuit: damped oscillation' };
  const tt = title(el, o.title || TT[o.kind === 'damped' ? 'damped' : 'lc']);
  const { c, ctx, fit } = canvas(el, 340); c.style.touchAction = 'pan-y';
  const cc = ctl(el, `<select aria-label="Circuit"><option value="lc">L-C circuit (R = 0)</option><option value="damped">L-R-C circuit (damped)</option></select>` + rg('L', 'L', 1, 100, 1, o.L || 10) + rg('C', 'C', 1, 100, 1, o.C || 10) + rg('R', 'R', 0, 200, .1, o.R ?? 20) + '<button type="button" class="wbtn" data-a="crit">Set R = R<sub>crit</sub></button>');
  const ks = cc.querySelector('select'), cb = cc.querySelector('[data-a=crit]'); ks.value = o.kind === 'damped' ? 'damped' : 'lc';
  const S = wire(cc, { L: v => v + ' mH', C: v => v + ' μF', R: v => v.toFixed(1) + ' Ω' }, () => draw());
  note(el, 'The capacitor starts charged to 10 V with no current. Top: the charge q(t). Bottom: where the energy is, electric in C (blue) and magnetic in L (orange). Drag or hover to read values. In the damped circuit, slide R past R<sub>crit</sub> and the oscillation stops.');
  const res = out(el); let tc = .25, P1 = null, span = 1;
  const setup = () => { const d = ks.value === 'damped'; show(S.lab('R'), d); show(cb, d); if (!o.title) tt.textContent = TT[ks.value]; };
  const draw = () => {
    const [w, h] = fit(), C = colors(el), g = ctx, d = ks.value === 'damped', Lv = S.v('L') * 1e-3, Cv = S.v('C') * 1e-6, Rv = d ? S.v('R') : 0;
    const M = lrc(Lv, Cv, Rv), T0 = TAU / M.w0, Q0 = Cv * 10; span = 4 * T0 * 1e3; // in ms
    const q = tm => M.q(tm / 1e3), UE = tm => q(tm) ** 2, UB = tm => (M.i(tm / 1e3) / M.w0) ** 2; // fractions of U0 = Q²/2C
    const hh = Math.floor(h * .55);
    P1 = frame(g, el, C, w, h, [0, span], [-1.12, 1.12], { y: 0, h: hh, b: 6, nox: 1, yl: 'q / Q', ys: .5 });
    const P2 = frame(g, el, C, w, h, [0, span], [0, 1.1], { y: hh + 2, h: h - hh - 2, yl: 'energy / U₀', ys: .5, xt: 't (ms)' });
    if (M.reg === 'under' && M.a > 0) clip(g, P1, () => { curve(g, P1, tm => Math.exp(-M.a * tm / 1e3), 0, span, C.mute, 1.2, [5, 4]); curve(g, P1, tm => -Math.exp(-M.a * tm / 1e3), 0, span, C.mute, 1.2, [5, 4]); });
    clip(g, P1, () => curve(g, P1, q, 0, span, C.co, 2.6, null, 600));
    /* stacked energy: U_E at the bottom, U_B on top of it */
    const N = 400, band = (lo, hi, col) => { g.fillStyle = col; g.globalAlpha = .35; g.beginPath(); for (let k = 0; k <= N; k++){ const tm = span * k / N; g.lineTo(P2.X(tm), P2.Y(hi(tm))); } for (let k = N; k >= 0; k--){ const tm = span * k / N; g.lineTo(P2.X(tm), P2.Y(lo(tm))); } g.closePath(); g.fill(); g.globalAlpha = 1; };
    band(() => 0, UE, C.co); band(UE, tm => UE(tm) + UB(tm), C.acc);
    curve(g, P2, UE, 0, span, C.co, 1.6, null, 600); curve(g, P2, tm => UE(tm) + UB(tm), 0, span, C.ink, 1.4, d ? null : [4, 3], 600);
    /* legend in the strip above the energy plot */
    const lg = (s, x, col) => { const b = text(g, el, s, x, P2.T - 8, col, { b: 1, s: 12, a: 'right' }); g.fillStyle = col; g.globalAlpha = .5; g.fillRect(b[0] - 13, P2.T - 17, 10, 10); g.globalAlpha = 1; return b[0] - 18; };
    lg('U_E (in C)', lg('U_B (in L)', P2.R, C.acc), C.co);
    const tm = tc * span, x = P1.X(tm); g.strokeStyle = C.ink; g.globalAlpha = .45; g.lineWidth = 1; line(g, x, P1.T, x, P2.B); g.globalAlpha = 1;
    dot(g, x, P1.Y(q(tm)), 5, C.co);
    const Rc = 2 * Math.sqrt(Lv / Cv), crit = d && Math.abs(Rv - Rc) / Rc < .02, reg = !d ? 'No resistance, so it oscillates forever' : crit ? '<b>critically damped</b> (R ≈ R<sub>crit</sub>): back to zero as fast as possible, with no overshoot' : M.reg === 'under' ? '<b>underdamped</b> (R &lt; R<sub>crit</sub>): it oscillates while the amplitude dies away' : '<b>overdamped</b> (R &gt; R<sub>crit</sub>): it creeps back to zero without oscillating';
    const Ttxt = crit ? 'no oscillation, so no period' : M.reg === 'under' ? (d && Rv > 0 ? `ω′ = √(1/LC − R²/4L²) = <b>${sig(M.wd)} rad/s</b>, period T′ = 2π/ω′ = <b>${sig(TAU / M.wd * 1e3)} ms</b>` : `period T = 2π√(LC) = <b>${sig(T0 * 1e3)} ms</b>, f = ${sig(1 / T0)} Hz`) : 'no period';
    res.innerHTML = `ω₀ = 1/√(LC) = <b>${sig(M.w0)} rad/s</b>; ${Ttxt}. ` + (d ? `α = R/2L = ${sig(M.a)} s⁻¹, R<sub>crit</sub> = 2√(L/C) = <b>${sig(Rc)} Ω</b>: ${reg}. ` : reg + '. ') +
      `At t = ${sig(tm)} ms: q = ${eng(q(tm) * Q0, 'C')} (Q = ${eng(Q0, 'C')}), i = ${eng(M.i(tm / 1e3) * Q0, 'A')}, U<sub>E</sub> = ${(UE(tm) * 100).toFixed(0)}% and U<sub>B</sub> = ${(UB(tm) * 100).toFixed(0)}% of the starting energy U₀ = Q²/2C = ${eng(Q0 * Q0 / 2 / Cv, 'J')}.`;
  };
  scrub(c, ([px]) => { if (!P1) return; tc = clamp(P1.ix(px) / span, 0, 1); draw(); });
  ks.addEventListener('input', () => { setup(); draw(); });
  cb.onclick = () => { S.set('R', Math.min(200, Math.round(2 * Math.sqrt(S.v('L') * 1e-3 / (S.v('C') * 1e-6)) * 10) / 10)); draw(); };
  setup(); live(el, draw);
};

/* ---------- 4. resonance curve of a series L-R-C circuit ---------- */
R.resonance = (el, o) => {
  title(el, o.title || 'Resonance in a series L-R-C circuit');
  const { c, ctx, fit } = canvas(el, 280); c.style.touchAction = 'pan-y';
  const cc = ctl(el, rg('R', 'R', 2, 200, 1, o.R || 20) + rg('L', 'L', 5, 50, 1, o.L || 10) + rg('C', 'C', 2, 50, 1, o.C || 10) + rg('V', 'V', 1, 20, 1, o.V || 10));
  const S = wire(cc, { R: v => v + ' Ω', L: v => v + ' mH', C: v => v + ' μF', V: v => v + ' V' }, () => draw());
  note(el, 'Current amplitude I = V/Z against the driving angular frequency ω. L and C move the peak (ω₀ = 1/√(LC)); R sets its height V/R and its width R/L. Hover or drag to read I at any ω.');
  const res = out(el); let wc = null, P = null;
  const draw = () => {
    const [w, h] = fit(), C = colors(el), g = ctx, Rv = S.v('R'), Lv = S.v('L') * 1e-3, Cv = S.v('C') * 1e-6, V = S.v('V');
    const w0 = 1 / Math.sqrt(Lv * Cv), Im = V / Rv, I = om => V / Math.hypot(Rv, om * Lv - 1 / (om * Cv)), Qf = w0 * Lv / Rv;
    const ym = [.02, .05, .1, .2, .5, 1, 2, 5, 10].find(v => v >= Im * 1.12) || 12;
    P = frame(g, el, C, w, h, [0, 12000], [0, ym], { xt: 'ω (rad/s)', yl: 'I (A)', xf: v => v ? (v / 1000) + 'k' : '0' });
    const a = Rv / (2 * Lv), w1 = -a + Math.sqrt(a * a + w0 * w0), w2 = a + Math.sqrt(a * a + w0 * w0);
    clip(g, P, () => { g.fillStyle = C.co; g.globalAlpha = .12; g.beginPath(); g.moveTo(P.X(1), P.Y(0)); for (let k = 1; k <= 600; k++){ const om = 12000 * k / 600; g.lineTo(P.X(om), P.Y(I(om))); } g.lineTo(P.X(12000), P.Y(0)); g.closePath(); g.fill(); g.globalAlpha = 1;
      curve(g, P, I, 1, 12000, C.co, 2.6, null, 800);
      g.strokeStyle = C.warn; g.setLineDash([5, 4]); g.lineWidth = 1.3; line(g, P.X(w0), P.T, P.X(w0), P.B); g.setLineDash([]);
      g.strokeStyle = C.acc; g.lineWidth = 2; const yh = P.Y(Im / Math.SQRT2); line(g, P.X(w1), yh, P.X(w2), yh); line(g, P.X(w1), yh - 5, P.X(w1), yh + 5); line(g, P.X(w2), yh - 5, P.X(w2), yh + 5); });
    text(g, el, 'ω₀', P.X(w0) + 5, P.T + 14, C.warn, { b: 1, bg: C.zone });
    if (P.X(w2) - P.X(w1) > 40) text(g, el, 'Δω', (P.X(w1) + P.X(w2)) / 2, P.Y(Im / Math.SQRT2) + 15, C.acc, { a: 'center', b: 1, s: 11, bg: C.zone });
    let hv = '';
    if (wc){ const x = P.X(wc), Iw = I(wc), ph = Math.atan2(wc * Lv - 1 / (wc * Cv), Rv) / DEG; g.strokeStyle = C.ink; g.globalAlpha = .45; g.lineWidth = 1; line(g, x, P.T, x, P.B); g.globalAlpha = 1; dot(g, x, clamp(P.Y(Iw), P.T, P.B), 5, C.ink);
      hv = ` At ω = ${sig(wc)} rad/s: I = <b>${sig(Iw)} A</b>, Z = ${sig(V / Iw)} Ω, phase angle φ = ${neg(ph.toFixed(1))}° (${ph > .5 ? 'inductive' : ph < -.5 ? 'capacitive' : 'at resonance'}).`; }
    res.innerHTML = `ω₀ = 1/√(LC) = <b>${sig(w0)} rad/s</b> (f₀ = ${sig(w0 / TAU)} Hz). I<sub>max</sub> = V/R = <b>${sig(Im)} A</b>. Half-power width Δω = R/L = ${sig(Rv / Lv)} rad/s, so Q = ω₀L/R = <b>${sig(Qf)}</b>${Qf > 5 ? ' (a sharp peak)' : Qf < 1 ? ' (a broad bump)' : ''}.` + hv;
  };
  scrub(c, ([px]) => { if (!P) return; wc = clamp(P.ix(px), 30, 12000); draw(); });
  live(el, draw);
};

/* ---------- 5. rotating phasors in a series L-R-C circuit ---------- */
R.phasor = (el, o) => {
  title(el, o.title || 'Phasors in a series L-R-C circuit');
  const { c, ctx, fit } = canvas(el, w => w >= 560 ? 300 : 560); c.style.touchAction = 'pan-y';
  const cc = ctl(el, rg('f', 'f', 50, 1500, 10, o.f || 400) + rg('R', 'R', 5, 200, 1, o.R || 50) + rg('L', 'L', 1, 50, 1, o.L || 10) + rg('C', 'C', 1, 50, 1, o.C || 10) + '<button type="button" class="wbtn" data-a="p">Pause</button>');
  const S = wire(cc, { f: v => v + ' Hz', R: v => v + ' Ω', L: v => v + ' mH', C: v => v + ' μF' }, () => draw());
  note(el, 'Source amplitude V = 10 V. The current i is the reference. The actual value of each voltage is the projection of its phasor on the horizontal axis, which is what the traces show. V<sub>L</sub> leads i by 90°, V<sub>C</sub> lags it by 90°, and V is their vector sum. The rotation is slowed right down.');
  const res = out(el); let th = 0;
  const A = anim(el, dt => { th = (th + dt * TAU * .25) % (2 * TAU); draw(); });
  const draw = () => {
    const [w, h] = fit(), C = colors(el), g = ctx, wide = w >= 560, V = 10;
    const om = TAU * S.v('f'), Rv = S.v('R'), Lv = S.v('L') * 1e-3, Cv = S.v('C') * 1e-6, XL = om * Lv, XC = 1 / (om * Cv), Z = Math.hypot(Rv, XL - XC), I = V / Z, ph = Math.atan2(XL - XC, Rv);
    const VR = I * Rv, VL = I * XL, VC = I * XC, mx = Math.max(V, VR, VL, VC);
    const SZ = wide ? Math.min(h, w * .46) : Math.min(w, 290), cx = wide ? SZ / 2 : w / 2, cy = wide ? h / 2 : SZ / 2, rad = SZ / 2 - 26, k = rad / mx;
    g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, rad, 0, TAU); g.stroke(); line(g, cx, cy - rad - 8, cx, cy + rad + 8);
    g.strokeStyle = C.mute; line(g, cx - rad - 12, cy, cx + rad + 12, cy);
    const P = (amp, a) => [cx + amp * k * Math.cos(a), cy - amp * k * Math.sin(a)];
    const vec = (amp, a, col, lw, lab) => { const t = P(amp, a); if (amp * k > 3) arrow(g, cx, cy, t[0], t[1], col, lw); text(g, el, lab, t[0] + 10 * Math.cos(a), t[1] - 10 * Math.sin(a) + 4, col, { b: 1, a: Math.cos(a) < -.3 ? 'right' : Math.cos(a) > .3 ? 'left' : 'center', bg: C.zone }); return t; };
    /* tip-to-tail: from the tip of V_R, the phasor V_L − V_C reaches the tip of V */
    const tR = P(VR, th), tS = P(V, th + ph); g.globalAlpha = .5; g.setLineDash([4, 3]); g.strokeStyle = C.ink; g.lineWidth = 1.2; line(g, tR[0], tR[1], tS[0], tS[1]); g.setLineDash([]); g.globalAlpha = 1;
    vec(VL, th + Math.PI / 2, C.acc, 2.4, 'V_L'); vec(VC, th - Math.PI / 2, C.co, 2.4, 'V_C'); vec(VR, th, C.grn, 2.4, 'V_R');
    const tV = vec(V, th + ph, C.warn, 3.2, 'V');
    g.strokeStyle = C.warn; g.globalAlpha = .6; g.setLineDash([3, 3]); g.lineWidth = 1; line(g, tV[0], tV[1], tV[0], cy); g.setLineDash([]); g.globalAlpha = 1; dot(g, tV[0], cy, 4, C.warn);
    const ti = P(mx * .45, th); arrow(g, cx, cy, ti[0], ti[1], C.ink, 1.5); text(g, el, 'i', ti[0] + 6 * Math.cos(th + .6), ti[1] - 6 * Math.sin(th + .6) + 4, C.ink, { b: 1, bg: C.zone });
    /* traces against ωt over two cycles; the cursor marks the present phase */
    const T = wide ? frame(g, el, C, w, h, [0, 2 * TAU], [-mx * 1.1, mx * 1.1], { l: SZ + 40, xs: Math.PI, xf: piLab, xt: 'ωt', yl: 'v (V)' })
      : frame(g, el, C, w, h, [0, 2 * TAU], [-mx * 1.1, mx * 1.1], { y: SZ, h: h - SZ, xs: Math.PI, xf: piLab, xt: 'ωt', yl: 'v (V)' });
    clip(g, T, () => { curve(g, T, x => VR * Math.cos(x), 0, 2 * TAU, C.grn, 1.6); curve(g, T, x => VL * Math.cos(x + Math.PI / 2), 0, 2 * TAU, C.acc, 1.6); curve(g, T, x => VC * Math.cos(x - Math.PI / 2), 0, 2 * TAU, C.co, 1.6); curve(g, T, x => V * Math.cos(x + ph), 0, 2 * TAU, C.warn, 2.8); });
    const xc = T.X(th); g.strokeStyle = C.ink; g.globalAlpha = .45; g.lineWidth = 1; line(g, xc, T.T, xc, T.B); g.globalAlpha = 1;
    [[VR, 0, C.grn], [VL, Math.PI / 2, C.acc], [VC, -Math.PI / 2, C.co], [V, ph, C.warn]].forEach(([a, d, col]) => dot(g, xc, T.Y(a * Math.cos(th + d)), 4, col));
    const pd = ph / DEG, rel = Math.abs(pd) < .5 ? 'V and i are in phase: this is resonance, X<sub>L</sub> = X<sub>C</sub>' : pd > 0 ? `V <b>leads</b> i by ${pd.toFixed(1)}° (X<sub>L</sub> &gt; X<sub>C</sub>, inductive)` : `V <b>lags</b> i by ${(-pd).toFixed(1)}° (X<sub>C</sub> &gt; X<sub>L</sub>, capacitive)`;
    res.innerHTML = `X<sub>L</sub> = ωL = <b>${sig(XL)} Ω</b>, X<sub>C</sub> = 1/ωC = <b>${sig(XC)} Ω</b>, Z = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²) = <b>${sig(Z)} Ω</b>, φ = arctan((X<sub>L</sub> − X<sub>C</sub>)/R) = <b>${neg(pd.toFixed(1))}°</b>: ${rel}. I = V/Z = ${eng(I, 'A')}; amplitudes V<sub>R</sub> = ${sig(VR)} V, V<sub>L</sub> = ${sig(VL)} V, V<sub>C</sub> = ${sig(VC)} V. Resonance at f₀ = ${sig(1 / (TAU * Math.sqrt(Lv * Cv)))} Hz.`;
  };
  playBtn(cc.querySelector('[data-a=p]'), A, draw);
  live(el, draw); A.kick();
};

/* ---------- 6. charged particle in a uniform magnetic field ---------- */
R.bpath = (el, o) => {
  title(el, o.title || 'Charged particle in a uniform magnetic field');
  const { c, ctx, fit } = canvas(el, 320); c.style.touchAction = 'pan-y';
  const cc = ctl(el, `<select aria-label="Charge"><option value="1">charge +e</option><option value="-1">charge −e</option></select>` + rg('v', 'speed v', .5, 4, .1, o.v || 2) + rg('B', 'B', .1, 1.5, .05, o.B || .5) + rg('m', 'mass m/m<sub>p</sub>', 1, 4, 1, o.m || 1) + '<button type="button" class="wbtn" data-a="p">Pause</button>');
  const sg = cc.querySelector('select'); if (o.q < 0) sg.value = '-1';
  const S = wire(cc, { v: v => v.toFixed(1) + ' × 10⁶ m/s', B: v => v.toFixed(2) + ' T', m: v => v === 1 ? '1 (proton)' : String(v) }, () => reset());
  note(el, 'B points into the page (×). The force F = qv × B is always at right angles to v, so it bends the path into a circle without changing the speed. Change the speed and watch the period: it stays the same.');
  const res = out(el); const mp = 1.6726e-27, e = 1.602e-19;
  let ang = 0, swept = 0, Tvis = 2.5;
  const reset = () => { ang = 0; swept = 0; draw(); };
  const A = anim(el, dt => { const st = TAU / Tvis * dt; swept = Math.min(TAU, swept + st); ang = (ang + st) % TAU; draw(); });
  const draw = () => {
    const [w, h] = fit(), C = colors(el), g = ctx, q = +sg.value, v = S.v('v') * 1e6, B = S.v('B'), m = S.v('m') * mp;
    const r = m * v / (e * B), T = TAU * m / (e * B), Tref = TAU * mp / (e * .5), pc = h / 26, rp = r * 100 * pc; // pc = px per cm
    Tvis = clamp(2.5 * T / Tref, .8, 40);
    /* positive charges start at the bottom of the circle, negative ones at the top, both moving to the right */
    /* keep the path between the label strip at the top (30 px) and the scale bar at the bottom (34 px) */
    const cx = 2 * rp <= h - 64 ? w / 2 : Math.max(40, w * .2), cy = q > 0 ? Math.min(h / 2, h - 34 - rp) : Math.max(h / 2, 30 + rp), a0 = q > 0 ? -Math.PI / 2 : Math.PI / 2;
    let aN = a0 + q * ang; const X0 = cx + rp * Math.cos(aN), Y0 = cy - rp * Math.sin(aN);
    if (X0 < -40 || X0 > w + 40 || Y0 < -40 || Y0 > h + 40){ ang = 0; swept = 0; aN = a0; } // off screen: send in a new particle
    const tB = text(g, el, 'B into the page', 8, 15, C.mute, { s: 11, b: 1, dry: 1 }), sb = [6, h - 32, 5 * pc + 14, 28];
    crosses(g, C, 0, 0, w, h, 30, .4, [tB, sb]); text(g, el, 'B into the page', 8, 15, C.mute, { s: 11, b: 1 });
    /* the orbit: faint full circle, solid path so far */
    g.strokeStyle = C.co; g.globalAlpha = .3; g.setLineDash([5, 5]); g.lineWidth = 1.2; g.beginPath(); g.arc(cx, cy, rp, 0, TAU); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
    g.strokeStyle = C.co; g.lineWidth = 2.4; g.beginPath(); if (swept >= TAU) g.arc(cx, cy, rp, 0, TAU); else if (swept > 0) g.arc(cx, cy, rp, -a0, -(a0 + q * swept), q > 0); g.stroke();
    const X = cx + rp * Math.cos(aN), Y = cy - rp * Math.sin(aN), tv = [-q * Math.sin(aN), -q * Math.cos(aN)], fc = [-Math.cos(aN), Math.sin(aN)];
    arrow(g, X, Y, X + tv[0] * 42, Y + tv[1] * 42, C.acc, 2.6); arrow(g, X, Y, X + fc[0] * 34, Y + fc[1] * 34, C.warn, 2.6);
    text(g, el, 'v', X + tv[0] * 53, Y + tv[1] * 53, C.acc, { b: 1, a: 'center', bl: 'middle', bg: C.zone }); text(g, el, 'F', X + fc[0] * 45, Y + fc[1] * 45, C.warn, { b: 1, a: 'center', bl: 'middle', bg: C.zone });
    dot(g, X, Y, 7, q > 0 ? C.warn : C.co); text(g, el, q > 0 ? '+' : '−', X, Y + 1, '#fff', { a: 'center', bl: 'middle', b: 1, s: 12 });
    g.strokeStyle = C.ink; g.lineWidth = 2; line(g, 12, h - 12, 12 + 5 * pc, h - 12); line(g, 12, h - 16, 12, h - 8); line(g, 12 + 5 * pc, h - 16, 12 + 5 * pc, h - 8); text(g, el, '5 cm', 12 + 2.5 * pc, h - 18, C.ink, { a: 'center', s: 11 });
    const KE = .5 * m * v * v / e / 1e3;
    res.innerHTML = `r = mv/|q|B = <b>${r >= 1 ? sig(r) + ' m' : sig(r * 100) + ' cm'}</b>, period T = 2πm/|q|B = <b>${eng(T, 's')}</b> (f = ${eng(1 / T, 'Hz')}, ω = |q|B/m = ${sci(TAU / T)} rad/s). |F| = |q|vB = ${sci(e * v * B)} N; kinetic energy ½mv² = ${sig(KE)} keV. ${q > 0 ? 'A positive charge goes round counterclockwise' : 'A negative charge goes round clockwise'}${2 * rp > h ? '; this circle is bigger than the window, so you only see an arc' : ''}.`;
  };
  sg.addEventListener('input', reset); playBtn(cc.querySelector('[data-a=p]'), A, draw);
  live(el, draw); A.kick();
};

/* ---------- 7. a travelling electromagnetic plane wave ---------- */
R.ewave = (el, o) => {
  title(el, o.title || 'Electromagnetic plane wave: E and B travel together');
  const { c, ctx, fit } = canvas(el, 300); c.style.touchAction = 'pan-y';
  const cc = ctl(el, rg('lam', 'wavelength λ', 300, 1500, 10, o.lam || 600) + '<button type="button" class="wbtn" data-a="p">Pause</button>');
  const S = wire(cc, { lam: v => v + ' nm' }, () => draw());
  note(el, 'E (red) oscillates along y, B (blue) along z, and the wave moves along +x, the direction of E × B. E and B peak at the same place and time. The window is 3000 nm long. Every wavelength moves at the same speed c, so a shorter λ means a higher frequency.');
  const res = out(el); let shift = 0;
  const A = anim(el, dt => { shift += 70 * dt; draw(); });
  const band = l => l < 380 ? 'ultraviolet' : l < 450 ? 'visible, violet' : l < 495 ? 'visible, blue' : l < 570 ? 'visible, green' : l < 590 ? 'visible, yellow' : l < 620 ? 'visible, orange' : l <= 750 ? 'visible, red' : 'infrared';
  const draw = () => {
    const [w, h] = fit(), C = colors(el), g = ctx, lam = S.v('lam'), Ay = h * .3, Az = Math.min(h * .3, w * .15), zv = [-.62, .42], x0 = Math.round(.62 * 1.25 * Az + 14), x1 = Math.round(w - .62 * Az - 18), cy = h * .48;
    const lp = lam / 3000 * (x1 - x0), k = TAU / lp, E = x => Math.sin(k * (x - x0 - shift));
    const Pz = (x, z) => [x + z * zv[0] * Az, cy + z * zv[1] * Az];
    /* the x-y and x-z planes */
    g.strokeStyle = C.line; g.lineWidth = 1; g.strokeRect(x0, cy - Ay, x1 - x0, 2 * Ay);
    const a = Pz(x0, 1), b = Pz(x1, 1), d = Pz(x0, -1), e2 = Pz(x1, -1); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(e2[0], e2[1]); g.lineTo(d[0], d[1]); g.closePath(); g.stroke();
    /* B first so that E is drawn in front of it */
    const wave = (col, pt) => { g.strokeStyle = col; g.globalAlpha = .45; g.lineWidth = 1; for (let x = x0; x <= x1; x += 9){ const p = pt(x, 1), o0 = pt(x, 0); line(g, o0[0], o0[1], p[0], p[1]); } g.globalAlpha = 1; g.lineWidth = 2.6; g.beginPath(); for (let x = x0; x <= x1; x += 2){ const p = pt(x, 1); x === x0 ? g.moveTo(p[0], p[1]) : g.lineTo(p[0], p[1]); } g.stroke(); };
    wave(C.co, (x, s) => Pz(x, s * E(x)));
    g.strokeStyle = C.ink; g.lineWidth = 1.5; line(g, x0 - 20, cy, x1 + 4, cy); g.fillStyle = C.ink; head(g, x1 + 12, cy, 0, 9);
    wave(C.warn, (x, s) => [x, cy - s * E(x) * Ay]);
    arrow(g, x0, cy, x0, cy - Ay - 18, C.ink, 1.5); const zt = Pz(x0, 1.25); arrow(g, x0, cy, zt[0], zt[1], C.ink, 1.5);
    text(g, el, 'y (E)', x0 + 6, cy - Ay - 10, C.warn, { b: 1 }); text(g, el, 'z (B)', Math.max(zt[0], 24), zt[1] + 16, C.co, { b: 1, a: 'center' }); text(g, el, 'x', x1 + 4, cy - 12, C.ink, { b: 1, bg: C.zone });
    const ly = h - 22; g.strokeStyle = C.mute; g.lineWidth = 1.2; line(g, x1 - lp, ly, x1, ly); line(g, x1 - lp, ly - 4, x1 - lp, ly + 4); line(g, x1, ly - 4, x1, ly + 4); text(g, el, 'λ = ' + lam + ' nm', x1, h - 6, C.mute, { a: 'right', s: 11 });
    const cl = 2.998e8, L = lam * 1e-9, f = cl / L;
    res.innerHTML = `λ = <b>${lam} nm</b> (${band(lam)}), f = c/λ = <b>${sig(f / 1e12)} THz</b>, period T = ${sig(1 / f * 1e15)} fs, k = 2π/λ = ${sci(TAU / L)} rad/m, ω = 2πf = ${sci(TAU * f)} rad/s. For E<sub>max</sub> = 100 V/m, B<sub>max</sub> = E<sub>max</sub>/c = ${sci(100 / cl)} T.`;
  };
  playBtn(cc.querySelector('[data-a=p]'), A, draw);
  live(el, draw); A.kick();
};

/* ---------- 8. reflection and refraction at an interface ---------- */
const NP = [{ n: 'Presets…' }, { n: 'Air → water', a: 1, b: 1.33 }, { n: 'Air → glass', a: 1, b: 1.5 }, { n: 'Glass → air', a: 1.5, b: 1 }, { n: 'Water → air', a: 1.33, b: 1 }, { n: 'Air → diamond', a: 1, b: 2.42 }, { n: 'Diamond → air', a: 2.42, b: 1 }];
const nName = n => { const f = [[1, 'air'], [1.33, 'water'], [1.5, 'glass'], [2.42, 'diamond']].find(([v]) => Math.abs(v - n) < .006); return f ? ' (' + f[1] + ')' : ''; };
R.snell = (el, o) => {
  title(el, o.title || "Snell's law: drag the incoming ray");
  const { c, ctx, fit } = canvas(el, 320); c.style.touchAction = 'none';
  const cc = ctl(el, sel(NP, 0) + rg('t', 'θ<sub>a</sub>', 0, 89, .5, o.theta ?? 40) + rg('n1', 'n<sub>a</sub>', 1, 2.5, .01, o.n1 || 1) + rg('n2', 'n<sub>b</sub>', 1, 2.5, .01, o.n2 || 1.5));
  const ps = cc.querySelector('select');
  const S = wire(cc, { t: v => v.toFixed(1) + '°', n1: v => v.toFixed(2), n2: v => v.toFixed(2) }, () => { ps.value = '0'; draw(); });
  note(el, 'Light comes from the top medium (n<sub>a</sub>) and meets the bottom one (n<sub>b</sub>). Angles are measured from the normal. Going into a medium with a larger n bends the ray toward the normal. Going from a larger n to a smaller n, past the critical angle nothing gets through.');
  const res = out(el);
  const draw = () => {
    const [w, h] = fit(), C = colors(el), g = ctx, n1 = S.v('n1'), n2 = S.v('n2'), t1 = S.v('t') * DEG, cx = w / 2, cy = h / 2, L = Math.min(w / 2 - 10, h / 2) * .95;
    g.fillStyle = C.co; g.globalAlpha = clamp((n1 - 1) * .22 + .03, .03, .38); g.fillRect(0, 0, w, cy); g.globalAlpha = clamp((n2 - 1) * .22 + .03, .03, .38); g.fillRect(0, cy, w, h - cy); g.globalAlpha = 1;
    g.strokeStyle = C.ink; g.lineWidth = 1.5; line(g, 0, cy, w, cy); g.strokeStyle = C.mute; g.setLineDash([5, 4]); g.lineWidth = 1; line(g, cx, 8, cx, h - 8); g.setLineDash([]);
    text(g, el, `n_a = ${n1.toFixed(2)}${nName(n1)}`, 10, 18, C.ink, { b: 1 }); text(g, el, `n_b = ${n2.toFixed(2)}${nName(n2)}`, 10, h - 10, C.ink, { b: 1 });
    const s2 = n1 / n2 * Math.sin(t1), tir = s2 > 1, t2 = tir ? 0 : Math.asin(s2), c1 = Math.cos(t1);
    let Rf = 1; if (!tir){ const c2 = Math.cos(t2), rs = (n1 * c1 - n2 * c2) / (n1 * c1 + n2 * c2), rp = (n2 * c1 - n1 * c2) / (n2 * c1 + n1 * c2); Rf = (rs * rs + rp * rp) / 2; }
    const ray = (x1, y1, x2, y2, col, lw, al) => { g.globalAlpha = al; g.strokeStyle = col; g.fillStyle = col; g.lineWidth = lw; line(g, x1, y1, x2, y2); head(g, x1 + (x2 - x1) * .58, y1 + (y2 - y1) * .58, Math.atan2(y2 - y1, x2 - x1), 11); g.globalAlpha = 1; };
    if (n1 > n2){ const tc = Math.asin(n2 / n1); g.strokeStyle = C.warn; g.globalAlpha = .5; g.setLineDash([3, 4]); g.lineWidth = 1.2; line(g, cx - L * Math.sin(tc), cy - L * Math.cos(tc), cx, cy); g.setLineDash([]); g.globalAlpha = 1; text(g, el, 'θ_crit', cx - L * Math.sin(tc) - 4, cy - L * Math.cos(tc) + 12, C.warn, { s: 11, a: 'right' }); }
    ray(cx - L * Math.sin(t1), cy - L * c1, cx, cy, C.acc, 3, 1);
    ray(cx, cy, cx + L * Math.sin(t1), cy - L * c1, C.acc, 1 + 2 * Rf, .25 + .75 * Rf);
    if (!tir) ray(cx, cy, cx + L * Math.sin(t2), cy + L * Math.cos(t2), C.acc, 1 + 2 * (1 - Rf), .25 + .75 * (1 - Rf));
    const arc = (a0, a1, r, col, lab) => { g.strokeStyle = col; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, r, a0, a1, a1 < a0); g.stroke(); const m = (a0 + a1) / 2; text(g, el, lab, cx + (r + 14) * Math.cos(m), cy + (r + 14) * Math.sin(m) + 4, col, { a: 'center', b: 1, s: 12 }); };
    if (t1 > .05){ arc(-Math.PI / 2, -Math.PI / 2 - t1, 42, C.ink, 'θ_a'); arc(-Math.PI / 2, -Math.PI / 2 + t1, 34, C.mute, 'θ_r'); }
    if (!tir && t2 > .05) arc(Math.PI / 2, Math.PI / 2 - t2, 42, C.ink, 'θ_b');
    if (tir){ const tt = 'Total internal reflection', o2 = { b: 1, s: 14 }; if (cx + 12 + text(g, el, tt, 0, 0, C.warn, Object.assign({ dry: 1 }, o2))[2] < w - 6) text(g, el, tt, cx + 12, cy + 26, C.warn, o2); else { text(g, el, 'Total internal', cx + 12, cy + 26, C.warn, o2); text(g, el, 'reflection', cx + 12, cy + 44, C.warn, o2); } }
    const tcTxt = n1 > n2 ? ` Critical angle θ<sub>crit</sub> = arcsin(n<sub>b</sub>/n<sub>a</sub>) = <b>${(Math.asin(n2 / n1) / DEG).toFixed(1)}°</b>.` : ' No critical angle here, because n<sub>a</sub> ≤ n<sub>b</sub>.';
    res.innerHTML = (tir ? `θ<sub>a</sub> = ${(t1 / DEG).toFixed(1)}° is past the critical angle: n<sub>a</sub> sin θ<sub>a</sub> = ${(n1 * Math.sin(t1)).toFixed(3)} &gt; n<sub>b</sub>, so there is no refracted ray. <b>Total internal reflection</b>: all the light is reflected.`
      : `n<sub>a</sub> sin θ<sub>a</sub> = n<sub>b</sub> sin θ<sub>b</sub>: ${n1.toFixed(2)} × sin ${(t1 / DEG).toFixed(1)}° = ${n2.toFixed(2)} × sin θ<sub>b</sub>, so θ<sub>b</sub> = <b>${(t2 / DEG).toFixed(1)}°</b>. Reflected at θ<sub>r</sub> = θ<sub>a</sub>; about ${(Rf * 100).toFixed(1)}% of unpolarized light is reflected.`) + tcTxt;
  };
  ps.addEventListener('input', () => { const p = NP[+ps.value]; if (!p.a) return; S.set('n1', p.a); S.set('n2', p.b); draw(); });
  const aim = ([px, py]) => { const r = c.getBoundingClientRect(), cx = r.width / 2, cy = r.height / 2; if (py >= cy - 4) return; S.set('t', clamp(Math.round(Math.atan2(Math.abs(px - cx), cy - py) / DEG * 2) / 2, 0, 89)); draw(); };
  let on = false; c.addEventListener('pointerdown', e => { on = true; try { c.setPointerCapture(e.pointerId); } catch(_){} aim(pos(c, e)); });
  c.addEventListener('pointermove', e => { if (on) aim(pos(c, e)); }); ['pointerup', 'pointercancel'].forEach(t => c.addEventListener(t, () => on = false));
  live(el, draw);
};

/* ---------- 9. polarizers and Malus's law ---------- */
R.malus = (el, o) => {
  title(el, o.title || "Polarizers and Malus's law");
  const { c, ctx, fit } = canvas(el, 300); c.style.touchAction = 'pan-y';
  const cc = ctl(el, rg('th', 'analyzer θ', 0, 180, 1, o.theta ?? 30) + '<button type="button" class="wbtn" data-a="m" aria-pressed="false">Add a middle polarizer</button>' + rg('al', 'middle α', 0, 180, 1, o.alpha ?? 45));
  const mb = cc.querySelector('[data-a=m]'); let mid = !!o.middle;
  const S = wire(cc, { th: v => v + '°', al: v => v + '°' }, () => draw());
  note(el, 'Unpolarized light of intensity I₀ goes through polarizer 1 (axis vertical), then the analyzer at angle θ. Angles are measured from polarizer 1. Cross them at 90° and nothing gets through; then add a middle polarizer at 45°.');
  const res = out(el);
  const draw = () => {
    show(S.lab('al'), mid); mb.textContent = mid ? 'Remove the middle polarizer' : 'Add a middle polarizer'; mb.setAttribute('aria-pressed', mid ? 'true' : 'false'); mb.classList.toggle('on', mid);
    const [w, h] = fit(), C = colors(el), g = ctx, th = S.v('th') * DEG, al = mid ? S.v('al') * DEG : 0;
    const I1 = .5, Im = mid ? I1 * Math.cos(al) ** 2 : I1, I2 = Im * Math.cos(th - al) ** 2;
    const two = w < 520, yb = two ? 88 : 78, ry = 52, rx = 16, xs = 22, xP = w * .3, xM = w * .52, xA = w * .74, xe = w - 16; // narrow: labels on two lines
    const seg = [[xs, xP, 1, null, 'I₀'], [xP, mid ? xM : xA, I1, 0, 'I₁']].concat(mid ? [[xM, xA, Im, al, 'I₂']] : [], [[xA, xe, I2, th, mid ? 'I₃' : 'I₂']]);
    const pol = (x, y, b, len, col) => { const dx = Math.sin(b) * .42 * len, dy = -Math.cos(b) * len; g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 2; line(g, x - dx, y - dy, x + dx, y + dy); head(g, x + dx, y + dy, Math.atan2(dy, dx), 7); head(g, x - dx, y - dy, Math.atan2(-dy, -dx), 7); };
    seg.forEach(([a, b, I, ang]) => { g.fillStyle = C.acc; g.globalAlpha = .12 + .7 * I; g.fillRect(a, yb - 8, b - a, 16); g.globalAlpha = 1;
      const m = (a + b) / 2; if (ang === null) [0, 45, 90, 135].forEach(d => pol(m, yb, d * DEG, 24, C.ink)); else if (I > .004) pol(m, yb, ang, 30 * Math.sqrt(I / .5), C.ink); });
    const disc = (x, ang, lab) => { g.fillStyle = C.co; g.globalAlpha = .1; g.beginPath(); g.ellipse(x, yb, rx, ry, 0, 0, TAU); g.fill(); g.globalAlpha = 1; g.strokeStyle = C.ink; g.lineWidth = 1.5; g.beginPath(); g.ellipse(x, yb, rx, ry, 0, 0, TAU); g.stroke();
      g.strokeStyle = C.warn; g.lineWidth = 3; line(g, x - Math.sin(ang) * rx * .95, yb + Math.cos(ang) * ry * .95, x + Math.sin(ang) * rx * .95, yb - Math.cos(ang) * ry * .95); const [l1, l2] = lab.split(' · '); if (two){ text(g, el, l1, x, yb - ry - 20, C.ink, { a: 'center', b: 1, s: 11 }); text(g, el, l2, x, yb - ry - 7, C.ink, { a: 'center', b: 1, s: 11 }); } else text(g, el, lab, x, yb - ry - 8, C.ink, { a: 'center', b: 1, s: 11 }); };
    disc(xP, 0, 'polarizer 1 · 0°'); if (mid) disc(xM, al, `middle · ${S.v('al')}°`); disc(xA, th, `analyzer · ${S.v('th')}°`);
    text(g, el, 'unpolarized', (xs + xP) / 2, yb + 30, C.mute, { a: 'center', s: 11 });
    /* intensity bars under each stretch of beam */
    const bt = yb + ry + 24, bb = h - (two ? 34 : 22), bh = bb - bt;
    g.strokeStyle = C.mute; g.lineWidth = 1; line(g, 10, bb, w - 10, bb);
    seg.forEach(([a, b, I, , lab]) => { const m = (a + b) / 2, bw = Math.min(40, (b - a) * .5); g.fillStyle = C.acc; g.fillRect(m - bw / 2, bb - bh * I, bw, bh * I); g.strokeStyle = C.ink; g.globalAlpha = .4; g.lineWidth = 1; g.strokeRect(m - bw / 2, bt, bw, bh); g.globalAlpha = 1;
      const vt = I === 1 ? 'I₀' : I.toFixed(3) + ' I₀'; if (two){ text(g, el, lab + ' =', m, bb + 15, C.ink, { a: 'center', s: 11, b: 1 }); text(g, el, vt, m, bb + 28, C.ink, { a: 'center', s: 11, b: 1 }); } else text(g, el, lab + ' = ' + vt, m, bb + 15, C.ink, { a: 'center', s: 11, b: 1 }); });
    const d = S.v('th') - S.v('al');
    res.innerHTML = 'After polarizer 1: I₁ = I₀/2 = 0.500 I₀ (half of unpolarized light always gets through). ' + (mid
      ? `After the middle one: I₂ = I₁ cos²α = 0.5 cos²${S.v('al')}° = ${Im.toFixed(3)} I₀. After the analyzer: I₃ = I₂ cos²(θ − α) = ${Im.toFixed(3)} × cos²${neg(d)}° = <b>${I2.toFixed(3)} I₀</b>.`
      : `After the analyzer: I₂ = I₁ cos²θ = 0.5 cos²${S.v('th')}° = <b>${I2.toFixed(3)} I₀</b>.`) + ` So I/I₀ = <b>${I2.toFixed(3)}</b>${!mid && S.v('th') === 90 ? ': crossed polarizers block everything' : ''}.`;
  };
  mb.onclick = () => { mid = !mid; draw(); };
  live(el, draw);
};

/* ---------- 10. thin lens and spherical mirror ray diagrams ---------- */
R.lens = (el, o) => {
  title(el, o.title || 'Image formation: principal rays');
  const { c, ctx, fit } = canvas(el, 320); c.style.touchAction = 'pan-y';
  const cc = ctl(el, `<select aria-label="Optical element"><option value="lens">Thin lens</option><option value="mirror">Spherical mirror</option></select>` + rg('f', 'f', -30, 30, 1, o.f || 10) + rg('s', 's', 2, 60, 1, o.s || 25));
  const ks = cc.querySelector('select'); ks.value = o.kind === 'mirror' ? 'mirror' : 'lens';
  const fv = v => Math.abs(v) < 4 ? (v < 0 ? -4 : 4) : v;
  const S = wire(cc, { f: v => (fv(v) > 0 ? '+' : '−') + Math.abs(fv(v)) + ' cm', s: v => v + ' cm' }, () => draw());
  note(el, 'Drag the object arrow or use the sliders. Signs as in Young & Freedman: 1/s + 1/s′ = 1/f and m = −s′/s, with f > 0 for a converging lens or a concave mirror. A real image (s′ > 0) is where the light really meets; a virtual one (dashed) is where the rays only seem to come from.');
  const res = out(el); let G = null;
  const draw = () => {
    const [w, h] = fit(), C = colors(el), g = ctx, mir = ks.value === 'mirror', f = fv(S.v('f')), s = S.v('s'), XR = 65;
    const sx = (w - 20) / (2 * XR), sy = h * .15, cx = w / 2, cy = h / 2 + 4, X = x => cx + x * sx, Y = y => cy - y * sy; G = { X, sx, cx };
    const inf = s === f, sp = inf ? Infinity : s * f / (s - f), m = inf ? Infinity : -sp / s, ym = -f / (s - f);
    const xImg = mir ? -sp : sp; // where the image sits on the page (the mirror sends light back to the left)
    g.strokeStyle = C.mute; g.lineWidth = 1; line(g, 0, cy, w, cy);
    const pts = (mir ? [[-f, 'F'], [-2 * f, 'C']] : [[-f, 'F₁'], [f, 'F₂']]).filter(([x]) => Math.abs(x) <= XR); pts.forEach(([x]) => dot(g, X(x), cy, 3.5, C.ink));
    /* the lens symbol (arrowheads out: converging, in: diverging) or the mirror */
    const hh = 2.6 * sy; g.strokeStyle = C.co; g.fillStyle = C.co; g.lineWidth = 2.5;
    if (!mir){ line(g, cx, cy - hh, cx, cy + hh); head(g, cx, cy - hh, f > 0 ? -Math.PI / 2 : Math.PI / 2, 10); head(g, cx, cy + hh, f > 0 ? Math.PI / 2 : -Math.PI / 2, 10); }
    else { const sag = y => -(f > 0 ? 1 : -1) * 9 * (y / hh) ** 2; g.beginPath(); for (let y = -hh; y <= hh; y += 2) y === -hh ? g.moveTo(cx + sag(y), cy + y) : g.lineTo(cx + sag(y), cy + y); g.stroke(); g.lineWidth = 1; g.globalAlpha = .5; for (let y = -hh; y <= hh; y += 9) line(g, cx + sag(y) + 2, cy + y, cx + sag(y) + 9, cy + y - 6); g.globalAlpha = 1; }
    /* principal rays from the object tip (−s, 1): [height where it meets the element, slope of the outgoing ray] */
    const edge = (mir ? -1 : 1) * XR * 1.2;
    const rays = [[1, mir ? 1 / f : -1 / f], [0, mir ? 1 / s : -1 / s]].concat(Math.abs(s - f) >= 1 && Math.abs(ym) < 40 ? [[ym, 0]] : []);
    g.strokeStyle = C.acc; g.lineWidth = 1.8; rays.forEach(([yh, sl]) => { line(g, X(-s), Y(1), X(0), Y(yh)); line(g, X(0), Y(yh), X(edge), Y(yh + sl * edge)); });
    const virt = !inf && sp < 0;
    if (virt){ g.strokeStyle = C.acc; g.globalAlpha = .6; g.setLineDash([5, 4]); g.lineWidth = 1.3; rays.forEach(([yh]) => line(g, X(0), Y(yh), X(xImg), Y(m))); g.setLineDash([]); g.globalAlpha = 1; }
    arrow(g, X(-s), cy, X(-s), Y(1), C.ink, 3);
    const showImg = !inf && Math.abs(xImg) < XR * 1.6;
    if (showImg){ g.setLineDash(virt ? [6, 4] : []); arrow(g, X(xImg), cy, X(xImg), clamp(Y(m), -2000, 2000), C.warn, 3); g.setLineDash([]); }
    /* labels on the axis: the point labels first, then object and image, each moved to a free row if its place is taken */
    const PL = placer(g, el, w, h), lo = { a: 'center', s: 11, b: 1, bg: C.zone }, rows = up => up ? [cy - 8, cy - 23, cy - 38] : [cy + 17, cy + 32, cy + 47];
    PL.add([X(-s) - 2, Y(1) - 2, 4, cy - Y(1) + 4]); if (showImg) PL.add([X(xImg) - 2, Math.min(cy, Y(m)), 4, Math.abs(cy - Y(m))]);
    pts.forEach(([x, l]) => PL.pick(l, [[X(x), cy + 17], [X(x), cy - 8], [X(x), cy + 31]], C.ink, lo));
    PL.pick('object', rows(false).map(y => [X(-s), y]), C.ink, Object.assign({}, lo, { b: 0 }));
    if (showImg){ const up = m < 0; PL.pick(virt ? 'virtual image' : 'real image', rows(up).concat(rows(!up)).map(y => [X(xImg), y]), C.warn, lo); }
    const kind = mir ? (f > 0 ? 'Concave mirror' : 'Convex mirror') : (f > 0 ? 'Converging lens' : 'Diverging lens');
    res.innerHTML = inf ? `${kind}, f = ${f} cm, s = ${s} cm: the object is at the focal point, so the rays leave parallel and the image is at infinity.`
      : `${kind}: 1/s′ = 1/f − 1/s = 1/${f < 0 ? '(' + neg(f) + ')' : f} − 1/${s}, so s′ = <b>${sig(sp)} cm</b>, and m = −s′/s = <b>${sig(m)}</b>. The image is <b>${sp > 0 ? 'real' : 'virtual'}</b> (${sp > 0 ? (mir ? 'in front of the mirror' : 'on the far side of the lens') : (mir ? 'behind the mirror' : 'on the same side as the object')}), <b>${m > 0 ? 'upright' : 'inverted'}</b> and ${Math.abs(m) > 1.005 ? 'enlarged' : Math.abs(m) < .995 ? 'reduced' : 'the same size'}${Math.abs(xImg) > XR ? '; it is off the edge of the picture' : ''}.`;
  };
  let drag = false;
  c.addEventListener('pointerdown', e => { if (!G) return; const [px] = pos(c, e); if (Math.abs(px - G.X(-S.v('s'))) < 26){ drag = true; try { c.setPointerCapture(e.pointerId); } catch(_){} } });
  c.addEventListener('pointermove', e => { if (!drag) return; const [px] = pos(c, e); S.set('s', clamp(Math.round(-(px - G.cx) / G.sx), 2, 60)); draw(); });
  ['pointerup', 'pointercancel'].forEach(t => c.addEventListener(t, () => drag = false));
  ks.addEventListener('input', draw);
  live(el, draw);
};

/* ---------- 11. single slit, double slit and grating ---------- */
R.slits = (el, o) => {
  title(el, o.title || 'Interference and diffraction from N slits');
  const { c, ctx, fit } = canvas(el, 300); c.style.touchAction = 'pan-y';
  const cc = ctl(el, `<select aria-label="Setup"><option value="single">Single slit</option><option value="double">Double slit</option><option value="grating">Grating (N slits)</option></select>` + rg('N', 'N', 2, 10, 1, clamp(o.N || 5, 2, 10)) + rg('d', 'd/λ', 1, 10, .1, o.d || 4) + rg('a', 'a/λ', .2, 10, .1, o.a || (o.mode === 'single' || o.N === 1 ? 4 : 1)));
  const ms = cc.querySelector('select'); ms.value = ['single', 'double', 'grating'].includes(o.mode) ? o.mode : (o.N === 1 ? 'single' : o.N === 2 || !o.N ? 'double' : 'grating');
  const S = wire(cc, { d: v => v.toFixed(1), a: v => v.toFixed(1) }, () => { if (ms.value !== 'single' && S.v('a') > S.v('d')) S.set('a', S.v('d')); draw(); });
  note(el, 'I(θ) = I₀ (sin β/β)² (sin(Nφ/2) / N sin(φ/2))², with β = πa sin θ/λ and φ = 2πd sin θ/λ. The dashed curve is the single-slit envelope set by the slit width a; the slit spacing d places the bright orders m. The strip on top is what the screen looks like. Hover or drag to read the intensity.');
  const res = out(el); let uc = null, P = null;
  const draw = () => {
    const md = ms.value, N = md === 'single' ? 1 : md === 'double' ? 2 : S.v('N'); show(S.lab('N'), md === 'grating'); show(S.lab('d'), md !== 'single');
    const [w, h] = fit(), C = colors(el), g = ctx, d = S.v('d'), a = md === 'single' ? S.v('a') : Math.min(S.v('a'), d);
    const env = u => { const b = Math.PI * a * u; return Math.abs(b) < 1e-9 ? 1 : (Math.sin(b) / b) ** 2; };
    const arr = u => { if (N === 1) return 1; const p = TAU * d * u, sh = Math.sin(p / 2); return Math.abs(sh) < 1e-9 ? 1 : (Math.sin(N * p / 2) / (N * sh)) ** 2; };
    const I = u => env(u) * arr(u);
    P = frame(g, el, C, w, h, [-1, 1], [0, 1.08], { t: 46, xs: .25, ys: .5, xt: 'sin θ', yl: 'I / I₀', yin: 1 });
    /* the screen strip */
    for (let px = Math.floor(P.L); px < P.R; px++){ g.fillStyle = C.warn; g.globalAlpha = Math.pow(clamp(I(P.ix(px + .5)), 0, 1), .6); g.fillRect(px, 6, 1.2, 22); }
    g.globalAlpha = 1; g.strokeStyle = C.line; g.lineWidth = 1; g.strokeRect(P.L, 6, P.R - P.L, 22);
    /* bright orders (N > 1) or dark fringes (single slit), labelled with m */
    const per = N > 1 ? d : a, gap = (P.X(1) - P.X(0)) / per, skip = gap < 26 ? Math.ceil(26 / gap) : 1;
    for (let k = -Math.floor(per); k <= Math.floor(per); k++){ if (N === 1 && !k) continue; const u = k / per; if (Math.abs(u) > 1) continue; const miss = N > 1 && k !== 0 && env(u) < .01;
      g.strokeStyle = N > 1 ? C.grn : C.mute; g.globalAlpha = miss ? .25 : .55; g.setLineDash([2, 3]); g.lineWidth = 1; line(g, P.X(u), P.T, P.X(u), P.B); g.setLineDash([]); g.globalAlpha = 1;
      if (k % skip === 0) text(g, el, (k === 0 ? 'm = ' : '') + neg(k), P.X(u), P.T - 5, miss || N === 1 ? C.mute : C.grn, { a: 'center', s: 10, b: 1 }); }
    clip(g, P, () => { const n = Math.max(1200, Math.ceil((P.R - P.L) * 4));
      g.fillStyle = C.co; g.globalAlpha = .14; g.beginPath(); g.moveTo(P.X(-1), P.Y(0)); for (let k = 0; k <= n; k++){ const u = -1 + 2 * k / n; g.lineTo(P.X(u), P.Y(I(u))); } g.lineTo(P.X(1), P.Y(0)); g.closePath(); g.fill(); g.globalAlpha = 1;
      if (N > 1) curve(g, P, env, -1, 1, C.mute, 1.4, [6, 4], 600);
      curve(g, P, I, -1, 1, C.co, 2, null, n); });
    let hv = '';
    if (uc !== null){ const x = P.X(uc); g.strokeStyle = C.ink; g.globalAlpha = .45; g.lineWidth = 1; line(g, x, P.T, x, P.B); g.globalAlpha = 1; dot(g, x, P.Y(I(uc)), 4.5, C.ink); hv = ` At sin θ = ${neg(uc.toFixed(3))} (θ = ${neg((Math.asin(uc) / DEG).toFixed(1))}°): I/I₀ = <b>${I(uc).toFixed(3)}</b>.`; }
    const th = x => x <= 1 ? (Math.asin(x) / DEG).toFixed(1) + '°' : 'none (λ is too big)';
    const missing = []; if (N > 1) for (let k = 1; k <= Math.floor(d); k++){ const r = k * a / d; if (Math.round(r) >= 1 && Math.abs(r - Math.round(r)) < .02) missing.push(k); }
    res.innerHTML = (N === 1
      ? `Single slit, a = ${a.toFixed(1)}λ. Dark fringes where a sin θ = mλ (m = ±1, ±2, …); the first is at θ = <b>${th(1 / a)}</b>. The central bright fringe is twice as wide as the others.`
      : `${N} slits, d = ${d.toFixed(1)}λ, a = ${a.toFixed(1)}λ. Bright orders where d sin θ = mλ: m = 0${Math.floor(d) ? ', ±1' : ''}${Math.floor(d) > 1 ? ' … ±' + Math.floor(d) : ''} fit, the first at θ = <b>${th(1 / d)}</b>. Between neighbouring orders there ${N === 2 ? 'is' : 'are'} N − 1 = ${N - 1} dark fringe${N === 2 ? '' : 's'} and N − 2 = ${N - 2} weak ${N === 3 ? 'maximum' : 'maxima'}. The envelope's first zero is at θ = ${th(1 / a)}` + (missing.length ? `; missing order${missing.length > 1 ? 's' : ''} m = ±${missing.join(', ±')}, which land on an envelope zero.` : '.')) + hv;
  };
  scrub(c, ([px]) => { if (!P) return; uc = clamp(P.ix(px), -1, 1); draw(); });
  ms.addEventListener('input', () => { if (ms.value !== 'single' && S.v('a') > S.v('d')) S.set('a', S.v('d')); draw(); });
  live(el, draw);
};

/* ---------- 12. the Lorentz factor ---------- */
const betaOf = u => u <= .6 ? u / .6 * .9 : 1 - .1 * 10 ** (-5 * (u - .6)); // slider 0..1 → v/c 0..0.999, finer near 1
R.gamma = (el, o) => {
  title(el, o.title || 'Time dilation and length contraction: the factor γ');
  const { c, ctx, fit } = canvas(el, 270); c.style.touchAction = 'pan-y';
  const b0 = clamp(+o.beta || .6, 0, .999), u0 = b0 <= .9 ? b0 / .9 * .6 : .6 - Math.log10((1 - b0) / .1) / 5;
  const cc = ctl(el, rg('u', 'v/c', 0, 1000, 1, Math.round(u0 * 1000)));
  const bf = v => { const b = betaOf(v / 1000); return b > .99 ? b.toFixed(4) : b.toFixed(3); };
  const S = wire(cc, { u: bf }, () => draw());
  note(el, 'The slider gets finer near the speed of light. Below about v = 0.3c, γ is barely above 1, which is why everyday life looks Newtonian. As v → c, γ grows without limit.');
  const res = out(el);
  const draw = () => {
    const [w, h] = fit(), C = colors(el), g = ctx, b = betaOf(S.v('u') / 1000), G = 1 / Math.sqrt(1 - b * b);
    const P = frame(g, el, C, w, h, [0, 1], [0, 24], { xs: .1, ys: 4, xt: 'v/c', yl: 'γ' });
    clip(g, P, () => { curve(g, P, x => 1 / Math.sqrt(1 - x * x), 0, .9995, C.co, 2.6, null, 800); g.strokeStyle = C.mute; g.setLineDash([4, 4]); g.lineWidth = 1; line(g, P.X(1), P.T, P.X(1), P.B); g.setLineDash([]); });
    g.strokeStyle = C.warn; g.setLineDash([4, 3]); g.lineWidth = 1.2; line(g, P.X(b), P.B, P.X(b), P.Y(G)); line(g, P.L, P.Y(G), P.X(b), P.Y(G)); g.setLineDash([]);
    dot(g, P.X(b), P.Y(G), 6, C.warn); text(g, el, 'γ = ' + G.toFixed(3), P.X(b) - 9, P.Y(G) - 10, C.warn, { a: 'right', b: 1, bg: C.zone });
    /* a 1 m rod at rest and the same rod moving past */
    const x0 = P.L + 14, y0 = P.T + Math.max(30, (P.B - P.T) * .28), L0 = Math.min(150, (P.R - P.L) * .35);
    text(g, el, '1 m rod at rest', x0, y0 - 6, C.mute, { s: 11, bg: C.zone }); g.fillStyle = C.ink; g.globalAlpha = .55; g.fillRect(x0, y0, L0, 7); g.globalAlpha = 1;
    text(g, el, 'the same rod moving past you', x0, y0 + 28, C.mute, { s: 11, bg: C.zone }); g.fillStyle = C.acc; g.fillRect(x0, y0 + 34, L0 / G, 7);
    const KE = (G - 1) * .511, KN = .5 * .511 * b * b;
    res.innerHTML = `v = ${bf(S.v('u'))}c = ${sci(b * 2.998e8)} m/s, γ = 1/√(1 − v²/c²) = <b>${G.toFixed(4)}</b>. A clock that ticks 1 s in its own frame takes <b>${sig(G, 4)} s</b> by your clocks (Δt = γΔt₀). A 1 m rod moving lengthwise measures <b>${sig(1 / G, 4)} m</b> (L = L₀/γ). An electron at this speed has kinetic energy K = (γ − 1)mc² = <b>${sig(KE)} MeV</b>; Newton's ½mv² would say ${sig(KN)} MeV.`;
  };
  live(el, draw);
};

/* ---------- 13. one qubit on the Bloch sphere ---------- */
R.qubit = (el, o) => {
  title(el, o.title || 'One qubit on the Bloch sphere');
  const { c, ctx, fit } = canvas(el, w => w >= 480 ? 290 : 470); c.style.touchAction = 'pan-y';
  let th = (o.theta ?? 60) * DEG, ph = (o.phi ?? 45) * DEG, counts = null;
  const cc = ctl(el, rg('t', 'θ', 0, 180, 1, th / DEG) + rg('p', 'φ', 0, 360, 1, ph / DEG) +
    '<button type="button" class="wbtn" data-g="X">X</button><button type="button" class="wbtn" data-g="H">H</button><button type="button" class="wbtn" data-g="Z">Z</button><button type="button" class="wbtn" data-g="0">Reset to |0⟩</button><button type="button" class="wbtn" data-a="m">Measure 100 times</button>');
  const S = wire(cc, { t: () => (th / DEG).toFixed(1) + '°', p: () => (ph / DEG).toFixed(1) + '°' }, k => { if (k === 't') th = S.v('t') * DEG; else ph = S.v('p') * DEG; S.set('t', S.v('t')); S.set('p', S.v('p')); counts = null; draw(); });
  note(el, '|ψ⟩ = cos(θ/2)|0⟩ + e^{iφ} sin(θ/2)|1⟩. θ tips the arrow from |0⟩ (top) toward |1⟩ (bottom) and sets the odds; φ turns it round the vertical axis and changes no probability. X swaps |0⟩ and |1⟩, Z adds a phase of π to |1⟩, H swaps the z and x directions.');
  const res = out(el);
  const amps = () => { const a = Math.cos(th / 2), s = Math.sin(th / 2); return [[a, 0], [s * Math.cos(ph), s * Math.sin(ph)]]; };
  /* read θ and φ back from complex amplitudes [re, im], dropping the global phase */
  const setFrom = ([a, b]) => { const ma = Math.hypot(a[0], a[1]), mb = Math.hypot(b[0], b[1]); th = 2 * Math.atan2(mb, ma); ph = ma > 1e-9 && mb > 1e-9 ? Math.atan2(b[1], b[0]) - Math.atan2(a[1], a[0]) : 0; ph = ((ph % TAU) + TAU) % TAU;
    if (th < 1e-9) th = 0; if (Math.abs(th - Math.PI) < 1e-9) th = Math.PI; if (TAU - ph < 1e-9) ph = 0; S.set('t', Math.round(th / DEG)); S.set('p', Math.round(ph / DEG)); counts = null; draw(); };
  const r2 = Math.SQRT1_2, gate = {
    X: ([a, b]) => [b, a],
    Z: ([a, b]) => [a, [-b[0], -b[1]]],
    H: ([a, b]) => [[(a[0] + b[0]) * r2, (a[1] + b[1]) * r2], [(a[0] - b[0]) * r2, (a[1] - b[1]) * r2]] };
  cc.querySelectorAll('[data-g]').forEach(bt => bt.onclick = () => { const k = bt.dataset.g; setFrom(k === '0' ? [[1, 0], [0, 0]] : gate[k](amps())); });
  cc.querySelector('[data-a=m]').onclick = () => { const p0 = Math.cos(th / 2) ** 2; let n0 = 0; for (let i = 0; i < 100; i++) if (Math.random() < p0) n0++; counts = [n0, 100 - n0]; draw(); };
  const draw = () => {
    const [w, h] = fit(), C = colors(el), g = ctx, wide = w >= 480, SZ = wide ? Math.min(h, w * .55) : Math.min(w, 280), cx = wide ? SZ / 2 + 4 : w / 2, cy = wide ? h / 2 : SZ / 2, Rs = SZ / 2 - 30;
    const az = 25 * DEG, elv = 18 * DEG, pj = ([x, y, z]) => { const X = -x * Math.sin(az) + y * Math.cos(az), D = x * Math.cos(az) + y * Math.sin(az); return [cx + X * Rs, cy - (z * Math.cos(elv) - D * Math.sin(elv)) * Rs, D * Math.cos(elv) + z * Math.sin(elv)]; };
    g.strokeStyle = C.ink; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, Rs, 0, TAU); g.stroke();
    const ring = (f, col, lw, al) => { g.strokeStyle = col; g.lineWidth = lw; for (let k = 0; k < 96; k++){ const p = pj(f(k / 96 * TAU)), q = pj(f((k + 1) / 96 * TAU)); g.globalAlpha = p[2] < 0 ? al * .45 : al; g.setLineDash(p[2] < 0 ? [3, 3] : []); line(g, p[0], p[1], q[0], q[1]); } g.setLineDash([]); g.globalAlpha = 1; };
    ring(t => [Math.cos(t), Math.sin(t), 0], C.mute, 1.2, .9); // equator
    ring(t => [Math.sin(t) * Math.cos(ph), Math.sin(t) * Math.sin(ph), Math.cos(t)], C.co, 1, .35); // meridian through the state
    const ax = (v, l) => { const p = pj(v), q = pj(v.map(x => -x)); g.strokeStyle = C.mute; g.globalAlpha = .6; g.setLineDash([2, 3]); g.lineWidth = 1; line(g, q[0], q[1], p[0], p[1]); g.setLineDash([]); g.globalAlpha = 1; const e = pj(v.map(x => x * 1.2)); if (l) text(g, el, l, e[0], e[1] + 4, C.mute, { a: 'center', b: 1, s: 12, bg: C.zone }); };
    ax([1, 0, 0], '|+⟩'); ax([0, 1, 0], '|+i⟩'); ax([0, 0, 1], '');
    const e0 = pj([0, 0, 1.13]), e1 = pj([0, 0, -1.13]); text(g, el, '|0⟩', e0[0], e0[1], C.ink, { a: 'center', b: 1, s: 13 }); text(g, el, '|1⟩', e1[0], e1[1] + 10, C.ink, { a: 'center', b: 1, s: 13 });
    const v = [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)], tip = pj(v), foot = pj([v[0], v[1], 0]), o0 = pj([0, 0, 0]);
    g.strokeStyle = C.acc; g.globalAlpha = .6; g.setLineDash([3, 3]); g.lineWidth = 1.2; line(g, tip[0], tip[1], foot[0], foot[1]); line(g, o0[0], o0[1], foot[0], foot[1]); g.setLineDash([]); g.globalAlpha = 1;
    arrow(g, o0[0], o0[1], tip[0], tip[1], C.acc, 3); dot(g, tip[0], tip[1], 5, C.acc); text(g, el, '|ψ⟩', tip[0] + 8, tip[1] - 6, C.acc, { b: 1, s: 13, bg: C.zone });
    /* probability bars, with counts from the last 100 measurements beside them */
    const p0 = Math.cos(th / 2) ** 2, p1 = 1 - p0;
    const bx0 = wide ? SZ + 30 : 40, bx1 = w - 16, by0 = wide ? 44 : SZ + 34, by1 = h - 30, bh = by1 - by0, colw = (bx1 - bx0) / 2, bw = Math.min(46, colw * .32);
    g.strokeStyle = C.mute; g.lineWidth = 1; line(g, bx0, by1, bx1, by1);
    [[p0, '|0⟩', C.co, 0], [p1, '|1⟩', C.warn, 1]].forEach(([p, l, col, i]) => { const mx = bx0 + colw * (i + .5);
      g.fillStyle = col; g.fillRect(mx - bw - 3, by1 - bh * p, bw, bh * p); text(g, el, (p * 100).toFixed(1) + '%', mx - bw / 2 - 3, by1 - bh * p - 6, col, { a: 'center', b: 1, s: 12 });
      if (counts){ const n = counts[i]; g.strokeStyle = col; g.lineWidth = 2; g.strokeRect(mx + 3, by1 - bh * n / 100, bw, bh * n / 100); text(g, el, String(n), mx + 3 + bw / 2, by1 - bh * n / 100 - 6, C.ink, { a: 'center', b: 1, s: 12 }); }
      text(g, el, l, mx, by1 + 18, C.ink, { a: 'center', b: 1, s: 13 }); });
    if (counts){ const t1 = 'filled: probability · outlined: counts out of 100'; if (text(g, el, t1, 0, 0, C.mute, { s: 11, dry: 1 })[2] < w - bx0 - 4) text(g, el, t1, bx0, by0 - 26, C.mute, { s: 11 }); else { text(g, el, 'filled: probability', bx0, by0 - 32, C.mute, { s: 11 }); text(g, el, 'outlined: counts out of 100', bx0, by0 - 18, C.mute, { s: 11 }); } } else text(g, el, 'probabilities', bx0, by0 - 26, C.mute, { s: 11 });
    const r3 = x => neg((Math.abs(x) < 5e-4 ? 0 : x).toFixed(3)), r2 = x => neg((Math.abs(x) < 5e-3 ? 0 : x).toFixed(2)), [a, b] = amps();
    const cpx = z => Math.abs(z[1]) < 5e-4 ? r3(z[0]) : Math.abs(z[0]) < 5e-4 ? r3(z[1]) + 'i' : `(${r3(z[0])} ${z[1] < 0 ? '−' : '+'} ${Math.abs(z[1]).toFixed(3)}i)`;
    const t1 = cpx(b), sg1 = t1[0] === '−' ? ' − ' : ' + ', b1 = t1[0] === '−' ? t1.slice(1) : t1;
    res.innerHTML = `|ψ⟩ = <b>${cpx(a)}</b>|0⟩${sg1}<b>${b1}</b>|1⟩, with θ = ${(th / DEG).toFixed(1)}° and φ = ${(ph / DEG).toFixed(1)}°. P(0) = cos²(θ/2) = <b>${p0.toFixed(3)}</b>, P(1) = sin²(θ/2) = <b>${p1.toFixed(3)}</b>. Bloch vector (${r2(v[0])}, ${r2(v[1])}, ${r2(v[2])}).` +
      (counts ? ` Measured 100 fresh copies: ${counts[0]} gave 0 and ${counts[1]} gave 1. Each measurement collapses its copy to |0⟩ or |1⟩, so the counts only scatter around 100 × P.` : '');
  };
  live(el, draw);
};

/* ---------- helpers for widgets 14 to 19 ---------- */
/* press and drag only (no hover), for widgets where the pointer moves a setting rather than a read-out cursor */
function drag(c, f){ let on = false; c.addEventListener('pointerdown', e => { on = true; try { c.setPointerCapture(e.pointerId); } catch(_){} f(pos(c, e)); }); c.addEventListener('pointermove', e => { if (on) f(pos(c, e)); }); ['pointerup', 'pointercancel'].forEach(t => c.addEventListener(t, () => on = false)); }
/* a value with an SI prefix: eng(0.0042, 'A') → "4.2 mA" */
const eng = (v, u) => { const a = Math.abs(v); if (!isFinite(v)) return '∞ ' + u; if (a < 1e-15) return '0 ' + u; const P = [[1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'μ'], [1e-9, 'n'], [1e-12, 'p']]; const p = P.find(([f]) => a >= f * .9995) || P[P.length - 1]; return sig(v / p[0]) + ' ' + p[1] + u; };
/* contour line at level Lv through a grid of values V (nx × ny points, cs px apart), by marching squares */
const SEG2 = { 1: [[3, 2]], 2: [[2, 1]], 3: [[3, 1]], 4: [[0, 1]], 6: [[0, 2]], 7: [[0, 3]], 8: [[0, 3]], 9: [[0, 2]], 11: [[0, 1]], 12: [[3, 1]], 13: [[2, 1]], 14: [[3, 2]] };
function march(g, V, nx, ny, cs, Lv){
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++){
    const a = V[j * nx + i], b = V[j * nx + i + 1], d = V[(j + 1) * nx + i], cR = V[(j + 1) * nx + i + 1];
    const id = (a > Lv ? 8 : 0) | (b > Lv ? 4 : 0) | (cR > Lv ? 2 : 0) | (d > Lv ? 1 : 0); if (!id || id === 15) continue;
    const ep = e => { const X0 = i * cs, Y0 = j * cs; if (e === 0) return [X0 + cs * (Lv - a) / (b - a), Y0]; if (e === 1) return [X0 + cs, Y0 + cs * (Lv - b) / (cR - b)]; if (e === 2) return [X0 + cs * (Lv - d) / (cR - d), Y0 + cs]; return [X0, Y0 + cs * (Lv - a) / (d - a)]; };
    let segs = SEG2[id]; if (id === 5 || id === 10){ const ctr = (a + b + cR + d) / 4 > Lv; segs = (id === 5) === ctr ? [[0, 3], [2, 1]] : [[0, 1], [3, 2]]; }
    segs.forEach(([e1, e2]) => { const p = ep(e1), q = ep(e2); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); });
  }
}
const ratio = r => '×' + (r >= 9.995 ? r.toFixed(1) : r >= .0995 ? r.toFixed(2) : r.toPrecision(2));

/* ---------- 14. Gauss's law for spheres and a line ---------- */
const GK = [{ n: 'Point charge Q', k: 'point' }, { n: 'Uniform solid sphere', k: 'solid' }, { n: 'Conducting sphere or thin shell', k: 'cond' }, { n: 'Infinite line of charge', k: 'line' }];
/* dimensionless units: R = 1, k = 1/4πε₀ = 1, and Q = 1 (spheres) or λ = 1 (line) */
const gaussE = (k, r) => k === 'line' ? 2 / r : k === 'point' ? 1 / (r * r) : r >= 1 ? 1 / (r * r) : k === 'solid' ? r : 0;
const gaussQ = (k, r) => k === 'solid' ? Math.min(1, r ** 3) : k === 'cond' ? (r >= 1 ? 1 : 0) : 1;
R.gauss = (el, o) => {
  title(el, o.title || "Gauss's law: pick a charge, size the Gaussian surface");
  const { c, ctx, fit } = canvas(el, w => w >= 560 ? 300 : 560); c.style.touchAction = 'pan-y';
  const cc = ctl(el, sel(GK, Math.max(0, GK.findIndex(x => x.k === o.kind))) + rg('r', 'Gaussian radius r', .05, 3, .01, clamp(+o.r || .6, .05, 3)));
  const ks = cc.querySelector('select');
  const S = wire(cc, { r: v => v.toFixed(2) + ' R' }, () => draw());
  note(el, 'Drag on the picture or along the graph to change r. The dashed green circle is the Gaussian surface: a sphere, or for the line a coaxial cylinder seen end-on. The orange arrows on it show E there. Units: R = 1 and k = 1/4πε₀ = 1, with total charge Q = 1 for the spheres and charge per length λ = 1 for the line.');
  const res = out(el); let G = null, frz = 0;
  const plus = (g, x, y, s, col) => { g.strokeStyle = col; g.lineWidth = 1.6; line(g, x - s, y, x + s, y); line(g, x, y - s, x, y + s); };
  const draw = () => {
    const [w, h] = fit(), C = colors(el), g = ctx, wide = w >= 560, kd = GK[+ks.value].k, r = S.v('r'), E = gaussE(kd, r), qe = gaussQ(kd, r), isL = kd === 'line', ym = kd === 'point' || isL ? 4 : 1.25;
    const SZ = wide ? Math.min(h, w * .44) : Math.min(w, 290), cx = wide ? SZ / 2 : w / 2, cy = wide ? h / 2 : SZ / 2;
    /* the picture zooms out as r grows, so that a small surface still fills it; while the picture is dragged the zoom holds still */
    const al = clamp(E / ym * 34, 7, 34), view = frz || Math.max(1.6, r * (SZ / 2 - 12) / (SZ / 2 - 6 - al)), sc = (SZ / 2 - 12) / view;
    /* the charge distribution */
    if (kd === 'solid'){ g.fillStyle = C.warn; g.globalAlpha = .14; g.beginPath(); g.arc(cx, cy, sc, 0, TAU); g.fill(); g.globalAlpha = .3; g.beginPath(); g.arc(cx, cy, Math.min(r, 1) * sc, 0, TAU); g.fill(); g.globalAlpha = 1;
      g.strokeStyle = C.warn; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, sc, 0, TAU); g.stroke();
      for (let i = 0; i < 26; i++){ const rr = Math.sqrt((i + .5) / 26) * .9, a = i * 2.39996; g.globalAlpha = rr < r ? 1 : .4; plus(g, cx + rr * sc * Math.cos(a), cy - rr * sc * Math.sin(a), 3, C.warn); } g.globalAlpha = 1; }
    else if (kd === 'cond'){ g.fillStyle = C.mute; g.globalAlpha = .14; g.beginPath(); g.arc(cx, cy, sc, 0, TAU); g.fill(); g.globalAlpha = 1; g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, sc, 0, TAU); g.stroke();
      for (let i = 0; i < 16; i++){ const a = i * TAU / 16; plus(g, cx + (sc + 7) * Math.cos(a), cy - (sc + 7) * Math.sin(a), 3, C.warn); }
      text(g, el, 'E = 0 inside', cx, cy + 4, C.mute, { a: 'center', s: 11 }); }
    else { dot(g, cx, cy, 8, C.warn); text(g, el, '+', cx, cy + 1, '#fff', { a: 'center', bl: 'middle', b: 1, s: 13 }); if (isL) text(g, el, 'line, end-on', cx, cy + 22, C.mute, { a: 'center', s: 11 }); }
    /* the Gaussian surface, a radius label and E on the surface */
    const rp = r * sc; g.strokeStyle = C.grn; g.lineWidth = 2.2; g.setLineDash([6, 4]); g.beginPath(); g.arc(cx, cy, rp, 0, TAU); g.stroke(); g.setLineDash([]);
    const la = -Math.PI / 5; g.strokeStyle = C.grn; g.lineWidth = 1.2; line(g, cx, cy, cx + rp * Math.cos(la), cy + rp * Math.sin(la)); text(g, el, 'r', cx + rp * .55 * Math.cos(la) + 4, cy + rp * .55 * Math.sin(la) + 14, C.grn, { b: 1 });
    if (E > 1e-9){ for (let i = 0; i < 8; i++){ const a = (i + .5) * TAU / 8, ux = Math.cos(a), uy = -Math.sin(a); arrow(g, cx + rp * ux, cy + rp * uy, cx + (rp + al) * ux, cy + (rp + al) * uy, C.acc, 2); } }
    /* E(r) */
    const yl = isL ? 'E (kλ/R)' : 'E (kQ/R²)';
    const P = wide ? frame(g, el, C, w, h, [0, 3], [0, ym], { l: SZ + 40, xs: .5, xt: 'r/R', yl }) : frame(g, el, C, w, h, [0, 3], [0, ym], { y: SZ, h: h - SZ, xs: .5, xt: 'r/R', yl });
    G = { wide, SZ, cx, cy, sc, P, view };
    clip(g, P, () => {
      if (kd === 'solid' || kd === 'cond'){ curve(g, P, x => 1 / (x * x), .05, 3, C.mute, 1.2, [5, 4]); g.strokeStyle = C.mute; g.setLineDash([3, 3]); g.lineWidth = 1; line(g, P.X(1), P.T, P.X(1), P.B); g.setLineDash([]); }
      if (kd === 'cond'){ curve(g, P, () => 0, 0, 1, C.co, 2.6, null, 4); g.strokeStyle = C.co; g.setLineDash([3, 3]); g.lineWidth = 1.5; line(g, P.X(1), P.Y(0), P.X(1), P.Y(1)); g.setLineDash([]); curve(g, P, x => 1 / (x * x), 1, 3, C.co, 2.6, null, 400); }
      else curve(g, P, x => gaussE(kd, x), kd === 'solid' ? 0 : .02, 3, C.co, 2.6, null, 600);
      const x = P.X(r); g.strokeStyle = C.grn; g.globalAlpha = .7; g.lineWidth = 1.2; line(g, x, P.T, x, P.B); g.globalAlpha = 1; dot(g, x, P.Y(Math.min(E, ym * 1.02)), 5, C.grn);
    });
    if (kd === 'solid' || kd === 'cond') text(g, el, 'R', P.X(1) + 4, P.B - 6, C.mute, { b: 1, s: 11 });
    let s;
    if (isL) s = `Gaussian surface: a coaxial cylinder of radius r = ${r.toFixed(2)}R and any length l. It encloses charge λl. E is radial, so it is parallel to the end caps (no flux there) and has the same size all over the curved side. Gauss: E·2πrl = λl/ε₀, so E = λ/(2πε₀r) = 2kλ/r = <b>${sig(E)} kλ/R</b>. Halve r and E doubles.`;
    else {
      const enc = kd === 'point' ? 'all the charge: Q<sub>encl</sub> = <b>Q</b>' : kd === 'solid' ? (r < 1 ? `only the part of the ball inside r: Q<sub>encl</sub> = Q r³/R³ = <b>${sig(qe)} Q</b>` : 'the whole ball: Q<sub>encl</sub> = <b>Q</b>') : (r < 1 ? 'no charge, because the conductor\u2019s charge all sits on its outer surface: Q<sub>encl</sub> = <b>0</b>' : 'all the charge on the surface: Q<sub>encl</sub> = <b>Q</b>');
      const form = kd === 'solid' && r < 1 ? 'E = kQ<sub>encl</sub>/r² = kQr/R³' : qe ? 'E = kQ<sub>encl</sub>/r² = kQ/r²' : 'E = 0';
      s = `A Gaussian sphere of radius r = ${r.toFixed(2)}R encloses ${enc}. By symmetry E is radial and the same all over the sphere, so Gauss gives E·4πr² = Q<sub>encl</sub>/ε₀, that is ${form} = <b>${sig(E)} kQ/R²</b>. Flux through the surface: Φ<sub>E</sub> = Q<sub>encl</sub>/ε₀ = ${sig(qe)} Q/ε₀${kd === 'point' ? ', whatever r is' : ''}.`;
      if (kd === 'cond' && Math.abs(r - 1) < .005) s += ' At r = R you are on the charged surface itself: E jumps from 0 just inside to kQ/R² just outside (shown).';
      if (kd === 'solid' && Math.abs(r - 1) < .005) s += ' At r = R the inside and outside formulas agree: E is continuous for a solid ball.';
      if (kd !== 'point' && r > 1.005) s += ' Outside, this is exactly the field of a point charge Q at the centre (dashed curve).';
    }
    res.innerHTML = s;
  };
  drag(c, ([px, py]) => { if (!G) return; const inPic = G.wide ? px < G.SZ + 20 : py < G.SZ; if (inPic && !frz) frz = G.view; const r = inPic ? Math.hypot(px - G.cx, py - G.cy) / G.sc : G.P.ix(px); S.set('r', clamp(Math.round(r * 100) / 100, .05, 3)); draw(); });
  ['pointerup', 'pointercancel'].forEach(t => c.addEventListener(t, () => { if (frz){ frz = 0; draw(); } }));
  ks.addEventListener('input', draw);
  live(el, draw);
};

/* ---------- 15. parallel-plate capacitor: spacing, dielectric, battery on or off ---------- */
R.capacitor = (el, o) => {
  title(el, o.title || 'Parallel-plate capacitor: spacing, dielectric, battery');
  const { c, ctx, fit } = canvas(el, w => w >= 560 ? 280 : 450); c.style.touchAction = 'pan-y';
  const d0 = clamp(+o.d || 2, .5, 5), V0 = +o.V || 12, Acm = +o.A || 100, A = Acm * 1e-4, e0 = 8.85e-12;
  const cc = ctl(el, '<select aria-label="What is held fixed"><option value="v">Connected to the battery (V fixed)</option><option value="q">Isolated (Q fixed)</option></select>' + rg('d', 'spacing d', .5, 5, .1, d0) + rg('K', 'dielectric K', 1, 10, .1, clamp(+o.K || 1, 1, 10)) + '<button type="button" class="wbtn" data-a="r">Back to the start</button>');
  const ms = cc.querySelector('select'); ms.value = o.mode === 'isolated' || o.mode === 'q' ? 'q' : 'v';
  const S = wire(cc, { d: v => v.toFixed(1) + ' mm', K: v => v.toFixed(1) }, () => draw());
  note(el, `Start: an air gap (K = 1) of d = ${d0} mm, plates of area ${Acm} cm², charged by a ${V0} V battery. Then either leave the battery connected, so V stays ${V0} V, or disconnect it first, so Q keeps its starting value. The bars compare each quantity with its starting value on a log scale (up = bigger).`);
  const res = out(el);
  /* the largest ratio either way on the sliders' range sets a fixed log scale */
  const span = Math.ceil(Math.max(Math.log10(10 * d0 / .5), Math.log10(5 * 10 / d0), 1) * 10) / 10;
  const draw = () => {
    const [w, h] = fit(), C = colors(el), g = ctx, wide = w >= 560, conn = ms.value === 'v', dm = S.v('d'), d = dm * 1e-3, K = S.v('K');
    const C0 = e0 * A / (d0 * 1e-3), Q0 = C0 * V0, E0 = V0 / (d0 * 1e-3), U0 = .5 * C0 * V0 * V0;
    const Cn = K * e0 * A / d, Q = conn ? Cn * V0 : Q0, V = Q / Cn, E = V / d, U = .5 * Q * V;
    const rat = [['C', Cn / C0], ['Q', Q / Q0], ['V', V / V0], ['E', E / E0], ['U', U / U0]];
    /* left or top: the capacitor */
    const pw = wide ? w * .46 : w, ph = wide ? h : 196, half = Math.min(pw - 130, 230) / 2, mx = Math.max(pw / 2 + 14, 96 + half), my = ph / 2, gap = Math.max(10, dm / 5 * (ph - 70)), yT = my - gap / 2, yB = my + gap / 2;
    const nQ = clamp(Math.round(6 * Q / Q0), 1, 24), nE = clamp(Math.round(5 * E / E0), 1, 18), xs = (n, i) => mx - half + (i + .5) * 2 * half / n;
    if (K > 1.001){ g.fillStyle = C.co; g.globalAlpha = .08 + .3 * (K - 1) / 9; g.fillRect(mx - half, yT, 2 * half, gap); g.globalAlpha = 1; }
    /* bound charges on the dielectric's faces; with them on show the field arrows are shortened to run between the two rows */
    const nb = K > 1.001 && gap >= 22 ? Math.round(nQ * (1 - 1 / K)) : 0, short = nb > 0 && gap >= 40;
    g.globalAlpha = .75;
    for (let i = 0; i < nE; i++){ const x = xs(nE, i); if (short) arrow(g, x, yT + 14, x, yB - 14, C.acc, 1.4); else if (gap >= 16) arrow(g, x, yT + 3, x, yB - 3, C.acc, 1.4); else { g.strokeStyle = C.acc; g.lineWidth = 1.4; line(g, x, yT, x, yB); } }
    g.globalAlpha = 1;
    if (nb){ /* when the arrows run the full gap, a sign that would sit on an arrow is left out */
      const ax = Array.from({ length: nE }, (_, i) => xs(nE, i)), pts = Array.from({ length: nb }, (_, i) => xs(nb, i)).filter(x => short || ax.every(q => Math.abs(q - x) > 7));
      pts.forEach(x => { text(g, el, '−', x, yT + 11, C.co, { a: 'center', s: 11, b: 1 }); text(g, el, '+', x, yB - 4, C.warn, { a: 'center', s: 11, b: 1 }); }); }
    if (K > 1.001 && gap >= 15){ /* the K label goes in a space between two field arrows, the rightmost one wide enough */
      const sp = nE > 1 ? 2 * half / nE : half, kx = nE > 1 ? mx - half + (nE - 1) * sp : mx + half / 2, ko = { a: 'center', bl: 'middle', b: 1, s: 11, bg: C.zone }, lab = ['K = ' + K.toFixed(1), 'K=' + K.toFixed(1)].find(t => text(g, el, t, 0, 0, C.ink, Object.assign({ dry: 1 }, ko))[2] < sp - 4);
      if (lab) text(g, el, lab, kx, my, C.ink, ko); else text(g, el, 'K = ' + K.toFixed(1), mx + half - 6, my, C.ink, Object.assign(ko, { a: 'right' })); }
    g.fillStyle = C.ink; g.fillRect(mx - half, yT - 6, 2 * half, 6); g.fillRect(mx - half, yB, 2 * half, 6);
    for (let i = 0; i < nQ; i++){ const x = xs(nQ, i); text(g, el, '+', x, yT - 9, C.warn, { a: 'center', b: 1, s: 13 }); text(g, el, '−', x, yB + 19, C.co, { a: 'center', b: 1, s: 13 }); }
    /* the battery on the left, or the cut leads */
    const bx = mx - half - 34; g.strokeStyle = C.ink; g.lineWidth = 1.6;
    if (conn){ line(g, mx - half, yT - 3, bx, yT - 3); line(g, bx, yT - 3, bx, my - 6); line(g, mx - half, yB + 3, bx, yB + 3); line(g, bx, yB + 3, bx, my + 6); g.lineWidth = 2.5; line(g, bx - 11, my - 6, bx + 11, my - 6); g.lineWidth = 4; line(g, bx - 6, my + 6, bx + 6, my + 6); text(g, el, V0 + ' V', bx - 14, my + 4, C.ink, { a: 'right', b: 1, s: 11 }); }
    else { line(g, mx - half, yT - 3, bx + 10, yT - 3); line(g, mx - half, yB + 3, bx + 10, yB + 3); text(g, el, 'no battery', bx + 8, my + 4, C.mute, { a: 'right', s: 11 }); }
    g.strokeStyle = C.mute; g.lineWidth = 1; const dx = mx + half + 12; line(g, dx, yT, dx, yB); line(g, dx - 4, yT, dx + 4, yT); line(g, dx - 4, yB, dx + 4, yB); text(g, el, 'd', dx + 5, my + 4, C.mute, { b: 1, s: 11 });
    /* right or bottom: ratio bars on a log scale */
    /* room above the bars for an upward label, below them for a downward one and then the letters */
    const x0 = wide ? pw + 30 : 44, x1 = w - 8, y0 = wide ? 20 : ph + 18, y1 = h - 38, Y = lg => y0 + (span - lg) / (2 * span) * (y1 - y0), cw = (x1 - x0) / 5;
    g.font = '11px ' + font(el); g.textAlign = 'right';
    for (let e = -2; e <= 2; e++){ if (Math.abs(e) > span + 1e-9) continue; g.strokeStyle = e ? C.line : C.mute; g.lineWidth = e ? 1 : 1.5; line(g, x0, Y(e), x1, Y(e)); g.fillStyle = C.mute; g.fillText('×' + [0.01, 0.1, 1, 10, 100][e + 2], x0 - 4, Y(e) + 4); }
    g.textAlign = 'left';
    rat.forEach(([n, r], i) => { const lg = Math.log10(r), xm = x0 + cw * (i + .5), bw = Math.min(34, cw * .55), up = lg > .001, dn = lg < -.001;
      g.fillStyle = up ? C.acc : dn ? C.co : C.mute; if (up || dn) g.fillRect(xm - bw / 2, Math.min(Y(0), Y(lg)), bw, Math.abs(Y(lg) - Y(0))); else g.fillRect(xm - bw / 2, Y(0) - 1.5, bw, 3);
      text(g, el, ratio(r), xm, dn ? Y(lg) + 14 : Y(lg) - 5, C.ink, { a: 'center', b: 1, s: 11 }); text(g, el, n, xm, h - 7, C.ink, { a: 'center', b: 1, s: 13 }); });
    const dU = U - U0, Wb = conn ? V0 * (Q - Q0) : 0, Wx = dU - Wb, nJ = v => eng(v, 'J');
    res.innerHTML = `C = Kε₀A/d = <b>${eng(Cn, 'F')}</b>, Q = <b>${eng(Q, 'C')}</b>, V = <b>${sig(V)} V</b>, E = V/d = <b>${eng(E, 'V/m')}</b>, U = ½QV = <b>${nJ(U)}</b>. ` +
      (conn ? `The battery holds V at ${V0} V, so Q = CV follows C, E = V/d depends only on d, and U = ½CV² follows C.` : `With no battery, Q cannot change, so V = Q/C goes the opposite way to C, E = Q/(Kε₀A) drops only with K, and U = Q²/2C goes the opposite way to C.`) +
      (K > 1.001 ? ` Induced charge on each face of the dielectric: Q(1 − 1/K) = ${eng(Q * (1 - 1 / K), 'C')}.` : '') +
      (Math.abs(dU) > 1e-3 * U0 ? ` Energy since the start: ΔU = ${nJ(dU)}${conn ? `, the battery supplied VΔQ = ${nJ(Wb)}` : ''}, so whoever moved the plates or the slab did work ${conn ? 'ΔU − VΔQ' : 'ΔU'} = <b>${nJ(Wx)}</b> (${Wx > 0 ? 'positive: work against the electric forces' : 'negative: the electric forces did the work, pulling the plates together or the slab in'}).` : '');
  };
  cc.querySelector('[data-a=r]').onclick = () => { S.set('d', d0); S.set('K', 1); draw(); };
  ms.addEventListener('input', draw);
  live(el, draw);
};

/* ---------- 16. resistance of a wire and its temperature dependence ---------- */
const MAT = [{ n: 'Copper', rho: 1.72e-8, a: .00393, col: '#c47a3e' }, { n: 'Aluminium', rho: 2.75e-8, a: .0039, col: '#a7aeb6' }, { n: 'Nichrome', rho: 1.00e-6, a: .0004, col: '#86828f' }];
R.resistor = (el, o) => {
  title(el, o.title || 'Resistance of a wire: R = ρL/A');
  const { c, ctx, fit } = canvas(el, 300); c.style.touchAction = 'pan-y';
  const m0 = Math.max(0, MAT.findIndex(m => m.n.toLowerCase().startsWith(String(o.mat || 'copper').toLowerCase().slice(0, 4))));
  const cc = ctl(el, sel(MAT, m0) + rg('L', 'length L', .1, 10, .1, o.L || 5) + rg('A', 'area A', .05, 5, .05, o.A || .5) + rg('T', 'temperature T', -50, 250, 1, o.T ?? 20) + rg('V', 'voltage V', 0, 12, .1, o.V ?? 1.5));
  const ms = cc.querySelector('select');
  const S = wire(cc, { L: v => v.toFixed(1) + ' m', A: v => v.toFixed(2) + ' mm²', T: v => neg(v) + ' °C', V: v => v.toFixed(1) + ' V' }, () => draw());
  note(el, 'ρ₀ and α are the 20 °C values from the table above. The wire is drawn with its length and thickness to scale against the slider ranges, and its colour warms as T rises. The graph is R against T for this wire: a straight line, R = R₀[1 + α(T − 20 °C)], whose slope is set by α.');
  const res = out(el);
  const draw = () => {
    const [w, h] = fit(), C = colors(el), g = ctx, m = MAT[+ms.value], L = S.v('L'), Amm = S.v('A'), A = Amm * 1e-6, T = S.v('T'), V = S.v('V');
    const rhoT = m.rho * (1 + m.a * (T - 20)), R0 = m.rho * L / A, Rv = rhoT * L / A, I = V / Rv, P = V * I, J = I / A, Ef = V / L, D = Math.sqrt(4 * A / Math.PI) * 1e3;
    /* the circuit: battery on the left, the wire along the top, a return lead */
    const yw = 40, yr = 100, xb = 26, xl = 62, len = 24 + (w - xl - 40) * L / 10, tk = 4 + 16 * Math.sqrt(Amm / 5);
    g.strokeStyle = C.mute; g.lineWidth = 1.5; line(g, xb, yw, xl, yw); line(g, xl + len, yw, xl + len + 14, yw); line(g, xl + len + 14, yw, xl + len + 14, yr); line(g, xl + len + 14, yr, xb, yr); line(g, xb, yw, xb, (yw + yr) / 2 - 6); line(g, xb, yr, xb, (yw + yr) / 2 + 6);
    g.strokeStyle = C.ink; g.lineWidth = 2.5; line(g, xb - 11, (yw + yr) / 2 - 6, xb + 11, (yw + yr) / 2 - 6); g.lineWidth = 4; line(g, xb - 6, (yw + yr) / 2 + 6, xb + 6, (yw + yr) / 2 + 6);
    text(g, el, '+', xb + 14, (yw + yr) / 2 - 6, C.ink, { b: 1, s: 11 });
    g.fillStyle = m.col; g.fillRect(xl, yw - tk / 2, len, tk);
    const hot = T > 20 ? clamp((T - 20) / 230, 0, 1) * .6 : 0, cold = T < 20 ? clamp((20 - T) / 70, 0, 1) * .35 : 0;
    if (hot){ g.fillStyle = '#ff3b1f'; g.globalAlpha = hot; g.fillRect(xl, yw - tk / 2, len, tk); } if (cold){ g.fillStyle = '#4fa3ff'; g.globalAlpha = cold; g.fillRect(xl, yw - tk / 2, len, tk); } g.globalAlpha = 1;
    g.strokeStyle = C.ink; g.lineWidth = 1; g.strokeRect(xl, yw - tk / 2, len, tk);
    if (I > 0 && len > 40) arrow(g, xl + len / 2 - 16, yw - tk / 2 - 9, xl + len / 2 + 16, yw - tk / 2 - 9, C.warn, 2);
    text(g, el, `L = ${L.toFixed(1)} m`, xl, yw + tk / 2 + 15, C.ink, { s: 11, b: 1 }); text(g, el, `A = ${Amm.toFixed(2)} mm² (diameter ${D.toFixed(2)} mm)`, xl, yw + tk / 2 + 29, C.mute, { s: 11 });
    /* R(T) for this wire */
    const Rm = R0 * (1 + m.a * 230), [f, u] = Rm < 1e-3 ? [1e6, 'μΩ'] : Rm < 1 ? [1e3, 'mΩ'] : [1, 'Ω'];
    const P2 = frame(g, el, C, w, h, [-50, 250], [0, Rm * f * 1.15], { y: 112, h: h - 112, xs: 50, r: 18, xt: 'T (°C)', yl: `R (${u})` });
    clip(g, P2, () => { curve(g, P2, t => R0 * (1 + m.a * (t - 20)) * f, -50, 250, C.co, 2.4, null, 50);
      g.strokeStyle = C.mute; g.setLineDash([3, 3]); g.lineWidth = 1; line(g, P2.X(20), P2.T, P2.X(20), P2.B); g.strokeStyle = C.warn; g.setLineDash([4, 3]); line(g, P2.X(T), P2.B, P2.X(T), P2.Y(Rv * f)); line(g, P2.L, P2.Y(Rv * f), P2.X(T), P2.Y(Rv * f)); g.setLineDash([]); });
    dot(g, P2.X(T), P2.Y(Rv * f), 5, C.warn); text(g, el, '20 °C', P2.X(20) + 4, P2.B - 6, C.mute, { s: 10, bg: C.zone });
    res.innerHTML = `ρ = ρ₀[1 + α(T − 20 °C)] = ${sci(m.rho)} × [1 + ${m.a} × (${neg(T)} − 20)] = <b>${sci(rhoT)} Ω·m</b>. R = ρL/A = <b>${eng(Rv, 'Ω')}</b> (${eng(R0, 'Ω')} at 20 °C, ${neg(((Rv / R0 - 1) * 100).toFixed(1))}% different). ` +
      (V > 0 ? `I = V/R = <b>${eng(I, 'A')}</b>, P = VI = I²R = <b>${eng(P, 'W')}</b>. Inside the wire E = V/L = ${eng(Ef, 'V/m')} and J = I/A = ${sci(J)} A/m², and E/J = ρ, as it must be.` : 'With V = 0 there is no current.') +
      (I > 100 ? ' A real source could not push this much current: its internal resistance (25.4) would limit it, and the wire would overheat.' : '');
  };
  ms.addEventListener('input', draw);
  live(el, draw);
};

/* ---------- 17. two long parallel wires: field and force ---------- */
R.wires = (el, o) => {
  title(el, o.title || 'Two long parallel wires, seen end-on');
  const { c, ctx, fit } = canvas(el, w => clamp(Math.round(w * .62), 280, 380)); c.style.touchAction = 'pan-y';
  const cc = ctl(el, rg('I1', 'I₁', -20, 20, 1, o.I1 ?? 10) + rg('I2', 'I₂', -20, 20, 1, o.I2 ?? 10) + rg('d', 'separation d', 2, 14, .5, o.d || 6));
  const S = wire(cc, { I1: v => neg(v) + ' A', I2: v => neg(v) + ' A', d: v => v.toFixed(1) + ' cm' }, () => draw());
  note(el, 'A positive current comes out of the page (dot), a negative one goes into it (cross). Right-hand rule: with your thumb along the current, your fingers curl the way B goes round the wire, so B circles counterclockwise round a current coming out of the page. Black curves are field lines, closer together where B is stronger; the blue arrows give the direction. Tap or click anywhere to read B there.');
  const res = out(el); const mu = 4e-7 * Math.PI; let probe = null, TW = null;
  const draw = () => {
    const [w, h] = fit(), C = colors(el), g = ctx, I1 = S.v('I1'), I2 = S.v('I2'), d = S.v('d'), bx = boxFor(w, h, 8), sx = w / (bx.x1 - bx.x0);
    const toP = (x, y) => [(x - bx.x0) * sx, (bx.y1 - y) * sx], toW = (px, py) => [bx.x0 + px / sx, bx.y1 - py / sx]; TW = toW;
    const Wr = [[-d / 2, 0, I1], [d / 2, 0, I2]];
    /* B in tesla at (x, y) in cm: each wire gives μ₀I/(2πr) along ẑ × r̂ */
    const Bf = (x, y) => { let a = 0, b = 0; for (const [xi, yi, I] of Wr){ const dx = (x - xi) / 100, dy = (y - yi) / 100, r2 = dx * dx + dy * dy || 1e-12; a += mu * I / TAU * -dy / r2; b += mu * I / TAU * dx / r2; } return [a, b]; };
    const Imax = Math.max(Math.abs(I1), Math.abs(I2));
    /* field lines are the level curves of ψ = Σ Iᵢ ln rᵢ (the vector potential, up to a constant), so equal steps in ψ give line density ∝ |B| */
    if (Imax > 0){ const cs = 6, nx = Math.ceil(w / cs) + 1, ny = Math.ceil(h / cs) + 1, V = new Float64Array(nx * ny), rmin = 7 / sx; let lo = Infinity, hi = -Infinity;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++){ const [x, y] = toW(i * cs, j * cs); let p = 0; for (const [xi, yi, I] of Wr) p += I * Math.log(Math.max(Math.hypot(x - xi, y - yi), rmin)); V[j * nx + i] = p; lo = Math.min(lo, p); hi = Math.max(hi, p); }
      const dp = Imax * .45; g.strokeStyle = C.ink; g.globalAlpha = .55; g.lineWidth = 1.3; g.beginPath(); let n = 0;
      for (let k = Math.ceil(lo / dp); k * dp <= hi && n < 90; k++, n++) march(g, V, nx, ny, cs, k * dp + dp * .37);
      g.stroke(); g.globalAlpha = 1;
      g.strokeStyle = C.co; g.fillStyle = C.co; g.globalAlpha = .5; g.lineWidth = 1.2;
      for (let px = 17; px < w; px += 34) for (let py = 17; py < h; py += 34){ const [x, y] = toW(px, py); if (Wr.some(([xi, yi]) => Math.hypot(x - xi, y - yi) * sx < 20)) continue; const [a, b] = Bf(x, y), m = Math.hypot(a, b); if (m < 1e-12) continue; const ux = a / m, uy = -b / m; line(g, px - ux * 7, py - uy * 7, px + ux * 7, py + uy * 7); head(g, px + ux * 7, py + uy * 7, Math.atan2(uy, ux), 4); }
      g.globalAlpha = 1; }
    /* the place where the two fields cancel, on the line through the wires */
    let nul = null, nulIn = false; if (I1 && I2 && I1 + I2 !== 0){ nul = (I1 * d / 2 - I2 * d / 2) / (I1 + I2); nulIn = nul > bx.x0 + .3 && nul < bx.x1 - .3; }
    /* the wires and the forces on them; every label is placed clear of the others, on a plate over the field lines */
    const F = mu * I1 * I2 / (TAU * d / 100), sep = d * sx, PL = placer(g, el, w, h), lo = { b: 1, s: 11, bg: C.zone };
    const WP = Wr.map(([xi, yi]) => toP(xi, yi)); WP.forEach(([px, py]) => PL.add([px - 14, py - 14, 28, 28]));
    Wr.forEach(([xi, yi, I], k) => { const [px, py] = WP[k]; g.fillStyle = C.zone; g.beginPath(); g.arc(px, py, 12, 0, TAU); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke();
      if (I > 0) dot(g, px, py, 3.5, C.ink); else if (I < 0){ g.lineWidth = 2; line(g, px - 6, py - 6, px + 6, py + 6); line(g, px - 6, py + 6, px + 6, py - 6); }
      if (F){ const toward = k ? -1 : 1, dir = F > 0 ? toward : -toward, L = Math.max(14, Math.min(30, F > 0 ? sep / 2 - 6 : 30)); arrow(g, px, py - 22, px + dir * L, py - 22, C.warn, 2.6); PL.add([Math.min(px, px + dir * L) - 2, py - 28, L + 4, 12]);
        PL.pick('F', [[px + dir * (L + 11), py - 22], [px + dir * L / 2, py - 36], [px - dir * 12, py - 22]], C.warn, { a: 'center', bl: 'middle', b: 1, s: 12, bg: C.zone }); } });
    /* current labels: under each wire, nudged outward when the wires are close */
    Wr.forEach(([, , I], k) => { const [px, py] = WP[k], s = `I${k ? '₂' : '₁'} = ${neg(I)} A`, out = k ? 1 : -1;
      PL.pick(s, [[px, py + 30, { a: 'center' }], [px + out * 6, py + 30, { a: k ? 'left' : 'right' }], [px, py + 46, { a: 'center' }], [px, py + 62, { a: 'center' }]], C.ink, lo); });
    if (nulIn){ const [px, py] = toP(nul, 0); g.strokeStyle = C.grn; g.lineWidth = 2; g.beginPath(); g.arc(px, py, 5, 0, TAU); g.stroke(); PL.add([px - 6, py - 6, 12, 12]);
      PL.pick('B = 0', [[px, py - 12, { a: 'center' }], [px, py + 20, { a: 'center' }], [px + 9, py + 4], [px - 9, py + 4, { a: 'right' }], [px, py - 40, { a: 'center' }]], C.grn, lo); }
    let pr = '';
    if (probe){ const [x, y] = probe, [a, b] = Bf(x, y), m = Math.hypot(a, b), [px, py] = toP(x, y); g.strokeStyle = C.ink; g.lineWidth = 1.5; line(g, px - 6, py, px + 6, py); line(g, px, py - 6, px, py + 6);
      if (m > 1e-12) arrow(g, px, py, px + a / m * 38, py - b / m * 38, C.acc, 3);
      const each = Wr.map(([xi, yi, I]) => mu * Math.abs(I) / (TAU * Math.max(Math.hypot(x - xi, y - yi), 1e-9) / 100) * 1e6);
      pr = ` At (${neg(x.toFixed(1))}, ${neg(y.toFixed(1))}) cm: |B| = <b>${sig(m * 1e6)} μT</b> (orange arrow). On their own, wire 1 would give ${sig(each[0])} μT there and wire 2 ${sig(each[1])} μT; the fields add as vectors.`; }
    const B12 = mu * Math.abs(I1) / (TAU * d / 100);
    res.innerHTML = (F ? `F/L = μ₀I₁I₂/(2πd) = <b>${sig(Math.abs(F) * 1e3)} mN/m</b> on each wire. The currents are ${F > 0 ? 'in the same direction, so the wires <b>attract</b>' : 'in opposite directions, so the wires <b>repel</b>'} (equal and opposite forces, even when the currents differ). Check on wire 2: wire 1's field there is μ₀|I₁|/(2πd) = ${sig(B12 * 1e6)} μT, and F/L = |I₂|B₁.`
      : 'One current is zero, so there is no force between the wires.') + (nul !== null ? (nulIn ? ` The fields cancel at x = ${neg(nul.toFixed(2))} cm (green ring)${Math.abs(nul) < d / 2 ? ', between the wires' : ', outside, on the side of the weaker current'}.` : ` B = 0 at x = ${neg(sig(nul))} cm, on the side of the weaker current, outside the view.`) : (I1 && I2 ? ' Equal and opposite currents: the fields cancel nowhere at a finite distance.' : '')) + pr;
  };
  c.addEventListener('pointerdown', e => { if (!TW) return; probe = TW(...pos(c, e)); draw(); });
  live(el, draw);
};

/* ---------- 18. motional emf: a rod sliding on rails ---------- */
R.induction = (el, o) => {
  title(el, o.title || 'Motional emf: a rod sliding on rails');
  const { c, ctx, fit } = canvas(el, w => w >= 560 ? 340 : 380); c.style.touchAction = 'pan-y';
  const cc = ctl(el, rg('B', 'B', .1, 2, .05, o.B || .5) + rg('L', 'rod length L', .1, 1, .05, o.L || .5) + rg('v', 'speed v', -5, 5, .1, o.v ?? 2) + rg('R', 'R', .5, 20, .5, o.R || 2) + '<button type="button" class="wbtn" data-a="p">Pause</button>');
  const X0 = .2, X1 = 2, SLOW = .25; let x = X0, sv = 1;
  const restart = () => { x = S.v('v') >= 0 ? X0 : X1; };
  const S = wire(cc, { B: v => v.toFixed(2) + ' T', L: v => v.toFixed(2) + ' m', v: v => neg(v.toFixed(1)) + ' m/s', R: v => v.toFixed(1) + ' Ω' }, k => { if (k === 'v' && Math.sign(S.v('v')) !== sv){ sv = Math.sign(S.v('v')); restart(); } draw(); });
  note(el, 'B points into the page (×). The resistor joins the rails on the left; the rod and rails close the loop. Positive v moves the rod right, negative v left. The motion is shown 4 times slower than real, and the rod starts again when it reaches the end. The graph is the flux through the loop against time: its slope is the emf.');
  const res = out(el); sv = Math.sign(S.v('v')); restart();
  const A = anim(el, dt => { const v = S.v('v'); x += v * dt * SLOW; if (x > X1 || x < X0) restart(); draw(); });
  const draw = () => {
    const [w, h] = fit(), C = colors(el), g = ctx, B = S.v('B'), L = S.v('L'), v = S.v('v'), Rv = S.v('R');
    const emf = B * L * v, I = emf / Rv, F = Math.abs(I) * L * B, Pm = F * Math.abs(v), Pe = I * I * Rv, Phi = B * L * x;
    const th = Math.round(h * .56), sc = Math.min((w - 60) / 2.1, th - 70), ox = Math.max(34, (w - 2.1 * sc) / 2 + 12), cy = th / 2 + 4, X = xm => ox + xm * sc, yt = cy - L * sc / 2, yb = cy + L * sc / 2;
    /* "B into the page" goes top left, or top right if the v arrow would be there */
    const s0 = Math.sign(v), vb = [Math.min(X(x), X(x) + s0 * 48) - 4, yt - 30, 56, 22], lb0 = text(g, el, 'B into the page', 6, 13, C.mute, { s: 11, b: 1, dry: 1 }), lb1 = text(g, el, 'B into the page', w - 6, 13, C.mute, { s: 11, b: 1, a: 'right', dry: 1 });
    const lbR = s0 && hit(vb, lb0) && !hit(vb, lb1), lb = lbR ? lb1 : lb0;
    crosses(g, C, 0, 0, w, th - 4, 28, .18 + .3 * B / 2, [lb]); text(g, el, 'B into the page', lbR ? w - 6 : 6, 13, C.mute, { s: 11, b: 1, a: lbR ? 'right' : 'left' });
    g.fillStyle = C.co; g.globalAlpha = .13; g.fillRect(X(0), yt, X(x) - X(0), yb - yt); g.globalAlpha = 1;
    g.strokeStyle = C.ink; g.lineWidth = 2.5; line(g, X(0), yt, X(2.1), yt); line(g, X(0), yb, X(2.1), yb);
    /* the resistor: a zigzag joining the rails */
    g.lineWidth = 1.8; g.beginPath(); g.moveTo(X(0), yt); const zz = 8; for (let k = 1; k < zz; k++) g.lineTo(X(0) + (k % 2 ? -7 : 7), yt + (yb - yt) * k / zz); g.lineTo(X(0), yb); g.stroke();
    text(g, el, 'R', X(0) - 12, cy + 4, C.ink, { a: 'right', b: 1, bg: C.zone });
    /* induced current round the loop (counterclockwise on the page when v > 0) and its own field inside the loop */
    if (Math.abs(I) > 1e-9){ const s = v > 0 ? 1 : -1, xm = (X(0) + X(x)) / 2; g.fillStyle = C.warn; g.strokeStyle = C.warn; g.globalAlpha = .8; g.lineWidth = 1.5 + 2.5 * clamp(Math.log10(1 + Math.abs(I)) / 1.3, 0, 1);
      g.beginPath(); g.moveTo(X(0) + 4, yt + 4); g.lineTo(X(x) - 4, yt + 4); g.lineTo(X(x) - 4, yb - 4); g.lineTo(X(0) + 4, yb - 4); g.stroke(); g.globalAlpha = 1;
      head(g, xm - s * 6, yt + 4, s > 0 ? Math.PI : 0, 9); head(g, xm + s * 6, yb - 4, s > 0 ? 0 : Math.PI, 9); head(g, X(x) - 4, cy - s * 6, s > 0 ? -Math.PI / 2 : Math.PI / 2, 9);
      text(g, el, 'I', X(x) - 12, cy + 4, C.warn, { a: 'right', b: 1, bg: C.zone });
      if (X(x) - X(0) > 70 && yb - yt > 40){ const bx = xm, by = cy; g.fillStyle = C.zone; g.beginPath(); g.arc(bx, by, 9, 0, TAU); g.fill(); g.strokeStyle = C.warn; g.lineWidth = 1.8; g.stroke(); if (s > 0) dot(g, bx, by, 3, C.warn); else { line(g, bx - 5, by - 5, bx + 5, by + 5); line(g, bx - 5, by + 5, bx + 5, by - 5); } text(g, el, 'induced B', bx, by + 22, C.warn, { a: 'center', s: 10, b: 1, bg: C.zone }); } }
    /* the rod, its velocity, the magnetic drag and the push that keeps v constant */
    g.strokeStyle = C.acc; g.lineWidth = 5; line(g, X(x), yt - 8, X(x), yb + 8);
    const lab = (str, x0, y0, col, right) => { g.font = '700 11px ' + font(el); const tw = g.measureText(str).width, x1 = right ? x0 - tw : x0, xl = clamp(x1, 4, w - 4 - tw); text(g, el, str, xl, Math.abs(xl - x1) > 1 ? y0 + 15 : y0, col, { b: 1, s: 11, bg: C.zone }); };
    if (Math.abs(v) > 1e-9){ const s = Math.sign(v); arrow(g, X(x), yt - 18, X(x) + s * 34, yt - 18, C.acc, 2.4); text(g, el, 'v', X(x) + s * 43, yt - 18, C.acc, { a: 'center', bl: 'middle', b: 1, bg: C.zone });
      arrow(g, X(x), yb + 18, X(x) - s * 34, yb + 18, C.warn, 2.4); lab('F = ILB', X(x) - s * 40, yb + 22, C.warn, s > 0);
      g.setLineDash([4, 3]); arrow(g, X(x), yb + 18, X(x) + s * 34, yb + 18, C.grn, 2); g.setLineDash([]); lab('push', X(x) + s * 40, yb + 22, C.grn, s < 0); }
    text(g, el, 'L', X(x) + 9, cy + 4, C.acc, { b: 1, bg: C.zone });
    /* flux against time over one sweep */
    const Ts = Math.abs(v) > 1e-9 ? (X1 - X0) / Math.abs(v) : 1, xs = v >= 0 ? X0 : X1, tNow = Math.abs(v) > 1e-9 ? (x - xs) / v : 0, ph = t => B * L * (xs + v * t);
    const P = frame(g, el, C, w, h, [0, Ts], [0, B * L * X1 * 1.12], { y: th + 4, h: h - th - 4, xt: 't (s)', yl: 'Φ (Wb)' });
    clip(g, P, () => { curve(g, P, ph, 0, Ts, C.co, 1.2, [5, 4], 20); curve(g, P, ph, 0, tNow, C.co, 2.6, null, 40); dot(g, P.X(tNow), P.Y(ph(tNow)), 5, C.co); });
    text(g, el, `slope = dΦ/dt = ${neg(sig(emf))} V`, P.R, P.T - 8, C.co, { a: 'right', b: 1, s: 11 });
    res.innerHTML = Math.abs(v) < 1e-9 ? `The rod is not moving: Φ = BLx = ${sig(Phi)} Wb stays constant, so there is no emf, no current and no force.` :
      `Flux through the loop Φ = BLx = <b>${sig(Phi)} Wb</b> (x = ${x.toFixed(2)} m), ${v > 0 ? 'growing' : 'shrinking'} at dΦ/dt = BLv. So |ℰ| = BLv = <b>${sig(Math.abs(emf))} V</b> and I = ℰ/R = <b>${sig(Math.abs(I))} A</b>, ` +
      (v > 0 ? '<b>counterclockwise</b> (up through the rod): its own field inside the loop points out of the page, against the growing inward flux (Lenz).' : '<b>clockwise</b> (down through the rod): its own field inside the loop points into the page, making up for the inward flux that is being lost (Lenz).') +
      ` The field pushes on the current in the rod with F = ILB = B²L²v/R = <b>${sig(F)} N</b>, pointing ${v > 0 ? 'left' : 'right'}, against the motion. To keep v constant you push with the same force, supplying Fv = <b>${sig(Pm)} W</b>; the resistor dissipates I²R = <b>${sig(Pe)} W</b>. The same, as energy conservation demands.`;
  };
  playBtn(cc.querySelector('[data-a=p]'), A, draw);
  live(el, draw); A.kick();
};

/* ---------- 19. thin-film interference: reflected spectrum and colour ---------- */
/* CIE 1931 2° colour matching functions, multi-lobe Gaussian fit (Wyman, Sloan and Shirley 2013) */
const cmf = l => { const G2 = (m, s1, s2) => { const t = (l - m) / (l < m ? s1 : s2); return Math.exp(-.5 * t * t); };
  return [1.056 * G2(599.8, 37.9, 31) + .362 * G2(442, 16, 26.7) - .065 * G2(501.1, 20.4, 26.2), .821 * G2(568.8, 46.9, 40.5) + .286 * G2(530.9, 16.3, 31.1), 1.217 * G2(437, 11.8, 36) + .681 * G2(459, 26, 13.8)]; };
const xyz2rgb = ([X, Y, Z]) => [3.2406 * X - 1.5372 * Y - .4986 * Z, -.9689 * X + 1.8758 * Y + .0415 * Z, .0557 * X - .204 * Y + 1.057 * Z];
const gam = v => { v = clamp(v, 0, 1); return Math.round(255 * (v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055)); };
const LAMS = []; for (let l = 380; l <= 750; l += 5) LAMS.push(l);
/* white = a perfect reflector under equal-energy light; dividing by it white-balances each channel */
const WHITE = xyz2rgb(LAMS.reduce((s, l) => { const q = cmf(l); return [s[0] + q[0], s[1] + q[1], s[2] + q[2]]; }, [0, 0, 0]));
const YW = LAMS.reduce((s, l) => s + cmf(l)[1], 0);
const rgbStr = rgb => { const m = Math.min(...rgb), a = m < 0 ? rgb.map(v => v - m) : rgb; return `rgb(${a.map(gam).join(',')})`; };
const SPEC = {}; for (let l = 380; l <= 750; l++){ const q = xyz2rgb(cmf(l)).map((v, i) => v / WHITE[i]), m = Math.min(...q), a = q.map(v => v - Math.min(m, 0)), mx = Math.max(...a), fade = clamp((l - 380) / 40, .25, 1) * clamp((750 - l) / 50, .25, 1); SPEC[l] = rgbStr(a.map(v => v / mx * fade)); }
const filmR = (n1, n2, n3, t, l) => { const r1 = (n1 - n2) / (n1 + n2), a2 = (1 - r1 * r1) * (n2 - n3) / (n2 + n3); return r1 * r1 + a2 * a2 + 2 * r1 * a2 * Math.cos(4 * Math.PI * n2 * t / l); };
const SUB = [{ n: 'Air below (n = 1.00)', v: 1, k: 'air' }, { n: 'Water below (n = 1.33)', v: 1.33, k: 'water' }, { n: 'Glass below (n = 1.50)', v: 1.5, k: 'glass' }];
R.thinfilm = (el, o) => {
  title(el, o.title || 'Thin-film interference: which colours reflect');
  const { c, ctx, fit } = canvas(el, w => w >= 560 ? 290 : 330); c.style.touchAction = 'pan-y';
  const cc = ctl(el, sel(SUB, Math.max(0, SUB.findIndex(s => s.k === o.below))) + rg('t', 'thickness t', 0, 1500, 5, clamp(o.t ?? 300, 0, 1500)) + rg('n', 'film index n', 1.2, 2.4, .01, clamp(o.n || 1.33, 1.2, 2.4)));
  const bs = cc.querySelector('select');
  const S = wire(cc, { t: v => v + ' nm', n: v => v.toFixed(2) }, () => draw());
  note(el, 'White light comes from air at normal incidence. The curve is the fraction reflected at each vacuum wavelength, from the two waves reflected at the top and bottom surfaces (multiple reflections ignored, which is fine when each surface reflects only a few percent), with the colour of each wavelength filled in under it. Dashed lines mark the constructive wavelengths. The swatch is roughly the colour you would see, brightened so that the strongest reflection these indices can give is full brightness.');
  const res = out(el);
  const draw = () => {
    const [w, h] = fit(), C = colors(el), g = ctx, n1 = 1, n2 = S.v('n'), n3 = SUB[+bs.value].v, t = S.v('t'), Rf = l => filmR(n1, n2, n3, t, l);
    const r1 = (n1 - n2) / (n1 + n2), a2 = (1 - r1 * r1) * (n2 - n3) / (n2 + n3), Rpk = (Math.abs(r1) + Math.abs(a2)) ** 2;
    const sTop = n2 > n1, noBot = Math.abs(n3 - n2) < 1e-9, sBot = !noBot && n3 > n2, nsh = (sTop ? 1 : 0) + (sBot ? 1 : 0), half = nsh === 1, p = 2 * n2 * t;
    /* constructive and destructive wavelengths in the visible: 2nt = (m + f)λ with f = ½ for one shift, 0 otherwise */
    const list = f => { const a = []; if (noBot || p <= 0) return a; for (let m = 0; m < 200; m++){ if (m + f === 0) continue; const l = p / (m + f); if (l < 380) break; if (l <= 750) a.push([l, m]); } return a; };
    const con = list(half ? .5 : 0), des = list(half ? 0 : .5);
    /* the swatch */
    const XYZ = LAMS.reduce((s, l) => { const q = cmf(l), r = Rf(l); return [s[0] + r * q[0], s[1] + r * q[1], s[2] + r * q[2]]; }, [0, 0, 0]);
    const rgb = xyz2rgb(XYZ).map((v, i) => v / WHITE[i] / Rpk), Yp = XYZ[1] / YW * 100;
    g.fillStyle = rgbStr(rgb); g.fillRect(46, 6, 70, 28); g.strokeStyle = C.mute; g.lineWidth = 1; g.strokeRect(46, 6, 70, 28);
    text(g, el, 'reflected colour (approx.)', 124, 17, C.ink, { s: 11, b: 1 });
    text(g, el, noBot ? 'no reflection from the bottom: no interference' : `${nsh} shift${nsh === 1 ? '' : 's'}: bright at 2nt = ${half ? '(m + ½)λ' : 'mλ'}`, 124, 31, C.mute, { s: 11 });
    const ym = Math.max(Rpk * 100 * 1.15, .5);
    /* the plot spans the whole visible range, 380 to 750 nm; R in % is on the tick labels, the constructive wavelengths in a row above */
    const P = frame(g, el, C, w, h, [380, 750], [0, ym], { y: 40, h: h - 40, t: 20, xs: 50, xt: 'λ (nm)', yf: v => num(v) + '%' });
    if (P.X(400) - P.L > 30) text(g, el, '380', P.L, P.B + 14, C.mute, { s: 11, a: 'center' });
    for (let px = Math.floor(P.L); px < P.R; px += 2){ const l = Math.round(clamp(P.ix(px + 1), 380, 750)), y = P.Y(Rf(l) * 100); g.fillStyle = SPEC[l]; g.globalAlpha = .8; g.fillRect(px, y, 2, P.B - y); }
    g.globalAlpha = 1;
    clip(g, P, () => { curve(g, P, l => Rf(l) * 100, 380, 750, C.ink, 2, null, 500);
      g.strokeStyle = C.ink; g.setLineDash([4, 3]); g.lineWidth = 1.2; g.globalAlpha = .7; con.forEach(([l]) => line(g, P.X(l), P.T, P.X(l), P.B)); g.setLineDash([]); g.globalAlpha = 1; });
    if (con.length <= 5){ let last = -1e9; con.slice().sort((a, b) => a[0] - b[0]).forEach(([l]) => { const x = P.X(l); if (x - last < 26) return; last = x; text(g, el, `${Math.round(l)}`, x, P.T - 5, C.ink, { a: 'center', s: 10, b: 1 }); }); }
    const fmt = a => a.length ? a.map(([l, m]) => `${Math.round(l)} nm (m = ${m})`).join(', ') : 'none';
    const sh = (a, b, on) => `${a.toFixed(2)} → ${b.toFixed(2)}: ${on ? 'half-cycle shift' : 'no shift'}`;
    res.innerHTML = `Indices from the top: air 1.00, film ${n2.toFixed(2)}, ${SUB[+bs.value].k} ${n3.toFixed(2)}. Top surface ${sh(n1, n2, sTop)}. Bottom surface ${noBot ? `${n2.toFixed(2)} → ${n3.toFixed(2)}: same index, so no reflection there and nothing to interfere with` : sh(n2, n3, sBot)}. ` +
      (noBot ? '' : `${half ? 'One shift in total' : nsh ? 'Two shifts, which cancel' : 'No shifts'}, so reflection is strong when 2nt = ${half ? '(m + ½)λ' : 'mλ'} and weak when 2nt = ${half ? 'mλ' : '(m + ½)λ'}. Here 2nt = <b>${sig(p)} nm</b>. Constructive between 380 and 750 nm (the plotted range): <b>${fmt(con)}</b>. Destructive in that range: ${fmt(des)}. `) +
      (!noBot && half && p < 60 ? 'The film is much thinner than any wavelength, so with one shift the two reflections cancel everywhere: the film looks black. ' : '') +
      (con.length > 4 ? 'With this many maxima the colours overlap and wash out towards white, which is why thick films show no colour. ' : '') +
      `Reflectance ranges up to ${sig(Rpk * 100)}% with these indices; weighted by the eye's sensitivity the film reflects about ${sig(Yp)}% of white light.`;
  };
  bs.addEventListener('input', draw);
  live(el, draw);
};

/* ---------- exam timer (Exam practice) ---------- */
R.timer = (el, o) => {
  const key = 'phys2.timer.' + (o.k || 'x'), mins = o.min || 150;
  title(el, o.title || 'Exam timer');
  const box = document.createElement('div'); box.className = 'timerBox'; box.innerHTML = `<div class="timerClock" aria-live="polite">${mins}:00</div><div class="wc"><button type="button" class="wbtn" data-a="go">Start</button><button type="button" class="wbtn" data-a="pause">Pause</button><button type="button" class="wbtn" data-a="reset">Reset</button></div>`; el.appendChild(box);
  const res = out(el), clock = box.querySelector('.timerClock');
  let st = { left: mins * 60, end: 0 }; try { Object.assign(st, JSON.parse(localStorage.getItem(key) || '{}')); } catch(e){}
  const save = () => { try { localStorage.setItem(key, JSON.stringify(st)); } catch(e){} };
  let tid = null;
  const left = () => st.end ? Math.max(0, Math.round((st.end - Date.now()) / 1000)) : st.left;
  const show = () => { const L = left(), m = Math.floor(L / 60), s = L % 60; clock.textContent = `${m}:${String(s).padStart(2, '0')}`; if (st.end && !L){ clearInterval(tid); tid = null; st = { left: 0, end: 0 }; save(); res.textContent = 'Time is up. Pens down, then mark it against the worked solutions.'; } };
  const run = () => { clearInterval(tid); tid = setInterval(() => { if (!document.body.contains(el)){ clearInterval(tid); return; } show(); }, 250); };
  box.querySelector('[data-a=go]').onclick = () => { if (st.end || !st.left) return; st.end = Date.now() + st.left * 1000; save(); run(); res.textContent = 'Running. The timer keeps going if you switch to a question, so open the questions with Continue.'; };
  box.querySelector('[data-a=pause]').onclick = () => { if (!st.end) return; st.left = left(); st.end = 0; save(); clearInterval(tid); tid = null; show(); res.textContent = 'Paused.'; };
  box.querySelector('[data-a=reset]').onclick = () => { st = { left: mins * 60, end: 0 }; save(); clearInterval(tid); tid = null; show(); res.textContent = o.note || 'Do the whole paper in one sitting on paper or the whiteboard, then mark it.'; };
  res.textContent = st.end ? 'Running.' : (o.note || 'Do the whole paper in one sitting on paper or the whiteboard, then mark it.');
  show(); if (st.end) run();
};

/* a small clock that stays on screen while a mock-exam timer runs, so the time left shows on every question */
(function(){
  const names = { 'mid-a':'Midterm A', 'mid-b':'Midterm B', 'mid-c':'Midterm C', 'fin-a':'Final A', 'fin-b':'Final B', 'fin-c':'Final C' };
  let pill = null;
  function tick(){
    let best = null;
    try { for (let i = 0; i < localStorage.length; i++){ const k = localStorage.key(i); if (!k || k.indexOf('phys2.timer.') !== 0) continue;
      const st = JSON.parse(localStorage.getItem(k) || '{}'); if (st.end && st.end > Date.now() && (!best || st.end < best.end)) best = { end: st.end, k: k.slice(12) }; } } catch(e){}
    const onPage = document.querySelector('.timerBox');
    if (!best || (onPage && onPage.getBoundingClientRect().bottom > 0 && onPage.getBoundingClientRect().top < innerHeight)){ if (pill) pill.hidden = true; return; }
    if (!pill){ pill = document.createElement('div'); pill.className = 'timerPill'; pill.setAttribute('role', 'timer'); document.body.appendChild(pill); }
    const L = Math.max(0, Math.round((best.end - Date.now()) / 1000)), h = Math.floor(L / 3600), m = Math.floor(L % 3600 / 60), sec = L % 60;
    pill.textContent = `${names[best.k] || 'Mock exam'} · ${h ? h + ':' + String(m).padStart(2, '0') : m}:${String(sec).padStart(2, '0')} left`;
    pill.hidden = false;
  }
  setInterval(tick, 1000);
})();

/* the canvases read colours from CSS, so redraw them when dark mode is switched */
function themeWatch(el, f){ const mo = new MutationObserver(() => { if (!document.body.contains(el)){ mo.disconnect(); return; } f(); }); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); }

window.EMW = {
  mount(root){
    root.querySelectorAll('.w[data-w]:not([data-on])').forEach(el => {
      const f = R[el.dataset.w]; if (!f) return; el.dataset.on = 1;
      let o = {}; try { o = el.dataset.o ? JSON.parse(el.dataset.o) : {}; } catch(e){}
      try { f(el, o); } catch(e){ console.warn('widget', el.dataset.w, e); }
    });
  }
};
})();
