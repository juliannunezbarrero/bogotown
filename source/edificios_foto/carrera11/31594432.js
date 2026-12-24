export const medidas = { ancho: 38.5, fondo: 11.8, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x7f848b, BANDA = 0x6b7077, BLANCO = 0xe6e7e6, LADR = 0x6e4a40, LADR2 = 0x8a5646;
  const PIZ = 0x59606a, VID = 0x3a464f, OSC = 0x24272a, LOSA = 0x8d8f90;
  const PISOS = [5.05, 7.7, 10.35];
  const POD = 1.3, S = 4.1, T = 13.1;

  // ---------- raised brick terrace and steps ----------
  caja(0, 11.6, 0, POD, -1.5, 11.7, 'ladrillo', LADR);
  caja(20.4, 38.5, 0, POD, -1.5, 11.7, 'ladrillo', LADR);
  caja(11.6, 20.4, 0, POD, 0.3, 9.5, 'ladrillo', LADR);
  for (const [a, b] of [[0, 11.6], [20.4, 38.5]]) {
    caja(a, b, POD, 1.5, -1.5, -1.2, 'ladrillo', LADR2);
    techo(a, b, -1.2, 1.0, POD + 0.01, 'concreto', 0x86766c);
  }
  techo(11.6, 20.4, 0.65, 2.0, POD + 0.01, 'concreto', 0x86766c);
  for (let i = 0; i < 6; i++) {
    const h = POD / 7;
    caja(11.6, 20.4, i * h, (i + 1) * h, -1.5 + i * 0.3, 0.3, 'ladrillo', i % 2 ? LADR2 : 0x7c4e40);
  }
  // stair handrail
  caja(14.5, 14.55, 0.18, 1.1, -1.4, -1.35, 'metal', OSC);
  caja(14.5, 14.55, 1.3, 2.2, 0.35, 0.4, 'metal', OSC);
  cuad([14.525, 1.04, -1.4], [14.525, 1.1, -1.4], [14.525, 2.2, 0.4], [14.525, 2.14, 0.4], 'metal', OSC);
  cuad([14.525, 0.6, -1.4], [14.525, 0.64, -1.4], [14.525, 1.74, 0.4], [14.525, 1.7, 0.4], 'metal', OSC);

  // ---------- main volumes ----------
  caja(0.3, 10.2, POD, S, 1.0, 11.6, 'ladrillo', LADR);
  caja(21.3, 38.2, POD, S, 1.0, 11.6, 'ladrillo', LADR);
  caja(11.6, 19.8, POD, S, 2.0, 9.5, 'ladrillo', LADR);
  caja(0.12, 10.2, S, T, 0, 11.7, 'concreto', GRIS);
  caja(21.3, 38.38, S, T, 0, 11.7, 'concreto', GRIS);
  caja(11.6, 19.8, S, T, 0.6, 9.5, 'concreto', GRIS);
  // brick slots between the blocks
  caja(10.2, 11.6, POD, 15.0, 1.4, 9.5, 'ladrillo', LADR);
  caja(19.8, 21.3, POD, 15.0, 1.4, 9.5, 'ladrillo', LADR);
  caja(10.2, 11.6, 15.0, 15.12, 1.32, 9.5, 'concreto', LOSA);
  caja(19.8, 21.3, 15.0, 15.12, 1.32, 9.5, 'concreto', LOSA);

  // slab bands and copings
  for (const [a, b, z, f] of [[0.04, 10.24, -0.08, 11.76], [21.26, 38.46, -0.08, 11.76], [11.56, 19.84, 0.52, 9.55]]) {
    caja(a, b, S - 0.04, S + 0.32, z, f, 'liso', BANDA);
    caja(a, b, T, T + 0.13, z, f, 'liso', 0xa5a9ad);
  }

  // ---------- typical windows ----------
  const vent = (cara, a0, a1, y0, p) => {
    const y1 = y0 + 1.8;
    ventana(cara, a0, a1, y0, y0 + 0.55, p, {vidrio: VID, marco: BLANCO});
    ventana(cara, a0, a1, y0 + 0.55, y1, p, {vidrio: VID, marco: BLANCO});
    if (cara === 'frente') {
      for (const m of [a0 + 0.6, a1 - 0.6])
        caja(m - 0.035, m + 0.035, y0 + 0.6, y1 - 0.05, p - 0.06, p, 'liso', BLANCO);
      caja(a0 - 0.1, a1 + 0.1, y0 - 0.14, y0, p - 0.16, p, 'liso', BLANCO);
      caja(a0 - 0.1, a1 + 0.1, y1, y1 + 0.08, p - 0.1, p, 'liso', BANDA);
    }
  };
  for (const y of PISOS) {
    // left wing: corner window and main window
    ventana('frente', 0.2, 1.35, y + 0.2, y + 1.7, 0, {vidrio: VID, marco: BLANCO});
    caja(0.12, 1.45, y + 0.07, y + 0.2, -0.14, 0, 'liso', BLANCO);
    ventana('izq', 0.1, 1.5, y + 0.2, y + 1.7, 0.12, {vidrio: VID, marco: BLANCO});
    vent('frente', 4.65, 8.35, y, 0);
    // centre: one wide window
    ventana('frente', 12.5, 18.9, y, y + 1.75, 0.6, {vidrio: VID, marco: BLANCO, grosor: 0.09});
    for (const m of [13.15, 18.25])
      caja(m - 0.04, m + 0.04, y + 0.05, y + 1.7, 0.53, 0.6, 'liso', BLANCO);
    caja(12.4, 19.0, y - 0.15, y, 0.42, 0.6, 'liso', BLANCO);
    // right wing
    vent('frente', 23.0, 26.4, y, 0);
    vent('frente', 29.7, 32.95, y, 0);
    // side faces
    vent('izq', 4.6, 6.6, y, 0.12);
    vent('der', 1.2, 3.4, y, 38.38);
    vent('der', 6.6, 8.8, y, 38.38);
    // back
    for (const [a, b] of [[1.6, 4.0], [6.0, 8.4], [23.0, 25.6], [28.2, 30.8], [33.6, 36.2]])
      vent('fondo', a, b, y, 11.7);
    vent('fondo', 13.0, 14.8, y, 9.5);
    vent('fondo', 16.6, 18.4, y, 9.5);
  }
  // vertical strips: slim glass alternating with white panels
  const tira = (a0, a1, p) => {
    caja(a0, a1, S + 0.35, 12.3, p - 0.06, p, 'liso', BLANCO);
    for (const y of PISOS)
      ventana('frente', a0, a1, y + 0.3, y + 1.8, p - 0.06, {vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.04});
  };
  tira(10.22, 10.75, 1.4);
  tira(20.6, 21.15, 1.4);
  tira(36.4, 37.1, 0);

  // ---------- ground floor, left shop ----------
  const G = 1.0;
  ventana('frente', 0.8, 3.3, 1.55, 3.4, G, {vidrio: 0x59656a, marco: BLANCO, nx: 2});
  for (let i = 1; i < 13; i++) {
    const x = 0.8 + i * 0.13;
    caja(x - 0.012, x + 0.012, 1.6, 3.35, G - 0.09, G - 0.05, 'metal', BLANCO);
  }
  for (const y of [2.0, 2.5, 3.0]) caja(0.8, 2.5, y, y + 0.03, G - 0.1, G - 0.05, 'metal', BLANCO);
  caja(0.75, 3.4, 3.45, 3.92, G - 0.12, G, 'liso', 0x1d4a30);
  aviso('frente', 0.75, 3.4, 3.45, 3.92, G - 0.13, 'TIENDA NATURISTA', {fondo: 0x1d4a30, tinta: 0xe8efe4});
  caja(3.45, 4.2, 2.2, 3.4, G - 0.06, G, 'liso', 0x1f7a3e);
  aviso('frente', 3.45, 4.2, 2.2, 3.4, G - 0.07, 'TIENDA NATURISTA', {fondo: 0x1f7a3e, tinta: 0xffffff});
  ventana('frente', 4.3, 5.25, 1.32, 3.85, G, {vidrio: 0x20272a, marco: OSC, ny: 2});
  ventana('frente', 5.35, 9.5, 1.5, 3.85, G, {vidrio: 0x9fb0b2, marco: 0x4a3c34, grosor: 0.1});
  pano('frente', 5.5, 9.35, 1.62, 3.35, G - 0.03, 'liso', 0xbcc7c6);

  // ---------- ground floor, entrance ----------
  const E = 2.0;
  ventana('frente', 11.75, 14.65, 1.75, 3.3, E, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('frente', 17.15, 19.7, 1.75, 3.3, E, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('frente', 11.75, 19.7, 3.35, 3.95, E, {vidrio: 0x4b565b, marco: BLANCO, nx: 4});
  caja(14.7, 17.1, POD, 3.35, E - 0.1, E, 'liso', BLANCO);
  for (const a of [14.82, 15.94]) {
    ventana('frente', a, a + 1.04, 1.38, 3.25, E - 0.1, {vidrio: 0x66757a, marco: BLANCO, grosor: 0.15});
  }
  caja(15.8, 15.83, 2.0, 2.6, E - 0.22, E - 0.1, 'metal', 0x9a9a9a);
  caja(15.97, 16.0, 2.0, 2.6, E - 0.22, E - 0.1, 'metal', 0x9a9a9a);
  // brick planters flanking the door
  caja(11.75, 14.4, POD, 1.72, 1.45, E, 'ladrillo', LADR2);
  caja(17.4, 19.7, POD, 1.72, 1.45, E, 'ladrillo', LADR2);
  techo(11.83, 14.32, 1.52, 1.95, 1.73, 'concreto', 0x3e4a2c);
  techo(17.48, 19.62, 1.52, 1.95, 1.73, 'concreto', 0x3e4a2c);

  // ---------- ground floor, right shops ----------
  caja(21.75, 27.0, 3.5, 3.95, G - 0.14, G, 'liso', 0x17181a);
  aviso('frente', 22.9, 25.4, 3.52, 3.93, G - 0.15, 'ILUMINADAS', {fondo: 0x17181a, tinta: 0xffffff});
  ventana('frente', 21.75, 23.2, 1.4, 3.5, G, {vidrio: 0x2a3034, marco: 0x17181a});
  for (let i = 0; i < 7; i++)
    pano('frente', 21.95, 22.95, 1.7 + i * 0.24, 1.82 + i * 0.24, G - 0.03, 'liso', 0xc9cdce);
  ventana('frente', 23.2, 25.8, 1.4, 3.5, G, {vidrio: 0x46545a, marco: 0x17181a});
  pano('frente', 23.6, 24.4, 2.1, 3.2, G - 0.03, 'liso', 0xb9b0aa);
  pano('frente', 24.6, 25.6, 1.55, 1.95, G - 0.03, 'liso', 0xc3282a);
  ventana('frente', 25.8, 27.0, 1.32, 3.5, G, {vidrio: 0x2a3034, marco: 0x17181a, nx: 2});
  aviso('frente', 25.95, 26.85, 2.85, 3.2, G - 0.08, 'BOLSOS', {fondo: 0x17181a, tinta: 0xffffff});

  ventana('frente', 28.6, 29.6, 1.32, 3.5, G, {vidrio: VID, marco: BLANCO});
  ventana('frente', 29.7, 37.1, 1.6, 3.3, G, {vidrio: 0x55636a, marco: BLANCO, nx: 2, grosor: 0.1});
  ventana('frente', 28.6, 37.1, 3.4, 3.95, G, {vidrio: 0x8a9290, marco: 0xc9c8c0, nx: 6});
  for (let i = 0; i < 3; i++) {
    const a = 29.95 + i * 0.82;
    pano('frente', a, a + 0.7, 1.9, 3.1, G - 0.03, 'liso', 0xdc9a35);
    pano('frente', a + 0.1, a + 0.6, 2.05, 2.4, G - 0.04, 'liso', 0x9a4a28);
    pano('frente', a + 0.1, a + 0.6, 2.6, 2.95, G - 0.04, 'liso', 0xe9d9b0);
  }
  for (let i = 0; i < 4; i++)
    pano('frente', 33.9 + i * 0.75, 34.52 + i * 0.75, 1.75, 2.35, G - 0.03, 'liso', 0x8fb52e);
  caja(37.95, 38.3, POD, S, 0.7, 1.1, 'liso', BLANCO);

  // side and back openings of the ground floor
  ventana('der', 2.0, 5.2, 1.7, 3.5, 38.2, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('der', 7.0, 9.4, 1.7, 3.5, 38.2, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('izq', 2.2, 4.2, 2.0, 3.4, 0.3, {vidrio: VID, marco: BLANCO, nx: 2});
  for (const a of [2.0, 6.4, 23.4, 28.4, 33.6])
    ventana('fondo', a, a + 2.0, 2.1, 3.4, 11.6, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 15.0, 16.4, 1.32, 3.5, 9.5, {vidrio: VID, marco: BLANCO, nx: 2});

  // ---------- slate mansard attic ----------
  const B = T + 0.13, M = 15.9, D = 1.2;
  const mansarda = (x0, x1, z0, z1) => {
    const zi = z0 + D, ym = (B + M) / 2, zm = z0 + D / 2;
    cuad([x0, B, z0], [x1, B, z0], [x1, M, zi], [x0, M, zi], 'concreto', PIZ);
    for (const x of [x0, x1])
      cuad([x, B, z0], [x, B, zi], [x, M, zi], [x, ym, zm], 'concreto', PIZ);
    caja(x0, x1, B, M, zi, z1, 'concreto', PIZ);
    // slate courses
    for (let i = 1; i < 9; i++) {
      const t = i / 9, y = B + (M - B) * t, z = z0 + D * t;
      cuad([x0, y, z - 0.015], [x1, y, z - 0.015], [x1, y + 0.03, z - 0.003], [x0, y + 0.03, z - 0.003], 'liso', 0x454b54);
    }
    caja(x0, x1, M, M + 0.12, zi - 0.08, z1, 'liso', LOSA);
  };
  mansarda(2.1, 10.2, 0.25, 11.4);
  mansarda(11.6, 19.8, 0.85, 9.3);
  mansarda(21.3, 36.4, 0.25, 11.4);

  // low attic ends with band windows
  for (const [a, b, c, x] of [[0.35, 2.1, 'izq', 0.35], [36.4, 38.15, 'der', 38.15]]) {
    caja(a, b, B, 14.75, 0.4, 11.4, 'concreto', GRIS);
    caja(a - 0.08, b, 14.75, 14.9, 0.3, 11.45, 'liso', 0xa5a9ad);
    ventana('frente', a + 0.1, b - 0.1, B + 0.1, 14.0, 0.4, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana(c, 1.0, 4.0, B + 0.1, 14.0, x, {vidrio: VID, marco: BLANCO, nx: 3});
    ventana(c, 6.0, 9.0, B + 0.1, 14.0, x, {vidrio: VID, marco: BLANCO, nx: 3});
  }

  // dormers
  const buhardilla = (a, b, z0) => {
    caja(a, b, B, 15.2, z0, z0 + 1.3, 'liso', GRIS);
    caja(a - 0.1, b + 0.1, 15.2, 15.32, z0 - 0.1, z0 + 1.3, 'liso', BLANCO);
    ventana('frente', a + 0.1, b - 0.1, B + 0.4, 15.05, z0, {vidrio: VID, marco: BLANCO, nx: 3});
  };
  buhardilla(13.2, 18.2, 0.9);
  buhardilla(23.2, 26.2, 0.35);
  buhardilla(29.8, 32.8, 0.35);

  // attic windows at the back
  for (const a of [3.4, 6.8, 23.4, 28.2, 33.0])
    ventana('fondo', a, a + 2.0, 13.9, 15.3, 11.4, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 14.2, 17.2, 13.9, 15.3, 9.3, {vidrio: VID, marco: BLANCO, nx: 3});

  // ---------- roof: stair and lift core, chimneys ----------
  const R = M + 0.12;
  caja(13.4, 19.2, R, 18.45, 4.2, 8.8, 'concreto', GRIS);
  caja(13.3, 19.3, 18.45, 18.6, 4.1, 8.9, 'liso', LOSA);
  ventana('frente', 14.2, 16.2, 16.8, 17.8, 4.2, {vidrio: VID, marco: BLANCO, nx: 2});
  caja(10.4, 11.4, 15.12, 17.2, 4.0, 5.4, 'ladrillo', LADR);
  caja(10.3, 11.5, 17.2, 17.32, 3.9, 5.5, 'concreto', LOSA);
  caja(20.0, 21.1, 15.12, 17.2, 4.0, 5.4, 'ladrillo', LADR);
  caja(19.9, 21.2, 17.2, 17.32, 3.9, 5.5, 'concreto', LOSA);
  caja(27.2, 28.4, R, 17.0, 5.5, 7.0, 'concreto', GRIS);
  caja(5.6, 6.6, R, 16.9, 5.5, 6.7, 'concreto', GRIS);
}
