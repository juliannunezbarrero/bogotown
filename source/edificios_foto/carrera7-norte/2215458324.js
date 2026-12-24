export const medidas = { ancho: 22.2, fondo: 10.5, alto: 14.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb98560, LADOSC = 0xa06f4e, CASA = 0x8a5a45, TEJA = 0xa8483f, TEJA2 = 0x8c3a34;
  const TEJA3 = 0xa65a43, VID = 0x2c3338, MARCO = 0x4a3a30, BLANCO = 0xdcdcda, ROJO = 0x8e2f2a, REJA = 0xb5b08c;

  // ---------- RED-ROOFED HOUSE (left) ----------
  caja(0.4, 8.0, 0, 4.3, 0.9, 9.7, 'ladrillo', CASA);
  caja(8.0, 10.8, 0, 3.85, 0.95, 10.1, 'ladrillo', CASA);
  caja(8.0, 10.8, 3.8, 6.2, 3.3, 10.1, 'ladrillo', LAD);
  // main roof: steep front and back slopes, hipped left end
  cuad([0.1, 3.9, 0.15], [8.1, 3.9, 0.15], [8.1, 8.3, 5.2], [1.5, 8.3, 5.2], 'liso', TEJA);
  cuad([0.1, 3.9, 10.25], [8.1, 3.9, 10.25], [8.1, 8.3, 5.2], [1.5, 8.3, 5.2], 'liso', TEJA);
  cuad([0.1, 3.9, 0.15], [0.1, 3.9, 5.2], [0.1, 3.9, 10.25], [1.5, 8.3, 5.2], 'liso', TEJA2);
  // right gable
  cuad([8.0, 3.9, 0.3], [8.0, 8.25, 5.2], [8.0, 3.9, 10.1], [8.0, 3.9, 5.2], 'ladrillo', LADOSC);
  // tile ribs
  for (let i = 0; i <= 20; i++) {
    const x = 1.55 + i * 0.32;
    cuad([x, 3.94, 0.12], [x + 0.07, 3.94, 0.12], [x + 0.07, 8.34, 5.17], [x, 8.34, 5.17], 'liso', TEJA2);
  }
  // horizontal sheet overlaps
  for (let k = 1; k < 5; k++) {
    const t = k / 5, y = 3.95 + 4.4 * t, z = 0.11 + 5.05 * t, x0 = 0.1 + 1.4 * t;
    cuad([x0, y, z], [8.1, y, z], [8.1, y + 0.07, z + 0.08], [x0 + 0.02, y + 0.07, z + 0.08], 'liso', TEJA2);
  }
  caja(1.45, 8.1, 8.22, 8.38, 5.1, 5.3, 'liso', TEJA2);
  // rear right roof, set back above the wall
  inclinado(8.0, 10.8, 6.3, 3.0, 8.3, 5.2, 'liso', TEJA3);
  cuad([8.0, 8.3, 5.2], [10.8, 8.3, 5.2], [10.8, 6.2, 10.2], [8.0, 6.2, 10.2], 'liso', TEJA3);
  for (let i = 0; i < 9; i++) {
    const x = 8.1 + i * 0.31;
    cuad([x, 6.34, 2.98], [x + 0.08, 6.34, 2.98], [x + 0.08, 8.34, 5.18], [x, 8.34, 5.18], 'liso', TEJA2);
  }
  // dormer
  caja(8.25, 9.75, 6.55, 7.7, 3.5, 4.7, 'ladrillo', LADOSC);
  caja(8.15, 9.85, 7.66, 7.78, 3.35, 4.75, 'liso', TEJA3);
  ventana('frente', 8.4, 9.6, 6.85, 7.55, 3.5, {vidrio: VID, marco: MARCO, nx: 2});
  // lower roof
  cuad([8.0, 3.9, 0.2], [10.75, 3.9, 0.88], [10.75, 5.4, 3.3], [8.0, 5.4, 3.3], 'liso', TEJA);
  for (let i = 0; i < 8; i++) {
    const x = 8.2 + i * 0.33, z = 0.25 + (x - 8.0) * 0.247;
    cuad([x, 3.94, z], [x + 0.07, 3.94, z + 0.017], [x + 0.07, 5.44, 3.29], [x, 5.44, 3.29], 'liso', TEJA2);
  }
  // house openings
  ventana('frente', 2.3, 4.5, 1.5, 3.4, 0.9, {vidrio: VID, marco: MARCO, nx: 5, ny: 3});
  ventana('frente', 5.8, 7.4, 1.5, 3.4, 0.9, {vidrio: VID, marco: MARCO, nx: 4, ny: 3});
  ventana('frente', 8.5, 10.3, 1.4, 3.3, 0.95, {vidrio: VID, marco: MARCO, nx: 4, ny: 3});
  caja(1.0, 1.95, 0, 2.3, 0.82, 0.92, 'liso', 0x4b2f22);
  caja(0.4, 8.0, 0, 0.45, 0.84, 0.92, 'concreto', 0x77706a);
  ventana('fondo', 1.5, 3.2, 1.2, 2.6, 9.7, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 5.0, 6.7, 1.2, 2.6, 9.7, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 8.7, 10.1, 4.3, 5.5, 10.1, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- FOUR-STOREY APARTMENT BLOCK (oblique front) ----------
  const X0 = 10.8, Z0 = 2.2, DX = 10.8, DZ = 7.5, NX = 0.5703, NZ = -0.8213, ZB = 10.15, X1 = 21.6, Z1 = 9.7;
  const P = (f, y, o) => [X0 + f * DX + NX * o, y, Z0 + f * DZ + NZ * o];
  const Q = (f0, f1, y0, y1, o, m, c) => cuad(P(f0, y0, o), P(f1, y0, o), P(f1, y1, o), P(f0, y1, o), m, c);
  const H = (f0, f1, y, o0, o1, m, c) => cuad(P(f0, y, o0), P(f1, y, o0), P(f1, y, o1), P(f0, y, o1), m, c);
  const S = (f, y0, y1, o0, o1, m, c) => cuad(P(f, y0, o0), P(f, y0, o1), P(f, y1, o1), P(f, y1, o0), m, c);
  const bloque = (f0, f1, y0, y1, o0, o1, m, c) => {
    Q(f0, f1, y0, y1, o0, m, c); Q(f0, f1, y0, y1, o1, m, c);
    S(f0, y0, y1, o0, o1, m, c); S(f1, y0, y1, o0, o1, m, c);
    H(f0, f1, y1, o0, o1, m, c);
  };
  const marco = (f0, f1, y0, y1, o, c) => {
    const g = 0.005;
    Q(f0, f1, y0, y0 + 0.07, o, 'metal', c); Q(f0, f1, y1 - 0.07, y1, o, 'metal', c);
    Q(f0, f0 + g, y0, y1, o, 'metal', c); Q(f1 - g, f1, y0, y1, o, 'metal', c);
  };
  const TOP = 13.1, AZ = 12.3;
  // sides, back and roof
  cuad([X0, 0, Z0], [X0, 0, ZB], [X0, TOP, ZB], [X0, TOP, Z0], 'ladrillo', LAD);
  cuad([X1, 0, Z1], [X1, 0, ZB], [X1, TOP, ZB], [X1, TOP, Z1], 'liso', BLANCO);
  cuad([X0, 0, ZB], [X1, 0, ZB], [X1, TOP, ZB], [X0, TOP, ZB], 'liso', BLANCO);
  cuad([X0, AZ, Z0], [X1, AZ, Z1], [X1, AZ, ZB], [X0, AZ, ZB], 'concreto', 0x8d8a85);

  // front wall, with openings left for the recessed balconies
  const pisos = [[4.8, 6.75], [7.45, 9.35], [10.1, 11.85]];
  let yPrev = 0;
  for (let k = 0; k < 3; k++) {
    const y0 = pisos[k][0], y1 = pisos[k][1];
    Q(0, 1, yPrev, y0, 0, 'ladrillo', LAD);
    Q(0, 0.07, y0, y1, 0, 'ladrillo', LAD);
    Q(0.325, 0.655, y0, y1, 0, 'ladrillo', LAD);
    Q(0.915, 1, y0, y1, 0, 'ladrillo', LAD);
    yPrev = y1;
    const huecos = [[0.07, 0.325, 0.07, 0.16, 0.16, 0.325], [0.655, 0.915, 0.83, 0.915, 0.655, 0.83]];
    for (let h = 0; h < 2; h++) {
      const [a, b, w0, w1, r0, r1] = huecos[h], R = -0.45;
      // recess
      S(a, y0, y1, 0, R, 'ladrillo', LADOSC);
      S(b, y0, y1, 0, R, 'ladrillo', LADOSC);
      H(a, b, y0, 0, R, 'concreto', 0x9a8a78);
      H(a, b, y1, 0, R, 'liso', 0xb9a894);
      Q(a, b, y0, y1, R, 'vidrio', VID);
      marco(r0, r1, y0, y1, R + 0.03, MARCO);
      const m = (r0 + r1) / 2;
      Q(m - 0.003, m + 0.003, y0, y1, R + 0.03, 'metal', MARCO);
      // side window beside the balcony, over a brick sill
      Q(w0, w1, y0, y0 + 0.6, 0, 'ladrillo', LAD);
      Q(w0, w1, y0 + 0.6, y1, -0.12, 'vidrio', VID);
      H(w0, w1, y0 + 0.6, 0, -0.13, 'concreto', 0x9a8a78);
      marco(w0, w1, y0 + 0.6, y1, -0.09, MARCO);
      const wm = (w0 + w1) / 2;
      Q(wm - 0.002, wm + 0.002, y0 + 0.6, y1, -0.09, 'metal', MARCO);
      // curtains
      if (k === 0) Q(r0 + 0.02, m - 0.01, y0 + 0.08, y1 - 0.08, R + 0.015, 'liso', 0xb5a88f);
      if (k < 2 && h === 1) Q(w0 + 0.045, w1 - 0.008, y0 + 0.68, y1 - 0.08, -0.105, 'liso', 0xc4b8a4);
      // railing
      if (k > 0 || h === 1) {
        const ry = y0 + 0.95;
        bloque(r0, r1, ry - 0.06, ry, 0.05, -0.01, 'metal', REJA);
        bloque(r0, r1, y0, y0 + 0.07, 0.05, -0.01, 'metal', REJA);
        const n = 15;
        for (let i = 0; i <= n; i++) {
          const f = r0 + (r1 - r0 - 0.004) * i / n;
          Q(f, f + 0.004, y0 + 0.05, ry - 0.04, 0.03, 'metal', REJA);
        }
        if (k === 0) bloque(r0 + 0.01, r1 - 0.01, y0, y0 + 0.6, -0.04, -0.25, 'liso', 0x4f6b34);
      }
    }
    // small central windows
    const chicas = [[0.355, 0.425], [0.545, 0.615]];
    for (let c = 0; c < 2; c++) {
      const [a, b] = chicas[c], v0 = y0 + 0.9, v1 = y1 - 0.12;
      Q(a, b, v0, v1, 0.02, 'vidrio', VID);
      marco(a, b, v0, v1, 0.045, MARCO);
      const m = (a + b) / 2;
      Q(m - 0.002, m + 0.002, v0, v1, 0.045, 'metal', MARCO);
      bloque(a - 0.004, b + 0.004, v0 - 0.08, v0, 0.07, 0, 'concreto', LADOSC);
    }
  }
  Q(0, 1, yPrev, TOP, 0, 'ladrillo', LAD);
  // parapet coping
  bloque(0, 1, TOP - 0.1, TOP + 0.03, 0.04, -0.18, 'ladrillo', LADOSC);
  // corner piers and central rooftop block
  bloque(0, 0.06, AZ, 14.3, 0.03, -0.7, 'ladrillo', LAD);
  bloque(0.93, 1, AZ, 14.3, 0.03, -0.4, 'ladrillo', LAD);
  bloque(0.3, 0.58, AZ, 14.05, -0.04, -2.8, 'ladrillo', LAD);
  bloque(0.29, 0.59, 13.98, 14.12, 0.02, -2.86, 'concreto', LADOSC);

  // ground floor: glazing and doors under the canopy
  const bajos = [[0.08, 0.26, 0.9, 2.9], [0.31, 0.39, 0, 2.5], [0.44, 0.62, 0.9, 2.9], [0.68, 0.92, 0.1, 2.9]];
  for (let i = 0; i < bajos.length; i++) {
    const [a, b, y0, y1] = bajos[i];
    if (i === 1) Q(a, b, y0, y1, 0.02, 'metal', 0x4b2f22);
    else {
      Q(a, b, y0, y1, 0.02, 'vidrio', VID);
      for (let j = 1; j < 4; j++) {
        const f = a + (b - a) * j / 4;
        Q(f - 0.002, f + 0.002, y0, y1, 0.045, 'metal', MARCO);
      }
    }
    marco(a, b, y0, y1, 0.045, MARCO);
  }

  // red canopy following the lot line
  const A = [10.85, 1.0], B = [17.5, 5.7], C = [21.55, 9.7];
  const fB = 0.62;
  const L = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const tramo = (p, q, f0, f1, n) => {
    for (let i = 0; i < n; i++) {
      const a = L(p, q, i / n), b = L(p, q, (i + 1) / n);
      const fa = f0 + (f1 - f0) * i / n, fb = f0 + (f1 - f0) * (i + 1) / n;
      const gris = f0 === 0 && i === 1;
      cuad([a[0], 3.75, a[1]], [b[0], 3.75, b[1]], P(fb, 4.45, 0), P(fa, 4.45, 0), 'liso', gris ? 0x85857f : (i % 2 ? TEJA : 0x9d423b));
      cuad([a[0], 3.55, a[1]], [b[0], 3.55, b[1]], [b[0], 3.76, b[1]], [a[0], 3.76, a[1]], 'metal', ROJO);
    }
    // low red fence rails
    for (let r = 0; r < 3; r++) {
      const y = 0.35 + r * 0.45;
      cuad([p[0], y, p[1]], [q[0], y, q[1]], [q[0], y + 0.06, q[1]], [p[0], y + 0.06, p[1]], 'metal', ROJO);
    }
  };
  tramo(A, B, 0, fB, 8);
  tramo(B, C, fB, 1, 6);
  const poste = (p) => caja(p[0] - 0.05, p[0] + 0.05, 0, 3.7, p[1], p[1] + 0.1, 'metal', ROJO);
  for (let i = 0; i < 4; i++) poste(L([10.95, 1.12], [17.45, 5.75], i / 3));
  poste(L([17.45, 5.75], [21.4, 9.65], 0.5));
  poste([21.4, 9.65]);

  // rear windows
  for (let k = 0; k < 4; k++) {
    const y = k === 0 ? 1.2 : pisos[k - 1][0] + 0.6;
    for (let i = 0; i < 3; i++) {
      const x = 11.8 + i * 2.6;
      ventana('fondo', x, x + 1.5, y, y + 1.2, ZB, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05});
    }
  }
}
