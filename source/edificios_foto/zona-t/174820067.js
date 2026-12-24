export const medidas = { ancho: 17.4, fondo: 71.8, alto: 39.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c7d58, BR2 = 0x8a6d4b, DK = 0x2b2d31, DK2 = 0x1b1c1f, GL = 0xaab3b9, GD = 0x59646b, RF = 0x77756f;
  const Y0 = 5.2, FL = 3.4, GH = 3.05, N = 9, YB = 4.1, YT = 37, YR = 36.3, YG = 35.55;

  // Long glazed side: dark backing, 9 rows of glass, dark floor bands, brick frame on top
  function lado(cara, wall, z0, z1, n) {
    const s = cara === 'izq' ? -1 : 1;
    const slab = (d0, d1, y0, y1, a, b, m, c) => {
      const u = wall + s * d0, v = wall + s * d1;
      caja(Math.min(u, v), Math.max(u, v), y0, y1, a, b, m, c);
    };
    pano(cara, z0, z1, YB, YG, wall + s * 0.02, 'liso', DK);
    for (let i = 0; i < N; i++) {
      const y = Y0 + i * FL;
      ventana(cara, z0 + 0.25, z1 - 0.05, y, y + GH, wall + s * 0.03,
        { vidrio: GL, marco: 0x4a4e53, grosor: 0.05, saliente: 0.03, nx: n, ny: 1 });
      slab(0, 0.09, y + GH, y + FL, z0, z1, 'metal', DK);
    }
    slab(0, 0.08, Y0 - 0.25, Y0, z0, z1, 'metal', DK);
    slab(0, 0.12, YG, YT, z0, z1, 'ladrillo', BR);
  }

  // ================= FRONT TOWER =================
  const zf = x => 1.01 - x / 17.4;
  const XR = 17.3;
  // ground floor, recessed under the brick front
  caja(0.12, 15.3, 0, YB, 2.3, 26.1, 'liso', DK);
  caja(15.3, 17.18, 0, YB, 4.2, 13.9, 'liso', DK2);
  caja(15.3, 15.7, 0, YB, 13.9, 26.1, 'liso', DK);
  // upper body
  caja(0.12, 15.7, YB, YR, 1.5, 26.1, 'ladrillo', BR);
  caja(15.7, 17.18, YB, YR, 1.5, 13.9, 'ladrillo', BR);
  techo(0.3, 15.6, 1.6, 26, YR + 0.02, 'concreto', RF);
  // brick front slab
  caja(0, XR, YB, YT, 1.0, 1.5, 'ladrillo', BR);
  // slightly oblique brick front with the recessed vertical window strip
  const sx0 = 6.9, sx1 = 15.2, sy0 = Y0, sy1 = 35.75;
  const fr = (a, b, y0, y1) => cuad([a, y0, zf(a)], [b, y0, zf(b)], [b, y1, zf(b)], [a, y1, zf(a)], 'ladrillo', BR);
  fr(0, sx0, YB, YT);
  fr(sx1, XR, YB, YT);
  fr(sx0, sx1, YB, sy0);
  fr(sx0, sx1, sy1, YT);
  // reveals
  cuad([sx0, sy0, zf(sx0)], [sx0, sy0, 1], [sx0, sy1, 1], [sx0, sy1, zf(sx0)], 'ladrillo', BR2);
  cuad([sx1, sy0, zf(sx1)], [sx1, sy0, 1], [sx1, sy1, 1], [sx1, sy1, zf(sx1)], 'ladrillo', BR2);
  cuad([sx0, sy0, zf(sx0)], [sx1, sy0, zf(sx1)], [sx1, sy0, 1], [sx0, sy0, 1], 'ladrillo', BR2);
  cuad([sx0, sy1, zf(sx0)], [sx1, sy1, zf(sx1)], [sx1, sy1, 1], [sx0, sy1, 1], 'ladrillo', BR2);
  // right return, coping and soffit
  cuad([XR, YB, zf(XR)], [XR, YB, 1], [XR, YT, 1], [XR, YT, zf(XR)], 'ladrillo', BR);
  cuad([0, YT, zf(0)], [XR, YT, zf(XR)], [XR, YT, 1.02], [0, YT, 1.02], 'ladrillo', BR2);
  cuad([0, YB, zf(0)], [XR, YB, zf(XR)], [XR, YB, 4.2], [0, YB, 4.2], 'liso', DK);
  // front strip: 9 storeys x 5 panes
  pano('frente', sx0, sx1, sy0, sy1, 0.98, 'liso', DK);
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * FL;
    ventana('frente', sx0 + 0.03, sx1 - 0.03, y + 0.03, y + GH, 0.97,
      { vidrio: GL, marco: 0x33363a, grosor: 0.05, saliente: 0.05, nx: 5, ny: 1 });
    if (i < N - 1) caja(sx0, sx1, y + GH, y + FL, 0.86, 1.0, 'metal', DK);
  }
  // long sides
  lado('izq', 0.12, 1.5, 25.6, 15);
  lado('der', 17.18, 1.5, 13.4, 7);
  lado('der', 15.7, 13.9, 25.6, 7);
  // rear brick fins and parapets
  caja(0, 0.5, YB, YT, 25.6, 26.1, 'ladrillo', BR);
  caja(15.4, 15.8, YB, YT, 25.6, 26.1, 'ladrillo', BR);
  caja(16.9, 17.3, YB, YT, 13.4, 13.9, 'ladrillo', BR);
  caja(0.12, 0.4, YR, YT, 1.5, 25.6, 'ladrillo', BR);
  caja(16.9, 17.18, YR, YT, 1.5, 13.4, 'ladrillo', BR);
  caja(15.42, 15.7, YR, YT, 13.9, 25.6, 'ladrillo', BR);
  caja(15.42, 16.9, YR, YT, 13.6, 13.9, 'ladrillo', BR);
  caja(0.5, 15.4, YR, YT, 25.8, 26.1, 'ladrillo', BR);
  // rooftop plant
  caja(3, 12.5, YR, 38.7, 8.5, 24.2, 'metal', 0x3a3d42);
  caja(2.8, 12.7, 38.7, 38.85, 8.3, 24.4, 'metal', DK);
  for (let i = 0; i < 9; i++) pano('izq', 9 + i * 1.65, 10.4 + i * 1.65, 37.1, 38.5, 2.98, 'metal', 0x2c2f33);
  caja(13.3, 14.6, YR, 37.5, 11, 13, 'metal', 0x85888a);

  // front ground floor: shopfront
  ventana('frente', 3.1, 9.3, 0.25, 3.6, 2.3, { vidrio: GD, marco: DK2, nx: 4, ny: 1 });
  ventana('frente', 9.4, 11.4, 0.05, 3.6, 2.3, { vidrio: GD, marco: DK2, nx: 2, ny: 1 });
  ventana('frente', 11.5, 14.1, 0.25, 3.6, 2.3, { vidrio: GD, marco: DK2, nx: 2, ny: 1 });
  ventana('frente', 15.5, 17.0, 0.05, 2.9, 4.2, { vidrio: GD, marco: DK2, nx: 2, ny: 1 });
  for (let k = 1; k < 4; k++) pano('frente', 0.12, 3.0, k * 0.98, k * 0.98 + 0.03, 2.285, 'liso', 0x141517);
  // left ground floor: dark panels, glazed entrance
  for (let k = 1; k < 5; k++) {
    pano('izq', 2.3, 7.0, k * 0.98, k * 0.98 + 0.03, 0.095, 'liso', 0x141517);
    pano('izq', 10.6, 26.0, k * 0.98, k * 0.98 + 0.03, 0.095, 'liso', 0x141517);
  }
  for (let z = 3.9; z < 25.5; z += 1.65) if (z < 7 || z > 10.6) pano('izq', z, z + 0.03, 0, 4.9, 0.09, 'liso', 0x141517);
  ventana('izq', 7.1, 10.5, 0.05, 3.3, 0.11, { vidrio: GD, marco: DK2, saliente: 0.05, nx: 4, ny: 1 });
  ventana('izq', 14.0, 18.8, 0.6, 3.3, 0.09, { vidrio: GD, marco: DK2, saliente: 0.05, nx: 3, ny: 1 });
  ventana('der', 15.5, 24.5, 0.6, 3.3, 15.7, { vidrio: GD, marco: DK2, nx: 6, ny: 1 });
  // service doors at the back, clear of the link
  pano('fondo', 10, 11.2, 0, 2.3, 26.12 - 0.01, 'metal', 0x4b4e52);
  pano('fondo', 12.5, 14.3, 0, 2.6, 26.11, 'metal', 0x4b4e52);

  // ================= LOW LINK =================
  caja(0.75, 7.6, 0, 5.3, 26.1, 42.5, 'liso', DK);
  caja(0.62, 7.7, 5.3, 6.0, 27.0, 41.5, 'metal', DK);
  caja(1.2, 7.7, 5.3, 6.0, 26.1, 42.5, 'metal', DK);
  techo(1.3, 7.6, 26.2, 42.4, 6.02, 'concreto', RF);
  for (let i = 0; i < 12; i++) {
    const a = 27.05 + i * 1.2;
    ventana('izq', a + 0.16, a + 1.14, 0.3, 5.2, 0.75, { vidrio: GL, marco: DK, grosor: 0.05, saliente: 0.05 });
    caja(0.62, 0.78, 0, 5.3, a, a + 0.12, 'liso', 0xc9c9c3);
    ventana('der', a + 0.16, a + 1.14, 0.9, 5.0, 7.6, { vidrio: GL, marco: DK, grosor: 0.05, saliente: 0.05 });
  }

  // ================= REAR TOWER =================
  const L = 0.24, R = 7.56, ZA = 42.5, ZB = 71.8;
  caja(L, R, 0, YB, ZA, 70.2, 'liso', DK);
  caja(L, R, YB, YR, ZA, 71.3, 'ladrillo', BR);
  techo(0.5, 7.3, ZA + 0.3, 71.2, YR + 0.02, 'concreto', RF);
  // blank brick wall facing the front tower
  caja(0.12, 7.68, 0, YT, ZA, 43.0, 'ladrillo', BR);
  // brick face to the rear street, with its single recessed window strip
  const bx0 = 4.2, bx1 = 6.4;
  caja(0.12, bx0, YB, YT, 71.2, ZB, 'ladrillo', BR);
  caja(bx1, 7.68, YB, YT, 71.2, ZB, 'ladrillo', BR);
  caja(bx0, bx1, YB, sy0, 71.2, ZB, 'ladrillo', BR);
  caja(bx0, bx1, sy1, YT, 71.2, ZB, 'ladrillo', BR);
  cuad([bx0, sy1, 71.3], [bx1, sy1, 71.3], [bx1, sy1, ZB], [bx0, sy1, ZB], 'ladrillo', BR2);
  cuad([0.12, YB, 70.2], [7.68, YB, 70.2], [7.68, YB, ZB], [0.12, YB, ZB], 'liso', DK);
  pano('fondo', bx0, bx1, sy0, sy1, 71.32, 'liso', DK);
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * FL;
    ventana('fondo', bx0 + 0.03, bx1 - 0.03, y + 0.03, y + GH, 71.33,
      { vidrio: GL, marco: 0x33363a, grosor: 0.05, saliente: 0.05 });
    if (i < N - 1) caja(bx0, bx1, y + GH, y + FL, 71.3, 71.45, 'metal', DK);
  }
  lado('izq', L, 43.0, 71.2, 17);
  lado('der', R, 43.0, 71.2, 17);
  caja(L, 0.5, YR, YT, 43.0, 71.2, 'ladrillo', BR);
  caja(7.3, R, YR, YT, 43.0, 71.2, 'ladrillo', BR);
  // rooftop plant
  caja(1.7, 7.0, YR, 39.8, 43.6, 53.5, 'metal', 0x3a3d42);
  caja(2.2, 6.6, YR, 38.2, 53.5, 63, 'metal', 0x44484d);
  caja(0.8, 1.5, YR, 38.1, 44.2, 44.9, 'metal', 0x55595d);
  caja(0.8, 1.5, YR, 38.1, 45.5, 46.2, 'metal', 0x55595d);
  // rear street shopfront
  ventana('fondo', 1.5, 7.2, 0.3, 3.6, 70.2, { vidrio: GD, marco: DK2, nx: 4, ny: 1 });
  // left ground floor: entrances and dark panels
  ventana('izq', 61.5, 67.5, 0.05, 3.3, L, { vidrio: GD, marco: DK2, saliente: 0.05, nx: 5, ny: 1 });
  ventana('izq', 52.0, 58.5, 0.05, 3.3, L, { vidrio: GD, marco: DK2, saliente: 0.05, nx: 4, ny: 1 });
  caja(0.14, L, 0, YB, 59.6, 60.2, 'liso', DK2);
  caja(0.14, L, 0, YB, 50.4, 51.0, 'liso', DK2);
  for (let k = 1; k < 4; k++) {
    pano('izq', 67.7, 70.2, k * 0.98, k * 0.98 + 0.03, L - 0.02, 'liso', 0x141517);
    pano('izq', 43.0, 50.4, k * 0.98, k * 0.98 + 0.03, L - 0.02, 'liso', 0x141517);
  }
  ventana('der', 46, 68, 0.8, 3.3, R, { vidrio: GD, marco: DK2, nx: 12, ny: 1 });
}
