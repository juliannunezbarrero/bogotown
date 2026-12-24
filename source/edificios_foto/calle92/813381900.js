export const medidas = { ancho: 19.6, fondo: 26.9, alto: 19.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8704f, BR2 = 0xb57c5a, BRD = 0x8d5b41, HOOD = 0xba8767;
  const MET = 0x2a3236, DARK = 0x171b1e, ROOF = 0x77726b, CON = 0x9b9488;
  const PB = 4.4, H = 2.9, TOP = 17.7;

  // ---------- main masses ----------
  caja(2.8, 16.4, 0, PB, 1.0, 26.6, 'ladrillo', BR);
  caja(3.15, 16.05, PB, 17.4, 0.05, 23.8, 'ladrillo', BR);
  techo(3.15, 16.05, 0.3, 23.8, 17.42, 'concreto', ROOF);
  techo(2.8, 16.4, 24, 26.6, PB + 0.02, 'concreto', ROOF);
  caja(3.15, 16.05, 17.4, 17.85, 0.05, 0.35, 'ladrillo', BR2);
  caja(3.15, 16.05, PB, 17.9, 23.75, 24, 'ladrillo', BR);
  // stair and lift core on the roof
  caja(7.4, 12.0, 17.4, 19.1, 10, 15, 'ladrillo', BR);
  caja(7.3, 12.1, 19.05, 19.2, 9.9, 15.1, 'concreto', CON);

  // ---------- front piers with corbelled feet ----------
  const piers = [[2.8, 3.5, 18.2], [6.7, 8.1, 19.1], [11.1, 12.5, 19.1], [15.4, 16.4, 18.2]];
  piers.forEach(function(q){
    const a = q[0], b = q[1], t = q[2];
    caja(a, b, PB, t, 0, 1.7, 'ladrillo', BR2);
    caja(a, b, t, t + 0.07, 0, 1.7, 'concreto', BRD);
    cuad([a, PB, 0], [b, PB, 0], [b, 3.3, 1.0], [a, 3.3, 1.0], 'ladrillo', BRD);
    [a + 0.01, b - 0.01].forEach(function(x){
      cuad([x, PB, 0], [x, PB, 1.0], [x, 3.3, 1.0], [x, 3.35, 0.95], 'ladrillo', BR);
    });
  });

  // ---------- glazed bays, left edge chamfered ----------
  const P = -0.35, CH = 0.55;
  const bays = [[3.5, 6.7], [8.1, 11.1], [12.5, 15.4]];
  bays.forEach(function(bay, bi){
    const a = bay[0], b = bay[1], m = a + CH;
    function diag(t0, t1, y0, y1, off, mat, col){
      const p = function(t, y){ return [a + CH * t - off * 0.54, y, P * t - off * 0.84]; };
      cuad(p(t0, y0), p(t1, y0), p(t1, y1), p(t0, y1), mat, col);
    }
    function band(y0, y1, col, nx, ny){
      ventana('frente', m, b, y0, y1, P, {vidrio: col, marco: MET, grosor: 0.07, saliente: 0.05, nx: nx, ny: ny});
      diag(0, 1, y0, y1, 0, 'vidrio', col);
      diag(0, 1, y0, y0 + 0.08, 0.03, 'metal', MET);
      diag(0, 1, y1 - 0.08, y1, 0.03, 'metal', MET);
    }
    // solid backing and closed right side
    caja(m, b, PB, TOP, P + 0.02, 0.06, 'metal', MET);
    cuad([a, PB, 0], [m, PB, P], [b, PB, P], [b, PB, 0.05], 'metal', DARK);
    cuad([a, TOP, 0], [m, TOP, P], [b, TOP, P], [b, TOP, 0.05], 'ladrillo', BRD);
    for (let f = 0; f < 4; f++) {
      const y = PB + f * H;
      const glass = f === 0 ? (bi === 0 ? 0x807d65 : 0x3b4143)
                  : f === 1 ? 0x77745e : f === 2 ? 0x46525a : 0x596871;
      band(y, y + 0.72, DARK, 1, 1);
      band(y + 0.72, y + 1.08, glass, 1, 1);
      band(y + 1.08, y + H, glass, 1, 1);
    }
    band(PB + 4 * H, TOP, 0x83939d, 1, 1);
    diag(0, 0.13, PB, TOP, 0.045, 'metal', MET);
    diag(0.87, 1, PB, TOP, 0.045, 'metal', MET);
    // brick coping above the glass
    caja(m, b, TOP, TOP + 0.15, P, 0.06, 'ladrillo', BRD);
    diag(0, 1, TOP, TOP + 0.15, 0, 'ladrillo', BRD);
    cuad([a, TOP + 0.15, 0], [m, TOP + 0.15, P], [m, TOP + 0.15, 0.06], [a, TOP + 0.15, 0.06], 'ladrillo', BRD);
  });

  // ---------- side facades: brick fins and tall recessed glazing ----------
  const solid = [[1.7, 5.2, 18.1], [7.2, 9.4, 17.9], [11.3, 12.9, 17.9], [14.8, 17.0, 17.9], [18.9, 24, 17.9]];
  const gaps = [[5.2, 7.2], [9.4, 11.3], [12.9, 14.8], [17.0, 18.9]];
  [0, 1].forEach(function(s){
    const xa = s ? 16.05 : 2.8, xb = s ? 16.4 : 3.15;
    const cara = s ? 'der' : 'izq', wp = s ? 16.05 : 3.15;
    solid.forEach(function(q){
      caja(xa, xb, PB, q[2], q[0], q[1], 'ladrillo', BR2);
    });
    gaps.forEach(function(g){
      caja(xa, xb, PB, 6.0, g[0], g[1], 'ladrillo', BR2);
      caja(xa, xb, 17.05, 17.6, g[0], g[1], 'ladrillo', BR2);
      for (let f = 0; f < 4; f++) {
        const y0 = f === 0 ? 6.0 : PB + f * H + 0.6;
        const y1 = f === 3 ? 17.05 : PB + (f + 1) * H;
        ventana(cara, g[0], g[1], y0, y1, wp,
          {vidrio: f > 1 ? 0x8e9ca4 : 0x6b787f, marco: MET, nx: 1, ny: f === 3 ? 2 : 1, saliente: 0.08});
        if (f < 3) pano(cara, g[0], g[1], y1, y1 + 0.6, s ? wp + 0.03 : wp - 0.03, 'vidrio', DARK);
      }
    });
  });

  // ---------- back facade ----------
  rejilla(3.4, 15.8, PB + 0.3, PB + 0.3 + 4 * H, 4, 4, function(a0, a1, y0, y1){
    ventana('fondo', a0, a1, y0 + 0.65, y1 - 0.35, 24, {vidrio: 0x5d6a72, marco: MET, nx: 2});
  }, {margenX: 0.45, margenY: 0});
  rejilla(3.4, 15.8, 1.0, 3.4, 4, 1, function(a0, a1, y0, y1){
    ventana('fondo', a0, a1, y0, y1, 26.6, {vidrio: 0x4a555b, marco: MET, nx: 2});
  }, {margenX: 0.5, margenY: 0});
  baranda('fondo', 2.9, 16.3, PB, 26.5, {alto: 1.0, color: MET, cada: 0.35});

  // ---------- low side wings with chamfered hoods and glazed lean-tos ----------
  function wing(x0, x1, left){
    caja(x0, x1, 0, 5.0, 2.3, 26.6, 'ladrillo', BR);
    techo(x0, x1, 2.3, 26.6, 5.02, 'concreto', ROOF);
    const zf = 1.25, c = 0.4;
    caja(x0, x1, 3.7, 4.75, zf, 2.35, 'ladrillo', HOOD);
    // sloping upper face of the hood
    cuad([x0, 4.75, zf], [x1, 4.75, zf], [x1 - c, 5.3, 1.75], [x0 + c, 5.3, 1.75], 'ladrillo', HOOD);
    cuad([x0, 4.75, zf], [x0 + c, 5.3, 1.75], [x0 + c, 5.3, 2.35], [x0, 4.75, 2.35], 'ladrillo', HOOD);
    cuad([x1, 4.75, zf], [x1 - c, 5.3, 1.75], [x1 - c, 5.3, 2.35], [x1, 4.75, 2.35], 'ladrillo', HOOD);
    caja(x0 + c, x1 - c, 4.7, 5.3, 1.75, 2.35, 'ladrillo', HOOD);
    // glazed lean-to
    const g0 = left ? x0 + 0.15 : x0, g1 = left ? x1 : x1 - 0.15;
    const zg = 1.95, zb = 4.9, yl = 6.35, yh = 7.0;
    caja(g0, g1, 5.0, yl, zg, zb, 'vidrio', 0x3a464b);
    ventana('frente', g0, g1, 5.25, yl, zg, {vidrio: 0x3f4c51, marco: MET, nx: 3, ny: 1});
    ventana(left ? 'izq' : 'der', zg, zb, 5.05, yl, left ? g0 : g1, {vidrio: 0x3f4c51, marco: MET, nx: 3});
    cuad([g0, yl, zg], [g1, yl, zg], [g1, yh, zb], [g0, yh, zb], 'vidrio', 0x66757b);
    cuad([g0, yl, zb], [g1, yl, zb], [g1, yh, zb], [g0, yh, zb], 'metal', MET);
    [g0, g1].forEach(function(x){
      cuad([x, yl, zg], [x, yl, zb], [x, yh, zb], [x, yl + 0.03, zg], 'vidrio', 0x4a585e);
    });
    for (let i = 0; i <= 3; i++) {
      const x = g0 + (g1 - g0 - 0.06) * i / 3;
      cuad([x, yl + 0.03, zg], [x + 0.06, yl + 0.03, zg], [x + 0.06, yh + 0.03, zb], [x, yh + 0.03, zb], 'metal', MET);
    }
    // terrace railing
    baranda(left ? 'izq' : 'der', 5.0, 26.4, 5.0, left ? x0 + 0.1 : x1 - 0.1, {alto: 1.3, color: MET, cada: 0.4});
    baranda('fondo', x0 + 0.1, x1 - 0.1, 5.0, 26.5, {alto: 1.3, color: MET, cada: 0.4});
  }
  wing(0.1, 2.8, true);
  wing(16.4, 19.5, false);

  // ---------- main entrance, left ----------
  caja(0.1, 0.42, 0, 3.7, 1.25, 2.35, 'ladrillo', BR2);
  caja(2.4, 2.8, 0, 3.7, 1.25, 2.35, 'ladrillo', BR2);
  caja(0.42, 2.4, 0.9, 3.7, 2.2, 2.32, 'liso', 0x281c1a);
  for (let i = 0; i < 9; i++) {
    const y = 1.0 + i * 0.22;
    cuad([1.38, y, 2.18], [1.38, y + 0.05, 2.18], [0.48, y + 0.75, 2.18], [0.48, y + 0.7, 2.18], 'liso', 0x49352f);
    cuad([1.44, y, 2.18], [1.44, y + 0.05, 2.18], [2.34, y + 0.75, 2.18], [2.34, y + 0.7, 2.18], 'liso', 0x49352f);
  }
  caja(1.38, 1.44, 0.9, 3.7, 2.15, 2.2, 'metal', 0x120e0e);
  // steps and landing
  caja(0.42, 2.4, 0, 0.9, 0.2, 2.25, 'ladrillo', 0xa0604c);
  for (let i = 0; i < 4; i++) {
    const z = -1.0 + i * 0.35, h = 0.225 * (i + 1);
    caja(0.42, 2.4, 0, h, z, 0.25 + i * 0.01, 'ladrillo', 0xa0604c);
    caja(0.42, 2.4, h - 0.06, h + 0.01, z - 0.02, z + 0.08, 'concreto', CON);
  }
  caja(0.1, 0.42, 0, 1.3, -1.0, 1.25, 'concreto', 0x786f61);

  // ---------- right wing ground floor ----------
  caja(16.4, 16.8, 0, 3.7, 1.25, 2.35, 'ladrillo', BR2);
  caja(19.1, 19.5, 0, 3.7, 1.25, 2.35, 'ladrillo', BR2);
  ventana('frente', 16.8, 19.1, 1.7, 3.6, 2.3, {vidrio: 0x7f8c92, marco: MET, nx: 2, ny: 2});

  // ---------- ground floor under the bays ----------
  ventana('frente', 3.6, 6.6, 3.55, 4.3, 1.0, {vidrio: DARK, marco: MET, nx: 3});
  ventana('frente', 8.3, 10.9, 1.9, 4.3, 1.0, {vidrio: 0x20272a, marco: MET, nx: 3});
  ventana('frente', 12.7, 15.2, 1.9, 4.3, 1.0, {vidrio: 0x20272a, marco: MET, nx: 3});
  aviso('frente', 4.9, 6.0, 3.02, 3.36, 0.96, '8-37', {fondo: BR, tinta: 0x1b1715});
  caja(6.45, 6.7, 3.15, 3.35, 0.8, 1.0, 'metal', 0x8a8a84);

  // garage gate with chevron slats
  caja(3.5, 8.25, 0, 2.45, 0.9, 1.02, 'metal', 0x14171a);
  for (let l = 0; l < 4; l++) {
    const a = 3.55 + l * 1.17, b = a + 1.1, up = l % 2 === 0;
    for (let i = 0; i < 8; i++) {
      const y = 0.08 + i * 0.22, ya = up ? y : y + 0.65, yb = up ? y + 0.65 : y;
      cuad([a, ya, 0.87], [b, yb, 0.87], [b, yb + 0.06, 0.87], [a, ya + 0.06, 0.87], 'metal', 0x353b40);
    }
  }
  caja(3.4, 8.4, 2.45, 2.65, 0.8, 1.02, 'concreto', CON);

  // ---------- brick planters ----------
  caja(2.4, 3.4, 0, 1.6, -1.1, 1.05, 'ladrillo', BR2);
  caja(2.4, 3.4, 1.6, 1.68, -1.1, 1.0, 'ladrillo', BRD);
  caja(2.55, 3.25, 1.68, 2.05, -0.9, 0.9, 'liso', 0x4c6236);
  caja(8.4, 16.4, 0, 1.55, -1.2, 1.05, 'ladrillo', BR2);
  caja(16.4, 19.5, 0, 1.55, -1.2, 2.35, 'ladrillo', BR2);
  caja(8.4, 19.5, 1.55, 1.63, -1.2, -0.85, 'ladrillo', BRD);
  caja(8.4, 8.7, 1.55, 1.63, -0.85, 1.0, 'ladrillo', BRD);
  caja(8.7, 19.4, 1.55, 1.85, -0.85, 0.3, 'liso', 0x6f8036);
  for (let i = 0; i < 9; i++) {
    const x = 8.9 + i * 1.15;
    caja(x, x + 0.8, 1.8, 2.05 + (i * 3 % 4) * 0.09, -0.6, 0.25, 'liso', i % 2 ? 0x48622f : 0x587138);
  }
  // ventilation grille in the planter wall
  caja(10.6, 11.2, 0.25, 0.95, -1.24, -1.18, 'metal', 0x1c1c1c);
}
