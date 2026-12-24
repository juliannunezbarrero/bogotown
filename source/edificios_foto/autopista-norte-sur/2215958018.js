export const medidas = { ancho: 54.3, fondo: 67.6, alto: 12.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9eaec, ROJO = 0xc23a40, AZUL = 0x24387a, GRIS = 0x9a9d9f,
        NEGRO = 0x222326, TRIM = 0x2f4a78, VID = 0x4a5a66, ACERO = 0xc9cdd0, CUB = 0xa3a8ab;
  const Z = 17.3;                                            // main facade plane
  const xr = z => 53.45 - 2.1 * (z - 17.2) / 38;             // oblique right wall
  const xl = z => 3.78 + 9.8 * (z - 17.1) / 47.6;            // oblique left wall

  // Prism with four plan corners [x, z, top height]
  const prisma = (pts, y0, mat, col, colTecho, fondoVisible) => {
    for (let i = 0; i < 4; i++) {
      const a = pts[i], b = pts[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], b[2], b[1]], [a[0], a[2], a[1]], mat, col);
    }
    cuad([pts[0][0], pts[0][2], pts[0][1]], [pts[1][0], pts[1][2], pts[1][1]],
         [pts[2][0], pts[2][2], pts[2][1]], [pts[3][0], pts[3][2], pts[3][1]], 'metal', colTecho);
    if (fondoVisible) cuad([pts[0][0], y0, pts[0][1]], [pts[1][0], y0, pts[1][1]],
         [pts[2][0], y0, pts[2][1]], [pts[3][0], y0, pts[3][1]], mat, col);
  };

  // ---------- MASSING ----------
  // Front hall: roof rises to a ridge, then falls to a valley
  prisma([[10, Z, 9.6], [xr(Z), Z, 9.6], [xr(27), 27, 11], [10, 27, 11]], 0, 'liso', BLANCO, CUB);
  prisma([[10, 27, 11], [xr(27), 27, 11], [xr(41), 41, 10], [10, 41, 10]], 0, 'liso', BLANCO, CUB);
  // Left infill behind the glass tower
  prisma([[xl(28), 28, 9.6], [10, 28, 9.6], [10, 41, 9.6], [xl(41), 41, 9.6]], 0, 'liso', BLANCO, CUB);
  // Second, taller hall
  prisma([[xl(41), 41, 12.5], [xr(41), 41, 12.5], [xr(49), 49, 12.5], [xl(49), 49, 12.5]], 0, 'liso', BLANCO, CUB);
  prisma([[xl(49), 49, 12.5], [xr(49), 49, 12.5], [xr(55), 55, 11.5], [xl(55), 55, 11.5]], 0, 'liso', BLANCO, CUB);
  // Rear hall, rear wing and low side annex
  prisma([[xl(55), 55, 10.4], [51.1, 55, 10.4], [50.8, 64, 10.4], [xl(64), 64, 10.4]], 0, 'liso', BLANCO, CUB);
  caja(39.8, 50.7, 0, 7.6, 63.9, 67.45, 'liso', BLANCO);
  techo(39.8, 50.7, 63.9, 67.45, 7.62, 'metal', CUB);
  caja(50.9, 53.9, 0, 2.7, 55.35, 59.15, 'liso', 0xdfe0df);
  caja(50.9, 54.0, 2.7, 2.85, 55.3, 59.2, 'metal', GRIS);

  // ---------- GLASS ENTRANCE TOWER ----------
  prisma([[xl(17.4), 17.4, 12.3], [10, 17.4, 12.3], [10, 28, 12.3], [xl(28), 28, 12.3]], 0, 'vidrio', 0x7f929c, CUB);
  caja(10, 14, 9.4, 12.3, 20, 28, 'vidrio', 0x7f929c);
  prisma([[xl(17.2), 17.2, 12.75], [10.2, 17.2, 12.75], [10.2, 28.1, 12.75], [xl(28.1), 28.1, 12.75]], 12.3, 'metal', BLANCO, BLANCO, true);
  caja(10, 14.3, 12.3, 12.75, 19.8, 28.1, 'metal', BLANCO);
  for (let i = 0; i <= 4; i++) {
    const x = 3.9 + i * 1.5;
    caja(x, x + 0.12, 0, 12.3, 17.3, 17.42, 'metal', ACERO);
  }
  for (let y = 2.6; y < 12; y += 1.6) {
    caja(3.9, 10, y, y + 0.12, 17.3, 17.42, 'metal', ACERO);
    cuad([xl(17.4) - 0.04, y, 17.4], [xl(28) - 0.04, y, 28], [xl(28) - 0.04, y + 0.12, 28], [xl(17.4) - 0.04, y + 0.12, 17.4], 'metal', ACERO);
  }
  for (let i = 0; i <= 5; i++) {
    const z = 17.5 + i * 2.05;
    cuad([xl(z) - 0.05, 0, z], [xl(z + 0.14) - 0.05, 0, z + 0.14], [xl(z + 0.14) - 0.05, 12.3, z + 0.14], [xl(z) - 0.05, 12.3, z], 'metal', ACERO);
  }
  for (let i = 0; i <= 4; i++) caja(13.98, 14.06, 9.6, 12.3, 20 + i * 1.96, 20.12 + i * 1.96, 'metal', ACERO);
  caja(10, 14.05, 11, 11.12, 19.94, 20.02, 'metal', ACERO);
  for (let i = 0; i < 3; i++) caja(11 + i * 1.3, 11.1 + i * 1.3, 9.6, 12.3, 19.94, 20.02, 'metal', ACERO);
  // Entrance doors
  ventana('frente', 5.5, 6.95, 0.05, 2.5, 17.28, {vidrio: VID, marco: 0xb9bdc0, nx: 2});
  ventana('frente', 7.05, 8.5, 0.05, 2.5, 17.28, {vidrio: VID, marco: 0xb9bdc0, nx: 2});

  // Entrance canopy, tapered along the oblique corner
  const marq = (a, b, c, d) => prisma([[a[0], a[1], 4.2], [b[0], b[1], 4.2], [c[0], c[1], 4.2], [d[0], d[1], 4.2]], 3.9, 'metal', 0xe4e6e7, 0xd5d8d9, true);
  marq([0.15, 0.9], [3.35, 7.2], [3.35, 17.05], [0.15, 17.05]);
  marq([3.35, 7.2], [6.5, 9.1], [6.5, 17.4], [3.35, 17.05]);
  marq([6.5, 9.1], [11.6, 9.3], [11.6, 17.35], [6.5, 17.4]);
  caja(0.9, 1.1, 0, 3.95, 5, 5.2, 'metal', GRIS);
  caja(0.9, 1.1, 0, 3.95, 14, 14.2, 'metal', GRIS);
  caja(11.2, 11.4, 0, 3.95, 9.7, 9.9, 'metal', GRIS);
  caja(6.8, 7.15, 0, 8.4, 11.8, 12.15, 'metal', 0x9ea4a8);
  const cable = (x, z) => cuad([6.97, 8.3, 12], [6.97, 8.2, 12], [x, 4.15, z], [x, 4.25, z], 'metal', BLANCO);
  cable(0.6, 3); cable(3.4, 8); cable(11.2, 9.8); cable(1, 14); cable(11.2, 15.5);

  // ---------- MAIN WHITE FACADE ----------
  caja(10, 53.45, 9.55, 9.72, 17.2, 17.42, 'metal', 0x4b5058);
  [15.5, 20.8, 26, 31.1, 36.4].forEach(x => pano('frente', x, x + 0.04, 4.1, x > 31 ? 5.8 : 9.5, Z - 0.02, 'liso', 0xc4c7ca));

  // Shopfront with photographic glazed panels
  pano('frente', 11.6, 33, 0, 0.8, Z - 0.03, 'liso', NEGRO);
  pano('frente', 11.6, 33, 2.8, 3.45, Z - 0.03, 'liso', 0x2c2c2e);
  caja(11.6, 33.1, 2.5, 2.8, 17.12, Z, 'metal', 0xe1e3e4);
  const fotos = [0x7c8a6d, 0xa08a78, 0x6d7f74, 0xb09b87, 0x86907c];
  rejilla(11.8, 15.4, 0.85, 2.48, 3, 1, (a0, a1, y0, y1, i) =>
    ventana('frente', a0, a1, y0, y1, Z - 0.03, {vidrio: fotos[i], marco: 0xd2d5d6, grosor: 0.05}), {margenX: 0.02, margenY: 0});
  rejilla(15.6, 19.2, 0.3, 2.48, 2, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, Z - 0.05, {vidrio: 0xb5b9b0, marco: 0xe0e2e3, grosor: 0.08}), {margenX: 0.02, margenY: 0});
  rejilla(19.4, 32.9, 0.85, 2.48, 9, 1, (a0, a1, y0, y1, i) =>
    ventana('frente', a0, a1, y0, y1, Z - 0.03, {vidrio: fotos[(i * 2 + 1) % 5], marco: 0xbfc3c4, grosor: 0.05, ny: 2}), {margenX: 0.02, margenY: 0});
  for (let i = 0; i < 6; i++) caja(11.6 + i * 4.25, 11.75 + i * 4.25, 2.8, 3.9, 17.18, Z, 'metal', 0xe1e3e4);

  // Blank wall, notices and glazed side door
  pano('frente', 33.1, 53.45, 0, 0.72, Z - 0.03, 'liso', NEGRO);
  caja(33.05, 33.2, 0, 3.9, 17.18, Z, 'metal', 0xdadcde);
  pano('frente', 36.6, 37.25, 2.35, 2.8, Z - 0.03, 'liso', ROJO);
  pano('frente', 36.6, 37.25, 1.65, 2.1, Z - 0.03, 'liso', ROJO);
  pano('frente', 37.4, 38.1, 1.4, 2.2, Z - 0.03, 'liso', ROJO);
  caja(34, 34.25, 1.2, 1.9, 17.15, Z, 'metal', 0xa52d2d);
  ventana('frente', 39.2, 41.7, 0.05, 2.9, Z - 0.05, {vidrio: 0xa9b8b8, marco: 0xd5d8d9, nx: 3});
  pano('frente', 39.25, 40, 0.3, 0.95, Z - 0.14, 'liso', NEGRO);
  cuad([39.4, 0.62, Z - 0.16], [39.65, 0.9, Z - 0.16], [39.8, 0.9, Z - 0.16], [39.55, 0.62, Z - 0.16], 'liso', 0xffffff);
  cuad([39.4, 0.62, Z - 0.16], [39.65, 0.34, Z - 0.16], [39.8, 0.34, Z - 0.16], [39.55, 0.62, Z - 0.16], 'liso', 0xffffff);

  // ---------- BILLBOARD ----------
  caja(31.2, 41.7, 5.8, 9.5, 17.16, Z, 'liso', 0x4fa9a8);
  const B = (l, c, o) => cuad(...l.map(p => [p[0], p[1], 17.16 - o]), 'liso', c);
  B([[37.2, 9.5], [41.7, 9.5], [41.7, 5.8], [38.7, 5.8]], 0x33291f, 0.02);
  B([[36.9, 7.6], [37.2, 7.6], [38.8, 5.8], [38.4, 5.8]], 0x2e3c8c, 0.03);
  B([[39.2, 8.5], [39.5, 8.5], [39.75, 7.4], [38.95, 7.4]], 0xa5643c, 0.03);
  B([[38.95, 7.4], [39.75, 7.4], [40.2, 6.9], [38.45, 6.9]], 0xa5643c, 0.03);
  B([[38.45, 6.9], [40.2, 6.9], [39.9, 6.4], [38.75, 6.4]], 0x8c5030, 0.03);
  B([[40.6, 7.6], [40.95, 7.6], [40.95, 6.5], [40.6, 6.5]], 0x6b4a2c, 0.03);
  B([[41.1, 8], [41.45, 8], [41.45, 6.5], [41.1, 6.5]], 0x7a5a38, 0.03);
  [[31.7, 9, 0.42], [31.6, 8.2, 0.36], [36.6, 8.8, 0.45], [37.2, 8.9, 0.42], [36.9, 8.2, 0.45]].forEach(f => {
    const [x, y, r] = f;
    B([[x - r, y], [x, y + r * 0.45], [x + r, y], [x, y - r * 0.45]], 0x8f8fd6, 0.04);
    B([[x - r * 0.45, y], [x, y + r], [x + r * 0.45, y], [x, y - r]], 0xa9a5e4, 0.05);
  });
  aviso('frente', 32.3, 35.9, 8.25, 9.25, 17.13, 'CUIDA', {fondo: 0x4fa9a8, tinta: 0x2e3c8c});
  aviso('frente', 33.1, 35.1, 7.6, 8.25, 17.13, 'de ti', {fondo: 0x4fa9a8, tinta: 0xffffff});
  aviso('frente', 31.5, 36.7, 7.15, 7.5, 17.13, 'Desconéctate del mundo, CONÉCTATE CONTIGO', {fondo: 0x4fa9a8, tinta: 0x2e3c8c});
  pano('frente', 31.7, 36.5, 6.1, 6.95, 17.13, 'liso', 0xf2f2f2);
  B([[32.1, 6.75], [33.3, 6.95], [33.4, 6.25], [32.2, 6.1]], 0x24262c, 0.05);
  aviso('frente', 33.6, 35.4, 6.2, 6.85, 17.11, '¡AHORA!', {fondo: 0xf2f2f2, tinta: 0xc23a40});
  pano('frente', 35.65, 36.2, 6.25, 6.8, 17.11, 'liso', 0x333333);

  // ---------- MURAL (traced shapes, front and right side) ----------
  const mural = (lado, l, c, o) => cuad(...l.map(p => {
    const L = 846 + (p[1] - 468) * 0.069, R = 1168 + (p[1] - 460) * 0.12;
    const u = Math.min(1, Math.max(0, (p[0] - L) / (R - L)));
    const y = Math.min(9.53, (747 - p[1]) / 29.2);
    if (lado === 0) return [42 + u * 11.42, y, Z - o];
    const z = 17.4 + u * 12.5;
    return [xr(z) + o, y, z];
  }), 'liso', c);
  for (let s = 0; s < 2; s++) {
    const m = (l, c, o) => mural(s, l, c, o || 0.04);
    // Blue field cut by the white star
    m([[849, 480], [858, 473], [878, 473], [884, 488]], AZUL);
    m([[849, 480], [884, 488], [925, 588], [912, 614]], AZUL);
    m([[849, 480], [912, 614], [862, 613], [855, 545]], AZUL);
    m([[863, 626], [906, 652], [893, 697], [865, 707]], AZUL);
    m([[893, 697], [940, 668], [990, 707], [865, 707]], AZUL);
    // Red over the hat's wavy brim
    m([[889, 471], [1015, 471], [985, 482], [903, 486]], ROJO);
    m([[903, 486], [985, 482], [955, 498], [930, 497]], ROJO);
    // Hat body
    m([[905, 500], [950, 512], [965, 548], [929, 548]], ROJO);
    m([[950, 512], [1000, 491], [1010, 548], [965, 548]], ROJO);
    m([[1000, 491], [1035, 482], [1040, 548], [1010, 548]], ROJO);
    m([[1035, 482], [1065, 495], [1050, 530], [1040, 548]], ROJO);
    // White pompon
    m([[1034, 478], [1040, 478], [1042, 492], [1037, 492]], 0xf0f0f0, 0.06);
    m([[1028, 499], [1040, 488], [1051, 499], [1040, 511]], 0xf0f0f0, 0.06);
    m([[1031, 491], [1048, 491], [1048, 507], [1031, 507]], 0xf0f0f0, 0.06);
    // Diagonal strap, ear arc and eye
    m([[929, 548], [946, 548], [980, 622], [962, 628]], ROJO);
    m([[962, 628], [980, 622], [1012, 640], [968, 642]], ROJO);
    m([[988, 548], [1003, 548], [1001, 580], [987, 577]], ROJO);
    m([[987, 577], [1001, 580], [980, 617], [970, 604]], ROJO);
    m([[1030, 581], [1048, 571], [1050, 579], [1046, 584]], ROJO);
    // Neck
    m([[968, 642], [1012, 640], [1018, 668], [980, 670]], ROJO);
    m([[980, 670], [1018, 668], [1042, 680], [986, 684]], ROJO);
    m([[986, 684], [1042, 680], [1030, 707], [997, 707]], ROJO);
    if (s === 0) {
      // Red stripes on the right, down to the corner
      m([[1040, 471], [1300, 471], [1300, 492], [1085, 492]], ROJO);
      m([[1085, 492], [1300, 492], [1300, 520], [1070, 520]], ROJO);
      m([[1065, 528], [1300, 528], [1300, 583], [1068, 583]], ROJO);
      m([[1077, 591], [1300, 591], [1300, 627], [1064, 627]], ROJO);
      m([[1064, 627], [1300, 627], [1300, 650], [1040, 650]], ROJO);
      m([[1040, 650], [1300, 650], [1300, 670], [1061, 670]], ROJO);
      m([[1061, 670], [1300, 670], [1300, 707], [1047, 707]], ROJO);
    } else {
      // Narrow red profile behind the face on the side street
      m([[1066, 528], [1090, 528], [1090, 583], [1068, 583]], ROJO);
      m([[1077, 591], [1092, 591], [1092, 650], [1058, 640]], ROJO);
      m([[1050, 650], [1092, 650], [1092, 707], [1047, 707]], ROJO);
    }
  }
  aviso('frente', 52.1, 53.2, 1.6, 2.5, Z - 0.07, 'PARQUEADERO', {fondo: 0xf0eeee, tinta: 0xc23a40});

  // ---------- LONG CANOPY WITH TIE RODS ----------
  caja(11.6, 54.2, 3.88, 4.08, 16.02, Z, 'metal', 0xe6e8e9);
  for (let i = 0; i < 14; i++) {
    const x = 12.4 + i * 3.14;
    cuad([x, 3.9, 16.1], [x, 3.9, Z], [x, 3.45, Z], [x, 3.8, 16.1], 'metal', 0xd8dadb);
    cuad([x + 0.12, 3.9, 16.1], [x + 0.12, 3.9, Z], [x + 0.12, 3.45, Z], [x + 0.12, 3.8, 16.1], 'metal', 0xd8dadb);
    cuad([x, 4.06, 16.15], [x + 0.05, 4.06, 16.15], [x + 0.65, 5.6, Z], [x + 0.6, 5.6, Z], 'metal', 0xd0d3d5);
  }

  // ---------- RIGHT SIDE (oblique wall) ----------
  const lat = (z0, z1, y0, y1, o, mat, c) => cuad([xr(z0) + o, y0, z0], [xr(z1) + o, y0, z1], [xr(z1) + o, y1, z1], [xr(z0) + o, y1, z0], mat, c);
  lat(Z, 55, 0, 0.9, 0.03, 'concreto', 0x8f9490);
  const ventLat = (z0, z1, y0, y1, n) => {
    lat(z0 - 0.1, z1 + 0.1, y0 - 0.1, y1 + 0.1, 0.04, 'metal', 0x55595d);
    for (let i = 0; i < n; i++) {
      const h = (y1 - y0) / n;
      lat(z0, z1, y0 + i * h + 0.04, y0 + (i + 1) * h - 0.04, 0.07, 'vidrio', VID);
    }
  };
  ventLat(46.6, 49.2, 6, 9.4, 4);
  ventLat(46.9, 48.6, 10.7, 11.5, 1);
  ventLat(51.4, 52.6, 8.4, 9.5, 1);
  ventLat(53.2, 54.3, 8.4, 9.5, 1);
  ventLat(51.4, 52.6, 5.2, 6.3, 1);
  lat(31.2, 32, 2.6, 3.4, 0.05, 'liso', ROJO);
  lat(39.4, 39.55, 0.9, 9.9, 0.06, 'metal', 0x4b4f55);
  lat(43.2, 43.32, 0.9, 12.3, 0.06, 'metal', 0x8b9094);
  lat(50.3, 51.5, 0.05, 2.3, 0.06, 'metal', 0x7c8083);
  // Blue-grey copings following the stepped roofline
  const remate = (z0, y0, z1, y1) => cuad([xr(z0) + 0.05, y0 - 0.2, z0], [xr(z1) + 0.05, y1 - 0.2, z1], [xr(z1) + 0.05, y1 + 0.06, z1], [xr(z0) + 0.05, y0 + 0.06, z0], 'metal', TRIM);
  remate(Z, 9.6, 27, 11); remate(27, 11, 41, 10); remate(41, 12.5, 49, 12.5); remate(49, 12.5, 55, 11.5);
  caja(xl(41) + 0.05, xr(41) - 0.02, 12.4, 12.6, 40.95, 41.1, 'metal', TRIM);
  // Slatted front and side of the low annex
  for (let i = 0; i < 12; i++) caja(53.88, 53.96, 0, 2.7, 55.5 + i * 0.31, 55.6 + i * 0.31, 'metal', 0xf1f1f1);
  for (let i = 0; i < 8; i++) caja(51.7 + i * 0.28, 51.8 + i * 0.28, 0, 2.7, 55.27, 55.36, 'metal', 0xf1f1f1);

  // ---------- LEFT SIDE (inferred party wall) ----------
  const izq = (z0, z1, y0, y1, o, mat, c) => cuad([xl(z0) - o, y0, z0], [xl(z1) - o, y0, z1], [xl(z1) - o, y1, z1], [xl(z0) - o, y1, z0], mat, c);
  izq(28, 64, 0, 0.9, 0.03, 'concreto', 0x8f9490);
  for (let i = 0; i < 6; i++) izq(33.5 + i * 5, 33.65 + i * 5, 0.9, 9.5, 0.04, 'liso', 0xc9ccce);
  for (let i = 0; i < 3; i++) {
    izq(42.4 + i * 4, 44.4 + i * 4, 9.7, 11.1, 0.04, 'metal', 0x55595d);
    izq(42.5 + i * 4, 44.3 + i * 4, 9.8, 11, 0.07, 'vidrio', VID);
  }

  // ---------- BACK ----------
  for (let i = 0; i < 5; i++) ventana('fondo', 16 + i * 4.6, 18.2 + i * 4.6, 7, 8.4, 64, {vidrio: VID, marco: 0x6a6e72, grosor: 0.06, saliente: 0.04, nx: 2});
  for (let i = 0; i < 3; i++) ventana('fondo', 41 + i * 3.2, 43 + i * 3.2, 4.8, 6.2, 67.45, {vidrio: VID, marco: 0x6a6e72, nx: 2});
  pano('fondo', 41.2, 45.2, 0.02, 3.6, 67.48, 'metal', 0x8a8f92);
  pano('fondo', 47, 48, 0.02, 2.2, 67.48, 'metal', 0x6e7376);

  // ---------- ROOF EQUIPMENT AND SKYLIGHTS ----------
  for (let i = 0; i < 6; i++) {
    const x = 17 + i * 5.6;
    cuad([x, 9.98, 19.5], [x + 1.2, 9.98, 19.5], [x + 1.2, 10.92, 26], [x, 10.92, 26], 'liso', 0xd3dadb);
    cuad([x, 10.86, 29.5], [x + 1.2, 10.86, 29.5], [x + 1.2, 10.18, 39], [x, 10.18, 39], 'liso', 0xd3dadb);
    techo(x, x + 1.2, 42.5, 48, 12.54, 'liso', 0xd3dadb);
  }
  caja(22, 24.4, 10.3, 11.5, 57.5, 59.5, 'metal', 0xb4b8ba);
  caja(27, 29.4, 10.3, 11.5, 57.5, 59.5, 'metal', 0xb4b8ba);
  caja(42, 45, 10.3, 11.7, 57, 60, 'liso', 0xdfe1e2);
}
