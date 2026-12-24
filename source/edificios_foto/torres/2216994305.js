// Conjunto de la Carrera 7 con calle 172A, torre norte: ala clara hacia la Séptima y costado norte de balcones
export const medidas = { ancho: 36.9, fondo: 27.7, alto: 60.2 };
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
  const N = 23, H = 2.5, T = N * H;
  const GR = 0x5b5552, NA = 0x9a4a2e, CL = 0xb0aba2, BE = 0x8a857b, VI = 0x2b3a45, VO = 0x1d262d;
  // ala norte (x 0,8 a 8,3) con nicho central de balcones y esquinas en balcón
  caja(2.6, 8.3, 0, T, 0, 27.7, 'concreto', GR);
  caja(0.8, 2.6, 0, T + 0.5, 2.6, 8.6, 'ladrillo', NA); caja(0.8, 2.6, 0, T + 0.5, 19, 25, 'ladrillo', NA);
  caja(0.4, 2.6, 0, T + 1.2, 8.6, 9.8, 'concreto', GR); caja(0.4, 2.6, 0, T + 1.2, 17.8, 19, 'concreto', GR);
  caja(0.4, 2.6, T - 0.6, T + 1.2, 9.8, 17.8, 'concreto', GR);
  caja(0.5, 2.6, 0, T - 0.6, 13, 13.5, 'concreto', BE);
  for (const [a, b] of [[2.6, 8.6], [19, 25]]) {
    const k = (a + b) / 2;
    col('l', k - 1.8, k + 1.8, 0.8, 0, N, H, 0.95, 0.35, 'ladrillo', NA, VI);
    lam('l', k - 0.4, k + 0.4, 0, T - 0.35, 0.8, 0.1, 'liso', BE);
  }
  bal('l', 9.8, 17.8, 0.8, 2.6, 0, N, H, 'concreto', GR, VO);
  lam('l', 9.8, 17.8, T - 0.6, T + 1.2, 2.6, 0.1, 'concreto', GR);
  // balcones de esquina, volados
  for (const [a, b] of [[0, 2.6], [25, 27.7]]) {
    lam('l', a + 0.3, b - 0.3, 0, T, 2.6, 0.06, 'vidrio', VO);
    for (let i = 1; i < N; i++) caja(0.8, 2.6, i * H - 0.25, i * H + 0.85, a, b, 'concreto', GR);
  }
  for (const [s, p] of [['a', 0], ['b', 27.7]]) { // testeros claros del ala
    lam(s, 2.6, 8.3, 0, T, p, 0.05, 'liso', CL);
    col(s, 5, 5.9, p, 0, N, H, 1, 0.5, 'liso', CL, VI);
  }
  // cuerpo sur (x 8,3 a 36,9)
  caja(8.3, 36.9, 0, T, 6.6, 20.8, 'concreto', GR);
  for (const [s, p, d] of [['a', 4.8, 1.8], ['b', 22.6, -1.8]]) {
    const z0 = Math.min(p, p + d), z1 = Math.max(p, p + d);
    for (const [a, b, m, c, y] of [[8.3, 11.6, 'concreto', GR, 0.8], [11.6, 17, 'ladrillo', NA, 0.4], [28, 33.4, 'ladrillo', NA, 0.4], [33.4, 36.9, 'concreto', GR, 0.8]]) {
      caja(a, b, 0, T + y, z0, z1, m, c);
      const k = (a + b) / 2, w = m === 'ladrillo' ? 1.8 : 0.8;
      col(s, k - w, k + w, p, 0, N, H, 0.9, 0.35, m, c, VI);
      if (w > 1) lam(s, k - 0.4, k + 0.4, 0, T - 0.35, p, 0.1, 'liso', BE);
    }
    bal(s, 17, 28, p, p + d, 0, N, H, 'liso', CL, VO);
    lam(s, 17, 28, T - 0.3, T + 0.4, p, 0, 'liso', CL);
    cuad([17, T, z0], [28, T, z0], [28, T, z1], [17, T, z1], 'liso', CL);
    lam(s, 22.2, 22.8, 0, T, p, 0.06, 'liso', CL);
  }
  // costado sur
  for (const [a, b, m, c] of [[6.6, 11.4, 'ladrillo', NA], [16, 20.8, 'ladrillo', NA], [11.4, 16, 'concreto', GR]]) {
    const k = (a + b) / 2;
    lam('r', a, b, 0, T, 36.9, 0.02, m, c);
    col('r', k - 1.6, k + 1.6, 36.9, 0, N, H, 0.9, 0.35, m, c, VI);
  }
  caja(12, 20, T, T + 2.6, 9, 17, 'concreto', GR);
}
