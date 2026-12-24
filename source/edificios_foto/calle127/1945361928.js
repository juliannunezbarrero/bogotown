export const medidas = { ancho: 13.0, fondo: 21.5, alto: 11.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa3a8b0, GRIS2 = 0x979ca4, OSC = 0x3a3d42, BEIGE = 0xb9b2a2;
  const VID = 0x5d6a72, VIDO = 0x2b3436, MARCO = 0x4a4038, ROJO = 0x9c3f2c, TECHO = 0x8b939b;
  const X0 = 0.1, X1 = 13.0, ZB = 0.7;

  // ---------- Ground floor (set back under the upper volume) ----------
  caja(X0, X1, 0, 4.05, 2.4, 9.4, 'concreto', GRIS2);
  caja(X0, 3.0, 0, 4.05, ZB, 2.4, 'concreto', GRIS2);
  caja(3.0, 4.7, 0, 1.7, ZB, 2.4, 'concreto', GRIS2);
  caja(4.7, 8.0, 0, 1.7, 1.2, 2.4, 'concreto', OSC);
  caja(3.0, 6.3, 1.7, 1.8, ZB, 2.4, 'concreto', 0x8a4a3a);
  caja(6.3, 8.0, 1.7, 4.05, ZB, 2.4, 'concreto', GRIS2);
  caja(8.0, X1, 0, 4.05, ZB, 2.4, 'concreto', GRIS2);

  // Garage door, recessed
  pano('frente', 4.7, 8.0, 0, 1.7, 1.18, 'metal', 0x3b332e);
  for (let i = 1; i < 4; i++) {
    const x = 4.7 + i * 0.825;
    caja(x - 0.02, x + 0.02, 0, 1.7, 1.14, 1.2, 'metal', 0x2a2421);
  }
  caja(4.7, 8.0, 0.83, 0.87, 1.14, 1.2, 'metal', 0x2a2421);

  // Entrance landing parapet
  caja(4.7, 6.3, 1.7, 2.8, ZB, 0.9, 'concreto', GRIS);
  caja(4.7, 6.3, 2.8, 2.87, ZB - 0.04, 0.94, 'liso', OSC);

  // Entrance recess: oblique wall, wooden door, dark glazing
  cuad([3.0, 1.8, ZB], [3.9, 1.8, 2.38], [3.9, 4.05, 2.38], [3.0, 4.05, ZB], 'concreto', GRIS2);
  caja(3.95, 5.1, 1.8, 4.0, 2.32, 2.4, 'liso', 0x3a2219);
  for (let i = 1; i < 5; i++) {
    const x = 3.95 + i * 0.23;
    caja(x - 0.012, x + 0.012, 1.85, 3.95, 2.29, 2.33, 'liso', 0x24140e);
  }
  ventana('frente', 5.12, 6.25, 1.85, 4.0, 2.4, {vidrio: VIDO, marco: 0x2c2624, nx: 2, ny: 2});
  pano('frente', 5.3, 5.6, 3.35, 3.6, 2.31, 'liso', 0xd9d5cc);

  // Ground floor windows with grilles
  ventana('frente', 0.9, 2.5, 2.25, 3.98, ZB, {vidrio: 0x8b9a94, marco: 0x5a554e, nx: 2, ny: 1});
  for (let i = 1; i < 7; i++) {
    const y = 2.25 + i * 0.247;
    caja(0.95, 2.0, y - 0.01, y + 0.01, ZB - 0.04, ZB + 0.01, 'metal', 0xb8beb8);
  }
  ventana('frente', 6.42, 9.5, 2.85, 3.98, ZB, {vidrio: VIDO, marco: MARCO, nx: 12, ny: 4});
  caja(8.1, 8.18, 2.85, 3.98, ZB - 0.08, ZB + 0.01, 'metal', MARCO);
  ventana('frente', 10.4, 11.9, 2.25, 3.98, ZB, {vidrio: VIDO, marco: MARCO, nx: 7, ny: 5});
  caja(10.4, 11.9, 2.85, 2.93, ZB - 0.08, ZB + 0.01, 'metal', MARCO);

  // Faded lettering left on the wall
  aviso('frente', 9.5, 11.4, 1.4, 1.95, ZB - 0.02, 'SHARP', {fondo: 0x979ca4, tinta: 0x858a92});

  // Low planter on the right
  caja(8.0, X1, 0, 0.8, 0.3, ZB, 'concreto', GRIS);
  caja(8.1, 12.9, 0.8, 0.84, 0.38, ZB, 'liso', 0x5b5140);
  for (let i = 0; i < 9; i++) {
    const x = 8.3 + i * 0.36;
    caja(x, x + 0.14, 0.82, 0.92, 0.42, 0.56, 'liso', i % 3 ? 0x6d7a3c : 0xc9a53a);
  }
  caja(12.3, 12.55, 0.15, 0.6, 0.26, 0.31, 'liso', 0xe4e2da);
  rejilla(12.33, 12.52, 0.2, 0.42, 2, 3, (a, b, c, d) => {
    pano('frente', a + 0.015, b - 0.015, c + 0.015, d - 0.015, 0.25, 'liso', 0x3a3a3a);
  });

  // Raised planter and utility cabinet on the left
  caja(X0, 2.05, 0, 1.8, -1.0, ZB, 'concreto', GRIS);
  caja(0.2, 1.95, 1.8, 1.85, -0.9, ZB, 'liso', 0x54483a);
  for (let i = 0; i < 9; i++) {
    const x = 0.25 + i * 0.18;
    caja(x, x + 0.14, 1.83, 1.97 + (i % 3) * 0.05, -0.85, -0.65, 'liso', i % 2 ? 0x9b3a45 : 0x55683a);
  }
  caja(0.2, 1.3, 0.12, 1.35, -1.05, -1.0, 'metal', 0x8f979e);
  caja(0.74, 0.76, 0.12, 1.35, -1.07, -1.04, 'metal', 0x5e656b);
  pano('frente', 0.5, 0.72, 1.08, 1.17, -1.06, 'liso', 0xd2d43a);

  // ---------- Red staircase, slightly skewed ----------
  const N = 9, ZS = -1.5, dz = (ZB - ZS) / N;
  for (let i = 0; i < N; i++) {
    const s = -0.7 * (1 - (i + 0.5) / N);
    const z = ZS + i * dz, y = (i + 1) * 1.8 / N;
    caja(2.95 + s, 4.55 + s, 0, y, z, ZB, 'liso', i % 2 ? ROJO : 0xa84732);
    caja(2.98 + s, 4.52 + s, y - 0.035, y + 0.004, z - (i ? 0.02 : 0), z + 0.03, 'liso', 0x7c2f20);
  }
  const muro = (xa, xb, ya0, ya1, yb0, yb1, za, zb, mat, col) => {
    const s = -0.7;
    const A = [xa + s, ya0, za], B = [xb + s, ya0, za], C = [xb, yb0, zb], D = [xa, yb0, zb];
    const E = [xa + s, ya1, za], F = [xb + s, ya1, za], G = [xb, yb1, zb], H = [xa, yb1, zb];
    cuad(A, B, F, E, mat, col);
    cuad(A, D, H, E, mat, col);
    cuad(B, C, G, F, mat, col);
    cuad(E, F, G, H, mat, col);
    cuad(D, C, G, H, mat, col);
  };
  muro(2.8, 3.0, 0, 0.95, 0, 2.75, ZS, ZB, 'concreto', GRIS);
  muro(4.5, 4.7, 0, 0.95, 0, 2.8, ZS, ZB, 'concreto', GRIS);
  muro(2.77, 3.03, 0.95, 1.03, 2.75, 2.83, ZS, ZB, 'liso', OSC);
  muro(4.47, 4.73, 0.95, 1.03, 2.8, 2.87, ZS, ZB, 'liso', OSC);

  // ---------- Second floor: overhanging volume ----------
  caja(X0, X1, 4.05, 7.3, 0, 9.4, 'concreto', GRIS);
  caja(X0, X1, 7.3, 8.1, 0, 0.2, 'concreto', GRIS);
  caja(X0, 0.3, 7.3, 8.1, 0.2, 9.4, 'concreto', GRIS);
  caja(12.8, X1, 7.3, 8.1, 0.2, 9.4, 'concreto', GRIS);
  techo(0.3, 12.8, 0.2, 1.6, 7.32, 'concreto', 0x85868a);
  caja(X0, X1, 8.1, 8.15, 0, 0.24, 'liso', 0x6d7278);
  caja(X0, X1, 4.0, 4.05, 0.03, ZB, 'liso', 0x70757b);

  // Ribbon window: 2 | 2 + 2 | 2 panes, with narrow solid panels between
  const Y0 = 5.6, Y1 = 6.75;
  pano('frente', 0.2, 12.7, Y0, Y1, -0.01, 'liso', 0x555a60);
  ventana('frente', 0.2, 2.95, Y0, Y1, -0.01, {vidrio: 0x82908f, marco: MARCO, nx: 2});
  ventana('frente', 3.28, 6.5, Y0, Y1, -0.01, {vidrio: 0x788689, marco: MARCO, nx: 2});
  ventana('frente', 6.5, 9.65, Y0, Y1, -0.01, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 9.98, 12.7, Y0, Y1, -0.01, {vidrio: 0x66737c, marco: MARCO, nx: 2});
  caja(0.15, 12.75, Y0 - 0.06, Y0, -0.08, 0, 'metal', MARCO);

  // Small wall lamps
  caja(0.2, 0.32, 5.3, 5.5, -0.1, 0, 'metal', 0x222222);
  caja(12.76, 12.88, 5.3, 5.5, -0.1, 0, 'metal', 0x222222);
  caja(12.75, 12.87, 2.2, 2.4, ZB - 0.1, ZB, 'metal', 0x222222);
  caja(0.3, 0.42, 2.2, 2.4, ZB - 0.1, ZB, 'metal', 0x222222);

  // ---------- Set-back third floor with terrace ----------
  const A0 = 1.4, A1 = 12.7;
  caja(A0, A1, 7.3, 9.9, 1.6, 9.4, 'liso', BEIGE);
  caja(A1 - 0.18, A1, 7.3, 9.9, 0.7, 1.6, 'concreto', GRIS);
  caja(A0, A0 + 0.18, 7.3, 9.9, 0.7, 1.6, 'concreto', GRIS);
  ventana('frente', 1.65, 5.2, 7.5, 9.65, 1.6, {vidrio: 0x7d8580, marco: 0x6b5f52, nx: 4});
  ventana('frente', 5.2, 8.8, 7.5, 9.65, 1.6, {vidrio: 0x7d8580, marco: 0x6b5f52, nx: 3});
  ventana('frente', 9.6, 12.2, 7.5, 9.65, 1.6, {vidrio: 0x7d8580, marco: 0x6b5f52, nx: 2});
  baranda('frente', 0.3, 12.8, 8.15, 0.12, {alto: 0.18, color: 0x34373a, cada: 1.5});

  // Eave and sloped metal roof
  caja(A0, A1, 9.9, 10.15, 0.7, 1.6, 'liso', GRIS);
  inclinado(A0, A1, 10.15, 0.7, 11.4, 9.4, 'metal', TECHO);
  for (const x of [A0, A1]) {
    cuad([x, 9.9, 0.7], [x, 9.9, 9.4], [x, 11.4, 9.4], [x, 10.15, 0.7], 'liso', BEIGE);
  }
  pano('fondo', A0, A1, 9.9, 11.4, 9.4, 'concreto', BEIGE);
  for (let i = 0; i <= 22; i++) {
    const x = A0 + 0.02 + i * (A1 - A0 - 0.1) / 22;
    inclinado(x, x + 0.06, 10.18, 0.7, 11.43, 9.4, 'metal', 0x747c84);
  }
  techo(0.3, A0, 1.6, 9.4, 7.32, 'concreto', 0x85868a);

  // ---------- Rear volumes around the side light well ----------
  caja(2.9, X1, 0, 7.3, 9.4, 14.1, 'concreto', GRIS2);
  caja(X0, X1, 0, 7.3, 14.1, 21.5, 'concreto', GRIS2);
  techo(2.9, X1, 9.4, 14.1, 7.32, 'concreto', 0x7d7f82);
  techo(X0, X1, 14.1, 21.5, 7.32, 'concreto', 0x7d7f82);
  caja(12.8, X1, 7.3, 7.8, 9.4, 21.5, 'concreto', GRIS2);
  caja(X0, 12.8, 7.3, 7.8, 21.3, 21.5, 'concreto', GRIS2);
  caja(X0, 0.3, 7.3, 7.8, 14.1, 21.3, 'concreto', GRIS2);
  caja(0.3, 2.9, 7.3, 7.8, 14.1, 14.3, 'concreto', GRIS2);
  caja(2.9, 3.1, 7.3, 7.8, 9.4, 14.3, 'concreto', GRIS2);
  caja(9.2, 11.0, 7.3, 8.7, 16.0, 18.0, 'concreto', GRIS);

  // Light well windows
  for (const y of [2.3, 5.5]) {
    ventana('izq', 10.1, 11.5, y, y + 1.2, 2.9, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 12.0, 13.4, y, y + 1.2, 2.9, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // Rear facade
  rejilla(0.5, 12.6, 5.4, 6.8, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 21.5 - 0.07, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.06});
  }, {margenX: 0.25, margenY: 0.05});
  // Upper rear windows of the third floor
  ventana('fondo', 2.4, 5.4, 8.3, 9.6, 9.4, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 7.6, 10.6, 8.3, 9.6, 9.4, {vidrio: VID, marco: MARCO, nx: 3});
}
