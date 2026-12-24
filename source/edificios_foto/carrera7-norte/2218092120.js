export const medidas = { ancho: 16.4, fondo: 11.4, alto: 13.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d4d8, GRIS = 0xb9b8b4, ROSA = 0xc877b8, CORN = 0xb3b0a8;
  const MARCO = 0xa9acae, OSC = 0x4a4340, VID = 0x5d6874, CORT = 0x8b9099, NEGRO = 0x23282d;
  const XR = 15.7;

  // ---------- oblique helpers: u along the wall, d outward from it ----------
  const F = (u, d) => { const x = 0.02 + u * 0.962; return [x, 0.0552 * x - d]; };
  const B = (u, d) => [0.02 + u * 0.9646 + d * 0.2639, 11.3 - u * 0.2639 + d * 0.9646];
  const P = (M, u, y, d) => { const q = M(u, d); return [q[0], y, q[1]]; };
  const plano = (M, a0, a1, y0, y1, d, mat, col) =>
    cuad(P(M, a0, y0, d), P(M, a1, y0, d), P(M, a1, y1, d), P(M, a0, y1, d), mat, col);
  const bloque = (M, a0, a1, y0, y1, d0, d1, mat, col) => {
    plano(M, a0, a1, y0, y1, d1, mat, col);
    cuad(P(M, a0, y0, d0), P(M, a0, y0, d1), P(M, a0, y1, d1), P(M, a0, y1, d0), mat, col);
    cuad(P(M, a1, y0, d1), P(M, a1, y0, d0), P(M, a1, y1, d0), P(M, a1, y1, d1), mat, col);
    cuad(P(M, a0, y1, d1), P(M, a1, y1, d1), P(M, a1, y1, d0), P(M, a0, y1, d0), mat, col);
    cuad(P(M, a0, y0, d0), P(M, a1, y0, d0), P(M, a1, y0, d1), P(M, a0, y0, d1), mat, col);
  };
  // window: cortes = inner mullion positions (fractions), cols = colour of each pane
  const vent = (M, a0, a1, y0, y1, cortes, cols, s = 0.07) => {
    const L = a1 - a0, c = [0].concat(cortes, [1]);
    for (let i = 0; i < c.length - 1; i++)
      plano(M, a0 + L * c[i], a0 + L * c[i + 1], y0, y1, s * 0.35, 'vidrio', cols[i % cols.length]);
    const g = 0.055;
    bloque(M, a0, a1, y1 - g, y1, 0, s, 'metal', OSC);
    bloque(M, a0 - 0.03, a1 + 0.03, y0 - 0.05, y0 + 0.04, 0, s * 1.3, 'metal', OSC);
    bloque(M, a0, a0 + g, y0, y1, 0, s, 'metal', OSC);
    bloque(M, a1 - g, a1, y0, y1, 0, s, 'metal', OSC);
    for (const k of cortes)
      bloque(M, a0 + L * k - 0.025, a0 + L * k + 0.025, y0 + 0.04, y1 - g, 0, s * 0.85, 'metal', MARCO);
  };
  const letrero = (a0, a1, y0, y1, d, texto, fondo, tinta) => {
    const q = F(a0, d), r = F(a1, d);
    aviso('frente', q[0], r[0], y0, y1, q[1] - 0.01, texto, { fondo, tinta });
  };
  const muros = (pts, y0, y1, cols, mats) => {
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mats[i % mats.length], cols[i % cols.length]);
    }
  };
  const anillo = (o, n, y, mat, col) => {
    for (let i = 0; i < o.length; i++) {
      const j = (i + 1) % o.length;
      cuad([o[i][0], y, o[i][1]], [o[j][0], y, o[j][1]], [n[j][0], y, n[j][1]], [n[i][0], y, n[i][1]], mat, col);
    }
  };

  // ---------- massing ----------
  const base = [[0.02, 0.6], [XR, 1.467], [XR, 6.7], [11.9, 8.05], [0.02, 11.3]];
  const planta = [[0.02, 0], [XR, 0.867], [XR, 6.7], [11.9, 8.05], [0.02, 11.3]];
  const corn = [[0.02, -0.34], [16.05, 0.53], [16.05, 6.58], [11.9, 8.07], [0.02, 11.36]];
  const dentro = [[0.22, 0.05], [15.8, 0.9], [15.8, 6.4], [11.8, 7.82], [0.22, 11.05]];
  const mats = ['liso', 'liso', 'concreto', 'concreto', 'ladrillo'];
  muros(base, 0, 2.85, [0x4c4a4a, ROSA, GRIS, GRIS, 0x9a6a54], mats);
  muros(planta, 2.85, 10.75, [BLANCO, GRIS, GRIS, GRIS, 0x9a6a54], mats);
  cuad([0.02, 2.85, 0], [XR, 2.85, 0.867], [XR, 2.85, 1.467], [0.02, 2.85, 0.6], 'liso', 0x8f8f90);
  // parapet band, projecting
  muros(corn, 10.75, 12, [CORN], ['concreto']);
  muros(dentro, 11.05, 12, [0xa09d96], ['concreto']);
  anillo(corn, planta, 10.75, 'concreto', 0x908e88);
  anillo(corn, dentro, 12, 'concreto', 0x7d7b76);
  // roof slab
  cuad([0.22, 11.1, 0.05], [8, 11.1, 0.47], [11.8, 11.1, 7.82], [0.22, 11.1, 11.05], 'concreto', 0x8d8a84);
  cuad([8, 11.1, 0.47], [15.8, 11.1, 0.9], [15.8, 11.1, 6.4], [11.8, 11.1, 7.82], 'concreto', 0x8d8a84);
  // dark coping and weathering on the parapet
  bloque(F, 0, 16.6, 11.94, 12.02, 0.3, 0.39, 'concreto', 0x6d6b67);
  const manchas = [[7.6, 8.1, 11.0, 11.25], [12.9, 13.4, 11.2, 11.45], [13.6, 14.3, 10.8, 10.95], [14.9, 15.5, 11.15, 11.3], [14.6, 15.1, 10.8, 10.98], [11.2, 11.5, 10.95, 11.1]];
  for (const m of manchas) plano(F, m[0], m[1], m[2], m[3], 0.375, 'ladrillo', 0x8a5e4a);
  for (let i = 0; i < 14; i++) {
    const u = 0.5 + i * 1.15, h = 0.2 + ((i * 7) % 5) * 0.09;
    plano(F, u, u + 0.35 + (i % 3) * 0.2, 11.94 - h, 11.94, 0.37, 'concreto', 0x99968f);
  }

  // ---------- front, 4th floor ----------
  const T = [1 / 3, 2 / 3];
  vent(F, 0.12, 2.94, 9.35, 10.6, T, [VID, CORT, VID]);
  vent(F, 3.35, 5.93, 9.35, 10.6, T, [CORT, CORT, VID]);
  vent(F, 6.47, 8.95, 9.8, 10.6, T, [VID, VID, 0x4d5660]);
  vent(F, 9.5, 12.3, 9.35, 10.6, [0.13, 0.48, 0.87], [VID, CORT, CORT, CORT]);
  bloque(F, 12.3, 12.8, 9.33, 10.62, 0, 0.05, 'liso', 0x2f56a0);
  vent(F, 12.8, 15.86, 9.35, 10.6, [0.12, 0.46, 0.82], [VID, CORT, CORT, VID]);
  // 3rd floor
  vent(F, 0.15, 2.8, 6.95, 8.15, T, [VID, CORT, CORT]);
  vent(F, 3.2, 5.83, 6.95, 8.15, T, [CORT, 0x8d8282, CORT]);
  vent(F, 6.4, 8.85, 7.4, 8.15, T, [0x7c5b66, 0x7c5b66, 0x3c3336]);
  vent(F, 9.4, 12.3, 6.95, 8.15, [0.15, 0.48, 0.83], [VID, VID, 0x56616e, VID]);
  vent(F, 12.7, 15.85, 6.95, 8.15, [0.12, 0.47, 0.84], [VID, 0xa3a7ad, 0xb0b3b7, VID]);
  // 2nd floor: tall glazing
  vent(F, 0.15, 5.7, 3.78, 5.75, [0.2, 0.4, 0.6, 0.8], [0x9a9f9c, 0x8c918f, 0xa0a4a1]);
  vent(F, 6.35, 8.0, 4.9, 5.6, [0.45], [0xa5a9ac, VID]);
  cuad(P(F, 7.12, 5.55, 0.07), P(F, 7.96, 5.55, 0.07), P(F, 7.96, 5.05, 0.38), P(F, 7.12, 5.05, 0.38), 'vidrio', 0xaab4bb);
  vent(F, 8.7, 15.9, 3.72, 5.8, [0.165, 0.32, 0.485, 0.64, 0.805], [0x4b4b4a, 0x6e5143, 0x7d5140, 0x77493a, 0x805241, 0x7a4d3d]);
  bloque(F, 8.4, 8.6, 6.15, 6.35, 0, 0.03, 'metal', 0x55524f);
  bloque(F, 5.98, 6.05, 3.7, 8.3, 0, 0.07, 'metal', 0x77787a);
  bloque(F, 16.02, 16.09, 3.7, 10.75, 0, 0.06, 'metal', 0xa5a5a7);

  // ---------- ground floor: Oil Filter's ----------
  const R = -0.6, NAVY = 0x1e2f5c, ROJO = 0x8f2f2c;
  bloque(F, 0, 8.4, 2.6, 2.85, R, 0, 'liso', BLANCO);
  bloque(F, 0, 0.25, 0, 2.6, R, 0, 'liso', BLANCO);
  bloque(F, 0.25, 2.45, 0, 1.15, R, 0, 'liso', BLANCO);
  bloque(F, 2.45, 3.7, 0, 2.6, R, 0, 'liso', BLANCO);
  bloque(F, 5.8, 6.5, 0, 2.6, R, 0, 'liso', BLANCO);
  for (const t of [[0, 2.72], [3.43, 3.7], [5.8, 6.35]]) {
    bloque(F, t[0], t[1], 0, 0.9, 0, 0.03, 'liso', ROJO);
    bloque(F, t[0], t[1], 0.9, 1.15, 0, 0.035, 'liso', NAVY);
  }
  bloque(F, 2.78, 3.38, 0.12, 2.3, 0, 0.04, 'metal', 0xe2e3e4);
  for (let i = 0; i < 6; i++) plano(F, 2.86, 3.3, 1.3 + i * 0.15, 1.36 + i * 0.15, 0.045, 'metal', 0xb7babd);
  plano(F, 0.25, 2.45, 1.15, 2.6, -0.3, 'vidrio', NEGRO);
  bloque(F, 1.3, 1.36, 1.15, 2.6, -0.3, -0.22, 'metal', 0xc8cacc);
  plano(F, 3.7, 5.8, 0, 2.6, -0.5, 'vidrio', NEGRO);
  bloque(F, 4.7, 4.76, 0, 2.6, -0.5, -0.42, 'metal', 0xc8cacc);
  bloque(F, 3.9, 4.55, 0.15, 1.1, -0.5, -0.25, 'liso', 0x35507e);
  bloque(F, 0, 6.45, 0, 0.13, 0, 0.35, 'concreto', 0xa3a19c);
  bloque(F, 0, 7.05, 2.85, 3.7, 0, 0.14, 'liso', NAVY);
  letrero(0.15, 1.15, 2.98, 3.58, 0.14, 'Oil', NAVY, 0xf0a22c);
  letrero(1.15, 2.9, 2.98, 3.58, 0.14, "Filter's", NAVY, 0xffffff);
  letrero(3.0, 4.9, 3.05, 3.35, 0.14, 'Hacemos feliz a tu carro', NAVY, 0xe8ecf4);
  letrero(5.0, 5.9, 3.1, 3.5, 0.14, 'Mobil', NAVY, 0xffffff);
  letrero(6.0, 6.95, 3.1, 3.5, 0.14, 'Shell', NAVY, 0xf2c230);

  // lattice and white entrance door
  bloque(F, 8.3, 8.4, 0, 2.6, R, 0, 'liso', BLANCO);
  plano(F, 6.5, 8.3, 0, 2.6, -0.2, 'vidrio', 0x3a3d40);
  bloque(F, 6.5, 7.3, 0, 0.75, -0.2, 0, 'liso', 0xc5c5c6);
  for (let i = 0; i <= 6; i++) bloque(F, 6.5 + i * 0.125, 6.53 + i * 0.125, 0.75, 2.6, -0.06, -0.02, 'metal', 0xe6e6e6);
  for (let j = 0; j <= 8; j++) plano(F, 6.5, 8.3, 0.8 + j * 0.22, 0.83 + j * 0.22, -0.05, 'metal', 0xe6e6e6);
  bloque(F, 7.3, 8.3, 0, 1.35, -0.2, -0.02, 'metal', 0xe0e1e2);
  bloque(F, 7.3, 8.3, 2.0, 2.12, -0.2, -0.02, 'metal', 0xe0e1e2);
  bloque(F, 7.3, 7.45, 0, 2.6, -0.2, -0.01, 'metal', 0xe0e1e2);
  bloque(F, 8.15, 8.3, 0, 2.6, -0.2, -0.01, 'metal', 0xe0e1e2);
  for (let i = 1; i < 6; i++) plano(F, 7.45 + i * 0.12, 7.475 + i * 0.12, 1.35, 2.6, -0.04, 'metal', 0xe6e6e6);
  bloque(F, 6.55, 7.0, 0.05, 0.6, 0, 0.12, 'metal', 0xb0b0ae);

  // ---------- ground floor: fumigation shop ----------
  const AMA = 0xd79a2b;
  bloque(F, 8.4, 8.78, 0, 2.85, R, 0.05, 'liso', AMA);
  bloque(F, 11.45, 11.9, 0, 2.85, R, 0.05, 'liso', AMA);
  bloque(F, 8.78, 11.45, 2.3, 2.85, R, 0.02, 'metal', 0x8e2b26);
  for (let i = 0; i < 4; i++) plano(F, 8.78, 11.45, 2.36 + i * 0.12, 2.39 + i * 0.12, 0.028, 'metal', 0x6c1f1c);
  plano(F, 8.78, 11.45, 0, 2.3, -0.45, 'vidrio', NEGRO);
  for (const u of [8.82, 9.65, 10.05, 10.75, 11.38]) bloque(F, u, u + 0.06, 0, 2.3, -0.45, -0.36, 'metal', 0xd5d6d7);
  bloque(F, 8.82, 9.65, 0.1, 0.7, -0.45, -0.38, 'liso', 0xd8d8d6);
  bloque(F, 8.4, 12.92, 2.82, 3.7, 0, 0.14, 'liso', 0xd8a838);
  letrero(8.55, 10.6, 3.25, 3.64, 0.14, 'FOMIGA', 0xd8a838, 0x8c2a22);
  letrero(8.75, 10.6, 2.92, 3.2, 0.14, 'DEL NORTE', 0xd8a838, 0x8c2a22);
  ['Fumigación •', 'Señalización •', 'Lavado de Tanques •', 'Manipulación de Alimentos •'].forEach((t, i) =>
    letrero(11.1, 12.85, 3.46 - i * 0.2, 3.64 - i * 0.2, 0.14, t, 0xd8a838, 0x5a2a1c));
  // flame logo above the sign
  const llama = (c, y, w, h, d, col) => {
    cuad(P(F, c, y, d), P(F, c + w, y + h * 0.3, d), P(F, c + w * 0.25, y + h * 0.62, d), P(F, c - w, y + h * 0.35, d), 'liso', col);
    cuad(P(F, c - w, y + h * 0.35, d), P(F, c + w * 0.6, y + h * 0.5, d), P(F, c + w * 0.1, y + h * 0.75, d), P(F, c - w * 0.1, y + h, d), 'liso', col);
  };
  llama(10.75, 3.6, 0.36, 1.15, 0.15, 0xb8432a);
  llama(10.77, 3.63, 0.2, 0.65, 0.165, 0xe88a35);

  // ---------- ground floor: Andrea ----------
  bloque(F, 11.9, 16.3, 2.5, 2.85, R, 0, 'liso', BLANCO);
  bloque(F, 13.0, 13.3, 0, 2.5, R, 0, 'liso', 0xd9dadb);
  bloque(F, 15.75, 16.3, 0, 2.5, R, 0, 'liso', 0xc9cacd);
  plano(F, 11.9, 13.0, 0, 2.5, -0.5, 'vidrio', NEGRO);
  const prod = [0xc9a42c, 0xb23a30, 0x3f7a4a, 0xd8d3c4, 0x35609a];
  for (let j = 0; j < 5; j++) {
    bloque(F, 11.9, 13.0, 0.3 + j * 0.42, 0.34 + j * 0.42, -0.5, -0.2, 'metal', 0x8a7a50);
    for (let i = 0; i < 5; i++)
      bloque(F, 11.95 + i * 0.21, 12.1 + i * 0.21, 0.34 + j * 0.42, 0.58 + j * 0.42, -0.5, -0.27, 'liso', prod[(i + j * 2) % 5]);
  }
  plano(F, 13.3, 15.75, 0, 2.5, -0.5, 'vidrio', 0x2d2b2b);
  bloque(F, 14.55, 15.75, 0, 1.15, -0.5, -0.05, 'liso', 0xd6d7d8);
  bloque(F, 14.5, 15.75, 1.15, 1.21, -0.5, 0.02, 'metal', 0xb0b2b4);
  bloque(F, 14.8, 15.6, 1.3, 1.8, -0.5, -0.3, 'liso', 0x8c4a3a);
  bloque(F, 13.3, 15.75, 2.05, 2.5, -0.3, -0.15, 'metal', 0x86817b);
  for (let i = 0; i < 4; i++) plano(F, 13.3, 15.75, 2.1 + i * 0.1, 2.12 + i * 0.1, -0.14, 'metal', 0x5f5b57);
  bloque(F, 13.0, 16.3, 0, 0.18, 0, 0.5, 'concreto', 0x95928c);
  bloque(F, 12.95, 16.3, 2.88, 3.68, 0, 0.14, 'liso', 0x78b4da);
  letrero(13.3, 15.0, 3.3, 3.64, 0.14, 'ANDREA', 0x78b4da, 0x2b5da6);
  letrero(13.05, 15.1, 3.1, 3.28, 0.14, 'CIGARRERIA • PANADERIA', 0x78b4da, 0x244c8c);
  letrero(13.05, 15.1, 2.91, 3.08, 0.14, 'TINTO • AROMATICA • CAFE', 0x78b4da, 0x244c8c);
  letrero(15.2, 16.25, 3.05, 3.5, 0.14, 'POSTOBON', 0x3f7fc0, 0xffffff);
  // awning
  const LONA = 0x2b3a58;
  cuad(P(F, 11.7, 2.84, 0), P(F, 15.9, 2.84, 0), P(F, 15.9, 2.45, 1.1), P(F, 11.7, 2.45, 1.1), 'liso', LONA);
  plano(F, 11.7, 15.9, 2.25, 2.45, 1.1, 'liso', 0x35466a);
  for (const u of [11.72, 15.85])
    cuad(P(F, u, 2.84, 0), P(F, u, 2.78, 0), P(F, u, 2.4, 1.1), P(F, u, 2.45, 1.1), 'metal', 0xc8cacc);

  // ---------- right side ----------
  const S = XR + 0.01;
  pano('der', 0.867, 6.7, 0, 7.0, S, 'liso', ROSA);
  const vs = { marco: 0xd0d2d3, nx: 3, ny: 1, grosor: 0.05 };
  ventana('der', 1.5, 3.05, 9.3, 10.6, XR, Object.assign({ vidrio: 0x8a97a3 }, vs));
  ventana('der', 3.95, 5.35, 9.3, 10.5, XR, Object.assign({ vidrio: 0xa3aeb6 }, vs));
  ventana('der', 1.5, 3.05, 6.95, 8.2, S, Object.assign({ vidrio: 0x9aa4ab }, vs));
  ventana('der', 3.95, 5.35, 6.95, 8.15, XR, Object.assign({ vidrio: 0xb0b7ba }, vs));
  ventana('der', 1.5, 3.05, 4.35, 5.65, S, { vidrio: 0x6f7772, marco: 0xb9b5a4, nx: 4, ny: 1, grosor: 0.05 });
  for (const v of [[1.45, 3.1, 9.23], [3.9, 5.4, 9.23], [1.45, 3.1, 6.88], [3.9, 5.4, 6.88], [1.45, 3.1, 4.28]])
    caja(XR, XR + 0.11, v[2], v[2] + 0.07, v[0], v[1], 'concreto', OSC);
  // side sign and corner strip
  caja(XR, XR + 0.12, 3.3, 4.15, 0.95, 3.3, 'liso', 0x78b4da);
  aviso('der', 1.05, 3.2, 3.75, 4.12, XR + 0.13, 'ANDREA', { fondo: 0x78b4da, tinta: 0x2b5da6 });
  aviso('der', 1.05, 3.2, 3.36, 3.72, XR + 0.13, 'CIGARRERIA • CAFE', { fondo: 0x78b4da, tinta: 0x244c8c });
  // pink roller door on the second floor
  caja(XR, XR + 0.06, 2.85, 5.3, 3.85, 5.5, 'liso', 0xb565a6);
  pano('der', 3.97, 5.38, 2.85, 5.18, XR + 0.07, 'metal', 0xc56fae);
  for (let i = 0; i < 15; i++) pano('der', 3.97, 5.38, 2.98 + i * 0.15, 3.01 + i * 0.15, XR + 0.075, 'metal', 0x98508a);
  caja(XR, XR + 0.05, 5.55, 5.95, 3.75, 5.55, 'liso', 0xd9c34a);
  aviso('der', 3.8, 5.5, 5.58, 5.92, XR + 0.06, 'SE ARRIENDA', { fondo: 0xd9c34a, tinta: 0x5a3a20 });
  // barred ground window
  ventana('der', 3.6, 4.7, 1.2, 2.3, S, { vidrio: 0x4a4b4d, marco: 0xd0cfcf, nx: 6, ny: 4, grosor: 0.035 });
  caja(XR, XR + 0.25, 2.42, 2.5, 3.4, 4.0, 'concreto', 0x9a8f8c);
  // landing, stair and plinth
  const X2 = 16.32;
  caja(XR, X2, 2.73, 2.85, 3.6, 4.95, 'metal', 0x5b4a44);
  for (const z of [3.7, 4.8])
    cuad([XR, 2.05, z], [XR, 2.15, z], [X2 - 0.05, 2.75, z], [X2 - 0.05, 2.65, z], 'metal', 0x4a3c38);
  caja(XR, X2, 0, 1.15, 4.95, 6.45, 'liso', ROSA);
  for (let i = 0; i < 8; i++) {
    const y = 2.65 - i * 0.2, z = 4.95 + i * 0.1875;
    caja(XR, X2, y - 0.2, y, z, z + 0.1875, 'concreto', 0x9b8480);
  }
  for (const x of [X2 - 0.03, XR + 0.05])
    cuad([x, 2.4, 4.95], [x, 2.62, 4.95], [x, 1.3, 6.45], [x, 1.08, 6.45], 'metal', 0xb868a4);
  baranda('der', 3.6, 4.95, 2.85, X2 - 0.04, { alto: 0.95, color: 0xc77ab4, cada: 0.2 });
  for (let i = 0; i <= 5; i++) {
    const z = 4.97 + i * 0.285, y = 2.62 - (z - 4.95) * 0.89;
    caja(X2 - 0.045, X2 - 0.01, y - 0.2, y + 0.95, z, z + 0.035, 'metal', 0xc77ab4);
  }
  for (const h of [0.5, 0.92])
    cuad([X2 - 0.03, 2.62 + h, 4.95], [X2 - 0.03, 2.67 + h, 4.95], [X2 - 0.03, 1.34 + h, 6.43], [X2 - 0.03, 1.29 + h, 6.43], 'metal', 0xc77ab4);

  // ---------- back (inferred) ----------
  for (const y of [4.2, 6.95, 9.35])
    for (const u of [1.3, 4.7, 8.3]) vent(B, u, u + 2, y, y + 1.15, [0.5], [VID, CORT], 0.03);
  plano(B, 5, 5.95, 0, 2.15, 0.02, 'metal', 0x6d6f70);

  // ---------- rooftop ----------
  const TEJA = 0xd9cfae;
  for (const x of [4.6, 6.4, 8.2]) {
    caja(x, x + 0.07, 11.1, 13.0, 0.75, 0.82, 'metal', 0xc9c4b4);
    caja(x, x + 0.07, 11.1, 13.35, 3.4, 3.47, 'metal', 0xc9c4b4);
    cuad([x, 12.9, 0.6], [x, 13.0, 0.6], [x, 13.4, 3.6], [x, 13.3, 3.6], 'metal', 0xb8b09a);
  }
  cuad([4.4, 13.0, 0.55], [8.5, 13.0, 0.55], [8.5, 13.42, 3.65], [4.4, 13.42, 3.65], 'liso', TEJA);
  for (let i = 0; i <= 16; i++) {
    const x = 4.4 + i * 0.25;
    cuad([x, 13.02, 0.54], [x + 0.08, 13.02, 0.54], [x + 0.08, 13.44, 3.65], [x, 13.44, 3.65], 'liso', 0xb9ae8d);
  }
  caja(4.4, 8.5, 12.92, 13.0, 0.56, 0.62, 'metal', 0xc9c4b4);
  // blue water tank
  const oct = (cx, cz, r) => {
    const o = [];
    for (let i = 0; i < 8; i++) o.push([cx + r * Math.cos(i * Math.PI / 4), cz + r * Math.sin(i * Math.PI / 4)]);
    return o;
  };
  caja(11.3, 12.9, 11.1, 11.5, 3.7, 5.3, 'concreto', 0x9a9790);
  const t1 = oct(12.1, 4.5, 0.65), t2 = oct(12.1, 4.5, 0.3);
  muros(t1, 11.5, 12.6, [0x2458a8], ['liso']);
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8;
    cuad([t1[i][0], 12.6, t1[i][1]], [t1[j][0], 12.6, t1[j][1]], [t2[j][0], 12.8, t2[j][1]], [t2[i][0], 12.8, t2[i][1]], 'liso', 0x2f68bb);
  }
  caja(11.88, 12.32, 12.72, 12.86, 4.28, 4.72, 'liso', 0x1d4a90);
  // corner antenna
  caja(15.55, 15.6, 11.1, 13.1, 1.1, 1.15, 'metal', 0x4a4c50);
  caja(15.52, 15.63, 12.75, 12.8, 1.07, 1.18, 'metal', 0x4a4c50);
}
