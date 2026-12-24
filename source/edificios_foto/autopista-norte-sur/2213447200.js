export const medidas = { ancho: 15.8, fondo: 9.2, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9d0bd, BLANCO = 0xe4e4e0, ZOCALO = 0x8d8780;
  const TEJA = 0xa4573f, TEJA2 = 0x84422f, MARCO = 0xf0eeea, OSCURO = 0x4a4038;
  const VID = 0x39464e, METAL = 0x6d7072;

  // ---------- Left house: two storeys, clay tile roof ----------
  caja(0.2, 7.4, 0, 4.9, 0, 5.6, 'liso', CREMA);
  caja(2.5, 7.4, 0, 4.0, 5.6, 9.05, 'liso', CREMA);

  // gable ends
  const gable = (x) => {
    cuad([x, 4.9, 0], [x, 4.9, 2.8], [x, 6.3, 2.8], [x, 4.95, 0], 'liso', CREMA);
    cuad([x, 4.9, 2.8], [x, 4.9, 5.6], [x, 4.95, 5.6], [x, 6.3, 2.8], 'liso', CREMA);
  };
  gable(0.2);
  gable(7.39);
  // front and rear slopes
  inclinado(0.05, 7.4, 4.78, -0.45, 6.35, 2.8, 'ladrillo', TEJA);
  inclinado(0.05, 7.4, 6.35, 2.8, 4.95, 5.6, 'ladrillo', TEJA);
  // eave: soffit, fascia and gutter
  caja(0.05, 7.4, 4.66, 4.78, -0.45, 0.02, 'liso', 0x8a6a50);
  caja(0.05, 7.4, 4.72, 4.84, -0.53, -0.43, 'metal', METAL);
  // tile courses
  for (let i = 0; i < 24; i++) {
    const x = 0.12 + i * 0.305;
    cuad([x, 4.81, -0.45], [x + 0.1, 4.81, -0.45], [x + 0.1, 6.38, 2.8], [x, 6.38, 2.8], 'liso', TEJA2);
    cuad([x, 6.38, 2.8], [x + 0.1, 6.38, 2.8], [x + 0.1, 4.98, 5.6], [x, 4.98, 5.6], 'liso', TEJA2);
  }
  caja(0.05, 7.4, 6.28, 6.45, 2.68, 2.92, 'liso', TEJA2);

  // rear lean-to roof
  inclinado(2.5, 7.4, 4.9, 5.6, 4.02, 9.1, 'ladrillo', TEJA);
  cuad([2.5, 4.0, 5.6], [2.5, 4.0, 9.05], [2.5, 4.03, 9.05], [2.5, 4.9, 5.6], 'liso', CREMA);
  for (let i = 0; i < 16; i++) {
    const x = 2.58 + i * 0.305;
    cuad([x, 4.93, 5.6], [x + 0.1, 4.93, 5.6], [x + 0.1, 4.05, 9.1], [x, 4.05, 9.1], 'liso', TEJA2);
  }

  // left house facade
  caja(0.2, 7.4, 0, 0.45, -0.05, 0.02, 'concreto', ZOCALO);
  caja(0.2, 7.4, 2.55, 2.68, -0.07, 0.02, 'liso', BLANCO);
  const altas = [[0.8, 2.3], [3.05, 4.55], [5.3, 6.8]];
  for (const [a, b] of altas) {
    ventana('frente', a, b, 3.1, 4.35, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    caja(a - 0.1, b + 0.1, 3.0, 3.1, -0.14, 0.02, 'concreto', BLANCO);
  }
  // ground floor: window with grille, door, garage
  ventana('frente', 0.7, 2.4, 0.95, 2.2, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(0.6, 2.5, 0.85, 0.95, -0.14, 0.02, 'concreto', BLANCO);
  baranda('frente', 0.7, 2.4, 0.95, -0.1, {alto: 1.2, color: OSCURO, cada: 0.2});
  caja(2.95, 3.95, 0, 2.25, -0.07, 0.02, 'liso', MARCO);
  caja(3.03, 3.87, 0, 2.15, -0.1, 0.0, 'liso', 0x5b3d2b);
  caja(2.85, 4.05, 0, 0.12, -0.35, 0.02, 'concreto', ZOCALO);
  caja(4.45, 7.05, 0, 2.35, -0.07, 0.02, 'metal', MARCO);
  for (let i = 0; i < 8; i++) {
    caja(4.55 + i * 0.302, 4.82 + i * 0.302, 0.08, 2.25, -0.1, -0.05, 'metal', 0xb9b6ae);
  }

  // ---------- Right house: taller white volume with parapet ----------
  caja(7.4, 14.1, 0, 6.6, 0, 9.05, 'liso', BLANCO);
  techo(7.4, 14.1, 0, 9.05, 6.61, 'concreto', 0x8f8c86);
  caja(7.4, 14.1, 6.6, 6.95, 0, 0.18, 'liso', BLANCO);
  caja(7.4, 14.1, 6.6, 6.95, 8.87, 9.05, 'liso', BLANCO);
  caja(7.4, 7.58, 6.6, 6.95, 0.18, 8.87, 'liso', BLANCO);
  caja(13.92, 14.1, 6.6, 6.95, 0.18, 8.87, 'liso', BLANCO);
  // coping
  caja(7.4, 14.1, 6.95, 7.05, -0.08, 0.22, 'concreto', 0xb5b1a8);
  caja(7.4, 14.1, 6.95, 7.05, 8.83, 9.08, 'concreto', 0xb5b1a8);
  caja(7.34, 7.62, 6.95, 7.05, 0.22, 8.83, 'concreto', 0xb5b1a8);
  caja(13.88, 14.1, 6.95, 7.05, 0.22, 8.83, 'concreto', 0xb5b1a8);

  // mostly blank white front, openings concentrated at the right
  caja(7.4, 14.1, 0, 0.4, -0.05, 0.02, 'concreto', ZOCALO);
  ventana('frente', 8.2, 9.2, 3.6, 4.7, 0, {vidrio: VID, marco: OSCURO, nx: 2, ny: 1});
  ventana('frente', 11.7, 13.5, 3.4, 4.9, 0, {vidrio: VID, marco: OSCURO, nx: 3, ny: 1});
  caja(11.6, 13.6, 3.3, 3.4, -0.14, 0.02, 'concreto', 0xb5b1a8);
  // small tiled canopy over the ground-floor openings
  inclinado(10.0, 14.1, 2.6, -0.7, 3.0, 0, 'ladrillo', TEJA);
  caja(10.0, 14.1, 2.5, 2.6, -0.7, 0.02, 'liso', 0x8a6a50);
  for (let i = 0; i < 13; i++) {
    const x = 10.06 + i * 0.31;
    cuad([x, 2.63, -0.7], [x + 0.1, 2.63, -0.7], [x + 0.1, 3.03, 0], [x, 3.03, 0], 'liso', TEJA2);
  }
  caja(10.3, 11.3, 0, 2.3, -0.07, 0.02, 'metal', OSCURO);
  caja(10.38, 11.22, 0.05, 2.2, -0.1, 0, 'metal', 0x6b5a4c);
  ventana('frente', 11.7, 13.7, 0.7, 2.25, 0, {vidrio: VID, marco: OSCURO, nx: 3, ny: 1});

  // ---------- Rear right wing ----------
  caja(14.1, 15.65, 0, 5.0, 5.75, 9.05, 'liso', CREMA);
  techo(14.1, 15.65, 5.75, 9.05, 5.01, 'concreto', 0x8f8c86);
  caja(14.1, 15.65, 5.0, 5.2, 5.75, 5.9, 'concreto', 0xb5b1a8);
  caja(14.1, 15.65, 5.0, 5.2, 8.9, 9.05, 'concreto', 0xb5b1a8);
  caja(15.5, 15.65, 5.0, 5.2, 5.9, 8.9, 'concreto', 0xb5b1a8);
  ventana('frente', 14.45, 15.3, 3.1, 4.2, 5.75, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(14.45, 15.3, 0, 2.15, 5.69, 5.77, 'metal', OSCURO);

  // ---------- Back facade ----------
  ventana('fondo', 3.1, 4.4, 1.0, 2.2, 9.05, {vidrio: VID, marco: MARCO, saliente: 0.04, nx: 2, ny: 1});
  ventana('fondo', 5.3, 6.6, 1.0, 2.2, 9.05, {vidrio: VID, marco: MARCO, saliente: 0.04, nx: 2, ny: 1});
  rejilla(7.8, 13.8, 0.6, 6.0, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 9.05, {vidrio: VID, marco: MARCO, saliente: 0.04, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0.7});

  // ---------- Rooftop: water tank and stair hatch, below parapet line ----------
  caja(9.0, 10.2, 6.6, 7.08, 5.8, 7.0, 'liso', 0x50565a);
  caja(11.6, 13.0, 6.6, 7.02, 5.6, 7.4, 'concreto', 0xaaa69d);
}
