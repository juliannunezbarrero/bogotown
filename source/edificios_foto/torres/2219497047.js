// Torre San Martín, Carrera 10 con Calle 54: torre de ladrillo con paños verdes y balcones centrales entre dos alas bajas.
export const medidas = { ancho: 26, fondo: 12.5, alto: 46.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Trama de una cara: lámina de vidrio, franja de muro por piso (a 8 cm) y muro entre columnas de ventanas (a 14 cm).
  // vs = columnas de ventana [desde, hasta]; f0/f1 = cuánto baja y sube la franja respecto al piso.
  const S = { frente: -1, izq: -1, fondo: 1, der: 1 };
  const trama = (c, a0, a1, p, y0, n, P, vs, o) => {
    const s = S[c], y1 = y0 + n * P, { v = V, m = 'ladrillo', k, kp = k, f0 = 0.4, f1 = 0.95 } = o;
    pano(c, vs[0][0], vs[vs.length - 1][1], y0, y1, p + s * 0.04, 'vidrio', v);
    for (let f = 0; f <= n; f++) pano(c, a0, a1, Math.max(y0, y0 + f * P - f0), f === n ? y1 : y0 + f * P + f1, p + s * 0.12, m, k);
    let u = a0;
    for (const q of [...vs, [a1, a1]]) { if (q[0] - u > 0.05) pano(c, u, q[0], y0, y1, p + s * 0.18, m, kp); u = q[1]; }
  };

  const V = 0x87918f, LA = 0x875440, VE = 0x3c5c49, VO = 0x1f4a3a, CO = 0x77716a, BL = 0xb5b4ac, OSC = 0x24282a, P = 2.72, B = 3.4, N = 14, A = 4, H = B + N * P, x0 = 6.4, x1 = 19.6;
  // torre y alas de cinco pisos
  caja(x0, 14.5, 0, H, 0, 12.4, 'ladrillo', LA); caja(14.5, x1, 0, H, 0, 8.6, 'ladrillo', LA);
  caja(0.1, x0, 0, B + A * P + 0.5, 0.5, 12.3, 'ladrillo', LA); caja(x1, 25.9, 0, B + A * P + 0.5, 0.5, 7.6, 'ladrillo', LA);
  // Carrera 10: paños verdes bajo cada ventana entre machones de ladrillo
  const o = { m: 'liso', k: VE, kp: LA, f0: 0.35, f1: 1.05 };
  const machon = (c, a, b, y0, y1, p) => pano(c, a, b, y0, y1, p, 'ladrillo', LA);
  trama('frente', x0, x1, 0, B, N, P, [[7.5, 9.6], [10.7, 15.3], [16.4, 18.5]], o);
  for (const [a, b] of [[x0, 7.5], [9.6, 10.7], [12.85, 13.15], [15.3, 16.4], [18.5, x1]]) machon('frente', a, b, B, H, -0.24);
  trama('frente', 0.1, x0, 0.5, B, A, P, [[1.2, 5.6]], o); machon('frente', 0.1, 1.2, 0, B + A * P + 0.5, 0.26); machon('frente', 5.6, x0, 0, B + A * P + 0.5, 0.26);
  trama('frente', x1, 25.9, 0.5, B, A, P, [[20.4, 24.8]], o); machon('frente', x1, 20.4, 0, B + A * P + 0.5, 0.26); machon('frente', 24.8, 25.9, 0, B + A * P + 0.5, 0.26);
  // balcones centrales: losa oscura y reja
  for (let f = 1; f < N; f++) { const y = B + f * P; if (f % 3 !== 2 || f < 5) { caja(10.3, 15.7, y - 0.3, y + 0.05, -1.2, 0, 'concreto', CO); baranda('frente', 10.3, 15.7, y, -1.15, { alto: 0.95, color: 0x8c8c86, cada: 1.8 }); } }
  // remate verde con ventanas corridas
  caja(x0 - 0.2, x1 + 0.2, H, H + 0.9, -0.5, 8.6, 'liso', VE); caja(x0, x1, H + 0.9, H + 2.2, -0.2, 8.4, 'vidrio', 0x6c7a78); caja(x0 - 0.2, x1 + 0.2, H + 2.2, H + 2.9, -0.5, 8.6, 'liso', VE);
  for (let i = 0; i < 7; i++) pano('frente', x0 + i * 2.15, x0 + i * 2.15 + 0.3, H + 0.9, H + 2.2, -0.28, 'liso', VE);
  caja(x0, 14.5, H, H + 1.6, 8.6, 12.4, 'ladrillo', LA);
  // fondo y costados
  trama('fondo', x0, 14.5, 12.4, B, N, P, [[7.5, 9.6], [11, 13.4]], o);
  trama('fondo', 14.5, x1, 8.6, B, N, P, [[15.8, 18.4]], o);
  trama('fondo', 0.1, x0, 12.3, B, A, P, [[1.2, 5.6]], o); trama('fondo', x1, 25.9, 7.6, B, A, P, [[20.4, 24.8]], o);
  trama('der', 0, 8.6, x1, B + (A + 1) * P, N - A - 1, P, [[4, 5.2]], { k: LA });
  // cielos rasos de los volados
  cuad([x0 - 0.2, H, -0.5], [x1 + 0.2, H, -0.5], [x1 + 0.2, H, 0], [x0 - 0.2, H, 0], 'liso', VO); cuad([x0 - 0.2, H, 0], [x0, H, 0], [x0, H, 8.6], [x0 - 0.2, H, 8.6], 'liso', VO); cuad([x1, H, 0], [x1 + 0.2, H, 0], [x1 + 0.2, H, 8.6], [x1, H, 8.6], 'liso', VO); cuad([x0 - 0.2, H + 2.2, -0.5], [x1 + 0.2, H + 2.2, -0.5], [x1 + 0.2, H + 2.2, 8.6], [x0 - 0.2, H + 2.2, 8.6], 'liso', VO); cuad([6.6, 2.5, -1.45], [19.4, 2.5, -1.45], [19.4, 2.5, 0], [6.6, 2.5, 0], 'liso', 9408135);
  // primer piso: marquesina con el nombre, portal y rejas verdes
  caja(6.6, 19.4, 2.5, 3.4, -1.45, 0, 'liso', BL);
  aviso('frente', 8, 13.6, 2.6, 3.3, -1.48, 'torre san martin', { fondo: BL, tinta: 0x33383a });
  for (const x of [6.9, 13.9, 18.4]) caja(x, x + 0.4, 2.1, 3.45, -1.5, 0, 'liso', VO);
  ventana('frente', 10.4, 13.2, 0.1, 2.4, -0.02, { vidrio: 0x2f3b38, marco: VO, nx: 4 });
  for (const [a, b, z] of [[1.2, 5.6, 0.4], [7.4, 9.6, -0.1], [14, 18.6, -0.1], [20.2, 25, 0.4]]) { pano('frente', a, b, 0, 2.2, z, 'metal', VO); pano('frente', a, b, 2.2, 3.1, z, 'liso', VE); }
}
