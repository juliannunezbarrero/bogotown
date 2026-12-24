export const medidas = { ancho: 13.2, fondo: 33.5, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const FIN = 0x82594d, JUNTA = 0x553830, OSC = 0x2b2c30, ACERO = 0x222327;
  const MAD = 0x6b4838, GRIS = 0x8b8880, VID = 0x35404a, CLARO = 0xd3dad9;

  // ---------- main volumes ----------
  caja(0, 13.05, 4.3, 9.8, 0.6, 24, 'liso', OSC);            // upper floors
  caja(3.2, 13.05, 0, 4.3, 3, 24, 'liso', 0x2a2526);         // restaurant
  caja(0, 3.2, 0, 4.3, 9, 24, 'liso', 0x242326);             // end of passage
  caja(0, 0.2, 0, 4.3, 0, 9, 'liso', OSC);                   // passage left wall
  caja(12.95, 13.2, 0, 4.3, 0, 3, 'liso', 0x4d4038);         // right end wall
  caja(0, 13.05, 9.8, 12.6, 9, 24, 'liso', 0x36373b);        // top floor, set back
  caja(0, 13.05, 0, 7.2, 24, 33.5, 'concreto', 0xa39d90);    // rear volume

  // ---------- dark end panels of the facade and terrace sides ----------
  caja(0, 0.35, 4.3, 13, 0, 0.6, 'metal', 0x3a3d43);
  caja(12.87, 13.2, 4.3, 13, 0, 0.6, 'metal', 0x303238);
  caja(0, 0.15, 9.8, 12.9, 0.6, 9, 'liso', 0x36383d);
  caja(12.9, 13.05, 9.8, 12.9, 0.6, 9, 'liso', 0x303238);

  // ---------- vertical fins ----------
  const N = 15, X0 = 0.5, W = 0.28, PASO = (12.7 - W - X0) / (N - 1);
  for (let i = 0; i < N; i++) {
    const x = X0 + i * PASO;
    caja(x, x + W, 4.3, 13, 0, 0.6, 'liso', FIN);
    for (let k = 1; k < 6; k++) {
      const y = 4.3 + k * 1.45;
      pano('frente', x, x + W, y - 0.012, y + 0.012, -0.008, 'liso', JUNTA);
    }
  }
  // glazing between the fins
  for (let i = 0; i < N - 1; i++) {
    const a = X0 + i * PASO + W, b = a + PASO - W;
    ventana('frente', a, b, 4.5, 6.85, 0.6, {vidrio: VID, marco: ACERO, grosor: 0.05, ny: 2});
    ventana('frente', a, b, 7.15, 9.55, 0.6, {vidrio: VID, marco: ACERO, grosor: 0.05, ny: 2});
    ventana('frente', a, b, 9.85, 11.3, 0.6, {vidrio: 0x9fb2b8, marco: ACERO, grosor: 0.05});
  }
  // slab edges and rails tying the fins together
  caja(0.35, 12.87, 6.88, 7.1, 0.42, 0.6, 'metal', ACERO);
  caja(0.35, 12.87, 9.6, 9.84, 0.42, 0.6, 'metal', ACERO);
  caja(0.35, 12.87, 11.3, 11.42, 0.42, 0.6, 'metal', ACERO);
  caja(0.35, 12.87, 12.5, 12.7, 0.4, 0.6, 'metal', 0x4a4a4d);

  // ---------- rooftop terrace with glass cover ----------
  techo(0.15, 12.9, 0.6, 9, 9.82, 'liso', 0x7b6a58);
  for (let i = 0; i <= 7; i++) {
    const x = 0.35 + i * 1.74;
    caja(x, x + 0.1, 12.45, 12.65, 0.6, 9, 'metal', 0x55565a);
  }
  for (let k = 0; k < 4; k++) {
    const z = 2.4 + k * 1.8;
    caja(0.15, 12.9, 12.5, 12.6, z, z + 0.08, 'metal', 0x66676a);
  }
  caja(0.15, 12.9, 12.65, 12.69, 0.6, 9, 'vidrio', 0xb9c8ca);
  rejilla(0.5, 12.6, 10, 12.2, 6, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 9, {vidrio: 0x46525a, marco: ACERO, nx: 2});
  }, {margenX: 0.12, margenY: 0});

  // ---------- main roof ----------
  techo(0, 13.05, 9, 24, 12.62, 'concreto', 0x77756f);
  caja(0, 0.18, 12.6, 12.95, 9, 24, 'liso', 0x3d3e42);
  caja(12.87, 13.05, 12.6, 12.95, 9, 24, 'liso', 0x3d3e42);
  caja(0.18, 12.87, 12.6, 12.95, 23.82, 24, 'liso', 0x3d3e42);
  caja(2, 4, 12.6, 13.5, 17, 19, 'metal', 0x8b8e90);
  caja(8.4, 9.8, 12.6, 13.6, 14, 15.4, 'metal', 0x74777a);
  caja(5.6, 6.3, 12.6, 13.4, 20, 20.7, 'metal', 0x3a3b3e);

  // ---------- rear volume roof ----------
  techo(0, 13.05, 24, 33.5, 7.22, 'concreto', 0x85827a);
  caja(0, 0.18, 7.2, 7.6, 24, 33.5, 'concreto', 0x99938a);
  caja(12.87, 13.05, 7.2, 7.6, 24, 33.5, 'concreto', 0x99938a);
  caja(0.18, 12.87, 7.2, 7.6, 33.32, 33.5, 'concreto', 0x99938a);

  // ---------- Ribbera Rooftop passage, left ----------
  caja(0.2, 3.2, 0, 0.04, 0, 9, 'concreto', 0x77756f);
  for (let i = 0; i < 26; i++) {
    const z = 0.05 + i * 0.34;
    caja(3.02, 3.2, 1.0, 4.3, z, z + 0.17, 'liso', i % 3 ? 0x5b4236 : 0x735443);
  }
  caja(3.08, 3.2, 0, 4.3, 0, 9, 'liso', 0x30282a);
  caja(2.92, 3.2, 0, 1.0, 0, 9, 'concreto', 0x9a978e);
  caja(3.0, 3.3, 0, 4.3, -0.12, 0.05, 'liso', 0x7d5a47);
  for (let i = 0; i < 9; i++) {
    const z = 0.8 + i * 0.95;
    caja(0.2, 3.08, 4.12, 4.3, z, z + 0.12, 'liso', MAD);
  }
  pano('frente', 0.6, 1.5, 0.04, 2.3, 8.98, 'metal', 0x9a9c9c);
  ventana('frente', 1.7, 2.8, 0.05, 2.5, 9, {vidrio: 0x20262b, marco: ACERO, nx: 2});
  // passage canopy and sign
  caja(0, 3.3, 4.12, 4.32, -0.6, 0.6, 'metal', 0x4a3930);
  caja(0.15, 3.15, 3.55, 4.6, -0.68, -0.6, 'metal', 0x2f3337);
  aviso('frente', 0.2, 3.1, 4.0, 4.56, -0.69, 'RIBBERA', {fondo: 0x2f3337, tinta: 0xa9dbe6});
  aviso('frente', 0.85, 2.5, 3.6, 3.95, -0.69, 'ROOFTOP', {fondo: 0x2f3337, tinta: 0xc3e3ea});

  // ---------- restaurant ground floor, recessed ----------
  caja(3.2, 12.95, 0, 0.04, 0, 3, 'concreto', 0x6e6a66);
  techo(9.7, 11.8, 0, 3, 0.05, 'liso', 0x8397a6);
  for (let i = 0; i < 7; i++) for (let j = 0; j < 9; j++) {
    if ((i + j) % 2) continue;
    techo(9.7 + i * 0.3, 10 + i * 0.3, 0.15 + j * 0.3, 0.45 + j * 0.3, 0.06, 'liso', 0xd2d5d2);
  }
  rejilla(3.4, 9.4, 0.9, 3.5, 5, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 3, {vidrio: 0x2d3238, marco: 0x1d1b1d, nx: 2, ny: 4});
  }, {margenX: 0.05, margenY: 0});
  ventana('frente', 9.7, 11.7, 0.06, 3.0, 3, {vidrio: 0x23282e, marco: 0x3b2b25, nx: 2});
  ventana('frente', 11.85, 12.85, 0.6, 3.0, 3, {vidrio: 0x23282e, marco: 0x3b2b25});
  caja(8.5, 9.6, 0, 1.15, 1.1, 1.7, 'liso', 0x5b3527);
  // built-in planters along the front
  for (let i = 0; i < 5; i++) {
    const x = 3.4 + i * 1.22;
    caja(x, x + 1.18, 0, 0.62, -0.1, 0.5, 'concreto', GRIS);
    techo(x + 0.06, x + 1.12, -0.04, 0.44, 0.63, 'liso', 0x3a3328);
  }
  caja(11.95, 12.95, 0, 0.7, -0.1, 0.5, 'concreto', GRIS);
  techo(12.01, 12.89, -0.04, 0.44, 0.71, 'liso', 0x3a3328);

  // ---------- timber and glass canopy ----------
  const NB = 12, BP = (13.02 - 3.32) / (NB - 1);
  for (let i = 0; i < NB; i++) {
    const x = 3.32 + i * BP;
    caja(x, x + 0.18, 3.78, 4.12, -1.5, 3, 'liso', 0x7b5141);
    if (i < NB - 1) {
      caja(x + 0.18, x + BP, 4.06, 4.1, -1.35, 0.6, 'liso', CLARO);
      // hanging bottle lanterns
      const z = [-0.9, 0.3, -0.3, 1.2][i % 4], b = [2.75, 2.45, 2.9][i % 3];
      const c = x + 0.09;
      caja(c - 0.012, c + 0.012, b + 0.5, 3.79, z - 0.012, z + 0.012, 'metal', 0x2a2522);
      caja(c - 0.09, c + 0.09, b, b + 0.34, z - 0.09, z + 0.09, 'liso', 0xb9a684);
      caja(c - 0.045, c + 0.045, b + 0.34, b + 0.52, z - 0.045, z + 0.045, 'liso', 0x9d8b6d);
    }
  }
  caja(3.32, 13.15, 3.85, 4.06, 0.3, 0.48, 'liso', 0x5a3d32);
  caja(3.32, 12.95, 3.85, 4.06, 1.9, 2.05, 'liso', 0x5a3d32);

  // ---------- Cantina La 15 sign standing on the canopy ----------
  caja(3.6, 8.7, 4.08, 4.18, -1.32, -1.2, 'metal', 0x3a2c27);
  for (let i = 0; i < 5; i++) {
    const x = 3.8 + i * 1.12;
    caja(x, x + 0.06, 4.1, 5.8, -1.26, -1.2, 'metal', 0x3a2c27);
  }
  caja(3.7, 8.6, 4.85, 5.9, -1.32, -1.25, 'liso', 0x65453b);
  caja(4.1, 8.6, 4.25, 4.77, -1.32, -1.25, 'liso', 0x65453b);
  aviso('frente', 3.7, 8.6, 4.85, 5.9, -1.33, 'CANTINA LA 15', {fondo: 0x65453b, tinta: 0xeee3cd});
  aviso('frente', 4.1, 8.6, 4.25, 4.77, -1.33, 'Prime STEAK HOUSE', {fondo: 0x65453b, tinta: 0xd8d2c6});

  // security camera at the right of the canopy
  caja(11.35, 11.5, 4.1, 4.4, -1.1, -0.95, 'metal', 0xdedede);
  caja(11.28, 11.57, 4.38, 4.6, -1.2, -0.85, 'liso', 0xe6e6e4);

  // ---------- right side: steel frame with brick and louvre infill ----------
  for (let i = 0; i < 6; i++) {
    const z = 3 + i * 4.15;
    caja(13.05, 13.2, 0, 12.6 - (z < 9 ? 2.8 : 0), z, z + 0.25, 'metal', ACERO);
    if (i < 5) {
      const a = z + 0.25, b = z + 4.15;
      pano('der', a, b, 0.1, 4.1, 13.06, 'concreto', 0x7d7971);
      pano('der', a, b, 4.5, 6.8, 13.06, 'ladrillo', 0x8a5140);
      pano('der', a, b, 7.2, 9.5, 13.06, i % 2 ? 'ladrillo' : 'liso', i % 2 ? 0x8a5140 : 0x3b3c40);
      if (i === 1 || i === 3) {
        for (let k = 0; k < 9; k++) {
          caja(13.05, 13.12, 4.7 + k * 0.22, 4.8 + k * 0.22, a + 0.4, b - 0.4, 'metal', 0x4a3d36);
        }
      }
    }
  }
  caja(13.05, 13.18, 4.1, 4.4, 3, 24, 'metal', ACERO);
  caja(13.05, 13.18, 6.85, 7.15, 3, 24, 'metal', ACERO);
  caja(13.05, 13.18, 9.55, 9.8, 3, 24, 'metal', ACERO);

  // ---------- back ----------
  rejilla(0.8, 12.2, 0.6, 7, 4, 2, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 33.5, {vidrio: 0x48545b, marco: 0x3b3c3e, nx: 2});
  }, {margenX: 0.5, margenY: 0.7});
  rejilla(0.8, 12.2, 7.5, 12.4, 4, 2, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 24, {vidrio: 0x48545b, marco: ACERO, nx: 2});
  }, {margenX: 0.5, margenY: 0.45});
}
