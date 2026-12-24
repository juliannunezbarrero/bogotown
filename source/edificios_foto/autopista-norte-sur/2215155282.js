export const medidas = { ancho: 10.8, fondo: 20.3, alto: 8.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x989da5, GRIS2 = 0x838992, LOSA = 0xa3a8ae, MARCO = 0x2b2e31;
  const LONA = 0x474d44, BLANCO = 0xd2d4d3, OSC = 0x17191c, LAD = 0xa0644a;
  const zb = 20.1, zm = 10;
  // slanted right-hand party wall, just inside the lot line
  const xr = z => 10.72 - 0.1188 * z;

  // volume with a slanted right side
  function prisma(x0, z0, z1, y0, y1, yt, mat, col, colTecho){
    pano('frente', x0, xr(z0), y0, y1, z0, mat, col);
    pano('fondo', x0, xr(z1), y0, y1, z1, mat, col);
    pano('izq', z0, z1, y0, y1, x0, mat, col);
    cuad([xr(z0), y0, z0], [xr(z1), y0, z1], [xr(z1), y1, z1], [xr(z0), y1, z0], mat, col);
    cuad([x0, yt, z0], [x0, yt, z1], [xr(z1), yt, z1], [xr(z0), yt, z0], 'concreto', colTecho);
  }

  // ---------- MASSING ----------
  // ground floor, right of the garage
  prisma(3.5, 0.55, 3.5, 0, 4.3, 4.3, 'liso', GRIS, GRIS2);
  // ground floor behind the garage recess
  prisma(0, 3.5, zm, 0, 4.3, 4.3, 'concreto', GRIS, GRIS2);
  // left pier / party wall
  caja(0, 0.45, 0, 4.3, 0.35, 3.5, 'liso', GRIS);
  // upper floor with low side parapets
  prisma(0, 0.3, zm, 4.3, 7.8, 7.5, 'concreto', GRIS, 0x777a7b);
  // exposed brick at the top of the right side
  cuad([xr(0.5) + 0.02, 6.3, 0.5], [xr(zm) + 0.02, 6.3, zm], [xr(zm) + 0.02, 7.8, zm], [xr(0.5) + 0.02, 7.8, 0.5], 'ladrillo', LAD);

  // rear shed, lower, with a sheet-metal roof
  const yA = 6.6, yB = 5.6;
  cuad([0, 0, zm], [0, 0, zb], [0, yB, zb], [0, yA, zm], 'concreto', GRIS2);
  cuad([xr(zm), 0, zm], [xr(zb), 0, zb], [xr(zb), yB, zb], [xr(zm), yA, zm], 'ladrillo', LAD);
  pano('fondo', 0, xr(zb), 0, yB, zb, 'concreto', GRIS2);
  cuad([0, yA, zm], [0, yB, zb], [xr(zb), yB, zb], [xr(zm), yA, zm], 'metal', 0x8b9092);
  for (let i = 1; i < 20; i++){
    const f = i / 20, a = f * xr(zm), b = f * xr(zb);
    const luz = i === 5 || i === 14;
    const w = luz ? 0.32 : 0.05;
    cuad([a - w, yA + 0.02, zm], [b - w, yB + 0.02, zb], [b + w, yB + 0.02, zb], [a + w, yA + 0.02, zm],
      'liso', luz ? 0xc3cbc8 : 0x6f7476);
  }

  // ---------- GARAGE RECESS ----------
  caja(0.45, 3.5, 4.05, 4.3, 0.35, 3.5, 'liso', GRIS);
  cuad([0.45, 4.05, 0.35], [3.5, 4.05, 0.35], [3.5, 4.05, 3.5], [0.45, 4.05, 3.5], 'liso', 0x3b3f44);
  pano('frente', 0.45, 3.5, 0, 4.05, 3.48, 'liso', OSC);
  cuad([0.46, 0, 0.55], [0.46, 0, 3.48], [0.46, 4.05, 3.48], [0.46, 4.05, 0.55], 'liso', 0x24272b);
  cuad([3.49, 0, 0.55], [3.49, 0, 3.48], [3.49, 4.05, 3.48], [3.49, 4.05, 0.55], 'liso', 0x4a4f56);
  techo(0.45, 3.5, 0.35, 3.48, 0.02, 'concreto', 0x4c5d70);
  caja(0.45, 0.52, 0, 4.05, 0.38, 0.5, 'metal', 0x55595d);
  caja(0.52, 3.5, 3.97, 4.05, 0.38, 0.5, 'metal', 0x55595d);
  // corrugated gate leaf, folded inwards on the right
  const hoja = (s, y, o) => [3.46 - 0.75 * s - 0.92 * o, y, 0.42 + 1.8 * s - 0.385 * o];
  cuad(hoja(0, 0.02, 0), hoja(1, 0.02, 0), hoja(1, 3.97, 0), hoja(0, 3.97, 0), 'metal', 0xc3c7c9);
  for (let i = 0; i < 13; i++){
    const s = (i + 0.3) / 13, e = s + 0.028;
    cuad(hoja(s, 0.02, 0.012), hoja(e, 0.02, 0.012), hoja(e, 3.97, 0.012), hoja(s, 3.97, 0.012), 'liso', 0x8f9599);
  }
  const trazos = [
    [0.1, 0.9, 0.35, 2.1], [0.35, 2.1, 0.5, 1.0], [0.5, 1.0, 0.7, 2.2], [0.15, 1.5, 0.8, 1.7],
    [0.7, 2.2, 0.85, 1.1], [0.25, 0.8, 0.6, 1.3], [0.2, 2.0, 0.55, 1.75], [0.6, 1.3, 0.9, 1.9]
  ];
  trazos.forEach((t, i) => {
    cuad(hoja(t[0], t[1], 0.025 + i * 0.001), hoja(t[0] + 0.06, t[1], 0.025 + i * 0.001),
      hoja(t[2] + 0.06, t[3], 0.025 + i * 0.001), hoja(t[2], t[3], 0.025 + i * 0.001), 'liso', i % 3 === 1 ? 0x4f7a5a : 0x1f2624);
  });

  // ---------- GROUND FLOOR FACADE ----------
  const muro = (a, b, y0, y1) => caja(a, b, y0, y1, 0.35, 0.56, 'liso', GRIS);
  muro(3.5, 4.55, 0, 4.3);
  muro(4.55, 5.36, 2.15, 4.3);
  muro(5.36, 5.7, 0, 4.3);
  muro(5.7, 10.1, 2.95, 4.3);
  muro(7.8, 7.95, 0, 2.95);
  muro(10.1, 10.68, 0, 4.3);
  // darker painted base
  [[0, 0.45], [3.5, 4.55], [5.36, 5.7], [10.1, 10.68]].forEach(r =>
    pano('frente', r[0], r[1], 0, 1.7, 0.342, 'liso', GRIS2));

  // meter cabinet
  caja(3.66, 4.3, 1.35, 2.08, 0.28, 0.35, 'liso', 0xc9c8c0);
  rejilla(3.69, 4.27, 1.39, 2.04, 4, 2, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.274, 'liso', 0x85898a);
    pano('frente', a0 + 0.03, a1 - 0.03, y0 + 0.12, y1 - 0.05, 0.268, 'liso', 0x3c4144);
  }, {margenX: 0.02, margenY: 0.03});
  pano('frente', 3.58, 3.82, 3.0, 3.1, 0.34, 'liso', 0x3a3d40);

  // white pedestrian door
  pano('frente', 4.55, 5.36, 0, 2.15, 0.53, 'metal', BLANCO);
  caja(4.55, 4.6, 0, 2.15, 0.45, 0.55, 'metal', 0xb2b6b7);
  caja(5.31, 5.36, 0, 2.15, 0.45, 0.55, 'metal', 0xb2b6b7);
  caja(4.6, 5.31, 2.1, 2.15, 0.45, 0.55, 'metal', 0xb2b6b7);
  caja(5.2, 5.25, 0.98, 1.12, 0.48, 0.54, 'metal', 0x44484a);
  cuad([4.95, 1.38, 0.52], [5.2, 1.63, 0.52], [4.95, 1.88, 0.52], [4.7, 1.63, 0.52], 'liso', 0xb9c93b);
  cuad([4.95, 1.5, 0.514], [5.04, 1.63, 0.514], [4.95, 1.76, 0.514], [4.86, 1.63, 0.514], 'liso', 0x2a2d22);

  // two roller shutters
  [[5.7, 7.8], [7.95, 10.1]].forEach(r => {
    const a = r[0], b = r[1];
    pano('frente', a, b, 0, 2.95, 0.53, 'metal', 0xc9cbca);
    for (let i = 1; i < 27; i++) pano('frente', a + 0.05, b - 0.05, i * 0.108, i * 0.108 + 0.022, 0.524, 'liso', 0x9a9e9f);
    caja(a, a + 0.05, 0, 2.95, 0.47, 0.55, 'metal', 0x9ea3a6);
    caja(b - 0.05, b, 0, 2.95, 0.47, 0.55, 'metal', 0x9ea3a6);
    caja(a + 0.05, b - 0.05, 0, 0.09, 0.48, 0.55, 'metal', 0x7f8588);
  });

  // graffiti: outlined, slanted block letters
  function graf(a, b, y0, y1, n, color, luz){
    const w = (b - a) / n;
    for (let i = 0; i < n; i++){
      const x = a + i * w, k = i % 2 ? 0.09 : -0.07, d = i * 0.0006;
      const q = (m, z, c) => cuad([x + m, y0 + m + k, z], [x + w * 1.05 - m, y0 + m - k, z],
        [x + w * 1.05 - m + k, y1 - m + k, z], [x + m + k, y1 - m - k, z], 'liso', c);
      q(0, 0.516 - d, 0x1d2022);
      q(0.05, 0.510 - d, color);
      cuad([x + w * 0.3, y0 + 0.28, 0.503], [x + w * 0.45, y0 + 0.28, 0.503],
        [x + w * 0.7, y1 - 0.25, 0.503], [x + w * 0.52, y1 - 0.25, 0.503], 'liso', 0x1d2022);
      cuad([x + w * 0.2, y1 - 0.3, 0.502], [x + w * 0.42, y1 - 0.27, 0.502],
        [x + w * 0.42, y1 - 0.2, 0.502], [x + w * 0.2, y1 - 0.22, 0.502], 'liso', luz);
    }
  }
  graf(5.85, 7.6, 0.85, 1.95, 5, 0x8fa67c, 0xc4d3b0);
  graf(8.05, 9.9, 1.05, 2.2, 5, 0x77788f, 0xb4b5c6);

  // ---------- JACUZZI SHOP SIGN (projecting box) ----------
  const sx0 = 5.6, sx1 = 10.2, sz = -0.6;
  caja(sx0, sx1, 2.95, 4.5, sz, 0.35, 'liso', 0x223a78);
  cuad([sx0, 2.95, sz], [sx1, 2.95, sz], [sx1, 2.95, 0.35], [sx0, 2.95, 0.35], 'liso', 0x2a2d33);
  aviso('frente', sx0, sx1, 4.22, 4.5, sz - 0.01, 'JACUZZIFIBRAS', {fondo: 0x25386b, tinta: 0xe8ecef});
  aviso('frente', sx0, sx1, 3.72, 4.22, sz - 0.01, 'JACUZZIS TINAS', {fondo: 0xe3ebee, tinta: 0x2592c4});
  aviso('frente', sx0, sx1, 3.23, 3.72, sz - 0.01, 'SAUNAS TURCOS', {fondo: 0xe3ebee, tinta: 0xc92f2b});
  aviso('frente', sx0, sx1, 2.95, 3.23, sz - 0.01, '311 527 25 53 - 310 852 52 88', {fondo: 0x1f3f8f, tinta: 0xffffff});
  // vertical lettering on both ends of the box
  [['izq', sx0 - 0.01], ['der', sx1 + 0.01]].forEach(c => {
    [['TINAS', -0.6, -0.14, 0x47b56a], ['SAUNAS', -0.14, 0.33, 0xd8453a]].forEach(p => {
      const n = p[0].length, h = 1.55 / n;
      for (let i = 0; i < n; i++)
        aviso(c[0], p[1], p[2], 4.5 - (i + 1) * h, 4.5 - i * h, c[1], p[0][i], {fondo: 0x1b1d26, tinta: p[3]});
    });
  });

  // ---------- UPPER FLOOR FACADE ----------
  // projecting slab band
  caja(0, 10.7, 4.3, 4.75, -0.05, 0.35, 'liso', LOSA);
  cuad([0, 4.3, -0.05], [10.7, 4.3, -0.05], [10.68, 4.3, 0.36], [0, 4.3, 0.36], 'liso', 0x666b72);
  // end piers and top band
  caja(0, 0.25, 4.75, 7.0, 0, 0.32, 'liso', GRIS);
  caja(10.42, 10.7, 4.75, 7.0, 0, 0.32, 'liso', GRIS);
  caja(0, 10.65, 7.0, 8.35, 0, 0.5, 'liso', GRIS);
  caja(0, 10.65, 8.35, 8.41, -0.04, 0.54, 'concreto', 0x7d8286);
  cuad([0.25, 7.0, 0], [10.42, 7.0, 0], [10.42, 7.0, 0.32], [0.25, 7.0, 0.32], 'liso', 0x5d6268);

  // ribbon glazing: three pairs of panes with thick posts, narrow end lights
  const op = {marco: MARCO, grosor: 0.05, saliente: 0.05};
  const panes = [
    [0.25, 0.52, 0x4a555b], [0.6, 2.3, 0x59666d], [2.3, 4.05, 0x4f5b61],
    [4.17, 5.53, 0x87939a], [5.53, 6.9, 0x929da2],
    [7.02, 8.65, 0x929da2], [8.65, 10.15, 0x8a969c], [10.23, 10.42, 0x4a555b]
  ];
  panes.forEach(v => ventana('frente', v[0], v[1], 4.75, 7.0, 0.24,
    {vidrio: v[2], marco: op.marco, grosor: op.grosor, saliente: op.saliente}));
  [[0.52, 0.6], [4.05, 4.17], [6.9, 7.02], [10.15, 10.23]].forEach(p =>
    caja(p[0], p[1], 4.75, 7.0, 0.1, 0.32, 'metal', MARCO));
  pano('frente', 0.25, 10.42, 4.75, 7.0, 0.27, 'liso', 0x32373b);
  caja(0.25, 10.42, 4.75, 4.82, 0.12, 0.3, 'metal', MARCO);

  // ---------- AJUSTEV BANNER ----------
  const bz = -0.14;
  caja(0.85, 10.0, 6.93, 8.45, bz, 0.02, 'liso', LONA);
  cuad([0.85, 6.93, bz], [10.0, 6.93, bz], [10.0, 6.93, 0.02], [0.85, 6.93, 0.02], 'liso', 0x2f332d);
  // soft creases in the canvas
  for (let i = 0; i < 9; i++){
    const x = 1.0 + i * 0.44, y = 8.3 - (i % 3) * 0.13;
    cuad([x, y, bz - 0.004], [x + 0.9, y - 0.2, bz - 0.004], [x + 0.9, y - 0.225, bz - 0.004], [x, y - 0.04, bz - 0.004],
      'liso', i % 2 ? 0x3d433b : 0x525950);
  }
  pano('frente', 0.85, 10.0, 6.98, 7.0, bz - 0.005, 'liso', 0x363b34);
  // diamond logo with a car
  const lx = 5.35, ly = 7.7;
  const rombo = (r, z, c) => cuad([lx, ly - r, z], [lx + r, ly, z], [lx, ly + r, z], [lx - r, ly, z], 'liso', c);
  rombo(0.52, bz - 0.01, 0xe6e8e4);
  rombo(0.38, bz - 0.016, LONA);
  rombo(0.33, bz - 0.022, 0xe6e8e4);
  pano('frente', lx - 0.2, lx + 0.2, ly - 0.1, ly + 0.02, bz - 0.028, 'liso', LONA);
  cuad([lx - 0.15, ly + 0.02, bz - 0.028], [lx + 0.15, ly + 0.02, bz - 0.028],
    [lx + 0.09, ly + 0.13, bz - 0.028], [lx - 0.09, ly + 0.13, bz - 0.028], 'liso', LONA);
  pano('frente', lx - 0.16, lx - 0.08, ly - 0.15, ly - 0.1, bz - 0.028, 'liso', LONA);
  pano('frente', lx + 0.08, lx + 0.16, ly - 0.15, ly - 0.1, bz - 0.028, 'liso', LONA);
  aviso('frente', 5.95, 7.95, 7.62, 8.08, bz - 0.01, 'AJUSTEV', {fondo: LONA, tinta: 0xe9ebe7});
  aviso('frente', 5.95, 7.95, 7.44, 7.61, bz - 0.01, 'Asesorías Jurídicas y Técnicas', {fondo: LONA, tinta: 0xd5d8d2});
  aviso('frente', 6.95, 7.95, 7.22, 7.42, bz - 0.01, 'Más que autos', {fondo: LONA, tinta: 0xd5d8d2});

  // ---------- ROOF AND REAR ----------
  caja(0, 0.15, 7.5, 7.88, 0.5, zm, 'concreto', 0x858a8d);
  caja(0, xr(zm), 7.5, 7.88, zm - 0.15, zm, 'concreto', 0x858a8d);
  caja(6.4, 7.6, 7.5, 7.95, 6.6, 7.8, 'concreto', 0x8c9092);
  ventana('fondo', 1.2, 3.0, 6.75, 7.35, zm, {vidrio: 0x5b686e, marco: MARCO, nx: 3});
  ventana('fondo', 5.4, 7.2, 6.75, 7.35, zm, {vidrio: 0x5b686e, marco: MARCO, nx: 3});
  ventana('fondo', 0.9, 2.9, 3.4, 4.5, zb, {vidrio: 0x5b686e, marco: MARCO, nx: 3});
  ventana('fondo', 5.2, 7.2, 3.4, 4.5, zb, {vidrio: 0x5b686e, marco: MARCO, nx: 3});
  pano('fondo', 3.6, 4.5, 0, 2.1, zb + 0.02, 'metal', 0x6d7376);
}
