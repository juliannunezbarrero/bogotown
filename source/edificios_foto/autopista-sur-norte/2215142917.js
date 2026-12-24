export const medidas = { ancho: 8.1, fondo: 21.7, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.1, D = 21.7, X = 8.0;
  const BLANCO = 0xe4e4e2, OSCURO = 0x2b3439, LADRILLO = 0xa8624a, REVOQUE = 0xa89878;
  const COLUMNA = 0x75695a, MARCO = 0x737b80, VIDRIO = 0x39434a;
  const zR = 9, yR = 7.2, yF = 3.75, yB = 3.4;
  const top = z => z <= zR ? yF + (yR - yF) * z / zR : yR + (yB - yR) * (z - zR) / (D - zR);

  // --- Main hall: low box plus gabled side walls ---
  caja(0, X, 0, 3.3, 0.25, D, 'ladrillo', LADRILLO);
  for (const x of [0, X]) {
    cuad([x, 3.3, 0.25], [x, 3.3, zR], [x, yR, zR], [x, top(0.25), 0.25], 'ladrillo', LADRILLO);
    cuad([x, 3.3, zR], [x, 3.3, D], [x, yB, D], [x, yR, zR], 'ladrillo', LADRILLO);
  }
  pano('fondo', 0, X, 3.3, yB, D, 'ladrillo', LADRILLO);

  // --- Two-slope metal roof, ridge parallel to the street ---
  const tonos = [0xc3c5c3, 0xaeb0ae, 0xcfd0cd, 0xb8b4ac, 0xc6c8c6, 0xa39d94];
  const n = 18;
  for (let i = 0; i < n; i++) {
    const a = W * i / n, b = W * (i + 1) / n;
    inclinado(a, b, top(0.4) + 0.05, 0.4, yR + 0.05, zR, 'metal', tonos[(i * 5 + 1) % 6]);
    inclinado(a, b, yR + 0.05, zR, yB + 0.05, D, 'metal', tonos[(i * 7 + 2) % 6]);
  }
  // roof edge trim along both gables
  for (const x of [0, W]) {
    cuad([x, top(0.4) - 0.1, 0.4], [x, yR - 0.1, zR], [x, yR + 0.06, zR], [x, top(0.4) + 0.06, 0.4], 'metal', 0x8d8b85);
    cuad([x, yR - 0.1, zR], [x, yB - 0.1, D], [x, yB + 0.06, D], [x, yR + 0.06, zR], 'metal', 0x8d8b85);
  }
  caja(0, W, yR - 0.02, yR + 0.1, zR - 0.15, zR + 0.15, 'metal', 0xb5b6b3);

  // --- Exposed right side: plaster patches over brick ---
  const parche = (z0, z1, b0, b1, color) =>
    cuad([8.02, b0, z0], [8.02, b1, z1], [8.02, top(z1) - 0.04, z1], [8.02, top(z0) - 0.04, z0], 'concreto', color);
  parche(0.4, 2.9, 2.75, 2.9, REVOQUE);
  parche(2.9, 4.3, 0, 0, 0xae9d7b);
  parche(4.3, zR, top(4.3) - 0.3, yR - 0.3, REVOQUE);
  parche(zR, 15.4, yR - 0.35, top(15.4) - 1.5, REVOQUE);
  parche(15.4, D, 0, 0, 0xa39476);
  // concrete columns
  for (const z of [0.42, 2.9, 8.9, 15.4]) {
    caja(7.95, 8.08, 0, top(z) - 0.03, z - 0.11, z + 0.11, 'concreto', COLUMNA);
  }
  caja(7.95, 8.08, 0, yB, D - 0.25, D, 'concreto', COLUMNA);
  // worn paint band at the bottom of the wall
  pano('der', 4.3, 8.79, 0, 1.7, 8.025, 'liso', 0xb9aa9a);
  pano('der', 9.01, 15.29, 0, 1.6, 8.025, 'liso', 0xb3a08f);
  // graffiti
  aviso('der', 0.65, 2.7, 2.3, 3.6, 8.04, 'ENTS', {fondo: 0x9d8d74, tinta: 0x56666c});
  aviso('der', 5.6, 8.5, 2.7, 4.0, 8.04, 'GRESOR', {fondo: 0xb9a597, tinta: 0x44474b});
  aviso('der', 11.7, 14.7, 2.6, 4.1, 8.04, 'ONS', {fondo: 0x8fa5a8, tinta: 0xdde3e2});
  aviso('der', 4.5, 6.6, 0.6, 1.5, 8.04, 'SKR', {fondo: 0xb9aa9a, tinta: 0x4a4644});
  aviso('der', 9.6, 13.0, 0.5, 1.4, 8.04, 'BOGOTA', {fondo: 0xb3a08f, tinta: 0x5b4a48});

  // --- White street front with tall parapet ---
  caja(0, 0.25, 0, 2.45, 0, 0.4, 'liso', BLANCO);
  caja(7.3, W, 0, 2.45, 0, 0.4, 'liso', BLANCO);
  caja(0, W, 2.45, 6.2, 0, 0.4, 'liso', BLANCO);
  caja(0, W, 6.2, 6.25, 0, 0.42, 'metal', 0xc9cac8);
  caja(0.25, 7.3, 0, 0.1, 0.08, 0.3, 'concreto', 0x77756f);

  // --- Recessed shopfront: grey frames, dark glass ---
  const y0 = 0.1, y1 = 2.45, p = 0.25;
  const op = (nx, ny) => ({vidrio: VIDRIO, marco: MARCO, grosor: 0.07, saliente: 0.07, nx, ny});
  ventana('frente', 0.25, 1.35, y0, y1, p, op(2, 1));
  ventana('frente', 1.35, 2.55, y0, y1, p, op(2, 1));
  ventana('frente', 2.55, 3.65, y0, y1, p, op(1, 1));
  ventana('frente', 3.65, 4.85, y0, y1, p, op(2, 1));
  ventana('frente', 4.85, 6.05, y0, y1, p, op(2, 1));
  ventana('frente', 6.05, 7.3, y0, y1, p, op(2, 1));
  // transom and door handles
  caja(0.25, 7.3, 2.08, 2.14, 0.16, 0.25, 'metal', MARCO);
  caja(1.82, 1.86, 0.85, 1.4, 0.13, 0.25, 'metal', 0xc4c8ca);
  caja(2.04, 2.08, 0.85, 1.4, 0.13, 0.25, 'metal', 0xc4c8ca);
  // posters behind the shop window
  aviso('frente', 2.68, 3.52, 1.45, 2.04, 0.17, 'SE ARRIENDA', {fondo: 0xe6e8e8, tinta: 0x3c4449});
  pano('frente', 3.76, 4.18, 1.0, 1.95, 0.17, 'liso', 0xc9cfd1);
  pano('frente', 4.97, 5.39, 1.0, 1.95, 0.17, 'liso', 0xd5d9da);

  // --- Dark projecting sign box ---
  caja(0.05, W, 3.65, 5.25, -0.25, 0, 'liso', OSCURO);
  aviso('frente', 1.75, 6.35, 3.98, 4.62, -0.265, 'COMODISIMOS', {fondo: OSCURO, tinta: 0xf0f0ec});
  // mountain logo
  const linea = (xa, ya, xb, yb) =>
    cuad([xa, ya, -0.27], [xb, yb, -0.27], [xb, yb + 0.065, -0.27], [xa, ya + 0.065, -0.27], 'liso', 0xf0f0ec);
  const m = [[2.95, 4.65], [3.4, 4.78], [3.85, 5.03], [4.1, 4.86], [4.3, 4.94], [4.65, 4.74], [5.1, 4.65]];
  for (let i = 0; i < m.length - 1; i++) linea(m[i][0], m[i][1], m[i + 1][0], m[i + 1][1]);

  // --- Plain back wall ---
  ventana('fondo', 1.0, 2.6, 1.3, 2.5, D - 0.06, {vidrio: VIDRIO, marco: MARCO, saliente: 0.05, nx: 2});
  ventana('fondo', 5.3, 6.9, 1.3, 2.5, D - 0.06, {vidrio: VIDRIO, marco: MARCO, saliente: 0.05, nx: 2});

  // --- Mast at the ridge, above the right gable ---
  caja(7.9, 7.95, 7.0, 8.9, zR - 0.025, zR + 0.025, 'metal', 0x5d5a55);
  for (let i = 0; i < 5; i++) {
    const y = 7.75 + i * 0.23;
    caja(7.78, 8.07, y, y + 0.03, zR - 0.02, zR + 0.02, 'metal', 0x6b6862);
  }
}
