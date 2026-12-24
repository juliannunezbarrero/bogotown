// Torres blancas de la Calle 26 con Carrera 3: tres torres iguales corridas en diagonal, ventana corrida y culatas blancas.
export const medidas = { ancho: 71.8, fondo: 55.5, alto: 70 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Trama de una cara: lámina de vidrio, franja por piso (a 8 cm) y muro entre columnas de ventanas (a 14 cm).
  // vs = columnas de ventana [desde, hasta]; f0/f1 = cuánto baja y sube la franja respecto al piso.
  const S = { frente: -1, izq: -1, fondo: 1, der: 1 };
  const trama = (c, a0, a1, p, y0, n, P, vs, o) => {
    const s = S[c], y1 = y0 + n * P, { v, m = 'ladrillo', k, kp = k, f0 = 0.35, f1 = 0.95, cor = 0 } = o;
    pano(c, vs[0][0], vs[vs.length - 1][1], y0, y1, p + s * 0.04, 'vidrio', v);
    for (let f = 0; f <= n; f++) pano(c, a0, a1, Math.max(y0, y0 + f * P - f0), f === n ? y1 : y0 + f * P + f1, p + s * 0.12, m, k);
    let u = a0;
    for (const q of [...vs, [a1, a1]]) { if (q[0] - u > 0.05) pano(c, u, q[0], y0, y1, p + s * 0.18, m, kp); u = q[1]; }
    // cortinas claras sueltas para romper la lámina
    if (cor) for (let f = 0; f < n; f++) for (let i = 0; i < vs.length; i++) if ((f * 7 + i * 5 + (f * i) % 3) % cor === 0)
      pano(c, vs[i][0], vs[i][0] + (vs[i][1] - vs[i][0]) * ((f + i) % 2 ? 1 : 0.5), y0 + f * P + f1, y0 + (f + 1) * P - f0, p + s * 0.07, 'vidrio', 0x9fa8a8);
  };

  const BLA = 0xa9adb1, BLA2 = 0x979ba0, V = 0x59646b, OSC = 0x3e454b, B = 3.4, N = 25, P = 2.62, H = B + N * P;
  // plataforma baja del conjunto
  caja(20, 71, 0, 3, 2.1, 34.3, 'concreto', 0x86837c);
  techo(20, 71, 2.1, 34.3, 3.05, 'concreto', 0x716f69);
  for (let i = 0; i < 6; i++) ventana('frente', 23 + i * 8, 28 + i * 8, 0.8, 2.4, 2.1, { vidrio: V, marco: OSC, nx: 3 });
  // cada torre: dos barras largas y un núcleo hundido
  [[0.1, 19.8, 7.8, 29], [20.8, 40.5, 21.3, 42.2], [41.1, 60.7, 34.6, 55.4]].forEach(([x0, x1, z0, z1], t) => {
    const za = z0 + 9.4, zb = z1 - 9.4;
    caja(x0, x1, 0, H + 0.9, z0, za, 'liso', BLA);
    caja(x0 + 1.5, x1 - 1.5, 0, H + 0.6, za, zb, 'liso', BLA2);
    caja(x0, x1, 0, H + 0.9, zb, z1, 'liso', BLA);
    // caras largas: ventana corrida y antepecho blanco
    const vs = []; for (let i = 0; i < 4; i++) vs.push([x0 + 0.5 + i * (x1 - x0 - 0.6) / 4, x0 + 0.1 + (i + 1) * (x1 - x0 - 0.6) / 4]);
    for (const [c, z] of [['frente', z0], ['fondo', z1]]) trama(c, x0, x1, z, B, N, P, vs, { v: V, m: 'liso', k: BLA, f0: 0.25, f1: 1.05, cor: 3 });
    // culatas: una columna de ventanas por barra, juntas por piso y franja oscura en el último
    for (const [c, x, s] of [['izq', x0, -1], ['der', x1, 1]]) {
      for (const [a, b, w] of [[z0, za, z0 + 5.6], [zb, z1, zb + 4.6]]) {
        trama(c, w - 0.5, w + 1.6, x, B, N - 1, P, [[w, w + 1.1]], { v: 0x424c53, m: 'liso', k: BLA, f0: 0.35, f1: 1, cor: 4 });
        pano(c, a + 0.5, a + 3.4, H - P + 0.7, H - 0.2, x + s * 0.06, 'vidrio', OSC);
        pano(c, b - 3.9, b - 0.5, H - P + 0.7, H - 0.2, x + s * 0.06, 'vidrio', OSC);
        for (let f = 2; f < N; f += 3) pano(c, a, b, B + f * P - 0.04, B + f * P + 0.04, x + s * 0.03, 'liso', BLA2);
      }
      // ventanitas del núcleo
      const xn = s < 0 ? x0 + 1.5 : x1 - 1.5;
      trama(c, za + 0.1, zb - 0.1, xn, B, N, P, [[za + 0.5, zb - 0.5]], { v: 0x353d43, m: 'liso', k: BLA2, f0: 0.5, f1: 1.2 });
    }
    // primer piso y azotea
    for (let i = 0; i < 3; i++) for (const [c, z] of [['frente', z0], ['fondo', z1]]) ventana(c, x0 + 1.4 + i * 6, x0 + 5.6 + i * 6, 0.9, 2.8, z, { vidrio: V, marco: OSC, nx: 3 });
    caja(x0 + 5, x1 - 5, H + 0.6, H + 2.6, za - 1.5, zb + 1.5, 'liso', BLA2);
  });
}
