export const medidas = { ancho: 12.6, fondo: 9.9, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xc6c7c2, GRIS2 = 0xb4b6b2, BLANCO = 0xe6e5df, LADR = 0x9c6148;
  const OSC = 0x2c2e2f, VID = 0x3b4850, CREMA = 0xcfcac0, LOSA = 0x9b9a95;
  const H1 = 2.8, H2 = 5.55, H3 = 8.15;

  // Slightly inset lot outline, walked so the outward side is always known
  const F0 = [0.2, 0.32], F1 = [12.5, 3.58], R = [12.5, 9.8], B = [1.62, 9.8];
  const L3 = [1.62, 7.8], L2 = [1.03, 6.05], L1 = [0.15, 5.0];
  const T0 = [1.7, 0.32 + 1.5 * 3.26 / 12.3], TB = [1.7, 9.8];

  // Tools for a wall running from A to B2: s along it, d outwards
  function muro(A, B2) {
    const dx = B2[0] - A[0], dz = B2[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    const P = (s, y, d) => [A[0] + ux * s + uz * d, y, A[1] + uz * s - ux * d];
    const q = (s0, s1, y0, y1, d, m, c) =>
      cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), m, c);
    const b = (s0, s1, y0, y1, d0, d1, m, c) => {
      q(s0, s1, y0, y1, d1, m, c);
      cuad(P(s0, y1, d0), P(s1, y1, d0), P(s1, y1, d1), P(s0, y1, d1), m, c);
      cuad(P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), m, c);
      cuad(P(s0, y0, d0), P(s0, y1, d0), P(s0, y1, d1), P(s0, y0, d1), m, c);
      cuad(P(s1, y0, d0), P(s1, y1, d0), P(s1, y1, d1), P(s1, y0, d1), m, c);
    };
    const v = (s0, s1, y0, y1, nx, ny, c) => {
      const g = 0.06;
      q(s0, s1, y0, y1, 0.025, 'vidrio', VID);
      b(s0, s1, y0, y0 + g, 0, 0.07, 'metal', c);
      b(s0, s1, y1 - g, y1, 0, 0.07, 'metal', c);
      b(s0, s0 + g, y0, y1, 0, 0.07, 'metal', c);
      b(s1 - g, s1, y0, y1, 0, 0.07, 'metal', c);
      for (let i = 1; i < nx; i++) {
        const s = s0 + (s1 - s0) * i / nx;
        q(s - 0.02, s + 0.02, y0, y1, 0.05, 'metal', c);
      }
      for (let j = 1; j < ny; j++) {
        const y = y0 + (y1 - y0) * j / ny;
        q(s0, s1, y - 0.02, y + 0.02, 0.055, 'metal', c);
      }
    };
    return { L, q, b, v };
  }

  // Solid cores behind the oblique skins
  caja(1.75, 12.4, 0, H2 - 0.05, 3.7, 9.7, 'concreto', GRIS2);
  caja(0.35, 4.5, 0, H2 - 0.05, 1.6, 4.9, 'concreto', GRIS2);
  caja(1.85, 12.4, H2 - 0.05, H3 - 0.05, 3.7, 9.7, 'concreto', GRIS2);

  const frente = muro(F0, F1), der = muro(F1, R), fondo = muro(R, B);
  const iz3 = muro(B, L3), iz2 = muro(L3, L2), iz1 = muro(L2, L1), izq = muro(L1, F0);

  // Two lower storeys
  frente.q(0, frente.L, 0, H2, 0, 'concreto', GRIS);
  der.q(0, der.L, 0, H2, 0, 'concreto', GRIS2);
  fondo.q(0, fondo.L, 0, H2, 0, 'concreto', GRIS2);
  [iz3, iz2, iz1, izq].forEach(w => w.q(0, w.L, 0, H2, 0, 'ladrillo', LADR));

  // Terrace slab
  const M = [(F0[0] + F1[0]) / 2, (F0[1] + F1[1]) / 2];
  const e = (p, y) => [p[0], y, p[1]];
  cuad(e(R, H2), e(F0, H2), e(M, H2), e(F1, H2), 'concreto', LOSA);
  cuad(e(R, H2), e(L2, H2), e(L1, H2), e(F0, H2), 'concreto', LOSA);
  cuad(e(R, H2), e(B, H2), e(L3, H2), e(L2, H2), 'concreto', LOSA);

  // Front openings [s0, s1, y0, y1]
  const altas = [[1.0, 3.0, 3.45, 5.0], [4.1, 6.1, 3.45, 5.0], [7.1, 8.7, 3.45, 5.0], [9.9, 11.9, 3.45, 5.0]];
  const bajas = [[1.0, 3.0, 0.9, 2.35], [9.9, 11.9, 0.9, 2.35]];
  const puerta = [7.3, 8.5, 0, 2.35], garaje = [3.9, 6.5, 0, 2.4];
  const huecos = altas.concat(bajas, [puerta, garaje]);

  // Relief block cladding, staggered
  const filas = 17, alto = (H2 - 0.55) / filas;
  for (let j = 0; j < filas; j++) {
    const y0 = 0.3 + j * alto, y1 = y0 + alto - 0.05;
    if (y1 > H1 - 0.12 && y0 < H1 + 0.12) continue;
    for (let i = 0; i < 22; i++) {
      const s0 = 0.08 + i * 0.57 + (j % 2) * 0.2, s1 = s0 + 0.42;
      if (s1 > frente.L - 0.05) continue;
      let libre = true;
      for (const h of huecos)
        if (s1 > h[0] - 0.1 && s0 < h[1] + 0.1 && y1 > h[2] - 0.1 && y0 < h[3] + 0.1) libre = false;
      if (libre) frente.q(s0, s1, y0, y1, 0.02, 'concreto', (i + j) % 3 ? 0xd4d5d0 : 0xcdcec9);
    }
  }
  frente.b(0, frente.L, 0, 0.26, 0, 0.05, 'concreto', 0x85857f);
  frente.b(0, frente.L, H1 - 0.09, H1 + 0.09, 0, 0.07, 'liso', BLANCO);
  frente.b(0, frente.L, H2 - 0.2, H2, 0, 0.12, 'liso', BLANCO);

  // Dark gridded windows
  altas.forEach(h => {
    frente.v(h[0], h[1], h[2], h[3], 5, 4, OSC);
    frente.b(h[0] - 0.08, h[1] + 0.08, h[2] - 0.1, h[2], 0, 0.13, 'liso', BLANCO);
  });
  // Ground floor windows with security bars
  bajas.forEach(h => {
    frente.v(h[0], h[1], h[2], h[3], 2, 1, BLANCO);
    for (let i = 1; i < 14; i++) {
      const s = h[0] + (h[1] - h[0]) * i / 14;
      frente.q(s - 0.014, s + 0.014, h[2], h[3], 0.1, 'metal', OSC);
    }
    [0.05, 0.5, 0.95].forEach(t => {
      const y = h[2] + (h[3] - h[2]) * t;
      frente.b(h[0], h[1], y - 0.018, y + 0.018, 0, 0.11, 'metal', OSC);
    });
    frente.b(h[0] - 0.08, h[1] + 0.08, h[2] - 0.1, h[2], 0, 0.13, 'liso', BLANCO);
  });
  // Small vent
  frente.b(9.2, 9.5, 2.35, 2.58, 0, 0.05, 'metal', OSC);

  // Entrance door
  frente.b(7.3, 8.5, 0, 2.35, 0, 0.05, 'metal', 0x4a4d4e);
  frente.q(7.42, 8.28, 0.1, 1.95, 0.06, 'metal', 0x343738);
  frente.q(7.42, 8.38, 2.02, 2.28, 0.06, 'vidrio', VID);
  frente.q(7.6, 7.85, 0.6, 1.8, 0.07, 'vidrio', VID);
  frente.b(8.14, 8.19, 0.95, 1.25, 0.06, 0.12, 'metal', 0xb8b8b4);
  frente.b(7.1, 8.7, 2.42, 2.52, 0, 0.28, 'concreto', BLANCO);

  // Garage door
  frente.b(3.9, 6.5, 0, 2.4, 0, 0.05, 'metal', 0x6d7172);
  for (let i = 1; i < 13; i++) {
    const s = 3.9 + i * 0.2;
    frente.b(s - 0.02, s + 0.02, 0.05, 2.0, 0.05, 0.075, 'metal', 0x565a5b);
  }
  frente.q(4.0, 6.4, 2.06, 2.32, 0.06, 'vidrio', VID);

  // Brick left facade: two windows per storey and white bands
  [[0.95, 2.35], [3.75, 5.0]].forEach(y => {
    [[0.4, 1.95], [2.65, 4.2]].forEach(s => {
      izq.v(s[0], s[1], y[0], y[1], 3, 1, BLANCO);
      izq.b(s[0] - 0.06, s[1] + 0.06, y[0] - 0.09, y[0], 0, 0.1, 'concreto', BLANCO);
    });
  });
  iz2.v(0.55, 1.35, 3.75, 5.0, 2, 1, BLANCO);
  iz2.v(0.55, 1.35, 0.95, 2.35, 2, 1, BLANCO);
  [iz3, iz2, iz1, izq].forEach(w => {
    w.b(0, w.L, H1 - 0.1, H1 + 0.1, 0, 0.05, 'concreto', CREMA);
    w.b(0, w.L, H2 - 0.24, H2, 0, 0.09, 'liso', BLANCO);
    w.b(0, w.L, 0, 0.3, 0, 0.04, 'concreto', 0x85857f);
  });

  // White classical balustrade around the terrace
  function balaustrada(w, s0, s1) {
    w.b(s0, s1, H2, H2 + 0.1, -0.14, 0.03, 'liso', BLANCO);
    w.b(s0, s1, H2 + 0.8, H2 + 0.92, -0.16, 0.05, 'liso', BLANCO);
    w.q(s0, s1, H2 + 0.8, H2 + 0.92, -0.16, 'liso', BLANCO);
    const n = Math.max(2, Math.round((s1 - s0) / 0.24));
    for (let i = 0; i < n; i++) {
      const c = s0 + (s1 - s0) * (i + 0.5) / n;
      w.b(c - 0.045, c + 0.045, H2 + 0.1, H2 + 0.8, -0.1, -0.01, 'liso', BLANCO);
      w.b(c - 0.07, c + 0.07, H2 + 0.25, H2 + 0.45, -0.12, 0.01, 'liso', BLANCO);
    }
    [s0, s1 - 0.2].forEach(s => w.b(s, s + 0.2, H2, H2 + 0.98, -0.17, 0.05, 'liso', BLANCO));
  }
  balaustrada(izq, 0, izq.L / 2 + 0.1);
  balaustrada(izq, izq.L / 2 - 0.1, izq.L);
  balaustrada(iz1, 0, iz1.L);
  balaustrada(iz2, 0, iz2.L);
  balaustrada(frente, 0, 1.52);

  // Set-back third storey
  const tf = muro(T0, F1), ti = muro(TB, T0);
  tf.q(0, tf.L, H2, H3, 0, 'concreto', GRIS);
  der.q(0, der.L, H2, H3, 0, 'concreto', GRIS2);
  fondo.q(0, fondo.L, H2, H3, 0, 'concreto', GRIS2);
  ti.q(0, ti.L, H2, H3, 0, 'liso', CREMA);
  [[0.7, 2.3], [3.2, 4.8], [5.8, 7.4], [8.6, 10.4]].forEach(s => {
    tf.v(s[0], s[1], 6.35, 7.65, 3, 2, OSC);
    tf.b(s[0] - 0.06, s[1] + 0.06, 6.26, 6.35, 0, 0.11, 'liso', BLANCO);
  });
  // Terrace glazing
  ti.v(4.6, 6.4, 6.3, 7.7, 3, 1, BLANCO);
  ti.v(6.8, 8.6, H2 + 0.05, 7.7, 3, 1, BLANCO);
  ti.v(2.2, 3.8, 6.3, 7.7, 2, 1, BLANCO);

  // Rear windows
  [[1.2, 2.8], [4.6, 6.2], [8.0, 9.6]].forEach(s => {
    [[0.95, 2.3], [3.7, 5.0], [6.4, 7.6]].forEach(y => fondo.v(s[0], s[1], y[0], y[1], 2, 1, BLANCO));
  });
  fondo.b(0, fondo.L, H1 - 0.08, H1 + 0.08, 0, 0.04, 'concreto', CREMA);
  fondo.b(0, fondo.L, H2 - 0.1, H2 + 0.08, 0, 0.04, 'concreto', CREMA);

  // Roof, white eaves and low parapets
  cuad(e(T0, H3), e(F1, H3), e(R, H3), e(TB, H3), 'concreto', 0x8f8e89);
  tf.b(0, tf.L, H3 - 0.12, H3 + 0.12, -0.15, 0.24, 'liso', BLANCO);
  ti.b(0, ti.L, H3 - 0.12, H3 + 0.12, -0.15, 0.3, 'liso', BLANCO);
  der.b(0, der.L, H3 - 0.1, H3 + 0.25, -0.15, 0.03, 'concreto', GRIS2);
  fondo.b(0, fondo.L, H3 - 0.1, H3 + 0.25, -0.15, 0.03, 'concreto', GRIS2);
  der.q(0, der.L, H3, H3 + 0.25, -0.15, 'concreto', GRIS2);
  fondo.q(0, fondo.L, H3, H3 + 0.25, -0.15, 'concreto', GRIS2);

  // Water tank and skylight
  caja(2.6, 3.9, H3 - 0.05, H3 + 0.15, 6.4, 7.7, 'concreto', LOSA);
  caja(2.75, 3.75, H3 + 0.15, 9.1, 6.55, 7.55, 'liso', 0x25282a);
  caja(2.95, 3.55, 9.1, 9.2, 6.75, 7.35, 'liso', 0x25282a);
  caja(7.0, 8.8, H3 - 0.05, H3 + 0.22, 6.0, 7.6, 'metal', 0xaaaca8);
  techo(7.1, 8.7, 6.1, 7.5, H3 + 0.24, 'vidrio', 0x7d8f98);
}
