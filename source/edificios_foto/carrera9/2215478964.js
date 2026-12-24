export const medidas = { ancho: 8.2, fondo: 3.2, alto: 8.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x94614a, BRICK_IN = 0x7d503e, BRICK_J = 0xa36c52;
  const PINK = 0xc99886, BAND = 0xb3aca0, ROOF = 0x7e7b75;
  const FRAME = 0xe2e2de, GLASS = 0x5d6f7c;
  const XL = 0.25, XR = 7.95, XM = 4.1, ZB = 3.12;
  const RA = 2.6, RB = 5.5, RZ = 0.5; // central recess of the gable wall
  const H = 7.35;
  const top = x => 7.45 + 0.95 * (1 - Math.abs(x - XM) / 3.85);

  // Main volumes
  caja(XL, RA, 0, H, 0, ZB, 'ladrillo', BRICK);
  caja(RA, RB, 0, H, RZ, ZB, 'ladrillo', BRICK_IN);
  caja(RB, XR, 0, H, 0, ZB, 'ladrillo', BRICK);
  // Lighter jamb of the recess
  pano('izq', 0, RZ, 0, H, RB - 0.01, 'ladrillo', BRICK_J);

  // Gable walls
  const gable = (a, b, z, col) => cuad(
    [a, H, z], [b, H, z], [b, top(b), z], [a, top(a), z], 'ladrillo', col);
  gable(XL, RA, 0, BRICK);
  gable(RA, XM, RZ, BRICK_IN);
  gable(XM, RB, RZ, BRICK_IN);
  gable(RB, XR, 0, BRICK);
  gable(XL, XM, ZB, BRICK);
  gable(XM, XR, ZB, BRICK);
  for (const x of [RA, RB]) {
    cuad([x, H, 0], [x, H, RZ], [x, top(x), RZ], [x, top(x), 0], 'ladrillo', BRICK_J);
  }

  // Pink block side facades
  caja(XL - 0.03, XL, 0, 7.5, 0.02, ZB, 'ladrillo', PINK);
  caja(XR, XR + 0.03, 0, 7.5, 0.02, ZB, 'ladrillo', PINK);

  // Concrete floor bands
  for (const y of [2.35, 4.8]) {
    caja(XL - 0.05, RA, y, y + 0.15, -0.03, 0.05, 'concreto', BAND);
    caja(RA, RB, y, y + 0.15, RZ - 0.03, RZ + 0.05, 'concreto', BAND);
    caja(RB, XR + 0.05, y, y + 0.15, -0.03, 0.05, 'concreto', BAND);
    caja(RB - 0.03, RB + 0.02, y, y + 0.15, 0, RZ, 'concreto', BAND);
    caja(RA - 0.02, RA + 0.03, y, y + 0.15, 0, RZ, 'concreto', BAND);
    caja(XL - 0.05, XL, y + 0.03, y + 0.13, 0.05, ZB, 'concreto', 0xb9a498);
    caja(XR, XR + 0.05, y + 0.03, y + 0.13, 0.05, ZB, 'concreto', 0xb9a498);
    caja(XL, XR, y, y + 0.15, ZB - 0.02, ZB + 0.03, 'concreto', BAND);
  }
  // Upper band, interrupted by the recess
  caja(XL - 0.05, RA, 7.2, 7.37, -0.03, 0.05, 'concreto', BAND);
  caja(RB, XR + 0.05, 7.2, 7.37, -0.03, 0.05, 'concreto', BAND);
  caja(XL, XR, 7.2, 7.37, ZB - 0.02, ZB + 0.03, 'concreto', BAND);
  // Concrete post at the ground-floor corner
  caja(XL - 0.04, XL + 0.12, 0, 2.35, -0.04, 0.1, 'concreto', BAND);

  // Front windows, stacked in the recess
  ventana('frente', 2.85, 4.45, 5.6, 7.1, RZ, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  ventana('frente', 2.85, 4.45, 3.5, 4.7, RZ, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  ventana('frente', 2.85, 4.45, 1.0, 2.25, RZ, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  for (const y of [5.6, 3.5, 1.0]) {
    caja(2.8, 4.5, y - 0.07, y, RZ - 0.09, RZ + 0.02, 'concreto', BAND);
  }

  // Large side windows
  const PURPLE = 0x9a2f86, CURTAIN = 0xb4b5b6;
  const sideWindows = (cara, p, dir) => {
    ventana(cara, 0.95, 2.3, 5.75, 7.2, p, {vidrio: dir < 0 ? PURPLE : CURTAIN, marco: FRAME, nx: 2, ny: 1});
    ventana(cara, 0.95, 2.3, 3.35, 4.78, p, {vidrio: CURTAIN, marco: FRAME, nx: 3, ny: 1});
    ventana(cara, 0.95, 2.3, 0.95, 2.3, p, {vidrio: CURTAIN, marco: FRAME, nx: 3, ny: 1});
    // Security bars on the lower storeys
    const x0 = dir < 0 ? p - 0.075 : p + 0.045;
    for (const [a, b] of [[3.35, 4.78], [0.95, 2.3]]) {
      for (let i = 1; i < 9; i++) {
        const z = 0.95 + i * 0.15;
        caja(x0, x0 + 0.03, a, b, z - 0.01, z + 0.01, 'metal', FRAME);
      }
      const m = (a + b) / 2;
      caja(x0, x0 + 0.03, m - 0.015, m + 0.015, 0.95, 2.3, 'metal', FRAME);
    }
  };
  sideWindows('izq', XL - 0.03, -1);
  sideWindows('der', XR + 0.03, 1);

  // Corrugated fibre-cement roof, ridge running front to back
  const N = 32, Z0 = 0.05, Z1 = 3.17;
  for (const xe of [0.03, 8.17]) {
    for (let i = 0; i < N; i++) {
      const za = Z0 + (Z1 - Z0) * i / N, zb = Z0 + (Z1 - Z0) * (i + 1) / N;
      const ha = i % 2 ? 0.08 : 0.02, hb = i % 2 ? 0.02 : 0.08;
      cuad([xe, top(xe) + ha, za], [xe, top(xe) + hb, zb],
           [XM, top(XM) + hb, zb], [XM, top(XM) + ha, za], 'concreto', ROOF);
    }
    // Ridge cap
    const xc = xe < XM ? XM - 0.2 : XM + 0.2;
    cuad([xc, top(xc) + 0.09, Z0], [xc, top(xc) + 0.09, Z1],
         [XM, top(XM) + 0.1, Z1], [XM, top(XM) + 0.1, Z0], 'concreto', 0x8b8881);

    // Sloped concrete coping on front and back gables
    for (const [a, b] of [[-0.06, 0.14], [3.02, 3.19]]) {
      const lo = -0.1, hi = 0.11;
      const yE = top(xe), yR = top(XM);
      cuad([xe, yE + hi, a], [XM, yR + hi, a], [XM, yR + hi, b], [xe, yE + hi, b], 'concreto', BAND);
      cuad([xe, yE + lo, a], [XM, yR + lo, a], [XM, yR + lo, b], [xe, yE + lo, b], 'concreto', BAND);
      for (const z of [a, b]) {
        cuad([xe, yE + lo, z], [XM, yR + lo, z], [XM, yR + hi, z], [xe, yE + hi, z], 'concreto', BAND);
      }
      cuad([xe, yE + lo, a], [xe, yE + lo, b], [xe, yE + hi, b], [xe, yE + hi, a], 'concreto', BAND);
    }
  }
}
