// Torre de ladrillo del conjunto de la Carrera 6 125-40: ventanas corridas, bahías escalonadas y machones de piedra.
export const medidas = { ancho: 22.8, fondo: 24.7, alto: 51 };
export default function edificio({caja: caja0, pano: pano0, techo: techo0, inclinado, cuad, ventana: ventana0, baranda, aviso, rejilla}){
  // el mismo diseño, girado media vuelta en este lote
  const X = u => 22.8 - u, Z = v => 24.7 - v, CA = { frente: 'fondo', fondo: 'frente', izq: 'der', der: 'izq' };
  const caja = (a, b, c, d, e, f, m, k) => caja0(X(a), X(b), c, d, Z(e), Z(f), m, k), techo = (a, b, e, f, y, m, k) => techo0(X(a), X(b), Z(e), Z(f), y, m, k);
  const T = c => c === 'frente' || c === 'fondo' ? X : Z, PL = c => c === 'frente' || c === 'fondo' ? Z : X;
  const pano = (c, a, b, y, q, p, m, k) => pano0(CA[c], T(c)(a), T(c)(b), y, q, PL(c)(p), m, k);
  const ventana = (c, a, b, y, q, p, o) => ventana0(CA[c], T(c)(a), T(c)(b), y, q, PL(c)(p), o);
  const P = 2.95, N = 16, B = 1.2, H = B + N * P + 0.9, W = 22.8, F = 24.7;
  const LAD = 0xa05f45, LA2 = 0x96573f, PIE = 0x857d6c, VID = 0x4a565d, COR = 0xb3b6b2, OSC = 0x3a3b3c;
  const SG = { frente: 1, fondo: -1, izq: 1, der: -1 };
  // muro en trama: lámina de vidrio, franja de antepecho por piso y pilastras; o = {B primer piso, P paso, n pisos, b antepecho, h ventana}
  const muro = (c, p, a0, a1, y1, cols, o) => {
    const s = SG[c], y0 = o.y || 0;
    if (!cols.length) { pano(c, a0, a1, y0, y1, p, o.m, o.c); return; }
    const g0 = Math.max(a0, cols[0][0] - 0.5), g1 = Math.min(a1, cols[cols.length - 1][1] + 0.5), yf = f => o.B + f * o.P + o.b;
    pano(c, g0, g1, yf(0) - 0.4, yf(o.n - 1) + o.h + 0.4, p + s * 0.24, 'vidrio', o.v);
    for (let f = 0; f <= o.n; f++) pano(c, g0, g1, f ? yf(f - 1) + o.h : y0, f < o.n ? yf(f) : y1, p + s * 0.08, o.m, o.d || o.c);
    let a = a0;
    cols.forEach((q, j) => {
      if (q[0] - a > 0.02) pano(c, a, q[0], y0, y1, p, o.m, o.c);
      a = q[1];
      if (o.w) for (let f = (j * 3 + (o.k || 0)) % 5; f < o.n; f += 3 + (f + j) % 3) pano(c, q[0], q[1], yf(f), yf(f) + o.h, p + s * 0.16, 'vidrio', o.w);
    });
    if (a1 - a > 0.02) pano(c, a, a1, y0, y1, p, o.m, o.c);
  };
  const vol = (x0, x1, z0, z1, H, caras, o) => {
    techo(x0, x1, z0, z1, H, 'concreto', o.t || 0x77736b);
    const q = { frente: [z0, x0, x1], fondo: [z1, x0, x1], izq: [x0, z0, z1], der: [x1, z0, z1] };
    for (const c in caras) muro(c, q[c][0], q[c][1], q[c][2], H, caras[c], o);
  };
  const o = { B, P, n: N, b: 0.85, h: 1.65, v: VID, w: COR, m: 'ladrillo', c: LAD, d: LA2, t: 0x7b756b };
  const c = W - 7.9, e = W - 2.6;
  // frente: dos lóbulos de ventana corrida y centro hundido
  vol(2.6, 7.9, 0, 4.6, H, { frente: [[3.1, 7.6]], der: [], izq: [[2.9, 4.2]] }, o);
  vol(c, e, 0, 4.6, H, { frente: [[c + 0.3, e - 0.5]], izq: [], der: [[2.9, 4.2]] }, { ...o, k: 2 });
  vol(7.9, c, 2.8, 4.6, H, { frente: [[8.2, 10.7], [11.9, c - 0.9]] }, { ...o, k: 1 });
  [2.45, e - 0.3].forEach(x => caja(x, x + 0.45, 0, H + 1.2, -0.12, 2.5, 'concreto', PIE));
  // cuerpo y bahías laterales
  const D = 1.4, E = W - 1.4;
  vol(D, E, 4.6, 8.5, H, { frente: [], izq: [[5, 7.9]], der: [[5, 7.9]] }, o);
  vol(0.05, W - 0.05, 8.5, 13.5, H, { frente: [], fondo: [], izq: [[8.9, 13.1]], der: [[8.9, 13.1]] }, { ...o, k: 3 });
  vol(D, E, 13.5, 17.3, H, { fondo: [], izq: [[14, 16.8]], der: [[14, 16.8]] }, { ...o, k: 1 });
  vol(2.7, W - 2.7, 17.3, F - 0.3, H, { fondo: [[3.2, 6.6], [8, 9.2], [W - 9.2, W - 8], [W - 6.6, W - 3.2]], izq: [[18, 18.8], [20.6, F - 0.8]], der: [[18, 18.8], [20.6, F - 0.8]] }, { ...o, k: 4 });
  // remate: penthouse retirado y pérgola oscura
  caja(6, W - 6, H, H + 2.6, 7, 17, 'ladrillo', LA2);
  pano('frente', 6.5, W - 6.5, H + 0.3, H + 2.1, 6.9, 'vidrio', VID);
  [[2.7, 7.8], [c, e]].forEach(q => { pano('frente', q[0], q[1], H, H + 1, 0.15, 'vidrio', 0x6d7a80); pano('frente', q[0], q[1], H + 1, H + 1.25, 0.1, 'metal', OSC); });
  caja(9, W - 9, H + 2.6, H + 4, 9.5, 14.5, 'concreto', PIE);
  // entrada
  ventana('fondo', 9.6, W - 9.6, 0.1, 2.7, F - 0.3, { vidrio: 0x2f3a40, marco: OSC, nx: 3 });
  caja(9.2, W - 9.2, 2.8, 3.1, F - 0.3, F + 0.6, 'concreto', PIE);
}
