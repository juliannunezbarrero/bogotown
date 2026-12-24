export const medidas = { ancho: 24.3, fondo: 20.1, alto: 11 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const XR = 23.7, ZB = 20.1, YG = 3.7, YS = 6.6, YT = 7.2;
  const NEGRO = 0x1f2022, VERDE = 0x5c9486, VERDE2 = 0x78aa9c, TUBO = 0xb9c4c0;
  const BLANCO = 0xe3e6e3, LOSA = 0x77736c, GRIS = 0x8d9092, OSC = 0x35383b;

  // d = distance outwards from the upper-floor facade plane
  const plano = (c, d) => c === 'frente' ? -d : XR + d;
  const cj = (c, a0, a1, y0, y1, d0, d1, m, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, -d1, -d0, m, col);
    else caja(XR + d0, XR + d1, y0, y1, a0, a1, m, col);
  };
  const letrero = (c, a0, a1, y0, y1, t, fondo, tinta, d = 0.16) => {
    cj(c, a0, a1, y0, y1, -0.05, d, 'liso', fondo);
    aviso(c, a0 + 0.03, a1 - 0.03, y0 + 0.03, y1 - 0.03, plano(c, d + 0.015), t, {fondo, tinta});
  };

  // ---------- main volumes ----------
  caja(0, XR - 0.7, 0, YG, 0.7, ZB, 'liso', 0x2a2b2d);
  caja(0, XR, YG, YS, 0, ZB, 'liso', 0x4d7f73);
  caja(0, XR, YS, YT, 0, ZB, 'concreto', LOSA);
  techo(0.05, XR - 0.05, 0.05, ZB - 0.05, YT + 0.015, 'concreto', 0x8a8780);
  // blank party wall on the left and plain back
  caja(0, 0.12, 0, YT + 0.5, 0.3, ZB, 'concreto', 0x9a9a96);
  caja(0.12, XR, 0, YG, ZB - 0.12, ZB - 0.01, 'concreto', 0x8f8d87);
  pano('fondo', 0.12, XR, YG, YS, ZB - 0.002, 'concreto', 0x9a9891);

  // ---------- ground floor: black cladding with recessed openings ----------
  const planta = (c, fin, vanos) => {
    let a = 0;
    const ini = c === 'der' ? 0.25 : 0;
    a = ini;
    for (const v of vanos) {
      if (v[0] > a) cj(c, a, v[0], 0, YG, -0.72, -0.25, 'liso', NEGRO);
      cj(c, v[0], v[1], v[2], YG, -0.72, -0.25, 'liso', NEGRO);
      const p = plano(c, -0.68), t = v[3], h = v[2];
      if (t === 'cortina') {
        pano(c, v[0], v[1], 0, h, p, 'metal', v[4]);
        for (let y = 0.3; y < h; y += 0.3)
          cj(c, v[0], v[1], y, y + 0.04, -0.7, -0.65, 'metal', 0x8d8f8f);
      } else if (t === 'reja') {
        pano(c, v[0], v[1], 0, h, p, 'liso', 0x3a3c3e);
        const n = Math.max(4, Math.round((v[1] - v[0]) / 0.17));
        for (let i = 0; i <= n; i++) {
          const x = v[0] + (v[1] - v[0] - 0.04) * i / n;
          cj(c, x, x + 0.04, 0, h, -0.7, -0.5, 'metal', v[4]);
        }
        for (const y of [0.1, h * 0.5, h - 0.1])
          cj(c, v[0], v[1], y, y + 0.05, -0.7, -0.49, 'metal', v[4]);
      } else {
        ventana(c, v[0], v[1], 0.05, h, p, {vidrio: 0x2c3437, marco: v[4], nx: v[5] || 2, ny: 2});
      }
      a = v[1];
    }
    if (a < fin) cj(c, a, fin, 0, YG, -0.72, -0.25, 'liso', NEGRO);
  };
  planta('frente', XR - 0.25, [
    [1.5, 2.7, 2.7, 'vidrio', 0x4a3b34, 1],
    [2.8, 4.15, 2.9, 'reja', 0xd8d8d4],
    [5.6, 7.4, 2.9, 'vidrio', 0xb9bcbb, 2],
    [7.6, 9.5, 3.0, 'reja', 0xe0e0dc],
    [10.0, 11.3, 2.9, 'reja', 0x4c4e50],
    [12.0, 14.2, 2.8, 'cortina', 0x74777a],
    [15.7, 18.0, 2.8, 'vidrio', 0x3a2c22, 3],
    [19.0, 20.4, 2.8, 'vidrio', 0x55585a, 2],
    [21.4, 23.0, 2.8, 'cortina', 0xd5d6d2]
  ]);
  planta('der', ZB - 0.12, [
    [1.4, 3.6, 2.7, 'cortina', 0xcfd0cc],
    [5.5, 9.1, 2.9, 'cortina', 0xa9a294],
    [9.7, 12.3, 2.9, 'vidrio', 0x8d9092, 3],
    [13.0, 15.8, 2.9, 'vidrio', 0x55585a, 3],
    [16.5, 19.3, 2.9, 'vidrio', 0x55585a, 3]
  ]);
  // posters and small details in the shops
  letrero('frente', 5.65, 6.4, 0.9, 2.3, 'COPIAS', 0xe8e3dc, 0xa02c2c, -0.55);
  // stone base course
  cj('frente', 0, 1.5, 0, 0.25, -0.3, -0.2, 'liso', 0x3a3a3b);
  cj('frente', 4.15, 5.6, 0, 0.25, -0.3, -0.2, 'liso', 0x3a3a3b);

  // ---------- upper floor: green curtain wall with white windows ----------
  const muro = (c, largo, n) => {
    const w = largo / n;
    for (let i = 0; i < n; i++) {
      const a0 = i * w + 0.06, a1 = (i + 1) * w - 0.06;
      ventana(c, a0, a1, YG + 0.08, 4.5, plano(c, 0.01), {vidrio: VERDE, marco: 0x4b766c, grosor: 0.04, saliente: 0.03, nx: 2});
      ventana(c, a0, a1, 4.55, 5.55, plano(c, 0.01), {vidrio: i % 3 === 1 ? 0x6f9189 : 0x486b64, marco: BLANCO, grosor: 0.06, saliente: 0.08, nx: 3});
      ventana(c, a0, a1, 5.6, YS - 0.03, plano(c, 0.01), {vidrio: i % 2 ? VERDE2 : VERDE, marco: 0x4b766c, grosor: 0.04, saliente: 0.03, nx: 2});
    }
    for (let i = 0; i <= n; i++) {
      const a = Math.min(largo - 0.1, Math.max(0, i * w - 0.05));
      cj(c, a, a + 0.1, YG, YS, -0.02, 0.14, 'metal', 0x6d8f86);
    }
    for (const y of [4.12, 5.85, 6.2])
      cj(c, 0, largo, y, y + 0.05, 0.12, 0.18, 'metal', TUBO);
    cj(c, 0, largo, YG - 0.08, YG + 0.08, -0.3, 0.12, 'metal', 0x8fa8a1);
    cj(c, 0, largo, YS - 0.02, YS + 0.12, -0.02, 0.1, 'metal', 0x55534f);
  };
  muro('frente', XR, 10);
  muro('der', ZB, 8);

  // ---------- signs, main facade ----------
  letrero('frente', 1.5, 4.2, 2.95, 3.5, 'RESTAURANTE', 0xb5332e, 0xf3e9dc, 0);
  letrero('frente', 5.6, 7.5, 3.05, 3.45, 'PAPELERIA', 0xd9d5da, 0x8a2f55, 0);
  letrero('frente', 7.3, 10.15, 3.72, 4.25, 'PAPELERIA INTERNET', 0x9fc0b8, 0xf6f8f6, 0.2);
  letrero('frente', 10.95, 13.9, 5.2, 6.15, 'Mr Jeff', 0x17191c, 0xffffff, 0.22);
  letrero('frente', 10.25, 14.85, 3.95, 4.75, 'LAVANDERIA - PLANCHA - LAVADO EN SECO', 0x25282b, 0xe6e6e2, 0.22);
  letrero('frente', 15.0, 19.3, 3.75, 4.45, 'Mediterraneo de la Moda', 0x1c1715, 0xd9b679, 0.22);
  letrero('frente', 15.0, 15.7, 3.78, 4.42, 'M', 0x9c2424, 0xf2dfc0, 0.25);
  letrero('frente', 15.3, 17.6, 3.0, 3.62, 'BBC', 0x17191a, 0xf2efe2, 0);
  letrero('frente', 19.6, XR, 3.72, 4.4, 'Colfondos', 0xeceeed, 0x2f4a86, 0.22);
  letrero('frente', 19.7, 21.6, 4.6, 5.55, '', 0xa9a29b, 0x333333, 0.12);
  letrero('frente', 21.7, 23.5, 4.6, 5.55, '', 0x8a7468, 0x333333, 0.12);
  // orange and yellow striped band next to the corner
  cj('frente', 19.6, XR, 2.95, 3.62, -0.3, 0.1, 'liso', 0xd9552b);
  for (let i = 0; i < 7; i++) {
    const a = 19.65 + i * 0.54;
    cuad([a, 2.97, -0.115], [a + 0.25, 2.97, -0.115], [a + 0.5, 3.6, -0.115], [a + 0.25, 3.6, -0.115], 'liso', 0xf0b440);
  }

  // ---------- signs, right facade ----------
  letrero('der', 0.05, 4.5, 3.6, 4.4, 'Colfondos', 0xeceeed, 0x2f4a86, 0.22);
  letrero('der', 4.8, 9.4, 3.6, 4.35, 'Mediterraneo de la Moda', 0x1c1715, 0xd9b679, 0.22);
  letrero('der', 4.8, 5.55, 3.63, 4.32, 'M', 0x9c2424, 0xf2dfc0, 0.25);
  letrero('der', 9.5, 12.6, 3.55, 4.35, 'INTERNET', 0x202427, 0xffffff, 0.22);
  letrero('der', 12.75, 19.8, 3.5, 4.25, 'Sport Garden', 0x18191b, 0xf1efe9, 0.22);
  letrero('der', 0.2, 2.2, 4.55, 6.0, '', 0x74706d, 0x222222, 0.2);
  letrero('der', 2.3, 4.3, 4.55, 6.0, '', 0x4d5356, 0x222222, 0.2);
  letrero('der', 4.5, 6.9, 4.5, 6.15, 'ZENIT', 0xc9cccb, 0x3a3d40, 0.2);
  letrero('der', 6.9, 8.6, 4.5, 6.15, '', 0x8f7f78, 0x222222, 0.2);

  // ---------- pale metal eave wrapping the corner ----------
  const E = 0.58, XE = XR + E, EV = 0xc3cbd0, xi = 16.2;
  cuad([xi, YT, 0], [XR, YT, 0], [XE, 6.88, -E], [xi, 6.88, -E], 'metal', EV);
  cuad([XR, YT, 0], [XR, YT, ZB], [XE, 6.88, ZB], [XE, 6.88, -E], 'metal', EV);
  cuad([xi, 6.75, 0], [XR, 6.75, 0], [XE, 6.78, -E], [xi, 6.78, -E], 'metal', 0x777d80);
  cuad([XR, 6.75, 0], [XR, 6.75, ZB], [XE, 6.78, ZB], [XE, 6.78, -E], 'metal', 0x777d80);
  cuad([xi, 6.78, -E], [XE, 6.78, -E], [XE, 6.88, -E], [xi, 6.88, -E], 'metal', 0xdde2e4);
  cuad([XE, 6.78, -E], [XE, 6.78, ZB], [XE, 6.88, ZB], [XE, 6.88, -E], 'metal', 0xdde2e4);
  cuad([xi, 6.75, 0], [xi, YT, 0], [xi, 6.88, -E], [xi, 6.78, -E], 'metal', EV);
  // smaller edge on the rest of the main facade
  caja(0, xi, 7.05, YT, -0.18, 0.02, 'concreto', 0x68645e);

  // ---------- terrace screen of horizontal slats ----------
  const YB = 9.2;
  for (let i = 0; i < 11; i++) {
    const y = YT + 0.12 + i * 0.18;
    caja(0.05, XR - 0.05, y, y + 0.07, 0.08, 0.12, 'metal', 0xa3a5a5);
    caja(XR - 0.12, XR - 0.08, y, y + 0.07, 0.12, ZB - 0.05, 'metal', 0xa3a5a5);
  }
  for (let i = 0; i <= 14; i++) {
    const x = 0.05 + (XR - 0.2) * i / 14;
    caja(x, x + 0.07, YT, YB, 0.12, 0.2, 'metal', 0x6b6e70);
  }
  for (let i = 1; i <= 12; i++) {
    const z = 0.12 + (ZB - 0.25) * i / 12;
    caja(XR - 0.2, XR - 0.12, YT, YB, z - 0.07, z, 'metal', 0x6b6e70);
  }
  caja(0.05, XR - 0.05, YB - 0.03, YB + 0.05, 0.06, 0.2, 'metal', 0x808385);
  caja(XR - 0.2, XR - 0.06, YB - 0.03, YB + 0.05, 0.12, ZB - 0.05, 'metal', 0x808385);

  // ---------- vault 1: left half, arch profile along x ----------
  const N = 10, A0 = 0.05, A1 = 12, Z0 = 0.35, Z1 = 11, ZW = 2.6;
  const h1 = x => { const t = (x - A0) / (A1 - A0); return 10.2 - 0.6 * t + 2.2 * t * (1 - t); };
  caja(0.3, 11, YT, 9.55, ZW, Z1 - 0.3, 'liso', 0xc9c9c4);
  for (let i = 0; i < N; i++) {
    const a = A0 + (A1 - A0) * i / N, b = A0 + (A1 - A0) * (i + 1) / N;
    const ya = h1(a), yb = h1(b);
    cuad([a, ya, Z0], [b, yb, Z0], [b, yb, Z1], [a, ya, Z1], 'metal', 0x6d7173);
    cuad([a, ya - 0.16, Z0], [b, yb - 0.16, Z0], [b, yb - 0.16, Z1], [a, ya - 0.16, Z1], 'metal', OSC);
    for (const z of [Z0, Z1])
      cuad([a, ya - 0.16, z], [b, yb - 0.16, z], [b, yb, z], [a, ya, z], 'metal', 0x4a4d50);
    const c = Math.max(a, 0.3), d = Math.min(b, 11);
    if (d > c) for (const z of [ZW, Z1 - 0.3])
      cuad([c, 9.5, z], [d, 9.5, z], [d, h1(d) - 0.1, z], [c, h1(c) - 0.1, z], 'liso', 0xc9c9c4);
  }
  for (const x of [0.3, 11])
    cuad([x, 9.5, ZW], [x, 9.5, Z1 - 0.3], [x, h1(x) - 0.1, Z1 - 0.3], [x, h1(x) - 0.1, ZW], 'liso', 0xbdbdb8);
  for (const x of [A0, A1])
    cuad([x, h1(x) - 0.16, Z0], [x, h1(x) - 0.16, Z1], [x, h1(x), Z1], [x, h1(x), Z0], 'metal', 0x4a4d50);
  for (let i = 0; i < 6; i++) {
    const x = 0.25 + i * 2.28;
    caja(x, x + 0.09, YT, h1(x) - 0.12, 0.5, 0.59, 'metal', 0x44474a);
    caja(x, x + 0.09, h1(x) - 0.36, h1(x) - 0.12, 0.45, ZW + 0.1, 'metal', 0x44474a);
  }
  ventana('frente', 3.0, 4.2, YT + 0.1, 9.2, ZW, {vidrio: 0x3d474a, marco: 0x55585a, nx: 2});
  ventana('frente', 6.6, 8.0, YT + 0.1, 9.2, ZW, {vidrio: 0x3d474a, marco: 0x55585a, nx: 2});

  // ---------- vault 2: right half, arch profile along z ----------
  const X0 = 13, X1 = 23.2, B0 = 2.6, B1 = 14, XW = 21.6;
  const h2 = z => { const t = (z - B0) / (B1 - B0); return 9.9 - 0.4 * t + 3.2 * t * (1 - t); };
  caja(X0 + 0.4, XW, YT, 9.4, B0 + 0.4, B1 - 0.4, 'liso', 0xa9aaa7);
  for (let i = 0; i < N; i++) {
    const a = B0 + (B1 - B0) * i / N, b = B0 + (B1 - B0) * (i + 1) / N;
    const ya = h2(a), yb = h2(b);
    cuad([X0, ya, a], [X0, yb, b], [X1, yb, b], [X1, ya, a], 'metal', 0x65696b);
    cuad([X0, ya - 0.16, a], [X0, yb - 0.16, b], [X1, yb - 0.16, b], [X1, ya - 0.16, a], 'metal', OSC);
    for (const x of [X0, X1])
      cuad([x, ya - 0.16, a], [x, yb - 0.16, b], [x, yb, b], [x, ya, a], 'metal', 0x3f4245);
    const c = Math.max(a, B0 + 0.4), d = Math.min(b, B1 - 0.4);
    for (const x of [X0 + 0.4, XW])
      cuad([x, 9.3, c], [x, 9.3, d], [x, h2(d) - 0.1, d], [x, h2(c) - 0.1, c], 'liso', 0xa9aaa7);
  }
  for (const z of [B0 + 0.4, B1 - 0.4])
    cuad([X0 + 0.4, 9.3, z], [XW, 9.3, z], [XW, h2(z) - 0.1, z], [X0 + 0.4, h2(z) - 0.1, z], 'liso', 0xa9aaa7);
  for (const z of [B0, B1])
    cuad([X0, h2(z) - 0.16, z], [X1, h2(z) - 0.16, z], [X1, h2(z), z], [X0, h2(z), z], 'metal', 0x3f4245);
  for (let i = 0; i < 6; i++) {
    const z = B0 + 0.2 + i * 2.18;
    caja(X1 - 0.25, X1 - 0.16, YT, h2(z) - 0.12, z, z + 0.09, 'metal', 0x44474a);
    caja(XW - 0.1, X1 - 0.16, h2(z) - 0.34, h2(z) - 0.12, z, z + 0.09, 'metal', 0x44474a);
  }
  for (const z of [4.2, 7.4, 10.6])
    ventana('der', z, z + 1.8, YT + 0.1, 9.2, XW, {vidrio: 0x3d474a, marco: 0x55585a, nx: 2});

  // ---------- low rear roof ----------
  caja(13.4, 22.4, YT, 9.2, 14.6, 19.7, 'liso', 0x8f908d);
  caja(13, 23.1, 9.2, 9.36, 14.2, 20, 'metal', 0x4a4d50);
  caja(1, 11, YT, 8.9, 12.5, 19.6, 'concreto', GRIS);
  caja(0.8, 11.2, 8.9, 9.05, 12.3, 19.8, 'metal', 0x6d7173);

  // ---------- back windows ----------
  rejilla(2, 22, 4.5, 5.7, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB - 0.08, {vidrio: 0x4b5d5c, marco: 0xc9ccca, saliente: 0.07, nx: 2});
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, ZB, 'vidrio', 0x4b5d5c);
  }, {margenX: 0.8, margenY: 0});
}
