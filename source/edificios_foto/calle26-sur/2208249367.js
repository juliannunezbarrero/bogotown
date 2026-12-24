export const medidas = { ancho: 33.2, fondo: 78.9, alto: 13.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa5654a, BR2 = 0x8a4f3a, COP = 0x9a7a68, GL = 0x2b353c, MA = 0x2e2926;
  const ROJO = 0x9c252c, ROJO2 = 0x591519, GRIS = 0x8b8780;

  // Wall from P to Q (left to right seen from outside), with truly recessed windows.
  // bands: [yBottom, yTop, [[s0, s1, divisions], ...], depth]
  function muro(P, Q, y0, y1, bands, coping) {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = -uz, nz = ux;
    const pt = (s, y, d) => [P[0] + ux * s + nx * d, y, P[1] + uz * s + nz * d];
    const q = (a, b, c, e, d, m, col) => {
      if (b - a < 0.01 || e - c < 0.01) return;
      cuad(pt(a, c, d), pt(b, c, d), pt(b, e, d), pt(a, e, d), m, col);
    };
    let y = y0;
    for (const [yb, yt, wins, prof] of bands) {
      const D = prof || 0.35;
      q(0, L, y, yb, 0, 'ladrillo', BR);
      let s = 0;
      for (const [a, b, n] of wins) {
        q(s, a, yb, yt, 0, 'ladrillo', BR);
        q(a, b, yb, yt, D, 'vidrio', GL);
        cuad(pt(a, yb, 0), pt(b, yb, 0), pt(b, yb, D), pt(a, yb, D), 'concreto', COP);
        cuad(pt(a, yt, 0), pt(b, yt, 0), pt(b, yt, D), pt(a, yt, D), 'ladrillo', BR2);
        cuad(pt(a, yb, 0), pt(a, yb, D), pt(a, yt, D), pt(a, yt, 0), 'ladrillo', BR2);
        cuad(pt(b, yb, 0), pt(b, yb, D), pt(b, yt, D), pt(b, yt, 0), 'ladrillo', BR2);
        const f = D - 0.04, g = 0.07;
        q(a, b, yb, yb + g, f, 'metal', MA);
        q(a, b, yt - g, yt, f, 'metal', MA);
        q(a, a + g, yb, yt, f, 'metal', MA);
        q(b - g, b, yb, yt, f, 'metal', MA);
        for (let i = 1; i < n; i++) {
          const c = a + (b - a) * i / n;
          q(c - 0.035, c + 0.035, yb, yt, f, 'metal', MA);
        }
        s = b;
      }
      q(s, L, yb, yt, 0, 'ladrillo', BR);
      y = yt;
    }
    q(0, L, y, y1, 0, 'ladrillo', BR);
    if (coping !== false) {
      cuad(pt(0, y1, 0), pt(L, y1, 0), pt(L, y1, 0.3), pt(0, y1, 0.3), 'concreto', COP);
      q(0, L, y1 - 0.65, y1, 0.3, 'ladrillo', BR2);
    }
  }
  // Evenly spaced openings
  function serie(L, n, m, sep, div) {
    const r = [], w = (L - 2 * m - (n - 1) * sep) / n;
    for (let i = 0; i < n; i++) r.push([m + i * (w + sep), m + i * (w + sep) + w, div]);
    return r;
  }
  const losa = (a, b, c, d, y) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], 'concreto', GRIS);

  // ---------- Solid cores ----------
  caja(11.5, 26, 0, 8.6, 4, 32, 'ladrillo', BR2);
  caja(5.3, 16.2, 0, 11.2, 14.5, 33.2, 'ladrillo', BR2);
  caja(2.5, 32, 0, 8.0, 34, 71.5, 'ladrillo', BR2);

  // ---------- Front brick volume, two storeys, oblique ----------
  const A = [10.7, 6.0], B = [10.7, 2.4], C = [15.9, 0.0], D = [26.6, 1.5], E = [31.5, 13.5], F = [30.0, 32.5];
  const H1 = 9.0;
  muro(A, B, 0, H1, []);
  muro(B, C, 0, H1, []);
  muro(C, D, 0, H1, [
    [0.1, 1.8, [[4.7, 7.2, 2], [7.6, 10.1, 2]], 0.9],
    [1.8, 2.6, [[0.8, 3.9, 3], [4.7, 7.2, 2], [7.6, 10.1, 2]], 0.9],
    [4.6, 6.7, [[0.8, 3.9, 2], [4.3, 10.1, 4]], 0.5]
  ]);
  muro(D, E, 0, H1, [
    [1.0, 2.7, serie(12.96, 3, 1.0, 0.8, 2)],
    [4.6, 6.7, serie(12.96, 3, 1.0, 0.8, 3), 0.5]
  ]);
  muro(E, F, 0, H1, [
    [1.0, 2.7, serie(19.06, 4, 1.0, 0.9, 2)],
    [4.6, 6.7, serie(19.06, 4, 1.0, 0.9, 3)]
  ]);
  muro(F, [16.2, 33.2], 8.0, H1, []);
  losa(A, B, C, [16.2, 6.0], 8.6);
  losa(C, D, E, [16.2, 13.5], 8.6);
  losa([16.2, 13.5], E, F, [16.2, 33.2], 8.6);

  // ---------- Red louvred cube ----------
  const X0 = 5.3, X1 = 16.2, Z0 = 6.0, Z1 = 15.0, HC = 12.8;
  caja(X0 + 0.25, X1 - 0.25, 0, HC - 0.1, Z0 + 0.25, Z1 - 0.25, 'liso', ROJO2);
  for (let i = 0; i < 42; i++) {
    const y = 0.15 + i * 0.3;
    caja(X0, X1, y, y + 0.15, Z0, Z1, 'metal', ROJO);
  }
  caja(X0, X1, HC - 0.2, HC, Z0, Z1, 'metal', ROJO);
  // vertical edges and uprights
  for (const x of [X0, X1 - 0.12]) for (const z of [Z0, Z1 - 0.12])
    caja(x, x + 0.12, 0, HC, z, z + 0.12, 'metal', ROJO);
  for (let i = 1; i < 6; i++) {
    const x = X0 + i * 1.8;
    caja(x, x + 0.07, i < 3 ? 0 : 8.6, HC, Z0 + 0.01, Z0 + 0.26, 'metal', ROJO2);
  }
  // pale strips seen behind the louvres
  const bajos = [7.6, 8.3, 7.2, 8.0, 8.9, 9.2, 9.5];
  for (let i = 0; i < 7; i++) {
    const x = 6.1 + i * 1.05;
    pano('frente', x, x + 0.55, bajos[i], 11.0, Z0 + 0.2, 'liso', 0xc58d88);
  }
  for (let i = 0; i < 12; i++) {
    const x = 5.8 + i * 0.85;
    pano('frente', x, x + 0.55, 11.6, 12.4, Z0 + 0.2, 'liso', 0xc58d88);
  }
  ventana('frente', 13.7, 15.7, 9.4, 11.1, Z0 - 0.01, {vidrio: GL, marco: ROJO2, nx: 2});
  techo(X0, X1, Z0, Z1, HC + 0.01, 'metal', 0x7c2a2d);

  // ---------- Left wing: three storeys, top one set back behind a terrace ----------
  const HT = 8.2, HU = 11.6, XL = 1.6, ZT = 24.3;
  muro([XL, 33.2], [XL, ZT], 0, HU, [
    [1.2, 2.6, [[1.6, 4.4, 2], [5.2, 8.2, 2]]],
    [4.5, 6.5, [[1.4, 4.6, 2], [5.2, 8.2, 2]]],
    [9.0, 9.7, [[1.6, 6.4, 3]]]
  ]);
  muro([XL, ZT], [XL, 9.5], 0, HT, [
    [1.2, 2.6, serie(14.8, 3, 0.6, 0.8, 2)],
    [4.5, 6.5, serie(14.8, 3, 0.6, 0.8, 3), 0.5]
  ]);
  muro([XL, 9.5], [5.3, 6.1], 0, HT, [
    [1.2, 2.6, [[0.7, 4.4, 2]]],
    [4.5, 6.5, [[0.7, 4.4, 2]], 0.5]
  ]);
  losa([XL, ZT], [XL, 9.5], [5.3, 6.1], [5.3, ZT], 7.6);
  muro([XL, ZT], [3.1, ZT], 7.6, HU, []);
  muro([3.1, ZT], [3.1, 10.2], 7.6, HU, [[8.5, 10.4, serie(14.1, 3, 0.5, 0.6, 3)]]);
  muro([3.1, 10.2], [5.3, 8.2], 7.6, HU, [[8.5, 10.4, [[0.4, 2.6, 2]]]]);
  muro([16.2, 15.0], [16.2, 33.2], 8.6, HU, [[9.4, 10.7, serie(18.2, 4, 1.0, 1.0, 3)]]);
  muro([16.2, 33.2], [XL, 33.2], 8.0, HU, [[9.4, 10.6, serie(14.6, 3, 1.2, 1.4, 2)]]);
  losa([3.1, ZT], [3.1, 10.2], [5.3, 8.2], [5.3, ZT], 11.25);
  techo(5.3, 16.2, 14.9, 33.2, 11.25, 'concreto', GRIS);
  techo(XL, 5.3, ZT, 33.2, 11.25, 'concreto', GRIS);
  baranda('izq', 9.7, 24.2, HT, 1.75, {alto: 0.5, color: 0xa9a7a2, cada: 1.2});
  // oblique stretch of railing
  cuad([1.75, 8.64, 9.6], [5.3, 8.64, 6.35], [5.3, 8.7, 6.35], [1.75, 8.7, 9.6], 'metal', 0xa9a7a2);
  for (let i = 0; i < 4; i++) {
    const x = 1.75 + i * 1.12, z = 9.6 - (x - 1.75) * 3.25 / 3.55;
    caja(x, x + 0.05, HT - 0.1, 8.7, z, z + 0.05, 'metal', 0xa9a7a2);
  }
  // tall brick pier and downpipe where the wing meets the rear building
  caja(1.32, 2.3, 0, 12.1, 32.1, 33.2, 'ladrillo', BR2);
  caja(1.45, 1.62, 0, 11.5, 31.6, 31.78, 'metal', 0x6b3d30);

  // ---------- Long rear building, two storeys ----------
  const HR = 8.4;
  const G = [33.2, 32.6], I = [33.2, 72.8], J = [9.8, 72.4], K = [9.6, 77.8], M = [0.0, 78.9], N = [1.3, 33.2];
  muro(F, G, 0, HR, [[4.6, 6.5, [[0.6, 2.6, 2]]]]);
  muro(G, I, 0, HR, [
    [1.0, 2.7, serie(40.2, 8, 1.2, 1.4, 2)],
    [4.6, 6.5, serie(40.2, 8, 1.2, 1.4, 2)]
  ]);
  muro(I, J, 0, HR, [
    [1.0, 2.7, serie(23.4, 5, 1.2, 1.3, 2)],
    [4.6, 6.5, serie(23.4, 5, 1.2, 1.3, 2)]
  ]);
  muro(J, K, 0, HR, [[4.6, 6.5, [[1.2, 4.2, 2]]]]);
  muro(K, M, 0, HR, [
    [1.0, 2.7, [[1.2, 4.2, 2], [5.4, 8.4, 2]]],
    [4.6, 6.5, [[1.2, 4.2, 2], [5.4, 8.4, 2]]]
  ]);
  muro(M, N, 0, HR, [
    [1.2, 2.6, [[4, 8, 2], [13, 17, 2], [22, 26, 2], [35, 42, 4]]],
    [4.6, 6.4, [[4, 8, 2], [13, 17, 2], [22, 26, 2], [34.5, 43, 5]]]
  ]);
  losa(N, G, I, [0.19, 72.3], 7.95);
  losa([0.19, 72.3], J, K, M, 7.95);

  // ---------- Roof elements ----------
  caja(8, 12.5, 11.2, 13.0, 21, 26, 'ladrillo', BR2);
  techo(7.99, 12.51, 20.99, 26.01, 12.99, 'concreto', GRIS);
  caja(19, 21.5, 8.5, 9.8, 20, 22.5, 'metal', 0xa3a5a4);
  caja(23, 25, 8.5, 9.6, 20, 22, 'metal', 0xa3a5a4);
  for (let i = 0; i < 4; i++) {
    const z = 39 + i * 8;
    caja(11, 23, 7.9, 8.3, z, z + 2.4, 'concreto', GRIS);
    inclinado(11, 23, 8.3, z, 9.0, z + 1.2, 'vidrio', 0x5d6e76);
    inclinado(11, 23, 9.0, z + 1.2, 8.3, z + 2.4, 'vidrio', 0x5d6e76);
    for (const x of [11, 23])
      cuad([x, 8.3, z], [x, 8.3, z + 2.4], [x, 9.0, z + 1.25], [x, 9.0, z + 1.15], 'metal', GRIS);
  }
}
