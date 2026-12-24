export const medidas = { ancho: 15.4, fondo: 6.8, alto: 10.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15.4, X0 = 0.08, X1 = 15.32, ZF = 2.6, ZB = 6.72;
  const blanco = 0xe4e7ea, nervio = 0xcfd4d9, zocalo = 0xb9bab6;
  const oscuro = 0x34373c, acero = 0x3f434a, vidrio = 0x51636f, remate = 0xf0f1f2;
  const base = 6.4, pend = 0.25;
  const h = x => base + x * pend;

  // Main shed: solid body and mono-pitch upper wedge rising to the right
  caja(X0, X1, 0, base, ZF, ZB, 'liso', blanco);
  cuad([X0, base, ZF], [X1, base, ZF], [X1, h(X1), ZF], [X0, h(X0), ZF], 'metal', blanco);
  cuad([X1, base, ZB], [X0, base, ZB], [X0, h(X0), ZB], [X1, h(X1), ZB], 'metal', blanco);
  pano('der', ZF, ZB, base, h(X1), X1, 'metal', blanco);
  pano('izq', ZF, ZB, base, h(X0), X0, 'metal', blanco);
  cuad([X0, h(X0), ZF], [X1, h(X1), ZF], [X1, h(X1), ZB], [X0, h(X0), ZB], 'metal', 0xb4babf);

  // Corrugated cladding
  const n = 44, paso = (X1 - X0) / n;
  for (let i = 0; i < n; i++) {
    const x = X0 + i * paso + 0.08;
    caja(x, x + 0.13, 3.95, h(x), ZF - 0.06, ZF, 'metal', nervio);
    caja(x, x + 0.13, 0.5, h(x), ZB, ZB + 0.06, 'metal', nervio);
  }
  for (let i = 0; i < 12; i++) {
    const z = ZF + 0.1 + i * 0.342;
    caja(0.02, X0, 0.5, h(X0), z, z + 0.13, 'metal', nervio);
    caja(X1, W - 0.02, 0.5, h(X1), z, z + 0.13, 'metal', nervio);
  }

  // Standing seams on the roof
  for (let i = 1; i < 12; i++) {
    const z = ZF + i * (ZB - ZF) / 12;
    cuad([X0, h(X0), z], [X1, h(X1), z], [X1, h(X1) + 0.07, z], [X0, h(X0) + 0.07, z], 'metal', 0x9da4aa);
  }

  // Sloping edge flashings
  for (const [z0, z1] of [[ZF - 0.1, ZF + 0.12], [ZB - 0.12, 6.8]]) {
    const a = h(0) - 0.16, b = h(W) - 0.16, c = h(0) + 0.14, d = h(W) + 0.14;
    cuad([0, a, z0], [W, b, z0], [W, d, z0], [0, c, z0], 'metal', remate);
    cuad([0, a, z1], [W, b, z1], [W, d, z1], [0, c, z1], 'metal', remate);
    cuad([0, c, z0], [W, d, z0], [W, d, z1], [0, c, z1], 'metal', remate);
    cuad([0, a, z0], [W, b, z0], [W, b, z1], [0, a, z1], 'metal', remate);
  }
  caja(X1 - 0.02, W, h(W) - 0.16, h(W) + 0.14, ZF - 0.1, 6.8, 'metal', remate);
  caja(0, X0 + 0.02, h(0) - 0.16, h(0) + 0.14, ZF - 0.1, 6.8, 'metal', remate);

  // Plinth
  caja(0.02, W - 0.02, 0, 0.45, ZF - 0.08, 6.8, 'concreto', zocalo);

  // Glazed ground floor sheltered by the canopy
  const vanos = [[0.6, 3.5], [4.1, 7.2], [10.3, 12.4], [12.8, 14.9]];
  for (const [a, b] of vanos) {
    ventana('frente', a, b, 0.65, 3.2, ZF, {vidrio, marco: acero, nx: 3, ny: 2, saliente: 0.08});
  }
  // Entrance
  caja(7.75, 9.75, 0, 3.3, ZF - 0.12, ZF, 'metal', acero);
  ventana('frente', 7.87, 8.73, 0.08, 2.5, ZF - 0.12, {vidrio, marco: 0x777d83});
  ventana('frente', 8.77, 9.63, 0.08, 2.5, ZF - 0.12, {vidrio, marco: 0x777d83});
  ventana('frente', 7.87, 9.63, 2.6, 3.2, ZF - 0.12, {vidrio, marco: 0x777d83, nx: 2});

  // Dark steel canopy
  caja(0, W, 4.3, 4.42, -1.35, ZF, 'metal', oscuro);
  caja(0, W, 4.05, 4.55, -1.45, -1.33, 'metal', oscuro);
  caja(0, 0.12, 4.05, 4.55, -1.35, ZF, 'metal', oscuro);
  caja(W - 0.12, W, 4.05, 4.55, -1.35, ZF, 'metal', oscuro);
  for (let i = 0; i <= 30; i++) {
    const x = 0.15 + i * 0.5;
    caja(x, x + 0.06, 4.42, 4.49, -1.33, ZF - 0.06, 'metal', 0x50555b);
  }
  // Purlins and main beams
  for (const z of [-0.75, 0.75, 1.55]) {
    caja(0.12, W - 0.12, 4.17, 4.3, z, z + 0.08, 'metal', acero);
  }
  caja(0.12, W - 0.12, 3.95, 4.3, 0.02, 0.2, 'metal', acero);
  for (const x of [0.4, 5.2, 10, 14.8]) {
    caja(x, x + 0.2, 0, 4.3, 0.01, 0.21, 'metal', acero);
    caja(x - 0.1, x + 0.3, 0, 0.12, 0, 0.32, 'concreto', 0x9a9890);
    caja(x + 0.03, x + 0.17, 4.02, 4.3, -1.33, ZF, 'metal', acero);
    // Diagonal braces towards the wall
    cuad([x + 0.1, 3.05, 0.21], [x + 0.1, 3.25, 0.21], [x + 0.1, 4.1, 1.1], [x + 0.1, 4.1, 0.9], 'metal', acero);
  }
  // Exposed, worn brown soffit panels
  for (const [a, b, z0, z1] of [[2, 3.6, -1.2, -0.1], [6.2, 8.4, -1.1, -0.1], [8.8, 9.7, 0.3, 1.4], [11.2, 13.2, -1.2, -0.2]]) {
    caja(a, b, 4.24, 4.31, z0, z1, 'liso', 0x9b7656);
  }

  // Side and rear openings
  ventana('izq', 3.5, 5.8, 1.3, 2.7, 0.02, {vidrio, marco: acero, nx: 3, saliente: 0.02});
  ventana('der', 3.5, 5.8, 1.3, 2.7, W - 0.02, {vidrio, marco: acero, nx: 3, saliente: 0.02});
  rejilla(1, 14.4, 4.3, 5.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 6.78, {vidrio, marco: acero, nx: 3, saliente: 0.02});
  }, {margenX: 0.4, margenY: 0.05});
  pano('fondo', 7.1, 8.1, 0, 2.2, 6.8, 'metal', 0x777d83);
}
