export const medidas = { ancho: 16.6, fondo: 54.3, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9e4a31, PI = 0xa8543a, CAP = 0x63392c, BLUE = 0x24418f, NET = 0x59606a;
  const BLACK = 0x1c1d20, BR2 = 0xa65c40, WHITE = 0xd9d8d0, GREY = 0x8b8c88;
  const W = 16.6, D = 54.3, XR = 16.45;

  // ground slab and sports court
  caja(0, W, 0, 0.06, 0, D, 'concreto', 0x8f8c84);
  techo(0.8, 9.8, 3, 37, 0.07, 'liso', 0x4f7560);
  techo(0.9, 9.7, 19.95, 20.05, 0.08, 'liso', 0xe6e6e0);
  for (const x of [1, 9.5]) techo(x, x + 0.1, 3.2, 36.8, 0.08, 'liso', 0xe6e6e0);
  for (const z of [3.2, 36.7]) techo(1, 9.6, z, z + 0.1, 0.08, 'liso', 0xe6e6e0);

  // ---------- MAIN FACADE: painted brick wall, small step down at the right ----------
  const S = 13.2, H1 = 3.4, H2 = 3.22;
  caja(0, S, 0, H1, 0, 0.25, 'ladrillo', BR);
  caja(S, XR, 0, H2, 0, 0.25, 'ladrillo', BR);
  caja(0, S + 0.24, H1, H1 + 0.08, -0.15, 0.3, 'ladrillo', CAP);
  caja(S + 0.24, W, H2, H2 + 0.08, -0.15, 0.3, 'ladrillo', CAP);
  for (const x of [2.2, 7.6, 13.2]) caja(x - 0.24, x + 0.24, 0, H1, -0.12, 0, 'ladrillo', PI);
  caja(W - 0.45, W, 0, H2, -0.12, 0.3, 'ladrillo', PI);
  caja(0, XR, 0, 0.12, -0.03, 0, 'concreto', 0x74483a);

  // ---------- LEFT SIDE AND BACK WALLS ----------
  caja(0, 0.25, 0, H1, 0.25, D, 'ladrillo', BR);
  caja(0, 0.3, H1, H1 + 0.08, 0.3, D, 'ladrillo', CAP);
  for (let z = 5.4; z < 54; z += 5.4) caja(0.25, 0.36, 0, H1, z - 0.22, z + 0.22, 'ladrillo', PI);
  caja(0.25, XR, 0, H2, D - 0.25, D, 'ladrillo', BR);
  caja(0.3, W, H2, H2 + 0.08, D - 0.3, D, 'ladrillo', CAP);

  // ---------- BLUE POLES AND NETTING ----------
  const zn = 0.14, top = 7.6;
  for (const x of [0.14, 7.7, 16.3]) {
    caja(x - 0.06, x + 0.06, 0.06, 7.7, zn - 0.06, zn + 0.06, 'metal', BLUE);
  }
  const sag = x => {
    const t = x < 7.7 ? (x - 0.14) / 7.56 : (x - 7.7) / 8.6;
    return 0.35 * 4 * t * (1 - t);
  };
  const t = 0.008;
  for (let i = 1; i < 54; i++) {
    const x = 0.14 + i * 0.3;
    if (x > 16.25) break;
    const b = x < S + 0.24 ? H1 : H2;
    const h = top - sag(x);
    cuad([x - t, b, zn], [x + t, b, zn], [x + t, h, zn], [x - t, h, zn], 'metal', NET);
  }
  for (let y = 3.7; y < 7.2; y += 0.3) {
    cuad([0.14, y - t, zn], [16.3, y - t, zn], [16.3, y + t, zn], [0.14, y + t, zn], 'metal', NET);
  }
  const segs = [[0.14, 7.7], [7.7, 16.3]];
  for (const [a, b] of segs) for (let k = 0; k < 8; k++) {
    const xa = a + (b - a) * k / 8, xb = a + (b - a) * (k + 1) / 8;
    const ya = top - sag(xa + 1e-6), yb = top - sag(xb - 1e-6);
    cuad([xa, ya - 0.015, zn], [xb, yb - 0.015, zn], [xb, yb + 0.015, zn], [xa, ya + 0.015, zn], 'metal', NET);
  }
  // netting along the left side of the court
  for (let z = 8; z <= 40; z += 8) caja(0.08, 0.2, 0.06, 7.7, z - 0.06, z + 0.06, 'metal', BLUE);
  for (let z = 0.6; z < 39.9; z += 0.45) {
    cuad([0.14, H1, z - t], [0.14, H1, z + t], [0.14, top, z + t], [0.14, top, z - t], 'metal', NET);
  }
  for (let y = 3.8; y <= 7.61; y += 0.38) {
    cuad([0.14, y - t, 0.14], [0.14, y - t, 40], [0.14, y + t, 40], [0.14, y + t, 0.14], 'metal', NET);
  }

  // yellow warning plates on the fence
  for (const x of [1.0, 12.1, 15.5]) {
    caja(x, x + 0.42, 4.55, 4.8, zn - 0.03, zn + 0.01, 'liso', 0xe0a020);
    aviso('frente', x + 0.02, x + 0.4, 4.57, 4.78, zn - 0.04, 'PELIGRO', {fondo: 0xe0a020, tinta: 0x2a2218});
  }
  // security camera on its post
  caja(13.5, 13.56, H2, 5.7, 0.17, 0.23, 'metal', 0x303338);
  caja(13.45, 13.9, 5.62, 5.78, 0.1, 0.26, 'liso', WHITE);
  caja(13.75, 14.1, H2 + 0.08, H2 + 0.24, 0.0, 0.22, 'liso', WHITE);

  // ---------- BASKETBALL HOOPS ----------
  const hoop = (z, d) => {
    const cx = 5.2, zb = z + d * 1.5;
    caja(cx - 0.13, cx + 0.13, 0.06, 4.3, z - 0.13, z + 0.13, 'metal', BLUE);
    caja(cx - 0.3, cx + 0.3, 0.06, 0.5, z - 0.3, z + 0.3, 'metal', BLUE);
    for (const y of [3.65, 4.15]) caja(cx - 0.06, cx + 0.06, y, y + 0.1, Math.min(z, zb), Math.max(z, zb), 'metal', BLUE);
    caja(cx - 0.9, cx + 0.9, 3.4, 4.5, zb - 0.02, zb + 0.02, 'vidrio', 0xb4c4cc);
    for (const y of [3.36, 4.46]) caja(cx - 0.94, cx + 0.94, y, y + 0.08, zb - 0.04, zb + 0.04, 'metal', BLACK);
    for (const x of [cx - 0.94, cx + 0.86]) caja(x, x + 0.08, 3.36, 4.54, zb - 0.04, zb + 0.04, 'metal', BLACK);
    const r0 = zb + d * 0.04, r1 = zb + d * 0.55;
    const za = Math.min(r0, r1), zc = Math.max(r0, r1);
    caja(cx - 0.25, cx - 0.21, 3.5, 3.54, za, zc, 'metal', 0xc4502a);
    caja(cx + 0.21, cx + 0.25, 3.5, 3.54, za, zc, 'metal', 0xc4502a);
    caja(cx - 0.25, cx + 0.25, 3.5, 3.54, r1 - 0.02, r1 + 0.02, 'metal', 0xc4502a);
  };
  hoop(3.6, 1);
  hoop(36.4, -1);

  // ---------- RIGHT SIDE: black railing with gates, then brick wall ----------
  const F0 = 0.3, G1 = 8.5, F1 = 13, xf = 16.42;
  caja(16.25, 16.5, 0, 0.95, G1, F1, 'ladrillo', BR2);
  caja(16.22, 16.53, 0.95, 1.02, G1, F1, 'concreto', 0x9a7f70);
  for (let z = F0 + 0.14; z < F1; z += 0.14) {
    const b = z < G1 ? 0.12 : 1.0;
    caja(xf - 0.013, xf + 0.013, b, 2.75, z - 0.013, z + 0.013, 'metal', BLACK);
  }
  caja(xf - 0.03, xf + 0.03, 2.5, 2.56, F0, F1, 'metal', BLACK);
  caja(xf - 0.03, xf + 0.03, 0.12, 0.2, F0, G1, 'metal', BLACK);
  caja(xf - 0.03, xf + 0.03, 1.15, 1.21, G1, F1, 'metal', BLACK);
  caja(xf - 0.03, xf + 0.03, 1.25, 1.31, F0, G1, 'metal', BLACK);
  for (const z of [0.4, 3.1, 5.8, 7.1, G1, F1 - 0.08]) {
    caja(xf - 0.07, xf + 0.07, 0, 2.85, z - 0.07, z + 0.07, 'metal', BLACK);
  }
  caja(xf + 0.02, xf + 0.1, 1.15, 1.45, 5.95, 6.15, 'metal', 0x4a4c50);

  // long wall
  caja(16.2, XR, 0, H2, F1, D, 'ladrillo', BR2);
  caja(16.15, W, H2, H2 + 0.08, F1, D, 'ladrillo', CAP);
  caja(16.15, W, 0, H2, F1, F1 + 0.5, 'ladrillo', 0xae6548);
  for (let i = 1; i <= 9; i++) {
    const z = F1 + i * 4.53;
    caja(XR, W - 0.02, 0, H2, z - 0.2, Math.min(D, z + 0.2), 'ladrillo', PI);
  }
  // security wires above it
  for (let i = 0; i <= 9; i++) {
    const z = Math.min(D - 0.1, F1 + 0.2 + i * 4.53);
    caja(16.3, 16.34, H2, 4.5, z - 0.02, z + 0.02, 'metal', 0x303338);
  }
  for (let y = 3.6; y < 4.5; y += 0.2) {
    cuad([16.32, y - 0.006, F1 + 0.2], [16.32, y - 0.006, D - 0.1], [16.32, y + 0.006, D - 0.1], [16.32, y + 0.006, F1 + 0.2], 'metal', 0x50545a);
  }

  // ---------- GATEHOUSE behind the railing ----------
  const gx0 = 10.6, gx1 = 14.3, gz0 = 1.6, gz1 = 11.5;
  caja(gx0, gx1, 0, 2.95, gz0, gz1, 'ladrillo', BR2);
  caja(gx0 - 0.15, gx1 + 0.3, 2.95, 3.13, gz0 - 0.15, gz1 + 0.15, 'concreto', 0xc9c5ba);
  caja(gx1, gx1 + 0.08, 0.06, 2.8, 1.8, 4.5, 'liso', WHITE);
  ventana('der', 2.0, 3.1, 0.15, 2.5, gx1 + 0.08, {vidrio: 0x86a09c, marco: 0xb9c2be, nx: 2, ny: 2});
  ventana('der', 3.25, 4.3, 0.15, 2.5, gx1 + 0.08, {vidrio: 0x86a09c, marco: 0xb9c2be, nx: 2, ny: 2});
  caja(gx1, gx1 + 0.18, 1.35, 1.95, 4.75, 5.2, 'metal', 0xb8bab6);
  ventana('der', 8.2, 10.2, 1.1, 2.3, gx1, {vidrio: 0x5d6f78, marco: 0x2a2c2e, nx: 3});
  ventana('frente', 11.4, 13.4, 1.1, 2.4, gz0, {vidrio: 0x5d6f78, marco: 0x2a2c2e, nx: 3});
  ventana('izq', 4, 6, 1.1, 2.4, gx0, {vidrio: 0x5d6f78, marco: 0x2a2c2e, nx: 3});
  caja(13.7, 13.95, 3.13, 3.45, 6.4, 6.65, 'liso', 0xe07a28);

  // ---------- LOW PAVILION at the back of the lot ----------
  const px0 = 0.25, px1 = 16.2, pz0 = 41, pz1 = 54.05, zm = 47.5, e = 3.7, r = 5.3;
  caja(px0, px1, 0, e, pz0, pz1, 'ladrillo', BR2);
  caja(px0, px1, e - 0.3, e, pz0 - 0.08, pz0, 'concreto', 0xc4bfb2);
  const zf = pz0 - 0.4, ye = e - (r - e) * 0.4 / (zm - pz0);
  inclinado(px0, px1, ye, zf, r, zm, 'metal', GREY);
  inclinado(px0, px1, e, pz1, r, zm, 'metal', 0x7f807d);
  caja(px0, px1, r - 0.06, r + 0.06, zm - 0.12, zm + 0.12, 'metal', 0x6f706d);
  for (const x of [px0, px1]) {
    cuad([x, e, pz0], [x, r, zm], [x, e, pz1], [x, e, zm], 'ladrillo', BR2);
  }
  rejilla(0.7, 15.9, 0.1, 3.2, 6, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) {
      ventana('frente', a0, a1, y0, y1, pz0, {vidrio: 0x5a6f7a, marco: 0x2b2d30, nx: 2, ny: 2});
    } else {
      ventana('frente', a0, a1, 1.0, y1, pz0, {vidrio: 0x6b818c, marco: 0xd0d0ca, nx: 3, ny: 2});
    }
  }, {margenX: 0.35, margenY: 0});
}
