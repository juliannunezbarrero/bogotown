export const medidas = { ancho: 8.9, fondo: 23.5, alto: 5.8 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e4df, BL2 = 0xd3d1cb, OSC = 0x2b2623, TEJA = 0x9a6248, TEJA2 = 0x7d4c39;
  const VID = 0x39424a, REJA = 0xe4e2d8;

  // Garden base, joins the fence and the house
  caja(0.2, 8.85, 0, 0.12, 0.05, 19.3, 'liso', 0x59643c);
  caja(0.25, 6.6, 0, 0.12, 19.3, 23.1, 'concreto', 0x9a968c);

  // Main house
  const X0 = 0.2, X1 = 7.2, Z0 = 3.2, Z1 = 15.2, XR = 3.7, H = 4.0, HR = 4.9;
  const m = (HR - H) / (XR - X0);
  const yT = x => HR + 0.08 - m * Math.abs(x - XR);
  caja(X0, X1, 0, H, Z0, Z1, 'liso', BL);
  for (const z of [Z0, Z1]) {
    cuad([XR, H, z], [X1, H, z], [XR, HR, z], [X0, H, z], 'liso', BL);
  }
  caja(X0, X1 + 0.03, 0.1, 0.5, Z0 - 0.03, Z1, 'concreto', BL2);

  // Low gabled roof with overhangs
  const RZ0 = 2.7, RZ1 = 15.5, XE = 7.7;
  cuad([X0, yT(X0), RZ0], [XR, yT(XR), RZ0], [XR, yT(XR), RZ1], [X0, yT(X0), RZ1], 'liso', TEJA);
  cuad([XR, yT(XR), RZ0], [XE, yT(XE), RZ0], [XE, yT(XE), RZ1], [XR, yT(XR), RZ1], 'liso', TEJA);
  for (let i = 0; i < 32; i++) {
    const z = RZ0 + 0.1 + i * 0.4, e = 0.025;
    cuad([X0, yT(X0) + e, z], [XR, yT(XR) + e, z], [XR, yT(XR) + e, z + 0.16], [X0, yT(X0) + e, z + 0.16], 'liso', TEJA2);
    cuad([XR, yT(XR) + e, z], [XE, yT(XE) + e, z], [XE, yT(XE) + e, z + 0.16], [XR, yT(XR) + e, z + 0.16], 'liso', TEJA2);
  }
  caja(XR - 0.13, XR + 0.13, HR, HR + 0.16, RZ0, RZ1, 'liso', TEJA2);
  // Rake edges: tiles over a pale board, and the underside of the overhang
  for (const z of [RZ0, RZ1]) {
    for (const xe of [X0, XE]) {
      const a = yT(xe), b = yT(XR);
      cuad([xe, a - 0.1, z], [XR, b - 0.1, z], [XR, b + 0.04, z], [xe, a + 0.04, z], 'liso', TEJA);
      cuad([xe, a - 0.24, z], [XR, b - 0.24, z], [XR, b - 0.1, z], [xe, a - 0.1, z], 'liso', BL2);
    }
  }
  for (const r of [[RZ0, Z0], [Z1, RZ1]]) {
    for (const xe of [X0, XE]) {
      cuad([xe, yT(xe) - 0.24, r[0]], [XR, yT(XR) - 0.24, r[0]], [XR, yT(XR) - 0.24, r[1]], [xe, yT(xe) - 0.24, r[1]], 'liso', BL2);
    }
  }
  // Right eave: soffit, dark fascia and gutter
  caja(X1 - 0.02, XE, 3.72, 3.78, RZ0, RZ1, 'liso', 0x6a625b);
  caja(XE - 0.06, XE + 0.07, 3.7, 3.98, RZ0, RZ1, 'metal', OSC);
  caja(X0 - 0.04, X0 + 0.06, 3.86, 4.1, RZ0, RZ1, 'metal', OSC);

  // Right side: the three high windows seen from the park
  const op = (nx, ny) => ({ vidrio: VID, marco: 0x35261f, grosor: 0.08, saliente: 0.06, nx, ny });
  const lado = [[6.5, 7.6, 3, 4], [8.7, 10.5, 4, 2], [12.0, 13.6, 2, 1]];
  for (const w of lado) {
    ventana('der', w[0], w[1], 2.35, 3.5, X1, op(w[2], w[3]));
    caja(X1 - 0.02, X1 + 0.12, 2.26, 2.35, w[0] - 0.08, w[1] + 0.08, 'concreto', BL2);
  }
  // Dark downpipes
  caja(X1 - 0.02, X1 + 0.1, 0.1, 3.5, 8.1, 8.21, 'metal', OSC);
  caja(X1 - 0.02, XE, 3.5, 3.61, 8.1, 8.21, 'metal', OSC);
  caja(XE - 0.11, XE, 3.5, 3.75, 8.1, 8.21, 'metal', OSC);
  caja(X1 - 0.02, X1 + 0.1, 0.1, 3.75, 15.0, 15.11, 'metal', OSC);
  // Meter box near the corner
  caja(X1 - 0.02, X1 + 0.08, 1.8, 2.1, 4.1, 4.4, 'metal', 0x8b8d8b);

  // Main facade
  ventana('frente', 0.8, 3.0, 1.75, 3.45, Z0, op(4, 2));
  caja(0.7, 3.1, 1.66, 1.75, Z0 - 0.12, Z0 + 0.02, 'concreto', BL2);
  caja(3.6, 4.75, 0.1, 0.42, Z0 - 0.8, Z0 + 0.02, 'concreto', 0xa8a49b);
  caja(3.6, 4.75, 0.1, 0.27, Z0 - 1.15, Z0 - 0.78, 'concreto', 0xa8a49b);
  caja(3.68, 4.67, 0.42, 2.68, Z0 - 0.05, Z0 + 0.02, 'liso', 0x35261f);
  pano('frente', 3.77, 4.58, 0.45, 2.6, Z0 - 0.06, 'liso', 0x5b3b29);
  ventana('frente', 5.2, 6.5, 1.75, 3.0, Z0, op(2, 2));
  caja(5.1, 6.6, 1.66, 1.75, Z0 - 0.12, Z0 + 0.02, 'concreto', BL2);

  // Low rear service wing
  caja(0.25, 6.55, 0, 3.0, Z1 - 0.02, 23.0, 'liso', BL);
  caja(0.22, 6.62, 3.0, 3.18, Z1 - 0.02, 23.08, 'concreto', 0xb9b5ac);
  ventana('der', 16.6, 17.8, 1.2, 2.3, 6.55, op(2, 1));
  ventana('der', 20.4, 21.6, 1.2, 2.3, 6.55, op(2, 1));
  ventana('fondo', 1.2, 2.6, 1.2, 2.3, 23.0, op(2, 1));
  caja(4.2, 5.1, 0.1, 2.2, 22.98, 23.06, 'metal', 0x77736b);

  // Small tiled volume on the roof, toward the back
  caja(4.0, 5.6, 4.2, 5.25, 13.2, 14.7, 'liso', BL);
  inclinado(3.85, 5.75, 5.2, 13.0, 5.55, 13.95, 'liso', TEJA);
  inclinado(3.85, 5.75, 5.55, 13.95, 5.2, 14.9, 'liso', TEJA);
  for (const x of [4.0, 5.6]) {
    cuad([x, 5.22, 13.95], [x, 5.22, 14.7], [x, 5.54, 13.95], [x, 5.22, 13.2], 'liso', BL);
  }
  caja(3.85, 5.75, 5.13, 5.21, 13.0, 14.9, 'liso', TEJA2);

  // Black water tank
  const tx = 5.3, tz = 8.0;
  const aro = (r, y) => {
    const q = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * Math.PI / 4;
      q.push([tx + r * Math.cos(a), y, tz + r * Math.sin(a)]);
    }
    return q;
  };
  const t0 = aro(0.5, 4.2), t1 = aro(0.62, 5.5), t2 = aro(0.66, 5.6), t3 = aro(0.4, 5.75);
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8;
    cuad(t0[i], t0[j], t1[j], t1[i], 'liso', 0x242527);
    cuad(t1[i], t1[j], t2[j], t2[i], 'liso', 0x303133);
    cuad(t2[i], t2[j], t3[j], t3[i], 'liso', 0x2a2b2d);
  }
  cuad(t3[0], t3[1], t3[2], t3[3], 'liso', 0x2a2b2d);
  cuad(t3[0], t3[3], t3[4], t3[7], 'liso', 0x2a2b2d);
  cuad(t3[4], t3[5], t3[6], t3[7], 'liso', 0x2a2b2d);

  // Perimeter: low white wall with a picket fence
  const HM = 0.6, HF = 1.0;
  caja(0.05, 8.86, 0, HM, 0.03, 0.21, 'concreto', BL2);
  caja(8.68, 8.86, 0, HM, 0.21, 19.3, 'concreto', BL2);
  caja(0.2, 0.36, 0, HM, 0.21, Z0, 'concreto', BL2);
  caja(6.5, 8.86, 0, 1.9, 19.14, 19.32, 'liso', BL);
  baranda('frente', 0.1, 8.8, HM, 0.12, { alto: HF, color: REJA, cada: 0.15 });
  baranda('der', 0.12, 19.1, HM, 8.77, { alto: HF, color: REJA, cada: 0.15 });
  baranda('izq', 0.2, Z0, HM, 0.28, { alto: HF, color: REJA, cada: 0.15 });
  // Lower rail and posts
  caja(0.1, 8.8, HM + 0.12, HM + 0.17, 0.1, 0.14, 'metal', REJA);
  caja(8.75, 8.79, HM + 0.12, HM + 0.17, 0.12, 19.14, 'metal', REJA);
  for (let i = 0; i <= 4; i++) {
    const x = 0.1 + i * 2.155;
    caja(x, x + 0.08, HM - 0.02, HM + HF + 0.06, 0.08, 0.16, 'metal', REJA);
  }
  for (let i = 1; i <= 8; i++) {
    const z = 0.1 + i * 2.35;
    caja(8.73, 8.81, HM - 0.02, HM + HF + 0.06, z, z + 0.08, 'metal', REJA);
  }
}
