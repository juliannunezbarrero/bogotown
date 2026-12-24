export const medidas = { ancho: 22.7, fondo: 12, alto: 14.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 22.7, ZB = 11.85;
  const X1 = 6.5, X2 = 11.6;
  const crema = 0xc9c0ae, crema2 = 0xb9ae9b, gris = 0x5b5e62, azul = 0x3f6fc0, azulOsc = 0x2f559c;
  const claro = 0xc3cedb, blanco = 0xe4e6e6, vid = 0x5f7482, vidOsc = 0x35424c, oscuro = 0x2b2a2a;
  const HB = 12.7, HS = 11.9, HA = 11.4;
  const G = 3.6;

  // ---------- main volumes ----------
  caja(0, W, 0, G, 1.1, ZB, 'concreto', 0x8f887c);
  caja(0, X1, G, HB, 0, ZB, 'concreto', crema);
  caja(X1, X2, G, HS, 0, ZB, 'concreto', crema2);
  caja(X2, W, G, HA, 0, ZB, 'concreto', claro);

  // ground floor piers and plinth
  const pilares = [
    [0, 0.35, crema], [3.1, 3.4, crema], [X1 - 0.2, X1 + 0.2, crema2],
    [X2 - 0.25, X2 + 0.3, azul], [15.1, 15.4, claro], [18.8, 19.1, claro], [W - 0.4, W, azul]
  ];
  for (const [a, b, c] of pilares) caja(a, b, 0, G, 0, 1.1, 'concreto', c);

  // ---------- left building: cream, 4 storeys, projecting grey top ----------
  const pisosB = [4.25, 7.15];
  for (const y of pisosB) {
    caja(0.25, X1 - 0.25, y - 0.4, y - 0.15, -0.35, 0, 'concreto', 0xa79d8b);
    rejilla(0.4, X1 - 0.4, y, y + 1.75, 3, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0, a1, y0, y1, 0, {vidrio: vid, marco: blanco, nx: 2, ny: 2});
    }, {margenX: 0.15, margenY: 0});
    caja(0.25, X1 - 0.25, y + 1.95, y + 2.1, -0.25, 0, 'concreto', 0xd6cebd);
  }
  caja(0, X1, 9.75, HB + 0.3, -0.95, 0.3, 'liso', gris);
  caja(0, X1, 9.6, 9.75, -1.05, 0, 'concreto', 0xd2cabb);
  rejilla(0.3, X1 - 0.3, 10.35, 11.75, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, -0.95, {vidrio: vidOsc, marco: 0xb9bcbe, nx: 1, ny: 1});
  }, {margenX: 0.06, margenY: 0});
  caja(0, X1, HB + 0.3, HB + 0.42, -1.05, 0.4, 'metal', 0x45484c);

  // ---------- middle building: narrow cream strip, 4 levels of openings ----------
  for (let f = 0; f < 3; f++) {
    const y = 4.2 + f * 2.6;
    ventana('frente', X1 + 0.55, X1 + 2.45, y, y + 1.55, 0, {vidrio: vid, marco: 0x6c6a66, nx: 2, ny: 1});
    ventana('frente', X1 + 2.85, X2 - 0.5, y, y + 1.55, 0, {vidrio: vid, marco: 0x6c6a66, nx: 2, ny: 1});
    caja(X1 + 0.4, X2 - 0.35, y - 0.2, y - 0.07, -0.16, 0, 'concreto', 0xd8d0c0);
    caja(X1 + 0.02, X2 - 0.02, y + 1.95, y + 2.1, -0.1, 0, 'concreto', 0x9f9583);
  }
  caja(X1, X2, HS, HS + 0.2, -0.2, 0.25, 'concreto', 0x9d9484);

  // ---------- right building: thick blue frame, large gridded windows ----------
  caja(X2, X2 + 1.15, G, HA + 0.3, -0.45, 0, 'liso', azul);
  caja(W - 0.85, W, G, HA + 0.3, -0.45, 0, 'liso', azul);
  caja(X2 + 1.15, W - 0.85, 10.3, HA + 0.3, -0.45, 0, 'liso', azul);
  caja(X2 + 1.15, W - 0.85, G, 3.95, -0.45, 0, 'liso', azulOsc);
  const bx0 = X2 + 1.15, bx1 = W - 0.85;
  // upper window
  ventana('frente', bx0 + 0.65, bx1 - 0.65, 7.5, 9.85, 0, {vidrio: 0x7890a0, marco: blanco, grosor: 0.12, saliente: 0.12, nx: 6, ny: 2});
  // spandrel between floors
  caja(bx0, bx1, 6.75, 7.0, -0.2, 0, 'liso', blanco);
  // lower window
  ventana('frente', bx0 + 0.65, bx1 - 0.65, 4.45, 6.4, 0, {vidrio: 0x6b8291, marco: blanco, grosor: 0.12, saliente: 0.12, nx: 6, ny: 2});

  // ---------- shopfronts, recessed ----------
  const zs = 1.1;
  // left shops
  ventana('frente', 0.5, 2.0, 0.45, 2.7, zs, {vidrio: vidOsc, marco: 0x77797a, nx: 2, ny: 1});
  ventana('frente', 2.08, 3.0, 0.05, 2.7, zs, {vidrio: vidOsc, marco: 0x77797a});
  pano('frente', 3.5, X1 - 0.3, 0.05, 2.75, zs - 0.03, 'metal', 0x8d9194);
  for (let i = 1; i < 9; i++) caja(3.5, X1 - 0.3, i * 0.3, i * 0.3 + 0.03, zs - 0.06, zs, 'metal', 0x6f7376);
  // middle shop
  ventana('frente', X1 + 0.4, X1 + 2.9, 0.5, 2.7, zs, {vidrio: vidOsc, marco: 0x4a3a30, nx: 3, ny: 1});
  pano('frente', X1 + 3.05, X2 - 0.4, 0.02, 2.6, zs - 0.03, 'liso', oscuro);
  // blue building shops: dark open fronts with glazing
  const locales = [[X2 + 0.4, 15.0], [15.5, 18.7], [19.2, W - 0.5]];
  locales.forEach(([a, b], i) => {
    pano('frente', a, b, 0.02, 3.3, zs - 0.02, 'liso', oscuro);
    const m = a + (b - a) * 0.62;
    ventana('frente', a + 0.1, m, 0.75, 2.6, zs - 0.02, {vidrio: vidOsc, marco: i === 1 ? 0x7a4a2a : 0x3c3f3f, nx: 2, ny: 1});
    caja(a + 0.1, m, 0, 0.7, 0.65, zs, 'liso', [0x6d4a30, 0x9c2f28, 0x55603c][i]);
    ventana('frente', m + 0.1, b - 0.1, 0.05, 2.5, zs - 0.02, {vidrio: 0x2a3238, marco: 0x3c3f3f});
  });

  // sign bands
  caja(0.35, X1 - 0.2, 2.95, G, -0.08, zs, 'liso', 0xb02a26);
  caja(X1 + 0.2, X2 - 0.25, 2.95, G, -0.08, zs, 'liso', 0x7d2a22);
  caja(X2 + 0.3, W - 0.4, 3.05, G, -0.08, zs, 'liso', 0x3a3128);

  // awnings: red on the left, green on the right
  const toldo = (a, b, col, borde) => {
    const zf = -1.4, y0 = 2.75, y1 = 3.45;
    cuad([a, y0, zf], [b, y0, zf], [b, y1, -0.08], [a, y1, -0.08], 'liso', col);
    caja(a, b, y0 - 0.25, y0 + 0.02, zf - 0.03, zf + 0.02, 'liso', borde);
    for (const x of [a, b - 0.05]) caja(x, x + 0.05, y0 - 0.02, y0 + 0.04, zf, 0.02, 'metal', 0x55585a);
    for (const x of [a, b - 0.05]) caja(x, x + 0.05, y0, y1 - 0.02, -0.12, -0.06, 'metal', 0x55585a);
  };
  toldo(0.2, 6.2, 0xb5302b, 0x8e2320);
  toldo(6.75, 11.2, 0xa83a30, 0x84261f);
  toldo(11.8, 17.0, 0x2f6b45, 0x24533a);
  toldo(17.15, 22.5, 0x2f6b45, 0x24533a);

  // red menu boards against the piers
  caja(X1 - 0.65, X1 + 0.65, 0, 2.3, -0.2, 0, 'liso', 0xb3261f);
  aviso('frente', X1 - 0.6, X1 + 0.6, 1.6, 2.2, -0.22, 'MENÚ', {fondo: 0xc52b22, tinta: 0xffe9b0});
  for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
    pano('frente', X1 - 0.52 + c * 0.56, X1 - 0.04 + c * 0.56, 0.25 + r * 0.65, 0.78 + r * 0.65, -0.22, 'liso', (r + c) % 2 ? 0xe2b25c : 0xd9c7a2);
  }
  caja(X2 - 0.5, X2 + 0.45, 0, 2.1, -0.18, 0, 'liso', 0xa8281f);
  aviso('frente', X2 - 0.45, X2 + 0.4, 1.45, 2.0, -0.2, 'MENÚ', {fondo: 0xa8281f, tinta: 0xffffff});
  pano('frente', X2 - 0.4, X2 + 0.35, 0.3, 1.35, -0.2, 'liso', 0xdca955);

  // ---------- roofs ----------
  const azotea = (a, b, h, ph, col, zf) => {
    techo(a + 0.18, b - 0.18, zf, ZB - 0.18, h + 0.02, 'concreto', 0x77736b);
    caja(a, a + 0.18, h, h + ph, 0, ZB, 'concreto', col);
    caja(b - 0.18, b, h, h + ph, 0, ZB, 'concreto', col);
    caja(a, b, h, h + ph, ZB - 0.18, ZB, 'concreto', col);
  };
  azotea(0, X1, HB, 0.3, crema, 0.3);
  azotea(X1, X2, HS, 0.4, crema2, 0.25);
  azotea(X2, W, HA, 0.3, claro, 0.2);
  caja(X2, W, HA, HA + 0.3, 0, 0.2, 'liso', azul);
  // stair hut and water tank
  caja(X1 + 0.9, X2 - 0.9, HS, 14.25, 6.5, 9.8, 'concreto', 0xb3a996);
  caja(X1 + 0.75, X2 - 0.75, 14.25, 14.4, 6.35, 9.95, 'concreto', 0x807a70);
  pano('frente', X1 + 1.3, X1 + 2.2, HS + 0.05, HS + 2.0, 6.47, 'metal', 0x5d6265);
  caja(2.2, 3.7, HB, HB + 1.3, 7.2, 8.7, 'liso', 0x3b4a57);
  // skylight on the blue building
  caja(15.5, 19.0, HA, HA + 0.35, 5, 8, 'concreto', 0x9a978f);
  techo(15.65, 18.85, 5.15, 7.85, HA + 0.37, 'vidrio', 0x6f8794);

  // ---------- back ----------
  for (let f = 0; f < 3; f++) {
    const y = 4.4 + f * 2.75;
    for (const [a, b] of [[0.9, 2.5], [3.9, 5.5], [7.4, 8.6], [9.5, 10.7]]) {
      ventana('fondo', a, b, y, y + 1.3, ZB, {vidrio: vid, marco: 0x8b8b88, nx: 2});
    }
  }
  for (let f = 0; f < 2; f++) for (let i = 0; i < 4; i++) {
    const a = 12.4 + i * 2.55;
    ventana('fondo', a, a + 1.7, 4.6 + f * 3.3, 6.1 + f * 3.3, ZB, {vidrio: vid, marco: blanco, nx: 2});
  }
  for (const a of [2.6, 8.5, 16.5]) pano('fondo', a, a + 1, 0, 2.2, ZB + 0.02, 'metal', 0x63676a);

  // ---------- side party walls: floor slab lines ----------
  for (const y of [G, 6.6, 9.5]) {
    pano('izq', 0.1, ZB - 0.1, y, y + 0.22, -0.0 , 'concreto', 0xaaa08e);
  }
}
