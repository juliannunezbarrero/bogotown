export const medidas = { ancho: 17.9, fondo: 21.8, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.9, D = 21.8;
  const SLATE = 0x2c3037, SLATE2 = 0x31353d, SLATE3 = 0x272a31;
  const BEIGE = 0xc3b59c, CREAM = 0xd9d0bb, MAUVE = 0x8b817c;
  const STEEL = 0xd0d2d4, BLACK = 0x17191c;
  const HB = 6.4;   // underside of the dark band
  const HT = 9.0;   // parapet top
  const diag = y => 9.4 + (HB - y) * 5 / HB; // slanted edge of the slate wall

  // ---------- main volume ----------
  caja(0.1, W - 0.1, 0, 8.5, 0.9, D - 0.1, 'concreto', 0xb9b0a0);
  techo(0.3, W - 0.3, 1.1, D - 0.3, 8.52, 'concreto', 0x77787a);

  // parapets
  caja(0.1, 0.3, 8.5, HT, 0.9, D - 0.1, 'liso', SLATE);
  caja(W - 0.3, W - 0.1, 8.5, HT, 0.9, D - 0.1, 'liso', SLATE);
  caja(0.3, W - 0.3, 8.5, HT, D - 0.3, D - 0.1, 'liso', SLATE);

  // ---------- recessed light-coloured wall, with entrance opening ----------
  const E0 = 7.9, E1 = 10.7, EH = 2.9;
  caja(0, 3.2, 0, HB, 0.5, 0.9, 'liso', MAUVE);
  caja(3.2, E0, 0, HB, 0.5, 0.9, 'liso', BEIGE);
  caja(E1, W, 0, HB, 0.5, 0.9, 'liso', BEIGE);
  caja(E0, E1, EH, HB, 0.5, 0.9, 'liso', BEIGE);

  // cream panel carrying the map
  caja(3.2, 7.0, 0, HB, 0.38, 0.5, 'liso', CREAM);

  // ---------- projecting slate band and slanted slate wall ----------
  caja(0, W, HB, HT, 0, 0.9, 'concreto', SLATE);
  caja(0, 0.16, 0, HB, 0, 0.5, 'concreto', SLATE);
  cuad([9.4, HB, 0], [W, HB, 0], [W, 0, 0], [14.4, 0, 0], 'concreto', SLATE);
  cuad([9.4, HB, 0], [14.4, 0, 0], [14.4, 0, 0.5], [9.4, HB, 0.5], 'concreto', SLATE3);
  cuad([W, 0, 0], [W, HB, 0], [W, HB, 0.5], [W, 0, 0.5], 'concreto', SLATE);
  // metal coping
  caja(0, W, HT, HT + 0.05, 0, 0.25, 'metal', 0x24272c);

  // subtle slate tile variation
  rejilla(0, W, HB, HT, 14, 4, (a0, a1, y0, y1, i, j) => {
    const k = (i * 7 + j * 5 + i * j) % 5;
    if (k > 1) return;
    if (a1 > 10.6 && a0 < 16.7 && y1 > 7.0) return;
    pano('frente', a0 + 0.02, a1 - 0.02, y0 + 0.02, y1 - 0.02, -0.008, 'concreto', k ? SLATE2 : SLATE3);
  }, {margenX: 0, margenY: 0});
  for (let j = 0; j < 10; j++) {
    const y0 = j * 0.64, y1 = y0 + 0.64;
    for (let i = 0; i < 7; i++) {
      const a1 = W - i * 1.2 - (j % 2) * 0.4, a0 = a1 - 1.2;
      if (a0 < diag(y0) + 0.05) continue;
      const k = (i * 5 + j * 3 + i * j) % 4;
      if (k > 1) continue;
      pano('frente', a0 + 0.02, a1 - 0.02, y0 + 0.02, y1 - 0.02, -0.008, 'concreto', k ? SLATE2 : SLATE3);
    }
  }

  // bright metal strips
  caja(9.4, W, HB - 0.03, HB + 0.03, -0.03, 0, 'metal', STEEL);
  caja(diag(5.87), W, 5.87, 5.93, -0.03, 0, 'metal', STEEL);
  caja(diag(2.82), W, 2.82, 2.88, -0.03, 0, 'metal', STEEL);
  caja(0.16, 3.2, 5.87, 5.92, 0.47, 0.5, 'metal', STEEL);
  caja(0.16, 3.2, 2.82, 2.87, 0.47, 0.5, 'metal', STEEL);

  // downlights below the band
  for (let i = 0; i < 7; i++) {
    const x = 0.9 + i * 1.25;
    caja(x, x + 0.16, HB - 0.03, HB, 0.14, 0.3, 'liso', 0xf2ead2);
  }

  // ---------- service door in the grey section ----------
  caja(1.25, 2.35, 0, 2.5, 0.47, 0.5, 'metal', 0x6b6361);
  pano('frente', 1.32, 2.28, 0.03, 2.43, 0.46, 'liso', 0x7d7370);
  caja(2.12, 2.2, 1.05, 1.2, 0.42, 0.47, 'metal', 0x33312f);

  // ---------- antique map mural ----------
  const M0 = 3.95, M1 = 6.2, MY0 = 0.55, MY1 = 6.05, MZ = 0.32;
  caja(M0, M1, MY0, MY1, MZ, 0.38, 'liso', 0x3d3320);
  pano('frente', M0 + 0.07, M1 - 0.05, MY0 + 0.05, MY1 - 0.06, MZ - 0.005, 'liso', 0xa8924c);
  const land = [
    [4.15, 4.95, 4.75, 5.55], [4.75, 5.35, 4.3, 4.95], [5.3, 5.95, 4.9, 5.6],
    [4.2, 4.7, 3.7, 4.2], [5.0, 5.9, 3.55, 4.15], [4.25, 5.1, 2.35, 3.05],
    [5.25, 5.95, 2.5, 3.1], [4.15, 4.8, 1.3, 2.0]
  ];
  land.forEach((q, i) => {
    const s = 0.12 + (i % 3) * 0.07;
    cuad([q[0] + s, q[2], MZ - 0.012], [q[1], q[2] + s, MZ - 0.012],
         [q[1] - s, q[3], MZ - 0.012], [q[0], q[3] - s, MZ - 0.012],
         'liso', i % 2 ? 0x8d7638 : 0xbda963);
  });
  // panel joints
  pano('frente', M0 + 0.07, M1 - 0.05, 3.28, 3.31, MZ - 0.018, 'liso', 0x4b3f22);
  pano('frente', 5.06, 5.08, MY0 + 0.05, MY1 - 0.06, MZ - 0.018, 'liso', 0x5b4c2a);
  // compass
  const cx = 5.5, cy = 1.28, N = 18;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const P = (r, t) => [cx + r * Math.cos(t), cy + r * Math.sin(t), MZ - 0.022];
    cuad(P(0.46, a), P(0.6, a), P(0.6, b), P(0.46, b), 'liso', 0x5a4722);
    cuad(P(0.02, a), P(0.46, a), P(0.46, b), P(0.02, b), 'liso', 0xc9b878);
  }
  for (let i = 0; i < 4; i++) {
    const t = 0.35 + i * Math.PI / 2;
    const c = Math.cos(t), s = Math.sin(t);
    cuad([cx, cy, MZ - 0.03], [cx + 0.12 * c - 0.06 * s, cy + 0.12 * s + 0.06 * c, MZ - 0.03],
         [cx + 0.43 * c, cy + 0.43 * s, MZ - 0.03], [cx + 0.12 * c + 0.06 * s, cy + 0.12 * s - 0.06 * c, MZ - 0.03],
         'liso', 0x4a3a1c);
  }

  // ---------- entrance: recessed glazing, platform, canopy ----------
  ventana('frente', E0 + 0.03, E1 - 0.03, 0.22, EH - 0.03, 0.9,
    {vidrio: 0x2b3338, marco: BLACK, grosor: 0.08, saliente: 0.06, nx: 4, ny: 1});
  caja(9.24, 9.27, 1.0, 1.7, 0.78, 0.85, 'metal', STEEL);
  caja(9.33, 9.36, 1.0, 1.7, 0.78, 0.85, 'metal', STEEL);
  caja(5.0, 12.2, 0, 0.18, -1.2, 0.5, 'concreto', 0x4d443e);
  caja(5.05, 12.15, 0.18, 0.22, -1.14, 0.5, 'concreto', 0xb5a996);
  caja(E0, E1, 0, 0.22, 0.5, 0.9, 'concreto', 0xb5a996);

  caja(6.2, 12.1, 2.92, 3.24, -1.0, 0.5, 'metal', 0x202327);
  pano('frente', 6.3, 12.0, 2.97, 3.19, -1.01, 'liso', 0x2a2e33);
  caja(6.5, 11.8, 2.89, 2.92, -0.85, 0.35, 'liso', 0xd9dcdc);

  // ---------- logo ----------
  aviso('frente', 10.8, 16.4, 7.95, 8.8, -0.03, 'MARCO POLO', {fondo: SLATE, tinta: 0xd3d5d8});
  aviso('frente', 12.1, 15.3, 7.2, 7.7, -0.03, 'CASINO', {fondo: SLATE, tinta: 0xd3d5d8});
  // swoosh under the lettering
  for (let i = 0; i < 8; i++) {
    const f = t => 7.91 - 0.13 * Math.sin(Math.PI * t);
    const t0 = i / 8, t1 = (i + 1) / 8;
    const xa = 12.5 + 1.9 * t0, xb = 12.5 + 1.9 * t1;
    const wa = 0.015 + 0.04 * Math.sin(Math.PI * t0), wb = 0.015 + 0.04 * Math.sin(Math.PI * t1);
    cuad([xa, f(t0) - wa, -0.04], [xb, f(t1) - wb, -0.04],
         [xb, f(t1) + wb, -0.04], [xa, f(t0) + wa, -0.04], 'metal', 0xc3c6ca);
  }

  // small utility hatch at lower right
  caja(16.9, 17.6, 0.12, 0.85, -0.03, 0, 'metal', 0x1d1f23);

  // ---------- floodlight arms on the parapet ----------
  [2.2, 5.2, 8.2, 11.6, 14.3].forEach(x => {
    caja(x, x + 0.06, HT, 9.38, 0.12, 0.18, 'metal', 0x2a2c2f);
    cuad([x, 9.36, 0.15], [x + 0.06, 9.36, 0.15], [x + 0.06, 9.5, -0.2], [x, 9.5, -0.2], 'metal', 0x2a2c2f);
    caja(x, x + 0.06, 9.47, 9.52, -0.75, -0.18, 'metal', 0x2a2c2f);
    caja(x - 0.13, x + 0.19, 9.4, 9.5, -0.95, -0.7, 'metal', 0x3a3d41);
  });

  // ---------- left side ----------
  pano('izq', 0.9, D - 0.1, HB, 8.5, 0.08, 'concreto', SLATE);
  pano('izq', 0.9, D - 0.1, 0, HB, 0.09, 'liso', 0xc9c1b0);
  for (let i = 0; i < 4; i++) {
    const z = 3.2 + i * 4.4;
    ventana('izq', z, z + 1.6, 4.3, 5.4, 0.08,
      {vidrio: 0x39444b, marco: 0x26282b, grosor: 0.06, saliente: 0.04, nx: 2, ny: 1});
    caja(0.01, 0.1, 5.45, 5.6, z - 0.1, z + 1.7, 'metal', 0x26282b);
  }

  // ---------- right side: blank party wall ----------
  pano('der', 0.9, D - 0.1, HB, 8.5, W - 0.08, 'concreto', SLATE);
  pano('der', 0.9, D - 0.1, 0, HB, W - 0.09, 'concreto', 0xa9a49a);

  // ---------- back ----------
  pano('fondo', 0.1, W - 0.1, HB, 8.5, D - 0.09, 'liso', SLATE);
  rejilla(1.2, 16.7, 3.9, 5.5, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.1,
      {vidrio: 0x39444b, marco: 0x26282b, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
  }, {margenX: 0.6, margenY: 0.1});
  caja(7.8, 10.1, 0, 2.6, D - 0.1, D - 0.04, 'metal', 0x5f5b58);
  pano('fondo', 8.93, 8.97, 0.05, 2.55, D - 0.03, 'liso', 0x2e2c2b);

  // ---------- roof equipment ----------
  caja(3.0, 4.6, 8.5, 9.4, 3.2, 4.4, 'metal', 0x9a9d9e);
  pano('frente', 3.1, 4.5, 8.65, 9.3, 3.19, 'metal', 0x55595c);
  caja(7.2, 8.5, 8.5, 9.3, 7.0, 8.2, 'metal', 0xa5a8a9);
  caja(9.0, 10.3, 8.5, 9.3, 7.0, 8.2, 'metal', 0xa5a8a9);
  caja(9.4, 9.8, 8.5, 8.9, 8.2, 15.0, 'metal', 0x8d9092);
  caja(12.6, 15.4, 8.5, 9.45, 14.5, 17.6, 'concreto', 0x9c978d);
  caja(3.5, 6.5, 8.5, 8.75, 12.0, 15.0, 'metal', 0x6d7072);
  techo(3.65, 6.35, 12.15, 14.85, 8.77, 'vidrio', 0x52626b);
}
