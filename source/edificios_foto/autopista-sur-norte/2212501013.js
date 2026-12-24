export const medidas = { ancho: 15.1, fondo: 50.8, alto: 9.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xa8352a, ROJO_OSC = 0x8c2a22, NEGRO = 0x2b2c2f, JUNTA = 0x1b1c1e;
  const MADERA = 0x6e543a, MADERA_OSC = 0x4a382a, ZINC = 0x8b8d8c, BLANCO = 0xe8e6e0;

  // ---------- MAIN VOLUMES ----------
  // front hall
  caja(0.1, 10.45, 0, 5.6, 0.35, 16, 'liso', 0x5a4a40);
  // long rear hall
  caja(0.1, 10.45, 0, 4.5, 16, 46.4, 'concreto', 0x9a948a);
  // wider wing at the back of the lot
  caja(0.1, 14.9, 0, 4.5, 46.4, 50.7, 'concreto', 0x9a948a);

  // ---------- RED SHEET-METAL FACADE ----------
  caja(0, 10.7, 2.95, 7.8, 0, 0.35, 'metal', ROJO);
  for (let i = 0; i <= 42; i++) {
    const x = 0.06 + i * 0.25;
    caja(x, x + 0.06, 2.97, 7.78, -0.035, 0, 'metal', i % 4 === 0 ? ROJO_OSC : ROJO);
  }
  // top trim and structural stubs
  caja(0, 10.7, 7.78, 7.85, -0.05, 0.37, 'metal', 0x6b2a24);
  for (const x of [2.9, 3.25, 5.0, 5.35, 10.0, 10.4]) {
    caja(x, x + 0.1, 7.8, 8.02, 0.2, 0.32, 'metal', 0x77736c);
  }
  // rear bracing of the screen
  for (const x of [0.3, 2.9, 5.4, 7.9, 10.2]) {
    caja(x, x + 0.1, 5.6, 7.7, 0.35, 0.5, 'metal', 0x55504a);
  }

  // ---------- SIGNS ----------
  aviso('frente', 3.65, 6.75, 6.15, 6.95, -0.05, 'ASADEROS', {fondo: ROJO, tinta: 0xf2efec});
  aviso('frente', 2.05, 8.25, 4.8, 5.95, -0.05, 'EL LLANERAZO', {fondo: ROJO, tinta: 0xf2efec});
  caja(3.15, 7.15, 3.93, 4.31, -0.09, 0, 'liso', 0xe6dedb);
  aviso('frente', 3.2, 7.1, 3.97, 4.27, -0.1, 'UN PEDAZO DEL LLANO EN BOGOTA Y EN COTA DESDE 2017', {fondo: 0xe6dedb, tinta: 0x9b2c25});
  aviso('frente', 7.75, 10.15, 3.86, 4.45, -0.05, 'BRILATTO', {fondo: ROJO, tinta: 0x7d78c4});
  aviso('frente', 8.5, 10.15, 3.62, 3.85, -0.05, 'Helado de yogur', {fondo: ROJO, tinta: 0xf0e8e4});

  // ---------- CORRUGATED AWNING ----------
  cuad([0, 2.72, -0.95], [10.75, 2.72, -0.95], [10.75, 3.02, 0], [0, 3.02, 0], 'metal', 0x9c5a55);
  caja(0, 10.75, 2.66, 2.73, -0.97, -0.92, 'metal', 0x8a4a46);
  for (let i = 0; i <= 35; i++) {
    const x = 0.05 + i * 0.3;
    cuad([x, 2.735, -0.96], [x + 0.1, 2.735, -0.96], [x + 0.1, 3.035, 0], [x, 3.035, 0], 'metal', 0xb0716a);
  }

  // ---------- GROUND FLOOR ----------
  // timber posts and header
  for (const x of [0.02, 4.38, 6.48, 10.42]) {
    caja(x, x + 0.13, 0, 2.95, 0.02, 0.35, 'liso', 0x8a6a48);
    caja(x + 0.14, x + 0.25, 0, 2.95, 0.06, 0.35, 'liso', MADERA);
  }
  caja(0, 10.7, 2.75, 2.95, 0.1, 0.35, 'liso', MADERA_OSC);
  // left restaurant window
  caja(0.27, 4.38, 0, 0.6, 0.2, 0.35, 'liso', 0x4b3a30);
  ventana('frente', 0.3, 4.35, 0.6, 2.75, 0.34, {vidrio: 0x2a2f30, marco: 0x3a2e26, nx: 3, ny: 1});
  // hedge planter with white lattice
  caja(0.3, 4.3, 0.12, 0.95, -0.55, 0.2, 'liso', 0x34492a);
  caja(0.25, 4.35, 0, 0.25, -0.6, 0.2, 'liso', 0xb9b6ac);
  for (let i = 0; i < 10; i++) {
    const x = 0.35 + i * 0.4;
    caja(x, x + 0.26, 0.9, 1.02 + (i % 3) * 0.05, -0.45, 0.1, 'liso', i % 2 ? 0x3d5530 : 0x2e4325);
  }
  // entrance
  ventana('frente', 4.65, 6.46, 0.05, 2.75, 0.34, {vidrio: 0x1d2021, marco: 0x2a2624, nx: 2, ny: 1});
  caja(5.42, 5.47, 0.9, 1.5, 0.22, 0.34, 'metal', 0x9a9a98);
  caja(5.64, 5.69, 0.9, 1.5, 0.22, 0.34, 'metal', 0x9a9a98);
  // Brilatto shopfront: teal vinyl over glass
  ventana('frente', 6.75, 10.4, 0.2, 2.75, 0.34, {vidrio: 0x3f8c92, marco: 0x4f8286, nx: 3, ny: 1});
  caja(6.73, 10.42, 0, 0.2, 0.2, 0.35, 'liso', 0x55504a);
  aviso('frente', 7.45, 9.75, 1.55, 2.2, 0.26, 'BRILATTO', {fondo: 0x3f8c92, tinta: 0xc9dfdc});
  for (let i = 0; i < 12; i++) {
    const x = 6.85 + i * 0.295;
    const d = [0.2, 0.36, 0.15, 0.3][i % 4];
    pano('frente', x, x + 0.18, 2.68 - d, 2.68, 0.265, 'liso', 0xe3c9bd);
  }
  // fruit artwork
  const frutas = [0xd98a2b, 0xc8352c, 0xe2b53a, 0xb52f3a, 0xd9682b, 0xe0c04a, 0xc23a30, 0x6f9a3a];
  for (let i = 0; i < 8; i++) {
    const x = 7.75 + i * 0.21;
    const h = 0.72 + (i > 1 && i < 6 ? 0.28 : 0.05) + (i % 2) * 0.08;
    pano('frente', x, x + 0.21, 0.42, h, 0.265, 'liso', frutas[i]);
  }
  // yogurt cups
  for (const x of [6.95, 9.7]) {
    cuad([x + 0.08, 0.45, 0.26], [x + 0.44, 0.45, 0.26], [x + 0.52, 1.0, 0.26], [x, 1.0, 0.26], 'liso', 0x2c6b4d);
    cuad([x, 1.0, 0.26], [x + 0.52, 1.0, 0.26], [x + 0.36, 1.42, 0.26], [x + 0.18, 1.42, 0.26], 'liso', x < 8 ? 0x5a3a3c : 0xc87a45);
    pano('frente', x + 0.1, x + 0.42, 0.66, 0.8, 0.25, 'liso', 0xe3e6dc);
  }

  // tall poles at the right corner
  caja(10.72, 10.84, 0, 7.95, 0.06, 0.2, 'liso', 0x716250);
  caja(10.86, 10.99, 0, 7.3, 0.28, 0.42, 'liso', 0x80715c);
  caja(10.45, 10.99, 6.9, 6.98, 0.2, 0.36, 'metal', 0x55504a);

  // ---------- RIGHT SIDE: BLACK PANEL WALL ----------
  caja(10.4, 10.7, 0, 6.7, 0.5, 16, 'liso', NEGRO);
  pano('der', 0.5, 16, 4.68, 4.75, 10.712, 'liso', JUNTA);
  pano('der', 0.5, 16, 2.36, 2.4, 10.712, 'liso', JUNTA);
  for (let i = 1; i < 13; i++) {
    const z = 0.5 + i * 1.2;
    pano('der', z, z + 0.035, 0, 4.68, 10.712, 'liso', JUNTA);
  }
  for (let i = 1; i < 6; i++) {
    const z = 0.5 + i * 2.6;
    pano('der', z, z + 0.04, 4.75, 6.68, 10.712, 'liso', JUNTA);
  }
  caja(10.38, 10.73, 6.68, 6.75, 0.5, 16, 'metal', 0x3a3b3e);
  // service door
  pano('der', 13.6, 14.6, 0, 2.3, 10.72, 'metal', 0x161719);
  // parking sign
  caja(10.7, 10.74, 0.95, 2.15, 0.9, 2.3, 'liso', 0x101113);
  aviso('der', 0.95, 2.25, 1.7, 2.08, 10.75, 'PARQUEADERO', {fondo: 0x101113, tinta: 0xf0f0f0});
  aviso('der', 0.95, 2.25, 1.05, 1.6, 10.75, 'ARISTAS →', {fondo: 0x101113, tinta: 0xf0f0f0});
  // floodlight frame
  for (const z of [4, 7.5]) {
    caja(10.7, 10.76, 4.75, 6.95, z, z + 0.06, 'metal', 0x1c1d1f);
    caja(10.7, 10.98, 6.89, 6.95, z, z + 0.06, 'metal', 0x1c1d1f);
  }
  caja(10.92, 10.98, 6.89, 6.95, 4, 7.56, 'metal', 0x1c1d1f);
  for (const z of [4.3, 5.7, 7.0]) {
    caja(10.82, 10.99, 6.95, 7.09, z, z + 0.25, 'metal', 0x2a2b2d);
  }

  // rear right side: grey sheeting above a white wall with yellow and blue-grey bands
  caja(10.4, 10.62, 2.8, 5.3, 16, 43.6, 'metal', 0x55585b);
  caja(10.4, 10.68, 0, 2.8, 16, 43.6, 'liso', BLANCO);
  pano('der', 16, 43.6, 0, 0.6, 10.695, 'liso', 0x626b78);
  pano('der', 16, 43.6, 0.6, 0.8, 10.695, 'liso', 0xd9a62e);
  for (let i = 1; i < 12; i++) {
    const z = 16 + i * 2.3;
    pano('der', z, z + 0.05, 2.8, 5.3, 10.632, 'metal', 0x3f4245);
    pano('der', z, z + 0.12, 0.8, 2.8, 10.695, 'liso', 0xcfccc4);
  }

  // ---------- LEFT SIDE: timber below, red sheeting above ----------
  caja(0, 0.2, 2.9, 6.4, 0.35, 16, 'metal', ROJO_OSC);
  caja(0.02, 0.2, 0, 2.9, 0.35, 16, 'liso', 0x65503f);
  for (let j = 1; j < 9; j++) {
    pano('izq', 0.4, 16, j * 0.32, j * 0.32 + 0.04, 0.008, 'liso', 0x3b2d23);
  }
  for (let i = 0; i < 7; i++) {
    const z = 0.6 + i * 2.5;
    caja(0, 0.12, 0, 2.9, z, z + 0.14, 'liso', MADERA_OSC);
  }
  rejilla(17, 45, 1.2, 2.6, 7, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.1, {vidrio: 0x3b4648, marco: 0x5a4636, saliente: 0.05, nx: 2});
  }, {margenX: 0.9, margenY: 0});

  // ---------- BACK ----------
  ventana('fondo', 2, 4, 1.4, 2.8, 50.7, {vidrio: 0x46545a, marco: 0x55585b, nx: 2});
  ventana('fondo', 6, 8, 1.4, 2.8, 50.7, {vidrio: 0x46545a, marco: 0x55585b, nx: 2});
  pano('fondo', 10.6, 13.2, 0, 2.9, 50.715, 'metal', 0x6a6d70);

  // ---------- ROOFS ----------
  // front hall: metal shed roof behind the parapets
  cuad([0.2, 6.3, 0.35], [10.4, 6.3, 0.35], [10.4, 5.62, 16], [0.2, 5.62, 16], 'metal', ZINC);
  for (let i = 1; i < 10; i++) {
    const x = 0.2 + i * 1.02;
    cuad([x, 6.33, 0.4], [x + 0.08, 6.33, 0.4], [x + 0.08, 5.65, 16], [x, 5.65, 16], 'metal', 0x6f7271);
  }
  // rear hall: low gable
  cuad([0, 4.5, 16], [5.1, 5.4, 16], [5.1, 5.4, 46.4], [0, 4.5, 46.4], 'metal', ZINC);
  cuad([5.5, 5.4, 16], [10.5, 4.5, 16], [10.5, 4.5, 46.4], [5.5, 5.4, 46.4], 'metal', 0x7f8281);
  techo(5.1, 5.5, 16, 46.4, 5.4, 'metal', 0x6f7271);
  cuad([0.1, 4.5, 46.4], [10.45, 4.5, 46.4], [5.5, 5.4, 46.4], [5.1, 5.4, 46.4], 'metal', 0x77797a);
  // back wing: parapet and roof slab
  techo(0.1, 14.9, 46.4, 50.7, 4.52, 'concreto', 0x85827c);
  caja(0.1, 14.9, 4.5, 4.8, 50.5, 50.7, 'concreto', 0x8e8980);
  caja(14.7, 14.9, 4.5, 4.8, 46.4, 50.5, 'concreto', 0x8e8980);
  caja(0.1, 0.3, 4.5, 4.8, 46.4, 50.5, 'concreto', 0x8e8980);

  // ---------- GRILL CHIMNEY WITH METAL HOOD ----------
  caja(1.3, 2.4, 5.6, 8.75, 4.2, 5.3, 'concreto', 0x6e665b);
  caja(1.22, 2.48, 8.65, 8.78, 4.12, 5.38, 'concreto', 0x575148);
  for (const x of [1.32, 2.32]) for (const z of [4.22, 5.22]) {
    caja(x, x + 0.06, 8.75, 9.3, z, z + 0.06, 'metal', 0x2c2c2c);
  }
  const hx0 = 1.05, hx1 = 2.65, hz0 = 3.95, hz1 = 5.55, hy = 9.27, ty = 9.7;
  const tx0 = 1.7, tx1 = 2.0, tz0 = 4.6, tz1 = 4.9, H = 0x333434;
  caja(hx0, hx1, hy - 0.04, hy + 0.02, hz0, hz1, 'metal', 0x262727);
  cuad([hx0, hy, hz0], [hx1, hy, hz0], [tx1, ty, tz0], [tx0, ty, tz0], 'metal', H);
  cuad([hx0, hy, hz1], [hx1, hy, hz1], [tx1, ty, tz1], [tx0, ty, tz1], 'metal', H);
  cuad([hx0, hy, hz0], [hx0, hy, hz1], [tx0, ty, tz1], [tx0, ty, tz0], 'metal', H);
  cuad([hx1, hy, hz0], [hx1, hy, hz1], [tx1, ty, tz1], [tx1, ty, tz0], 'metal', H);
  caja(tx0, tx1, ty - 0.03, 9.75, tz0, tz1, 'metal', H);
}
