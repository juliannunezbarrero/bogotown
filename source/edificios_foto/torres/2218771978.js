export const medidas = { ancho: 47.5, fondo: 30.8, alto: 173 };
export default function edificio({caja, pano, techo, cuad}){
  const S = { frente: -1, izq: -1, fondo: 1, der: 1 };
  // Lamina de vidrio de toda la cara, una franja por piso y pilastras de piso a techo
  const piel = (c, a0, a1, p, y0, h, n, o) => {
    const f = d => p + S[c] * d;
    pano(c, a0, a1, y0, y0 + h * n, f(0.05), 'vidrio', o.v);
    for (let i = 0; i < n; i++) pano(c, a0, a1, y0 + i * h, y0 + i * h + o.a, f(0.13), 'liso', o.c);
    const k = o.k || 0, w = o.w || 0.25;
    for (let i = 0; i <= k && k; i++) { const m = a0 + w / 2 + (a1 - a0 - w) * i / k; pano(c, m - w / 2, m + w / 2, y0, y0 + h * n, f(0.19), 'liso', o.cp); }
  };
  const AZ = 0x24364f, FR = 0x33486a, NE = 0x1d1f24, LAM = 0x3a3b42, MAL = 0x7f8385, OSC = 0x55595c, BL = 0xb4b6b5, VOS = 0x232a33;
  const YP = 33, H = 3.65, N = 37, YT = YP + H * N;   // plataforma de 9 niveles y 37 pisos de torre
  // Volumenes: cuerpo central al sur, ala occidental y ala oriental
  caja(15.3, 36.5, 0, YT + 1.2, 0.3, 30.5, 'liso', NE);
  caja(4.2, 15.3, YP - 1, YT + 2.6, 7, 30.5, 'liso', NE);
  caja(0.4, 4.2, YP - 1, YT + 2.6, 7, 23, 'liso', NE);
  caja(9.6, 15.3, YP - 1, YT - 3, 2.8, 7, 'liso', NE);
  caja(36.5, 47.1, 0, YT + 1.2, 6.8, 30.5, 'liso', NE);
  // Torre: vidrio azul al sur, oriente y norte
  const azul = { v: AZ, a: 0.55, c: FR, cp: 0x2b3a52, w: 0.3 };
  piel('frente', 15.3, 36.5, 0.3, YP, H, N, { ...azul, k: 6 });
  piel('frente', 36.5, 47.1, 6.8, YP, H, N, { ...azul, k: 3 });
  piel('der', 6.8, 30.5, 47.1, YP, H, N, { ...azul, k: 6 });
  piel('fondo', 4.2, 47.1, 30.5, YP, H, N, { ...azul, k: 10 });
  piel('der', 0.3, 6.8, 36.5, YP, H, N, { ...azul, k: 1 });
  // Ranura negra de la esquina suroccidental
  pano('frente', 9.6, 15.3, YP, YT - 3, 2.72, 'vidrio', 0x14171c);
  // Occidente: vidrio oscuro con aleros horizontales en cada piso
  pano('izq', 7, 23, YP, YT + 1, 0.34, 'vidrio', VOS);
  pano('frente', 0.4, 9.6, YP, YT + 1, 6.94, 'vidrio', VOS);
  pano('izq', 23, 30.5, YP, YT + 1, 4.14, 'vidrio', VOS);
  for (let i = 0; i < N; i++) {
    const y = YP + i * H;
    caja(0, 9.6, y, y + 1.05, 6.6, 23, 'liso', LAM);
    pano('izq', 23, 30.5, y, y + 1.05, 4.05, 'liso', LAM);
    pano('frente', 9.6, 15.3, y, y + 0.35, 2.66, 'liso', 0x2a2c32);
  }
  // Plataforma: malla gris en bandas, con la esquina suroccidental curva
  const C = [];
  for (let i = 0; i <= 7; i++) { const t = i / 7 * Math.PI / 2, co = Math.max(0, Math.cos(t)), se = Math.sin(t); C.push([15.3 - 15.2 * co ** 0.55, 13 - 12.9 * se ** 0.55]); }
  const NB = 8, Y1 = 4.6, HB = (YP - 1.6 - Y1) / NB;
  const banda = (y0, y1, m, col, d) => {
    for (let i = 0; i < 7; i++) { const [a, b] = C[i], [e, g] = C[i + 1]; cuad([a + d, y0, b + d], [e + d, y0, g + d], [e + d, y1, g + d], [a + d, y1, b + d], m, col); }
    pano('frente', 15.3, 36.6, y0, y1, 0.1 + d, m, col);
    pano('frente', 36.5, 47.4, y0, y1, 6.6 + d, m, col);
    pano('der', 6.6, 30.7, y0, y1, 47.4 - d, m, col);
    pano('fondo', 4.1, 47.4, y0, y1, 30.7 - d, m, col);
    pano('izq', 13, 23.1, y0, y1, 0.1 + d, m, col);
  };
  banda(0, Y1, 'vidrio', 0x2a3036, 0.12);
  for (let j = 0; j < NB; j++) { banda(Y1 + j * HB, Y1 + j * HB + HB * 0.58, 'metal', MAL, 0); banda(Y1 + j * HB + HB * 0.58, Y1 + (j + 1) * HB, 'metal', OSC, 0.06); }
  banda(YP - 1.6, YP + 0.3, 'liso', BL, 0);
  pano('der', 0.1, 6.7, 0, YP + 0.3, 36.6, 'metal', MAL);
  pano('izq', 23, 30.7, 0, YP + 0.3, 4.1, 'metal', MAL);
  for (let i = 0; i < 7; i++) cuad([C[i][0], YP, C[i][1]], [C[i + 1][0], YP, C[i + 1][1]], [15.3, YP, 13], [15.3, YP, 13.1], 'concreto', 0x8a8a86);
  techo(0.1, 15.3, 13, 23.1, YP, 'concreto', 0x8a8a86);
  // Columnas del primer piso y remate tecnico
  for (let k = 0; k < 5; k++) caja(16.5 + k * 4.6, 17.2 + k * 4.6, 0, Y1, 0, 0.3, 'concreto', 0x77787a);
  caja(18, 34, YT + 1.2, 172.9, 10, 26, 'liso', LAM);
}
