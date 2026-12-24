export const medidas = { ancho: 18.5, fondo: 11.0, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e2dc, W2 = 0xcfcdc6, LAM = 0x6b5550, LAM2 = 0x54423f, ROJO = 0x9a2f42, ROJO2 = 0x7d2436;
  const TEJA = 0x9b9a96, TEJA2 = 0x82817e, OSC = 0x2b2a2c, MAD = 0x4a2c22, VID = 0x2c3840, ZOC = 0x8b8984;
  const F = 0.2;
  const yr = z => 6.15 + (z + 0.4) * 0.17;      // front roof slope
  const RZ = 6.0, RY = yr(6.0), BY = 6.3;       // ridge and back eave

  // ---------- Volumes ----------
  // left body (shallow), with the ground floor recessed under the right awning
  caja(0, 5.3, 0, 6.1, F, 6.0, 'liso', W);
  caja(5.3, 6.1, 0, 6.1, F, 4.2, 'liso', W);
  caja(6.1, 7.8, 0, 3.0, 1.6, 3.4, 'liso', W2);
  caja(6.1, 7.8, 3.0, 6.1, F, 3.4, 'liso', W);
  // right body (full depth)
  caja(7.8, 10.3, 0, 3.0, 1.6, 10.9, 'liso', W2);
  caja(7.8, 10.3, 3.0, 6.1, F, 10.9, 'liso', W);
  caja(10.3, 18.5, 0, 6.1, F, 10.9, 'liso', W);

  // ---------- Roof: low-pitch corrugated sheets ----------
  const faldon = (x0, x1, z1) => {
    inclinado(x0, x1, yr(-0.4), -0.4, yr(z1), z1, 'metal', TEJA);
    // back wall up to the sheet
    cuad([x0, 6.1, z1], [x1, 6.1, z1], [x1, yr(z1), z1], [x0, yr(z1), z1], 'liso', W2);
  };
  faldon(0, 5.3, 6.0);
  faldon(5.3, 6.1, 4.2);
  faldon(6.1, 7.8, 3.4);
  inclinado(7.8, 18.5, yr(-0.4), -0.4, RY, RZ, 'metal', TEJA);
  cuad([7.8, RY, RZ], [18.5, RY, RZ], [18.5, BY, 10.95], [7.8, BY, 10.95], 'metal', TEJA);
  cuad([7.8, 6.1, 10.9], [18.5, 6.1, 10.9], [18.5, BY + 0.01, 10.9], [7.8, BY + 0.01, 10.9], 'liso', W2);
  // gable infill
  cuad([0, 6.1, F], [0, 6.1, 6], [0, yr(6), 6], [0, yr(F), F], 'liso', W2);
  cuad([5.3, 6.1, 4.2], [5.3, 6.1, 6], [5.3, yr(6), 6], [5.3, yr(4.2), 4.2], 'liso', W2);
  cuad([6.1, 6.1, 3.4], [6.1, 6.1, 4.2], [6.1, yr(4.2), 4.2], [6.1, yr(3.4), 3.4], 'liso', W2);
  for (const x of [7.8, 18.5]) {
    cuad([x, 6.1, F], [x, 6.1, RZ], [x, RY, RZ], [x, yr(F), F], 'liso', W2);
    cuad([x, 6.1, RZ], [x, 6.1, 10.9], [x, BY, 10.9], [x, RY, RZ], 'liso', W2);
  }
  // sheet ribs and joints
  for (let i = 0; i <= 36; i++) {
    const x = 0.1 + i * 0.505;
    const z1 = x < 5.25 ? 6 : x < 6.05 ? 4.2 : x < 7.75 ? 3.4 : RZ;
    inclinado(x, x + 0.09, yr(-0.4) + 0.025, -0.4, yr(z1) + 0.025, z1, 'metal', TEJA2);
    if (x > 7.8) inclinado(x, x + 0.09, RY + 0.025, RZ, BY + 0.025, 10.95, 'metal', TEJA2);
  }
  caja(7.8, 18.5, RY - 0.04, RY + 0.07, RZ - 0.15, RZ + 0.15, 'metal', TEJA2);
  // eave: fascia, gutter and soffit
  caja(0, 18.5, 6.02, 6.17, -0.42, -0.32, 'metal', 0x77767a);
  caja(0, 18.5, 6.0, 6.06, -0.36, F, 'liso', 0xb5b2aa);
  // vent pipes
  caja(5.0, 5.16, 6.3, 7.55, 2.4, 2.56, 'metal', 0x8d8f90);
  caja(4.94, 5.22, 7.5, 7.6, 2.34, 2.62, 'metal', 0x6f7172);
  caja(9.3, 9.46, 6.3, 7.7, 3.6, 3.76, 'metal', 0x8d8f90);

  // ---------- Restaurant: brown louvres on the upper floor ----------
  const persiana = (x0, x1) => {
    pano('frente', x0, x1, 4.1, 5.85, F - 0.015, 'liso', LAM2);
    const n = 11, h = 1.75 / n;
    for (let i = 0; i < n; i++)
      caja(x0, x1, 4.1 + i * h + 0.03, 4.1 + (i + 1) * h - 0.02, F - 0.08, F, 'liso', LAM);
    caja(x0 - 0.06, x1 + 0.06, 4.02, 4.1, F - 0.12, F, 'liso', W2);
    for (const x of [x0, x1 - 0.06])
      caja(x, x + 0.06, 4.1, 5.85, F - 0.1, F, 'liso', LAM2);
  };
  persiana(0.1, 3.05);
  persiana(6.2, 10.05);

  // white sign panel with the dark, irregular logo
  caja(3.2, 6.05, 3.2, 5.98, F - 0.16, F, 'liso', 0xf0eeec);
  const L = F - 0.18;
  pano('frente', 3.95, 5.35, 4.1, 5.35, L, 'liso', 0x3b1430);
  pano('frente', 3.7, 5.65, 4.28, 5.15, L - 0.004, 'liso', 0x3b1430);
  pano('frente', 3.52, 5.82, 4.45, 4.95, L - 0.008, 'liso', 0x3b1430);
  aviso('frente', 3.75, 5.6, 4.38, 5.08, L - 0.014, 'Vilú', {fondo: 0x3b1430, tinta: 0xe8409c});
  pano('frente', 4.15, 5.15, 4.2, 4.25, L - 0.014, 'liso', 0x8fae3c);

  // ---------- Red awnings ----------
  const toldo = (x0, x1) => {
    const ya = 3.75, yb = 2.75, zb = -1.25;
    cuad([x0, yb, zb], [x1, yb, zb], [x1, ya, F], [x0, ya, F], 'liso', ROJO);
    pano('frente', x0, x1, yb - 0.24, yb, zb, 'liso', ROJO2);
    for (const x of [x0, x1])
      cuad([x, yb - 0.24, zb], [x, yb - 0.24, F], [x, ya, F], [x, yb, zb], 'liso', ROJO2);
    const n = Math.round((x1 - x0) / 0.9);
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      cuad([x - 0.015, yb + 0.012, zb], [x + 0.015, yb + 0.012, zb], [x + 0.015, ya + 0.012, F], [x - 0.015, ya + 0.012, F], 'liso', ROJO2);
    }
    caja(x0, x1, ya - 0.03, ya + 0.06, F - 0.08, F, 'metal', 0xb9b5b0);
  };
  toldo(0.05, 3.3);
  toldo(6.0, 10.6);

  // ---------- Restaurant ground floor ----------
  // left bay: dark glazed shopfront between white piers
  ventana('frente', 0.35, 1.65, 0.5, 2.6, F, {vidrio: VID, marco: OSC, nx: 2, ny: 2});
  ventana('frente', 1.8, 2.95, 0.5, 2.6, F, {vidrio: VID, marco: OSC, nx: 2, ny: 2});
  caja(0.3, 3.0, 0, 0.45, F - 0.05, F, 'liso', OSC);
  // entrance below the sign: timber and glass
  pano('frente', 3.6, 5.9, 0, 3.0, F - 0.015, 'liso', MAD);
  ventana('frente', 3.7, 4.3, 0.1, 2.85, F - 0.02, {vidrio: VID, marco: MAD, ny: 3});
  ventana('frente', 4.35, 5.25, 0.05, 2.4, F - 0.02, {vidrio: VID, marco: 0x6a3f2c, grosor: 0.1, nx: 2});
  ventana('frente', 4.35, 5.25, 2.45, 2.85, F - 0.02, {vidrio: VID, marco: MAD});
  ventana('frente', 5.3, 5.85, 0.1, 2.85, F - 0.02, {vidrio: VID, marco: MAD, ny: 3});
  // recessed terrace under the right awning
  rejilla(6.2, 10.2, 0.25, 2.85, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 1.6, {vidrio: VID, marco: i === 1 ? MAD : 0x3a3433, ny: 2});
  }, {margenX: 0.08, margenY: 0.02});
  techo(6.1, 10.3, F, 1.6, 0.04, 'concreto', 0x9a958c);
  for (const x of [6.1, 8.1, 10.14])
    caja(x, x + 0.16, 0, 3.0, F, F + 0.16, 'liso', W);
  // glass screen of the terrace
  baranda('frente', 6.26, 8.1, 0, F + 0.06, {alto: 1.35, color: 0x8b8f92, vidrio: 0x9fb0b5});
  baranda('frente', 8.26, 10.14, 0, F + 0.06, {alto: 1.35, color: 0x8b8f92, vidrio: 0x9fb0b5});

  // ---------- White section: upper windows with security grilles ----------
  const vent = [[10.75, 12.55], [13.3, 15.15], [15.75, 17.95]];
  for (const [a, b] of vent) {
    ventana('frente', a, b, 4.0, 5.45, F, {vidrio: 0x38434a, marco: 0xf4f3ef, grosor: 0.09, nx: 3, ny: 2});
    caja(a - 0.1, b + 0.1, 3.88, 3.98, F - 0.16, F, 'liso', W2);
    caja(a - 0.1, b + 0.1, 5.47, 5.55, F - 0.13, F, 'liso', W2);
    const n = Math.round((b - a) / 0.19);
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a) * i / n;
      pano('frente', x - 0.012, x + 0.012, 3.95, 5.5, F - 0.11, 'metal', 0xe9e8e4);
    }
    for (const y of [4.35, 5.08])
      pano('frente', a, b, y, y + 0.03, F - 0.112, 'metal', 0xe9e8e4);
  }
  // joints, pilasters and slab line
  caja(10.3, 10.46, 0, 6.02, F - 0.09, F, 'liso', W2);
  caja(18.34, 18.5, 0, 6.02, F - 0.09, F, 'liso', W2);
  caja(10.46, 18.34, 3.3, 3.42, F - 0.09, F, 'liso', W2);
  caja(12.9, 12.98, 0, 6.0, F - 0.1, F, 'metal', 0xb8b6b0);

  // ---------- White section: ground floor ----------
  // barred glazed entrance
  ventana('frente', 10.7, 11.55, 0.05, 2.7, F, {vidrio: VID, marco: 0xd9d7d0, ny: 3});
  ventana('frente', 11.65, 12.7, 0.75, 2.7, F, {vidrio: VID, marco: 0xd9d7d0, nx: 2, ny: 2});
  for (let i = 0; i < 11; i++) {
    const x = 10.76 + i * 0.187;
    pano('frente', x, x + 0.022, i < 5 ? 0.05 : 0.75, 2.7, F - 0.09, 'metal', 0xd5d3cc);
  }
  // blue poster shop window
  ventana('frente', 13.25, 14.55, 0.55, 2.8, F, {vidrio: 0x4a7896, marco: 0xe8e8e6, grosor: 0.09});
  pano('frente', 13.4, 14.4, 1.75, 2.6, F - 0.03, 'liso', 0x3f86b5);
  pano('frente', 13.4, 14.4, 0.75, 1.65, F - 0.03, 'liso', 0xc9d8de);
  // side door
  pano('frente', 14.75, 15.45, 0, 2.5, F - 0.02, 'metal', 0x6d6a66);
  caja(14.7, 15.5, 2.5, 2.58, F - 0.06, F, 'liso', W2);
  // drugstore
  pano('frente', 15.75, 18.05, 0, 2.65, F - 0.015, 'liso', OSC);
  ventana('frente', 15.8, 16.65, 0.35, 2.6, F - 0.02, {vidrio: VID, marco: 0x55585a, ny: 2});
  ventana('frente', 16.7, 17.35, 0.03, 2.6, F - 0.02, {vidrio: 0x1d2428, marco: 0x55585a});
  ventana('frente', 17.4, 18.0, 0.35, 2.6, F - 0.02, {vidrio: VID, marco: 0x55585a, ny: 2});
  pano('frente', 17.45, 17.95, 0.45, 1.2, F - 0.1, 'liso', 0xb8323a);
  caja(17.45, 17.95, 0.45, 1.2, F - 0.09, F, 'liso', 0xb8323a);
  caja(15.7, 18.15, 2.75, 3.6, F - 0.18, F, 'liso', 0x1f5fa8);
  aviso('frente', 15.75, 18.1, 2.95, 3.55, F - 0.195, 'Droguería', {fondo: 0x1f5fa8, tinta: 0xffffff});
  pano('frente', 15.75, 18.1, 2.79, 2.91, F - 0.195, 'liso', 0xe6edf2);

  // plinth
  for (const [a, b] of [[12.98, 14.7], [15.5, 15.73], [3.05, 3.55]])
    caja(a, b, 0, 0.3, F - 0.04, F, 'concreto', ZOC);

  // ---------- Back facade (inferred) ----------
  rejilla(8.2, 18.1, 3.9, 5.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 10.9, {vidrio: 0x38434a, marco: 0xe9e8e4, nx: 2});
  }, {margenX: 0.5, margenY: 0.05});
  ventana('fondo', 9.0, 10.4, 1.1, 2.3, 10.9, {vidrio: 0x38434a, marco: 0xe9e8e4, nx: 2});
  ventana('fondo', 15.6, 17.0, 1.1, 2.3, 10.9, {vidrio: 0x38434a, marco: 0xe9e8e4, nx: 2});
  pano('fondo', 12.6, 13.5, 0, 2.2, 10.92, 'metal', 0x6d6a66);
  ventana('fondo', 1.6, 3.2, 4.0, 5.1, 6.0, {vidrio: 0x38434a, marco: 0xe9e8e4, nx: 2});
}
