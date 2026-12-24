export const medidas = { ancho: 17.0, fondo: 18.3, alto: 14.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8f949d, GRIS2 = 0x7d828b, LAD = 0x9b6b50, ROJO = 0xa3463b;
  const LOSA = 0x85888c, VID = 0x39444e, MARCO = 0xd6d6d2, OSC = 0x3a3532;
  const H = 13.6, HB = 11.2, XQ = 14.3, XD = 16.9, XI = 0.1;
  const niveles = [0, 2.7, 5.4, 8.1, 10.8];

  // ---- Massing: two grey blocks joined by a recessed brick core
  caja(XI, 6.5, 0, H, 0.06, 18.24, 'liso', GRIS);
  caja(6.5, 10.5, 0, H - 0.3, 3.15, 15.65, 'ladrillo', LAD);
  caja(10.5, XQ, 0, H, 0.4, 18.24, 'liso', GRIS);
  caja(XQ, XD, 0, HB, 0.4, 18.24, 'liso', GRIS);

  // Sloping gable ends of the right block
  cuad([XQ, HB, 0.4], [XD, HB, 0.4], [XD, HB + 0.05, 0.4], [XQ, H, 0.4], 'liso', GRIS);
  cuad([XQ, HB, 18.24], [XD, HB, 18.24], [XD, HB + 0.05, 18.24], [XQ, H, 18.24], 'liso', GRIS);

  // Red roof falling towards the right-hand facade
  cuad([XQ, H + 0.05, 0.4], [17, HB + 0.02, 0.4], [17, HB + 0.02, 18.28], [XQ, H + 0.05, 18.28], 'liso', ROJO);
  caja(XD - 0.05, 17, HB - 0.12, HB + 0.02, 0.4, 18.28, 'metal', 0x7c3a32);
  caja(XQ - 0.15, XQ + 0.05, H - 0.05, H + 0.12, 0.4, 18.28, 'liso', 0x8c3d34);

  // Dormers in the red roof
  for (const z of [3.0, 7.7, 12.4]) {
    caja(14.9, 16.5, HB, 12.75, z, z + 2.7, 'liso', 0xb9b3aa);
    caja(14.6, 16.7, 12.75, 12.88, z - 0.12, z + 2.82, 'liso', ROJO);
    ventana('der', z + 0.2, z + 2.5, 11.75, 12.6, 16.5, {vidrio: VID, marco: MARCO, nx: 3});
  }

  // ---- Flat roofs and copings
  techo(XI, 6.5, 0.06, 18.24, H + 0.01, 'concreto', 0x85837f);
  techo(6.5, 10.5, 3.15, 15.65, H - 0.29, 'concreto', 0x7d7b77);
  techo(10.5, XQ - 0.15, 0.4, 18.24, H + 0.01, 'concreto', 0x85837f);
  caja(XI, 6.5, H, H + 0.18, 0.06, 0.24, 'concreto', GRIS2);
  caja(XI, 6.5, H, H + 0.18, 18.06, 18.24, 'concreto', GRIS2);
  caja(XI, XI + 0.18, H, H + 0.18, 0.24, 18.06, 'concreto', GRIS2);
  caja(6.32, 6.5, H, H + 0.18, 0.24, 18.06, 'concreto', GRIS2);
  caja(10.5, XQ - 0.15, H, H + 0.18, 0.4, 0.58, 'concreto', GRIS2);
  caja(10.5, XQ - 0.15, H, H + 0.18, 18.06, 18.24, 'concreto', GRIS2);
  caja(10.5, 10.68, H, H + 0.18, 0.58, 18.06, 'concreto', GRIS2);
  // Stair head and vents
  caja(7.1, 9.9, H - 0.3, 14.55, 7.6, 11.2, 'ladrillo', LAD);
  caja(7.0, 10.0, 14.55, 14.7, 7.5, 11.3, 'concreto', LOSA);
  ventana('frente', 7.8, 9.2, 13.7, 14.3, 7.6, {vidrio: VID, marco: MARCO, nx: 2});
  for (const z of [5, 13]) {
    caja(3.0, 3.4, H, 14.4, z, z + 0.4, 'ladrillo', LAD);
    caja(12.0, 12.4, H, 14.4, z, z + 0.4, 'ladrillo', LAD);
  }

  // ---- Front recess: brick returns, slab bands and windows
  pano('der', 0.06, 3.15, 0, H, 6.52, 'ladrillo', LAD);
  pano('izq', 0.4, 3.15, 0, H, 10.48, 'ladrillo', LAD);
  for (const y of [2.7, 5.4, 8.1, 10.8]) {
    caja(6.5, 10.5, y - 0.2, y + 0.12, 3.05, 3.15, 'concreto', LOSA);
    pano('der', 0.06, 3.1, y - 0.2, y + 0.12, 6.54, 'concreto', LOSA);
    pano('izq', 0.4, 3.1, y - 0.2, y + 0.12, 10.46, 'concreto', LOSA);
  }
  caja(6.5, 10.5, H - 0.35, H, 3.05, 3.25, 'concreto', LOSA);
  // Top floor: small window at the left
  ventana('frente', 6.95, 7.95, 11.5, 12.9, 3.15, {vidrio: VID, marco: OSC, ny: 2});
  // Middle floors: wide dark windows
  ventana('frente', 7.1, 9.9, 6.1, 7.6, 3.15, {vidrio: 0x252d34, marco: OSC, nx: 3});
  ventana('frente', 7.1, 9.9, 3.4, 4.9, 3.15, {vidrio: 0x252d34, marco: OSC, nx: 3});
  // Ground floor: door and window
  caja(7.0, 8.1, 0, 2.2, 3.07, 3.15, 'metal', 0x55585c);
  ventana('frente', 8.5, 10.1, 0.9, 2.2, 3.15, {vidrio: VID, marco: MARCO, nx: 2});

  // ---- Rear recess
  pano('der', 15.65, 18.24, 0, H, 6.52, 'ladrillo', LAD);
  pano('izq', 15.65, 18.24, 0, H, 10.48, 'ladrillo', LAD);
  for (let i = 0; i < 5; i++) {
    const y = niveles[i];
    if (i > 0) caja(6.5, 10.5, y - 0.2, y + 0.12, 15.65, 15.75, 'concreto', LOSA);
    ventana('fondo', 7.4, 9.6, y + 0.85, y + 2.15, 15.65, {vidrio: VID, marco: OSC, nx: 2});
  }

  // ---- Brick window facade on the right
  pano('der', 0.4, 18.24, 0, HB - 0.1, XD + 0.015, 'ladrillo', LAD);
  const ejes = [[1.2, 3.4], [4.5, 6.7], [7.9, 8.9], [9.8, 10.8], [12.0, 14.2], [15.3, 17.5]];
  for (let i = 0; i < 4; i++) {
    const y = niveles[i];
    if (i > 0) caja(XD, XD + 0.05, y - 0.12, y + 0.06, 0.4, 18.24, 'concreto', 0x8a7466);
    for (let j = 0; j < ejes.length; j++) {
      const a = ejes[j][0], b = ejes[j][1];
      const ancha = b - a > 1.5;
      if (i === 0 && j === 2) {
        caja(XD, XD + 0.07, 0, 2.25, 7.8, 9.0, 'metal', 0x4b4d50);
        continue;
      }
      const y0 = y + (ancha && i > 0 ? 0.55 : 0.95);
      ventana('der', a, b, y0, y + 2.3, XD + 0.015, {vidrio: VID, marco: MARCO, nx: ancha ? 3 : 1, ny: ancha ? 2 : 1});
      caja(XD, XD + 0.09, y0 - 0.12, y0 - 0.03, a - 0.08, b + 0.08, 'concreto', 0xaaa59c);
    }
  }

  // ---- Brick window facade on the left (inferred, matching rhythm)
  pano('izq', 0.06, 18.24, 0, H, XI - 0.015, 'ladrillo', LAD);
  for (let i = 0; i < 5; i++) {
    const y = niveles[i];
    if (i > 0) caja(XI - 0.05, XI, y - 0.12, y + 0.06, 0.06, 18.24, 'concreto', 0x8a7466);
    for (let j = 0; j < ejes.length; j++) {
      const a = ejes[j][0], b = ejes[j][1];
      const ancha = b - a > 1.5;
      if (i === 0 && j === 2) {
        caja(XI - 0.07, XI, 0, 2.25, 7.8, 9.0, 'metal', 0x4b4d50);
        continue;
      }
      ventana('izq', a, b, y + 0.9, y + 2.25, XI - 0.015, {vidrio: VID, marco: MARCO, nx: ancha ? 3 : 1});
    }
  }
}
