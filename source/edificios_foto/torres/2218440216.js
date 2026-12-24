export const medidas = { ancho: 19.9, fondo: 22.5, alto: 73 };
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
  const BL = 0xb9b9b6, CON = 0x807d73, VID = 0x2a2f36, MA = 0x5d4a3c, Y0 = 5.4, H = 3.4, N = 19, YT = Y0 + H * N;
  // Primer piso retrasado sobre columnas; la torre es una L con la esquina nororiental libre
  caja(1.5, 11, 0, Y0, 3.5, 20, 'liso', 0x9a9a96);
  caja(11, 18, 0, Y0, 12, 20, 'liso', 0x9a9a96);
  caja(0.4, 11.2, Y0, YT + 1.2, 2.3, 21.9, 'liso', BL);
  caja(11.2, 19.5, Y0, YT + 1.2, 10.5, 21.9, 'liso', BL);
  caja(6.9, 11.2, 0, YT + 1.2, 0.3, 2.3, 'concreto', CON);
  // Franjas blancas altas y ventanas corridas oscuras, partidas por machones de concreto
  const o = { v: VID, a: 1.75, c: BL };
  piel('fondo', 0.4, 19.5, 21.9, Y0, H, N, o);
  piel('izq', 2.3, 21.9, 0.4, Y0, H, N, o);
  piel('der', 10.5, 21.9, 19.5, Y0, H, N, o);
  piel('der', 2.3, 10.5, 11.2, Y0, H, N, o);
  piel('frente', 0.4, 6.9, 2.3, Y0, H, N, o);
  piel('frente', 11.2, 19.5, 10.5, Y0, H, N, o);
  [0.5, 6.7, 12.9, 19.1].forEach(x => caja(x - 0.4, x + 0.4, 0, YT + 1.2, 21.6, 22.4, 'concreto', CON));
  [3, 9, 15].forEach(z => caja(0, 0.8, 0, YT + 1.2, z - 0.4, z + 0.4, 'concreto', CON));
  [11.3, 16.6].forEach(z => caja(19.1, 19.9, 0, YT + 1.2, z - 0.4, z + 0.4, 'concreto', CON));
  // Cielo de madera del portico, vitrina y puerta
  [[0.4, 11.2, 2.3], [11.2, 19.5, 10.5]].forEach(([a, b, z]) => cuad([a, Y0, z], [b, Y0, z], [b, Y0, 21.9], [a, Y0, 21.9], 'liso', MA));
  pano('fondo', 2, 17.5, 0.2, 4.4, 20.08, 'vidrio', VID);
  for (let k = 0; k < 5; k++) pano('fondo', 4.6 + k * 2.6, 4.75 + k * 2.6, 0.2, 4.4, 20.16, 'metal', 0x8b8d8e);
  pano('frente', 2, 6.5, 0.2, 4.2, 3.42, 'vidrio', VID);
  pano('izq', 5, 18, 0.8, 4.2, 1.42, 'vidrio', VID);
  caja(5, 13, YT + 1.2, 72.9, 11.5, 19, 'concreto', CON);
}
