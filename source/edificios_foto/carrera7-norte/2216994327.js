export const medidas = { ancho: 9.3, fondo: 18.2, alto: 11.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xaaa6a6, GRIS2 = 0x8c8989, OSC = 0x353236, BLANCO = 0xd9dbdc;
  const X0 = 0.6, X1 = 9.3, ZF = 1.2, ZB = 1.7, ZT = 13;
  // oblique lot line
  const L = x => (x - 0.6) / 8.7;
  // block whose front follows the oblique lot line
  const prisma = (x0, x1, y0, y1, off, zb, mat, col, colTop) => {
    const a = L(x0) + off, b = L(x1) + off;
    cuad([x0, y0, a], [x1, y0, b], [x1, y1, b], [x0, y1, a], mat, col);
    cuad([x0, y1, a], [x1, y1, b], [x1, y1, zb], [x0, y1, zb], mat, colTop);
    cuad([x0, y0, a], [x0, y1, a], [x0, y1, zb], [x0, y0, zb], mat, col);
    cuad([x1, y0, b], [x1, y1, b], [x1, y1, zb], [x1, y0, zb], mat, col);
  };

  // ---------- MASSING ----------
  caja(X0, X1, 0, 6.6, 3.4, 8, 'concreto', GRIS2);
  caja(0, X1, 0, 6.6, 8, 18.2, 'concreto', GRIS2);
  caja(X0, X1, 0, 0.95, ZB, 3.4, 'concreto', 0x6f6c70);
  caja(X0, X1, 3.55, 6.6, ZB, 3.4, 'ladrillo', 0x8b7d72);
  caja(X0, X1, 6.6, 9.55, ZF, ZT, 'concreto', GRIS);

  // ---------- PLATFORM AND STEPS ----------
  prisma(X0, 5.7, 0, 0.3, 0, ZB, 'concreto', 0x55535a, 0x66646a);
  prisma(X0, 5.7, 0.3, 0.95, 0.06, ZB, 'concreto', 0xc9cacc, 0x74727a);
  prisma(5.7, X1, 0, 0.32, 0, ZB, 'concreto', 0x55535a, 0x67656b);
  prisma(5.7, X1, 0.32, 0.63, 0.3, ZB, 'concreto', 0x5e5b60, 0x6b696f);
  prisma(5.7, X1, 0.63, 0.95, 0.58, ZB, 'concreto', 0x625f64, 0x74727a);

  // ---------- GROUND FLOOR ----------
  caja(X0, 1.25, 0.95, 3.55, ZB, 3.4, 'concreto', GRIS2);
  caja(1.25, 2.0, 0.95, 3.55, 2.15, 3.4, 'liso', 0x3d3638);
  pano('frente', 1.33, 1.92, 0.97, 3.2, 2.13, 'metal', 0x4d4243);
  caja(2.0, 3.2, 0.95, 3.55, ZB, 3.4, 'ladrillo', 0x918d8e);
  caja(8.4, X1, 0.95, 3.55, ZB, 3.4, 'ladrillo', 0x858183);
  // bronze metal door
  caja(3.2, 4.45, 0.95, 3.55, ZB + 0.06, 3.4, 'metal', 0x5d513e);
  caja(3.28, 4.37, 0.98, 3.42, ZB, ZB + 0.08, 'metal', 0x84745a);
  const hojas = [[1.1, 1.75], [2.55, 3.0], [3.08, 3.32]];
  for (const h of hojas) for (let i = 0; i < 2; i++) {
    const a = 3.38 + i * 0.47;
    caja(a, a + 0.4, h[0], h[1], ZB - 0.03, ZB + 0.02, 'metal', 0x92826a);
  }
  for (let i = 0; i < 3; i++) {
    const a = 3.38 + i * 0.3;
    caja(a, a + 0.26, 1.87, 2.43, ZB - 0.03, ZB + 0.02, 'metal', 0x92826a);
  }
  // open shopfront
  pano('frente', 4.45, 8.4, 0.95, 3.55, 3.38, 'liso', 0x2b2627);
  caja(4.45, 8.4, 3.3, 3.55, ZB - 0.04, 2.0, 'metal', 0x75685c);
  caja(4.45, 4.52, 0.95, 3.3, ZB - 0.02, ZB + 0.1, 'metal', 0x6d6152);
  caja(8.33, 8.4, 0.95, 3.3, ZB - 0.02, ZB + 0.1, 'metal', 0x6d6152);
  caja(5.4, 6.55, 0.95, 3.1, 2.9, 3.4, 'liso', 0x4b4341);
  const prod = [0xb5523c, 0xc9a24a, 0xb9b3a4, 0x7c8f58, 0xa8433f, 0x5d7896];
  for (let j = 0; j < 8; j++) {
    const y = 1.02 + j * 0.255;
    caja(5.4, 6.55, y - 0.03, y, 2.8, 2.92, 'metal', 0xb8b2a8);
    for (let i = 0; i < 8; i++)
      pano('frente', 5.43 + i * 0.139, 5.55 + i * 0.139, y, y + 0.17, 2.88, 'liso', prod[(i * 2 + j * 5 + (i >> 1)) % 6]);
  }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++)
    pano('frente', 7.0 + i * 0.21, 7.17 + i * 0.21, 1.9 + j * 0.3, 2.1 + j * 0.3, 3.36, 'liso', prod[(i + j * 3) % 6]);
  caja(4.72, 5.35, 0.95, 2.02, 1.95, 2.35, 'metal', 0xcfd0cd);
  caja(7.65, 8.33, 0.95, 2.0, 1.95, 2.7, 'metal', 0xb9bbba);
  caja(7.62, 8.33, 2.0, 2.06, 1.92, 2.72, 'liso', 0x6b625c);

  // ---------- PILLARS AND POSTERS ----------
  caja(X0, 1.05, 0, 3.85, 0.14, 0.55, 'concreto', 0x89868a);
  caja(8.87, X1, 0, 3.85, 1.0, 1.4, 'concreto', 0x817e84);
  pano('frente', 0.66, 1.0, 2.35, 2.95, 0.12, 'liso', 0x424c8c);
  pano('frente', 0.7, 0.96, 2.45, 2.7, 0.11, 'liso', 0xd6bd58);
  pano('frente', 0.68, 0.98, 1.75, 2.28, 0.12, 'liso', 0xb9bac4);
  pano('frente', 8.91, 9.26, 2.3, 2.9, 0.98, 'liso', 0xc6cfb8);
  pano('frente', 8.95, 9.22, 2.4, 2.65, 0.97, 'liso', 0xc86f7c);
  pano('frente', 8.91, 9.26, 1.75, 2.25, 0.98, 'liso', 0xd5cda9);
  aviso('frente', 8.91, 9.26, 1.95, 2.2, 0.97, 'WOLF', {fondo: 0xd5cda9, tinta: 0x2c2c34});
  pano('frente', 8.9, 9.27, 1.05, 1.65, 0.98, 'liso', 0x3659b5);

  // ---------- CORRUGATED AWNING ----------
  const n = 70, dx = (X1 - X0) / n;
  for (let i = 0; i < n; i++) {
    const a = X0 + i * dx, b = i === n - 1 ? X1 : a + dx;
    const ya = i % 2 ? 0.05 : -0.03, yb = i % 2 ? -0.03 : 0.05;
    cuad([a, 3.86 + ya, L(a) - 0.2], [b, 3.86 + yb, L(b) - 0.2], [b, 4.62 + yb, ZB], [a, 4.62 + ya, ZB],
      'concreto', i % 2 ? 0x7d818a : 0x989ca4);
  }
  cuad([X0, 3.6, L(X0) + 0.12], [X1, 3.6, L(X1) + 0.12], [X1, 3.98, L(X1) + 0.12], [X0, 3.98, L(X0) + 0.12], 'liso', 0x77695f);
  caja(X0, X1, 4.6, 4.7, ZB - 0.08, ZB, 'concreto', 0x77736f);

  // ---------- SUPERMARKET SIGN ----------
  caja(1.0, 8.83, 4.88, 6.3, 1.46, ZB, 'liso', 0x62a8da);
  const CR = 0xb5d0dc;
  pano('frente', 1.2, 6.72, 5.12, 6.14, 1.445, 'liso', CR);
  pano('frente', 1.3, 6.62, 5.02, 6.22, 1.443, 'liso', CR);
  aviso('frente', 2.95, 6.35, 5.86, 6.18, 1.43, 'SUPERMERCADO', {fondo: CR, tinta: 0x5b9fd0});
  aviso('frente', 2.5, 6.6, 5.36, 5.86, 1.43, 'OLIMPICO EXPRESS', {fondo: CR, tinta: 0x2f79b5});
  aviso('frente', 2.55, 6.58, 5.08, 5.34, 1.43, 'DOMICILIOS: 301 106 8635 - 601 938 1108', {fondo: CR, tinta: 0x34658f});
  // basket logo
  cuad([1.55, 5.12, 1.425], [2.2, 5.12, 1.425], [2.36, 5.62, 1.425], [1.4, 5.62, 1.425], 'liso', 0x62b455);
  pano('frente', 1.36, 2.4, 5.6, 5.68, 1.42, 'liso', 0x4b9c48);
  cuad([1.5, 5.68, 1.425], [1.85, 5.68, 1.425], [1.8, 5.95, 1.425], [1.58, 5.9, 1.425], 'liso', 0xd2c94f);
  cuad([1.85, 5.68, 1.425], [2.28, 5.68, 1.425], [2.25, 5.98, 1.425], [1.95, 6.05, 1.425], 'liso', 0x7cc05a);
  for (let i = 0; i < 3; i++)
    pano('frente', 1.65 + i * 0.2, 1.71 + i * 0.2, 5.22, 5.52, 1.415, 'liso', 0xc5dfa9);
  // Postobon
  pano('frente', 6.84, 6.88, 4.88, 6.3, 1.44, 'liso', 0xa9cfe6);
  aviso('frente', 6.95, 8.75, 5.5, 5.95, 1.43, 'POSTOBON', {fondo: 0x62a8da, tinta: 0xe4eef4});
  const arco = t => [7.85 + 0.6 * t, 5.22 + 0.2 * t * t];
  for (let i = 0; i < 8; i++) {
    const p = arco(-1 + i / 4), q = arco(-1 + (i + 1) / 4);
    cuad([p[0], p[1], 1.43], [q[0], q[1], 1.43], [q[0], q[1] + 0.06, 1.43], [p[0], p[1] + 0.06, 1.43], 'liso', 0xe4eef4);
  }
  // small rusty sheet roof above the sign
  for (let i = 0; i < 12; i++) {
    const a = 0.75 + i * 0.14, ya = i % 2 ? 0.03 : 0, yb = i % 2 ? 0 : 0.03;
    cuad([a, 6.34 + ya, 0.7], [a + 0.14, 6.34 + yb, 0.7], [a + 0.14, 6.7 + yb, ZF], [a, 6.7 + ya, ZF],
      'metal', i % 2 ? 0x655653 : 0x7a6a65);
  }

  // ---------- UPPER FACADE ----------
  caja(3.7, 5.57, 8.74, 9.6, ZF - 0.07, ZF + 0.02, 'liso', OSC);
  caja(3.7, 5.57, 6.6, 7.32, ZF - 0.07, ZF + 0.02, 'liso', OSC);
  const V = 0x3b4254, vy0 = 7.36, vy1 = 8.7;
  const cortes = [1.38, 2.0, 3.48, 3.98, 5.45, 6.0, 7.5, 8.0];
  for (let i = 0; i < 7; i++) {
    const angosta = i % 2 === 0;
    if (angosta) {
      ventana('frente', cortes[i], cortes[i + 1], vy0, vy0 + 0.4, ZF, {vidrio: 0x4c5568, marco: BLANCO, grosor: 0.05});
      ventana('frente', cortes[i], cortes[i + 1], vy0 + 0.4, vy1, ZF, {vidrio: i === 4 ? 0x54363a : V, marco: BLANCO, grosor: 0.05});
    } else {
      ventana('frente', cortes[i], cortes[i + 1], vy0, vy1, ZF, {vidrio: V, marco: BLANCO, grosor: 0.05});
    }
  }
  caja(1.32, 8.06, vy0 - 0.06, vy0, ZF - 0.09, ZF + 0.02, 'concreto', 0xb9b6b4);
  // open casement
  cuad([5.5, 7.8, ZF - 0.04], [5.72, 7.8, ZF - 0.38], [5.72, 8.64, ZF - 0.38], [5.5, 8.64, ZF - 0.04], 'vidrio', 0x59647a);
  caja(5.69, 5.74, 7.78, 8.66, ZF - 0.4, ZF - 0.36, 'metal', BLANCO);
  caja(5.48, 5.74, 7.75, 7.79, ZF - 0.4, ZF, 'metal', BLANCO);
  // dark joists under the overhang
  for (const x of [2.8, 3.65, 4.55, 6.4, 7.3, 8.2])
    caja(x, x + 0.22, 6.54, 6.64, ZF - 0.02, ZB, 'liso', OSC);
  caja(5.15, 5.45, 6.3, 6.6, ZF + 0.02, ZB, 'concreto', 0x77747a);

  // ---------- SATELLITE DISH ----------
  caja(8.78, 8.86, 5.1, 6.95, 1.0, 1.08, 'metal', 0xb8b8b8);
  caja(8.78, 8.86, 5.1, 5.18, 1.0, ZB, 'metal', 0xb8b8b8);
  caja(8.78, 8.86, 6.87, 6.95, 0.92, ZF, 'metal', 0xb8b8b8);
  for (let i = 0; i < 12; i += 2) {
    const P = k => [8.82 + 0.43 * Math.cos(k * Math.PI / 6), 6.98 + 0.46 * Math.sin(k * Math.PI / 6), 0.84];
    cuad([8.82, 6.98, 0.94], P(i), P(i + 1), P(i + 2), 'metal', 0x8f949c);
  }

  // ---------- COVERED ROOF TERRACE ----------
  const XR = 5.05, YI = 10.4, YD = 10.6, YR = 11.0, ZC = 8;
  const yt = x => x < XR ? YI + (YR - YI) * (x - X0) / (XR - X0) : YR + (YD - YR) * (x - XR) / (X1 - XR);
  caja(X0, X1, 9.55, 9.62, ZF - 0.04, ZF + 0.14, 'concreto', 0xb5b1ae);
  // enclosed rear part of the terrace
  caja(X0, X1, 9.55, YI - 0.05, ZC, ZT, 'concreto', 0x9f9b99);
  for (const z of [ZC, ZT]) {
    cuad([X0, YI - 0.1, z], [XR, YI - 0.1, z], [XR, YR, z], [X0, YI, z], 'concreto', 0x9f9b99);
    cuad([XR, YI - 0.1, z], [X1, YI - 0.1, z], [X1, YD, z], [XR, YR, z], 'concreto', 0x9f9b99);
  }
  cuad([X1, YI - 0.1, ZC], [X1, YI - 0.1, ZT], [X1, YD, ZT], [X1, YD, ZC], 'ladrillo', 0xa58468);
  // roof: top sheet, soffit and edges
  const ZR = 0.98, ZE = ZT + 0.15, g = 0.07;
  const faldon = (xa, ya, xb, yb) => {
    cuad([xa, ya + g, ZR], [xb, yb + g, ZR], [xb, yb + g, ZE], [xa, ya + g, ZE], 'metal', 0x8b8778);
    cuad([xa, ya, ZR], [xb, yb, ZR], [xb, yb, ZE], [xa, ya, ZE], 'liso', 0xa7a4a6);
    for (const z of [ZR, ZE])
      cuad([xa, ya, z], [xb, yb, z], [xb, yb + g, z], [xa, ya + g, z], 'liso', 0x6d6650);
    for (let k = 1; k < 8; k++) {
      const t = k / 8, x = xa + (xb - xa) * t, y = ya + (yb - ya) * t + g;
      cuad([x, y, ZR], [x, y + 0.025, ZR], [x, y + 0.025, ZE], [x, y, ZE], 'metal', 0x77735f);
    }
  };
  faldon(X0, YI, XR, YR);
  faldon(XR, YR, X1, YD);
  cuad([X0, YI, ZR], [X0, YI + g, ZR], [X0, YI + g, ZE], [X0, YI, ZE], 'liso', 0x6d6650);
  cuad([X1, YD, ZR], [X1, YD + g, ZR], [X1, YD + g, ZE], [X1, YD, ZE], 'liso', 0x6d6650);
  // rafters
  const FIERRO = 0x73737c;
  for (const z of [ZF + 0.05, 3.5, 5.75]) {
    cuad([X0, YI - 0.09, z], [XR, YR - 0.09, z], [XR, YR, z], [X0, YI, z], 'metal', FIERRO);
    cuad([XR, YR - 0.09, z], [X1, YD - 0.09, z], [X1, YD, z], [XR, YR, z], 'metal', FIERRO);
    caja(X0, X0 + 0.09, 9.55, YI, z - 0.04, z + 0.05, 'metal', FIERRO);
    caja(X1 - 0.09, X1, 9.55, YD, z - 0.04, z + 0.05, 'metal', FIERRO);
    caja(XR - 0.05, XR + 0.05, 9.55, YR, z - 0.04, z + 0.05, 'metal', FIERRO);
  }
  // white front frames
  const zf0 = ZF + 0.02, zf1 = ZF + 0.07;
  caja(X0, X1, 10.24, 10.29, zf0, zf1, 'metal', BLANCO);
  for (const x of [0.95, 4.6, 4.9, 5.2, 5.42, 8.7])
    caja(x, x + 0.05, 9.6, x > 4.8 && x < 5.5 ? yt(x) : 10.27, zf0, zf1, 'metal', BLANCO);
  cuad([0.7, 10.24, zf0], [0.76, 10.24, zf0], [1.36, 9.6, zf0], [1.3, 9.6, zf0], 'metal', BLANCO);
  cuad([9.2, 10.24, zf0], [9.14, 10.24, zf0], [8.74, 9.6, zf0], [8.8, 9.6, zf0], 'metal', BLANCO);
  // side frames
  for (const x of [X0 + 0.02, X1 - 0.07]) {
    caja(x, x + 0.05, 10.2, 10.25, ZF, ZC, 'metal', BLANCO);
    for (let k = 1; k < 6; k++)
      caja(x, x + 0.05, 9.55, 10.22, ZF + k * 1.13, ZF + k * 1.13 + 0.05, 'metal', BLANCO);
  }
  // terrace door and window in the enclosed part
  ventana('frente', 1.6, 3.8, 9.68, 10.3, ZC, {vidrio: V, marco: BLANCO, nx: 3});
  ventana('frente', 6.0, 8.4, 9.68, 10.3, ZC, {vidrio: V, marco: BLANCO, nx: 3});

  // ---------- SIDES AND BACK (inferred) ----------
  caja(X1 - 0.03, X1, 6.55, 6.65, ZF, ZT, 'concreto', 0x8f8b8a);
  rejilla(1.2, 8.7, 7.4, 8.8, 3, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, ZT, {vidrio: V, marco: BLANCO, nx: 2}), {margenX: 0.4, margenY: 0});
  rejilla(0.6, 8.7, 4.3, 5.6, 3, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 18.14, {vidrio: V, marco: BLANCO, nx: 2, saliente: 0.06}), {margenX: 0.5, margenY: 0});
  pano('fondo', 1.2, 2.2, 0, 2.2, 18.2, 'metal', 0x6d6254);
  // rear flat roof with parapet
  techo(0.15, 9.15, ZT, 18.05, 6.62, 'concreto', 0x77747a);
  caja(0, X1, 6.6, 7.1, 18.05, 18.2, 'concreto', GRIS2);
  caja(0, 0.15, 6.6, 7.1, 8, 18.05, 'concreto', GRIS2);
  caja(9.15, X1, 6.6, 7.1, ZT, 18.05, 'concreto', GRIS2);
}
