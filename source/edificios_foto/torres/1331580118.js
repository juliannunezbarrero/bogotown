// Edificio de ladrillo de 16 pisos sobre la Carrera 15 frente al Country Club, con marquesina de lona en la entrada.
export const medidas = { ancho: 45.2, fondo: 32, alto: 51.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const P = 3.0, N = 16, B = 1.3, H = B + N * P + 0.7, W = 45.2, F = 32;
  const LAD = 0x9c5638, LA2 = 0x8f4d32, VID = 0x46525a, COR = 0xb0b4b2, OSC = 0x33363a, LONA = 0x6e1f2a;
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
  const o = { B, P, n: N, b: 0.8, h: 1.6, v: VID, w: COR, m: 'ladrillo', c: LAD, d: LA2, t: 0x79726a };
  const BAH = [[5.5,17.4],[28,40]], COL = [[3.2,4.9],[7,10.9],[12.8,16.9],[18.9,19.9],[21.1,22.3],[23.9,27.6],[29.4,33.4],[35.2,38.4],[40.4,41.8],[42.4,44.6]];
  techo(0.1, W - 0.1, 1.1, F, H, 'concreto', 0x79726a);
  // frente: dos bahías apenas salientes; cada tramo con sus columnas de ventanas
  let a = 0.1;
  const tramo = (x0, x1, z, k) => muro('frente', z, x0, x1, z < 1 ? H + 1 : H, COL.filter(q => q[0] >= x0 && q[1] <= x1), { ...o, k });
  BAH.forEach((q, i) => {
    tramo(a, q[0], 1.1, i); tramo(q[0], q[1], 0.05, i + 2);
    pano('izq', 0.05, 1.1, 0, H + 1, q[0], 'ladrillo', LAD); pano('der', 0.05, 1.1, 0, H + 1, q[1], 'ladrillo', LAD); techo(q[0], q[1], 0.05, 1.1, H + 1, 'ladrillo', LA2);
    a = q[1];
  });
  tramo(a, W - 0.1, 1.1, 4);
  // costados y espalda
  const lado = [[2, 4], [6.2, 8.8], [11.4, 12.8], [15, 17.6], [20.4, 21.8], [24, 26.6], [28.8, 30.8]];
  muro('izq', 0.1, 1.1, F, H, lado, { ...o, k: 1 }); muro('der', W - 0.1, 1.1, F, H, lado, { ...o, k: 3 });
  muro('fondo', F, 0.1, W - 0.1, H, [[2, 5], [7, 10], [12, 13.2], [15.4, 18.6], [21, 24], [26.4, 29.6], [31.8, 33], [35, 38], [40, 43]], { ...o, k: 2 });
  // balcones-jardinera de la esquina izquierda
  for (let f = 1; f < N; f++) caja(-0.5, 0.1, B + f * P - 0.1, B + f * P + 0.75, 1.6, 4.6, 'ladrillo', LA2);
  // remate
  caja(BAH[0][0] + 1, BAH[0][1] - 1, H, H + 2.6, 5, 15, 'ladrillo', LA2); caja(BAH[1][0] + 1, BAH[1][1] - 1, H, H + 2.6, 5, 15, 'ladrillo', LA2);
  caja(19, 26, H, H + 3.4, 13, 20, 'ladrillo', LAD);
  // entrada: escalinata, puerta y marquesina de lona
  const e0 = 24.6, e1 = 31.6, em = (e0 + e1) / 2;
  for (let i = 0; i < 4; i++) caja(e0 + 1, e1 - 1, 0, 0.3 * (i + 1), -1.4 + i * 0.35, 1.1, 'concreto', 0x8d877b);
  ventana('frente', em - 2, em + 2, 1.2, 3.5, -0.02, { vidrio: 0x2d373d, marco: OSC, nx: 4 });
  [e0 + 0.2, e1 - 0.4].forEach(x => caja(x, x + 0.2, 0, 3.8, -1.4, -1.2, 'metal', OSC));
  const pf = [[e0, 3.7], [e0 + 1.4, 5], [em, 5.6], [e1 - 1.4, 5], [e1, 3.7]];
  for (let i = 0; i < 4; i++) {
    const [x0, y0] = pf[i], [x1, y1] = pf[i + 1];
    cuad([x0, y0, -1.45], [x1, y1, -1.45], [x1, y1, 1.1], [x0, y0, 1.1], 'liso', LONA);
    cuad([x0, 3.7, -1.45], [x1, 3.7, -1.45], [x1, y1, -1.45], [x0, y0, -1.45], 'liso', LONA);
  }
}
