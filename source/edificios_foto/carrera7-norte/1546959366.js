export const medidas = { ancho: 25, fondo: 17.8, alto: 18 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb5683f, LAD2 = 0xa65c38, GRIS = 0x68727e, GRISO = 0x59636f;
  const MARCO = 0x24221f, VID = 0x8f9aa0, MAD = 0x4a2c22, ESC = 0x74443a, OSC = 0x17181a;
  const zb = 17.7;
  const roofY = z => z <= 8 ? 14.9 - (8 - z) * 0.143 : 14.9 - (z - 8) * 0.143;

  // ---------- Ground floor ----------
  caja(0.2, 8.9, 0, 1.4, 1.2, zb, 'ladrillo', LAD2);
  caja(0.2, 8.9, 1.4, 3.7, 0.7, zb, 'ladrillo', LAD);
  caja(8.9, 14.1, 0, 3.7, 3.5, zb, 'ladrillo', LAD);
  caja(14.1, 18, 0, 3.7, 1.7, zb, 'ladrillo', LAD);
  caja(18, 24.4, 0, 3.7, 3.3, zb, 'ladrillo', LAD);

  // ---------- Upper floors ----------
  const vols = [[0.2, 14.1, 0.5], [14.1, 17.95, 1.5], [17.95, 24.6, 3.1]];
  for (const [a, b, z] of vols) caja(a, b, 3.7, 12.9, z, zb, 'ladrillo', LAD);

  // grey slab bands wrapping every level
  const bandas = [3.7, 6.4, 9.1, 11.8];
  for (const y of bandas) {
    caja(0.12, 14.18, y, y + 0.5, 0.42, 17.78, 'concreto', GRIS);
    caja(14.18, 17.99, y, y + 0.5, 1.42, 17.78, 'concreto', GRIS);
    caja(17.99, 24.69, y, y + 0.5, 3.02, 17.78, 'concreto', GRIS);
  }
  // soffits
  const sof = (x0, x1, z0, z1, y, c) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  sof(0.12, 8.9, 0.42, 0.75, 3.7, GRISO);
  sof(8.9, 14.18, 0.42, 3.5, 3.7, GRISO);
  sof(14.18, 17.99, 1.42, 1.75, 3.7, GRISO);
  sof(17.99, 24.69, 3.02, 3.35, 3.7, GRISO);
  sof(24.35, 24.69, 3.02, 17.78, 3.7, GRISO);
  sof(0.2, 8.9, 0.6, 1.25, 1.4, GRISO);

  // ---------- Garages, left wing ----------
  caja(0.2, 8.9, 1.4, 1.75, 0.6, 0.75, 'concreto', GRIS);
  pano('frente', 0.4, 8.7, 0, 1.4, 1.17, 'liso', OSC);
  for (let i = 0; i < 4; i++) {
    const x = 0.2 + i * 2.8;
    caja(x, x + 0.3, 0, 1.4, 0.75, 1.25, 'concreto', GRISO);
    if (i < 3) for (let k = 0; k < 12; k++) {
      const s = x + 0.36 + k * 0.204;
      caja(s, s + 0.13, 0.04, 1.36, 1.08, 1.2, 'liso', MAD);
    }
  }
  for (let i = 0; i < 3; i++) {
    const x = 0.4 + i * 2.8;
    ventana('frente', x, x + 2.55, 2.5, 3.65, 0.7, {vidrio: VID, marco: MARCO, nx: 3});
    // white security bars
    for (let k = 1; k < 12; k++) {
      const s = x + k * 0.2125;
      pano('frente', s - 0.012, s + 0.012, 2.57, 3.58, 0.66, 'metal', 0xc9cbc8);
    }
  }

  // ---------- Entrance and stairs ----------
  for (let i = 0; i < 8; i++) {
    caja(9.1, 13.9, i * 0.1875, (i + 1) * 0.1875, 0.5 + i * 0.29, 3.5, 'ladrillo', ESC);
  }
  caja(8.9, 9.1, 0, 2.3, 0.5, 3.5, 'ladrillo', LAD);
  caja(8.86, 9.12, 2.3, 2.38, 0.5, 3.5, 'ladrillo', LAD2);
  // sloping parapet, right of the stairs
  const zp = [0.45, 0.85, 2.5, 3.5], yp = [1.0, 1.0, 2.35, 2.35];
  for (let i = 0; i < 3; i++) {
    const z0 = zp[i], z1 = zp[i + 1], y0 = yp[i], y1 = yp[i + 1];
    for (const x of [13.9, 14.16])
      cuad([x, 0, z0], [x, 0, z1], [x, y1, z1], [x, y0, z0], 'ladrillo', LAD);
    cuad([13.87, y0, z0], [14.18, y0, z0], [14.18, y1, z1], [13.87, y1, z1], 'ladrillo', LAD2);
  }
  pano('frente', 13.9, 14.16, 0, 1.0, 0.45, 'ladrillo', LAD);
  // entrance glazing
  ventana('frente', 9.15, 10.6, 1.52, 3.65, 3.5, {vidrio: 0x5d666a, marco: MARCO});
  ventana('frente', 10.6, 12.4, 1.52, 3.65, 3.5, {vidrio: 0x5d666a, marco: MARCO, nx: 2});
  ventana('frente', 12.4, 13.88, 1.52, 3.65, 3.5, {vidrio: 0x5d666a, marco: MARCO});
  caja(11.42, 11.46, 2.2, 2.9, 3.38, 3.5, 'metal', 0xb0b0aa);
  caja(11.54, 11.58, 2.2, 2.9, 3.38, 3.5, 'metal', 0xb0b0aa);

  // ---------- Right wing, ground floor and semi-basement ----------
  caja(14.16, 18, 1.3, 1.7, 1.6, 1.75, 'concreto', GRIS);
  caja(18, 24.45, 1.3, 1.7, 3.2, 3.35, 'concreto', GRIS);
  const sotano = (a, b, p) => {
    pano('frente', a, b, 0.55, 1.3, p - 0.02, 'liso', OSC);
    const n = Math.round((b - a) / 0.2);
    for (let k = 1; k < n; k++) {
      const s = a + k * (b - a) / n;
      caja(s - 0.03, s + 0.03, 0.55, 1.3, p - 0.06, p, 'metal', 0xb9bab5);
    }
  };
  sotano(14.4, 17.7, 1.7);
  sotano(18.3, 21.1, 3.3);
  sotano(21.5, 24.1, 3.3);
  ventana('frente', 14.4, 17.7, 2.5, 3.65, 1.7, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 18.3, 21.1, 2.5, 3.65, 3.3, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 21.5, 24.4, 2.5, 3.65, 3.3, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 3.3, 4.7, 2.5, 3.65, 24.4, {vidrio: VID, marco: MARCO});
  caja(17.85, 18.12, 0, 3.7, 3.15, 3.35, 'concreto', GRISO);
  caja(21.15, 21.45, 0, 3.7, 3.15, 3.35, 'concreto', GRISO);

  // ---------- Upper front windows ----------
  for (let f = 0; f < 3; f++) {
    const top = 6.37 + f * 2.7, bot = top - 1.35;
    const fr = (a, b, p, nx) => {
      ventana('frente', a, b, bot, top, p, {vidrio: VID, marco: MARCO, nx});
      caja(a - 0.05, b + 0.05, bot - 0.1, bot, p - 0.08, p + 0.02, 'ladrillo', LAD2);
    };
    for (let i = 0; i < 3; i++) fr(0.45 + i * 2.8, 2.95 + i * 2.8, 0.5, 3);
    fr(9.2, 11.4, 0.5, 2);
    fr(11.7, 13.9, 0.5, 2);
    fr(14.4, 17.7, 1.5, 3);
    fr(18.3, 21.1, 3.1, 2);
    fr(21.6, 24.55, 3.1, 2);
    // corner window returning onto the side facade
    ventana('der', 3.12, 4.3, bot, top, 24.6, {vidrio: VID, marco: MARCO});
  }

  // ---------- Right side facade ----------
  for (const z of [7.1, 12.75]) caja(24.35, 24.55, 0, 3.7, z, z + 0.3, 'concreto', GRISO);
  for (let f = 0; f < 4; f++) {
    const top = 3.66 + f * 2.7, p = f === 0 ? 24.4 : 24.6;
    ventana('der', 7.5, 10.05, top - 0.75, top, p, {vidrio: VID, marco: MARCO, nx: 2, grosor: 0.09});
    ventana('der', 10.05, 12.6, top - 0.75, top, p, {vidrio: VID, marco: MARCO, nx: 2, grosor: 0.09});
    caja(p - 0.02, p + 0.09, top - 0.89, top - 0.75, 7.4, 12.7, 'ladrillo', LAD2);
    const h = f === 0 ? 0.8 : 1.3;
    ventana('der', 16.1, 17.6, top - h, top, p, {vidrio: VID, marco: MARCO, nx: 2});
    caja(p - 0.02, p + 0.09, top - h - 0.12, top - h, 16.0, 17.7, 'ladrillo', LAD2);
  }
  // downpipes
  caja(24.58, 24.69, 3.7, 13.6, 5.3, 5.4, 'metal', 0x9a7462);
  caja(24.58, 24.69, 3.7, 13.4, 15.5, 15.6, 'metal', 0x6b5247);

  // ---------- Back facade ----------
  for (let f = 0; f < 4; f++) {
    const top = 3.66 + f * 2.7;
    for (let i = 0; i < 7; i++) {
      const x = 0.8 + i * 3.42;
      ventana('fondo', x, x + 2.6, top - 1.2, top, zb, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }

  // ---------- Attic, gable fascias and pitched roof ----------
  const TEJA = 0x6f625a;
  for (let i = 0; i < 3; i++) {
    const [a, b, z] = vols[i];
    const zf = z - 0.07, y = roofY(zf);
    pano('frente', a, b, 12.9, y, z, 'ladrillo', LAD);
    caja(a, b, y - 0.55, y, zf, z + 0.05, 'concreto', GRIS);
    inclinado(a - 0.05, b + (i === 2 ? 0.08 : 0.05), y, zf, 14.9, 8, 'liso', TEJA);
  }
  const yb = roofY(17.77);
  inclinado(0.15, 24.68, 14.9, 8, yb, 17.77, 'liso', TEJA);
  pano('fondo', 0.2, 24.6, 12.9, yb, zb, 'ladrillo', LAD);
  caja(0.2, 24.6, yb - 0.4, yb, 17.65, 17.77, 'concreto', GRIS);
  const hastial = (x, xf, z0) => {
    const tramos = [[z0, 8], [8, 17.7]];
    for (const [s, e] of tramos) {
      const ys = roofY(s), ye = roofY(e);
      cuad([x, 12.9, s], [x, 12.9, e], [x, ye, e], [x, ys, s], 'ladrillo', LAD);
      cuad([xf, ys - 0.6, s], [xf, ye - 0.6, e], [xf, ye, e], [xf, ys, s], 'concreto', GRIS);
      cuad([x, ys - 0.6, s], [x, ye - 0.6, e], [xf, ye - 0.6, e], [xf, ys - 0.6, s], 'concreto', GRISO);
    }
  };
  hastial(24.6, 24.67, 3.05);
  hastial(0.2, 0.15, 0.45);
  // small returns where the front steps back
  cuad([14.1, 12.9, 0.45], [14.1, 12.9, 1.55], [14.1, roofY(1.55), 1.55], [14.1, roofY(0.45), 0.45], 'concreto', GRIS);
  cuad([17.95, 12.9, 1.45], [17.95, 12.9, 3.15], [17.95, roofY(3.15), 3.15], [17.95, roofY(1.45), 1.45], 'concreto', GRIS);

  // chimney near the gable
  caja(23.3, 24.0, 14.5, 15.3, 7.7, 8.3, 'ladrillo', 0x5a4a44);
  caja(23.2, 24.1, 15.3, 15.4, 7.6, 8.4, 'concreto', 0x3c3d40);

  // ---------- Mobile phone antenna ----------
  const ax = 15, az = 8;
  caja(ax - 0.5, ax + 0.5, 14.6, 15.0, az - 0.5, az + 0.5, 'concreto', 0x8b8d8e);
  caja(ax - 0.06, ax + 0.06, 15.0, 17.7, az - 0.06, az + 0.06, 'metal', 0x9da2a4);
  for (const y of [16.1, 17.1]) {
    caja(ax - 0.7, ax + 0.7, y, y + 0.07, az - 0.04, az + 0.04, 'metal', 0x9da2a4);
    caja(ax - 0.04, ax + 0.04, y, y + 0.07, az - 0.6, az, 'metal', 0x9da2a4);
  }
  caja(ax - 0.82, ax - 0.58, 15.9, 17.95, az - 0.1, az + 0.1, 'liso', 0xd6d8d6);
  caja(ax + 0.58, ax + 0.82, 15.8, 17.85, az - 0.1, az + 0.1, 'liso', 0xd6d8d6);
  caja(ax - 0.12, ax + 0.12, 15.7, 17.6, az - 0.7, az - 0.55, 'liso', 0xd6d8d6);
  caja(ax - 0.2, ax + 0.2, 15.4, 15.9, az - 0.18, az + 0.18, 'metal', 0xb4b8b9);
}
