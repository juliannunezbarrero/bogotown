export const medidas = { ancho: 64.1, fondo: 125.9, alto: 18.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9694b, BR2 = 0x8c5239, GR = 0x92959a, GRL = 0xb0b1ae, TEJA = 0x9e6245;
  const MARCO = 0x4a4642, HIERRO = 0x55524d;
  const VID = [0x46545c, 0x9fabae, 0x3a474f, 0x5a6a70, 0xb4bbb9, 0x414e56, 0x7f8d92];
  const H = 14.3, FL = 2.75, NF = 5;
  let nv = 0;

  // Oblique frame: s along the long street facade (from the right corner), t into the lot
  const P = (s, t, y) => [48.8 - 0.806 * s + 0.592 * t, y, 0.592 * s + 0.806 * t];

  // Wall from A to B, in (s,t); o = outward offset
  const muro = (A, B) => {
    const ds = B[0] - A[0], dt = B[1] - A[1], L = Math.sqrt(ds * ds + dt * dt);
    const es = ds / L, et = dt / L;
    return { L, f: (a, y, o) => P(A[0] + es * a + et * o, A[1] + et * a - es * o, y) };
  };
  const q = (w, a0, a1, y0, y1, o, m, c) =>
    cuad(w.f(a0, y0, o), w.f(a1, y0, o), w.f(a1, y1, o), w.f(a0, y1, o), m, c);
  const lado = (w, a, y0, y1, o0, o1, m, c) =>
    cuad(w.f(a, y0, o0), w.f(a, y0, o1), w.f(a, y1, o1), w.f(a, y1, o0), m, c);
  const plano = (w, a0, a1, y, o0, o1, m, c) =>
    cuad(w.f(a0, y, o0), w.f(a1, y, o0), w.f(a1, y, o1), w.f(a0, y, o1), m, c);
  const bloque = (w, a0, a1, y0, y1, o0, o1, m, c) => {
    q(w, a0, a1, y0, y1, o1, m, c);
    lado(w, a0, y0, y1, o0, o1, m, c);
    lado(w, a1, y0, y1, o0, o1, m, c);
    plano(w, a0, a1, y1, o0, o1, m, c);
    plano(w, a0, a1, y0, o0, o1, m, c);
  };
  const win = (w, a0, a1, y0, y1, o, n) => {
    q(w, a0, a1, y0, y1, o + 0.04, 'metal', MARCO);
    const g = 0.08, an = (a1 - a0 - g) / n, col = VID[(nv * 5 + Math.floor(nv / 7)) % 7];
    nv++;
    for (let i = 0; i < n; i++)
      q(w, a0 + g + i * an, a0 + (i + 1) * an, y0 + g, y1 - g, o + 0.07, 'vidrio', col);
  };
  const columna = (w, a0, a1, n) => {
    for (let k = 0; k < NF; k++) win(w, a0, a1, k * FL + 0.9, k * FL + 2.4, 0, n);
  };
  const prisma = (pts, y0, ys, m, c, ct) => {
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4, A = pts[i], B = pts[j];
      cuad(P(A[0], A[1], y0), P(B[0], B[1], y0), P(B[0], B[1], ys[j]), P(A[0], A[1], ys[i]), m, c);
    }
    cuad(...pts.map((p, i) => P(p[0], p[1], ys[i])), 'concreto', ct);
  };
  const tejado = (pts, y0, y1, f) => {
    let cs = 0, ct = 0;
    pts.forEach(p => { cs += p[0] / 4; ct += p[1] / 4; });
    const top = pts.map(p => [p[0] + (cs - p[0]) * f, p[1] + (ct - p[1]) * f]);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(P(pts[i][0], pts[i][1], y0), P(pts[j][0], pts[j][1], y0),
           P(top[j][0], top[j][1], y1), P(top[i][0], top[i][1], y1), 'liso', TEJA);
    }
    cuad(...top.map(p => P(p[0], p[1], y1)), 'liso', TEJA);
  };

  // ---------- Outline ----------
  const Q = [[0.6, 23.0], [-2.7, 18.7], [5.2, 15.1], [5.45, 8.9], [-1.8, 8.9], [0.15, 0.15],
    [57.7, 0.15], [59.9, 8.75], [52.0, 8.75], [51.95, 15.35], [75.9, 21.5], [77.0, 47.8],
    [75.7, 100.3], [55.0, 100.3], [56.0, 71.8], [56.1, 23.4]];
  const W = Q.map((p, i) => muro(p, Q[(i + 1) % Q.length]));
  const conModulo = { 5: 1, 10: 1, 11: 1 };
  W.forEach((w, i) => {
    if (!conModulo[i]) {
      const gris = i === 2 || i === 8;
      q(w, 0, w.L, 0, H, 0, gris ? 'concreto' : 'ladrillo', gris ? GR : BR);
    }
    if (i < 12) { // light concrete eave
      q(w, 0, w.L, H - 0.3, H + 0.05, 0.2, 'concreto', GRL);
      plano(w, 0, w.L, H + 0.05, -0.3, 0.2, 'concreto', GRL);
      plano(w, 0, w.L, H - 0.3, 0, 0.2, 'concreto', GRL);
    }
  });

  // Roof deck
  const cub = (...p) => cuad(...p.map(a => P(a[0], a[1], H - 0.05)), 'concreto', 0x86827b);
  cub(Q[5], [5.45, 0.15], [5.45, 8.9], Q[4]);
  cub([5.45, 0.15], [52, 0.15], [52, 23.35], [5.45, 23.0]);
  cub(Q[1], Q[2], [5.45, 23.0], Q[0]);
  cub([52, 0.15], Q[6], Q[7], Q[8]);
  cub(Q[9], [56.1, 16.42], Q[15], [51.95, 23.35]);
  cub([56.1, 16.42], Q[10], Q[11], [56.1, 47.8]);
  cub([56.1, 47.8], Q[11], [76.41, 71.8], Q[14]);
  cub(Q[14], [76.41, 71.8], Q[12], Q[13]);

  // ---------- Facade module: windows / glazed bay / balcony / pier / balcony / bay / windows ----------
  const modulo = (w, b, k, barras) => {
    const x = a => b + a * k;
    q(w, x(0), x(7.6), 0, H, 0, 'ladrillo', BR);
    q(w, x(21.1), x(28.77), 0, H, 0, 'ladrillo', BR);
    [[1.9, 3.5], [4.9, 6.5], [22.3, 23.9], [25.3, 26.9]].forEach(c => columna(w, x(c[0]), x(c[1]), 2));
    // recess
    q(w, x(7.6), x(21.1), 0, H, -1.5, 'ladrillo', BR2);
    lado(w, x(7.6), 0, H, -1.5, 0, 'ladrillo', BR);
    lado(w, x(21.1), 0, H, -1.5, 0, 'ladrillo', BR);
    q(w, x(7.6), x(21.1), 13.5, H, 0, 'concreto', GR);
    plano(w, x(7.6), x(21.1), 13.5, -1.5, 0, 'concreto', GR);
    // central brick pier
    q(w, x(13.5), x(15.2), 0, H, 0.05, 'ladrillo', BR);
    lado(w, x(13.5), 0, H, -1.5, 0.05, 'ladrillo', BR);
    lado(w, x(15.2), 0, H, -1.5, 0.05, 'ladrillo', BR);
    // grey glazed bays with their column
    [[7.6, 9.7, 9.7, 10.1], [19.0, 21.1, 18.6, 19.0]].forEach(c => {
      q(w, x(c[0]), x(c[1]), 0, H, -0.2, 'concreto', GR);
      for (let f = 0; f < NF; f++)
        win(w, x(c[0] + 0.15), x(c[1] - 0.15), f * FL + 0.4, f * FL + 2.5, -0.2, 2);
      q(w, x(c[2]), x(c[3]), 0, H, 0.2, 'concreto', GR);
      lado(w, x(c[2]), 0, H, -1.5, 0.2, 'concreto', GR);
      lado(w, x(c[3]), 0, H, -1.5, 0.2, 'concreto', GR);
    });
    // balconies
    [[10.1, 13.5], [15.2, 18.6]].forEach(c => {
      const a0 = x(c[0]), a1 = x(c[1]);
      for (let f = 0; f < NF; f++) {
        const y = f * FL, yb = f ? y - 0.35 : 0, yt = y + 0.2;
        q(w, a0, a1, yb, yt, 0.35, 'concreto', GRL);
        plano(w, a0, a1, yt, -1.5, 0.35, 'concreto', GR);
        if (f) plano(w, a0, a1, yb, -1.5, 0.35, 'concreto', GR);
        lado(w, a0, yb, yt, 0, 0.35, 'concreto', GRL);
        lado(w, a1, yb, yt, 0, 0.35, 'concreto', GRL);
        win(w, a0 + 0.5, a1 - 0.5, yt, y + 2.4, -1.5, 2);
        q(w, a0, a1, yt + 0.85, yt + 0.92, 0.3, 'metal', HIERRO);
        for (let i = 0; i < barras; i++) {
          const a = a0 + (a1 - a0 - 0.04) * i / (barras - 1);
          q(w, a, a + 0.04, yt, yt + 0.86, 0.3, 'metal', HIERRO);
        }
      }
    });
  };
  const m5 = W[5].L / 2 / 28.77;
  modulo(W[5], 0, m5, 10);
  modulo(W[5], W[5].L / 2, m5, 10);
  modulo(W[10], 0, W[10].L / 28.77, 6);
  const m11 = W[11].L / 2 / 28.77;
  modulo(W[11], 0, m11, 4);
  modulo(W[11], W[11].L / 2, m11, 4);

  // ---------- Ends and notches ----------
  columna(W[0], 3.2, 4.0, 1);
  columna(W[1], 1.5, 3.2, 2);
  columna(W[1], 5.6, 7.3, 2);
  columna(W[2], 2.4, 3.6, 1);
  columna(W[3], 3.0, 4.0, 1);
  columna(W[4], 0.9, 1.9, 1);
  columna(W[4], 5.3, 6.9, 2);
  columna(W[6], 1.5, 3.0, 2);
  columna(W[6], 6.2, 7.2, 1);
  columna(W[7], 3.2, 4.4, 1);
  for (let f = 1; f < NF; f++) win(W[8], 2.5, 4.1, f * FL + 0.9, f * FL + 2.4, 0, 2);
  [[2.2, 3.9], [6.6, 8.3], [13.6, 15.3], [19.6, 21.2]].forEach(c => columna(W[9], c[0], c[1], 2));
  // sheltered entrance in the notch
  win(W[8], 2.0, 4.6, 0.05, 2.4, 0, 2);
  bloque(W[8], 1.6, 5.0, 2.5, 2.75, 0, 1.1, 'concreto', GRL);

  // vertical toothed-brick joints and corner downpipe
  [[1, 4.4], [4, 0.35], [4, 8.3], [6, 0.5], [6, 8.3], [9, 11.3], [9, 17.3], [9, 24.0]].forEach(c =>
    q(W[c[0]], c[1], c[1] + 0.22, 0, H - 0.3, 0.05, 'ladrillo', 0x6f3f2d));
  bloque(W[5], 0.3, 0.42, 0, H - 0.3, 0, 0.12, 'metal', 0xc2b3a0);

  // ---------- Rear and courtyard sides ----------
  [[12, 5], [13, 6], [14, 11], [15, 13]].forEach(c => {
    const w = W[c[0]], paso = w.L / c[1];
    for (let i = 0; i < c[1]; i++) {
      const a = (i + 0.5) * paso;
      columna(w, a - 0.85, a + 0.85, 1);
    }
  });

  // ---------- Attics, penthouses and tiled roofs ----------
  const Y0 = H - 0.05;
  const atico = (pts, y1, caras, paneles) => {
    prisma(pts, Y0, [y1, y1, y1, y1], 'concreto', GR, GR);
    caras.forEach((i, k) => {
      const w = muro(pts[i], pts[(i + 1) % 4]);
      win(w, 0.15, w.L - 0.15, H + 0.4, y1 - 0.25, 0, paneles[k]);
    });
    tejado(pts, y1, y1 + 1.3, 0.85);
  };
  const torre = (pts, y1) => {
    prisma(pts, Y0, [y1, y1, y1, y1], 'ladrillo', BR, GRL);
    const w = muro(pts[0], pts[1]);
    win(w, 0.9, w.L - 0.9, H + 0.35, y1 - 0.35, 0, 2);
    q(w, 0.9, w.L - 0.9, H + 1.2, H + 1.27, 0.14, 'metal', HIERRO);
    for (let i = 0; i < 9; i++) {
      const a = 0.9 + (w.L - 1.84) * i / 8;
      q(w, a, a + 0.04, H + 0.35, H + 1.2, 0.14, 'metal', HIERRO);
    }
    bloque(w, 0, w.L, y1 - 0.2, y1 + 0.05, -0.2, 0.12, 'concreto', GRL);
  };
  // right end
  atico([[-2.6, 18.75], [1.25, 17.0], [1.4, 22.9], [0.65, 22.9]], 16.6, [0, 3], [4, 4]);
  torre([[1.3, 16.92], [5.15, 15.17], [5.4, 21], [1.4, 21]], 17.2);
  // left end of the street wing
  atico([[53.2, 2.6], [58.2, 2.6], [59.7, 8.65], [53.2, 8.65]], 16.8, [0, 1, 2], [4, 5, 5]);
  // oblique face by the entrance
  const e = (a, d) => [51.95 + 0.9685 * a - 0.2487 * d, 15.35 + 0.2487 * a + 0.9685 * d];
  atico([e(0.1, 0.05), e(11, 0.05), e(11, 7), e(0.1, 7)], 16.6, [0, 3], [8, 5]);
  torre([e(11.8, 0.05), e(17, 0.05), e(17, 6), e(11.8, 6)], 17.2);

  // pitched clay-tile roofs
  tejado([[0.3, 0.4], [6.2, 0.4], [6.2, 8.6], [-1.4, 8.6]], H, 16.4, 0.92);
  tejado([[6.4, 0.5], [49.5, 0.5], [49.5, 22.8], [6.4, 22.8]], H, 17.3, 0.72);
  tejado([[69.2, 21], [75.6, 22.2], [76.2, 34.5], [69.2, 34.5]], H, 17.0, 0.9);
  tejado([[57, 40], [76.2, 40], [75.4, 99.8], [57, 99.8]], H, 17.3, 0.75);

  // brick shaft with a slanted top on the side wing
  prisma([[71, 35.2], [75.4, 35.2], [75.4, 38.8], [71, 38.8]], Y0,
    [18.8, 17.6, 17.6, 18.8], 'ladrillo', BR, TEJA);
}
