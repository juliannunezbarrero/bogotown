export const medidas = { ancho: 8.6, fondo: 19.4, alto: 8.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GREEN = 0x2f7f52, GREEN_D = 0x276c46, GREEN_L = 0x3a8c5e;
  const YELLOW = 0xe0a742, YELLOW_D = 0xb98631;
  const SLAT = 0x8a7d70, DARK = 0x2c2926, WHITE = 0xe4e6e2;
  const WALL = 0xa39c90, GLASS = 0x2b3a3c, FRAME = 0x3a4240;
  const U0 = 0.05, U1 = 8.6, K = 2.3 / 8.6;

  // Oblique facade: u runs along x, d is the projection towards the street
  const P = (u, y, d) => [u, y, K * u - d];
  const face = (a, b, y0, y1, d, m, c) =>
    cuad(P(a, y0, d), P(b, y0, d), P(b, y1, d), P(a, y1, d), m, c);
  const ob = (a, b, y0, y1, d0, d1, m, c) => {
    face(a, b, y0, y1, d1, m, c);
    face(a, b, y0, y1, d0, m, c);
    cuad(P(a, y1, d0), P(b, y1, d0), P(b, y1, d1), P(a, y1, d1), m, c);
    cuad(P(a, y0, d0), P(b, y0, d0), P(b, y0, d1), P(a, y0, d1), m, c);
    cuad(P(a, y0, d0), P(a, y0, d1), P(a, y1, d1), P(a, y1, d0), m, c);
    cuad(P(b, y0, d0), P(b, y0, d1), P(b, y1, d1), P(b, y1, d0), m, c);
  };

  // ---------- Massing ----------
  caja(0.1, U1, 0, 7.4, 2.6, 19.1, 'concreto', WALL);
  // front wedge: side wall, roof and structural front wall
  cuad([U0, 0, 0.2], [U0, 0, 2.6], [U0, 7.4, 2.6], [U0, 7.4, 0.2], 'concreto', WALL);
  cuad([U0, 0, 2.6], [0.1, 0, 2.6], [0.1, 7.4, 2.6], [U0, 7.4, 2.6], 'concreto', WALL);
  cuad([U0, 7.4, 0.25], [U1, 7.4, 2.5], [U1, 7.4, 2.6], [U0, 7.4, 2.6], 'concreto', 0x8b8780);
  ob(U0, U1, 0, 8.3, -0.5, -0.2, 'liso', GREEN_D);

  // ---------- Upper green parapet ----------
  const Y_LOUV0 = 4.15, Y_LOUV1 = 5.25, TOP = 8.35;
  ob(1.1, U1, Y_LOUV1, TOP, -0.3, 0, 'liso', GREEN);
  // end of the projecting sign volume, at the left
  ob(U0, 1.1, Y_LOUV1 - 0.05, TOP + 0.05, -0.3, 0.32, 'liso', GREEN);
  // coping
  ob(1.1, U1, TOP, TOP + 0.06, -0.52, 0.04, 'metal', GREEN_D);
  ob(U0, 1.1, TOP + 0.05, TOP + 0.11, -0.52, 0.36, 'metal', GREEN_D);
  // panel joints
  for (const u of [2.55, 4.05, 5.55, 7.05, 7.85]) {
    face(u - 0.012, u + 0.012, Y_LOUV1, TOP, 0.008, 'liso', GREEN_D);
  }
  face(1.1, U1, 6.78, 6.8, 0.008, 'liso', GREEN_D);
  face(U0, 1.1, 6.78, 6.8, 0.328, 'liso', GREEN_D);
  // painted-over former sign
  face(2.9, 7.1, 5.8, 7.45, 0.016, 'liso', 0x28734a);
  for (const u of [4.05, 5.55, 7.05]) {
    face(u - 0.01, u + 0.01, 5.8, 7.45, 0.022, 'liso', 0x226340);
  }
  // lower trim
  ob(1.1, 7.85, Y_LOUV1 - 0.05, Y_LOUV1 + 0.03, -0.2, 0.03, 'metal', GREEN_L);

  // ---------- Green pilasters ----------
  ob(U0, 1.0, 0, Y_LOUV1, -0.3, 0.08, 'liso', GREEN);
  ob(7.85, U1, 0, Y_LOUV1, -0.3, 0, 'liso', GREEN);
  for (const y of [1.4, 2.7, 4.15]) {
    face(U0, 1.0, y, y + 0.02, 0.088, 'liso', GREEN_D);
    face(7.85, U1, y, y + 0.02, 0.008, 'liso', GREEN_D);
  }
  // notice on the left pilaster, meter box on the right one
  face(0.35, 0.7, 1.25, 1.75, 0.095, 'liso', 0xb9d24a);
  face(0.4, 0.65, 1.45, 1.68, 0.102, 'liso', WHITE);
  ob(8.03, 8.48, 1.05, 1.65, -0.05, 0.12, 'metal', 0x8f9a92);
  face(8.1, 8.41, 1.3, 1.55, 0.128, 'liso', 0x5c6660);
  ob(8.23, 8.27, 1.65, 3.2, -0.05, 0.04, 'metal', 0x8f9a92);

  // ---------- Louvre band ----------
  face(1.0, 7.85, Y_LOUV0, Y_LOUV1, -0.17, 'liso', DARK);
  const nS = 9, sh = (Y_LOUV1 - Y_LOUV0 - 0.08) / nS;
  for (let i = 0; i < nS; i++) {
    const y = Y_LOUV0 + 0.04 + i * sh;
    ob(1.0, 7.85, y, y + sh * 0.6, -0.2, -0.04, 'metal', i % 2 ? SLAT : 0x7c7065);
  }
  for (let i = 0; i <= 6; i++) {
    const u = 1.03 + i * (6.79 / 6);
    ob(u - 0.03, u + 0.03, Y_LOUV0, Y_LOUV1 - 0.05, -0.2, -0.01, 'metal', 0x5f564e);
  }

  // ---------- Yellow band ----------
  ob(1.0, 7.85, 2.6, Y_LOUV0, -0.3, 0, 'liso', YELLOW);
  for (let i = 1; i < 5; i++) {
    const u = 1.0 + i * 1.37;
    face(u - 0.01, u + 0.01, 2.6, Y_LOUV0, 0.008, 'liso', YELLOW_D);
  }
  face(1.0, 7.85, Y_LOUV0 - 0.04, Y_LOUV0, 0.01, 'liso', YELLOW_D);
  face(1.0, 7.85, 2.6, 2.64, 0.01, 'liso', YELLOW_D);

  // ---------- Shopfront (recessed) ----------
  // strip printed with fruit and leaves
  face(1.0, 7.85, 2.12, 2.6, -0.12, 'liso', 0x9dbb68);
  const leaf = [0x5f8f3c, 0xc9d98a, 0x3f6f38, 0xb7cf6a, 0x7aa548, 0xdfe6b4];
  for (let i = 0; i < 26; i++) {
    const u = 1.05 + i * 0.26;
    const w = 0.13 + 0.05 * (i % 3);
    const y = 2.16 + 0.07 * ((i * 5) % 4);
    face(u, Math.min(u + w, 7.84), y, y + 0.14 + 0.04 * (i % 2), -0.112, 'liso', leaf[(i * 7) % 6]);
  }
  ob(1.0, 7.85, 2.07, 2.13, -0.2, -0.06, 'metal', FRAME);
  // plinth
  ob(1.0, 7.15, 0, 0.28, -0.2, -0.05, 'liso', 0x59605b);
  // glazing
  const panes = [[1.0, 2.15], [2.15, 3.3], [3.3, 4.5], [5.0, 6.05], [6.05, 7.15]];
  for (const [a, b] of panes) {
    face(a, b, 0.28, 2.07, -0.15, 'vidrio', GLASS);
    ob(a, a + 0.05, 0.28, 2.07, -0.2, -0.08, 'metal', FRAME);
    ob(b - 0.05, b, 0.28, 2.07, -0.2, -0.08, 'metal', FRAME);
    ob(a, b, 0.28, 0.33, -0.2, -0.08, 'metal', FRAME);
  }
  // white column
  ob(4.5, 5.0, 0, 2.12, -0.2, -0.04, 'liso', WHITE);
  // glass door at the right end
  face(7.15, 7.85, 0.05, 2.07, -0.17, 'vidrio', 0x1f292b);
  ob(7.15, 7.22, 0, 2.07, -0.2, -0.06, 'metal', FRAME);
  ob(7.78, 7.85, 0, 2.07, -0.2, -0.06, 'metal', FRAME);
  ob(7.15, 7.85, 0, 0.05, -0.2, -0.06, 'concreto', 0x8b8780);
  ob(7.68, 7.71, 0.85, 1.25, -0.18, -0.1, 'metal', 0xc0c4c2);
  // posters on the glass
  const posters = [
    [1.35, 1.65, 1.45, 1.95, 0xe8e2a0], [1.69, 1.98, 1.45, 1.95, WHITE],
    [2.03, 2.12, 1.5, 1.9, 0xd9cf55], [2.28, 2.48, 1.42, 1.9, 0xe3d34e],
    [2.62, 3.08, 1.35, 1.98, 0xeef0ee], [5.72, 5.98, 1.3, 1.98, 0xeef0ee],
    [6.12, 6.62, 1.3, 1.98, 0xeef0ee], [6.88, 7.08, 0.9, 2.0, 0x24375c]
  ];
  for (const [a, b, y0, y1, c] of posters) face(a, b, y0, y1, -0.135, 'liso', c);
  for (let i = 0; i < 3; i++) {
    face(1.4, 1.6 - 0.04 * i, 1.55 + i * 0.12, 1.59 + i * 0.12, -0.128, 'liso', 0x4f8a45);
    face(1.74, 1.93 - 0.04 * i, 1.55 + i * 0.12, 1.59 + i * 0.12, -0.128, 'liso', 0x6f7b74);
  }

  // ---------- Floodlight on the parapet ----------
  ob(4.78, 4.84, TOP + 0.05, 8.52, -0.2, -0.14, 'metal', 0x3a3d3c);
  ob(4.65, 4.97, 8.48, 8.64, -0.24, -0.04, 'metal', 0x2e3130);

  // ---------- Roof behind the parapets ----------
  caja(0.1, 0.28, 7.4, 8.02, 2.6, 19.1, 'concreto', WALL);
  caja(8.42, 8.6, 7.4, 8.02, 2.6, 19.1, 'concreto', WALL);
  caja(0.28, 8.42, 7.4, 7.65, 18.92, 19.1, 'concreto', WALL);
  inclinado(0.28, 8.42, 7.42, 2.7, 7.92, 10.8, 'metal', 0x9aa09e);
  inclinado(0.28, 8.42, 7.92, 10.8, 7.42, 18.92, 'metal', 0x8f9593);
  caja(0.28, 8.42, 7.86, 7.97, 10.65, 10.95, 'metal', 0x7f8583);
  // translucent roof sheets
  for (const x of [2.1, 5.7]) {
    inclinado(x, x + 0.8, 7.5, 3.6, 7.9, 10.08, 'liso', 0xc9d2cd);
    inclinado(x, x + 0.8, 7.9, 11.52, 7.5, 18, 'liso', 0xc9d2cd);
  }

  // ---------- Back (inferred service facade) ----------
  pano('fondo', 0.1, 8.6, 0, 0.6, 19.11, 'concreto', 0x7f7a71);
  pano('fondo', 1.0, 3.8, 0, 3.0, 19.13, 'metal', 0x7b8280);
  for (let i = 1; i < 10; i++) {
    pano('fondo', 1.0, 3.8, i * 0.3, i * 0.3 + 0.03, 19.14, 'metal', 0x5e6462);
  }
  pano('fondo', 5.0, 5.95, 0, 2.1, 19.13, 'metal', GREEN_D);
  rejilla(1.0, 7.6, 4.6, 5.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 19.1, { vidrio: 0x3a484b, marco: 0x4a4f4d, nx: 2 });
  }, { margenX: 0.2, margenY: 0 });
}
