export const medidas = { ancho: 39.8, fondo: 22.8, alto: 70.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const s = cara => (cara === 'frente' || cara === 'izq' ? -1 : 1);
  // volumen que sale d metros de la cara
  const sal = (cara, a0, a1, y0, y1, p, d, m, c) => {
    const q = p + s(cara) * d, lo = Math.min(p, q), hi = Math.max(p, q);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, lo, hi, m, c);
    else caja(lo, hi, y0, y1, a0, a1, m, c);
  };
  // fachada en trama: lámina de vidrio, franja por piso y muros entre columnas de ventana
  const trama = (cara, a0, a1, p, y0, H, n, {v, ant = 0.8, din = 0.3, m = 'ladrillo', c, mb = m, cb = c, vid}) => {
    const o = s(cara), yt = y0 + n * H;
    pano(cara, a0, a1, y0, yt, p + o * 0.02, 'vidrio', vid);
    for (let i = 0; i <= n; i++) pano(cara, a0, a1, Math.max(y0, y0 + i * H - din), Math.min(yt, y0 + i * H + ant), p + o * 0.1, mb, cb);
    let a = a0;
    [...v, [a1, a1]].forEach(([b, d]) => { if (b - a > 0.05) pano(cara, a, b, y0, yt, p + o * 0.16, m, c); a = d; });
  };
  // pila de balcones: losa con antepecho por piso
  const balcones = (cara, a0, a1, p, y0, H, n, d, m, c, alto = 0.9) => {
    for (let i = 0; i < n; i++) sal(cara, a0, a1, y0 + i * H - 0.15, y0 + i * H + alto, p, d, m, c);
  };
  const LAD = 0x9a5d3f, LADO = 0x7d4a34, CLA = 0xb9b2a6, OSC = 0x2c3034, VID = 0x76858f, B = 4, H = 3, N = 22, T = B + N * H;
  // lote en cuña: el frente (norte) y los costados van en diagonal
  const E = [1.6, 9.9], O = [32.3, 0], SO = [39.8, 22.7], SE = [0, 22.7];
  // cara oblicua de P a Q (de izquierda a derecha vista desde afuera); u en metros a lo largo, d hacia afuera
  const cara = (P, Q) => {
    const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]), ux = (Q[0] - P[0]) / L, uz = (Q[1] - P[1]) / L, nx = uz, nz = -ux;
    const pt = (u, y, d) => [P[0] + ux * u + nx * d, y, P[1] + uz * u + nz * d];
    const q = (u0, u1, y0, y1, d, m, c) => cuad(pt(u0, y0, d), pt(u1, y0, d), pt(u1, y1, d), pt(u0, y1, d), m, c);
    const losa = (u0, u1, y0, y1, d, m, c) => {
      q(u0, u1, y0, y1, d, m, c);
      cuad(pt(u0, y0, 0), pt(u1, y0, 0), pt(u1, y0, d), pt(u0, y0, d), m, c); cuad(pt(u0, y1, 0), pt(u1, y1, 0), pt(u1, y1, d), pt(u0, y1, d), m, c);
      cuad(pt(u0, y0, 0), pt(u0, y0, d), pt(u0, y1, d), pt(u0, y1, 0), m, c); cuad(pt(u1, y0, 0), pt(u1, y0, d), pt(u1, y1, d), pt(u1, y1, 0), m, c);
    };
    const fach = (v, bal = []) => {
      q(0, L, 0, T + 1.1, 0, 'ladrillo', LAD);
      let a = 0; const muros = [];
      [...v, [L, L]].forEach(([b, c]) => { muros.push([a, b]); a = c; });
      v.forEach(([a0, a1]) => q(a0, a1, B, T, 0.03, 'vidrio', VID));
      for (let i = 0; i <= N; i++) q(0, L, Math.max(B, B + i * H - 0.45), Math.min(T, B + i * H + 0.85), 0.11, 'ladrillo', LAD);
      muros.forEach(([a0, a1]) => { if (a1 - a0 > 0.05) q(a0, a1, B, T, 0.17, 'ladrillo', LAD); });
      bal.forEach(([a0, a1]) => { for (let i = 0; i < N; i++) losa(a0, a1, B + i * H - 0.15, B + i * H + 0.85, 0.75, 'liso', OSC); });
    };
    return { L, q, losa, fach };
  };
  cuad([...[E[0], T, E[1]]], [O[0], T, O[1]], [SO[0], T, SO[1]], [SE[0], T, SE[1]], 'concreto', 0x7f7a72);
  const n = cara(E, O), o = cara(O, SO), e = cara(SE, E);
  // norte: parejas de ventanas claras en muro de ladrillo
  n.fach([[1.6, 3.2], [3.9, 5.5], [8.2, 9.8], [10.5, 12.1], [14.8, 16.6], [18.6, 20.2], [20.9, 22.5], [25.2, 26.8], [27.5, 29.1]]);
  o.fach([[1.4, 3.2], [5, 7.4], [10.4, 12], [14.6, 17], [19.4, 21.4]], [[5, 7.4]]);
  e.fach([[1.6, 4.4], [5, 6.8], [9.6, 10.6]], [[1.6, 4.4]]);
  // sur
  const V = [[2.4, 4.4], [6.6, 9.4], [12, 13.4], [15.4, 17.2], [21, 22.8], [25, 26.4], [29.4, 32.2], [34.6, 36.6]];
  pano('fondo', 0, 39.8, 0, T + 1.1, 22.7, 'ladrillo', LAD);
  trama('fondo', 0, 39.8, 22.7, B, H, N, { v: V, ant: 0.85, din: 0.45, c: LAD, vid: VID });
  balcones('fondo', 6.6, 9.4, 22.7, B, H, N, 0.7, 'liso', OSC); balcones('fondo', 29.4, 32.2, 22.7, B, H, N, 0.7, 'liso', OSC);
  // primer piso claro y cuarto de máquinas
  [[n, 4], [o, 3], [e, 2]].forEach(([c, k]) => {
    c.q(0, c.L, 0, B - 0.5, 0.06, 'concreto', CLA); c.losa(0, c.L, B - 0.5, B, 0.4, 'liso', CLA);
    for (let i = 0; i < k; i++) c.q(c.L * (i + 0.15) / k, c.L * (i + 0.85) / k, 0.3, 3, 0.12, 'vidrio', 0x4a5860);
  });
  pano('fondo', 0, 39.8, 0, B - 0.5, 22.8, 'concreto', CLA);
  caja(14, 25, T, T + 3.2, 9, 17, 'ladrillo', LADO);
}
