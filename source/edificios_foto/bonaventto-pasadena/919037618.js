export const medidas = { ancho: 9.0, fondo: 23.4, alto: 8.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.0;
  const BLANCO = 0xe9e8e4, BLANCO2 = 0xdedcd6, TEJA = 0xa5684a, TEJA2 = 0x8a5039;
  const MADERA = 0x4a3529, OSCURO = 0x2c2a29, VIDRIO = 0x3a4650, GRIS = 0x8b8a86;
  const zR = 6.2, yE = 5.5, yR = 7.0, yB = 6.45, zB = 15.0, yF = 3.4, T = 0.15;

  // ---------- Ground floor, with porch under the balcony ----------
  caja(0, W, 0, 2.7, 1.2, zB, 'liso', BLANCO);
  caja(0, 3.8, 0, 2.7, 0, 1.2, 'liso', BLANCO);
  caja(8.65, W, 0, 2.7, 0, 0.35, 'liso', BLANCO);
  caja(3.8, 8.65, 0, 0.12, 0.1, 1.2, 'concreto', GRIS);

  // ---------- Upper floor ----------
  caja(0, W, 2.7, yF, 1.5, zB, 'liso', BLANCO);
  caja(0, W, yF, yE, 1.5, zR, 'liso', BLANCO);
  caja(0, 3.8, 2.7, yE, 0, 1.5, 'liso', BLANCO);
  caja(3.8, W, 2.7, 3.0, 0, 1.5, 'liso', BLANCO);
  caja(8.7, W, 3.0, yE, 0, 1.5, 'liso', BLANCO);
  caja(3.8, 8.7, 5.15, yE, 0, 1.5, 'liso', BLANCO);

  // ---------- Side walls following the roof profile ----------
  for (const x of [0, W]) {
    cuad([x, 5.3, 0], [x, 5.3, zR], [x, yR, zR], [x, yE, 0], 'liso', BLANCO);
    cuad([x, 3.2, zR], [x, 3.2, zB], [x, yF, zB], [x, yB, zR], 'liso', BLANCO);
    // tile verge along the top of the walls
    cuad([x, yE, 0], [x, yR, zR], [x, yR + T, zR], [x, yE + T, 0], 'liso', TEJA);
    cuad([x, yB, zR], [x, yF, zB], [x, yF + T, zB], [x, yB + T, zR], 'liso', TEJA);
  }
  pano('fondo', 0, W, yB, yR + T, zR, 'liso', BLANCO2);
  pano('fondo', 0, W, yF, yF + T, zB, 'liso', TEJA2);

  // ---------- Tiled roof ----------
  const zA = -0.65;
  const sF = (yR - yE) / zR;
  const yA = yE + T + sF * zA;
  cuad([0, yA, zA], [W, yA, zA], [W, yR + T, zR], [0, yR + T, zR], 'liso', TEJA2);
  cuad([0, yB + T, zR], [W, yB + T, zR], [W, yF + T, zB], [0, yF + T, zB], 'liso', TEJA2);
  // wooden soffit and tile edge of the front eave
  cuad([0, yA - 0.12, zA], [W, yA - 0.12, zA], [W, yE, 0], [0, yE, 0], 'liso', MADERA);
  cuad([0, yA - 0.12, zA], [W, yA - 0.12, zA], [W, yA, zA], [0, yA, zA], 'liso', TEJA);
  for (const x of [0, W]) {
    cuad([x, yA - 0.12, zA], [x, yE, 0], [x, yE + T, 0], [x, yA, zA], 'liso', TEJA);
  }
  // rows of clay barrel tiles
  const n = 36, d = W / n, h = 0.08;
  for (let i = 0; i < n; i++) {
    const a = i * d + 0.03, b = (i + 1) * d - 0.03, m = (a + b) / 2;
    const c = i % 3 === 0 ? 0xb37857 : (i % 3 === 1 ? TEJA : 0x9a5c42);
    cuad([a, yA, zA], [m, yA + h, zA], [m, yR + T + h, zR], [a, yR + T, zR], 'liso', c);
    cuad([m, yA + h, zA], [b, yA, zA], [b, yR + T, zR], [m, yR + T + h, zR], 'liso', c);
    cuad([a, yB + T, zR], [m, yB + T + h, zR], [m, yF + T + h, zB], [a, yF + T, zB], 'liso', c);
    cuad([m, yB + T + h, zR], [b, yB + T, zR], [b, yF + T, zB], [m, yF + T + h, zB], 'liso', c);
  }
  // ridge
  caja(0, W, yR + 0.08, yR + 0.27, zR - 0.14, zR + 0.14, 'liso', TEJA);
  // rafter ends under the eave
  for (let i = 0; i < 15; i++) {
    const x = 0.1 + i * 0.62;
    caja(x, x + 0.12, 5.14, 5.36, -0.52, 0, 'liso', MADERA);
  }

  // ---------- Chimney beside the right-hand wall ----------
  caja(8.2, W, 5.9, 7.5, 6.2, 7.0, 'liso', BLANCO);
  caja(8.14, W, 7.5, 7.58, 6.14, 7.06, 'liso', BLANCO2);
  for (const x of [8.2, 8.84]) {
    for (const z of [6.2, 6.84]) caja(x, x + 0.16, 7.58, 7.84, z, z + 0.16, 'liso', BLANCO);
  }
  caja(8.36, 8.84, 7.58, 7.84, 6.36, 6.84, 'liso', OSCURO);
  caja(8.1, W, 7.84, 7.92, 6.08, 7.12, 'liso', TEJA2);
  cuad([8.1, 7.92, 6.08], [W, 7.92, 6.08], [W, 8.13, 6.6], [8.1, 8.13, 6.6], 'liso', TEJA);
  cuad([8.1, 8.13, 6.6], [W, 8.13, 6.6], [W, 7.92, 7.12], [8.1, 7.92, 7.12], 'liso', TEJA);
  for (const x of [8.1, W]) {
    cuad([x, 7.92, 6.08], [x, 7.92, 7.12], [x, 8.13, 6.6], [x, 8.13, 6.6], 'liso', TEJA2);
  }

  // ---------- Main facade: upper floor ----------
  ventana('frente', 0.9, 3.1, 3.75, 5.0, 0, {vidrio: VIDRIO, marco: MADERA, nx: 3, ny: 1});
  caja(0.8, 3.2, 3.63, 3.73, -0.1, 0, 'liso', BLANCO2);
  // recessed balcony
  ventana('frente', 4.0, 8.5, 3.05, 5.05, 1.5, {vidrio: VIDRIO, marco: MADERA, nx: 5, ny: 1});
  caja(3.8, 8.7, 5.05, 5.17, 0, 0.14, 'liso', MADERA);
  baranda('frente', 3.8, 8.7, 3.0, 0.06, {alto: 0.95, color: OSCURO, cada: 0.14});
  caja(3.8, 8.7, 3.42, 3.48, 0.03, 0.09, 'metal', OSCURO);
  caja(3.8, 8.7, 2.9, 3.0, -0.08, 0, 'liso', BLANCO2);

  // ---------- Main facade: ground floor ----------
  ventana('frente', 0.8, 3.2, 0.9, 2.25, 0, {vidrio: VIDRIO, marco: MADERA, nx: 4, ny: 1});
  caja(0.7, 3.3, 0.78, 0.88, -0.1, 0, 'liso', BLANCO2);
  caja(4.1, 5.2, 0.12, 2.3, 1.12, 1.2, 'liso', MADERA);
  caja(5.02, 5.08, 1.1, 1.3, 1.06, 1.12, 'metal', 0xb0a78f);
  ventana('frente', 5.6, 8.4, 0.5, 2.3, 1.2, {vidrio: VIDRIO, marco: MADERA, nx: 4, ny: 1});

  // ---------- Low rear wing ----------
  caja(0, 3.0, 0, 2.8, zB, 23.3, 'liso', BLANCO2);
  cuad([0, 3.2, zB], [3.0, 3.2, zB], [3.0, 2.85, 23.3], [0, 2.85, 23.3], 'liso', TEJA);
  for (const x of [0, 3.0]) {
    cuad([x, 2.8, zB], [x, 2.8, 23.3], [x, 2.85, 23.3], [x, 3.2, zB], 'liso', BLANCO2);
  }
  pano('fondo', 0, 3.0, 2.8, 2.85, 23.3, 'liso', TEJA2);
  ventana('der', 16.4, 18.2, 1.0, 2.2, 3.0, {vidrio: VIDRIO, marco: MADERA, nx: 2});
  ventana('der', 19.8, 21.6, 1.0, 2.2, 3.0, {vidrio: VIDRIO, marco: MADERA, nx: 2});
  ventana('fondo', 0.8, 2.2, 1.1, 2.1, 23.3, {vidrio: VIDRIO, marco: MADERA, nx: 2});

  // ---------- Rear facade towards the patio ----------
  ventana('fondo', 3.6, 5.8, 0.1, 2.3, zB, {vidrio: VIDRIO, marco: MADERA, nx: 3});
  ventana('fondo', 6.5, 8.3, 0.9, 2.3, zB, {vidrio: VIDRIO, marco: MADERA, nx: 2});
}
