export const medidas = { ancho: 23.2, fondo: 16.8, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8654a, BR2 = 0x8f5039, BR3 = 0x9c5b42, NEG = 0x26241f, MET = 0x34332e;
  const GL = 0x3c444c, GD = 0x20242a, GC = 0x8d9296, ROOF = 0x77706a;
  const S = 3.2, H = 2.7, T = 11.3, PT = 11.7, W = 1.5;
  const F = [S, S + H, S + 2 * H];

  // box expressed in facade coordinates (a along the wall, p = depth plane)
  const B = (c, a0, a1, y0, y1, p0, p1, m, col) => {
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, p0, p1, m, col);
    else caja(p0, p1, y0, y1, a0, a1, m, col);
  };
  // window with brick soldier courses above and below
  const V = (c, a0, a1, y0, y1, p, o) => {
    const s = (c === 'frente' || c === 'izq') ? -1 : 1;
    const q = p + s * 0.05;
    B(c, a0 - 0.08, a1 + 0.08, y0 - 0.16, y0, Math.min(p, q), Math.max(p, q), 'ladrillo', BR2);
    pano(c, a0 - 0.08, a1 + 0.08, y1, y1 + 0.2, p + s * 0.015, 'ladrillo', BR2);
    ventana(c, a0, a1, y0, y1, p, Object.assign({ vidrio: GL, marco: NEG }, o || {}));
  };

  // ---------- MASSING ----------
  caja(W, 23.05, 0, T, W, 10.5, 'ladrillo', BR);
  caja(W, 9.0, 0, T, 10.5, 16.7, 'ladrillo', BR);
  caja(14.7, 23.05, 0, T, 10.5, 16.7, 'ladrillo', BR);
  // projecting corner volume over the ground floor
  caja(0.25, 6.3, S, PT, 0.25, 4.7, 'ladrillo', BR);
  // projecting brick strip at the rear of the left side
  caja(1.05, W, S, T + 0.1, 14.2, 16.7, 'ladrillo', BR);
  // soldier courses at the foot of the projecting volumes
  pano('frente', 0.25, 6.3, S, S + 0.24, 0.235, 'ladrillo', BR2);
  pano('izq', 0.25, 4.7, S, S + 0.24, 0.235, 'ladrillo', BR2);
  pano('izq', 14.2, 16.7, S, S + 0.24, 1.035, 'ladrillo', BR2);
  pano('frente', 0.25, 6.3, PT - 0.2, PT, 0.235, 'ladrillo', BR2);
  pano('izq', 0.25, 4.7, PT - 0.2, PT, 0.235, 'ladrillo', BR2);

  // ---------- ROOF AND PARAPETS ----------
  techo(W, 23.05, W, 10.5, T + 0.02, 'concreto', ROOF);
  techo(W, 9.0, 10.5, 16.7, T + 0.02, 'concreto', ROOF);
  techo(14.7, 23.05, 10.5, 16.7, T + 0.02, 'concreto', ROOF);
  techo(0.45, 6.1, 0.45, 4.7, PT + 0.02, 'concreto', ROOF);
  caja(6.3, 13.8, T - 0.25, PT, 1.2, W + 0.2, 'ladrillo', BR3);
  caja(17.6, 19.4, T - 0.25, PT, 1.2, W + 0.2, 'ladrillo', BR3);
  caja(13.8, 17.6, T, T + 0.3, W, W + 0.2, 'ladrillo', BR3);
  caja(19.4, 23.05, T, T + 0.3, W, W + 0.2, 'ladrillo', BR3);
  caja(1.25, W + 0.2, T - 0.25, T + 0.3, 4.7, 7.3, 'ladrillo', BR3);
  caja(W, W + 0.2, T, T + 0.3, 7.3, 14.2, 'ladrillo', BR3);
  caja(1.05, W + 0.2, T, T + 0.3, 14.2, 16.7, 'ladrillo', BR3);
  caja(22.85, 23.05, T, T + 0.3, W + 0.2, 16.7, 'ladrillo', BR3);
  caja(W + 0.2, 9.0, T, T + 0.3, 16.5, 16.7, 'ladrillo', BR3);
  caja(14.7, 22.85, T, T + 0.3, 16.5, 16.7, 'ladrillo', BR3);
  caja(8.8, 9.0, T, T + 0.3, 10.5, 16.5, 'ladrillo', BR3);
  caja(14.7, 14.9, T, T + 0.3, 10.5, 16.5, 'ladrillo', BR3);
  caja(8.8, 14.9, T, T + 0.3, 10.3, 10.5, 'ladrillo', BR3);

  // chimneys
  const chim = (x0, x1, z0, z1, y) => {
    caja(x0, x1, T - 0.1, y, z0, z1, 'ladrillo', BR3);
    caja(x0 - 0.04, x1 + 0.04, y - 0.18, y, z0 - 0.04, z1 + 0.04, 'ladrillo', BR2);
    pano('izq', z0 + 0.15, z1 - 0.15, y - 0.5, y - 0.22, x0 - 0.01, 'liso', 0x1c1a18);
  };
  chim(13.15, 13.8, 1.55, 2.3, 12.55);
  chim(1.55, 2.2, 14.2, 14.85, 12.5);
  chim(1.6, 2.4, 6.3, 7.3, 12.4);

  // ---------- GLASS BAYS ----------
  const bay = (c, a0, a1, e, ap) => {
    const m = (a0 + a1) / 2;
    const P = (a, y, p) => c === 'frente' ? [a, y, p] : [p, y, a];
    const L = [[a0, W], [a0, e], [m, ap], [a1, e], [a1, W]];
    const O = [[a0 - 0.03, W], [a0 - 0.03, e - 0.03], [m, ap - 0.04], [a1 + 0.03, e - 0.03], [a1 + 0.03, W]];
    const strip = (Q, y0, y1, mat, colf) => {
      for (let k = 0; k < 4; k++) {
        const u = Q[k], v = Q[k + 1];
        cuad(P(u[0], y0, u[1]), P(v[0], y0, v[1]), P(v[0], y1, v[1]), P(u[0], y1, u[1]), mat, colf(k));
      }
    };
    const top = T - 0.25;
    for (let f = 0; f < 3; f++) {
      const y = F[f], yt = f === 2 ? top : y + H;
      strip(L, y, y + 0.5, 'vidrio', () => GD);
      strip(L, y + 0.5, y + 1.12, 'vidrio', k => (k + f) % 2 ? 0x687078 : 0x505860);
      strip(L, y + 1.12, yt, 'vidrio', k => (k + f) % 3 === 0 ? 0x5d666e : GC);
      strip(O, y - (f ? 0.04 : 0), y + 0.07, 'metal', () => MET);
      strip(O, y + 1.08, y + 1.15, 'metal', () => MET);
    }
    strip(O, top - 0.04, top + 0.04, 'metal', () => MET);
    // vertical mullions
    for (let k = 1; k < 4; k++) {
      const a = L[k][0], p = L[k][1];
      B(c, a - 0.04, a + 0.04, S, top, p - 0.045, p + 0.05, 'metal', MET);
    }
    // slanted glass crown and lid
    const yc = T + 0.2, I = L.map((q, k) => [q[0], k > 0 && k < 4 ? q[1] + 0.3 : W]);
    for (let k = 0; k < 4; k++) {
      const u = L[k], v = L[k + 1], w = I[k + 1], t = I[k];
      cuad(P(u[0], top, u[1]), P(v[0], top, v[1]), P(w[0], yc, w[1]), P(t[0], yc, t[1]), 'vidrio', 0x3a444a);
    }
    cuad(P(a0, yc, W), P(a0, yc, e + 0.3), P(m, yc, ap + 0.3), P(m, yc, W), 'metal', MET);
    cuad(P(m, yc, W), P(m, yc, ap + 0.3), P(a1, yc, e + 0.3), P(a1, yc, W), 'metal', MET);
    // soffit
    cuad(P(a0, S, W), P(a0, S, e), P(m, S, ap), P(m, S, W), 'metal', NEG);
    cuad(P(m, S, W), P(m, S, ap), P(a1, S, e), P(a1, S, W), 'metal', NEG);
  };
  bay('frente', 13.8, 17.6, 1.02, 0.74);
  bay('frente', 19.4, 23.0, 1.04, 0.76);
  bay('izq', 7.3, 10.6, 0.95, 0.62);
  bay('izq', 11.15, 14.2, 0.95, 0.62);

  // ---------- MAIN FACADE, UPPER FLOORS ----------
  for (let f = 0; f < 3; f++) {
    const y = F[f], y0 = y + 0.95, y1 = y + 2.3;
    // corner volume: small window + large window with a narrow side pane
    V('frente', 0.95, 1.8, y0, y1 - 0.05, 0.25, { vidrio: 0x5a646c });
    V('frente', 2.4, 5.2, y0, y1, 0.25, { vidrio: 0x66727a });
    B('frente', 2.72, 2.79, y0, y1, 0.19, 0.25, 'metal', NEG);
    B('frente', 4.86, 4.93, y0, y1, 0.19, 0.25, 'metal', NEG);
    // long window: narrow / large / louvres / large / narrow
    V('frente', 7.6, 12.15, y0, y1, W, { vidrio: f === 2 ? 0x46505a : 0x737c82 });
    [7.92, 9.48, 10.12, 11.83].forEach(a => B('frente', a - 0.035, a + 0.035, y0, y1, W - 0.07, W, 'metal', NEG));
    B('frente', 9.68, 9.94, y0 + 0.05, y1 - 0.05, W - 0.06, W, 'metal', 0x55524b);
  }
  // service windows between the two bays
  V('frente', 18.05, 19.2, F[2] + 1.0, F[2] + 2.25, W, { nx: 2, vidrio: 0x66707a });
  for (let f = 0; f < 2; f++) {
    V('frente', 18.0, 19.2, F[f] + 1.6, F[f] + 2.2, W, { nx: 3, vidrio: GD });
    pano('frente', 18.5, 18.72, F[f] + 0.6, F[f] + 0.82, W - 0.015, 'liso', 0x2c211c);
  }
  // open hopper sashes
  inclinado(18.05, 18.55, F[1] + 1.75, W - 0.32, F[1] + 2.16, W - 0.05, 'vidrio', GD);
  inclinado(18.65, 19.15, F[1] + 1.75, W - 0.32, F[1] + 2.16, W - 0.05, 'vidrio', GD);
  pano('frente', 7.95, 8.12, F[2] + 0.38, F[2] + 0.55, W - 0.015, 'liso', 0x7a4030);
  // side casement open on the bay
  caja(13.72, 13.79, F[1] + 1.2, F[1] + 2.5, 1.05, W, 'metal', NEG);

  // ---------- MAIN FACADE, GROUND FLOOR ----------
  V('frente', 1.75, 2.4, 1.3, 2.85, W, { nx: 3, ny: 3, vidrio: GD });
  V('frente', 2.75, 4.25, 1.1, 2.85, W, { nx: 2, vidrio: GD });
  V('frente', 4.65, 6.2, 2.15, 2.9, W, { nx: 2, vidrio: GD });
  inclinado(4.72, 5.38, 2.4, W - 0.45, 2.85, W - 0.05, 'vidrio', 0x4a5054);
  inclinado(5.47, 6.13, 2.4, W - 0.45, 2.85, W - 0.05, 'vidrio', 0x4a5054);
  V('frente', 7.5, 9.7, 0.95, 2.85, W, { vidrio: GD });
  B('frente', 7.76, 7.82, 0.95, 2.85, W - 0.07, W, 'metal', NEG);
  B('frente', 9.32, 9.38, 0.95, 2.85, W - 0.07, W, 'metal', NEG);
  V('frente', 12.5, 13.3, 0.95, 2.85, W, { nx: 2, vidrio: GD });
  V('frente', 14.25, 15.1, 0.85, 2.85, W, { vidrio: GD });
  V('frente', 15.4, 16.35, 0.85, 2.85, W, { vidrio: GD });
  V('frente', 16.65, 17.55, 0.85, 2.85, W, { vidrio: GD });
  V('frente', 19.7, 21.0, 0.85, 2.85, W, { nx: 2, vidrio: GD });
  V('frente', 21.4, 22.7, 0.85, 2.85, W, { nx: 2, vidrio: GD });

  // entrance: brick jambs, timber door, steps, canopy
  caja(9.85, 10.15, 0, 2.95, 1.22, W, 'ladrillo', BR3);
  caja(12.1, 12.4, 0, 2.95, 1.22, W, 'ladrillo', BR3);
  caja(10.15, 12.1, 2.72, 2.95, 1.22, W, 'liso', 0x5a2f1c);
  caja(10.15, 12.1, 0, 0.45, 1.0, W, 'concreto', 0x9a9288);
  caja(10.15, 12.1, 0, 0.22, 0.7, 1.0, 'concreto', 0x9a9288);
  caja(10.15, 12.1, 0.45, 2.72, W - 0.08, W, 'liso', 0x7b4022);
  pano('frente', 11.5, 11.53, 0.45, 2.72, W - 0.09, 'liso', 0x3b1d10);
  pano('frente', 10.72, 10.95, 0.85, 2.5, W - 0.095, 'vidrio', 0x15171a);
  caja(11.33, 11.37, 1.05, 1.9, W - 0.15, W - 0.08, 'metal', 0xc8c4ba);
  pano('frente', 11.68, 11.85, 1.65, 2.2, W - 0.095, 'metal', 0x9a9a98);
  pano('frente', 11.6, 12.0, 1.0, 1.4, W - 0.095, 'liso', 0x552a17);
  aviso('frente', 10.95, 11.4, 2.76, 2.91, 1.2, '49-05', { fondo: 0x2b2a26, tinta: 0xd8d4c4 });
  inclinado(9.35, 12.65, 3.02, 0.5, 3.2, W, 'metal', 0x2c2b28);
  caja(9.35, 12.65, 2.95, 3.03, 0.48, 0.56, 'metal', NEG);
  [9.35, 12.59].forEach(x => {
    caja(x, x + 0.06, 2.97, 3.03, 0.5, W, 'metal', NEG);
    cuad([x + 0.03, 2.35, W], [x + 0.03, 2.45, W], [x + 0.03, 3.0, 0.65], [x + 0.03, 2.92, 0.6], 'metal', NEG);
  });
  // lettering on the brick
  aviso('frente', 8.2, 9.25, 3.66, 3.88, W - 0.02, 'TEMIS', { fondo: BR, tinta: 0x1d1a18 });
  aviso('frente', 7.9, 9.75, 3.46, 3.64, W - 0.02, 'CALLE 106 N° 49-05', { fondo: BR, tinta: 0x1d1a18 });

  // ---------- LEFT SIDE (SECOND STREET FACADE) ----------
  for (let f = 0; f < 3; f++) {
    const y = F[f];
    V('izq', 1.6, 4.3, y + 0.95, y + 2.3, 0.25, { vidrio: 0x353e48 });
    B('izq', 1.9, 1.97, y + 0.95, y + 2.3, 0.19, 0.25, 'metal', NEG);
    B('izq', 3.95, 4.02, y + 0.95, y + 2.3, 0.19, 0.25, 'metal', NEG);
    V('izq', 14.45, 15.6, y + 1.05, y + 2.2, 1.05, { vidrio: 0x858b8e });
    B('izq', 14.68, 14.74, y + 1.05, y + 2.2, 0.99, 1.05, 'metal', NEG);
  }
  for (let f = 0; f < 2; f++) {
    V('izq', 5.2, 6.9, F[f] + 1.65, F[f] + 2.25, W, { nx: 3, vidrio: GD });
    pano('izq', 6.1, 6.35, F[f] + 0.6, F[f] + 0.85, W - 0.015, 'liso', 0x4a2c22);
  }
  inclinadoIzq(5.25, 5.75, F[1] + 1.8);
  inclinadoIzq(5.85, 6.85, F[1] + 1.8);
  function inclinadoIzq(z0, z1, y) {
    cuad([W - 0.3, y, z0], [W - 0.3, y, z1], [W - 0.05, y + 0.4, z1], [W - 0.05, y + 0.4, z0], 'vidrio', GD);
  }
  // open casements beside the bays
  caja(1.0, W, F[0] + 1.2, F[0] + 2.5, 7.2, 7.26, 'metal', NEG);
  caja(1.0, W, F[2] + 1.0, F[2] + 2.3, 10.68, 10.74, 'metal', NEG);
  // ground floor
  V('izq', 1.75, 4.45, 1.1, 2.9, W, { nx: 3, vidrio: GD });
  V('izq', 7.35, 10.5, 1.1, 3.0, W, { nx: 4, ny: 3, vidrio: GD });
  V('izq', 11.25, 13.7, 0.9, 3.0, W, { nx: 7, ny: 3, vidrio: 0x4c4c4a });
  B('izq', 13.74, 14.2, 0.9, 3.0, W - 0.05, W, 'metal', NEG);
  V('izq', 14.7, 15.95, 1.5, 2.8, W, { nx: 2, vidrio: 0x5c6062 });
  // garage louvre at the foot of the wall
  pano('izq', 11.4, 16.6, 0, 0.55, W - 0.02, 'metal', 0x1c1b1a);
  for (let i = 0; i < 4; i++) B('izq', 11.4, 16.6, 0.06 + i * 0.13, 0.1 + i * 0.13, W - 0.06, W, 'metal', 0x3a3936);

  // ---------- DOWNPIPES AND FLUES ----------
  const flue = (x, z, y0, y1) => {
    caja(x, x + 0.14, y0, y1, z, z + 0.14, 'metal', NEG);
    caja(x - 0.06, x + 0.2, y1, y1 + 0.12, z - 0.06, z + 0.2, 'metal', NEG);
  };
  flue(6.31, 1.06, 3.1, 12.1);
  caja(6.31, 6.45, 3.1, 3.24, 1.06, W, 'metal', NEG);
  flue(17.66, 1.06, F[0] + 2.3, 12.4);
  flue(17.88, 1.06, F[1] + 2.35, 12.4);
  caja(17.62, 18.02, F[0] + 2.2, F[0] + 2.35, 1.06, W, 'metal', NEG);
  flue(1.1, 4.71, F[0] + 2.2, 12.2);
  caja(1.1, W, F[0] + 2.1, F[0] + 2.25, 4.71, 4.98, 'metal', NEG);
  // rainwater spouts
  [1.6, 4.6].forEach(x => caja(x, x + 0.1, 11.2, 11.3, 0.12, 0.25, 'metal', NEG));
  [8.0, 12.9].forEach(x => caja(x, x + 0.1, 11.35, 11.45, 1.08, 1.2, 'metal', NEG));
  caja(0.17, 0.25, 11.2, 11.3, 1.9, 2.0, 'metal', NEG);

  // ---------- BACK AND COURTYARD (inferred) ----------
  for (let f = 0; f < 4; f++) {
    const y = f === 0 ? 0.4 : F[f - 1];
    const o = { vidrio: 0x4c565e, nx: 2 };
    V('fondo', 2.6, 4.4, y + 0.95, y + 2.25, 16.7, o);
    V('fondo', 5.9, 7.7, y + 0.95, y + 2.25, 16.7, o);
    V('fondo', 16.0, 18.0, y + 0.95, y + 2.25, 16.7, o);
    V('fondo', 19.6, 21.6, y + 0.95, y + 2.25, 16.7, o);
    V('fondo', 10.7, 13.0, y + 0.95, y + 2.25, 10.5, { vidrio: 0x4c565e, nx: 3 });
    V('der', 12.4, 14.2, y + 0.95, y + 2.25, 9.0, o);
    V('izq', 12.4, 14.2, y + 0.95, y + 2.25, 14.7, o);
  }
  // slab lines on the blank party wall
  for (let f = 0; f < 3; f++) pano('der', W, 16.7, F[f] - 0.1, F[f] + 0.1, 23.065, 'concreto', 0x9a8c80);
  // stairwell skylight, set back on the roof
  caja(10.6, 13.0, T, 11.9, 6.0, 8.4, 'ladrillo', BR3);
  techo(10.7, 12.9, 6.1, 8.3, 11.92, 'vidrio', 0x65727a);
}
