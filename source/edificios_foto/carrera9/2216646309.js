export const medidas = { ancho: 7.7, fondo: 8.3, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe3d3a0, CREMA2 = 0xd8c792, ROJO = 0x9a4a3c, ROJO2 = 0x7f3a30;
  const BLANCO = 0xe6e6e2, GRIS = 0xc9c8c2, VID = 0x8f9aa2, VOSC = 0x39434a, NEGRO = 0x1d1f21;
  const X = 7.4;      // right wall plane
  const F = -0.3;     // front plane of the upper floors
  const XB = 7.6;     // projecting band, right side
  const FB = -0.45;   // projecting band, front
  const D = 8.3;

  // ---------- massing ----------
  caja(0, X, 0, 2.7, 1.0, D, 'liso', CREMA);
  caja(0, 3.8, 0, 2.7, 0, 1.0, 'liso', CREMA);
  caja(5.6, X, 0, 2.7, 0, 1.0, 'liso', CREMA);
  caja(3.8, 5.6, 2.35, 2.7, 0, 1.0, 'liso', CREMA2);
  caja(0, X, 2.7, 5.25, F, D, 'liso', CREMA);
  caja(0, XB, 5.25, 6.5, FB, D, 'liso', CREMA);
  caja(0, X, 6.5, 7.85, F, D, 'liso', BLANCO);
  // roof slab and low rim
  caja(0, 7.7, 7.85, 8.1, -0.55, D, 'concreto', 0xd9d9d4);
  techo(0.15, 7.55, -0.4, D - 0.15, 8.11, 'concreto', 0xb4b3ad);
  caja(0, 7.7, 8.1, 8.2, -0.55, -0.43, 'concreto', 0xdededa);
  caja(7.58, 7.7, 8.1, 8.2, -0.43, D, 'concreto', 0xdededa);
  caja(0, 0.12, 8.1, 8.2, -0.43, D, 'concreto', 0xc4c3bd);
  caja(0.12, 7.58, 8.1, 8.2, D - 0.12, D, 'concreto', 0xc4c3bd);

  // bevel under the projecting band
  const bf = (a, b, c) => cuad([a, 5.08, F], [b, 5.08, F], [b, 5.25, FB], [a, 5.25, FB], 'liso', c);
  const bd = (a, b, c) => cuad([X, 5.08, a], [X, 5.08, b], [XB, 5.25, b], [XB, 5.25, a], 'liso', c);
  const FR = [[0.75, 2.4], [4.45, 6.1]];
  const DR = [[1.4, 3.05], [5.3, 6.95]];
  bf(0, 0.75, CREMA2); bf(0.75, 2.4, ROJO2); bf(2.4, 4.45, CREMA2); bf(4.45, 6.1, ROJO2); bf(6.1, X, CREMA2);
  bd(F, 1.4, CREMA2); bd(1.4, 3.05, ROJO2); bd(3.05, 5.3, CREMA2); bd(5.3, 6.95, ROJO2); bd(6.95, D, CREMA2);
  cuad([X, 5.08, F], [XB, 5.25, F], [XB, 5.25, FB], [X, 5.25, FB], 'liso', CREMA2);

  // ---------- red vertical stripes ----------
  for (const [a, b] of FR) {
    pano('frente', a, b, 5.25, 6.5, FB - 0.012, 'liso', ROJO);
    pano('frente', a, b, 2.7, 5.08, F - 0.012, 'liso', ROJO);
  }
  for (const [a, b] of DR) {
    pano('der', a, b, 5.25, 6.5, XB + 0.012, 'liso', ROJO);
    pano('der', a, b, 2.7, 5.08, X + 0.012, 'liso', ROJO);
  }
  // sill running along the top of the band
  caja(0, XB + 0.03, 6.46, 6.53, FB - 0.03, F, 'liso', GRIS);
  caja(X, XB + 0.03, 6.46, 6.53, F, D, 'liso', GRIS);

  // ---------- helpers ----------
  const P = (cara, a, y, p) => cara === 'frente' ? [a, y, p] : [p, y, a];
  function rombos(cara, a0, a1, y0, y1, p, paso, color) {
    const k = 1.35, W = a1 - a0, H = y1 - y0, g = 0.022;
    for (let c = -k * W + paso / 2; c < H; c += paso) {
      const l = Math.max(a0, a0 - c / k), r = Math.min(a1, a0 + (H - c) / k);
      if (r - l < 0.04) continue;
      const yl = y0 + k * (l - a0) + c, yr = y0 + k * (r - a0) + c;
      cuad(P(cara, l, yl - g, p), P(cara, r, yr - g, p), P(cara, r, yr + g, p), P(cara, l, yl + g, p), 'metal', color);
      const ml = a0 + a1 - l, mr = a0 + a1 - r;
      cuad(P(cara, ml, yl - g, p), P(cara, mr, yr - g, p), P(cara, mr, yr + g, p), P(cara, ml, yl + g, p), 'metal', color);
    }
  }
  function barras(cara, a0, a1, y0, y1, n, p, s, color) {
    for (let i = 0; i <= n; i++) {
      const a = a0 + (a1 - a0 - 0.03) * i / n;
      if (cara === 'frente') caja(a, a + 0.03, y0, y1, p - s, p, 'metal', color);
      else caja(p, p + s, y0, y1, a, a + 0.03, 'metal', color);
    }
  }

  // ---------- third floor: continuous glazing ----------
  ventana('frente', 0.08, 7.32, 6.55, 7.8, F, {vidrio: VID, marco: BLANCO, grosor: 0.06, nx: 10, ny: 1});
  ventana('der', -0.22, 4.8, 6.55, 7.8, X, {vidrio: VID, marco: BLANCO, grosor: 0.06, nx: 7, ny: 1});
  ventana('der', 5.08, 8.0, 6.55, 7.8, X, {vidrio: 0x66717a, marco: BLANCO, grosor: 0.06, nx: 5, ny: 1});
  // casement standing open on the front
  {
    const hx = 3.42, hz = F - 0.05, ex = 2.98, ez = -0.72;
    const q = (t, y) => [hx + (ex - hx) * t, y, hz + (ez - hz) * t];
    const s = (t0, t1, y0, y1, m, c) => cuad(q(t0, y0), q(t1, y0), q(t1, y1), q(t0, y1), m, c);
    s(0, 0.1, 6.6, 7.75, 'metal', BLANCO);
    s(0.9, 1, 6.6, 7.75, 'metal', BLANCO);
    s(0.1, 0.9, 6.6, 6.66, 'metal', BLANCO);
    s(0.1, 0.9, 7.69, 7.75, 'metal', BLANCO);
    s(0.1, 0.9, 6.66, 7.69, 'vidrio', 0xa9b4bb);
  }

  // ---------- second floor windows ----------
  ventana('frente', 0.72, 2.32, 3.7, 5.08, F, {vidrio: VOSC, marco: BLANCO, grosor: 0.05, nx: 1, ny: 1});
  for (const a of [1.08, 1.92]) caja(a, a + 0.05, 3.7, 5.08, F - 0.065, F, 'metal', BLANCO);
  rombos('frente', 0.77, 2.27, 3.75, 5.03, F - 0.07, 0.3, BLANCO);
  ventana('frente', 4.4, 6.02, 3.7, 5.08, F, {vidrio: 0x7d7f80, marco: BLANCO, grosor: 0.05, nx: 4, ny: 1});
  barras('frente', 4.48, 5.94, 3.74, 5.04, 12, F, 0.05, 0xc9c5bc);
  for (const [a, b] of DR) {
    ventana('der', a - 0.06, b - 0.12, 3.7, 5.08, X, {vidrio: VOSC, marco: BLANCO, grosor: 0.05, nx: 3, ny: 1});
    rombos('der', a - 0.01, b - 0.17, 3.75, 5.03, X + 0.07, 0.3, BLANCO);
  }
  // vent grille
  caja(1.93, 2.17, 3.12, 3.36, F - 0.04, F, 'metal', 0xd8d2c2);
  pano('frente', 1.96, 2.14, 3.15, 3.33, F - 0.045, 'metal', 0x8b867a);
  for (let i = 0; i < 3; i++) pano('frente', 1.96, 2.14, 3.18 + i * 0.05, 3.2 + i * 0.05, F - 0.05, 'metal', 0xd8d2c2);

  // ---------- front signs ----------
  caja(3.25, 6.45, 2.72, 3.62, F - 0.08, F, 'liso', 0x23272e);
  aviso('frente', 3.27, 4.3, 2.95, 3.6, F - 0.09, 'coflex', {fondo: 0x1c3a6e, tinta: 0xffffff});
  pano('frente', 3.27, 4.3, 2.74, 2.95, F - 0.09, 'liso', 0x2f69a8);
  rejilla(3.3, 4.27, 2.76, 2.93, 5, 1, (a0, a1, y0, y1, i) => {
    pano('frente', a0, a1, y0, y1, F - 0.096, 'liso', [0x6fb7dc, 0xe8eef2, 0x6cae54, 0xe8eef2, 0xe0b52c][i]);
  }, {margenX: 0.02, margenY: 0.01});
  pano('frente', 4.3, 6.43, 2.74, 3.6, F - 0.09, 'liso', 0xe9d52c);
  aviso('frente', 4.72, 6.4, 3.37, 3.59, F - 0.097, "HENRY'S", {fondo: 0xe9d52c, tinta: 0x15171a});
  aviso('frente', 4.62, 6.4, 3.16, 3.37, F - 0.097, 'FERRETERIA', {fondo: 0xe9d52c, tinta: 0x15171a});
  aviso('frente', 4.62, 6.4, 3.02, 3.15, F - 0.097, 'TODO LO QUE NECESITA EN', {fondo: 0xe9d52c, tinta: 0x15171a});
  aviso('frente', 4.62, 6.4, 2.89, 3.02, F - 0.097, 'ELECTRICIDAD, PLOMERIA, TORNILLERIA', {fondo: 0xe9d52c, tinta: 0x15171a});
  aviso('frente', 4.5, 6.43, 2.74, 2.88, F - 0.097, 'Av Cl 9 No 18 A - 06', {fondo: 0xc4532c, tinta: 0xffffff});
  // handyman mascot
  pano('frente', 4.36, 4.56, 2.8, 3.1, F - 0.1, 'liso', 0x27508f);
  pano('frente', 4.34, 4.58, 3.1, 3.32, F - 0.1, 'liso', 0x3a6fb5);
  pano('frente', 4.4, 4.53, 3.32, 3.44, F - 0.1, 'liso', 0xd79f78);
  pano('frente', 4.38, 4.55, 3.44, 3.52, F - 0.1, 'liso', 0xe08a24);

  // ---------- front ground floor ----------
  // barred window over a painted brick base
  pano('frente', 0, 1.85, 0, 2.7, -0.01, 'liso', ROJO2);
  ventana('frente', 0.05, 1.8, 1.08, 2.45, 0, {vidrio: 0x4b4a47, marco: BLANCO, grosor: 0.06, nx: 2, ny: 1});
  barras('frente', 0.1, 1.75, 1.1, 2.43, 13, 0, 0.09, BLANCO);
  for (const y of [1.08, 1.75, 2.41]) caja(0.05, 1.8, y, y + 0.04, -0.1, 0, 'metal', BLANCO);
  caja(0.03, 1.82, 0, 1.06, -0.06, 0, 'liso', ROJO);
  for (let r = 0; r <= 6; r++) {
    const y = 0.01 + r * 0.17;
    pano('frente', 0.03, 1.82, y, y + 0.025, -0.068, 'liso', BLANCO);
    if (r < 6) for (let i = 0; i < 5; i++) {
      const a = 0.04 + i * 0.4 + (r % 2) * 0.2;
      if (a < 1.79) pano('frente', a, a + 0.025, y + 0.025, y + 0.17, -0.068, 'liso', BLANCO);
    }
  }
  caja(1.78, 1.84, 0, 1.08, -0.08, 0, 'metal', BLANCO);
  // posters
  aviso('frente', 0.32, 0.68, 1.62, 2.12, -0.105, 'OFERTA', {fondo: 0x5e9fc4, tinta: 0xffffff});
  aviso('frente', 0.72, 1.2, 1.62, 1.95, -0.105, 'FERRETERIA', {fondo: 0xb5281f, tinta: 0xf3d530});
  pano('frente', 2.08, 2.46, 1.5, 2.1, -0.015, 'liso', 0xd9d8c8);
  pano('frente', 2.12, 2.42, 1.55, 1.85, -0.022, 'liso', 0x3f6a55);
  pano('frente', 2.6, 3.05, 1.55, 2.3, -0.015, 'liso', 0x2a5560);
  pano('frente', 2.66, 2.99, 1.62, 1.85, -0.022, 'liso', 0xc6d2c8);

  // shop entrance: real recess with display cases
  pano('frente', 3.8, 5.6, 0, 2.35, 0.985, 'liso', NEGRO);
  ventana('frente', 4.72, 5.0, 0.05, 2.1, 0.98, {vidrio: 0x20262a, marco: 0x55585a, grosor: 0.03});
  caja(3.84, 4.68, 0, 1.75, 0.55, 0.98, 'liso', 0x4a4d4e);
  ventana('frente', 3.86, 4.66, 0.3, 1.72, 0.55, {vidrio: 0x5d6b70, marco: 0xc7c9c8, grosor: 0.04, saliente: 0.03, nx: 2, ny: 4});
  caja(4.98, 5.56, 0, 2.0, 0.4, 0.98, 'liso', 0x4a4d4e);
  ventana('frente', 5.0, 5.54, 0.2, 1.96, 0.4, {vidrio: 0x5d6b70, marco: 0xc7c9c8, grosor: 0.04, saliente: 0.03, nx: 1, ny: 5});
  // rolled shutter, guides and red jambs
  caja(3.8, 5.6, 2.15, 2.4, -0.05, 0.25, 'metal', 0xbdbdb6);
  for (let i = 0; i < 4; i++) pano('frente', 3.82, 5.58, 2.18 + i * 0.055, 2.195 + i * 0.055, -0.056, 'metal', 0x85857f);
  caja(3.74, 3.8, 0, 2.4, -0.04, 0.1, 'metal', 0x9b9b95);
  caja(5.6, 5.68, 0, 2.4, -0.04, 0.1, 'metal', 0x9b9b95);
  caja(5.68, 6.0, 0, 2.7, -0.05, 0, 'liso', ROJO);
  // second, narrower shop bay beside the corner
  ventana('frente', 6.1, 6.95, 0.1, 2.3, 0, {vidrio: 0x2b3135, marco: 0x8d4035, grosor: 0.06, nx: 2, ny: 3});
  pano('frente', 6.0, X, 2.4, 2.7, -0.012, 'liso', ROJO);

  // ---------- right side (second street) ----------
  // long yellow sign
  caja(X, X + 0.09, 2.7, 3.4, 0.3, 4.3, 'liso', 0xd9c31f);
  aviso('der', 0.32, 4.28, 2.72, 3.38, X + 0.1, 'FERRETERIA', {fondo: 0xf0d820, tinta: 0xb02a20});
  // street plate near the corner
  caja(X, X + 0.03, 2.95, 3.15, -0.22, 0.2, 'metal', 0x6d4a3a);
  // red base and barred window
  pano('der', 0.75, 5.05, 0, 1.0, X + 0.012, 'liso', ROJO);
  pano('der', 4.65, 5.05, 1.0, 2.7, X + 0.012, 'liso', ROJO);
  ventana('der', 0.85, 3.4, 1.05, 2.42, X, {vidrio: 0x5a6063, marco: BLANCO, grosor: 0.06, nx: 4, ny: 1});
  barras('der', 0.9, 3.35, 1.08, 2.4, 18, X, 0.09, BLANCO);
  for (const y of [1.05, 1.72, 2.38]) caja(X, X + 0.1, y, y + 0.04, 0.85, 3.4, 'metal', BLANCO);
  // small notices on the grille
  pano('der', 1.65, 1.95, 1.45, 1.95, X + 0.108, 'liso', 0x4d86b0);
  pano('der', 2.3, 2.65, 1.5, 1.85, X + 0.108, 'liso', 0xc0402c);
  // meter box
  caja(X, X + 0.12, 1.5, 2.15, 4.5, 4.9, 'metal', 0xd2d3cf);
  ventana('der', 4.58, 4.82, 1.78, 2.06, X + 0.12, {vidrio: VOSC, marco: 0x9da09e, grosor: 0.03, saliente: 0.02});
  // white garage gate
  ventana('der', 5.1, 7.5, 0.85, 2.42, X, {vidrio: 0x6d7375, marco: BLANCO, grosor: 0.07, nx: 4, ny: 1});
  caja(X, X + 0.06, 0, 0.85, 5.1, 7.5, 'metal', 0xdcdcd7);
  rejilla(5.1, 7.5, 0.05, 0.85, 4, 1, (a0, a1, y0, y1) => {
    pano('der', a0, a1, y0, y1, X + 0.067, 'metal', 0xc8c9c4);
  }, {margenX: 0.06, margenY: 0.06});
  barras('der', 5.15, 7.45, 0.85, 2.4, 20, X, 0.09, BLANCO);
  for (const y of [0.83, 1.6, 2.38]) caja(X, X + 0.1, y, y + 0.05, 5.1, 7.5, 'metal', BLANCO);
  caja(X, X + 0.1, 0, 2.42, 6.27, 6.33, 'metal', GRIS);
  pano('der', 5.05, 7.55, 2.42, 2.7, X + 0.012, 'liso', CREMA2);
  pano('der', 7.55, 7.85, 0, 0.35, X + 0.012, 'liso', ROJO);
  // rainwater pipe at the far end
  caja(X, X + 0.08, 0, 5.1, 8.16, 8.24, 'metal', 0xb9b3a0);

  // ---------- hidden sides: plain party walls ----------
  pano('fondo', 0, X, 0, 5.25, D, 'concreto', 0xb9b2a0);
  pano('izq', 0, D, 0, 2.7, 0, 'concreto', 0xb9b2a0);
}
