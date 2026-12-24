export const medidas = { ancho: 30.5, fondo: 45.1, alto: 136 };
export default function edificio({caja, pano}){
  const S = { frente: -1, izq: -1, fondo: 1, der: 1 };
  // Lamina de vidrio de toda la cara, una franja por piso y pilastras de piso a techo
  const piel = (c, a0, a1, p, y0, h, n, o) => {
    const f = d => p + S[c] * d;
    pano(c, a0, a1, y0, y0 + h * n, f(0.05), 'vidrio', o.v);
    for (let i = 0; i < n; i++) pano(c, a0, a1, y0 + i * h, y0 + i * h + o.a, f(0.13), 'liso', o.c);
    const k = o.k || 0, w = o.w || 0.25;
    for (let i = 0; i <= k && k; i++) { const m = a0 + w / 2 + (a1 - a0 - w) * i / k; pano(c, m - w / 2, m + w / 2, y0, y0 + h * n, f(0.19), 'liso', o.cp); }
  };
  const NE = 0x1e2026, VID = 0x28303f, LAM = 0x3b3a45, FR = 0x323846, MAL = 0x7f8385, OSC = 0x55595c, BL = 0xb4b6b5;
  const YP = 29.5, H = 3.6, N = 29, YT = YP + H * N;   // plataforma de 8 niveles y 29 pisos de torre
  caja(4.1, 27.6, 0, YT + 1, 0.8, 43.3, 'liso', NE);
  caja(0.3, 30.2, 0, YT - 3, 6.3, 38.8, 'liso', NE);
  caja(4.1, 20, 0, YT + 1, 43.3, 44.8, 'liso', NE);
  const o = { v: VID, a: 0.75, c: FR, cp: 0x272b35, w: 0.3 };
  piel('izq', 6.3, 38.8, 0.3, YP, H, N - 1, { ...o, k: 7 });
  piel('der', 6.3, 38.8, 30.2, YP, H, N - 1, { ...o, k: 7 });
  piel('fondo', 4.1, 20, 44.8, YP, H, N, { ...o, k: 4 });
  piel('fondo', 20, 27.6, 43.3, YP, H, N, o);
  piel('fondo', 0.3, 4.1, 38.8, YP, H, N - 1, o);
  piel('fondo', 27.6, 30.2, 38.8, YP, H, N - 1, o);
  [['izq', 4.1], ['der', 27.6]].forEach(([c, p]) => { piel(c, 0.8, 6.3, p, YP, H, N, o); pano(c, 38.8, 43.3, YP, YT, p + S[c] * 0.05, 'vidrio', VID); });
  // Occidente, hacia la Septima: aleros horizontales marcados en cada piso
  pano('frente', 4.1, 27.6, YP, YT + 0.4, 0.74, 'vidrio', VID);
  pano('frente', 0.3, 4.1, YP, YT - 3.2, 6.24, 'vidrio', VID);
  pano('frente', 27.6, 30.2, YP, YT - 3.2, 6.24, 'vidrio', VID);
  for (let i = 0; i < N; i++) {
    const y = YP + i * H;
    caja(4.1, 27.6, y, y + 1, 0.25, 0.8, 'liso', LAM);
    if (i < N - 1) { pano('frente', 0.3, 4.1, y, y + 1, 6.12, 'liso', LAM); pano('frente', 27.6, 30.2, y, y + 1, 6.12, 'liso', LAM); }
  }
  // Plataforma de malla gris en bandas
  const Y1 = 4.6, NB = 7, HB = (YP - 1.4 - Y1) / NB;
  const banda = (y0, y1, m, col, d) => {
    pano('frente', 0.05, 30.45, y0, y1, 0.05 + d, m, col); pano('fondo', 0.05, 30.45, y0, y1, 45.05 - d, m, col);
    pano('izq', 0.05, 45.05, y0, y1, 0.05 + d, m, col); pano('der', 0.05, 45.05, y0, y1, 30.45 - d, m, col);
  };
  caja(0.2, 30.3, 0, YP, 0.2, 44.9, 'concreto', OSC);
  banda(0, Y1, 'vidrio', 0x2a3036, 0.08);
  for (let j = 0; j < NB; j++) { banda(Y1 + j * HB, Y1 + j * HB + HB * 0.58, 'metal', MAL, 0); banda(Y1 + j * HB + HB * 0.58, Y1 + (j + 1) * HB, 'metal', OSC, 0.06); }
  banda(YP - 1.4, YP + 0.3, 'liso', BL, 0);
  for (let k = 0; k < 6; k++) caja(1 + k * 5.6, 1.7 + k * 5.6, 0, Y1, 0, 0.3, 'concreto', 0x77787a);
  caja(9, 22, YT + 1, 135.9, 12, 32, 'liso', LAM);
}
