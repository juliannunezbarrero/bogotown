export const medidas = { ancho: 19, fondo: 26.7, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb07a58, BR2 = 0x96603f, DK = 0x2b2d2f, WH = 0xe9e9e4, TOLDO = 0x8f8478, TOLDO2 = 0x6b635b;
  const XL = 0.1, XR = 18.9, XS = 13.4, TOP = 11.4;

  // ---------- main volumes ----------
  caja(XL, XS, 0, 3.4, 1.7, 22, 'ladrillo', BR);
  caja(XL, XS, 3.4, TOP, 0.2, 22, 'ladrillo', BR);
  caja(XS, XR, 0, 11.6, 0, 22, 'ladrillo', BR);
  caja(XL, XR, 0, 3.6, 22, 26.6, 'ladrillo', BR);
  techo(XL, XR, 22, 26.6, 3.62, 'concreto', 0x85827c);
  techo(XL, XS, 6, 22, TOP + 0.02, 'concreto', 0x85827c);
  techo(XS, XR, 0, 22, 11.62, 'concreto', 0x85827c);
  // soffit above the recessed ground floor
  cuad([XL, 3.39, 0], [XS, 3.39, 0], [XS, 3.39, 1.7], [XL, 3.39, 1.7], 'liso', 0x3a332d);

  // ---------- left end pier, rising over the roof ----------
  caja(XL, 0.45, 0, 12.2, -0.03, 0.9, 'ladrillo', BR);
  caja(XL, 0.48, 12.2, 12.28, -0.06, 0.93, 'concreto', 0x8a8278);
  caja(13.2, XS, 0, TOP, 0, 1.7, 'ladrillo', BR);

  // ---------- brick bands in front of the recessed window strips ----------
  const bandas = [[5.4, 6.9], [8.4, 9.8]];
  for (const [a, b] of bandas) {
    caja(0.45, 13.2, a, b, 0, 0.2, 'ladrillo', BR);
    caja(0.45, 13.2, a, a + 0.24, -0.02, 0, 'ladrillo', BR2);
    caja(0.45, 13.2, b - 0.06, b + 0.02, -0.06, 0.2, 'metal', DK);
  }
  caja(0.45, 13.2, 3.4, 3.9, 0, 0.2, 'metal', 0x3a3c3e);
  caja(0.45, 13.2, 3.82, 3.9, -0.07, 0, 'metal', DK);
  caja(0.45, 13.2, 11.2, TOP, 0, 0.2, 'metal', DK);

  // ---------- continuous window strips ----------
  const pisos = [[3.9, 5.4], [6.92, 8.4], [9.82, 11.2]];
  const vid = [0x5d6b70, 0x6d7a84, 0x4a565b, 0x76838c, 0x556168];
  const n = 11, primero = 0.75, paso = (13.2 - 0.45 - primero) / (n - 1);
  pisos.forEach(([y0, y1], f) => {
    for (let i = 0; i < n; i++) {
      const a = i === 0 ? 0.45 : 0.45 + primero + (i - 1) * paso;
      const b = i === 0 ? 0.45 + primero : a + paso;
      ventana('frente', a, b, y0, y1, 0.2, {
        vidrio: vid[(i * 2 + f * 3) % 5], marco: DK, grosor: f === 0 ? 0.075 : 0.05, saliente: 0.08
      });
      // narrow opening sash in some of the bays
      if ((i + f) % 4 === 3) caja(a + 0.3, a + 0.35, y0, y1, 0.11, 0.2, 'metal', DK);
      // rolled blinds
      if (f > 0 && (i * 3 + f) % 5 < 2) {
        pano('frente', a + 0.06, b - 0.06, y1 - 0.32, y1 - 0.05, 0.15, 'liso', 0xa9aaa5);
      }
    }
  });

  // ---------- corrugated metal roof with projecting eave ----------
  inclinado(0.45, 13.3, 11.46, -0.3, 12.2, 6, 'metal', 0x5a5450);
  caja(0.45, 13.3, 11.37, 11.45, -0.28, 0.25, 'metal', 0x35322f);
  for (let i = 0; i < 64; i++) {
    const x = 0.47 + i * 0.2;
    caja(x, x + 0.1, 11.4, 11.51, -0.33, -0.2, 'metal', 0x4a4541);
  }
  caja(XL, 13.3, TOP, 12.19, 5.9, 6.05, 'ladrillo', BR);
  cuad([0.45, TOP, 0], [0.45, TOP, 6], [0.45, 12.19, 6], [0.45, 11.49, 0], 'ladrillo', BR);
  cuad([13.3, TOP, 0], [13.3, TOP, 6], [13.3, 12.19, 6], [13.3, 11.49, 0], 'ladrillo', BR);

  // ---------- set-back brick penthouse with chamfered left edge ----------
  caja(12.5, XR, TOP, 13.9, 3, 16, 'ladrillo', BR);
  caja(12.45, 18.96, 13.9, 14.05, 2.92, 16.08, 'metal', 0x3c3936);
  techo(12.5, XR, 3, 16, 14.07, 'concreto', 0x85827c);
  cuad([11.3, TOP, 3], [12.5, TOP, 3], [12.5, 13.9, 3], [11.3, 12.4, 3], 'ladrillo', BR);
  cuad([11.3, TOP, 16], [12.5, TOP, 16], [12.5, 13.9, 16], [11.3, 12.4, 16], 'ladrillo', BR);
  cuad([11.3, 12.4, 3], [12.5, 13.9, 3], [12.5, 13.9, 16], [11.3, 12.4, 16], 'metal', 0x4a4541);
  cuad([11.3, TOP, 3], [11.3, 12.4, 3], [11.3, 12.4, 16], [11.3, TOP, 16], 'ladrillo', BR);
  rejilla(13.6, 18.7, 11.75, 13.6, 4, 1, (a, b, y0, y1) => {
    ventana('frente', a, b, y0, y1, 3, { vidrio: 0x687880, marco: DK, grosor: 0.06 });
  });
  rejilla(4, 15, 12.1, 13.5, 4, 1, (a, b, y0, y1) => {
    ventana('der', a, b, y0, y1, XR, { vidrio: 0x5d6b70, marco: DK });
  }, { margenX: 0.5, margenY: 0 });

  // terrace parapet and railing over the right bay
  caja(XS, XR, 11.6, 11.85, 0, 0.2, 'ladrillo', BR2);
  baranda('frente', XS + 0.05, XR - 0.05, 11.85, 0.1, { alto: 0.7, color: DK, cada: 0.2 });
  // utility box on the rear roof
  caja(3, 7, TOP, 13.3, 15, 19, 'ladrillo', BR2);
  techo(2.95, 7.05, 14.95, 19.05, 13.32, 'concreto', 0x7c7973);

  // ---------- right brick bay: separate windows ----------
  for (const [y0, y1] of [[4.25, 5.65], [7, 8.4], [9.8, 11.15]]) {
    for (const [a, b] of [[14.1, 15.5], [16.7, 18.1]]) {
      ventana('frente', a, b, y0, y1, 0, { vidrio: 0x5d6b70, marco: DK, nx: 2, grosor: 0.07 });
      caja(a - 0.08, b + 0.08, y0 - 0.12, y0, -0.1, 0, 'ladrillo', BR2);
      caja(a - 0.08, b + 0.08, y1, y1 + 0.2, -0.03, 0, 'ladrillo', BR2);
    }
  }

  // ---------- ground floor: recessed restaurant ----------
  pano('frente', 0.45, 13.2, 0, 3.39, 1.68, 'liso', 0x4b3022);
  for (let i = 0; i < 6; i++) {
    const a = 0.7 + i * 2.08;
    if (i === 3) {
      ventana('frente', a, a + 1.8, 0.05, 2.7, 1.66, { vidrio: 0x3b4444, marco: 0x5a3a28, nx: 2, grosor: 0.09 });
    } else {
      ventana('frente', a, a + 1.8, 0.75, 2.7, 1.66, { vidrio: 0x3b4444, marco: 0x5a3a28, nx: 2, grosor: 0.08 });
    }
  }
  for (let i = 0; i < 22; i++) {
    const x = 0.55 + i * 0.58;
    caja(x, x + 0.05, 2.75, 3.39, 1.62, 1.68, 'liso', 0x63402c);
  }

  // awning: taupe fabric in gently sagging bays, front tube, valance
  const nb = 12, tx0 = 0.12, tw = (13.3 - tx0) / nb;
  const alt = i => 3.5 + (i % 3 === 0 ? 0.08 : i % 3 === 1 ? 0 : -0.04);
  for (let i = 0; i < nb; i++) {
    const a = tx0 + i * tw, b = a + tw, m = -0.75;
    const ya = alt(i), yb = alt(i + 1);
    cuad([a, ya, 0], [b, yb, 0], [b, yb - 0.3, m], [a, ya - 0.3, m], 'liso', i % 2 ? TOLDO : 0x958a7e);
    cuad([a, ya - 0.3, m], [b, yb - 0.3, m], [b, 2.86, -1.42], [a, 2.86, -1.42], 'liso', i % 2 ? 0x897e72 : TOLDO);
    const c = i % 2 ? 0.04 : -0.03;
    cuad([a, 2.8, -1.43], [b, 2.8, -1.43], [b, 2.36 - c, -1.4], [a, 2.36 + c, -1.4], 'liso', TOLDO2);
  }
  caja(tx0, 13.3, 2.78, 2.88, -1.48, -1.38, 'metal', 0xb5b5b0);
  cuad([tx0, 3.55, 0], [tx0, 2.86, -1.42], [tx0, 2.4, -1.4], [tx0, 2.8, 0], 'liso', TOLDO2);
  for (const x of [0.35, 4.6, 8.9, 13.1]) {
    caja(x, x + 0.1, 0, 2.8, -1.42, -1.32, 'metal', 0x9a9c9c);
  }
  // terrace enclosure
  caja(0.45, 13.1, 0, 0.35, -1.4, -1.25, 'concreto', 0x77736c);
  baranda('frente', 0.45, 13.1, 0.35, -1.33, { alto: 0.8, color: 0xa5abab, vidrio: 0x9db0ad });

  // ---------- Percimon: white glazed pavilion ----------
  const PX = 13.55, PZ = -1.35;
  caja(PX, XR, 0, 3.6, PZ, 0, 'liso', WH);
  techo(PX, XR, PZ, 0, 3.62, 'liso', 0xd9d9d4);
  caja(PX, 18.97, 2.9, 3.7, PZ - 0.1, PZ, 'liso', WH);
  caja(XR, 18.97, 2.9, 3.7, PZ, 5, 'liso', WH);
  caja(PX, 18.97, 0, 0.55, PZ - 0.06, PZ, 'liso', 0xdcdcd5);
  caja(XR, 18.96, 0, 0.55, PZ, 5, 'liso', 0xdcdcd5);
  const pw = (18.75 - 13.7) / 3;
  for (let i = 0; i < 3; i++) {
    const a = 13.7 + i * pw;
    ventana('frente', a, a + pw, i === 0 ? 0.05 : 0.55, 2.9, i === 0 ? PZ - 0.065 : PZ, {
      vidrio: 0x7d918b, marco: WH, grosor: 0.05, saliente: 0.05, nx: i === 0 ? 2 : 1
    });
  }
  for (let i = 0; i < 3; i++) {
    const a = PZ + 0.15 + i * 2.05;
    ventana('der', a, a + 2.05, 0.55, 2.9, XR, { vidrio: 0x7d918b, marco: WH, grosor: 0.05, saliente: 0.05 });
  }
  caja(PX, 13.7, 0, 2.9, PZ - 0.1, PZ, 'liso', WH);
  caja(18.75, 18.97, 0, 2.9, PZ - 0.1, PZ + 0.12, 'liso', WH);
  caja(XR, 18.97, 0, 2.9, 4.9, 5, 'liso', WH);
  aviso('frente', 14.6, 17.9, 3.02, 3.58, PZ - 0.115, 'percimon', { fondo: WH, tinta: 0x789b8d });
  aviso('frente', 15.8, 16.8, 1.15, 1.4, PZ - 0.07, 'SE SIENTE BIEN', { fondo: 0x7d918b, tinta: 0xffffff });
  aviso('der', 1.05, 2.65, 1.65, 1.95, 18.975, '@PERCIMON', { fondo: 0x7d918b, tinta: 0xffffff });

  // ---------- right side facade ----------
  for (const [y0, y1] of [[4.25, 5.65], [7, 8.4], [9.8, 11.15]]) {
    for (let i = 0; i < 6; i++) {
      const a = 1.5 + i * 3.4;
      ventana('der', a, a + 1.8, y0, y1, XR, { vidrio: 0x5d6b70, marco: i === 0 ? 0xd8d8d2 : DK, nx: 2 });
      caja(XR, 18.97, y0 - 0.12, y0, a - 0.08, a + 1.88, 'ladrillo', BR2);
    }
  }
  for (let i = 0; i < 4; i++) {
    const a = 7 + i * 3.7;
    ventana('der', a, a + 1.8, 1.2, 2.6, XR, { vidrio: 0x4a565b, marco: DK, nx: 2 });
  }

  // ---------- back facade (inferred); left side is a blank party wall ----------
  for (const [y0, y1] of [[4.4, 5.7], [7, 8.4], [9.8, 11.1]]) {
    rejilla(0.8, 18.2, y0, y1, 6, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, 22, { vidrio: 0x5d6b70, marco: DK, nx: 2 });
    }, { margenX: 0.45, margenY: 0 });
  }
  rejilla(4, 18, 1.2, 2.6, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 26.6, { vidrio: 0x4a565b, marco: DK, nx: 2 });
  }, { margenX: 0.7, margenY: 0 });
  caja(1.4, 2.5, 0, 2.3, 26.6, 26.65, 'metal', 0x4a4d4f);
  for (const y of [3.4, 6.4, 9.4]) {
    caja(0.04, XL, y, y + 0.25, 0.2, 22, 'concreto', 0x9a948a);
  }
}
