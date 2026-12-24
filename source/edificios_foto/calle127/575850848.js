export const medidas = { ancho: 18.0, fondo: 8.3, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9694f, LAD2 = 0x9c5f48, CLARO = 0xd8d2c4, BLANCO = 0xe9e8e2;
  const TEJA = 0xa79a89, CONC = 0xb3aa9c, VID = 0x5d6b74, OSC = 0x4a3a30;
  const F = 0.3;            // front plane of the pitched-roof wing
  const E = 5.4, C = 6.8;   // eave and ridge heights

  // ---- Main volumes ----
  caja(0, 12, 0, E, F, 3.6, 'ladrillo', LAD);
  caja(1.5, 12, 0, E, 3.6, 6.95, 'ladrillo', LAD);
  caja(12, 18, 0, 6.9, 0, 3.6, 'ladrillo', LAD2);
  caja(12, 15.6, 0, 6.9, 3.6, 7.5, 'ladrillo', LAD2);
  // low service volume at the back
  caja(9, 12, 0, 2.6, 6.95, 7.85, 'ladrillo', LAD);
  caja(9, 12, 2.6, 2.72, 6.95, 7.9, 'concreto', CONC);

  // ---- Pitched roof, left wing ----
  inclinado(0, 12, 5.5, -0.1, C, 3.6, 'liso', TEJA);
  inclinado(1.5, 12, C, 3.6, 5.5, 7.1, 'liso', TEJA);
  caja(0, 12, 5.34, 5.49, -0.1, F + 0.05, 'liso', CLARO);
  caja(1.5, 12, 5.34, 5.49, 6.9, 7.1, 'liso', CLARO);
  caja(0, 12, C - 0.06, C + 0.08, 3.5, 3.7, 'liso', 0x8f8171);
  // gable walls
  cuad([0, E, F], [0, E, 3.6], [0, C, 3.6], [0, 5.64, F], 'ladrillo', LAD);
  cuad([1.5, E, 3.6], [1.5, E, 6.95], [1.5, 5.55, 6.95], [1.5, C, 3.6], 'ladrillo', LAD);
  pano('fondo', 0, 1.5, E, C, 3.6, 'ladrillo', LAD);
  // roofing sheet ribs
  for (let i = 0; i <= 12; i++) {
    const x = Math.min(i, 11.94);
    cuad([x, 5.53, -0.1], [x + 0.06, 5.53, -0.1], [x + 0.06, C + 0.03, 3.6], [x, C + 0.03, 3.6], 'liso', 0x8f8171);
  }

  // ---- Flat roof and parapet, right wing ----
  techo(12.15, 17.85, 0.15, 3.45, 6.93, 'concreto', 0x8d8880);
  techo(12.15, 15.45, 3.45, 7.35, 6.93, 'concreto', 0x8d8880);
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, 6.9, 7.2, z0, z1, 'ladrillo', LAD2);
    caja(x0, x1, 7.2, 7.28, z0, z1, 'concreto', CONC);
  };
  par(12, 18, 0, 0.15);
  par(17.85, 18, 0.15, 3.45);
  par(15.45, 18, 3.45, 3.6);
  par(15.45, 15.6, 3.6, 7.35);
  par(12, 15.6, 7.35, 7.5);
  par(12, 12.15, 0.15, 7.35);

  // ---- Plinth and slab bands ----
  caja(0, 12, 0, 0.35, F - 0.05, F, 'concreto', CONC);
  caja(12, 18, 0, 0.35, -0.05, 0, 'concreto', CONC);
  caja(0, 12, 2.68, 2.88, F - 0.06, F, 'concreto', CLARO);
  caja(12, 18, 2.68, 2.88, -0.06, 0, 'concreto', CLARO);

  // ---- Windows ----
  const vent = (cara, a0, a1, y0, y1, p, nx) =>
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: BLANCO, nx: nx, ny: 1});

  // left wing front: four bays, two storeys
  for (let i = 0; i < 4; i++) {
    const a = 0.75 + i * 3;
    vent('frente', a, a + 1.5, 3.5, 4.95, F, 2);
    caja(a - 0.1, a + 1.6, 3.38, 3.48, F - 0.12, F, 'concreto', CLARO);
    caja(a - 0.1, a + 1.6, 5.02, 5.14, F - 0.06, F, 'concreto', CLARO);
    if (i !== 2) {
      vent('frente', a, a + 1.5, 0.95, 2.35, F, 2);
      caja(a - 0.1, a + 1.6, 0.83, 0.93, F - 0.12, F, 'concreto', CLARO);
    }
  }
  // entrance in the third bay
  caja(6.75, 7.75, 0, 2.2, F - 0.08, F, 'liso', OSC);
  caja(7.55, 7.62, 0.95, 1.15, F - 0.12, F - 0.08, 'metal', 0xc0c0c0);
  vent('frente', 7.85, 8.3, 0.5, 2.2, F, 1);
  caja(6.5, 8.5, 2.38, 2.5, -0.5, F, 'concreto', CLARO);
  caja(6.5, 8.5, 0, 0.12, -0.3, F, 'concreto', CONC);

  // right wing front
  for (let i = 0; i < 2; i++) {
    const a = 12.7 + i * 2.8;
    vent('frente', a, a + 1.8, 3.6, 5.2, 0, 3);
    caja(a - 0.1, a + 1.9, 3.48, 3.58, -0.12, 0, 'concreto', CLARO);
    caja(a - 0.1, a + 1.9, 5.27, 5.39, -0.06, 0, 'concreto', CLARO);
    vent('frente', a, a + 1.8, 0.95, 2.35, 0, 3);
    caja(a - 0.1, a + 1.9, 0.83, 0.93, -0.12, 0, 'concreto', CLARO);
  }

  // sides
  vent('izq', 1.3, 2.5, 3.5, 4.8, 0, 2);
  vent('izq', 4.7, 5.9, 3.5, 4.8, 1.5, 2);
  vent('der', 1.2, 2.4, 3.6, 5.0, 18, 2);
  vent('der', 5.0, 6.2, 3.6, 5.0, 15.6, 2);

  // back
  for (let i = 0; i < 3; i++) {
    const a = 2.3 + i * 3.2;
    vent('fondo', a, a + 1.3, 3.5, 4.8, 6.95, 2);
    if (i < 2) vent('fondo', a, a + 1.3, 1.0, 2.3, 6.95, 2);
  }
  caja(10, 10.9, 0, 2.1, 7.85, 7.9, 'liso', OSC);
  vent('fondo', 13.0, 14.5, 3.6, 5.0, 7.5, 2);
  vent('fondo', 13.0, 14.5, 1.0, 2.3, 7.5, 2);

  // ---- Rooftop: chimney and antenna ----
  caja(3.6, 4.2, 5.8, 7.4, 4.0, 4.6, 'ladrillo', LAD2);
  caja(3.52, 4.28, 7.4, 7.5, 3.92, 4.68, 'concreto', CONC);
  caja(14.97, 15.03, 6.9, 9.2, 2.97, 3.03, 'metal', 0x8a8d90);
  caja(14.5, 15.5, 8.8, 8.84, 2.98, 3.02, 'metal', 0x8a8d90);
  caja(14.65, 15.35, 8.45, 8.49, 2.98, 3.02, 'metal', 0x8a8d90);
}
