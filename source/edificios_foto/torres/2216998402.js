// Conjunto de la Carrera 7 con calle 172A, torre sur: más ancha y más alta que la central
export const medidas = { ancho: 56.9, fondo: 30.1, alto: 65.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // u = eje largo, v = eje corto; caras: a (v=0), b (v=V), l (u=0), r (u=U)
  const giro = false, du = 1, dv = 6.2;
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
  const U = 44, V = 23.4, N = 25, H = 2.5, T = N * H;
  const GR = 0x5b5552, NA = 0x9a4a2e, CL = 0xb0aba2, BE = 0x8a857b, VI = 0x2b3a45, VO = 0x1d262d;
  const vanos = [['G', 0, 6], ['B', 6, 8.8], ['O', 8.8, 14.2], ['B', 14.2, 17], ['N', 17, 18.8], ['O', 18.8, 24.6], ['N', 24.6, 26.2], ['B', 26.2, 29], ['O', 29, 34.6], ['B', 34.6, 37.4], ['G', 37.4, 44]];
  for (const [t, a, b] of vanos) {
    const p = t === 'G' ? 0 : t === 'O' ? 1.8 : 4.7, m = t === 'O' ? 'ladrillo' : 'concreto', c = t === 'O' ? NA : GR;
    const borde = t === 'G' && (a === 0 || b === U);
    if (borde) { // testeros claros con nicho de balcones al centro
      const s = a === 0 ? 'l' : 'r', q = a === 0 ? 0 : U, d = a === 0 ? 1.7 : -1.7, c1 = V * 0.34, c2 = V * 0.66;
      caj(a, b, 0, T + 1, 0, c1, m, c); caj(a, b, 0, T + 1, c2, V, m, c);
      caj(a + Math.max(d, 0), b + Math.min(d, 0), 0, T + 0.4, c1, c2, m, c);
      lam(s, 0, c1, 0, T + 1, q, 0.05, 'liso', CL); lam(s, c2, V, 0, T + 1, q, 0.05, 'liso', CL);
      for (const [f0, f1] of [[0, 0.5], [c1 - 0.6, c1], [c2, c2 + 0.6], [V - 0.5, V]]) lam(s, f0, f1, 0, T + 1, q, 0.16, 'ladrillo', NA);
      for (const f of [2.2, 4.8, V - 5.8, V - 3.2]) col(s, f, f + 1, q, 0, N, H, 0.95, 0.35, 'liso', CL, VI);
      bal(s, c1, c2, q, q + d, 0, N, H, 'liso', CL, VO);
      lam(s, V / 2 - 0.25, V / 2 + 0.25, 0, T + 0.4, q, 0.08, 'liso', CL);
    } else caj(a, b, 0, t === 'O' ? T + 0.5 : T, p, V - p, m, c);
    for (const s of ['a', 'b']) {
      const q = s === 'a' ? p : V - p, k = (a + b) / 2;
      if (t === 'G') col(s, k - 0.9, k + 0.9, q, 0, N, H, 0.7, 0.35, m, c, VI);
      if (t === 'O') {
        col(s, k - 1.8, k + 1.8, q, 0, N, H, 0.95, 0.35, m, c, VI);
        lam(s, k - 0.45, k + 0.45, 0, T - 0.35, q, 0.1, 'liso', BE);
        for (let i = 5; i < N; i += 5) lam(s, a, b, i * H - 0.35, i * H + 0.3, q, 0.2, 'concreto', GR);
      }
      if (t === 'N') col(s, a + 0.2, b - 0.2, q, 0, N, H, 0.8, 0.3, m, c, VI);
      if (t === 'B') bal(s, a, b, s === 'a' ? 1.9 : V - 1.9, q, 0, N, H, m, c, VO);
    }
  }
  caj(U / 2 - 3.5, U / 2 + 3.5, T, T + 2.6, V / 2 - 3, V / 2 + 3, 'concreto', GR);
}
