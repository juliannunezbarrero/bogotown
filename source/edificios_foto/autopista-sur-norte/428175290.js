export const medidas = { ancho: 10.6, fondo: 28.7, alto: 7.9 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xe2551f, NAR2 = 0xc94a1b, GRIS = 0x7f8790, GRIS2 = 0x68707a;
  const ZOC = 0x8d98a8, ZOC2 = 0x758091, LAMA = 0xd3d2cc, CHAPA = 0xa3a8aa;
  const XL = 1.69, XR = 10.6, XC = 6.14, EAVE = 6.3, CUMB = 7.8, F = 28.65;
  const yr = x => x <= XC
    ? EAVE + (CUMB - EAVE) * (x - XL) / (XC - XL)
    : EAVE + (CUMB - EAVE) * (XR - x) / (XR - XC);

  // ---------- main hall ----------
  caja(XL, 10.55, 0, EAVE, 0.5, F, 'liso', NAR);
  // front wall layer, leaving the entrance recessed
  caja(XL, 2.12, 0, EAVE, 0, 0.5, 'liso', NAR);
  caja(2.12, 4.45, 2.98, EAVE, 0, 0.5, 'liso', NAR);
  caja(4.45, 10.55, 0, EAVE, 0, 0.5, 'liso', NAR);

  // front and back gables
  for (const z of [-0.01, F + 0.01]) {
    const c = z < 1 ? NAR : 0xb9b3a8;
    cuad([XL, 6.2, z], [XC, 6.2, z], [XC, CUMB, z], [XL, EAVE, z], 'liso', c);
    cuad([XC, 6.2, z], [10.6, 6.2, z], [10.6, EAVE, z], [XC, CUMB, z], 'liso', c);
  }

  // ---------- pitched roof ----------
  cuad([XL, EAVE, -0.5], [XC, CUMB, -0.5], [XC, CUMB, 28.7], [XL, EAVE, 28.7], 'metal', CHAPA);
  cuad([XC, CUMB, -0.5], [XR, EAVE, -0.5], [XR, EAVE, 28.7], [XC, CUMB, 28.7], 'metal', CHAPA);
  // sheet joints and translucent strips
  for (let i = 1; i < 28; i++) {
    const z = i, w = i % 6 === 3 ? 0.7 : 0.07;
    const c = i % 6 === 3 ? 0xd5dad8 : 0x858b8e;
    cuad([XL, EAVE + 0.025, z], [XC, CUMB + 0.025, z], [XC, CUMB + 0.025, z + w], [XL, EAVE + 0.025, z + w], 'liso', c);
    cuad([XC, CUMB + 0.025, z], [XR, EAVE + 0.025, z], [XR, EAVE + 0.025, z + w], [XC, CUMB + 0.025, z + w], 'liso', c);
  }
  caja(XC - 0.15, XC + 0.15, CUMB - 0.08, CUMB + 0.07, 0, 28.7, 'metal', 0x8d9396);

  // ---------- projecting grey portal fascia ----------
  const T = 0.72, ZF = -0.5;
  const tramos = [[XL, XC], [XC, XR]];
  for (const [a, b] of tramos) {
    cuad([a, yr(a) - T, ZF], [b, yr(b) - T, ZF], [b, yr(b), ZF], [a, yr(a), ZF], 'liso', GRIS);
    cuad([a, yr(a) - T, ZF], [b, yr(b) - T, ZF], [b, yr(b) - T, 0], [a, yr(a) - T, 0], 'liso', GRIS2);
    // metal edge trim
    cuad([a, yr(a) - 0.07, ZF - 0.02], [b, yr(b) - 0.07, ZF - 0.02], [b, yr(b), ZF - 0.02], [a, yr(a), ZF - 0.02], 'metal', 0x9ba2a9);
  }
  caja(XL, 2.12, 4.5, EAVE - 0.01, ZF, 0, 'liso', GRIS);
  caja(10.17, XR, 4.5, EAVE - 0.01, ZF, 0, 'liso', GRIS);
  // fascia panel joints
  for (const x of [3.2, 4.7, 7.6, 9.1]) {
    cuad([x, yr(x) - T, ZF - 0.01], [x + 0.025, yr(x + 0.025) - T, ZF - 0.01],
      [x + 0.025, yr(x + 0.025) - 0.07, ZF - 0.01], [x, yr(x) - 0.07, ZF - 0.01], 'liso', GRIS2);
  }

  // ---------- low left annex with sloping parapet ----------
  caja(0, XL, 0, 3.8, 0, F, 'liso', NAR);
  cuad([0, 3.75, -0.01], [XL, 3.75, -0.01], [XL, 4.05, -0.01], [0, 3.85, -0.01], 'liso', NAR);
  cuad([0, 3.75, F], [XL, 3.75, F], [XL, 4.05, F], [0, 3.85, F], 'liso', 0xb9b3a8);
  cuad([0, 3.85, -0.05], [XL, 4.05, -0.05], [XL, 4.05, F], [0, 3.85, F], 'metal', 0x92989b);
  cuad([0, 3.77, -0.05], [XL, 3.97, -0.05], [XL, 4.05, -0.05], [0, 3.85, -0.05], 'liso', 0xb06a4a);
  caja(0, 0.05, 3.7, 3.86, 0, F, 'liso', NAR2);
  // annex reliefs, lamp and notice
  caja(1.62, 1.72, 0.95, 3.95, -0.05, 0, 'liso', NAR2);
  pano('frente', 1.15, 1.62, 2.98, 3.02, -0.02, 'liso', NAR2);
  pano('frente', 1.15, 1.18, 2.0, 3.0, -0.02, 'liso', NAR2);
  caja(0.33, 0.52, 2.86, 3.0, -0.18, 0, 'liso', 0xd9d8d2);
  aviso('frente', 0.56, 0.84, 1.68, 1.98, -0.03, 'ARA', {fondo: 0xd98a4e, tinta: 0xffffff});
  aviso('frente', 0.58, 0.82, 1.32, 1.62, -0.03, 'AVISO', {fondo: 0xd98a4e, tinta: 0xffffff});
  caja(0.1, 0.14, 0, 2.1, -0.05, 0, 'metal', 0xbfc4c8);

  // ---------- grey-blue masonry plinth ----------
  const zocalo = (a, b) => {
    caja(a, b, 0, 0.95, -0.04, 0, 'concreto', ZOC);
    for (let r = 1; r < 5; r++) pano('frente', a, b, r * 0.19, r * 0.19 + 0.015, -0.05, 'liso', ZOC2);
    for (let r = 0; r < 5; r++) {
      for (let x = a + 0.2 + (r % 2) * 0.2; x < b - 0.05; x += 0.4) {
        pano('frente', x, x + 0.015, r * 0.19, r * 0.19 + 0.19, -0.05, 'liso', ZOC2);
      }
    }
  };
  zocalo(0, 2.1);
  zocalo(4.47, 10.55);

  // ---------- recessed entrance ----------
  pano('frente', 2.12, 4.45, 0, 2.98, 0.48, 'liso', 0x24211f);
  ventana('frente', 2.75, 3.9, 0.02, 2.5, 0.46, {vidrio: 0x1d2226, marco: 0x4a4d50, nx: 2, ny: 1});
  // left poster panel
  caja(2.12, 2.75, 0, 2.5, 0.12, 0.5, 'liso', 0xa9c65a);
  aviso('frente', 2.15, 2.72, 2.12, 2.42, 0.1, 'CREEMOS', {fondo: 0x4f9a3a, tinta: 0xffffff});
  pano('frente', 2.15, 2.72, 0.95, 2.1, 0.1, 'liso', 0xd9dfae);
  const camis = [0xf0c52c, 0xe8872a, 0xf0c52c];
  for (let i = 0; i < 3; i++) {
    const x = 2.18 + i * 0.18;
    pano('frente', x, x + 0.15, 1.2, 1.65, 0.085, 'liso', camis[i]);
    pano('frente', x + 0.03, x + 0.12, 1.66, 1.86, 0.085, 'liso', 0x7a4a33);
  }
  pano('frente', 2.15, 2.72, 0.95, 1.18, 0.08, 'liso', 0x3f8f3a);
  // right green panel
  caja(3.9, 4.45, 0, 2.5, 0.12, 0.5, 'liso', 0x55b030);
  aviso('frente', 3.94, 4.41, 1.85, 2.2, 0.1, 'ara', {fondo: 0x55b030, tinta: 0xffffff});
  aviso('frente', 3.92, 4.43, 1.1, 1.8, 0.1, 'SÍ', {fondo: 0x55b030, tinta: 0xffffff});
  pano('frente', 3.92, 4.43, 0.6, 0.9, 0.1, 'liso', 0xf2cf2f);
  // rolled shutter
  caja(2.12, 4.45, 2.5, 2.98, 0.04, 0.5, 'metal', 0x9b9d9c);
  for (let i = 0; i < 5; i++) pano('frente', 2.12, 4.45, 2.54 + i * 0.09, 2.56 + i * 0.09, 0.03, 'liso', 0x6f7273);
  caja(2.08, 2.14, 0, 2.98, -0.04, 0.04, 'metal', 0x7f8283);
  caja(4.43, 4.49, 0, 2.98, -0.06, 0.04, 'metal', 0x7f8283);
  // canopy
  caja(1.92, 4.52, 3.34, 3.46, -0.85, 0, 'metal', 0x4b3a35);
  caja(1.92, 4.52, 3.24, 3.34, -0.12, 0, 'metal', 0x6a4638);
  for (const x of [2.0, 3.2, 4.4]) {
    cuad([x, 3.46, -0.8], [x + 0.04, 3.46, -0.8], [x + 0.04, 3.8, 0], [x, 3.8, 0], 'metal', 0x4b3a35);
  }
  // green and yellow decal by the door
  cuad([4.52, 1.0, -0.06], [4.95, 1.05, -0.06], [4.82, 1.55, -0.06], [4.52, 1.4, -0.06], 'liso', 0xe9c62c);
  cuad([4.52, 1.4, -0.07], [4.7, 1.3, -0.07], [4.78, 1.8, -0.07], [4.6, 1.65, -0.07], 'liso', 0x5aa632);
  aviso('frente', 4.55, 4.78, 2.45, 2.6, -0.03, 'ENTRADA', {fondo: 0xe9e4da, tinta: 0x7a2a22});

  // ---------- large shop window ----------
  ventana('frente', 7.02, 9.8, 1.0, 2.98, 0, {vidrio: 0x2a3238, marco: 0x9a9fa2, grosor: 0.08, saliente: 0.09, nx: 3, ny: 1});
  caja(7.02, 9.8, 2.78, 2.98, -0.12, 0, 'metal', 0x9b9d9c);
  caja(6.98, 9.84, 0.94, 1.02, -0.13, 0, 'concreto', 0xa4a9ae);
  const carteles = [[0x2b7fae, 'OFERTA'], [0xd98b35, 'AHORRO'], [0xe5bf38, 'PRECIO'], [0x2f69b5, 'ARA'], [0xd0493a, 'HOY']];
  carteles.forEach(([c, t], i) => {
    const a = 7.36 + i * 0.47;
    pano('frente', a, a + 0.4, 1.5, 2.48, -0.075, 'liso', 0xe8e6dc);
    pano('frente', a + 0.03, a + 0.37, 1.54, 2.1, -0.085, 'liso', c);
    aviso('frente', a + 0.03, a + 0.37, 2.14, 2.44, -0.085, t, {fondo: c, tinta: 0xffffff});
    pano('frente', a + 0.09, a + 0.31, 1.64, 1.94, -0.095, 'liso', 0xf3e9c8);
  });

  // ---------- trapezoidal louvres ----------
  const persiana = (a, b, y0, ya, yb) => {
    const top = x => ya + (yb - ya) * (x - a) / (b - a);
    cuad([a, y0, -0.03], [b, y0, -0.03], [b, yb, -0.03], [a, ya, -0.03], 'liso', 0x8f908d);
    for (let y = y0 + 0.04; y < Math.max(ya, yb) - 0.09; y += 0.105) {
      let xa = a, xb = b;
      const yt = y + 0.065;
      if (yt > Math.min(ya, yb)) {
        const xc = a + (b - a) * (yt - ya) / (yb - ya);
        if (yb > ya) xa = xc; else xb = xc;
      }
      if (xb - xa > 0.06) caja(xa, xb, y, yt, -0.09, 0, 'metal', LAMA);
    }
    const g = 0.06, z = -0.11;
    caja(a, b, y0 - 0.03, y0 + 0.03, -0.11, 0, 'metal', 0xdedcd5);
    caja(a - 0.02, a + 0.04, y0, top(a), -0.11, 0, 'metal', 0xdedcd5);
    caja(b - 0.04, b + 0.02, y0, top(b), -0.11, 0, 'metal', 0xdedcd5);
    cuad([a, ya - g, z], [b, yb - g, z], [b, yb, z], [a, ya, z], 'metal', 0xdedcd5);
    cuad([a, ya, z], [b, yb, z], [b, yb, 0], [a, ya, 0], 'metal', 0xdedcd5);
  };
  persiana(2.49, 4.59, 4.6, 5.05, 5.78);
  persiana(6.32, 9.8, 4.64, 6.2, 5.05);

  // ---------- ara logo with parrot ----------
  caja(4.8, 5.78, 4.42, 5.36, -0.12, 0, 'liso', 0xf4f1ec);
  aviso('frente', 4.84, 5.68, 4.66, 5.32, -0.14, 'ara', {fondo: 0xf4f1ec, tinta: 0x9c1734});
  aviso('frente', 4.84, 5.74, 4.45, 4.64, -0.14, 'Alegría al mejor precio', {fondo: 0x9c1734, tinta: 0xffffff});
  const lz = -0.13;
  cuad([5.5, 5.2, lz], [5.78, 4.42, lz], [6.18, 4.42, lz], [6.0, 5.25, lz], 'liso', 0xf4f1ec);
  cuad([5.45, 5.15, lz], [6.05, 5.1, lz], [6.22, 5.95, lz], [5.5, 5.72, lz], 'liso', 0xf4f1ec);
  cuad([5.75, 5.1, -0.15], [5.92, 5.2, -0.15], [6.18, 5.9, -0.15], [5.92, 5.72, -0.15], 'liso', 0xf08a24);
  cuad([5.9, 5.12, -0.16], [6.03, 5.12, -0.16], [6.17, 5.55, -0.16], [6.17, 5.88, -0.16], 'liso', 0x6fae35);
  cuad([5.74, 5.1, -0.16], [5.84, 5.15, -0.16], [5.95, 5.68, -0.16], [5.82, 5.5, -0.16], 'liso', 0xf3c62e);
  cuad([5.7, 5.05, -0.16], [5.95, 5.1, -0.16], [6.0, 4.75, -0.16], [5.82, 4.75, -0.16], 'liso', 0xc92a35);
  cuad([5.84, 4.78, -0.17], [5.98, 4.78, -0.17], [6.12, 4.47, -0.17], [5.96, 4.47, -0.17], 'liso', 0x7a2a6a);
  cuad([5.52, 5.35, -0.15], [5.62, 5.28, -0.15], [5.64, 5.42, -0.15], [5.56, 5.45, -0.15], 'liso', 0xe59a2a);
  pano('frente', 5.62, 5.66, 5.5, 5.55, -0.15, 'liso', 0x222222);

  // small facade fixtures and paint joints
  for (const x of [4.2, 7.95]) {
    caja(x, x + 0.16, 6.2, 6.29, -0.22, 0, 'metal', 0x3a3a3c);
  }
  caja(5.86, 5.95, 3.62, 3.72, -0.15, 0, 'metal', 0x4a4a4a);
  pano('frente', 2.12, 10.17, 3.92, 3.945, -0.02, 'liso', NAR2);
  pano('frente', 6.12, 6.145, 0.95, 4.4, -0.02, 'liso', NAR2);

  // ---------- left side: grey cladding and clerestory above annex ----------
  pano('izq', 0.02, F, 4.0, 5.9, XL - 0.015, 'liso', GRIS2);
  caja(XL - 0.09, XL, 5.88, EAVE, -0.5, 28.7, 'liso', GRIS);
  for (let i = 0; i < 7; i++) {
    const z = 0.7 + i * 4;
    ventana('izq', z, z + 3.2, 4.4, 5.75, XL - 0.02, {vidrio: 0x7d8a92, marco: 0x565d63, nx: 4, ny: 1});
  }

  // ---------- right side: grey painted party wall ----------
  pano('der', 0, F, 0, EAVE, 10.565, 'liso', 0x9299a1);
  for (let i = 0; i <= 7; i++) {
    const z = 0.02 + i * 4.04;
    caja(10.5, 10.595, 0, EAVE - 0.02, z, z + 0.3, 'concreto', 0x858c94);
  }

  // ---------- rear wall ----------
  pano('fondo', XL, 10.55, 0, EAVE, F + 0.012, 'liso', 0xb9b3a8);
  pano('fondo', 0, XL, 0, 3.8, F + 0.012, 'liso', 0xb9b3a8);
  pano('fondo', 7.4, 9.4, 0, 2.6, F + 0.025, 'metal', 0x7b8083);
  for (let i = 1; i < 10; i++) pano('fondo', 7.4, 9.4, i * 0.26, i * 0.26 + 0.02, F + 0.035, 'liso', 0x5d6265);
  pano('fondo', 2.5, 3.4, 0, 2.1, F + 0.025, 'metal', 0x646a6e);
  for (let i = 0; i < 3; i++) {
    const x = 2.6 + i * 2.6;
    ventana('fondo', x, x + 1.8, 4.3, 5.1, F + 0.012, {vidrio: 0x6d7a82, marco: 0x5a6065, saliente: 0.03, nx: 3, ny: 1});
  }
}
