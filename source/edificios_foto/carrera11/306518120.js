export const medidas = { ancho: 11.9, fondo: 17.2, alto: 11 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const DARK = 0x34373d, DARK2 = 0x2b2d32, BEIGE = 0xb9aa95, GRIS = 0x55565a;
  const WOOD = 0x5f3b28, WOOD2 = 0x452a1c, NEGRO = 0x17181a, TOLDO = 0x3a322e;
  const VID = 0x9fb0b8, BLANCO = 0xd9d9d6, TECHO = 0x77746e;

  // ---------- main volumes ----------
  caja(0.85, 11.9, 0, 3.2, 0.7, 10.6, 'liso', DARK2);
  caja(1.0, 11.9, 3.2, 9.4, 0.9, 10.6, 'liso', DARK);
  caja(0.7, 11.9, 0, 9.1, 10.6, 15.7, 'liso', DARK);
  caja(6.0, 11.9, 0, 9.1, 15.7, 16.4, 'liso', DARK);

  // ---------- front: dark piers and blind walls ----------
  caja(0.75, 1.5, 3.2, 10.0, 0.4, 1.15, 'liso', DARK);
  caja(3.4, 4.6, 3.2, 10.0, 0.6, 1.3, 'liso', DARK);
  caja(4.6, 7.2, 3.2, 10.7, 0.4, 3.6, 'liso', DARK2);
  caja(10.3, 11.9, 3.2, 10.4, 0.5, 2.6, 'liso', DARK);
  // light flashing above the ground floor
  caja(0.75, 11.9, 3.2, 3.29, 0.36, 0.9, 'liso', BLANCO);

  // ---------- front: beige bays with windows ----------
  const bahia = (a, b) => {
    caja(a, b, 5.15, 6.55, 0.68, 0.9, 'concreto', BEIGE);
    caja(a, b, 8.4, 9.65, 0.68, 1.1, 'concreto', BEIGE);
    caja(a, b, 6.55, 6.62, 0.62, 0.9, 'liso', BLANCO);
    const m = a + (b - a) * 0.8;
    for (const [y0, y1] of [[3.3, 5.15], [6.62, 8.4]]) {
      ventana('frente', a, m, y0 + 0.4, y1, 0.9, {vidrio: VID, marco: NEGRO});
      ventana('frente', m, b, y0 + 0.4, y1, 0.9, {vidrio: VID, marco: NEGRO});
      ventana('frente', a, b, y0, y0 + 0.4, 0.9, {vidrio: 0x3b444b, marco: NEGRO});
    }
    baranda('frente', a, b, 3.29, 0.78, {alto: 0.6, color: NEGRO, cada: 0.22});
  };
  bahia(1.5, 3.4);
  bahia(7.2, 10.3);

  // ---------- left side: narrow bay beside the corner pier ----------
  caja(0.84, 1.0, 5.15, 6.55, 1.15, 2.3, 'concreto', BEIGE);
  caja(0.84, 1.2, 8.4, 9.65, 1.15, 2.3, 'concreto', BEIGE);
  ventana('izq', 1.15, 2.3, 3.3, 5.15, 1.0, {vidrio: VID, marco: NEGRO, ny: 2});
  ventana('izq', 1.15, 2.3, 6.55, 8.4, 1.0, {vidrio: VID, marco: NEGRO});
  baranda('izq', 1.15, 2.3, 3.29, 0.9, {alto: 0.6, color: NEGRO, cada: 0.22});
  caja(0.8, 1.0, 3.2, 3.29, 1.15, 6.4, 'liso', BLANCO);

  // ---------- left side: blind wall with the hotel logo ----------
  caja(0.7, 1.3, 3.2, 10.0, 2.3, 6.4, 'liso', DARK);
  aviso('izq', 2.7, 5.9, 5.75, 6.65, 0.67, 'nomadia', {fondo: DARK, tinta: 0xf2f2f0});
  aviso('izq', 3.1, 5.5, 5.42, 5.7, 0.67, 'HOTEL BOUTIQUE', {fondo: DARK, tinta: 0xe4e4e0});

  // ---------- left side: beige splayed portal ----------
  caja(0.5, 1.0, 0, 9.7, 6.4, 6.9, 'concreto', BEIGE);
  cuad([0.5, 0, 6.9], [1.0, 0, 7.9], [1.0, 8.9, 7.9], [0.5, 8.9, 6.9], 'concreto', 0xc4b59f);
  caja(0.5, 1.3, 8.9, 9.7, 6.9, 10.6, 'concreto', BEIGE);
  caja(0.5, 1.0, 0, 8.9, 10.15, 10.6, 'concreto', BEIGE);
  caja(0.86, 1.0, 5.2, 6.8, 7.9, 10.15, 'liso', GRIS);
  caja(0.86, 1.0, 3.1, 3.5, 7.9, 10.15, 'liso', GRIS);
  ventana('izq', 7.9, 10.15, 6.8, 8.9, 1.0, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('izq', 7.9, 10.15, 3.5, 5.2, 1.0, {vidrio: VID, marco: NEGRO, nx: 2});
  // hotel entrance and its canopy
  ventana('izq', 8.0, 10.1, 0.05, 2.6, 0.85, {vidrio: 0x4a555c, marco: NEGRO, nx: 2});
  cuad([0.85, 3.1, 7.4], [0.85, 3.1, 10.4], [0.2, 2.75, 10.4], [0.2, 2.75, 7.4], 'liso', NEGRO);
  caja(0.2, 0.26, 2.5, 2.77, 7.4, 10.4, 'liso', NEGRO);
  for (const z of [7.4, 10.4])
    cuad([0.85, 3.1, z], [0.2, 2.75, z], [0.2, 2.5, z], [0.85, 2.5, z], 'liso', NEGRO);

  // ---------- left side: rear dark volume ----------
  for (const [y0, y1] of [[3.6, 5.5], [6.5, 8.4]]) {
    ventana('izq', 11.3, 15.1, y0, y1, 0.7, {vidrio: VID, marco: NEGRO, nx: 3});
    caja(0.6, 0.7, y0 - 0.12, y0, 11.2, 15.2, 'liso', GRIS);
  }
  ventana('izq', 11.3, 12.5, 0.05, 2.5, 0.7, {vidrio: 0x3f494f, marco: NEGRO});
  pano('izq', 13.0, 15.2, 0, 2.6, 0.68, 'metal', 0x3c3e42);
  for (let i = 1; i < 9; i++) pano('izq', 13.0, 15.2, i * 0.29, i * 0.29 + 0.03, 0.67, 'liso', NEGRO);

  // steel flue
  caja(0.26, 0.5, 0, 10.3, 10.28, 10.52, 'metal', 0x9a9c9c);
  caja(0.2, 0.58, 10.3, 10.42, 10.2, 10.6, 'metal', 0xb2b4b4);
  caja(0.24, 0.54, 10.42, 10.85, 10.25, 10.55, 'metal', 0x8b8d8d);
  caja(0.2, 0.58, 10.85, 10.95, 10.2, 10.6, 'metal', 0xb2b4b4);

  // ---------- ground floor, front: timber pub ----------
  caja(0.8, 6.3, 0, 3.15, 0.6, 0.7, 'liso', WOOD);
  for (let x = 1.05; x < 6.25; x += 0.25)
    pano('frente', x, x + 0.03, 0, 3.0, 0.59, 'liso', WOOD2);
  caja(1.6, 4.7, 0, 1.85, 0.54, 0.6, 'metal', 0x26272a);
  for (let i = 1; i < 12; i++)
    pano('frente', 1.65, 4.65, i * 0.15, i * 0.15 + 0.025, 0.53, 'liso', 0x0e0f10);
  caja(1.5, 4.8, 1.85, 2.35, 0.44, 0.6, 'liso', WOOD2);
  aviso('frente', 1.55, 4.75, 1.89, 2.31, 0.42, 'cafe verona pub', {fondo: 0x1d1a16, tinta: 0xe6dfb8});
  caja(1.5, 4.8, 2.35, 2.45, 0.42, 0.6, 'liso', 0x3d5a2a);
  for (const x of [2.1, 3.1, 4.1]) caja(x, x + 0.14, 2.45, 2.7, 0.45, 0.6, 'metal', NEGRO);
  for (const x of [1.15, 5.2]) caja(x, x + 0.16, 1.9, 2.2, 0.48, 0.6, 'metal', NEGRO);

  // green wall, second shutter and "the pub" door
  caja(6.3, 7.4, 0, 2.75, 0.54, 0.7, 'liso', 0x3f6b2b);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 9; j++)
    if ((i * 2 + j) % 3 !== 0)
      caja(6.33 + i * 0.21, 6.49 + i * 0.21, 0.08 + j * 0.29, 0.28 + j * 0.29, 0.49, 0.54, 'liso', (i + j) % 2 ? 0x4c7d34 : 0x315824);
  caja(7.5, 9.9, 0, 2.05, 0.64, 0.7, 'metal', 0x25272b);
  for (let i = 1; i < 13; i++)
    pano('frente', 7.55, 9.85, i * 0.15, i * 0.15 + 0.025, 0.63, 'liso', 0x0e0f10);
  caja(7.5, 9.9, 2.05, 2.5, 0.56, 0.7, 'liso', WOOD2);
  aviso('frente', 7.55, 9.85, 2.09, 2.46, 0.54, 'verona pub', {fondo: 0x1d1a16, tinta: 0xe6dfb8});
  caja(9.95, 10.35, 0, 3.15, 0.55, 0.7, 'liso', DARK);
  caja(10.6, 11.65, 0, 2.0, 0.65, 0.7, 'metal', NEGRO);
  pano('frente', 11.11, 11.14, 0.05, 1.95, 0.64, 'liso', 0x4a4c50);
  caja(10.45, 11.8, 2.05, 2.5, 0.58, 0.7, 'liso', NEGRO);
  aviso('frente', 10.5, 11.75, 2.09, 2.46, 0.56, 'the pub', {fondo: 0x151617, tinta: 0xf0efe8});

  // ---------- ground floor, left side ----------
  caja(0.78, 0.85, 0, 3.15, 0.7, 6.4, 'liso', WOOD);
  for (let z = 0.9; z < 6.3; z += 0.25)
    pano('izq', z, z + 0.03, 0, 3.0, 0.77, 'liso', WOOD2);
  ventana('izq', 1.4, 5.6, 0.75, 1.9, 0.78, {vidrio: 0x3a3a36, marco: WOOD2, nx: 4});
  caja(0.68, 0.78, 1.98, 2.4, 1.6, 5.4, 'liso', WOOD2);
  aviso('izq', 1.65, 5.35, 2.01, 2.37, 0.66, 'cafe verona pub', {fondo: 0x1d1a16, tinta: 0xe6dfb8});

  // ---------- wraparound dark awning ----------
  cuad([0.8, 3.2, 0.7], [6.3, 3.2, 0.7], [6.3, 2.85, -0.9], [0.15, 2.85, -0.9], 'liso', TOLDO);
  cuad([0.8, 3.2, 0.7], [0.8, 3.2, 6.4], [0.15, 2.85, 6.4], [0.15, 2.85, -0.9], 'liso', TOLDO);
  caja(0.15, 6.3, 2.5, 2.87, -0.9, -0.84, 'liso', TOLDO);
  caja(0.15, 0.21, 2.5, 2.87, -0.84, 6.4, 'liso', TOLDO);
  cuad([6.3, 3.2, 0.7], [6.3, 2.85, -0.9], [6.3, 2.5, -0.9], [6.3, 2.75, 0.7], 'liso', TOLDO);
  cuad([0.8, 3.2, 6.4], [0.15, 2.85, 6.4], [0.15, 2.5, 6.4], [0.8, 2.75, 6.4], 'liso', TOLDO);
  aviso('frente', 1.9, 4.8, 2.53, 2.83, -0.92, 'cafe verona pub', {fondo: TOLDO, tinta: 0xeeeae0});
  aviso('izq', 1.6, 4.6, 2.53, 2.83, 0.13, 'cafe verona pub', {fondo: TOLDO, tinta: 0xeeeae0});

  // pale grey awning on the right half
  cuad([6.3, 3.18, 0.7], [11.8, 3.18, 0.7], [11.8, 2.72, -0.8], [6.3, 2.72, -0.8], 'liso', 0x9b9d9f);
  caja(6.3, 11.8, 2.62, 2.74, -0.8, -0.75, 'metal', 0x6d6f72);
  for (let i = 0; i <= 4; i++) {
    const x = 6.32 + i * 1.355;
    cuad([x, 3.17, 0.7], [x, 2.72, -0.78], [x, 2.64, -0.78], [x, 3.05, 0.7], 'metal', 0x55575a);
  }

  // ---------- rear facade (inferred) ----------
  for (const y of [3.7, 6.7]) {
    ventana('fondo', 1.6, 3.2, y, y + 1.5, 15.7, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('fondo', 3.9, 5.3, y, y + 1.5, 15.7, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('fondo', 6.8, 8.6, y, y + 1.5, 16.4, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('fondo', 9.4, 11.2, y, y + 1.5, 16.4, {vidrio: VID, marco: NEGRO, nx: 2});
  }
  pano('fondo', 2.2, 3.2, 0, 2.2, 15.72, 'metal', 0x3c3e42);
  ventana('fondo', 7.2, 10.8, 0.9, 2.4, 16.4, {vidrio: VID, marco: NEGRO, nx: 3});

  // ---------- roof ----------
  techo(1.0, 11.9, 0.9, 10.6, 9.42, 'concreto', TECHO);
  techo(0.7, 11.9, 10.6, 15.7, 9.12, 'concreto', TECHO);
  techo(6.0, 11.9, 15.7, 16.4, 9.12, 'concreto', TECHO);
  // parapets
  caja(11.7, 11.9, 9.4, 9.8, 2.6, 10.6, 'liso', DARK);
  caja(1.3, 11.7, 9.4, 9.7, 10.4, 10.6, 'liso', DARK);
  caja(0.7, 0.88, 9.1, 9.4, 10.6, 15.7, 'liso', DARK);
  caja(11.72, 11.9, 9.1, 9.4, 10.6, 16.4, 'liso', DARK);
  caja(0.88, 6.0, 9.1, 9.4, 15.52, 15.7, 'liso', DARK);
  caja(6.0, 11.72, 9.1, 9.4, 16.22, 16.4, 'liso', DARK);
  // low rooftop access and skylight
  caja(7.6, 10.0, 9.4, 10.5, 6.6, 9.4, 'liso', GRIS);
  pano('izq', 7.4, 8.3, 9.45, 10.4, 7.58, 'metal', 0x6a6c70);
  caja(3.4, 5.4, 9.4, 9.65, 5.6, 7.6, 'metal', 0x8a8c8e);
  techo(3.5, 5.3, 5.7, 7.5, 9.67, 'vidrio', VID);
}
