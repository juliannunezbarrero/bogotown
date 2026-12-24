export const medidas = { ancho: 20.8, fondo: 17.5, alto: 8.42 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Local axes of the oblique facade: s along it, d into the lot
  const L = Math.sqrt(19.9 * 19.9 + 5.3 * 5.3);
  const ux = 19.9 / L, uz = 5.3 / L;
  const P = (s, y, d) => [s * ux - d * uz, y, s * uz + d * ux];
  const plano = (s0, s1, y0, y1, d, m, c) =>
    cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), m, c);
  const bloque = (s0, s1, y0, y1, d0, d1, m, c) => {
    plano(s0, s1, y0, y1, d0, m, c);
    plano(s0, s1, y0, y1, d1, m, c);
    cuad(P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), m, c);
    cuad(P(s1, y0, d0), P(s1, y0, d1), P(s1, y1, d1), P(s1, y1, d0), m, c);
    cuad(P(s0, y1, d0), P(s1, y1, d0), P(s1, y1, d1), P(s0, y1, d1), m, c);
    cuad(P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), m, c);
  };

  const BLANCO = 0xd8d8d5, GRIS = 0x5d5f64, ROJO = 0xb0282e, AZULG = 0x66727c;
  const CEM = 0x7c7d7d, CEM2 = 0x8b8b88, NEGRO = 0x0d0e11, TEJA = 0x85837d;
  const W = 0.15, S0 = 0.05, S1 = 20.58, H = 4.6, ZB = 17.4;
  const D0 = 5.0, D1 = 9.4, DH = 4.1;

  // ---------- Ground floor warehouse: painted oblique front wall ----------
  const tramos = [[S0, D0], [D1, S1]];
  for (const [a, b] of tramos) {
    plano(a, b, 0, 2.38, W, 'liso', GRIS);
    plano(a, b, 2.38, H, W, 'liso', BLANCO);
    bloque(a, b, 2.4, 2.6, W - 0.02, W, 'liso', ROJO);
    bloque(a, b, 0, 0.12, W - 0.03, W, 'concreto', 0x55565a);
  }
  plano(D0, D1, DH, H, W, 'liso', BLANCO);
  bloque(D1, S1, 2.73, 2.9, W - 0.02, W, 'liso', AZULG);

  // Side, rear walls and low roof
  const fl = P(S0, 0, W), fr = P(S1, 0, W);
  const bl = [0.71, 0, ZB], br = [20.77, 0, ZB];
  const up = (p, y) => [p[0], y, p[2]];
  cuad(fl, bl, up(bl, H), up(fl, H), 'concreto', CEM2);
  cuad(fr, br, up(br, H), up(fr, H), 'concreto', CEM2);
  pano('fondo', 0.71, 20.77, 0, H, ZB, 'concreto', CEM2);
  cuad(up(fl, 4.5), up(fr, 4.5), up(br, 4.5), up(bl, 4.5), 'metal', TEJA);
  // Inner solid core
  caja(1.2, 19.5, 0, 4.45, 8, 17.2, 'concreto', CEM);

  // Fibre-cement edge on top of the wall, and roof ribs
  bloque(S0 + 0.05, S1, H - 0.02, H + 0.1, 0.06, 0.4, 'concreto', 0x77756f);
  for (let s = 2.2; s < 20.3; s += 0.9) {
    bloque(s, s + 0.08, 4.49, 4.56, 0.4, 4.98, 'metal', 0x74726c);
  }

  // ---------- Large vehicle entrance, truly recessed ----------
  const R = 1.7;
  // Near-black glass stands in for the dark, unlit interior seen through the opening
  plano(D0, D1, 0, DH, R, 'vidrio', NEGRO);
  cuad(P(D0, 0, W), P(D0, 0, R), P(D0, DH, R), P(D0, DH, W), 'liso', 0x1b1c20);
  cuad(P(D1, 0, W), P(D1, 0, R), P(D1, DH, R), P(D1, DH, W), 'liso', 0x1b1c20);
  cuad(P(D0, DH, W), P(D1, DH, W), P(D1, DH, R), P(D0, DH, R), 'liso', 0x15161a);
  cuad(P(D0, 0.02, W), P(D1, 0.02, W), P(D1, 0.02, R), P(D0, 0.02, R), 'concreto', 0x35353a);
  bloque(D0, D0 + 0.09, 0, DH, W - 0.03, W + 0.12, 'metal', 0x25262a);
  bloque(D1 - 0.09, D1, 0, DH, W - 0.03, W + 0.12, 'metal', 0x25262a);
  bloque(D0, D1, DH - 0.1, DH, W - 0.03, W + 0.12, 'metal', 0x25262a);
  // Low barred gate
  const g0 = D0 + 0.09, g1 = D1 - 0.09;
  bloque(g0, g1, 1.08, 1.15, 0.3, 0.36, 'metal', 0x3a3c41);
  bloque(g0, g1, 0.08, 0.15, 0.3, 0.36, 'metal', 0x3a3c41);
  for (let i = 0; i <= 4; i++) {
    const s = g0 + (g1 - g0 - 0.07) * i / 4;
    bloque(s, s + 0.07, 0, 1.15, 0.29, 0.37, 'metal', 0x3a3c41);
  }
  for (let i = 1; i < 32; i++) {
    const s = g0 + (g1 - g0) * i / 32;
    plano(s - 0.012, s + 0.012, 0.12, 1.1, 0.33, 'metal', 0x33353a);
  }
  // Lamp above the entrance
  bloque(6.95, 7.4, 4.28, 4.42, 0.01, W, 'metal', 0x9a9c9c);
  bloque(7.1, 7.25, 4.18, 4.29, 0.03, W, 'liso', 0xc9cac6);

  // ---------- Graffiti and peeling paint ----------
  const trazo = (pts, g, c) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b] = pts[i], [e, f] = pts[i + 1];
      const l = Math.sqrt((e - a) * (e - a) + (f - b) * (f - b));
      const nx = -(f - b) / l * g / 2, ny = (e - a) / l * g / 2;
      cuad(P(a - nx, b - ny, W - 0.012), P(e - nx, f - ny, W - 0.012),
           P(e + nx, f + ny, W - 0.012), P(a + nx, b + ny, W - 0.012), 'liso', c);
    }
  };
  const TINTA = 0x232428;
  trazo([[2.7, 1.1], [2.95, 1.85], [3.1, 1.3], [2.75, 1.4]], 0.06, TINTA);
  trazo([[3.5, 1.8], [3.2, 1.65], [3.5, 1.35], [3.2, 1.1]], 0.06, TINTA);
  trazo([[3.65, 1.1], [3.75, 1.8], [3.95, 1.35], [4.1, 1.8], [4.2, 1.1]], 0.06, TINTA);
  trazo([[4.7, 1.8], [4.4, 1.75], [4.35, 1.15], [4.75, 1.15]], 0.06, TINTA);
  trazo([[2.6, 0.95], [3.6, 1.02], [4.8, 0.92]], 0.04, TINTA);
  trazo([[0.4, 1.7], [0.6, 2.0], [0.8, 1.6], [1.0, 1.95], [1.2, 1.65], [1.8, 1.8]], 0.035, 0x3a3b40);
  for (let i = 0; i < 7; i++) {
    const s = 12.5 + i * 0.52;
    trazo([[s, 1.5], [s + 0.16, 1.95 - (i % 2) * 0.12], [s + 0.3, 1.45], [s + 0.46, 1.75]], 0.045, 0x34353a);
  }
  trazo([[16.7, 0.9], [16.9, 1.4], [17.1, 0.9], [17.3, 1.35], [17.6, 0.95], [17.8, 1.4]], 0.04, 0xa9abad);
  trazo([[16.8, 0.65], [17.3, 0.8], [17.9, 0.62]], 0.04, 0xa9abad);
  const manchas = [[12.5, 0.35, 0.3, 0.4], [12.8, 0.2, 0.35, 0.3], [13.1, 0.4, 0.2, 0.2],
    [16.4, 0.25, 0.3, 0.2], [17.9, 0.3, 0.35, 0.35], [18.4, 0.55, 0.2, 0.25], [1.4, 0.2, 0.25, 0.2]];
  for (const [s, y, a, h] of manchas) {
    cuad(P(s, y + h * 0.2, W - 0.01), P(s + a * 0.8, y, W - 0.01),
         P(s + a, y + h * 0.7, W - 0.01), P(s + a * 0.3, y + h, W - 0.01), 'liso', 0xb9bab9);
  }

  // ---------- Set-back upper storey in bare grey render ----------
  const U = 5.0, A = 1.9, B = 18.5, Y0 = 4.45, Y1 = 8.3;
  const a = P(A, 0, U), b = P(B, 0, U), c = [17.3, 0, ZB], e = [0.78, 0, ZB];
  plano(A, B, Y0, Y1, U, 'concreto', CEM);
  cuad(up(a, Y0), up(e, Y0), up(e, Y1), up(a, Y1), 'concreto', CEM);
  cuad(up(b, Y0), up(c, Y0), up(c, Y1), up(b, Y1), 'concreto', CEM);
  pano('fondo', 0.78, 17.3, Y0, Y1, ZB, 'concreto', CEM);
  cuad(up(a, 8.15), up(b, 8.15), up(c, 8.15), up(e, 8.15), 'concreto', 0x6d6c69);
  bloque(A, B, Y1 - 0.02, Y1 + 0.1, U - 0.06, U + 0.16, 'concreto', 0x8f8f8b);
  // Slab line at the foot of the storey
  bloque(A, B, 4.5, 4.72, U - 0.05, U, 'concreto', 0x6b6b6a);

  const vent = (s0, s1, y0, y1, n, marco, g) => {
    const f = U - 0.06;
    bloque(s0, s1, y0, y0 + g, f, U, 'metal', marco);
    bloque(s0, s1, y1 - g, y1, f, U, 'metal', marco);
    bloque(s0, s0 + g, y0, y1, f, U, 'metal', marco);
    bloque(s1 - g, s1, y0, y1, f, U, 'metal', marco);
    plano(s0 + g / 2, s1 - g / 2, y0 + g / 2, y1 - g / 2, U - 0.025, 'vidrio', 0x20262c);
    for (let i = 1; i < n; i++) {
      const s = s0 + (s1 - s0) * i / n;
      bloque(s - 0.025, s + 0.025, y0, y1, f, U, 'metal', marco);
    }
  };
  // Rhythm: small, small, small, LARGE, small, small, LARGE
  vent(2.46, 3.32, 6.22, 6.78, 1, 0x55565a, 0.05);
  vent(5.03, 5.97, 6.22, 6.78, 1, 0x55565a, 0.05);
  vent(6.71, 7.65, 6.22, 6.78, 1, 0x55565a, 0.05);
  vent(8.84, 10.57, 5.95, 7.12, 3, 0x4a403c, 0.07);
  vent(11.59, 12.65, 6.24, 6.8, 1, 0x55565a, 0.05);
  vent(13.36, 14.56, 6.24, 6.8, 1, 0x55565a, 0.05);
  vent(16.15, 17.5, 5.95, 7.12, 3, 0x4a403c, 0.07);

  // Slim posts and security wires above the front wall
  const postes = [0.6, 6.9, 12.9, 19.9];
  for (const s of postes) bloque(s, s + 0.06, 4.5, 6.9, 0.25, 0.31, 'metal', 0x4b4a48);
  for (const y of [5.1, 5.6]) {
    bloque(0.6, 19.96, y, y + 0.018, 0.27, 0.288, 'metal', 0x5b5b59);
  }

  // ---------- Inferred plain rear elevation ----------
  for (const x of [3, 7.2, 11.4]) {
    ventana('fondo', x, x + 1.6, 5.9, 7.0, ZB, {vidrio: 0x2a3138, marco: 0x55524e, nx: 2});
  }
}
