export const medidas = { ancho: 27.9, fondo: 14.8, alto: 20.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0x8f6355, B2 = 0x9a6c5c, BD = 0x74503f, C = 0xa39c90, CD = 0x77736b;
  const V = 0x5d6d75, VC = 0xb4b9b1, VD = 0x2b3236, M = 0x3a3634, T = 0x9a5238;
  const L = 'ladrillo', K = 'concreto';
  const zb = 14.6, xr = 26.9, xl = 0.1;
  const w = (cara, a0, a1, y0, y1, p, vidrio, nx, ny) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio, marco: M, nx: nx || 1, ny: ny || 1 });

  // ---------- main body ----------
  caja(xl, xr, 0, 16.3, 1.5, zb, L, B);
  techo(xl, xr, 1.5, zb, 16.32, K, CD);
  // roof parapets with coping
  caja(xl, 5.1, 16.3, 17.3, 1.5, 1.8, L, B);
  caja(5.1, 5.4, 16.3, 17.3, 0.3, 1.8, L, B);
  caja(5.1, xr, 16, 17.3, 0, 0.3, L, B);
  caja(xl, xl + 0.3, 16.3, 17.3, 1.8, zb, L, B);
  caja(xr - 0.3, xr, 16, 17.3, 0.3, zb, L, B);
  caja(xl + 0.3, xr - 0.3, 16.3, 17.3, zb - 0.3, zb, L, B);
  caja(5.08, xr + 0.05, 17.3, 17.4, -0.05, 0.35, K, C);
  caja(xl, 5.08, 17.3, 17.4, 1.45, 1.85, K, C);
  caja(xl, xl + 0.35, 17.3, 17.4, 1.85, zb, K, C);
  caja(xr - 0.35, xr + 0.05, 17.3, 17.4, 0.35, zb, K, C);
  caja(xl + 0.35, xr - 0.35, 17.3, 17.4, zb - 0.35, zb, K, C);

  // ---------- front layer (upper floors overhang the ground floor) ----------
  caja(5.1, xr, 3.9, 11.8, 0.5, 1.5, L, B);
  caja(5.1, 24.3, 11.8, 16.3, 0.5, 1.5, L, B);
  caja(24.3, xr, 15.9, 16.3, 0.3, 1.5, K, C);

  // left brick pier, with the round-ended opening on the 4th floor
  caja(5.1, 6.4, 3.9, 11.7, 0, 0.5, L, B);
  caja(5.1, 6.4, 12.9, 16, 0, 0.5, L, B);
  caja(5.1, 5.5, 11.7, 12.9, 0, 0.5, L, B);
  const N = 12, r = 0.6;
  for (let i = 0; i < N; i++) {
    const t0 = -Math.PI / 2 + Math.PI * i / N, t1 = -Math.PI / 2 + Math.PI * (i + 1) / N;
    const ya = 12.3 + r * Math.sin(t0), yb = 12.3 + r * Math.sin(t1);
    const xa = 6.1 - r * Math.cos(t0), xb = 6.1 - r * Math.cos(t1);
    cuad([5.5, ya, 0], [xa, ya, 0], [xb, yb, 0], [5.5, yb, 0], L, B);
    cuad([xa, ya, 0], [xa, ya, 0.5], [xb, yb, 0.5], [xb, yb, 0], L, BD);
  }
  w('frente', 5.5, 6.4, 11.7, 12.9, 0.5, VC);

  // left bay, x 6.4 - 10.6
  w('frente', 6.45, 10.55, 13.4, 15.95, 0.5, V, 2);
  caja(6.4, 10.6, 12.9, 13.4, 0.1, 0.5, K, C);
  caja(6.3, 8.6, 13.0, 14.5, -0.5, 0.5, L, B2);
  w('frente', 6.45, 10.55, 10.3, 12.9, 0.5, VC, 3);
  caja(6.4, 10.6, 9.9, 10.3, 0.1, 0.5, K, C);
  caja(7.7, 9.8, 10.1, 11.6, -0.5, 0.5, L, B2);
  w('frente', 6.45, 10.55, 7.3, 9.9, 0.5, VC, 3);
  caja(6.4, 10.6, 6.9, 7.3, 0.1, 0.5, K, C);
  caja(6.3, 8.6, 7.1, 8.6, -0.5, 0.5, L, B2);
  w('frente', 6.45, 10.55, 5.5, 6.9, 0.5, V, 3);
  caja(6.4, 10.6, 3.9, 5.5, 0, 0.5, L, B);

  // brick tower rising above the roof
  caja(10.6, 12.9, 10.1, 17.4, -0.5, 0.5, L, B2);
  caja(10.6, 12.9, 16.3, 20.3, 0.5, 3, L, B2);
  caja(10.6, 12.9, 17.4, 17.5, -0.5, 0.5, K, C);
  caja(10.55, 12.95, 20.3, 20.4, 0.45, 3.05, K, CD);

  // central bay, x 12.9 - 19.2
  w('frente', 12.95, 17.75, 13.6, 15.95, 0.5, V, 4);
  caja(12.9, 17.7, 13.0, 13.6, 0.05, 0.5, K, C);
  w('frente', 12.95, 19, 11.8, 13.0, 0.5, V, 4);
  caja(12.9, 19.2, 10.1, 11.8, 0, 0.5, L, B);
  w('frente', 10.65, 19.9, 7.3, 10.05, 0.5, VC, 7);
  caja(10.6, 20, 7.0, 7.3, 0.1, 0.5, K, C);
  caja(10.6, 12.9, 7.2, 8.7, -0.5, 0.5, L, B2);
  w('frente', 10.65, 19.9, 5.5, 7.0, 0.5, V, 7);

  // right bay: long brick balconies
  caja(17.7, 24.3, 13.0, 14.6, -0.7, 0.5, L, B2);
  caja(17.7, 19.2, 14.6, 16, 0.3, 0.5, L, B);
  w('frente', 19.3, 24.2, 14.6, 15.95, 0.5, V, 3);
  caja(19.0, 19.7, 11.8, 13.0, 0.2, 0.5, L, B);
  w('frente', 19.8, 24.2, 11.8, 13.0, 0.5, V, 4);
  caja(19.2, 27.8, 10.1, 11.8, -0.7, 0.5, L, B2);
  w('frente', 20.1, 25.2, 8.7, 10.05, 0.5, VC, 4);
  caja(20, xr, 7.2, 8.7, -0.7, 0.5, L, B2);
  caja(25.3, xr, 8.7, 10.1, 0.2, 0.5, L, B);
  w('frente', 20.1, 25.2, 5.5, 7.15, 0.5, V, 4);
  caja(25.3, xr, 5.5, 7.2, 0.3, 0.5, L, B);
  caja(10.6, 27.6, 3.9, 5.5, -0.4, 0.5, L, B);

  // recessed loggia and glazed corner on floors 4 and 5
  w('frente', 24.4, 25.5, 11.85, 15.6, 1.5, VD, 1, 2);
  caja(24.3, xr, 13.0, 13.4, 0.1, 1.5, K, C);
  caja(25.7, 26.85, 13.4, 14.0, 0.15, 1.5, K, C);
  caja(25.75, 26.8, 14.0, 15.9, 0.35, 1.5, 'vidrio', V);
  caja(25.75, 26.8, 11.8, 13.0, 0.35, 1.5, 'vidrio', V);
  for (const y of [11.8, 14.0]) {
    const h = y < 13 ? 13 : 15.9;
    caja(26.78, 26.86, y, h, 0.29, 0.37, 'metal', M);
    caja(25.69, 25.77, y, h, 0.29, 0.37, 'metal', M);
  }

  // slanted brick fin at the lower right corner
  caja(xr, 27.3, 5.5, 8.7, -0.4, 2.6, L, B2);
  cuad([27.3, 8.7, -0.4], [27.75, 5.5, -0.4], [27.75, 5.5, 2.6], [27.3, 8.7, 2.6], L, B2);
  cuad([27.3, 8.7, -0.4], [27.75, 5.5, -0.4], [27.3, 5.5, -0.4], [27.3, 8.7, -0.4], L, B2);
  cuad([27.3, 8.7, 2.6], [27.75, 5.5, 2.6], [27.3, 5.5, 2.6], [27.3, 8.7, 2.6], L, B2);
  caja(xr, 27.75, 5.4, 5.5, -0.4, 2.6, L, B);

  // ---------- recessed left wing ----------
  w('frente', 1.2, 3.7, 14.5, 15.8, 1.5, V, 2);
  w('frente', 1.4, 3.8, 11.7, 13.0, 1.5, V, 2);
  w('frente', 1.4, 3.8, 8.6, 10.0, 1.5, VC, 2);
  w('frente', 1.6, 4.4, 5.5, 7.0, 1.5, V, 2);
  w('frente', 1.6, 4.6, 1.2, 3.2, 1.5, VD, 3);

  // ---------- ground floor ----------
  caja(5.1, 13, 0, 0.9, 0, 1.5, L, B);
  caja(16.5, xr, 0, 0.9, 0, 1.5, L, B);
  caja(5.1, 12.8, 0, 0.6, -0.9, 0, L, B2);
  caja(16.7, xr, 0, 0.6, -0.9, 0, L, B2);
  for (let i = 0; i < 5; i++)
    caja(13, 16.5, 0.18 * i, 0.18 * (i + 1), -0.9 + 0.38 * i, 1.5, L, i % 2 ? B : B2);
  caja(17.9, 26.3, 0.9, 3.9, 0.6, 1.5, L, B);
  caja(12.5, 13, 0.9, 3.9, 0.3, 1.5, L, B);
  w('frente', 5.6, 8.6, 1.2, 3.4, 1.5, VD, 3);
  w('frente', 9.2, 12.2, 1.2, 3.4, 1.5, VC, 3);
  w('frente', 13.2, 15.3, 0.92, 3.5, 1.5, VD, 2);
  w('frente', 15.6, 17.6, 0.95, 3.5, 1.5, V, 2);
  caja(14.32, 14.37, 1.6, 2.4, 1.38, 1.48, 'metal', C);

  // ---------- right side ----------
  caja(xr, 27.8, 10.1, 11.8, 0.5, 8.4, L, B2);
  caja(xr, 27.6, 13.0, 14.5, 1.8, 8.4, L, B2);
  caja(xr, 27.6, 7.2, 8.7, 2.6, 8.4, L, B2);
  caja(xr, 27.6, 3.9, 5.5, 0.5, 8.4, L, B);
  const sillas = [5.5, 8.7, 11.8, 14.5];
  const altos = [7.1, 10.0, 12.95, 15.9];
  for (let f = 0; f < 4; f++) {
    w('der', f === 0 ? 2.8 : 1.9, 4.9, sillas[f], altos[f], xr, V, 2);
    w('der', 5.4, 8.2, sillas[f], altos[f], xr, f % 2 ? VC : V, 2);
    w('der', 9.8, 11.2, sillas[f], altos[f], xr, V);
    w('der', 12.2, 13.7, sillas[f], altos[f], xr, V);
  }
  w('der', 3, 5.5, 1.4, 3.2, xr, VD, 2);
  w('der', 8, 10.5, 1.4, 3.2, xr, VD, 2);

  // ---------- left side ----------
  for (let f = 0; f < 4; f++) {
    w('izq', 3.0, 4.4, sillas[f], altos[f], xl, V);
    w('izq', 6.4, 8.6, sillas[f], altos[f], xl, f % 2 ? V : VC, 2);
    w('izq', 10.8, 12.6, sillas[f], altos[f], xl, V, 2);
  }

  // ---------- back ----------
  for (let f = 0; f < 4; f++) {
    rejilla(1, 26, sillas[f], altos[f], 6, 1, (a0, a1, y0, y1, i) => {
      w('fondo', a0, a1, y0, y1, zb, (i + f) % 3 ? V : VC, 2);
    }, { margenX: 0.7, margenY: 0 });
    pano('fondo', xl, xr, sillas[f] - 1.75, sillas[f] - 1.55, zb + 0.02, K, C);
  }
  rejilla(1, 26, 1.2, 3.2, 6, 1, (a0, a1, y0, y1) => {
    w('fondo', a0, a1, y0, y1, zb, VD, 2);
  }, { margenX: 1, margenY: 0 });

  // ---------- set-back penthouse and roof ----------
  // left: glazed attic with sloping glass front
  caja(1.2, 10.6, 16.3, 18.7, 3.6, 12.6, L, B);
  caja(1.0, 10.6, 18.7, 18.85, 3.3, 12.8, 'metal', CD);
  w('frente', 1.4, 10.4, 16.9, 18.6, 3.6, V, 8);
  w('izq', 4, 12.2, 16.9, 18.6, 1.2, V, 6);
  inclinado(1.2, 10.4, 17.4, 2.3, 18.75, 3.4, 'vidrio', 0x8b9a9d);
  for (let i = 0; i <= 8; i++) {
    const x = 1.2 + i * 1.14;
    caja(x, x + 0.07, 16.3, 17.42, 2.25, 2.32, 'metal', C);
    cuad([x, 17.43, 2.3], [x + 0.07, 17.43, 2.3], [x + 0.07, 18.78, 3.4], [x, 18.78, 3.4], 'metal', C);
  }
  caja(1.2, 10.45, 17.36, 17.44, 2.25, 2.35, 'metal', C);
  // centre: low terracotta roof
  caja(10.6, 19.4, 16.3, 18.1, 3, 12.6, L, B);
  w('frente', 13.3, 19.2, 16.8, 18.0, 3, V, 5);
  inclinado(12.9, 19.4, 18.1, 2.5, 18.9, 7.5, L, T);
  inclinado(10.6, 19.4, 18.9, 7.5, 18.1, 12.6, L, T);
  caja(12.9, 19.4, 17.98, 18.12, 2.45, 3, 'liso', T);
  caja(10.6, 19.4, 18.1, 18.85, 7.3, 7.7, L, T);
  // right: concrete slab roof over glazing
  caja(19.4, 25.2, 16.3, 18.6, 2.8, 12.2, L, B);
  w('frente', 19.6, 25, 17.0, 18.5, 2.8, VC, 4);
  w('der', 3.2, 11.8, 17.0, 18.5, 25.2, V, 5);
  caja(19.2, 25.6, 18.6, 19.3, 2.3, 12.5, K, CD);
  // rear glazing
  w('fondo', 1.6, 10.2, 17.0, 18.5, 12.6, V, 6);
  // chimneys
  caja(14.2, 15.0, 16.3, 20.1, 3.2, 4.1, L, B2);
  caja(14.15, 15.05, 20.1, 20.2, 3.15, 4.15, K, CD);
  caja(18.5, 19.1, 16.3, 19.9, 4, 4.6, L, BD);
  caja(18.4, 19.2, 19.9, 20.05, 3.9, 4.7, K, CD);
}
