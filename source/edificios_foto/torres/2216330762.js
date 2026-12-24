// Torre crema y ladrillo de la Carrera 19 con Calle 132A: dos crujías con antepechos claros y tajo central de ladrillo oscuro.
export const medidas = { ancho: 23.9, fondo: 43.3, alto: 46.4 };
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

  const V = 0x7d888c, CR = 0xb3aea3, LA = 0xa5775c, OS = 0x7c4632, OSC = 0x25282a, P = 2.75, B = 3, N = 15, H = B + N * P;
  // volúmenes: crujía sur, crujía norte partida por el patio, y tajo central hundido
  caja(0, 9.5, 0, H, 0, 40, 'liso', CR);
  caja(13.8, 23.5, 0, H, 0, 20.7, 'liso', CR);
  caja(13.8, 23.7, 0, H, 24.2, 40, 'liso', CR);
  caja(9.5, 19, 0, H - 0.6, 3, 41, 'ladrillo', OS);
  caja(1.5, 9.5, 0, H + 0.8, 40, 43, 'ladrillo', LA);
  caja(13.8, 20.9, 0, H + 0.8, 40, 43, 'ladrillo', LA);
  // Carrera 19: muros con franjas claras y de ladrillo alternas, una columna de ventanas junto al tajo
  trama('frente', 0, 9.5, 0, B, N, P, [[0.3, 2.4], [6.9, 9]], { m: 'liso', k: CR });
  trama('frente', 13.8, 23.5, 0, B, N, P, [[21.2, 23.2]], { m: 'liso', k: CR });
  for (let f = 0; f < N; f += 2) { pano('frente', 3, 6.7, B + f * P + 0.95, Math.min(H, B + f * P + 3.7), -0.22, 'ladrillo', LA); pano('frente', 14.2, 20.8, B + f * P + 0.95, Math.min(H, B + f * P + 3.7), -0.22, 'ladrillo', LA); }
  trama('frente', 9.5, 13.8, 3, B, N, P, [[10.2, 11.4], [12, 13.2]], { k: OS });
  // costados largos: antepechos claros corridos, balcones hundidos y tramos de ladrillo
  const L = [[0.3, 3], [4.2, 7], [8.6, 12.6], [14.2, 17], [18.6, 20.4], [21.8, 25.8], [27.2, 30], [31.4, 35.4], [37, 39.7]];
  trama('izq', 0, 40, 0, B, N, P, L, { m: 'liso', k: CR, kp: LA, f0: 0.3, f1: 1 });
  trama('der', 0, 20.7, 23.5, B, N, P, L.slice(0, 5), { m: 'liso', k: CR, kp: LA, f0: 0.3, f1: 1 });
  trama('der', 24.2, 40, 23.7, B, N, P, [[24.6, 26.4], ...L.slice(6)], { m: 'liso', k: CR, kp: LA, f0: 0.3, f1: 1 });
  trama('der', 20.7, 24.2, 19, B, N, P, [[21.6, 23.3]], { k: OS });
  // Calle 132A: dos muros ciegos de ladrillo, balcones en las esquinas y el tajo con ventanas
  trama('fondo', 9.5, 13.8, 41, B, N, P, [[10, 11.4], [12, 13.4]], { k: OS });
  trama('izq', 40, 43, 1.5, B, N, P, [[40.4, 42.4]], { k: LA });
  trama('der', 40, 43, 20.9, B, N, P, [[40.4, 42.4]], { k: LA });
  pano('fondo', 8.6, 9.5, 0, H + 0.8, 43.1, 'liso', CR); pano('fondo', 13.8, 14.7, 0, H + 0.8, 43.1, 'liso', CR);
  for (let f = 0; f < N; f++) { const y = B + f * P; caja(0.2, 1.5, y - 0.3, y + 0.75, 40, 41.7, 'liso', 0x8f8a80); caja(20.9, 23.5, y - 0.3, y + 0.75, 40, 41.7, 'liso', 0x8f8a80); }
  // primer piso
  for (const [a, b] of [[0.6, 4.4], [5, 8.9], [14.4, 18.2], [18.9, 22.9]]) ventana('frente', a, b, 0.5, 2.6, 0, { vidrio: 0x4c5659, marco: OSC, nx: 3 });
  ventana('frente', 10, 13.3, 0.1, 2.7, 3, { vidrio: 0x39434a, marco: OSC, nx: 4 });
  for (const [a, b] of [[2, 11], [13, 25], [28, 38]]) pano('izq', a, b, 1, 2.5, -0.05, 'vidrio', 0x4c5659);
  // azotea
  caja(9, 15.5, H, H + 2.1, 16, 27, 'ladrillo', OS);
  techo(0.2, 9.3, 0.2, 39.8, H + 0.05, 'concreto', 0x77746d);
}
