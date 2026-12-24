export const medidas = { ancho: 40, fondo: 22.6, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xe8641f, NARV = 0xd4703a, LADR = 0xdc6426, AMA = 0xcfa726, AZUL = 0x2f5f9e;
  const GRIS = 0x77787a, OSC = 0x3a3430, VID = 0x3d4a52, MAR = 0x4a4643, TEJA = 0x6e7073;
  const XB = 31;            // junction between warehouse and corner block
  const HE = 6.7, HR = 8.6; // eave and ridge
  const ZR = 10.5;
  const zb = x => 20.42 + 2.1 * (x - 1.5) / 36.5; // back wall line
  const xl = z => 0.06 + 1.5 * z / 20.5;          // left wall line

  // --- Oblique right side: s = metres along it, o = outward offset from the lot line
  const L = Math.sqrt(4 + 22.6 * 22.6), dx = -2 / L, dz = 22.6 / L;
  const P = (s, o, y) => [40 + dx * s + dz * o, y, dz * s - dx * o];
  const q = (s0, s1, y0, y1, o, m, c) =>
    cuad(P(s0, o, y0), P(s1, o, y0), P(s1, o, y1), P(s0, o, y1), m, c);
  const bx = (s0, s1, y0, y1, o0, o1, m, c) => {
    q(s0, s1, y0, y1, o1, m, c);
    cuad(P(s0, o0, y0), P(s0, o1, y0), P(s0, o1, y1), P(s0, o0, y1), m, c);
    cuad(P(s1, o0, y0), P(s1, o1, y0), P(s1, o1, y1), P(s1, o0, y1), m, c);
    cuad(P(s0, o0, y1), P(s1, o0, y1), P(s1, o1, y1), P(s0, o1, y1), m, c);
    cuad(P(s0, o0, y0), P(s1, o0, y0), P(s1, o1, y0), P(s0, o1, y0), m, c);
  };
  const vent = (s0, s1, y0, y1, o, nx, ny, marco) => {
    const g = 0.07, e = o + 0.06;
    q(s0, s1, y0, y1, o + 0.02, 'vidrio', VID);
    bx(s0, s1, y0, y0 + g, o, e, 'metal', marco);
    bx(s0, s1, y1 - g, y1, o, e, 'metal', marco);
    bx(s0, s0 + g, y0, y1, o, e, 'metal', marco);
    bx(s1 - g, s1, y0, y1, o, e, 'metal', marco);
    for (let i = 1; i < nx; i++) {
      const s = s0 + (s1 - s0) * i / nx;
      q(s - 0.03, s + 0.03, y0, y1, o + 0.045, 'metal', marco);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      q(s0, s1, y - 0.03, y + 0.03, o + 0.045, 'metal', marco);
    }
  };

  // ================= WAREHOUSE =================
  caja(1.7, XB, 0, 6.6, 0.45, 20.3, 'liso', NARV);
  pano('frente', 0.13, XB, 0, 3.8, 0.44, 'liso', NARV);
  // upper wall: worn orange band below, yellow above
  caja(0.13, XB, 3.8, 5.3, 0.3, 0.5, 'concreto', 0xd58038);
  caja(0.13, XB, 5.3, HE, 0.3, 0.5, 'concreto', AMA);
  // left and back walls
  cuad([xl(0.3), 0, 0.3], [xl(20.42), 0, 20.42], [xl(20.42), HE, 20.42], [xl(0.3), HE, 0.3], 'concreto', AMA);
  cuad([xl(20.42), 0, 20.42], [XB, 0, zb(XB)], [XB, HE, zb(XB)], [xl(20.42), HE, 20.42], 'ladrillo', 0xa8694a);
  // gable ends
  cuad([xl(0.3), HE, 0.3], [xl(ZR), HR, ZR], [xl(20.42), HE, 20.42], [xl(ZR), HE, ZR], 'concreto', AMA);
  cuad([XB, HE, 0.3], [XB, HR, ZR], [XB, HE, zb(XB)], [XB, HE, ZR], 'ladrillo', 0xa8694a);
  // pitched roof
  cuad([xl(0.1), HE, 0.1], [XB, HE, 0.1], [XB, HR, ZR], [xl(ZR), HR, ZR], 'metal', TEJA);
  cuad([xl(ZR), HR, ZR], [XB, HR, ZR], [XB, HE, zb(XB)], [xl(20.42), HE, 20.42], 'metal', TEJA);
  for (let x = 1.8; x < XB - 0.3; x += 1.2) {
    inclinado(x, x + 0.08, HE + 0.03, 0.1, HR + 0.03, ZR, 'metal', 0x5b5d60);
    inclinado(x, x + 0.08, HR + 0.03, ZR, HE + 0.03, zb(x), 'metal', 0x5b5d60);
  }
  caja(xl(ZR), XB, HR - 0.08, HR + 0.06, ZR - 0.15, ZR + 0.15, 'metal', 0x606265);
  // eave edge
  caja(0.13, XB, HE - 0.14, HE, 0.1, 0.35, 'metal', 0x5d5b57);

  // pilasters and bays
  const pil = [0.13, 6.2, 12.4, 18.6, 24.8, 30.55];
  for (let i = 0; i < pil.length; i++) {
    const x = pil[i];
    caja(x, x + 0.45, 0, 3.8, 0.12, 0.5, 'concreto', i === 0 ? AZUL : NAR);
    caja(x, x + 0.45, 3.8, 5.3, 0.16, 0.35, 'concreto', NARV);
    caja(x, x + 0.45, 5.3, HE - 0.14, 0.16, 0.35, 'concreto', 0xc29a22);
  }
  // blue ledge above the ground floor
  caja(0.13, XB, 3.65, 3.95, 0.04, 0.5, 'concreto', AZUL);
  // ground floor: two shutters per bay, separated by a thin pier
  for (let i = 0; i < 5; i++) {
    const a = pil[i] + 0.45, b = pil[i + 1], m = (a + b) / 2;
    caja(a, b, 0, 0.3, 0.3, 0.5, 'concreto', 0x7d786f);
    caja(m - 0.15, m + 0.15, 0.3, 3.65, 0.22, 0.5, 'concreto', NAR);
    caja(a, b, 3.2, 3.65, 0.25, 0.5, 'concreto', i === 0 ? AZUL : NAR);
    const huecos = [[a + 0.2, m - 0.3], [m + 0.3, b - 0.2]];
    for (const h of huecos) {
      pano('frente', h[0], h[1], 0.3, 3.2, 0.42, 'metal', i === 0 ? 0x4a6d9c : 0xa9532b);
      for (let y = 0.65; y < 3.1; y += 0.35)
        pano('frente', h[0], h[1], y, y + 0.04, 0.405, 'metal', 0x71402b);
    }
  }
  // high windows
  ventana('frente', 1.3, 4.7, 4.4, 5.55, 0.3, {vidrio: 0x7e8b8e, marco: 0xb9b4a4, nx: 5, ny: 2});
  ventana('frente', 13.6, 17.2, 4.4, 5.55, 0.3, {vidrio: 0x7e8b8e, marco: 0xb9b4a4, nx: 5, ny: 2});
  // faded patches and graffiti
  pano('frente', 7.6, 11.4, 4.25, 5.7, 0.285, 'liso', 0xd88a48);
  pano('frente', 20.2, 23.4, 4.2, 5.5, 0.285, 'liso', 0xc96f36);
  for (let k = 0; k < 7; k++) {
    const x = 26 + k * 0.6, h = (k * 3) % 4;
    cuad([x, 4.1 + h * 0.06, 0.28], [x + 0.42, 4.05, 0.28], [x + 0.56, 5.1 + h * 0.1, 0.28], [x + 0.12, 5.2 - h * 0.07, 0.28], 'liso', 0x1d1c1e);
    cuad([x + 0.17, 4.4, 0.27], [x + 0.29, 4.35, 0.27], [x + 0.38, 4.85, 0.27], [x + 0.23, 4.9, 0.27], 'liso', 0xe4e0d8);
  }

  // ================= CORNER BLOCK =================
  caja(XB, 36.7, 0, 6.85, 0.45, 22.0, 'liso', NAR);
  caja(XB, 39.66, 3.8, 7.2, 0.3, 0.55, 'ladrillo', LADR);
  pano('frente', XB, 39.66, 0, 3.8, 0.44, 'ladrillo', LADR);
  caja(XB, XB + 0.2, 6.5, 7.2, 0.5, 22.0, 'ladrillo', LADR);
  // coping, blue beam and piers
  caja(XB, 39.68, 7.2, 7.28, 0.24, 0.6, 'concreto', 0xa44a22);
  caja(XB, 39.66, 3.6, 3.92, 0.1, 0.5, 'concreto', AZUL);
  caja(XB, XB + 0.45, 0, 3.6, 0.14, 0.5, 'concreto', NAR);
  caja(35.1, 35.5, 0, 3.6, 0.14, 0.5, 'concreto', NAR);
  caja(39.05, 39.66, 0, 3.6, 0.14, 0.55, 'concreto', NAR);
  caja(XB + 0.45, 39.05, 3.05, 3.6, 0.25, 0.5, 'concreto', NAR);
  ventana('frente', 31.7, 34.9, 0.15, 3.0, 0.43, {vidrio: 0x2c3236, marco: OSC, nx: 4, ny: 2});
  ventana('frente', 35.7, 38.8, 0.15, 3.0, 0.43, {vidrio: 0x2c3236, marco: OSC, nx: 4, ny: 2});

  // flat roof and back wall
  cuad([XB, 6.87, 0.4], [39.6, 6.87, 0.4], P(22.4, -0.2, 6.87), [XB, 6.87, 22.0], 'concreto', 0x85827c);
  const bk = P(22.5, -0.2, 0);
  cuad([XB, 0, zb(XB)], [bk[0], 0, bk[2]], [bk[0], 7.2, bk[2]], [XB, 7.2, zb(XB)], 'ladrillo', 0xb5633c);

  // right side: corner stretch, slightly set back
  bx(0.45, 4.8, 0, 7.2, -1.2, -0.3, 'liso', NAR);
  bx(0.45, 4.8, 7.2, 7.28, -0.6, -0.24, 'concreto', 0xa44a22);
  q(0.9, 1.9, 0.05, 2.5, -0.28, 'metal', 0x6b5548);
  q(2.5, 4.5, 0.1, 2.7, -0.28, 'metal', 0xd5d3cd);
  for (let y = 0.5; y < 2.6; y += 0.4) q(2.5, 4.5, y, y + 0.04, -0.265, 'metal', 0x8f8e8a);

  // right side: smooth projecting two-storey volume
  bx(4.8, 19.1, 0, 7.2, -1.8, -0.1, 'liso', NAR);
  bx(4.8, 22.5, 7.2, 7.27, -0.5, -0.06, 'concreto', 0xb9501c);
  q(4.8, 19.1, 0, 0.3, -0.08, 'concreto', 0x8a4a2c);
  // upper floor windows
  vent(7.2, 9.6, 5.4, 5.95, -0.1, 3, 1, MAR);
  vent(13.0, 18.7, 4.4, 5.9, -0.1, 6, 2, MAR);
  // ground floor
  q(5.5, 7.5, 0.05, 2.7, -0.08, 'metal', 0xd8d6d0);
  for (let y = 0.45; y < 2.6; y += 0.4) q(5.5, 7.5, y, y + 0.04, -0.065, 'metal', 0x94928e);
  vent(8.4, 11.0, 0.1, 2.75, -0.1, 2, 2, MAR);
  for (let k = 0; k < 3; k++) {
    const s = 12.2 + k * 2.25;
    vent(s, s + 2.0, 0.1, 2.9, -0.1, 3, 3, MAR);
  }
  bx(12.1, 18.8, 2.95, 3.15, -0.1, -0.02, 'metal', 0xa52f2a);

  // recessed entrance bay at the far end, framed by lintel and column
  bx(19.1, 22.5, 6.2, 7.2, -1.8, -0.1, 'liso', NAR);
  bx(22.05, 22.5, 0, 6.2, -1.8, -0.1, 'liso', NAR);
  bx(19.1, 22.05, 3.3, 3.75, -1.8, -0.35, 'liso', NAR);
  q(19.1, 22.05, 0, 6.2, -1.1, 'liso', 0xb84d1b);
  vent(19.4, 21.8, 3.95, 6.0, -1.1, 3, 2, MAR);
  vent(19.4, 21.8, 0.05, 2.9, -1.1, 2, 2, MAR);
  cuad(P(19.1, -1.1, 0.06), P(22.05, -1.1, 0.06), P(22.05, -0.1, 0.06), P(19.1, -0.1, 0.06), 'concreto', GRIS);
}
