export const medidas = { ancho: 34.7, fondo: 16.7, alto: 24.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa88468, LAD2 = 0x8f6c54, BLA = 0xd5d2ca, LOSA = 0xb9b5ac;
  const VID = 0x5d6b72, VOS = 0x3f4a50, MAR = 0x34363a, MCL = 0xc9cbca, TEJA = 0x9a6a52;
  const F = k => k === 0 ? 0 : 3 + 2.8 * (k - 1);
  const TOP = 22.6, XL = 11, XR = 29.5, XG = 26;

  // ---------- massing ----------
  caja(1.7, XL, 0, TOP, 0, 16.6, 'ladrillo', LAD);
  caja(0.1, 1.7, 0, TOP, 0, 11.6, 'ladrillo', LAD);
  caja(XL, XR, 0, F(7), 1.4, 16.6, 'ladrillo', LAD);
  caja(XL, XR, F(7), TOP, 3.0, 16.6, 'ladrillo', LAD);
  caja(XR, 34.42, 0, TOP, 1.5, 16.6, 'ladrillo', LAD);
  // brick fin closing the loggias on the right
  caja(29.2, XR, 0, F(7), 0, 1.5, 'ladrillo', LAD);

  // ---------- ground floor, centre ----------
  caja(XL, 18.2, 0, 3, 0.1, 1.4, 'ladrillo', LAD);
  caja(21.6, XG, 0, 3, 0.1, 1.4, 'ladrillo', LAD);
  ventana('frente', 11.8, 14.4, 0.9, 2.4, 0.1, {vidrio: VOS, marco: MAR, nx: 3});
  ventana('frente', 15.2, 17.6, 0.9, 2.4, 0.1, {vidrio: VOS, marco: MAR, nx: 3});
  ventana('frente', 22.2, 25.4, 0.9, 2.4, 0.1, {vidrio: VOS, marco: MAR, nx: 3});
  // recessed entrance
  ventana('frente', 18.4, 21.4, 0.05, 2.5, 1.4, {vidrio: VOS, marco: MAR, nx: 4});
  caja(18.2, 21.6, 0, 0.12, 0.1, 1.4, 'concreto', LOSA);
  caja(17.8, 22, 2.5, 2.75, -1.2, 0.3, 'concreto', BLA);
  ventana('frente', 26.5, 28.8, 0.8, 2.4, 1.4, {vidrio: VOS, marco: MAR, nx: 2});

  // ---------- centre: white bands, ribbon glazing, loggias ----------
  for (let k = 1; k <= 6; k++) {
    const y = F(k);
    caja(XL, XG, y, y + 2.8, 0.1, 1.4, 'liso', BLA);
    caja(XL, XR, y - 0.35, y + 0.75, -0.35, 0.1, 'liso', BLA);
    caja(XG, 29.2, y - 0.2, y + 0.02, 0.1, 1.4, 'concreto', LOSA);
    ventana('frente', 11.2, 15.9, y + 0.8, y + 2.4, 0.1, {vidrio: VID, marco: MCL, nx: 3});
    ventana('frente', 16.1, 20.8, y + 0.8, y + 2.4, 0.1, {vidrio: VID, marco: MCL, nx: 3});
    ventana('frente', 21, 25.8, y + 0.8, y + 2.4, 0.1, {vidrio: VID, marco: MCL, nx: 3});
    ventana('frente', 26.2, 29.0, y + 0.05, y + 2.35, 1.4, {vidrio: VOS, marco: MCL, nx: 2});
    baranda('frente', XG, 29.2, y + 0.75, -0.2, {alto: 0.3, color: MAR, cada: 1.0});
  }

  // ---------- set-back top floor with terrace ----------
  const t = F(7);
  caja(XL, XR, t - 0.35, t + 0.75, -0.35, 0.0, 'liso', BLA);
  caja(XL, XR, t - 0.35, t + 0.02, 0.0, 1.4, 'concreto', LOSA);
  techo(XL, XR, 0, 3.0, t + 0.03, 'concreto', LOSA);
  baranda('frente', XL, XR, t + 0.75, -0.2, {alto: 0.3, color: MAR, cada: 1.4});
  rejilla(XL + 0.2, XR - 0.2, t + 0.1, t + 2.35, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.0, {vidrio: VOS, marco: MCL, nx: 3});
  }, {margenX: 0.12, margenY: 0});
  // eave and sloping tiled roof over the terrace
  caja(XL, XR, 22.25, 22.5, 1.0, 3.0, 'liso', BLA);
  inclinado(XL, XR, 22.5, 1.0, 23.4, 4.8, 'ladrillo', TEJA);
  caja(XL, XR, TOP, 23.4, 4.8, 5.1, 'ladrillo', LAD2);
  for (const x of [XL, XR]) cuad([x, 22.5, 1.0], [x, 23.4, 4.8], [x, 22.5, 4.8], [x, 22.5, 1.0], 'ladrillo', LAD);
  for (let i = 1; i < 9; i++) {
    const x = XL + i * (XR - XL) / 9;
    cuad([x - 0.05, 22.53, 1.0], [x + 0.05, 22.53, 1.0], [x + 0.05, 23.43, 4.8], [x - 0.05, 23.43, 4.8], 'liso', LAD2);
  }

  // ---------- left brick wing, front ----------
  for (let k = 0; k < 8; k++) {
    const y = F(k);
    const vs = [[1.4, 3.2], [5.0, 6.6], [8.6, 10.0]];
    for (const [a, b] of vs) {
      ventana('frente', a, b, y + 0.75, y + 2.35, 0, {vidrio: VOS, marco: MAR, nx: 2});
      caja(a - 0.08, b + 0.08, y + 0.63, y + 0.75, -0.1, 0.02, 'concreto', LOSA);
    }
  }

  // ---------- right brick wing, front ----------
  for (let k = 0; k < 8; k++) {
    const y = F(k);
    ventana('frente', 30.0, 32.9, y + 0.8, y + 2.4, 1.5, {vidrio: VID, marco: MCL, nx: 3});
    caja(29.9, 33.0, y + 0.62, y + 0.8, 1.35, 1.52, 'concreto', BLA);
  }

  // ---------- sides ----------
  for (let k = 0; k < 8; k++) {
    const y = F(k);
    ventana('izq', 2.6, 4.2, y + 0.8, y + 2.35, 0.1, {vidrio: VOS, marco: MAR, nx: 2});
    ventana('izq', 7.6, 9.2, y + 0.8, y + 2.35, 0.1, {vidrio: VOS, marco: MAR, nx: 2});
    ventana('izq', 13.2, 14.8, y + 0.8, y + 2.35, 1.7, {vidrio: VOS, marco: MAR, nx: 2});
    // right side: mostly blank brick, openings toward the back
    ventana('der', 9.4, 10.4, y + 1.0, y + 2.3, 34.42, {vidrio: VOS, marco: MAR});
    ventana('der', 12.6, 14.4, y + 0.8, y + 2.3, 34.42, {vidrio: VOS, marco: MAR, nx: 2});
  }

  // ---------- back ----------
  for (let k = 0; k < 8; k++) {
    const y = F(k);
    rejilla(2.4, 33.8, y + 0.8, y + 2.35, 8, 1, (a0, a1, y0, y1, i) => {
      const m = i % 2 ? 0.95 : 0.55;
      ventana('fondo', a0 + m, a1 - m, y0, y1, 16.6, {vidrio: VOS, marco: MAR, nx: i % 2 ? 2 : 3});
    }, {margenX: 0, margenY: 0});
    if (k > 0) pano('fondo', 1.7, 34.42, y - 0.15, y + 0.1, 16.62, 'concreto', LOSA);
  }

  // ---------- roof ----------
  techo(XL, XR, 5.1, 16.6, TOP + 0.02, 'concreto', 0x8f8b84);
  techo(1.7, XL, 0, 16.6, TOP + 0.02, 'concreto', 0x8f8b84);
  techo(XR, 34.42, 1.5, 16.6, TOP + 0.02, 'concreto', 0x8f8b84);
  const P = TOP + 0.5;
  // parapets with brick faces
  caja(0.1, XL, TOP, P, 0, 0.25, 'ladrillo', LAD);
  caja(0.1, 0.35, TOP, P, 0.25, 11.6, 'ladrillo', LAD);
  caja(0.35, 1.95, TOP, P, 11.35, 11.6, 'ladrillo', LAD);
  caja(1.7, 1.95, TOP, P, 11.6, 16.6, 'ladrillo', LAD);
  caja(1.95, 34.42, TOP, P, 16.35, 16.6, 'ladrillo', LAD);
  caja(34.17, 34.42, TOP, P, 1.5, 16.35, 'ladrillo', LAD);
  caja(XR, 34.17, TOP, P, 1.5, 1.75, 'ladrillo', LAD);
  caja(XL - 0.25, XL, TOP, P, 0.25, 4.8, 'ladrillo', LAD);
  caja(XR, XR + 0.25, TOP, P, 1.75, 4.8, 'ladrillo', LAD);
  // stair / lift housing and chimneys
  caja(17.5, 22.5, TOP, 24.5, 9, 13.5, 'ladrillo', LAD);
  caja(17.4, 22.6, 24.5, 24.62, 8.9, 13.6, 'concreto', LOSA);
  for (const [x, w, h] of [[13.2, 1.6, 24.3], [25.2, 1.8, 24.4], [30.6, 1.3, 24.2], [6.0, 1.5, 24.2]]) {
    caja(x, x + w, TOP, h, 5.4, 6.5, 'ladrillo', LAD2);
    caja(x - 0.08, x + w + 0.08, h, h + 0.12, 5.32, 6.58, 'concreto', LOSA);
  }
  caja(19.0, 19.12, 24.6, 24.9, 10, 10.12, 'metal', 0x8a8d90);
}
