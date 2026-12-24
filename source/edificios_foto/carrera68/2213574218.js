export const medidas = { ancho: 11.6, fondo: 18, alto: 14.6 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.6, D = 18, L = 0.5;
  const STONE = 0xc8ad7b, BAND = 0xb58a4a, CREAM = 0xd2bd93, WHITE = 0xe2e0da;
  const RED = 0xc4202b, ORANGE = 0xe59a2c, GREY = 0x8d8a84, FRAME = 0xd9dcdb;
  const GLASS = 0x56666c, DARK = 0x23292c, ALU = 0xc3c9ca, SKYGL = 0x9db0b6;

  // ---------- main volumes ----------
  caja(L + 0.35, W, 0, 3.3, 0.35, D, 'concreto', 0x77736c);      // recessed ground floor
  caja(L, W, 3.2, 10, 0, D, 'ladrillo', STONE);                  // two stone-clad storeys
  pano('fondo', L, W, 3.2, 10, D, 'concreto', 0xb3a78f);

  // ---------- ground floor, main street ----------
  caja(L, 1.4, 0, 3.25, 0, 0.9, 'concreto', GREY);               // corner pillar
  ventana('frente', 1.4, 4.1, 0.05, 2.75, 0.35, {vidrio: DARK, marco: 0x3a3a3a, nx: 3, ny: 1});
  caja(1.4, 4.1, 2.75, 3.25, 0.15, 0.4, 'metal', 0x9a9c9a);
  caja(1.4, 4.1, 0, 0.06, 0.05, 0.4, 'concreto', 0x9b9890);
  caja(4.1, 4.9, 0, 3.25, 0, 0.4, 'concreto', 0x7c776f);
  // roller shutter with its poster and graffiti
  caja(4.9, 7.6, 0, 3.25, 0.18, 0.4, 'metal', 0xb9bcbc);
  for (let i = 0; i < 15; i++) {
    const y = 0.15 + i * 0.2;
    caja(4.9, 7.6, y, y + 0.03, 0.15, 0.2, 'metal', 0x8e9292);
  }
  caja(5.0, 7.5, 1.05, 2.3, 0.12, 0.2, 'liso', 0xe9e4e1);
  aviso('frente', 5.05, 6.7, 1.75, 2.2, 0.11, 'Comidas, bebidas', {fondo: 0xe9e4e1, tinta: RED});
  aviso('frente', 5.05, 6.7, 1.3, 1.7, 0.11, 'Así de fácil', {fondo: 0xe9e4e1, tinta: RED});
  pano('frente', 6.8, 7.4, 1.15, 1.75, 0.11, 'liso', 0xd05a50);
  for (let i = 0; i < 7; i++) {
    const x = 5.1 + i * 0.33;
    cuad([x, 0.5, 0.13], [x + 0.13, 0.5, 0.13], [x + 0.3, 1.0, 0.13], [x + 0.15, 1.0, 0.13], 'liso', 0x24262b);
    cuad([x + 0.1, 0.5, 0.13], [x + 0.28, 0.55, 0.13], [x + 0.26, 0.65, 0.13], [x + 0.1, 0.6, 0.13], 'liso', 0x24262b);
  }
  // white wall with burger mural
  caja(7.6, 9.6, 0, 3.25, 0, 0.4, 'liso', WHITE);
  const M = -0.015, INK = 0x35302f;
  cuad([7.85, 2.0, M], [9.4, 2.0, M], [9.15, 2.5, M], [8.1, 2.5, M], 'liso', 0x8c7774);
  pano('frente', 7.8, 9.45, 1.86, 1.98, M, 'liso', INK);
  pano('frente', 7.9, 9.35, 1.62, 1.8, M, 'liso', 0xa08c86);
  cuad([7.9, 1.52, M], [9.35, 1.52, M], [9.15, 1.28, M], [8.1, 1.28, M], 'liso', 0x6f5d5b);
  cuad([8.25, 0.8, M], [8.6, 0.3, M], [8.95, 0.8, M], [8.6, 1.1, M], 'liso', INK);
  cuad([8.36, 0.8, M - 0.01], [8.6, 0.45, M - 0.01], [8.84, 0.8, M - 0.01], [8.6, 0.98, M - 0.01], 'liso', WHITE);
  // dark red door and white end pier
  caja(9.6, 10.7, 0, 2.9, 0.15, 0.4, 'metal', 0x6e2226);
  caja(10.12, 10.17, 0.05, 2.85, 0.11, 0.17, 'metal', 0x431416);
  caja(9.68, 10.62, 2.15, 2.21, 0.11, 0.17, 'metal', 0x431416);
  pano('frente', 9.8, 10.05, 1.5, 1.85, 0.13, 'liso', 0xddd8d0);
  caja(9.6, 10.7, 2.9, 3.25, 0, 0.4, 'liso', WHITE);
  caja(10.7, W, 0, 3.25, 0, 0.4, 'liso', 0xd8d3c8);
  caja(7.9, W, 3.2, 4.35, -0.06, 0.05, 'liso', WHITE);

  // ---------- ground floor, side street ----------
  const piers = [[3.6, 4.4], [6.8, 7.3], [10.3, 10.8], [13.8, 14.3], [17.3, 18]];
  for (const [a, b] of piers) caja(L, L + 0.4, 0, 3.25, a, b, 'concreto', GREY);
  caja(L + 0.1, L + 0.4, 0, 3.25, 0.9, 3.6, 'liso', 0x2e83bd);
  aviso('izq', 1.1, 3.4, 1.7, 2.5, L + 0.08, 'OXXO', {fondo: 0x2e83bd, tinta: 0xf4d13b});
  pano('izq', 1.3, 2.2, 0.35, 1.5, L + 0.08, 'liso', 0xd9465a);
  pano('izq', 2.35, 3.2, 0.35, 1.3, L + 0.08, 'liso', 0xf0b23a);
  const shops = [[4.4, 6.8], [7.3, 10.3], [10.8, 13.8], [14.3, 17.3]];
  shops.forEach(([a, b], i) => {
    caja(L + 0.15, L + 0.4, 0, 0.3, a, b, 'concreto', 0x86827a);
    caja(L + 0.12, L + 0.4, 2.7, 3.25, a, b, 'metal', 0xa7abab);
    ventana('izq', a, b, 0.3, 2.7, L + 0.35, {vidrio: DARK, marco: 0xb4b8b8, nx: 3, ny: 1});
    if (i === 3) pano('izq', a + 0.2, a + 1.0, 0.6, 2.2, L + 0.27, 'liso', 0x4d9ac6);
  });

  // ---------- red OXXO fascia wrapping the corner ----------
  caja(0.05, 7.6, 3.25, 4.15, -0.4, 0.05, 'liso', RED);
  caja(0.05, L + 0.05, 3.25, 4.15, 0.05, D, 'liso', RED);
  caja(7.6, 7.9, 3.0, 4.35, -0.4, 0.05, 'liso', ORANGE);
  caja(0.02, 7.6, 3.17, 3.27, -0.43, 0.05, 'liso', 0xd8d2c6);
  caja(0.02, L + 0.05, 3.17, 3.27, 0.05, D, 'liso', 0xd8d2c6);
  caja(0.02, 7.6, 4.15, 4.22, -0.43, 0.05, 'metal', 0x9c2a2c);
  caja(0.02, L + 0.05, 4.15, 4.22, 0.05, D, 'metal', 0x9c2a2c);
  pano('frente', 1.5, 3.3, 3.32, 4.1, -0.41, 'liso', ORANGE);
  aviso('frente', 1.5, 3.3, 3.42, 4.0, -0.425, 'OXXO', {fondo: RED, tinta: 0xffffff});
  pano('izq', 10.1, 11.9, 3.32, 4.1, 0.04, 'liso', ORANGE);
  aviso('izq', 10.1, 11.9, 3.42, 4.0, 0.025, 'OXXO', {fondo: RED, tinta: 0xffffff});

  // ---------- second floor ----------
  const w2 = {vidrio: GLASS, marco: FRAME};
  ventana('frente', L + 0.08, 4.1, 4.5, 6.25, 0, {...w2, nx: 4, ny: 1});
  ventana('frente', 5.6, 6.2, 4.5, 6.25, 0, {...w2, nx: 1, ny: 2});
  ventana('frente', 8.1, 10.75, 4.5, 6.25, 0, {...w2, nx: 3, ny: 1});
  baranda('frente', 0.7, 4.05, 4.52, -0.05, {alto: 0.95, color: FRAME, cada: 0.2});
  baranda('frente', 8.15, 10.7, 4.52, -0.05, {alto: 0.95, color: FRAME, cada: 0.2});
  ventana('izq', 0.08, 4.2, 4.5, 6.25, L, {...w2, nx: 4, ny: 1});
  ventana('izq', 5.0, 8.4, 4.5, 6.25, L, {...w2, nx: 4, ny: 1});
  ventana('izq', 11.0, 12.6, 4.5, 6.25, L, {...w2, nx: 2, ny: 1});
  ventana('izq', 13.4, 17.5, 4.5, 6.25, L, {...w2, nx: 4, ny: 1});
  baranda('izq', 0.15, 4.15, 4.52, L - 0.05, {alto: 0.95, color: FRAME, cada: 0.2});
  baranda('izq', 5.05, 8.35, 4.52, L - 0.05, {alto: 0.95, color: FRAME, cada: 0.2});
  baranda('izq', 11.05, 12.55, 4.52, L - 0.05, {alto: 0.95, color: FRAME, cada: 0.2});

  // ---------- third floor with projecting corner bay ----------
  caja(0.12, 4.35, 6.7, 9.95, -0.4, 0.1, 'ladrillo', STONE);
  caja(0.12, L + 0.1, 6.7, 9.95, 0.1, 3.4, 'ladrillo', STONE);
  caja(0.07, 4.4, 6.7, 7.5, -0.45, 0.1, 'liso', CREAM);
  caja(0.07, L + 0.1, 6.7, 7.5, 0.1, 3.45, 'liso', CREAM);
  ventana('frente', 0.2, 4.25, 7.6, 9.45, -0.4, {...w2, nx: 4, ny: 1});
  ventana('izq', -0.32, 3.3, 7.6, 9.45, 0.12, {...w2, nx: 3, ny: 1});
  ventana('frente', 5.6, 6.2, 7.6, 9.4, 0, {...w2, nx: 1, ny: 2});
  ventana('frente', 8.1, 10.75, 7.6, 9.4, 0, {...w2, nx: 3, ny: 1});
  ventana('izq', 7.0, 8.8, 7.6, 9.4, L, {...w2, nx: 2, ny: 1});
  ventana('izq', 11.2, 12.7, 7.6, 9.4, L, {...w2, nx: 2, ny: 1});
  ventana('izq', 13.4, 17.5, 7.0, 9.5, L, {...w2, nx: 5, ny: 2});
  // sills
  for (const y of [4.4, 7.5]) {
    caja(8.0, 10.85, y, y + 0.08, -0.09, 0.02, 'liso', CREAM);
    caja(5.5, 6.3, y, y + 0.08, -0.09, 0.02, 'liso', CREAM);
  }
  // subtle courses of the horizontal cladding
  for (let i = 0; i < 9; i++) {
    const y = 4.55 + i * 0.6;
    if (y < 6.6) caja(4.2, 5.5, y, y + 0.025, -0.015, 0.02, 'liso', 0xa58b5e);
    else caja(4.4, 5.5, y, y + 0.025, -0.015, 0.02, 'liso', 0xa58b5e);
    caja(6.3, 8.0, y, y + 0.025, -0.015, 0.02, 'liso', 0xa58b5e);
    caja(L - 0.015, L + 0.02, y, y + 0.025, 8.9, 10.9, 'liso', 0xa58b5e);
  }

  // ---------- ochre cornice ----------
  caja(0.05, W, 9.9, 10.25, -0.48, 0.3, 'liso', BAND);
  caja(0.05, W, 9.95, 10.25, 0.3, D, 'liso', BAND);
  caja(0, W, 10.2, 10.3, -0.53, D, 'liso', 0xcaa468);

  // ---------- glazed top floor ----------
  const X0 = 0.4, X1 = 11.52, Z0 = 0.05, Z1 = 17.9, YB = 10.3, YM = 12.9;
  const H = x => 14.2 - 1.1 * (x - X0) / (X1 - X0);
  caja(X0, X1, YB, YM, Z0, Z1, 'vidrio', SKYGL);
  // sloped upper glazing
  cuad([X0, YM, Z0], [X1, YM, Z0], [X1, H(X1), Z0], [X0, H(X0), Z0], 'vidrio', SKYGL);
  cuad([X0, YM, Z1], [X1, YM, Z1], [X1, H(X1), Z1], [X0, H(X0), Z1], 'vidrio', SKYGL);
  pano('izq', Z0, Z1, YM, H(X0), X0, 'vidrio', SKYGL);
  pano('der', Z0, Z1, YM, H(X1), X1, 'vidrio', SKYGL);
  // front and back mullions
  for (let i = 0; i <= 10; i++) {
    const x = X0 + (X1 - X0) * i / 10, t = i % 5 === 0 ? 0.07 : 0.035;
    const a = Math.max(0.3, x - t), b = Math.min(W, x + t);
    caja(a, b, YB, H(b) - 0.02, Z0 - 0.07, Z0 + 0.03, 'metal', FRAME);
    if (i % 2 === 0) caja(a, b, YB, H(b) - 0.02, Z1 - 0.03, Z1 + 0.06, 'metal', FRAME);
  }
  // side mullions
  for (let i = 0; i <= 14; i++) {
    const z = Z0 + (Z1 - Z0) * i / 14, t = i % 7 === 0 ? 0.07 : 0.035;
    caja(X0 - 0.07, X0 + 0.03, YB, H(X0) - 0.02, z - t, z + t, 'metal', FRAME);
    if (i % 2 === 0) caja(X1 - 0.03, W, YB, H(X1) - 0.02, z - t, z + t, 'metal', FRAME);
  }
  // horizontal rails
  for (const [y, h] of [[YB, 0.1], [11.45, 0.06], [YM - 0.08, 0.16]]) {
    caja(X0 - 0.08, W, y, y + h, Z0 - 0.08, Z0 + 0.03, 'metal', ALU);
    caja(X0 - 0.08, X0 + 0.03, y, y + h, Z0, Z1, 'metal', ALU);
    caja(X1 - 0.03, W, y, y + h, Z0, Z1, 'metal', ALU);
    caja(X0, W, y, y + h, Z1 - 0.03, Z1 + 0.07, 'metal', ALU);
  }
  // louvres beneath the high corner
  for (let i = 0; i < 6; i++) {
    const y = 13.12 + i * 0.13;
    caja(X0, X0 + 3.1 - i * 0.12, y, y + 0.05, Z0 - 0.06, Z0 + 0.02, 'metal', 0xaeb4b5);
    caja(X0 - 0.06, X0 + 0.02, y, y + 0.05, Z0, 5.1, 'metal', 0xaeb4b5);
  }
  // for-sale banner on the glass
  aviso('frente', 2.4, 4.0, 10.95, 11.5, Z0 - 0.09, 'Se Vende', {fondo: 0xb92d35, tinta: 0xffffff});
  aviso('frente', 2.4, 4.0, 10.4, 10.95, Z0 - 0.09, 'EDIFICIO', {fondo: 0xb92d35, tinta: 0xffffff});

  // ---------- single-pitch metal roof, high on the side street ----------
  const RX0 = 0.15, RZ0 = -0.2, ya = H(RX0), yb = H(W), T = 0.12;
  cuad([RX0, ya, RZ0], [W, yb, RZ0], [W, yb, D], [RX0, ya, D], 'metal', 0xa9afae);
  cuad([RX0, ya - T, RZ0], [W, yb - T, RZ0], [W, yb - T, D], [RX0, ya - T, D], 'metal', 0x8c9391);
  cuad([RX0, ya - T, RZ0], [W, yb - T, RZ0], [W, yb, RZ0], [RX0, ya, RZ0], 'metal', 0x747e78);
  cuad([RX0, ya - T, D], [W, yb - T, D], [W, yb, D], [RX0, ya, D], 'metal', 0x747e78);
  pano('izq', RZ0, D, ya - T, ya, RX0, 'metal', 0x747e78);
  pano('der', RZ0, D, yb - T, yb, W, 'metal', 0x747e78);
  // corrugated metal box at the low right end
  caja(9.7, W, 12.95, 13.75, -0.3, 2.6, 'metal', 0x9da19f);
  for (let i = 0; i < 5; i++) {
    const y = 13.02 + i * 0.15;
    caja(9.7, W, y, y + 0.04, -0.34, -0.28, 'metal', 0x7d8280);
  }
  caja(9.55, W, 13.72, 13.8, -0.4, 2.7, 'metal', 0xb7bbb9);

  // raised glazed skylight rising toward the back
  const a = 5.2, b = 11.2, c = 8, d = 17, yf = 13.8, yr = 14.55;
  pano('frente', a, b, 13, yf, c, 'vidrio', SKYGL);
  pano('fondo', a, b, 13, yr, d, 'vidrio', SKYGL);
  cuad([b, 13, c], [b, 13, d], [b, yr, d], [b, yf, c], 'vidrio', SKYGL);
  cuad([a, 13, c], [a, 13, d], [a, yr, d], [a, yf, c], 'vidrio', SKYGL);
  inclinado(a - 0.1, b + 0.1, yf, c - 0.1, yr, d + 0.1, 'metal', 0xc2c7c5);
  for (let i = 0; i <= 6; i++) {
    const z = c + (d - c) * i / 6, y = yf + (yr - yf) * i / 6 - 0.03;
    caja(b - 0.03, b + 0.05, 13, y, z - 0.04, z + 0.04, 'metal', FRAME);
    caja(a - 0.05, a + 0.03, 13, y, z - 0.04, z + 0.04, 'metal', FRAME);
  }

  // ---------- plain rear windows (inferred) ----------
  for (const y of [4.6, 7.7]) {
    ventana('fondo', 2.0, 3.8, y, y + 1.5, D - 0.07, {...w2, nx: 2, ny: 1});
    ventana('fondo', 7.6, 9.4, y, y + 1.5, D - 0.07, {...w2, nx: 2, ny: 1});
  }
}
