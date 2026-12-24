export const medidas = { ancho: 154, fondo: 94, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa2583f, LAD2 = 0x87452f, CON = 0xaaa294, MARCO = 0xd9d8d0, VID = 0x55636b, LOSA = 0x77736c;
  const PISO = 3.3, N_PISOS = 4, TECHO = 13.3, ALTO = 14.3;

  // Building outline, slightly inset at the lot extremes
  const A = [37.2, 93.6], B = [39.9, 70.8], C = [96, 87.2], D = [96.1, 63.8],
        E = [151.6, 70.2], F = [153.6, 53.5], G = [94.2, 46.3], H = [101.2, 0],
        I = [58, 0], J = [83.2, 14.3], K = [79.9, 42.5], L = [46.6, 16.9],
        M = [32.9, 69.9], N = [3.6, 74.3];

  // Flat roofs, split into convex pieces
  const losa = (a, b, c, d) => cuad(
    [a[0], TECHO, a[1]], [b[0], TECHO, b[1]], [c[0], TECHO, c[1]], [d[0], TECHO, d[1]], 'concreto', LOSA);
  const medio = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  losa(N, M, B, A);
  losa(M, L, K, B);
  losa(B, K, D, C);
  losa(K, G, D, medio(K, D));
  losa(J, H, G, K);
  losa(I, H, J, medio(J, I));
  losa(G, F, E, D);

  // Wall between two outline points, with windows, bands and parapet
  function fachada(p, q, o) {
    const dx = q[0] - p[0], dz = q[1] - p[1];
    const len = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / len, uz = dz / len, nx = uz, nz = -ux;
    const P = (s, y, f) => [p[0] + ux * s + nx * f, y, p[1] + uz * s + nz * f];
    const placa = (s0, s1, y0, y1, f, mat, col) =>
      cuad(P(s0, y0, f), P(s1, y0, f), P(s1, y1, f), P(s0, y1, f), mat, col);
    const repisa = (s0, s1, y, f0, f1, mat, col) =>
      cuad(P(s0, y, f0), P(s1, y, f0), P(s1, y, f1), P(s0, y, f1), mat, col);

    placa(0, len, 0, ALTO, 0, 'ladrillo', LAD);

    // Concrete plinth
    placa(0, len, 0, 0.45, 0.08, 'concreto', CON);
    repisa(0, len, 0.45, 0, 0.08, 'concreto', CON);

    // Subtle projecting courses at the floor slabs
    for (let f = 1; f < N_PISOS; f++) {
      const y = f * PISO;
      placa(0, len, y - 0.12, y + 0.12, 0.08, 'ladrillo', LAD2);
      repisa(0, len, y + 0.12, 0, 0.08, 'ladrillo', LAD2);
      repisa(0, len, y - 0.12, 0, 0.08, 'ladrillo', LAD2);
    }

    // Parapet coping and inner face
    placa(0, len, ALTO - 0.18, ALTO, 0.1, 'concreto', CON);
    repisa(0, len, ALTO, -0.3, 0.1, 'concreto', CON);
    repisa(0, len, ALTO - 0.18, 0, 0.1, 'concreto', CON);
    placa(0.3, len - 0.3, TECHO, ALTO, -0.3, 'ladrillo', LAD2);

    if (o.frente) return;

    const n = Math.max(1, Math.round(len / 5.3)), paso = len / n;
    const hojas = o.hojas || 3;
    for (let i = 0; i < n; i++) {
      if (o.ciegos && o.ciegos.indexOf(i) >= 0) continue;
      const s0 = i * paso + paso * 0.17, s1 = (i + 1) * paso - paso * 0.17;
      for (let f = 0; f < N_PISOS; f++) {
        const y0 = f * PISO + 1.1, y1 = f * PISO + 2.75;
        if (f === 0 && o.puerta === i) {
          placa(s0, s1, 0, 2.75, 0.1, 'metal', MARCO);
          const m = (s0 + s1) / 2;
          placa(s0 + 0.1, m - 0.05, 0.1, 2.65, 0.14, 'vidrio', VID);
          placa(m + 0.05, s1 - 0.1, 0.1, 2.65, 0.14, 'vidrio', VID);
          continue;
        }
        placa(s0, s1, y0, y1, 0.05, 'metal', MARCO);
        const w = (s1 - s0 - 0.08) / hojas;
        for (let k = 0; k < hojas; k++) {
          const a = s0 + 0.08 + k * w;
          placa(a, a + w - 0.08, y0 + 0.08, y1 - 0.08, 0.09, 'vidrio', VID);
        }
        // Projecting sill
        cuad(P(s0 - 0.1, y0, 0.18), P(s1 + 0.1, y0, 0.18),
             P(s1 + 0.1, y0 - 0.14, 0), P(s0 - 0.1, y0 - 0.14, 0), 'concreto', CON);
      }
    }
  }

  // Street-side walls
  fachada(N, M, { ciegos: [0, 1, 2] });
  fachada(M, L, {});
  fachada(L, K, { ciegos: [1, 2, 3] });
  fachada(K, J, {});
  fachada(J, I, {});
  fachada(I, H, { frente: true });
  fachada(H, G, {});
  fachada(G, F, { puerta: 5 });
  // End and rear walls
  fachada(F, E, { ciegos: [0, 2] });
  fachada(E, D, { hojas: 2, puerta: 4 });
  fachada(D, C, { hojas: 2 });
  fachada(C, B, { hojas: 2, puerta: 6 });
  fachada(B, A, { hojas: 2 });
  fachada(A, N, { hojas: 2 });

  // Frontmost facade, on z = 0
  const bahia = (H[0] - I[0]) / 8;
  for (let f = 0; f < N_PISOS; f++) {
    for (let i = 0; i < 8; i++) {
      if (f === 0 && (i === 3 || i === 4)) continue;
      const x0 = I[0] + i * bahia + 0.85, x1 = I[0] + (i + 1) * bahia - 0.85;
      const y0 = f * PISO + 1.1, y1 = f * PISO + 2.75;
      ventana('frente', x0, x1, y0, y1, 0, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
      caja(x0 - 0.1, x1 + 0.1, y0 - 0.14, y0, -0.18, 0, 'concreto', CON);
    }
  }

  // Main entrance with canopy
  caja(75.1, 75.5, 0, 2.95, -0.3, 0, 'concreto', CON);
  caja(83.7, 84.1, 0, 2.95, -0.3, 0, 'concreto', CON);
  ventana('frente', 75.5, 83.7, 0.05, 2.9, -0.09, { vidrio: VID, marco: MARCO, nx: 6, ny: 1 });
  caja(74.7, 84.5, 2.95, 3.25, -1.4, 0, 'concreto', CON);

  // Gold lettering on the brick parapet
  aviso('frente', 72.5, 86.7, 13.05, 14.05, -0.12, 'INSTITUTO', { fondo: 0x87452f, tinta: 0xd9b23c });

  // Rooftop stair cores and machine rooms
  const cuartos = [
    [56, 64, 44, 52, 16.4],
    [86, 92, 22, 29, 16.0],
    [121, 127, 56, 62, 16.0],
    [24, 30, 74, 80, 15.8],
    [80, 87, 66, 72, 16.0]
  ];
  for (const [x0, x1, z0, z1, h] of cuartos) {
    caja(x0, x1, TECHO, h, z0, z1, 'ladrillo', LAD);
    caja(x0 - 0.2, x1 + 0.2, h, h + 0.2, z0 - 0.2, z1 + 0.2, 'concreto', CON);
    ventana('frente', x0 + 1.5, x1 - 1.5, TECHO + 1.1, TECHO + 1.9, z0, { vidrio: VID, marco: MARCO, nx: 2 });
    pano('der', z0 + 1, z0 + 2, TECHO, TECHO + 2.1, x1 + 0.03, 'metal', 0x6a6d6c);
  }

  // Low rooftop ventilation units
  const equipos = [[48, 38], [68, 58], [88, 38], [108, 56], [138, 60], [90, 8]];
  for (const [x, z] of equipos) {
    caja(x, x + 1.8, TECHO, TECHO + 0.9, z, z + 1.3, 'metal', 0x9a9d9b);
  }
}
