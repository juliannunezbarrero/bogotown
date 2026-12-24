// Conjunto de la calle 128A con carrera 54B: tres torres en U, ladrillo rosado y gris, con balcones en marcos oscuros
export const medidas = { ancho: 62.7, fondo: 45.3, alto: 45.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // u = eje largo, v = eje corto; caras: a (v=0), b (v=V), l (u=0), r (u=U)
  const giro = false, du = 0, dv = 0;
  const C = giro ? {a: 'izq', b: 'der', l: 'frente', r: 'fondo'} : {a: 'frente', b: 'fondo', l: 'izq', r: 'der'};
  const caj = (u0, u1, y0, y1, v0, v1, m, c) => giro ? caja(v0 + dv, v1 + dv, y0, y1, u0 + du, u1 + du, m, c) : caja(u0 + du, u1 + du, y0, y1, v0 + dv, v1 + dv, m, c);
  // lámina sobre la cara s, plano p, separada e hacia afuera
  const lam = (s, a0, a1, y0, y1, p, e, m, c) => {
    const largo = s === 'a' || s === 'b', q = p + (s === 'a' || s === 'l' ? -e : e);
    pano(C[s], a0 + (largo ? du : dv), a1 + (largo ? du : dv), y0, y1, q + (largo ? dv : du), m, c);
  };
  // columna de ventanas: tira de vidrio y una franja de muro por piso
  const col = (s, a0, a1, p, y0, n, h, ant, din, m, c, v) => {
    lam(s, a0, a1, y0, y0 + n * h, p, 0.06, 'vidrio', v);
    for (let i = 0; i <= n; i++) lam(s, a0 - 0.02, a1 + 0.02, Math.max(0, y0 - 0.3, y0 + i * h - din), Math.min(y0 + n * h, y0 + i * h + ant), p, 0.14, m, c);
  };
  // balcones en nicho: vidrio al fondo (pf), losa y antepecho por piso en el plano p
  const bal = (s, a0, a1, p, pf, y0, n, h, m, c, v) => {
    lam(s, a0, a1, y0, y0 + n * h, pf, 0.06, 'vidrio', v);
    const P = (a, y, q) => { const g = s === 'a' || s === 'b', U = (g ? a : q) + du, W = (g ? q : a) + dv; return giro ? [W, y, U] : [U, y, W]; };
    for (let i = 0; i < n; i++) {
      const y = y0 + i * h;
      lam(s, a0, a1, Math.max(0, y - 0.25), y + 0.85, p, 0, m, c);
      cuad(P(a0, y, p), P(a1, y, p), P(a1, y, pf), P(a0, y, pf), m, c);
    }
  };
  const N = 14, H = 2.65, B = 5.6, T = B + N * H;
  const RO = 0xa07c67, GR = 0x77736a, OS = 0x3b3d40, VI = 0x3a4750, VO = 0x232b31, MA = 0x4a3a28;
  // base gris y torres en U
  caja(0, 15.2, 0, B, 0.1, 31, 'concreto', GR); caja(47, 62.6, 0, B, 0.1, 31, 'concreto', GR); caja(0.4, 62.6, 0, B, 30.6, 45, 'concreto', GR);
  caja(1, 14.8, B, T, 0.7, 31, 'concreto', GR); caja(47.6, 62, B, T, 0.7, 31, 'concreto', GR); caja(1, 62, B, T, 30.6, 44.5, 'concreto', GR);
  // tramo de ladrillo con dos columnas de ventanas
  const lad = (s, a, b, p) => {
    lam(s, a, b, B - 1.2, T + 0.6, p, 0.1, 'ladrillo', RO);
    const q = p + (s === 'a' || s === 'l' ? -0.1 : 0.1), w = (b - a) > 5 ? 1.4 : 1.1;
    for (const k of [a + (b - a) * 0.28, a + (b - a) * 0.74]) col(s, k - w / 2, k + w / 2, q, B, N, H, 1, 0.45, 'ladrillo', RO, VI);
  };
  // balcones en marco oscuro que sobresale
  const mar = (s, a, b, p) => {
    const d = s === 'a' || s === 'l' ? -0.7 : 0.7, p0 = Math.min(p, p + d), p1 = Math.max(p, p + d), L = s === 'l' || s === 'r';
    const cj = (a0, a1, y0, y1) => L ? caja(p0, p1, y0, y1, a0, a1, 'liso', OS) : caja(a0, a1, y0, y1, p0, p1, 'liso', OS);
    cj(a, a + 0.4, B, T + 1.6); cj(b - 0.4, b, B, T + 1.6); cj(a, b, T - 0.1, T + 1.6);
    lam(s, a, b, B, T, p, 0.06, 'vidrio', VO); lam(s, a, b, T - 0.2, T + 1.6, p, 0.12, 'liso', OS);
    lam(s, (a + b) / 2 - 0.1, (a + b) / 2 + 0.1, B, T, p, 0.3, 'liso', OS);
    for (let i = 0; i < N; i++) lam(s, a, b, B + i * H - 0.2, B + i * H + 0.75, p, 0.6, 'liso', 0x55585a);
  };
  // frentes de las dos torres sobre la calle 128A
  for (const [x, e] of [[1, 1], [62, -1]]) {
    const f = (a, b) => e > 0 ? [x + a, x + b] : [x - b, x - a];
    const [r0, r1] = f(6.6, 10.6), [v0, v1] = f(3, 6.6), [w0, w1] = f(10.6, 13);
    caja(r0, r1, B - 1.5, T + 0.8, 0.1, 0.7, 'ladrillo', RO);
    col('a', v0, v1, 0.7, B, N, H, 0.8, 0.35, 'concreto', GR, VI); col('a', w0, w1, 0.7, B, N, H, 0.8, 0.35, 'concreto', GR, VI);
    lam('a', (v0 + v1) / 2 - 0.15, (v0 + v1) / 2 + 0.15, B, T, 0.7, 0.18, 'concreto', GR);
  }
  // costados exteriores
  for (const [s, p] of [['l', 1], ['r', 62]]) {
    lam(s, 4, 7, B, T + 0.4, p, 0.1, 'ladrillo', RO);
    lad(s, 10, 16, p); mar(s, 16, 20, p); lad(s, 20, 26, p); lad(s, 29, 35, p); mar(s, 35, 39, p); lad(s, 39, 44.4, p);
  }
  // fondo
  for (const x of [1, 32.5]) { lad('b', x + 1.5, x + 8.5, 44.5); mar('b', x + 8.5, x + 12.5, 44.5); lad('b', x + 12.5, x + 19, 44.5); mar('b', x + 22.5, x + 26.5, 44.5); }
  // patio
  for (const [s, p] of [['r', 14.8], ['l', 47.6]]) { lad(s, 4, 10, p); mar(s, 10, 14, p); lad(s, 14, 20, p); mar(s, 23, 27, p); }
  mar('a', 17, 21, 30.6); lad('a', 21, 28, 30.6); lad('a', 33, 40, 30.6); mar('a', 40, 44, 30.6);
  // casa comunal de tres pisos y patio sobre el sótano
  caja(15.2, 47, 0, 3.6, 12.5, 30.6, 'concreto', GR);
  caja(19, 40, 0, 9.6, 1.6, 12.6, 'liso', GR); caja(19, 40, 9.6, 10.4, 1.4, 12.6, 'liso', OS);
  pano('frente', 27.6, 39, 4.4, 9, 1.52, 'liso', MA);
  for (let i = 0; i < 12; i++) pano('frente', 27.9 + i * 0.95, 28.3 + i * 0.95, 4.4, 9, 1.4, 'liso', 0x7a6448);
  caja(27, 27.6, 3.8, 9.6, 0.9, 1.6, 'liso', OS); caja(39, 39.6, 3.8, 9.6, 0.9, 1.6, 'liso', OS); caja(27.6, 39, 3.8, 4.4, 0.9, 1.6, 'liso', OS);
  caja(27, 40, 0, 3.2, 0.6, 1.6, 'concreto', 0x85837d);
  for (const y of [1, 4.2, 7.2]) ventana('izq', 5, 6.4, y, y + 1.6, 19, {vidrio: VI, marco: OS});
  // vestíbulo, garaje y rejillas del primer piso
  caja(15.2, 26, 3.2, 3.9, 0.6, 4, 'liso', OS); caja(15.2, 19, 0, 3.2, 4, 12.5, 'concreto', GR); pano('frente', 15.4, 18.8, 0.1, 3.1, 3.94, 'vidrio', VI);
  pano('frente', 20, 26, 0.1, 3, 1.54, 'vidrio', VI);
  pano('frente', 6.6, 13.4, 0.1, 3.3, 0.04, 'liso', 0x25272a); pano('frente', 6.6, 13.4, 3.3, 3.8, 0, 'liso', 0x6d7a3c);
  pano('frente', 1.6, 4, 1, 3.2, 0.04, 'metal', 0x5c5c58);
  pano('frente', 50, 57, 1, 3.9, 0.04, 'metal', 0x3a3b3a);
  for (let i = 0; i < 5; i++) pano('frente', 50, 57, 1.3 + i * 0.55, 1.5 + i * 0.55, 0.0, 'metal', 0x66665f);
  for (const [a, b] of [[4, 9], [53, 58]]) caja(a, b, T, T + 2, 20, 27, 'concreto', GR);
}
