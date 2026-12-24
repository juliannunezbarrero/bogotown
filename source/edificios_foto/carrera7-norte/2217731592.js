export const medidas = { ancho: 8.5, fondo: 22.8, alto: 3.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c5f48, CON = 0xb3aca0, VERDE = 0x1f5a3e, BLANCO = 0xe4e4de;
  const VID = 0x4d6470, GRIS = 0xd5d9da, TEJA = 0xa86f54;

  // Solid cores that tie the three wings together
  caja(1.15, 6.65, 0, 2.7, 1.3, 8.45, 'concreto', CON);
  caja(2.75, 6.65, 0, 2.7, 8.3, 16.2, 'concreto', CON);
  caja(2.75, 8.15, 0, 2.7, 9.4, 15.35, 'concreto', CON);
  caja(0.75, 6.25, 0, 2.7, 16.1, 22.55, 'concreto', CON);

  // Slab applied to an oblique wall P->Q (exterior on the right-hand side)
  function losa(P, Q, a0, a1, y0, y1, off, mat, col){
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const pt = (a, y, o) => [P[0] + ux * a + nx * o, y, P[1] + uz * a + nz * o];
    cuad(pt(a0, y0, off), pt(a1, y0, off), pt(a1, y1, off), pt(a0, y1, off), mat, col);
    if (off > 0.03) {
      cuad(pt(a0, y1, 0), pt(a0, y1, off), pt(a1, y1, off), pt(a1, y1, 0), mat, col);
      cuad(pt(a0, y0, 0), pt(a0, y0, off), pt(a1, y0, off), pt(a1, y0, 0), mat, col);
      cuad(pt(a0, y0, 0), pt(a0, y0, off), pt(a0, y1, off), pt(a0, y1, 0), mat, col);
      cuad(pt(a1, y0, 0), pt(a1, y0, off), pt(a1, y1, off), pt(a1, y1, 0), mat, col);
    }
  }
  const largo = (P, Q) => Math.sqrt((Q[0] - P[0]) ** 2 + (Q[1] - P[1]) ** 2);

  function vent(P, Q, a0, a1, y0, y1, n){
    const g = 0.06;
    losa(P, Q, a0, a1, y0, y1, 0.02, 'vidrio', VID);
    losa(P, Q, a0, a1, y0, y0 + g, 0.07, 'metal', BLANCO);
    losa(P, Q, a0, a1, y1 - g, y1, 0.07, 'metal', BLANCO);
    losa(P, Q, a0, a0 + g, y0, y1, 0.07, 'metal', BLANCO);
    losa(P, Q, a1 - g, a1, y0, y1, 0.07, 'metal', BLANCO);
    for (let i = 1; i < n; i++) {
      const c = a0 + (a1 - a0) * i / n;
      losa(P, Q, c - 0.02, c + 0.02, y0, y1, 0.05, 'metal', BLANCO);
    }
    const ym = y0 + (y1 - y0) * 0.7;
    losa(P, Q, a0, a1, ym - 0.02, ym + 0.02, 0.05, 'metal', BLANCO);
    losa(P, Q, a0 - 0.06, a1 + 0.06, y0 - 0.08, y0, 0.09, 'concreto', CON);
  }

  function puerta(P, Q, a0, a1){
    losa(P, Q, a0, a1, 0, 2.2, 0.06, 'metal', VERDE);
    const n = 6;
    for (let i = 0; i <= n; i++) {
      const c = a0 + 0.03 + (a1 - a0 - 0.06) * i / n;
      losa(P, Q, c - 0.02, c + 0.02, 0.04, 2.16, 0.085, 'metal', 0x2a6e4c);
    }
    losa(P, Q, a0 - 0.06, a1 + 0.06, 2.2, 2.28, 0.09, 'concreto', CON);
  }

  // One gabled wing: A front-left, B front-right, C back-right, D back-left
  function ala(A, B, C, D, h, cum, color, vf, vb){
    [[A, B], [B, C], [C, D], [D, A]].forEach(([P, Q]) => {
      const L = largo(P, Q);
      cuad([P[0], 0, P[1]], [Q[0], 0, Q[1]], [Q[0], h, Q[1]], [P[0], h, P[1]], 'ladrillo', LAD);
      losa(P, Q, 0, L, 0, 0.3, 0.035, 'concreto', 0x8f8a80);
      losa(P, Q, 0, L, h - 0.24, h - 0.04, 0.035, 'concreto', CON);
    });
    // brick gables
    [[A, B], [C, D]].forEach(([P, Q]) => {
      const mx = (P[0] + Q[0]) / 2, mz = (P[1] + Q[1]) / 2;
      cuad([mx, h, mz], [Q[0], h, Q[1]], [mx, cum, mz], [P[0], h, P[1]], 'ladrillo', LAD);
    });
    // roof planes
    const R0 = [(A[0] + B[0]) / 2, cum + 0.02, (A[1] + B[1]) / 2 - vf];
    const R1 = [(C[0] + D[0]) / 2, cum + 0.02, (C[1] + D[1]) / 2 + vb];
    const mez = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
    const sube = (p, d) => [p[0], p[1] + d, p[2]];
    [[A, D, -1], [B, C, 1]].forEach(([F, T, s]) => {
      const E0 = [F[0] + s * 0.1, h, F[1] - vf];
      const E1 = [T[0] + s * 0.1, h, T[1] + vb];
      cuad(E0, E1, R1, R0, 'metal', color);
      const n = 18;
      for (let i = 0; i <= n; i++) {
        const e = mez(E0, E1, i / n), r = mez(R0, R1, i / n);
        cuad(e, r, sube(r, 0.035), sube(e, 0.035), 'metal', color);
      }
      // eave gutter and gable-end trims
      cuad(sube(E0, -0.12), sube(E1, -0.12), sube(E1, 0.03), sube(E0, 0.03), 'metal', 0x8d9290);
      cuad(sube(E0, -0.12), sube(E1, -0.12), [T[0], h - 0.12, T[1]], [F[0], h - 0.12, F[1]], 'metal', 0x8d9290);
      cuad(sube(E0, -0.12), sube(R0, -0.12), sube(R0, 0.03), sube(E0, 0.03), 'metal', VERDE);
      cuad(sube(E1, -0.12), sube(R1, -0.12), sube(R1, 0.03), sube(E1, 0.03), 'metal', VERDE);
      // ridge cap
      const c0 = mez(R0, E0, 0.06), c1 = mez(R1, E1, 0.06);
      cuad(sube(R0, 0.05), sube(R1, 0.05), sube(c1, 0.045), sube(c0, 0.045), 'metal', color);
    });
  }

  const A = [1.02, 0.1], B = [6.78, 1.15], C = [6.98, 9.1], D = [0.14, 8.5];
  const E = [2.6, 8.5], F = [8.36, 9.3], G = [8.28, 15.48], H = [2.42, 16.0];
  const I = [0.62, 16.0], J = [6.4, 15.65], K = [6.48, 22.65], M = [0.13, 22.65];

  ala(A, B, C, D, 2.85, 3.85, GRIS, 0.25, 0);
  ala(E, F, G, H, 2.75, 3.65, TEJA, 0, 0);
  ala(I, J, K, M, 2.85, 3.8, GRIS, 0, 0.1);

  // Front wing
  vent(A, B, 0.4, 2.1, 0.95, 2.35, 3);
  puerta(A, B, 2.45, 3.4);
  vent(A, B, 3.75, 5.45, 0.95, 2.35, 3);
  for (let i = 0; i < 4; i++) {
    losa(A, B, 2.55, 3.3, 2.98 + i * 0.1, 3.03 + i * 0.1, 0.05, 'metal', VERDE);
  }
  for (let i = 0; i < 3; i++) {
    vent(B, C, 0.6 + i * 2.45, 2.4 + i * 2.45, 1.0, 2.35, 3);
    vent(D, A, 0.7 + i * 2.45, 2.5 + i * 2.45, 1.0, 2.35, 3);
  }

  // Middle wing
  vent(F, G, 0.5, 2.2, 1.0, 2.3, 3);
  puerta(F, G, 2.6, 3.55);
  vent(F, G, 3.95, 5.65, 1.0, 2.3, 3);
  vent(H, E, 0.7, 2.4, 1.0, 2.3, 3);
  puerta(H, E, 2.95, 3.9);
  vent(H, E, 4.45, 6.15, 1.0, 2.3, 3);

  // Back wing
  for (let i = 0; i < 2; i++) {
    vent(J, K, 0.9 + i * 3.1, 2.9 + i * 3.1, 1.0, 2.35, 3);
    vent(M, I, 0.7 + i * 3.1, 2.7 + i * 3.1, 1.0, 2.35, 3);
  }
  vent(K, M, 0.6, 2.2, 1.0, 2.35, 3);
  puerta(K, M, 2.7, 3.65);
  vent(K, M, 4.15, 5.75, 1.0, 2.35, 3);
}
