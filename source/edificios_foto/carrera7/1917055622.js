export const medidas = { ancho: 25.8, fondo: 58.3, alto: 41.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6d4ce, JUNTA = 0xb3b1ab, NEGRO = 0x1b1c21, GRANITO = 0x27272b;
  const LAMA = 0x2a2c33, AZUL = 0x4c6c8c, OSCURO = 0x1d2632, MARCO = 0x2c3540;
  const Y0 = 8.6, FH = 3.04, N = 10;

  // ---------- PODIUM ----------
  caja(1.3, 17.2, 0, 6.9, 3, 36, 'liso', GRANITO);
  caja(17.2, 23, 0, 6.9, 9, 36, 'liso', GRANITO);
  // white side wall and the large canopy slab
  caja(0, 1.3, 0, 6.9, 0, 36, 'liso', BLANCO);
  caja(0, 25.8, 6.9, 8.1, 0, 36, 'liso', BLANCO);
  // canopy soffit: closes the underside of the slab and ties the columns to it
  cuad([0, 6.9, 0], [25.8, 6.9, 0], [25.8, 6.9, 36], [0, 6.9, 36], 'liso', BLANCO);
  techo(0.4, 25.4, 0.4, 35.6, 8.12, 'concreto', 0x97958f);
  // cladding joints
  for (let y = 0.75; y < 8; y += 0.75) {
    pano('izq', 0, 36, y, y + 0.035, -0.01 + 0.005, 'liso', JUNTA);
    if (y < 6.8) pano('frente', 0, 1.3, y, y + 0.035, -0.01, 'liso', JUNTA);
  }
  for (let z = 2; z < 36; z += 2) pano('izq', z, z + 0.03, 0, 8.1, -0.005, 'liso', JUNTA);
  for (let x = 1.3; x < 25.5; x += 1.5) pano('frente', x, x + 0.03, 6.9, 8.1, -0.01, 'liso', JUNTA);
  for (let z = 1.5; z < 36; z += 1.5) pano('der', z, z + 0.03, 6.9, 8.1, 25.8, 'liso', JUNTA);

  // ground floor glazing, left of the granite wall
  rejilla(1.4, 11.2, 0.4, 6.8, 6, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 3, { vidrio: 0x2b2830, marco: 0x15161a, grosor: 0.05, nx: 1, ny: 3 });
  });
  // granite wall joints
  for (let y = 1.1; y < 6.8; y += 1.1) pano('frente', 11.2, 17.2, y, y + 0.025, 2.98, 'liso', 0x3a3a3f);
  for (let x = 12.7; x < 17; x += 1.5) pano('frente', x, x + 0.025, 0, 6.9, 2.98, 'liso', 0x3a3a3f);
  // wall sign and logo
  aviso('frente', 12.1, 14.9, 3.75, 4.4, 2.95, 'BANCO GNB', { fondo: GRANITO, tinta: 0xd8d8d4 });
  aviso('frente', 12.1, 14.9, 3.1, 3.75, 2.95, 'SUDAMERIS', { fondo: GRANITO, tinta: 0xd8d8d4 });
  pano('frente', 15.1, 16.2, 3.2, 4.15, 2.95, 'liso', 0xc9ccc8);
  pano('frente', 15.25, 16.05, 3.65, 3.98, 2.93, 'liso', 0x55605c);
  pano('frente', 15.6, 15.7, 3.3, 3.65, 2.93, 'liso', 0x55605c);
  aviso('frente', 14.2, 16.4, 1.75, 2.05, 2.95, 'Cra 7 No. 75-85', { fondo: GRANITO, tinta: 0xc4c4c0 });

  // recessed entrance under the canopy
  rejilla(17.3, 22.9, 3, 6.8, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 9, { vidrio: 0x3b4a50, marco: 0x22252a, grosor: 0.05, ny: 2 });
  });
  rejilla(17.3, 22.9, 0.05, 3, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 9, { vidrio: 0x46575c, marco: 0x22252a, grosor: 0.07 });
  });
  rejilla(3.1, 8.9, 0.3, 6.8, 3, 1, (a, b, c, d) => {
    ventana('der', a, b, c, d, 17.2, { vidrio: 0x30363c, marco: 0x1b1d22, ny: 3 });
  });
  rejilla(9.2, 35.8, 0.6, 6.7, 9, 1, (a, b, c, d) => {
    ventana('der', a, b, c, d, 23, { vidrio: 0x3c5058, marco: 0x24282d, nx: 2, ny: 3 });
  });
  // dark granite columns carrying the canopy (the front one runs up into the slab)
  caja(22.7, 24.2, 0, 8.1, 1.5, 3.3, 'liso', NEGRO);
  caja(23, 24.2, 0, 6.9, 18, 19.2, 'liso', NEGRO);
  caja(23, 24.2, 0, 6.9, 33, 34.2, 'liso', NEGRO);
  // planter plinth and long bench
  caja(1.3, 19.2, 0, 0.35, 1.2, 3, 'liso', 0x2c2c2f);
  caja(5.8, 17.4, 0.35, 0.95, 1.5, 2.3, 'liso', 0xb29f7d);

  // ---------- TOWER ----------
  caja(10.5, 23.4, 8.1, 39, 2.1, 36, 'liso', NEGRO);
  // big white slab, detached from the canopy by a dark shadow gap
  caja(10.2, 17.3, 9.3, 39, 1.5, 2.1, 'liso', BLANCO);
  // white roof slab
  caja(10.2, 24.5, 39, 40, 1.5, 36.5, 'liso', BLANCO);
  techo(10.7, 24, 2, 36, 40.02, 'concreto', 0x8d8c88);
  caja(13.5, 20.5, 40, 41.4, 20, 29, 'concreto', 0xa4a29c);
  // tile joints on the white slab
  for (let i = 1; i < 41; i++) {
    const y = 9.3 + i * 0.75;
    pano('frente', 10.2, 17.3, y, y + 0.035, 1.485, 'liso', JUNTA);
  }
  for (let i = 1; i < 7; i++) {
    const x = 10.2 + i * 7.1 / 7;
    pano('frente', x, x + 0.025, 9.3, 40, 1.485, 'liso', 0xbfbdb7);
  }
  for (let x = 18.3; x < 24.4; x += 1.2) pano('frente', x, x + 0.025, 39, 40, 1.485, 'liso', JUNTA);

  // large rooftop sign: green tree logo and lettering
  pano('frente', 11.5, 15.9, 35.6, 38.6, 1.45, 'liso', 0x5f927d);
  const copa = [[12.5, 14.9, 36.5, 36.9], [12.1, 15.3, 36.9, 37.4], [12.5, 14.9, 37.4, 37.8], [13.0, 14.4, 37.8, 38.15]];
  for (const c of copa) pano('frente', c[0], c[1], c[2], c[3], 1.42, 'liso', 0x9bb5a8);
  pano('frente', 13.55, 13.85, 35.95, 36.5, 1.42, 'liso', 0x9bb5a8);
  pano('frente', 11.8, 15.6, 35.8, 35.95, 1.42, 'liso', 0x9bb5a8);
  aviso('frente', 11.5, 15.9, 34.35, 35.4, 1.45, 'BANCO', { fondo: BLANCO, tinta: 0xa29a87 });
  aviso('frente', 11.3, 16.1, 32.65, 34.35, 1.45, 'GNB', { fondo: BLANCO, tinta: 0x3f689f });
  aviso('frente', 11.5, 15.9, 31.8, 32.6, 1.45, 'SUDAMERIS', { fondo: BLANCO, tinta: 0x8e8b72 });

  // storeys
  for (let f = 0; f < N; f++) {
    const a = Y0 + f * FH, b = a + FH;
    // glass behind the front louvres
    ventana('frente', 17.45, 23.3, a + 0.45, b - 0.05, 2.1, { vidrio: 0x26384c, marco: 0x17191e, nx: 5 });
    // left curtain wall
    ventana('izq', 2.15, 15, a, b, 10.5, { vidrio: AZUL, marco: 0x3b4d60, grosor: 0.04, saliente: 0.04, nx: 9, ny: 2 });
    // recessed strip on the right side
    ventana('der', 5.1, 8.95, a + 0.4, b, 23.4, { vidrio: OSCURO, marco: MARCO, nx: 2 });
    // back of the tower
    rejilla(10.8, 23.1, a + 0.7, b - 0.2, 4, 1, (p, q, c, d) => {
      ventana('fondo', p, q, c, d, 36, { vidrio: 0x3b5168, marco: MARCO, nx: 2 });
    });
  }
  // left curtain wall above the lower dark volume
  ventana('izq', 15, 35.9, 33.8, 38.9, 10.5, { vidrio: AZUL, marco: 0x3b4d60, grosor: 0.04, saliente: 0.04, nx: 14, ny: 3 });

  // horizontal louvres on the front, returning around the right corner
  for (let i = 0; i < 5; i++) {
    const x = 17.35 + i * 1.5;
    caja(x, x + 0.08, 8.1, 39, 1.75, 2.1, 'metal', NEGRO);
  }
  for (let y = 8.6; y < 38.9; y += 0.46) {
    caja(17.3, 23.9, y, y + 0.14, 1.52, 1.82, 'metal', LAMA);
    caja(23.4, 23.9, y, y + 0.14, 1.82, 5, 'metal', LAMA);
  }

  // ---------- LEFT LOUVRED VOLUME ----------
  caja(8.4, 10.5, 8.1, 33.6, 15, 35.5, 'liso', 0x14161b);
  for (let y = 8.5; y < 33.4; y += 0.46) {
    caja(8.15, 10.5, y, y + 0.16, 14.8, 35.7, 'metal', LAMA);
  }
  caja(8.15, 10.5, 33.5, 33.8, 14.8, 35.7, 'metal', NEGRO);

  // ---------- RIGHT PROJECTING GLASS VOLUME ----------
  const RB = 9.8, RT = 35.6, RN = 8, RH = (RT - RB) / RN;
  caja(23.4, 25.3, RB, RT, 9, 35, 'liso', 0x22303e);
  for (let f = 0; f < RN; f++) {
    const a = RB + f * RH, b = a + RH;
    ventana('frente', 23.5, 25.25, a + 0.08, b - 0.08, 9, { vidrio: 0x31577c, marco: 0x1c2a38, ny: 2 });
    ventana('der', 9.05, 22, a, b, 25.3, { vidrio: 0x7890a5, marco: 0x506475, grosor: 0.04, saliente: 0.04, nx: 9, ny: 2 });
    ventana('der', 22, 34.95, a, b, 25.3, { vidrio: 0x7890a5, marco: 0x506475, grosor: 0.04, saliente: 0.04, nx: 9, ny: 2 });
    ventana('fondo', 23.5, 25.25, a + 0.08, b - 0.08, 35, { vidrio: 0x3b5168, marco: MARCO });
  }
  // glass strip between that volume and the roof slab
  ventana('der', 9, 35.8, 35.8, 38.9, 23.4, { vidrio: OSCURO, marco: MARCO, nx: 12 });

  // ---------- LOW REAR VOLUME (inferred) ----------
  caja(4, 22, 0, 4, 36, 58.3, 'concreto', 0xaaa8a1);
  techo(4.3, 21.7, 36.1, 58, 4.02, 'concreto', 0x8a8984);
  rejilla(37, 57.5, 1.2, 3.2, 6, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, 4, { vidrio: 0x3b4a55, marco: MARCO, nx: 2 });
    ventana('der', a, b, c, d, 22, { vidrio: 0x3b4a55, marco: MARCO, nx: 2 });
  }, { margenX: 0.5 });
  rejilla(4.8, 21.2, 1.2, 3.2, 5, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 58.2 + 0.1 - 0.06, { vidrio: 0x3b4a55, marco: MARCO, nx: 2, saliente: 0.05 });
  }, { margenX: 0.4 });
}
