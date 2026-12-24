export const medidas = { ancho: 10.1, fondo: 22.7, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, D = 22.7, XD = 7.7;
  const GRIS = 0x7d858e, GRIS2 = 0x69717a, OSC = 0x2b2d33, OSC2 = 0x3a3d44;
  const BLANCO = 0xdfe2e2, VID = 0x51616b, VIDC = 0x7d929c, CONC = 0x9a968e;
  const yT = x => 5.0 + 1.5 * x / XD; // sloping roofline

  // ---- Massing ----
  caja(0, XD, 0, 3.1, 0.35, D, 'liso', GRIS);
  caja(0, XD, 3.1, 4.8, 0, D, 'liso', GRIS);
  // wedge rising to the right
  cuad([0, 4.8, 0], [XD, 4.8, 0], [XD, yT(XD), 0], [0, yT(0), 0], 'liso', GRIS);
  cuad([XD, 4.8, D], [0, 4.8, D], [0, yT(0), D], [XD, yT(XD), D], 'liso', GRIS);
  cuad([0, 4.8, D], [0, 4.8, 0], [0, yT(0), 0], [0, yT(0), D], 'liso', GRIS);
  cuad([0, yT(0), 0], [XD, yT(XD), 0], [XD, yT(XD), D], [0, yT(0), D], 'metal', 0x8b9196);

  // tall dark volume on the right
  caja(XD, W, 0, 3.1, 0.2, D, 'liso', OSC);
  caja(XD, W, 3.1, 7.0, -0.15, D, 'liso', OSC);
  caja(XD, XD + 0.4, 0, 3.1, -0.15, 0.2, 'liso', OSC);
  caja(W - 0.25, W, 0, 3.1, -0.15, 0.2, 'liso', OSC);
  // its parapet coping
  caja(XD, W, 7.0, 7.2, -0.15, 0.1, 'metal', OSC2);
  caja(XD, W, 7.0, 7.2, D - 0.2, D, 'metal', OSC2);
  caja(XD, XD + 0.2, 7.0, 7.2, 0.1, D - 0.2, 'metal', OSC2);
  caja(W - 0.2, W, 7.0, 7.2, 0.1, D - 0.2, 'metal', OSC2);
  techo(XD + 0.2, W - 0.2, 0.1, D - 0.2, 7.02, 'concreto', 0x77777a);

  // metal flashing along the sloping edge
  cuad([0, yT(0) - 0.16, -0.05], [XD, yT(XD) - 0.16, -0.05], [XD, yT(XD) + 0.04, -0.05], [0, yT(0) + 0.04, -0.05], 'metal', 0x4b5159);
  cuad([0, yT(0) + 0.04, -0.05], [XD, yT(XD) + 0.04, -0.05], [XD, yT(XD) + 0.04, 0.2], [0, yT(0) + 0.04, 0.2], 'metal', 0x4b5159);
  cuad([0, yT(0) - 0.16, -0.05], [XD, yT(XD) - 0.16, -0.05], [XD, yT(XD) - 0.16, 0], [0, yT(0) - 0.16, 0], 'metal', 0x4b5159);

  // ---- Raised access platform and railing ----
  caja(0, W, 0, 0.3, -1.4, 0.35, 'concreto', CONC);
  caja(0, W, 0, 0.12, -1.5, -1.4, 'concreto', 0x858079);
  baranda('frente', 0.05, 4.3, 0.3, -1.3, {alto: 1.0, color: 0x4a4e52, cada: 0.35});
  baranda('frente', 5.9, W - 0.05, 0.3, -1.3, {alto: 1.0, color: 0x4a4e52, cada: 0.35});

  // ---- Ground floor: continuous white-framed glazing ----
  caja(0, 0.2, 0.3, 3.1, 0, 0.35, 'liso', GRIS2);
  rejilla(0.2, 4.3, 0.35, 3.05, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.35, {vidrio: VID, marco: BLANCO, nx: 2, ny: 3});
  });
  // entrance doors with transom
  ventana('frente', 4.3, 5.9, 0.32, 2.5, 0.35, {vidrio: VIDC, marco: BLANCO, nx: 2, ny: 1, grosor: 0.09});
  ventana('frente', 4.3, 5.9, 2.5, 3.05, 0.35, {vidrio: VID, marco: BLANCO, nx: 2});
  caja(5.0, 5.04, 1.1, 1.7, 0.24, 0.35, 'metal', 0xc4c8ca);
  caja(5.16, 5.2, 1.1, 1.7, 0.24, 0.35, 'metal', 0xc4c8ca);
  ventana('frente', 5.9, XD, 0.35, 3.05, 0.35, {vidrio: VID, marco: BLANCO, nx: 2, ny: 3});
  ventana('frente', XD + 0.4, W - 0.25, 0.35, 3.05, 0.2, {vidrio: 0x3d4a53, marco: 0x8d9296, nx: 2, ny: 2});

  // dark fascia above the shopfront
  caja(0, XD, 3.02, 3.3, -0.12, 0.35, 'metal', OSC2);

  // low projecting porch on the left
  caja(0, 3.0, 3.05, 3.35, -1.25, 0, 'metal', OSC2);
  caja(0.05, 0.17, 0.3, 3.05, -1.2, -1.08, 'metal', OSC2);
  caja(2.83, 2.95, 0.3, 3.05, -1.2, -1.08, 'metal', OSC2);

  // ---- Upper facade ----
  // yellowish graphic panel
  caja(2.2, 3.7, 3.65, 5.15, -0.06, 0, 'liso', 0xd3c68a);
  pano('frente', 2.3, 2.85, 3.75, 4.5, -0.07, 'liso', 0xb9b98c);
  pano('frente', 2.95, 3.6, 4.35, 5.05, -0.07, 'liso', 0xe2d9ad);

  // two top-hung projecting windows
  for (const [a, b] of [[4.2, 5.55], [6.0, 7.35]]) {
    ventana('frente', a, b, 3.85, 5.1, 0, {vidrio: 0x39454d, marco: BLANCO, nx: 2});
    cuad([a, 4.45, -0.42], [b, 4.45, -0.42], [b, 5.1, -0.07], [a, 5.1, -0.07], 'vidrio', 0x9db3b5);
    cuad([a, 4.38, -0.45], [b, 4.38, -0.45], [b, 4.47, -0.41], [a, 4.47, -0.41], 'metal', BLANCO);
  }
  // cladding joints on the gray wall
  for (const x of [1.0, 2.0, 3.95, 5.78]) {
    pano('frente', x, x + 0.03, 3.36, yT(x) - 0.17, -0.012, 'liso', GRIS2);
  }

  // dark volume: panel joints and high window
  ventana('frente', 8.2, 9.65, 4.3, 5.9, -0.15, {vidrio: 0x33404a, marco: 0x50545b, nx: 2, ny: 2});
  for (const y of [3.75, 6.35]) {
    pano('frente', XD, W, y, y + 0.03, -0.162, 'liso', 0x484b52);
  }

  // ---- Left side: panelled wall with high windows ----
  pano('izq', 0.35, D, 0, 0.45, -0 + 0, 'concreto', 0x6d6f70);
  for (let i = 0; i < 5; i++) {
    const z = 2.4 + i * 4.1;
    ventana('izq', z, z + 1.8, 3.3, 4.3, 0, {vidrio: VID, marco: BLANCO, nx: 2, saliente: 0});
  }

  // ---- Back ----
  caja(1.0, 1.1, 0, 2.9, D - 0.06, D, 'metal', OSC2);
  pano('fondo', 1.1, 3.9, 0, 2.8, D, 'metal', 0x858a8e);
  ventana('fondo', 4.8, 7.0, 3.2, 4.4, D - 0.06, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('fondo', 8.2, 9.6, 3.2, 4.4, D - 0.06, {vidrio: VID, marco: OSC2, nx: 2});

  // ---- Roof: seams, skylights and equipment ----
  for (let i = 1; i < 14; i++) {
    const z = i * D / 14;
    cuad([0, yT(0) + 0.02, z], [XD, yT(XD) + 0.02, z], [XD, yT(XD) + 0.02, z + 0.06], [0, yT(0) + 0.02, z + 0.06], 'metal', 0x6e757b);
  }
  for (const z of [5.2, 10.1, 15.0]) {
    cuad([2, yT(2) + 0.04, z], [5.5, yT(5.5) + 0.04, z], [5.5, yT(5.5) + 0.04, z + 1.1], [2, yT(2) + 0.04, z + 1.1], 'vidrio', 0x9fb2ba);
  }
  caja(5.9, 7.0, 5.8, 6.95, 18.4, 19.6, 'metal', 0xb4b8b9);
  caja(3.6, 4.5, 5.4, 6.4, 18.5, 19.5, 'metal', 0xa9adaf);
}
