export const medidas = { ancho: 16.3, fondo: 21.6, alto: 12.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CURT = 0x443c3a, DARK = 0x1f1d1d, FASCIA = 0x352d2a, CONC = 0xb5aa92,
        OLIVE = 0x72745a, MESH = 0x96999c, FRAME = 0x55585b, GLASS = 0x3b4850,
        GREEN = 0x1f6b55, PLANTER = 0x85868a, CLAD = 0x2b2c2f;
  const xR = z => 16.3 - 4.3 * z / 21.6;   // right lot line
  const xL = z => 1.7 * z / 19.4;          // left lot line

  // vertical wall between two plan points [x, z]
  const muro = (a, b, y0, y1, m, c) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  // four-sided prism with a flat top
  const prisma = (p, y0, y1, m, c, ct) => {
    for (let i = 0; i < 4; i++) muro(p[i], p[(i + 1) % 4], y0, y1, m, c);
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]],
         [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], m, ct === undefined ? c : ct);
  };
  const der = (z, d) => [xR(z) - d, z];
  const izq = (z, d) => [xL(z) + d, z];

  // ---------- TALL REAR-LEFT VOLUME ----------
  const TX = 5.6, TZ0 = 1.5, TZ1 = 18.5;
  prisma([izq(TZ0, 0.12), [TX, TZ0], [TX, TZ1], izq(TZ1, 0.12)], 0, 9, 'concreto', CONC, 0x77756f);
  // concrete wall: slab edges and pour joints
  caja(TX - 0.05, TX + 0.08, 8.8, 9.05, TZ0, TZ1, 'concreto', 0x8f8674);
  for (let i = 1; i < 5; i++) {
    const z = TZ0 + i * 3.4;
    pano('der', z - 0.025, z + 0.025, 5.2, 8.8, TX + 0.012, 'liso', 0x988e79);
  }
  pano('der', TZ0, TZ1, 7.0, 7.05, TX + 0.014, 'liso', 0x988e79);
  // orange painted sign
  aviso('der', 12.4, 18.2, 7.15, 8.75, TX + 0.03, 'Cuervo', {fondo: 0xd9962f, tinta: 0x2a2018});

  // dark glazed street front of the tall volume
  caja(0.2, TX, 5.1, 9.05, TZ0 - 0.12, TZ0 + 0.05, 'metal', CLAD);
  rejilla(0.4, TX - 0.2, 5.4, 8.9, 4, 2, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, TZ0 - 0.12, {vidrio: GLASS, marco: 0x18191b, ny: 2});
  }, {margenX: 0.08, margenY: 0.12});
  for (let i = 0; i <= 4; i++) {
    const x = 0.32 + i * 1.28;
    caja(x - 0.04, x + 0.04, 5.2, 9.05, TZ0 - 0.3, TZ0 - 0.1, 'metal', 0x18191b);
  }

  // left side: dark facade with three glazed storeys
  muro(izq(TZ0, 0.09), izq(TZ1, 0.09), 0, 9, 'metal', CLAD);
  for (let f = 0; f < 3; f++) {
    const y0 = 0.6 + f * 3, y1 = y0 + 2.1;
    for (let i = 0; i < 9; i++) {
      const a = TZ0 + 0.3 + i * 1.83, b = a + 1.6;
      muro(izq(a, 0.065), izq(b, 0.065), y0, y1, 'liso', 0x121315);
      muro(izq(a + 0.07, 0.04), izq((a + b) / 2 - 0.03, 0.04), y0 + 0.07, y1 - 0.07, 'vidrio', GLASS);
      muro(izq((a + b) / 2 + 0.03, 0.04), izq(b - 0.07, 0.04), y0 + 0.07, y1 - 0.07, 'vidrio', GLASS);
    }
  }

  // ---------- ROOFTOP MESH ENCLOSURE ----------
  prisma([izq(TZ0, 0.14), [TX - 0.04, TZ0], [TX - 0.04, TZ1], izq(TZ1, 0.14)], 9, 10.05, 'vidrio', 0x343b40);
  prisma([izq(TZ0, 0.12), [TX, TZ0], [TX, TZ1], izq(TZ1, 0.12)], 10.05, 12.1, 'metal', MESH, 0x808386);
  baranda('der', TZ0, TZ1, 9.05, TX + 0.02, {alto: 0.9, color: 0xc4c6c6, cada: 0.6});
  baranda('frente', 0.25, TX, 9.05, TZ0 - 0.04, {alto: 0.9, color: 0xc4c6c6, cada: 0.6});
  for (let i = 0; i <= 5; i++) {
    const z = TZ0 + 0.04 + i * (TZ1 - TZ0 - 0.08) / 5;
    caja(TX - 0.06, TX + 0.07, 9, 12.15, z - 0.05, z + 0.05, 'metal', FRAME);
    cuad([xL(z) + 0.05, 9, z - 0.05], [xL(z) + 0.05, 9, z + 0.05],
         [xL(z) + 0.05, 12.1, z + 0.05], [xL(z) + 0.05, 12.1, z - 0.05], 'metal', FRAME);
  }
  for (let i = 0; i <= 3; i++) {
    const x = 0.3 + i * 1.75;
    caja(x - 0.05, x + 0.05, 9, 12.15, TZ0 - 0.07, TZ0 + 0.06, 'metal', FRAME);
  }
  for (const y of [10.0, 12.08]) {
    caja(TX - 0.04, TX + 0.08, y, y + 0.12, TZ0, TZ1, 'metal', FRAME);
    caja(0.25, TX + 0.08, y, y + 0.12, TZ0 - 0.08, TZ0 + 0.04, 'metal', FRAME);
  }
  // fine mesh lines
  for (let k = 1; k < 5; k++) {
    const y = 10.05 + k * 0.41;
    pano('der', TZ0, TZ1, y, y + 0.025, TX + 0.015, 'metal', 0x7d8184);
    pano('frente', 0.3, TX, y, y + 0.025, TZ0 - 0.015, 'metal', 0x7d8184);
  }
  for (let i = 1; i < 20; i++) {
    const z = TZ0 + i * 0.85;
    pano('der', z, z + 0.025, 10.1, 12.1, TX + 0.015, 'metal', 0x7d8184);
  }

  // ---------- CURTAINED TERRACE WRAPPING THE CORNER ----------
  const BZ = 14;
  prisma([[0.1, 0.02], der(0.02, 0.05), der(BZ, 0.05), izq(BZ, 0.1)], 0, 0.14, 'concreto', 0x77716a);
  // recessed ground floor
  prisma([[0.2, 1.05], der(1.05, 1.3), der(BZ, 1.3), [TX - 0.2, BZ]], 0.1, 2.2, 'liso', 0x2c2825);
  // body behind the curtains
  prisma([[0.22, 0.22], der(0.22, 0.45), der(BZ, 0.45), izq(BZ, 0.22)], 2.1, 5.05, 'liso', DARK);

  // ground floor glazing, front
  for (let i = 0; i < 7; i++) {
    const a = 0.5 + i * 2.05;
    if (i === 2) {
      ventana('frente', a, a + 1.85, 0.14, 2.08, 1.05, {vidrio: 0x55605f, marco: 0x5b3d28, nx: 2, grosor: 0.1});
    } else {
      ventana('frente', a, a + 1.85, 0.65, 2.05, 1.05, {vidrio: GLASS, marco: 0x3a2c22, nx: 3});
    }
  }
  // ground floor glazing, right side
  for (let i = 0; i < 6; i++) {
    const a = 1.4 + i * 2.08, b = a + 1.85;
    muro(der(a, 1.27), der(b, 1.27), 0.6, 2.06, 'liso', 0x3a2c22);
    for (let k = 0; k < 3; k++) {
      const s = a + 0.08 + k * 0.58;
      muro(der(s, 1.23), der(s + 0.52, 1.23), 0.68, 1.98, 'vidrio', GLASS);
    }
  }

  // curtains: front
  const NF = 8, wF = 15.75 / NF;
  for (let i = 0; i < NF; i++) {
    const a = 0.2 + i * wF;
    const c = i % 3 === 1 ? 0x4a413f : CURT;
    pano('frente', a + 0.08, a + wF - 0.08, 2.0, 4.98, 0.1, 'liso', c);
    pano('frente', a + 0.08, a + wF - 0.08, 2.0, 2.07, 0.085, 'liso', 0x2b2625);
    pano('frente', a + wF / 2 - 0.012, a + wF / 2 + 0.012, 2.07, 4.98, 0.09, 'liso', 0x383130);
  }
  for (let i = 0; i <= NF; i++) {
    const x = 0.22 + i * (wF - 0.01);
    caja(x - 0.05, x + 0.05, 0, 5.05, 0.13, 0.25, 'metal', 0x292524);
  }
  // curtains: right side
  const NS = 7, wS = (BZ - 0.15) / NS;
  for (let i = 0; i < NS; i++) {
    const a = 0.12 + i * wS, g = i === 4 ? 0.2 : 0.07;
    const c = i % 3 === 2 ? 0x4a413f : CURT;
    muro(der(a + g, 0.33), der(a + wS - g, 0.33), 2.0, 4.98, 'liso', c);
    muro(der(a + g, 0.315), der(a + wS - g, 0.315), 2.0, 2.07, 'liso', 0x2b2625);
    const m = a + wS / 2;
    muro(der(m - 0.012, 0.32), der(m + 0.012, 0.32), 2.07, 4.98, 'liso', 0x383130);
  }
  for (let i = 0; i <= NS; i++) {
    const z = 0.2 + i * (BZ - 0.3) / NS, x = xR(z) - 0.42;
    caja(x - 0.05, x + 0.05, 0, 5.05, z - 0.05, z + 0.05, 'metal', 0x292524);
  }

  // planters
  for (let i = 0; i < 7; i++) {
    if (i === 2) continue;
    const a = 0.5 + i * 2.05;
    caja(a, a + 1.8, 0, 0.62, 0.3, 0.8, 'concreto', PLANTER);
    techo(a + 0.06, a + 1.74, 0.36, 0.74, 0.635, 'liso', 0x3c4a2c);
  }
  for (let i = 0; i < 6; i++) {
    const a = 1.1 + i * 2.1, b = a + 1.85;
    prisma([der(a, 0.12), der(b, 0.12), der(b, 0.7), der(a, 0.7)], 0, 0.62, 'concreto', PLANTER, 0x3c4a2c);
  }

  // eaves with dark fascia
  const e = [[0.02, -0.4], [16.28, -0.4], [xR(BZ) - 0.02, BZ + 0.1], izq(BZ, 0.13)];
  // front and right eave slabs, both faces
  const ec = [16.28, 0];
  prisma([e[0], e[1], ec, [0.02, 0]], 5.02, 5.2, 'metal', FASCIA);
  prisma([[0.02, 0], ec, [xR(1.6) - 0.02, 1.6], izq(1.6, 0.02)], 5.02, 5.2, 'metal', FASCIA);
  prisma([[TX, 1.6], [xR(1.6) - 0.02, 1.6], e[2], [TX, BZ + 0.1]], 5.02, 5.2, 'metal', FASCIA);
  cuad([0.02, 5.02, -0.4], [16.28, 5.02, -0.4], [16.28, 5.02, 0.25], [0.02, 5.02, 0.25], 'liso', 0x2a2422);

  // olive corrugated pitched roof against the concrete wall
  const P1 = [TX, 5.2, 0], P2 = [16.2, 5.2, 0], P3 = [13.4, 5.2, BZ];
  const R0 = [TX, 6.9, 5], R1 = [7.5, 6.9, 5], R2 = [5.7, 6.9, BZ];
  cuad(P1, P2, R1, R0, 'metal', OLIVE);
  cuad(P2, P3, R2, R1, 'metal', OLIVE);
  cuad([TX, 6.9, 5], R1, R2, [TX, 6.9, BZ], 'metal', OLIVE);
  cuad([TX, 5.2, BZ], P3, R2, [TX, 6.9, BZ], 'liso', 0x6a6b55);
  cuad([TX, 5.2, 0], [TX, 5.2, TZ0], [TX, 5.71, TZ0], [TX, 5.2, 0], 'liso', 0x6a6b55);
  // standing seams on the right-hand slope
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + 0.025, a[2] + (b[2] - a[2]) * t];
  for (let i = 1; i < 20; i++) {
    const t = i / 20, d = 0.004;
    cuad(mix(P2, P3, t - d), mix(P2, P3, t + d), mix(R1, R2, t + d), mix(R1, R2, t - d), 'metal', 0x5d604a);
  }
  for (let i = 1; i < 12; i++) {
    const t = i / 12, d = 0.003;
    cuad(mix(P1, P2, t - d), mix(P1, P2, t + d), mix(R0, R1, t + d), mix(R0, R1, t - d), 'metal', 0x5d604a);
  }

  // ---------- LOW REAR WING ON THE PEDESTRIAN STREET ----------
  prisma([[TX, BZ], der(BZ, 1.3), [10.7, 21.2], [TX, 20.15]], 0, 4.0, 'liso', 0xb9b5aa, 0x5c5a56);
  // dark sloped roof
  cuad([TX, 4.9, BZ], [xR(BZ) - 0.75, 3.95, BZ], [xR(21.1) - 0.75, 3.95, 21.1], [TX, 4.9, 20.1], 'metal', 0x4b4745);
  cuad([TX, 4.0, BZ], [xR(BZ) - 1.3, 4.0, BZ], [xR(BZ) - 1.3, 4.05, BZ], [TX, 4.9, BZ], 'liso', 0xa7a398);
  cuad([TX, 4.0, 20.15], [10.7, 4.0, 21.2], [10.7, 4.05, 21.2], [TX, 4.9, 20.1], 'liso', 0xa7a398);
  // white panel at the end of the curtains
  prisma([der(BZ - 0.05, 0.32), der(15.6, 0.32), der(15.6, 0.5), der(BZ - 0.05, 0.5)], 3.75, 4.95, 'liso', 0xd9dbd8);
  caja(xR(15.5) - 1.5, xR(15.5) - 0.4, 3.8, 3.95, 15.4, 15.5, 'metal', 0x3a3533);
  // shopfronts
  for (let i = 0; i < 3; i++) {
    const a = BZ + 0.35 + i * 2.25, b = a + 1.95;
    muro(der(a, 1.24), der(b, 1.24), 0.1, 2.75, 'liso', 0x2b2a28);
    for (let k = 0; k < 2; k++) {
      const s = a + 0.09 + k * 0.92;
      muro(der(s, 1.2), der(s + 0.84, 1.2), 0.3, 2.65, 'vidrio', 0x46555a);
    }
    // green canvas awning
    const w0 = [xR(a) - 1.28, 3.35, a], w1 = [xR(b) - 1.28, 3.35, b];
    const o0 = [xR(a) - 0.06, 2.8, a], o1 = [xR(b) - 0.06, 2.8, b];
    cuad(w0, w1, o1, o0, 'liso', GREEN);
    cuad(o0, o1, [o1[0], 2.58, b], [o0[0], 2.58, a], 'liso', 0x185745);
    prisma([der(a, 0.12), der(b, 0.12), der(b, 0.6), der(a, 0.6)], 0, 0.6, 'concreto', PLANTER, 0x3c4a2c);
  }

  // ---------- REAR LEFT INFILL AND BACK FACADE ----------
  prisma([izq(TZ1, 0.14), [TX, TZ1], [TX, 20.12], [1.85, 19.35]], 0, 5.0, 'concreto', 0xa69d89, 0x6f6d68);
  rejilla(2.0, TX - 0.3, 5.7, 8.5, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, TZ1, {vidrio: GLASS, marco: 0x303235, nx: 2});
  }, {margenX: 0.25, margenY: 0.5});
  // blank rear party wall with small high windows
  const zB = x => 20.15 + (x - TX) * (21.2 - 20.15) / (10.7 - TX);
  for (let i = 0; i < 3; i++) {
    const a = 6.2 + i * 1.5, b = a + 0.9;
    muro([a, zB(a) + 0.02], [b, zB(b) + 0.02], 2.2, 3.1, 'liso', 0x303235);
    muro([a + 0.06, zB(a + 0.06) + 0.04], [b - 0.06, zB(b - 0.06) + 0.04], 2.26, 3.04, 'vidrio', GLASS);
  }

  // roof equipment and flue
  caja(8.0, 9.0, 3.9, 5.1, 17, 18, 'metal', 0x9a9c9b);
  caja(10.0, 10.25, 3.9, 5.9, 15.5, 15.75, 'metal', 0x4a4746);
  caja(9.94, 10.31, 5.88, 6.0, 15.44, 15.81, 'metal', 0x3a3736);
}
