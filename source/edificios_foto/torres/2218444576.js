export const medidas = { ancho: 46.6, fondo: 70.1, alto: 103 };
export default function edificio({caja, pano, cuad}){
  const S = { frente: -1, izq: -1, fondo: 1, der: 1 };
  // Lamina de vidrio de toda la cara, una franja por piso y pilastras de piso a techo
  const piel = (c, a0, a1, p, y0, h, n, o) => {
    const f = d => p + S[c] * d;
    pano(c, a0, a1, y0, y0 + h * n, f(0.05), 'vidrio', o.v);
    for (let i = 0; i < n; i++) pano(c, a0, a1, y0 + i * h, y0 + i * h + o.a, f(0.13), 'liso', o.c);
    const k = o.k || 0, w = o.w || 0.25;
    for (let i = 0; i <= k && k; i++) { const m = a0 + w / 2 + (a1 - a0 - w) * i / k; pano(c, m - w / 2, m + w / 2, y0, y0 + h * n, f(0.19), 'liso', o.cp); }
  };
  const NE = 0x222428, VID = 0x2c3843, FR = 0x3f474e, CON = 0x85868a, LAM = 0x74777a, YP = 15, H = 3.55, N = 22, YT = YP + H * N;
  // Plataforma de parqueaderos: muro negro con persianas grises
  caja(0.3, 46.3, 0, YP, 0.3, 52.8, 'liso', NE);
  caja(0.3, 39.4, 0, YP, 52.8, 66, 'liso', NE);
  caja(0.3, 12, 0, YP, 66, 69.7, 'liso', NE);
  const persiana = (c, a0, a1, p) => {
    pano(c, a0, a1, 4.6, 12.6, p + S[c] * 0.06, 'liso', 0x34373b);
    for (let i = 0; i < 9; i++) pano(c, a0, a1, 4.8 + i * 0.86, 5.3 + i * 0.86, p + S[c] * 0.14, 'metal', LAM);
  };
  persiana('frente', 2.5, 21, 0.3); persiana('frente', 25, 44.5, 0.3);
  persiana('izq', 4, 33, 0.3); persiana('izq', 37, 66, 0.3);
  persiana('der', 3, 26, 46.3); persiana('der', 29, 50, 46.3);
  persiana('fondo', 13.5, 38, 66);
  pano('frente', 26, 38, 0.1, 4, 0.22, 'vidrio', 0x15181b);
  pano('fondo', 13.5, 38, 0.1, 4, 66.08, 'vidrio', VID);
  for (let k = 0; k < 5; k++) caja(14 + k * 5.6, 14.7 + k * 5.6, 0, 4.4, 66, 66.5, 'concreto', CON);
  // Torre sobre la mitad occidental
  const x0 = 11, x1 = 39, z0 = 40, z1 = 65.7, o = { v: VID, a: 0.8, c: FR, cp: 0x30363c, w: 0.3 };
  caja(x0, x1, YP, YT + 1.2, z0, z1, 'liso', NE);
  piel('frente', x0 + 2.4, x1, z0, YP, H, N, { ...o, k: 7 });
  piel('fondo', x0, x1 - 2.4, z1, YP, H, N, { ...o, k: 7 });
  piel('izq', z0, z1, x0, YP, H, N, { ...o, k: 6 });
  piel('der', z0, z1, x1, YP, H, N, { ...o, k: 6 });
  // Machones de concreto claro en dos aristas
  caja(x0 - 0.3, x0 + 2.4, YP, YT - 2, z0 - 0.4, z0 + 1.4, 'concreto', CON);
  caja(x1 - 2.4, x1 + 0.3, YP, YT - 2, z1 - 1.4, z1 + 0.4, 'concreto', CON);
  // Remate: corona de vidrio achaflanada y retrasada
  const Y2 = YT + 1.2, Y3 = 102.9, a = x0 + 0.3, b = x1 - 0.3, e = z0 + 0.3, g = z1 - 0.3;
  caja(a + 2, b - 2, Y2, Y3, e + 2, g - 2, 'liso', NE);
  cuad([a, Y2, e], [b, Y2, e], [b - 2, Y3, e + 2], [a + 2, Y3, e + 2], 'vidrio', 0x232c35);
  cuad([a, Y2, g], [b, Y2, g], [b - 2, Y3, g - 2], [a + 2, Y3, g - 2], 'vidrio', VID);
  cuad([a, Y2, e], [a, Y2, g], [a + 2, Y3, g - 2], [a + 2, Y3, e + 2], 'vidrio', VID);
  cuad([b, Y2, e], [b, Y2, g], [b - 2, Y3, g - 2], [b - 2, Y3, e + 2], 'vidrio', VID);
}
