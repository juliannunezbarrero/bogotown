export const medidas = { ancho: 14.7, fondo: 22.3, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MENTA = 0xc9dfbd, CREMA = 0xe3d08a, VERDE = 0x5f8038, BLANCO = 0xdcdedb;
  const LAD = 0x8a5142, AMAR = 0xe0aa22, GRIS = 0x8b8c88, VID = 0x2f3534, NEGRO = 0x1d1c1a;
  const X0 = 0.1, X1 = 9.94, ZB = 13;
  const G = 0.7; // ground floor recess

  // ---------- Main two-storey volume ----------
  caja(X0, X1, 2.7, 5.65, 0, ZB, 'liso', MENTA);
  cuad([X0, 2.695, 0], [X1, 2.695, 0], [X1, 2.695, 8.2], [X0, 2.695, 8.2], 'liso', CREMA);
  // ground floor, with a real doorway recess
  caja(X0, 5.6, 0, 2.7, G, 1.8, 'liso', MENTA);
  caja(6.7, 9.35, 0, 2.7, G, 1.8, 'liso', MENTA);
  caja(5.6, 6.7, 2.45, 2.7, G, 1.8, 'liso', MENTA);
  cuad([5.6, 2.445, G], [6.7, 2.445, G], [6.7, 2.445, 1.8], [5.6, 2.445, 1.8], 'liso', MENTA);
  caja(X0, 9.35, 0, 2.7, 1.8, ZB, 'liso', CREMA);
  pano('der', G, 8.2, 0, 2.7, 9.36, 'liso', CREMA);
  // brick pier at the left end
  caja(X0, 0.42, 0, 2.7, 0.02, G, 'ladrillo', 0xc9b277);
  // party wall on the left
  pano('izq', 0, ZB, 2.7, 5.65, X0 - 0.01, 'concreto', BLANCO);
  pano('izq', G, ZB, 0, 2.7, X0 - 0.01, 'concreto', BLANCO);

  // ---------- Roof, parapet and cornice ----------
  techo(X0, X1, 0, ZB, 5.66, 'concreto', GRIS);
  caja(X0, 10, 5.3, 5.82, -0.1, 0.2, 'liso', CREMA);
  caja(X0, 10, 5.82, 5.92, -0.3, 0.3, 'liso', 0xc7b36c);
  cuad([X0, 5.815, -0.3], [10, 5.815, -0.3], [10, 5.815, 0], [X0, 5.815, 0], 'liso', 0xb7a45f);
  caja(X0, 0.3, 5.6, 5.88, 0.2, ZB, 'concreto', BLANCO);
  caja(9.75, 10, 5.4, 5.88, 0.2, 8.05, 'liso', CREMA);
  caja(9.75, X1, 5.6, 5.88, 8.05, ZB, 'liso', CREMA);
  caja(X0, X1, 5.6, 5.88, ZB - 0.2, ZB, 'liso', CREMA);
  // low fibre-cement roof behind the parapet
  inclinado(0.3, 9.75, 5.67, 3, 5.86, 8, 'concreto', 0x9a9b98);
  inclinado(0.3, 9.75, 5.86, 8, 5.67, ZB - 0.2, 'concreto', 0x92938f);
  // small floodlights under the cornice
  for (const x of [0.55, 4.2, 8.6]) caja(x, x + 0.18, 5.5, 5.64, -0.25, -0.1, 'metal', 0x4a4a44);

  // ---------- Upper floor: cream trims ----------
  caja(X0, 10, 2.68, 3.03, -0.08, 0.02, 'liso', CREMA);
  caja(9.9, 10, 2.68, 3.03, 0.02, 8.05, 'liso', CREMA);
  caja(X0, 0.38, 3.03, 5.3, -0.08, 0.02, 'liso', CREMA);
  caja(9.75, 10, 3.03, 5.3, -0.08, 0.1, 'liso', CREMA);
  caja(2.97, 3.12, 3.03, 5.3, -0.07, 0.02, 'liso', CREMA);
  caja(5.1, 5.23, 3.03, 5.3, -0.07, 0.02, 'liso', CREMA);
  caja(0.38, 2.97, 3.79, 3.87, -0.1, 0.02, 'liso', CREMA);
  caja(5.23, 6.6, 4.66, 4.73, -0.09, 0.02, 'liso', CREMA);
  caja(6.68, 9.75, 3.76, 3.84, -0.1, 0.02, 'liso', CREMA);

  // ---------- Upper floor: windows ----------
  const V = { vidrio: VID, marco: VERDE, grosor: 0.06, saliente: 0.06 };
  ventana('frente', 0.4, 2.95, 3.88, 5.26, 0, { ...V, nx: 5, ny: 1 });
  ventana('frente', 3.13, 5.09, 3.72, 5.28, 0, { ...V, nx: 4, ny: 1 });
  ventana('frente', 3.13, 5.09, 3.04, 3.72, 0, { ...V, nx: 4, ny: 1 });
  ventana('frente', 5.25, 6.55, 4.74, 5.24, 0, { ...V, nx: 2, ny: 1 });
  ventana('frente', 6.72, 9.72, 3.85, 5.26, 0, { ...V, nx: 5, ny: 1 });
  // ornamental security bars
  const reja = (a0, a1, y0, y1, n) => {
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano('frente', x - 0.011, x + 0.011, y0, y1, -0.025, 'metal', 0x8b7d58);
      const c = y0 + (y1 - y0) * (i % 2 ? 0.62 : 0.38);
      pano('frente', x - 0.032, x + 0.032, c - 0.06, c + 0.06, -0.028, 'metal', 0xa08c55);
    }
  };
  reja(0.45, 2.9, 3.94, 5.2, 20);
  reja(3.18, 5.04, 3.78, 5.22, 16);
  reja(6.77, 9.67, 3.91, 5.2, 20);

  // ---------- Ground floor ----------
  const W = { vidrio: 0x3b423f, marco: VERDE, grosor: 0.07, saliente: 0.06 };
  ventana('frente', 0.6, 3.3, 0.72, 2.5, G, { ...W, nx: 4, ny: 1 });
  ventana('frente', 7.12, 9.27, 0.72, 2.5, G, { ...W, nx: 3, ny: 1 });
  caja(0.5, 3.4, 0.64, 0.72, G - 0.09, G + 0.02, 'liso', CREMA);
  caja(7.05, 9.35, 0.64, 0.72, G - 0.09, G + 0.02, 'liso', CREMA);
  caja(0.42, 5.6, 0, 0.1, G - 0.03, G + 0.02, 'liso', 0x3d5138);
  caja(6.7, 9.35, 0, 0.1, G - 0.03, G + 0.02, 'liso', 0x3d5138);
  // shop stickers on the glass
  const LIMA = 0xb9cc2b;
  aviso('frente', 1.75, 2.5, 1.85, 2.2, G - 0.075, 'SÚPER NUEVO', { fondo: 0x3b423f, tinta: 0xd8dc4a });
  aviso('frente', 8.6, 9.2, 1.75, 2.1, G - 0.075, 'SÚPER NUEVO', { fondo: 0x3b423f, tinta: 0xd8dc4a });
  const pieza = (x, y, s) => {
    pano('frente', x - s, x + s, y - s * 0.6, y + s * 0.6, G - 0.07, 'liso', LIMA);
    pano('frente', x - s * 0.4, x + s * 0.4, y - s, y + s, G - 0.072, 'liso', LIMA);
  };
  pieza(1.1, 1.55, 0.2); pieza(2.95, 1.45, 0.2);
  pieza(7.75, 1.95, 0.2); pieza(8.85, 1.35, 0.18);
  // yellow notice beside the door
  aviso('frente', 4.88, 5.52, 1.5, 2.33, G - 0.02, 'SÚPER NUEVO', { fondo: 0xe6d52c, tinta: 0x4b4a20 });
  aviso('frente', 6.8, 7.02, 1.6, 1.85, G - 0.02, 'P', { fondo: 0x2f6fc0, tinta: 0xffffff });
  // entrance: dark recess, frame, open yellow door leaf
  pano('frente', 5.6, 6.7, 0, 2.45, 1.79, 'liso', NEGRO);
  caja(5.55, 5.62, 0, 2.5, G - 0.04, G + 0.1, 'metal', 0x4a4632);
  caja(6.66, 6.74, 0, 2.5, G - 0.04, G + 0.1, 'liso', AMAR);
  caja(5.55, 6.74, 2.43, 2.5, G - 0.04, G + 0.1, 'liso', AMAR);
  const hx = t => 6.68 - 0.5 * t, hz = t => 0.75 + 0.85 * t;
  cuad([hx(0), 0.02, hz(0)], [hx(1), 0.02, hz(1)], [hx(1), 2.43, hz(1)], [hx(0), 2.43, hz(0)], 'metal', AMAR);
  for (let i = 1; i < 7; i++) {
    const t = i / 7;
    cuad([hx(t) - 0.012, 0.1, hz(t) - 0.012], [hx(t + 0.03) - 0.012, 0.1, hz(t + 0.03) - 0.012],
      [hx(t + 0.03) - 0.012, 2.35, hz(t + 0.03) - 0.012], [hx(t) - 0.012, 2.35, hz(t) - 0.012], 'metal', 0xb27f14);
  }
  // street-number plates
  aviso('frente', 7.75, 8.2, 2.78, 2.93, -0.095, 'CALLE', { fondo: 0x34495a, tinta: 0xffffff });
  aviso('frente', 9.1, 9.65, 2.76, 2.96, -0.095, 'CALLE', { fondo: 0x2c4a4a, tinta: 0xffffff });
  aviso('der', 0.6, 1.3, 3.5, 3.72, 9.96, 'CARRERA', { fondo: 0x2c4a4a, tinta: 0xffffff });
  aviso('der', 0.6, 1.3, 3.24, 3.46, 9.96, 'CALLE', { fondo: 0x2c4a4a, tinta: 0xffffff });

  // ---------- Right wing: brick with yellow garage ----------
  caja(9.35, 14.3, 0, 3.25, 8.25, 14, 'ladrillo', LAD);
  caja(X0, 13.85, 0, 3.25, 13, 21.95, 'ladrillo', LAD);
  techo(X1, 14.3, 8.25, 14, 3.26, 'concreto', GRIS);
  techo(X0, 13.85, ZB, 21.95, 3.262, 'concreto', GRIS);
  caja(X1, 14.3, 3.25, 3.4, 8.25, 8.45, 'ladrillo', 0x7a473a);
  caja(14.1, 14.3, 3.25, 3.4, 8.45, 14, 'ladrillo', 0x7a473a);
  caja(13.65, 13.85, 3.25, 3.4, 14, 21.95, 'ladrillo', 0x7a473a);
  caja(X0, 13.65, 3.25, 3.4, 21.75, 21.95, 'ladrillo', 0x7a473a);
  caja(X0, 0.3, 3.25, 3.4, ZB, 21.75, 'concreto', BLANCO);
  // white portal and corrugated door
  const gz = 8.25;
  caja(10.1, 10.4, 0, 2.85, gz - 0.09, gz + 0.02, 'liso', 0xdde5d3);
  caja(13.6, 13.9, 0, 2.85, gz - 0.09, gz + 0.02, 'liso', 0xdde5d3);
  caja(10.1, 13.9, 2.55, 2.85, gz - 0.09, gz + 0.02, 'liso', 0xdde5d3);
  pano('frente', 10.4, 13.6, 0, 2.55, gz - 0.01, 'metal', AMAR);
  for (let i = 0; i < 20; i++) {
    const x = 10.45 + i * 0.16;
    caja(x, x + 0.07, 0.03, 2.55, gz - 0.045, gz, 'metal', 0xf0bd2e);
  }
  pano('frente', 11.98, 12.01, 0.03, 2.55, gz - 0.05, 'metal', 0x8a6310);

  // ---------- Rear (inferred) ----------
  for (const x of [1.2, 4.1, 7.0]) {
    ventana('fondo', x, x + 1.8, 3.95, 5.1, ZB, { ...V, nx: 3, ny: 1 });
  }
  for (const x of [1.5, 5.6, 9.8]) {
    ventana('fondo', x, x + 1.8, 1.1, 2.3, 21.95, { ...V, nx: 3, ny: 1 });
  }

  // ---------- Rooftop V-shaped billboard ----------
  const L = [3.5, 1.9], A = [5.8, 0.45], R = [7.65, 2.3];
  const YB = 6.05, YT = 7.9, H = YT - YB, NAR = 0xe0ad69;
  for (const p of [L, [5.8, 0.55], R]) caja(p[0] - 0.05, p[0] + 0.05, 5.6, YT - 0.03, p[1], p[1] + 0.1, 'metal', 0x2a2724);
  cuad([L[0], YB, L[1]], [R[0], YB, R[1]], [R[0], YT, R[1]], [L[0], YT, L[1]], 'metal', 0x6d6a62);
  cuad([L[0], YT, L[1]], [A[0], YT, A[1]], [R[0], YT, R[1]], [L[0], YT, L[1]], 'metal', 0x77736a);
  cuad([L[0], YB, L[1]], [A[0], YB, A[1]], [R[0], YB, R[1]], [L[0], YB, L[1]], 'metal', 0x3a3732);

  // block letters: axis strokes and diagonals in a 1 x 1 cell
  const T = 0.24;
  const SEG = {
    t: [0, 1 - T * 0.8, 1, 1], m: [0, 0.5 - T * 0.4, 1, 0.5 + T * 0.4], b: [0, 0, 1, T * 0.8],
    l: [0, 0, T, 1], r: [1 - T, 0, 1, 1], u: [0, 0.5, T, 1], v: [1 - T, 0.5, 1, 1],
    w: [1 - T, 0, 1, 0.5], c: [0.5 - T / 2, 0, 0.5 + T / 2, 1],
    p: [0.35, 0.3, 0.65, 1], q: [0.35, 0, 0.65, 0.17], a: [0.35, 1.08, 0.75, 1.25]
  };
  const DIAG = {
    n: [0, 1, 1 - T, 0], x: [0, 1, 1 - T, 0], y: [1 - T, 1, 0, 0],
    i: [0, 1, 0.5 - T / 2, 0], j: [1 - T, 1, 0.5 - T / 2, 0], k: [0.1, 0.5, 1 - T, 0]
  };
  const LET = {
    S: 'tmbuw', U: 'lrb', 'Ú': 'lrba', P: 'ltmv', E: 'ltmb', R: 'ltmvk', N: 'lrn', V: 'ij',
    O: 'lrtb', A: 'lrtm', D: 'lrtb', X: 'xy', C: 'ltb', L: 'lb', T: 'tc', '!': 'pq'
  };

  const panel = (P, Q) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], len = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / len, nz = -dx / len;
    const pt = (u, v, o) => [P[0] + dx * u / len + nx * o, YB + v, P[1] + dz * u / len + nz * o];
    const rect = (u0, v0, u1, v1, o, col) =>
      cuad(pt(u0, v0, o), pt(u1, v0, o), pt(u1, v1, o), pt(u0, v1, o), 'liso', col);
    rect(0, 0, len, H, 0, NAR);
    // dark edge frame
    rect(0, 0, len, 0.04, 0.012, NEGRO);
    rect(0, H - 0.04, len, H, 0.012, NEGRO);
    rect(0, 0, 0.04, H, 0.012, NEGRO);
    rect(len - 0.04, 0, len, H, 0.012, NEGRO);
    // green puzzle pieces around the border
    const puz = (fu, fv, s) => {
      const u = fu * len, v = fv * H, col = 0x5c9a3c;
      rect(u - s, v - s * 0.55, u + s, v + s * 0.55, 0.014, col);
      rect(u - s * 0.6, v - s * 0.9, u - s * 0.05, v + s * 0.9, 0.016, col);
      rect(u + s * 0.25, v - s * 0.75, u + s * 0.65, v + s * 0.75, 0.016, col);
      rect(u - s * 0.45, v - s * 0.12, u + s * 0.45, v + s * 0.12, 0.018, 0x2f5a26);
    };
    puz(0.12, 0.88, 0.19); puz(0.49, 0.89, 0.17); puz(0.87, 0.87, 0.2);
    puz(0.1, 0.52, 0.17); puz(0.91, 0.48, 0.18);
    puz(0.12, 0.13, 0.19); puz(0.87, 0.13, 0.19);
    // lettering
    const texto = (s, uc, v, w, h, gap, col) => {
      let u = uc - (s.length * (w + gap) - gap) / 2;
      for (const ch of s) {
        for (const k of (LET[ch] || '')) {
          if (SEG[k]) {
            const g = SEG[k];
            rect(u + g[0] * w, v + g[1] * h, u + g[2] * w, v + g[3] * h, 0.024, col);
          } else {
            const d = DIAG[k];
            cuad(pt(u + d[2] * w, v + d[3] * h, 0.026), pt(u + (d[2] + T) * w, v + d[3] * h, 0.026),
              pt(u + (d[0] + T) * w, v + d[1] * h, 0.026), pt(u + d[0] * w, v + d[1] * h, 0.026), 'liso', col);
          }
        }
        u += w + gap;
      }
    };
    texto('SÚPER', len / 2, 1.13, 0.23, 0.29, 0.055, NEGRO);
    texto('NUEVO', len / 2, 0.76, 0.25, 0.3, 0.055, NEGRO);
    texto('USADOS', len / 2, 0.47, 0.12, 0.17, 0.045, 0x54351f);
    texto('EXCELENTES!', len / 2, 0.24, 0.09, 0.14, 0.035, 0x7a5a38);
  };
  panel(L, A);
  panel(A, R);
  // thick black edge at the apex
  caja(A[0] - 0.05, A[0] + 0.05, YB - 0.03, YT + 0.03, A[1] - 0.04, A[1] + 0.12, 'metal', 0x171614);
}
