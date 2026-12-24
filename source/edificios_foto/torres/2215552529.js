// Torre de la Autopista Norte con Calle 134 (en obra en 2025): base de concreto, ladrillo rosado y balcones de concreto salteados.
export const medidas = { ancho: 59.5, fondo: 27.8, alto: 53.6 };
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

  const LAD = 0x94674f, CON = 0x85827b, CON2 = 0x73706a, V = 0x46707f, OSC = 0x2a2d2f, B = 10.4, N = 15, P = 2.8, H = B + N * P;
  // base de tres pisos y torre: dos cabezas y un tramo central remetido
  caja(0.3, 47.4, 0, B, 0.8, 27.6, 'concreto', CON);
  caja(47.4, 59.2, 0, B, 0.8, 23.7, 'concreto', CON);
  caja(1, 15, B, H + 1, 1, 26.4, 'ladrillo', LAD);
  caja(15, 45, B, H + 1, 1, 20.5, 'ladrillo', LAD);
  caja(45, 58.6, B, H + 1, 1, 23.5, 'ladrillo', LAD);
  const o = { v: V, k: LAD, f0: 0.3, f1: 0.5, cor: 7 };
  const col = (a, b, n, w) => Array.from({ length: n }, (_, i) => { const q = (b - a) / n; return [a + i * q + (q - w) / 2, a + i * q + (q + w) / 2]; });
  // caras con balcones de concreto alternados piso a piso
  const cara = (c, a0, a1, p, vs, cada) => {
    trama(c, a0, a1, p, B, N, P, vs, o);
    const s = S[c];
    vs.forEach(([a, b], i) => {
      for (let f = 0; f < N; f++) if ((f + i) % cada === 0) {
        const y = B + f * P;
        if (c === 'izq' || c === 'der') caja(p, p + s * 0.95, y - 0.12, y + 0.95, a - 0.2, b + 0.2, 'concreto', CON);
        else caja(a - 0.2, b + 0.2, y - 0.12, y + 0.95, p, p + s * 0.95, 'concreto', CON);
      }
    });
  };
  const vn = col(3, 56.6, 16, 1.75);
  cara('frente', 1, 58.6, 1, vn, 4);
  cara('izq', 1, 26.4, 1, col(3, 24.4, 6, 1.9), 2);
  cara('der', 1, 23.5, 58.6, col(3, 21.5, 5, 1.9), 3);
  cara('fondo', 15, 45, 20.5, col(16, 44, 8, 1.8), 3);
  trama('fondo', 1, 15, 26.4, B, N, P, [[11.8, 12.6]], { ...o, f1: 1.4, f0: 0.6 });
  cara('fondo', 45, 58.6, 23.5, col(46, 57.6, 4, 1.8), 3);
  trama('der', 20.6, 26.4, 15, B, N, P, [[21.6, 23.4]], o);
  // pantallas de concreto en las esquinas y losas a la vista
  for (const [x, z] of [[0.85, 0.85], [0.85, 24.9], [57.1, 0.85], [57.1, 22], [13.4, 24.9]]) caja(x, x + 1.65, B, H + 1.1, z, z + 1.65, 'concreto', CON2);
  caja(0.8, 58.8, H + 0.6, H + 1.2, 0.8, 20.6, 'concreto', CON);
  // base: ventanas cuadradas en los pisos altos y locales abajo
  for (let i = 0; i < 9; i++) { const x = 3 + i * 6.3; pano('frente', x, x + 1.3, 7.2, 8.9, 0.74, 'vidrio', 0x323a3e); if (i % 2) pano('frente', x + 2.6, x + 3.6, 4.2, 5.6, 0.74, 'vidrio', 0x323a3e); }
  for (let i = 0; i < 4; i++) { pano('izq', 3.4 + i * 6, 6.2 + i * 6, 7.2, 9, 0.24, 'vidrio', 0x323a3e); ventana('izq', 2.6 + i * 6, 7 + i * 6, 0.3, 3.4, 0.3, { vidrio: 0x3b474d, marco: OSC, nx: 3 }); }
  for (let i = 0; i < 7; i++) { ventana('frente', 3 + i * 7.9, 8.6 + i * 7.9, 0.3, 3.3, 0.8, { vidrio: 0x3b474d, marco: OSC, nx: 4 }); if (i < 5) pano('fondo', 3.6 + i * 8.6, 7.2 + i * 8.6, 5.2, 8.6, 27.65, 'vidrio', 0x323a3e); }
  for (const y of [3.8, 6.9]) pano('frente', 0.3, 59.2, y - 0.12, y + 0.12, 0.72, 'concreto', CON2);
  // azotea
  caja(24, 34, H + 1, H + 3.6, 6, 14, 'concreto', CON2);
}
