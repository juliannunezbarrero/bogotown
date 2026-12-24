export const medidas = { ancho: 21, fondo: 37.8, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcd6, LADRILLO = 0xa3644a, LADRILLO2 = 0x945a43;
  const TORRE = 0xc3c6c6, GRIS = 0x8d9091, OSCURO = 0x2b2a2a;
  const VID = 0x39434a, MARCO = 0x35302d, TEJA = 0x77766f, TEJA2 = 0x5d5d58;
  const W = 1.0;    // white wall plane
  const TOP = 15.2; // eaves height
  const v = (a0, a1, y0, y1, p, nx, ny) =>
    ventana('frente', a0, a1, y0, y1, p, { vidrio: VID, marco: MARCO, nx: nx || 1, ny: ny || 1 });
  const alfeizar = (a0, a1, y, p) =>
    caja(a0 - 0.06, a1 + 0.06, y - 0.1, y, p - 0.12, p + 0.05, 'concreto', 0x6f6962);
  const reja = (a0, a1, y0, y1, p) => {
    v(a0, a1, y0, y1, p, 2, 1);
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.12, y0 - 0.02, p - 0.2, p + 0.05, 'liso', BLANCO);
    baranda('frente', a0, a1, y0 - 0.02, p - 0.12, { alto: y1 - y0 + 0.08, color: 0xd5d5cf, cada: 0.17 });
  };

  // ---------- MAIN VOLUME ----------
  caja(0.3, 20.7, 2.9, TOP, W, 15, 'liso', BLANCO);
  caja(0.3, 7.3, 0, 2.9, W, 15, 'liso', BLANCO);
  caja(12.75, 20.7, 0, 2.9, W, 15, 'liso', BLANCO);
  caja(7.3, 12.75, 0, 2.9, 2.6, 15, 'liso', 0x77756f);
  // brick side walls
  caja(0, 0.3, 0, TOP, W, 15, 'ladrillo', LADRILLO2);
  caja(20.7, 21, 0, TOP, 0.4, 15, 'ladrillo', LADRILLO2);
  // plinth
  caja(3.4, 7.3, 0, 0.35, W - 0.06, W, 'concreto', 0x77726a);
  caja(12.75, 18.15, 0, 0.35, W - 0.06, W, 'concreto', 0x77726a);

  // ---------- BRICK BAYS ----------
  caja(0, 0.85, 0, 15.65, 0, 2.2, 'ladrillo', LADRILLO);
  caja(0, 0.88, 15.65, 15.75, 0, 2.25, 'concreto', 0x8a7f76);
  caja(0.85, 3.35, 0, 14.25, 0.5, W, 'ladrillo', LADRILLO);
  caja(7.4, 9.5, 3.25, 14.25, 0.45, W, 'ladrillo', LADRILLO);
  caja(12.4, 14.5, 3.25, 14.25, 0.45, W, 'ladrillo', LADRILLO);
  caja(17.2, 20.7, 2.9, 14.25, 0.4, W, 'ladrillo', LADRILLO);
  caja(18.15, 20.7, 0, 2.9, 0.4, W, 'ladrillo', LADRILLO);
  // white top band
  caja(0.85, 21, 14.25, TOP, 0.35, W, 'liso', BLANCO);
  caja(0.85, 21, TOP, TOP + 0.1, 0.28, W + 0.15, 'metal', 0x9b9c98);
  // small round vents of the top band
  for (const x of [2.1, 4.4, 6.3, 8.4, 13.4, 15.6, 18.7])
    caja(x - 0.07, x + 0.07, 14.7, 14.84, 0.32, 0.36, 'liso', 0x444444);

  // ---------- UPPER FLOORS (2 to 5) ----------
  for (let k = 1; k <= 4; k++) {
    const y0 = 0.95 + 2.93 * k, y1 = y0 + 1.42;
    // left brick bay
    v(1.0, 3.15, y0, y1, 0.5, 2, 1);
    alfeizar(1.0, 3.15, y0, 0.5);
    // white strip: plain window and barred window
    v(3.5, 5.3, y0, y1, W, 2, 1);
    alfeizar(3.5, 5.3, y0, W);
    reja(5.5, 7.1, y0 + 0.05, y1, W);
    // tall windows on each side of the tower
    for (const a of [7.45, 12.45]) {
      const b0 = y0 - 0.38;
      v(a, a + 2.0, b0, y1 + 0.03, 0.45, 2, 1);
      alfeizar(a, a + 1.95, b0, 0.45);
      baranda('frente', a + 0.05, a + 1.95, b0, 0.36, { alto: 0.7, color: 0x33302e, cada: 0.33 });
    }
    // narrow window right of the bay
    v(14.6, 15.4, y0, y1, W, 1, 1);
    alfeizar(14.6, 15.4, y0, W);
    // window running into the right-hand bay
    v(15.95, 17.12, y0, y1, W, 1, 1);
    alfeizar(15.95, 17.1, y0, W);
    pano('izq', 0.47, 0.95, y0, y1, 17.18, 'vidrio', VID);
    v(17.25, 20.3, y0, y1, 0.4, 3, 1);
    alfeizar(17.25, 20.3, y0, 0.4);
  }

  // ---------- GROUND FLOOR ----------
  v(1.0, 3.0, 0.85, 2.45, 0.5, 2, 1);
  alfeizar(1.0, 3.0, 0.85, 0.5);
  v(3.6, 7.0, 0.55, 2.5, W, 5, 2);
  alfeizar(3.6, 7.0, 0.55, W);
  v(12.95, 16.1, 0.55, 2.5, W, 5, 2);
  alfeizar(12.95, 16.1, 0.55, W);
  reja(16.5, 18.0, 0.95, 2.5, W);
  v(18.35, 20.55, 0.85, 2.45, 0.4, 2, 1);
  alfeizar(18.35, 20.55, 0.85, 0.4);

  // recessed garage door
  caja(7.4, 10.7, 0, 2.6, 2.5, 2.6, 'metal', OSCURO);
  for (let i = 0; i <= 16; i++) {
    const x = 7.45 + i * 0.198;
    caja(x, x + 0.04, 0, 2.6, 2.44, 2.5, 'metal', 0x4a4643);
  }
  caja(7.4, 10.7, 1.25, 1.33, 2.42, 2.5, 'metal', 0x4a4643);
  // pedestrian entrance
  caja(10.7, 11.05, 0, 2.65, 0.1, 2.6, 'liso', BLANCO);
  ventana('frente', 11.15, 12.65, 0.05, 2.5, 2.6, { vidrio: 0x2c3337, marco: 0x29211d, nx: 2, ny: 2 });
  caja(11.05, 12.75, 0, 0.1, 1.4, 2.6, 'concreto', 0x8b867e);
  // canopy and its supports
  caja(6.95, 15.3, 2.65, 3.25, -0.9, W, 'concreto', GRIS);
  caja(6.9, 15.35, 3.25, 3.33, -0.96, W, 'metal', 0x6f7273);
  caja(7.05, 7.35, 0, 2.65, -0.3, W, 'liso', BLANCO);
  caja(10.72, 11.03, 0, 2.65, -0.45, 0.1, 'liso', BLANCO);
  aviso('frente', 9.7, 13.1, 2.74, 3.16, -0.92, 'EDIFICIO RIO CLARO', { fondo: 0x8d9091, tinta: 0x252525 });
  caja(8.8, 8.88, 2.8, 3.1, -0.94, -0.9, 'metal', 0x252525);
  caja(14.0, 14.2, 2.85, 3.05, -1.0, -0.9, 'liso', 0xe8e6da);

  // ---------- CENTRAL BLANK TOWER ----------
  caja(9.5, 12.4, 3.25, 16.7, 0, 3.9, 'liso', TORRE);
  caja(9.45, 12.45, 16.7, 16.8, -0.05, 3.95, 'concreto', 0x9a9c9b);
  caja(10.85, 11.05, 16.3, 16.5, -0.1, 0, 'metal', 0x222222);
  caja(10.3, 10.9, 16.8, 17.1, 1.0, 1.6, 'concreto', 0x74766f);
  caja(10.95, 11.0, 16.8, 18.35, 0.8, 0.85, 'metal', 0x777777);
  caja(10.7, 11.25, 17.95, 17.99, 0.8, 0.85, 'metal', 0x777777);
  caja(10.8, 11.15, 18.15, 18.19, 0.8, 0.85, 'metal', 0x777777);

  // ---------- PITCHED CORRUGATED ROOF ----------
  const R = 18, ZR = 6;
  inclinado(0, 21, TOP, W, R, ZR, 'metal', TEJA);
  inclinado(0, 21, R, ZR, TOP, 15, 'metal', TEJA);
  for (let i = 0; i < 52; i++) {
    const x = 0.1 + i * 0.4;
    inclinado(x, x + 0.17, TOP + 0.04, W, R + 0.04, ZR, 'metal', TEJA2);
    inclinado(x, x + 0.17, R + 0.04, ZR, TOP + 0.04, 15, 'metal', TEJA2);
  }
  caja(0, 21, R - 0.12, R + 0.1, ZR - 0.15, ZR + 0.15, 'metal', 0x65645f);
  for (const x of [0.02, 20.98])
    cuad([x, TOP, W], [x, TOP, 15], [x, R, ZR + 0.05], [x, R, ZR - 0.05], 'ladrillo', LADRILLO2);
  // roof lights
  for (const [a, b] of [[3.7, 7.7], [13.4, 16.6]]) {
    caja(a, b, TOP, 16.65, 2.0, 3.6, 'liso', 0xcfcfc8);
    caja(a - 0.1, b + 0.1, 16.65, 16.75, 1.85, 3.8, 'metal', 0xa9aaa5);
    v(a + 0.15, b - 0.15, 15.9, 16.55, 2.0, 4, 1);
  }
  for (const x of [8.2, 17.6]) {
    cuad([x, 16.42, 3], [x + 0.9, 16.42, 3], [x + 0.9, 17.26, 4.5], [x, 17.26, 4.5], 'vidrio', 0x8fa0a8);
  }

  // ---------- REAR WING (inferred) ----------
  const X0 = 3.4, X1 = 17.2, Z1 = 37.5;
  caja(X0, X1, 0, 14.7, 15, Z1, 'liso', 0xd2d1ca);
  techo(X0, X1, 15, Z1, 14.72, 'concreto', 0x8b8a84);
  caja(X0, X0 + 0.2, 14.7, 15.3, 15, Z1, 'liso', BLANCO);
  caja(X1 - 0.2, X1, 14.7, 15.3, 15, Z1, 'liso', BLANCO);
  caja(X0, X1, 14.7, 15.3, Z1 - 0.2, Z1, 'liso', BLANCO);
  caja(8.3, 12.3, 14.7, 17.2, 20, 25, 'ladrillo', LADRILLO2);
  caja(8.2, 12.4, 17.2, 17.35, 19.9, 25.1, 'concreto', 0x8b8a84);
  ventana('fondo', 9.4, 11.2, 15.6, 16.7, 25, { vidrio: VID, marco: MARCO, nx: 2 });

  const op = { vidrio: VID, marco: MARCO, nx: 2 };
  for (let k = 0; k < 5; k++) {
    const y0 = 0.95 + 2.93 * k, y1 = y0 + 1.42;
    // brick spandrel bands and windows at the back
    for (const [a, b] of [[4.2, 7.0], [13.6, 16.4]]) {
      caja(a - 0.15, b + 0.15, Math.max(0, y0 - 0.95), y0 - 0.03, Z1, Z1 + 0.12, 'ladrillo', LADRILLO);
      ventana('fondo', a, b, y0, y1, Z1, op);
    }
    ventana('fondo', 8.0, 9.8, y0, y1, Z1, op);
    ventana('fondo', 10.8, 12.6, y0, y1, Z1, op);
    // sides of the wing
    for (const z of [17, 21, 25, 29, 33]) {
      ventana('izq', z, z + 2, y0, y1, X0, op);
      ventana('der', z, z + 2, y0, y1, X1, op);
    }
    // rear face of the front block
    ventana('fondo', 0.9, 2.7, y0, y1, 15, op);
    ventana('fondo', 18.1, 20.0, y0, y1, 15, op);
  }
}
