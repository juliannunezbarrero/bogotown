export const medidas = { ancho: 44.9, fondo: 63.5, alto: 40.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc9c6bb, BLANCO2 = 0xb9b7ae, GRIS = 0x8d8c90, JUNTA = 0x9d9b93;
  const LAD = 0xa9603a, LAD2 = 0x96532f, VID = 0x2f3b46, MARCO = 0x4a4f54;
  const OSC = 0x2b2e32, CLARO = 0xa9bac6, METAL = 0x6d7276, ROJO = 0xb3262e, TECHO = 0x85837d;
  const H0 = 9, PISO = 3.1, NP = 8, HS = H0 + PISO * NP, HT = 36.6, HL = 37.4;
  const P = 2.35;

  // Oblique right-hand side of the lot
  const X = z => 39.4 + 0.153 * (z - 1.3);
  function prisma(a0, a1, b0, b1, z0, z1, y0, y1, m, c) {
    // a0,a1: left/right x at z0; b0,b1: left/right x at z1
    cuad([a0, y0, z0], [a1, y0, z0], [a1, y1, z0], [a0, y1, z0], m, c);
    cuad([a1, y0, z0], [b1, y0, z1], [b1, y1, z1], [a1, y1, z0], m, c);
    cuad([b1, y0, z1], [b0, y0, z1], [b0, y1, z1], [b1, y1, z1], m, c);
    cuad([b0, y0, z1], [a0, y0, z0], [a0, y1, z0], [b0, y1, z1], m, c);
    cuad([a0, y1, z0], [a1, y1, z0], [b1, y1, z1], [b0, y1, z1], m, c);
    cuad([a0, y0, z0], [b0, y0, z1], [b1, y0, z1], [a1, y0, z0], m, c);
  }
  const bloque = (xl, off, z0, z1, y0, y1, m, c) =>
    prisma(xl, X(z0) + off, xl, X(z1) + off, z0, z1, y0, y1, m, c);
  const banda = (o0, o1, z0, z1, y0, y1, m, c) =>
    prisma(X(z0) + o0, X(z0) + o1, X(z1) + o0, X(z1) + o1, z0, z1, y0, y1, m, c);

  // ---------- HOTEL: white volumes ----------
  caja(0.2, 26.5, H0, 35.8, P, 18, 'liso', BLANCO);
  caja(0.2, 15, 0, 35.8, 17.9, 55, 'liso', BLANCO);
  caja(0.8, 26.5, 0, H0, 4, 18, 'concreto', BLANCO2);
  caja(14.9, 25.4, 0, 7, 17.9, 46, 'concreto', BLANCO2);
  techo(0.3, 26.4, 2.9, 17.9, 35.83, 'concreto', TECHO);
  techo(0.3, 14.9, 17.9, 54.9, 35.83, 'concreto', TECHO);
  techo(15, 25.3, 18.1, 45.9, 7.03, 'concreto', TECHO);

  // Parapets
  caja(0.2, 26.5, HS, HT, 2.1, 2.9, 'liso', BLANCO);
  caja(0.2, 0.6, 35.7, HT, 2.9, 55, 'liso', BLANCO);
  caja(0.6, 15, 35.7, HT, 54.6, 55, 'liso', BLANCO);
  caja(14.6, 15, 35.7, HT, 18, 54.6, 'liso', BLANCO);
  caja(15, 26.5, 35.7, HT, 17.6, 18, 'liso', BLANCO);

  // Main sign and logo
  aviso('frente', 3.9, 23.5, 34.3, 36.2, 2.06, 'Hilton Garden Inn', {fondo: BLANCO, tinta: ROJO});
  caja(1.7, 3.5, 34.35, 36.15, 2.02, 2.12, 'liso', ROJO);
  for (let i = 0; i < 2; i++) {
    pano('frente', 1.95 + i * 0.7, 2.5 + i * 0.7, 34.6, 35.15, 2.0, 'liso', 0xd98c8c);
    pano('frente', 1.95 + i * 0.7, 2.5 + i * 0.7, 35.35, 35.9, 2.0, 'liso', 0xd98c8c);
  }

  // Main facade: 10 modules, irregular pattern. [first module, width], top to bottom
  const U = 2.35, X0 = 1.5;
  const filas = [
    [[0,1],[2,2],[5,1],[6,2],[8,1]],
    [[0,2],[2,2],[5,1],[6,1],[9,1]],
    [[0,1],[3,1],[5,1],[7,1],[8,2]],
    [[0,2],[2,1],[5,1],[7,1],[8,2]],
    [[1,1],[3,1],[5,1],[7,1],[8,2]],
    [[1,1],[2,1],[4,1],[6,2],[9,1]],
    [[0,2],[3,1],[4,1],[7,1],[8,1]],
    [[0,2],[3,1],[5,1],[7,1],[8,2]]
  ];
  const aletas = [
    [2,4,6,8], [2,4,6], [2,5,6,8], [2,5,6,8],
    [2,5,6,8], [1,4,5], [2,4,5,8], [2,5,6,8]
  ];
  pano('frente', X0, X0 + 10 * U, H0 + 0.2, HS, P - 0.02, 'liso', GRIS);
  caja(0.2, X0, H0, HS, 2.1, P + 0.05, 'liso', BLANCO);
  caja(X0 + 10 * U, 26.5, H0, HS, 2.1, P + 0.05, 'liso', BLANCO);
  caja(0.2, 26.5, H0 - 0.5, H0 + 0.35, 2.08, 4.1, 'liso', BLANCO);
  for (let f = 0; f < NP; f++) {
    const y = HS - (f + 1) * PISO;
    if (f < NP - 1) caja(X0, X0 + 10 * U, y - 0.15, y + 0.17, 2.05, P + 0.05, 'liso', BLANCO);
    for (const [u, w] of filas[f]) {
      ventana('frente', X0 + u * U + 0.18, X0 + (u + w) * U - 0.18, y + 0.42, y + PISO - 0.25, P - 0.03,
        {vidrio: VID, marco: MARCO, nx: w === 2 ? 3 : 2, ny: 1, grosor: 0.06});
    }
    for (const a of aletas[f]) {
      caja(X0 + a * U - 0.13, X0 + a * U + 0.13, y + 0.1, y + PISO - 0.1, 2.07, P + 0.05, 'liso', BLANCO);
    }
    pano('frente', X0, X0 + 10 * U, y + 1.65, y + 1.68, P - 0.025, 'liso', 0x77767a);
  }
  // Stone joints on the end piers
  for (let y = H0 + 1; y < HS; y += 1.03) {
    pano('frente', 0.2, X0, y, y + 0.03, 2.09, 'liso', JUNTA);
    pano('frente', X0 + 10 * U, 26.5, y, y + 0.03, 2.09, 'liso', JUNTA);
  }

  // Left side: blank stone near the street, then the long room wing
  for (let y = H0 + 1.03; y < 36; y += 1.03) pano('izq', 2.4, 16, y, y + 0.03, 0.18, 'liso', JUNTA);
  for (let z = 4.6; z < 16; z += 2.3) pano('izq', z, z + 0.03, H0, 36, 0.18, 'liso', JUNTA);
  for (let f = 0; f < NP; f++) {
    const y = H0 + f * PISO;
    pano('izq', 16.5, 54, y + 0.3, y + PISO - 0.15, 0.17, 'liso', 0xa3a2a3);
    pano('der', 19, 54, y + 0.3, y + PISO - 0.15, 15.03, 'liso', 0xa3a2a3);
    for (let i = 0; i < 12; i++) {
      const a = 16.7 + i * 3.1 + ((f + i) % 2 ? 1.45 : 0.15);
      ventana('izq', a, a + 1.3, y + 0.4, y + PISO - 0.25, 0.15, {vidrio: VID, marco: MARCO, saliente: 0.05});
    }
    for (let i = 0; i < 9; i++) {
      const a = 19.4 + i * 3.8 + ((f + i) % 2 ? 1.6 : 0.2);
      ventana('der', a, a + 1.5, y + 0.4, y + PISO - 0.25, 15.05, {vidrio: VID, marco: MARCO});
    }
    for (let i = 0; i < 3; i++) {
      const a = 16.4 + i * 3.3;
      ventana('fondo', a, a + 1.7, y + 0.4, y + PISO - 0.25, 18.02, {vidrio: VID, marco: MARCO});
    }
    ventana('fondo', 6.7, 8.5, y + 0.4, y + PISO - 0.25, 55.02, {vidrio: VID, marco: MARCO, nx: 2});
  }
  aviso('izq', 42, 53, 34.3, 36.1, 0.16, 'Hilton Garden Inn', {fondo: BLANCO, tinta: ROJO});
  for (let i = 0; i < 9; i++) {
    ventana('izq', 19 + i * 3.9, 21.4 + i * 3.9, 5.2, 7.9, 0.15, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05});
  }
  for (let i = 0; i < 6; i++) {
    ventana('der', 32 + i * 2.2, 33.6 + i * 2.2, 3.6, 5.8, 25.42, {vidrio: VID, marco: MARCO});
  }

  // Recessed hotel ground floor and mezzanine
  caja(0.8, 26.5, 4.3, 5, 3.4, 4.05, 'liso', BLANCO);
  for (let i = 0; i < 4; i++) {
    ventana('frente', 1.2 + i * 3.3, 4.2 + i * 3.3, 5.1, 8.4, 3.98, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  }
  for (let i = 0; i < 3; i++) {
    ventana('frente', 1.2 + i * 2.9, 3.9 + i * 2.9, 0.3, 4.2, 3.98, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  }
  caja(14.8, 21.8, 0, 8.5, 3.3, 4.05, 'ladrillo', LAD);
  ventana('frente', 22.2, 26.2, 5.1, 8.4, 3.98, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 22.2, 26.2, 0.2, 4.2, 3.98, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  // Entrance with red canopy
  caja(10, 14.6, 3.3, 4.5, 2.5, 4.05, 'liso', ROJO);
  aviso('frente', 10.5, 14.1, 3.5, 4.3, 2.47, 'Garden Inn', {fondo: ROJO, tinta: 0xffffff});
  ventana('frente', 10.2, 14.4, 0.05, 3.25, 3.98, {vidrio: 0x55524a, marco: 0x8b8f92, nx: 4});
  for (const x of [0.9, 9.5, 22]) caja(x, x + 0.5, 0, 8.6, 2.6, 3.1, 'concreto', BLANCO2);

  // ---------- GLASS SLOT between hotel and brick tower ----------
  caja(26.4, 29.1, 0, 36.2, 3.6, 20, 'liso', 0x565b60);
  pano('frente', 26.5, 29, 0.1, 36.1, 3.56, 'vidrio', 0x3a4752);
  for (let y = 1.55; y < 36; y += 1.55) caja(26.5, 29, y, y + 0.12, 3.44, 3.62, 'metal', 0x7d8488);
  caja(27.7, 27.78, 0, 36.1, 3.46, 3.62, 'metal', 0x7d8488);

  // ---------- BRICK TOWER ----------
  bloque(29, 0, 1.3, 5, 0, HL, 'ladrillo', LAD);
  bloque(29, 0, 18.6, 20, 27.4, HL, 'ladrillo', LAD);
  bloque(29, 0, 5, 18.6, 35.2, HL, 'ladrillo', LAD);
  bloque(29, -2.6, 5, 18.6, 27.4, 35.2, 'liso', 0x6a6d70);
  caja(28.98, 29.3, 27, HL, 1.35, 20, 'ladrillo', LAD2);
  bloque(29.4, -0.4, 1.7, 19.6, HL, HL + 0.04, 'concreto', TECHO);
  // Recessed upper windows inside the brick portal
  banda(-2.6, -2.5, 5, 18.6, 27.6, 35.1, 'vidrio', 0x71828f);
  for (let i = 0; i <= 6; i++) {
    const z = 5 + i * 2.24;
    banda(-2.52, -2.36, z, z + 0.14, 27.5, 35.2, 'metal', 0xb5b8b8);
  }
  for (const y of [27.5, 31.1, 34.95]) banda(-2.52, -2.34, 5, 18.6, y, y + 0.22, 'metal', 0xb5b8b8);
  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 3; j++) {
      ventana('fondo', 30.5 + j * 3.6, 33 + j * 3.6, 28.5 + i * 3.7, 30.8 + i * 3.7, 20.02,
        {vidrio: VID, marco: MARCO, nx: 2});
    }
  }

  // ---------- OFFICE GLASS VOLUME ----------
  bloque(26.5, 0.2, 4.9, 30.5, 7.5, 27.4, 'vidrio', CLARO);
  bloque(26.5, 0.6, 4.9, 30.7, 27.35, 27.6, 'concreto', 0x8e8f8d);
  caja(26.42, 26.6, 0, 27.4, 18, 30.5, 'concreto', BLANCO2);
  for (let i = 0; i <= 13; i++) {
    const z = 5 + i * 1.95;
    banda(0.18, 0.27, z, z + 0.07, 7.5, 27.4, 'metal', 0x687680);
  }
  for (let f = 0; f < 5; f++) {
    const yt = 27.4 - f * 4;
    banda(0.18, 0.32, 4.95, 30.55, yt - 1.6, yt, 'liso', OSC);
    pano('fondo', 26.6, X(30.5) + 0.2, yt - 1.6, yt, 30.55, 'liso', OSC);
    for (let k = 0; k < 5; k++) {
      const y = yt - 0.16 - k * 0.33;
      banda(0.25, 0.85, 4.8, 30.8, y, y + 0.11, 'metal', 0x43474b);
    }
    for (let i = 0; i < 6; i++) {
      const z = 5.2 + i * 5;
      banda(0.25, 0.78, z, z + 0.08, yt - 1.5, yt, 'metal', OSC);
    }
    for (let i = 0; i < 6; i++) {
      ventana('fondo', 27 + i * 2.9, 29.7 + i * 2.9, yt - 3.9, yt - 1.7, 30.53,
        {vidrio: CLARO, marco: METAL, nx: 2});
    }
  }
  for (let k = 0; k < 4; k++) {
    const y = 7.5 + k * 0.4;
    banda(0.15, 0.8, 4.9, 30.6, y, y + 0.1, 'metal', 0x565b5f);
  }
  // Terrace railing
  banda(0.45, 0.5, 5, 30.5, 27.6, 28.65, 'vidrio', 0x9fb0ba);
  banda(0.42, 0.54, 5, 30.5, 28.65, 28.73, 'metal', 0x8d9498);
  for (let i = 0; i < 14; i++) {
    const z = 5 + i * 1.95;
    banda(0.42, 0.54, z, z + 0.06, 27.55, 28.7, 'metal', 0x8d9498);
  }
  baranda('fondo', 26.7, 44, 27.6, 30.45, {alto: 1.1, color: 0x8d9498, vidrio: 0x9fb0ba});

  // Office ground floor: recessed glazing, columns, white box, brick end
  bloque(29, -1.2, 5, 21, 0, 7.6, 'vidrio', 0x47545e);
  bloque(26.5, -1.2, 19.9, 30.3, 0, 7.6, 'concreto', BLANCO2);
  for (let i = 0; i <= 8; i++) {
    const z = 5 + i * 1.95;
    banda(-1.22, -1.08, z, z + 0.1, 0, 7.6, 'metal', METAL);
  }
  banda(-1.25, -1.02, 5, 21, 3.7, 4.1, 'metal', METAL);
  for (const z of [9, 14.5, 20]) banda(-0.5, 0.05, z, z + 0.55, 0, 7.55, 'concreto', BLANCO2);
  banda(-1.3, 0.1, 21.5, 27.3, 3, 7.55, 'liso', 0xd2cec3);
  banda(-1.3, -0.3, 21.5, 27.3, 0, 3, 'vidrio', 0x3c464e);
  banda(-1.3, 0.05, 27.3, 30.4, 0, 7.55, 'ladrillo', LAD);
  for (let i = 0; i < 4; i++) {
    ventana('fondo', 28 + i * 3.6, 30.6 + i * 3.6, 1, 3.6, 30.33, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- ROOF EQUIPMENT ----------
  caja(8, 13, 35.8, 38.3, 24, 31, 'concreto', BLANCO2);
  caja(18, 23, 35.8, 37.6, 10, 15, 'concreto', BLANCO2);
  for (let i = 0; i < 3; i++) caja(4, 6, 35.8, 37, 36 + i * 4, 38.5 + i * 4, 'metal', 0x9a9d9d);
  caja(29.6, 31.4, HL, 38.2, 3, 5, 'concreto', 0x8d8b84);
  function antena(x, z, y0, y1) {
    caja(x - 0.06, x + 0.06, y0, y1, z - 0.06, z + 0.06, 'metal', 0x777b7d);
    caja(x - 0.95, x + 0.95, y1 - 1.7, y1 - 1.6, z - 0.05, z + 0.05, 'metal', 0x777b7d);
    caja(x - 0.05, x + 0.05, y1 - 1.2, y1 - 1.1, z - 0.8, z + 0.8, 'metal', 0x777b7d);
    for (const s of [-0.9, 0.9]) {
      caja(x + s - 0.13, x + s + 0.13, y1 - 2.1, y1 - 0.4, z - 0.1, z + 0.1, 'liso', 0xb9bcbc);
      caja(x - 0.1, x + 0.1, y1 - 1.9, y1 - 0.3, z + s * 0.85 - 0.12, z + s * 0.85 + 0.12, 'liso', 0xb9bcbc);
    }
  }
  antena(33, 4, HL, 40.6);
  antena(34.3, 4.6, HL, 40.2);
  antena(5, 12, 35.8, 39.6);
}
