export const medidas = { ancho: 14.4, fondo: 11.5, alto: 5.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2f6fb5, AZUL_OSC = 0x1f4f94, REJA = 0x2467ad, NAR = 0xe59a2c,
        LAD = 0x9a5a42, GRIS = 0x9a9c9b, MARINO = 0x222c78, BLANCO = 0xe4e6e4,
        TOLDO = 0xc3c8c8, POSTE = 0x3b5f8c, VID = 0x35495a;

  // ---------- Yard slab ----------
  caja(2.1, 14.2, 0, 0.05, 0.1, 9.6, 'concreto', 0x8d8b86);

  // ---------- Left shed: tall blue volume with low gable roof ----------
  const X0 = 0.2, X1 = 3.6, ZA = 1.5, ZB = 11.5, ZC = 6.3, YE = 4.2, YR = 5.5;
  caja(X0, X1, 0, YE, ZA, ZB, 'liso', AZUL);
  for (const x of [X0, X1]) {
    cuad([x, YE, ZA], [x, YR, ZC], [x, YE, ZB], [x, YE, ZC], 'liso', AZUL);
  }
  inclinado(X0, X1, YE + 0.03, ZA, YR + 0.03, ZC, 'metal', GRIS);
  inclinado(X0, X1, YR + 0.03, ZC, YE + 0.03, ZB, 'metal', GRIS);
  // pale flashing along the gable edge
  for (const x of [X0, X1 + 0.02]) {
    cuad([x, YE - 0.1, ZA], [x, YR - 0.1, ZC], [x, YR + 0.05, ZC], [x, YE + 0.05, ZA], 'metal', 0xb9bdbd);
    cuad([x, YR - 0.1, ZC], [x, YE - 0.1, ZB], [x, YE + 0.05, ZB], [x, YR + 0.05, ZC], 'metal', 0xb9bdbd);
  }

  // Low front bay of the shed, on the main street
  caja(X0, 2.1, 0, 3.1, 0, ZA + 0.02, 'liso', AZUL);
  caja(X0, 2.1, 3.1, 3.25, 0, ZA + 0.02, 'liso', AZUL_OSC);
  caja(X0, 0.5, 0, 3.1, -0.06, 0.02, 'ladrillo', 0x77483a);
  caja(1.85, 2.1, 0, 3.1, -0.06, 0.02, 'ladrillo', 0x77483a);
  ventana('frente', 0.6, 1.75, 1.0, 2.5, 0, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  pano('frente', 0.5, 1.85, 0, 0.8, -0.02, 'liso', NAR);
  ventana('frente', 2.3, 3.4, 2.4, 3.6, ZA, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});

  // Small signs above the front bay
  caja(1.1, 1.18, 3.2, 5.0, 0.7, 0.78, 'metal', 0x4b4d4e);
  caja(0.75, 1.55, 3.6, 4.25, 0.62, 0.72, 'liso', 0xb8293a);
  caja(0.8, 1.5, 4.45, 4.95, 0.62, 0.72, 'liso', 0x33251f);
  caja(0.93, 1.37, 4.3, 5.1, 0.6, 0.74, 'liso', 0x33251f);
  pano('frente', 0.95, 1.35, 4.55, 4.82, 0.59, 'liso', 0xd9792b);

  // Yard-facing wall of the shed: windows, door, graphic panels
  ventana('der', 2.0, 3.4, 1.0, 2.3, X1, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  pano('der', 3.8, 4.8, 0.05, 2.3, X1 + 0.03, 'metal', AZUL_OSC);
  pano('der', 5.1, 6.5, 0.8, 2.4, X1 + 0.03, 'liso', BLANCO);
  pano('der', 5.3, 6.3, 1.1, 1.8, X1 + 0.05, 'liso', 0xc4475d);
  ventana('der', 6.9, 8.6, 1.0, 2.3, X1, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});

  // ---------- Low back wing ----------
  const XF = 13.9;
  caja(X1 - 0.02, XF, 0, 3.2, 9.5, ZB, 'liso', AZUL);
  inclinado(X1, XF, 3.5, 9.5, 3.25, ZB, 'metal', GRIS);
  caja(X1, XF, 3.2, 3.5, 9.42, 9.54, 'liso', AZUL_OSC);
  cuad([XF, 3.2, 9.5], [XF, 3.5, 9.5], [XF, 3.25, ZB], [XF, 3.2, ZB], 'liso', AZUL);
  caja(X1, XF, 0, 0.6, 9.45, 9.52, 'liso', NAR);
  rejilla(4.0, 13.7, 0.95, 2.45, 5, 1, (a0, a1, y0, y1, i) => {
    if (i === 1) {
      pano('frente', a0, a1, 0.05, 2.45, 9.43, 'metal', AZUL_OSC);
    } else if (i === 3) {
      pano('frente', a0, a1, y0, y1, 9.46, 'liso', BLANCO);
      pano('frente', a0 + 0.2, a1 - 0.2, y0 + 0.75, y1 - 0.2, 9.44, 'liso', 0x3a86c8);
      pano('frente', a0 + 0.3, a1 - 0.5, y0 + 0.25, y0 + 0.5, 9.44, 'liso', 0xcf3f56);
    } else {
      ventana('frente', a0, a1, y0, y1, 9.5, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
    }
  }, {margenX: 0.2, margenY: 0});
  ventana('der', 10.0, 11.0, 1.2, 2.3, XF, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});

  // Plain rear side, small high windows
  rejilla(4.2, 13.4, 1.9, 2.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB - 0.07, {vidrio: VID, marco: 0x8f9496});
  }, {margenX: 0.6, margenY: 0});

  // ---------- Blue corrugated canopy ahead of the back wing ----------
  caja(X1, 14.0, 3.02, 3.12, 7.6, 9.5, 'metal', 0x3f86c4);
  caja(X1, 14.0, 2.92, 3.16, 7.54, 7.62, 'metal', AZUL_OSC);
  for (let x = 4.0; x < 14; x += 0.5) {
    caja(x, x + 0.08, 3.12, 3.16, 7.62, 9.45, 'metal', 0x5a9bd0);
  }

  // ---------- Pale undulating shade roof over the washing yard ----------
  const cz0 = 1.7, cz1 = 7.6, n = 12, cx0 = 4.2, cx1 = 13.4, dx = (cx1 - cx0) / n;
  const yo = (i) => 2.95 + (i % 4 === 2 ? 0.3 : i % 2 === 1 ? 0.2 : 0);
  for (let i = 0; i < n; i++) {
    const a = cx0 + i * dx, b = a + dx, ya = yo(i), yb = yo(i + 1);
    cuad([a, ya, cz0], [b, yb, cz0], [b, yb, cz1], [a, ya, cz1], 'liso', i % 2 ? TOLDO : 0xb4babb);
  }
  for (const z of [cz0, 4.6, 7.5]) {
    caja(cx0, cx1, 2.87, 2.96, z, z + 0.08, 'metal', POSTE);
    for (let i = 0; i <= n; i += 4) {
      const x = Math.min(cx0 + i * dx, cx1 - 0.09);
      caja(x, x + 0.09, 0, 2.95, z, z + 0.09, 'metal', POSTE);
    }
  }

  // ---------- Perimeter: brick plinth, orange trim, blue steel fence ----------
  const HB = 0.8, HC = 0.95, HR = 2.55, GX = 4.7, XD = 14.4;
  // main street side
  caja(GX, XD - 0.04, 0, HB, 0.04, 0.2, 'ladrillo', LAD);
  caja(GX, XD, HB, HC, 0, 0.24, 'liso', NAR);
  for (let i = 0; i <= 4; i++) {
    const x = GX + i * (XD - 0.28 - GX) / 4;
    caja(x, x + 0.28, 0, HB, 0, 0.24, 'liso', NAR);
  }
  // right-hand street side
  caja(XD - 0.2, XD - 0.04, 0, HB, 0.2, ZB, 'ladrillo', LAD);
  caja(XD - 0.24, XD, HB, HC, 0.24, ZB, 'liso', NAR);
  for (let i = 1; i <= 4; i++) {
    const z = i * (ZB - 0.28) / 4;
    caja(XD - 0.24, XD, 0, HB, z, z + 0.28, 'liso', NAR);
  }
  // fence rails
  for (const y of [1.08, 2.3]) {
    caja(GX, XD - 0.08, y, y + 0.06, 0.1, 0.15, 'metal', REJA);
    caja(XD - 0.15, XD - 0.1, y, y + 0.06, 0.1, ZB, 'metal', REJA);
  }
  // fence bars
  for (let x = GX + 0.05; x < XD - 0.12; x += 0.17) {
    caja(x, x + 0.05, HC, HR, 0.09, 0.13, 'metal', REJA);
  }
  for (let z = 0.2; z < ZB - 0.06; z += 0.17) {
    caja(XD - 0.13, XD - 0.09, HC, HR, z, z + 0.05, 'metal', REJA);
  }
  // sturdier fence posts
  for (let i = 0; i <= 4; i++) {
    const x = GX + 0.1 + i * (XD - 0.28 - GX) / 4;
    caja(x, x + 0.09, HC, HR + 0.08, 0.07, 0.16, 'metal', AZUL_OSC);
    if (i > 0) {
      const z = 0.1 + i * (ZB - 0.28) / 4;
      caja(XD - 0.16, XD - 0.07, HC, HR + 0.08, z, z + 0.09, 'metal', AZUL_OSC);
    }
  }

  // Vehicle gate beside the shed
  caja(2.1, 2.22, 0, 2.7, 0.05, 0.17, 'metal', AZUL_OSC);
  caja(GX - 0.12, GX, 0, 2.7, 0.05, 0.17, 'metal', AZUL_OSC);
  for (const y of [0.1, 1.2, 2.4]) {
    caja(2.2, GX - 0.1, y, y + 0.07, 0.09, 0.14, 'metal', REJA);
  }
  for (let x = 2.32; x < GX - 0.14; x += 0.15) {
    caja(x, x + 0.05, 0.05, HR, 0.08, 0.12, 'metal', REJA);
  }

  // ---------- Large "Mr. Splash" billboard near the corner ----------
  const S0 = 0.5, S1 = 6.1, SY0 = 3.35, SY1 = 4.95, SX = 14.24;
  for (const z of [0.8, 3.25, 5.7]) {
    caja(13.96, 14.07, 0, 4.9, z, z + 0.11, 'metal', POSTE);
  }
  caja(14.06, SX, SY0, SY1, S0, S1, 'liso', MARINO);
  aviso('der', 2.85, 4.4, 4.15, 4.85, SX + 0.02, 'MR.', {fondo: MARINO, tinta: 0x63b34a});
  aviso('der', 3.5, 5.75, 3.45, 4.13, SX + 0.02, 'Splash', {fondo: MARINO, tinta: 0xf08fa8});
  // water-drop mascot with red cape
  const m = SX + 0.02;
  cuad([m, 4.05, 1.0], [m, 4.3, 1.75], [m, 3.95, 1.8], [m, 3.85, 1.35], 'liso', 0xd23a3f);
  cuad([m + 0.01, 4.15, 1.6], [m + 0.01, 4.8, 2.05], [m + 0.01, 4.15, 2.5], [m + 0.01, 3.65, 2.05], 'liso', 0x58b4e6);
  cuad([m + 0.01, 4.3, 2.3], [m + 0.01, 4.65, 2.6], [m + 0.01, 4.5, 2.72], [m + 0.01, 4.1, 2.4], 'liso', 0x8fd0f0);
  cuad([m + 0.01, 3.85, 2.1], [m + 0.01, 3.95, 2.3], [m + 0.01, 3.6, 2.65], [m + 0.01, 3.5, 2.45], 'liso', 0x58b4e6);
  cuad([m + 0.02, 4.15, 1.9], [m + 0.02, 4.4, 1.95], [m + 0.02, 4.4, 2.25], [m + 0.02, 4.15, 2.25], 'liso', 0xffffff);
}
