// NOTE: the red marks frame mostly a steel post and a pedestrian footbridge (street
// infrastructure). This models the low building partly visible behind them: white
// two-storey body, blue band on the left, painted shutters, dark clad top storey.
// Hidden parts (sides, back, roof, much of the facade) and all heights are inferred.
export const medidas = { ancho: 11.1, fondo: 14.5, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.1, D = 14.5;
  const blanco = 0xd9d9d3, zocalo = 0x85868a, azul = 0x24479b, negro = 0x2b2e34;
  const nervio = 0x3a3e45, gris = 0x8d9195, vidrio = 0x40505c, marco = 0xe6e6e2;

  // Main volumes
  caja(0, W, 0, 7, 0, D, 'liso', blanco);
  caja(0.2, W - 0.2, 7, 10.3, 0.5, D - 0.4, 'metal', negro);

  // Plinth, floor band and parapet
  caja(0, W, 0, 0.35, -0.05, 0, 'concreto', zocalo);
  caja(0, W, 3.45, 3.65, -0.1, 0, 'concreto', 0xb9bab6);
  caja(0, W, 6.85, 7.2, -0.08, 0.15, 'concreto', 0xc4c5c1);
  caja(0, 0.15, 7, 7.2, 0.15, D, 'concreto', 0xc4c5c1);
  caja(W - 0.15, W, 7, 7.2, 0.15, D, 'concreto', 0xc4c5c1);
  caja(0.15, W - 0.15, 7, 7.2, D - 0.15, D, 'concreto', 0xc4c5c1);

  // Painted roller shutters
  const persiana = (a, b, color) => {
    caja(a - 0.1, b + 0.1, 2.85, 3.1, -0.12, 0, 'metal', gris);
    caja(a - 0.1, a, 0, 2.85, -0.09, 0, 'metal', gris);
    caja(b, b + 0.1, 0, 2.85, -0.09, 0, 'metal', gris);
    pano('frente', a, b, 0.02, 2.85, -0.06, 'metal', color);
  };
  const q = (pts, z, color) =>
    cuad([pts[0], pts[1], z], [pts[2], pts[3], z], [pts[4], pts[5], z], [pts[6], pts[7], z], 'liso', color);

  // Eye mural
  persiana(0.4, 2.8, 0xb9b8b4);
  q([0.55, 1.5, 1.6, 0.75, 2.65, 1.5, 1.6, 2.3], -0.07, 0x59406f);
  q([0.85, 1.5, 1.6, 1.0, 2.35, 1.5, 1.6, 2.05], -0.08, 0x9fb79a);
  q([1.3, 1.5, 1.6, 1.15, 1.9, 1.5, 1.6, 1.88], -0.09, 0x25202e);

  // Orange, red and blue mural
  persiana(3.4, 5.6, 0xd9772b);
  q([3.45, 0.1, 4.4, 0.1, 4.0, 1.5, 3.45, 1.9], -0.07, 0x2f69ad);
  q([4.3, 0.4, 5.5, 0.2, 5.4, 1.5, 4.5, 1.9], -0.07, 0xbd3430);
  q([3.7, 1.9, 4.9, 1.8, 5.3, 2.6, 3.9, 2.7], -0.07, 0xe5b63b);

  // Lunch sign
  aviso('frente', 0.4, 2.8, 3.12, 3.44, -0.13, 'ALMUERZO', {fondo: 0xe3e0d5, tinta: 0x2c2c33});
  caja(0.4, 2.8, 3.12, 3.44, -0.12, 0, 'metal', gris);

  // Blue door and barred ground-floor windows
  caja(6.2, 7.4, 0, 2.7, -0.06, 0, 'metal', azul);
  for (let i = 1; i < 4; i++)
    caja(6.2 + i * 0.3 - 0.015, 6.2 + i * 0.3 + 0.015, 0.1, 2.6, -0.09, -0.06, 'metal', 0x18346f);
  for (const a of [7.95, 9.45]) {
    ventana('frente', a, a + 1.1, 0.8, 2.75, 0, {vidrio, marco, nx: 2, ny: 2});
    caja(a - 0.08, a + 1.18, 0.68, 0.8, -0.12, 0, 'concreto', 0xb9bab6);
    for (let i = 0; i <= 6; i++) {
      const x = a + 0.04 + i * 0.17;
      caja(x - 0.012, x + 0.012, 0.8, 2.75, -0.1, 0, 'metal', 0xd2d3d1);
    }
  }

  // Second storey: blue band with strip glazing, then separate windows
  caja(0, 6, 4.35, 6.05, -0.08, 0, 'metal', azul);
  rejilla(0.2, 5.8, 4.65, 5.75, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, -0.08, {vidrio, marco: 0x1c3676, nx: 2});
  }, {margenX: 0.08, margenY: 0});
  for (const a of [6.6, 8.1, 9.6]) {
    ventana('frente', a, a + 1.0, 4.3, 6.1, 0, {vidrio, marco, nx: 2, ny: 2});
    caja(a - 0.08, a + 1.08, 4.18, 4.3, -0.1, 0, 'concreto', 0xb9bab6);
  }

  // Dark top storey: ribbed cladding and windows
  for (let i = 0; i <= 18; i++) {
    const x = 0.25 + i * (W - 0.5) / 18;
    caja(x - 0.03, x + 0.03, 9.35, 10.3, 0.44, 0.5, 'metal', nervio);
    caja(x - 0.03, x + 0.03, 7, 7.75, 0.44, 0.5, 'metal', nervio);
    caja(x - 0.03, x + 0.03, 7, 10.3, D - 0.4, D - 0.34, 'metal', nervio);
  }
  rejilla(0.5, W - 0.5, 7.9, 9.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.5, {vidrio: 0x303d48, marco: 0x555b62, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  for (let i = 0; i <= 18; i++) {
    const z = 0.7 + i * (D - 1.3) / 18;
    caja(0.14, 0.2, 7, 10.3, z - 0.03, z + 0.03, 'metal', nervio);
    caja(W - 0.2, W - 0.14, 7, 10.3, z - 0.03, z + 0.03, 'metal', nervio);
  }

  // Roof: edge trim, low metal sheet and ribs
  techo(0.2, W - 0.2, 0.5, D - 0.4, 10.32, 'metal', 0x777d82);
  caja(0.1, W - 0.1, 10.3, 10.6, 0.4, 0.55, 'metal', gris);
  caja(0.1, W - 0.1, 10.3, 10.6, D - 0.45, D - 0.3, 'metal', gris);
  caja(0.1, 0.25, 10.3, 10.6, 0.55, D - 0.45, 'metal', gris);
  caja(W - 0.25, W - 0.1, 10.3, 10.6, 0.55, D - 0.45, 'metal', gris);
  for (let i = 1; i < 12; i++) {
    const x = i * W / 12;
    caja(x - 0.03, x + 0.03, 10.3, 10.38, 0.55, D - 0.45, 'metal', 0x858b90);
  }

  // Back facade (inferred)
  for (const a of [1.2, 4.8, 8.4]) {
    ventana('fondo', a, a + 1.5, 4.4, 5.9, D, {vidrio, marco, nx: 2});
    ventana('fondo', a, a + 1.5, 7.9, 9.2, D - 0.4, {vidrio: 0x303d48, marco: 0x555b62, nx: 2});
  }
  ventana('fondo', 1.2, 2.7, 1.1, 2.5, D, {vidrio, marco, nx: 2});
  ventana('fondo', 8.4, 9.9, 1.1, 2.5, D, {vidrio, marco, nx: 2});
  pano('fondo', 5.0, 6.0, 0.02, 2.3, D, 'metal', azul);
}
