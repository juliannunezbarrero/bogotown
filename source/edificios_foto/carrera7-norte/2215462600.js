// NOTE: no building is clearly visible between the marks (utility poles, trees and a fence dominate).
// This is an inferred low brick building, based on the brick/white structures behind the fence in
// photo 1 and the cadastral outline. Heights, window positions and hidden sides are estimates.
export const medidas = { ancho: 24.1, fondo: 10.7, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9694c, LAD2 = 0xb58a70, CON = 0xa39c91, BLA = 0xd3d2cb;
  const LAM = 0xc9cdce, VID = 0x46525a, MAR = 0xd8d8d4, AZUL = 0x2b4c8c, OCRE = 0xc79a3e;
  const zf = 4.2;

  // ---------- Left volume: two storeys, bare brick ----------
  caja(0.2, 9, 0, 5.6, zf, 10.1, 'ladrillo', LAD2);
  caja(0.15, 9, 2.7, 2.92, zf - 0.06, 10.14, 'concreto', CON);
  caja(0.15, 9, 5.4, 5.62, zf - 0.06, 10.14, 'concreto', CON);
  for (const x of [0.15, 4.45, 8.7]) {
    caja(x, x + 0.28, 0, 5.6, zf - 0.05, zf + 0.1, 'concreto', CON);
    caja(x, x + 0.28, 0, 5.6, 10, 10.14, 'concreto', CON);
  }
  // parapet and light sheet roof
  caja(0.2, 9, 5.6, 6.1, zf, zf + 0.15, 'ladrillo', LAD2);
  caja(0.2, 0.35, 5.6, 6.1, zf, 10.1, 'ladrillo', LAD2);
  caja(0.2, 9, 5.6, 5.8, 9.95, 10.1, 'ladrillo', LAD2);
  inclinado(0.35, 9, 6.0, zf + 0.15, 5.7, 9.95, 'metal', LAM);
  // openings
  ventana('frente', 1.4, 3.3, 3.8, 5.0, zf, {vidrio: VID, marco: MAR, nx: 2});
  ventana('frente', 5.7, 7.6, 3.8, 5.0, zf, {vidrio: VID, marco: MAR, nx: 2});
  ventana('frente', 1.4, 3.3, 1.0, 2.2, zf, {vidrio: VID, marco: MAR, nx: 2});
  caja(5.5, 6.5, 0, 2.2, zf - 0.05, zf + 0.05, 'metal', AZUL);
  ventana('frente', 6.9, 8.3, 1.0, 2.2, zf, {vidrio: VID, marco: MAR, nx: 2});
  for (const x of [1.4, 5.7]) {
    caja(x - 0.1, x + 2, 3.68, 3.8, zf - 0.1, zf + 0.05, 'concreto', CON);
    ventana('fondo', x, x + 1.6, 3.8, 4.9, 10.1, {vidrio: VID, marco: MAR, nx: 2});
  }

  // ---------- Central volume: three storeys, orange brick ----------
  caja(9, 16, 0, 8.2, zf, 10.5, 'ladrillo', LAD);
  for (const y of [2.7, 5.4, 8.0]) {
    caja(8.96, 16.04, y, y + 0.22, zf - 0.08, 10.56, 'concreto', CON);
  }
  for (const x of [9, 12.36, 15.72]) {
    caja(x, x + 0.28, 0, 8.2, zf - 0.06, zf + 0.1, 'concreto', CON);
    caja(x, x + 0.28, 0, 8.2, 10.4, 10.55, 'concreto', CON);
  }
  rejilla(9.3, 15.7, 2.92, 8.0, 2, 2, (a0, a1, y0, y1) => {
    const m = (a0 + a1) / 2;
    ventana('frente', m - 1.05, m + 1.05, y0 + 0.8, y1 - 0.4, zf, {vidrio: VID, marco: MAR, nx: 3});
    caja(m - 1.15, m + 1.15, y0 + 0.68, y0 + 0.8, zf - 0.1, zf + 0.05, 'concreto', CON);
    ventana('fondo', m - 0.8, m + 0.8, y0 + 0.9, y1 - 0.5, 10.5, {vidrio: VID, marco: MAR, nx: 2});
  }, {margenX: 0, margenY: 0});
  // ground floor: metal shutter, door and window
  caja(9.6, 12.1, 0, 2.4, zf - 0.04, zf + 0.05, 'metal', 0x8f979b);
  for (let i = 1; i < 8; i++) {
    caja(9.6, 12.1, i * 0.3, i * 0.3 + 0.04, zf - 0.07, zf, 'metal', 0x747c80);
  }
  caja(12.9, 13.8, 0, 2.2, zf - 0.05, zf + 0.05, 'metal', AZUL);
  ventana('frente', 14.1, 15.5, 1.0, 2.2, zf, {vidrio: VID, marco: MAR, nx: 2});
  // parapet, roof surface, stair head and water tank
  techo(9.15, 15.85, zf + 0.15, 10.35, 8.24, 'concreto', 0x8f8b84);
  caja(9, 16, 8.2, 8.7, zf, zf + 0.15, 'ladrillo', LAD);
  caja(9, 16, 8.2, 8.7, 10.35, 10.5, 'ladrillo', LAD);
  caja(9, 9.15, 8.2, 8.7, zf, 10.5, 'ladrillo', LAD);
  caja(15.85, 16, 8.2, 8.7, zf, 10.5, 'ladrillo', LAD);
  caja(9.6, 12.2, 8.2, 9.3, 7.6, 10, 'ladrillo', LAD2);
  caja(9.5, 12.3, 9.3, 9.4, 7.5, 10.1, 'metal', LAM);
  caja(13.6, 14.8, 8.2, 9.3, 8.4, 9.6, 'liso', 0x30353a);

  // ---------- Right volume: low white building with sheet roof ----------
  caja(16, 23.8, 0, 3.1, zf, 10.5, 'liso', BLA);
  caja(16, 23.8, 3.1, 3.9, 10.35, 10.5, 'liso', BLA);
  inclinado(16, 23.82, 3.12, zf - 0.1, 3.95, 10.5, 'metal', LAM);
  cuad([23.8, 3.0, zf], [23.8, 3.0, 10.5], [23.8, 3.94, 10.5], [23.8, 3.12, zf], 'liso', BLA);
  for (let i = 0; i <= 12; i++) {
    const x = 16.05 + i * 0.64;
    cuad([x, 3.17, zf - 0.1], [x + 0.06, 3.17, zf - 0.1], [x + 0.06, 3.99, 10.5], [x, 3.99, 10.5], 'metal', 0xaeb4b6);
  }
  caja(16, 21.1, 0, 0.6, zf - 0.03, zf + 0.05, 'liso', OCRE);
  ventana('frente', 16.6, 18.4, 1.0, 2.3, zf, {vidrio: VID, marco: AZUL, nx: 2});
  caja(18.9, 20.2, 0, 2.3, zf - 0.07, zf + 0.05, 'metal', AZUL);
  ventana('fondo', 17.2, 18.8, 1.3, 2.4, 10.5, {vidrio: VID, marco: MAR, nx: 2});
  ventana('fondo', 20.8, 22.4, 1.3, 2.4, 10.5, {vidrio: VID, marco: MAR, nx: 2});

  // ---------- Front arm of the L-shaped lot ----------
  caja(21.2, 23.8, 0, 2.8, 0.3, zf, 'liso', BLA);
  caja(21.15, 23.85, 2.8, 2.95, 0.2, zf, 'metal', LAM);
  caja(21.2, 23.8, 0, 0.6, 0.26, 0.35, 'liso', OCRE);
  caja(21.4, 22.3, 0, 2.2, 0.22, 0.35, 'metal', AZUL);
  ventana('frente', 22.55, 23.6, 1.0, 2.2, 0.3, {vidrio: VID, marco: AZUL, nx: 2});
  ventana('der', 1.4, 3.0, 1.0, 2.2, 23.8, {vidrio: VID, marco: AZUL, nx: 2});
}
