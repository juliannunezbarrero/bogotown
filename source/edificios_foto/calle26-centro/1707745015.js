export const medidas = { ancho: 38.8, fondo: 45.4, alto: 27.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9503a, CREMA = 0xd0c4a5, CREMA2 = 0xb9ad8e, VID = 0x27323c, NEGRO = 0x1d1e20;
  const CON = 0xa68c78, CON2 = 0x8a7262, CUBO = 0xb08868, JUNTA = 0x7d5f4a, GRIS = 0x7b7168;
  const TEJA = 0x9a5a42, TEJA2 = 0x5d3b30, ALERO = 0xba6d57, VCUBO = 0x3a4a63;

  // ---------- helpers for oblique walls (outward normal = (dz,-dx)) ----------
  const linea = (x0, z0, x1, z1) => {
    const len = Math.hypot(x1 - x0, z1 - z0), dx = (x1 - x0) / len, dz = (z1 - z0) / len;
    return { len, P: (u, y, o) => [x0 + dx * u + dz * o, y, z0 + dz * u - dx * o] };
  };
  const q = (L, u0, u1, y0, y1, o, m, c) =>
    cuad(L.P(u0, y0, o), L.P(u1, y0, o), L.P(u1, y1, o), L.P(u0, y1, o), m, c);
  const bloque = (L, u0, u1, y0, y1, o0, o1, m, c) => {
    q(L, u0, u1, y0, y1, o1, m, c);
    cuad(L.P(u0, y1, o0), L.P(u1, y1, o0), L.P(u1, y1, o1), L.P(u0, y1, o1), m, c);
    cuad(L.P(u0, y0, o0), L.P(u1, y0, o0), L.P(u1, y0, o1), L.P(u0, y0, o1), m, c);
    cuad(L.P(u0, y0, o0), L.P(u0, y1, o0), L.P(u0, y1, o1), L.P(u0, y0, o1), m, c);
    cuad(L.P(u1, y0, o0), L.P(u1, y1, o0), L.P(u1, y1, o1), L.P(u1, y0, o1), m, c);
  };
  const tri = (a, b, c, m, col) =>
    cuad(a, b, [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2, (b[2] + c[2]) / 2], c, m, col);
  const vidriera = (L, u0, u1, y0, y1, o, nx, dintel) => {
    q(L, u0, u1, y0, y1, o, 'vidrio', VID);
    const g = 0.06, f = o + 0.03;
    q(L, u0, u1, y0, y0 + g, f, 'metal', NEGRO);
    q(L, u0, u1, y1 - g, y1, f, 'metal', NEGRO);
    q(L, u0, u0 + g, y0, y1, f, 'metal', NEGRO);
    q(L, u1 - g, u1, y0, y1, f, 'metal', NEGRO);
    for (let i = 1; i < nx; i++) {
      const u = u0 + (u1 - u0) * i / nx;
      q(L, u - 0.025, u + 0.025, y0, y1, f, 'metal', NEGRO);
    }
    if (dintel) {
      const y = y0 + (y1 - y0) * 0.78;
      q(L, u0, u1, y - 0.025, y + 0.025, f, 'metal', NEGRO);
    }
  };

  // ================= 1. BRICK BUILDING (three storeys) =================
  const niveles = [[0.8, 2.8, 0.95, 2.65], [4.4, 6.3, 4.5, 6.15], [7.9, 9.9, 8.05, 9.65]];
  const ladrillos = [[0, 0.8], [2.8, 4.4], [6.3, 7.9]];
  const R = -0.18;
  const fachada = (L, uEnd, wins) => {
    for (const [a, b] of ladrillos) bloque(L, 0, uEnd, a, b, R, 0, 'ladrillo', LAD);
    niveles.forEach(([a, b, w0, w1], n) => {
      q(L, 0, uEnd, a, w0, 0, 'concreto', CREMA);
      q(L, 0, uEnd, w1, b, 0, 'concreto', CREMA);
      let u = 0;
      for (const [u0, u1, nx] of wins) {
        bloque(L, u, u0, w0, w1, R, 0, 'concreto', CREMA);
        cuad(L.P(u0, w0, R), L.P(u1, w0, R), L.P(u1, w0, 0), L.P(u0, w0, 0), 'concreto', CREMA2);
        cuad(L.P(u0, w1, R), L.P(u1, w1, R), L.P(u1, w1, 0), L.P(u0, w1, 0), 'concreto', CREMA2);
        vidriera(L, u0, u1, w0, w1, R + 0.02, nx, true);
        if (n === 0) {
          for (let k = 0; k < 6; k++) {
            const y = w0 + 0.12 + k * 0.28;
            q(L, u0 - 0.06, u1 + 0.06, y, y + 0.035, 0.04, 'metal', NEGRO);
          }
          bloque(L, u0 - 0.08, u0 - 0.04, w0, w1, 0, 0.05, 'metal', NEGRO);
          bloque(L, u1 + 0.04, u1 + 0.08, w0, w1, 0, 0.05, 'metal', NEGRO);
        }
        u = u1;
      }
      bloque(L, u, uEnd, w0, w1, R, 0, 'concreto', CREMA);
      bloque(L, 0, uEnd, a - 0.05, a + 0.08, 0, 0.08, 'concreto', CREMA2);
      if (n < 2) bloque(L, 0, uEnd, b - 0.04, b + 0.07, 0, 0.07, 'concreto', CREMA2);
    });
  };

  const P0 = [19.2, 2.5], Q = [37.9, 6.7], E = [37.9, 10.5], F = [38.0, 21];
  const LF = linea(P0[0], P0[1], Q[0], Q[1]);
  const uS = LF.len - 3.5;
  const s3 = LF.P(uS, 0, 0), S = [s3[0], s3[2]];
  const LD = linea(E[0], E[1], F[0], F[1]);

  fachada(LF, 12.04, [[0.65, 1.47, 1], [2.06, 2.9, 1], [3.5, 4.32, 1], [5.56, 8.19, 4], [9.39, 10.19, 1], [10.78, 11.54, 1]]);
  q(LF, 15.3, uS, 0, 9.9, 0, 'ladrillo', LAD);
  fachada(LD, LD.len, [[0.8, 2.8, 3], [3.7, 4.4, 1], [4.9, 5.6, 1], [6.1, 6.8, 1], [7.6, 9.6, 3]]);

  // rounded corner
  const NARC = 8, camino = [P0];
  for (let i = 0; i <= NARC; i++) {
    const t = i / NARC, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t;
    camino.push([a * S[0] + b * Q[0] + c * E[0], a * S[1] + b * Q[1] + c * E[1]]);
  }
  camino.push(F);
  for (let i = 0; i < NARC; i++) {
    const A = camino[i + 1], B = camino[i + 2], L = linea(A[0], A[1], B[0], B[1]);
    const conVentana = i === 1 || i === 2 || i === 4 || i === 5;
    if (!conVentana) { q(L, 0, L.len, 0, 9.9, 0, 'ladrillo', LAD); continue; }
    let y = 0;
    for (const [, , w0, w1] of niveles) {
      bloque(L, 0, L.len, y, w0, R, 0, 'ladrillo', LAD);
      vidriera(L, 0, L.len, w0, w1, R + 0.02, 1, true);
      const iz = i === 1 || i === 4, ue = iz ? 0 : L.len;
      cuad(L.P(ue, w0, R), L.P(ue, w1, R), L.P(ue, w1, 0), L.P(ue, w0, 0), 'ladrillo', LAD);
      bloque(L, 0, L.len, w0 - 0.12, w0, 0, 0.08, 'concreto', CREMA2);
      if (w0 < 1) for (let k = 0; k < 6; k++)
        q(L, 0, L.len, w0 + 0.12 + k * 0.28, w0 + 0.155 + k * 0.28, 0.03, 'metal', NEGRO);
      y = w1;
    }
    bloque(L, 0, L.len, y, 9.9, R, 0, 'ladrillo', LAD);
  }

  // stone portal with three tall slots
  const pa = 12.04, pb = 15.3, ha = 12.85, hb = 14.5;
  bloque(LF, pa, ha, 0, 9.9, -0.1, 0.25, 'concreto', CREMA);
  bloque(LF, hb, pb, 0, 9.9, -0.1, 0.25, 'concreto', CREMA);
  bloque(LF, ha, hb, 8.75, 9.9, -0.1, 0.25, 'concreto', CREMA);
  bloque(LF, ha, hb, 2.3, 3.3, -0.1, 0.25, 'concreto', CREMA);
  bloque(LF, pa - 0.06, pb + 0.06, 9.8, 9.95, 0, 0.33, 'concreto', CREMA2);
  q(LF, ha, hb, 3.3, 8.75, -0.06, 'vidrio', VID);
  for (let k = 1; k < 3; k++) {
    const u = ha + (hb - ha) * k / 3;
    bloque(LF, u - 0.1, u + 0.1, 3.3, 8.75, -0.06, 0.2, 'concreto', CREMA);
  }
  for (let k = 1; k < 5; k++) q(LF, ha, hb, 3.3 + k * 1.09, 3.34 + k * 1.09, -0.03, 'metal', NEGRO);
  q(LF, ha, hb, 0, 2.3, -0.06, 'metal', 0x2a2523);
  for (let k = 0; k <= 8; k++) {
    const u = ha + 0.03 + (hb - ha - 0.1) * k / 8;
    q(LF, u, u + 0.04, 0, 2.3, -0.02, 'metal', 0x4a4440);
  }
  q(LF, ha, hb, 1.1, 1.18, -0.01, 'metal', 0x4a4440);
  // sign (axis-aligned plaque set into the slightly oblique portal)
  const sa = LF.P(12.3, 0, 0.27), sb = LF.P(15.05, 0, 0.2);
  caja(sa[0], sb[0], 8.95, 9.75, sa[2], sb[2], 'concreto', CREMA);
  aviso('frente', sa[0] + 0.05, sb[0] - 0.05, 9.4, 9.7, sa[2] - 0.02, 'UNIVERSIDAD DE BOGOTA', { fondo: CREMA, tinta: 0x3a342c });
  aviso('frente', sa[0] + 0.05, sb[0] - 0.05, 8.98, 9.4, sa[2] - 0.02, 'JORGE TADEO LOZANO', { fondo: CREMA, tinta: 0x3a342c });
  // wall lanterns
  for (const u of [11.8, 15.55]) {
    bloque(LF, u - 0.04, u + 0.04, 3.7, 3.85, 0, 0.3, 'metal', NEGRO);
    bloque(LF, u - 0.14, u + 0.14, 3.85, 4.35, 0.08, 0.36, 'metal', 0x2b2b2c);
    bloque(LF, u - 0.06, u + 0.06, 4.35, 4.55, 0.16, 0.28, 'metal', NEGRO);
  }

  // eaves following the curve
  const nPts = camino.length;
  const nor = (A, B) => { const l = Math.hypot(B[0] - A[0], B[1] - A[1]); return [(B[1] - A[1]) / l, -(B[0] - A[0]) / l]; };
  const desplaza = (i, o, y) => {
    const n1 = nor(camino[Math.max(0, i - 1)], camino[Math.max(1, i)]);
    const n2 = nor(camino[Math.min(nPts - 2, i)], camino[Math.min(nPts - 1, i + 1)]);
    const sx = n1[0] + n2[0], sz = n1[1] + n2[1], k = 2 * o / (sx * sx + sz * sz);
    return [camino[i][0] + sx * k, y, camino[i][1] + sz * k];
  };
  const AL = 0.6, YE = 10.65, YR = 12.6;
  const C = [33.75, YR, 10.07], R0 = [19.2, YR, 6.8], R1 = [33.75, YR, 21];
  for (let i = 0; i < nPts - 1; i++) {
    const j = i + 1;
    // cream cornice
    cuad(desplaza(i, 0, 9.9), desplaza(j, 0, 9.9), desplaza(j, 0, 10.25), desplaza(i, 0, 10.25), 'concreto', CREMA);
    cuad(desplaza(i, 0.12, 9.98), desplaza(j, 0.12, 9.98), desplaza(j, 0.12, 10.25), desplaza(i, 0.12, 10.25), 'concreto', CREMA2);
    cuad(desplaza(i, 0, 9.98), desplaza(j, 0, 9.98), desplaza(j, 0.12, 9.98), desplaza(i, 0.12, 9.98), 'concreto', CREMA2);
    // soffit and fascia
    cuad(desplaza(i, 0, 10.15), desplaza(j, 0, 10.15), desplaza(j, AL, 10.4), desplaza(i, AL, 10.4), 'liso', ALERO);
    cuad(desplaza(i, AL, 10.4), desplaza(j, AL, 10.4), desplaza(j, AL, YE), desplaza(i, AL, YE), 'liso', ALERO);
    // roof slope
    const a = desplaza(i, AL, YE), b = desplaza(j, AL, YE);
    if (i === 0) { tri(a, b, C, 'ladrillo', TEJA); tri(a, C, R0, 'ladrillo', TEJA); }
    else if (i === nPts - 2) { tri(a, b, R1, 'ladrillo', TEJA); tri(a, R1, C, 'ladrillo', TEJA); }
    else tri(a, b, C, 'ladrillo', TEJA);
    // round tile ends along the edge
    const LT = linea(a[0], a[2], b[0], b[2]), nt = Math.max(1, Math.round(LT.len / 0.4));
    for (let k = 0; k < nt; k++) {
      const u = LT.len * (k + 0.5) / nt;
      bloque(LT, u - 0.11, u + 0.11, YE - 0.05, YE + 0.12, -0.3, 0.04, 'liso', TEJA2);
    }
  }
  // tile ribs
  for (let u = 1.1; u < uS; u += 0.4) {
    const d = 0.06, up = 0.05;
    cuad(LF.P(u - d, YE + up, AL), LF.P(u + d, YE + up, AL), LF.P(u + d, YR + up, -4.2), LF.P(u - d, YR + up, -4.2), 'liso', 0x7d4735);
  }
  for (let z = 10.7; z < 20.9; z += 0.4)
    cuad([38.5, YE + 0.05, z], [38.5, YE + 0.05, z + 0.12], [33.75, YR + 0.05, z + 0.12], [33.75, YR + 0.05, z], 'liso', 0x7d4735);
  // inner slopes, gables and courtyard walls
  const I0 = [19.9, YE, 10.2], I1 = [28.4, YE, 11.2], I2 = [28.4, YE, 21];
  tri(R0, C, I1, 'ladrillo', TEJA); tri(R0, I1, I0, 'ladrillo', TEJA);
  tri(C, R1, I2, 'ladrillo', TEJA); tri(C, I2, I1, 'ladrillo', TEJA);
  const e0 = desplaza(0, AL, YE), eF = desplaza(nPts - 1, AL, YE);
  tri(e0, R0, I0, 'ladrillo', LAD);
  tri(eF, R1, I2, 'ladrillo', LAD);
  const muroLibre = (a, b, y0, y1, m, c) => cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  muroLibre([28.4, 11.2], [19.9, 10.2], 0, YE, 'ladrillo', LAD);
  muroLibre([28.4, 21], [28.4, 11.2], 0, YE, 'ladrillo', LAD);
  muroLibre([19.9, 10.2], P0, 0, YE, 'ladrillo', LAD);
  muroLibre(F, [28.4, 21], 0, YE, 'ladrillo', LAD);
  const LI = linea(28.4, 11.2, 19.9, 10.2);
  for (const [, , w0, w1] of niveles) {
    for (let k = 0; k < 4; k++) vidriera(LI, 0.8 + k * 1.95, 2.1 + k * 1.95, w0, w1, 0.03, 2, true);
    for (let k = 0; k < 4; k++) ventana('izq', 12.2 + k * 2.1, 13.6 + k * 2.1, w0, w1, 28.4, { vidrio: VID, marco: NEGRO, nx: 2 });
  }

  // ================= 2. BOARD-MARKED CONCRETE PODIUM (left) =================
  const HP = 10.2;
  const A = [1.7, 0.1], B = [12.7, 0.9], D = [19.2, 2.5];
  const L1 = linea(A[0], A[1], B[0], B[1]), L2 = linea(B[0], B[1], D[0], D[1]);
  const LZ = linea(0.1, 34.7, A[0], A[1]);
  // solid core
  caja(2.2, 9.7, 0, HP - 0.05, 1.8, 34.6, 'concreto', CON2);
  caja(9.7, 18.9, 0, HP - 0.05, 3.2, 10.1, 'concreto', CON2);
  const paredInc = (L, u0, u1, ya, yb, y1, o, m, c) =>
    cuad(L.P(u0, ya, o), L.P(u1, yb, o), L.P(u1, y1, o), L.P(u0, y1, o), m, c);
  const uG = 4, uP = L2.len - 1.3, G = -0.35;
  // concrete skin with sloping lower edge
  q(L1, 0, uG, 6.4, HP, 0, 'concreto', CON);
  paredInc(L1, uG, L1.len, 3.4, 4.3, HP, 0, 'concreto', CON);
  paredInc(L2, 0, uP, 4.3, 4.9, HP, 0, 'concreto', CON);
  bloque(L2, uP, L2.len, 0, HP, G, 0, 'concreto', CON);
  // soffits of the glazed recess
  cuad(L1.P(0, 6.4, 0), L1.P(uG, 6.4, 0), L1.P(uG, 6.4, G), L1.P(0, 6.4, G), 'concreto', CON2);
  cuad(L1.P(uG, 3.4, 0), L1.P(uG, 6.4, 0), L1.P(uG, 6.4, G), L1.P(uG, 3.4, G), 'concreto', CON2);
  cuad(L1.P(uG, 3.4, 0), L1.P(L1.len, 4.3, 0), L1.P(L1.len, 4.3, G), L1.P(uG, 3.4, G), 'concreto', CON2);
  cuad(L2.P(0, 4.3, 0), L2.P(uP, 4.9, 0), L2.P(uP, 4.9, G), L2.P(0, 4.3, G), 'concreto', CON2);
  // glass and mullions
  q(L1, 0, uG, 0, 6.4, G, 'vidrio', VID);
  cuad(L1.P(uG, 0, G), L1.P(L1.len, 0, G), L1.P(L1.len, 4.3, G), L1.P(uG, 3.4, G), 'vidrio', VID);
  cuad(L2.P(0, 0, G), L2.P(uP, 0, G), L2.P(uP, 4.9, G), L2.P(0, 4.3, G), 'vidrio', VID);
  for (let k = 0; k <= 4; k++) q(L1, k * 0.98, k * 0.98 + 0.06, 0, 6.4, G + 0.04, 'metal', NEGRO);
  for (let k = 1; k < 5; k++) q(L1, 0, uG, k * 1.28, k * 1.28 + 0.05, G + 0.04, 'metal', NEGRO);
  for (let u = uG + 1.4; u < L1.len; u += 1.4)
    q(L1, u, u + 0.06, 0, 3.4 + 0.9 * (u - uG) / (L1.len - uG), G + 0.04, 'metal', NEGRO);
  for (let u = 0.6; u < uP; u += 1.4) q(L2, u, u + 0.06, 0, 4.3 + 0.6 * u / uP, G + 0.04, 'metal', NEGRO);
  bloque(L1, 0, L1.len, 0, 0.2, G, 0, 'concreto', CON2);
  bloque(L2, 0, uP, 0, 0.2, G, 0, 'concreto', CON2);
  // board marks
  for (let u = 0.35; u < L1.len; u += 0.45)
    q(L1, u, u + 0.03, u < uG ? 6.4 : 3.45 + 0.9 * (u - uG) / (L1.len - uG), HP, 0.012, 'concreto', CON2);
  for (let u = 0.3; u < L2.len; u += 0.45)
    q(L2, u, u + 0.03, u < uP ? 4.35 + 0.6 * u / uP : 0, HP, 0.012, 'concreto', CON2);
  q(L1, 0, L1.len, 7.0, 7.03, 0.014, 'concreto', CON2);
  q(L2, 0, L2.len, 5.1, 5.13, 0.014, 'concreto', CON2);
  // left, back and courtyard sides
  q(LZ, 0, LZ.len, 0, HP, 0, 'concreto', CON);
  for (let k = 0; k < 6; k++) vidriera(LZ, 2 + k * 5.4, 5.2 + k * 5.4, 6.2, 8.6, 0.03, 3, false);
  for (let k = 0; k < 3; k++) vidriera(LZ, 5 + k * 9, 10 + k * 9, 0.4, 3.4, 0.03, 4, false);
  muroLibre([9.8, 34.7], [0.1, 34.7], 0, HP, 'concreto', CON);
  muroLibre([9.8, 10.2], [9.8, 34.7], 0, HP, 'concreto', CON);
  muroLibre([19.2, 10.2], [9.8, 10.2], 0, HP, 'concreto', CON);
  muroLibre(D, [19.2, 10.2], 0, HP, 'concreto', CON);
  for (let k = 0; k < 5; k++) {
    ventana('der', 12 + k * 3.8, 14.8 + k * 3.8, 0.4, 3.4, 9.8, { vidrio: VID, marco: NEGRO, nx: 3 });
    ventana('der', 12 + k * 3.8, 14.8 + k * 3.8, 5.6, 8.6, 9.8, { vidrio: VID, marco: NEGRO, nx: 3 });
  }
  // terrace
  const V = (p, y) => [p[0], y, p[1]];
  cuad(V(A, HP), V(B, HP), [9.8, HP, 10.2], [1.24, HP, 10.2], 'concreto', 0x8f8579);
  cuad(V(B, HP), V(D, HP), [19.2, HP, 10.2], [9.8, HP, 10.2], 'concreto', 0x8f8579);
  cuad([1.24, HP, 10.2], [9.8, HP, 10.2], [9.8, HP, 34.7], [0.1, HP, 34.7], 'concreto', 0x8f8579);
  // glass balustrade
  for (const L of [L1, L2, LZ]) {
    q(L, 0, L.len, HP, HP + 1.1, -0.06, 'vidrio', 0x6f8796);
    bloque(L, 0, L.len, HP + 1.1, HP + 1.15, -0.09, -0.03, 'metal', 0x54585c);
    bloque(L, 0, L.len, HP, HP + 0.08, -0.12, 0.02, 'metal', 0x3b3a39);
    const n = Math.round(L.len / 1.5);
    for (let k = 1; k < n; k++) q(L, L.len * k / n - 0.015, L.len * k / n + 0.015, HP, HP + 1.1, -0.045, 'metal', 0x54585c);
  }

  // ================= 3. CANTILEVERED UPPER VOLUME =================
  const X0 = 1.8, X1 = 11, Z0 = 1.6, Z1 = 33, Y0 = 13, H = 11, Y1 = Y0 + H;
  caja(3.2, 9.5, HP - 0.05, Y0, 6, 32, 'vidrio', 0x262c31);
  for (let z = 6.5; z < 32; z += 2.5) pano('der', z, z + 0.1, HP, Y0, 9.52, 'metal', NEGRO);
  caja(X0, X1, Y0, Y1, Z0, Z1, 'concreto', CUBO);
  cuad([X0, Y0 - 0.015, Z0], [X1, Y0 - 0.015, Z0], [X1, Y0 - 0.015, Z1], [X0, Y0 - 0.015, Z1], 'liso', 0x4a3529);
  // panel joints
  for (const v of [0.45, 0.72]) {
    const y = Y0 + v * H;
    pano('der', Z0, Z1, y, y + 0.05, X1 + 0.012, 'liso', JUNTA);
    pano('izq', Z0, Z1, y, y + 0.05, X0 - 0.012, 'liso', JUNTA);
    pano('frente', X0, X1, y, y + 0.05, Z0 - 0.012, 'liso', JUNTA);
    pano('fondo', X0, X1, y, y + 0.05, Z1 + 0.012, 'liso', JUNTA);
  }
  for (let k = 1; k < 12; k++) {
    const z = Z0 + (Z1 - Z0) * k / 12;
    pano('der', z, z + 0.04, Y0, Y1, X1 + 0.012, 'liso', JUNTA);
    pano('izq', z, z + 0.04, Y0, Y1, X0 - 0.012, 'liso', JUNTA);
  }
  for (let k = 1; k < 4; k++) {
    const x = X0 + (X1 - X0) * k / 4;
    pano('frente', x, x + 0.04, Y0, Y1, Z0 - 0.012, 'liso', JUNTA);
  }
  // windows [start, end, bottom, top, mullions x, mullions y, louvre side]
  const der = [
    [0.004, 0.115, 0.52, 0.99, 3, 3, 1], [0.19, 0.33, 0.49, 0.70, 4, 1, 0],
    [0.41, 0.58, 0.48, 0.99, 4, 3, 1], [0.10, 0.39, 0.02, 0.42, 8, 1, 1],
    [0.64, 0.82, 0.02, 0.56, 4, 2, -1], [0.83, 0.95, 0.70, 0.97, 3, 1, 0],
    [0.91, 0.995, 0.36, 0.62, 2, 1, 0]
  ];
  for (const [a, b, c, d, nx, ny, l] of der) {
    const za = Z0 + a * (Z1 - Z0), zb = Z0 + b * (Z1 - Z0), ya = Y0 + c * H, yb = Y0 + d * H;
    ventana('der', za, zb, ya, yb, X1, { vidrio: VCUBO, marco: NEGRO, nx, ny, grosor: 0.08 });
    if (l === 1) pano('der', zb, zb + 0.6, ya, yb, X1 + 0.03, 'metal', 0x2c2a2a);
    if (l === -1) pano('der', za - 0.6, za, ya, yb, X1 + 0.03, 'metal', 0x2c2a2a);
    ventana('izq', Z0 + Z1 - zb, Z0 + Z1 - za, ya, yb, X0, { vidrio: VCUBO, marco: NEGRO, nx, ny, grosor: 0.08 });
  }
  const fr = [
    [8.2, 10.97, 0.52, 0.99, 3, 3], [6.7, 8.4, 0.05, 0.47, 3, 1], [3.5, 6.1, 0.05, 0.74, 4, 2],
    [1.9, 3.0, 0.02, 0.32, 2, 1], [1.9, 2.9, 0.5, 0.76, 2, 1]
  ];
  for (const [a, b, c, d, nx, ny] of fr) {
    ventana('frente', a, b, Y0 + c * H, Y0 + d * H, Z0, { vidrio: VCUBO, marco: NEGRO, nx, ny, grosor: 0.08 });
    ventana('fondo', a, b, Y0 + c * H, Y0 + d * H, Z1, { vidrio: VCUBO, marco: NEGRO, nx, ny, grosor: 0.08 });
  }
  pano('frente', 7.75, 8.2, Y0 + 0.52 * H, Y0 + 0.99 * H, Z0 - 0.03, 'metal', 0x2c2a2a);
  pano('frente', 8.4, 8.65, Y0 + 0.05 * H, Y0 + 0.47 * H, Z0 - 0.03, 'metal', 0x2c2a2a);
  // roof: parapet, glass rail and grey concrete boxes
  techo(X0, X1, Z0, Z1, Y1 + 0.02, 'concreto', 0x81796f);
  baranda('frente', X0 + 0.1, X1 - 0.1, Y1, Z0 + 0.15, { alto: 1, vidrio: 0x74899a, color: 0x54585c });
  baranda('der', Z0 + 0.2, 8, Y1, X1 - 0.15, { alto: 1, vidrio: 0x74899a, color: 0x54585c });
  baranda('izq', Z0 + 0.2, 8, Y1, X0 + 0.15, { alto: 1, vidrio: 0x74899a, color: 0x54585c });
  for (const [z0, z1, y] of [[8, 19, 27], [20.6, 32, 26.4]]) {
    caja(3, 10.8, Y1, y, z0, z1, 'concreto', GRIS);
    for (let z = z0 + 0.6; z < z1; z += 0.8) pano('der', z, z + 0.04, Y1, y, 10.815, 'concreto', 0x5e564f);
    for (let x = 3.6; x < 10.8; x += 0.8) pano('frente', x, x + 0.04, Y1, y, z0 - 0.015, 'concreto', 0x5e564f);
  }

  // ================= 4. LOW CONCRETE WINGS (right side and back) =================
  const XR = 38.4, HR = 9.6;
  caja(28.4, XR, 0, HR, 21, 31.5, 'concreto', CON);
  caja(10.1, XR, 0, HR, 31.5, 45.1, 'concreto', CON);
  caja(9.7, 10.2, 0, HR, 31.5, 34.7, 'concreto', CON);
  techo(28.6, XR - 0.2, 21.2, 31.5, HR + 0.02, 'concreto', 0x7d8a5c);
  techo(10.3, XR - 0.2, 31.5, 44.9, HR + 0.02, 'concreto', 0x8f8579);
  for (let z = 21.5; z < 45; z += 0.6) pano('der', z, z + 0.03, 0, HR, XR + 0.012, 'concreto', CON2);
  pano('der', 21, 45.1, 4.8, 4.84, XR + 0.014, 'concreto', CON2);
  ventana('der', 28.5, 36, 6.2, 9.2, XR, { vidrio: VID, marco: NEGRO, nx: 5 });
  ventana('der', 40.3, 44.9, 0.3, 9.3, XR, { vidrio: VID, marco: NEGRO, nx: 4, ny: 4 });
  ventana('der', 30, 38.5, 0.3, 3.8, XR, { vidrio: VID, marco: NEGRO, nx: 6 });
  baranda('der', 21.3, 45, HR, XR - 0.12, { alto: 1, vidrio: 0x74899a, color: 0x54585c });
  baranda('fondo', 10.3, XR - 0.2, HR, 44.98, { alto: 1, vidrio: 0x74899a, color: 0x54585c });
  // back facade
  rejilla(11, 37.6, 0.4, 9.2, 6, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 45.1, { vidrio: VID, marco: NEGRO, nx: 3 });
  }, { margenX: 0.7, margenY: 0.6 });
  // courtyard glazing
  rejilla(11.2, 28, 0.4, 9.2, 5, 2, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 31.5, { vidrio: VID, marco: NEGRO, nx: 3 });
  }, { margenX: 0.4, margenY: 0.5 });
  rejilla(21.8, 31, 0.4, 9.2, 3, 2, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 28.4, { vidrio: VID, marco: NEGRO, nx: 3 });
  }, { margenX: 0.4, margenY: 0.5 });
}
