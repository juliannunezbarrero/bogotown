export const medidas = { ancho: 8.6, fondo: 14.7, alto: 11.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd6c7a2, CREMA2 = 0xc4b48e, BLANCO = 0xe2dfd6, LADR = 0xa8694a;
  const MARRON = 0x4a3328, OSC = 0x2c2a29, VID = 0x3d4850, MARCO = 0xd9d5c8;

  // Outlines, walked left to right along the street, then along the right side
  const A = [0, 0.2], B = [5.15, 0.2], C = [7.8, 2.0], D = [8.48, 3.65], E = [7.9, 14.6], F = [0, 14.6];
  const a = [0, 0.7], b = [4.95, 0.7], c = [7.35, 2.35], d = [8.0, 3.85], e = [7.5, 14.6];
  const G = [0, 1.3], H = [6.77, 1.3];

  const plano = (P, y, mat, col) => {
    cuad([P[0][0], y, P[0][1]], [P[1][0], y, P[1][1]], [P[4][0], y, P[4][1]], [P[5][0], y, P[5][1]], mat, col);
    cuad([P[1][0], y, P[1][1]], [P[2][0], y, P[2][1]], [P[3][0], y, P[3][1]], [P[4][0], y, P[4][1]], mat, col);
  };
  const prisma = (P, y0, y1, mat, col) => {
    for (let i = 0; i < 6; i++) {
      const p = P[i], q = P[(i + 1) % 6];
      cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
    }
  };
  // Point on wall p-q: u metres along it, s metres outward
  const pt = (p, q, u, y, s) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    return [p[0] + dx / L * u + dz / L * s, y, p[1] + dz / L * u - dx / L * s];
  };
  const placa = (p, q, u0, u1, y0, y1, s, mat, col) =>
    cuad(pt(p, q, u0, y0, s), pt(p, q, u1, y0, s), pt(p, q, u1, y1, s), pt(p, q, u0, y1, s), mat, col);
  const barra = (p, q, u0, u1, y0, y1, s, mat, col) => {
    placa(p, q, u0, u1, y0, y1, s, mat, col);
    cuad(pt(p, q, u0, y1, 0), pt(p, q, u1, y1, 0), pt(p, q, u1, y1, s), pt(p, q, u0, y1, s), mat, col);
    cuad(pt(p, q, u0, y0, 0), pt(p, q, u1, y0, 0), pt(p, q, u1, y0, s), pt(p, q, u0, y0, s), mat, col);
    cuad(pt(p, q, u0, y0, 0), pt(p, q, u0, y0, s), pt(p, q, u0, y1, s), pt(p, q, u0, y1, 0), mat, col);
    cuad(pt(p, q, u1, y0, 0), pt(p, q, u1, y0, s), pt(p, q, u1, y1, s), pt(p, q, u1, y1, 0), mat, col);
  };
  const ventOb = (p, q, u0, u1, y0, y1, nx, col) => {
    const g = 0.06, s = 0.06;
    placa(p, q, u0, u1, y0, y1, 0.025, 'vidrio', VID);
    barra(p, q, u0, u1, y0, y0 + g, s, 'liso', col);
    barra(p, q, u0, u1, y1 - g, y1, s, 'liso', col);
    for (let i = 0; i <= nx; i++) {
      const u = u0 + (u1 - u0 - g) * i / nx;
      barra(p, q, u, u + g, y0 + g, y1 - g, s, 'liso', col);
    }
  };

  // Main volumes
  caja(0.2, 7.2, 0, 8.35, 3.9, 14.5, 'liso', CREMA2);
  prisma([a, b, c, d, e, F], 0, 3.0, 'liso', CREMA2);
  const P2 = [A, B, C, D, E, F];
  plano(P2, 3.0, 'liso', CREMA2);
  prisma(P2, 3.0, 5.75, 'liso', CREMA);
  plano(P2, 5.75, 'concreto', 0xa39c8d);
  const P3 = [G, H, C, D, E, F];
  prisma(P3, 5.75, 8.4, 'liso', CREMA);
  plano(P3, 8.4, 'concreto', 0x9d978b);

  // Ground floor plinth
  barra(a, b, 0, 4.95, 0, 0.4, 0.04, 'liso', 0x8d7b62);
  barra(d, e, 0, 10.7, 0, 0.4, 0.04, 'liso', 0x8d7b62);

  // Ground floor, main front
  const puerta = (x0, x1, y1) => {
    caja(x0, x1, 0, y1, 0.62, 0.72, 'metal', MARRON);
    const n = Math.max(2, Math.round((x1 - x0) / 0.3));
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.04) * i / n;
      pano('frente', x, x + 0.04, 0.05, y1 - 0.05, 0.605, 'metal', 0x2f211b);
    }
  };
  puerta(0.5, 1.8, 2.5);
  puerta(4.05, 4.85, 2.3);
  ventana('frente', 2.2, 3.75, 1.0, 2.4, 0.7, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
  for (let i = 0; i < 9; i++) {
    const x = 2.3 + i * 0.165;
    pano('frente', x, x + 0.025, 1.03, 2.37, 0.63, 'metal', OSC);
  }

  // Ground floor, oblique corner and right side
  barra(b, c, 0.35, 2.45, 0, 2.5, 0.06, 'metal', MARRON);
  for (let i = 0; i < 8; i++) placa(b, c, 0.4, 2.4, 0.25 + i * 0.28, 0.28 + i * 0.28, 0.07, 'metal', 0x2f211b);
  barra(c, d, 0.35, 1.25, 0, 2.3, 0.05, 'metal', MARRON);
  ventOb(d, e, 1.0, 2.4, 1.1, 2.3, 2, MARRON);
  barra(d, e, 3.4, 4.4, 0, 2.3, 0.05, 'metal', MARRON);
  ventOb(d, e, 5.4, 6.8, 1.1, 2.3, 2, MARRON);
  barra(d, e, 7.8, 10.0, 0, 2.5, 0.05, 'metal', 0x5b5953);

  // Second floor, main front
  ventana('frente', 0.3, 1.6, 4.15, 5.35, 0.2, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 3.35, 4.8, 4.15, 5.35, 0.2, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(0.22, 1.68, 4.05, 4.14, 0.1, 0.22, 'liso', BLANCO);
  caja(3.27, 4.88, 4.05, 4.14, 0.1, 0.22, 'liso', BLANCO);
  caja(3.45, 4.75, 3.4, 3.95, 0.12, 0.22, 'liso', BLANCO);
  aviso('frente', 3.47, 4.73, 3.42, 3.93, 0.11, 'JAVES', {fondo: 0xe4e0d4, tinta: 0x55534e});

  // Second floor, oblique corner and right side
  ventOb(B, C, 0.75, 2.4, 4.1, 5.35, 3, MARCO);
  barra(C, D, 0.35, 1.4, 3.35, 4.1, 0.1, 'liso', 0xdedbd2);
  placa(C, D, 0.43, 1.32, 3.43, 4.02, 0.107, 'liso', 0x77756f);
  const us = [1.3, 4.7, 8.2];
  for (let i = 0; i < 3; i++) {
    ventOb(D, E, us[i], us[i] + 1.3, 4.15, 5.3, 2, MARRON);
    ventOb(D, E, us[i], us[i] + 1.3, 6.75, 7.85, 2, MARRON);
  }

  // Floor bands
  barra(A, B, 0, 5.15, 3.0, 3.14, 0.05, 'liso', BLANCO);
  barra(B, C, 0, 3.2, 3.0, 3.14, 0.05, 'liso', BLANCO);
  barra(C, D, 0, 1.78, 3.0, 3.14, 0.05, 'liso', BLANCO);
  barra(A, B, 0, 5.15, 5.62, 5.78, 0.07, 'liso', BLANCO);
  barra(B, C, 0, 3.2, 5.62, 5.78, 0.07, 'liso', BLANCO);
  barra(C, D, 0, 1.78, 5.62, 5.78, 0.07, 'liso', BLANCO);
  barra(D, E, 0, 10.9, 5.65, 5.75, 0.03, 'liso', CREMA2);

  // Third floor balcony: dark rail with pale balusters
  caja(0, 5.15, 5.75, 5.9, 0.2, 0.32, 'liso', CREMA);
  baranda('frente', 0.02, 5.13, 5.9, 0.26, {alto: 0.9, color: OSC, cada: 0.17});
  for (let i = 0; i < 15; i++) {
    const x = 0.12 + i * 0.345;
    caja(x, x + 0.07, 5.9, 6.68, 0.23, 0.29, 'liso', BLANCO);
  }
  barra(B, H, 0, 1.95, 5.75, 5.9, 0.03, 'liso', CREMA);
  barra(B, H, 0, 1.95, 6.72, 6.8, 0.03, 'metal', OSC);
  for (let i = 0; i < 12; i++) {
    const u = 0.03 + i * 0.168;
    barra(B, H, u, u + 0.035, 5.9, 6.72, 0.03, i % 2 ? 'liso' : 'metal', i % 2 ? BLANCO : OSC);
  }
  // Third floor openings
  ventana('frente', 0.4, 1.7, 6.7, 7.9, 1.3, {vidrio: VID, marco: MARRON, nx: 2, ny: 1});
  ventana('frente', 2.35, 3.25, 5.8, 7.9, 1.3, {vidrio: VID, marco: MARRON, nx: 1, ny: 2});
  ventana('frente', 3.9, 5.5, 6.7, 7.9, 1.3, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
  ventOb(C, D, 0.25, 1.5, 6.7, 7.9, 2, MARRON);

  // Eaves of the third floor
  caja(0, 6.0, 8.28, 8.45, 0.85, 1.35, 'liso', BLANCO);
  barra(H, C, 0, 1.24, 8.28, 8.45, 0.07, 'liso', BLANCO);
  barra(C, D, 0, 1.78, 8.28, 8.45, 0.07, 'liso', BLANCO);
  barra(D, E, 0, 10.9, 8.3, 8.45, 0.05, 'liso', BLANCO);

  // Set-back brick top with glazed band and pale roof
  const z0 = 4.4, z1 = 14.5, x0 = 0.1, x1 = 7.8;
  caja(x0, x1, 8.4, 9.75, z0, z1, 'ladrillo', LADR);
  caja(x0 + 0.08, x1 - 0.08, 9.75, 10.9, z0 + 0.08, z1 - 0.08, 'vidrio', 0x87949a);
  caja(x0, x1, 9.72, 9.82, z0 - 0.03, z1, 'concreto', 0xb5afa3);
  for (let i = 0; i <= 6; i++) {
    const x = x0 + (x1 - x0 - 0.1) * i / 6;
    caja(x, x + 0.1, 9.8, 10.9, z0, z0 + 0.12, 'liso', BLANCO);
    caja(x, x + 0.1, 9.8, 10.9, z1 - 0.12, z1, 'liso', BLANCO);
  }
  for (let i = 1; i < 7; i++) {
    const z = z0 + (z1 - z0 - 0.1) * i / 7;
    caja(x1 - 0.12, x1, 9.8, 10.9, z, z + 0.1, 'liso', BLANCO);
    caja(x0, x0 + 0.12, 9.8, 10.9, z, z + 0.1, 'liso', BLANCO);
  }
  caja(0, 7.88, 10.88, 11.05, z0 - 0.25, 14.6, 'metal', 0xd9dad6);
  for (let i = 0; i < 12; i++) {
    const x = 0.2 + i * 0.67;
    caja(x, x + 0.06, 11.05, 11.1, z0 - 0.2, 14.55, 'metal', 0xc6c8c4);
  }

  // Back facade
  for (let k = 0; k < 2; k++) {
    rejilla(0.7, 7.1, 4.0 + k * 2.65, 5.2 + k * 2.65, 3, 1, (u0, u1, y0, y1) => {
      ventana('fondo', u0, u1, y0, y1, 14.6, {vidrio: VID, marco: MARRON, nx: 2, ny: 1});
    }, {margenX: 0.4, margenY: 0.02});
  }
}
