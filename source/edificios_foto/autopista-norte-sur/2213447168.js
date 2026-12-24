export const medidas = { ancho: 24.1, fondo: 9.3, alto: 13.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d3cf, ZOCALO = 0x9b9b97, TEJA = 0x98604a, ROJO = 0xa3202c, ROJO2 = 0x7d1822;
  const NEGRO = 0x25272a, MARCO = 0xc4c8c8, VID = 0x56666c, VIDOSC = 0x2c363a, CREMA = 0xf3dc86;
  const XR = 16, XD = 23.9, F = 9.3;

  // ---------- White gabled building (left) ----------
  const EA = 5.1, CU = 6.9, XC = 8;
  caja(0, XR, 0, EA, 0, F, 'liso', BLANCO);
  for (const z of [0, F]) {
    cuad([XC, EA, z], [XR, EA, z], [XC, CU, z], [0, EA, z], 'liso', BLANCO);
  }
  cuad([0, EA, 0], [XC, CU, 0], [XC, CU, F], [0, EA, F], 'ladrillo', TEJA);
  cuad([XC, CU, 0], [XR, EA, 0], [XR, EA, F], [XC, CU, F], 'ladrillo', TEJA);
  // roof edge trim and ridge
  for (const s of [0, XR]) {
    cuad([s, EA - 0.1, -0.04], [XC, CU - 0.1, -0.04], [XC, CU + 0.06, -0.04], [s, EA + 0.06, -0.04], 'liso', 0xb4b3ae);
    cuad([s, EA + 0.06, -0.04], [XC, CU + 0.06, -0.04], [XC, CU + 0.06, 0.2], [s, EA + 0.06, 0.2], 'liso', 0xb4b3ae);
  }
  caja(XC - 0.15, XC + 0.15, CU - 0.12, CU + 0.08, 0, F, 'liso', 0x84503d);
  caja(0, XR, 0, 0.5, -0.04, 0, 'concreto', ZOCALO);

  // upper lattice windows
  const celosia = (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.01, 'liso', 0x3a3c3d);
    const n = 5;
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.06) * i / n;
      caja(x, x + 0.06, y0, y1, -0.06, 0, 'concreto', 0xaaa9a4);
      const y = y0 + (y1 - y0 - 0.06) * i / n;
      caja(a0, a1, y, y + 0.06, -0.06, 0, 'concreto', 0xaaa9a4);
    }
  };
  celosia(7.4, 8.8, 3.3, 4.8);
  celosia(2.4, 3.8, 3.3, 4.8);
  ventana('frente', 13.1, 14.3, 3.4, 4.7, 0, {vidrio: VIDOSC, marco: 0x6d7070, nx: 2});
  // ground floor
  const cortina = (a0, a1, h) => {
    caja(a0 - 0.1, a1 + 0.1, h, h + 0.22, -0.12, 0, 'metal', 0x7f8384);
    pano('frente', a0, a1, 0, h, -0.05, 'metal', 0x8d9294);
    for (let y = 0.25; y < h; y += 0.25) caja(a0, a1, y, y + 0.04, -0.08, 0, 'metal', 0x727779);
  };
  cortina(1.2, 4.6, 2.6);
  ventana('frente', 6, 8, 1.1, 2.4, 0, {vidrio: VIDOSC, marco: 0x6d7070, nx: 2});
  caja(9, 10, 0, 2.2, -0.05, 0, 'metal', 0x55595b);
  cortina(11.8, 15, 2.5);
  caja(12.6, 15.6, 2.76, 3.24, -0.1, 0, 'metal', 0x2e4f8f);
  aviso('frente', 12.6, 15.6, 2.76, 3.24, -0.11, 'RESTAURANTE', {fondo: 0x2e4f8f, tinta: 0xffffff});
  // back
  for (const x of [2, 6.5, 11]) {
    ventana('fondo', x, x + 1.6, 3.1, 4.4, F, {vidrio: VIDOSC, marco: 0x8b8e8e, nx: 2});
  }

  // ---------- Que Pollo restaurant (right) ----------
  const Y1 = 2.75, Y2 = 3.2, Y3 = 5.88, YT = 7.2, YR = 6.6;
  caja(XR, XD, Y1, YR, 0, F, 'liso', 0xa9adac);
  // recessed ground floor
  caja(XR, 22.8, 0, Y1, 1.2, F, 'liso', 0x35322f);
  caja(22.8, XD, 0, Y1, 6, F, 'liso', 0x6d6a66);
  caja(XR, 20.2, 0, Y1, 0.12, 1.2, 'liso', 0x55585a);
  caja(XR, 16.2, 0, Y1, 0, 0.12, 'liso', MARCO);
  caja(20.1, 20.35, 0, Y1, 0, 0.3, 'liso', MARCO);
  caja(23.55, XD, 0, Y1, 0, 0.35, 'liso', NEGRO);
  caja(23.6, XD, 0, Y1, 3.2, 3.5, 'liso', NEGRO);
  // glazed shopfront
  rejilla(16.25, 20.05, 0.1, 2.65, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.12, {vidrio: VID, marco: MARCO, ny: 2});
  }, {margenX: 0.03, margenY: 0.02});
  // recessed entrance
  ventana('frente', 20.5, 21.6, 0.05, 2.5, 1.2, {vidrio: VIDOSC, marco: 0x8a8d8d});
  ventana('frente', 21.65, 22.75, 0.05, 2.5, 1.2, {vidrio: VIDOSC, marco: 0x8a8d8d});
  // recessed side opening
  ventana('der', 1.4, 3.6, 0.05, 2.5, 22.8, {vidrio: VIDOSC, marco: 0x6b4a33, nx: 2});
  ventana('der', 3.7, 5.9, 0.05, 2.5, 22.8, {vidrio: VIDOSC, marco: 0x6b4a33, nx: 2});
  ventana('der', 6.4, 8.9, 0.9, 2.4, XD, {vidrio: VIDOSC, marco: 0x6b4a33, nx: 3});
  // timber beam
  caja(XD - 0.1, XD + 0.1, 2.5, 2.78, 0, F, 'liso', 0x5b4030);
  // black band between floors
  caja(XR, XD + 0.1, Y1, Y2, -0.12, 0, 'liso', NEGRO);
  caja(XD, XD + 0.1, Y1, Y2, 0, F, 'liso', NEGRO);

  // breakfast banner
  caja(22.35, 23.75, 0.05, 2.35, -0.12, 0.05, 'liso', ROJO);
  aviso('frente', 22.4, 23.7, 1.75, 2.3, -0.13, 'DESAYUNOS', {fondo: 0xc4202b, tinta: 0xffffff});
  aviso('frente', 22.4, 23.7, 1.5, 1.74, -0.13, '#QUE POLLO', {fondo: 0xc4202b, tinta: CREMA});
  rejilla(22.45, 23.65, 0.15, 1.45, 2, 2, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, -0.13, 'liso', (i + j) % 2 ? 0xd9a04a : 0xe6d3b0);
    const mx = (a0 + a1) / 2, my = (y0 + y1) / 2;
    pano('frente', mx - 0.17, mx + 0.17, my - 0.14, my + 0.14, -0.14, 'liso', (i + j) % 2 ? 0x8e4a22 : 0xb5502a);
  }, {margenX: 0.04, margenY: 0.04});

  // upper floor glazing: front
  for (const [a0, a1] of [[16.25, 19.9], [20.1, 23.75]]) {
    ventana('frente', a0, a1, 4.62, Y3 - 0.05, 0, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('frente', a0, a1, Y2 + 0.04, 4.55, 0, {vidrio: VID, marco: MARCO, nx: 2});
  }
  caja(19.9, 20.1, Y2, Y3, -0.09, 0, 'liso', 0xd5d7d5);
  caja(XR, 16.2, Y2, Y3, -0.09, 0, 'liso', 0xd5d7d5);
  caja(XR, XD, 4.54, 4.63, -0.09, 0, 'metal', MARCO);
  // upper floor glazing: right side
  for (const [a0, a1, n] of [[0.2, 3.5, 2], [4.3, 9.1, 3]]) {
    ventana('der', a0, a1, 4.62, Y3 - 0.05, XD, {vidrio: VID, marco: MARCO, nx: n});
    ventana('der', a0, a1, Y2 + 0.04, 4.55, XD, {vidrio: VID, marco: MARCO, nx: n});
  }
  caja(XD, XD + 0.1, Y2, Y3, 3.55, 4.25, 'liso', 0xdadbd8);
  // back
  for (const x of [17, 20.6]) {
    ventana('fondo', x, x + 2.2, 3.8, 5.3, F, {vidrio: VIDOSC, marco: MARCO, nx: 2});
  }
  pano('fondo', 18.6, 19.6, 0, 2.2, F + 0, 'metal', 0x55595b);

  // red sign fascia, doubling as parapet
  caja(XR, XD + 0.1, Y3, YT, -0.15, 0.12, 'liso', ROJO);
  caja(XD - 0.15, XD + 0.1, Y3, YT, 0.12, F, 'liso', ROJO);
  caja(XR, XR + 0.15, EA, YT, 0.12, F, 'liso', ROJO2);
  caja(XR + 0.15, XD - 0.15, YR - 0.1, YT, F - 0.15, F, 'liso', BLANCO);
  techo(XR + 0.15, XD - 0.15, 0.12, F - 0.15, YR + 0.02, 'concreto', 0x85847f);

  aviso('frente', 16.3, 18.7, 6.02, 7.06, -0.16, '#QUE', {fondo: ROJO, tinta: CREMA});
  aviso('frente', 20.6, 23.6, 6.02, 7.06, -0.16, 'POLLO', {fondo: ROJO, tinta: CREMA});
  aviso('der', 0.5, 3.7, 6.02, 7.06, XD + 0.11, '#QUE', {fondo: ROJO, tinta: CREMA});
  aviso('der', 5.6, 8.9, 6.02, 7.06, XD + 0.11, 'POLLO', {fondo: ROJO, tinta: CREMA});

  // star logo with rooster
  const estrella = (pt, r, d, color) => {
    const P = (k, rr) => {
      const a = Math.PI / 2 + k * Math.PI / 5;
      return pt(Math.cos(a) * rr, Math.sin(a) * rr, d);
    };
    for (let i = 0; i < 5; i++) {
      cuad(pt(0, 0, d), P(2 * i - 1, r * 0.52), P(2 * i, r), P(2 * i + 1, r * 0.52), 'liso', color);
    }
  };
  const logo = (pt) => {
    estrella(pt, 1.0, 0.02, 0x2b3350);
    estrella(pt, 0.85, 0.035, 0xe4e4e2);
    const q = (u0, u1, v0, v1, d, c) => cuad(pt(u0, v0, d), pt(u1, v0, d), pt(u1, v1, d), pt(u0, v1, d), 'liso', c);
    q(-0.24, 0.24, -0.3, 0.2, 0.045, 0x8f9aa8);
    q(-0.16, 0.18, 0.2, 0.38, 0.045, 0xc4202b);
    q(-0.16, -0.05, 0, 0.1, 0.055, 0x1d1f22);
    q(0.06, 0.17, 0, 0.1, 0.055, 0x1d1f22);
    q(-0.08, 0.1, -0.18, -0.04, 0.055, 0xe0a32c);
  };
  logo((u, v, d) => [19.65 + u, 6.62 + v, -0.15 - d]);
  logo((u, v, d) => [XD + 0.1 + d, 6.62 + v, 4.65 + u]);

  // ---------- Chimneys ----------
  const tronco = (cx, cz, r0, r1, y0, y1, color, n = 10) => {
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)],
           [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)],
           [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'metal', color);
    }
  };
  const chimenea = (cx, cz, top, color, oscuro) => {
    const yp = 9.1;
    tronco(cx, cz, 0.42, 0.42, YR, yp + 0.5, color);
    tronco(cx, cz, 0.52, 0.52, yp + 0.1, yp + 0.5, oscuro);
    tronco(cx, cz, 0.52, 0.32, yp + 0.5, yp + 0.85, color);
    tronco(cx, cz, 0.32, 0.32, yp + 0.85, top - 0.05, color);
    // three stacked rain hats
    for (let k = 0; k < 3; k++) {
      const y = top - 0.25 - k * 0.42;
      caja(cx - 0.58, cx + 0.58, y - 0.05, y, cz - 0.58, cz + 0.58, 'metal', oscuro);
      tronco(cx, cz, 0.58, 0.3, y, y + 0.25, oscuro, 8);
    }
    techo(cx - 0.22, cx + 0.22, cz - 0.22, cz + 0.22, top, 'metal', oscuro);
  };
  const plataforma = (cx, cz, r, color) => {
    const yp = 9.1;
    caja(cx - r, cx + r, yp, yp + 0.08, cz - r, cz + r, 'metal', color);
    const o = {alto: 1.0, color, cada: 0.45};
    baranda('frente', cx - r, cx + r, yp + 0.08, cz - r + 0.05, o);
    baranda('fondo', cx - r, cx + r, yp + 0.08, cz + r - 0.05, o);
    baranda('izq', cz - r, cz + r, yp + 0.08, cx - r + 0.05, o);
    baranda('der', cz - r, cz + r, yp + 0.08, cx + r - 0.05, o);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const x0 = cx + sx * 0.3, z0 = cz + sz * 0.3, x1 = cx + sx * (r - 0.08), z1 = cz + sz * (r - 0.08);
      cuad([x0 - 0.04, YR, z0], [x0 + 0.04, YR, z0], [x1 + 0.04, yp + 0.02, z1], [x1 - 0.04, yp + 0.02, z1], 'metal', color);
      cuad([x0, YR, z0 - 0.04], [x0, YR, z0 + 0.04], [x1, yp + 0.02, z1 + 0.04], [x1, yp + 0.02, z1 - 0.04], 'metal', color);
    }
  };
  chimenea(18.6, 4.6, 13.2, 0x6a6257, 0x4b4640);
  plataforma(18.6, 4.6, 1.0, 0x5a5c5a);
  chimenea(17.4, 7.2, 12.9, 0xa3a8a9, 0x74797a);
  plataforma(17.4, 7.2, 0.95, 0x5a5c5a);
}
