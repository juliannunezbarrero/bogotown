export const medidas = { ancho: 17.7, fondo: 44.0, alto: 49.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // u corre por el lado largo y v por el corto; A y B son las caras largas, I y J los testeros
  const VID = 0x57626a, CRE = 0xb5a27d, OCR = 0x8d7450, CAF = 0x5f4034, BAL = 0x4b413a, OSC = 0x33363a;
  const L = 44.0, D = 17.7, N = 17, H = 2.6, Y0 = 0.6, YT = Y0 + N * H, YR = YT + 1.1;
  const CARA = { A: 'izq', B: 'der', I: 'frente', J: 'fondo' };
  const bloque = (u0, u1, y0, y1, v0, v1, m, c) => caja(v0, v1, y0, y1, u0, u1, m, c);
  const fuera = (k, p, d) => k === 'A' || k === 'I' ? p - d : p + d;
  const lam = (k, a0, a1, y0, y1, p, d, m, c) => pano(CARA[k], a0, a1, y0, y1, fuera(k, p, d), m, c);
  const de = (c, f) => typeof c === 'function' ? c(Math.min(f, N - 1)) : c;
  // paño de muro con columnas de ventanas [inicio, ancho]: tira de vidrio y una franja de muro por piso
  const muro = (k, p, a0, a1, m, c, cols) => {
    cols.forEach(w => lam(k, a0 + w[0], a0 + w[0] + w[1], Y0, YT, p, 0.08, 'vidrio', VID));
    for (let f = 0; f <= N; f++) lam(k, a0, a1, f ? Y0 + f * H - 0.3 : Y0, f < N ? Y0 + f * H + 0.95 : YR, p, 0.14, m, de(c, f));
  };
  // pila de balcones: vidrio corrido y una losa con antepecho por piso, desde el segundo
  const pila = (k, p, a0, a1, s, alto, c) => {
    lam(k, a0, a1, Y0, YT, p, 0.08, 'vidrio', VID);
    for (let f = 1; f < N; f++) {
      const y = Y0 + f * H, q = fuera(k, p, s), v0 = Math.min(p, q), v1 = Math.max(p, q);
      if (k === 'A' || k === 'B') bloque(a0, a1, y - 0.2, y - 0.2 + alto, v0, v1, 'concreto', de(c, f));
      else bloque(v0, v1, y - 0.2, y - 0.2 + alto, a0, a1, 'concreto', de(c, f));
    }
  };
  const SAL = [[1.2, 6.6], [17.9, 23.3], [25.6, 31], [37.3, 42.7]];
  // manchas de color por grupos de pisos, distintas en cada saliente
  const tono = i => f => [[OCR, CRE, CRE], [CRE, CRE, OCR], [CRE, OCR, CRE], [OCR, OCR, CRE]][i % 4][f < 6 ? 0 : f < 12 ? 1 : 2];
  const pisos = [[0, 6], [6, 12], [12, 17]], V0 = 3.25, V1 = D - 3.25;
  bloque(0.15, L - 0.15, 0, YR, V0, V1, 'concreto', CRE);
  SAL.forEach((t, i) => {
    [['A', V0, 1.0], ['B', V1, D - 1.0]].forEach((q, j) => {
      const c = tono(i + j * 2), k = q[0], p = q[2];
      pisos.forEach(g => bloque(t[0], t[1], g[0] ? Y0 + g[0] * H : 0, g[1] < 17 ? Y0 + g[1] * H : YR + 0.5, Math.min(q[1], p), Math.max(q[1], p), 'concreto', c(g[0])));
      muro(k, p, t[0], t[0] + 2.5, 'concreto', c, [[0.6, 1.3]]);
      pila(k, p, t[0] + 2.5, t[1] - 0.15, 0.9, 0.95, f => (f + i) % 5 < 2 ? CAF : BAL);
      // chimenea del saliente
      const x = t[0] + 1.2, y = Math.min(q[1], p) + 0.7;
      bloque(x, x + 0.9, YR + 0.5, 49.2, y, y + 0.9, 'concreto', OCR);
    });
  });
  // muro entre salientes
  const cortes = [0.15].concat(...SAL, L - 0.15);
  for (let i = 0; i < cortes.length; i += 2) {
    const a = cortes[i], b = cortes[i + 1], w = b - a;
    if (w < 4) continue;
    [['A', V0], ['B', V1]].forEach(q => muro(q[0], q[1], a, b, 'concreto', CRE, [[1.4, 1.4], [w / 2 - 0.7, 1.4], [w - 2.8, 1.4]]));
  }
  // testeros
  const w = V1 - V0;
  [['I', 0.15], ['J', L - 0.15]].forEach((q, j) => muro(q[0], q[1], V0, V1, 'concreto', CRE, [[1.2, 1.4], [w / 2 - 0.35, 0.7], [w - 2.6, 1.4]]));
  // cubierta, zócalo y acceso
  bloque(L * 0.42, L * 0.42 + 7, YR, 49.4, D / 2 - 2.5, D / 2 + 2.5, 'concreto', OCR);
  bloque(0.02, L - 0.02, 0, 0.6, V0 - 0.13, V1 + 0.13, 'concreto', CAF);
  ventana('frente', D / 2 - 2, D / 2 + 2, 0.2, 2.5, 0, {vidrio: OSC, marco: CAF, nx: 3, ny: 1});
}
