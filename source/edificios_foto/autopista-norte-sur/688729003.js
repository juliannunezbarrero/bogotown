export const medidas = { ancho: 12.0, fondo: 21.1, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12, D = 21.1, H = 8.1;
  const AZUL = 0x3b4c68, NEGRO = 0x24252a, PARAPETO = 0x373c47, BLANCO = 0xdcdde0;
  const GRIS = 0xa3a29d, MARCO = 0x24282e, CORTINA = 0xc3c9c8, OSCURO = 0x39434b;

  // ---------- main volume ----------
  caja(0, W, 0, 7.0, 0.35, D, 'concreto', GRIS);
  caja(0, W, 3.45, 7.0, 0.15, 0.35, 'liso', AZUL);

  // ---------- ground floor front (openings are recessed) ----------
  const g0 = 0.1, g1 = 0.35;
  caja(0, 0.32, 0, 2.75, g0, g1, 'liso', NEGRO);
  caja(0, 0.24, 0, 1.4, -0.06, g0, 'liso', NEGRO);
  caja(1.78, 4.55, 0, 2.75, g0, g1, 'liso', BLANCO);
  caja(8.0, W, 0, 2.75, g0, g1, 'liso', BLANCO);
  caja(0, W, 2.75, 3.45, g0, g1, 'liso', NEGRO);

  // black roller door with its step and lintel box
  caja(0.32, 1.78, 0, 0.24, 0.12, g1, 'concreto', 0x77736b);
  caja(0.32, 1.78, 2.5, 2.75, 0.18, g1, 'liso', 0x1c1d21);
  pano('frente', 0.32, 1.78, 0.24, 2.5, 0.34, 'metal', 0x202126);
  for (let i = 0; i < 18; i++) {
    const y = 0.26 + i * 0.124;
    caja(0.36, 1.74, y, y + 0.09, 0.3, g1, 'metal', 0x2d2e33);
  }

  // wide white roller door
  caja(4.55, 8.0, 0, 0.16, 0.12, g1, 'concreto', 0x9a978f);
  pano('frente', 4.55, 8.0, 0.16, 2.75, 0.34, 'metal', 0xaeb1b5);
  for (let i = 0; i < 24; i++) {
    const y = 0.18 + i * 0.107;
    caja(4.61, 7.94, y, y + 0.083, 0.3, g1, 'metal', 0xdfe1e4);
  }
  caja(4.55, 4.62, 0.16, 2.75, 0.2, g1, 'metal', 0x8d9094);
  caja(7.93, 8.0, 0.16, 2.75, 0.2, g1, 'metal', 0x8d9094);

  // ---------- upper floor: blue wall around the ribbon window ----------
  const wx0 = 2.0, wx1 = 10.65, wy0 = 4.68, wy1 = 6.62;
  caja(0, W, 3.45, wy0, 0, 0.15, 'liso', AZUL);
  caja(0, wx0, wy0, wy1, 0, 0.15, 'liso', AZUL);
  caja(wx1, W, wy0, wy1, 0, 0.15, 'liso', AZUL);
  caja(0, W, wy1, 7.0, 0, 0.15, 'liso', PARAPETO);
  // dark strip at the left edge, base trim
  pano('frente', 0, 0.3, 3.55, wy1, -0.012, 'liso', NEGRO);
  caja(0, W, 3.42, 3.54, -0.05, 0.1, 'liso', 0x2c3a52);

  // irregular rhythm of panes; curtains behind some of them
  const panes = [
    [2.0, 3.32, 1], [3.32, 4.45, 0], [4.45, 4.7, 0], [4.7, 4.88, 0],
    [4.88, 6.1, 1], [6.1, 6.5, 1], [6.5, 7.45, 1], [7.45, 7.7, 0],
    [7.7, 9.0, 0], [9.0, 9.85, 0], [9.85, 10.65, 1]
  ];
  for (const [a, b, c] of panes) {
    ventana('frente', a, b, wy0, wy1, 0.15, {
      vidrio: c ? CORTINA : OSCURO, marco: MARCO, grosor: 0.045, saliente: 0.06
    });
  }
  // outer frame and sill
  caja(wx0 - 0.06, wx1 + 0.06, wy0 - 0.07, wy0, -0.05, 0.1, 'metal', MARCO);
  caja(wx0 - 0.06, wx0, wy0, wy1, -0.03, 0.1, 'metal', MARCO);
  caja(wx1, wx1 + 0.06, wy0, wy1, -0.03, 0.1, 'metal', MARCO);

  // paint patches on the blue band
  pano('frente', 1.9, 3.55, 3.56, 4.6, -0.012, 'liso', 0x292a2e);
  pano('frente', 4.8, 5.0, 3.8, 4.42, -0.012, 'liso', 0xc9ccd0);
  pano('frente', 5.5, 5.9, 3.82, 4.25, -0.012, 'liso', 0x2a3446);
  pano('frente', 4.02, 4.12, 4.36, 4.6, -0.012, 'liso', 0xc9ccd0);
  pano('frente', 9.85, 10.05, 3.8, 3.87, -0.012, 'liso', 0xc9ccd0);

  // floodlight
  caja(3.9, 4.25, 3.82, 3.87, -0.12, 0, 'metal', 0x1c1d20);
  caja(4.12, 4.32, 3.78, 4.08, -0.26, -0.1, 'metal', 0x1c1d20);
  pano('frente', 4.15, 4.29, 3.9, 4.05, -0.265, 'vidrio', 0x9aa3aa);

  // ---------- parapet ----------
  caja(0, W, wy1, H, -0.1, 0, 'liso', PARAPETO);
  caja(0, W, 7.0, H, 0, 0.25, 'liso', PARAPETO);
  caja(0, W, H - 0.07, H, -0.13, -0.1, 'metal', 0x2b2f37);
  // vertical joints with peeling paint
  for (const x of [2.3, 6.9, 9.4]) {
    pano('frente', x - 0.01, x + 0.01, wy1 + 0.03, H - 0.08, -0.108, 'liso', 0x20232a);
    pano('frente', x - 0.03, x + 0.03, 7.62, 7.9, -0.113, 'liso', 0xc4c7ca);
    pano('frente', x - 0.02, x + 0.05, 7.2, 7.42, -0.113, 'liso', 0xaeb2b7);
  }

  // ---------- signs ----------
  // for-sale banner (the part hanging on this building)
  caja(0, 1.78, 5.45, 7.3, -0.14, 0, 'liso', 0xd9c640);
  aviso('frente', 0, 1.78, 6.35, 7.3, -0.15, 'SE VENDE', { fondo: 0xc93a35, tinta: 0xf0dc4e });
  aviso('frente', 0, 1.78, 5.45, 6.35, -0.15, '094 1216', { fondo: 0xe3d044, tinta: 0x24252a });
  // small plates
  aviso('frente', 1.2, 1.43, 2.56, 2.74, 0.17, '5-', { fondo: 0xd8cf9a, tinta: 0x222222 });
  aviso('frente', 8.05, 8.28, 2.54, 2.73, 0.09, '5-', { fondo: 0xd8cf9a, tinta: 0x222222 });
  caja(2.03, 2.32, 3.27, 3.42, 0.04, 0.1, 'liso', 0xd3a63a);

  // ---------- party walls and roof ----------
  caja(0, 0.18, 7.0, 7.75, 0.25, D, 'concreto', GRIS);
  caja(W - 0.18, W, 7.0, 7.75, 0.25, D, 'concreto', GRIS);
  caja(0.18, W - 0.18, 7.0, 7.4, D - 0.18, D, 'concreto', GRIS);
  techo(0.18, W - 0.18, 0.25, D - 0.18, 7.02, 'concreto', 0x85857f);
  inclinado(0.18, W - 0.18, 7.5, 0.25, 7.08, D - 0.18, 'metal', 0x8f9493);
  // sheet ribs, following the slope
  for (let i = 1; i < 16; i++) {
    const x = 0.18 + i * (W - 0.36) / 16;
    inclinado(x - 0.035, x + 0.035, 7.525, 0.25, 7.105, D - 0.18, 'metal', 0x777d7d);
  }
  // translucent skylight sheets
  for (const x of [3.2, 8.0]) {
    const h = z => 7.54 - 0.42 * (z - 0.25) / (D - 0.43);
    inclinado(x, x + 0.8, h(6), 6, h(13), 13, 'liso', 0xc2cdca);
  }

  // ---------- back facade (inferred) ----------
  rejilla(0.8, W - 0.8, 4.5, 6.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, { vidrio: OSCURO, marco: MARCO, nx: 2 });
  }, { margenX: 0.45, margenY: 0 });
  ventana('fondo', 1.2, 3.6, 1.2, 2.5, D, { vidrio: OSCURO, marco: MARCO, nx: 3 });
  ventana('fondo', 8.4, 10.8, 1.2, 2.5, D, { vidrio: OSCURO, marco: MARCO, nx: 3 });
  caja(5.4, 6.5, 0, 2.3, D - 0.1, D - 0.001, 'metal', 0x4a4d52);
  pano('fondo', 5.4, 6.5, 0, 2.3, D, 'metal', 0x4a4d52);
}
