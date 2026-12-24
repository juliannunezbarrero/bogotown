export const medidas = { ancho: 47, fondo: 34.8, alto: 28.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d3cf, BLANCO2 = 0xc6c7c4, BLANCO3 = 0xdcdcd8, JUNTA = 0x6d7072;
  const GRANITO = 0x2b2a2b, GRANITO2 = 0x3a3939, NEGRO = 0x17191b;
  const FASCIA = 0xe9e8e3, MADERA = 0x9a7446, MADERA2 = 0x5f4629, METAL = 0x8d9396;
  const VIDRIOS = [0x56636d, 0x4b5862, 0x627079, 0x505c65, 0x6d7981];
  const Y1 = 7.2, YR = 26.5, YP = 27.3;          // base of white volume, roof deck, parapet
  const PASO = 4.65, VW = 2.7, FH = 3.2, VH = 2.2, V0 = 8.1;

  // The four walls follow the real, slightly oblique outline of the lot
  const muro = (P, Q) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return { L, pt: (a, y, o) => [P[0] + ux * a + uz * o, y, P[1] + uz * a - ux * o] };
  };
  const A = [0.6, 5.75], B = [46.85, 0.15], C = [45.9, 34.7], D = [0.1, 34.7];
  const F = muro(A, B), R = muro(B, C), T = muro(C, D), I = muro(D, A);

  const q = (w, a0, a1, y0, y1, o, mat, col) =>
    cuad(w.pt(a0, y0, o), w.pt(a1, y0, o), w.pt(a1, y1, o), w.pt(a0, y1, o), mat, col);
  const blk = (w, a0, a1, y0, y1, o0, o1, mat, col) => {
    q(w, a0, a1, y0, y1, o1, mat, col);
    q(w, a0, a1, y0, y1, o0, mat, col);
    for (const a of [a0, a1])
      cuad(w.pt(a, y0, o0), w.pt(a, y0, o1), w.pt(a, y1, o1), w.pt(a, y1, o0), mat, col);
    for (const y of [y0, y1])
      cuad(w.pt(a0, y, o0), w.pt(a1, y, o0), w.pt(a1, y, o1), w.pt(a0, y, o1), mat, col);
  };

  // ---------- Core ----------
  caja(4.2, 45.4, 0, YR, 9, 34.4, 'liso', 0x3a3b3c);

  // ---------- White panelled volume ----------
  const fachada = (w, a0, a1, n, margen) => {
    const luz = n * PASO - (PASO - VW);
    const s0 = a0 + (margen === undefined ? (a1 - a0 - luz) / 2 : margen);
    q(w, a0, a1, Y1, YR, 0, 'liso', BLANCO);
    blk(w, a0, a1, YR, YP, -0.3, 0, 'liso', BLANCO);
    const g = (PASO - VW) / 2;
    // slightly different stone panels
    for (let i = 0; i <= n; i++) for (let j = 0; j < 6; j++) {
      const k = (i * 7 + j * 5) % 4;
      if (k > 1) continue;
      const s = s0 + i * PASO - g, y = V0 + j * FH;
      if (s < a0 || s + g > a1) continue;
      q(w, s, s + g, y, y + VH, 0.015, 'liso', k ? BLANCO2 : BLANCO3);
    }
    // joints
    const vert = a => { if (a > a0 + 0.1 && a < a1 - 0.1) q(w, a - 0.02, a + 0.02, Y1, YP, 0.03, 'liso', JUNTA); };
    vert(s0 - g);
    for (let i = 0; i < n; i++) {
      const s = s0 + i * PASO;
      vert(s); vert(s + VW); vert(s + VW + g);
    }
    for (let j = 0; j < 6; j++) {
      const y = V0 + j * FH;
      for (const h of [y, y + VH / 2, y + VH]) q(w, a0, a1, h - 0.02, h + 0.02, 0.03, 'liso', JUNTA);
    }
    // square windows, almost flush, with a thin dark frame
    for (let i = 0; i < n; i++) for (let j = 0; j < 6; j++) {
      const s = s0 + i * PASO, y = V0 + j * FH;
      q(w, s, s + VW, y, y + VH, 0.055, 'metal', 0x2c3135);
      q(w, s + 0.06, s + VW - 0.06, y + 0.06, y + VH - 0.06, 0.08, 'vidrio', VIDRIOS[(i * 3 + j * 2 + i * j) % 5]);
    }
  };
  const N = 2.9; // corner notch
  fachada(F, N, F.L, 9);
  fachada(R, 0, R.L, 7);
  fachada(T, 0, T.L, 9);
  fachada(I, 0, I.L - N, 5, 1.75);

  // ---------- Notched corner: black granite and glazed slot ----------
  const f0 = F.pt(N, 0, 0), l0 = I.pt(I.L - N, 0, 0), k0 = F.pt(N, 0, -N);
  const en = (p, y) => [p[0], y, p[2]];
  const mez = (p, r, t) => [p[0] + (r[0] - p[0]) * t, 0, p[2] + (r[2] - p[2]) * t];
  const c1 = mez(f0, k0, 0.62), c2 = mez(l0, k0, 0.62);
  const lam = (p, r, y0, y1, m, c) => cuad(en(p, y0), en(r, y0), en(r, y1), en(p, y1), m, c);
  lam(f0, k0, Y1, YP, 'liso', GRANITO2);
  lam(l0, k0, Y1, YP, 'liso', GRANITO2);
  lam(c1, c2, Y1, 28, 'vidrio', 0x8b979d);
  for (const t of [0.02, 0.5, 0.98]) {
    const m = mez(c1, c2, t);
    caja(m[0] - 0.05, m[0] + 0.05, Y1, 28, m[2] - 0.05, m[2] + 0.05, 'metal', METAL);
  }
  // glazed lantern with cap over the slot
  caja(k0[0] - 0.5, k0[0] + 2.8, YR, 28, k0[2] - 0.5, k0[2] + 2.8, 'liso', 0xa9adae);
  caja(k0[0] - 1.7, k0[0] + 3, 28, 28.3, k0[2] - 1.7, k0[2] + 3, 'metal', 0xa4a9ab);
  cuad([k0[0] - 1.7, 27.99, k0[2] - 1.7], [k0[0] + 3, 27.99, k0[2] - 1.7],
       [k0[0] + 3, 27.99, k0[2] + 3], [k0[0] - 1.7, 27.99, k0[2] + 3], 'metal', 0x8f9597);

  // ---------- Roof deck and soffit ----------
  const b = [B[0], 0, B[1]], c = [C[0], 0, C[1]], d = [D[0], 0, D[1]];
  for (const [y, col] of [[YR + 0.02, 0x8b8b87], [Y1 + 0.02, 0x2a2b2c]]) {
    cuad(en(f0, y), en(b, y), en(c, y), en(k0, y), 'concreto', col);
    cuad(en(k0, y), en(c, y), en(d, y), en(l0, y), 'concreto', col);
  }
  caja(19, 30, YR, 28.2, 17, 25, 'concreto', 0xb4b4af);
  for (let i = 0; i < 3; i++) caja(33 + i * 3, 35 + i * 3, YR, 27.7, 20, 22, 'metal', 0x9a9fa1);

  // ---------- Black granite corner base ----------
  blk(F, 0, 5.6, 0, Y1, -5, 0, 'liso', GRANITO);
  blk(I, I.L - 6, I.L, 0, Y1, -1.2, 0, 'liso', GRANITO);
  for (const y of [1.2, 2.4, 3.6, 4.8, 6]) {
    q(F, 0, 5.6, y - 0.015, y + 0.015, 0.02, 'liso', 0x454444);
    q(I, I.L - 6, I.L, y - 0.015, y + 0.015, 0.02, 'liso', 0x454444);
  }
  for (const a of [1.4, 2.8, 4.2]) {
    q(F, a - 0.015, a + 0.015, 0, Y1, 0.02, 'liso', 0x454444);
    q(I, I.L - a - 0.015, I.L - a + 0.015, 0, Y1, 0.02, 'liso', 0x454444);
  }

  // ---------- Main front: recessed mezzanine, fascia, shops ----------
  const FE = F.L - 0.35;
  q(F, 5.6, FE, 4.5, Y1, -1.3, 'vidrio', 0x2a3238);
  for (let i = 0; i <= 18; i++) {
    const a = 5.7 + i * (FE - 5.8) / 18;
    blk(F, a - 0.04, a + 0.04, 4.5, Y1, -1.3, -1.2, 'metal', NEGRO);
  }
  q(F, 5.6, FE, 6.75, Y1, -1.22, 'liso', NEGRO);
  blk(F, 5.6, F.L, 3.1, 4.5, -1.4, 0, 'liso', FASCIA);
  q(F, 5.6, F.L, 3.1, 3.17, 0.02, 'metal', 0x77797a);
  q(F, 5.6, F.L, 4.43, 4.5, 0.02, 'metal', 0x9a9c9c);

  // timber screens at the left end
  q(F, 5.6, 11.3, 0, 3.1, -1.0, 'liso', MADERA2);
  for (let i = 0; i <= 8; i++) {
    const a = 5.75 + i * 0.68;
    blk(F, a - 0.06, a + 0.06, 0, 3.1, -1.0, -0.82, 'liso', i % 2 ? MADERA2 : MADERA);
  }
  for (let j = 1; j < 11; j++) q(F, 5.6, 11.3, j * 0.28, j * 0.28 + 0.07, -0.95, 'liso', 0x7d6039);

  // shop glazing
  q(F, 11.3, FE, 0, 3.1, -1.0, 'vidrio', 0x3a464c);
  q(F, 11.3, FE, 0, 0.15, -0.96, 'liso', 0x4a4a48);
  for (let i = 0; i <= 20; i++) {
    const a = 11.4 + i * (FE - 11.5) / 20;
    blk(F, a - 0.035, a + 0.035, 0, 3.1, -1.0, -0.9, 'metal', 0x2a2d2f);
  }
  q(F, 11.3, FE, 2.5, 2.56, -0.93, 'metal', 0x2a2d2f);
  for (const [a, w, col] of [[11.3, 0.25, GRANITO], [20.7, 0.55, 0xdad9d4], [29.7, 0.4, 0xdad9d4], [38.2, 0.4, 0xdad9d4], [F.L - 0.8, 0.5, GRANITO]])
    blk(F, a, a + w, 0, 3.1, -1.0, -0.4, 'liso', col);

  // Gymboree window: frosted strip and coloured figures
  q(F, 11.7, 20.5, 1.15, 2.0, -0.88, 'liso', 0x9fb0b2);
  const colores = [0xe98a2c, 0xd5478f, 0x72b043, 0x3f9ec9, 0xe8c13a, 0xe2602f];
  for (let i = 0; i < 6; i++) {
    const a = 12.4 + i * 1.4;
    cuad(F.pt(a, 1.2, -0.85), F.pt(a + 0.35, 1.6, -0.85), F.pt(a, 2.1, -0.85), F.pt(a - 0.35, 1.6, -0.85), 'liso', colores[i]);
  }
  // Royal Caribbean poster
  q(F, 27.6, 29.2, 0.3, 2.3, -0.87, 'liso', 0x6fa3c8);
  // Engel & Voelkers displays
  for (const a of [31.0, 35.3]) {
    blk(F, a, a + 2.4, 0.25, 1.65, -1.0, -0.75, 'liso', 0xe8e6e0);
    q(F, a + 0.8, a + 1.6, 0.75, 1.15, -0.72, 'liso', 0xa93a34);
    q(F, a + 0.15, a + 2.25, 1.35, 1.5, -0.72, 'liso', 0x8f8a80);
  }
  // entrance doors
  for (const a of [18.3, 23.4, 33.75, 41.2]) {
    const p0 = F.pt(a, 0, -0.95), p1 = F.pt(a + 1.3, 0, -0.95);
    ventana('frente', p0[0], p1[0], 0.05, 2.5, p1[2] - 0.04, { vidrio: 0x4d5b62, marco: 0x9a9fa1, nx: 2, ny: 1 });
  }

  // signs, mounted on shallow boxes on the oblique fascia
  const letrero = (a0, a1, y0, y1, texto, fondo, tinta) => {
    const p = F.pt(a0, 0, 0), r = F.pt(a1, 0, 0), z = r[2] - 0.08;
    caja(p[0], r[0], y0, y1, z, p[2] + 0.1, 'liso', fondo);
    aviso('frente', p[0], r[0], y0, y1, z - 0.02, texto, { fondo, tinta });
  };
  const NARANJA = 0xe2694a, AZUL = 0x2356b5;
  q(F, 11.4, 20.7, 3.22, 4.4, 0.04, 'liso', NARANJA);
  for (const a of [17.8, 19.2]) for (const y of [3.55, 3.85])
    q(F, a, a + 1.1, y, y + 0.12, 0.07, 'liso', 0xf5ddd4);
  q(F, 21.2, 29.5, 3.22, 4.4, 0.04, 'liso', AZUL);
  letrero(21.6, 25.6, 3.27, 4.36, 'AVIATUR', AZUL, 0xffffff);
  for (const a of [30.7, 37.4]) {
    q(F, a, a + 0.45, 3.65, 4.05, 0.04, 'liso', 0x35465c);
  }
  q(F, 39.0, 45.6, 3.3, 4.36, 0.04, 'liso', 0x234b38);
  // Porvenir half sun
  for (let i = 0; i < 6; i++) {
    const t0 = Math.PI * i / 6, t1 = Math.PI * (i + 1) / 6, m = 44.6;
    const s = (t, r) => F.pt(m + Math.cos(t) * r, 3.34 + Math.sin(t) * r, 0.07);
    cuad(s(t0, 0.45), s(t0, 0.92), s(t1, 0.92), s(t1, 0.45), 'liso', 0xd9542e);
    cuad(s(t0, 0.02), s(t0, 0.45), s(t1, 0.45), s(t1, 0.02), 'liso', 0xf0a03c);
  }

  // ---------- Left street: timber screens, granite band, dark mezzanine ----------
  const LE = I.L - 6;
  blk(I, 0, 1.6, 0, Y1, -1.4, 0, 'liso', GRANITO);
  q(I, 1.6, LE, 0, 3.0, -1.2, 'liso', NEGRO);
  for (let i = 0; i < 24; i++) {
    const a = 1.85 + i * (LE - 2.1) / 23;
    blk(I, a - 0.09, a + 0.09, 0.3, 3.0, -1.2, -0.85, 'liso', MADERA);
  }
  blk(I, 1.6, LE, 3.0, 4.3, -1.3, -0.05, 'liso', GRANITO);
  q(I, 1.6, LE, 4.3, Y1, -0.7, 'vidrio', 0x2a3238);
  for (let i = 0; i <= 9; i++) {
    const a = 1.7 + i * (LE - 1.8) / 9;
    blk(I, a - 0.04, a + 0.04, 4.3, Y1, -0.7, -0.6, 'metal', NEGRO);
  }
  blk(I, 1.6, LE, 0, 0.16, -1.25, -0.05, 'concreto', 0x8d8b86);
  blk(I, 1.6, LE, 0.16, 0.32, -1.25, -0.4, 'concreto', 0x9a9893);

  // ---------- Right side base ----------
  blk(R, 1.2, R.L, 0, Y1, -1.6, -0.3, 'liso', GRANITO);
  blk(R, 0, 5, 3.1, 4.5, -0.4, 0, 'liso', FASCIA);
  for (let i = 0; i < 7; i++) {
    const a = 2 + i * 4.65;
    q(R, a, a + 3.4, 4.75, 6.8, -0.26, 'metal', NEGRO);
    q(R, a + 0.07, a + 3.33, 4.82, 6.73, -0.23, 'vidrio', 0x36424a);
  }
  q(R, 1.6, 4.8, 0.2, 2.9, -0.26, 'vidrio', 0x3f4c53);

  // ---------- Back base: plain, with service doors ----------
  blk(T, 0, T.L, 0, Y1, -0.6, -0.05, 'liso', GRANITO2);
  q(T, 6, 11, 0, 3.2, 0, 'metal', 0x6f7476);
  for (let j = 1; j < 8; j++) q(T, 6, 11, j * 0.4, j * 0.4 + 0.04, 0.03, 'metal', 0x4e5254);
  q(T, 14, 15.2, 0, 2.3, 0, 'metal', 0x5d6264);
  for (let i = 0; i < 6; i++) {
    const a = 18 + i * PASO;
    q(T, a, a + VW, 4.7, 6.5, 0, 'metal', NEGRO);
    q(T, a + 0.06, a + VW - 0.06, 4.76, 6.44, 0.03, 'vidrio', 0x4b5862);
  }
}
