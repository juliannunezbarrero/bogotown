export const medidas = { ancho: 26.7, fondo: 10.0, alto: 11.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.15, XP = 8.8, XG = 19.0, XR = 26.6, ZB = 9.9;
  const HL = 9.4, HP = 10.6, HR = 9.6, HA = 7.4, HC = 8.6, ZC = 5.0, XC = 25.0;
  const GRIS = 0xa9a59c, BLANCO = 0xd6d3ca, NEGRO = 0x25262a, ROJO = 0x9c3530;
  const VID = 0x39434a;

  // ---------- Main warehouse: long wall with a shallow gable ----------
  caja(X0, XG, 0, HL, 0, ZB, 'concreto', GRIS);
  cuad([X0, HL, 0], [XP, HP, 0], [XG, HR, 0], [XG, HL, 0], 'concreto', GRIS);
  cuad([X0, HL, ZB], [XP, HP, ZB], [XG, HR, ZB], [XG, HL, ZB], 'concreto', GRIS);
  pano('der', 0, ZB, HL, HR, XG, 'concreto', GRIS);
  cuad([X0, HL, 0], [XP, HP, 0], [XP, HP, ZB], [X0, HL, ZB], 'metal', 0x8b8d8b);
  cuad([XP, HP, 0], [XG, HR, 0], [XG, HR, ZB], [XP, HP, ZB], 'metal', 0x8b8d8b);
  const yG = x => x < XP ? HL + (HP - HL) * (x - X0) / (XP - X0) : HP + (HR - HP) * (x - XP) / (XG - XP);

  // sheet joints on the roof
  for (let i = 1; i < 22; i++) {
    const z = i * 0.45;
    cuad([X0, HL + 0.02, z], [XP, HP + 0.02, z], [XP, HP + 0.02, z + 0.08], [X0, HL + 0.02, z + 0.08], 'metal', 0x6f7271);
    cuad([XP, HP + 0.02, z], [XG, HR + 0.02, z], [XG, HR + 0.02, z + 0.08], [XP, HP + 0.02, z + 0.08], 'metal', 0x6f7271);
  }

  // coping following the gable, front and back
  const remate = (xa, xb, z0, z1) => {
    const a = yG(xa), b = yG(xb), c = 0x77746d;
    cuad([xa, a + 0.1, z0], [xb, b + 0.1, z0], [xb, b + 0.1, z1], [xa, a + 0.1, z1], 'concreto', c);
    cuad([xa, a - 0.08, z0], [xb, b - 0.08, z0], [xb, b + 0.1, z0], [xa, a + 0.1, z0], 'concreto', c);
    cuad([xa, a - 0.08, z1], [xb, b - 0.08, z1], [xb, b + 0.1, z1], [xa, a + 0.1, z1], 'concreto', c);
  };
  remate(X0, XP, -0.06, 0.2);
  remate(XP, XG, -0.06, 0.2);
  remate(X0, XP, ZB - 0.2, ZB + 0.05);
  remate(XP, XG, ZB - 0.2, ZB + 0.05);

  // damp stains below the coping
  for (let i = 0; i < 34; i++) {
    const x = 0.5 + i * 0.54, t = yG(x) - 0.12;
    const l = 0.35 + ((i * 7) % 11) * 0.11;
    pano('frente', x, x + 0.1 + ((i * 5) % 4) * 0.06, t - l, t, -0.012, 'concreto', i % 3 ? 0x98948b : 0x8b877f);
  }

  // ---------- Painted lower wall and murals ----------
  const F = (a0, a1, y0, y1, p, c) => pano('frente', a0, a1, y0, y1, p, 'liso', c);
  const Q = (a, b, c, d, p, col) => cuad([a[0], a[1], p], [b[0], b[1], p], [c[0], c[1], p], [d[0], d[1], p], 'liso', col);
  const trazo = (a, b, w, p, col) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / L * w / 2, ny = dx / L * w / 2;
    Q([a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny], p, col);
  };
  F(X0, XG, 0, 7.75, -0.015, BLANCO);
  F(X0, XG, 0, 0.55, -0.02, 0x8d8a82);
  F(11.2, 17.0, 4.9, 6.6, -0.022, 0xd9c3a4);
  F(12.6, 14.4, 5.0, 6.4, -0.027, 0xd3a59a);
  F(14.9, 16.4, 5.0, 6.3, -0.027, 0xcdb35e);

  // large red lettering
  for (let i = 0; i < 8; i++) {
    const x = 1.0 + i * 1.27, d = (i % 2) * 0.2;
    Q([x - 0.12, 5.15 + d], [x + 1.3, 5.3 - d * 0.5], [x + 1.42, 7.1 - d], [x + 0.08, 6.95 + d], -0.03, NEGRO);
    Q([x, 5.3 + d], [x + 1.12, 5.42 - d * 0.5], [x + 1.24, 6.95 - d], [x + 0.18, 6.8 + d], -0.04, ROJO);
    trazo([x + 0.35, 5.75], [x + 0.85, 6.0 + d], 0.13, -0.05, 0xd8cfc4);
    trazo([x + 0.45, 6.35], [x + 0.95, 6.45], 0.1, -0.05, 0x5e2222);
  }

  // OUTLET LLANTAS sign
  caja(0.4, 6.9, 6.65, 7.75, -0.12, 0, 'liso', 0x232428);
  aviso('frente', 1.75, 6.8, 6.75, 7.65, -0.135, 'OUTLET LLANTAS', {fondo: 0x232428, tinta: 0xf0f0ec});
  F(0.5, 1.6, 7.35, 7.55, -0.135, 0xe8e8e4);
  F(0.85, 1.3, 6.8, 7.2, -0.135, 0xe8e8e4);
  F(0.97, 1.18, 6.9, 7.1, -0.145, 0x232428);

  // green and black graffiti, lower left
  F(1.7, 4.1, 1.2, 3.9, -0.03, 0x7f9a78);
  [[1.8,1.4,2.6,3.7],[2.6,3.7,3.0,1.5],[3.0,1.5,3.9,3.6],[1.9,3.0,3.8,2.2],[2.0,1.7,3.7,1.4],[3.3,3.7,3.9,2.5]]
    .forEach(s => trazo([s[0], s[1]], [s[2], s[3]], 0.2, -0.04, NEGRO));

  // inferred: glazed shopfront in the stretch hidden behind the blue container and the tree
  rejilla(4.35, 9.2, 0.6, 4.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, -0.025, {vidrio: VID, marco: 0x54575a, nx: 2, ny: 2});
  }, {margenX: 0.03, margenY: 0});
  caja(4.25, 9.3, 4.5, 4.68, -0.14, 0, 'concreto', 0x8d8a82);
  caja(4.25, 9.3, 0.46, 0.6, -0.12, 0, 'concreto', 0x7d7a73);

  // black and white drawing
  F(17.2, 18.5, 5.0, 6.5, -0.025, 0xe5e3dc);
  [[17.4,5.2,17.5,6.1],[17.5,6.1,17.85,6.35],[17.85,6.35,18.2,6.1],[18.2,6.1,18.3,5.2],[17.6,5.8,17.8,5.8],
   [17.95,5.8,18.12,5.8],[17.6,5.35,18.1,5.35],[17.87,5.75,17.87,5.5]]
    .forEach(s => trazo([s[0], s[1]], [s[2], s[3]], 0.08, -0.035, NEGRO));

  // silver and black lettering, lower right
  for (let i = 0; i < 7; i++) {
    const x = 9.4 + i * 1.32, d = (i % 3) * 0.16;
    Q([x, 1.0 + d], [x + 1.25, 0.9], [x + 1.35, 3.6 - d], [x + 0.1, 3.75], -0.03, NEGRO);
    Q([x + 0.14, 1.2 + d], [x + 1.08, 1.1], [x + 1.16, 3.4 - d], [x + 0.24, 3.55], -0.04, i % 2 ? 0xa9adae : 0xc6c8c4);
    trazo([x + 0.4, 1.7], [x + 0.85, 2.9], 0.16, -0.05, NEGRO);
  }

  // small high openings visible in the photos
  ventana('frente', 16.95, 17.7, 8.75, 9.15, 0, {vidrio: VID, marco: 0x6d6a64, nx: 2});
  ventana('frente', 17.35, 18.0, 7.2, 7.6, -0.015, {vidrio: VID, marco: 0x6d6a64, nx: 2});

  // ---------- Lower annex on the right ----------
  const OCRE = 0xb5a688;
  caja(XG, XR, 0, HA, 0, ZB, 'concreto', OCRE);
  const TEJA = 0x85827a;
  cuad([XG, HA, 0], [XR, HA, 0], [XC, HC, ZC], [XG, HC, ZC], 'metal', TEJA);
  cuad([XG, HA, ZB], [XR, HA, ZB], [XC, HC, ZC], [XG, HC, ZC], 'metal', TEJA);
  cuad([XR, HA, 0], [XR, HA, ZC], [XR, HA, ZB], [XC, HC, ZC], 'metal', 0x7a776f);
  for (let i = 0; i < 16; i++) {
    const x = XG + 0.12 + i * 0.36, w = 0.08;
    cuad([x, HA + 0.02, 0], [x + w, HA + 0.02, 0], [x + w, HC + 0.02, ZC], [x, HC + 0.02, ZC], 'metal', 0x65635d);
    cuad([x, HA + 0.02, ZB], [x + w, HA + 0.02, ZB], [x + w, HC + 0.02, ZC], [x, HC + 0.02, ZC], 'metal', 0x65635d);
  }
  const yA = z => HA + (HC - HA) * z / ZC;
  [[20.4, 21.1], [23.2, 23.9]].forEach(s =>
    cuad([s[0], yA(1.2) + 0.04, 1.2], [s[1], yA(1.2) + 0.04, 1.2], [s[1], yA(3.6) + 0.04, 3.6], [s[0], yA(3.6) + 0.04, 3.6], 'liso', 0xc3c2b6));
  caja(XG, XC, HC - 0.06, HC + 0.08, ZC - 0.15, ZC + 0.15, 'metal', 0x6d6b65);
  caja(XG, XR, HA - 0.14, HA + 0.03, -0.18, 0.02, 'metal', 0x716e67);

  // annex mural: white wave, yellow letters, dark base
  F(XG, XR, 0, 2.5, -0.015, 0x586258);
  F(XG, XR, 2.5, 4.1, -0.015, 0xdedbd2);
  const ola = [4.3, 5.3, 5.5, 4.7, 4.2, 4.5, 5.2, 5.0, 4.3];
  for (let i = 0; i < 8; i++) {
    const a = XG + i * 0.95, b = a + 0.95;
    Q([a, 4.05], [b, 4.05], [b, ola[i + 1]], [a, ola[i]], -0.02, 0xdedbd2);
    trazo([a, ola[i]], [b, ola[i + 1]], 0.16, -0.035, NEGRO);
    trazo([a, 2.5 + (i % 2) * 0.5], [b, 3.0 - (i % 2) * 0.5], 0.14, -0.035, NEGRO);
  }
  for (let i = 0; i < 4; i++) {
    const x = 21.6 + i * 1.15;
    Q([x - 0.08, 4.35], [x + 0.95, 4.45], [x + 1.02, 5.85], [x + 0.05, 5.75], -0.045, NEGRO);
    Q([x + 0.04, 4.47], [x + 0.82, 4.56], [x + 0.89, 5.72], [x + 0.16, 5.63], -0.055, 0xd0a634);
    trazo([x + 0.35, 4.85], [x + 0.6, 5.35], 0.13, -0.065, NEGRO);
  }
  for (let i = 0; i < 5; i++) {
    const x = 19.4 + i * 1.42;
    Q([x, 0.5], [x + 1.1, 0.6], [x + 1.2, 2.2], [x + 0.15, 2.05], -0.03, i % 2 ? 0x86957f : 0xa7aba4);
    trazo([x + 0.25, 0.8], [x + 0.9, 1.8], 0.17, -0.04, NEGRO);
  }
  // inferred: continuous high ventilation glazing under the eave
  rejilla(19.25, 26.35, 6.0, 7.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: VID, marco: 0x68645b, nx: 3});
  }, {margenX: 0.04, margenY: 0});

  // ---------- Left side: shop facade on the cross street ----------
  pano('izq', 0, ZB, 0, HL, X0 - 0.01, 'liso', 0xcbc8bf);
  rejilla(0.5, 9.5, 7.6, 8.95, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, X0 - 0.01, {vidrio: 0x4a5861, marco: 0xdcdad3, nx: 3});
  }, {margenX: 0.3, margenY: 0.05});
  caja(0.05, X0, 6.2, 7.25, 0.4, 9.5, 'liso', 0x6f2630);
  aviso('izq', 0.6, 4.8, 6.3, 7.15, 0.035, 'OUTLET LLANTAS', {fondo: 0x6f2630, tinta: 0xf1ece4});
  aviso('izq', 5.2, 9.3, 6.3, 7.15, 0.035, 'LLANTAS', {fondo: 0x6f2630, tinta: 0xf1ece4});
  caja(0.05, X0, 3.95, 6.0, 0.4, 4.4, 'liso', 0xc98235);
  aviso('izq', 0.6, 4.2, 4.3, 5.7, 0.035, 'LLANTAS', {fondo: 0xc98235, tinta: 0x2a211b});
  ventana('izq', 5.2, 9.2, 4.2, 5.8, X0 - 0.01, {vidrio: 0x4a5861, marco: 0xdcdad3, nx: 4});
  [[0.5, 3.3], [3.7, 6.5]].forEach(d => {
    pano('izq', d[0], d[1], 0, 3.5, X0 - 0.03, 'metal', 0x4a4d50);
    for (let k = 1; k < 12; k++) pano('izq', d[0], d[1], k * 0.29, k * 0.29 + 0.05, X0 - 0.045, 'metal', 0x34373a);
    caja(0.06, X0, 3.5, 3.7, d[0] - 0.1, d[1] + 0.1, 'metal', 0x686b6d);
  });
  ventana('izq', 7.0, 9.4, 0.5, 3.4, X0 - 0.01, {vidrio: 0x3b474e, marco: 0x54575a, nx: 2, ny: 2});

  // ---------- Right side and back: inferred party walls ----------
  pano('der', 0, ZB, 0, 0.6, XR + 0.01, 'concreto', 0x858177);
  for (let i = 0; i < 5; i++) caja(1.8 + i * 3.8, 2.1 + i * 3.8, 0, HL, ZB, ZB + 0.06, 'concreto', 0x949087);
  rejilla(2.2, 17.2, 7.2, 8.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: 0x6d6a64, nx: 3, saliente: 0.04});
  }, {margenX: 0.9, margenY: 0.1});

  // ---------- Brick rooms and tank above the roof ----------
  const LAD = 0xa8694c;
  caja(1.3, 2.7, 9.3, 11.5, 5.6, 9.2, 'ladrillo', LAD);
  caja(1.25, 2.75, 11.5, 11.6, 5.55, 9.25, 'concreto', 0x8e8579);
  caja(2.7, 5.9, 9.3, 10.75, 6.0, 9.2, 'ladrillo', 0xa58a70);
  caja(2.7, 5.95, 10.75, 10.85, 5.95, 9.25, 'concreto', 0x918a7e);
  caja(7.2, 10.7, 9.4, 11.45, 6.9, 9.3, 'ladrillo', LAD);
  caja(7.15, 10.75, 11.45, 11.55, 6.85, 9.35, 'concreto', 0x8e8579);

  caja(7.2, 8.7, 10.1, 10.65, 5.2, 6.7, 'concreto', 0x8f8b83);
  const cx = 7.95, cz = 5.95, N = 12;
  const anillo = (r0, y0, r1, y1, col) => {
    for (let i = 0; i < N; i++) {
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)], [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)], [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'liso', col);
    }
  };
  anillo(0.58, 10.65, 0.66, 11.55, 0x1f2124);
  anillo(0.7, 11.55, 0.7, 11.65, 0x303338);
  anillo(0.7, 11.65, 0.15, 11.84, 0x292b2f);
  techo(cx - 0.15, cx + 0.15, cz - 0.15, cz + 0.15, 11.84, 'liso', 0x303338);

  // satellite dish beside the tank
  caja(8.98, 9.04, 10.4, 11.25, 5.9, 5.96, 'metal', 0x777a7c);
  cuad([8.68, 11.2, 5.88], [9.0, 10.88, 5.84], [9.34, 11.2, 5.88], [9.0, 11.55, 5.98], 'metal', 0xb9bbba);
}
