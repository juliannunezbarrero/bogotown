export const medidas = { ancho: 38.8, fondo: 33.9, alto: 55.5 };
export default function edificio({caja, pano, ventana}){
  const S = { frente: -1, izq: -1, fondo: 1, der: 1 };
  // Losa o antepecho que sale de la cara, una por piso
  const sale = (c, a0, a1, y0, y1, p, d, col) => {
    const q = p + S[c] * d, u = Math.min(p, q), v = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, u, v, 'liso', col); else caja(u, v, y0, y1, a0, a1, 'liso', col);
  };
  // Columnas de ventanas sueltas: [centro, ancho]
  const vent = (c, p, L, y0, h, n, v, bajo = 0.85, alto = 2.2) => L.forEach(([m, w]) => {
    for (let i = 0; i < n; i++) pano(c, m - w / 2, m + w / 2, y0 + i * h + bajo, y0 + i * h + alto, p + S[c] * 0.08, 'vidrio', v);
  });
  // Pila de balcones: tira de vidrio al fondo y losa con antepecho por piso
  const balcon = (c, a0, a1, p, y0, h, n, d, v, col, ap = 0.75) => {
    pano(c, a0, a1, y0, y0 + h * n, p + S[c] * 0.06, 'vidrio', v);
    for (let i = 0; i < n; i++) sale(c, a0, a1, y0 + i * h - 0.12, y0 + i * h + ap, p, d, col);
  };
  const TER = 0x9c5a47, GOS = 0x4d4f55, GCL = 0x96979a, VID = 0x4f6070, OSC = 0x363d45, REJ = 0x3a3c40, Y0 = 3.4, H = 2.52, N = 19, YT = Y0 + H * N, YZ = Y0 + 2 * H;
  // Dos placas corridas una respecto a la otra
  caja(10, 38.5, 0, YT + 1, 0.6, 16, 'liso', TER);
  caja(10, 35.4, 0, YT + 1, 16, 23.8, 'liso', TER);
  caja(0.4, 28.7, 0, YT + 1, 10.4, 33.5, 'liso', TER);
  // Franjas de color de cada cara: [color, ancho, 'v' ventana | 'b' balcon | 'm' muro]
  const cara = (c, a, p, L) => L.forEach(([col, w, t]) => {
    const f = d => p + S[c] * d, b = a + w;
    if (col !== TER) pano(c, a, b, 0, YT + 1, f(0.04), 'liso', col);
    if (t === 'v') vent(c, p, [[(a + b) / 2, 1.3]], Y0, H, N, VID, 0.8, 2);
    if (t === 'd') vent(c, p, [[a + w * 0.3, 1.3], [a + w * 0.78, 0.6]], Y0, H, N, VID, 0.8, 2);
    if (t === 'b') balcon(c, a + 0.2, b - 0.2, p, Y0, H, N, 0.4, OSC, REJ, 0.7);
    a = b;
  });
  cara('frente', 0.4, 10.4, [[TER, 2.8, 'v'], [TER, 2.8, 'b'], [GOS, 4, 'v']]);
  cara('frente', 10, 0.6, [[TER, 3, 'b'], [TER, 4.6, 'v'], [GOS, 4.6, 'v'], [GOS, 3.2, 'b'], [GCL, 3.2, 'b'], [GCL, 6, 'v'], [GOS, 3.9, 'm']]);
  cara('fondo', 0.4, 33.5, [[GOS, 3.6, 'm'], [GCL, 5, 'v'], [GCL, 3.2, 'b'], [GOS, 4.6, 'v'], [TER, 3.2, 'b'], [TER, 4.6, 'v'], [TER, 4.1, 'v']]);
  cara('fondo', 28.7, 23.8, [[TER, 6.7, 'v']]);
  cara('izq', 10.4, 0.4, [[TER, 2, 'm'], [GCL, 2.6, 'm'], [TER, 5.6, 'd'], [GOS, 4.6, 'm'], [TER, 5.6, 'd'], [GCL, 2.7, 'm']]);
  cara('izq', 0.6, 10, [[TER, 9.8, 'v']]);
  cara('der', 0.6, 38.5, [[GOS, 2.4, 'm'], [TER, 5, 'd'], [GOS, 3, 'm'], [TER, 5, 'd']]);
  cara('der', 16, 35.4, [[TER, 7.8, 'v']]);
  cara('der', 23.8, 28.7, [[TER, 6, 'd'], [GCL, 3.7, 'm']]);
  // Zocalo gris de tres pisos: machones y placa de borde
  pano('der', 0.6, 16, 0, YZ, 38.6, 'liso', GOS);
  pano('frente', 10, 38.5, Y0 - 0.35, Y0, 0.46, 'concreto', GCL);
  for (let k = 0; k < 6; k++) ventana('frente', 10.8 + k * 4.6, 14.4 + k * 4.6, 0.15, 2.8, 0.52, { vidrio: OSC, marco: REJ, nx: 2 });
  // Puntos fijos sobre la cubierta
  caja(23, 32, YT + 1, 55.4, 3, 12, 'liso', GCL);
  caja(8, 16, YT + 1, YT + 2.8, 18, 26, 'liso', GOS);
}
