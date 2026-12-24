export const medidas = { ancho: 10, fondo: 22.7, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e7e6, GRISB = 0xc6cbd3, TEJA = 0xa49e94, TEJA_O = 0x8b857c, TEJA_C = 0xc3c0b9;
  const OSC = 0x4a4d50, PUERTA = 0xd9dad6, VID = 0x6d7a80, ZOC = 0x8f8f8c;
  const X0 = 0.02, X1 = 9.98, XB = 6.3;
  const ZP = 0.12, ZC = 3.2, ZR = 9, ZF = 14.5, YE = 3.7, YR = 6.7;
  const yF = z => YE + (z - ZC) * (YR - YE) / (ZR - ZC);
  const yB = z => YE + (ZF - z) * (YR - YE) / (ZF - ZR);
  const yP = z => 2.7 + (z + 0.3) * (YE - 2.7) / (ZC + 0.3);

  // main volumes
  caja(X0, X1, 0, YE, ZC, ZF, 'liso', BLANCO);
  caja(X0, XB, 0, 2.7, ZP, ZC, 'liso', BLANCO);
  caja(4.4, X1, 0, 3.3, ZF, 15.6, 'liso', 0xd6d5d0);
  caja(4.4, X1, 3.3, 3.4, ZF, 15.6, 'concreto', TEJA);
  caja(0.05, 2.2, 0, 2.7, ZF, 22.5, 'liso', 0xd6d5d0);
  caja(0.05, 2.2, 2.7, 2.82, ZF, 22.5, 'concreto', TEJA);

  // gables
  for (const x of [X0, X1])
    cuad([x, YE, ZC], [x, YR, ZR], [x, YE, ZF], [x, YE, ZR], 'liso', 0xd9d8d3);

  // corrugated pitched roof
  cuad([X0, YE, ZC], [X1, YE, ZC], [X1, YR, ZR], [X0, YR, ZR], 'concreto', TEJA);
  cuad([X1, YE, ZF], [X0, YE, ZF], [X0, YR, ZR], [X1, YR, ZR], 'concreto', TEJA);
  const tira = (xa, xb, za, zb, f, d, c) =>
    cuad([xa, f(za) + d, za], [xb, f(za) + d, za], [xb, f(zb) + d, zb], [xa, f(zb) + d, zb], 'concreto', c);

  // lighter and replaced sheets
  tira(0.1, 1.9, 7.5, 8.9, yF, 0.02, TEJA_C);
  tira(2.0, 3.8, 7.5, 8.9, yF, 0.02, 0xb7b4ad);
  tira(5.0, 5.35, 3.3, 8.9, yF, 0.02, 0xd0cec7);
  tira(7.9, 8.25, 6.3, 8.9, yF, 0.02, 0xd0cec7);
  tira(5.6, 6.2, 7.6, 8.2, yF, 0.03, 0x5d6468);
  tira(2.5, 3.1, 7.7, 8.2, yF, 0.03, 0xf0f0ee);

  // corrugation ribs
  for (let i = 0; i < 40; i++) {
    const x = 0.12 + i * 0.25;
    const z0 = x < 4.95 ? 7.45 : (x > XB - 0.1 ? 6.15 : ZC + 0.02);
    tira(x, x + 0.08, z0, ZR, yF, 0.035, i % 5 === 2 ? 0xb5b0a6 : TEJA_O);
    if (i % 2 === 0) tira(x, x + 0.08, ZF, ZR, yB, 0.035, TEJA_O);
  }
  // sheet overlaps
  for (const z of [5.2, 7.1]) tira(4.95, XB, z, z + 0.06, yF, 0.045, 0x77726a);

  // ridge with white caps
  caja(X0, X1, YR - 0.08, YR + 0.06, ZR - 0.14, ZR + 0.14, 'concreto', 0xb9b6ae);
  for (let i = 0; i < 12; i++)
    caja(0.15 + i * 0.83, 0.5 + i * 0.83, YR, YR + 0.13, ZR - 0.17, ZR + 0.17, 'liso', 0xeeeeeb);

  // second-storey dormer
  const D0 = 0.15, D1 = 4.8, ZD = 3.4;
  caja(D0, D1, 3.5, 5.55, ZD, 6.7, 'liso', BLANCO);
  cuad([D0 - 0.12, 5.55, 3.05], [D1 + 0.12, 5.55, 3.05], [D1 + 0.12, 5.92, 7.48], [D0 - 0.12, 5.92, 7.48], 'concreto', TEJA_C);
  for (const x of [D0, D1])
    cuad([x, 5.5, ZD], [x, 5.58, ZD], [x, 5.92, 7.48], [x, 5.5, 6.7], 'liso', BLANCO);
  caja(D0 - 0.12, D1 + 0.12, 5.43, 5.56, 3.05, 3.42, 'liso', 0xf1f1ef);
  for (let i = 0; i < 19; i++) {
    const x = D0 + i * 0.25;
    cuad([x, 5.58, 3.05], [x + 0.07, 5.58, 3.05], [x + 0.07, 5.95, 7.48], [x, 5.95, 7.48], 'concreto', 0xaaa69d);
  }
  ventana('frente', 0.4, 1.65, 4.15, 5.2, ZD, {vidrio: 0x3b4449, marco: 0x55585a, nx: 2, ny: 1});
  ventana('frente', 2.3, 4.4, 4.15, 5.2, ZD, {vidrio: 0xa3adad, marco: 0xf0f0ee, nx: 4, ny: 3});
  caja(2.2, 4.5, 4.05, 4.13, ZD - 0.1, ZD + 0.02, 'liso', 0xd2d2cf);

  // low corrugated roof over the ground-floor front
  cuad([X0, 2.7, -0.3], [XB, 2.7, -0.3], [XB, YE, ZC], [X0, YE, ZC], 'concreto', TEJA);
  cuad([X0, 2.62, ZP], [X0, yP(ZP), ZP], [X0, YE, ZC], [X0, 2.62, ZC], 'liso', BLANCO);
  for (let i = 0; i < 25; i++) {
    const x = 0.08 + i * 0.25;
    tira(x, x + 0.08, -0.3, ZC, yP, 0.035, i % 6 === 3 ? TEJA_C : TEJA_O);
  }
  caja(X0, XB, 2.56, 2.71, -0.3, 0.14, 'metal', 0x6a6d6e);

  // ground floor under the low roof: piers, glazing with light grilles, door
  caja(X0, XB, 0, 0.3, ZP - 0.05, ZP + 0.05, 'concreto', ZOC);
  for (const x of [X0, 2.12, 3.42, 6.02])
    caja(x, x + 0.26, 0, 2.58, ZP - 0.12, ZP + 0.05, 'liso', 0xeeeeeb);
  ventana('frente', 0.34, 2.06, 0.55, 2.4, ZP, {vidrio: VID, marco: PUERTA, nx: 5, ny: 3});
  ventana('frente', 3.74, 5.96, 0.55, 2.4, ZP, {vidrio: VID, marco: PUERTA, nx: 6, ny: 3});
  caja(2.42, 3.38, 0, 2.15, ZP - 0.06, ZP + 0.03, 'metal', PUERTA);
  for (let i = 0; i < 5; i++)
    caja(2.5 + i * 0.18, 2.54 + i * 0.18, 0.1, 2.05, ZP - 0.09, ZP - 0.05, 'metal', 0xb4b6b4);
  ventana('frente', 2.44, 3.36, 2.18, 2.45, ZP, {vidrio: VID, marco: PUERTA, nx: 2});

  // pale grey two-storey box at the right, with garage doors
  caja(XB, X1, 0, 5.2, 0.1, 6.15, 'liso', GRISB);
  caja(XB - 0.04, X1, 5.18, 5.3, 0.04, 6.15, 'metal', 0xe3e6ea);
  for (let i = 1; i < 6; i++)
    caja(XB, X1, 2.8 + i * 0.4, 2.82 + i * 0.4, 0.085, 0.11, 'liso', 0xb0b6bf);
  caja(XB, X1, 2.62, 2.78, -0.05, 0.12, 'liso', 0xa5abb3);
  for (const [a, b] of [[6.48, 8.05], [8.25, 9.82]]) {
    caja(a, b, 0.03, 2.5, 0.05, 0.12, 'metal', PUERTA);
    for (let i = 0; i <= 8; i++) {
      const x = a + i * (b - a - 0.04) / 8;
      caja(x, x + 0.04, 0.03, 2.5, 0.01, 0.06, 'metal', 0xb9bbb9);
    }
    for (const y of [0.03, 0.85, 1.67, 2.45])
      caja(a, b, y, y + 0.05, 0, 0.06, 'metal', 0xc6c8c5);
    ventana('frente', a + 0.1, b - 0.1, 2.02, 2.38, 0.05, {vidrio: VID, marco: PUERTA, grosor: 0.04, nx: 4});
  }

  // back: windows and patio door
  ventana('fondo', 5.0, 6.8, 1.0, 2.4, 15.6, {vidrio: VID, marco: PUERTA, nx: 3});
  ventana('fondo', 7.6, 9.4, 1.0, 2.4, 15.6, {vidrio: VID, marco: PUERTA, nx: 3});
  caja(3.0, 3.9, 0, 2.1, ZF - 0.02, ZF + 0.05, 'metal', OSC);
  ventana('fondo', 0.6, 1.7, 1.1, 2.2, 22.5, {vidrio: VID, marco: PUERTA, nx: 2});
  ventana('der', 16.5, 18, 1.0, 2.2, 2.2, {vidrio: VID, marco: PUERTA, nx: 2});

  // rooftop TV antenna
  caja(7.0, 7.05, 6.6, 8.3, 8.98, 9.03, 'metal', 0x7c7f80);
  caja(6.5, 7.55, 8.08, 8.11, 8.99, 9.02, 'metal', 0x7c7f80);
  for (let i = 0; i < 5; i++)
    caja(6.55 + i * 0.23, 6.58 + i * 0.23, 8.08, 8.11, 8.75, 9.26, 'metal', 0x7c7f80);
}
