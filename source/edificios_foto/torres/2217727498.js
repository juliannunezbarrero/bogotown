// Torre de 30 pisos en la Calle 170 con Carrera 7: pañete negro y terracota, marcos horizontales cada cinco pisos.
export const medidas = { ancho: 19.8, fondo: 20.6, alto: 85.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const P = 2.72, N = 30, B = 1.2, H = B + N * P + 0.6;
  const NEG = 0x3a3c3f, NE2 = 0x303235, TER = 0xb06a45, MAR = 0x5b5f58, VID = 0x55626a, COR = 0xaab0b0;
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
  // balcón: antepecho, costados y losa vista desde abajo
  const balc = (c, p, a0, a1, y, d, h, m, col, col2) => {
    const s = SG[c], q = p - s * d, eje = c === 'frente' || c === 'fondo', pt = (a, z) => eje ? [a, y, z] : [z, y, a];
    pano(c, a0, a1, y, y + h, q, m, col);
    pano(eje ? 'izq' : 'frente', Math.min(p, q), Math.max(p, q), y, y + h, a0, m, col);
    pano(eje ? 'der' : 'fondo', Math.min(p, q), Math.max(p, q), y, y + h, a1, m, col);
    cuad(pt(a0, p), pt(a1, p), pt(a1, q), pt(a0, q), 'liso', col2);
  };
  const base = { B, P, n: N, b: 0.9, h: 1.4, v: VID, w: COR, m: 'liso', t: 0x4a4b4d }, k = { ...base, c: NEG }, t = { ...base, c: TER };
  // barra norte: negra con esquina terracota
  vol(9, 19.7, 0.3, 13.7, H, { frente: [[10.2, 11.7], [13.4, 14.6], [17, 18.8]] }, k);
  muro('der', 19.7, 0.3, 3.7, H, [[1.1, 2.7]], k);
  muro('der', 18.7, 3.7, 6.1, H, [[3.9, 5.9]], { ...k, b: 0.1, h: 2.2, c: NE2 });
  muro('der', 19.7, 6.1, 10.4, H, [[6.8, 8.1]], { ...k, b: 0.3, h: 2 });
  muro('der', 18.7, 10.4, 13.7, H, [[10.7, 13.4]], { ...k, b: 0.1, h: 2.2, c: NE2 });
  pano('fondo', 18.7, 19.7, 0, H, 3.7, 'liso', NE2); pano('frente', 18.7, 19.7, 0, H, 6.1, 'liso', NE2);
  pano('fondo', 18.7, 19.7, 0, H, 10.4, 'liso', NE2);
  vol(16, 19.8, 13.7, 19.3, H, { frente: [], der: [[14.4, 15.7], [16.8, 18.1]] }, t);
  // cuerpo central y culata occidental casi ciega
  vol(3.4, 16, 13.7, 20, H, { fondo: [[8, 8.9]], der: [[19.35, 19.9]] }, { ...k, w: 0 });
  pano('fondo', 16, 19.8, 0, H, 19.3, 'liso', NEG);
  // costado sur: terracota, balcones y paño negro
  vol(0.2, 3.4, 14.6, 18.1, H, { frente: [], fondo: [], izq: [[15.6, 17.1]] }, t);
  pano('izq', 18.1, 20, 0, H, 3.4, 'liso', TER);
  vol(1.4, 3.4, 5.2, 14.6, H, { izq: [[5.7, 6.9], [8.2, 10.6], [11.6, 14.1]] }, { ...k, b: 0.3, h: 2 });
  vol(0.2, 3.4, 2.4, 5.2, H, { frente: [], fondo: [], izq: [[3, 4.6]] }, k);
  pano('izq', 0.3, 2.4, 0, H, 3.4, 'liso', TER);
  // fachada oriental: franja terracota al sur
  vol(3.4, 9, 0.3, 13.7, H, { frente: [[4.4, 5.7], [6.9, 8.2]] }, t);
  // balcones
  for (let f = 1; f < N; f++) {
    const y = B + f * P - 0.1;
    pano('der', 3.7, 6.1, y, y + 1, 19.5, 'liso', NE2); pano('der', 10.4, 13.7, y, y + 1, 19.5, 'liso', NE2);
    if (f % 2) pano('izq', 11.4, 14.4, y, y + 1, 1.2, 'liso', NE2);
  }
  // marcos horizontales que doblan la esquina
  for (let f = 3; f < N; f += 5) [f, f + 1].forEach(q => {
    const y = B + q * P - 0.15;
    balc('der', 19.7, 0, 13.7, y, 0.5, 0.35, 'liso', MAR, MAR); balc('frente', 0.3, 9, 20.1, y, 0.5, 0.35, 'liso', MAR, MAR);
    balc('izq', 1.4, 5.2, 14.6, y, 0.6, 0.35, 'liso', MAR, MAR);
  });
  // remate y primer piso
  caja(7, 14, H, H + 3, 6, 13, 'liso', NE2); caja(9, 12, H + 3, H + 4.6, 8, 11, 'liso', NEG);
  ventana('frente', 10, 15, 0.1, 3, 0.3, { vidrio: 0x2f3a40, marco: 0x202224, nx: 4 });
  caja(9.6, 15.4, 3.1, 3.4, -0.8, 0.3, 'concreto', MAR);
}
