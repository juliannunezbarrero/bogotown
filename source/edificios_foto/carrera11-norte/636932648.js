export const medidas = { ancho: 25.8, fondo: 27.5, alto: 5.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x96503b, BR2 = 0x85432f, CREMA = 0xb9aa92, CONC = 0x99928a;
  const AZUL = 0x21427f, VID = 0x34424f, OSC = 0x33302e, TECHO = 0x85857f, ALERO = 0x5d5a55;
  const HB = 3.7, HA = 5.12;

  // ---------- lower volumes ----------
  caja(3.4, 12.15, 0, HB, 0.6, 27.1, 'ladrillo', BR);        // front block
  caja(0.15, 3.4, 0, HB, 4.0, 27.1, 'ladrillo', BR);         // recessed entrance side
  caja(12.15, 25.7, 0, HB, 5.38, 9.6, 'ladrillo', BR);       // wing with the three windows
  caja(20.55, 25.7, 0, HB, 9.6, 15.8, 'ladrillo', BR);       // rear right wing

  // ---------- clerestory storey, set back ----------
  caja(3.6, 12.0, HB, HA, 1.7, 26.9, 'ladrillo', BR2);
  caja(0.3, 3.6, HB, HA, 4.2, 26.9, 'ladrillo', BR2);
  caja(12.0, 24.0, HB, HA, 6.4, 9.5, 'ladrillo', BR2);

  // exposed low roofs
  techo(3.45, 12.1, 0.65, 1.7, HB + 0.02, 'concreto', CONC);
  techo(12.2, 25.6, 5.45, 6.4, HB + 0.02, 'concreto', CONC);
  techo(24.0, 25.6, 6.4, 9.6, HB + 0.02, 'concreto', CONC);
  techo(20.6, 25.6, 9.6, 15.7, HB + 0.02, 'concreto', CONC);

  // ---------- thin overhanging roofs ----------
  caja(0.1, 12.4, HA, 5.36, 0.35, 27.12, 'concreto', ALERO);
  caja(12.4, 24.5, HA, 5.36, 5.45, 9.6, 'concreto', ALERO);
  techo(0.12, 12.38, 0.37, 27.1, 5.38, 'metal', TECHO);
  techo(12.4, 24.48, 5.47, 9.58, 5.38, 'metal', TECHO);
  // corrugated sheet ribs
  for (let i = 0; i < 31; i++) {
    const x = 0.2 + i * 0.4;
    caja(x, x + 0.12, 5.35, 5.45, 0.3, 27.1, 'metal', TECHO);
  }
  for (let i = 0; i < 30; i++) {
    const x = 12.6 + i * 0.4;
    caja(x, x + 0.12, 5.35, 5.45, 5.4, 9.58, 'metal', TECHO);
  }
  // small roof vents
  caja(8.6, 9.4, 5.3, 5.6, 17, 17.8, 'metal', 0x9a9a96);
  caja(4.2, 4.8, 5.3, 5.58, 21, 21.6, 'metal', 0x9a9a96);

  // ---------- horizontal cream bands ----------
  const bandas = [[2.2, 2.34], [2.98, 3.12]];
  for (const [y0, y1] of bandas) {
    caja(3.36, 12.19, y0, y1, 0.56, 0.7, 'concreto', CREMA);
    caja(12.05, 12.19, y0, y1, 0.7, 5.38, 'concreto', CREMA);
    caja(12.15, 25.74, y0, y1, 5.34, 5.5, 'concreto', CREMA);
    caja(25.6, 25.74, y0, y1, 5.5, 15.8, 'concreto', CREMA);
    caja(12.05, 12.19, y0, y1, 9.6, 27.1, 'concreto', CREMA);
    caja(0.11, 0.25, y0, y1, 4.0, 27.1, 'concreto', CREMA);
  }
  // parapet coping
  caja(3.36, 12.19, HB - 0.08, HB + 0.04, 0.54, 0.75, 'ladrillo', BR2);
  caja(12.0, 12.19, HB - 0.08, HB + 0.04, 0.75, 5.38, 'ladrillo', BR2);
  caja(12.15, 25.74, HB - 0.08, HB + 0.04, 5.32, 5.53, 'ladrillo', BR2);
  caja(25.54, 25.74, HB - 0.08, HB + 0.04, 5.53, 15.8, 'ladrillo', BR2);
  // plinths
  caja(3.37, 12.18, 0, 0.22, 0.57, 0.7, 'concreto', 0x81786e);
  caja(12.15, 25.73, 0, 0.22, 5.35, 5.5, 'concreto', 0x81786e);

  // ---------- entrance recess under the open canopy ----------
  caja(0.15, 3.4, 0, 3.6, 3.9, 4.05, 'liso', 0xc6bba2);
  caja(3.32, 3.45, 0, 3.6, 0.58, 3.95, 'liso', 0xc6bba2);
  caja(0.25, 0.6, 0, HA + 0.02, 0.6, 0.95, 'concreto', CONC);
  caja(3.3, 3.6, HB - 0.1, HA + 0.02, 0.6, 0.9, 'concreto', CONC);
  caja(0.3, 0.55, 4.82, HA + 0.02, 0.9, 4.3, 'concreto', CONC);
  ventana('frente', 0.6, 2.7, 0.03, 2.45, 3.9, {vidrio: VID, marco: AZUL, nx: 2, ny: 1, grosor: 0.09});
  ventana('frente', 0.6, 2.7, 2.6, 3.3, 3.9, {vidrio: VID, marco: AZUL, nx: 4, ny: 1});
  ventana('izq', 1.3, 3.1, 0.9, 2.1, 3.32, {vidrio: VID, marco: AZUL, nx: 3, ny: 1});

  // ---------- front block facade ----------
  aviso('frente', 4.0, 11.0, 2.5, 2.88, 0.55, 'EMPRESA DE ACUEDUCTO DE BOGOTÁ', {fondo: BR, tinta: 0x2b2a2c});
  ventana('frente', 4.2, 5.5, 0.8, 2.05, 0.6, {vidrio: VID, marco: AZUL, nx: 3, ny: 2});
  ventana('frente', 8.7, 10.8, 0.65, 2.05, 0.6, {vidrio: VID, marco: AZUL, nx: 4, ny: 2, grosor: 0.09});
  for (const x of [6.0, 7.2, 8.3, 11.2])
    caja(x, x + 0.07, 0, HB - 0.05, 0.53, 0.65, 'metal', OSC);
  // cream corner pilasters
  caja(11.75, 12.19, 0, HB - 0.08, 0.55, 0.95, 'concreto', CREMA);
  // return wall
  for (const z of [2.2, 3.7])
    caja(12.1, 12.21, 0, HB - 0.05, z, z + 0.07, 'metal', OSC);

  // ---------- wing facade: three blue windows ----------
  caja(12.15, 12.5, 0, HB - 0.08, 5.33, 5.5, 'concreto', CREMA);
  for (const x of [13.5, 14.7, 18.6, 22.0, 25.2])
    caja(x, x + 0.07, 0, HB - 0.05, 5.31, 5.45, 'metal', OSC);
  const vs = [[15.1, 18.2, VID], [19.1, 21.6, 0x77818a], [22.5, 24.9, VID]];
  for (const [a, b, c] of vs) {
    ventana('frente', a, b, 0.62, 2.1, 5.38, {vidrio: c, marco: AZUL, nx: 5, ny: 2, grosor: 0.1});
    caja(a - 0.08, b + 0.08, 0.52, 0.62, 5.32, 5.5, 'concreto', CREMA);
  }
  // green strip sign at the right end, above the parapet
  caja(24.3, 25.5, HB - 0.02, HB + 0.28, 5.7, 5.85, 'liso', 0x6fae3f);

  // ---------- clerestory glazing ----------
  const Y0 = 4.2, Y1 = 5.0;
  rejilla(3.7, 11.9, Y0, Y1, 2, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 1.7, {vidrio: VID, marco: AZUL, nx: 7, ny: 1});
  }, {margenX: 0.14, margenY: 0});
  rejilla(12.2, 23.9, Y0, Y1, 3, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 6.4, {vidrio: VID, marco: AZUL, nx: 7, ny: 1});
    ventana('fondo', a, b, c, d, 9.5, {vidrio: VID, marco: AZUL, nx: 4, ny: 1});
  }, {margenX: 0.14, margenY: 0});
  for (const x of [3.6, 7.7, 11.76])
    caja(x, x + 0.22, HB, HA, 1.58, 1.8, 'concreto', CONC);
  for (const x of [12.02, 16.0, 19.9, 23.8])
    caja(x, x + 0.2, HB, HA, 6.28, 6.5, 'concreto', CONC);
  ventana('der', 2.0, 5.9, Y0, Y1, 12.0, {vidrio: VID, marco: AZUL, nx: 6, ny: 1});
  ventana('der', 6.8, 9.2, Y0, Y1, 24.0, {vidrio: VID, marco: AZUL, nx: 4, ny: 1});
  ventana('frente', 0.7, 3.3, Y0, Y1, 4.2, {vidrio: VID, marco: AZUL, nx: 4, ny: 1});
  for (let i = 0; i < 5; i++) {
    const z = 5 + i * 4.3;
    ventana('izq', z, z + 3.8, Y0, Y1, 0.3, {vidrio: VID, marco: AZUL, nx: 5, ny: 1});
  }
  for (let i = 0; i < 4; i++) {
    const z = 10.1 + i * 4.15;
    ventana('der', z, z + 3.7, Y0, Y1, 12.0, {vidrio: VID, marco: AZUL, nx: 5, ny: 1});
  }

  // ---------- sides and back ----------
  for (let i = 0; i < 5; i++) {
    const z = 5.4 + i * 4.3;
    ventana('izq', z, z + 2.4, 0.7, 2.05, 0.15, {vidrio: VID, marco: AZUL, nx: 4, ny: 2});
  }
  for (let i = 0; i < 4; i++) {
    const z = 10.8 + i * 4.1;
    ventana('der', z, z + 2.4, 0.7, 2.05, 12.15, {vidrio: VID, marco: AZUL, nx: 4, ny: 2});
  }
  for (const z of [7.4, 9.6, 11.8, 14.0])
    caja(25.6, 25.76, 0, HB - 0.05, z, z + 0.07, 'metal', OSC);
  rejilla(0.4, 11.9, 0.7, 2.05, 3, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 27.1, {vidrio: VID, marco: AZUL, nx: 4, ny: 2});
  }, {margenX: 0.6, margenY: 0});
  rejilla(0.5, 11.8, Y0, Y1, 3, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 26.9, {vidrio: VID, marco: AZUL, nx: 5, ny: 1});
  }, {margenX: 0.15, margenY: 0});
  ventana('fondo', 13.4, 15.8, 0.7, 2.05, 9.6, {vidrio: VID, marco: AZUL, nx: 4, ny: 2});
  ventana('fondo', 17.4, 18.5, 0.03, 2.2, 9.6, {vidrio: VID, marco: AZUL, nx: 1, ny: 2});
  ventana('fondo', 21.8, 24.4, 0.7, 2.05, 15.8, {vidrio: VID, marco: AZUL, nx: 4, ny: 2});
}
