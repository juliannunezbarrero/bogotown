export const medidas = { ancho: 21.8, fondo: 39.3, alto: 11.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb3a184, BLANCO = 0xe6e7e8, CONC = 0x9c9180, MARCO = 0x3a2a24;
  const VID = 0x46525a, NEGRO = 0x1c1c1d, PUERTA = 0xe9ebee, LOSA = 0x8d877c, TECHO = 0x85837e;

  // ---- helpers for oblique geometry (plan points are [x, z]) ----
  const v = (p, y) => [p[0], y, p[1]];
  const tapa = (pts, y, mat, col) => {
    for (let i = 1; i < pts.length - 1; i++) {
      const a = pts[0], b = pts[i], c = pts[i + 1];
      const m = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2];
      cuad(v(a, y), v(b, y), v(m, y), v(c, y), mat, col);
    }
  };
  const prisma = (pts, y0, y1, mat, col, colTop) => {
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      cuad(v(a, y0), v(b, y0), v(b, y1), v(a, y1), mat, col);
    }
    tapa(pts, y1, mat, colTop === undefined ? col : colTop);
    if (y0 > 0) tapa(pts, y0, mat, col);
  };
  // point at s metres along P->Q, d metres outward (towards the street)
  const punto = (P, Q, s, d) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], l = Math.sqrt(dx * dx + dz * dz);
    return [P[0] + dx / l * s + dz / l * d, P[1] + dz / l * s - dx / l * d];
  };
  const largo = (P, Q) => Math.sqrt((Q[0] - P[0]) * (Q[0] - P[0]) + (Q[1] - P[1]) * (Q[1] - P[1]));
  const obox = (P, Q, s0, s1, y0, y1, d0, d1, mat, col) => {
    prisma([punto(P, Q, s0, d1), punto(P, Q, s1, d1), punto(P, Q, s1, d0), punto(P, Q, s0, d0)], y0, y1, mat, col);
  };
  const vob = (P, Q, s0, s1, y0, y1, nx) => {
    const g = 0.08;
    const a = punto(P, Q, s0, 0.025), b = punto(P, Q, s1, 0.025);
    cuad(v(a, y0), v(b, y0), v(b, y1), v(a, y1), 'vidrio', VID);
    obox(P, Q, s0, s1, y0, y0 + g, -0.04, 0.08, 'liso', MARCO);
    obox(P, Q, s0, s1, y1 - g, y1, -0.04, 0.08, 'liso', MARCO);
    for (let i = 0; i <= nx; i++) {
      const s = s0 + (s1 - s0 - g) * i / nx;
      obox(P, Q, s, s + g, y0 + g, y1 - g, -0.04, 0.07, 'liso', MARCO);
    }
  };
  // white double garage door with ribs and black ventilation slots
  const garaje = (P, Q, s0, s1, h) => {
    obox(P, Q, s0, s1, 0, h, -0.05, 0.02, 'liso', PUERTA);
    obox(P, Q, s0, s1, h - 0.13, h, -0.05, 0.09, 'liso', PUERTA);
    obox(P, Q, s0, s0 + 0.12, 0, h - 0.13, -0.05, 0.09, 'liso', PUERTA);
    obox(P, Q, s1 - 0.12, s1, 0, h - 0.13, -0.05, 0.09, 'liso', PUERTA);
    const m = (s0 + s1) / 2;
    obox(P, Q, m - 0.08, m + 0.08, 0, h - 0.13, -0.05, 0.08, 'liso', PUERTA);
    for (let k = 0; k < 2; k++) {
      const a = k ? m + 0.12 : s0 + 0.16, b = k ? s1 - 0.16 : m - 0.12;
      for (let i = 0; i < 4; i++) {
        const w = (b - a) / 4;
        obox(P, Q, a + i * w + 0.03, a + (i + 1) * w - 0.03, h - 0.33, h - 0.21, 0, 0.035, 'liso', NEGRO);
        obox(P, Q, a + i * w + 0.03, a + (i + 1) * w - 0.03, 0.16, 0.28, 0, 0.035, 'liso', NEGRO);
      }
      for (let i = 0; i <= 11; i++) {
        const s = a + (b - a - 0.035) * i / 11;
        obox(P, Q, s, s + 0.035, 0.34, h - 0.39, 0, 0.045, 'liso', 0xcfd2d6);
      }
    }
  };
  // raised metal lettering
  const SEG = { C: 'afed', A: 'abcefg', L: 'fed', E: 'afged', '7': 'abc', '3': 'abgcd', '1': 'bc', '0': 'abcdef', '-': 'g', ' ': '' };
  const letrero = (P, Q, s, y, w, h, txt) => {
    const t = 0.05;
    for (let i = 0; i < txt.length; i++) {
      const x = s + i * (w + 0.08), sg = SEG[txt[i]];
      const pon = (c, a0, a1, b0, b1) => {
        if (sg.indexOf(c) >= 0) obox(P, Q, x + a0, x + a1, y + b0, y + b1, -0.02, 0.05, 'liso', MARCO);
      };
      pon('a', 0, w, h - t, h);
      pon('d', 0, w, 0, t);
      pon('g', 0, w, h / 2 - t / 2, h / 2 + t / 2);
      pon('f', 0, t, h / 2, h);
      pon('e', 0, t, 0, h / 2);
      pon('b', w - t, w, h / 2, h);
      pon('c', w - t, w, 0, h / 2);
    }
  };

  // ---- key plan points, just inside the lot outline ----
  const P1 = [0, 0.2], Q1 = [7.25, 0.2];
  const O = [8.55, 5.15], A = [12.35, 8.9], B = [18.08, 5.85], C = [19.9, 8.4], D = [21.45, 8.45];
  const LE = largo(O, A);
  const q = (s, d) => punto(O, A, s, -d);
  const DECK = 3.6, RUN = 2.3;

  // ---- rear main body ----
  caja(0, 21.45, 0, 10.4, 14.5, 38.2, 'concreto', BEIGE);
  techo(0.2, 21.25, 14.7, 38, 10.43, 'concreto', TECHO);
  caja(0, 21.45, 10.4, 10.7, 37.95, 38.2, 'liso', BLANCO);
  caja(0, 0.25, 10.4, 10.7, 14.5, 37.95, 'liso', BLANCO);
  caja(21.2, 21.45, 10.4, 10.7, 14.5, 37.95, 'liso', BLANCO);
  caja(8, 12.5, 10.4, 11.4, 20, 25, 'concreto', BEIGE);
  caja(7.9, 12.6, 11.4, 11.5, 19.9, 25.1, 'concreto', LOSA);
  ventana('frente', 8.6, 11.9, 10.65, 11.2, 20, { vidrio: VID, marco: MARCO, nx: 4 });

  // ---- garage podium ----
  prisma([P1, Q1, O, [0, 5.15]], 0, DECK, 'concreto', BEIGE, LOSA);
  caja(0, 5.5, 0, DECK, 5.15, 14.5, 'concreto', BEIGE);
  prisma([[0, 5.15], O, q(0, 4.5), [0, 8.1]], 0, DECK, 'concreto', BEIGE, LOSA);
  prisma([q(0, RUN), q(LE, RUN), q(LE, 7.8), q(0, 7.8)], 0, DECK, 'concreto', BEIGE, LOSA);
  prisma([q(0, 0), q(0.4, 0), q(0.4, RUN), q(0, RUN)], 0, DECK, 'concreto', BEIGE, LOSA);
  prisma([q(4.2, 0.25), q(LE, 0.25), q(LE, RUN), q(4.2, RUN)], 0, DECK, 'concreto', BEIGE, LOSA);
  prisma([A, [14, 8.9], [14, 14.5], q(LE, 7.8)], 0, DECK, 'concreto', BEIGE, LOSA);
  prisma([A, B, C, [19.9, 9], [14, 9]], 0, DECK, 'concreto', BEIGE, LOSA);
  prisma([C, D, [21.45, 9], [19.9, 9]], 0, DECK, 'concreto', BEIGE, LOSA);
  caja(14, 21.45, 0, DECK, 9, 14.5, 'concreto', BEIGE);

  // planter walls and concrete copings
  const LAB = largo(A, B), LBC = largo(B, C);
  obox(P1, Q1, 4.5, 7.25, DECK - 0.05, 3.78, -0.3, 0, 'concreto', BEIGE);
  obox(P1, Q1, 4.5, 7.25, 3.72, 3.98, -0.35, 0.08, 'concreto', CONC);
  obox(Q1, O, 0, largo(Q1, O), 3.55, 3.98, -0.35, 0.05, 'concreto', CONC);
  obox(A, B, 0, LAB, 3.55, 3.95, -0.35, 0.08, 'concreto', CONC);
  obox(B, C, 0, LBC, 3.55, 3.95, -0.35, 0.06, 'concreto', CONC);
  obox(C, D, 0, largo(C, D), 3.55, 3.95, -0.3, 0.05, 'concreto', CONC);

  garaje(P1, Q1, 0.2, 7.05, 2.55);
  garaje(A, B, 0.15, LAB - 0.15, 2.6);
  letrero(P1, Q1, 5.3, 2.95, 0.17, 0.38, '10-11');
  letrero(A, B, 4.0, 2.95, 0.17, 0.38, 'CALLE 73');
  // small floodlights
  obox(P1, Q1, 4.65, 4.95, 3.4, 3.55, -0.02, 0.12, 'liso', 0xd8d8d4);
  obox(A, B, 2.6, 2.95, 3.38, 3.53, -0.02, 0.12, 'liso', 0xd8d8d4);

  // ---- entrance stair ----
  const N = 14;
  for (let k = 0; k < N; k++) {
    const d0 = RUN * k / N, d1 = RUN * (k + 1) / N, y0 = DECK * k / N, y1 = DECK * (k + 1) / N;
    const a = q(0.4, d0), b = q(4.2, d0), c = q(4.2, d1), e = q(0.4, d1);
    cuad(v(a, y0), v(b, y0), v(b, y1), v(a, y1), 'concreto', 0x7d766b);
    cuad(v(a, y1), v(b, y1), v(c, y1), v(e, y1), 'concreto', 0xa0988a);
  }
  // sweeping concrete wing wall
  const S0 = 2.5, NW = 10;
  const hw = t => 0.75 + 3.2 * Math.pow(t, 1.7);
  for (let i = 0; i < NW; i++) {
    const t0 = i / NW, t1 = (i + 1) / NW;
    const s0 = S0 + (LE - S0) * t0, s1 = S0 + (LE - S0) * t1;
    const a = q(s0, 0), b = q(s1, 0), c = q(s1, 0.27), e = q(s0, 0.27);
    cuad(v(a, 0), v(b, 0), v(b, hw(t1)), v(a, hw(t0)), 'concreto', CONC);
    cuad(v(e, 0), v(c, 0), v(c, hw(t1)), v(e, hw(t0)), 'concreto', CONC);
    cuad(v(a, hw(t0)), v(b, hw(t1)), v(c, hw(t1)), v(e, hw(t0)), 'concreto', 0xaaa08f);
    if (i === 0) cuad(v(a, 0), v(e, 0), v(e, hw(0)), v(a, hw(0)), 'concreto', CONC);
  }
  // handrails
  [0.55, 2.4].forEach(s => {
    for (let i = 0; i < 3; i++) {
      const d = 0.12 + i * 1.0, y = DECK * d / RUN;
      obox(O, A, s, s + 0.05, Math.max(0, y - 0.1), y + 0.95, -d - 0.05, -d, 'metal', 0x4a3730);
    }
    const y0 = DECK * 0.07 / RUN + 0.9, y1 = DECK * 2.2 / RUN + 0.9;
    const a = q(s, 0.07), b = q(s, 2.2), c = q(s + 0.06, 2.2), e = q(s + 0.06, 0.07);
    cuad(v(a, y0), v(b, y1), v(b, y1 + 0.08), v(a, y0 + 0.08), 'metal', 0x4a3730);
    cuad(v(e, y0), v(c, y1), v(c, y1 + 0.08), v(e, y0 + 0.08), 'metal', 0x4a3730);
    cuad(v(a, y0 + 0.08), v(b, y1 + 0.08), v(c, y1 + 0.08), v(e, y0 + 0.08), 'metal', 0x4a3730);
  });

  // ---- left block with white projecting box ----
  caja(0, 4.6, DECK, 10.5, 0.6, 14.5, 'concreto', BEIGE);
  ventana('frente', 0.7, 3.7, 4.35, 5.1, 0.6, { vidrio: VID, marco: MARCO, nx: 4 });
  caja(0, 0.9, 5.5, 10.8, 0, 1.2, 'liso', BLANCO);
  caja(1.9, 4.6, 5.5, 10.8, 0, 1.2, 'liso', BLANCO);
  caja(0.9, 1.9, 10.05, 10.8, 0, 1.2, 'liso', BLANCO);
  caja(0, 4.6, 10.4, 10.8, 1.2, 14.5, 'liso', BLANCO);
  techo(0.2, 4.4, 0.2, 14.4, 10.82, 'concreto', TECHO);
  ventana('frente', 0.98, 1.82, 8.6, 9.8, 0.6, { vidrio: VID, marco: MARCO });
  ventana('frente', 0.98, 1.82, 5.9, 7.2, 0.6, { vidrio: VID, marco: MARCO });
  // concrete bay, glazed towards the right
  caja(1.65, 3.5, 6.5, 8.1, -0.95, 0.65, 'concreto', 0xa3937a);
  ventana('der', -0.88, -0.06, 6.65, 7.95, 3.5, { vidrio: VID, marco: MARCO, nx: 2 });

  // ---- concave curved wing around the courtyard ----
  const ctrl = [[4.6, 1.0], [5.8, 5.4], [7.6, 9.2], [10.2, 12.0], [14, 13.4]];
  const alt = ctrl.map(p => [p[0] - 0.6, p[1] + 0.7]);
  const ZB = 14.5;
  for (let i = 0; i < 4; i++) {
    const a = ctrl[i], b = ctrl[i + 1], c = alt[i], e = alt[i + 1];
    const ab = [a[0], ZB], bb = [b[0], ZB];
    cuad(v(a, DECK), v(b, DECK), v(b, 8.4), v(a, 8.4), 'concreto', BEIGE);
    cuad(v(a, 8.4), v(b, 8.4), v(bb, 8.4), v(ab, 8.4), 'concreto', LOSA);
    cuad(v(c, 8.4), v(e, 8.4), v(e, 10.1), v(c, 10.1), 'concreto', BEIGE);
    cuad(v(a, 10.05), v(b, 10.05), v(b, 10.7), v(a, 10.7), 'liso', BLANCO);
    cuad(v(a, 10.05), v(b, 10.05), v(bb, 10.05), v(ab, 10.05), 'liso', 0xd4d3d0);
    cuad(v(a, 10.7), v(b, 10.7), v(bb, 10.7), v(ab, 10.7), 'concreto', TECHO);
    // recessed ribbon glazing on the top storey
    vob(c, e, i === 0 ? 1.2 : 0.12, largo(c, e) - 0.12, 8.6, 9.95, i === 0 ? 3 : 4);
  }
  cuad([4.6, 10.4, ZB], [14, 10.4, ZB], [14, 10.7, ZB], [4.6, 10.7, ZB], 'liso', BLANCO);
  // middle storey
  vob(ctrl[0], ctrl[1], 1.3, 2.9, 6.15, 7.55, 2);
  vob(ctrl[1], ctrl[2], 1.4, 3.9, 6.2, 7.5, 3);
  vob(ctrl[2], ctrl[3], 0.3, 3.6, 6.2, 7.5, 4);
  vob(ctrl[3], ctrl[4], 0.2, 3.3, 6.2, 7.5, 4);
  // entrance storey
  vob(ctrl[0], ctrl[1], 1.0, 4.3, 4.3, 5.2, 4);
  vob(ctrl[1], ctrl[2], 0.2, 3.9, 4.3, 5.2, 4);
  vob(ctrl[2], ctrl[3], 0.5, 3.6, 3.62, 5.5, 3);
  vob(ctrl[3], ctrl[4], 0.2, 3.2, 3.62, 5.5, 3);

  // rounded white entrance canopy
  const marq = [[7.7, 9.5], [7.85, 8.9], [8.35, 8.45], [9.2, 8.35], [10.3, 8.85], [11.6, 9.95], [12.9, 11.3], [13.1, 13.3], [10.1, 12.1]];
  prisma(marq, 5.6, 6.05, 'liso', BLANCO);
  caja(8.55, 8.85, DECK, 5.6, 9.1, 9.4, 'concreto', 0xc4b99f);

  // ---- right block: oblique white volume over a recessed base ----
  const W1 = [12.95, 10.1], W2 = [18.3, 7.25];
  caja(13.9, 21.45, DECK, 10.3, 10.8, 14.5, 'concreto', BEIGE);
  prisma([W1, W2, [18.9, 10.5], [18.9, 14.5], [13.7, 14.5]], 5.5, 10.4, 'liso', BLANCO, TECHO);
  vob(W1, W2, 2.3, 4.1, 8.65, 9.85, 1);
  vob(W1, W2, 1.5, 4.95, 6.75, 7.4, 1);
  ventana('frente', 14.4, 18.4, 4.05, 5.3, 10.8, { vidrio: VID, marco: MARCO, nx: 5 });
  // roof band, pier and recessed balconies at the right corner
  prisma([W2, [19.9, 8.7], [21.45, 8.7], [21.45, 14.5], [18.6, 14.5]], 9.88, 10.41, 'liso', BLANCO, TECHO);
  caja(20.9, 21.45, DECK, 9.9, 8.7, 10.9, 'liso', BLANCO);
  caja(18.55, 20.9, 7.5, 8.4, 9.3, 10.85, 'concreto', BEIGE);
  ventana('frente', 19.0, 20.8, 8.45, 9.8, 10.8, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 19.0, 20.8, 6.0, 7.35, 10.8, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 19.0, 20.8, 3.95, 5.3, 10.8, { vidrio: VID, marco: MARCO, nx: 2 });

  // ---- back and side elevations (inferred) ----
  rejilla(0.8, 20.6, 3.7, 10.2, 5, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 38.2, { vidrio: VID, marco: MARCO, nx: 3 });
  }, { margenX: 0.7, margenY: 0.8 });
  ventana('fondo', 2, 9, 0.9, 2.5, 38.2, { vidrio: VID, marco: MARCO, nx: 5 });
  ventana('fondo', 12, 19, 0.1, 2.5, 38.2, { vidrio: VID, marco: MARCO, nx: 5 });
  for (let i = 0; i < 4; i++) {
    const z = 17 + i * 5.2;
    ventana('der', z, z + 1.8, 6.1, 7.4, 21.45, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('der', z, z + 1.8, 8.6, 9.8, 21.45, { vidrio: VID, marco: MARCO, nx: 2 });
  }
}
