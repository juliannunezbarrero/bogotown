export const medidas = { ancho: 18.6, fondo: 20.7, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8745a, LAD2 = 0x9c6a52, NEGRO = 0x1f1d1c, CLARO = 0xb9b5aa;
  const VID = 0x39424a, CORT = 0x6c7274, TECHO = 0x8a837a;
  const P = 2.8; // floor-to-floor height

  // ---------- MASSING ----------
  // left wing, projecting forward
  caja(0, 6.6, 0, 15.2, 0, 19, 'ladrillo', LAD);
  techo(0.25, 6.35, 0.25, 18.75, 15.22, 'concreto', TECHO);
  // main block, set back from the wing
  caja(6.6, 17.1, 0, 14.95, 4.2, 20.6, 'ladrillo', LAD);
  // dark core behind the strip windows on the right
  caja(17.1, 18.42, 0, 14.9, 5.98, 20.52, 'liso', NEGRO);
  // terrace floor
  techo(12, 18.4, 4.4, 20.4, 14.98, 'concreto', TECHO);

  // brick bands wrapping the right-hand volume
  for (let k = 0; k < 5; k++) {
    const y0 = 2.5 + k * P;
    const y1 = k === 4 ? 14.95 : y0 + 1.15;
    caja(17.1, 18.6, y0, y1, 5.8, 20.7, 'ladrillo', LAD);
    // dark shadow trims at the band edges
    pano('der', 5.8, 20.7, y0, y0 + 0.07, 18.6, 'metal', NEGRO);
    if (k < 4) {
      pano('der', 5.8, 20.7, y1 - 0.06, y1, 18.6, 'metal', NEGRO);
      pano('frente', 17.1, 18.6, y1 - 0.06, y1, 5.79, 'metal', NEGRO);
    }
  }

  // ---------- STRIP WINDOWS ----------
  for (let k = 0; k < 4; k++) {
    const y0 = 3.65 + k * P, y1 = y0 + 1.65;
    // corner panes facing the street and the back
    ventana('frente', 17.12, 18.42, y0, y1, 5.98, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('fondo', 17.12, 18.42, y0, y1, 20.52, {vidrio: VID, marco: NEGRO, nx: 2});
    // long right-hand strips
    ventana('der', 5.98, 13.0, y0, y1, 18.42, {vidrio: k === 0 ? VID : CORT, marco: NEGRO, nx: 5});
    ventana('der', 13.9, 20.52, y0, y1, 18.42, {vidrio: k === 3 ? CORT : VID, marco: NEGRO, nx: 4});
    // group of vertical bars between both strips
    for (let i = 0; i < 4; i++) {
      const z = 13.05 + i * 0.23;
      caja(18.4, 18.54, y0, y1, z, z + 0.1, 'metal', 0x3a3938);
    }
  }

  // ---------- GROUND FLOOR, RIGHT SIDE ----------
  caja(17.1, 18.5, 0, 0.35, 5.9, 20.6, 'ladrillo', LAD2);
  ventana('der', 5.98, 9.6, 0.35, 2.5, 18.42, {vidrio: 0x3b434b, marco: NEGRO, nx: 3});
  ventana('der', 9.8, 14.6, 0.35, 2.5, 18.42, {vidrio: 0x23282b, marco: NEGRO, nx: 4});
  ventana('der', 14.8, 20.5, 0.35, 2.5, 18.42, {vidrio: 0x2b3033, marco: NEGRO, nx: 5});
  ventana('frente', 17.12, 18.42, 0.35, 2.5, 5.98, {vidrio: 0x3b434b, marco: NEGRO, nx: 2});
  // diamond security grilles
  const rombos = (z0, z1, n) => {
    const w = (z1 - z0) / n, h = 2.15 / 3, t = 0.035, x = 18.5;
    for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) {
      const a = z0 + i * w, b = a + w, c = 0.35 + j * h, d = c + h;
      cuad([x, c, a], [x, c + t, a], [x, d, b], [x, d - t, b], 'metal', 0x55585a);
      cuad([x, d - t, a], [x, d, a], [x, c + t, b], [x, c, b], 'metal', 0x55585a);
    }
  };
  rombos(6.0, 9.6, 8);
  rombos(14.8, 20.5, 12);
  // slender posts dividing the ground floor
  for (const z of [9.6, 14.6]) caja(18.4, 18.55, 0.35, 2.5, z, z + 0.2, 'metal', NEGRO);

  // ---------- MAIN FRONT, SET-BACK WALL ----------
  for (let k = 0; k < 6; k++) {
    const y0 = 1.1 + k * P;
    ventana('frente', 9.1, 10.1, y0, y0 + 1.35, 4.2, {vidrio: VID, marco: NEGRO, nx: 2});
    if (k < 5) ventana('frente', 11.2, 11.65, y0, y0 + 1.35, 4.2, {vidrio: VID, marco: NEGRO, grosor: 0.05});
  }
  // small address plaques near the corner
  pano('frente', 15.0, 15.4, 2.75, 2.95, 4.18, 'liso', 0xc9ccc8);
  pano('frente', 15.8, 16.6, 2.5, 2.9, 4.18, 'liso', 0x3f7560);

  // ---------- LEFT WING OPENINGS ----------
  for (let k = 0; k < 5; k++) {
    const y0 = 1.1 + k * P;
    ventana('frente', 3.7, 4.2, y0, y0 + 1.4, 0, {vidrio: VID, marco: NEGRO, grosor: 0.05});
    ventana('der', 0.8, 1.4, y0 + 0.7, y0 + 1.3, 6.6, {vidrio: VID, marco: NEGRO, grosor: 0.05});
    ventana('der', 1.85, 2.45, y0 + 0.7, y0 + 1.3, 6.6, {vidrio: VID, marco: NEGRO, grosor: 0.05});
  }

  // ---------- UPPER STOREY ----------
  // lower left portion of the attic, flush with the front wall
  caja(6.6, 12, 14.95, 17.2, 4.2, 18.5, 'ladrillo', LAD);
  techo(6.8, 11.8, 4.4, 18.3, 17.22, 'concreto', TECHO);
  // tall stair and lift core
  caja(12, 14.6, 14.95, 18.05, 4.2, 9.5, 'ladrillo', LAD);
  caja(11.95, 14.65, 18.05, 18.18, 4.15, 9.55, 'metal', 0x45413d);
  pano('izq', 4.8, 9.0, 17.5, 17.95, 11.98, 'metal', NEGRO);
  ventana('der', 6.6, 7.6, 14.98, 17.1, 14.6, {vidrio: VID, marco: NEGRO});
  // penthouse with glazed walls and a deep brick roof fascia
  caja(12, 17.5, 14.95, 16.6, 9.5, 18.5, 'ladrillo', LAD);
  caja(12, 18.35, 16.6, 17.5, 8.6, 18.9, 'ladrillo', LAD);
  techo(12.2, 18.15, 8.8, 18.7, 17.52, 'concreto', TECHO);
  pano('der', 8.6, 18.9, 16.6, 16.68, 18.36, 'metal', NEGRO);
  ventana('der', 9.6, 13.4, 15.05, 16.58, 17.5, {vidrio: CORT, marco: NEGRO, nx: 3});
  ventana('der', 14.2, 18.4, 15.05, 16.58, 17.5, {vidrio: VID, marco: NEGRO, nx: 3});
  for (let i = 0; i < 3; i++) {
    const z = 13.5 + i * 0.24;
    caja(17.48, 17.6, 14.95, 16.6, z, z + 0.1, 'metal', 0x3a3938);
  }
  ventana('frente', 14.75, 17.4, 15.0, 16.58, 9.5, {vidrio: VID, marco: NEGRO, nx: 3});
  ventana('fondo', 12.6, 17.2, 15.05, 16.58, 18.5, {vidrio: VID, marco: NEGRO, nx: 4});

  // light parapet at the front corner of the terrace
  caja(14.6, 17.1, 14.95, 15.65, 4.2, 4.4, 'concreto', CLARO);
  caja(16.9, 17.1, 14.95, 15.65, 4.4, 6.0, 'concreto', CLARO);
  // glass balustrades along the terrace
  baranda('frente', 17.1, 18.45, 14.95, 5.95, {alto: 0.8, color: 0x9aa3a5, vidrio: 0xa9b8bb});
  baranda('der', 5.95, 20.5, 14.95, 18.45, {alto: 0.8, color: 0x9aa3a5, vidrio: 0xa9b8bb});
  baranda('fondo', 12, 18.45, 14.95, 20.5, {alto: 0.8, color: 0x9aa3a5, vidrio: 0xa9b8bb});

  // ---------- REAR (inferred) ----------
  for (let k = 0; k < 5; k++) {
    const y0 = 1.1 + k * P;
    ventana('fondo', 7.6, 9.4, y0, y0 + 1.35, 20.6, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('fondo', 10.8, 11.5, y0 + 0.5, y0 + 1.35, 20.6, {vidrio: VID, marco: NEGRO});
    ventana('fondo', 13.0, 15.8, y0, y0 + 1.35, 20.6, {vidrio: VID, marco: NEGRO, nx: 3});
    ventana('fondo', 1.2, 2.6, y0, y0 + 1.35, 19, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('fondo', 4.0, 5.4, y0, y0 + 1.35, 19, {vidrio: VID, marco: NEGRO, nx: 2});
  }
}
