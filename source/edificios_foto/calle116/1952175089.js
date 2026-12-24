export const medidas = { ancho: 20.2, fondo: 37.6, alto: 19.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd2c8ab, CREMA2 = 0xc4b999, LADR = 0x87513f, ROJO = 0x8c4b3d;
  const MARR = 0x563a2e, MADERA = 0x74422f, CORT = 0xb4b8b3, OSC = 0x59666b, CLARO = 0xd6d6cd;
  const H = 2.88, S0 = 2.1, HV = 1.5, TECHO = 15.9;
  const sill = i => S0 + H * i;

  // ---------- main volumes ----------
  caja(0.35, 19.1, 0, 15.6, 0.6, 17, 'concreto', CREMA);
  caja(0.35, 2.9, 0, 15.6, 0, 0.6, 'concreto', CREMA);
  caja(6.3, 19.1, 0, 15.6, 0, 0.6, 'concreto', CREMA);
  // brick party walls; the right one rises above the roof
  caja(0, 0.35, 0, 15.9, -0.3, 17, 'ladrillo', LADR);
  caja(19.1, 20.2, 0, 16.4, -0.9, 17, 'ladrillo', LADR);
  caja(19.05, 20.2, 16.4, 16.48, -0.95, 17, 'concreto', 0x9a8470);
  // rear block
  caja(3.2, 17, 0, 15.6, 17, 31, 'concreto', CREMA2);
  techo(0.35, 19.1, 0.6, 17, 15.63, 'concreto', 0x8b8782);
  techo(3.2, 17, 17, 31, 15.63, 'concreto', 0x8b8782);

  // brick base of the facade
  caja(0.35, 6.3, 0, 1.5, -0.08, 0.1, 'ladrillo', LADR);
  caja(6.3, 19.1, 0, 1.5, -0.08, 0, 'ladrillo', LADR);

  // ---------- cornice and roof parapets ----------
  caja(0.35, 19.1, sill(4) + HV, TECHO, -0.5, 0.6, 'concreto', CREMA);
  caja(0.3, 19.1, TECHO, TECHO + 0.08, -0.56, 0.65, 'concreto', 0x6d5342);
  for (const x of [1.5, 4.5, 8, 11.5, 15, 18]) {
    caja(x, x + 0.12, 15.38, 15.5, -0.53, -0.5, 'liso', 0x4a4138);
  }
  caja(0.35, 3.4, 15.6, TECHO, 16.8, 17, 'concreto', CREMA2);
  caja(16.8, 19.1, 15.6, TECHO, 16.8, 17, 'concreto', CREMA2);
  caja(3.2, 3.4, 15.6, TECHO, 17, 31, 'concreto', CREMA2);
  caja(16.8, 17, 15.6, TECHO, 17, 31, 'concreto', CREMA2);
  caja(3.4, 16.8, 15.6, TECHO, 30.8, 31, 'concreto', CREMA2);

  // ---------- recessed brick strip ----------
  caja(2.9, 6.3, 0, sill(2), 0.15, 0.6, 'ladrillo', LADR);
  for (let i = 2; i < 5; i++) {
    const a = sill(i), b = a + HV;
    if (i < 4) caja(2.9, 6.3, b, sill(i + 1), 0.15, 0.6, 'ladrillo', LADR);
    // glazing behind the timber screen
    pano('frente', 2.9, 6.3, a, b, 0.58, 'ladrillo', 0x6e4234);
    ventana('frente', 3.3, 5.9, a + 0.15, b - 0.1, 0.57, {vidrio: 0x3c4548, marco: MARR, nx: 3});
    caja(2.9, 6.3, a, a + 0.08, 0.02, 0.15, 'liso', MADERA);
    caja(2.9, 6.3, b - 0.08, b, 0.02, 0.15, 'liso', MADERA);
    for (let k = 0; k < 20; k++) {
      const x = 2.97 + k * 0.17;
      caja(x, x + 0.065, a + 0.08, b - 0.08, 0.04, 0.13, 'liso', MADERA);
    }
  }
  for (let i = 0; i < 2; i++) {
    const a = sill(i);
    ventana('frente', 3.6, 4.35, a + 0.15, a + HV - 0.05, 0.15, {vidrio: OSC, marco: MARR});
    ventana('frente', 4.65, 6.05, a + 0.15, a + HV - 0.05, 0.15, {vidrio: CORT, marco: MARR, nx: 2, ny: i === 0 ? 3 : 1});
  }

  // ---------- projecting window bays ----------
  caja(6.4, 13, 1.6, sill(4) + HV, -0.5, 0, 'concreto', CREMA);
  caja(15.5, 18.2, 1.6, sill(4) + HV, -0.25, 0, 'concreto', CREMA);

  const vidBig = [[CORT, CORT], [CORT, 0xa5aaa5], [OSC, 0x465354], [0x707c7f, CORT], [CORT, CORT]];
  const vidMid = [0x8d9695, 0x7e898b, OSC, 0x8d9695, OSC];
  const vidDer = [CORT, 0x8d9695, 0xa3b0b0, CORT, 0x7a888c];
  const vidIzq = [CORT, OSC, 0x7a888c, 0xb09fa0, 0x8d9ca2];

  for (let i = 0; i < 5; i++) {
    const a = sill(i), b = a + HV;
    const p0 = i === 0 ? a - 0.5 : a - (H - HV);

    // cream parapets
    caja(0.75, 3.5, p0, a, -0.4, 0.15, 'concreto', CREMA);
    const fin = i === 1 ? 15.4 : (i === 0 ? 14.6 : 14.0);
    caja(6.1, fin, p0, a, -0.95, 0.15, 'concreto', CREMA);
    caja(15.4, 18.95, p0, a, -0.55, 0, 'concreto', CREMA);
    // brown copings
    caja(0.72, 3.53, a, a + 0.05, -0.43, 0.15, 'liso', MARR);
    caja(6.07, fin + 0.03, a, a + 0.05, -0.98, 0.15, 'liso', MARR);
    caja(15.37, 18.98, a, a + 0.05, -0.58, 0, 'liso', MARR);

    const y0 = a + 0.06, y1 = b - 0.02;
    // left window
    ventana('frente', 0.95, 2.8, y0, y1, 0, {vidrio: vidIzq[i], marco: MARR, nx: 2});
    // main bay: two windows around a brown pier
    ventana('frente', 6.75, 9.5, y0, y1, -0.5, {vidrio: vidBig[i][0], marco: MARR, nx: 2});
    ventana('frente', 9.95, 12.95, y0, y1, -0.5, {vidrio: vidBig[i][1], marco: MARR, nx: 2});
    caja(6.4, 6.75, y0, y1, -0.53, -0.5, 'ladrillo', LADR);
    caja(9.5, 9.95, y0, y1, -0.55, -0.5, 'ladrillo', LADR);
    // glazed return of the bay
    pano('der', -0.44, -0.04, y0 + 0.05, y1 - 0.05, 13.015, 'vidrio', OSC);
    // middle window, set back
    const reja = i === 1;
    ventana('frente', 13.1, 15.05, y0, y1, 0, {vidrio: vidMid[i], marco: reja ? CLARO : MARR, nx: reja ? 7 : 2, ny: reja ? 5 : 1, grosor: reja ? 0.04 : 0.07});
    caja(15.05, 15.5, y0, y1, -0.1, 0, 'ladrillo', LADR);
    // right window
    ventana('frente', 15.6, 18.1, y0, y1, -0.25, {vidrio: vidDer[i], marco: reja ? CLARO : MARR, nx: reja ? 8 : 2, ny: reja ? 5 : (i === 3 ? 4 : 1), grosor: reja ? 0.04 : 0.07});
  }
  // small notice in the top-floor window
  pano('frente', 8.0, 8.9, 14.3, 14.85, -0.58, 'liso', 0xd8cfc8);

  // ---------- front terrace, red wall, fence and steps ----------
  caja(1.7, 19.1, 0, 0.7, -1.25, 0, 'concreto', 0x7e5548);
  caja(0, 1.7, 0, 0.7, -0.75, 0, 'concreto', ROJO);
  caja(1.7, 20.2, 0, 0.85, -1.45, -1.25, 'concreto', ROJO);
  caja(19.1, 20.2, 0, 0.85, -1.25, -0.9, 'concreto', ROJO);
  caja(0, 0.3, 0, 0.85, -1.45, -0.75, 'concreto', ROJO);
  caja(0.3, 1.7, 0, 0.23, -1.45, -0.75, 'concreto', 0x94594a);
  caja(0.3, 1.7, 0.23, 0.46, -1.1, -0.75, 'concreto', 0x94594a);
  baranda('frente', 1.7, 20.15, 0.85, -1.35, {alto: 1.15, color: 0x4a302a, cada: 0.16});
  baranda('frente', 0.3, 1.7, 0.7, -0.68, {alto: 1.6, color: 0x2b2624, cada: 0.14});
  caja(1.66, 1.76, 0.7, 2.4, -1.4, -1.3, 'metal', 0x2b2624);

  // ---------- set-back penthouse ----------
  caja(0.9, 13.8, 15.6, 18.0, 3, 12, 'concreto', CREMA2);
  inclinado(0.65, 14.05, 18.02, 2.6, 18.4, 7.5, 'metal', 0x77716a);
  inclinado(0.65, 14.05, 18.4, 7.5, 18.02, 12.3, 'metal', 0x77716a);
  caja(0.65, 14.05, 17.94, 18.04, 2.6, 3.05, 'liso', 0x4d4038);
  for (const x of [0.9, 13.8]) {
    cuad([x, 18, 3], [x, 18.36, 7.5], [x, 18, 12], [x, 18, 7.5], 'concreto', CREMA2);
  }
  rejilla(1.1, 13.6, 16.5, 17.85, 5, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 3, {vidrio: i % 2 ? OSC : 0x98a3a3, marco: MARR, nx: 3});
  }, {margenX: 0.12, margenY: 0});
  rejilla(1.5, 13.2, 16.5, 17.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 12, {vidrio: OSC, marco: MARR, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  // stepped chimney
  caja(7.7, 8.5, 15.6, 19.2, 2.3, 3.4, 'concreto', CREMA);
  caja(7.62, 8.58, 19.2, 19.3, 2.22, 3.48, 'concreto', 0x6d5342);
  caja(6.9, 7.7, 15.6, 18.45, 2.3, 3.4, 'concreto', CREMA2);
  cuad([6.9, 18.45, 2.3], [7.7, 19.0, 2.3], [7.7, 19.0, 3.4], [6.9, 18.45, 3.4], 'concreto', 0x6d5342);
  cuad([6.9, 18.45, 2.3], [7.7, 18.45, 2.3], [7.7, 19.0, 2.3], [7.7, 19.0, 2.3], 'concreto', CREMA2);
  // metal flue
  caja(1.9, 2.04, 15.6, 19.2, 1.6, 1.74, 'metal', 0x8d9da3);
  caja(1.84, 2.1, 19.2, 19.34, 1.54, 1.8, 'metal', 0x8d9da3);
  // light wire fence on the right of the roof
  baranda('frente', 14.1, 19.05, TECHO + 0.08, -0.2, {alto: 0.4, color: 0xa3a5a3, cada: 0.4});
  // stair and tank housing on the rear block
  caja(8, 12.5, 15.6, 18.1, 19, 23.5, 'concreto', CREMA2);
  caja(7.85, 12.65, 18.1, 18.22, 18.85, 23.65, 'concreto', 0x8b8782);

  // ---------- rear and rear side elevations ----------
  for (let i = 0; i < 5; i++) {
    const a = sill(i), b = a + HV;
    rejilla(3.7, 16.5, a, b, 4, 1, (a0, a1, y0, y1, k) => {
      ventana('fondo', a0, a1, y0, y1, 31, {vidrio: (i + k) % 3 ? OSC : CORT, marco: MARR, nx: 2});
    }, {margenX: 0.35, margenY: 0});
    caja(3.2, 17, a - 0.2, a - 0.08, 31, 31.08, 'concreto', LADR);
    rejilla(18.5, 30, a, b, 3, 1, (a0, a1, y0, y1, k) => {
      const v = (i + k) % 2 ? OSC : CORT;
      ventana('izq', a0, a1, y0, y1, 3.2, {vidrio: v, marco: MARR, nx: 2});
      ventana('der', a0, a1, y0, y1, 17, {vidrio: v, marco: MARR, nx: 2});
    }, {margenX: 0.8, margenY: 0});
    ventana('fondo', 1.0, 2.6, a, b, 17, {vidrio: OSC, marco: MARR, nx: 2});
    ventana('fondo', 17.4, 18.8, a, b, 17, {vidrio: OSC, marco: MARR, nx: 2});
  }
  // rear door
  caja(9.6, 10.6, 0, 1.85, 31, 31.05, 'metal', 0x4a4138);
}
