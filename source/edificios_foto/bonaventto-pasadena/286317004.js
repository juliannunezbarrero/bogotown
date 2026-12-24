export const medidas = { ancho: 10.3, fondo: 23.5, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.2;            // built width
  const ZU = 4.0;            // upper floor facade plane
  const ZG = 4.9;            // recessed ground floor plane
  const ZB = 16.1;           // back of the main body
  const BL = 0xe9ebee, BL2 = 0xf4f5f6, GRIS = 0x7d8794, AZG = 0x7f8a9c;
  const VID = 0x33414f, REJA = 0xe6e8ea, AZUL = 0x2f5796;

  // ---------- Massing ----------
  caja(0, W, 0, 0.1, 0.12, ZG, 'ladrillo', 0x9a5a4a);            // tiled front yard
  techo(7.6, W - 0.15, 0.4, ZG, 0.12, 'liso', 0x5d7340);         // planted strip
  caja(0, W, 0, 2.75, ZG, ZB, 'liso', AZG);                      // ground floor
  caja(0, W, 2.75, 5.65, ZU, ZB, 'liso', BL);                    // upper floor
  cuad([0, 2.75, ZU], [W, 2.75, ZU], [W, 2.75, ZG], [0, 2.75, ZG], 'liso', 0xd5d8dc);
  caja(7.85, 10.15, 0, 3.0, ZB, 23.4, 'liso', BL);               // rear wing
  caja(7.8, 10.18, 3.0, 3.15, ZB, 23.45, 'concreto', 0x9a9c9c);

  // white painted party walls at ground level
  pano('izq', ZG, ZB, 0, 2.75, -0.0, 'liso', BL);
  caja(W - 0.02, W + 0.01, 0, 2.75, ZG, ZB, 'liso', BL);

  // ---------- Eave / grey fascia ----------
  caja(0, W, 5.65, 6.1, 3.35, ZB, 'metal', GRIS);
  cuad([0, 5.65, 3.35], [W, 5.65, 3.35], [W, 5.65, ZU], [0, 5.65, ZU], 'liso', 0xdfe2e5);
  caja(0, W, 6.04, 6.13, 3.28, 3.42, 'metal', 0x99a2ad);

  // ---------- Low pitched roof ----------
  const zr = 10.2, yr = 6.6;
  inclinado(0, W, 6.1, 3.9, yr, zr, 'concreto', 0x8d8f8e);
  inclinado(0, W, yr, zr, 6.1, ZB, 'concreto', 0x8d8f8e);
  for (const x of [0.01, W - 0.01])
    cuad([x, 6.1, 3.9], [x, yr, zr], [x, yr, zr], [x, 6.1, ZB], 'liso', BL);

  // blue rooftop volume
  caja(1.5, 4.75, 6.05, 7.8, 8, 11, 'metal', AZUL);
  caja(1.45, 4.8, 7.8, 7.9, 7.95, 11.05, 'metal', 0x3c66a6);
  for (let i = 1; i < 8; i++)
    caja(1.5 + i * 0.406, 1.53 + i * 0.406, 6.2, 7.8, 7.97, 8.0, 'metal', 0x28497f);

  // ---------- Security grille ----------
  const reja = (a0, a1, y0, y1, p, paso, filas) => {
    const n = Math.max(2, Math.round((a1 - a0) / paso));
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.011, x + 0.011, y0, y1, p - 0.05, p, 'metal', REJA);
    }
    for (let j = 1; j <= filas; j++) {
      const y = y0 + (y1 - y0) * j / (filas + 1);
      caja(a0, a1, y - 0.011, y + 0.011, p - 0.055, p, 'metal', REJA);
    }
  };

  // ---------- Upper left window ----------
  const y0 = 3.95, y1 = 5.35;
  ventana('frente', 1.1, 1.55, y0, y1, ZU, {vidrio: VID, marco: BL2});
  ventana('frente', 1.55, 3.32, y0, y1, ZU, {vidrio: VID, marco: BL2, nx: 2});
  ventana('frente', 3.32, 3.85, y0, 4.98, ZU, {vidrio: VID, marco: BL2});
  ventana('frente', 3.32, 3.85, 4.98, y1, ZU, {vidrio: VID, marco: BL2});
  reja(1.15, 1.5, y0 + 0.06, y1 - 0.06, ZU, 0.13, 2);
  reja(1.62, 3.26, y0 + 0.06, y1 - 0.06, ZU, 0.13, 3);
  reja(3.38, 3.8, y0 + 0.06, 4.93, ZU, 0.14, 1);
  caja(1.05, 3.9, 3.87, 3.95, ZU - 0.12, ZU, 'liso', BL2);

  // ---------- Upper right bay window ----------
  const ZV = 3.5, bx0 = 5.9, bx1 = 9.75, cx = 5.5, by0 = 3.85, by1 = 5.65;
  caja(bx0, bx1, by0, by1, ZV, ZU, 'liso', BL2);
  const chaf = (ya, yb, mat, col) =>
    cuad([cx, ya, ZU], [bx0, ya, ZV], [bx0, yb, ZV], [cx, yb, ZU], mat, col);
  chaf(by0, 4.0, 'liso', BL2);
  chaf(4.0, 5.45, 'vidrio', VID);
  chaf(5.45, by1, 'liso', BL2);
  // bars and frame on the oblique side
  for (let i = 0; i <= 5; i++) {
    const t = i / 5, x = cx + (bx0 - cx) * t, z = ZU + (ZV - ZU) * t;
    const r = (i === 0 || i === 5) ? 0.03 : 0.011;
    caja(x - r, x + r, 4.0, 5.45, z - r - 0.01, z + r, 'metal', REJA);
  }
  for (const y of [4.48, 4.97])
    cuad([cx - 0.02, y, ZU - 0.02], [bx0 - 0.02, y, ZV - 0.02], [bx0 - 0.02, y + 0.025, ZV - 0.02], [cx - 0.02, y + 0.025, ZU - 0.02], 'metal', REJA);
  // underside
  cuad([cx, by0, ZU], [bx0, by0, ZV], [bx1, by0, ZV], [bx1, by0, ZU], 'liso', 0xd3d6da);
  // front panes
  const v0 = 4.0, v1 = 5.45;
  ventana('frente', 5.95, 6.45, v0, 5.1, ZV, {vidrio: VID, marco: BL2});
  ventana('frente', 5.95, 6.45, 5.1, v1, ZV, {vidrio: VID, marco: BL2});
  ventana('frente', 6.45, 8.85, v0, v1, ZV, {vidrio: VID, marco: BL2, nx: 2});
  ventana('frente', 8.85, 9.7, v0, 5.1, ZV, {vidrio: VID, marco: BL2});
  ventana('frente', 8.85, 9.7, 5.1, v1, ZV, {vidrio: VID, marco: BL2});
  reja(6.0, 6.4, v0 + 0.06, 5.04, ZV, 0.13, 2);
  reja(6.52, 8.79, v0 + 0.06, v1 - 0.06, ZV, 0.13, 3);
  reja(8.92, 9.64, v0 + 0.06, 5.04, ZV, 0.14, 2);
  ventana('der', ZV + 0.05, ZU - 0.03, v0, v1, bx1, {vidrio: VID, marco: BL2, grosor: 0.05, saliente: 0.03});
  caja(bx0 - 0.05, bx1 + 0.05, by0 - 0.06, by0 + 0.04, ZV - 0.08, ZU, 'liso', BL2);
  // phone-number sign in the window
  caja(8.2, 9.0, 4.12, 4.68, ZV - 0.09, ZV, 'liso', 0xf5f5f5);
  aviso('frente', 8.2, 9.0, 4.4, 4.68, ZV - 0.1, '319 223 8873', {fondo: 0xf5f5f5, tinta: 0x222222});
  aviso('frente', 8.2, 9.0, 4.12, 4.4, ZV - 0.1, '601 232 6180', {fondo: 0xf5f5f5, tinta: 0x222222});

  // small drain spouts and slab edge
  for (const x of [1.85, 4.3]) caja(x - 0.03, x + 0.03, 3.55, 3.61, ZU - 0.08, ZU, 'metal', 0x44474b);
  caja(0, W, 2.75, 2.87, ZU - 0.04, ZU, 'liso', 0xd9dce0);

  // ---------- Ground floor ----------
  // white joinery on the left: two glazed leaves over solid panels
  caja(0.08, 3.0, 0.1, 2.65, ZG - 0.08, ZG, 'liso', BL2);
  for (const [a, b] of [[0.2, 1.45], [1.62, 2.88]]) {
    ventana('frente', a, b, 0.85, 2.5, ZG - 0.08, {vidrio: VID, marco: BL2});
    reja(a + 0.07, b - 0.07, 0.92, 2.43, ZG - 0.08, 0.14, 1);
    caja(a, b, 0.2, 0.75, ZG - 0.11, ZG - 0.08, 'liso', 0xe2e5e8);
  }
  // blue-grey vertical cladding
  for (let i = 0; i < 9; i++)
    caja(3.1 + i * 0.15, 3.14 + i * 0.15, 0.1, 2.75, ZG - 0.03, ZG, 'liso', 0x69758a);
  // centre window
  caja(4.45, 5.8, 0.1, 2.65, ZG - 0.08, ZG, 'liso', BL2);
  ventana('frente', 4.55, 5.7, 0.85, 2.5, ZG - 0.08, {vidrio: VID, marco: BL2, nx: 2});
  reja(4.62, 5.63, 0.92, 2.43, ZG - 0.08, 0.14, 1);
  // block joints on the grey wall
  for (let j = 1; j < 7; j++)
    caja(5.85, 6.95, j * 0.38, j * 0.38 + 0.02, ZG - 0.012, ZG, 'liso', 0x687286);
  // right windows
  ventana('frente', 7.0, 8.1, 0.95, 2.5, ZG, {vidrio: VID, marco: BL2, nx: 2});
  reja(7.07, 8.03, 1.02, 2.43, ZG, 0.14, 1);
  ventana('frente', 8.5, 9.8, 0.95, 2.5, ZG, {vidrio: VID, marco: BL2, nx: 2});
  reja(8.57, 9.73, 1.02, 2.43, ZG, 0.14, 1);

  // ---------- Yard side walls ----------
  caja(0, 0.12, 0, 2.1, 0.12, ZG, 'liso', BL);
  caja(W - 0.14, W, 0, 2.4, 0.12, ZG, 'ladrillo', 0xe4e6e8);

  // ---------- Front fence ----------
  const F0 = 0.16, F1 = 0.2, g0 = 6.1, g1 = 7.4;
  const riel = (a, b, y, h) => caja(a, b, y, y + h, F0 - 0.02, F1 + 0.02, 'metal', BL2);
  for (const [a, b] of [[0, g0], [g1, W]]) {
    riel(a, b, 0.14, 0.07);
    riel(a, b, 0.88, 0.08);
    riel(a, b, 2.33, 0.08);
    const n = Math.round((b - a) / 0.165);
    for (let i = 0; i <= n; i++) {
      const x = a + 0.03 + (b - a - 0.06) * i / n;
      caja(x - 0.02, x + 0.02, 0.05, 2.72, F0, F1, 'metal', REJA);
    }
  }
  // pedestrian gate with heavier frame
  for (const x of [g0, g1])
    caja(x - 0.06, x + 0.06, 0, 2.45, 0.13, 0.25, 'metal', BL2);
  riel(g0, g1, 2.33, 0.1);
  caja(g0 + 0.09, g0 + 0.17, 0.1, 2.28, F0, F1, 'metal', BL2);
  caja(g1 - 0.17, g1 - 0.09, 0.1, 2.28, F0, F1, 'metal', BL2);
  riel(g0 + 0.05, g1 - 0.05, 0.14, 0.08);
  riel(g0 + 0.05, g1 - 0.05, 0.84, 0.08);
  riel(g0 + 0.05, g1 - 0.05, 2.2, 0.08);
  for (let i = 1; i < 6; i++) {
    const x = g0 + 0.17 + (g1 - g0 - 0.34) * i / 6;
    caja(x - 0.015, x + 0.015, 0.14, 2.25, F0, F1, 'metal', REJA);
  }
  for (let i = 1; i < 8; i++) {
    const x = g0 + (g1 - g0) * i / 8;
    caja(x - 0.02, x + 0.02, 2.4, 2.72, F0, F1, 'metal', REJA);
  }
  caja(g0 + 0.08, g0 + 0.2, 1.05, 1.25, 0.13, 0.23, 'metal', 0xb8bcc0);

  // ---------- Back ----------
  for (const [a, b] of [[0.9, 2.9], [4.4, 6.6]]) {
    ventana('fondo', a, b, 3.95, 5.25, ZB, {vidrio: VID, marco: BL2, nx: 2});
    ventana('fondo', a, b, 0.3, 2.4, ZB, {vidrio: VID, marco: BL2, nx: 2});
  }
  ventana('fondo', 8.3, 9.7, 4.0, 5.2, ZB, {vidrio: VID, marco: BL2, nx: 2});
  ventana('fondo', 8.4, 9.6, 1.0, 2.3, 23.4, {vidrio: VID, marco: BL2, nx: 2});
  ventana('izq', 17.2, 18.8, 1.0, 2.3, 7.85, {vidrio: VID, marco: BL2, nx: 2});
  ventana('izq', 20.2, 21.8, 1.0, 2.3, 7.85, {vidrio: VID, marco: BL2, nx: 2});
}
