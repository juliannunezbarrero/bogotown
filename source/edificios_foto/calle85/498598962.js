export const medidas = { ancho: 16.1, fondo: 22.2, alto: 16.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xc4b38e, W2 = 0xb5a37e, BAL = 0xcab994, CORN = 0x62584b, GREEN = 0x3f4c41;
  const DARK = 0x2b2d2c, FR = 0xdad9d0, GL = 0x59646b, SUBG = 0x14522f, WHITE = 0xe2e1dc, ROOF = 0x85827b;
  const R = 15.95, T = 12.8, G = 3.9;
  const F = [4.1, 6.95, 9.8];            // upper floor levels
  const win = {vidrio: GL, marco: FR};

  // ---------- MASSING ----------
  // ground floor, set back behind the upper storeys
  caja(0, 4.1, 0, G, 1.2, 11.4, 'liso', W2);
  caja(4.1, R, 0, G, 0.6, 11.4, 'liso', W2);
  // upper floors
  caja(0, 4.1, G, T, 0.9, 11.4, 'liso', W);
  caja(4.1, R, G, T, 0.6, 11.4, 'liso', W);
  caja(4.1, 7.4, G, 6.95, 0.1, 0.6, 'liso', W);
  caja(7.4, R, G, T, 0.1, 0.6, 'liso', W);
  // rear volumes around the side courtyard
  caja(6.5, R, 0, T, 11.4, 16.05, 'liso', W);
  caja(4.0, 14.5, 0, T, 16.05, 22.1, 'liso', W);
  caja(14.5, R, 0, T, 16.05, 18.95, 'liso', W);

  // ---------- ROOF ----------
  techo(0.1, 4.1, 1.0, 11.3, T + 0.02, 'concreto', ROOF);
  techo(4.1, R - 0.1, 0.2, 11.3, T + 0.02, 'concreto', ROOF);
  techo(6.6, R - 0.1, 11.3, 16.05, T + 0.02, 'concreto', ROOF);
  techo(4.1, 14.4, 16.05, 22.0, T + 0.02, 'concreto', ROOF);
  techo(14.4, R - 0.1, 16.05, 18.85, T + 0.02, 'concreto', ROOF);
  // front cornice, following the steps of the facade
  caja(0, 4.0, 12.7, 13.1, 0.55, 1.1, 'liso', CORN);
  caja(4.0, 7.5, 12.7, 13.1, -0.5, 0.8, 'liso', CORN);
  caja(7.5, 11.75, 12.7, 13.1, -0.2, 0.35, 'liso', CORN);
  caja(11.75, 16.05, 12.7, 13.1, -0.5, 0.35, 'liso', CORN);
  // side and rear parapets
  caja(R - 0.15, 16.05, 12.75, 13.1, 0.35, 18.95, 'liso', CORN);
  caja(0, 0.15, T, 13.1, 1.1, 11.4, 'liso', W2);
  caja(0.15, 6.5, T, 13.1, 11.25, 11.4, 'liso', W2);
  caja(6.5, 6.65, T, 13.1, 11.25, 16.05, 'liso', W2);
  caja(4.0, 6.65, T, 13.1, 16.05, 16.2, 'liso', W2);
  caja(4.0, 4.15, T, 13.1, 16.2, 22.1, 'liso', W2);
  caja(4.15, 14.5, T, 13.1, 21.95, 22.1, 'liso', W2);
  caja(14.35, 14.5, T, 13.1, 18.95, 21.95, 'liso', W2);
  caja(14.35, R, T, 13.1, 18.8, 18.95, 'liso', W2);
  // brick-red roof box, tank, antennas and dish
  caja(9.2, 12.2, T, 14.1, 3.6, 7.2, 'ladrillo', 0x9a4436);
  caja(9.1, 12.3, 14.1, 14.22, 3.5, 7.3, 'concreto', 0x7d4a40);
  caja(10.6, 11.7, 14.22, 14.75, 4.6, 5.8, 'liso', 0x34383a);
  caja(10.0, 10.05, 14.22, 16.0, 4.2, 4.25, 'metal', 0x8d8f90);
  caja(9.1, 11.2, 15.8, 15.84, 4.2, 4.24, 'metal', 0x8d8f90);
  for (let i = 0; i < 7; i++) {
    const x = 9.15 + i * 0.32;
    caja(x, x + 0.03, 15.8, 15.83, 3.85, 4.6, 'metal', 0x8d8f90);
  }
  caja(13.4, 13.46, T, 13.9, 4.0, 4.06, 'metal', 0x77797a);
  cuad([13.0, 13.6, 4.0], [13.8, 13.6, 4.0], [13.8, 14.3, 4.3], [13.0, 14.3, 4.3], 'metal', 0x5c6062);
  caja(13.38, 13.48, 13.8, 14.0, 4.0, 4.16, 'metal', 0x77797a);

  // ---------- FRONT: LEFT BAY (set back) ----------
  ventana('frente', 0.3, 2.65, 10.85, 12.45, 0.9, {...win, nx: 3});
  ventana('frente', 0.3, 2.65, 8.0, 9.6, 0.9, {...win, nx: 3});
  ventana('frente', 0.3, 2.65, 5.1, 6.7, 0.9, {...win, nx: 3});
  for (const y of [F[1], F[2]]) caja(0, 4.1, y - 0.12, y + 0.06, 0.82, 0.92, 'liso', W2);
  caja(0, 4.1, 3.75, 4.1, 0.75, 1.25, 'liso', W2);

  // ---------- FRONT: BALCONY BAY ----------
  for (const y of [F[1], F[2]]) {
    caja(4.0, 7.4, y - 0.15, y + 0.05, -0.55, 0.92, 'liso', W2);
    caja(4.0, 7.4, y + 0.05, y + 0.92, -0.55, -0.43, 'liso', BAL);
    caja(4.0, 4.12, y + 0.05, y + 0.92, -0.43, 0.92, 'liso', BAL);
    caja(7.28, 7.4, y + 0.05, y + 0.92, -0.43, 0.15, 'liso', BAL);
    caja(3.97, 7.43, y + 0.92, y + 0.98, -0.58, -0.4, 'liso', W2);
  }
  // top floor: glazed door + window
  ventana('frente', 4.45, 5.35, 9.9, 12.4, 0.6, {...win, ny: 2});
  ventana('frente', 5.55, 7.25, 10.75, 12.4, 0.6, {...win, nx: 2});
  // third floor: white door + window
  caja(4.45, 5.3, 7.0, 9.35, 0.54, 0.62, 'liso', 0xd7dde0);
  pano('frente', 4.6, 5.15, 8.3, 9.2, 0.53, 'vidrio', 0x9fb0b8);
  ventana('frente', 5.75, 7.25, 7.95, 9.55, 0.6, {...win, nx: 2});
  // second floor: small barred window
  ventana('frente', 4.4, 5.35, 5.0, 6.55, 0.1, {...win, nx: 2});
  for (let i = 0; i < 6; i++) {
    const x = 4.5 + i * 0.15;
    caja(x, x + 0.025, 5.0, 6.55, 0.01, 0.11, 'metal', 0xc9c9c2);
  }
  ventana('frente', 5.85, 7.1, 5.0, 6.55, 0.1, {...win, nx: 2});

  // ---------- FRONT: CENTRAL BAY ----------
  for (const y of [5.1, 7.95, 10.8]) {
    ventana('frente', 7.75, 10.65, y, y + 1.65, 0.1, {...win, nx: 4});
    caja(7.65, 10.75, y - 0.12, y - 0.02, 0.0, 0.12, 'liso', W2);
  }
  for (const y of [F[1], F[2]]) caja(7.4, 11.75, y - 0.1, y + 0.06, 0.02, 0.12, 'liso', W2);

  // ---------- FRONT: RIGHT PROJECTING BAY ----------
  caja(11.75, R, 4.9, T, -0.3, 0.1, 'liso', W);
  ventana('frente', 11.95, 15.88, 10.65, 12.6, -0.3, {...win, nx: 4});
  ventana('frente', 11.95, 15.88, 7.8, 9.65, -0.3, {...win, nx: 5});
  ventana('frente', 11.95, 15.88, 5.2, 6.75, -0.3, {...win, nx: 4});
  for (const y of [F[1], F[2]]) {
    caja(11.7, 16.0, y + 0.3, y + 0.72, -0.42, 0.1, 'liso', GREEN);
    caja(11.7, 16.0, y - 0.1, y + 0.02, -0.38, 0.1, 'liso', W2);
  }
  caja(11.7, 16.0, 4.88, 5.05, -0.4, 0.1, 'liso', GREEN);

  // ---------- GROUND FLOOR ----------
  // left shop with pink sign
  pano('frente', 0.1, 4.0, 0, 3.7, 1.18, 'liso', DARK);
  ventana('frente', 0.3, 2.3, 0.45, 2.85, 1.18, {vidrio: 0x46525a, marco: 0x9a9a96, nx: 2});
  ventana('frente', 2.5, 3.85, 0.05, 2.85, 1.18, {vidrio: 0x3b464c, marco: 0x9a9a96, nx: 2});
  caja(0.1, 4.0, 3.0, 3.75, 0.85, 1.2, 'liso', 0xc22a6a);
  aviso('frente', 0.3, 3.8, 3.05, 3.7, 0.84, 'MODA', {fondo: 0xcf2f74, tinta: 0xffffff});
  // apartment entrance and small shopfront
  pano('frente', 4.15, 7.5, 0, 3.8, 0.58, 'liso', 0x8f877a);
  ventana('frente', 4.35, 5.5, 0.03, 2.6, 0.58, {vidrio: 0x3b464c, marco: 0x4b4d4d, nx: 2, ny: 2});
  ventana('frente', 5.8, 7.4, 0.5, 2.6, 0.58, {vidrio: 0x46525a, marco: 0xb9b9b4, nx: 2});
  caja(4.2, 7.5, 2.85, 3.5, 0.4, 0.62, 'liso', 0x4a4d4c);
  // Subway shopfront
  pano('frente', 7.6, R, 0, 3.85, 0.58, 'liso', 0x1c2a22);
  rejilla(7.7, 15.85, 0.25, 2.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.58, {vidrio: 0x3d4a49, marco: 0x26352c, nx: 2});
  }, {margenX: 0.08, margenY: 0});
  caja(7.45, 7.65, 0, G, 0.1, 0.6, 'liso', W2);
  caja(15.7, R, 0, G, 0.1, 0.6, 'liso', W2);
  // green awning with valance
  inclinado(7.6, 15.9, 3.15, -1.2, 3.85, 0.1, 'liso', SUBG);
  caja(7.6, 15.9, 2.7, 3.15, -1.24, -1.16, 'liso', SUBG);
  for (const x of [7.6, 15.9])
    cuad([x, 2.7, -1.2], [x, 3.15, -1.2], [x, 3.85, 0.1], [x, 2.7, 0.1], 'liso', SUBG);
  aviso('frente', 11.4, 14.4, 2.72, 3.13, -1.26, 'SUBWAY', {fondo: SUBG, tinta: 0xf2f0e4});
  // large logo above the awning
  caja(11.2, 15.0, 3.9, 4.85, -0.1, 0.12, 'liso', W);
  aviso('frente', 11.2, 13.0, 3.92, 4.83, -0.12, 'SUB', {fondo: 0xb5a684, tinta: 0xffd000});
  aviso('frente', 13.0, 15.0, 3.92, 4.83, -0.12, 'WAY', {fondo: 0xb5a684, tinta: 0x0a7f38});
  // terrace enclosure with printed panels
  for (const x of [7.6, 9.66, 11.72, 13.78, 15.84])
    caja(x, x + 0.06, 0, 2.75, -1.22, -1.16, 'metal', 0x2e3a33);
  caja(7.6, 15.9, 0.05, 1.55, -1.2, -1.14, 'liso', 0x26302b);
  caja(15.84, 15.9, 0.05, 1.55, -1.14, 0.6, 'liso', 0x3a2c45);
  const ads = [['$10.900', 0x1d5a38, 0xffffff], ['COMBO', 0x6e3a22, 0xffd25a], ['6 SUBS', 0x1f6a40, 0xffffff], ['SUBWAY', 0x3a2c45, 0xffd000]];
  for (let i = 0; i < 4; i++) {
    const a = 7.7 + i * 2.06;
    aviso('frente', a, a + 1.92, 0.15, 1.5, -1.215, ads[i][0], {fondo: ads[i][1], tinta: ads[i][2]});
  }

  // ---------- RIGHT SIDE (side street) ----------
  const cols = [[4.6, 7.0], [10.2, 12.6], [14.6, 17.0]];
  for (const c of cols) {
    caja(R - 0.02, 16.0, 4.3, 12.7, c[0] - 0.1, c[1] + 0.1, 'liso', GREEN);
    for (const y of [5.1, 7.95, 10.8])
      ventana('der', c[0], c[1], y, y + 1.6, 16.0, {...win, nx: 3, saliente: 0.05});
  }
  for (const y of [4.1, F[1], F[2]])
    caja(R - 0.02, 15.99, y - 0.1, y + 0.06, 0.1, 18.95, 'liso', W2);
  // shop return, white walls, garage and door
  ventana('der', 0.8, 2.5, 0.4, 2.9, R, {vidrio: 0x3d4a49, marco: 0x26352c, nx: 2});
  ventana('der', 2.7, 4.6, 0.4, 2.9, R, {vidrio: 0x3d4a49, marco: 0x26352c, nx: 2});
  caja(R - 0.02, 16.02, 3.0, 3.7, 0.6, 4.8, 'liso', SUBG);
  aviso('der', 1.2, 4.2, 3.05, 3.65, 16.03, 'SUBWAY', {fondo: SUBG, tinta: 0xffd000});
  caja(R - 0.02, 16.0, 0, 3.3, 5.0, 18.9, 'liso', WHITE);
  caja(R, 16.04, 0, 2.5, 8.6, 9.6, 'metal', 0x6d7274);
  caja(R, 16.04, 0, 2.7, 12.2, 15.2, 'metal', 0xa9adab);
  for (let i = 1; i < 6; i++) caja(16.0, 16.06, i * 0.45, i * 0.45 + 0.03, 12.2, 15.2, 'metal', 0x7f8382);
  ventana('der', 16.2, 17.8, 1.3, 2.5, 16.0, {...win, nx: 2, saliente: 0.05});

  // ---------- BACK AND COURTYARD ----------
  for (const y of [1.2, 5.1, 7.95, 10.8]) {
    rejilla(4.4, 14.1, y, y + 1.45, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 22.1, {...win, nx: 3});
    }, {margenX: 0.55, margenY: 0});
    ventana('fondo', 1.5, 3.7, y, y + 1.4, 11.4, {...win, nx: 2});
    ventana('izq', 12.7, 14.7, y, y + 1.4, 6.5, {...win, nx: 2});
  }
  for (const y of [4.1, F[1], F[2]]) caja(4.0, 14.5, y - 0.1, y + 0.05, 22.08, 22.16, 'liso', W2);
}
