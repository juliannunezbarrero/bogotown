export const medidas = { ancho: 17.2, fondo: 34.9, alto: 34 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const STONE = 0xc8b592, STONE2 = 0xbba783, CREAM = 0xd9ccb2, JOINT = 0x9c8a6c;
  const DARK = 0x17181d, NAVY = 0x1d2536, FRAME = 0x15161a, SOFFIT = 0xd8d2c4;
  const ROOF = 0x77746d, GREY = 0x8b8a86;
  const GLASS = [0x4b4d57, 0x5b5a60, 0x3c404c, 0x686467, 0x454954];
  const H = 3.1, Y0 = 9.1, TOP = 31.4;

  // Outward direction of each face
  const sgn = c => (c === 'frente' || c === 'izq') ? -1 : 1;
  // Box attached to a face, projecting by d
  const relief = (c, a0, a1, y0, y1, p, d, mat, col) => {
    const q0 = Math.min(p, p + sgn(c) * d), q1 = Math.max(p, p + sgn(c) * d);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, q0, q1, mat, col);
    else caja(q0, q1, y0, y1, a0, a1, mat, col);
  };
  // Curtain wall: navy spandrels, glass panes and paired vertical mullions
  const curtain = (c, a0, a1, n, p, y0, floors) => {
    const w = (a1 - a0) / n, s = sgn(c), yTop = y0 + floors * H;
    for (let j = 0; j < floors; j++) {
      const y = y0 + j * H;
      pano(c, a0, a1, y, y + 0.85, p + s * 0.02, 'vidrio', NAVY);
      for (let i = 0; i < n; i++) {
        ventana(c, a0 + i * w + 0.13, a0 + (i + 1) * w - 0.13, y + 0.87, y + H - 0.03, p,
          { vidrio: GLASS[(i * 3 + j * 2 + (i * j) % 3) % 5], marco: FRAME, grosor: 0.05, saliente: 0.05 });
      }
    }
    for (let i = 0; i <= n; i++) {
      const m = a0 + i * w;
      if (i > 0) relief(c, m - 0.13, m - 0.06, y0, yTop, p, 0.15, 'metal', FRAME);
      if (i < n) relief(c, m + 0.06, m + 0.13, y0, yTop, p, 0.15, 'metal', FRAME);
    }
  };
  // Horizontal joints of the stone cladding
  const joints = (c, a0, a1, y0, y1, p) => {
    for (let y = y0 + 1.55; y < y1 - 0.3; y += 1.55)
      pano(c, a0, a1, y, y + 0.03, p + sgn(c) * 0.012, 'liso', JOINT);
  };

  // ---------- MAIN VOLUMES ----------
  caja(2.2, 13.2, 0, 31, 3.2, 9.5, 'liso', DARK);
  caja(2.2, 15.3, 0, 31, 9.5, 28, 'liso', DARK);
  caja(2.2, 13.2, Y0, 31, -1, 3.2, 'liso', DARK);
  caja(2.25, 13.15, 8.9, Y0, -0.97, 3.2, 'liso', SOFFIT);

  // ---------- TOWER FRONT ----------
  curtain('frente', 2.2, 13.2, 7, -1, Y0, 7);
  curtain('izq', -1, 2.2, 2, 2.2, Y0, 7);
  curtain('der', -1, 0.6, 1, 13.2, Y0, 7);
  // Dark crown
  caja(2.15, 13.25, 30.8, TOP, -1.12, -0.85, 'metal', NAVY);
  caja(2.12, 2.35, 30.8, TOP, -0.85, 2.2, 'metal', NAVY);
  caja(13.05, 13.28, 30.8, TOP, -0.85, 0.6, 'metal', NAVY);

  // ---------- LEFT SIDE: stone piers and dark glass slots ----------
  const leftPiers = [[2.2, 5.5], [7, 10], [11.4, 16.3], [17.8, 22], [23.5, 28]];
  for (const [a, b] of leftPiers) {
    caja(1.7, 2.45, 0, TOP, a, b, 'concreto', STONE);
    joints('izq', a, b, 6.1, TOP, 1.7);
  }
  for (const [a, b] of [[5.5, 7], [10, 11.4], [16.3, 17.8], [22, 23.5]]) {
    curtain('izq', a, b, 1, 2.2, 6, 8);
    caja(2.15, 2.45, 30.8, TOP, a, b, 'liso', STONE2);
  }

  // ---------- RIGHT SIDE ----------
  caja(13.2, 13.65, 0, TOP, 0.62, 5, 'concreto', STONE);
  joints('der', 0.62, 5, 0, TOP, 13.65);
  joints('frente', 13.2, 13.65, 0, TOP, 0.62);
  curtain('der', 5, 9.5, 3, 13.2, 6, 8);
  caja(12.95, 13.25, 30.8, TOP, 5, 9.5, 'liso', STONE2);
  curtain('frente', 13.25, 15.3, 2, 9.5, 6, 8);
  curtain('der', 9.5, 13.5, 3, 15.3, 6, 8);
  caja(13.2, 15.36, 30.8, TOP, 9.44, 9.7, 'liso', STONE2);
  caja(15.05, 15.36, 30.8, TOP, 9.7, 13.5, 'liso', STONE2);
  for (const [a, b] of [[13.5, 19], [20.6, 28]]) {
    caja(15.05, 15.6, 0, TOP, a, b, 'concreto', STONE);
    joints('der', a, b, 6.1, TOP, 15.6);
  }
  curtain('der', 19, 20.6, 1, 15.3, 6, 8);
  caja(15.05, 15.36, 30.8, TOP, 19, 20.6, 'liso', STONE2);

  // ---------- BACK ----------
  caja(1.7, 15.6, 0, TOP, 28, 28.3, 'concreto', STONE);
  for (let j = 0; j < 8; j++) {
    const y = 6 + j * H;
    rejilla(3, 14.3, y + 0.95, y + 2.75, 5, 1, (a0, a1, b0, b1, i) => {
      ventana('fondo', a0, a1, b0, b1, 28.3, { vidrio: GLASS[(i + j) % 5], marco: FRAME, nx: 2 });
    }, { margenX: 0.2, margenY: 0 });
    pano('fondo', 1.7, 15.6, y + 0.3, y + 0.34, 28.312, 'liso', JOINT);
  }

  // ---------- ROOF ----------
  techo(2.35, 13.05, -0.85, 9.7, 31.02, 'concreto', ROOF);
  techo(2.45, 15.05, 9.7, 28, 31.02, 'concreto', ROOF);
  caja(4.5, 11.5, 31, 33, 11, 18, 'concreto', STONE2);
  techo(4.5, 11.5, 11, 18, 33.01, 'concreto', ROOF);
  ventana('frente', 5.2, 6.2, 31.1, 32.8, 11, { vidrio: 0x33363c, marco: FRAME });
  for (let i = 0; i < 6; i++) pano('der', 12.5, 16, 31.5 + i * 0.2, 31.6 + i * 0.2, 11.52, 'metal', 0x55565a);
  caja(12, 13.6, 31, 32, 20, 22, 'metal', 0x9a9c9e);
  caja(5, 6.6, 31, 32, 21, 23, 'metal', 0x9a9c9e);
  // Flag of Colombia
  caja(7.6, 7.66, 31, 33.9, -0.6, -0.54, 'metal', 0xc8c8c8);
  cuad([7.62, 33.1, -0.57], [6.3, 32.8, -0.4], [6.3, 33.45, -0.4], [7.62, 33.8, -0.57], 'liso', 0xf2c51d);
  cuad([7.62, 32.75, -0.57], [6.3, 32.45, -0.4], [6.3, 32.8, -0.4], [7.62, 33.1, -0.57], 'liso', 0x24448f);
  cuad([7.62, 32.4, -0.57], [6.3, 32.1, -0.4], [6.3, 32.45, -0.4], [7.62, 32.75, -0.57], 'liso', 0xb8262d);
  // Antennas and corner floodlights
  caja(12.9, 12.94, 31, 33.8, 4, 4.04, 'metal', 0x999999);
  caja(3, 3.04, 31, 33.4, 3, 3.04, 'metal', 0x999999);
  for (const x of [3.2, 12.8]) caja(x, x + 0.2, 31.3, 31.6, -1.1, -0.86, 'metal', 0x333333);

  // ---------- THIRD FLOOR (recessed under the tower) ----------
  caja(2.3, 7.8, 6.6, 8.92, 0.3, 3.3, 'liso', DARK);
  caja(7.8, 13.2, 6.6, 8.92, 1.3, 3.3, 'liso', DARK);
  cuad([7.8, 6.6, 0.3], [8.8, 6.6, 1.3], [8.8, 8.92, 1.3], [7.8, 8.92, 0.3], 'vidrio', 0x3d3b3d);
  rejilla(2.35, 7.75, 6.75, 8.85, 4, 1, (a0, a1, b0, b1, i) => {
    ventana('frente', a0, a1, b0, b1, 0.3, { vidrio: GLASS[(i * 2 + 1) % 5], marco: FRAME });
    relief('frente', a0 - 0.08, a0, 6.7, 8.9, 0.3, 0.14, 'metal', FRAME);
  }, { margenX: 0.08, margenY: 0 });
  rejilla(8.85, 13.15, 6.75, 8.85, 3, 1, (a0, a1, b0, b1, i) => {
    ventana('frente', a0, a1, b0, b1, 1.3, { vidrio: i === 1 ? 0x77706a : 0x57514f, marco: FRAME });
  }, { margenX: 0.06, margenY: 0 });
  ventana('izq', 0.6, 2.1, 6.75, 8.85, 2.3, { vidrio: 0x4b4d57, marco: FRAME });

  // ---------- SIGN BAND ----------
  caja(2.2, 8.6, 5.7, 6.7, -0.5, 3.3, 'liso', CREAM);
  caja(8.6, 13.2, 5.7, 6.7, 0.4, 3.3, 'liso', CREAM);
  cuad([8.6, 5.7, -0.5], [9.6, 5.7, 0.4], [9.6, 6.7, 0.4], [8.6, 6.7, -0.5], 'liso', CREAM);
  for (const y of [5.7, 6.7])
    cuad([8.6, y, -0.5], [9.1, y, -0.05], [9.6, y, 0.4], [8.6, y, 0.4], 'liso', CREAM);
  aviso('frente', 3.1, 7.6, 6.2, 6.52, -0.52, 'Consejo Seccional de la Judicatura de Bogotá', { fondo: CREAM, tinta: 0x24211d });
  aviso('frente', 3.1, 7.9, 5.86, 6.18, -0.52, 'Comisión Seccional de Disciplina Judicial de Bogotá', { fondo: CREAM, tinta: 0x24211d });
  // Round seal, approximated with crossed plates
  caja(2.56, 2.92, 6.02, 6.38, -0.54, -0.5, 'liso', 0x5d625f);
  caja(2.5, 2.98, 6.1, 6.3, -0.53, -0.5, 'liso', 0x5d625f);
  caja(2.65, 2.83, 6.11, 6.29, -0.56, -0.5, 'liso', 0xd8d2bd);
  // Coat of arms
  caja(9.9, 10.2, 6.02, 6.4, 0.34, 0.4, 'metal', 0x80683a);
  caja(9.8, 10.3, 6.3, 6.45, 0.33, 0.4, 'metal', 0x4c4228);
  aviso('frente', 11.3, 12.8, 6.25, 6.58, 0.38, 'República', { fondo: CREAM, tinta: 0x24211d });
  aviso('frente', 11.3, 12.8, 5.85, 6.2, 0.38, 'de Colombia', { fondo: CREAM, tinta: 0x24211d });

  // ---------- PODIUM ----------
  caja(0.1, 2.3, 0, 6.1, 0.4, 14.7, 'concreto', STONE);
  caja(2.3, 9, 0, 5.7, 0.4, 3.2, 'concreto', STONE);
  caja(9, 10, 0, 5.7, 1.8, 3.2, 'liso', DARK);
  techo(0.1, 1.7, 0.4, 14.7, 6.11, 'concreto', ROOF);
  caja(0.1, 0.3, 6.1, 6.35, 0.4, 14.7, 'concreto', CREAM);
  caja(0.1, 2.2, 5.65, 6.35, 0.2, 0.42, 'concreto', CREAM);
  caja(0.1, 9, 2.95, 3.65, 0.15, 0.42, 'concreto', CREAM);
  caja(0.1, 9, 0, 0.35, 0.25, 0.42, 'concreto', STONE);
  caja(0.1, 0.4, 0, 5.65, 0.2, 0.42, 'concreto', STONE);
  // Angled bay turning into the entrance
  const slant = (y0, y1, off, mat, col) =>
    cuad([9, y0, 0.4 - off], [10 + off * 0.7, y0, 1.8 - off * 0.4],
         [10 + off * 0.7, y1, 1.8 - off * 0.4], [9, y1, 0.4 - off], mat, col);
  slant(0, 0.35, 0.05, 'concreto', STONE);
  slant(0.35, 2.95, 0, 'liso', 0x1d3158);
  slant(2.95, 3.65, 0.2, 'concreto', CREAM);
  slant(3.65, 5.7, 0, 'vidrio', 0x3a3433);
  // Second floor window ribbon
  rejilla(0.45, 8.95, 3.7, 5.62, 5, 1, (a0, a1, b0, b1, i) => {
    ventana('frente', a0, a1, b0, b1, 0.4, { vidrio: [0x5a4b45, 0x4a413e, 0x6b6460, 0x5d5551, 0x3f3a39][i], marco: 0x241f1d });
  }, { margenX: 0.03, margenY: 0 });

  // ---------- SHOPFRONT (UNIR) ----------
  ventana('frente', 0.45, 2.85, 0.4, 2.92, 0.4, { vidrio: 0x2c3444, marco: FRAME });
  pano('frente', 0.55, 2.75, 0.5, 2.8, 0.32, 'liso', 0xa98c5e);
  pano('frente', 0.55, 1.65, 1.75, 2.8, 0.31, 'liso', 0x1f5fae);
  aviso('frente', 0.6, 1.6, 2.35, 2.7, 0.3, 'MAESTRÍAS', { fondo: 0x1f5fae, tinta: 0xffffff });
  aviso('frente', 0.6, 1.6, 1.9, 2.25, 0.3, 'OFICIALES', { fondo: 0x1f5fae, tinta: 0xffffff });
  for (let i = 0; i < 6; i++) {
    const x = 0.65 + i * 0.35;
    pano('frente', x, x + 0.27, 0.55, 1.3, 0.3, 'liso', 0x1b1d28);
    pano('frente', x + 0.07, x + 0.2, 1.3, 1.5, 0.3, 'liso', 0xb98a6b);
  }
  ventana('frente', 2.9, 3.85, 0.4, 2.92, 0.4, { vidrio: 0x2c3444, marco: FRAME });
  pano('frente', 3, 3.75, 0.5, 2.8, 0.32, 'liso', 0x2a78bd);
  pano('frente', 3.1, 3.65, 1.75, 2.6, 0.31, 'liso', 0xd2c2b2);
  // Glass shop entrance
  ventana('frente', 3.9, 5.7, 0.05, 2.92, 0.25, { vidrio: 0x20242b, marco: FRAME, nx: 3 });
  aviso('frente', 4.55, 5.05, 2.2, 2.45, 0.17, 'UNIR', { fondo: 0x2a78bd, tinta: 0xffffff });
  // Blue panel
  ventana('frente', 5.75, 7.45, 0.4, 2.92, 0.4, { vidrio: 0x2c3444, marco: FRAME });
  pano('frente', 5.82, 7.38, 0.47, 2.85, 0.32, 'liso', 0x2869ae);
  aviso('frente', 5.95, 7.2, 2.2, 2.75, 0.3, 'unir', { fondo: 0x2869ae, tinta: 0xffffff });
  aviso('frente', 5.95, 6.5, 1.5, 1.8, 0.3, 'LA', { fondo: 0x2869ae, tinta: 0xffffff });
  aviso('frente', 5.95, 7.25, 1.12, 1.48, 0.3, 'FUERZA', { fondo: 0x2869ae, tinta: 0xffffff });
  aviso('frente', 5.95, 6.7, 0.84, 1.1, 0.3, 'QUE', { fondo: 0x2869ae, tinta: 0xffffff });
  aviso('frente', 5.95, 7.25, 0.54, 0.82, 0.3, 'NECESITAS', { fondo: 0x2869ae, tinta: 0xffffff });
  // Graduates poster
  ventana('frente', 7.5, 8.95, 0.4, 2.92, 0.4, { vidrio: 0x2c3444, marco: FRAME });
  pano('frente', 7.57, 8.9, 0.47, 2.85, 0.32, 'liso', 0x1d3158);
  pano('frente', 7.65, 8.3, 2.05, 2.7, 0.31, 'liso', 0x2869ae);
  for (const [x, col] of [[7.65, 0xd2a044], [8.25, 0xb03a32]]) {
    pano('frente', x, x + 0.55, 0.5, 1.3, 0.3, 'liso', col);
    pano('frente', x + 0.15, x + 0.4, 1.3, 1.65, 0.3, 'liso', 0x8a5b43);
    pano('frente', x + 0.08, x + 0.47, 1.65, 1.78, 0.3, 'liso', col);
  }

  // ---------- MAIN ENTRANCE (recessed) ----------
  caja(9.9, 13.2, 0, 0.15, 1.5, 3.2, 'concreto', GREY);
  caja(9.95, 13.2, 0.15, 0.3, 2, 3.2, 'concreto', GREY);
  caja(10, 13.2, 2.95, 3.6, 2.85, 3.2, 'liso', 0x2a2220);
  aviso('frente', 10.7, 12.1, 3.05, 3.5, 2.83, '796', { fondo: 0x2a2220, tinta: 0xc9b48a });
  rejilla(10, 13.2, 3.65, 5.65, 3, 1, (a0, a1, b0, b1) => {
    ventana('frente', a0, a1, b0, b1, 3.2, { vidrio: 0x41322e, marco: FRAME });
  }, { margenX: 0.03, margenY: 0 });
  ventana('frente', 10.05, 10.75, 0.3, 2.9, 3.2, { vidrio: 0x24201f, marco: FRAME });
  ventana('frente', 10.8, 11.8, 0.3, 2.9, 3.2, { vidrio: 0x1c1b1d, marco: 0x4a4a4c, nx: 2 });
  ventana('frente', 11.85, 13.15, 0.3, 2.9, 3.2, { vidrio: 0x2b2726, marco: FRAME });
  pano('frente', 11.95, 13.05, 0.65, 1.2, 3.11, 'liso', 0xc9c8c2);
  for (const x of [10.6, 12.4]) caja(x, x + 0.25, 5.62, 5.7, 1.4, 1.65, 'liso', 0xf2ead2);
  // Street number and cameras on the stone fin
  aviso('frente', 13.23, 13.62, 3.05, 3.3, 0.6, '796', { fondo: STONE, tinta: 0x2a2622 });
  caja(13.3, 13.5, 5.6, 5.8, 0.35, 0.62, 'metal', 0xdedede);
  caja(13.3, 13.55, 7.9, 8.1, 0.3, 0.62, 'metal', 0x8d8d8d);

  // ---------- PODIUM LEFT SIDE ----------
  pano('izq', 1.2, 14.6, 0, 2.8, 0.085, 'liso', 0x55585b);
  caja(0.03, 0.1, 2.8, 2.98, 1, 14.7, 'concreto', STONE2);
  pano('izq', 4, 7.4, 0, 2.5, 0.07, 'liso', 0x141517);
  pano('izq', 9, 13, 0, 2.5, 0.07, 'metal', 0x33363a);
  for (let i = 1; i < 8; i++) pano('izq', 9, 13, i * 0.31, i * 0.31 + 0.03, 0.06, 'metal', 0x202225);
  for (let z = 3; z < 14; z += 2.4) pano('izq', z, z + 0.03, 3, 6.3, 0.085, 'liso', JOINT);

  // ---------- LOW RIGHT WING WITH TERRACE ----------
  caja(13.65, 17, 0, 6, 5, 34.5, 'concreto', STONE);
  techo(13.65, 17, 5, 34.5, 6.02, 'concreto', 0x99958c);
  caja(13.65, 17, 5.6, 6.15, 4.88, 5.1, 'concreto', CREAM);
  ventana('frente', 13.85, 16.8, 3.7, 5.55, 5, { vidrio: 0x3b3a3c, marco: FRAME, nx: 3 });
  pano('frente', 13.65, 17, 2.7, 2.74, 4.985, 'liso', JOINT);
  pano('frente', 13.9, 16.8, 0, 1.9, 4.98, 'liso', 0x101113);
  caja(13.75, 16.95, 1.9, 2.1, 4.87, 5, 'metal', 0x4a4b4d);
  baranda('frente', 13.7, 17, 6.15, 4.95, { alto: 0.95, color: 0x55585a, vidrio: 0x8fa3a6 });
  baranda('der', 5, 16, 6, 16.95, { alto: 1.1, color: 0x55585a, vidrio: 0x8fa3a6 });
  // Terrace umbrella
  caja(15.4, 15.46, 6, 8.2, 7, 7.06, 'metal', 0x444444);
  const ux = 15.43, uz = 7.03, r = 1.35;
  const corners = [[ux - r, uz - r], [ux + r, uz - r], [ux + r, uz + r], [ux - r, uz + r]];
  for (let i = 0; i < 4; i++) {
    const a = corners[i], b = corners[(i + 1) % 4];
    cuad([a[0], 7.75, a[1]], [b[0], 7.75, b[1]],
      [ux + (b[0] - ux) * 0.03, 8.25, uz + (b[1] - uz) * 0.03],
      [ux + (a[0] - ux) * 0.03, 8.25, uz + (a[1] - uz) * 0.03], 'liso', 0x55524e);
  }
  for (let z = 17; z < 32; z += 3)
    ventana('der', z, z + 2.2, 3.7, 5.4, 17, { vidrio: 0x44464c, marco: FRAME, nx: 2 });

  // ---------- LOW REAR VOLUME ----------
  caja(0.3, 2.3, 0, 6, 18.75, 34.5, 'concreto', STONE);
  caja(2.3, 13.65, 0, 6, 28.3, 34.5, 'concreto', STONE);
  techo(0.3, 1.7, 18.75, 28.3, 6.02, 'concreto', ROOF);
  techo(0.3, 13.65, 28.3, 34.5, 6.02, 'concreto', ROOF);
  caja(0.3, 17, 6, 6.4, 34.3, 34.5, 'concreto', CREAM);
  caja(0.3, 0.5, 6, 6.4, 18.75, 34.3, 'concreto', CREAM);
  rejilla(1, 16.4, 3.7, 5.4, 6, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 34.5, { vidrio: 0x44464c, marco: FRAME, nx: 2 });
  }, { margenX: 0.15, margenY: 0 });
  pano('fondo', 2, 5.5, 0, 2.6, 34.52, 'metal', 0x4a4d50);
  ventana('fondo', 7.5, 9.3, 0.05, 2.5, 34.5, { vidrio: 0x2b2d31, marco: FRAME, nx: 2 });
}
