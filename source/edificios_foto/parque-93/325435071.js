export const medidas = { ancho: 35.2, fondo: 16.8, alto: 15.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8664b, BR2 = 0x9c5b42, CO = 0x9b958c, MA = 0x3a2920, OS = 0x2a2420;
  const VI = 0x7d93a8, VC = 0xa9b4b8, NE = 0x1c1d1f;
  const F = 0.4, W = 2.2, L = 1.7, R = 33.2, B1 = 13.6, B2 = 16.0;
  const PX0 = 7.6, PX1 = 28.0, TOP = 12.5;

  // box plus its underside (for everything that overhangs)
  const vol = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };

  // ---------- main massing (with the entrance niche on the left side) ----------
  const NX = L + 2.2, A0 = 8.7, A1 = 11.1;
  caja(NX, R, 0, TOP, W, B1, 'ladrillo', BR);
  caja(L, NX, 0, TOP, W, A0, 'ladrillo', BR);
  caja(L, NX, 0, TOP, A1, B1, 'ladrillo', BR);
  caja(L, NX, 0, 1.44, A0, A1, 'ladrillo', BR2);
  vol(L, NX, 4.0, TOP, A0, A1, 'ladrillo', BR);
  caja(14.8, R, 0, TOP, B1, B2, 'ladrillo', BR);

  // ---------- projecting street volume ----------
  const cols = [[7.6, 10.5], [13.4, 16.1], [19.3, 22.0], [25.2, 28.0]];
  const G = F + 0.5;
  vol(PX0, PX1, 4.15, 5.3, F, W, 'ladrillo', BR);
  vol(PX0 - 0.06, PX1 + 0.06, 4.0, 4.17, F - 0.06, W, 'concreto', CO);
  vol(PX0, PX1, 6.5, 7.9, F, W, 'ladrillo', BR);
  vol(PX0, PX1, 9.1, 10.3, F, W, 'ladrillo', BR);
  for (const y of [5.3, 7.9]) {
    caja(PX0 + 0.5, PX1 - 0.5, y, y + 1.2, G, W, 'ladrillo', BR2);
    for (let i = 0; i < 3; i++)
      caja(cols[i][1], cols[i + 1][0], y, y + 1.2, F, G, 'ladrillo', BR);
    cols.forEach((c, i) => {
      const a = i === 0 ? PX0 + 0.5 : c[0], b = i === 3 ? PX1 - 0.5 : c[1];
      const left = i !== 3;
      ventana('frente', a, b, y, y + 1.2, G, {vidrio: VI, marco: MA, grosor: 0.09});
      const m = left ? b - 0.55 : a + 0.55;
      caja(m - 0.04, m + 0.04, y, y + 1.2, G - 0.07, G, 'metal', MA);
      const e0 = i === 0 ? PX0 - 0.1 : c[0] - 0.08, e1 = i === 3 ? PX1 + 0.1 : c[1] + 0.08;
      vol(e0, e1, y + 1.2, y + 1.36, F - 0.1, F + 0.5, 'concreto', CO);
    });
    ventana('izq', G, W, y, y + 1.2, PX0 + 0.5, {vidrio: VI, marco: MA});
    ventana('der', G, W, y, y + 1.2, PX1 - 0.5, {vidrio: VI, marco: MA});
    vol(PX0 - 0.1, PX0 + 0.5, y + 1.2, y + 1.36, F + 0.5, W, 'concreto', CO);
    vol(PX1 - 0.5, PX1 + 0.1, y + 1.2, y + 1.36, F + 0.5, W, 'concreto', CO);
  }
  techo(PX0, PX1, F, W, 10.31, 'concreto', 0x8a7a6c);
  // downpipes
  for (const x of [12.9, 17.9]) caja(x - 0.04, x + 0.04, 4.17, 10.3, F - 0.08, F, 'metal', 0x82503f);
  caja(15.4, 15.48, 10.3, 13.4, W - 0.08, W, 'metal', 0x82503f);

  // fourth floor: long strip set back behind the sill of the projecting volume
  for (const [a, b] of [[8.0, 12.2], [12.6, 17.4], [17.8, 22.6], [23.0, 27.8]])
    ventana('frente', a, b, 10.4, 11.55, W, {vidrio: 0x5a6670, marco: MA, nx: 3});
  vol(7.6, 28.0, 11.55, 11.72, W - 0.22, W, 'concreto', CO);

  // ---------- triangular glazed bays ----------
  const mirador = (P, c, h, d, y0, y1, cortes) => {
    const tri = (y, k, col) => cuad(P(c - h - k, 0, y), P(c, d + k, y), P(c + h + k, 0, y), P(c, 0, y), 'concreto', col);
    const banda = (ya, yb, k, m, col) => {
      cuad(P(c - h - k, 0, ya), P(c, d + k, ya), P(c, d + k, yb), P(c - h - k, 0, yb), m, col);
      cuad(P(c, d + k, ya), P(c + h + k, 0, ya), P(c + h + k, 0, yb), P(c, d + k, yb), m, col);
    };
    banda(y0, y1, 0, 'vidrio', VC);
    banda(y0 - 0.25, y0, 0.08, 'concreto', CO);
    tri(y0 - 0.25, 0.08, CO); tri(y0, 0.08, CO);
    banda(y1, y1 + 0.2, 0.08, 'concreto', CO);
    tri(y1, 0.08, CO); tri(y1 + 0.2, 0.08, CO);
    banda(y0, y0 + 0.1, 0.03, 'metal', MA);
    banda(y1 - 0.1, y1, 0.03, 'metal', MA);
    for (const y of cortes) banda(y - 0.08, y + 0.08, 0.03, 'metal', MA);
    // vertical frames: jambs and the slim front edge
    const k = 0.03;
    const tira = (s, t0, t1) => cuad(
      P(c + s * (h + k) * (1 - t0), (d + k) * t0, y0), P(c + s * (h + k) * (1 - t1), (d + k) * t1, y0),
      P(c + s * (h + k) * (1 - t1), (d + k) * t1, y1), P(c + s * (h + k) * (1 - t0), (d + k) * t0, y1), 'metal', MA);
    for (const s of [-1, 1]) { tira(s, 0, 0.1); tira(s, 0.97, 1); }
  };
  const PF = (u, d, y) => [u, y, W - d];
  const PI = (u, d, y) => [L - d, y, u];
  mirador(PF, 5.7, 0.78, 0.6, 4.75, 11.6, [6.0, 7.3, 8.6, 9.9]);
  mirador(PF, 29.5, 0.78, 0.6, 4.75, 11.6, [7.3, 9.7]);
  mirador(PI, 9.9, 0.85, 0.65, 4.85, 11.6, [6.0, 7.2, 8.4, 9.7]);

  // ---------- garden floor, below the overhang ----------
  for (const [a, b] of [[8.0, 10.8], [13.0, 15.6], [17.4, 20.0], [21.8, 24.4]])
    ventana('frente', a, b, 2.2, 3.85, W, {vidrio: VC, marco: MA, nx: 3});
  caja(28.9, 30.1, 2.0, 4.1, W - 0.06, W, 'liso', 0x6b3d28);
  ventana('frente', 29.05, 29.95, 2.3, 3.95, W - 0.06, {vidrio: VI, marco: MA, nx: 2});
  pano('frente', 2.0, 2.65, 5.0, 5.3, W - 0.02, 'liso', 0x1d5a3c);

  // ---------- retaining wall, planted terrace and fence ----------
  caja(6.6, 34.5, 0, 2.05, -0.5, W, 'liso', 0x56633f);
  const muros = [[6.6, 16.6, -0.75, 1.3], [16.6, 25.8, -0.95, 2.0], [25.8, 34.5, -1.15, 2.0]];
  for (const [a, b, z, h] of muros) {
    caja(a, b, 0, 2.5, z, -0.4, 'ladrillo', BR2);
    caja(a, b, 0, 0.12, z - 0.06, z, 'concreto', 0x7f8069);
    baranda('frente', a + 0.05, b - 0.05, 2.5, z + 0.15, {alto: h, color: NE, cada: 0.2});
    for (let x = a + 0.08; x < b; x += 2.4)
      caja(x - 0.035, x + 0.035, 2.5, 2.5 + h, z + 0.11, z + 0.18, 'metal', NE);
    for (const t of [0.3, 0.72]) {
      const x = a + (b - a) * t;
      caja(x - 0.11, x + 0.11, 1.65, 1.8, z - 0.03, z, 'liso', OS);
    }
  }
  caja(34.25, 34.5, 0, 2.5, -0.4, W, 'ladrillo', BR2);
  caja(0.4, 6.6, 0, 2.5, 2.0, 2.4, 'ladrillo', BR2);
  baranda('frente', 0.45, 6.55, 2.5, 2.12, {alto: 1.3, color: NE, cada: 0.2});

  // ---------- left side: entrance arch and steps ----------
  const cz = (A0 + A1) / 2, rad = (A1 - A0) / 2, ya = 2.65, N = 14;
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
    const za = cz - rad * Math.cos(t0), zb = cz - rad * Math.cos(t1);
    const y0 = ya + rad * Math.sin(t0), y1 = ya + rad * Math.sin(t1);
    cuad([L, y0, za], [L, y1, zb], [L, 4.0, zb], [L, 4.0, za], 'ladrillo', BR);
    cuad([L, y0, za], [L, y1, zb], [L + 0.45, y1, zb], [L + 0.45, y0, za], 'ladrillo', BR2);
  }
  pano('izq', A0, A1, 1.44, 4.0, NX - 0.01, 'liso', 0x4a2f24);
  ventana('izq', cz - 0.85, cz + 0.85, 1.46, 3.6, NX - 0.02, {vidrio: 0x46525a, marco: MA, nx: 2});
  for (let i = 0; i < 8; i++)
    caja(0.45 + i * 0.156, L, i * 0.18, (i + 1) * 0.18, A0, A1 - 0.05, 'ladrillo', i % 2 ? 0x9a5f49 : 0xa66e57);
  caja(0.45, L, 0, 1.5, A1 - 0.05, A1 + 0.1, 'ladrillo', BR);
  caja(1.05, L, 1.5, 2.1, A1 - 0.05, A1 + 0.1, 'ladrillo', BR);
  // garden wall in front of the left side
  caja(0.4, 0.7, 0, 2.3, 2.4, A0, 'ladrillo', BR2);
  caja(0.7, L, 0, 1.9, 2.4, A0, 'liso', 0x56633f);
  ventana('izq', 3.2, 7.8, 2.1, 3.8, L, {vidrio: VI, marco: MA, nx: 4});

  // left balconies / window bands, stepping back towards the top
  const Z0 = 2.5, Z1 = 8.4, ZM = 4.9, X0 = 0.4;
  vol(X0, L, 4.15, 5.3, Z0, Z1, 'ladrillo', BR);
  vol(X0 - 0.03, L, 4.0, 4.17, Z0, Z1 + 0.05, 'concreto', CO);
  caja(X0 + 0.4, L, 5.3, 6.5, Z0 + 0.3, Z1 - 0.3, 'liso', MA);
  ventana('izq', Z0 + 0.3, Z1 - 0.3, 5.3, 6.5, X0 + 0.4, {vidrio: VC, marco: MA, nx: 6});
  ventana('frente', X0 + 0.4, L, 5.3, 6.5, Z0 + 0.3, {vidrio: VC, marco: MA});
  vol(X0 - 0.03, L, 6.5, 6.67, Z0, Z1 + 0.05, 'concreto', CO);
  caja(X0, L, 6.67, 7.9, Z0, Z1, 'ladrillo', BR);
  for (const y of [7.9, 10.4]) {
    caja(X0 + 0.4, L, y, y + 1.15, ZM + 0.3, Z1 - 0.3, 'liso', MA);
    ventana('izq', ZM + 0.3, Z1 - 0.3, y, y + 1.15, X0 + 0.4, {vidrio: VI, marco: MA, nx: 3});
    ventana('frente', X0 + 0.4, L, y, y + 1.15, ZM + 0.3, {vidrio: VI, marco: MA});
    ventana('izq', 2.9, 4.6, y, y + 1.15, L, {vidrio: VI, marco: MA, nx: 2});
    vol(X0 - 0.03, L, y + 1.15, y + 1.32, ZM, Z1 + 0.05, 'concreto', CO);
  }
  caja(X0, L, 9.22, 10.4, ZM, Z1, 'ladrillo', BR);
  caja(X0, L, 11.72, 12.6, ZM, Z1, 'ladrillo', BR);

  // ---------- right side: matching stepped balconies ----------
  const D0 = 3.6, D1 = 10.6, XR = 34.6, XS = 34.1;
  ventana('der', 4.2, 9.8, 2.2, 3.8, R, {vidrio: VI, marco: MA, nx: 4});
  vol(R, XR, 4.0, 5.3, D0, D1, 'ladrillo', BR);
  caja(R, XR - 0.35, 5.3, 6.5, D0 + 0.3, D1 - 0.3, 'liso', MA);
  ventana('der', D0 + 0.3, D1 - 0.3, 5.3, 6.5, XR - 0.35, {vidrio: VC, marco: MA, nx: 6});
  ventana('frente', R, XR - 0.35, 5.3, 6.5, D0 + 0.3, {vidrio: VC, marco: MA, nx: 2});
  vol(R, XR + 0.03, 6.5, 6.67, D0, D1, 'concreto', CO);
  caja(R, XR, 6.67, 7.5, D0, D1, 'ladrillo', BR);
  caja(R, XS, 7.5, 8.2, D0, D1, 'ladrillo', BR);
  caja(R, XS - 0.25, 8.2, 9.2, D0 + 0.25, D1 - 0.3, 'liso', MA);
  ventana('der', D0 + 0.25, D1 - 0.3, 8.2, 9.2, XS - 0.25, {vidrio: VI, marco: MA, nx: 5});
  ventana('frente', R, XS - 0.25, 8.2, 9.2, D0 + 0.25, {vidrio: VI, marco: MA});
  vol(R, XS + 0.03, 9.2, 9.35, D0, D1, 'concreto', CO);
  caja(R, XS, 9.35, 10.4, D0, D1, 'ladrillo', BR);
  baranda('der', D0 + 0.1, D1 - 0.1, 10.4, XS - 0.08, {alto: 0.7, color: MA, vidrio: VC});
  ventana('der', D0 + 0.4, D1 - 0.4, 10.4, 11.8, R, {vidrio: VI, marco: MA, nx: 5});
  for (const y of [2.6, 5.4, 8.0, 10.6])
    ventana('der', 12.6, 13.7, y, y + 1.1, R, {vidrio: VI, marco: MA});

  // ---------- back: regular small windows ----------
  const filas = [2.0, 5.3, 7.9, 10.5];
  for (const y of filas) {
    for (let i = 0; i < 5; i++) {
      const x = 2.9 + i * 2.4, w = i % 2 ? 1.3 : 0.8;
      ventana('fondo', x, x + w, y, y + 1.15, B1, {vidrio: VI, marco: MA});
    }
    for (let i = 0; i < 6; i++) {
      const x = 16.0 + i * 2.9, w = i % 2 ? 1.7 : 1.0;
      ventana('fondo', x, x + w, y, y + 1.15, B2, {vidrio: VI, marco: MA, nx: i % 2 ? 2 : 1});
    }
    ventana('izq', 14.3, 15.2, y, y + 1.15, 14.8, {vidrio: VI, marco: MA});
  }

  // ---------- penthouse: recessed glazing under a deep concrete fascia ----------
  const PH = 13.4, FA = 14.4;
  caja(L + 0.7, R - 0.7, TOP, PH, W + 0.8, B1 - 0.3, 'ladrillo', 0x6d4636);
  caja(15.2, R - 0.7, TOP, PH, B1 - 0.3, B2 - 0.3, 'ladrillo', BR2);
  vol(L, R, PH, FA, W + 0.1, B1, 'concreto', CO);
  vol(14.8, R, PH, FA, B1, B2, 'concreto', CO);
  // forward central section with its big windows
  caja(10.6, 19.2, TOP, PH, W + 0.15, W + 0.8, 'liso', MA);
  vol(10.4, 19.4, PH - 0.05, FA - 0.05, W - 0.35, W + 0.1, 'concreto', 0xa39d94);
  ventana('frente', 10.7, 12.3, TOP, PH - 0.05, W + 0.15, {vidrio: VI, marco: MA});
  ventana('frente', 12.5, 15.2, TOP, PH - 0.05, W + 0.15, {vidrio: VI, marco: MA, nx: 3});
  ventana('frente', 15.5, 19.1, TOP, PH - 0.05, W + 0.15, {vidrio: VC, marco: MA, nx: 3});
  ventana('frente', 3.0, 9.8, TOP + 0.05, PH, W + 0.8, {vidrio: 0x59646c, marco: MA, nx: 5});
  ventana('frente', 20.2, 31.8, TOP + 0.05, PH, W + 0.8, {vidrio: 0x59646c, marco: MA, nx: 8});
  ventana('izq', 3.6, 8.2, TOP + 0.05, PH, L + 0.7, {vidrio: VI, marco: MA, nx: 4});
  ventana('der', 3.8, 12.5, TOP + 0.05, PH, R - 0.7, {vidrio: VI, marco: MA, nx: 6});
  // brick wall rising to the top above the entrance
  caja(L - 0.03, L + 0.75, TOP, 14.3, 8.6, B1, 'ladrillo', BR);
  caja(L, 7.0, TOP, 14.3, B1 - 0.35, B1 + 0.02, 'ladrillo', BR);

  // ---------- roof ----------
  techo(L + 0.8, R - 0.3, W + 0.4, B1 - 0.4, FA + 0.01, 'concreto', 0x85807a);
  techo(15.1, R - 0.3, B1 - 0.4, B2 - 0.3, FA + 0.01, 'concreto', 0x85807a);
  caja(5.0, 8.2, FA, 15.2, 8.6, 11.6, 'ladrillo', BR);
  caja(22.5, 25.7, FA, 15.2, 9.5, 12.5, 'ladrillo', BR);
  caja(13.0, 13.9, FA, 15.0, 7.0, 7.9, 'ladrillo', BR2);
  caja(29.0, 29.9, FA, 15.0, 7.0, 7.9, 'ladrillo', BR2);
}
