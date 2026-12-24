export const medidas = { ancho: 16, fondo: 4, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8664c, LAD2 = 0x965a44, BLANCO = 0xe4e5e4, CONC = 0xb3b0a8;
  const COLUMNA = 0xc2bfb7, ROJO = 0xa3202b, VID = 0x2f3a40, MARCO = 0x4a4c4e, GRIS = 0x85858a;

  // ---------- Low white pavilion (left) ----------
  caja(0, 5.5, 0, 3.95, 0.15, 2.7, 'liso', BLANCO);
  caja(0, 5.5, 3.95, 4.1, 0.08, 2.7, 'liso', 0xf0f0ee);
  techo(0.15, 5.35, 0.25, 2.65, 4.115, 'concreto', 0xa9a9a5);
  caja(0, 5.5, 0, 0.22, 0.1, 0.15, 'concreto', 0x9a9a96);
  aviso('frente', 0.35, 3.5, 3.1, 3.8, 0.12, 'Autos Market', {fondo: 0xe4e5e4, tinta: 0x24557f});

  // Brick strip rising behind the pavilion
  caja(0, 5.5, 0, 4.8, 2.7, 4, 'ladrillo', LAD);
  caja(0, 5.5, 4.8, 4.92, 2.66, 4, 'concreto', CONC);

  // ---------- Intermediate brick body with the red poster ----------
  caja(5.5, 6.2, 0, 6.05, 0.1, 4, 'ladrillo', LAD);
  caja(6.2, 8.3, 2.5, 6.05, 0.2, 4, 'ladrillo', LAD);
  caja(6.2, 8.3, 0, 2.5, 1.1, 4, 'ladrillo', LAD2);
  caja(5.5, 8.3, 6.05, 6.17, 0.05, 4, 'concreto', CONC);
  cuad([6.2, 2.5, 0.2], [8.3, 2.5, 0.2], [8.3, 2.5, 1.1], [6.2, 2.5, 1.1], 'liso', 0x77756f);

  // Poster: red header, blue picture, red footer
  caja(6.24, 8.24, 2.55, 6.0, 0.1, 0.2, 'liso', ROJO);
  aviso('frente', 6.6, 7.9, 5.5, 5.88, 0.08, 'EVENTOS', {fondo: ROJO, tinta: 0xffffff});
  pano('frente', 6.32, 8.16, 3.0, 5.4, 0.08, 'liso', 0x26364f);
  pano('frente', 6.32, 8.16, 3.0, 3.45, 0.07, 'liso', 0x1b2230);
  aviso('frente', 6.42, 8.06, 3.75, 4.85, 0.06, 'GOA', {fondo: 0x3f6fa8, tinta: 0xe6eef5});
  rejilla(6.42, 8.06, 3.08, 3.38, 5, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.06, 'liso', 0x9fb2c4);
  }, {margenX: 0.06, margenY: 0.04});

  // Entrance under the poster
  ventana('frente', 6.25, 8.25, 0.08, 2.42, 1.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(7.2, 7.24, 0.95, 1.3, 1.0, 1.1, 'metal', 0xc4c6c8);

  // ---------- Main brick hall ----------
  caja(8.3, 16, 2.65, 6.98, 0.2, 4, 'ladrillo', LAD);
  caja(8.3, 16, 0, 2.65, 1.3, 4, 'ladrillo', LAD2);
  caja(8.3, 16, 6.98, 7.1, 0.12, 4, 'concreto', 0xc9c4ba);
  techo(8.5, 15.8, 0.4, 3.85, 7.1, 'concreto', 0x8f8e8a);
  cuad([8.3, 2.65, 0.2], [16, 2.65, 0.2], [16, 2.65, 1.3], [8.3, 2.65, 1.3], 'liso', 0x77756f);

  // Continuous concrete beam above the ground floor
  caja(8.55, 16, 2.65, 3.5, 0, 0.2, 'concreto', CONC);
  caja(8.55, 16, 3.5, 3.57, -0.06, 0.2, 'concreto', 0xcac7bf);

  // Concrete columns
  caja(8.3, 8.55, 0, 6.98, 0, 0.3, 'concreto', COLUMNA);
  caja(13.95, 14.25, 0, 6.3, -0.1, 0.3, 'concreto', COLUMNA);
  caja(8.3, 8.55, 0, 2.65, 0.3, 1.3, 'ladrillo', LAD2);
  caja(13.95, 14.25, 0, 2.65, 0.3, 1.3, 'concreto', COLUMNA);

  // Large white banner with its abstract ribbon artwork
  caja(9.1, 13.5, 3.68, 6.78, 0.1, 0.2, 'liso', 0xd6d1d0);
  const zb = 0.08;
  const cinta = (x0, y0, x1, y1, g, c) =>
    cuad([x0, y0, zb], [x1, y1, zb], [x1, y1 + g, zb], [x0, y0 + g, zb], 'liso', c);
  cinta(9.5, 6.0, 10.3, 5.25, 0.3, 0xa58e7c);
  cinta(10.3, 5.25, 11.1, 5.45, 0.3, 0x927b6b);
  cinta(11.1, 5.45, 11.8, 6.15, 0.3, 0xb7a393);
  cinta(11.8, 6.15, 12.4, 5.6, 0.28, 0x8b7568);
  cinta(12.4, 5.6, 13.15, 5.9, 0.28, 0xa58e7c);
  aviso('frente', 10.2, 12.4, 4.05, 4.5, zb, 'EXPOSICION', {fondo: 0xd6d1d0, tinta: 0x7b6d68});

  // Ground floor: brick bay followed by recessed glazing
  caja(8.55, 10.0, 0, 2.65, 0.5, 1.3, 'ladrillo', LAD);
  ventana('frente', 10.08, 11.95, 0.1, 2.55, 1.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  ventana('frente', 12.03, 13.87, 0.1, 2.55, 1.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  ventana('frente', 14.33, 15.62, 0.1, 2.55, 1.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  caja(15.7, 16, 0, 2.65, 0.2, 1.3, 'ladrillo', LAD);

  // ---------- Right side: inferred brick wall ----------
  caja(15.96, 16, 2.65, 3.5, 0.2, 4, 'concreto', CONC);

  // ---------- Back: inferred service facade ----------
  rejilla(8.6, 15.7, 4.4, 5.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 3.94, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2});
  }, {margenX: 0.25, margenY: 0.05});
  pano('fondo', 6.3, 7.5, 0, 2.3, 4, 'metal', GRIS);
  pano('fondo', 10.2, 13.0, 0, 2.6, 4, 'metal', GRIS);

  // ---------- Rooftop equipment ----------
  caja(10.2, 11.3, 7.0, 7.1, 2.4, 3.3, 'metal', 0x9b9d9e);
  caja(6.6, 7.4, 6.17, 6.6, 2.5, 3.3, 'metal', 0x9b9d9e);
}
