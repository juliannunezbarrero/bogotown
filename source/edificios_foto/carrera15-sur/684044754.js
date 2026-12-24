export const medidas = { ancho: 10, fondo: 17.4, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, D = 17.4;
  const CON = 0xa39b8c, CON2 = 0x8f8779, LADO = 0x98907f;
  const OCRE = 0x8f7a4c, MAD = 0x94724a, MAD2 = 0x7d5f3c, MAD3 = 0xa38055;
  const VID = 0x39423f, OSC = 0x1c1d1f, BLANCO = 0xdedcd4, TEJA = 0x85847e;

  // ---------- Main volumes ----------
  caja(0, W, 0, 3.0, 0.5, D, 'concreto', LADO);
  caja(0, W, 3.0, 6.5, 0.3, D, 'concreto', LADO);

  // ---------- Upper floor concrete frame ----------
  caja(0, W, 2.95, 3.6, -0.12, 0.5, 'concreto', CON);
  caja(0, W, 3.6, 3.68, -0.17, 0.3, 'concreto', CON2);
  caja(0, W, 6.1, 6.55, 0, 0.3, 'concreto', CON);
  const pil = [[0, 0.28], [3.8, 4.2], [5.75, 6.15], [9.62, 10]];
  for (const [a, b] of pil) caja(a, b, 3.68, 6.1, -0.08, 0.3, 'concreto', CON);

  // ---------- Upper windows: ochre frames, high transom ----------
  const vano = (a, b, mont) => {
    const y0 = 3.68, y1 = 6.1, t = 5.48, g = 0.06;
    pano('frente', a, b, y0, y1, 0.28, 'vidrio', VID);
    caja(a, b, y0, y0 + g, 0.18, 0.3, 'metal', OCRE);
    caja(a, b, y1 - g, y1, 0.18, 0.3, 'metal', OCRE);
    caja(a, b, t, t + g, 0.18, 0.3, 'metal', OCRE);
    caja(a, a + g, y0, y1, 0.18, 0.3, 'metal', OCRE);
    caja(b - g, b, y0, y1, 0.18, 0.3, 'metal', OCRE);
    for (const m of mont) caja(m - g / 2, m + g / 2, y0, y1, 0.18, 0.3, 'metal', OCRE);
  };
  vano(0.28, 3.8, [0.62, 3.42]);
  vano(4.2, 5.75, [4.98]);
  vano(6.15, 9.62, [6.55, 9.2]);

  // "For rent" sign in the right bay
  caja(7.35, 8.65, 4.72, 5.5, 0.12, 0.2, 'liso', 0xe6e4de);
  aviso('frente', 7.38, 8.62, 5.1, 5.47, 0.11, 'SE ARRIENDA', {fondo: 0xe6e4de, tinta: 0xb8322a});
  aviso('frente', 7.38, 8.62, 4.75, 5.1, 0.11, '310 550 9437', {fondo: 0xe6e4de, tinta: 0x3a3030});

  // ---------- Ground floor ----------
  caja(0, 0.35, 0, 2.95, 0, 0.5, 'concreto', CON);
  caja(9.78, 10, 0, 2.95, 0, 0.5, 'concreto', CON);
  caja(0.35, 7.0, 0, 0.14, 0.12, 0.5, 'concreto', CON2);

  // Left timber panelling
  caja(0.35, 3.4, 0.14, 2.95, 0.25, 0.5, 'liso', MAD);
  for (let i = 1; i < 4; i++) {
    const x = 0.35 + i * 0.7625;
    caja(x - 0.02, x + 0.02, 0.14, 2.6, 0.22, 0.25, 'liso', MAD2);
  }
  caja(0.35, 3.4, 2.56, 2.64, 0.2, 0.25, 'liso', MAD2);
  caja(1.45, 2.15, 2.02, 2.42, 0.21, 0.25, 'liso', 0xb23a34);
  aviso('frente', 1.47, 2.13, 2.04, 2.4, 0.2, 'SE ARRIENDA', {fondo: 0xb23a34, tinta: 0xf0e8e0});

  // Lighter timber leaf
  caja(3.4, 4.55, 0.14, 2.95, 0.12, 0.5, 'liso', MAD3);
  caja(3.4, 3.46, 0.14, 2.95, 0.09, 0.12, 'liso', MAD2);
  caja(4.49, 4.55, 0.14, 2.95, 0.09, 0.12, 'liso', MAD2);

  // Central shopfront with white bars
  caja(4.55, 6.85, 2.5, 2.95, 0.05, 0.5, 'liso', MAD2);
  ventana('frente', 4.55, 5.6, 0.14, 2.5, 0.48, {vidrio: 0x4a504c, marco: BLANCO, nx: 2, ny: 1});
  ventana('frente', 5.6, 6.3, 0.14, 2.5, 0.48, {vidrio: 0x2a2c2a, marco: 0x4a4038});
  ventana('frente', 6.3, 6.85, 0.14, 2.5, 0.48, {vidrio: 0x4a504c, marco: BLANCO});
  for (let i = 0; i < 8; i++) {
    const x = 4.62 + i * 0.128;
    caja(x, x + 0.035, 0.14, 2.5, 0.34, 0.38, 'metal', BLANCO);
  }
  for (let i = 0; i < 4; i++) {
    const x = 6.36 + i * 0.128;
    caja(x, x + 0.035, 0.14, 2.5, 0.34, 0.38, 'metal', BLANCO);
  }
  caja(4.55, 5.6, 1.2, 1.25, 0.34, 0.48, 'metal', BLANCO);
  caja(5.55, 6.3, 2.12, 2.42, 0.3, 0.48, 'liso', 0x10301a);
  aviso('frente', 5.57, 6.28, 2.14, 2.4, 0.29, 'Wheels Cafe', {fondo: 0x10301a, tinta: 0x4cff6a});

  // Timber leaf between the two entrances
  caja(6.85, 7.75, 0, 2.95, 0.12, 0.5, 'liso', MAD);
  caja(6.85, 6.91, 0, 2.95, 0.09, 0.12, 'liso', MAD2);
  caja(7.69, 7.75, 0, 2.95, 0.09, 0.12, 'liso', MAD2);

  // Cafe entrance, recessed
  ventana('frente', 7.75, 8.6, 0, 2.6, 0.48, {vidrio: 0x2b2420, marco: 0x4b3524, nx: 2, ny: 1});
  caja(7.75, 8.6, 2.6, 2.95, 0.2, 0.5, 'liso', OSC);

  // White pier with menu
  caja(8.6, 9.02, 0, 2.95, 0.05, 0.5, 'liso', BLANCO);
  caja(8.67, 8.95, 1.95, 2.35, 0.02, 0.05, 'liso', 0x26282a);

  // Right timber leaf
  caja(9.02, 9.78, 0, 2.95, 0.15, 0.5, 'liso', MAD2);
  caja(9.38, 9.42, 0, 2.9, 0.12, 0.15, 'liso', 0x5f452b);

  // Cafe sign over the entrance
  caja(6.95, 9.8, 2.72, 3.42, -0.3, -0.12, 'liso', 0x17181b);
  aviso('frente', 8.05, 8.75, 3.18, 3.39, -0.31, 'HATSU', {fondo: 0x17181b, tinta: 0x6fa3d8});
  aviso('frente', 7.02, 9.73, 2.76, 3.17, -0.31, 'WHEELS & COFFEE', {fondo: 0x17181b, tinta: 0xf2f2ee});

  // ---------- Low-pitched corrugated roof ----------
  const zr = 8.7, ye = 6.7, yr = 7.4, s = (yr - ye) / zr;
  const yf = ye - 0.4 * s;
  caja(0, W, 6.5, ye, 0, 0.3, 'concreto', CON2);
  caja(0, W, 6.5, ye, D - 0.2, D, 'concreto', CON2);
  caja(0, W, 6.54, 6.65, -0.4, 0.05, 'liso', 0x9b8a6a);
  caja(0, W, 6.52, 6.66, -0.46, -0.38, 'metal', 0x77736a);
  inclinado(0, W, yf, -0.4, yr, zr, 'metal', TEJA);
  inclinado(0, W, yr, zr, ye, D, 'metal', TEJA);
  for (const x of [0, W]) {
    cuad([x, 6.5, 0], [x, 6.5, zr], [x, yr, zr], [x, ye, 0], 'concreto', LADO);
    cuad([x, 6.5, zr], [x, 6.5, D], [x, ye, D], [x, yr, zr], 'concreto', LADO);
  }
  for (let i = 0; i < 40; i++) {
    const x = 0.06 + i * 0.25;
    inclinado(x, x + 0.11, yf + 0.025, -0.4, yr + 0.025, zr, 'metal', 0x9c9b94);
    inclinado(x, x + 0.11, yr + 0.025, zr, ye + 0.025, D, 'metal', 0x9c9b94);
    caja(x, x + 0.11, 6.62, yf + 0.025, -0.44, -0.38, 'metal', 0x9c9b94);
  }
  caja(0, W, yr - 0.06, yr + 0.06, zr - 0.15, zr + 0.15, 'metal', 0x74736d);

  // Downpipe on the right edge
  caja(9.86, 9.95, 3.68, 6.54, -0.16, -0.08, 'metal', 0xb5ab95);

  // ---------- Rear facade (inferred) ----------
  rejilla(0.5, 9.5, 3.9, 5.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.0, {vidrio: VID, marco: OCRE, saliente: 0, nx: 3, ny: 1});
  }, {margenX: 0.35, margenY: 0.1});
  ventana('fondo', 1.2, 3.6, 1.0, 2.3, D, {vidrio: VID, marco: OCRE, saliente: 0, nx: 2, ny: 1});
  pano('fondo', 6.2, 7.2, 0, 2.2, D, 'metal', 0x5d5a52);
}
