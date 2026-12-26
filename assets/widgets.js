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
function note(el, t){ const d = document.createElement('div'); d.className = 'wn'; d.textContent = t; el.appendChild(d); return d; }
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
const text = (g, el, s, x, y, col, o = {}) => { g.fillStyle = col; g.font = (o.b ? '700 ' : '') + (o.s || 12) + 'px ' + font(el); g.textAlign = o.a || 'left'; g.textBaseline = o.bl || 'alphabetic'; g.fillText(s, x, y); g.textAlign = 'left'; g.textBaseline = 'alphabetic'; };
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
const rg = (k, lab, min, max, step, v) => `<label>${lab} <input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${lab.replace(/<[^>]+>/g, '')}"> <output data-k="${k}"></output></label>`;
function wire(cc, fmt, f){
  const I = {}, sh = k => { const o2 = cc.querySelector(`output[data-k="${k}"]`); if (o2) o2.textContent = fmt[k] ? fmt[k](+I[k].value) : I[k].value; };
  cc.querySelectorAll('input[type=range][data-k]').forEach(i => { const k = i.dataset.k; I[k] = i; sh(k); i.addEventListener('input', () => { sh(k); f(k); }); });
  return { I, v: k => +I[k].value, set(k, x){ I[k].value = x; sh(k); }, lab: k => I[k].closest('label') };
}
/* plot frame with a light grid; returns the maps X, Y, the inverse ix and the plot edges */
function frame(g, el, C, w, h, xr, yr, o = {}){
  const L = o.l ?? 46, Rm = o.r ?? 12, y0 = o.y || 0, ph = o.h || h, T = y0 + (o.t ?? 10), B = y0 + ph - (o.b ?? 24);
  const X = x => L + (x - xr[0]) / (xr[1] - xr[0]) * (w - Rm - L), Y = y => B - (y - yr[0]) / (yr[1] - yr[0]) * (B - T);
  const grid = (lo, hi, st, f) => { if (!(st > 0)) return; for (let k = Math.ceil(lo / st - 1e-9); k * st <= hi + 1e-9; k++) f(k * st); };
  g.font = '11px ' + font(el); g.lineWidth = 1; g.setLineDash([]); g.globalAlpha = 1;
  g.textAlign = 'right'; grid(yr[0], yr[1], o.ys || nice(yr[1] - yr[0], o.yn || 4), v => { const py = Y(v); g.strokeStyle = C.line; line(g, L, py, w - Rm, py); g.fillStyle = C.mute; g.fillText((o.yf || num)(v), L - 5, py + 4); });
  g.textAlign = 'center'; grid(xr[0], xr[1], o.xs || nice(xr[1] - xr[0], o.xn || 6), v => { const px = X(v); g.strokeStyle = C.line; line(g, px, T, px, B); if (!o.nox){ g.fillStyle = C.mute; g.fillText((o.xf || num)(v), px, B + 14); } });
  g.strokeStyle = C.mute; line(g, L, T, L, B); const zy = yr[0] <= 0 && yr[1] >= 0 ? Y(0) : B; line(g, L, zy, w - Rm, zy);
  g.textAlign = 'left'; g.fillStyle = C.ink; g.font = '600 12px ' + font(el);
  if (o.yl) g.fillText(o.yl, L + 6, T + 12);
  if (o.xt){ g.textAlign = 'right'; g.fillText(o.xt, w - Rm - 2, (o.nox ? B : zy) - 6); g.textAlign = 'left'; }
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
  const S = wire(cc, { R: v => v + ' kΩ', Rl: v => v + ' Ω', C: v => v + ' μF', L: v => v + ' mH', E: v => v + ' V' }, () => draw());
  note(el, 'Drag or hover across the plot to read the values at any moment. Time is measured in units of τ, so the curves keep their shape: the sliders change τ itself and the scale. After one τ a growing curve is 63% of the way there; a decaying one is down to 37%.');
  const res = out(el); let tc = 1, P1 = null;
  const setup = () => { kind = ks.value; const rc = kind === 'rc'; show(S.lab('R'), rc); show(S.lab('C'), rc); show(S.lab('Rl'), !rc); show(S.lab('L'), !rc);
    ms.options[0].text = rc ? 'Charging (switch to ℰ)' : 'Current growing (switch closed)'; ms.options[1].text = rc ? 'Discharging (ℰ removed)' : 'Current decaying (ℰ shorted out)'; if (!o.title) tt.textContent = TT[kind]; };
  const tf = s => s >= 1 ? sig(s) + ' s' : s >= 1e-3 ? sig(s * 1e3) + ' ms' : sig(s * 1e6) + ' μs';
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
    text(g, el, 'τ = ' + tf(tau), P1.X(1) + 5, P1.T + 26, C.mute, { s: 11 });
    clip(g, P1, () => curve(g, P1, topF, 0, 5, cT, 2.6)); clip(g, P2, () => curve(g, P2, botF, 0, 5, cB, 2.6));
    /* the cursor */
    const x = P1.X(tc); g.strokeStyle = C.ink; g.globalAlpha = .45; g.lineWidth = 1; line(g, x, P1.T, x, P2.B); g.globalAlpha = 1;
    dot(g, x, P1.Y(topF(tc)), 5, cT); dot(g, x, P2.Y(botF(tc)), 5, cB);
    const t = tc * tau, a = topF(tc), b = botF(tc);
    res.innerHTML = `τ = ${rc ? 'RC' : 'L/R'} = <b>${tf(tau)}</b>. At t = <b>${tf(t)}</b> (${tc.toFixed(2)} τ): ` + (rc
      ? `V<sub>C</sub> = <b>${sig(a)} V</b>, q = CV<sub>C</sub> = ${sig(Cv * a * 1e6)} μC, i = <b>${sig(b)} ${iu}</b>, energy in C = ½CV<sub>C</sub>² = ${sig(.5 * Cv * a * a * 1e3)} mJ.`
      : `i = <b>${sig(a)} ${iu}</b>, v<sub>L</sub> = L di/dt = <b>${sig(b)} V</b>, energy in L = ½Li² = ${sig(.5 * Lv * (a / is) ** 2 * 1e3)} mJ.`)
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
  note(el, 'The capacitor starts charged to 10 V with no current. Top: the charge q(t). Bottom: where the energy is, electric in C (blue) and magnetic in L (orange). Drag or hover to read values. In the damped circuit, slide R past R_crit and the oscillation stops.');
  const res = out(el); let tc = .25, P1 = null, span = 1;
  const setup = () => { const d = ks.value === 'damped'; show(S.lab('R'), d); show(cb, d); if (!o.title) tt.textContent = TT[ks.value]; };
  const draw = () => {
    const [w, h] = fit(), C = colors(el), g = ctx, d = ks.value === 'damped', Lv = S.v('L') * 1e-3, Cv = S.v('C') * 1e-6, Rv = d ? S.v('R') : 0;
    const M = lrc(Lv, Cv, Rv), T0 = TAU / M.w0, Q0 = Cv * 10; span = 4 * T0 * 1e3; // in ms
    const q = tm => M.q(tm / 1e3), UE = tm => q(tm) ** 2, UB = tm => (M.i(tm / 1e3) / M.w0) ** 2; // fractions of U0 = Q²/2C
    const hh = Math.floor(h * .55);
    P1 = frame(g, el, C, w, h, [0, span], [-1.15, 1.15], { y: 0, h: hh, b: 6, nox: 1, yl: 'q / Q', ys: .5 });
    const P2 = frame(g, el, C, w, h, [0, span], [0, 1.1], { y: hh + 2, h: h - hh - 2, yl: 'energy / U₀', ys: .5, xt: 't (ms)' });
    if (M.reg === 'under' && M.a > 0) clip(g, P1, () => { curve(g, P1, tm => Math.exp(-M.a * tm / 1e3), 0, span, C.mute, 1.2, [5, 4]); curve(g, P1, tm => -Math.exp(-M.a * tm / 1e3), 0, span, C.mute, 1.2, [5, 4]); });
    clip(g, P1, () => curve(g, P1, q, 0, span, C.co, 2.6, null, 600));
    /* stacked energy: U_E at the bottom, U_B on top of it */
    const N = 400, band = (lo, hi, col) => { g.fillStyle = col; g.globalAlpha = .35; g.beginPath(); for (let k = 0; k <= N; k++){ const tm = span * k / N; g.lineTo(P2.X(tm), P2.Y(hi(tm))); } for (let k = N; k >= 0; k--){ const tm = span * k / N; g.lineTo(P2.X(tm), P2.Y(lo(tm))); } g.closePath(); g.fill(); g.globalAlpha = 1; };
    band(() => 0, UE, C.co); band(UE, tm => UE(tm) + UB(tm), C.acc);
    curve(g, P2, UE, 0, span, C.co, 1.6, null, 600); curve(g, P2, tm => UE(tm) + UB(tm), 0, span, C.ink, 1.4, d ? null : [4, 3], 600);
    text(g, el, 'U_E', P2.R - 40, P2.B - 24, C.co, { b: 1, s: 11 }); text(g, el, 'U_B', P2.R - 40, P2.T + 24, C.acc, { b: 1, s: 11 });
    const tm = tc * span, x = P1.X(tm); g.strokeStyle = C.ink; g.globalAlpha = .45; g.lineWidth = 1; line(g, x, P1.T, x, P2.B); g.globalAlpha = 1;
    dot(g, x, P1.Y(q(tm)), 5, C.co);
    const Rc = 2 * Math.sqrt(Lv / Cv), crit = d && Math.abs(Rv - Rc) / Rc < .02, reg = !d ? 'No resistance, so it oscillates forever' : crit ? '<b>critically damped</b> (R ≈ R<sub>crit</sub>): back to zero as fast as possible, with no overshoot' : M.reg === 'under' ? '<b>underdamped</b> (R &lt; R<sub>crit</sub>): it oscillates while the amplitude dies away' : '<b>overdamped</b> (R &gt; R<sub>crit</sub>): it creeps back to zero without oscillating';
    const Ttxt = crit ? 'no oscillation, so no period' : M.reg === 'under' ? (d && Rv > 0 ? `ω′ = √(1/LC − R²/4L²) = <b>${sig(M.wd)} rad/s</b>, period T′ = 2π/ω′ = <b>${sig(TAU / M.wd * 1e3)} ms</b>` : `period T = 2π√(LC) = <b>${sig(T0 * 1e3)} ms</b>, f = ${sig(1 / T0)} Hz`) : 'no period';
    res.innerHTML = `ω₀ = 1/√(LC) = <b>${sig(M.w0)} rad/s</b>; ${Ttxt}. ` + (d ? `α = R/2L = ${sig(M.a)} s⁻¹, R<sub>crit</sub> = 2√(L/C) = <b>${sig(Rc)} Ω</b>: ${reg}. ` : reg + '. ') +
      `At t = ${sig(tm)} ms: q = ${sig(q(tm) * Q0 * 1e6)} μC (Q = ${sig(Q0 * 1e6)} μC), i = ${sig(M.i(tm / 1e3) * Q0 * 1e3)} mA, U<sub>E</sub> = ${(UE(tm) * 100).toFixed(0)}% and U<sub>B</sub> = ${(UB(tm) * 100).toFixed(0)}% of the starting energy U₀ = Q²/2C = ${sig(Q0 * Q0 / 2 / Cv * 1e3)} mJ.`;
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
    text(g, el, 'ω₀', P.X(w0) + 5, P.T + 26, C.warn, { b: 1 });
    if (P.X(w2) - P.X(w1) > 40) text(g, el, 'Δω', (P.X(w1) + P.X(w2)) / 2, P.Y(Im / Math.SQRT2) - 7, C.acc, { a: 'center', b: 1, s: 11 });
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
  note(el, 'Source amplitude V = 10 V. The current i is the reference. The actual value of each voltage is the projection of its phasor on the horizontal axis, which is what the traces show. V_L leads i by 90°, V_C lags it by 90°, and V is their vector sum. The rotation is slowed right down.');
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
    const vec = (amp, a, col, lw, lab) => { const t = P(amp, a); if (amp * k > 3) arrow(g, cx, cy, t[0], t[1], col, lw); text(g, el, lab, t[0] + 9 * Math.cos(a), t[1] - 9 * Math.sin(a) + 4, col, { b: 1, a: Math.cos(a) < -.3 ? 'right' : Math.cos(a) > .3 ? 'left' : 'center' }); return t; };
    /* tip-to-tail: from the tip of V_R, the phasor V_L − V_C reaches the tip of V */
    const tR = P(VR, th), tS = P(V, th + ph); g.globalAlpha = .5; g.setLineDash([4, 3]); g.strokeStyle = C.ink; g.lineWidth = 1.2; line(g, tR[0], tR[1], tS[0], tS[1]); g.setLineDash([]); g.globalAlpha = 1;
    vec(VL, th + Math.PI / 2, C.acc, 2.4, 'V_L'); vec(VC, th - Math.PI / 2, C.co, 2.4, 'V_C'); vec(VR, th, C.grn, 2.4, 'V_R');
    const tV = vec(V, th + ph, C.warn, 3.2, 'V');
    g.strokeStyle = C.warn; g.globalAlpha = .6; g.setLineDash([3, 3]); g.lineWidth = 1; line(g, tV[0], tV[1], tV[0], cy); g.setLineDash([]); g.globalAlpha = 1; dot(g, tV[0], cy, 4, C.warn);
    const ti = P(mx * .45, th); arrow(g, cx, cy, ti[0], ti[1], C.ink, 1.5); text(g, el, 'i', ti[0] + 6 * Math.cos(th + .6), ti[1] - 6 * Math.sin(th + .6) + 4, C.ink, { b: 1 });
    /* traces against ωt over two cycles; the cursor marks the present phase */
    const T = wide ? frame(g, el, C, w, h, [0, 2 * TAU], [-mx * 1.1, mx * 1.1], { l: SZ + 40, xs: Math.PI, xf: piLab, xt: 'ωt', yl: 'v (V)' })
      : frame(g, el, C, w, h, [0, 2 * TAU], [-mx * 1.1, mx * 1.1], { y: SZ, h: h - SZ, xs: Math.PI, xf: piLab, xt: 'ωt', yl: 'v (V)' });
    clip(g, T, () => { curve(g, T, x => VR * Math.cos(x), 0, 2 * TAU, C.grn, 1.6); curve(g, T, x => VL * Math.cos(x + Math.PI / 2), 0, 2 * TAU, C.acc, 1.6); curve(g, T, x => VC * Math.cos(x - Math.PI / 2), 0, 2 * TAU, C.co, 1.6); curve(g, T, x => V * Math.cos(x + ph), 0, 2 * TAU, C.warn, 2.8); });
    const xc = T.X(th); g.strokeStyle = C.ink; g.globalAlpha = .45; g.lineWidth = 1; line(g, xc, T.T, xc, T.B); g.globalAlpha = 1;
    [[VR, 0, C.grn], [VL, Math.PI / 2, C.acc], [VC, -Math.PI / 2, C.co], [V, ph, C.warn]].forEach(([a, d, col]) => dot(g, xc, T.Y(a * Math.cos(th + d)), 4, col));
    const pd = ph / DEG, rel = Math.abs(pd) < .5 ? 'V and i are in phase: this is resonance, X<sub>L</sub> = X<sub>C</sub>' : pd > 0 ? `V <b>leads</b> i by ${pd.toFixed(1)}° (X<sub>L</sub> &gt; X<sub>C</sub>, inductive)` : `V <b>lags</b> i by ${(-pd).toFixed(1)}° (X<sub>C</sub> &gt; X<sub>L</sub>, capacitive)`;
    res.innerHTML = `X<sub>L</sub> = ωL = <b>${sig(XL)} Ω</b>, X<sub>C</sub> = 1/ωC = <b>${sig(XC)} Ω</b>, Z = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²) = <b>${sig(Z)} Ω</b>, φ = arctan((X<sub>L</sub> − X<sub>C</sub>)/R) = <b>${neg(pd.toFixed(1))}°</b>: ${rel}. I = V/Z = ${sig(I * 1e3)} mA; amplitudes V<sub>R</sub> = ${sig(VR)} V, V<sub>L</sub> = ${sig(VL)} V, V<sub>C</sub> = ${sig(VC)} V. Resonance at f₀ = ${sig(1 / (TAU * Math.sqrt(Lv * Cv)))} Hz.`;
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
    const cx = rp <= h / 2 - 18 ? w / 2 : Math.max(40, w * .2), cy = q > 0 ? Math.min(h / 2, h - 18 - rp) : Math.max(h / 2, 18 + rp), a0 = q > 0 ? -Math.PI / 2 : Math.PI / 2;
    let aN = a0 + q * ang; const X0 = cx + rp * Math.cos(aN), Y0 = cy - rp * Math.sin(aN);
    if (X0 < -40 || X0 > w + 40 || Y0 < -40 || Y0 > h + 40){ ang = 0; swept = 0; aN = a0; } // off screen: send in a new particle
    g.strokeStyle = C.mute; g.globalAlpha = .4; g.lineWidth = 1.2;
    for (let x = 16; x < w; x += 30) for (let y = 16; y < h; y += 30){ line(g, x - 3.5, y - 3.5, x + 3.5, y + 3.5); line(g, x - 3.5, y + 3.5, x + 3.5, y - 3.5); }
    g.globalAlpha = 1; text(g, el, 'B into the page', 8, 14, C.mute, { s: 11, b: 1 });
    /* the orbit: faint full circle, solid path so far */
    g.strokeStyle = C.co; g.globalAlpha = .3; g.setLineDash([5, 5]); g.lineWidth = 1.2; g.beginPath(); g.arc(cx, cy, rp, 0, TAU); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
    g.strokeStyle = C.co; g.lineWidth = 2.4; g.beginPath(); if (swept >= TAU) g.arc(cx, cy, rp, 0, TAU); else if (swept > 0) g.arc(cx, cy, rp, -a0, -(a0 + q * swept), q > 0); g.stroke();
    const X = cx + rp * Math.cos(aN), Y = cy - rp * Math.sin(aN), tv = [-q * Math.sin(aN), -q * Math.cos(aN)], fc = [-Math.cos(aN), Math.sin(aN)];
    arrow(g, X, Y, X + tv[0] * 42, Y + tv[1] * 42, C.acc, 2.6); text(g, el, 'v', X + tv[0] * 52, Y + tv[1] * 52 + 4, C.acc, { b: 1, a: 'center' });
    arrow(g, X, Y, X + fc[0] * 34, Y + fc[1] * 34, C.warn, 2.6); text(g, el, 'F', X + fc[0] * 45, Y + fc[1] * 45 + 4, C.warn, { b: 1, a: 'center' });
    dot(g, X, Y, 7, q > 0 ? C.warn : C.co); text(g, el, q > 0 ? '+' : '−', X, Y + 1, '#fff', { a: 'center', bl: 'middle', b: 1, s: 12 });
    g.strokeStyle = C.ink; g.lineWidth = 2; line(g, 12, h - 12, 12 + 5 * pc, h - 12); line(g, 12, h - 16, 12, h - 8); line(g, 12 + 5 * pc, h - 16, 12 + 5 * pc, h - 8); text(g, el, '5 cm', 12 + 2.5 * pc, h - 18, C.ink, { a: 'center', s: 11 });
    const KE = .5 * m * v * v / e / 1e3;
    res.innerHTML = `r = mv/|q|B = <b>${r >= 1 ? sig(r) + ' m' : sig(r * 100) + ' cm'}</b>, period T = 2πm/|q|B = <b>${sig(T * 1e9)} ns</b> (f = ${sig(1 / T / 1e6)} MHz, ω = |q|B/m = ${sci(TAU / T)} rad/s). |F| = |q|vB = ${sci(e * v * B)} N; kinetic energy ½mv² = ${sig(KE)} keV. ${q > 0 ? 'A positive charge goes round counterclockwise' : 'A negative charge goes round clockwise'}${2 * rp > h ? '; this circle is bigger than the window, so you only see an arc' : ''}.`;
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
    const [w, h] = fit(), C = colors(el), g = ctx, lam = S.v('lam'), x0 = 64, x1 = w - 24, cy = h * .48, Ay = h * .3, Az = h * .3, zv = [-.62, .42];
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
    text(g, el, 'y (E)', x0 + 6, cy - Ay - 10, C.warn, { b: 1 }); text(g, el, 'z (B)', Math.max(zt[0], 24), zt[1] + 16, C.co, { b: 1, a: 'center' }); text(g, el, 'x', x1 + 2, cy - 10, C.ink, { b: 1 });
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
  note(el, 'Light comes from the top medium (n_a) and meets the bottom one (n_b). Angles are measured from the normal. Going into a medium with a larger n bends the ray toward the normal. Going from a larger n to a smaller n, past the critical angle nothing gets through.');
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
    if (t1 > .05){ arc(-Math.PI / 2, -Math.PI / 2 - t1, 42, C.ink, 'θa'); arc(-Math.PI / 2, -Math.PI / 2 + t1, 34, C.mute, 'θr'); }
    if (!tir && t2 > .05) arc(Math.PI / 2, Math.PI / 2 - t2, 42, C.ink, 'θb');
    if (tir) text(g, el, 'Total internal reflection', cx + 12, cy + 26, C.warn, { b: 1, s: 14 });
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
    const yb = 78, ry = 52, rx = 16, xs = 22, xP = w * .3, xM = w * .52, xA = w * .74, xe = w - 16;
    const seg = [[xs, xP, 1, null, 'I₀'], [xP, mid ? xM : xA, I1, 0, 'I₁']].concat(mid ? [[xM, xA, Im, al, 'I₂']] : [], [[xA, xe, I2, th, mid ? 'I₃' : 'I₂']]);
    const pol = (x, y, b, len, col) => { const dx = Math.sin(b) * .42 * len, dy = -Math.cos(b) * len; g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 2; line(g, x - dx, y - dy, x + dx, y + dy); head(g, x + dx, y + dy, Math.atan2(dy, dx), 7); head(g, x - dx, y - dy, Math.atan2(-dy, -dx), 7); };
    seg.forEach(([a, b, I, ang]) => { g.fillStyle = C.acc; g.globalAlpha = .12 + .7 * I; g.fillRect(a, yb - 8, b - a, 16); g.globalAlpha = 1;
      const m = (a + b) / 2; if (ang === null) [0, 45, 90, 135].forEach(d => pol(m, yb, d * DEG, 24, C.ink)); else if (I > .004) pol(m, yb, ang, 30 * Math.sqrt(I / .5), C.ink); });
    const disc = (x, ang, lab) => { g.fillStyle = C.co; g.globalAlpha = .1; g.beginPath(); g.ellipse(x, yb, rx, ry, 0, 0, TAU); g.fill(); g.globalAlpha = 1; g.strokeStyle = C.ink; g.lineWidth = 1.5; g.beginPath(); g.ellipse(x, yb, rx, ry, 0, 0, TAU); g.stroke();
      g.strokeStyle = C.warn; g.lineWidth = 3; line(g, x - Math.sin(ang) * rx * .95, yb + Math.cos(ang) * ry * .95, x + Math.sin(ang) * rx * .95, yb - Math.cos(ang) * ry * .95); text(g, el, lab, x, yb - ry - 8, C.ink, { a: 'center', b: 1, s: 11 }); };
    disc(xP, 0, 'polarizer 1 · 0°'); if (mid) disc(xM, al, `middle · ${S.v('al')}°`); disc(xA, th, `analyzer · ${S.v('th')}°`);
    text(g, el, 'unpolarized', (xs + xP) / 2, yb + 30, C.mute, { a: 'center', s: 11 });
    /* intensity bars under each stretch of beam */
    const bt = yb + ry + 24, bb = h - 22, bh = bb - bt;
    g.strokeStyle = C.mute; g.lineWidth = 1; line(g, 10, bb, w - 10, bb);
    seg.forEach(([a, b, I, , lab]) => { const m = (a + b) / 2, bw = Math.min(40, (b - a) * .5); g.fillStyle = C.acc; g.fillRect(m - bw / 2, bb - bh * I, bw, bh * I); g.strokeStyle = C.ink; g.globalAlpha = .4; g.lineWidth = 1; g.strokeRect(m - bw / 2, bt, bw, bh); g.globalAlpha = 1;
      text(g, el, lab + ' = ' + (I === 1 ? 'I₀' : I.toFixed(3) + ' I₀'), m, bb + 15, C.ink, { a: 'center', s: 11, b: 1 }); });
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
    (mir ? [[-f, 'F'], [-2 * f, 'C']] : [[-f, 'F₁'], [f, 'F₂']]).forEach(([x, l]) => { if (Math.abs(x) > XR) return; dot(g, X(x), cy, 3.5, C.ink); text(g, el, l, X(x), cy + 17, C.ink, { a: 'center', s: 11, b: 1 }); });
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
    arrow(g, X(-s), cy, X(-s), Y(1), C.ink, 3); text(g, el, 'object', X(-s), cy + 17, C.ink, { a: 'center', s: 11 });
    if (!inf && Math.abs(xImg) < XR * 1.6){ g.setLineDash(virt ? [6, 4] : []); arrow(g, X(xImg), cy, X(xImg), clamp(Y(m), -2000, 2000), C.warn, 3); g.setLineDash([]); text(g, el, virt ? 'virtual image' : 'real image', X(xImg), m > 0 ? cy + 17 : cy - 8, C.warn, { a: 'center', s: 11, b: 1 }); }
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
    P = frame(g, el, C, w, h, [-1, 1], [0, 1.08], { t: 46, xs: .25, ys: .5, xt: 'sin θ', yl: 'I / I₀' });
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
    dot(g, P.X(b), P.Y(G), 6, C.warn); text(g, el, 'γ = ' + G.toFixed(3), P.X(b) - 8, P.Y(G) - 10, C.warn, { a: 'right', b: 1 });
    /* a 1 m rod at rest and the same rod moving past */
    const x0 = P.L + 14, y0 = P.T + 32, L0 = Math.min(150, (P.R - P.L) * .35);
    text(g, el, '1 m rod at rest', x0, y0 - 6, C.mute, { s: 11 }); g.fillStyle = C.ink; g.globalAlpha = .55; g.fillRect(x0, y0, L0, 7); g.globalAlpha = 1;
    text(g, el, 'the same rod moving past you', x0, y0 + 28, C.mute, { s: 11 }); g.fillStyle = C.acc; g.fillRect(x0, y0 + 34, L0 / G, 7);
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
    const ax = (v, l) => { const p = pj(v), q = pj(v.map(x => -x)); g.strokeStyle = C.mute; g.globalAlpha = .6; g.setLineDash([2, 3]); g.lineWidth = 1; line(g, q[0], q[1], p[0], p[1]); g.setLineDash([]); g.globalAlpha = 1; const e = pj(v.map(x => x * 1.2)); text(g, el, l, e[0], e[1] + 4, C.mute, { a: 'center', b: 1, s: 12 }); };
    ax([1, 0, 0], '|+⟩'); ax([0, 1, 0], '|+i⟩'); ax([0, 0, 1], '');
    const e0 = pj([0, 0, 1.13]), e1 = pj([0, 0, -1.13]); text(g, el, '|0⟩', e0[0], e0[1], C.ink, { a: 'center', b: 1, s: 13 }); text(g, el, '|1⟩', e1[0], e1[1] + 10, C.ink, { a: 'center', b: 1, s: 13 });
    const v = [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)], tip = pj(v), foot = pj([v[0], v[1], 0]), o0 = pj([0, 0, 0]);
    g.strokeStyle = C.acc; g.globalAlpha = .6; g.setLineDash([3, 3]); g.lineWidth = 1.2; line(g, tip[0], tip[1], foot[0], foot[1]); line(g, o0[0], o0[1], foot[0], foot[1]); g.setLineDash([]); g.globalAlpha = 1;
    arrow(g, o0[0], o0[1], tip[0], tip[1], C.acc, 3); dot(g, tip[0], tip[1], 5, C.acc); text(g, el, '|ψ⟩', tip[0] + 8, tip[1] - 6, C.acc, { b: 1, s: 13 });
    /* probability bars, with counts from the last 100 measurements beside them */
    const p0 = Math.cos(th / 2) ** 2, p1 = 1 - p0;
    const bx0 = wide ? SZ + 30 : 40, bx1 = w - 16, by0 = wide ? 44 : SZ + 34, by1 = h - 30, bh = by1 - by0, colw = (bx1 - bx0) / 2, bw = Math.min(46, colw * .32);
    g.strokeStyle = C.mute; g.lineWidth = 1; line(g, bx0, by1, bx1, by1);
    [[p0, '|0⟩', C.co, 0], [p1, '|1⟩', C.warn, 1]].forEach(([p, l, col, i]) => { const mx = bx0 + colw * (i + .5);
      g.fillStyle = col; g.fillRect(mx - bw - 3, by1 - bh * p, bw, bh * p); text(g, el, (p * 100).toFixed(1) + '%', mx - bw / 2 - 3, by1 - bh * p - 6, col, { a: 'center', b: 1, s: 12 });
      if (counts){ const n = counts[i]; g.strokeStyle = col; g.lineWidth = 2; g.strokeRect(mx + 3, by1 - bh * n / 100, bw, bh * n / 100); text(g, el, String(n), mx + 3 + bw / 2, by1 - bh * n / 100 - 6, C.ink, { a: 'center', b: 1, s: 12 }); }
      text(g, el, l, mx, by1 + 18, C.ink, { a: 'center', b: 1, s: 13 }); });
    text(g, el, counts ? 'filled: probability · outlined: counts out of 100' : 'probabilities', bx0, by0 - 26, C.mute, { s: 11 });
    const r3 = x => neg((Math.abs(x) < 5e-4 ? 0 : x).toFixed(3)), r2 = x => neg((Math.abs(x) < 5e-3 ? 0 : x).toFixed(2)), [a, b] = amps();
    const cpx = z => Math.abs(z[1]) < 5e-4 ? r3(z[0]) : Math.abs(z[0]) < 5e-4 ? r3(z[1]) + 'i' : `(${r3(z[0])} ${z[1] < 0 ? '−' : '+'} ${Math.abs(z[1]).toFixed(3)}i)`;
    const t1 = cpx(b), sg1 = t1[0] === '−' ? ' − ' : ' + ', b1 = t1[0] === '−' ? t1.slice(1) : t1;
    res.innerHTML = `|ψ⟩ = <b>${cpx(a)}</b>|0⟩${sg1}<b>${b1}</b>|1⟩, with θ = ${(th / DEG).toFixed(1)}° and φ = ${(ph / DEG).toFixed(1)}°. P(0) = cos²(θ/2) = <b>${p0.toFixed(3)}</b>, P(1) = sin²(θ/2) = <b>${p1.toFixed(3)}</b>. Bloch vector (${r2(v[0])}, ${r2(v[1])}, ${r2(v[2])}).` +
      (counts ? ` Measured 100 fresh copies: ${counts[0]} gave 0 and ${counts[1]} gave 1. Each measurement collapses its copy to |0⟩ or |1⟩, so the counts only scatter around 100 × P.` : '');
  };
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
