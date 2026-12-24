export const medidas = { ancho: 39.5, fondo: 15.1, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd8d4c8, BANDA = 0xc4c0b4, VERDE = 0x4d6853, VERDE2 = 0x3f5746;
  const VID = 0x55636b, MARCO = 0xe9e8e2, ZOC = 0x8d8a82;
  const X0 = 0.2, X1 = 39.3, ZF = 3.1, ZB = 14.95;
  const H = 2.7, ALERO = 10.8, TOPE = 13.6, RET = 1.2;

  // main volume and mansard core
  caja(X0, X1, 0, ALERO, ZF, ZB, 'concreto', MURO);
  caja(X0 + 0.05, X1 - 0.05, ALERO, TOPE, ZF + RET, ZB - RET, 'liso', VERDE);
  techo(X0, X1, ZF + RET, ZB - RET, TOPE + 0.02, 'concreto', 0x8b8d87);

  // gable ends of the mansard
  for (const x of [X0, X1]) {
    cuad([x, ALERO, ZF], [x, TOPE, ZF + RET], [x, TOPE, ZB - RET], [x, ALERO, ZB], 'concreto', MURO);
  }
  // rear slope
  inclinado(X0, X1, ALERO, ZB, TOPE, ZB - RET, 'liso', VERDE);

  // helpers for oblique walls (A to B, left to right)
  const punto = (A, B, s, y, off) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    return [A[0] + dx * s / L + dz / L * off, y, A[1] + dz * s / L - dx / L * off];
  };
  const panel = (A, B, s0, s1, y0, y1, off, mat, col) =>
    cuad(punto(A, B, s0, y0, off), punto(A, B, s1, y0, off), punto(A, B, s1, y1, off), punto(A, B, s0, y1, off), mat, col);
  const ventanaOb = (A, B, s0, s1, y0, y1, n) => {
    panel(A, B, s0 - 0.08, s1 + 0.08, y0 - 0.08, y1 + 0.08, 0.03, 'liso', MARCO);
    panel(A, B, s0, s1, y0, y1, 0.05, 'vidrio', VID);
    for (let i = 1; i < n; i++) {
      const s = s0 + (s1 - s0) * i / n;
      panel(A, B, s - 0.035, s + 0.035, y0, y1, 0.07, 'liso', MARCO);
    }
    panel(A, B, s0, s1, y1 - 0.45, y1 - 0.39, 0.07, 'liso', MARCO);
  };
  // panel lying on the sloped mansard above wall A-B
  const enTecho = (A, B, s0, s1, y0, y1, off, mat, col) => {
    const q = (s, y) => {
      const p = punto(A, B, s, y, 0);
      return [p[0], y, p[2] + RET * (y - ALERO) / (TOPE - ALERO) - off];
    };
    cuad(q(s0, y0), q(s1, y0), q(s1, y1), q(s0, y1), mat, col);
  };

  // four triangular bays: left valley, apex, right valley
  const bahias = [
    [[4.2, ZF], [7.7, 0.15], [9.6, ZF]],
    [[9.6, ZF], [10.7, 0.15], [14.2, ZF]],
    [[25.5, ZF], [26.6, 0.15], [30.0, ZF]],
    [[30.0, ZF], [32.1, 0.2], [35.5, ZF]]
  ];
  for (const [A, V, B] of bahias) {
    for (const [P, Q] of [[A, V], [V, B]]) {
      const L = Math.sqrt((Q[0] - P[0]) ** 2 + (Q[1] - P[1]) ** 2);
      panel(P, Q, 0, L, 0, ALERO, 0, 'concreto', MURO);
      panel(P, Q, 0, L, 0, 0.45, 0.02, 'concreto', ZOC);
      for (let f = 1; f < 4; f++) panel(P, Q, 0, L, f * H - 0.1, f * H + 0.1, 0.02, 'liso', BANDA);
      panel(P, Q, 0, L, ALERO - 0.22, ALERO + 0.04, 0.04, 'liso', VERDE2);
      const largo = L > 4, m = largo ? 0.75 : 0.65, n = largo ? 3 : 2;
      for (let f = 0; f < 4; f++) ventanaOb(P, Q, m, L - m, f * H + 0.85, f * H + 2.3, n);
      // sloped green roof with its attic window
      enTecho(P, Q, 0, L, ALERO, TOPE, 0, 'liso', VERDE);
      enTecho(P, Q, m - 0.1, L - m + 0.1, 11.3, 13.0, 0.05, 'liso', MARCO);
      enTecho(P, Q, m, L - m, 11.4, 12.9, 0.09, 'vidrio', VID);
      for (let i = 1; i < n; i++) {
        const s = m + (L - 2 * m) * i / n;
        enTecho(P, Q, s - 0.035, s + 0.035, 11.4, 12.9, 0.12, 'liso', MARCO);
      }
    }
    // flat top of the bay
    cuad([V[0], TOPE, V[1] + RET], [B[0], TOPE, ZF + RET], [(A[0] + B[0]) / 2, TOPE, ZF + RET], [A[0], TOPE, ZF + RET], 'concreto', 0x8b8d87);
  }

  // straight front stretches
  for (const [a, b] of [[X0, 4.2], [14.2, 25.5], [35.5, X1]]) {
    inclinado(a, b, ALERO, ZF, TOPE, ZF + RET, 'liso', VERDE);
    caja(a, b, ALERO - 0.22, ALERO + 0.04, ZF - 0.08, ZF + 0.1, 'liso', VERDE2);
    pano('frente', a, b, 0, 0.45, ZF - 0.02, 'concreto', ZOC);
    for (let f = 1; f < 4; f++) caja(a, b, f * H - 0.1, f * H + 0.1, ZF - 0.04, ZF + 0.1, 'liso', BANDA);
  }
  const buhardilla = (a, b, n) => {
    caja(a - 0.15, b + 0.15, 11.15, 13.15, ZF + 0.1, ZF + 1.4, 'liso', MURO);
    caja(a - 0.25, b + 0.25, 13.15, 13.28, ZF, ZF + 1.4, 'liso', VERDE2);
    ventana('frente', a, b, 11.35, 12.95, ZF + 0.1, { vidrio: VID, marco: MARCO, nx: n, ny: 1 });
  };
  const columnas = [[1.0, 3.4, 2], [14.8, 16.5, 2], [17.0, 18.7, 2], [21.0, 22.7, 2], [23.2, 24.9, 2], [36.3, 38.6, 2]];
  for (const [a, b, n] of columnas) {
    for (let f = 0; f < 4; f++) {
      ventana('frente', a, b, f * H + 0.85, f * H + 2.3, ZF, { vidrio: VID, marco: MARCO, nx: n, ny: 1 });
    }
    buhardilla(a, b, n);
  }

  // central entrance and stairwell glazing
  ventana('frente', 19.05, 20.65, 0.05, 2.25, ZF, { vidrio: 0x3f4a50, marco: 0x6b6f70, nx: 2, ny: 1 });
  caja(18.75, 20.95, 2.42, 2.6, ZF - 1.1, ZF + 0.05, 'concreto', BANDA);
  for (let f = 1; f < 4; f++) {
    ventana('frente', 19.3, 20.4, f * H + 0.5, f * H + 2.4, ZF, { vidrio: VID, marco: MARCO, nx: 1, ny: 3 });
  }
  buhardilla(19.3, 20.4, 1);

  // back facade
  for (let f = 1; f < 4; f++) pano('fondo', X0, X1, f * H - 0.1, f * H + 0.1, ZB + 0.02, 'liso', BANDA);
  pano('fondo', X0, X1, 0, 0.45, ZB + 0.02, 'concreto', ZOC);
  caja(X0, X1, ALERO - 0.22, ALERO + 0.04, ZB - 0.1, ZB + 0.08, 'liso', VERDE2);
  rejilla(X0 + 0.5, X1 - 0.5, 0, ALERO, 12, 4, (a0, a1, y0, y1, i) => {
    const ancho = i % 3 === 1 ? 0.95 : 0.55;
    ventana('fondo', a0 + ancho, a1 - ancho, y0 + 0.9, y0 + 2.3, ZB, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  });
  for (let i = 0; i < 6; i++) {
    const c = X0 + (i + 0.5) * (X1 - X0) / 6;
    caja(c - 1.1, c + 1.1, 11.15, 13.15, ZB - 1.4, ZB - 0.1, 'liso', MURO);
    caja(c - 1.2, c + 1.2, 13.15, 13.28, ZB - 1.4, ZB, 'liso', VERDE2);
    ventana('fondo', c - 0.9, c + 0.9, 11.35, 12.95, ZB - 0.1, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  }

  // side facades: mostly plain, two columns of small windows
  for (const [cara, x, s] of [['izq', X0, -1], ['der', X1, 1]]) {
    pano(cara, ZF, ZB, 0, 0.45, x + s * 0.02, 'concreto', ZOC);
    for (let f = 1; f < 5; f++) pano(cara, ZF, ZB, f * H - 0.1, f * H + 0.1, x + s * 0.02, 'liso', BANDA);
    for (let f = 0; f < 5; f++) {
      ventana(cara, 5.9, 7.3, f * H + 0.95, f * H + 2.25, x, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
      ventana(cara, 10.7, 12.1, f * H + 0.95, f * H + 2.25, x, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    }
  }

  // roof: ridge trim, stair head and vents
  caja(X0, X1, TOPE, TOPE + 0.18, ZF + RET, ZF + RET + 0.18, 'liso', VERDE2);
  caja(X0, X1, TOPE, TOPE + 0.18, ZB - RET - 0.18, ZB - RET, 'liso', VERDE2);
  caja(X0, X0 + 0.18, TOPE, TOPE + 0.18, ZF + RET, ZB - RET, 'liso', VERDE2);
  caja(X1 - 0.18, X1, TOPE, TOPE + 0.18, ZF + RET, ZB - RET, 'liso', VERDE2);
  caja(18.2, 21.5, TOPE, 14.9, 7.6, 11.0, 'concreto', MURO);
  for (const x of [7.5, 13.0, 27.0, 32.5]) {
    caja(x, x + 0.8, TOPE, 14.4, 8.8, 9.6, 'concreto', BANDA);
  }
}
