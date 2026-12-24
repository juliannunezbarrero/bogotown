export const medidas = { ancho: 8.0, fondo: 13.6, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.0, D = 13.6;
  const amarillo = 0xd2d08a, crema = 0xd9d6c4, ladr = 0x6b4238, gris = 0x8f8b82;
  const blanco = 0xdcdcd4, oscuro = 0x25282a, verde = 0x1f5560;

  // ---- Main volumes ----
  caja(0, W, 0, 3.5, 0.5, D, 'concreto', gris);
  caja(0, W, 3.5, 6.0, 0.2, D, 'concreto', gris);
  // tall yellow front panel / parapet
  caja(0, W, 3.5, 6.7, 0, 0.2, 'liso', amarillo);
  caja(0, W, 6.7, 6.8, 0, 0.25, 'metal', 0xb9b77c);
  // panel joints
  for (let i = 1; i < 5; i++) {
    pano('frente', i * 1.6 - 0.015, i * 1.6 + 0.015, 5.2, 6.7, -0.01, 'liso', 0xb5b373);
  }

  // side and back parapets
  caja(0, 0.15, 6.0, 6.6, 0.2, D, 'ladrillo', 0x8a5a48);
  caja(W - 0.15, W, 6.0, 6.6, 0.2, D, 'ladrillo', 0x8a5a48);
  caja(0.15, W - 0.15, 6.0, 6.15, D - 0.15, D, 'ladrillo', 0x8a5a48);

  // sloped sheet roof, draining to the back
  inclinado(0.15, W - 0.15, 6.5, 0.2, 6.1, D - 0.15, 'metal', 0x8d9090);
  for (let i = 1; i < 12; i++) {
    const x = 0.15 + i * 0.64;
    cuad([x, 6.5, 0.2], [x + 0.06, 6.53, 0.2], [x + 0.06, 6.13, D - 0.15], [x, 6.1, D - 0.15], 'metal', 0x747878);
  }

  // ---- Long sign ----
  caja(0.05, W - 0.05, 3.75, 5.0, -0.18, 0, 'liso', blanco);
  aviso('frente', 0.1, W - 0.1, 3.82, 4.93, -0.2, 'SUPERMERCADOS PARAISO', { fondo: 0xd5e0dc, tinta: verde });
  caja(0, W, 3.4, 3.6, -0.12, 0.5, 'liso', crema);

  // ---- Ground floor: piers and walls ----
  caja(0, 0.35, 0, 3.4, 0, 0.5, 'liso', crema);
  caja(3.85, 4.05, 0, 3.4, 0, 0.5, 'liso', crema);
  caja(5.55, 6.6, 0, 3.4, 0, 0.5, 'ladrillo', ladr);
  caja(7.65, W, 0, 3.4, 0, 0.5, 'ladrillo', ladr);

  // supermarket entrance, recessed and dark
  pano('frente', 0.35, 3.85, 0, 3.4, 0.49, 'liso', oscuro);
  caja(0.35, 3.85, 2.95, 3.4, 0.05, 0.5, 'metal', 0x9a9c98); // rolled shutter box
  ventana('frente', 0.4, 1.5, 0.1, 2.9, 0.47, { vidrio: 0x2b3336, marco: 0x8c8f8d, nx: 1, ny: 2 });
  ventana('frente', 1.5, 2.65, 0.1, 2.9, 0.47, { vidrio: 0x232a2d, marco: 0x8c8f8d, nx: 2 });
  ventana('frente', 2.65, 3.8, 0.1, 2.9, 0.47, { vidrio: 0x2b3336, marco: 0x8c8f8d, nx: 1, ny: 2 });
  // pink price poster
  caja(2.6, 3.85, 1.5, 2.65, 0.1, 0.5, 'liso', 0xc9566a);
  aviso('frente', 2.65, 3.8, 1.55, 2.6, 0.08, 'OFERTAS', { fondo: 0xd9607a, tinta: 0xf0c548 });

  // large window with white security grille
  caja(4.05, 5.55, 0, 0.55, 0.05, 0.5, 'liso', crema);
  caja(4.05, 5.55, 3.1, 3.4, 0.05, 0.5, 'liso', crema);
  ventana('frente', 4.05, 5.55, 0.55, 3.1, 0.3, { vidrio: 0x59625f, marco: blanco, nx: 2, ny: 2 });
  caja(4.05, 5.55, 0.55, 3.1, 0.32, 0.5, 'liso', oscuro);
  for (let i = 0; i <= 10; i++) {
    const x = 4.07 + i * 0.143;
    caja(x, x + 0.03, 0.55, 3.1, 0.1, 0.13, 'metal', blanco);
  }
  for (let j = 0; j < 5; j++) {
    const y = 0.6 + j * 0.6;
    caja(4.05, 5.55, y, y + 0.04, 0.09, 0.14, 'metal', blanco);
  }

  // small notice on the brick wall
  caja(5.85, 6.25, 1.7, 2.2, -0.03, 0, 'liso', 0xd8d5c8);

  // white metal door with transom
  caja(6.6, 7.65, 0, 2.5, 0.2, 0.5, 'metal', 0xc9ccc6);
  pano('frente', 6.7, 7.1, 0.15, 2.35, 0.19, 'metal', 0xb4b8b3);
  pano('frente', 7.15, 7.55, 0.15, 2.35, 0.19, 'metal', 0xb4b8b3);
  caja(7.05, 7.09, 1.0, 1.25, 0.13, 0.2, 'metal', 0x44484a);
  caja(6.6, 7.65, 2.5, 3.4, 0.25, 0.5, 'liso', oscuro);
  ventana('frente', 6.6, 7.65, 2.5, 3.4, 0.24, { vidrio: 0x4a5557, marco: blanco, nx: 2 });

  // low plinth on solid walls
  caja(5.55, 6.6, 0, 0.3, -0.04, 0, 'concreto', 0x5d5751);
  caja(7.65, W, 0, 0.3, -0.04, 0, 'concreto', 0x5d5751);

  // ---- Back facade (inferred) ----
  rejilla(0.6, 7.4, 3.9, 5.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, { vidrio: 0x46525a, marco: 0xb8bab6, nx: 2, saliente: 0 });
  }, { margenX: 0.45, margenY: 0.15 });
  pano('fondo', 1.0, 2.0, 0, 2.2, D - 0.001 + 0.001, 'metal', 0x70767a);
}
