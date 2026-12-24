export const medidas = { ancho: 28.3, fondo: 31.2, alto: 53.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const G = 6.4, F = 3.7, N = 12, TOP = G + F * N, LOW = TOP - F;
  const ZS = 18.5;
  const DARK = 0x25282d, DARK2 = 0x32363c, SPAN = 0x736e72, ALU = 0xb4b8bc, MARCO = 0x4a4e54;
  const GL = [0x5d6b78, 0x586673, 0x64727e];
  const glass = i => GL[i % 3];

  // ---------- Main volumes ----------
  caja(1.7, 28.1, G, TOP, 1.7, ZS, 'liso', DARK2);            // dark stone body
  caja(3.0, 27.2, G, TOP, 0, 1.8, 'liso', SPAN);              // front glazed box
  caja(0.3, 1.8, G, TOP, 3.0, ZS, 'liso', SPAN);              // left glazed box
  caja(0.3, 10.0, G, LOW, ZS - 0.1, 25.3, 'liso', SPAN);      // lower rear, left
  caja(20.1, 28.1, G, LOW, ZS - 0.1, 26.7, 'liso', DARK2);    // lower rear, right
  caja(9.9, 20.2, 0, 53.6, 17, 31.2, 'concreto', 0x6d6f72);   // stair and lift core
  caja(9.8, 20.3, 53.6, 53.8, 16.9, 31.2, 'liso', DARK2);

  // Corner pier, full height, standing in the notch
  caja(1.5, 3.05, 0, TOP + 1.7, 1.5, 3.05, 'liso', DARK);
  // Right end pier
  caja(27.1, 28.15, 0, TOP + 0.9, 1.5, 3.4, 'liso', DARK);
  // Stone joints on the corner pier
  for (let i = 0; i < N * 2; i++) {
    const y = G + i * F / 2;
    pano('frente', 1.5, 3.0, y, y + 0.04, 1.485, 'liso', 0x454a51);
    pano('izq', 1.5, 3.0, y, y + 0.04, 1.485, 'liso', 0x454a51);
  }

  // ---------- Ground floor, recessed ----------
  caja(2.6, 28.1, 0, G, 2.8, 25.3, 'liso', DARK2);
  caja(20.1, 28.1, 0, G, 25.2, 26.7, 'liso', DARK2);
  // Front piers
  caja(13.2, 15.2, 0, G, 1.0, 3.0, 'liso', DARK);
  caja(25.6, 27.6, 0, G, 1.0, 3.0, 'liso', DARK);
  // Left side piers
  caja(0.7, 2.7, 0, G, 11.6, 13.2, 'liso', DARK);
  caja(0.7, 2.7, 0, G, 23.6, 25.3, 'liso', DARK);
  // Double height glazing with a transom
  ventana('frente', 3.1, 13.2, 0.15, 3.3, 2.8, {vidrio: 0x3c474d, marco: 0x2b2f33, nx: 7});
  ventana('frente', 3.1, 13.2, 3.4, 6.2, 2.8, {vidrio: 0x333d44, marco: 0x2b2f33, nx: 7});
  ventana('frente', 15.2, 18.2, 0.15, 3.3, 2.8, {vidrio: 0x3c474d, marco: 0x2b2f33, nx: 2});
  ventana('frente', 18.3, 21.3, 0.05, 3.3, 2.8, {vidrio: 0x4c5a61, marco: 0x9a9ea2, nx: 2, saliente: 0.12});
  ventana('frente', 21.4, 25.6, 0.15, 3.3, 2.8, {vidrio: 0x3c474d, marco: 0x2b2f33, nx: 3});
  ventana('frente', 15.2, 25.6, 3.4, 6.2, 2.8, {vidrio: 0x333d44, marco: 0x2b2f33, nx: 7});
  // Entrance canopy and door handles
  caja(18.0, 21.6, 3.28, 3.45, 1.7, 2.85, 'metal', 0x8b9095);
  caja(19.6, 19.65, 0.9, 2.0, 2.6, 2.75, 'metal', ALU);
  caja(19.95, 20.0, 0.9, 2.0, 2.6, 2.75, 'metal', ALU);
  // Frosted strips on the shopfront
  pano('frente', 3.3, 13.0, 1.15, 1.25, 2.72, 'liso', 0xa8b0b3);
  pano('frente', 21.6, 25.4, 1.15, 1.25, 2.72, 'liso', 0xa8b0b3);
  ventana('izq', 3.1, 11.6, 0.6, 3.3, 2.6, {vidrio: 0x3c474d, marco: 0x2b2f33, nx: 6});
  ventana('izq', 3.1, 11.6, 3.4, 6.2, 2.6, {vidrio: 0x333d44, marco: 0x2b2f33, nx: 6});
  ventana('izq', 13.2, 23.6, 0.6, 3.3, 2.6, {vidrio: 0x3c474d, marco: 0x2b2f33, nx: 6});
  ventana('izq', 13.2, 23.6, 3.4, 6.2, 2.6, {vidrio: 0x333d44, marco: 0x2b2f33, nx: 6});
  // Signs
  aviso('frente', 13.4, 15.0, 3.9, 4.6, 0.98, '77-07', {fondo: DARK, tinta: 0xd5d8da});
  pano('izq', 11.8, 13.0, 3.0, 4.1, 0.68, 'liso', 0x5f9a94);
  // Back doors
  ventana('fondo', 22, 26, 0.1, 2.8, 26.7, {vidrio: 0x3a4248, marco: 0x55595e, nx: 2});
  pano('fondo', 13.5, 16.5, 0, 2.6, 31.215, 'metal', 0x565b60);

  // Pale metal fascia and soffit under the projecting office floors
  caja(2.95, 27.25, G - 0.3, G + 0.5, -0.12, 1.6, 'metal', ALU);
  caja(0.18, 1.6, G - 0.3, G + 0.5, 2.95, 25.35, 'metal', ALU);
  caja(1.5, 2.7, G - 0.25, G + 0.02, 3.0, 25.3, 'liso', 0x85898d);
  caja(3.0, 28.1, G - 0.25, G + 0.02, 1.5, 2.9, 'liso', 0x85898d);

  // ---------- Twelve office floors ----------
  const nf = 16, wf = 24.2 / nf;
  for (let i = 0; i < N; i++) {
    const b = G + i * F, y0 = b + 0.95, y1 = b + 3.05, g = glass(i);
    const rear = i < N - 1;

    // Main facade
    ventana('frente', 3.0, 27.2, y0, y1, 0, {vidrio: g, marco: MARCO, nx: nf, grosor: 0.05});
    // Left facade
    ventana('izq', 3.0, ZS, y0, y1, 0.3, {vidrio: g, marco: MARCO, nx: 10, grosor: 0.05});
    if (rear) ventana('izq', ZS, 25.3, y0, y1, 0.3, {vidrio: g, marco: MARCO, nx: 4, grosor: 0.05});

    // Glazed returns into the corner notches
    pano('izq', 0.05, 1.5, y0, y1, 2.98, 'vidrio', 0x36414b);
    pano('frente', 0.35, 1.5, y0, y1, 2.98, 'vidrio', 0x36414b);
    pano('der', 0.05, 1.5, y0, y1, 27.22, 'vidrio', 0x36414b);

    // Projecting aluminium lines between storeys
    const zEnd = rear ? 25.3 : ZS;
    if (i > 0) {
      caja(2.93, 27.27, b + 0.1, b + 0.26, -0.15, 0.05, 'metal', ALU);
      caja(0.15, 0.35, b + 0.1, b + 0.26, 2.93, zEnd, 'metal', ALU);
      pano('izq', 0, 1.5, b + 0.1, b + 0.26, 2.97, 'metal', ALU);
      pano('frente', 0.3, 1.5, b + 0.1, b + 0.26, 2.97, 'metal', ALU);
    }
    // Slim sill line
    pano('frente', 3.0, 27.2, y0 - 0.14, y0 - 0.05, -0.02, 'metal', 0x9a9da1);
    pano('izq', 3.0, zEnd, y0 - 0.14, y0 - 0.05, 0.28, 'metal', 0x9a9da1);

    // Spandrel joints aligned with the mullions
    const j0 = i > 0 ? b - 0.6 : b + 0.5;
    for (let k = 1; k < nf; k++) {
      const x = 3.0 + k * wf;
      pano('frente', x - 0.02, x + 0.02, j0, y0, -0.012, 'liso', 0x4c494d);
    }
    for (let k = 1; k < 10; k++) {
      const z = 3.0 + k * 1.55;
      pano('izq', z - 0.02, z + 0.02, j0, y0, 0.288, 'liso', 0x4c494d);
    }

    // Right side: dark cladding with a set-back run of windows
    ventana('der', 8, ZS - 0.5, y0, y1, 28.1, {vidrio: g, marco: MARCO, nx: 5, grosor: 0.05});
    pano('der', 3.4, ZS, b + 0.1, b + 0.18, 28.115, 'liso', 0x50555c);

    // Back
    if (rear) {
      ventana('fondo', 0.8, 9.6, y0, y1, 25.3, {vidrio: g, marco: MARCO, nx: 4, grosor: 0.05});
      ventana('fondo', 20.7, 27.6, y0, y1, 26.7, {vidrio: g, marco: MARCO, nx: 3, grosor: 0.05});
    }
    ventana('fondo', 14, 16, y0 + 0.4, y1 - 0.2, 31.1, {vidrio: 0x3b454e, marco: MARCO, saliente: 0.09});
  }

  // ---------- Parapets and roofs ----------
  const P = TOP + 0.75;
  caja(2.95, 27.25, TOP - 0.1, P, -0.1, 0.25, 'metal', 0x92969b);
  caja(0.2, 0.5, TOP - 0.1, P, 2.95, ZS, 'metal', 0x92969b);
  caja(0.3, 1.6, TOP - 0.05, P, 2.96, 3.2, 'liso', DARK2);
  caja(27.85, 28.12, TOP - 0.1, P, 1.6, ZS, 'liso', DARK2);
  caja(0.3, 28.1, TOP - 0.1, P, ZS - 0.25, ZS + 0.02, 'liso', DARK2);
  techo(3.0, 27.2, 0.2, 1.75, TOP + 0.03, 'concreto', 0x85868a);
  techo(1.7, 27.9, 1.7, ZS - 0.2, TOP + 0.04, 'concreto', 0x85868a);
  techo(0.4, 1.75, 3.1, ZS - 0.2, TOP + 0.03, 'concreto', 0x85868a);

  // Lower rear terrace, one storey below the top
  const Q = LOW + 0.7;
  caja(0.2, 0.5, LOW - 0.1, Q, ZS, 25.35, 'metal', 0x92969b);
  caja(0.3, 9.95, LOW - 0.1, Q, 25.1, 25.36, 'liso', SPAN);
  caja(20.15, 28.1, LOW - 0.1, Q, 26.45, 26.75, 'liso', DARK2);
  caja(27.85, 28.12, LOW - 0.1, Q, ZS, 26.7, 'liso', DARK2);
  techo(0.5, 9.9, ZS, 25.1, LOW + 0.03, 'concreto', 0x85868a);
  techo(20.2, 27.85, ZS, 26.45, LOW + 0.03, 'concreto', 0x85868a);
  ventana('fondo', 1.2, 9.4, LOW + 0.3, TOP - 0.6, ZS, {vidrio: 0x55636f, marco: MARCO, nx: 4});

  // Glass balustrades above the left parapets
  baranda('izq', 3.1, ZS - 0.1, P, 0.35, {alto: 0.9, vidrio: 0x9fb4bf, color: ALU});
  baranda('izq', ZS + 0.1, 25.2, Q, 0.35, {alto: 0.7, vidrio: 0x9fb4bf, color: ALU});

  // Row of metal outriggers along the top of the main facade
  for (let k = 0; k <= 16; k++) {
    const x = 3.1 + k * 1.49;
    caja(x, x + 0.1, P - 0.02, P + 0.12, -0.95, 1.3, 'metal', ALU);
  }
  caja(3.1, 27.04, P + 0.08, P + 0.16, 1.15, 1.27, 'metal', ALU);

  // Rooftop equipment
  caja(20.8, 25.5, TOP, TOP + 1.7, 9, 14, 'metal', 0x8d9195);
  caja(5, 8.5, TOP, TOP + 1.4, 10, 14, 'metal', 0x8d9195);
}
