export const medidas = { ancho: 14.1, fondo: 43.6, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa96a50, LAD2 = 0x96593f, AMA = 0xc79c3e, BLA = 0xd6d3ca, TEJ = 0x7d4a3a;
  const VID = 0x39444c, OSC = 0x2b2d30, CON = 0xa39d92;
  const F = 43.6, XM = 7.6, XR = 3.8, YE = 7.4, YC = 8.8;

  // ---- Main brick volume with gable to the street ----
  caja(0, XM, 0, YE, 0, F, 'ladrillo', LAD);
  for (const z of [0, F]) {
    cuad([0, YE, z], [XR, YE, z], [XR, YC, z], [0, YE + 0.05, z], 'ladrillo', LAD);
    cuad([XR, YE, z], [XM, YE, z], [XM, YE + 0.05, z], [XR, YC, z], 'ladrillo', LAD);
  }
  // pitched roof
  cuad([0, YE + 0.05, 0], [XR, YC, 0], [XR, YC, F], [0, YE + 0.05, F], 'liso', TEJ);
  cuad([XR, YC, 0], [XM, YE + 0.05, 0], [XM, YE + 0.05, F], [XR, YC, F], 'liso', TEJ);
  // thin dark coping along the gable
  for (const z of [-0.06, F - 0.02]) {
    cuad([0, YE - 0.08, z], [XR, YC - 0.12, z], [XR, YC + 0.06, z], [0, YE + 0.1, z], 'liso', LAD2);
    cuad([XR, YC - 0.12, z], [XM, YE - 0.08, z], [XM, YE + 0.1, z], [XR, YC + 0.06, z], 'liso', LAD2);
  }
  cuad([0, YE + 0.1, -0.06], [XR, YC + 0.06, -0.06], [XR, YC + 0.06, 0.12], [0, YE + 0.1, 0.12], 'liso', LAD2);
  cuad([XR, YC + 0.06, -0.06], [XM, YE + 0.1, -0.06], [XM, YE + 0.1, 0.12], [XR, YC + 0.06, 0.12], 'liso', LAD2);

  // sparse openings of the brick end wall
  ventana('frente', 3.5, 4.5, 3.4, 4.8, 0, {vidrio: 0x8c979c, marco: 0xe6e5df, nx: 2, ny: 2});
  ventana('frente', 5.6, 6.7, 3.4, 4.8, 0, {vidrio: VID, marco: OSC, nx: 2});
  for (let k = 0; k < 6; k++) {
    const x = 5.68 + k * 0.18;
    caja(x, x + 0.03, 3.4, 4.8, -0.1, 0, 'metal', 0xc5c5c0);
  }
  ventana('frente', 3.5, 4.5, 0.9, 2.2, 0, {vidrio: VID, marco: 0xe6e5df, nx: 2});
  ventana('frente', 5.6, 6.7, 0.9, 2.2, 0, {vidrio: VID, marco: OSC, nx: 2});
  ventana('frente', 1.1, 1.8, 5.6, 6.6, 0, {vidrio: VID, marco: 0xe6e5df});
  for (const a of [[3.4, 4.6], [5.5, 6.8]]) {
    caja(a[0], a[1], 3.26, 3.36, -0.08, 0, 'concreto', CON);
    caja(a[0], a[1], 0.76, 0.86, -0.08, 0, 'concreto', CON);
  }

  // ---- Row of stepped houses, set back on the right ----
  const Z0 = 1.8, N = 7, D = (F - Z0) / N, XB = 12.4;
  const yA = 7.1, yB = 5.7;
  caja(XM, XB, 0, 4.7, Z0, F, 'ladrillo', LAD);
  caja(XM, XB, 4.7, yB, Z0 + 0.1, F - 0.1, 'liso', AMA);
  // low front rooms / patio walls
  caja(XB, 14.1, 0, 2.6, Z0, F, 'ladrillo', LAD2);
  caja(XB, 14.1, 2.6, 2.7, Z0, F, 'concreto', CON);
  baranda('der', Z0, F, 2.7, 14.02, {alto: 0.8, color: OSC, cada: 0.5});
  baranda('frente', XB, 14.05, 2.7, Z0 + 0.05, {alto: 0.8, color: OSC, cada: 0.3});

  // yellow gable cheeks and sloping roofs
  for (const z of [Z0 + 0.1, F - 0.1]) {
    cuad([XM, yB, z], [XB, yB, z], [XB, yB + 0.04, z], [XM, yA, z], 'liso', AMA);
  }
  cuad([XM, yA, Z0 + 0.1], [XB, yB + 0.04, Z0 + 0.1], [XB, yB + 0.04, F - 0.1], [XM, yA, F - 0.1], 'liso', TEJ);

  // white sloping party-wall beams between houses
  function viga(z0, z1) {
    const a = [XM, yA - 0.1], b = [XB + 0.1, yB - 0.12], h = 0.3;
    cuad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1] + h, z0], [a[0], a[1] + h, z0], 'liso', BLA);
    cuad([a[0], a[1], z1], [b[0], b[1], z1], [b[0], b[1] + h, z1], [a[0], a[1] + h, z1], 'liso', BLA);
    cuad([a[0], a[1] + h, z0], [b[0], b[1] + h, z0], [b[0], b[1] + h, z1], [a[0], a[1] + h, z1], 'liso', BLA);
    caja(XB - 0.02, XB + 0.1, 2.7, yB + 0.18, z0, z1, 'liso', BLA);
  }
  for (let i = 0; i <= N; i++) {
    const z = Math.min(F - 0.22, Z0 + i * D);
    viga(z, z + 0.22);
  }

  // front of the setback wing
  ventana('frente', 8.3, 9.7, 3.0, 4.3, Z0, {vidrio: VID, marco: BLA, nx: 2});
  ventana('frente', 10.4, 11.8, 3.0, 4.3, Z0, {vidrio: VID, marco: BLA, nx: 2});
  ventana('frente', 8.3, 9.7, 5.0, 6.0, Z0 + 0.1, {vidrio: VID, marco: OSC, nx: 2});
  ventana('frente', 10.0, 11.8, 0.9, 2.2, Z0, {vidrio: VID, marco: BLA, nx: 3});
  pano('frente', 8.3, 9.3, 0, 2.2, Z0 - 0.03, 'metal', 0x5a4636);
  caja(XM, XB, 4.65, 4.77, Z0 - 0.06, Z0 + 0.1, 'concreto', CON);

  // repeated house facades on the right side
  for (let i = 0; i < N; i++) {
    const z = Z0 + i * D;
    ventana('der', z + 0.8, z + 2.6, 2.9, 4.3, XB, {vidrio: VID, marco: BLA, nx: 2});
    ventana('der', z + 3.5, z + 5.2, 2.9, 4.3, XB, {vidrio: VID, marco: BLA, nx: 2});
    ventana('der', z + 1.6, z + 4.4, 4.9, 5.5, XB, {vidrio: VID, marco: OSC, nx: 4});
    // entrance and ground-floor window
    pano('der', z + 0.7, z + 1.7, 0, 2.15, 14.03, 'metal', 0x5a4636);
    ventana('der', z + 2.8, z + 4.8, 0.9, 2.1, 14.03, {vidrio: VID, marco: BLA, nx: 3});
    // clerestory of the tall volume above the lower roofs
    if (i % 2 === 0) caja(1.7, 2.3, 7.8, 8.7, z + 2.6, z + 3.2, 'ladrillo', LAD2);
  }

  // left side: mostly blank brick with small windows
  for (let i = 0; i < N; i++) {
    const z = 2.6 + i * 6;
    ventana('izq', z, z + 0.9, 5.2, 6.3, 0.03, {vidrio: VID, marco: 0xe6e5df, saliente: 0.03});
    if (i % 2 === 1) ventana('izq', z, z + 0.9, 2.9, 4.0, 0.03, {vidrio: VID, marco: 0xe6e5df, saliente: 0.03});
  }

  // back facade
  rejilla(0.6, 7.0, 0.6, 7.0, 2, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.8, a1 - 0.8, y0 + 0.4, y1 - 0.4, F - 0.06, {vidrio: VID, marco: 0xe6e5df, nx: 2, saliente: 0.12});
  });
  ventana('fondo', 8.6, 11.2, 3.0, 4.2, F - 0.06, {vidrio: VID, marco: BLA, nx: 3, saliente: 0.12});
}
