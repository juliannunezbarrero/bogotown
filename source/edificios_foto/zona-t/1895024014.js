export const medidas = { ancho: 10.0, fondo: 12.6, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x85888a, GRIS2 = 0x7b7e80, LATERAL = 0x96989a, OSC = 0x25282b;
  const VID = 0x2b343b, ALU = 0xa3a7a9, REM = 0x5f6365, PLANTA = 0x47682f;
  const H = 6.9, R = 6.5, D = 0.3;

  // ---- Oblique facade helpers: u along the wall, d inward from it ----
  const L = Math.sqrt(4.5 * 4.5 + 2.7 * 2.7);
  const dx = 4.5 / L, dz = -2.7 / L, nx = 2.7 / L, nz = 4.5 / L;
  const P = (u, y, d) => [u * dx + d * nx, y, 2.7 + u * dz + d * nz];
  const panoOb = (u0, u1, y0, y1, d, m, c) =>
    cuad(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), m, c);
  const prisma = (u0, u1, y0, y1, d0, d1, m, c) => {
    panoOb(u0, u1, y0, y1, d0, m, c);
    panoOb(u0, u1, y0, y1, d1, m, c);
    cuad(P(u0, y0, d0), P(u0, y0, d1), P(u0, y1, d1), P(u0, y1, d0), m, c);
    cuad(P(u1, y0, d0), P(u1, y0, d1), P(u1, y1, d1), P(u1, y1, d0), m, c);
    cuad(P(u0, y1, d0), P(u1, y1, d0), P(u1, y1, d1), P(u0, y1, d1), m, c);
    cuad(P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1), m, c);
  };

  // ---- Main volumes ----
  caja(4.5, 10, 0, R, D, 12.5, 'concreto', LATERAL);
  caja(0, 4.5, 0, R, 3.05, 12.4, 'concreto', LATERAL);
  pano('izq', 2.7, 3.05, 0, H, 0, 'concreto', GRIS);
  cuad([0, R, 3.05], [2.25, R, 1.7], [4.5, R, 0.35], [4.5, R, 3.05], 'concreto', 0x74767a);
  techo(4.5, 10, D, 12.5, R + 0.01, 'concreto', 0x74767a);
  techo(0, 4.5, 3.05, 12.4, R + 0.01, 'concreto', 0x74767a);

  // ---- Straight front: concrete frame with deep openings ----
  caja(4.5, 5.2, 0, H, 0, D, 'concreto', GRIS);
  caja(6.75, 7.2, 0, H, 0, D, 'concreto', GRIS);
  caja(9.75, 10, 0, H, 0, D, 'concreto', GRIS);
  const vanos = [[5.2, 6.75], [7.2, 9.75]];
  for (const [a, b] of vanos) {
    caja(a, b, 2.75, 3.2, 0, D, 'concreto', GRIS);
    caja(a, b, 5.3, H, 0, D, 'concreto', GRIS);
    ventana('frente', a, b, 3.2, 5.3, 0.28, {vidrio: VID, marco: OSC, grosor: 0.06, saliente: 0.05});
  }
  caja(7.2, 9.75, 0, 0.45, 0, D, 'concreto', GRIS);
  ventana('frente', 7.2, 9.75, 0.45, 2.75, 0.28, {vidrio: VID, marco: OSC, grosor: 0.06, saliente: 0.05});

  // Entrance: aluminium glass door and dark sidelight
  caja(5.2, 6.75, 0, 0.08, 0.02, D, 'concreto', REM);
  ventana('frente', 5.2, 6.15, 0.08, 2.75, 0.28, {vidrio: 0x313a40, marco: ALU, grosor: 0.1, saliente: 0.08});
  ventana('frente', 6.15, 6.75, 0.08, 2.75, 0.28, {vidrio: VID, marco: OSC, grosor: 0.05, saliente: 0.05});
  caja(5.98, 6.02, 0.95, 1.45, 0.13, 0.22, 'metal', 0xc4c8ca);
  // Small plate above the entrance
  caja(5.75, 6.15, 2.9, 3.05, -0.03, 0, 'metal', 0x55595b);

  // HYPE sign, projecting from the wall
  caja(4.85, 6.85, 5.68, 6.42, -0.12, 0, 'metal', 0x6d7072);
  aviso('frente', 4.87, 6.83, 5.7, 6.4, -0.13, 'HYPE', {fondo: 0x7b7d7f, tinta: 0xe6e6e4});

  // ---- Oblique left front ----
  const U0 = 0.3, U1 = 4.85;
  prisma(0, U0, 0, H, 0, D, 'concreto', GRIS2);
  prisma(U1, L, 0, H, 0, D, 'concreto', GRIS2);
  prisma(U0, U1, 0, 0.45, 0, D, 'concreto', GRIS2);
  prisma(U0, U1, 2.75, 3.2, 0, D, 'concreto', GRIS2);
  prisma(U0, U1, 5.3, H, 0, D, 'concreto', GRIS2);
  for (const [y0, y1] of [[0.45, 2.75], [3.2, 5.3]]) {
    panoOb(U0, U1, y0, y1, 0.27, 'vidrio', VID);
    const g = 0.06, um = (U0 + U1) / 2;
    prisma(U0, U1, y0, y0 + g, 0.21, 0.28, 'metal', OSC);
    prisma(U0, U1, y1 - g, y1, 0.21, 0.28, 'metal', OSC);
    prisma(U0, U0 + g, y0 + g, y1 - g, 0.21, 0.28, 'metal', OSC);
    prisma(U1 - g, U1, y0 + g, y1 - g, 0.21, 0.28, 'metal', OSC);
    prisma(um - g / 2, um + g / 2, y0 + g, y1 - g, 0.21, 0.28, 'metal', OSC);
  }

  // ---- Low planters against the facade ----
  caja(7.2, 9.9, 0, 0.42, -0.5, 0, 'concreto', 0xa5a297);
  prisma(0.6, 4.6, 0, 0.42, -0.4, 0, 'concreto', 0xa5a297);
  for (let i = 0; i < 9; i++) {
    const h = 0.12 + 0.07 * ((i * 5) % 4);
    caja(7.26 + i * 0.29, 7.52 + i * 0.29, 0.4, 0.42 + h, -0.44, -0.06, 'liso', i % 2 ? PLANTA : 0x587a3a);
  }
  for (let i = 0; i < 12; i++) {
    const h = 0.1 + 0.06 * ((i * 7) % 4);
    prisma(0.68 + i * 0.32, 0.95 + i * 0.32, 0.4, 0.42 + h, -0.34, -0.05, 'liso', i % 2 ? PLANTA : 0x587a3a);
  }

  // ---- Parapets and coping ----
  caja(0, 0.15, R, H, 3.05, 12.4, 'concreto', LATERAL);
  caja(9.85, 10, R, H, D, 12.5, 'concreto', LATERAL);
  caja(0.15, 4.5, R, H, 12.25, 12.4, 'concreto', LATERAL);
  caja(4.5, 9.85, R, H, 12.35, 12.5, 'concreto', LATERAL);
  caja(4.5, 10, H, 6.95, -0.03, D, 'metal', REM);
  prisma(0.05, L, H, 6.95, -0.03, D, 'metal', REM);
  caja(0, 0.17, H, 6.95, 3.05, 12.4, 'metal', REM);
  caja(9.83, 10, H, 6.95, D, 12.5, 'metal', REM);
  caja(0.17, 4.5, H, 6.95, 12.23, 12.4, 'metal', REM);
  caja(4.5, 9.83, H, 6.95, 12.33, 12.5, 'metal', REM);

  // ---- Roof: low skylights and an equipment box ----
  for (const z of [5, 8]) {
    caja(3.6, 6.2, R, 6.72, z, z + 1.4, 'metal', 0x8b8f91);
    techo(3.7, 6.1, z + 0.1, z + 1.3, 6.74, 'vidrio', 0x5c6d78);
  }
  caja(7.8, 8.8, R, 6.9, 10, 10.9, 'metal', 0xb0b3b4);

  // ---- Rear facade (inferred); the sides are blank party walls ----
  for (const [y0, y1] of [[0.95, 2.4], [3.75, 5.2]]) {
    ventana('fondo', 1.0, 3.6, y0, y1, 12.4, {vidrio: VID, marco: OSC, nx: 2});
    ventana('fondo', 7.0, 9.2, y0, y1, 12.5, {vidrio: VID, marco: OSC, nx: 2});
  }
  caja(5.2, 6.2, 0, 2.2, 12.5, 12.54, 'metal', 0x4b5053);
}
