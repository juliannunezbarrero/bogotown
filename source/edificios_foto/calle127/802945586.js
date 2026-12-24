export const medidas = { ancho: 19.9, fondo: 31.1, alto: 5.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9654a, BR2 = 0x8f5440, W = 0xe6e5df, RF = 0x85847f, RF2 = 0x74736f, RD = 0x55565a;
  const CON = 0xb3a78f, BLK = 0x25262a, GL = 0x6f8288, BLUE = 0x24386f;
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
  const tri = (a, b, c, m, k) => cuad(a, b, mid(b, c), c, m, k);

  // ---------- Main left body ----------
  caja(0.95, 11.4, 0, 3.05, 0.9, 12.6, 'ladrillo', BR);
  caja(0.93, 11.42, 0, 0.18, 0.86, 1.2, 'concreto', 0x8a7f74);
  // eaves and fascia
  caja(0.1, 11.6, 3.0, 3.2, 0.3, 1.2, 'liso', W);
  caja(0.95, 11.6, 3.0, 3.2, 1.2, 12.8, 'liso', W);
  cuad([0.1, 3.0, 0.3], [0.95, 3.0, 12.8], [0.95, 3.2, 12.8], [0.1, 3.2, 0.3], 'liso', W);
  cuad([0.1, 3.0, 0.3], [0.95, 3.0, 12.8], [1.0, 3.0, 12.8], [1.0, 3.0, 0.3], 'liso', W);
  // gutter
  caja(0.1, 11.2, 3.08, 3.2, 0.2, 0.32, 'metal', 0xd4d3cd);

  // main roof
  const rA = [6.2, 5.7, 6.5], rB = [13.5, 5.7, 6.5];
  cuad([0.1, 3.2, 0.3], [11.6, 3.2, 0.3], rB, rA, 'concreto', RF);
  cuad([0.95, 3.2, 12.8], [11.6, 3.2, 12.8], rB, rA, 'concreto', RF);
  tri([0.1, 3.2, 0.3], [0.95, 3.2, 12.8], rA, 'concreto', RF2);
  // exposed right edge of the main roof, over the lower roof
  cuad([11.6, 2.95, 0.3], [11.6, 3.2, 0.3], rB, [13.5, 3.2, 6.5], 'concreto', RF2);
  cuad([11.6, 2.95, 12.8], [11.6, 3.2, 12.8], rB, [13.5, 3.2, 6.5], 'concreto', RF2);
  // ridge cap
  caja(6.2, 13.5, 5.62, 5.75, 6.4, 6.6, 'concreto', RF2);

  // skylight on the front slope
  const yr = z => 3.2 + (z - 0.3) * 2.5 / 6.2;
  cuad([8.2, yr(4.5) + 0.03, 4.5], [10.0, yr(4.5) + 0.03, 4.5], [10.0, yr(5.5) + 0.03, 5.5], [8.2, yr(5.5) + 0.03, 5.5], 'metal', 0xa9aaa6);
  for (let i = 0; i < 2; i++) {
    const a = 8.28 + i * 0.86;
    cuad([a, yr(4.58) + 0.06, 4.58], [a + 0.78, yr(4.58) + 0.06, 4.58], [a + 0.78, yr(5.42) + 0.06, 5.42], [a, yr(5.42) + 0.06, 5.42], 'vidrio', 0x7f8c90);
  }

  // left black chimney
  caja(7.1, 7.75, 3.7, 4.2, 2.2, 2.8, 'concreto', 0x6d6c69);
  caja(7.15, 7.7, 4.2, 4.85, 2.25, 2.75, 'metal', BLK);
  caja(7.08, 7.77, 4.85, 4.95, 2.18, 2.82, 'metal', BLK);

  // narrow tall windows on the left stretch
  ventana('frente', 3.1, 3.95, 0.85, 2.7, 0.9, {vidrio: GL, marco: W, grosor: 0.1, nx: 2, ny: 1});
  ventana('frente', 5.45, 6.2, 0.85, 2.7, 0.9, {vidrio: GL, marco: W, grosor: 0.1, nx: 2, ny: 1});
  caja(3.0, 4.05, 0.75, 0.85, 0.8, 0.95, 'ladrillo', BR2);
  caja(5.35, 6.3, 0.75, 0.85, 0.8, 0.95, 'ladrillo', BR2);
  // corner post and downspout
  caja(0.35, 0.47, 0, 3.0, 0.5, 0.62, 'liso', W);
  caja(7.3, 7.4, 0, 3.0, 0.8, 0.9, 'metal', W);

  // ---------- Bay window ----------
  const bay = [[8.15, 0.92], [8.5, 0.42], [10.4, 0.42], [10.75, 0.92]];
  const band = (P, y0, y1, m, k) => {
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[i], b = P[i + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, k);
    }
  };
  band(bay, 0, 0.55, 'ladrillo', BR);
  band(bay, 0.55, 0.7, 'liso', W);
  band(bay, 0.7, 2.5, 'vidrio', GL);
  band(bay, 2.5, 2.68, 'liso', W);
  bay.forEach(p => caja(p[0] - 0.06, p[0] + 0.06, 0.55, 2.68, p[1] - 0.05, p[1] + 0.07, 'liso', W));
  ventana('frente', 8.56, 10.34, 0.7, 2.5, 0.42, {vidrio: GL, marco: W, grosor: 0.09, nx: 3, ny: 1});
  caja(8.56, 10.34, 1.98, 2.04, 0.37, 0.44, 'liso', W);
  const cap = [[7.95, 0.92], [8.35, 0.22], [10.55, 0.22], [10.95, 0.92]];
  band(cap, 2.68, 2.82, 'concreto', RF2);
  cuad([7.95, 2.82, 0.92], [8.35, 2.82, 0.22], [10.55, 2.82, 0.22], [10.95, 2.82, 0.92], 'concreto', RF);
  cuad([7.95, 2.68, 0.92], [8.35, 2.68, 0.22], [10.55, 2.68, 0.22], [10.95, 2.68, 0.92], 'liso', W);
  // slim window beside the bay
  ventana('frente', 10.92, 11.34, 0.7, 2.65, 0.9, {vidrio: GL, marco: W, grosor: 0.06, nx: 2, ny: 4});

  // ---------- Right wing (lower roof) ----------
  caja(11.4, 19.5, 0, 2.95, 1.6, 12.6, 'ladrillo', BR);
  caja(11.2, 19.75, 2.85, 3.05, 0.06, 12.8, 'liso', W);
  caja(11.2, 19.75, 2.95, 3.06, 0, 0.1, 'metal', 0xd4d3cd);
  const lA = [11.2, 4.2, 5.5], lB = [18.3, 4.2, 5.5];
  cuad([11.2, 3.05, 0], [19.75, 3.05, 0], lB, lA, 'concreto', RF);
  cuad([11.2, 3.05, 12.8], [19.75, 3.05, 12.8], lB, lA, 'concreto', RF);
  tri([19.75, 3.05, 0], [19.75, 3.05, 12.8], lB, 'concreto', RF2);

  // porch column and beam
  caja(11.5, 11.8, 0, 2.85, 0.3, 0.6, 'liso', W);
  caja(11.44, 11.86, 0, 0.2, 0.24, 0.66, 'liso', W);
  caja(11.44, 11.86, 2.65, 2.85, 0.24, 0.66, 'liso', W);

  // brick layer with arched opening
  const d0 = 12.75, d1 = 14.75, zf = 1.25;
  caja(11.95, d0, 0, 2.85, zf, 1.6, 'ladrillo', BR);
  caja(d1, 15.5, 0, 2.85, zf, 1.6, 'ladrillo', BR);
  const n = 12, arc = t => 2.05 + 0.5 * Math.sqrt(Math.max(0, 1 - t * t));
  for (let i = 0; i < n; i++) {
    const a = d0 + (d1 - d0) * i / n, b = d0 + (d1 - d0) * (i + 1) / n;
    const ya = arc(-1 + 2 * i / n), yb = arc(-1 + 2 * (i + 1) / n);
    cuad([a, ya, zf], [b, yb, zf], [b, 2.85, zf], [a, 2.85, zf], 'ladrillo', BR);
    cuad([a, ya, zf], [b, yb, zf], [b, yb, 1.6], [a, ya, 1.6], 'ladrillo', BR2);
    cuad([a, ya, zf - 0.02], [b, yb, zf - 0.02], [b, yb + 0.16, zf - 0.02], [a, ya + 0.16, zf - 0.02], 'ladrillo', BR2);
  }
  // blue double door with small panes
  caja(d0, d1, 0, 2.6, 1.52, 1.6, 'liso', BLUE);
  rejilla(d0 + 0.06, d1 - 0.06, 0.45, 2.45, 8, 6, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 1.505, 'vidrio', 0x35466f);
  }, {margenX: 0.035, margenY: 0.035});
  for (let i = 0; i <= 4; i++) {
    const x = d0 + 0.04 + (d1 - d0 - 0.08) * i / 4;
    caja(x - 0.035, x + 0.035, 0, 2.5, 1.46, 1.53, 'liso', 0x1d2f63);
  }
  caja(d0, d1, 0, 0.1, 1.2, 1.6, 'concreto', 0x8d8378);

  // bowed concrete volume under the eaves
  const bow = [[15.4, 1.62], [15.52, 0.95], [16.0, 0.6], [16.7, 0.44], [17.35, 0.4], [18.0, 0.44], [18.7, 0.6], [19.18, 0.95], [19.3, 1.62]];
  band(bow, 0, 0.22, 'concreto', 0x8f8674);
  band(bow, 0.22, 2.6, 'concreto', CON);
  const bc = bow.map(p => [17.35 + (p[0] - 17.35) * 1.06, p[1] > 1.5 ? p[1] : p[1] - 0.14]);
  band(bc, 2.56, 2.74, 'concreto', RF2);
  for (let i = 0; i < 4; i++) {
    const a = bc[i], b = bc[i + 1], c = bc[7 - i], d = bc[8 - i];
    if (i < 3) {
      [2.56, 2.74].forEach(y => cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], 'concreto', RF));
    } else {
      [2.56, 2.74].forEach(y => tri([a[0], y, a[1]], [b[0], y, b[1]], [d[0], y, d[1]], 'concreto', RF));
    }
  }
  // downspout at the right end
  caja(19.36, 19.46, 0, 2.9, 1.5, 1.6, 'metal', W);

  // right black chimney
  caja(17.3, 18.0, 3.6, 4.25, 4.3, 4.95, 'concreto', 0x8b8a86);
  caja(17.36, 17.94, 4.25, 4.95, 4.36, 4.89, 'metal', BLK);
  caja(17.28, 18.02, 4.95, 5.05, 4.28, 4.97, 'metal', BLK);

  // ---------- Attic dormer ----------
  caja(13.4, 17.2, 3.1, 4.97, 5.2, 8.6, 'ladrillo', BR);
  caja(13.3, 16.2, 3.1, 5.05, 4.4, 5.3, 'ladrillo', BR2);
  // trapezoidal window
  const zt = 4.34;
  cuad([14.05, 4.05, zt], [16.05, 4.05, zt], [15.75, 5.0, zt], [14.35, 5.0, zt], 'liso', W);
  cuad([14.05, 4.05, zt], [14.35, 5.0, zt], [14.35, 5.0, 4.42], [14.05, 4.05, 4.42], 'liso', W);
  cuad([16.05, 4.05, zt], [15.75, 5.0, zt], [15.75, 5.0, 4.42], [16.05, 4.05, 4.42], 'liso', W);
  const zg = zt - 0.02;
  cuad([14.18, 4.14, zg], [14.5, 4.14, zg], [14.62, 4.92, zg], [14.42, 4.92, zg], 'vidrio', GL);
  cuad([14.57, 4.14, zg], [15.53, 4.14, zg], [15.43, 4.92, zg], [14.68, 4.92, zg], 'vidrio', GL);
  cuad([15.6, 4.14, zg], [15.92, 4.14, zg], [15.68, 4.92, zg], [15.49, 4.92, zg], 'vidrio', GL);
  caja(14.35, 15.77, 4.66, 4.7, zg - 0.03, zt + 0.02, 'liso', W);
  // dormer roof
  const e0 = [13.1, 5.12, 4.05], e1 = [16.3, 5.12, 4.05], e2 = [17.6, 4.97, 4.95], e3 = [17.6, 4.97, 8.8], rC = [16.0, 5.72, 6.5];
  const eL = [12.75, 4.7, 4.05];
  cuad(e0, e1, rC, [13.5, 5.72, 6.5], 'concreto', RF);
  tri(eL, e0, [13.5, 5.72, 6.5], 'concreto', RF2);
  tri(e1, e2, rC, 'concreto', RF);
  tri(e2, e3, rC, 'concreto', RF2);
  cuad(e3, [12.9, 4.97, 8.8], [13.5, 5.72, 6.5], rC, 'concreto', RF);
  // dormer fascia and soffit
  const dn = (p, h) => [p[0], p[1] - h, p[2]];
  [[eL, e0], [e0, e1], [e1, e2], [e2, e3]].forEach(s =>
    cuad(dn(s[0], 0.14), dn(s[1], 0.14), s[1], s[0], 'liso', 0xcfcdc5));
  cuad([13.1, 4.98, 4.05], [16.3, 4.98, 4.05], [16.3, 4.98, 5.3], [13.1, 4.98, 5.3], 'liso', 0xcfcdc5);
  cuad([16.2, 4.9, 4.3], [17.6, 4.85, 4.95], [17.6, 4.85, 8.8], [16.2, 4.9, 8.8], 'liso', 0xcfcdc5);
  ventana('fondo', 14.4, 16.2, 4.25, 4.8, 8.6, {vidrio: GL, marco: W, nx: 3});

  // ---------- Left side ----------
  [2.4, 5.2, 8.0, 10.6].forEach(z =>
    ventana('izq', z, z + 1.2, 0.95, 2.6, 0.95, {vidrio: GL, marco: W, grosor: 0.09, nx: 2, ny: 1}));

  // ---------- Middle rear wing, white walls ----------
  caja(1.8, 16.0, 0, 2.95, 12.5, 21.55, 'liso', 0xe3e0d8);
  caja(1.55, 16.15, 2.85, 3.05, 12.7, 21.75, 'liso', W);
  const mA = [5.6, 4.9, 17.2], mB = [12.1, 4.9, 17.2];
  cuad([1.55, 3.05, 12.7], [16.15, 3.05, 12.7], mB, mA, 'concreto', RD);
  cuad([1.55, 3.05, 21.75], [16.15, 3.05, 21.75], mB, mA, 'concreto', RD);
  tri([1.55, 3.05, 12.7], [1.55, 3.05, 21.75], mA, 'concreto', RD);
  tri([16.15, 3.05, 12.7], [16.15, 3.05, 21.75], mB, 'concreto', RD);
  [13.8, 16.4, 19.0].forEach(z => {
    ventana('izq', z, z + 1.4, 0.95, 2.45, 1.8, {vidrio: GL, marco: 0xf0efea, nx: 2});
    ventana('der', z, z + 1.4, 0.95, 2.45, 16.0, {vidrio: GL, marco: 0xf0efea, nx: 2});
  });

  // ---------- Back wing ----------
  caja(3.9, 13.9, 0, 2.95, 21.5, 30.6, 'liso', 0xe3e0d8);
  caja(3.6, 14.2, 2.85, 3.05, 21.7, 30.85, 'liso', W);
  const bA = [8.9, 4.6, 18.0], bB = [8.9, 4.6, 26.8];
  cuad([3.6, 3.05, 21.75], [3.6, 3.05, 30.85], bB, bA, 'concreto', RD);
  cuad([14.2, 3.05, 21.75], [14.2, 3.05, 30.85], bB, bA, 'concreto', RD);
  tri([3.6, 3.05, 30.85], [14.2, 3.05, 30.85], bB, 'concreto', RD);
  [23.0, 25.6, 28.2].forEach(z => {
    ventana('izq', z, z + 1.4, 0.95, 2.45, 3.9, {vidrio: GL, marco: 0xf0efea, nx: 2});
    ventana('der', z, z + 1.4, 0.95, 2.45, 13.9, {vidrio: GL, marco: 0xf0efea, nx: 2});
  });
  ventana('fondo', 4.8, 6.6, 0.95, 2.45, 30.6, {vidrio: GL, marco: 0xf0efea, nx: 2});
  ventana('fondo', 7.7, 10.1, 0.08, 2.45, 30.6, {vidrio: GL, marco: 0xf0efea, nx: 3});
  ventana('fondo', 11.2, 13.0, 0.95, 2.45, 30.6, {vidrio: GL, marco: 0xf0efea, nx: 2});
}
