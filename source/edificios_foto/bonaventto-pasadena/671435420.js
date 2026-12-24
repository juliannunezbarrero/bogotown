export const medidas = { ancho: 12.1, fondo: 20.2, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e5e6, BL2 = 0xd3d6da, GR = 0x44474c, GR2 = 0x33363a, TEJA = 0xa5473a, TEJA2 = 0xb95645,
        VID = 0x3b4650, MAR = 0xeeeeec, NEG = 0x24262a, CON = 0x9b9b97;
  const X0 = 0.2, X1 = 12.1, F = 0.7, R = 1.1, ZB = 13.8;

  // ---- main volumes ----
  caja(X0, X1, 0, 3.1, R, ZB, 'liso', BL);
  caja(X0, X1, 3.1, 6.05, F, ZB, 'liso', BL);
  // ground floor front layer, leaving door and gate recessed
  caja(X0, 3.6, 0, 3.1, F, R, 'liso', BL);
  caja(3.6, 6.0, 2.65, 3.1, F, R, 'liso', BL);
  caja(6.0, 8.35, 0, 3.1, F, R, 'liso', BL);
  caja(8.35, X1, 2.8, 3.1, F, R, 'liso', BL);
  caja(11.98, X1, 0, 2.8, F, R, 'liso', BL);
  // grey plinth
  caja(X0, 3.6, 0, 0.3, F - 0.04, F, 'concreto', CON);
  caja(6.0, 8.35, 0, 0.3, F - 0.04, F, 'concreto', CON);
  // slab line between floors
  caja(X0, X1, 3.05, 3.25, F - 0.12, F, 'liso', BL2);

  // ---- ground floor: dark louvred window ----
  caja(0.3, 1.75, 1.0, 2.6, F - 0.03, F, 'metal', NEG);
  for (let i = 0; i < 11; i++) {
    const y = 1.06 + i * 0.14;
    caja(0.34, 1.71, y, y + 0.07, F - 0.09, F - 0.03, 'metal', GR);
  }
  caja(0.22, 1.85, 0.9, 1.0, F - 0.12, F, 'liso', BL);

  // ---- entrance: glazed door behind white grille ----
  caja(3.6, 6.0, 0, 0.12, F, R, 'concreto', CON);
  ventana('frente', 3.65, 4.75, 0.12, 2.62, R, {vidrio: VID, marco: GR2, ny: 3});
  ventana('frente', 4.8, 5.95, 0.12, 2.62, R, {vidrio: VID, marco: GR2, nx: 2});
  for (let i = 0; i <= 12; i++) {
    const x = 3.6 + i * 2.36 / 12;
    caja(x, x + 0.035, 0.12, 2.65, F + 0.08, F + 0.115, 'metal', MAR);
  }
  for (const y of [0.2, 0.95, 1.75, 2.5])
    caja(3.6, 6.0, y, y + 0.045, F + 0.07, F + 0.12, 'metal', MAR);

  // drain pipe beside the door
  caja(3.25, 3.35, 0, 6.05, F - 0.1, F, 'metal', BL2);

  // ---- dark sheet-metal garage gate ----
  caja(8.35, 11.98, 0, 2.8, F + 0.15, R, 'metal', GR);
  for (let i = 0; i <= 18; i++) {
    const x = 8.36 + i * 3.57 / 18;
    caja(x, x + 0.03, 0.05, 2.75, F + 0.12, F + 0.15, 'metal', GR2);
  }
  for (const x of [8.35, 10.13, 11.9])
    caja(x, x + 0.08, 0, 2.8, F + 0.09, F + 0.15, 'metal', GR2);
  caja(8.35, 11.98, 2.7, 2.8, F + 0.09, F + 0.15, 'metal', GR2);
  caja(10.25, 10.4, 1.05, 1.2, F + 0.08, F + 0.15, 'metal', CON);

  // ---- upper floor windows ----
  const alta = (a, b, n) => {
    ventana('frente', a, b, 4.0, 5.75, F, {vidrio: VID, marco: MAR, nx: n, saliente: 0.07});
    caja(a - 0.1, b + 0.1, 3.88, 4.0, F - 0.14, F, 'liso', BL2);
  };
  alta(0.9, 3.0, 3);
  alta(4.0, 6.4, 3);
  alta(7.7, 10.5, 4);

  // ---- eave, fascia and right parapet ----
  caja(X0, X1, 6.05, 6.4, 0.72, ZB, 'liso', BL);
  caja(X0, 10.7, 5.98, 6.4, 0.15, 0.72, 'liso', BL);
  caja(10.7, X1, 6.0, 6.58, 0.5, 0.72, 'liso', BL2);
  caja(X0, 10.7, 6.36, 6.43, 0.1, 0.17, 'metal', 0x8d3a35);

  // ---- clay tile gable roof ----
  const ZR = 7, YE = 6.4, YR = 7.6;
  const slope = (YR - YE) / (ZR - 0.15);
  const yAt = z => YE + (z - 0.15) * slope;
  inclinado(X0, 10.7, YE, 0.15, YR, ZR, 'liso', TEJA);
  inclinado(10.7, X1, yAt(0.72), 0.72, YR, ZR, 'liso', TEJA);
  inclinado(X0, X1, YR, ZR, YE, ZB, 'liso', TEJA);
  for (const x of [X0, X1])
    cuad([x, YE, 0.72], [x, yAt(0.72), 0.72], [x, YR, ZR], [x, YE, ZB], 'liso', BL);
  cuad([X0, YE, 0.15], [X0, YE, 0.72], [X0, yAt(0.72), 0.72], [X0, yAt(0.4), 0.4], 'liso', BL);
  const n = 48, w = (X1 - X0) / n;
  for (let i = 0; i < n; i++) {
    const a = X0 + i * w + w * 0.15, b = a + w * 0.7, m = (a + b) / 2;
    const z = b > 10.7 ? 0.72 : 0.15, y = yAt(z), h = 0.085;
    cuad([a, y, z], [m, y + h, z], [m, YR + h, ZR], [a, YR, ZR], 'liso', TEJA2);
    cuad([m, y + h, z], [b, y, z], [b, YR, ZR], [m, YR + h, ZR], 'liso', TEJA);
    cuad([a, YR, ZR], [m, YR + h, ZR], [m, YE + h, ZB], [a, YE, ZB], 'liso', TEJA2);
    cuad([m, YR + h, ZR], [b, YR, ZR], [b, YE, ZB], [m, YE + h, ZB], 'liso', TEJA);
  }
  caja(X0, X1, YR - 0.05, YR + 0.12, ZR - 0.12, ZR + 0.12, 'liso', TEJA2);

  // ---- roof equipment: water tank and TV antenna ----
  caja(10.75, 11.65, 6.9, 7.65, 4.0, 4.5, 'liso', NEG);
  caja(10.95, 11.45, 6.9, 7.65, 3.8, 4.7, 'liso', NEG);
  caja(10.85, 11.55, 7.65, 7.75, 3.9, 4.6, 'liso', GR2);
  const ax = 11.7, az = 3;
  caja(ax - 0.025, ax + 0.025, 6.6, 9.4, az - 0.025, az + 0.025, 'metal', 0x777a7d);
  caja(10.8, 12.08, 8.4, 8.44, az - 0.02, az + 0.02, 'metal', 0x777a7d);
  for (let i = 0; i < 6; i++) {
    const x = 10.82 + i * 0.24;
    caja(x, x + 0.02, 8.3, 8.54, az - 0.015, az + 0.015, 'metal', 0x777a7d);
  }
  caja(11.4, 12.0, 8.0, 8.03, az - 0.02, az + 0.02, 'metal', 0x777a7d);
  caja(11.45, 11.95, 9.15, 9.18, az - 0.02, az + 0.02, 'metal', 0x777a7d);

  // ---- rear wing and low service patio volume (inferred) ----
  caja(X0, 7.4, 0, 5.9, ZB, 19.95, 'liso', BL);
  techo(X0, 7.4, ZB, 19.95, 5.91, 'concreto', CON);
  caja(X0, 7.4, 5.9, 6.15, 19.8, 19.95, 'liso', BL2);
  caja(X0, 0.35, 5.9, 6.15, ZB, 19.8, 'liso', BL2);
  caja(7.25, 7.4, 5.9, 6.15, ZB, 19.8, 'liso', BL2);
  caja(7.4, X1, 0, 2.9, ZB, 19.95, 'liso', BL2);
  techo(7.4, X1, ZB, 19.95, 2.91, 'concreto', CON);
  baranda('fondo', 7.45, 12.05, 2.9, 19.9, {alto: 0.9, color: GR, cada: 0.25});

  // back and patio openings
  for (const y of [0.95, 3.9]) {
    ventana('fondo', 1.0, 3.2, y, y + 1.4, 19.95, {vidrio: VID, marco: MAR, nx: 3});
    ventana('fondo', 4.4, 6.6, y, y + 1.4, 19.95, {vidrio: VID, marco: MAR, nx: 3});
  }
  ventana('fondo', 8.3, 9.3, 0.05, 2.2, 19.95, {vidrio: VID, marco: GR});
  ventana('fondo', 10.0, 11.4, 0.95, 2.2, 19.95, {vidrio: VID, marco: MAR, nx: 2});
  ventana('fondo', 8.3, 11.0, 3.9, 5.4, ZB, {vidrio: VID, marco: MAR, nx: 3});
  ventana('der', 15.2, 17.8, 3.9, 5.3, 7.4, {vidrio: VID, marco: MAR, nx: 3});
}
