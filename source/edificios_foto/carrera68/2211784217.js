export const medidas = { ancho: 48.1, fondo: 35.1, alto: 10.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AM = 0xe4c92f, AM_CORN = 0xc4a030, OCRE = 0xd8ba42, OLIVA = 0xcdb930, OLIVA2 = 0xd6c02f;
  const ROJO = 0xb81f26, BLANCO = 0xe4e4e0, GRIS = 0xa9a9a4, LAMINA = 0xb4b9ba, OSC = 0x3b3e40;
  const X0 = 29, X1 = 47.8, F = 0.8, B = 31.7;

  // ---------- Front hall: main mass and facade skin around the door ----------
  const D0 = 29.35, D1 = 32.75, DH = 2.65;
  caja(X0, X1, 0, 6.3, 1.2, B, 'liso', GRIS);
  caja(X0, D0, 0, 6.5, F, 1.2, 'liso', AM);
  caja(D0, D1, DH, 6.5, F, 1.2, 'liso', AM);
  caja(D1, X1, 0, 6.5, F, 1.2, 'liso', AM);

  // parapet and ochre coping
  caja(X0, X1, 6.5, 6.72, 0.66, 1.25, 'liso', AM_CORN);
  caja(X0, X0 + 0.2, 6.3, 6.65, 1.25, 6, 'concreto', 0xb9a24a);
  caja(X1 - 0.2, X1, 6.3, 6.65, 1.25, 6, 'concreto', GRIS);
  techo(X0 + 0.2, X1 - 0.2, 1.25, 6, 6.32, 'concreto', 0x77756f);
  // left edge pilaster and downpipe strip
  caja(X0, X0 + 0.14, 0, 6.5, 0.74, F, 'liso', 0xd6b52f);

  // repainted patches on the wall
  const parche = (a, b, y0, y1, c) => pano('frente', a, b, y0, y1, F - 0.012, 'liso', c);
  parche(29.14, 33.85, 4.95, 6.5, OCRE);
  parche(29.3, 33.85, 4.8, 4.95, 0xc9b03c);
  parche(33.85, 35.6, 5.45, 6.5, OLIVA);
  parche(35.6, 38.2, 5.95, 6.5, OLIVA2);
  parche(37.0, 38.5, 4.9, 5.75, OLIVA);
  parche(38.9, 40.7, 4.55, 5.85, OLIVA);
  parche(41.2, 42.4, 4.5, 5.35, OLIVA2);
  parche(41.2, 46.6, 5.9, 6.4, OLIVA2);
  parche(44.8, 45.2, 4.5, 5.9, OLIVA2);
  parche(D1 + 0.1, X1, 0, 0.22, 0xb5a03a);

  // ---------- Entrance: recessed glass, roller shutter and white grille ----------
  pano('frente', D0, D1, 0, DH, 1.18, 'vidrio', 0x23292c);
  caja(D0, D0 + 0.07, 0, DH, 0.76, 1.19, 'metal', BLANCO);
  caja(D1 - 0.07, D1, 0, DH, 0.76, 1.19, 'metal', BLANCO);
  caja(D0, D1, DH - 0.06, DH, 0.76, 1.19, 'metal', BLANCO);
  caja(D0 + 0.07, D1 - 0.07, 2.22, DH - 0.06, 0.98, 1.17, 'metal', 0xb9bab6);
  for (let i = 0; i < 5; i++)
    caja(D0 + 0.07, D1 - 0.07, 2.24 + i * 0.075, 2.265 + i * 0.075, 0.94, 0.98, 'metal', BLANCO);

  const L1 = 30.6, R0 = 31.45;
  const reja = (a, b, n) => {
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.035) * i / n;
      caja(x, x + 0.035, 0, 2.6, 0.84, 0.88, 'metal', BLANCO);
    }
    for (let j = 0; j < 9; j++) {
      const y = 0.06 + j * 0.27;
      caja(a, b, y, y + 0.03, 0.845, 0.875, 'metal', BLANCO);
    }
  };
  reja(D0 + 0.05, L1, 7);
  reja(R0, D1 - 0.05, 7);
  for (let i = 1; i < 5; i++) {
    const x = L1 + (R0 - L1) * i / 5;
    caja(x, x + 0.03, 2.2, 2.6, 0.84, 0.88, 'metal', BLANCO);
  }
  caja(L1, R0, 2.18, 2.23, 0.84, 0.88, 'metal', BLANCO);
  // door leaf within the left grille
  caja(29.8, 29.86, 0, 1.75, 0.8, 0.85, 'metal', BLANCO);
  caja(30.4, 30.46, 0, 1.75, 0.8, 0.85, 'metal', BLANCO);
  caja(29.8, 30.46, 1.7, 1.76, 0.8, 0.85, 'metal', BLANCO);
  caja(29.8, 30.46, 1.08, 1.13, 0.8, 0.85, 'metal', BLANCO);
  caja(29.8, 29.95, 1.18, 1.42, 0.8, 0.85, 'metal', 0xcfcabb);
  // white panel low on the right, small notices
  caja(32.25, 32.68, 0.05, 1.36, 0.88, 0.91, 'liso', 0xd4d9da);
  pano('frente', 30.92, 31.2, 1.68, 1.94, 1.16, 'liso', 0xe9e6e2);
  pano('frente', 30.63, 30.82, 1.85, 2.15, 1.16, 'liso', 0x7fb4c4);

  // ---------- Faber-Castell sign ----------
  const S = 0.54;
  caja(29.2, 34.0, 3.05, 4.47, S, F, 'liso', ROJO);
  caja(29.2, 34.0, 3.02, 3.05, S, F, 'metal', 0x6d1a1d);
  caja(29.2, 34.0, 4.47, 4.49, S, F, 'metal', 0x7d1a1e);
  caja(29.26, 29.3, 2.9, 3.05, 0.7, F, 'metal', 0x8a8780);
  caja(33.92, 33.96, 2.9, 3.05, 0.7, F, 'metal', 0x8a8780);
  aviso('frente', 30.0, 33.1, 3.58, 4.02, S - 0.015, 'FABER-CASTELL', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 31.2, 31.95, 3.4, 3.57, S - 0.015, 'since 1761', {fondo: ROJO, tinta: 0xf0dcdc});
  aviso('frente', 29.55, 30.95, 3.11, 3.36, S - 0.015, '315 350 0666', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 31.5, 33.8, 3.11, 3.36, S - 0.015, 'tiendafabercastell.com', {fondo: ROJO, tinta: 0xffffff});
  // jousting knights emblem and small icons
  const lg = (a, b, y0, y1) => pano('frente', a, b, y0, y1, S - 0.015, 'liso', 0xf4eeee);
  for (let k = 0; k < 2; k++) {
    const c = k ? 31.68 : 31.4, s = k ? -1 : 1;
    lg(c - 0.1, c + 0.1, 4.14, 4.21);
    lg(c - 0.09, c - 0.06, 4.05, 4.14);
    lg(c + 0.06, c + 0.09, 4.05, 4.14);
    lg(c - 0.03, c + 0.03, 4.21, 4.32);
    lg(Math.min(c + s * 0.08, c + s * 0.13), Math.max(c + s * 0.08, c + s * 0.13), 4.18, 4.27);
  }
  lg(31.3, 31.78, 4.235, 4.25);
  lg(29.42, 29.53, 3.18, 3.29);
  lg(31.36, 31.48, 3.2, 3.28);

  // ---------- Small barred window ----------
  ventana('frente', 41.7, 42.6, 0.95, 1.8, F, {vidrio: 0x2b3134, marco: BLANCO, grosor: 0.07, saliente: 0.06});
  for (let i = 1; i < 6; i++) {
    const x = 41.7 + 0.15 * i;
    caja(x - 0.014, x + 0.014, 0.97, 1.78, 0.71, F, 'metal', BLANCO);
  }
  for (let j = 1; j < 4; j++)
    caja(41.72, 42.58, 0.95 + j * 0.21, 0.975 + j * 0.21, 0.71, F, 'metal', BLANCO);

  // ---------- Floodlight arm on the parapet ----------
  cuad([39.2, 6.68, 0.9], [39.25, 6.68, 0.9], [39.25, 7.2, -0.6], [39.2, 7.2, -0.6], 'metal', OSC);
  cuad([39.22, 6.65, 0.9], [39.22, 6.71, 0.9], [39.22, 7.23, -0.6], [39.22, 7.17, -0.6], 'metal', OSC);
  caja(39.11, 39.34, 7.12, 7.26, -0.85, -0.55, 'metal', 0x6d6a5c);

  // ---------- Barrel vault behind the parapet ----------
  const V0 = 6, YS = 7.5, RISE = 3.1, CX = (X0 + X1) / 2, H = (X1 - X0) / 2, N = 20;
  const arco = x => YS + RISE * (1 - Math.pow((x - CX) / H, 2));
  caja(X0, X1, 6.3, YS, V0, B, 'metal', LAMINA);
  for (let i = 0; i < N; i++) {
    const a = X0 + (X1 - X0) * i / N, b = X0 + (X1 - X0) * (i + 1) / N;
    const ya = arco(a), yb = arco(b);
    const skylight = i === 5 || i === 14;
    cuad([a, ya + 0.06, V0 - 0.25], [b, yb + 0.06, V0 - 0.25], [b, yb + 0.06, B], [a, ya + 0.06, B],
      'metal', skylight ? 0xc3cbc9 : 0x8d9293);
    // dark roof edge
    cuad([a, ya - 0.08, V0 - 0.25], [b, yb - 0.08, V0 - 0.25], [b, yb + 0.07, V0 - 0.25], [a, ya + 0.07, V0 - 0.25], 'metal', OSC);
    cuad([a, ya - 0.08, V0 - 0.25], [b, yb - 0.08, V0 - 0.25], [b, yb - 0.08, V0], [a, ya - 0.08, V0], 'metal', OSC);
    // sheet-metal tympana, front and back
    for (const z of [V0, B]) {
      const m = (a + b) / 2;
      if (i === 0) cuad([a, YS, z], [m, YS, z], [b, YS, z], [b, yb + 0.06, z], 'metal', LAMINA);
      else if (i === N - 1) cuad([a, YS, z], [m, YS, z], [b, YS, z], [a, ya + 0.06, z], 'metal', LAMINA);
      else cuad([a, YS, z], [b, YS, z], [b, yb + 0.06, z], [a, ya + 0.06, z], 'metal', LAMINA);
    }
  }
  for (let i = 1; i < 38; i++) {
    const x = X0 + (X1 - X0) * i / 38;
    caja(x - 0.025, x + 0.025, 6.32, arco(x) - 0.03, V0 - 0.05, V0, 'metal', i % 4 === 0 ? 0x7f8587 : 0x9fa5a7);
  }

  // ---------- Rear left wing, behind the neighbouring bank ----------
  const W0 = 15.1, W1 = 34.3, WM = (W0 + W1) / 2, WE = 6, WR = 7.6;
  caja(0, X0, 0, WE, W0, W1, 'liso', 0xb9b6ac);
  caja(X0, 30.6, 0, WE, B, W1, 'liso', 0xb9b6ac);
  cuad([0, WE, W0], [X0, WE, W0], [X0, WR, WM], [0, WR, WM], 'metal', 0x8b9091);
  cuad([0, WE, W1], [X0, WE, W1], [X0, WR, WM], [0, WR, WM], 'metal', 0x8b9091);
  cuad([0, WE, W0], [0, WE, WM], [0, WE, W1], [0, WR, WM], 'metal', LAMINA);
  cuad([X0, WE, W0], [X0, WE, WM], [X0, WE, W1], [X0, WR, WM], 'metal', LAMINA);
  caja(0, X0, WR - 0.05, WR + 0.08, WM - 0.2, WM + 0.2, 'metal', 0x6f7577);
  // translucent roof sheets
  for (let i = 0; i < 4; i++) {
    const x = 3.5 + i * 7;
    cuad([x, WE + 0.03, W0], [x + 1, WE + 0.03, W0], [x + 1, WR + 0.03, WM], [x, WR + 0.03, WM], 'metal', 0xc3cbc9);
    cuad([x, WE + 0.03, W1], [x + 1, WE + 0.03, W1], [x + 1, WR + 0.03, WM], [x, WR + 0.03, WM], 'metal', 0xc3cbc9);
  }
  // high industrial windows on the wing
  rejilla(0.8, 28.2, 4.1, 5.3, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, W0, {vidrio: 0x3c484c, marco: 0x55585a, nx: 4});
    ventana('fondo', a0, a1, y0, y1, W1, {vidrio: 0x3c484c, marco: 0x55585a, nx: 4});
  }, {margenX: 0.7, margenY: 0});

  // ---------- Back of the main hall: service gate and high windows ----------
  caja(36.4, 40.4, 0, 4, B, B + 0.06, 'metal', 0x7c8285);
  for (let i = 1; i < 10; i++)
    caja(36.4, 40.4, i * 0.4, i * 0.4 + 0.03, B + 0.06, B + 0.09, 'metal', 0x666c6f);
  for (const x of [32, 42.5])
    ventana('fondo', x, x + 3, 4.2, 5.4, B, {vidrio: 0x3c484c, marco: 0x55585a, nx: 4});
}
