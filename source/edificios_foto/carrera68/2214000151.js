export const medidas = { ancho: 134.5, fondo: 112.5, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa5644a, BR2 = 0x8c503c, AM = 0xe9bd3c, GR = 0x8d9092, GO = 0x55595c, BL = 0xd5d9da;
  const RO = 0xa3283c, LI = 0xb4bd2e, VI = 0x59676f, OS = 0x2b3136, AZ = 0x1f479c, TE = 0x85868a;

  // ---------- main volumes ----------
  caja(26, 132.5, 0, 16, 7.5, 42.9, 'ladrillo', BR);
  caja(9, 26, 0, 13, 22, 42.9, 'ladrillo', BR);
  caja(7.5, 128.9, 0, 14, 42.9, 71.9, 'ladrillo', BR);
  function prisma(a, b, c, d, h, col){
    const q = [a, b, c, d];
    for (let i = 0; i < 4; i++){
      const s = q[i], t = q[(i + 1) % 4];
      if (s[0] === t[0] && s[1] === t[1]) continue;
      cuad([s[0], 0, s[1]], [t[0], 0, t[1]], [t[0], h, t[1]], [s[0], h, s[1]], 'ladrillo', col);
    }
    cuad([a[0], h, a[1]], [b[0], h, b[1]], [c[0], h, c[1]], [d[0], h, d[1]], 'concreto', TE);
  }
  prisma([7.5, 71.9], [21, 86.9], [128.8, 86.9], [128.8, 71.9], 14, BR);
  prisma([21.2, 86.9], [32.9, 99.9], [98.3, 99.9], [110.6, 86.9], 11, BR);
  prisma([32.9, 99.9], [44.1, 112.1], [56, 99.9], [56, 99.9], 11, BR);
  prisma([57, 99.9], [86.8, 111], [98.3, 99.9], [98.3, 99.9], 11, BR);

  // ---------- roofs and parapets ----------
  techo(26.3, 132.2, 7.8, 42.6, 16.03, 'concreto', TE);
  techo(9.3, 25.7, 22.3, 42.6, 13.03, 'concreto', TE);
  techo(7.8, 128.6, 43.2, 71.8, 14.03, 'concreto', TE);
  caja(26, 132.5, 16, 16.6, 7.5, 7.8, 'ladrillo', BR);
  caja(26, 132.5, 16.6, 16.72, 7.45, 7.85, 'concreto', BL);
  caja(26, 26.3, 16, 16.6, 7.8, 42.9, 'ladrillo', BR);
  caja(132.2, 132.5, 16, 16.6, 7.8, 42.9, 'ladrillo', BR);
  caja(26.3, 132.2, 16, 16.6, 42.6, 42.9, 'ladrillo', BR);
  caja(7.5, 7.8, 14, 14.6, 42.9, 71.9, 'ladrillo', BR);
  caja(128.6, 128.9, 14, 14.6, 42.9, 71.9, 'ladrillo', BR);
  // skylight over the inner mall
  caja(34, 104, 14, 14.8, 53, 63, 'concreto', BL);
  inclinado(34, 104, 14.8, 53, 17, 58, 'vidrio', 0x8fa5ad);
  inclinado(34, 104, 17, 58, 14.8, 63, 'vidrio', 0x8fa5ad);
  cuad([34, 14.8, 53], [34, 14.8, 63], [34, 17, 58], [34, 17, 58], 'metal', BL);
  cuad([104, 14.8, 53], [104, 14.8, 63], [104, 17, 58], [104, 17, 58], 'metal', BL);
  for (let i = 0; i < 6; i++){
    const x = 40 + i * 15;
    caja(x, x + 4, 16, 17.6, 24, 27.5, 'metal', 0xa9adae);
    caja(x + 5, x + 7, 16, 17.1, 25, 27, 'metal', 0x8e9395);
  }
  caja(112, 120, 14, 17, 48, 55, 'ladrillo', BR2);

  // ---------- low left wing, brick towers and canopy ----------
  caja(0.4, 9, 0, 6, 14, 39.8, 'ladrillo', BR);
  techo(0.6, 8.9, 14.2, 39.6, 6.03, 'concreto', TE);
  caja(1.2, 5, 6, 12.6, 20, 27, 'ladrillo', BR);
  caja(5, 9, 6, 14.4, 22, 32, 'ladrillo', BR2);
  ventana('frente', 2, 4, 9.8, 11.8, 20, {vidrio: VI, marco: GR, nx: 2, ny: 2});
  caja(0.6, 9, 6, 6.35, 8.2, 14.3, 'metal', 0x767d82);
  caja(0.6, 9, 6.35, 6.5, 8.15, 8.4, 'metal', BL);
  for (const x of [1.2, 4.8, 8.4]) caja(x, x + 0.25, 0, 6, 8.8, 9.05, 'metal', GR);
  ventana('frente', 1.2, 4.6, 0.1, 3.4, 14, {vidrio: OS, marco: GR, nx: 3, ny: 2});
  ventana('frente', 5.1, 8.5, 0.1, 3.4, 14, {vidrio: OS, marco: GR, nx: 3, ny: 2});
  pano('frente', 0.8, 8.8, 3.7, 4.6, 13.96, 'liso', GO);

  // ---------- glazed entrance tower ----------
  const T0 = 9, T1 = 26, TZ = 6.3, TH = 18;
  caja(T0, T1, 0, TH, TZ, 22, 'vidrio', 0x8b9a9f);
  caja(T0, T1, TH, TH + 0.35, TZ, 22, 'metal', BL);
  techo(T0 + 0.3, T1 - 0.3, TZ + 0.3, 21.7, TH + 0.38, 'concreto', TE);
  const cw = (T1 - T0) / 8;
  // [column, row, columns, rows, colour]
  const paneles = [
    [0, 11, 3, 1, RO], [2, 8, 2, 1.6, RO], [6, 8, 2, 1, LI], [5, 11, 3, 1, LI],
    [1, 4, 2, 2, LI], [0, 3, 1, 1, RO], [6, 3, 2, 1, RO], [4, 5, 1, 2, LI],
    [3, 4, 4, 3, 0x857d78], [4, 9, 2, 2, 0x9c9a94], [0, 9, 2, 2, 0xb4c3c6],
    [3, 7, 5, 1, 0x77706c], [1, 6, 2, 2, 0xa8b9bd]
  ];
  for (const p of paneles){
    const claro = p[4] === RO || p[4] === LI;
    pano('frente', T0 + p[0] * cw, T0 + (p[0] + p[2]) * cw, p[1] * 1.5, (p[1] + p[3]) * 1.5,
      TZ - (claro ? 0.05 : 0.03), claro ? 'liso' : 'vidrio', p[4]);
  }
  for (let j = 2; j <= 12; j++){
    const y = j * 1.5;
    caja(T0, T1, y - 0.06, y + 0.06, TZ - 0.15, TZ, 'metal', BL);
    caja(T0 - 0.13, T0, y - 0.06, y + 0.06, TZ, 22, 'metal', BL);
    if (j > 6) caja(T1, T1 + 0.13, y - 0.06, y + 0.06, TZ, 7.5, 'metal', BL);
  }
  for (let i = 0; i <= 8; i++){
    const x = T0 + i * cw, w = i % 4 === 0 ? 0.16 : 0.06;
    caja(Math.max(T0, x - w), Math.min(T1, x + w), i > 2 && i < 8 && i !== 4 ? 4.5 : 0, TH, TZ - 0.18, TZ, 'metal', BL);
  }
  for (let i = 0; i <= 6; i++){
    const z = TZ + 0.1 + i * 2.55;
    caja(T0 - 0.15, T0, 0, TH, z, z + 0.14, 'metal', BL);
  }
  pano('izq', 8.9, 14, 16.5, 18, T0 - 0.04, 'liso', RO);
  pano('izq', 6.4, 9, 6, 9, T0 - 0.04, 'liso', LI);
  pano('izq', 6.4, 9, 3, 4.5, T0 - 0.04, 'liso', RO);
  // ground floor of the tower: brick wall, portal, steps
  caja(15.4, 25.8, 0, 4.4, TZ - 0.1, TZ, 'ladrillo', BR2);
  pano('frente', 20, 22.6, 0.75, 3.8, TZ - 0.13, 'vidrio', 0x15181b);
  caja(19.7, 20, 0.7, 4.1, TZ - 0.4, TZ, 'liso', 0xd8d4cb);
  caja(22.6, 22.9, 0.7, 4.1, TZ - 0.4, TZ, 'liso', 0xd8d4cb);
  caja(19.7, 22.9, 3.8, 4.2, TZ - 0.4, TZ, 'liso', 0xd8d4cb);
  ventana('frente', 23.3, 25.5, 0.8, 3.9, TZ - 0.1, {vidrio: VI, marco: BL, nx: 2, ny: 2});
  aviso('frente', 15.8, 19.2, 2.2, 3.9, TZ - 0.14, 'mimo', {fondo: 0x7b2d73, tinta: 0xffffff});
  for (let i = 0; i < 4; i++) caja(14, 25.6, i * 0.18, (i + 1) * 0.18, 5.15 + i * 0.25, TZ, 'ladrillo', 0x9b4a38);

  // ---------- recessed grey and brick bay beside the tower ----------
  caja(26, 34, 0, 7.4, 7.3, 7.5, 'liso', GO);
  caja(26, 34, 7.4, 7.7, 7.15, 7.5, 'concreto', GR);
  ventana('frente', 27, 33, 1, 3.6, 7.3, {vidrio: OS, marco: BL, nx: 5, ny: 3});
  ventana('frente', 27, 33, 4.3, 6.8, 7.3, {vidrio: VI, marco: GR, nx: 4, ny: 2});
  pano('frente', 26.1, 26.9, 3.7, 6.9, 7.26, 'liso', RO);

  // ---------- projecting yellow volume with metal billboard ----------
  const F = 3.25;
  caja(34, 62, 0, 9.3, F, 7.5, 'liso', AM);
  pano('izq', F, 7.3, 0, 9.3, 33.96, 'liso', GR);
  ventana('izq', 4.2, 6.6, 1, 3.8, 33.96, {vidrio: VI, marco: BL, nx: 2, ny: 2});
  ventana('izq', 4.2, 6.6, 4.6, 7.2, 33.96, {vidrio: VI, marco: BL, nx: 2, ny: 2});
  caja(34, 62, 9.1, 9.5, F - 0.12, 7.5, 'concreto', 0xb9bcbc);
  techo(34.2, 61.8, 3.5, 7.5, 9.53, 'concreto', TE);
  for (let i = 0; i < 8; i++)
    ventana('frente', 34.1 + i * 3.475, 34.1 + (i + 1) * 3.475, 7.6, 9.05, F, {vidrio: 0x48535a, marco: GR, nx: 2});
  caja(37, 48, 3.3, 6.8, F - 0.15, F, 'metal', 0xaab2b7);
  for (let i = 1; i < 6; i++) caja(37 + i * 11 / 6 - 0.025, 37 + i * 11 / 6 + 0.025, 3.3, 6.8, F - 0.18, F - 0.15, 'metal', 0x868f95);
  caja(37, 48, 5.02, 5.07, F - 0.18, F - 0.15, 'metal', 0x868f95);
  caja(34, 62, 0, 0.45, F - 0.05, F, 'concreto', GR);
  pano('frente', 36.8, 56, 2.45, 2.52, F - 0.02, 'liso', 0xc79d2c);

  // ---------- shutter bay ----------
  const S = 5.5;
  caja(62, 94, 0, 9.3, S, 7.5, 'liso', AM);
  caja(62, 94, 9.1, 9.5, S - 0.12, 7.5, 'concreto', 0xb9bcbc);
  for (let i = 0; i < 9; i++)
    ventana('frente', 62.2 + i * 3.52, 62.2 + (i + 1) * 3.52, 7.6, 9.05, S, {vidrio: 0x48535a, marco: GR, nx: 2});
  caja(62.5, 74, 0, 5.3, S - 0.1, S, 'metal', 0x92979a);
  for (let i = 0; i < 17; i++) caja(62.5, 74, 0.2 + i * 0.3, 0.32 + i * 0.3, S - 0.17, S - 0.1, 'metal', 0x747a7e);
  caja(62, 62.5, 0, 7.5, S - 0.3, S, 'concreto', BL);
  caja(74, 74.4, 0, 5.6, S - 0.25, S, 'concreto', BL);

  // ---------- blue AKT shop ----------
  caja(75, 87, 0, 4.3, 3.3, S, 'metal', AZ);
  for (let i = 0; i < 17; i++) caja(75.1 + i * 0.4, 75.2 + i * 0.4, 0.1, 4.2, 3.24, 3.3, 'metal', 0x18397f);
  aviso('frente', 78.4, 81.3, 2.1, 3.3, 3.19, 'AKT', {fondo: AZ, tinta: 0xffffff});
  ventana('frente', 82.2, 86.4, 0.1, 3.2, 3.3, {vidrio: OS, marco: 0x20262c, nx: 4});
  pano('frente', 82.2, 86.4, 3.4, 4.1, 3.26, 'liso', 0x20262c);
  caja(74.6, 95, 5.4, 5.7, 3.15, S, 'metal', 0x5c6266);
  caja(74.6, 95, 5.7, 5.85, 3.12, 3.3, 'metal', BL);
  for (const x of [74.7, 87.6, 93.2]) caja(x, x + 0.2, 0, 5.4, 3.3, 3.5, 'metal', GR);
  ventana('frente', 88.4, 92.6, 0.1, 3.4, S, {vidrio: OS, marco: BL, nx: 4, ny: 2});
  pano('frente', 88.4, 92.6, 3.7, 4.7, S - 0.04, 'liso', GO);

  // ---------- right entrance: glazing with coloured panes ----------
  caja(94, 124, 0, 9.3, F, 7.5, 'liso', AM);
  pano('frente', 94, 108, 0, 9.1, F - 0.02, 'liso', 0xb5b9ba);
  caja(94, 124, 9.1, 9.7, F - 0.15, 7.5, 'concreto', BL);
  techo(94.2, 123.8, 3.5, 7.5, 9.73, 'concreto', TE);
  rejilla(94.4, 107.7, 1, 4.7, 4, 2, (a0, a1, y0, y1, i, j) => {
    const c = j === 1 && i < 3 ? 0x7e2437 : (i === 0 ? RO : 0x3b3f45);
    ventana('frente', a0, a1, y0, y1, F - 0.02, {vidrio: c, marco: 0xf0f2f2, grosor: 0.1});
  }, {margenX: 0, margenY: 0});
  rejilla(94.4, 107.7, 5.2, 9, 4, 3, (a0, a1, y0, y1, i, j) => {
    const c = j === 0 && i < 2 ? LI : (j === 1 && i === 2 ? 0x7e2437 : 0x77858b);
    ventana('frente', a0, a1, y0, y1, F - 0.02, {vidrio: c, marco: 0xf0f2f2, grosor: 0.1});
  }, {margenX: 0, margenY: 0});
  caja(107.8, 108.1, 0, 9.1, F - 0.12, F, 'concreto', BL);
  // yellow wall, upper strip and white billboard
  const tira = [0x5b6670, 0x8f9630, 0x747a35, 0x48535a, 0x48535a];
  for (let i = 0; i < 5; i++)
    ventana('frente', 108.2 + i * 3.14, 108.2 + (i + 1) * 3.14, 7.7, 9.05, F, {vidrio: tira[i], marco: GR, nx: 2});
  caja(113.5, 121.5, 2.6, 6.2, F - 0.12, F, 'liso', 0xe6e7e5);
  caja(108, 124, 0, 0.45, F - 0.05, F, 'concreto', GR);

  // ---------- brick right corner ----------
  caja(124, 132.4, 0, 9.3, F, 7.5, 'ladrillo', BR);
  caja(124, 132.4, 9.3, 9.6, F, 7.5, 'concreto', BL);
  ventana('frente', 125.2, 131.2, 5.6, 8, F, {vidrio: VI, marco: GR, nx: 4});
  ventana('frente', 125.2, 131.2, 0.8, 3.6, F, {vidrio: OS, marco: GR, nx: 4, ny: 2});

  // ---------- upper brick storey: strip windows and joints ----------
  caja(26, 132.5, 14.2, 14.3, 7.42, 7.5, 'concreto', 0xc9b9ab);
  caja(26, 132.5, 12.5, 12.6, 7.42, 7.5, 'concreto', 0xc9b9ab);
  for (let i = 0; i < 13; i++){
    const x = 36 + i * 7.3;
    ventana('frente', x, x + 4.4, 12.75, 14.05, 7.5, {vidrio: VI, marco: BL, nx: 4});
  }

  // ---------- side facades ----------
  for (let i = 0; i < 4; i++){
    const z = 10 + i * 8;
    ventana('der', z, z + 4.5, 12.6, 14, 132.5, {vidrio: VI, marco: BL, nx: 4});
    ventana('der', z, z + 4.5, 6, 7.6, 132.5, {vidrio: VI, marco: BL, nx: 4});
  }
  caja(132.5, 132.58, 9.2, 9.5, 7.5, 42.9, 'concreto', BL);
  for (let i = 0; i < 4; i++){
    const z = 45 + i * 6.7;
    ventana('izq', z, z + 4, 9.5, 11, 7.5, {vidrio: VI, marco: GR, nx: 3});
    ventana('der', z, z + 4, 9.5, 11, 128.9, {vidrio: VI, marco: GR, nx: 3});
  }
  for (let i = 0; i < 3; i++) ventana('izq', 16 + i * 8, 20 + i * 8, 2.4, 4, 0.4, {vidrio: VI, marco: GR, nx: 3});

  // ---------- back: service doors and high windows ----------
  for (let i = 0; i < 3; i++){
    const x = 112.5 + i * 5.3;
    pano('fondo', x, x + 4, 0, 4.2, 86.94, 'metal', 0x858b8f);
    ventana('fondo', x, x + 4, 9.5, 11, 86.9, {vidrio: VI, marco: GR, nx: 3});
  }
}
