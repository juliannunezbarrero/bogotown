export const medidas = { ancho: 6.2, fondo: 14.6, alto: 4.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x2f8068, VERDE_OSC = 0x24664f, BLANCO = 0xe4e4dd, LADR = 0x9c5a42;
  const OSC = 0x2c3231, VID = 0x35444a, CONC = 0xa39e94;
  const EAVE = 2.55, TOP = 4.05;

  // ---------- volumes ----------
  caja(0.1, 5.95, 0, 0.1, 0.55, 5.8, 'concreto', CONC);          // porch floor slab
  caja(0.25, 5.75, 0, 2.5, 1.4, 5.5, 'ladrillo', LADR);          // front pavilion
  caja(0.25, 3.65, 0, 2.6, 5.5, 13.9, 'ladrillo', LADR);         // rear wing
  caja(0.22, 5.78, 0.1, 0.3, 1.37, 1.45, 'concreto', CONC);      // plinth
  caja(0.22, 5.78, 2.25, 2.5, 1.34, 1.45, 'liso', BLANCO);       // lintel band

  // ---------- porch columns ----------
  const frente = x => 0.5 - x / 12;
  for (const x of [0.15, 2.0, 3.85, 5.7]) {
    const z = frente(x) + 0.12;
    caja(x, x + 0.16, 0, 2.47, z, z + 0.16, 'liso', BLANCO);
  }

  // ---------- main facade, recessed under the eave ----------
  ventana('frente', 0.4, 1.85, 0.35, 2.2, 1.4, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  ventana('frente', 2.0, 3.2, 0.12, 2.2, 1.4, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('frente', 3.35, 4.65, 0.35, 2.2, 1.4, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  ventana('frente', 4.95, 5.55, 1.1, 2.1, 1.4, {vidrio: VID, marco: BLANCO});

  // ---------- sides and back ----------
  ventana('der', 1.8, 3.2, 0.9, 2.15, 5.75, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('der', 3.7, 5.1, 0.9, 2.15, 5.75, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('izq', 1.8, 3.2, 0.9, 2.15, 0.25, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('izq', 3.7, 5.1, 0.9, 2.15, 0.25, {vidrio: VID, marco: BLANCO, nx: 2});
  for (let i = 0; i < 4; i++) {
    const z = 6.3 + i * 1.9;
    ventana('izq', z, z + 1.2, 0.9, 2.15, 0.25, {vidrio: VID, marco: BLANCO, nx: 2});
    if (i !== 1) ventana('der', z, z + 1.2, 0.9, 2.15, 3.65, {vidrio: VID, marco: BLANCO, nx: 2});
  }
  ventana('der', 8.3, 9.2, 0.05, 2.15, 3.65, {vidrio: VID, marco: OSC});
  ventana('fondo', 1.2, 2.7, 0.9, 2.15, 13.9, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 4.2, 5.3, 0.9, 2.15, 5.5, {vidrio: VID, marco: BLANCO, nx: 2});

  // ---------- main roof: green metal, steep hipped ends ----------
  const FL = [0, EAVE, 0.5], FR = [6, EAVE, 0], BL = [0, EAVE, 5.85], BR = [6, EAVE, 5.85];
  const tFL = [0.35, TOP, 2.7], tFR = [5.65, TOP, 2.7], tBL = [0.35, TOP, 3.3], tBR = [5.65, TOP, 3.3];
  cuad(FL, FR, tFR, tFL, 'metal', VERDE);
  cuad(BR, BL, tBL, tBR, 'metal', VERDE);
  cuad(BL, FL, tFL, tBL, 'metal', VERDE);
  cuad(FR, BR, tBR, tFR, 'metal', VERDE);
  techo(0.35, 5.65, 2.7, 3.3, TOP, 'metal', VERDE);

  // soffit and white fascia
  const low = p => [p[0], 2.42, p[2]];
  cuad(low(FL), low(FR), low(BR), low(BL), 'liso', 0xcfcfc6);
  cuad(low(FL), low(FR), FR, FL, 'liso', BLANCO);
  cuad(low(BL), low(BR), BR, BL, 'liso', BLANCO);
  cuad(low(FL), low(BL), BL, FL, 'liso', BLANCO);
  cuad(low(FR), low(BR), BR, FR, 'liso', BLANCO);

  // ribs and sheet laps on the front and back slopes
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const up = p => [p[0], p[1] + 0.022, p[2]];
  const N = 26, w = 0.0045;
  for (let i = 0; i <= N; i++) {
    const t = w + (1 - 2 * w) * i / N;
    cuad(up(mix(FL, FR, t - w)), up(mix(FL, FR, t + w)), up(mix(tFL, tFR, t + w)), up(mix(tFL, tFR, t - w)), 'metal', VERDE_OSC);
    cuad(up(mix(BL, BR, t - w)), up(mix(BL, BR, t + w)), up(mix(tBL, tBR, t + w)), up(mix(tBL, tBR, t - w)), 'metal', VERDE_OSC);
  }
  for (const s of [0.33, 0.66]) {
    cuad(up(mix(FL, tFL, s)), up(mix(FR, tFR, s)), up(mix(FR, tFR, s + 0.012)), up(mix(FL, tFL, s + 0.012)), 'metal', VERDE_OSC);
  }

  // raised ridge vent: dark band under a thin green cap
  caja(0.4, 5.6, 4.0, 4.26, 2.76, 3.24, 'liso', OSC);
  for (let i = 0; i <= 6; i++) {
    const x = 0.42 + i * 0.85;
    caja(x, x + 0.05, 4.03, 4.26, 2.72, 2.78, 'metal', VERDE_OSC);
  }
  caja(0.3, 5.7, 4.26, 4.35, 2.6, 3.4, 'metal', VERDE);

  // ---------- rear wing roof: gable running to the back ----------
  const RX = 1.9, RY = 3.6, X1 = 3.78, ZB = 14.1;
  cuad([0, EAVE, 5.85], [0, EAVE, ZB], [RX, RY, ZB], [RX, RY, 4.06], 'metal', VERDE);
  cuad([X1, EAVE, 5.85], [X1, EAVE, ZB], [RX, RY, ZB], [RX, RY, 4.06], 'metal', VERDE);
  for (let i = 0; i <= 24; i++) {
    const z = 5.9 + i * 0.338;
    cuad(up([0, EAVE, z]), up([0, EAVE, z + 0.045]), up([RX, RY, z + 0.045]), up([RX, RY, z]), 'metal', VERDE_OSC);
    cuad(up([X1, EAVE, z]), up([X1, EAVE, z + 0.045]), up([RX, RY, z + 0.045]), up([RX, RY, z]), 'metal', VERDE_OSC);
  }
  caja(RX - 0.09, RX + 0.09, 3.54, 3.65, 4.1, ZB, 'metal', VERDE_OSC);

  // brick gable, eave soffits and white trims of the wing
  cuad([0.25, 2.6, 13.9], [3.65, 2.6, 13.9], [1.96, 3.55, 13.9], [1.84, 3.55, 13.9], 'ladrillo', LADR);
  caja(0, 0.27, 2.42, 2.55, 5.8, ZB, 'liso', BLANCO);
  caja(3.63, X1, 2.42, 2.55, 5.8, ZB, 'liso', BLANCO);
  cuad([0, 2.42, ZB], [0, EAVE, ZB], [RX, RY, ZB], [RX, RY - 0.13, ZB], 'liso', BLANCO);
  cuad([X1, 2.42, ZB], [X1, EAVE, ZB], [RX, RY, ZB], [RX, RY - 0.13, ZB], 'liso', BLANCO);
}
