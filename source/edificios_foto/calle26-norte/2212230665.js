export const medidas = { ancho: 9.7, fondo: 7.8, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x6e4d45, JUNTA = 0x553a34, REMATE = 0x4b3a37, BLANCO = 0xc9c5bd;
  const OSC = 0x3b3636, VID = 0x35424a, MARCO = 0x2b2b2d, LOSA = 0x8a837b;
  const H1 = 2.9, H2 = 6.6, YR = 6.25;

  // Oblique outline, inset by i from the lot limits: FL, FR, BR, BL
  const planta = (i) => {
    const izq = z => 1.8 - 1.8 * z / 7.8 + i * 1.03;
    const der = z => 9.7 - 1.7 * z / 7.8 - i * 1.03;
    const a = i, b = 7.8 - i;
    return [[izq(a), a], [der(a), a], [der(b), b], [izq(b), b]];
  };
  // Rectangle on an oblique wall A->B; s in metres from A, o = outward offset
  const cara = (A, B, s0, s1, y0, y1, o, mat, col) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz * o, nz = -ux * o;
    const P = (s, y) => [A[0] + ux * s + nx, y, A[1] + uz * s + nz];
    cuad(P(s0, y0), P(s1, y0), P(s1, y1), P(s0, y1), mat, col);
  };
  const largo = (A, B) => Math.sqrt((B[0] - A[0]) ** 2 + (B[1] - A[1]) ** 2);
  const plano = (p, y, mat, col) =>
    cuad([p[0][0], y, p[0][1]], [p[1][0], y, p[1][1]], [p[2][0], y, p[2][1]], [p[3][0], y, p[3][1]], mat, col);

  const E = planta(0.08);
  const I = planta(0.3);

  // Upper brick volume
  for (let k = 0; k < 4; k++) {
    const A = E[k], B = E[(k + 1) % 4], L = largo(A, B);
    cara(A, B, 0, L, H1, H2, 0, 'ladrillo', LAD);
    cara(A, B, 0, L, H1, H1 + 0.16, 0.03, 'liso', REMATE);
    cara(A, B, 0, L, H2 - 0.12, H2, 0.03, 'metal', REMATE);
    // Fine vertical facade joints
    const n = Math.round(L / 1.1);
    for (let j = 1; j < n; j++) {
      const s = L * j / n;
      if (k === 3 && s > 3.7 && s < 7.1) {
        cara(A, B, s - 0.015, s + 0.015, 5.05, H2 - 0.12, 0.012, 'liso', JUNTA);
      } else {
        cara(A, B, s - 0.015, s + 0.015, H1 + 0.16, H2 - 0.12, 0.012, 'liso', JUNTA);
      }
    }
    // Inner parapet and coping
    const C = I[k], D = I[(k + 1) % 4];
    cuad([C[0], YR, C[1]], [D[0], YR, D[1]], [D[0], H2, D[1]], [C[0], H2, C[1]], 'concreto', LOSA);
    cuad([A[0], H2, A[1]], [B[0], H2, B[1]], [D[0], H2, D[1]], [C[0], H2, C[1]], 'metal', REMATE);
  }
  plano(E, H1, 'concreto', LOSA);
  plano(E, YR, 'concreto', 0x77736e);

  // Upper horizontal window on the left side, close to the front corner
  {
    const A = E[3], B = E[0], s0 = 3.9, s1 = 6.9, y0 = 3.75, y1 = 4.95;
    cara(A, B, s0, s1, y0, y1, 0.025, 'vidrio', VID);
    cara(A, B, s0 - 0.07, s1 + 0.07, y1, y1 + 0.08, 0.05, 'metal', MARCO);
    cara(A, B, s0 - 0.07, s1 + 0.07, y0 - 0.08, y0, 0.05, 'metal', MARCO);
    for (let i = 0; i <= 4; i++) {
      const s = s0 + (s1 - s0) * i / 4;
      cara(A, B, s - 0.035, s + 0.035, y0, y1, 0.05, 'metal', MARCO);
    }
  }

  // Recessed ground floor
  const ZF = 1.4;
  const G = [[2.75, ZF], [9.7 - 1.7 * ZF / 7.8 - 0.09, ZF], E[2], [1.35, E[2][1]]];
  for (let k = 0; k < 4; k++) {
    const A = G[k], B = G[(k + 1) % 4], L = largo(A, B);
    cara(A, B, 0, L, 0, H1, 0, k === 1 || k === 2 ? 'ladrillo' : 'liso', k === 1 || k === 2 ? LAD : OSC);
  }
  // Floor slab under the overhang
  plano(E, 0.06, 'concreto', LOSA);
  for (let k = 0; k < 4; k++) {
    cara(E[k], E[(k + 1) % 4], 0, largo(E[k], E[(k + 1) % 4]), 0, 0.06, 0, 'concreto', LOSA);
  }

  // Ground floor glazing and entrance on the front
  ventana('frente', 2.95, 5.0, 0.5, 2.6, ZF, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', 5.2, 6.9, 0.06, 2.6, ZF, { vidrio: 0x2c373d, marco: 0x77787a, nx: 2, ny: 1 });
  ventana('frente', 7.1, 9.1, 0.5, 2.6, ZF, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  caja(5.75, 5.8, 0.95, 1.45, ZF - 0.1, ZF, 'metal', 0xb5b5b5);
  caja(6.3, 6.35, 0.95, 1.45, ZF - 0.1, ZF, 'metal', 0xb5b5b5);

  // Glazing on the recessed left side
  {
    const A = G[3], B = G[0], L = largo(A, B);
    for (let i = 0; i < 3; i++) {
      const s0 = 0.5 + i * (L - 0.7) / 3, s1 = s0 + (L - 0.7) / 3 - 0.35;
      cara(A, B, s0 - 0.07, s1 + 0.07, 0.93, 2.57, 0.02, 'metal', MARCO);
      cara(A, B, s0, s1, 1.0, 2.5, 0.04, 'vidrio', VID);
      const m = (s0 + s1) / 2;
      cara(A, B, m - 0.025, m + 0.025, 1.0, 2.5, 0.055, 'metal', MARCO);
    }
  }

  // Pale columns carrying the overhang
  caja(2.0, 2.4, 0, H1, 0.15, 0.55, 'concreto', BLANCO);
  caja(9.05, 9.45, 0, H1, 0.15, 0.55, 'concreto', BLANCO);
  caja(1.25, 1.6, 0, H1, 3.5, 3.85, 'concreto', BLANCO);
  caja(0.35, 0.7, 0, H1, 7.2, 7.55, 'concreto', BLANCO);

  // Rear windows and service door (inferred)
  const ZB = E[2][1];
  ventana('fondo', 1.5, 3.3, 4.0, 5.1, ZB, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05 });
  ventana('fondo', 4.7, 6.5, 4.0, 5.1, ZB, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05 });
  pano('fondo', 5.2, 6.2, 0.06, 2.2, ZB + 0.02, 'metal', 0x55585a);

  // Rooftop equipment and slim antennas
  caja(5.6, 6.7, YR, YR + 0.55, 4.6, 5.6, 'metal', 0x8d8f90);
  const antena = (x, z, h) => {
    caja(x - 0.15, x + 0.15, YR, YR + 0.1, z - 0.15, z + 0.15, 'concreto', LOSA);
    caja(x - 0.03, x + 0.03, YR, h, z - 0.03, z + 0.03, 'metal', 0x77797c);
    caja(x - 0.09, x + 0.09, h - 0.75, h - 0.1, z - 0.09, z - 0.02, 'metal', 0xa5a7a8);
    caja(x - 0.2, x + 0.2, h - 0.95, h - 0.9, z - 0.03, z + 0.03, 'metal', 0x77797c);
  };
  antena(1.9, 4.2, 7.9);
  antena(4.4, 5.6, 8.2);
  antena(4.9, 5.6, 8.1);
  antena(7.2, 5.2, 8.0);
}
