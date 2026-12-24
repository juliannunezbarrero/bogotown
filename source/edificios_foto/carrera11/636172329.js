export const medidas = { ancho: 20.1, fondo: 13.2, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8f5f45, LAD2 = 0x7d4f39, TEJA = 0xb5623f, TEJA2 = 0x92482f;
  const MAD = 0x3d211a, BLA = 0xe4e2dc, VID = 0x2b3238, TOLDO = 0x2f3033, NEG = 0x1f1d1c;

  // ---------- helpers ----------
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const up = (p) => [p[0], p[1] + 0.025, p[2]];
  function tri(a, b, c, mat, col) {
    const ab = mix(a, b, 0.5), bc = mix(b, c, 0.5), ca = mix(c, a, 0.5);
    const g = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3];
    cuad(a, ab, g, ca, mat, col);
    cuad(b, bc, g, ab, mat, col);
    cuad(c, ca, g, bc, mat, col);
  }
  const dist = (a, b) => Math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2);
  // tiled slope: a-b is the eave, d-c the ridge (c === d for a hip triangle)
  function tejado(a, b, c, d) {
    if (dist(c, d) < 0.01) tri(a, b, c, 'liso', TEJA);
    else cuad(a, b, c, d, 'liso', TEJA);
    const n = Math.max(3, Math.round(dist(mix(a, b, 0.5), mix(d, c, 0.5)) / 0.38));
    for (let j = 0; j < n; j++) {
      const t0 = j / n, t1 = (j + 0.2) / n;
      cuad(up(mix(a, d, t0)), up(mix(b, c, t0)), up(mix(b, c, t1)), up(mix(a, d, t1)), 'liso', TEJA2);
    }
    const m = Math.max(3, Math.round(dist(a, b) / 0.27));
    for (let i = 0; i < m; i++) {
      const s0 = i / m, s1 = (i + 0.24) / m;
      const e0 = mix(a, b, s0), e1 = mix(a, b, s1), r0 = mix(d, c, s0), r1 = mix(d, c, s1);
      cuad(up(e0), up(e1), up(mix(e1, r1, 0.97)), up(mix(e0, r0, 0.97)), 'liso', TEJA2);
    }
  }
  // sloping board on a front-facing gable (hangs below the line a-b)
  function tabla(xa, ya, xb, yb, w, z, col) {
    const f = z - 0.08;
    cuad([xa, ya, f], [xb, yb, f], [xb, yb - w, f], [xa, ya - w, f], 'liso', col);
    cuad([xa, ya - w, f], [xb, yb - w, f], [xb, yb - w, z], [xa, ya - w, z], 'liso', col);
    cuad([xa, ya, f], [xb, yb, f], [xb, yb, z], [xa, ya, z], 'liso', col);
  }
  // window with a white diamond lattice
  function celosia(cara, a0, a1, y0, y1, p, marco) {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: marco, grosor: 0.07, saliente: 0.06});
    const pt = (u, y) => cara === 'der' ? [p + 0.045, y, u] : [u, y, p - 0.045];
    const L = a0 + 0.07, R = a1 - 0.07, B = y0 + 0.07, T = y1 - 0.07, k = 1.5, g = 0.018;
    const w = R - L, h = T - B, paso = 0.34;
    for (let c = -k * w + paso / 2; c < h; c += paso) {
      const u0 = Math.max(0, -c / k), u1 = Math.min(w, (h - c) / k);
      if (u1 - u0 < 0.06) continue;
      const v0 = k * u0 + c, v1 = k * u1 + c;
      cuad(pt(L + u0 - g, B + v0), pt(L + u0 + g, B + v0), pt(L + u1 + g, B + v1), pt(L + u1 - g, B + v1), 'liso', BLA);
      cuad(pt(R - u0 - g, B + v0), pt(R - u0 + g, B + v0), pt(R - u1 + g, B + v1), pt(R - u1 - g, B + v1), 'liso', BLA);
    }
  }
  // half-timbered dormer
  function buhardilla(xc, hw, zf, yb, ye, yr, zEave, zRidge, nx) {
    const l = xc - hw, r = xc + hw;
    pano('frente', l, r, yb, ye, zf, 'liso', MAD);
    tri([l, ye, zf], [r, ye, zf], [xc, yr, zf], 'liso', BLA);
    for (const x of [l, r]) tri([x, yb, zf], [x, ye, zf], [x, ye, zEave], 'liso', BLA);
    ventana('frente', l + 0.16, r - 0.16, yb + 0.12, ye - 0.08, zf, {vidrio: VID, marco: MAD, grosor: 0.09, saliente: 0.07, nx: nx, ny: 3});
    caja(l, r, ye - 0.08, ye + 0.08, zf - 0.08, zf, 'liso', MAD);
    caja(xc - 0.06, xc + 0.06, ye + 0.08, yr - 0.15, zf - 0.06, zf, 'liso', MAD);
    const o = 0.14, s = (yr - ye) / hw, yo = ye - o * s, zo = zf - 0.16;
    tabla(l - o, yo, xc, yr, 0.2, zf - 0.04, MAD);
    tabla(xc, yr, r + o, yo, 0.2, zf - 0.04, MAD);
    tejado([l - o, yo + 0.03, zo], [l - o, yo + 0.03, zEave], [xc, yr + 0.03, zRidge], [xc, yr + 0.03, zo]);
    tejado([r + o, yo + 0.03, zo], [r + o, yo + 0.03, zEave], [xc, yr + 0.03, zRidge], [xc, yr + 0.03, zo]);
  }

  // ---------- 1. left section: low eave, steep roof, two dormers ----------
  caja(0, 6.2, 0, 3.25, 2.8, 7.2, 'ladrillo', LAD);
  caja(0, 6.2, 0, 7.7, 7.2, 12.8, 'ladrillo', LAD2);
  caja(0, 6.2, 7.7, 7.82, 7.14, 12.82, 'liso', TEJA2);
  tri([0, 3.2, 2.8], [0, 3.2, 7.2], [0, 6.6, 7.2], 'ladrillo', LAD);
  tejado([0, 3.3, 2.6], [6.0, 3.3, 2.6], [6.0, 6.6, 7.2], [0, 6.6, 7.2]);
  caja(0, 6.2, 3.12, 3.27, 2.58, 2.8, 'metal', 0x55565a);
  buhardilla(1.8, 0.85, 2.95, 3.5, 4.55, 5.55, 4.34, 5.74, 3);
  buhardilla(4.4, 0.85, 2.95, 3.5, 4.55, 5.55, 4.34, 5.74, 3);

  // sloping brick party parapet and its chimney block
  {
    const a = 5.9, b = 6.3, z0 = 2.62, z1 = 7.2, y0 = 3.75, y1 = 7.25;
    for (const x of [a, b]) cuad([x, 3.1, z0], [x, 3.1, z1], [x, y1, z1], [x, y0, z0], 'ladrillo', LAD2);
    cuad([a, y0, z0], [b, y0, z0], [b, y1, z1], [a, y1, z1], 'ladrillo', 0x6b4736);
    pano('frente', a, b, 3.1, y0, z0, 'ladrillo', LAD2);
    caja(5.75, 6.5, 5.2, 7.9, 5.7, 7.2, 'ladrillo', LAD2);
    caja(5.7, 6.55, 7.9, 8.0, 5.65, 7.25, 'concreto', 0x7a6a5e);
  }

  // blue water tank
  {
    const cx = 4.5, cz = 8.2, N = 12, yb = 7.95, yt = 9.05;
    caja(cx - 0.6, cx + 0.6, 7.8, 7.96, cz - 0.6, cz + 0.6, 'concreto', 0x77736c);
    for (let i = 0; i < N; i++) {
      const p = i / N * Math.PI * 2, q = (i + 1) / N * Math.PI * 2;
      const c0 = Math.cos(p), s0 = Math.sin(p), c1 = Math.cos(q), s1 = Math.sin(q);
      cuad([cx + 0.5 * c0, yb, cz + 0.5 * s0], [cx + 0.5 * c1, yb, cz + 0.5 * s1],
        [cx + 0.62 * c1, yt, cz + 0.62 * s1], [cx + 0.62 * c0, yt, cz + 0.62 * s0], 'liso', 0x40598c);
      tri([cx + 0.62 * c0, yt, cz + 0.62 * s0], [cx + 0.62 * c1, yt, cz + 0.62 * s1], [cx, yt + 0.1, cz], 'liso', 0x4d679b);
    }
  }

  // dark awning and slatted enclosure over the front terrace
  caja(0.95, 6.1, 0, 2.3, 0.72, 2.8, 'liso', NEG);
  for (let i = 0; i < 34; i++) {
    const x = 0.97 + i * 0.151;
    caja(x, x + 0.08, 0.08, 2.25, 0.66, 0.72, 'liso', 0x2b2725);
  }
  inclinado(0.85, 6.15, 2.6, 0.56, 3.14, 2.8, 'liso', TOLDO);
  caja(0.85, 6.15, 2.3, 2.6, 0.56, 0.72, 'liso', 0x9b9c9b);
  caja(0.85, 6.15, 2.46, 2.6, 0.53, 0.56, 'liso', TOLDO);
  for (const x of [0.86, 6.14])
    cuad([x, 2.3, 0.6], [x, 2.3, 2.8], [x, 3.12, 2.8], [x, 2.59, 0.6], 'liso', TOLDO);
  // stepped white pier at the left end
  for (let i = 0; i < 5; i++)
    caja(0.05 + i * 0.05, 0.8, 0, 3.05 - i * 0.22, 2.45 - i * 0.35, 2.8 - i * 0.35, 'liso', BLA);

  // ---------- 2. middle section: two storeys with wall dormer ----------
  caja(6.2, 9.4, 0, 5.2, 1.8, 12.55, 'ladrillo', LAD);
  tri([6.2, 5.2, 1.8], [6.2, 5.2, 12.55], [6.2, 7.7, 6.2], 'ladrillo', LAD2);
  tejado([6.2, 5.22, 1.6], [9.4, 5.22, 1.6], [11.44, 7.72, 6.2], [6.2, 7.72, 6.2]);
  tejado([6.2, 5.2, 12.6], [9.4, 5.2, 12.6], [11.44, 7.72, 6.2], [6.2, 7.72, 6.2]);
  caja(6.3, 9.4, 5.06, 5.2, 1.6, 1.8, 'metal', 0x5b4a42);
  buhardilla(7.75, 1.12, 1.72, 3.65, 5.25, 6.6, 1.95, 4.15, 4);
  caja(6.63, 8.87, 3.53, 3.65, 1.62, 1.8, 'liso', MAD);
  caja(6.63, 8.87, 3.65, 5.25, 1.72, 1.8, 'liso', MAD);
  ventana('frente', 6.95, 8.5, 1.0, 2.3, 1.8, {vidrio: VID, marco: MAD, nx: 4, ny: 3});
  caja(6.33, 6.43, 0, 5.1, 1.69, 1.8, 'liso', BLA);
  caja(9.18, 9.3, 0, 5.1, 1.68, 1.8, 'liso', BLA);

  // ---------- 3. main half-timbered gable with long right slope ----------
  const ZG = 1.5, ZB = 12.2;
  caja(9.4, 16, 0, 3.4, ZG, ZB, 'ladrillo', LAD);
  caja(9.4, 14.34, 3.4, 5.5, ZG, ZB, 'ladrillo', LAD);
  for (const z of [ZG, ZB]) {
    tri([14.34, 3.4, z], [16, 3.4, z], [14.34, 5.5, z], 'ladrillo', LAD);
    tri([9.4, 5.5, z], [14.34, 5.5, z], [12, 8.28, z], 'liso', BLA);
  }
  tejado([9.25, 5.36, 1.3], [9.25, 5.36, 12.25], [12, 8.33, 12.25], [12, 8.33, 1.3]);
  tejado([16.1, 3.43, 1.3], [16.1, 3.43, 12.25], [12, 8.33, 12.25], [12, 8.33, 1.3]);
  caja(11.9, 12.1, 8.24, 8.4, 1.3, 12.25, 'liso', TEJA2);
  tabla(9.25, 5.34, 12, 8.31, 0.24, 1.4, MAD);
  tabla(12, 8.31, 14.34, 5.51, 0.24, 1.4, MAD);
  tabla(14.34, 5.51, 16.1, 3.41, 0.24, 1.4, 0xcfcac0);
  // connect the barge boards to the wall
  cuad([9.4, 5.3, 1.32], [12, 8.1, 1.32], [12, 8.1, ZG], [9.4, 5.3, ZG], 'liso', MAD);
  cuad([12, 8.1, 1.32], [16, 3.32, 1.32], [16, 3.32, ZG], [12, 8.1, ZG], 'liso', MAD);
  // timbers
  const vg = (x, y0, y1) => caja(x - 0.08, x + 0.08, y0, y1, ZG - 0.09, ZG, 'liso', MAD);
  caja(9.4, 14.3, 5.42, 5.6, ZG - 0.1, ZG, 'liso', MAD);
  vg(11.75, 5.6, 7.85);
  vg(13.0, 5.6, 6.95);
  vg(9.5, 2.85, 5.42);
  vg(10.15, 2.95, 5.42);
  vg(11.95, 2.95, 5.42);
  vg(12.8, 0.9, 5.42);
  vg(14.3, 0.9, 5.42);
  caja(10.15, 11.95, 3.84, 3.96, ZG - 0.09, ZG, 'liso', MAD);
  caja(12.8, 14.3, 3.84, 3.96, ZG - 0.09, ZG, 'liso', MAD);
  caja(12.8, 14.3, 3.3, 3.42, ZG - 0.09, ZG, 'liso', MAD);
  caja(12.8, 14.3, 1.68, 1.8, ZG - 0.11, ZG, 'liso', BLA);
  // paired lattice windows
  celosia('frente', 10.3, 11.02, 3.98, 5.4, ZG, BLA);
  celosia('frente', 11.08, 11.8, 3.98, 5.4, ZG, BLA);
  celosia('frente', 12.92, 13.52, 3.98, 5.4, ZG, BLA);
  celosia('frente', 13.58, 14.18, 3.98, 5.4, ZG, BLA);
  celosia('frente', 12.92, 13.52, 1.82, 3.28, ZG, BLA);
  celosia('frente', 13.58, 14.18, 1.82, 3.28, ZG, BLA);
  // small window and white band under the low eave
  celosia('frente', 14.85, 15.55, 1.3, 2.15, ZG, BLA);
  caja(14.4, 16, 1.02, 1.18, ZG - 0.07, ZG, 'liso', BLA);
  caja(14.62, 14.71, 0, 4.7, ZG - 0.09, ZG, 'liso', BLA);

  // white arched entrance porch
  const ZP = 1.12;
  caja(9.6, 10.35, 0, 2.7, ZP, ZG, 'liso', BLA);
  caja(11.75, 12.6, 0, 2.7, ZP, ZG, 'liso', BLA);
  caja(10.35, 11.75, 2.35, 2.7, ZP, ZG, 'liso', BLA);
  caja(9.5, 12.7, 2.7, 2.84, ZP - 0.06, ZG, 'liso', 0xd6d3cb);
  tri([10.35, 1.85, ZP], [10.35, 2.35, ZP], [10.85, 2.35, ZP], 'liso', BLA);
  tri([11.75, 1.85, ZP], [11.75, 2.35, ZP], [11.25, 2.35, ZP], 'liso', BLA);
  cuad([10.35, 1.85, ZP], [10.85, 2.35, ZP], [10.85, 2.35, ZG], [10.35, 1.85, ZG], 'liso', 0xc9c6be);
  cuad([11.75, 1.85, ZP], [11.25, 2.35, ZP], [11.25, 2.35, ZG], [11.75, 1.85, ZG], 'liso', 0xc9c6be);
  caja(10.35, 11.75, 0, 2.35, ZG - 0.05, ZG, 'liso', 0x2e1b15);
  ventana('frente', 10.65, 11.45, 1.05, 2.1, ZG - 0.05, {vidrio: VID, marco: MAD, nx: 2, ny: 3});
  caja(10.35, 11.75, 0, 0.12, ZP, ZG, 'concreto', 0x9a948a);
  ventana('frente', 11.98, 12.36, 1.3, 2.0, ZP, {vidrio: VID, marco: MAD, grosor: 0.05, saliente: 0.04});

  // side door with pale canopy
  caja(16, 16.05, 0, 2.2, 3.3, 4.4, 'liso', 0x2a1d18);
  caja(16, 16.08, 2.2, 2.32, 3.2, 4.5, 'liso', BLA);
  celosia('der', 1.9, 2.8, 1.2, 2.1, 16, BLA);
  cuad([16, 2.8, 2.95], [16, 2.8, 4.75], [17.2, 2.45, 4.75], [17.2, 2.45, 2.95], 'liso', 0xd4d6d3);
  cuad([17.2, 2.45, 2.95], [17.2, 2.45, 4.75], [17.2, 2.35, 4.75], [17.2, 2.35, 2.95], 'liso', 0xb9bbb8);

  // brick chimney behind the gable
  caja(12.7, 13.5, 6.2, 9.1, 7.2, 7.9, 'ladrillo', LAD2);
  caja(12.62, 13.58, 9.1, 9.22, 7.12, 7.98, 'ladrillo', 0x6b4736);

  // ---------- 4. right wing: hipped roof ----------
  caja(14.5, 18.2, 0, 5.3, 5.6, 12.05, 'ladrillo', LAD);
  {
    const x0 = 14.4, x1 = 18.3, z0 = 5.4, z1 = 12.12, y = 5.3, P = [16.3, 8.6, 8.76];
    tejado([x0, y, z0], [x1, y, z0], P, P);
    tejado([x1, y, z0], [x1, y, z1], P, P);
    tejado([x1, y, z1], [x0, y, z1], P, P);
    tejado([x0, y, z1], [x0, y, z0], P, P);
    caja(15.0, x1, 5.18, 5.3, z0, 5.6, 'metal', 0xb9b4aa);
    caja(18.2, x1, 5.18, 5.3, 9.0, z1, 'metal', 0xb9b4aa);
  }
  caja(17.0, 17.1, 0, 5.2, 5.5, 5.6, 'liso', BLA);
  caja(17.4, 17.85, 3.3, 3.6, 5.52, 5.6, 'liso', BLA);

  // half-timbered bay at the right end
  const XB = 19.75, F = 5.9, K = 8.8;
  caja(18.2, 19.55, 0, 2.9, F, K, 'ladrillo', LAD);
  caja(18.2, XB, 2.9, 5.3, F, K, 'liso', BLA);
  tri([XB, 5.3, F], [XB, 5.3, K], [XB, 6.95, 7.35], 'liso', BLA);
  tejado([18.1, 5.3, 5.72], [19.9, 5.3, 5.72], [19.9, 7.02, 7.35], [17.3, 7.02, 7.35]);
  tejado([18.1, 5.3, 8.95], [19.9, 5.3, 8.95], [19.9, 7.02, 7.35], [17.3, 7.02, 7.35]);
  for (const z of [5.72, 8.95]) {
    cuad([19.88, 5.28, z], [19.88, 7.0, 7.35], [19.88, 6.78, 7.35], [19.88, 5.06, z], 'liso', MAD);
    cuad([19.88, 5.06, z], [19.88, 6.78, 7.35], [XB, 6.78, 7.35], [XB, 5.06, z], 'liso', MAD);
  }
  // front timbers of the bay
  for (const x of [18.22, 18.9, 19.61]) caja(x, x + 0.14, 2.9, 5.25, F - 0.07, F, 'liso', MAD);
  caja(18.2, XB, 2.86, 3.02, F - 0.09, F, 'liso', MAD);
  caja(18.2, XB, 5.12, 5.28, F - 0.09, F, 'liso', MAD);
  // side timbers of the bay
  for (const z of [5.9, 6.5, 8.06, 8.66]) caja(XB, XB + 0.07, 2.9, 5.25, z, z + 0.14, 'liso', MAD);
  caja(XB, XB + 0.09, 2.86, 3.02, F, K, 'liso', MAD);
  caja(XB, XB + 0.08, 3.66, 3.78, F, K, 'liso', MAD);
  caja(XB, XB + 0.09, 5.15, 5.3, F, K, 'liso', MAD);
  caja(XB, XB + 0.07, 3.02, 3.66, 7.28, 7.42, 'liso', MAD);
  caja(XB, XB + 0.07, 5.3, 6.75, 7.28, 7.42, 'liso', MAD);
  caja(XB, XB + 0.07, 5.3, 6.0, 6.55, 6.67, 'liso', MAD);
  caja(XB, XB + 0.07, 5.3, 6.0, 8.03, 8.15, 'liso', MAD);
  ventana('der', 6.66, 8.04, 3.8, 5.13, XB, {vidrio: VID, marco: MAD, nx: 4, ny: 3});
  // ground floor lattice windows
  celosia('frente', 18.4, 19.35, 1.0, 2.4, F, BLA);
  celosia('der', 6.1, 7.2, 0.95, 2.45, 19.55, BLA);
  celosia('der', 7.45, 8.6, 0.95, 2.45, 19.55, BLA);
  caja(19.55, 19.64, 0.83, 0.95, 6.0, 8.7, 'liso', BLA);
  // rear stretch of the right side
  ventana('der', 9.9, 11.4, 3.7, 4.95, 18.2, {vidrio: VID, marco: MAD, nx: 4, ny: 3});
  ventana('der', 9.9, 11.4, 1.0, 2.4, 18.2, {vidrio: VID, marco: MAD, nx: 3, ny: 2});

  // ---------- 5. back facade (inferred) ----------
  const atras = (a0, a1, y0, y1, p) => ventana('fondo', a0, a1, y0, y1, p, {vidrio: VID, marco: BLA, nx: 2, ny: 2, saliente: 0.05});
  for (const y of [1.0, 3.8]) {
    atras(0.9, 2.2, y, y + 1.3, 12.8);
    atras(3.7, 5.0, y, y + 1.3, 12.8);
    atras(7.1, 8.5, y, y + 1.2, 12.55);
    atras(10.2, 11.5, y, y + 1.3, 12.2);
    atras(12.5, 13.8, y, y + 1.3, 12.2);
  }
  atras(16.4, 17.6, 3.7, 4.9, 12.05);
  caja(16.4, 17.4, 0, 2.15, 12.05, 12.1, 'liso', MAD);
}
