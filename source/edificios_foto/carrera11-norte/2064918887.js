export const medidas = { ancho: 10.9, fondo: 20.5, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8674c, CREMA = 0xc9bd98, OLIVA = 0x6f6c4a, TEJA = 0x9a9c98, TEJA2 = 0x868884;
  const ZOC = 0x8b8780, VID = 0x3d4a50, MARCO = 0x4a4438;

  // ---------- main gabled hall ----------
  const X0 = 0.35, X1 = 10.35, XM = 5.35, Z0 = 4.0, Z1 = 20.15;
  const YB = 3.6, YE = 4.0, YR = 5.9;
  const m = (YR - YE) / (XM - X0);
  const alt = x => YR - m * Math.abs(x - XM); // underside of the roof

  caja(X0, X1, 0, YB, Z0, Z1, 'ladrillo', LAD);
  pano('izq', Z0, Z1, YB, YE, X0, 'ladrillo', LAD);
  pano('der', Z0, Z1, YB, YE, X1, 'ladrillo', LAD);
  for (const z of [Z0, Z1]) {
    cuad([X0, YB, z], [XM, YB, z], [XM, YR, z], [X0, YE, z], 'ladrillo', LAD);
    cuad([XM, YB, z], [X1, YB, z], [X1, YE, z], [XM, YR, z], 'ladrillo', LAD);
  }

  // gable roof with overhangs
  const RX0 = 0.05, RX1 = 10.65, RZ0 = 3.65, RZ1 = 20.45, T = 0.13;
  for (const xe of [RX0, RX1]) {
    const ye = alt(xe);
    cuad([xe, ye, RZ0], [XM, YR, RZ0], [XM, YR, RZ1], [xe, ye, RZ1], 'liso', OLIVA);
    cuad([xe, ye + T, RZ0], [XM, YR + T, RZ0], [XM, YR + T, RZ1], [xe, ye + T, RZ1], 'concreto', TEJA);
    // eave edge and verge boards
    cuad([xe, ye, RZ0], [xe, ye + T, RZ0], [xe, ye + T, RZ1], [xe, ye, RZ1], 'liso', OLIVA);
    for (const z of [RZ0, RZ1]) {
      cuad([xe, ye - 0.08, z], [XM, YR - 0.08, z], [XM, YR + T, z], [xe, ye + T, z], 'liso', OLIVA);
    }
    // corrugated sheet ribs
    for (let i = 0; i < 42; i++) {
      const z = RZ0 + 0.12 + i * 0.4;
      cuad([xe, ye + T + 0.02, z], [XM, YR + T + 0.02, z],
           [XM, YR + T + 0.02, z + 0.16], [xe, ye + T + 0.02, z + 0.16], 'concreto', TEJA2);
    }
  }
  caja(XM - 0.16, XM + 0.16, YR + 0.05, YR + 0.19, RZ0, RZ1, 'concreto', TEJA2);

  // cream structural frame on both gables
  caja(XM - 0.16, XM + 0.16, YE, YR - 0.02, Z0 - 0.1, Z0 + 0.05, 'concreto', CREMA);
  caja(XM - 0.16, XM + 0.16, 0, YR - 0.02, Z1 - 0.05, Z1 + 0.1, 'concreto', CREMA);
  caja(X0, X1, 3.62, 3.86, Z1 - 0.05, Z1 + 0.08, 'concreto', CREMA);
  for (const x of [X0, X1 - 0.3]) {
    caja(x, x + 0.3, 0, YE, Z0 - 0.08, Z0 + 0.05, 'concreto', CREMA);
    caja(x, x + 0.3, 0, YE, Z1 - 0.05, Z1 + 0.1, 'concreto', CREMA);
  }

  // side facades: brick bays between cream pilasters, high windows
  const N = 5, paso = (Z1 - Z0) / N;
  for (let i = 0; i <= N; i++) {
    const a = Math.min(Math.max(Z0 + i * paso - 0.14, Z0), Z1 - 0.28);
    caja(X0 - 0.12, X0 + 0.05, 0, YE - 0.06, a, a + 0.28, 'concreto', CREMA);
    caja(X1 - 0.05, X1 + 0.12, 0, YE - 0.06, a, a + 0.28, 'concreto', CREMA);
  }
  caja(X0 - 0.06, X0 + 0.05, 3.55, 3.78, Z0, Z1, 'concreto', CREMA);
  caja(X1 - 0.05, X1 + 0.06, 3.55, 3.78, Z0, Z1, 'concreto', CREMA);
  caja(X0 - 0.05, X0 + 0.05, 0, 0.3, Z0, Z1, 'concreto', ZOC);
  caja(X1 - 0.05, X1 + 0.05, 0, 0.3, Z0, Z1, 'concreto', ZOC);
  for (let i = 0; i < N; i++) {
    const a = Z0 + i * paso + 0.55, b = Z0 + (i + 1) * paso - 0.55;
    for (const [c, p, s] of [['izq', X0, -1], ['der', X1, 1]]) {
      ventana(c, a, b, 2.1, 3.4, p, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
      caja(Math.min(p, p + s * 0.12), Math.max(p, p + s * 0.12), 1.98, 2.1, a - 0.08, b + 0.08, 'concreto', CREMA);
    }
  }

  // back facade
  ventana('fondo', 1.2, 4.4, 2.1, 3.4, Z1, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  ventana('fondo', 6.3, 7.9, 2.1, 3.4, Z1, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  caja(8.5, 9.5, 0, 2.2, Z1 - 0.03, Z1 + 0.05, 'metal', OLIVA);

  // ---------- low front volume with lean-to roof ----------
  const FX0 = 1.15, FX1 = 9.55, FZ = 0.6;
  const LX0 = 0.93, LX1 = 9.79, LZ = 0.15, LY = 3.2, LY1 = 4.1;
  const ly = z => LY + (LY1 - LY) * (z - LZ) / (Z0 - LZ);
  caja(FX0, FX1, 0, 3.0, FZ, Z0, 'ladrillo', LAD);
  caja(FX0, FX1, 3.0, ly(FZ), FZ - 0.06, FZ + 0.2, 'concreto', CREMA);
  for (const x of [FX0, FX1]) {
    cuad([x, 3.0, FZ], [x, 3.0, Z0], [x, LY1, Z0], [x, ly(FZ), FZ], 'ladrillo', LAD);
  }
  inclinado(LX0, LX1, LY + 0.1, LZ, LY1 + 0.1, Z0, 'concreto', 0xadaea9);
  cuad([LX0, LY, LZ], [LX1, LY, LZ], [LX1, LY1, Z0], [LX0, LY1, Z0], 'liso', OLIVA);
  caja(LX0, LX1, LY - 0.08, LY + 0.1, LZ, LZ + 0.05, 'liso', OLIVA);
  for (const x of [LX0, LX1]) {
    cuad([x, LY - 0.06, LZ], [x, LY1 - 0.06, Z0], [x, LY1 + 0.1, Z0], [x, LY + 0.1, LZ], 'liso', OLIVA);
  }
  for (let i = 0; i < 22; i++) {
    const x = LX0 + 0.12 + i * 0.4;
    inclinado(x, x + 0.16, LY + 0.12, LZ, LY1 + 0.12, Z0, 'concreto', 0x93958f);
  }
  // flashing against the gable
  caja(LX0, LX1, LY1 + 0.02, LY1 + 0.16, Z0 - 0.08, Z0 + 0.03, 'metal', TEJA2);

  // front facade: four bays, pilasters, windows and entrance
  const bay = (FX1 - FX0) / 4;
  caja(FX0, FX1, 0, 0.3, FZ - 0.05, FZ + 0.05, 'concreto', ZOC);
  for (let i = 0; i <= 4; i++) {
    const a = Math.min(Math.max(FX0 + i * bay - 0.14, FX0), FX1 - 0.28);
    caja(a, a + 0.28, 0, 3.0, FZ - 0.12, FZ + 0.05, 'concreto', CREMA);
  }
  for (let i = 0; i < 4; i++) {
    const a = FX0 + i * bay + 0.38, b = FX0 + (i + 1) * bay - 0.38;
    if (i === 2) {
      caja(a - 0.1, b + 0.1, 0, 0.12, FZ - 0.4, FZ, 'concreto', ZOC);
      caja(a, b, 0.1, 2.25, FZ - 0.07, FZ + 0.02, 'metal', OLIVA);
      caja((a + b) / 2 - 0.02, (a + b) / 2 + 0.02, 0.12, 2.25, FZ - 0.09, FZ - 0.05, 'metal', MARCO);
      ventana('frente', a, b, 2.3, 2.9, FZ, {vidrio: VID, marco: MARCO, nx: 2});
    } else {
      ventana('frente', a, b, 1.0, 2.7, FZ, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
      caja(a - 0.08, b + 0.08, 0.88, 1.0, FZ - 0.12, FZ + 0.02, 'concreto', CREMA);
    }
  }
  // side windows of the front volume
  ventana('izq', 1.4, 3.1, 1.5, 2.7, FX0, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  ventana('der', 1.4, 3.1, 1.5, 2.7, FX1, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
}
