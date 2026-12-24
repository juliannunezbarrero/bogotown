export const medidas = { ancho: 34, fondo: 29, alto: 18.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9eaec, BL2 = 0xdcdee1, GR = 0xb9bcc0, OSC = 0x25272b, MARCO = 0xe4e6e8;
  const CL = 0xaebbbd, CV = 0x93a7a6, DK = 0x343a42, CO = 0xd9d8d2, GM = 0x6f7880;
  const W = 1.3, B = 0.5; // main wall plane, projecting end bays

  // ---------- MASSING ----------
  caja(0.25, 4.7, 0, 5.2, W, 11, 'liso', BL);
  caja(29.6, 33.75, 0, 5.2, W, 10.2, 'liso', BL);
  caja(4.7, 14, 0, 4.6, W, 11, 'liso', BL);
  caja(18.5, 29.6, 0, 4.6, W, 11, 'liso', BL);
  caja(14, 18.5, 0, 1.9, W, 11, 'liso', BL2);
  caja(14, 18.5, 1.9, 4.6, 3.4, 11, 'liso', BL);
  caja(14, 16.1, 1.9, 4.6, 2.2, 3.4, 'liso', BL);
  caja(4.7, 29.6, 4.6, 12.4, W, 11, 'liso', BL);
  caja(5.6, 29.6, 0, 12.4, 11, 23, 'liso', BL);
  caja(12.9, 23.6, 0, 13.4, 22.9, 28.75, 'liso', BL);
  // projecting end bays
  caja(4.5, 10.4, 4.55, 12.4, B, W + 0.2, 'liso', BL);
  caja(23.4, 29.8, 4.55, 12.4, B, W + 0.2, 'liso', BL);
  // central pier and ground floor pilasters
  caja(16.6, 17.3, 4.6, 12.4, W - 0.4, W, 'liso', BL);
  caja(9.75, 10.15, 0, 4.6, W - 0.15, W, 'liso', BL);
  caja(23.25, 23.6, 0, 4.6, W - 0.15, W, 'liso', BL);
  caja(20.2, 20.6, 0, 1.5, W - 0.3, W, 'liso', BL);
  // wing copings
  caja(0.25, 4.7, 5.2, 5.28, W - 0.04, 11, 'liso', GR);
  caja(29.6, 33.75, 5.2, 5.28, W - 0.04, 10.2, 'liso', GR);

  // ---------- ROOF SLAB AND PARAPET ----------
  caja(4.6, 29.7, 12.4, 13, 0.65, 11, 'liso', BL);
  caja(5.8, 29.7, 12.4, 13, 11, 22.8, 'liso', BL);
  techo(4.7, 29.6, 0.7, 11, 13.02, 'concreto', 0x9b948c);
  techo(5.85, 29.6, 11, 22.7, 13.02, 'concreto', 0x9b948c);
  const par = [
    [4.4, 29.9, 0.4, 0.65], [4.4, 4.65, 0.65, 11], [4.4, 5.85, 10.8, 11.05],
    [5.6, 5.85, 11.05, 23], [29.65, 29.9, 0.65, 23], [5.85, 29.65, 22.75, 23]
  ];
  for (const q of par) {
    caja(q[0], q[1], 12.4, 14, q[2], q[3], 'liso', BL);
    caja(q[0], q[1], 14, 14.07, q[2], q[3], 'liso', 0x4c5264);
  }

  // ---------- PENTHOUSE WITH TILED GABLE ROOF ----------
  caja(6.5, 28, 13, 15.3, 4.5, 17, 'liso', 0xe6e2d8);
  caja(6.2, 28.3, 15.0, 15.2, 4.1, 4.5, 'liso', BL);
  caja(6.2, 28.3, 15.0, 15.2, 17, 17.4, 'liso', BL);
  const TEJA = 0xb0695a;
  cuad([6.2, 15.2, 4.1], [28.3, 15.2, 4.1], [28.3, 17.6, 10.75], [6.2, 17.6, 10.75], 'liso', TEJA);
  cuad([28.3, 15.2, 17.4], [6.2, 15.2, 17.4], [6.2, 17.6, 10.75], [28.3, 17.6, 10.75], 'liso', TEJA);
  for (const x of [6.5, 28]) {
    cuad([x, 15.3, 4.5], [x, 15.3, 17], [x, 17.5, 10.9], [x, 17.5, 10.6], 'liso', BL);
  }
  caja(6.2, 28.3, 17.55, 17.68, 10.6, 10.9, 'liso', 0x9c5648);
  for (const v of [[7.2, 9.2], [9.8, 11.8], [17.8, 20.2], [21, 23.6], [24.4, 27.2]]) {
    ventana('frente', v[0], v[1], 13.5, 14.85, 4.5, {vidrio: DK, marco: MARCO, nx: 2});
    ventana('fondo', v[0], v[1], 13.5, 14.85, 17, {vidrio: DK, marco: MARCO, nx: 2});
  }
  ventana('der', 6.5, 8.5, 13.2, 15.0, 28, {vidrio: DK, marco: MARCO, nx: 2});
  ventana('der', 12, 14, 13.6, 15.0, 28, {vidrio: DK, marco: MARCO, nx: 2});
  ventana('izq', 8, 10, 13.6, 15.0, 6.5, {vidrio: DK, marco: MARCO, nx: 2});
  // brown glazed dormer beside the chimney
  caja(12.3, 16.2, 13, 16.4, 3.5, 7.6, 'liso', 0x5a4a42);
  ventana('frente', 12.35, 16.15, 13.2, 16.3, 3.5, {vidrio: 0x9a8560, marco: 0x4a3c36, nx: 5, ny: 3});
  ventana('izq', 3.6, 5.6, 14.0, 16.3, 12.3, {vidrio: 0x6d6450, marco: 0x4a3c36, nx: 2, ny: 2});
  // chimney
  caja(16.2, 17.2, 13, 18.1, 3.2, 5.6, 'liso', BL);
  caja(16.15, 17.25, 18.1, 18.2, 3.15, 5.65, 'liso', GR);
  pano('frente', 16.4, 17.0, 17.6, 17.9, 3.18, 'liso', OSC);

  // ---------- FRONT WINDOWS (irregular mullions) ----------
  // cuts = pane limits as fractions; cols = glass colour of each pane
  const win = (a0, a1, y0, y1, p, cuts, cols) => {
    const f = [0].concat(cuts, [1]), L = a1 - a0;
    for (let i = 0; i < f.length - 1; i++) {
      ventana('frente', a0 + f[i] * L, a0 + f[i + 1] * L, y0, y1, p,
        {vidrio: cols[i % cols.length], marco: MARCO, grosor: 0.045, saliente: 0.05});
    }
    caja(a0 - 0.04, a1 + 0.04, y0 - 0.07, y0, p - 0.09, p, 'liso', GR);
  };
  const F2 = [5.55, 7.1], F3 = [8.15, 9.7], F4 = [10.75, 12.28];
  // left bay
  win(4.65, 7.3, F2[0], F2[1], B, [0.15, 0.85], [CV]);
  win(7.5, 10.25, F2[0], F2[1], B, [0.13, 0.87], [CV]);
  win(4.65, 7.3, F3[0], F3[1], B, [0.13, 0.87], [CL]);
  win(7.5, 10.25, F3[0], F3[1], B, [0.13, 0.87], [CL]);
  win(4.65, 7.3, F4[0], F4[1], B, [0.13, 0.87], [GM, CL, GM]);
  win(7.5, 10.25, F4[0], F4[1], B, [0.45, 0.87], [CO, GM, CL]);
  // centre left
  win(10.65, 16.5, F2[0], F2[1], W, [0.07, 0.25, 0.31, 0.66, 0.73], [CL, CV, CL, CV, CL, CV]);
  win(10.65, 16.5, F3[0], F3[1], W, [0.08, 0.24, 0.31, 0.66, 0.73, 0.94], [0xa3a9ac, 0x8f979c]);
  win(10.65, 16.5, F4[0], F4[1], W, [0.07, 0.24, 0.31, 0.67, 0.74], [GM, DK, GM, DK, GM, DK]);
  // centre right
  win(17.4, 23.3, F2[0], F2[1], W, [0.06, 0.26, 0.33, 0.68, 0.74, 0.94], [CL, CO, CL, CO, DK, 0x4d565b, DK]);
  win(17.4, 23.3, F3[0], F3[1], W, [0.07, 0.26, 0.33, 0.62, 0.69, 0.94], [CO, DK, DK, DK, CO, DK, CO]);
  win(17.4, 23.3, F4[0], F4[1], W, [0.25, 0.33, 0.67, 0.75], [CO, CL, DK, CL, CO]);
  // right bay
  win(23.55, 26.45, F2[0], F2[1], B, [0.14, 0.87], [CV]);
  win(26.65, 29.65, F2[0], F2[1], B, [0.12, 0.82], [CL, 0x82908f, CL]);
  win(23.55, 26.45, F3[0], F3[1], B, [0.13, 0.82], [CO, DK, CO]);
  win(26.65, 29.65, F3[0], F3[1], B, [0.13, 0.84], [GM, DK, DK]);
  win(23.55, 26.45, F4[0], F4[1], B, [0.1, 0.5, 0.88], [CL, CO, CO, CL]);
  win(26.65, 29.65, F4[0], F4[1], B, [0.1, 0.86], [CL, CO, CL]);
  // sale signs behind the glass
  aviso('frente', 26.98, 27.95, 8.8, 9.5, B - 0.07, 'CITA PREVIA', {fondo: 0xe8c840, tinta: 0xa02a20});
  aviso('frente', 24.5, 25.05, 8.16, 8.32, B - 0.1, 'VENDO', {fondo: 0xf0f0f0, tinta: 0xc02020});
  // glazed returns of the bays
  for (const f of [F2, F3, F4]) {
    ventana('der', B + 0.08, W - 0.08, f[0], f[1], 10.4, {vidrio: CV, marco: MARCO, grosor: 0.045});
    ventana('izq', B + 0.08, W - 0.08, f[0], f[1], 23.4, {vidrio: CV, marco: MARCO, grosor: 0.045});
  }
  // ground floor
  const g0 = 2.75, g1 = 4.4, GD = 0x454c56;
  win(1.4, 3.35, g0, g1, W, [0.8], [GD]);
  win(3.75, 5.6, g0, g1, W, [0.17], [GD]);
  win(6.6, 9.45, g0, g1, W, [0.12, 0.86], [GD, 0x59616c, GD]);
  win(10.4, 13.85, g0, g1, W, [0.05, 0.5], [GD, 0x59616c, 0x59616c]);
  win(19.1, 23.1, g0, g1, W, [0.1, 0.5, 0.92], [GM, DK, DK, GM]);
  win(23.85, 26.85, g0, g1, W, [0.12, 0.85], [GM, DK, GM]);
  win(27.6, 29.75, g0, g1, W, [0.1, 0.85], [GD]);
  win(30.2, 32.7, g0, g1, W, [0.17], [CL, DK]);

  // ---------- BASEMENT VENTS ----------
  for (const v of [[0.7, 2.3], [10.6, 13.6], [18.8, 20.05], [20.75, 23.1], [31, 33]]) {
    pano('frente', v[0], v[1], 0.75, 1.35, W - 0.015, 'liso', OSC);
    const n = Math.round((v[1] - v[0]) / 0.2);
    for (let i = 0; i <= n; i++) {
      const x = v[0] + (v[1] - v[0]) * i / n;
      caja(x - 0.035, x + 0.035, 0.75, 1.35, W - 0.05, W, 'liso', BL);
    }
  }

  // ---------- GARAGES WITH FLANKING WALLS ----------
  const muro = (x0, x1, dentro) => {
    const zf = -1.45, ha = 0.55, hb = 1.15;
    for (const x of [x0, x1]) cuad([x, 0, zf], [x, 0, W], [x, hb, W], [x, ha, zf], 'liso', BL);
    cuad([x0, ha, zf], [x1, ha, zf], [x1, hb, W], [x0, hb, W], 'liso', BL);
    cuad([x0, 0, zf], [x1, 0, zf], [x1, ha, zf], [x0, ha, zf], 'liso', BL);
    const s = dentro > 0 ? 1 : -1, x = dentro > 0 ? x1 : x0;
    cuad([x + s * 0.015, 0.1, -1.35], [x + s * 0.015, 0.1, 0.05], [x + s * 0.015, 0.6, 0.05], [x + s * 0.015, 0.5, -1.35], 'liso', 0xd9a930);
    for (let i = 0; i < 5; i++) {
      const z = -1.33 + i * 0.26;
      cuad([x + s * 0.025, 0.1, z], [x + s * 0.025, 0.1, z + 0.13], [x + s * 0.025, 0.5, z + 0.3], [x + s * 0.025, 0.5, z + 0.17], 'liso', 0x1d1d1d);
    }
  };
  for (const g of [[4.8, 9.4], [23.9, 28.7]]) {
    pano('frente', g[0], g[1], 0, 1.75, W - 0.015, 'liso', 0xc4c8ca);
    caja(g[0] - 0.12, g[1] + 0.12, 1.75, 1.87, W - 0.12, W, 'liso', GR);
    caja(g[0] - 0.12, g[0], 0, 1.75, W - 0.12, W, 'liso', BL2);
    caja(g[1], g[1] + 0.12, 0, 1.75, W - 0.12, W, 'liso', BL2);
    rejilla(g[0], g[1], 0.03, 1.65, 8, 4, (a0, a1, y0, y1) => {
      caja(a0, a1, y0, y1, W - 0.045, W, 'liso', 0xe2e5e6);
    }, {margenX: 0.05, margenY: 0.04});
    muro(g[0] - 0.4, g[0] - 0.14, 1);
    muro(g[1] + 0.14, g[1] + 0.4, -1);
  }
  // red tiled forecourts
  caja(9.85, 13.8, 0, 0.08, -1.45, W, 'liso', 0x7d3a33);
  caja(18.4, 23.45, 0, 0.08, -1.45, W, 'liso', 0x7d3a33);
  caja(29.15, 33.7, 0, 0.08, -1.45, W, 'liso', 0x7d3a33);

  // ---------- ENTRANCE: STAIR, CANOPY, LOBBY ----------
  const N = 11, dz = (W + 1.5) / N, dh = 1.9 / N;
  for (let i = 0; i < N; i++) {
    const z = -1.5 + i * dz, h = (i + 1) * dh;
    caja(13.8, 18.4, 0, h, z, z + dz, 'concreto', 0xc3c0b6);
    pano('frente', 13.8, 18.4, h - 0.035, h - 0.005, z - 0.0001, 'liso', 0x9a978e);
  }
  techo(14, 18.5, W, 3.4, 1.915, 'concreto', 0xbcb9af);
  // canopy and its columns
  caja(13.4, 18.8, 4.45, 4.98, -1.45, W, 'liso', BL);
  caja(13.36, 18.84, 4.98, 5.04, -1.48, W, 'liso', GR);
  aviso('frente', 14.75, 17.45, 4.52, 4.92, -1.475, 'SANTA BARBARA I', {fondo: BL, tinta: 0x4a4c50});
  for (const x of [13.85, 17.95]) {
    caja(x, x + 0.38, 0, 4.45, -1.2, -0.75, 'liso', BL);
    caja(x - 0.02, x + 0.4, 0, 0.62, -1.22, -0.73, 'liso', OSC);
  }
  // lobby window and glass doors
  ventana('frente', 14.1, 16.05, 2.8, 4.4, 2.2, {vidrio: 0x2a2422, marco: 0x6a5a50});
  aviso('frente', 14.15, 14.5, 2.85, 3.1, 2.12, 'SE VENDE', {fondo: 0xf0f0f0, tinta: 0xc02020});
  ventana('frente', 16.2, 18.35, 1.95, 4.3, 3.4, {vidrio: 0x7f948c, marco: 0xb5bab8, nx: 3});
  caja(17.25, 17.29, 2.7, 3.4, 3.28, 3.4, 'metal', 0xc8ccd0);
  aviso('frente', 18.55, 19.0, 3.6, 3.85, W - 0.02, '114-10', {fondo: BL, tinta: 0x333333});
  // poinsettia in its pot
  caja(15.0, 15.25, 1.9, 2.15, 1.75, 2.0, 'liso', 0x2c2c2c);
  caja(14.88, 15.37, 2.15, 2.45, 1.63, 2.12, 'liso', 0x8c2630);
  // sloping handrails
  for (const x of [14.35, 17.85]) {
    for (const z of [-0.5, 0.35, 1.2]) {
      const h = (Math.floor((z + 1.5) / dz) + 1) * dh;
      caja(x - 0.02, x + 0.02, h - 0.1, h + 0.88, z - 0.02, z + 0.02, 'metal', 0xb4b8bc);
    }
    for (const k of [0.45, 0.85]) {
      const ya = 1.0 * dh / dz + k, yb = 2.7 * dh / dz + k;
      cuad([x, ya, -0.5], [x, yb, 1.2], [x, yb + 0.06, 1.2], [x, ya + 0.06, -0.5], 'metal', 0xb4b8bc);
      cuad([x - 0.03, ya + 0.06, -0.5], [x + 0.03, ya + 0.06, -0.5], [x + 0.03, yb + 0.06, 1.2], [x - 0.03, yb + 0.06, 1.2], 'metal', 0xb4b8bc);
    }
  }

  // ---------- SIDES AND BACK (inferred) ----------
  for (const f of [F2, F3, F4]) {
    for (const z of [13, 16.5, 20]) {
      ventana('der', z, z + 1.6, f[0], f[1], 29.6, {vidrio: GM, marco: MARCO, nx: 2});
      ventana('izq', z, z + 1.6, f[0], f[1], 5.6, {vidrio: GM, marco: MARCO, nx: 2});
    }
    ventana('fondo', 6.3, 9.2, f[0], f[1], 23, {vidrio: CL, marco: MARCO, nx: 3});
    ventana('fondo', 9.6, 12.4, f[0], f[1], 23, {vidrio: GM, marco: MARCO, nx: 3});
    ventana('fondo', 24.1, 26.4, f[0], f[1], 23, {vidrio: GM, marco: MARCO, nx: 2});
    ventana('fondo', 26.8, 29.2, f[0], f[1], 23, {vidrio: CL, marco: MARCO, nx: 2});
  }
  for (const f of [[g0, g1], F2, F3, F4]) {
    rejilla(13.3, 23.2, f[0], f[1], 3, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, 28.75, {vidrio: i === 1 ? GM : CL, marco: MARCO, nx: 3});
    }, {margenX: 0.15, margenY: 0});
    ventana('izq', 25, 27, f[0], f[1], 12.9, {vidrio: GM, marco: MARCO, nx: 2});
    ventana('der', 25, 27, f[0], f[1], 23.6, {vidrio: GM, marco: MARCO, nx: 2});
  }
  caja(12.88, 23.62, 13.4, 13.47, 23, 28.78, 'liso', GR);
  ventana('fondo', 1.2, 3.6, g0, g1, 11, {vidrio: GM, marco: MARCO, nx: 2});
  ventana('fondo', 30.4, 32.8, g0, g1, 10.2, {vidrio: GM, marco: MARCO, nx: 2});
}
