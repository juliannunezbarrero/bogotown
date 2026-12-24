export const medidas = { ancho: 20, fondo: 34, alto: 17.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PALE = 0xd3d1c3, DARK = 0x2b2d33, WHITE = 0xe9e9e4, BRICK = 0xa4573c;
  const GLASS = 0x6f8290, FRAME = 0xf0f0ec, BLACK = 0x1d1e21;
  const F = [3.2, 5.85, 8.5, 11.15];
  const TOP = 13.5, ROOF = 14.2, ZW = 1.3, ZB = 26;

  // ---------- main volumes ----------
  caja(0.3, 19.7, 2.85, ROOF, ZW, ZB, 'liso', PALE);
  caja(0.3, 19.7, 0, 2.85, 5, ZB, 'liso', PALE);
  caja(0.3, 7.4, 0, 2.85, ZW, 5, 'liso', PALE);
  caja(15.4, 19.7, 0, 2.85, ZW, 5, 'liso', PALE);
  // brick party walls
  caja(0, 0.3, 0, 14.6, 0, ZB, 'ladrillo', BRICK);
  caja(19.7, 20, 0, 14.6, 0, ZB, 'ladrillo', BRICK);
  // low rear wing
  caja(0, 20, 0, 3, ZB, 34, 'ladrillo', BRICK);
  techo(0.1, 19.9, ZB + 0.05, 33.9, 3.02, 'concreto', 0x8d8b85);

  // ---------- dark projecting frame ----------
  function fin(x0, x1, y0, y1){
    caja(x0, x1, y0, y1, 0, 0.2, 'liso', DARK);
    caja(x0, x1, y0, y1, 0.2, ZW, 'liso', PALE);
  }
  function losa(x0, x1, y0, y1){
    caja(x0, x1, y0, y1, 0, 0.2, 'liso', DARK);
    caja(x0, x1, y0, y1, 0.2, ZW, 'liso', PALE);
  }
  fin(0.3, 0.65, 0, TOP);
  fin(19.3, 19.7, 0, TOP);
  fin(4.2, 4.5, 0, TOP);
  fin(15.4, 15.75, 0, TOP);
  fin(6.95, 7.2, 3.3, TOP);
  fin(12.5, 12.75, 3.3, TOP);
  caja(9.7, 9.95, 3.3, TOP, 0, 0.2, 'liso', DARK);
  // top band
  caja(0.3, 19.7, TOP, 14.6, 0, 0.25, 'liso', DARK);
  caja(0.3, 19.7, TOP, ROOF, 0.25, ZW, 'liso', PALE);
  // floor bands
  for (let i = 0; i < 4; i++) losa(4.5, 15.4, i === 0 ? 2.75 : F[i] - 0.35, F[i] + 0.1);
  losa(0.65, 4.2, F[3] - 0.35, F[3] + 0.1);
  losa(15.75, 19.3, F[3] - 0.35, F[3] + 0.1);

  // window with low transom and an off-centre mullion
  function vent(a0, a1, y0, y1, p, vidrio, lado){
    ventana('frente', a0, a1, y0, y1, p, {vidrio: vidrio, marco: FRAME, grosor: 0.08, saliente: 0.07});
    const h = y0 + (y1 - y0) * 0.24;
    caja(a0, a1, h - 0.03, h + 0.03, p - 0.06, p, 'liso', FRAME);
    const m = lado ? a1 - (a1 - a0) * 0.17 : a0 + (a1 - a0) * 0.17;
    caja(m - 0.03, m + 0.03, h, y1, p - 0.06, p, 'liso', FRAME);
  }
  // white balcony railing with horizontal tubes
  function tubos(a0, a1, y){
    for (let k = 0; k < 3; k++)
      caja(a0, a1, y + 0.28 + k * 0.25, y + 0.33 + k * 0.25, 0.08, 0.13, 'metal', 0xf2f2ee);
    const n = Math.max(2, Math.round((a1 - a0) / 1.2));
    for (let k = 1; k < n; k++){
      const x = a0 + (a1 - a0) * k / n;
      caja(x - 0.025, x + 0.025, y, y + 0.83, 0.08, 0.13, 'metal', 0xf2f2ee);
    }
  }
  function balcon(a0, a1, f, w0, w1){
    ventana('frente', w0, w1, f + 0.12, f + 2.12, ZW, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
    tubos(a0, a1, f + 0.1);
  }
  function gargola(x, y){
    caja(x - 0.07, x + 0.07, y - 0.07, y + 0.07, -0.4, 0, 'metal', BLACK);
  }

  // ---------- central grid ----------
  const tonos = [0xa9b3b5, 0x8fa3b0, 0xa3a9a8, 0x9aa6ac];
  for (let i = 0; i < 4; i++){
    const f = F[i], y0 = f + 0.1, y1 = i < 3 ? F[i + 1] - 0.35 : TOP;
    caja(7.2, 9.7, y0, y1, 0.2, ZW, 'liso', DARK);
    caja(9.7, 12.5, y0, y1, 0.2, ZW, 'liso', DARK);
    vent(7.24, 9.66, y0 + 0.05, y1 - 0.04, 0.2, tonos[i], false);
    vent(9.99, 12.46, y0 + 0.05, y1 - 0.04, 0.2, tonos[(i + 1) % 4], false);
    balcon(4.5, 6.95, f, 5.15, 6.85);
    balcon(12.75, 15.4, f, 13.4, 15.25);
    gargola(5.7, f - 0.12);
    gargola(14.4, f - 0.12);
  }
  gargola(2.4, F[3] - 0.12);
  gargola(17.4, F[3] - 0.12);
  gargola(2.4, 13.85); gargola(5.7, 13.85); gargola(14.4, 13.85); gargola(17.4, 13.85);

  // ---------- side bays ----------
  balcon(0.65, 4.2, F[3], 1.4, 4.0);
  balcon(15.75, 19.3, F[3], 16.7, 19.1);
  const ys = [1.05, F[0] + 0.5, F[1] + 0.5, F[2] + 0.5];
  for (let i = 0; i < 4; i++){
    vent(1.2, 3.6, ys[i], ys[i] + 1.65, ZW, tonos[i], false);
    vent(16.5, 18.85, ys[i], ys[i] + 1.65, ZW, i === 1 ? 0x4a5560 : GLASS, true);
  }
  baranda('frente', 16.5, 18.85, 1.05, 1.22, {alto: 1.65, color: FRAME, cada: 0.2});
  baranda('frente', 1.2, 3.6, 1.05, 1.22, {alto: 1.65, color: FRAME, cada: 0.2});
  // large dark ducts
  caja(0.65, 0.92, 5.2, 10.8, 0.95, ZW, 'metal', BLACK);
  caja(0.65, 1.02, 2.5, 5.2, 1.05, ZW, 'metal', BLACK);
  caja(19.02, 19.3, 5.2, 10.8, 0.95, ZW, 'metal', BLACK);
  caja(18.94, 19.3, 2.5, 5.2, 1.05, ZW, 'metal', BLACK);

  // ---------- ground floor ----------
  vent(4.85, 6.95, 0.95, 2.6, ZW, 0x9aa3a5, false);
  // planters with purple-red plants
  const jard = [[0.65, 4.2], [4.5, 7.3], [15.75, 19.3]];
  for (const [a, b] of jard){
    caja(a, b, 0, 0.5, 0.45, ZW, 'liso', DARK);
    const n = 7, w = (b - a) / n;
    for (let k = 0; k < n; k++)
      caja(a + w * k + 0.03, a + w * (k + 1) - 0.03, 0.5, 0.74 + 0.07 * ((k * 3) % 4), 0.55, 1.18, 'liso', k % 2 ? 0x7d2338 : 0x932c42);
  }
  // entrance stairs
  for (let i = 0; i < 7; i++)
    caja(7.4, 9.7, 0.17 * i, 0.17 * (i + 1), 1.0 + 0.3 * i, 5, 'concreto', 0xb3a791);
  ventana('frente', 7.6, 9.5, 1.19, 2.75, 5, {vidrio: 0x46525a, marco: 0x3a3c40, nx: 2, ny: 1});
  cuad([7.5, 0.98, 1.05], [7.5, 1.04, 1.05], [7.5, 2.13, 2.95], [7.5, 2.07, 2.95], 'metal', 0x6a6c70);
  caja(7.47, 7.53, 0.1, 1.02, 1.05, 1.11, 'metal', 0x6a6c70);
  caja(7.47, 7.53, 1.0, 2.1, 2.9, 2.96, 'metal', 0x6a6c70);
  // pillar with plaques
  caja(9.7, 10.6, 0, 2.85, 0.4, 5, 'liso', PALE);
  caja(9.69, 10.61, 0, 0.6, 0.38, 0.5, 'liso', DARK);
  aviso('frente', 9.95, 10.35, 1.85, 2.15, 0.38, '52-30', {fondo: 0x3b5f86, tinta: 0xffffff});
  pano('frente', 10.02, 10.28, 1.35, 1.65, 0.385, 'liso', 0x6d7378);
  // garage recess: dark base, planted windows above
  caja(10.6, 15.4, 0, 1.2, 3.2, 5, 'liso', BLACK);
  caja(10.6, 15.4, 1.2, 2.85, 3.4, 5, 'liso', PALE);
  ventana('frente', 10.75, 12.75, 1.3, 2.65, 3.4, {vidrio: 0x39434a, marco: 0x2f3135, nx: 1, ny: 1});
  ventana('frente', 13.0, 15.25, 1.3, 2.65, 3.4, {vidrio: 0x39434a, marco: 0x2f3135, nx: 2, ny: 1});
  for (let k = 0; k < 8; k++)
    caja(10.8 + k * 0.24, 10.95 + k * 0.24, 1.2, 1.55 + 0.09 * ((k * 5) % 4), 3.22, 3.33, 'liso', 0x4b6035);
  pano('frente', 12.6, 15.2, 0.02, 1.1, 3.18, 'metal', 0x101113);
  // building name on the dark band
  aviso('frente', 7.9, 12.3, 2.84, 3.2, -0.015, 'XIRHOS  AC. 116 No. 52-30', {fondo: DARK, tinta: 0xb79a5c});

  // ---------- set-back attic with slanted front ----------
  const Y0 = 14.4, Y1 = 16.7, Z0 = 1.3, Z1 = 2.6, ZP = 22;
  caja(0.3, 19.7, ROOF, Y1, Z1, ZP, 'liso', WHITE);
  inclinado(0.3, 19.7, Y0, Z0, Y1, Z1, 'liso', WHITE);
  pano('frente', 0.3, 19.7, ROOF, Y0, Z0, 'liso', WHITE);
  for (const x of [0.3, 19.7])
    cuad([x, ROOF, Z0], [x, ROOF, Z1], [x, Y1, Z1], [x, Y0, Z0], 'liso', WHITE);
  const zs = y => Z0 + (y - Y0) / (Y1 - Y0) * (Z1 - Z0);
  function incl(a0, a1, y0, y1, d, mat, col){
    cuad([a0, y0, zs(y0) - d], [a1, y0, zs(y0) - d], [a1, y1, zs(y1) - d], [a0, y1, zs(y1) - d], mat, col);
  }
  const at = [[0.9, 3.1], [4.4, 6.5], [6.95, 9.3], [9.6, 11.95], [12.4, 14.6], [15.9, 18.2]];
  for (const [a, b] of at){
    incl(a, b, 14.75, 16.2, 0.03, 'liso', 0xc4c7c6);
    incl(a + 0.07, b - 0.07, 14.82, 16.13, 0.05, 'vidrio', 0x566571);
    const m = (a + b) / 2;
    incl(m - 0.03, m + 0.03, 14.82, 16.13, 0.07, 'liso', 0xe4e6e4);
  }
  techo(0.4, 19.6, Z1 + 0.1, ZP - 0.1, Y1 + 0.02, 'concreto', 0x9a9892);
  // rear terrace parapet
  caja(0.3, 19.7, ROOF, 14.9, ZB - 0.2, ZB, 'liso', PALE);
  techo(0.3, 19.7, ZP, ZB - 0.2, ROOF + 0.02, 'concreto', 0x8d8b85);
  // roof equipment
  caja(8, 11.5, Y1, 17.6, 12, 16, 'liso', WHITE);
  caja(4, 5.6, Y1, 17.3, 15, 17, 'concreto', 0xa3a19b);

  // ---------- round chimneys with wide caps ----------
  function prisma(x, z, r, y0, y1){
    const p = [];
    for (let k = 0; k < 8; k++){
      const t = Math.PI * (k + 0.5) / 4;
      p.push([x + r * Math.cos(t), z + r * Math.sin(t)]);
    }
    for (let k = 0; k < 8; k++){
      const a = p[k], b = p[(k + 1) % 8];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'metal', DARK);
    }
    for (const y of [y0, y1])
      for (const q of [[0, 1, 2, 3], [0, 3, 4, 7], [4, 5, 6, 7]])
        cuad([p[q[0]][0], y, p[q[0]][1]], [p[q[1]][0], y, p[q[1]][1]], [p[q[2]][0], y, p[q[2]][1]], [p[q[3]][0], y, p[q[3]][1]], 'metal', DARK);
  }
  for (const x of [0.75, 3.9, 18.8]){
    prisma(x, 0.7, 0.24, 14.1, 17.4);
    prisma(x, 0.7, 0.42, 17.38, 17.55);
  }

  // ---------- back facade ----------
  for (let i = 0; i < 4; i++){
    rejilla(0.8, 19.2, F[i] + 0.65, F[i] + 2.2, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
    }, {margenX: 0.45, margenY: 0});
  }
  rejilla(0.8, 19.2, 1.0, 2.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 33.9, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1, saliente: 0.1});
    pano('fondo', a0 + 0.08, a1 - 0.08, y0 + 0.08, y1 - 0.08, 34, 'vidrio', GLASS);
  }, {margenX: 0.7, margenY: 0});
  rejilla(1, 19, 14.95, 16.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZP, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  }, {margenX: 0.7, margenY: 0});
}
