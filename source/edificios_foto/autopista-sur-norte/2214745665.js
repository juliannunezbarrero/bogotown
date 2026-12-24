export const medidas = { ancho: 37.5, fondo: 19.1, alto: 12.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5a42, LADO = 0x84492f, VERDE = 0x46533f, VERDEO = 0x303b30;
  const GRIS = 0x8f8d85, MARCO = 0x2a2826, CONC = 0x8d8880;
  const VID = [0x56626b, 0xa9aaa5, 0x747d82];
  const B = 8.2; // top of the solid volumes, roofs start just above

  // Two parallel gabled slabs with a valley between them
  const pts = [[-1, 7.96], [5, 10], [9.5, 8.7], [14, 10], [20, 7.96]];
  const h = (z) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      if (z <= b[0]) return a[1] + (b[1] - a[1]) * (z - a[0]) / (b[0] - a[0]);
    }
    return 7.96;
  };
  const cortes = (z0, z1) => {
    const r = [z0];
    for (const c of [5, 9.5, 14]) if (c > z0 + 0.01 && c < z1 - 0.01) r.push(c);
    r.push(z1);
    return r;
  };

  // Brick volume with its sloped roof; vf / vb = eave overhang front / back
  const bloque = (x0, x1, z0, z1, vf, vb) => {
    caja(x0, x1, 0, B, z0, z1, 'ladrillo', LAD);
    pano('frente', x0, x1, B, h(z0), z0, 'ladrillo', LAD);
    pano('fondo', x0, x1, B, h(z1), z1, 'ladrillo', LAD);
    const c = cortes(z0, z1);
    for (let i = 0; i < c.length - 1; i++) {
      const a = c[i], b = c[i + 1];
      for (const x of [x0, x1]) {
        cuad([x, B, a], [x, B, b], [x, h(b), b], [x, h(a), a], 'ladrillo', LAD);
      }
      const ra = i === 0 ? a - vf : a;
      const rb = i === c.length - 2 ? b + vb : b;
      cuad([x0, h(ra) + 0.04, ra], [x1, h(ra) + 0.04, ra],
           [x1, h(rb) + 0.04, rb], [x0, h(rb) + 0.04, rb], 'liso', VERDE);
    }
    if (vf > 0) caja(x0, x1, h(z0 - vf) - 0.12, h(z0 - vf) + 0.04, z0 - vf, z0, 'liso', VERDEO);
    if (vb > 0) caja(x0, x1, h(z1 + vb) - 0.12, h(z1 + vb) + 0.04, z1, z1 + vb, 'liso', VERDEO);
  };

  // Raised brick gable edge with green flashing
  const hastial = (x0, x1, z0, z1) => {
    const e = 0.28, c = cortes(z0, z1);
    for (let i = 0; i < c.length - 1; i++) {
      const a = c[i], b = c[i + 1];
      for (const x of [x0, x1]) {
        cuad([x, h(a) - 0.05, a], [x, h(b) - 0.05, b], [x, h(b) + e, b], [x, h(a) + e, a], 'ladrillo', LADO);
      }
      cuad([x0, h(a) + e, a], [x1, h(a) + e, a], [x1, h(b) + e, b], [x0, h(b) + e, b], 'liso', VERDEO);
    }
    pano('frente', x0, x1, h(z0) - 0.05, h(z0) + e, z0, 'ladrillo', LADO);
    pano('fondo', x0, x1, h(z1) - 0.05, h(z1) + e, z1, 'ladrillo', LADO);
  };

  // ---------- Massing ----------
  bloque(0.1, 9.1, 0.1, 7.1, 0.25, 0);
  bloque(9.1, 14.8, 0.36, 7.1, 0.25, 0);
  bloque(14.8, 17.6, 1.9, 7.1, 0.25, 0);
  bloque(17.6, 23.6, 0.63, 7.1, 0.25, 0);
  bloque(23.6, 29.7, 0.92, 7.1, 0.25, 0);
  bloque(4.65, 29.7, 7.1, 11.95, 0, 0);
  bloque(29.7, 31.9, 6.6, 11.95, 0, 0);
  bloque(0.15, 7.5, 11.95, 18.2, 0, 0.25);
  bloque(7.5, 25.5, 11.95, 17.8, 0, 0.25);
  bloque(25.5, 36.25, 11.95, 18.2, 0, 0.25);

  hastial(0.1, 0.35, 0.1, 7.1);
  hastial(14.55, 14.8, 0.36, 5);
  hastial(17.6, 17.85, 0.63, 5);
  hastial(29.45, 29.7, 0.92, 7.1);
  hastial(31.65, 31.9, 6.6, 11.95);
  hastial(0.15, 0.4, 11.95, 18.2);
  hastial(36.0, 36.25, 11.95, 18.2);

  // ---------- Windows ----------
  const PISOS = [[0.7, 2.3], [3.5, 4.8], [6.0, 7.7]];
  let k = 0;
  const columna = (cara, a0, a1, p, panel) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    if (panel) pano(cara, a0, a1, 4.8, 6.0, p + s * 0.025, 'liso', GRIS);
    for (let i = 0; i < 3; i++) {
      const y = PISOS[i];
      ventana(cara, a0, a1, y[0], y[1], p, {
        vidrio: VID[(k + i * 2) % 3], marco: MARCO, nx: a1 - a0 > 1.2 ? 2 : 1, ny: 1
      });
      if (!panel || i === 0) {
        const q0 = Math.min(p, p + s * 0.08), q1 = Math.max(p, p + s * 0.08);
        if (cara === 'frente' || cara === 'fondo') {
          caja(a0 - 0.05, a1 + 0.05, y[0] - 0.1, y[0], q0, q1, 'ladrillo', LADO);
        }
      }
    }
    k++;
  };

  // Main facade
  columna('frente', 0.9, 2.6, 0.1, true);
  columna('frente', 3.7, 5.5, 0.1, false);
  columna('frente', 6.6, 8.4, 0.1, true);
  columna('frente', 9.8, 11.5, 0.36, false);
  columna('frente', 12.5, 14.2, 0.36, true);
  columna('frente', 18.2, 19.9, 0.63, true);
  columna('frente', 21.1, 22.9, 0.63, false);
  columna('frente', 24.3, 26.0, 0.92, false);
  columna('frente', 27.2, 28.9, 0.92, true);

  // Recessed stair bay: entrance and tall narrow windows
  ventana('frente', 15.4, 17.0, 0.1, 2.3, 1.9, { vidrio: 0x3f484d, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', 15.3, 15.9, 3.4, 7.6, 1.9, { vidrio: 0x56626b, marco: MARCO, nx: 1, ny: 3 });
  ventana('frente', 16.5, 17.1, 3.4, 7.6, 1.9, { vidrio: 0x56626b, marco: MARCO, nx: 1, ny: 3 });
  caja(14.8, 17.6, 2.55, 2.7, 0.75, 1.9, 'concreto', CONC);
  cuad([14.8, 2.72, 0.7], [17.6, 2.72, 0.7], [17.6, 3.2, 1.89], [14.8, 3.2, 1.89], 'liso', VERDE);
  caja(14.8, 17.6, 0, 0.1, 0.8, 1.9, 'concreto', CONC);

  // Right gable: narrow windows either side of the chimney breast
  for (const y of PISOS) {
    ventana('der', 1.7, 2.6, y[0], y[1], 29.7, { vidrio: 0x56626b, marco: MARCO });
    ventana('der', 4.8, 5.7, y[0], y[1], 29.7, { vidrio: 0x747d82, marco: MARCO });
  }
  // Right setbacks
  ventana('frente', 30.4, 31.4, 0.1, 2.3, 6.6, { vidrio: 0x3f484d, marco: MARCO });
  ventana('frente', 30.4, 31.4, 3.5, 4.8, 6.6, { vidrio: 0x747d82, marco: MARCO });
  ventana('frente', 30.4, 31.4, 6.0, 7.7, 6.6, { vidrio: 0x56626b, marco: MARCO });
  columna('der', 8.2, 10.0, 31.9, false);
  columna('frente', 33.2, 35.0, 11.95, true);
  columna('der', 13.2, 14.1, 36.25, false);
  columna('der', 16.0, 16.9, 36.25, false);

  // Left side and its light well
  columna('izq', 1.6, 2.5, 0.1, false);
  columna('izq', 4.8, 5.7, 0.1, false);
  columna('izq', 8.6, 10.4, 4.65, false);
  columna('izq', 13.4, 14.3, 0.15, false);
  columna('izq', 16.0, 16.9, 0.15, false);
  columna('frente', 1.6, 3.0, 11.95, false);
  columna('fondo', 1.6, 3.0, 7.1, false);

  // Back facade
  columna('fondo', 1.0, 2.7, 18.2, true);
  columna('fondo', 4.6, 6.3, 18.2, false);
  for (let i = 0; i < 6; i++) {
    const a = 8.3 + i * 2.9;
    columna('fondo', a, a + 1.7, 17.8, i % 2 === 0);
  }
  for (let i = 0; i < 3; i++) {
    const a = 26.4 + i * 3.4;
    columna('fondo', a, a + 1.7, 18.2, i % 2 === 0);
  }

  // ---------- Downpipes ----------
  const bajante = (x, z) => caja(x, x + 0.1, 0, B, z - 0.1, z, 'metal', VERDEO);
  bajante(6.0, 0.1);
  bajante(9.0, 0.1);
  bajante(12.0, 0.36);
  bajante(20.45, 0.63);
  bajante(23.5, 0.63);
  bajante(26.6, 0.92);
  caja(7.55, 7.65, 0, B, 17.8, 17.9, 'metal', VERDEO);
  caja(25.3, 25.4, 0, B, 17.8, 17.9, 'metal', VERDEO);

  // Concrete plinth on the front
  caja(0.1, 9.1, 0, 0.3, 0.04, 0.1, 'concreto', CONC);
  caja(9.1, 14.8, 0, 0.3, 0.3, 0.36, 'concreto', CONC);
  caja(17.6, 23.6, 0, 0.3, 0.57, 0.63, 'concreto', CONC);
  caja(23.6, 29.7, 0, 0.3, 0.86, 0.92, 'concreto', CONC);

  // ---------- Chimneys ----------
  const chimenea = (x0, x1, z0, z1, y1) => {
    caja(x0, x1, B, y1, z0, z1, 'ladrillo', LAD);
    caja(x0 - 0.06, x1 + 0.06, y1, y1 + 0.12, z0 - 0.06, z1 + 0.06, 'ladrillo', LADO);
    const m = (x0 + x1) / 2;
    for (const d of [-0.38, 0.1]) {
      pano('frente', m + d, m + d + 0.28, y1 - 0.4, y1 - 0.12, z0 - 0.02, 'liso', 0x1d1a18);
      pano('fondo', m + d, m + d + 0.28, y1 - 0.4, y1 - 0.12, z1 + 0.02, 'liso', 0x1d1a18);
    }
  };
  chimenea(4.0, 5.2, 4.4, 5.4, 11.1);
  chimenea(11.4, 12.6, 4.4, 5.4, 11.1);
  chimenea(20.6, 21.8, 4.4, 5.4, 11.1);
  chimenea(8.4, 9.6, 13.5, 14.5, 11.1);
  chimenea(19.0, 20.2, 13.5, 14.5, 11.1);
  chimenea(31.8, 33.0, 13.5, 14.5, 11.1);

  // Large chimney breast running the full height of the right gable
  caja(29.7, 30.12, 0, B, 3.1, 4.3, 'ladrillo', LAD);
  chimenea(29.1, 30.12, 3.1, 4.3, 11.4);
  // Antenna
  caja(29.55, 29.6, 11.5, 12.4, 3.65, 3.7, 'metal', 0x77797a);
  caja(29.3, 29.85, 12.1, 12.14, 3.65, 3.7, 'metal', 0x77797a);
}
