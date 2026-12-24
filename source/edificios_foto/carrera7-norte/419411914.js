export const medidas = { ancho: 20.1, fondo: 13.2, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd3cfc4, BANDA = 0xa8a8b2, MARCO = 0xe9e9e5, TAN = 0xa8987c, BLANCO = 0xdcdcd8;
  const OSCURO = 0x3a322d, PARDO = 0x5a4a40, REJA = 0xd9d2c4, GRIS = 0x8e8f92;
  const XL = 0.1, XR = 20.0, XN = 15.4, ZN0 = 4.3, ZN1 = 6.95, ZB = 13.1;
  const YS = 2.9, YD = 11.3, YP = 12.0, ZP = 2.6, ZQ = 9.0, YR = 13.9;

  // ---------- main massing (around the light well on the right) ----------
  caja(XL, XR, 0, YS, 1.0, ZN0, 'liso', PARDO);
  caja(XL, XR, YS, YD, 0, ZN0, 'concreto', MURO);
  caja(XL, XN, 0, YD, ZN0, ZN1, 'concreto', MURO);
  caja(XL, XR, 0, YD, ZN1, ZB, 'concreto', MURO);
  // soffit of the overhang
  cuad([XL, YS, 0], [XR, YS, 0], [XR, YS, 1.0], [XL, YS, 1.0], 'liso', 0xb5b1a8);

  // left party wall: weathered tan render
  pano('izq', 1.0, ZB, 0, YS, XL - 0.02, 'concreto', TAN);
  pano('izq', 0, ZB, YS, YD, XL - 0.02, 'concreto', TAN);

  // ---------- parapet and terrace ----------
  techo(XL, XR, 0.1, ZP, YD + 0.02, 'liso', 0x9a7a62);
  caja(XL, XR, 10.92, YP, -0.14, 0.14, 'concreto', MURO);
  cuad([XL, 10.92, -0.14], [XR, 10.92, -0.14], [XR, 10.92, 0], [XL, 10.92, 0], 'liso', 0xaaa69c);
  caja(XL, XR, YP, YP + 0.07, -0.18, 0.18, 'liso', GRIS);
  caja(XL, XL + 0.18, YD, YP, 0.14, ZP, 'concreto', TAN);
  caja(XR - 0.18, XR, YD, YP, 0.14, ZP, 'concreto', MURO);

  // ---------- setback penthouse ----------
  const YB = 12.8;
  caja(XL, 19.3, YD, YR, ZP, ZN0, 'liso', BLANCO);
  caja(XL, XN, YD, YR, ZN0, ZN1, 'liso', BLANCO);
  caja(XL, XR, YD, YR, ZN1, ZQ, 'liso', BLANCO);
  caja(XL, XR, YD, YB, ZQ, ZB, 'concreto', MURO);
  // rear roof slope
  cuad([XL, YR, ZQ], [XR, YR, ZQ], [XR, YB + 0.1, ZB], [XL, YB + 0.1, ZB], 'liso', 0x85807a);
  cuad([XL, YB, ZQ], [XL, YR, ZQ], [XL, YB + 0.1, ZB], [XL, YB, ZB], 'concreto', TAN);
  cuad([XR, YB, ZQ], [XR, YR, ZQ], [XR, YB + 0.1, ZB], [XR, YB, ZB], 'concreto', MURO);
  pano('fondo', XL, XR, YB, YB + 0.1, ZB, 'concreto', MURO);
  pano('izq', ZP, ZQ, YD, YR, XL - 0.02, 'concreto', TAN);
  pano('izq', ZQ, ZB, YD, YB, XL - 0.02, 'concreto', TAN);
  // flat roof slab with thin grey edge
  caja(XL, 19.4, YR, YR + 0.2, ZP - 0.35, ZN0, 'liso', 0xa9abb0);
  caja(XL, XN, YR, YR + 0.2, ZN0, ZN1, 'liso', 0xa9abb0);
  caja(XL, XR, YR, YR + 0.2, ZN1, ZQ, 'liso', 0xa9abb0);
  cuad([XL, YR, ZP - 0.35], [19.4, YR, ZP - 0.35], [19.4, YR, ZP], [XL, YR, ZP], 'liso', 0x8c8c8c);
  // penthouse front
  pano('frente', 2.6, 7.7, YD + 0.05, 13.65, ZP - 0.02, 'ladrillo', 0x96694b);
  ventana('frente', 3.6, 6.6, YD + 0.15, 13.45, ZP - 0.03, {vidrio: 0x4b5457, marco: MARCO, nx: 4});
  ventana('frente', 10.3, 12.7, 12.0, 13.6, ZP, {vidrio: 0x465158, marco: MARCO, nx: 3});
  ventana('frente', 13.0, 16.6, 12.0, 13.6, ZP, {vidrio: 0x56626a, marco: MARCO, nx: 4});
  ventana('frente', 17.3, 18.9, 12.0, 13.6, ZP, {vidrio: 0x465158, marco: MARCO, nx: 2});
  // air conditioning unit
  caja(1.9, 3.6, YD, 12.75, 1.2, 1.9, 'metal', 0xd8dad8);
  pano('frente', 2.0, 2.7, 11.9, 12.65, 1.18, 'liso', 0x6e7475);
  pano('frente', 2.8, 3.5, 11.9, 12.65, 1.18, 'liso', 0x6e7475);
  // planted edge of the terrace
  caja(0.35, 8.4, YD, 12.0, 0.18, 0.6, 'ladrillo', 0x8b6248);
  for (let i = 0; i < 20; i++) {
    const h = 0.12 + 0.11 * ((i * 7) % 4) + (i < 3 || i > 16 ? 0.2 : 0);
    const x = 0.36 + i * 0.4;
    caja(x, x + 0.36, 11.95, 12.0 + h, 0.2 + 0.05 * (i % 3), 0.56, 'concreto', [0x56683a, 0x68763f, 0x485a34][i % 3]);
  }

  // ---------- rooftop tank, flues, antennas ----------
  const T = YR + 0.2;
  caja(7.3, 8.5, T - 0.05, 15.1, 4.9, 6.7, 'concreto', 0xb9b8b2);
  caja(6.9, 8.8, 15.1, 16.5, 4.4, 7.2, 'concreto', 0xcfcec8);
  cuad([6.9, 15.1, 4.4], [8.8, 15.1, 4.4], [8.8, 15.1, 7.2], [6.9, 15.1, 7.2], 'liso', 0x8d8c88);
  caja(6.85, 8.85, 16.5, 16.58, 4.35, 7.25, 'liso', 0x9b9a96);
  for (const x of [8.95, 9.6]) {
    caja(x, x + 0.4, T - 0.05, 15.7, 4.8, 5.2, 'liso', 0xc4c3bd);
    caja(x - 0.06, x + 0.46, 15.7, 15.9, 4.74, 5.26, 'liso', 0x77767a);
  }
  const antena = (x, z, h) => {
    caja(x, x + 0.05, T - 0.05, h, z, z + 0.05, 'metal', 0x6c6e70);
    caja(x - 0.55, x + 0.6, h - 0.2, h - 0.16, z, z + 0.04, 'metal', 0x6c6e70);
    for (let i = 0; i < 4; i++) caja(x - 0.5 + i * 0.32, x - 0.47 + i * 0.32, h - 0.35, h - 0.02, z, z + 0.04, 'metal', 0x6c6e70);
  };
  antena(10.8, 5.0, 15.9);
  antena(4.2, 3.6, 15.0);

  // ---------- upper three storeys, main facade ----------
  const niveles = [
    {b0: 2.9, b1: 3.9, w1: 5.65},
    {b0: 5.65, b1: 6.6, w1: 8.3},
    {b0: 8.3, b1: 9.2, w1: 10.85}
  ];
  const vid = [
    [0x3f484b, 0x8d9189, 0x6f7778, 0x858a84, 0x868c8a, 0x79817f],
    [0x7d8588, 0x8b9396, 0x5e686c, 0x37423f, 0x8d999f, 0x87939a],
    [0x3a4347, 0x414b50, 0x5f696c, 0x3d4a4d, 0x4c5960, 0x556168]
  ];
  // window with narrow casements at both ends and n large central panes
  const compuesta = (a0, a1, y0, y1, l, n, v) => {
    ventana('frente', a0, a0 + l, y0, y1, 0, {vidrio: 0x59656b, marco: MARCO, ny: 2, grosor: 0.06});
    ventana('frente', a0 + l, a1 - l, y0, y1, 0, {vidrio: v, marco: MARCO, nx: n, grosor: 0.06});
    ventana('frente', a1 - l, a1, y0, y1, 0, {vidrio: 0x59656b, marco: MARCO, ny: 2, grosor: 0.06});
  };
  // low strip window: two small vents and one long pane
  const franja = (a0, a1, y0, y1, v) => {
    const m = a0 + (a1 - a0) * 0.44;
    ventana('frente', a0, m, y0, y1, 0, {vidrio: 0x596468, marco: MARCO, nx: 3, grosor: 0.05});
    ventana('frente', m, a1, y0, y1, 0, {vidrio: v, marco: MARCO, grosor: 0.05});
  };
  const banda = (a0, a1, y0, y1) => {
    const p = -0.45;
    caja(a0, a1, y0, y1, p, 0, 'liso', BANDA);
    caja(a0 - 0.03, a1 + 0.03, y1 - 0.07, y1, p - 0.04, 0, 'liso', 0xbdbdc4);
    cuad([a0, y0, p], [a1, y0, p], [a1, y0, 0], [a0, y0, 0], 'liso', 0x85858d);
    const c = (a0 + a1) / 2;
    caja(c - 0.1, c + 0.1, y0 + 0.4, y0 + 0.55, p - 0.14, p, 'metal', 0x3c3d40);
  };
  niveles.forEach((n, k) => {
    const v = vid[k], t = n.w1 - 0.06;
    franja(0.42, 2.95, t - 0.55, t, v[0]);
    compuesta(3.33, 7.95, n.b1, t, 0.42, 3, v[1]);
    banda(3.0, 8.15, n.b0, n.b1);
    franja(8.35, 10.65, t - 0.5, t, v[2]);
    compuesta(11.05, 14.12, n.b1, t, 0.42, 2, v[3]);
    banda(10.85, 14.4, n.b0, n.b1);
    compuesta(14.5, 16.85, n.b1 + 0.35, t, 0.4, 1, v[4]);
    compuesta(17.3, 19.7, n.b1 + 0.35, t, 0.4, 1, v[5]);
    caja(14.45, 16.9, n.b1 + 0.28, n.b1 + 0.35, -0.08, 0, 'liso', 0xbab7ae);
    caja(17.25, 19.75, n.b1 + 0.28, n.b1 + 0.35, -0.08, 0, 'liso', 0xbab7ae);
  });
  // plants on the middle balcony sill
  for (let i = 0; i < 9; i++) {
    const x = 11.6 + i * 0.23;
    caja(x, x + 0.19, 6.58, 6.78 + 0.09 * ((i * 5) % 3), -0.36, -0.12, 'concreto', i % 2 ? 0x6d8440 : 0x4e6a34);
  }
  // wall vents
  pano('frente', 2.25, 2.47, 6.2, 6.4, -0.02, 'liso', 0x4c4844);
  pano('frente', 2.0, 2.22, 3.45, 3.65, -0.02, 'liso', 0x77726a);

  // ---------- ground floor ----------
  const Z = 1.0;
  for (const [a, b] of [[XL, 0.42], [3.15, 3.45], [7.05, 7.25], [14.1, 14.45], [17.0, 17.25], [19.65, XR]])
    caja(a, b, 0, YS, 0.3, Z, 'liso', OSCURO);
  const barras = (a0, a1, y0, y1, z, paso, c) => {
    const n = Math.max(2, Math.round((a1 - a0) / paso));
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.04) * i / n;
      pano('frente', x, x + 0.04, y0, y1, z, 'metal', c);
    }
    pano('frente', a0, a1, y0, y0 + 0.05, z - 0.005, 'metal', c);
    pano('frente', a0, a1, (y0 + y1) / 2, (y0 + y1) / 2 + 0.04, z - 0.005, 'metal', c);
    pano('frente', a0, a1, y1 - 0.05, y1, z - 0.005, 'metal', c);
  };
  // garage gate with open grille above
  caja(0.42, 3.15, 0, 2.1, 0.5, Z, 'metal', 0xcfcabd);
  for (let i = 1; i < 14; i++) pano('frente', 0.42 + i * 0.195, 0.445 + i * 0.195, 0.08, 2.02, 0.485, 'liso', 0xa5a095);
  caja(0.42, 3.15, 2.08, 2.18, 0.46, Z, 'metal', 0xb7b1a4);
  pano('frente', 0.42, 3.15, 2.18, YS, 0.97, 'liso', 0x28231f);
  for (let i = 0; i < 14; i++) caja(0.45 + i * 0.2, 0.53 + i * 0.2, 2.15, YS, 0.52, 0.6, 'liso', 0xc9c1b1);
  // white ironwork window beside the entrance
  ventana('frente', 3.5, 5.2, 0.15, 2.75, Z, {vidrio: 0x3a3632, marco: REJA, nx: 2});
  barras(3.5, 5.2, 0.15, 2.75, Z - 0.08, 0.17, REJA);
  // main entrance
  ventana('frente', 5.4, 7.05, 0, 2.7, Z, {vidrio: 0x2b2a2a, marco: MARCO, nx: 3, grosor: 0.1});
  pano('frente', 5.5, 6.95, 2.2, 2.28, Z - 0.07, 'metal', MARCO);
  caja(5.35, 7.05, 0, 0.1, 0.7, Z, 'concreto', 0xa39c90);
  // Be Natur shop
  ventana('frente', 7.3, 8.25, 0.45, 2.3, Z, {vidrio: 0x3f423d, marco: MARCO, nx: 2});
  barras(7.3, 8.25, 0.45, 2.3, Z - 0.08, 0.16, REJA);
  ventana('frente', 8.3, 9.35, 0, 2.3, Z, {vidrio: 0x343836, marco: MARCO, nx: 2});
  caja(7.25, 9.3, 2.3, 2.86, 0.6, Z, 'liso', 0x3f7a2c);
  aviso('frente', 7.25, 9.3, 2.3, 2.86, 0.58, 'Bé Natur', {fondo: 0x4c8f33, tinta: 0xf1f5e6});
  // Farmacenter
  ventana('frente', 9.6, 11.0, 0.45, 2.3, Z, {vidrio: 0x4b5355, marco: MARCO, nx: 3});
  barras(9.6, 11.0, 0.45, 2.3, Z - 0.08, 0.17, REJA);
  ventana('frente', 11.1, 12.5, 0, 2.3, Z, {vidrio: 0x3c4548, marco: MARCO, nx: 2});
  caja(9.65, 12.6, 2.3, 2.86, 0.6, Z, 'liso', 0x1d4796);
  aviso('frente', 9.65, 12.6, 2.3, 2.86, 0.58, 'DROGUERÍAS Farmacenter', {fondo: 0x2053ae, tinta: 0xf4f6fa});
  // remaining shopfronts (partly hidden in the photos)
  ventana('frente', 12.7, 14.05, 0.1, 2.4, Z, {vidrio: 0x3a3f42, marco: 0x9b7a5a, nx: 2});
  barras(12.7, 14.05, 0.1, 2.4, Z - 0.08, 0.19, 0xb59a7c);
  pano('frente', 12.7, 14.05, 2.45, 2.85, Z - 0.03, 'liso', 0x2a3a63);
  ventana('frente', 14.5, 16.95, 0.4, 2.6, Z, {vidrio: 0x434b4f, marco: MARCO, nx: 3});
  ventana('frente', 17.3, 18.3, 0, 2.6, Z, {vidrio: 0x35393b, marco: MARCO, ny: 2});
  ventana('frente', 18.35, 19.6, 0.4, 2.6, Z, {vidrio: 0x434b4f, marco: MARCO, nx: 2});

  // ---------- left party wall: small openings, patches, graffiti ----------
  const XI = XL - 0.02;
  ventana('izq', 7.0, 8.4, 5.5, 6.1, XI, {vidrio: 0x3b3f40, marco: 0x7c705c, nx: 3, saliente: 0.03});
  ventana('izq', 5.1, 5.7, 5.4, 6.2, XI, {vidrio: 0x3b3f40, marco: 0x7c705c, saliente: 0.03});
  pano('izq', 5.0, 6.7, 9.7, 10.4, XI - 0.01, 'concreto', 0xb5a78c);
  pano('izq', 5.8, 7.0, 7.7, 8.3, XI - 0.01, 'concreto', 0xb3a486);
  pano('izq', 1.0, ZB, 0, 1.0, XI - 0.01, 'concreto', 0x8f8571);
  const trazo = (z0, y0, z1, y1, g, c) => {
    const dz = z1 - z0, dy = y1 - y0, L = Math.sqrt(dz * dz + dy * dy);
    const nz = -dy / L * g / 2, ny = dz / L * g / 2, x = XI - 0.025;
    cuad([x, y0 + ny, z0 + nz], [x, y1 + ny, z1 + nz], [x, y1 - ny, z1 - nz], [x, y0 - ny, z0 - nz], 'liso', c);
  };
  const firma = (z0, z1, y0, y1, n, g, c) => {
    const d = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const a = z0 + i * d, up = i % 2 === 0, s = 0.12 * ((i * 3) % 4);
      trazo(a, up ? y0 + s : y1 - s, a + d, up ? y1 - s : y0 + s, g, c);
      if (i % 3 !== 1) trazo(a, y0 + (y1 - y0) * 0.55, a + d * 1.1, y0 + (y1 - y0) * 0.6, g, c);
    }
  };
  firma(1.2, 3.8, 5.6, 6.6, 9, 0.14, 0x25282b);
  firma(9.0, 11.9, 5.5, 6.5, 9, 0.14, 0x25282b);
  firma(1.6, 7.0, 3.3, 4.3, 14, 0.18, 0x202225);
  pano('izq', 2.0, 10.5, 1.1, 2.9, XI - 0.015, 'liso', 0x7fa09f);
  firma(2.3, 10.2, 1.25, 2.75, 14, 0.24, 0x22282b);

  // ---------- rear facade (inferred) ----------
  const yv = [[0.9, 2.3], [3.95, 5.4], [6.65, 8.1], [9.3, 10.7]];
  yv.forEach(([y0, y1], k) => {
    for (let i = 0; i < 5; i++) {
      const x = 1.2 + i * 3.85;
      const w = i % 2 ? 1.5 : 2.5;
      ventana('fondo', x, x + w, i % 2 ? y0 + 0.5 : y0, y1, ZB, {vidrio: (i + k) % 2 ? 0x59646a : 0x747e81, marco: MARCO, nx: i % 2 ? 2 : 3, saliente: 0.05});
    }
  });
  for (const y of [2.9, 5.65, 8.3, 11.0]) pano('fondo', XL, XR, y - 0.12, y + 0.12, ZB + 0.02, 'liso', 0xb0ada5);

  // ---------- light well on the right (inferred) ----------
  yv.forEach(([y0, y1]) => {
    ventana('der', 4.8, 6.5, y0, y1, XN, {vidrio: 0x59646a, marco: MARCO, nx: 2});
    ventana('fondo', 16.6, 18.6, y0, y1, ZN0, {vidrio: 0x59646a, marco: MARCO, nx: 2});
    ventana('frente', 16.6, 18.6, y0, y1, ZN1, {vidrio: 0x59646a, marco: MARCO, nx: 2});
  });
}
