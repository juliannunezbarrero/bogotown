export const medidas = { ancho: 6.1, fondo: 14.2, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.1;
  const MURO = 0xd9d4c8, LADR = 0x8f4f3b, TEJA = 0xa65f45, TEJA2 = 0x8a4b37;
  const BLANCO = 0xe6e5e0, OSC = 0x2f2927, VID = 0x36424a, GRIS = 0x9a958b;

  // --- main volumes ---
  caja(0, W, 0, 2.75, 0.9, 10.5, 'liso', MURO);        // ground floor, recessed
  caja(0, W, 2.75, 5.6, 0, 10.5, 'liso', MURO);        // upper floor
  caja(0, W, 0, 2.9, 10.5, 14.1, 'liso', MURO);        // rear single-storey wing
  caja(0, W, 2.9, 3.05, 10.5, 14.1, 'concreto', GRIS); // rear flat roof slab

  // --- ground floor: brick piers framing the porch ---
  caja(0, 0.35, 0, 2.75, 0, 0.9, 'ladrillo', LADR);
  caja(3.0, 3.4, 0, 2.75, 0, 0.9, 'ladrillo', LADR);
  caja(W - 0.35, W, 0, 2.75, 0, 0.9, 'ladrillo', LADR);
  caja(0.35, W - 0.35, 0, 0.1, 0, 0.9, 'concreto', GRIS);
  pano('frente', 3.4, W - 0.35, 0.1, 2.75, 0.88, 'ladrillo', LADR);

  // white garage door
  caja(0.35, 3.0, 0.1, 2.45, 0.72, 0.9, 'metal', BLANCO);
  caja(0.35, 3.0, 2.45, 2.75, 0.6, 0.9, 'liso', MURO);
  for (let i = 1; i < 6; i++) {
    const y = 0.1 + i * 0.39;
    caja(0.4, 2.95, y - 0.015, y + 0.015, 0.7, 0.73, 'metal', 0xb5b4af);
  }
  caja(1.5, 1.85, 1.0, 1.06, 0.67, 0.73, 'metal', 0x55534f);

  // entrance door and side window in the dark porch
  caja(3.55, 4.55, 0.1, 2.3, 0.8, 0.9, 'liso', OSC);
  caja(3.63, 4.47, 0.18, 1.1, 0.77, 0.81, 'liso', 0x4a352b);
  caja(3.63, 4.47, 1.2, 2.22, 0.77, 0.81, 'liso', 0x4a352b);
  caja(4.32, 4.38, 1.08, 1.24, 0.73, 0.81, 'metal', 0xb0aca2);
  ventana('frente', 4.75, 5.65, 0.95, 2.3, 0.88, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  caja(4.7, 5.7, 0.85, 0.95, 0.75, 0.9, 'concreto', GRIS);

  // --- slab band and upper facade ---
  caja(0, W, 2.65, 2.9, -0.12, 0.02, 'concreto', 0xc3bdb0);
  caja(0, 0.2, 2.9, 5.4, -0.06, 0.02, 'ladrillo', LADR);
  caja(W - 0.2, W, 2.9, 5.4, -0.06, 0.02, 'ladrillo', LADR);
  pano('frente', 0.2, W - 0.2, 2.9, 3.6, -0.015, 'ladrillo', LADR);
  rejilla(0.45, W - 0.45, 3.7, 5.1, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, -0.12, 0.02, 'concreto', GRIS);
    caja(a0 - 0.05, a1 + 0.05, y1, y1 + 0.1, -0.08, 0.02, 'concreto', 0xc3bdb0);
  }, {margenX: 0.25, margenY: 0});

  // --- gabled clay tile roof ---
  const yE = 5.5, yR = 7.3, zF = -0.4, zR = 5.2, zB = 10.8;
  inclinado(0, W, yE, zF, yR, zR, 'liso', TEJA);
  inclinado(0, W, yE, zB, yR, zR, 'liso', TEJA);
  const n = 20;
  for (let i = 0; i < n; i++) {
    const x = (i + 0.3) * W / n, x2 = x + 0.12;
    inclinado(x, x2, yE + 0.03, zF, yR + 0.03, zR, 'liso', TEJA2);
    inclinado(x, x2, yE + 0.03, zB, yR + 0.03, zR, 'liso', TEJA2);
  }
  caja(0, W, 7.22, 7.4, zR - 0.13, zR + 0.13, 'liso', TEJA2);

  // eaves, soffits and gutters
  caja(0, W, 5.38, 5.48, -0.36, 0.02, 'liso', BLANCO);
  caja(0, W, 5.36, 5.52, -0.44, -0.34, 'metal', 0xcfcac0);
  caja(0, W, 5.38, 5.48, 10.48, 10.76, 'liso', BLANCO);
  caja(0, W, 5.36, 5.52, 10.74, 10.84, 'metal', 0xcfcac0);

  // gable ends (party walls)
  for (const x of [0, W]) {
    cuad([x, 5.58, 0], [x, 7.27, zR - 0.05], [x, 7.27, zR + 0.05], [x, 5.58, 10.5], 'liso', MURO);
  }

  // --- back ---
  rejilla(0.4, W - 0.4, 3.75, 5.0, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 10.5, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  }, {margenX: 0.35, margenY: 0});
  ventana('fondo', 0.7, 2.9, 1.0, 2.3, 14.1, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  pano('fondo', 3.9, 4.8, 0, 2.15, 14.13, 'metal', 0x6d6a64);

  // rear parapet
  caja(0, 0.15, 3.05, 3.4, 10.5, 14.1, 'liso', MURO);
  caja(W - 0.15, W, 3.05, 3.4, 10.5, 14.1, 'liso', MURO);
  caja(0.15, W - 0.15, 3.05, 3.4, 13.95, 14.1, 'liso', MURO);
}
