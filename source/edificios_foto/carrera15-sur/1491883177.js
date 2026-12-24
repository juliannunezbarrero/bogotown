export const medidas = { ancho: 12, fondo: 27.1, alto: 18.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa9674f, WHITE = 0xd9d5ca, CONC = 0xb9b4a8, SIDE = 0xc4beb1;
  const GLASS = 0x5f6d70, FRAME = 0xc9cac6, DARK = 0x1d1c1e, METAL = 0x8d9092;
  const F = 0.2, R = 2.2, W = 11.9, TOP = 14.95;

  // ---------- MASSING ----------
  caja(0, W, 5.95, TOP, 0.35, 10.6, 'concreto', SIDE);
  caja(0, W, 0, 5.95, R, 10.6, 'concreto', SIDE);
  caja(0, 2.7, 0, TOP, 10.6, 11.35, 'concreto', SIDE);
  caja(2.8, 8.1, 0, TOP, 10.6, 15.9, 'concreto', SIDE);
  caja(0, W, 0, TOP, 15.9, 26.95, 'concreto', SIDE);

  // front skins: white bay on the left, brick on the right
  caja(0, 5.2, 5.95, TOP, F, 0.35, 'liso', WHITE);
  caja(5.2, W, 5.95, TOP, F, 0.35, 'ladrillo', BRICK);

  // ---------- THREE UPPER STOREYS ----------
  const sills = [7.0, 10.0, 13.0];
  const leftW = [[0.3, 0.72], [0.72, 3.1], [3.1, 3.5], [3.5, 3.88], [4.08, 4.42], [4.42, 5.12]];
  const rightW = [[6.2, 7.7], [7.7, 8.15], [8.15, 8.6], [9.0, 9.45], [9.45, 9.9], [9.9, 11.4]];
  for (let s = 0; s < 3; s++) {
    const y = sills[s], h = y + 1.68;
    // long projecting white balcony / planter band
    caja(0, 5.6, y - 0.95, y - 0.08, -0.6, F, 'liso', WHITE);
    caja(0, 5.63, y - 0.08, y, -0.64, F, 'concreto', 0x8f8a80);
    // brick strip below the band
    if (s > 0) caja(0.02, 5.2, y - 1.15, y - 0.95, 0.12, F, 'ladrillo', 0x8f5543);
    for (let k = 0; k < leftW.length; k++) {
      const w = leftW[k];
      ventana('frente', w[0], w[1], y, h, F, {
        vidrio: k === 1 ? 0x74807f : GLASS, marco: FRAME, grosor: 0.05, saliente: 0.05
      });
    }
    caja(3.88, 4.08, y, h, 0.08, F, 'liso', WHITE);
    caja(0, 0.25, y, h, 0.05, F, 'liso', WHITE);

    // brick bay: paired windows around a white pier
    for (let k = 0; k < rightW.length; k++) {
      const w = rightW[k];
      ventana('frente', w[0], w[1], y, h, F, {
        vidrio: k === 5 && s === 1 ? 0x71857f : (k === 0 && s === 0 ? 0x7d8383 : GLASS),
        marco: FRAME, grosor: 0.05, saliente: 0.05
      });
    }
    caja(8.6, 9.0, y - 0.02, h, 0.1, F, 'liso', WHITE);
    caja(6.1, 11.5, y - 0.12, y, 0.02, F, 'concreto', 0xcac5b9);
    // slab line at window heads
    caja(5.2, W, h, h + 0.13, 0.06, F, 'concreto', CONC);
  }
  // base slab edge of the brick bay
  caja(5.6, W, 5.9, 6.1, 0.0, 0.35, 'concreto', 0xcac5b9);

  // ---------- CROWN ----------
  caja(0, W, 14.8, TOP, -0.45, F, 'concreto', 0xcac5b9);
  caja(0, W, TOP, 16.0, -0.4, -0.1, 'ladrillo', BRICK);
  caja(0, W, 16.0, 16.08, -0.45, -0.06, 'concreto', 0x9b958a);
  caja(0, 0.2, 14.9, 16.0, -0.1, 10.6, 'ladrillo', BRICK);
  caja(W - 0.2, W, 14.9, 16.0, -0.1, 10.6, 'ladrillo', BRICK);
  baranda('frente', 0.05, W - 0.05, 16.08, -0.25, { alto: 0.7, color: 0x77797a, cada: 0.2 });
  techo(0.2, W - 0.2, -0.1, 10.6, TOP + 0.02, 'concreto', 0x8f8a82);

  // penthouse
  caja(0.2, W - 0.2, TOP, 17.45, 2.6, 10.4, 'liso', 0xd3d6d4);
  caja(0.15, W - 0.15, 17.45, 17.6, 2.4, 10.5, 'metal', 0xa9aeae);
  for (let i = 0; i < 4; i++) {
    ventana('frente', 0.4 + i * 1.08, 1.42 + i * 1.08, 15.1, 17.2, 2.6, { vidrio: 0x3b4446, marco: 0x4a4c4d });
  }
  rejilla(5.0, 11.6, 15.7, 17.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.6, { vidrio: 0x8fa3a8, marco: 0xe6e7e4, nx: 2 });
  }, { margenX: 0.08, margenY: 0.05 });
  // black awning over the left half of the terrace
  inclinado(0.1, 4.8, 17.05, 0.0, 17.55, 2.6, 'liso', 0x25262b);
  caja(0.1, 4.8, 16.93, 17.05, 0.0, 0.07, 'metal', 0x2b2c30);
  for (let i = 0; i < 5; i++) {
    const x = 0.12 + i * 1.15;
    caja(x, x + 0.06, TOP, 17.0, 0.0, 0.06, 'metal', 0x2b2c30);
  }
  // pale glazed lean-to roof beside it
  inclinado(4.95, 8.6, 16.95, 0.5, 17.55, 2.6, 'vidrio', 0x9fb1b5);
  caja(4.95, 8.6, 16.87, 16.95, 0.5, 0.58, 'metal', 0xd8dad8);
  for (let i = 0; i < 4; i++) {
    const x = 4.95 + i * 1.196;
    caja(x, x + 0.06, TOP, 16.9, 0.5, 0.56, 'metal', 0xd8dad8);
  }
  // chimney
  caja(3.0, 3.4, 17.5, 18.3, 3.0, 3.4, 'concreto', 0xb5b0a6);
  caja(2.94, 3.46, 18.3, 18.4, 2.94, 3.46, 'metal', 0x6f7071);

  // ---------- SERVIENTREGA, RAISED GROUND FLOOR ----------
  caja(0, 5.0, 2.6, 6.05, F, R, 'liso', WHITE);
  caja(0, 5.05, 2.5, 2.76, 0.08, R, 'ladrillo', 0x74452f);
  caja(0.25, 4.7, 3.15, 3.27, 0.06, F, 'concreto', 0xcac5b9);
  const sv = [[0.3, 1.65], [1.65, 2.95], [2.95, 3.75], [3.75, 4.2], [4.2, 4.65]];
  for (const w of sv) {
    ventana('frente', w[0], w[1], 3.27, 5.2, F, { vidrio: 0x5d706b, marco: 0xd5d7d3, grosor: 0.05 });
  }
  caja(0.28, 4.68, 5.2, 5.92, 0.0, F, 'liso', 0x1d7a45);
  aviso('frente', 0.3, 4.66, 5.22, 5.9, -0.02, 'servientrega', { fondo: 0x1d7a45, tinta: 0xe8f3ea });
  aviso('der', 0.5, 1.9, 5.2, 5.7, 5.02, 'L & J', { fondo: 0x17171a, tinta: 0xf0f0f0 });

  // garage and side entrance below, recessed
  caja(0, 0.3, 0, 2.6, F, R, 'liso', WHITE);
  caja(4.75, 5.0, 0, 2.6, F, R, 'concreto', 0x8c877e);
  pano('frente', 0.3, 4.75, 0, 2.5, R - 0.02, 'liso', DARK);
  for (let i = 0; i < 12; i++) {
    const x = 0.4 + i * 0.15;
    caja(x, x + 0.04, 0, 2.5, R - 0.1, R, 'metal', 0x3b3432);
  }
  caja(2.3, 2.45, 0, 1.1, 0.5, R, 'liso', 0xcfcac0);
  ventana('frente', 2.8, 4.4, 0.02, 2.35, R - 0.02, { vidrio: 0x30383a, marco: 0x55504b, nx: 2 });
  aviso('frente', 3.6, 4.2, 2.53, 2.73, 0.06, '54-42', { fondo: 0x5e3626, tinta: 0xf0ece2 });

  // ---------- RIGHT SHOPS: TERRACE, HALF-BASEMENT, STAIRS ----------
  caja(5.0, 8.6, 2.28, 2.46, F, R, 'concreto', 0xa39e94);
  caja(5.0, 8.6, 1.95, 2.46, 0.12, 0.28, 'liso', DARK);
  aviso('frente', 5.05, 6.5, 1.97, 2.44, 0.1, 'TOOGEEK', { fondo: 0x101014, tinta: 0xf2f2f2 });
  pano('frente', 6.5, 6.95, 1.97, 2.44, 0.1, 'liso', 0xe9e9e7);
  pano('frente', 6.95, 8.3, 2.05, 2.36, 0.1, 'liso', 0x2583b8);
  baranda('frente', 5.02, 8.55, 2.46, 0.26, { alto: 0.9, color: METAL, cada: 0.6 });

  // lower shop
  pano('frente', 5.0, 8.6, 0, 2.28, R - 0.02, 'liso', DARK);
  ventana('frente', 5.15, 6.9, 0.3, 2.1, R - 0.03, { vidrio: 0x2f3b42, marco: 0x3a3a3d, nx: 2 });
  ventana('frente', 7.0, 8.45, 0.02, 2.1, R - 0.03, { vidrio: 0x34393b, marco: 0x4a4644, nx: 2 });

  // upper shops
  pano('frente', 5.0, 11.6, 2.46, 5.95, R - 0.02, 'liso', 0x3a2b2b);
  ventana('frente', 5.15, 6.8, 2.5, 5.1, R - 0.03, { vidrio: 0x4b3a3d, marco: 0x7a2b2b, nx: 2 });
  ventana('frente', 6.85, 8.45, 2.5, 5.1, R - 0.03, { vidrio: 0x4d4344, marco: 0x7a2b2b, nx: 2 });
  aviso('frente', 5.1, 6.7, 5.25, 5.8, R - 0.05, 'L & J PELUQUERÍA', { fondo: 0x151517, tinta: 0xf0f0f0 });
  pano('frente', 6.8, 8.45, 5.25, 5.8, R - 0.05, 'liso', 0x7a2329);
  caja(8.55, 9.1, 2.4, 5.95, 1.75, R, 'liso', 0xe0ddd4);
  ventana('frente', 9.2, 10.5, 2.5, 5.1, R - 0.03, { vidrio: 0x53605c, marco: 0xb9bbb8 });
  ventana('frente', 10.5, 11.5, 2.5, 5.1, R - 0.03, { vidrio: 0x46504e, marco: 0xb9bbb8 });
  pano('frente', 9.2, 11.5, 5.25, 5.8, R - 0.05, 'liso', 0x1d5c40);
  pano('frente', 9.5, 11.2, 5.4, 5.65, R - 0.06, 'liso', 0xd9b93a);
  caja(11.6, W, 0, 6.0, 0.3, R, 'liso', WHITE);

  // frontal stairs up to the shop terrace
  for (let i = 0; i < 12; i++) {
    const z = -1.4 + i * 0.25;
    caja(8.6, 11.6, 0, (i + 1) * 0.205, z, i === 11 ? R : z + 0.25, 'concreto', i % 2 ? 0xa9a499 : 0xb3aea3);
  }
  for (const x of [8.65, 10.1, 11.5]) {
    for (const d of [0.5, 0.9]) {
      cuad([x, 0.2 + d, -1.3], [x, 2.46 + d, 1.45], [x, 2.52 + d, 1.45], [x, 0.26 + d, -1.3], 'metal', METAL);
      cuad([x, 0.26 + d, -1.3], [x, 2.52 + d, 1.45], [x + 0.05, 2.52 + d, 1.45], [x + 0.05, 0.26 + d, -1.3], 'metal', METAL);
    }
    for (const i of [0, 4, 8, 11]) {
      const z = -1.3 + i * 0.25, y = (i + 1) * 0.205;
      caja(x, x + 0.05, y - 0.05, y + 0.92, z, z + 0.05, 'metal', METAL);
    }
  }

  // ---------- COURTYARDS, BACK AND SIDES ----------
  for (let s = 0; s < 5; s++) {
    const y = 1.0 + s * 3.0;
    rejilla(0.5, 11.4, y, y + 1.6, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 26.95, { vidrio: GLASS, marco: FRAME, nx: 3 });
    }, { margenX: 0.25, margenY: 0 });
    pano('fondo', 0, W, y + 1.75, y + 1.95, 26.97, 'concreto', 0x9f998d);
    ventana('izq', 12.2, 15.2, y, y + 1.5, 2.8, { vidrio: GLASS, marco: FRAME, nx: 3 });
    ventana('der', 11.4, 15.0, y, y + 1.5, 8.1, { vidrio: GLASS, marco: FRAME, nx: 3 });
    ventana('fondo', 8.8, 11.3, y, y + 1.5, 10.6, { vidrio: GLASS, marco: FRAME, nx: 2 });
    ventana('frente', 8.8, 11.3, y, y + 1.5, 15.9, { vidrio: GLASS, marco: FRAME, nx: 2 });
  }
  // floor lines on the exposed party walls
  for (const y of [5.95, 8.85, 11.85]) {
    pano('izq', 0.4, 10.6, y, y + 0.18, 0, 'concreto', 0xa8a297);
    pano('der', 0.4, 10.6, y, y + 0.18, W, 'concreto', 0xa8a297);
  }

  // ---------- REAR ROOF ----------
  techo(0.2, W - 0.2, 16.1, 26.75, TOP + 0.02, 'concreto', 0x88837b);
  caja(0, W, TOP, 15.6, 26.75, 26.95, 'ladrillo', BRICK);
  caja(0, W, TOP, 15.6, 15.9, 16.1, 'ladrillo', BRICK);
  caja(0, 0.2, TOP, 15.6, 16.1, 26.75, 'ladrillo', BRICK);
  caja(W - 0.2, W, TOP, 15.6, 16.1, 26.75, 'ladrillo', BRICK);
  // stair head and water tank
  caja(3.6, 7.2, TOP, 17.3, 11.4, 15.2, 'concreto', 0xbdb7ab);
  caja(3.5, 7.3, 17.3, 17.42, 11.3, 15.3, 'concreto', 0x98938a);
  ventana('der', 12.3, 14.2, 15.8, 16.9, 7.2, { vidrio: GLASS, marco: FRAME, nx: 2 });
  caja(8.2, 10.2, TOP, 16.5, 19.5, 21.5, 'concreto', 0xa9a49a);
  caja(2.2, 4.6, TOP, 15.5, 20.0, 23.0, 'metal', 0x9aa0a1);
  techo(2.3, 4.5, 20.1, 22.9, 15.52, 'vidrio', 0x8fa3a8);
}
