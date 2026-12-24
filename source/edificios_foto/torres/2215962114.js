// Torre de ladrillo con franjas verdes, conjunto de la Carrera 50 con Calle 64A.
export const medidas = { ancho: 26.9, fondo: 17.7, alto: 46.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const P = 2.55, N = 17, B = 0.8, H = B + N * P + 0.5, W = 26.9, F = 17.7;
  const LAD = 0xa35a3d, VER = 0x5f6b42, VE2 = 0x4c5636, VID = 0x4c585f, COR = 0xb0b3b0, AZU = 0x2b3354;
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
  const o = { B, P, n: N, b: 0.95, h: 1.2, v: VID, w: COR, m: 'ladrillo', c: LAD, t: 0x7a736a };
  const v = { ...o, m: 'liso', c: VER };
  // x crece hacia la culata occidental
  const r = (a, b) => [a, b], X = x => x, cs = l => l;
  const af = 'izq', de = 'der', Z1 = F - 0.1;
  // bloque del extremo, cuerpo central, bloque saliente y bloque opuesto
  vol(...r(0.1, 6), 4.6, Z1, H, { frente: cs([[1.2, 2.5], [2.9, 4.2]]), fondo: cs([[1.2, 2.5], [2.9, 4.2]]) }, o);
  muro(af, X(0.1), 4.6, Z1, H, [], v);
  vol(...r(6, 20.7), 5.9, 16.5, H, { frente: cs([[6.4, 8.7], [16.2, 16.9], [18, 20.3]]), fondo: cs([[7, 8.4], [11.4, 12.4], [15.4, 16.8]]) }, { ...o, b: 0.5, h: 1.75, k: 1 });
  vol(...r(9.1, 15.8), 0.05, 5.9, H + 1.6, { frente: cs([[9.9, 11.3], [12.2, 12.7], [13.6, 15]]), [af]: [], }, { ...o, k: 2 });
  muro(de, X(15.8), 0.05, 5.9, H + 1.6, [[4.6, 5.3]], v);
  vol(...r(20.7, 26.8), 4.6, Z1, H, { frente: cs([[21.6, 22.9], [23.4, 24.7]]), fondo: cs([[21.6, 22.9], [23.4, 24.7]]), [af]: [] }, { ...o, k: 3 });
  // culata occidental verde: ciega, salvo una ventana junto a la esquina en los pisos 2 a 4
  muro(de, X(26.8), 4.6, Z1, H, [], v);
  for (let f = 1; f < 4; f++) pano(de, 5.4, 7.2, B + f * P + 0.95, B + f * P + 2.15, X(26.8) + 0.08, 'vidrio', VID);
  pano(de, 4.6, 5.9, 0, H, X(6), 'ladrillo', LAD); pano(de, 16.5, Z1, 0, H, X(6), 'ladrillo', LAD);
  // balcones verdes en los dos nichos
  for (let f = 0; f < N; f++) {
    const y = B + f * P;
    [[6, 9.1], [17.9, 20.7]].forEach(q => {
      const [a, b] = r(q[0], q[1]);
      pano('frente', a, b, y - 0.15, y + 0.3, 4.75, 'liso', VER); pano('frente', a, b, y + 0.85, y + 0.97, 4.75, 'metal', 0x6e7274);
      cuad([a, y - 0.15, 4.75], [b, y - 0.15, 4.75], [b, y - 0.15, 5.9], [a, y - 0.15, 5.9], 'liso', VE2);
    });
  }
  pano(af, 4.75, 5.9, 0, H, X(17.9), 'liso', VER); pano('frente', ...r(17.75, 17.9), 0, H, 4.75, 'liso', VER);
  // marcos azules que agrupan dos pisos
  [1, 13].forEach(f => {
    const y = B + f * P + 0.5, t = y + 2 * P - 0.5, [a, b] = r(0.8, 4.6);
    [[a, b, y, y + 0.25], [a, b, t, t + 0.25], [a, a + 0.25, y, t], [b - 0.25, b, y, t]].forEach(q => caja(q[0], q[1], q[2], q[3], 4.25, 4.6, 'liso', AZU));
  });
  // remate y entrada
  caja(...r(10.5, 16), H, H + 2.6, 7.5, 13.5, 'ladrillo', LAD);
  ventana('frente', ...r(10.4, 14.6), 0.1, 2.1, 0.05, { vidrio: 0x2f3a40, marco: 0x26282a, nx: 4 });
}
