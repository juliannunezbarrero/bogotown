export const medidas = { ancho: 17.0, fondo: 39.3, alto: 25.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xcfc8ba, JUNTA = 0x8f897d, OSC = 0x303136, OSC2 = 0x1f2023, NEGRO = 0x1b1c1f;
  const GRIS = 0x7d7c75, VID = 0x39414a, VID2 = 0x55606a, MARCO = 0x6f685a, BORDE = 0x35332f;
  const H = 3.1, S0 = 5.0, HV = 1.6, YB = 3.7, YR = 22.6, YT = 23.5;
  const sill = i => S0 + H * i;
  const soff = (x0, x1, z0, z1, y, c) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- main volume ----------
  caja(4.3, 16.7, 0, YR, 2.2, 35.6, 'liso', OSC);
  caja(4.3, 7.7, YB, 6.3, 0.4, 2.2, 'liso', OSC);
  caja(9.7, 16.7, YB, 6.3, 0.4, 2.2, 'liso', OSC);
  caja(4.3, 16.7, 6.3, YR, 0.4, 2.2, 'liso', OSC);

  // recessed ground floor
  caja(4.05, 7.7, 0, YB, 1.4, 2.4, 'liso', NEGRO);
  caja(9.7, 16.95, 0, YB, 1.4, 2.4, 'liso', NEGRO);
  caja(4.05, 16.95, 0, YB, 2.3, 35.9, 'liso', NEGRO);
  soff(4.05, 7.7, 0.05, 1.4, YB, OSC2);
  soff(9.7, 16.95, 0.05, 1.4, YB, OSC2);
  soff(7.7, 9.7, 0, 2.3, 6.3, OSC2);

  // dark front slab with entrance portal
  caja(6.6, 7.7, YB, 23.6, 0, 1, 'liso', OSC);
  caja(9.7, 10.8, YB, 23.6, 0, 1, 'liso', OSC);
  caja(7.7, 9.7, 6.3, 23.6, 0, 1, 'liso', OSC);
  for (let i = 1; i < 6; i++) pano('frente', 6.6, 10.8, sill(i) + 2.3, sill(i) + 2.33, -0.012, 'liso', OSC2);
  ventana('frente', 7.75, 8.15, 8.1, 22.3, 0, {vidrio: VID2, marco: MARCO, grosor: 0.05, nx: 1, ny: 14});
  ventana('frente', 9.25, 9.65, 8.1, 22.3, 0, {vidrio: VID2, marco: MARCO, grosor: 0.05, nx: 1, ny: 14});

  // ---------- cladding bands ----------
  const junta = (cara, a0, a1, y0, y1, p, paso, col) => {
    const ym = (y0 + y1) / 2;
    pano(cara, a0, a1, ym - 0.012, ym + 0.012, p, 'liso', col);
    const n = Math.max(1, Math.round((a1 - a0) / paso));
    const w = (a1 - a0) / n;
    for (let k = 1; k < n; k++) {
      const a = a0 + k * w;
      pano(cara, a - 0.012, a + 0.012, y0, y1, p, 'liso', col);
    }
  };
  const bandaClara = (y0, y1, lado) => {
    const x0 = lado ? 10.8 : 4.05, x1 = lado ? 16.95 : 6.6;
    const top = y1 > YR;
    caja(x0, x1, y0, top ? YR : y1, 0.12, 9, 'liso', BEIGE);
    if (top) {
      caja(x0, x1, YR, y1, 0.12, 0.42, 'liso', BEIGE);
      if (lado) caja(16.65, 16.95, YR, y1, 0.42, 9, 'liso', BEIGE);
      else caja(4.05, 4.35, YR, y1, 0.42, 9, 'liso', BEIGE);
    }
    // dark metal sill / coping
    const ex0 = lado ? 10.8 : 4.0, ex1 = lado ? 17.0 : 6.6;
    caja(ex0, ex1, y1 - 0.07, y1, 0.07, 0.42, 'metal', BORDE);
    if (lado) caja(16.65, 17, y1 - 0.07, y1, 0.42, 9, 'metal', BORDE);
    else caja(4, 4.35, y1 - 0.07, y1, 0.42, 9, 'metal', BORDE);
    // undersides
    soff(x0, x1, 0.12, 0.42, y0, BORDE);
    if (lado) soff(16.65, 16.95, 0.42, 9, y0, BORDE);
    else soff(4.05, 4.35, 0.42, 9, y0, BORDE);
  };
  const bandas = [[YB, S0]];
  for (let i = 0; i < 6; i++) bandas.push([sill(i) + HV, i < 5 ? sill(i + 1) : YT]);

  bandas.forEach(([y0, y1]) => {
    bandaClara(y0, y1, 1);
    junta('frente', 10.8, 16.95, y0, y1 - 0.07, 0.105, 1.25, JUNTA);
    junta('der', 0.12, 9, y0, y1 - 0.07, 16.965, 1.3, JUNTA);
  });
  // left wing: blank cladding on the first upper floor
  bandaClara(YB, sill(1), 0);
  for (let k = 0; k < 3; k++) {
    const a = YB + k * 1.45;
    junta('frente', 4.05, 6.6, a, a + 1.42, 0.105, 1.25, JUNTA);
    pano('frente', 4.05, 6.6, a + 1.42, a + 1.445, 0.105, 'liso', JUNTA);
    junta('izq', 0.12, 1.6, a, a + 1.42, 4.035, 1.4, JUNTA);
  }
  bandas.slice(2).forEach(([y0, y1]) => {
    bandaClara(y0, y1, 0);
    junta('frente', 4.05, 6.6, y0, y1 - 0.07, 0.105, 1.25, JUNTA);
    junta('izq', 0.12, 9, y0, y1 - 0.07, 4.035, 1.3, JUNTA);
  });

  // ---------- front section windows ----------
  const op = {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05};
  const frenteD = [[10.85, 12.3], [12.3, 13.7], [13.7, 15.05], [15.05, 15.28], [15.28, 16.7]];
  const lados = [[0.4, 1.9], [1.9, 2.15], [2.15, 3.8], [3.8, 5.45], [5.45, 7.1], [7.1, 8.75]];
  for (let i = 0; i < 6; i++) {
    const a = sill(i), b = a + HV;
    frenteD.forEach(([u, v]) => ventana('frente', u, v, a, b, 0.4, op));
    lados.forEach(([u, v]) => ventana('der', u, v, a, b, 16.7, op));
    if (i > 0) {
      ventana('frente', 4.3, 6.15, a, b, 0.4, op);
      ventana('frente', 6.15, 6.5, a, b, 0.4, op);
      lados.forEach(([u, v]) => ventana('izq', u, v, a, b, 4.3, op));
    }
  }
  aviso('frente', 13.9, 14.85, 5.35, 6.35, 0.33, 'SE ARRIENDA', {fondo: 0xc9c4b8, tinta: 0xa03a30});
  aviso('frente', 4.6, 5.8, sill(3) + 0.5, sill(3) + 1.3, 0.33, 'VENDO', {fondo: 0xb4b8ba, tinta: 0xa04840});
  aviso('frente', 4.6, 5.8, sill(1) + 0.45, sill(1) + 1.25, 0.33, 'ARRIENDO', {fondo: 0xb4b8ba, tinta: 0xa04840});

  // ---------- dark side slabs with vertical glazing ----------
  [[9, 13.5], [25, 29.5]].forEach(([z0, z1]) => {
    caja(4, 17, YB, YR, z0, z1, 'liso', OSC);
    caja(16.6, 17, YR, 23.7, z0, z1, 'liso', OSC);
    caja(4, 4.4, YR, 23.7, z0, z1, 'liso', OSC);
    const m = (z0 + z1) / 2;
    ventana('der', m - 0.7, m + 0.7, 4.9, 22.3, 17 - 0.06, {vidrio: 0x74808a, marco: 0x55534d, grosor: 0.05, saliente: 0.05, nx: 2, ny: 17});
    pano('der', m - 0.65, m + 0.65, 4.95, 22.25, 16.999, 'vidrio', 0x74808a);
    for (let k = 0; k <= 17; k++) {
      const y = 4.95 + k * 1.015;
      pano('der', m - 0.7, m + 0.7, y, y + 0.05, 17, 'metal', 0x55534d);
    }
    [m - 1.0, m + 0.6].forEach(c =>
      ventana('izq', c, c + 0.4, 8.4, 22.3, 4.05, {vidrio: VID, marco: BORDE, grosor: 0.05, saliente: 0.05, ny: 10}));
    [m - 1.0, m + 0.6].forEach(c => pano('izq', c, c + 0.4, 8.4, 22.3, 4, 'vidrio', VID));
    for (let i = 1; i < 6; i++) {
      const y = sill(i) + 2.3;
      pano('der', z0, m - 0.7, y, y + 0.03, 17, 'liso', OSC2);
      pano('der', m + 0.7, z1, y, y + 0.03, 17, 'liso', OSC2);
    }
  });

  // ---------- grey rear sections ----------
  [[13.5, 25, 7], [29.5, 35.9, 4]].forEach(([z0, z1, n]) => {
    const atras = z1 > 30;
    bandas.forEach(([y0, y1]) => {
      const top = y1 > YR;
      caja(4.15, 16.85, y0, top ? YR : y1, z0, z1, 'concreto', GRIS);
      if (top) {
        caja(4.15, 4.4, YR, 23.3, z0, z1, 'concreto', GRIS);
        caja(16.6, 16.85, YR, 23.3, z0, z1, 'concreto', GRIS);
        if (atras) caja(4.4, 16.6, YR, 23.3, 35.65, 35.9, 'concreto', GRIS);
      }
      soff(16.65, 16.85, z0, z1, y0, BORDE);
      soff(4.15, 4.35, z0, z1, y0, BORDE);
    });
    const fin = atras ? 35.6 : z1;
    for (let i = 0; i < 6; i++) {
      const a = sill(i), b = a + HV;
      ventana('der', z0 + 0.05, fin - 0.05, a, b, 16.7, {vidrio: VID2, marco: MARCO, grosor: 0.05, nx: n});
      ventana('izq', z0 + 0.05, fin - 0.05, a, b, 4.3, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: n});
      if (atras) ventana('fondo', 4.4, 16.6, a, b, 35.6, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 8});
    }
  });

  // ---------- roof ----------
  techo(4.35, 16.65, 0.42, 35.65, YR + 0.03, 'concreto', 0x77756f);
  caja(4.6, 9.2, YR, 25.5, 9.4, 15.4, 'liso', OSC);
  caja(4.5, 9.3, 25.5, 25.6, 9.3, 15.5, 'concreto', 0x5b5a57);
  pano('der', 11, 11.9, YR + 0.05, 24.7, 9.215, 'metal', 0x6a6a68);
  caja(11.5, 13.3, YR, 23.6, 17, 18.6, 'metal', 0x9a9b98);
  caja(11.5, 13.3, YR, 23.6, 20, 21.6, 'metal', 0x9a9b98);
  caja(6, 9, YR, 23.9, 26, 29, 'concreto', 0x6d6c68);

  // ---------- left black annex ----------
  caja(0, 4.05, 3.25, 8.0, 1.6, 14, 'liso', 0x292a2f);
  caja(0, 4.05, 0, 3.25, 1.95, 14, 'liso', NEGRO);
  caja(0, 0.3, 0, 3.25, 1.6, 1.95, 'liso', NEGRO);
  soff(0, 4.05, 1.6, 1.95, 3.25, OSC2);
  caja(0, 4.05, 7.92, 8.05, 1.56, 1.85, 'metal', BORDE);
  techo(0, 4, 1.85, 14, 8.03, 'concreto', 0x6b6a66);
  caja(0, 4.15, 0, 4.2, 14, 39.3, 'concreto', 0x5f5f5c);
  caja(4.15, 16, 0, YB, 35.9, 39.3, 'concreto', 0x6d6c68);
  ventana('fondo', 5.5, 9.5, 1.1, 2.7, 39.3 - 0.06, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 4});
  pano('fondo', 5.55, 9.45, 1.15, 2.65, 39.3, 'vidrio', VID);
  pano('fondo', 11.5, 12.7, 0, 2.3, 39.3, 'metal', 0x3c3d3f);
  ventana('frente', 0.35, 4.0, 0.45, 3.05, 1.95, {vidrio: 0x4a5450, marco: 0x26262a, nx: 3});
  aviso('frente', 1.6, 3.1, 2.1, 2.85, 1.86, 'D ♥', {fondo: 0x4f8a3f, tinta: 0xffffff});
  // wall lamp
  caja(0.5, 0.8, 7.0, 7.15, 1.4, 1.6, 'metal', 0x8b8c8c);

  // ---------- ground floor: shop, entrance, garage ----------
  caja(4.05, 10.8, 0, 0.2, 0.2, 1.4, 'concreto', 0x6a6a69);
  caja(4.05, 10.8, 0.2, 0.4, 0.6, 1.4, 'concreto', 0x737372);
  caja(7.7, 9.7, 0, 0.4, 1.4, 2.3, 'concreto', 0x737372);
  ventana('frente', 4.2, 5.4, 0.45, 3.2, 1.4, {vidrio: 0x3c4446, marco: 0x26262a});
  aviso('frente', 5.55, 6.4, 0.6, 3.1, 1.37, '', {fondo: 0x8a8d8c, tinta: 0x222222});
  ventana('frente', 6.5, 7.6, 0.45, 3.2, 1.4, {vidrio: 0x3c4446, marco: 0x26262a});
  ventana('frente', 7.75, 9.65, 0.4, 3.2, 2.2, {vidrio: 0x353c42, marco: 0x3a3a3c, nx: 2});
  ventana('frente', 9.8, 11.2, 0.45, 3.2, 1.4, {vidrio: 0x4b545a, marco: 0x26262a});
  for (let k = 0; k < 4; k++) pano('frente', 9.95, 11.05, 1.2 + k * 0.17, 1.27 + k * 0.17, 1.33, 'liso', 0xb9bdbe);
  // garage gates
  [[11.5, 13.9], [14.0, 16.4]].forEach(([u, v]) => {
    caja(u, v, 0.05, 3.3, 1.32, 1.4, 'metal', 0x242528);
    for (let k = 0; k <= 10; k++) {
      const x = u + 0.03 + k * (v - u - 0.1) / 10;
      pano('frente', x, x + 0.04, 0.1, 3.25, 1.305, 'metal', 0x3a3b3f);
    }
    pano('frente', u, v, 1.65, 1.72, 1.3, 'metal', 0x3a3b3f);
  });
  aviso('frente', 12.9, 13.4, 1.95, 2.3, 1.29, 'GARAJE', {fondo: 0xd8b52c, tinta: 0x222222});
  aviso('frente', 14.9, 15.3, 1.95, 2.3, 1.29, 'P', {fondo: 0xc9c9c4, tinta: 0x222222});
  caja(16.45, 16.95, 0, YB, 0.3, 1.4, 'liso', NEGRO);

  // stepped street number 114/78
  const num = [['1', 9.95, 5.75], ['1', 9.98, 5.35], ['4', 10.0, 4.95], ['/', 10.14, 4.62], ['7', 10.28, 4.3], ['8', 10.3, 3.88]];
  num.forEach(([t, x, y]) => aviso('frente', x, x + 0.38, y, y + 0.38, -0.015, t, {fondo: OSC, tinta: 0xe4e6e6}));
}
