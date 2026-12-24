export const medidas = { ancho: 20.0, fondo: 34.6, alto: 21.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb5a678, JUNTA = 0x7d7250, SOMBRA = 0x2c2820;
  const AMBAR = 0xa88253, CLARO = 0x72807f, OSCURO = 0x2b3032;
  const PIEDRA = 0x85776a, JPIEDRA = 0x62564c, JAMBA = 0x5a4e46, NEGRO = 0x1f1c1b, PERFIL = 0x35302a;
  const XL = 3.03, XR = 16.97, ZB = 28;
  const mx = (XR - XL) / 12, mz = ZB / 24;
  const X = i => XL + i * mx, Z = i => i * mz;
  const PX0 = X(6), PX1 = X(10);          // entrance portal
  const PI0 = PX0 + 0.3, PI1 = PX1 - 0.5; // clear opening
  const PZ = 5.5, G = 0.2;

  // ---------- GROUND FLOOR ----------
  caja(4.8, PI0, 0, 3, 1, ZB, 'liso', PIEDRA);
  caja(PI1, XR, 0, 3, 1, ZB, 'liso', PIEDRA);
  caja(PI0, PI1, 0, 6.2, PZ, ZB, 'liso', JAMBA);
  // low rear and lateral volumes
  caja(0, 4.8, 0, 2.95, 10, ZB, 'concreto', 0x8b7c6b);
  caja(0, 20, 0, 3.3, ZB, 34.6, 'concreto', 0x94866f);
  pano('izq', 10, 34.6, 0, 2.9, -0.0 + 0.0, 'ladrillo', 0x9a6a55);
  techo(0.1, 3, 10.1, ZB, 2.97, 'concreto', 0x77736b);
  techo(0.1, 19.9, ZB + 0.1, 34.5, 3.32, 'concreto', 0x77736b);
  pano('frente', 0.3, 4.6, 0, 2.5, 9.97, 'metal', 0x2d2925);
  for (let i = 1; i < 5; i++) pano('frente', 0.3, 4.6, i * 0.5 - 0.02, i * 0.5 + 0.02, 9.95, 'metal', 0x4a443d);

  // stone joints
  for (let j = 1; j < 4; j++) {
    const y = j * 0.75;
    pano('frente', 4.8, PI0, y - 0.01, y + 0.01, 0.985, 'liso', JPIEDRA);
    pano('frente', PI1, XR, y - 0.01, y + 0.01, 0.985, 'liso', JPIEDRA);
    pano('izq', 1, 10, y - 0.01, y + 0.01, 4.785, 'liso', JPIEDRA);
  }
  for (let i = 1; i < 6; i++) {
    const x = 4.8 + i * 0.92;
    pano('frente', x - 0.01, x + 0.01, 0, 3, 0.985, 'liso', JPIEDRA);
  }
  for (let i = 1; i < 8; i++) pano('izq', 1 + i * 1.15 - 0.01, 1 + i * 1.15 + 0.01, 0, 3, 4.785, 'liso', JPIEDRA);

  // ExcelCredit logo and lettering
  const lx = 6.0, lm = 6.25, lr = 6.5, ly0 = 1.5, ly1 = 2.14, lz = 0.96;
  cuad([lx, ly0, lz], [lm, ly0 + 0.17, lz], [lm, ly1 - 0.17, lz], [lx, ly1, lz], 'liso', 0xe2e0dc);
  cuad([lm, ly0 + 0.17, lz], [lr, ly0, lz], [lr, ly1, lz], [lm, ly1 - 0.17, lz], 'liso', 0xcfccc7);
  aviso('frente', 6.62, 8.85, 1.52, 2.12, 0.965, 'ExcelCredit', {fondo: PIEDRA, tinta: 0xe2e0dc});

  // directory sign and service door on the right
  pano('frente', 14.45, 15.25, 1.4, 2.7, 0.965, 'liso', 0x33261f);
  aviso('frente', 14.5, 15.2, 2.35, 2.62, 0.95, '95 - 30', {fondo: 0x33261f, tinta: 0x8f7a68});
  ['ExcelCredit', 'WorkCafe', 'Work', 'Asopagos'].forEach((t, i) =>
    aviso('frente', 14.5, 15.2, 2.08 - i * 0.2, 2.24 - i * 0.2, 0.95, t, {fondo: 0x33261f, tinta: 0xf0ece6}));
  pano('frente', 15.6, 16.75, 0, 2.65, 0.975, 'liso', JPIEDRA);
  pano('frente', 15.63, 16.72, 0.02, 2.62, 0.96, 'liso', 0x807265);
  pano('frente', 15.7, 15.74, 1.0, 1.2, 0.95, 'metal', 0x2a2a2a);

  // ---------- PORTAL ----------
  caja(PX0, PI0, 3, 6.2, 0.05, PZ, 'liso', JAMBA);
  caja(PI1, PX1, 3, 6.2, 0.05, PZ, 'liso', JAMBA);
  pano('der', 1, PZ, 0, 6.2, PI0 + 0.012, 'liso', 0x3d3530);
  pano('izq', 1, PZ, 0, 6.2, PI1 - 0.012, 'liso', NEGRO);
  for (let z = 1.5; z < PZ - 0.1; z += 0.22) caja(PI1 - 0.09, PI1, 0, 6.18, z, z + 0.09, 'liso', 0x332c28);
  techo(PI0, PI1, 0, PZ, 0.03, 'liso', 0x25262a);
  cuad([PX0, 6.19, 0], [PX1, 6.19, 0], [PX1, 6.19, PZ], [PX0, 6.19, PZ], 'liso', 0x77746f);
  ventana('frente', PI0 + 0.05, PI1 - 0.1, 3.3, 6.1, PZ, {vidrio: OSCURO, marco: 0x24211f, nx: 3, ny: 2});
  caja(PI0, PI1 - 0.09, 2.7, 3.25, PZ - 0.15, PZ, 'liso', 0xaaa9a5);
  ventana('frente', PI0 + 0.05, PI1 - 0.1, 0.03, 2.68, PZ, {vidrio: 0x3a4444, marco: 0x24211f, nx: 4});
  pano('frente', 12.7, 13.2, 1.75, 2.35, PZ - 0.1, 'liso', 0x6fb3a0);

  // ---------- UPPER FLOORS ----------
  const vidrios = [[3.9, 6.2], [7.1, 9.4], [10.3, 12.6], [13.5, 15.8]];
  // first band, interrupted by the portal
  caja(XL, PX0, 3, 3.9, 0, ZB, 'liso', BEIGE);
  caja(PX1, XR, 3, 3.9, 0, ZB, 'liso', BEIGE);
  // recessed glazed cores
  caja(XL + G, PX0, 3.9, 6.2, G, ZB - G, 'liso', 0x4a4032);
  caja(PX1, XR - G, 3.9, 6.2, G, ZB - G, 'liso', 0x4a4032);
  caja(PI0, PI1, 3, 6.2, PZ + 0.02, ZB - G, 'liso', 0x4a4032);
  for (let f = 1; f < 4; f++) {
    caja(XL + G, XR - G, vidrios[f][0], vidrios[f][1], G, ZB - G, 'liso', 0x4a4032);
    caja(XL, XR, vidrios[f - 1][1], vidrios[f][0], 0, ZB, 'liso', BEIGE);
  }
  caja(XL, XR, 15.8, 16.9, 0, ZB, 'liso', BEIGE);

  // undersides of overhangs
  cuad([XL, 2.99, 0], [PX0, 2.99, 0], [PX0, 2.99, 1.02], [XL, 2.99, 1.02], 'liso', 0x4a443c);
  cuad([XL, 2.99, 1.02], [4.82, 2.99, 1.02], [4.82, 2.99, 10], [XL, 2.99, 10], 'liso', 0x4a443c);
  cuad([PX0, 2.99, 0.05], [PI0, 2.99, 0.05], [PI0, 2.99, 1.02], [PX0, 2.99, 1.02], 'liso', 0x4a443c);
  cuad([PI1, 2.99, 0], [XR, 2.99, 0], [XR, 2.99, 1.02], [PI1, 2.99, 1.02], 'liso', 0x4a443c);
  for (let f = 0; f < 4; f++) {
    const y = vidrios[f][1] - 0.005;
    if (f > 0) cuad([XL, y, 0], [XR, y, 0], [XR, y, G + 0.02], [XL, y, G + 0.02], 'liso', SOMBRA);
    else {
      cuad([XL, y, 0], [PX0, y, 0], [PX0, y, G + 0.02], [XL, y, G + 0.02], 'liso', SOMBRA);
      cuad([PX1, y, 0], [XR, y, 0], [XR, y, G + 0.02], [PX1, y, G + 0.02], 'liso', SOMBRA);
    }
    cuad([XL, y, 0], [XL + G + 0.02, y, 0], [XL + G + 0.02, y, ZB], [XL, y, ZB], 'liso', SOMBRA);
    cuad([XR, y, 0], [XR - G - 0.02, y, 0], [XR - G - 0.02, y, ZB], [XR, y, ZB], 'liso', SOMBRA);
    cuad([XL, y, ZB], [XR, y, ZB], [XR, y, ZB - G - 0.02], [XL, y, ZB - G - 0.02], 'liso', SOMBRA);
  }

  // left side glazing: 'a' amber, 'c' clear, index 0 = front corner
  const izqPat = ['cccccccccc', 'acccccccaa', 'caaaccccca', 'accccccaaa'];
  const izqFondo = ['cccccc', 'ccccaa', 'ccccaa', 'ccccaa'];
  for (let f = 0; f < 4; f++) {
    const y0 = vidrios[f][0], y1 = vidrios[f][1];
    // front and back glazing
    for (let i = 0; i < 12; i++) {
      const a0 = i === 0 ? XL + 0.15 : X(i), a1 = i === 11 ? XR - 0.15 : X(i + 1);
      if (!(f === 0 && i >= 6 && i < 10)) {
        pano('frente', a0, a1, y0, y1, 0.15, 'vidrio', AMBAR);
      }
      pano('fondo', a0, a1, y0, y1, ZB - 0.15, 'vidrio', i % 4 === 3 ? CLARO : AMBAR);
    }
    for (let i = 0; i <= 12; i++) {
      const x = i === 0 ? XL + 0.18 : i === 12 ? XR - 0.18 : X(i);
      if (!(f === 0 && i > 6 && i < 10)) caja(x - 0.025, x + 0.025, y0, y1, 0.11, G, 'metal', PERFIL);
      caja(x - 0.025, x + 0.025, y0, y1, ZB - G, ZB - 0.11, 'metal', PERFIL);
    }
    // left side
    const px = XL + 0.15;
    for (let i = 0; i < 10; i++) {
      pano('izq', i === 0 ? 0.15 : Z(i), Z(i + 1), y0, y1, px, 'vidrio', izqPat[f][i] === 'a' ? AMBAR : CLARO);
      if (i > 0) caja(XL + 0.11, XL + G, y0, y1, Z(i) - 0.025, Z(i) + 0.025, 'metal', PERFIL);
    }
    caja(XL, XL + 0.3, y0, y1, Z(10), Z(13), 'liso', BEIGE);
    pano('izq', Z(13), Z(14.5), y0, y1, px, 'vidrio', AMBAR);
    caja(XL, XL + 0.3, y0, y1, Z(14.5), Z(18), 'liso', BEIGE);
    for (let i = 0; i < 6; i++) {
      pano('izq', Z(18 + i), i === 5 ? ZB - 0.15 : Z(19 + i), y0, y1, px, 'vidrio', izqFondo[f][i] === 'a' ? AMBAR : CLARO);
      if (i > 0) caja(XL + 0.11, XL + G, y0, y1, Z(18 + i) - 0.025, Z(18 + i) + 0.025, 'metal', PERFIL);
    }
    [11, 12, 15.5, 16.5, 17.25].forEach(k =>
      pano('izq', Z(k) - 0.01, Z(k) + 0.01, y0, y1, XL - 0.01, 'liso', JUNTA));
    [y0, (y0 + y1) / 2, y1].forEach(y => {
      pano('izq', Z(10), Z(13), y - 0.01, y + 0.01, XL - 0.01, 'liso', JUNTA);
      pano('izq', Z(14.5), Z(18), y - 0.01, y + 0.01, XL - 0.01, 'liso', JUNTA);
    });
    // right side: glazed corner return, then blank panelled wall
    pano('der', 0.15, Z(1), y0, y1, XR - 0.15, 'vidrio', 0xa99a80);
    caja(XR - 0.3, XR, y0, y1, Z(1), ZB - 0.2, 'liso', BEIGE);
    for (let i = 2; i < 24; i++) pano('der', Z(i) - 0.01, Z(i) + 0.01, y0, y1, XR + 0.01, 'liso', JUNTA);
    [y0, (y0 + y1) / 2, y1].forEach(y =>
      pano('der', Z(1), ZB - 0.2, y - 0.01, y + 0.01, XR + 0.01, 'liso', JUNTA));
  }

  // ---------- PARAPET AND ROOF ----------
  caja(XL, XR, 16.9, 17.4, 0, 0.2, 'liso', BEIGE);
  caja(XR - 0.2, XR, 16.9, 17.4, 0.2, ZB, 'liso', BEIGE);
  caja(XL, XR - 0.2, 16.9, 17.4, ZB - 0.2, ZB, 'liso', BEIGE);
  caja(XL, XL + 0.2, 16.9, 17.4, 0.2, ZB - 0.2, 'liso', BEIGE);
  caja(XL, XL + 0.2, 17.4, 17.95, 0.9, Z(18), 'liso', BEIGE);
  techo(XL + 0.2, XR - 0.2, 0.2, ZB - 0.2, 16.92, 'concreto', 0x85817a);

  // panel joints on all the bands
  const bandas = [[3, 3.9], [6.2, 7.1], [9.4, 10.3], [12.6, 13.5], [15.8, 17.4]];
  bandas.forEach((b, k) => {
    for (let i = 1; i < 12; i++) {
      if (!(k === 0 && i > 6 && i < 10))
        pano('frente', X(i) - 0.01, X(i) + 0.01, b[0], b[1], -0.01, 'liso', JUNTA);
      pano('fondo', X(i) - 0.01, X(i) + 0.01, k === 0 ? 3.35 : b[0], b[1], ZB + 0.01, 'liso', JUNTA);
    }
    for (let i = 1; i < 24; i++) {
      pano('izq', Z(i) - 0.01, Z(i) + 0.01, b[0], k === 4 && i < 18 ? 17.95 : b[1], XL - 0.01, 'liso', JUNTA);
      pano('der', Z(i) - 0.01, Z(i) + 0.01, b[0], b[1], XR + 0.01, 'liso', JUNTA);
    }
  });
  pano('frente', XL, XR, 16.69, 16.71, -0.01, 'liso', JUNTA);
  pano('izq', 0, ZB, 16.69, 16.71, XL - 0.01, 'liso', JUNTA);
  pano('izq', 0.9, Z(18), 17.39, 17.41, XL - 0.01, 'liso', JUNTA);
  pano('der', 0, ZB, 16.69, 16.71, XR + 0.01, 'liso', JUNTA);
  // amber panels along the upper left parapet
  [[0.95, 2.2], [7.1, 9.2], [11.8, 13.9]].forEach(r =>
    pano('izq', r[0], r[1], 17.43, 17.9, XL - 0.015, 'liso', 0xc09a72));

  // glass balustrades
  baranda('frente', XL + 0.05, XR - 0.05, 17.4, 0.1, {alto: 0.8, color: 0xb9bcbc, vidrio: 0xc3cccd});
  baranda('der', 0.1, 12, 17.4, XR - 0.1, {alto: 0.8, color: 0xb9bcbc, vidrio: 0xc3cccd});
  baranda('izq', Z(18), ZB - 0.1, 17.4, XL + 0.1, {alto: 0.8, color: 0xb9bcbc, vidrio: 0xa9b8b6});
  baranda('fondo', XL + 0.1, XR - 0.1, 17.4, ZB - 0.1, {alto: 0.8, color: 0xb9bcbc, vidrio: 0xa9b8b6});

  // dark stair / lift tower with perforated metal screen
  const tx0 = 6.5, tx1 = 11.5, tz0 = 12.5, tz1 = 19.5;
  caja(tx0, tx1, 16.9, 21.75, tz0, tz1, 'metal', 0x4b4a46);
  techo(tx0 + 0.1, tx1 - 0.1, tz0 + 0.1, tz1 - 0.1, 21.77, 'concreto', 0x5b5a56);
  pano('izq', tz0, tz1, 20.1, 21.7, tx0 - 0.02, 'metal', 0x7b7a74);
  pano('frente', tx0, tx1, 20.1, 21.7, tz0 - 0.02, 'metal', 0x6d6c67);
  pano('der', tz0, tz1, 20.1, 21.7, tx1 + 0.02, 'metal', 0x7b7a74);
  pano('fondo', tx0, tx1, 20.1, 21.7, tz1 + 0.02, 'metal', 0x6d6c67);
  for (let i = 0; i <= 6; i++) {
    const z = tz0 + 0.05 + i * (tz1 - tz0 - 0.1) / 6;
    caja(tx0 - 0.06, tx0, 20.05, 21.8, z - 0.03, z + 0.03, 'metal', 0x3b3a37);
    caja(tx1, tx1 + 0.06, 20.05, 21.8, z - 0.03, z + 0.03, 'metal', 0x3b3a37);
  }
  for (let i = 0; i <= 4; i++) {
    const x = tx0 + 0.05 + i * (tx1 - tx0 - 0.1) / 4;
    caja(x - 0.03, x + 0.03, 20.05, 21.8, tz0 - 0.06, tz0, 'metal', 0x3b3a37);
  }
  for (let j = 1; j < 5; j++) {
    pano('izq', tz0, tz1, 16.9 + j * 0.65, 16.93 + j * 0.65, tx0 - 0.015, 'metal', 0x353431);
    pano('frente', tx0, tx1, 16.9 + j * 0.65, 16.93 + j * 0.65, tz0 - 0.015, 'metal', 0x353431);
  }

  // ---------- LOW STONE ANNEX ON THE RIGHT ----------
  caja(XR, 19.95, 0, 7.2, 3, 14, 'liso', PIEDRA);
  caja(XR, 19.95, 0, 3.3, 14, ZB, 'concreto', 0x94866f);
  techo(XR + 0.05, 19.9, 3.05, 13.95, 7.22, 'concreto', 0x77736b);
  ventana('frente', 17.2, 19.3, 4.0, 6.85, 3, {vidrio: 0x7d9a86, marco: 0x5f5a52, nx: 2});
  for (let j = 1; j < 5; j++) pano('frente', XR, 19.95, j * 0.75 - 0.01, j * 0.75 + 0.01, 2.985, 'liso', JPIEDRA);
  for (let i = 1; i < 4; i++) pano('frente', XR + i * 0.75 - 0.01, XR + i * 0.75 + 0.01, 0, 3.75, 2.985, 'liso', JPIEDRA);
}
