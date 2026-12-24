export const medidas = { ancho: 43.5, fondo: 92.1, alto: 16 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8603f, BR2 = 0x9c5738, CON = 0x9b9c97, SILL = 0x5c5a55, FR = 0x5f5340, NEGRO = 0x26262a;
  const GL = [0xa9b2ba, 0x7c8890, 0xc2c7cb, 0x66727b, 0x95a0a9];
  const HEAD = [4.0, 6.65, 9.3, 11.95]; // window heads of the 4 storeys

  // The building is orthogonal in a frame rotated along the oblique street facade:
  // a = along the facade, b = depth from it.
  const P = (a, b, y) => [5.9 + 0.96037 * a + 0.27872 * b, y, 7.4 - 0.27872 * a + 0.96037 * b];

  const bloque = (a0, a1, b0, b1, y0, y1, col = BR, mat = 'ladrillo', colT = 0x77716a, matT = 'concreto') => {
    cuad(P(a0, b0, y0), P(a1, b0, y0), P(a1, b0, y1), P(a0, b0, y1), mat, col);
    cuad(P(a1, b1, y0), P(a0, b1, y0), P(a0, b1, y1), P(a1, b1, y1), mat, col);
    cuad(P(a0, b1, y0), P(a0, b0, y0), P(a0, b0, y1), P(a0, b1, y1), mat, col);
    cuad(P(a1, b0, y0), P(a1, b1, y0), P(a1, b1, y1), P(a1, b0, y1), mat, col);
    cuad(P(a0, b0, y1), P(a1, b0, y1), P(a1, b1, y1), P(a0, b1, y1), matT, colT);
  };

  // Point on a wall: face f/b/l/r, plane p, position s, outward offset d
  const Q = (f, p, s, y, d) =>
    f === 'f' ? P(s, p - d, y) : f === 'b' ? P(s, p + d, y) :
    f === 'l' ? P(p - d, s, y) : P(p + d, s, y);

  const placa = (f, p, s0, s1, y0, y1, d, mat, col) => {
    const flip = f === 'l' || f === 'b';
    const i = flip ? s1 : s0, j = flip ? s0 : s1;
    cuad(Q(f, p, i, y0, d), Q(f, p, j, y0, d), Q(f, p, j, y1, d), Q(f, p, i, y1, d), mat, col);
  };

  // Box attached to a wall, between offsets d0 < d1
  const saliente = (f, p, s0, s1, y0, y1, d0, d1, col, mat, colT, matT) => {
    if (f === 'f') bloque(s0, s1, p - d1, p - d0, y0, y1, col, mat, colT, matT);
    else if (f === 'b') bloque(s0, s1, p + d0, p + d1, y0, y1, col, mat, colT, matT);
    else if (f === 'l') bloque(p - d1, p - d0, s0, s1, y0, y1, col, mat, colT, matT);
    else bloque(p + d0, p + d1, s0, s1, y0, y1, col, mat, colT, matT);
  };

  let cont = 0;
  const ven = (f, p, s0, s1, y0, y1, pesos, d = 0) => {
    placa(f, p, s0, s1, y0, y1, d + 0.04, 'metal', FR);
    let tot = 0;
    for (const w of pesos) tot += w;
    const m = 0.06, util = s1 - s0 - m * (pesos.length + 1);
    let s = s0 + m;
    for (const w of pesos) {
      const an = util * w / tot;
      placa(f, p, s, s + an, y0 + m, y1 - m, d + 0.08, 'vidrio', GL[(cont * 7 + (cont >> 2)) % 5]);
      s += an + m;
      cont++;
    }
    // projecting sill
    placa(f, p, s0 - 0.06, s1 + 0.06, y0 - 0.09, y0, d + 0.13, 'concreto', SILL);
    cuad(Q(f, p, s0 - 0.06, y0, d), Q(f, p, s1 + 0.06, y0, d),
         Q(f, p, s1 + 0.06, y0, d + 0.13), Q(f, p, s0 - 0.06, y0, d + 0.13), 'concreto', SILL);
  };

  // Typical facade: bay | strip windows | recessed centre | strip windows | bay
  const modulo = (f, p, s0, s1, wraps) => {
    const L = s1 - s0, k = L / 26.55;
    const B = 6.3 * k, S = 4.3 * k, C = L - 2 * (B + S);
    const at = (t, w, inv) => inv ? [s1 - t - w, s1 - t] : [s0 + t, s0 + t + w];
    for (const inv of [false, true]) {
      const [x0, x1] = at(0, B, inv);
      saliente(f, p, x0, x1, 0, 12.95, -3, 0);
      const [t0, t1] = at(B, S, inv);
      saliente(f, p, t0, t1, 0, 12.75, -3, -0.4);
      const [w0, w1] = at(0.02, B - 0.3, inv);
      const [v0, v1] = at(B + 0.15, 3.3 * k, inv);
      const [r0, r1] = at(B + S - 0.65, 0.24, inv);
      for (let j = 0; j < 4; j++) {
        const h = HEAD[j];
        ven(f, p, w0, w1, h - 1.6, h, j % 2 ? [1.2, 0.35, 2.3, 0.35, 1.1] : [1, 1.5, 1.5, 0.4]);
        ven(f, p, v0, v1, h - 0.85, h, [1, 1, 1, 1, 1], -0.4);
        if (j < 3) placa(f, p, r0, r1, h + 0.35, h + 0.6, -0.36, 'liso', 0x5a3527);
      }
      // concrete lintel over the top storey
      saliente(f, p, x0, x1, 11.97, 12.19, -0.1, 0.09, CON, 'concreto', CON);
      saliente(f, p, t0, t1, 11.97, 12.19, -0.5, -0.3, CON, 'concreto', CON);
      // black downpipe in the corner of the recess
      const [q0, q1] = at(B + S + 0.03, 0.2, inv);
      saliente(f, p, q0, q1, 0, inv ? 14.1 : 13.7, -1.05, -0.78, NEGRO, 'metal', NEGRO, 'metal');
    }
    // recessed centre: piers and spandrels in front of the glazing plane
    const c0 = s0 + B + S, c1 = c0 + C;
    const pl = 0.5, pm = 0.65, w = (C - 2 * pl - pm) / 2;
    saliente(f, p, c0, c0 + pl, 0, 12.6, -1.65, -1);
    saliente(f, p, c0 + pl + w, c0 + pl + w + pm, 0, 12.6, -1.65, -1);
    saliente(f, p, c1 - pl, c1, 0, 12.6, -1.65, -1);
    for (let i = 0; i < 2; i++) {
      const a0 = c0 + pl + i * (w + pm), a1 = a0 + w;
      for (let j = 0; j <= 4; j++) {
        const y0 = j === 0 ? 0 : HEAD[j - 1], y1 = j === 4 ? 12.6 : HEAD[j] - 1.55;
        saliente(f, p, a0, a1, y0, y1, -1.65, -1.02, BR, 'ladrillo', SILL);
        // soffit of the opening
        if (j > 0) cuad(Q(f, p, a0, y0, -1.65), Q(f, p, a1, y0, -1.65), Q(f, p, a1, y0, -1.02), Q(f, p, a0, y0, -1.02), 'ladrillo', BR2);
        if (j < 4) ven(f, p, a0 + 0.07, a1 - 0.07, HEAD[j] - 1.45, HEAD[j] - 0.02, [2, 1], -1.6);
      }
    }
    saliente(f, p, c0, c1, 11.98, 12.19, -1.1, -0.92, CON, 'concreto', CON);
    // corner windows returning round the ends
    for (const [g, q, u0, u1] of wraps)
      for (let j = 0; j < 4; j++) ven(g, q, u0, u1, HEAD[j] - 1.6, HEAD[j], u1 - u0 > 1.5 ? [1, 2] : [1]);
  };

  const hilera = (f, p, s0, s1, n, w, desde = 0) => {
    const paso = (s1 - s0) / n;
    for (let i = 0; i < n; i++) {
      const c = s0 + paso * (i + 0.5), an = i % 3 === 1 ? w * 0.6 : w;
      for (let j = desde; j < 4; j++) ven(f, p, c - an / 2, c + an / 2, HEAD[j] - 1.45, HEAD[j], an > 1.3 ? [2, 1] : [1]);
    }
  };

  // Low dark pitched roof set behind the parapets
  const cubierta = (a0, a1, b0, b1, y, h, r) => {
    const c = 0x5d4a43, A0 = a0 + r, A1 = a1 - r, B0 = b0 + r, B1 = b1 - r, Y = y + h;
    cuad(P(a0, b0, y), P(a1, b0, y), P(A1, B0, Y), P(A0, B0, Y), 'liso', c);
    cuad(P(a1, b1, y), P(a0, b1, y), P(A0, B1, Y), P(A1, B1, Y), 'liso', c);
    cuad(P(a0, b1, y), P(a0, b0, y), P(A0, B0, Y), P(A0, B1, Y), 'liso', c);
    cuad(P(a1, b0, y), P(a1, b1, y), P(A1, B1, Y), P(A1, B0, Y), 'liso', c);
    cuad(P(A0, B0, Y), P(A1, B0, Y), P(A1, B1, Y), P(A0, B1, Y), 'liso', c);
  };

  // Brick parapet with a sloping top
  const pretil = (a0, a1, b0, b1, y, ya, yb) => {
    cuad(P(a0, b0, y), P(a1, b0, y), P(a1, b0, yb), P(a0, b0, ya), 'ladrillo', BR);
    cuad(P(a1, b1, y), P(a0, b1, y), P(a0, b1, ya), P(a1, b1, yb), 'ladrillo', BR);
    cuad(P(a0, b1, y), P(a0, b0, y), P(a0, b0, ya), P(a0, b1, ya), 'ladrillo', BR);
    cuad(P(a1, b0, y), P(a1, b1, y), P(a1, b1, yb), P(a1, b0, yb), 'ladrillo', BR);
    cuad(P(a0, b0, ya), P(a1, b0, yb), P(a1, b1, yb), P(a0, b1, ya), 'liso', 0x5d4a43);
  };

  const chimenea = (a0, a1, b0, b1, y) => {
    bloque(a0, a1, b0, b1, 12, y, BR2, 'ladrillo', 0x4a3a34);
  };

  // ---------- Main volumes ----------
  bloque(0.05, 26.5, 1.6, 12.1, 0, 12.5);        // street bar
  bloque(-4.95, 4.7, 7.35, 33.35, 0, 12.5);      // left wing
  bloque(0, 11, 33.2, 61.5, 0, 12.4);            // middle link
  bloque(3.7, 14.25, 49.75, 76.15, 0, 12.5);     // right rear wing
  bloque(-17.35, 8.75, 71.9, 81.5, 0, 12.5);     // rear bar
  bloque(-21.2, -17.2, 70.1, 74.8, 0, 12.7);     // rear left end

  // ---------- Repeated facades ----------
  modulo('f', 0, 0, 26.55, [['l', 0, 0.02, 1.4], ['r', 26.55, 0.02, 1.4]]);
  modulo('l', -6.55, 7.3, 33.4, [['f', 7.3, -6.53, -4.65], ['b', 33.4, -6.53, -4.65]]);
  modulo('r', 15.85, 49.7, 76.2, [['f', 49.7, 13.95, 15.83], ['b', 76.2, 13.95, 15.83]]);
  modulo('b', 83.1, -17.4, 8.8, [['l', -17.4, 81.2, 83.08], ['r', 8.8, 81.2, 83.08]]);

  // ---------- Left end: stepped gable with chimneys ----------
  bloque(-1.6, 0.06, 5.2, 7.5, 0, 13.3);
  for (let j = 0; j < 4; j++) {
    const h = HEAD[j];
    ven('f', 5.2, -1.58, -0.1, h - 1.5, h, [1, 1.6]);
    ven('l', -1.6, 5.22, 6.3, h - 1.5, h, [1]);
    ven('f', 7.35, -3.5, -1.85, h - 1.35, h, [1, 1]);
  }
  pretil(-6.5, 0.1, 7.28, 12, 12.4, 12.96, 13.8);
  chimenea(0.02, 0.95, 3.3, 4.7, 15.3);
  chimenea(-3.3, -2.2, 7.25, 8.1, 14.9);

  // ---------- Right end: stepped volumes ----------
  bloque(26.4, 30.1, 8.5, 15.5, 0, 12.7);
  bloque(30.0, 32.3, 13.6, 16.5, 0, 12.9);
  for (let j = 0; j < 4; j++) {
    const h = HEAD[j];
    ven('r', 26.55, 2.9 - 0.1, 2.98, h - 1.5, h, [1]);
    ven('r', 26.5, 3.6, 5.2, h - 1.5, h, [1, 1.5]);
    if (j > 0) ven('f', 8.5, 28.1, 30.08, h - 1.5, h, [1, 2]);
    ven('r', 30.1, 8.52, 9.6, h - 1.5, h, [1]);
    ven('r', 30.1, 10.4, 11.8, h - 1.5, h, [1, 1]);
    ven('r', 30.1, 12.5, 13.0, h - 1.5, h - 0.1, [1]);
    ven('f', 13.6, 30.7, 32.28, h - 1.5, h, [2, 1]);
    ven('r', 32.3, 13.62, 14.7, h - 1.5, h, [1]);
  }
  pretil(26.45, 30.08, 8.52, 15.4, 12.6, 13.7, 12.9);
  // raised attic and its chimney
  bloque(20.6, 26.4, 1.8, 8.6, 12.3, 14.7);
  ven('f', 1.8, 21.2, 25.2, 13.3, 14.2, [1, 1, 1, 1]);
  ven('r', 26.4, 5.8, 7.8, 13.2, 14.2, [1, 1]);
  chimenea(25.55, 26.45, 3.9, 5.2, 16);

  // ---------- Entrance pavilion ----------
  caja(32.0, 35.6, 0, 3.95, 5.2, 8.0, 'ladrillo', BR);
  caja(32.9, 35.6, 2.72, 2.98, 4.95, 5.3, 'concreto', 0xb3aea4);
  ventana('frente', 33.2, 35.3, 0.05, 2.65, 5.2, { vidrio: 0x3a4248, marco: NEGRO, nx: 3, ny: 1 });
  aviso('frente', 33.1, 35.45, 3.15, 3.75, 5.17, 'Santacoloma', { fondo: BR, tinta: 0x2b1d18 });

  // ---------- Courtyard and rear faces ----------
  hilera('b', 12.1, 5.2, 26.2, 6, 1.9);
  hilera('r', 4.7, 12.8, 33.0, 6, 1.9);
  hilera('l', 0, 34.4, 61, 7, 1.9);
  hilera('r', 11, 34, 49.4, 4, 1.9);
  hilera('l', 3.7, 62, 71.6, 3, 1.8);
  hilera('f', 71.9, -16.8, 3.2, 5, 1.9);
  hilera('b', 15.5, 26.9, 29.8, 1, 1.6);
  hilera('f', 70.1, -20.9, -17.5, 1, 1.8);
  hilera('l', -21.2, 70.5, 74.4, 1, 1.8);

  // ---------- Roofs ----------
  cubierta(3.2, 20.4, 3.2, 11.7, 12.5, 1.0, 3.2);
  cubierta(-3.4, 4.3, 12.2, 32.6, 12.5, 1.0, 3);
  cubierta(0.5, 10.5, 34.2, 49.5, 12.4, 1.0, 3.6);
  cubierta(4.2, 12.6, 50.4, 71.2, 12.5, 1.0, 3.4);
  cubierta(-16.6, 8, 72.4, 80, 12.5, 1.0, 3);
  chimenea(14.6, 15.6, 53.2, 54.4, 15);
  chimenea(14.6, 15.6, 71.4, 72.6, 15);
  chimenea(-14, -12.8, 81.4, 82.4, 15);
  chimenea(4.4, 5.6, 81.4, 82.4, 15);
  chimenea(-6.3, -5.3, 28.6, 29.8, 15);
}
