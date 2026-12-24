export const medidas = { ancho: 16.8, fondo: 29.7, alto: 22.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xc19a78, BR2 = 0xb0835f, BR3 = 0xd0ad8b, TILE = 0x8d9aa5, DARK = 0x23211f;
  const FRAME = 0x2a2b2d, GL1 = 0x2c343c, GL2 = 0x46525c, STONE = 0xa9a196, ROOF = 0x77756f;
  const XL = 0.6, XR = 16.2, ZB = 29.5, Y1 = 5.9, YR = 20.2, YT = 20.7;

  // ---------- main volumes ----------
  caja(XL, XR, Y1, YR, 0, ZB, 'ladrillo', BR);
  caja(XL, XR, 0, Y1, 1.6, ZB, 'ladrillo', BR2);
  techo(XL + 0.25, XR - 0.25, 0.25, ZB - 0.25, YR + 0.02, 'concreto', ROOF);
  // parapets
  caja(XL, XR, YR, YT, 0, 0.25, 'ladrillo', BR);
  caja(XL, XR, YR, YT, ZB - 0.25, ZB, 'ladrillo', BR);
  caja(XL, XL + 0.25, YR, YT, 0.25, ZB - 0.25, 'ladrillo', BR);
  caja(XR - 0.25, XR, YR, YT, 0.25, ZB - 0.25, 'ladrillo', BR);
  // taller brick core
  caja(5, XR, YR, 22.7, 14.7, 20, 'ladrillo', BR);
  caja(4.9, XR + 0.08, 22.7, 22.9, 14.6, 20.1, 'concreto', STONE);
  // sloped grey roof rising toward the core
  inclinado(4, 15.9, 20.7, 1.6, 22.3, 14.7, 'metal', 0x747b82);
  cuad([15.9, YR, 1.6], [15.9, YR, 14.7], [15.9, 22.3, 14.7], [15.9, 20.7, 1.6], 'metal', 0x656c73);
  cuad([4, YR, 1.6], [4, YR, 14.7], [4, 22.3, 14.7], [4, 20.7, 1.6], 'metal', 0x656c73);
  pano('frente', 4, 15.9, YR, 20.7, 1.6, 'metal', 0x656c73);
  pano('fondo', 4, 5, YR, 22.3, 14.7, 'metal', 0x656c73);
  baranda('frente', 0.8, 5.5, YT, 0.12, {alto: 0.7, color: 0x55585a, cada: 0.9});

  // ---------- faceted glass bays ----------
  const pt = (cara, a, d, y) =>
    cara === 'frente' ? [a, y, -d] : cara === 'der' ? [XR + d, y, a] : [XL - d, y, a];
  function mirador(cara, a0, a1, d, c, cols) {
    const yb = Y1, g0 = 7.1, g1 = 19.3, rows = 10, h = (g1 - g0) / rows;
    const P = [[a0, 0], [a0 + c, d], [a1 - c, d], [a1, 0]];
    for (let f = 0; f < 3; f++) {
      const A = P[f], B = P[f + 1];
      const da = B[0] - A[0], dd = B[1] - A[1], L = Math.sqrt(da * da + dd * dd);
      const na = -dd / L, nd = da / L;
      const q = (t0, t1, y0, y1, o, mat, col) => {
        const u0 = A[0] + da * t0 + na * o, v0 = A[1] + dd * t0 + nd * o;
        const u1 = A[0] + da * t1 + na * o, v1 = A[1] + dd * t1 + nd * o;
        cuad(pt(cara, u0, v0, y0), pt(cara, u1, v1, y0), pt(cara, u1, v1, y1), pt(cara, u0, v0, y1), mat, col);
      };
      q(0, 1, yb, g0, 0, 'liso', TILE);
      q(0, 1, g1, YT, 0, 'liso', TILE);
      for (let r = 0; r < rows; r++) q(0, 1, g0 + r * h, g0 + (r + 1) * h, 0, 'vidrio', r % 2 ? GL2 : GL1);
      for (let r = 0; r <= rows; r++) q(0, 1, g0 + r * h - 0.035, g0 + r * h + 0.035, 0.025, 'metal', FRAME);
      const n = f === 1 ? cols : 1, w = 0.035 / L;
      for (let k = 0; k <= n; k++) {
        const t = k / n;
        q(Math.max(0, t - w), Math.min(1, t + w), g0, g1, 0.03, 'metal', FRAME);
      }
      // tile joints
      q(0, 1, 6.48, 6.51, 0.015, 'liso', 0x6f7c87);
      q(0, 1, 19.98, 20.01, 0.015, 'liso', 0x6f7c87);
    }
    for (const y of [yb, YT])
      cuad(pt(cara, P[0][0], 0, y), pt(cara, P[1][0], d, y), pt(cara, P[2][0], d, y), pt(cara, P[3][0], 0, y), 'liso', 0x7b858d);
  }
  mirador('frente', 1.7, 6.2, 0.7, 0.85, 2);
  mirador('frente', 10.9, 15.5, 0.7, 0.85, 2);

  // ---------- central brick strip with the small windows ----------
  caja(7.4, 9.8, Y1, 20.95, -0.25, 0, 'ladrillo', BR3);
  for (let k = 0; k < 5; k++) {
    const y = 8.0 + 2.7 * k;
    ventana('frente', 8.2, 9.0, y, y + 0.75, -0.25, {vidrio: 0x22272c, marco: 0x5a4536, grosor: 0.08});
    caja(8.05, 9.15, y - 0.16, y, -0.38, -0.25, 'ladrillo', BR2);
    caja(8.05, 9.15, y + 0.75, y + 0.89, -0.33, -0.25, 'ladrillo', BR2);
  }

  // ---------- side facades ----------
  const bays = [[6, 8.7], [11.7, 14.4], [20.3, 23], [25, 27.7]];
  const wins = [2.2, 9.2, 16.2];
  for (const cara of ['der', 'izq']) {
    const p = cara === 'der' ? XR : XL;
    for (const b of bays) mirador(cara, b[0], b[1], 0.5, 0.65, 1);
    for (const z of wins) for (let k = 0; k < 5; k++) {
      const y = 7.6 + 2.7 * k;
      ventana(cara, z, z + 2, y, y + 1.35, p, {vidrio: 0x333c44, marco: 0x5b4335, nx: 2, ny: 1});
      const x0 = cara === 'der' ? XR : XL - 0.1;
      caja(x0, x0 + 0.1, y - 0.15, y, z - 0.12, z + 2.12, 'ladrillo', BR2);
      caja(x0, x0 + 0.1, y + 1.35, y + 1.52, z - 0.12, z + 2.12, 'ladrillo', BR2);
    }
    // band between base and upper floors
    const xb = cara === 'der' ? XR : XL - 0.12;
    caja(xb, xb + 0.12, 5.65, 5.9, 1.6, ZB, 'concreto', STONE);
    // mezzanine strip
    for (let i = 0; i < 5; i++)
      ventana(cara, 2.4 + i * 3.2, 5.0 + i * 3.2, 4.55, 5.5, p, {vidrio: 0x262c31, marco: FRAME, nx: 3, ny: 1});
  }
  // ground floor, right side: shop windows
  ventana('der', 2.4, 5.0, 1.3, 4.0, XR, {vidrio: 0x2d3336, marco: FRAME, nx: 2, ny: 1});
  ventana('der', 5.8, 8.4, 1.3, 4.0, XR, {vidrio: 0x2d3336, marco: FRAME, nx: 2, ny: 1});
  pano('der', 9.6, 10.9, 0, 2.6, XR + 0.02, 'metal', 0x3a3634);
  pano('izq', 12, 13.2, 0, 2.4, XL - 0.02, 'metal', 0x3a3634);

  // ---------- back ----------
  rejilla(1.4, 15.4, 6.9, 20.4, 4, 5, (a0, a1, y0) => {
    ventana('fondo', a0 + 0.7, a1 - 0.7, y0 + 0.7, y0 + 2.05, ZB, {vidrio: 0x333c44, marco: 0x5b4335, nx: 2, ny: 1});
  });
  pano('fondo', 7.6, 9, 0, 2.4, ZB + 0.02, 'metal', 0x3a3634);
  ventana('fondo', 2.2, 5, 2, 3.4, ZB, {vidrio: 0x333c44, marco: 0x5b4335, nx: 2, ny: 1});
  ventana('fondo', 11.6, 14.4, 2, 3.4, ZB, {vidrio: 0x333c44, marco: 0x5b4335, nx: 2, ny: 1});

  // ---------- left shop over the garage opening ----------
  caja(XL, 1.5, 0, 4.7, 0, 1.6, 'ladrillo', BR2);
  caja(5.5, 6.2, 0, 4.7, 0, 1.6, 'ladrillo', BR2);
  caja(1.5, 5.5, 1.2, 1.6, 0, 1.6, 'ladrillo', BR);
  caja(1.5, 5.5, 3.6, 4.7, 0, 1.6, 'ladrillo', BR2);
  caja(1.5, 5.5, 1.6, 3.6, 0.35, 1.6, 'liso', DARK);
  ventana('frente', 1.5, 5.5, 1.6, 3.6, 0.35, {vidrio: 0x2f3a38, marco: FRAME, nx: 4, ny: 1});
  pano('frente', 1.5, 5.5, 0, 1.2, 1.57, 'liso', 0x121212);
  aviso('frente', 1.6, 5.3, 3.72, 4.5, -0.04, 'Brunch', {fondo: 0x14532f, tinta: 0xf2ecd0});
  caja(1.55, 5.35, 3.67, 4.55, -0.03, 0, 'metal', 0x1b3324);
  caja(XL, 1.9, 0, 1.15, -1.0, 0, 'ladrillo', BR2);          // brick planter
  caja(XL, 6.2, 4.7, 4.82, -0.12, 1.6, 'concreto', STONE);
  // recessed dark terrace under the upper floors
  pano('frente', XL, 6.2, 4.82, Y1, 1.57, 'vidrio', 0x24292d);
  for (let i = 0; i < 5; i++) {
    const x = 0.65 + i * 1.32;
    caja(x, x + 0.1, 4.82, Y1, 0.08, 0.18, 'metal', FRAME);
  }
  caja(XL, 6.2, 5.3, 5.38, 0.09, 0.17, 'metal', FRAME);

  // ---------- central brick portal with arch ----------
  const cx = 8.6, R = 1.1, ys = 2.95, zp = -0.45;
  caja(6.2, cx - R, 0, 5.6, zp, 1.6, 'ladrillo', BR);
  caja(cx + R, 10.9, 0, 5.6, zp, 1.6, 'ladrillo', BR);
  caja(cx - R, cx + R, 4.05, 5.6, zp, 1.6, 'ladrillo', BR);
  caja(cx - R, cx + R, 0, 1.1, zp, 1.6, 'concreto', STONE);
  caja(cx - R, cx + R, 1.1, 4.05, 0.6, 1.6, 'liso', 0x3a2a20);
  ventana('frente', cx - R + 0.05, cx + R - 0.05, 1.1, 2.95, 0.6, {vidrio: 0x2b2a28, marco: 0x4a3020, nx: 4, ny: 1, grosor: 0.1});
  ventana('frente', cx - R + 0.05, cx + R - 0.05, 2.95, 4.0, 0.6, {vidrio: 0x59636a, marco: 0x4a3020, nx: 5, ny: 1});
  const N = 14;
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
    const xa = cx - R * Math.cos(t0), ya = ys + R * Math.sin(t0);
    const xb = cx - R * Math.cos(t1), yb = ys + R * Math.sin(t1);
    cuad([xa, ya, zp], [xb, yb, zp], [xb, 4.06, zp], [xa, 4.06, zp], 'ladrillo', BR);
    cuad([xa, ya, zp], [xb, yb, zp], [xb, yb, 0.6], [xa, ya, 0.6], 'ladrillo', BR2);
    const S = 1.25;                                          // brick archivolt
    const oxa = cx - R * S * Math.cos(t0), oya = ys + R * S * Math.sin(t0);
    const oxb = cx - R * S * Math.cos(t1), oyb = ys + R * S * Math.sin(t1);
    cuad([xa, ya, zp - 0.03], [xb, yb, zp - 0.03], [oxb, oyb, zp - 0.03], [oxa, oya, zp - 0.03], 'ladrillo', i % 2 ? BR2 : 0xa87650);
  }
  caja(cx - R - 0.4, cx - R, 2.8, 2.95, zp - 0.08, zp, 'concreto', STONE);
  caja(cx + R, cx + R + 0.4, 2.8, 2.95, zp - 0.08, zp, 'concreto', STONE);
  caja(6.1, 11.0, 5.3, 5.6, zp - 0.1, zp, 'ladrillo', BR2);
  caja(6.0, 11.1, 5.6, Y1, zp - 0.2, 1.6, 'ladrillo', BR3);

  // ---------- entrance steps, centre to right end ----------
  for (let i = 0; i < 6; i++)
    caja(7.4, XR, 0, 1.1 * (i + 1) / 6, -1.5 + 0.175 * i, -1.5 + 0.175 * (i + 1), 'concreto', i % 2 ? 0x9d958b : STONE);

  // ---------- right shops, recessed behind the terrace ----------
  caja(10.9, XR, 0, 1.1, zp, 1.6, 'concreto', STONE);
  caja(15.5, XR, 1.1, Y1, 0, 0.7, 'ladrillo', BR);           // corner column
  caja(13.2, 13.5, 1.1, 4.0, 0.7, 1.6, 'ladrillo', BR2);
  ventana('frente', 11.0, 13.2, 1.1, 3.8, 1.6, {vidrio: 0x33302d, marco: FRAME, nx: 3, ny: 1});
  ventana('frente', 13.5, 16.1, 1.1, 3.8, 1.6, {vidrio: 0x2c3238, marco: FRAME, nx: 3, ny: 1});
  caja(10.9, XR, 3.9, 4.7, 0.7, 1.6, 'ladrillo', BR2);
  pano('frente', 11.1, 13.1, 3.97, 4.63, 0.67, 'liso', 0xb3202a);
  pano('frente', 13.4, 15.4, 3.97, 4.63, 0.67, 'liso', 0x18222f);
  // dark slatted canopy
  caja(10.9, XR, 4.7, 4.82, -0.9, 1.6, 'metal', 0x35302c);
  for (let i = 0; i < 10; i++) {
    const x = 11.0 + i * 0.56;
    caja(x, x + 0.08, 4.82, 4.98, -0.95, 1.6, 'metal', 0x4a423b);
  }
  pano('frente', 10.9, XR, 4.98, Y1, 1.57, 'vidrio', 0x24292d);
}
