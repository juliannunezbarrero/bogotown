// Conjunto de ladrillo de 17 pisos en la Calle 117D con Avenida Suba: dos bloques en diagonal, balcones curvos y buitrón de vidrio.
export const medidas = { ancho: 52.7, fondo: 35, alto: 54 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const P = 2.85, N = 17, B = 1.0, H = B + N * P + 0.6;
  const LAD = 0x9d5a3e, LA2 = 0x8c4e36, VID = 0x505c62, COR = 0xb2b4b0, OSC = 0x37383a;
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
  const o = { B, P, n: N, b: 0.9, h: 1.4, v: VID, w: COR, m: 'ladrillo', c: LAD, t: 0x7a736a };
  // balcón de planta ochavada: tres paños y losa
  const curvo = (c, p, a0, a1, y, d) => {
    const s = SG[c], q = p - s * d, g = (a1 - a0) * 0.22, eje = c === 'frente' || c === 'fondo', t = (a, z, h) => eje ? [a, y + h, z] : [z, y + h, a];
    cuad(t(a0, p, 0), t(a0 + g, q, 0), t(a0 + g, q, 1), t(a0, p, 1), 'ladrillo', LA2); cuad(t(a1, p, 0), t(a1 - g, q, 0), t(a1 - g, q, 1), t(a1, p, 1), 'ladrillo', LA2);
    pano(c, a0 + g, a1 - g, y, y + 1, q, 'ladrillo', LA2); cuad(t(a0, p, 0), t(a1, p, 0), t(a1 - g, q, 0), t(a0 + g, q, 0), 'liso', LA2);
  };
  // bloque nororiental
  vol(26.4, 36.8, 2.6, 15.2, H, { frente: [[27.2, 28], [29.4, 31], [32.2, 34.6], [35.2, 36.4]], izq: [[4, 5], [7, 8]], der: [[3.6, 4.4]] }, o);
  vol(36.8, 43.6, 6.6, 16, H, { frente: [[38, 39.2], [41, 42.2]], fondo: [[38, 39.4], [40.8, 42.2]], izq: [] }, { ...o, k: 1 });
  vol(43.6, 52.6, 0.9, 17, H, { frente: [[44.2, 45.2], [45.9, 48.1], [49.2, 49.9], [50.8, 52]], izq: [[2.4, 3.2]], fondo: [[44.6, 46.4], [47.6, 48.4], [49.8, 51.8]], der: [[2, 3.4], [5.4, 7.2], [8.4, 9.2], [11, 12.8], [14.6, 16]] }, { ...o, k: 2 });
  pano('fondo', 26.4, 36.8, 0, H, 15.2, 'ladrillo', LAD);
  // núcleo y buitrón de vidrio
  vol(15.4, 26.4, 13.3, 19.6, H, { frente: [[16.8, 18.4], [20.6, 22.4]], fondo: [], izq: [], der: [[15.8, 17]] }, { ...o, k: 3 });
  vol(11.4, 15.4, 17, 29, H, { fondo: [[12.4, 14.4]] }, o);
  pano('frente', 11.4, 15.4, 0, H, 17, 'ladrillo', LA2); pano('frente', 12.4, 14.4, 2.5, H - 1, 16.85, 'vidrio', 0x7b868a); pano('frente', 13.3, 13.5, 2.5, H - 1, 16.75, 'metal', OSC);
  for (let f = 1; f < N; f += 2) pano('frente', 12.4, 14.4, B + f * P, B + f * P + 0.3, 16.75, 'metal', OSC);
  // bloque suroccidental
  vol(0.1, 11.4, 12.8, 34, H, { frente: [[0.9, 1.7], [3, 4.6], [5.8, 8.2], [9.2, 10.6]], izq: [[14, 15.4], [17, 18.6], [20.6, 21.4], [23, 25], [27.4, 28.2], [30.4, 32.4]], fondo: [[1, 2.4], [4, 6.6], [8.4, 9.8]], der: [[30, 31.4]] }, { ...o, k: 4 });
  vol(15.4, 24.6, 19.6, 34.6, H, { der: [[21, 22.6], [24.6, 27], [29, 30.4]], fondo: [[16.4, 18], [19, 21.4], [22.6, 24]], izq: [[30, 31.4]] }, { ...o, k: 1 });
  // balcones
  for (let f = 1; f < N; f++) {
    const y = B + f * P - 0.12;
    curvo('frente', 2.6, 31.8, 36.7, y, 1.3); curvo('frente', 0.9, 45.4, 49, y, 1.2); curvo('frente', 12.8, 5.2, 10.9, y, 1.3);
    curvo('izq', 0.1, 22.4, 25.6, y, 0.9); curvo('fondo', 34, 3.6, 7, y, 0.9); curvo('fondo', 34.6, 18.6, 21.8, y, 0.4);
    curvo('der', 24.6, 24, 27.6, y, 1.1);
  }
  // remates arqueados sobre las pilas de balcones y áticos
  [[32, 36, 2.8], [45.6, 49, 1.1], [5.8, 9.6, 13]].forEach(q => {
    const [a, b, z] = q, g = (b - a) * 0.25, y = H + 1.6, t = 0.9;
    caja(a, b, H, y, z, z + 3, 'ladrillo', LAD); pano('frente', a + 0.5, b - 0.5, H + 0.2, y - 0.2, z - 0.1, 'vidrio', VID);
    cuad([a - 0.2, y, z - 0.2], [a + g, y + t, z - 0.2], [a + g, y + t, z + 3], [a - 0.2, y, z + 3], 'metal', OSC);
    cuad([b + 0.2, y, z - 0.2], [b - g, y + t, z - 0.2], [b - g, y + t, z + 3], [b + 0.2, y, z + 3], 'metal', OSC);
    cuad([a + g, y + t, z - 0.2], [b - g, y + t, z - 0.2], [b - g, y + t, z + 3], [a + g, y + t, z + 3], 'metal', OSC);
    cuad([a - 0.2, y, z - 0.2], [a + g, y + t, z - 0.2], [b - g, y + t, z - 0.2], [b + 0.2, y, z - 0.2], 'ladrillo', LA2);
  });
  caja(28, 43, H, H + 3, 8, 14.5, 'ladrillo', LAD); caja(46, 51.5, H, H + 5.4, 8, 15, 'ladrillo', LAD); pano('der', 9, 14, H + 0.9, H + 2.3, 51.6, 'vidrio', VID);
  caja(2, 9.5, H, H + 3, 20, 31, 'ladrillo', LAD); caja(17, 23.5, H, H + 3.2, 16, 27, 'ladrillo', LA2);
  // vestíbulo saliente
  caja(27, 36, 0, 3.3, 0.6, 2.8, 'ladrillo', LAD); caja(26.8, 36.2, 3.3, 3.7, 0.2, 2.9, 'liso', LA2);
  ventana('frente', 27.6, 31.2, 0.7, 2.8, 0.6, { vidrio: VID, marco: OSC, nx: 3 }); ventana('frente', 31.8, 35.4, 0.1, 2.8, 0.6, { vidrio: VID, marco: OSC, nx: 3 });
}
