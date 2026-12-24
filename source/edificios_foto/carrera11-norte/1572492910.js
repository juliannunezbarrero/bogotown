export const medidas = { ancho: 33.0, fondo: 18.0, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e4e8, W2 = 0xd6d7dc, JUNTA = 0xb4b6bc, MARCO = 0x3b322c, VID = 0x5b6970, VIDG = 0x6f6a60;
  const GRIS = 0x8f8e8b, ZOC = 0x55524f, LAD = 0x96604a;
  const HB = 3.9, HR = 12.4, HP = 13.0;
  const pisos = [[4.65, 6.3], [7.4, 9.05], [10.15, 11.8]];

  // Lot outline, front first (left to right), then right side, back and left side
  const contorno = (dz) => [
    [0.08, 0.7 + dz], [3.6, dz], [29.5, dz], [32.84, 0.7 + dz], [32.92, 7.4], [29.7, 7.4],
    [26.5, 9.7], [27.85, 10.6], [27.85, 17.92], [5.0, 17.8], [4.9, 10.4], [6.0, 9.6], [3.5, 8.0], [0.16, 7.4]
  ];
  const G = contorno(0.3), P = contorno(0);

  const muro = (A, B, y0, y1, mat, col, off = 0) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.hypot(dx, dz);
    const nx = dz / L * off, nz = -dx / L * off;
    cuad([A[0] + nx, y0, A[1] + nz], [B[0] + nx, y0, B[1] + nz],
         [B[0] + nx, y1, B[1] + nz], [A[0] + nx, y1, A[1] + nz], mat, col);
  };
  const tramo = (A, B, s0, s1) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const f = s => [A[0] + (B[0] - A[0]) * s / L, A[1] + (B[1] - A[1]) * s / L];
    return [f(s0), f(s1)];
  };
  const largo = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  // Window on any oblique wall; cortes = pane proportions
  const ventObl = (A, B, s0, s1, y0, y1, cortes, vid) => {
    let t = tramo(A, B, s0, s1);
    muro(t[0], t[1], y0, y1, 'metal', MARCO, 0.03);
    const g = 0.07, total = cortes.reduce((a, b) => a + b, 0);
    let s = s0;
    for (const c of cortes) {
      const e = s + (s1 - s0) * c / total;
      t = tramo(A, B, s + g / 2, e - g / 2);
      muro(t[0], t[1], y0 + g, y1 - g, 'vidrio', vid, 0.055);
      s = e;
    }
  };

  // ---------- Solid cores ----------
  caja(4.0, 29.0, 0, 12.3, 1.6, 7.2, 'liso', W2);
  caja(6.3, 26.2, 0, 12.3, 7.2, 17.5, 'liso', W2);

  // ---------- Ground floor walls ----------
  const E0 = 13.0, E1 = 16.6;
  for (let i = 0; i < G.length; i++) {
    const A = G[i], B = G[(i + 1) % G.length];
    if (i === 1) {
      pano('frente', 3.6, E0, 0, HB, 0.3, 'liso', W);
      pano('frente', E1, 29.5, 0, HB, 0.3, 'liso', W);
      pano('frente', E0, E1, 3.3, HB, 0.3, 'liso', W);
      continue;
    }
    muro(A, B, 0, HB, 'liso', i < 3 ? W : W2);
    muro(A, B, 0, 0.35, 'liso', ZOC, 0.03);
  }
  pano('frente', 3.6, E0, 0, 0.35, 0.27, 'liso', ZOC);
  pano('frente', E1, 29.5, 0, 0.35, 0.27, 'liso', ZOC);

  // ---------- Upper walls, parapet and roof ----------
  for (let i = 0; i < P.length; i++) {
    const A = P[i], B = P[(i + 1) % P.length];
    muro(A, B, HB, HP, 'liso', (i < 4 || i === 13) ? W : W2);
    muro(A, B, 12.3, 12.36, 'liso', JUNTA, 0.02);
    muro(A, B, HP - 0.1, HP, 'metal', 0xc4c6ca, 0.04);
  }
  // Soffit of the slightly projecting upper floors
  for (let i = 0; i < 3; i++) {
    cuad([P[i][0], HB, P[i][1]], [P[i + 1][0], HB, P[i + 1][1]],
         [G[i + 1][0], HB, G[i + 1][1]], [G[i][0], HB, G[i][1]], 'liso', W2);
  }
  const losa = (a, b, c, d) => cuad(
    [P[a][0], HR, P[a][1]], [P[b][0], HR, P[b][1]], [P[c][0], HR, P[c][1]], [P[d][0], HR, P[d][1]], 'concreto', GRIS);
  losa(0, 1, 12, 13);
  losa(1, 2, 5, 12);
  losa(2, 3, 4, 5);
  losa(12, 5, 6, 11);
  losa(11, 6, 7, 10);
  losa(10, 7, 8, 9);

  // ---------- Projecting central bay (floors 2 to 4) ----------
  const C0 = 10.5, C1 = 22.5, CZ = -0.85;
  caja(C0, C1, HB, HP, CZ, 0.3, 'liso', W);
  pano('frente', C0, C1, 12.3, 12.36, CZ - 0.02, 'liso', JUNTA);
  caja(C0 - 0.04, C1 + 0.04, HP - 0.1, HP + 0.02, CZ - 0.04, 0.05, 'metal', 0xc4c6ca);

  // ---------- Upper windows ----------
  const LI = largo(P[0], P[1]), LD = largo(P[2], P[3]);
  const LS = largo(P[13], P[0]);
  for (const [y0, y1] of pisos) {
    // angled corner windows, turning onto the sides
    ventObl(P[0], P[1], 0.02, LI - 0.55, y0, y1, [0.7, 2.3], VID);
    ventObl(P[2], P[3], 0.55, LD - 0.02, y0, y1, [2.3, 0.7], VID);
    ventObl(P[3], P[4], 0.02, 0.6, y0, y1, [1], VID);
    ventObl(P[13], P[0], LS - 0.6, LS - 0.02, y0, y1, [1], VID);
    // paired windows on the straight facade
    for (const [a, b] of [[4.6, 7.15], [7.25, 9.8], [23.2, 25.75], [25.85, 28.4]]) {
      ventana('frente', a, b, y0, y1, 0, { vidrio: VID, marco: MARCO, nx: 2 });
      caja(a - 0.05, b + 0.05, y0 - 0.08, y0, -0.1, 0.02, 'liso', W2);
    }
    // central bay with glazed returns
    ventana('frente', C0 + 0.05, 14.7, y0, y1, CZ, { vidrio: VID, marco: MARCO, nx: 3 });
    ventana('frente', 15.2, 17.8, y0, y1, CZ, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('frente', 18.3, C1 - 0.05, y0, y1, CZ, { vidrio: VID, marco: MARCO, nx: 3 });
    ventana('izq', CZ + 0.05, -0.08, y0, y1, C0, { vidrio: VID, marco: MARCO });
    ventana('der', CZ + 0.05, -0.08, y0, y1, C1, { vidrio: VID, marco: MARCO });
    // panel joints
    const yj = y0 - 0.55;
    muro(P[3], P[4], yj, yj + 0.03, 'liso', JUNTA, 0.015);
    muro(P[13], P[0], yj, yj + 0.03, 'liso', JUNTA, 0.015);
  }
  for (const s of [2.2, 4.4]) {
    let t = tramo(P[3], P[4], s, s + 0.03);
    muro(t[0], t[1], HB, 12.3, 'liso', JUNTA, 0.015);
    t = tramo(P[13], P[0], s, s + 0.03);
    muro(t[0], t[1], HB, 12.3, 'liso', JUNTA, 0.015);
  }

  // ---------- Ground floor windows ----------
  const V0 = 1.6, V1 = 3.4;
  const GI = largo(G[0], G[1]), GD = largo(G[2], G[3]);
  ventObl(G[0], G[1], 0.3, GI - 0.2, V0, V1, [0.45, 2.2, 0.45], VIDG);
  ventObl(G[2], G[3], 0.4, GD - 0.3, V0, V1, [0.45, 2, 0.45], VIDG);
  // white security grilles behind the frames
  for (const [A, B, s0, s1] of [[G[0], G[1], 0.85, GI - 0.75], [G[2], G[3], 0.95, GD - 0.85]]) {
    for (let k = 1; k < 9; k++) {
      const s = s0 + (s1 - s0) * k / 9, t = tramo(A, B, s, s + 0.025);
      muro(t[0], t[1], V0 + 0.07, V1 - 0.07, 'metal', 0xc9c5ba, 0.062);
    }
  }
  const bajas = [[4.8, 7.15, 2], [7.25, 9.6, 2], [10.4, 12.4, 2], [19.6, 21.9, 1], [21.98, 24.28, 1], [24.36, 26.66, 1], [26.74, 28.9, 1]];
  for (const [a, b, n] of bajas) {
    ventana('frente', a, b, V0, V1, 0.3, { vidrio: VIDG, marco: MARCO, nx: n, grosor: 0.09 });
    caja(a - 0.05, b + 0.05, V0 - 0.08, V0, 0.18, 0.32, 'metal', MARCO);
  }
  for (const [a, b] of [[4.8, 7.15], [7.25, 9.6]]) {
    for (let k = 1; k < 10; k++) {
      const x = a + (b - a) * k / 10;
      pano('frente', x - 0.013, x + 0.013, V0 + 0.09, V1 - 0.09, 0.26, 'metal', 0xc2b59c);
    }
  }
  // Panel joints under the windows
  pano('frente', 3.6, E0, 1.42, 1.44, 0.285, 'liso', JUNTA);
  pano('frente', E1, 29.5, 1.42, 1.44, 0.285, 'liso', JUNTA);

  // Basement ventilation louvres
  for (const x of [4.9, 27.2]) {
    pano('frente', x, x + 1.5, 0.45, 1.35, 0.27, 'liso', 0x6d6c6b);
    for (let k = 0; k < 8; k++) {
      caja(x, x + 1.5, 0.47 + k * 0.11, 0.53 + k * 0.11, 0.22, 0.3, 'metal', 0xe6e6e6);
    }
    caja(x + 0.72, x + 0.78, 0.45, 1.35, 0.21, 0.3, 'metal', 0xe6e6e6);
  }

  // ---------- Recessed entrance ----------
  caja(E0, E1, 0, 0.6, 0.3, 1.6, 'ladrillo', LAD);
  caja(E0, E1, 0, 0.4, -0.1, 0.3, 'ladrillo', LAD);
  caja(E0, E1, 0, 0.2, -0.5, -0.1, 'ladrillo', LAD);
  pano('frente', E0, E1, 0.6, 3.3, 1.55, 'liso', W2);
  pano('der', 0.3, 1.6, 0.6, 3.3, E0, 'liso', W2);
  pano('izq', 0.3, 1.6, 0.6, 3.3, E1, 'liso', W2);
  cuad([E0, 3.3, 0.3], [E1, 3.3, 0.3], [E1, 3.3, 1.6], [E0, 3.3, 1.6], 'liso', W2);
  ventana('frente', 13.2, 14.3, 0.6, 3.2, 1.55, { vidrio: VIDG, marco: 0x4a2f22, ny: 2 });
  ventana('frente', 14.35, 16.4, 0.6, 3.2, 1.55, { vidrio: VIDG, marco: 0x4a2f22, nx: 2, grosor: 0.12 });
  caja(15.28, 15.32, 1.4, 2.1, 1.42, 1.56, 'metal', 0xb09a60);

  // Entrance canopy with the building name
  caja(12.8, 19.2, 3.42, 3.86, -1.4, 0.3, 'liso', W);
  caja(12.8, 19.2, 3.38, 3.42, -1.36, 0.3, 'liso', 0xc3c4c8);
  aviso('frente', 15.4, 18.9, 3.46, 3.82, -1.42, 'MARIELENA 1', { fondo: W, tinta: 0x2a2a2c });

  // Stepped white planters beside the entrance
  caja(17.0, 20.4, 0, 1.35, -0.7, 0.3, 'liso', W);
  caja(20.4, 24.4, 0, 0.95, -0.9, 0.3, 'liso', W);
  caja(17.1, 20.3, 1.35, 1.52, -0.6, 0.2, 'liso', 0x4d6236);
  caja(20.5, 24.3, 0.95, 1.14, -0.8, 0.2, 'liso', 0x566b3b);

  // ---------- Rear facade and light wells ----------
  const filas = [[1.6, 3.2], ...pisos];
  for (const [y0, y1] of filas) {
    const A = P[8], B = P[9], L = largo(A, B);
    for (let k = 0; k < 6; k++) {
      const c = L * (k + 0.5) / 6;
      ventObl(A, B, c - 1.2, c + 1.2, y0, y1, [1, 1], VID);
    }
    // side walls of the rear block
    for (const [Q, R] of [[P[7], P[8]], [P[9], P[10]]]) {
      const l = largo(Q, R);
      ventObl(Q, R, l * 0.27 - 0.7, l * 0.27 + 0.7, y0 + 0.2, y1, [1, 1], VID);
      ventObl(Q, R, l * 0.73 - 0.7, l * 0.73 + 0.7, y0 + 0.2, y1, [1, 1], VID);
    }
    // small light-well windows
    for (const [Q, R] of [[P[5], P[6]], [P[11], P[12]]]) {
      const l = largo(Q, R);
      ventObl(Q, R, l / 2 - 0.6, l / 2 + 0.6, y0 + 0.5, y1, [1], VID);
    }
  }

  // ---------- Rooftop volumes ----------
  caja(20.8, 26.0, HR, 14.7, 8.8, 14.0, 'liso', W2);
  caja(20.65, 26.15, 14.7, 14.88, 8.65, 14.15, 'liso', 0xc7c9ce);
  ventana('frente', 21.6, 23.6, 13.3, 14.3, 8.8, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('der', 10.2, 12.4, 13.3, 14.3, 26.0, { vidrio: VID, marco: MARCO, nx: 2 });
  caja(9.0, 13.2, HR, 14.3, 9.8, 14.2, 'liso', W2);
  caja(8.9, 13.3, 14.3, 14.42, 9.7, 14.3, 'liso', 0xc7c9ce);
  pano('frente', 10.6, 11.5, HR, 14.1, 9.78, 'metal', 0x77797c);
  caja(15.4, 17.2, HR, 13.1, 11.0, 12.8, 'metal', 0x9a9c9e);
}
