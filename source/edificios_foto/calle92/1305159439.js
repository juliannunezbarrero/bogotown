export const medidas = { ancho: 34.6, fondo: 32.2, alto: 15.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const REV = 0xb4623f, REV2 = 0xa65838, LAD = 0xbd8a66, SILL = 0x4f4b40, MAR = 0x3b342c;
  const HIERRO = 0x2b2b2b, GRIS = 0x8d877c, PISO = 0x8a6f60, ORO = 0xa98f4c;
  const CLARO = 0xaab2b5, AZUL = 0x7890a3, OSC = 0x55656f;
  const ZB = 1.2, ZF = 26, YS = 3.5, YP = 12.3;
  const PISOS = [[4.35, 6.1, CLARO], [7.15, 8.85, AZUL], [9.95, 11.5, AZUL]];

  // front window: m = mullion positions (0..1), t = [from, to] stretches with a transom
  function vf(a0, a1, y0, y1, p, col, m, t, barras){
    ventana('frente', a0, a1, y0, y1, p, {vidrio: col, marco: MAR, grosor: 0.07, saliente: 0.06});
    const w = a1 - a0;
    for (const f of m) caja(a0 + w*f - 0.035, a0 + w*f + 0.035, y0, y1, p - 0.07, p + 0.02, 'metal', MAR);
    for (const s of t) caja(a0 + w*s[0], a0 + w*s[1], y1 - 0.48, y1 - 0.42, p - 0.065, p + 0.02, 'metal', MAR);
    if (barras){
      const n = Math.round(w / 0.24);
      for (let i = 1; i < n; i++){
        const x = a0 + w*i/n;
        pano('frente', x - 0.013, x + 0.013, y0 + 0.06, y1 - 0.06, p - 0.055, 'metal', 0xd8d6cf);
      }
    }
    caja(a0 - 0.1, a1 + 0.1, y0 - 0.14, y0, p - 0.16, p + 0.05, 'concreto', SILL);
  }
  function vlado(cara, z0, z1, y0, y1, p, col, nx){
    ventana(cara, z0, z1, y0, y1, p, {vidrio: col, marco: MAR, nx: nx, ny: 1});
    const s = cara === 'der' ? 1 : -1;
    const q = p + s*0.13;
    caja(Math.min(p - s*0.05, q), Math.max(p - s*0.05, q), y0 - 0.12, y0, z0 - 0.08, z1 + 0.08, 'concreto', SILL);
  }

  // ---------- GROUND FLOOR (brick, set back) ----------
  caja(0, 2.3, 0, 4.0, ZB, ZF, 'ladrillo', LAD);
  caja(2.3, 3.9, 0, YS, ZB, ZF, 'ladrillo', LAD);
  caja(3.9, 5.7, 0, YS, 3.5, ZF, 'ladrillo', 0x9a6a4e);
  caja(5.7, 6.1, 0, YS, ZB, ZF, 'ladrillo', LAD);
  caja(6.1, 9.6, 0, 1.85, 2.8, ZF, 'ladrillo', 0x5a4032);
  caja(6.1, 9.6, 1.85, YS, 1.7, ZF, 'ladrillo', LAD);
  caja(6.1, 9.6, 1.85, 2.35, 1.35, 1.7, 'ladrillo', LAD);
  cuad([6.1, 1.85, 1.35], [9.6, 1.85, 1.35], [9.6, 1.85, 2.8], [6.1, 1.85, 2.8], 'concreto', GRIS);
  caja(9.6, 13.8, 0, YS, ZB, ZF, 'ladrillo', LAD);
  caja(13.8, 18.9, 0, 4.0, ZB, ZF, 'ladrillo', LAD);
  caja(18.9, 31.2, 0, YS, ZB, ZF, 'ladrillo', 0xb57c5c);
  caja(31.2, 34.6, 0, 4.0, ZB, ZF, 'ladrillo', 0xb57c5c);
  // copings of the low wings and spiked fence
  for (const [a, b] of [[0, 2.3], [13.8, 18.9], [31.2, 34.6]]){
    caja(a, b, 4.0, 4.09, ZB - 0.08, ZB + 0.25, 'concreto', SILL);
    techo(a, b, ZB + 0.25, ZF, 4.02, 'concreto', PISO);
    baranda('frente', a + 0.05, b - 0.05, 4.09, ZB + 0.1, {alto: 1.1, color: 0x4a3a30, cada: 0.24});
  }
  caja(15.5, 15.53, 0, 4.0, ZB - 0.015, ZB + 0.02, 'liso', 0x6d4c3a);
  // downpipe at the right end
  caja(34.0, 34.14, 0, 4.0, ZB - 0.13, ZB + 0.01, 'metal', HIERRO);

  // ground floor windows
  vf(0.4, 2.7, 1.6, 3.3, ZB, CLARO, [0.72], [], false);
  vf(10.4, 13.2, 1.6, 3.4, ZB, OSC, [0.68, 0.84], [], false);
  vf(14.2, 16.2, 1.6, 3.3, ZB, CLARO, [0.3, 0.65], [], false);
  vf(17.0, 19.1, 1.6, 3.4, ZB, CLARO, [0.76], [], true);
  vf(19.9, 21.8, 1.6, 3.4, ZB, CLARO, [0.7], [], true);
  for (let k = 1; k < 7; k++) {
    pano('frente', 17.07, 19.03, 1.6 + k*0.25, 1.625 + k*0.25, ZB - 0.057, 'metal', 0xd8d6cf);
    pano('frente', 19.97, 21.73, 1.6 + k*0.25, 1.625 + k*0.25, ZB - 0.057, 'metal', 0xd8d6cf);
  }
  vf(23.0, 26.6, 1.15, 3.42, ZB, CLARO, [0.18], [], true);
  vf(27.1, 30.3, 1.15, 3.42, ZB, CLARO, [0.2, 0.74], [], true);
  vf(31.6, 33.3, 2.35, 3.4, ZB, CLARO, [], [], true);
  // low vent next to the path
  pano('frente', 22.5, 23.8, 0.05, 0.28, ZB - 0.02, 'metal', 0x1d1d1d);

  // ---------- ENTRANCE ----------
  for (let i = 0; i < 6; i++)
    caja(3.9, 5.7, i*0.15, (i + 1)*0.15, -0.45 + i*0.3, 3.5, 'concreto', i % 2 ? 0x55565a : 0x4c4d51);
  ventana('frente', 4.15, 5.05, 0.9, 3.05, 3.5, {vidrio: 0x3d4648, marco: 0x4a3222, nx: 1, ny: 1});
  pano('frente', 5.1, 5.5, 0.9, 3.05, 3.46, 'liso', 0x5a3b28);
  for (const x of [3.86, 5.74]){
    for (let i = 0; i <= 12; i++){
      const z = -0.4 + i*0.13, y = Math.max(0, 0.5*(z + 0.45));
      cuad([x, y, z], [x, y, z + 0.025], [x, y + 0.98, z + 0.025], [x, y + 0.98, z], 'metal', HIERRO);
    }
    cuad([x, 0.96, -0.42], [x, 1.8, 1.2], [x, 1.87, 1.2], [x, 1.03, -0.42], 'metal', HIERRO);
    cuad([x, 0.12, -0.42], [x, 0.96, 1.2], [x, 1.0, 1.2], [x, 0.16, -0.42], 'metal', HIERRO);
    caja(x - 0.03, x + 0.03, 0, 1.1, -0.45, -0.39, 'metal', HIERRO);
  }

  // ---------- LOBBY GLASS AND GARAGE ----------
  ventana('frente', 6.15, 9.55, 2.37, 3.42, 1.7, {vidrio: 0x414c4e, marco: MAR, nx: 3, ny: 1});
  pano('frente', 6.1, 9.6, 0, 1.85, 2.78, 'liso', 0x1c1916);
  for (const [a, b] of [[6.15, 7.82], [7.88, 9.55]]){
    caja(a, a + 0.07, 0, 1.82, 2.66, 2.79, 'metal', ORO);
    caja(b - 0.07, b, 0, 1.82, 2.66, 2.79, 'metal', ORO);
    caja(a, b, 1.75, 1.82, 2.66, 2.79, 'metal', ORO);
    caja(a, b, 0.05, 0.13, 2.66, 2.79, 'metal', ORO);
    for (let i = 1; i < 14; i++){
      const x = a + (b - a)*i/14;
      pano('frente', x - 0.018, x + 0.018, 0.1, 1.78, 2.72, 'metal', ORO);
    }
  }
  cuad([6.2, 0.1, 2.68], [6.3, 0.1, 2.68], [7.8, 1.76, 2.68], [7.7, 1.76, 2.68], 'metal', ORO);
  cuad([9.5, 0.1, 2.68], [9.4, 0.1, 2.68], [7.9, 1.76, 2.68], [8.0, 1.76, 2.68], 'metal', ORO);
  // twin floodlight on the beam
  caja(7.72, 7.98, 2.08, 2.2, 1.22, 1.36, 'metal', 0x222222);

  // ---------- TWO RENDERED TOWERS, OVERHANGING ----------
  const T = [[2.3, 13.8], [18.9, 31.2]];
  for (const [a, b] of T){
    caja(a, b, YS, YP, 0, ZF, 'concreto', REV);
    cuad([a, YS - 0.01, 0], [b, YS - 0.01, 0], [b, YS - 0.01, 3.5], [a, YS - 0.01, 3.5], 'concreto', GRIS);
    // parapet coping
    caja(a - 0.05, b + 0.05, YP, YP + 0.08, -0.06, 0.2, 'concreto', SILL);
    caja(a - 0.05, a + 0.2, YP, YP + 0.08, 0.2, 6, 'concreto', SILL);
    caja(b - 0.2, b + 0.05, YP, YP + 0.08, 0.2, 6, 'concreto', SILL);
    techo(a + 0.2, b - 0.2, 0.2, 6, YP + 0.02, 'concreto', PISO);
    // construction joint below the parapet
    pano('frente', a, b, 11.93, 11.955, -0.012, 'liso', 0x8c4a30);
  }

  const tL = [[0, 0.2], [0.79, 1]], tM = [[0, 0.17], [0.81, 1]];
  PISOS.forEach(([y0, y1, col], i) => {
    // left tower
    if (i === 1){
      vf(2.9, 5.4, y0, y1, 0, col, [0.22, 0.77], [], false);
      vf(6.2, 9.4, y0, y1, 0, col, [0.2, 0.77], [], false);
    } else {
      vf(2.9, 5.4, y0, y1, 0, col, [0.2, 0.79], tL, false);
      vf(6.2, 9.4, y0, y1, 0, col, [0.17, 0.81], tM, false);
    }
    vf(10.35, 13.78, y0, y1, 0, col, [0.36, 0.55], [], false);
    vlado('der', 0.02, 1.25, y0, y1, 13.8, col, 1);
    // right tower
    vf(18.92, 21.6, y0, y1, 0, col, [0.33, 0.62], [], i === 0);
    vlado('izq', 0.02, 1.25, y0, y1, 18.9, col, 1);
    if (i === 2){
      vf(22.85, 26.6, y0, y1, 0, col, [0.18, 0.51], [], false);
      vf(27.05, 30.4, y0, y1, 0, col, [0.18, 0.72, 0.87], [], false);
    } else {
      vf(22.85, 26.6, y0, y1, 0, col, [0.17], [[0, 0.17]], i === 0);
      vf(27.05, 30.4, y0, y1, 0, col, [0.18, 0.77], [[0, 0.18], [0.77, 1]], i === 0);
    }

    // sides facing the central gap: few, small windows
    for (const z of [8, 15, 21]){
      vlado('der', z, z + 1.8, y0 + 0.2, y1 - 0.1, 13.8, OSC, 3);
      vlado('izq', z, z + 1.8, y0 + 0.2, y1 - 0.1, 18.9, OSC, 3);
    }
    // outer sides
    for (const z of [4, 8.2, 12.4, 16.6, 20.8]){
      vlado('izq', z, z + 2.3, y0 + 0.2, y1, 2.3, OSC, 3);
      if (z !== 12.4) vlado('der', z, z + 1.8, y0 + 0.2, y1, 31.2, OSC, 2);
    }
    // back
    for (const [a, b] of T){
      rejilla(a + 0.4, b - 0.4, y0, y1, 3, 1, (x0, x1, v0, v1) => {
        ventana('fondo', x0 + 0.4, x1 - 0.4, v0, v1, ZF, {vidrio: OSC, marco: MAR, nx: 3, ny: 1});
        caja(x0 + 0.3, x1 - 0.3, v0 - 0.13, v0, ZF - 0.05, ZF + 0.13, 'concreto', SILL);
      }, {margenX: 0, margenY: 0});
    }
  });
  // back ground floor
  rejilla(0.5, 34.1, 1.3, 2.9, 8, 1, (x0, x1, v0, v1) => {
    ventana('fondo', x0 + 0.9, x1 - 0.9, v0, v1, ZF, {vidrio: OSC, marco: MAR, nx: 2, ny: 1});
  }, {margenX: 0, margenY: 0});

  // small ornament and camera on the left tower
  caja(6.0, 6.2, 3.7, 3.95, -0.06, 0.01, 'metal', 0x5a2f22);
  caja(19.35, 19.45, 3.65, 3.95, -0.03, 0.01, 'metal', 0x7a2f28);

  // ---------- SET-BACK TOP FLOORS ----------
  const atico = (a, b, z0) => {
    caja(a, b, YP, 14.6, z0, ZF, 'concreto', REV2);
    caja(a - 0.12, b + 0.12, 14.6, 14.95, z0 - 0.7, ZF + 0.12, 'concreto', REV);
    cuad([a - 0.12, 14.59, z0 - 0.7], [b + 0.12, 14.59, z0 - 0.7], [b + 0.12, 14.59, z0], [a - 0.12, 14.59, z0], 'concreto', GRIS);
    caja(a - 0.16, b + 0.16, 14.95, 15.02, z0 - 0.74, ZF + 0.16, 'concreto', SILL);
    techo(a, b, z0, ZF, 15.03, 'concreto', 0x77685e);
    for (const z of [10, 16, 21.5]){
      ventana('izq', z, z + 1.8, 13.0, 14.3, a, {vidrio: OSC, marco: MAR, nx: 2});
      ventana('der', z, z + 1.8, 13.0, 14.3, b, {vidrio: OSC, marco: MAR, nx: 2});
    }
    rejilla(a + 0.4, b - 0.4, 12.9, 14.3, 3, 1, (x0, x1, v0, v1) => {
      ventana('fondo', x0 + 0.4, x1 - 0.4, v0, v1, ZF, {vidrio: OSC, marco: MAR, nx: 2});
    }, {margenX: 0, margenY: 0});
  };
  atico(2.3, 13.8, 5);
  atico(18.9, 31.2, 6);
  ventana('frente', 5.8, 9.4, 12.4, 14.4, 5, {vidrio: AZUL, marco: MAR, nx: 4});
  ventana('frente', 10.2, 13.4, 12.4, 14.4, 5, {vidrio: AZUL, marco: MAR, nx: 3});
  ventana('der', 5.2, 7.0, 12.8, 14.3, 13.8, {vidrio: AZUL, marco: MAR, nx: 2});
  ventana('frente', 22.6, 25.0, 12.4, 14.4, 6, {vidrio: AZUL, marco: MAR, nx: 3});

  // left glazed room, almost flush with the facade
  caja(2.4, 5.4, YP, 13.85, 0.22, 5, 'vidrio', 0x8fa09f);
  ventana('frente', 2.4, 5.4, 12.38, 13.85, 0.22, {vidrio: 0x93a5a4, marco: MAR});
  for (const x of [2.75, 5.05]) caja(x - 0.03, x + 0.03, 12.38, 13.85, 0.14, 0.24, 'metal', MAR);
  ventana('izq', 0.25, 4.95, 12.38, 13.85, 2.4, {vidrio: 0x93a5a4, marco: MAR, nx: 4});
  ventana('der', 0.25, 4.95, 12.38, 13.85, 5.4, {vidrio: 0x93a5a4, marco: MAR, nx: 4});
  caja(2.25, 5.55, 13.85, 14.03, 0.02, 5, 'metal', 0x2e2d2c);

  // right glazed room, set behind the railing
  caja(25.3, 30.9, YP, 14.2, 1.3, 6, 'vidrio', 0x71807f);
  ventana('frente', 25.3, 30.9, 12.35, 14.2, 1.3, {vidrio: 0x7c8b8b, marco: 0x8b8d8a, nx: 4});
  ventana('izq', 1.35, 5.95, 12.35, 14.2, 25.3, {vidrio: 0x7c8b8b, marco: 0x8b8d8a, nx: 3});
  ventana('der', 1.35, 5.95, 12.35, 14.2, 30.9, {vidrio: 0x7c8b8b, marco: 0x8b8d8a, nx: 3});
  caja(25.05, 31.1, 14.2, 14.36, 1.0, 6, 'metal', 0x4a2f28);

  // pitched skylight on the right terrace
  inclinado(20.3, 22.2, YP, 3.6, 14.1, 6, 'liso', 0x7d6648);
  cuad([20.3, YP, 3.6], [20.3, YP, 6], [20.3, 14.1, 6], [20.3, 14.1, 6], 'liso', 0x6b563c);
  cuad([22.2, YP, 3.6], [22.2, YP, 6], [22.2, 14.1, 6], [22.2, 14.1, 6], 'liso', 0x6b563c);

  // terrace railings
  const yb = YP + 0.08, ob = {alto: 0.9, color: HIERRO, cada: 0.17};
  baranda('frente', 5.55, 13.75, yb, 0.08, ob);
  baranda('der', 0.08, 4.9, yb, 13.72, ob);
  baranda('frente', 18.95, 31.15, yb, 0.08, {alto: 0.6, color: HIERRO, cada: 0.17});
  baranda('izq', 0.08, 5.9, yb, 18.98, {alto: 0.6, color: HIERRO, cada: 0.17});
  baranda('der', 0.08, 5.9, yb, 31.12, {alto: 0.6, color: HIERRO, cada: 0.17});

  // chimneys and roof lights
  for (const [x, z] of [[8.2, 9], [21.5, 11]]){
    caja(x, x + 0.9, 15.0, 15.8, z, z + 0.9, 'ladrillo', 0xa8694c);
    caja(x - 0.06, x + 0.96, 15.8, 15.9, z - 0.06, z + 0.96, 'concreto', SILL);
  }
  for (const x of [6.5, 24]){
    caja(x, x + 2.6, 15.0, 15.7, 17, 20, 'concreto', REV2);
    techo(x, x + 2.6, 17, 20, 15.71, 'concreto', 0x77685e);
  }
}
