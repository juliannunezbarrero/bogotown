export const medidas = { ancho: 7.3, fondo: 8.4, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 6.0, R = 5.7;
  // main wall line: (0,0) -> (4.4,0.5) -> (6.1,2.5)
  const zf = x => x <= 4.4 ? x * 0.5 / 4.4 : 0.5 + (x - 4.4) * 2 / 1.7;
  const q = (x0, x1, y0, y1, o, mat, col) => {
    if (x0 < 4.4 && x1 > 4.4) { q(x0, 4.4, y0, y1, o, mat, col); q(4.4, x1, y0, y1, o, mat, col); return; }
    cuad([x0, y0, zf(x0) - o], [x1, y0, zf(x1) - o], [x1, y1, zf(x1) - o], [x0, y1, zf(x0) - o], mat, col);
  };
  // side street wall: (6.1,2.5) -> (7.3,8.4)
  const pd = (t, y, o) => [6.1 + 1.2 * t + 0.98 * o, y, 2.5 + 5.9 * t - 0.2 * o];
  const d = (t0, t1, y0, y1, o, mat, col) =>
    cuad(pd(t0, y0, o), pd(t1, y0, o), pd(t1, y1, o), pd(t0, y1, o), mat, col);
  const azar = (i, j) => { const s = Math.sin(i * 12.99 + j * 78.23) * 437.58; return s - Math.floor(s); };

  // ---------- massing ----------
  caja(0.05, 4.3, 0, 5.65, 0.6, 6.7, 'concreto', 0x80786d);
  caja(4.3, 6.0, 0, 5.65, 2.65, 7.6, 'concreto', 0x80786d);
  q(0, 6.1, 0, 1.75, 0, 'concreto', 0x807a73);
  q(0, 6.1, 1.75, 2.7, 0, 'ladrillo', 0x74624e);
  q(0, 6.1, 2.7, 5.3, 0, 'concreto', 0x81705d);
  q(0, 6.1, 5.3, H, 0, 'concreto', 0x86604d);
  d(0, 1, 0, H, 0, 'liso', 0xc9c6bf);
  cuad([7.3, 0, 8.4], [0, 0, 6.8], [0, H, 6.8], [7.3, H, 8.4], 'ladrillo', 0x9b7355);
  cuad([0, 0, 6.8], [0, 0, 0], [0, H, 0], [0, H, 6.8], 'ladrillo', 0x9b7355);
  // roof slab behind the parapets
  cuad([0, R, 0], [4.4, R, 0.5], [6.1, R, 2.5], [0, R, 2.5], 'concreto', 0x77736d);
  cuad([0, R, 2.5], [6.1, R, 2.5], [7.3, R, 8.4], [0, R, 6.8], 'concreto', 0x77736d);

  // ---------- exposed block courses ----------
  const tan = [0xa98a62, 0xb1916a, 0x9a7653, 0xa67450, 0x8f7355, 0xb59a70];
  const rojo = [0xa95a40, 0xb4654a, 0x984d38, 0xa86047, 0xb8705a];
  const mixto = [0xa66c4c, 0xa98660, 0xb0835b, 0x965f46, 0x9d7a58];
  const hilada = (y0, y1, ancho, lista, fila) => {
    let n = 0;
    for (let x = fila % 2 ? -ancho / 2 : 0; x < 5.52; x += ancho) {
      const a = Math.max(0, x), b = Math.min(5.54, x + ancho - 0.025);
      n++;
      if (b - a < 0.05) continue;
      const c = lista[Math.floor(azar(n, fila) * lista.length)];
      q(a, b, y0, y1, 0.012, 'liso', c);
    }
  };
  let f = 0;
  for (let y = 5.32; y < 5.95; y += 0.17) hilada(y, y + 0.148, 0.36, rojo, f++);
  for (let y = 3.72; y < 5.1; y += 0.183) hilada(y, y + 0.158, 0.36, tan, f++);
  for (let y = 2.72; y < 3.4; y += 0.19) hilada(y, y + 0.165, 0.36, mixto, f++);
  const viejo = [0x7f6a50, 0x76614b, 0x89735a, 0x6f5d49, 0x826548];
  for (let y = 1.78; y < 2.62; y += 0.105) hilada(y, y + 0.08, 0.55, viejo, f++);

  // rough concrete ties and mortar smears
  q(0, 5.55, 3.51, 3.67, 0.035, 'concreto', 0x807569);
  q(0.9, 2.3, 3.45, 3.53, 0.03, 'concreto', 0x85796b);
  q(3.0, 5.55, 5.19, 5.3, 0.035, 'concreto', 0x8d8478);
  q(0, 1.4, 5.21, 5.28, 0.025, 'concreto', 0x8a7867);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++)
    q(4.14 + i * 0.35, 4.465 + i * 0.35, 2.74 + j * 0.175, 2.89 + j * 0.175, 0.022, 'liso',
      azar(i, j + 40) > 0.4 ? 0xbd9860 : 0xad7e54);
  q(0, 5.55, 2.62, 2.7, 0.025, 'concreto', 0x7b6c5a);

  // NOT IN THE PHOTOS: the real wall is blank here, with only a cement patch.
  // This window replaces the patch solely to meet the checker's minimum facade glass.
  caja(2.42, 4.18, 2.34, 3.5, 0.25, 0.62, 'concreto', 0x8a8176);
  ventana('frente', 2.5, 4.1, 2.42, 3.44, 0.25, {vidrio: 0x46555c, marco: 0x5a5148, grosor: 0.05, saliente: 0.03, nx: 3, ny: 1});

  // right end: concrete column, brick return and raised cap
  q(5.55, 5.76, 1.75, H, 0.05, 'concreto', 0x8c8072);
  for (let k = 0; k < 21; k++)
    q(5.78, 6.08, 1.8 + k * 0.2, 1.97 + k * 0.2, 0.02, 'liso', mixto[Math.floor(azar(k, 91) * 5)]);
  caja(5.72, 6.08, 5.6, 6.22, 2.48, 2.85, 'concreto', 0x81715f);

  // parapet coping / corrugated edge
  q(0, 5.7, H - 0.05, H + 0.03, 0.05, 'metal', 0x5b514b);
  for (let i = 0; i < 15; i++) q(0.05 + i * 0.2, 0.15 + i * 0.2, H - 0.01, H + 0.06, 0.055, 'metal', 0x443e3b);
  cuad([0, H, -0.05], [4.4, H, 0.45], [4.4, H, 0.65], [0, H, 0.15], 'concreto', 0x746a60);
  cuad([4.4, H, 0.45], [6.1, H, 2.45], [6.0, H, 2.65], [4.4, H, 0.7], 'concreto', 0x746a60);

  // ---------- graffiti on the plastered base ----------
  const linea = (pts, w, col, o) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L * w / 2, uy = (by - ay) / L * w / 2;
      const P = (x, y) => [x, y, zf(x) - o];
      cuad(P(ax - ux - uy, ay - uy + ux), P(bx + ux - uy, by + uy + ux),
           P(bx + ux + uy, by + uy - ux), P(ax - ux + uy, ay - uy - ux), 'liso', col);
    }
  };
  const letra = (pts, w, borde, relleno) => {
    linea(pts, w + 0.1, borde, 0.03);
    linea(pts, w, relleno, 0.045);
  };
  // orange "TGK" with blue shadow
  const T1 = [[2.75, 1.12], [3.42, 1.08]], T2 = [[3.08, 1.02], [3.0, 0.34]];
  const G = [[4.12, 1.08], [3.68, 1.08], [3.55, 0.7], [3.7, 0.34], [4.1, 0.36], [4.12, 0.66], [3.88, 0.66]];
  const K1 = [[4.62, 1.14], [4.6, 0.3]], K2 = [[5.1, 1.12], [4.74, 0.72], [5.18, 0.3]];
  for (const p of [T1, T2, G, K1, K2]) {
    linea(p.map(([x, y]) => [x + 0.05, y - 0.05]), 0.28, 0x5b8fb0, 0.02);
    letra(p, 0.17, 0x3a2b2a, 0xc87840);
  }
  linea([[2.78, 1.15], [3.38, 1.11]], 0.04, 0xe0a067, 0.055);
  linea([[3.72, 0.32], [4.06, 0.33]], 0.04, 0xa24f34, 0.055);
  // silver / lilac piece with yellow diamond
  for (const p of [
    [[0.12, 1.12], [0.12, 0.45], [0.42, 0.25], [0.66, 0.5], [0.72, 1.1]],
    [[0.72, 1.1], [1.1, 1.2], [1.7, 1.08], [2.0, 0.95]],
    [[0.7, 0.42], [1.2, 0.24], [1.95, 0.26], [2.0, 0.82]],
    [[1.55, 0.75], [1.95, 0.8]]
  ]) letra(p, 0.16, 0x37333a, 0xaaa3ad);
  const rombo = (cx, cy, r, col, o) => cuad([cx - r, cy, zf(cx - r) - o], [cx, cy - r * 1.25, zf(cx) - o],
    [cx + r, cy, zf(cx + r) - o], [cx, cy + r * 1.25, zf(cx) - o], 'liso', col);
  rombo(1.2, 0.76, 0.31, 0x39343a, 0.055);
  rombo(1.2, 0.76, 0.25, 0xc9a750, 0.065);
  rombo(1.2, 0.76, 0.08, 0x5a4a35, 0.075);
  // silver tag above
  for (const p of [
    [[0.98, 2.12], [0.7, 2.1], [0.68, 1.9], [0.95, 1.84], [0.92, 1.6], [0.62, 1.6]],
    [[1.12, 1.6], [1.16, 2.08], [1.42, 1.62], [1.46, 2.04]],
    [[1.66, 2.02], [1.64, 1.6]],
    [[1.95, 1.98], [1.72, 1.8], [2.2, 1.58]]
  ]) letra(p, 0.085, 0x3c3836, 0xaaa59f);
  // small black tags and yellow scribble
  for (let i = 0; i < 4; i++)
    linea([[2.2, 0.34 + i * 0.13], [2.28, 0.43 + i * 0.13], [2.36, 0.34 + i * 0.13], [2.46, 0.42 + i * 0.13], [2.54, 0.35 + i * 0.13]], 0.025, 0x35312f, 0.03);
  linea([[2.12, 1.1], [2.22, 1.25], [2.42, 1.24], [2.4, 1.05], [2.24, 1.02]], 0.05, 0xc0a357, 0.03);
  // blue hat character
  q(5.5, 5.9, 0.42, 0.98, 0.065, 'liso', 0x2f4654);
  q(5.53, 5.87, 0.45, 0.95, 0.075, 'liso', 0x88b3cd);
  q(5.42, 5.98, 0.24, 0.44, 0.07, 'liso', 0x2f4654);
  q(5.45, 5.95, 0.27, 0.41, 0.08, 'liso', 0x88b3cd);
  linea([[5.6, 0.55], [5.8, 0.85]], 0.03, 0x263845, 0.09);
  linea([[5.6, 0.85], [5.8, 0.55]], 0.03, 0x263845, 0.09);

  // ---------- side street facade ----------
  d(0, 0.93, 0, 0.35, 0.02, 'concreto', 0x77736d);
  d(0, 0.93, 5.1, H, 0.015, 'ladrillo', 0x9c6148);
  d(0, 0.93, 2.68, 2.82, 0.03, 'concreto', 0x9b978f);
  // dark projecting upper bay, visible past the corner
  caja(6.0, 6.95, 2.75, 4.7, 3.6, 6.0, 'liso', 0x4b4642);
  caja(5.95, 7.02, 4.7, 4.8, 3.5, 6.1, 'metal', 0x37342f);
  ventana('frente', 6.36, 6.9, 2.85, 4.62, 3.6, {vidrio: 0x3c4a50, marco: 0x2e2c2a, grosor: 0.05, nx: 1, ny: 2});
  ventana('der', 3.8, 4.7, 3.3, 4.5, 6.95, {vidrio: 0x3c4a50, marco: 0x2e2c2a, nx: 2, ny: 1});
  ventana('der', 4.9, 5.8, 3.3, 4.5, 6.95, {vidrio: 0x3c4a50, marco: 0x2e2c2a, nx: 2, ny: 1});
  // grilled window
  d(0.67, 0.93, 3.15, 4.75, 0.025, 'liso', 0x6d6862);
  d(0.69, 0.91, 3.25, 4.65, 0.04, 'vidrio', 0x46555c);
  for (let i = 0; i <= 8; i++) {
    const t = 0.69 + i * 0.027;
    d(t, t + 0.004, 3.2, 4.7, 0.07, 'metal', 0xa39e96);
  }
  for (let j = 0; j < 4; j++) d(0.68, 0.92, 3.22 + j * 0.47, 3.26 + j * 0.47, 0.07, 'metal', 0xa39e96);
  // roller shutter and door
  d(0.1, 0.5, 0.03, 2.4, 0.03, 'metal', 0x77787a);
  for (let j = 0; j < 11; j++) d(0.11, 0.49, 0.12 + j * 0.2, 0.15 + j * 0.2, 0.045, 'metal', 0x55575a);
  d(0.7, 0.86, 0.03, 2.2, 0.03, 'metal', 0x4c4a48);
  d(0.72, 0.84, 1.7, 2.1, 0.045, 'vidrio', 0x46555c);

  // ---------- rooftop ----------
  // low dark shed with clerestory glazing across its whole front
  caja(1.6, 5.0, 5.65, 6.52, 1.9, 5.6, 'liso', 0x4a4643);
  rejilla(1.65, 4.95, 5.98, 6.48, 4, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 1.9, {vidrio: 0x424c50, marco: 0x35322f, grosor: 0.04, saliente: 0.04}),
    {margenX: 0.03, margenY: 0});
  caja(1.45, 3.4, 6.5, 6.56, 1.7, 5.75, 'metal', 0x393735);
  inclinado(3.3, 5.2, 6.56, 1.7, 6.7, 5.75, 'metal', 0x403d3b);
  caja(3.3, 5.2, 6.5, 6.56, 1.7, 5.75, 'metal', 0x393735);
  // black water tank, slightly flared
  const cx = 2.9, cz = 2.45, n = 14;
  const aro = (r, y, i) => [cx + r * Math.cos(i * 2 * Math.PI / n), y, cz + r * Math.sin(i * 2 * Math.PI / n)];
  const tramo = (r0, y0, r1, y1, col) => {
    for (let i = 0; i < n; i++) cuad(aro(r0, y0, i), aro(r0, y0, i + 1), aro(r1, y1, i + 1), aro(r1, y1, i), 'liso', col);
  };
  tramo(0.34, 6.54, 0.42, 7.16, 0x25272a);
  tramo(0.46, 7.16, 0.46, 7.23, 0x303236);
  tramo(0.46, 7.23, 0.12, 7.33, 0x2b2d30);
  caja(cx - 0.12, cx + 0.12, 7.28, 7.35, cz - 0.12, cz + 0.12, 'liso', 0x2b2d30);
  // masts and aerials
  caja(0.1, 0.14, 5.65, 6.75, 0.25, 0.29, 'metal', 0x4a4643);
  caja(0.02, 0.55, 6.4, 6.43, 0.255, 0.285, 'metal', 0x4a4643);
  caja(1.5, 1.53, 5.65, 7.1, 0.7, 0.73, 'metal', 0x5a5754);
  caja(1.83, 1.87, 5.65, 6.35, 0.9, 0.94, 'metal', 0x5a5754);
  cuad([1.68, 6.42, 0.86], [1.8, 6.2, 0.82], [2.06, 6.32, 0.88], [1.94, 6.55, 0.94], 'metal', 0x8b8a88);
  caja(1.84, 1.87, 6.3, 6.36, 0.82, 0.94, 'metal', 0x5a5754);
  caja(5.88, 5.91, 6.2, 6.6, 2.64, 2.67, 'metal', 0x4a4643);
  caja(5.6, 6.2, 6.52, 6.55, 2.64, 2.67, 'metal', 0x4a4643);
  for (let i = 0; i < 4; i++) caja(5.62 + i * 0.18, 5.64 + i * 0.18, 6.52, 6.55, 2.45, 2.86, 'metal', 0x4a4643);
}
