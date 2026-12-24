export const medidas = { ancho: 5.0, fondo: 15.1, alto: 4.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 5.0, D = 15.1;
  const GRIS = 0x85857f, GRIS_OSC = 0x5d5e5c, LADR = 0xa9694a, NEGRO = 0x20211f;
  const AMAR = 0xe0a91c, ZINC = 0x8f9291, CONC = 0x99958b;

  // --- Massing: low front body and taller brick shed behind ---
  caja(0, W, 0, 3.1, 0.5, 5.0, 'concreto', GRIS);
  caja(0, W, 0, 4.2, 5.0, D, 'ladrillo', LADR);

  // --- Street wall: piers and lintel, openings recessed ---
  caja(0, 0.15, 0, 3.3, 0, 0.5, 'concreto', GRIS_OSC);
  caja(2.15, 2.5, 0, 3.3, 0, 0.5, 'concreto', GRIS);
  caja(4.5, W, 0, 3.3, 0, 0.5, 'concreto', GRIS);
  caja(0.15, 2.15, 2.98, 3.3, 0, 0.5, 'concreto', GRIS_OSC);
  caja(2.5, 4.5, 2.3, 3.3, 0, 0.5, 'concreto', GRIS);
  caja(0, W, 3.3, 3.4, 0, 0.55, 'concreto', CONC);

  // --- Yellow and black striped metal gate ---
  caja(0.15, 2.15, 0.04, 2.98, 0.14, 0.22, 'metal', NEGRO);
  const n = 10, paso = 2.0 / n;
  for (let i = 0; i < n; i++) {
    const x = 0.15 + i * paso + 0.04;
    caja(x, x + 0.11, 0.1, 2.42, 0.1, 0.14, 'metal', AMAR);
  }
  caja(0.15, 2.15, 2.42, 2.5, 0.08, 0.14, 'metal', AMAR);
  caja(0.15, 2.15, 2.9, 2.98, 0.08, 0.14, 'metal', AMAR);
  caja(0.15, 2.15, 0.04, 0.1, 0.08, 0.14, 'metal', NEGRO);
  caja(1.13, 1.17, 0.1, 2.9, 0.07, 0.14, 'metal', NEGRO);
  for (let i = 0; i < 6; i++) {
    const x = 0.25 + i * 0.33;
    caja(x, x + 0.13, 2.55, 2.85, 0.11, 0.14, 'metal', 0x8b8a80);
  }
  caja(1.02, 1.28, 1.1, 1.2, 0.05, 0.1, 'metal', 0x55554f);

  // --- Small shop opening beside the gate ---
  ventana('frente', 2.55, 3.5, 0.08, 2.25, 0.5,
    {vidrio: 0x27302f, marco: 0x35352f, nx: 1, ny: 2});
  ventana('frente', 3.5, 4.45, 0.75, 2.25, 0.5,
    {vidrio: 0x2d3836, marco: 0x35352f, nx: 2, ny: 1});
  caja(3.5, 4.5, 0, 0.75, 0.3, 0.5, 'liso', 0x6e7069);
  caja(2.5, 3.5, 0, 0.08, 0.1, 0.5, 'concreto', CONC);

  // --- Yellow hanging banner (its lettering is not legible in the photos) ---
  caja(2.45, 4.5, 2.32, 3.2, -0.05, 0, 'liso', 0xd3b42d);
  pano('frente', 2.5, 4.45, 3.08, 3.15, -0.06, 'liso', 0x6b5a1c);
  pano('frente', 2.5, 4.45, 2.37, 2.43, -0.06, 'liso', 0x6b5a1c);
  for (let i = 0; i < 9; i++) {
    const x = 2.66 + i * 0.19;
    pano('frente', x, x + 0.12, 2.76, 2.98, -0.06, 'liso', 0x514719);
  }
  for (let i = 0; i < 12; i++) {
    const x = 2.7 + i * 0.135;
    pano('frente', x, x + 0.08, 2.54, 2.65, -0.06, 'liso', 0x7a6722);
  }

  // --- Painted graffiti patches on the grey piers ---
  pano('frente', 4.55, 4.95, 0.02, 0.5, -0.01, 'liso', 0x5b5d5a);
  cuad([4.58, 0.9, -0.015], [4.9, 1.05, -0.015], [4.86, 1.75, -0.015], [4.62, 1.55, -0.015], 'liso', 0x4c6d78);
  cuad([4.6, 1.8, -0.015], [4.92, 1.9, -0.015], [4.88, 2.35, -0.015], [4.64, 2.25, -0.015], 'liso', 0xb7b4a8);
  cuad([2.2, 0.7, -0.015], [2.44, 0.8, -0.015], [2.42, 1.5, -0.015], [2.23, 1.35, -0.015], 'liso', 0x596b61);

  // --- Front roof: corrugated sheet with low side parapets ---
  techo(0.15, W - 0.15, 0.55, 5.0, 3.13, 'metal', ZINC);
  caja(0, 0.15, 3.1, 3.4, 0.55, 5.0, 'ladrillo', LADR);
  caja(W - 0.15, W, 3.1, 3.4, 0.55, 5.0, 'ladrillo', LADR);
  for (let i = 1; i < 12; i++) {
    const x = 0.15 + i * 0.39;
    caja(x, x + 0.05, 3.1, 3.17, 0.55, 5.0, 'metal', 0x7d8180);
  }

  // --- High windows of the rear shed, above the front roof ---
  rejilla(0.5, 4.5, 3.5, 4.05, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 5.0,
      {vidrio: 0x4d5a5e, marco: 0x474a48, nx: 2, ny: 1});
  }, {margenX: 0.15, margenY: 0});

  // --- Rear shed: party-wall parapets and sloped sheet roof ---
  caja(0, 0.15, 4.2, 4.85, 5.0, D, 'ladrillo', LADR);
  caja(W - 0.15, W, 4.2, 4.85, 5.0, D, 'ladrillo', LADR);
  caja(0.15, W - 0.15, 4.2, 4.85, 5.0, 5.15, 'liso', 0x424443);
  caja(0.15, W - 0.15, 4.2, 4.3, D - 0.15, D, 'ladrillo', LADR);
  caja(0, 0.15, 4.85, 4.95, 5.0, D, 'concreto', CONC);
  caja(W - 0.15, W, 4.85, 4.95, 5.0, D, 'concreto', CONC);
  caja(0.15, W - 0.15, 4.85, 4.95, 5.0, 5.15, 'concreto', CONC);
  inclinado(0.15, W - 0.15, 4.75, 5.15, 4.31, D, 'metal', ZINC);
  for (let i = 1; i < 12; i++) {
    const x = 0.15 + i * 0.39;
    inclinado(x, x + 0.06, 4.78, 5.15, 4.34, D, 'metal', 0x747978);
  }
  // Translucent roof sheets
  inclinado(1.4, 1.68, 4.77, 5.15, 4.33, D, 'liso', 0xc3c9c4);
  inclinado(3.35, 3.63, 4.77, 5.15, 4.33, D, 'liso', 0xc3c9c4);

  // --- Concrete frame on the exposed upper brickwork ---
  pano('frente', 0, 0.2, 3.4, 4.2, 4.98, 'concreto', CONC);
  pano('frente', W - 0.2, W, 3.4, 4.2, 4.98, 'concreto', CONC);

  // --- Back facade: inferred service door and windows ---
  ventana('fondo', 0.6, 1.8, 1.2, 2.3, D - 0.06,
    {vidrio: 0x46545a, marco: 0x5a5c5a, saliente: 0.05, nx: 2});
  pano('fondo', 0.6, 1.8, 1.2, 2.3, D - 0.005, 'vidrio', 0x46545a);
  pano('fondo', 3.1, 4.1, 0, 2.2, D - 0.005, 'metal', 0x4b4e4d);
}
