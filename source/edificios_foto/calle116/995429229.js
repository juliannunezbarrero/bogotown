export const medidas = { ancho: 34.4, fondo: 27.7, alto: 6.8 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x222325, NEGRO2 = 0x2c2d30, GRIS = 0x7f7e72, MARRON = 0x503a34, ROSA = 0xcdb2c8;
  const AMARILLO = 0xe0aa35, TERRA = 0x925c48, BLANCO = 0xe8e8e4, VID = 0x35434a, OSC = 0x20262a;
  const CUB = 0x85827b, ACERO = 0xc2c6c9;
  const G = 0.6;           // glazing plane, recessed under the fascia
  const FB = 3.85, FT = 5.95; // fascia bottom / top
  const X = [2.3, 6.1, 9.9, 13.7, 17.5, 21.3, 25.1, 27.0, 30.8, 34.1];

  // ---------- main volumes ----------
  caja(2.3, 34.1, 0, 5.2, G, 11, 'concreto', 0x77756d);
  caja(5, 34.1, 0, 5.0, 11, 16.9, 'concreto', 0x8b887f);
  caja(2.3, 5, 0, 3.6, 11, 16.9, 'concreto', GRIS);
  caja(5, 31.9, 0, 4.8, 16.9, 21.6, 'concreto', 0x8b887f);
  caja(2.3, 5, 0, 3.6, 16.9, 21.6, 'concreto', GRIS);
  caja(21.3, 31.9, 0, 4.4, 21.6, 27.4, 'concreto', 0x949086);

  // roofs
  techo(2.5, 33.9, G, 11, 5.22, 'concreto', CUB);
  techo(5.2, 33.9, 11, 16.9, 5.02, 'concreto', CUB);
  techo(5.2, 31.7, 16.9, 21.4, 4.82, 'concreto', CUB);
  techo(21.5, 31.7, 21.6, 27.2, 4.42, 'concreto', CUB);
  techo(2.5, 5, 11, 21.4, 3.62, 'concreto', CUB);

  // parapets
  caja(2.3, 2.6, 5.2, FT, G, 11, 'concreto', GRIS);
  caja(33.85, 34.1, 5.2, FT, G, 11, 'concreto', 0x9a9488);
  caja(33.85, 34.1, 5.0, 5.4, 11, 16.9, 'concreto', 0x9a9488);
  caja(31.9, 33.85, 5.0, 5.4, 16.65, 16.9, 'concreto', 0x9a9488);
  caja(31.65, 31.9, 4.8, 5.2, 16.9, 21.6, 'concreto', 0x9a9488);
  caja(5, 21.3, 4.8, 5.2, 21.35, 21.6, 'concreto', 0x9a9488);
  caja(21.3, 31.9, 4.4, 4.8, 27.15, 27.4, 'concreto', 0x9a9488);
  caja(21.3, 21.55, 4.4, 4.8, 21.6, 27.15, 'concreto', 0x9a9488);
  caja(31.65, 31.9, 4.4, 4.8, 21.6, 27.15, 'concreto', 0x9a9488);
  // low dividing walls between the shops, on the roof
  for (let i = 1; i < 9; i++) if (i !== 7) caja(X[i] - 0.1, X[i] + 0.1, 5.2, 5.6, G, 11, 'concreto', 0x6c6a64);

  // open frame at the rear part of the left side
  for (const z of [14.4, 17.8, 21.3]) caja(2.3, 2.6, 3.6, 4.6, z, z + 0.3, 'concreto', GRIS);
  caja(2.3, 2.6, 4.6, 5.0, 11, 21.6, 'concreto', GRIS);

  // ---------- fascias ----------
  const fasC = [GRIS, NEGRO, MARRON, NEGRO2, NEGRO, NEGRO, NEGRO, TERRA, AMARILLO];
  for (let i = 0; i < 9; i++) {
    const top = i === 8 ? 6.15 : (i === 3 ? 6.05 : FT);
    caja(X[i], X[i + 1], FB, top, 0, G, i === 0 ? 'concreto' : 'liso', fasC[i]);
  }

  // ---------- buttress piers, flared at the base, chamfered at the top ----------
  function pilar(x0, x1, col, base) {
    const p = [[0, -base], [3.9, -0.26], [5.85, -0.22], [6.25, 0.1]];
    for (let k = 0; k < 3; k++) {
      const [ya, za] = p[k], [yb, zb] = p[k + 1];
      cuad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], 'concreto', col);
      cuad([x0, ya, G], [x0, ya, za], [x0, yb, zb], [x0, yb, G], 'concreto', col);
      cuad([x1, ya, za], [x1, ya, G], [x1, yb, G], [x1, yb, zb], 'concreto', col);
    }
    techo(x0, x1, 0.1, G, 6.25, 'concreto', col);
    cuad([x0, 5.2, G], [x1, 5.2, G], [x1, 6.25, G], [x0, 6.25, G], 'concreto', col);
  }
  pilar(1.9, 2.6, GRIS, 0.6);
  const pilC = [0, NEGRO2, MARRON, NEGRO, NEGRO, NEGRO, NEGRO, NEGRO, TERRA];
  for (let i = 1; i < 9; i++) if (i !== 7) pilar(X[i] - 0.18, X[i] + 0.18, pilC[i], 0.42);
  caja(26.85, 27.15, 0, FB, 0, G, 'liso', NEGRO);
  pilar(33.75, 34.1, AMARILLO, 0.3);
  // unit numbers
  aviso('frente', 9.75, 10.05, 2.7, 2.95, -0.36, 'L8', {fondo: MARRON, tinta: BLANCO});
  aviso('frente', 17.35, 17.65, 2.7, 2.95, -0.36, 'L6', {fondo: NEGRO, tinta: BLANCO});
  aviso('frente', 21.15, 21.45, 2.7, 2.95, -0.36, 'L5', {fondo: NEGRO, tinta: BLANCO});

  // ---------- awning helper ----------
  function toldo(x0, x1, yb, zb, yt, col, borde, val) {
    inclinado(x0, x1, yb, zb, yt, 0, 'liso', col);
    inclinado(x0, x1, yb - 0.03, zb, yt - 0.03, 0, 'liso', col);
    caja(x0, x1, yb - 0.07, yb + 0.02, zb - 0.02, zb + 0.05, 'metal', borde);
    if (val) cuad([x0, yb - val, zb], [x1, yb - val, zb], [x1, yb, zb], [x0, yb, zb], 'liso', col);
    caja(x0, x1, yt - 0.05, yt + 0.12, -0.14, 0.02, 'metal', borde);
    for (const x of [x0 + 0.05, x1 - 0.09])
      cuad([x, yb, zb], [x, yb - 0.06, zb], [x, yt - 0.35, 0], [x, yt - 0.05, 0], 'metal', 0x55585a);
  }

  // ---------- 1. BBC ----------
  ventana('frente', 2.75, 4.5, 0.5, 2.7, G, {vidrio: OSC, marco: 0x3a2a22, nx: 3});
  caja(2.7, 4.55, 0, 0.45, G - 0.08, G, 'liso', 0x3a2a22);
  ventana('frente', 4.65, 5.85, 0.05, 2.7, G, {vidrio: OSC, marco: 0x3a2a22, nx: 2});
  ventana('frente', 2.75, 5.85, 2.8, 3.75, G, {vidrio: OSC, marco: 0x3a2a22, nx: 4});
  toldo(2.7, 5.85, 3.0, -1.4, 3.75, NEGRO2, 0x8a8a86, 0.2);
  aviso('frente', 3.15, 5.35, 4.85, 5.6, -0.05, 'BBC', {fondo: GRIS, tinta: 0xf4f4f0});
  aviso('frente', 3.6, 4.9, 4.55, 4.8, -0.05, 'CERVECERÍA', {fondo: NEGRO, tinta: 0xf4f4f0});
  pano('frente', 2.65, 5.9, 4.35, 4.38, -0.02, 'liso', 0x55554c);

  // ---------- 2. TOTOS ----------
  rejilla(6.3, 9.7, 0.05, 2.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, G, {vidrio: OSC, marco: 0x17181a, nx: 2, ny: 3});
  }, {margenX: 0.03, margenY: 0});
  ventana('frente', 6.35, 9.65, 2.8, 3.75, G, {vidrio: OSC, marco: 0x17181a, nx: 4});
  toldo(6.35, 9.6, 3.1, -1.3, 3.75, 0x8f2430, 0xb8b4ae, 0);
  aviso('frente', 6.35, 9.6, 2.78, 3.05, -1.31, '2902552   TOTOS', {fondo: 0xa02534, tinta: 0xf0e6e4});
  aviso('frente', 6.9, 9.1, 4.05, 4.75, -0.05, 'TOTÒS', {fondo: NEGRO, tinta: 0xe0626c});
  { // chef figure
    const z = -0.05, w = 0xeeeeea;
    const q = (a, b, c, d) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', w);
    q([7.65, 5.6], [8.3, 5.6], [8.45, 5.82], [7.5, 5.82]);
    q([7.75, 5.48], [8.2, 5.48], [8.3, 5.6], [7.65, 5.6]);
    q([7.85, 5.2], [8.15, 5.25], [8.2, 5.44], [7.8, 5.44]);
    q([7.7, 4.82], [7.85, 4.82], [8.1, 5.2], [7.9, 5.2]);
    q([8.1, 5.12], [8.45, 4.98], [8.5, 5.05], [8.15, 5.22]);
    q([8.45, 4.98], [8.52, 5.0], [8.35, 5.32], [8.28, 5.28]);
  }
  caja(9.0, 9.7, 3.88, 3.98, -0.3, 0, 'metal', 0xb9bbbb);

  // ---------- 3. SIN AZUCAR ----------
  caja(10.2, 13.4, 5.75, 5.85, -0.07, 0, 'liso', 0x5d443d);
  caja(10.2, 13.4, 4.1, 4.2, -0.07, 0, 'liso', 0x5d443d);
  caja(10.2, 10.3, 4.2, 5.75, -0.07, 0, 'liso', 0x5d443d);
  caja(13.3, 13.4, 4.2, 5.75, -0.07, 0, 'liso', 0x5d443d);
  aviso('frente', 11.1, 12.5, 5.38, 5.62, -0.03, 'REPOSTERÍA', {fondo: MARRON, tinta: 0xe5dcd6});
  function ovalo(a, b, y0, y1, z, c) {
    const h = y1 - y0, m = 0.28;
    cuad([a + m, y0, z], [b - m, y0, z], [b - m, y1, z], [a + m, y1, z], 'liso', c);
    cuad([a, y0 + h * 0.3, z], [a + m, y0, z], [a + m, y1, z], [a, y1 - h * 0.3, z], 'liso', c);
    cuad([b - m, y0, z], [b, y0 + h * 0.3, z], [b, y1 - h * 0.3, z], [b - m, y1, z], 'liso', c);
  }
  ovalo(10.6, 13.0, 4.62, 5.34, -0.03, 0xd9dde6);
  ovalo(10.66, 12.94, 4.67, 5.29, -0.05, 0x3b78bd);
  aviso('frente', 10.95, 12.65, 4.87, 5.27, -0.07, 'Sin Azúcar', {fondo: 0x3b78bd, tinta: 0xffffff});
  aviso('frente', 10.95, 12.65, 4.69, 4.86, -0.07, 'Delicias que cuidan de ti', {fondo: 0xc23a40, tinta: 0xffffff});
  aviso('frente', 10.15, 13.45, 2.75, 3.4, G - 0.03, 'SIN AZÚCAR', {fondo: 0x6a4c40, tinta: 0xd8c4b4});
  ventana('frente', 10.15, 13.45, 0.05, 2.65, G, {vidrio: VID, marco: BLANCO, nx: 3});
  for (let i = 0; i <= 22; i++) caja(10.18 + i * 0.146, 10.21 + i * 0.146, 0.05, 2.65, G - 0.12, G - 0.08, 'metal', BLANCO);
  for (const y of [0.05, 1.3, 2.6]) caja(10.15, 13.45, y, y + 0.05, G - 0.14, G, 'metal', BLANCO);
  caja(10.1, 13.5, 3.5, 3.68, -0.3, G, 'metal', 0xc9c7c2);

  // ---------- 4. JADE PIMONT ----------
  caja(13.95, 17.25, 4.08, 6.1, -0.1, 0, 'liso', ROSA);
  aviso('frente', 14.95, 16.25, 5.45, 6.0, -0.13, 'JAD', {fondo: ROSA, tinta: 0x1d1a1e});
  aviso('frente', 14.5, 16.8, 4.82, 5.38, -0.13, 'Jade PIMONT', {fondo: ROSA, tinta: 0x1d1a1e});
  aviso('frente', 14.35, 16.9, 4.3, 4.68, -0.13, 'PÂTISSERIE FRANÇAISE', {fondo: ROSA, tinta: 0x1d1a1e});
  ventana('frente', 13.95, 16.1, 0.35, 3.5, G, {vidrio: VID, marco: 0x1b1c1e, nx: 2});
  caja(13.9, 16.15, 0, 0.35, G - 0.06, G, 'liso', NEGRO);
  ventana('frente', 16.25, 17.25, 0.05, 2.6, G, {vidrio: VID, marco: 0x6b4a34});
  ventana('frente', 16.25, 17.25, 2.7, 3.5, G, {vidrio: VID, marco: 0x1b1c1e});
  aviso('frente', 15.4, 16.0, 1.4, 2.2, G - 0.09, 'HORARIO', {fondo: 0x26282a, tinta: BLANCO});
  toldo(13.3, 17.3, 2.75, -1.4, 3.8, 0x1c1d20, 0xe6e6e6, 0);
  aviso('frente', 13.3, 17.3, 2.4, 2.69, -1.41, 'PÂTISSERIE FRANÇAISE', {fondo: 0x1c1d20, tinta: 0xdedede});
  for (let i = 1; i < 5; i++) // awning seams
    cuad([13.3 + i * 0.8, 2.77, -1.4], [13.33 + i * 0.8, 2.77, -1.4], [13.33 + i * 0.8, 3.82, 0], [13.3 + i * 0.8, 3.82, 0], 'liso', 0x36383c);

  // ---------- 5. MOCHI MOCHI ----------
  caja(17.75, 21.05, 4.1, 5.85, -0.06, 0, 'liso', 0x26282b);
  aviso('frente', 18.2, 20.6, 5.25, 5.72, -0.09, 'MOCHI', {fondo: 0x26282b, tinta: 0xededea});
  aviso('frente', 18.1, 20.7, 4.75, 5.22, -0.09, '·MOCHI·', {fondo: 0x26282b, tinta: 0xededea});
  aviso('frente', 18.5, 20.3, 4.4, 4.66, -0.09, 'ICE CREAM', {fondo: 0x26282b, tinta: 0xededea});
  caja(17.4, 21.2, 3.68, 3.84, -0.75, 0, 'metal', 0xe4e4e0);
  aviso('frente', 17.45, 21.15, 3.45, 3.68, -0.74, 'MOCHI·MOCHI', {fondo: NEGRO, tinta: 0xededea});
  ventana('frente', 17.75, 19.85, 2.7, 3.7, G, {vidrio: VID, marco: BLANCO});
  ventana('frente', 19.95, 21.05, 2.7, 3.7, G, {vidrio: VID, marco: BLANCO});
  ventana('frente', 17.75, 19.85, 0.1, 2.62, G, {vidrio: VID, marco: BLANCO});
  ventana('frente', 19.95, 21.05, 0.05, 2.62, G, {vidrio: VID, marco: BLANCO, nx: 2});
  for (let i = 0; i <= 22; i++) caja(17.78 + i * 0.147, 17.8 + i * 0.147, 0.1, 2.6, G - 0.11, G - 0.08, 'metal', BLANCO);
  for (let i = 0; i <= 7; i++) caja(19.98 + i * 0.147, 20.0 + i * 0.147, 2.7, 3.65, G - 0.11, G - 0.08, 'metal', BLANCO);
  for (let j = 0; j < 6; j++) for (let i = 0; i < 11; i++) { // staggered cross bars
    const a = 17.78 + i * 0.294, y = 0.3 + j * 0.42 + (i % 2) * 0.2;
    if (y < 2.6) caja(a, a + 0.294, y, y + 0.025, G - 0.11, G - 0.08, 'metal', BLANCO);
  }
  for (const y of [0.08, 2.58]) caja(17.75, 21.05, y, y + 0.05, G - 0.12, G, 'metal', BLANCO);
  aviso('frente', 17.8, 18.05, 2.35, 2.55, G - 0.13, '!', {fondo: 0xe3c12f, tinta: 0x222222});

  // ---------- 6. vacant black shop ----------
  caja(21.55, 24.85, 4.08, 4.14, -0.05, 0, 'liso', 0x3b3c40);
  caja(21.55, 24.85, 5.55, 5.6, -0.04, 0, 'liso', 0x3b3c40);
  ventana('frente', 21.55, 23.85, 2.6, 3.75, G, {vidrio: VID, marco: BLANCO});
  ventana('frente', 23.92, 24.88, 2.6, 3.75, G, {vidrio: VID, marco: BLANCO});
  ventana('frente', 21.55, 23.85, 0.2, 2.52, G, {vidrio: VID, marco: BLANCO});
  ventana('frente', 23.92, 24.88, 0.05, 2.52, G, {vidrio: VID, marco: BLANCO, grosor: 0.1});
  caja(21.5, 23.88, 0, 0.2, G - 0.08, G, 'concreto', 0xb5b2aa);
  aviso('frente', 22.5, 23.55, 1.9, 2.25, G - 0.09, 'ARRIENDA', {fondo: 0xf3f3ef, tinta: 0x3a3a3a});
  aviso('frente', 22.5, 23.55, 1.5, 1.9, G - 0.09, '310 572 6862', {fondo: 0xf3f3ef, tinta: 0x1c1c1c});
  pano('frente', 24.25, 24.55, 1.7, 1.98, G - 0.09, 'liso', 0xf0f0ec);

  // ---------- 7. UNIDOC ----------
  caja(25.35, 26.9, 3.95, 5.9, -0.5, 0, 'liso', 0x232a68);
  aviso('frente', 25.42, 26.83, 5.3, 5.8, -0.52, 'UNIDOC', {fondo: 0x232a68, tinta: 0xf2f4fa});
  aviso('frente', 25.42, 26.83, 4.85, 5.1, -0.52, 'Unidad', {fondo: 0x232a68, tinta: 0xe8ecf6});
  aviso('frente', 25.42, 26.83, 4.55, 4.82, -0.52, 'Odontológica', {fondo: 0x232a68, tinta: 0xe8ecf6});
  aviso('frente', 25.42, 26.83, 4.25, 4.52, -0.52, 'Especializada', {fondo: 0x232a68, tinta: 0xe8ecf6});
  aviso('izq', -0.46, -0.04, 4.3, 5.6, 25.33, 'UNIDOC', {fondo: 0x232a68, tinta: 0xf2f4fa});
  ventana('frente', 25.4, 26.8, 2.65, 3.7, G, {vidrio: VID, marco: BLANCO});
  ventana('frente', 25.4, 25.75, 0.05, 2.57, G, {vidrio: VID, marco: BLANCO});
  ventana('frente', 25.82, 26.8, 0.05, 2.57, G, {vidrio: VID, marco: BLANCO, grosor: 0.1});
  aviso('frente', 25.55, 26.65, 2.75, 3.3, G - 0.09, '310 572 6862', {fondo: 0xf0eeea, tinta: 0xb03030});

  // ---------- 8. BRUDER: painted mural and lettering ----------
  {
    const a = 27.15, b = 30.55, y0 = 3.98, y1 = 6.1, nx = 9, ny = 4;
    caja(a, b, y0, y1, -0.1, 0, 'liso', 0x3f8f86);
    const cols = [0x2f9a8f, 0xe07a35, 0xd2508c, 0x7fb84a, 0xe9c544, 0x3a6fae, 0xc83f3c, 0xf0dcc0, 0x71439a, 0x3bb0a0, 0xec9aa8];
    const P = (i, j) => {
      const bx = i === 0 || i === nx, by = j === 0 || j === ny;
      return [a + (b - a) * i / nx + (bx ? 0 : 0.17 * Math.sin(i * 2.3 + j * 1.9)),
              y0 + (y1 - y0) * j / ny + (by ? 0 : 0.18 * Math.sin(i * 1.7 + j * 2.7)), -0.12];
    };
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++)
      cuad(P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1), 'liso', cols[(i * 4 + j * 7 + i * j) % cols.length]);
    // strokes: [x0, x1, y0, y1] in a 1 x 1.5 letter cell
    const L = {
      B: [[0, .28, 0, 1.5], [.28, .8, 1.3, 1.5], [.28, .8, .68, .86], [.28, .8, 0, .2], [.72, 1, .86, 1.4], [.72, 1, .1, .75]],
      r: [[.1, .38, 0, 1], [.38, .9, .78, 1]],
      u: [[0, .28, 0, 1], [.68, .96, 0, 1], [.28, .68, 0, .2]],
      d: [[0, .28, .1, .95], [.68, .96, 0, 1.5], [.28, .68, 0, .2], [.28, .68, .82, 1]],
      e: [[0, .28, .05, .95], [.28, .9, 0, .18], [.28, .7, .82, 1], [.66, .92, .5, .95], [.28, .66, .42, .58]]
    };
    ['B', 'r', 'u', 'd', 'e', 'r'].forEach((c, i) => {
      const s = 0.47, ox = 27.42 + i * 0.51, oy = 4.5 + i * 0.07;
      for (const t of L[c]) caja(ox + t[0] * s, ox + t[1] * s, oy + t[2] * 0.72, oy + t[3] * 0.72, -0.22, -0.1, 'liso', 0xf0f0ec);
    });
  }
  function tubo(cx, cz, r, y0, y1, col) {
    const n = 8, q = [];
    for (let i = 0; i < n; i++) { const t = (i + 0.5) * Math.PI * 2 / n; q.push([cx + r * Math.cos(t), cz + r * Math.sin(t)]); }
    for (let i = 0; i < n; i++) {
      const u = q[i], v = q[(i + 1) % n];
      cuad([u[0], y0, u[1]], [v[0], y0, v[1]], [v[0], y1, v[1]], [u[0], y1, u[1]], 'metal', col);
    }
    for (const y of [y0, y1]) for (const k of [0, 2, 4]) {
      const g = [q[k], q[k + 1], q[(k + 2) % n], q[(k + 3) % n]];
      if (k === 0) cuad([g[0][0], y, g[0][1]], [g[1][0], y, g[1][1]], [g[2][0], y, g[2][1]], [g[3][0], y, g[3][1]], 'metal', col);
      if (k === 2) cuad([q[3][0], y, q[3][1]], [q[4][0], y, q[4][1]], [q[7][0], y, q[7][1]], [q[0][0], y, q[0][1]], 'metal', col);
      if (k === 4) cuad([q[4][0], y, q[4][1]], [q[5][0], y, q[5][1]], [q[6][0], y, q[6][1]], [q[7][0], y, q[7][1]], 'metal', col);
    }
  }
  // steel extraction duct in front of the mural
  tubo(30.1, -0.55, 0.32, 5.2, 6.6, ACERO);
  caja(30.0, 30.2, 5.3, 5.4, -0.5, 0, 'metal', 0x8d9092);
  caja(30.0, 30.2, 5.9, 6.0, -0.5, 0, 'metal', 0x8d9092);
  rejilla(27.25, 30.55, 0.05, 3.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, G, {vidrio: OSC, marco: 0x1a1a1c, nx: 2, ny: 4});
  }, {margenX: 0.03, margenY: 0});
  caja(27.1, 30.7, 3.6, 3.8, -0.7, 0, 'metal', 0xe2e0da);
  aviso('frente', 26.87, 27.13, 2.5, 2.9, -0.02, 'L3', {fondo: NEGRO, tinta: BLANCO});

  // ---------- 9. COOKING BROTHERS ----------
  aviso('frente', 31.2, 33.6, 5.3, 5.75, -0.03, 'COOKING', {fondo: AMARILLO, tinta: 0x26221c});
  aviso('frente', 31.2, 33.6, 4.78, 5.23, -0.03, 'BROTHERS', {fondo: AMARILLO, tinta: 0x26221c});
  aviso('frente', 31.9, 33.4, 4.48, 4.7, -0.03, 'Cinnamon Rolls', {fondo: AMARILLO, tinta: 0x7a5a20});
  toldo(31.0, 33.72, 3.4, -0.9, 3.75, NEGRO2, 0x3a3b3e, 0);
  aviso('frente', 31.0, 33.72, 3.08, 3.33, -0.91, 'COOKING BROTHERS', {fondo: NEGRO, tinta: 0xd9c9a0});
  pano('frente', 30.98, 33.75, 0, FB, G - 0.02, 'liso', AMARILLO);
  ventana('frente', 31.1, 32.5, 0.7, 2.9, G - 0.02, {vidrio: VID, marco: 0x3b2d24, nx: 2});
  ventana('frente', 32.65, 33.6, 0.05, 2.9, G - 0.02, {vidrio: VID, marco: 0x3b2d24, ny: 2});

  // ---------- left side (BBC terrace side) ----------
  caja(2.3, 2.6, 3.9, FT, 0.4, G, 'concreto', GRIS);
  caja(2.12, 2.3, 0, FT + 0.2, 10.6, 11.3, 'concreto', 0x88877b); // second pier
  caja(2.3, 2.6, 3.6, FT + 0.2, 11, 11.3, 'concreto', 0x88877b);
  caja(2.22, 2.3, 5.75, 5.95, G, 10.6, 'concreto', 0x8a897d);     // coping band
  rejilla(2.6, 10.5, 0.7, 3.5, 5, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 2.3, {vidrio: OSC, marco: 0x3a2a22, nx: 2, ny: 2});
  }, {margenX: 0.06, margenY: 0});
  rejilla(11.4, 17.2, 0.7, 3.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 2.3, {vidrio: OSC, marco: 0x3a2a22, nx: 2, ny: 2});
  }, {margenX: 0.06, margenY: 0});
  pano('izq', 2.6, 10.6, 0, 0.7, 2.27, 'liso', 0x3a2a22);
  pano('izq', 11.3, 17.2, 0, 0.7, 2.27, 'liso', 0x3a2a22);
  // long black awning, its edge following the slanted lot line
  {
    const xl = z => 1.8 * (1 - z / 22.1) + 0.1;
    const z0 = 2.5, z1 = 17.3, n = 8;
    caja(2.08, 2.3, 3.4, 3.6, z0, z1, 'liso', 0x1c1d20);
    for (let i = 0; i < n; i++) {
      const a = z0 + (z1 - z0) * i / n, b = z0 + (z1 - z0) * (i + 1) / n;
      const c = i % 2 ? 0x25272b : 0x1e2023;
      cuad([2.29, 3.62, a], [xl(a), 2.5, a], [xl(b), 2.5, b], [2.29, 3.62, b], 'liso', c);
      cuad([xl(a), 2.5, a], [xl(a), 2.4, a], [xl(b), 2.4, b], [xl(b), 2.5, b], 'metal', 0xd8d8d4);
      cuad([xl(a), 2.4, a], [xl(a), 2.2, a], [xl(b), 2.2, b], [xl(b), 2.4, b], 'liso', c);
    }
    for (const z of [z0, z1])
      cuad([2.29, 3.62, z], [xl(z), 2.5, z], [xl(z), 2.42, z], [2.29, 3.5, z], 'metal', 0xd8d8d4);
  }
  aviso('izq', 4.6, 6.9, 4.75, 5.45, 2.26, 'BBC', {fondo: GRIS, tinta: 0xf4f4f0});
  aviso('izq', 3.1, 4.5, 4.95, 5.2, 2.26, 'CERVECERÍA', {fondo: NEGRO, tinta: 0xf4f4f0});
  caja(2.2, 2.3, 4.5, 4.56, 3, 7.6, 'metal', 0x2a2b2c);
  for (let i = 0; i < 5; i++) caja(2.05, 2.3, 4.1, 4.25, 3.2 + i * 1.6, 3.35 + i * 1.6, 'metal', 0x2a2b2c);
  caja(2.0, 2.3, 4.55, 4.9, 0.9, 1.25, 'metal', 0x2f3133);

  // ---------- back ----------
  rejilla(5.5, 20.8, 2.6, 3.7, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 21.6, {vidrio: VID, marco: 0x55585a, nx: 2, saliente: 0.04});
  }, {margenX: 0.8, margenY: 0});
  for (const x of [8, 14.2, 19.8]) pano('fondo', x, x + 1, 0, 2.2, 21.63, 'metal', 0x5c6062);
  rejilla(22, 31.4, 2.4, 3.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 27.4, {vidrio: VID, marco: 0x55585a, nx: 2});
  }, {margenX: 0.6, margenY: 0});
  pano('fondo', 24.6, 25.6, 0, 2.2, 27.43, 'metal', 0x5c6062);

  // ---------- roof equipment ----------
  for (let i = 1; i < 8; i++) {
    const x = 4.0 + i * 3.8;
    caja(x - 0.7, x + 0.7, 5.2, 5.4, 6, 8.2, 'metal', 0x9a9c9c);
    techo(x - 0.6, x + 0.6, 6.1, 8.1, 5.42, 'vidrio', 0x9fb4bc);
  }
  for (const x of [4.2, 8.6, 28.9]) {
    caja(x - 0.45, x + 0.45, 5.2, 5.85, 9.2, 10.1, 'metal', 0xaeb1b2);
    tubo(x, 9.65, 0.2, 5.8, 6.8, ACERO);
  }
  caja(12, 13.4, 5.0, 5.8, 13, 13.9, 'metal', 0xb4b6b5);
  caja(22, 23.4, 5.0, 5.8, 13, 13.9, 'metal', 0xb4b6b5);
  tubo(17.6, 14, 0.7, 5.0, 6.3, 0x4a4d50);
}
