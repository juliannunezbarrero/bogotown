export const medidas = { ancho: 54, fondo: 15, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0705a, LAD2 = 0xa56650, GRIS = 0x92918b, BLANCO = 0xe4e5e1;
  const VID = 0x8398a0, ROJO = 0x9c3f38, CUB = 0x8b8984, COP = 0x9b6150;
  const BASE = 3.6, PISO = 3.9, CUBIERTA = 16.2, TOPE = 17.2;
  const F = 0.6, B = 14.4; // front and back planes of the main block
  const op = { vidrio: VID, marco: BLANCO, grosor: 0.09, saliente: 0.07 };
  const win = (cara, a0, a1, y0, y1, p, nx) =>
    ventana(cara, a0, a1, y0, y1, p, Object.assign({}, op, { nx: nx, ny: 1 }));

  // vertical wall between two plan points
  const muro = (a, b, y0, y1, mat, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  // horizontal cap over a triangular corner
  const tapa = (a, b, c, y, mat, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]],
         [(a[0] + c[0]) / 2, y, (a[1] + c[1]) / 2], mat, col);

  // ---------- MAIN BLOCK: grey plinth + three brick storeys ----------
  caja(1.5, 34.5, 0, BASE, F, B, 'concreto', GRIS);
  caja(1.5, 34.5, BASE, CUBIERTA, F, B, 'ladrillo', LAD);
  caja(0, 1.5, 0, CUBIERTA, 3.1, 12, 'ladrillo', LAD);

  // chamfered left corners
  muro([0, 3.1], [1.5, F], 0, BASE, 'concreto', GRIS);
  muro([0, 3.1], [1.5, F], BASE, TOPE, 'ladrillo', LAD);
  tapa([0, 3.1], [1.5, F], [1.5, 3.1], CUBIERTA, 'concreto', CUB);
  muro([0, 12], [1.5, B], 0, BASE, 'concreto', GRIS);
  muro([0, 12], [1.5, B], BASE, TOPE, 'ladrillo', LAD);
  tapa([0, 12], [1.5, B], [1.5, 12], CUBIERTA, 'concreto', CUB);

  // roof deck and brick parapet
  techo(1.5, 34.5, F, B, CUBIERTA + 0.02, 'concreto', CUB);
  techo(0, 1.5, 3.1, 12, CUBIERTA + 0.02, 'concreto', CUB);
  caja(1.5, 34.5, CUBIERTA, TOPE, F, F + 0.25, 'ladrillo', LAD);
  caja(1.5, 34.5, CUBIERTA, TOPE, B - 0.25, B, 'ladrillo', LAD);
  caja(0, 0.25, CUBIERTA, TOPE, 3.1, 12, 'ladrillo', LAD);
  caja(34.25, 34.5, CUBIERTA, TOPE, F + 0.25, B - 0.25, 'ladrillo', LAD);
  // thin coping, with the small projecting tip at the right corner
  caja(1.5, 34.5, TOPE, TOPE + 0.1, F - 0.06, F + 0.31, 'ladrillo', COP);
  caja(1.5, 34.5, TOPE, TOPE + 0.1, B - 0.31, B + 0.04, 'ladrillo', COP);
  caja(0, 0.31, TOPE, TOPE + 0.1, 3.1, 12, 'ladrillo', COP);
  caja(34.19, 34.5, TOPE, TOPE + 0.1, F + 0.31, B - 0.31, 'ladrillo', COP);
  caja(33.9, 34.5, TOPE - 0.35, TOPE + 0.2, 0.15, F + 0.3, 'ladrillo', COP);

  // main facade windows: narrow / wide / extra wide / wide
  for (let f = 0; f < 3; f++) {
    const y0 = BASE + f * PISO + 1.15, y1 = y0 + 1.85;
    win('frente', 1.3 + 0.4, 4.4, y0, y1, F, 2);
    if (f === 0) win('frente', 11.4, 13.4, y0 + 0.45, y1, F, 2);
    else win('frente', 6.2, 13.3, y0, y1, F, 4);
    win('frente', 15.3, 23.4, y0, y1, F, 5);
    win('frente', 26.5, 32.6, y0, y1, F, 3);
  }
  // a few sashes standing open, seen dark in the photos
  pano('frente', 15.45, 16.75, BASE + 1.27, BASE + 2.88, F + -0.09, 'vidrio', 0x353d42);
  pano('frente', 26.65, 27.7, BASE + 1.27, BASE + 2.88, F + -0.09, 'vidrio', 0x353d42);

  // left side: windows, service doors and the residence sign
  for (let f = 0; f < 3; f++) {
    const y0 = BASE + f * PISO + 1.15;
    win('izq', 4.3, 6.7, y0, y0 + 1.85, 0, 2);
    win('izq', 8.5, 10.9, y0, y0 + 1.85, 0, 2);
  }
  caja(0, 0.12, BASE - 0.12, BASE + 0.05, 3.1, 12, 'concreto', GRIS);
  aviso('izq', 5.2, 9.9, 2.45, 3.45, -0 + 0, 'Colina del Norte', { fondo: 0xf0f1ec, tinta: 0x2f5a68 });
  win('izq', 4.2, 6.2, 0.4, 2.1, 0, 2);
  win('izq', 9.2, 10.5, 0.05, 2.25, 0, 1);

  // back facade
  for (let f = 0; f < 3; f++) {
    const y0 = BASE + f * PISO + 1.15;
    rejilla(2.2, 33.8, y0, y0 + 1.85, 6, 1, (a0, a1, b0, b1) => {
      win('fondo', a0, a1, b0, b1, B, 3);
    }, { margenX: 0.9, margenY: 0 });
  }

  // ---------- RECESSED BLANK BRICK LINK ----------
  const LT = 15.3;
  caja(34.5, 39.5, 0, BASE, 4, B, 'concreto', GRIS);
  caja(34.5, 39.5, BASE, LT, 4, B, 'ladrillo', LAD2);
  techo(34.5, 39.5, 4, B, LT + 0.02, 'concreto', CUB);
  caja(34.5, 39.5, LT, LT + 0.35, 4, 4.25, 'ladrillo', COP);
  caja(34.5, 39.5, LT, LT + 0.35, B - 0.25, B, 'ladrillo', COP);
  caja(39.25, 39.5, LT, LT + 0.35, 4.25, B - 0.25, 'ladrillo', COP);
  for (let f = 0; f < 3; f++) {
    const y0 = BASE + f * PISO + 1.15;
    win('fondo', 36, 38, y0, y0 + 1.6, B, 2);
  }

  // ---------- LOWER RIGHT BLOCK: two storeys over the plinth ----------
  const RT = 11.8, RF = 0.3;
  const P = [39.5, 4.5], Q = [43, RF], R = [52.4, RF], S = [54, 3.1], T = [54, 12.1], U = [52.4, B];
  const tramos = [[0, BASE, 'concreto', GRIS], [BASE, RT, 'ladrillo', LAD]];
  for (const [y0, y1, m, c] of tramos) {
    caja(43, 52.4, y0, y1, RF, B, m, c);
    caja(39.5, 43, y0, y1, 4.5, B, m, c);
    caja(52.4, 54, y0, y1, 3.1, 12.1, m, c);
    muro(P, Q, y0, y1, m, c);
    muro(R, S, y0, y1, m, c);
    muro(T, U, y0, y1, m, c);
  }

  // pale roof slab with a shallow projecting fascia
  const RS = RT + 0.5;
  caja(43, 52.4, RT, RS, 0.05, B, 'liso', BLANCO);
  caja(39.5, 43, RT, RS, 4.5, B, 'liso', BLANCO);
  caja(52.4, 54, RT, RS, 3.1, 12.1, 'liso', BLANCO);
  muro(P, [43, 0.05], RT, RS, 'liso', BLANCO);
  muro(R, S, RT, RS, 'liso', BLANCO);
  muro(T, U, RT, RS, 'liso', BLANCO);
  tapa(P, [43, 0.05], [43, 4.5], RS, 'liso', BLANCO);
  tapa(R, S, [52.4, 3.1], RS, 'liso', BLANCO);
  tapa(T, U, [52.4, 12.1], RS, 'liso', BLANCO);
  techo(43.3, 52.1, 0.6, B - 0.3, RS + 0.02, 'concreto', 0xa9aaa6);

  // narrow windows on the oblique left face
  const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]);
  const dx = (Q[0] - P[0]) / L, dz = (Q[1] - P[1]) / L;
  const nx = dz, nz = -dx; // outward: left and towards the street
  const oblicuo = (s0, s1, y0, y1, o, mat, col) => {
    const a = [P[0] + dx * s0 + nx * o, P[1] + dz * s0 + nz * o];
    const b = [P[0] + dx * s1 + nx * o, P[1] + dz * s1 + nz * o];
    muro(a, b, y0, y1, mat, col);
  };
  for (let f = 0; f < 2; f++) {
    const y0 = BASE + f * PISO + 1.05, y1 = y0 + 2;
    for (const s of [0.8, 2.2, 3.8]) {
      oblicuo(s, s + 0.85, y0, y1, 0.03, 'liso', BLANCO);
      oblicuo(s + 0.09, s + 0.76, y0 + 0.09, y1 - 0.09, 0.06, 'vidrio', VID);
    }
    // broad street window
    win('frente', 43.8, 51.2, y0, y1, RF, 4);
    // right side and back
    win('der', 4.6, 6.8, y0, y1 - 0.15, 54, 2);
    win('der', 8.4, 10.6, y0, y1 - 0.15, 54, 2);
    win('fondo', 41, 45, y0, y1 - 0.15, B, 3);
    win('fondo', 47, 51, y0, y1 - 0.15, B, 3);
  }
  pano('frente', 45.75, 47.35, BASE + PISO + 1.17, BASE + PISO + 2.93, RF - 0.09, 'vidrio', 0x353d42);

  // red vertical strip at the right end of the facade
  caja(51.95, 52.35, BASE, RT, RF - 0.1, RF, 'liso', ROJO);

  // rear service door
  caja(42, 43.2, 0, 2.3, B, B + 0.06, 'metal', 0x5d6263);
}
