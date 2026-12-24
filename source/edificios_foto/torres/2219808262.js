// Edificio de ladrillo café y paneles negros entre la Carrera 6 y la Carrera 7 (Calle 48A): torre larga sobre plataforma escalonada.
export const medidas = { ancho: 20.6, fondo: 68.6, alto: 54.6 };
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

  const CAF = 0x75624f, CAF2 = 0x67564a, NEG = 0x303337, V = 0x6b787f, OSC = 0x1f2225, B = 4.2, P = 2.74;
  const X0 = 4.2, X1 = 15, Z0 = 0.6, ZM = 49, Z1 = 63, HA = B + 18 * P, HB = B + 15 * P;
  // plataformas: Carrera 6 (5 pisos), centro bajo y Carrera 7 (con el ala norte más baja)
  caja(0.8, 19.8, 0, B + 4 * P, 0.6, 14, 'ladrillo', CAF);
  caja(0.8, 18.8, 0, B + P, 14, 56, 'liso', NEG);
  caja(0.9, 14.6, 0, B + 6 * P, 56, 67.4, 'liso', NEG);
  caja(14.6, 18.4, 0, B + 4 * P, 56, 67.6, 'ladrillo', CAF);
  techo(0.9, 18.8, 14, 56, B + P + 0.05, 'concreto', 0x6d6a65);
  // torre, con el tramo de la Carrera 7 más bajo
  caja(X0, X1, 0, HA + 0.9, Z0, ZM, 'ladrillo', CAF);
  caja(X0, X1, 0, HB + 0.9, ZM, Z1, 'ladrillo', CAF);
  // caras largas: retazos de ladrillo café y panel negro de tres pisos de alto
  for (const [c, x, s, e] of [['izq', X0, -1, 0], ['der', X1, 1, 1]]) {
    [[Z0, ZM, 18, 6], [ZM, Z1, 15, 2]].forEach(([a, b, n, k], t) => {
      const l = (b - a) / k, y0 = B + (t ? 4 : 2) * P, nn = n - (t ? 4 : 2);
      pano(c, a + 0.4, b - 0.4, y0, y0 + nn * P, x + s * 0.04, 'vidrio', V);
      for (let i = 0; i < k; i++) {
        const u = a + i * l;
        for (let f = 0; f <= nn; f++) {
          const q = (Math.floor((f + i) / 3) + i + e) % 2 ? NEG : CAF;
          pano(c, u, u + l, y0 + f * P - (f ? 0.3 : 0), f === nn ? y0 + f * P + 0.9 : y0 + f * P + 0.55, x + s * 0.12, q === NEG ? 'liso' : 'ladrillo', q);
          if (f < nn && (f * 3 + i * 2 + e) % 5 === 0) pano(c, u + 1.2, u + l * 0.5, y0 + f * P + 0.55, y0 + (f + 1) * P - 0.3, x + s * 0.07, 'vidrio', 0xa3acad);
        }
        for (let g = 0; g < nn; g += 3) {
          const q = (Math.floor((g + i) / 3) + i + e) % 2 ? NEG : CAF, h = Math.min(nn, g + 3);
          for (const [d, w] of [[0, 1.1], [l * 0.5, g % 2 ? 1.5 : 0.7]]) pano(c, u + d, u + d + w, y0 + g * P, y0 + h * P, x + s * 0.18, q === NEG ? 'liso' : 'ladrillo', q);
        }
      }
      pano(c, b - 0.6, b, y0, y0 + nn * P, x + s * 0.18, 'ladrillo', CAF2);
    });
  }
  // cara de la Carrera 6
  trama('frente', X0, X1, Z0, B, 18, P, [[X0 + 0.9, X0 + 4.6], [X0 + 5.8, X0 + 6.6], [X0 + 7.6, X1 - 0.5]], { v: V, k: CAF, f0: 0.3, f1: 0.55, cor: 3 });
  // alas negras de la plataforma con balcones hundidos
  for (const [a, b] of [[0.8, X0], [X1, 19.8]]) {
    trama('frente', a, b, 0.6, B, 4, P, [[a + 0.7, b - 0.6]], { v: 0x4a555b, m: 'liso', k: NEG, f0: 0.3, f1: 0.5, cor: 3 });
    pano('frente', a < 2 ? a : b - 0.6, a < 2 ? a + 0.6 : b, B, B + 4 * P, 0.38, 'ladrillo', CAF);
  }
  // balcones negros de la esquina nororiental de la torre
  for (let f = 5; f < 18; f++) caja(X1, X1 + 1.5, B + f * P - 0.2, B + f * P + 0.95, Z0 + 0.4, Z0 + 5, 'liso', NEG);
  // cara de la Carrera 7: torre, cubo negro y ala norte
  trama('fondo', X0, X1, Z1, B + 6 * P, 9, P, [[X0 + 0.6, X0 + 3.4], [X0 + 4.4, X0 + 6.6], [X0 + 7.6, X1 - 0.6]], { v: V, k: CAF, f0: 0.3, f1: 0.5, cor: 3 });
  pano('fondo', X0, X1, HB + 0.9, HA + 0.9, ZM + 0.03, 'liso', NEG);
  pano('fondo', X0 + 1, X1 - 1, HB + 1.4, HA - 0.4, ZM + 0.08, 'vidrio', V);
  for (let f = 1; f < 3; f++) pano('fondo', X0, X1, HB + f * P + 0.3, HB + f * P + 1.2, ZM + 0.14, 'ladrillo', CAF);
  const Y7 = B + P;
  trama('fondo', 0.9, 14.6, 67.4, Y7, 5, P, [[1.4, 3], [4, 6.2], [7, 9.2], [10.4, 13.6]], { v: V, m: 'ladrillo', k: CAF, f0: 0.3, f1: 0.45, cor: 3 });
  pano('fondo', 0.9, 3.4, Y7, Y7 + 5 * P, 67.6, 'liso', NEG); pano('fondo', 1.4, 2.9, Y7 + 0.5, Y7 + 5 * P - 0.4, 67.63, 'vidrio', V);
  trama('fondo', 14.6, 18.4, 67.6, Y7, 3, P, [[15.1, 17.6]], { v: V, m: 'liso', k: NEG, f0: 0.3, f1: 0.5, cor: 2 });
  // primer piso: garaje de lamas sobre la 6 y local de doble altura sobre la 7
  pano('frente', 1.6, 19, 0, B - 0.7, 0.5, 'metal', OSC);
  for (let i = 0; i < 6; i++) pano('frente', 1.6, 19, 0.35 + i * 0.55, 0.45 + i * 0.55, 0.44, 'metal', 0x4a4e52);
  caja(0.8, 19.8, B - 0.7, B, 0.1, 0.7, 'ladrillo', CAF);
  for (let i = 0; i < 4; i++) ventana('fondo', 1.6 + i * 3.2, 4.4 + i * 3.2, 0.3, 5.6, 67.4, { vidrio: 0x39444a, marco: OSC, nx: 2, ny: 2 });
  ventana('fondo', 15, 18, 0.2, 5.4, 67.6, { vidrio: 0x39444a, marco: OSC, nx: 2, ny: 2 });
  // azotea
  caja(7, 12, HA + 0.9, HA + 3, 22, 30, 'liso', NEG);
}
