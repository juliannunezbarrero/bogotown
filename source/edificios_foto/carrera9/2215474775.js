// Photos 1 and 4 (brick building with red frame) are used as the reference;
// photos 2, 3 and 5 show a different, white and green building.
export const medidas = { ancho: 13.4, fondo: 15.2, alto: 11.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c6144, BR2 = 0x8d553c, RED = 0x6e2424, CREMA = 0xc9b88f, BLANCO = 0xdedfdc;
  const CORTINA = 0xaab0b0, OSC = 0x39434a, GRIS = 0x8b857b, PISO = 0x77736c;

  // ---------- main volumes ----------
  caja(0.9, 5.1, 0, 3.3, 0, 2, 'ladrillo', BR);
  caja(5.1, 13.4, 0, 3.3, 0.8, 2, 'ladrillo', BR);
  caja(13.15, 13.4, 0, 3.3, 0, 0.8, 'ladrillo', BR);
  caja(0.9, 13.4, 3.3, 7.1, 0, 2, 'ladrillo', BR);
  caja(0.9, 7.3, 0, 7.1, 2, 15.05, 'ladrillo', BR);
  caja(7.3, 13.4, 0, 7.1, 2, 14.35, 'ladrillo', BR);
  techo(1.1, 7.3, 0.2, 14.85, 7.12, 'concreto', PISO);
  techo(7.3, 13.2, 0.2, 14.15, 7.12, 'concreto', PISO);

  // parapets and coping
  caja(0.9, 13.4, 7.1, 7.5, 0, 0.2, 'ladrillo', BR);
  caja(0.9, 1.1, 7.1, 7.5, 0.2, 15.05, 'ladrillo', BR);
  caja(13.2, 13.4, 7.1, 7.5, 0.2, 14.35, 'ladrillo', BR);
  caja(1.1, 7.3, 7.1, 7.5, 14.85, 15.05, 'ladrillo', BR);
  caja(7.3, 13.2, 7.1, 7.5, 14.15, 14.35, 'ladrillo', BR);
  caja(0.88, 13.4, 7.5, 7.56, -0.03, 0.22, 'concreto', BR2);
  caja(0.88, 1.12, 7.5, 7.56, 0.22, 15.05, 'concreto', BR2);

  // low side wing with red entrance canopy
  caja(0.12, 0.9, 0, 2.7, 4.2, 13.35, 'ladrillo', BR);
  caja(0.1, 0.9, 2.7, 3.15, 1.95, 13.35, 'liso', RED);
  caja(0.12, 0.42, 0, 2.7, 2.0, 2.3, 'liso', RED);

  // ---------- red projecting frame and large window ----------
  caja(1.7, 13.4, 3.3, 7.0, -0.25, 0, 'liso', RED);
  caja(1.7, 13.4, 3.3, 3.95, -0.4, -0.25, 'liso', RED);
  caja(1.7, 13.4, 6.55, 7.0, -0.4, -0.25, 'liso', RED);
  caja(1.7, 2.4, 3.95, 6.55, -0.4, -0.25, 'liso', RED);
  caja(12.9, 13.4, 3.95, 6.55, -0.4, -0.25, 'liso', RED);
  rejilla(2.4, 12.9, 3.95, 6.2, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, -0.27, {vidrio: CORTINA, marco: BLANCO, grosor: 0.05, saliente: 0.08, nx: 1, ny: 4});
  });
  rejilla(2.4, 12.9, 6.2, 6.55, 12, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, -0.27, {vidrio: CORTINA, marco: BLANCO, grosor: 0.04, saliente: 0.08});
    // tilted-open vents in the central bays
    if (i >= 3 && i <= 6) {
      cuad([a0 + 0.05, 6.52, -0.35], [a1 - 0.05, 6.52, -0.35], [a1 - 0.05, 6.3, -0.55], [a0 + 0.05, 6.3, -0.55], 'vidrio', CORTINA);
    }
  });
  // folds of the curtains
  for (let i = 0; i < 42; i++) {
    const x = 2.52 + i * 0.25;
    pano('frente', x, x + 0.05, 4.03, 6.14, -0.3, 'liso', i % 3 ? 0xc3c5c2 : 0x92989a);
  }

  // ---------- ground floor: steps and platform ----------
  caja(5.1, 13.15, 0, 0.75, 0, 0.8, 'concreto', GRIS);
  for (let i = 0; i < 5; i++) {
    const y = 0.15 * (i + 1), z = -1.5 + 0.3 * i;
    caja(3.0, 13.4, 0, y, z, i === 4 ? 0 : z + 0.3, 'concreto', i % 2 ? 0x89837a : 0x928c82);
    pano('frente', 3.0, 13.4, y - 0.04, y, z - 0.01, 'concreto', 0xaaa398);
  }
  caja(0.9, 3.0, 0, 0.55, -0.06, 0, 'liso', RED);

  // side window with cream jamb
  caja(3.18, 3.4, 0.75, 3.3, -0.05, 0, 'liso', CREMA);
  ventana('frente', 3.4, 4.4, 1.0, 3.2, 0, {vidrio: OSC, marco: BLANCO, nx: 1, ny: 1});
  caja(3.4, 4.4, 0.92, 1.0, -0.08, 0, 'concreto', CREMA);

  // recessed glass entrance
  const vanos = [[5.1, 6.4], [6.4, 7.45], [7.45, 8.5], [8.5, 9.9], [9.9, 11.5], [11.5, 13.15]];
  vanos.forEach(([a, b], i) => {
    const puerta = i === 1 || i === 2;
    ventana('frente', a, b, 0.75, 3.28, 0.8, {vidrio: OSC, marco: puerta ? 0x8f9596 : 0xc9cbc8, grosor: 0.05});
    caja(a + 0.08, b - 0.08, 1.75, 2.0, 0.74, 0.8, 'liso', 0x8d999b);
    if (!puerta) caja(a, b, 0.75, 0.92, 0.7, 0.8, 'liso', BLANCO);
  });
  caja(7.3, 7.34, 1.4, 2.4, 0.66, 0.8, 'metal', 0xc8cccc);
  caja(7.56, 7.6, 1.4, 2.4, 0.66, 0.8, 'metal', 0xc8cccc);
  // cream column
  caja(9.7, 10.3, 0.75, 3.3, -0.18, 0.28, 'liso', CREMA);
  caja(9.78, 10.22, 0.75, 3.3, -0.25, 0.35, 'liso', CREMA);

  // ---------- logo and sign ----------
  const zl = -0.03;
  cuad([2.05, 2.5, zl], [1.7, 2.72, zl], [1.62, 3.02, zl], [2.0, 2.85, zl], 'liso', 0x3c4f8f);
  cuad([2.05, 2.5, zl], [2.02, 2.85, zl], [2.3, 3.08, zl], [2.36, 2.72, zl], 'liso', 0xb87845);
  cuad([2.05, 2.46, zl], [1.75, 2.58, zl], [1.66, 2.72, zl], [1.98, 2.6, zl], 'liso', 0x75539a);
  aviso('frente', 1.3, 2.75, 2.05, 2.42, zl, 'Portal', {fondo: BR, tinta: 0x6c4590});
  aviso('frente', 1.85, 2.75, 1.7, 2.05, zl, 'Real', {fondo: BR, tinta: 0x2c2024});
  aviso('frente', 1.3, 2.75, 1.46, 1.66, zl, 'Conjunto Residencial', {fondo: BR, tinta: 0x2c2024});

  // ---------- set-back upper volumes ----------
  caja(4.2, 5.6, 7.1, 8.2, 2.6, 12.5, 'ladrillo', BR);
  caja(5.6, 13.4, 7.1, 8.2, 2.6, 3.6, 'ladrillo', BR);
  caja(4.7, 13.4, 7.65, 8.0, 2.55, 2.6, 'liso', RED);
  caja(5.6, 8.2, 7.1, 10.4, 3.6, 14.1, 'ladrillo', BR);
  caja(8.2, 13.4, 7.1, 11.0, 3.1, 14.1, 'ladrillo', BR);
  techo(4.3, 5.6, 2.7, 12.4, 8.22, 'concreto', PISO);
  techo(5.75, 8.2, 3.75, 13.95, 10.42, 'concreto', PISO);
  techo(8.35, 13.25, 3.25, 13.95, 11.02, 'concreto', PISO);
  // copings
  caja(5.55, 8.2, 10.4, 10.48, 3.55, 3.75, 'concreto', BR2);
  caja(5.55, 5.75, 10.4, 10.48, 3.75, 14.1, 'concreto', BR2);
  caja(8.15, 13.4, 11.0, 11.08, 3.05, 3.25, 'concreto', BR2);
  caja(8.15, 8.35, 11.0, 11.08, 3.25, 14.1, 'concreto', BR2);
  caja(13.2, 13.4, 11.0, 11.08, 3.25, 14.1, 'concreto', BR2);

  // cream vertical strips with windows
  caja(7.5, 8.2, 8.2, 10.4, 3.55, 3.6, 'liso', CREMA);
  ventana('frente', 7.55, 8.15, 8.75, 9.85, 3.55, {vidrio: 0x7f8a8d, marco: BLANCO, grosor: 0.05});
  caja(11.2, 12.0, 8.2, 10.1, 3.05, 3.1, 'liso', CREMA);
  ventana('frente', 11.25, 11.95, 9.6, 10.1, 3.05, {vidrio: OSC, marco: BLANCO, grosor: 0.06});

  // ---------- left side (inferred) ----------
  for (let k = 0; k < 4; k++) {
    const z = 3.2 + k * 2.8;
    caja(0.86, 0.9, 3.3, 7.1, z - 0.1, z + 1.3, 'liso', CREMA);
    ventana('izq', z, z + 1.2, 4.3, 6.0, 0.86, {vidrio: 0x7f8a8d, marco: BLANCO, nx: 2, ny: 1});
  }
  for (let k = 0; k < 3; k++) {
    const z = 5 + k * 2.9;
    ventana('izq', z, z + 1.2, 8.7, 9.8, 5.6, {vidrio: 0x7f8a8d, marco: BLANCO, nx: 2, ny: 1});
  }

  // ---------- back (inferred) ----------
  for (const y of [1.0, 4.3]) {
    for (const x of [1.8, 4.6]) {
      ventana('fondo', x, x + 1.6, y, y + 1.5, 15.05, {vidrio: 0x7f8a8d, marco: BLANCO, nx: 2, ny: 1});
    }
    for (const x of [8.3, 11.0]) {
      ventana('fondo', x, x + 1.6, y, y + 1.5, 14.35, {vidrio: 0x7f8a8d, marco: BLANCO, nx: 2, ny: 1});
    }
  }
  for (const x of [6.2, 9.0, 11.3]) {
    ventana('fondo', x, x + 1.4, 8.5, 9.8, 14.1, {vidrio: 0x7f8a8d, marco: BLANCO, nx: 2, ny: 1});
  }
}
