// CityU, residencias universitarias de la Carrera 5 con Calle 21: torre gris azulada escalonada sobre plataforma con lamas.
export const medidas = { ancho: 53.9, fondo: 34.5, alto: 92.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Trama de una cara: lámina de vidrio, franja por piso (a 8 cm) y muro entre columnas de ventanas (a 14 cm).
  // vs = columnas de ventana [desde, hasta]; f0/f1 = cuánto baja y sube la franja respecto al piso.
  const S = { frente: -1, izq: -1, fondo: 1, der: 1 };
  const trama = (c, a0, a1, p, y0, n, P, vs, o) => {
    const s = S[c], y1 = y0 + n * P, { v, m = 'ladrillo', k, kp = k, f0 = 0.35, f1 = 0.95, cor = 0 } = o;
    pano(c, vs[0][0], vs[vs.length - 1][1], y0, y1, p + s * 0.04, 'vidrio', v);
    for (let f = 0; f <= n; f++) pano(c, a0, a1, Math.max(y0, y0 + f * P - f0), f === n ? y1 : y0 + f * P + f1, p + s * 0.12, m, k);
    let u = a0;
    for (const q of [...vs, [a1, a1]]) { if (q[0] - u > 0.05) pano(c, u, q[0], y0, y1, p + s * 0.18, m, kp); u = q[1]; }
    // cortinas claras sueltas para romper la lámina
    if (cor) for (let f = 0; f < n; f++) for (let i = 0; i < vs.length; i++) if ((f * 7 + i * 5 + (f * i) % 3) % cor === 0)
      pano(c, vs[i][0], vs[i][0] + (vs[i][1] - vs[i][0]) * ((f + i) % 2 ? 1 : 0.5), y0 + f * P + f1, y0 + (f + 1) * P - f0, p + s * 0.07, 'vidrio', 0x9fa8a8);
  };

  const GR = 0x596271, GR2 = 0x464e5a, CLA = 0x747b84, TUR = 0x2f8f88, V = 0x7f8b92, OSC = 0x23272b, B = 22, P = 2.8;
  const h = n => B + n * P;
  // plataforma: base de doble altura y caja volada
  caja(0.6, 51.7, 0, 9.5, 1.4, 12.9, 'liso', GR);
  caja(0.4, 51.9, 9.5, B, -0.8, 12.9, 'liso', GR2);
  cuad([0.4, 9.5, -1.25], [51.9, 9.5, -1.25], [51.9, 9.5, 1.4], [0.4, 9.5, 1.4], 'liso', 0x85888a);
  caja(17.3, 52.6, 0, B, 12.9, 29, 'liso', GR);
  caja(23.5, 46.1, 0, 9.5, 29, 34.4, 'liso', GR2);
  // torre: losa alta sobre la Carrera 5 con hombro al sur, bloque de la Calle 21 y bloque del mural
  caja(22, 51.7, B, h(25), 0, 12.9, 'liso', GR);
  caja(13, 22, B, h(20), 0, 12.9, 'liso', GR);
  caja(36, 53.8, 0, h(21), 16.8, 32.8, 'liso', GR);
  caja(17.3, 50.5, B, h(17), 12.9, 28.9, 'liso', GR2);
  const lista = (a, b, l, w) => { const r = [], n = Math.round((b - a) / l), q = (b - a) / n; for (let i = 0; i < n; i++) r.push([a + i * q + (q - w) / 2, a + i * q + (q + w) / 2]); return r; };
  const o = { v: V, m: 'liso', k: GR, f0: 0.45, f1: 0.95, cor: 4 };
  // Carrera 5: ventanas corridas por franjas
  trama('frente', 22, 51.7, 0, B, 25, P, lista(22.5, 51.2, 4.1, 3.5), o);
  trama('frente', 13, 22, 0, B, 20, P, lista(13.4, 21.8, 4.1, 3.5), o);
  // fondo: losa alta por encima del bloque del mural, y bloque de la 21
  trama('fondo', 22, 51.7, 12.9, h(17), 8, P, lista(23, 36, 4.3, 2.6), o);
  trama('fondo', 36, 53.8, 32.8, B, 21, P, [[41, 45.6]], o);
  trama('fondo', 17.3, 36, 28.9, B, 17, P, [[19, 21.6], [25, 27.6], [31, 33.6]], { ...o, k: GR2 });
  // Calle 21: culata de la losa con ventanas junto al borde, tajo claro con mural y bloque con ventanas dobles
  trama('der', 0, 12.9, 51.7, B, 25, P, [[7.4, 9]], o);
  trama('der', 16.8, 32.8, 53.8, 9.5, 25, (h(21) - 9.5) / 25, [[18, 20.6], [22, 24.6], [27.6, 30.2]], o);
  caja(44, 51.5, 0, h(22), 12.9, 16.8, 'concreto', CLA);
  // mural de la Calle 21, en trazos blancos y negros
  for (let i = 0; i < 9; i++) { const y = 9 + i * 5.2; cuad([51.58, y, 13], [51.58, y + 3, 13.2 + (i % 3) * 0.5], [51.58, y + 4.2, 16.4], [51.58, y + 1.2, 16.6 - (i % 2) * 1.2], 'liso', i % 2 ? 0x2b2e31 : 0xa7aaa8); }
  // sur: culata escalonada con el mural de rostros
  pano('izq', 13.2, 28.6, h(1), h(16.6), 17.24, 'liso', 0x4c5f5c);
  [[14.6, 24.2, 11.4, 15.6, 0x82766a], [15.4, 23.2, 12.2, 14.6, 0x9a8b7b], [16, 26.4, 6.2, 10.6, 0x7a6f66], [17.4, 24.6, 7, 9.6, 0x948574], [14, 28, 1.6, 5.4, 0x3d6a4a], [18, 24, 2.4, 4.6, 0x5f8a57]].forEach(([a, b, n0, n1, c], i) => pano('izq', a, b, h(n0), h(n1), 17.14 - i * 0.08, 'liso', c));
  trama('izq', 0, 12.9, 13, B, 20, P, [[5.4, 6.8]], o);
  pano('izq', 5.4, 6.8, h(20.4), h(24.6), 21.95, 'vidrio', V);
  // caja volada: hueco con lamas inclinadas hacia la Carrera 5
  pano('frente', 2, 48.5, 11, 20.6, -0.89, 'vidrio', 0x2b3238);
  for (let i = 0; i < 24; i++) { const x = 2.6 + i * 1.95; cuad([x, 11, -0.9], [x + 0.9, 20.6, -0.9], [x + 1.2, 20.6, -1.2], [x + 0.3, 11, -1.2], 'metal', 0x5b636c); }
  for (const [a, b, c, d] of [[0.4, 51.9, 20.6, B], [0.4, 51.9, 9.5, 11], [0.4, 2, 11, 20.6], [48.5, 51.9, 11, 20.6]]) caja(a, b, c, d, -1.25, -0.8, 'liso', GR2);
  // primer piso: columnas y vidrieras altas
  for (let i = 0; i < 9; i++) caja(1 + i * 6.1, 2.2 + i * 6.1, 0, 9.5, -0.3, 1.5, 'liso', GR);
  for (let i = 0; i < 8; i++) ventana('frente', 2.6 + i * 6.1, 6.8 + i * 6.1, i < 4 ? 4.6 : 0.6, 9, 1.4, { vidrio: 0x3a4349, marco: OSC, nx: 4, ny: i < 4 ? 2 : 4 });
  for (let i = 0; i < 4; i++) pano('frente', 2.6 + i * 6.1, 6.8 + i * 6.1, 0, 4.2, 1.35, 'metal', 0x363b40);
  ventana('der', 3.4, 11.6, 0.8, 9, 51.7, { vidrio: 0x3a4349, marco: OSC, nx: 7, ny: 4 });
  // portal turquesa de la Calle 21
  caja(53, 54.8, 0, 13.5, 17.6, 19, 'liso', TUR); caja(53, 54.8, 0, 9, 25.6, 27, 'liso', TUR);
  cuad([54.8, 13.5, 17.6], [54.8, 11.6, 17.6], [54.8, 7.6, 27], [54.8, 9.4, 27], 'liso', TUR);
  inclinado(53, 54.8, 13.5, 17.6, 9.4, 27, 'liso', TUR);
  ventana('der', 19.4, 25.4, 0.1, 6.4, 53.8, { vidrio: 0x2f383d, marco: OSC, nx: 4, ny: 2 });
  // azotea
  caja(30, 44, h(25), h(25) + 0.4, 3, 11, 'liso', GR2);
  techo(36, 53.8, 16.8, 32.8, h(21) + 0.04, 'concreto', 0x62656a);
}
