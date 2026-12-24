// The photos show three different buildings; this models the brick "D' Paris / TAILOR" one (photos 1 and 2).
export const medidas = { ancho: 9.0, fondo: 14.6, alto: 10.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5f45, BR2 = 0x84493a, BRL = 0xae7355, CON = 0xc4c1b8, OSC = 0x25211f;
  const W = 9, F = 14.6, D = 2.95, TOP = 8.8, PAR = 9.2, B = 3.35;
  const ZL = 0.25, ZR = 0; // facade planes: left bay set back, right bay forward
  const MARCO = 0x2b2725, V3 = 0x46545b, V2 = 0x8f8b7c;

  // --- Main volumes (plastered party walls) ---
  caja(0, W, 0, B, 1.2, F, 'concreto', CON);
  caja(0, D, B, TOP, ZL + 0.2, F, 'concreto', CON);
  caja(D, W, B, TOP, ZR + 0.2, F, 'concreto', CON);

  // --- Upper facade: brick skin with recessed windows ---
  function piel(x0, x1, y0, y1, z, a0, a1, b0, b1) {
    caja(x0, a0, y0, y1, z, z + 0.2, 'ladrillo', BR);
    caja(a1, x1, y0, y1, z, z + 0.2, 'ladrillo', BR);
    caja(a0, a1, y0, b0, z, z + 0.2, 'ladrillo', BR);
    caja(a0, a1, b1, y1, z, z + 0.2, 'ladrillo', BR);
    // soldier-course sill and lintel
    caja(a0 - 0.1, a1 + 0.1, b0 - 0.16, b0, z - 0.06, z + 0.02, 'ladrillo', BR2);
    caja(a0 - 0.1, a1 + 0.1, b1, b1 + 0.16, z - 0.03, z + 0.02, 'ladrillo', BR2);
  }
  function hojas(xs, y0, y1, p, vidrio, nx, ny) {
    for (let i = 0; i < xs.length - 1; i++) {
      const ancha = xs[i + 1] - xs[i] > 0.8;
      ventana('frente', xs[i], xs[i + 1], y0, y1, p,
        { vidrio, marco: MARCO, grosor: 0.05, nx: ancha ? nx : 1, ny });
    }
  }
  // second floor
  piel(0, D, B, 6.0, ZL, 0.45, 2.7, 3.85, 5.6);
  hojas([0.45, 0.9, 2.25, 2.7], 3.85, 5.6, ZL + 0.2, V2, 1, 1);
  piel(D, W, B, 6.0, ZR, 4.1, 8.4, 3.85, 5.6);
  hojas([4.1, 4.6, 6.2, 7.8, 8.4], 3.85, 5.6, ZR + 0.2, V2, 1, 1);
  // curtain / security grid lines
  for (let i = 1; i < 6; i++) {
    const x = 0.9 + i * 0.225;
    caja(x - 0.008, x + 0.008, 3.9, 5.55, ZL + 0.17, ZL + 0.2, 'metal', 0x5d594e);
  }
  for (let i = 1; i < 14; i++) {
    if (i === 7) continue;
    const x = 4.6 + i * 3.2 / 14;
    caja(x - 0.008, x + 0.008, 3.9, 5.55, ZR + 0.17, ZR + 0.2, 'metal', 0x5d594e);
  }
  for (let j = 1; j < 5; j++) {
    const y = 3.85 + j * 0.35;
    caja(0.9, 2.25, y - 0.008, y + 0.008, ZL + 0.17, ZL + 0.2, 'metal', 0x5d594e);
    caja(4.6, 7.8, y - 0.008, y + 0.008, ZR + 0.17, ZR + 0.2, 'metal', 0x5d594e);
  }
  // third floor
  piel(0, D, 6.0, TOP, ZL, 0.6, 2.5, 6.4, 8.1);
  hojas([0.6, 1.0, 2.1, 2.5], 6.4, 8.1, ZL + 0.2, V3, 1, 1);
  piel(D, W, 6.0, TOP, ZR, 3.75, 8.4, 6.4, 8.1);
  hojas([3.75, 4.25, 6.05, 7.85, 8.4], 6.4, 8.1, ZR + 0.2, V3, 1, 1);
  caja(4.25, 7.85, 6.86, 6.9, ZR + 0.13, ZR + 0.2, 'metal', MARCO);
  // casement standing open at the left of the large window
  cuad([3.8, 6.5, 0.17], [4.08, 6.5, -0.2], [4.08, 7.75, -0.2], [3.8, 7.75, 0.17], 'vidrio', V3);
  caja(4.06, 4.1, 6.5, 7.75, -0.22, -0.18, 'metal', MARCO);
  cuad([3.8, 6.5, 0.17], [4.08, 6.5, -0.2], [4.08, 6.56, -0.2], [3.8, 6.56, 0.17], 'metal', MARCO);
  cuad([3.8, 7.69, 0.17], [4.08, 7.69, -0.2], [4.08, 7.75, -0.2], [3.8, 7.75, 0.17], 'metal', MARCO);

  // --- Floor bands ---
  caja(0, D, 5.94, 6.04, ZL - 0.06, ZL + 0.02, 'ladrillo', BRL);
  caja(D, W, 5.94, 6.04, ZR - 0.06, ZR + 0.02, 'ladrillo', BRL);
  caja(0, D, 8.36, 8.44, ZL - 0.07, ZL + 0.02, 'concreto', 0xa58a76);
  caja(D, W, 8.36, 8.44, ZR - 0.07, ZR + 0.02, 'concreto', 0xa58a76);

  // --- Parapet, dentil frieze and coping ---
  caja(0, D, TOP, PAR - 0.08, ZL, ZL + 0.2, 'ladrillo', BR);
  caja(D, W, TOP, PAR - 0.08, ZR, ZR + 0.2, 'ladrillo', BR);
  for (let x = 0.06; x < W - 0.1; x += 0.2) {
    const z = x < D ? ZL : ZR;
    if (x < D && x + 0.1 > D) continue;
    caja(x, x + 0.1, 8.82, 8.96, z - 0.07, z + 0.02, 'ladrillo', BR2);
  }
  caja(0, D, 8.96, 9.12, ZL - 0.09, ZL + 0.02, 'ladrillo', BR2);
  caja(D, W, 8.96, 9.12, ZR - 0.09, ZR + 0.02, 'ladrillo', BR2);
  caja(0, D, 9.12, PAR, ZL - 0.13, ZL + 0.25, 'ladrillo', 0x70473a);
  caja(D, W, 9.12, PAR, ZR - 0.13, ZR + 0.25, 'ladrillo', 0x70473a);
  caja(0, 0.15, TOP, 9.1, ZL + 0.2, F, 'concreto', CON);
  caja(W - 0.15, W, TOP, 9.1, ZR + 0.2, F, 'concreto', CON);
  caja(0.15, W - 0.15, TOP, 9.1, F - 0.15, F, 'concreto', CON);

  // --- Roof ---
  techo(0.15, W - 0.15, 0.45, F - 0.15, TOP + 0.02, 'concreto', 0x85827b);
  caja(8.45, W, TOP, 9.75, 2.6, 3.3, 'ladrillo', BR2);
  caja(5.6, 7.2, TOP, 9.15, 7.5, 9.3, 'concreto', 0x9d9a92);
  ventanaTecho();
  function ventanaTecho() {
    techo(5.7, 7.1, 7.6, 9.2, 9.17, 'vidrio', 0x7f9299);
  }
  // TV antenna
  caja(7.08, 7.12, TOP, 10.65, 1.6, 1.64, 'metal', 0x6d6d6d);
  caja(6.5, 7.7, 10.5, 10.53, 1.6, 1.63, 'metal', 0x858585);
  for (let i = 0; i < 6; i++) {
    const x = 6.52 + i * 0.22;
    caja(x, x + 0.02, 10.5, 10.52, 1.25 + i * 0.03, 1.98 - i * 0.03, 'metal', 0x858585);
  }

  // --- Ground floor: brick piers and lintel ---
  caja(0, 0.3, 0, B, ZL, 1.2, 'ladrillo', BR);
  caja(3.2, 4.1, 0, B, ZL, 1.2, 'ladrillo', BR);
  caja(4.9, 5.65, 0, B, 0.1, 1.2, 'ladrillo', BR);
  caja(8.72, W, 0, B, 0.1, 1.2, 'ladrillo', BR);
  caja(0.3, 3.2, 2.6, B, ZL, 1.2, 'ladrillo', BR);
  caja(4.1, 4.9, 2.55, B, 0.15, 1.2, 'ladrillo', BR);
  caja(5.65, 8.72, 2.6, B, 0.1, 1.2, 'ladrillo', BR);
  caja(D, W, B - 0.12, B, -0.05, 0.3, 'ladrillo', BR2);

  // D' Paris shop
  caja(0.3, 3.2, 0, 2.6, 0.6, 1.2, 'liso', 0x4a3a33);
  caja(0.3, 3.2, 0, 0.35, 0.4, 0.6, 'ladrillo', BR2);
  ventana('frente', 0.35, 2.2, 0.35, 2.55, 0.6, { vidrio: 0x3f4a4e, marco: 0x3a3532, nx: 2 });
  ventana('frente', 2.25, 3.15, 0.35, 2.55, 0.6, { vidrio: 0x353e42, marco: 0x3a3532 });
  caja(0.1, 3.3, 2.58, 3.3, 0.08, 0.27, 'liso', 0xd9d9d4);
  aviso('frente', 0.14, 3.26, 2.62, 3.26, 0.07, "D' Paris", { fondo: 0xdededa, tinta: 0xb01f24 });

  // Notice and round red sign beside the entrance
  caja(3.42, 3.98, 1.75, 2.65, 0.19, 0.27, 'liso', 0xd8d5cc);
  aviso('frente', 3.44, 3.96, 1.78, 2.62, 0.18, 'EXCLUSIVO', { fondo: 0xe4e1d8, tinta: 0x3a3434 });
  caja(3.5, 3.92, 2.75, 3.12, 0.18, 0.27, 'liso', 0xa8322f);

  // Recessed entrance to the upper floors
  pano('frente', 4.1, 4.9, 0, 2.55, 1.19, 'liso', OSC);
  ventana('frente', 4.15, 4.85, 0.05, 2.1, 1.18, { vidrio: 0x2b3234, marco: 0x1c1a19, nx: 2, ny: 3 });
  caja(4.2, 4.8, 2.15, 2.45, 1.1, 1.2, 'liso', 0xc9a63a);
  caja(4.1, 4.9, 0, 0.12, 0.35, 1.2, 'concreto', 0x8d8780);

  // TAILOR shop
  caja(5.65, 8.72, 0, 2.6, 0.55, 1.2, 'liso', 0x2a2020);
  caja(5.65, 8.72, 0, 0.2, 0.35, 0.55, 'concreto', 0x6b625c);
  ventana('frente', 5.7, 6.5, 0.2, 2.55, 0.55, { vidrio: 0x2c3134, marco: 0x1d1b1b });
  ventana('frente', 6.5, 8.4, 0.2, 2.55, 0.55, { vidrio: 0x3b4650, marco: 0x1d1b1b, nx: 2 });
  caja(8.42, 8.72, 0.2, 2.6, 0.3, 0.55, 'liso', 0x7a1f26);
  caja(5.45, 8.8, 2.5, 3.32, -0.22, 0.12, 'liso', 0x151314);
  aviso('frente', 5.6, 8.65, 2.76, 3.29, -0.23, 'TAILOR', { fondo: 0x151314, tinta: 0xf0eeee });
  aviso('frente', 5.6, 8.65, 2.53, 2.75, -0.23, 'MODA PERSONALIZADA', { fondo: 0x151314, tinta: 0xd8d2d2 });
  caja(5.6, 8.65, 2.745, 2.765, -0.25, -0.21, 'liso', 0xb3202a);
  // small yellow plate on the right pier
  caja(8.76, 8.94, 2.1, 2.32, 0.06, 0.12, 'liso', 0xd8b13a);

  // Facade lamp at the right end, downpipe in the bay corner
  caja(8.62, 8.84, 8.5, 8.62, -0.2, 0.02, 'metal', 0xb9b9b5);
  caja(2.86, 2.94, B, 8.3, ZL - 0.06, ZL + 0.02, 'metal', 0x7f4c3b);

  // --- Rear facade (inferred) ---
  for (let n = 0; n < 2; n++) {
    const y = 4.2 + n * 2.6;
    rejilla(0.6, 8.4, y, y + 1.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, F - 0.07, { vidrio: 0x56646a, marco: 0x4a4643, nx: 2, saliente: 0.06 });
      pano('fondo', a0, a1, y0, y1, F, 'vidrio', 0x56646a);
    }, { margenX: 0.45, margenY: 0 });
  }
  pano('fondo', 1.2, 2.2, 0, 2.2, F, 'metal', 0x5a5550);
  pano('fondo', 4.2, 7.4, 1.1, 2.3, F, 'vidrio', 0x56646a);
}
