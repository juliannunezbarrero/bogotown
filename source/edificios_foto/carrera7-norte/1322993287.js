export const medidas = { ancho: 15.1, fondo: 22.1, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const muro = 0xe4e0d6, zoc = 0x8d5a42, teja = 0x9a5238, borde = 0xcfc9bc;
  const vid = 0x3c4a52, mar = 0xf0eee8, madera = 0x5a3b28, gris = 0x9b978e;
  const H = 5.2, R = 6.7, P1 = 2.6;
  const op = { vidrio: vid, marco: mar, nx: 2, ny: 1 };
  const op3 = { vidrio: vid, marco: mar, nx: 3, ny: 1 };

  // Main volumes, following the lot outline
  caja(3.4, 11.45, 0, H, 0.12, 1.2, 'liso', muro);       // front bay
  caja(0.1, 11.45, 0, H, 1.2, 10.0, 'liso', muro);       // main body
  caja(11.45, 14.9, 0, 2.8, 1.3, 3.75, 'liso', muro);    // low right wing
  caja(0.1, 5.2, 0, H, 10.0, 15.3, 'liso', muro);        // rear left block
  caja(5.2, 14.9, 0, H, 10.0, 22.0, 'liso', muro);       // rear wing

  // Brick plinths
  caja(3.4, 6.55, 0, 0.5, 0.07, 0.12, 'ladrillo', zoc);
  caja(7.85, 11.45, 0, 0.5, 0.07, 0.12, 'ladrillo', zoc);
  caja(0.1, 3.4, 0, 0.5, 1.15, 1.2, 'ladrillo', zoc);
  pano('izq', 1.2, 15.3, 0, 0.5, 0.08, 'ladrillo', zoc);
  pano('der', 10.0, 22.0, 0, 0.5, 14.92, 'ladrillo', zoc);

  // Floor band and front cornice
  caja(3.4, 11.45, P1 - 0.08, P1 + 0.08, 0.06, 0.12, 'liso', borde);
  caja(0.1, 3.4, P1 - 0.08, P1 + 0.08, 1.14, 1.2, 'liso', borde);
  caja(3.4, 11.45, H, H + 0.14, 0.06, 1.2, 'liso', borde);
  techo(3.4, 11.45, 0.06, 1.2, H + 0.15, 'concreto', gris);

  // Main tiled gable roof, ridge parallel to the street
  const zm = 5.6;
  inclinado(0.1, 11.45, H, 1.2, R, zm, 'ladrillo', teja);
  inclinado(0.1, 11.45, H, 10.0, R, zm, 'ladrillo', teja);
  cuad([0.1, H, zm], [0.1, H, 10.0], [0.1, R, zm], [0.1, H, 1.2], 'liso', muro);
  cuad([11.45, H, zm], [11.45, H, 10.0], [11.45, R, zm], [11.45, H, 1.2], 'liso', muro);
  caja(0.1, 11.45, R - 0.08, R + 0.06, zm - 0.12, zm + 0.12, 'ladrillo', 0x84452f);

  // Rear wing gable roof, ridge running to the back
  const xm = 10.05, R2 = 6.5;
  cuad([5.2, H, 10.0], [xm, R2, 10.0], [xm, R2, 22.0], [5.2, H, 22.0], 'ladrillo', teja);
  cuad([14.9, H, 10.0], [xm, R2, 10.0], [xm, R2, 22.0], [14.9, H, 22.0], 'ladrillo', teja);
  cuad([xm, H, 22.0], [14.9, H, 22.0], [xm, R2, 22.0], [5.2, H, 22.0], 'liso', muro);
  cuad([xm, H, 10.0], [14.9, H, 10.0], [xm, R2, 10.0], [5.2, H, 10.0], 'liso', muro);
  caja(xm - 0.12, xm + 0.12, R2 - 0.08, R2 + 0.06, 10.0, 22.0, 'ladrillo', 0x84452f);

  // Flat roof of the rear left block, with parapet
  techo(0.1, 5.2, 10.0, 15.3, H + 0.02, 'concreto', gris);
  caja(0.1, 0.25, H, H + 0.4, 10.0, 15.3, 'liso', borde);
  caja(0.25, 5.2, H, H + 0.4, 15.15, 15.3, 'liso', borde);

  // Low wing roof slab
  caja(11.45, 14.9, 2.8, 2.98, 1.25, 3.75, 'liso', borde);
  techo(11.45, 14.9, 1.25, 3.75, 2.99, 'concreto', gris);

  // Chimney
  caja(8.5, 9.2, 5.3, 7.1, 6.6, 7.3, 'ladrillo', zoc);
  caja(8.42, 9.28, 7.1, 7.2, 6.52, 7.38, 'concreto', gris);

  // Main facade
  ventana('frente', 3.95, 6.15, 0.8, 2.2, 0.12, op3);
  ventana('frente', 8.45, 10.85, 0.8, 2.2, 0.12, op3);
  ventana('frente', 3.95, 6.15, 3.4, 4.75, 0.12, op3);
  ventana('frente', 6.65, 7.75, 3.4, 4.75, 0.12, op);
  ventana('frente', 8.45, 10.85, 3.4, 4.75, 0.12, op3);
  ventana('frente', 0.9, 2.6, 0.8, 2.2, 1.2, op);
  ventana('frente', 0.9, 2.6, 3.4, 4.75, 1.2, op);

  // Entrance
  caja(6.6, 7.8, 0, 2.3, 0.05, 0.12, 'liso', mar);
  pano('frente', 6.7, 7.7, 0.02, 2.2, 0.04, 'liso', madera);
  caja(7.5, 7.56, 0.95, 1.2, 0.01, 0.05, 'metal', 0xb8b8b4);

  // Service door in the low wing
  caja(11.95, 14.4, 0, 2.3, 1.25, 1.3, 'metal', 0x6c6a64);
  for (let i = 1; i < 6; i++) {
    const y = i * 0.38;
    caja(11.95, 14.4, y - 0.015, y + 0.015, 1.23, 1.25, 'metal', 0x4f4d49);
  }

  // Side and rear windows
  for (let f = 0; f < 2; f++) {
    const y0 = f * P1 + 0.85, y1 = y0 + 1.3;
    for (const z of [2.6, 6.2, 11.8]) ventana('izq', z, z + 1.5, y0, y1, 0.1, op);
    for (const z of [5.0, 7.6]) ventana('der', z, z + 1.4, y0, y1, 11.45, op);
    for (const z of [11.2, 14.8, 18.6]) ventana('der', z, z + 1.6, y0, y1, 14.9, op);
    for (const z of [16.2, 19.2]) ventana('izq', z, z + 1.5, y0, y1, 5.2, op);
    ventana('frente', 12.4, 14.0, y0, y1, 10.0, op);
    ventana('fondo', 1.7, 3.6, y0, y1, 15.3, op);
    ventana('fondo', 6.1, 8.1, y0, y1, 22.0, op);
    ventana('fondo', 12.0, 14.0, y0, y1, 22.0, op);
  }
  ventana('fondo', 9.1, 11.0, 0.05, 2.2, 22.0, op);
  ventana('fondo', 9.3, 10.8, 3.45, 4.75, 22.0, op);
}
