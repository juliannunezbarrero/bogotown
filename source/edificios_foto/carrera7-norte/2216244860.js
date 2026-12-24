export const medidas = { ancho: 49.9, fondo: 17.1, alto: 19.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb5734c, LAD2 = 0xa8663f, AZ = 0x2c407e, AZO = 0x1d2c5c, COL = 0x5b6b79;
  const BL = 0xdfe2e2, MAR = 0xc4c8ca, OSC = 0x20252a, TEJA = 0x98a49b, TEJA2 = 0x84918a;
  const CORT = [0xb9c0c4, 0x8f9aa2, 0xc9ccca, 0x5c6870, 0xa9b2ba, 0x76828a, 0xd0cfc6];
  const P = 0.9, F = 0.7, B = 1.6, Q = 4.2, R = 9, W = 11.2, Z = 15.9, E = 16.6, C = 19.2;
  const h = z => z <= R ? E + (C - E) * (z - P) / (R - P) : C - (C - E) * (z - R) / (Z - R);
  const bloques = [[2, 8.4], [14.5, 21], [23.4, 29.9], [36, 42.4]];
  const vanos = [[8.4, 14.5], [29.9, 36]];
  const sill = i => 4.9 + 2.5 * i;

  // ---------- volumes ----------
  caja(2, 42.4, 0, E, Q, R, 'ladrillo', LAD);
  caja(2, 42.4, 0, 2.7, 3.6, Q, 'ladrillo', LAD2);
  caja(5.5, 39, 0, E, R, W, 'ladrillo', LAD);
  caja(3.5, 44.2, 0, E, W, Z, 'ladrillo', LAD);
  caja(42.4, 44.2, 0, E, Q, R, 'ladrillo', LAD);
  caja(44.2, 47.6, 0, E, 14.2, Z, 'ladrillo', LAD);
  techo(44.2, 47.6, 14.2, Z, E + 0.02, 'concreto', 0x8d8a84);
  // the right light well is open between the middle and rear bodies
  bloques.forEach(b => caja(b[0], b[1], 2.7, E, P, Q, 'ladrillo', LAD));
  vanos.forEach(b => caja(b[0], b[1], 2.7, E, B, Q, 'ladrillo', LAD));

  // oblique left side, with stepped top
  const oblicuo = (xa, za, xb, zb, n) => {
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const x0 = xa + (xb - xa) * t0, x1 = xa + (xb - xa) * t1;
      const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
      const y = Math.max(h(z0), h(z1)) + 0.35;
      cuad([x0, 0, z0], [x1, 0, z1], [x1, y, z1], [x0, y, z0], 'ladrillo', LAD);
    }
  };
  oblicuo(0.4, Q, 1.7, R, 4);
  oblicuo(2.2, W, 3.5, Z, 4);
  pano('frente', 0.4, 2, 0, h(Q) + 0.25, Q, 'ladrillo', LAD);
  pano('fondo', 1.7, 2.05, 0, C + 0.35, R, 'ladrillo', LAD);
  pano('frente', 2.2, 3.55, 0, h(W) + 0.3, W, 'ladrillo', LAD);

  // ---------- roof ----------
  const frenteTecho = (x0, x1, z0) => inclinado(x0, x1, h(z0), z0, C, R, 'metal', TEJA);
  frenteTecho(2, 21, P);
  frenteTecho(21, 23.4, Q);
  frenteTecho(23.4, 42.4, P);
  frenteTecho(42.4, 44.2, Q);
  cuad([0.4, h(Q), Q], [2, h(Q), Q], [2, C, R], [1.7, C, R], 'metal', TEJA);
  inclinado(5.5, 39, C, R, h(W), W, 'metal', TEJA);
  inclinado(3.5, 44.2, h(W), W, E, Z, 'metal', TEJA);
  cuad([2.2, h(W), W], [3.5, h(W), W], [3.5, E, Z], [3.5, E, Z - 0.01], 'metal', TEJA);
  vanos.forEach(b => {
    for (let x = b[0] + 0.4; x < b[1] - 0.4; x += 0.6)
      inclinado(x, x + 0.25, h(P) + 0.05, P, C + 0.05, R, 'metal', TEJA2);
  });
  caja(5.5, 39, C - 0.1, C + 0.1, R - 0.15, R + 0.15, 'metal', TEJA2);

  // stepped brick walls that rise above the roof
  const escalera = (x0, x1, za, zb, n) => {
    for (let i = 0; i < n; i++) {
      const z0 = za + (zb - za) * i / n, z1 = za + (zb - za) * (i + 1) / n;
      caja(x0, x1, E - 0.1, Math.max(h(z0), h(z1)) + 0.35, z0, z1, 'ladrillo', LAD);
    }
  };
  [2, 8.15, 14.5, 20.75, 23.4, 29.65, 36, 42.15].forEach(x => {
    escalera(x, x + 0.25, P, R, 5);
    if (x > 5.5 && x < 38) escalera(x, x + 0.25, R, Z, 5);
  });
  escalera(43.95, 44.2, Q, R, 4);
  escalera(43.95, 44.2, W, Z, 4);
  escalera(5.5, 5.75, R, W, 1);
  escalera(38.75, 39, R, W, 1);
  [[1.75, 5.5], [39, 44.2]].forEach(b => caja(b[0], b[1], E - 0.1, C + 0.35, R - 0.25, R, 'ladrillo', LAD));
  [[2.3, 5.5], [39, 44.2]].forEach(b => caja(b[0], b[1], E - 0.1, h(W) + 0.3, W, W + 0.25, 'ladrillo', LAD));
  [[21, 23.4], [0.45, 2], [42.4, 44.2]].forEach(b => caja(b[0], b[1], E - 0.1, h(Q) + 0.25, Q, Q + 0.25, 'ladrillo', LAD));

  // ---------- blue podium and arcade ----------
  caja(1.95, 42.45, 2.7, 3.8, F, Q, 'liso', AZ);
  caja(0.4, 1.95, 2.7, 3.8, 2.2, Q, 'liso', AZ);
  caja(42.45, 44.2, 2.7, 3.8, 2.2, Q, 'liso', AZ);
  caja(1.95, 42.45, 2.62, 2.72, F - 0.06, F + 0.1, 'liso', 0x8b929b);
  const plafon = (x0, x1, z0) => cuad([x0, 2.69, z0], [x1, 2.69, z0], [x1, 2.69, Q], [x0, 2.69, Q], 'liso', 0xb4b4ae);
  plafon(1.95, 42.45, F); plafon(0.4, 1.95, 2.2); plafon(42.45, 44.2, 2.2);
  caja(2, 42.4, 0, 0.12, 0.95, 3.6, 'concreto', 0x9a978f);
  caja(0.5, 2, 0, 0.12, 2.2, Q, 'concreto', 0x9a978f);
  caja(42.4, 44.1, 0, 0.12, 2.2, Q, 'concreto', 0x9a978f);
  [5.4, 11.1, 16.4, 28, 33.3, 39].forEach(x => caja(x - 0.22, x + 0.22, 0, 2.7, 1, 1.5, 'liso', COL));
  caja(21.7, 22.7, 0, 2.7, 1, 1.6, 'liso', COL);
  caja(0.55, 0.97, 0, 2.7, 2.3, 2.75, 'liso', COL);
  caja(43.6, 44.02, 0, 2.7, 2.3, 2.75, 'liso', COL);

  // ---------- windows of the brick blocks ----------
  const rombos = (a0, a1, y0, y1, p) => {
    const H = y1 - y0, L = a1 - a0, D = H * 0.6, g = 0.025;
    for (let s = -D + 0.15; s < L; s += 0.3) {
      const t0 = Math.max(0, -s / D), t1 = Math.min(1, (L - s) / D);
      if (t1 - t0 < 0.08) continue;
      const u0 = s + D * t0, u1 = s + D * t1, v0 = H * t0, v1 = H * t1;
      [0, 1].forEach(m => {
        const A = m ? a1 - u0 : a0 + u0, Bx = m ? a1 - u1 : a0 + u1;
        cuad([A, y0 + v0, p], [A + g, y0 + v0, p], [Bx + g, y0 + v1, p], [Bx, y0 + v1, p], 'liso', BL);
      });
    }
  };
  const pares = [
    [[3.2, 4.9], [5.1, 6.85]],
    [[16.05, 17.8], [18, 19.7]],
    [[24.7, 26.45], [26.65, 28.35]],
    [[37.55, 39.3], [39.5, 41.2]]
  ];
  pares.forEach((par, b) => {
    for (let i = 0; i < 5; i++) par.forEach((w, j) => {
      let c = CORT[(b * 3 + i * 2 + j * 3) % 7];
      if (b === 2 && i === 1) c = j ? 0x343b30 : 0x5265b4;
      if (b === 2 && i === 0) c = 0x4c5450;
      if (b === 2 && i === 3) c = 0x65727a;
      if (b === 1 && i === 1 && j === 1) c = 0xa8444c;
      if (b === 1 && i === 2 && j === 1) c = 0x8587a8;
      if (b === 3 && (i === 0 || i === 2)) c = 0xd3d6d4;
      const y = sill(i);
      ventana('frente', w[0], w[1], y, y + 1.32, P, { vidrio: c, marco: MAR, grosor: 0.05, nx: 2 });
      caja(w[0] - 0.05, w[1] + 0.05, y - 0.08, y, P - 0.07, P + 0.02, 'ladrillo', LAD2);
      if (b === 3 && (i === 0 || i === 2))
        for (let k = 1; k < 7; k++) pano('frente', w[0] + 0.06, w[1] - 0.06, y + k * 0.18, y + k * 0.18 + 0.05, P - 0.05, 'liso', 0x7f8788);
      if (i === 0 && (b === 2 || (b === 1 && j === 1))) rombos(w[0] + 0.04, w[1] - 0.04, y + 0.04, y + 1.28, P - 0.08);
    });
  });
  aviso('frente', 27.55, 28.32, 5.92, 6.2, P - 0.1, 'VENDO', { fondo: 0x2f5fa8, tinta: 0xffffff });
  pano('frente', 27.55, 28.32, 5.66, 5.92, P - 0.1, 'liso', 0xd9d5d8);

  // ---------- blue recessed bays ----------
  vanos.forEach((b, k) => {
    const x0 = b[0], x1 = b[1], m = (x0 + x1) / 2;
    caja(x0, x1, 3.8, 4.4, F + 0.15, B, 'liso', AZ);
    for (let i = 0; i < 5; i++) {
      const y = 4.4 + 2.5 * i, top = i === 4, p = top ? 1.05 : B;
      if (top) {
        caja(x0, x1, y - 0.85, E, 1.05, B, 'liso', AZ);
        cuad([x0, y - 0.86, 1.05], [x1, y - 0.86, 1.05], [x1, y - 0.86, B], [x0, y - 0.86, B], 'liso', AZO);
      } else if (i > 0) caja(x0, x1, y - 0.8, y, B - 0.25, B, 'liso', AZ);
      const y1 = top ? y + 1.8 : y + 1.7;
      [[x0 + 0.05, m - 0.08], [m + 0.08, x1 - 0.05]].forEach((w, j) => {
        let c = CORT[(k * 2 + i * 3 + j * 2 + 2) % 7];
        if (k === 1 && i === 0) c = j ? 0xc6c5ba : 0x46504a;
        if (k === 1 && i === 3) c = j ? 0xaab0b2 : 0x59646a;
        if (k === 1 && i === 1) c = 0xbcc2be;
        ventana('frente', w[0], w[1], y, y1, p, { vidrio: c, marco: MAR, grosor: 0.05, nx: 3 });
        if (i === 0 && k === 1 && j === 0) rombos(w[0] + 0.04, w[1] - 0.04, y + 0.04, y1 - 0.04, p - 0.08);
        if (i === 0 && k === 0) baranda('frente', w[0], w[1], y, p - 0.1, { alto: 1.65, color: BL, cada: 0.2 });
      });
      caja(m - 0.08, m + 0.08, y, y1, p - 0.05, p + 0.02, 'ladrillo', LAD);
    }
  });
  caja(32.8, 33.4, 2.9, 3.25, F - 0.25, F + 0.02, 'metal', 0xc9c8c0);

  // ---------- narrow recesses with terrace and railing ----------
  [[21, 23.4, 1], [0.4, 2, 2.3], [42.4, 44.2, 2.3]].forEach((g, k) => {
    const a = g[0] + 0.12, b = g[1] - 0.12;
    for (let i = 0; i < 5; i++) {
      const y = i ? 4.65 + 2.5 * i : 3.9, y1 = 6.25 + 2.5 * i;
      ventana('frente', a, b, y, y1, Q, { vidrio: [0x5a5550, 0xa59a86, 0x3d4348, 0x9a9690, 0xb8b2a6][i], marco: MAR, grosor: 0.05, nx: 2 });
      if (i < 4) caja(a, b, y1, y1 + 0.9, Q - 0.08, Q + 0.02, 'liso', AZ);
    }
    const x0 = g[0] + (k === 1 ? 0.03 : 0), x1 = g[1] - (k === 2 ? 0.03 : 0);
    caja(x0, x1, 3.8, 4.2, g[2], g[2] + 0.15, 'ladrillo', LAD);
    baranda('frente', x0, x1, 4.2, g[2] + 0.07, { alto: 1.6, color: 0x1b1b1e, cada: 0.16 });
  });
  caja(0.43, 0.58, 3.8, 4.2, 2.3, Q, 'ladrillo', LAD);
  baranda('izq', 2.3, Q, 4.2, 0.5, { alto: 1.6, color: 0x1b1b1e, cada: 0.16 });
  caja(44.02, 44.17, 3.8, 4.2, 2.3, Q, 'ladrillo', LAD);
  baranda('der', 2.3, Q, 4.2, 44.1, { alto: 1.6, color: 0x1b1b1e, cada: 0.16 });

  // ---------- gutters and downpipes ----------
  bloques.forEach(b => caja(b[0], b[1], E - 0.16, E + 0.04, P - 0.16, P + 0.05, 'metal', BL));
  vanos.forEach(b => caja(b[0], b[1], E - 0.16, E + 0.04, P - 0.05, 1.1, 'metal', BL));
  [8.2, 14.7, 29.6, 36.25].forEach((x, i) => {
    caja(x - 0.06, x + 0.06, 3.4, E - 0.1, P - 0.13, P + 0.01, 'metal', BL);
    caja(x - 0.06, x + 0.06, 3.4, 3.85, F - 0.12, P, 'metal', BL);
    const s = i % 2 ? 1 : -1;
    caja(x + s * 0.3 - 0.04, x + s * 0.3 + 0.04, 3.8, E - 0.1, P - 0.09, P + 0.01, 'metal', 0x5a3026);
  });
  [5.05, 16.05].forEach(x => caja(x - 0.05, x + 0.05, 0, 2.7, 0.96, 1.06, 'metal', BL));

  // ---------- ground floor ----------
  const G = 3.6;
  const puerta = (x0, x1, c) => {
    caja(x0, x1, 0.12, 2.4, G - 0.06, G + 0.02, 'metal', c);
    pano('frente', x0 + 0.1, x1 - 0.1, 1.3, 2.25, G - 0.08, 'vidrio', OSC);
  };
  // veterinary shop on the left
  ventana('frente', 2.2, 3, 0.75, 2.55, G, { vidrio: 0x39434a, marco: OSC });
  ventana('frente', 3.05, 5, 0.75, 2.55, G, { vidrio: 0x2b7fae, marco: OSC });
  pano('frente', 3.35, 4.7, 1.8, 2.4, G - 0.05, 'liso', 0x1d2f55);
  pano('frente', 3.75, 4.3, 1.9, 2.32, G - 0.07, 'liso', 0xd9c98e);
  for (let i = 0; i < 3; i++) pano('frente', 3.35, 4.55, 0.95 + i * 0.25, 1.1 + i * 0.25, G - 0.05, 'liso', i === 1 ? 0xc84a5a : 0xd9e4ea);
  ventana('frente', 5.05, 6, 0.75, 2.55, G, { vidrio: 0x4d93b0, marco: OSC });
  [[6.1, 7.1], [7.3, 8.3]].forEach(d => {
    caja(d[0], d[1], 0.12, 2.5, G - 0.05, G + 0.02, 'liso', 0xcdb9bd);
    pano('frente', d[0] + 0.15, d[1] - 0.15, 1.6, 2.35, G - 0.07, 'vidrio', 0x2a35a0);
  });
  // left entrance
  puerta(10.6, 12.2, 0x2b2b2c);
  // roller shutter and shop
  caja(15, 17.2, 0.12, 2.5, G - 0.05, G + 0.02, 'metal', 0x2d3138);
  for (let y = 0.4; y < 2.4; y += 0.3) pano('frente', 15.05, 17.15, y, y + 0.05, G - 0.07, 'metal', 0x484d55);
  ventana('frente', 17.5, 20.7, 0.75, 2.5, G, { vidrio: 0x66786c, marco: 0x30363a, nx: 3 });
  // dark premises under block C
  puerta(23.1, 24.1, 0x1c1d20);
  ventana('frente', 24.2, 27.1, 0.75, 2.55, G, { vidrio: 0x14171a, marco: 0x222426, nx: 3 });
  ventana('frente', 27.2, 29.8, 0.75, 2.55, G, { vidrio: 0x14171a, marco: 0x222426, nx: 3 });
  puerta(29.95, 31, 0x37291f);
  // right entrance
  puerta(33.6, 35, 0x2b2320);
  // hardware store
  ventana('frente', 35.8, 38.9, 0.15, 2.2, G, { vidrio: 0x4a4b40, marco: 0x202224, nx: 3 });
  ventana('frente', 39, 42.2, 0.75, 2.2, G, { vidrio: 0x8b8536, marco: 0x202224, nx: 3 });
  rejilla(36.9, 38.8, 0.5, 1.9, 5, 4, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, G - 0.08, 'liso', [0xc9b23c, 0xb8bdc0, 0x9c3b30, 0x3f6d93][(i * 2 + j) % 4]);
  }, { margenX: 0.06, margenY: 0.06 });
  caja(35.8, 42.2, 2.22, 2.66, G - 0.15, G, 'liso', 0x1c1a16);
  aviso('frente', 36.8, 40.4, 2.25, 2.63, G - 0.17, 'FERRETERIA', { fondo: 0x1c1a16, tinta: 0xe8c23a });

  // ---------- light wells on both sides ----------
  for (let i = 0; i < 5; i++) {
    const y = sill(i);
    ventana('izq', 9.5, 10.7, y, y + 1.2, 5.5, { vidrio: 0x3e474d, marco: MAR, nx: 2 });
    ventana('der', 9.5, 10.7, y, y + 1.2, 39, { vidrio: 0x3e474d, marco: MAR, nx: 2 });
  }
  caja(5.38, 5.5, 0, E, 9.15, 9.27, 'metal', BL);

  // ---------- rear facade ----------
  pares.forEach((par, b) => {
    for (let i = 0; i < 5; i++) par.forEach((w, j) => {
      const s = b === 0 ? 0.7 : 0;
      ventana('fondo', w[0] + s, w[1] + s, sill(i), sill(i) + 1.3, Z, { vidrio: CORT[(b + i * 3 + j * 2) % 7], marco: MAR, nx: 2 });
    });
  });
  vanos.forEach((b, k) => {
    const m = (b[0] + b[1]) / 2;
    for (let i = 0; i < 5; i++) {
      const y = 4.4 + 2.5 * i;
      caja(b[0], b[1], y - 0.8, y, Z - 0.02, Z + 0.08, 'liso', AZ);
      ventana('fondo', b[0] + 0.05, m - 0.08, y, y + 1.65, Z, { vidrio: CORT[(k + i * 2) % 7], marco: MAR, nx: 3 });
      ventana('fondo', m + 0.08, b[1] - 0.05, y, y + 1.65, Z, { vidrio: CORT[(k + i * 2 + 3) % 7], marco: MAR, nx: 3 });
    }
    caja(m - 0.6, m + 0.6, 0, 2.3, Z - 0.02, Z + 0.06, 'metal', 0x2b2b2c);
  });
  for (let i = 0; i < 5; i++) {
    ventana('fondo', 21.4, 23, sill(i), sill(i) + 1.3, Z, { vidrio: 0x6d7880, marco: MAR, nx: 2 });
    ventana('fondo', 45.1, 46.7, sill(i), sill(i) + 1.3, Z, { vidrio: 0x7d878d, marco: MAR, nx: 2 });
  }
  [[4.2, 7.2], [15.5, 20], [24.5, 29], [37.3, 41.5]].forEach(w =>
    ventana('fondo', w[0], w[1], 0.9, 2.3, Z, { vidrio: 0x30383d, marco: 0x55595c, nx: 4 }));
  caja(3.55, 44.2, E - 0.16, E + 0.04, Z - 0.05, Z + 0.09, 'metal', BL);
}
