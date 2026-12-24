export const medidas = { ancho: 27.1, fondo: 13.6, alto: 16.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8b7d66, BRICK2 = 0x7f725d, WHITE = 0xc9cbcd, STEEL = 0x9da2a8, DARK = 0x24262a;
  const PURPLE = 0x5b4f9a, LILAC = 0x9a90bd, GLASS = 0x222a35, SOFFIT = 0xb9bab8;
  const CORTEN = 0x5e3527, ROOF = 0x77756f, AWN = 0x77706a, CANOPY = 0x4a4643;
  const GREENS = [0x3f5f2c, 0x557a38, 0x2f4d26, 0x6d8450];

  // L-shaped slab following the lot
  function vol(x0, x1, y0, y1, z0, mat, col){
    caja(x0, x1, y0, y1, z0, 8.9, mat, col);
    caja(20.35, x1, y0, y1, 8.9, 13.5, mat, col);
  }
  function lamas(a0, a1, y0, y1, z, paso, col){
    pano('frente', a0, a1, y0, y1, z - 0.01, 'metal', 0x4b4e52);
    const n = Math.floor((y1 - y0) / paso);
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++)
      caja(a0, a1, y0 + i * h, y0 + (i + 0.55) * h, z - 0.06, z, 'metal', col);
  }
  function disco(cx, cy, z, rx, ry, col, grosor){
    const N = 24, P = [];
    for (let i = 0; i <= N; i++){
      const a = i / N * Math.PI * 2;
      P.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    for (let i = 0; i < N; i += 2)
      cuad([cx, cy, z], [P[i][0], P[i][1], z], [P[i+1][0], P[i+1][1], z], [P[i+2][0], P[i+2][1], z], 'liso', col);
    if (grosor) for (let i = 0; i < N; i++)
      cuad([P[i][0], P[i][1], z], [P[i+1][0], P[i+1][1], z], [P[i+1][0], P[i+1][1], z + grosor], [P[i][0], P[i][1], z + grosor], 'liso', col);
  }
  function plantas(x0, x1, y, z0, z1, n, h){
    caja(x0, x1, y - 0.03, y + h * 0.35, z0, z1, 'liso', GREENS[2]);
    const w = (x1 - x0) / n, zm = (z0 + z1) / 2;
    for (let i = 0; i < n; i++){
      const c = x0 + (i + 0.5) * w;
      const hh = h * (0.7 + 0.3 * Math.abs(Math.sin(i * 2.3 + x0)));
      const s = w * 0.48, g = GREENS[(i * 3 + Math.floor(x0)) % 4], g2 = GREENS[(i + 1) % 4];
      cuad([c - s * 0.4, y, zm], [c + s * 0.4, y, zm], [c + s, y + hh, z0], [c - s, y + hh * 0.8, z0], 'liso', g);
      cuad([c - s * 0.4, y, zm], [c + s * 0.4, y, zm], [c + s, y + hh * 0.85, z1], [c - s, y + hh, z1], 'liso', g2);
      cuad([c, y, z0], [c, y, z1], [c + s * 0.6, y + hh, z1], [c - s * 0.6, y + hh * 0.9, z0], 'liso', g2);
    }
  }

  // ---------- MASSING ----------
  caja(0, 3.7, 0, 7.0, 1.2, 8.9, 'liso', 0xb4b5b4);
  caja(0, 3.7, 7.0, 15.5, 1.2, 8.9, 'ladrillo', BRICK);
  vol(3.7, 26.3, 0, 7.0, 1.2, 'liso', 0xa9aaa8);
  vol(3.75, 27.05, 7.0, 7.2, 0.15, 'liso', SOFFIT);
  vol(3.7, 27.1, 7.2, 8.5, 0.1, 'ladrillo', BRICK);
  vol(3.7, 26.7, 8.5, 11.5, 0.5, 'liso', 0x55565c);
  vol(3.7, 27.1, 11.5, 12.8, 0.3, 'ladrillo', BRICK2);
  caja(3.7, 19.3, 12.8, 15.4, 0.5, 8.9, 'liso', 0x8d8f94);
  caja(3.7, 27.1, 8.5, 8.54, 0.1, 0.5, 'concreto', 0x9a9589);

  // ---------- TOWER, LEFT ----------
  caja(0.8, 2.6, 8.0, 8.12, 1.08, 1.2, 'ladrillo', 0x6d604e);
  caja(0.8, 0.92, 8.12, 15.2, 1.08, 1.2, 'ladrillo', 0x6d604e);
  caja(2.48, 2.6, 8.12, 15.2, 1.08, 1.2, 'ladrillo', 0x6d604e);
  caja(0.8, 2.6, 15.2, 15.3, 1.08, 1.2, 'ladrillo', 0x6d604e);
  lamas(0.92, 2.48, 8.12, 15.2, 1.2, 0.15, 0xa3a9b2);

  // Entrance bay
  ventana('frente', 0.05, 3.3, 4.5, 6.95, 1.2, {vidrio: GLASS, marco: WHITE, nx: 2, grosor: 0.09});
  caja(0, 3.65, 3.8, 4.5, 1.08, 1.2, 'metal', WHITE);
  caja(1.63, 1.65, 3.82, 4.48, 1.07, 1.08, 'metal', 0x85888b);
  ventana('frente', 0.05, 3.3, 2.92, 3.8, 1.2, {vidrio: 0x2d2723, marco: WHITE, nx: 2, grosor: 0.08});
  caja(0.05, 3.3, 2.6, 2.92, 1.06, 1.2, 'metal', WHITE);
  aviso('frente', 1.2, 2.2, 2.62, 2.9, 1.05, '93-91', {fondo: WHITE, tinta: 0x111111});
  ventana('frente', 0.05, 0.6, 0.05, 2.6, 1.2, {vidrio: 0x2c2b2a, marco: WHITE});
  ventana('frente', 0.6, 3.3, 0.05, 2.6, 1.2, {vidrio: GLASS, marco: 0x85898c, nx: 2, grosor: 0.05});
  pano('frente', 1.95, 3.25, 1.1, 1.16, 1.12, 'metal', 0xa8b0b4);
  caja(0, 3.3, 0, 0.06, 0.95, 1.2, 'concreto', 0x9a9a98);
  lamas(3.33, 3.67, 0.05, 3.8, 1.2, 0.13, WHITE);

  // ---------- SECOND FLOOR: 3 groups of 6 panes, with louvres ----------
  const G = (26.25 - 3.7) / 3;
  for (let g = 0; g < 3; g++){
    const a = 3.7 + g * G;
    lamas(a + 0.03, a + 0.45, 4.6, 6.98, 1.2, 0.13, WHITE);
    const w = (G - 0.48) / 6;
    for (let i = 0; i < 6; i++)
      ventana('frente', a + 0.48 + i * w, a + 0.48 + (i + 1) * w, 4.6, 6.98, 1.2,
        {vidrio: (i + g) % 3 === 1 ? 0x2c3a4c : GLASS, marco: WHITE, grosor: 0.05});
  }
  caja(3.7, 26.3, 4.48, 4.6, 1.05, 1.2, 'metal', WHITE);

  // ---------- THIRD FLOOR, fins and purple glass ----------
  const F0 = 4.0, FS = 2.55;
  lamas(3.72, 3.94, 8.54, 11.48, 0.5, 0.14, WHITE);
  for (let i = 0; i < 9; i++){
    const a = F0 + i * FS, b = i === 8 ? 26.68 : a + FS;
    const o = {marco: WHITE, grosor: 0.05, nx: 2};
    ventana('frente', a, b, 8.54, 9.4, 0.5, {...o, vidrio: i % 3 === 1 ? 0x46546b : PURPLE});
    ventana('frente', a, b, 9.4, 9.95, 0.5, {...o, vidrio: 0x4a408c});
    ventana('frente', a, b, 9.95, 11.48, 0.5, {...o, vidrio: i % 2 ? 0x7467ad : PURPLE});
    pano('frente', a + 1.38, a + 1.52, 9.98, 11.44, 0.46, 'vidrio', 0x15131f);
    caja(a - 0.06, a + 0.06, 8.5, 15.5, 0.08, 0.32, 'metal', STEEL);
  }
  caja(F0, F0 + 8 * FS, 15.4, 15.5, 0.12, 0.28, 'metal', STEEL);
  // fourth floor
  for (let i = 0; i < 6; i++){
    const a = F0 + i * FS, b = a + FS - 0.02;
    ventana('frente', a, b, 12.82, 13.65, 0.5, {vidrio: 0x8e87ad, marco: WHITE, grosor: 0.05, nx: 2});
    ventana('frente', a, b, 13.65, 15.36, 0.5, {vidrio: LILAC, marco: WHITE, grosor: 0.05, nx: 2});
  }
  // cacti on the ledge
  for (let i = 0; i < 11; i++){
    const x = 20.3 + i * 0.37, h = 0.3 + 0.6 * Math.abs(Math.sin(i * 1.9));
    caja(x, x + 0.09, 8.5, 8.54 + h, 0.32, 0.41, 'liso', GREENS[i % 2]);
  }

  // ---------- TERRACE AND ROOF ----------
  caja(19.3, 26.2, 12.8, 15.3, 5.2, 8.9, 'liso', 0x7a7871);
  rejilla(19.5, 26.0, 12.9, 15.0, 5, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 5.2, {vidrio: 0x39424d, marco: STEEL}));
  techo(19.3, 27.0, 0.4, 5.2, 12.82, 'concreto', 0x8c877c);
  techo(20.4, 27.0, 8.9, 13.4, 12.82, 'concreto', 0x8c877c);
  baranda('frente', 19.35, 27.0, 12.8, 0.4, {alto: 1.0, color: STEEL, vidrio: 0x9fc0cf});
  baranda('der', 0.4, 13.4, 12.8, 27.0, {alto: 1.0, color: STEEL, vidrio: 0x9fc0cf});
  baranda('fondo', 20.4, 27.0, 12.8, 13.4, {alto: 1.0, color: STEEL, vidrio: 0x9fc0cf});
  for (let i = 6; i < 9; i++){
    const x = F0 + i * FS;
    caja(x - 0.05, x + 0.05, 15.3, 15.4, 0.12, 5.3, 'metal', STEEL);
  }
  // dark slatted pergola
  for (const z of [3.0, 12.9]) caja(26.65, 26.8, 12.8, 15.3, z, z + 0.15, 'metal', 0x54565a);
  caja(26.65, 26.8, 15.3, 15.45, 2.8, 13.2, 'metal', DARK);
  caja(22.0, 22.15, 15.3, 15.45, 2.8, 13.2, 'metal', DARK);
  caja(22.0, 22.15, 12.8, 15.3, 12.9, 13.05, 'metal', 0x54565a);
  for (let i = 0; i < 26; i++)
    caja(21.9, 26.95, 15.45, 15.52, 2.8 + i * 0.4, 3.0 + i * 0.4, 'metal', DARK);
  // roof and parapets
  techo(0.15, 19.2, 1.35, 8.8, 15.52, 'concreto', ROOF);
  caja(3.7, 19.3, 15.4, 15.6, 0.5, 0.65, 'metal', STEEL);
  caja(0, 3.7, 15.5, 15.7, 1.2, 1.4, 'ladrillo', BRICK2);
  caja(0, 0.2, 15.5, 15.7, 1.4, 8.9, 'ladrillo', BRICK2);
  caja(0.2, 19.3, 15.4, 15.7, 8.7, 8.9, 'ladrillo', BRICK2);
  caja(0.8, 3.6, 15.4, 16.5, 4.5, 7.8, 'ladrillo', BRICK2);
  for (let i = 0; i < 3; i++){
    caja(7 + i * 3, 8.6 + i * 3, 15.4, 16.2, 5.6, 6.8, 'metal', 0x9b9e9f);
    techo(7.2 + i * 3, 8.4 + i * 3, 5.8, 6.6, 16.21, 'metal', 0x4c4f52);
  }

  // ---------- GAUCHOS RESTAURANT, GROUND FLOOR ----------
  caja(3.85, 15.8, 0, 3.3, 0, 1.2, 'liso', 0xbfc1c1);
  lamas(4.0, 7.4, 2.88, 3.2, 0, 0.08, WHITE);
  ventana('frente', 4.0, 7.4, 0.7, 2.86, 0, {vidrio: 0x1d2024, marco: WHITE, nx: 2, grosor: 0.08});
  aviso('frente', 5.95, 7.0, 2.35, 2.68, -0.05, 'Estamos', {fondo: 0x17171a, tinta: 0xffa640});
  aviso('frente', 5.95, 7.0, 2.03, 2.35, -0.05, 'PARRILLANDO', {fondo: 0x17171a, tinta: 0xff4a3d});
  aviso('frente', 6.75, 7.15, 1.62, 1.76, -0.05, 'ABIERTO', {fondo: 0xd8d8d4, tinta: 0x333333});
  aviso('frente', 4.12, 4.5, 1.75, 2.05, -0.05, '2767', {fondo: 0xe8e8e4, tinta: 0x333333});
  // door
  ventana('frente', 7.5, 8.75, 1.15, 2.95, 0, {vidrio: 0x1a1c20, marco: WHITE, grosor: 0.1});
  caja(7.5, 8.75, 0.04, 1.15, -0.06, 0, 'metal', 0xb4b8ba);
  for (let i = 0; i < 8; i++)
    pano('frente', 7.65 + i * 0.13, 7.67 + i * 0.13, 0.15, 1.05, -0.065, 'metal', 0x8b9093);
  caja(7.58, 7.62, 0.95, 1.35, -0.12, -0.05, 'metal', 0x55585a);
  aviso('frente', 7.72, 8.55, 1.75, 1.97, -0.05, 'GAUCHOS', {fondo: 0x1a1c20, tinta: 0xb9bcc0});
  ventana('frente', 8.85, 10.05, 0.7, 3.1, 0, {vidrio: 0x1d2024, marco: WHITE});
  lamas(10.15, 11.65, 2.88, 3.2, 0, 0.08, WHITE);
  ventana('frente', 10.15, 11.65, 0.7, 2.86, 0, {vidrio: 0x1d2024, marco: WHITE});
  aviso('frente', 10.25, 10.5, 2.45, 2.7, -0.05, '!', {fondo: 0xe0ac2e, tinta: 0x222222});
  for (let i = 0; i < 3; i++)
    ventana('frente', 11.8 + i * 1.32, 13.08 + i * 1.32, 0.8, 3.1, 0, {vidrio: 0x2a2f33, marco: 0xdedfdd, nx: 3, ny: 4, grosor: 0.06});
  // glazed return beside the entrance
  ventana('izq', 0.05, 1.1, 0.8, 2.3, 3.85, {vidrio: GLASS, marco: WHITE, nx: 2});
  ventana('izq', 0.05, 1.1, 2.3, 3.2, 3.85, {vidrio: GLASS, marco: WHITE, nx: 2});

  // sloping awnings
  const toldos = [[3.75, 10.15], [10.25, 15.75]];
  for (const [a, b] of toldos){
    cuad([a, 3.35, -1.1], [b, 3.35, -1.1], [b, 4.4, 1.2], [a, 4.4, 1.2], 'liso', AWN);
    caja(a, b, 3.29, 3.39, -1.17, -1.07, 'metal', WHITE);
    pano('frente', a, b, 3.05, 3.3, -1.12, 'liso', 0x625c57);
    caja(a, b, 4.34, 4.48, 1.0, 1.2, 'metal', WHITE);
    const n = Math.round((b - a) / 1.1);
    for (let i = 1; i < n; i++){
      const x = a + (b - a) * i / n;
      cuad([x - 0.012, 3.36, -1.1], [x + 0.012, 3.36, -1.1], [x + 0.012, 4.41, 1.2], [x - 0.012, 4.41, 1.2], 'liso', 0x5f5954);
    }
    for (const x of [a, b])
      cuad([x, 3.27, -1.1], [x, 3.39, -1.1], [x, 4.44, 1.2], [x, 4.32, 1.2], 'metal', WHITE);
  }
  caja(3.85, 4.0, 0, 3.32, -1.1, -0.95, 'metal', WHITE);
  caja(15.6, 15.72, 0, 3.32, -1.1, -0.98, 'metal', WHITE);
  aviso('frente', 3.83, 4.02, 2.45, 3.0, -1.12, 'G', {fondo: 0xe6e6e2, tinta: 0x151515});

  // corten planters
  for (const [a, b] of [[4.05, 5.7], [5.76, 7.4], [8.95, 10.05], [10.15, 11.3]]){
    caja(a, b, 0, 0.9, -0.75, -0.08, 'metal', CORTEN);
    plantas(a + 0.05, b - 0.05, 0.9, -0.72, -0.12, 6, 0.55);
  }
  for (let i = 0; i < 3; i++){
    const z = -0.75 + i * 0.6;
    caja(3.38, 3.8, 0, 0.9, z, z + 0.56, 'metal', CORTEN);
    plantas(3.4, 3.78, 0.9, z + 0.03, z + 0.53, 2, 0.6);
  }
  // utility box and hedge
  caja(11.9, 13.0, 0, 0.95, -0.7, 0, 'concreto', 0x8d877a);
  lamas(12.05, 12.85, 0.2, 0.75, -0.7, 0.09, WHITE);
  caja(13.1, 15.55, 0, 0.75, -0.7, -0.08, 'liso', GREENS[2]);
  plantas(13.1, 15.55, 0.7, -0.72, -0.1, 9, 0.35);

  // ---------- BEER TERRACE, RIGHT ----------
  for (let i = 0; i < 8; i++){
    const w = (26.25 - 15.85) / 8;
    ventana('frente', 15.85 + i * w, 15.85 + (i + 1) * w, 0.15, 4.05, 1.2,
      {vidrio: i % 3 === 1 ? 0x30282a : 0x1e2126, marco: 0x6e7276, grosor: 0.05});
  }
  caja(15.8, 26.35, 0, 0.14, -0.5, 1.2, 'concreto', 0x7e7b75);
  caja(15.85, 27.05, 0, 0.92, -1.12, -0.5, 'concreto', 0x9b978c);
  caja(26.35, 27.05, 0, 0.92, -0.5, 9.5, 'concreto', 0x9b978c);
  plantas(16.0, 26.9, 0.92, -0.95, -0.55, 26, 0.85);
  plantas(26.5, 26.95, 0.92, -0.4, 1.0, 2, 0.8);
  baranda('frente', 15.9, 27.0, 0.92, -1.06, {alto: 1.45, color: WHITE, vidrio: 0x8fa3a3});
  baranda('der', -1.06, 9.4, 0.92, 27.0, {alto: 1.45, color: WHITE, vidrio: 0x8fa3a3});
  for (let i = 0; i <= 8; i++){
    const x = 15.92 + i * 1.375;
    caja(x, x + 0.06, 0, 2.2, -1.16, -1.06, 'metal', WHITE);
  }
  caja(15.85, 27.05, 0.88, 0.95, -1.15, -1.05, 'metal', WHITE);
  const letreros = [
    [17.45, 'HOT DOGS', 'Y BIRRA FRESCA', 0xe0633a],
    [20.2, 'NO ES', 'BEER, ES BIRRA', 0xe9e6dc],
    [22.95, 'BIRRA FRESCA', 'Y BUENA ONDA', 0xe0633a]
  ];
  for (const [x, t1, t2, c] of letreros){
    aviso('frente', x, x + 1.05, 1.88, 2.08, -1.1, t1, {fondo: 0x2c3a2b, tinta: c});
    aviso('frente', x, x + 1.05, 1.68, 1.88, -1.1, t2, {fondo: 0x2c3a2b, tinta: c});
    pano('frente', x + 0.45, x + 0.6, 1.35, 1.63, -1.1, 'liso', 0xd9dfe4);
  }
  for (let i = 0; i < 7; i++){
    const x = 17.0 + i * 1.5;
    caja(x - 0.025, x + 0.025, 0.9, 2.75, -0.55, -0.5, 'metal', 0xb3261f);
    disco(x, 2.75, -0.62, 0.23, 0.23, 0xc62a22, 0.1);
  }
  caja(16.8, 26.2, 1.75, 1.79, -0.54, -0.5, 'metal', 0xb3261f);

  // scalloped retractable canopy
  caja(15.8, 27.05, 4.2, 4.46, 0.95, 1.2, 'metal', WHITE);
  const nS = 18, wS = (27.05 - 15.85) / nS;
  for (let i = 0; i < nS; i++){
    for (let k = 0; k < 4; k++){
      const t0 = k / 4, t1 = (k + 1) / 4;
      const s0 = 4.22 - 0.95 * t0 * (1 - t0), s1 = 4.22 - 0.95 * t1 * (1 - t1);
      const x0 = 15.85 + (i + t0) * wS, x1 = 15.85 + (i + t1) * wS;
      cuad([x0, s0, -1.25], [x1, s1, -1.25], [x1, s1, 1.18], [x0, s0, 1.18], 'liso', k % 2 ? CANOPY : 0x555150);
    }
  }
  for (const x of [15.95, 21.6, 26.9]){
    caja(x - 0.08, x + 0.08, 0, 4.4, -1.05, -0.9, 'metal', STEEL);
    caja(x - 0.06, x + 0.06, 4.2, 4.34, -1.2, 1.1, 'metal', STEEL);
    const a = Math.max(15.8, x - 0.5), b = Math.min(27.08, x + 0.5);
    caja(a, b, 4.4, 4.5, -1.25, -0.6, 'metal', 0x5c5a59);
    caja(a, a + 0.06, 4.18, 4.4, -1.25, -0.6, 'metal', 0x5c5a59);
    caja(b - 0.06, b, 4.18, 4.4, -1.25, -0.6, 'metal', 0x5c5a59);
  }

  // ---------- HANGING AND ROOFTOP SIGNS ----------
  caja(15.97, 16.03, 6.4, 7.05, 0.4, 0.46, 'metal', DARK);
  disco(16.0, 5.85, 0.36, 0.68, 0.68, 0x1c1c1e, 0.16);
  disco(16.0, 5.85, 0.345, 0.6, 0.6, 0xdedcd6, 0);
  aviso('frente', 15.6, 16.2, 5.92, 6.1, 0.33, 'myriam', {fondo: 0xdedcd6, tinta: 0x222222});
  aviso('frente', 15.5, 16.5, 5.65, 5.92, 0.33, 'camhi', {fondo: 0xdedcd6, tinta: 0x222222});

  disco(25.85, 9.3, 0.14, 1.12, 0.82, 0x26282d, 0.2);
  aviso('frente', 24.95, 26.75, 9.1, 9.4, 0.12, 'DOS SANTOS', {fondo: 0x26282d, tinta: 0xe8e8e8});
  aviso('frente', 25.4, 26.3, 8.9, 9.07, 0.12, 'CANTINA', {fondo: 0x26282d, tinta: 0xd0d0d0});
  for (const x of [25.6, 26.1]) disco(x, 9.68, 0.12, 0.16, 0.2, 0xc9ccd0, 0);

  caja(24.7, 26.95, 11.7, 12.6, 0.2, 0.3, 'metal', 0x2b3346);
  aviso('frente', 24.75, 26.9, 11.75, 12.55, 0.19, 'SEVEN CAMP', {fondo: 0x2b3346, tinta: 0xe6e8ee});

  // ---------- RIGHT SIDE ----------
  for (let i = 0; i < 5; i++){
    const w = 12.8 / 5, a = 0.6 + i * w, b = a + w;
    const o = {marco: WHITE, grosor: 0.05, nx: 2};
    ventana('der', a, b, 8.54, 9.4, 26.7, {...o, vidrio: PURPLE});
    ventana('der', a, b, 9.4, 9.95, 26.7, {...o, vidrio: 0x4a408c});
    ventana('der', a, b, 9.95, 11.48, 26.7, {...o, vidrio: i % 2 ? PURPLE : 0x7467ad});
  }
  rejilla(1.25, 13.4, 4.6, 6.98, 10, 1, (a0, a1, y0, y1) =>
    ventana('der', a0, a1, y0, y1, 26.3, {vidrio: GLASS, marco: WHITE, grosor: 0.05}));
  rejilla(1.25, 9.4, 0.95, 4.1, 6, 1, (a0, a1, y0, y1) =>
    ventana('der', a0, a1, y0, y1, 26.3, {vidrio: 0x1e2126, marco: 0x6e7276}));
  for (let i = 0; i < 22; i++)
    caja(26.3, 26.38, 0, 4.1, 9.6 + i * 0.175, 9.69 + i * 0.175, 'liso', 0x4b3529);
  aviso('der', 1.6, 4.4, 1.0, 1.95, 27.06, 'M', {fondo: 0xb3231f, tinta: 0xffffff});

  // ---------- BACK AND INNER RETURN (inferred) ----------
  for (const [y0, y1] of [[1.2, 2.8], [4.8, 6.4], [9.1, 10.9], [13.2, 14.8]]){
    rejilla(4.4, 19.2, y0, y1, 6, 1, (a0, a1, b0, b1) =>
      ventana('fondo', a0, a1, b0, b1, 8.9, {vidrio: 0x38424e, marco: STEEL, nx: 2}), {margenX: 0.35, margenY: 0});
    if (y0 < 12) rejilla(20.8, 26.1, y0, y1, 3, 1, (a0, a1, b0, b1) =>
      ventana('fondo', a0, a1, b0, b1, 13.5, {vidrio: 0x38424e, marco: STEEL, nx: 2}), {margenX: 0.25, margenY: 0});
  }
  caja(1.2, 2.2, 0, 2.2, 8.9, 8.95, 'metal', 0x5b5e61);
}
