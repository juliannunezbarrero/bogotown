export const medidas = { ancho: 11.9, fondo: 34.2, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x7b4438, BR2 = 0x6a3a31, BRT = 0x8f5b49, CON = 0x77716a, COND = 0x5b5650;
  const VID = 0x54666a, VERDE = 0x6f8f86, AZUL = 0x3f5f8c, OSC = 0x2a2b2d, BLA = 0xd9dad6, NEG = 0x17181a;
  const W = 11.86;

  // ---------- Main volumes ----------
  caja(0, W, 3.3, 11.3, 0, 0.9, 'ladrillo', BR2);
  caja(0, 11.7, 3.3, 11.3, 0.9, 11.1, 'ladrillo', BR);
  caja(0, 11.7, 0, 3.3, 1.5, 11.1, 'ladrillo', BR2);
  caja(0, 7.8, 0, 11.3, 11.1, 16.6, 'ladrillo', BR);
  caja(0, 11.25, 0, 11.3, 16.6, 30, 'ladrillo', BR);
  caja(0, 11.25, 0, 3.3, 30, 34.1, 'ladrillo', BR2);
  techo(0.1, 11.6, 0.9, 11, 11.32, 'concreto', 0x86807a);
  techo(0.1, 7.7, 11.1, 16.6, 11.32, 'concreto', 0x86807a);
  techo(0.1, 11.15, 16.7, 29.9, 11.32, 'concreto', 0x86807a);
  techo(0.1, 11.15, 30.1, 34, 3.32, 'concreto', 0x86807a);

  // ---------- Projecting brick bays (3rd and 4th floors) ----------
  const bays = [[0.9, 4.8], [5.9, 10.45]];
  for (const [a, b] of bays) {
    caja(a, b, 5.45, 6.75, -0.55, 0, 'ladrillo', BR);
    caja(a + 0.05, b - 0.05, 6.75, 7.95, -0.46, 0, 'liso', OSC);
    caja(a, b, 7.95, 9.25, -0.55, 0, 'ladrillo', BR);
    caja(a + 0.05, b - 0.05, 9.25, 10.5, -0.46, 0, 'liso', OSC);
    caja(a - 0.02, b + 0.02, 6.7, 6.77, -0.58, 0, 'ladrillo', BR2);
    caja(a - 0.02, b + 0.02, 9.2, 9.27, -0.58, 0, 'ladrillo', BR2);
    for (const y of [6.8, 9.3]) {
      ventana('izq', -0.43, -0.03, y, y + 1.1, a + 0.05, {vidrio: VERDE, marco: BLA, grosor: 0.05, saliente: 0.03});
      ventana('der', -0.43, -0.03, y, y + 1.1, b - 0.05, {vidrio: VERDE, marco: BLA, grosor: 0.05, saliente: 0.03});
    }
  }
  const P = -0.46;
  const v = (a, b, y0, y1, vidrio, marco, g) =>
    ventana('frente', a, b, y0, y1, P, {vidrio, marco, grosor: g || 0.05, saliente: 0.05});
  // 3rd floor, left
  v(0.96, 1.42, 6.79, 7.92, VERDE, BLA, 0.07);
  v(1.42, 2.75, 6.79, 7.92, VERDE, 0x8c918e);
  v(2.75, 4.22, 6.79, 7.92, VERDE, 0x8c918e);
  v(4.22, 4.74, 6.79, 7.92, VERDE, BLA, 0.07);
  // 3rd floor, right
  v(5.96, 7.4, 6.79, 7.92, VERDE, 0x8c918e);
  v(7.4, 7.95, 6.79, 7.92, VERDE, BLA, 0.07);
  v(7.95, 8.5, 6.79, 7.92, VERDE, BLA, 0.07);
  v(8.5, 10.39, 6.79, 7.92, VERDE, 0x8c918e);
  // 4th floor, left
  v(0.96, 1.5, 9.29, 10.46, VID, BLA, 0.06);
  v(1.5, 3.1, 9.29, 10.46, VID, OSC);
  v(3.1, 4.74, 9.29, 10.46, VID, OSC);
  // 4th floor, right: glass / timber panels / glass
  v(5.96, 6.75, 9.29, 10.46, VID, OSC);
  v(6.75, 7.65, 9.29, 10.46, VID, OSC);
  caja(7.68, 8.2, 9.29, 10.46, P - 0.04, P, 'liso', 0x6b4a35);
  caja(8.24, 8.72, 9.29, 10.46, P - 0.04, P, 'liso', 0x7a563d);
  v(8.76, 10.39, 9.29, 10.46, VID, OSC);

  // ---------- 2nd floor: barred windows ----------
  const Q = -0.36, MAD = 0x7d5038;
  caja(0.85, 4.72, 3.3, 5.45, Q, 0, 'liso', MAD);
  caja(8.05, 10.65, 3.3, 5.45, Q, 0, 'liso', MAD);
  ventana('frente', 0.9, 1.5, 3.42, 5.4, Q, {vidrio: AZUL, marco: 0x74828d, ny: 2});
  ventana('frente', 1.54, 3.74, 3.42, 5.4, Q, {vidrio: AZUL, marco: MAD, nx: 2});
  ventana('frente', 3.78, 4.67, 3.42, 5.4, Q, {vidrio: AZUL, marco: 0x74828d, nx: 2, ny: 2});
  ventana('frente', 8.1, 8.62, 3.42, 5.4, Q, {vidrio: VID, marco: MAD, ny: 2});
  ventana('frente', 8.66, 10.6, 3.42, 5.4, Q, {vidrio: VID, marco: MAD, nx: 2});
  ventana('izq', -0.33, -0.03, 3.42, 5.4, 0.85, {vidrio: AZUL, marco: MAD, grosor: 0.04});
  ventana('der', -0.33, -0.03, 3.42, 5.4, 10.65, {vidrio: VID, marco: MAD, grosor: 0.04});
  const reja = (a, b, n) => {
    const d = (b - a) / n;
    for (let i = 0; i <= n; i++) {
      const x = a + i * d;
      caja(x - 0.012, x + 0.012, 3.46, 5.36, Q - 0.09, Q - 0.05, 'metal', BLA);
      if (i < n) for (let j = 0; j < 4; j++) {
        const y = 3.62 + j * 0.46 + (i % 2) * 0.23;
        pano('frente', x, x + d, y, y + 0.025, Q - 0.085, 'metal', BLA);
      }
    }
    for (const y of [3.46, 5.34]) caja(a, b, y, y + 0.03, Q - 0.09, Q, 'metal', BLA);
  };
  reja(1.58, 3.7, 13);
  reja(8.68, 10.57, 12);

  // Advertising panels between the 2nd floor windows
  caja(4.74, 5.88, 3.4, 5.35, -0.1, 0, 'liso', 0x85878a);
  aviso('frente', 4.8, 5.84, 4.45, 5.1, -0.12, 'Signal', {fondo: 0x85878a, tinta: 0x222326});
  caja(4.92, 5.72, 3.75, 3.95, -0.14, -0.1, 'liso', 0xc9cac8);
  caja(4.87, 5.77, 3.6, 3.74, -0.14, -0.1, 'liso', 0x4b4d50);
  caja(5.95, 7.98, 3.4, 5.42, -0.2, 0, 'liso', 0xa5a5a2);
  aviso('frente', 6.75, 7.9, 4.85, 5.3, -0.22, 'TU ZONA DE BELLEZA', {fondo: 0x3a3b3d, tinta: 0xf0f0ee});
  for (let i = 0; i < 2; i++)
    caja(6.1 + i * 0.28, 6.32 + i * 0.28, 4.7, 5.1, -0.23, -0.2, 'liso', 0x55575a);
  for (let i = 0; i < 4; i++)
    caja(6.2 + i * 0.42, 6.45 + i * 0.42, 3.85, 4.1, -0.23, -0.2, 'liso', 0x606264);

  // ---------- Ground floor ----------
  caja(0, W, 2.6, 3.3, 0, 1.5, 'concreto', COND);
  caja(0, 11, 3.28, 3.4, -0.4, 0, 'concreto', CON);
  caja(0, 0.4, 0, 2.6, 0, 1.5, 'ladrillo', BR2);
  caja(4.65, 5.0, 0, 2.6, 0, 1.5, 'liso', 0x3b3a39);
  caja(8.05, 8.4, 0, 2.6, 0, 1.5, 'liso', 0x5c4034);
  caja(11.35, W, 0, 2.6, 0, 1.5, 'ladrillo', BR2);
  caja(11.05, W, 2.6, 3.3, -0.06, 0, 'ladrillo', 0x92918c);

  // Hardware store
  ventana('frente', 0.4, 4.65, 0.05, 2.6, 1.5, {vidrio: 0x30383c, marco: OSC, nx: 4});
  caja(1.9, 4.6, 0, 0.95, 0.45, 1.0, 'liso', 0xc9a23a);
  caja(1.95, 4.55, 0.95, 2.3, 0.75, 1.0, 'liso', 0x4b565d);
  const tonos = [0x3b78a8, 0xd8d6cc, 0xc9553c, 0xe0b93c, 0x8fb4c4, 0xeeeeea, 0x4d7f5a];
  rejilla(2.0, 4.5, 1.0, 2.25, 9, 4, (a, b, y0, y1, i, j) => {
    caja(a, b, y0, y1 - 0.06, 0.66, 0.75, 'liso', tonos[(i * 3 + j * 2) % 7]);
  }, {margenX: 0.03, margenY: 0.03});
  rejilla(2.0, 4.5, 0.1, 0.85, 6, 2, (a, b, y0, y1, i, j) => {
    pano('frente', a, b, y0, y1, 0.43, 'liso', tonos[(i * 2 + j * 3 + 1) % 7]);
  }, {margenX: 0.04, margenY: 0.04});
  caja(1.8, 1.88, 0, 2.6, 0.1, 0.18, 'metal', 0xd2a52c);

  // Copy shop
  ventana('frente', 5, 8.05, 0.05, 2.6, 1.5, {vidrio: 0x2a3034, marco: OSC, nx: 3});
  caja(5.15, 6.0, 0, 1.15, 0.6, 1.3, 'liso', 0x3d4044);
  caja(6.15, 6.8, 0, 0.95, 0.5, 1.2, 'liso', 0x8a8c8c);
  caja(6.15, 6.8, 0.95, 1.1, 0.5, 1.2, 'liso', 0x2b2d30);
  caja(7.75, 7.95, 0, 2.6, 0.2, 1.4, 'vidrio', 0x718080);

  // Dark folding garage gate
  caja(8.4, 11.35, 0, 2.6, 0.3, 1.5, 'metal', NEG);
  for (let i = 0; i <= 20; i++) {
    const x = 8.43 + i * 0.143;
    caja(x, x + 0.03, 0.04, 2.5, 0.26, 0.3, 'metal', 0x303134);
  }
  caja(9.85, 9.9, 0, 2.55, 0.24, 0.3, 'metal', 0x3c3d40);
  aviso('frente', 9.75, 10.2, 2.3, 2.52, 0.23, '76-64', {fondo: 0xe6e6e2, tinta: 0x202020});
  caja(9.75, 10.2, 2.3, 2.52, 0.24, 0.3, 'liso', BLA);

  // Shop signs
  caja(0.3, 4.6, 2.6, 3.28, -0.28, 0, 'liso', 0x3a3427);
  aviso('frente', 0.3, 3.35, 2.87, 3.28, -0.3, 'FERRETERIA ELECTRICOS', {fondo: 0xd9a52b, tinta: 0x2a2420});
  aviso('frente', 3.35, 4.6, 2.87, 3.28, -0.3, 'LA 15', {fondo: 0xe3b233, tinta: 0x25418d});
  aviso('frente', 0.3, 4.6, 2.6, 2.87, -0.3, 'Servicio a Domicilio 321 491 8762', {fondo: 0x20306a, tinta: 0xf2d64a});
  caja(4.65, 8.05, 2.75, 3.28, -0.28, 0, 'liso', NEG);
  aviso('frente', 4.65, 7.1, 2.75, 3.28, -0.3, 'INTER RAPIDISIMO', {fondo: 0x18191c, tinta: 0xf2f2f2});
  aviso('frente', 7.1, 8.05, 2.75, 3.28, -0.3, 'RECARGA', {fondo: 0x2857a0, tinta: 0xffffff});
  caja(5, 8.05, 2.32, 2.75, -0.08, 0.1, 'liso', NEG);
  aviso('frente', 5.05, 7.4, 2.34, 2.73, -0.1, 'TECNOCOM', {fondo: 0x17191b, tinta: 0xe8ece9});
  caja(8.1, 11.05, 2.55, 3.32, -0.38, 0, 'liso', 0xc9ccca);
  aviso('frente', 8.1, 11.05, 2.97, 3.32, -0.4, 'SASTRERIA', {fondo: 0xdfe2df, tinta: 0x34383a});
  aviso('frente', 8.1, 11.05, 2.55, 2.97, -0.4, 'ofic. 202  Hecho a Mano  317 749 3979', {fondo: 0xdfe2df, tinta: 0x34383a});

  // ---------- Cantilevered concrete cornice and brick parapet ----------
  caja(0, W, 10.5, 10.8, -0.72, 0, 'concreto', COND);
  caja(0, W, 10.8, 11.4, -1.15, 0.2, 'concreto', CON);
  caja(0, W, 11.36, 11.43, -1.2, -0.8, 'concreto', 0x8a847b);
  caja(0, W, 11.4, 12.3, -1.05, -0.85, 'ladrillo', BRT);
  caja(0, 0.18, 11.3, 12.3, -0.85, 11.1, 'ladrillo', BRT);
  caja(11.68, W, 11.3, 12.3, -0.85, 0.9, 'ladrillo', BRT);
  caja(11.5, 11.7, 11.3, 12.3, 0.9, 11.1, 'ladrillo', BRT);
  caja(0, W, 12.3, 12.36, -1.08, -0.82, 'concreto', 0x8a7468);

  // ---------- Set-back penthouse ----------
  caja(1.2, 11.5, 11.3, 15.4, 2.8, 8.6, 'ladrillo', BRT);
  caja(1.2, 11.5, 11.3, 14.2, 8.6, 11.1, 'ladrillo', BRT);
  caja(1.15, 11.55, 15.4, 15.5, 2.75, 8.65, 'concreto', 0x7d726a);
  caja(1.15, 11.55, 14.2, 14.3, 8.65, 11.1, 'concreto', 0x7d726a);
  caja(6.0, 6.25, 15.5, 16.0, 4, 4.25, 'metal', 0x3b3b3b);
  caja(5.93, 6.32, 15.98, 16.1, 3.93, 4.32, 'metal', 0x3b3b3b);
  ventana('frente', 2.8, 11.2, 11.5, 13.7, 2.8, {vidrio: VID, marco: OSC, nx: 7});
  ventana('der', 4.2, 5.8, 12.7, 14, 11.5, {vidrio: VID, marco: OSC, nx: 2});
  ventana('fondo', 2.2, 5, 12, 13.6, 11.1, {vidrio: VID, marco: OSC, nx: 3});

  // Sloping glazed terrace roof
  const x0 = 2.5, x1 = 11.6, z0 = -0.95, z1 = 2.8, y0 = 12.65, y1 = 14.3, MET = 0x3d3b39;
  const yz = z => y0 + (y1 - y0) * (z - z0) / (z1 - z0);
  cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'vidrio', 0xa3afb0);
  for (let i = 0; i <= 10; i++) {
    const x = x0 + (x1 - x0 - 0.07) * i / 10;
    cuad([x, y0 + 0.04, z0], [x + 0.07, y0 + 0.04, z0], [x + 0.07, y1 + 0.04, z1], [x, y1 + 0.04, z1], 'metal', MET);
    caja(x, x + 0.07, 12.3, y0, z0, z0 + 0.07, 'metal', MET);
  }
  for (let k = 0; k <= 3; k++) {
    const z = z0 + (z1 - z0 - 0.07) * k / 3, y = yz(z);
    caja(x0, x1, y - 0.05, y + 0.05, z, z + 0.07, 'metal', MET);
  }
  for (const x of [x0, x1]) {
    cuad([x, 12.2, z0], [x, 12.2, z1], [x, y1, z1], [x, y0, z0], 'vidrio', 0x71807e);
    for (let k = 0; k <= 5; k++) {
      const z = z0 + (z1 - z0 - 0.06) * k / 5;
      caja(x - 0.04, x + 0.04, 11.3, yz(z), z, z + 0.06, 'metal', MET);
    }
  }

  // ---------- Light well, back facade and rear roof ----------
  for (let f = 0; f < 3; f++) {
    const y = 4.3 + f * 2.45;
    ventana('fondo', 8.4, 11, y, y + 1.2, 11.1, {vidrio: VID, marco: BLA, nx: 3});
    ventana('der', 12.2, 15.4, y, y + 1.2, 7.8, {vidrio: VID, marco: BLA, nx: 3});
    ventana('frente', 8.4, 10.8, y, y + 1.2, 16.6, {vidrio: VID, marco: BLA, nx: 3});
    ventana('fondo', 0.9, 4.8, y, y + 1.3, 30, {vidrio: VID, marco: BLA, nx: 4});
    ventana('fondo', 6.2, 10.3, y, y + 1.3, 30, {vidrio: VID, marco: BLA, nx: 4});
    caja(0, 11.25, y - 0.35, y - 0.2, 30, 30.06, 'concreto', CON);
  }
  ventana('fondo', 1, 4.4, 1, 2.4, 34.1, {vidrio: VID, marco: OSC, nx: 3});
  pano('fondo', 7, 8, 0, 2.2, 34.12, 'metal', 0x4a4b4c);
  caja(0, 11.25, 11.3, 11.9, 29.82, 30, 'ladrillo', BR);
  caja(0, 0.18, 11.3, 11.9, 11.1, 29.82, 'ladrillo', BR);
  caja(11.07, 11.25, 11.3, 11.9, 16.6, 29.82, 'ladrillo', BR);
  caja(7.62, 7.8, 11.3, 11.9, 11.1, 16.6, 'ladrillo', BR);
  caja(7.8, 11.07, 11.3, 11.9, 16.6, 16.78, 'ladrillo', BR);
  caja(3, 5.4, 11.3, 13.3, 19, 22, 'ladrillo', BRT);
  techo(2.95, 5.45, 18.95, 22.05, 13.32, 'concreto', CON);
}
