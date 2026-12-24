export const medidas = { ancho: 37.4, fondo: 27.1, alto: 17.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9eaec, BL2 = 0xdcdee1, JUNTA = 0xb4b7bb, NEG = 0x24262b, MARCO = 0x2a2e35;
  const GRIS = 0x8b8d8f, V_IZQ = 0x3d434c, V_DER = 0x5e5147, V_CEN = 0x474d56, GRANITO = 0x26262a;
  const PISO = 2.8, S0 = 1.95, H = 1.25, TOP = 15.6;

  // ---------- helpers for oblique walls (points are [x, z]) ----------
  const lerp = (A, B, t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
  const largo = (A, B) => Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1]));
  const normal = (A, B) => { const l = largo(A, B); return [(B[1] - A[1]) / l, -(B[0] - A[0]) / l]; };
  const mueve = (P, n, d) => [P[0] + n[0] * d, P[1] + n[1] * d];
  const muro = (A, B, y0, y1, m, c) =>
    cuad([A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], m, c);
  const plano = (A, B, C, D, y, m, c) =>
    cuad([A[0], y, A[1]], [B[0], y, B[1]], [C[0], y, C[1]], [D[0], y, D[1]], m, c);
  const banda = (A, B, Ai, Bi, y0, y1, c) => {
    muro(A, B, y0, y1, 'liso', c);
    plano(A, B, Bi, Ai, y1, 'liso', c);
    plano(A, B, Bi, Ai, y0, 'liso', BL2);
  };
  const parteluz = (A, B, t, w, y0, y1, d) => {
    const L = largo(A, B), n = normal(A, B);
    const a = lerp(A, B, Math.max(0, t - w / 2 / L)), b = lerp(A, B, Math.min(1, t + w / 2 / L));
    const ao = mueve(a, n, d), bo = mueve(b, n, d);
    muro(ao, bo, y0, y1, 'metal', MARCO);
    muro(a, ao, y0, y1, 'metal', MARCO);
    muro(bo, b, y0, y1, 'metal', MARCO);
  };
  const riel = (A, B, y0, y1, d, c) => {
    const n = normal(A, B);
    const a = mueve(A, n, d), b = mueve(B, n, d);
    muro(a, b, y0, y1, 'metal', c);
    plano(a, b, B, A, y1, 'metal', c);
  };

  // horizontal white bands alternating with recessed ribbon windows
  const cintas = (ext, int, divs, vidrio) => {
    for (let s = 0; s < ext.length - 1; s++) {
      const A = ext[s], B = ext[s + 1], Ai = int[s], Bi = int[s + 1], n = normal(A, B);
      for (let i = 0; i <= 5; i++) {
        const y0 = i === 0 ? 0 : S0 + PISO * (i - 1) + H;
        const y1 = i === 5 ? TOP : S0 + PISO * i;
        banda(A, B, Ai, Bi, y0, y1, BL);
        const yj = i === 0 ? 1.45 : (y0 + y1) / 2;
        muro(mueve(A, n, 0.01), mueve(B, n, 0.01), yj, yj + 0.025, 'liso', JUNTA);
      }
      for (let i = 0; i < 5; i++) {
        const y0 = S0 + PISO * i, y1 = y0 + H;
        muro(Ai, Bi, y0, y1, 'vidrio', vidrio);
        riel(Ai, Bi, y0, y0 + 0.07, 0.05, MARCO);
        riel(Ai, Bi, y1 - 0.07, y1, 0.05, MARCO);
        parteluz(Ai, Bi, 0, 0.14, y0, y1, 0.05);
        parteluz(Ai, Bi, 1, 0.14, y0, y1, 0.05);
        for (const d of divs[s]) parteluz(Ai, Bi, d[0], d[1], y0, y1, 0.05);
      }
    }
  };

  // ---------- main volumes ----------
  caja(0.2, 16, 0, 15.4, 2.8, 20.95, 'liso', BL);            // left wing
  caja(16, 22.9, 0, 15.4, 5.75, 20.95, 'liso', BL);          // recessed centre
  caja(22.9, 36.9, 0, 15.4, 3.0, 6.5, 'liso', BL);           // right wing, front
  caja(22.9, 37.2, 0, 15.4, 6.5, 20.4, 'liso', BL);          // right wing
  caja(13.7, 26.3, 0, 15.4, 20.3, 27.0, 'liso', BL);         // rear volume
  caja(0.35, 15.7, 0, 15.3, 1.9, 2.8, 'liso', NEG);          // dark backing behind the glass
  caja(23.3, 36.8, 0, 15.3, 1.75, 3.0, 'liso', NEG);

  // ---------- left wing front ----------
  const P0 = [0.2, 1.5], W0 = [2.4, 1.129], P1 = [8.5, 0.1], P2 = [16, 0.1], P3 = [16, 2.8];
  const W0i = [2.4, 1.33], P1i = [8.5, 0.3], P2i = [15.8, 0.3], P3i = [15.8, 2.8];
  muro(P0, W0, 0, TOP, 'liso', BL);
  muro([0.2, 2.8], P0, 0, TOP, 'liso', BL);
  muro(W0, W0i, 0, TOP, 'liso', BL2);
  cintas([W0, P1, P2, P3], [W0i, P1i, P2i, P3i], [
    [[0.05, 0.06], [0.32, 0.18], [0.37, 0.06], [0.92, 0.08]],
    [[0.06, 0.07], [0.41, 0.06], [0.46, 0.2], [0.51, 0.06]],
    [[0.5, 0.07]]
  ], V_IZQ);

  // diamond grilles on the ground floor windows
  const reja = (A, B) => {
    const L = largo(A, B), n = normal(A, B), a = mueve(A, n, 0.07), b = mueve(B, n, 0.07);
    const y0 = S0 + 0.05, y1 = S0 + H - 0.05, h = 0.85, g = 0.022;
    for (let s = 0.1; s + h < L; s += 0.42) {
      const p = lerp(a, b, s / L), p2 = lerp(a, b, (s + g) / L);
      const q = lerp(a, b, (s + h) / L), q2 = lerp(a, b, (s + h + g) / L);
      cuad([p[0], y0, p[1]], [p2[0], y0, p2[1]], [q2[0], y1, q2[1]], [q[0], y1, q[1]], 'metal', 0xb9aa98);
      cuad([q[0], y0, q[1]], [q2[0], y0, q2[1]], [p2[0], y1, p2[1]], [p[0], y1, p[1]], 'metal', 0xb9aa98);
    }
  };
  reja(W0i, P1i);
  reja(P1i, P2i);

  // vents on the oblique part
  {
    const n = normal(P0, P1);
    for (let i = 1; i < 3; i++) {
      const a = mueve(lerp(P0, P1, 0.52), n, 0.02), b = mueve(lerp(P0, P1, 0.545), n, 0.02);
      muro(a, b, 1.2 + PISO * i + 0.15, 1.2 + PISO * i + 0.35, 'metal', 0x77797c);
    }
  }

  // ---------- right wing front ----------
  const R3 = [22.9, 3.0], R0 = [22.9, 0.1], R1 = [31.5, 0.1], R2 = [37.2, 1.3], R4 = [37.2, 6.5];
  const R3i = [23.1, 3.0], R0i = [23.1, 0.3], R1i = [31.5, 0.3], R2i = [37.0, 1.47], R4i = [37.0, 6.5];
  cintas([R3, R0, R1, R2, R4], [R3i, R0i, R1i, R2i, R4i], [
    [[0.13, 0.06]],
    [[0.42, 0.07], [0.64, 0.2], [0.69, 0.06]],
    [[0.05, 0.12], [0.42, 0.16], [0.47, 0.05], [0.8, 0.07]],
    [[0.3, 0.06], [0.55, 0.16], [0.8, 0.06]]
  ], V_DER);
  // downpipe on the courtyard wall
  caja(22.82, 22.9, 1.0, 14.6, 4.6, 4.68, 'metal', 0xd2d4d6);

  // ---------- recessed centre ----------
  caja(22.4, 22.9, 1.0, 14.6, 5.5, 5.76, 'liso', BL);
  for (let i = 1; i <= 4; i++) {
    const y0 = 1.75 + PISO * i, y1 = 3.4 + PISO * i;
    caja(16, 22.4, i === 1 ? 3.6 : y0 - 1.15, y0, 5.5, 5.76, 'liso', BL);
    ventana('frente', 16, 20.2, y0, y1, 5.75, { vidrio: V_CEN, marco: MARCO });
    caja(20.2, 20.6, y0, y1, 5.62, 5.76, 'metal', MARCO);
    ventana('frente', 20.6, 22.4, y0, y1, 5.75, { vidrio: V_DER, marco: MARCO, nx: 2 });
  }
  caja(20.6, 22.4, 12.95, 13.55, 5.5, 5.76, 'liso', BL);     // raised sill on the top floor
  caja(16, 22.9, 14.6, TOP, 4.3, 5.8, 'liso', BL);           // projecting top beam
  pano('frente', 16, 22.9, 15.1, 15.125, 4.29, 'liso', JUNTA);

  // entrance
  ventana('frente', 16.05, 22.85, 1.0, 3.6, 5.72, { vidrio: 0x2a2523, marco: 0x1c1b1c, nx: 5 });
  aviso('frente', 17.7, 21.3, 3.1, 3.5, 5.62, 'KONCORDE 113-10', { fondo: 0x1f1c1c, tinta: 0xd5d5d5 });
  for (let k = 0; k < 16; k++) {
    const x = 16.4 + k * 0.38;
    pano('frente', x, x + 0.3, 2.02, 2.07, 5.64, 'liso', 0xa9a6a2);
    pano('frente', x + 0.12, x + 0.42, 1.88, 1.93, 5.64, 'liso', 0xa9a6a2);
    pano('frente', x + 0.12, x + 0.17, 1.88, 2.07, 5.64, 'liso', 0xa9a6a2);
  }

  // canopy: wide dark-edged roof tapering down to a smaller soffit
  {
    const x0 = 16.25, x1 = 22.65, z0 = -1.3, z1 = 5.55, a0 = 17.3, a1 = 21.6, b0 = 0.5, yt = 4.55, yb = 3.8;
    caja(x0, x1, yt, yt + 0.16, z0, z1, 'metal', 0x30343b);
    cuad([x0, yt, z0], [x1, yt, z0], [a1, yb, b0], [a0, yb, b0], 'liso', 0xe6e5de);
    cuad([x0, yt, z1], [x0, yt, z0], [a0, yb, b0], [a0, yb, z1], 'liso', 0xdedcd4);
    cuad([x1, yt, z0], [x1, yt, z1], [a1, yb, z1], [a1, yb, b0], 'liso', 0xdedcd4);
    caja(a0, a1, yb - 0.1, yb, b0, z1, 'liso', 0xd3d2ca);
    caja(a0 + 0.5, a1 - 0.5, yb - 0.16, yb - 0.1, b0 + 0.5, z1 - 0.4, 'liso', 0xb9bab6);
  }

  // ---------- black granite base, raised lawn edge and entrance steps ----------
  caja(0.2, 16.1, 0, 0.9, -1.3, 2.8, 'liso', GRANITO);
  caja(22.8, 37.2, 0, 0.9, -1.3, 1.6, 'liso', GRANITO);
  techo(0.35, 15.9, -1.1, 1.7, 0.92, 'liso', 0x7c9a45);
  techo(23.0, 37.05, -1.1, 1.6, 0.92, 'liso', 0x7c9a45);
  pano('frente', 0.2, 16.1, 0.45, 0.47, -1.31, 'liso', 0x3c3c41);
  pano('frente', 22.8, 37.2, 0.45, 0.47, -1.31, 'liso', 0x3c3c41);
  for (let k = 0; k < 6; k++) {
    const y = (k + 1) / 6, z = -1.3 + k * 0.4;
    caja(16.1, 22.8, 0, y, z, k === 5 ? 5.75 : z + 0.45, 'liso', k % 2 ? 0x2b2b30 : 0x313136);
    pano('frente', 16.1, 22.8, y - 0.035, y, z - 0.01, 'liso', 0x6a6b70);
  }
  for (const x of [16.2, 22.7]) {
    cuad([x, 1.0, -1.2], [x, 1.85, 1.0], [x, 1.91, 1.0], [x, 1.06, -1.2], 'metal', 0xb9bbbd);
    cuad([x - 0.03, 1.06, -1.2], [x + 0.03, 1.06, -1.2], [x + 0.03, 1.91, 1.0], [x - 0.03, 1.91, 1.0], 'metal', 0xc6c8ca);
    caja(x - 0.025, x + 0.025, 0.1, 1.05, -1.2, -1.15, 'metal', 0xb9bbbd);
    caja(x - 0.025, x + 0.025, 0.5, 1.46, -0.1, -0.05, 'metal', 0xb9bbbd);
    caja(x - 0.025, x + 0.025, 0.9, 1.88, 0.95, 1.0, 'metal', 0xb9bbbd);
  }

  // ---------- roofs and parapets ----------
  techo(0.2, 16, 2.8, 20.95, 15.42, 'concreto', GRIS);
  techo(16, 22.9, 5.75, 20.95, 15.42, 'concreto', GRIS);
  techo(22.9, 37.2, 6.5, 20.4, 15.42, 'concreto', GRIS);
  techo(13.7, 26.3, 20.95, 27.0, 15.42, 'concreto', GRIS);
  plano([0.2, 1.5], P1, [8.5, 2.8], [0.2, 2.8], 15.42, 'concreto', GRIS);
  techo(8.5, 16, 0.1, 2.8, 15.42, 'concreto', GRIS);
  techo(22.9, 31.5, 0.1, 6.5, 15.5, 'concreto', GRIS);
  plano(R1, R2, [37.2, 6.5], [31.5, 6.5], 15.5, 'concreto', GRIS);
  caja(0.2, 0.4, 15.4, TOP, 1.6, 20.95, 'liso', BL);
  caja(0.2, 13.7, 15.4, TOP, 20.75, 20.95, 'liso', BL);
  caja(15.8, 16, 15.4, TOP, 2.8, 5.8, 'liso', BL);
  caja(13.7, 13.9, 15.4, TOP, 20.95, 27.0, 'liso', BL);
  caja(26.1, 26.3, 15.4, TOP, 20.4, 27.0, 'liso', BL);
  caja(13.7, 26.3, 15.4, TOP, 26.8, 27.0, 'liso', BL);
  caja(26.3, 37.2, 15.4, TOP, 20.2, 20.4, 'liso', BL);
  caja(37.0, 37.2, 15.4, TOP, 6.5, 20.4, 'liso', BL);

  // left wing terrace: glass balustrade, short spikes and glazed pergola
  {
    const T = [[0.35, 1.6], [8.5, 0.22], [15.88, 0.22], [15.88, 5.6]];
    for (let s = 0; s < 3; s++) {
      const A = T[s], B = T[s + 1], L = largo(A, B);
      muro(A, B, TOP - 0.05, 16.35, 'vidrio', 0xc3d0d6);
      const n = Math.round(L / 0.45);
      for (let k = 0; k <= n; k++) {
        const p = lerp(A, B, k / n);
        caja(p[0] - 0.015, p[0] + 0.015, TOP - 0.05, 15.78, p[1] - 0.015, p[1] + 0.015, 'metal', 0x4a4c50);
      }
    }
    for (const x of [1.2, 4.2, 7.2]) {
      caja(x - 0.05, x + 0.05, 15.4, 17.3, 1.9, 2.0, 'metal', 0x4b5058);
      caja(x - 0.05, x + 0.05, 15.4, 17.7, 5.0, 5.1, 'metal', 0x4b5058);
    }
    caja(1.0, 7.4, 17.2, 17.3, 1.88, 2.0, 'metal', 0x4b5058);
    caja(1.0, 7.4, 17.6, 17.7, 5.0, 5.12, 'metal', 0x4b5058);
    inclinado(1.0, 7.4, 17.31, 1.88, 17.71, 5.12, 'vidrio', 0xb9c2c4);
    for (let k = 0; k <= 8; k++) {
      const x = 1.0 + k * 0.79;
      inclinado(x, x + 0.07, 17.33, 1.88, 17.73, 5.12, 'metal', 0x4b5058);
    }
  }

  // ---------- glazed penthouse over the centre and the right wing ----------
  {
    const A = [[16, 4.5], [23.1, 4.5], [23.1, 0.3], [31.5, 0.3], [37.0, 1.47], [37.0, 12]];
    const y0 = TOP - 0.1, y1 = 17.5;
    for (let s = 0; s < A.length - 1; s++) {
      const a = A[s], b = A[s + 1], L = largo(a, b), n = Math.max(2, Math.round(L / 1.25));
      muro(a, b, y0, y1, 'vidrio', 0x66564a);
      riel(a, b, y0, y0 + 0.17, 0.06, MARCO);
      riel(a, b, 16.12, 16.18, 0.05, MARCO);
      riel(a, b, y1 - 0.1, y1 + 0.14, 0.12, 0x33363c);
      for (let k = 0; k <= n; k++) parteluz(a, b, k / n, k % 3 === 0 ? 0.13 : 0.07, y0, y1, 0.06);
    }
    pano('fondo', 16, 37.0, 15.4, 17.64, 12, 'liso', BL);
    pano('izq', 4.5, 12, 15.4, 17.64, 16, 'liso', BL);
    ventana('fondo', 24, 29, 15.75, 17.2, 12, { vidrio: V_DER, marco: MARCO, nx: 4 });
    ventana('fondo', 30.5, 35.5, 15.75, 17.2, 12, { vidrio: V_DER, marco: MARCO, nx: 4 });
    const RT = 0x55565a;
    techo(16, 23.1, 4.5, 12, 17.63, 'metal', RT);
    techo(23.1, 31.5, 0.3, 12, 17.63, 'metal', RT);
    plano([31.5, 0.3], [37.0, 1.47], [37.0, 12], [31.5, 12], 17.63, 'metal', RT);
  }
  // lift and stair head
  caja(16.8, 22, 15.4, 17.8, 13.5, 18, 'liso', BL2);
  techo(16.8, 22, 13.5, 18, 17.82, 'concreto', GRIS);
  ventana('izq', 14.8, 16.2, 16.3, 17.2, 16.8, { vidrio: V_CEN, marco: MARCO });

  // ---------- side and rear facades ----------
  for (let i = 0; i < 5; i++) {
    const y0 = S0 + PISO * i, y1 = y0 + H;
    const oD = { vidrio: V_DER, marco: MARCO, nx: 3 }, oI = { vidrio: V_IZQ, marco: MARCO, nx: 4 };
    ventana('der', 8.5, 12, y0, y1, 37.2, oD);
    ventana('der', 14.5, 18, y0, y1, 37.2, oD);
    ventana('fondo', 1.5, 6.3, y0, y1, 20.95, oI);
    ventana('fondo', 7.8, 12.6, y0, y1, 20.95, oI);
    ventana('fondo', 14.6, 18.2, y0, y1, 27.0, oD);
    ventana('fondo', 19.2, 20.8, y0, y1, 27.0, { vidrio: V_CEN, marco: MARCO, nx: 2 });
    ventana('fondo', 21.8, 25.4, y0, y1, 27.0, oD);
    ventana('fondo', 27.5, 31.3, y0, y1, 20.4, oD);
    ventana('fondo', 32.5, 36.3, y0, y1, 20.4, oD);
    const yj = y1 + 0.75;
    if (i < 4) {
      pano('der', 6.5, 20.4, yj, yj + 0.025, 37.21, 'liso', JUNTA);
      pano('izq', 1.6, 20.9, yj, yj + 0.025, 0.19, 'liso', JUNTA);
      pano('fondo', 13.7, 26.3, yj, yj + 0.025, 27.01, 'liso', JUNTA);
    }
  }
}
