export const medidas = { ancho: 13, fondo: 25.5, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13, B = 25.4;            // width, back wall plane
  const TEAL = 0x2f7f93, LIMA = 0xd3de5c, CLARO = 0xd3d6d3;
  const GRIS = 0x9b9d9c, MURO = 0xb9bab6, OSC = 0x3b3f43, AZUL = 0x1f4a8c, ROJO = 0xb23a30;
  const ZR = 7;                      // depth of the open workshop bay
  const YE = 5.3, YR = 6.5, ZM = 13; // eaves, ridge height, ridge depth

  // ---------- Massing ----------
  caja(0, W, 0, 5.2, ZR, B, 'concreto', 0xa3a19a);
  caja(0, 0.3, 0, 5.2, 0, ZR, 'concreto', MURO);
  caja(12.5, W, 0, 5.2, 0.3, ZR, 'concreto', MURO);
  caja(0.3, 12.5, 4.6, 5.2, 0.3, ZR, 'liso', 0x565a5c);
  caja(0.3, 12.5, 0, 0.05, 0, ZR, 'concreto', 0x85847f);

  // ---------- Left inner office block ----------
  caja(0.3, 4.1, 0.05, 4.6, 3, ZR, 'liso', 0xa9acab);
  pano('frente', 0.3, 4.1, 0.05, 1.0, 2.98, 'liso', AZUL);
  pano('der', 3, ZR, 0.05, 1.0, 4.12, 'liso', AZUL);
  ventana('frente', 0.7, 2.4, 1.15, 2.5, 2.98, {vidrio: 0x34424a, marco: 0x4a4e50, nx: 2});
  ventana('frente', 2.85, 3.8, 0.06, 2.4, 2.97, {vidrio: 0x2c363c, marco: 0x3a3d40, ny: 2});
  ventana('der', 3.8, 6.2, 1.15, 2.5, 4.12, {vidrio: 0x34424a, marco: 0x4a4e50, nx: 3});

  // ---------- Back of the workshop bay ----------
  pano('frente', 4.1, 12.5, 0.05, 4.6, ZR - 0.02, 'liso', 0x85898a);
  pano('frente', 4.1, 12.5, 0.05, 0.75, ZR - 0.04, 'liso', AZUL);
  rejilla(4.3, 12.3, 0.8, 3.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZR - 0.04, {vidrio: 0x2b383f, marco: 0x5a5e60, nx: 2, ny: 2});
  }, {margenX: 0.08, margenY: 0.02});
  rejilla(4.3, 12.3, 3.2, 4.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZR - 0.04, {vidrio: 0x3d4c54, marco: 0x5a5e60, nx: 3});
  }, {margenX: 0.08, margenY: 0.02});
  pano('izq', 0.3, ZR, 0.05, 1.0, 12.48, 'liso', AZUL);

  // roof beams and skylights seen under the ceiling
  for (const z of [1.6, 2.8, 4.6, 6.2]) {
    caja(z > 3 ? 4.1 : 0.3, 12.5, 4.35, 4.6, z, z + 0.12, 'metal', 0x4a4f53);
  }
  for (const x of [5.2, 7.4, 9.6, 11.4]) {
    caja(x, x + 0.6, 4.56, 4.6, 3.1, 4.5, 'liso', 0xf2f5f2);
    caja(x, x + 0.6, 4.56, 4.6, 4.9, 6.1, 'liso', 0xf2f5f2);
  }

  // ---------- Fascia sign ----------
  const Y0 = 3.7, Y1 = 5.9, ZF = -0.5, S = ZF - 0.02;
  caja(0, 12.5, Y0, Y1, ZF, 0.3, 'liso', 0xbfc3c1);
  pano('izq', ZF, 0.3, Y0, Y1, -0 + 0.0, 'liso', TEAL);
  cuad([0, Y0, S], [7.35, Y0, S], [8.0, Y1, S], [0, Y1, S], 'liso', TEAL);
  cuad([7.35, Y0, S], [7.75, Y0, S], [8.4, Y1, S], [8.0, Y1, S], 'liso', LIMA);
  cuad([7.75, Y0, S], [12.5, Y0, S], [12.5, Y1, S], [8.4, Y1, S], 'liso', CLARO);
  aviso('frente', 1.05, 6.2, 4.3, 5.35, S - 0.015, 'COLSERAUTO', {fondo: TEAL, tinta: 0xeef2f0});
  aviso('frente', 8.4, 12.0, 4.8, 5.3, S - 0.015, 'Avalúo / Peritaje', {fondo: CLARO, tinta: 0x3a8ea6});
  aviso('frente', 8.6, 11.8, 4.45, 4.78, S - 0.015, 'www.colserauto.com', {fondo: CLARO, tinta: 0x3a8ea6});
  // metal trim along the sign edges
  caja(0, 12.5, Y1, Y1 + 0.05, ZF - 0.03, 0.3, 'metal', 0x9da3a4);
  caja(0, 12.5, Y0 - 0.06, Y0, ZF - 0.03, 0.3, 'metal', 0x54595c);

  // ---------- Hanging banners ----------
  const banner = (a, b, t) => {
    caja(a, b, 2.95, 3.5, 0.0, 0.05, 'liso', 0x1d3f73);
    caja(a + 0.1, a + 0.13, 3.5, 3.66, 0.01, 0.04, 'metal', 0x777b7d);
    caja(b - 0.13, b - 0.1, 3.5, 3.66, 0.01, 0.04, 'metal', 0x777b7d);
    aviso('frente', a + 0.05, b - 0.05, 3.13, 3.47, -0.015, t, {fondo: 0x1d3f73, tinta: 0xf2f4f6});
    aviso('frente', a + 0.3, b - 0.3, 2.98, 3.12, -0.015, 'COLSERAUTO', {fondo: 0x1d3f73, tinta: 0xd5dde6});
  };
  banner(1.65, 3.1, 'SALIDA');
  banner(10.1, 11.55, 'ENTRADA');

  // ---------- Left pier and right pier ----------
  caja(0, 0.3, 0, Y0 - 0.06, -0.12, 0, 'concreto', 0xa7aaa8);
  caja(12.5, W, 0, 6.1, -0.1, 0.3, 'liso', 0xcfd0cc);
  caja(12.48, W, 6.1, 6.16, -0.14, 0.34, 'concreto', 0xa5a49e);
  pano('frente', 12.5, 12.7, 0, 3.6, -0.115, 'liso', GRIS);
  pano('frente', 12.7, W, 1.3, 1.7, -0.12, 'liso', 0x2c4680);
  pano('frente', 12.7, W, 0, 1.3, -0.12, 'liso', ROJO);
  aviso('frente', 12.52, 12.69, 2.7, 2.9, -0.13, '5a', {fondo: 0xe3cf3a, tinta: 0x222222});
  // low red and grey kerb wall
  caja(12.7, W, 0, 0.9, -1.2, -0.1, 'concreto', ROJO);
  pano('frente', 12.7, W, 0, 0.9, -1.215, 'concreto', 0x9a9892);
  // conduits on the pier
  caja(12.78, 12.81, 1.7, 5.9, -0.14, -0.1, 'metal', 0x6d7072);
  caja(12.87, 12.89, 2.6, 5.9, -0.14, -0.1, 'metal', 0x55585a);

  // ---------- Open metal gates, perpendicular to the facade ----------
  const porton = (x, c) => {
    caja(x, x + 0.07, 0.03, 3.6, -1.4, 0.3, 'metal', c);
    for (const cara of ['izq', 'der']) {
      const p = cara === 'izq' ? x - 0.015 : x + 0.085;
      for (let i = 0; i < 2; i++) {
        const z0 = -1.32 + i * 0.82;
        pano(cara, z0, z0 + 0.72, 0.2, 1.15, p, 'metal', 0x50565b);
        pano(cara, z0, z0 + 0.72, 1.3, 2.3, p, 'metal', 0x50565b);
        pano(cara, z0, z0 + 0.72, 2.45, 3.45, p, 'metal', 0x50565b);
      }
    }
    caja(x - 0.02, x + 0.09, 0, 3.62, -1.44, -1.38, 'metal', 0x2e3236);
  };
  porton(0.33, OSC);
  porton(12.38, 0x5b6166);
  // hinges fixing the gates to the piers
  for (const y of [0.5, 1.8, 3.1]) {
    caja(0.28, 0.36, y, y + 0.12, 0.05, 0.15, 'metal', 0x2e3236);
    caja(12.42, 12.52, y, y + 0.12, 0.05, 0.15, 'metal', 0x2e3236);
  }

  // ---------- Low gabled industrial roof ----------
  const Z0 = 0.3;
  for (const x of [0, W]) {
    cuad([x, 5.2, Z0], [x, 5.2, ZM], [x, YR, ZM], [x, YE, Z0], 'concreto', 0xa3a19a);
    cuad([x, 5.2, ZM], [x, 5.2, B], [x, YE, B], [x, YR, ZM], 'concreto', 0xa3a19a);
  }
  pano('fondo', 0, W, 5.2, YE, B, 'concreto', 0xa3a19a);
  pano('frente', 0, W, 5.2, YE, Z0, 'concreto', 0xa3a19a);
  const n = 39, dx = W / n;
  for (let i = 0; i < n; i++) {
    const luz = i % 10 === 5;
    const c = luz ? 0xd9e2e0 : (i % 2 ? 0x8d9294 : 0xa2a7a8);
    const m = luz ? 'liso' : 'metal';
    inclinado(i * dx, (i + 1) * dx, YE, Z0, YR, ZM, m, c);
    inclinado(i * dx, (i + 1) * dx, YR, ZM, YE, B, m, c);
  }
  caja(0, W, YR - 0.08, YR + 0.05, ZM - 0.2, ZM + 0.2, 'metal', 0x7d8284);
  // rear gutter
  caja(0, W, 5.12, 5.3, B, B + 0.09, 'metal', 0x70757a);

  // ---------- Party walls: structural frame marks ----------
  for (let z = ZR; z < B - 0.5; z += 4.5) {
    pano('izq', z, z + 0.35, 0, 5.2, 0, 'concreto', 0x8e8c86);
    pano('der', z, z + 0.35, 0, 5.2, W, 'concreto', 0x8e8c86);
  }

  // ---------- Back facade ----------
  rejilla(0.6, 12.4, 3.2, 4.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: 0x46565e, marco: 0x5a5e60, saliente: 0.05, nx: 3});
  }, {margenX: 0.4, margenY: 0.1});
  caja(5.9, 7.0, 0, 2.2, B, B + 0.05, 'metal', 0x4b5055);
}
