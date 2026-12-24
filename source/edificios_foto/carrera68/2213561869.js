export const medidas = { ancho: 11.6, fondo: 39.6, alto: 13.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb9bab5, BANDA = 0xa3a5a1, ZOC = 0x7d7f7c, MARCO = 0xe2e3df, VID = 0x39444a, CUB = 0x85857f;
  const N = 4, H = 2.7, HT = N * H, HP = HT + 0.6;
  const X0 = 1.3, X1 = 11.5, Z0 = 1.0, Z1 = 39.5;

  // Main volume
  caja(X0, X1, 0, HT, Z0, Z1, 'concreto', MURO);
  techo(X0, X1, Z0, Z1, HT + 0.02, 'concreto', CUB);

  // Shallow angled front following the lot outline
  const A = [X0, 0.79], B = [7.3, 0.06], C = [X1, 1.0];
  const muro = (P, Q, y0, y1, d, mat, col) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L * d, nz = -dx / L * d;
    cuad([P[0] + nx, y0, P[1] + nz], [Q[0] + nx, y0, Q[1] + nz],
         [Q[0] + nx, y1, Q[1] + nz], [P[0] + nx, y1, P[1] + nz], mat, col);
  };
  const tramo = (P, Q, t0, t1, y0, y1, d, mat, col) => {
    const a = [P[0] + (Q[0] - P[0]) * t0, P[1] + (Q[1] - P[1]) * t0];
    const b = [P[0] + (Q[0] - P[0]) * t1, P[1] + (Q[1] - P[1]) * t1];
    muro(a, b, y0, y1, d, mat, col);
  };
  const vano = (P, Q, c, w, y0, y1, hojas) => {
    const L = Math.sqrt((Q[0] - P[0]) * (Q[0] - P[0]) + (Q[1] - P[1]) * (Q[1] - P[1]));
    const h = w / 2 / L, m = 0.07 / L;
    tramo(P, Q, c - h - m, c + h + m, y0 - 0.07, y1 + 0.07, 0.025, 'liso', MARCO);
    tramo(P, Q, c - h, c + h, y0, y1, 0.04, 'vidrio', VID);
    for (let i = 1; i < hojas; i++) {
      const t = c - h + 2 * h * i / hojas;
      tramo(P, Q, t - m * 0.35, t + m * 0.35, y0, y1, 0.05, 'liso', MARCO);
    }
    tramo(P, Q, c - h - m * 2, c + h + m * 2, y0 - 0.17, y0 - 0.07, 0.05, 'concreto', BANDA);
  };
  muro(A, B, 0, HP, 0, 'concreto', MURO);
  muro(B, C, 0, HP, 0, 'concreto', MURO);
  cuad([X0, 0, A[1]], [X0, 0, Z0], [X0, HP, Z0], [X0, HP, A[1]], 'concreto', MURO);
  cuad([A[0], HT + 0.02, A[1]], [B[0], HT + 0.02, B[1]], [C[0], HT + 0.02, C[1]], [X0, HT + 0.02, Z0], 'concreto', CUB);
  [[A, B], [B, C]].forEach(([P, Q]) => {
    muro(P, Q, 0, 0.45, 0.02, 'concreto', ZOC);
    for (let f = 1; f <= N; f++) muro(P, Q, f * H - 0.12, f * H + 0.06, 0.02, 'concreto', BANDA);
    muro(P, Q, HP - 0.12, HP, 0.03, 'concreto', BANDA);
  });

  for (let f = 0; f < N; f++) {
    const y = f * H;
    vano(A, B, 0.22, 1.5, y + 0.95, y + 2.3, 2);
    if (f > 0) vano(A, B, 0.72, 1.7, y + 0.95, y + 2.3, 2);
    vano(B, C, 0.28, 1.3, y + 0.95, y + 2.3, 2);
    vano(B, C, 0.74, 1.3, y + 0.95, y + 2.3, 2);
  }
  // Entrance and canopy
  tramo(A, B, 0.55, 0.89, 0, 2.35, 0.03, 'metal', 0x4b5052);
  tramo(A, B, 0.57, 0.715, 0.12, 2.25, 0.045, 'vidrio', VID);
  tramo(A, B, 0.725, 0.87, 0.12, 2.25, 0.045, 'vidrio', VID);
  caja(4.4, 6.9, 2.4, 2.54, 0.03, 0.9, 'concreto', BANDA);

  // Left side projecting volumes
  const salientes = [
    [6.4, 8, 0.4], [8, 11, 0.7], [11, 15.5, 0.5],
    [25.4, 27, 0.4], [27, 30, 0.7], [30, 34.5, 0.5]
  ];
  salientes.forEach(([a, b, x]) => {
    caja(x, X0, 0, HP, a, b, 'concreto', MURO);
    caja(x - 0.03, x, 0, 0.45, a, b, 'concreto', ZOC);
    for (let f = 1; f <= N; f++)
      caja(x - 0.03, x, f * H - 0.12, f * H + 0.06, a, b, 'concreto', BANDA);
    const c = (a + b) / 2, w = b - a > 4 ? 2.2 : (b - a > 2 ? 1.5 : 0.8);
    for (let f = 0; f < N; f++)
      ventana('izq', c - w / 2, c + w / 2, f * H + 0.95, f * H + 2.3, x,
        {vidrio: VID, marco: MARCO, nx: w > 1 ? 2 : 1, ny: 1});
  });
  // Recessed stretches of the left side
  [3.2, 18, 20.5, 23, 37].forEach(c => {
    for (let f = 0; f < N; f++)
      ventana('izq', c - 0.6, c + 0.6, f * H + 0.95, f * H + 2.3, X0,
        {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  });

  // Right side: regular rhythm of vertical windows
  caja(X1, X1 + 0.05, 0, 0.45, Z0, Z1, 'concreto', ZOC);
  for (let f = 1; f <= N; f++)
    caja(X1, X1 + 0.05, f * H - 0.12, f * H + 0.06, Z0, Z1, 'concreto', BANDA);
  const nv = 12, paso = (Z1 - Z0) / nv;
  for (let i = 0; i < nv; i++) {
    const c = Z0 + (i + 0.5) * paso;
    for (let f = 0; f < N; f++)
      ventana('der', c - 0.65, c + 0.65, f * H + 0.75, f * H + 2.35, X1,
        {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }

  // Back
  for (let f = 0; f < N; f++) {
    [3.1, 6.4, 9.7].forEach((c, i) => {
      if (f === 0 && i === 1) {
        caja(c - 0.55, c + 0.55, 0, 2.2, Z1, Z1 + 0.05, 'metal', 0x4b5052);
      } else {
        ventana('fondo', c - 0.75, c + 0.75, f * H + 0.95, f * H + 2.3, Z1,
          {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      }
    });
  }

  // Parapets
  caja(X0, X0 + 0.18, HT, HP, Z0, Z1, 'concreto', MURO);
  caja(X1 - 0.18, X1, HT, HP, Z0, Z1, 'concreto', MURO);
  caja(X0, X1, HT, HP, Z1 - 0.18, Z1, 'concreto', MURO);
  caja(X1 - 0.2, X1 + 0.05, HP - 0.1, HP, Z0, Z1, 'concreto', BANDA);

  // Stair head and rooftop details
  caja(4.6, 8.2, HT, 13.05, 17.5, 22, 'concreto', MURO);
  caja(4.45, 8.35, 13.05, 13.2, 17.35, 22.15, 'concreto', BANDA);
  caja(5.9, 6.9, HT, HT + 2, 17.45, 17.5, 'metal', 0x5b6062);
  [8, 31].forEach(z => {
    caja(5.6, 7.2, HT, HT + 0.5, z, z + 1.6, 'concreto', BANDA);
    techo(5.7, 7.1, z + 0.1, z + 1.5, HT + 0.52, 'vidrio', 0x71828a);
  });
}
