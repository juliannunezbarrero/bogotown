export const medidas = { ancho: 36.9, fondo: 45.6, alto: 5.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 4.8, YL = 2.6, YR = 4.5;

  // ---------- facade path: oblique front, curved corner, right side ----------
  const L = Math.hypot(34, 11.8), SA = 34.4;
  const V = [];
  const add = (x, z, tx, tz) => {
    const m = Math.hypot(tx, tz);
    let s = 0;
    if (V.length) { const q = V[V.length - 1]; s = q.s + Math.hypot(x - q.x, z - q.z); }
    V.push({ x, z, nx: tz / m, nz: -tx / m, s });
  };
  const A = [34 * SA / L, 11.8 * (1 - SA / L)], C1 = [34, 0], M = [35.15, 0.65], C2 = [36.3, 1.3], B = [36.475, 4];
  add(0, 11.8, 34, -11.8);
  add(A[0], A[1], 34, -11.8);
  const bez = (a, c, b) => {
    for (let i = 1; i <= 7; i++) {
      const t = i / 7, u = 1 - t;
      add(u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1],
        u * (c[0] - a[0]) + t * (b[0] - c[0]), u * (c[1] - a[1]) + t * (b[1] - c[1]));
    }
  };
  bez(A, C1, M);
  bez(M, C2, B);
  const SB = V[V.length - 1].s;
  add(36.8, 9, B[0] - C2[0], B[1] - C2[1]);
  const ST = V[V.length - 1].s;
  const P = (s, y, d) => {
    let i = 0;
    while (i < V.length - 2 && s > V[i + 1].s) i++;
    const a = V[i], b = V[i + 1], t = (s - a.s) / (b.s - a.s);
    let nx = a.nx + (b.nx - a.nx) * t, nz = a.nz + (b.nz - a.nz) * t;
    const m = Math.hypot(nx, nz); nx /= m; nz /= m;
    const x = a.x + (b.x - a.x) * t + nx * d, z = a.z + (b.z - a.z) * t + nz * d;
    return [Math.max(0, Math.min(36.9, x)), y, z];
  };

  // ---------- helpers working on that path ----------
  const pan = (a, b, y0, y1, d, mat, col) => cuad(P(a, y0, d), P(b, y0, d), P(b, y1, d), P(a, y1, d), mat, col);
  const piel = (a, b, y0, y1, d, mat, col, cs, cy) => {
    if (b - a < 0.005 || y1 - y0 < 0.005) return;
    const n = Math.max(1, Math.ceil((b - a) / cs)), m = Math.max(1, Math.ceil((y1 - y0) / cy));
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const s0 = a + (b - a) * i / n, s1 = a + (b - a) * (i + 1) / n;
      const q0 = y0 + (y1 - y0) * j / m, q1 = y0 + (y1 - y0) * (j + 1) / m;
      pan(s0, s1, q0, q1, d, mat, typeof col === 'function' ? col((s0 + s1) / 2, (q0 + q1) / 2) : col);
    }
  };
  const R = 0.2;
  const muro = (a, b, y0, y1, mat, col, holes, cs = 99, cy = 99) => {
    let s = a;
    for (const [h0, h1, k0, k1] of holes) {
      piel(s, h0, y0, y1, 0, mat, col, cs, cy);
      piel(h0, h1, y0, k0, 0, mat, col, cs, cy);
      piel(h0, h1, k1, y1, 0, mat, col, cs, cy);
      const c = typeof col === 'function' ? col(h0, (k0 + k1) / 2) : col;
      for (const h of [h0, h1]) cuad(P(h, k0, 0), P(h, k0, -R), P(h, k1, -R), P(h, k1, 0), mat, c);
      cuad(P(h0, k1, 0), P(h1, k1, 0), P(h1, k1, -R), P(h0, k1, -R), mat, c);
      cuad(P(h0, k0, 0), P(h1, k0, 0), P(h1, k0, -R), P(h0, k0, -R), 'concreto', 0x77736c);
      s = h1;
    }
    piel(s, b, y0, y1, 0, mat, col, cs, cy);
  };
  const bloque = (a, b, y0, y1, d0, d1, mat, col, cs = 99) => {
    const n = Math.max(1, Math.ceil((b - a) / cs));
    for (let i = 0; i < n; i++) {
      const s0 = a + (b - a) * i / n, s1 = a + (b - a) * (i + 1) / n;
      pan(s0, s1, y0, y1, d1, mat, col);
      cuad(P(s0, y1, d1), P(s1, y1, d1), P(s1, y1, d0), P(s0, y1, d0), mat, col);
      cuad(P(s0, y0, d1), P(s1, y0, d1), P(s1, y0, d0), P(s0, y0, d0), mat, col);
    }
    for (const s of [a, b]) cuad(P(s, y0, d0), P(s, y0, d1), P(s, y1, d1), P(s, y1, d0), mat, col);
  };
  const trazo = (s0, y0, s1, y1, w, d, col) => {
    const m = Math.hypot(s1 - s0, y1 - y0);
    if (m < 0.001) return;
    const ex = (s1 - s0) / m * w * 0.35, ey = (y1 - y0) / m * w * 0.35;
    const px = -(y1 - y0) / m * w / 2, py = (s1 - s0) / m * w / 2;
    cuad(P(s0 - ex - px, y0 - ey - py, d), P(s1 + ex - px, y1 + ey - py, d),
      P(s1 + ex + px, y1 + ey + py, d), P(s0 - ex + px, y0 - ey + py, d), 'liso', col);
  };
  const linea = (pts, w, d, col) => {
    for (let i = 0; i + 1 < pts.length; i++) trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, d, col);
  };
  const aro = (s, y, r, w, d, col) => {
    const p = [];
    for (let i = 0; i <= 20; i++) p.push([s + r * Math.cos(i * Math.PI / 10), y + r * Math.sin(i * Math.PI / 10)]);
    linea(p, w, d, col);
  };
  const disco = (s, y, r, d, mat, col) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a0 = -1.45 + 2.9 * i / n, a1 = -1.45 + 2.9 * (i + 1) / n;
      const w0 = r * Math.cos(a0), w1 = r * Math.cos(a1), q0 = y + r * Math.sin(a0), q1 = y + r * Math.sin(a1);
      cuad(P(s - w0, q0, d), P(s + w0, q0, d), P(s + w1, q1, d), P(s - w1, q1, d), mat, col);
    }
  };
  const F = {
    A: '002440 1232', B: '000434433202 32413000', C: '441403011040', D: '00043443413000', E: '44040040 0232',
    F: '440400 0232', G: '4414030110404222', H: '0004 4044 0242', I: '2024', J: '4441301001', L: '040040',
    M: '0004224440', N: '00044044', O: '143443413010010314', P: '000434433202', R: '000434433202 2240',
    S: '4414031232413000', T: '0444 2024', U: '040110304144', V: '042044', W: '0410233044',
    Y: '042244 2220', '&': '40032433011042'
  };
  const texto = (t, a, b, y0, y1, w, d, col, incl = 0) => {
    const paso = (b - a) / t.length, an = paso * 0.7, h = y1 - y0;
    for (let i = 0; i < t.length; i++) {
      const g = F[t[i]];
      if (!g) continue;
      for (const tr of g.split(' ')) {
        const p = [];
        for (let k = 0; k + 1 < tr.length; k += 2) {
          const v = +tr[k + 1] / 4;
          p.push([a + i * paso + paso * 0.15 + (+tr[k]) / 4 * an + incl * v * h, y0 + v * h]);
        }
        linea(p, w, d, col);
      }
    }
  };
  const toldo = (a, b, yw, yo, d, v, mat, col, colV, cs = 99) => {
    const n = Math.max(1, Math.ceil((b - a) / cs));
    for (let i = 0; i < n; i++) {
      const s0 = a + (b - a) * i / n, s1 = a + (b - a) * (i + 1) / n;
      cuad(P(s0, yo, d), P(s1, yo, d), P(s1, yw, 0), P(s0, yw, 0), mat, col);
      pan(s0, s1, yo - v, yo, d, mat, colV);
    }
    for (const s of [a, b]) cuad(P(s, yw, 0), P(s, yo, d), P(s, yo - v, d), P(s, yw - v, 0), mat, colV);
  };
  const cortina = (a, b, y0, y1, col, col2) => {
    pan(a, b, y0, y1, -R, 'metal', col);
    const n = Math.floor((y1 - y0) / 0.2);
    for (let i = 1; i < n; i++) pan(a, b, y0 + i * 0.2, y0 + i * 0.2 + 0.03, -R + 0.015, 'metal', col2);
  };
  const marco = (a, b, y0, y1, d, w, col) => {
    bloque(a, a + w, y0, y1, -R, d, 'metal', col);
    bloque(b - w, b, y0, y1, -R, d, 'metal', col);
    bloque(a + w, b - w, y1 - w, y1, -R, d, 'metal', col);
  };

  // ---------- 1. SINTRA DANDI mural, s 0..13.6 ----------
  const mez = (c, e, t) => {
    let r = 0;
    for (const k of [16, 8, 0]) {
      const p = (c >> k) & 255, q = (e >> k) & 255;
      r |= Math.round(p + (q - p) * t) << k;
    }
    return r;
  };
  const gau = (s, y, a, b, r, q) => Math.exp(-((s - a) * (s - a) / (r * r) + (y - b) * (y - b) / (q * q)));
  const mural = (s, y) => {
    if (s < 0.35) return y > 1.9 ? 0x95603f : 0xb9b5ae;
    let c = 0x1d1b21;
    c = mez(c, 0x7a2226, Math.min(1, 0.85 * gau(s, y, 2.6, 2.5, 2.4, 1.1)));
    c = mez(c, 0xb5302f, Math.min(1, gau(s, y, 6.9, 1.8, 2.3, 1.4)));
    const mo = Math.max(0, Math.min(1, (s - 8.8) / 2.6)) * Math.max(0, Math.min(1, (4.5 - y - Math.max(0, 12 - s) * 0.25) / 0.7));
    c = mez(c, 0x86407f, mo * (y < 0.5 ? 0.6 : 0.92));
    c = mez(c, 0x2f8a8e, 0.85 * gau(s, y, 8.4, 3.2, 1.0, 0.35));
    c = mez(c, 0x2f7f86, 0.75 * gau(s, y, 8.4, 0.75, 0.8, 0.4));
    c = mez(c, 0x2a8085, 0.7 * gau(s, y, 5.4, 3.5, 0.9, 0.7));
    return c;
  };
  muro(0, 13.6, 0, YL, 'ladrillo', mural, [[2.4, 4.0, 1.75, 2.45], [4.35, 5.36, 0, 2.4], [10.35, 12, 0, 2.42]], 0.45, 0.4);
  piel(0, 13.6, YL, H, 0, 'ladrillo', mural, 0.45, 0.4);
  bloque(0.4, 13.6, YL - 0.05, YL + 0.04, 0, 0.07, 'ladrillo', 0x4a2430);
  // barred window
  pan(2.4, 4.0, 1.75, 2.45, -0.12, 'vidrio', 0x34404a);
  for (let i = 0; i <= 8; i++) pan(2.4 + i * 0.195, 2.43 + i * 0.195, 1.75, 2.45, -0.04, 'metal', 0x8c8686);
  for (let j = 0; j <= 3; j++) pan(2.4, 4.0, 1.75 + j * 0.22, 1.78 + j * 0.22, -0.035, 'metal', 0x8c8686);
  // doors
  pan(4.35, 5.36, 0, 2.4, -R, 'metal', 0x4a1f22);
  marco(4.35, 5.36, 0, 2.4, -0.05, 0.07, 0x1c181a);
  pan(4.55, 5.18, 1.75, 2.15, -R + 0.02, 'vidrio', 0x2b3034);
  texto('SD', 4.5, 5.2, 0.4, 1.0, 0.05, -R + 0.03, 0xb03a35);
  pan(10.35, 12, 0, 2.42, -R, 'metal', 0x6c2c52);
  for (let i = 1; i < 10; i++) pan(10.35 + i * 0.165, 10.38 + i * 0.165, 0, 2.42, -R + 0.015, 'metal', 0x3a1a30);
  marco(10.35, 12, 0, 2.42, -0.05, 0.07, 0x2a1626);
  texto('MASO', 10.5, 11.85, 1.55, 2.0, 0.06, -R + 0.03, 0x17131a);
  texto('BUGS', 10.5, 11.85, 0.9, 1.4, 0.06, -R + 0.03, 0x17131a);
  toldo(9.74, 12.4, 3.12, 2.78, 0.75, 0.06, 'metal', 0xa39a9c, 0x857c80);
  // woman
  const poli = (p, d, col) => cuad(P(p[0][0], p[0][1], d), P(p[1][0], p[1][1], d), P(p[2][0], p[2][1], d), P(p[3][0], p[3][1], d), 'liso', col);
  poli([[0.55, 1.1], [1.2, 1.0], [1.3, 3.3], [0.7, 3.1]], 0.015, 0x7c2a26);
  poli([[1.55, 1.0], [2.35, 0.9], [1.75, 2.3], [1.5, 2.4]], 0.015, 0xc98a35);
  poli([[0.85, 0.9], [2.0, 0.9], [1.45, 1.75], [0.95, 1.8]], 0.02, 0x3f9196);
  poli([[1.0, 1.7], [1.4, 1.7], [1.4, 2.4], [1.0, 2.4]], 0.023, 0x4aa0a2);
  poli([[1.0, 2.25], [1.45, 2.1], [1.62, 2.55], [1.05, 3.1]], 0.026, 0x5bb3b2);
  poli([[1.05, 3.05], [1.62, 2.5], [1.55, 3.0], [1.3, 3.2]], 0.026, 0x5bb3b2);
  trazo(1.35, 2.75, 1.52, 2.75, 0.05, 0.035, 0x14181c);
  trazo(1.42, 2.36, 1.55, 2.36, 0.06, 0.035, 0x7a1f28);
  linea([[0.7, 3.5], [0.6, 3.9], [0.85, 3.65], [1.0, 4.05], [1.15, 3.65], [1.4, 3.9], [1.3, 3.5], [0.7, 3.5]], 0.05, 0.03, 0xd8d8d8);
  texto('SINTRA', 0.45, 4.15, 0.2, 1.0, 0.2, 0.03, 0x2a1c18, 0.1);
  texto('SINTRA', 0.45, 4.15, 0.22, 1.02, 0.12, 0.04, 0xe0a63a, 0.1);
  // logo and name
  aro(5.43, 3.72, 0.76, 0.06, 0.03, 0xe4e6e6);
  aro(5.43, 3.72, 0.66, 0.025, 0.03, 0xe4e6e6);
  texto('SD', 4.75, 6.0, 3.4, 4.05, 0.1, 0.035, 0xf0f0f0, 0.25);
  trazo(4.7, 3.36, 6.0, 3.5, 0.05, 0.035, 0xf0f0f0);
  texto('SINTRA', 6.35, 8.85, 3.72, 4.28, 0.085, 0.03, 0xe8eded, 0.25);
  texto('DANDI', 8.9, 10.75, 3.76, 4.32, 0.085, 0.03, 0xd03a38, 0.25);
  // pole and dancer
  trazo(6.8, 0.15, 6.8, 3.58, 0.08, 0.03, 0xf2eeee);
  trazo(6.8, 3.58, 10.4, 3.62, 0.08, 0.03, 0xf2eeee);
  const N = 0x141216;
  linea([[6.82, 3.25], [6.78, 2.9], [6.72, 2.6]], 0.12, 0.036, N);
  poli([[6.55, 2.5], [6.9, 2.45], [6.95, 2.8], [6.65, 2.9]], 0.037, N);
  poli([[5.95, 2.3], [6.5, 2.25], [6.7, 2.75], [6.4, 2.7]], 0.037, N);
  poli([[6.4, 1.9], [6.8, 1.9], [6.95, 2.55], [6.5, 2.6]], 0.038, N);
  poli([[6.2, 1.5], [6.8, 1.45], [6.8, 1.95], [6.4, 1.95]], 0.039, N);
  linea([[6.4, 1.6], [6.85, 1.2], [6.55, 0.75], [6.45, 0.4]], 0.2, 0.037, N);
  linea([[6.55, 1.5], [6.65, 1.1], [6.6, 0.6], [6.9, 0.35]], 0.17, 0.038, N);
  linea([[6.95, 1.6], [7.7, 2.2], [8.5, 2.5], [7.9, 2.45], [7.3, 1.95]], 0.07, 0.03, 0xe8dede);
  linea([[5.6, 0.2], [5.5, 0.7], [5.9, 0.9], [6.2, 0.5], [5.95, 0.2], [5.6, 0.2]], 0.09, 0.03, 0xe8e8e8);
  linea([[5.5, 0.75], [6.3, 1.2], [6.25, 0.5], [6.6, 0.15], [7.0, 0.15]], 0.07, 0.03, 0xe8e8e8);
  for (const [s, y, w] of [[5.45, 2.88, 0.45], [7.95, 1.32, 0.5], [7.35, 0.85, 0.55], [5.5, 1.85, 0.3], [9.6, 1.9, 0.3], [12.3, 1.85, 0.3], [10.2, 3.4, 0.35]])
    trazo(s, y, s + w, y, 0.09, 0.03, 0xf0e8ea);
  for (const [s, y] of [[4.6, 4.05], [6.2, 3.1], [5.75, 2.35], [3.2, 1.25]]) {
    trazo(s - 0.15, y, s + 0.15, y, 0.025, 0.03, 0xffffff);
    trazo(s, y - 0.18, s, y + 0.18, 0.025, 0.03, 0xffffff);
  }
  // tags
  const tag = (s, y, w, h, n, f, g, col) => {
    const p = [];
    for (let i = 0; i <= n; i++) p.push([s + w * i / n + 0.08 * Math.sin(i * f), y + h * (0.5 + 0.5 * Math.sin(i * f * 1.7 + s))]);
    linea(p, g, 0.03, col);
  };
  tag(7.3, 2.75, 1.7, 0.35, 22, 1.9, 0.035, 0xd9d9dd);
  tag(8.2, 2.0, 0.9, 0.4, 14, 2.1, 0.045, 0x63c4c6);
  tag(8.6, 1.35, 1.0, 0.5, 18, 2.3, 0.045, 0xe6dfe6);
  tag(7.4, 1.5, 0.8, 0.3, 12, 1.7, 0.03, 0xc9a9ac);
  tag(8.9, 2.75, 1.3, 0.7, 14, 1.8, 0.05, 0x1b1420);
  tag(10.7, 3.2, 1.3, 0.75, 13, 1.6, 0.05, 0x2a1730);
  tag(12.25, 3.55, 1.0, 0.65, 18, 2.2, 0.05, 0xe9e4ec);
  tag(12.4, 2.85, 1.0, 0.6, 14, 1.9, 0.055, 0x1c1322);
  tag(12.2, 1.9, 1.2, 0.55, 14, 2.0, 0.06, 0x1c1322);
  tag(12.2, 0.5, 1.1, 0.6, 12, 1.8, 0.055, 0x1c1322);
  tag(12.7, 1.05, 0.8, 0.6, 16, 2.3, 0.04, 0xdcd6e0);
  tag(12.8, 0.3, 0.6, 0.35, 10, 2.0, 0.035, 0x6fbfc2);
  tag(9.4, 1.2, 0.8, 0.9, 12, 1.5, 0.05, 0x1c1322);
  for (const [s, w] of [[7.6, 0.5], [9.3, 0.4], [12.5, 0.45]]) pan(s, s + w, 0.02, 0.2, 0.012, 'concreto', 0xb09a70);
  bloque(10.75, 11.0, 4.3, 4.4, 0, 0.22, 'metal', 0xd5d5d2);

  // ---------- 2. white bay, 13.6..16.1, and orange pier ----------
  muro(13.6, 16.1, 0, YL, 'liso', 0xb9bcc3, [[14.3, 15.7, 0, 2.38]]);
  pan(13.6, 16.1, YL, H, 0, 'ladrillo', 0xd3d5dd);
  bloque(13.6, 16.1, YL - 0.04, YL + 0.06, 0, 0.08, 'ladrillo', 0xc6c8cf);
  pan(14.3, 15.7, 0, 2.38, -R, 'metal', 0x18181a);
  for (let i = 0; i < 7; i++) pan(14.44 + i * 0.16, 14.52 + i * 0.16, 0.05, 2.18, -R + 0.02, 'metal', 0xc9cacb);
  marco(14.3, 15.7, 0, 2.38, -0.05, 0.08, 0x1b1b1d);
  pan(14.75, 15.2, 2.42, 2.52, 0.015, 'liso', 0x2a2a2c);
  bloque(13.85, 14.1, 4.4, 4.52, 0, 0.2, 'metal', 0x2b2b2d);
  pan(16.1, 16.65, 0, H, 0, 'ladrillo', 0xa3543a);
  bloque(16.1, 16.65, YL - 0.04, YL + 0.06, 0, 0.07, 'ladrillo', 0x8b4a36);

  // ---------- 3. grey bay, 16.65..22.45 ----------
  const G = 0x6c787c;
  muro(16.65, 19.1, 0, 3.0, 'liso', 0x7c878c, [[17.2, 18.55, 0, 2.6]]);
  muro(19.1, 22.45, 0, 3.0, 'ladrillo', G, [[19.9, 22, 0, 2.85]]);
  pan(16.65, 22.45, 3.0, H, 0, 'ladrillo', G);
  pan(17.2, 18.55, 0, 2.6, -R, 'metal', 0x151618);
  for (let i = 1; i < 6; i++) pan(17.2 + i * 0.225, 17.22 + i * 0.225, 0, 2.6, -R + 0.015, 'metal', 0x2a2b2e);
  marco(17.2, 18.55, 0, 2.6, -0.06, 0.06, 0x1d1f21);
  bloque(17.0, 19.7, 3.0, 3.13, 0, 0.13, 'ladrillo', 0x5d5a52);
  bloque(19.6, 22.4, 2.95, 3.25, 0, 0.35, 'metal', 0x687075);
  cortina(19.9, 22, 0, 2.05, 0x5f686d, 0x474e52);
  pan(19.9, 22, 2.05, 2.85, -R + 0.03, 'vidrio', 0x3b464d);
  for (let i = 0; i <= 4; i++) pan(19.9 + i * 0.515, 19.94 + i * 0.515, 2.05, 2.85, -R + 0.05, 'metal', 0x3a4044);
  for (const [s, y] of [[16.75, 0.3], [16.8, 0.8], [18.75, 0.4], [18.8, 1.5]]) pan(s, s + 0.2, y, y + 0.22, 0.012, 'liso', 0xc5cac9);

  // ---------- 4. yellow W&G bay, 22.45..27.85 ----------
  muro(22.45, 27.55, 0, 2.95, 'ladrillo', 0x6e2a2c, [[23.0, 25.1, 0, 2.6], [26.0, 27.4, 0, 2.65]]);
  pan(27.55, 27.95, 0, 2.95, 0, 'ladrillo', 0x8f9294);
  pan(22.45, 27.95, 2.95, H, 0, 'ladrillo', 0xc39a28);
  cortina(23.0, 25.1, 0, 2.6, 0x6b6e70, 0x4d5052);
  pan(26.0, 27.4, 0, 2.65, -R, 'vidrio', 0x4a5557);
  marco(26.0, 27.4, 0, 2.65, -0.05, 0.07, 0x3a2526);
  pan(26.68, 26.73, 0, 2.6, -R + 0.03, 'metal', 0xc8c8c4);
  pan(26.07, 27.33, 0.95, 1.0, -R + 0.03, 'metal', 0xc8c8c4);
  pan(26.07, 27.33, 2.05, 2.1, -R + 0.03, 'metal', 0xc8c8c4);
  pan(26.07, 26.68, 0.05, 0.35, -R + 0.03, 'metal', 0xb9b9b4);
  toldo(22.8, 26.0, 3.22, 2.98, 0.9, 0.05, 'metal', 0xb0aca2, 0x8a857a);
  toldo(26.05, 28.5, 3.08, 2.86, 0.8, 0.05, 'metal', 0x9b978c, 0x77736a);
  bloque(24.85, 26.8, 3.45, 4.5, 0, 0.09, 'liso', 0xe0d8cb);
  poli([[24.9, 3.5], [26.75, 3.5], [26.75, 3.75], [24.9, 3.62]], 0.098, 0xc06a3c);
  disco(25.25, 3.82, 0.29, 0.105, 'liso', 0x2b2421);
  texto('W&G', 25.0, 25.5, 3.73, 3.93, 0.035, 0.115, 0xf0e6d6);
  for (const [y, a, b] of [[4.38, 25.0, 26.65], [4.25, 25.05, 26.6], [4.12, 25.4, 26.3]])
    for (let s = a; s < b - 0.1; s += 0.2) pan(s, s + 0.15, y - 0.035, y + 0.035, 0.105, 'liso', 0xa8452f);
  pan(25.7, 26.65, 3.78, 4.0, 0.105, 'liso', 0xc8a184);
  pan(25.75, 26.65, 3.54, 3.62, 0.108, 'liso', 0xf4ead8);

  // ---------- 5. FRIT YA: olive over black, wrapping round the curved corner ----------
  const O = 0x7d7259, K = 0x232326, SN = SB + 1.3;
  muro(27.95, SA, 0, 2.95, 'ladrillo', K, [[28.5, 29.8, 0, 2.5], [30.1, 31.1, 0.9, 2.45], [31.4, 32.6, 0, 2.55], [33.0, 34.2, 0, 2.55]]);
  pan(27.95, SA, 2.95, H, 0, 'ladrillo', O);
  piel(SA, SB, 0, 2.95, 0, 'ladrillo', K, 0.35, 99);
  piel(SA, SB, 2.95, H, 0, 'ladrillo', O, 0.35, 99);
  pan(SB, SN, 0, 2.95, 0, 'ladrillo', K);
  pan(SB, SN, 2.95, H, 0, 'ladrillo', O);
  cortina(28.5, 29.8, 0, 2.5, 0x35353a, 0x222226);
  pan(30.1, 31.1, 0.9, 2.45, -0.14, 'vidrio', 0x39434a);
  for (let i = 0; i <= 6; i++) pan(30.1 + i * 0.162, 30.13 + i * 0.162, 0.9, 2.45, -0.04, 'metal', 0x1a1a1c);
  for (let j = 0; j <= 4; j++) pan(30.1, 31.1, 0.9 + j * 0.38, 0.93 + j * 0.38, -0.035, 'metal', 0x1a1a1c);
  for (const [a, b] of [[31.4, 32.6], [33.0, 34.2]]) {
    pan(a, b, 0, 2.55, -R, 'vidrio', 0x4b5254);
    marco(a, b, 0, 2.55, -0.05, 0.07, 0x1c1c1e);
    pan(a + 0.12, a + 0.18, 0, 2.48, -R + 0.03, 'metal', 0xcfcfca);
    pan(a + 0.07, b - 0.07, 2.05, 2.1, -R + 0.03, 'metal', 0x2a2a2c);
  }
  // sign
  bloque(31.0, 34.2, 3.5, 4.5, 0, 0.14, 'liso', 0x3b3b3e);
  texto('FRIT YA', 32.0, 34.05, 3.92, 4.4, 0.1, 0.155, 0xe3d92e);
  texto('LA MEJOR AREPA E HUEVO DEL MUNDO', 31.85, 34.1, 3.74, 3.85, 0.018, 0.155, 0xf0f0ee);
  texto('EMPANADAS CARIMANOLA AREPAS CON BOCADILLO', 31.7, 34.1, 3.58, 3.67, 0.014, 0.155, 0xe0e0de);
  disco(31.45, 4.08, 0.22, 0.155, 'liso', 0xb9b9b6);
  pan(31.2, 31.7, 3.74, 3.84, 0.155, 'liso', 0xd8d8d5);
  pan(34.45, 34.85, 3.5, 3.72, 0.03, 'liso', 0x3c5b50);
  // big awning
  toldo(30.3, SN + 0.5, 3.42, 2.82, 1.15, 0.26, 'liso', 0x6d6069, 0x352e36, 0.4);
  // corner lettering
  texto('AUTENTICA AREPA E', 36.1, 37.95, 1.62, 1.8, 0.035, 0.05, 0xe0a22c);
  texto('HUEVO', 36.1, 36.7, 1.36, 1.54, 0.035, 0.05, 0xe0a22c);
  texto('CON SOBRE', 36.75, 37.75, 1.36, 1.54, 0.028, 0.05, 0xe9e9e6);
  texto('BARRIGA DESMECHADA', 36.1, 37.9, 1.1, 1.28, 0.026, 0.05, 0xe9e9e6);
  tag(SB - 0.3, 0.6, 1.2, 1.2, 18, 1.9, 0.03, 0xb9bcc0);
  bloque(SB + 0.2, SB + 0.75, 2.05, 2.25, 0, 0.03, 'liso', 0x3a3a3c);

  // ---------- 6. white right side ----------
  const W = 0xdadad6;
  muro(SN, ST, 0, 2.95, 'ladrillo', W, [[SN + 0.75, SN + 2.15, 0.12, 2.5]]);
  pan(SN, ST, 2.95, H, 0, 'ladrillo', W);
  pan(SN + 0.75, SN + 2.15, 0.12, 2.5, -R, 'vidrio', 0x465054);
  marco(SN + 0.75, SN + 2.15, 0.12, 2.5, -0.05, 0.07, 0x3a3c3e);
  pan(SN + 1.42, SN + 1.48, 0.12, 2.2, -R + 0.03, 'metal', 0x2d2f31);
  pan(SN + 0.82, SN + 2.08, 2.12, 2.43, -R + 0.05, 'metal', 0x8b8d8c);
  bloque(SN + 0.7, SN + 2.2, 0, 0.12, 0, 0.06, 'concreto', 0x7d8c98);
  bloque(SN + 0.9, SN + 1.9, 2.68, 2.98, 0, 0.05, 'liso', 0x4a4a48);

  // ---------- copings and parapet ----------
  const cop = (a, b, col, cs) => bloque(a, b, H - 0.07, H + 0.03, -0.2, 0.07, 'ladrillo', col, cs);
  cop(0.05, 13.6, 0x242227, 99);
  cop(13.6, 16.1, 0xb4b6b6, 99);
  cop(16.1, 16.65, 0x8b4a36, 99);
  cop(16.65, 22.45, 0x626a68, 99);
  cop(22.45, 27.95, 0x8a6e2c, 99);
  cop(27.95, SA, 0x6b624f, 99);
  cop(SA, SN, 0x6b624f, 0.4);
  cop(SN, ST - 0.03, 0xb9b8b2, 99);
  // cap bricks on edge
  for (let s = 0.3; s < SN - 0.2; s += 0.3)
    pan(s, s + 0.02, H - 0.07, H + 0.03, 0.078, 'liso', 0x3b3833);

  // ---------- electric fence and satellite dish ----------
  const postes = [27.2, 30.8, 34.2, 36.2, 38.2, SB + 0.6];
  for (const s of postes) {
    bloque(s - 0.02, s + 0.02, H - 0.1, 5.66, -0.14, -0.1, 'metal', 0x2c2c2e);
    for (let k = 0; k < 4; k++) bloque(s - 0.04, s + 0.04, 4.98 + k * 0.19, 5.03 + k * 0.19, -0.14, -0.07, 'liso', 0x161618);
  }
  for (let i = 0; i + 1 < postes.length; i++) {
    const a = postes[i], b = postes[i + 1], n = a < 34 ? 1 : 5;
    for (let k = 0; k < 4; k++) for (let j = 0; j < n; j++)
      pan(a + (b - a) * j / n, a + (b - a) * (j + 1) / n, 5.0 + k * 0.19, 5.012 + k * 0.19, -0.12, 'metal', 0x6a6a6c);
  }
  bloque(SN - 0.03, SN + 0.03, H - 0.1, 5.2, -0.16, -0.1, 'metal', 0x55565a);
  disco(SN, 5.2, 0.42, -0.09, 'metal', 0x3d3e42);

  // ---------- party walls and back ----------
  const cont = [[36.8, 9], [28.8, 11.1], [28.8, 21.1], [36.9, 21.2], [36.2, 45.5], [18.8, 45.5], [18.9, 35.1], [11.4, 35.2], [11, 15.8], [0.2, 18.6], [0, 11.8]];
  for (let i = 0; i + 1 < cont.length; i++) {
    const a = cont[i], b = cont[i + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], H, b[1]], [a[0], H, a[1]], 'ladrillo', i % 3 === 1 ? 0x9c8f80 : 0x94644c);
  }
  rejilla(20, 35, 1.4, 2.9, 5, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, 45.5, { vidrio: 0x4a565c, marco: 0x5a5c5e, nx: 2, ny: 1 });
  }, { margenX: 0.7, margenY: 0.1 });

  // ---------- roofs ----------
  const tej = (p, col) => cuad(...p.map(q => [q[0], YR, q[1]]), 'concreto', col);
  const zf = x => 11.8 * (1 - x / 34);
  tej([[0, 11.8], [11, zf(11)], [11, 15.8], [0.2, 18.6]], 0x8a8782);
  tej([[11, zf(11)], [28.8, zf(28.8)], [28.8, 11.1], [11, 15.8]], 0x85827c);
  tej([[11, 15.8], [28.8, 11.1], [28.8, 21.1], [11.11, 21.1]], 0x7f7c77);
  tej([[11.11, 21.1], [36.9, 21.2], [36.5, 35.1], [11.4, 35.2]], 0x7f7c77);
  tej([[18.9, 35.1], [36.5, 35.1], [36.2, 45.5], [18.8, 45.5]], 0x8a8782);
  const s28 = 28.8 / 34 * L, nT = 24;
  for (let i = 0; i < nT; i++) {
    const a = P(s28 + (ST - s28) * i / nT, YR, 0), b = P(s28 + (ST - s28) * (i + 1) / nT, YR, 0);
    const u = i / nT, v = (i + 1) / nT;
    cuad(a, b, [28.8 + 7.98 * v, YR, 11.1 - 2.1 * v], [28.8 + 7.98 * u, YR, 11.1 - 2.1 * u], 'concreto', 0x85827c);
  }
  // low pitched fibre-cement roof over the rear shed
  inclinado(11.8, 36.3, YR, 21.4, 5.4, 28.1, 'concreto', 0x99968f);
  inclinado(11.8, 36.3, 5.4, 28.1, YR, 34.8, 'concreto', 0x8f8c85);
  for (const x of [11.8, 36.3])
    cuad([x, YR, 21.4], [x, YR, 28.1], [x, YR, 34.8], [x, 5.4, 28.1], 'ladrillo', 0x94644c);
  // skylights and roof slab
  for (const [x, z] of [[4, 13.5], [14, 11], [19, 10], [24, 8.5], [22, 39], [29, 39]]) {
    caja(x, x + 1.4, YR - 0.05, YR + 0.18, z, z + 1.8, 'metal', 0x8d9092);
    techo(x + 0.1, x + 1.3, z + 0.1, z + 1.7, YR + 0.2, 'vidrio', 0x9fb0b4);
  }
}
