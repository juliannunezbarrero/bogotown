export const medidas = { ancho: 6.2, fondo: 4.3, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8a4d3b, BR2 = 0x6f4034, EST = 0xa39a84, CON = 0x8d877c, OSC = 0x4a443c;
  const GATE = 0x9b9c98, GL = 0x59636a, MAR = 0x55534f;
  const XR = 6.15, ZB = 4.2, ZF = -0.9, ZV = -0.6;

  // ---------- main body ----------
  caja(0, XR, 0, 6, 0.15, ZB, 'concreto', EST);
  caja(0, XR, 5, 6, ZV, 0.15, 'concreto', EST);

  // upper walls following the broken roof profile
  const P = [[ZV, 7.6], [0.1, 7.4], [2.7, 7.2], [ZB, 6.1]];
  for (let i = 0; i < P.length - 1; i++) {
    const z0 = P[i][0], h0 = P[i][1], z1 = P[i + 1][0], h1 = P[i + 1][1];
    for (const x of [0, XR]) {
      cuad([x, 6, z0], [x, 6, z1], [x, h1, z1], [x, h0, z0], 'concreto', EST);
    }
    inclinado(0, XR, h0, z0, h1, z1, 'metal', 0x77756f);
    // weathered dark edge of the party wall
    cuad([XR + 0.015, h0 - 0.16, z0], [XR + 0.015, h1 - 0.16, z1],
         [XR + 0.015, h1, z1], [XR + 0.015, h0, z0], 'liso', OSC);
  }
  pano('fondo', 0, XR, 6, 6.1, ZB, 'concreto', EST);
  pano('frente', 0, XR, 5, 7.6, ZV - 0.005, 'ladrillo', BR2);

  // ---------- projecting top storey ----------
  const xs = XR - 0.03;
  caja(0, xs, 4.95, 5.05, ZF, 0, 'concreto', CON);
  caja(0, xs, 5.05, 5.85, ZF, ZV, 'ladrillo', BR);
  caja(0, xs, 6.95, 7.62, ZF, ZV, 'ladrillo', BR);
  caja(0, 0.12, 5.85, 6.95, ZF, ZV, 'ladrillo', BR);
  caja(1.6, 1.95, 5.85, 6.95, ZF, ZV, 'ladrillo', BR);
  caja(5.75, xs, 5.85, 6.95, ZF, ZV, 'ladrillo', BR);
  caja(xs, XR, 4.95, 7.62, ZF, ZV, 'concreto', EST);
  caja(0, XR, 7.62, 7.7, ZF - 0.03, ZV + 0.05, 'concreto', 0x5e574e);

  const topWin = [[0.12, 1.6, 1], [1.95, 5.75, 2]];
  for (const w of topWin) {
    const a = w[0], b = w[1], n = w[2];
    ventana('frente', a, b, 5.85, 6.95, ZV - 0.02, {vidrio: GL, marco: MAR, nx: n, ny: 2});
    // concrete sill and lintel
    caja(a - 0.04, b + 0.04, 5.8, 5.87, ZF - 0.05, ZV, 'concreto', CON);
    caja(a, b, 6.91, 6.95, ZF - 0.02, ZV, 'concreto', CON);
    // louvres in the lower half
    for (let k = 0; k < 5; k++) {
      const y = 5.94 + k * 0.085;
      caja(a + 0.06, b - 0.06, y, y + 0.03, ZV - 0.09, ZV, 'metal', 0x3c3b39);
    }
  }

  // ---------- projecting middle storey (left bay) ----------
  caja(0, 1.5, 2.4, 2.48, ZF, 0.15, 'concreto', CON);
  caja(0, 1.5, 2.48, 4.95, ZV, 0.15, 'ladrillo', BR2);
  caja(0, 1.5, 2.48, 3.15, ZF, ZV, 'ladrillo', BR);
  caja(0, 1.5, 4.35, 4.95, ZF, ZV, 'ladrillo', BR);
  caja(0, 0.12, 3.15, 4.35, ZF, ZV, 'ladrillo', BR);
  caja(1.28, 1.5, 3.15, 4.35, ZF, ZV, 'ladrillo', BR);
  ventana('frente', 0.12, 1.28, 3.15, 4.35, ZV - 0.02, {vidrio: GL, marco: 0x8b8a85, nx: 2, ny: 1});
  caja(0.08, 1.32, 3.1, 3.17, ZF - 0.05, ZV, 'concreto', CON);

  // ---------- ground floor, left bay: painted plaster ----------
  caja(0, 1.5, 0, 2.4, 0, 0.15, 'concreto', 0xb5a884);
  pano('frente', 0, 1.5, 0, 0.3, -0.01, 'liso', 0x6d665a);
  // green graffiti
  cuad([0.03, 0.6, -0.015], [0.5, 0.45, -0.015], [0.62, 1.15, -0.015], [0.08, 1.7, -0.015], 'liso', 0x3f6b57);
  cuad([0.1, 0.75, -0.025], [0.4, 0.65, -0.025], [0.45, 1.05, -0.025], [0.14, 1.4, -0.025], 'liso', 0x23302d);
  // white bird
  cuad([0.85, 0.4, -0.015], [1.4, 0.4, -0.015], [1.32, 1.1, -0.015], [0.95, 1.1, -0.015], 'liso', 0xd9d8d0);
  cuad([0.92, 1.05, -0.02], [1.34, 1.05, -0.02], [1.27, 1.45, -0.02], [0.99, 1.45, -0.02], 'liso', 0xe2e1da);
  cuad([0.72, 0.9, -0.03], [1.0, 1.0, -0.03], [1.02, 1.14, -0.03], [0.95, 1.14, -0.03], 'liso', 0xc99a35);
  pano('frente', 1.02, 1.1, 1.2, 1.28, -0.03, 'liso', 0x222222);
  pano('frente', 1.16, 1.24, 1.2, 1.28, -0.03, 'liso', 0x222222);

  // ---------- gate bay ----------
  const g0 = 2.1, g1 = 5.45, gh = 4.15;
  caja(1.5, g0, 0, 4.95, 0, 0.15, 'ladrillo', BR2);
  caja(g1, XR, 0, 4.95, 0, 0.15, 'ladrillo', BR2);
  caja(g0, g1, gh, 4.95, 0, 0.15, 'ladrillo', BR2);
  caja(g0, g1, 0, gh, 0.11, 0.15, 'metal', GATE);
  const gm = (g0 + g1) / 2;
  for (let i = 0; i <= 22; i++) {
    const x = g0 + 0.02 + i * (g1 - g0 - 0.07) / 22;
    caja(x, x + 0.03, 0.05, gh - 0.05, 0.085, 0.12, 'metal', 0x85867f);
  }
  caja(g0, g1, gh - 0.06, gh, 0.06, 0.12, 'metal', 0x55544f);
  caja(g0, g1, 0, 0.06, 0.06, 0.12, 'metal', 0x55544f);
  caja(gm - 0.025, gm + 0.025, 0, gh, 0.065, 0.12, 'metal', 0x4c4b48);
  // wicket door in the left leaf
  caja(2.85, 2.89, 0.06, 1.9, 0.07, 0.12, 'metal', 0x5f5f5b);
  caja(2.85, gm, 1.87, 1.91, 0.07, 0.12, 'metal', 0x5f5f5b);
  // graffiti on the gate
  aviso('frente', 2.25, 4.05, 1.95, 2.65, 0.055, 'OMNEO!', {fondo: 0x6b7350, tinta: 0x15170f});
  aviso('frente', 2.2, 3.65, 0.25, 1.65, 0.055, 'HA10', {fondo: 0x85867f, tinta: 0xf0f0ec});
  aviso('frente', 3.88, 5.3, 0.35, 1.45, 0.055, 'BESO', {fondo: 0xaaa3b4, tinta: 0x6d4f9c});
  aviso('frente', 4.12, 5.25, 1.55, 1.85, 0.055, 'NASE', {fondo: GATE, tinta: 0x222222});

  // ---------- right party wall ----------
  const d1 = XR + 0.012, d2 = XR + 0.024, d3 = XR + 0.036;
  pano('der', 0.12, ZB, 0, 2.75, d1, 'liso', 0x88a8c6);
  pano('der', 0.12, ZB, 2.75, 3.45, d1, 'liso', 0x2d2b2a);
  aviso('der', 0.4, 3.95, 3.5, 4.55, d2, 'JAGUARES INC', {fondo: 0x9b8f80, tinta: 0xf1f2f2});
  // block joints
  for (let k = 1; k < 7; k++) {
    pano('der', 0.12, ZB, k * 0.39, k * 0.39 + 0.012, d1 + 0.005, 'liso', 0x66829d);
  }
  // mural shapes
  const mural = [
    [0.35, 0.5, 0.75, 2.2, 0x34333b], [1.15, 0.75, 0.6, 1.8, 0x2c2d35],
    [1.85, 0.6, 0.7, 2.0, 0x3a3640], [2.65, 0.7, 0.55, 1.85, 0x2c2d35],
    [3.3, 0.55, 0.65, 2.1, 0x34333b]
  ];
  mural.forEach((m, i) => {
    const z = m[0], y = m[1], w = m[2], t = m[3], s = i % 2 ? 0.12 : -0.1;
    cuad([d2, y, z], [d2, y - 0.15, z + w], [d2, t, z + w + s], [d2, t + 0.25, z + 0.1], 'liso', m[4]);
    cuad([d3, y + 0.35, z + 0.12], [d3, y + 0.25, z + w - 0.1], [d3, y + 0.75, z + w - 0.08], [d3, y + 0.85, z + 0.18],
         'liso', i % 2 ? 0xc98a4a : 0xb66f7c);
  });
  // exposed hollow brick at the front corner
  for (let k = 0; k < 9; k++) {
    pano('der', 0.02, k % 2 ? 0.2 : 0.3, k * 0.28, k * 0.28 + 0.24, d2, 'ladrillo', 0xa0593f);
  }
  // rain stains hanging from the top
  for (let k = 0; k < 7; k++) {
    const z = 0.2 + k * 0.36, h = 0.45 + (k * 5 % 4) * 0.22;
    cuad([d1, 7.08 - h, z + 0.05], [d1, 7.08 - h, z + 0.08], [d1, 7.08, z + 0.17], [d1, 7.08, z], 'liso', 0x777060);
  }

  // ---------- back ----------
  rejilla(0.4, XR - 0.4, 3.7, 4.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: GL, marco: MAR, nx: 2, ny: 2});
  }, {margenX: 0.25, margenY: 0.1});
  pano('fondo', 2.5, 3.5, 0, 2.2, ZB + 0.015, 'metal', 0x73736e);

  // ---------- roof: sheet ribs and flue ----------
  for (let i = 0; i <= 12; i++) {
    const x = 0.08 + i * 0.49;
    for (let j = 1; j < 3; j++) {
      inclinado(x, x + 0.05, P[j][1] + 0.015, P[j][0], P[j + 1][1] + 0.015, P[j + 1][0], 'metal', 0x5f5d58);
    }
  }
  caja(4.7, 4.9, 7.0, 9.55, 2.1, 2.3, 'metal', 0xa5a7a6);
  caja(4.63, 4.97, 9.55, 9.7, 2.03, 2.37, 'metal', 0x8b8d8c);
}
