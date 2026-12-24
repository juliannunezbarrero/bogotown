export const medidas = { ancho: 6.1, fondo: 14.3, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xd3cbb6, claro = 0xe0dacb, zocalo = 0x8b857a;
  const teja = 0x8495a6, borde = 0x6c7a88, marco = 0xe6e4dc, vidrio = 0x46545e;
  const E = 5.05, ZR = 7.15, ZB = 14.2, S = 0.1409;
  const h = z => z <= ZR ? 5.2 + S * (z + 0.3) : 5.2 + S * (ZR + 0.3) - S * (z - ZR);

  // Massing, following the stepped lot outline
  caja(2.6, 6.1, 0, E, 0, ZB, 'liso', crema);
  caja(0.1, 2.6, 0, E, 3.8, 9.8, 'liso', crema);
  caja(0.1, 2.6, 0, E, 10.5, ZB, 'liso', crema);

  // Upper side walls that close the space under the pitched roof
  const lado = (x, z0, z1) => cuad([x, E, z0], [x, E, z1], [x, h(z1), z1], [x, h(z0), z0], 'liso', crema);
  lado(6.1, 0, ZR);
  lado(6.1, ZR, ZB);
  lado(2.6, 0, 3.8);
  lado(0.1, 3.8, ZR);
  lado(0.1, ZR, 9.8);
  lado(2.6, 9.8, 10.5);
  lado(0.1, 10.5, ZB);
  pano('frente', 2.6, 6.1, E, h(0), 0, 'liso', crema);
  pano('frente', 0.1, 2.6, E, h(3.8), 3.8, 'liso', crema);
  pano('fondo', 0.1, 2.6, E, h(9.8), 9.8, 'liso', crema);
  pano('frente', 0.1, 2.6, E, h(10.5), 10.5, 'liso', crema);
  pano('fondo', 0.1, 6.1, E, h(ZB), ZB, 'liso', crema);

  // Low-pitched blue-grey sheet roof
  const falda = (x0, x1, z0, z1) => inclinado(x0, x1, h(z0), z0, h(z1), z1, 'metal', teja);
  falda(2.6, 6.1, -0.3, ZR);
  falda(2.6, 6.1, ZR, ZB);
  falda(0.1, 2.6, 3.5, ZR);
  falda(0.1, 2.6, ZR, 9.8);
  falda(0.1, 2.6, 10.5, ZB);
  caja(0.1, 6.1, h(ZR) - 0.08, h(ZR) + 0.06, ZR - 0.13, ZR + 0.13, 'metal', borde);

  // Eaves and gutters
  caja(2.6, 6.1, E, 5.2, -0.3, 0, 'metal', borde);
  caja(0.1, 2.6, h(3.5) - 0.15, h(3.5), 3.5, 3.8, 'metal', borde);
  caja(0.1, 6.1, E, 5.2, ZB, ZB + 0.08, 'metal', borde);

  // Plinth and floor band
  caja(2.6, 6.1, 0, 0.4, -0.04, 0, 'concreto', zocalo);
  caja(0.1, 2.6, 0, 0.4, 3.76, 3.8, 'concreto', zocalo);
  caja(2.6, 6.1, 2.6, 2.78, -0.06, 0, 'liso', claro);
  caja(0.1, 2.6, 2.6, 2.78, 3.74, 3.8, 'liso', claro);

  // Main facade
  ventana('frente', 3.0, 5.7, 0.95, 2.3, 0, {vidrio, marco, nx: 3});
  caja(2.9, 5.8, 0.83, 0.93, -0.12, 0, 'concreto', claro);
  rejilla(2.8, 5.9, 3.3, 4.6, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio, marco, nx: 2});
    caja(a0 - 0.06, a1 + 0.06, y0 - 0.1, y0, -0.12, 0, 'concreto', claro);
  }, {margenX: 0.15, margenY: 0});

  // Recessed left wing with the entrance
  caja(0.45, 1.4, 0, 2.2, 3.73, 3.8, 'liso', 0x5d4636);
  caja(1.24, 1.3, 1.0, 1.15, 3.68, 3.73, 'metal', 0xb5b5b0);
  caja(0.3, 1.55, 2.3, 2.4, 3.1, 3.8, 'concreto', claro);
  ventana('frente', 1.7, 2.35, 1.0, 2.2, 3.8, {vidrio, marco});
  ventana('frente', 0.6, 2.1, 3.3, 4.6, 3.8, {vidrio, marco, nx: 2});
  caja(0.54, 2.16, 3.2, 3.3, 3.68, 3.8, 'concreto', claro);

  // Left side
  ventana('izq', 1.2, 2.6, 3.3, 4.6, 2.6, {vidrio, marco, nx: 2});
  ventana('izq', 5.9, 7.3, 3.3, 4.6, 0.1, {vidrio, marco, nx: 2});
  ventana('izq', 11.7, 13.0, 3.3, 4.6, 0.1, {vidrio, marco, nx: 2});

  // Back
  rejilla(0.3, 5.9, 3.3, 4.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio, marco, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  ventana('fondo', 0.7, 2.3, 0.95, 2.3, ZB, {vidrio, marco, nx: 2});
  ventana('fondo', 3.4, 5.4, 0.1, 2.3, ZB, {vidrio, marco, nx: 2});
}
