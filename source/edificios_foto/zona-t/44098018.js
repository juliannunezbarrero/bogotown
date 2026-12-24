export const medidas = { ancho: 8.5, fondo: 14.4, alto: 6.46 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xb09a70, CON2 = 0x9c8660, BRICK = 0xb58d50, GROOVE = 0x6f5230;
  const PINK = 0xe9a3bf, WHITE = 0xe8e6e0, DARK = 0x25231f, GLASS = 0x36424a, BROWN = 0x3a2a20;
  const B = 14.3, G = 0.35, R = 1.1, XS = 4.15;

  // striped brick on a front-facing plane
  const ladr = (a0, a1, y0, y1, p) => {
    pano('frente', a0, a1, y0, y1, p - 0.01, 'ladrillo', BRICK);
    for (let y = y0 + 0.1; y < y1 - 0.03; y += 0.14)
      pano('frente', a0, a1, y, y + 0.03, p - 0.018, 'liso', GROOVE);
  };

  // ---- massing ----
  caja(0, 8.5, 0, 2.85, G, B, 'concreto', 0xa89a80);
  caja(0, 8.5, 2.85, 3.05, 0, B, 'concreto', CON);
  caja(0, XS, 3.05, 5.7, R, B, 'concreto', CON2);
  caja(XS, 8.5, 3.05, 5.7, 0, B, 'concreto', CON);
  caja(0, 0.18, 3.05, 5.7, 0, R, 'concreto', CON);
  caja(0, 8.5, 5.7, 5.82, 0, B, 'concreto', CON2);

  // ---- parapet and roof ----
  caja(0, 8.5, 5.82, 6.38, 0, 0.2, 'concreto', CON);
  caja(0, 8.5, 6.38, 6.46, -0.05, 0.25, 'concreto', 0x85714f);
  pano('frente', 0, 8.5, 5.68, 5.73, -0.01, 'liso', 0x7a6545);
  pano('frente', 0.4, 3.6, 6.24, 6.38, -0.01, 'concreto', 0x8f7a56);
  pano('frente', 4.8, 7.6, 6.28, 6.38, -0.01, 'concreto', 0x937e5a);
  caja(0, 0.15, 5.82, 6.2, 0.2, B, 'concreto', CON2);
  caja(8.35, 8.5, 5.82, 6.2, 0.2, B, 'concreto', CON2);
  caja(0.15, 8.35, 5.82, 6.05, B - 0.15, B, 'concreto', CON2);
  techo(0.15, 8.35, 0.2, B - 0.15, 5.84, 'concreto', 0x7d7a72);
  inclinado(0.15, 8.35, 6.15, 0.2, 5.86, 7.5, 'concreto', 0x8a867c);

  // ---- upper floor, left: recessed balcony ----
  ladr(0.18, 0.7, 3.05, 5.7, R);
  ladr(3.4, XS, 3.05, 5.7, R);
  pano('izq', 0, R, 3.05, 5.7, XS - 0.01, 'ladrillo', BRICK);
  for (let y = 3.15; y < 5.65; y += 0.14)
    pano('izq', 0, R, y, y + 0.03, XS - 0.018, 'liso', GROOVE);
  ventana('frente', 0.7, 3.4, 3.65, 5.5, R, {vidrio: GLASS, marco: 0x4a4640, nx: 5, ny: 2});
  ventana('frente', 2.65, 3.35, 3.08, 5.45, R - 0.03, {vidrio: 0x57636a, marco: 0xd8d6cf, nx: 2, ny: 3});
  pano('frente', 0.7, 2.6, 3.05, 3.65, R - 0.02, 'liso', 0xcfcac0);
  for (let i = 0; i <= 15; i++) {
    const x = 0.75 + i * 0.17;
    caja(x - 0.01, x + 0.01, 3.65, 5.5, R - 0.1, R - 0.05, 'metal', 0x5a5650);
  }
  for (let j = 0; j < 5; j++)
    caja(0.7, 3.4, 3.85 + j * 0.36, 3.87 + j * 0.36, R - 0.1, R, 'metal', 0x5a5650);
  baranda('frente', 0.18, XS, 3.05, 0.06, {alto: 0.9, color: 0x2c2a28, cada: 0.14});
  // clay pots and white planters standing on the balcony
  caja(0.28, 0.6, 3.05, 3.65, 0.25, 0.57, 'liso', 0x9a4a35);
  caja(3.7, 4.02, 3.05, 3.7, 0.25, 0.57, 'liso', 0x9a4a35);
  caja(0.75, 1.0, 3.05, 3.3, 0.25, 0.5, 'liso', WHITE);
  caja(1.1, 1.4, 3.05, 3.33, 0.25, 0.5, 'liso', 0x7d3b2e);
  caja(1.5, 1.8, 3.05, 3.3, 0.25, 0.5, 'liso', 0x7d3b2e);

  // ---- upper floor, right: brick and barred window ----
  ladr(XS, 5.2, 3.05, 5.7, 0);
  ladr(8.05, 8.3, 3.95, 5.7, 0);
  caja(5.2, 8.5, 3.05, 3.88, -0.04, 0, 'concreto', 0xbda67a);
  caja(5.15, 8.1, 3.88, 3.95, -0.1, 0, 'concreto', CON2);
  ventana('frente', 5.25, 8.0, 3.95, 5.62, 0, {vidrio: GLASS, marco: 0x4a4038, nx: 4, ny: 1});
  for (let i = 0; i <= 14; i++) {
    const x = 5.32 + i * 0.187;
    caja(x - 0.01, x + 0.01, 3.95, 5.62, -0.1, -0.07, 'metal', 0x554c44);
  }
  for (let j = 0; j < 5; j++)
    caja(5.25, 8.0, 4.1 + j * 0.33, 4.12 + j * 0.33, -0.1, 0, 'metal', 0x554c44);
  // side casements standing open
  for (const x of [5.2, 8.02]) {
    caja(x, x + 0.03, 4.0, 4.04, -0.5, 0, 'metal', 0x6a6258);
    caja(x, x + 0.03, 5.26, 5.3, -0.5, 0, 'metal', 0x6a6258);
    caja(x, x + 0.03, 4.0, 5.3, -0.5, -0.46, 'metal', 0x6a6258);
    caja(x + 0.01, x + 0.02, 4.04, 5.26, -0.46, 0, 'vidrio', 0x8a979c);
  }
  // tilted top vents
  for (const x of [5.4, 7.2])
    cuad([x, 5.6, -0.03], [x + 0.65, 5.6, -0.03], [x + 0.65, 5.38, -0.32], [x, 5.38, -0.32], 'vidrio', 0x7d898e);

  // ---- ground floor, left: pink shop ----
  caja(0, 0.5, 0, 2.85, G - 0.12, G, 'liso', PINK);
  caja(3.42, 4.0, 0, 2.85, G - 0.12, G, 'liso', PINK);
  caja(0.5, 3.42, 2.4, 2.85, G - 0.12, G, 'liso', PINK);
  caja(0.5, 2.35, 0, 0.45, G - 0.2, G, 'liso', WHITE);
  ventana('frente', 0.5, 2.35, 0.45, 2.4, G, {vidrio: 0x4a4448, marco: WHITE, nx: 2, ny: 1});
  for (let i = 1; i < 11; i++) {
    const x = 0.5 + i * 0.168;
    caja(x - 0.007, x + 0.007, 0.45, 2.4, G - 0.05, G, 'metal', 0x8b8588);
  }
  // white tiered display seen against the glass
  [[0.95, 1.2, 1.05], [1.2, 1.5, 1.45], [1.5, 1.75, 1.15], [1.75, 1.95, 0.85]].forEach(d =>
    pano('frente', d[0], d[1], 0.45, d[2], G - 0.055, 'liso', 0xe4dfdc));
  // entrance
  caja(2.35, 3.42, 0, 0.12, 0.02, G, 'liso', 0x3f7d45);
  ventana('frente', 2.35, 2.92, 0.12, 2.4, G, {vidrio: 0x6b4350, marco: WHITE});
  ventana('frente', 2.92, 3.42, 0.12, 2.4, G, {vidrio: 0x3c4246, marco: WHITE, ny: 2});
  // sign
  caja(0.85, 3.5, 2.62, 3.32, -0.1, 0, 'liso', PINK);
  aviso('frente', 0.9, 3.45, 2.66, 3.28, -0.115, 'Cherry', {fondo: 0xeaa6c1, tinta: 0xfff6e0});
  // flower garland under the sign
  const FL = [0xe8a0b0, 0x3f5a35, 0xf0d5cc, 0xc9607c, 0x4a6840];
  for (let i = 0; i < 30; i++) {
    const x = 0.45 + i * 0.1, y = 2.38 + ((i * 7) % 5) * 0.03;
    caja(x, x + 0.13, y, y + 0.15, G - 0.24 - ((i * 3) % 4) * 0.015, G - 0.1, 'liso', FL[(i * 3) % 5]);
    caja(x + 0.03, x + 0.12, y + 0.13, y + 0.25, G - 0.22, G - 0.1, 'liso', FL[(i * 2 + 1) % 5]);
  }

  // ---- ground floor, middle: brown house door ----
  caja(4.0, 4.9, 2.35, 2.85, G - 0.04, G, 'concreto', CON2);
  caja(4.0, 4.9, 0, 2.35, G - 0.04, G, 'metal', BROWN);
  ventana('frente', 4.08, 4.82, 1.0, 2.28, G - 0.04, {vidrio: 0x2a2624, marco: 0x4b382b, nx: 2, ny: 1});
  for (let i = 0; i < 8; i++) {
    const x = 4.09 + i * 0.1;
    caja(x, x + 0.025, 0.08, 2.28, G - 0.12, G - 0.04, 'metal', 0x503a2c);
  }
  caja(4.05, 4.86, 0.95, 1.02, G - 0.13, G - 0.04, 'metal', 0x503a2c);
  ladr(4.9, 5.45, 0, 2.85, G);

  // ---- ground floor, right: Alfonso Giraldo ----
  caja(5.45, 7.85, 2.42, 2.85, G - 0.15, G, 'liso', DARK);
  aviso('frente', 5.47, 7.83, 2.45, 2.82, G - 0.165, 'ALFONSO GIRALDO AG', {fondo: 0x1c1b1a, tinta: 0xd8d6d0});
  ventana('frente', 5.45, 6.35, 0, 2.42, G, {vidrio: 0x23272a, marco: 0x1c1a19, nx: 2, ny: 2});
  for (let i = 0; i < 8; i++) {
    const x = 5.53 + i * 0.105;
    caja(x, x + 0.015, 0.05, 2.38, G - 0.08, G, 'metal', 0x181716);
  }
  pano('frente', 5.52, 6.28, 0.08, 1.15, G - 0.03, 'metal', 0x2b2927);
  caja(6.35, 7.85, 0, 0.5, G - 0.08, G, 'liso', WHITE);
  ventana('frente', 6.35, 7.85, 0.5, 2.42, G, {vidrio: 0x2c3236, marco: 0x1c1a19});
  aviso('frente', 6.7, 7.5, 1.3, 1.65, G - 0.02, 'AG', {fondo: 0x2c3236, tinta: 0xc9cccb});
  aviso('frente', 6.6, 7.6, 1.1, 1.27, G - 0.02, 'ALFONSO GIRALDO', {fondo: 0x2c3236, tinta: 0xc9cccb});
  ladr(7.85, 8.5, 0, 2.85, G);
  caja(8.05, 8.32, 1.45, 1.8, G - 0.1, G, 'metal', 0xb9b8b2);

  // ---- back facade ----
  pano('fondo', 0, 8.5, 0, 5.7, B + 0.01, 'liso', 0xb8ab92);
  for (const x of [0.8, 3.4, 6.0])
    ventana('fondo', x, x + 1.7, 3.95, 5.3, B + 0.01, {vidrio: GLASS, marco: 0x5a544c, nx: 2});
  ventana('fondo', 0.8, 2.5, 1.0, 2.3, B + 0.01, {vidrio: GLASS, marco: 0x5a544c, nx: 2});
  ventana('fondo', 6.0, 7.7, 1.0, 2.3, B + 0.01, {vidrio: GLASS, marco: 0x5a544c, nx: 2});
  pano('fondo', 3.7, 4.7, 0, 2.2, B + 0.03, 'metal', BROWN);
}
