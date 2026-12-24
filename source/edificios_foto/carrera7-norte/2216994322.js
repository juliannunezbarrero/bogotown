export const medidas = { ancho: 5.6, fondo: 11.5, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 5.6, D = 11.5;
  const CREMA = 0xb5aa94, PILAR = 0xa89e8a, PUERTA = 0xa39a82, PUERTA2 = 0x8b836e;
  const CORTINA = 0x9a917d, CORTINA2 = 0x857d6b, LAD = 0xa9674a, LAD2 = 0x965a42;
  const MOHO = 0x5f5650, PANEL = 0xb9ad98, GRIS = 0x8d8b86, OSC = 0x4a4643;
  const VID = 0x5f7388, MARCO = 0xd9d9d4;

  // ---------- Street-level garage volume ----------
  caja(0, W, 0, 3.95, 0.15, 2.6, 'liso', CREMA);
  caja(0, W, 2.78, 3.95, 0, 0.15, 'liso', CREMA);
  caja(0, 0.5, 0, 2.78, 0, 0.15, 'concreto', PILAR);
  caja(2.15, 2.62, 0, 2.78, 0, 0.15, 'concreto', PILAR);
  caja(5.08, W, 0, 2.78, 0, 0.15, 'concreto', PILAR);
  // Slightly projecting outer pilasters
  caja(0, 0.45, 0, 3.95, -0.06, 0, 'concreto', PILAR);
  caja(5.15, W, 0, 3.95, -0.06, 0, 'concreto', PILAR);
  // Small dark vent on the upper wall
  caja(2.12, 2.27, 3.3, 3.43, -0.02, 0, 'metal', 0x4b3d35);

  // Metal door: frame, leaves, vertical ribs
  caja(0.5, 2.15, 0.06, 2.78, 0.1, 0.15, 'metal', PUERTA);
  caja(0.5, 0.57, 0, 2.78, 0.04, 0.1, 'metal', PUERTA2);
  caja(2.08, 2.15, 0, 2.78, 0.04, 0.1, 'metal', PUERTA2);
  caja(0.57, 2.08, 2.7, 2.78, 0.04, 0.1, 'metal', PUERTA2);
  caja(0.57, 2.08, 2.5, 2.55, 0.06, 0.1, 'metal', PUERTA2);
  for (let i = 0; i < 6; i++) {
    const x = 0.76 + i * 0.22;
    caja(x, x + 0.03, 0.15, 2.45, 0.075, 0.1, 'metal', PUERTA2);
  }
  for (let i = 0; i < 7; i++) {
    const x = 0.66 + i * 0.2;
    caja(x, x + 0.12, 2.58, 2.67, 0.08, 0.1, 'metal', PUERTA2);
  }
  caja(1.55, 1.59, 0.1, 2.5, 0.06, 0.1, 'metal', 0x716a5a);
  caja(1.36, 1.54, 1.3, 1.37, 0.03, 0.1, 'metal', 0x5c564b);
  caja(1.44, 1.53, 1.0, 1.2, 0.05, 0.1, 'metal', 0x5c564b);

  // Roller shutter with ventilation grille above
  caja(2.62, 5.08, 0, 2.38, 0.11, 0.15, 'metal', CORTINA2);
  for (let i = 0; i < 24; i++) {
    const y = 0.04 + i * 0.097;
    caja(2.68, 5.02, y, y + 0.065, 0.08, 0.11, 'metal', CORTINA);
  }
  caja(2.62, 2.68, 0, 2.38, 0.04, 0.11, 'metal', PUERTA2);
  caja(5.02, 5.08, 0, 2.38, 0.04, 0.11, 'metal', PUERTA2);
  caja(3.8, 4.1, 0.12, 0.3, 0.06, 0.08, 'metal', 0xaaa28e);
  caja(2.62, 5.08, 2.38, 2.78, 0.11, 0.15, 'metal', 0x716a5a);
  caja(2.62, 5.08, 2.38, 2.44, 0.05, 0.11, 'metal', PUERTA);
  caja(2.62, 5.08, 2.72, 2.78, 0.05, 0.11, 'metal', PUERTA);
  for (let i = 0; i < 24; i++) {
    const x = 2.65 + i * 0.1;
    caja(x, x + 0.055, 2.44, 2.72, 0.07, 0.11, 'metal', PUERTA);
  }

  // Corrugated sheet roof with wavy eave
  const n = 28, paso = W / n;
  for (let i = 0; i < n; i++) {
    const a = i * paso, m = a + paso / 2, b = a + paso;
    cuad([a, 3.95, -0.25], [m, 4.03, -0.25], [m, 4.43, 2.6], [a, 4.35, 2.6], 'metal', 0xa5a19a);
    cuad([m, 4.03, -0.25], [b, 3.95, -0.25], [b, 4.35, 2.6], [m, 4.43, 2.6], 'metal', 0x87837d);
  }
  caja(0, W, 3.87, 3.95, -0.22, 0, 'liso', 0x5b5149);
  cuad([0, 3.95, 0], [0, 3.95, 2.6], [0, 4.35, 2.6], [0, 3.98, 0], 'liso', CREMA);
  cuad([W, 3.95, 0], [W, 3.95, 2.6], [W, 4.35, 2.6], [W, 3.98, 0], 'liso', CREMA);

  // ---------- Main body and set-back brick volume ----------
  caja(0, W, 0, 4.5, 2.6, D, 'concreto', GRIS);
  caja(0, W, 4.5, 7.9, 2.35, D, 'ladrillo', LAD);
  // Weathered party wall on the left
  pano('izq', 2.4, D, 4.5, 7.88, -0.0 + 0.0, 'concreto', MOHO);
  // Brick courses in relief
  caja(0, W, 4.5, 4.62, 2.31, 2.35, 'ladrillo', LAD2);
  caja(0, W, 7.76, 7.9, 2.31, 2.35, 'ladrillo', LAD2);

  // Large front window between concrete panels
  caja(1.35, 4.1, 7.02, 7.48, 2.29, 2.35, 'concreto', PANEL);
  caja(1.35, 4.1, 5.05, 5.55, 2.29, 2.35, 'concreto', PANEL);
  ventana('frente', 1.35, 4.1, 5.55, 7.02, 2.35, {vidrio: VID, marco: 0x77716b, grosor: 0.06, saliente: 0.05, nx: 1, ny: 1});

  // Roof and parapet of the front volume
  techo(0.12, W - 0.12, 2.47, 7, 7.915, 'concreto', 0x807a73);
  caja(0, W, 7.9, 8.02, 2.35, 2.5, 'concreto', OSC);
  caja(0, 0.12, 7.9, 8.02, 2.5, 7, 'concreto', OSC);
  caja(W - 0.12, W, 7.9, 8.02, 2.5, D, 'concreto', OSC);
  caja(2.8, 3.85, 7.9, 8.28, 3.0, 3.9, 'metal', 0x4d5b70);
  caja(4.0, 4.12, 7.9, 8.18, 2.7, 2.82, 'metal', OSC);
  caja(4.65, 4.95, 8.0, 8.22, 2.32, 2.55, 'metal', 0x55504b);

  // ---------- Taller rear volume ----------
  const R = 3.5;
  caja(0, R, 7.9, 9.68, 7, D, 'ladrillo', LAD);
  pano('izq', 7.02, D, 7.9, 9.66, 0, 'concreto', MOHO);
  caja(0, R, 9.68, 9.8, 7, 7.14, 'concreto', OSC);
  caja(0, R, 9.68, 9.8, D - 0.14, D, 'concreto', OSC);
  caja(0, 0.12, 9.68, 9.8, 7.14, D - 0.14, 'concreto', OSC);
  caja(R - 0.12, R, 9.68, 9.8, 7.14, D - 0.14, 'concreto', OSC);
  techo(0.12, R - 0.12, 7.14, D - 0.14, 9.695, 'concreto', 0x807a73);
  ventana('frente', 0.25, 1.05, 8.3, 9.25, 7, {vidrio: 0x7f97ad, marco: MARCO, nx: 1, ny: 1});
  ventana('frente', 1.3, 3.3, 8.3, 9.25, 7, {vidrio: 0x7f97ad, marco: MARCO, nx: 3, ny: 1});
  techo(R, W - 0.12, 7, D - 0.12, 7.915, 'concreto', 0x807a73);
  caja(R, W - 0.12, 7.9, 8.02, D - 0.12, D, 'concreto', OSC);
  ventana('der', 8.2, 9.9, 8.3, 9.25, R, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- Right side: concrete panels and windows ----------
  pano('der', 3.0, 4.8, 4.85, 7.55, W, 'concreto', PANEL);
  ventana('der', 3.5, 4.4, 6.55, 7.0, W, {vidrio: VID, marco: 0x6a625a, saliente: 0.0, nx: 1, ny: 1});
  ventana('der', 5.3, 7.0, 5.5, 6.95, W, {vidrio: VID, marco: MARCO, saliente: 0.0, nx: 3, ny: 1});
  ventana('der', 7.4, 8.4, 5.5, 6.95, W, {vidrio: VID, marco: MARCO, saliente: 0.0, nx: 2, ny: 1});
  ventana('der', 9.2, 10.7, 5.5, 6.95, W, {vidrio: VID, marco: MARCO, saliente: 0.0, nx: 2, ny: 1});

  // ---------- Back facade (inferred) ----------
  rejilla(0.5, 5.1, 5.4, 6.9, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: VID, marco: MARCO, saliente: 0.0, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.05});
  ventana('fondo', 0.8, 2.7, 8.3, 9.25, D, {vidrio: VID, marco: MARCO, saliente: 0.0, nx: 2, ny: 1});
  ventana('fondo', 3.2, 4.8, 1.2, 2.5, D, {vidrio: VID, marco: MARCO, saliente: 0.0, nx: 2, ny: 1});
  pano('fondo', 1.0, 1.95, 0, 2.2, D, 'metal', PUERTA2);
}
