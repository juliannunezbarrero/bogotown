export const medidas = { ancho: 54.0, fondo: 32.3, alto: 60.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb9b7b2, GRIS2 = 0xa9a7a3, OSC = 0x85827e, LAD = 0xa8623f, LAD2 = 0x945236;
  const VID = 0x8b989e, VID2 = 0xaebbb8, MAR = 0x4a4a4a, NEG = 0x35322f, BAR = 0xa9c4c0;
  const Y0 = 10.2, H = 2.75, N = 17;
  const TOP = Y0 + N * H;      // tower roof slab
  const LOW = Y0 + 8 * H;      // rear lower wing roof slab
  const BOXT = Y0 + 13 * H + 0.55; // top of the lateral brick volumes
  const fy = j => Y0 + j * H;
  const W = 53.8;              // mirror: x -> W - x
  const mx = (m, x) => m ? W - x : x;
  const box = (m, x0, x1, y0, y1, z0, z1, mat, c) =>
    m ? caja(W - x1, W - x0, y0, y1, z0, z1, mat, c) : caja(x0, x1, y0, y1, z0, z1, mat, c);
  const soff = (x0, x1, y, z0, z1, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- Main volumes ----------
  caja(2.2, 51.6, 0, TOP, 6.7, 23, 'concreto', GRIS);
  caja(11.2, 42.6, 0, TOP, 1.6, 6.7, 'concreto', GRIS);
  caja(2.4, 51.4, 0, LOW, 23, 32.1, 'ladrillo', LAD);

  // ---------- Main facade: ground floor ----------
  const cols = [13.2, 17.77, 22.33, 26.9, 31.47, 36.03, 40.6];
  for (let i = 0; i < 7; i++) {
    caja(cols[i] - 0.4, cols[i] + 0.4, 0, 6, 0.6, 1.6, 'concreto', GRIS2);
    if (i < 6) {
      ventana('frente', cols[i] + 0.45, cols[i + 1] - 0.45, 0.3, 5.7, 1.6,
        {vidrio: VID2, marco: MAR, nx: 3, ny: 2});
    }
  }
  // white shop signs with blue and green marks, and the green vertical banner
  for (let i = 1; i < 3; i++) {
    const a = cols[i] + 0.6, b = cols[i + 1] - 0.6;
    caja(a, b, 3.5, 4.6, 1.3, 1.6, 'liso', 0xf0f1f2);
    pano('frente', a + 0.25, a + 0.95, 3.7, 4.4, 1.27, 'liso', 0x24499c);
    pano('frente', a + 1.15, b - 0.3, 4.05, 4.4, 1.27, 'liso', 0x24499c);
    pano('frente', a + 1.15, b - 0.6, 3.7, 3.92, 1.27, 'liso', 0x4fae48);
    ventana('frente', a + 0.8, b - 0.8, 0.05, 2.6, 1.5, {vidrio: VID, marco: 0xd8d8d8, nx: 2});
  }
  caja(cols[1] - 0.3, cols[1] + 0.3, 0.6, 4.8, 0.5, 0.6, 'liso', 0x3fa648);

  // ---------- Main facade: brick band, terrace, brick volumes ----------
  caja(13.2, 40.6, 6, Y0, 0.05, 1.6, 'ladrillo', LAD);
  soff(13.2, 40.6, 6, 0.05, 1.6, GRIS2);
  const louv = [[15.2, 25.6], [28.2, 38.6]];
  for (const [a, b] of louv) {
    pano('frente', a, b, 7.7, 8.7, 0.02, 'liso', NEG);
    for (let k = 1; k < 4; k++) pano('frente', a, b, 7.7 + k * 0.25 - 0.03, 7.7 + k * 0.25 + 0.03, 0, 'metal', 0x6b5a50);
  }
  baranda('frente', 13.3, 40.5, Y0, 0.15, {alto: 1.0, color: 0x9aa5a5, vidrio: BAR});
  ventana('frente', 15.7, 25.2, Y0 + 0.15, Y0 + 2.5, 1.6, {vidrio: VID, marco: MAR, nx: 5});
  ventana('frente', 28.6, 38.1, Y0 + 0.15, Y0 + 2.5, 1.6, {vidrio: VID, marco: MAR, nx: 5});
  pano('frente', 25.4, 28.4, fy(1), TOP, 1.56, 'ladrillo', LAD2);
  for (const a of [15.5, 28.4]) {
    const b = a + 9.9;
    caja(a, b, fy(1), TOP + 0.3, 0.05, 1.6, 'ladrillo', LAD);
    soff(a, b, fy(1), 0.05, 1.6, 0x77706a);
    pano('frente', a + 0.9, b - 0.9, fy(1) + 0.5, TOP - 0.15, 0.01, 'liso', GRIS);
    for (let j = 1; j < N; j++) {
      ventana('frente', a + 0.95, a + 4.88, fy(j) + 0.7, fy(j) + 2.45, 0.01, {vidrio: VID, marco: MAR, nx: 2});
      ventana('frente', a + 5.02, b - 0.95, fy(j) + 0.7, fy(j) + 2.45, 0.01, {vidrio: VID, marco: MAR, nx: 2});
    }
  }

  // ---------- Both flanks (the right one mirrors the visible left one) ----------
  const L = Math.hypot(6.6, 5.1), ux = 6.6 / L, uz = -5.1 / L, nx = 5.1 / L, nz = 6.6 / L;
  for (let m = 0; m < 2; m++) {
    const cara = m ? 'der' : 'izq';
    const X = x => mx(m, x);
    // point on the oblique facade: s along it, d inwards
    const P = (s, d, y) => [X(4.6 + ux * s + nx * d), y, 6.7 + uz * s + nz * d];
    const Q = (s0, d0, s1, d1, y0, y1, mat, c) =>
      cuad(P(s0, d0, y0), P(s1, d1, y0), P(s1, d1, y1), P(s0, d0, y1), mat, c);
    const flat = (s0, d0, s1, d1, y, c) =>
      cuad(P(s0, d0, y), P(s1, d0, y), P(s1, d1, y), P(s0, d1, y), 'liso', c);
    const A = 1.0, B = 7.3;

    // single windows of the grey strip on the main facade
    for (let j = 0; j < N; j++) {
      const a = m ? W - 14.4 : 12.4;
      ventana('frente', a, a + 2.0, fy(j) + 0.65, fy(j) + 2.45, 1.6, {vidrio: VID, marco: MAR});
    }

    // oblique facade: piers and base
    Q(0, 0, A, 0, 0, TOP + 1, 'concreto', GRIS);
    Q(B, 0, L, 0, 0, TOP + 1, 'concreto', GRIS);
    Q(0, -0.03, A, -0.03, 0, 2.7, 'liso', OSC);
    Q(B, -0.03, L, -0.03, 0, 2.7, 'liso', OSC);
    Q(A, 0, B, 0, 5.9, Y0, 'concreto', GRIS);
    Q(A, 0, B, 0, TOP, TOP + 1, 'concreto', GRIS);
    Q(A, 0.5, B, 0.5, 0, 5.9, 'vidrio', VID2);
    Q(A, 0, A, 0.5, 0, 5.9, 'concreto', GRIS2);
    Q(B, 0, B, 0.5, 0, 5.9, 'concreto', GRIS2);
    flat(A, 0, B, 0.5, 5.9, GRIS2);
    for (let k = 0; k <= 5; k++) {
      const s = A + 0.04 + k * (B - A - 0.08) / 5;
      Q(s - 0.04, 0.45, s + 0.04, 0.45, 0, 5.9, 'metal', MAR);
    }
    for (const y of [0.05, 2.6, 4.3, 5.8]) Q(A, 0.44, B, 0.44, y, y + 0.09, 'metal', MAR);
    // louvre
    Q(A + 0.1, -0.03, B - 0.1, -0.03, 8.8, 9.65, 'liso', NEG);
    for (let k = 1; k < 4; k++) Q(A + 0.1, -0.05, B - 0.1, -0.05, 8.8 + k * 0.21 - 0.03, 8.8 + k * 0.21 + 0.03, 'metal', 0x77736e);

    // oblique facade: bays with angled glass and recessed corner
    for (let j = 0; j < N; j++) {
      const y = fy(j), a = y + 0.8, b = y + 2.5;
      Q(A, 0, B, 0, y, a, 'concreto', GRIS);
      Q(A, 0, B, 0, b, y + H, 'concreto', GRIS);
      flat(A, 0, B, 1.0, a, GRIS);
      flat(A, 0, B, 1.0, b, GRIS2);
      Q(A, 0.15, 5.5, 0.15, a, b, 'vidrio', VID);
      Q(5.5, 0.15, 6.3, 1.0, a, b, 'vidrio', VID);
      Q(6.3, 1.0, B, 1.0, a, b, 'concreto', GRIS2);
      Q(B, 0, B, 1.0, a, b, 'concreto', GRIS2);
      Q(A, 0.1, 5.5, 0.1, a, a + 0.1, 'metal', MAR);
      Q(A, 0.1, 5.5, 0.1, b - 0.08, b, 'metal', MAR);
      for (const s of [A + 0.04, 2.6, 5.46]) Q(s - 0.04, 0.09, s + 0.04, 0.09, a, b, 'metal', MAR);
    }
    // roof over the oblique corner
    cuad([X(4.6), TOP, 6.7], [X(11.2), TOP, 1.6], [X(11.2), TOP, 6.7], [X(8), TOP, 6.7], 'concreto', 0x8f8d89);

    // short front return: dark stone base
    pano('frente', Math.min(X(2.2), X(4.6)), Math.max(X(2.2), X(4.6)), 0, 2.7, 6.67, 'liso', OSC);

    // flank, grey strip with paired windows
    ventana(cara, 7.5, 12.6, 0.3, 5.8, X(2.2), {vidrio: VID2, marco: MAR, nx: 4, ny: 3});
    for (let j = 0; j < N; j++) {
      ventana(cara, 7.9, 9.85, fy(j) + 0.6, fy(j) + 2.45, X(2.2), {vidrio: VID, marco: MAR});
      ventana(cara, 10.0, 11.95, fy(j) + 0.6, fy(j) + 2.45, X(2.2), {vidrio: VID, marco: MAR});
    }

    // flank ground floor below the brick band
    box(m, 1.9, 2.6, 0, 6, 13, 28.2, 'concreto', GRIS2);
    ventana(cara, 13.8, 17.4, 0.3, 5.7, X(1.9), {vidrio: VID2, marco: MAR, nx: 3, ny: 3});
    ventana(cara, 18.8, 22.4, 0.3, 3.0, X(1.9), {vidrio: VID2, marco: MAR, nx: 4});
    pano(cara, 18.8, 22.4, 3.5, 5.5, X(1.86), 'liso', 0x5d5b58);
    pano(cara, 23.6, 27.4, 0.05, 3.0, X(1.86), 'metal', 0x8d8a86);

    // brick band with louvre and terrace
    box(m, 0.05, 2.45, 6, Y0, 13, 28.2, 'ladrillo', LAD);
    soff(Math.min(X(0.05), X(2.45)), Math.max(X(0.05), X(2.45)), 6, 13, 28.2, GRIS2);
    pano(cara, 14.2, 26.8, 7.8, 8.7, X(0.03), 'liso', NEG);
    for (let k = 1; k < 4; k++) pano(cara, 14.2, 26.8, 7.8 + k * 0.22 - 0.03, 7.8 + k * 0.22 + 0.03, X(0.01), 'metal', 0x6b5a50);
    baranda(cara, 13.1, 28.1, Y0, X(0.15), {alto: 1.0, color: 0x9aa5a5, vidrio: BAR});
    ventana(cara, 13.4, 20.8, Y0 + 0.15, Y0 + 2.5, X(2.2), {vidrio: VID, marco: MAR, nx: 4});
    ventana(cara, 23.3, 27.8, Y0 + 0.15, Y0 + 2.5, X(2.4), {vidrio: VID, marco: MAR, nx: 3});

    // projecting brick volume, lower than the tower
    box(m, 0.2, 2.2, fy(1), BOXT, 13, 21, 'ladrillo', LAD);
    soff(Math.min(X(0.2), X(2.2)), Math.max(X(0.2), X(2.2)), fy(1), 13, 21, 0x77706a);
    pano(cara, 13.8, 20.2, fy(1) + 0.5, BOXT - 0.7, X(0.16), 'liso', GRIS);
    for (let j = 1; j < N; j++) {
      const p = j < 13 ? X(0.16) : X(2.2);
      ventana(cara, 13.85, 16.93, fy(j) + 0.65, fy(j) + 2.4, p, {vidrio: VID, marco: MAR});
      ventana(cara, 17.07, 20.15, fy(j) + 0.65, fy(j) + 2.4, p, {vidrio: VID, marco: MAR});
    }
    // small windows on the rear grey strip above the lower wing
    for (let j = 9; j < N; j += 1) pano(cara, 21.6, 22.4, fy(j) + 1.0, fy(j) + 2.2, X(2.16), 'vidrio', VID);

    // lower grey wing, projecting over the terrace
    box(m, 0.9, 2.4, fy(1), LOW + 0.5, 21, 28.2, 'concreto', 0xc3c1bd);
    soff(Math.min(X(0.9), X(2.4)), Math.max(X(0.9), X(2.4)), fy(1), 21, 28.2, 0x8a8783);
    for (let j = 1; j < 8; j++) {
      ventana(cara, 22.0, 23.5, fy(j) + 0.7, fy(j) + 2.4, X(0.9), {vidrio: VID, marco: MAR});
      ventana(cara, 25.2, 27.2, fy(j) + 0.7, fy(j) + 2.4, X(0.9), {vidrio: VID, marco: MAR});
      ventana(cara, 29.4, 30.6, fy(j) + 0.7, fy(j) + 2.4, X(2.4), {vidrio: VID, marco: MAR});
    }

    // parapets
    box(m, 2.2, 2.5, TOP, TOP + 1, 6.7, 23, 'concreto', GRIS);
    box(m, 2.5, 4.6, TOP, TOP + 1, 6.7, 7.0, 'concreto', GRIS);
    box(m, 2.4, 2.7, LOW, LOW + 0.9, 23, 32.1, 'ladrillo', LAD);
    baranda(cara, 7, 22.8, TOP + 1, X(2.35), {alto: 0.7, color: 0x8a8a8a, cada: 2});
  }

  // ---------- Back ----------
  for (let j = 8; j < N; j++) {
    for (let i = 0; i < 9; i++) {
      const a = 4.6 + i * 5.1;
      pano('fondo', a, a + 3.4, fy(j) + 0.7, fy(j) + 2.4, 23.05, 'vidrio', VID);
      pano('fondo', a, a + 3.4, fy(j) + 0.58, fy(j) + 0.7, 23.06, 'metal', MAR);
    }
  }
  for (let j = 0; j < 8; j++) {
    for (let i = 0; i < 11; i++) {
      const a = 4.2 + i * 4.3;
      pano('fondo', a, a + 2.4, fy(j) + 0.7, fy(j) + 2.4, 32.14, 'vidrio', VID);
      pano('fondo', a, a + 2.4, fy(j) + 0.58, fy(j) + 0.7, 32.15, 'metal', MAR);
    }
  }
  pano('fondo', 2.4, 51.4, 0, 6, 32.13, 'concreto', GRIS2);
  for (let i = 0; i < 6; i++) pano('fondo', 5 + i * 7.6, 10 + i * 7.6, 0.1, 3.4, 32.16, 'metal', 0x77756f);

  // ---------- Roof ----------
  techo(2.5, 51.3, 7, 22.7, TOP + 0.03, 'concreto', 0x8f8d89);
  techo(11.5, 42.3, 1.9, 7, TOP + 0.03, 'concreto', 0x8f8d89);
  techo(2.7, 51.1, 23, 31.8, LOW + 0.03, 'concreto', 0x8a827a);
  caja(11.2, 42.6, TOP, TOP + 1, 1.6, 1.9, 'concreto', GRIS);
  caja(2.2, 51.6, TOP, TOP + 1, 22.7, 23, 'concreto', GRIS);
  caja(2.4, 51.4, LOW, LOW + 0.9, 31.8, 32.1, 'ladrillo', LAD);
  baranda('frente', 11.4, 42.4, TOP + 1, 1.75, {alto: 0.7, color: 0x8a8a8a, cada: 2});
  caja(19.5, 34.3, TOP, TOP + 3.4, 10, 18.5, 'concreto', GRIS2);
  caja(12, 16, TOP, TOP + 2.2, 12, 17, 'concreto', GRIS);
  caja(38, 42, TOP, TOP + 2.2, 12, 17, 'concreto', GRIS);
  pano('frente', 22, 24, TOP + 0.1, TOP + 2.3, 9.96, 'metal', 0x6c6c6c);
  pano('frente', 26, 32, TOP + 1.6, TOP + 2.6, 9.96, 'liso', NEG);
}
