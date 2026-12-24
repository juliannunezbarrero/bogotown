export const medidas = { ancho: 32, fondo: 36.5, alto: 11.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MARRON = 0x4a3530, JUNTA = 0x37271f, BLANCO = 0xe9eaec, GRISJ = 0xb9bcc0;
  const VERDE = 0x8fc31f, VIDRIO = 0x4a5a5e, ACERO = 0x8d9a9b, CUB = 0xb4b7b8;
  const OLIVA = 0x85846c, OSCURO = 0x1c1d1f, HORM = 0x8f8c84;
  const ZF = 36.3, XG0 = 8, XG1 = 22, XA = 27.5;

  // ---------- MASSING ----------
  // low left wing
  caja(0.3, 8, 0, 8.4, 0, 31, 'liso', MARRON);
  techo(0.5, 8, 0.2, 30.8, 8.42, 'concreto', 0x8b8b89);
  caja(0.25, 8, 8.4, 8.52, -0.05, 0.2, 'metal', 0x3a302d);
  caja(0.25, 0.5, 8.4, 8.52, 0.2, 31, 'metal', 0x3a302d);
  // tall main hall
  caja(8, 25.6, 0, 4.4, 0, ZF, 'liso', MARRON);
  caja(8, XA, 4.4, 8.9, 0, ZF, 'liso', MARRON);
  // low right strip with the loading dock
  caja(25.6, 31.95, 0, 4.4, 1.6, ZF, 'liso', MARRON);
  caja(30.4, 31.95, 0, 4.4, 0.1, 1.6, 'liso', MARRON);
  caja(25.6, 30.4, 2.9, 4.4, 0.1, 1.6, 'liso', MARRON);

  // ---------- WHITE SLOPED CROWN AND ROOF ----------
  const yL = 11.4, yR = 9.7;
  cuad([8, 8.9, 0], [XA, 8.9, 0], [XA, yR, 0], [8, yL, 0], 'liso', BLANCO);
  cuad([8, 8.9, ZF], [XA, 8.9, ZF], [XA, yR, ZF], [8, yL, ZF], 'liso', BLANCO);
  cuad([8, 8.4, 0], [8, 8.4, ZF], [8, yL, ZF], [8, yL, 0], 'liso', BLANCO);
  cuad([XA, 8.9, 0], [XA, 8.9, ZF], [XA, yR, ZF], [XA, yR, 0], 'liso', BLANCO);
  cuad([8, yL, 0], [XA, yR, 0], [XA, yR, ZF], [8, yL, ZF], 'metal', CUB);
  // dark flashing along the sloping edge
  cuad([8, yL - 0.1, -0.06], [XA, yR - 0.1, -0.06], [XA, yR + 0.02, -0.06], [8, yL + 0.02, -0.06], 'metal', 0x55565a);
  cuad([8, yL + 0.02, -0.06], [XA, yR + 0.02, -0.06], [XA, yR + 0.02, 0.15], [8, yL + 0.02, 0.15], 'metal', 0x55565a);
  // standing seams on the roof
  for (let i = 1; i < 18; i++) {
    const z = i * 2;
    cuad([8, yL + 0.03, z], [XA, yR + 0.03, z], [XA, yR + 0.03, z + 0.08], [8, yL + 0.03, z + 0.08], 'metal', 0x989c9e);
  }
  // seams on the white front
  for (let i = 1; i < 6; i++) {
    const x = 8 + i * 3.25, y = yL - (yL - yR) * (x - 8) / (XA - 8);
    pano('frente', x, x + 0.03, 9.35, y - 0.12, -0.02, 'liso', GRISJ);
  }
  // right eave gutter
  caja(XA, XA + 0.3, yR - 0.28, yR, 0, ZF, 'metal', 0xa5a8a8);

  // ---------- FRONT WALLS: brown above, white below ----------
  caja(0.3, 8, 0, 4.8, -0.05, 0, 'liso', BLANCO);
  caja(22, 25.2, 0, 4.8, -0.05, 0, 'liso', BLANCO);
  for (let i = 1; i < 6; i++) {
    const x = 0.3 + i * 1.28;
    pano('frente', x, x + 0.025, 4.8, 8.4, -0.02, 'liso', JUNTA);
  }
  for (let i = 1; i < 5; i++) {
    const x = 22 + i * 1.1;
    pano('frente', x, x + 0.025, 4.8, 8.9, -0.02, 'liso', JUNTA);
  }
  pano('frente', 22, XA, 6.8, 6.825, -0.02, 'liso', JUNTA);
  for (const x of [2.1, 3.8, 5.6]) pano('frente', x, x + 0.02, 0, 4.8, -0.065, 'liso', GRISJ);
  pano('frente', 0.3, 3.8, 3.1, 3.12, -0.065, 'liso', GRISJ);
  pano('frente', 2.1, 3.8, 1.5, 1.52, -0.065, 'liso', GRISJ);
  pano('frente', 23.6, 23.62, 0, 4.8, -0.065, 'liso', GRISJ);
  // small service hatch
  caja(2.2, 2.8, 0.2, 0.9, -0.09, -0.05, 'metal', 0x7f8583);

  // round green logo
  const cx = 6.1, cy = 6.6, R = 1.25, N = 12;
  for (let i = 0; i < N; i++) {
    const a = -R + 2 * R * i / N, b = -R + 2 * R * (i + 1) / N, m = (a + b) / 2;
    const w = Math.sqrt(R * R - m * m);
    caja(cx - w, cx + w, cy + a, cy + b, -0.16, 0, 'liso', VERDE);
  }
  aviso('frente', cx - 1.02, cx + 1.02, cy - 0.32, cy + 0.32, -0.18, 'Carulla', {fondo: VERDE, tinta: 0xffffff});

  // ---------- PROJECTING GLASS BOX: 9 bays x 3 rows ----------
  const ZG = -0.9;
  caja(XG0, XG1, 0, 0.4, ZG - 0.05, 0, 'concreto', HORM);
  caja(XG0, XG1, 0.4, 8.2, ZG, 0, 'vidrio', VIDRIO);
  const bay = (XG1 - XG0) / 9;
  for (let i = 0; i <= 9; i++) {
    const x = Math.min(Math.max(XG0 + i * bay, XG0 + 0.05), XG1 - 0.05);
    caja(x - 0.05, x + 0.05, 0.4, 8.2, ZG - 0.13, ZG, 'metal', ACERO);
  }
  const niveles = [0.45, 2.9, 5.7, 8.14];
  for (const y of niveles) {
    caja(XG0, XG1, y - 0.05, y + 0.05, ZG - 0.1, ZG, 'metal', ACERO);
    caja(XG1, XG1 + 0.06, y - 0.05, y + 0.05, ZG, 0, 'metal', ACERO);
    caja(XG0 - 0.06, XG0, y - 0.05, y + 0.05, ZG, 0, 'metal', ACERO);
  }
  for (const z of [ZG, -0.08]) {
    caja(XG1, XG1 + 0.06, 0.4, 8.2, z, z + 0.08, 'metal', ACERO);
    caja(XG0 - 0.06, XG0, 0.4, 8.2, z, z + 0.08, 'metal', ACERO);
  }
  // slogan seen on the upper row
  aviso('frente', XG0 + 4.7 * bay, XG0 + 8.2 * bay, 6.75, 7.35, ZG - 0.03, 'un placer para todos los días', {fondo: 0x343b3e, tinta: 0xe6e6e0});

  // green fascia and white projecting ledge
  caja(XG0 - 0.05, XG1 + 0.05, 8.2, 9.1, -1.05, 0, 'liso', VERDE);
  for (let i = 1; i < 6; i++) {
    const x = XG0 + i * 14 / 6;
    pano('frente', x, x + 0.025, 8.2, 9.1, -1.065, 'liso', 0x6d9a17);
  }
  caja(XG0 - 0.1, XG1 + 0.15, 9.1, 9.3, -1.25, 0, 'liso', 0xd9dadb);

  // ---------- LOADING DOCK ----------
  caja(25.6, 30.4, 0, 0.15, 0.1, 1.6, 'concreto', HORM);
  pano('frente', 25.6, 30.4, 0.15, 2.9, 1.57, 'liso', OSCURO);
  caja(25.65, 27.2, 0.15, 2.85, 1.35, 1.6, 'metal', 0xc9d0ce);
  caja(28.7, 28.8, 0.15, 2.9, 1.4, 1.6, 'metal', 0x55595a);
  caja(25.6, 30.4, 2.85, 3.95, 0.03, 0.1, 'liso', 0xdedcd6);
  caja(25.5, 30.5, 3.95, 4.05, -0.08, 0.1, 'metal', 0x6b4a3a);
  caja(30.4, 30.5, 0, 3.95, 0.03, 0.1, 'metal', 0xdedcd6);
  caja(30.9, 31.1, 1.5, 1.8, 0.04, 0.1, 'liso', 0xeeeeee);

  // ---------- RIGHT SIDE ----------
  pano('der', 0.1, ZF, 0, 4.4, 31.98, 'concreto', OLIVA);
  techo(XA, 31.95, 0.1, ZF, 4.43, 'concreto', 0x8b8b87);
  pano('der', 0, ZF, 4.4, 9.45, XA + 0.03, 'liso', 0xd5d7d6);
  for (let i = 0; i <= 12; i++) {
    const z = i * (ZF - 0.14) / 12;
    caja(XA, XA + 0.14, 4.4, 9.42, z, z + 0.14, 'metal', 0xa9adad);
  }
  for (let i = 0; i < 48; i++) {
    const z = 0.4 + i * 0.75;
    pano('der', z, z + 0.04, 4.4, 9.42, XA + 0.05, 'liso', 0xbfc2c2);
  }
  // tall white security fence over the low strip
  baranda('der', 0.2, 36.1, 4.4, 31.8, {alto: 1.9, color: 0xd4d6d5, cada: 0.4});
  baranda('frente', XA + 0.1, 31.8, 4.4, 0.25, {alto: 1.9, color: 0xd4d6d5, cada: 0.3});

  // ---------- LEFT SIDE: storefront with green frame ----------
  caja(0.25, 0.3, 0, 4.8, 0, 31, 'liso', BLANCO);
  for (let i = 1; i < 16; i++) {
    const z = i * 1.94;
    pano('izq', z, z + 0.025, 5.9, 8.4, 0.28, 'liso', JUNTA);
  }
  const z0 = 5, z1 = 23;
  caja(0.05, 0.3, 5.5, 5.9, z0 - 0.4, z1 + 0.4, 'liso', VERDE);
  caja(0.05, 0.3, 0, 5.5, z0 - 0.4, z0, 'liso', VERDE);
  caja(0.05, 0.3, 0, 5.5, z1, z1 + 0.4, 'liso', VERDE);
  rejilla(z0, z1, 0.4, 5.5, 5, 2, (a0, a1, y0, y1, i, j) => {
    if (i === 2 && y0 < 1) {
      ventana('izq', a0, a1, 0.05, y1, 0.24, {vidrio: 0x5c6e72, marco: 0xc5cbcb, grosor: 0.1, nx: 4, ny: 1});
    } else {
      ventana('izq', a0, a1, y0, y1, 0.24, {vidrio: VIDRIO, marco: 0xc5cbcb, nx: 3, ny: 1});
    }
  }, {margenX: 0, margenY: 0});
  aviso('izq', 6, 20, 6.4, 7.6, 0.26, 'un placer para todos los días', {fondo: MARRON, tinta: 0xffffff});

  // ---------- BACK ----------
  caja(8, 25.6, 0, 4.4, ZF, ZF + 0.05, 'concreto', 0xc9c8c2);
  for (let i = 1; i < 10; i++) {
    const x = 8 + i * 1.95;
    pano('fondo', x, x + 0.03, 4.4, 8.9, ZF + 0.02, 'liso', JUNTA);
  }
  caja(12, 15.5, 0, 3.2, ZF, ZF + 0.1, 'metal', 0x858b8c);
  caja(18, 19.1, 0, 2.2, ZF, ZF + 0.1, 'metal', 0x6c7273);
  caja(0.3, 8, 0, 4.4, 31, 31.05, 'concreto', 0xc9c8c2);

  // ---------- ROOF EQUIPMENT on the low wing ----------
  caja(3, 5.2, 8.4, 9.5, 17, 19.4, 'metal', 0xa4a8a8);
  caja(3.2, 4.8, 8.4, 9.3, 22, 23.8, 'metal', 0x969b9b);
}
