export const medidas = { ancho: 7.7, fondo: 13.8, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xdcdee3, W2 = 0xe6e7ea, SOF = 0xc9c8c8, ROOF = 0x92928f;
  const GL = 0x292a35, FR = 0x2b2624, NEG = 0x15171a, AZ = 0x1c2f70, GR = 0x74777d;
  const STONE = 0xd3c8af, MET = 0x4a4d50;

  // ---------- Main volumes ----------
  caja(1.0, 7.65, 0, 6.1, 0.2, 10.4, 'liso', W);
  caja(1.05, 7.65, 0, 5.8, 10.4, 13.65, 'liso', W);
  techo(1.0, 7.6, 0.3, 10.4, 6.12, 'concreto', ROOF);
  techo(1.1, 7.6, 10.4, 13.6, 5.82, 'concreto', ROOF);

  // ---------- Long glazed side: projecting piers and beams ----------
  const piers = [[0.2, 0.55], [3.98, 4.15], [5.0, 5.2], [7.0, 7.24], [10.1, 10.4]];
  for (const [a, b] of piers) caja(0.75, 1.0, 0, 5.5, a, b, 'liso', W2);
  caja(0.77, 1.0, 0, 0.4, 0.5, 7.1, 'liso', W2);
  caja(0.77, 1.0, 2.65, 3.05, 0.5, 10.2, 'liso', W2);
  caja(0.77, 1.0, 5.3, 5.5, 0.5, 10.2, 'liso', W2);

  const V = (a, b, y0, y1, nx) =>
    ventana('izq', a, b, y0, y1, 0.98, {vidrio: GL, marco: FR, nx: nx, ny: 1, grosor: 0.06});
  // upper floor
  V(0.55, 3.98, 3.05, 5.3, 2);
  V(4.15, 5.0, 3.05, 5.3, 1);
  V(5.2, 7.0, 3.05, 5.3, 2);
  V(7.24, 10.1, 3.05, 5.3, 3);
  // ground floor
  V(0.55, 3.98, 0.4, 2.65, 2);
  V(4.15, 5.0, 0.4, 2.65, 1);
  // entrance
  V(7.24, 10.1, 0.05, 2.65, 4);
  caja(0.8, 1.0, 0, 0.06, 7.24, 10.1, 'concreto', 0xa5a39e);
  caja(0.88, 0.96, 0.9, 1.5, 8.62, 8.66, 'metal', 0xb8babd);
  // stone panel with sign
  caja(0.7, 1.0, 0.3, 2.68, 5.02, 7.1, 'liso', STONE);

  // set-back rear section of the long side
  const op = {vidrio: GL, marco: FR, nx: 4, ny: 1};
  ventana('izq', 10.6, 13.2, 3.55, 5.05, 1.05, op);
  ventana('izq', 10.6, 13.2, 0.45, 2.65, 1.05, op);
  caja(0.98, 1.06, 3.42, 3.53, 10.5, 13.3, 'liso', W2);

  // ---------- Overhanging parapets ----------
  caja(0.05, 1.05, 5.5, 6.1, 0.0, 10.4, 'liso', W);
  pano('izq', 0.0, 10.4, 5.48, 5.56, 0.045, 'liso', SOF);
  caja(0.05, 0.27, 6.05, 6.7, 0.0, 10.4, 'liso', W);
  caja(0.05, 4.8, 5.5, 6.7, 0.0, 0.3, 'liso', W);
  caja(4.8, 7.7, 5.42, 6.8, -0.3, 0.3, 'liso', W2);
  caja(7.48, 7.68, 5.9, 6.7, 0.3, 10.4, 'liso', W);
  caja(0.05, 7.68, 6.0, 6.7, 10.2, 10.4, 'liso', W);
  caja(0.8, 1.2, 5.4, 6.3, 10.4, 13.65, 'liso', W);
  caja(7.48, 7.68, 5.7, 6.3, 10.4, 13.65, 'liso', W);
  caja(1.0, 7.68, 5.7, 6.3, 13.45, 13.65, 'liso', W);
  // coping
  caja(0.03, 0.3, 6.7, 6.74, 0.0, 10.4, 'liso', 0xb9bbc0);
  caja(0.03, 4.8, 6.7, 6.74, -0.02, 0.32, 'liso', 0xb9bbc0);
  caja(4.8, 7.7, 6.8, 6.84, -0.32, 0.32, 'liso', 0xb9bbc0);

  // ---------- Main facade: large windows with diagonal grilles ----------
  function reja(x0, x1, y0, y1) {
    ventana('frente', x0, x1, y0, y1, 0.2,
      {vidrio: GL, marco: NEG, nx: 4, ny: 1, grosor: 0.07, saliente: 0.12});
    const w = x1 - x0, h = y1 - y0, s = 0.36, t = 0.022, z = 0.11;
    for (let c = -h + s / 2; c < w; c += s) {
      const v0 = Math.max(0, -c), v1 = Math.min(h, w - c);
      if (v1 - v0 < 0.1) continue;
      const a = c + v0, b = c + v1;
      const e = Math.min(b + t, w), f = Math.min(a + t, w);
      cuad([x0 + a, y0 + v0, z], [x0 + f, y0 + v0, z],
           [x0 + e, y0 + v1, z], [x0 + b, y0 + v1, z], 'metal', NEG);
      cuad([x1 - a, y0 + v0, z], [x1 - f, y0 + v0, z],
           [x1 - e, y0 + v1, z], [x1 - b, y0 + v1, z], 'metal', NEG);
    }
  }
  reja(4.95, 7.4, 3.15, 5.36);
  reja(4.95, 7.4, 0.55, 2.85);
  caja(0.75, 7.65, 0, 0.12, 0.17, 0.25, 'concreto', 0xb4b5b7);

  // ---------- Logos ----------
  // P maps (u to the viewer's right, height, offset out of the wall) to 3D
  function flechas(P, u, y, k) {
    const q = (pts, d, col) => cuad(
      P(u + pts[0][0] * k, y + pts[0][1] * k, d), P(u + pts[1][0] * k, y + pts[1][1] * k, d),
      P(u + pts[2][0] * k, y + pts[2][1] * k, d), P(u + pts[3][0] * k, y + pts[3][1] * k, d),
      'liso', col);
    // grey arrow pointing left
    q([[0.18, 0], [0.45, 0.44], [0.45, 0], [0.45, -0.44]], 0.02, GR);
    q([[0.44, -0.27], [0.62, -0.27], [0.62, 0.27], [0.44, 0.27]], 0.02, GR);
    // blue arrow pointing right
    q([[0, -0.12], [0.55, -0.12], [0.55, 0.12], [0, 0.12]], 0.035, AZ);
    q([[0.53, 0.25], [0.82, 0], [0.53, -0.25], [0.53, 0]], 0.035, AZ);
  }
  flechas((u, y, d) => [u, y, 0.2 - d], 1.15, 4.26, 1);
  const t1 = {fondo: W, tinta: AZ};
  aviso('frente', 2.15, 4.5, 4.52, 4.78, 0.185, 'INMOBILIARIAS', t1);
  aviso('frente', 2.03, 4.6, 3.96, 4.52, 0.185, 'ALIADAS', t1);
  aviso('frente', 3.75, 4.6, 3.79, 3.94, 0.185, 'DESDE 1982', t1);
  aviso('frente', 1.13, 4.65, 3.54, 3.75, 0.185, '• ARRENDAMIENTO • VENTA • AVALÚOS •', t1);

  flechas((u, y, d) => [0.7 - d, y, 6.85 - u], 0, 2.02, 0.48);
  const t2 = {fondo: STONE, tinta: AZ};
  aviso('izq', 5.2, 6.38, 2.16, 2.3, 0.685, 'INMOBILIARIAS', t2);
  aviso('izq', 5.2, 6.42, 1.87, 2.16, 0.685, 'ALIADAS', t2);
  aviso('izq', 5.2, 6.85, 1.67, 1.79, 0.685, '• ARRENDAMIENTO • VENTA • AVALÚOS •', t2);
  aviso('izq', 7.3, 7.8, 2.78, 2.92, 0.755, '13A-08', {fondo: W2, tinta: 0x33363b});

  // street plate
  caja(0.93, 1.45, 2.88, 3.15, 0.175, 0.21, 'metal', 0x1f6b43);
  aviso('frente', 0.93, 1.33, 2.88, 3.15, 0.17, 'Cra 13A Cl 78', {fondo: 0x1f6b43, tinta: 0xffffff});
  pano('frente', 1.33, 1.45, 2.88, 3.15, 0.17, 'liso', 0xc77fa6);

  // ---------- Floodlights ----------
  function foco(x, y, z) {
    caja(x - 0.03, x + 0.03, y - 0.05, y + 0.05, z - 0.14, z + 0.02, 'metal', NEG);
    caja(x - 0.15, x + 0.15, y - 0.13, y + 0.13, z - 0.24, z - 0.12, 'metal', 0x303338);
    pano('frente', x - 0.11, x + 0.11, y - 0.09, y + 0.09, z - 0.245, 'liso', 0xb9bdc0);
  }
  foco(0.75, 5.82, 0.0);
  foco(4.6, 5.78, 0.0);
  caja(2.52, 2.58, 6.7, 6.86, 0.05, 0.11, 'metal', MET);
  caja(2.4, 2.72, 6.82, 6.94, -0.22, 0.12, 'metal', 0xa5a7a6);
  caja(6.2, 6.6, 6.5, 6.57, -0.48, -0.29, 'metal', 0xa5a7a6);
  caja(0.1, 0.16, 6.7, 6.9, 5.3, 5.36, 'metal', MET);
  caja(0.02, 0.3, 6.86, 6.97, 5.15, 5.5, 'metal', 0xa5a7a6);

  // ---------- Electric fence along the parapets ----------
  const zs = [0.12, 3.5, 6.9, 10.3];
  for (const z of zs) caja(0.13, 0.17, 6.7, 7.5, z - 0.02, z + 0.02, 'metal', NEG);
  for (const x of [2.45, 4.75]) caja(x - 0.02, x + 0.02, 6.7, 7.5, 0.1, 0.14, 'metal', NEG);
  caja(7.58, 7.62, 6.8, 7.5, 0.1, 0.14, 'metal', NEG);
  for (let i = 0; i < 4; i++) {
    const y = 6.92 + i * 0.17;
    caja(0.145, 0.155, y, y + 0.01, 0.12, 10.3, 'metal', MET);
    caja(0.15, 7.6, y, y + 0.01, 0.115, 0.125, 'metal', MET);
  }
  // diagonal braces
  cuad([0.15, 7.35, 0.12], [0.15, 7.31, 0.12], [0.85, 6.72, 0.12], [0.9, 6.72, 0.12], 'metal', NEG);
  cuad([4.75, 7.35, 0.12], [4.75, 7.31, 0.12], [4.05, 6.72, 0.12], [4.0, 6.72, 0.12], 'metal', NEG);

  // ---------- Metal canopy over the roof terrace ----------
  const cx0 = 4.6, cx1 = 7.6, cz0 = 2.6, cz1 = 8.2;
  for (const x of [5.0, 7.4]) for (const z of [3.0, 5.4, 7.8]) {
    const yt = x < 6 ? 8.05 : 8.58;
    caja(x - 0.05, x + 0.05, 6.1, yt, z - 0.05, z + 0.05, 'metal', 0x34373a);
  }
  const ya = 7.98, yb = 8.68;
  cuad([cx0, ya, cz0], [cx1, yb, cz0], [cx1, yb, cz1], [cx0, ya, cz1], 'metal', 0x9b9fa1);
  for (const z of [cz0, 3.0, 4.2, 5.4, 6.6, 7.8, cz1]) {
    cuad([cx0, ya - 0.14, z], [cx1, yb - 0.14, z], [cx1, yb, z], [cx0, ya, z], 'metal', 0x34373a);
  }
  caja(cx0, cx0 + 0.06, ya - 0.14, ya + 0.02, cz0, cz1, 'metal', 0x34373a);
  caja(cx1 - 0.06, cx1, yb - 0.14, yb + 0.02, cz0, cz1, 'metal', 0x34373a);

  // ---------- Back (inferred) ----------
  rejilla(1.6, 7.1, 3.4, 5.0, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 13.65, {vidrio: GL, marco: FR, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.1});
  ventana('fondo', 4.4, 6.6, 1.0, 2.4, 13.65, {vidrio: GL, marco: FR, nx: 3, ny: 1});
  pano('fondo', 2.0, 3.0, 0, 2.2, 13.67, 'metal', 0x55585c);
}
