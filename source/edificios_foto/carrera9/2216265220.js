export const medidas = { ancho: 43.5, fondo: 28.6, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0x9a5a40, LO = 0x8a4e38, COP = 0x4a3a32, ROJO = 0x6e2c2a, SOF = 0x74473a;
  const MARCO = 0x2f2925, TECHO = 0x6b5a50, SILL = 0x4b3129;
  const VID = [0xb9c0c0, 0x59646b, 0xa7afb0, 0x6f7a80, 0xc6c8c2, 0x4d565c];
  const filas = [5.1, 7.75, 10.4, 13.05];
  const HV = 1.45;

  // window with a dark projecting sill
  function vent(cara, a0, a1, y0, y1, p, k, nx) {
    ventana(cara, a0, a1, y0, y1, p, {
      vidrio: VID[((k % 6) + 6) % 6], marco: MARCO, grosor: 0.06, saliente: 0.05, nx: nx || 1, ny: 1
    });
    const s = 0.09, b = y0 - 0.08;
    if (cara === 'frente') caja(a0 - 0.04, a1 + 0.02, b, y0, p - s, p + 0.02, 'liso', SILL);
    else if (cara === 'fondo') caja(a0 - 0.04, a1 + 0.04, b, y0, p - 0.02, p + s, 'liso', SILL);
    else if (cara === 'der') caja(p - 0.02, p + s, b, y0, a0 - 0.02, a1 + 0.04, 'liso', SILL);
    else caja(p - s < 0 ? 0 : p - s, p + 0.02, b, y0, a0 - 0.04, a1 + 0.04, 'liso', SILL);
  }
  // barred ground-floor window
  function rejas(cara, a0, a1, y0, y1, p, k) {
    ventana(cara, a0, a1, y0, y1, p, {
      vidrio: k % 2 ? 0x3c4346 : 0x565e60, marco: MARCO, grosor: 0.06, saliente: 0.07, nx: 7, ny: 2
    });
  }

  // ---------- LEFT WING: massing ----------
  // ground floor, set back under the upper storeys
  caja(0.9, 12.7, 0, 3.6, 1.5, 23.9, 'ladrillo', LO);
  caja(12.7, 14.4, 0, 3.6, 1.5, 7, 'ladrillo', LO);
  // upper storeys
  caja(1.8, 12.7, 3.6, 15, 0.2, 24.2, 'ladrillo', L);
  caja(12.7, 14.4, 3.6, 15, 0.2, 7, 'ladrillo', L);
  caja(0, 1.8, 3.6, 14.8, 0.9, 23.9, 'ladrillo', L);
  // rear bay, beyond the courtyard recess
  caja(12.7, 14.4, 0, 15, 13.6, 24.2, 'ladrillo', L);
  // roof continuing over the recess, with its red soffit
  caja(12.7, 14.4, 14.75, 15, 7, 13.6, 'ladrillo', L);
  cuad([12.7, 14.74, 7], [14.4, 14.74, 7], [14.4, 14.74, 13.6], [12.7, 14.74, 13.6], 'liso', 0x7d3029);
  // overhang soffits
  cuad([1.8, 3.59, 0.2], [14.4, 3.59, 0.2], [14.4, 3.59, 1.5], [1.8, 3.59, 1.5], 'liso', SOF);
  cuad([0, 3.59, 0.9], [1.8, 3.59, 0.9], [1.8, 3.59, 23.9], [0, 3.59, 23.9], 'liso', SOF);
  cuad([1.8, 3.59, 24.2], [12.7, 3.59, 24.2], [12.7, 3.59, 23.9], [1.8, 3.59, 23.9], 'liso', SOF);
  // dark edge line of the overhang
  caja(1.8, 14.4, 3.58, 3.68, 0.15, 0.22, 'liso', SILL);

  // asymmetric gable: low at left, peak at x=7, gentle fall to the right corner
  const zf = 0.2, zb = 24.2, yl = 15.0, yp = 16.1, yr = 15.5;
  [zf, zb].forEach((z) => {
    cuad([1.8, 15, z], [7, 15, z], [7, yp, z], [1.8, yl + 0.01, z], 'ladrillo', L);
    cuad([7, 15, z], [14.4, 15, z], [14.4, yr, z], [7, yp, z], 'ladrillo', L);
    const s = z === zf ? z - 0.06 : z + 0.06;
    cuad([1.8, yl - 0.08, s], [7, yp - 0.08, s], [7, yp + 0.06, s], [1.8, yl + 0.06, s], 'concreto', COP);
    cuad([7, yp - 0.08, s], [14.4, yr - 0.08, s], [14.4, yr + 0.06, s], [7, yp + 0.06, s], 'concreto', COP);
    cuad([1.8, yl + 0.06, s], [7, yp + 0.06, s], [7, yp, z], [1.8, yl, z], 'concreto', COP);
    cuad([7, yp + 0.06, s], [14.4, yr + 0.06, s], [14.4, yr, z], [7, yp, z], 'concreto', COP);
  });
  cuad([14.4, 15, zf], [14.4, 15, zb], [14.4, yr, zb], [14.4, yr, zf], 'ladrillo', L);
  cuad([1.8, yl + 0.01, zf], [7, yp, zf], [7, yp, zb], [1.8, yl + 0.01, zb], 'concreto', TECHO);
  cuad([7, yp, zf], [14.4, yr, zf], [14.4, yr, zb], [7, yp, zb], 'concreto', TECHO);
  caja(14.32, 14.46, yr - 0.08, yr + 0.06, 0.2, 17.8, 'concreto', COP);
  // low left strip
  techo(0, 1.8, 0.9, 23.9, 14.82, 'concreto', TECHO);
  caja(0, 0.15, 14.8, 14.92, 0.9, 23.9, 'concreto', COP);
  caja(0, 1.8, 14.8, 14.92, 0.86, 1.0, 'concreto', COP);
  caja(0, 1.8, 14.8, 14.92, 23.78, 23.9, 'concreto', COP);

  // ---------- LEFT WING: windows ----------
  filas.forEach((y, j) => {
    const t = y + HV;
    // main facade
    vent('frente', 0.25, 1.55, y, t, 0.9, j + 2, 2);
    vent('frente', 3.5, 3.92, y, t, 0.2, 1);
    vent('frente', 4.7, 6.1, y, t, 0.2, j * 2, 2);
    vent('frente', 9.0, 10.4, y, t, 0.2, j === 1 ? 3 : j + 2, 2);
    // corner window with its short return
    vent('frente', 12.6, 14.38, y, t, 0.2, j === 1 ? 5 : (j === 2 ? 0 : 2), 3);
    vent('der', 0.22, 0.6, y, t, 14.4, 2);
    // courtyard side: slit, window, recess, bay
    vent('der', 3.5, 4.0, y, t, 14.4, 1);
    vent('der', 5.5, 6.9, y, t, 14.4, j + 1, 2);
    vent('der', 7.4, 9.6, y, t, 12.7, j + 3, 2);
    vent('frente', 12.8, 14.36, y, t, 13.6, j % 2 ? 0 : 4, 3);
    vent('der', 13.65, 14.2, y, t, 14.4, 2);
    vent('der', 14.9, 16.6, y, t, 14.4, j, 2);
    // left side
    [3.0, 7.6, 12.0, 16.4, 20.6].forEach((z, i) => vent('izq', z, z + 1.4, y, t, 0, i * 2 + j, 2));
    vent('izq', 10.3, 10.75, y, t, 0, 1);
    // back
    [3.0, 6.0, 9.0, 11.8].forEach((x, i) => vent('fondo', x, x + 1.4, y, t, 24.2, i + j * 2, 2));
  });

  // ground floor openings
  [[2.4, 3.6], [4.7, 6.1], [7.2, 8.4], [9.7, 11.2], [12.1, 13.5]].forEach((v, i) =>
    rejas('frente', v[0], v[1], 1.55, 3.15, 1.5, i));
  [3.0, 7.6, 12.0, 16.4, 20.6].forEach((z, i) => rejas('izq', z, z + 1.4, 1.55, 3.15, 0.9, i));
  [3.0, 6.0, 9.0].forEach((x, i) => rejas('fondo', x, x + 1.4, 1.55, 3.15, 23.9, i));
  vent('der', 5.2, 6.7, 1.5, 3.0, 14.4, 4, 2);
  vent('der', 7.6, 9.6, 1.5, 3.0, 12.7, 0, 2);
  vent('frente', 12.85, 14.3, 1.5, 3.0, 13.6, 4, 3);
  vent('der', 14.7, 16.4, 1.5, 3.0, 14.4, 2, 2);

  // red plinth and barred semi-basement vents
  caja(0.84, 14.44, 0, 0.32, 1.42, 1.52, 'liso', ROJO);
  caja(0.82, 0.92, 0, 0.32, 1.42, 23.9, 'liso', ROJO);
  caja(14.38, 14.46, 0, 0.32, 1.42, 7, 'liso', ROJO);
  caja(14.38, 14.46, 0, 0.32, 13.6, 17.8, 'liso', ROJO);
  [[1.4, 5.2], [5.7, 9.5], [10.0, 13.8]].forEach((v) =>
    ventana('frente', v[0], v[1], 0.4, 0.98, 1.5, { vidrio: 0x1d1c1c, marco: 0x2a1c1a, grosor: 0.05, saliente: 0.06, nx: 16, ny: 1 }));
  [3, 9, 15].forEach((z) =>
    ventana('izq', z, z + 3.6, 0.4, 0.98, 0.9, { vidrio: 0x1d1c1c, marco: 0x2a1c1a, grosor: 0.05, saliente: 0.06, nx: 14, ny: 1 }));
  // downpipe at the front corner
  caja(14.38, 14.46, 0, 3.6, 1.75, 1.83, 'metal', 0x4a4644);

  // ---------- BACK WING ----------
  caja(14.4, 16, 0, 15.5, 17.8, 24.4, 'ladrillo', LO);
  caja(16, 43, 0, 15.5, 17.8, 28.2, 'ladrillo', LO);
  techo(14.4, 16, 17.8, 24.4, 15.52, 'concreto', TECHO);
  techo(16, 43, 17.8, 28.2, 15.52, 'concreto', TECHO);
  // coping
  caja(14.4, 43, 15.42, 15.64, 17.74, 17.95, 'concreto', COP);
  caja(16, 43, 15.42, 15.64, 28.05, 28.25, 'concreto', COP);
  caja(42.85, 43.04, 15.42, 15.64, 17.8, 28.2, 'concreto', COP);
  caja(15.95, 16.12, 15.42, 15.64, 24.4, 28.2, 'concreto', COP);
  caja(14.4, 16, 15.42, 15.64, 24.28, 24.45, 'concreto', COP);

  filas.forEach((y, j) => {
    const t = y + 1.38;
    vent('frente', 16.5, 17.95, y, t, 17.8, [5, 2, 1, 3][j], 2);
    vent('frente', 19.05, 20.5, y, t, 17.8, [1, 5, 3, 0][j], 2);
    [24.0, 27.5, 31.0, 34.5, 38.0, 40.8].forEach((x, i) => vent('frente', x, x + 1.4, y, t, 17.8, i + j, 2));
    [17.2, 20.6, 24.0, 27.4, 30.8, 34.2, 37.6, 40.6].forEach((x, i) => vent('fondo', x, x + 1.4, y, t, 28.2, i * 2 + j, 2));
    vent('izq', 25.6, 27.0, y, t, 16, j + 1, 2);
    vent('der', 20.0, 20.5, y, t, 43, 1);
    vent('der', 23.6, 25.0, y, t, 43, j, 2);
  });
  [17.2, 20.6, 24.0, 27.4, 30.8, 34.2, 37.6, 40.6].forEach((x, i) => rejas('fondo', x, x + 1.4, 1.4, 2.9, 28.2, i));
  [24.0, 27.5, 31.0, 34.5, 38.0].forEach((x, i) => rejas('frente', x, x + 1.4, 1.4, 2.9, 17.8, i));

  // entrance: glazed door, side window, canopy beam and sign
  ventana('frente', 18.5, 20.9, 0.08, 2.4, 17.8, { vidrio: 0x46544f, marco: 0x1f1d1c, grosor: 0.09, saliente: 0.08, nx: 2, ny: 1 });
  vent('frente', 16.4, 17.8, 1.2, 2.45, 17.8, 1, 2);
  caja(16.4, 21.7, 2.6, 3.15, 17.5, 17.85, 'liso', 0x3a2822);
  cuad([16.4, 2.6, 17.5], [21.7, 2.6, 17.5], [21.7, 2.6, 17.8], [16.4, 2.6, 17.8], 'liso', 0x3a2822);
  aviso('frente', 16.5, 21.6, 2.66, 3.09, 17.48, 'CONJUNTO RESIDENCIAL ALICANTE', { fondo: 0x3a2822, tinta: 0xd8cfc0 });
  caja(14.4, 18.45, 0, 0.3, 17.73, 17.82, 'liso', ROJO);
  caja(20.95, 43, 0, 0.3, 17.73, 17.82, 'liso', ROJO);

  // rooftop antenna
  caja(15.5, 15.55, 15.5, 17.3, 18.6, 18.65, 'metal', 0x55585a);
  caja(15.2, 15.85, 16.8, 16.84, 18.6, 18.65, 'metal', 0x55585a);
  caja(15.3, 15.75, 17.1, 17.14, 18.6, 18.65, 'metal', 0x55585a);
}
