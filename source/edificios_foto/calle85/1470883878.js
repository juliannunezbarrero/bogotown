export const medidas = { ancho: 11.3, fondo: 29, alto: 13.8 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1e21, OSCURO = 0x34373c, GRIS = 0x43474d, BLANCO = 0xdedfdd;
  const CREMA = 0xc3c5bb, MADERA = 0x4a2f25, MADERA2 = 0x65432f, VID = 0x56646a, VIDN = 0x2b3338;
  const CONC = 0x9b9a92, ROJO = 0xb3202a, XB = 11.0, XW = 11.15;

  // ---------- Main volumes ----------
  caja(0.1, XB, 0, 8.3, 0, 4.4, 'liso', OSCURO);            // front block, floors 1-3
  caja(0.1, XB, 8.3, 11.7, -0.3, 4.4, 'liso', OSCURO);      // top floor, slightly projecting
  caja(0.1, XB, 0, 10.7, 4.4, 12.85, 'liso', GRIS);         // dark rear hall
  caja(2.7, XB, 0, 10.7, 12.85, 17, 'liso', GRIS);
  // White lower body along the right side and the back
  caja(8, XW, 0, 6.7, 0.35, 12.85, 'liso', BLANCO);
  caja(2.7, XW, 0, 6.7, 12.85, 16.1, 'liso', BLANCO);
  caja(0.1, XW, 0, 6.7, 16.1, 21.1, 'liso', BLANCO);
  caja(0.1, 3.3, 0, 6.2, 21.1, 25.9, 'liso', BLANCO);
  caja(0.1, XW, 0, 6.7, 25.9, 28.85, 'liso', BLANCO);
  techo(0.15, XW - 0.05, 17.02, 21.05, 6.72, 'concreto', 0x85868a);
  techo(0.15, 3.25, 21.15, 25.85, 6.22, 'concreto', 0x85868a);
  techo(0.15, XW - 0.05, 25.95, 28.8, 6.72, 'concreto', 0x85868a);

  // Gently curved roof of the dark hall
  const perfil = [[4.4, 11.4], [7, 11.65], [10, 11.75], [12.85, 11.6], [15, 11.25], [17, 10.8]];
  for (let i = 0; i < perfil.length - 1; i++) {
    const [z0, h0] = perfil[i], [z1, h1] = perfil[i + 1];
    const xi = z0 >= 12.85 ? 2.7 : 0.1;
    cuad([XB, 10.7, z0], [XB, 10.7, z1], [XB, h1, z1], [XB, h0, z0], 'liso', GRIS);
    cuad([xi, 10.7, z0], [xi, 10.7, z1], [xi, h1, z1], [xi, h0, z0], 'liso', GRIS);
    inclinado(xi, XB, h0, z0, h1, z1, 'metal', 0x4b4e53);
    // dark edge flashing
    cuad([XB + 0.03, h0 - 0.16, z0], [XB + 0.03, h1 - 0.16, z1], [XB + 0.03, h1, z1], [XB + 0.03, h0, z0], 'metal', NEGRO);
  }
  pano('fondo', 0.1, 2.7, 10.7, 11.6, 12.85, 'liso', GRIS);
  pano('fondo', 2.7, XB, 10.7, 10.8, 17, 'liso', GRIS);

  // Irregular top of the white side wall
  const muro = [[0.35, 7.3], [3, 7.25], [8, 6.95], [10.8, 6.75], [12.4, 7.3], [17, 7.15], [21.1, 6.95]];
  for (let i = 0; i < muro.length - 1; i++) {
    const [z0, h0] = muro[i], [z1, h1] = muro[i + 1];
    cuad([XW, 6.7, z0], [XW, 6.7, z1], [XW, h1, z1], [XW, h0, z0], 'liso', BLANCO);
    cuad([XB, h0, z0], [XW + 0.03, h0, z0], [XW + 0.03, h1, z1], [XB, h1, z1], 'liso', NEGRO);
    cuad([XW + 0.03, h0 - 0.1, z0], [XW + 0.03, h1 - 0.1, z1], [XW + 0.03, h1, z1], [XW + 0.03, h0, z0], 'liso', NEGRO);
  }
  pano('frente', XB, XW, 6.7, 7.3, 0.35, 'liso', BLANCO);

  // ---------- Roof ----------
  caja(0, 11.3, 11.75, 12.4, -1.0, 2.2, 'metal', 0x292a2e);
  caja(0, 11.3, 11.68, 11.78, -1.03, 2.2, 'metal', NEGRO);
  techo(0.15, XB - 0.05, 2.2, 4.4, 11.72, 'concreto', 0x55575a);
  // Open metal frame behind the slab, on the right side
  caja(10.9, 11.0, 12.1, 12.2, 2.2, 4.4, 'metal', NEGRO);
  for (const z of [3.2, 4.3]) caja(10.9, 11.0, 11.65, 12.15, z, z + 0.1, 'metal', NEGRO);
  caja(0.1, 11.0, 12.1, 12.2, 4.3, 4.4, 'metal', NEGRO);
  caja(0.1, 0.2, 11.65, 12.15, 4.3, 4.4, 'metal', NEGRO);
  caja(5.5, 5.6, 11.65, 12.15, 4.3, 4.4, 'metal', NEGRO);
  // Concrete tank room
  caja(5.6, 9.3, 11.3, 12.8, 7.6, 10.6, 'concreto', 0xaaa89f);
  caja(5.45, 9.45, 12.8, 13.0, 7.45, 10.75, 'concreto', 0xb8b6ac);
  // Antenna
  caja(10.2, 10.26, 11.6, 13.8, 3.9, 3.96, 'metal', 0x55585c);

  // ---------- Top floor, front ----------
  for (let i = 0; i < 5; i++)
    caja(0.15, XB, 11.16 + i * 0.11, 11.21 + i * 0.11, -0.37, -0.3, 'metal', 0x111214);
  const p4 = [[0.2, 3.65], [3.72, 7.2], [7.27, 10.95]];
  for (const [a, b] of p4)
    ventana('frente', a, b, 9.4, 11.12, -0.3, {vidrio: 0x5d6f69, marco: NEGRO, grosor: 0.07});

  // Projecting wood-slat fascia
  caja(0.1, 11.25, 8.3, 9.38, -0.65, 0, 'liso', MADERA);
  for (let i = 0; i < 74; i++) {
    const x = 0.14 + i * 0.15;
    if (x > 3.8 && x < 7.25) continue;
    caja(x, x + 0.07, 8.34, 9.34, -0.7, -0.65, 'liso', MADERA2);
  }
  caja(0.1, 11.25, 9.34, 9.4, -0.72, -0.3, 'metal', NEGRO);
  caja(0.1, 11.25, 8.26, 8.33, -0.72, 0, 'metal', NEGRO);
  aviso('frente', 3.9, 7.2, 8.72, 9.3, -0.7, 'MARÍA DOLORES', {fondo: MADERA, tinta: 0xf4f4f4});
  aviso('frente', 3.9, 7.2, 8.38, 8.7, -0.7, 'TERAPIA DE DESPECHO', {fondo: MADERA, tinta: 0xe8e8e8});

  // ---------- Floors 2 and 3, front ----------
  caja(0.1, XB, 7.85, 8.3, -0.12, 0, 'liso', NEGRO);
  const pisos = [[6.0, 7.85, VID], [3.35, 5.1, VIDN]];
  for (const [y0, y1, v] of pisos) {
    caja(0.1, 1.6, y0, y1, -0.1, 0, 'liso', CREMA);
    for (let y = y0 + 0.2; y < y1 - 0.05; y += 0.2)
      pano('frente', 0.1, 1.6, y, y + 0.02, -0.105, 'liso', 0xa4a79d);
    caja(4.4, 4.9, y0, y1, -0.1, 0, 'liso', CREMA);
    caja(7.75, 8.3, y0, y1, -0.1, 0, 'liso', CREMA);
    ventana('frente', 1.65, 4.38, y0, y1, 0, {vidrio: v, marco: NEGRO, grosor: 0.05, nx: 2});
    ventana('frente', 4.92, 7.73, y0, y1, 0, {vidrio: v, marco: NEGRO, grosor: 0.05, nx: 2});
    ventana('frente', 8.32, 10.95, y0, y1, 0, {vidrio: v, marco: NEGRO, grosor: 0.05, nx: 2});
  }
  aviso('frente', 2.6, 3.7, 6.75, 7.4, -0.075, 'ARRIENDO', {fondo: 0xf0f0f0, tinta: 0xb03a4a});
  aviso('frente', 5.8, 6.9, 6.85, 7.5, -0.075, 'ARRIENDO', {fondo: 0xf0f0f0, tinta: 0xb03a4a});
  // Dark louvre band between floors 2 and 3
  caja(0.1, XB, 5.1, 6.0, -0.18, 0, 'liso', NEGRO);
  for (let i = 0; i < 7; i++)
    caja(0.1, XB, 5.13 + i * 0.125, 5.19 + i * 0.125, -0.24, -0.18, 'metal', 0x3a3b3e);
  // Red strip at the foot of the second floor
  caja(4.95, XB, 3.35, 3.72, -0.12, 0, 'liso', 0x8f1c24);

  // ---------- Ground floor, left: Purple Flame ----------
  caja(0.1, XB, 2.95, 3.35, -0.2, 0, 'liso', NEGRO);
  aviso('frente', 1.2, 4.4, 3.0, 3.62, -0.26, 'Purple Flame', {fondo: 0x2a2430, tinta: 0xc9a2ea});
  caja(1.2, 4.4, 3.0, 3.62, -0.25, 0, 'liso', 0x2a2430);
  caja(0.1, 1.5, 0.05, 2.85, -0.12, 0, 'liso', 0xeeeaf2);
  aviso('frente', 0.15, 1.45, 1.95, 2.75, -0.13, 'Purple Flame', {fondo: 0xf3f0f6, tinta: 0x5d3a94});
  aviso('frente', 0.15, 1.45, 1.05, 1.9, -0.13, 'Calle 93 · Reservas', {fondo: 0xf3f0f6, tinta: 0x6b4a9c});
  aviso('frente', 0.15, 1.45, 0.1, 1.0, -0.13, 'SEGUNDO PISO', {fondo: 0x6a3f9e, tinta: 0xffffff});
  // Entrance: dark opening between jambs
  pano('frente', 1.7, 2.5, 0, 2.8, -0.02, 'liso', 0x0c0c0e);
  caja(1.55, 1.7, 0, 2.95, -0.18, 0, 'metal', 0x2b2b2e);
  caja(2.5, 2.65, 0, 2.95, -0.18, 0, 'metal', 0x2b2b2e);
  ventana('frente', 2.68, 3.25, 0.1, 2.8, 0, {vidrio: VIDN, marco: NEGRO});
  caja(3.3, 5.0, 0.1, 2.8, -0.12, 0, 'liso', 0x15100e);
  aviso('frente', 3.4, 4.9, 1.45, 2.7, -0.13, 'MARÍA DOLORES', {fondo: 0x2a1a14, tinta: 0xe7b765});
  aviso('frente', 3.4, 4.9, 0.7, 1.4, -0.13, 'KARAOKE', {fondo: 0x15100e, tinta: 0xf5d9a0});
  aviso('frente', 3.4, 4.9, 0.2, 0.65, -0.13, 'NOCHES DE DESPECHO', {fondo: 0x15100e, tinta: 0xd8d8d8});

  // ---------- Ground floor, right: La Birria del Gordo terrace ----------
  rejilla(5.1, 10.95, 0.1, 2.85, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: VIDN, marco: NEGRO});
  }, {margenX: 0.05, margenY: 0});
  caja(5.05, 11.25, 2.9, 3.02, -1.4, 0, 'metal', NEGRO);
  for (const x of [5.05, 7.1, 9.15, 11.13]) caja(x, x + 0.1, 0, 2.95, -1.38, -1.28, 'metal', NEGRO);
  caja(5.05, 11.25, 2.95, 3.4, -1.44, -1.36, 'liso', ROJO);
  aviso('frente', 5.1, 11.2, 2.97, 3.38, -1.45, 'LA BIRRIA DEL GORDO', {fondo: ROJO, tinta: 0xffffff});
  for (let i = 0; i < 4; i++) {
    const a = 5.15 + i * 1.3;
    caja(a, a + 1.26, 0, 0.72, -1.42, -0.95, 'concreto', CONC);
    caja(a, a + 1.26, 0.72, 1.85 + (i % 2) * 0.12, -1.33, -1.03, 'liso', 0x3c4a2c);
  }
  caja(10.4, 11.2, 0, 2.95, -1.3, -1.22, 'metal', 0x202225);   // dark gate panel
  // Terrace right end: mesh screen
  pano('der', -1.3, 0, 0, 1.1, 11.2, 'liso', 0x242628);
  for (let i = 0; i < 5; i++) caja(11.15, 11.2, 1.1, 2.95, -1.2 + i * 0.27, -1.16 + i * 0.27, 'metal', NEGRO);

  // ---------- Right side ----------
  ventana('der', -0.2, 1.95, 9.4, 11.4, XB, {vidrio: 0x62747a, marco: NEGRO, grosor: 0.08, ny: 1});
  ventana('der', 2.0, 4.2, 9.4, 11.4, XB, {vidrio: 0x62747a, marco: NEGRO, grosor: 0.08, ny: 1});
  caja(XB, XB + 0.1, 10.9, 10.98, -0.2, 4.2, 'metal', NEGRO);
  // Grey duct cabinet above the white wall
  caja(XB, XB + 0.2, 7.3, 8.15, 1.1, 2.3, 'metal', 0x8b9095);
  // Large grey industrial window
  ventana('der', 4.4, 12.2, 3.5, 5.75, XW, {vidrio: 0x6d777b, marco: 0x34373a, grosor: 0.1, nx: 8});
  caja(XW, XW + 0.12, 5.75, 5.87, 4.3, 12.3, 'metal', 0x34373a);
  // White panels / gates underneath
  for (let i = 0; i < 4; i++) {
    const z = 4.6 + i * 1.9;
    pano('der', z, z + 1.8, 0.05, 2.9, XW + 0.02, 'liso', 0x55585a);
    pano('der', z + 0.07, z + 1.73, 0.1, 2.83, XW + 0.035, 'metal', 0xe8e8e6);
  }
  // Service door, wall lamp and downpipe near the street
  pano('der', 2.3, 3.2, 0, 2.2, XW + 0.02, 'metal', 0xc5c7c6);
  caja(XW, XW + 0.12, 4.4, 4.65, 2.8, 3.0, 'metal', NEGRO);
  caja(XW, XW + 0.08, 0, 7.0, 1.0, 1.08, 'metal', 0xb9bbba);
  // Panel joints in the dark wall
  for (const z of [7, 10, 13, 15]) pano('der', z, z + 0.03, 7.4, 10.7, XB + 0.01, 'liso', 0x2f3237);

  // ---------- Left side: party wall with discreet joints ----------
  for (const y of [5.5, 8.3]) pano('izq', 0.1, 12.8, y, y + 0.05, 0.09, 'liso', 0x292b2f);
  ventana('izq', -0.2, 2.4, 9.4, 11.1, 0.1, {vidrio: 0x5d6f69, marco: NEGRO, nx: 2});

  // ---------- Back ----------
  rejilla(3.2, 10.6, 7.6, 9.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 17, {vidrio: VID, marco: NEGRO, nx: 2});
  }, {margenX: 0.3, margenY: 0.3});
  rejilla(0.5, 10.8, 0.6, 6.3, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 28.85, {vidrio: VID, marco: 0x3a3d40, nx: 2});
  }, {margenX: 0.5, margenY: 0.6});
  // Courtyard windows
  rejilla(4, 10.8, 0.4, 6.2, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 21.1, {vidrio: VID, marco: 0x3a3d40});
  }, {margenX: 0.4, margenY: 0.6});
}
