export const medidas = { ancho: 10.3, fondo: 27.0, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.3, D = 27.0;
  const NEGRO = 0x24252a, NEGRO2 = 0x303137, JUNTA = 0x44464c, OSCURO = 0x15161a;
  const NARANJA = 0xd9a660, OCRE = 0xa9813f, BLANCO = 0xc9cccb, GRIS = 0x8d8c87;
  const ORO = 0xe0a04a, ROJO = 0xa8201c;
  const A = 1.6, B = 8.55; // open bay
  const R = 4.0;           // depth of the open bay

  // ---------- main volumes ----------
  caja(0, W, 0, 6.8, R, D, 'concreto', GRIS);
  caja(0, A, 0, 6.8, 0, R, 'liso', NEGRO);
  caja(B, W, 0, 6.8, 0, R, 'liso', NEGRO);
  caja(A, B, 5.2, 6.8, 0, R, 'liso', NEGRO);
  caja(A, B, 0, 0.05, 0, R, 'concreto', 0x77736c);

  // ---------- parapets ----------
  caja(0, W, 6.55, 8.0, -0.12, 0.35, 'liso', NARANJA);
  caja(0, W, 7.94, 8.03, -0.17, 0.4, 'metal', OCRE);
  caja(0, W, 6.5, 6.56, -0.15, 0.1, 'metal', 0x5a4a33);
  caja(0, 0.2, 6.8, 7.3, 0.35, D, 'concreto', GRIS);
  caja(W - 0.2, W, 6.8, 7.3, 0.35, D, 'concreto', GRIS);
  caja(0, W, 6.8, 7.85, D - 0.2, D, 'concreto', GRIS);
  // raised crown set behind the sign
  caja(0, 2.8, 6.8, 8.28, 0.35, 1.3, 'liso', OCRE);
  caja(0, 2.85, 8.26, 8.4, 0.28, 1.36, 'liso', 0xb98f4a);

  // ---------- gabled metal roof, hidden from the street ----------
  const m = W / 2, zr0 = 0.35, zr1 = D - 0.2;
  cuad([0.2, 6.85, zr0], [m, 7.7, zr0], [m, 7.7, zr1], [0.2, 6.85, zr1], 'metal', 0x9a9d9e);
  cuad([m, 7.7, zr0], [W - 0.2, 6.85, zr0], [W - 0.2, 6.85, zr1], [m, 7.7, zr1], 'metal', 0x9a9d9e);
  caja(m - 0.15, m + 0.15, 7.6, 7.76, zr0, zr1, 'metal', 0x85888a);
  // translucent roof sheets
  for (let i = 0; i < 4; i++) {
    const z = 4 + i * 5.5;
    cuad([1.2, 7.05, z], [4.2, 7.565, z], [4.2, 7.565, z + 1], [1.2, 7.05, z + 1], 'liso', 0xc8d0d0);
    cuad([W - 1.2, 7.05, z], [W - 4.2, 7.565, z], [W - 4.2, 7.565, z + 1], [W - 1.2, 7.05, z + 1], 'liso', 0xc8d0d0);
  }

  // ---------- black panelled pillars ----------
  const pilar = (a, b) => {
    caja(a, b, 0, 5.75, -0.1, 0, 'liso', NEGRO);
    caja(a + 0.32, b - 0.32, 0, 5.75, -0.22, -0.1, 'liso', NEGRO2);
    caja(a, b, 0, 0.22, -0.26, 0, 'liso', 0x1b1c20);
    caja(a, b, 5.68, 5.8, -0.26, 0, 'liso', NEGRO2);
    for (const y of [1.3, 2.4, 3.5, 4.6]) {
      pano('frente', a + 0.32, b - 0.32, y, y + 0.03, -0.226, 'liso', JUNTA);
    }
  };
  pilar(0, A);
  pilar(B, W);
  // panel joints on the black fascia
  for (let x = A + 1.16; x < B - 0.3; x += 1.16) {
    pano('frente', x, x + 0.02, 5.25, 6.5, -0.006, 'liso', 0x35363b);
  }
  // small plates on the pillars
  pano('frente', 0.7, 0.92, 3.2, 3.42, -0.235, 'liso', 0xb8483c);
  pano('frente', 0.68, 0.94, 2.65, 2.76, -0.235, 'liso', 0xc8c8c4);
  pano('frente', 8.95, 9.17, 3.2, 3.42, -0.235, 'liso', 0xb8483c);
  pano('frente', 9.1, 9.45, 1.25, 1.85, -0.235, 'liso', 0xb9b6aa);

  // ---------- bay: light metal frame and glazed transom ----------
  caja(A, A + 0.09, 0, 5.2, -0.04, 0.24, 'metal', BLANCO);
  caja(B - 0.09, B, 0, 5.2, -0.04, 0.24, 'metal', BLANCO);
  caja(A, B, 5.12, 5.2, -0.04, 0.24, 'metal', BLANCO);
  caja(A, B, 3.9, 4.02, -0.02, 0.26, 'metal', BLANCO);
  caja(A + 0.09, B - 0.09, 4.02, 5.12, 0.12, 0.22, 'liso', 0x3a4043);
  ventana('frente', A + 0.09, B - 0.09, 4.02, 5.12, 0.12,
    {vidrio: 0x8b9a9c, marco: BLANCO, grosor: 0.06, saliente: 0.07, nx: 4, ny: 1});

  // ---------- recessed workshop ----------
  pano('frente', A, B, 0.05, 5.2, R - 0.01, 'liso', OSCURO);
  pano('der', 0.05, R, 0.05, 5.2, A + 0.01, 'liso', 0x1c1d21);
  pano('izq', 0.05, R, 0.05, 5.2, B - 0.01, 'liso', 0x1c1d21);
  // glazed office and stock racks at the rear of the bay
  ventana('frente', 3.7, 5.3, 0.1, 2.5, R - 0.02,
    {vidrio: 0x34414a, marco: 0x6d7174, nx: 2, ny: 1});
  for (const y of [0.7, 1.4, 2.1, 2.8]) {
    caja(A + 0.05, 3.4, y, y + 0.06, R - 0.5, R, 'metal', 0x55575a);
    for (let k = 0; k < 4; k++) {
      caja(1.8 + k * 0.4, 2.1 + k * 0.4, y + 0.06, y + 0.4, R - 0.42, R, 'liso',
        [0x3c4148, 0x7a2a24, 0x5b5d5f, 0x8a6a35][(k + Math.round(y * 10)) % 4]);
    }
  }
  // two-post lift
  for (const x of [2.5, 5.0]) {
    caja(x, x + 0.22, 0.05, 2.7, 1.9, 2.2, 'metal', ROJO);
    caja(x - 0.12, x + 0.34, 0.05, 0.14, 1.75, 2.35, 'metal', 0x3a3b3e);
  }
  // red tool cabinets
  caja(3.55, 3.85, 0.05, 1.05, 0.9, 1.25, 'metal', ROJO);
  caja(4.05, 4.35, 0.05, 1.15, 0.9, 1.25, 'metal', ROJO);
  // counter at the right
  caja(7.35, 8.4, 0.05, 1.0, 1.8, 2.4, 'liso', 0x8b8880);

  // hanging SUSPENSION sign
  caja(4.6, 4.64, 3.5, 3.95, 0.16, 0.2, 'metal', 0x777777);
  caja(6.1, 6.14, 3.5, 3.95, 0.16, 0.2, 'metal', 0x777777);
  caja(4.45, 6.3, 2.95, 3.55, 0.14, 0.22, 'liso', 0x1d1e2b);
  aviso('frente', 4.47, 6.28, 2.97, 3.53, 0.13, 'SUSPENSIÓN', {fondo: 0x1d1e2b, tinta: 0xb9bdf0});

  // golden display with a tyre
  caja(5.55, 6.8, 0.05, 2.5, 0.5, 0.62, 'liso', 0xc0924c);
  const disco = (cx, cy, r0, r1, z, col, n) => {
    for (let i = 0; i < n; i++) {
      const t = i * 2 * Math.PI / n, u = (i + 1) * 2 * Math.PI / n;
      cuad([cx + r0 * Math.cos(t), cy + r0 * Math.sin(t), z],
           [cx + r1 * Math.cos(t), cy + r1 * Math.sin(t), z],
           [cx + r1 * Math.cos(u), cy + r1 * Math.sin(u), z],
           [cx + r0 * Math.cos(u), cy + r0 * Math.sin(u), z], 'liso', col);
    }
  };
  disco(6.17, 1.0, 0.32, 0.56, 0.49, 0x1a1a1c, 20);
  disco(6.17, 1.0, 0.05, 0.3, 0.49, 0x9a9b9c, 10);
  pano('frente', 5.7, 6.65, 1.95, 2.25, 0.49, 'liso', 0x2a2520);

  // ---------- main sign ----------
  aviso('frente', 0.25, 5.3, 6.72, 7.8, -0.135, 'Tullanta.com', {fondo: NARANJA, tinta: 0x29241f});

  // ---------- service icons on the black band ----------
  const zi = -0.012;
  // battery
  pano('frente', 0.68, 1.14, 5.9, 6.17, zi, 'liso', ORO);
  pano('frente', 0.74, 0.84, 6.17, 6.25, zi, 'liso', ORO);
  pano('frente', 0.98, 1.08, 6.17, 6.25, zi, 'liso', ORO);
  pano('frente', 0.86, 0.96, 6.28, 6.4, zi, 'liso', ORO);
  // shock absorber / tool
  cuad([2.65, 5.98, zi], [2.76, 5.87, zi], [3.12, 6.23, zi], [3.01, 6.34, zi], 'liso', ORO);
  cuad([2.62, 6.18, zi], [2.7, 6.1, zi], [2.88, 6.28, zi], [2.8, 6.36, zi], 'liso', ORO);
  cuad([2.92, 5.94, zi], [3.0, 5.86, zi], [3.18, 6.04, zi], [3.1, 6.12, zi], 'liso', ORO);
  // brake disc
  disco(4.83, 6.12, 0.15, 0.25, zi, ORO, 16);
  pano('frente', 4.79, 4.87, 5.95, 6.29, zi - 0.004, 'liso', ORO);

  // ---------- side party walls: structural joints ----------
  for (let z = 4.5; z < D - 1; z += 4.5) {
    pano('izq', z, z + 0.25, 0, 6.8, -0.0, 'concreto', 0x7d7c78);
    pano('der', z, z + 0.25, 0, 6.8, W, 'concreto', 0x7d7c78);
  }

  // ---------- back facade ----------
  rejilla(0.6, W - 0.6, 4.3, 5.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07,
      {vidrio: 0x71868d, marco: 0x55585a, saliente: 0.06, nx: 2, ny: 1});
    pano('fondo', a0 + 0.08, a1 - 0.08, y0 + 0.08, y1 - 0.08, D, 'vidrio', 0x71868d);
  }, {margenX: 0.25, margenY: 0.05});
  pano('fondo', 1.2, 2.2, 0, 2.2, D, 'metal', 0x4a4d50);
}
