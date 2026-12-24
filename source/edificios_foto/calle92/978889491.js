export const medidas = { ancho: 37.0, fondo: 32.4, alto: 21.4 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa86c4c, BR2 = 0x8c543c, CON = 0xb9b5a6, WH = 0xd9d8d0, MK = 0xc6cac8;
  const DARK = 0x1d1a19, ROOF = 0x8d8b85;
  const GL = [0x8d9ca3, 0xb4bab8, 0x59666e, 0xa3adae, 0x76858d, 0xbcc0ba, 0x4a555c];
  const H = 1.5;                       // window height
  const S1 = 4.0, S2 = 6.8, S3 = 9.6, S4 = 12.4, S5 = 15.2, S6 = 18.0;
  let k = 0;
  const glass = () => GL[(k++ * 3) % GL.length];
  const win = (c, a0, a1, y0, y1, p, nx) =>
    ventana(c, a0, a1, y0, y1, p, {vidrio: glass(), marco: MK, grosor: 0.05, saliente: 0.05, nx: nx || 1, ny: 1});
  // wide - narrow - wide module, the rhythm of the whole building
  const row = (c, a0, a1, y, p, n) => {
    const m = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const b = a0 + i * m;
      win(c, b, b + m * 0.455, y, y + H, p);
      win(c, b + m * 0.455, b + m * 0.545, y, y + H, p);
      win(c, b + m * 0.545, b + m, y, y + H, p);
    }
  };
  // plain, cheaper row for hidden sides
  const plain = (c, a0, a1, y, p, n) => {
    const m = (a1 - a0) / n;
    for (let i = 0; i < n; i++) win(c, a0 + i * m, a0 + (i + 1) * m, y, y + H, p, 2);
  };
  // small high window beside the brick panel
  const small = (c, a0, a1, y, p) => {
    const b = a0 + (a1 - a0) * 0.8;
    win(c, a0, b, y + 0.98, y + H, p);
    win(c, b, a1, y + 0.98, y + H, p);
  };
  const soffit = (x0, x1, z0, z1, y) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', CON);

  // ---------- MASSING ----------
  // recessed base: core plus front skin with the two garage openings
  caja(1.4, 32.4, 0, 5.55, 2.1, 30.8, 'ladrillo', BR);
  caja(1.4, 15.6, 5.55, 8.35, 2.1, 30.8, 'ladrillo', BR);
  caja(1.4, 6.95, 0, 5.55, 1.6, 2.1, 'ladrillo', BR);
  caja(9.65, 23.75, 0, 5.55, 1.6, 2.1, 'ladrillo', BR);
  caja(26.55, 32.4, 0, 5.55, 1.6, 2.1, 'ladrillo', BR);
  caja(6.95, 9.65, 0, 2.85, 1.6, 2.1, 'ladrillo', BR);
  caja(6.95, 9.65, 5.35, 5.55, 1.6, 2.1, 'ladrillo', BR);
  caja(23.75, 26.55, 2.6, 5.55, 1.6, 2.1, 'ladrillo', BR);
  caja(1.4, 15.6, 5.55, 8.35, 1.6, 2.1, 'ladrillo', BR);
  // main projecting body
  caja(15.6, 32.8, 5.55, 8.35, 0.8, 31.3, 'ladrillo', BR);
  caja(0.7, 32.8, 8.35, 13.95, 0.8, 31.3, 'ladrillo', BR);
  caja(0.7, 15.6, 13.95, 16.75, 0.8, 31.3, 'ladrillo', BR);
  // projecting crown bands, one storey lower on the right
  caja(0, 15.9, 16.75, S6, 0, 32.1, 'ladrillo', BR);
  caja(15.2, 33.3, 13.95, S5, 0, 32.1, 'ladrillo', BR);
  // soffits
  soffit(15.6, 32.8, 0.8, 31.3, 5.54);
  soffit(0.7, 15.6, 0.8, 31.3, 8.34);
  soffit(0, 15.9, 0, 32.1, 16.74);
  soffit(15.2, 33.3, 0, 32.1, 13.94);
  soffit(6.95, 9.65, 1.6, 2.1, 5.34);
  soffit(23.75, 26.55, 1.6, 2.1, 2.59);
  // terrace floor
  techo(15.95, 33.2, 0.1, 32, S5 + 0.02, 'concreto', ROOF);

  // brick-on-edge sill courses on the front and the left side
  const sill = (x0, x1, y, z) => caja(x0, x1, y - 0.1, y - 0.01, z - 0.04, z + 0.05, 'ladrillo', BR2);
  sill(15.6, 32.8, S2, 0.8);
  sill(0.7, 32.8, S3, 0.8);
  sill(0.7, 32.8, S4, 0.8);
  sill(0.7, 15.2, S5, 0.8);
  sill(1.4, 15.6, S2, 1.6);
  sill(16.9, 32.4, S1, 1.6);
  for (const y of [S3, S4, S5]) caja(0.66, 0.75, y - 0.1, y - 0.01, 0.8, 31.3, 'ladrillo', BR2);

  // ---------- FRONT ----------
  // upper floors
  for (const y of [S3, S4]) {
    win('frente', 0.75, 1.35, y, y + H, 0.8);
    row('frente', 2.25, 5.5, y, 0.8, 1);
    small('frente', 5.5, 7.35, y, 0.8);
    row('frente', 7.35, 26.5, y, 0.8, 6);
    small('frente', 26.5, 28.2, y, 0.8);
    row('frente', 28.2, 32.75, y, 0.8, 1);
  }
  win('frente', 0.75, 1.35, S5, S5 + H, 0.8);
  row('frente', 2.25, 5.5, S5, 0.8, 1);
  small('frente', 5.5, 7.35, S5, 0.8);
  row('frente', 7.35, 15.1, S5, 0.8, 3);
  // right wing, projecting second level
  row('frente', 15.7, 26.5, S2, 0.8, 4);
  small('frente', 26.5, 28.2, S2, 0.8);
  row('frente', 28.2, 32.75, S2, 0.8, 1);
  // left recessed level
  pano('frente', 1.42, 1.8, S2, 8.33, 1.58, 'liso', WH);
  row('frente', 1.8, 4.75, S2, 1.6, 1);
  small('frente', 4.8, 5.7, S2, 1.6);
  win('frente', 6.45, 7.7, S2, S2 + H, 1.6);
  win('frente', 7.7, 7.95, S2, S2 + H, 1.6);
  win('frente', 7.95, 9.65, S2, S2 + H, 1.6);
  win('frente', 9.65, 10.4, S2, S2 + H, 1.6);
  pano('frente', 10.4, 10.75, S2, 8.33, 1.58, 'liso', WH);
  win('frente', 10.75, 11.05, S2, S2 + H, 1.6);
  win('frente', 11.05, 12.45, S2, S2 + H, 1.6);
  win('frente', 12.45, 13.5, S2, S2 + H, 1.6);
  win('frente', 13.5, 13.8, S2, S2 + H, 1.6);
  win('frente', 13.8, 15.2, S2, S2 + H, 1.6);
  // right recessed ground level
  row('frente', 17.1, 22.6, S1, 1.6, 2);
  small('frente', 22.75, 24.4, S1, 1.6);
  caja(22.8, 23.1, S1 + 1.0, S1 + 1.4, 1.35, 1.6, 'metal', WH);
  row('frente', 24.45, 27.5, S1, 1.6, 1);
  pano('frente', 27.5, 28.2, S1, 5.53, 1.58, 'liso', WH);
  row('frente', 28.2, 32.05, S1, 1.6, 1);
  pano('frente', 32.05, 32.4, S1, 5.53, 1.58, 'liso', WH);
  // diagonal security grille on the first ground window
  for (let i = 0; i < 9; i++) {
    const a = 17.2 + i * 0.58;
    cuad([a, S1 + 0.05, 1.52], [a + 0.025, S1 + 0.05, 1.52], [a + 0.625, S1 + 1.45, 1.52], [a + 0.6, S1 + 1.45, 1.52], 'metal', MK);
    cuad([a + 0.6, S1 + 0.05, 1.52], [a + 0.625, S1 + 0.05, 1.52], [a + 0.025, S1 + 1.45, 1.52], [a, S1 + 1.45, 1.52], 'metal', MK);
  }
  // basement ventilation strips
  for (const v of [[2.0, 5.0], [11.8, 14.7]]) {
    pano('frente', v[0], v[1], 5.2, 5.42, 1.58, 'metal', MK);
    for (let i = 0; i < 3; i++) {
      const w = (v[1] - v[0]) / 3;
      pano('frente', v[0] + i * w + 0.04, v[0] + (i + 1) * w - 0.04, 5.24, 5.38, 1.56, 'liso', DARK);
    }
  }
  // air conditioning unit on the wall
  caja(12.7, 13.4, 3.1, 3.8, 1.25, 1.6, 'metal', WH);
  pano('frente', 12.95, 13.32, 3.2, 3.7, 1.23, 'liso', 0x3a3c3c);

  // garages, recessed in the brick wall
  const garage = (x0, x1, y0, y1) => {
    pano('frente', x0, x1, y0, y1, 2.07, 'metal', DARK);
    const n = 14, w = (x1 - x0) / n;
    for (let i = 0; i < n; i++)
      pano('frente', x0 + i * w + 0.02, x0 + (i + 1) * w - 0.02, y0 + 0.05, y1 - 0.05, 2.05, 'metal', 0x2b2523);
    const c = (x0 + x1) / 2;
    pano('frente', c - 0.02, c + 0.3, y1 - 0.72, y1 - 0.48, 2.03, 'liso', 0xe0962a);
    caja(x0 - 0.06, x0, y0, y1, 1.56, 1.66, 'metal', MK);
    caja(x1, x1 + 0.06, y0, y1, 1.56, 1.66, 'metal', MK);
    caja(x0 - 0.06, x1 + 0.06, y1, y1 + 0.06, 1.56, 1.66, 'metal', MK);
    // twin floodlight
    caja(c - 0.16, c + 0.16, y1 + 0.52, y1 + 0.64, 1.38, 1.6, 'metal', WH);
  };
  garage(6.95, 9.65, 2.85, 5.35);
  garage(23.75, 26.55, 0, 2.6);
  aviso('frente', 8.5, 8.95, 5.85, 6.05, 1.57, 'GARAJE 1', {fondo: 0x111111, tinta: 0xffffff});
  aviso('frente', 25.35, 25.75, 3.1, 3.3, 1.57, 'EDIFICIO', {fondo: 0x111111, tinta: 0xffffff});

  // ---------- LEFT SIDE ----------
  for (const y of [S3, S4, S5]) row('izq', 0.85, 31.1, y, 0.7, 9);
  pano('izq', 1.65, 2.05, S2 - 0.3, 8.33, 1.38, 'liso', WH);
  const zs = [[2.05, 6.2], [6.6, 10.0], [10.4, 13.6], [19.6, 23.0], [23.4, 26.8], [27.2, 30.4]];
  for (const q of zs) {
    row('izq', q[0], q[1], S2, 1.4, 1);
    pano('izq', q[1], Math.min(q[1] + 0.4, 30.75), S2 - 0.3, 8.33, 1.38, 'liso', WH);
  }
  // pedestrian entrance with raised landing and steps
  caja(0.3, 1.4, 0, 5.4, 14.4, 19.2, 'ladrillo', BR2);
  techo(0.3, 1.4, 14.4, 19.2, 5.42, 'concreto', CON);
  pano('izq', 14.6, 19.0, 5.42, 8.3, 1.37, 'liso', 0x2a2523);
  ventana('izq', 14.8, 16.0, 5.45, 8.15, 1.36, {vidrio: 0x39444a, marco: 0x26282a});
  ventana('izq', 16.0, 17.6, 5.45, 8.15, 1.36, {vidrio: 0x4d5a60, marco: 0x26282a, nx: 2});
  ventana('izq', 17.6, 18.8, 5.45, 8.15, 1.36, {vidrio: 0x39444a, marco: 0x26282a});
  baranda('izq', 14.45, 16.0, 5.4, 0.36, {alto: 0.95, color: 0x222426, cada: 0.2});
  baranda('izq', 17.6, 19.15, 5.4, 0.36, {alto: 0.95, color: 0x222426, cada: 0.2});
  aviso('izq', 15.2, 18.0, 8.75, 9.15, 0.67, 'EDIFICIO', {fondo: BR, tinta: 0x2a211d});

  // ---------- RIGHT SIDE ----------
  for (const y of [S2, S3, S4]) {
    row('der', 0.85, 4.2, y, 32.8, 1);
    small('der', 6.0, 7.6, y, 32.8);
    plain('der', 10, 17.5, y, 32.8, 3);
    plain('der', 21, 28.5, y, 32.8, 3);
  }
  // side yard volume with its brick wall and white spiked fence
  caja(32.4, 36.85, 0, 4.9, 2.35, 16.75, 'ladrillo', BR);
  techo(32.85, 36.8, 2.4, 16.7, 4.92, 'concreto', ROOF);
  baranda('frente', 32.9, 36.8, 4.9, 2.42, {alto: 1.35, color: 0xe2e2de, cada: 0.17});
  baranda('der', 2.45, 16.7, 4.9, 36.78, {alto: 1.35, color: 0xe2e2de, cada: 0.6});
  for (const x of [33.9, 36.2]) caja(x, x + 0.22, 3.6, 3.75, 2.15, 2.35, 'metal', WH);

  // ---------- BACK ----------
  for (const y of [S3, S4]) {
    plain('fondo', 2.2, 14.6, y, 31.3, 5);
    plain('fondo', 18.4, 31.0, y, 31.3, 5);
  }
  plain('fondo', 2.2, 14.6, S5, 31.3, 5);
  plain('fondo', 18.4, 31.0, S2, 31.3, 5);
  plain('fondo', 2.2, 14.6, S2, 30.8, 5);
  plain('fondo', 18.4, 31.0, S1, 30.8, 5);

  // ---------- LEFT GLAZED ATTIC ----------
  caja(0.15, 15.7, S6, 19.6, 0.15, 31.9, 'liso', 0x7c8588);
  const attic = (c, a0, a1, p, n) => {
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++)
      ventana(c, a0 + i * w, a0 + (i + 1) * w, S6 + 0.03, 19.58, p,
        {vidrio: i % 4 === 2 ? 0xa9b8be : 0x8299a5, marco: MK, grosor: 0.04, saliente: 0.04});
  };
  attic('frente', 0.2, 15.65, 0.15, 13);
  attic('izq', 0.2, 31.8, 0.15, 24);
  attic('der', 0.2, 3.9, 15.7, 3);
  attic('fondo', 0.2, 15.65, 31.9, 7);
  caja(0.02, 15.85, 19.6, 19.82, 0.02, 32.05, 'metal', 0xb9bcba);
  techo(0.15, 15.7, 0.15, 31.9, 19.84, 'concreto', ROOF);
  caja(7.5, 11.5, 19.82, 21.2, 14, 19, 'ladrillo', BR);
  techo(7.5, 11.5, 14, 19, 21.22, 'concreto', ROOF);

  // ---------- RIGHT SET-BACK PENTHOUSE WITH BRICK GABLE ----------
  const zf = 4.0, zb = 28.0, yb = 17.9;
  caja(15.6, 27, S5, yb, zf, zb, 'ladrillo', BR);
  for (const z of [zf, zb]) {
    cuad([15.6, yb, z], [18.5, yb, z], [18.5, 21.2, z], [15.6, 20.4, z], 'ladrillo', BR);
    cuad([18.5, yb, z], [27, yb, z], [27, 19.55, z], [18.5, 21.2, z], 'ladrillo', BR);
  }
  cuad([27, yb, zf], [27, yb, zb], [27, 19.55, zb], [27, 19.55, zf], 'ladrillo', BR);
  cuad([15.6, yb, zf], [15.6, yb, zb], [15.6, 20.4, zb], [15.6, 20.4, zf], 'ladrillo', BR);
  cuad([15.6, 20.4, zf], [18.5, 21.2, zf], [18.5, 21.2, zb], [15.6, 20.4, zb], 'concreto', 0x8a5a48);
  cuad([18.5, 21.2, zf], [27, 19.55, zf], [27, 19.55, zb], [18.5, 21.2, zb], 'concreto', 0x8a5a48);
  // dark flashing along the sloping gable
  cuad([18.5, 21.1, zf - 0.03], [27, 19.45, zf - 0.03], [27, 19.57, zf - 0.03], [18.5, 21.22, zf - 0.03], 'metal', 0x4a4d52);
  win('frente', 15.9, 18.1, 17.95, 19.35, zf, 2);
  win('frente', 18.7, 20.3, 18.75, 19.35, zf, 2);
  win('frente', 20.8, 23.7, 17.95, 19.35, zf, 2);
  win('frente', 23.7, 26.6, 17.95, 19.35, zf, 2);
  for (let i = 0; i < 5; i++) win('der', 5 + i * 4.5, 8 + i * 4.5, S5 + 0.4, 17.5, 27, 2);
  plain('fondo', 17, 26, S5 + 0.7, zb, 3);

  // glazed terrace room with slatted pergola
  caja(15.9, 26, S5, 16.8, 0.25, zf, 'vidrio', 0x93a1a4);
  for (let i = 0; i < 4; i++) {
    const w = 10.1 / 4;
    ventana('frente', 15.9 + i * w, 15.9 + (i + 1) * w, S5 + 0.03, 16.78, 0.25,
      {vidrio: 0xa4b0b1, marco: MK, grosor: 0.06, saliente: 0.05, nx: 2});
  }
  ventana('der', 0.3, zf - 0.05, S5 + 0.03, 16.78, 26, {vidrio: 0xa4b0b1, marco: MK, nx: 3});
  caja(15.9, 26.1, 16.8, 16.95, 0.15, zf, 'metal', WH);
  for (let i = 0; i < 24; i++)
    caja(16.1 + i * 0.41, 16.2 + i * 0.41, 16.95, 17.05, 0.2, zf, 'metal', 0x6d655c);

  // glass balustrade around the open terrace
  baranda('frente', 26.1, 33.2, S5, 0.12, {alto: 0.95, color: MK, vidrio: 0xb5cfcd});
  baranda('der', 0.15, 31.95, S5, 33.2, {alto: 0.95, color: MK, vidrio: 0xb5cfcd});
  baranda('fondo', 16.0, 33.2, S5, 31.98, {alto: 0.95, color: MK, vidrio: 0xb5cfcd});
}
