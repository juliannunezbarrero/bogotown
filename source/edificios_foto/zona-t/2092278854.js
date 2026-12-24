export const medidas = { ancho: 10.1, fondo: 17, alto: 12.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, D = 17;
  const GRIS = 0xa9a8a6, GRIS2 = 0x9d9c9b, AZUL = 0x7d8593, BEIGE = 0xb5a98c;
  const NEGRO = 0x191a1c, MARCO = 0xd0d2d2, VID = 0x56616a, LAMINA = 0xb4b3ad, OSC = 0x3a3836;
  const F2 = 4.7, F = 4.5, S = 4.7; // facade planes and split between the two bays

  // ---------- Main massing ----------
  caja(0, W, 0, 5.9, F2, D, 'liso', GRIS);
  caja(0, W, 5.9, 8.7, F, D, 'liso', GRIS);
  caja(S, W, 8.7, 11.2, F, D, 'liso', GRIS);
  caja(0, W, 5.84, 5.96, F - 0.05, F2 + 0.05, 'liso', GRIS2);

  // ---------- Second and third floor windows ----------
  const v = { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06 };
  const win = (a0, a1, y0, y1, p, nx, ny, vidrio) => {
    ventana('frente', a0, a1, y0, y1, p, { ...v, nx, ny, vidrio: vidrio || VID });
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.1, y0, p - 0.1, p + 0.02, 'concreto', 0x8f8e8b);
  };
  win(0.75, 3.7, 3.75, 5.35, F2, 4, 1, 0x6c747a);
  win(4.4, 5.4, 3.75, 5.45, F2, 2, 2);
  win(6.3, 9.3, 3.75, 5.45, F2, 3, 1, 0x7a8184);
  win(0.75, 3.7, 6.5, 8.05, F, 3, 2);
  win(4.4, 5.4, 6.5, 8.05, F, 2, 2);
  win(6.3, 9.2, 6.5, 8.1, F, 3, 2, 0x756d66);
  win(6.3, 9.2, 9.05, 10.6, F, 3, 2, 0x4d545a);

  // Open sashes
  const hoja = (x, y0, y1, w) => {
    const z0 = F - 0.05, z1 = F - 0.42;
    cuad([x, y0, z0], [x + w, y0, z1], [x + w, y1, z1], [x, y1, z0], 'metal', 0xe4e6e6);
    const g = 0.12, zz = t => z0 + (z1 - z0) * t - 0.02;
    cuad([x + w * g, y0 + 0.08, zz(g)], [x + w * (1 - g), y0 + 0.08, zz(1 - g)],
         [x + w * (1 - g), y1 - 0.08, zz(1 - g)], [x + w * g, y1 - 0.08, zz(g)], 'vidrio', 0x7f8b92);
  };
  hoja(8.25, 9.75, 10.55, 0.85);
  hoja(4.92, 7.2, 8.0, 0.42);

  // ---------- Beige strip and services at the right edge ----------
  caja(9.8, W, 3.1, 11.2, F - 0.05, F2 + 0.02, 'concreto', BEIGE);
  caja(9.62, 9.7, 3.1, 11.2, F - 0.08, F2 + 0.02, 'metal', 0x9a9a96);
  caja(9.45, 9.78, 5.98, 6.4, F - 0.16, F, 'metal', 0xc3c2ba);
  caja(9.4, 9.47, 6.4, 7.0, F - 0.1, F, 'metal', 0x55585c);

  // ---------- Right bay roof ----------
  const rx0 = S - 0.12, zm = 10.75;
  const nR = 18, dx = (W - rx0) / nR;
  for (let i = 0; i < nR; i++) {
    const a = rx0 + i * dx, c = i % 2 ? 0x8f8e89 : 0xa5a49e;
    cuad([a, 11.3, F - 0.25], [a + dx, 11.3, F - 0.25], [a + dx, 11.75, zm], [a, 11.75, zm], 'metal', c);
    cuad([a, 11.75, zm], [a + dx, 11.75, zm], [a + dx, 11.3, D], [a, 11.3, D], 'metal', c);
  }
  caja(rx0, W, 11.18, 11.3, F - 0.25, F + 0.05, 'metal', 0x77766f);
  caja(S, W, 11.18, 11.3, D - 0.1, D, 'metal', 0x77766f);
  for (const x of [S, W - 0.01]) {
    cuad([x, 11.2, F - 0.2], [x, 11.2, zm], [x, 11.75, zm], [x, 11.3, F - 0.2], 'liso', GRIS2);
    cuad([x, 11.2, zm], [x, 11.2, D], [x, 11.3, D], [x, 11.75, zm], 'liso', GRIS2);
  }
  caja(9.88, W, 11.15, 11.95, 5.6, 9.6, 'ladrillo', 0xa0674c);

  // ---------- Left bay: covered roof terrace ----------
  caja(0, S, 8.7, 9.3, F, F + 0.15, 'liso', GRIS);
  caja(0, S, 9.3, 9.36, F - 0.04, F + 0.19, 'concreto', 0x8c8b88);
  caja(0, 0.15, 8.7, 9.3, F + 0.15, 8.5, 'liso', GRIS);
  techo(0.15, S, F + 0.15, 8.5, 8.72, 'concreto', 0x85827c);
  caja(0, S, 8.7, 10.5, 8.5, D, 'liso', GRIS2);
  techo(0, S, 8.5, D, 10.52, 'metal', 0x92918b);
  ventana('frente', 0.6, 2.8, 9.3, 10.3, 8.5, { ...v, nx: 3 });
  ventana('frente', 3.3, 4.2, 8.75, 10.3, 8.5, { ...v, vidrio: 0x3d4448 });
  // Sheet canopy, higher at the street edge
  const cy = z => 11.05 - (z - 4.2) * 0.12;
  const nC = 12, cw = (S - 0.35) / nC;
  for (let i = 0; i < nC; i++) {
    const a = 0.35 + i * cw;
    cuad([a, cy(4.2), 4.2], [a + cw, cy(4.2), 4.2], [a + cw, cy(8.6), 8.6], [a, cy(8.6), 8.6],
      'liso', i % 2 ? 0xc9c5b6 : 0xb3afa2);
  }
  for (const z of [4.3, 5.7, 7.1, 8.5])
    caja(0.35, S, cy(z) - 0.12, cy(z) - 0.02, z - 0.04, z + 0.04, 'metal', 0x77736b);
  for (const x of [0.42, 2.5, 4.6]) {
    caja(x - 0.04, x + 0.04, 9.3, cy(4.6) - 0.02, F + 0.04, F + 0.12, 'metal', 0x77736b);
    cuad([x, cy(4.2) - 0.1, 4.2], [x, cy(4.2) - 0.01, 4.2], [x, cy(8.6) - 0.01, 8.6], [x, cy(8.6) - 0.1, 8.6], 'metal', 0x77736b);
  }
  caja(0.35, 0.41, 10.4, cy(8.5), 8.45, 8.6, 'metal', 0x77736b);

  // ---------- Metal extraction duct with cap ----------
  const px = 0.32, pz = 4.2;
  const tubo = (r0, r1, y0, y1, c) => {
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
      cuad([px + r0 * Math.cos(a), y0, pz + r0 * Math.sin(a)], [px + r0 * Math.cos(b), y0, pz + r0 * Math.sin(b)],
           [px + r1 * Math.cos(b), y1, pz + r1 * Math.sin(b)], [px + r1 * Math.cos(a), y1, pz + r1 * Math.sin(a)], 'metal', c);
    }
  };
  tubo(0.17, 0.17, 2.9, 11.75, 0x969b9e);
  tubo(0.17, 0.31, 11.75, 12.0, 0xa9adaf);
  tubo(0.31, 0.31, 12.0, 12.12, 0xb8bbbc);
  tubo(0.31, 0.04, 12.12, 12.28, 0x8b9092);
  for (const y of [4.4, 6.3, 7.7, 9.1])
    caja(px - 0.2, px + 0.2, y, y + 0.07, pz - 0.19, F2 + 0.02, 'metal', 0x6e7376);

  // ---------- Ground floor front extension ----------
  caja(9.8, 10.0, 0, 3.1, 0.05, F2 + 0.02, 'liso', AZUL);
  caja(9.78, 10.02, 3.1, 3.15, 0.03, F2, 'concreto', 0x6d7480);
  caja(0, 0.15, 0, 2.8, 0.05, F2 + 0.02, 'liso', GRIS2);
  techo(0.15, 9.8, 0.1, F2, 0.02, 'concreto', 0x77706a);
  const nE = 32, ew = 9.8 / nE;
  for (let i = 0; i < nE; i++) {
    const a = i * ew;
    cuad([a, 2.82, -0.25], [a + ew, 2.82, -0.25], [a + ew, 3.35, F2], [a, 3.35, F2], 'metal', i % 2 ? LAMINA : 0x9c9b96);
  }
  caja(0, 9.8, 2.68, 2.82, 0.0, 0.14, 'metal', NEGRO);
  caja(0, 9.8, 2.76, 2.84, -0.27, -0.2, 'metal', 0x8b8a85);
  for (const x of [0.05, 3.2, 6.5, 9.7])
    caja(x, x + 0.06, 2.74, 2.82, -0.24, 0.1, 'metal', NEGRO);

  // Shop wall behind the bars
  pano('frente', 0.15, 9.8, 0, 3.2, F2 - 0.01, 'liso', OSC);
  ventana('frente', 0.5, 3.0, 0.8, 2.5, F2 - 0.02, { vidrio: 0x3b4246, marco: 0x26282a, nx: 3 });
  ventana('frente', 3.5, 5.3, 0.05, 2.5, F2 - 0.02, { vidrio: 0x2c3135, marco: 0x26282a, nx: 2 });
  ventana('frente', 5.8, 9.3, 0.8, 2.5, F2 - 0.02, { vidrio: 0x3b4246, marco: 0x26282a, nx: 4 });

  // Black security bars and gates
  for (const y of [0.06, 1.05, 1.95])
    caja(0.1, 9.8, y, y + 0.05, 0.05, 0.1, 'metal', NEGRO);
  for (let i = 0; i <= 72; i++) {
    const x = 0.15 + i * 0.132;
    if (x > 6.3 && x < 7.7) continue;
    caja(x, x + 0.025, 0, 2.7, 0.06, 0.09, 'metal', NEGRO);
  }
  for (const x of [0.1, 3.2, 6.25, 7.7, 9.7])
    caja(x, x + 0.08, 0, 2.7, 0.03, 0.12, 'metal', NEGRO);
  // Dense gate panel
  for (let i = 0; i < 14; i++)
    caja(6.36 + i * 0.097, 6.385 + i * 0.097, 0, 2.7, 0.06, 0.09, 'metal', 0x24262a);

  // Shop signs hanging on the bars
  caja(3.3, 3.85, 1.15, 2.65, -0.03, 0.05, 'liso', 0xe3c62e);
  const letras = 'CAFETERIA';
  for (let i = 0; i < letras.length; i++)
    aviso('frente', 3.4, 3.75, 2.44 - i * 0.155, 2.59 - i * 0.155, -0.04, letras[i], { fondo: 0xe3c62e, tinta: 0xa3251d });
  caja(4.2, 5.0, 2.1, 2.5, 0.0, 0.05, 'liso', 0xa8262b);
  caja(5.15, 5.75, 2.15, 2.5, 0.0, 0.05, 'liso', 0x2f4a86);
  caja(8.95, 9.65, 0.65, 2.6, -0.02, 0.05, 'liso', 0xdb6a25);
  aviso('frente', 8.98, 9.62, 2.1, 2.45, -0.03, 'DESAYUNOS', { fondo: 0xdb6a25, tinta: 0xfff0c0 });
  pano('frente', 9.05, 9.55, 1.35, 1.95, -0.03, 'liso', 0xe9c46a);
  pano('frente', 9.05, 9.55, 0.8, 1.2, -0.03, 'liso', 0xb8431f);

  // ---------- Restaurant sign on the blue side wall ----------
  caja(9.98, 10.05, 1.2, 2.85, 1.1, 3.5, 'metal', 0x8f9091);
  pano('der', 1.15, 3.45, 1.25, 2.8, 10.055, 'liso', 0xd6d5d0);
  aviso('der', 1.95, 2.65, 2.3, 2.72, 10.062, 'R', { fondo: 0xd6d5d0, tinta: 0xb59a4c });
  pano('der', 1.6, 3.0, 2.18, 2.22, 10.062, 'liso', 0xb59a4c);
  aviso('der', 1.3, 1.75, 1.6, 2.0, 10.062, 'R', { fondo: 0xe6e5e0, tinta: 0x2b2b2b });
  pano('der', 1.3, 1.8, 1.4, 1.5, 10.062, 'liso', 0xb59a4c);
  pano('der', 2.02, 2.58, 1.42, 1.98, 10.062, 'liso', 0xf2f2ef);
  for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) {
    const esquina = (i < 3 && j < 3) || (i < 3 && j > 5) || (i > 5 && j > 5);
    if (esquina || (i * 5 + j * 3 + i * j) % 4 < 2)
      pano('der', 2.03 + i * 0.06, 2.09 + i * 0.06, 1.43 + j * 0.06, 1.49 + j * 0.06, 10.068, 'liso', 0x1c1c1c);
  }
  for (let k = 0; k < 3; k++)
    pano('der', 2.75, 3.3 - k * 0.08, 1.82 - k * 0.15, 1.88 - k * 0.15, 10.062, 'liso', 0x444444);
  // Floodlight at the wall junction
  caja(9.7, 9.95, 3.38, 3.56, F2 - 0.3, F2 + 0.02, 'metal', 0x202224);

  // ---------- Plausible rear facade ----------
  for (const y of [3.75, 6.5])
    rejilla(0.6, 9.5, y, y + 1.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, D - 0.07 + 0.07, { ...v, saliente: 0, nx: 3 });
    }, { margenX: 0.45, margenY: 0 });
  ventana('fondo', 6.0, 8.8, 9.1, 10.5, D, { ...v, saliente: 0, nx: 3 });
  ventana('fondo', 1.2, 3.4, 9.2, 10.2, D, { ...v, saliente: 0, nx: 2 });
  ventana('fondo', 1.2, 3.8, 0.9, 2.4, D, { ...v, saliente: 0, nx: 3 });
  pano('fondo', 5.2, 6.2, 0, 2.2, D, 'metal', 0x4b4e50);
}
