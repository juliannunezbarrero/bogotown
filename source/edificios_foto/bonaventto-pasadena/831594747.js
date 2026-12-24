export const medidas = { ancho: 10, fondo: 24, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x707a86, GRIS2 = 0x7d8791, OSC = 0x2f3136, NEGRO = 0x1b1c1f;
  const CREMA = 0xb9ae90, VID = 0x2c363e, LADR = 0x7d4a3a, LOSA = 0x8b8780;
  const X1 = 9.9, XM = 4.6;      // right wall, joint between the two front bodies
  const ZL = 3.7, ZR = 4.6, ZG = 5.4, ZB = 20.3;

  // ---- Lot floor: garage drive and front garden
  caja(0, XM, 0, 0.08, 0.1, ZG, 'concreto', LOSA);
  caja(XM, 10, 0, 0.1, 0.12, ZR, 'liso', 0x55702f);
  caja(8.3, 9.2, 0.1, 0.13, 0.35, ZR, 'concreto', LOSA);

  // ---- Main volumes
  caja(0, XM, 0, 2.75, ZG, ZB, 'concreto', GRIS);
  caja(XM, X1, 0, 5.75, ZR, ZB, 'concreto', GRIS);
  caja(0, XM, 2.75, 5.75, ZL, ZB, 'concreto', GRIS);
  caja(0, 0.18, 0, 2.75, ZL, ZG, 'concreto', GRIS);
  caja(XM - 0.2, XM, 0, 2.75, ZL, ZG, 'concreto', GRIS);
  // lighter lower band of the projecting upper body
  caja(0, XM, 2.65, 3.6, ZL - 0.05, ZL + 0.1, 'liso', GRIS2);
  // rear single-storey wing
  caja(0, 3.2, 0, 2.9, ZB, 23.9, 'concreto', GRIS2);
  caja(0, 3.25, 2.9, 3.05, ZB, 23.95, 'concreto', 0x6b6b69);

  // ---- Dark fascia and flat roof
  caja(0, XM + 0.1, 5.7, 6.15, ZL - 0.3, ZL + 0.1, 'liso', OSC);
  caja(XM + 0.1, 10, 5.7, 6.15, ZR - 0.4, ZR + 0.1, 'liso', OSC);
  caja(XM - 0.1, XM + 0.1, 5.7, 6.15, ZL + 0.1, ZR + 0.1, 'liso', OSC);
  caja(0, 0.2, 5.7, 6.15, ZL + 0.1, ZB, 'liso', OSC);
  caja(X1 - 0.2, 10, 5.7, 6.15, ZR + 0.1, ZB, 'liso', OSC);
  caja(0, 10, 5.7, 6.15, ZB - 0.2, ZB + 0.08, 'liso', OSC);
  techo(0.2, XM, ZL + 0.1, ZB - 0.2, 5.85, 'concreto', 0x77756f);
  techo(XM, X1 - 0.2, ZR + 0.1, ZB - 0.2, 5.85, 'concreto', 0x77756f);

  // ---- Upper floor windows
  ventana('frente', 0.45, 4.3, 3.65, 5.4, ZL, {vidrio: VID, marco: NEGRO, nx: 3, grosor: 0.08});
  caja(0.35, 4.4, 3.55, 3.65, ZL - 0.14, ZL, 'liso', 0x9a9d9e);
  ventana('frente', 5.6, 9.35, 3.8, 5.4, ZR, {vidrio: VID, marco: NEGRO, nx: 3, grosor: 0.09, saliente: 0.1});
  caja(5.5, 9.45, 3.68, 3.8, ZR - 0.18, ZR, 'liso', NEGRO);

  // ---- Ground floor: recessed garage, door and garden window
  caja(0.4, 3.2, 0.08, 2.4, ZG - 0.06, ZG, 'metal', CREMA);
  for (let i = 1; i < 10; i++) {
    const x = 0.4 + i * 0.28;
    caja(x - 0.02, x + 0.02, 0.1, 2.38, ZG - 0.09, ZG - 0.05, 'metal', 0x8d8469);
  }
  caja(3.45, 4.3, 0.08, 2.3, ZG - 0.05, ZG, 'liso', 0x40352c);
  ventana('frente', 5.2, 8.0, 0.85, 2.45, ZR, {vidrio: VID, marco: NEGRO, nx: 4});
  caja(5.1, 8.1, 0.75, 0.85, ZR - 0.12, ZR, 'liso', 0xb8bbbc);
  caja(8.45, 9.3, 0.1, 2.35, ZR - 0.05, ZR, 'liso', NEGRO);
  ventana('frente', 8.6, 9.15, 1.3, 2.2, ZR - 0.05, {vidrio: VID, marco: NEGRO, saliente: 0.03});

  // ---- Right side: dark cladding toward the back of the exposed wall
  caja(X1 - 0.02, 9.98, 0, 5.7, 7.2, 10.4, 'liso', 0x34373d);
  // downpipe at the front corner
  caja(X1, 9.97, 0.1, 5.7, ZR + 0.25, ZR + 0.33, 'metal', 0x5b626b);

  // ---- Back facade
  ventana('fondo', 0.7, 3.0, 3.75, 5.2, ZB, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('fondo', 4.2, 6.4, 3.75, 5.2, ZB, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('fondo', 7.2, 9.3, 3.75, 5.2, ZB, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('fondo', 4.2, 7.2, 0.1, 2.35, ZB, {vidrio: VID, marco: NEGRO, nx: 3});
  ventana('fondo', 7.9, 9.3, 1.0, 2.35, ZB, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('fondo', 0.8, 2.4, 1.0, 2.2, 23.9, {vidrio: VID, marco: NEGRO, nx: 2, saliente: 0.04});
  ventana('der', 21.2, 22.8, 1.0, 2.2, 3.2, {vidrio: VID, marco: NEGRO, nx: 2});

  // ---- Black front fence on a brick plinth
  const zf = 0.22;
  caja(XM, 8.2, 0, 0.6, 0.12, 0.34, 'ladrillo', LADR);
  caja(XM, 8.2, 0.6, 0.66, 0.11, 0.35, 'concreto', 0x6d5a50);
  for (const x of [XM, 8.2, 9.86]) caja(x, x + 0.12, 0, 2.65, zf - 0.06, zf + 0.06, 'metal', NEGRO);
  const reja = (a, b, y) => {
    caja(a, b, y + 0.1, y + 0.17, zf - 0.03, zf + 0.03, 'metal', NEGRO);
    caja(a, b, 2.3, 2.38, zf - 0.03, zf + 0.03, 'metal', NEGRO);
    const n = Math.round((b - a) / 0.15);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.02, x + 0.02, y, 2.55, zf - 0.02, zf + 0.02, 'metal', NEGRO);
      // bent spike leaning to the street
      cuad([x - 0.025, 2.53, zf], [x + 0.025, 2.53, zf], [x + 0.02, 2.7, zf - 0.11], [x - 0.02, 2.7, zf - 0.11], 'metal', NEGRO);
    }
  };
  reja(XM + 0.12, 8.2, 0.64);
  reja(8.32, 9.86, 0.08);

  // ---- Cream double gate in front of the garage
  for (const x of [0, 2.24, 4.46]) caja(x, x + 0.13, 0, 2.2, 0.15, 0.29, 'metal', CREMA);
  for (const [a, b] of [[0.13, 2.24], [2.37, 4.46]]) {
    caja(a, b, 0.08, 0.55, 0.2, 0.24, 'metal', CREMA);
    caja(a, b, 2.05, 2.15, 0.18, 0.26, 'metal', CREMA);
    for (let i = 1; i < 13; i++) {
      const x = a + (b - a) * i / 13;
      caja(x - 0.04, x + 0.04, 0.5, 2.1, 0.2, 0.24, 'metal', CREMA);
    }
  }
  // side boundary walls of the front yard
  caja(0, 0.12, 0, 1.9, 0.25, ZL + 0.05, 'concreto', 0x9a978f);
  caja(9.86, 9.98, 0, 1.9, 0.25, ZR + 0.05, 'concreto', GRIS);

  // ---- Roof: antennas and small tank housing
  for (const [x, z, h] of [[9.2, 6.2, 7.7], [8.6, 7.4, 7.3]]) {
    caja(x - 0.025, x + 0.025, 5.8, h, z - 0.025, z + 0.025, 'metal', 0x55585c);
    caja(x - 0.35, x + 0.35, h - 0.3, h - 0.26, z - 0.02, z + 0.02, 'metal', 0x55585c);
    caja(x - 0.25, x + 0.25, h - 0.55, h - 0.51, z - 0.02, z + 0.02, 'metal', 0x55585c);
  }
  caja(3.2, 5.2, 5.8, 6.7, 13, 15, 'concreto', 0x85827b);
}
