export const medidas = { ancho: 11.3, fondo: 4.3, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.3, F = 0.1, H = 8.45, T = 8.6;
  const blanco = 0xe2e4e3, blanco2 = 0xd3d6d6, junta = 0xcdd1d1;
  const gris = 0xa9adac, oscuro = 0x3a3f42, zocalo = 0x25282b, marco = 0xd9dcdc;

  // ---------- Massing ----------
  caja(0, W, 3.3, H, F, 2.7, 'liso', blanco);
  caja(1.9, W, 0, 3.3, F, 2.7, 'liso', blanco2);
  caja(0, 1.9, 0, 3.3, 0.9, 2.7, 'liso', 0xc9c9c3);

  // Irregular rear part, following the lot outline
  const zb = x => 3.75 + (x - 0.9) * 0.047;
  cuad([0, 0, 2.7], [0.9, 0, 3.75], [0.9, T, 3.75], [0, T, 2.7], 'liso', blanco2);
  cuad([0.9, 0, 3.75], [W, 0, zb(W)], [W, T, zb(W)], [0.9, T, 3.75], 'liso', blanco2);
  pano('der', 2.7, zb(W), 0, T, W, 'liso', blanco);

  // Roof
  cuad([0, H + 0.02, F], [0.9, H + 0.02, F], [0.9, H + 0.02, 3.75], [0, H + 0.02, 2.7], 'metal', 0x8f9594);
  cuad([0.9, H + 0.02, F], [W, H + 0.02, F], [W, H + 0.02, zb(W)], [0.9, H + 0.02, 3.75], 'metal', 0x8f9594);
  for (let x = 1.5; x < 11; x += 0.8) {
    caja(x, x + 0.05, H, H + 0.07, 0.3, 3.7, 'metal', 0x7d8483);
  }

  // Parapet and dark roof edge
  caja(0, W, H, 8.54, 0.05, 0.25, 'metal', 0xb9bdbc);
  caja(0, 6.1, 8.52, T, 0.02, 0.25, 'metal', oscuro);
  caja(8.1, W, 8.52, T, 0.02, 0.25, 'metal', oscuro);
  caja(0, 0.12, H, T, 0.25, 2.7, 'liso', blanco2);
  caja(W - 0.12, W, H, T, 0.25, 4.2, 'liso', blanco2);

  // Faint panel joints on the large blank wall
  for (let i = 1; i < 8; i++) {
    const x = i * W / 8;
    pano('frente', x - 0.012, x + 0.012, 3.55, H, F - 0.008, 'liso', junta);
  }
  pano('frente', 0, W, 5.98, 6.0, F - 0.008, 'liso', junta);
  for (let i = 1; i < 3; i++) {
    pano('izq', i * 0.9 + 0.09, i * 0.9 + 0.11, 0, H, -0.005, 'liso', junta);
    pano('der', i * 1.3 + 0.09, i * 1.3 + 0.11, 0, H, W + 0.005, 'liso', junta);
  }

  // ---------- Large entrance canopy (left) ----------
  caja(0, 2.45, 4.18, 4.4, -1.5, F, 'metal', 0xc4c8c7);
  caja(0, 2.45, 4.12, 4.18, -1.5, -1.42, 'metal', 0x8d9291);
  for (const x of [0.04, 0.8, 1.6, 2.37]) {
    // tapered brackets under the canopy
    cuad([x, 4.18, -1.45], [x, 4.18, F], [x, 3.35, F], [x, 4.05, -1.45], 'metal', x > 2 ? 0x9da19f : 0xb4b8b6);
    caja(x, x + 0.06, 4.08, 4.18, -1.45, F, 'metal', gris);
  }
  for (const z of [-1.05, -0.6, -0.15]) {
    caja(0, 2.45, 4.1, 4.18, z, z + 0.05, 'metal', 0x979c9b);
  }
  // Tie rod
  cuad([0.15, 6.0, F], [0.15, 6.05, F], [2.1, 4.44, -1.3], [2.1, 4.38, -1.3], 'metal', 0x555a5c);
  caja(0.08, 0.22, 5.93, 6.1, 0.04, F, 'metal', 0x6d7274);

  // ---------- Long thin canopy ----------
  caja(2.45, W, 3.4, 3.5, -0.95, F, 'metal', 0xd0d4d3);
  caja(2.45, W, 3.36, 3.52, -1.0, -0.93, 'metal', 0xb3b8b7);
  inclinado(2.45, W, 3.51, -0.95, 3.68, F, 'metal', 0xdadddc);
  for (const x of [2.6, 3.7, 5.52, 7.45, 9.65, 11.2]) {
    cuad([x, 3.4, -0.9], [x, 3.4, F], [x, 3.02, F], [x, 3.32, -0.9], 'metal', gris);
    caja(x - 0.03, x + 0.03, 3.33, 3.4, -0.9, F, 'metal', gris);
  }

  // ---------- Clerestory strip ----------
  const alta = [[1.98, 5.42, 5], [5.62, 9.55, 6], [9.75, 11.24, 2]];
  for (const [a, b, n] of alta) {
    ventana('frente', a, b, 2.65, 3.02, F, { vidrio: 0x30363a, marco: 0x6f7678, grosor: 0.04, saliente: 0.04, nx: n, ny: 1 });
  }
  for (const x of [5.52, 9.65]) {
    caja(x - 0.09, x + 0.09, 2.6, 3.4, -0.02, F, 'liso', blanco);
  }

  // White fascia above the shop windows
  caja(1.9, W, 2.32, 2.62, -0.12, F, 'liso', 0xe6e8e8);
  caja(1.9, W, 2.29, 2.33, -0.14, F, 'metal', 0x9ea4a6);

  // ---------- Shopfront ----------
  caja(1.9, 5.66, 0, 0.78, 0.02, F, 'liso', zocalo);
  caja(8.04, W, 0, 0.78, 0.02, F, 'liso', zocalo);

  ventana('frente', 1.97, 3.07, 0.8, 2.28, F, { vidrio: 0x9caaad, marco: marco, grosor: 0.05, nx: 2, ny: 3 });
  ventana('frente', 3.13, 4.37, 0.8, 2.28, F, { vidrio: 0x7f9fae, marco: marco, grosor: 0.05, nx: 2, ny: 1 });
  ventana('frente', 4.43, 5.64, 0.8, 2.28, F, { vidrio: 0xb3a797, marco: marco, grosor: 0.05, nx: 2, ny: 1 });
  ventana('frente', 5.72, 6.52, 0.05, 2.28, F, { vidrio: 0xcfd8d6, marco: 0xeef0f0, grosor: 0.08, nx: 2, ny: 1 });
  ventana('frente', 6.58, 8.0, 0.05, 2.28, F, { vidrio: 0xc3d0cc, marco: 0xeef0f0, grosor: 0.08, nx: 2, ny: 1 });
  ventana('frente', 8.08, 9.1, 0.8, 2.28, F, { vidrio: 0x59666a, marco: marco, grosor: 0.05, nx: 2, ny: 1 });
  ventana('frente', 9.16, 10.2, 0.8, 2.28, F, { vidrio: 0xa9a58f, marco: marco, grosor: 0.05, nx: 2, ny: 1 });
  ventana('frente', 10.26, 11.25, 0.8, 2.28, F, { vidrio: 0x8fa3a6, marco: marco, grosor: 0.05, nx: 2, ny: 1 });

  // Simplified photo murals applied to the glazing
  const m = F - 0.03;
  const mancha = (x0, y0, x1, y1, x2, y2, x3, y3, c) =>
    cuad([x0, y0, m], [x1, y1, m], [x2, y2, m], [x3, y3, m], 'liso', c);
  mancha(3.2, 0.87, 3.7, 0.87, 3.68, 1.55, 3.3, 1.75, 0x3f78a0);
  mancha(3.8, 0.87, 4.3, 0.87, 4.3, 1.6, 3.92, 1.9, 0x6f8b52);
  mancha(3.36, 1.6, 3.62, 1.55, 3.6, 2.0, 3.4, 2.02, 0xc79d80);
  mancha(4.5, 0.87, 5.0, 0.87, 4.95, 1.4, 4.6, 1.5, 0xe0d8cc);
  mancha(4.62, 1.45, 4.95, 1.42, 4.92, 2.0, 4.68, 2.05, 0x6b4a35);
  mancha(5.09, 0.87, 5.56, 0.87, 5.5, 1.5, 5.15, 1.75, 0xc9a084);
  mancha(6.72, 1.0, 7.2, 1.0, 7.15, 1.45, 6.85, 1.6, 0x8fae7c);
  mancha(6.9, 1.55, 7.12, 1.5, 7.12, 1.9, 6.92, 1.92, 0xc99b7d);
  mancha(7.38, 1.0, 7.85, 1.0, 7.8, 1.35, 7.42, 1.5, 0xd9c9a8);
  mancha(8.15, 1.35, 8.52, 1.35, 8.5, 1.8, 8.2, 1.9, 0xb5402f);
  mancha(8.65, 0.87, 9.02, 0.87, 9.0, 1.6, 8.7, 1.45, 0xc87a3c);
  mancha(9.25, 0.87, 9.62, 0.87, 9.6, 1.65, 9.3, 1.8, 0x7d9660);
  mancha(9.75, 0.87, 10.12, 0.87, 10.1, 1.5, 9.78, 1.75, 0xd8b697);
  mancha(10.34, 0.87, 10.7, 0.87, 10.66, 1.7, 10.4, 1.5, 0x5b8795);

  // Door handles
  caja(6.06, 6.09, 0.95, 1.35, -0.01, F, 'metal', 0x6e7476);
  caja(6.16, 6.19, 0.95, 1.35, -0.01, F, 'metal', 0x6e7476);

  // Shopfront posts
  for (const x of [1.93, 3.1, 4.4, 5.68, 6.55, 8.04, 9.13, 10.23]) {
    caja(x - 0.03, x + 0.03, 0, 2.32, -0.02, F, 'metal', 0xe1e4e4);
  }

  // ---------- Recessed left bay with the blue kiosk ----------
  caja(0, 1.9, 2.85, 3.1, 0.7, 0.9, 'liso', 0xb8b5aa);
  ventana('frente', 0.1, 1.8, 2.3, 2.8, 0.9, { vidrio: 0x4b5355, marco: 0xbfc3c2, grosor: 0.05, nx: 3, ny: 1 });
  caja(0.15, 1.82, 0, 2.05, 0.42, 0.9, 'liso', 0x24478c);
  caja(0.1, 1.86, 1.78, 2.1, 0.2, 0.9, 'liso', 0x2c62b4);
  pano('frente', 0.1, 1.86, 1.78, 1.84, 0.19, 'liso', 0xe8ecef);
  ventana('frente', 0.25, 1.72, 0.95, 1.74, 0.42, { vidrio: 0x55666f, marco: 0xc9d2da, grosor: 0.05, nx: 3, ny: 1 });
  caja(0.15, 1.82, 0.86, 0.93, 0.28, 0.42, 'metal', 0xcdd2d5);

  // ---------- Rear service doors ----------
  const puerta = (a, b, h, c) => cuad(
    [a, 0, zb(a) + 0.025], [b, 0, zb(b) + 0.025], [b, h, zb(b) + 0.025], [a, h, zb(a) + 0.025], 'metal', c);
  puerta(2.0, 3.0, 2.2, 0x7b8285);
  puerta(6.2, 9.0, 3.0, 0x969c9e);
  for (let i = 1; i < 8; i++) {
    const y = i * 0.375;
    cuad([6.2, y, zb(6.2) + 0.035], [9.0, y, zb(9.0) + 0.035],
      [9.0, y + 0.03, zb(9.0) + 0.035], [6.2, y + 0.03, zb(6.2) + 0.035], 'metal', 0x747b7e);
  }
}
