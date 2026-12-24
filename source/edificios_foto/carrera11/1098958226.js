export const medidas = { ancho: 21.1, fondo: 31.6, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694f, LAD2 = 0x8f5540, TEJA = 0x9c5a43, TEJA2 = 0x7f4636;
  const BLANCO = 0xe9e6dd, VID = 0x46535a, PIEDRA = 0x9a9287, MADERA = 0x4a3226;
  const E = 5.8, R = 7.9; // eaves and ridge heights

  const tri = (a, b, c, mat, col) => {
    const m = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2];
    cuad(a, b, c, m, mat, col);
  };

  // ---------- volumes ----------
  const hF = E + 0.4 * (R - E) / 3.85;
  const hM = E + 0.3 * (R - E) / 5.35;
  const hB = E + 0.3 * (R - E) / 3.475;
  caja(0.35, 20.75, 0, hF, 0, 6.9, 'ladrillo', LAD);
  caja(7.9, 18.0, 0, hM, 6.8, 24.3, 'ladrillo', LAD);
  caja(7.9, 15.3, 0, hM, 24.2, 25.1, 'ladrillo', LAD);
  caja(0.4, 15.3, 0, hB, 24.95, 31.3, 'ladrillo', LAD);

  // plinth and string course
  caja(0.3, 20.8, 0, 0.4, -0.05, 6.95, 'concreto', PIEDRA);
  caja(0.31, 20.79, 2.95, 3.1, -0.05, 6.94, 'ladrillo', LAD2);
  caja(7.85, 18.05, 0, 0.4, 6.9, 24.35, 'concreto', PIEDRA);
  caja(7.86, 18.04, 2.95, 3.1, 6.9, 24.34, 'ladrillo', LAD2);
  caja(0.35, 15.35, 0, 0.4, 24.9, 31.35, 'concreto', PIEDRA);
  caja(0.36, 15.34, 2.95, 3.1, 24.91, 31.34, 'ladrillo', LAD2);

  // ---------- gables ----------
  const zF = 3.45, xM = 12.95, zB = 28.125;
  for (const x of [0.35, 20.75])
    tri([x, hF, 0], [x, R, zF], [x, hF, 6.9], 'ladrillo', LAD);
  for (const x of [0.4, 15.3])
    tri([x, hB, 24.95], [x, R, zB], [x, hB, 31.3], 'ladrillo', LAD);
  tri([7.9, hM, 24.3], [xM, R, 24.3], [18.0, hM, 24.3], 'ladrillo', LAD);

  // ---------- roofs ----------
  // slope of a bar whose ridge runs along x, with tile ribs
  const aguaX = (x0, x1, zE, zR, salta) => {
    cuad([x0, E, zE], [x1, E, zE], [x1, R, zR], [x0, R, zR], 'liso', TEJA);
    const n = Math.round((x1 - x0) / 0.5), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d + 0.15, b = a + 0.17;
      if (salta && b > salta[0] && a < salta[1]) continue;
      cuad([a, E + 0.03, zE], [b, E + 0.03, zE], [b, R + 0.03, zR], [a, R + 0.03, zR], 'liso', TEJA2);
    }
  };
  aguaX(0.1, 21.0, -0.4, zF, null);
  aguaX(0.1, 21.0, 7.3, zF, [7.5, 18.4]);
  aguaX(0.1, 15.6, 24.65, zB, [7.5, 15.6]);
  aguaX(0.1, 15.6, 31.6, zB, null);

  // central wing, ridge along z
  for (const xe of [7.6, 18.3]) {
    cuad([xe, E, 7.3], [xe, E, 24.6], [xM, R, 24.6], [xM, R, 7.3], 'liso', TEJA);
    for (let i = 0; i < 34; i++) {
      const a = 7.45 + i * 0.5, b = a + 0.17;
      cuad([xe, E + 0.03, a], [xe, E + 0.03, b], [xM, R + 0.03, b], [xM, R + 0.03, a], 'liso', TEJA2);
    }
    // valley with the front bar
    tri([xe, E, 7.3], [xM, R, 7.3], [xM, R, zF], 'liso', TEJA);
  }
  // valley with the rear bar
  tri([7.6, E, 24.6], [xM, R, 24.6], [xM, R, zB], 'liso', TEJA);
  const yC = R - (15.6 - xM) / 5.35 * (R - E);
  const zC = 24.65 + (yC - E) / (R - E) * (zB - 24.65);
  cuad([xM, R, 24.6], [15.6, yC, 24.6], [15.6, yC, zC], [xM, R, zB], 'liso', TEJA);
  tri([15.6, E, 24.6], [15.6, yC, 24.6], [15.6, yC, zC], 'ladrillo', LAD);

  // ridge caps
  caja(0.1, 21.0, R - 0.1, R + 0.1, zF - 0.12, zF + 0.12, 'liso', TEJA2);
  caja(xM - 0.12, xM + 0.12, R - 0.1, R + 0.1, zF, zB, 'liso', TEJA2);
  caja(0.1, 15.6, R - 0.1, R + 0.1, zB - 0.12, zB + 0.12, 'liso', TEJA2);

  // eaves
  const AL = 0x5b4034;
  caja(0.1, 21.0, E - 0.16, E, -0.4, 0.02, 'liso', AL);
  caja(0.1, 7.9, E - 0.16, E, 6.88, 7.3, 'liso', AL);
  caja(18.0, 21.0, E - 0.16, E, 6.88, 7.2, 'liso', AL);
  caja(7.6, 7.92, E - 0.16, E, 7.3, 24.6, 'liso', AL);
  caja(17.98, 18.3, E - 0.16, E, 7.2, 24.6, 'liso', AL);
  caja(0.1, 7.9, E - 0.16, E, 24.65, 24.97, 'liso', AL);
  caja(0.1, 15.6, E - 0.16, E, 31.28, 31.6, 'liso', AL);

  // ---------- windows: white, small panes, brick lintel and sill ----------
  const vent = (cara, c, y0, y1, p, w) => {
    const a0 = c - w / 2, a1 = c + w / 2;
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco: BLANCO, grosor: 0.08, saliente: 0.06, nx: w > 1.4 ? 4 : 2, ny: 3 });
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const q0 = Math.min(p, p + s * 0.1), q1 = Math.max(p, p + s * 0.1);
    const banda = (ya, yb, mat, col) => {
      if (cara === 'frente' || cara === 'fondo') caja(a0 - 0.12, a1 + 0.12, ya, yb, q0, q1, mat, col);
      else caja(q0, q1, ya, yb, a0 - 0.12, a1 + 0.12, mat, col);
    };
    banda(y0 - 0.1, y0, 'concreto', PIEDRA);
    banda(y1, y1 + 0.2, 'ladrillo', LAD2);
  };
  const fila = (cara, a0, a1, n, p, w, omite) => {
    const d = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const c = a0 + (i + 0.5) * d;
      if (i !== omite) vent(cara, c, 0.95, 2.5, p, w);
      vent(cara, c, 3.75, 5.25, p, w);
    }
  };

  // main facade: seven bays, entrance in the middle one
  fila('frente', 0.6, 20.5, 7, 0, 1.5, 3);
  const cx = 10.55;
  caja(cx - 0.95, cx + 0.95, 0, 2.6, -0.1, 0.02, 'liso', BLANCO);
  caja(cx - 0.8, cx - 0.02, 0.1, 2.1, -0.15, 0, 'liso', MADERA);
  caja(cx + 0.02, cx + 0.8, 0.1, 2.1, -0.15, 0, 'liso', MADERA);
  ventana('frente', cx - 0.8, cx + 0.8, 2.15, 2.52, -0.1, { vidrio: VID, marco: BLANCO, grosor: 0.05, nx: 4 });
  caja(cx - 1.3, cx + 1.3, 0, 0.12, -0.9, 0, 'concreto', PIEDRA);
  caja(cx - 1.25, cx + 1.25, 2.68, 2.8, -0.85, 0, 'liso', AL);
  cuad([cx - 1.3, 2.8, -0.9], [cx + 1.3, 2.8, -0.9], [cx + 1.3, 3.2, 0], [cx - 1.3, 3.2, 0], 'liso', TEJA);

  // gable ends of the front bar
  fila('izq', 0.4, 6.5, 2, 0.35, 1.2, -1);
  fila('der', 0.4, 6.5, 2, 20.75, 1.2, -1);
  // rear face of the front bar, beside the wing
  fila('fondo', 0.8, 7.4, 2, 6.9, 1.3, -1);
  vent('fondo', 19.4, 3.75, 5.25, 6.9, 1.2);
  vent('fondo', 19.4, 0.95, 2.5, 6.9, 1.2);

  // central wing
  fila('izq', 7.6, 24.2, 6, 7.9, 1.3, 2);
  fila('der', 7.6, 24.0, 6, 18.0, 1.3, 3);
  caja(7.8, 7.92, 0, 2.3, 13.7, 14.8, 'liso', MADERA);
  caja(17.98, 18.1, 0, 2.3, 16.6, 17.7, 'liso', MADERA);
  vent('fondo', 16.7, 3.75, 5.25, 24.3, 1.2);
  vent('fondo', 16.7, 0.95, 2.5, 24.3, 1.2);

  // rear bar
  fila('frente', 0.7, 7.5, 2, 24.95, 1.3, -1);
  fila('fondo', 0.6, 15.1, 5, 31.3, 1.4, 2);
  caja(7.3, 8.4, 0, 2.3, 31.28, 31.42, 'liso', MADERA);
  fila('izq', 25.2, 31.1, 2, 0.4, 1.2, -1);
  fila('der', 25.2, 31.1, 2, 15.3, 1.2, -1);
}
