export const medidas = { ancho: 11.2, fondo: 20, alto: 5.56 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x72afcf, AZUL2 = 0x4c8db0, TOLDO = 0x8f7f88, TOLDO2 = 0x75666f;
  const OSC = 0x1b2024, GRIS = 0x8b8a80, TAPA = 0x4b5054;
  const XC = 9.6, XD = 10.4, ZB = 11, ZG = 14.2;
  const top = x => 5.5 - 1.3 * x / XC;

  // ---------- Blue corner building: solid core ----------
  caja(0, XC, 0, 3.8, 0.25, ZB, 'liso', AZUL);
  caja(XC, 10.1, 0, 3.8, 0.6, ZB, 'liso', AZUL);

  // Front wall with recessed openings
  const V = [[1.8, 4.65], [5.25, 8.4]];
  caja(0, XC, 0, 1.2, 0, 0.25, 'liso', AZUL2);
  caja(0, XC, 2.5, 3.8, 0, 0.25, 'liso', AZUL);
  caja(0, 1.8, 1.2, 2.5, 0, 0.25, 'liso', AZUL2);
  caja(4.65, 5.25, 1.2, 2.5, 0, 0.25, 'liso', AZUL2);
  caja(8.4, XC, 1.2, 2.5, 0, 0.25, 'liso', AZUL2);
  pano('frente', 0, XC, 2.5, 3.1, -0.01, 'liso', AZUL2);
  for (const [a, b] of V) {
    ventana('frente', a, b, 1.2, 2.5, 0.25, {vidrio: OSC, marco: 0x2c3033, nx: 3, ny: 1, grosor: 0.06});
    caja(a - 0.08, b + 0.08, 1.13, 1.21, -0.1, 0.25, 'liso', 0x5a3a2a);
    caja(a - 0.05, b + 0.05, 2.5, 2.57, -0.04, 0.05, 'liso', 0x34586b);
  }

  // Sloping front parapet
  cuad([0, 3.8, 0], [XC, 3.8, 0], [XC, top(XC), 0], [0, top(0), 0], 'liso', AZUL);
  cuad([0, 3.8, 0.2], [XC, 3.8, 0.2], [XC, top(XC), 0.2], [0, top(0), 0.2], 'liso', 0x8fa3aa);
  cuad([0, top(0), -0.04], [XC, top(XC), -0.04], [XC, top(XC), 0.22], [0, top(0), 0.22], 'metal', TAPA);
  cuad([0, top(0), -0.04], [XC, top(XC), -0.04], [XC, top(XC) - 0.07, -0.04], [0, top(0) - 0.07, -0.04], 'metal', TAPA);
  // Weathering on the parapet
  for (const [x, y, w, h] of [[5.0, 4.15, 0.22, 0.2], [5.6, 4.3, 0.12, 0.25], [8.2, 3.85, 0.25, 0.12], [2.4, 4.6, 0.12, 0.18]])
    pano('frente', x, x + w, y, y + h, -0.012, 'liso', 0xa3c3cf);

  // Left party wall
  caja(0, 0.2, 3.8, 5.3, 0.2, ZB, 'concreto', 0xb9bcb6);
  pano('izq', 0, ZB, 0, 3.8, 0, 'concreto', 0xb9bcb6);
  // Rear gable and sloping sheet roof
  cuad([0, 3.8, ZB], [XD, 3.8, ZB], [XD, 3.95, ZB], [0, 5.3, ZB], 'concreto', 0xb0aca2);
  cuad([0.1, 5.2, 0.2], [10.3, 3.88, 0.6], [10.3, 3.88, ZB], [0.1, 5.2, ZB], 'metal', 0x8c8a84);
  for (let z = 1.2; z < ZB; z += 1.2)
    cuad([0.2, 5.22, z], [10.2, 3.92, z], [10.2, 3.92, z + 0.08], [0.2, 5.22, z + 0.08], 'metal', 0x6f6e6a);

  // Chamfered corner
  const ch = (t, y, d) => [XC + 0.8 * t + 0.6 * d, y, 0.6 * t - 0.8 * d];
  cuad(ch(0, 0, 0), ch(1, 0, 0), ch(1, 3.1, 0), ch(0, 3.1, 0), 'liso', AZUL2);
  cuad(ch(0, 3.1, 0), ch(1, 3.1, 0), ch(1, 4.2, 0), ch(0, 4.2, 0), 'liso', AZUL);
  cuad(ch(0, 4.2, 0.03), ch(1, 4.2, 0.03), [10.2, 4.2, 0.6], [XC, 4.2, 0.2], 'metal', TAPA);
  cuad(ch(0, 0, 0.015), ch(1, 0, 0.015), ch(1, 0.45, 0.015), ch(0, 0.45, 0.015), 'liso', GRIS);
  // Dancer in white
  const mc = (p, c, d) => cuad(ch(p[0][0], p[0][1], d), ch(p[1][0], p[1][1], d), ch(p[2][0], p[2][1], d), ch(p[3][0], p[3][1], d), 'liso', c);
  mc([[0.35, 0.3], [0.5, 0.3], [0.55, 1.3], [0.36, 1.3]], 0xe6e4dc, 0.025);
  mc([[0.55, 0.45], [0.68, 0.45], [0.66, 1.3], [0.5, 1.3]], 0xd9d7d0, 0.025);
  mc([[0.32, 1.25], [0.7, 1.25], [0.72, 1.95], [0.3, 1.95]], 0xf0eee6, 0.028);
  mc([[0.32, 1.22], [0.7, 1.22], [0.7, 1.32], [0.32, 1.32]], 0xb8332e, 0.032);
  mc([[0.42, 1.97], [0.6, 1.97], [0.6, 2.22], [0.42, 2.22]], 0x5b3a2a, 0.03);
  mc([[0.32, 2.2], [0.7, 2.2], [0.6, 2.34], [0.42, 2.34]], 0xe0c578, 0.033);
  mc([[0.68, 1.8], [0.74, 1.95], [0.9, 2.45], [0.82, 2.48]], 0xf0eee6, 0.03);
  // Downpipe at the corner
  caja(9.48, 9.58, 0, 4.15, -0.08, 0, 'metal', 0x5e8ba3);

  // ---------- Side facade of the blue building ----------
  const Z0 = 1.4, Z1 = 4.4;
  caja(10.1, XD, 0, 3.8, 0.6, Z0, 'liso', AZUL2);
  caja(10.1, XD, 0, 3.8, Z1, ZB, 'liso', AZUL2);
  caja(10.1, XD, 2.85, 3.8, Z0, Z1, 'liso', AZUL2);
  caja(10.2, XD, 3.8, 4.2, 0.6, ZB, 'liso', AZUL);
  caja(10.16, XD + 0.04, 4.2, 4.26, 0.62, ZB, 'metal', TAPA);
  pano('der', 0.6, ZB, 3.1, 3.8, XD + 0.01, 'liso', AZUL);
  // Entrance, recessed
  ventana('der', Z0, 2.9, 0.02, 2.4, 10.1, {vidrio: OSC, marco: 0x4a4d4f, nx: 2, ny: 1});
  ventana('der', 2.9, Z1, 0.02, 2.4, 10.1, {vidrio: 0x23282b, marco: 0x8c9092, nx: 1, ny: 2});
  caja(10.1, 10.36, 2.4, 2.85, Z0, Z1, 'liso', 0x25231f);
  aviso('der', Z0 + 0.3, Z1 - 0.3, 2.43, 2.82, 10.38, 'CARIBE', {fondo: 0x25231f, tinta: 0xf0c22c});
  caja(10.1, 10.38, 0.85, 0.93, 1.6, 2.7, 'metal', 0x9a9c9c);
  for (const z of [1.62, 2.62]) caja(10.3, 10.36, 0, 0.86, z, z + 0.06, 'metal', 0x6f7273);

  const ms = (p, c, d) => cuad(...p.map(q => [XD + d, q[1], q[0]]), 'liso', c);
  ms([[Z1, 0], [ZB, 0], [ZB, 0.5], [Z1, 0.5]], GRIS, 0.015);
  ms([[0.62, 0], [Z0, 0], [Z0, 0.5], [0.62, 0.5]], GRIS, 0.015);
  // Painted shutters
  for (const [a, b] of [[6.5, 8.4], [8.8, 10.7]]) {
    ms([[a, 0.1], [b, 0.1], [b, 2.6], [a, 2.6]], 0xa5a493, 0.022);
    for (let k = 1; k < 9; k++) caja(XD, XD + 0.035, 0.1 + k * 0.28, 0.125 + k * 0.28, a, b, 'metal', 0x858677);
    ms([[a + 0.3, 0.5], [a + 0.9, 0.4], [a + 1.0, 1.5], [a + 0.5, 1.8]], 0x7e9b62, 0.04);
    ms([[a + 0.9, 1.0], [a + 1.5, 0.9], [a + 1.6, 1.8], [a + 1.0, 2.0]], 0xb78199, 0.041);
  }
  // Floral mural beside the door
  for (let k = 0; k < 6; k++) {
    const g = k * Math.PI / 3, cz = 5.4, cy = 1.55;
    ms([[cz, cy], [cz + 0.42 * Math.cos(g - 0.35), cy + 0.42 * Math.sin(g - 0.35)],
      [cz + 0.62 * Math.cos(g), cy + 0.62 * Math.sin(g)], [cz + 0.42 * Math.cos(g + 0.35), cy + 0.42 * Math.sin(g + 0.35)]],
      k % 2 ? 0xc98aa6 : 0xddb7c2, 0.025);
  }
  ms([[5.3, 0.4], [5.5, 0.4], [5.45, 1.1], [5.35, 1.1]], 0x4f7a45, 0.025);

  // ---------- Front mural ----------
  const m = (p, c, d) => cuad(...p.map(q => [q[0], q[1], -d]), 'liso', c);
  m([[1.3, 0.5], [8.6, 0.5], [8.6, 1.13], [1.3, 1.13]], 0x53352b, 0.012);
  // Boat-shaped plinth
  const by = [0.85, 0.62, 0.5, 0.45, 0.43, 0.43, 0.46, 0.52, 0.66];
  for (let i = 0; i < 8; i++) {
    const a = i * 1.185, b = a + 1.185;
    m([[a, 0], [b, 0], [b, by[i + 1]], [a, by[i]]], GRIS, 0.02);
    m([[a, by[i] - 0.09], [b, by[i + 1] - 0.09], [b, by[i + 1]], [a, by[i]]], 0xb5ad95, 0.026);
  }
  // Palm and bananas
  for (let k = 0; k < 9; k++) {
    const g = 0.15 + k * 0.35, cx = 0.85, cy = 1.55, r = 0.72;
    const c = Math.cos(g), s = Math.sin(g);
    m([[cx, cy], [cx + 0.5 * r * c - 0.08 * s, cy + 0.5 * r * s + 0.08 * c], [cx + r * c, cy + r * s],
      [cx + 0.5 * r * c + 0.08 * s, cy + 0.5 * r * s - 0.08 * c]], k % 2 ? 0x3f7a3d : 0x6c9a3f, 0.02 + k * 0.001);
  }
  m([[0.75, 0.8], [0.95, 0.8], [0.92, 1.6], [0.8, 1.6]], 0x5e4a2e, 0.018);
  for (let k = 0; k < 5; k++)
    m([[0.3 + k * 0.18, 0.95], [0.42 + k * 0.18, 0.92], [0.45 + k * 0.18, 1.35], [0.34 + k * 0.18, 1.38]], k % 2 ? 0xa9b13b : 0xd0b53a, 0.032);
  m([[0.35, 2.55], [0.8, 2.5], [1.05, 2.65], [0.6, 2.72]], 0xe0703a, 0.02);
  // Fruit and instruments
  const fr = [0xd9602b, 0xc8452a, 0xe08a35, 0x8a5a35];
  for (let k = 0; k < 24; k++) {
    const x = 1.65 + k * 0.225, y = 0.68 + (k * 7 % 5) * 0.055, r = 0.1 + (k % 3) * 0.02;
    m([[x - r, y], [x, y - r], [x + r, y], [x, y + r]], fr[k * 5 % 4], 0.03 + (k % 2) * 0.003);
  }
  m([[3.0, 0.6], [3.5, 0.55], [4.0, 1.05], [3.75, 1.1]], 0xa5764a, 0.038);
  m([[4.5, 0.6], [4.95, 0.65], [4.9, 1.05], [4.4, 1.0]], 0x8c4b30, 0.038);
  // Yellow stars
  const estrella = (cx, cy, R) => {
    for (let k = 0; k < 5; k++) {
      const g = Math.PI / 2 + 0.2 + k * 2 * Math.PI / 5, r = R * 0.42, h = Math.PI / 5;
      m([[cx, cy], [cx + r * Math.cos(g - h), cy + r * Math.sin(g - h)], [cx + R * Math.cos(g), cy + R * Math.sin(g)],
        [cx + r * Math.cos(g + h), cy + r * Math.sin(g + h)]], 0xe5cf3a, 0.045);
    }
  };
  estrella(8.05, 0.82, 0.42);
  estrella(7.1, 0.68, 0.24);
  // Red lettering between windows
  for (let k = 0; k < 3; k++) {
    const y = 1.45 + k * 0.32;
    m([[4.82, y], [5.06, y], [5.06, y + 0.05], [4.82, y + 0.05]], 0xa8364a, 0.015);
    m([[4.82, y], [4.87, y], [4.87, y + 0.22], [4.82, y + 0.22]], 0xa8364a, 0.016);
    m([[4.82, y + 0.18], [5.02, y + 0.18], [5.02, y + 0.23], [4.82, y + 0.23]], 0xa8364a, 0.017);
  }
  // Figure with hat, pointing right
  m([[8.55, 0.5], [8.78, 0.5], [8.82, 1.35], [8.52, 1.35]], 0x5a3a35, 0.025);
  m([[8.8, 0.5], [9.02, 0.5], [9.0, 1.35], [8.78, 1.35]], 0x4d302d, 0.025);
  m([[8.48, 1.3], [9.02, 1.3], [9.06, 2.1], [8.5, 2.1]], 0xd3aaa5, 0.03);
  m([[8.95, 1.9], [9.42, 2.12], [9.42, 2.22], [8.98, 2.1]], 0x75482f, 0.032);
  m([[8.68, 2.1], [8.9, 2.1], [8.9, 2.38], [8.68, 2.38]], 0x6b422e, 0.032);
  m([[8.5, 2.34], [9.08, 2.34], [8.95, 2.56], [8.62, 2.56]], 0xb79a4c, 0.036);

  // ---------- Mauve awnings ----------
  const toldo = (a, b, yo) => {
    cuad([a, 3.45, 0], [b, 3.45, 0], [b, yo, -0.95], [a, yo, -0.95], 'liso', TOLDO);
    cuad([a, yo, -0.95], [b, yo, -0.95], [b, yo - 0.18, -0.95], [a, yo - 0.18, -0.95], 'liso', TOLDO2);
    cuad([a, 3.45, 0], [a, yo, -0.95], [a, yo - 0.18, -0.95], [a, 3.25, 0], 'liso', TOLDO2);
  };
  toldo(0, 6.85, 2.92);
  toldo(6.9, XC, 2.95);
  const e0 = [XC, 2.95, -0.95], e1 = [10.1, 2.95, -0.95], e2 = [10.98, 2.95, 0.6], e3 = [10.98, 2.95, ZB];
  const baja = p => [p[0], p[1] - 0.18, p[2]];
  cuad([XC, 3.45, 0], ch(0.5, 3.45, 0), e1, e0, 'liso', TOLDO);
  cuad(ch(0.5, 3.45, 0), [XD, 3.45, 0.6], e2, e1, 'liso', TOLDO);
  cuad([XD, 3.45, 0.6], [XD, 3.45, ZB], e3, e2, 'liso', TOLDO);
  cuad(e0, e1, baja(e1), baja(e0), 'liso', TOLDO2);
  cuad(e1, e2, baja(e2), baja(e1), 'liso', TOLDO2);
  cuad(e2, e3, baja(e3), baja(e2), 'liso', TOLDO2);
  cuad([XD, 3.45, ZB], e3, baja(e3), [XD, 3.25, ZB], 'liso', TOLDO2);

  // ---------- Green shop on the side street ----------
  const XS = 10.6;
  caja(0, XS, 0, 3.9, ZB, ZG, 'concreto', 0xc9c8bd);
  caja(XS, XS + 0.12, 3.0, 3.85, ZB + 0.05, ZG - 0.05, 'liso', 0x5d9a3a);
  aviso('der', ZB + 0.1, ZG - 0.1, 3.05, 3.8, XS + 0.13, 'FARMA', {fondo: 0x5d9a3a, tinta: 0xf3f2d0});
  cuad([XS, 3.0, ZB + 0.1], [XS, 3.0, ZG - 0.1], [11.05, 2.7, ZG - 0.1], [11.05, 2.7, ZB + 0.1], 'liso', 0xd8dcd2);
  cuad([11.05, 2.7, ZB + 0.1], [11.05, 2.7, ZG - 0.1], [11.05, 2.55, ZG - 0.1], [11.05, 2.55, ZB + 0.1], 'liso', 0x7fae57);
  ventana('der', ZB + 0.25, 12.9, 0.55, 2.5, XS, {vidrio: 0x2b3532, marco: 0xc5c9c6, nx: 2, ny: 2});
  ventana('der', 13.0, ZG - 0.2, 0.02, 2.5, XS, {vidrio: 0x232a29, marco: 0xc5c9c6});
  techo(0.1, XS - 0.1, ZB + 0.05, ZG - 0.05, 3.93, 'metal', 0x8b8981);

  // ---------- PINKY shop ----------
  caja(0, XS, 0, 4.4, ZG, 20, 'concreto', 0x4a4948);
  caja(XS, XS + 0.14, 3.05, 4.4, ZG + 0.05, 19.95, 'liso', 0x1c1b1d);
  aviso('der', 15.0, 19.2, 3.25, 4.2, XS + 0.15, 'PINKY', {fondo: 0x1c1b1d, tinta: 0xf4f2f3});
  for (const [a, b] of [[14.4, 16.95], [17.25, 19.8]]) {
    cuad([XS, 3.05, a], [XS, 3.05, b], [11.1, 2.65, b], [11.1, 2.65, a], 'liso', 0x232226);
    cuad([11.1, 2.65, a], [11.1, 2.65, b], [11.1, 2.5, b], [11.1, 2.5, a], 'liso', 0x151416);
    ventana('der', a + 0.05, a + 1.5, 0.45, 2.5, XS, {vidrio: 0x3a3134, marco: 0x232326, nx: 2, ny: 2});
    ventana('der', a + 1.6, b - 0.05, 0.02, 2.5, XS, {vidrio: 0x262427, marco: 0x232326});
  }
  caja(XS, XS + 0.08, 0, 3.05, 16.98, 17.22, 'liso', 0x9b958d);
  techo(0.15, XS - 0.15, ZG + 0.15, 19.85, 4.42, 'metal', 0x85837d);
  // Low roof parapets
  caja(0, XS, 4.4, 4.6, 19.85, 20, 'concreto', 0x9d978c);
  caja(0, 0.15, 4.4, 4.6, ZG, 19.85, 'concreto', 0x9d978c);

  // Blank side and back walls with small service windows
  pano('izq', ZB, ZG, 0, 3.9, -0.0, 'concreto', 0xb3afa5);
  pano('fondo', 0, XS, 0, 4.4, 20, 'ladrillo', 0xa26a50);
  for (const x of [2, 5, 8]) ventana('fondo', x, x + 1, 2.2, 3.0, 19.94, {vidrio: 0x35424a, marco: 0xb5b5b0, saliente: 0.06, nx: 2});
}
