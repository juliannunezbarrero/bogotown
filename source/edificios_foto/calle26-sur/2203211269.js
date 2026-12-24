export const medidas = { ancho: 13.0, fondo: 16.1, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xa3a9b2, CLARO = 0xc6c8c9, REMATE = 0xd3d6d8, PANEL = 0xb9c8d3;
  const ZOCALO = 0x747a82, VID = 0x38505f, OSC = 0x1f2a33, MARCO = 0xd5dade;
  const CUB = 0x9a9da0, JUNTA = 0x8d939c;

  // ---------- Volumes ----------
  // recessed left wing
  caja(0.05, 8.05, 0, 8.3, 7.2, 11.4, 'liso', MURO);
  // long right block
  caja(8.05, 12.9, 0, 8.3, 0.9, 15.9, 'liso', MURO);
  // front strip to the right of the entrance tower
  caja(11.5, 12.9, 0, 8.3, 0.3, 0.9, 'liso', MURO);

  // ---------- Entrance tower (OFICINAS) ----------
  caja(8.05, 8.65, 0, 5.9, 0.1, 0.9, 'liso', CLARO);
  caja(10.9, 11.5, 0, 5.9, 0.1, 0.9, 'liso', CLARO);
  caja(8.05, 11.5, 5.9, 8.9, 0.1, 0.9, 'liso', CLARO);
  caja(8.05, 11.5, 8.3, 8.9, 0.9, 3.6, 'liso', CLARO);
  caja(8.02, 11.53, 8.9, 9.0, 0.06, 3.64, 'metal', REMATE);
  pano('frente', 8.05, 11.5, 7.42, 7.46, 0.09, 'liso', JUNTA);
  aviso('frente', 8.5, 11.05, 6.65, 7.25, 0.07, 'OFICINAS', {fondo: CLARO, tinta: 0x2b3038});
  aviso('frente', 8.8, 10.75, 6.1, 6.5, 0.07, 'TAESCOL', {fondo: CLARO, tinta: 0x3a4048});

  // recessed glazing and door
  ventana('frente', 8.65, 10.9, 2.75, 5.9, 0.9, {vidrio: OSC, marco: 0x8b9299, nx: 3, ny: 3});
  ventana('frente', 8.65, 9.2, 0.1, 2.5, 0.9, {vidrio: OSC, marco: 0x8b9299});
  ventana('frente', 9.2, 10.35, 0.05, 2.5, 0.9, {vidrio: OSC, marco: 0xb5babf, nx: 2});
  ventana('frente', 10.35, 10.9, 0.1, 2.5, 0.9, {vidrio: OSC, marco: 0x8b9299});
  caja(8.65, 10.9, 2.5, 2.75, 0.3, 0.9, 'metal', REMATE);
  caja(9.68, 9.72, 0.9, 1.5, 0.78, 0.9, 'metal', 0xdadada);
  caja(9.83, 9.87, 0.9, 1.5, 0.78, 0.9, 'metal', 0xdadada);
  caja(8.65, 10.9, 0, 0.05, 0.1, 0.9, 'concreto', 0x9a9a98);

  // ---------- Front strip, right of the tower ----------
  ventana('frente', 11.65, 12.75, 4.75, 6.05, 0.3, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 11.65, 12.75, 1.0, 2.9, 0.3, {vidrio: VID, marco: MARCO, nx: 2});
  caja(11.5, 12.9, 3.5, 3.75, 0, 0.3, 'metal', REMATE);
  pano('frente', 11.5, 12.9, 0, 0.4, 0.28, 'liso', ZOCALO);

  // ---------- Left wing main face ----------
  const F = 7.2;
  // upper ribbon: glazing alternating with pale blue panels
  pano('frente', 0.05, 8.0, 4.65, 6.15, F - 0.02, 'liso', PANEL);
  rejilla(0.2, 5.3, 4.75, 6.05, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, F - 0.02, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.02, margenY: 0});
  rejilla(5.75, 7.85, 4.75, 6.05, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, F - 0.02, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.02, margenY: 0});
  caja(0.05, 8.05, 4.55, 4.65, F - 0.1, F, 'metal', REMATE);
  // panel joints
  for (const x of [2.7, 5.5]) {
    pano('frente', x - 0.015, x + 0.015, 6.2, 8.2, F - 0.01, 'liso', JUNTA);
  }
  pano('frente', 0.05, 8.05, 6.35, 6.38, F - 0.01, 'liso', JUNTA);
  // sign
  aviso('frente', 3.7, 7.1, 6.95, 7.85, F - 0.03, 'TAESCOL', {fondo: MURO, tinta: 0x25285c});
  pano('frente', 5.7, 7.0, 6.78, 6.92, F - 0.03, 'liso', 0xc33a3f);
  cuad([6.85, 7.75, F - 0.04], [7.0, 7.75, F - 0.04], [7.4, 8.15, F - 0.04], [7.3, 8.15, F - 0.04], 'liso', 0xc33a3f);
  // continuous canopy over the ground floor
  caja(0.05, 8.05, 3.5, 3.75, 6.92, F, 'metal', REMATE);
  // ground floor: loading doors, office window and door
  pano('frente', 0.05, 8.05, 0, 0.4, F - 0.01, 'liso', ZOCALO);
  for (const x of [0.4, 3.3]) {
    caja(x, x + 2.5, 0, 3.1, F - 0.05, F, 'metal', 0xbfc4c8);
    for (let k = 1; k < 8; k++) {
      pano('frente', x + 0.05, x + 2.45, k * 0.38, k * 0.38 + 0.03, F - 0.06, 'liso', 0x8c9298);
    }
  }
  ventana('frente', 6.1, 6.95, 0.05, 2.5, F, {vidrio: OSC, marco: MARCO});
  ventana('frente', 7.05, 7.9, 1.0, 2.5, F, {vidrio: VID, marco: MARCO});

  // ---------- Return wall of the right block, facing left ----------
  pano('izq', 0.9, 7.2, 4.65, 6.15, 8.03, 'liso', PANEL);
  rejilla(1.2, 6.9, 4.75, 6.05, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 8.03, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.04, margenY: 0});
  rejilla(1.2, 6.7, 1.0, 2.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 8.05, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.25, margenY: 0});
  caja(7.8, 8.05, 3.5, 3.75, 0.9, 7.2, 'metal', REMATE);
  pano('izq', 0.9, 7.2, 0, 0.4, 8.04, 'liso', ZOCALO);

  // ---------- Right side ----------
  rejilla(1.2, 15.4, 4.75, 6.05, 6, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 12.9, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.15, margenY: 0});
  pano('der', 0.3, 15.9, 0, 0.4, 12.91, 'liso', ZOCALO);
  pano('der', 0.3, 15.9, 3.6, 3.66, 12.91, 'liso', JUNTA);

  // ---------- Back ----------
  rejilla(0.4, 9.2, 4.75, 6.05, 4, 1, (a0, a1, y0, y1) => {
    if (a1 < 8.05) ventana('fondo', a0, a1, y0, y1, 11.4, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.15, margenY: 0});
  // fill the small step of the outline behind the wing: the block narrows at the rear
  ventana('fondo', 9.9, 12.5, 4.75, 6.05, 15.9, {vidrio: VID, marco: MARCO, nx: 3});
  caja(10.0, 12.4, 0, 3.0, 15.9, 15.95, 'metal', 0xbfc4c8);
  pano('fondo', 0.05, 8.05, 3.6, 3.66, 11.41, 'liso', JUNTA);

  // ---------- Roof ----------
  techo(0.05, 8.05, 7.2, 11.4, 8.31, 'concreto', CUB);
  techo(8.05, 12.9, 3.6, 15.9, 8.31, 'concreto', CUB);
  // parapets of the left wing
  caja(0.05, 8.05, 8.3, 8.5, 7.15, 7.35, 'metal', REMATE);
  caja(0.05, 8.05, 8.3, 8.5, 11.25, 11.4, 'metal', REMATE);
  caja(0.05, 0.2, 8.3, 8.5, 7.35, 11.25, 'metal', REMATE);
  // parapets of the right block
  caja(12.75, 12.9, 8.3, 8.5, 0.3, 15.9, 'metal', REMATE);
  caja(11.53, 12.75, 8.3, 8.5, 0.27, 0.45, 'metal', REMATE);
  caja(8.05, 8.2, 8.3, 8.5, 3.64, 15.9, 'metal', REMATE);
  caja(8.2, 12.75, 8.3, 8.5, 15.75, 15.9, 'metal', REMATE);
  // low rooftop units, hidden from the street
  caja(9.6, 11.0, 8.3, 8.85, 7.5, 8.7, 'metal', 0xb4b8ba);
  caja(9.8, 10.8, 8.3, 8.75, 11.5, 12.5, 'metal', 0xb4b8ba);
}
