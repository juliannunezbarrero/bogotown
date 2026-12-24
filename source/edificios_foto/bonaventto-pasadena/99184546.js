export const medidas = { ancho: 11.6, fondo: 21.8, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e6ec, W2 = 0xd6d9e1, TR = 0xf1f2f4, GR = 0x8d939f, FL = 0xa9a7a2;
  const CUR = 0xa9a698, GL = 0x7f8b92, DK = 0x46525a, CLR = 0xbfd0d6, BAR = 0xe9eaec;
  const X0 = 1.0, X1 = 11.6, ZB = 20.3, XT = 4.4, ZT = 16;
  const Y2 = 5.7, Y3 = 8.3;

  // ---------- Main volumes ----------
  caja(0, X1, 0, 0.08, -1.5, ZB, 'concreto', 0xb3b0aa);
  caja(X0, X1, 0, Y2, 0, ZB, 'liso', W);
  caja(XT, X1, Y2, Y3, 0, ZT, 'liso', W);
  techo(X0 + 0.15, XT, 0.15, ZB - 0.15, Y2 + 0.02, 'concreto', FL);
  techo(XT, X1 - 0.15, ZT, ZB - 0.15, Y2 + 0.02, 'concreto', FL);
  techo(XT + 0.15, X1 - 0.15, 0.15, ZT - 0.15, Y3 + 0.02, 'concreto', FL);

  // Low parapets
  caja(X0, XT, Y2, Y2 + 0.25, 0, 0.15, 'liso', W);
  caja(X0, X0 + 0.15, Y2, Y2 + 0.25, 0.15, ZB, 'liso', W);
  caja(X0 + 0.15, X1, Y2, Y2 + 0.25, ZB - 0.15, ZB, 'liso', W);
  caja(XT, X1, Y3, Y3 + 0.12, 0, 0.15, 'liso', TR);
  caja(XT, XT + 0.15, Y3, Y3 + 0.12, 0.15, ZT, 'liso', TR);
  caja(X1 - 0.15, X1, Y3, Y3 + 0.12, 0.15, ZT, 'liso', TR);
  caja(XT + 0.15, X1 - 0.15, Y3, Y3 + 0.12, ZT - 0.15, ZT, 'liso', TR);

  // Grey raised roof with a sloping left flank
  caja(7.4, X1 - 0.2, Y3, 9.3, 2.4, 8.4, 'liso', GR);
  cuad([5.9, Y3, 2.4], [7.4, 9.3, 2.4], [7.4, 9.3, 8.4], [5.9, Y3, 8.4], 'metal', GR);
  cuad([5.9, Y3, 2.4], [7.4, Y3, 2.4], [7.4, 9.3, 2.4], [7.4, 9.3, 2.4], 'liso', GR);
  cuad([5.9, Y3, 8.4], [7.4, Y3, 8.4], [7.4, 9.3, 8.4], [7.4, 9.3, 8.4], 'liso', GR);

  // ---------- Main facade ----------
  const f = (a, b, y0, y1, nx, v) =>
    ventana('frente', a, b, y0, y1, 0, {vidrio: v || CUR, marco: TR, nx: nx || 1, ny: 1});
  // Second storey: wide, narrow, narrow, wide
  f(1.4, 1.9, 3.2, 4.85);
  f(1.9, 4.0, 3.2, 4.85);
  f(4.0, 4.5, 3.2, 4.85);
  f(5.2, 6.0, 3.2, 4.85, 1, GL);
  f(7.1, 7.9, 3.2, 4.85, 1, GL);
  f(8.6, 10.7, 3.2, 4.85, 1);
  f(10.7, 11.2, 3.2, 4.85);
  // Third storey
  f(5.2, 6.0, 5.95, 7.5, 1, CUR);
  f(7.1, 7.9, 5.95, 7.5, 1, CUR);
  f(8.6, 10.6, 5.95, 7.5, 3);
  f(10.75, 11.25, 5.95, 7.5);
  // Ground storey, canopy and entrance
  f(1.4, 4.5, 0.8, 2.2, 5, GL);
  f(7.1, 7.9, 0.8, 2.2, 1, GL);
  f(8.6, 11.2, 0.8, 2.2, 4, GL);
  caja(5.2, 6.3, 0.08, 2.25, -0.06, 0, 'liso', 0x6d5a48);
  ventana('frente', 6.35, 6.75, 0.12, 2.25, 0, {vidrio: GL, marco: TR});
  caja(X0, X1, 2.5, 2.68, -0.6, 0, 'liso', TR);

  // ---------- Left facade ----------
  const l = (a, b, y0, y1, nx, v) =>
    ventana('izq', a, b, y0, y1, X0, {vidrio: v || CUR, marco: TR, nx: nx || 1, ny: 1});
  l(6.4, 9.4, 3.3, 4.85, 4);
  l(10.6, 12.0, 3.3, 4.85, 2, GL);
  l(13.2, 14.6, 3.3, 4.85, 2, GL);
  l(16.2, 18.6, 3.3, 4.85, 3);
  l(2.2, 4.2, 0.9, 2.2, 2, GL);
  l(6.4, 9.4, 0.9, 2.2, 4, GL);
  l(11.0, 13.0, 0.9, 2.2, 2, GL);
  l(16.2, 18.6, 0.9, 2.2, 3, GL);

  // ---------- Corner terrace ----------
  baranda('frente', X0 + 0.1, XT, Y2 + 0.25, 0.08, {alto: 0.75, color: TR, vidrio: CLR});
  baranda('izq', 0.1, 10.2, Y2 + 0.25, X0 + 0.08, {alto: 0.75, color: TR, vidrio: CLR});
  baranda('izq', 15.2, ZB - 0.1, Y2 + 0.25, X0 + 0.08, {alto: 0.75, color: TR, vidrio: CLR});
  ventana('izq', 0.4, 4.8, 5.85, 7.7, XT, {vidrio: DK, marco: TR, nx: 4});
  ventana('izq', 5.8, 8.6, 5.85, 7.7, XT, {vidrio: DK, marco: TR, nx: 3});

  // Sloping glass canopy against the third storey
  cuad([2.3, 7.05, 0.3], [XT, 8.05, 0.3], [XT, 8.05, 5.2], [2.3, 7.05, 5.2], 'vidrio', CLR);
  caja(2.25, 2.35, 6.97, 7.07, 0.3, 5.2, 'metal', TR);
  for (let i = 0; i < 5; i++) {
    const z = 0.3 + i * 1.2;
    cuad([2.3, 7.08, z], [XT, 8.08, z], [XT, 8.08, z + 0.08], [2.3, 7.08, z + 0.08], 'metal', TR);
    cuad([2.3, 6.98, z], [XT, 7.98, z], [XT, 8.08, z], [2.3, 7.08, z], 'metal', TR);
    if (i % 2 === 0) caja(2.26, 2.34, Y2, 7.0, z, z + 0.08, 'metal', TR);
  }

  // Glazed, flat-roofed terrace room towards the back
  const za = 10.4, zb = 15.0, xa = 1.25;
  caja(xa - 0.2, XT, 7.75, 7.95, za - 0.25, zb + 0.25, 'liso', W2);
  for (let i = 0; i < 4; i++) {
    const z = za + i * (zb - za - 0.12) / 3;
    caja(xa, xa + 0.12, Y2, 7.75, z, z + 0.12, 'metal', TR);
  }
  pano('izq', za, zb, Y2, 7.75, xa + 0.06, 'vidrio', CLR);
  pano('frente', xa, XT, Y2, 7.75, za + 0.06, 'vidrio', CLR);
  pano('fondo', xa, XT, Y2, 7.75, zb - 0.06, 'vidrio', CLR);
  caja(2.75, 2.85, Y2, 7.75, za, za + 0.1, 'metal', TR);
  caja(xa, XT, 6.7, 6.78, za, za + 0.1, 'metal', TR);

  // ---------- Back (inferred) ----------
  rejilla(X0 + 0.4, X1 - 0.4, 3.0, 5.2, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, ZB, {vidrio: GL, marco: TR, nx: 2});
  }, {margenX: 0.4, margenY: 0.3});
  rejilla(X0 + 0.4, X1 - 0.4, 0.5, 2.5, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, ZB, {vidrio: GL, marco: TR, nx: 2});
  }, {margenX: 0.4, margenY: 0.2});
  rejilla(XT + 0.3, X1 - 0.3, 5.8, 7.8, 3, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, ZT, {vidrio: GL, marco: TR, nx: 2});
  }, {margenX: 0.35, margenY: 0.15});

  // ---------- White perimeter wall with curved bars ----------
  const FZ = -1.3, FX = 0.2;
  caja(FX, X1, 0, 0.45, FZ, FZ + 0.2, 'liso', W);
  caja(FX, FX + 0.2, 0, 0.45, FZ + 0.2, ZB, 'liso', W);
  // Front piers with stepped shoulders
  [[0.2, 2.0], [4.9, 6.7], [9.0, 9.9]].forEach(([a, b]) => {
    caja(a, b, 0.45, 2.4, FZ - 0.04, FZ + 0.24, 'liso', W);
    caja(b, b + 0.3, 0.45, 2.1, FZ, FZ + 0.2, 'liso', W2);
    if (a > 1) caja(a - 0.3, a, 0.45, 2.1, FZ, FZ + 0.2, 'liso', W2);
  });
  caja(11.35, X1, 0.45, 2.4, FZ - 0.04, FZ + 0.24, 'liso', W);
  // Side piers
  for (let i = 0; i < 7; i++) {
    const a = i === 0 ? FZ + 0.24 : -1 + i * 3.3;
    const b = Math.min(a + 1.1, ZB);
    caja(FX - 0.04, FX + 0.24, 0.45, 2.4, a, b, 'liso', W);
    if (b + 0.3 < ZB) caja(FX, FX + 0.2, 0.45, 2.1, b, b + 0.3, 'liso', W2);
  }
  // Rails
  caja(FX, X1, 2.42, 2.48, FZ + 0.07, FZ + 0.13, 'metal', BAR);
  caja(FX + 0.07, FX + 0.13, 2.42, 2.48, FZ + 0.13, ZB, 'metal', BAR);
  // Front bars, tips leaning outwards
  for (let i = 0; i < 57; i++) {
    const x = 0.3 + i * 0.198;
    caja(x, x + 0.035, 0.45, 2.95, FZ + 0.08, FZ + 0.115, 'metal', BAR);
    cuad([x, 2.93, FZ + 0.09], [x + 0.035, 2.93, FZ + 0.09],
         [x + 0.035, 3.25, -1.46], [x, 3.25, -1.46], 'metal', BAR);
  }
  // Side bars
  for (let i = 0; i < 104; i++) {
    const z = -1.1 + i * 0.205;
    caja(FX + 0.08, FX + 0.115, 0.45, 2.95, z, z + 0.035, 'metal', BAR);
    cuad([FX + 0.09, 2.93, z], [FX + 0.09, 2.93, z + 0.035],
         [0.04, 3.25, z + 0.035], [0.04, 3.25, z], 'metal', BAR);
  }
}
