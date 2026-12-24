export const medidas = { ancho: 29.8, fondo: 20.9, alto: 52.0 };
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
  const ROJ = 0x865643, ARE = 0x9b835f, OSC = 0x2e2b2a, LOSA = 0x9a958b, VID = 0x65747e, B = 5.6, H = 2.6, N = 17, M = 11, T = B + N * H, TM = B + M * H;
  const C = 12.4; // junta entre el cuerpo bajo (occidente) y la torre
  caja(0, 29.8, 0, B, 0.4, 11.3, 'ladrillo', ROJ); caja(0.2, 12.7, 0, B, 11.3, 20.8, 'ladrillo', ROJ); caja(19.1, 28.5, 0, B, 11.3, 20.6, 'ladrillo', ROJ);
  caja(0, C, B, TM, 0.4, 11.3, 'ladrillo', ARE); caja(0.2, C, B, TM, 11.3, 20.8, 'ladrillo', ARE);
  caja(C, 29.8, B, T, 0.4, 12.5, 'ladrillo', ARE); caja(19.1, 28.4, B, T, 12.5, 20.6, 'ladrillo', ARE);
  // frente
  trama('frente', 0, C, 0.4, B, H, M, { v: [[1.3, 2.9], [4.2, 6.4], [7.6, 8.7], [9.4, 12]], c: ARE, vid: VID });
  trama('frente', C, 29.8, 0.4, B, H, N, { v: [[14.4, 17], [18.4, 20], [21.6, 23.1], [23.9, 25.3], [26.5, 28.4]], c: ARE, vid: VID });
  // marcos rojos de arriba abajo
  [[0, 1.2, TM + 2], [C - 0.4, C + 0.5, T + 2.2], [C + 0.9, 14.3, T + 2.2], [17.1, 18.2, T], [28.6, 29.8, T + 2.2]].forEach(([a, b, y]) => sal('frente', a, b, B, y, 0.4, 0.4, 'ladrillo', ROJ));
  pano('frente', C + 0.5, C + 0.9, B, T, 0.2, 'liso', OSC);
  balcones('frente', 9.4, 12, 0.4, B, H, M, 0.3, 'liso', LOSA, 0.25); balcones('frente', 14.4, 17, 0.4, B, H, N, 0.3, 'liso', LOSA, 0.25);
  // repisas rojas alternadas
  for (let i = 1; i < N; i++) {
    const y = B + i * H;
    if (i < M) sal('frente', i % 2 ? 3.6 : 1.2, 9.3, y - 0.3, y + 0.25, 0.4, 0.3, 'ladrillo', ROJ);
    sal('frente', 21, i % 2 ? 25.8 : 28.6, y - 0.3, y + 0.25, 0.4, 0.3, 'ladrillo', ROJ);
  }
  // coronas: vigas en marco sobre las terrazas
  const corona = (x0, x1, z0, z1, y, h) => {
    caja(x0, x1, y + h - 0.8, y + h, z0, z0 + 0.5, 'ladrillo', ROJ); caja(x0, x0 + 0.5, y + h - 0.8, y + h, z0, z1, 'ladrillo', ROJ); caja(x1 - 0.5, x1, y + h - 0.8, y + h, z0, z1, 'ladrillo', ROJ);
    [[x0, z1 - 1.2], [x1 - 1.2, z1 - 1.2]].forEach(([x, z]) => caja(x, x + 1.2, y, y + h - 0.8, z, z + 1.2, 'ladrillo', ROJ));
  };
  corona(0, C, 0, 20.8, TM, 2); corona(C, 29.8, 0, 12.5, T, 2.2);
  caja(15, 26, T, T + 2, 5, 11, 'ladrillo', ARE);
  // oriente
  trama('der', 0.4, 12.5, 29.8, B, H, N, { v: [[1.6, 2.5], [3.9, 6.3], [7.6, 9.6], [10.8, 12]], c: ARE, vid: VID });
  pano('der', 0.4, 1.4, B, T, 30.0, 'ladrillo', ROJ); balcones('der', 3.9, 6.3, 29.8, B, H, N, 0.25, 'ladrillo', ROJ, 0.35);
  trama('der', 12.5, 20.6, 28.4, B, H, N, { v: [[13.4, 15.2], [17, 19.6]], c: ARE, vid: VID }); balcones('der', 17, 19.6, 28.4, B, H, N, 0.3, 'ladrillo', ROJ, 0.4);
  // occidente: cuerpo bajo y, encima, la torre
  trama('izq', 0.4, 11.3, 0, B, H, M, { v: [[5, 6.4], [7.4, 8.4]], c: ROJ, vid: VID });
  trama('izq', 11.3, 20.8, 0.2, B, H, M, { v: [[12.4, 15.4], [17, 18.4]], c: ARE, vid: VID }); balcones('izq', 12.4, 15.4, 0.2, B, H, M, 0.3, 'liso', LOSA, 0.4);
  trama('izq', 0.4, 12.5, C, TM, H, N - M, { v: [[5, 6.2], [8.4, 10.4]], c: ROJ, vid: VID });
  // atrás
  trama('fondo', 0.2, C, 20.8, B, H, M, { v: [[1.4, 4], [5.4, 7], [8.6, 11]], c: ARE, vid: VID });
  trama('fondo', 19.1, 28.4, 20.6, B, H, N, { v: [[20.2, 22.8], [24.4, 27.2]], c: ARE, vid: VID });
  trama('fondo', C + 0.4, 19, 12.5, B, H, N, { v: [[14.6, 16.4]], c: ARE, vid: VID });
  // primer piso
  pano('frente', 1.8, 7.4, 0, 2.7, 0.34, 'metal', 0x4a3023);
  ventana('frente', 9.2, 13.2, 0.2, 2.7, 0.4, { vidrio: 0x2f3a40, marco: OSC, nx: 2, ny: 1 });
  ventana('frente', 14.4, 16.4, 0.2, 2.7, 0.4, { vidrio: 0x46535b, marco: OSC, nx: 1, ny: 1 });
  ventana('frente', 18, 22.4, 0.1, 2.7, 0.4, { vidrio: 0x46535b, marco: OSC, nx: 3, ny: 1 });
  ventana('frente', 24, 28.2, 0.4, 2.7, 0.4, { vidrio: 0x46535b, marco: OSC, nx: 2, ny: 1 });
  sal('frente', 0, 29.8, 2.9, B, 0.4, 0.42, 'ladrillo', ROJ);
}
