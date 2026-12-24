// Conjunto de la Carrera 6 con Calle 151A, torre central: ladrillo y blanco, balcones grises a los lados del punto fijo (mismo diseño en 2219111954, 55 y 56).
export const medidas = { ancho: 34.4, fondo: 13.8, alto: 66.4 };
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

  const V = 0x7a878c, LA = 0xa55f3e, BL = 0xb9b8b2, GR = 0x6b7174, G2 = 0x85898a, OSC = 0x262a2c, P = 2.85, B = 5, N = 20, H = B + N * P, W = 34.4, KI = LA, KD = LA;
  // x de los cortes de la fachada: muro, balcones, punto fijo gris, balcones, muro
  const c1 = 8.62, c2 = 14.49, c3 = 18.53, c4 = 24.40, e0 = 0.4, e1 = 33.9, mat = c => c === BL ? 'liso' : 'ladrillo';
  // zócalo gris y volúmenes
  caja(e0, e1, 0, B, 0, 13, 'liso', GR);
  caja(e0, c1, B, H + 0.9, 0.1, 13.3, mat(KI), KI); caja(c4, e1, B, H + 0.9, 0.1, 13.3, mat(KD), KD);
  caja(c1, c4, B, H, 1.2, 12.9, 'liso', BL);
  // hacia la Carrera 6
  const muro = (c, a, b, p, q, k) => trama(c, a, b, p, B, N, P, q, { m: mat(k), k, f0: 0.45, f1: 1 });
  muro('frente', e0, c1, 0.1, [[e0 + 0.9, e0 + 2.7], [e0 + 4.2, e0 + 6], [c1 - 1.5, c1 - 0.6]], KI);
  muro('frente', c4, e1, 0.1, [[c4 + 0.6, c4 + 1.5], [e1 - 6, e1 - 4.2], [e1 - 2.7, e1 - 0.9]], KD);
  trama('frente', c1, c4, 1.2, B, N, P, [[c1 + 0.2, c4 - 0.2]], { m: 'liso', k: BL, f0: 0.4, f1: 0.75 });
  for (let f = 0; f < N; f++) { const y = B + f * P; caja(c1 + 2.6, c2, y - 0.3, y + 0.85, -0.9, 1.2, 'liso', GR); caja(c3, c4 - 2.6, y - 0.3, y + 0.85, -0.9, 1.2, 'liso', GR); }
  caja(c2, c3, 0, H + 0.6, 0.5, 1.3, 'liso', GR);
  pano('frente', c2 + 1.2, c3 - 1, B, H - 0.6, 0.42, 'vidrio', 0x5f7580);
  for (let f = 1; f < N; f += 2) pano('frente', c2 + 1.2, c3 - 1, B + f * P - 0.3, B + f * P, 0.34, 'metal', G2);
  // costados: mitad de color de la fachada y mitad de ladrillo con ventanas
  for (const [c, p, k] of [['izq', e0, KI], ['der', e1, KD]]) {
    pano(c, 0.1, 7.2, B, H + 0.9, p + S[c] * 0.1, mat(k), k);
    for (let f = 0; f < N; f += 1) pano(c, 5.6, 6.2, B + f * P + 1.2, B + f * P + 2, p + S[c] * 0.16, 'vidrio', 0x4d585d);
    muro(c, 7.2, 13.3, p, [[8.2, 9], [10.8, 12.4]], LA);
  }
  // hacia el cerro
  muro('fondo', e0, c1, 13.3, [[e0 + 1.2, e0 + 3], [c1 - 3.4, c1 - 1.4]], LA);
  muro('fondo', c4, e1, 13.3, [[c4 + 1.4, c4 + 3.4], [e1 - 3, e1 - 1.2]], LA);
  muro('fondo', c1, c4, 12.9, [[c1 + 1, c1 + 3], [c1 + 4.6, c1 + 6.6], [c4 - 6.6, c4 - 4.6], [c4 - 3, c4 - 1]], BL);
  // zócalo
  for (const x of [e0 + 1.4, e0 + 5.4, c4 + 1, c4 + 5]) ventana('frente', x, x + 2.6, 3, 4.1, 0, { vidrio: 0x3f4a4f, marco: OSC, nx: 3 });
  ventana('frente', c2 + 0.4, c3 - 0.4, 0.1, 3.2, 0.5, { vidrio: 0x3a454a, marco: OSC, nx: 4 });
  // remate: viga blanca corrida sobre los balcones y cuarto de máquinas de ladrillo
  caja(c1, c4, H + 0.8, H + 1.3, 0.2, 1, 'liso', BL); for (const x of [c1, c4 - 0.5]) caja(x, x + 0.5, H, H + 0.8, 0.2, 1, 'liso', BL);
  caja(c2 - 1, c3 + 1.6, H, H + 4.4, 4.6, 10, 'ladrillo', LA);
}
