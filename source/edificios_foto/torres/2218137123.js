export const medidas = { ancho: 40.9, fondo: 40.6, alto: 51.0 };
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
  const LAD = 0x9f7a58, CRE = 0xb9ab97, OSC = 0x34363b, LOSA = 0xa9a69d, VID = 0x71808a, B = 3.6, H = 2.9, N = 16, M = 8, T = B + N * H, TM = B + M * H;
  caja(0.3, 40.6, 0, B, 1.6, 36, 'liso', OSC); caja(1.4, 14.2, 0, B, 36, 40.4, 'liso', OSC);
  caja(0.6, 28.4, B, T, 0.6, 22.2, 'liso', OSC);                 // torre alta de la esquina
  caja(29.2, 40.3, B, TM, 1.4, 36, 'liso', OSC);
  cuad([0.6, B, 0.6], [40.3, B, 0.6], [40.3, B, 36], [0.6, B, 36], 'liso', OSC); // cielo del voladizo
                // cuerpo sur
  caja(1.4, 14.2, B, TM, 22.2, 40.3, 'ladrillo', LAD);           // cuerpo oriental
  caja(14.2, 29.2, B, TM, 22.2, 36, 'ladrillo', LAD);
  // fachada de marcos de ladrillo corridos de a dos y tres pisos, con balcones claros en los huecos.
  // esquina [a0,b], ventanas [b,c], paño oscuro con balcones [c,a1]; inv: esquina a la derecha
  const marcos = (cara, a0, a1, p, n, inv, f0, color) => {
    const o = s(cara), L = a1 - a0, u = (x, y) => (inv ? [a1 - y, a1 - x] : [a0 + x, a0 + y]);
    const e = L * 0.2, m = L * 0.56, yt = B + n * H;
    pano(cara, a0, a1, B, yt, p + o * 0.03, 'vidrio', VID);
    const [d0, d1] = u(m + (L - m) * 0.32, m + (L - m) * 0.7);
    pano(cara, d0, d1, B, yt, p + o * 0.07, 'liso', OSC);
    for (let i = 0; i < n; i++) {
      const y = B + i * H, col = color(i), gE = Math.floor((i + f0) / 2) % 2, gO = Math.floor((i + f0) / 3) % 2;
      const [v0, v1] = u(e, m); sal(cara, v0, v1, y - 0.25, y + 0.85, p, 0.6, 'ladrillo', col);
      const [c0, c1] = u(0, e), [k0, k1] = u(m, L);
      if (gE) sal(cara, c0, c1, y - 0.2, y + 0.3, p, 0.9, 'liso', LOSA); else sal(cara, c0, c1, y - 0.25, y + 0.85, p, 0.6, 'ladrillo', col);
      if (gO) sal(cara, k0, k1, y - 0.2, y + 0.25, p, 0.9, 'liso', LOSA); else sal(cara, k0, k1, y - 0.25, y + (i % 3 === 1 ? 0.5 : 0.85), p, 0.6, 'ladrillo', col);
      // jambas de los marcos
      const j = (x0, x1) => { const [q0, q1] = u(x0, x1); pano(cara, q0, q1, y, y + H, p + o * 0.58, 'ladrillo', col); };
      if (!gE) j(0, 0.8); if (!gO) j(L - 0.8, L); if (gE !== gO) j(e - 0.5, e + 0.5); else j(m - 0.5, m + 0.5);
    }
    sal(cara, a0, a1, yt - 0.35, yt + 1.1, p, 0.6, 'ladrillo', color(n));
  };
  const tono = () => LAD;
  marcos('frente', 0, 28.6, 0.6, N, false, 0, tono);
  marcos('izq', 0, 22.4, 0.6, N, false, 0, tono);
  marcos('frente', 29.1, 40.9, 1.4, M, true, 1, i => (i < 4 ? CRE : LAD));
  marcos('izq', 22.9, 40.4, 1.4, M, true, 1, tono);
  marcos('der', 1.4, 36, 40.3, M, false, 1, tono);
  // torre: costado sur y espalda, sobre los cuerpos bajos
  const alto = (cara, a0, a1, p, v) => {
    trama(cara, a0, a1, p, TM, H, N - M, { v, c: LAD, vid: VID });
    balcones(cara, v[0][0], v[0][1], p, TM + H, H, N - M - 1, 0.6, 'liso', LOSA, 0.3);
    sal(cara, a0, a1, T - 0.35, T + 1.1, p, 0.2, 'ladrillo', LAD);
  };
  alto('fondo', 0, 28.6, 22.2, [[1.5, 6.5], [8.5, 13], [16, 19], [22, 26.5]]); alto('der', 0, 22.2, 28.4, [[1.5, 6], [8, 12], [15, 20]]);
  // culatas orientales: ladrillo con una sola pila de balcones
  pano('fondo', 2.6, 6.8, B, TM, 40.34, 'vidrio', VID);
  for (let i = 0; i < M; i++) { pano('fondo', 2.6, 6.8, B + i * H - 0.3, B + i * H + 0.3, 40.4, 'liso', LOSA); if (i % 4 < 2) sal('fondo', 2.6, 6.8, B + i * H - 0.1, B + i * H + 0.8, 40.3, 0.35, 'liso', OSC); }
  trama('fondo', 14.2, 40.3, 36, B, H, M, { v: [[17, 20], [23, 25], [28, 31.5], [35, 38.5]], c: LAD, vid: VID });
  // cubiertas
  techo(0.6, 28.4, 0.6, 22.2, T + 0.06, 'concreto', 0x85817a); caja(9, 19, T, T + 2.6, 7, 15, 'liso', LOSA);
  caja(1.4, 14.2, TM, TM + 1, 39.9, 40.3, 'ladrillo', LAD); caja(14.2, 40.3, TM, TM + 1, 35.6, 36, 'ladrillo', LAD);
  caja(8, 13, TM, TM + 2.4, 24, 31, 'liso', 0xb4b2ac);
  // primer piso: garaje, medidores y portería
  [[2, 9], [10.5, 17], [18.5, 27], [31, 39]].forEach(([a, b], i) => ventana('frente', a, b, 0.3, 3, 1.6, { vidrio: i === 1 ? 0x24272b : 0x46535b, marco: 0x1f2124, nx: 4, ny: 1 }));
  [[3, 9], [11, 18]].forEach(([a, b]) => ventana('izq', a, b, 0.3, 3, 0.3, { vidrio: 0x46535b, marco: 0x1f2124, nx: 3, ny: 1 }));
}
