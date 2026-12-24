export const medidas = { ancho: 18.1, fondo: 26.4, alto: 11.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa9a69c, GRIS2 = 0x98968e, CREMA = 0xcfc9b8, OSC = 0x262a32, LAD = 0xa8603f;
  const PERS = 0x85888b, MET = 0xb4b8ba, VID = 0x7f97a6, JUNTA = 0x7f7d76, NEGRO = 0x17181a;
  const R = 13.7;      // right face of the upper floors
  const L = 4.0;       // left face of the upper floors
  const ZF = 0.25;     // front plane of the upper floors
  const ZM = 17;       // end of the tall volume

  // ---------- GROUND FLOOR ----------
  caja(0, 12.6, 0, 3.5, 0.8, 26.3, 'concreto', CREMA);
  caja(12.6, 13.5, 0, 3.5, 5, 26.3, 'concreto', GRIS2);
  caja(13.5, 13.9, 0, 3.5, 0.75, 26.3, 'ladrillo', LAD);
  // slab and grey projecting band
  caja(0, 13.9, 3.5, 5.0, 0, 26.3, 'concreto', GRIS);
  caja(0, 13.9, 5.0, 5.35, 0, 0.2, 'concreto', GRIS);
  caja(0, 0.2, 5.0, 5.35, 0.2, 26.3, 'concreto', GRIS);
  caja(0.2, L, 5.0, 5.35, 26.1, 26.3, 'concreto', GRIS);
  techo(0.2, L, 0.2, 26.1, 5.02, 'concreto', 0x8d8a83);
  for (const y of [3.95, 4.4, 4.87]) {
    pano('frente', 0, 13.9, y, y + 0.025, -0.012, 'liso', JUNTA);
    pano('izq', 0, 26.3, y, y + 0.025, -0.012, 'liso', JUNTA);
  }
  caja(0, 13.9, 3.46, 3.56, -0.05, 0.05, 'liso', CREMA);
  pano('der', 3, 26.3, 3.5, 5.0, 13.915, 'ladrillo', LAD);
  // beam above the shutter
  caja(0, 12.6, 3.0, 3.5, 0.68, 0.82, 'liso', CREMA);

  // big roller shutter
  pano('frente', 4.0, 12.1, 0, 3.0, 0.785, 'metal', PERS);
  for (let i = 0; i < 27; i++) {
    const y = 0.05 + i * 0.109;
    caja(4.0, 12.1, y, y + 0.06, 0.75, 0.8, 'metal', PERS);
  }
  caja(3.7, 4.0, 0, 3.0, 0.62, 0.82, 'liso', 0xdedbd0);
  caja(12.1, 12.6, 0, 3.5, 0.62, 0.82, 'liso', 0xdedbd0);
  pano('frente', 12.24, 12.42, 2.45, 2.65, 0.605, 'liso', 0xd9c22e);
  pano('frente', 3.77, 3.93, 2.45, 2.65, 0.605, 'liso', 0xd9c22e);

  // Tostao shopfront
  pano('frente', 0.25, 3.7, 0, 3.0, 0.785, 'liso', 0x1d1a18);
  ventana('frente', 0.3, 2.35, 0.75, 2.9, 0.77, {vidrio: 0x3a3f42, marco: 0x1b1b1c, nx: 2, ny: 1});
  caja(0.3, 2.35, 0, 0.72, 0.7, 0.8, 'liso', 0x5b4129);
  ventana('frente', 2.45, 3.65, 0.05, 2.9, 0.77, {vidrio: 0x2f3437, marco: 0x1b1b1c, nx: 2, ny: 1});
  pano('frente', 1.2, 1.6, 1.5, 1.85, 0.69, 'liso', 0xc9a94a);
  caja(0, 0.25, 0, 3.0, 0.62, 0.82, 'liso', 0xdedbd0);

  // recessed staircase
  pano('frente', 12.6, 13.5, 0, 3.5, 4.98, 'liso', 0x2b2623);
  for (let i = 0; i < 12; i++) {
    caja(12.6, 13.5, 0, 0.2 * (i + 1), 1.1 + i * 0.32, 1.1 + (i + 1) * 0.32 + 0.02, 'concreto', 0x6b4a3a);
  }
  cuad([12.64, 0.95, 0.9], [12.64, 1.02, 0.9], [12.64, 3.3, 4.7], [12.64, 3.23, 4.7], 'metal', MET);
  aviso('frente', 13.53, 13.87, 1.5, 2.6, 0.735, 'PARKING', {fondo: 0x1b1a1c, tinta: 0xe8dcd0});
  aviso('frente', 12.7, 13.1, 3.65, 3.83, -0.03, '127', {fondo: 0x2a2b30, tinta: 0xd8d8d8});

  // ---------- TOSTAO' SIGN ----------
  caja(0.05, 3.95, 3.95, 5.45, -0.2, 0.03, 'metal', 0xb9bbb8);
  for (let i = 0; i < 27; i++) {
    const x = 0.1 + i * 0.144;
    caja(x, x + 0.06, 3.95, 5.45, -0.225, -0.19, 'metal', 0xc6c8c5);
  }
  const zl = -0.24;
  const barra = (a, b, c, d) => caja(a, b, c, d, zl, -0.19, 'liso', NEGRO);
  const y0 = 4.5, y1 = 5.15;
  const letraT = (x) => { barra(x, x + 0.46, y1 - 0.14, y1); barra(x + 0.16, x + 0.3, y0, y1 - 0.14); };
  const disco = (cx, cy, r, z, n, mat, col) => {
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 0.5) * 2 * Math.PI / n, c = (i + 1) * 2 * Math.PI / n;
      cuad([cx, cy, z], [cx + r * Math.cos(a), cy + r * Math.sin(a), z],
        [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
        [cx + r * Math.cos(c), cy + r * Math.sin(c), z], mat, col);
    }
  };
  const galleta = (cx) => {
    const cy = (y0 + y1) / 2;
    disco(cx, cy, 0.36, zl, 8, 'liso', NEGRO);
    disco(cx, cy, 0.29, zl - 0.012, 8, 'liso', 0xc79a45);
    for (const d of [-0.12, 0, 0.12]) {
      cuad([cx - 0.2 + d, cy - 0.13 - d, zl - 0.022], [cx - 0.17 + d, cy - 0.17 - d, zl - 0.022],
        [cx + 0.2 + d, cy + 0.13 - d, zl - 0.022], [cx + 0.17 + d, cy + 0.17 - d, zl - 0.022], 'liso', 0x3b2a18);
    }
  };
  letraT(0.42);
  galleta(1.27);
  // S
  barra(1.7, 2.1, y1 - 0.13, y1);
  barra(1.7, 1.83, 4.88, y1 - 0.13);
  barra(1.7, 2.1, 4.76, 4.89);
  barra(1.97, 2.1, y0 + 0.13, 4.76);
  barra(1.7, 2.1, y0, y0 + 0.13);
  letraT(2.16);
  // A
  cuad([2.62, y0, zl], [2.76, y0, zl], [2.96, y1, zl], [2.83, y1, zl], 'liso', NEGRO);
  cuad([3.03, y0, zl], [3.17, y0, zl], [2.97, y1, zl], [2.84, y1, zl], 'liso', NEGRO);
  barra(2.75, 3.05, 4.64, 4.75);
  galleta(3.47);
  barra(3.82, 3.89, 5.02, 5.25);
  aviso('frente', 1.45, 2.65, 4.1, 4.36, -0.235, 'Café & Pan', {fondo: 0xbfc1be, tinta: 0x222222});

  // ---------- SECOND FLOOR (open front terrace behind louvres) ----------
  caja(L, R, 5.0, 6.7, 2.6, ZM, 'concreto', GRIS);
  pano('frente', L, R, 5.0, 6.7, 2.585, 'liso', 0x3a3d42);
  ventana('frente', 6.2, 12.6, 5.1, 6.6, 2.58, {vidrio: 0x46525b, marco: 0x55585b, nx: 5, ny: 1});
  for (const x of [5.3, 8.6, 11.9]) caja(x, x + 0.25, 5.0, 6.7, 0.6, 0.85, 'concreto', 0x74746f);
  for (const x of [L, 5.6, 7.25, 8.9, 10.5, 12.1, R - 0.06])
    caja(x, x + 0.06, 5.0, 6.7, 0.3, 0.36, 'metal', 0x55585c);
  caja(R - 0.08, R - 0.02, 5.0, 6.7, 1.4, 1.46, 'metal', 0x55585c);
  for (let i = 0; i < 14; i++) {
    const y = 5.38 + i * 0.094;
    caja(L, R, y, y + 0.045, 0.24, 0.32, 'metal', 0x8b8f94);
    caja(R - 0.05, R + 0.02, y, y + 0.045, 0.32, 2.62, 'metal', 0x6f7377);
  }
  aviso('frente', 8.1, 9.6, 5.4, 6.12, 0.2, 'SE ARRIENDA LOCAL 320 399 56 54', {fondo: 0xf0f0ec, tinta: 0x1d2024});
  caja(8.1, 9.6, 5.4, 6.12, 0.21, 0.26, 'liso', 0xe6e6e2);

  // ---------- DARK FASCIA ----------
  caja(L, R, 6.7, 8.2, ZF, ZM, 'concreto', GRIS);
  caja(L, R + 0.03, 6.7, 8.2, ZF - 0.05, ZF + 0.02, 'liso', OSC);
  pano('der', ZF, 2.6, 6.7, 8.2, R + 0.03, 'liso', OSC);
  for (const y of [7.08, 7.45, 7.82]) {
    pano('frente', L, R, y, y + 0.02, ZF - 0.06, 'liso', 0x14161a);
    pano('izq', ZF, 8.5, y, y + 0.02, L - 0.012, 'liso', JUNTA);
    pano('der', ZF, 2.6, y, y + 0.02, R + 0.04, 'liso', 0x14161a);
  }
  // BXT sign
  caja(5.8, 11.9, 6.77, 8.12, 0.02, 0.22, 'liso', 0x1c1f28);
  disco(6.98, 7.45, 0.55, 0.005, 12, 'liso', 0xd3d8d4);
  disco(6.98, 7.45, 0.47, -0.005, 12, 'liso', 0x1c1f28);
  disco(6.98, 7.45, 0.44, -0.012, 12, 'liso', 0x8fa79c);
  disco(6.98, 7.45, 0.41, -0.02, 12, 'liso', 0x1c1f28);
  aviso('frente', 6.62, 7.34, 7.25, 7.65, -0.03, 'BXT', {fondo: 0x1c1f28, tinta: 0xf2f2ee});
  aviso('frente', 7.75, 11.5, 7.4, 7.85, 0.005, 'BOXING-CROSS TRAINING', {fondo: 0x1c1f28, tinta: 0xe9e9e6});
  aviso('frente', 7.75, 11.5, 7.02, 7.3, 0.005, '716 7582   305 8157244   @BXBXT_127', {fondo: 0x1c1f28, tinta: 0xdcdcda});
  for (const x of [6.4, 8.8, 11.0]) {
    caja(x, x + 0.04, 8.08, 8.24, -0.25, 0.24, 'metal', NEGRO);
    caja(x - 0.08, x + 0.12, 8.12, 8.24, -0.33, -0.22, 'metal', NEGRO);
  }

  // ---------- THIRD FLOOR ----------
  caja(L, R, 8.2, 11.15, ZF, ZM, 'concreto', GRIS);
  // front curtain wall, 4 bays
  pano('frente', L, R, 8.2, 11.15, ZF - 0.02, 'vidrio', VID);
  const filas = [8.2, 8.48, 9.36, 10.25, 11.09];
  for (const y of filas) {
    caja(L - 0.06, R + 0.06, y, y + 0.06, ZF - 0.08, ZF + 0.02, 'metal', MET);
    caja(L - 0.06, L + 0.02, y, y + 0.06, ZF, 2.6, 'metal', MET);
    caja(R - 0.02, R + 0.06, y, y + 0.06, ZF, 2.0, 'metal', MET);
  }
  for (let i = 0; i <= 4; i++) {
    const x = L + i * (R - L - 0.05) / 4;
    caja(x, x + 0.05, 8.2, 11.15, ZF - 0.06, ZF + 0.02, 'metal', 0x8f979b);
  }
  // lower opening vents
  for (const x of [6.7, 9.3, 11.0])
    ventana('frente', x, x + 1.25, 8.27, 8.47, ZF - 0.05, {vidrio: 0x39434a, marco: 0xd0d2d2, grosor: 0.04});
  // glass corner returns
  pano('izq', ZF, 2.6, 8.2, 11.15, L - 0.02, 'vidrio', 0x8aa5b6);
  pano('der', ZF, 2.0, 8.2, 11.15, R + 0.02, 'vidrio', 0x8aa5b6);
  caja(L - 0.06, L + 0.02, 8.2, 11.15, 2.54, 2.62, 'metal', MET);
  caja(R - 0.02, R + 0.06, 8.2, 11.15, 1.96, 2.04, 'metal', MET);

  // ---------- LEFT SIDE ----------
  ventana('izq', 3.6, 8.4, 8.05, 11.0, L, {vidrio: 0x86a0b0, marco: 0xc8cbcb, nx: 4, ny: 3});
  pano('izq', 8.5, ZM, 6.7, 11.15, L - 0.015, 'ladrillo', LAD);
  ventana('izq', 11.4, 15.6, 8.7, 10.3, L - 0.015, {vidrio: 0x5d707c, marco: 0xc8c6bd, nx: 3, ny: 1});
  for (const y of [5.75, 6.25]) pano('izq', 2.6, ZM, y, y + 0.02, L - 0.012, 'liso', JUNTA);
  ventana('izq', 4.2, 7.8, 5.45, 6.5, L, {vidrio: 0x55666f, marco: 0x8f9294, nx: 3, ny: 1});

  // ---------- RIGHT SIDE ----------
  pano('der', 2.65, ZM, 5.0, 11.15, R + 0.015, 'ladrillo', LAD);
  for (let i = 0; i < 4; i++) {
    const z = 3.6 + i * 2.85;
    for (const [a, b] of [[5.5, 7.4], [8.5, 10.6]]) {
      caja(R, R + 0.08, a - 0.12, b + 0.12, z - 0.12, z + 1.32, 'liso', 0xc3beb1);
      ventana('der', z, z + 1.2, a, b, R + 0.08, {vidrio: 0x667985, marco: 0x9a9c9b, nx: 1, ny: 2});
    }
  }

  // ---------- ROOF ----------
  caja(L - 0.1, R + 0.1, 11.15, 11.75, ZF - 0.1, ZM + 0.05, 'liso', CREMA);
  caja(L - 0.25, 13.92, 11.75, 11.95, -0.1, ZM + 0.15, 'liso', 0xb9b4a6);
  techo(L, R, 0.2, ZM, 11.945, 'concreto', 0x9c9990);

  // ---------- REAR VOLUME ----------
  caja(L, 13.9, 5.0, 9.6, ZM, 26.3, 'concreto', 0xb0ada4);
  caja(L - 0.1, 13.95, 9.6, 9.8, ZM, 26.35, 'liso', CREMA);
  ventana('izq', 18, 25.3, 8.0, 9.3, L, {vidrio: 0x6d818d, marco: 0xd0d0ca, nx: 6, ny: 1});
  ventana('izq', 18, 25.3, 5.7, 7.0, L, {vidrio: 0x6d818d, marco: 0xd0d0ca, nx: 6, ny: 1});
  rejilla(4.4, 13.5, 5.2, 9.5, 4, 2, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 26.3, {vidrio: 0x6d818d, marco: 0xd0d0ca, nx: 2, ny: 1});
  }, {margenX: 0.35, margenY: 0.4});
  rejilla(18, 26, 5.2, 9.5, 3, 2, (a0, a1, b0, b1) => {
    ventana('der', a0, a1, b0, b1, 13.9, {vidrio: 0x6d818d, marco: 0xd0d0ca, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0.4});
  // rear facade of the tall volume, above the lower block
  ventana('fondo', 5.5, 12.2, 10.1, 10.9, ZM, {vidrio: 0x6d818d, marco: 0xd0d0ca, nx: 4, ny: 1});
  // ground floor back
  ventana('fondo', 1.2, 3.4, 1.0, 2.6, 26.3, {vidrio: 0x55666f, marco: 0x8f9294, nx: 2, ny: 1});
  pano('fondo', 6, 7.1, 0, 2.2, 26.32, 'metal', 0x5b5e60);

  // ---------- PARKING DECK (rear right leg of the lot) ----------
  caja(13.9, 17.95, 0, 3.0, 12.5, 26.3, 'ladrillo', LAD);
  techo(13.9, 17.95, 12.5, 26.3, 3.015, 'concreto', 0xa3a19a);
  caja(17.75, 17.95, 3.0, 4.1, 12.7, 26.3, 'ladrillo', LAD);
  caja(13.9, 17.75, 3.0, 4.1, 26.1, 26.3, 'ladrillo', LAD);
  caja(14.0, 17.95, 3.0, 4.6, 12.5, 12.7, 'concreto', GRIS);
  pano('frente', 14.4, 17.6, 0, 2.7, 12.48, 'metal', PERS);
  for (let i = 0; i < 12; i++)
    caja(14.4, 17.6, 0.05 + i * 0.22, 0.14 + i * 0.22, 12.44, 12.51, 'metal', PERS);
  aviso('frente', 14.05, 17.9, 3.1, 4.0, 12.47, 'PARQUEADERO PÚBLICO', {fondo: 0x201d1c, tinta: 0xe2b84a});
  // brick shaft projecting from the right side
  caja(13.6, 14.6, 3.0, 10.9, 14.9, 17.8, 'ladrillo', 0x99553a);
  caja(13.6, 14.7, 10.9, 11.05, 14.8, 17.9, 'liso', 0xb9b4a6);
}
