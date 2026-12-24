// Torre en cruz, Avenida Carrera 91 con Calle 128A Bis: testeros crema ciegos, rincones de ladrillo y pañete gris.
export const medidas = { ancho: 25.7, fondo: 25.7, alto: 71 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const P = 2.6, N = 26, B = 0.4, H = B + N * P + 0.6, L = 25.7;
  const CRE = 0xb5ae9d, GRI = 0x77736c, GR2 = 0x625f5a, LAD = 0xa8583a, VID = 0x46525a, COR = 0xa9aca8;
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
  const base = { B, P, n: N, b: 1.0, h: 1.25, v: VID };
  const g = { ...base, m: 'liso', c: GR2, w: COR }, e = { ...base, m: 'liso', c: GRI }, l = { ...base, m: 'ladrillo', c: LAD, w: COR };
  const a = 1.2, b = 6.4, c = L - b, d = L - a, t0 = 8.8, t1 = 16.9;
  techo(b, c, a, d, H, 'concreto', 0x6f6b64); techo(a, b, b, c, H, 'concreto', 0x6f6b64); techo(c, d, b, c, H, 'concreto', 0x6f6b64);
  // hombros grises junto a cada testero, con la ventanita del borde
  [['frente', a], ['fondo', d], ['izq', a], ['der', d]].forEach((q, i) => {
    muro(q[0], q[1], b, t0, H, [[t0 - 0.8, t0 - 0.2]], e);
    muro(q[0], q[1], t1, c, H, [[t1 + 0.2, t1 + 0.8]], e);
  });
  // flancos de los brazos: ladrillo afuera, gris hacia el rincón
  [['izq', b, 0], ['der', c, 0], ['frente', b, 1], ['fondo', c, 1]].forEach((q, i) => {
    muro(q[0], q[1], a, a + 2.6, H, [[a + 1.2, a + 2.1]], { ...l, k: i });
    muro(q[0], q[1], a + 2.6, b, H, [[a + 3.1, b - 0.3]], { ...g, k: i + 1 });
    muro(q[0], q[1], c, d - 2.6, H, [[c + 0.3, d - 3.1]], { ...g, k: i + 2 });
    muro(q[0], q[1], d - 2.6, d, H, [[d - 2.1, d - 1.2]], { ...l, k: i + 3 });
  });
  // testeros crema con el marco calado arriba
  const T = (x0, x1, z0, z1) => caja(x0, x1, 0, H + 0.4, z0, z1, 'concreto', CRE);
  T(t0, t1, 0, a + 0.1); T(t0, t1, d - 0.1, L); T(0, a + 0.1, t0, t1); T(d - 0.1, L, t0, t1);
  [[0, 0.5], [L - 0.5, L]].forEach(q => {
    caja(t0, t1, H + 1.9, H + 2.4, q[0], q[1], 'concreto', CRE); caja(q[0], q[1], H + 1.9, H + 2.4, t0, t1, 'concreto', CRE);
    [t0, t1 - 0.5].forEach(u => { caja(u, u + 0.5, H + 0.4, H + 1.9, q[0], q[1], 'concreto', CRE); caja(q[0], q[1], H + 0.4, H + 1.9, u, u + 0.5, 'concreto', CRE); });
  });
  caja(10, 15.7, H, H + 2.6, 10.3, 15.4, 'liso', GRI);
  // entrada
  ventana('izq', a + 0.6, b - 0.6, 0.1, 2.5, b, { vidrio: 0x2f3a40, marco: 0x2b2d2f, nx: 4 });
}
