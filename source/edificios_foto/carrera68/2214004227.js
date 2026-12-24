export const medidas = { ancho: 39.4, fondo: 15.1, alto: 13.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x9d998d, LISO = 0x98978f, VERDE = 0x4a6655, VERDE2 = 0x3c5447;
  const POSTIGO = 0x4e3430, MARCO = 0x2b2927, VID = 0x36424a, BLANCO = 0xd9d8d0;
  const OCRE = 0xc08a35, BANDA = 0x6b675f, CLARO = 0xc2bfb4;
  const X0 = 0.3, X1 = 39.2, ZF = 11.9, ALERO = 10.6;
  const rec = [[7.2, 10.2], [29.2, 32.2]];
  const HR = 1.2; // depth of the recessed stair bays

  // ---------- massing ----------
  caja(X0, X1, 0, ALERO, HR, ZF, 'ladrillo', MURO);
  const tramos = [[X0, 7.2], [10.2, 29.2], [32.2, X1]];
  for (const [a, b] of tramos) {
    caja(a, b, 0, ALERO, 0, HR, 'ladrillo', MURO);
    caja(a, b, 0.12, 0.3, -0.04, 0, 'concreto', CLARO);
    caja(a, b, 3.36, 3.46, -0.05, 0, 'concreto', BANDA);
  }

  // ---------- main facade windows ----------
  const pisos = [[0.75, 2.6], [3.65, 5.1], [6.2, 7.65], [8.8, 10.25]];
  const ejes = [1.5, 4.2, 13.6, 16.9, 20.6, 23.7, 35.2, 37.9];

  function rejaRombos(a0, a1, y0, y1) {
    const w = a1 - a0, h = y1 - y0, s = 1.6, z = -0.1, g = 0.055;
    caja(a0 - 0.03, a0 + 0.02, y0, y1, z - 0.02, 0, 'metal', BLANCO);
    caja(a1 - 0.02, a1 + 0.03, y0, y1, z - 0.02, 0, 'metal', BLANCO);
    caja(a0, a1, y0 - 0.03, y0 + 0.02, z - 0.02, 0, 'metal', BLANCO);
    caja(a0, a1, y1 - 0.02, y1 + 0.03, z - 0.02, 0, 'metal', BLANCO);
    for (let c = -s * w + 0.36; c < h - 0.1; c += 0.42) {
      const u0 = Math.max(0, -c / s), u1 = Math.min(w, (h - c) / s);
      if (u1 - u0 < 0.08) continue;
      const v0 = y0 + s * u0 + c, v1 = y0 + s * u1 + c;
      cuad([a0 + u0, v0 - g / 2, z], [a0 + u1, v1 - g / 2, z],
           [a0 + u1, v1 + g / 2, z], [a0 + u0, v0 + g / 2, z], 'metal', BLANCO);
      cuad([a1 - u0, v0 - g / 2, z], [a1 - u1, v1 - g / 2, z],
           [a1 - u1, v1 + g / 2, z], [a1 - u0, v0 + g / 2, z], 'metal', BLANCO);
    }
  }

  for (const c of ejes) {
    for (let j = 0; j < 4; j++) {
      const [y0, y1] = pisos[j];
      const m = 0.52, t = 0.4;
      ventana('frente', c - m, c + m, y0, y1, 0, { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1 });
      caja(c - m - t, c - m, y0 - 0.04, y1 + 0.04, -0.07, 0, 'liso', POSTIGO);
      caja(c + m, c + m + t, y0 - 0.04, y1 + 0.04, -0.07, 0, 'liso', POSTIGO);
      caja(c - m, c + m, y0 - 0.1, y0, -0.09, 0, 'concreto', BANDA);
      if (j === 0) rejaRombos(c - m + 0.02, c + m - 0.02, y0 + 0.02, y1 - 0.02);
    }
  }

  // ---------- recessed stair / entrance bays ----------
  for (const [a, b] of rec) {
    const n = 18;
    // entrance behind the grille
    ventana('frente', a + 0.9, b - 0.9, 0.05, 2.3, HR, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    ventana('frente', a + 0.15, b - 0.15, 3.6, 4.95, HR, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    // upper floors: wide windows and light spandrels
    caja(a, b, 5.05, 5.95, 0.55, HR, 'ladrillo', MURO);
    caja(a, b, 7.45, 8.2, 0.55, HR, 'ladrillo', MURO);
    caja(a, b, 9.65, ALERO, 0.55, HR, 'ladrillo', MURO);
    ventana('frente', a + 0.08, b - 0.08, 5.98, 7.42, HR - 0.1, { vidrio: VID, marco: MARCO, saliente: 0.1, nx: 3, ny: 1 });
    ventana('frente', a + 0.08, b - 0.08, 8.23, 9.62, HR - 0.1, { vidrio: VID, marco: MARCO, saliente: 0.1, nx: 3, ny: 1 });
    caja(a, a + 0.08, 5.9, 9.7, HR - 0.12, HR, 'metal', MARCO);
    caja(b - 0.08, b, 5.9, 9.7, HR - 0.12, HR, 'metal', MARCO);
    // tall white security grille, two storeys
    for (let i = 0; i <= n; i++) {
      const x = a + 0.03 + (b - a - 0.06) * i / n;
      caja(x - 0.022, x + 0.022, 0, 4.55, 0.03, 0.075, 'metal', BLANCO);
    }
    for (const y of [0.15, 1.15, 2.3, 2.55, 3.4, 4.3]) {
      caja(a, b, y, y + 0.06, 0.02, 0.085, 'metal', BLANCO);
    }
    caja((a + b) / 2 - 0.04, (a + b) / 2 + 0.04, 0, 2.3, 0.0, 0.09, 'metal', BLANCO);
  }

  // ---------- side facades ----------
  for (let j = 0; j < 4; j++) {
    const [y0, y1] = pisos[j];
    const yb = Math.max(y0, y1 - 1.3);
    for (const z of [3.4, 8.8]) {
      ventana('izq', z - 0.35, z + 0.35, yb, y1, X0, { vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.05, nx: 1, ny: 2 });
      ventana('der', z - 0.35, z + 0.35, yb, y1, X1, { vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.05, nx: 1, ny: 2 });
    }
  }
  caja(X0 - 0.04, X0, 3.36, 3.46, 0, ZF, 'concreto', BANDA);
  caja(X1, X1 + 0.04, 3.36, 3.46, 0, ZF, 'concreto', BANDA);

  // ---------- back: flat wall windows ----------
  for (const c of [2.1, 15.6, 18.2, 20.8, 23.4, 37.2]) {
    for (let j = 0; j < 4; j++) {
      const [y0, y1] = pisos[j];
      ventana('fondo', c - 0.65, c + 0.65, Math.max(y0, y1 - 1.45), y1, ZF, { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1 });
    }
  }

  // ---------- back: angular projecting bays ----------
  function cuna(A, B, C) {
    const H = ALERO;
    const cx = (A[0] + B[0] + C[0]) / 3, cz = (A[1] + B[1] + C[1]) / 3;
    const lados = [[A, B], [B, C]];
    for (const [P, Q] of lados) {
      cuad([P[0], 0, P[1]], [Q[0], 0, Q[1]], [Q[0], H, Q[1]], [P[0], H, P[1]], 'liso', OCRE);
      const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.hypot(dx, dz);
      let nx = dz / L, nz = -dx / L;
      if (nx * (P[0] - cx) + nz * (P[1] - cz) < 0) { nx = -nx; nz = -nz; }
      const punto = (t, y, o) => [P[0] + dx * t + nx * o, y, P[1] + dz * t + nz * o];
      const m = Math.min(0.65, L * 0.2) / L;
      const g = 0.06 / L;
      for (const [y0, y1] of pisos) {
        const yb = Math.max(y0, y1 - 1.4);
        cuad(punto(0.5 - m - g, yb - 0.06, 0.02), punto(0.5 + m + g, yb - 0.06, 0.02),
             punto(0.5 + m + g, y1 + 0.06, 0.02), punto(0.5 - m - g, y1 + 0.06, 0.02), 'liso', BLANCO);
        cuad(punto(0.5 - m, yb, 0.04), punto(0.5 + m, yb, 0.04),
             punto(0.5 + m, y1, 0.04), punto(0.5 - m, y1, 0.04), 'vidrio', VID);
      }
    }
    const M = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
    cuad([A[0], H, A[1]], [B[0], H, B[1]], [C[0], H, C[1]], [M[0], H, M[1]], 'concreto', VERDE2);
  }
  cuna([4.0, ZF], [7.25, 14.75], [8.05, ZF]);
  cuna([8.5, ZF], [12.6, 14.75], [13.6, ZF]);
  cuna([25.35, ZF], [26.2, 14.75], [29.4, ZF]);
  cuna([29.95, ZF], [34.0, 14.8], [35.0, ZF]);

  // ---------- eaves and green mansard storey ----------
  caja(0.2, 39.3, ALERO, 10.76, -0.25, 12.0, 'liso', 0x34403a);
  const yb = 10.76, yt = 12.85;
  const a0 = 0.25, a1 = 39.25, zf = -0.2, zb = 11.95, r = 0.95;
  const e = [[a0, yb, zf], [a1, yb, zf], [a1, yb, zb], [a0, yb, zb]];
  const u = [[a0 + r, yt, zf + r], [a1 - r, yt, zf + r], [a1 - r, yt, zb - r], [a0 + r, yt, zb - r]];
  for (let i = 0; i < 4; i++) {
    const k = (i + 1) % 4;
    cuad(e[i], e[k], u[k], u[i], 'liso', VERDE);
  }
  // shingle courses on the visible slope
  for (let i = 1; i < 8; i++) {
    const t = i / 8, y = yb + (yt - yb) * t, d = r * t;
    caja(a0 + d, a1 - d, y - 0.015, y + 0.015, zf + d - 0.02, zf + d + 0.05, 'liso', VERDE2);
  }
  techo(a0 + r, a1 - r, zf + r, zb - r, yt, 'concreto', 0x6d716b);
  // top trim
  caja(a0 + r - 0.06, a1 - r + 0.06, yt - 0.06, 13.0, zf + r - 0.06, zf + r + 0.12, 'liso', VERDE2);
  caja(a0 + r - 0.06, a1 - r + 0.06, yt - 0.06, 13.0, zb - r - 0.12, zb - r + 0.06, 'liso', VERDE2);
  caja(a0 + r - 0.06, a0 + r + 0.12, yt - 0.06, 13.0, zf + r, zb - r, 'liso', VERDE2);
  caja(a1 - r - 0.12, a1 - r + 0.06, yt - 0.06, 13.0, zf + r, zb - r, 'liso', VERDE2);

  // dormers, front and back
  for (const c of [1.95, 4.2, 8.7, 13.6, 16.9, 20.6, 23.7, 30.7, 35.2, 37.45]) {
    caja(c - 0.62, c + 0.62, 10.95, 12.72, -0.08, 1.0, 'liso', VERDE);
    caja(c - 0.7, c + 0.7, 12.66, 12.78, -0.14, 1.0, 'liso', VERDE2);
    ventana('frente', c - 0.48, c + 0.48, 11.2, 12.55, -0.08, { vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1 });
  }
  for (const c of [2.1, 6.2, 11, 15.6, 18.2, 20.8, 23.4, 28, 32.5, 37.2]) {
    caja(c - 0.62, c + 0.62, 10.95, 12.72, 10.8, 11.84, 'liso', VERDE);
    ventana('fondo', c - 0.48, c + 0.48, 11.2, 12.55, 11.84, { vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1 });
  }
  // side dormers
  for (const z of [3.4, 8.8]) {
    caja(0.36, 1.4, 10.95, 12.72, z - 0.55, z + 0.55, 'liso', VERDE);
    ventana('izq', z - 0.4, z + 0.4, 11.2, 12.55, 0.36, { vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.04, nx: 1, ny: 1 });
    caja(38.1, 39.14, 10.95, 12.72, z - 0.55, z + 0.55, 'liso', VERDE);
    ventana('der', z - 0.4, z + 0.4, 11.2, 12.55, 39.14, { vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.04, nx: 1, ny: 1 });
  }
}
