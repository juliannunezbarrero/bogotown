export const medidas = { ancho: 21.1, fondo: 38.1, alto: 29.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9e8e4, GR = 0xb9b8b2, GR2 = 0xcfcec9, PARED = 0xd3d1ca, LAD = 0xa9683f;
  const MAD = 0xb07a42, MADO = 0x7d4d27, MADC = 0xbd884c, OSC = 0x3a3432, VID = 0x8b9ba3, VOS = 0x4a555b;
  const MARCO = 0x55504b, NEGRO = 0x1d1d20, HIERRO = 0x80563a;
  const H = 2.65;

  // ---------- PODIUM: street garages under the garden ----------
  const PX = 16.6;
  caja(0, PX, 0, 4.95, 2.4, 37, 'concreto', PARED);
  caja(0, 5.95, 0, 3, 0.9, 2.4, 'concreto', BL);
  caja(8.35, PX, 0, 3, 0.9, 2.4, 'concreto', BL);
  caja(0, PX, 3, 4.95, 0.5, 2.4, 'concreto', GR2);
  // projecting fascia and slanted concrete parapet
  caja(0, PX, 3, 3.65, -0.3, 0.5, 'concreto', 0xdcdad4);
  inclinado(0, PX, 3.65, -0.34, 4.97, 0.48, 'concreto', 0xd2d0ca);
  for (const x of [0, PX]) {
    cuad([x, 3.65, -0.34], [x, 4.97, 0.48], [x, 4.95, 0.52], [x, 3.65, 0.52], 'concreto', 0xdcdad4);
  }
  caja(0, PX, 3.62, 3.67, -0.36, -0.3, 'concreto', 0x77736c);
  // water stains on the fascia
  for (const x of [1.5, 1.85, 3.3, 3.45, 4.7, 4.9, 5.1, 6.4, 11.2, 13.4]) {
    pano('frente', x, x + 0.06, 3.15, 3.62, -0.31, 'concreto', 0x918d85);
  }
  techo(0.1, PX - 0.1, 0.95, 10.6, 4.98, 'liso', 0x5f7440);

  // white pillars
  for (const [a, b] of [[0, 0.35], [5.55, 5.95], [8.35, 8.95], [13.9, 14.2], [16.3, 16.6]]) {
    caja(a, b, 0, 3, 0.5, 0.9, 'concreto', 0xe4e3df);
  }

  // panelled wooden garage doors
  function porton(a0, a1, hojas, cols) {
    caja(a0, a1, 0, 3, 0.82, 0.9, 'liso', MADO);
    caja(a0, a1, 2.42, 2.54, 0.7, 0.82, 'liso', MADO);
    caja(a0, a1, 2.93, 3, 0.7, 0.82, 'liso', MADO);
    pano('frente', a0, a1, 2.54, 2.93, 0.8, 'vidrio', 0x2a2d30);
    const n = Math.round((a1 - a0) / 0.33);
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.06) * i / n;
      caja(x, x + 0.06, 2.54, 2.93, 0.72, 0.82, 'liso', 0x8a5730);
    }
    const w = (a1 - a0) / hojas;
    const filas = [[0.12, 0.5], [0.6, 1.17], [1.27, 1.84], [1.94, 2.32]];
    for (let h = 0; h < hojas; h++) {
      const x0 = a0 + w * h + 0.03, x1 = a0 + w * (h + 1) - 0.03;
      caja(x0, x1, 0.03, 2.4, 0.77, 0.82, 'liso', MAD);
      const cw = (x1 - x0 - 0.1) / cols;
      for (let c = 0; c < cols; c++) for (const [y0, y1] of filas) {
        const p0 = x0 + 0.05 + cw * c + 0.05, p1 = p0 + cw - 0.1;
        pano('frente', p0, p1, y0, y1, 0.762, 'liso', MADO);
        caja(p0 + 0.04, p1 - 0.04, y0 + 0.04, y1 - 0.04, 0.735, 0.77, 'liso', MADC);
      }
    }
  }
  porton(0.35, 5.55, 2, 6);
  porton(8.95, 13.9, 2, 6);
  porton(14.2, 16.3, 2, 2);

  // pedestrian entrance: steps, recessed hall, wrought iron gate
  caja(5.95, 8.35, 0, 0.15, 0.3, 2.4, 'concreto', 0xc9c4b6);
  caja(5.95, 8.35, 0.15, 0.3, 0.45, 2.4, 'concreto', 0xc9c4b6);
  caja(5.95, 8.35, 0.3, 0.45, 0.6, 2.4, 'concreto', 0xc9c4b6);
  caja(6.15, 7.3, 0.45, 2.8, 2.3, 2.4, 'liso', MADO);
  ventana('frente', 6.25, 6.7, 0.6, 2.7, 2.3, {vidrio: VOS, marco: HIERRO});
  ventana('frente', 6.75, 7.2, 0.6, 2.7, 2.3, {vidrio: VOS, marco: HIERRO});
  for (const x of [5.95, 7.11, 8.27]) caja(x, x + 0.08, 0.45, 3, 0.72, 0.8, 'metal', HIERRO);
  for (const y of [0.47, 1.1, 1.75, 2.35, 2.92]) caja(5.95, 8.35, y, y + 0.05, 0.73, 0.79, 'metal', HIERRO);
  for (let i = 1; i < 16; i++) {
    const x = 5.98 + i * 0.148;
    caja(x, x + 0.02, 0.5, 2.94, 0.75, 0.77, 'metal', HIERRO);
  }
  for (const xc of [6.57, 7.73]) for (const y of [1.12, 2.37]) {
    cuad([xc - 0.5, y, 0.74], [xc - 0.46, y, 0.74], [xc, y + 0.25, 0.74], [xc, y + 0.29, 0.74], 'metal', HIERRO);
    cuad([xc + 0.5, y, 0.74], [xc + 0.46, y, 0.74], [xc, y + 0.25, 0.74], [xc, y + 0.29, 0.74], 'metal', HIERRO);
  }

  // brick side wall with the building name
  caja(PX - 0.1, PX + 0.08, 0, 5, 0.9, 7.6, 'ladrillo', LAD);
  caja(PX - 0.14, PX + 0.12, 5, 5.08, 0.9, 7.6, 'concreto', 0x9b958b);
  aviso('der', 2.0, 4.2, 2.75, 3.2, PX + 0.1, 'EL RISCO', {fondo: LAD, tinta: 0x1c1512});
  aviso('der', 2.45, 3.75, 2.22, 2.67, PX + 0.1, '89-72', {fondo: LAD, tinta: 0x1c1512});
  caja(PX + 0.08, PX + 0.2, 2.8, 3.1, 6.2, 6.35, 'metal', 0x333333);

  // set-back driveway garage
  caja(PX, 21, 0, 5, 7.6, 20.5, 'ladrillo', LAD);
  caja(16.9, 20.6, 0, 3.25, 7.5, 7.6, 'metal', NEGRO);
  for (const y of [0.55, 1.1, 1.65, 2.2]) caja(16.95, 20.55, y, y + 0.03, 7.47, 7.5, 'metal', 0x33333a);
  caja(16.95, 20.55, 2.32, 2.37, 7.46, 7.5, 'metal', 0x3c3c42);
  caja(16.7, 21, 3.25, 3.37, 7.42, 7.6, 'concreto', 0xd8d2c4);
  pano('frente', 18.6, 18.9, 1.4, 1.52, 7.46, 'liso', 0xe8e8e8);
  techo(16.7, 20.9, 7.7, 20.4, 5.02, 'liso', 0x5f7440);

  // garden fences
  baranda('frente', 0.05, PX, 4.95, 0.62, {alto: 1.8, color: 0xdddcd6, cada: 0.17});
  baranda('der', 0.9, 7.6, 5.08, PX, {alto: 1.4, color: 0xc9c8c2, cada: 0.2});
  baranda('frente', PX, 20.95, 5, 7.75, {alto: 1.7, color: 0x26262a, cada: 0.17});
  baranda('der', 7.75, 20.4, 5, 20.9, {alto: 1.5, color: 0x26262a, cada: 0.3});

  // ---------- helper: terrace slab with its solid parapet ----------
  function banda(f, x0, x1, zf, zw, col) {
    caja(x0, x1, f - 0.35, f, zf + 0.18, zw, 'concreto', GR2);
    caja(x0, x1, f - 0.35, f + 0.75, zf, zf + 0.18, 'concreto', col);
    caja(x0, x0 + 0.18, f, f + 0.75, zf + 0.18, zw, 'concreto', col);
    caja(x1 - 0.18, x1, f, f + 0.75, zf + 0.18, zw, 'concreto', col);
  }

  // ---------- LOWER, WIDER STEPPED STOREYS ----------
  const LX0 = 0.2, LX1 = 16.9, ZB = 37;
  const bajos = [
    {f: 4.95, zw: 10.7, h: 2.75},
    {f: 7.7, zf: 9.0, zw: 11.0, h: H},
    {f: 10.35, zf: 10.5, zw: 12.5, h: H},
    {f: 13.0, zf: 12.0, zw: 14.0, h: H}
  ];
  bajos.forEach((n, k) => {
    caja(LX0, LX1, n.f, n.f + n.h, n.zw, ZB, 'concreto', k ? 0xd8d2c5 : PARED);
    if (k) banda(n.f, LX0, LX1, n.zf, n.zw, BL);
    const a = k === 3 ? 3.8 : 0.6, b = k === 3 ? 13.4 : 16.5;
    rejilla(a, b, n.f + 0.1, n.f + 2.2, k === 3 ? 4 : 6, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0, a1, y0, y1, n.zw, {vidrio: VOS, marco: 0x6b5a48, nx: 2});
    }, {margenX: 0.14, margenY: 0});
    if (k) caja(9.9, 10.08, n.f, n.f + n.h - 0.35, n.zf + 0.18, n.zw, 'concreto', BL);
    // rear windows
    rejilla(0.8, 16.3, n.f + 0.9, n.f + 2.2, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0.4, margenY: 0});
  });

  // glazed enclosures at both ends of the last terrace
  for (const [a, b] of [[0.38, 3.6], [13.6, 16.72]]) {
    caja(a, b, 13, 15.15, 12.35, 14, 'liso', 0x8d8a84);
    ventana('frente', a + 0.05, b - 0.05, 13.75, 15.1, 12.35, {vidrio: VID, marco: MARCO, nx: 3});
    caja(a - 0.18, b + 0.18, 15.15, 15.29, 12.1, 14, 'metal', OSC);
  }
  ventana('izq', 12.45, 13.9, 13.8, 15.1, 0.38, {vidrio: VID, marco: MARCO});
  ventana('der', 12.45, 13.9, 13.8, 15.1, 16.72, {vidrio: VID, marco: MARCO});
  // roof of the wide body and its low edge
  techo(LX0, LX1, 31, ZB, 15.68, 'concreto', 0x9a978f);
  caja(LX0, LX1, 15.65, 16.3, ZB - 0.15, ZB, 'concreto', GR2);
  caja(LX0, LX0 + 0.15, 15.65, 16.1, 14, ZB - 0.15, 'concreto', GR2);
  caja(LX1 - 0.15, LX1, 15.65, 16.1, 14, ZB - 0.15, 'concreto', GR2);

  // ---------- UPPER TOWER ----------
  const X0 = 2.9, X1 = 15.6, ZW = 15.8, ZT = 31, ZG = 14.05;
  caja(X0, X1, 15.65, 26.25, ZW, ZT, 'concreto', PARED);
  // side stair / service volume
  caja(X1, 16.2, 15.65, 27.6, 22.5, ZT, 'concreto', 0xc6c4bd);

  function mirador(a, b, f, nx) {
    const y1 = f + H - 0.35;
    caja(a, b, f, y1, ZG, ZW, 'liso', 0x77797a);
    ventana('frente', a + 0.02, b - 0.02, f + 0.72, y1 - 0.03, ZG, {vidrio: VID, marco: MARCO, nx: nx, grosor: 0.05});
    ventana('izq', ZG + 0.05, ZW - 0.05, f + 0.75, y1 - 0.05, a, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('der', ZG + 0.05, ZW - 0.05, f + 0.75, y1 - 0.05, b, {vidrio: VID, marco: MARCO, grosor: 0.05});
  }
  const pisos = [
    {f: 15.65, col: BL, der: 8.95},
    {f: 18.3, col: 0xdcdbd7, der: 12.2},
    {f: 20.95, col: 0xcfcec9, der: 11.9},
    {f: 23.6, col: GR, der: 12.0}
  ];
  pisos.forEach((n, k) => {
    const f = n.f;
    banda(f, X0, X1, 13.6, ZW, n.col);
    mirador(X0 + 0.3, 5.75, f, k === 2 ? 3 : 2);
    if (k === 0) {
      mirador(n.der, 12.1, f, 1);
      mirador(12.2, X1 - 0.3, f, 2);
    } else {
      mirador(n.der, X1 - 0.3, f, k === 2 ? 4 : 2);
      caja(8.9, 9.08, f, f + H - 0.35, 13.78, ZW, 'concreto', GR2);
    }
    // recessed glazing behind the central terraces
    ventana('frente', 5.95, 8.8, f + 0.08, f + 2.2, ZW, {vidrio: VOS, marco: MARCO, nx: 3});
    if (k > 0) {
      ventana('frente', 9.2, n.der - 0.1, f + 0.08, f + 2.2, ZW, {vidrio: VOS, marco: MARCO, nx: 3});
      caja(6.0, 8.6, f + 0.7, f + 0.86, 13.8, 14.0, 'liso', 0x566b3a);
      caja(6.0, 8.6, f, f + 0.7, 13.78, 14.0, 'concreto', GR);
    }
    // side windows
    for (const [z0, z1] of [[17.4, 18.3], [20.2, 21.3]]) {
      ventana('der', z0, z1, f + 0.95, f + 2.15, X1, {vidrio: VID, marco: MARCO});
    }
    for (const [z0, z1] of [[24, 25.2], [27.6, 28.8]]) {
      ventana('der', z0, z1, f + 0.95, f + 2.15, 16.2, {vidrio: VID, marco: MARCO});
    }
    for (const [z0, z1] of [[17.4, 18.3], [20.6, 21.7], [24.4, 25.5], [28, 29.1]]) {
      ventana('izq', z0, z1, f + 0.95, f + 2.15, X0, {vidrio: VID, marco: MARCO});
    }
    // back
    rejilla(X0 + 0.3, X1 - 0.3, f + 0.85, f + 2.15, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZT, {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0.35, margenY: 0});
  });

  // ---------- PENTHOUSE AND DARK SLOPED ROOF ----------
  const FP = 26.25, YT = 28.9, ZP = 17;
  caja(X0, X1, FP, YT, ZP, ZT, 'concreto', PARED);
  banda(FP, X0, X1, 13.8, ZP, 0xa3a29c);
  rejilla(X0 + 0.9, X1 - 0.9, FP + 0.08, FP + 2.3, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZP, {vidrio: VOS, marco: MARCO, nx: 2});
  }, {margenX: 0.08, margenY: 0});
  caja(X0, X1, 28.55, YT, 15.3, ZP, 'metal', OSC);
  // sloping ends of the roof
  for (const [a, b, out] of [[X0, X0 + 0.85, X0], [X1 - 0.85, X1, X1]]) {
    inclinado(a, b, 27.0, 13.85, YT + 0.02, 15.35, 'liso', OSC);
    for (const x of [a, b]) {
      const c = x === out ? PARED : 0x8f8c86;
      cuad([x, 27.0, 13.85], [x, 28.88, 15.33], [x, 28.88, ZP], [x, 27.0, ZP], 'concreto', c);
    }
  }
  // low ridge roof
  inclinado(X0, X1, YT, 15.3, 29.18, 17.6, 'liso', OSC);
  inclinado(X0, X1, 29.18, 17.6, YT + 0.01, 21.5, 'liso', 0x4a4340);
  for (const x of [X0, X1]) {
    cuad([x, YT, 15.3], [x, 29.18, 17.6], [x, YT, 21.5], [x, YT, 17.6], 'concreto', PARED);
  }
  techo(X0, X1, 21.5, ZT, YT + 0.02, 'concreto', 0x918e87);
  caja(X0, X1, YT, 29.1, ZT - 0.15, ZT, 'concreto', GR);
  caja(X0, X0 + 0.15, YT, 29.1, 21.5, ZT - 0.15, 'concreto', GR);
  caja(X1 - 0.15, X1, YT, 29.1, 21.5, ZT - 0.15, 'concreto', GR);
  // penthouse side and rear windows
  ventana('der', 18.2, 19.2, 27.2, 28.4, X1, {vidrio: VID, marco: MARCO});
  ventana('izq', 18.2, 19.2, 27.2, 28.4, X0, {vidrio: VID, marco: MARCO});
  ventana('izq', 24.4, 25.5, 27.2, 28.4, X0, {vidrio: VID, marco: MARCO});
  rejilla(X0 + 0.3, X1 - 0.3, FP + 0.85, FP + 2.15, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZT, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.35, margenY: 0});
}
