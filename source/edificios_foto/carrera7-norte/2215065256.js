export const medidas = { ancho: 14.9, fondo: 5.0, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8674a, LAD2 = 0x9c5e44, CON = 0xa39a8c, CON2 = 0x8d867b;
  const MET = 0x4a4d50, VID = 0x35424b, MAR = 0x5b5854, ZINC = 0xaab0b3;
  const HA = 5.4, HB = 5.9, HC = 5.1;

  // main volumes: long left body, taller right body, set-back end
  caja(0.1, 8.0, 0, HA, 0, 5.0, 'ladrillo', LAD);
  caja(8.0, 12.0, 0, HB, 0, 5.0, 'ladrillo', LAD2);
  caja(12.0, 14.9, 0, HC, 1.3, 5.0, 'ladrillo', LAD);

  // exposed concrete frame, main facade
  caja(0.1, 12.0, 0, 0.3, -0.05, 0, 'concreto', CON2);
  caja(0.1, 12.0, 2.6, 2.86, -0.07, 0, 'concreto', CON);
  caja(0.1, 8.0, HA - 0.22, HA, -0.07, 0, 'concreto', CON);
  caja(8.0, 12.0, HB - 0.22, HB, -0.07, 0, 'concreto', CON);
  for (const x of [0.1, 3.95, 7.85, 11.75]) {
    const h = x > 7 ? HB : HA;
    caja(x, x + 0.25, 0.3, 2.6, -0.05, 0, 'concreto', CON);
    caja(x, x + 0.25, 2.86, h - 0.22, -0.05, 0, 'concreto', CON);
  }
  // set-back end
  caja(12.0, 14.9, 2.6, 2.86, 1.24, 1.3, 'concreto', CON);
  caja(12.0, 14.9, HC - 0.2, HC, 1.24, 1.3, 'concreto', CON);
  caja(14.65, 14.9, 0, 2.6, 1.25, 1.3, 'concreto', CON);
  caja(14.65, 14.9, 2.86, HC - 0.2, 1.25, 1.3, 'concreto', CON);

  const vent = (cara, a0, a1, y0, y1, p, nx) => {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1});
    if (cara === 'frente') {
      caja(a0 - 0.1, a1 + 0.1, y0 - 0.1, y0, p - 0.1, p, 'concreto', CON);
      caja(a0 - 0.1, a1 + 0.1, y1, y1 + 0.13, p - 0.04, p, 'concreto', CON2);
    }
  };

  // upper storey windows
  vent('frente', 0.95, 2.25, 3.7, 4.8, 0, 2);
  vent('frente', 2.75, 3.55, 3.7, 4.8, 0, 1);
  vent('frente', 4.8, 6.1, 3.7, 4.8, 0, 2);
  vent('frente', 6.6, 7.4, 3.7, 4.8, 0, 1);
  vent('frente', 8.55, 9.65, 3.75, 4.95, 0, 2);
  vent('frente', 10.25, 11.35, 3.75, 4.95, 0, 2);
  vent('frente', 12.7, 13.9, 3.65, 4.6, 1.3, 2);

  // ground storey windows
  vent('frente', 2.3, 3.5, 1.1, 2.2, 0, 2);
  vent('frente', 8.6, 9.8, 1.1, 2.2, 0, 2);
  vent('frente', 12.7, 13.7, 1.15, 2.15, 1.3, 2);

  // metal doors
  const puerta = (a0, a1, h) => {
    caja(a0, a1, 0, h, -0.08, 0, 'metal', MET);
    caja(a0 - 0.08, a1 + 0.08, h, h + 0.12, -0.1, 0, 'concreto', CON2);
    pano('frente', a0 + 0.12, a1 - 0.12, h - 0.4, h - 0.1, -0.09, 'vidrio', VID);
  };
  puerta(0.9, 1.8, 2.15);
  puerta(10.4, 11.3, 2.15);
  // garage door with ribs
  caja(4.7, 7.3, 0, 2.3, -0.06, 0, 'metal', 0x6b6f70);
  for (let i = 0; i < 9; i++) {
    const x = 4.75 + i * 0.31;
    caja(x, x + 0.05, 0.05, 2.25, -0.1, -0.06, 'metal', MET);
  }
  caja(4.6, 7.4, 2.3, 2.44, -0.09, 0, 'concreto', CON2);

  // right side
  caja(14.86, 14.9, 2.6, 2.86, 1.3, 5.0, 'concreto', CON);
  pano('der', 1.3, 5.0, 2.6, 2.86, 14.9, 'concreto', CON);
  pano('der', 0, 1.3, 2.6, 2.86, 12.01, 'concreto', CON);

  // left party wall: slab line and columns flush with the brick
  pano('izq', 0, 5.0, 2.6, 2.86, 0.08, 'concreto', CON);
  pano('izq', 0, 0.25, 0, HA, 0.07, 'concreto', CON);
  pano('izq', 4.75, 5.0, 0, HA, 0.07, 'concreto', CON);

  // back: flush concrete frame and small windows
  pano('fondo', 0.1, 14.9, 2.6, 2.86, 4.995, 'concreto', CON);
  for (const a of [1.6, 5.4, 9.4, 12.9]) {
    caja(a - 0.08, a + 1.08, 3.62, 4.68, 4.9, 4.998, 'concreto', CON);
    pano('fondo', a, a + 1.0, 3.7, 4.6, 5.0, 'vidrio', VID);
  }

  // left roof: low parapet with corrugated sheets behind it
  caja(0.1, 8.0, HA, HA + 0.3, 0, 0.14, 'ladrillo', LAD);
  caja(0.1, 0.24, HA, HA + 0.3, 0.14, 5.0, 'ladrillo', LAD);
  techo(0.24, 8.0, 0.14, 5.0, HA + 0.01, 'concreto', CON2);
  inclinado(0.24, 5.2, HA + 0.28, 0.14, HA + 0.03, 4.95, 'metal', ZINC);
  for (let i = 0; i < 12; i++) {
    const x = 0.4 + i * 0.41;
    cuad([x, HA + 0.3, 0.14], [x + 0.07, HA + 0.3, 0.14],
         [x + 0.07, HA + 0.05, 4.95], [x, HA + 0.05, 4.95], 'metal', 0x8d9496);
  }

  // blue water tank on a small plinth
  caja(6.2, 7.5, HA, HA + 0.35, 2.6, 3.9, 'ladrillo', LAD2);
  caja(6.35, 7.35, HA + 0.35, HA + 1.3, 2.75, 3.75, 'liso', 0x2f5f9e);
  caja(6.5, 7.2, HA + 1.3, HA + 1.42, 2.9, 3.6, 'liso', 0x284f86);

  // right roof: parapet and unfinished column stubs
  caja(8.0, 12.0, HB, HB + 0.35, 0, 0.14, 'ladrillo', LAD2);
  caja(8.0, 12.0, HB, HB + 0.35, 4.86, 5.0, 'ladrillo', LAD2);
  caja(8.0, 8.14, HB, HB + 0.35, 0.14, 4.86, 'ladrillo', LAD2);
  caja(11.86, 12.0, HB, HB + 0.35, 0.14, 4.86, 'ladrillo', LAD2);
  techo(8.14, 11.86, 0.14, 4.86, HB + 0.01, 'concreto', CON2);
  for (const x of [8.0, 11.75]) for (const z of [0.0, 4.75])
    caja(x, x + 0.25, HB + 0.35, HB + 0.7, z, z + 0.25, 'concreto', CON);

  // set-back end: sheet roof
  inclinado(12.0, 14.9, HC + 0.22, 1.3, HC + 0.02, 5.0, 'metal', ZINC);
  caja(12.0, 14.9, HC, HC + 0.22, 1.3, 1.42, 'ladrillo', LAD);
}
