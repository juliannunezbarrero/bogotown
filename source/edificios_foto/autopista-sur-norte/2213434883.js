export const medidas = { ancho: 40.4, fondo: 10.0, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xd8683a, NAR2 = 0xb9532c, BLA = 0xd9d8d2, GRI = 0xb9b9b4, OCRE = 0xbd8b2c;
  const X0 = 0.1, X1 = 40.3, Z0 = 0.12, Z1 = 9.9;
  const YB = 4.9, YT = 6.1;

  // ---------- canopy: deck and perimeter fascia ----------
  caja(X0 + 0.15, X1 - 0.15, YB + 0.06, 5.85, Z0 + 0.15, Z1 - 0.15, 'metal', 0xa9aba9);
  caja(X0, X1, YB, YT, Z0, Z0 + 0.16, 'liso', BLA);
  caja(X0, X1, YB, YT, Z1 - 0.16, Z1, 'liso', NAR);
  caja(X0, X0 + 0.16, YB, YT, Z0 + 0.16, Z1 - 0.16, 'liso', NAR);
  caja(X1 - 0.16, X1, YB, YT, Z0 + 0.16, Z1 - 0.16, 'liso', NAR);

  // roof sheet ribs
  for (let x = 1.2; x < 40; x += 1.2) {
    caja(x, x + 0.06, 5.84, 5.9, Z0 + 0.16, Z1 - 0.16, 'metal', 0x969997);
  }

  // underside: pale metal slats, joints and light fittings
  cuad([X0, YB, Z0], [X1, YB, Z0], [X1, YB, Z1], [X0, YB, Z1], 'liso', 0xcfcfc9);
  for (let x = 0.6; x < 40; x += 0.6) {
    cuad([x, YB - 0.01, Z0 + 0.2], [x + 0.05, YB - 0.01, Z0 + 0.2],
         [x + 0.05, YB - 0.01, Z1 - 0.2], [x, YB - 0.01, Z1 - 0.2], 'liso', 0x9c9d99);
  }
  for (let i = 0; i < 8; i++) {
    const x = 2.4 + i * 5.05;
    for (const z of [2.4, 7.4]) {
      caja(x, x + 0.6, YB - 0.07, YB + 0.02, z, z + 0.6, 'liso', 0xefeee6);
      cuad([x, YB - 0.07, z], [x + 0.6, YB - 0.07, z],
           [x + 0.6, YB - 0.07, z + 0.6], [x, YB - 0.07, z + 0.6], 'liso', 0xf7f5ea);
    }
  }

  // ---------- front fascia graphics ----------
  const yb = YB + 0.07, yt = YT - 0.05, H = yt - yb, zf = Z0 - 0.015;
  const cx0 = 2.0, cx1 = 3.6, N = 12;
  const hh = s => Math.sqrt(Math.max(0, 1 - (1 - s) * (1 - s)));
  for (let i = 0; i < N; i++) {
    const s0 = i / N, s1 = (i + 1) / N;
    const a = cx0 + (cx1 - cx0) * s0, b = cx0 + (cx1 - cx0) * s1;
    cuad([a, yb, zf], [b, yb, zf], [b, yb + H * hh(s1), zf], [a, yb + H * hh(s0), zf], 'liso', NAR);
  }
  pano('frente', cx1, X1, yb, yt, zf, 'liso', NAR);
  for (let x = 7.6; x < 40; x += 2.4) {
    pano('frente', x, x + 0.025, yb, yt, zf - 0.008, 'liso', NAR2);
  }
  // metal trims, top and bottom
  caja(X0, X1, YT - 0.06, YT, Z0 - 0.05, Z0, 'metal', GRI);
  caja(X0, X1, YB, YB + 0.07, Z0 - 0.05, Z0, 'metal', BLA);
  // side and rear fascia details
  for (let z = 2.4; z < 9; z += 2.4) {
    pano('izq', z, z + 0.025, yb, yt, X0 - 0.01, 'liso', NAR2);
    pano('der', z, z + 0.025, yb, yt, X1 + 0.01, 'liso', NAR2);
  }
  for (let x = 2.5; x < 40; x += 2.4) {
    pano('fondo', x, x + 0.025, yb, yt, Z1 + 0.01, 'liso', NAR2);
  }
  pano('izq', Z0, Z1, YB, YB + 0.07, X0 - 0.015, 'metal', BLA);
  pano('der', Z0, Z1, YB, YB + 0.07, X1 + 0.015, 'metal', BLA);
  pano('fondo', X0, X1, YB, YB + 0.07, Z1 + 0.015, 'metal', BLA);

  // winged emblem
  const L = (pts, c, d) => cuad(
    [pts[0], pts[1], zf - d], [pts[2], pts[3], zf - d],
    [pts[4], pts[5], zf - d], [pts[6], pts[7], zf - d], 'liso', c);
  L([0.55, 5.48, 0.82, 5.52, 1.02, 5.80, 0.78, 5.76], NAR, 0.006);
  L([0.78, 5.76, 1.02, 5.80, 1.60, 5.97, 1.22, 5.93], NAR, 0.006);
  L([0.82, 5.64, 1.02, 5.80, 1.60, 5.97, 1.22, 5.72], 0xc24a28, 0.010);
  L([0.55, 5.48, 0.82, 5.52, 1.02, 5.38, 0.80, 5.34], 0x8d8f8e, 0.006);
  L([0.80, 5.34, 1.02, 5.38, 1.16, 5.14, 1.06, 5.12], 0x8d8f8e, 0.008);
  L([0.88, 5.52, 1.08, 5.62, 1.24, 5.46, 1.02, 5.40], NAR, 0.012);

  // brand lettering
  aviso('frente', 3.62, 6.95, 5.12, 5.92, zf - 0.02, 'PRIMAX', {fondo: NAR, tinta: 0xf3f0ea});

  // ---------- oblique islands, columns and pumps ----------
  const ang = 0.68, ca = Math.cos(ang), sa = Math.sin(ang);
  const obox = (cx, cz, u0, u1, v0, v1, y0, y1, mat, col) => {
    const P = (u, v, y) => [cx + u * ca - v * sa, y, cz + u * sa + v * ca];
    cuad(P(u0, v0, y0), P(u1, v0, y0), P(u1, v0, y1), P(u0, v0, y1), mat, col);
    cuad(P(u1, v0, y0), P(u1, v1, y0), P(u1, v1, y1), P(u1, v0, y1), mat, col);
    cuad(P(u1, v1, y0), P(u0, v1, y0), P(u0, v1, y1), P(u1, v1, y1), mat, col);
    cuad(P(u0, v1, y0), P(u0, v0, y0), P(u0, v0, y1), P(u0, v1, y1), mat, col);
    cuad(P(u0, v0, y1), P(u1, v0, y1), P(u1, v1, y1), P(u0, v1, y1), mat, col);
  };

  const surtidor = (x, z, k) => {
    const w = 0.43, d = 0.27, y0 = 0.15;
    const a = x - w, b = x + w, f = z - d, t = z + d;
    caja(a, b, y0, 2.15, f, t, 'metal', 0xb4b5b0);
    caja(a - 0.03, b + 0.03, 2.15, 2.38, f - 0.03, t + 0.03, 'liso', k % 2 ? 0xe4e2da : 0xd06a3c);
    // displays and dark glazed fronts
    ventana('frente', a + 0.05, b - 0.05, 1.32, 2.08, f, {vidrio: 0x28343a, marco: 0xd9d8d2, grosor: 0.05, saliente: 0.03, ny: 2});
    ventana('fondo', a + 0.05, b - 0.05, 1.32, 2.08, t, {vidrio: 0x28343a, marco: 0xd9d8d2, grosor: 0.05, saliente: 0.03, ny: 2});
    pano('frente', a + 0.08, b - 0.08, 0.72, 1.22, f - 0.012, 'vidrio', 0x333b3e);
    pano('fondo', a + 0.08, b - 0.08, 0.72, 1.22, t + 0.012, 'vidrio', 0x333b3e);
    pano('frente', a + 0.05, b - 0.05, 0.22, 0.64, f - 0.012, 'liso', 0xc9693b);
    pano('fondo', a + 0.05, b - 0.05, 0.22, 0.64, t + 0.012, 'liso', 0xc9693b);
    // nozzles and hoses on both flanks
    caja(a - 0.09, a, 1.0, 1.32, z - 0.09, z + 0.09, 'liso', 0x24272a);
    caja(b, b + 0.09, 1.0, 1.32, z - 0.09, z + 0.09, 'liso', 0x24272a);
    caja(a - 0.05, a, 0.45, 1.95, z + 0.12, z + 0.17, 'liso', 0x1c1e20);
    caja(b, b + 0.05, 0.45, 1.95, z + 0.12, z + 0.17, 'liso', 0x1c1e20);
  };

  const cz = 5.0;
  const cols = [5.0, 15.2, 25.4, 35.6];
  for (let c = 0; c < cols.length; c++) {
    const cx = cols[c];
    // kerb with ochre edge and concrete top
    obox(cx, cz, -3.2, 3.2, -0.72, 0.72, 0, 0.15, 'liso', OCRE);
    obox(cx, cz, -3.08, 3.08, -0.6, 0.6, 0.14, 0.165, 'concreto', 0x8f8d86);
    // column, darker base and head plate
    caja(cx - 0.34, cx + 0.34, 0, YB + 0.08, cz - 0.34, cz + 0.34, 'liso', OCRE);
    caja(cx - 0.37, cx + 0.37, 0.1, 0.55, cz - 0.37, cz + 0.37, 'liso', 0x8c6a2a);
    caja(cx - 0.45, cx + 0.45, YB - 0.22, YB + 0.03, cz - 0.45, cz + 0.45, 'liso', 0xa87a28);
    // notices fixed to the column
    pano('frente', cx - 0.22, cx + 0.22, 2.3, 2.9, cz - 0.355, 'liso', 0xe6e3da);
    pano('frente', cx - 0.18, cx + 0.18, 2.62, 2.84, cz - 0.362, 'liso', 0xc4502c);
    // four pumps, two on each side of the column
    const us = [-2.35, -1.2, 1.2, 2.35];
    for (let k = 0; k < 4; k++) {
      surtidor(cx + us[k] * ca, cz + us[k] * sa, k);
    }
    // yellow tubular guards at both ends of the island
    for (const s of [-1, 1]) {
      const u0 = s < 0 ? -3.14 : 3.04, u1 = u0 + 0.1;
      obox(cx, cz, u0, u1, -0.66, -0.56, 0.1, 0.95, 'metal', 0xd19a2a);
      obox(cx, cz, u0, u1, 0.56, 0.66, 0.1, 0.95, 'metal', 0xd19a2a);
      obox(cx, cz, u0, u1, -0.66, 0.66, 0.86, 0.96, 'metal', 0xd19a2a);
      obox(cx, cz, u0, u1, -0.6, 0.6, 0.48, 0.55, 'metal', 0xd19a2a);
    }
  }
}
