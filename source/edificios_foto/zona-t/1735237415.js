export const medidas = { ancho: 10.2, fondo: 14.5, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e8, W2 = 0xd6d7da, NEGRO = 0x1b1b1e, GRIS = 0x7f8484, ROJO = 0xa9512f;
  const ROSA = 0xd9a9ab, NAVY = 0x2b3040, VID = 0x2a3238, VERDE = 0x2f8f76, MARRON = 0x6f5a52;
  const X0 = 0.35, X1 = 10.2, ZM = 11.3, ZB = 14.4;

  // ---------- MASSING ----------
  // ground floor: Tostao side, and the right half set back behind entrance and cafe
  caja(X0, 5.7, 0, 3.9, 0.2, ZM, 'liso', W);
  caja(5.7, X1, 0, 3.9, 2.0, ZM, 'liso', W);
  // upper floor
  caja(X0, X1, 3.9, 6.6, 0.2, ZM, 'liso', W);
  // parapets
  caja(X0, X1, 6.6, 7.05, 0.2, 0.42, 'liso', W);
  caja(X0, X0 + 0.2, 6.6, 7.05, 0.42, ZM, 'liso', W);
  caja(X1 - 0.2, X1, 6.6, 7.05, 0.42, ZM, 'liso', W);
  caja(X0 + 0.2, X1 - 0.2, 6.6, 7.05, ZM - 0.2, ZM, 'liso', W);
  // fibre-cement roof inside the parapets
  inclinado(X0 + 0.2, X1 - 0.2, 6.95, 0.42, 6.65, ZM - 0.2, 'concreto', 0x9b9c9a);
  for (let i = 0; i < 24; i++) {
    const x = 0.75 + i * 0.385;
    inclinado(x, x + 0.14, 6.985, 0.42, 6.685, ZM - 0.2, 'concreto', 0xb0b1ae);
  }

  // ---------- PIERS ----------
  caja(X0, 1.3, 0, 7.5, -0.1, 0.9, 'liso', W);
  caja(4.6, 5.7, 0, 7.4, -0.12, 0.8, 'liso', W);
  caja(9.4, X1, 0, 7.3, -0.1, 0.8, 'liso', W);
  // wavy tile caps
  const tejas = (a, b, y, z0, z1) => {
    const n = Math.round((b - a) / 0.15), d = (b - a) / n;
    caja(a, b, y, y + 0.05, z0, z1, 'concreto', 0xc3c4c4);
    for (let i = 0; i < n; i++)
      caja(a + i * d + d * 0.2, a + i * d + d * 0.8, y + 0.05, y + 0.11, z0, z1, 'concreto', 0xd0d1d1);
  };
  tejas(X0, 1.3, 7.5, -0.17, 0.95);
  tejas(4.6, 5.7, 7.4, -0.19, 0.85);
  caja(9.4, X1, 7.3, 7.35, -0.13, 0.83, 'liso', W2);
  // dark grille on the central pier
  caja(4.83, 5.43, 0.95, 1.4, -0.16, -0.12, 'metal', NEGRO);
  for (let i = 0; i < 4; i++) caja(4.86, 5.4, 1.01 + i * 0.09, 1.04 + i * 0.09, -0.18, -0.16, 'metal', 0x44464a);
  // small spotlight
  caja(5.1, 5.2, 6.75, 6.83, -0.24, -0.12, 'metal', 0x3c3d40);
  // round-ish Tostao blade signs on the corner pier
  caja(0.42, 0.8, 3.75, 4.13, -0.3, -0.1, 'metal', NEGRO);
  aviso('frente', 0.44, 0.78, 3.77, 4.11, -0.31, 'T', {fondo: 0x1b1b1e, tinta: 0xd9a35a});
  caja(0.92, 1.25, 3.8, 4.1, -0.22, -0.1, 'metal', 0x2d4a3a);

  // ---------- TOSTAO / GAITANO BAY (1.3 - 4.6) ----------
  caja(1.3, 4.6, 0, 0.6, 0, 0.2, 'liso', NAVY);
  caja(1.3, 4.6, 0.6, 0.85, -0.08, 0.2, 'liso', W);
  ventana('frente', 1.32, 2.72, 0.85, 3.3, 0.2, {vidrio: VID, marco: NEGRO, grosor: 0.09, saliente: 0.1});
  ventana('frente', 2.72, 4.58, 0.85, 3.3, 0.2, {vidrio: VID, marco: NEGRO, grosor: 0.09, saliente: 0.1});
  caja(1.3, 4.6, 2.98, 3.03, 0.1, 0.2, 'metal', NEGRO);
  // corrugated metal fascia
  caja(1.3, 4.6, 3.28, 3.98, -0.2, 0.2, 'metal', GRIS);
  for (let i = 0; i < 27; i++) {
    const x = 1.33 + i * 0.121;
    caja(x, x + 0.055, 3.3, 3.96, -0.23, -0.2, 'metal', 0x959a9a);
  }
  caja(1.3, 4.6, 3.24, 3.3, -0.25, 0.2, 'metal', NEGRO);
  aviso('frente', 1.95, 3.6, 3.53, 3.91, -0.245, "TOSTAO'", {fondo: 0x868b8b, tinta: 0x1a1a1a});
  aviso('frente', 2.45, 3.1, 3.37, 3.51, -0.245, 'Café & Pan', {fondo: 0x868b8b, tinta: 0x1a1a1a});
  // white ledge
  caja(1.3, 4.6, 3.98, 4.24, -0.14, 0.2, 'liso', W);
  // display window
  ventana('frente', 1.32, 4.22, 4.24, 6.2, 0.2, {vidrio: 0x46525a, marco: 0xb9bdc0, grosor: 0.06});
  ventana('frente', 4.22, 4.58, 4.24, 6.2, 0.2, {vidrio: 0x46525a, marco: 0xc9cccf, grosor: 0.06});
  aviso('frente', 3.3, 4.05, 4.6, 5.95, 0.17, '50% OFF', {fondo: 0xd6d3cc, tinta: 0xd8403c});
  caja(1.3, 4.6, 6.2, 7.05, 0, 0.2, 'liso', W);
  // black Gaitano sign
  caja(1.32, 4.36, 6.12, 7.1, -0.2, 0, 'metal', 0x141416);
  aviso('frente', 1.42, 4.28, 6.42, 7.05, -0.21, 'Gaitano', {fondo: 0x141416, tinta: 0xf2f2f2});
  aviso('frente', 2.25, 3.55, 6.18, 6.4, -0.21, 'Prendas Y Textiles', {fondo: 0x141416, tinta: 0xd9b98a});

  // ---------- CRUMBS BAY, UPPER FLOOR (5.7 - 9.4) ----------
  caja(5.7, 9.4, 3.42, 4.2, 0, 0.2, 'liso', W);
  caja(5.7, 9.4, 3.42, 3.9, 0.2, 2.0, 'liso', W);
  caja(5.7, 9.4, 6.3, 7.05, 0, 0.2, 'liso', W);
  caja(5.7, 5.8, 4.2, 6.3, 0, 0.2, 'liso', W);
  caja(9.3, 9.4, 4.2, 6.3, 0, 0.2, 'liso', W);
  caja(5.7, 9.4, 7.05, 7.11, -0.06, 0.44, 'metal', 0x77797c);
  caja(5.76, 9.34, 4.14, 4.22, -0.07, 0.05, 'liso', 0xf0f0f0);
  ventana('frente', 5.8, 6.06, 4.22, 6.28, 0.12, {vidrio: 0x4a565c, marco: 0xd9dcde, grosor: 0.05});
  ventana('frente', 6.06, 8.92, 4.22, 6.28, 0.12, {vidrio: 0x36434a, marco: 0xc6cacc, grosor: 0.07});
  caja(5.8, 8.92, 4.22, 6.28, 0.13, 0.2, 'liso', 0x3a4044);
  // white louvred strip
  caja(8.92, 9.3, 4.22, 6.28, 0.1, 0.2, 'metal', 0x8d9194);
  for (let i = 0; i < 20; i++)
    caja(8.94, 9.28, 4.25 + i * 0.101, 4.31 + i * 0.101, 0.03, 0.1, 'metal', 0xe4e6e8);
  // wall lettering
  aviso('frente', 6.3, 6.72, 3.72, 3.9, -0.015, '79-70', {fondo: W, tinta: 0x77797c});
  aviso('frente', 8.0, 9.05, 3.74, 4.1, -0.015, 'Crumbs', {fondo: W, tinta: 0x18181a});
  aviso('frente', 8.4, 8.8, 3.65, 3.74, -0.015, 'BAKERY', {fondo: W, tinta: 0x18181a});

  // ---------- ENTRANCE WITH STAIR (5.7 - 7.25) ----------
  caja(5.7, 7.25, 0, 0.75, 0, 2.0, 'liso', 0xc9c6c0);
  for (let i = 0; i < 4; i++)
    caja(5.72, 7.55, 0, 0.75 - i * 0.19, -0.32 * (i + 1), -0.32 * i, 'ladrillo', i % 2 ? 0xa04b2b : ROJO);
  pano('frente', 5.7, 7.25, 0.75, 3.42, 1.99, 'liso', 0x55534f);
  for (let i = 0; i < 6; i++)
    caja(6.15, 6.95, 0.75, 0.93 + i * 0.18, 0.85 + i * 0.19, 1.99, 'liso', i % 2 ? 0x4a3a35 : 0x5a4740);
  caja(6.95, 7.0, 0.75, 2.7, 0.9, 1.99, 'liso', 0xd8d6d2);
  // black frame and lettered header
  caja(5.7, 5.8, 0.75, 3.42, -0.03, 0.15, 'metal', NEGRO);
  caja(7.1, 7.2, 0.75, 3.42, -0.03, 0.15, 'metal', NEGRO);
  caja(5.7, 7.2, 3.08, 3.44, -0.05, 0.15, 'metal', NEGRO);
  aviso('frente', 6.1, 6.8, 3.15, 3.36, -0.065, 'Gaitano', {fondo: 0x1b1b1e, tinta: 0xc9a878});
  ventana('frente', 6.8, 7.1, 0.75, 3.08, 0.1, {vidrio: VID, marco: NEGRO, grosor: 0.05});
  ventana('frente', 5.8, 6.02, 0.75, 3.08, 0.1, {vidrio: 0x9aa3a6, marco: NEGRO, grosor: 0.04});

  // ---------- CRUMBS CAFE (7.25 - 9.4) ----------
  caja(7.2, 7.6, 0, 3.42, 0, 2.0, 'liso', ROSA);
  caja(7.3, 7.46, 2.55, 2.75, -0.03, 0, 'metal', NEGRO);
  caja(7.6, 9.4, 0, 0.5, 0, 2.0, 'liso', 0xcfccc6);
  caja(7.55, 9.95, 0, 0.34, -0.45, 0, 'ladrillo', ROJO);
  caja(7.55, 9.95, 0, 0.17, -0.9, -0.45, 'ladrillo', 0xa04b2b);
  caja(7.55, 9.95, 0.34, 0.37, -0.47, 0, 'concreto', 0xb5b1aa);
  caja(9.4, X1, 0, 3.9, 0.8, 2.0, 'liso', W);
  pano('der', 0.02, 1.98, 0.5, 3.42, 7.61, 'liso', ROSA);
  pano('izq', 0.02, 1.98, 0.5, 3.42, 9.39, 'liso', 0xe2dedb);
  ventana('frente', 7.62, 9.38, 0.5, 3.3, 1.99, {vidrio: 0x54494a, marco: 0x3a3536, grosor: 0.06, nx: 2});
  caja(7.65, 8.9, 0.5, 1.5, 1.35, 1.85, 'liso', 0xe4e1dc);
  caja(7.62, 8.93, 1.5, 1.56, 1.3, 1.88, 'liso', 0x6b5747);
  caja(9.32, 9.4, 0.5, 3.42, -0.04, 0.06, 'metal', NEGRO);
  // pink face and dark box on the right pier
  pano('frente', 9.42, 9.85, 0.37, 3.3, -0.11, 'liso', ROSA);
  caja(9.46, 9.82, 0.75, 1.6, -0.2, -0.1, 'metal', NEGRO);
  // retractable awning
  caja(7.4, 9.98, 3.42, 3.56, -0.2, 0, 'metal', NEGRO);
  inclinado(7.45, 9.95, 3.22, -1.05, 3.52, -0.1, 'liso', 0x4b4b50);
  cuad([7.45, 3.2, -1.05], [9.95, 3.2, -1.05], [9.95, 3.5, -0.1], [7.45, 3.5, -0.1], 'liso', 0x3a3a3e);
  caja(7.45, 9.95, 2.98, 3.24, -1.08, -1.04, 'liso', 0x626268);
  aviso('frente', 8.3, 9.1, 3.0, 3.2, -1.09, 'Crumbs', {fondo: 0x626268, tinta: 0xf0f0f0});
  for (const x of [7.5, 9.86]) caja(x, x + 0.04, 3.17, 3.22, -1.05, 0, 'metal', 0x2a2a2c);
  // Crumbs lightbox (stepped to read as a disc)
  caja(9.42, 9.6, 4.02, 4.08, -0.3, -0.1, 'metal', NEGRO);
  caja(9.52, 10.12, 3.87, 4.23, -0.34, -0.22, 'liso', 0xdedbd4);
  caja(9.62, 10.02, 3.77, 4.33, -0.335, -0.225, 'liso', 0xdedbd4);
  aviso('frente', 9.55, 10.09, 3.94, 4.16, -0.355, 'Crumbs', {fondo: 0xdedbd4, tinta: 0x18181a});
  // service mast on the right pier
  caja(9.75, 9.8, 7.35, 7.7, 0.3, 0.35, 'metal', 0x3a3a3c);

  // ---------- LEFT STREET SIDE ----------
  caja(X0 - 0.04, X0, 0, 0.6, 0.9, 7.4, 'liso', NAVY);
  caja(X0 - 0.1, X0, 0.6, 0.8, 0.9, 7.4, 'liso', W);
  for (let i = 0; i < 4; i++) {
    const a = 1.0 + i * 1.6;
    if (i === 2) {
      ventana('izq', a, a + 1.55, 0.8, 3.25, X0, {vidrio: 0x202629, marco: NEGRO, grosor: 0.1, nx: 2});
    } else {
      ventana('izq', a, a + 1.55, 0.8, 3.25, X0, {vidrio: VID, marco: NEGRO, grosor: 0.08});
    }
  }
  caja(X0 - 0.2, X0, 3.28, 3.95, 0.9, 7.4, 'metal', GRIS);
  for (let i = 0; i < 40; i++) {
    const z = 0.93 + i * 0.161;
    caja(X0 - 0.23, X0 - 0.2, 3.3, 3.93, z, z + 0.07, 'metal', 0x959a9a);
  }
  aviso('izq', 3.1, 5.0, 3.42, 3.84, X0 - 0.245, "TOSTAO'", {fondo: 0x868b8b, tinta: 0x1a1a1a});
  caja(X0 - 0.12, X0, 3.95, 4.2, 0.9, 7.4, 'liso', W);
  ventana('izq', 1.1, 3.9, 4.22, 6.25, X0, {vidrio: 0x46525a, marco: 0xc9cccf, nx: 2});
  ventana('izq', 4.4, 7.2, 4.22, 6.1, X0, {vidrio: 0x46525a, marco: 0xc9cccf, nx: 2});
  caja(X0 - 0.15, X0, 6.15, 7.05, 4.3, 7.3, 'metal', 0x141416);
  aviso('izq', 4.45, 7.15, 6.25, 6.95, X0 - 0.16, 'Gaitano', {fondo: 0x141416, tinta: 0xf2f2f2});

  // white rear section with blinds
  ventana('izq', 8.0, 10.8, 4.3, 6.2, X0, {vidrio: 0x7d8580, marco: 0xe4e6e8, grosor: 0.09});
  for (let i = 0; i < 8; i++)
    pano('izq', 8.45, 10.35, 4.45 + i * 0.21, 4.56 + i * 0.21, X0 - 0.035, 'liso', 0xc9c9bd);
  caja(X0 - 0.07, X0, 4.3, 6.2, 8.4, 8.46, 'metal', 0xe4e6e8);
  caja(X0 - 0.07, X0, 4.3, 6.2, 10.34, 10.4, 'metal', 0xe4e6e8);

  // green brick rear volume
  caja(X0, X1, 0, 6.3, ZM, ZB, 'ladrillo', VERDE);
  inclinado(X0, X1, 6.62, ZM, 6.34, ZB, 'concreto', 0xa3a39e);
  cuad([X0, 6.3, ZM], [X0, 6.3, ZB], [X0, 6.34, ZB], [X0, 6.62, ZM], 'ladrillo', VERDE);
  cuad([X1, 6.3, ZM], [X1, 6.3, ZB], [X1, 6.34, ZB], [X1, 6.62, ZM], 'ladrillo', VERDE);
  pano('fondo', X0, X1, 6.3, 6.34, ZB, 'ladrillo', VERDE);
  ventana('izq', 12.0, 14.2, 4.2, 5.8, X0, {vidrio: 0x3c2f2f, marco: 0xb8a58f});

  // restaurant shopfront and brown awning
  caja(X0 - 0.06, X0, 0, 0.55, 7.6, ZB, 'concreto', 0x6e6c6a);
  for (let i = 0; i < 4; i++) {
    const a = 7.65 + i * 1.68;
    ventana('izq', a, a + 1.66, 0.55, 2.85, X0, {vidrio: 0x2c3230, marco: 0x2a2625, grosor: 0.07});
  }
  caja(X0 - 0.08, X0, 2.85, 3.25, 7.6, ZB, 'liso', 0x241f20);
  caja(X0 - 0.12, X0, 3.78, 3.9, 7.6, ZB, 'metal', 0x2b2829);
  cuad([0.03, 3.3, 7.6], [0.03, 3.3, ZB], [X0, 3.82, ZB], [X0, 3.82, 7.6], 'liso', 0x8a736a);
  caja(0.02, 0.06, 3.08, 3.32, 7.6, ZB, 'liso', MARRON);
  for (const z of [7.6, 10.95, 14.36]) caja(0.04, X0, 3.26, 3.3, z, z + 0.04, 'metal', 0x2b2829);
  aviso('izq', 9.2, 11.4, 3.1, 3.3, 0.01, 'Lago | PARRILLA |', {fondo: MARRON, tinta: 0xf0ece6});

  // ---------- BACK (inferred) ----------
  rejilla(1.2, 9.4, 4.3, 5.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x49545a, marco: 0xd0d2d2, nx: 2});
  }, {margenX: 0.5, margenY: 0.05});
  ventana('fondo', 1.8, 3.2, 1.3, 2.5, ZB, {vidrio: 0x49545a, marco: 0xd0d2d2, nx: 2});
  caja(7.2, 8.2, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x55595c);
}
