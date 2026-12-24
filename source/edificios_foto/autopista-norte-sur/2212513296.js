export const medidas = { ancho: 14.5, fondo: 8.2, alto: 4.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdedb, GRIS = 0x8f918d, OSCURO = 0x34383b, AZUL = 0x1f55c4,
        AZULTECHO = 0x3f78cf, TEJA = 0xb5603c, LADR = 0xa8593f, ACERO = 0x4a5057,
        VID = 0x2c3a44, ZOC = 0x7f827f;

  // Slab
  caja(0, 14.4, 0, 0.1, 0, 4.68, 'concreto', 0xa7a49b);
  caja(0, 6.28, 0, 0.1, 4.68, 8.08, 'concreto', 0xa7a49b);

  // Main volumes, set back behind the canopy
  caja(0.1, 6.25, 0.1, 3.35, 1.6, 8.0, 'liso', BLANCO);
  caja(6.25, 14.3, 0.1, 3.2, 1.6, 4.6, 'liso', BLANCO);
  // Plinths
  caja(0.1, 14.3, 0.1, 0.5, 1.55, 1.6, 'concreto', ZOC);
  caja(0.05, 0.1, 0.1, 0.5, 1.6, 8.0, 'concreto', ZOC);
  caja(14.3, 14.35, 0.1, 0.5, 1.6, 4.6, 'concreto', ZOC);

  // Raised right-hand band with dark clerestory windows
  caja(6.25, 14.3, 3.2, 3.86, 1.75, 4.6, 'liso', BLANCO);
  rejilla(6.45, 14.1, 3.32, 3.74, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.75, {vidrio: VID, marco: 0xe6e8e6, grosor: 0.05, nx: 2});
  }, {margenX: 0.1, margenY: 0});
  caja(6.2, 14.4, 3.86, 3.98, 1.5, 4.68, 'metal', OSCURO);
  for (let i = 0; i < 14; i++) {
    const x = 6.5 + i * 0.59;
    caja(x, x + 0.05, 3.98, 4.0, 1.55, 4.65, 'metal', 0x555b5f);
  }

  // Left wing: low gabled blue sheet roof
  cuad([0.02, 3.36, 1.5], [6.25, 3.36, 1.5], [6.25, 3.8, 4.7], [0.02, 3.8, 4.7], 'metal', AZULTECHO);
  cuad([0.02, 3.8, 4.7], [6.25, 3.8, 4.7], [6.25, 3.36, 8.08], [0.02, 3.36, 8.08], 'metal', AZULTECHO);
  for (const x of [0.1, 6.24]) {
    cuad([x, 3.33, 1.6], [x, 3.78, 4.7], [x, 3.33, 8.0], [x, 3.33, 4.7], 'liso', BLANCO);
  }
  caja(0.02, 6.25, 3.28, 3.38, 1.48, 1.6, 'metal', 0xe3e6e6);
  caja(0.02, 6.25, 3.28, 3.38, 8.0, 8.08, 'metal', 0xe3e6e6);
  caja(0.02, 6.25, 3.77, 3.83, 4.62, 4.78, 'metal', 0x315fae);

  // Long front canopy: dark sheeting with blue panels at the left
  const N = 12, W = 14.36 / N;
  for (let i = 0; i < N; i++) {
    const a = 0.02 + i * W, b = a + W;
    const c = (i < 2 || i === 3 || i === 9) ? AZULTECHO : (i % 2 ? 0x3d4246 : 0x474c50);
    cuad([a, 2.98, 0], [b, 2.98, 0], [b, 3.2, 1.62], [a, 3.2, 1.62], 'metal', c);
    caja(a, a + 0.05, 2.88, 2.98, 0.05, 1.6, 'metal', ACERO);
  }
  caja(0.02, 14.38, 2.86, 2.99, 0, 0.08, 'metal', 0xd4d8d8);
  caja(0.02, 14.38, 2.76, 2.86, 0.02, 0.1, 'metal', OSCURO);
  caja(14.3, 14.38, 2.86, 2.99, 0.05, 1.6, 'metal', ACERO);
  // Steel posts and braces
  for (const x of [0.08, 2.4, 4.7, 7.0, 9.3, 14.22]) {
    caja(x, x + 0.1, 0.1, 2.88, 0.04, 0.14, 'metal', ACERO);
    if (x < 14) cuad([x + 0.1, 2.35, 0.09], [x + 0.1, 2.45, 0.09], [x + 0.55, 2.86, 0.09], [x + 0.45, 2.86, 0.09], 'metal', ACERO);
  }

  // Front wall, left: offices and entrance
  ventana('frente', 0.35, 1.95, 1.05, 2.5, 1.6, {vidrio: VID, marco: 0xe8eaea, nx: 2, ny: 2});
  ventana('frente', 2.2, 3.1, 0.12, 2.5, 1.55, {vidrio: 0x34444e, marco: AZUL, ny: 2});
  ventana('frente', 3.3, 4.6, 1.05, 2.5, 1.6, {vidrio: VID, marco: 0xe8eaea, nx: 2, ny: 2});

  // Bicycle shelter: low clay-coloured roof and brick base
  caja(4.95, 9.2, 0.1, 0.85, 1.48, 1.6, 'ladrillo', LADR);
  cuad([4.85, 2.12, 0.35], [9.25, 2.12, 0.35], [9.25, 2.6, 1.6], [4.85, 2.6, 1.6], 'liso', TEJA);
  caja(4.85, 9.25, 2.03, 2.13, 0.33, 0.41, 'liso', 0x8f4a30);
  for (let i = 0; i <= 14; i++) {
    const x = 4.87 + i * 0.31;
    cuad([x, 2.14, 0.35], [x + 0.05, 2.14, 0.35], [x + 0.05, 2.62, 1.6], [x, 2.62, 1.6], 'liso', 0x964e33);
  }
  for (const x of [4.95, 6.35, 7.75, 9.1]) caja(x, x + 0.07, 0.1, 2.05, 0.35, 0.42, 'metal', ACERO);
  rejilla(5.05, 9.1, 1.0, 1.95, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.6, {vidrio: VID, marco: 0x5c6266, nx: 2});
  }, {margenX: 0.12, margenY: 0});
  baranda('frente', 5.05, 9.1, 0.1, 0.4, {alto: 0.85, color: 0x59616a, cada: 0.3});

  // Prefabricated concrete enclosure beside the booth
  caja(9.6, 11.5, 0.1, 2.3, 0.2, 1.6, 'concreto', GRIS);
  for (let i = 1; i < 5; i++) {
    const y = 0.1 + i * 0.44;
    caja(9.6, 11.5, y, y + 0.025, 0.18, 0.2, 'concreto', 0x686b68);
    caja(9.58, 9.6, y, y + 0.025, 0.2, 1.6, 'concreto', 0x686b68);
  }
  for (const x of [9.56, 10.5, 11.42]) caja(x, x + 0.1, 0.1, 2.36, 0.14, 0.24, 'concreto', 0x777a76);

  // Blue caXar booth
  const bx0 = 11.75, bx1 = 13.15, bz0 = 0.14, bz1 = 1.44;
  caja(bx0 - 0.03, bx1 + 0.03, 0.1, 0.22, bz0 - 0.03, bz1 + 0.03, 'liso', 0x173f96);
  caja(bx0, bx1, 0.22, 2.2, bz0, bz1, 'liso', AZUL);
  for (const x of [bx0 - 0.02, bx1 - 0.08])
    caja(x, x + 0.1, 0.22, 2.2, bz0 - 0.03, bz0, 'liso', 0x2a66da);
  caja(bx0 - 0.06, bx1 + 0.06, 2.2, 2.32, bz0 - 0.06, bz1 + 0.06, 'liso', 0x2a66da);
  const q = [[bx0 - 0.06, bz0 - 0.06], [bx1 + 0.06, bz0 - 0.06], [bx1 + 0.06, bz1 + 0.06], [bx0 - 0.06, bz1 + 0.06]];
  const t = [[12.3, 0.64], [12.6, 0.64], [12.6, 0.94], [12.3, 0.94]];
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    cuad([q[i][0], 2.32, q[i][1]], [q[j][0], 2.32, q[j][1]], [t[j][0], 2.62, t[j][1]], [t[i][0], 2.62, t[i][1]], 'liso', 0x3474e2);
  }
  caja(12.3, 12.6, 2.6, 2.68, 0.64, 0.94, 'liso', 0x2a66da);
  ventana('frente', 12.0, 12.9, 1.5, 2.0, bz0, {vidrio: 0x27323a, marco: 0x173f96, grosor: 0.05, nx: 2});
  ventana('der', 0.4, 1.15, 1.5, 2.0, bx1, {vidrio: 0x27323a, marco: 0x173f96, grosor: 0.05});
  // Shield logo
  cuad([12.0, 1.3, 0.125], [12.9, 1.3, 0.125], [12.8, 0.75, 0.125], [12.1, 0.75, 0.125], 'liso', 0xe9edf2);
  cuad([12.1, 0.75, 0.125], [12.8, 0.75, 0.125], [12.5, 0.55, 0.125], [12.4, 0.55, 0.125], 'liso', 0xe9edf2);
  aviso('frente', 12.06, 12.84, 0.86, 1.22, 0.11, 'caXar', {fondo: 0x17358a, tinta: 0xffffff});
  aviso('der', 0.4, 1.18, 0.86, 1.22, bx1 + 0.015, 'caXar', {fondo: 0x17358a, tinta: 0xffffff});

  // Front wall, right end
  ventana('frente', 13.3, 14.15, 1.05, 2.5, 1.6, {vidrio: VID, marco: 0xe8eaea, ny: 2});

  // Left side
  rejilla(2.0, 7.7, 1.15, 2.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.1, {vidrio: VID, marco: 0xe8eaea, nx: 2});
  }, {margenX: 0.25, margenY: 0});
  // Right side
  ventana('der', 2.1, 4.1, 1.15, 2.5, 14.3, {vidrio: VID, marco: 0xe8eaea, nx: 3});
  ventana('der', 2.1, 4.1, 3.34, 3.72, 14.3, {vidrio: VID, marco: 0xe8eaea, grosor: 0.05, nx: 3});

  // Back
  rejilla(0.4, 4.4, 1.3, 2.5, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 8.0, {vidrio: VID, marco: 0xe8eaea, nx: 2});
  }, {margenX: 0.25, margenY: 0});
  caja(4.9, 5.8, 0.1, 2.25, 8.0, 8.05, 'metal', 0x315fae);
  rejilla(6.6, 14.1, 1.5, 2.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 4.6, {vidrio: VID, marco: 0xe8eaea, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  // Inner side of the L
  ventana('der', 5.4, 7.2, 1.3, 2.5, 6.25, {vidrio: VID, marco: 0xe8eaea, nx: 2, saliente: 0.03});
}
