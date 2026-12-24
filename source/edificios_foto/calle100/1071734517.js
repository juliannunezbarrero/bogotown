export const medidas = { ancho: 7.0, fondo: 22.5, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedcd6, ESTUCO = 0xc9c5ba, TEJA = 0xb9705a, TEJA2 = 0xcb8469, TEJA3 = 0xa9614c;
  const NEGRO = 0x1d1e21, MADERA = 0x5a3d2e, VIDRIO = 0x5b666c, GRIS = 0x8d8b86, CANAL = 0x39463d;
  const tonos = [TEJA, TEJA2, TEJA3, TEJA2, TEJA];

  // ---------- main two-storey house, set back behind the yard ----------
  const X1 = 6.9, ZF = 8.25, ZB = 19.55, EF = 7.95, EB = 19.85, ALERO = 5.3, CUM = 7.3, ZC = 13.9;
  caja(0, X1, 0, ALERO, ZF, ZB, 'liso', BLANCO);
  // eaves and gutters
  caja(0, X1, ALERO - 0.12, ALERO, EF, ZF, 'liso', MADERA);
  caja(0, X1, ALERO - 0.12, ALERO, ZB, EB, 'liso', MADERA);
  caja(0, X1, ALERO - 0.1, ALERO + 0.03, EF - 0.04, EF + 0.04, 'metal', CANAL);
  caja(0, X1, ALERO - 0.1, ALERO + 0.03, EB - 0.04, EB + 0.03, 'metal', CANAL);
  // gable ends
  for (const x of [0, X1]) {
    cuad([x, ALERO, ZC], [x, ALERO, EF], [x, CUM, ZC], [x, ALERO, EB], 'liso', BLANCO);
  }
  // clay tile roof
  inclinado(0, X1, ALERO, EF, CUM, ZC, 'liso', TEJA3);
  inclinado(0, X1, ALERO, EB, CUM, ZC, 'liso', TEJA3);
  const nT = 30, pT = X1 / nT;
  for (let i = 0; i < nT; i++) {
    const a = i * pT + 0.03, b = (i + 1) * pT - 0.03, m = (a + b) / 2;
    for (const e of [EF, EB]) {
      const c1 = tonos[(i * 3 + 1) % 5], c2 = tonos[(i * 2) % 5];
      cuad([a, ALERO + 0.01, e], [m, ALERO + 0.08, e], [m, CUM + 0.08, ZC], [a, CUM + 0.01, ZC], 'liso', c1);
      cuad([m, ALERO + 0.08, e], [b, ALERO + 0.01, e], [b, CUM + 0.01, ZC], [m, CUM + 0.08, ZC], 'liso', c2);
    }
  }
  caja(0, X1, CUM - 0.06, CUM + 0.13, ZC - 0.13, ZC + 0.13, 'liso', TEJA);
  // chimney on the front slope
  caja(0.35, 1.0, 5.6, 7.65, 10.0, 10.65, 'concreto', 0xa08f82);
  caja(0.28, 1.07, 7.6, 7.72, 9.93, 10.72, 'concreto', 0x8a7c72);
  caja(0.42, 0.93, 7.72, 7.83, 10.07, 10.58, 'liso', 0x4a4240);
  caja(0.32, 1.03, 7.83, 7.92, 9.97, 10.68, 'liso', TEJA);

  // upper floor front: wide timber windows
  ventana('frente', 0.75, 3.95, 3.45, 4.95, ZF, {vidrio: VIDRIO, marco: MADERA, grosor: 0.1, saliente: 0.08, nx: 4, ny: 1});
  ventana('frente', 4.4, 6.1, 3.45, 4.95, ZF, {vidrio: VIDRIO, marco: MADERA, grosor: 0.1, saliente: 0.08, nx: 2, ny: 1});
  caja(0.65, 4.05, 3.33, 3.45, ZF - 0.14, ZF, 'concreto', 0xb8b4aa);
  caja(4.3, 6.2, 3.33, 3.45, ZF - 0.14, ZF, 'concreto', 0xb8b4aa);
  // floor band and downpipe
  caja(0, X1, 2.72, 2.88, ZF - 0.07, ZF, 'concreto', 0xb9b5ab);
  caja(4.13, 4.22, 0, ALERO - 0.1, ZF - 0.1, ZF, 'metal', 0xc4c2bc);
  // ground floor front
  caja(0.35, 1.3, 0.06, 2.25, ZF - 0.06, ZF, 'liso', MADERA);
  ventana('frente', 0.5, 1.15, 1.5, 2.1, ZF - 0.06, {vidrio: VIDRIO, marco: 0x432c21, grosor: 0.05, saliente: 0.03});
  caja(1.22, 1.26, 1.0, 1.2, ZF - 0.11, ZF - 0.06, 'metal', 0xb8a878);
  ventana('frente', 1.55, 2.7, 0.8, 2.25, ZF, {vidrio: VIDRIO, marco: MADERA, grosor: 0.09, nx: 2});
  ventana('frente', 4.5, 6.3, 0.8, 2.25, ZF, {vidrio: VIDRIO, marco: MADERA, grosor: 0.09, nx: 3});

  // back facade
  ventana('fondo', 0.6, 2.4, 3.5, 4.8, ZB, {vidrio: VIDRIO, marco: MADERA, nx: 2});
  ventana('fondo', 3.9, 6.1, 3.5, 4.8, ZB, {vidrio: VIDRIO, marco: MADERA, nx: 3});
  ventana('fondo', 3.6, 6.2, 0.1, 2.3, ZB, {vidrio: VIDRIO, marco: MADERA, nx: 3});
  caja(0, X1, 2.8, 2.92, ZB, ZB + 0.06, 'concreto', 0xb9b5ab);

  // single-storey rear wing
  caja(0, 3.0, 0, 2.7, ZB, 22.35, 'liso', 0xd2cfc6);
  caja(0, 3.07, 2.7, 2.85, ZB, 22.45, 'concreto', GRIS);
  ventana('fondo', 0.8, 2.2, 1.0, 2.2, 22.35, {vidrio: VIDRIO, marco: MADERA, nx: 2});
  ventana('der', 20.5, 21.7, 1.0, 2.2, 3.0, {vidrio: VIDRIO, marco: MADERA, grosor: 0.06, saliente: 0.05, nx: 2});

  // ---------- front yard and street wall ----------
  const W = 3.0, G0 = 0.98, G1 = 2.62, GT = 2.38;
  caja(0, W, 0, 0.06, 0, ZF, 'concreto', 0x9c9489);
  caja(0, 0.18, 0, 2.55, 0.28, ZF, 'concreto', ESTUCO);
  caja(W - 0.18, W, 0, 2.55, 0.28, ZF, 'concreto', ESTUCO);
  // rough stucco piers and lintel
  caja(0, G0, 0, 2.55, 0, 0.28, 'concreto', ESTUCO);
  caja(G1, W, 0, 2.55, 0, 0.28, 'concreto', ESTUCO);
  caja(G0, G1, GT, 2.55, 0, 0.28, 'concreto', ESTUCO);
  caja(0, G0, 0, 0.22, -0.025, 0, 'concreto', 0xa39e93);
  caja(G1, W, 0, 0.22, -0.025, 0, 'concreto', 0xa39e93);
  // irregular stucco relief
  for (let i = 0; i < 9; i++) for (let j = 0; j < 20; j++) {
    const x = 0.05 + i * 0.1 + (j % 2) * 0.03, y = 0.27 + j * 0.112 + (i % 3) * 0.015;
    if (x > 0.3 && x < 0.9 && y > 1.2 && y < 2.05) continue;
    if ((i * 5 + j * 3) % 4 !== 0) caja(x, x + 0.045, y, y + 0.05, -0.012, 0, 'concreto', (i + j) % 2 ? 0xd3cfc5 : 0xbdb8ad);
  }
  // planter in the yard
  caja(0.18, 0.62, 0.06, 0.4, 2.2, 6.8, 'concreto', 0x9b8d80);
  caja(0.2, 0.6, 0.4, 0.8, 2.3, 6.7, 'liso', 0x506b38);

  // flat slab behind the tiled canopy
  caja(0, W, 2.55, 3.02, 0.4, 1.7, 'concreto', 0xa5a199);
  caja(0, W, 3.02, 3.1, 0.36, 1.75, 'concreto', 0x85827c);

  // tiled canopy
  const C0 = -0.42, C1 = 0.42, Y0 = 2.62, Y1 = 3.06;
  caja(0, W, 2.52, Y0, C0 + 0.04, C1, 'liso', 0x7a5040);
  inclinado(0, W, Y0, C0, Y1, C1, 'liso', TEJA3);
  for (const x of [0, W]) {
    cuad([x, Y0, 0], [x, Y0, C0], [x, Y1, C1], [x, Y0, C1], 'liso', TEJA3);
  }
  const nC = 14, pC = W / nC;
  for (let i = 0; i < nC; i++) {
    for (let r = 0; r < 2; r++) {
      const za = C0 + r * 0.42, zb = za + 0.42;
      const ya = Y0 + r * 0.22 + 0.02, yb = ya + 0.2;
      const a = i * pC + 0.015, b = (i + 1) * pC - 0.015, q = (b - a) / 4;
      const col = tonos[(i * 2 + r * 3) % 5];
      const hs = [0, 0.065, 0.085, 0.065, 0];
      for (let k = 0; k < 4; k++) {
        const xa = a + k * q, xb = xa + q;
        cuad([xa, ya + hs[k], za], [xb, ya + hs[k + 1], za], [xb, yb + hs[k + 1], zb], [xa, yb + hs[k], zb], 'liso', col);
      }
      // rounded mouth of the tile
      cuad([a, ya - 0.02, za], [b, ya - 0.02, za], [b - q, ya + 0.065, za], [a + q, ya + 0.065, za], 'liso', 0x8d4d3c);
    }
  }

  // ---------- wrought-iron double gate ----------
  const zg = 0.1, zh = 0.14, mid = (G0 + G1) / 2;
  caja(G0, G0 + 0.06, 0.06, GT, zg - 0.02, zh + 0.02, 'metal', NEGRO);
  caja(G1 - 0.06, G1, 0.06, GT, zg - 0.02, zh + 0.02, 'metal', NEGRO);
  caja(G0, G1, GT - 0.05, GT, zg - 0.02, zh + 0.02, 'metal', NEGRO);
  caja(mid - 0.04, mid + 0.04, 0.06, GT, zg - 0.02, zh + 0.02, 'metal', NEGRO);
  for (const y of [0.12, 0.75, 1.15]) caja(G0, G1, y, y + 0.045, zg, zh, 'metal', NEGRO);
  caja(G0 + 0.06, G1 - 0.06, 0.16, 0.42, zg + 0.01, zh - 0.01, 'metal', 0x292a2d);
  const nB = 16;
  for (let i = 1; i < nB; i++) {
    if (i === nB / 2) continue;
    const x = G0 + (G1 - G0) * i / nB;
    caja(x - 0.011, x + 0.011, 0.12, GT - 0.02, zg + 0.01, zh - 0.01, 'metal', NEGRO);
  }
  // arch across both leaves, in two parallel bands
  const arco = (x) => { const t = (x - mid) / ((G1 - G0) / 2); return 1.72 + 0.46 * Math.sqrt(Math.max(0, 1 - t * t)); };
  for (let i = 0; i < 16; i++) {
    const a = G0 + (G1 - G0) * i / 16, b = G0 + (G1 - G0) * (i + 1) / 16;
    for (const d of [0, -0.17]) {
      cuad([a, arco(a) + d, zg], [b, arco(b) + d, zg], [b, arco(b) + d + 0.04, zg], [a, arco(a) + d + 0.04, zg], 'metal', NEGRO);
    }
  }
  // small ornaments between the lower rails
  for (let i = 0; i < 8; i++) {
    const x = G0 + (G1 - G0) * (i + 0.5) / 8;
    cuad([x - 0.09, 0.97, zg], [x, 0.8, zg], [x + 0.09, 0.97, zg], [x, 1.14, zg], 'metal', 0x2b2c30);
  }
  caja(mid - 0.09, mid + 0.09, 1.2, 1.42, zg - 0.04, zh, 'metal', 0x303236);

  // ornamental iron grille on the left pier
  caja(0.33, 0.87, 1.28, 1.98, -0.02, 0, 'liso', 0x55534f);
  caja(0.33, 0.87, 1.28, 1.32, -0.06, 0, 'metal', NEGRO);
  caja(0.33, 0.87, 1.94, 1.98, -0.06, 0, 'metal', NEGRO);
  caja(0.33, 0.37, 1.28, 1.98, -0.06, 0, 'metal', NEGRO);
  caja(0.83, 0.87, 1.28, 1.98, -0.06, 0, 'metal', NEGRO);
  for (let i = 1; i < 6; i++) caja(0.35 + i * 0.083 - 0.008, 0.35 + i * 0.083 + 0.008, 1.3, 1.96, -0.045, -0.01, 'metal', NEGRO);
  for (let j = 1; j < 7; j++) caja(0.35, 0.85, 1.3 + j * 0.094 - 0.008, 1.3 + j * 0.094 + 0.008, -0.045, -0.01, 'metal', NEGRO);
  cuad([0.45, 1.63, -0.047], [0.6, 1.45, -0.047], [0.75, 1.63, -0.047], [0.6, 1.81, -0.047], 'metal', NEGRO);

  // utility box on the right pier
  caja(2.72, 2.92, 1.3, 1.75, -0.06, 0, 'metal', 0xaaa9a3);
  caja(2.76, 2.88, 1.52, 1.68, -0.07, -0.06, 'vidrio', VIDRIO);
}
