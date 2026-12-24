export const medidas = { ancho: 84.1, fondo: 57.6, alto: 13 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb08662, BR2 = 0x9c7555, GR = 0x8e979f, GR2 = 0x747d85, DK = 0x342b29;
  const GL = 0x4a565e, MF = 0x2b2c2e, RF = 0x85817a, CAP = 0x8f6d52, MET = 0x3a2a27;
  const W = 1.2;      // main wall plane (balconies and entrance project in front)
  const G = 1.9;      // recessed ground floor
  const S = 2.7;      // underside of the upper floors
  const R = 10.1;     // roof level
  const T = 10.6;     // parapet top
  const op = { vidrio: GL, marco: MF };

  // ---------- MASSING ----------
  // front bar
  caja(9.3, 62, 0, S, G, 18.6, 'ladrillo', BR2);
  caja(9.3, 62, S, R, W, 18.6, 'ladrillo', BR);
  caja(7, 9.3, 0, R, 3.5, 18.6, 'ladrillo', BR);
  // right block
  caja(62, 75.2, 0, S, G, 50.5, 'ladrillo', BR2);
  caja(62, 75.2, S, R, W, 50.5, 'ladrillo', BR);
  caja(75.2, 77.5, 0, R, 3.5, 50.5, 'ladrillo', BR);
  // back bar
  caja(2.7, 41, 0, R, 43.3, 55.7, 'ladrillo', BR);
  caja(41, 62, 0, R, 40.8, 50.5, 'ladrillo', BR);
  // soffit of the overhang
  cuad([9.3, S, W], [75.2, S, W], [75.2, S, G], [9.3, S, G], 'concreto', 0x6b625a);

  // roofs
  techo(9.3, 62, W, 18.6, R + 0.02, 'concreto', RF);
  techo(7, 9.3, 3.5, 18.6, R + 0.02, 'concreto', RF);
  techo(62, 75.2, W, 50.5, R + 0.02, 'concreto', RF);
  techo(75.2, 77.5, 3.5, 50.5, R + 0.02, 'concreto', RF);
  techo(2.7, 41, 43.3, 55.7, R + 0.02, 'concreto', RF);
  techo(41, 62, 40.8, 50.5, R + 0.02, 'concreto', RF);

  // parapets
  const par = (x0, x1, z0, z1) => caja(x0, x1, R, T, z0, z1, 'ladrillo', BR);
  par(9.3, 75.2, W, W + 0.3);
  par(7, 7.3, 3.5, 18.6);
  par(7.3, 62, 18.3, 18.6);
  par(62, 62.3, 18.3, 40.8);
  par(41, 62.3, 40.8, 41.1);
  par(41, 41.3, 41.1, 43.3);
  par(2.7, 41.3, 43.3, 43.6);
  par(2.7, 3, 43.6, 55.7);
  par(3, 41, 55.4, 55.7);
  par(40.7, 41, 50.5, 55.4);
  par(41, 77.5, 50.2, 50.5);
  par(77.2, 77.5, 3.5, 6.2);

  // ---------- CHAMFERED GREY CORNERS ----------
  const chaflan = (xa, za, xb, zb, xc) => {
    // (xa,za) on the front plane, (xb,zb) on the side
    const q = (t, y, o) => {
      const dx = xb - xa, dz = zb - za, L = Math.sqrt(dx * dx + dz * dz);
      const s = dx < 0 ? -1 : 1;
      return [xa + dx * t + s * dz / L * o, y, za + dz * t - Math.abs(dx) / L * o];
    };
    const p = (t0, t1, y0, y1, o, m, c) =>
      cuad(q(t0, y0, o), q(t1, y0, o), q(t1, y1, o), q(t0, y1, o), m, c);
    p(0, 1, S, 10, 0, 'liso', GR);
    p(0, 1, 10, T, 0, 'ladrillo', BR);
    cuad([xa, S, za], [xb, S, zb], [xa, S, zb], [xa, S, (za + zb) / 2], 'liso', GR2);
    cuad([xa, R, za], [xb, R, zb], [xa, R, zb], [xa, R, (za + zb) / 2], 'concreto', RF);
    [4.5, 6.2, 7.9].forEach(y => p(0, 1, y, y + 0.04, 0.015, 'liso', GR2));
    [[3.85, 5.5], [6.9, 8.5]].forEach(h => {
      p(0.32, 0.68, h[0] - 0.07, h[1] + 0.07, 0.025, 'metal', MF);
      p(0.35, 0.65, h[0], h[1], 0.045, 'vidrio', GL);
    });
  };
  chaflan(9.3, W, 7, 3.5);
  chaflan(75.2, W, 77.5, 3.5);

  // grey panelled ends on the front plane
  const gris = (x0, x1, w0, w1) => {
    caja(x0, x1, S, 10, W - 0.06, W, 'liso', GR);
    [4.5, 6.2, 7.9].forEach(y => pano('frente', x0, x1, y, y + 0.04, W - 0.07, 'liso', GR2));
    ventana('frente', w0, w1, 3.85, 5.5, W - 0.06, { vidrio: GL, marco: MF, nx: 2 });
    ventana('frente', w0, w1, 6.9, 8.5, W - 0.06, { vidrio: GL, marco: MF, nx: 2 });
  };
  gris(9.3, 13.3, 11.4, 12.7);
  gris(72.2, 75.2, 73, 74.5);

  // ---------- WINDOW COLUMNS (window / grey panel / window) ----------
  const columna = (cara, a0, a1, p) => {
    const f = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    ventana(cara, a0, a1, 3.85, 5.5, p, { vidrio: GL, marco: MF, nx: 2 });
    pano(cara, a0, a1, 5.5, 6.9, p + f * 0.03, 'liso', GR);
    ventana(cara, a0, a1, 6.9, 8.5, p, { vidrio: GL, marco: MF, nx: 2 });
  };
  [[13.8, 14.8], [24.9, 26.1], [32.9, 34.2], [35.8, 37.1], [38.6, 39.9],
   [47.6, 48.9], [50.4, 51.7], [53.2, 54.5],
   [60.8, 62], [63.1, 64.3], [65.4, 66.6], [67.7, 68.9]]
    .forEach(c => columna('frente', c[0], c[1], W));

  // ---------- BALCONIES ----------
  const balcon = (x0, x1, puertas) => {
    caja(x0, x1, 9.0, 9.35, 0.15, W, 'metal', DK);
    cuad([x0, 9.0, 0.15], [x1, 9.0, 0.15], [x1, 9.0, W], [x0, 9.0, W], 'liso', DK);
    [2.85, 5.95].forEach(y => {
      caja(x0, x1, y, y + 0.42, 0.15, W, 'metal', DK);
      cuad([x0, y, 0.15], [x1, y, 0.15], [x1, y, W], [x0, y, W], 'liso', DK);
      const b = y + 0.42;
      baranda('frente', x0 + 0.05, x1 - 0.05, b, 0.2, { alto: 0.95, color: DK, cada: 0.45 });
      baranda('izq', 0.2, W, b, x0 + 0.05, { alto: 0.95, color: DK, cada: 0.45 });
      baranda('der', 0.2, W, b, x1 - 0.05, { alto: 0.95, color: DK, cada: 0.45 });
      puertas.forEach(d =>
        ventana('frente', d[0], d[1], b + 0.05, b + 2.2, W, { vidrio: GL, marco: MF, nx: 2 }));
    });
  };
  balcon(15.3, 22.7, [[15.8, 17], [17.7, 18.7], [19.6, 20.8], [21.3, 22.3]]);
  balcon(28.3, 32.1, [[28.7, 29.9], [30.6, 31.7]]);
  balcon(56, 60, [[56.4, 57.7], [58.4, 59.5]]);
  balcon(69.6, 72.1, [[70.1, 71.6]]);

  // ---------- GROUND FLOOR ----------
  [[10, 12.6], [14, 16.4], [17.4, 19.8], [20.8, 23.2], [24.4, 26.8], [28.4, 31.6],
   [33, 35.4], [36.6, 39.6], [47.4, 49.8], [51, 54.4], [56, 59.6], [61, 63.4],
   [64.6, 67], [68.2, 70.6], [71.8, 74.4]]
    .forEach(v => ventana('frente', v[0], v[1], 0.8, 2.35, G, { vidrio: GL, marco: MF, nx: 3 }));

  // ---------- ENTRANCE BODY WITH SIGN ----------
  const E = 0.3;
  caja(41, 45.8, 0, 10.8, E, 3, 'ladrillo', BR);
  techo(41, 45.8, E, 3, 10.82, 'concreto', CAP);
  caja(41.25, 45.7, 8.95, 10.6, E - 0.15, E, 'liso', 0x5e4839);
  aviso('frente', 41.7, 45.3, 9.6, 10.45, E - 0.17, 'Habitel', { fondo: 0x5e4839, tinta: 0x2540c0 });
  aviso('frente', 43.4, 45.3, 9.1, 9.55, E - 0.17, 'PRIME', { fondo: 0x5e4839, tinta: 0xb9b4ac });
  ventana('frente', 42, 44.9, 6.9, 8.6, E, { vidrio: GL, marco: MF, nx: 4 });
  ventana('frente', 42, 44.9, 3.85, 5.5, E, { vidrio: GL, marco: MF, nx: 4 });
  ventana('frente', 41.8, 45, 0.05, 2.5, E, { vidrio: GL, marco: MF, nx: 4 });
  caja(41.2, 45.6, 2.75, 3.0, 0.02, E, 'metal', DK);

  // tower behind the entrance
  caja(44.6, 49, R, 12.9, 5, 10.5, 'ladrillo', BR);
  techo(44.5, 49.1, 4.9, 10.6, 12.95, 'concreto', CAP);
  // rooftop plant
  caja(66, 71, R, 11.7, 24, 30, 'ladrillo', BR2);
  caja(18, 21, R, 11.3, 9, 12, 'metal', 0x9a9c9c);
  caja(20, 24, R, 11.6, 48, 52, 'ladrillo', BR2);

  // ---------- RIGHT OBLIQUE WING ----------
  const A = [83.7, 6.2], B = [77.55, 49];
  pano('frente', 77.5, 83.7, 0, T, 6.2, 'ladrillo', BR);
  cuad([A[0], 0, A[1]], [B[0], 0, B[1]], [B[0], T, B[1]], [A[0], T, A[1]], 'ladrillo', BR);
  cuad([77.4, R + 0.03, 6.2], [A[0], R + 0.03, A[1]], [B[0], R + 0.03, B[1]], [77.4, R + 0.03, 49], 'concreto', RF);
  columna('frente', 78.6, 79.9, 6.2);
  columna('frente', 81.3, 82.6, 6.2);
  ventana('frente', 78.6, 82.6, 0.8, 2.35, 6.2, { vidrio: GL, marco: MF, nx: 4 });
  const ob = (t0, t1, y0, y1, o, m, c) => {
    const P = (t, y) => [A[0] + (B[0] - A[0]) * t + o, y, A[1] + (B[1] - A[1]) * t];
    cuad(P(t0, y0), P(t1, y0), P(t1, y1), P(t0, y1), m, c);
  };
  for (let i = 0; i < 11; i++) {
    const t = 0.05 + i * 0.085, u = t + 0.032;
    ob(t, u, 5.5, 6.9, 0.03, 'liso', GR);
    [[0.8, 2.35], [3.85, 5.5], [6.9, 8.5]].forEach(h => {
      ob(t - 0.002, u + 0.002, h[0] - 0.07, h[1] + 0.07, 0.04, 'metal', MF);
      ob(t, u, h[0], h[1], 0.06, 'vidrio', GL);
    });
  }

  // ---------- SIDES, COURTYARD AND BACK ----------
  const serie = (cara, a0, a1, p, n) => {
    const m = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const c = a0 + m * (i + 0.5);
      columna(cara, c - 0.65, c + 0.65, p);
      ventana(cara, c - 0.65, c + 0.65, 0.8, 2.35, p, op);
    }
  };
  // left side of the front bar: mostly blank brick, narrow windows by the stair
  [[3.85, 5.5], [6.9, 8.5]].forEach(h => {
    ventana('izq', 6.2, 7.1, h[0], h[1], 7, op);
    ventana('izq', 11.2, 12.1, h[0], h[1], 7, op);
  });
  serie('fondo', 9, 61, 18.6, 14);
  serie('izq', 20, 39.5, 62, 5);
  serie('frente', 4, 40, 43.3, 10);
  serie('frente', 42, 61, 40.8, 5);
  serie('izq', 45, 54.5, 2.7, 2);
  serie('fondo', 4, 40, 55.7, 10);
  serie('fondo', 42, 77, 50.5, 9);

  // ---------- EXTERIOR METAL STAIR (left side) ----------
  const x0 = 4.9, xm = 5.95, x1 = 7, z0 = 15.4, z1 = 18.5;
  [[x0, z0], [x0, z1 - 0.12]].forEach(p =>
    caja(p[0], p[0] + 0.12, 0, 7.3, p[1], p[1] + 0.12, 'metal', MET));
  [3.1, 6.2].forEach(y => {
    const b = y - 3.1;
    // landing at floor level and intermediate landing
    caja(x0, x1, y - 0.12, y, z0, z0 + 0.8, 'metal', MET);
    caja(x0, x1, b + 1.43, b + 1.55, z1 - 0.7, z1, 'metal', MET);
    // two flights
    cuad([x0, b, z0 + 0.8], [xm, b, z0 + 0.8], [xm, b + 1.55, z1 - 0.7], [x0, b + 1.55, z1 - 0.7], 'metal', MET);
    cuad([xm, b + 1.55, z1 - 0.7], [x1, b + 1.55, z1 - 0.7], [x1, y, z0 + 0.8], [xm, y, z0 + 0.8], 'metal', MET);
    // stringer / handrail of the outer flight
    cuad([x0, b + 0.85, z0 + 0.8], [x0, b + 0.95, z0 + 0.8], [x0, b + 2.5, z1 - 0.7], [x0, b + 2.4, z1 - 0.7], 'metal', MET);
    baranda('izq', z0, z0 + 0.8, y, x0 + 0.05, { alto: 1, color: MET, cada: 0.25 });
    baranda('frente', x0, x1, y, z0 + 0.05, { alto: 1, color: MET, cada: 0.25 });
    baranda('izq', z1 - 0.7, z1, b + 1.55, x0 + 0.05, { alto: 1, color: MET, cada: 0.25 });
    baranda('fondo', x0, x1, b + 1.55, z1 - 0.05, { alto: 1, color: MET, cada: 0.25 });
    ventana('izq', z0 + 0.05, z0 + 0.75, y + 0.02, y + 2.1, x1, op);
  });
}
