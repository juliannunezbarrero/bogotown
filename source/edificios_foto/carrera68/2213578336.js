export const medidas = { ancho: 25.6, fondo: 14.6, alto: 8.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e5e3, RED = 0xd9261f, DARK = 0x2b2d30, FR = 0xb4b8b8, GL = 0x4c5a60;
  const FROST = 0x979b9b, ROOF = 0x9b9c99, STEEL = 0x8d9290;
  const XR = 24.7, XW = 25.0, XF = 25.2, ZG = 0.7, ZW = 0.3, ZB = 14.35, H = 7.0;

  // ---------- Main volumes ----------
  caja(1.9, XR, 0, 6.6, ZG, 8.7, 'liso', W);
  caja(5.45, XR, 0, 6.6, 8.7, ZB, 'liso', W);
  // oblique rear-left corner
  cuad([3.3, 0, 8.7], [5.45, 0, ZB], [5.45, H, ZB], [3.3, H, 8.7], 'liso', W);
  cuad([3.3, 6.6, 8.7], [5.45, 6.6, 8.7], [5.45, 6.6, ZB], [4.375, 6.6, 11.525], 'concreto', ROOF);
  // low annex on the left
  caja(0.15, 1.9, 0, 5.0, 1.0, 8.7, 'liso', W);
  caja(0.15, 1.9, 5.0, 5.08, 1.0, 1.2, 'liso', 0xd0d1cf);
  techo(0.2, 1.88, 1.25, 8.65, 5.02, 'concreto', ROOF);
  // roof deck
  techo(2.15, XR, 0.75, 8.7, 6.62, 'concreto', ROOF);
  techo(5.45, XR, 8.7, 14.1, 6.62, 'concreto', ROOF);

  // ---------- Parapets and white wall layer ----------
  caja(4.9, XW, 5.4, H, ZW, ZG, 'liso', W);
  caja(1.9, 2.15, 6.6, H, ZG, 8.7, 'liso', W);
  caja(2.15, 3.3, 6.6, H, 8.45, 8.7, 'liso', W);
  caja(5.45, XR, 6.6, H, 14.1, ZB, 'liso', W);
  caja(XR, XW, 5.4, H, ZG, ZB, 'liso', W);
  // left white section around the recessed door bay
  caja(1.9, 2.75, 0, H, ZW, ZG, 'liso', W);
  caja(4.05, 4.9, 0, H, ZW, ZG, 'liso', W);
  caja(2.75, 4.05, 5.15, H, ZW, ZG, 'liso', W);

  // door bay 67B-35
  caja(2.75, 4.05, 0, 0.15, ZW, ZG, 'concreto', 0x8d8b87);
  ventana('frente', 2.78, 4.02, 0.15, 2.3, ZG, {vidrio: 0x7d918c, marco: 0x8e9694, nx: 5, ny: 9, grosor: 0.035});
  caja(2.75, 4.05, 2.35, 2.9, 0.36, ZG, 'liso', 0xd9dad9);
  aviso('frente', 2.85, 3.95, 2.42, 2.83, 0.345, '67B-35', {fondo: 0xd9dad9, tinta: 0x777a7d});
  ventana('frente', 2.78, 4.02, 2.95, 5.12, ZG, {vidrio: 0x424d50, marco: 0x9a9f9f, nx: 2, ny: 2});
  for (let i = 0; i < 8; i++) {
    const y = 2.96 + i * 0.125;
    caja(2.75, 4.05, y, y + 0.075, 0.45, 0.5, 'metal', 0xe0e1e0);
  }
  for (let i = 0; i < 9; i++) {
    const x = 2.84 + i * 0.14;
    caja(x, x + 0.025, 3.9, 5.15, 0.47, 0.495, 'metal', 0xb9bdbc);
  }

  // ---------- Red portal frame ----------
  caja(4.9, 5.9, 0, 5.4, 0, ZG, 'liso', RED);
  caja(4.9, XF, 5.4, 6.4, 0, ZW, 'liso', RED);
  caja(XW, XF, 5.4, 6.4, ZW, 6.5, 'liso', RED);
  caja(XR, XF, 0, 5.4, 5.5, 6.5, 'liso', RED);
  // panel joints
  for (let i = 1; i < 9; i++) {
    const x = 4.9 + i * 2.25;
    pano('frente', x, x + 0.02, 5.4, 6.4, -0.006, 'liso', 0xb01c18);
  }
  for (const y of [1.35, 2.7, 4.05]) {
    pano('frente', 4.9, 5.9, y, y + 0.02, -0.006, 'liso', 0xb01c18);
    pano('der', 5.5, 6.5, y, y + 0.02, XF + 0.006, 'liso', 0xb01c18);
  }
  // white inner reveals
  caja(5.9, 6.2, 0, 5.4, 0.2, ZG, 'liso', W);
  caja(XR, XW, 0, 5.4, 5.0, 5.5, 'liso', W);

  // ---------- Main glazed front: four bays ----------
  caja(6.2, XR, 0, 0.15, 0.55, ZG, 'concreto', 0x85817c);
  const B = [6.2, 10.6, 15.4, 20.4, XR];
  const nMid = [3, 2, 3, 3], nTop = [3, 2, 3, 3];
  for (let b = 0; b < 4; b++) {
    const a = B[b] + (b ? 0.14 : 0.02), c = B[b + 1] - (b < 3 ? 0.14 : 0.22);
    ventana('frente', a, c, 4.65, 5.38, ZG, {vidrio: GL, marco: FR, nx: nTop[b], ny: 1, grosor: 0.05});
    ventana('frente', a, c, 2.75, 3.75, ZG, {vidrio: GL, marco: FR, nx: nMid[b], ny: 1, grosor: 0.05});
    if (b < 2) {
      // frosted grey panels
      const n = b === 0 ? 3 : 4, w = (c - a) / n;
      pano('frente', a, c, 0.15, 2.7, ZG - 0.02, 'liso', FROST);
      for (let i = 0; i <= n; i++) {
        const x = Math.min(Math.max(a + i * w - 0.03, a), c - 0.06);
        caja(x, x + 0.06, 0.15, 2.7, ZG - 0.07, ZG, 'metal', FR);
      }
      caja(a, c, 0.15, 0.22, ZG - 0.07, ZG, 'metal', FR);
      if (b === 1) {
        const m = (a + c) / 2;
        caja(m - 0.13, m - 0.09, 1.05, 1.45, ZG - 0.12, ZG, 'metal', 0xd5d8d8);
        caja(m + 0.09, m + 0.13, 1.05, 1.45, ZG - 0.12, ZG, 'metal', 0xd5d8d8);
      }
    } else {
      ventana('frente', a, c, 0.15, 2.7, ZG, {vidrio: 0x48575c, marco: FR, nx: 3, ny: 1, grosor: 0.05});
      // folded security grilles
      const zones = b === 2 ? [[a + 0.06, a + 1.15], [c - 0.95, c - 0.06]] : [[a + 0.06, a + 1.0]];
      for (const q of zones) {
        const k = 10, s = (q[1] - q[0]) / k;
        for (let i = 0; i < k; i++) {
          pano('frente', q[0] + i * s, q[0] + i * s + s * 0.5, 0.2, 2.62, ZG - 0.03, 'metal', 0xc3d0cf);
        }
      }
    }
    if (b < 3) caja(B[b + 1] - 0.14, B[b + 1] + 0.14, 0, 5.4, ZG - 0.1, ZG, 'liso', 0xc9cccb);
  }
  caja(6.2, XR, 2.68, 2.78, ZG - 0.09, ZG, 'metal', FR);
  // glazed corner post
  caja(XR - 0.22, XR + 0.06, 0, 5.4, ZG - 0.06, 1.0, 'metal', 0xa4a8a8);

  // ---------- Dark louvre band, wraps the corner ----------
  caja(6.0, XR + 0.1, 3.75, 4.65, 0.55, ZG, 'metal', 0x1d1f21);
  caja(XR, XR + 0.1, 3.75, 4.65, ZG, 5.0, 'metal', 0x1d1f21);
  for (let i = 0; i < 8; i++) {
    const y = 3.75 + i * 0.1165;
    caja(6.0, XR + 0.25, y, y + 0.07, 0.4, 0.55, 'metal', DARK);
    caja(XR + 0.1, XR + 0.25, y, y + 0.07, 0.55, 5.0, 'metal', DARK);
  }
  for (let i = 0; i < 9; i++) {
    const x = 6.0 + i * 2.33;
    caja(x, x + 0.05, 3.75, 4.65, 0.38, 0.55, 'metal', DARK);
  }

  // ---------- Right side: entrance ----------
  caja(XR, XR + 0.12, 0, 0.15, 1.0, 5.0, 'concreto', 0x85817c);
  ventana('der', 1.02, 4.96, 4.65, 5.38, XR, {vidrio: GL, marco: FR, nx: 3, ny: 1, grosor: 0.05});
  ventana('der', 1.02, 4.96, 2.75, 3.75, XR, {vidrio: GL, marco: FR, nx: 3, ny: 1, grosor: 0.05});
  ventana('der', 1.02, 1.95, 0.15, 2.7, XR, {vidrio: 0x52636a, marco: FR});
  ventana('der', 1.98, 3.82, 0.15, 2.5, XR, {vidrio: 0x52636a, marco: 0xd0d3d3, nx: 2, ny: 1});
  ventana('der', 3.85, 4.96, 0.15, 2.7, XR, {vidrio: 0x52636a, marco: FR});
  caja(XR, XR + 0.14, 2.5, 2.75, 1.95, 3.85, 'metal', 0xc4c8c8);
  pano('der', 1.2, 1.78, 1.15, 2.25, XR + 0.03, 'liso', 0xb9d3cd);
  for (const z of [2.44, 3.36]) {
    pano('der', z - 0.38, z + 0.38, 1.0, 1.12, XR + 0.03, 'liso', RED);
    const r = 0.27, k = 0.19, y = 1.68, X = XR + 0.035;
    cuad([X, y - k, z - k], [X, y - k, z + k], [X, y + k, z + k], [X, y + k, z - k], 'liso', 0x7cc142);
    cuad([X, y - r, z - 0.1], [X, y - r, z + 0.1], [X, y - k, z + k], [X, y - k, z - k], 'liso', 0x7cc142);
    cuad([X, y + k, z - k], [X, y + k, z + k], [X, y + r, z + 0.1], [X, y + r, z - 0.1], 'liso', 0x7cc142);
    cuad([X, y - k, z - k], [X, y + k, z - k], [X, y + 0.1, z - r], [X, y - 0.1, z - r], 'liso', 0x7cc142);
    cuad([X, y - k, z + k], [X, y + k, z + k], [X, y + 0.1, z + r], [X, y - 0.1, z + r], 'liso', 0x7cc142);
  }

  // ---------- Right side: louvred white gate ----------
  caja(XR, XW, 0, 5.4, 11.8, ZB, 'liso', W);
  caja(XR, XW, 0, 5.4, 6.5, 6.65, 'liso', W);
  pano('der', 6.65, 11.8, 0, 5.4, XR + 0.01, 'metal', 0xa9adac);
  for (let i = 0; i < 30; i++) {
    const y = 0.06 + i * 0.178;
    caja(XR, XR + 0.09, y, y + 0.125, 6.65, 11.8, 'metal', 0xdcdedd);
  }
  for (const z of [6.65, 9.17, 11.7]) caja(XR, XR + 0.13, 0, 5.4, z, z + 0.1, 'metal', 0xe2e4e3);

  // ---------- Barrel vault roof ----------
  const zc = 8, half = 5.5, sag = 2.2, R = (half * half + sag * sag) / (2 * sag), y0 = 6.7, N = 18;
  const arc = z => y0 + Math.sqrt(Math.max(0, R * R - (z - zc) * (z - zc))) - (R - sag);
  const vx0 = 6, vx1 = 23.2;
  caja(vx0, vx1, 6.6, y0, zc - half, zc + half, 'metal', STEEL);
  for (let i = 0; i < N; i++) {
    const za = zc - half + 2 * half * i / N, zb = zc - half + 2 * half * (i + 1) / N;
    const ya = arc(za), yb = arc(zb);
    cuad([vx0 - 0.2, ya, za], [vx1 + 0.3, ya, za], [vx1 + 0.3, yb, zb], [vx0 - 0.2, yb, zb], 'metal', 0xa3a7a5);
    for (const x of [vx0, vx1]) {
      cuad([x, 6.6, za], [x, 6.6, zb], [x, yb, zb], [x, ya, za], 'metal', 0xb3b6b2);
    }
    // rim of the arch
    cuad([vx1 + 0.3, ya - 0.14, za], [vx1 + 0.3, yb - 0.14, zb], [vx1 + 0.3, yb, zb], [vx1 + 0.3, ya, za], 'metal', 0x757a78);
    if (i > 0) caja(vx1, vx1 + 0.08, 6.6, ya - 0.03, za - 0.04, za + 0.04, 'metal', 0x858a87);
  }

  // ---------- D1 signs ----------
  const outer = [[.08, .80], [.35, .90], [.56, .84], [.70, .60], [.65, .35], [.49, .16], [.25, .08]];
  const inner = [[.31, .70], [.41, .73], [.48, .68], [.53, .55], [.50, .40], [.43, .30], [.37, .28]];
  const logo = (P) => {
    const q = (a, b, c, d, l, col) =>
      cuad(P(a[0], a[1], l), P(b[0], b[1], l), P(c[0], c[1], l), P(d[0], d[1], l), 'liso', col);
    q([.04, .04], [.96, .04], [.96, .96], [.04, .96], 0.008, RED);
    for (let i = 0; i < 7; i++) {
      const j = (i + 1) % 7;
      q(outer[i], outer[j], inner[j], inner[i], 0.016, 0xeeeef2);
    }
    const c = [.68, .70], r = .17;
    const pt = t => [c[0] + r * Math.cos(t * Math.PI / 8), c[1] + r * Math.sin(t * Math.PI / 8)];
    for (let i = 0; i < 8; i++) q(c, pt(2 * i), pt(2 * i + 1), pt(2 * i + 2), 0.024, 0xf5b52e);
    q([.67, .60], [.74, .62], [.72, .81], [.65, .79], 0.032, 0x1f4f9c);
    q([.59, .73], [.61, .69], [.68, .74], [.65, .79], 0.032, 0x1f4f9c);
    q([.61, .57], [.79, .61], [.78, .65], [.60, .61], 0.032, 0x1f4f9c);
  };
  // front
  caja(14.75, 16.8, 5.02, 7.0, -0.22, 0, 'liso', 0xe9eaea);
  caja(14.9, 16.65, 6.4, 6.9, 0, ZW, 'metal', 0x9a9d9d);
  logo((u, v, l) => [14.75 + 2.05 * u, 5.02 + 1.98 * v, -0.22 - l]);
  // right side
  caja(XF, XF + 0.16, 5.02, 7.0, 2.35, 4.3, 'liso', 0xe9eaea);
  caja(XW, XF, 6.4, 6.9, 2.5, 4.15, 'metal', 0x9a9d9d);
  logo((u, v, l) => [XF + 0.16 + l, 5.02 + 1.98 * v, 2.35 + 1.95 * u]);

  // ---------- Small floodlights above the red band ----------
  for (const x of [7.4, 11.8, 19.1, 23.3]) {
    caja(x - 0.02, x + 0.02, 6.4, 6.46, -0.3, ZW, 'metal', 0x55585a);
    caja(x - 0.2, x + 0.2, 6.42, 6.5, -0.45, -0.25, 'metal', 0x3c3f41);
  }
  for (const z of [1.3, 5.6]) {
    caja(XW, XF + 0.18, 6.4, 6.48, z - 0.15, z + 0.15, 'metal', 0x3c3f41);
  }
  caja(XW, XW + 0.2, 5.75, 5.83, 9.0, 9.35, 'metal', 0x3c3f41);
  caja(3.2, 3.6, 5.3, 5.36, 0.12, ZW, 'metal', 0x55585a);
}
