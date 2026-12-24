export const medidas = { ancho: 49.3, fondo: 19.7, alto: 76.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // u corre por el lado largo y v por el corto; A y B son las caras largas, I y J los testeros
  const VID = 0x63788a, LAD = 0x9a5a40, AZU = 0x2f538c, BLA = 0xc3c3bf, GRI = 0x8d9092, AGUA = 0x5f9296, OSC = 0x34383b;
  const L = 49.3, D = 19.7, N = 27, H = 2.65, Y0 = 0.6, YT = Y0 + N * H, YR = YT + 1.3;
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
  const V0 = 1.2, V1 = D - 1.2, YA = Y0 + 22 * H, color = f => f < 22 ? LAD : AZU, mat = 'liso';
  bloque(23.3, 26, 0, YR - 0.4, 4.4, D - 4.4, 'concreto', GRI);
  bloque(0.15, 0.7, 0, YR, V0, V1, 'liso', BLA);
  bloque(L - 0.7, L - 0.15, 0, YR, V0, V1, 'liso', BLA);
  [[0.7, 23.4], [25.9, L - 0.7]].forEach((t, i) => {
    bloque(t[0], t[1], 0, YA, V0, V1, 'ladrillo', LAD);
    bloque(t[0], t[1], YA, YR, V0, V1, 'liso', AZU);
    [['A', V0], ['B', V1]].forEach(q => {
      const k = q[0], p = q[1];
      muro(k, p, t[0], t[0] + 6.6, mat, color, [[1.5, 1.5], [4.3, 1.5]]);
      muro(k, p, t[1] - 6.4, t[1], mat, color, [[0.9, 1.5], [3.7, 1.5]]);
      pila(k, p, t[0] + 6.6, t[1] - 6.4, 1.1, 0.3, BLA);
      for (let f = 1; f < N; f++) lam(k, t[0] + 6.6, t[1] - 6.4, Y0 + f * H + 0.1, Y0 + f * H + 0.95, p, 1.08, 'vidrio', AGUA);
      const m = (t[0] + t[1]) / 2 + 0.1, w = fuera(k, p, 1.18);
      bloque(m - 0.5, m + 0.5, 0, YR, Math.min(p, w), Math.max(p, w), 'liso', BLA);
    });
    const c = (t[0] + t[1]) / 2;
    bloque(c - 5, c + 5, YR, YR + 1.6, 5, D - 5, 'liso', BLA);
    bloque(c - 2, c + 2, YR + 1.6, 76.4, 7, D - 7, 'concreto', GRI);
  });
  // testeros blancos con columnas de ventanas de varios anchos
  [['I', 0.15], ['J', L - 0.15]].forEach(q =>
    muro(q[0], q[1], V0, V1, 'liso', BLA, [[1.1, 0.7], [2.7, 1.8], [6.2, 0.7], [8.4, 0.7], [11.2, 2.1], [15.2, 0.7]]));
  // primer piso
  bloque(0.1, L - 0.1, 0, 0.6, V0 - 0.1, V1 + 0.1, 'concreto', GRI);
  [[3, 6], [8, 14.6], [34, 40.6], [42.5, 45.5]].forEach(a => { ventana(CARA.A, a[0], a[1], 0.7, 2.7, V0 - 0.15, {vidrio: OSC, marco: BLA, nx: 3, ny: 1}); });
  if (CARA.I === 'frente') ventana('frente', 7.4, 12.4, 0.65, 2.75, 0, {vidrio: OSC, marco: GRI, nx: 4, ny: 1});
}
