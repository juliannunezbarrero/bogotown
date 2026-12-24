export const medidas = { ancho: 24.0, fondo: 15.3, alto: 13.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb98a66, BL = 0xc89d78, BD = 0x94694c, DK = 0x2e2825, HOLE = 0x33261e;
  const TJ = 0x8d5746, TJ2 = 0x754538, GL = 0x93a3aa, GD = 0x4a5458, GREEN = 0x1f5a41;
  const F = 0.45, L = 1.5, R = 23.95, B = 15.2, N = 21, NB = 12.1, G = 0.8;
  const E = 10.0, T = 12.4;
  const LAD = 'ladrillo';

  // box projecting d outwards from a wall plane
  function bx(c, a, b, y0, y1, p, d, m, col){
    if (c === 'frente') caja(a, b, y0, y1, p - d, p, m, col);
    else if (c === 'fondo') caja(a, b, y0, y1, p, p + d, m, col);
    else if (c === 'izq') caja(p - d, p, y0, y1, a, b, m, col);
    else caja(p, p + d, y0, y1, a, b, m, col);
  }
  function pt(c, a, y, p){
    if (c === 'frente') return [a, y, p];
    if (c === 'fondo') return [a, y, p];
    return [p, y, a];
  }
  function win(c, a, b, y0, y1, p, nx, o){
    o = o || {};
    ventana(c, a, b, y0, y1, p, {vidrio: o.v || GL, marco: DK, grosor: 0.06, saliente: 0.05, nx: nx, ny: o.ny || 1});
    bx(c, a - 0.08, b + 0.08, y0 - 0.14, y0, p, 0.08, LAD, BL);
    if (!o.arc) bx(c, a - 0.08, b + 0.08, y1, y1 + 0.24, p, 0.03, LAD, BL);
    else {
      const s = (c === 'frente' || c === 'izq') ? -1 : 1, q = p + s * 0.075, h = 0.24, n = 8, w = b - a;
      const f = t => y1 - h * Math.pow(2 * t - 1, 2);
      for (let i = 0; i < n; i++){
        const t0 = i / n, t1 = (i + 1) / n, a0 = a + w * t0, a1 = a + w * t1;
        cuad(pt(c, a0, f(t0), q), pt(c, a1, f(t1), q), pt(c, a1, y1 + 0.22, q), pt(c, a0, y1 + 0.22, q), LAD, BL);
      }
      bx(c, a - 0.08, b + 0.08, y1 + 0.02, y1 + 0.22, p, 0.07, LAD, BL);
    }
  }
  // slope split into tile courses
  function tejas(a, b, c, d){
    const n = 10, mix = (u, v, t) => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t, u[2] + (v[2] - u[2]) * t];
    for (let i = 0; i < n; i++){
      const t0 = i / n, t1 = (i + 0.7) / n, t2 = (i + 1) / n;
      cuad(mix(a, d, t0), mix(b, c, t0), mix(b, c, t1), mix(a, d, t1), 'liso', TJ);
      cuad(mix(a, d, t1), mix(b, c, t1), mix(b, c, t2), mix(a, d, t2), 'liso', TJ2);
    }
  }
  function dentil(c, a, b, y, p){
    for (let u = a + 0.1; u + 0.13 < b; u += 0.27) bx(c, u, u + 0.13, y, y + 0.14, p, 0.05, LAD, BD);
  }
  function ranuras(c, a, b, y0, y1, p){
    const q = p - 0.015;
    pano(c, a, b, y0, y1, q, 'liso', HOLE);
    bx(c, a, b, y0 - 0.12, y0, p, 0.07, LAD, BL);
    bx(c, a, b, y1, y1 + 0.12, p, 0.07, LAD, BL);
    for (let u = a; u + 0.11 <= b; u += 0.22) pano(c, u, u + 0.11, y0, y1, p - 0.04, LAD, BR);
  }

  // ---------- ground floor ----------
  caja(L, 11.7, 0, 4.1, G, 11.4, LAD, BR);
  caja(3.0, 11.7, 0, 4.1, 11.4, B, LAD, BR);
  caja(L, 3.0, 0, 4.1, 15.0, B, LAD, BR);
  caja(11.7, 14.3, 0, 4.1, F, B, LAD, BR);
  caja(14.3, 16.5, 0, 4.1, 2.0, B, LAD, BR);
  caja(16.5, N, 0, 4.1, F, B, LAD, BR);
  caja(N, R, 0, 4.1, F, NB, LAD, BR);

  // ---------- upper floors ----------
  function piso(y0, y1){
    caja(2.5, N, y0, y1, F, B, LAD, BR);
    caja(N, R, y0, y1, F, NB, LAD, BR);
    caja(L, 2.5, y0, y1, 1.5, B, LAD, BR);
  }
  piso(4.1, 7.5);
  // third floor, with two genuinely recessed balconies
  caja(2.8, N, 7.5, 9.3, 1.7, B, LAD, BR);
  caja(N, R, 7.5, 9.3, 1.7, NB, LAD, BR);
  caja(2.5, 8.7, 7.5, 9.3, F, 1.7, LAD, BR);
  caja(9.9, R, 7.5, 9.3, F, 1.7, LAD, BR);
  caja(L, 2.8, 7.5, 9.3, 1.5, 10.9, LAD, BR);
  caja(L, 2.8, 7.5, 9.3, 12.25, B, LAD, BR);
  piso(9.3, E);
  // chamfered corner
  cuad([L, 4.1, 1.5], [2.5, 4.1, F], [2.5, 11, F], [L, 11, 1.5], LAD, BR);
  cuad([L, 4.1, 1.5], [2.5, 4.1, F], [2.5, 4.1, 1.5], [2.0, 4.1, 1.5], LAD, BD);
  cuad([L, E, 1.5], [2.5, E, F], [2.5, E, 1.5], [2.0, E, 1.5], 'concreto', 0x9a8878);
  function ch(t0, t1, y0, y1, off, m, col){
    const f = t => [L + t - 0.724 * off, 1.5 - 1.05 * t - 0.69 * off];
    const p = f(t0), q = f(t1);
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], m, col);
  }
  [[4.95, 6.6], [7.6, 9.2]].forEach(v => {
    ch(0, 0.66, v[0], v[1], 0.025, 'metal', DK);
    ch(0.05, 0.6, v[0] + 0.07, v[1] - 0.07, 0.045, 'vidrio', GL);
    ch(0, 0.75, v[0] - 0.14, v[0], 0.04, LAD, BL);
    ch(0, 0.75, v[1], v[1] + 0.24, 0.03, LAD, BL);
  });
  // soldier course at the overhang
  bx('frente', 2.5, 11.7, 4.1, 4.4, F, 0.04, LAD, BL);
  bx('izq', 1.5, B, 4.1, 4.4, L, 0.04, LAD, BL);
  ch(0, 1, 4.1, 4.4, 0.04, LAD, BL);

  // ---------- main facade windows ----------
  const g0 = 2.1, g1 = 3.75, s0 = 4.95, s1 = 6.6, t0 = 7.6, t1 = 9.25;
  // corner section
  win('frente', 2.3, 5.1, g0, g1, G, 3, {v: GD});
  win('frente', 3.0, 5.4, s0, s1, F, 4);
  win('frente', 3.0, 5.4, t0, t1, F, 2, {arc: 1});
  // second section
  win('frente', 6.6, 8.2, g0, g1, G, 2, {v: GD});
  win('frente', 8.8, 11.1, g0, g1, G, 4);
  win('frente', 7.0, 8.2, 5.35, s1, F, 2);
  win('frente', 8.8, 11.1, s0, s1, F, 2);
  win('frente', 6.9, 8.1, t0, t1, F, 1, {arc: 1});
  win('frente', 10.2, 11.1, t0 + 0.15, t1, F, 2);
  ventana('frente', 8.85, 9.75, 7.55, 9.15, 1.7, {vidrio: GD, marco: DK, nx: 2});
  baranda('frente', 8.7, 9.9, 7.5, F + 0.06, {alto: 0.85, color: DK, cada: 0.12});
  bx('frente', 8.6, 10.0, 7.3, 7.5, F, 0.08, LAD, BL);
  bx('frente', 8.6, 10.0, 9.3, 9.52, F, 0.05, LAD, BL);
  // entrance section
  win('frente', 11.95, 12.55, g0, g1, F, 1);
  win('frente', 12.85, 13.95, g0, g1, F, 2);
  win('frente', 12.05, 12.75, s0, s1, F, 1);
  win('frente', 13.15, 14.6, s0, s1, F, 2);
  win('frente', 15.05, 15.75, s0, s1, F, 2);
  win('frente', 12.9, 14.45, t0, t1, F, 2, {arc: 1});
  win('frente', 14.95, 15.7, t0, t1, F, 2);
  // right of entrance
  win('frente', 16.95, 18.95, g0, g1, F, 2);
  win('frente', 16.95, 18.95, s0, s1, F, 3);
  win('frente', 16.9, 18.0, t0, t1, F, 2);
  win('frente', 18.2, 18.95, t0, t1, F, 2);
  // right section
  win('frente', 19.5, 20.95, g0, g1, F, 2);
  win('frente', 21.5, 23.5, g0, g1, F, 3);
  win('frente', 19.5, 20.95, s0, s1, F, 3);
  win('frente', 21.5, 23.5, s0, s1, F, 3);
  win('frente', 19.55, 20.6, t0, t1, F, 1, {arc: 1});
  win('frente', 21.6, 23.5, t0, t1, F, 1, {arc: 1});
  // window guards on the ground floor
  baranda('frente', 8.85, 11.05, g0, G - 0.09, {alto: 1.6, color: DK, cada: 0.2});
  baranda('frente', 17.0, 18.9, g0, F - 0.09, {alto: 1.6, color: DK, cada: 0.2});
  baranda('frente', 19.55, 20.9, g0, F - 0.09, {alto: 1.6, color: DK, cada: 0.2});
  baranda('frente', 21.55, 23.45, g0, F - 0.09, {alto: 1.6, color: DK, cada: 0.2});

  // entrance recess
  caja(14.3, 16.5, 0, 1.05, 0.95, 2.0, 'concreto', 0xa08c7a);
  caja(14.3, 16.5, 0, 0.7, 0.7, 0.95, 'concreto', 0xa08c7a);
  caja(14.3, 16.5, 0, 0.35, F, 0.7, 'concreto', 0xa08c7a);
  ventana('frente', 14.95, 16.3, 1.05, 3.5, 2.0, {vidrio: GD, marco: DK, nx: 2, ny: 2});
  caja(14.45, 14.9, 1.05, 4.1, 1.0, 1.45, 'concreto', 0xc9bba8);
  caja(14.2, 14.32, 0, 1.7, 0.1 + 0.2, F, LAD, BL);
  caja(16.48, 16.62, 0, 1.7, 0.3, F, LAD, BL);
  bx('frente', 14.2, 16.6, 4.1, 4.25, F, 0.06, LAD, BL);
  aviso('frente', 13.5, 16.3, 4.3, 4.62, F - 0.03, 'TORRES DE SAN MARCO', {fondo: BR, tinta: 0x33261e});

  // slotted brick band along the base
  ranuras('frente', 2.0, 11.6, 0.95, 1.25, G);
  ranuras('frente', 11.8, 14.15, 0.95, 1.25, F);
  ranuras('frente', 16.7, 23.8, 0.95, 1.25, F);

  // shallow brick pilasters, gutters and downpipes
  [[12.65, 12.8], [14.55, 14.7]].forEach(v => bx('frente', v[0], v[1], 7.2, 9.75, F, 0.05, LAD, BL));
  bx('frente', 2.5, R, 9.8, 9.98, F, 0.1, 'metal', 0x3a2b24);
  ch(0, 1, 9.8, 9.98, 0.08, 'metal', 0x3a2b24);
  bx('izq', 1.5, B, 9.8, 9.98, L, 0.1, 'metal', 0x3a2b24);
  [6.05, 11.55].forEach(x => {
    bx('frente', x, x + 0.1, 4.0, 9.85, F, 0.1, 'metal', DK);
    bx('frente', x, x + 0.1, 0, 4.1, G, 0.1, 'metal', DK);
  });
  [16.7, 19.2, 23.75].forEach(x => bx('frente', x, x + 0.1, 0, 9.85, F, 0.1, 'metal', DK));

  // ---------- left facade (parking side) ----------
  win('izq', 12.8, 14.7, s0, s1, L, 4);
  win('izq', 11.35, 12.0, 5.5, s1, L, 2);
  win('izq', 8.85, 10.65, 5.5, s1, L, 3);
  win('izq', 7.3, 8.5, 5.5, s1, L, 2);
  win('izq', 5.75, 6.75, 4.7, s1, L, 2, {v: GD});
  win('izq', 1.5, 3.5, s0, s1, L, 3);
  win('izq', 12.75, 14.6, t0, t1, L, 2, {arc: 1});
  win('izq', 9.0, 10.7, 7.55, t1, L, 3);
  win('izq', 7.45, 8.6, 7.75, t1, L, 2);
  win('izq', 5.75, 6.7, 8.25, t1, L, 1, {arc: 1});
  win('izq', 1.5, 3.5, t0, 9.2, L, 3);
  ventana('izq', 11.05, 12.1, 7.55, 9.15, 2.8, {vidrio: GD, marco: DK, nx: 2});
  baranda('izq', 10.9, 12.25, 7.5, L + 0.06, {alto: 0.75, color: DK, cada: 0.12});
  bx('izq', 10.8, 12.35, 7.25, 7.5, L, 0.08, LAD, BL);
  bx('izq', 10.8, 12.35, 9.3, 9.52, L, 0.05, LAD, BL);
  [7.0, 5.6, 4.2].forEach(z => bx('izq', z, z + 0.1, 0, 9.85, L, 0.1, 'metal', DK));

  // garage recess under the overhang
  ventana('izq', 12.0, 14.2, 2.75, 3.85, 3.0, {vidrio: GD, marco: DK, nx: 6, ny: 3});
  pano('izq', 11.7, 14.9, 0, 2.3, 2.97, 'liso', 0x35241a);
  for (let z = 11.72; z < 14.8; z += 0.2) bx('izq', z, z + 0.12, 0.05, 2.25, 3.0, 0.08, 'liso', 0x9a6338);
  bx('izq', 11.5, 15.0, 2.3, 2.5, 3.0, 0.1, LAD, BL);

  // walled patio with green mesh fence
  caja(0.25, 0.5, 0, 2.3, 0.5, 11.4, LAD, BR);
  caja(0.5, L, 0, 2.3, 0.5, 0.8, LAD, BR);
  caja(0.5, L, 0, 2.3, 11.15, 11.4, LAD, BR);
  techo(0.5, L, 0.8, 11.15, 0.05, 'concreto', 0x8a857c);
  ranuras('izq', 0.8, 11.1, 0.75, 1.05, 0.25);
  bx('izq', 0.5, 11.4, 2.16, 2.3, 0.25, 0.04, LAD, BL);
  pano('izq', 0.6, 11.35, 2.3, 3.75, 0.42, 'liso', GREEN);
  pano('frente', 0.42, L, 2.3, 3.75, 0.68, 'liso', GREEN);
  baranda('izq', 0.55, 11.4, 2.3, 0.36, {alto: 1.75, color: DK, cada: 0.2});
  baranda('frente', 0.36, L, 2.3, 0.6, {alto: 1.75, color: DK, cada: 0.2});
  for (let i = 0; i < 6; i++){
    const z = 0.56 + i * 2.14;
    caja(0.32, 0.4, 2.3, 4.15, z, z + 0.08, 'metal', DK);
  }
  // driveway gate
  caja(0.28, 0.42, 0, 2.6, 11.4, 11.54, 'metal', 0x191919);
  caja(0.28, 0.42, 0, 2.6, 15.05, 15.19, 'metal', 0x191919);
  baranda('izq', 11.5, 15.1, 0, 0.36, {alto: 2.4, color: 0x191919, cada: 0.2});
  caja(0.32, 0.4, 1.15, 1.25, 11.5, 15.1, 'metal', 0x191919);

  // ---------- back ----------
  [[g0, g1], [s0, s1], [t0, t1]].forEach(v => {
    rejilla(2.2, 20.6, v[0], v[1], 6, 1, (a, b, y0, y1, i) => {
      const w = i % 2 ? 0.95 : 0.55;
      win('fondo', a + w, b - w, y0, y1, B, i % 2 ? 2 : 3);
    }, {margenX: 0, margenY: 0});
    win('fondo', 21.7, 23.2, v[0], v[1], NB, 2);
  });

  // ---------- roof ----------
  tejas([L, E, 2.2], [L, E, B], [3.6, T, 13.2], [3.6, T, 4.0]);
  tejas([L, E, 2.2], [11.7, E, 2.2], [11.7, T, 4.0], [3.6, T, 4.0]);
  tejas([11.7, E, F], [R, E, F], [R, T, 2.4], [11.7, T, 2.4]);
  tejas([L, E, B], [N, E, B], [N, T, 13.2], [3.6, T, 13.2]);
  tejas([N, E, NB], [R, E, NB], [R, T, 10.2], [N, T, 10.2]);
  cuad([R, E, F], [R, E, NB], [R, T, 10.2], [R, T, 2.4], LAD, BD);
  cuad([N, E, 10.2], [N, E, B], [N, T, 13.2], [N, T, 10.2], LAD, BR);
  cuad([11.7, E, F], [11.7, E, 2.2], [11.7, T, 4.0], [11.7, T, 2.4], LAD, BR);
  techo(3.6, R, 4.0, 10.2, T, 'liso', TJ2);
  techo(11.7, R, 2.4, 4.0, T, 'liso', TJ2);
  techo(3.6, N, 10.2, 13.2, T, 'liso', TJ2);

  // parapets with dentil courses
  caja(2.5, 11.7, E, 11.0, F, 0.7, LAD, BR);
  bx('frente', 2.5, 11.7, 10.85, 11.0, F, 0.08, LAD, BL);
  dentil('frente', 2.5, 11.7, 10.62, F);
  ch(0, 1, 10.85, 11.0, 0.05, LAD, BL);
  ch(0, 1, 10.62, 10.76, 0.04, LAD, BD);
  caja(L, 1.75, E, 11.0, 1.5, 3.7, LAD, BR);
  bx('izq', 1.5, 3.7, 10.85, 11.0, L, 0.08, LAD, BL);
  dentil('izq', 1.5, 3.7, 10.62, L);
  caja(L, 1.75, E, 10.8, 8.9, B, LAD, BR);
  bx('izq', 8.9, B, 10.66, 10.8, L, 0.08, LAD, BL);
  dentil('izq', 8.9, B, 10.42, L);
  baranda('izq', 8.9, B - 0.05, 10.8, 1.62, {alto: 0.55, color: DK, cada: 0.25});
  caja(18.8, 20.8, E, 10.95, F, 0.7, LAD, BR);
  caja(18.8, 19.0, E, 10.95, 0.7, 1.3, LAD, BR);
  bx('frente', 18.75, 20.8, 10.8, 10.95, F, 0.08, LAD, BL);
  dentil('frente', 18.8, 20.8, 10.55, F);

  // front dormers
  function buhF(a, b){
    const m = (a + b) / 2, z = 0.5, y = 11.85, k = 12.4;
    caja(a, b, E, y, z, 2.5, LAD, BR);
    cuad([a, y, z], [b, y, z], [m + 0.05, k, z], [m - 0.05, k, z], LAD, BL);
    cuad([a - 0.15, y - 0.06, z - 0.18], [m, k + 0.04, z - 0.18], [m, k + 0.04, 2.8], [a - 0.15, y - 0.06, 2.8], 'liso', TJ2);
    cuad([b + 0.15, y - 0.06, z - 0.18], [m, k + 0.04, z - 0.18], [m, k + 0.04, 2.8], [b + 0.15, y - 0.06, 2.8], 'liso', TJ2);
    cuad([a - 0.15, y - 0.16, z - 0.18], [m, k - 0.06, z - 0.18], [m, k + 0.04, z - 0.18], [a - 0.15, y - 0.06, z - 0.18], 'liso', DK);
    cuad([b + 0.15, y - 0.16, z - 0.18], [m, k - 0.06, z - 0.18], [m, k + 0.04, z - 0.18], [b + 0.15, y - 0.06, z - 0.18], 'liso', DK);
    ventana('frente', a + 0.15, b - 0.15, 10.2, 11.68, z, {vidrio: GL, marco: DK, nx: 2});
  }
  buhF(13.2, 15.1);
  buhF(16.4, 18.4);
  buhF(21.75, 23.6);

  // left dormer
  {
    const a = 6.75, b = 8.75, m = 7.75, x = 1.5, y = 11.85, k = 12.4;
    caja(x, 3.6, E, y, a, b, LAD, BR);
    cuad([x, y, a], [x, y, b], [x, k, m + 0.05], [x, k, m - 0.05], LAD, BL);
    [[a - 0.15], [b + 0.15]].forEach(v => {
      cuad([x - 0.18, y - 0.06, v[0]], [x - 0.18, k + 0.04, m], [3.9, k + 0.04, m], [3.9, y - 0.06, v[0]], 'liso', TJ2);
      cuad([x - 0.18, y - 0.16, v[0]], [x - 0.18, k - 0.06, m], [x - 0.18, k + 0.04, m], [x - 0.18, y - 0.06, v[0]], 'liso', DK);
    });
    ventana('izq', a + 0.15, b - 0.15, 10.25, 11.68, x, {vidrio: GL, marco: DK, nx: 3});
  }

  // chimneys
  function chim(x0, x1, z0, z1, yb){
    caja(x0, x1, yb, 12.75, z0, z1, LAD, BR);
    [11.95, 12.25, 12.55].forEach(y => caja(x0 - 0.07, x1 + 0.07, y, y + 0.14, z0 - 0.07, z1 + 0.07, LAD, BL));
    caja(x0 + 0.08, x1 - 0.08, 12.75, 12.98, z0 + 0.08, z1 - 0.08, 'liso', HOLE);
    caja(x0 - 0.14, x1 + 0.14, 12.98, 13.1, z0 - 0.14, z1 + 0.14, 'metal', DK);
    caja(x0 + 0.1, x1 - 0.1, 13.1, 13.2, z0 + 0.1, z1 - 0.1, 'metal', DK);
  }
  chim(20.8, 21.4, 0.22, 1.0, 7.9);
  for (let i = 0; i < 4; i++) caja(20.8, 21.4, 7.5 + i * 0.1, 7.6 + i * 0.1, 0.41 - i * 0.05, F, LAD, i % 2 ? BR : BD);
  chim(6.2, 7.0, 0.3, 1.1, 9.4);
  for (let i = 0; i < 5; i++) caja(6.3, 6.85, 7.3 + i * 0.12, 7.36 + i * 0.12, F - 0.06, F, LAD, BD);
  chim(1.22, 2.1, 4.6, 5.45, 5.1);
  for (let i = 0; i < 5; i++) caja(1.45 - i * 0.045, L, 4.5 + i * 0.12, 4.62 + i * 0.12, 4.6, 5.45, LAD, i % 2 ? BR : BD);
}
