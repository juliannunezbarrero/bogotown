export const medidas = { ancho: 11.9, fondo: 18.4, alto: 5.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9b9a95, CREMA = 0xcfcabd, BLANCO = 0xe6e6e1, AZUL = 0x1d4597;
  const VERDE = 0x5fae3c, ROJO = 0xb3262c, OSCURO = 0x2b2e30, ACERO = 0x7f8a88;
  const LAMINA = 0x8d908e, XD = 4.3;

  // ---------- Main volumes, stepped to follow the lot ----------
  caja(0.1, XD, 0, 5.2, 0.35, 17.4, 'concreto', 0xb5b3ac);
  caja(0.1, 1.3, 0, 3.2, 17.4, 18.3, 'concreto', 0xa5a39c);
  const tramos = [[0.35, 5.8, 11.7], [5.8, 11.6, 11.54], [11.6, 17.4, 11.38]];
  for (const [z0, z1, x1] of tramos) {
    caja(XD, x1, 0, 4.3, z0, z1, 'concreto', 0xaaa8a1);
    caja(x1 - 0.2, x1, 4.3, 4.85, z0, z1, 'concreto', GRIS);
  }
  caja(XD, 11.38, 4.3, 4.6, 17.2, 17.4, 'concreto', GRIS);

  // ---------- Roofs ----------
  inclinado(0.1, XD, 5.6, 0.35, 5.25, 17.4, 'metal', LAMINA);
  cuad([0.1, 5.2, 0.35], [0.1, 5.6, 0.35], [0.1, 5.25, 17.4], [0.1, 5.2, 17.4], 'liso', 0xa9a8a2);
  cuad([XD, 5.2, 0.35], [XD, 5.6, 0.35], [XD, 5.25, 17.4], [XD, 5.2, 17.4], 'liso', 0xa9a8a2);
  pano('fondo', 0.1, XD, 5.2, 5.25, 17.4, 'metal', LAMINA);
  for (let i = 0; i <= 10; i++) {
    const x = 0.14 + i * 0.405;
    inclinado(x, x + 0.06, 5.63, 0.35, 5.28, 17.4, 'metal', 0x747876);
  }
  inclinado(XD, 11.36, 4.72, 0.35, 4.36, 17.3, 'metal', 0x858784);
  for (let i = 0; i < 16; i++) {
    const x = XD + 0.2 + i * 0.43;
    inclinado(x, x + 0.06, 4.75, 0.35, 4.39, 17.3, 'metal', 0x6f7371);
  }
  // translucent roof sheets
  for (const x of [5.9, 8.9]) inclinado(x, x + 0.8, 4.67 + 0.02, 3.5, 4.59 + 0.02, 7.2, 'liso', 0xc3c8c0);

  // ---------- LavaSport facade ----------
  caja(0, 0.2, 0, 5.55, 0, 0.35, 'liso', BLANCO);
  caja(XD - 0.18, XD, 0, 5.55, 0, 0.35, 'concreto', 0x8c8e8b);
  caja(0.2, XD - 0.18, 4.45, 5.55, 0, 0.35, 'liso', 0x5b6063);
  caja(0, XD + 0.05, 5.55, 5.72, -0.4, 0.4, 'metal', 0x6d706d);
  // blue sign
  caja(0.12, XD - 0.05, 4.55, 5.36, -0.12, 0, 'liso', AZUL);
  aviso('frente', 1.15, 3.6, 4.86, 5.28, -0.14, 'LavaSport', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 2.1, 3.55, 4.62, 4.84, -0.14, 'LAVANDERÍA', {fondo: AZUL, tinta: 0xd5e4f5});

  function disco(cx, cy, r, z, color) {
    const n = 16;
    for (let i = 0; i < n; i += 2) {
      const pt = k => {
        const a = k * Math.PI * 2 / n;
        return [cx + r * Math.cos(a), cy + r * Math.sin(a), z];
      };
      cuad([cx, cy, z], pt(i), pt(i + 1), pt(i + 2), 'liso', color);
    }
  }
  // bubble logo
  for (const [cx, cy, r] of [[0.82, 5.0, 0.19], [0.55, 5.1, 0.11], [0.63, 4.78, 0.09], [1.04, 4.76, 0.08]]) {
    disco(cx, cy, r, -0.135, 0xe9f1fa);
    disco(cx, cy, r * 0.62, -0.145, AZUL);
  }

  // recessed glazing behind the rolling grille
  pano('frente', 0.2, XD - 0.18, 0, 4.45, 0.33, 'vidrio', 0x35504c);
  for (const x of [0.2, 1.5, 2.75, 4.04]) caja(x, x + 0.08, 0, 4.45, 0.12, 0.35, 'metal', ACERO);
  caja(0.2, XD - 0.18, 3.0, 3.1, 0.12, 0.35, 'metal', ACERO);
  caja(0.2, XD - 0.18, 0, 0.12, 0.1, 0.35, 'metal', 0x646b69);
  for (let i = 0; i < 26; i++) {
    const y = 0.22 + i * 0.163;
    caja(0.2, XD - 0.18, y, y + 0.035, 0.16, 0.2, 'metal', 0x71827d);
  }
  // door frame and handles
  for (const x of [2.1, 3.35]) caja(x, x + 0.05, 0.12, 3.0, 0.13, 0.35, 'metal', 0xa2aaa7);
  caja(2.62, 2.72, 0.95, 1.25, 0.08, 0.35, 'metal', 0xc4c8c5);

  // service discs
  const discos = [[0.85, 0x2670b8], [2.12, 0x79b843], [3.4, 0x3fa04a]];
  for (const [cx, col] of discos) {
    caja(cx - 0.05, cx + 0.05, 3.5, 4.1, 0.1, 0.2, 'metal', ACERO);
    disco(cx, 3.8, 0.5, 0.09, 0xdcebd5);
    disco(cx, 3.8, 0.41, 0.075, col);
  }
  // pictograms: car, folded garment, tie
  pano('frente', 0.6, 1.1, 3.68, 3.8, 0.06, 'liso', 0xffffff);
  pano('frente', 0.71, 0.99, 3.8, 3.92, 0.06, 'liso', 0xffffff);
  pano('frente', 1.95, 2.29, 3.62, 3.88, 0.06, 'liso', 0xf3f7ef);
  pano('frente', 2.03, 2.21, 3.88, 3.98, 0.06, 'liso', 0xf3f7ef);
  cuad([3.36, 4.02, 0.06], [3.44, 4.02, 0.06], [3.52, 3.62, 0.06], [3.28, 3.62, 0.06], 'liso', 0xf3f7ef);
  // labels
  const etiquetas = [[0.3, 1.4, 'Autoservicio', 0x2f86c5], [1.55, 2.7, 'Lavandería', 0x69ad45], [2.82, 4.02, 'Wet Cleaning', 0x69ad45]];
  for (const [a, b, t, c] of etiquetas) {
    caja(a, b, 3.07, 3.25, 0.1, 0.2, 'liso', c);
    aviso('frente', a, b, 3.07, 3.25, 0.085, t, {fondo: c, tinta: 0xffffff});
  }
  caja(1.45, 2.75, 2.78, 2.98, 0.1, 0.2, 'liso', 0xf0f0ec);
  aviso('frente', 1.45, 2.75, 2.78, 2.98, 0.085, '32 8356838', {fondo: 0xf0f0ec, tinta: 0x222222});
  caja(2.15, 3.5, 2.02, 2.22, 0.1, 0.2, 'liso', 0x39413f);
  aviso('frente', 2.15, 3.5, 2.02, 2.22, 0.085, '19A - 32', {fondo: 0x39413f, tinta: 0xffffff});

  // ---------- Weathered meter wall at the left end ----------
  caja(0.02, 0.16, 0, 3.15, -1.2, 0, 'concreto', 0x9a9184);
  caja(0.02, 1.15, 0, 3.15, -1.4, -1.2, 'concreto', 0x9a8f7d);
  caja(0.02, 1.18, 3.15, 3.22, -1.43, -1.16, 'concreto', 0x7e776b);
  caja(0.25, 0.83, 1.5, 2.15, -1.46, -1.4, 'metal', 0xb9bbb4);
  pano('frente', 0.31, 0.5, 1.84, 2.05, -1.47, 'liso', 0x4b5150);
  caja(0.55, 1.03, 0.08, 1.3, -1.43, -1.4, 'metal', 0x4a3a30);
  for (let i = 0; i < 5; i++) caja(0.57 + i * 0.1, 0.6 + i * 0.1, 0.08, 1.3, -1.46, -1.43, 'metal', 0x8a6c51);
  caja(0.55, 1.03, 0.65, 0.7, -1.47, -1.43, 'metal', 0x8a6c51);
  // faded graffiti strokes
  const trazos = [[0.2, 2.5, 0.5, 2.85], [0.45, 2.85, 0.7, 2.45], [0.65, 2.5, 0.95, 2.8], [0.1, 1.0, 0.2, 1.9], [0.88, 1.4, 1.02, 1.8]];
  for (const [a, y0, b, y1] of trazos)
    cuad([a, y0, -1.41], [a + 0.05, y0, -1.41], [b + 0.05, y1, -1.41], [b, y1, -1.41], 'liso', 0xa5563f);
  // green and white patterned panels on the inner side
  rejilla(-1.18, -0.02, 0.1, 3.1, 3, 7, (a0, a1, y0, y1, i, j) => {
    const par = (i + j) % 2 === 0;
    pano('der', a0, a1, y0, y1, 0.175, 'liso', par ? 0x4f7f3b : 0xdde2d6);
    const m = (a0 + a1) / 2, h = (y0 + y1) / 2;
    cuad([0.185, y0 + 0.05, m], [0.185, h, a1 - 0.04], [0.185, y1 - 0.05, m], [0.185, h, a0 + 0.04], 'liso', par ? 0xdde2d6 : 0x4f7f3b);
  });

  // ---------- Low shop on the right ----------
  const XF = 11.88;
  caja(XD, XF, 3.95, 4.9, 0, 0.35, 'concreto', 0xa3a4a2);
  caja(XD, XF, 4.9, 4.97, -0.04, 0.38, 'concreto', 0x858684);
  caja(XD, XF, 2.95, 3.95, 0.05, 0.35, 'liso', CREMA);
  caja(XD, XF, 2.62, 2.95, -0.04, 0.35, 'liso', ROJO);
  caja(XD, XF, 2.45, 2.62, 0, 0.35, 'liso', 0xd9d6cc);
  // rain stains and parapet joints
  for (let i = 0; i < 9; i++) {
    const x = XD + 0.45 + i * 0.82;
    pano('frente', x, x + 0.12 + (i % 3) * 0.06, 4.35 - (i % 2) * 0.2, 4.9, -0.01, 'liso', 0x8f918f);
  }
  // corrugated awning
  inclinado(XD + 0.05, XF, 3.5, -1.2, 3.97, 0.02, 'metal', 0x9c968a);
  inclinado(XD + 0.05, XF, 3.47, -1.2, 3.94, 0.02, 'metal', 0x7b766d);
  caja(XD + 0.05, XF, 3.4, 3.5, -1.23, -1.17, 'metal', 0x8b867c);
  for (let i = 0; i < 25; i++) {
    const x = XD + 0.1 + i * 0.306;
    inclinado(x, x + 0.07, 3.525, -1.2, 3.995, 0.02, 'metal', 0xb0aa9e);
  }
  for (const x of [XD + 0.1, 6.8, 9.3, XF - 0.06]) {
    caja(x, x + 0.05, 3.4, 3.45, -1.2, 0.05, 'metal', 0x55585a);
    cuad([x, 3.05, 0.05], [x, 3.12, 0.05], [x, 3.45, -1.1], [x, 3.4, -1.1], 'metal', 0x55585a);
  }
  // floodlights below the awning
  for (const x of [5.6, 8.1, 10.6]) caja(x, x + 0.4, 3.28, 3.4, -0.55, -0.35, 'metal', 0x3c3f41);

  // piers and recessed shopfront
  caja(XD, XD + 0.22, 0, 2.45, -0.02, 0.35, 'liso', ROJO);
  caja(XD + 0.22, XD + 0.4, 0, 2.45, 0, 0.35, 'liso', BLANCO);
  caja(8.05, 8.25, 0, 2.45, 0, 0.35, 'liso', 0xc9c6bc);
  caja(XF - 0.25, XF, 0, 2.45, 0, 0.35, 'liso', 0xc9c6bc);
  const vitrinas = [[XD + 0.4, 8.05], [8.25, XF - 0.25]];
  for (const [a, b] of vitrinas) {
    caja(a, b, 0, 0.18, 0.08, 0.35, 'concreto', 0x77756f);
    ventana('frente', a, b, 0.18, 2.45, 0.33, {vidrio: 0x263033, marco: OSCURO, grosor: 0.07, saliente: 0.08, nx: 4, ny: 1});
  }
  caja(6.28, 6.34, 0.95, 1.35, 0.18, 0.35, 'metal', 0xb8bcba);

  // relocation banner
  caja(6.7, 9.5, 1.6, 3.1, -0.1, 0.05, 'liso', 0x4b2454);
  aviso('frente', 7.2, 9.0, 2.78, 3.06, -0.115, 'Mr.', {fondo: 0x4b2454, tinta: 0xf0b72d});
  aviso('frente', 6.75, 9.45, 2.44, 2.77, -0.115, 'NOS TRASLADAMOS', {fondo: 0x4b2454, tinta: 0xffffff});
  aviso('frente', 6.75, 9.45, 2.17, 2.42, -0.115, 'Calle 116', {fondo: 0x4b2454, tinta: 0xf05a43});
  aviso('frente', 6.75, 9.45, 1.93, 2.15, -0.115, '320 8', {fondo: 0xb52f45, tinta: 0xffffff});
  aviso('frente', 6.75, 9.45, 1.63, 1.91, -0.115, 'LOS ESPERAMOS', {fondo: 0x4b2454, tinta: 0xffffff});

  // ---------- Side party walls: structural bands ----------
  for (let i = 0; i < 5; i++) {
    const z = 0.6 + i * 4.05;
    if (z < 17) pano('izq', z, z + 0.25, 0, 5.18, 0.09, 'concreto', 0x9d9b94);
  }
  for (const [z0, z1, x1] of tramos) {
    pano('der', z0 + 0.05, z0 + 0.3, 0, 4.8, x1 + 0.01, 'concreto', 0x94928b);
    pano('der', z0, z1, 0, 0.5, x1 + 0.012, 'concreto', 0x85837d);
  }

  // ---------- Rear facade ----------
  ventana('fondo', 1.8, 3.8, 3.3, 4.5, 17.4, {vidrio: 0x46565b, marco: 0xb9bbb8, nx: 3, ny: 1});
  for (const x of [5.0, 7.2, 9.4])
    ventana('fondo', x, x + 1.4, 2.2, 3.3, 17.4, {vidrio: 0x46565b, marco: 0xb9bbb8, nx: 2, ny: 1});
  caja(2.2, 3.2, 0, 2.2, 17.4, 17.46, 'metal', 0x5d6565);
  caja(1.95, 3.45, 2.3, 2.38, 17.4, 17.4 + 0.0 + 0.001, 'concreto', 0x8d8b85);

  // ---------- Small rooftop elements ----------
  caja(1.6, 2.2, 5.2, 5.73, 12.5, 13.1, 'metal', 0x9da19f);
  caja(9.6, 10.5, 4.3, 5.2, 13.2, 14.0, 'metal', 0xa7aaa7);
  caja(9.75, 10.35, 5.2, 5.28, 13.35, 13.85, 'metal', 0x6e7371);
}
