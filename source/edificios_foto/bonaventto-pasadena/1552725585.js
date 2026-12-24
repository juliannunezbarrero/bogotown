export const medidas = { ancho: 13.2, fondo: 19.7, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc9bea3, BEIGE2 = 0xbdb196, BANDA = 0xcfc6ae, JUNTA = 0xa79c83;
  const NEGRO = 0x1d1e20, VID = 0x20262b, GRIS = 0x8b8a82, TEJA = 0xa3a6a4;
  const X0 = 0.1, X1 = 13.1, ZF = 0.9, ZB = 19.6;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 2.7, 0.95, ZB, 'liso', BEIGE);
  caja(X0, X1, 2.7, 5.9, 1.5, ZB, 'liso', BEIGE2);

  // upper front skin, with real recesses for the windows
  caja(X0, X1, 2.65, 4.0, ZF, 1.5, 'liso', BEIGE);
  caja(X0, X1, 5.2, 5.95, ZF, 1.5, 'liso', BANDA);
  caja(X0, 0.7, 4.0, 5.2, ZF, 1.5, 'liso', BEIGE);
  caja(7.7, 8.9, 4.0, 5.2, ZF, 1.5, 'liso', BEIGE);
  caja(9.2, 9.5, 4.0, 5.2, ZF, 1.5, 'liso', BEIGE);
  caja(12.7, X1, 4.0, 5.2, ZF, 1.5, 'liso', BEIGE);
  // splayed reveal at the left window
  cuad([0.7, 4.0, ZF], [1.2, 4.0, 1.5], [1.2, 5.2, 1.5], [0.7, 5.2, ZF], 'liso', BANDA);
  // backing for the right-hand windows
  caja(8.9, 9.2, 4.0, 5.2, 1.2, 1.5, 'liso', NEGRO);
  caja(9.5, 12.7, 4.0, 5.2, 1.2, 1.5, 'liso', NEGRO);

  // ---------- upper windows ----------
  ventana('frente', 1.2, 3.4, 4.02, 5.18, 1.5, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 8.9, 9.2, 4.02, 5.18, 1.2, {vidrio: VID, marco: NEGRO, grosor: 0.04});
  ventana('frente', 9.5, 12.7, 4.02, 5.18, 1.2, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  // sills
  caja(0.7, 2.95, 3.95, 4.02, 0.84, 1.45, 'liso', BANDA);
  caja(8.8, 12.8, 3.95, 4.02, 0.84, 1.15, 'liso', BANDA);

  // ---------- projecting bay ----------
  caja(2.9, 7.8, 2.65, 4.05, 0.02, ZF, 'liso', BEIGE);
  caja(2.86, 7.84, 4.03, 4.09, 0, ZF, 'liso', BANDA);
  caja(3.4, 7.7, 4.05, 5.2, 0.2, 1.5, 'liso', NEGRO);
  ventana('frente', 3.4, 7.7, 4.09, 5.2, 0.2, {vidrio: VID, marco: NEGRO, nx: 4, ny: 1});
  ventana('izq', 0.2, 1.45, 4.09, 5.2, 3.4, {vidrio: VID, marco: NEGRO});
  ventana('der', 0.2, 0.9, 4.09, 5.2, 7.7, {vidrio: VID, marco: NEGRO});
  caja(3.3, 7.9, 5.2, 5.97, 0.02, ZF, 'liso', BANDA);

  // coping
  caja(X0, 3.3, 5.93, 6.0, 0.85, 1.05, 'liso', 0xb4aa94);
  caja(7.9, X1, 5.93, 6.0, 0.85, 1.05, 'liso', 0xb4aa94);
  caja(3.26, 7.94, 5.95, 6.0, 0, 1.05, 'liso', 0xb4aa94);

  // stone panel joints
  for (const x of [1.0, 1.95]) pano('frente', x, x + 0.02, 2.7, 3.94, ZF - 0.01, 'liso', JUNTA);
  for (const x of [8.8, 9.8, 10.8, 11.8, 12.7]) pano('frente', x, x + 0.02, 2.7, 3.94, ZF - 0.01, 'liso', JUNTA);
  for (let i = 1; i < 5; i++) {
    const x = 2.9 + i * 0.98;
    pano('frente', x, x + 0.02, 2.7, 4.02, 0.01, 'liso', JUNTA);
  }
  pano('frente', 8.35, 8.37, 4.0, 5.2, ZF - 0.01, 'liso', JUNTA);
  // shadow line between storeys
  pano('frente', X0, X1, 2.6, 2.65, 0.935, 'liso', 0x8f866f);

  // small spotlights on the fascia
  caja(1.45, 1.57, 5.5, 5.6, 0.75, ZF, 'metal', 0x9a9284);
  caja(5.2, 5.32, 5.55, 5.65, -0.12, 0.02, 'metal', 0x9a9284);
  caja(9.4, 9.52, 5.5, 5.6, 0.75, ZF, 'metal', 0x9a9284);

  // ---------- ground floor ----------
  // high slot window on the left
  ventana('frente', 1.4, 3.1, 2.05, 2.45, 0.95, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1, grosor: 0.05});
  // meter box
  caja(0.95, 1.25, 1.35, 2.0, 0.83, 0.95, 'metal', 0x33363a);
  pano('frente', 1.0, 1.2, 1.65, 1.92, 0.82, 'vidrio', 0x6d7880);

  // louvred garage door
  pano('frente', 3.8, 7.8, 0, 2.45, 0.93, 'metal', NEGRO);
  for (let i = 0; i < 17; i++) {
    const y = 0.1 + i * 0.134;
    caja(3.9, 6.25, y, y + 0.085, 0.88, 0.94, 'metal', GRIS);
    caja(6.4, 7.7, y, y + 0.085, 0.88, 0.94, 'metal', 0x5d5e5b);
  }
  for (const x of [3.8, 5.05, 6.27, 7.7]) caja(x, x + 0.1, 0, 2.45, 0.85, 0.95, 'metal', NEGRO);
  caja(3.8, 7.8, 2.37, 2.47, 0.85, 0.95, 'metal', NEGRO);

  // double entrance door and step
  caja(8.0, 9.75, 0, 0.14, 0.82, 0.95, 'concreto', 0xb5afa2);
  caja(8.1, 9.65, 0.14, 2.45, 0.89, 0.95, 'metal', 0x202123);
  caja(8.85, 8.9, 0.14, 2.45, 0.86, 0.9, 'metal', 0x3a3b3d);
  for (const x of [8.25, 9.05]) {
    pano('frente', x, x + 0.45, 0.35, 1.05, 0.88, 'metal', 0x2d2e31);
    pano('frente', x, x + 0.45, 1.2, 2.25, 0.88, 'metal', 0x2d2e31);
  }
  caja(8.76, 8.8, 1.0, 1.4, 0.83, 0.9, 'metal', 0xa0a0a0);
  caja(8.95, 8.99, 1.0, 1.4, 0.83, 0.9, 'metal', 0xa0a0a0);

  // right window with horizontal security bars
  ventana('frente', 10.1, 12.4, 0.95, 2.35, 0.95, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  for (let i = 1; i < 11; i++) {
    const y = 0.95 + i * 0.127;
    caja(10.12, 12.38, y, y + 0.035, 0.86, 0.9, 'metal', NEGRO);
  }
  for (const x of [10.1, 11.23, 12.36]) caja(x, x + 0.04, 0.95, 2.35, 0.85, 0.95, 'metal', NEGRO);
  caja(10.0, 12.5, 0.88, 0.95, 0.85, 0.95, 'liso', BANDA);

  // base course
  caja(X0, 3.8, 0, 0.12, 0.92, 0.95, 'concreto', 0x8d8272);
  caja(9.75, X1, 0, 0.12, 0.92, 0.95, 'concreto', 0x8d8272);

  // ---------- corrugated roof ----------
  const ZR = 10, YR = 7.1, YE = 6.0, n = 52, w = (X1 - X0) / n;
  for (let i = 0; i < n; i++) {
    const a = X0 + i * w, m = a + w / 2, b = a + w, h = 0.055;
    const c2 = 0x8d9190;
    cuad([a, YE, 0.93], [m, YE + h, 0.93], [m, YR + h, ZR], [a, YR, ZR], 'liso', TEJA);
    cuad([m, YE + h, 0.93], [b, YE, 0.93], [b, YR, ZR], [m, YR + h, ZR], 'liso', c2);
  }
  inclinado(X0, X1, YR, ZR, YE, ZB, 'liso', TEJA);
  caja(X0, X1, YR - 0.05, YR + 0.09, ZR - 0.12, ZR + 0.12, 'liso', 0x8d9190);
  for (const x of [X0, X1]) {
    cuad([x, 5.9, 0.95], [x, YE, 0.95], [x, YR, ZR], [x, 5.9, ZR], 'liso', BEIGE2);
    cuad([x, 5.9, ZR], [x, YR, ZR], [x, YE, ZB], [x, 5.9, ZB], 'liso', BEIGE2);
  }
  pano('fondo', X0, X1, 5.9, YE, ZB, 'liso', BEIGE2);

  // ---------- black water tank ----------
  const cx = 12.15, cz = 2.7, yb = 6.55, yt = 7.8, N = 16;
  caja(11.5, 12.8, 5.9, yb, 2.05, 3.35, 'concreto', 0x55565a);
  const anillo = (r0, y0, r1, y1, col) => {
    for (let i = 0; i < N; i++) {
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)],
           [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)],
           [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'liso', col);
    }
  };
  anillo(0.49, yb, 0.58, yt - 0.14, 0x202225);
  anillo(0.62, yt - 0.14, 0.62, yt, 0x2b2d31);
  anillo(0.58, yt - 0.14, 0.62, yt - 0.14, 0x2b2d31);
  anillo(0.62, yt, 0.12, yt + 0.15, 0x26282b);
  anillo(0.12, yt + 0.15, 0.01, yt + 0.16, 0x26282b);
  // pipe and thin mast beside the tank
  caja(12.86, 12.91, 5.9, 6.75, 1.5, 1.55, 'metal', 0x2a2a2a);
  caja(12.78, 12.98, 6.55, 6.63, 1.48, 1.57, 'metal', 0x2a2a2a);
  caja(11.2, 11.23, 5.9, 7.6, 2.5, 2.53, 'metal', 0x777777);

  // ---------- back facade (inferred) ----------
  for (const [a, b] of [[0.9, 3.1], [4.2, 6.0], [7.2, 9.0], [10.1, 12.3]]) {
    ventana('fondo', a, b, 3.75, 5.1, ZB, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  }
  ventana('fondo', 0.9, 3.1, 0.95, 2.3, ZB, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  ventana('fondo', 4.6, 8.6, 0.05, 2.35, ZB, {vidrio: VID, marco: NEGRO, nx: 4, ny: 1});
  ventana('fondo', 10.1, 12.3, 0.95, 2.3, ZB, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  pano('fondo', X0, X1, 2.65, 2.72, ZB + 0.01, 'liso', JUNTA);
}
