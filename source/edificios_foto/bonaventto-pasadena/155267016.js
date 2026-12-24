export const medidas = { ancho: 10.1, fondo: 24.1, alto: 9.2 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1;
  const WALL = 0xb3b0a6, LIGHT = 0xc4c2b9, DARK = 0x85837b, BAND = 0x96958e;
  const WHITE = 0xe9e9e4, GLASS = 0x39434a, IRON = 0x2b2b2b, SIDE = 0xc9c2b2;

  // ---------- Main massing ----------
  caja(0, W, 0, 6.2, 0.6, 20, 'concreto', WALL);
  caja(0, W, 0, 3.0, 20, 23.9, 'concreto', SIDE);
  caja(0, W, 3.0, 3.15, 20, 23.9, 'concreto', DARK);
  // Projecting upper volumes
  caja(0, 3.7, 2.65, 5.4, 0, 0.6, 'concreto', WALL);
  caja(6.2, W, 2.75, 5.4, 0, 0.6, 'concreto', WALL);
  // Side piers and base of the ground floor
  caja(0, 0.2, 0, 2.65, 0.1, 0.6, 'concreto', WALL);
  caja(9.9, W, 0, 2.75, 0.1, 0.6, 'concreto', WALL);

  // ---------- Windows with dark surround, transom and grille ----------
  function marcoVentana(a0, a1, y0, y1, p, nx, bars){
    const s = 0.13, d = 0.12;
    caja(a0 - s, a1 + s, y1, y1 + s, p - d, p, 'liso', DARK);
    caja(a0 - s, a1 + s, y0 - s, y0, p - d, p, 'liso', DARK);
    caja(a0 - s, a0, y0, y1, p - d, p, 'liso', DARK);
    caja(a1, a1 + s, y0, y1, p - d, p, 'liso', DARK);
    ventana('frente', a0, a1, y0, y1, p, {vidrio: GLASS, marco: WHITE, nx: nx, ny: 1});
    const yt = y1 - (y1 - y0) * 0.24;
    caja(a0, a1, yt - 0.03, yt + 0.03, p - 0.07, p, 'liso', WHITE);
    for (let i = 1; i < bars; i++) {
      const x = a0 + (a1 - a0) * i / bars;
      pano('frente', x - 0.012, x + 0.012, y0 + 0.06, yt - 0.03, p - 0.05, 'metal', IRON);
      const yb = y0 + (yt - y0) * (0.25 + 0.22 * (i % 3));
      pano('frente', x - 0.05, x + 0.05, yb, yb + 0.13, p - 0.055, 'metal', i % 2 ? IRON : WHITE);
    }
  }
  marcoVentana(0.5, 3.0, 3.3, 4.9, 0, 3, 16);
  marcoVentana(0.5, 3.2, 0.75, 2.4, 0.6, 3, 16);
  marcoVentana(7.8, 9.65, 3.8, 5.05, 0, 3, 13);

  // ---------- Vertical stair window between fins ----------
  caja(4.35, 4.6, 0, 5.4, 0.15, 0.6, 'concreto', DARK);
  caja(5.3, 5.55, 0, 5.4, 0.15, 0.6, 'concreto', DARK);
  caja(4.6, 5.3, 0, 0.6, 0.3, 0.6, 'concreto', WALL);
  ventana('frente', 4.6, 5.3, 0.6, 5.25, 0.6, {vidrio: GLASS, marco: WHITE, grosor: 0.09, nx: 1, ny: 8});
  for (let i = 0; i < 8; i++) {
    const y = 0.6 + 4.65 * i / 8;
    pano('frente', 4.86, 4.885, y + 0.06, y + 0.52, 0.55, 'metal', IRON);
    pano('frente', 5.03, 5.055, y + 0.06, y + 0.52, 0.55, 'metal', IRON);
  }
  // Angled reveal leading to the right-hand volume
  cuad([5.55, 0, 0.6], [6.2, 0, 0.15], [6.2, 5.4, 0.15], [5.55, 5.4, 0.6], 'concreto', BAND);
  caja(6.2, 6.4, 0, 2.75, 0.15, 0.6, 'concreto', WALL);

  // ---------- Entrance ----------
  caja(6.0, W, 2.62, 2.8, -0.4, 0.6, 'concreto', DARK);
  caja(6.5, 7.75, 0, 2.45, 0.53, 0.6, 'liso', 0xa5a49d);
  caja(6.58, 7.67, 0.05, 2.38, 0.49, 0.6, 'liso', 0xdcdcd6);
  caja(7.48, 7.54, 1.0, 1.2, 0.44, 0.5, 'metal', 0x77777a);
  caja(7.05, 7.2, 1.75, 1.9, 0.47, 0.5, 'liso', 0x8d8d88);
  caja(6.4, 7.85, 0, 0.05, 0.1, 0.6, 'concreto', 0x9a978e);
  caja(7.95, 8.2, 0, 2.62, 0.35, 0.6, 'concreto', DARK);
  ventana('frente', 8.35, 9.75, 1.6, 2.4, 0.6, {vidrio: GLASS, marco: WHITE, nx: 3, ny: 1});
  for (let i = 1; i < 10; i++) {
    const x = 8.35 + 0.14 * i;
    pano('frente', x - 0.01, x + 0.01, 1.66, 2.34, 0.55, 'metal', IRON);
  }
  aviso('frente', 8.2, 9.8, 2.95, 3.55, -0.02, 'Cafi', {fondo: WALL, tinta: 0x173f80});

  // ---------- Ribbed fascia and cornice ----------
  caja(0, W, 5.3, 5.48, -0.2, 0.6, 'concreto', LIGHT);
  caja(0, W, 5.48, 6.1, -0.12, 0.6, 'liso', BAND);
  for (let i = 1; i < 68; i++) {
    const x = W * i / 68;
    pano('frente', x - 0.012, x + 0.012, 5.5, 6.08, -0.13, 'liso', 0x73736e);
  }
  pano('frente', 0, W, 5.94, 5.965, -0.135, 'liso', 0x73736e);
  caja(0, W, 6.1, 6.32, -0.3, 0.95, 'concreto', LIGHT);

  // ---------- Attic with slanted glazing ----------
  caja(0, W - 0.1, 6.2, 8.2, 2.0, 14, 'concreto', BAND);
  caja(W - 0.1, W, 6.2, 8.2, 2.0, 14, 'concreto', SIDE);
  const S = (x, t, o) => [x, 6.3 + 1.9 * t + 0.5 * o, 0.9 + 1.1 * t - 0.87 * o];
  const slope = (x0, x1, t0, t1, o, m, c) =>
    cuad(S(x0, t0, o), S(x1, t0, o), S(x1, t1, o), S(x0, t1, o), m, c);
  slope(0, W, 0, 1, 0, 'liso', BAND);
  for (const x of [0, W]) {
    cuad([x, 6.3, 0.9], [x, 6.3, 2.0], [x, 8.2, 2.0], [x, 8.2, 1.98], 'concreto', x ? SIDE : BAND);
  }
  const groups = [[0.2, 2.95, 4], [3.2, 5.3, 3], [5.55, 9.9, 7]];
  for (const [g0, g1, n] of groups) {
    slope(g0, g1, 0.27, 0.92, 0.03, 'vidrio', 0x6c7c88);
    slope(g0, g1, 0.24, 0.29, 0.06, 'metal', 0x4b4c4b);
    slope(g0, g1, 0.9, 0.94, 0.06, 'metal', 0x4b4c4b);
    for (let i = 0; i <= n; i++) {
      const x = g0 + (g1 - g0) * i / n;
      slope(x - 0.035, x + 0.035, 0.24, 0.94, 0.06, 'metal', 0x4b4c4b);
    }
  }
  // Light piers between the glazing groups
  for (const [a, b] of [[0, 0.17], [2.98, 3.17], [5.33, 5.52], [9.93, W]]) {
    slope(a, b, 0.02, 0.98, 0.08, 'liso', LIGHT);
  }
  // Roof slab and eaves
  caja(0, W, 8.2, 8.4, 1.7, 14.1, 'concreto', 0xa3a29a);
  caja(0, W, 8.32, 8.44, 1.62, 1.78, 'metal', 0x777873);
  techo(0.15, W - 0.15, 1.9, 13.95, 8.41, 'concreto', 0x8c8980);
  baranda('frente', 6.6, 9.9, 8.4, 2.6, {alto: 0.45, color: 0x55565a, cada: 0.8});
  caja(6.9, 7.8, 8.4, 8.75, 5, 6, 'concreto', 0x9b988e);
  caja(5.2, 5.32, 8.4, 9.2, 4, 4.12, 'metal', 0x8b8d8e);

  // ---------- Lower rear roof ----------
  techo(0.15, W - 0.15, 14.1, 19.85, 6.21, 'concreto', 0x8c8980);
  caja(0, 0.15, 6.2, 6.5, 14, 20, 'concreto', SIDE);
  caja(W - 0.15, W, 6.2, 6.5, 14, 20, 'concreto', SIDE);
  caja(0.15, W - 0.15, 6.2, 6.5, 19.85, 20, 'concreto', SIDE);

  // ---------- Back facade ----------
  rejilla(0.8, 9.3, 3.7, 5.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 20, {vidrio: GLASS, marco: WHITE, nx: 3, ny: 1});
  }, {margenX: 0.35, margenY: 0});
  ventana('fondo', 1.2, 4.2, 0.9, 2.3, 23.9, {vidrio: GLASS, marco: WHITE, nx: 3, ny: 1});
  ventana('fondo', 7.0, 9.0, 0.9, 2.3, 23.9, {vidrio: GLASS, marco: WHITE, nx: 2, ny: 1});
  caja(5.1, 6.1, 0, 2.2, 23.85, 23.95, 'liso', 0xd6d6cf);
  ventana('fondo', 1.5, 4.5, 6.8, 7.8, 14, {vidrio: GLASS, marco: WHITE, nx: 4, ny: 1});
  ventana('fondo', 5.6, 8.6, 6.8, 7.8, 14, {vidrio: GLASS, marco: WHITE, nx: 4, ny: 1});

  // ---------- Built-in front planter ----------
  caja(0, 6.1, 0, 0.72, -1.4, -1.22, 'concreto', WALL);
  caja(0, 0.18, 0, 0.72, -1.22, 0.6, 'concreto', WALL);
  caja(5.92, 6.1, 0, 0.72, -1.22, 0.6, 'concreto', WALL);
  caja(0, 6.1, 0.72, 0.8, -1.45, -1.17, 'concreto', LIGHT);
  caja(0.18, 5.92, 0, 0.6, -1.22, 0.3, 'liso', 0x3f5530);
  for (const [a, b] of [[0.25, 2.95], [3.15, 5.85]]) {
    pano('frente', a, b, 0.1, 0.65, -1.42, 'ladrillo', 0xaaa79b);
  }
}
