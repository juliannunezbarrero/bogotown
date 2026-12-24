export const medidas = { ancho: 12.0, fondo: 23.8, alto: 15.72 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VID = 0x6f958b, VID2 = 0x5d8078, RIEL = 0x4d5856, MONT = 0x8d9a97;
  const ROJO = 0xb0434b, PANEL = 0xbcc2c9, BLANCO = 0xd6d8d9, NEGRO = 0x24252a;
  const LAMA = 0xa4a8aa, LAMAF = 0x74787a, GRIS = 0x9a9b98;

  // bar stuck on a wall plane, projecting outwards by d
  const barra = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p + 0.02, y0, y1, a0, a1, mat, col);
    else caja(p - 0.02, p + d, y0, y1, a0, a1, mat, col);
  };
  const fuera = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;

  const pisos = [[3.7, 6.55], [7.3, 10.1], [10.8, 13.75]];
  const antep = [[6.55, 7.3], [10.1, 10.8]];

  // curtain wall: glass strips, strong horizontal rails, louvred spandrels
  const cortina = (cara, cortes, p) => {
    const a0 = cortes[0], a1 = cortes[cortes.length - 1];
    pisos.forEach(([y0, y1], f) => {
      pano(cara, a0, a1, y0, y1, fuera(cara, p, 0.02), 'vidrio', f === 0 ? VID2 : VID);
      for (let r = 0; r <= 4; r++) {
        const y = y0 + (y1 - y0) * r / 4;
        barra(cara, a0, a1, y - 0.025, y + 0.025, p, 0.1, 'metal', RIEL);
      }
      for (let i = 0; i < cortes.length; i++) {
        const c = Math.min(Math.max(cortes[i], a0 + 0.025), a1 - 0.025);
        barra(cara, c - 0.02, c + 0.02, y0, y1, p, 0.05, 'metal', MONT);
      }
    });
    antep.forEach(([y0, y1]) => {
      pano(cara, a0, a1, y0, y1, fuera(cara, p, 0.02), 'metal', LAMAF);
      for (let k = 0; k < 7; k++) {
        const y = y0 + 0.06 + k * (y1 - y0 - 0.08) / 7;
        barra(cara, a0, a1, y, y + 0.05, p, 0.08, 'metal', LAMA);
      }
      for (let i = 1; i < cortes.length - 1; i++)
        barra(cara, cortes[i] - 0.02, cortes[i] + 0.02, y0, y1, p, 0.09, 'metal', 0xc0c4c6);
    });
  };

  // ---------- upper volumes ----------
  caja(0.25, 7.6, 3.1, 14.2, 0.2, 13, 'liso', 0x6d7775);
  caja(7.6, 9.9, 3.1, 14.2, 0.9, 13, 'liso', 0x6d7775);
  caja(9.9, 11.95, 3.1, 14.2, 0.15, 13, 'concreto', GRIS);
  caja(0.12, 11.95, 0, 14.2, 13, 23.5, 'liso', BLANCO);

  // soffits over the recessed ground floor
  cuad([0.25, 3.09, 0.2], [7.6, 3.09, 0.2], [7.6, 3.09, 2.1], [0.25, 3.09, 2.1], 'liso', 0x3a3a3e);
  cuad([7.6, 3.09, 0.9], [9.9, 3.09, 0.9], [9.9, 3.09, 2.1], [7.6, 3.09, 2.1], 'liso', 0x3a3a3e);
  cuad([9.9, 3.09, 0.15], [11.95, 3.09, 0.15], [11.95, 3.09, 2.1], [9.9, 3.09, 2.1], 'liso', 0x3a3a3e);
  cuad([0.25, 3.09, 2.1], [0.5, 3.09, 2.1], [0.5, 3.09, 13], [0.25, 3.09, 13], 'liso', 0x3a3a3e);

  // ---------- curtain walls ----------
  cortina('frente', [0.25, 2.35, 4.0, 5.65, 7.25, 7.6], 0.2);
  cortina('frente', [7.6, 8.75, 9.82], 0.9);
  const cz = [];
  for (let i = 0; i <= 8; i++) cz.push(0.2 + i * 1.6);
  cortina('izq', cz, 0.25);
  cortina('der', [0.2, 0.9], 7.6);

  // red round column seen behind the front glass
  pisos.forEach(([y0, y1]) => pano('frente', 5.95, 6.5, y0 + 0.03, y1 - 0.03, 0.165, 'liso', 0x7d3440));
  // notices on the glass
  aviso('frente', 5.75, 7.2, 7.68, 7.98, 0.09, '310-2052222', {fondo: 0x2f8a5c, tinta: 0xe8fff0});
  aviso('frente', 6.35, 6.95, 4.65, 5.05, 0.09, 'ARRIENDO', {fondo: 0xe6d92c, tinta: 0x9c2020});

  // ---------- louvred tower on the right ----------
  pano('frente', 9.9, 11.95, 3.7, 13.75, 0.13, 'metal', 0x353d3b);
  pano('izq', 0.15, 0.9, 3.7, 13.75, 9.88, 'metal', 0x353d3b);
  for (let i = 0; i < 59; i++) {
    const y = 3.76 + i * 0.17;
    caja(9.8, 11.95, y, y + 0.07, 0.04, 0.9, 'metal', 0xa2aaa7);
  }
  caja(9.82, 9.9, 3.7, 13.75, 0.06, 0.16, 'metal', 0x6f7876);

  // ---------- red band ----------
  caja(0.12, 7.6, 3.1, 3.7, 0.08, 13, 'liso', ROJO);
  caja(7.6, 9.85, 3.1, 3.7, 0.72, 1.0, 'liso', ROJO);
  caja(9.8, 11.95, 3.1, 3.7, 0.02, 1.0, 'liso', ROJO);
  aviso('frente', 2.45, 4.85, 3.14, 3.66, 0.06, 'LAGO 80', {fondo: ROJO, tinta: 0x2b1719});
  aviso('frente', 8.2, 9.1, 3.24, 3.56, 0.70, '80 05', {fondo: ROJO, tinta: 0x2b1719});

  // ---------- parapets and roof ----------
  const COP = 0x4b4f55;
  // left volume
  caja(0.2, 7.6, 13.78, 14.86, 0.14, 0.4, 'metal', PANEL);
  caja(0.2, 0.45, 13.78, 14.86, 0.4, 13, 'metal', PANEL);
  caja(7.4, 7.6, 14.2, 14.86, 0.4, 13, 'metal', PANEL);
  caja(0.15, 7.64, 14.86, 14.95, 0.08, 0.44, 'metal', COP);
  caja(0.15, 0.49, 14.86, 14.95, 0.44, 13, 'metal', COP);
  caja(7.36, 7.64, 14.86, 14.95, 0.44, 13, 'metal', COP);
  // recessed centre, slightly lower
  caja(7.6, 9.9, 13.78, 14.55, 0.84, 1.1, 'metal', PANEL);
  caja(7.6, 9.9, 14.55, 14.63, 0.79, 1.14, 'metal', COP);
  // tower head
  caja(9.84, 11.95, 13.78, 14.86, 0.09, 2.6, 'metal', PANEL);
  caja(9.79, 11.97, 14.86, 14.95, 0.04, 2.65, 'metal', COP);
  // panel joints
  [2.35, 4.0, 5.65].forEach(x => pano('frente', x - 0.012, x + 0.012, 13.8, 14.86, 0.13, 'liso', 0x8d949c));
  for (let i = 1; i < 8; i++) pano('izq', cz[i] - 0.012, cz[i] + 0.012, 13.8, 14.86, 0.19, 'liso', 0x8d949c);
  // right party wall and rear volume parapets
  caja(11.75, 11.95, 14.2, 14.6, 2.6, 23.5, 'concreto', GRIS);
  caja(0.12, 0.32, 14.2, 14.86, 13, 23.5, 'liso', BLANCO);
  caja(0.32, 11.75, 14.2, 14.6, 23.3, 23.5, 'liso', BLANCO);
  caja(0.1, 0.36, 14.86, 14.95, 13, 23.5, 'metal', COP);
  // roof decks
  techo(0.45, 7.4, 0.4, 13, 14.22, 'concreto', 0x85868a);
  techo(7.6, 11.75, 1.1, 13, 14.22, 'concreto', 0x85868a);
  techo(0.32, 11.75, 13, 23.3, 14.22, 'concreto', 0x7d7e82);
  caja(8.4, 10.6, 14.2, 14.85, 15.5, 18, 'metal', 0xa9adb0);

  // roof floodlights
  caja(3.9, 3.96, 14.9, 15.62, 0.25, 0.31, 'metal', 0x55585c);
  caja(3.7, 4.16, 15.6, 15.72, 0.12, 0.42, 'metal', 0xb8bcc0);
  cuad([10.35, 14.9, 0.3], [10.42, 14.9, 0.3], [10.92, 15.62, 0.3], [10.85, 15.62, 0.3], 'metal', 0x55585c);
  caja(10.75, 11.35, 15.58, 15.7, 0.15, 0.45, 'metal', 0xb8bcc0);

  // ---------- ground floor ----------
  caja(0.2, 7.6, 0, 0.15, 0.25, 13, 'concreto', 0xb3b2ac);
  caja(7.6, 11.95, 0, 0.15, 0.6, 13, 'concreto', 0xb3b2ac);
  caja(0.45, 6.2, 0, 3.1, 2.0, 13, 'liso', NEGRO);
  caja(7.2, 11.95, 0, 3.1, 2.0, 13, 'liso', NEGRO);
  caja(6.2, 7.2, 0, 3.1, 5.0, 13, 'liso', 0x3b3b3e);

  // corner kiosk covered with advertising
  caja(0.45, 2.15, 0, 3.1, 0.5, 2.0, 'liso', NEGRO);
  aviso('frente', 0.5, 2.1, 2.66, 3.04, 0.47, 'SERVICIO TECNICO', {fondo: 0x25262b, tinta: 0xd8d8d8});
  aviso('frente', 0.5, 2.1, 2.1, 2.62, 0.47, 'Servicio Especializado', {fondo: 0xe3cf35, tinta: 0x7a2a20});
  aviso('frente', 0.5, 2.1, 1.5, 2.1, 0.47, 'XIAOMI INNOVACION', {fondo: 0xe4e7e8, tinta: 0x33363b});
  aviso('frente', 0.5, 2.1, 1.14, 1.5, 0.47, 'servientrega', {fondo: 0x3f9f47, tinta: 0xffffff});
  aviso('frente', 0.5, 2.1, 0.78, 1.14, 0.47, 'efecty', {fondo: 0xf0dc2e, tinta: 0x222222});
  aviso('frente', 0.5, 2.1, 0.17, 0.76, 0.47, 'Claro  Claro  Claro', {fondo: 0xc93a30, tinta: 0xffffff});

  // dark fascia below the red band
  caja(2.15, 9.4, 2.65, 3.1, 0.98, 2.02, 'liso', 0x1f2024);
  aviso('frente', 3.6, 5.3, 2.7, 3.02, 0.96, 'JUAN CASTANO', {fondo: 0x23242a, tinta: 0xc9b98c});

  // door and shop left of the column
  ventana('frente', 2.25, 3.4, 0.15, 2.62, 2.0, {vidrio: 0x3a4a4c, marco: 0x55595c, nx: 2, ny: 1});
  caja(3.45, 3.58, 0.15, 2.65, 1.0, 2.0, 'metal', 0x4d5a55);
  pano('frente', 3.6, 5.45, 0.15, 2.65, 1.97, 'liso', 0xb59a74);
  for (let s = 0; s < 4; s++) {
    caja(3.6, 5.45, 1.25 + s * 0.35, 1.29 + s * 0.35, 1.75, 2.0, 'liso', 0xe6dcc6);
    for (let k = 0; k < 7; k++)
      caja(3.66 + k * 0.25, 3.84 + k * 0.25, 1.29 + s * 0.35, 1.5 + s * 0.35, 1.82, 1.98, 'liso',
        [0xd9d5cb, 0x8b3d38, 0x4c6684, 0xc7a552][(k + s * 3) % 4]);
  }
  caja(3.6, 5.4, 0.15, 1.2, 1.0, 1.5, 'liso', 0xc9ced2);
  ventana('frente', 3.62, 5.38, 0.52, 1.18, 1.0, {vidrio: 0xa9c0c4, marco: 0xd5d9dc, grosor: 0.04, saliente: 0.03, nx: 3, ny: 2});
  aviso('frente', 3.62, 5.38, 0.18, 0.5, 0.97, 'JUAN CASTANO  $30.000.000', {fondo: 0x27467f, tinta: 0xffffff});

  // round dark column
  const cx = 5.85, cc = 0.85, R = 0.34, N = 10;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const xa = cx + R * Math.cos(a), za = cc + R * Math.sin(a);
    const xb = cx + R * Math.cos(b), zb = cc + R * Math.sin(b);
    cuad([xa, 0.1, za], [xb, 0.1, zb], [xb, 3.12, zb], [xa, 3.12, za], 'liso', 0x20232e);
  }

  // stairs up to the offices
  for (let i = 0; i < 12; i++)
    caja(6.25, 7.15, 0.1, 0.33 + i * 0.18, 1.5 + i * 0.29, 1.79 + i * 0.29 + (i === 11 ? 0.05 : 0), 'concreto', 0xb9b5ab);
  caja(7.14, 7.2, 0.15, 2.65, 1.4, 2.02, 'metal', 0x3c3f44);

  // corridor and centre-right shop
  pano('frente', 7.25, 8.05, 0.15, 2.65, 1.97, 'liso', 0x141518);
  caja(8.1, 9.4, 0.1, 2.65, 1.6, 2.02, 'liso', 0x2c2e34);
  ventana('frente', 8.15, 9.35, 0.3, 2.55, 1.6, {vidrio: 0x8a9ca3, marco: 0xaab0b3, grosor: 0.05, nx: 3, ny: 5});

  // right-hand shop under the tower
  caja(9.4, 11.95, 0, 3.1, 0.55, 2.02, 'liso', 0x1d1e23);
  ventana('frente', 9.55, 11.7, 0.95, 2.45, 0.55, {vidrio: 0x4e6670, marco: 0x2d3036, nx: 3, ny: 3});
  aviso('frente', 9.55, 11.7, 2.55, 3.0, 0.52, 'AY MILTEC', {fondo: 0x1b1c22, tinta: 0x9fb4c4});
  aviso('frente', 10.0, 11.6, 0.5, 0.88, 0.52, 'AYVITEC', {fondo: 0x14151a, tinta: 0xf2f2f2});
  ventana('izq', 0.7, 1.5, 0.5, 2.5, 9.4, {vidrio: 0x4e6670, marco: 0x2d3036, ny: 3});

  // ---------- left side, ground floor ----------
  aviso('izq', 0.55, 2.7, 2.1, 2.62, 0.42, 'Servicio Especializado', {fondo: 0xe3cf35, tinta: 0x7a2a20});
  aviso('izq', 0.55, 2.7, 1.45, 2.1, 0.42, 'XIAOMI', {fondo: 0xe4e7e8, tinta: 0x33363b});
  aviso('izq', 0.55, 2.7, 0.8, 1.45, 0.42, 'servientrega', {fondo: 0x3f9f47, tinta: 0xffffff});
  aviso('izq', 0.55, 6.3, 0.17, 0.78, 0.42, 'Claro   Claro   Claro   Claro', {fondo: 0xc93a30, tinta: 0xffffff});
  aviso('izq', 2.85, 4.2, 0.85, 2.55, 0.42, 'efecty', {fondo: 0xf0dc2e, tinta: 0x222222});
  ventana('izq', 4.35, 6.3, 1.65, 2.6, 0.45, {vidrio: 0x5d7478, marco: 0xb9bdbf, nx: 3});
  aviso('izq', 4.35, 6.3, 0.85, 1.6, 0.42, 'Servicio Tecnico', {fondo: 0x17181b, tinta: 0xffffff});
  ventana('izq', 6.6, 8.5, 0.15, 2.6, 0.45, {vidrio: 0x4c6064, marco: 0x74797c, nx: 2, ny: 2});
  ventana('izq', 8.8, 10.7, 0.15, 2.6, 0.45, {vidrio: 0x4c6064, marco: 0x74797c, nx: 2, ny: 2});
  ventana('izq', 11.0, 12.8, 0.15, 2.6, 0.45, {vidrio: 0x4c6064, marco: 0x74797c, nx: 2, ny: 2});
  aviso('izq', 6.6, 12.8, 2.68, 3.04, 0.42, 'TECNOLOGIA  -  CELULARES  -  ACCESORIOS', {fondo: 0x25262b, tinta: 0xd0d4d8});

  // ---------- left side, white rear volume ----------
  const filas = [[4.1, 6.5], [7.6, 10.0], [11.1, 13.4]];
  filas.forEach(([y0, y1]) => {
    ventana('izq', 14.0, 18.6, y0, y1, 0.12, {vidrio: VID, marco: 0x6c7674, grosor: 0.05, saliente: 0.05, nx: 4, ny: 4});
    ventana('izq', 20.9, 22.7, y0 + 0.9, y1 - 0.3, 0.12, {vidrio: VID2, marco: 0x6c7674, saliente: 0.05, nx: 2});
  });
  caja(0.07, 0.14, 3.4, 13.8, 18.95, 20.1, 'liso', 0xa63f48);
  [[13.4, 16.0], [16.4, 19.0], [19.4, 22.6]].forEach(([a, b]) =>
    ventana('izq', a, b, 0.15, 2.65, 0.12, {vidrio: 0x4c6064, marco: 0x74797c, saliente: 0.05, nx: 3, ny: 2}));
  pano('izq', 13.05, 23.45, 2.8, 3.3, 0.09, 'liso', ROJO);

  // ---------- back ----------
  filas.forEach(([y0, y1]) => {
    rejilla(0.7, 11.4, y0 + 0.5, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 23.5, {vidrio: VID2, marco: 0x6c7674, saliente: 0.05, nx: 3, ny: 2});
    }, {margenX: 0.35, margenY: 0.05});
  });
  pano('fondo', 1.2, 2.4, 0, 2.3, 23.52, 'metal', 0x5b6064);
  ventana('fondo', 4.0, 7.0, 1.2, 2.5, 23.5, {vidrio: VID2, marco: 0x6c7674, saliente: 0.05, nx: 3});

  // ---------- right party wall: slab lines ----------
  [3.4, 6.9, 10.45, 13.9].forEach(y =>
    pano('der', 0.2, 23.45, y - 0.12, y + 0.12, 11.965, 'concreto', 0x868783));
}
