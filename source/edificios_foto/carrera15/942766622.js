export const medidas = { ancho: 27, fondo: 25.5, alto: 19.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e4df, BLANCO2 = 0xd9d7d1, CUB = 0x9a9892;
  const VID = 0x37332f, VID2 = 0x282624, MARCO = 0x1f1d1c, OSC = 0x2b2927;

  // horizontal cap, fanned from the first vertex
  function tapa(P, y, mat, col){
    for (let i = 1; i < P.length - 1; i++){
      const a = P[0], b = P[i], c = P[i + 1];
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [(b[0] + c[0]) / 2, y, (b[1] + c[1]) / 2], [c[0], y, c[1]], mat, col);
    }
  }
  function muros(P, y0, y1, mat, col){
    for (let i = 0; i < P.length; i++){
      const a = P[i], b = P[(i + 1) % P.length];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
  }
  function prisma(P, y0, y1, mat, col, colTapa){
    muros(P, y0, y1, mat, col);
    tapa(P, y0, mat, col);
    tapa(P, y1, 'concreto', colTapa === undefined ? col : colTapa);
  }
  function largo(p, q){ return Math.hypot(q[0] - p[0], q[1] - p[1]); }
  // rectangle on an oblique wall p->q, s in metres along it, d = outward offset
  function placa(p, q, s0, s1, y0, y1, d, mat, col, sesgo){
    const L = largo(p, q), ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L;
    const nx = uz * d, nz = -ux * d, k = sesgo || 0;
    const f = (s, y) => [p[0] + ux * s + nx, y, p[1] + uz * s + nz];
    cuad(f(s0, y0), f(s1, y0), f(s1 + k, y1), f(s0 + k, y1), mat, col);
  }
  function vidriera(p, q, s0, s1, y0, y1, n, vid, marco){
    const g = 0.07;
    placa(p, q, s0, s1, y0, y1, 0.03, 'vidrio', vid);
    placa(p, q, s0, s1, y0, y0 + g, 0.07, 'metal', marco);
    placa(p, q, s0, s1, y1 - g, y1, 0.07, 'metal', marco);
    for (let i = 0; i <= n; i++){
      const c = s0 + g / 2 + (s1 - s0 - g) * i / n;
      placa(p, q, c - g / 2, c + g / 2, y0, y1, 0.07, 'metal', marco);
    }
  }

  // ---------- LOWER BODY (shops + second floor) ----------
  const B = [[6.2, 24.8], [0.2, 4.4], [7.05, 2.45], [26.85, 0.17], [26.85, 25.3]];
  const G = [[6.2, 24.8], [0.55, 5.35], [7.15, 3.4], [26.85, 1.1], [26.85, 25.3]];
  const V = [[6.2, 24.8], [0.4, 4.95], [7.1, 3.0], [26.85, 0.72], [26.85, 25.3]];
  prisma(G, 0, 3.2, 'concreto', BLANCO2);
  prisma(B, 3.2, 4.3, 'concreto', BLANCO);
  prisma(V, 4.3, 6.1, 'concreto', BLANCO2, CUB);
  // projecting band / terrace parapet
  prisma([[6.2, 24.8], [0.2, 4.4], [7.05, 2.45], [24.3, 0.464], [24.3, 24.8]], 6.1, 7.7, 'concreto', BLANCO, CUB);
  prisma([[24.3, 6.5], [24.3, 0.464], [26.85, 0.17], [26.85, 6.5]], 6.1, 7.7, 'concreto', BLANCO, CUB);
  // solid right-hand end wall
  caja(26.4, 26.85, 0, 6.1, 0.25, 6.5, 'concreto', BLANCO);

  // second floor continuous ribbon
  const LV1 = largo(V[1], V[2]), LV2 = largo(V[2], V[3]);
  vidriera(V[1], V[2], 0.3, LV1, 4.3, 6.1, 3, VID2, MARCO);
  vidriera(V[2], V[3], 0, LV2 - 0.5, 4.3, 6.1, 10, VID2, MARCO);
  aviso('frente', 17.6, 18.9, 4.65, 5.55, 1.5, 'SE VENDE', {fondo: 0xeeeeea, tinta: 0xb8322c});

  // ground floor shopfronts
  const LG1 = largo(G[1], G[2]), LG2 = largo(G[2], G[3]);
  vidriera(G[1], G[2], 0.4, 3.2, 0.1, 2.45, 2, VID2, 0x4a4a48);
  vidriera(G[1], G[2], 3.7, LG1 - 0.3, 0.1, 2.45, 2, VID2, 0x4a4a48);
  const locales = [[0.5, 2.7, 2], [3.2, 5.0, 2], [5.4, 8.4, 3], [8.9, 12.6, 4], [13.1, 15.0, 2], [15.6, 19.1, 3]];
  for (const l of locales) vidriera(G[2], G[3], l[0], l[1], 0.1, 2.45, l[2], VID2, 0x55534f);
  placa(G[2], G[3], 15.6, 19.1, 0.1, 0.7, 0.09, 'liso', 0x1f4f49);
  placa(G[2], G[3], 17.0, 17.9, 1.3, 2.0, 0.09, 'liso', 0x2f9a86);

  // sign strips
  placa(G[1], G[2], 0.3, 3.4, 2.5, 3.15, 0.1, 'liso', 0xb52a25);
  placa(G[1], G[2], 3.6, LG1, 2.5, 3.15, 0.1, 'liso', 0xd8d6cf);
  placa(G[2], G[3], 0, 4.6, 2.5, 3.15, 0.1, 'liso', 0xdedcd4);
  placa(G[2], G[3], 4.8, 13.6, 2.5, 3.15, 0.1, 'liso', 0xe9b52c);
  for (let i = 0; i < 11; i++){
    const s = 4.9 + i * 0.78;
    placa(G[2], G[3], s, s + 0.36, 2.5, 3.15, 0.13, 'liso', 0xc5302a, 0.3);
  }
  placa(G[2], G[3], 13.8, 19.2, 2.5, 3.15, 0.1, 'liso', 0xc9d0cc);
  aviso('frente', 8.0, 10.6, 2.58, 3.08, 2.82, 'EDIFICIO', {fondo: 0xdedcd4, tinta: 0x4a4a48});
  aviso('frente', 14.6, 17.4, 2.56, 3.1, 2.02, 'RESTAURANTE', {fondo: 0xc5302a, tinta: 0xf6d23c});

  // lower back
  const LB = largo(B[4], B[0]);
  for (let i = 0; i < 5; i++){
    const s = 1.2 + i * (LB - 1.6) / 5;
    vidriera(B[4], B[0], s, s + 2.4, 4.4, 5.8, 2, VID, MARCO);
  }
  placa(B[4], B[0], 2, 5, 0, 2.7, 0.05, 'metal', 0x77787a);

  // ---------- UPPER BODY ----------
  const lado = [[22.9, 3.0], [24.0, 3.0], [24.4, 4.2], [25.2, 6.0], [25.2, 18.0], [24.4, 19.8], [24.4, 24.4]];
  const U = [[7.4, 24.4], [2.6, 4.2], [7.1, 2.9], [22.6, 1.11]].concat(lado);
  const W = [[7.4, 24.4], [2.9, 4.55], [7.1, 3.25], [22.3, 1.5]].concat(lado);
  prisma(U, 6.1, 7.7, 'concreto', BLANCO);
  const LW1 = largo(W[1], W[2]), LW2 = largo(W[2], W[3]), LW3 = largo(W[3], W[4]);
  const pisos = [7.7, 10.8, 13.9];
  for (const y of pisos){
    const yt = y + 1.6;
    prisma(W, y, yt, 'concreto', BLANCO);
    prisma(U, yt, y + 3.1 > 16.9 ? 16.9 : y + 3.1, 'concreto', BLANCO, y > 13 ? CUB : BLANCO);
    vidriera(W[1], W[2], 0.1, LW1, y, yt, 3, VID, MARCO);
    vidriera(W[2], W[3], 0, LW2, y, yt, 7, VID, MARCO);
    vidriera(W[3], W[4], 0, LW3 - 0.15, y, yt, 1, VID, MARCO);
    // lighter pier-mullion in the middle of the ribbon
    placa(W[2], W[3], LW2 * 3 / 7 - 0.09, LW2 * 3 / 7 + 0.09, y, yt, 0.1, 'liso', 0xa9a59c);
    // back windows
    for (let i = 0; i < 5; i++){
      const a = 8.4 + i * 3.15;
      ventana('fondo', a, a + 2.4, y + 0.1, yt, 24.4, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }

  // ---------- SET-BACK TOP ----------
  const A = [[7.4, 24.4], [4.2, 4.95], [7.3, 3.85], [22.7, 2.05]].concat(lado);
  muros(A, 16.9, 18.4, 'concreto', BLANCO);
  tapa(A, 18.0, 'concreto', CUB);
  // dark slit under the crowning band
  placa(A[1], A[2], 0.1, largo(A[1], A[2]), 16.9, 17.35, 0.04, 'vidrio', OSC);
  placa(A[2], A[3], 0, largo(A[2], A[3]), 16.9, 17.35, 0.04, 'vidrio', OSC);
  placa(A[3], A[4], 0, largo(A[3], A[4]) - 0.1, 16.9, 17.35, 0.04, 'vidrio', OSC);
  // projecting crowning band
  for (let e = 1; e <= 2; e++){
    const p = A[e], q = A[e + 1], L = largo(p, q);
    placa(p, q, 0, L, 17.35, 18.4, 0.15, 'concreto', BLANCO);
    const ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L, ox = uz * 0.15, oz = -ux * 0.15;
    for (const y of [17.35, 18.4])
      cuad([p[0], y, p[1]], [q[0], y, q[1]], [q[0] + ox, y, q[1] + oz], [p[0] + ox, y, p[1] + oz], 'concreto', BLANCO);
  }
  // roof machine room
  caja(12, 17, 18.0, 19.4, 14, 19, 'concreto', BLANCO2);
  ventana('der', 15, 18, 18.4, 19.1, 17, {vidrio: VID, marco: MARCO, nx: 3});

  // ---------- RIGHT SIDE: half-level offset windows ----------
  const filas = [[6.35, 7.8], [8.95, 10.9], [12.05, 14.0], [15.15, 17.1]];
  const LC1 = largo(U[6], U[7]), LC2 = largo(U[8], U[9]);
  for (const f of filas){
    const y0 = f[0], y1 = f[1];
    ventana('der', 6.7, 12.0, y0, y1, 25.2, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('der', 12.7, 17.5, y0, y1, 25.2, {vidrio: VID, marco: MARCO, nx: 3});
    if (y0 > 8) vidriera(U[6], U[7], 0.08, LC1 - 0.08, y1 - 1.05, y1, 1, VID, MARCO);
    vidriera(U[8], U[9], 0.08, LC2 - 0.08, y1 - 1.05, y1, 1, VID, MARCO);
    ventana('der', 20.5, 23.7, y1 - 1.4, y1, 24.4, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // yellow notice at the corner terrace
  aviso('frente', 23.0, 23.95, 7.95, 8.75, 2.95, 'SE ARRIENDA', {fondo: 0xe8d83a, tinta: 0x2a2a2a});
}
