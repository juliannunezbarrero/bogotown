export const medidas = { ancho: 16.5, fondo: 9.5, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa06f58, BR2 = 0x94644f, BK = 0x2b2c31, MK = 0x232428;
  const TEJA = 0xb06a48, TEJA2 = 0x8d4f36, SILL = 0x6b6660;
  const N = 9, EAVE = 4.7, TOP = 7.0, XL = 4.4, XR = 12.2;

  // ---------- main volumes (U-shaped plan, two storeys) ----------
  caja(XL, XR, 0, TOP, 0.35, 5.5, 'ladrillo', BR);
  caja(XL, 6.0, 0, TOP, 5.5, 9.4, 'ladrillo', BR);
  caja(10.2, XR, 0, TOP, 5.5, 9.4, 'ladrillo', BR);
  caja(0.5, XL, 0, EAVE, 0.35, 9.05, 'ladrillo', BR);
  caja(XR, 16.1, 0, EAVE, 0.35, 5.5, 'ladrillo', BR);
  caja(XR, 15.9, 0, 4.8, 5.5, 9.05, 'ladrillo', BR);

  // flat roofs over the centre
  techo(XL, XR, 0.4, 5.5, TOP + 0.02, 'concreto', 0x77716b);
  techo(XL, 6.0, 5.5, 9.4, TOP + 0.02, 'concreto', 0x77716b);
  techo(10.2, XR, 5.5, 9.4, TOP + 0.02, 'concreto', 0x77716b);
  // low copings
  caja(6.0, 10.2, TOP, 7.12, 5.3, 5.5, 'liso', BK);
  caja(XL, 6.0, TOP, 7.12, 9.2, 9.4, 'liso', BK);
  caja(10.2, XR, TOP, 7.12, 9.2, 9.4, 'liso', BK);
  caja(5.85, 6.0, TOP, 7.12, 5.5, 9.2, 'liso', BK);
  caja(10.2, 10.35, TOP, 7.12, 5.5, 9.2, 'liso', BK);

  // ---------- clay tile roofs sloping down to both sides ----------
  const falda = (xo, yo, xi, z0, z1) => {
    cuad([xo, yo, z0], [xo, yo, z1], [xi, TOP, z1], [xi, TOP, z0], 'liso', TEJA);
    const n = Math.floor((z1 - z0) / 0.3);
    const s = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const a = z0 + i * s, b = a + s * 0.38;
      cuad([xo, yo + 0.035, a], [xo, yo + 0.035, b], [xi, TOP + 0.035, b], [xi, TOP + 0.035, a], 'liso', TEJA2);
    }
  };
  falda(0.5, EAVE, XL, 0.35, 9.05);
  falda(16.1, EAVE, XR, 0.35, 5.5);
  falda(15.9, 4.82, XR, 5.5, 9.05);
  // ridge pieces
  caja(XL - 0.1, XL + 0.1, TOP - 0.05, 7.1, 0.35, 9.05, 'liso', TEJA2);
  caja(XR - 0.1, XR + 0.1, TOP - 0.05, 7.1, 0.35, 9.05, 'liso', TEJA2);
  // dark eave on the right side
  caja(16.05, 16.14, 4.5, 4.72, 0.35, 5.5, 'liso', BK);

  // ---------- stepped gable walls with black caps ----------
  const escalera = (xo, xi, z0, z1) => {
    const w = (xi - xo) / N;
    for (let i = 0; i < N; i++) {
      const a = xo + i * w, b = a + w;
      const x0 = Math.min(a, b), x1 = Math.max(a, b);
      const t = 5.0 + i * 0.3375;
      caja(x0, x1, 0, t - 0.33, z0, z1, 'ladrillo', BR);
      caja(x0, x1, t - 0.33, t, z0 - 0.03, z1, 'liso', BK);
    }
  };
  escalera(0.5, XL, 0, 0.35);
  escalera(16.1, XR, 0, 0.35);
  escalera(0.5, XL, 9.05, 9.4);
  escalera(15.9, XR, 9.05, 9.4);

  // ---------- central brick pier with projecting fin ----------
  caja(6.9, 9.7, 0, 7.2, 0, 0.5, 'ladrillo', BR);
  caja(6.9, 9.7, 7.2, 7.25, 0, 0.5, 'ladrillo', BR2);
  caja(8.13, 8.47, 0, 7.5, -0.2, 0.55, 'ladrillo', BR2);

  // ---------- the two glazed bays ----------
  const vano = (x0, x1, vid) => {
    // deep black fascia
    caja(x0, x1, 6.1, 7.1, 0.06, 0.5, 'liso', BK);
    // dark surround and recessed three-pane window
    pano('frente', x0, x1, 4.25, 6.1, 0.34, 'liso', MK);
    ventana('frente', x0 + 0.14, x1 - 0.14, 4.42, 6.04, 0.33, { vidrio: vid, marco: MK, grosor: 0.07, saliente: 0.06, nx: 3, ny: 1 });
    // projecting lower bay
    caja(x0, x1, 0, 3.4, -0.4, 0.35, 'ladrillo', BR);
    caja(x0, x1, 3.4, 3.5, -0.43, 0.35, 'liso', MK);
    // slanted glass
    inclinado(x0, x1, 3.5, -0.4, 4.3, 0.35, 'vidrio', 0x9aa3a8);
    for (let i = 0; i <= 4; i++) {
      const c = x0 + 0.04 + i * (x1 - x0 - 0.08) / 4;
      cuad([c - 0.04, 3.53, -0.42], [c + 0.04, 3.53, -0.42], [c + 0.04, 4.33, 0.33], [c - 0.04, 4.33, 0.33], 'liso', MK);
    }
    caja(x0, x1, 4.27, 4.38, 0.24, 0.35, 'liso', MK);
    // brick cheeks
    for (const x of [x0, x1]) {
      cuad([x, 3.4, 0.35], [x, 3.4, -0.4], [x, 3.5, -0.4], [x, 4.3, 0.35], 'ladrillo', BR2);
    }
    // ground floor window
    ventana('frente', x0 + 0.2, x1 - 0.2, 0.5, 2.6, -0.4, { vidrio: 0x6c757b, marco: MK, nx: 3, ny: 1 });
    caja(x0 + 0.12, x1 - 0.12, 0.4, 0.5, -0.48, -0.38, 'concreto', SILL);
  };
  vano(XL, 6.9, 0x7d858d);
  vano(9.7, XR, 0xb4b8bb);

  // small blue street plaque on the left gable
  pano('frente', 1.0, 1.5, 2.85, 3.1, -0.02, 'liso', 0x2c5a94);
  // entrance lamp
  caja(0.72, 0.84, 3.4, 3.6, -0.12, 0, 'metal', 0xd0d0cc);

  // ---------- left side: entrance and tall brick slab ----------
  caja(0.27, 0.95, 0, 6.2, 5.0, 5.9, 'ladrillo', BR2);
  caja(0.27, 0.95, 6.2, 6.28, 5.0, 5.9, 'ladrillo', BR);
  ventana('izq', 1.7, 2.5, 2.7, 4.4, 0.5, { vidrio: 0x5d666c, marco: MK, nx: 1, ny: 2 });
  pano('izq', 3.1, 4.3, 0, 2.4, 0.48, 'liso', 0x3a2a22);
  caja(0.42, 0.5, 2.4, 2.55, 3.0, 4.4, 'liso', BK);
  caja(0.42, 0.5, 0, 2.4, 3.0, 3.1, 'liso', BK);
  caja(0.42, 0.5, 0, 2.4, 4.3, 4.4, 'liso', BK);
  caja(0.42, 0.5, 0, 2.4, 3.68, 3.72, 'liso', BK);
  ventana('izq', 3.1, 4.3, 2.9, 4.4, 0.5, { vidrio: 0x5d666c, marco: MK, nx: 2, ny: 1 });
  ventana('izq', 6.6, 8.4, 2.9, 4.4, 0.5, { vidrio: 0x7d858d, marco: MK, nx: 3, ny: 1 });
  ventana('izq', 6.6, 8.4, 0.9, 2.2, 0.5, { vidrio: 0x5d666c, marco: MK, nx: 3, ny: 1 });

  // ---------- right side: large curtained windows under the eave ----------
  for (const z of [0.8, 3.2]) {
    ventana('der', z, z + 1.9, 2.7, 4.45, 16.1, { vidrio: 0xc3c6c4, marco: MK, nx: 3, ny: 1 });
    ventana('der', z, z + 1.9, 0.6, 2.2, 16.1, { vidrio: 0x7d858d, marco: MK, nx: 3, ny: 1 });
  }
  ventana('der', 6.1, 7.2, 3.6, 4.3, 15.9, { vidrio: 0x5d666c, marco: MK, nx: 2, ny: 1 });
  ventana('der', 7.7, 8.7, 3.6, 4.3, 15.9, { vidrio: 0x5d666c, marco: MK, nx: 2, ny: 1 });
  ventana('der', 6.4, 8.4, 0.9, 2.2, 15.9, { vidrio: 0x5d666c, marco: MK, nx: 3, ny: 1 });

  // ---------- back ----------
  rejilla(6.2, 10.0, 0.2, 6.8, 2, 2, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1 - 0.4, 5.5, { vidrio: 0x7d858d, marco: MK, nx: 2, ny: 1 });
  }, { margenX: 0.2, margenY: 0.2 });
  for (const x of [2.2, 12.5]) {
    ventana('fondo', x, x + 1.7, 0.9, 2.3, 9.4, { vidrio: 0x5d666c, marco: MK, nx: 2, ny: 1 });
    ventana('fondo', x, x + 1.7, 3.3, 4.6, 9.4, { vidrio: 0x7d858d, marco: MK, nx: 2, ny: 1 });
  }
}
