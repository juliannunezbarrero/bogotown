export const medidas = { ancho: 13.3, fondo: 21.8, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.3, D = 21.8;
  const STONE = 0xaaa294, STONE_D = 0x857e72, GOLD = 0xb39a6c, GOLD_D = 0x8d7850;
  const DARK = 0x3b3733, WHITE = 0xe4e3de, SIDE = 0x9b968b;
  const STEEL = 0x9ba3a5, FRAME = 0x3c4245, GREEN = 0x0b5a3a;
  const GL = 2.4;      // left edge of the curtain wall
  const TOP = 16.6, ROOF = 16.0, GT = 15.1, GB = 3.95;

  // ---------- main volumes ----------
  caja(0.12, W, 2.85, ROOF, 0.5, D, 'concreto', SIDE);
  caja(0.12, W, 0, 2.85, 1.5, D, 'concreto', SIDE);
  caja(0, 0.12, 0, TOP, 0.06, D, 'concreto', DARK);
  caja(0.12, GL, 0, 2.85, 0.06, 1.5, 'concreto', STONE);
  caja(0.12, GL, 2.85, TOP, 0.06, 0.5, 'concreto', STONE);
  caja(0, GL, 0, TOP, 0, 0.06, 'concreto', STONE);
  caja(GL, W, GT, TOP, 0, 0.5, 'concreto', STONE);
  // parapets and roof
  caja(W - 0.2, W, ROOF, TOP, 0.5, D, 'concreto', SIDE);
  caja(0.12, W - 0.2, ROOF, TOP, D - 0.2, D, 'concreto', SIDE);
  techo(0.12, W - 0.2, 0.5, D - 0.2, ROOF + 0.02, 'concreto', 0x7d7b76);
  caja(0, W, TOP, TOP + 0.05, 0, 0.52, 'metal', 0x6b6c6a);
  caja(0, 0.2, TOP, TOP + 0.05, 0.52, D, 'metal', 0xb9bbb9);

  // ---------- stone cladding: courses, staggered joints, toned slabs ----------
  const tones = [0xb4ab9b, 0xa0988a, 0xb0a48e, 0xa69f93];
  const course = 0.42;
  for (let r = 0; r < 30; r++) {
    const y = GB + r * course;
    const y1 = Math.min(y + course, TOP);
    const xr = y >= GT - 0.02 ? W : GL;
    pano('frente', 0, xr, y, y + 0.016, -0.012, 'liso', STONE_D);
    const off = [0.75, 1.3, 0.4][r % 3];
    let k = 0;
    for (let x = off; x < xr - 0.1; x += 1.2) {
      pano('frente', x, x + 0.014, y, y1, -0.012, 'liso', STONE_D);
      if ((r * 5 + k * 3) % 4 === 0) {
        pano('frente', x, Math.min(x + 1.2, xr), y, y1, -0.006, 'concreto', tones[(r + k) % 4]);
      }
      k++;
    }
  }

  // ---------- curtain wall ----------
  caja(GL, W - 0.02, GB, GT, 0.35, 0.5, 'vidrio', 0x65777a);
  const mull = [5.6, 8.8, 12.0];
  const cols = [GL, 5.6, 8.8, 12.0, W - 0.03];
  const hline = (y, h, s) => caja(GL, W - 0.01, y, y + h, 0.35 - s, 0.37, 'metal', STEEL);
  const floors = [4.95, 8.0, 11.05, 14.1];
  const glassTone = [0x6d8082, 0x65787b, 0x708385, 0x5f7275];
  floors.forEach((d, f) => {
    pano('frente', GL, W - 0.03, d + 0.05, d + 0.2, 0.342, 'vidrio', 0x3f4c4f);
    hline(d, 0.05, 0.08);
    hline(d + 0.2, 0.05, 0.08);
    if (f < 3) {
      hline(d + 1.53, 0.04, 0.06);
      hline(d + 2.3, 0.04, 0.06);
    }
    for (let c = 0; c < 4; c++) {
      const yt = f < 3 ? d + 1.53 : GT;
      pano('frente', cols[c], cols[c + 1], d + 0.25, yt, 0.343, 'vidrio', glassTone[(c + f) % 4]);
    }
  });
  mull.forEach(x => caja(x - 0.012, x + 0.012, GB, GT, 0.33, 0.36, 'metal', FRAME));
  caja(GL, GL + 0.05, GB, GT, 0.28, 0.36, 'metal', FRAME);
  caja(W - 0.06, W, GB, GT, 0.3, 0.5, 'metal', STEEL);
  caja(GL, W, GT - 0.1, GT, 0.2, 0.5, 'metal', 0x2b2d2d);
  // dark open vent strip on the third level
  pano('frente', GL + 0.05, 4.1, 11.1, 11.25, 0.335, 'liso', 0x1e2324);
  // awning sashes standing open on the first glazed level
  [[4.0, 5.5], [7.2, 8.7], [10.4, 11.9]].forEach(([a, b]) => {
    inclinado(a, b, 4.87, 0.02, 5.13, 0.34, 'vidrio', 0x9fb0b3);
    caja(a, b, 4.85, 4.89, 0.0, 0.04, 'metal', STEEL);
    caja(a, a + 0.03, 4.87, 4.91, 0.02, 0.36, 'metal', STEEL);
    caja(b - 0.03, b, 4.87, 4.91, 0.02, 0.36, 'metal', STEEL);
  });

  // ---------- sign canopy ----------
  const SZ = -0.7;
  caja(0, W, 3.15, GB, SZ, 0.5, 'liso', GREEN);
  caja(0, W, GB, GB + 0.04, SZ - 0.03, 0.4, 'metal', 0xb8bdba);
  caja(0, W, 3.1, 3.15, SZ - 0.03, 0.5, 'metal', 0xb8bdba);
  aviso('frente', 4.1, 8.2, 3.2, 3.76, SZ - 0.02, 'Cruz Verde', {fondo: GREEN, tinta: 0xffffff});
  aviso('frente', 4.6, 6.0, 3.76, 3.91, SZ - 0.02, 'DROGUERÍAS', {fondo: GREEN, tinta: 0xffffff});
  const sz = SZ - 0.02;
  cuad([9.5, 3.16, sz], [10.1, 3.16, sz], [10.85, 3.94, sz], [10.25, 3.94, sz], 'liso', 0xe9bd3a);
  cuad([10.1, 3.16, sz], [11.9, 3.16, sz], [12.65, 3.94, sz], [10.85, 3.94, sz], 'liso', 0xe9ece6);
  caja(11.24, 11.48, 3.2, 3.9, SZ - 0.07, SZ, 'liso', 0x0a6b3f);
  caja(11.01, 11.71, 3.43, 3.67, SZ - 0.07, SZ, 'liso', 0x0a6b3f);

  // ---------- ground floor ----------
  caja(GL, W, 2.6, 3.12, 0.1, 1.55, 'liso', WHITE);
  // golden stone pier
  pano('frente', 0, GL, 0, 3.1, -0.01, 'concreto', GOLD);
  for (let r = 0; r < 7; r++) {
    const y = r * 0.44;
    if (r) pano('frente', 0, GL, y, y + 0.016, -0.018, 'liso', GOLD_D);
    for (let x = r % 2 ? 0.6 : 1.1; x < GL; x += 1.1) {
      pano('frente', x, x + 0.014, y, y + 0.44, -0.018, 'liso', GOLD_D);
    }
    pano('frente', r % 2 ? 0.6 : 0, r % 2 ? 1.7 : 1.1, y, y + 0.44, -0.014, 'concreto', r % 3 ? 0xbca474 : 0xa58c61);
  }
  // shop windows
  caja(GL, 6.9, 0, 2.6, 0.38, 1.5, 'liso', 0x24292a);
  caja(8.7, 9.9, 0, 2.6, 0.38, 1.5, 'liso', 0x24292a);
  ventana('frente', GL, 4.5, 0.12, 2.6, 0.38, {vidrio: 0x3a4648, marco: 0xc4c8c8, grosor: 0.05});
  ventana('frente', 4.5, 6.9, 0.12, 2.6, 0.38, {vidrio: 0x2f3a3c, marco: 0xaeb3b3, grosor: 0.05, nx: 2});
  ventana('frente', 8.7, 9.9, 0.12, 2.6, 0.38, {vidrio: 0x38464a, marco: 0xaeb3b3, grosor: 0.05});
  caja(GL, 6.9, 0, 0.12, 0.3, 0.5, 'liso', 0xd0d0ca);
  caja(8.7, 9.9, 0, 0.12, 0.3, 0.5, 'liso', 0xd0d0ca);

  // large advertising poster
  const pz = 0.3;
  caja(2.46, 4.46, 0.16, 2.56, pz, 0.4, 'liso', 0xd5dbe6);
  const q = pz - 0.01, q2 = pz - 0.02, q3 = pz - 0.03;
  cuad([2.46, 2.2, q], [3.1, 2.56, q], [2.46, 2.56, q], [2.46, 2.4, q], 'liso', 0x4b3483);
  aviso('frente', 2.55, 3.3, 2.25, 2.48, q2, 'Systane', {fondo: 0x4b3483, tinta: 0xffffff});
  aviso('frente', 2.55, 3.65, 1.95, 2.1, q, '¡ALIVIA LOS SÍNTOMAS!', {fondo: 0xd5dbe6, tinta: 0x4b3483});
  for (let i = 0; i < 3; i++) pano('frente', 2.62 + i * 0.32, 2.84 + i * 0.32, 1.62, 1.84, q, 'liso', 0xf4f6fa);
  cuad([3.62, 0.6, q], [4.4, 0.6, q], [4.22, 2.2, q], [3.76, 2.2, q], 'liso', 0x33211d);
  pano('frente', 3.84, 4.13, 1.5, 2.08, q2, 'liso', 0xd3a287);
  cuad([3.45, 0.5, q2], [4.44, 0.5, q2], [4.25, 1.3, q2], [3.75, 1.3, q2], 'liso', 0x8f2f38);
  pano('frente', 3.9, 4.07, 1.1, 1.5, q3, 'liso', 0xcb987d);
  pano('frente', 2.6, 3.05, 0.8, 1.4, q, 'liso', 0xf6f7f8);
  pano('frente', 2.6, 3.05, 1.0, 1.2, q2, 'liso', 0x3f6a4d);
  pano('frente', 3.12, 3.27, 0.8, 1.15, q, 'liso', 0x5c78b8);
  cuad([3.2, 0.16, q3], [4.46, 0.16, q3], [4.46, 0.68, q3], [3.8, 0.42, q3], 'liso', 0x4b3483);
  cuad([2.9, 0.16, q2], [3.5, 0.16, q2], [4.46, 0.76, q2], [3.9, 0.55, q2], 'liso', 0xe2b04a);
  aviso('frente', 3.8, 4.4, 0.2, 0.4, q3 - 0.01, 'Alcon', {fondo: 0x4b3483, tinta: 0xffffff});

  // promotional posters on the glass
  const pr = 0.3;
  caja(4.85, 5.62, 0.95, 2.1, pr, 0.4, 'liso', 0xa8503a);
  aviso('frente', 4.95, 5.52, 1.25, 1.75, pr - 0.01, '25', {fondo: 0xe6d9cc, tinta: 0xa8503a});
  caja(5.85, 6.42, 0.95, 2.1, pr, 0.4, 'liso', 0x2f7a43);
  aviso('frente', 5.88, 6.39, 1.3, 1.7, pr - 0.01, '35', {fondo: 0x2f7a43, tinta: 0xffffff});
  caja(6.5, 6.84, 0.7, 1.55, pr, 0.4, 'liso', 0x54408c);
  aviso('frente', 6.52, 6.82, 0.95, 1.35, pr - 0.01, '3', {fondo: 0x54408c, tinta: 0xffffff});
  caja(6.55, 6.8, 1.85, 2.0, pr, 0.4, 'liso', 0xeeeeee);

  // recessed open entrance with display shelves
  pano('frente', 6.9, 8.7, 0, 2.6, 1.48, 'liso', 0x35393a);
  caja(6.98, 7.75, 0.1, 1.9, 1.1, 1.5, 'liso', 0xa03a35);
  const goods = [0xd9b54a, 0xc9574c, 0xe3ded2, 0x6d93b5, 0xcf7a3c];
  for (let s = 0; s < 5; s++) {
    caja(6.98, 7.75, 0.2 + s * 0.34, 0.23 + s * 0.34, 1.0, 1.12, 'liso', 0xe8e2d8);
    for (let k = 0; k < 4; k++) {
      pano('frente', 7.02 + k * 0.18, 7.17 + k * 0.18, 0.23 + s * 0.34, 0.44 + s * 0.34, 1.08, 'liso', goods[(s + k * 2) % 5]);
    }
  }
  caja(7.95, 8.6, 0.1, 2.2, 1.3, 1.5, 'liso', 0x55636d);
  pano('frente', 8.0, 8.55, 0.2, 2.1, 1.28, 'vidrio', 0x7fa0b8);
  caja(6.9, 6.96, 0, 2.6, 0.3, 0.45, 'metal', 0xc4c8c8);
  caja(8.64, 8.7, 0, 2.6, 0.3, 0.45, 'metal', 0xc4c8c8);
  caja(8.52, 8.56, 0, 2.3, 0.35, 1.3, 'vidrio', 0x73878b);
  aviso('frente', 7.4, 8.0, 2.72, 2.92, 0.08, '18 71', {fondo: WHITE, tinta: 0x4a4a48});

  // right piers and secondary entrance
  caja(9.9, 10.35, 0, 2.6, 0.12, 1.5, 'liso', WHITE);
  caja(10.35, 10.9, 0, 2.6, 0.15, 1.5, 'concreto', GOLD);
  caja(12.5, W, 0, 2.6, 0.15, 1.5, 'concreto', GOLD);
  for (let r = 1; r < 6; r++) {
    pano('frente', 10.35, 10.9, r * 0.44, r * 0.44 + 0.016, 0.14, 'liso', GOLD_D);
    pano('frente', 12.5, W, r * 0.44, r * 0.44 + 0.016, 0.14, 'liso', GOLD_D);
  }
  caja(10.9, 12.5, 0, 2.6, 0.65, 1.5, 'liso', 0x222424);
  for (let i = 0; i < 17; i++) {
    caja(10.95, 12.45, 0.12 + i * 0.145, 0.17 + i * 0.145, 0.6, 0.66, 'metal', 0x4a4b49);
  }
  [10.9, 11.67, 12.44].forEach(x => caja(x, x + 0.06, 0, 2.6, 0.57, 0.66, 'metal', 0x303231));
  aviso('frente', 11.4, 12.0, 2.72, 2.92, 0.08, '18 73', {fondo: WHITE, tinta: 0x4a4a48});

  // ---------- left party wall: weathered dark panels ----------
  // relief is drawn as shallow colour patches just inside the lot limit
  const stains = [0x4a453f, 0x322f2c, 0x514a42, 0x403b36];
  // the wall skin is at x=0, so patches are coplanar-safe at the lot boundary
  for (let r = 0; r < 11; r++) {
    for (let c = 0; c < 9; c++) {
      if ((r * 7 + c * 5) % 3 === 0) continue;
      const z0 = 0.3 + c * 2.36, y0 = 0.3 + r * 1.46;
      pano('izq', z0, z0 + 2.3, y0, y0 + 1.41, -0.004, 'concreto', stains[(r * 3 + c) % 4]);
    }
  }

  // ---------- right side wall: panel joints ----------
  for (let f = 0; f < 5; f++) {
    pano('der', 0.5, D, 3.9 + f * 3.05 - (f === 4 ? 0.2 : 0), 3.94 + f * 3.05 - (f === 4 ? 0.2 : 0), W + 0.004, 'liso', 0x77736a);
  }
  for (let c = 1; c < 6; c++) {
    pano('der', c * 3.6, c * 3.6 + 0.03, 0, ROOF, W + 0.004, 'liso', 0x7f7a70);
  }

  // ---------- back facade ----------
  rejilla(0.9, W - 0.9, 4.0, 15.9, 4, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.75, y1 - 0.6, D - 0.06, {vidrio: 0x5d6f73, marco: FRAME, nx: 2, saliente: 0.05});
    // solid backing keeps the inset panes attached and visible
    pano('fondo', a0, a1, y0 + 0.75, y1 - 0.6, D + 0.003, 'vidrio', 0x5d6f73);
    pano('fondo', (a0 + a1) / 2 - 0.03, (a0 + a1) / 2 + 0.03, y0 + 0.75, y1 - 0.6, D + 0.006, 'metal', FRAME);
  }, {margenX: 0.35, margenY: 0});
  pano('fondo', 1.5, 2.5, 0, 2.2, D + 0.004, 'metal', 0x4a4d4d);
  pano('fondo', 5, 11, 0.9, 2.3, D + 0.004, 'vidrio', 0x55666a);

  // ---------- rooftop vault ----------
  const vx0 = 2.4, vx1 = 11.8, vz0 = 3.3, vz1 = 10.5, N = 14;
  const arc = t => 16.75 + 1.5 * Math.sin(Math.PI * t);
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N;
    const a = vx0 + (vx1 - vx0) * t0, b = vx0 + (vx1 - vx0) * t1;
    const ya = arc(t0), yb = arc(t1);
    cuad([a, ya, vz0 - 0.3], [b, yb, vz0 - 0.3], [b, yb, vz1], [a, ya, vz1], 'metal', 0xc3c8c8);
    cuad([a, ya - 0.16, vz0 - 0.3], [b, yb - 0.16, vz0 - 0.3], [b, yb, vz0 - 0.3], [a, ya, vz0 - 0.3], 'metal', 0xe0e2e0);
    cuad([a, ROOF, vz0], [b, ROOF, vz0], [b, yb, vz0], [a, ya, vz0], 'vidrio', 0x7b8d91);
    cuad([a, ROOF, vz1], [b, ROOF, vz1], [b, yb, vz1], [a, ya, vz1], 'liso', 0xc9c8c2);
    if (i % 2 === 0 && i > 0) caja(a - 0.03, a + 0.03, ROOF, ya - 0.02, vz0 - 0.06, vz0 + 0.02, 'metal', 0x6d7476);
  }
  pano('izq', vz0, vz1, ROOF, arc(0), vx0, 'liso', 0xd4d4cf);
  pano('der', vz0, vz1, ROOF, arc(1), vx1, 'liso', 0xd4d4cf);

  // steel and glass terrace canopy, front right
  const cx0 = 6.3, cx1 = 13.05, cz0 = 0.55, cz1 = 3.1, cy0 = 17.45, cy1 = 17.75;
  inclinado(cx0, cx1, cy0 + 0.1, cz0, cy1 + 0.1, cz1, 'vidrio', 0x6f8184);
  caja(cx0, cx1, cy0, cy0 + 0.12, cz0 - 0.05, cz0 + 0.06, 'metal', 0x596164);
  caja(cx0, cx1, cy1, cy1 + 0.12, cz1 - 0.06, cz1 + 0.05, 'metal', 0x596164);
  for (let i = 0; i <= 6; i++) {
    const x = cx0 + 0.04 + i * (cx1 - cx0 - 0.08) / 6;
    cuad([x, cy0, cz0], [x, cy0 + 0.12, cz0], [x, cy1 + 0.12, cz1], [x, cy1, cz1], 'metal', 0x4d5558);
    if (i % 2 === 0) {
      caja(x - 0.035, x + 0.035, ROOF, cy0 + 0.05, cz0, cz0 + 0.07, 'metal', 0x596164);
      caja(x - 0.035, x + 0.035, ROOF, cy1 + 0.05, cz1 - 0.07, cz1, 'metal', 0x596164);
    }
  }
  caja(cx0, cx1, 17.0, 17.05, cz0, cz0 + 0.05, 'metal', 0x7b8486);

  // ---------- rooftop equipment along the left and rear ----------
  caja(0.5, 1.7, ROOF, 17.3, 11.6, 13.2, 'metal', 0xdadddc);
  caja(0.7, 1.5, 17.3, 17.75, 11.9, 12.9, 'metal', 0xc5c9c9);
  caja(0.5, 1.2, ROOF, 17.0, 13.2, 17.6, 'metal', 0xcfd3d3);
  caja(0.5, 1.9, ROOF, 17.6, 17.6, 19.0, 'metal', 0xe1e3e1);
  caja(0.8, 1.05, ROOF, 18.0, 19.7, 19.95, 'metal', 0xaeb3b3);
  caja(6.5, 10.5, ROOF, 17.9, 15.0, 19.0, 'concreto', 0xb3afa5);
  pano('frente', 7.0, 7.9, ROOF, 17.7, 14.99, 'metal', 0x5d6264);
  baranda('izq', 4.0, 11.0, TOP + 0.05, 0.1, {alto: 0.5, color: 0xc5c9c9, cada: 1.0});
}
