export const medidas = { ancho: 13.7, fondo: 21.2, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The photos show only vegetation: modest two-storey house inferred from the lot outline
  const muro = 0xd9d2c0, zocalo = 0x7d766b, ladr = 0x9a5a40, teja = 0x8f4f38;
  const marco = 0xe8e6e0, vid = 0x3b4a52, losa = 0xb9b2a4, madera = 0x5b3b26, metal = 0x4a4d4f;
  const X0 = 0.05, X1 = 13.55, Z0 = 0.45, Z1 = 13.35;

  // Ground floor, with a recessed entrance
  caja(X0, 5.3, 0, 2.8, Z0, Z1, 'ladrillo', ladr);
  caja(7.6, X1, 0, 2.8, Z0, Z1, 'ladrillo', ladr);
  caja(5.3, 7.6, 0, 2.8, 1.65, Z1, 'liso', muro);
  caja(5.3, 7.6, 0, 0.15, Z0, 1.65, 'concreto', losa);
  // Upper floor
  caja(X0, X1, 2.8, 5.4, Z0, Z1, 'liso', muro);
  // Floor band and plinths
  caja(X0, X1, 2.7, 2.9, Z0 - 0.08, Z0, 'concreto', losa);
  caja(X0, 5.3, 0, 0.35, Z0 - 0.04, Z0, 'concreto', zocalo);
  caja(7.6, 8.4, 0, 0.35, Z0 - 0.04, Z0, 'concreto', zocalo);
  caja(12.7, X1, 0, 0.35, Z0 - 0.04, Z0, 'concreto', zocalo);

  // Single-storey rear wings around the patio
  caja(X0, 6.95, 0, 2.8, Z1, 15.95, 'liso', muro);
  caja(2.15, 6.95, 0, 2.8, 15.95, 17.55, 'liso', muro);
  caja(2.15, X1, 0, 2.8, 17.55, 21.05, 'liso', muro);
  caja(X0, 6.95, 2.8, 2.95, Z1, 15.95, 'concreto', losa);
  caja(2.15, 6.95, 2.8, 2.95, 15.95, 17.55, 'concreto', losa);
  caja(2.15, X1, 2.8, 2.95, 17.55, 21.05, 'concreto', losa);

  // Main pitched tile roof
  const ex0 = 0, ex1 = 13.6, ez0 = -0.05, ez1 = 13.4, ey = 5.55, ry = 7.45;
  const rz = (ez0 + ez1) / 2;
  caja(ex0, ex1, 5.4, ey, ez0, ez1, 'liso', 0xcfc8b8);
  cuad([ex0, ey, ez0], [ex1, ey, ez0], [ex1, ry, rz], [ex0, ry, rz], 'ladrillo', teja);
  cuad([ex0, ey, ez1], [ex1, ey, ez1], [ex1, ry, rz], [ex0, ry, rz], 'ladrillo', teja);
  for (const x of [X0, X1]) {
    cuad([x, ey, ez0], [x, ey, rz], [x, ry, rz], [x, (ey + ry) / 2, (ez0 + rz) / 2], 'liso', muro);
    cuad([x, ey, ez1], [x, ey, rz], [x, ry, rz], [x, (ey + ry) / 2, (ez1 + rz) / 2], 'liso', muro);
  }
  caja(ex0, ex1, ry - 0.08, ry + 0.08, rz - 0.13, rz + 0.13, 'liso', 0x7c422f);
  // Gutter and downpipes
  caja(ex0, ex1, 5.42, 5.54, ez0 - 0.1, ez0, 'metal', metal);
  caja(0.1, 0.2, 0, 5.4, Z0 - 0.1, Z0, 'metal', metal);
  caja(13.4, 13.5, 0, 5.4, Z0 - 0.1, Z0, 'metal', metal);
  // Chimney
  caja(10.6, 11.4, 5.55, 7.75, 8.4, 9.1, 'ladrillo', ladr);
  caja(10.5, 11.5, 7.75, 7.88, 8.3, 9.2, 'concreto', losa);

  // Front, ground floor
  ventana('frente', 1.0, 4.4, 0.9, 2.3, Z0, {vidrio: vid, marco, nx: 4, ny: 1});
  caja(0.9, 4.5, 0.78, 0.88, Z0 - 0.12, Z0, 'concreto', losa);
  caja(5.75, 6.75, 0.15, 2.35, 1.58, 1.65, 'liso', madera);
  caja(6.55, 6.62, 1.1, 1.3, 1.53, 1.58, 'metal', 0xb8b4a8);
  ventana('frente', 6.9, 7.4, 0.3, 2.35, 1.65, {vidrio: vid, marco, ny: 3});
  // Garage door
  caja(8.4, 12.7, 0, 2.4, Z0 - 0.06, Z0, 'metal', 0x6b6c68);
  for (let i = 1; i < 6; i++)
    caja(8.4, 12.7, i * 0.4 - 0.02, i * 0.4 + 0.02, Z0 - 0.09, Z0 - 0.06, 'metal', metal);
  for (const x of [8.4, 9.8, 11.2, 12.62])
    caja(x, x + 0.08, 0, 2.4, Z0 - 0.1, Z0 - 0.06, 'metal', metal);

  // Front, upper floor
  ventana('frente', 1.0, 4.4, 3.65, 5.0, Z0, {vidrio: vid, marco, nx: 4});
  caja(0.9, 4.5, 3.53, 3.63, Z0 - 0.12, Z0, 'concreto', losa);
  ventana('frente', 5.5, 7.4, 2.95, 5.0, Z0, {vidrio: vid, marco, nx: 2});
  ventana('frente', 8.8, 12.3, 3.65, 5.0, Z0, {vidrio: vid, marco, nx: 4});
  caja(8.7, 12.4, 3.53, 3.63, Z0 - 0.12, Z0, 'concreto', losa);
  // Small balcony above the entrance
  caja(5.1, 7.8, 2.75, 2.92, -0.4, Z0, 'concreto', losa);
  baranda('frente', 5.15, 7.75, 2.92, -0.35, {alto: 0.95, color: metal, cada: 0.15});
  baranda('izq', -0.35, Z0, 2.92, 5.15, {alto: 0.95, color: metal, cada: 0.15});
  baranda('der', -0.35, Z0, 2.92, 7.75, {alto: 0.95, color: metal, cada: 0.15});

  // Side walls: mostly blank, small upper windows
  for (const z of [3.2, 9.2]) {
    ventana('izq', z, z + 1.2, 3.9, 4.9, X0, {vidrio: vid, marco, nx: 2, saliente: 0.04});
    ventana('der', z, z + 1.2, 3.9, 4.9, X1, {vidrio: vid, marco, nx: 2, saliente: 0.04});
  }

  // Back and patio
  rejilla(0.8, 12.8, 3.6, 5.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, Z1, {vidrio: vid, marco, nx: 2, saliente: 0.04});
  }, {margenX: 0.6, margenY: 0.05});
  ventana('fondo', 8.2, 11.8, 0.15, 2.3, Z1, {vidrio: vid, marco, nx: 4});
  ventana('der', 14.4, 16.4, 0.9, 2.2, 6.95, {vidrio: vid, marco, nx: 2});
  ventana('frente', 10.2, 12.2, 0.9, 2.2, 17.55, {vidrio: vid, marco, nx: 2});
  caja(8.2, 9.1, 0, 2.15, 17.49, 17.55, 'liso', madera);
  ventana('fondo', 4.0, 5.4, 1.3, 2.2, 21.05, {vidrio: vid, marco, nx: 2});
  ventana('fondo', 9.6, 11.0, 1.3, 2.2, 21.05, {vidrio: vid, marco, nx: 2});
}
