export const medidas = { ancho: 10, fondo: 26.7, alto: 13.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x222326, NEGRO2 = 0x18191b, CAFE = 0x7b5444, ORO = 0x94733f, ORO2 = 0xc39d5c;
  const GRIS = 0x8d897f, VID = 0x39444a, VIDC = 0x7d8b90, OSC = 0x2b211c;
  const W = 1.9;   // upper facade plane
  const F = 0.15;  // shopfront plane
  const S = 0.3;   // left side wall plane

  // ---------- MASSING ----------
  caja(S, 10, 0, 11.4, W, 26.7, 'concreto', GRIS);
  caja(0, 8.7, 0, 5.1, F, 3.6, 'liso', OSC);
  caja(8.7, 10, 2.75, 5.1, F, W, 'liso', OSC);
  caja(9.88, 10, 0, 2.75, F, W, 'liso', OSC);
  techo(S, 10, W, 26.7, 11.42, 'concreto', 0x55565a);

  // ---------- GLASS SHOPFRONT ----------
  caja(0, 4.9, 5.0, 5.22, -0.1, 3.7, 'metal', 0xa58a5c);
  caja(4.9, 10, 5.06, 5.3, -0.1, W, 'metal', 0xa58a5c);
  caja(0, 4.9, 3.42, 3.54, 0.02, F, 'metal', ORO);
  caja(4.9, 10, 3.42, 3.54, 0.02, F, 'metal', ORO);
  caja(0, 10, 2.66, 2.78, 0.02, F, 'metal', ORO);
  caja(0, 8.7, 0, 0.12, 0.04, F, 'metal', 0x4a3a28);
  for (const x of [0, 4.82, 8.6, 9.86]) caja(x, x + 0.14, 0, 5.05, 0, F, 'metal', 0x6b4c30);
  // upper glazing
  rejilla(0.14, 4.82, 3.54, 5.0, 5, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, F, {vidrio: 0x59666b, marco: ORO, grosor: 0.05, ny: 2}));
  rejilla(4.96, 9.86, 3.54, 5.06, 6, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, F, {vidrio: 0x59666b, marco: ORO, grosor: 0.05, ny: 2}));
  // doors and ground glazing
  rejilla(0.14, 4.82, 0.12, 2.66, 5, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, F, {vidrio: 0x2f3b38, marco: ORO, grosor: 0.08, ny: 2}));
  rejilla(4.96, 8.6, 0.12, 2.66, 4, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, F, {vidrio: 0x2b3233, marco: ORO, grosor: 0.08, ny: 2}));
  for (const x of [1.96, 3.0, 6.7, 7.0]) caja(x, x + 0.04, 0.95, 1.5, 0.03, F, 'metal', 0xc8b27c);
  // signs
  aviso('frente', 0.95, 4.75, 2.82, 3.38, 0.1, '((ZOONORAMA))', {fondo: 0x2a2c2b, tinta: 0x45c6bd});
  caja(0.24, 0.84, 2.82, 3.4, 0.05, F, 'metal', 0x8a6538);
  caja(0.34, 0.74, 2.92, 3.3, 0.02, 0.06, 'metal', 0xc09a5a);
  aviso('frente', 5.05, 7.55, 2.8, 3.4, 0.1, 'GYAL', {fondo: 0x2a2626, tinta: 0xf1eef5});
  // purple figure over the letter A
  cuad([6.32, 2.86, 0.05], [6.82, 2.86, 0.05], [6.68, 3.3, 0.05], [6.44, 3.3, 0.05], 'liso', 0x7d5fae);
  cuad([6.42, 3.25, 0.045], [6.56, 3.2, 0.045], [6.5, 3.5, 0.045], [6.4, 3.5, 0.045], 'liso', 0x8d6fc0);
  cuad([6.58, 3.2, 0.045], [6.72, 3.25, 0.045], [6.74, 3.5, 0.045], [6.64, 3.5, 0.045], 'liso', 0x8d6fc0);
  aviso('frente', 7.75, 9.8, 2.84, 3.36, 0.1, 'ALFFA', {fondo: 0x2b2222, tinta: 0xa8433c});
  aviso('frente', 8.02, 8.36, 1.7, 2.02, 0.06, '18+', {fondo: 0xd9b52e, tinta: 0x222222});
  // recessed club entrance
  pano('frente', 8.7, 9.88, 0, 2.75, W - 0.02, 'liso', 0x171415);
  ventana('frente', 8.8, 9.8, 0.05, 2.4, W - 0.03, {vidrio: 0x1d2022, marco: 0x4b3529, nx: 2});

  // left return of the shopfront
  pano('izq', 0.15, 3.6, 0, 1.0, -0.0, 'liso', 0xa9aaa8);
  rejilla(0.2, 3.55, 1.75, 4.95, 4, 1, (a, b, c, d) =>
    ventana('izq', a, b, c, d, 0.07, {vidrio: 0x65736f, marco: ORO, grosor: 0.05, saliente: 0.05, ny: 4}));
  pano('izq', 0.2, 3.6, 1.0, 1.35, 0, 'liso', 0xd5a52c);
  pano('izq', 0.2, 3.6, 0.8, 1.0, 0, 'liso', 0x202020);

  // ---------- UPPER FACADE ----------
  pano('frente', S, 10, 6.5, 11.4, W - 0.02, 'liso', NEGRO);
  for (let i = 1; i < 14; i++) pano('frente', 0.5, 9.5, 6.9 + i * 0.3, 6.92 + i * 0.3, W - 0.03, 'liso', 0x303136);
  // projecting brown frame
  const Z = 1.15;
  caja(0, 10, 11.1, 11.65, Z, W + 0.2, 'liso', CAFE);
  caja(0, 0.5, 6.45, 11.1, Z, W + 0.2, 'liso', CAFE);
  caja(9.5, 10, 6.45, 11.1, Z, W, 'liso', CAFE);
  caja(0.5, 4.6, 6.45, 6.9, Z, W, 'liso', CAFE);
  caja(7.6, 9.5, 6.45, 6.9, Z, W, 'liso', CAFE);
  // central black projecting box
  caja(4.6, 7.6, 5.2, 10.2, 0.5, W, 'liso', NEGRO2);
  for (const x of [5.6, 6.6]) pano('frente', x, x + 0.02, 5.3, 10.2, 0.49, 'liso', 0x2c2d31);
  // right-hand window
  ventana('frente', 7.75, 9.4, 7.1, 9.9, W - 0.03, {vidrio: 0x252b31, marco: 0x151517, nx: 2, ny: 2});
  pano('frente', 7.7, 9.0, 10.3, 11.0, W - 0.04, 'liso', 0x5d6467);
  // exposed brick at the right edge
  pano('frente', 9.45, 10, 5.3, 6.45, W - 0.02, 'ladrillo', 0xa29a8c);

  // golden panel
  const G = W - 0.08;
  cuad([1.15, 10.1, G], [3.0, 10.1, G], [2.75, 9.2, G], [1.25, 9.2, G], 'metal', ORO2);
  cuad([1.25, 9.2, G], [2.75, 9.2, G], [2.35, 7.1, G], [1.45, 7.1, G], 'metal', ORO2);
  for (let i = 1; i < 5; i++) {
    const x = 1.2 + i * 0.32, xb = 1.45 + i * 0.18;
    cuad([x, 10.08, G - 0.01], [x + 0.02, 10.08, G - 0.01], [xb + 0.02, 7.12, G - 0.01], [xb, 7.12, G - 0.01], 'liso', 0x9b7a42);
  }
  // fan of golden slats
  for (let i = 0; i < 7; i++) {
    const t0 = i / 7, t1 = t0 + 0.085;
    const xl = t => 3.03 - 0.25 * t, yl = t => 10.1 - 0.9 * t, yr = t => 10.1 - 0.4 * t;
    cuad([xl(t0), yl(t0), G], [4.6, yr(t0), G], [4.6, yr(t1), G], [xl(t1), yl(t1), G], 'metal', ORO2);
  }

  // ALFFA lettering, made of strokes
  const L = W - 0.12, LC = 0xa0655c;
  const tr = (x0, y0, x1, y1, w) =>
    cuad([x0, y0, L], [x0 + w, y0, L], [x1 + w, y1, L], [x1, y1, L], 'liso', LC);
  const bar = (a, b, y) => caja(a, b, y, y + 0.11, L, W, 'liso', LC);
  const letraA = x => {
    tr(x, 10.4, x + 0.32, 10.98, 0.14);
    tr(x + 0.64, 10.4, x + 0.32, 10.98, 0.14);
    bar(x + 0.3, x + 0.5, 10.5);
  };
  letraA(1.9);
  caja(2.78, 2.91, 10.4, 10.98, L, W, 'liso', LC); bar(2.91, 3.3, 10.4);
  for (const x of [3.45, 4.1]) {
    caja(x, x + 0.13, 10.4, 10.98, L, W, 'liso', LC);
    bar(x + 0.13, x + 0.54, 10.87);
    bar(x + 0.13, x + 0.46, 10.64);
  }
  letraA(4.72);
  aviso('frente', 4.0, 5.1, 10.2, 10.39, L, 'DISCO', {fondo: NEGRO, tinta: 0xe0bd62});

  // ---------- ATTIC AND TERRACE ----------
  baranda('frente', 0.1, 9.9, 11.65, Z + 0.15, {alto: 0.8, color: 0x1b1c1e, cada: 0.9});
  baranda('izq', Z + 0.15, 2.1, 11.65, 0.1, {alto: 0.8, color: 0x1b1c1e, cada: 0.5});
  caja(S, 4.7, 11.4, 13.35, 3.2, 15, 'liso', NEGRO);
  caja(4.7, 9.8, 11.4, 13.75, 3.2, 15, 'liso', NEGRO);
  caja(S, 4.75, 13.35, 13.5, 3.0, 15.1, 'metal', 0x2a2b2d);
  caja(4.7, 9.9, 13.75, 13.9, 3.0, 15.1, 'metal', 0x2a2b2d);
  rejilla(0.4, 4.65, 11.95, 13.3, 4, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 3.2, {vidrio: VIDC, marco: 0x303335, grosor: 0.05}));
  for (let i = 1; i < 6; i++) pano('frente', 4.7 + i * 0.85, 4.72 + i * 0.85, 11.5, 13.7, 3.19, 'liso', 0x34353a);
  rejilla(3.4, 7.4, 11.9, 13.25, 3, 1, (a, b, c, d) =>
    pano('izq', a + 0.05, b - 0.05, c, d, S - 0.02, 'liso', 0xaaa296));
  rejilla(7.6, 14.9, 11.9, 13.25, 5, 1, (a, b, c, d) =>
    ventana('izq', a, b, c, d, S, {vidrio: 0x6d7b7c, marco: 0x222426, grosor: 0.05, nx: 2}));
  // rear glazed pergola
  caja(S, 9.8, 13.1, 13.25, 15, 26.5, 'metal', 0x242628);
  for (let i = 0; i <= 5; i++) {
    const z = 15.1 + i * 2.24;
    caja(S, S + 0.12, 11.4, 13.1, z, z + 0.12, 'metal', 0x222426);
    caja(9.68, 9.8, 11.4, 13.1, z, z + 0.12, 'metal', 0x222426);
  }
  rejilla(15.2, 26.4, 11.45, 13.1, 5, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, S + 0.08, {vidrio: 0x65756f, marco: 0x222426, grosor: 0.05, nx: 3, ny: 2});
    pano('der', a, b, c, d, 9.76, 'vidrio', 0x65756f);
  });
  rejilla(S, 9.8, 11.45, 13.1, 5, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 26.35, {vidrio: 0x65756f, marco: 0x222426, grosor: 0.05, nx: 2}));
  // roof equipment
  caja(6.5, 8.2, 13.25, 13.8, 18, 20, 'metal', 0x8c9092);

  // ---------- LEFT SIDE ----------
  pano('izq', W + 0.2, 26.7, 6.0, 11.4, S - 0.015, 'liso', NEGRO);
  pano('izq', 2.1, 4.9, 6.0, 11.0, S - 0.025, 'ladrillo', 0x4a423d);
  for (let i = 0; i < 9; i++) {
    const z = 5 + i * 2.6;
    caja(S - 0.06, S, 0, 6.0, z, z + 0.14, 'concreto', 0x9b968a);
  }
  caja(S - 0.1, S, 5.9, 6.05, 2.1, 26.7, 'liso', 0x3a3632);
  // tall workshop windows
  for (const z of [7.6, 10.4, 14.6, 17.4, 21.6, 24.0])
    ventana('izq', z, z + 1.9, 6.7, 10.5, S - 0.02, {vidrio: 0x525d62, marco: 0x141517, nx: 3, ny: 5});
  // ventilation outlets
  for (const z of [6.4, 9.75, 13.4, 20.2]) {
    caja(0.02, S, 10.0, 10.45, z, z + 0.45, 'metal', 0xb0b4b5);
    caja(0.02, 0.2, 9.75, 10.0, z + 0.05, z + 0.4, 'metal', 0x94999b);
  }
  // graffiti
  for (let i = 0; i < 5; i++) {
    const z = 2.4 + i * 0.48, x = S - 0.04, y = 7.3;
    const g = (z0, y0, z1, y1) =>
      cuad([x, y0, z0], [x, y0, z0 + 0.1], [x, y1, z1 + 0.1], [x, y1, z1], 'liso', 0x4c9fa6);
    g(z, y, z + 0.25, y + 1.3);
    g(z + 0.3, y + 0.1, z + 0.05, y + 1.2);
    g(z + 0.1, y + 0.6, z + 0.35, y + 0.75);
  }
  // pipes
  caja(S - 0.1, S, 4.1, 4.2, 3.7, 25, 'metal', 0x9a6a55);
  caja(S - 0.1, S, 3.8, 3.87, 3.7, 20, 'metal', 0x8b8880);
  caja(S - 0.12, S, 0, 6, 3.75, 3.87, 'metal', 0xa8674e);
  // blue parking booth, notices and stripe
  caja(0.04, S, 0, 2.55, 5.6, 9.4, 'liso', 0x4b9fb8);
  caja(0, S, 2.55, 2.68, 5.4, 9.6, 'metal', 0x2f6f86);
  ventana('izq', 6.0, 7.6, 1.1, 2.2, 0.06, {vidrio: 0x1e2628, marco: 0x2c6c84, saliente: 0.05});
  pano('izq', 8.1, 9.0, 0.05, 2.2, 0.03, 'liso', 0x2c6c84);
  pano('izq', 3.6, 5.6, 1.0, 1.35, S - 0.02, 'liso', 0xd5a52c);
  pano('izq', 3.6, 5.6, 0.8, 1.0, S - 0.02, 'liso', 0x202020);
  aviso('izq', 4.0, 5.3, 1.5, 2.4, S - 0.03, 'PARQUEADERO', {fondo: 0xe2c531, tinta: 0x2a2a22});

  // ---------- RIGHT SIDE (party wall) ----------
  pano('der', W, 26.7, 6.0, 11.4, 10, 'ladrillo', 0x8b8176);

  // ---------- BACK ----------
  pano('fondo', S, 10, 6.0, 11.4, 26.7, 'liso', NEGRO);
  rejilla(0.8, 9.5, 6.7, 10.5, 4, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 26.7, {vidrio: 0x525d62, marco: 0x141517, nx: 3, ny: 4, saliente: 0}), {margenX: 0.3});
  pano('fondo', 4.2, 6.2, 0, 2.6, 26.7, 'metal', 0x4a4d50);
}
