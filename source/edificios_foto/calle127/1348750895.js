export const medidas = { ancho: 112.1, fondo: 42.5, alto: 32.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xa8724f, L2 = 0xa06a49, L3 = 0xb07a56, G = 0x68707f, GR = 0x85817a;
  const MARCO = 0x3c3f44, COP = 0x8d6248;
  const Y0 = 5.2, H = 2.85, ZB = 14.5, W = 1.5;
  const VID = [0x39434d, 0x8e989c, 0x46525c, 0xa9afae, 0x303942, 0x5d6972, 0x7e898e];
  const vid = (i, j) => VID[(i * 5 + j * 3 + ((i * j) % 4)) % 7];
  const T8 = 28.6, T7 = 25.75;

  // ---- main volumes ----
  caja(0, 78.3, 0, T8 - 0.5, W, ZB, 'ladrillo', L);
  caja(78.3, 109.5, 0, T7 - 0.5, W, ZB, 'ladrillo', L);
  techo(0.3, 78, W + 0.3, ZB - 0.3, T8 - 0.47, 'concreto', GR);
  techo(78.4, 105.4, W + 0.3, ZB - 0.3, T7 - 0.47, 'concreto', GR);
  // parapets
  caja(0, 78.3, T8 - 0.5, T8, W, W + 0.3, 'ladrillo', L);
  caja(0, 78.3, T8 - 0.5, T8, ZB - 0.3, ZB, 'ladrillo', L);
  caja(0, 0.3, T8 - 0.5, T8, W + 0.3, ZB - 0.3, 'ladrillo', L);
  caja(78, 78.3, T8 - 0.5, T8, W + 0.3, ZB - 0.3, 'ladrillo', L);
  caja(78.3, 105.5, T7 - 0.5, T7, W, W + 0.3, 'ladrillo', L);
  caja(78.3, 105.5, T7 - 0.5, T7, ZB - 0.3, ZB, 'ladrillo', L);
  // blind brick base, flush with the piers
  caja(0, 109.5, 0, 5, 0.3, W, 'ladrillo', L3);

  // ---- projecting brick piers ----
  const piers = [
    [3.0, 6.3, T8 + 0.1], [14.2, 17.1, T8 + 0.1], [30, 33, T8 + 0.1],
    [37.3, 40.3, T8 + 0.1], [52, 55.2, T8 + 0.1], [75.6, 78.3, T8 + 0.1],
    [94.4, 96.8, T7 + 0.1]
  ];
  for (const [a, b, t] of piers) {
    caja(a, b, 5, t, 0.3, 3.2, 'ladrillo', L2);
    caja(a, b, t, t + 0.08, 0.3, 3.2, 'concreto', COP);
  }
  // shallow projection between the last pier and the end block
  caja(96.8, 105.5, 5, T7, 0.9, W, 'ladrillo', L);
  // brick jamb beside the dark bay
  caja(57.6, 58.6, 5, T8, 0.9, W, 'ladrillo', L);

  // ---- stair / lift towers rising above the roof ----
  const towers = [[21, 26, 31], [44, 48.7, 31], [63.4, 68.8, 31], [84.4, 89.7, 29]];
  for (const [a, b, t] of towers) {
    caja(a, b, 0, t, 0, 7.5, 'ladrillo', L);
    caja(a, b, t, t + 0.1, 0, 7.5, 'concreto', COP);
  }
  // raised roof volume over the first apartment group
  caja(9.3, 12.6, T8 - 0.5, 30, 2.2, 7, 'ladrillo', L);

  // ---- right end block with chamfered corner ----
  const TE = 27;
  caja(105.5, 109.5, 5, TE, 0.3, ZB, 'ladrillo', L);
  caja(109.5, 112.1, 0, TE, 3.5, ZB, 'ladrillo', L2);
  cuad([109.5, 0, 0.3], [112.1, 0, 3.5], [112.1, TE, 3.5], [109.5, TE, 0.3], 'ladrillo', L2);
  cuad([109.5, TE, 0.3], [112.1, TE, 3.5], [110.8, TE, 3.5], [109.5, TE, 3.5], 'concreto', GR);
  techo(105.6, 112, 3.5, ZB - 0.1, TE + 0.03, 'concreto', GR);

  // ---- grey panel strips: a0, a1, floors, wall plane, projection, top ----
  const strips = [
    [9.7, 11.4, 8, W, 0.12, T8], [17.1, 18.3, 8, W, 0.12, T8],
    [28.8, 30, 8, W, 0.12, T8], [40.3, 41.3, 8, W, 0.12, T8],
    [51, 52, 8, W, 0.12, T8], [58.9, 60.3, 8, W, 0.12, T8],
    [65.4, 67, 8, 0, 0.1, 30.9], [73.4, 75.6, 8, W, 0.7, T8],
    [78.3, 80.5, 7, W, 0.35, T7], [86.8, 88.4, 7, 0, 0.1, 28.9],
    [93.4, 94.4, 7, W, 0.12, T7], [97.7, 100.1, 7, 0.9, 0.35, T7],
    [100.8, 102.3, 7, 0.9, 0.12, T7]
  ];
  strips.forEach(([a, b, n, p, s, t], i) => {
    caja(a, b, 5.05, t - 0.05, p - s, p, 'liso', G);
    for (let j = 0; j < n; j++) {
      const y = Y0 + j * H + 0.95;
      if (b - a > 1.45) {
        ventana('frente', a + 0.12, b - 0.12, y, y + 1.35, p - s,
          {vidrio: vid(i + 3, j), marco: MARCO, grosor: 0.06});
      } else {
        pano('frente', a + 0.1, b - 0.1, y, y + 1.35, p - s - 0.02, 'vidrio', vid(i + 3, j));
      }
    }
  });
  // extra glazing at the tops of the two grey tower strips
  ventana('frente', 65.52, 66.88, 28.95, 30.3, -0.1, {vidrio: 0x46525c, marco: MARCO, grosor: 0.06});
  ventana('frente', 86.92, 88.28, 26.1, 27.45, -0.1, {vidrio: 0x46525c, marco: MARCO, grosor: 0.06});

  // ---- apartment windows: a0, a1, floors, plane, mullions ----
  const wins = [
    [0.7, 2.8, 8, W, 2], [6.7, 9.2, 8, W, 2], [12.1, 13.9, 8, W, 2],
    [18.4, 20.8, 8, W, 2], [26.2, 28.7, 8, W, 2], [33.3, 37.0, 8, W, 3],
    [41.4, 43.8, 8, W, 2], [48.9, 50.9, 8, W, 2], [55.4, 57.3, 8, W, 2],
    [60.4, 63.2, 8, W, 2], [69.4, 71.6, 8, W, 2], [81.9, 84.1, 7, W, 2],
    [90.3, 93.3, 7, W, 2], [102.8, 104.6, 7, 0.9, 2], [106.3, 108.4, 7, 0.3, 2]
  ];
  wins.forEach(([a, b, n, p, nx], i) => {
    for (let j = 0; j < n; j++) {
      const y = Y0 + j * H + 0.95;
      ventana('frente', a, b, y, y + 1.35, p,
        {vidrio: i === 9 ? 0x343d46 : vid(i, j), marco: MARCO, grosor: 0.06, nx});
    }
  });
  // grey spandrels of the dark bay
  for (let j = 0; j < 8; j++) {
    const y = Y0 + j * H;
    pano('frente', 60.4, 63.2, y + 0.3, y + 0.88, W - 0.03, 'liso', G);
  }

  // square stair windows, offset half a storey
  for (const [a, b] of [[22.9, 24.4], [46.0, 47.5]]) {
    for (let j = 0; j < 8; j++) {
      const y = Y0 + j * H + 2.55;
      ventana('frente', a, b, y, y + 1.4, 0,
        {vidrio: 0x434d58, marco: 0x33363b, nx: 2, ny: 2, grosor: 0.06});
    }
  }

  // ---- base openings ----
  ventana('frente', 0.5, 5.4, 3.0, 4.1, 0.3, {vidrio: 0x23292e, marco: MARCO, nx: 5});
  ventana('frente', 6.2, 9.6, 3.3, 4.1, 0.3, {vidrio: 0x23292e, marco: MARCO, nx: 3});
  caja(72.4, 74.2, 0, 2.6, 0.2, 0.3, 'metal', 0x3a3030);
  ventana('frente', 72.6, 74.0, 1.1, 2.4, 0.2, {vidrio: 0x2b3138, marco: MARCO, nx: 2});

  // ---- left side ----
  for (let j = 0; j < 8; j++) {
    const y = Y0 + j * H + 0.95;
    ventana('izq', 4.0, 5.6, y, y + 1.35, 0, {vidrio: vid(2, j), marco: MARCO});
    ventana('izq', 9.6, 11.4, y, y + 1.35, 0, {vidrio: vid(4, j), marco: MARCO});
  }
  // ---- right side ----
  for (let j = 0; j < 7; j++) {
    const y = Y0 + j * H + 0.95;
    ventana('der', 5.4, 7.0, y, y + 1.35, 112.1, {vidrio: vid(3, j), marco: MARCO});
    ventana('der', 10.2, 12.0, y, y + 1.35, 112.1, {vidrio: vid(6, j), marco: MARCO});
  }

  // ---- back: same rhythm, simplified (bay 6 is covered by the rear wing) ----
  for (let i = 0; i < 14; i++) {
    if (i === 6) continue;
    const a = 2.6 + i * 7.9;
    const n = a > 77 ? 7 : 8;
    for (let j = 0; j < n; j++) {
      const y = Y0 + j * H + 0.95;
      ventana('fondo', a, a + 2.6, y, y + 1.35, ZB, {vidrio: vid(i, j), marco: MARCO});
    }
    if (i % 2 === 0) {
      const t = n === 8 ? T8 : T7;
      caja(a + 3.9, a + 6.4, 0, t, ZB, ZB + 0.8, 'ladrillo', L2);
    }
  }
  for (let i = 0; i < 4; i++) {
    const a = 14.8 + i * 23.7;
    pano('fondo', a, a + 2.2, 0, 2.6, ZB + 0.03, 'metal', 0x3d3d40);
  }

  // ---- rear wing, hidden from the street, reaching the back of the lot ----
  const AX0 = 45.5, AX1 = 57, AZ = 42.4;
  caja(AX0, AX1, 0, T7 - 0.5, ZB, AZ, 'ladrillo', L);
  techo(AX0 + 0.3, AX1 - 0.3, ZB, AZ - 0.3, T7 - 0.47, 'concreto', GR);
  caja(AX0, AX0 + 0.3, T7 - 0.5, T7, ZB, AZ, 'ladrillo', L);
  caja(AX1 - 0.3, AX1, T7 - 0.5, T7, ZB, AZ, 'ladrillo', L);
  caja(AX0 + 0.3, AX1 - 0.3, T7 - 0.5, T7, AZ - 0.3, AZ, 'ladrillo', L);
  // light windows: frame panel plus glass pane
  const hueco = (cara, a, b, y, p, s, c) => {
    pano(cara, a - 0.07, b + 0.07, y - 0.07, y + 1.42, p + s * 0.02, 'liso', MARCO);
    pano(cara, a, b, y, y + 1.35, p + s * 0.04, 'vidrio', c);
  };
  for (let j = 0; j < 7; j++) {
    const y = Y0 + j * H + 0.95;
    for (let k = 0; k < 5; k++) {
      const z = 17 + k * 5;
      hueco('izq', z, z + 2.4, y, AX0, -1, vid(k, j));
      hueco('der', z, z + 2.4, y, AX1, 1, vid(k + 2, j));
    }
    hueco('fondo', AX0 + 1.6, AX0 + 4.2, y, AZ, 1, vid(1, j));
    hueco('fondo', AX1 - 4.2, AX1 - 1.6, y, AZ, 1, vid(5, j));
  }
  pano('fondo', 50.2, 52.3, 0, 2.6, AZ + 0.03, 'metal', 0x3d3d40);

  // ---- roof details: chimneys, machine rooms, antennas ----
  const chim = (x, z, y, t) => {
    caja(x, x + 1.7, y, t - 0.4, z, z + 1.1, 'ladrillo', L2);
    caja(x + 0.15, x + 1.55, t - 0.4, t - 0.15, z + 0.15, z + 0.95, 'liso', 0x2c2a29);
    caja(x - 0.1, x + 1.8, t - 0.15, t, z - 0.1, z + 1.2, 'concreto', 0x6f6257);
  };
  chim(4.2, 3.4, T8 - 0.5, 30);
  chim(24.1, 5.2, 31, 31.8);
  chim(46.8, 5.2, 31, 31.8);
  chim(85, 4, 29, 29.8);
  caja(33, 38, T8 - 0.5, 30, 9, 12.5, 'ladrillo', L2);
  caja(68, 72, T8 - 0.5, 30, 9, 12.5, 'ladrillo', L2);
  caja(106.4, 109.4, TE, 27.9, 6, 9, 'ladrillo', L2);
  for (const [x, z, t] of [[106.6, 4.4, 30.2], [108.7, 4.4, 32.4], [109.3, 4.9, 31.8]]) {
    caja(x, x + 0.12, TE, t, z, z + 0.12, 'metal', 0x8a8d90);
    caja(x - 0.12, x + 0.24, t - 1.7, t - 0.2, z - 0.15, z, 'liso', 0xc9cbcc);
  }
  caja(108.7, 109.42, 29, 29.1, 4.4, 5.02, 'metal', 0x8a8d90);
}
