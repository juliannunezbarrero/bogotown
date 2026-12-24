export const medidas = { ancho: 31.1, fondo: 14.0, alto: 49.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // u corre por el lado largo y v por el corto; A y B son las caras largas, I y J los testeros
  const VID = 0x57626a, CRE = 0xb5a27d, OCR = 0x8d7450, CAF = 0x5f4034, BAL = 0x4b413a, OSC = 0x33363a;
  const L = 31.1, D = 14.0, N = 17, H = 2.6, Y0 = 0.6, YT = Y0 + N * H, YR = YT + 1.1;
  const CARA = { A: 'frente', B: 'fondo', I: 'izq', J: 'der' };
  const bloque = (u0, u1, y0, y1, v0, v1, m, c) => caja(u0, u1, y0, y1, v0, v1, m, c);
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
  // planta en cuña: tres cuerpos escalonados
  const tono = i => f => [[OCR, CRE, CRE], [CRE, OCR, CRE], [CRE, CRE, OCR]][i][f < 6 ? 0 : f < 12 ? 1 : 2];
  const C = [[0.15, 8.4, 1, 13], [8.4, 20, 3.4, 10.4], [20, 30.95, 1.9, 7.2]];
  C.forEach((t, i) => {
    const c = tono(i), w = t[1] - t[0], m = (t[0] + t[1]) / 2;
    [[0, 6], [6, 12], [12, 17]].forEach(g => bloque(t[0], t[1], g[0] ? Y0 + g[0] * H : 0, g[1] < 17 ? Y0 + g[1] * H : YR, t[2], t[3], 'concreto', c(g[0])));
    [['A', t[2]], ['B', t[3]]].forEach(q => {
      muro(q[0], q[1], t[0], m - 1.4, 'concreto', c, [[w / 4 - 1.1, 1.4]]);
      pila(q[0], q[1], m - 1.4, m + 1.4, 0.9, 0.95, f => (f + i) % 5 < 2 ? CAF : BAL);
      muro(q[0], q[1], m + 1.4, t[1], 'concreto', c, [[w / 4 - 1.0, 1.4]]);
    });
    bloque(m - 0.5, m + 0.5, YR, 49, (t[2] + t[3]) / 2, (t[2] + t[3]) / 2 + 1, 'concreto', OCR);
  });
  muro('I', 0.15, 1, 13, 'concreto', tono(0), [[1.6, 1.4], [5.6, 0.7], [8.8, 1.4]]);
  muro('J', 30.95, 1.9, 7.2, 'concreto', tono(2), [[2, 1.4]]);
  ventana('frente', 2, 5.6, 0.2, 2.5, 0.84, {vidrio: OSC, marco: CAF, nx: 3, ny: 1});
}
