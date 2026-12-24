export const medidas = { ancho: 9.1, fondo: 23.7, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x95593f, BRICK2 = 0x7d4a36, WHITE = 0xdcd8cd, DARK = 0x33333a;
  const ROOF = 0x44454b, GLASS = 0x46535c, FRAME = 0x25262a, CONC = 0xa39e94, WOOD = 0x4a3024;
  const W = 8.9, M = 4.4;

  // ---- Main volumes ----
  caja(0, W, 0, 2.7, 1.6, 17.5, 'liso', WHITE);            // recessed ground floor
  caja(0, M, 2.7, 5.4, 0.4, 17.5, 'ladrillo', BRICK);      // upper floor, left bay
  caja(M, W, 2.7, 5.4, 0.8, 17.5, 'ladrillo', BRICK);      // upper floor, right bay
  caja(0, W, 5.4, 6.1, 0.8, 17.5, 'liso', DARK);           // dark roof band
  // rear wing, following the stepped lot outline
  caja(0, 4.25, 0, 5.4, 17.5, 23.6, 'ladrillo', BRICK);
  caja(4.25, 5.25, 0, 5.4, 20.45, 23.6, 'ladrillo', BRICK);
  caja(0, 4.25, 5.4, 5.65, 17.5, 23.6, 'concreto', CONC);
  caja(4.25, 5.25, 5.4, 5.65, 20.45, 23.6, 'concreto', CONC);

  // ---- Front eaves and slab edges ----
  caja(0, M, 5.4, 6.1, 0.12, 0.8, 'liso', DARK);
  caja(M, W, 5.4, 6.1, 0.5, 0.8, 'liso', DARK);
  caja(0, M, 2.55, 2.8, 0.3, 1.6, 'concreto', CONC);
  caja(M, W, 2.55, 2.8, 0.7, 1.6, 'concreto', CONC);

  // ---- Brick piers framing the ground floor ----
  caja(0, 0.3, 0, 2.55, 0.4, 1.6, 'ladrillo', BRICK2);
  caja(M - 0.3, M, 0, 2.55, 0.4, 1.6, 'ladrillo', BRICK2);
  caja(M, M + 0.15, 0, 2.55, 0.8, 1.6, 'ladrillo', BRICK2);
  caja(W - 0.3, W, 0, 2.55, 0.8, 1.6, 'ladrillo', BRICK2);

  // ---- Ground floor: garage, entrance and paned window ----
  caja(0.55, 3.85, 0, 2.35, 1.5, 1.6, 'metal', 0x34363a);
  for (let i = 0; i <= 10; i++) {
    const x = 0.6 + i * 0.315;
    caja(x, x + 0.05, 0.05, 2.3, 1.45, 1.5, 'metal', 0x202226);
  }
  caja(4.8, 6.0, 0, 0.14, 1.0, 1.6, 'concreto', CONC);
  caja(4.85, 5.9, 0.14, 2.35, 1.5, 1.6, 'liso', WOOD);
  ventana('frente', 5.5, 5.8, 0.4, 2.2, 1.5, {vidrio: GLASS, marco: WOOD, nx: 1, ny: 4, grosor: 0.05});
  ventana('frente', 6.35, 8.3, 0.3, 2.35, 1.6, {vidrio: GLASS, marco: WOOD, nx: 4, ny: 4, grosor: 0.06});

  // ---- Upper floor windows ----
  ventana('frente', 0.7, 3.7, 3.35, 5.1, 0.4, {vidrio: GLASS, marco: FRAME, nx: 4, ny: 1});
  caja(0.6, 3.8, 3.22, 3.35, 0.28, 0.4, 'concreto', CONC);
  ventana('frente', 5.1, 8.2, 3.35, 5.1, 0.8, {vidrio: GLASS, marco: FRAME, nx: 4, ny: 1});
  caja(5.0, 8.3, 3.22, 3.35, 0.68, 0.8, 'concreto', CONC);

  // ---- Pitched attic roof ----
  const z0 = 0.8, z1 = 4.4, z2 = 5.6, z3 = 9.6, yb = 6.1, yt = 8.0;
  const ys = z => yb + (z - z0) * (yt - yb) / (z1 - z0);
  inclinado(0, W, yb, z0, yt, z1, 'liso', ROOF);
  techo(0, W, z1, z2, yt, 'liso', ROOF);
  cuad([0, yt, z2], [W, yt, z2], [W, yb, z3], [0, yb, z3], 'liso', ROOF);
  for (const x of [0, W]) {
    cuad([x, yb, z0], [x, yt, z1], [x, yt, z2], [x, yb, z3], 'ladrillo', BRICK);
  }
  // sloping glazing with pale frames
  const slope = (a, b, za, zb, d, mat, col) =>
    cuad([a, ys(za) + d, za], [b, ys(za) + d, za], [b, ys(zb) + d, zb], [a, ys(zb) + d, zb], mat, col);
  for (const [a, b] of [[0.75, 3.75], [5.15, 8.15]]) {
    slope(a, b, 1.3, 3.8, 0.025, 'liso', WHITE);
    const n = 3, w = (b - a - 0.1) / n;
    for (let i = 0; i < n; i++) {
      const s = a + 0.1 + i * w;
      slope(s, s + w - 0.1, 1.42, 2.5, 0.05, 'vidrio', 0x65757e);
      slope(s, s + w - 0.1, 2.6, 3.68, 0.05, 'vidrio', 0x65757e);
    }
  }
  // raised white dividing walls on the slope
  for (const x of [0, M - 0.1, W - 0.2]) {
    const r = x + 0.2, h = 0.3;
    for (const q of [x, r]) {
      cuad([q, yb, z0], [q, yb + h, z0], [q, yt + h, z1], [q, yt, z1], 'liso', WHITE);
    }
    cuad([x, yb + h, z0], [r, yb + h, z0], [r, yt + h, z1], [x, yt + h, z1], 'liso', WHITE);
    cuad([x, yb, z0], [r, yb, z0], [r, yb + h, z0], [x, yb + h, z0], 'liso', WHITE);
    caja(x, r, yt, yt + h, z1, z2, 'liso', WHITE);
  }
  // chimney
  caja(6.9, 7.6, 7.3, 8.65, 5.0, 5.7, 'ladrillo', BRICK2);
  caja(6.8, 7.7, 8.65, 8.78, 4.9, 5.8, 'concreto', CONC);

  // ---- Flat rear roof, parapets and water tank ----
  techo(0, W, z3, 17.5, 6.12, 'concreto', 0x8b8780);
  caja(0, 0.15, 6.1, 6.45, z3, 17.5, 'ladrillo', BRICK2);
  caja(W - 0.15, W, 6.1, 6.45, z3, 17.5, 'ladrillo', BRICK2);
  caja(0.15, W - 0.15, 6.1, 6.45, 17.35, 17.5, 'ladrillo', BRICK2);
  caja(1.4, 2.9, 6.1, 6.4, 12.4, 13.9, 'concreto', CONC);
  caja(1.6, 2.7, 6.4, 7.5, 12.6, 13.7, 'liso', 0x222428);
  caja(1.85, 2.45, 7.5, 7.62, 12.85, 13.45, 'liso', 0x222428);

  // ---- Party walls: exposed floor bands ----
  pano('izq', 1.6, 23.5, 2.6, 2.8, 0, 'concreto', CONC);
  pano('der', 1.6, 17.4, 2.6, 2.8, W + 0.01, 'concreto', CONC);

  // ---- Rear facades and patio ----
  ventana('fondo', 5.0, 8.2, 0.2, 2.3, 17.5, {vidrio: GLASS, marco: FRAME, nx: 4, ny: 1});
  ventana('fondo', 5.3, 7.9, 3.5, 4.95, 17.5, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  ventana('der', 18.2, 19.8, 0.9, 2.2, 4.25, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  ventana('der', 18.2, 19.8, 3.6, 4.9, 4.25, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  rejilla(0.5, 4.8, 0.7, 5.2, 2, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 23.6, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.4});
}
