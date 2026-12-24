export const medidas = { ancho: 26.6, fondo: 71.7, alto: 13.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d8df, BLANCO2 = 0xc3c9d1, JUNTA = 0x8d959e, VERDE = 0x35473f;
  const OSCURO = 0x2c3336, VIDRIO = 0x53656f, VIDRIO2 = 0x26333a, MARCO = 0xb4babf, GRIS = 0x85898a;
  const X0 = 0.15, X1 = 26.45, XB = 15.6, ZF = 0.1, ZM = 30, ZB = 71.55;
  const Y1 = 3.3, V1 = 4.8, V2 = 6.6, V3 = 7.9, V4 = 9.4, YT = 10.4, YC = 11;

  // Recessed cores: front block plus long rear wing
  caja(X0 + 0.2, X1 - 0.2, Y1, YT, ZF + 0.2, ZM - 0.2, 'liso', BLANCO2);
  caja(XB + 0.2, X1 - 0.2, Y1, YT, ZM - 0.2, ZB - 0.2, 'liso', BLANCO2);
  caja(X0, X1 - 0.75, 0, Y1, 0.7, ZM, 'liso', BLANCO2);
  caja(XB, X1 - 0.75, 0, Y1, ZM, ZB, 'liso', BLANCO2);

  // White panel bands wrapping both volumes
  const bandas = [[Y1, V1], [V2, V3], [V4, YT]];
  for (const [a, b] of bandas) {
    caja(X0, X1, a, b, ZF, ZM, 'liso', BLANCO);
    caja(XB, X1, a, b, ZM, ZB, 'liso', BLANCO);
  }
  // Main facade: blank white panels on the first upper level
  caja(X0, X1 - 0.2, V1, V2, ZF, 0.5, 'liso', BLANCO);
  // Left side: mostly blank on the first upper level
  caja(X0, 0.5, V1, V2, 0.5, ZM, 'liso', BLANCO);

  // Soffits over the recessed ground floor
  cuad([X1 - 0.8, Y1, ZF], [X1, Y1, ZF], [X1, Y1, ZB], [X1 - 0.8, Y1, ZB], 'liso', GRIS);
  cuad([X0, Y1, ZF], [X1, Y1, ZF], [X1, Y1, 0.75], [X0, Y1, 0.75], 'liso', GRIS);

  // Main facade: low white wall, dark clerestory and coiled wire above
  caja(X0, X1, 0, 2.45, ZF, 0.72, 'liso', BLANCO);
  caja(X0, X1, 0, 0.3, 0.04, 0.3, 'concreto', GRIS);
  rejilla(X0 + 0.1, X1 - 0.8, 2.45, Y1, 14, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 0.68, {vidrio: VIDRIO2, marco: OSCURO, nx: 2});
  }, {margenX: 0.03, margenY: 0.02});
  const nz = 52, paso = (X1 - X0 - 0.2) / nz;
  for (let i = 0; i < nz; i++) {
    const a = X0 + 0.1 + i * paso, b = a + paso;
    const ya = i % 2 ? 2.95 : 2.45, yb = i % 2 ? 2.45 : 2.95;
    cuad([a, ya, 0.2], [b, yb, 0.2], [b, yb + 0.05, 0.2], [a, ya + 0.05, 0.2], 'metal', 0xb9bfc4);
  }
  for (let i = 0; i <= 8; i++) {
    const x = X0 + 0.1 + i * (X1 - X0 - 0.3) / 8;
    caja(x, x + 0.1, 2.45, Y1, 0.15, 0.25, 'metal', OSCURO);
  }

  // Main facade: upper ribbon window
  rejilla(X0 + 0.3, X1 - 0.3, V3, V4, 16, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, ZF + 0.2, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  }, {margenX: 0.03, margenY: 0.02});

  // Main facade: panel joints
  for (let i = 1; i < 16; i++) {
    const x = X0 + i * (X1 - X0) / 16;
    pano('frente', x - 0.02, x + 0.02, Y1, V3, ZF - 0.012, 'liso', JUNTA);
    pano('frente', x - 0.02, x + 0.02, V4, YT, ZF - 0.012, 'liso', JUNTA);
    if (i % 2 === 0) pano('frente', x - 0.02, x + 0.02, 0.3, 2.45, ZF - 0.012, 'liso', JUNTA);
  }
  for (const y of [V1, V2]) pano('frente', X0, X1, y - 0.025, y + 0.025, ZF - 0.014, 'liso', JUNTA);
  pano('frente', X0, X1, Y1, Y1 + 0.12, ZF - 0.016, 'liso', OSCURO);

  // Long right facade: ribbons, spandrel joints and recessed dark ground floor
  const nd = 24, pz = (ZB - ZF - 0.6) / nd;
  for (let i = 0; i < nd; i++) {
    const a = ZF + 0.3 + i * pz, b = a + pz;
    ventana('der', a + 0.05, b - 0.05, V1 + 0.02, V2 - 0.02, X1 - 0.2, {vidrio: VIDRIO, marco: MARCO, nx: 2});
    ventana('der', a + 0.05, b - 0.05, V3 + 0.02, V4 - 0.02, X1 - 0.2, {vidrio: VIDRIO, marco: MARCO, nx: 2});
    if (i > 0) {
      ventana('der', a + 0.08, b - 0.08, 0.35, Y1 - 0.15, X1 - 0.75, {vidrio: VIDRIO2, marco: OSCURO, nx: 2, ny: 2});
      for (const [c, d] of bandas) pano('der', a - 0.025, a + 0.025, c, d, X1 + 0.012, 'liso', JUNTA);
      caja(X1 - 0.21, X1 - 0.02, V1, V2, a - 0.05, a + 0.05, 'metal', BLANCO);
      caja(X1 - 0.21, X1 - 0.02, V3, V4, a - 0.05, a + 0.05, 'metal', BLANCO);
    }
    if (i % 2 === 0 && i > 0) caja(X1 - 0.4, X1 - 0.1, 0, Y1, a - 0.15, a + 0.15, 'liso', BLANCO2);
    pano('der', a + pz / 2 - 0.015, a + pz / 2 + 0.015, Y1, V1, X1 + 0.012, 'liso', JUNTA);
  }
  pano('der', ZF, ZB, Y1, Y1 + 0.12, X1 + 0.016, 'liso', OSCURO);

  // Side access: reddish-brown entrance enclosure, landing and railing
  caja(X1 - 0.8, X1 + 0.05, 0, 2.6, 3.4, 5.8, 'metal', 0x4c2b2a);
  pano('der', 4.57, 4.63, 0.1, 2.5, X1 + 0.065, 'metal', 0x2d1c1c);
  caja(X1 - 0.8, X1 + 0.05, 0, 0.3, 5.8, 24, 'concreto', 0x9a9a95);
  baranda('der', 6, 23.8, 0.3, X1 - 0.04, {alto: 1, color: 0xc2c7ca, cada: 0.6});

  // Left facade: upper ribbon and panel joints
  rejilla(ZF + 0.3, ZM - 0.3, V3, V4, 10, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, X0 + 0.2, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  }, {margenX: 0.05, margenY: 0.02});
  for (let i = 1; i < 10; i++) {
    const z = ZF + i * (ZM - ZF) / 10;
    pano('izq', z - 0.02, z + 0.02, Y1, V3, X0 - 0.012, 'liso', JUNTA);
    pano('izq', z - 0.02, z + 0.02, V4, YT, X0 - 0.012, 'liso', JUNTA);
  }
  pano('izq', ZF, ZM, Y1, Y1 + 0.12, X0 - 0.014, 'liso', OSCURO);

  // Rear courtyard faces and back
  for (const [c, d] of [[V1, V2], [V3, V4]]) {
    rejilla(ZM + 0.3, ZB - 0.3, c, d, 14, 1, (a, b, e, f) => {
      ventana('izq', a, b, e, f, XB + 0.2, {vidrio: VIDRIO, marco: MARCO, nx: 2});
    }, {margenX: 0.05, margenY: 0.02});
    rejilla(X0 + 0.4, XB - 0.2, c, d, 5, 1, (a, b, e, f) => {
      ventana('fondo', a, b, e, f, ZM - 0.2, {vidrio: VIDRIO, marco: MARCO, nx: 2});
    }, {margenX: 0.05, margenY: 0.02});
    rejilla(XB + 0.3, X1 - 0.3, c, d, 4, 1, (a, b, e, f) => {
      ventana('fondo', a, b, e, f, ZB - 0.2, {vidrio: VIDRIO, marco: MARCO, nx: 2});
    }, {margenX: 0.05, margenY: 0.02});
  }
  rejilla(ZM + 1, ZB - 1, 0.9, 2.7, 10, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, XB, {vidrio: VIDRIO2, marco: MARCO, nx: 2});
  }, {margenX: 0.6});
  caja(18, 20.2, 0, 2.5, ZB - 0.05, ZB + 0.06, 'metal', 0x59615f);

  // Dark green projecting cornice / parapet around the L-shaped roof
  caja(0, 26.6, YT, YC, -0.1, 0.35, 'metal', VERDE);
  caja(0, 0.4, YT, YC, 0.35, 30.15, 'metal', VERDE);
  caja(26.15, 26.6, YT, YC, 0.35, 71.7, 'metal', VERDE);
  caja(0.4, XB, YT, YC, 29.75, 30.15, 'metal', VERDE);
  caja(XB - 0.15, XB + 0.3, YT, YC, 30.15, 71.7, 'metal', VERDE);
  caja(XB + 0.3, 26.15, YT, YC, 71.3, 71.7, 'metal', VERDE);
  pano('frente', 0, 26.6, YC - 0.12, YC, -0.115, 'metal', 0x566b61);

  // Roof surfaces, stair core and mechanical equipment
  techo(0.4, 26.15, 0.35, 29.75, YT + 0.04, 'concreto', 0x7e807d);
  techo(XB + 0.3, 26.15, 29.75, 71.3, YT + 0.04, 'concreto', 0x7e807d);
  caja(9, 14, YT, 13, 17, 23, 'liso', BLANCO2);
  caja(8.8, 14.2, 13, 13.2, 16.8, 23.2, 'concreto', GRIS);
  pano('frente', 10.8, 11.8, YT + 0.05, 12.5, 16.98, 'metal', 0x59615f);
  for (let i = 0; i < 5; i++) {
    const z = 34 + i * 7;
    caja(19.5, 21.8, YT, 11.7, z, z + 1.8, 'metal', 0xa4a9aa);
    pano('izq', z + 0.2, z + 1.6, YT + 0.25, 11.5, 19.485, 'metal', 0x555c60);
  }
  for (let i = 0; i < 3; i++) {
    caja(18, 20, YT, 11.6, 9 + i * 5, 11 + i * 5, 'metal', 0xa4a9aa);
  }
}
