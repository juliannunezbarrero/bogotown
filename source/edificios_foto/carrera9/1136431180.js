export const medidas = { ancho: 37.8, fondo: 19.9, alto: 27.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CLARO = 0xafa18f, TAN = 0xa88e73, OSC = 0x755849, CAFE = 0x7f614f;
  const BLANCO = 0xd9dbdc, NEGRO = 0x25272b, MARCOF = 0x3d4046, VID = 0x7f929e, VIDO = 0x46525b, BAR = 0x9fb2ba;
  const N = 7, FL = i => 4.9 + 2.9 * i;
  const YB = 4.0, YR = 25.2, YP = 25.9;

  // ---------- helpers for oblique geometry (outward normal = (dz,-dx)) ----------
  const muro = (p, q, y0, y1, mat, col) =>
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
  const plano = (a, b, c, d, y, mat, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], mat, col);
  const prisma = (pts, y0, y1, mat, col) => {
    for (let k = 0; k < 4; k++) muro(pts[k], pts[(k + 1) % 4], y0, y1, mat, col);
    plano(pts[0], pts[1], pts[2], pts[3], y0, mat, col);
    plano(pts[0], pts[1], pts[2], pts[3], y1, mat, col);
  };
  const largo = (p, q) => Math.sqrt((q[0] - p[0]) * (q[0] - p[0]) + (q[1] - p[1]) * (q[1] - p[1]));
  const punto = (p, q, s, o) => {
    const L = largo(p, q), dx = (q[0] - p[0]) / L, dz = (q[1] - p[1]) / L;
    return [p[0] + dx * s + dz * o, p[1] + dz * s - dx * o];
  };
  const bloque = (p, q, s0, s1, o0, o1, y0, y1, mat, col) =>
    prisma([punto(p, q, s0, o1), punto(p, q, s1, o1), punto(p, q, s1, o0), punto(p, q, s0, o0)], y0, y1, mat, col);
  const ventObl = (p, q, s0, s1, y0, y1, n, vid) => {
    muro(punto(p, q, s0, 0.03), punto(p, q, s1, 0.03), y0, y1, 'metal', NEGRO);
    const g = 0.08, w = (s1 - s0 - g) / n;
    for (let k = 0; k < n; k++)
      muro(punto(p, q, s0 + g + k * w, 0.06), punto(p, q, s0 + (k + 1) * w, 0.06), y0 + g, y1 - g, 'vidrio', vid);
  };
  const barObl = (p, q, y) => {
    muro(p, q, y, y + 0.97, 'vidrio', BAR);
    muro(p, q, y + 0.97, y + 1.04, 'metal', NEGRO);
  };

  // ---------- key plan points ----------
  const A = [10.6, 0], B = [10.6, 1.4], C = [8.77, 4.25], D = [7.48, 3.51];
  const E = [9.85, 0], F = [7.77, 3.0], S = [0.94, 14.88];
  const R0 = [35.6, 0], R1 = [35.6, 4.1], R2 = [36.8, 4.1], R3 = [37.6, 0.05];
  const K1 = [27.45, 19.25], K2 = [18.85, 14.5], K3 = [18.4, 15.1], K4 = [15.6, 13.5], K5 = [12.65, 13.1], K6 = [8.95, 19.7];

  // ---------- core ----------
  caja(11, 31, 0, 25.1, 1.8, 12.9, 'ladrillo', TAN);
  muro(R0, R1, YB, YP, 'ladrillo', CAFE);
  muro(R1, R2, YB, YP, 'ladrillo', TAN);
  const espalda = [R2, K1, K2, K3, K4, K5, K6, S];
  for (let k = 0; k < espalda.length - 1; k++) {
    const p = espalda[k], q = espalda[k + 1], L = largo(p, q);
    muro(p, q, k === 0 ? YB : 0, YP, 'ladrillo', TAN);
    if (L > 5) {
      const n = Math.floor(L / 3.3), paso = L / n;
      for (let i = 0; i < N; i++) for (let j = 0; j < n; j++) {
        const c = paso * (j + 0.5);
        ventObl(p, q, c - 0.85, c + 0.85, FL(i) + 0.6, FL(i) + 2.05, 2, VID);
      }
    }
  }
  muro(S, D, 0, YP, 'ladrillo', TAN);
  muro(D, C, YB, YP, 'ladrillo', CLARO);
  muro(C, B, YB, YP, 'ladrillo', CLARO);
  muro(B, A, YB, YP, 'ladrillo', CLARO);

  // ---------- roof ----------
  const TE = 0x8b8780;
  plano(E, R3, [37.0, 3.0], F, YR, 'concreto', TE);
  plano(F, [37.0, 3.0], R2, [7.14, 4.1], YR, 'concreto', TE);
  plano([7.14, 4.1], R2, [31.25, 13.1], [1.97, 13.1], YR, 'concreto', TE);
  plano([1.97, 13.1], K5, K6, S, YR, 'concreto', TE);
  plano([18.85, 13.1], [31.25, 13.1], K1, K2, YR, 'concreto', TE);
  plano([15.6, 13.1], [18.85, 13.1], K3, K4, YR, 'concreto', TE);
  caja(17, 22, 25.1, 27.8, 7, 11, 'ladrillo', TAN);
  caja(26, 28.2, 25.1, 26.8, 8, 10, 'concreto', 0x99948b);

  // ---------- main facade planes ----------
  pano('frente', 10.6, 11.6, YB, YP, 0, 'ladrillo', CLARO);
  pano('frente', 11.6, 14.6, YB, YP, 0, 'ladrillo', OSC);
  pano('frente', 14.6, 19.1, YB, 21.8, 0, 'ladrillo', CLARO);
  pano('frente', 23.9, 33.3, YB, 21.8, 0, 'ladrillo', TAN);
  pano('frente', 30.2, 33.3, 21.8, YP, 0, 'ladrillo', TAN);
  caja(33.3, 35.6, YB, 26.5, -0.05, 0.4, 'ladrillo', CAFE);
  caja(10.6, 33.3, 25.3, YP, 0.01, 0.3, 'ladrillo', TAN);
  caja(10.6, 33.3, YP, YP + 0.06, -0.04, 0.34, 'concreto', 0x8d8174);
  // vertical-brick courses
  pano('frente', 10.6, 11.6, 4.25, 4.65, -0.015, 'ladrillo', 0xa39481);
  pano('frente', 14.6, 19.1, 4.25, 4.65, -0.015, 'ladrillo', 0xa39481);
  pano('frente', 23.9, 33.3, 4.25, 4.65, -0.015, 'ladrillo', 0x9d8267);
  for (let i = 0; i < 6; i++) {
    pano('frente', 11.6, 14.6, FL(i) + 2.2, FL(i) + 2.45, -0.015, 'ladrillo', 0x826455);
    pano('frente', 14.6, 19.1, FL(i) + 2.32, FL(i) + 2.57, -0.015, 'ladrillo', 0xa39481);
  }

  // recessed balcony bay
  pano('frente', 19.1, 23.9, YB, 21.8, 1.5, 'ladrillo', OSC);
  pano('der', 0, 1.5, YB, 21.8, 19.1, 'ladrillo', CLARO);
  pano('izq', 0, 1.5, YB, 21.8, 23.9, 'ladrillo', TAN);
  caja(19.1, 23.9, YB, FL(0), 0, 1.5, 'ladrillo', CLARO);

  for (let i = 0; i < N; i++) {
    const y = FL(i);
    // dark brick column: wide three-part windows
    if (i < 6) {
      ventana('frente', 11.68, 12.13, y + 0.5, y + 2.18, 0, {vidrio: VID, marco: NEGRO});
      ventana('frente', 12.13, 14.07, y + 0.5, y + 2.18, 0, {vidrio: 0x9fb0b9, marco: NEGRO});
      ventana('frente', 14.07, 14.52, y + 0.5, y + 2.18, 0, {vidrio: VID, marco: NEGRO});
      // louvre + small window
      ventana('frente', 16.12, 17.28, y + 1.25, y + 1.87, 0, {vidrio: 0xa3b2b9, marco: NEGRO});
      caja(16.12, 17.28, y + 1.87, y + 2.28, -0.06, 0.05, 'metal', NEGRO);
      for (let k = 0; k < 4; k++)
        pano('frente', 16.18, 17.22, y + 1.92 + k * 0.09, y + 1.95 + k * 0.09, -0.075, 'metal', 0x4c4f54);
      // vent and pipes
      caja(16.65, 17.0, y - 0.15, y + 0.2, -0.03, 0.05, 'metal', 0x6b4632);
      caja(17.95, 18.02, y + 2.12, y + 2.19, -0.28, 0.05, 'metal', 0x5b4a3e);
      caja(18.4, 18.47, y + 2.12, y + 2.19, -0.28, 0.05, 'metal', 0x5b4a3e);
      // balcony bay
      ventana('frente', 19.35, 23.5, y + 0.03, y + 2.05, 1.5, {vidrio: VIDO, marco: NEGRO, nx: 4});
      if (i > 0) {
        caja(19.1, 23.9, y - 0.72, y, -0.16, 1.5, 'liso', BLANCO);
        caja(19.1, 23.9, y - 0.8, y - 0.72, -0.1, 1.5, 'liso', 0xb9bbbd);
      }
      baranda('frente', 19.12, 23.88, y, i > 0 ? -0.1 : 0.04, {alto: 1.0, color: NEGRO, vidrio: BAR});
    } else {
      ventana('frente', 11.75, 12.8, y + 1.45, y + 2.1, 0, {vidrio: VID, marco: NEGRO});
      ventana('frente', 13.4, 14.4, y + 1.45, y + 2.1, 0, {vidrio: VID, marco: NEGRO});
      caja(13.0, 13.25, y + 0.75, y + 1.0, -0.03, 0.05, 'metal', 0x4a3227);
    }
    // three window columns on tan brick
    const cols = [25.4, 28.7, 32.0];
    for (let c = 0; c < 3; c++) {
      if (i === 6 && c < 2) continue;
      ventana('frente', cols[c] - 0.85, cols[c] - 0.43, y + 0.6, y + 2.08, 0, {vidrio: VID, marco: NEGRO});
      ventana('frente', cols[c] - 0.43, cols[c] + 0.85, y + 0.6, y + 2.08, 0, {vidrio: 0xa6b4ba, marco: NEGRO});
    }
    // brown column
    ventana('frente', 33.85, 34.2, y + 0.6, y + 2.08, -0.05, {vidrio: VID, marco: NEGRO, grosor: 0.05});
    ventana('frente', 34.2, 35.0, y + 0.6, y + 2.08, -0.05, {vidrio: 0xa6b4ba, marco: NEGRO});

    // left chamfered corner balconies
    const m = i === 0 ? 'ladrillo' : 'liso', cl = i === 0 ? CLARO : BLANCO, y0 = i === 0 ? YB : y - 0.72;
    prisma([A, E, F, B], y0, y, m, cl);
    prisma([B, F, D, C], y0, y, m, cl);
    baranda('frente', 9.85, 10.58, y, 0.05, {alto: 1.0, color: NEGRO, vidrio: BAR});
    barObl(F, E, y);
    barObl(D, F, y);
    ventObl(C, B, 0.2, 3.15, y + 0.03, y + 2.1, 3, VIDO);

    // right corner balconies
    prisma([R0, R3, R2, R1], i === 0 ? YB : y - 0.65, y, m, i === 0 ? CAFE : BLANCO);
    baranda('frente', 35.62, 37.58, y, 0.08, {alto: 1.0, color: NEGRO, vidrio: BAR});
    barObl(R3, R2, y);
    ventana('der', 0.7, 3.7, y + 0.03, y + 2.1, 35.6, {vidrio: VIDO, marco: NEGRO, nx: 3});
  }
  // lids over the corner balconies
  prisma([A, E, F, B], 24.65, YP, 'ladrillo', TAN);
  prisma([B, F, D, C], 24.65, YP, 'ladrillo', TAN);
  prisma([R0, R3, R2, R1], 24.65, YP, 'ladrillo', CAFE);

  // ---------- dark frame of the top floor ----------
  caja(14.6, 30.2, 21.7, 22.3, -0.22, 1.5, 'liso', MARCOF);
  caja(14.6, 30.2, 24.7, 25.3, -0.22, 1.5, 'liso', MARCOF);
  caja(14.6, 16.2, 22.3, 24.7, -0.22, 1.5, 'liso', MARCOF);
  caja(29.7, 30.2, 22.3, 24.7, -0.22, 1.5, 'liso', MARCOF);
  caja(22.9, 23.4, 22.3, 24.7, -0.18, 1.5, 'ladrillo', TAN);
  pano('frente', 16.2, 29.7, 22.3, 24.7, 1.5, 'ladrillo', OSC);
  ventana('frente', 16.4, 22.7, 22.33, 24.5, 1.5, {vidrio: VIDO, marco: NEGRO, nx: 5});
  ventana('frente', 23.6, 29.5, 22.33, 24.5, 1.5, {vidrio: VIDO, marco: NEGRO, nx: 5});
  baranda('frente', 16.2, 22.9, 22.3, -0.12, {alto: 0.95, color: NEGRO, vidrio: BAR});
  baranda('frente', 23.4, 29.7, 22.3, -0.12, {alto: 0.95, color: NEGRO, vidrio: BAR});
  aviso('frente', 19.2, 21.7, 22.4, 23.2, -0.2, 'SE VENDE', {fondo: 0xd8d2cc, tinta: 0xb0392f});

  // ---------- left side facade (s runs from the corner D toward the back) ----------
  const LS = largo(S, D);
  const lado = (s0, s1, f) => f(LS - s1, LS - s0);
  lado(2.4, 4.9, (a, b) => bloque(S, D, a, b, -0.1, 0.15, 5.5, 26.2, 'ladrillo', CAFE));
  for (let i = 0; i < N; i++) {
    const y = FL(i);
    lado(0.6, 1.95, (a, b) => ventObl(S, D, a, b, y + 0.75, y + 2.1, 2, VID));
    const bal = [[5.1, 8.7], [9.4, 12.7]];
    for (let k = 0; k < 2; k++) lado(bal[k][0], bal[k][1], (a, b) => {
      ventObl(S, D, a, b, y + 0.03 + (i === 0 ? 0.75 : 0), y + 2.15, 4, VIDO);
      if (i > 0) {
        bloque(S, D, a, b, -0.05, 0.6, y - 0.65, y, 'liso', BLANCO);
        const p = punto(S, D, a, 0.56), q = punto(S, D, b, 0.56);
        barObl(p, q, y);
        barObl(punto(S, D, a, 0), p, y);
        barObl(q, punto(S, D, b, 0), y);
      }
    });
  }
  // low side podium with glass railing
  const P1 = [6.93, 2.6], P2 = [7.75, 3.05], P4 = [0.12, 14.45];
  prisma([P4, P1, P2, S], 0, 5.6, 'ladrillo', CLARO);
  barObl(P4, P1, 5.6);
  barObl(P1, P2, 5.6);

  // ---------- white edge band and soffit ----------
  caja(9.85, 37.5, YB, 4.2, -0.1, 0.1, 'liso', 0xe2e2df);
  bloque(F, E, 0, largo(F, E), -0.05, 0.05, YB, 4.2, 'liso', 0xe2e2df);
  bloque(R3, R2, 0, largo(R3, R2), -0.05, 0.05, YB, 4.2, 'liso', 0xe2e2df);
  const SOF = 0xcfcfca, ys = 3.98;
  plano(E, R3, [37.4, 1], [9.16, 1], ys, 'liso', SOF);
  plano([9.16, 1], [9.3, 1], [7.85, 3.2], F, ys, 'liso', SOF);
  plano([31.2, 1], [37.4, 1], R2, [31.2, 4.1], ys, 'liso', SOF);
  plano([31.2, 4.1], R2, [33.78, 9], [31.2, 9], ys, 'liso', SOF);

  // ---------- ground floor ----------
  const G1 = [7.85, 3.2], G2 = [9.3, 1.0], z = 1.0;
  muro(D, G1, 0, YB, 'ladrillo', CLARO);
  muro(G1, G2, 0, YB, 'ladrillo', CLARO);
  pano('frente', 9.3, 14.35, 0, YB, z, 'ladrillo', CLARO);
  pano('frente', 14.35, 31.2, 0, YB, z, 'ladrillo', OSC);
  pano('der', 1.0, 9.0, 0, YB, 31.2, 'ladrillo', OSC);
  pano('frente', 31.2, 33.78, 0, YB, 9.0, 'liso', 0x35373a);
  muro([33.78, 9], K1, 0, YB, 'ladrillo', TAN);
  // garage gate at the back of the porch
  for (let k = 0; k < 8; k++)
    pano('frente', 31.3, 33.7, 0.3 + k * 0.42, 0.36 + k * 0.42, 8.97, 'metal', 0x6a6d70);
  // corner pillar
  caja(35.2, 36.2, 0, YB, 0.5, 1.5, 'ladrillo', OSC);

  // shop windows with frosted, branch-patterned lower half
  ventObl(G1, G2, 0.2, 2.45, 0.6, 3.65, 1, VIDO);
  muro(punto(G1, G2, 0.28, 0.08), punto(G1, G2, 2.37, 0.08), 0.68, 2.3, 'liso', 0x98a3a7);
  const vitr = [[9.5, 11.1], [11.45, 14.3], [24.8, 28.5]];
  for (let v = 0; v < 3; v++) {
    const a = vitr[v][0], b = vitr[v][1];
    ventana('frente', a, b, 0.6, 3.65, z, {vidrio: VIDO, marco: NEGRO, grosor: 0.09});
    pano('frente', a + 0.09, b - 0.09, 0.69, 2.3, z - 0.05, 'liso', 0x98a3a7);
    const n = Math.round((b - a) / 0.42), w = (b - a - 0.3) / n, zz = z - 0.07;
    for (let k = 0; k < n; k++) {
      const x = a + 0.15 + w * (k + 0.5), h = 1.45 + 0.22 * ((k * 2) % 3), t = 0.03, d = (k % 2 ? 1 : -1) * w * 0.42;
      cuad([x - t, 0.69, zz], [x + t, 0.69, zz], [x + t + d * 0.3, h, zz], [x - t + d * 0.3, h, zz], 'liso', 0x3a4347);
      cuad([x - t + d * 0.3, h, zz], [x + t + d * 0.3, h, zz], [x + d + 0.01, h + 0.5, zz], [x + d - 0.01, h + 0.5, zz], 'liso', 0x3a4347);
      cuad([x - t, 1.15, zz], [x + t, 1.15, zz], [x - d + 0.01, 1.85, zz], [x - d - 0.01, 1.85, zz], 'liso', 0x3a4347);
    }
  }
  // glazed entrance, three panels
  const pu = [16.65, 19.05, 21.45, 23.9];
  for (let k = 0; k < 3; k++) {
    ventana('frente', pu[k], pu[k + 1], 0.05, 3.7, z, {vidrio: VIDO, marco: NEGRO, grosor: 0.08});
    pano('frente', pu[k] + 0.08, pu[k + 1] - 0.08, 1.72, 1.98, z - 0.05, 'liso', 0xb4bfc2);
  }
  caja(19.05, 21.45, 2.85, 2.93, z - 0.07, z + 0.02, 'metal', NEGRO);
  caja(20.22, 20.28, 0.05, 2.85, z - 0.07, z + 0.02, 'metal', NEGRO);
  caja(20.08, 20.12, 0.9, 1.6, z - 0.14, z, 'metal', 0x8d9194);
  caja(20.38, 20.42, 0.9, 1.6, z - 0.14, z, 'metal', 0x8d9194);
  caja(16.5, 24.1, 0, 0.05, 0.1, z, 'concreto', 0xc2ab8a);
  // narrow dark slot by the porch
  caja(29.7, 29.95, 0.5, 3.8, z - 0.04, z + 0.05, 'metal', NEGRO);
  // low brick planters attached to the front
  caja(10.2, 16.2, 0, 0.45, -1.0, z, 'ladrillo', CLARO);
  techo(10.35, 16.05, -0.85, 0.85, 0.47, 'liso', 0x4b5a35);
  caja(24.6, 31.0, 0, 0.45, -1.0, z, 'ladrillo', CLARO);
  techo(24.75, 30.85, -0.85, 0.85, 0.47, 'liso', 0x4b5a35);
}
