export const medidas = { ancho: 15.8, fondo: 10.0, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e4, BLANCO2 = 0xdcdbd7, ROJO = 0xa5303a, ROJO2 = 0x8a2831;
  const REJA = 0xf0f0ee, VID = 0x55636c, GRIS = 0x8b8984, TEJA = 0x75695f;
  const ZP = 1.6;   // ground floor wall
  const ZA = 0.6;   // projecting upper floor
  const ZR = 2.6;   // recessed garage porch
  const ZF = -1.4;  // front fence
  const XD = 15.58;

  // ---------- Front yard ----------
  caja(0.02, 15.75, 0, 0.1, ZF, 2.7, 'concreto', 0x9c978d);
  techo(3.0, 13.0, -1.05, 1.3, 0.12, 'liso', 0x62753f);
  techo(13.6, 15.35, -1.2, ZR, 0.13, 'liso', 0xa9705f);

  // ---------- Main volumes ----------
  caja(0.02, 3.9, 0, 3.05, ZP, 6.62, 'liso', BLANCO);
  caja(3.9, 12.6, 0, 3.05, ZP, 9.85, 'liso', BLANCO);
  caja(12.6, XD, 0, 3.05, ZR, 9.85, 'liso', BLANCO);
  caja(15.38, XD, 0, 3.05, ZP, ZR, 'liso', BLANCO);
  caja(0.02, 3.9, 3.05, 6.3, ZA, 6.62, 'liso', BLANCO);
  caja(3.9, XD, 3.05, 6.3, ZA, 9.85, 'liso', BLANCO);

  // Slab edge and plinth
  caja(0.02, XD, 2.97, 3.12, ZA - 0.05, ZP + 0.05, 'liso', BLANCO2);
  caja(0.02, 0.9, 0.1, 0.4, ZP - 0.04, ZP + 0.02, 'liso', GRIS);
  caja(3.0, 12.6, 0.1, 0.4, ZP - 0.04, ZP + 0.02, 'liso', GRIS);

  // ---------- Parapets and roof ----------
  caja(0.02, XD, 6.25, 6.6, ZA, ZA + 0.2, 'liso', BLANCO);
  caja(0.02, XD, 6.6, 6.67, ZA - 0.05, ZA + 0.25, 'liso', BLANCO2);
  caja(0.02, 0.2, 6.25, 6.55, ZA + 0.2, 6.62, 'liso', BLANCO2);
  caja(0.2, 3.9, 6.25, 6.55, 6.44, 6.62, 'liso', BLANCO2);
  techo(0.2, 3.9, ZA + 0.2, 6.44, 6.32, 'concreto', 0x8d8a83);
  inclinado(3.9, XD, 6.45, 0.8, 7.1, 5.3, 'concreto', TEJA);
  inclinado(3.9, XD, 6.45, 9.85, 7.1, 5.3, 'concreto', TEJA);
  for (const x of [3.9, XD]) {
    cuad([x, 6.45, 0.8], [x, 7.1, 5.3], [x, 6.45, 9.85], [x, 6.25, 5.3], 'liso', BLANCO2);
    cuad([x, 6.25, 0.8], [x, 6.45, 0.8], [x, 6.25, 5.3], [x, 6.25, 5.2], 'liso', BLANCO2);
    cuad([x, 6.25, 9.85], [x, 6.45, 9.85], [x, 6.25, 5.3], [x, 6.25, 5.4], 'liso', BLANCO2);
  }
  pano('fondo', 3.9, XD, 6.25, 6.45, 9.85, 'liso', BLANCO2);
  caja(3.9, XD, 7.06, 7.15, 5.2, 5.4, 'concreto', 0x655a51);
  // Red chimney
  caja(14.65, 15.1, 6.2, 7.6, 2.8, 3.25, 'ladrillo', ROJO);
  caja(14.58, 15.17, 7.6, 7.7, 2.73, 3.32, 'liso', ROJO2);

  // ---------- Upper floor windows ----------
  const altas = [[1.1, 2.6, 2], [5.1, 7.5, 3], [8.9, 11.2, 3], [12.8, 15.1, 4]];
  for (const [a, b, n] of altas) {
    ventana('frente', a, b, 4.4, 5.8, ZA, {vidrio: VID, marco: REJA, nx: n, ny: 1});
    caja(a - 0.1, b + 0.1, 4.28, 4.37, ZA - 0.12, ZA + 0.02, 'liso', BLANCO2);
  }

  // ---------- Ground floor ----------
  // Entrance door and tall side window behind the left gate
  caja(0.55, 1.6, 0.1, 2.55, ZP - 0.05, ZP + 0.02, 'liso', REJA);
  ventana('frente', 0.65, 1.5, 1.1, 2.45, ZP - 0.05, {vidrio: VID, marco: REJA, nx: 3, ny: 2, grosor: 0.05});
  pano('frente', 0.68, 1.47, 0.25, 0.95, ZP - 0.06, 'liso', BLANCO2);
  caja(1.38, 1.44, 0.98, 1.08, ZP - 0.1, ZP - 0.04, 'metal', 0x777777);
  ventana('frente', 1.85, 2.75, 0.9, 2.55, ZP, {vidrio: VID, marco: REJA, nx: 4, ny: 2, grosor: 0.05});
  // High horizontal window
  ventana('frente', 4.8, 6.9, 1.85, 2.65, ZP, {vidrio: VID, marco: REJA, nx: 3, ny: 1});
  caja(4.7, 7.0, 1.74, 1.82, ZP - 0.1, ZP + 0.02, 'liso', BLANCO2);
  // Wide window with vertical bars
  ventana('frente', 8.7, 11.1, 1.05, 2.65, ZP, {vidrio: 0x7d8789, marco: REJA, nx: 8, ny: 1, grosor: 0.06});
  caja(8.6, 11.2, 0.94, 1.02, ZP - 0.1, ZP + 0.02, 'liso', BLANCO2);
  // Wall lantern
  caja(11.92, 11.98, 1.95, 2.01, ZP - 0.2, ZP + 0.02, 'metal', 0x2b2b2b);
  caja(11.86, 12.04, 1.98, 2.28, ZP - 0.26, ZP - 0.1, 'metal', 0x3a3a38);

  // Recessed garage door, glazed on top
  caja(12.7, 15.34, 0.1, 2.75, ZR - 0.06, ZR + 0.02, 'liso', REJA);
  rejilla(12.75, 15.3, 1.45, 2.65, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZR - 0.06, {vidrio: 0x3f494f, marco: REJA, nx: 3, ny: 3, grosor: 0.05, saliente: 0.04});
  }, {margenX: 0.06, margenY: 0});
  rejilla(12.75, 15.3, 0.2, 1.35, 3, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, ZR - 0.075, 'liso', BLANCO2);
  }, {margenX: 0.08, margenY: 0.03});

  // ---------- Red brick fence with white railings ----------
  const pilares = [[0.02, 0.27], [2.75, 3.4], [5.75, 6.35], [8.35, 8.95], [11.0, 11.5], [13.05, 13.6], [15.35, 15.75]];
  for (const [a, b] of pilares) {
    caja(a, b, 0, 2.2, ZF, ZF + 0.4, 'ladrillo', ROJO);
    caja(a, b, 2.2, 2.27, ZF - 0.03, ZF + 0.43, 'liso', ROJO2);
  }
  for (let i = 1; i < 5; i++) {
    const a = pilares[i][1], b = pilares[i + 1][0];
    caja(a, b, 0, 0.8, ZF + 0.08, ZF + 0.32, 'ladrillo', ROJO);
    caja(a, b, 0.8, 0.86, ZF + 0.05, ZF + 0.35, 'liso', ROJO2);
    baranda('frente', a, b, 0.86, ZF + 0.2, {alto: 0.95, color: REJA, cada: 0.16});
  }
  // White gates
  for (const [a, b] of [[0.27, 2.75], [13.6, 15.35]]) {
    const m = (a + b) / 2;
    baranda('frente', a, b, 0.1, ZF + 0.2, {alto: 2.0, color: REJA, cada: 0.14});
    caja(a, b, 0.1, 0.2, ZF + 0.17, ZF + 0.23, 'metal', REJA);
    caja(a, b, 1.05, 1.12, ZF + 0.17, ZF + 0.23, 'metal', REJA);
    caja(m - 0.04, m + 0.04, 0.1, 2.12, ZF + 0.16, ZF + 0.24, 'metal', REJA);
  }
  // Low side walls closing the yard
  caja(0.02, 0.17, 0, 2.0, ZF + 0.4, ZP, 'liso', BLANCO2);
  caja(15.43, XD, 0, 2.0, ZF + 0.4, ZP, 'liso', BLANCO2);

  // ---------- Back facade (inferred) ----------
  for (const [a, b] of [[4.8, 6.8], [8.6, 10.6], [12.4, 14.4]]) {
    ventana('fondo', a, b, 4.3, 5.7, 9.85, {vidrio: VID, marco: REJA, nx: 3, ny: 1});
    ventana('fondo', a, b, 1.0, 2.5, 9.85, {vidrio: VID, marco: REJA, nx: 3, ny: 1});
  }
  ventana('fondo', 1.2, 2.7, 4.3, 5.6, 6.62, {vidrio: VID, marco: REJA, nx: 2, ny: 1});
  caja(1.4, 2.4, 0, 2.2, 6.58, 6.66, 'liso', 0xc9c7c0);
}
