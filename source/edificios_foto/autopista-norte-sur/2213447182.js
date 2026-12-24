export const medidas = { ancho: 16.2, fondo: 9.4, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcd8, BLANCO2 = 0xd2d2cd, NEGRO = 0x232427, VIDRIO = 0x39424a;
  const TEJAS = [0xb9603f, 0xa9523a, 0xc4704c, 0xb0583c];
  const X0 = 3.5, X1 = 15, XC = 9.3, ZF = 0, ZB = 9.2;
  const YI = 4.85, YD = 5.2, YC = 6.6;
  const lerp = (a, b, t) => a + (b - a) * t;
  const mix = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t), lerp(p[2], q[2], t)];
  const yTecho = x => x < XC ? lerp(YI, YC, (x - X0) / (XC - X0)) : lerp(YC, YD, (x - XC) / (X1 - XC));

  // Rows of barrel tiles between a lower edge (b0-b1) and an upper edge (t0-t1)
  function tejas(b0, b1, t0, t1, n, alto){
    for (let i = 0; i < n; i++){
      const a = i / n, c = (i + 1) / n, m = (a + c) / 2;
      const bm = mix(b0, b1, m), tm = mix(t0, t1, m);
      bm[1] += alto; tm[1] += alto;
      const col = TEJAS[(i * 3 + (i >> 2)) % 4];
      cuad(mix(b0, b1, a), bm, tm, mix(t0, t1, a), 'liso', col);
      cuad(bm, mix(b0, b1, c), mix(t0, t1, c), tm, 'liso', col);
    }
  }
  function triangulo(a, b, c, material, color){
    cuad(a, b, c, mix(c, a, 0.5), material, color);
  }
  // Tiled hood over a window on the main facade
  function alero(x0, x1, yB, yT, sale, meter, n){
    const b0 = [x0, yB, -sale], b1 = [x1, yB, -sale];
    const t0 = [x0 + meter, yT, 0], t1 = [x1 - meter, yT, 0];
    tejas(b0, b1, t0, t1, n, 0.06);
    triangulo(b0, t0, [x0, yB, 0], 'liso', TEJAS[1]);
    triangulo(b1, t1, [x1, yB, 0], 'liso', TEJAS[1]);
    caja(x0 + 0.04, x1 - 0.04, yB - 0.07, yB, -sale + 0.03, 0, 'liso', 0x4a3a30);
  }
  // Flat window grille on the main facade
  function reja(x0, x1, y0, y1, z, nv, nh){
    const g = 0.013;
    for (let i = 0; i <= nv; i++){
      const x = lerp(x0, x1, i / nv);
      caja(x - g, x + g, y0, y1, z - g, z + g, 'metal', NEGRO);
    }
    for (let j = 0; j <= nh; j++){
      const y = lerp(y0, y1, j / nh);
      caja(x0, x1, y - g, y + g, z - g, z + g, 'metal', NEGRO);
    }
    for (const x of [x0, x1]) for (const y of [y0, y1])
      caja(x - g, x + g, y - g, y + g, z, 0, 'metal', NEGRO);
  }

  // ---------- Main two-storey volume with asymmetric gable ----------
  caja(X0, X1, 0, YI, ZF, ZB, 'concreto', BLANCO);
  for (const z of [ZF, ZB])
    cuad([X0, YI, z], [X1, YI, z], [X1, YD, z], [XC, YC, z], 'concreto', BLANCO);
  pano('der', ZF, ZB, YI, YD, X1, 'concreto', BLANCO);

  // Main roof, slopes falling left and right
  const za = -0.08, zb = 9.3, xi = 3.4, xd = 15.1, e = 0.05;
  const yi = yTecho(X0) - 0.03 + e, yd = yTecho(X1) - 0.024 + e, yc = YC + e;
  tejas([xi, yi, za], [xi, yi, zb], [XC, yc, za], [XC, yc, zb], 34, 0.04);
  tejas([xd, yd, za], [xd, yd, zb], [XC, yc, za], [XC, yc, zb], 34, 0.04);
  // Thin dark verge and eaves
  for (const z of [za, zb]){
    cuad([xi, yi - 0.11, z], [XC, yc - 0.11, z], [XC, yc + 0.02, z], [xi, yi + 0.02, z], 'liso', 0x383634);
    cuad([XC, yc - 0.11, z], [xd, yd - 0.11, z], [xd, yd + 0.02, z], [XC, yc + 0.02, z], 'liso', 0x383634);
  }
  cuad([xi, yi - 0.11, za], [XC, yc - 0.11, za], [XC, yc - 0.11, 0], [xi, yi - 0.11, 0], 'liso', 0x383634);
  cuad([XC, yc - 0.11, za], [xd, yd - 0.11, za], [xd, yd - 0.11, 0], [XC, yc - 0.11, 0], 'liso', 0x383634);
  caja(xi, X0, yi - 0.14, yi, za, zb, 'metal', 0x4a4a49);
  caja(X1, xd, yd - 0.14, yd, za, zb, 'metal', 0x4a4a49);
  caja(XC - 0.13, XC + 0.13, yc - 0.02, yc + 0.07, za, zb, 'liso', 0x9b4c35);

  // Floodlight below the ridge
  caja(9.2, 9.36, 6.27, 6.42, -0.2, 0, 'metal', 0x3b3c3e);
  // Downpipes
  caja(14.88, 14.95, 0, 5.15, -0.07, 0, 'metal', 0xc4c5c2);
  caja(3.53, 3.6, 4.2, 4.82, -0.07, 0, 'metal', 0x55585a);
  // Street nameplate
  caja(3.8, 4.33, 2.98, 3.24, -0.03, 0, 'liso', 0x2b6650);

  // The three street windows are slightly larger than they look in the photos,
  // to meet the minimum glass area on this mostly blank facade.
  // ---------- Main facade: ground floor window ----------
  ventana('frente', 5.65, 7.35, 0.32, 2.0, 0, {vidrio: VIDRIO, marco: 0x55585a, nx: 3, ny: 1});
  reja(5.6, 7.4, 0.28, 1.99, -0.16, 14, 4);
  alero(5.38, 7.62, 2.06, 2.6, 0.55, 0.28, 10);
  caja(5.48, 5.58, 1.78, 2.0, -0.42, 0, 'liso', 0x4a3a30);
  caja(7.42, 7.52, 1.78, 2.0, -0.42, 0, 'liso', 0x4a3a30);

  // ---------- Main facade: small upper window ----------
  ventana('frente', 9.52, 10.76, 3.6, 4.67, 0, {vidrio: VIDRIO, marco: 0x3a3c3e, nx: 2, ny: 1});
  reja(9.48, 10.8, 3.56, 4.67, -0.12, 9, 4);
  alero(9.32, 10.96, 4.74, 4.95, 0.33, 0.06, 9);

  // ---------- Main facade: caged bay window, glazed on its projecting faces ----------
  const bx0 = 12.45, bx1 = 14.55, by0 = 3.28, by1 = 4.62, bz = -0.55;
  const gz = bz + 0.08;
  caja(bx0 + 0.03, bx1 - 0.03, by0, by1, gz, 0, 'liso', 0xd8d8d4);
  ventana('frente', bx0 + 0.03, bx1 - 0.03, by0, by1, gz, {vidrio: VIDRIO, marco: 0xd8d8d4, saliente: 0.04, nx: 3, ny: 1});
  ventana('izq', gz + 0.02, -0.03, by0 + 0.03, by1 - 0.03, bx0 + 0.03, {vidrio: VIDRIO, marco: 0xd8d8d4, saliente: 0.015, grosor: 0.05});
  ventana('der', gz + 0.02, -0.03, by0 + 0.03, by1 - 0.03, bx1 - 0.03, {vidrio: VIDRIO, marco: 0xd8d8d4, saliente: 0.015, grosor: 0.05});
  caja(bx0 - 0.04, bx1 + 0.04, by0 - 0.08, by0, bz - 0.04, 0, 'liso', 0x35302d);
  reja(bx0, bx1, by0, by1, bz, 16, 3);
  for (const x of [bx0, bx1]){
    for (let k = 1; k < 4; k++){
      const z = bz * k / 4;
      caja(x - 0.013, x + 0.013, by0, by1, z - 0.013, z + 0.013, 'metal', NEGRO);
    }
    for (let k = 1; k < 3; k++){
      const y = lerp(by0, by1, k / 3);
      caja(x - 0.013, x + 0.013, y - 0.013, y + 0.013, bz, 0, 'metal', NEGRO);
    }
  }
  for (let i = 0; i < 5; i++){
    const x = lerp(bx0 + 0.12, bx1 - 0.12, i / 4);
    caja(x - 0.04, x + 0.04, by0 - 0.2, by0 - 0.08, -0.45, 0, 'liso', 0x35302d);
    caja(x - 0.04, x + 0.04, by0 - 0.36, by0 - 0.2, -0.22, 0, 'liso', 0x35302d);
  }
  alero(bx0 - 0.15, bx1 + 0.15, 4.67, 5.12, 0.72, 0.28, 11);

  // ---------- Left side ----------
  ventana('izq', 0.8, 2.6, 3.05, 4.4, X0, {vidrio: VIDRIO, marco: 0x4a4c4e, nx: 3, ny: 1});
  baranda('izq', 0.75, 2.65, 3.0, X0 - 0.06, {alto: 1.42, color: NEGRO, cada: 0.15});
  ventana('izq', 4.0, 5.3, 3.2, 4.4, X0, {vidrio: VIDRIO, marco: 0xe2e2de, nx: 2, ny: 1});
  ventana('izq', 6.6, 7.9, 3.2, 4.4, X0, {vidrio: VIDRIO, marco: 0xe2e2de, nx: 2, ny: 1});
  // Entrance door and window under the tiled canopy
  caja(3.44, X0, 0.05, 2.15, 4.1, 5.05, 'liso', 0x5b3a28);
  ventana('izq', 5.8, 8.2, 0.75, 2.1, X0, {vidrio: VIDRIO, marco: 0x5b3a28, nx: 4, ny: 1});
  tejas([2.45, 2.4, 3.65], [2.45, 2.4, 9.1], [X0, 2.95, 3.65], [X0, 2.95, 9.1], 22, 0.06);
  caja(2.5, X0, 2.3, 2.38, 3.68, 9.07, 'liso', 0x6a4a36);

  // ---------- Walled front patio on the left ----------
  techo(0.15, X0, 3.45, 9.2, 0.04, 'concreto', 0x9b9488);
  caja(0.12, X0, 0, 2.12, 3.42, 3.6, 'concreto', BLANCO2);
  tejas([0.12, 2.1, 3.32], [X0, 2.1, 3.32], [0.12, 2.32, 3.51], [X0, 2.32, 3.51], 17, 0.05);
  tejas([0.12, 2.1, 3.7], [X0, 2.1, 3.7], [0.12, 2.32, 3.51], [X0, 2.32, 3.51], 17, 0.05);
  triangulo([0.12, 2.1, 3.32], [0.12, 2.32, 3.51], [0.12, 2.1, 3.7], 'liso', TEJAS[1]);
  // Street-side fence: low wall, pillars, grille and gate
  caja(0.13, 0.31, 0, 0.95, 3.6, 7.4, 'concreto', BLANCO2);
  caja(0.115, 0.13, 0, 0.22, 3.6, 7.4, 'liso', 0x2c2c2c);
  for (const z of [3.6, 7.2, 8.75]) caja(0.13, 0.33, 0, 2.15, z, z + 0.24, 'concreto', BLANCO2);
  caja(0.13, 0.33, 2.15, 2.35, 3.6, 8.99, 'concreto', BLANCO2);
  baranda('izq', 3.84, 7.2, 0.95, 0.22, {alto: 1.2, color: NEGRO, cada: 0.16});
  caja(0.2, 0.25, 0.03, 1.15, 7.44, 8.75, 'metal', NEGRO);
  baranda('izq', 7.44, 8.75, 1.15, 0.22, {alto: 1.0, color: NEGRO, cada: 0.14});
  caja(0.13, X0, 0, 2.3, 8.99, 9.2, 'concreto', BLANCO2);

  // ---------- Right side ----------
  ventana('der', 1.2, 2.9, 3.25, 4.55, X1, {vidrio: VIDRIO, marco: 0x4a4c4e, nx: 3, ny: 1});
  baranda('der', 1.15, 2.95, 3.2, X1 + 0.07, {alto: 1.37, color: NEGRO, cada: 0.15});
  ventana('der', 4.4, 5.8, 3.25, 4.55, X1, {vidrio: VIDRIO, marco: 0x3a3c3e, nx: 2, ny: 1});
  ventana('der', 6.7, 8.5, 3.25, 4.55, X1, {vidrio: VIDRIO, marco: 0x3a3c3e, nx: 3, ny: 1});
  // Low side annex with tiled lean-to roof
  caja(X1, 16.02, 0, 2.3, 6.18, 9.2, 'concreto', BLANCO2);
  tejas([16.08, 2.33, 6.12], [16.08, 2.33, 9.28], [X1, 2.72, 6.12], [X1, 2.72, 9.28], 13, 0.05);
  triangulo([X1, 2.3, 6.18], [16.02, 2.3, 6.18], [X1, 2.7, 6.18], 'concreto', BLANCO2);
  triangulo([X1, 2.3, 9.2], [16.02, 2.3, 9.2], [X1, 2.7, 9.2], 'concreto', BLANCO2);
  caja(15.45, 15.65, 1.65, 1.83, 6.15, 6.18, 'liso', 0x303030);

  // ---------- Back ----------
  for (const x of [4.6, 8.2, 11.8]){
    ventana('fondo', x, x + 1.7, 3.2, 4.4, ZB, {vidrio: VIDRIO, marco: 0xe2e2de, nx: 2, ny: 1});
    ventana('fondo', x, x + 1.7, 0.9, 2.1, ZB, {vidrio: VIDRIO, marco: 0xe2e2de, nx: 2, ny: 1});
  }

  // ---------- Timber-clad attic rising behind the ridge ----------
  const ax0 = 5.2, ax1 = 8.2, ac = 6.7, az0 = 6.3, az1 = 9.1, ay = 6.65, ap = 7.55;
  const MADERA = 0x85503a, MADERA2 = 0x643a2b;
  caja(ax0, ax1, 5.0, ay, az0, az1, 'liso', MADERA);
  for (const z of [az0, az1])
    triangulo([ax0, ay, z], [ax1, ay, z], [ac, ap, z], 'liso', MADERA);
  for (let y = 5.45; y < 7.4; y += 0.17){
    const s = y > ay ? (y + 0.04 - ay) / (ap - ay) : 0;
    const a = lerp(ax0, ac, s), b = lerp(ax1, ac, s);
    caja(a, b, y, y + 0.035, az0 - 0.025, az0, 'liso', MADERA2);
    caja(a, b, y, y + 0.035, az1, az1 + 0.025, 'liso', MADERA2);
    if (y < ay - 0.05){
      caja(ax0 - 0.025, ax0, y, y + 0.035, az0, az1, 'liso', MADERA2);
      caja(ax1, ax1 + 0.025, y, y + 0.035, az0, az1, 'liso', MADERA2);
    }
  }
  const v = 0.22, yb = ay - v * (ap - ay) / (ac - ax0) + 0.03, yt = ap + 0.03;
  const r0 = az0 - 0.2, r1 = 9.3;
  tejas([ax0 - v, yb, r0], [ax0 - v, yb, r1], [ac, yt, r0], [ac, yt, r1], 14, 0.05);
  tejas([ax1 + v, yb, r0], [ax1 + v, yb, r1], [ac, yt, r0], [ac, yt, r1], 14, 0.05);
  caja(ac - 0.1, ac + 0.1, yt - 0.03, yt + 0.09, r0, r1, 'liso', 0xa54a35);
  for (const z of [r0, r1]){
    cuad([ax0 - v, yb - 0.1, z], [ac, yt - 0.1, z], [ac, yt + 0.02, z], [ax0 - v, yb + 0.02, z], 'liso', 0x7d3527);
    cuad([ax1 + v, yb - 0.1, z], [ac, yt - 0.1, z], [ac, yt + 0.02, z], [ax1 + v, yb + 0.02, z], 'liso', 0x7d3527);
  }
}
