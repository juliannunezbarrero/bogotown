export const medidas = { ancho: 13.6, fondo: 17.3, alto: 9.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8a5a45, BR2 = 0x74493a, TEJA = 0x8c4a38, TEJA2 = 0x6f382b;
  const NEGRO = 0x1c1d1f, TOLDO = 0x35373a, TOLDO2 = 0x4b4c4e, BLANCO = 0xe4e2dc;
  const ZF = 5.2, ZB = 16.6, XM = 5.95, XR = 13.6;
  const ZR = 10.9, PEND = 0.6;
  const yr = z => 6.2 + PEND * (z <= ZR ? z - ZF : ZB - z);
  const rnd = n => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };

  // ---------- main volumes ----------
  caja(0, XM, 0, 6.5, ZF, 16.9, 'ladrillo', BR);
  caja(XM, XR, 0, 6.2, ZF, ZB, 'ladrillo', BR);

  // left block: parapet and flat roof
  caja(0, XM, 6.5, 6.75, ZF, ZF + 0.25, 'ladrillo', BR2);
  caja(0, XM, 6.5, 6.75, 16.65, 16.9, 'ladrillo', BR2);
  caja(0, 0.25, 6.5, 6.75, ZF + 0.25, 16.65, 'ladrillo', BR2);
  techo(0.25, XM, ZF + 0.25, 16.65, 6.52, 'concreto', 0x77736c);
  caja(2.2, 3.8, 6.5, 6.95, 9.5, 11.3, 'metal', 0x8d9090);

  // ---------- gabled tile roof, right block ----------
  for (const x of [XM, XR - 0.01]) {
    cuad([x, 6.2, ZF], [x, 6.2, ZR], [x, 6.2, ZB], [x, yr(ZR), ZR], 'ladrillo', BR);
  }
  const zA = 4.85, zP = 16.76;
  cuad([XM, yr(zA), zA], [XR, yr(zA), zA], [XR, yr(ZR), ZR], [XM, yr(ZR), ZR], 'liso', TEJA);
  cuad([XM, yr(zP), zP], [XR, yr(zP), zP], [XR, yr(ZR), ZR], [XM, yr(ZR), ZR], 'liso', TEJA);
  for (let i = 0; i < 30; i++) {
    const x = XM + 0.05 + i * 0.25;
    const c = rnd(i) > 0.5 ? TEJA2 : 0x9a5643;
    const e = 0.04;
    cuad([x, yr(zA) + e, zA], [x + 0.11, yr(zA) + e, zA], [x + 0.11, yr(ZR) + e, ZR], [x, yr(ZR) + e, ZR], 'liso', c);
    cuad([x, yr(zP) + e, zP], [x + 0.11, yr(zP) + e, zP], [x + 0.11, yr(ZR) + e, ZR], [x, yr(ZR) + e, ZR], 'liso', c);
  }
  // horizontal tile courses
  for (let j = 1; j < 14; j++) {
    const z = zA + j * 0.43, e = 0.05;
    cuad([XM, yr(z) + e, z], [XR, yr(z) + e, z], [XR, yr(z + 0.06) + e, z + 0.06], [XM, yr(z + 0.06) + e, z + 0.06], 'liso', TEJA2);
  }
  // ridge cap
  caja(XM, XR, yr(ZR) - 0.08, yr(ZR) + 0.12, ZR - 0.14, ZR + 0.14, 'liso', 0x7d4132);
  // raised party-wall verge on the right
  for (const zz of [zA, zP]) {
    const a = 13.36, h = 0.17;
    cuad([a, yr(zz) + h, zz], [XR, yr(zz) + h, zz], [XR, yr(ZR) + h - 0.05, ZR], [a, yr(ZR) + h - 0.05, ZR], 'liso', 0x5d3a30);
    cuad([a, yr(zz), zz], [a, yr(zz) + h, zz], [a, yr(ZR) + h - 0.05, ZR], [a, yr(ZR), ZR], 'liso', 0x4d3129);
    cuad([XR, yr(zz), zz], [XR, yr(zz) + h, zz], [XR, yr(ZR) + h - 0.05, ZR], [XR, yr(ZR), ZR], 'liso', 0x4d3129);
    cuad([a, yr(zz), zz], [XR, yr(zz), zz], [XR, yr(zz) + h, zz], [a, yr(zz) + h, zz], 'liso', 0x4d3129);
  }
  // eaves: gutter and timber
  caja(XM, XR, 5.9, 6.02, 4.85, ZF, 'liso', 0x3a2a24);
  caja(XM, XR, 5.98, 6.1, ZB, 16.74, 'liso', 0x3a2a24);

  // raised tiles above the upper window
  const d0 = 9.75, d1 = 12.95;
  caja(d0, d1, 5.98, 6.32, 4.74, ZF, 'liso', 0x3d2921);
  cuad([d0 - 0.08, 6.33, 4.66], [d1 + 0.08, 6.33, 4.66], [d1 + 0.08, 7.72, 7.6], [d0 - 0.08, 7.72, 7.6], 'liso', 0x85452f);
  for (let i = 0; i < 13; i++) {
    const x = d0 + i * 0.25;
    cuad([x, 6.37, 4.66], [x + 0.11, 6.37, 4.66], [x + 0.11, 7.76, 7.6], [x, 7.76, 7.6], 'liso', TEJA2);
  }
  for (const x of [d0, d1]) {
    cuad([x, 5.99, 4.85], [x, 6.33, 4.74], [x, 7.7, 7.58], [x, 7.6, 7.58], 'liso', 0x5d3a30);
  }

  // chimney
  caja(7.65, 8.4, 6.1, 8.0, 5.55, 6.3, 'ladrillo', BR2);
  caja(7.57, 8.48, 8.0, 8.14, 5.47, 6.38, 'ladrillo', 0x5f3e33);
  caja(7.8, 8.25, 8.14, 8.35, 5.7, 6.15, 'liso', 0x3b2f2b);

  // ---------- upper floor, front ----------
  ventana('frente', 10.05, 12.6, 4.72, 5.92, ZF, { vidrio: 0x9aa6a8, marco: 0x1f1d1c, grosor: 0.12, saliente: 0.14, nx: 2, ny: 1 });
  for (let k = 0; k < 4; k++) {
    const a = 10.19 + k * 0.57;
    ventana('frente', a, a + 0.54, 4.85, 5.79, ZF - 0.03, { vidrio: 0xa9b3b1, marco: 0xd2cec2, grosor: 0.04, saliente: 0.05, nx: 2, ny: 3 });
  }
  caja(9.95, 12.7, 4.6, 4.72, 5.0, ZF, 'liso', 0x2a2422);
  // brick pilasters and wall lamps
  caja(8.6, 8.85, 4.4, 5.9, 5.08, ZF, 'ladrillo', BR2);
  caja(13.2, 13.6, 4.4, 5.9, 5.08, ZF, 'ladrillo', BR2);
  for (const x of [9.3, 12.95]) {
    caja(x, x + 0.13, 5.25, 5.5, 5.05, ZF, 'metal', NEGRO);
    caja(x + 0.02, x + 0.11, 5.15, 5.25, 5.07, ZF, 'liso', 0xffb066);
  }

  // ---------- ivy ----------
  const VERDES = [0x3c5a28, 0x47682f, 0x2f4a22, 0x557538, 0x38522a];
  let n = 0;
  for (let i = 0; i < 15; i++) {
    for (let j = 0; j < 7; j++) {
      n++;
      const x = 0.05 + i * 0.48, y = 4.25 + j * 0.42;
      const r = rnd(n), s = rnd(n + 500), t = rnd(n + 900);
      const top = i < 2 ? 5.6 : (i < 6 ? 6.6 : (i < 13 ? 7.2 : 6.2));
      if (y > top) continue;
      if (i >= 2 && i < 5 && j === 5) continue; // bare brick coping
      const d = 0.12 + 0.27 * r;
      const c = VERDES[Math.floor(s * 5)];
      const back = y + 0.5 > 6.4 ? 5.75 : ZF + 0.02;
      caja(x, x + 0.52, y, y + 0.36 + 0.16 * t, ZF - d, back, 'liso', c);
      const zf = ZF - d;
      for (let q = 0; q < 3; q++) {
        const u = x + 0.04 + 0.27 * rnd(n * 3 + q), v = y + 0.02 + 0.2 * rnd(n * 5 + q);
        cuad([u, v + 0.1, zf + 0.02], [u + 0.12, v, zf - 0.05], [u + 0.25, v + 0.12, zf + 0.02], [u + 0.13, v + 0.26, zf - 0.07],
          'liso', VERDES[(n + q * 2) % 5]);
      }
    }
  }
  // ivy hanging on the left corner
  for (let j = 0; j < 9; j++) {
    caja(0, 0.3 + 0.25 * rnd(j + 40), 0.1 + j * 0.48, 0.65 + j * 0.48, ZF - 0.12 - 0.2 * rnd(j + 70), ZF + 0.02, 'liso', VERDES[j % 5]);
  }

  // ---------- TAKUMA sign with red torii ----------
  caja(4.6, 7.2, 4.6, 6.2, 4.64, ZF, 'liso', 0x222326);
  aviso('frente', 4.8, 7.0, 4.98, 5.42, 4.62, 'TAKUMA', { fondo: 0x222326, tinta: 0xf0eeea });
  aviso('frente', 5.2, 6.6, 4.74, 4.93, 4.62, 'COCINA · SHOW', { fondo: 0x222326, tinta: 0xc9c6c0 });
  const ROJO = 0xc9302c;
  caja(5.42, 6.38, 5.96, 6.06, 4.6, 4.65, 'liso', ROJO);
  caja(5.55, 6.25, 5.79, 5.86, 4.6, 4.65, 'liso', ROJO);
  caja(5.65, 5.75, 5.5, 5.97, 4.6, 4.65, 'liso', ROJO);
  caja(6.05, 6.15, 5.5, 5.97, 4.6, 4.65, 'liso', ROJO);
  caja(5.86, 5.94, 5.79, 5.97, 4.6, 4.65, 'liso', ROJO);

  // ---------- ground floor, left ----------
  pano('frente', 0, XM, 0, 4.3, ZF - 0.01, 'liso', 0x241f1d);
  // red and cream timber poles
  caja(0.35, 3.0, 0, 1.15, 5.06, ZF, 'liso', 0x7a3d24);
  for (let i = 0; i < 20; i++) {
    const x = 0.38 + i * 0.13;
    caja(x, x + 0.07, 1.1, 2.55 + 0.2 * rnd(i + 20), 5.04, ZF, 'liso', i % 3 === 0 ? 0xd9b48a : (i % 3 === 1 ? 0xa83a26 : 0xc46a45));
  }
  ventana('frente', 3.2, 5.7, 0.3, 2.7, ZF - 0.02, { vidrio: 0x2c3436, marco: NEGRO, nx: 3, ny: 2 });

  // ---------- ground floor, right (covered terrace) ----------
  pano('frente', XM, XR, 0, 4.3, ZF - 0.01, 'liso', 0x211e1d);
  ventana('frente', 6.2, 8.2, 0.25, 2.8, ZF - 0.02, { vidrio: 0x2c3436, marco: NEGRO, nx: 3, ny: 2 });
  ventana('frente', 8.5, 10.3, 0, 2.8, ZF - 0.02, { vidrio: 0x354045, marco: 0x3a2a22, nx: 2, ny: 1 });
  ventana('frente', 10.6, 13.2, 0.25, 2.8, ZF - 0.02, { vidrio: 0x2c3436, marco: NEGRO, nx: 4, ny: 2 });
  caja(XM, XR, 0, 0.06, 0.85, ZF, 'concreto', 0x6e6963);
  // right party wall of the terrace
  caja(13.46, XR, 0, 3.0, 0.85, ZF, 'liso', 0x2a2726);
  cuad([13.58, 2.95, 0.85], [13.58, 2.95, ZF], [13.58, 4.38, ZF], [13.58, 3.05, 0.85], 'liso', 0x2a2726);

  // planters behind the fences
  const planta = (x, z, h, b) => {
    caja(x, x + 0.5, b, b + 0.5, z, z + 0.4, 'liso', 0x2b2a2a);
    caja(x + 0.03, x + 0.47, b + 0.48, h, z + 0.03, z + 0.37, 'liso', VERDES[Math.floor(x * 7) % 5]);
    for (let q = 0; q < 6; q++) {
      const y = b + 0.55 + (h - b - 0.75) * q / 5, s = q % 2 ? 0.14 : -0.14;
      cuad([x + 0.25, y, z + 0.02], [x + 0.25 + s, y + 0.1, z - 0.04], [x + 0.25 + s * 2, y + 0.32, z + 0.02], [x + 0.25 + s * 0.6, y + 0.3, z - 0.03],
        'liso', VERDES[q % 5]);
    }
  };
  planta(3.3, 4.75, 1.9, 0);
  planta(4.7, 4.75, 1.7, 0);
  planta(6.3, 1.1, 1.8, 0.05);
  planta(7.1, 1.1, 2.0, 0.05);
  planta(7.9, 1.1, 1.7, 0.05);
  planta(11.0, 1.1, 1.9, 0.05);
  planta(11.9, 1.1, 1.6, 0.05);
  planta(12.7, 1.1, 2.0, 0.05);

  // ---------- black fences and posts ----------
  const ZV = 0.8, ZL = 4.55;
  baranda('frente', 0.05, 5.9, 0, ZL, { alto: 2.6, color: NEGRO, cada: 0.15 });
  baranda('frente', XM + 0.05, 13.5, 0, ZV, { alto: 2.6, color: NEGRO, cada: 0.15 });
  baranda('izq', ZV, ZL, 0, XM + 0.05, { alto: 2.6, color: NEGRO, cada: 0.17 });
  for (const y of [0.12, 1.2, 2.2]) {
    caja(0.05, 5.9, y, y + 0.05, ZL - 0.02, ZL + 0.03, 'metal', NEGRO);
    caja(XM + 0.05, 13.5, y, y + 0.05, ZV - 0.02, ZV + 0.03, 'metal', NEGRO);
  }
  for (const x of [0.02, 1.95, 3.9, 5.8]) caja(x, x + 0.1, 0, 3.4, ZL - 0.03, ZL + 0.07, 'metal', NEGRO);
  for (const x of [6.0, 8.3, 10.3, 11.9, 13.48]) caja(x, x + 0.1, 0, 3.05, ZV - 0.03, ZV + 0.07, 'metal', NEGRO);

  // ---------- awnings ----------
  // left
  const LZ = 3.75, RZ = 0.45, YT = 4.4, YE = 3.0;
  cuad([0, YE, LZ], [5.9, YE, LZ], [5.9, YT, ZF], [0, YT, ZF], 'liso', TOLDO);
  for (const x of [0.01, 5.89]) cuad([x, YE - 0.02, LZ], [x, YE - 0.02, ZF], [x, YT, ZF], [x, YE, LZ], 'liso', 0x2a2b2d);
  caja(0, 5.9, YE - 0.3, YE, LZ - 0.04, LZ, 'liso', NEGRO);
  caja(0, 5.9, YE - 0.03, YE + 0.05, LZ - 0.07, LZ + 0.02, 'liso', BLANCO);
  aviso('frente', 2.0, 3.9, YE - 0.27, YE - 0.05, LZ - 0.06, 'takuma  COCINA · SHOW', { fondo: NEGRO, tinta: 0xf0eeea });
  // right, over the terrace
  cuad([XM, YE, RZ], [XR, YE, RZ], [XR, YT, ZF], [XM, YT, ZF], 'liso', TOLDO2);
  cuad([XM, YE - 0.02, RZ], [XM, YE - 0.02, ZF], [XM, YT, ZF], [XM, YE, RZ], 'liso', 0x2a2b2d);
  caja(XM, XR, YE - 0.3, YE, RZ - 0.04, RZ, 'liso', NEGRO);
  caja(XM, XR, YE - 0.03, YE + 0.05, RZ - 0.07, RZ + 0.02, 'liso', BLANCO);
  aviso('frente', 8.2, 10.9, YE - 0.25, YE - 0.07, RZ - 0.06, 'TAKUMA COCINA SHOW', { fondo: NEGRO, tinta: 0xd8d5cf });
  // fabric seams, dark overlap between awnings, support beams
  const costura = (x, w, z0, c) =>
    cuad([x, YE + 0.03, z0], [x + w, YE + 0.03, z0], [x + w, YT + 0.03, ZF], [x, YT + 0.03, ZF], 'liso', c);
  for (const x of [1.45, 2.95, 4.4]) costura(x, 0.04, LZ, 0x27282a);
  for (const x of [7.9, 9.8, 11.7]) costura(x, 0.04, RZ, 0x3b3c3e);
  costura(XM, 0.3, RZ, 0x2a2b2d);
  costura(13.3, 0.3, RZ, 0x2a2b2d);
  caja(XM, XR, 2.88, 3.0, RZ, ZV + 0.08, 'metal', NEGRO);
  caja(0, 5.9, 2.88, 3.0, LZ, ZL + 0.08, 'metal', NEGRO);
  caja(0, XR, YT - 0.04, YT + 0.08, ZF - 0.1, ZF, 'metal', 0x55565a);

  // ---------- back ----------
  const MB = { vidrio: 0x7f8d92, marco: 0xd2cec2, nx: 3, ny: 2 };
  ventana('fondo', 0.9, 2.5, 3.9, 5.2, 16.9, MB);
  ventana('fondo', 3.5, 5.1, 3.9, 5.2, 16.9, MB);
  ventana('fondo', 0.9, 2.5, 1.0, 2.3, 16.9, MB);
  caja(3.8, 4.8, 0, 2.2, 16.88, 16.95, 'liso', 0x4a3026);
  for (const x of [6.8, 9.1, 11.4]) {
    ventana('fondo', x, x + 1.5, 3.9, 5.2, ZB, MB);
    ventana('fondo', x, x + 1.5, 1.0, 2.3, ZB, MB);
  }
  // concrete band between storeys at the back
  caja(XM, XR, 3.0, 3.2, ZB, ZB + 0.06, 'concreto', 0x9b8f82);
  caja(0, XM, 3.0, 3.2, 16.9, 16.96, 'concreto', 0x9b8f82);
}
