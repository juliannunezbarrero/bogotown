export const medidas = { ancho: 6.0, fondo: 15.7, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x7d7e80, GRISOSC = 0x696a6d, ROJO = 0x8c3f36, BLANCO = 0xe6e6e2;
  const LADR = 0x9a5a48, VID = 0x5d6a70, CLARO = 0xb9bfc0, LOSA = 0xa09d97;
  const X1 = 5.9, F = 0.1, P = -0.3;

  // ---------- Massing ----------
  caja(0, X1, 0, 8.0, F, 7.9, 'concreto', GRIS);            // front body, 3 storeys
  caja(0, X1, 2.7, 8.0, P, F, 'liso', GRIS);                // upper floors over the sidewalk
  caja(3.8, X1, 0, 5.3, 7.9, 13.1, 'ladrillo', LADR);       // side wing
  caja(0, 2.2, 0, 5.3, 10.3, 13.1, 'ladrillo', LADR);       // patio block
  caja(0, X1, 0, 5.3, 13.1, 15.7, 'ladrillo', LADR);        // rear block

  // ---------- Main roof: parapets and low metal sheet ----------
  caja(0, X1, 8.0, 8.4, P, P + 0.2, 'liso', GRIS);
  caja(0, 0.15, 8.0, 8.4, P + 0.2, 7.9, 'concreto', GRISOSC);
  caja(X1 - 0.15, X1, 8.0, 8.4, P + 0.2, 7.9, 'concreto', GRISOSC);
  caja(0.15, X1 - 0.15, 8.0, 8.15, 7.75, 7.9, 'concreto', GRISOSC);
  inclinado(0.15, X1 - 0.15, 8.32, P + 0.2, 8.1, 7.8, 'metal', 0x9b9d9c);
  for (let i = 1; i < 8; i++) {
    const x = 0.15 + i * 0.7;
    cuad([x, 8.34, P + 0.2], [x + 0.06, 8.34, P + 0.2], [x + 0.06, 8.12, 7.8], [x, 8.12, 7.8], 'metal', 0x83868a);
  }
  caja(0, X1, 8.4, 8.5, P - 0.14, P + 0.25, 'liso', 0xb5b4af); // pale coping

  // ---------- Rear roofs ----------
  techo(3.8, X1, 7.9, 13.1, 5.32, 'concreto', LOSA);
  techo(0, 2.2, 10.3, 13.1, 5.32, 'concreto', LOSA);
  techo(0, X1, 13.1, 15.7, 5.32, 'concreto', LOSA);
  caja(X1 - 0.12, X1, 5.3, 5.8, 7.9, 15.7, 'ladrillo', LADR);
  caja(0, X1 - 0.12, 5.3, 5.8, 15.58, 15.7, 'ladrillo', LADR);
  caja(0, 0.12, 5.3, 5.8, 10.3, 15.58, 'ladrillo', LADR);

  // ---------- Red pilasters on the upper floors ----------
  const pil = [[0, 0.32], [2.84, 3.16], [5.58, X1]];
  for (const [a, b] of pil) caja(a, b, 2.7, 8.4, P - 0.09, P, 'liso', ROJO);

  // Slab lines and sills in the two bays
  for (const [a, b] of [[0.32, 2.84], [3.16, 5.58]]) {
    caja(a, b, 2.7, 2.8, P - 0.05, P, 'liso', GRISOSC);
    caja(a, b, 5.33, 5.4, P - 0.03, P, 'liso', GRISOSC);
    caja(a, b, 6.08, 6.16, P - 0.09, P, 'liso', LOSA);
    caja(a, b, 3.66, 3.74, P - 0.09, P, 'liso', LOSA);
  }

  // ---------- Third floor windows ----------
  ventana('frente', 0.38, 2.78, 6.16, 7.95, P, {vidrio: CLARO, marco: BLANCO, nx: 3, ny: 1});
  // horizontal blinds in the left window
  for (let i = 1; i < 9; i++) {
    const y = 6.2 + i * 0.19;
    pano('frente', 0.46, 2.7, y, y + 0.06, P - 0.045, 'liso', 0xdcdcd6);
  }
  ventana('frente', 3.22, 5.52, 6.16, 7.95, P, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  pano('frente', 3.3, 5.44, 7.42, 7.47, P - 0.05, 'liso', BLANCO);

  // ---------- Second floor windows ----------
  ventana('frente', 0.38, 2.78, 3.74, 5.2, P, {vidrio: 0x8b9698, marco: BLANCO, nx: 4, ny: 1});
  pano('frente', 0.46, 2.7, 4.76, 4.81, P - 0.05, 'liso', BLANCO);
  ventana('frente', 3.22, 5.52, 3.74, 5.2, P, {vidrio: VID, marco: BLANCO, nx: 4, ny: 1});
  // diamond security grille
  const zg = P - 0.065, w = 0.035;
  rejilla(3.27, 5.47, 3.79, 5.15, 6, 4, (a0, a1, y0, y1) => {
    cuad([a0, y0, zg], [a0 + w, y0, zg], [a1, y1, zg], [a1 - w, y1, zg], 'liso', BLANCO);
    cuad([a1 - w, y0, zg], [a1, y0, zg], [a0 + w, y1, zg], [a0, y1, zg], 'liso', BLANCO);
  }, {margenX: 0, margenY: 0});

  // ---------- Tailor's shop sign ----------
  caja(2.3, 4.1, 2.76, 3.62, P - 0.14, P, 'liso', 0xf0f0ec);
  aviso('frente', 2.33, 4.07, 2.79, 3.59, P - 0.15, 'RM Sastrería', {fondo: 0xf4f4f0, tinta: 0x222222});

  // ---------- Ground floor ----------
  caja(0, X1, 0, 0.16, F - 0.06, F, 'concreto', 0x77736d);
  caja(0, 0.32, 0, 2.7, F - 0.1, F, 'ladrillo', ROJO);
  caja(2.35, 2.58, 0, 2.7, F - 0.1, F, 'ladrillo', ROJO);
  caja(5.02, X1, 0, 2.7, F - 0.1, F, 'ladrillo', ROJO);
  // left shop window with white bars
  caja(0.32, 2.35, 0.95, 1.04, F - 0.1, F, 'liso', LOSA);
  ventana('frente', 0.42, 2.27, 1.04, 2.45, F, {vidrio: VID, marco: BLANCO, nx: 5, ny: 2});
  // white barred entrance gate
  ventana('frente', 2.64, 3.72, 0.16, 2.45, F, {vidrio: 0x3d4649, marco: BLANCO, nx: 7, ny: 3});
  pano('frente', 2.7, 3.66, 0.2, 0.65, F - 0.065, 'metal', BLANCO);
  // white door to the upper floors
  caja(3.98, 4.9, 0.16, 2.45, F - 0.07, F, 'metal', BLANCO);
  ventana('frente', 4.12, 4.76, 1.5, 2.3, F - 0.07, {vidrio: VID, marco: 0xd2d2ce, grosor: 0.05, saliente: 0.03, nx: 2});
  pano('frente', 4.12, 4.76, 0.35, 1.3, F - 0.08, 'metal', 0xcfcfca);
  caja(4.8, 4.85, 1.2, 1.4, F - 0.11, F - 0.07, 'metal', 0x555555);

  // Downpipe at the right edge
  caja(5.8, 5.88, 2.7, 8.4, P - 0.15, P - 0.09, 'metal', 0x5e5f61);

  // ---------- Exposed upper party walls: slab bands ----------
  for (const y of [2.7, 5.3]) {
    pano('der', 0.1, 7.9, y, y + 0.2, X1 + 0.01, 'concreto', LOSA);
  }

  // ---------- Patio and rear openings ----------
  for (const y of [0.9, 3.6, 6.2]) {
    ventana('fondo', 0.5, 1.6, y, y + 1.3, 7.9, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('fondo', 2.2, 3.3, y, y + 1.3, 7.9, {vidrio: VID, marco: BLANCO, nx: 2});
  }
  ventana('fondo', 4.3, 5.4, 6.2, 7.5, 7.9, {vidrio: VID, marco: BLANCO, nx: 2});
  for (const y of [0.9, 3.6]) {
    ventana('izq', 8.5, 9.8, y, y + 1.3, 3.8, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('izq', 11.0, 12.3, y, y + 1.3, 3.8, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('frente', 0.5, 1.7, y, y + 1.3, 10.3, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('fondo', 0.7, 2.3, y, y + 1.3, 15.7 - 0.06, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('fondo', 3.6, 5.2, y, y + 1.3, 15.7 - 0.06, {vidrio: VID, marco: BLANCO, nx: 2});
  }
}
