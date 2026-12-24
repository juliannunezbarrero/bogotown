export const medidas = { ancho: 6, fondo: 14, alto: 10.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa9694a, BRICK3 = 0xa8683a, BROWN = 0x6e4636, SIDE = 0x9a6a50;
  const TEAL = 0x4f8582, GLASS = 0x53666c, PALE = 0xb9cfd2, DARK = 0x2c2a28;
  const ZB = 2.0, OUT = 0.25;

  // Oblique facade line; d > 0 projects toward the street
  const fz = x => (x - 0.3) * 1.5 / 5.7;
  const P = (x, y, d) => [x, y, fz(x) - d];
  const q = (x0, x1, y0, y1, d, m, c) =>
    cuad(P(x0, y0, d), P(x1, y0, d), P(x1, y1, d), P(x0, y1, d), m, c);
  const hor = (x0, x1, y, d0, d1, m, c) =>
    cuad(P(x0, y, d1), P(x1, y, d1), P(x1, y, d0), P(x0, y, d0), m, c);
  const ver = (x, y0, y1, d0, d1, m, c) =>
    cuad(P(x, y0, d1), P(x, y0, d0), P(x, y1, d0), P(x, y1, d1), m, c);
  const ob = (x0, x1, y0, y1, d0, d1, m, c) => {
    q(x0, x1, y0, y1, d1, m, c);
    hor(x0, x1, y1, d0, d1, m, c);
    hor(x0, x1, y0, d0, d1, m, c);
    ver(x0, y0, y1, d0, d1, m, c);
    ver(x1, y0, y1, d0, d1, m, c);
  };
  // Facade strip with a row of real openings
  const wall = (y0, y1, h0, h1, d, rec, holes, c) => {
    if (h0 > y0) q(0.3, 6, y0, h0, d, 'ladrillo', c);
    if (y1 > h1) q(0.3, 6, h1, y1, d, 'ladrillo', c);
    let x = 0.3;
    for (const [a, b] of holes) {
      q(x, a, h0, h1, d, 'ladrillo', c);
      ver(a, h0, h1, d - rec, d, 'ladrillo', c);
      ver(b, h0, h1, d - rec, d, 'ladrillo', c);
      hor(a, b, h0, d - rec, d, 'concreto', 0x8a7565);
      hor(a, b, h1, d - rec, d, 'ladrillo', c);
      x = b;
    }
    q(x, 6, h0, h1, d, 'ladrillo', c);
  };
  // Oblique glazed window with frame and mullions
  const win = (x0, x1, y0, y1, d, cols, transom, marco, vidrio) => {
    const g = 0.055;
    q(x0, x1, y0, y1, d, 'vidrio', vidrio);
    ob(x0, x1, y0, y0 + g, d, d + 0.05, 'metal', marco);
    ob(x0, x1, y1 - g, y1, d, d + 0.05, 'metal', marco);
    for (let i = 0; i <= cols; i++) {
      const x = x0 + (x1 - x0 - g) * i / cols;
      ob(x, x + g, y0, y1, d, d + 0.05, 'metal', marco);
    }
    if (transom) ob(x0, x1, transom, transom + 0.04, d, d + 0.045, 'metal', marco);
  };
  // Diamond lattice grille
  const lattice = (x0, x1, y0, y1, d, nx, ny, c) => {
    const w = 0.028, dx = (x1 - x0) / nx, dy = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const a = x0 + i * dx, b = a + dx, s = y0 + j * dy, t = s + dy;
      cuad(P(a, s, d), P(a + w, s, d), P(b, t, d), P(b - w, t, d), 'metal', c);
      cuad(P(b - w, s, d), P(b, s, d), P(a + w, t, d), P(a, t, d), 'metal', c);
    }
    for (let i = 0; i <= nx; i++) {
      const x = x0 + (x1 - x0 - w) * i / nx;
      q(x, x + w, y0, y1, d + 0.005, 'metal', c);
    }
  };

  // ---------- Main volumes, with the light well on the right ----------
  caja(0.2, 6, 0, 7.95, ZB, 6.9, 'ladrillo', SIDE);
  caja(0.2, 3.5, 0, 7.95, 6.9, 9.0, 'ladrillo', SIDE);
  caja(0.1, 6, 0, 7.95, 9.0, 13.9, 'ladrillo', SIDE);

  // Side walls and deck of the oblique front wedge
  cuad([0.3, 0, 0], [0.2, 0, ZB], [0.2, 7.95, ZB], [0.3, 7.95, 0], 'ladrillo', SIDE);
  cuad([6, 0, 1.5], [6, 0, ZB], [6, 7.95, ZB], [6, 7.95, 1.5], 'ladrillo', SIDE);
  cuad([0.3, 7.95, -OUT], [6, 7.95, 1.5 - OUT], [6, 7.95, ZB], [0.2, 7.95, ZB], 'concreto', 0x8b8178);

  // ---------- Ground floor ----------
  const R = 0.28;
  wall(0, 2.75, 0, 2.3, 0, R, [[1.1, 1.8], [2.1, 3.5], [4.0, 5.5]], BRICK);
  q(2.1, 3.5, 0, 0.75, -0.02, 'ladrillo', BRICK);
  hor(2.1, 3.5, 0.75, -R, -0.02, 'concreto', 0x8a7565);

  // Entrance door
  q(1.1, 1.8, 0, 2.3, -R, 'metal', 0x3f6d6b);
  ob(1.1, 1.16, 0, 2.3, -R, -R + 0.06, 'metal', TEAL);
  ob(1.74, 1.8, 0, 2.3, -R, -R + 0.06, 'metal', TEAL);
  ob(1.1, 1.8, 2.24, 2.3, -R, -R + 0.06, 'metal', TEAL);
  q(1.25, 1.65, 1.15, 2.1, -R + 0.015, 'vidrio', GLASS);
  lattice(1.25, 1.65, 1.15, 2.1, -R + 0.03, 2, 4, PALE);
  q(1.25, 1.65, 0.2, 0.95, -R + 0.015, 'metal', TEAL);

  // Window with grille
  win(2.1, 3.5, 0.75, 2.3, -R, 2, 0, TEAL, GLASS);
  lattice(2.1, 3.5, 0.75, 2.3, -R + 0.06, 6, 6, 0x86aeac);

  // Garage gate: striped sheet below, lattice above
  q(4.0, 5.5, 0, 1.15, -R, 'metal', TEAL);
  q(4.0, 5.5, 1.15, 2.3, -R, 'vidrio', GLASS);
  for (let i = 0; i < 10; i++) {
    const x = 4.06 + i * 0.142;
    q(x, x + 0.065, 0.05, 1.12, -R + 0.015, 'metal', PALE);
  }
  lattice(4.0, 5.5, 1.15, 2.3, -R + 0.03, 6, 5, 0x86aeac);
  for (const x of [4.0, 4.72, 5.44]) ob(x, x + 0.06, 0, 2.3, -R, -R + 0.07, 'metal', TEAL);
  ob(4.0, 5.5, 1.12, 1.18, -R, -R + 0.07, 'metal', TEAL);
  ob(4.0, 5.5, 2.24, 2.3, -R, -R + 0.07, 'metal', TEAL);

  // House number plate and concrete plinth
  ob(0.55, 0.85, 1.65, 1.82, 0, 0.02, 'liso', 0xe6e2d6);
  ob(0.3, 1.1, 0, 0.12, 0, 0.03, 'concreto', 0x857a70);
  ob(5.5, 6, 0, 0.12, 0, 0.03, 'concreto', 0x857a70);

  // ---------- Second floor ----------
  const H2 = [[1.0, 2.85], [3.75, 5.5]];
  wall(2.75, 5.25, 3.88, 4.95, 0, 0.12, H2, BRICK);
  for (const [a, b] of H2) {
    win(a, b, 3.88, 4.95, -0.12, 4, 0, TEAL, GLASS);
    ob(a - 0.05, b + 0.05, 3.8, 3.88, 0, 0.05, 'ladrillo', 0x8f553c);
  }
  q(0.3, 6, 2.68, 2.76, 0.012, 'ladrillo', 0x8f553c);

  // ---------- Projecting third floor ----------
  ob(0.3, 6, 5.25, 5.5, 0, OUT + 0.04, 'liso', BROWN);
  const H3 = [[0.65, 3.05], [3.5, 5.8]];
  wall(5.5, 7.2, 6.12, 7.17, OUT, 0.12, H3, BRICK3);
  ver(0.3, 5.5, 7.95, 0, OUT, 'ladrillo', SIDE);
  ver(6, 5.5, 7.95, 0, OUT, 'ladrillo', SIDE);
  for (const [a, b] of H3) win(a, b, 6.12, 7.17, OUT - 0.12, 4, 6.85, TEAL, 0x76878c);
  // Horizontal timber-like brick courses
  for (let i = 0; i < 4; i++) {
    const y = 5.6 + i * 0.125;
    q(0.3, 6, y, y + 0.018, OUT + 0.008, 'ladrillo', 0x80492a);
  }

  // ---------- Dark brick parapet ----------
  ob(0.3, 6, 7.2, 8.02, OUT - 0.14, OUT + 0.05, 'ladrillo', BROWN);
  ob(0.3, 6, 8.02, 8.08, OUT - 0.16, OUT + 0.08, 'concreto', 0x7d6455);

  // ---------- Top floor: open terrace on the left ----------
  caja(0.2, 6, 7.95, 9.75, 4.0, 6.9, 'ladrillo', SIDE);
  caja(0.2, 3.5, 7.95, 9.75, 6.9, 9.0, 'ladrillo', SIDE);
  ventana('frente', 0.7, 1.9, 8.75, 9.5, 4.0, {vidrio: GLASS, marco: TEAL, nx: 2});
  pano('frente', 2.2, 2.95, 7.95, 9.45, 3.98, 'metal', 0x4a3a30);
  // Party wall and front pier
  cuad([0.3, 7.95, -OUT], [0.2, 7.95, 4], [0.2, 9.8, 4], [0.3, 9.65, -OUT], 'ladrillo', SIDE);
  ob(0.3, 0.55, 8.02, 9.65, OUT - 0.25, OUT, 'ladrillo', BRICK);

  // Ornamental railing
  const RC = 0xb0a27a;
  ob(0.55, 3.25, 8.58, 8.64, OUT - 0.07, OUT - 0.02, 'metal', RC);
  ob(0.55, 3.25, 8.12, 8.15, OUT - 0.06, OUT - 0.03, 'metal', RC);
  for (let i = 0; i <= 18; i++) {
    const x = 0.55 + i * 0.148;
    q(x, x + 0.025, 8.06, 8.6, OUT - 0.045, 'metal', RC);
  }
  lattice(0.55, 3.25, 8.15, 8.58, OUT - 0.04, 9, 1, RC);

  // Yellowish corrugated terrace roof on beams
  cuad([0.3, 9.65, -OUT], [3.3, 9.65, fz(3.3) - OUT], [3.3, 9.85, 4.05], [0.2, 9.85, 4.05], 'metal', 0xb99b5e);
  ob(0.3, 3.3, 9.54, 9.66, OUT - 0.08, OUT, 'metal', 0x8c7344);
  for (let i = 1; i < 10; i++) {
    const x = 0.3 + i * 0.3;
    cuad([x, 9.62, fz(x) - OUT + 0.02], [x + 0.05, 9.62, fz(x + 0.05) - OUT + 0.02],
         [x + 0.05, 9.82, 4.02], [x, 9.82, 4.02], 'metal', 0x83693c);
  }

  // ---------- Glazed room on the right ----------
  const GX = 3.25, AL = 0xa9bfc4, GT = 9.85;
  win(GX, 6, 8.08, GT, OUT - 0.05, 5, 9.28, AL, 0x8fa5ad);
  const zg = fz(GX) - OUT + 0.05;
  pano('izq', zg, 4.0, 7.95, GT, GX, 'vidrio', 0x71858c);
  for (let i = 0; i <= 3; i++) {
    const z = zg + (4.0 - zg - 0.06) * i / 3;
    caja(GX - 0.03, GX + 0.03, 7.95, GT, z, z + 0.06, 'metal', AL);
  }
  caja(GX - 0.03, GX + 0.03, 9.26, 9.32, zg, 4.0, 'metal', AL);
  const zr = 1.5 - OUT + 0.05;
  pano('der', zr, 4.0, 7.95, GT, 6, 'liso', 0x9aa3a3);
  cuad([GX - 0.05, GT, fz(GX) - OUT - 0.06], [6, GT, 1.5 - OUT - 0.06],
       [6, 10.05, 4.1], [GX - 0.05, 10.05, 4.1], 'metal', 0x89949a);
  ob(GX - 0.05, 6, GT - 0.07, GT + 0.01, OUT - 0.08, OUT + 0.05, 'metal', AL);
  cuad([GX, GT, zg], [GX, GT, 4.0], [GX, 10.05, 4.0], [GX, GT + 0.01, zg], 'metal', AL);
  caja(GX, 6, 9.7, 10.05, 4.0, 4.12, 'ladrillo', SIDE);

  // ---------- Roofs ----------
  inclinado(0.2, 6, 10.05, 4.1, 9.77, 6.9, 'metal', 0x7f827f);
  caja(0.2, 3.5, 9.75, 9.83, 6.9, 9.0, 'concreto', 0x8d8a84);
  cuad([0.2, 9.75, 4.1], [0.2, 9.75, 6.9], [0.2, 9.77, 6.9], [0.2, 10.05, 4.1], 'ladrillo', SIDE);
  cuad([6, 9.75, 4.1], [6, 9.75, 6.9], [6, 9.77, 6.9], [6, 10.05, 4.1], 'ladrillo', SIDE);

  // Rear flat roof with parapets and a water tank
  techo(0.1, 6, 9.0, 13.9, 7.97, 'concreto', 0x86837d);
  caja(0.1, 6, 7.95, 8.6, 13.75, 13.9, 'ladrillo', SIDE);
  caja(0.1, 0.25, 7.95, 8.6, 9.0, 13.75, 'ladrillo', SIDE);
  caja(5.85, 6, 7.95, 8.6, 9.0, 13.75, 'ladrillo', SIDE);
  caja(3.5, 5.85, 7.95, 8.6, 9.0, 9.15, 'ladrillo', SIDE);
  caja(1.0, 2.1, 7.95, 9.1, 10.2, 11.3, 'liso', 0x3d4a52);
  ventana('fondo', 1.2, 2.4, 8.7, 9.5, 9.0, {vidrio: GLASS, marco: TEAL, nx: 2});

  // ---------- Rear facade and light well ----------
  for (let f = 0; f < 3; f++) {
    const y = f * 2.6;
    if (f > 0) {
      ventana('fondo', 0.8, 2.5, y + 1.0, y + 2.1, 13.9, {vidrio: GLASS, marco: TEAL, nx: 3});
    } else {
      pano('fondo', 1.0, 1.9, 0, 2.1, 13.92, 'metal', 0x3f6d6b);
    }
    ventana('fondo', 3.5, 5.2, y + 1.0, y + 2.1, 13.9, {vidrio: GLASS, marco: TEAL, nx: 3});
    ventana('fondo', 4.1, 5.4, y + 1.0, y + 2.1, 6.9, {vidrio: GLASS, marco: TEAL, nx: 2});
    ventana('frente', 4.1, 5.4, y + 1.0, y + 2.1, 9.0, {vidrio: GLASS, marco: TEAL, nx: 2});
  }
  caja(0.1, 6, 2.55, 2.7, 13.9, 13.93, 'concreto', 0x8a7f74);
  caja(0.1, 6, 5.2, 5.35, 13.9, 13.93, 'concreto', 0x8a7f74);
}
