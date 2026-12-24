export const medidas = { ancho: 22.4, fondo: 19.9, alto: 77 };
export default function edificio({caja, pano, ventana, cuad}){
  const S = { frente: -1, izq: -1, fondo: 1, der: 1 };
  // Lamina de vidrio de toda la cara, una franja por piso y pilastras de piso a techo
  const piel = (c, a0, a1, p, y0, h, n, o) => {
    const f = d => p + S[c] * d;
    pano(c, a0, a1, y0, y0 + h * n, f(0.05), 'vidrio', o.v);
    for (let i = 0; i < n; i++) pano(c, a0, a1, y0 + i * h, y0 + i * h + o.a, f(0.13), 'liso', o.c);
    const k = o.k || 0, w = o.w || 0.25;
    for (let i = 0; i <= k && k; i++) { const m = a0 + w / 2 + (a1 - a0 - w) * i / k; pano(c, m - w / 2, m + w / 2, y0, y0 + h * n, f(0.19), 'liso', o.cp); }
  };
  const BL = 0xb9bab8, CON = 0x8a8a87, VID = 0x2a323b, Y0 = 4.6, H = 3.45, N = 19, YT = Y0 + H * N;
  const x0 = 0.7, x1 = 20, z0 = 0.6, z1 = 19.3;
  caja(x0, x1, 0, YT + 1, z0, z1, 'liso', BL);
  caja(x1, 22.2, 0, YT + 3.2, 7.2, 12.4, 'concreto', CON);   // punto fijo al oriente
  // Norte: ventanas corridas entre margenes blancos y panel de vidrio en los ultimos pisos
  piel('fondo', x0 + 2, x1 - 2, z1, Y0, H, N - 5, { v: VID, a: 1.75, c: BL });
  piel('fondo', x0 + 2, x1 - 2, z1, Y0 + H * (N - 1), H, 1, { v: VID, a: 1.75, c: BL });
  piel('fondo', x0 + 3.4, x1 - 3.4, z1, Y0 + H * (N - 5), H, 4, { v: VID, a: 0.25, c: 0x4a5056, k: 5, w: 0.2, cp: 0x4a5056 });
  // Sur: marco blanco y muro de vidrio
  piel('frente', x0 + 2.6, x1 - 2.6, z0, Y0, H, N, { v: VID, a: 0.8, c: 0x6d7276, k: 4, w: 0.3, cp: BL });
  // Occidente, hacia la Septima
  piel('izq', z0 + 1, z1 - 1, x0, Y0, H, N, { v: VID, a: 1.2, c: BL, k: 4, w: 0.45, cp: BL });
  // Oriente: machones de concreto a lado y lado del punto fijo
  [[z0, 7.2], [12.4, z1]].forEach(([a, b]) => {
    piel('der', a, b, x1, Y0, H, N, { v: VID, a: 1.75, c: BL });
    [a + 0.7, b - 0.8].forEach(z => caja(x1, x1 + 0.6, 0, YT + 1, z - 0.7, z + 0.7, 'concreto', CON));
  });
  // Primer piso: vitrinas entre columnas
  [['frente', z0], ['fondo', z1]].forEach(([c, p]) => { for (let k = 0; k < 4; k++) ventana(c, 1.8 + k * 4.4, 5.5 + k * 4.4, 0.15, 3.8, p, { vidrio: VID, marco: 0x55585a }); });
  pano('izq', 2, 18, 0.3, 3.8, x0 - 0.08, 'vidrio', VID);
  // Cubierta: placa volada sobre un piso retrasado
  caja(2.2, 18.5, YT + 1, YT + 4.6, 2, 18, 'liso', VID);
  cuad([0.1, YT + 4.6, 0.1], [20.7, YT + 4.6, 0.1], [20.7, YT + 4.6, 19.8], [0.1, YT + 4.6, 19.8], 'liso', 0x85847e);
  caja(0.1, 20.7, YT + 4.6, YT + 5.3, 0.1, 19.8, 'liso', 0x9c9b95);
  caja(7, 14, YT + 5.3, 76.9, 7, 13, 'concreto', CON);
}
