export const medidas = { ancho: 17.0, fondo: 33.1, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xf1f2f1, GR = 0xc3c6c9, AZ = 0x2f55c4, AZ2 = 0x2848a8;
  const FROST = 0x93a5a5, OSC = 0x59666a, NEG = 0x1c2023;
  const F = 3.5, G = 3.7, W = 12.9, H = 8.0, ZB = 32.9;

  // ---------- WHITE HALL: massing ----------
  caja(0, W, 0, 6.9, 5.0, ZB, 'liso', 0xdcdcd8);
  caja(1.42, 2.95, 0, 3.5, G, 5.0, 'liso', BL);
  caja(4.4, W, 0, 6.9, G, 5.0, 'liso', BL);
  caja(1.42, 4.4, 3.5, 6.9, G, 5.0, 'liso', BL);
  caja(0, 1.42, 0, H, F, 5.0, 'liso', GR);
  // slightly oblique grey wall at the left end
  cuad([0, 0, 3.02], [1.42, 0, F], [1.42, H, F], [0, H, 3.02], 'liso', GR);
  cuad([0, 0, 3.02], [0, 0, F], [0, H, F], [0, H, 3.02], 'liso', GR);
  cuad([0, H, 3.02], [1.42, H, F], [0.7, H, F], [0, H, F], 'liso', GR);

  // parapets
  caja(1.42, W, 6.75, H, F, 4.1, 'liso', BL);
  caja(1.42, W, H, H + 0.05, F - 0.03, 4.13, 'metal', 0xd9dbdb);
  caja(0, 0.25, 6.9, 7.5, 5.0, ZB, 'liso', 0xd2d2ce);
  caja(W - 0.25, W, 6.9, 7.5, 4.1, ZB, 'liso', 0xd2d2ce);
  caja(0.25, W - 0.25, 6.9, 7.8, ZB - 0.25, ZB, 'liso', 0xd2d2ce);

  // shallow metal gable roof behind the parapet
  const xm = W / 2, z0 = 4.1, z1 = ZB - 0.25;
  cuad([0.25, 6.95, z0], [xm, 7.7, z0], [xm, 7.7, z1], [0.25, 6.95, z1], 'metal', 0x9a9fa1);
  cuad([xm, 7.7, z0], [W - 0.25, 6.95, z0], [W - 0.25, 6.95, z1], [xm, 7.7, z1], 'metal', 0x9a9fa1);
  caja(xm - 0.15, xm + 0.15, 7.62, 7.76, z0, z1, 'metal', 0x858a8c);
  const yr = (x) => 6.95 + 0.75 * (1 - Math.abs(x - xm) / (xm - 0.25));
  for (let i = 0; i < 4; i++) {
    const a = 8 + i * 6;
    for (const [xa, xb] of [[2.4, 4.6], [8.3, 10.5]]) {
      cuad([xa, yr(xa) + 0.05, a], [xb, yr(xb) + 0.05, a], [xb, yr(xb) + 0.05, a + 2.4], [xa, yr(xa) + 0.05, a + 2.4], 'vidrio', 0xa9bcc0);
    }
  }

  // ---------- WHITE FRONT: steel frame ----------
  caja(1.42, 1.6, 0, 6.75, F, G, 'metal', BL);
  caja(4.4, 4.62, 0, 6.75, F, G, 'metal', BL);
  caja(8.72, 8.94, 0, 6.75, F, G, 'metal', BL);
  caja(12.72, W, 0, 6.75, F, G, 'metal', BL);
  caja(1.6, 12.72, 3.48, 3.72, F + 0.02, G, 'metal', BL);
  caja(4.62, 12.72, 0, 0.12, F + 0.02, G, 'metal', 0xd5d7d7);
  caja(1.42, W, 6.66, 6.75, F - 0.05, G, 'metal', 0xdfe1e1);

  // upper left bay: clear glass with blinds and street number
  ventana('frente', 1.6, 4.4, 3.72, 6.66, G, { vidrio: OSC, marco: BL, grosor: 0.06 });
  for (let i = 0; i < 17; i++) {
    const y = 4.42 + i * 0.13;
    caja(1.68, 4.32, y, y + 0.045, G - 0.05, G, 'liso', 0x8b9698);
  }
  aviso('frente', 1.68, 4.25, 3.8, 4.32, G - 0.07, 'CRA 15 #100 83', { fondo: 0x7d898a, tinta: 0x15181a });

  // two wide bays, both levels: frosted film with clear lines
  for (const [a, b] of [[4.62, 8.72], [8.94, 12.72]]) {
    ventana('frente', a, b, 3.72, 6.66, G, { vidrio: FROST, marco: BL, grosor: 0.06 });
    ventana('frente', a, b, 0.12, 3.48, G, { vidrio: FROST, marco: BL, grosor: 0.06 });
    caja(a + 0.07, b - 0.07, 5.62, 6.59, G - 0.035, G, 'vidrio', OSC);
    for (let i = 0; i < 8; i++) {
      const y = 5.68 + i * 0.115;
      caja(a + 0.07, b - 0.07, y, y + 0.04, G - 0.055, G, 'liso', 0x87938f);
    }
    for (const y of [4.38, 5.02]) caja(a + 0.07, b - 0.07, y, y + 0.045, G - 0.045, G, 'liso', 0x4d595b);
    for (const y of [0.82, 1.5, 2.18, 2.84]) caja(a + 0.07, b - 0.07, y, y + 0.04, G - 0.045, G, 'liso', 0x66757a);
  }

  // entrance: glazed leaf with notices + recessed opening
  ventana('frente', 1.6, 2.95, 0.05, 3.48, G, { vidrio: 0x8fa09f, marco: BL, grosor: 0.13, saliente: 0.08 });
  caja(1.7, 2.85, 1.02, 1.16, G - 0.08, G, 'metal', BL);
  for (const [x, y] of [[1.8, 1.65], [2.1, 1.75], [2.4, 1.6], [2.1, 1.3], [2.4, 1.2], [1.85, 1.28]]) {
    caja(x, x + 0.25, y, y + 0.33, G - 0.06, G, 'liso', 0xf8f8f4);
  }
  caja(2.95, 4.4, 0, 0.04, G, 5.0, 'concreto', 0x9b9a95);
  pano('frente', 2.95, 4.4, 0.04, 3.5, 4.98, 'liso', NEG);
  ventana('frente', 2.95, 4.4, 0.04, 3.5, 4.97, { vidrio: 0x2c3438, marco: 0x55595b, nx: 2 });
  caja(2.98, 4.37, 2.62, 2.72, 4.86, 4.98, 'metal', 0x6b7072);
  caja(2.88, 2.98, 0, 3.48, F + 0.04, G + 0.05, 'metal', BL);

  // small facade items
  caja(8.77, 8.89, 1.95, 2.13, F - 0.03, F, 'liso', 0xb3231f);
  caja(0.35, 0.68, 1.25, 1.95, 3.05, F, 'metal', 0x55595c);
  caja(0.4, 0.55, 3.0, 3.2, 3.06, F, 'metal', 0x33373a);
  caja(0.85, 0.92, 5.6, 5.67, 3.02, F, 'metal', 0x8a8d8f);
  caja(0.76, 1.0, 5.45, 5.62, 3.01, 3.25, 'metal', 0x9da1a3);

  // ---------- BLUE VOLUME (projects forward on the right) ----------
  const X0 = 12.9, X1 = 16.8, HB = 8.75, D0 = 13.65, D1 = 15.45;
  caja(X0, X1, 0, HB, 0.7, 14, 'liso', AZ);
  caja(X0, D0, 0, HB, 0, 0.7, 'liso', AZ);
  caja(D1, X1, 0, HB, 0, 0.7, 'liso', AZ);
  caja(D0, D1, 3.85, HB, 0, 0.7, 'liso', AZ);
  caja(D0, D1, 0, 0.62, 0, 0.7, 'concreto', 0xa19f98);
  // parapet cap and roof
  caja(X0, X1, HB, HB + 0.07, 0, 0.18, 'metal', 0x23283a);
  caja(X0, X0 + 0.15, HB, HB + 0.07, 0.18, 14, 'metal', 0x23283a);
  caja(X1 - 0.15, X1, HB, HB + 0.07, 0.18, 14, 'metal', 0x23283a);
  techo(X0 + 0.15, X1 - 0.15, 0.18, 14, HB + 0.02, 'concreto', 0x85867f);
  // lower rear body
  caja(X0, X1, 0, 7.0, 14, ZB, 'liso', 0xc9c8c2);
  techo(X0, X1, 14, ZB, 7.02, 'concreto', 0x8b8c87);
  caja(X1 - 0.2, X1, 7.0, 7.4, 14, ZB, 'liso', 0xc9c8c2);
  caja(X0, X1 - 0.2, 7.0, 7.4, ZB - 0.2, ZB, 'liso', 0xc9c8c2);

  // shop: roller shutter, dark interior, shelves, steps
  pano('frente', D0, D1, 0.62, 3.85, 0.68, 'liso', 0x2a2523);
  ventana('frente', D0, D0 + 0.7, 0.62, 2.85, 0.6, { vidrio: 0x3b4648, marco: 0xb9bcbd, nx: 1, ny: 4 });
  const cols = [0xb8432f, 0xd9b23c, 0x4d8a4a, 0xd8d4c8];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const x = D0 + 0.85 + i * 0.22, y = 0.95 + j * 0.45;
    caja(x, x + 0.16, y, y + 0.24, 0.58, 0.7, 'liso', cols[(i + j * 3) % 4]);
  }
  caja(D0, D1, 2.8, 3.85, 0.05, 0.3, 'metal', 0xb4bfd4);
  for (let i = 0; i < 8; i++) {
    const y = 2.84 + i * 0.125;
    caja(D0, D1, y, y + 0.045, 0.02, 0.05, 'metal', 0x7f90b8);
  }
  caja(D0 + 0.8, D0 + 1.0, 2.95, 3.12, 0, 0.05, 'liso', 0x2448a5);
  caja(D0 - 0.06, D0, 0.62, 3.9, -0.03, 0.1, 'metal', AZ2);
  caja(D1, D1 + 0.06, 0.62, 3.9, -0.03, 0.1, 'metal', AZ2);
  caja(D0 - 0.06, D1 + 0.06, 3.85, 3.93, -0.05, 0.1, 'metal', AZ2);
  caja(D0 - 0.1, D1 + 0.05, 0, 0.62, -0.45, 0, 'concreto', 0xa9a79f);
  caja(D0 - 0.1, D1 + 0.05, 0, 0.31, -0.85, -0.45, 'concreto', 0xb1afa7);

  // black menu board
  caja(13.0, 13.55, 1.6, 2.75, -0.04, 0, 'liso', 0x17181a);
  aviso('frente', 13.02, 13.53, 2.48, 2.72, -0.05, 'TIENDA', { fondo: 0x17181a, tinta: 0xf0d02c });
  const menu = ['FOTOCOPIAS', 'EXPRESO', 'AMERICANO', 'CAPUCCINO', 'CHOCOLATE', 'EMPANADAS'];
  for (let i = 0; i < menu.length; i++) {
    const y = 2.31 - i * 0.135;
    aviso('frente', 13.04, 13.51, y, y + 0.125, -0.05, menu[i], { fondo: 0x17181a, tinta: 0xe9e4c8 });
  }

  // floodlights at the top of the blue wall
  for (const x of [13.25, 14.75]) {
    caja(x - 0.03, x + 0.03, 8.55, 8.61, -0.6, 0, 'metal', 0x23262b);
    caja(x - 0.15, x + 0.15, 8.2, 8.56, -0.66, -0.52, 'metal', 0x2b3038);
  }

  // ---------- BACK ----------
  rejilla(0.8, 12.2, 3.9, 6.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0 + 0.3, y1 - 0.3, ZB, { vidrio: 0x6f8086, marco: 0xe2e4e4, nx: 3 });
  });
  ventana('fondo', 1.5, 4.5, 0.9, 2.7, ZB, { vidrio: 0x6f8086, marco: 0xe2e4e4, nx: 3 });
  ventana('fondo', 8.4, 11.4, 0.9, 2.7, ZB, { vidrio: 0x6f8086, marco: 0xe2e4e4, nx: 3 });
  caja(5.9, 7.0, 0, 2.3, ZB, ZB + 0.04, 'metal', 0x7b8083);
  ventana('fondo', 13.9, 15.8, 4.2, 5.7, ZB, { vidrio: 0x6f8086, marco: 0xe2e4e4, nx: 2 });
  ventana('fondo', 13.9, 15.8, 1.0, 2.5, ZB, { vidrio: 0x6f8086, marco: 0xe2e4e4, nx: 2 });
}
