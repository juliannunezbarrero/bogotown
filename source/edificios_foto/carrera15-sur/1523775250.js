export const medidas = { ancho: 10, fondo: 7.5, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x3b3d45, NEGRO = 0x222327, ROJO = 0xc9402f, NARANJA = 0xe0502c;
  const BLANCO = 0xd3d0c9, JUNTA = 0xa9a69f, MARCO = 0x17181b, VID = 0x46525a;
  const MATE = 0x87918f, REJA = 0xc4c5c2;
  const X0 = 0.45, X1 = 4.1, X2 = 6.4, X3 = 10, ZB = 7.4;
  const Z1 = 0, Z2 = 0.4, Z3 = 0.75;

  // ---------- Ground floor ----------
  caja(X0, X3, 0, 2.95, 0.5, ZB, 'liso', BLANCO);
  caja(X0, 1.4, 0, 2.95, 0, 0.5, 'liso', BLANCO);
  caja(3.75, 4.35, 0, 2.95, 0, 0.5, 'liso', BLANCO);
  caja(6.6, 7.0, 0, 2.95, 0, 0.5, 'liso', BLANCO);
  caja(9.6, X3, 0, 2.95, 0.3, 0.5, 'liso', 0xb9b5ab);
  // cladding joints
  for (let i = 1; i < 5; i++) {
    const y = i * 0.59;
    pano('frente', X0, 1.4, y, y + 0.02, -0.006, 'liso', JUNTA);
    pano('frente', 3.75, 4.35, y, y + 0.02, -0.006, 'liso', JUNTA);
    pano('frente', 6.6, 7.0, y, y + 0.02, -0.006, 'liso', JUNTA);
    pano('izq', 0, 0.95, y, y + 0.02, X0 - 0.006, 'liso', JUNTA);
    pano('izq', 4.45, ZB, y, y + 0.02, X0 - 0.006, 'liso', JUNTA);
  }
  // main glazed entrance
  caja(1.4, 3.75, 0, 2.95, 0.2, 0.5, 'liso', MARCO);
  ventana('frente', 1.42, 2.1, 0.05, 2.9, 0.2, {vidrio: VID, marco: MARCO});
  ventana('frente', 2.1, 3.0, 0.05, 2.9, 0.2, {vidrio: VID, marco: MARCO, grosor: 0.09});
  ventana('frente', 3.0, 3.73, 0.05, 2.9, 0.2, {vidrio: VID, marco: MARCO});
  caja(2.82, 2.86, 0.9, 1.7, 0.1, 0.2, 'metal', 0xb0b0b0);
  // shop window on a low white plinth
  caja(4.35, 6.6, 0, 0.35, 0.02, 0.5, 'liso', BLANCO);
  caja(4.35, 6.6, 0.35, 2.95, 0.12, 0.5, 'liso', MARCO);
  ventana('frente', 4.37, 6.58, 0.37, 2.9, 0.12, {vidrio: VID, marco: MARCO, grosor: 0.09, nx: 2});
  // barred window and door to the upper floors
  ventana('frente', 7.1, 8.2, 0.45, 2.75, 0.5, {vidrio: 0x3d454a, marco: MARCO, grosor: 0.09});
  ventana('frente', 8.2, 9.5, 0.02, 2.8, 0.5, {vidrio: 0x3d454a, marco: MARCO, grosor: 0.12, nx: 2});
  for (let i = 0; i < 7; i++) {
    const x = 7.25 + i * 0.13;
    caja(x, x + 0.02, 0.54, 2.66, 0.42, 0.5, 'metal', REJA);
  }
  for (let j = 0; j < 6; j++) {
    const y = 0.8 + j * 0.32;
    caja(7.19, 8.11, y, y + 0.02, 0.41, 0.5, 'metal', REJA);
  }
  for (let i = 0; i < 8; i++) {
    const x = 8.38 + i * 0.13;
    caja(x, x + 0.022, 0.7, 2.68, 0.42, 0.5, 'metal', REJA);
  }
  for (let j = 0; j < 4; j++) {
    const y = 0.75 + j * 0.6;
    caja(8.32, 9.38, y, y + 0.025, 0.41, 0.5, 'metal', REJA);
  }
  caja(8.32, 9.38, 0.12, 0.7, 0.42, 0.5, 'metal', MARCO);
  // utility meter boxes
  caja(9.68, 9.93, 1.2, 1.6, 0.24, 0.3, 'metal', 0x8d8f8d);
  caja(9.68, 9.93, 1.75, 2.15, 0.24, 0.3, 'metal', 0x9b9c98);

  // ---------- Orange strip and sign fascia ----------
  caja(0.2, X3, 2.95, 3.07, -0.25, ZB, 'liso', NARANJA);
  caja(0.3, X3, 3.07, 3.7, -0.15, ZB, 'liso', NEGRO);
  aviso('frente', 1.4, 4.0, 3.11, 3.67, -0.165, "DUNKIN'", {fondo: NEGRO, tinta: 0xf0532d});
  aviso('izq', 0.9, 3.3, 3.11, 3.67, 0.285, "DUNKIN'", {fondo: NEGRO, tinta: 0xf0532d});

  // ---------- Upper floors: three stepped volumes ----------
  caja(X0, X1, 3.7, 8.55, Z1, ZB, 'liso', GRIS);
  caja(X1, X2, 3.7, 8.55, Z2, ZB, 'liso', GRIS);
  caja(X2, X3, 3.7, 8.55, Z3, ZB, 'liso', GRIS);
  // red returns, visible from the right
  pano('der', Z1, Z2, 3.7, 8.55, X1 + 0.012, 'liso', ROJO);
  pano('der', Z2, Z3, 3.7, 8.55, X2 + 0.012, 'liso', ROJO);

  // left bay
  ventana('frente', 1.4, 3.65, 3.85, 5.7, Z1, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 1.4, 3.65, 6.65, 8.25, Z1, {vidrio: VID, marco: MARCO, nx: 2});
  // central bay: four small frosted windows
  const filas = [[3.85, 4.5], [5.0, 5.65], [6.2, 6.85], [7.45, 8.1]];
  for (const f of filas) {
    ventana('frente', 4.5, 6.0, f[0], f[1], Z2, {vidrio: MATE, marco: MARCO, grosor: 0.06});
  }
  // right bay
  ventana('frente', 6.8, 9.0, 4.3, 5.6, Z3, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 6.8, 9.0, 6.95, 8.15, Z3, {vidrio: VID, marco: MARCO, nx: 2});
  // downpipe at the right-hand end
  caja(9.75, 9.83, 3.7, 8.55, Z3 - 0.08, Z3, 'metal', 0x55575c);

  // ---------- Left side ----------
  ventana('izq', 1.0, 4.4, 0.3, 2.85, X0, {vidrio: VID, marco: MARCO, grosor: 0.09, nx: 3});
  for (const h of [[3.95, 5.7], [6.65, 8.25]]) {
    ventana('izq', 0.9, 3.4, h[0], h[1], X0, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
    ventana('izq', 4.6, 6.7, h[0], h[1], X0, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  }

  // ---------- Back ----------
  for (const h of [[4.4, 5.6], [7.0, 8.1]]) {
    ventana('fondo', 1.6, 3.4, h[0], h[1], ZB, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 4.8, 5.7, h[0], h[1], ZB, {vidrio: MATE, marco: MARCO});
    ventana('fondo', 7.0, 8.8, h[0], h[1], ZB, {vidrio: VID, marco: MARCO, nx: 2});
  }
  caja(4.8, 5.7, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x4b4d52);

  // ---------- Stepped eaves, parapet and roof ----------
  const E = [[0, X1, -0.5], [X1, X2, -0.1], [X2, X3, 0.25]];
  for (const e of E) {
    caja(e[0], e[1], 8.55, 8.88, e[2], 7.5, 'liso', ROJO);
    caja(e[0], e[1], 8.88, 9.05, e[2], 7.5, 'liso', GRIS);
    caja(e[0], e[1], 9.05, 9.4, e[2], e[2] + 0.2, 'liso', GRIS);
    caja(e[0], e[1], 9.05, 9.4, 7.3, 7.5, 'liso', GRIS);
    // dark soffit
    cuad([e[0] + 0.02, 8.54, e[2] + 0.02], [e[1], 8.54, e[2] + 0.02],
         [e[1], 8.54, e[2] + 0.5], [e[0] + 0.02, 8.54, e[2] + 0.5], 'liso', NEGRO);
  }
  cuad([0.02, 8.54, 0], [X0, 8.54, 0], [X0, 8.54, 7.48], [0.02, 8.54, 7.48], 'liso', NEGRO);
  caja(0, 0.2, 9.05, 9.4, -0.3, 7.3, 'liso', GRIS);
  caja(9.8, 10, 9.05, 9.4, 0.45, 7.3, 'liso', GRIS);
  caja(X1 - 0.2, X1, 9.05, 9.4, -0.3, 0.1, 'liso', GRIS);
  caja(X2 - 0.2, X2, 9.05, 9.4, 0.1, 0.45, 'liso', GRIS);
  techo(0.2, 9.8, 0.45, 7.3, 9.06, 'concreto', 0x7d7c78);
  // roof hatch and small equipment
  caja(7.2, 8.4, 9.05, 9.35, 5.2, 6.4, 'metal', 0x8a8c8d);
  caja(2.0, 2.9, 9.05, 9.38, 4.8, 5.5, 'metal', 0x9a9c9c);
}
