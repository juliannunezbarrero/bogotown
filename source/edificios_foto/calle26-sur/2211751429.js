export const medidas = { ancho: 81.5, fondo: 82.8, alto: 38 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CLARO = 0xb6b7bb, OSCURO = 0x83848b, PIEDRA = 0x66676d, BANDA = 0xc3c4c7;
  const BLANCO = 0xd9dbdc, LOSA = 0x5b5d61, MARCO = 0x8f979b, MOSC = 0x4b5256;
  const AZUL = 0x5f86ad, PALIDO = 0xb4c4c6, VERDE = 0x7f9690, VOSC = 0x3b4a4c;
  const X0 = 4.9, X1 = 50, Z0 = 2.9, Z1 = 36.5;
  const YS = 8.6, YG = 10.4, YT = 31.1, YP = 33, YR = 35.6;

  // round column
  const columna = (cx, cz, r, y0, y1, col) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'concreto', col);
    }
  };

  // ---------- MAIN BLOCK ----------
  caja(X0, X1, YS, YP, Z0, Z1, 'liso', CLARO);
  // attic: flush with the front, set back on the left side
  caja(X0 + 1, X1, YP, YR, Z0, Z1 - 1, 'liso', CLARO);
  caja(X0, X0 + 1, YP, YR, Z0, Z0 + 1.5, 'liso', CLARO);
  // wide flat eaves
  caja(3.65, X1, YR + 0.25, YR + 0.8, 1.95, Z1, 'metal', LOSA);
  caja(4.2, X1, YR, YR + 0.25, 2.4, Z1, 'metal', 0x45474b);
  techo(3.9, X1 - 0.2, 2.2, Z1 - 0.2, YR + 0.83, 'concreto', 0x8c8c8a);
  // clerestory on the left side
  rejilla(5, 35, YP + 0.5, YR - 0.4, 10, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, X0 + 1, {vidrio: 0x56707c, marco: BLANCO, nx: 3});
  }, {margenX: 0.25, margenY: 0});

  // stone stripes, front left with staggered ends
  const paso = 1.15;
  const largos = [8.6, 10.4, 12.2, 11, 9.4, 12.6];
  for (let k = 0, y = YG + 0.3; y < YR - 0.7; y += paso, k++) {
    const fin = y > YT ? 9.5 + (k % 3) : largos[k % 6];
    pano('frente', X0, fin, y, y + 0.55, Z0 - 0.03, 'liso', OSCURO);
    if (y < YP - 0.6) {
      pano('izq', Z0, 6.2, y, y + 0.55, X0 - 0.03, 'liso', OSCURO);
      pano('izq', 32.6, Z1, y, y + 0.55, X0 - 0.03, 'liso', OSCURO);
    }
  }
  // pale panelled band above the soffit
  pano('frente', X0, 36, YS, YG, Z0 - 0.04, 'liso', BANDA);
  pano('izq', Z0, Z1, YS, YG, X0 - 0.04, 'liso', BANDA);
  for (let x = 7; x < 36; x += 2.4) pano('frente', x, x + 0.04, YS, YG, Z0 - 0.06, 'liso', 0x96979b);
  for (let z = 5; z < 36; z += 2.4) pano('izq', z, z + 0.04, YS, YG, X0 - 0.06, 'liso', 0x96979b);

  // front ribbon glazing: six office floors
  const pisos = 6, hp = (YT - YG) / pisos;
  for (let i = 0; i < pisos; i++) {
    const y = YG + i * hp;
    pano('frente', 13.2, 36, y, y + 1.55, Z0 - 0.04, 'vidrio', PALIDO);
    ventana('frente', 13.2, 36, y + 1.55, y + hp - 0.12, Z0, {vidrio: AZUL, marco: MARCO, nx: 16, ny: 2, grosor: 0.05});
    caja(13.2, 36, y + hp - 0.14, y + hp, Z0 - 0.3, Z0, 'metal', MOSC);
    for (let x = 13.2; x < 36; x += 2.85) pano('frente', x, x + 0.05, y, y + 1.55, Z0 - 0.06, 'metal', MARCO);
  }
  // sun louvres under the sign, and building name
  for (let i = 0; i < 3; i++) caja(13.2, 36, YT + 0.2 + i * 0.25, YT + 0.27 + i * 0.25, Z0 - 0.7, Z0, 'metal', 0x777d82);
  aviso('frente', 14.5, 27, 32.5, 34.1, Z0 - 0.05, 'TORRE CENTRAL', {fondo: CLARO, tinta: 0x3d4046});

  // left curtain wall with horizontal louvres
  pano('izq', 6.2, 32.6, YG, YT, X0 - 0.04, 'vidrio', VERDE);
  for (let i = 0; i <= 16; i++) {
    const z = 6.2 + i * 26.4 / 16;
    caja(X0 - 0.16, X0, YG, YT, z - 0.04, z + 0.04, 'metal', MARCO);
  }
  for (let i = 0; i <= 24; i++) {
    const y = YG + i * (YT - YG) / 24;
    caja(X0 - 0.6, X0, y - 0.05, y + 0.05, 6.1, 32.7, 'metal', 0xa9b0b2);
  }
  for (let i = 1; i < pisos; i++) {
    const y = YG + i * hp;
    pano('izq', 6.2, 32.6, y - 0.35, y + 0.35, X0 - 0.06, 'vidrio', VOSC);
  }

  // ---------- OBLIQUE PROJECTING SCREEN (right end of front) ----------
  const P = x => 1.98 - (x - 35.4) * 1.9 / 16.7;
  const ob = (xa, xb, y0, y1, d, mat, col) =>
    cuad([xa, y0, P(xa) - d], [xb, y0, P(xb) - d], [xb, y1, P(xb) - d], [xa, y1, P(xa) - d], mat, col);
  const PA = 36, PB = 52;
  ob(PA, PB, YS - 0.3, YP, 0, 'liso', CLARO);
  cuad([PA, YS - 0.3, P(PA)], [PA, YS - 0.3, Z0 + 0.1], [PA, YP, Z0 + 0.1], [PA, YP, P(PA)], 'liso', CLARO);
  cuad([PB, YS - 0.3, P(PB)], [X1, YS - 0.3, 3.4], [X1, YP, 3.4], [PB, YP, P(PB)], 'liso', BLANCO);
  for (const y of [YS - 0.3, YP])
    cuad([PA, y, P(PA)], [PB, y, P(PB)], [X1, y, 3.4], [PA, y, 3.4], 'liso', BANDA);
  ob(PA, PB, YS - 0.3, YG, 0.02, 'liso', BANDA);
  for (let x = 38; x < PB; x += 2) ob(x, x + 0.04, YS - 0.3, YG, 0.035, 'liso', 0x96979b);
  ob(PA + 0.3, 45.6, YG, YT, 0.02, 'vidrio', 0xa9bfb6);
  for (let i = 0; i <= 6; i++) {
    const x = PA + 0.3 + i * 1.55;
    ob(x - 0.03, x + 0.03, YG, YT, 0.04, 'metal', 0xc5cfcb);
  }
  for (let i = 0; i <= 12; i++) {
    const y = YG + i * (YT - YG) / 12;
    ob(PA + 0.3, 45.6, y - 0.03, y + 0.03, 0.04, 'metal', 0xc5cfcb);
  }
  for (let k = 0, y = YG + 0.3; y < YP - 0.6; y += paso, k++)
    ob(45.7 + (k % 4 === 1 ? 1.2 : 0), PB, y, y + 0.55, 0.03, 'liso', OSCURO);

  // ---------- GROUND FLOORS ----------
  caja(8, X1, 0, YS, 7, Z1, 'liso', 0xb9b6ae);
  caja(6.2, 35, 4.3, YS, 4.7, Z1, 'liso', 0x77787e); // mezzanine
  pano('frente', 6.2, 35, 4.3, 4.6, 4.66, 'liso', 0x9a9ba0);
  pano('izq', 4.7, Z1, 4.3, 4.6, 6.16, 'liso', 0x9a9ba0);
  rejilla(6.4, 34.8, 6.4, 8.35, 7, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 4.7, {vidrio: 0x5c7168, marco: MOSC, nx: 3});
  }, {margenX: 0.2, margenY: 0});
  rejilla(5, 36, 6.4, 8.35, 7, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, 6.2, {vidrio: 0x5c7168, marco: MOSC, nx: 3});
  }, {margenX: 0.3, margenY: 0});
  for (let x = 8; x < 35; x += 2) pano('frente', x, x + 0.03, 4.6, 6.35, 4.67, 'liso', 0x606167);
  for (let z = 6; z < 36; z += 2) pano('izq', z, z + 0.03, 4.6, 6.35, 6.17, 'liso', 0x606167);
  pano('frente', 6.2, 35, 5.45, 5.48, 4.67, 'liso', 0x606167);
  pano('izq', 4.7, Z1, 5.45, 5.48, 6.17, 'liso', 0x606167);

  // shopfronts
  rejilla(8.2, 24.2, 0.15, 3.3, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 7, {vidrio: 0x344044, marco: 0x3a3532, nx: 4, ny: 2});
  }, {margenX: 0.25, margenY: 0});
  aviso('frente', 9, 11.6, 3.45, 4.1, 6.95, 'Tea Shop', {fondo: 0xd8d2c5, tinta: 0x6b5a48});
  pano('frente', 24.4, 29, 0, 4.2, 6.95, 'liso', 0xb3262b);
  ventana('frente', 24.8, 26.5, 0.1, 3, 6.93, {vidrio: 0x3a3f44, marco: 0xc9343a, nx: 2});
  ventana('frente', 26.9, 28.6, 0.1, 3, 6.93, {vidrio: 0x3a3f44, marco: 0xc9343a, nx: 2});
  pano('frente', 29.2, 35, 0, 4.3, 6.95, 'liso', 0x4a4b50);
  ventana('frente', 30.6, 33.6, 0.05, 3, 6.93, {vidrio: 0x2f393d, marco: MARCO, nx: 4});
  rejilla(7.2, 36, 0.15, 3.4, 6, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, 8, {vidrio: 0x344044, marco: 0x3a3532, nx: 4, ny: 2});
  }, {margenX: 0.35, margenY: 0});

  // double-height glass lobby
  caja(35, X1, 0, YS, 4.7, 7.2, 'vidrio', 0x51645f);
  ventana('frente', 35, X1, 0.1, YS - 0.1, 4.7, {vidrio: 0x607770, marco: 0xaeb8b8, nx: 6, ny: 7, grosor: 0.06});
  pano('frente', 41, 44.5, 0.1, 2.6, 4.6, 'vidrio', 0x2f3b3c);
  caja(40.7, 44.8, 2.6, 2.8, 3.4, 4.8, 'metal', BLANCO);

  // columns
  columna(6, 4, 0.85, 0, YS, 0xb9b8b4);
  for (const x of [13.8, 21.6, 29.4]) columna(x, 4, 0.65, 0, YS, 0xb9b8b4);
  columna(37.2, 3.4, 0.25, 0, YS, BLANCO);
  for (const z of [11.5, 19, 26.5, 34.5]) columna(6, z, 0.65, 0, YS, 0xb9b8b4);
  // white leaning blade column at the right corner
  for (const x of [48.4, 49.4])
    cuad([x + 0.5, 0, 2.6], [x + 0.5, 0, 3.8], [x, YS, 3.8], [x, YS, 2.6], 'liso', BLANCO);
  for (const z of [2.6, 3.8])
    cuad([48.9, 0, z], [49.9, 0, z], [49.4, YS, z], [48.4, YS, z], 'liso', BLANCO);

  // ---------- GLAZED RECESS BETWEEN SCREEN AND TOWER ----------
  const ZT = 14;
  caja(X1, 52, 0, YR, ZT, Z1, 'vidrio', VOSC);
  pano('der', 4.7, ZT, 0, YS, X1 + 0.03, 'vidrio', VOSC);
  pano('der', 3.5, ZT, YS, YR, X1 + 0.03, 'vidrio', VOSC);
  for (let y = 1.2; y < YR; y += 1.2) {
    pano('der', y < YS ? 4.7 : 3.5, ZT, y, y + 0.07, X1 + 0.06, 'metal', 0x9ba5a5);
    pano('frente', X1, 52, y, y + 0.07, ZT - 0.04, 'metal', 0x9ba5a5);
  }
  for (let z = 6; z < ZT; z += 2) pano('der', z, z + 0.06, 0, YR, X1 + 0.06, 'metal', 0x9ba5a5);
  // white struts tying the screen to the tower
  for (const y of [12.8, 20.6, 28.4]) {
    caja(49.8, 52.7, y, y + 0.55, 3.42, 3.95, 'metal', BLANCO);
    caja(52.2, 52.7, y, y + 0.55, 3.9, ZT + 0.1, 'metal', BLANCO);
  }

  // ---------- STONE TOWER ----------
  caja(52, 63, 0, 36.4, ZT, Z1, 'liso', PIEDRA);
  for (let y = 1.5; y < 36; y += 1.5) pano('frente', 52, 63, y, y + 0.04, ZT - 0.03, 'liso', 0x4d4e54);
  for (let x = 54.2; x < 63; x += 2.2) pano('frente', x, x + 0.04, 0, 36.4, ZT - 0.03, 'liso', 0x4d4e54);
  caja(63, 64.4, 0, 36.9, 12.4, Z1, 'liso', BANDA);
  caja(64.4, 65.6, 0, 35.8, 15.2, Z1, 'vidrio', VOSC);
  for (let y = 1.5; y < 35.5; y += 1.5) pano('frente', 64.4, 65.6, y, y + 0.08, 15.16, 'metal', MARCO);
  caja(65.6, 73, 0, 35.8, 14.6, Z1, 'liso', CLARO);
  for (let y = 7; y < 35; y += paso) {
    pano('frente', 65.6, 73, y, y + 0.55, 14.57, 'liso', OSCURO);
    pano('der', 14.6, 30, y, y + 0.55, 73.03, 'liso', OSCURO);
  }
  techo(52.2, 62.8, ZT + 0.2, Z1 - 0.2, 36.43, 'concreto', 0x85868a);
  techo(65.8, 72.8, 14.8, Z1 - 0.2, 35.83, 'concreto', 0x85868a);

  // side entrance: white canopy on leaning blades
  const CY = 3.9, CZ = 8.5, BZ = 9;
  caja(50.1, 63.2, CY, 4.5, CZ, ZT + 0.1, 'liso', BLANCO);
  // canopy soffit: closes the underside, the blades meet it
  cuad([50.1, CY, CZ], [63.2, CY, CZ], [63.2, CY, ZT + 0.1], [50.1, CY, ZT + 0.1], 'liso', BLANCO);
  // blades flush with the canopy's front edge, tops ending exactly on the soffit
  for (let i = 0; i < 4; i++) {
    const x = 52 + i * 1.9;
    for (const z of [CZ, BZ])
      cuad([x + 1, 0, z], [x + 1.6, 0, z], [x + 0.6, CY, z], [x, CY, z], 'liso', BLANCO);
    cuad([x + 1, 0, CZ], [x + 1, 0, BZ], [x, CY, BZ], [x, CY, CZ], 'liso', BLANCO);
    cuad([x + 1.6, 0, CZ], [x + 1.6, 0, BZ], [x + 0.6, CY, BZ], [x + 0.6, CY, CZ], 'liso', BLANCO);
  }
  ventana('frente', 53, 58, 0.05, 3.5, ZT, {vidrio: 0x2f393d, marco: MARCO, nx: 4, ny: 2});
  pano('frente', 60, 61.3, 0, 2.4, ZT - 0.05, 'metal', 0x55565b);

  // low pale wing on the right
  caja(64.4, 79.3, 0, 6.2, 13.2, 31, 'liso', BANDA);
  for (let y = 1.5; y < 6; y += 1.5) {
    pano('frente', 64.4, 79.3, y, y + 0.04, 13.17, 'liso', 0x96979b);
    pano('der', 13.2, 31, y, y + 0.04, 79.33, 'liso', 0x96979b);
  }
  rejilla(66, 78.5, 1, 3.8, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 13.2, {vidrio: 0x4d5f64, marco: MARCO, nx: 2});
  }, {margenX: 0.4, margenY: 0});

  // ---------- REAR RIGHT WING WITH LOUVRES ----------
  const WX0 = 56, WX1 = 79.3, WZ0 = 30, WZ1 = 76, WY = 31.4;
  caja(WX0, WX1, 0, WY, WZ0, WZ1, 'liso', CLARO);
  caja(WX0 - 0.4, 80.6, WY, WY + 0.5, WZ0, WZ1 + 0.4, 'metal', LOSA);
  techo(WX0, 80.3, Z1 + 0.1, WZ1, WY + 0.53, 'concreto', 0x8c8c8a);
  for (let i = 0; i < 6; i++) {
    const y = 7.4 + i * 4;
    ventana('der', 32, 75, y, y + 2.4, WX1, {vidrio: 0x6d8b97, marco: MARCO, nx: 20});
    ventana('frente', 73.4, 79, y, y + 2.4, WZ0, {vidrio: 0x6d8b97, marco: MARCO, nx: 4});
    ventana('fondo', 57.5, 78, y, y + 2.2, WZ1, {vidrio: AZUL, marco: MARCO, nx: 10});
    ventana('izq', 38, 75, y + 0.6, y + 2.6, WX0, {vidrio: AZUL, marco: MARCO, nx: 16});
    for (let j = 0; j < 5; j++)
      caja(WX1, WX1 + 1.1, y + j * 0.62, y + 0.09 + j * 0.62, 31, 75.5, 'metal', BLANCO);
  }
  for (let z = 31; z <= 75.5; z += 8.9) caja(WX1, WX1 + 0.9, 6.5, WY, z, z + 0.15, 'metal', BLANCO);
  rejilla(33, 75, 0.6, 4, 7, 1, (a, b, c, d) => {
    ventana('der', a, b, c, d, WX1, {vidrio: 0x4d5f64, marco: MARCO, nx: 3});
  }, {margenX: 0.6, margenY: 0});

  // ---------- LOW REAR PODIUM ----------
  const HB = 7;
  caja(4.4, 57, 0, HB, 36, 76.4, 'concreto', 0xaaa9a6);
  caja(4.4, 21.9, 0, HB, 76, 82.5, 'concreto', 0xaaa9a6);
  techo(4.6, 55.8, 36.7, 76.2, HB + 0.03, 'concreto', 0x8f8f8b);
  techo(4.6, 21.7, 76.2, 82.3, HB + 0.03, 'concreto', 0x8f8f8b);
  // irregular left boundary
  const L = [[0.35, 36.9], [2.9, 47.8], [0.55, 60], [1.35, 75], [4.3, 82.5]];
  cuad([L[0][0], 0, 36.9], [4.4, 0, 36.9], [4.4, HB, 36.9], [L[0][0], HB, 36.9], 'concreto', 0xaaa9a6);
  for (let i = 0; i < 4; i++) {
    const [xa, za] = L[i], [xb, zb] = L[i + 1];
    cuad([xa, 0, za], [xb, 0, zb], [xb, HB, zb], [xa, HB, za], 'concreto', 0xaaa9a6);
    cuad([xa, HB, za], [xb, HB, zb], [4.5, HB, zb], [4.5, HB, za], 'concreto', 0x8f8f8b);
  }
  rejilla(24, 55, 1, 5.6, 7, 2, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 76.4, {vidrio: 0x5a6d74, marco: MARCO, nx: 2});
  }, {margenX: 0.6, margenY: 0.4});
  rejilla(5.5, 21, 1, 5.6, 4, 2, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 82.5, {vidrio: 0x5a6d74, marco: MARCO, nx: 2});
  }, {margenX: 0.6, margenY: 0.4});

  // rear face of the main block
  for (let i = 0; i < pisos; i++) {
    const y = YG + i * hp;
    ventana('fondo', 9, 49, y + 1.2, y + hp - 0.2, Z1, {vidrio: AZUL, marco: MARCO, nx: 18});
  }

  // ---------- ROOFTOP PLANT ----------
  const yr = YR + 0.8;
  caja(18, 32, yr, 38, 14, 24, 'liso', 0x9b9ca0);
  caja(37, 44, yr, 37.6, 15, 26, 'metal', 0x8b8e92);
  for (let i = 0; i < 5; i++) pano('frente', 18.4, 31.6, yr + 0.2 + i * 0.27, yr + 0.3 + i * 0.27, 13.96, 'metal', 0x6b6e72);
  caja(62, 72, WY + 0.5, WY + 2.8, 46, 60, 'metal', 0x8b8e92);
  baranda('izq', 37.5, 75, WY + 0.5, WX0, {alto: 1, color: MARCO, cada: 2});
}
