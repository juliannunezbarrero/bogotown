export const medidas = { ancho: 16.7, fondo: 16.8, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xd9b79c, claro = 0xd8d5cc, teja = 0xa4583f, madera = 0xb08a4e;
  const oscuro = 0x4a4540, vidrio = 0x5d6a70, gris = 0x8b8d8b, cubierta = 0xa9aaa5;
  const X0 = 0.3, X1 = 16.5, Z1 = 11.6;

  // Main two-storey volume and lower rear wings
  caja(X0, X1, 0, 6.3, 0, Z1, 'liso', crema);
  caja(8.85, 13.65, 0, 3.3, Z1, 16.75, 'liso', crema);
  caja(13.65, X1, 0, 3.3, Z1, 12.75, 'liso', crema);
  caja(8.85, 13.65, 3.3, 3.5, Z1, 16.75, 'concreto', claro);
  caja(13.65, X1, 3.3, 3.5, Z1, 12.75, 'concreto', claro);

  // Pale projecting eave and low pitched roof
  caja(X0, X1, 6.3, 6.55, -0.5, Z1, 'liso', claro);
  cuad([X0, 6.55, -0.5], [X1, 6.55, -0.5], [X1, 7.7, 5.5], [X0, 7.7, 5.5], 'metal', cubierta);
  cuad([X1, 6.55, Z1], [X0, 6.55, Z1], [X0, 7.7, 5.6], [X1, 7.7, 5.6], 'metal', cubierta);
  for (const x of [X0, X1]) {
    cuad([x, 6.55, -0.5], [x, 6.55, Z1], [x, 7.7, 5.6], [x, 7.7, 5.5], 'liso', crema);
  }
  caja(X0, X1, 7.64, 7.75, 5.4, 5.7, 'metal', gris);

  // Brick plinth, interrupted at the entrances
  for (const [a, b] of [[X0, 0.7], [3.7, 7.6], [8.9, X1]]) {
    caja(a, b, 0, 0.65, -0.1, 0, 'ladrillo', teja);
  }

  // Thin floor band
  caja(X0, X1, 3.2, 3.4, -0.1, 0, 'liso', claro);

  // Upper floor windows
  const alta = [[1.0, 4.2, 4], [7.7, 10.3, 3], [11.0, 13.2, 3], [13.9, 16.0, 3]];
  for (const [a, b, n] of alta) {
    ventana('frente', a, b, 4.55, 6.0, 0, {vidrio: vidrio, marco: oscuro, nx: n, ny: 1});
    caja(a - 0.1, b + 0.1, 4.4, 4.5, -0.13, 0, 'concreto', claro);
  }

  // Upper section screened with vertical timber slats
  pano('frente', 4.9, 7.2, 4.0, 6.25, -0.02, 'vidrio', 0x353a3a);
  for (let i = 0; i < 13; i++) {
    const x = 4.9 + i * 0.185;
    caja(x, x + 0.08, 4.0, 6.3, -0.16, 0, 'liso', i % 3 === 1 ? 0x93703e : madera);
  }
  caja(4.85, 7.25, 3.9, 4.02, -0.18, 0, 'liso', madera);
  caja(4.85, 7.25, 5.1, 5.18, -0.12, 0, 'liso', 0x93703e);

  // Ground floor: yellow-brown barred gate
  pano('frente', 0.7, 3.7, 0, 2.75, -0.02, 'metal', oscuro);
  for (let i = 0; i < 16; i++) {
    const x = 0.72 + i * 0.193;
    caja(x, x + 0.07, 0, 2.75, -0.12, 0, 'metal', madera);
  }
  caja(0.65, 3.75, 2.7, 2.85, -0.15, 0, 'metal', madera);
  caja(0.7, 3.7, 1.3, 1.4, -0.14, 0, 'metal', madera);

  // Entrance door with small canopy
  caja(7.7, 8.8, 0, 2.35, -0.06, 0, 'liso', 0x6b4a32);
  ventana('frente', 7.8, 8.7, 2.4, 2.8, 0, {vidrio: vidrio, marco: oscuro});
  caja(8.55, 8.62, 1.0, 1.25, -0.12, -0.05, 'metal', 0xb9b9b3);
  caja(7.5, 9.0, 2.87, 2.99, -0.7, 0, 'concreto', claro);

  // Ground floor windows with bars
  for (const [a, b, n] of [[4.7, 6.8, 3], [9.8, 12.2, 3], [13.2, 15.6, 3]]) {
    ventana('frente', a, b, 1.1, 2.6, 0, {vidrio: vidrio, marco: claro, nx: n, ny: 1});
    baranda('frente', a, b, 1.1, -0.1, {alto: 1.45, color: oscuro, cada: 0.2});
    caja(a - 0.1, b + 0.1, 0.98, 1.1, -0.16, 0, 'concreto', claro);
  }

  // Back windows
  for (const [a, b] of [[1.4, 3.4], [5.0, 7.0], [9.6, 11.6], [13.2, 15.2]]) {
    ventana('fondo', a, b, 4.5, 5.8, Z1, {vidrio: vidrio, marco: claro, nx: 2});
  }
  ventana('fondo', 1.4, 3.4, 1.1, 2.5, Z1, {vidrio: vidrio, marco: claro, nx: 2});
  caja(5.4, 6.4, 0, 2.2, Z1, Z1 + 0.05 - 0.06 + 0.005, 'liso', 0x6b4a32);
  ventana('izq', 13.2, 15.2, 1.1, 2.4, 8.85, {vidrio: vidrio, marco: claro, nx: 2});

  // Rooftop water tank on the rear wing
  caja(10.4, 11.6, 3.5, 4.4, 14.2, 15.4, 'liso', 0x4d5558);
}
