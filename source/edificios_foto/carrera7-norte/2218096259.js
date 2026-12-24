export const medidas = { ancho: 22.6, fondo: 19.1, alto: 5.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 22.6;
  const F = (x, d) => 1.9 * (1 - x / W) + d; // oblique street line
  const OCRE = 0xa8924f, CONC = 0x9b9488, CONC2 = 0x857e73, ROJO = 0x8a5a45;
  const OSC = 0x2b2928, TEJA = 0x8b8a86, VID = 0x46525a, MARCO = 0xb9b4a8;

  // vertical prism over a 4-point plan
  const prisma = (p, y0, y1, mats, cols, mt, ct) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mats[i], cols[i]);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], mt, ct);
  };
  const igual = (v) => [v, v, v, v];
  // box parallel to the oblique facade
  const ob = (x0, x1, y0, y1, d0, d1, m, c) => {
    const p = [[x0, F(x0, d0)], [x1, F(x1, d0)], [x1, F(x1, d1)], [x0, F(x0, d1)]];
    prisma(p, y0, y1, igual(m), igual(c), m, c);
    if (y0 > 0.05) cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], m, c);
  };
  // flat panel parallel to the oblique facade
  const op = (x0, x1, y0, y1, d, m, c) =>
    cuad([x0, y0, F(x0, d)], [x1, y0, F(x1, d)], [x1, y1, F(x1, d)], [x0, y1, F(x0, d)], m, c);
  // painted stroke on the front wall
  const trazo = (x0, y0, x1, y1, w, d, c) => {
    const L = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0));
    const ex = (x1 - x0) / L * w / 2, ey = (y1 - y0) / L * w / 2;
    const q = (x, y) => [x, y, F(x, d)];
    cuad(q(x0 - ex - ey, y0 - ey + ex), q(x0 - ex + ey, y0 - ey - ex),
         q(x1 + ex + ey, y1 + ey - ex), q(x1 + ex - ey, y1 + ey + ex), 'liso', c);
  };

  // ---------- GROUND VOLUMES ----------
  const back = (x) => 8.5 - (x - 0.4) * 1.1 / 13.3;
  const mg = ['ladrillo', 'ladrillo', 'ladrillo', 'ladrillo'];
  // left entrance body, recessed behind the portal
  prisma([[0.1, F(0.1, 0.9)], [5.4, F(5.4, 0.9)], [5.4, back(5.4)], [0.42, 8.48]], 0, 3.95,
    ['concreto', 'ladrillo', 'ladrillo', 'ladrillo'], [0x8d7f6e, ROJO, ROJO, ROJO], 'concreto', TEJA);
  // main body behind the yellow brick wall
  prisma([[5.4, F(5.4, 0.06)], [13.6, F(13.6, 0.06)], [13.6, 7.4], [5.4, back(5.4)]], 0, 3.2,
    mg, [OCRE, ROJO, ROJO, ROJO], 'concreto', CONC2);
  prisma([[13.6, F(13.6, 0.06)], [18.5, F(18.5, 0.06)], [18.5, 4.6], [13.6, 4.88]], 0, 3.2,
    mg, [OCRE, ROJO, ROJO, ROJO], 'concreto', CONC2);
  // right wing running to the back
  prisma([[18.5, F(18.5, 0.06)], [22.58, 0.07], [22.58, 19.08], [18.8, 18.88]], 0, 3.2,
    mg, [OCRE, ROJO, ROJO, ROJO], 'metal', TEJA);
  // rear band and its link
  prisma([[7.5, 14.32], [17.68, 14.92], [17.6, 18.82], [7.32, 18.28]], 0, 3.2,
    mg, igual(ROJO), 'metal', TEJA);
  prisma([[17.6, 16.42], [18.82, 16.52], [18.82, 18.88], [17.6, 18.82]], 0, 3.2,
    mg, igual(ROJO), 'metal', TEJA);

  // ---------- LEFT CONCRETE PORTAL ----------
  ob(0.12, 5.45, 3.9, 4.5, 0.01, 1.7, 'concreto', CONC);
  ob(0.12, 5.45, 4.5, 4.58, 0.01, 1.7, 'concreto', CONC2);
  ob(0.12, 0.65, 0, 3.9, 0.05, 0.95, 'concreto', CONC);
  ob(2.2, 2.7, 0, 3.9, 0.05, 0.95, 'concreto', 0x8f7b66);
  ob(5.15, 5.6, 0, 3.9, 0.02, 0.95, 'concreto', CONC);
  // recessed door and high window
  ob(0.85, 1.95, 0, 2.3, 0.82, 0.92, 'metal', 0x4a3a32);
  op(0.95, 1.85, 2.65, 3.4, 0.86, 'vidrio', VID);
  ob(0.85, 1.95, 2.55, 2.65, 0.8, 0.92, 'metal', MARCO);
  ob(0.85, 1.95, 3.4, 3.5, 0.8, 0.92, 'metal', MARCO);
  // tall dark metal gate
  ob(2.7, 5.15, 0, 3.2, 0.3, 0.42, 'metal', OSC);
  ob(2.7, 5.15, 3.2, 3.42, 0.2, 0.95, 'concreto', CONC2);
  for (let i = 0; i <= 8; i++) {
    const x = 2.73 + i * 0.29;
    ob(x, x + 0.05, 0, 3.2, 0.25, 0.31, 'metal', 0x45403c);
  }
  for (const y of [0.1, 1.1, 2.1, 3.08]) ob(2.7, 5.15, y, y + 0.08, 0.24, 0.31, 'metal', 0x45403c);

  // ---------- YELLOW BRICK STREET WALL ----------
  ob(5.6, 22.58, 0, 0.3, 0.02, 0.1, 'concreto', 0x77705f);
  ob(5.45, 22.58, 3.2, 3.34, 0.01, 0.32, 'concreto', CONC2);
  for (const x of [9.7, 13.9, 18.1, 22.28])
    ob(x, x + 0.28, 0.3, 3.2, 0.015, 0.1, 'ladrillo', 0x96803f);

  // graffiti: black outline, then silver-white fill
  const letras = [
    // W
    [10.4, 2.2, 10.8, 0.8], [10.8, 0.8, 11.35, 1.75], [11.35, 1.75, 11.9, 0.8], [11.9, 0.8, 12.3, 2.25],
    // O
    [13.0, 1.0, 13.0, 2.0], [13.0, 2.0, 13.8, 2.25], [13.8, 2.25, 14.35, 1.9], [14.35, 1.9, 14.3, 1.0], [14.3, 1.0, 13.0, 0.85],
    // O
    [15.1, 0.95, 15.1, 2.0], [15.1, 2.0, 15.8, 2.2], [15.8, 2.2, 16.35, 1.9], [16.35, 1.9, 16.3, 0.95], [16.3, 0.95, 15.1, 0.85],
    // S
    [18.4, 2.2, 17.2, 2.1], [17.2, 2.1, 17.3, 1.6], [17.3, 1.6, 18.4, 1.4], [18.4, 1.4, 18.3, 0.85], [18.3, 0.85, 17.1, 0.8]
  ];
  for (const l of letras) trazo(l[0], l[1], l[2], l[3], 0.56, 0.008, 0x1d1d1f);
  for (const l of letras) trazo(l[0], l[1], l[2], l[3], 0.32, 0.002, 0xc9c8bf);
  // smaller tags
  for (let i = 0; i < 6; i++) {
    const x = 6.3 + i * 0.5;
    trazo(x, 1.2 + (i % 2) * 0.3, x + 0.35, 2.0 - (i % 3) * 0.25, 0.08, 0.035, 0x2a2a2a);
  }
  for (let i = 0; i < 5; i++) {
    const x = 19.4 + i * 0.5;
    trazo(x, 1.1, x + 0.3, 1.8 + (i % 2) * 0.35, 0.09, 0.035, 0x2c2b30);
  }

  // ---------- SET-BACK UPPER STOREY ----------
  const S = 1.3;
  const mu = igual('ladrillo'), cu = igual(ROJO);
  prisma([[5.4, F(5.4, S)], [13.6, F(13.6, S)], [13.6, 7.38], [5.4, back(5.4) - 0.02]], 3.2, 4.7, mu, cu, 'metal', TEJA);
  prisma([[13.6, F(13.6, S)], [18.5, F(18.5, S)], [18.5, 4.58], [13.6, 4.86]], 3.2, 4.7, mu, cu, 'metal', TEJA);
  prisma([[18.5, F(18.5, S)], [22.57, F(22.57, S)], [22.57, 10], [18.66, 10]], 3.2, 4.7, mu, cu, 'metal', TEJA);
  // concrete eave and sill
  ob(5.4, 22.57, 4.5, 4.78, S - 0.35, S + 0.15, 'concreto', CONC);
  ob(8.9, 22.4, 3.4, 3.5, S - 0.12, S + 0.05, 'concreto', CONC2);

  // window bands, separated by brick piers
  const banda = (x0, x1, n) => {
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, b = a + w;
      ventana('frente', a, b, 3.5, 4.46, F(b, S) - 0.015, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2});
    }
  };
  banda(6.1, 8.3, 2);
  banda(9.2, 12.8, 3);
  banda(14.2, 17.8, 3);
  banda(18.6, 22.2, 3);

  // heavy concrete parapet at the right end
  ob(18.3, 22.57, 4.6, 5.25, S - 0.42, S + 1.4, 'concreto', 0xa39b8c);
  ob(18.25, 22.57, 5.2, 5.3, S - 0.47, S + 1.45, 'concreto', CONC2);

  // telephone sign on the roof edge
  const zs = F(11.2, S) - 0.42;
  caja(5.7, 11.2, 4.42, 5.2, zs, zs + 0.75, 'liso', 0xb8b6b0);
  aviso('frente', 5.7, 11.2, 4.42, 5.2, zs - 0.015, '31  -3169', {fondo: 0xe6e6e2, tinta: 0x24262b});
  // light railing beside it
  baranda('frente', 11.4, 18.2, 4.7, F(14.8, S) + 0.45, {alto: 0.5, color: 0x77777a, cada: 0.5});

  // ---------- ROOF SHEET RIBS ----------
  for (let x = 6; x < 13.4; x += 0.6)
    caja(x, x + 0.06, 4.68, 4.75, F(x, S) + 0.9, back(x) - 0.15, 'metal', 0x777672);
  for (let x = 13.9; x < 18.3; x += 0.6)
    caja(x, x + 0.06, 4.68, 4.75, F(x, S) + 0.9, 4.5, 'metal', 0x777672);
  for (let z = 3.6; z < 9.9; z += 0.6)
    caja(18.8, 22.5, 4.68, 4.75, z, z + 0.06, 'metal', 0x777672);
  for (let z = 10.4; z < 18.7; z += 0.6)
    caja(18.95, 22.5, 3.18, 3.25, z, z + 0.06, 'metal', 0x777672);
  for (let x = 7.9; x < 17.5; x += 0.6)
    caja(x, x + 0.06, 3.18, 3.25, 15.0, 18.2, 'metal', 0x777672);

  // ---------- COURTYARD OPENINGS (plausible) ----------
  for (const x of [1.6, 6.4, 9.0, 11.4]) {
    const a = x, b = x + 1.3, e = 0.02;
    cuad([a, 1.1, back(a) + e], [b, 1.1, back(b) + e], [b, 2.3, back(b) + e], [a, 2.3, back(a) + e], 'vidrio', VID);
  }
  const zp = (x) => 14.32 + (x - 7.5) * 0.6 / 10.18 - 0.02;
  for (const x of [8.4, 10.9, 15.2]) {
    const b = x + 1.4;
    cuad([x, 1.1, zp(x)], [b, 1.1, zp(b)], [b, 2.3, zp(b)], [x, 2.3, zp(x)], 'vidrio', VID);
  }
  cuad([13.2, 0, zp(13.2)], [14.2, 0, zp(14.2)], [14.2, 2.2, zp(14.2)], [13.2, 2.2, zp(13.2)], 'metal', 0x4a3a32);
}
