export const medidas = { ancho: 14.2, fondo: 43.6, alto: 11.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0714f, LAD2 = 0x9c6043, CON = 0xb5aa98, TEJA = 0xa9623f;
  const AMA = 0xd9a93c, BLA = 0xe6e6e1, VID = 0x5d6b74, OSC = 0x34383a;
  const X0 = 0.15, X1 = 14.05;

  // Brick block with parapets and a tiled gable roof (ridge parallel to the street)
  function bloque(z0, z1, h, sube){
    caja(X0, X1, 0, h, z0, z1, 'ladrillo', LAD);
    const zm = (z0 + z1) / 2, yr = h + sube;
    // front and back parapets with coping
    caja(X0, X1, h, h + 0.35, z0, z0 + 0.22, 'ladrillo', LAD);
    caja(X0, X1, h, h + 0.35, z1 - 0.22, z1, 'ladrillo', LAD);
    caja(X0, X1, h + 0.35, h + 0.43, z0, z0 + 0.26, 'concreto', CON);
    caja(X0, X1, h + 0.35, h + 0.43, z1 - 0.26, z1, 'concreto', CON);
    // roof slopes
    const a = z0 + 0.22, b = z1 - 0.22, ye = h + 0.05;
    cuad([X0, ye, a], [X1, ye, a], [X1, yr, zm], [X0, yr, zm], 'ladrillo', TEJA);
    cuad([X0, yr, zm], [X1, yr, zm], [X1, ye, b], [X0, ye, b], 'ladrillo', TEJA);
    // gable ends
    for (const x of [X0, X1]) {
      cuad([x, h, a], [x, h, zm], [x, yr, zm], [x, ye, a], 'ladrillo', LAD);
      cuad([x, h, zm], [x, h, b], [x, ye, b], [x, yr, zm], 'ladrillo', LAD);
    }
    // ridge tiles
    caja(X0, X1, yr - 0.1, yr + 0.08, zm - 0.14, zm + 0.14, 'ladrillo', 0x8f4f33);
  }

  // Main volumes: front block, yellow link, taller rear block
  bloque(0, 17, 7.8, 1.5);
  bloque(25, 43.4, 9.4, 1.6);
  caja(1.6, 12.6, 0, 7.0, 17, 25, 'liso', AMA);
  caja(1.5, 12.7, 7.0, 7.2, 17, 25, 'concreto', CON);
  // glazed lean-to over the link
  cuad([3, 7.2, 17.4], [11, 7.2, 17.4], [11, 8.5, 25], [3, 8.5, 25], 'vidrio', 0x9fb0b5);
  cuad([3, 7.2, 17.4], [3, 7.2, 25], [3, 8.5, 25], [3, 7.21, 17.4], 'vidrio', 0x9fb0b5);
  cuad([11, 7.2, 17.4], [11, 7.2, 25], [11, 8.5, 25], [11, 7.21, 17.4], 'vidrio', 0x9fb0b5);

  const w = (cara, a, b, y0, y1, p, nx, ny) =>
    ventana(cara, a, b, y0, y1, p, {vidrio: VID, marco: BLA, grosor: 0.07, saliente: 0.05, nx: nx || 2, ny: ny || 1});
  const alfeizar = (a, b, y) => caja(a - 0.08, b + 0.08, y - 0.1, y, -0.08, 0.02, 'concreto', CON);

  // MAIN FACADE: largely blank brick, a few white-framed openings
  caja(X0, X1, 0, 0.35, -0.04, 0.02, 'concreto', 0x9a9184);
  // tall white window strips
  w('frente', 1.0, 1.9, 2.9, 5.0, 0, 1, 3);
  w('frente', 4.4, 5.3, 2.9, 5.0, 0, 1, 3);
  alfeizar(1.0, 1.9, 2.9);
  alfeizar(4.4, 5.3, 2.9);
  // upper windows
  for (const c of [[1.0, 1.9], [4.4, 5.3], [6.9, 7.9], [11.9, 13.1]]) {
    w('frente', c[0], c[1], 5.85, 7.1, 0, 2, 2);
    alfeizar(c[0], c[1], 5.85);
  }
  w('frente', 11.9, 13.1, 3.3, 4.6, 0, 2, 2);
  alfeizar(11.9, 13.1, 3.3);
  // barred ground-floor windows and door
  for (const c of [[1.0, 2.2], [4.1, 5.3], [11.9, 13.1]]) {
    w('frente', c[0], c[1], 0.95, 2.15, 0, 2, 1);
    alfeizar(c[0], c[1], 0.95);
    baranda('frente', c[0], c[1], 0.95, -0.07, {alto: 1.2, color: OSC, cada: 0.17});
  }
  caja(6.9, 7.9, 0, 2.2, -0.05, 0.02, 'metal', 0x55504a);
  caja(6.7, 8.1, 2.3, 2.42, -0.5, 0.02, 'concreto', CON);
  // weathered patch on the blank wall
  pano('frente', 8.5, 11.3, 2.7, 5.4, -0.012, 'ladrillo', 0xa88672);
  // shallow brick pier at the right end and slab lines
  caja(13.55, X1, 0, 7.8, -0.1, 0.02, 'ladrillo', LAD2);
  for (const y of [2.6, 5.45]) {
    caja(X0, 13.55, y, y + 0.09, -0.03, 0.02, 'ladrillo', LAD2);
  }

  // LEFT SIDE: blank brick over a painted, graffitied base
  caja(0.1, 0.2, 0, 2.1, 0, 17, 'liso', 0xd2d0c8);
  const rosa = [0xd98fa6, 0xc9718f, 0xe0a7b6];
  for (let i = 0; i < 5; i++) {
    const z = 2 + i * 2.5;
    pano('izq', z, z + 2.1, 0.3, 1.65 + (i % 2) * 0.2, 0.085, 'liso', rosa[i % 3]);
    pano('izq', z + 0.4, z + 0.6, 0.45, 1.5, 0.07, 'liso', 0x3a3038);
    pano('izq', z + 0.6, z + 1.5, 1.3, 1.5, 0.07, 'liso', 0x3a3038);
    pano('izq', z + 1.3, z + 1.5, 0.6, 1.3, 0.07, 'liso', 0x3a3038);
  }
  w('izq', 13.4, 14.6, 5.8, 7.0, X0, 2, 1);
  // rear block, left side windows
  for (const y of [0.95, 3.7, 6.7])
    for (const z of [27, 31.4, 35.8, 40.2]) w('izq', z, z + 1.5, y, y + 1.35, X0, 2, 1);

  // RIGHT SIDE: regular square windows with white frames
  for (const y of [0.95, 3.4, 5.9])
    for (const z of [2.2, 6.2, 10.2, 14.2]) w('der', z, z + 1.2, y, y + 1.25, X1, 2, 2);
  for (const y of [0.95, 3.7, 6.7])
    for (const z of [27, 31.4, 35.8, 40.2]) w('der', z, z + 1.5, y, y + 1.35, X1, 2, 2);

  // Side slab lines
  for (const y of [2.6, 5.45]) {
    caja(0.11, 0.2, y, y + 0.09, 0, 17, 'ladrillo', LAD2);
    caja(14.0, 14.09, y, y + 0.09, 0, 17, 'ladrillo', LAD2);
  }
  for (const y of [3.0, 6.0]) {
    caja(0.11, 0.2, y, y + 0.09, 25, 43.4, 'ladrillo', LAD2);
    caja(14.0, 14.09, y, y + 0.09, 25, 43.4, 'ladrillo', LAD2);
  }

  // Yellow link: windows to both side patios
  for (const y of [0.9, 3.0, 5.1]) {
    for (const z of [18.2, 21.8]) {
      w('izq', z, z + 1.8, y, y + 1.3, 1.6, 3, 1);
      w('der', z, z + 1.8, y, y + 1.3, 12.6, 3, 1);
    }
  }

  // BACK
  rejilla(1.0, 13.2, 3.4, 9.0, 4, 2, (a0, a1, y0, y1) => {
    w('fondo', a0, a1, y0, y1, 43.4, 2, 1);
  }, {margenX: 0.7, margenY: 0.7});
  w('fondo', 1.7, 3.3, 0.95, 2.3, 43.4, 2, 1);
  w('fondo', 10.8, 12.4, 0.95, 2.3, 43.4, 2, 1);
  caja(6.5, 7.6, 0, 2.2, 43.38, 43.46, 'metal', 0x55504a);
  for (const y of [3.0, 6.0]) caja(X0, X1, y, y + 0.09, 43.38, 43.44, 'ladrillo', LAD2);

  // Chimney and roof vents
  caja(10.6, 11.4, 7.8, 9.7, 11.5, 12.3, 'ladrillo', LAD);
  caja(10.5, 11.5, 9.7, 9.82, 11.4, 12.4, 'concreto', CON);
  caja(3.0, 3.7, 9.4, 11.0, 37.5, 38.2, 'ladrillo', LAD);
  caja(2.9, 3.8, 11.0, 11.12, 37.4, 38.3, 'concreto', CON);
}
