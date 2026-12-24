export const medidas = { ancho: 16.6, fondo: 24.9, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e0d6, CREMA = 0xd3ccbe, TEJA = 0xa8664a, TEJA2 = 0x7f4835;
  const MADERA = 0x43291f, ROJO = 0xa3301f, PIEDRA = 0x85796a, NEGRO = 0x26272a;
  const VID = 0x3a474d, PISO = 0x9b958a;

  // ---------- forecourt slab ----------
  caja(0.1, 16.5, 0, 0.06, 0, 8.1, 'concreto', PISO);

  // ---------- right wing: gable faces the street ----------
  const X0 = 9.3, X1 = 16.3, XC = 12.8, ZF = 1.8, ZB = 24.4;
  const yR = x => 7.35 - 0.36 * Math.abs(x - XC);
  caja(X0, X1, 0, 3.5, 2.6, ZB, 'liso', BLANCO);
  caja(X0, X1, 3.4, 6.05, ZF, ZB, 'liso', BLANCO);
  for (const z of [ZF, ZB]) {
    cuad([X0, 5.9, z], [XC, 5.9, z], [XC, yR(XC), z], [X0, yR(X0), z], 'liso', BLANCO);
    cuad([XC, 5.9, z], [X1, 5.9, z], [X1, yR(X1), z], [XC, yR(XC), z], 'liso', BLANCO);
  }
  // roof slopes with tile ribs
  const RZ0 = 1.25, RZ1 = 24.8;
  for (const xe of [9.0, 16.6]) {
    const ye = yR(xe);
    cuad([xe, ye, RZ0], [XC, 7.35, RZ0], [XC, 7.35, RZ1], [xe, ye, RZ1], 'liso', TEJA);
    for (let z = RZ0 + 0.1; z < RZ1 - 0.2; z += 0.42) {
      cuad([xe, ye + 0.03, z], [XC, 7.38, z], [XC, 7.38, z + 0.14], [xe, ye + 0.03, z + 0.14], 'liso', TEJA2);
    }
    // timber bargeboards, front and back
    for (const z of [RZ0, RZ1]) {
      cuad([xe, ye - 0.2, z], [XC, 7.15, z], [XC, 7.37, z], [xe, ye + 0.02, z], 'liso', MADERA);
    }
  }
  caja(XC - 0.13, XC + 0.13, 7.27, 7.45, RZ0, RZ1, 'liso', TEJA2);
  caja(X1, 16.42, 5.8, 6.0, ZF, ZB, 'liso', MADERA);

  // upper timber-framed window
  ventana('frente', 9.85, 15.75, 3.95, 5.6, ZF, {vidrio: VID, marco: MADERA, grosor: 0.13, saliente: 0.1, nx: 6, ny: 2});
  caja(9.3, 16.3, 5.62, 5.8, ZF - 0.12, ZF, 'liso', MADERA);
  for (let i = 0; i <= 6; i++) {
    const x = 9.85 + i * 5.9 / 6;
    const top = Math.min(yR(x - 0.06), yR(x + 0.06)) - 0.05;
    pano('frente', x - 0.06, x + 0.06, 5.8, top, ZF - 0.05, 'liso', MADERA);
  }
  // glazed gable infill
  cuad([10.9, 5.82, ZF - 0.03], [XC, 5.82, ZF - 0.03], [XC, 6.95, ZF - 0.03], [10.9, 6.3, ZF - 0.03], 'vidrio', VID);
  cuad([XC, 5.82, ZF - 0.03], [14.7, 5.82, ZF - 0.03], [14.7, 6.3, ZF - 0.03], [XC, 6.95, ZF - 0.03], 'vidrio', VID);
  // projecting white sill band and timber corbels
  caja(X0, X1, 3.25, 3.65, ZF - 0.2, 2.6, 'liso', BLANCO);
  for (let i = 0; i < 7; i++) {
    const x = 9.5 + i * 1.07;
    caja(x, x + 0.16, 3.03, 3.25, ZF - 0.1, 2.6, 'liso', MADERA);
  }

  // ground floor arch
  const arco = (cx, r, ys, z) => {
    pano('frente', cx - r, cx + r, 0.06, ys, z - 0.04, 'vidrio', VID);
    caja(cx - r - 0.18, cx - r, 0, ys, z - 0.12, z, 'liso', CREMA);
    caja(cx + r, cx + r + 0.18, 0, ys, z - 0.12, z, 'liso', CREMA);
    const n = 10, R = r + 0.18;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + r * ca, ys, z - 0.04], [cx + r * ca, ys + r * sa, z - 0.04],
           [cx + r * cb, ys + r * sb, z - 0.04], [cx + r * cb, ys, z - 0.04], 'vidrio', VID);
      cuad([cx + r * ca, ys + r * sa, z - 0.12], [cx + R * ca, ys + R * sa, z - 0.12],
           [cx + R * cb, ys + R * sb, z - 0.12], [cx + r * cb, ys + r * sb, z - 0.12], 'liso', CREMA);
      cuad([cx + r * ca, ys + r * sa, z - 0.12], [cx + r * cb, ys + r * sb, z - 0.12],
           [cx + r * cb, ys + r * sb, z], [cx + r * ca, ys + r * sa, z], 'liso', CREMA);
    }
    caja(cx - 0.04, cx + 0.04, 0, ys + r - 0.02, z - 0.1, z, 'liso', MADERA);
    caja(cx - r, cx + r, ys - 0.04, ys + 0.04, z - 0.1, z, 'liso', MADERA);
  };
  arco(11.3, 0.95, 1.8, 2.6);
  arco(14.3, 0.95, 1.8, 2.6);

  // right side: continuous timber window band above, spaced windows below
  rejilla(2.3, 23.9, 3.95, 5.6, 7, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, X1, {vidrio: VID, marco: MADERA, grosor: 0.1, nx: 4, ny: 2});
  }, {margenX: 0.22, margenY: 0});
  caja(X1, 16.42, 3.45, 3.65, ZF, ZB, 'liso', MADERA);
  for (let i = 0; i <= 7; i++) {
    const z = 2.22 + i * 21.6 / 7;
    caja(X1, 16.4, 3.65, 5.8, z, z + 0.16, 'liso', MADERA);
  }
  for (let i = 0; i < 5; i++) {
    const z = 4.4 + i * 4;
    ventana('der', z, z + 1.5, 1.0, 2.4, X1, {vidrio: VID, marco: MADERA, nx: 2, ny: 2});
  }
  // left side of the right wing, facing the court
  ventana('izq', 4.0, 5.2, 3.9, 5.2, X0, {vidrio: VID, marco: MADERA, nx: 2, ny: 2});
  ventana('izq', 20.3, 22.8, 3.9, 5.2, X0, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
  ventana('izq', 20.3, 22.8, 0.9, 2.3, X0, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
  // back
  for (const y of [0.9, 3.9]) for (const x of [10.1, 13.5]) {
    ventana('fondo', x, x + 2, y, y + 1.4, ZB, {vidrio: VID, marco: MADERA, nx: 2, ny: 2});
  }

  // ---------- chimney ----------
  caja(8.05, 9.35, 0, 6.6, 2.7, 3.8, 'liso', BLANCO);
  caja(7.95, 9.45, 6.5, 6.68, 2.6, 3.9, 'ladrillo', 0x9a6a50);
  caja(8.2, 9.2, 6.68, 7.4, 2.85, 3.65, 'liso', NEGRO);
  for (const x of [8.05, 8.6, 9.15]) for (const z of [2.7, 3.6]) {
    caja(x, x + 0.2, 6.68, 7.4, z, z + 0.2, 'ladrillo', 0x9a6a50);
  }
  caja(7.9, 9.5, 7.4, 7.55, 2.55, 3.95, 'liso', TEJA2);
  inclinado(7.9, 9.5, 7.55, 2.55, 8.0, 3.25, 'liso', TEJA);
  inclinado(7.9, 9.5, 8.0, 3.25, 7.55, 3.95, 'liso', TEJA);
  for (const x of [7.9, 9.5]) {
    cuad([x, 7.55, 2.55], [x, 7.55, 3.25], [x, 7.55, 3.95], [x, 8.0, 3.25], 'liso', TEJA2);
  }
  ventana('frente', 8.4, 9.0, 4.3, 5.4, 2.7, {vidrio: VID, marco: MADERA, nx: 1, ny: 2});

  // ---------- left wing: two storeys, set behind the court ----------
  const LX = 0.3, LZ0 = 8, LZ1 = 19, ZC = 13.5;
  const yL = z => 6.9 - 0.3 * Math.abs(z - ZC);
  caja(LX, X0, 0, 5.22, LZ0, LZ1, 'liso', BLANCO);
  cuad([LX, 5.1, LZ0], [LX, 5.1, ZC], [LX, 6.9, ZC], [LX, yL(LZ0), LZ0], 'liso', BLANCO);
  cuad([LX, 5.1, ZC], [LX, 5.1, LZ1], [LX, yL(LZ1), LZ1], [LX, 6.9, ZC], 'liso', BLANCO);
  inclinado(0, 11.5, yL(7.5), 7.5, 6.9, ZC, 'liso', TEJA);
  inclinado(0, 11.5, 6.9, ZC, yL(19.5), 19.5, 'liso', TEJA);
  for (let x = 0.08; x < 11.2; x += 0.42) {
    inclinado(x, x + 0.14, yL(7.5) + 0.03, 7.5, 6.93, ZC, 'liso', TEJA2);
    inclinado(x, x + 0.14, 6.93, ZC, yL(19.5) + 0.03, 19.5, 'liso', TEJA2);
  }
  caja(0, 11.4, 6.82, 7.0, ZC - 0.13, ZC + 0.13, 'liso', TEJA2);
  pano('frente', 0, X0, yL(7.5) - 0.18, yL(7.5) + 0.02, 7.5, 'liso', MADERA);
  pano('fondo', 0, X0, yL(19.5) - 0.18, yL(19.5) + 0.02, 19.5, 'liso', MADERA);
  for (const x of [0.9, 3.6, 6.3]) {
    ventana('frente', x, x + 1.8, 3.95, 4.95, LZ0, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
  }
  for (const y of [0.9, 3.6]) for (const x of [1.2, 4.0, 6.8]) {
    ventana('fondo', x, x + 1.6, y, y + 1.3, LZ1, {vidrio: VID, marco: MADERA, nx: 2, ny: 2});
  }

  // garage volume with lean-to tile roof
  caja(2.4, X0, 0, 2.95, 5.4, 8, 'liso', BLANCO);
  inclinado(2.1, X0, 2.95, 4.9, 3.8, 8, 'liso', TEJA);
  for (let x = 2.18; x < 9.1; x += 0.42) {
    inclinado(x, x + 0.14, 2.98, 4.9, 3.83, 8, 'liso', TEJA2);
  }
  cuad([2.4, 2.9, 5.4], [2.4, 2.9, 8], [2.4, 3.8, 8], [2.4, 3.08, 5.4], 'liso', BLANCO);
  caja(2.1, X0, 2.78, 2.95, 4.9, 5.4, 'liso', MADERA);
  for (const x of [2.8, 5.35]) {
    caja(x, x + 2.35, 0, 2.5, 5.32, 5.4, 'liso', ROJO);
    for (let i = 1; i < 6; i++) {
      const u = x + i * 2.35 / 6;
      pano('frente', u - 0.025, u + 0.025, 0.08, 2.45, 5.31, 'liso', 0x6f2017);
    }
    caja(x - 0.08, x + 2.43, 2.5, 2.62, 5.28, 5.4, 'liso', MADERA);
  }
  ventana('frente', 8.0, 8.9, 1.0, 2.2, 5.4, {vidrio: VID, marco: MADERA, nx: 2, ny: 2});
  // entrance beside the garage
  caja(0.8, 1.8, 0, 2.2, 7.92, 8, 'liso', MADERA);

  // ---------- street enclosure: stone wall, railing, gate ----------
  caja(5.1, 16.5, 0, 0.9, 0, 0.35, 'concreto', PIEDRA);
  caja(5.05, 16.55, 0.9, 0.98, 0, 0.4, 'concreto', 0xa09584);
  baranda('frente', 5.1, 16.5, 0.98, 0.18, {alto: 1.05, color: NEGRO, cada: 0.17});
  for (const x of [0.15, 2.5, 4.85]) {
    caja(x, x + 0.2, 0, 3.0, 0.05, 0.25, 'liso', MADERA);
  }
  baranda('frente', 0.35, 2.5, 0.06, 0.15, {alto: 2.35, color: NEGRO, cada: 0.15});
  baranda('frente', 2.7, 4.85, 0.06, 0.15, {alto: 2.35, color: NEGRO, cada: 0.15});
  // tiled timber canopy over the gate
  caja(0.05, 5.2, 2.85, 3.05, 0, 1.0, 'liso', MADERA);
  inclinado(0.05, 5.2, 3.05, 0, 3.4, 0.5, 'liso', TEJA);
  inclinado(0.05, 5.2, 3.4, 0.5, 3.05, 1.0, 'liso', TEJA);
  for (const x of [0.05, 5.2]) {
    cuad([x, 3.05, 0], [x, 3.05, 0.5], [x, 3.05, 1.0], [x, 3.4, 0.5], 'liso', TEJA2);
  }
  for (let x = 0.12; x < 5; x += 0.4) {
    inclinado(x, x + 0.13, 3.08, 0, 3.43, 0.5, 'liso', TEJA2);
  }

  // rental / sale banners on posts above the railing
  const cartel = (x, palabra) => {
    const w = 2.6;
    caja(x + 0.1, x + 0.2, 0.9, 3.15, 0.14, 0.24, 'metal', NEGRO);
    caja(x + w - 0.2, x + w - 0.1, 0.9, 3.15, 0.14, 0.24, 'metal', NEGRO);
    caja(x, x + w, 2.05, 3.15, 0.08, 0.14, 'liso', 0xf0efec);
    aviso('frente', x + 0.03, x + w - 0.03, 2.78, 3.12, 0.06, palabra, {fondo: 0xf0efec, tinta: 0xc3271f});
    aviso('frente', x + 0.03, x + w - 0.03, 2.43, 2.77, 0.06, '311 450 6318', {fondo: 0xf0efec, tinta: 0x1c1c1e});
    aviso('frente', x + 0.03, x + w - 0.03, 2.08, 2.42, 0.06, '301 299 6209', {fondo: 0xf0efec, tinta: 0x1c1c1e});
  };
  cartel(5.4, 'ARRIENDO');
  cartel(13.6, 'VENDO');
}
