export const medidas = { ancho: 19, fondo: 31.6, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 18.9, H = 10.8, R = 0.5;
  const GRIS = 0x46474c, JUNTA = 0x303135, NEGRO = 0x1b1c20, MARCO = 0x17181b;
  const LADO = 0x82786d, VID = 0x2c3640, ORO = 0xd9c48f, CUB = 0x77777a, METAL = 0xa9adb0;

  // ---- Main volumes ----
  caja(0, W, 0, 10.2, R, 25.3, 'concreto', LADO);
  caja(0, 8, 0, 7.4, 25.3, 31.5, 'concreto', LADO);
  techo(0.25, W - 0.25, R, 25.05, 10.22, 'concreto', CUB);
  techo(0.25, 7.75, 25.3, 31.25, 7.42, 'concreto', CUB);

  // Parapets
  caja(0, 0.25, 10.2, H, R, 25.3, 'concreto', LADO);
  caja(W - 0.25, W, 10.2, H, R, 25.3, 'concreto', LADO);
  caja(0.25, W - 0.25, 10.2, H, 25.05, 25.3, 'concreto', LADO);
  caja(0, 0.25, 7.4, 7.9, 25.3, 31.5, 'concreto', LADO);
  caja(7.75, 8, 7.4, 7.9, 25.3, 31.5, 'concreto', LADO);
  caja(0.25, 7.75, 7.4, 7.9, 31.25, 31.5, 'concreto', LADO);

  // ---- Dark panelled facade, with real recesses ----
  caja(0, W, 7.1, H, 0, R, 'liso', GRIS);
  caja(0, 0.9, 0, 7.1, 0, R, 'liso', GRIS);
  caja(9.9, 12.7, 0, 7.1, 0, R, 'liso', GRIS);
  caja(17.8, W, 0, 7.1, 0, R, 'liso', GRIS);
  caja(0.9, 9.9, 3.1, 6.35, 0.08, R, 'liso', GRIS);
  caja(4.0, 5.3, 0, 3.1, 0.12, R, 'liso', NEGRO);
  caja(12.7, 17.8, 3.65, 4.15, 0.12, R, 'metal', MARCO);
  caja(0.9, 9.9, 0, 0.25, 0.15, R, 'liso', NEGRO);
  caja(12.7, 17.8, 0, 0.12, 0.15, R, 'liso', NEGRO);

  // Cladding joints
  for (const y of [7.12, 8.0, 8.9, 9.8]) pano('frente', 0, W, y, y + 0.035, -0.012, 'liso', JUNTA);
  const vj = [[2.6, 5.8, 9.0, 12.2, 15.4], [1.2, 4.2, 7.4, 10.6, 13.8, 17.0]];
  for (let r = 0; r < 4; r++) {
    const y0 = [7.12, 8.0, 8.9, 9.8][r], y1 = [8.0, 8.9, 9.8, 10.68][r];
    for (const x of vj[r % 2]) pano('frente', x, x + 0.03, y0, y1, -0.012, 'liso', JUNTA);
  }
  for (const y of [0.9, 1.8, 2.7, 3.6, 4.5, 5.4, 6.3]) {
    pano('frente', 0, 0.9, y, y + 0.03, -0.012, 'liso', JUNTA);
    pano('frente', 17.8, W, y, y + 0.03, -0.012, 'liso', JUNTA);
  }
  for (const y of [3.95, 4.75, 5.55]) pano('frente', 0.9, 9.9, y, y + 0.03, 0.068, 'liso', JUNTA);
  // Metal coping
  caja(0, W, H, H + 0.07, -0.05, R + 0.05, 'metal', 0x34353a);

  // ---- Left bay: upper window strip and shop windows ----
  ventana('frente', 0.9, 9.9, 6.35, 7.1, R - 0.02, {vidrio: 0x20272e, marco: MARCO, nx: 6, ny: 1});
  ventana('frente', 0.9, 4.0, 0.25, 3.1, R - 0.02, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 5.3, 9.9, 0.25, 3.1, R - 0.02, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // ---- Right bay: double-height glazing with entrance ----
  ventana('frente', 12.7, 17.8, 4.15, 7.1, R - 0.02, {vidrio: 0x4a453b, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 12.7, 15.6, 0.12, 3.65, R - 0.02, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 15.6, 17.8, 0.12, 2.75, R - 0.02, {vidrio: 0x27303a, marco: MARCO, grosor: 0.1, nx: 2, ny: 1});
  ventana('frente', 15.6, 17.8, 2.75, 3.65, R - 0.02, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(16.55, 16.6, 1.0, 1.7, 0.36, R, 'metal', METAL);
  caja(16.8, 16.85, 1.0, 1.7, 0.36, R, 'metal', METAL);
  // Row of warm lights seen in the upper window
  for (let i = 0; i < 6; i++) {
    const x = 13.1 + i * 0.42;
    pano('frente', x, x + 0.14, 6.65, 6.79, R - 0.05, 'liso', 0xffe2a0);
  }

  // Book displays on the shop windows
  const libros = [0xd8d2c4, 0xa8483a, 0x4f7f96, 0xe0b95a, 0xece8de, 0x5d7a58, 0xc9825a, 0x8d99a5];
  const estante = (a0, a1, y0, y1, nx, ny, s) => {
    rejilla(a0, a1, y0, y1, nx, ny, (b0, b1, c0, c1, i, j) => {
      const k = (i * 5 + j * 3 + i * j + s) % 8;
      const h = (c1 - c0) * (0.66 + 0.06 * (k % 4));
      const m = (b1 - b0) * 0.14;
      pano('frente', b0 + m, b1 - m, c0, c0 + h, R - 0.045, 'liso', libros[k]);
    });
    for (let j = 0; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      pano('frente', a0, a1, y - 0.05, y, R - 0.046, 'liso', 0x55493d);
    }
  };
  estante(1.05, 2.38, 0.5, 2.3, 4, 4, 0);
  estante(2.52, 3.85, 0.5, 2.3, 4, 4, 3);
  estante(5.45, 6.75, 0.5, 2.3, 4, 4, 1);
  estante(6.92, 8.28, 0.5, 2.3, 4, 4, 5);
  estante(8.45, 9.75, 0.5, 2.3, 4, 4, 2);
  estante(12.85, 14.08, 0.4, 2.5, 4, 4, 4);
  estante(14.22, 15.45, 0.4, 2.5, 4, 4, 6);

  // ---- Main sign: open book logo and lettering ----
  aviso('frente', 3.1, 7.6, 3.98, 4.68, 0.05, 'Librería LERNER', {fondo: GRIS, tinta: ORO});
  const cx = 5.35, zl = 0.045;
  const hoja = (s) => {
    cuad([cx + s * 0.05, 4.95, zl], [cx + s * 0.68, 5.13, zl], [cx + s * 0.68, 6.08, zl], [cx + s * 0.05, 5.9, zl], 'liso', ORO);
    for (let i = 0; i < 3; i++) {
      const y = 5.22 + i * 0.22;
      cuad([cx + s * 0.16, y, zl - 0.012], [cx + s * 0.57, y + 0.12, zl - 0.012],
           [cx + s * 0.57, y + 0.17, zl - 0.012], [cx + s * 0.16, y + 0.05, zl - 0.012], 'liso', GRIS);
    }
    cuad([cx, 4.8, zl], [cx + s * 0.8, 5.0, zl], [cx + s * 0.8, 5.08, zl], [cx, 4.88, zl], 'liso', ORO);
  };
  hoja(-1);
  hoja(1);

  // ---- Projecting black vertical panel ----
  caja(10.2, 12.3, 0, 7.0, -0.14, 0, 'liso', NEGRO);
  for (const x of [10.2, 12.24]) pano('frente', x, x + 0.06, 0, 7.0, -0.152, 'metal', 0x3a3b40);
  pano('frente', 10.26, 12.24, 6.94, 7.0, -0.152, 'metal', 0x3a3b40);
  const px = 11.25, zp = -0.155;
  for (const s of [-1, 1]) {
    cuad([px + s * 0.03, 3.0, zp], [px + s * 0.3, 3.08, zp], [px + s * 0.3, 3.48, zp], [px + s * 0.03, 3.4, zp], 'liso', 0xe6e6e4);
  }
  aviso('frente', 10.45, 12.05, 2.6, 2.88, zp, 'Librería LERNER', {fondo: NEGRO, tinta: 0xf0f0ee});
  for (let i = 0; i < 6; i++) {
    const y = 2.2 - i * 0.17, d = [0.5, 0.62, 0.56, 0.6, 0.48, 0.3][i];
    pano('frente', px - d, px + d, y, y + 0.045, zp, 'liso', 0xa5a6a8);
  }

  // ---- Wall floodlights ----
  for (const x of [2.6, 6.9, 11.1, 15.2]) {
    caja(x - 0.04, x + 0.04, 8.4, 8.48, -0.4, 0, 'metal', 0x2b2c30);
    caja(x - 0.17, x + 0.17, 8.24, 8.42, -0.55, -0.32, 'metal', 0x2b2c30);
  }

  // ---- Side facades: dark return and party walls ----
  pano('der', R, 2.2, 0, H, W + 0.012, 'liso', GRIS);
  for (const y of [3.6, 7.1]) {
    pano('der', 2.2, 25.3, y, y + 0.05, W + 0.012, 'liso', 0x6c635a);
    pano('izq', R, 31.5, y, y + 0.05, 0.0, 'liso', 0x6c635a);
  }

  // ---- Back facades ----
  for (const y of [1.0, 4.6]) {
    for (let i = 0; i < 4; i++) {
      const x = 8.9 + i * 2.45;
      ventana('fondo', x, x + 1.7, y, y + 1.6, 25.3, {vidrio: VID, marco: MARCO, nx: 2});
    }
    for (let i = 0; i < 2; i++) {
      const x = 1.2 + i * 3.4;
      if (y > 2 || i === 0) ventana('fondo', x, x + 2.2, y, y + 1.6, 31.5, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }
  caja(4.9, 6.1, 0, 2.3, 31.5, 31.56, 'metal', 0x4a4c50);

  // ---- Roof equipment ----
  // Bent ventilation duct
  caja(2.2, 2.9, 10.2, 11.9, 7.5, 8.2, 'metal', METAL);
  caja(2.1, 3.0, 11.0, 11.1, 7.4, 8.3, 'metal', 0x8d9194);
  caja(2.2, 3.5, 11.9, 12.45, 7.5, 8.2, 'metal', METAL);
  caja(3.5, 3.6, 11.8, 12.55, 7.4, 8.3, 'metal', 0x8d9194);
  // Antenna
  caja(11.4, 11.46, 10.2, 12.6, 2.5, 2.56, 'metal', 0x8b8e92);
  caja(11.15, 11.71, 12.0, 12.05, 2.5, 2.56, 'metal', 0x8b8e92);
  // Skylights and air-conditioning units
  for (let i = 0; i < 3; i++) {
    const z = 10 + i * 4.2;
    caja(8.2, 10.8, 10.2, 10.5, z, z + 1.8, 'metal', 0x8d9194);
    techo(8.35, 10.65, z + 0.15, z + 1.65, 10.52, 'vidrio', 0x5d7078);
  }
  caja(14.5, 16.0, 10.2, 11.1, 15, 16.2, 'metal', 0xb9bbba);
  caja(14.5, 16.0, 10.2, 11.1, 17, 18.2, 'metal', 0xb9bbba);
}
