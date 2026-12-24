export const medidas = { ancho: 54.4, fondo: 112.8, alto: 16 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // ---- palette ----
  const CON = 0xaaa194, CON2 = 0xa0978a, JUNTA = 0x7d766b, SOF = 0x8f8a80, ARENA = 0xc6b08a;
  const MARCO = 0xcfd6d2, VERDE = 0x5f8277, TIENDA = 0x2f7a68, OSC = 0x2c3a38, ROJO = 0xc4262e;
  const VID = [0x8fa99a, 0xa3b8a8, 0x4a5f5a, 0x93ad9d, 0x9bb3a4, 0x5d736c, 0x8aa596];
  const TOP = 14.6, PY = 13, ROOF = 14;

  // ---- oblique facades: A = right street front, B = left street front, D = right side, E = back ----
  const fac = (o, e) => {
    const L = Math.hypot(e[0] - o[0], e[1] - o[1]);
    return { o, L, d: [(e[0] - o[0]) / L, (e[1] - o[1]) / L] };
  };
  const C = [14.3, 0], R = [43.5, 14], I = [0.7, 25.6], K = [29.9, 39.6];
  const A = fac(C, R), B = fac(C, I), D = fac(R, K), E = fac(I, K);
  A.n = [A.d[1], -A.d[0]]; A.rev = true;
  B.n = [-B.d[1], B.d[0]]; B.rev = false;
  D.n = [D.d[1], -D.d[0]]; D.rev = true;
  E.n = [-E.d[1], E.d[0]]; E.rev = false;
  const P = (F, u, y, w) => [F.o[0] + F.d[0] * u + F.n[0] * w, y, F.o[1] + F.d[1] * u + F.n[1] * w];
  const at = (w, u) => typeof w === 'number' ? w : w(u);
  const off = (w, k) => typeof w === 'number' ? w + k : (u => w(u) + k);
  const segs = (a, b, curved) => curved ? Math.max(1, Math.ceil((b - a) / 1.2 - 0.001)) : 1;

  // vertical strip that follows w(u)
  const strip = (F, w, a, b, y0, y1, m, c) => {
    const n = segs(a, b, typeof w !== 'number');
    for (let i = 0; i < n; i++) {
      let p = a + (b - a) * i / n, q = a + (b - a) * (i + 1) / n;
      if (F.rev) { const t = p; p = q; q = t; }
      cuad(P(F, p, y0, at(w, p)), P(F, q, y0, at(w, q)), P(F, q, y1, at(w, q)), P(F, p, y1, at(w, p)), m, c);
    }
  };
  // horizontal strip between w0(u) and w1(u)
  const hstrip = (F, w0, w1, a, b, y, m, c) => {
    const n = segs(a, b, typeof w0 !== 'number' || typeof w1 !== 'number');
    for (let i = 0; i < n; i++) {
      const p = a + (b - a) * i / n, q = a + (b - a) * (i + 1) / n;
      cuad(P(F, p, y, at(w0, p)), P(F, q, y, at(w0, q)), P(F, q, y, at(w1, q)), P(F, p, y, at(w1, p)), m, c);
    }
  };
  // face perpendicular to the facade
  const jamb = (F, u, w0, w1, y0, y1, m, c) =>
    cuad(P(F, u, y0, w0), P(F, u, y0, w1), P(F, u, y1, w1), P(F, u, y1, w0), m, c);
  const bx = (F, a, b, y0, y1, w0, w1, m, c) => {
    strip(F, w1, a, b, y0, y1, m, c);
    strip(F, w0, a, b, y0, y1, m, c);
    jamb(F, a, w0, w1, y0, y1, m, c);
    jamb(F, b, w0, w1, y0, y1, m, c);
    hstrip(F, w0, w1, a, b, y0, m, c);
    hstrip(F, w0, w1, a, b, y1, m, c);
  };
  // office window with spandrel strips, frames and mullions
  const win = (F, w, a, b, y0, y1, cuts, cada, seed) => {
    const n = cuts.length - 1;
    for (let i = 0; i < n; i++)
      strip(F, w, a + (b - a) * cuts[i], a + (b - a) * cuts[i + 1], y0, y1, 'vidrio', VID[(i * 3 + seed) % 7]);
    strip(F, off(w, 0.015), a, b, y0, y0 + 0.22, 'vidrio', VERDE);
    strip(F, off(w, 0.015), a, b, y1 - 0.28, y1, 'vidrio', VERDE);
    for (const y of [y0, y0 + 0.21, y1 - 0.31, y1 - 0.06])
      strip(F, off(w, 0.04), a, b, y, y + 0.06, 'metal', MARCO);
    for (let i = 0; i <= n; i++) {
      const main = i % cada === 0 || i === n, g = main ? 0.035 : 0.012;
      const u = Math.min(b - g, Math.max(a + g, a + (b - a) * cuts[i]));
      strip(F, at(w, u) + 0.045, u - g, u + g, y0, y1, 'metal', main ? MARCO : 0x5c6f69);
    }
  };
  const eq = n => { const r = []; for (let i = 0; i <= n; i++) r.push(i / n); return r; };
  // ground floor glazing
  const shop = (F, w, a, b, y0, y1, n, c) => {
    strip(F, w, a, b, y0, y1, 'vidrio', c);
    strip(F, w + 0.04, a, b, y0, y0 + 0.08, 'metal', MARCO);
    strip(F, w + 0.04, a, b, y1 - 0.07, y1, 'metal', MARCO);
    for (let i = 0; i <= n; i++) {
      const u = Math.min(b - 0.03, Math.max(a + 0.03, a + (b - a) * i / n));
      strip(F, w + 0.045, u - 0.03, u + 0.03, y0, y1, 'metal', MARCO);
    }
  };
  const puerta = (F, a, b, y1, c) => {
    shop(F, -0.95, a, b, 0.05, y1, 2, c);
    strip(F, -0.9, a, b, 2.2, 2.27, 'metal', MARCO);
    const m = (a + b) / 2;
    for (const s of [-0.14, 0.14]) strip(F, -0.88, m + s - 0.025, m + s + 0.025, 0.8, 1.6, 'metal', 0xe6e8e6);
  };

  // ---- stroke lettering ----
  const FONT = {
    O: [[.25,0,.75,0,1,.25,1,.75,.75,1,.25,1,0,.75,0,.25,.25,0]],
    X: [[0,0,1,1],[0,1,1,0]],
    B: [[0,0,0,1,.8,1,.9,.75,.7,.52,0,.52],[.7,.52,1,.25,.8,0,0,0]],
    A: [[0,0,.5,1,1,0],[.2,.4,.8,.4]],
    N: [[0,0,0,1,1,0,1,1]],
    C: [[1,.85,.7,1,.3,1,0,.7,0,.3,.3,0,.7,0,1,.15]],
    L: [[0,1,0,0,1,0]],
    M: [[0,0,0,1,.5,.4,1,1,1,0]],
    I: [[.5,0,.5,1]],
    S: [[1,1,0,1,0,.5,1,.5,1,0,0,0]],
    E: [[1,1,0,1,0,0,1,0],[0,.5,.8,.5]],
    V: [[0,1,.5,0,1,1]],
    D: [[0,0,0,1,.6,1,1,.7,1,.3,.6,0,0,0]],
    P: [[0,0,0,1,1,1,1,.5,0,.5]],
    Z: [[0,1,1,1,0,0,1,0]]
  };
  const texto = (F, s, cu, y, h, w, col, ancho) => {
    const dir = F === B ? -1 : 1, paso = ancho / s.length, lw = paso * 0.74, t = h * 0.075;
    for (let k = 0; k < s.length; k++) {
      const g = FONT[s[k]];
      if (!g) continue;
      const x0 = -ancho / 2 + k * paso + (paso - lw) / 2;
      for (const l of g) for (let i = 0; i + 3 < l.length; i += 2) {
        const ax = x0 + l[i] * lw, ay = y + l[i + 1] * h, bxx = x0 + l[i + 2] * lw, by = y + l[i + 3] * h;
        const len = Math.hypot(bxx - ax, by - ay), px = -(by - ay) / len * t, py = (bxx - ax) / len * t;
        cuad(P(F, cu + dir * (ax + px), ay + py, w), P(F, cu + dir * (bxx + px), by + py, w),
             P(F, cu + dir * (bxx - px), by - py, w), P(F, cu + dir * (ax - px), ay - py, w), 'liso', col);
      }
    }
  };
  const disco = (F, u, y, r, w, a0, a1, col) => {
    const n = 5, s = (a1 - a0) / (2 * n);
    const q = a => P(F, u + r * Math.cos(a), y + r * Math.sin(a), w);
    for (let i = 0; i < n; i++) {
      const a = a0 + 2 * i * s;
      cuad(P(F, u, y, w), q(a), q(a + s), q(a + 2 * s), 'liso', col);
    }
  };
  const oxxo = (F, u) => {
    bx(F, u - 0.65, u + 0.65, 2.67, 3.17, -0.88, -0.82, 'liso', 0xe8c36a);
    strip(F, -0.81, u - 0.6, u + 0.6, 2.72, 3.12, 'liso', ROJO);
    texto(F, 'OXXO', u, 2.79, 0.26, -0.8, 0xffffff, 1.08);
  };

  // ---- main body ----
  const c0 = P(A, 0.96, 0, -1), c1 = P(D, 1, 0, 0), c2 = [K[0], 0, K[1]], c3 = P(E, 1, 0, 0);
  const alto = (p, y) => [p[0], y, p[2]];
  const muro = (p, q, m, c) => cuad(p, q, alto(q, ROOF), alto(p, ROOF), m, c);
  muro(c1, c0, 'concreto', ARENA);
  muro(c0, c3, 'concreto', ARENA);
  muro(c2, c1, 'concreto', CON);
  muro(c3, c2, 'concreto', CON);
  cuad(alto(c0, ROOF), alto(c3, ROOF), alto(c2, ROOF), alto(c1, ROOF), 'concreto', 0x85827b);

  // ---- pillars at the corner and at the ends ----
  bx(A, 0, 2.4, 0, PY, -2.8, 0, 'concreto', CON);
  bx(B, 0, 2.8, 0, PY, -2.4, 0, 'concreto', CON);
  bx(A, 30.1, A.L, 0, PY, -1.2, 0, 'concreto', CON);
  bx(B, 26.6, B.L, 0, PY, -1.2, 0, 'concreto', CON);
  for (const y of [3.4, 5.1, 6.9, 10.3, 13]) {
    strip(A, 0.012, 0, 2.4, y, y + 0.035, 'liso', JUNTA);
    strip(B, 0.012, 0, 2.8, y, y + 0.035, 'liso', JUNTA);
    strip(A, 0.012, 30.1, A.L, y, y + 0.035, 'liso', JUNTA);
    strip(B, 0.012, 26.6, B.L, y, y + 0.035, 'liso', JUNTA);
  }

  // ---- curved volumes ----
  const curva = (U, W) => {
    const n = U.length;
    const m = i => {
      const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
      return (W[b] - W[a]) / (U[b] - U[a]);
    };
    return u => {
      let i = 0;
      while (i < n - 2 && u > U[i + 1]) i++;
      const h = U[i + 1] - U[i], t = Math.min(1, Math.max(0, (u - U[i]) / h)), t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * W[i] + (t3 - 2 * t2 + t) * h * m(i)
        + (3 * t2 - 2 * t3) * W[i + 1] + (t3 - t2) * h * m(i + 1);
    };
  };
  const wa = curva([9.4, 11.6, 14, 16.5, 19, 21.5, 24, 26, 27.4], [1.6, 2.1, 2.4, 2.3, 1.9, 1.45, 0.75, -0.1, -0.95]);
  const wb = curva([5.8, 8, 10, 12.5, 15, 17.5, 20, 22.5], [-0.4, 0.7, 1.6, 2.25, 2.35, 2.1, 1.65, 1.2]);

  const cuerpo = (F, w, a, b, ventanas, seed) => {
    const Y0 = 6.6;
    hstrip(F, -1, w, a, b, Y0, 'concreto', SOF);
    strip(F, w, a, b, Y0, 7.7, 'concreto', CON);
    strip(F, w, a, b, 9.8, 11, 'concreto', CON);
    jamb(F, a, -1, w(a), Y0, PY, 'concreto', CON2);
    jamb(F, b, -1, w(b), Y0, PY, 'concreto', CON2);
    // cladding joints
    const n = Math.floor((b - a) / 1.3);
    for (let i = 1; i < n; i++) {
      const u = a + (b - a) * i / n;
      strip(F, w(u) + 0.02, u - 0.012, u + 0.012, i % 2 ? Y0 : 7.15, i % 2 ? 7.2 : 7.7, 'liso', JUNTA);
      strip(F, w(u) + 0.02, u - 0.012, u + 0.012, i % 2 ? 9.8 : 10.4, i % 2 ? 10.4 : 11, 'liso', JUNTA);
    }
    [[7.7, 9.8], [11, PY]].forEach(([y0, y1], f) => {
      let u = a;
      for (const [p, q, np] of ventanas) {
        strip(F, w, u, p, y0, y1, 'concreto', CON);
        win(F, off(w, -0.22), p, q, y0, y1, eq(np), 3, seed + f * 2);
        hstrip(F, off(w, -0.22), w, p, q, y0, 'concreto', CON);
        hstrip(F, off(w, -0.22), w, p, q, y1, 'concreto', SOF);
        jamb(F, p, w(p) - 0.22, w(p), y0, y1, 'concreto', CON2);
        jamb(F, q, w(q) - 0.22, w(q), y0, y1, 'concreto', CON2);
        u = q;
      }
      strip(F, w, u, b, y0, y1, 'concreto', CON);
    });
  };
  cuerpo(A, wa, 9.4, 27.4, [[11.6, 18.9, 7], [19.7, 26.3, 7]], 0);
  cuerpo(B, wb, 5.8, 22.5, [[7.6, 16.5, 9], [17.3, 22, 5]], 1);

  // ---- continuous parapet over the street fronts ----
  const pretil = (F, w, a, b, sofito) => {
    strip(F, w, a, b, PY, TOP, 'concreto', CON);
    hstrip(F, off(w, -0.3), w, a, b, TOP, 'concreto', CON2);
    strip(F, off(w, -0.3), a, b, ROOF, TOP, 'concreto', CON2);
    hstrip(F, -1, off(w, -0.3), a, b, ROOF, 'concreto', 0x85827b);
    if (sofito) hstrip(F, -1, w, a, b, PY, 'concreto', SOF);
    strip(F, off(w, 0.02), a, b, TOP - 0.06, TOP, 'metal', 0x77736b);
  };
  const pos = w => (u => Math.max(0, w(u)));
  pretil(A, 0, 0, 9.4, true);
  pretil(A, pos(wa), 9.4, 25.8, false);
  pretil(A, 0, 25.8, A.L, true);
  pretil(B, 0, 0, 6.5, true);
  pretil(B, pos(wb), 6.5, 22.5, false);
  pretil(B, 0, 22.5, B.L, true);
  jamb(A, 9.4, -1, wa(9.4), PY, TOP, 'concreto', CON2);
  jamb(B, 22.5, -1, wb(22.5), PY, TOP, 'concreto', CON2);
  bx(A, 9.41, 9.7, ROOF - 0.05, TOP - 0.01, -0.3, 1.55, 'concreto', CON2);
  bx(B, 22.2, 22.49, ROOF - 0.05, TOP - 0.01, -0.3, 1.15, 'concreto', CON2);
  bx(D, 0, D.L, ROOF - 0.05, TOP, -0.3, 0.01, 'concreto', CON2);
  bx(E, 0, E.L, ROOF - 0.05, TOP, -0.3, 0.01, 'concreto', CON2);

  // ---- flat bays: windows and slatted sunshades ----
  const G = -0.97, PISOS = [[4.2, 6.4], [7.5, 9.7], [10.75, 12.95]];
  const parasol = (F, a, b, y) => {
    bx(F, a, b, y, y + 0.07, -1, -0.93, 'metal', 0xb9b7b0);
    bx(F, a, b, y - 0.03, y + 0.09, -0.42, -0.32, 'metal', 0xd4d3cd);
    const n = Math.max(3, Math.round((b - a) / 0.6));
    for (let i = 0; i <= n; i++) {
      const u = a + 0.04 + (b - a - 0.08) * i / n;
      hstrip(F, -0.95, -0.38, u - 0.04, u + 0.04, y + 0.04, 'metal', 0xb9b7b0);
    }
    hstrip(F, -0.75, -0.58, a, b, y + 0.05, 'metal', 0xc8c6bf);
  };
  PISOS.forEach(([y0, y1], f) => {
    win(A, G, 2.45, 9.25, y0, y1, [0, 0.23, 0.45, 0.64, 0.82, 1], 1, f);
    win(B, G, 2.95, 5.2, y0, y1, [0, 0.5, 1], 1, f + 3);
    win(B, G, 23.2, 26.55, y0, y1, [0, 0.33, 0.66, 1], 1, f + 1);
    if (f < 2) {
      parasol(A, 2.42, 9.35, y1 + 0.6);
      parasol(B, 2.82, 5.6, y1 + 0.6);
      parasol(B, 22.8, 26.58, y1 + 0.6);
    }
  });
  // recessed strip windows of the first upper floor, under the curved volumes
  win(A, G, 10.9, 27, 4.2, 6.4, eq(15), 2, 2);
  win(B, G, 7, 22.2, 4.2, 6.4, eq(12), 2, 5);

  // slim ledge above the shops
  bx(A, 2.4, 30.1, 3.42, 3.5, -1, -0.65, 'metal', 0x9c978c);
  bx(B, 2.8, 26.6, 3.42, 3.5, -1, -0.65, 'metal', 0x9c978c);

  // ---- vertical louvre strip at the right end ----
  strip(A, -0.98, 28.5, 30.1, 3.55, PY, 'metal', 0x55565a);
  for (let i = 0; i < 40; i++) {
    const y = 3.6 + i * 0.234;
    cuad(P(A, 30.1, y, -0.86), P(A, 28.5, y, -0.86), P(A, 28.5, y + 0.17, -0.97), P(A, 30.1, y + 0.17, -0.97), 'metal', 0xa3a5a6);
  }
  strip(A, -0.85, 28.45, 28.53, 3.55, PY, 'metal', 0x8d8f90);

  // ---- round columns ----
  const columna = (F, u, w, r) => {
    const o = P(F, u, 0, w), n = 14;
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const x0 = o[0] + r * Math.cos(a), z0 = o[2] + r * Math.sin(a), x1 = o[0] + r * Math.cos(b), z1 = o[2] + r * Math.sin(b);
      cuad([x1, 0, z1], [x0, 0, z0], [x0, 6.62, z0], [x1, 6.62, z1], 'concreto', 0xb5ab99);
    }
  };
  columna(A, 19.3, 1.05, 0.42);
  columna(B, 16.9, 1.2, 0.42);

  // ---- ground floor, right street front ----
  shop(A, -0.96, 2.5, 9.1, 0.05, 2.65, 4, OSC);
  bx(A, 2.45, 9.15, 2.62, 3.22, -1, -0.88, 'liso', ROJO);
  oxxo(A, 5.9);
  // promotional poster
  strip(A, -0.89, 2.6, 5, 0.15, 2.5, 'liso', 0x15164a);
  disco(A, 3.8, 1.35, 0.78, -0.88, 0, 2 * Math.PI, 0x2b3fa8);
  disco(A, 3.8, 1.42, 0.5, -0.87, 0, 2 * Math.PI, 0xf4f4f4);
  disco(A, 3.8, 1.58, 0.33, -0.86, 0, Math.PI, 0xd0202e);
  disco(A, 3.8, 1.27, 0.33, -0.86, Math.PI, 2 * Math.PI, 0x1d4fc0);
  texto(A, 'PEPSI', 3.8, 1.36, 0.14, -0.85, 0x14215c, 0.75);
  strip(A, -0.87, 3.1, 4.5, 0.4, 0.68, 'liso', 0xd98a3c);
  strip(A, -0.87, 3, 4.6, 2.18, 2.38, 'liso', 0xf0d24a);
  strip(A, -0.89, 6.9, 7.8, 1.1, 2.4, 'liso', 0x3f9d78);
  strip(A, -0.88, 7.05, 7.65, 1.8, 2.2, 'liso', 0xd9e6c8);

  bx(A, 10.95, 14, 2.62, 3.22, -1, -0.88, 'liso', ROJO);
  shop(A, -0.96, 11, 14, 0.05, 2.65, 2, TIENDA);
  shop(A, -0.96, 14, 17.1, 0.05, 3.2, 2, OSC);
  puerta(A, 17.1, 19, 3.2, OSC);
  strip(A, -0.89, 14.95, 16.05, 1.75, 2.65, 'liso', 0x1c1c1e);
  texto(A, 'SE', 15.2, 2.36, 0.19, -0.88, 0xffffff, 0.32);
  texto(A, 'VENDE', 15.68, 2.36, 0.19, -0.88, 0xffffff, 0.62);
  strip(A, -0.88, 15.05, 15.95, 2.1, 2.2, 'liso', 0xe05050);
  strip(A, -0.88, 15.05, 15.95, 1.88, 1.98, 'liso', 0xe05050);
  strip(A, -0.89, 16.12, 16.9, 1.75, 2.65, 'liso', 0x3fae49);

  puerta(A, 21.2, 23, 3.2, TIENDA);
  shop(A, -0.96, 23, 27, 0.05, 3.2, 3, TIENDA);
  shop(A, -0.96, 28.5, 30.08, 0.05, 3.3, 1, TIENDA);

  // ---- ground floor, left street front ----
  puerta(B, 2.9, 5.2, 2.65, OSC);
  bx(B, 2.85, 5.25, 2.62, 3.22, -1, -0.88, 'liso', ROJO);
  oxxo(B, 4.05);
  shop(B, -0.96, 6.9, 9.4, 0.05, 2.65, 2, OSC);
  bx(B, 6.85, 9.4, 2.62, 3.22, -1, -0.88, 'liso', ROJO);
  strip(B, -0.89, 7, 8.05, 1.2, 2.55, 'liso', 0xc92a25);
  disco(B, 7.52, 2.15, 0.28, -0.88, 0, 2 * Math.PI, 0xe9a24a);
  texto(B, 'PIZZA', 7.52, 1.35, 0.3, -0.87, 0xffffff, 0.95);
  bx(B, 9.4, 14.1, 2.62, 3.22, -1, -0.86, 'liso', 0x1d1d1f);
  texto(B, 'BANCOLOMBIA', 11.6, 2.79, 0.26, -0.84, 0xffffff, 2.5);
  for (let i = 0; i < 3; i++) // bank emblem
    cuad(P(B, 13.32, 2.78 + i * 0.1, -0.84), P(B, 13.0, 2.84 + i * 0.1, -0.84),
         P(B, 13.0, 2.9 + i * 0.1, -0.84), P(B, 13.32, 2.84 + i * 0.1, -0.84), 'liso', 0xffffff);
  shop(B, -0.96, 9.4, 11, 0.05, 2.65, 1, 0x5b8077);
  puerta(B, 11, 12.6, 2.65, OSC);
  shop(B, -0.96, 12.6, 14.05, 0.05, 2.65, 1, 0x5b8077);
  // coloured waves on the bank glazing
  [[9.5, 10.9], [12.7, 13.95]].forEach(([a, b]) => {
    [0xe08a3a, 0x4aa56a, 0x4a86c0].forEach((c, i) => {
      const y = 0.55 + i * 0.28;
      cuad(P(B, a, y, -0.93), P(B, b, y + 0.45, -0.93), P(B, b, y + 0.63, -0.93), P(B, a, y + 0.18, -0.93), 'liso', c);
    });
  });
  shop(B, -0.96, 15.1, 20.2, 0.05, 3.2, 4, TIENDA);
  shop(B, -0.96, 21.2, 22.7, 0.05, 3.2, 1, TIENDA);
  shop(B, -0.96, 23.3, 26.5, 0.05, 3.2, 2, TIENDA);

  // security camera on the corner pillar
  bx(B, 0.5, 0.62, 4.0, 4.1, -0.02, 0.09, 'metal', 0xe4e4e2);
  bx(B, 0.46, 0.66, 3.82, 4.0, 0.0, 0.1, 'liso', 0xd8d8d6);

  // ---- inferred right side and back (bays >= tapa are covered by the rear wing up to 7 m) ----
  const lateral = (F, L, seed, tapa) => {
    const n = 4, m = 2.6, paso = (L - 2 * m) / n;
    for (let i = 0; i < n; i++) {
      const a = m + i * paso + 0.7, b = m + (i + 1) * paso - 0.7;
      PISOS.forEach(([y0, y1], f) => {
        if (i >= tapa && f === 0) return;
        win(F, 0.05, a, b, y0, y1, eq(4), 2, seed + i + f);
        bx(F, a - 0.1, b + 0.1, y0 - 0.12, y0, -0.05, 0.14, 'concreto', CON2);
      });
      if (i >= tapa) continue;
      if (i === 1) {
        strip(F, 0.06, a, a + 2.4, 0.02, 2.7, 'metal', 0x70757a);
        for (let k = 1; k < 9; k++) strip(F, 0.075, a, a + 2.4, k * 0.3, k * 0.3 + 0.03, 'metal', 0x54585c);
      } else shop(F, 0.05, a, b, 1.2, 2.9, 3, 0x4d6d64);
    }
    for (const y of [3.4, 6.9, 10.3]) strip(F, 0.055, 1, L, y, y + 0.04, 'liso', JUNTA);
  };
  lateral(D, D.L, 2, 9);
  lateral(E, E.L, 4, 2);

  // ---- inferred low rear wing: two storeys, following the lot outline to the back ----
  const RT = 6.6, RP = 7;
  const contorno = [[15.2, 32], [14.3, 38.9], [1.4, 63.1], [17.1, 71.8], [0.4, 104], [2.7, 112.4],
    [30.1, 109.3], [54.1, 111.6], [54.1, 93.7], [44.9, 93.7], [43.7, 46], [29, 38.5]];
  for (let i = 0; i + 1 < contorno.length; i++) {
    const F = fac(contorno[i], contorno[i + 1]);
    F.n = [-F.d[1], F.d[0]]; F.rev = false;
    strip(F, 0, 0, F.L, 0, RP, 'concreto', CON);
    strip(F, -0.25, 0, F.L, RT, RP, 'concreto', CON2);
    hstrip(F, -0.25, 0, 0, F.L, RP, 'concreto', CON2);
    if (F.L < 10) continue;
    const a = 1.6, b = F.L - 1.6, n = Math.max(2, Math.round((b - a) / 6));
    [[1.1, 2.9], [4.2, 6]].forEach(([y0, y1], f) => {
      strip(F, 0.03, a, b, y0, y1, 'vidrio', VID[(i + f * 3) % 7]);
      strip(F, 0.06, a, b, y0, y0 + 0.08, 'metal', MARCO);
      strip(F, 0.06, a, b, y1 - 0.08, y1, 'metal', MARCO);
    });
    for (let k = 0; k <= n; k++) {
      const u = a + (b - a) * k / n;
      strip(F, 0.08, u - 0.2, u + 0.2, 0, RT, 'concreto', CON2);
    }
  }
  // flat roof of the rear wing, split into convex pieces
  [
    [[15.2, 32], [14.3, 38.9], [21, 38.75], [29, 38.5]],
    [[14.3, 38.9], [29, 42.45], [43.7, 46], [29, 38.5]],
    [[14.3, 38.9], [1.4, 63.1], [44.13, 63.1], [43.7, 46]],
    [[1.4, 63.1], [17.1, 71.8], [44.35, 71.8], [44.13, 63.1]],
    [[17.1, 71.8], [5.74, 93.7], [44.9, 93.7], [44.35, 71.8]],
    [[5.74, 93.7], [0.4, 104], [30.1, 104], [30.1, 93.7]],
    [[0.4, 104], [2.7, 112.4], [30.1, 109.3], [30.1, 104]],
    [[30.1, 93.7], [30.1, 109.3], [54.1, 111.6], [54.1, 93.7]]
  ].forEach(q => {
    const v = q.map(p => [p[0], RT, p[1]]);
    cuad(v[0], v[1], v[2], v[3], 'concreto', 0x85827b);
  });
  // rooftop equipment on the rear wing
  caja(24, 27, RT - 0.02, 7.9, 56, 58.5, 'metal', 0xb4b8b8);
  caja(28, 31, RT - 0.02, 7.9, 80, 82.5, 'metal', 0xb4b8b8);
  caja(33, 36, RT - 0.02, 7.9, 100, 102.5, 'metal', 0xb4b8b8);

  // ---- roof plant, set well back from the street ----
  bx(A, 13, 19, ROOF - 0.02, 16, -19, -14, 'concreto', CON2);
  strip(A, -13.96, 15.2, 16.2, ROOF, 15.9, 'metal', 0x6d7276);
  for (let i = 0; i < 3; i++) {
    bx(A, 21.5 + i * 2.3, 23.1 + i * 2.3, ROOF - 0.02, 15, -18, -16.7, 'metal', 0xb4b8b8);
    hstrip(A, -17.8, -16.9, 21.8 + i * 2.3, 22.8 + i * 2.3, 15.01, 'metal', 0x4a4e50);
  }
}
