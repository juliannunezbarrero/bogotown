export const medidas = { ancho: 9.1, fondo: 23.4, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xc6c3b8, LOSA = 0xd6d3c9, BORDE = 0xa9a69c, BLANCO = 0xe9e9e5;
  const VID = 0x8b9aa3, VIDOSC = 0x5c6a72, ROJO = 0xb8322c, PIEDRA = 0x55524d;
  const TECHO = 0x8d8a83, GRIS = 0x9a9890;

  // ---------- Main volumes ----------
  caja(0, 9.1, 0, 6.3, 1.0, 14.0, 'ladrillo', MURO);
  // Front layer: ground floor with a recessed entrance, full upper floor
  caja(0, 3.75, 0, 3.4, 0, 1.0, 'ladrillo', MURO);
  caja(5.5, 9.1, 0, 3.4, 0, 1.0, 'ladrillo', MURO);
  caja(0, 9.1, 3.4, 6.3, 0, 1.0, 'ladrillo', MURO);
  // Rear wing on the right side
  caja(5.1, 9.1, 0, 6.0, 14.0, 23.25, 'ladrillo', MURO);

  // ---------- Flat roof with projecting slab ----------
  caja(0, 9.1, 6.3, 6.52, -0.45, 14.0, 'concreto', LOSA);
  pano('frente', 0, 9.1, 6.3, 6.36, -0.46, 'liso', BORDE);
  techo(0.15, 8.95, 0.1, 13.85, 6.53, 'concreto', TECHO);
  caja(0, 0.15, 6.52, 6.66, 0.1, 14.0, 'concreto', LOSA);
  caja(8.95, 9.1, 6.52, 6.66, 0.1, 14.0, 'concreto', LOSA);
  caja(0.15, 8.95, 6.52, 6.66, 13.85, 14.0, 'concreto', LOSA);
  caja(5.1, 9.1, 6.0, 6.18, 14.0, 23.3, 'concreto', LOSA);
  techo(5.25, 8.95, 14.1, 23.15, 6.19, 'concreto', TECHO);
  // Skylight and access hatch, away from the street
  caja(3.4, 5.4, 6.52, 6.85, 7.0, 9.4, 'metal', 0xb9bcbc);
  techo(3.5, 5.3, 7.1, 9.3, 6.86, 'vidrio', VID);
  caja(6.6, 8.2, 6.52, 7.3, 11.4, 13.0, 'concreto', MURO);

  // ---------- Upper floor: long strip of white-framed windows ----------
  const y0 = 4.4, y1 = 5.85;
  ventana('frente', 0.65, 2.6, y0, y1, 0, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  ventana('frente', 2.75, 3.75, y0, y1, 0, {vidrio: VID, marco: BLANCO, nx: 1, ny: 1});
  ventana('frente', 3.9, 7.7, y0, y1, 0, {vidrio: VID, marco: BLANCO, nx: 5, ny: 1});
  pano('frente', 2.6, 2.75, y0, y1, -0.02, 'liso', BLANCO);
  pano('frente', 3.75, 3.9, y0, y1, -0.02, 'liso', BLANCO);
  // Pale curtains behind the lower part of the panes
  rejilla(0.72, 2.53, y0 + 0.1, y0 + 0.6, 3, 1, (a0, a1, b0, b1) => {
    pano('frente', a0 + 0.05, a1 - 0.05, b0, b1, -0.035, 'liso', 0xc9ccca);
  }, {margenX: 0, margenY: 0});
  rejilla(3.97, 7.63, y0 + 0.1, y0 + 0.6, 5, 1, (a0, a1, b0, b1) => {
    pano('frente', a0 + 0.05, a1 - 0.05, b0, b1, -0.035, 'liso', 0xc9ccca);
  }, {margenX: 0, margenY: 0});
  // Continuous sill
  caja(0.55, 7.8, y0 - 0.12, y0, -0.14, 0, 'concreto', LOSA);
  // Floor line
  caja(0, 9.1, 3.4, 3.5, -0.05, 0, 'concreto', LOSA);

  // ---------- Ground floor ----------
  // Large shop window with red and white vinyl
  ventana('frente', 0.35, 3.4, 0.75, 3.1, 0, {vidrio: VIDOSC, marco: BLANCO, nx: 4, ny: 3});
  rejilla(0.42, 3.33, 0.82, 3.03, 4, 3, (a0, a1, b0, b1, i, j) => {
    if (j === 0) {
      pano('frente', a0 + 0.06, a1 - 0.06, b0 + 0.08, b1 - 0.1, -0.035, 'liso', 0xd8d8d4);
    } else {
      pano('frente', a0 + 0.06, a1 - 0.06, b0 + 0.12, b0 + 0.24, -0.035, 'liso', ROJO);
      pano('frente', a0 + 0.06, a1 - 0.06, b0 + 0.32, b0 + 0.42, -0.035, 'liso', BLANCO);
    }
  }, {margenX: 0, margenY: 0});
  caja(0.25, 3.5, 0.65, 0.75, -0.1, 0, 'concreto', LOSA);

  // Recessed entrance
  pano('frente', 3.75, 5.5, 0, 3.4, 0.98, 'liso', GRIS);
  caja(3.75, 5.5, 0, 0.12, 0.1, 1.0, 'concreto', BORDE);
  caja(4.0, 5.0, 0.12, 2.35, 0.9, 1.0, 'metal', 0x77766f);
  ventana('frente', 4.0, 5.0, 2.42, 3.05, 0.97, {vidrio: VIDOSC, marco: BLANCO, nx: 2, ny: 1});
  caja(4.84, 4.89, 1.0, 1.35, 0.84, 0.9, 'metal', 0xd0d0cc);

  // White garage door on the right
  caja(6.1, 8.75, 0, 2.95, -0.05, 0, 'metal', BLANCO);
  for (let i = 1; i < 6; i++) {
    const x = 6.1 + i * 2.65 / 6;
    pano('frente', x - 0.015, x + 0.015, 0.08, 2.4, -0.06, 'liso', 0xb7b8b4);
  }
  ventana('frente', 6.2, 8.65, 2.42, 2.88, -0.05, {vidrio: VIDOSC, marco: BLANCO, nx: 6, ny: 1, saliente: 0.04});
  // Small yellow plate beside the garage
  pano('frente', 5.66, 5.94, 1.9, 2.25, -0.02, 'liso', 0xd9b43a);

  // Dark stone plinth
  caja(0, 3.75, 0, 0.45, -0.06, 0, 'ladrillo', PIEDRA);
  caja(5.5, 6.05, 0, 0.45, -0.06, 0, 'ladrillo', PIEDRA);

  // Slim pilaster and downpipe at the right end
  caja(8.86, 9.1, 0, 6.3, -0.18, 0, 'concreto', LOSA);
  caja(8.2, 8.28, 3.5, 6.3, -0.09, 0, 'metal', 0xb5b4ae);

  // ---------- Party walls: blank, with a floor line ----------
  pano('izq', 0, 14.0, 3.4, 3.5, -0.0, 'concreto', BORDE);
  pano('der', 0, 14.0, 3.4, 3.5, 9.1, 'concreto', BORDE);

  // ---------- Rear facades ----------
  for (const [b0, b1] of [[0.95, 2.4], [4.3, 5.6]]) {
    ventana('fondo', 0.6, 2.2, b0, b1, 14.0, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    ventana('fondo', 2.9, 4.5, b0, b1, 14.0, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    ventana('fondo', 5.8, 8.4, b0, b1, 23.25, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
    for (let k = 0; k < 3; k++) {
      const z = 15.2 + k * 2.7;
      ventana('izq', z, z + 1.6, b0, b1, 5.1, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    }
  }
}
