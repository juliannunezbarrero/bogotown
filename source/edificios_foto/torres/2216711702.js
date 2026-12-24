// Conjunto de dos torres de ladrillo con balcones oscuros y portería baja entre ellas, Calle 127D con Carrera 19.
export const medidas = { ancho: 71.3, fondo: 27, alto: 51.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const P = 2.83, N = 17, N2 = 14, B = 0.6, H = B + N * P + 0.6, H2 = B + N2 * P + 0.6, W = 71.3;
  const LAD = 0xa9623f, BEI = 0xa89d86, OSC = 0x35363a, OS2 = 0x2a2b2e, VID = 0x4d5a61, COR = 0xb0b3af;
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
  const o = { B, P, n: N, b: 0.9, h: 1.45, v: VID, w: COR, m: 'ladrillo', c: LAD, t: 0x7b746a }, i2 = { ...o, n: N2 };
  // espejo: e(x) pone la torre izquierda o la derecha
  [0, 1].forEach(m => {
    const X = x => m ? W - x : x, r = (a, b) => m ? [W - b, W - a] : [a, b], cs = l => m ? l.map(q => r(q[0], q[1])).reverse() : l;
    const af = m ? 'der' : 'izq', de = m ? 'izq' : 'der';
    // torre alta de esquina
    vol(...r(0.9, 12), 1.1, 26.6, H, { frente: cs([[2, 4.6], [6, 7.2], [10, 11.3]]), fondo: cs([[2, 4.6], [6, 7.2], [9, 11.3]]), [de]: [[1.9, 3.1], [5, 6.4], [22, 24.6]] }, { ...o, k: m });
    muro(af, X(0.9), 1.1, 26.6, H, [[2, 4], [5, 5.8], [7.6, 10], [15.6, 18], [19.6, 20.4], [22.8, 25]], { ...o, k: 2 + m });
    pano('frente', ...r(7.7, 9.4), 0, H + 1, 0.98, 'concreto', BEI); pano('fondo', ...r(7.6, 8.7), 0, H + 1, 26.72, 'concreto', BEI);
    pano(af, 12, 14, 0, H + 1, X(0.78), 'concreto', BEI);
    // torre interior, más baja y retirada
    vol(...r(12, 27.7), 6.8, 20, H2, { frente: cs([[13, 14.6], [16.4, 18.4], [19.6, 21.2], [23.4, 26]]), fondo: cs([[13, 14.6], [16.4, 18.4], [19.6, 21.2], [23.4, 26]]), [de]: [[8, 9.6], [11.6, 14], [16.6, 18.4]] }, { ...i2, k: 3 - m });
    // balcones oscuros
    for (let f = 1; f < N; f++) {
      const y = B + f * P - 0.15;
      balc('frente', 1.1, ...r(1.6, 5), y, 1.1, 1, 'liso', OSC, OS2);
      balc(af, X(0.9), 7, 10.6, y, 0.85, 1, 'liso', OSC, OS2);
      balc(af, X(0.9), 15, 18.6, y + (f % 2 ? 0 : 0.02), 0.85, 1, 'liso', OSC, OS2);
      if (f >= N2) continue;
      balc('frente', 6.8, ...r(16, 19), y, 1.1, 1, 'liso', OSC, OS2);
      balc('frente', 6.8, ...r(23, 27), y, 1.3, 1, 'liso', OSC, OS2);
      balc(de, X(27.7), 11, 14.4, y, 1.1, 1, 'liso', OSC, OS2);
    }
    // remates: cuarto de máquinas y pérgola
    caja(...r(3.4, 9), H, H + 2.8, 9, 18, 'ladrillo', LAD); caja(...r(5, 7.4), H + 2.8, H + 4.2, 12, 15, 'ladrillo', 0x98573a);
    caja(...r(1.2, 11.6), H + 1.9, H + 2.1, 2, 7, 'metal', OSC); [1.4, 11.2].forEach(x => caja(...r(x, x + 0.2), H, H + 1.9, 2.2, 2.4, 'metal', OSC));
    caja(...r(15, 21), H2, H2 + 2.4, 10, 16, 'ladrillo', LAD);
  });
  // portería baja entre las torres
  caja(27.7, W - 27.7, 0, 3.6, 8.2, 18.8, 'ladrillo', LAD);
  caja(26.6, W - 26.6, 3.2, 4.1, 4.6, 8.4, 'ladrillo', 0xb06a48);
  ventana('frente', 29, 35.4, 0.1, 3, 8.2, { vidrio: 0x43565a, marco: OS2, nx: 4 }); ventana('frente', 36.2, 42.4, 0.1, 3, 8.2, { vidrio: 0x43565a, marco: OS2, nx: 4 });
  [27.2, 35.6, W - 27.8].forEach(x => caja(x, x + 0.5, 0, 3.2, 4.8, 5.3, 'ladrillo', LAD));
}
