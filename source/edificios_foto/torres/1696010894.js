// Bloque de vivienda de la Calle 68 con Carrera 63: dos mitades en espejo, ladrillo naranja y marcos de colores.
export const medidas = { ancho: 73.6, fondo: 14.6, alto: 50 };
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

  const LAD = 0x9c6040, TAN = 0x8c7a5a, TAN2 = 0x7c6c50, V = 0x56646c, B = 0.4, N = 16, P = 2.86, H = B + N * P, M = 36.8;
  const COL = { g: 0x4c6138, a: 0x24467a, m: 0xa08338, r: 0x94353f };
  caja(0.1, 73.5, 0, H + 0.9, 0.1, 12.9, 'ladrillo', LAD);
  techo(0.4, 73.2, 0.4, 12.6, H + 0.95, 'concreto', 0x77726a);
  // columnas de cada mitad, desde la junta hacia la punta: ancha, seis angostas, dos anchas, dos angostas, ancha
  const off = [], an = [1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1];
  let u = 0.35; for (const t of an) { const c = t ? 3.9 : 2.55; off.push([u + (c - (t ? 2.7 : 1.3)) / 2, u + (c + (t ? 2.7 : 1.3)) / 2]); u += c; }
  const vs = [...off.map(([a, b]) => [M - b, M - a]).reverse(), ...off.map(([a, b]) => [M + a, M + b])];
  trama('frente', 0.1, 73.5, 0.1, B, N, P, vs, { v: V, k: LAD, f0: 0.4, f1: 0.95, cor: 5 });
  // fondo: la misma trama, interrumpida por las torres de escalera
  const T = [[12.2, 19.4], [54.1, 61.4]];
  [[0.1, 12.2], [19.4, 54.1], [61.4, 73.5]].forEach(([a, b]) =>
    trama('fondo', a, b, 12.9, B, N, P, vs.filter(q => q[0] > a + 0.1 && q[1] < b - 0.1), { v: V, k: LAD, f0: 0.4, f1: 0.95, cor: 5 }));
  for (const [a, b] of T) {
    caja(a, b, 0, H + 3.8, 9, 14.4, 'ladrillo', TAN);
    pano('fondo', (a + b) / 2 - 0.5, (a + b) / 2 + 0.5, 3, H + 1, 14.44, 'vidrio', 0x3a4448);
    for (let f = 1; f < N; f++) pano('fondo', (a + b) / 2 - 0.6, (a + b) / 2 + 0.6, B + f * P - 0.5, B + f * P + 0.9, 14.5, 'ladrillo', TAN);
  }
  // marcos de colores: grupos de dos por dos ventanas (j = columna desde la junta, f = piso, d = mitad)
  const marco = (c, p, s, d, j, f, k) => {
    for (const jj of [j, j + 1]) for (const ff of [f, f + 1]) {
      const [a, b] = d < 0 ? [M - off[jj][1], M - off[jj][0]] : [M + off[jj][0], M + off[jj][1]], y0 = B + ff * P + 0.95, y1 = B + (ff + 1) * P - 0.4;
      caja(a - 0.42, b + 0.42, y0 - 0.42, y1 + 0.38, p, p + s * 0.36, 'liso', COL[k]);
      pano(c, a, b, y0, y1, p + s * 0.4, 'vidrio', (ff + jj) % 2 ? V : 0x8b979b);
    }
  };
  [[-1, 9, 4, 'g'], [-1, 9, 9, 'm'], [-1, 9, 13, 'g'], [-1, 4, 7, 'a'], [-1, 4, 11, 'a'], [-1, 1, 4, 'm'], [-1, 1, 9, 'm'], [-1, 4, 1, 'r'],
    [1, 2, 4, 'm'], [1, 2, 9, 'm'], [1, 5, 6, 'a'], [1, 5, 11, 'a'], [1, 9, 7, 'm'], [1, 9, 12, 'g'], [1, 9, 2, 'g'], [1, 5, 1, 'r']].forEach(q => marco('frente', 0.1, -1, ...q));
  [[-1, 9, 5, 'g'], [-1, 9, 10, 'a'], [-1, 1, 8, 'm'], [-1, 3, 12, 'a'], [1, 9, 6, 'g'], [1, 9, 11, 'a'], [1, 1, 5, 'a'], [1, 3, 11, 'm'], [1, 9, 1, 'm']].forEach(q => marco('fondo', 12.9, 1, ...q));
  // junta central
  pano('frente', M - 0.18, M + 0.18, 0, H + 0.9, -0.12, 'liso', 0x3b3a30);
  // culatas de ladrillo claro con la rendija de los patios
  for (const [c, x, s] of [['izq', 0.1, -1], ['der', 73.5, 1]]) {
    pano(c, 0.1, 12.9, 0, H + 0.9, x + s * 0.04, 'ladrillo', TAN);
    pano(c, 5.4, 6.7, B + 3, H, x + s * 0.07, 'vidrio', 0x2f3638);
    pano(c, 9.4, 9.9, B + 3, H, x + s * 0.07, 'vidrio', V);
    for (let f = 1; f <= N; f++) { pano(c, 5.3, 6.8, B + f * P - 0.45, B + f * P + 0.55, x + s * 0.13, 'ladrillo', TAN2); pano(c, 9.3, 10, B + f * P - 0.6, B + f * P + 1.4, x + s * 0.13, 'ladrillo', TAN); }
  }
  // portería y zócalo
  pano('frente', 0.1, 73.5, 0, 0.6, -0.1, 'concreto', 0x6f6a60);
  for (const x of [M - 8.6, M + 6]) { ventana('frente', x, x + 2.6, 0.05, 2.4, -0.1, { vidrio: 0x333c40, marco: 0x24282a, nx: 2 }); caja(x - 0.3, x + 2.9, 2.5, 2.75, -1, 0.1, 'concreto', 0x7d7a72); }
}
