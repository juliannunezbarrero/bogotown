export const medidas = { ancho: 24.6, fondo: 22.3, alto: 13.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xa95c42, L2 = 0x9c5039, L3 = 0xb4674b, SOF = 0xb9aa98, NEG = 0x2a2422;
  const CORT = 0xa9b3b6, OSC = 0x35424b, MED = 0x74838a;
  const H = 12.5, S = 3.5;
  const pisos = [[4.75, 6.35], [7.35, 8.95], [9.95, 11.55]];

  const vent = (cara, a0, a1, y0, y1, p, vidrio, nx) =>
    ventana(cara, a0, a1, y0, y1, p, {vidrio: vidrio, marco: NEG, grosor: 0.07, saliente: 0.05, nx: nx, ny: 1});

  // diamond security grille in front of a window
  const rombos = (cara, a0, a1, y0, y1, p) => {
    const q = cara === 'frente' ? p - 0.07 : p + 0.07;
    const pt = (a, y) => cara === 'frente' ? [a, y, q] : [q, y, a];
    const w = a1 - a0, h = y1 - y0, m = 1.25, paso = 0.42, t = 0.028;
    for (let c = -w * m + paso / 2; c < h - 0.05; c += paso) {
      const u0 = Math.max(0, -c / m), u1 = Math.min(w, (h - c) / m);
      if (u1 - u0 < 0.08) continue;
      const v0 = c + m * u0, v1 = c + m * u1;
      cuad(pt(a0 + u0, y0 + v0), pt(a0 + u1, y0 + v1), pt(a0 + u1, y0 + v1 - t), pt(a0 + u0, y0 + v0 - t), 'metal', NEG);
      cuad(pt(a1 - u0, y0 + v0), pt(a1 - u1, y0 + v1), pt(a1 - u1, y0 + v1 - t), pt(a1 - u0, y0 + v0 - t), 'metal', NEG);
    }
  };
  const sofito = (x0, x1, z0, z1, y) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', SOF);

  // ---------- MASSING ----------
  // Bay A (left end) with the slanted party wall
  caja(0.15, 3.4, 0, H, 0.6, 1.2, 'ladrillo', L);
  caja(2.6, 3.4, 0, H, 1.2, 22.1, 'ladrillo', L);
  cuad([0.15, 0, 1.2], [2.6, 0, 22.1], [2.6, H, 22.1], [0.15, H, 1.2], 'liso', 0xa14f3e);
  cuad([0.15, H, 1.2], [2.6, H, 1.2], [2.6, H, 22.1], [1.375, H, 11.65], 'concreto', 0x8d857b);
  // Bay B
  caja(3.4, 6.9, 0, H, 0.45, 22.1, 'ladrillo', L);
  // Bay C: cantilevered upper floors, recessed ground floor
  caja(6.9, 11.3, S, H, 1.2, 22.1, 'ladrillo', L);
  caja(6.9, 11.3, 0, S, 1.8, 22.1, 'ladrillo', L2);
  caja(8.3, 11.1, 0, S, 1.27, 1.8, 'ladrillo', L);
  sofito(6.9, 11.3, 1.2, 1.8, S - 0.01);
  // Core
  caja(11.3, 21.95, 0, H, 6.5, 22.1, 'ladrillo', L);
  // Staggered bays D1..D4 towards the corner
  const D = [[11.3, 14.9, 2.25], [14.9, 17.0, 2.45], [17.0, 18.85, 2.95]];
  for (const [x0, x1, z] of D) {
    caja(x0, x1, S, H, z, 6.5, 'ladrillo', L);
    sofito(x0, x1, z, 6.5, S - 0.01);
  }
  caja(18.85, 21.65, S, H, 3.55, 6.5, 'ladrillo', L);
  caja(21.65, 21.75, S, H, 3.72, 6.5, 'ladrillo', L3);
  caja(21.75, 21.85, S, H, 3.89, 6.5, 'ladrillo', L2);
  caja(21.85, 21.95, S, H, 4.06, 6.5, 'ladrillo', L);
  sofito(18.85, 21.65, 3.55, 6.5, S - 0.01);
  sofito(21.65, 21.95, 4.06, 6.5, S - 0.01);
  caja(11.3, 18.7, 0, S, 3.9, 6.5, 'ladrillo', L2);
  // Right street side: staggered bays
  caja(21.95, 22.9, S, H, 6.0, 10.8, 'ladrillo', L);
  sofito(21.95, 22.9, 6.0, 10.8, S - 0.01);
  caja(21.95, 22.5, 0, H, 10.8, 14.3, 'ladrillo', L);
  caja(21.95, 22.9, 0, H, 14.3, 14.5, 'ladrillo', L2);
  caja(21.95, 23.13, 0, H, 14.5, 14.7, 'ladrillo', L3);
  caja(21.95, 23.36, 0, H, 14.7, 14.9, 'ladrillo', L2);
  caja(21.95, 23.6, 0, H, 14.9, 18.4, 'ladrillo', L);
  caja(21.95, 23.3, 0, H, 18.4, 22.1, 'ladrillo', L);

  // ---------- MAIN FACADE ----------
  // projecting brick bands of bay A
  for (const [b0, b1] of [[3.45, 4.5], [6.45, 7.2], [9.05, 9.8]]) {
    caja(0.05, 3.4, b0, b1, 0.02, 0.6, 'ladrillo', L3);
    sofito(0.05, 3.4, 0.02, 0.6, b0 + 0.005);
  }
  pisos.forEach(([y0, y1], i) => {
    vent('frente', 0.75, 3.0, y0, y1, 0.6, CORT, 4);
    vent('frente', 3.85, 6.1, y0, y1, 0.45, i === 1 ? MED : CORT, 4);
    vent('frente', 7.15, 8.2, y0 + 0.05, y1, 1.2, i === 0 ? CORT : MED, 3);
    vent('frente', 8.5, 11.0, y0, y1, 1.2, CORT, 4);
    vent('frente', 12.9, 14.65, y0, y1, 2.25, i === 0 ? CORT : MED, 4);
    vent('frente', 15.15, 16.65, y0 + 0.2, y1, 2.45, 0x82908f, 3);
    vent('frente', 17.2, 18.65, y0, y1, 2.95, i === 0 ? CORT : MED, 3);
    vent('frente', 19.6, 21.55, y0, y1, 3.55, i === 2 ? OSC : MED, 3);
  });
  // ground floor
  vent('frente', 0.75, 3.0, 1.55, 3.2, 0.6, CORT, 4);
  rombos('frente', 0.75, 3.0, 1.55, 3.2, 0.6);
  vent('frente', 3.85, 6.1, 1.55, 3.3, 0.45, CORT, 4);
  rombos('frente', 3.85, 6.1, 1.55, 3.3, 0.45);
  vent('frente', 8.5, 10.95, 1.4, 3.42, 1.27, CORT, 4);
  rombos('frente', 8.5, 10.95, 1.4, 3.42, 1.27);
  vent('frente', 11.9, 13.7, 1.75, 3.35, 3.9, OSC, 3);
  vent('frente', 14.1, 15.5, 1.75, 3.35, 3.9, OSC, 3);
  vent('frente', 16.0, 16.9, 0.87, 3.35, 3.9, OSC, 1);
  vent('frente', 16.95, 18.55, 1.2, 3.35, 3.9, OSC, 3);
  rombos('frente', 16.95, 18.55, 1.2, 3.35, 3.9);
  // downpipes at the setbacks
  caja(6.92, 7.02, 0.85, H, 1.1, 1.2, 'metal', NEG);
  caja(11.32, 11.4, S, H, 2.17, 2.25, 'metal', NEG);
  caja(0.16, 0.24, 0.85, 3.45, 0.52, 0.6, 'metal', NEG);

  // red tiled terrace with basement vents
  const T = 0xa3452f, T2 = 0x7d4a3a;
  caja(0.05, 10.6, 0, 0.85, -0.7, 1.8, 'liso', T);
  techo(0.05, 10.6, -0.7, 0.45, 0.865, 'liso', T2);
  techo(6.9, 10.6, 0.45, 1.8, 0.865, 'liso', T2);
  for (let i = 0; i < 4; i++) {
    const x = 0.9 + i * 2.5;
    pano('frente', x, x + 1.7, 0.12, 0.5, -0.715, 'metal', 0x1d1a19);
    for (let k = 1; k < 8; k++) {
      const u = x + k * 1.7 / 8;
      pano('frente', u - 0.015, u + 0.015, 0.12, 0.5, -0.73, 'metal', 0x5a4a44);
    }
  }
  caja(11.85, 18.7, 0, 0.85, 2.58, 3.9, 'liso', T);
  techo(11.85, 18.7, 2.58, 3.9, 0.865, 'liso', T2);

  // entrance: steps, landing, corner pier, door, name
  for (let i = 0; i < 5; i++) {
    caja(18.86, 21.2, 0, 0.17 * (i + 1), 3.6 + 0.3 * i, 6.5, 'concreto', 0xa59d8e);
  }
  caja(21.2, 21.65, 0, S, 3.6, 4.2, 'ladrillo', L);
  caja(21.2, 21.9, 0, 0.95, 4.2, 6.5, 'ladrillo', L2);
  vent('frente', 18.95, 20.0, 0.87, 3.2, 6.5, OSC, 2);
  aviso('frente', 20.2, 21.6, 2.45, 2.85, 6.46, 'MAITE', {fondo: 0x9c5039, tinta: 0x2a2422});
  for (const x of [19.0, 20.1]) {
    caja(x, x + 0.05, 0, 1.07, 3.65, 3.7, 'metal', NEG);
    caja(x, x + 0.05, 0.8, 1.75, 4.95, 5.0, 'metal', NEG);
    inclinado(x, x + 0.05, 1.05, 3.65, 1.75, 5.0, 'metal', NEG);
    cuad([x, 1.0, 3.65], [x, 1.7, 5.0], [x, 1.75, 5.0], [x, 1.05, 3.65], 'metal', NEG);
  }
  // street name plate on the corner
  aviso('frente', 18.95, 19.5, 3.65, 3.95, 3.52, 'CALLE 142', {fondo: 0x1f5a45, tinta: 0xffffff});

  // ---------- RIGHT STREET FACADE ----------
  pisos.forEach(([y0, y1], i) => {
    vent('der', 6.55, 10.0, y0, y1, 22.9, i === 0 ? CORT : OSC, 5);
    vent('der', 10.9, 14.1, y0 - 0.1, y1 + 0.05, 22.5, i === 2 ? OSC : MED, 4);
    vent('der', 15.3, 17.9, y0, y1, 23.6, i === 2 ? OSC : CORT, 4);
    vent('der', 18.75, 21.3, y0, y1, 23.3, i === 2 ? OSC : CORT, 4);
  });
  for (const [b0, b1] of [[3.45, 4.5], [6.45, 7.2], [9.05, 9.8]]) {
    caja(23.3, 23.85, b0, b1, 18.4, 22.0, 'ladrillo', L3);
    sofito(23.3, 23.85, 18.4, 22.0, b0 + 0.005);
  }
  // recessed glazed ground floor under the first bay, planter and piers
  caja(21.95, 22.85, 0, 0.95, 6.0, 10.8, 'ladrillo', L2);
  caja(21.95, 22.85, 0.95, S, 6.0, 6.5, 'ladrillo', L);
  caja(21.95, 22.4, 0.95, S, 8.0, 8.4, 'ladrillo', L);
  techo(22.0, 22.75, 6.55, 10.75, 0.97, 'liso', 0x4d5a30);
  vent('der', 6.6, 7.9, 1.2, 3.4, 21.95, OSC, 2);
  vent('der', 8.5, 10.7, 1.2, 3.4, 21.95, OSC, 3);
  vent('der', 10.9, 14.1, 1.5, 3.25, 22.5, CORT, 5);
  rombos('der', 10.9, 14.1, 1.5, 3.25, 22.5);
  vent('der', 15.3, 17.9, 1.5, 3.2, 23.6, CORT, 4);
  rombos('der', 15.3, 17.9, 1.5, 2.3, 23.6);
  vent('der', 18.75, 21.3, 1.5, 3.2, 23.3, CORT, 4);
  rombos('der', 18.75, 21.3, 1.5, 3.2, 23.3);
  aviso('der', 12.5, 13.6, 2.35, 3.05, 22.59, 'SE VENDE', {fondo: 0xe8e4df, tinta: 0xc0392b});
  // garage opening
  pano('der', 11.6, 14.1, 0.02, 1.15, 22.52, 'metal', 0x2b2726);
  // downpipes
  caja(22.5, 22.6, 0, H, 14.2, 14.3, 'metal', NEG);
  caja(23.3, 23.4, 0, H, 22.0, 22.1, 'metal', NEG);

  // ---------- BACK ----------
  // mostly blank party wall, with small service windows
  for (const [y0, y1] of pisos) {
    vent('fondo', 8.0, 9.2, y0 + 0.4, y1, 22.1, MED, 2);
    vent('fondo', 14.0, 15.2, y0 + 0.4, y1, 22.1, MED, 2);
  }

  // ---------- ROOF ----------
  const G = 0x8d857b, yR = H + 0.02;
  techo(2.6, 6.65, 1.4, 21.85, yR, 'concreto', G);
  techo(6.65, 11.3, 1.45, 21.85, yR, 'concreto', G);
  techo(11.3, 14.65, 2.5, 21.85, yR, 'concreto', G);
  techo(14.65, 16.75, 2.7, 21.85, yR, 'concreto', G);
  techo(16.75, 18.85, 3.2, 21.85, yR, 'concreto', G);
  techo(18.85, 21.4, 3.8, 21.85, yR, 'concreto', G);
  techo(21.4, 22.25, 6.25, 21.85, yR, 'concreto', G);
  techo(22.25, 23.05, 15.15, 21.85, yR, 'concreto', G);
  // stair skylight, chimney hoods
  caja(11.6, 14.6, H, 13.2, 11.0, 14.0, 'ladrillo', L2);
  techo(11.5, 14.7, 10.9, 14.1, 13.22, 'metal', 0x6d7276);
  caja(22.0, 22.5, H, 12.85, 6.3, 6.8, 'metal', 0x2f3032);
  caja(22.1, 22.4, 12.85, 13.0, 6.4, 6.7, 'metal', 0x2f3032);
  caja(21.6, 22.4, H, 12.8, 13.3, 14.1, 'ladrillo', L2);
  caja(21.5, 22.45, 12.8, 12.95, 13.2, 14.2, 'metal', 0x2f3032);
  caja(4.6, 5.3, H, 13.0, 9.0, 9.7, 'ladrillo', L2);
}
