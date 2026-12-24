export const medidas = { ancho: 17.8, fondo: 11.6, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const M = 0xd8c99c, M2 = 0xcbbb8c, V = 0x17332b, VD = 0x1f5a3c;
  const G = 0x4a5a60, MAD = 0x3a2a20, ZOC = 0x8a7c68;
  const T = [0xb5694a, 0xa85f43, 0xbd7756, 0x9c5a42];
  const RX = 14.3, RY = 7.8;
  const h = x => RY - 0.5 * Math.abs(x - RX);
  const hw = x => h(x) - 0.08;
  const mez = (a, b, t, dy) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + dy, a[2] + (b[2] - a[2]) * t];

  // Clay tile roof: e0-e1 is the eave, t0-t1 the upper edge
  function tejado(e0, e1, t1, t0) {
    const len = Math.hypot(e1[0] - e0[0], e1[2] - e0[2]);
    const n = Math.max(2, Math.round(len / 0.28));
    for (let i = 0; i < n; i++) {
      const a = i / n, m = (i + 0.5) / n, b = (i + 1) / n;
      const c = T[(i * 7 + (i % 3)) % 4];
      cuad(mez(e0, e1, a, 0), mez(t0, t1, a, 0), mez(t0, t1, m, 0.08), mez(e0, e1, m, 0.08), 'liso', c);
      cuad(mez(e0, e1, m, 0.08), mez(t0, t1, m, 0.08), mez(t0, t1, b, 0), mez(e0, e1, b, 0), 'liso', c);
    }
    const d = p => [p[0], p[1] - 0.1, p[2]];
    cuad(d(e0), d(e1), d(t1), d(t0), 'liso', MAD);
    cuad(e0, e1, d(e1), d(e0), 'liso', MAD);
    cuad(e0, t0, d(t0), d(e0), 'liso', 0x8c5640);
    cuad(e1, t1, d(t1), d(e1), 'liso', 0x8c5640);
  }

  // ---------- Low left wing ----------
  caja(0.2, 2.95, 0, 2.55, 1.2, 7.8, 'liso', M);
  for (const x of [0.2, 2.95])
    cuad([x, 2.5, 1.2], [x, 2.5, 7.8], [x, 3.8, 4.45], [x, 3.8, 4.35], 'liso', M);
  tejado([0.12, 2.52, 0.85], [3.0, 2.52, 0.85], [3.0, 3.9, 4.4], [0.12, 3.9, 4.4]);
  tejado([0.12, 2.52, 7.85], [3.0, 2.52, 7.85], [3.0, 3.9, 4.4], [0.12, 3.9, 4.4]);
  caja(0.12, 3.0, 3.84, 4.0, 4.3, 4.5, 'liso', 0x9c5a42);
  ventana('frente', 0.6, 2.2, 0.8, 2.2, 1.2, {vidrio: G, marco: V, nx: 4, ny: 1});
  ventana('der', 2.2, 3.6, 0.9, 2.1, 2.95, {vidrio: G, marco: V, nx: 3});
  ventana('fondo', 0.8, 2.2, 0.9, 2.1, 7.8, {vidrio: G, marco: V, nx: 2});

  // ---------- Recessed link ----------
  caja(2.95, 6.2, 0, 2.55, 5.1, 7.8, 'liso', M2);
  inclinado(2.95, 6.2, 2.62, 4.87, 3.2, 7.85, 'metal', 0x71808a);
  pano('frente', 2.95, 6.2, 2.48, 2.62, 4.87, 'metal', 0x59666e);
  inclinado(2.95, 6.2, 2.48, 4.87, 2.55, 5.1, 'liso', MAD);
  pano('fondo', 2.95, 6.2, 2.5, 3.2, 7.8, 'liso', M2);
  for (let i = 0; i <= 8; i++) {
    const x = 3.02 + i * 0.38;
    cuad([x, 2.65, 4.87], [x + 0.05, 2.65, 4.87], [x + 0.05, 3.23, 7.85], [x, 3.23, 7.85], 'metal', 0x93a0a8);
  }
  caja(3.3, 4.15, 0, 2.15, 5.03, 5.12, 'liso', VD);
  ventana('frente', 3.45, 4.0, 1.2, 2.0, 5.03, {vidrio: G, marco: V, saliente: 0.03});
  ventana('frente', 4.5, 5.8, 0.7, 2.15, 5.1, {vidrio: G, marco: V, nx: 3, ny: 2});
  ventana('fondo', 3.8, 5.2, 1.0, 2.1, 7.8, {vidrio: G, marco: V, nx: 2});

  // ---------- Low piece beside the house ----------
  caja(6.2, 9.8, 0, 2.55, 2.25, 7.8, 'liso', M);
  cuad([6.2, 2.5, 2.25], [6.2, 2.5, 7.8], [6.2, 3.22, 4.7], [6.2, 3.22, 4.5], 'liso', M);
  tejado([6.08, 2.52, 1.93], [9.8, 2.52, 1.93], [9.8, 3.32, 4.6], [6.08, 3.32, 4.6]);
  inclinado(6.08, 9.8, 3.32, 4.6, 2.6, 7.85, 'metal', 0x71808a);
  pano('fondo', 6.2, 9.8, 2.5, 2.62, 7.8, 'liso', M);
  ventana('frente', 6.6, 7.6, 0.05, 2.25, 2.25, {vidrio: G, marco: V, nx: 2, ny: 3});
  ventana('frente', 7.9, 9.3, 0.7, 2.25, 2.25, {vidrio: G, marco: V, nx: 3, ny: 2});
  ventana('izq', 2.9, 4.2, 0.8, 2.1, 6.2, {vidrio: G, marco: V, nx: 2, ny: 2});
  ventana('fondo', 7.0, 8.4, 1.0, 2.1, 7.8, {vidrio: G, marco: V, nx: 2});

  // ---------- Main two-storey house with attic ----------
  caja(9.8, 17.6, 0, 2.9, 1.5, 9.5, 'liso', M);
  caja(9.8, 14.0, 0, 2.9, 0.25, 1.5, 'liso', M);
  caja(16.3, 17.6, 0, 2.9, 0.25, 1.5, 'liso', M);
  caja(9.8, 17.6, 2.9, 5.2, 0.25, 9.5, 'liso', M);
  caja(9.8, 13.2, 0, 5.2, 9.5, 11.4, 'liso', M);
  // walls up to the slopes
  const alza = (a, b, z) => cuad([a, 5.2, z], [b, 5.2, z], [b, hw(b), z], [a, hw(a), z], 'liso', M);
  alza(9.8, 13.3, 0.25);
  alza(13.3, RX, 1.3);
  alza(RX, 17.6, 1.3);
  alza(9.8, RX, 9.5);
  alza(RX, 17.6, 9.5);
  alza(9.8, 13.2, 11.4);
  pano('izq', 0.25, 11.4, 5.2, hw(9.8), 9.8, 'liso', M);
  pano('der', 1.3, 9.5, 5.2, hw(17.6), 17.6, 'liso', M);
  pano('der', 0.25, 1.3, 5.2, hw(13.3), 13.3, 'liso', M2);
  pano('der', 9.5, 11.4, 5.2, hw(13.2), 13.2, 'liso', M);

  // main roof, ridge perpendicular to the street
  const izqR = (x0, x1, z0, z1) =>
    tejado([x0, h(x0), z0], [x0, h(x0), z1], [x1, h(x1), z1], [x1, h(x1), z0]);
  izqR(9.4, 13.5, -0.15, 1.0);
  izqR(9.4, RX, 1.0, 7.95);
  izqR(9.72, RX, 7.95, 9.65);
  izqR(9.72, 13.28, 9.65, 11.55);
  izqR(17.78, RX, 1.0, 9.65);
  caja(RX - 0.12, RX + 0.12, 7.7, 7.95, 0.98, 9.67, 'liso', 0x9c5a42);

  // chimney on the right side
  caja(17.05, 17.72, 0, 7.5, 1.35, 2.15, 'liso', M);
  caja(17.0, 17.77, 7.5, 7.62, 1.3, 2.2, 'liso', M2);

  // ---------- Front: left gabled section ----------
  ventana('frente', 10.5, 12.8, 3.45, 4.95, 0.25, {vidrio: G, marco: V, nx: 4, grosor: 0.09});
  pano('frente', 10.6, 10.98, 4.18, 4.22, 0.17, 'liso', V);
  ventana('frente', 11.7, 13.5, 0.75, 2.45, 0.25, {vidrio: G, marco: V, nx: 4, ny: 2});
  tejado([9.7, 2.7, -0.7], [13.95, 2.7, -0.7], [13.95, 3.27, 0.25], [9.7, 3.27, 0.25]);
  for (const x of [9.85, 11.2, 12.5, 13.75])
    cuad([x, 2.6, -0.6], [x, 2.4, 0.25], [x, 3.15, 0.25], [x, 2.66, -0.6], 'liso', MAD);
  // downpipe
  caja(9.8, 9.9, 0, 5.4, 0.15, 0.26, 'metal', V);

  // ---------- Recessed entrance ----------
  caja(14.25, 15.2, 0, 2.3, 1.42, 1.52, 'liso', V);
  ventana('frente', 14.4, 15.05, 1.2, 2.15, 1.42, {vidrio: G, marco: VD, saliente: 0.03});
  ventana('frente', 15.35, 16.15, 0.6, 2.3, 1.5, {vidrio: G, marco: V, nx: 2, ny: 2});
  ventana('frente', 16.5, 17.35, 0.8, 2.4, 0.25, {vidrio: G, marco: V, nx: 2, ny: 2});

  // ---------- Angled bay window, second floor ----------
  const B = [[13.6, 0.25], [14.2, -0.4], [16.8, -0.4], [17.4, 0.25]];
  const banda = (a, b, y0, y1, mat, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  for (let k = 0; k < 3; k++) {
    const a = B[k], b = B[k + 1];
    banda(a, b, 2.9, 3.45, 'liso', M);
    banda(a, b, 3.45, 3.55, 'liso', V);
    banda(a, b, 3.55, 4.95, 'vidrio', G);
    banda(a, b, 4.95, 5.14, 'liso', V);
  }
  cuad([13.6, 2.9, 0.25], [14.2, 2.9, -0.4], [16.8, 2.9, -0.4], [17.4, 2.9, 0.25], 'liso', M2);
  for (const x of [14.2, 14.9, 16.1, 16.8])
    caja(x - 0.05, x + 0.05, 3.45, 5.12, -0.44, -0.36, 'liso', V);
  caja(13.58, 13.68, 3.45, 5.12, 0.17, 0.26, 'liso', V);
  caja(17.32, 17.42, 3.45, 5.12, 0.17, 0.26, 'liso', V);
  // small-paned casements at both ends of the bay
  for (const [s, x0, x1] of [[0, 13.6, 14.2], [1, 17.4, 16.8]]) {
    const P = t => [x0 + (x1 - x0) * t + (s ? 0.02 : -0.02), 0.25 - 0.65 * t - 0.02];
    for (const y of [3.9, 4.25, 4.6]) banda(P(0), P(1), y - 0.02, y + 0.02, 'liso', V);
    banda(P(0.47), P(0.53), 3.55, 4.95, 'liso', V);
  }
  // tiled roof over the bay, reaching the set-back attic wall
  tejado([13.3, 5.22, -0.6], [17.75, 5.22, -0.6], [17.75, 5.8, 1.3], [13.3, 5.8, 1.3]);
  cuad([17.6, 5.2, 0.25], [17.6, 5.2, 1.3], [17.6, 5.72, 1.3], [17.6, 5.4, 0.25], 'liso', M);
  // attic windows
  ventana('frente', 13.75, 14.35, 5.92, 6.95, 1.3, {vidrio: G, marco: MAD});
  ventana('frente', 14.75, 16.3, 5.92, 6.65, 1.3, {vidrio: G, marco: V, nx: 3});

  // ---------- Right side ----------
  ventana('der', 4.1, 5.0, 3.5, 4.9, 17.6, {vidrio: G, marco: MAD, nx: 2});
  ventana('der', 6.6, 7.15, 3.4, 4.6, 17.6, {vidrio: G, marco: MAD});
  ventana('der', 6.3, 7.6, 5.4, 5.75, 17.6, {vidrio: G, marco: MAD, nx: 2});
  ventana('der', 3.9, 7.1, 1.85, 2.45, 17.6, {vidrio: G, marco: V, nx: 8});
  caja(17.55, 17.66, 0, 2.2, 2.5, 3.4, 'liso', MAD);
  caja(17.6, 17.7, 0, 6.0, 9.3, 9.4, 'metal', 0xc9bd98);

  // ---------- Left side, above the low roofs ----------
  ventana('izq', 2.6, 3.2, 3.6, 4.9, 9.8, {vidrio: G, marco: V, ny: 2});
  ventana('izq', 5.2, 5.8, 3.7, 4.9, 9.8, {vidrio: G, marco: V});
  ventana('izq', 8.6, 9.5, 4.1, 4.8, 9.8, {vidrio: G, marco: V, nx: 2});

  // ---------- Back ----------
  ventana('fondo', 10.5, 12.3, 3.5, 4.8, 11.4, {vidrio: G, marco: V, nx: 3});
  ventana('fondo', 10.5, 12.3, 0.9, 2.3, 11.4, {vidrio: G, marco: V, nx: 3});
  ventana('fondo', 14.0, 15.2, 3.5, 4.8, 9.5, {vidrio: G, marco: V, nx: 2});
  ventana('fondo', 15.9, 17.0, 3.5, 4.8, 9.5, {vidrio: G, marco: V, nx: 2});
  ventana('fondo', 15.7, 17.0, 0.9, 2.3, 9.5, {vidrio: G, marco: V, nx: 2});
  ventana('fondo', 14.0, 15.2, 5.8, 6.7, 9.5, {vidrio: G, marco: V, nx: 2});
  caja(14.1, 15.0, 0, 2.2, 9.45, 9.56, 'liso', VD);

  // base course
  pano('frente', 0.2, 2.95, 0, 0.25, 1.18, 'concreto', ZOC);
  pano('frente', 9.9, 14.0, 0, 0.25, 0.23, 'concreto', ZOC);
  pano('frente', 16.3, 17.6, 0, 0.25, 0.23, 'concreto', ZOC);
  pano('der', 3.4, 9.3, 0, 0.25, 17.62, 'concreto', ZOC);
}
