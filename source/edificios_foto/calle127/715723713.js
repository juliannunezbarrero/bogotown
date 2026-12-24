export const medidas = { ancho: 11.6, fondo: 10.2, alto: 4.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xdfe3da, JUNTA = 0xc3c9c0, AZUL = 0x2f62c4, AZUL_OSC = 0x234c9f;
  const VERDE = 0x3f6a55, ZOCALO = 0x8d8b84, MARCO = 0x4a4f50, VIDRIO = 0x2b3336;
  const X0 = 0.3, XP = 9.4, X1 = 11.3, ZF = 9.7, ZP = 2.2, H = 2.72;
  const ZR = 4.85, YR = 4.1, YA = 2.6, ZA = -0.5, ZB = 10.2;

  // Main volumes: long white house with a recessed porch at the right end
  caja(X0, XP, 0, H, 0, ZF, 'liso', MURO);
  caja(XP, X1, 0, H, ZP, ZF, 'liso', MURO);
  caja(XP, X1, 0, 0.14, 0, ZP, 'concreto', ZOCALO);

  // Plinth
  caja(X0 - 0.04, XP, 0, 0.22, -0.04, 0, 'concreto', ZOCALO);
  caja(X0 - 0.04, X0, 0, 0.22, 0, ZF, 'concreto', ZOCALO);
  caja(X1, X1 + 0.04, 0, 0.22, ZP, ZF, 'concreto', ZOCALO);
  caja(X0, X1, 0, 0.22, ZF, ZF + 0.04, 'concreto', ZOCALO);

  // Porch posts, beams and ceiling
  caja(X1 - 0.12, X1, 0.14, H, 0, 0.12, 'metal', VERDE);
  caja(XP, X1, 2.52, H, 0, 0.12, 'metal', VERDE);
  caja(X1 - 0.12, X1, 2.52, H, 0.12, ZP, 'metal', VERDE);
  cuad([XP, 2.7, 0], [X1, 2.7, 0], [X1, 2.7, ZP], [XP, 2.7, ZP], 'liso', 0xb9bfb8);

  // Gable ends
  for (const x of [X0, X1]) {
    cuad([x, YR - 0.02, ZR], [x, H, ZF], [x, H, ZR], [x, H, 0], 'liso', MURO);
  }

  // Two-slope blue metal roof with overhanging eaves
  inclinado(0, 11.6, YA, ZA, YR, ZR, 'metal', AZUL);
  inclinado(0, 11.6, YA, ZB, YR, ZR, 'metal', AZUL);
  // underside, visible from the street
  cuad([0, YA - 0.03, ZA], [11.6, YA - 0.03, ZA], [11.6, YR - 0.03, ZR], [0, YR - 0.03, ZR], 'liso', 0xaeb6bb);
  cuad([0, YA - 0.03, ZB], [11.6, YA - 0.03, ZB], [11.6, YR - 0.03, ZR], [0, YR - 0.03, ZR], 'liso', 0xaeb6bb);

  // Sheet ribs
  for (let i = 0; i < 29; i++) {
    const x = 0.17 + i * 0.4;
    inclinado(x, x + 0.06, YA + 0.025, ZA, YR + 0.025, ZR, 'metal', AZUL_OSC);
    inclinado(x, x + 0.06, YA + 0.025, ZB, YR + 0.025, ZR, 'metal', AZUL_OSC);
  }
  // Ridge cap and eave trims
  caja(0, 11.6, YR - 0.05, 4.2, ZR - 0.14, ZR + 0.14, 'metal', AZUL_OSC);
  caja(0, 11.6, YA - 0.11, YA + 0.03, ZA, ZA + 0.06, 'metal', AZUL_OSC);
  caja(0, 11.6, YA - 0.11, YA + 0.03, ZB - 0.06, ZB, 'metal', AZUL_OSC);
  // Verge trims
  for (const x of [0, 11.6]) {
    cuad([x, YA - 0.11, ZA], [x, YA + 0.03, ZA], [x, YR + 0.03, ZR], [x, YR - 0.11, ZR], 'metal', AZUL_OSC);
    cuad([x, YA - 0.11, ZB], [x, YA + 0.03, ZB], [x, YR + 0.03, ZR], [x, YR - 0.11, ZR], 'metal', AZUL_OSC);
  }

  // Green structural posts on the facade
  for (const x of [X0, 4.95, XP - 0.09]) {
    caja(x, x + 0.09, 0.22, H, -0.05, 0, 'metal', VERDE);
  }
  // Wall panel joints
  for (let x = 1.45; x < 9.2; x += 1.16) {
    if ((x > 2.85 && x < 4.4) || (x > 6.25 && x < 7.8)) continue;
    pano('frente', x, x + 0.025, 0.22, H, -0.008, 'liso', JUNTA);
  }
  for (let x = 1.45; x < 11; x += 1.16) {
    pano('fondo', x, x + 0.025, 0.22, H, ZF + 0.008, 'liso', JUNTA);
  }
  for (let z = 1.2; z < 9.5; z += 1.2) {
    pano('izq', z, z + 0.025, 0.22, H, X0 - 0.008, 'liso', JUNTA);
    if (z > ZP) pano('der', z, z + 0.025, 0.22, H, X1 + 0.008, 'liso', JUNTA);
  }

  // Main facade: two dark barred windows
  const op = {vidrio: VIDRIO, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 4, ny: 2};
  for (const x of [2.95, 6.35]) {
    ventana('frente', x, x + 1.35, 1.0, 2.2, 0, op);
    caja(x - 0.06, x + 1.41, 0.93, 1.0, -0.08, 0, 'concreto', 0xb5b5ac);
  }

  // Porch: door and window on the recessed wall
  caja(9.6, 10.5, 0.14, 2.24, ZP - 0.05, ZP, 'metal', VERDE);
  ventana('frente', 9.75, 10.35, 1.3, 2.05, ZP - 0.05, {vidrio: VIDRIO, marco: MARCO, grosor: 0.04, saliente: 0.03});
  ventana('frente', 10.65, 11.15, 1.0, 2.2, ZP, {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, nx: 2, ny: 2});

  // Sides and back (inferred)
  ventana('izq', 2.4, 3.7, 1.0, 2.2, X0, op);
  ventana('izq', 6.2, 7.5, 1.0, 2.2, X0, op);
  ventana('der', 5.4, 6.7, 1.0, 2.2, X1, op);
  ventana('fondo', 2.0, 3.35, 1.0, 2.2, ZF, op);
  ventana('fondo', 7.6, 8.95, 1.0, 2.2, ZF, op);
  caja(5.2, 6.1, 0, 2.15, ZF, ZF + 0.05, 'metal', VERDE);
}
