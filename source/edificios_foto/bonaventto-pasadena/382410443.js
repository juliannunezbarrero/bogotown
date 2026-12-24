export const medidas = { ancho: 9.1, fondo: 23.1, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xeeede8, W2 = 0xe2e0da, REJA = 0xf2f2ef, MAR = 0x5b3226, VID = 0x6f7f88;
  const TEJA = 0xb9663f, LOSA = 0x9c9890, LAD = 0x8f5440, GRIS = 0xc9c7c0;

  // ---------- main volumes ----------
  // ground floor, recessed under the right-hand block (carport)
  caja(0, 5, 0, 2.8, 1.1, 15.1, 'liso', W);
  caja(5, 8.95, 0, 2.8, 1.7, 15.1, 'liso', W);
  caja(8.75, 8.95, 0, 2.8, 0.1, 1.7, 'liso', W);
  // upper floor: left part set back, right part projecting
  caja(0, 5, 2.8, 5.5, 1.1, 15.1, 'liso', W);
  caja(5, 8.95, 2.7, 5.5, 0.1, 15.1, 'liso', W);
  // rear wing around the light well
  caja(0, 3.8, 0, 2.9, 15.1, 18.2, 'liso', W2);
  caja(0, 8.85, 0, 2.9, 18.2, 23.05, 'liso', W2);
  techo(0, 3.8, 15.1, 18.2, 2.93, 'concreto', LOSA);
  techo(0, 8.85, 18.2, 23.05, 2.93, 'concreto', LOSA);

  // ---------- projecting parapet / cornice ----------
  const c0 = 5.3, c1 = 5.85;
  caja(0.3, 4.1, c0, c1, 0.45, 1.4, 'liso', W);
  caja(4.1, 5, c0, c1, 0.45, 1.4, 'liso', W);
  caja(5, 8.95, c0, c1, -0.35, 0.5, 'liso', W);
  // softened left corner
  cuad([0, c0, 0.8], [0.3, c0, 0.45], [0.3, c1, 0.45], [0, c1, 0.8], 'liso', W);
  cuad([0, c1, 0.8], [0.3, c1, 0.45], [0.3, c1, 1.4], [0, c1, 1.4], 'liso', W);
  cuad([0, c0, 0.8], [0.3, c0, 0.45], [0.3, c0, 1.4], [0, c0, 1.4], 'liso', W);
  pano('izq', 0.8, 1.4, c0, c1, 0, 'liso', W);
  // diagonal between both fronts
  cuad([4.1, c0, 0.45], [4.75, c0, -0.35], [4.75, c1, -0.35], [4.1, c1, 0.45], 'liso', W);
  cuad([4.75, c0, -0.35], [5, c0, -0.35], [5, c1, -0.35], [4.75, c1, -0.35], 'liso', W);
  cuad([4.1, c1, 0.45], [4.75, c1, -0.35], [5, c1, -0.35], [5, c1, 0.45], 'liso', W);
  cuad([4.1, c0, 0.45], [4.75, c0, -0.35], [5, c0, -0.35], [5, c0, 0.45], 'liso', W);
  // thin metal flashing along the top
  caja(0.3, 4.1, c1, c1 + 0.05, 0.43, 0.6, 'liso', GRIS);
  caja(4.75, 8.95, c1, c1 + 0.05, -0.37, -0.2, 'liso', GRIS);
  // side and rear parapets
  caja(0, 0.15, 5.5, 5.8, 1.4, 15.1, 'liso', W2);
  caja(8.8, 8.95, 5.5, 5.8, 0.5, 15.1, 'liso', W2);
  caja(0.15, 8.8, 5.5, 5.8, 14.95, 15.1, 'liso', W2);
  techo(0.15, 8.8, 0.5 + 0.9, 14.95, 5.53, 'concreto', LOSA);

  // ---------- clay tile roof behind the parapet ----------
  const r0 = 3.6, rm = 7.6, r1 = 11.6, yb = 5.5, yr = 7.25;
  inclinado(0.15, 8.8, yb, r0, yr, rm, 'ladrillo', TEJA);
  cuad([0.15, yr, rm], [8.8, yr, rm], [8.8, yb, r1], [0.15, yb, r1], 'ladrillo', TEJA);
  for (const x of [0.2, 8.75]) {
    cuad([x, yb, r0], [x, yb, rm], [x, yb, r1], [x, yr - 0.02, rm], 'liso', W2);
  }
  caja(0.15, 8.8, yr - 0.1, yr + 0.05, rm - 0.1, rm + 0.1, 'liso', 0xa65a38);

  // ---------- balcony ----------
  caja(0.75, 5, 2.8, 3.0, 0.2, 1.1, 'liso', W);
  caja(0.95, 5, 2.68, 2.8, 0.4, 1.1, 'liso', W2);
  baranda('frente', 0.8, 4.98, 3.0, 0.25, {alto: 0.9, color: 0x9a7568, cada: 0.17});
  baranda('izq', 0.25, 1.1, 3.0, 0.8, {alto: 0.9, color: 0x9a7568, cada: 0.17});
  // brown balcony door: glazed leaf plus side light with transom
  ventana('frente', 1.35, 2.2, 3.02, 5.1, 1.1, {vidrio: VID, marco: MAR, grosor: 0.1});
  ventana('frente', 2.2, 3.15, 3.02, 4.6, 1.1, {vidrio: VID, marco: MAR, grosor: 0.1});
  ventana('frente', 2.2, 3.15, 4.6, 5.1, 1.1, {vidrio: VID, marco: MAR, grosor: 0.08});
  caja(1.4, 3.1, 3.02, 3.4, 1.03, 1.1, 'liso', MAR);

  // ---------- upper window of the projecting block ----------
  ventana('frente', 6.75, 8.75, 3.55, 5.0, 0.1, {vidrio: VID, marco: MAR, grosor: 0.1, nx: 3});
  caja(6.65, 8.85, 3.43, 3.54, -0.02, 0.1, 'liso', W);
  // fine horizontal grooves in the render
  for (const y of [3.3, 4.55]) {
    caja(5, 6.6, y, y + 0.02, 0.085, 0.1, 'liso', 0xcfcdc6);
    caja(4.985, 5, y, y + 0.02, 0.1, 1.1, 'liso', 0xcfcdc6);
  }

  // ---------- ground floor ----------
  pano('frente', 5.02, 8.73, 0, 2.68, 1.68, 'ladrillo', LAD);
  ventana('frente', 6.3, 8.4, 0.8, 2.25, 1.67, {vidrio: VID, marco: REJA, nx: 5, ny: 2});
  caja(5.2, 6.05, 0, 2.15, 1.62, 1.7, 'liso', MAR);
  pano('frente', 0.1, 4.9, 0, 2.65, 1.08, 'ladrillo', LAD);
  ventana('frente', 1.0, 3.2, 0.8, 2.25, 1.07, {vidrio: VID, marco: REJA, nx: 4, ny: 2});
  caja(3.75, 4.65, 0, 2.15, 1.02, 1.1, 'liso', MAR);

  // ---------- carport canopy and white sliding gate ----------
  caja(5, 8.95, 2.5, 2.72, -1.3, 0.4, 'liso', W);
  aviso('frente', 6.7, 7.15, 2.54, 2.68, -1.32, '103-27', {fondo: 0x55524c, tinta: 0xffffff});
  const zg = -1.2;
  for (const x of [5.0, 8.85]) caja(x, x + 0.1, 0, 2.5, zg - 0.05, zg + 0.05, 'metal', REJA);
  for (const y of [0.08, 0.75, 2.25]) caja(5.1, 8.85, y, y + 0.09, zg - 0.03, zg + 0.03, 'metal', REJA);
  caja(5.1, 8.85, 1.2, 1.36, zg - 0.03, zg + 0.03, 'metal', REJA);
  for (let i = 1; i < 25; i++) {
    const x = 5.1 + i * 0.15;
    caja(x - 0.02, x + 0.02, 0.08, 2.34, zg - 0.02, zg + 0.02, 'metal', REJA);
  }

  // ---------- white security grille below the balcony ----------
  const zr = -0.25;
  for (const x of [0.02, 2.5, 4.9]) caja(x, x + 0.08, 0, 2.3, zr - 0.04, zr + 0.04, 'metal', REJA);
  for (const y of [0.08, 1.0, 2.2]) caja(0.05, 4.95, y, y + 0.07, zr - 0.03, zr + 0.03, 'metal', REJA);
  caja(0.9, 4.9, 1.58, 1.74, zr - 0.04, zr + 0.03, 'metal', REJA);
  for (let i = 1; i < 32; i++) {
    const x = 0.05 + i * 0.153;
    caja(x - 0.018, x + 0.018, 0.08, 2.27, zr - 0.018, zr + 0.018, 'metal', REJA);
    // bars bending back up toward the facade
    inclinado(x - 0.025, x + 0.025, 2.25, zr, 2.66, 1.1, 'metal', REJA);
  }
  // lattice post between both fronts
  caja(4.9, 5.0, 0, 2.6, -1.25, -1.15, 'metal', REJA);
  for (const y of [0.1, 1.1, 2.2]) caja(4.93, 4.98, y, y + 0.06, -1.2, zr, 'metal', REJA);
  for (let i = 1; i < 6; i++) {
    const z = -1.2 + i * 0.158;
    caja(4.94, 4.97, 0.1, 2.24, z - 0.015, z + 0.015, 'metal', REJA);
  }

  // ---------- downpipe and cable on the facade ----------
  caja(0.05, 0.13, 0, 5.3, 1.02, 1.1, 'metal', 0xb8b6ae);
  caja(6.45, 6.48, 2.75, 5.3, 0.07, 0.1, 'liso', 0x6d6a66);

  // ---------- rear elevations and light well ----------
  ventana('fondo', 0.9, 2.7, 3.7, 5.0, 15.1, {vidrio: VID, marco: W, nx: 3});
  ventana('fondo', 5.2, 7.6, 3.7, 5.0, 15.1, {vidrio: VID, marco: W, nx: 4});
  ventana('fondo', 5.0, 7.8, 0.3, 2.3, 15.1, {vidrio: VID, marco: W, nx: 4});
  ventana('der', 15.8, 17.5, 0.9, 2.2, 3.8, {vidrio: VID, marco: W, nx: 2});
  ventana('frente', 5.0, 7.6, 0.9, 2.2, 18.2, {vidrio: VID, marco: W, nx: 3});
  ventana('fondo', 1.2, 3.0, 1.0, 2.2, 23.05, {vidrio: VID, marco: W, nx: 2});
  ventana('fondo', 5.4, 7.2, 1.0, 2.2, 23.05, {vidrio: VID, marco: W, nx: 2});
}
