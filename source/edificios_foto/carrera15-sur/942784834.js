export const medidas = { ancho: 20.5, fondo: 16.4, alto: 16.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa96b4c, BR2 = 0x8a4f38, BR3 = 0xb67a58, STONE = 0x7a6c57, CREAM = 0xd2ccbd;
  const DARK = 0x1c1d1f, GL = 0x56687a, GREEN = 0x1f6b3a, ROOF = 0x8d877d;
  const YS = 3.55, YR = 12.4, YP = 12.9;
  const B = 'ladrillo';

  // box attached to a wall face, projecting d outwards
  function pieza(c, a0, a1, y0, y1, p, d, mat, col){
    if (c === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, mat, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + d, mat, col);
    else if (c === 'izq') caja(p - d, p + 0.02, y0, y1, a0, a1, mat, col);
    else caja(p - 0.02, p + d, y0, y1, a0, a1, mat, col);
  }
  function vent(c, a0, a1, y0, y1, p, col){
    ventana(c, a0, a1, y0, y1, p, { vidrio: col, marco: DARK, grosor: 0.07, saliente: 0.06 });
    pieza(c, a0, a1, y0 + 0.32, y0 + 0.38, p, 0.055, 'metal', DARK);
    const m = (a0 + a1) / 2;
    pieza(c, m - 0.025, m + 0.025, y0, y0 + 0.34, p, 0.05, 'metal', DARK);
    pieza(c, a0 - 0.1, a1 + 0.1, y1, y1 + 0.2, p, 0.04, B, BR2);
    pieza(c, a0 - 0.08, a1 + 0.08, y0 - 0.12, y0, p, 0.07, B, BR2);
  }

  // ---------- GROUND FLOOR VOLUMES ----------
  caja(0.9, 10, 0, YS, 0.4, 13.4, B, BR);
  caja(1.5, 10, 0, YS, 13.4, 16.25, B, BR);
  caja(13.2, 20.45, 0, YS, 0.4, 16.25, B, BR);
  caja(10, 13.2, 0, 6.5, 1.3, 16.25, 'concreto', STONE);
  pano('der', 0.4, 1.3, 0, YS, 10.01, 'concreto', STONE);
  pano('izq', 0.4, 1.3, 0, YS, 13.19, 'concreto', STONE);

  // ---------- UPPER VOLUMES ----------
  caja(3.2, 10, YS, YR, 0, 16.25, B, BR);
  caja(13.2, 20.45, YS, YR, 0, 16.25, B, BR);
  caja(10, 13.2, 6.5, YR, 0.25, 16.25, B, BR);
  caja(0.5, 3.2, YS, YR, 2.6, 13.4, B, BR);
  caja(1.5, 3.2, YS, YR, 13.4, 16.25, B, BR);
  caja(0.95, 3.2, YS, YR, 0.55, 2.6, B, BR);

  // pale slab edge and soffits
  caja(3.2, 10, YS - 0.08, YS + 0.02, -0.04, 0.42, 'liso', CREAM);
  caja(13.2, 20.45, YS - 0.08, YS + 0.02, -0.04, 0.42, 'liso', CREAM);
  caja(0.46, 0.92, YS - 0.08, YS + 0.02, 2.6, 13.4, 'liso', CREAM);
  caja(10, 13.2, 6.42, 6.52, 0.22, 1.32, 'liso', CREAM);

  // dark joints on both sides of the central bay
  caja(10, 10.12, 6.5, YP, 0.18, 0.27, B, 0x4a3027);
  caja(13.08, 13.2, 6.5, YP, 0.18, 0.27, B, 0x4a3027);

  // ---------- PARAPETS AND ROOF DECK ----------
  techo(3.2, 20.25, 0.2, 16.05, YR + 0.02, 'concreto', ROOF);
  techo(0.7, 3.2, 2.6, 13.2, YR + 0.02, 'concreto', ROOF);
  caja(3.2, 10, YR, YP, 0, 0.22, B, BR);
  caja(10, 13.2, YR, YP, 0.25, 0.47, B, BR);
  caja(13.2, 20.45, YR, YP, 0, 0.22, B, BR);
  caja(20.23, 20.45, YR, YP, 0.22, 16.25, B, BR);
  caja(1.5, 20.23, YR, YP, 16.03, 16.25, B, BR);
  caja(0.5, 0.72, YR, YP, 2.6, 13.4, B, BR);
  caja(0.72, 1.72, YR, YP, 13.18, 13.4, B, BR);
  caja(1.5, 1.72, YR, YP, 13.4, 16.03, B, BR);

  // coping and dentil course
  const cop = [[3.2, 10, 0], [10.12, 13.08, 0.25], [13.2, 20.45, 0]];
  for (const [a, b, p] of cop) {
    pieza('frente', a, b, YP - 0.1, YP, p, 0.06, B, BR2);
    const n = Math.floor((b - a) / 0.3);
    for (let i = 0; i < n; i++) {
      const u = a + 0.08 + i * 0.3;
      pieza('frente', u, u + 0.14, YP - 0.24, YP - 0.1, p, 0.05, B, BR2);
    }
  }
  pieza('izq', 2.6, 13.4, YP - 0.1, YP, 0.5, 0.06, B, BR2);
  for (let i = 0; i < 35; i++) {
    const u = 2.7 + i * 0.3;
    pieza('izq', u, u + 0.14, YP - 0.24, YP - 0.1, 0.5, 0.05, B, BR2);
  }

  // toothed brick edges next to the corner bay
  for (let i = 0; i < 30; i++) {
    const y = YS + 0.1 + i * 0.3;
    caja(3.14, 3.34, y, y + 0.15, -0.05, 0.12, B, BR2);
    caja(0.44, 0.6, y, y + 0.15, 2.62, 2.82, B, BR2);
  }

  // ---------- FACETED CORNER BAY ----------
  const rows = [[4.5, 6.2], [7.3, 8.95], [10.05, 11.7]];
  const O = [[3.2, 0.1], [2.6, -0.5], [1.4, -0.5], [0.1, 0.8], [0.1, 2.0], [0.5, 2.6]];
  function muro(p, q, y0, y1, mat, col){
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
  }
  function anillo(y0, y1, col){
    for (let i = 0; i < O.length - 1; i++) muro(O[i], O[i + 1], y0, y1, B, col);
  }
  anillo(YS, rows[0][0], BR);
  anillo(rows[0][1], rows[1][0], BR);
  anillo(rows[1][1], rows[2][0], BR);
  anillo(rows[2][1], YP, BR);

  const W = [[2.15, -0.5], [1.4, -0.5], [0.1, 0.8], [0.1, 1.55]];
  const I = [[2.15, -0.4], [1.44, -0.4], [0.2, 0.84], [0.2, 1.55]];
  const F = [[2.15, -0.44], [1.424, -0.44], [0.16, 0.824], [0.16, 1.55]];
  const bayGlass = [0x87928f, 0x47678f, 0x74828a];
  rows.forEach(([y0, y1], r) => {
    muro(O[0], O[1], y0, y1, B, BR);
    muro(O[1], W[0], y0, y1, B, BR);
    muro(W[3], O[4], y0, y1, B, BR);
    muro(O[4], O[5], y0, y1, B, BR);
    muro(W[0], I[0], y0, y1, B, BR2);
    muro(W[3], I[3], y0, y1, B, BR2);
    for (let i = 0; i < 3; i++) {
      muro(I[i], I[i + 1], y0, y1, 'vidrio', bayGlass[r]);
      muro(F[i], F[i + 1], y0, y0 + 0.08, 'metal', DARK);
      muro(F[i], F[i + 1], y1 - 0.08, y1, 'metal', DARK);
      for (const y of [y0, y1]) {
        cuad([W[i][0], y, W[i][1]], [W[i + 1][0], y, W[i + 1][1]],
             [I[i + 1][0], y, I[i + 1][1]], [I[i][0], y, I[i][1]], B, BR2);
      }
      if (r === 1) {
        muro(F[i], F[i + 1], y1 - 0.42, y1 - 0.08, 'liso', 0x274f91);
        muro(F[i], F[i + 1], y0 + 0.08, y0 + 0.32, 'liso', 0xb9c8dc);
      }
    }
    caja(2.08, 2.15, y0, y1, -0.46, -0.38, 'metal', DARK);
    caja(1.92, 1.97, y0, y1, -0.45, -0.38, 'metal', DARK);
    caja(1.40, 1.45, y0, y1, -0.45, -0.39, 'metal', 0x4a4d50);
    caja(0.15, 0.21, y0, y1, 0.81, 0.86, 'metal', 0x4a4d50);
    caja(0.14, 0.22, y0, y1, 1.48, 1.55, 'metal', DARK);
  });
  aviso('frente', 1.5, 1.9, 7.75, 8.45, -0.42, 'AU PAIR', { fondo: 0xdfe6ee, tinta: 0x274f91 });

  // bay soffit and top
  for (const [y, mat, col] of [[YS, 'liso', CREAM], [YP, 'concreto', ROOF]]) {
    cuad([3.2, y, 0.1], [2.6, y, -0.5], [1.4, y, -0.5], [0.1, y, 0.8], mat, col);
    cuad([0.1, y, 0.8], [0.1, y, 2.0], [0.5, y, 2.6], [3.2, y, 2.6], mat, col);
    cuad([3.2, y, 0.1], [0.1, y, 0.8], [1.65, y, 1.7], [3.2, y, 2.6], mat, col);
  }
  for (let i = 0; i < O.length - 1; i++) muro(O[i], O[i + 1], YS - 0.08, YS, 'liso', CREAM);
  pano('fondo', 0.5, 3.2, YR, YP, 2.61, B, BR);
  // cameras on the corner
  caja(1.0, 1.05, YP, YP + 0.4, 0.4, 0.45, 'metal', 0x55585a);
  caja(0.85, 1.2, YP + 0.35, YP + 0.48, 0.36, 0.49, 'metal', 0xc8c8c4);

  // ---------- MAIN FACADE WINDOWS ----------
  const cols = [[3.5, 5.15], [5.65, 7.25], [7.8, 9.4], [13.8, 15.3], [15.95, 17.45], [18.1, 19.7]];
  const tint = [
    [0x8d9488, 0x5b625c, 0x4a524e, 0x53636b, 0x48504b, 0x4d5550],
    [0x5f7da3, 0x8f979c, 0x858e95, 0x6d6a60, 0x6b675e, 0x74695c],
    [0x67747d, 0x5b6a80, 0x9aa1a4, 0x8d98a0, 0x4b6a9a, 0x4a6aa0]
  ];
  rows.forEach(([y0, y1], r) => {
    cols.forEach(([a, b], i) => vent('frente', a, b, y0, y1, 0, tint[r][i]));
  });
  vent('frente', 10.8, 12.4, rows[1][0], rows[1][1], 0.25, 0x55657c);
  vent('frente', 10.8, 12.4, rows[2][0], rows[2][1], 0.25, 0x4d607d);
  ventana('frente', 10.85, 12.4, 4.25, 5.95, 1.3, { vidrio: 0x46524f, marco: DARK });
  pieza('frente', 10.85, 12.4, 4.57, 4.63, 1.3, 0.055, 'metal', DARK);

  // notices on the glass
  aviso('frente', 3.62, 5.03, 8.35, 8.83, -0.055, 'AU PAIR', { fondo: 0x2d5796, tinta: 0xffffff });
  aviso('frente', 6.1, 6.85, 10.75, 11.15, -0.055, 'SE VENDE', { fondo: 0xe9e4e2, tinta: 0xc23a35 });
  aviso('frente', 8.2, 9.05, 5.35, 5.85, -0.055, 'SE ARRIENDA', { fondo: 0xe9e4e2, tinta: 0xc23a35 });
  aviso('frente', 14.15, 14.95, 5.0, 6.0, -0.055, 'ARRIENDA', { fondo: 0xb9d3e4, tinta: 0xb8403a });
  aviso('frente', 11.25, 12.05, 4.8, 5.75, 1.245, 'ARRIENDA', { fondo: 0xb9d3e4, tinta: 0xb8403a });

  // ---------- LEFT FACADE WINDOWS ----------
  const colsI = [[3.6, 5.2], [7.0, 8.6], [10.6, 12.2]];
  rows.forEach(([y0, y1], r) => {
    colsI.forEach(([a, b], i) => vent('izq', a, b, y0, y1, 0.5, (r + i) % 2 ? 0x74838c : 0x62727e));
    vent('izq', 14.1, 15.5, y0, y1, 1.5, 0x687780);
  });
  aviso('izq', 3.8, 5.0, 7.95, 8.6, 0.445, 'AU PAIR', { fondo: 0x2d5796, tinta: 0xffffff });

  // ---------- GROUND FLOOR, MAIN STREET ----------
  const G = 0.4;
  // dark shop at the left
  ventana('frente', 3.8, 5.35, 0.08, 3.3, G, { vidrio: 0x3a3b40, marco: DARK, nx: 2, ny: 2 });
  pano('frente', 4.68, 5.25, 0.2, 1.6, G - 0.05, 'liso', 0xb9bab4);
  // Servientrega
  ventana('frente', 6.0, 7.4, 0.08, 2.95, G, { vidrio: 0x2e3a36, marco: DARK, nx: 2 });
  pieza('frente', 6.68, 7.32, 0.15, 2.3, G, 0.05, 'metal', 0x234a37);
  ventana('frente', 6.78, 7.22, 0.9, 2.15, G - 0.05, { vidrio: 0x3c4a47, marco: 0x234a37, grosor: 0.04, saliente: 0.03 });
  caja(5.5, 8.0, 2.9, 3.47, 0.22, 0.42, 'liso', GREEN);
  aviso('frente', 5.5, 8.0, 2.9, 3.47, 0.21, 'SERVIENTREGA', { fondo: GREEN, tinta: 0xffffff });
  ventana('frente', 8.0, 9.85, 0.3, 3.3, G, { vidrio: 0x34423e, marco: DARK });
  for (let i = 1; i < 11; i++) {
    const u = 8.0 + i * 0.168;
    caja(u - 0.012, u + 0.012, 0.3, 2.7, G - 0.075, G + 0.01, 'metal', 0xb5b8ae);
  }
  for (const y of [0.7, 1.35, 2.0, 2.68])
    caja(8.0, 9.85, y, y + 0.03, G - 0.08, G + 0.01, 'metal', 0xb5b8ae);

  // building entrance in the stone recess
  caja(10, 13.2, 0, 0.1, 0.45, 1.32, 'concreto', 0x5c5850);
  pieza('frente', 10.8, 12.4, 0.1, 3.45, 1.3, 0.06, 'metal', 0x222326);
  aviso('frente', 10.9, 12.3, 2.75, 3.35, 1.23, 'Silmika', { fondo: 0x2b2c2f, tinta: 0xc9c9c5 });
  aviso('frente', 11.2, 12.0, 2.48, 2.74, 1.23, '74-15', { fondo: 0x2b2c2f, tinta: 0xc9c9c5 });
  caja(11.58, 11.62, 0.1, 2.45, 1.2, 1.26, 'metal', 0x0f1012);
  for (let i = 0; i < 4; i++) {
    const y = 0.45 + i * 0.48;
    pano('frente', 11.0, 11.5, y, y + 0.27, 1.23, 'vidrio', 0x69757a);
    pano('frente', 11.7, 12.2, y, y + 0.27, 1.23, 'vidrio', 0x69757a);
  }
  caja(11.52, 11.56, 0.9, 1.6, 1.17, 1.26, 'metal', 0xb8b8b4);

  // Manizales Naturismo
  caja(13.2, 16.65, 2.75, 3.47, 0.2, 0.42, 'liso', 0x9c8c70);
  aviso('frente', 13.2, 16.65, 2.75, 3.47, 0.19, 'Manizales Naturismo', { fondo: 0x9c8c70, tinta: 0xf5f2e6 });
  ventana('frente', 13.3, 14.95, 0.3, 2.72, G, { vidrio: 0x554c3e, marco: DARK });
  for (let i = 0; i < 16; i++) {
    const y = 0.4 + i * 0.14;
    caja(13.37, 14.88, y, y + 0.075, G - 0.05, G + 0.01, 'metal', 0xa8977a);
  }
  ventana('frente', 15.5, 16.5, 0.08, 2.72, G, { vidrio: 0x3b3a36, marco: DARK });
  for (let i = 1; i < 7; i++) {
    const u = 15.5 + i / 7;
    caja(u - 0.012, u + 0.012, 0.15, 2.2, G - 0.07, G + 0.01, 'metal', 0xc2b89c);
  }
  for (const y of [0.6, 1.1, 1.6, 2.18])
    caja(15.5, 16.5, y, y + 0.03, G - 0.075, G + 0.01, 'metal', 0xc2b89c);

  // Blonde
  caja(16.8, 20.3, 2.8, 3.47, 0.2, 0.42, 'liso', 0x242325);
  aviso('frente', 16.8, 20.3, 2.8, 3.47, 0.19, 'BLONDE', { fondo: 0x242325, tinta: 0xb7a98c });
  ventana('frente', 17.15, 18.2, 0.08, 2.76, G, { vidrio: 0x4b5355, marco: DARK });
  ventana('frente', 18.2, 19.95, 0.08, 2.76, G, { vidrio: 0x7d8787, marco: DARK, nx: 2 });

  // plinth on the piers
  for (const [a, b] of [[0.9, 3.8], [5.35, 6.0], [7.4, 8.0], [14.95, 15.5], [16.5, 17.15], [19.95, 20.45]])
    pieza('frente', a, b, 0, 0.25, G, 0.04, 'concreto', 0x6b5a4e);

  // ---------- GROUND FLOOR, LEFT STREET ----------
  const L = 0.9;
  const shops = [
    [2.9, 5.7, 'SERVIENTREGA', GREEN, 0xffffff, 0x4a5552],
    [6.3, 9.1, 'Agua de C.', 0x5a3425, 0xe8c878, 0x4b4640],
    [9.7, 12.7, 'oferta', 0x6fa046, 0x1d3d1c, 0x40474a]
  ];
  shops.forEach(([a, b, t, f, k, g], i) => {
    ventana('izq', a, b, 0.1, 2.72, L, { vidrio: g, marco: DARK, nx: 3 });
    caja(0.7, 0.92, 2.75, 3.47, a - 0.1, b + 0.1, 'liso', f);
    aviso('izq', a - 0.1, b + 0.1, 2.75, 3.47, 0.69, t, { fondo: f, tinta: k });
    if (i === 0) for (let j = 1; j < 18; j++) {
      const u = a + (b - a) * j / 18;
      caja(L - 0.07, L + 0.01, 0.15, 2.65, u - 0.012, u + 0.012, 'metal', 0xb5b8ae);
    }
  });
  // rear gate in the recessed strip
  pieza('izq', 13.7, 16.0, 0, 2.9, 1.5, 0.05, 'metal', 0x2a2724);
  for (let i = 0; i < 9; i++) {
    const u = 13.85 + i * 0.25;
    pieza('izq', u, u + 0.04, 0.1, 2.8, 1.5, 0.09, 'metal', 0x6a5a48);
  }

  // ---------- SET-BACK ATTIC ----------
  const YA = 15.1;
  caja(4.2, 18.8, YR, YA, 2.0, 14, B, BR);
  caja(2.6, 4.2, YR, YA, 3.6, 14, B, BR);
  muro([4.2, 2.0], [2.6, 3.6], YR, YA, B, BR3);
  cuad([4.2, YA, 2.0], [2.6, YA, 3.6], [3.4, YA, 3.6], [4.2, YA, 3.6], 'concreto', ROOF);
  techo(4.2, 18.7, 2.15, 13.9, YA + 0.02, 'concreto', ROOF);
  techo(2.75, 4.2, 3.7, 13.9, YA + 0.02, 'concreto', ROOF);
  caja(18.8, 19.6, YR, 14.3, 2.0, 12, B, BR);
  caja(19.6, 20.23, YR, 13.4, 0.6, 1.6, B, BR);
  // pointed brick fins along the front
  for (const x of [6.6, 8.8, 11.0, 13.2, 15.5]) {
    const h = YA + 0.12;
    muro([x - 0.7, 2.0], [x, 1.3], YR, h, B, BR3);
    muro([x, 1.3], [x + 0.7, 2.0], YR, h, B, BR2);
    muro([x - 0.7, 2.0], [x + 0.7, 2.0], YA, h, B, BR);
    cuad([x - 0.7, h, 2.0], [x, h, 1.3], [x + 0.7, h, 2.0], [x, h, 2.0], B, BR2);
  }
  // attic windows
  for (const [a, b] of [[4.6, 6.0], [7.6, 9.0], [10.8, 12.2]])
    ventana('izq', a, b, 13.3, 14.4, 2.6, { vidrio: 0x5d6c77, marco: DARK, nx: 2 });
  for (const x of [7.7, 9.9, 12.1, 14.35])
    ventana('frente', x - 0.35, x + 0.35, 13.3, 14.4, 2.0, { vidrio: 0x5d6c77, marco: DARK });
  // stair head, water tank housing and vents
  caja(8.2, 11.4, YA, 16.1, 8.6, 12, B, BR);
  techo(8.2, 11.4, 8.6, 12, 16.12, 'concreto', ROOF);
  caja(4.0, 4.5, YA, 15.8, 9.4, 9.9, B, BR2);
  caja(4.0, 4.5, YA, 15.8, 12.6, 13.1, B, BR2);
  caja(0.75, 1.15, YR, 13.6, 11.4, 11.8, B, BR2);
  caja(0.75, 1.15, YR, 13.6, 12.4, 12.8, B, BR2);

  // ---------- BACK (inferred) ----------
  rows.forEach(([y0, y1]) => {
    for (const a of [3.2, 6.6, 10.9, 14.6, 17.6])
      ventana('fondo', a, a + 1.4, y0 + 0.2, y1, 16.25, { vidrio: 0x5f6d76, marco: DARK, nx: 2 });
  });
  pieza('fondo', 10.9, 12.1, 0, 2.3, 16.25, 0.04, 'metal', 0x3a3a3a);
}
