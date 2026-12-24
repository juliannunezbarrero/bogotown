export const medidas = { ancho: 15.2, fondo: 24.3, alto: 10.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaec, W2 = 0xdcdee1, GR = 0xb9bcc0, DK = 0x1b1c1f, RED = 0xb3262b;
  const ALU = 0xc9ccd0, GL = 0x7d8d98, CUR = 0xb4bcca, SLAB = 0x8f8f8c;
  const L = 0.08, R = 15.0, F = 0.7, G = 1.3, C = 1.8;

  // ---------- MASSING ----------
  caja(L, R, 0, 3.3, C, 13.8, 'liso', W);
  caja(L, R, 3.3, 6.6, F, 13.8, 'liso', W);
  caja(L, 14.4, 0, 6.2, 13.8, 19.6, 'liso', W2);
  caja(L, 13.4, 0, 6.2, 19.6, 24.1, 'liso', W2);
  caja(L, 5.0, 6.6, 9.0, F, 12, 'liso', W);

  // ---------- GROUND FLOOR WALLS ----------
  const piers = [[L, 1.2], [4.4, 5.0], [7.9, 8.7], [11.5, 12.1], [14.5, R]];
  for (const [a, b] of piers) caja(a, b, 0, 2.65, G, C, 'liso', W);
  caja(L, R, 2.65, 3.3, G, C, 'liso', W);
  for (const [a, b] of piers) pano('frente', a, b, 0, 0.22, G - 0.01, 'liso', GR);

  // cafe: dark open front with display cases
  pano('frente', 1.2, 4.4, 0, 2.65, C - 0.02, 'liso', DK);
  ventana('frente', 1.25, 2.2, 0.75, 2.0, C - 0.12, {vidrio: 0x8c8674, marco: ALU, ny: 3});
  caja(1.25, 2.2, 0, 0.75, C - 0.12, C, 'metal', ALU);
  caja(1.25, 2.2, 0.75, 2.0, C - 0.11, C, 'liso', 0x55503f);
  ventana('frente', 3.4, 4.35, 0.9, 1.95, C - 0.04, {vidrio: 0x7a6c58, marco: ALU, ny: 2});
  caja(3.4, 4.35, 0, 0.9, C - 0.2, C, 'liso', 0x6b3a2a);
  ventana('frente', 2.3, 3.3, 0.05, 2.45, C - 0.03, {vidrio: 0x2a2b2d, marco: 0x3a3230, nx: 2});
  // menu boards on the left pier
  aviso('frente', 0.62, 1.12, 0.45, 1.85, G - 0.03, 'MENU', {fondo: 0xe3c53a, tinta: 0x222222});
  pano('frente', 0.15, 0.5, 1.8, 2.45, G - 0.02, 'liso', 0x7fb59a);

  // Pharmaskin: glazed shopfront
  ventana('frente', 5.0, 7.9, 0.05, 2.35, C - 0.03, {vidrio: 0x9fb0b2, marco: ALU, nx: 3});
  caja(5.0, 7.9, 2.35, 2.65, G + 0.1, C, 'metal', GR);
  pano('frente', 6.75, 6.82, 0.9, 1.5, C - 0.11, 'metal', 0xe8e8e8);

  // Inter Rapidisimo and stationery shop
  const shop = (a, b) => {
    ventana('frente', a, b, 0.05, 2.45, C - 0.03, {vidrio: 0x4f5559, marco: 0x55585c, nx: 3, ny: 4, grosor: 0.05});
    caja(a, b, 2.45, 2.65, G + 0.1, C, 'metal', 0x77797c);
  };
  shop(8.7, 11.5);
  shop(12.1, 14.5);
  for (const x of [8.72, 11.4, 12.12, 14.4]) caja(x, x + 0.08, 0, 2.5, G + 0.12, C, 'metal', 0x777a7e);

  // ---------- SIGNS ----------
  caja(8.3, 14.5, 2.62, 3.28, G - 0.2, G, 'liso', 0x25262a);
  aviso('frente', 8.85, 10.0, 3.02, 3.25, G - 0.23, 'INTER', {fondo: 0x25262a, tinta: 0xe8632a});
  aviso('frente', 8.75, 12.5, 2.65, 3.02, G - 0.23, 'RAPIDISIMO', {fondo: 0x25262a, tinta: 0xffffff});
  aviso('frente', 12.7, 14.48, 2.96, 3.26, G - 0.23, 'PAPELERIA', {fondo: 0xd9dbd3, tinta: 0x222222});
  aviso('frente', 12.7, 14.48, 2.64, 2.96, G - 0.23, 'INTERNET', {fondo: 0xd9dbd3, tinta: 0x222222});

  caja(5.35, 9.5, 3.33, 4.2, F - 0.22, F, 'liso', 0xdfe3e8);
  aviso('frente', 5.6, 6.5, 3.56, 3.98, F - 0.25, 'PHS', {fondo: 0xa8359a, tinta: 0x2b2360});
  aviso('frente', 6.65, 9.4, 3.42, 4.12, F - 0.25, 'Pharmaskin', {fondo: 0xdfe3e8, tinta: 0x2c3f7c});

  // ---------- RED AWNING ----------
  const az = -0.3;
  cuad([L, 3.42, F - 0.02], [5.3, 3.42, F - 0.02], [5.3, 2.98, az], [L, 2.98, az], 'liso', RED);
  caja(L, 5.3, 2.66, 2.98, az, az + 0.04, 'liso', RED);
  for (const x of [L, 5.3])
    cuad([x, 3.42, F - 0.02], [x, 2.98, az], [x, 2.66, az], [x, 2.98, F - 0.02], 'liso', 0x96202a);
  aviso('frente', 0.35, 1.25, 2.69, 2.95, az - 0.03, 'Coca-Cola', {fondo: RED, tinta: 0xffffff});
  aviso('frente', 1.4, 4.1, 2.69, 2.95, az - 0.03, 'RESTAURANTE CAFETERIA EL LAGO', {fondo: RED, tinta: 0xffffff});
  aviso('frente', 4.25, 5.15, 2.69, 2.95, az - 0.03, 'Coca-Cola', {fondo: RED, tinta: 0xffffff});

  // ---------- SECOND FLOOR ----------
  // left bay
  const B = 0.35;
  caja(L, 4.15, 3.43, 6.42, B, F, 'liso', W);
  caja(L, 4.2, 4.66, 4.74, B - 0.08, F, 'liso', W2);
  ventana('frente', 0.12, 4.08, 4.76, 6.3, B, {vidrio: 0x93a3ad, marco: 0xdfe2e4, nx: 3, grosor: 0.05});
  // small bathroom windows
  ventana('frente', 4.35, 4.78, 5.65, 6.12, F, {vidrio: 0x3c444a, marco: ALU});
  ventana('frente', 9.12, 9.54, 5.65, 6.12, F, {vidrio: 0x3c444a, marco: ALU});
  // central bay with curtains
  caja(5.2, 8.95, 4.38, 6.6, 0.38, F, 'liso', W);
  caja(5.12, 9.02, 4.3, 4.4, 0.28, F, 'liso', W2);
  caja(5.12, 9.02, 6.5, 6.62, 0.28, F, 'liso', W2);
  ventana('frente', 5.32, 8.83, 4.44, 6.46, 0.38, {vidrio: GL, marco: 0xe4e6e8, nx: 4, grosor: 0.09});
  for (const [a, b] of [[5.44, 6.12], [6.28, 6.95], [7.95, 8.72]])
    pano('frente', a, b, 4.56, 6.34, 0.355, 'vidrio', CUR);
  // right bay with white blinds
  caja(9.9, 13.6, 3.33, 6.6, 0.4, F, 'liso', W);
  caja(9.9, 13.65, 4.58, 4.66, 0.32, F, 'liso', W2);
  ventana('frente', 10.0, 13.5, 4.7, 6.4, 0.4, {vidrio: 0xb9bfc1, marco: 0xe4e6e8, nx: 2, grosor: 0.08});
  rejilla(10.1, 13.4, 4.8, 6.32, 2, 9, (a, b, c, d) => {
    pano('frente', a, b, c, d, 0.35, 'liso', 0xdfe1df);
  }, {margenX: 0.06, margenY: 0.028});
  // downpipes
  for (const x of [13.8, 14.12]) caja(x, x + 0.1, 3.3, 6.6, F - 0.11, F, 'liso', 0xd5d8db);
  caja(14.6, 14.7, 0, 3.3, G - 0.1, G, 'liso', 0xd5d8db);

  // ---------- MAIN ROOF AND TERRACE ----------
  techo(5.0, R, F, 13.8, 6.62, 'concreto', SLAB);
  caja(9.6, R, 6.55, 6.76, 0.22, 1.3, 'liso', W);
  caja(5.0, 10.8, 6.6, 7.0, F, F + 0.18, 'liso', W);
  caja(10.8, R, 6.6, 6.95, F + 0.3, F + 0.48, 'liso', W);
  caja(R - 0.16, R, 6.6, 7.1, F + 0.3, 13.8, 'liso', W);
  caja(5.0, R, 6.6, 7.1, 13.64, 13.8, 'liso', W);
  // planted hedge at the terrace edge
  caja(5.02, 10.8, 6.62, 7.1, F + 0.18, F + 0.8, 'concreto', 0x6d6558);
  const greens = [0x4a6330, 0x3d5529, 0x5b7538, 0x476034];
  for (let i = 0; i < 29; i++) {
    const x = 5.02 + i * 0.199;
    const h = 8.05 + 0.16 * Math.sin(i * 1.9) + 0.1 * Math.sin(i * 0.7) + (i > 24 ? 0.18 : 0);
    const z = F + 0.1 + 0.07 * Math.sin(i * 2.7);
    caja(x, x + 0.2, 6.95, h, z, F + 0.85, 'concreto', greens[i % 4]);
    const y = 7.1 + 0.2 * (i % 4);
    caja(x, x + 0.2, y, y + 0.3, z - 0.09, z + 0.02, 'concreto', greens[(i + 2) % 4]);
  }
  for (const [a, b, y] of [[5.5, 6.0, 6.7], [6.8, 7.0, 6.8], [9.9, 10.5, 6.62], [8.3, 8.6, 6.75]])
    caja(a, b, y, 7.15, F - 0.07, F + 0.1, 'concreto', 0x66703f);
  // clay planters
  for (let i = 0; i < 3; i++) {
    const x = 11.0 + i * 0.85;
    caja(x, x + 0.78, 6.62, 7.18, F + 0.5, F + 0.9, 'ladrillo', 0xb0623c);
    for (let k = 0; k < 5; k++) {
      const q = x + 0.08 + k * 0.14;
      caja(q, q + 0.04, 7.15, 7.6 + 0.12 * ((k + i) % 3), F + 0.66, F + 0.72, 'liso', 0x65783f);
    }
  }

  // ---------- THIRD FLOOR (LEFT) ----------
  caja(L, 5.0, 7.18, 7.27, F - 0.08, F, 'liso', W2);
  ventana('frente', 0.3, 3.6, 7.3, 8.75, F, {vidrio: 0xa3adb4, marco: 0xdfe2e4, nx: 4, grosor: 0.06});
  for (let i = 0; i < 12; i++) {
    const x = 0.42 + i * 0.265;
    pano('frente', x, x + 0.13, 7.4, 8.65, F - 0.03, 'vidrio', 0xc7ccd1);
  }
  ventana('frente', 3.75, 4.85, 8.2, 8.75, F, {vidrio: 0x5c666d, marco: 0xdfe2e4, nx: 2});
  ventana('der', 2.6, 3.5, 6.65, 8.7, 5.0, {vidrio: 0x4d565c, marco: ALU});
  ventana('der', 4.4, 6.6, 7.5, 8.6, 5.0, {vidrio: GL, marco: ALU, nx: 3});
  // corrugated roof, low pitch
  caja(L, 5.12, 9.0, 9.1, F - 0.25, 12.1, 'liso', 0xa5a6a3);
  inclinado(L, 5.12, 9.12, F - 0.25, 9.4, 6.4, 'concreto', 0x8b8d8b);
  cuad([L, 9.4, 6.4], [5.12, 9.4, 6.4], [5.12, 9.12, 12.1], [L, 9.12, 12.1], 'concreto', 0x8b8d8b);
  for (const x of [L, 5.12])
    cuad([x, 9.1, F - 0.25], [x, 9.4, 6.4], [x, 9.1, 12.1], [x, 9.1, 6.4], 'liso', W2);
  for (let i = 0; i < 17; i++) {
    const x = 0.12 + i * 0.3;
    caja(x, x + 0.13, 9.08, 9.15, F - 0.29, F - 0.1, 'concreto', 0x777977);
  }
  // metal flue
  caja(4.25, 4.47, 9.05, 9.95, 1.8, 2.02, 'metal', 0xb8babb);
  caja(4.12, 4.6, 9.95, 10.03, 1.67, 2.15, 'metal', 0xb8babb);
  caja(4.24, 4.48, 10.03, 10.14, 1.79, 2.03, 'metal', 0xa5a7a8);

  // ---------- LEFT SIDE ----------
  pano('izq', G, 24.1, 0, 0.35, L - 0.015, 'concreto', 0x9b9a96);
  for (const z of [4.5, 9.0, 15.5, 20.5])
    ventana('izq', z, z + 1.3, 4.7, 5.8, L, {vidrio: GL, marco: ALU, nx: 2});
  ventana('izq', 5.0, 6.6, 7.5, 8.5, L, {vidrio: GL, marco: ALU, nx: 2});

  // ---------- RIGHT SIDE ----------
  pano('der', C, 13.8, 0, 0.35, R + 0.015, 'concreto', 0x9b9a96);
  for (const z of [4.0, 8.0, 11.2])
    ventana('der', z, z + 1.4, 4.7, 5.9, R, {vidrio: GL, marco: ALU, nx: 2});
  ventana('der', 15.8, 17.4, 4.6, 5.7, 14.4, {vidrio: GL, marco: ALU, nx: 2});
  ventana('der', 21.0, 22.6, 4.6, 5.7, 13.4, {vidrio: GL, marco: ALU, nx: 2});

  // ---------- BACK ----------
  rejilla(0.6, 12.9, 4.4, 5.8, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 24.1, {vidrio: GL, marco: ALU, nx: 3});
  }, {margenX: 0.5, margenY: 0.05});
  ventana('fondo', 2.0, 4.2, 1.1, 2.4, 24.1, {vidrio: GL, marco: ALU, nx: 2});
  ventana('fondo', 9.0, 11.2, 1.1, 2.4, 24.1, {vidrio: GL, marco: ALU, nx: 2});
  pano('fondo', 6.2, 7.2, 0, 2.2, 24.12, 'metal', 0x6d7073);
  ventana('fondo', 1.2, 3.6, 7.5, 8.6, 12, {vidrio: GL, marco: ALU, nx: 3});

  // rear roofs and parapets
  techo(L, 14.4, 13.8, 19.6, 6.22, 'concreto', SLAB);
  techo(L, 13.4, 19.6, 24.1, 6.22, 'concreto', SLAB);
  caja(L, L + 0.15, 6.2, 6.6, 13.8, 24.1, 'liso', W2);
  caja(14.25, 14.4, 6.2, 6.6, 13.8, 19.6, 'liso', W2);
  caja(13.4, 14.4, 6.2, 6.6, 19.45, 19.6, 'liso', W2);
  caja(13.25, 13.4, 6.2, 6.6, 19.45, 24.1, 'liso', W2);
  caja(L, 13.4, 6.2, 6.6, 23.95, 24.1, 'liso', W2);
  techo(L, 5.0, 12, 13.8, 6.62, 'concreto', SLAB);
  // water tank
  caja(10.6, 11.8, 6.6, 7.7, 10.4, 11.6, 'liso', 0x3b4a5c);
}
