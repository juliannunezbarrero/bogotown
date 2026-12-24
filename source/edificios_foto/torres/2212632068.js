export const medidas = { ancho: 49.1, fondo: 19.1, alto: 49 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // u corre por el lado largo y v por el corto; A y B son las caras largas, I y J los testeros
  const VID = 0x55626b, LAD = 0x9c6350, GRI = 0x86847d, BAL = 0x55534f, OSC = 0x33363a;
  const L = 49.1, D = 19.1, N = 17, H = 2.6, Y0 = 0.8, YT = Y0 + N * H, YR = YT + 1.2;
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
  const V0 = 1.05, V1 = D - 1.05, LOTES = L > 40 ? [[0.15, 23.5], [25.5, L - 0.15]] : [[0.15, L - 0.15]];
  if (L > 40) bloque(23.4, 25.6, 0, YR, 3.9, D - 3.9, 'concreto', GRI);
  LOTES.forEach(t => {
    const a = t[0], b = t[1], m = (a + b) / 2;
    bloque(a, b, 0, YR, V0, V1, 'ladrillo', LAD);
    [['A', V0], ['B', V1]].forEach(q => {
      const k = q[0], p = q[1], w = fuera(k, p, 0.5), g0 = Math.min(p, w), g1 = Math.max(p, w);
      // franjas de concreto: dos bordes y el machón entre los balcones
      bloque(a, a + 1.7, 0, YR + 0.5, g0, g1, 'concreto', GRI);
      bloque(b - 1.7, b, 0, YR + 0.5, g0, g1, 'concreto', GRI);
      const z = fuera(k, p, 1);
      bloque(m - 0.5, m + 0.5, 0, YR + 0.5, Math.min(p, z), Math.max(p, z), 'concreto', GRI);
      muro(k, p, a + 1.7, m - 3.8, 'ladrillo', LAD, [[0.7, 1.3], [m - a - 7.5, 1.3]]);
      pila(k, p, m - 3.8, m - 0.5, 0.9, 0.95, BAL);
      pila(k, p, m + 0.5, m + 3.8, 0.9, 0.95, BAL);
      muro(k, p, m + 3.8, b - 1.7, 'ladrillo', LAD, [[0.7, 1.3], [b - m - 7.5, 1.3]]);
    });
    bloque(m - 3.5, m + 3.5, YR, 49, D / 2 - 3, D / 2 + 3, 'concreto', GRI);
  });
  // testeros: ladrillo casi ciego, dos columnas de ventanas y esquinas grises
  [['I', 0.15], ['J', L - 0.15]].forEach(q => {
    lam(q[0], V0, V0 + 1.5, 0, YR, q[1], 0.14, 'concreto', GRI);
    lam(q[0], V1 - 3.4, V1, 0, YR, q[1], 0.14, 'concreto', GRI);
    muro(q[0], q[1], V0 + 1.5, V1 - 3.4, 'ladrillo', LAD, [[1.6, 1.1], [V1 - V0 - 6.5, 1.5]]);
  });
  // zócalo y acceso
  bloque(0.02, L - 0.02, 0, 0.8, V0 - 0.15, V1 + 0.15, 'concreto', GRI);
  const F = CARA.A === 'frente' ? L : D, p = CARA.A === 'frente' ? V0 - 0.15 : 0;
  [0.24, 0.62].forEach(s => ventana('frente', F * s, F * s + 2.6, 0.2, 2.6, p, {vidrio: OSC, marco: GRI, nx: 2, ny: 1}));
}
