export const medidas = { ancho: 9.4, fondo: 36.3, alto: 4.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e2, BLANCO2 = 0xd6d6d4, NEGRO = 0x262527, ROJO = 0xb8352b;
  const AZUL = 0x2b3a63, NARANJA = 0xe0603a, MAGENTA = 0xa8327c, VERDE = 0x1f5a38;
  const GRIS = 0x8d9092, MARCO = 0xc9cbcc, VID = 0x39444a, TECHO = 0x8b8a86;
  const XD = 5.4;      // plane of the right (forecourt) side wall
  const ZF = 36.0;     // back plane
  const ZA = 31.0;     // start of the wider rear volume

  // ---------- MASSING ----------
  caja(0.85, XD, 0, 3.9, 0, ZA, 'liso', BLANCO);
  caja(0, 0.85, 0, 2.9, 0, 4, 'liso', BLANCO);
  caja(0, 0.85, 0, 3.9, 4, ZA, 'liso', BLANCO2);
  caja(0, 8.9, 0, 3.9, ZA, ZF, 'liso', BLANCO);

  // roofs
  techo(0.85, XD, 0.1, ZA, 3.92, 'concreto', TECHO);
  techo(0, 0.85, 4, ZA, 3.92, 'concreto', TECHO);
  techo(0, 8.9, ZA, ZF, 3.92, 'concreto', TECHO);
  techo(0, 0.85, 0, 4, 2.92, 'concreto', 0xa9a8a4);

  // parapets
  caja(0.85, XD, 3.9, 4.22, 0, 0.18, 'liso', BLANCO);
  caja(0.85, 1.03, 3.9, 4.22, 0.18, 4, 'liso', BLANCO);
  caja(0, 1.03, 3.9, 4.22, 4, 4.18, 'liso', BLANCO);
  caja(0, 0.18, 3.9, 4.22, 4.18, ZF, 'liso', BLANCO2);
  caja(XD - 0.18, XD, 3.9, 4.22, 0.18, ZA, 'liso', BLANCO);
  caja(XD - 0.18, 8.9, 3.9, 4.22, ZA, ZA + 0.18, 'liso', BLANCO);
  caja(8.72, 8.9, 3.9, 4.22, ZA + 0.18, ZF, 'liso', BLANCO);
  caja(0.18, 8.72, 3.9, 4.22, ZF - 0.18, ZF, 'liso', BLANCO2);

  // ---------- MAIN FACADE ----------
  // pilasters with caps
  caja(0.85, 1.12, 0, 4.27, -0.06, 0.4, 'liso', BLANCO);
  caja(0.8, 1.17, 4.27, 4.35, -0.11, 0.45, 'liso', BLANCO2);
  caja(XD, 5.75, 0, 4.32, -0.06, 0.5, 'liso', BLANCO);
  caja(5.36, 5.8, 4.32, 4.41, -0.11, 0.55, 'liso', BLANCO2);

  // black fascia with red strip
  caja(1.12, XD, 3.42, 4.23, -0.1, 0, 'liso', NEGRO);
  caja(1.12, XD, 3.35, 3.42, -0.12, 0, 'liso', ROJO);
  caja(1.12, XD, 4.23, 4.27, -0.12, 0.18, 'metal', 0x3a3b3c);
  aviso('frente', 2.0, 4.35, 3.52, 4.16, -0.12, 'DUNKIN', {fondo: NEGRO, tinta: NARANJA});
  caja(4.38, 4.47, 3.95, 4.13, -0.16, -0.1, 'liso', MAGENTA);

  // blue awning
  cuad([1.9, 3.27, 0], [5.38, 3.27, 0], [5.38, 3.03, -0.95], [1.9, 3.03, -0.95], 'liso', AZUL);
  caja(1.9, 5.38, 2.95, 3.03, -0.97, -0.92, 'liso', 0xdfe1e4);
  caja(1.9, 5.38, 3.25, 3.32, -0.1, 0, 'liso', BLANCO2);
  for (const x of [2.1, 3.65, 5.2]) {
    cuad([x, 3.0, -0.93], [x + 0.04, 3.0, -0.93], [x + 0.04, 2.85, 0], [x, 2.85, 0], 'metal', MARCO);
  }
  caja(3.55, 3.85, 2.72, 2.87, -0.18, 0, 'metal', GRIS);

  // raised surround and three-pane window
  caja(2.35, 2.41, 0, 2.86, -0.03, 0, 'liso', BLANCO2);
  caja(2.41, XD, 2.8, 2.86, -0.03, 0, 'liso', BLANCO2);
  ventana('frente', 2.45, 5.12, 1.08, 2.42, -0.01, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: 3, ny: 1});
  caja(2.4, 5.17, 1.01, 1.08, -0.1, 0, 'liso', BLANCO2);
  caja(3.5, 3.9, 1.12, 1.5, -0.05, 0, 'metal', 0xd9dbd8);

  // house number plate
  pano('frente', 5.44, 5.7, 2.62, 2.74, -0.075, 'liso', 0x4d6b5c);

  // projecting parking-rates block
  caja(0, 1.5, 0, 2.5, -0.55, 0, 'liso', BLANCO);
  caja(0, 1.5, 2.5, 2.54, -0.57, 0, 'liso', BLANCO2);
  caja(0.44, 1.06, 1.44, 2.06, -0.58, -0.55, 'metal', 0x6f706c);
  pano('frente', 0.5, 1.0, 1.5, 2.0, -0.59, 'liso', 0xaaa9a2);
  for (let i = 0; i < 4; i++) {
    pano('frente', 0.55 + i * 0.1, 0.59 + i * 0.1, 1.62 + (i % 2) * 0.08, 1.88, -0.595, 'liso', 0x4a4a48);
  }
  pano('frente', 0.06, 0.7, 0.3, 1.38, -0.56, 'liso', 0xf1f2f4);
  aviso('frente', 0.1, 0.42, 1.24, 1.36, -0.57, 'SIPARQ', {fondo: 0xf1f2f4, tinta: AZUL});
  for (let i = 0; i < 9; i++) {
    pano('frente', 0.12, 0.64, 0.38 + i * 0.09, 0.4 + i * 0.09, -0.565, 'liso', 0xa9adb8);
  }
  pano('frente', 0.75, 1.4, 0.62, 1.38, -0.56, 'liso', 0xf1f2f4);
  aviso('frente', 0.8, 1.36, 1.1, 1.3, -0.57, 'TARIFAS', {fondo: 0xf1f2f4, tinta: 0x26407c});
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 4; i++) {
      pano('frente', 0.81 + i * 0.14, 0.91 + i * 0.14, 0.7 + j * 0.12, 0.75 + j * 0.12, -0.565, 'liso', 0x52669a);
    }
  }

  // grey pipe above the low wall
  caja(0, 0.84, 3.1, 3.18, -0.12, -0.04, 'metal', GRIS);
  caja(0.76, 0.84, 2.54, 3.1, -0.12, -0.04, 'metal', GRIS);
  caja(0.05, 0.12, 2.9, 3.1, -0.12, 0.04, 'metal', GRIS);

  // floodlight on the left pilaster
  caja(0.96, 1.01, 4.35, 4.5, 0.05, 0.1, 'metal', 0x3a3b3c);
  caja(0.86, 1.11, 4.5, 4.74, 0, 0.14, 'metal', 0x2d2e30);
  pano('frente', 0.89, 1.08, 4.53, 4.71, -0.01, 'liso', 0xe9edf0);

  // ---------- RIGHT SIDE: shops facing the forecourt ----------
  for (const z of [9, 18, 27]) {
    caja(XD, 5.68, 0, 4.32, z, z + 0.5, 'liso', BLANCO);
    caja(XD - 0.04, 5.73, 4.32, 4.41, z - 0.05, z + 0.55, 'liso', BLANCO2);
  }
  const locales = [
    {a: 0.5, b: 9, fondo: NEGRO, franja: ROJO},
    {a: 9.5, b: 18, fondo: VERDE, franja: 0xe5b52f},
    {a: 18.5, b: 27, fondo: ROJO, franja: 0xe4e4e2}
  ];
  for (const l of locales) {
    caja(XD, 5.52, 3.42, 4.23, l.a, l.b, 'liso', l.fondo);
    caja(XD, 5.54, 3.35, 3.42, l.a, l.b, 'liso', l.franja);
    // awning
    const a = l.a + 0.1, b = l.b - 0.1;
    cuad([XD, 3.27, a], [XD, 3.27, b], [5.95, 2.95, b], [5.95, 2.95, a], 'liso', AZUL);
    caja(5.92, 5.96, 2.84, 2.96, a, b, 'liso', 0xdfe1e4);
    caja(XD, 5.46, 3.22, 3.3, a, b, 'metal', MARCO);
    for (let i = 0; i < 3; i++) {
      const z = a + 0.2 + i * (b - a - 0.44) / 2;
      cuad([5.93, 2.93, z], [5.93, 2.93, z + 0.04], [XD, 2.75, z + 0.04], [XD, 2.75, z], 'metal', MARCO);
    }
    // storefront: window, double door, window
    ventana('der', l.a + 0.4, l.a + 3.0, 0.55, 2.65, XD + 0.01, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('der', l.a + 3.25, l.a + 5.25, 0.05, 2.65, XD + 0.01, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    caja(XD, 5.5, 1.0, 1.35, l.a + 4.14, l.a + 4.18, 'metal', GRIS);
    caja(XD, 5.5, 1.0, 1.35, l.a + 4.32, l.a + 4.36, 'metal', GRIS);
    ventana('der', l.a + 5.5, l.b - 0.4, 0.55, 2.65, XD + 0.01, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  aviso('der', 3.2, 6.1, 3.5, 4.16, 5.54, 'DUNKIN', {fondo: NEGRO, tinta: NARANJA});
  aviso('der', 12.2, 15.3, 3.5, 4.16, 5.54, 'SUBWAY', {fondo: VERDE, tinta: 0xf2c230});
  ventana('der', 28.2, 30.4, 0.55, 2.65, XD + 0.01, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- REAR WIDER VOLUME (its front looks to the street) ----------
  caja(8.55, 8.9, 0, 4.32, ZA - 0.08, ZA + 0.4, 'liso', BLANCO);
  caja(XD, 8.55, 3.3, 4.1, ZA - 0.07, ZA, 'liso', 0x4b4d50);
  aviso('frente', 5.6, 7.7, 3.4, 4.0, ZA - 0.09, 'altoque', {fondo: NARANJA, tinta: 0xffffff});
  aviso('frente', 7.9, 8.45, 3.4, 4.0, ZA - 0.09, '24', {fondo: NEGRO, tinta: 0xffffff});
  cuad([5.5, 3.2, ZA], [8.5, 3.2, ZA], [8.5, 2.95, ZA - 0.42], [5.5, 2.95, ZA - 0.42], 'liso', AZUL);
  caja(5.5, 8.5, 2.86, 2.96, ZA - 0.44, ZA - 0.4, 'liso', AZUL);
  ventana('frente', 5.65, 7.35, 0.05, 2.65, ZA - 0.01, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 7.5, 8.45, 0.55, 2.65, ZA - 0.01, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
  ventana('der', 32.2, 34.8, 1.0, 2.5, 8.91, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // ---------- BACK ----------
  caja(1.2, 2.2, 0, 2.2, ZF, ZF + 0.05, 'metal', GRIS);
  ventana('fondo', 3.4, 4.8, 1.8, 2.6, ZF + 0.01, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 6.0, 7.4, 1.8, 2.6, ZF + 0.01, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- ROOF EQUIPMENT ----------
  for (const z of [7, 15.5, 24]) {
    caja(2.2, 3.3, 3.9, 4.55, z, z + 0.9, 'metal', 0xb4b6b5);
    caja(2.4, 3.1, 4.55, 4.6, z + 0.1, z + 0.8, 'metal', 0x4a4c4e);
  }
  caja(5.5, 6.7, 3.9, 4.6, 33, 34.1, 'metal', 0xb4b6b5);
}
