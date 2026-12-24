export const medidas = { ancho: 35.5, fondo: 12.4, alto: 55.5 };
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
  const LAD = 0x7a4f3c, PIZ = 0x3f454f, GRI = 0x8d8b86, VID = 0x71818c, OSC = 0x2b2f35, B = 3.6, H = 2.75, N = 17, T = B + N * H, TP = T + 2.8;
  // base lisa hasta el suelo: la torre está en ladera
  caja(0.8, 34.7, 0, B, 2.4, 12.2, 'liso', PIZ);
  caja(0, 18.8, B, T, 1.3, 12.2, 'liso', GRI); caja(18.8, 27, B, T, 1.3, 12.2, 'liso', GRI); caja(27, 35.5, B, T, 0.2, 12.2, 'liso', GRI);
  [[0, 27, 1.3], [27, 35.5, 0.2]].forEach(([a, b, z]) => cuad([a, B, z], [b, B, z], [b, B, 12.2], [a, B, 12.2], 'liso', GRI)); // cielo del voladizo
  // último piso de vidrio continuo
  caja(0.6, 34.9, T, TP, 1.6, 12, 'vidrio', 0x6f8aa0); caja(0.6, 34.9, TP, TP + 0.9, 1.6, 12, 'liso', GRI);
  // aleta central del frente y núcleo de atrás, más altos que la cubierta
  caja(16.3, 18.7, 0, TP + 2.4, 0.2, 5, 'liso', PIZ);
  caja(10, 19, 0, TP + 1.9, 8, 12.4, 'liso', PIZ);
  // franja de ladrillo que sale por piso
  const franjas = (cara, a0, a1, p, d) => { for (let i = 0; i <= N; i++) sal(cara, a0, a1, Math.max(B, B + i * H - 0.35), B + i * H + (i === N ? 0.3 : 0.75), p, d, 'ladrillo', LAD); };
  const col = (cara, a0, a1, p, c = VID) => pano(cara, a0, a1, B, T, p + s(cara) * 0.04, 'vidrio', c);
  // frente (Av. Boyacá)
  col('frente', 0, 9.4, 1.3); franjas('frente', 0, 9.4, 1.3, 0.3);
  col('frente', 27.2, 35.5, 0.2); franjas('frente', 27.2, 35.5, 0.2, 0.2);
  [[2.8, 3.4], [6.2, 6.8]].forEach(([a, b]) => pano('frente', a, b, B, T, 1.2, 'metal', OSC));
  [[30.2, 30.8], [31.8, 32.3]].forEach(([a, b]) => pano('frente', a, b, B, T, 0.1, 'metal', OSC));
  // ventanales y balcones a los lados de la aleta
  [[10.2, 16.3], [18.7, 26.6]].forEach(([a, b]) => {
    col('frente', a, b, 1.3, 0x5b6973);
    for (let i = 1; i <= N; i++) pano('frente', a, b, B + i * H - 0.5, B + i * H, 1.2, 'liso', GRI);
  });
  pano('frente', 12.3, 12.6, B, T, 1.18, 'liso', GRI); pano('frente', 22.6, 22.9, B, T, 1.18, 'liso', GRI);
  balcones('frente', 12.6, 16.3, 1.3, B, H, N, 1.1, 'liso', 0x4d555d, 0.75); balcones('frente', 18.7, 22.4, 1.3, B, H, N, 1.1, 'liso', 0x4d555d, 0.75);
  // sur (izquierda): dos columnas anchas y una angosta entre muros grises
  [[1.3, 3.8], [6, 7.5], [8.4, 11.2]].forEach(([a, b]) => { col('izq', a, b, 0); franjas('izq', a, b, 0, 0.18); });
  pano('izq', 11.2, 12.2, B, T, -0.12, 'liso', PIZ);
  // norte (derecha)
  [[0.2, 3.6], [5.6, 7], [8.4, 11.2]].forEach(([a, b]) => { col('der', a, b, 35.5); franjas('der', a, b, 35.5, 0.18); });
  // atrás
  [[4.6, 9.7], [19.3, 23.6], [27.8, 30.6]].forEach(([a, b]) => { col('fondo', a, b, 12.2); franjas('fondo', a, b, 12.2, 0.15); });
  pano('fondo', 6.6, 7.6, B, T, 12.3, 'liso', GRI); pano('fondo', 24.2, 25.4, B, T, 12.25, 'liso', OSC);
  pano('fondo', 13, 15.8, B, T + 2, 12.44, 'vidrio', VID);
  for (let i = 1; i <= N; i++) pano('fondo', 13, 15.8, B + i * H - 0.4, B + i * H + 0.4, 12.5, 'liso', PIZ);
  // primer piso, del lado de la entrada (atrás) y unas ventanas altas al frente
  ventana('fondo', 20.5, 26, 1, 3.2, 12.2, { vidrio: 0x46535b, marco: OSC, nx: 3, ny: 1 }); ventana('fondo', 3, 8.5, 1, 3.2, 12.2, { vidrio: 0x46535b, marco: OSC, nx: 3, ny: 1 });
  ventana('frente', 4, 12, 1.6, 3.2, 2.4, { vidrio: 0x3a464e, marco: OSC, nx: 4, ny: 1 }); ventana('frente', 21, 29, 1.6, 3.2, 2.4, { vidrio: 0x3a464e, marco: OSC, nx: 4, ny: 1 });
}
