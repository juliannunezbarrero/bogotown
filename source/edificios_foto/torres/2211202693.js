// Allegro (Avenida Boyacá con calle 72): ladrillo, ventanales negros y marcos escalonados en los testeros
export const medidas = { ancho: 19.5, fondo: 40.5, alto: 49.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // u = eje largo, v = eje corto; caras: a (v=0), b (v=V), l (u=0), r (u=U)
  const giro = true, du = 0, dv = 0;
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
  const U = 40.5, V = 19.5;
  const E = u => U - u;
  const N = 18, H = 2.58, T = N * H;
  const LA = 0x8a4a30, LO = 0x7a4430, NE = 0x26282b, VI = 0x35444e, VO = 0x1c242a, GR = 0x6f6b66;
  const cj = (u0, u1, ...r) => caj(Math.min(E(u0), E(u1)), Math.max(E(u0), E(u1)), ...r);
  const lm = (s, u0, u1, ...r) => lam(s, Math.min(E(u0), E(u1)), Math.max(E(u0), E(u1)), ...r);
  const cl = (s, u0, u1, ...r) => col(s, Math.min(E(u0), E(u1)), Math.max(E(u0), E(u1)), ...r);
  const bl = (s, u0, u1, ...r) => bal(s, Math.min(E(u0), E(u1)), Math.max(E(u0), E(u1)), ...r);
  // núcleo oscuro y paquetes de ladrillo
  cj(7, 32, 0, T, 3.2, V - 3.2, 'liso', NE);
  cj(7, 15.6, 0, T + 0.3, 1.4, V - 1.4, 'liso', NE);
  cj(24.9, 29.4, 0, T + 0.3, 1.4, V - 1.4, 'liso', NE);
  const muros = [[1.2, 7, [2.1, 4.8], 1.5], [15.6, 18.7, [16.4], 1.5], [21.7, 24.9, [22.6], 1.5], [32, 40.4, [33.1, 36.9], 2.1]];
  for (const [a, b, vent, w] of muros) {
    cj(a, b, 0, T + 1, 0, V, 'ladrillo', LA);
    for (const s of ['a', 'b']) for (const f of vent) cl(s, f, f + w, s === 'a' ? 0 : V, H, N - 1, H, 0.95, 0.4, 'ladrillo', LA, VI);
  }
  cj(0.1, 1.2, 0, T + 0.6, 3.5, 16.2, 'ladrillo', LO);
  for (const s of ['a', 'b']) {
    const p = s === 'a' ? 1.4 : V - 1.4, f = s === 'a' ? 3.2 : V - 3.2;
    // ventanales: lámina corrida, franja negra por piso y montantes
    for (const [a, b] of [[7, 15.6], [24.9, 29.4]]) {
      lm(s, a, b, H, T, p, 0.06, 'vidrio', VI);
      for (let i = 1; i <= N; i++) lm(s, a, b, i * H - 0.35, i * H + 0.4, p, 0.14, 'liso', NE);
      const n = Math.round((b - a) / 2.2);
      for (let j = 1; j < n; j++) lm(s, a + (b - a) * j / n - 0.1, a + (b - a) * j / n + 0.1, H, T, p, 0.2, 'liso', NE);
    }
    bl(s, 29.4, 32, p, f, H, N - 1, H, 'liso', NE, VO);
    cl(s, 19.2, 21.2, f, H, N - 1, H, 0.8, 0.4, 'liso', NE, VO);
    // primer piso: pilotes oscuros
    for (const [a, b] of [[7, 15.6], [24.9, 32]]) lm(s, a, b, 0, H - 0.4, p, 0.08, 'liso', 0x3a3a3a);
  }
  // testeros: dos pares de ventanas y marcos negros escalonados
  for (const [s, u, k] of [['l', E(0.1), 0], ['r', E(40.4), 1]]) {
    const S = giro ? (s === 'l' ? 'r' : 's') : s, q = S === 's' ? 'l' : S;
    for (const [a, w] of [[4.4, 1.9], [7.1, 1.2], [11.4, 1.2], [13.4, 1.9]]) col(q, a, a + w, u, H, N - 1, H, 0.95, 0.4, 'ladrillo', k ? LA : LO, VI);
    for (const [a, i0, i1] of [[4, 1, 6], [11, 6, 11], [4, 12, 17]]) {
      const y0 = i0 * H + 0.2, y1 = i1 * H + 0.2;
      for (const [b0, b1] of [[a, a + 0.5], [a + (a < 5 ? 2.2 : 1.5), a + (a < 5 ? 3.2 : 2.5)], [a + 4.2, a + 4.7]]) lam(q, b0, b1, y0, y1, u, 0.3, 'liso', NE);
      for (let i = i0; i <= i1; i++) lam(q, a, a + 4.7, Math.max(y0, i * H - 0.3), Math.min(y1, i * H + 0.8), u, 0.28, 'liso', NE);
    }
  }
  cj(17, 23.5, T, T + 2.8, 6.5, 13, 'ladrillo', LO);
}
