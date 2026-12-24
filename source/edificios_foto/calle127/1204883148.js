export const medidas = { ancho: 24.8, fondo: 30, alto: 35.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d7d0, CONC = 0xa9a59c, CONC2 = 0xbdbab2, OSC = 0x2f2e2c;
  const LAD = 0x6e4239, RAYA = 0xc9c1b6, VERDE = 0x4c5c34, MARCO = 0x59615f;
  const Y0 = 7.4, FL = 3.0, NF = 8, YT = Y0 + FL * NF; // glass from 7.4 to 31.4

  // ---------- curved plan, resampled by arc length ----------
  const N = 28;
  const B = [[3.0, 5.7], [8, -0.8], [23.5, -2.3], [23.6, 16.5]];
  const bez = (t) => {
    const s = 1 - t, a = s * s * s, b = 3 * s * s * t, c = 3 * s * t * t, d = t * t * t;
    return [a * B[0][0] + b * B[1][0] + c * B[2][0] + d * B[3][0],
            a * B[0][1] + b * B[1][1] + c * B[2][1] + d * B[3][1]];
  };
  const M = 600, pts = [], len = [0];
  for (let k = 0; k <= M; k++) {
    pts.push(bez(k / M));
    if (k) len.push(len[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
  }
  const C = [], NO = [];
  let k0 = 0;
  for (let i = 0; i <= N; i++) {
    const L = len[M] * i / N;
    while (k0 < M && len[k0] < L - 1e-6) k0++;
    C.push(pts[k0]);
    const a = pts[Math.max(0, k0 - 1)], b = pts[Math.min(M, k0 + 1)];
    const dx = b[0] - a[0], dz = b[1] - a[1], h = Math.hypot(dx, dz);
    NO.push([dz / h, -dx / h]);
  }
  // point on the curve, offset outwards (offset tapers to the right to stay in the lot)
  const P = (i, off, y) => {
    const o = off * (1 - 0.4 * i / N);
    return [C[i][0] + NO[i][0] * o, y, C[i][1] + NO[i][1] * o];
  };
  const mix = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
  const paño = (i, u0, u1, y0, y1, off, mat, col) => {
    const a0 = P(i, off, y0), b0 = P(i + 1, off, y0), a1 = P(i, off, y1), b1 = P(i + 1, off, y1);
    cuad(mix(a0, b0, u0), mix(a0, b0, u1), mix(a1, b1, u1), mix(a1, b1, u0), mat, col);
  };
  const tira = (i0, i1, off, y0, y1, mat, col) => {
    for (let i = i0; i < i1; i++) paño(i, 0, 1, y0, y1, off, mat, col);
  };
  const anillo = (i0, i1, oa, ob, y, mat, col) => {
    for (let i = i0; i < i1; i++) cuad(P(i, oa, y), P(i + 1, oa, y), P(i + 1, ob, y), P(i, ob, y), mat, col);
  };
  const tapa = (i, oa, ob, y0, y1, mat, col) =>
    cuad(P(i, oa, y0), P(i, ob, y0), P(i, ob, y1), P(i, oa, y1), mat, col);

  // ---------- solid massing ----------
  caja(3, 21.5, 0, 31.5, 7.5, 24, 'concreto', CONC2);
  caja(7.2, 17.3, 0, 31.5, 3.2, 7.5, 'concreto', CONC2);
  caja(1, 3, 0, 31.5, 9.5, 24, 'liso', BLANCO);
  caja(21.5, 23.72, 0, 33.4, 16.5, 17.7, 'concreto', CONC);   // concrete fin closing the curve
  caja(21.5, 23.6, 0, 7.2, 17.7, 24, 'liso', BLANCO);
  caja(10, 23.6, 0, 33, 24, 30, 'concreto', CONC);            // rear service tower
  caja(1, 10, 0, 7.2, 24, 30, 'liso', BLANCO);                // low rear block

  // ---------- curved white podium (two storeys) ----------
  tira(0, N, 0.4, 0, 7.2, 'liso', BLANCO);
  anillo(0, N, -0.1, 0.4, 7.2, 'liso', CONC2);
  tapa(0, 0, 0.4, 0, 7.2, 'liso', BLANCO);
  tapa(N, 0, 0.4, 0, 7.2, 'liso', BLANCO);
  tira(0, N, 0.62, 4.4, 4.75, 'liso', 0xe4e2dc);
  anillo(0, N, 0.4, 0.62, 4.75, 'liso', 0xe4e2dc);
  anillo(0, N, 0.4, 0.62, 4.4, 'liso', CONC2);
  for (let i = 1; i < N; i++) {
    if (i % 2 === 1) {
      paño(i, 0.0, 1.0, 5.25, 6.65, 0.43, 'metal', 0x8b8d8a);
      paño(i, 0.07, 0.48, 5.33, 6.57, 0.47, 'vidrio', 0x38434a);
      paño(i, 0.52, 0.93, 5.33, 6.57, 0.47, 'vidrio', 0x38434a);
    }
    if (i % 3 === 1) {
      paño(i, 0.0, 1.0, 2.45, 3.7, 0.43, 'metal', 0x77797a);
      paño(i, 0.07, 0.93, 2.53, 3.62, 0.47, 'vidrio', 0x30393e);
    }
  }

  // ---------- curtain wall: two pane rows per storey ----------
  tira(0, N, 0, 7.2, YT, 'metal', MARCO);
  const tonos = [0x9fb0ad, 0x8fa19f, 0xb3c1be, 0x7f9290, 0xa7b7b3, 0x96a8a6, 0xbcc8c4];
  for (let r = 0; r < NF * 2; r++) {
    const ya = Y0 + r * FL / 2;
    for (let i = 0; i < N; i++) {
      let col = tonos[(i * 5 + r * 3 + ((i * r) % 4)) % tonos.length];
      if (i === 9 && r < 7 && r % 2 === 0) col = 0x2c3436;    // opened / dark panes
      if (i > 15 && i < 19 && r < 8 && (i + r) % 3 !== 0) col = 0x4b5a5c;
      paño(i, 0.035, 0.965, ya + 0.04, ya + FL / 2 - 0.04, 0.05, 'vidrio', col);
    }
  }

  // three staggered dark ledges
  const visera = (i0, i1, y) => {
    tira(i0, i1, 0.6, y - 0.2, y + 0.2, 'metal', OSC);
    anillo(i0, i1, 0, 0.6, y + 0.2, 'metal', 0x45433f);
    anillo(i0, i1, 0, 0.6, y - 0.2, 'metal', OSC);
    tapa(i0, 0, 0.6, y - 0.2, y + 0.2, 'metal', OSC);
    tapa(i1, 0, 0.6, y - 0.2, y + 0.2, 'metal', OSC);
  };
  visera(10, 27, Y0 + 6 * FL);
  visera(6, 23, Y0 + 5 * FL);
  visera(4, 19, Y0 + 4 * FL);

  // ---------- parapet: stepped at the left, then a sweeping curve ----------
  const curva = (i) => {
    const u = (i - 5) / (N - 5);
    return u < 0.72 ? 32.65 + 1.95 * Math.pow(Math.cos(u / 0.72 * Math.PI / 2), 1.3)
                    : 32.65 + 0.75 * (u - 0.72) / 0.28;
  };
  const alt = (i) => {
    if (i < 1) return [32.6, 32.6];
    if (i < 3) return [33.4, 33.4];
    if (i < 5) return [34.0, 34.0];
    return [curva(i), curva(i + 1)];
  };
  const PE = 0.14, PI = -0.35;
  for (let i = 0; i < N; i++) {
    const [ha, hb] = alt(i);
    cuad(P(i, PE, YT), P(i + 1, PE, YT), P(i + 1, PE, hb), P(i, PE, ha), 'concreto', CONC);
    cuad(P(i, PI, YT), P(i + 1, PI, YT), P(i + 1, PI, hb), P(i, PI, ha), 'concreto', CONC);
    cuad(P(i, PE, ha), P(i + 1, PE, hb), P(i + 1, PI, hb), P(i, PI, ha), 'concreto', 0x8f8b83);
  }
  anillo(0, N, 0, PE, YT, 'concreto', 0x8f8b83);
  [0, 1, 3, 5, N].forEach((i) => {
    const h = i === N ? curva(N) : alt(i)[0];
    tapa(i, PI, PE, YT, h, 'concreto', CONC);
  });
  [1, 3].forEach((i) => {                                     // square openings
    paño(i, 0.08, 0.92, 31.95, 33.05, PE + 0.02, 'concreto', 0x7f7c75);
    paño(i, 0.16, 0.84, 32.03, 32.97, PE + 0.04, 'vidrio', 0xc6d0ce);
  });

  // ---------- oblique concrete pier with the entrance ----------
  const A = [1, 9.5], D = [3, 5.7];
  const ol = Math.hypot(D[0] - A[0], D[1] - A[1]);
  const nx = (D[1] - A[1]) / ol, nz = -(D[0] - A[0]) / ol;
  const obl = (u0, u1, y0, y1, off, mat, col) => {
    const q = (u, y) => [A[0] + (D[0] - A[0]) * u + nx * off, y, A[1] + (D[1] - A[1]) * u + nz * off];
    cuad(q(u0, y0), q(u1, y0), q(u1, y1), q(u0, y1), mat, col);
  };
  obl(0, 1, 0, 10.6, 0, 'liso', BLANCO);
  obl(0, 1, 10.6, 32.2, 0, 'concreto', CONC2);
  obl(0, 1, 31.4, 32.2, -0.3, 'concreto', CONC2);
  // tall glazing above the canopy
  obl(0.14, 0.86, 5.4, 10.5, 0.03, 'metal', 0x7d8482);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
    const u = 0.155 + c * 0.175, y = 5.5 + r * 1.24;
    obl(u, u + 0.16, y, y + 1.17, 0.07, 'vidrio', (c + r) % 2 ? 0x8fa09f : 0xa6b4b1);
  }
  // doors
  obl(0.08, 0.92, 1.6, 4.5, 0.03, 'metal', 0x2b2b2b);
  for (let c = 0; c < 4; c++) obl(0.1 + c * 0.202, 0.29 + c * 0.202, 1.68, 4.4, 0.07, 'vidrio', 0x465253);

  // landing and steps
  caja(0.1, 3, 0, 1.6, 5.4, 10, 'ladrillo', LAD);
  techo(0.1, 3, 5.4, 10, 1.62, 'concreto', 0x9a938a);
  for (let s = 0; s < 8; s++)
    caja(0.35, 3, 0, 0.2 * (s + 1), 3.0 + s * 0.3, 3.3 + s * 0.3, 'concreto', s % 2 ? 0x857a72 : 0x918780);
  caja(0.1, 0.35, 0, 1.75, 3.0, 5.4, 'ladrillo', LAD);

  // canopy, its post, lettering and oval logo
  caja(0.2, 3.3, 4.6, 5.45, 4.6, 9.6, 'metal', 0x2b2d2f);
  caja(0.3, 0.5, 1.6, 4.6, 5.5, 5.7, 'metal', 0x2b2d2f);
  aviso('frente', 0.25, 3.25, 4.68, 5.38, 4.57, 'BOGOTA REGENCY', { fondo: 0x2b2d2f, tinta: 0xf2f2ee });
  aviso('izq', 4.9, 9.3, 4.68, 5.38, 0.17, 'BOGOTA REGENCY', { fondo: 0x2b2d2f, tinta: 0xf2f2ee });
  const ovalo = (rx, ry, z, col) => {
    const cx = 1.65, cy = 6.3, K = 20;
    const e = (k) => [cx + rx * Math.cos(k * 2 * Math.PI / K), cy + ry * Math.sin(k * 2 * Math.PI / K), z];
    for (let k = 0; k < K; k += 2) cuad([cx, cy, z], e(k), e(k + 1), e(k + 2), 'liso', col);
  };
  caja(1.5, 1.8, 5.4, 6.3, 4.74, 4.84, 'metal', 0x2b2d2f);
  ovalo(1.35, 0.88, 4.72, 0x39504a);
  ovalo(1.24, 0.78, 4.69, 0xd5dad4);
  ovalo(1.17, 0.72, 4.66, 0x39504a);
  aviso('frente', 1.2, 2.1, 5.9, 6.7, 4.63, 'R', { fondo: 0x39504a, tinta: 0xe8ebe5 });

  // ---------- stepped brick planters following the curve ----------
  const I0 = 3;
  const jardinera = (off, dentro, h) => {
    tira(I0, N, off, 0, h, 'ladrillo', LAD);
    tira(I0, N, off + 0.04, h - 0.17, h, 'concreto', RAYA);
    anillo(I0, N, off - 0.2, off + 0.04, h, 'concreto', RAYA);
    anillo(I0, N, dentro, off - 0.2, h - 0.04, 'liso', VERDE);
    tapa(I0, 0.4, off, 0, h, 'ladrillo', LAD);
    tapa(N, 0.4, off, 0, h, 'ladrillo', LAD);
  };
  jardinera(1.7, 1.1, 0.8);
  jardinera(1.1, 0.4, 1.55);

  // ---------- left side ----------
  for (let f = 0; f < NF; f++) {
    const y = Y0 + f * FL;
    ventana('izq', 10.4, 14.4, y + 0.1, y + FL - 0.1, 1, { vidrio: 0x6d7f80, marco: MARCO, nx: 3, ny: 2 });
    rejilla(15, 23.6, y, y + FL, 3, 1, (a, b, c, d) =>
      ventana('izq', a, b, c, d, 1, { vidrio: 0x5d6c70, marco: 0x8b8d8a, nx: 2 }), { margenX: 0.5, margenY: 0.8 });
  }
  [4, 5, 6].forEach((f) =>
    caja(0.6, 1.05, Y0 + f * FL - 0.18, Y0 + f * FL + 0.18, 10.2, 14.6, 'metal', OSC));
  [2.3, 5.2].forEach((y) => rejilla(10.6, 29.6, y, y + 1.4, 6, 1, (a, b, c, d) =>
    ventana('izq', a, b, c, d, 1, { vidrio: 0x3c474d, marco: 0x8b8d8a, nx: 2 }), { margenX: 0.6, margenY: 0 }));

  // ---------- right side ----------
  for (let f = 0; f < NF; f++) {
    const y = Y0 + f * FL;
    ventana('der', 17.9, 23.8, y + 0.1, y + FL - 0.1, 21.5, { vidrio: 0x71868a, marco: MARCO, nx: 4, ny: 2 });
    ventana('der', 26.2, 27.8, y + 0.9, y + 2.2, 23.6, { vidrio: 0x4d5a5f, marco: 0x77797a });
  }
  [2.3, 5.2].forEach((y) => rejilla(18, 29.6, y, y + 1.4, 4, 1, (a, b, c, d) =>
    ventana('der', a, b, c, d, 23.6, { vidrio: 0x3c474d, marco: 0x8b8d8a, nx: 2 }), { margenX: 0.6, margenY: 0 }));

  // ---------- back ----------
  for (let f = 0; f < NF; f++) {
    const y = Y0 + f * FL;
    rejilla(1.2, 9.8, y, y + FL, 3, 1, (a, b, c, d) =>
      ventana('fondo', a, b, c, d, 24, { vidrio: 0x5d6c70, marco: 0x8b8d8a, nx: 2 }), { margenX: 0.45, margenY: 0.75 });
    rejilla(10.4, 23.2, y, y + FL, 4, 1, (a, b, c, d) =>
      ventana('fondo', a, b, c, d, 30, { vidrio: 0x4d5a5f, marco: 0x77797a }), { margenX: 0.9, margenY: 0.85 });
  }
  rejilla(1.4, 23.2, 5.1, 6.6, 7, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 30, { vidrio: 0x3c474d, marco: 0x8b8d8a, nx: 2 }), { margenX: 0.6, margenY: 0 });
  pano('fondo', 3, 6, 0, 3, 30.0, 'metal', 0x5b5e5f);

  // ---------- roof ----------
  const yr = 31.6, RO = 0x77756f, c = [12, yr, 12];
  for (let i = 0; i < N; i += 2) cuad(c, P(i, -0.1, yr), P(i + 1, -0.1, yr), P(i + 2, -0.1, yr), 'concreto', RO);
  cuad(c, P(N, -0.1, yr), [23.5, yr, 17.6], [21.5, yr, 17.7], 'concreto', RO);
  cuad(c, [21.5, yr, 17.7], [21.5, yr, 24], [12, yr, 24], 'concreto', RO);
  cuad(c, [12, yr, 24], [1, yr, 24], [1, yr, 9.5], 'concreto', RO);
  cuad(c, [1, yr, 9.5], [2, yr, 7.6], [3, yr, 5.7], 'concreto', RO);
  caja(1, 1.3, 31.4, 32.2, 9.5, 24, 'concreto', CONC);
  caja(1.3, 10, 31.4, 32.2, 23.7, 24, 'concreto', CONC);
  caja(21.2, 21.5, 31.4, 32.4, 17.7, 24, 'concreto', CONC);
  caja(9, 16, 31.4, 33.6, 13, 19, 'concreto', CONC2);         // machine room
  techo(9, 16, 13, 19, 33.62, 'concreto', RO);
  techo(10, 23.6, 24, 30, 33.02, 'concreto', RO);
  techo(1, 10, 24, 30, 7.22, 'concreto', RO);
  // antennas on the service tower
  [[22.6, 24.8, 35.6], [21.8, 25.4, 35.2], [23.1, 26.2, 35.0]].forEach(([x, z, h]) => {
    caja(x - 0.05, x + 0.05, 32.9, h, z - 0.05, z + 0.05, 'metal', 0x9a9c9c);
    caja(x - 0.15, x + 0.15, h - 1.1, h - 0.2, z - 0.1, z + 0.1, 'metal', 0xd2d3d1);
  });
}
