export const medidas = { ancho: 8.0, fondo: 21.9, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AMAR = 0xd2c04a, BLANCO = 0xe6e7e4, GRIS = 0x9b9c98, AZUL = 0x27408f;
  const LADR = 0xa8765c, VID = 0x46525a, TEJA = 0x8d8f8c, MARCO = 0xf0f0ec;
  const XM = 4.6;   // limit between the yellow shop and the white bay
  const V = -0.9;   // front of the projecting upper floor

  // ---- main volumes ----
  caja(0, 8, 0, 5.7, 0, 17, 'concreto', BLANCO);
  caja(0, 8, 0, 2.8, 17, 21.9, 'concreto', 0xb9b6ad);
  caja(0, 8, 2.8, 2.95, 21.75, 21.9, 'concreto', GRIS);
  caja(0, 0.15, 2.8, 2.95, 17, 21.75, 'concreto', GRIS);
  caja(7.85, 8, 2.8, 2.95, 17, 21.75, 'concreto', GRIS);

  // blank party walls
  pano('izq', 0.2, 17, 0, 5.7, 0, 'ladrillo', LADR);
  pano('der', 0.2, 17, 0, 5.7, 8, 'ladrillo', LADR);

  // ---- low corrugated roof with ridge parallel to the street ----
  const ZR = 6, YR = 6.8;
  inclinado(0, 8, 5.85, 0.2, YR, ZR, 'metal', TEJA);
  inclinado(0, 8, 5.7, 17, YR, ZR, 'metal', TEJA);
  for (const x of [0, 8]) {
    cuad([x, 5.7, 0.2], [x, 5.7, ZR], [x, YR, ZR], [x, 5.85, 0.2], 'ladrillo', LADR);
    cuad([x, 5.7, ZR], [x, 5.7, 17], [x, 5.7, 17], [x, YR, ZR], 'ladrillo', LADR);
  }
  for (let i = 0; i <= 26; i++) {
    const x = 0.04 + i * (7.88 / 26);
    inclinado(x, x + 0.06, 5.88, 0.2, YR + 0.03, ZR, 'metal', 0x757875);
    inclinado(x, x + 0.06, 5.73, 17, YR + 0.03, ZR, 'metal', 0x757875);
  }
  caja(0, 8, YR - 0.06, YR + 0.07, ZR - 0.14, ZR + 0.14, 'metal', 0x7d807d);

  // diamond security grille on the front
  const reja = (a0, a1, y0, y1, nx, ny, z, w) => {
    const dx = (a1 - a0) / nx, dy = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const xa = a0 + i * dx, xb = xa + dx, ya = y0 + j * dy, yb = ya + dy;
      cuad([xa, ya, z], [xa + w, ya, z], [xb, yb, z], [xb - w, yb, z], 'metal', MARCO);
      cuad([xb - w, ya, z], [xb, ya, z], [xa + w, yb, z], [xa, yb, z], 'metal', MARCO);
    }
  };

  // ---- yellow veterinary shop: projecting upper floor ----
  caja(0, XM, 2.65, 6.25, V, 0.2, 'liso', AMAR);
  cuad([0, 2.65, V], [XM, 2.65, V], [XM, 2.65, 0], [0, 2.65, 0], 'liso', 0xd8d6cc);
  pano('der', V, 0.2, 2.65, 6.25, XM + 0.006, 'liso', BLANCO);
  caja(0, XM, 6.25, 6.32, V, 0.2, 'concreto', 0xb5b3aa);

  // upper window with white diamond bars
  ventana('frente', 0.45, 3.95, 3.7, 4.92, V, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  reja(0.52, 3.88, 3.77, 4.85, 8, 3, V - 0.05, 0.05);
  caja(0.35, 4.05, 3.6, 3.7, V - 0.1, V, 'concreto', 0xdedbd0);

  // signs
  caja(0.1, 4.3, 5.4, 6.22, V - 0.1, V, 'liso', 0xc4a324);
  aviso('frente', 0.14, 4.26, 5.44, 6.18, V - 0.11, 'Veterinaria', {fondo: 0xc4a324, tinta: 0xf7f5e6});
  caja(4.3, 4.58, 5.05, 6.22, V - 0.1, V, 'liso', AZUL);
  caja(0.2, 3.9, 5.02, 5.36, V - 0.07, V, 'liso', 0xe4e4dc);
  pano('frente', 0.3, 1.0, 5.09, 5.29, V - 0.08, 'liso', AZUL);
  pano('frente', 1.2, 3.7, 5.15, 5.23, V - 0.08, 'liso', 0x55585a);

  // recessed-looking ground floor below the overhang
  pano('frente', 0, XM, 0, 2.65, -0.01, 'liso', AMAR);
  caja(0, 0.4, 0, 2.65, -0.12, 0, 'liso', AMAR);
  caja(4.3, XM, 0, 2.65, -0.12, 0, 'liso', AMAR);
  caja(0.4, 4.3, 2.4, 2.65, -0.1, 0, 'liso', 0xe2dfd0);
  // grey folding shutter
  caja(0.5, 1.5, 0.05, 2.4, -0.07, 0, 'metal', 0xb4b7b6);
  for (let i = 0; i < 5; i++) {
    caja(0.53 + i * 0.2, 0.57 + i * 0.2, 0.05, 2.4, -0.1, -0.07, 'metal', 0x8d9191);
  }
  // glazed shop doors
  ventana('frente', 1.6, 4.25, 0.08, 2.4, -0.02, {vidrio: 0x38424a, marco: MARCO, nx: 3, ny: 1});
  caja(2.52, 2.56, 0.95, 1.35, -0.12, -0.02, 'metal', 0xc5c8c8);
  caja(3.3, 3.34, 0.95, 1.35, -0.12, -0.02, 'metal', 0xc5c8c8);
  caja(0.4, 4.3, 0, 0.08, -0.25, 0, 'concreto', GRIS);

  // ---- white bay with the double-height gate ----
  caja(XM, 8, 5.6, 6.05, 0, 0.2, 'liso', BLANCO);
  // stepped, sloping top edge (higher towards the yellow shop)
  cuad([XM, 6.05, 0], [8, 6.05, 0], [8, 6.07, 0], [XM, 6.4, 0], 'liso', BLANCO);
  cuad([XM, 6.05, 0.2], [8, 6.05, 0.2], [8, 6.07, 0.2], [XM, 6.4, 0.2], 'liso', BLANCO);
  cuad([XM, 6.4, -0.04], [8, 6.07, -0.04], [8, 6.07, 0.24], [XM, 6.4, 0.24], 'concreto', 0x8f918e);
  caja(XM, 8, 5.35, 5.45, -0.08, 0, 'liso', 0xd6d8d5);

  const G0 = 4.85, G1 = 7.65;
  // solid lower leaves
  caja(G0, G1, 0.04, 2.3, -0.06, 0, 'metal', 0xdfe1df);
  rejilla(G0, G1, 0.08, 2.26, 3, 2, (a0, a1, y0, y1) => {
    caja(a0 + 0.1, a1 - 0.1, y0 + 0.08, y1 - 0.08, -0.09, -0.06, 'metal', 0xeceeec);
  }, {margenX: 0, margenY: 0});
  // glazed upper part, 3 x 3 with diamond grilles
  const dw = (G1 - G0) / 3, dh = (5.2 - 2.3) / 3;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const a0 = G0 + i * dw, y0 = 2.3 + j * dh;
    ventana('frente', a0 + 0.02, a0 + dw - 0.02, y0 + 0.02, y0 + dh - 0.02, 0, {vidrio: VID, marco: MARCO, grosor: 0.08});
    reja(a0 + 0.1, a0 + dw - 0.1, y0 + 0.1, y0 + dh - 0.1, 2, 2, -0.05, 0.05);
  }
  // gate frame, leaf joints and handle
  caja(G0 - 0.08, G0, 0, 5.28, -0.1, 0, 'metal', MARCO);
  caja(G1, G1 + 0.08, 0, 5.28, -0.1, 0, 'metal', MARCO);
  caja(G0, G1, 5.2, 5.28, -0.1, 0, 'metal', MARCO);
  for (let i = 1; i < 3; i++) {
    caja(G0 + i * dw - 0.02, G0 + i * dw + 0.02, 0.04, 5.2, -0.1, 0, 'metal', 0xc9ccca);
  }
  caja(G0 + dw + 0.06, G0 + dw + 0.1, 1.0, 1.25, -0.13, -0.06, 'metal', 0x6c7072);

  // ---- back (inferred) ----
  ventana('fondo', 0.8, 2.6, 3.7, 4.9, 17, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 5.2, 7.0, 3.7, 4.9, 17, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 1.0, 2.6, 1.0, 2.1, 21.9 - 0.07, {vidrio: VID, marco: MARCO, nx: 2});
  pano('fondo', 5.4, 6.4, 0, 2.15, 21.9, 'metal', 0x8b8f8e);
}
