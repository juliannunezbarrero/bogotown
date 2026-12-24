export const medidas = { ancho: 10, fondo: 15.3, alto: 13.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const blanco = 0xdcdcd8, gris = 0x8b8e90, oscuro = 0x25292c, negro = 0x1b1d1f;
  const piedra = 0xb5a78e, muro = 0x8f8b80, rojo = 0xb3261e, acero = 0x74797c;
  const vid = 0x3a474c, vidOsc = 0x20282d, malla = 0x8a9496;
  const L = 0.12, R = 9.88, B = 15.15;

  // Raised terrace and its retaining wall
  caja(L, R, 0, 0.75, 0.1, 2.2, 'concreto', muro);
  caja(L, R, 0.75, 0.85, 0.1, 0.35, 'concreto', 0xa19d91);
  for (let i = 0; i < 3; i++) caja(8.5, 9.7, 0, 0.25 * (i + 1), -0.8 + i * 0.3, 0.12, 'concreto', 0x9b978c);
  baranda('frente', 0.3, 8.3, 0.85, 0.22, {alto: 0.85, color: negro, cada: 0.25});

  // Main volumes
  caja(L, R, 0, 4.1, 2.2, B, 'liso', 0x55534e);
  caja(L, R, 4.1, 7.1, 3.8, B, 'liso', 0xc9c7c0);
  caja(L, R, 7.1, 10.1, 3.8, B, 'liso', blanco);
  caja(L, R, 10.1, 13.1, 3.4, B, 'metal', oscuro);

  // Ground floor: dark glazed restaurant front and entrance
  rejilla(1.3, 7.9, 0.85, 3.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.2, {vidrio: vidOsc, marco: negro, nx: 2, ny: 2});
  }, {margenX: 0.08, margenY: 0.04});
  ventana('frente', 8.2, 9.6, 0.77, 3.2, 2.2, {vidrio: vid, marco: negro, grosor: 0.1, nx: 2});

  // Sloping dark canopy over the terrace
  cuad([1.2, 3.3, 0.4], [R, 3.3, 0.4], [R, 4.05, 2.2], [1.2, 4.05, 2.2], 'metal', 0x34383c);
  caja(1.2, R, 3.18, 3.32, 0.35, 0.47, 'metal', negro);
  for (const x of [1.25, 4.1, 6.95, 9.75]) {
    caja(x, x + 0.1, 0.75, 3.2, 0.36, 0.46, 'metal', negro);
  }

  // Beige stone pier at the left end
  caja(L, 1.1, 0.75, 7.0, 1.7, 3.9, 'concreto', piedra);
  for (let y = 1.4; y < 6.9; y += 0.6) {
    pano('frente', L, 1.1, y, y + 0.035, 1.685, 'liso', 0x91856f);
  }
  caja(L, 1.18, 7.0, 7.14, 1.62, 3.9, 'concreto', 0xc8bda8);

  // Second-floor balcony
  caja(1.1, R, 4.0, 4.25, 1.75, 3.9, 'concreto', 0x676862);
  baranda('frente', 1.15, 9.8, 4.25, 1.85, {alto: 1.0, color: acero, vidrio: 0x5d6b6c});
  baranda('der', 1.85, 3.8, 4.25, 9.8, {alto: 1.0, color: acero, vidrio: 0x5d6b6c});
  for (let i = 0; i < 6; i++) {
    const x = 1.5 + i * 0.62;
    caja(x, x + 0.48, 4.25, 5.12, 2.1, 2.5, 'liso', rojo);
  }
  rejilla(1.3, 9.7, 4.35, 6.55, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.8, {vidrio: vid, marco: 0x35393a, nx: 2, ny: 2});
  }, {margenX: 0.07, margenY: 0.04});

  // Slim steel roof over the balcony, with the red sign
  caja(1.1, R, 6.75, 6.95, 2.1, 3.9, 'metal', 0x4a4e50);
  for (const x of [4.2, 7.0, 9.7]) caja(x, x + 0.1, 4.25, 6.8, 2.15, 2.25, 'metal', acero);
  caja(1.3, 3.7, 6.35, 7.15, 2.0, 2.15, 'metal', negro);
  aviso('frente', 1.35, 3.65, 6.4, 7.1, 1.98, 'CH', {fondo: 0x2a2523, tinta: 0xd8372a});

  // Third floor: blank white wall at left, ribbon window at right
  rejilla(3.2, 9.6, 8.1, 9.7, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.8, {vidrio: 0x66757a, marco: 0xb5b9b9, nx: 2});
  }, {margenX: 0.03, margenY: 0});
  caja(3.0, 9.75, 7.93, 8.06, 3.66, 3.85, 'liso', 0xc4c5c1);
  pano('frente', 0.3, 9.7, 7.35, 7.4, 3.785, 'liso', 0xb8b8b3);
  // Oblique white fin at the left edge
  cuad([L, 7.1, 2.5], [L, 7.1, 3.8], [L, 10.1, 3.8], [L, 10.1, 3.4], 'liso', 0xcfcfca);

  // Top floor: dark glazing below, pale mesh screen above
  caja(L, R, 10.02, 10.2, 3.25, 3.5, 'metal', 0xb9bdbd);
  rejilla(0.2, 9.8, 10.25, 11.85, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.4, {vidrio: vidOsc, marco: 0x4b5153, nx: 3, ny: 2});
  }, {margenX: 0.02, margenY: 0});
  rejilla(0.2, 9.8, 11.92, 13.05, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.4, {vidrio: malla, marco: 0xa9afb0, nx: 2});
  }, {margenX: 0.02, margenY: 0});

  // Both sides: glazed top wraps around the corners
  for (const [cara, p] of [['izq', L], ['der', R]]) {
    rejilla(3.5, 15.0, 10.25, 11.85, 6, 1, (a0, a1, y0, y1) => {
      ventana(cara, a0, a1, y0, y1, p, {vidrio: vidOsc, marco: 0x4b5153, nx: 2, ny: 2});
    }, {margenX: 0.02, margenY: 0});
    rejilla(3.5, 15.0, 11.92, 13.05, 4, 1, (a0, a1, y0, y1) => {
      ventana(cara, a0, a1, y0, y1, p, {vidrio: malla, marco: 0xa9afb0, nx: 2});
    }, {margenX: 0.02, margenY: 0});
  }
  // Right side: white wall with openings near the front
  rejilla(4.1, 9.5, 8.1, 9.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, R, {vidrio: 0x5b696e, marco: 0xb5b9b9, nx: 2});
  }, {margenX: 0.05, margenY: 0});
  rejilla(4.1, 9.5, 4.8, 6.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, R, {vidrio: vid, marco: 0x4a4e50, nx: 2});
  }, {margenX: 0.15, margenY: 0});

  // Back
  for (let f = 0; f < 3; f++) {
    const y = [4.9, 7.9, 10.8][f];
    rejilla(0.8, 9.2, y, y + 1.4, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, B, {vidrio: vid, marco: 0x6a6f71, nx: 2});
    }, {margenX: 0.25, margenY: 0});
  }
  pano('fondo', 4.2, 5.8, 0, 2.4, B + 0.02, 'metal', 0x4a4e50);

  // Roof: parapet, deck and equipment
  techo(L, R, 3.4, B, 13.11, 'concreto', 0x77787a);
  caja(L, R, 13.05, 13.3, 3.32, 3.5, 'metal', gris);
  caja(L, R, 13.05, 13.3, B - 0.18, B, 'metal', gris);
  caja(L, L + 0.18, 13.05, 13.3, 3.5, B - 0.18, 'metal', gris);
  caja(R - 0.18, R, 13.05, 13.3, 3.5, B - 0.18, 'metal', gris);
  caja(2.0, 4.0, 13.05, 13.4, 9.5, 11.3, 'metal', 0x9da1a2);
  caja(6.2, 7.4, 13.05, 13.4, 10.0, 11.2, 'metal', 0x8d9192);
}
