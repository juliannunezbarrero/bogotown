export const medidas = { ancho: 10, fondo: 17.6, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xe4e1d9, ZOC = 0x8f8b84, ALERO = 0xf0eee8, TEJA = 0x8d8781, JUNTA = 0x746f6a;
  const VID = 0x39454c, MARCO = 0xd9d9d5, OSC = 0x4a4038, REJA = 0x33363a;

  // ---- Volumes ----
  caja(0.12, 9.95, 0, 5.6, 5.5, 15.6, 'liso', MURO);       // main two-storey body
  caja(7.35, 9.95, 0, 5.6, 0, 5.5, 'liso', MURO);          // front wing
  caja(4.1, 9.95, 0, 2.9, 15.6, 17.4, 'liso', MURO);       // rear single-storey annex
  caja(4.06, 9.98, 2.9, 3.06, 15.6, 17.46, 'concreto', 0xaaa69e);

  // Eaves slabs
  caja(0.1, 10, 5.6, 5.8, 5.22, 15.66, 'liso', ALERO);
  caja(7.3, 10, 5.6, 5.8, -0.3, 5.22, 'liso', ALERO);

  // ---- Main gable roof, ridge parallel to the street ----
  const zA = 5.22, zB = 15.66, zR = 10.44, yA = 5.8, yR = 7.1;
  const xL = 0.1, xD = 10;
  cuad([xL, yA, zA], [xD, yA, zA], [xD, yR, zR], [xL, yR, zR], 'liso', TEJA);
  cuad([xD, yA, zB], [xL, yA, zB], [xL, yR, zR], [xD, yR, zR], 'liso', TEJA);
  for (const x of [xL + 0.02, xD - 0.02]) {
    const yM = (yA + yR) / 2;
    cuad([x, yA, zA], [x, yA, zR], [x, yR, zR], [x, yM, (zA + zR) / 2], 'liso', MURO);
    cuad([x, yA, zB], [x, yA, zR], [x, yR, zR], [x, yM, (zB + zR) / 2], 'liso', MURO);
  }
  caja(xL, xD, yR - 0.08, yR + 0.08, zR - 0.12, zR + 0.12, 'liso', JUNTA);
  // Overlap lines of the roofing sheets
  for (let i = 1; i < 5; i++) {
    const t = i / 5, t2 = t + 0.012, h = 0.025;
    const y0 = yA + (yR - yA) * t + h, y1 = yA + (yR - yA) * t2 + h;
    const f0 = zA + (zR - zA) * t, f1 = zA + (zR - zA) * t2;
    const b0 = zB + (zR - zB) * t, b1 = zB + (zR - zB) * t2;
    cuad([xL, y0, f0], [xD, y0, f0], [xD, y1, f1], [xL, y1, f1], 'liso', JUNTA);
    cuad([xD, y0, b0], [xL, y0, b0], [xL, y1, b1], [xD, y1, b1], 'liso', JUNTA);
  }

  // ---- Cross gable over the front wing ----
  const yW = 6.5, xW = 8.65, zW = zA + (yW - yA) / (yR - yA) * (zR - zA);
  cuad([7.3, yA, -0.3], [xW, yW, -0.3], [xW, yW, zW], [7.3, yA, zA], 'liso', TEJA);
  cuad([10, yA, -0.3], [xW, yW, -0.3], [xW, yW, zW], [10, yA, zA], 'liso', TEJA);
  cuad([7.3, yA, -0.28], [xW, yA, -0.28], [xW, yW, -0.28], [(7.3 + xW) / 2, (yA + yW) / 2, -0.28], 'liso', MURO);
  cuad([10, yA, -0.28], [xW, yA, -0.28], [xW, yW, -0.28], [(10 + xW) / 2, (yA + yW) / 2, -0.28], 'liso', MURO);
  caja(xW - 0.09, xW + 0.09, yW - 0.06, yW + 0.06, -0.3, zW, 'liso', JUNTA);

  // ---- Front wing: garage and upper window ----
  caja(7.35, 9.95, 2.72, 2.9, -0.1, 0, 'liso', ALERO);
  pano('frente', 7.6, 9.7, 0.02, 2.4, -0.02, 'metal', OSC);
  for (let i = 0; i <= 7; i++) {
    const x = 7.6 + i * 0.3;
    caja(x - 0.025, x + 0.025, 0.02, 2.4, -0.06, 0, 'metal', 0x635649);
  }
  caja(7.5, 9.8, 2.4, 2.52, -0.08, 0, 'liso', ALERO);
  ventana('frente', 7.65, 9.65, 3.5, 5.05, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(7.55, 9.75, 3.38, 3.5, -0.12, 0, 'liso', ALERO);

  // Wing left side, facing the front yard
  ventana('izq', 1.0, 2.6, 1.0, 2.3, 7.35, {vidrio: VID, marco: MARCO, saliente: 0.04, nx: 2});
  ventana('izq', 1.0, 2.6, 3.6, 5.0, 7.35, {vidrio: VID, marco: MARCO, saliente: 0.04, nx: 2});
  ventana('izq', 3.4, 4.7, 3.6, 5.0, 7.35, {vidrio: VID, marco: MARCO, saliente: 0.04, nx: 2});

  // ---- Main body front, set back behind the yard ----
  caja(0.12, 7.35, 0, 0.45, 5.44, 5.5, 'concreto', ZOC);
  caja(0.12, 7.35, 2.72, 2.9, 5.38, 5.5, 'liso', ALERO);
  ventana('frente', 0.6, 2.6, 0.85, 2.35, 5.5, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 3.0, 5.0, 0.85, 2.35, 5.5, {vidrio: VID, marco: MARCO, nx: 3});
  for (const a of [0.6, 3.0]) {
    for (let i = 1; i < 10; i++) {
      const x = a + i * 0.2;
      caja(x - 0.012, x + 0.012, 0.85, 2.35, 5.4, 5.5, 'metal', REJA);
    }
    caja(a - 0.08, a + 2.08, 0.75, 0.85, 5.36, 5.5, 'liso', ALERO);
  }
  // Entrance
  caja(5.6, 6.6, 0, 2.3, 5.4, 5.5, 'liso', 0x5d4331);
  ventana('frente', 6.65, 7.05, 0.5, 2.3, 5.5, {vidrio: VID, marco: MARCO, grosor: 0.05});
  caja(6.44, 6.5, 1.0, 1.2, 5.35, 5.4, 'metal', 0xb8b4a8);
  caja(5.4, 7.2, 2.42, 2.54, 5.22, 5.5, 'liso', ALERO);
  // Upper window band
  rejilla(0.5, 7.0, 3.55, 5.05, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 5.5, {vidrio: VID, marco: MARCO, nx: 3});
  }, {margenX: 0.15, margenY: 0});
  caja(0.5, 7.0, 3.43, 3.55, 5.36, 5.5, 'liso', ALERO);

  // ---- Back ----
  rejilla(0.6, 9.4, 3.6, 4.95, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 15.6, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  ventana('fondo', 0.7, 2.3, 1.0, 2.3, 15.6, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2});
  pano('fondo', 2.8, 3.7, 0.02, 2.2, 15.63, 'metal', OSC);
  ventana('fondo', 4.8, 6.4, 1.0, 2.3, 17.4, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2});
  ventana('fondo', 7.4, 9.0, 1.0, 2.3, 17.4, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2});

  // ---- Blank party walls: plinth and floor line ----
  pano('izq', 5.5, 15.6, 0, 0.45, 0.105, 'concreto', ZOC);
  pano('izq', 5.5, 15.6, 2.75, 2.87, 0.105, 'liso', 0xcfcbc2);
  pano('der', 0, 17.4, 0, 0.45, 9.965, 'concreto', ZOC);
  pano('der', 0, 15.6, 2.75, 2.87, 9.965, 'liso', 0xcfcbc2);

  // Chimney / vent emerging from the rear roof slope
  caja(2.2, 2.8, 5.8, 7.05, 12.2, 12.8, 'liso', MURO);
  caja(2.12, 2.88, 7.05, 7.15, 12.12, 12.88, 'concreto', ZOC);
}
