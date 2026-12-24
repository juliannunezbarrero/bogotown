export const medidas = { ancho: 37.3, fondo: 21.0, alto: 49.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // u corre por el lado largo y v por el corto; A y B son las caras largas, I y J los testeros
  const VID = 0x5b6a74, LAD = 0x8d5840, CRE = 0xbdb39e, GRI = 0x89847a, OSC = 0x33363a;
  const L = 37.3, D = 21.0, N = 17, H = 2.6, Y0 = 1.0, YT = Y0 + N * H, YR = YT + 1.3;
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
  const S = 1.3, V0 = S + 0.05, V1 = D - S - 0.05;
  bloque(0.15, L - 0.15, 0, YR, V0, V1, 'ladrillo', LAD);
  // caras largas: balcones corridos crema entre machones de ladrillo
  const n = Math.round(L / 15), paso = (L - 0.3) / n;
  for (let i = 0; i < n; i++) {
    const a = 0.15 + i * paso;
    [['A', V0], ['B', V1]].forEach(q => {
      muro(q[0], q[1], a, a + 2.6, 'ladrillo', LAD, [[0.7, 1.3]]);
      pila(q[0], q[1], a + 2.6, a + paso - 2.6, S, 1.05, CRE);
      muro(q[0], q[1], a + paso - 2.6, a + paso, 'ladrillo', LAD, [[0.6, 1.3]]);
      const m = a + paso / 2, w = fuera(q[0], q[1], S * 0.75);
      bloque(m - 0.3, m + 0.3, 0, YR, Math.min(q[1], w), Math.max(q[1], w), 'ladrillo', LAD);
    });
  }
  // testeros: pares de ventanas sobre ladrillo
  const an = V1 - V0, cols = [];
  for (let i = 0, k = an > 15 ? 3 : 2; i < k; i++) { const c = an * (i + 0.5) / k; cols.push([c - 1.65, 1.45], [c + 0.2, 1.45]); }
  [['I', 0.15], ['J', L - 0.15]].forEach(q => muro(q[0], q[1], V0, V1, 'ladrillo', LAD, cols));
  // remate y cubierta
  bloque(0.02, L - 0.02, YR - 0.05, YR + 0.35, V0 - 0.14, V1 + 0.14, 'concreto', CRE);
  bloque(L * 0.22, L * 0.22 + 6, YR + 0.3, 49.2, D / 2 - 2.4, D / 2 + 2.4, 'ladrillo', LAD);
  bloque(L * 0.7, L * 0.7 + 6, YR + 0.3, 48.6, D / 2 - 2.4, D / 2 + 2.4, 'concreto', GRI);
  // zócalo y portal crema
  bloque(0.02, L - 0.02, 0, 1, V0 - 0.13, V1 + 0.13, 'concreto', CRE);
  const F = CARA.A === 'frente' ? L : D, p = CARA.A === 'frente' ? V0 : 0.15;
  caja(F * 0.3, F * 0.7, 2.6, 3.35, CARA.A === 'frente' ? 0 : -0.9, p, 'concreto', CRE);
  ventana('frente', F * 0.32, F * 0.48, 0.15, 2.5, p - 0.17, {vidrio: OSC, marco: CRE, nx: 3, ny: 1});
  ventana('frente', F * 0.52, F * 0.68, 0.15, 2.5, p - 0.17, {vidrio: OSC, marco: CRE, nx: 3, ny: 1});
}
