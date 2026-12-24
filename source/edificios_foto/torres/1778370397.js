// Torre de ladrillo sobre el cerro, Calle 54A con Transversal 1B (gemela de 1934260007): balcones hundidos y pérgolas cada tres pisos.
export const medidas = { ancho: 14.9, fondo: 34.8, alto: 48.3 };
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
  // caja que sale d metros de una cara
  const sale = (c, a0, a1, y0, y1, p, d, m, k) => c === 'frente' ? caja(a0, a1, y0, y1, p - d, p, m, k) : c === 'fondo' ? caja(a0, a1, y0, y1, p, p + d, m, k)
    : c === 'izq' ? caja(p - d, p, y0, y1, a0, a1, m, k) : caja(p, p + d, y0, y1, a0, a1, m, k);

  const V = 0x707c82, LA = 0x9c5c3d, LO = 0x85492f, CO = 0x827d74, PE = 0x4e463c, OSC = 0x24282b, P = 2.75, B = 4.4, N = 15, H = B + N * P, l = 33.4, D = 14.9;
  // caras: O mira al valle, E al cerro, A y C son las culatas; u corre por el lado largo
  const O = 'der', E = 'izq', A = 'frente', C = 'fondo', pO = 13.9, pE = 1, u0 = 0.7, w0 = 0;
  const blq = (a, b, y0, y1, c, d, m, k) => caja(14.9 - d, 14.9 - c, y0, y1, a, b, m, k);
  // base acristalada bajo una terraza de concreto, y torre
  blq(u0 + 1, u0 + l - 1, 0, B, 1.2, D - 1.2, 'ladrillo', LO);
  blq(u0 - 0.6, u0 + l + 0.6, B - 1, B, 0.05, D - 0.05, 'concreto', CO);
  blq(u0, u0 + l, B, H, 1, D - 1, 'ladrillo', LA);
  blq(u0 - 1, u0 + l + 1, 0, H - 1.4, 5, 9.4, 'ladrillo', LA);
  // hacia el valle: ventanas a ambos lados de dos columnas de balcones hundidos
  const X = u => u0 + u;
  trama(O, X(0), X(l), pO, B, N, P, [[X(1), X(2.6)], [X(3.8), X(5.8)], [X(7), X(11.4)], [X(12.8), X(16.2)], [X(17.2), X(20.6)], [X(22), X(26.4)], [X(27.6), X(29.6)], [X(30.8), X(32.4)]], { k: LA, f0: 0.35, f1: 0.8 });
  pano(O, X(12.8), X(20.6), B, H - 0.6, pO + S[O] * 0.1, 'vidrio', 0x343b3f);
  pano(O, X(16.2), X(17.2), B, H, pO + S[O] * 0.22, 'ladrillo', LA);
  for (let f = 0; f < N; f++) { const y = B + f * P; sale(O, X(12.8), X(16.2), y - 0.25, y + 0.7, pO, 0.4, 'concreto', 0x6d675e); sale(O, X(17.2), X(20.6), y - 0.25, y + 0.7, pO, 0.4, 'concreto', 0x6d675e); }
  // pérgolas de madera cada tres pisos, corridas entre un lado y otro
  for (let f = 1; f < N; f += 3) { sale(O, X(6.6), X(11.8), B + (f + 1) * P - 0.3, B + (f + 1) * P, pO, 0.95, 'liso', PE); if (f + 1 < N) sale(O, X(21.6), X(26.8), B + (f + 2) * P - 0.3, B + (f + 2) * P, pO, 0.95, 'liso', PE); }
  // hacia el cerro: ventanas sueltas y dos columnas de balcón
  trama(E, X(0), X(l), pE, B, N, P, [[X(1), X(2.6)], [X(4), X(6.4)], [X(8), X(10)], [X(11.4), X(14)], [X(15.4), X(18)], [X(19.4), X(21.4)], [X(23), X(25.4)], [X(26.8), X(29.2)], [X(30.8), X(32.4)]], { k: LA, f0: 0.35, f1: 0.8 });
  for (const u of [4, 26.8]) { pano(E, X(u), X(u + 2.4), B, H - 0.6, pE + S[E] * 0.14, 'vidrio', 0x343b3f); for (let f = 0; f < N; f++) pano(E, X(u), X(u + 2.4), B + f * P - 0.3, B + f * P + 0.55, pE + S[E] * 0.24, 'concreto', CO); }
  // culatas: cuerpo saliente con una tira de ventanas bajas, y ventana de esquina
  for (const [c, q, r] of [[A, u0 - 1, u0], [C, u0 + l + 1, u0 + l]]) {
    trama(c, w0 + 5, w0 + 9.4, q, B, N - 1, P, [[w0 + 6.2, w0 + 8.2]], { k: LA, f0: 0.55, f1: 1.25 });
    for (const [a, b, e, g] of [[1, 5, 1.5, 2.8], [9.4, D - 1, D - 2.8, D - 1.5]]) trama(c, w0 + a, w0 + b, r, B, N, P, [[w0 + e, w0 + g]], { k: LA });
  }
  // primer piso
  for (const [a, b] of [[2, 7], [8.6, 14], [19.4, 24.8], [26.4, 31.4]]) for (const [c, q] of [[O, pO - S[O] * 0.2], [E, pE - S[E] * 0.2]]) ventana(c, X(a), X(b), 1, 3.1, q, { vidrio: 0x46525a, marco: OSC, nx: 4 });
  // remate: antepecho partido y cuartos de máquinas
  blq(u0 + 0.4, u0 + 12.4, H, H + 0.9, 1.4, D - 1.4, 'ladrillo', LA); blq(u0 + 21, u0 + l - 0.4, H, H + 0.9, 1.4, D - 1.4, 'ladrillo', LA);
  blq(u0 + 13, u0 + 20, H, H + 2.6, 5, D - 3.4, 'ladrillo', LO);
}
