export const medidas = { ancho: 11.2, fondo: 10.4, alto: 13.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd5d2d4, BLANCO2 = 0xc6c3c6, JUNTA = 0x98979b;
  const NEGRO = 0x2c2d31, LAMA = 0x44454a, COL = 0xc3d2ce;
  const VBAJO = 0x5d7274, VMEDIO = 0x7f979a, VALTO = 0xabc3c3, MARCO = 0xa9b6b6;
  const D = 10.3;   // back wall
  const XG = 10.6;  // right glass plane, lower floors
  const XB = 10.95; // right plane, upper box
  const ZB = -0.4;  // front plane, upper box

  // box attached to a wall plane, projecting d outwards
  const bx = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  };
  // horizontal black louvres
  const lamas = (cara, a0, a1, y0, y1, p) => {
    bx(cara, a0, a1, y0, y1, p, 0.05, 'metal', NEGRO);
    const n = Math.max(2, Math.round((y1 - y0) / 0.13));
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++)
      bx(cara, a0, a1, y0 + i * h + h * 0.3, y0 + i * h + h * 0.88, p, 0.13, 'metal', LAMA);
  };

  // ---------- MASSING ----------
  caja(0, XG, 0, 7.5, 0, D, 'liso', BLANCO2);
  caja(0, XB, 7.5, 13.4, 0, D, 'liso', BLANCO);

  // projecting slab band between ground and second floor
  caja(0, 11.2, 3.9, 4.6, -0.8, 0, 'liso', BLANCO);
  caja(XG, 11.2, 3.9, 4.6, 0, D, 'liso', BLANCO);
  for (const x of [2.4, 4.8, 7.2, 9.4]) bx('frente', x, x + 0.015, 3.9, 4.6, -0.8, 0.008, 'liso', JUNTA);
  for (const z of [1.6, 4.1, 6.6, 8.9]) bx('der', z, z + 0.015, 3.9, 4.6, 11.185, 0.015, 'liso', JUNTA);

  // ---------- GROUND FLOOR, FRONT ----------
  bx('frente', 0, XG, 0, 0.1, 0, 0.1, 'concreto', 0x8d8983);
  lamas('frente', 0, 1.4, 0.1, 3.2, 0);
  lamas('frente', 0, XG, 3.2, 3.9, 0);
  ventana('frente', 1.4, 3.5, 2.5, 3.2, 0, {vidrio: VBAJO, marco: 0x3a3c40, grosor: 0.05, nx: 2});
  ventana('frente', 1.4, 3.5, 0.1, 2.5, 0, {vidrio: VBAJO, marco: 0x3a3c40, grosor: 0.06, nx: 2});
  bx('frente', 2.32, 2.36, 0.8, 1.7, 0, 0.13, 'metal', 0xc8cccd);
  bx('frente', 2.54, 2.58, 0.8, 1.7, 0, 0.13, 'metal', 0xc8cccd);
  bx('frente', 3.5, 3.95, 0.1, 3.2, 0, 0.08, 'liso', COL);
  ventana('frente', 3.95, 6.9, 0.1, 3.2, 0, {vidrio: VBAJO, marco: MARCO, grosor: 0.035, nx: 4});
  bx('frente', 6.9, 7.35, 0.1, 3.2, 0, 0.08, 'liso', COL);
  ventana('frente', 7.35, 10.15, 0.1, 3.2, 0, {vidrio: VBAJO, marco: MARCO, grosor: 0.035, nx: 4});
  // corner column, wraps the corner
  caja(10.15, XG + 0.08, 0, 3.2, -0.08, 0.45, 'liso', COL);
  aviso('frente', 1.35, 3.65, 3.33, 3.78, -0.15, 'FOREVER 21', {fondo: 0x2c2d31, tinta: 0xf2f2f2});

  // ---------- GROUND FLOOR, RIGHT SIDE ----------
  bx('der', 0, D, 0, 0.1, XG, 0.1, 'concreto', 0x8d8983);
  lamas('der', 0, D, 3.2, 3.9, XG);
  ventana('der', 0.45, 6.0, 0.1, 3.2, XG, {vidrio: VBAJO, marco: MARCO, grosor: 0.035, nx: 5});
  lamas('der', 6.0, 7.1, 0.1, 3.2, XG);
  lamas('der', 9.6, D, 0.1, 3.2, XG);
  lamas('der', 7.1, 9.6, 2.95, 3.2, XG);
  // roller shutter, recessed between the louvres
  bx('der', 7.1, 9.6, 0.1, 2.95, XG, 0.03, 'metal', 0x5a5b60);
  for (let i = 0; i < 18; i++)
    bx('der', 7.16, 9.54, 0.16 + i * 0.154, 0.25 + i * 0.154, XG, 0.05, 'metal', 0x6a6b70);
  bx('der', 7.1, 7.17, 0.1, 2.95, XG, 0.14, 'metal', NEGRO);
  bx('der', 9.53, 9.6, 0.1, 2.95, XG, 0.14, 'metal', NEGRO);
  bx('der', 6.5, 6.72, 1.95, 2.2, XG, 0.15, 'liso', 0xd8cfae);

  // ---------- SECOND FLOOR, FRONT ----------
  // white framed bay at the far left
  caja(0, 0.3, 4.6, 7.5, -0.5, 0, 'liso', BLANCO);
  caja(2.35, 2.65, 4.6, 7.5, -0.5, 0, 'liso', BLANCO);
  ventana('frente', 0.3, 2.35, 4.6, 7.5, 0, {vidrio: VMEDIO, marco: MARCO, grosor: 0.04, nx: 2});
  lamas('frente', 2.65, XG, 7.1, 7.5, 0);
  ventana('frente', 2.65, 3.5, 4.6, 7.1, 0, {vidrio: VMEDIO, marco: MARCO, grosor: 0.03});
  bx('frente', 3.5, 3.9, 4.6, 7.1, 0, 0.04, 'liso', COL);
  ventana('frente', 3.9, 6.9, 4.6, 7.1, 0, {vidrio: VMEDIO, marco: MARCO, grosor: 0.03, nx: 4});
  bx('frente', 6.9, 7.3, 4.6, 7.1, 0, 0.04, 'liso', COL);
  ventana('frente', 7.3, 9.75, 4.6, 7.1, 0, {vidrio: VMEDIO, marco: MARCO, grosor: 0.03, nx: 4});
  bx('frente', 9.75, 10.1, 4.6, 7.1, 0, 0.04, 'liso', COL);
  ventana('frente', 10.1, XG, 4.6, 7.1, 0, {vidrio: VALTO, marco: MARCO, grosor: 0.03});

  // ---------- SECOND FLOOR, RIGHT SIDE ----------
  lamas('der', 0, 8.8, 7.1, 7.5, XG);
  ventana('der', 0, 0.45, 4.6, 7.1, XG, {vidrio: VALTO, marco: MARCO, grosor: 0.03});
  ventana('der', 0.45, 5.3, 4.6, 7.1, XG, {vidrio: VMEDIO, marco: MARCO, grosor: 0.03, nx: 4});
  bx('der', 5.3, 6.3, 4.6, 7.1, XG, 0.04, 'liso', COL);
  ventana('der', 6.3, 8.8, 4.6, 7.1, XG, {vidrio: VMEDIO, marco: MARCO, grosor: 0.03, nx: 2});
  // white end pier joining the slab band and the upper box
  caja(XG, XB, 4.6, 7.5, 8.8, D, 'liso', BLANCO);

  // ---------- THIRD FLOOR, FRONT: projecting white frame ----------
  caja(0, XB, 7.5, 8.2, ZB, 0, 'liso', BLANCO);
  caja(0, XB, 10.6, 11.2, ZB, 0, 'liso', BLANCO);
  caja(0, 0.3, 8.2, 10.6, ZB, 0, 'liso', BLANCO);
  caja(2.65, 2.9, 8.2, 10.6, ZB, 0, 'liso', BLANCO);
  caja(10.55, XB, 8.2, 10.6, ZB, 0, 'liso', BLANCO);
  // recessed left window with louvres on top
  ventana('frente', 0.3, 2.65, 8.2, 10.2, 0, {vidrio: VMEDIO, marco: MARCO, grosor: 0.04, nx: 2});
  lamas('frente', 0.3, 2.65, 10.2, 10.6, 0);
  // large pale window
  caja(2.9, 10.55, 8.2, 10.6, -0.28, 0, 'liso', BLANCO2);
  ventana('frente', 2.9, 10.55, 8.2, 10.6, -0.28, {vidrio: VALTO, marco: 0xe4e4e4, grosor: 0.06, saliente: 0.07});
  for (let i = 1; i < 7; i++) {
    const x = 2.9 + i * 7.65 / 7;
    bx('frente', x - 0.01, x + 0.01, 8.26, 10.54, -0.28, 0.045, 'metal', 0x71878a);
  }
  for (const x of [1.9, 4.2, 6.5, 8.8]) {
    bx('frente', x, x + 0.015, 7.5, 8.2, ZB, 0.008, 'liso', JUNTA);
    bx('frente', x, x + 0.015, 10.6, 11.2, ZB, 0.008, 'liso', JUNTA);
  }

  // ---------- THIRD FLOOR, RIGHT SIDE: blank white panels ----------
  for (let i = 1; i < 8; i++) {
    const z = ZB + i * (D - ZB) / 8;
    bx('der', z, z + 0.018, 7.5, 11.2, XB, 0.008, 'liso', JUNTA);
  }
  bx('der', ZB, D, 8.18, 8.2, XB, 0.008, 'liso', JUNTA);
  bx('der', ZB, D, 10.6, 10.62, XB, 0.008, 'liso', JUNTA);

  // ---------- TOP FLOOR: glass box wrapping the corner ----------
  caja(0, XB, 11.2, 13.4, ZB, 0, 'liso', BLANCO);
  pano('frente', 0.25, XB + 0.03, 11.2, 13.4, ZB - 0.03, 'vidrio', VALTO);
  pano('der', ZB - 0.03, 9.2, 11.2, 13.4, XB + 0.03, 'vidrio', VALTO);
  // edges of the glass skin
  bx('frente', 0.22, 0.25, 11.2, 13.4, ZB, 0.05, 'metal', MARCO);
  bx('der', 9.2, 9.23, 11.2, 13.4, XB, 0.05, 'metal', MARCO);
  caja(XB, XB + 0.04, 11.2, 13.4, ZB - 0.04, ZB, 'metal', 0xbfd2d0);
  // pale slats seen behind the glass
  for (let i = 0; i < 9; i++) {
    const y = 11.3 + i * 0.13;
    bx('frente', 0.25, XB, y, y + 0.03, ZB, 0.035, 'liso', 0xc2d3d2);
    bx('der', ZB, 9.2, y, y + 0.03, XB, 0.035, 'liso', 0xc2d3d2);
  }
  // glass joints
  for (let i = 1; i < 9; i++) {
    const x = 0.25 + i * (XB - 0.25) / 9;
    bx('frente', x - 0.01, x + 0.01, 11.2, 13.4, ZB, 0.045, 'metal', 0x7d9396);
  }
  for (let i = 1; i < 8; i++) {
    const z = ZB + i * (9.2 - ZB) / 8;
    bx('der', z - 0.01, z + 0.01, 11.2, 13.4, XB, 0.045, 'metal', 0x7d9396);
  }
  aviso('der', 0.3, 7.6, 11.75, 13.05, XB + 0.06, 'FOREVER 21', {fondo: 0xa5bbbb, tinta: 0x57646a});

  // ---------- PARAPET AND ROOF ----------
  caja(0, XB + 0.06, 13.4, 13.8, ZB - 0.06, ZB + 0.2, 'liso', BLANCO);
  caja(XB - 0.2, XB + 0.06, 13.4, 13.8, ZB + 0.2, D, 'liso', BLANCO);
  caja(0, 0.2, 13.4, 13.8, ZB + 0.2, D, 'liso', BLANCO);
  caja(0.2, XB - 0.2, 13.4, 13.8, D - 0.2, D, 'liso', BLANCO);
  techo(0.2, XB - 0.2, ZB + 0.2, D - 0.2, 13.42, 'concreto', 0x8f8e8b);
  caja(2.0, 3.3, 13.4, 13.78, 6.6, 7.6, 'metal', 0xb4b6b7);
  caja(3.8, 5.1, 13.4, 13.78, 6.6, 7.6, 'metal', 0xb4b6b7);
  caja(7.4, 8.6, 13.4, 13.7, 7.0, 8.2, 'concreto', 0xa5a39f);

  // ---------- LEFT SIDE: blank party wall ----------
  pano('izq', 0, D, 0, 13.4, -0.0 + 0, 'concreto', 0xbdbab8);

  // ---------- BACK (inferred) ----------
  for (const y of [5.2, 8.5, 11.6])
    rejilla(1.2, 9.6, y, y + 1.3, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, D, {vidrio: VMEDIO, marco: MARCO, grosor: 0.05, nx: 2});
    }, {margenX: 0.5, margenY: 0});
  caja(4.6, 5.7, 0, 2.2, D, D + 0.05, 'metal', 0x5a5b60);
  for (const y of [4.2, 7.5, 11.0])
    caja(0, XG, y, y + 0.08, D, D + 0.04, 'liso', JUNTA);
}
