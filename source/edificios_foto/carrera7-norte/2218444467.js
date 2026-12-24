export const medidas = { ancho: 11.9, fondo: 18.2, alto: 5.1 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x8999ae, BLANCO = 0xd9dbdc, VERDE = 0x17392b, VIDRIO = 0x1c2a28;
  const PARED = 0xb9b6ae, ZINC = 0x8d8f8e, TEJA = 0x8f5a43;
  const TEJAS = [0xa9694c, 0xb87b5c, 0x96583f, 0xc08d6e, 0x8a5748, 0xb06f4f, 0xa37a63];
  const W = 11.3;           // side street wall plane
  const YE = 3.45, YR = 4.95; // eave and ridge heights
  const XE = 11.75, ZE = -0.45, RUN = 3.45, XR = 8.3, ZR = 3.0;
  const S = (YR - YE) / RUN;

  // ---------- volumes ----------
  caja(0.8, W, 0, YE, 0, 5.7, 'concreto', AZUL);
  caja(5.6, W, 0, YE, 5.7, 17.2, 'concreto', AZUL);
  caja(0.8, 5.6, 0, 3.1, 5.7, 14.0, 'concreto', PARED);
  caja(0.8, 3.1, 0, 3.1, 14.0, 16.8, 'concreto', PARED);
  // oblique left party wall
  cuad([0.8, 0, 0], [0, 0, 16.85], [0, 3.1, 16.85], [0.8, 3.1, 0], 'concreto', PARED);
  cuad([0, 0, 16.85], [0.8, 0, 16.8], [0.8, 3.1, 16.8], [0, 3.1, 16.85], 'concreto', PARED);
  cuad([0.78, 3.1, 0], [0.8, 3.1, 0], [0.8, 3.1, 16.8], [0, 3.1, 16.85], 'metal', ZINC);
  // oblique back wall
  cuad([5.6, 0, 18.1], [W, 0, 17.2], [W, YE, 17.2], [5.6, YE, 18.1], 'concreto', PARED);
  cuad([5.6, 0, 17.2], [5.6, 0, 18.1], [5.6, YE, 18.1], [5.6, YE, 17.2], 'concreto', PARED);
  // low rear roofs
  techo(0.8, 5.6, 5.7, 14.0, 3.12, 'metal', ZINC);
  techo(0.8, 3.1, 14.0, 16.8, 3.12, 'metal', ZINC);
  // patio openings
  ventana('fondo', 3.6, 5.0, 1.0, 2.4, 14.0, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  ventana('fondo', 1.1, 2.3, 1.0, 2.3, 16.8, {vidrio: VIDRIO, marco: BLANCO, nx: 2});

  // ---------- roof planes ----------
  cuad([0.8, YE, ZE], [XE, YE, ZE], [XR, YR, ZR], [0.66, YR, ZR], 'liso', TEJA);
  cuad([XE, YE, ZE], [XE, YE, 17.1], [XR, YR, 17.6], [XR, YR, ZR], 'liso', TEJA);
  cuad([0.66, YR, ZR], [XR, YR, ZR], [5.6, YE, 5.7], [0.53, YE, 5.7], 'liso', 0x9c6249);
  cuad([XR, YR, ZR], [XR, YR, 17.6], [5.6, YE, 18.1], [5.6, YE, 5.7], 'liso', 0x9c6249);
  // gables: back end and left end
  cuad([W, 3.3, 17.2], [W, YE + 0.45 * S, 17.2], [XR, YR, 17.6], [XR, 3.3, 17.6], 'concreto', PARED);
  cuad([5.6, 3.3, 18.1], [5.6, YE, 18.1], [XR, YR, 17.6], [XR, 3.3, 17.6], 'concreto', PARED);
  cuad([0.8, 3.1, 0], [0.8, YE + 0.45 * S, 0], [0.66, YR, ZR], [0.66, 3.1, ZR], 'concreto', PARED);
  cuad([0.66, 3.1, ZR], [0.66, YR, ZR], [0.53, YE, 5.7], [0.53, 3.1, 5.7], 'concreto', PARED);

  // clay tile ribs on the two street slopes
  const paso = 0.26, hw = 0.115, alto = 0.075;
  function costilla(u, run, lado, i) {
    const n = Math.max(1, Math.ceil(run / 0.7));
    for (let j = 0; j < n; j++) {
      const r0 = run * j / n, r1 = run * (j + 1) / n;
      const y0 = YE + r0 * S + 0.025, y1 = YE + r1 * S + 0.008;
      const c = TEJAS[(i * 5 + j * 3 + ((i * i + j * i) % 4)) % TEJAS.length];
      const P = (a, r, y) => lado ? [XE - r, y, a] : [a, y, ZE + r];
      cuad(P(u - hw, r0, y0), P(u, r0, y0 + alto), P(u, r1, y1 + alto), P(u - hw, r1, y1), 'liso', c);
      cuad(P(u, r0, y0 + alto), P(u + hw, r0, y0), P(u + hw, r1, y1), P(u, r1, y1 + alto), 'liso', c);
    }
  }
  for (let i = 0; i < 42; i++) {
    const x = 0.93 + i * paso;
    if (x > XE - 0.2) break;
    costilla(x, Math.min(RUN, XE - x), false, i);
  }
  for (let i = 0; i < 67; i++) {
    const z = ZE + 0.25 + i * paso;
    if (z > 16.98) break;
    costilla(z, Math.min(RUN, z - ZE), true, i + 3);
  }
  // ridge and hip caps
  caja(0.68, XR + 0.1, YR - 0.05, YR + 0.1, ZR - 0.11, ZR + 0.11, 'liso', 0xb27a5e);
  caja(XR - 0.11, XR + 0.11, YR - 0.05, YR + 0.1, ZR, 17.55, 'liso', 0xb27a5e);
  cuad([XE - 0.16, YE + 0.02, ZE], [XE, YE + 0.13, ZE], [XR, YR + 0.1, ZR], [XR - 0.16, YR, ZR], 'liso', 0xb27a5e);
  cuad([XE, YE + 0.13, ZE], [XE, YE + 0.02, ZE + 0.16], [XR, YR, ZR + 0.16], [XR, YR + 0.1, ZR], 'liso', 0xa56d52);

  // ---------- facade helper: d = distance out from the wall ----------
  function b(cara, a0, a1, y0, y1, d0, d1, mat, col) {
    if (cara === 'frente') caja(a0, a1, y0, y1, -d1, -d0, mat, col);
    else caja(W + d0, W + d1, y0, y1, a0, a1, mat, col);
  }

  // white eaves and cornice
  caja(0.8, XE, 3.29, YE, ZE, 0, 'liso', BLANCO);
  caja(W, XE, 3.29, YE, 0, 17.1, 'liso', BLANCO);
  b('frente', 0.8, W + 0.14, 3.15, 3.29, 0, 0.14, 'liso', 0xc9ccd0);
  b('der', 0, 17.1, 3.15, 3.29, 0, 0.14, 'liso', 0xc9ccd0);
  b('frente', 0.8, W + 0.07, 3.03, 3.15, 0, 0.07, 'liso', BLANCO);
  b('der', 0, 17.1, 3.03, 3.15, 0, 0.07, 'liso', BLANCO);
  // corner pilaster and end strips
  b('frente', W - 0.24, W + 0.05, 0, 3.05, 0, 0.05, 'liso', BLANCO);
  b('der', 0, 0.24, 0, 3.05, 0, 0.05, 'liso', BLANCO);
  b('der', 16.95, 17.15, 0, 3.05, 0, 0.05, 'liso', BLANCO);
  b('frente', 0.8, 1.0, 0, 3.05, 0, 0.05, 'liso', BLANCO);

  // ---------- openings with white surround and green grille ----------
  function abertura(cara, a0, a1, y0, y1, puerta) {
    const m = puerta ? 0.13 : 0.17, p = cara === 'frente' ? 0 : W;
    const i0 = a0 + m, i1 = a1 - m, j0 = puerta ? y0 : y0 + m, j1 = y1 - m;
    b(cara, a0, i0, y0, y1, 0, 0.06, 'liso', BLANCO);
    b(cara, i1, a1, y0, y1, 0, 0.06, 'liso', BLANCO);
    b(cara, i0, i1, j1, y1, 0, 0.06, 'liso', BLANCO);
    if (!puerta) b(cara, i0, i1, y0, j0, 0, 0.09, 'liso', BLANCO);
    ventana(cara, i0, i1, j0, j1, p, {vidrio: VIDRIO, marco: VERDE, grosor: 0.06, saliente: 0.03, nx: 2, ny: puerta ? 3 : 2});
    // grille
    const n = Math.max(5, Math.round((i1 - i0) / 0.14));
    for (let k = 0; k <= n; k++) {
      const c = i0 + 0.02 + (i1 - i0 - 0.04) * k / n;
      b(cara, c - 0.011, c + 0.011, j0, j1 + 0.05, 0.085, 0.11, 'metal', VERDE);
    }
    const f = puerta ? 5 : 4;
    for (let k = 0; k <= f; k++) {
      const y = j0 + 0.03 + (j1 - j0) * k / f;
      b(cara, i0 - 0.04, i1 + 0.04, y - 0.014, y + 0.014, 0.04, 0.115, 'metal', VERDE);
    }
    if (puerta) {
      b(cara, i0, i1, j0, j0 + 0.45, 0.01, 0.08, 'metal', VERDE);
    } else {
      // wrought iron crest
      const c = (a0 + a1) / 2;
      b(cara, c - 0.2, c + 0.2, y1 - 0.09, y1 - 0.06, 0.04, 0.1, 'metal', VERDE);
      b(cara, c - 0.12, c - 0.09, y1 - 0.12, y1 + 0.03, 0.04, 0.1, 'metal', VERDE);
      b(cara, c + 0.09, c + 0.12, y1 - 0.12, y1 + 0.03, 0.04, 0.1, 'metal', VERDE);
      b(cara, c - 0.015, c + 0.015, y1 - 0.12, y1 + 0.1, 0.04, 0.1, 'metal', VERDE);
    }
  }

  // main facade: window, wide door, window, corner door
  abertura('frente', 1.95, 3.45, 0.9, 2.75, false);
  abertura('frente', 4.2, 5.85, 0.06, 2.75, true);
  abertura('frente', 6.6, 7.95, 0.9, 2.75, false);
  abertura('frente', 9.15, 10.5, 0.06, 2.75, true);

  // side street facade
  abertura('der', 2.72, 4.2, 0.92, 2.75, false);
  abertura('der', 6.5, 8.0, 0.98, 2.78, false);
  abertura('der', 8.35, 9.85, 1.0, 2.8, false);
  abertura('der', 10.2, 11.25, 1.55, 2.85, false);
  abertura('der', 11.85, 13.25, 0.98, 2.65, false);
  abertura('der', 13.85, 15.25, 0.06, 2.55, true);
  abertura('der', 15.5, 16.7, 0.95, 2.65, false);

  // ---------- skirting moulding ----------
  function zocalo(cara, a0, a1, y) {
    b(cara, a0, a1, y, y + 0.1, 0, 0.06, 'liso', BLANCO);
    b(cara, a0, a1, 0, y, 0, 0.025, 'concreto', 0x8391a6);
  }
  zocalo('frente', 1.0, 4.2, 0.55);
  zocalo('frente', 5.85, 9.15, 0.55);
  zocalo('frente', 10.5, W - 0.24, 0.55);
  zocalo('der', 0.24, 11.5, 0.55);
  b('der', 11.42, 11.52, 0.2, 0.65, 0, 0.06, 'liso', BLANCO);
  zocalo('der', 11.5, 13.85, 0.2);
  zocalo('der', 15.25, 16.95, 0.2);

  // doorsteps
  b('frente', 4.2, 5.85, 0, 0.07, 0, 0.2, 'concreto', 0x9a9690);
  b('frente', 9.15, 10.5, 0, 0.07, 0, 0.2, 'concreto', 0x9a9690);
  b('der', 13.8, 15.3, 0, 0.07, 0, 0.3, 'concreto', 0x7d3b35);

  // green utility boxes
  b('der', 11.75, 12.2, 0.12, 0.62, 0, 0.05, 'metal', 0x1f4a34);
  b('der', 13.0, 13.3, 0.45, 0.68, 0, 0.05, 'metal', 0x1f4a34);

  // ---------- cafe: awning, banners, round sign ----------
  const T = 0x6b2a30;
  cuad([W, 3.0, 13.55], [W, 3.0, 15.5], [11.86, 2.68, 15.5], [11.86, 2.68, 13.55], 'liso', T);
  cuad([W, 3.0, 13.55], [11.86, 2.68, 13.55], [11.86, 2.48, 13.55], [W, 2.48, 13.55], 'liso', T);
  cuad([W, 3.0, 15.5], [11.86, 2.68, 15.5], [11.86, 2.48, 15.5], [W, 2.48, 15.5], 'liso', T);
  caja(11.83, 11.86, 2.48, 2.68, 13.55, 15.5, 'liso', T);
  aviso('der', 13.75, 15.3, 2.5, 2.66, 11.87, 'Café & Comidas', {fondo: T, tinta: 0xf0e2d8});

  b('der', 13.3, 13.88, 0.12, 2.35, 0, 0.14, 'liso', 0xe6c9b4);
  b('der', 13.36, 13.82, 1.75, 2.2, 0.14, 0.15, 'liso', 0xc8587a);
  b('der', 13.36, 13.82, 1.05, 1.6, 0.14, 0.15, 'liso', 0xd99a4e);
  b('der', 13.36, 13.82, 0.3, 0.9, 0.14, 0.15, 'liso', 0xb75568);
  b('der', 14.78, 15.2, 0.35, 2.35, 0, 0.15, 'liso', 0xa8466a);
  b('der', 14.83, 15.15, 1.5, 2.1, 0.15, 0.16, 'liso', 0xe3b9b0);
  b('der', 14.83, 15.15, 0.6, 1.3, 0.15, 0.16, 'liso', 0xd8a08c);

  const ROSA = 0xb8406e, cz = 12.35, cy = 2.96;
  b('der', cz - 0.42, cz + 0.42, cy - 0.12, cy + 0.12, 0, 0.2, 'liso', ROSA);
  b('der', cz - 0.35, cz + 0.35, cy - 0.21, cy + 0.21, 0, 0.198, 'liso', ROSA);
  b('der', cz - 0.22, cz + 0.22, cy - 0.29, cy + 0.29, 0, 0.196, 'liso', ROSA);
  aviso('der', cz - 0.36, cz + 0.36, cy - 0.1, cy + 0.1, W + 0.21, 'Cafetería', {fondo: ROSA, tinta: 0xf6dfe6});

  // street plate beside the corner
  b('der', 0.36, 1.05, 2.72, 2.98, 0, 0.03, 'metal', 0x26323b);
  aviso('der', 0.38, 1.03, 2.74, 2.96, W + 0.035, 'CALLE', {fondo: 0x26323b, tinta: 0xe8e8e8});

  // ---------- empty sign frames above the front eave ----------
  function bastidor(x0, x1) {
    const z0 = -0.44, z1 = -0.4, c = 0x223a30, y0 = 3.4, y1 = 4.45, g = 0.04;
    const xm = (x0 + x1) / 2;
    [x0, xm - g / 2, x1 - g].forEach(x => caja(x, x + g, y0, y1, z0, z1, 'metal', c));
    [3.62, y1 - g].forEach(y => caja(x0, x1, y, y + g, z0, z1, 'metal', c));
    [x0, x1 - g].forEach(x => caja(x, x + g, 4.0, 4.04, z0, 0.95, 'metal', c));
  }
  bastidor(4.75, 6.7);
  bastidor(9.4, 10.9);

  // locksmith's yellow key hanging from the eave
  const AM = 0xd9b021;
  caja(1.42, 1.72, 2.98, 3.3, -0.4, -0.35, 'liso', AM);
  caja(1.53, 1.61, 2.45, 2.98, -0.4, -0.35, 'liso', AM);
  caja(1.61, 1.71, 2.48, 2.55, -0.4, -0.35, 'liso', AM);
  caja(1.61, 1.69, 2.62, 2.69, -0.4, -0.35, 'liso', AM);
}
