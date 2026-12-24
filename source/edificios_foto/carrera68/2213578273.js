export const medidas = { ancho: 12.3, fondo: 9.0, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e4e0, W2 = 0xd3d4d2, G = 0x8f9294, D = 0x55585b;
  const V = 0x3a444b, M = 0x4a4d50, ZOC = 0x85837e;

  // Main volumes (L-shaped plan)
  caja(0, 12.3, 0, 6.5, 0, 4.85, 'liso', W);
  caja(0, 7.65, 0, 6.5, 4.85, 8.85, 'liso', W2);

  // Plinth and band between storeys
  caja(0, 12.3, 0, 0.4, -0.05, 0, 'concreto', ZOC);
  caja(0, 12.3, 3.05, 3.25, -0.12, 0, 'liso', W2);

  // Wide projecting eave and low dark roof
  caja(0, 12.3, 6.4, 6.78, -0.8, 4.85, 'liso', 0xdedfdd);
  caja(0, 12.3, 6.72, 6.84, -0.86, -0.7, 'metal', D);
  inclinado(0, 12.3, 6.84, -0.8, 7.3, 2.6, 'liso', 0x74777a);
  for (const x of [0.01, 12.29]) {
    cuad([x, 6.75, -0.8], [x, 6.84, -0.8], [x, 7.3, 2.6], [x, 6.75, 2.6], 'liso', W2);
  }
  pano('fondo', 0, 12.3, 6.75, 7.3, 2.6, 'liso', W2);
  techo(0, 12.3, 2.6, 4.85, 6.8, 'concreto', G);

  // Rear flat roof with parapet
  techo(0, 7.65, 4.85, 8.85, 6.52, 'concreto', G);
  caja(0, 0.15, 6.5, 6.95, 4.85, 8.85, 'liso', W2);
  caja(7.5, 7.65, 6.5, 6.95, 4.85, 8.85, 'liso', W2);
  caja(0.15, 7.5, 6.5, 6.95, 8.7, 8.85, 'liso', W2);

  // Upper gabled volume
  const gx0 = 3.4, gx1 = 11.2, px = 6.7, gy = 8.45, py = 9.65, z0 = 2.6, z1 = 4.85;
  caja(gx0, gx1, 6.7, gy, z0, z1, 'liso', 0xd0d3d5);
  for (const z of [z0, z1]) {
    cuad([gx0, gy, z], [px, py, z], [gx1, gy, z], [px, gy, z], 'liso', 0xd0d3d5);
  }
  cuad([gx0, gy, z0], [px, py, z0], [px, py, z1], [gx0, gy, z1], 'liso', G);
  cuad([px, py, z0], [gx1, gy, z0], [gx1, gy, z1], [px, py, z1], 'liso', G);
  // Edge trim along the gable
  cuad([gx0, gy - 0.12, z0 - 0.03], [px, py - 0.12, z0 - 0.03], [px, py + 0.03, z0 - 0.03], [gx0, gy + 0.03, z0 - 0.03], 'liso', 0xa9adb0);
  cuad([px, py - 0.12, z0 - 0.03], [gx1, gy - 0.12, z0 - 0.03], [gx1, gy + 0.03, z0 - 0.03], [px, py + 0.03, z0 - 0.03], 'liso', 0xa9adb0);

  // Chimney
  caja(2.65, 3.42, 6.75, 9.6, 2.65, 3.45, 'liso', 0xc9cccd);
  caja(2.58, 3.48, 9.6, 9.78, 2.58, 3.52, 'concreto', 0xa5a8a9);

  // Dark water tank on its base
  caja(5.7, 6.9, 6.9, 7.35, 1.4, 2.5, 'concreto', G);
  caja(5.85, 6.75, 7.35, 8.2, 1.5, 2.4, 'liso', 0x25282b);
  caja(6.05, 6.55, 8.2, 8.32, 1.7, 2.2, 'liso', 0x25282b);

  // Upper-floor front windows
  const op = {vidrio: V, marco: M};
  ventana('frente', 0.6, 3.9, 4.25, 6.0, 0, {...op, nx: 4, ny: 1});
  ventana('frente', 5.1, 6.8, 4.95, 6.0, 0, {...op, nx: 3, ny: 1});
  ventana('frente', 8.0, 10.9, 4.25, 6.0, 0, {...op, nx: 4, ny: 2});
  caja(0.5, 4.0, 4.12, 4.25, -0.14, 0, 'concreto', W2);
  caja(5.0, 6.9, 4.82, 4.95, -0.14, 0, 'concreto', W2);
  caja(7.9, 11.0, 4.12, 4.25, -0.14, 0, 'concreto', W2);
  // Slim pilasters framing the facade
  caja(0, 0.25, 0, 6.4, -0.14, 0, 'liso', W);
  caja(7.25, 7.5, 0, 6.4, -0.14, 0, 'liso', W2);
  caja(12.05, 12.3, 0, 6.4, -0.14, 0, 'liso', W);

  // Ground floor: garage, entrance, window
  caja(0.6, 3.9, 0, 2.5, -0.07, 0, 'metal', 0x777b7e);
  for (let i = 1; i < 8; i++) {
    caja(0.6, 3.9, i * 0.31, i * 0.31 + 0.03, -0.09, -0.07, 'metal', D);
  }
  caja(5.1, 6.1, 0, 2.3, -0.07, 0, 'liso', 0x5a4538);
  ventana('frente', 6.2, 6.8, 0.5, 2.3, 0, op);
  caja(4.8, 7.0, 2.5, 2.64, -0.75, 0, 'concreto', W2);
  ventana('frente', 8.0, 10.9, 0.95, 2.4, 0, {...op, nx: 4, ny: 1});
  caja(7.9, 11.0, 0.82, 0.95, -0.14, 0, 'concreto', W2);

  // Left side
  ventana('izq', 1.4, 2.9, 4.4, 5.9, 0.07, {...op, nx: 2});
  ventana('izq', 5.8, 7.2, 4.4, 5.9, 0.07, {...op, nx: 2});
  // Right side
  ventana('der', 1.6, 3.0, 4.5, 5.9, 12.23, {...op, nx: 2});
  ventana('der', 6.0, 7.5, 4.4, 5.8, 7.65, {...op, nx: 2});
  ventana('der', 6.0, 7.5, 1.0, 2.4, 7.65, {...op, nx: 2});

  // Back
  for (const x of [1.0, 4.6]) {
    ventana('fondo', x, x + 1.9, 4.3, 5.8, 8.85, {...op, nx: 2});
    ventana('fondo', x, x + 1.9, 1.0, 2.4, 8.85, {...op, nx: 2});
  }
  ventana('fondo', 9.0, 11.0, 4.3, 5.8, 4.85, {...op, nx: 3});
  caja(9.4, 10.4, 0, 2.2, 4.85, 4.9, 'metal', 0x6b6f72);
}
