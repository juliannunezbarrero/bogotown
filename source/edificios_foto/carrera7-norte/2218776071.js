export const medidas = { ancho: 12.9, fondo: 45.4, alto: 13.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb3b0ad, JUNTA = 0x969390, LADO = 0x8d8c8b, OSC = 0x606164, OSC2 = 0x4c4d50;
  const NEGRO = 0x1d1f21, VID = 0x5b6b75, VID2 = 0x34414a, ROJO = 0xb5232b, SOF = 0xd6ccc4;
  const CREMA = 0xf3efe6;

  // ---------- MAIN VOLUMES ----------
  // ground floor behind the shopfront recess
  caja(0.05, 12.85, 0, 5, 1.6, 29, 'concreto', LADO);
  // upper storeys
  caja(0.05, 12.85, 5, 11.7, 0.5, 29, 'concreto', LADO);
  // tall front screen wall and its piers
  caja(0, 12.9, 5, 13.2, 0, 0.5, 'liso', MURO);
  caja(0, 1.7, 0, 5, 0, 1.6, 'liso', MURO);
  caja(11.6, 12.9, 0, 5, 0, 1.6, 'liso', 0xc4c1bd);
  caja(0, 12.9, 13.2, 13.3, 0, 0.55, 'metal', 0x77787a);
  // recess ceiling
  cuad([1.7, 4.98, 0], [11.6, 4.98, 0], [11.6, 4.98, 1.6], [1.7, 4.98, 1.6], 'liso', SOF);

  // panel joints on the front wall
  for (const y of [1.6, 3.3, 5, 6.9, 8.8, 10.7]) pano('frente', 0, 1.33, y, y + 0.025, -0.008, 'liso', JUNTA);
  for (const y of [1.6, 3.3]) pano('frente', 11.6, 12.9, y, y + 0.025, -0.008, 'liso', JUNTA);
  pano('frente', 0, 12.9, 12.3, 12.325, -0.008, 'liso', JUNTA);
  for (const x of [1.7, 3.9, 6.1, 8.3, 10.5]) pano('frente', x, x + 0.025, 11.85, 13.2, -0.008, 'liso', JUNTA);
  // wall floodlights
  caja(0.55, 0.7, 9.7, 9.95, -0.2, 0, 'metal', 0x55575a);
  caja(2.75, 2.95, 12.1, 12.3, -0.25, 0, 'metal', 0x77797b);
  caja(0.75, 0.88, 5.2, 5.45, -0.18, 0, 'metal', 0x55575a);

  // ---------- PROJECTING DARK BOX ----------
  const bx0 = 3.0, bx1 = 12.7, bz = -1.2;
  caja(bx0, bx1, 5, 11.8, bz, 0, 'liso', OSC);
  cuad([bx0, 4.98, bz], [bx1, 4.98, bz], [bx1, 4.98, 0], [bx0, 4.98, 0], 'liso', SOF);
  caja(bx0, bx1, 11.72, 11.82, bz - 0.04, 0, 'metal', OSC2);
  for (const x of [5.4, 7.8, 10.2]) {
    pano('frente', x, x + 0.025, 5, 6.05, bz - 0.008, 'liso', OSC2);
    pano('frente', x, x + 0.025, 11.2, 11.72, bz - 0.008, 'liso', OSC2);
  }
  for (const y of [6.05, 7.8, 9.5, 11.15]) pano('frente', 11.6, bx1, y, y + 0.025, bz - 0.008, 'liso', OSC2);

  // front glazing: narrow corner bay and three wide bays
  const cols = [3.06, 4.0, 6.5, 9.0, 11.55];
  const filas = [[6.1, 6.6], [6.6, 8.6], [8.6, 9.05], [9.05, 11.15]];
  for (let i = 0; i < 4; i++) for (const f of filas)
    ventana('frente', cols[i], cols[i + 1], f[0], f[1], bz, {vidrio: VID, marco: NEGRO, grosor: 0.035, saliente: 0.06});
  // strong black horizontal rails
  for (const y of [6.57, 8.55, 9.02]) caja(3.0, 11.6, y, y + 0.09, bz - 0.12, bz, 'metal', NEGRO);
  // glass return on the left side of the box
  for (const f of filas)
    ventana('izq', bz + 0.05, -0.03, f[0], f[1], bx0, {vidrio: VID, marco: NEGRO, grosor: 0.035, saliente: 0.05});
  for (const y of [6.57, 8.55, 9.02]) caja(bx0 - 0.09, bx0, y, y + 0.09, bz - 0.12, 0, 'metal', NEGRO);

  // window in the wall plane, left of the box
  for (const f of filas)
    ventana('frente', 1.35, 2.93, f[0] - (f[0] === 6.1 ? 0.15 : 0), f[1], 0, {vidrio: VID, marco: NEGRO, grosor: 0.04, saliente: 0.06});
  for (const y of [6.57, 8.55, 9.02]) caja(1.35, 2.93, y, y + 0.08, -0.1, 0, 'metal', NEGRO);

  // advertising posters fixed to the lower glazing
  const pz = bz - 0.045, pz2 = bz - 0.052, pz3 = bz - 0.058;
  const P = (a, b, c, d, col, z) => pano('frente', a, b, c, d, z, 'liso', col);
  // interior / exterior (corner)
  P(3.12, 3.95, 6.68, 8.5, 0x506b36, pz);
  P(3.12, 3.95, 7.9, 8.5, 0x252b25, pz2);
  P(3.25, 3.8, 6.8, 7.3, 0x5b4030, pz2);
  // Capri
  P(4.07, 6.43, 6.68, 8.5, 0x5d6264, pz);
  P(4.07, 6.43, 6.68, 7.05, 0x8c8d8a, pz2);
  P(4.85, 5.85, 6.75, 7.75, 0xd9ddd6, pz2);
  P(4.75, 5.95, 7.7, 7.9, 0x8d5f43, pz3);
  P(5.2, 5.4, 7.9, 8.2, 0x33251f, pz2);
  aviso('frente', 4.2, 5.2, 8.2, 8.42, pz3, 'CAPRI', {fondo: 0x5d6264, tinta: 0xffffff});
  // Salas
  P(6.57, 8.93, 6.68, 8.5, 0x56616b, pz);
  P(7.1, 8.3, 7.35, 8.35, 0xb29c7d, pz2);
  P(6.57, 8.93, 6.68, 7.0, 0x37599a, pz2);
  P(6.8, 7.35, 6.95, 7.5, 0x252a31, pz3);
  P(8.05, 8.6, 6.95, 7.5, 0x252a31, pz3);
  aviso('frente', 6.65, 7.55, 8.2, 8.42, pz3, 'SALAS', {fondo: 0x56616b, tinta: 0xffffff});
  aviso('frente', 7.3, 8.7, 6.17, 6.52, pz3, 'CAPRI', {fondo: 0x37599a, tinta: 0xffffff});
  // Comedor
  P(9.07, 11.48, 6.68, 8.5, 0x587040, pz);
  P(9.07, 11.48, 6.68, 7.05, 0x9aa486, pz2);
  P(9.7, 11.0, 7.45, 7.9, 0x95583a, pz2);
  P(9.4, 9.95, 6.85, 7.5, 0x6c3d29, pz3);
  P(10.6, 11.15, 6.85, 7.5, 0x6c3d29, pz3);
  P(9.95, 10.2, 7.6, 7.75, 0xe9e5da, pz3);
  P(10.45, 10.7, 7.6, 7.75, 0xe9e5da, pz3);
  aviso('frente', 9.15, 10.5, 8.2, 8.42, pz3, 'COMEDOR', {fondo: 0x2f3d2a, tinta: 0xffffff});
  aviso('frente', 9.7, 11.4, 6.17, 6.52, pz3, 'MADEIRA', {fondo: 0x8d9a78, tinta: 0xffffff});
  // Salas poster on the wall-plane window
  P(1.43, 2.86, 6.68, 8.5, 0x3f4a3d, -0.045);
  P(1.43, 2.86, 6.68, 7.1, 0x6f9440, -0.052);
  P(1.7, 2.6, 7.1, 7.5, 0x6b5442, -0.052);
  aviso('frente', 1.5, 2.3, 8.2, 8.42, -0.056, 'SALAS', {fondo: 0x3f4a3d, tinta: 0xffffff});

  // ---------- GROUND FLOOR ----------
  // raised threshold
  caja(1.7, 11.6, 0, 0.25, 0, 1.6, 'concreto', 0xa8a49e);
  // shop window, left
  caja(1.7, 3.9, 0.25, 3.1, 1.0, 1.6, 'liso', 0x4b4d50);
  ventana('frente', 1.75, 2.85, 0.4, 2.25, 1.0, {vidrio: VID2, marco: NEGRO, grosor: 0.05});
  ventana('frente', 2.85, 3.88, 0.4, 2.25, 1.0, {vidrio: VID2, marco: NEGRO, grosor: 0.05});
  ventana('frente', 1.75, 3.88, 2.25, 3.05, 1.0, {vidrio: VID2, marco: NEGRO, grosor: 0.05, nx: 2});
  // red portal
  caja(3.9, 4.35, 0.25, 3.1, 0.25, 1.6, 'liso', ROJO);
  caja(3.9, 11.6, 2.95, 3.15, 0.25, 1.6, 'liso', ROJO);
  cuad([4.35, 2.94, 0.25], [11.6, 2.94, 0.25], [11.6, 2.94, 1.6], [4.35, 2.94, 1.6], 'liso', SOF);
  // recessed glazed entrance
  pano('frente', 4.35, 4.7, 0.25, 2.94, 1.58, 'liso', 0x8f2027);
  ventana('frente', 4.7, 6.1, 0.27, 2.45, 1.6, {vidrio: 0x232b30, marco: NEGRO, grosor: 0.06});
  ventana('frente', 6.1, 7.4, 0.27, 2.45, 1.6, {vidrio: VID2, marco: NEGRO, grosor: 0.06});
  ventana('frente', 4.7, 7.4, 2.45, 2.92, 1.6, {vidrio: VID2, marco: NEGRO, grosor: 0.05, nx: 2});
  // notices on the door
  pano('frente', 6.3, 6.65, 1.1, 1.6, 1.545, 'liso', 0x2869b5);
  pano('frente', 6.75, 7.05, 1.2, 1.5, 1.545, 'liso', 0xe8e6df);
  pano('frente', 6.35, 6.6, 1.8, 2.05, 1.545, 'liso', 0xe8e6df);
  pano('frente', 6.8, 7.1, 0.7, 1.0, 1.545, 'liso', 0xd9b63c);
  // grey horizontal cladding
  caja(7.4, 9.6, 0.25, 2.95, 0.7, 1.6, 'liso', 0x6b6d70);
  for (let i = 1; i < 9; i++) pano('frente', 7.4, 9.6, 0.25 + i * 0.3, 0.275 + i * 0.3, 0.692, 'liso', 0x45474a);
  caja(7.3, 9.6, 0.25, 0.5, 0.4, 0.7, 'concreto', 0xb0aca6);
  // dark metal door, right
  caja(9.6, 11.6, 0.25, 2.95, 1.0, 1.6, 'metal', 0x292b2e);
  for (let i = 0; i < 10; i++) caja(9.65 + i * 0.195, 9.7 + i * 0.195, 0.3, 2.9, 0.96, 1.0, 'metal', 0x3b3e42);

  // access ramp and handrail
  inclinado(4.35, 7.4, 0.01, -1.35, 0.25, 0, 'concreto', 0xaaa69f);
  cuad([4.35, 0, -1.35], [4.35, 0, 0], [4.35, 0.25, 0], [4.35, 0.01, -1.35], 'concreto', 0x9c9891);
  cuad([7.4, 0, -1.35], [7.4, 0, 0], [7.4, 0.25, 0], [7.4, 0.01, -1.35], 'concreto', 0x9c9891);
  caja(4.37, 4.42, 0, 1.05, -1.3, -1.25, 'metal', 0x9b9da0);
  caja(4.37, 4.42, 0.2, 1.05, 0.1, 0.15, 'metal', 0x9b9da0);
  caja(4.37, 4.42, 1.0, 1.05, -1.3, 0.15, 'metal', 0x9b9da0);
  caja(4.37, 4.42, 0.6, 0.63, -1.3, 0.15, 'metal', 0x9b9da0);

  // ---------- SIGN BAND ----------
  caja(1.7, 11.6, 3.1, 5, 0.85, 1.6, 'liso', 0xc23a2c);
  const grad = [0xf0b04a, 0xeda045, 0xe98d3e, 0xe47938, 0xdd6532];
  for (let i = 0; i < 5; i++) pano('frente', 1.7, 11.6, 3.15 + i * 0.32, 3.47 + i * 0.32, 0.84, 'liso', grad[i]);
  // white central panel with chamfered corners
  const s0 = 3.6, s1 = 9.95, t0 = 3.27, t1 = 4.65, sz = 0.825, r = 0.13;
  pano('frente', s0 + r, s1 - r, t0, t1, sz, 'liso', CREMA);
  cuad([s0, t0 + r, sz], [s0 + r, t0, sz], [s0 + r, t1, sz], [s0, t1 - r, sz], 'liso', CREMA);
  cuad([s1 - r, t0, sz], [s1, t0 + r, sz], [s1, t1 - r, sz], [s1 - r, t1, sz], 'liso', CREMA);
  // barcode logo
  const anchos = [0.05, 0.02, 0.07, 0.03, 0.03, 0.08, 0.02, 0.05, 0.03, 0.07, 0.02, 0.05, 0.03, 0.06];
  const tintas = [0x34383b, 0x34383b, 0xb66a3c, 0x34383b, 0x4d7f9e, 0x34383b, 0x34383b];
  let bxx = 3.82;
  for (let i = 0; i < anchos.length; i++) {
    pano('frente', bxx, bxx + anchos[i], 3.58, 4.5, 0.812, 'liso', tintas[i % 7]);
    bxx += anchos[i] + 0.05;
  }
  aviso('frente', 3.8, 5.2, 3.34, 3.52, 0.812, 'DISTRIBUCIONES', {fondo: CREMA, tinta: 0x333333});
  // blue drop line behind the red lettering
  aviso('frente', 5.35, 9.8, 3.4, 4.55, 0.812, 'EL MAYORISTA', {fondo: CREMA, tinta: 0xdf4f38});
  pano('frente', 5.55, 9.6, 3.36, 3.41, 0.806, 'liso', 0x3c8fc4);
  // brand plates
  aviso('frente', 1.85, 3.42, 4.02, 4.6, 0.825, 'Cristar', {fondo: 0xf0a65a, tinta: 0xffffff});
  pano('frente', 1.85, 3.42, 3.29, 3.86, 0.83, 'liso', 0xf4f1e6);
  aviso('frente', 1.9, 3.37, 3.34, 3.81, 0.815, 'RIMAX', {fondo: 0xf2d92e, tinta: 0x1c3f7c});
  aviso('frente', 10.1, 11.45, 4.02, 4.6, 0.825, 'imusa', {fondo: 0xe58a35, tinta: 0xffffff});
  pano('frente', 10.1, 11.45, 3.29, 3.86, 0.83, 'liso', 0xf4f1e6);
  aviso('frente', 10.14, 11.41, 3.33, 3.82, 0.815, 'corona', {fondo: 0x2f83c2, tinta: 0xffffff});
  // ceiling light
  caja(6.6, 6.9, 4.9, 4.98, 0.3, 0.6, 'metal', 0xe4e1da);

  // ---------- ROOF OF THE FRONT BLOCK ----------
  techo(0.25, 12.65, 0.5, 28.8, 11.72, 'concreto', 0x77756f);
  caja(0.05, 0.25, 11.7, 12.15, 0.5, 29, 'concreto', LADO);
  caja(12.65, 12.85, 11.7, 12.15, 0.5, 29, 'concreto', LADO);
  caja(0.25, 12.65, 11.7, 12.15, 28.8, 29, 'concreto', LADO);
  for (const z of [7, 12, 17]) caja(5.2, 7.7, 11.7, 11.95, z, z + 1.6, 'vidrio', 0x90a4ad);
  caja(8.8, 12, 11.7, 13.1, 22, 26, 'concreto', 0x969490);
  caja(1.6, 2.8, 11.7, 12.6, 23, 24.2, 'metal', 0x9da1a3);

  // ---------- REAR WAREHOUSE (inferred) ----------
  const zf = 45.25, rc = 0x8b9294;
  caja(0.05, 12.85, 0, 7, 29, zf, 'concreto', 0x929090);
  cuad([0.05, 7, 29], [0.05, 7, zf], [6.45, 8.2, zf], [6.45, 8.2, 29], 'metal', rc);
  cuad([12.85, 7, 29], [12.85, 7, zf], [6.45, 8.2, zf], [6.45, 8.2, 29], 'metal', rc);
  cuad([0.05, 7, zf], [6.45, 7, zf], [12.85, 7, zf], [6.45, 8.2, zf], 'concreto', 0x929090);

  // rear elevations
  rejilla(0.8, 12.1, 4.4, 6.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, zf, {vidrio: VID, marco: 0x3a3d40, nx: 3});
  }, {margenX: 0.35, margenY: 0.1});
  pano('fondo', 4.6, 8.3, 0, 3.4, zf + 0.02, 'metal', 0x6d7276);
  for (let i = 1; i < 11; i++) pano('fondo', 4.6, 8.3, i * 0.3, i * 0.3 + 0.03, zf + 0.03, 'metal', 0x515559);
  pano('fondo', 10, 11, 0, 2.2, zf + 0.02, 'metal', 0x4c5054);
  rejilla(0.8, 12.1, 9.1, 10.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 29, {vidrio: VID, marco: 0x3a3d40, nx: 2});
  }, {margenX: 0.4, margenY: 0.1});
}
