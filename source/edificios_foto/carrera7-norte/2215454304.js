export const medidas = { ancho: 5.3, fondo: 19.1, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb98d6c, BR2 = 0xa8785a, BLOQUE = 0xa8613f, CON = 0xa39c8e, CON2 = 0x8d887d;
  const GRIS = 0x98a2b0, GRIS2 = 0x868f9d, OSC = 0x23262a, SOF = 0xb5aa94;
  const ZB = 18.62;
  // lot edges (slightly oblique side walls)
  const L = z => 0.46 - 0.4 * z / 19.1;
  const R = z => 4.74 + 0.5 * z / 18.7;
  const roofY = x => 8.88 - 0.085 * x;

  // closed volume following the oblique lot edges
  function prisma(z0, z1, y0, yl, yr, mf, cf, ml, cl, mr, cr, mb, cb) {
    const a = L(z0), b = R(z0), c = L(z1), d = R(z1);
    cuad([a, y0, z0], [b, y0, z0], [b, yr, z0], [a, yl, z0], mf, cf);
    cuad([d, y0, z1], [c, y0, z1], [c, yl, z1], [d, yr, z1], mb, cb);
    cuad([c, y0, z1], [a, y0, z0], [a, yl, z0], [c, yl, z1], ml, cl);
    cuad([b, y0, z0], [d, y0, z1], [d, yr, z1], [b, yr, z0], mr, cr);
    cuad([a, yl, z0], [b, yr, z0], [d, yr, z1], [c, yl, z1], 'concreto', CON2);
  }

  // ---------- GROUND FLOOR ----------
  prisma(0.2, ZB, 0, 3.62, 3.62, 'concreto', CON, 'ladrillo', BR2, 'concreto', 0x8b8375, 'ladrillo', BLOQUE);
  caja(0.46, 0.7, 0, 3.62, 0, 0.35, 'concreto', CON);
  caja(4.4, 4.74, 0, 3.62, 0, 0.35, 'concreto', CON);
  caja(0.7, 4.4, 3.38, 3.62, 0.0, 0.3, 'metal', 0x6d737a);
  caja(0.7, 4.4, 0, 0.06, 0.1, 0.25, 'metal', 0x3a3d40);

  // four-leaf metal gate
  const d0 = 0.72, dw = 0.915;
  for (let i = 0; i < 4; i++) {
    const a = d0 + i * dw + 0.012, b = d0 + (i + 1) * dw - 0.012;
    caja(a, b, 0.06, 3.38, 0.12, 0.22, 'liso', GRIS);
    caja(a, a + 0.07, 0.06, 3.38, 0.09, 0.13, 'liso', GRIS2);
    caja(b - 0.07, b, 0.06, 3.38, 0.09, 0.13, 'liso', GRIS2);
    caja(a + 0.07, b - 0.07, 3.3, 3.38, 0.09, 0.13, 'liso', GRIS2);
    // dark mesh vents in two rows
    ventana('frente', a + 0.09, b - 0.09, 2.82, 3.28, 0.12,
      { vidrio: OSC, marco: GRIS, grosor: 0.04, saliente: 0.03, nx: 1, ny: 2 });
    // horizontal panel joints
    for (let k = 1; k <= 7; k++) {
      const y = 0.06 + k * 0.345;
      caja(a + 0.07, b - 0.07, y, y + 0.022, 0.1, 0.13, 'liso', 0x4d545e);
      pano('frente', a + 0.07, b - 0.07, y + 0.022, y + 0.045, 0.115, 'liso', 0xb0b9c5);
    }
  }
  caja(2.62, 2.66, 1.2, 1.42, 0.04, 0.12, 'metal', 0xc9ccd0);
  caja(2.68, 2.84, 1.0, 1.14, 0.09, 0.12, 'metal', 0xb0b6be);
  // letter / meter box and house number
  caja(4.46, 4.72, 1.3, 1.62, -0.14, 0.0, 'metal', 0x9aa3ad);
  pano('frente', 4.5, 4.68, 1.36, 1.56, -0.145, 'liso', 0xc3cad2);
  aviso('frente', 4.5, 4.66, 2.72, 2.82, -0.01, '58', { fondo: 0x3f6b62, tinta: 0xffffff });

  // ---------- SECOND FLOOR: recessed wall, projecting brick loggia ----------
  prisma(0.9, ZB, 3.62, 6.15, 6.15, 'ladrillo', BR, 'ladrillo', BR2, 'ladrillo', BR, 'ladrillo', BLOQUE);
  caja(0.46, 4.74, 3.5, 3.68, -0.5, 0.95, 'concreto', CON2);
  // parapet
  caja(0.46, 4.74, 3.68, 4.52, -0.5, -0.34, 'ladrillo', BR);
  caja(0.46, 0.62, 3.68, 4.52, -0.34, 0.95, 'ladrillo', BR);
  caja(4.58, 4.74, 3.68, 4.52, -0.34, 0.95, 'ladrillo', BR);
  caja(0.46, 4.74, 4.5, 4.55, -0.52, -0.32, 'ladrillo', 0xc49a7a);
  // soldier-course band
  caja(0.46, 4.74, 3.48, 3.72, -0.53, -0.48, 'liso', 0xb98a68);
  for (let i = 0; i < 42; i++) {
    const x = 0.47 + i * 0.1015;
    pano('frente', x, x + 0.08, 3.49, 3.71, -0.535, 'liso', i % 3 === 0 ? 0xa9775a : (i % 3 === 1 ? 0xc19572 : 0xb58563));
  }
  // corner piers
  caja(0.46, 0.98, 4.52, 6.15, -0.5, 0.92, 'ladrillo', BR);
  caja(4.36, 4.74, 4.52, 6.15, -0.5, -0.1, 'ladrillo', BR);
  caja(4.2, 4.5, 3.68, 6.15, 0.55, 0.92, 'concreto', CON);
  // big dark opening in the recessed wall
  ventana('frente', 1.4, 3.95, 4.3, 5.75, 0.9,
    { vidrio: 0x35342f, marco: 0x8f6b52, grosor: 0.06, saliente: 0.04 });
  caja(1.46, 1.62, 4.36, 5.3, 0.84, 0.9, 'liso', 0xb9b6b0);

  // ---------- SLAB OVER SECOND FLOOR ----------
  caja(0.46, 4.74, 6.15, 6.36, -0.78, 1.0, 'concreto', CON);
  pano('frente', 0.46, 4.74, 6.29, 6.36, -0.785, 'concreto', 0x807b70);
  caja(0.5, 4.7, 6.13, 6.155, -0.74, 0.88, 'liso', SOF);
  for (const x of [1.5, 3.4]) caja(x, x + 0.16, 6.1, 6.135, 0.0, 0.16, 'liso', 0xf0eee6);
  prisma(0.95, ZB, 6.15, 6.36, 6.36, 'concreto', CON, 'concreto', CON, 'concreto', CON, 'concreto', CON);

  // right side openings, second floor
  for (const z of [4.2, 9.0, 13.6]) {
    ventana('der', z, z + 2.2, 4.6, 5.8, R(z + 1.1),
      { vidrio: 0x2f3335, marco: 0x6b5a4c, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1 });
  }

  // ---------- THIRD FLOOR: open terrace, columns ----------
  const zc = [-0.1, 3.6, 7.8, 12.4];
  for (const z of zc) {
    const xr = R(z) - 0.32, xl = L(z) + 0.02;
    caja(xr, xr + 0.3, 6.34, roofY(xr + 0.3) - 0.04, z, z + 0.32, 'concreto', CON);
    caja(xl, xl + 0.3, 6.34, roofY(xl + 0.3) - 0.04, z, z + 0.32, 'concreto', CON);
  }
  caja(4.12, 4.36, 6.34, roofY(4.36) - 0.04, 1.5, 1.75, 'concreto', CON2);
  // left party wall
  cuad([L(0.2), 6.34, 0.2], [L(13), 6.34, 13], [L(13), roofY(0.3), 13], [L(0.2), roofY(0.45), 0.2], 'ladrillo', BR2);
  // unfinished clay-block infill on the right side
  for (let i = 0; i < 3; i++) {
    const z0 = zc[i] + 0.32, z1 = zc[i + 1], h = i === 0 ? 6.75 : 7.5;
    const o = 0.03, t = 0.15;
    cuad([R(z0) - o, 6.34, z0], [R(z1) - o, 6.34, z1], [R(z1) - o, h, z1], [R(z0) - o, h, z0], 'ladrillo', BLOQUE);
    cuad([R(z0) - o - t, 6.34, z0], [R(z1) - o - t, 6.34, z1], [R(z1) - o - t, h, z1], [R(z0) - o - t, h, z0], 'ladrillo', BLOQUE);
    cuad([R(z0) - o, h, z0], [R(z1) - o, h, z1], [R(z1) - o - t, h, z1], [R(z0) - o - t, h, z0], 'ladrillo', BLOQUE);
  }
  // timber rails near the right front corner
  for (const y of [6.95, 7.2]) caja(4.52, 4.58, y, y + 0.07, 0.2, 3.62, 'liso', 0x75604a);
  // enclosed rear room
  prisma(12.7, ZB, 6.34, roofY(0.15) - 0.03, roofY(5.15) - 0.03,
    'ladrillo', BLOQUE, 'ladrillo', BR2, 'ladrillo', BLOQUE, 'ladrillo', BLOQUE);
  ventana('der', 14.6, 16.4, 7.2, 8.1, R(15.5), { vidrio: 0x30363a, marco: 0x55585a, saliente: 0.05, nx: 2 });

  // exposed rebar and small frame on the slab edge
  for (const x of [0.9, 1.65, 2.35, 3.1, 3.75]) {
    caja(x, x + 0.03, 6.34, 7.05 + (x > 2 ? 0.12 : 0), -0.5, -0.47, 'metal', 0x5c4a3e);
  }
  for (let i = 0; i < 4; i++) caja(0.82 + i * 0.05, 0.84 + i * 0.05, 6.34, 7.9, -0.12, -0.1, 'metal', 0x6e5140);
  baranda('frente', 1.0, 1.6, 6.36, -0.4, { alto: 0.3, color: 0x4d5a50, cada: 0.3 });

  // ---------- CORRUGATED METAL ROOF ----------
  const n = 44, zf = -1.25, zr = 18.66;
  for (let i = 0; i < n; i++) {
    const u0 = i / n, u1 = (i + 1) / n;
    const f0 = L(zf) + (R(zf) - L(zf)) * u0, f1 = L(zf) + (R(zf) - L(zf)) * u1;
    const b0 = L(zr) + (R(zr) - L(zr)) * u0, b1 = L(zr) + (R(zr) - L(zr)) * u1;
    const h0 = i % 2 ? 0.05 : 0, h1 = i % 2 ? 0 : 0.05;
    cuad([f0, roofY(f0) + h0, zf], [f1, roofY(f1) + h1, zf],
         [b1, roofY(b1) + h1, zr], [b0, roofY(b0) + h0, zr], 'metal', i % 2 ? 0x74777a : 0x63666a);
  }
  // cross beams under the sheets
  for (const z of [-1.15, -0.02, 1.8, 3.7, 5.8, 7.9, 10.2, 12.5]) {
    const a = L(z) + 0.01, b = R(z) - 0.01;
    for (const dz of [0, 0.08]) {
      cuad([a, roofY(a) - 0.14, z + dz], [b, roofY(b) - 0.14, z + dz],
           [b, roofY(b) + 0.01, z + dz], [a, roofY(a) + 0.01, z + dz], 'metal', 0x3b3a39);
    }
    cuad([a, roofY(a) - 0.14, z], [b, roofY(b) - 0.14, z],
         [b, roofY(b) - 0.14, z + 0.08], [a, roofY(a) - 0.14, z + 0.08], 'metal', 0x3b3a39);
  }
  // longitudinal purlins
  for (const x of [0.6, 1.95, 3.3, 4.6]) {
    caja(x, x + 0.06, roofY(x) - 0.12, roofY(x) + 0.005, -1.2, 12.7, 'metal', 0x45423f);
  }
}
