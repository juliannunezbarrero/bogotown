export const medidas = { ancho: 26.0, fondo: 18.1, alto: 46.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // torre en H de concreto gris con columnas de ladrillo, trazada sobre el contorno del lote
  const VID = 0x5d6a72, GRI = 0x84857f, LAD = 0x96583e, NAR = 0xa05f3c, OSC = 0x34383b, CLA = 0xa3a5a2;
  const N = 16, H = 2.65, Y0 = 0.6;
  const C = [[1.28, 0.2], [25.01, 0.3], [25.8, 5.48], [23.44, 5.58], [23.54, 6.85], [17.04, 7.14], [16.84, 10.76], [23.83, 11.74], [22.35, 17.9], [11.52, 16.43], [2.37, 16.82], [1.68, 13.11], [4.14, 13.11], [3.94, 10.27], [8.57, 10.17], [8.77, 6.65], [2.27, 5.77], [2.46, 4.5], [0.2, 4.21]];
  // un estilo por lado del contorno: e extremo, b costado con balcones, l costado, p patio, v angosto, - liso
  const S = 'bev-pvpbbbvvvpvp-vv';
  const n = C.length, YT = Y0 + N * H, YR = YT + 1.1;
  // punto del lado i a t metros de su inicio y d metros hacia afuera
  const lado = C.map((a, i) => { const b = C[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return {a, l, u: [(b[0] - a[0]) / l, (b[1] - a[1]) / l]}; });
  const P = (i, t, y, d) => { const e = lado[i]; return [e.a[0] + e.u[0] * t + e.u[1] * d, y, e.a[1] + e.u[1] * t - e.u[0] * d]; };
  const lam = (i, t0, t1, y0, y1, d, m, c) => cuad(P(i, t0, y0, d), P(i, t1, y0, d), P(i, t1, y1, d), P(i, t0, y1, d), m, c);
  const bloque = (i, t0, t1, y0, y1, d, m, c) => {
    lam(i, t0, t1, y0, y1, d, m, c);
    [t0, t1].forEach(t => cuad(P(i, t, y0, 0), P(i, t, y0, d), P(i, t, y1, d), P(i, t, y1, 0), m, c));
    [y0, y1].forEach(y => cuad(P(i, t0, y, 0), P(i, t1, y, 0), P(i, t1, y, d), P(i, t0, y, d), m, c));
  };
  // columna de ventanas: una tira de vidrio y un antepecho por piso
  const col = (i, t0, t1, m, c) => {
    lam(i, t0, t1, Y0, YT, 0.08, 'vidrio', VID);
    for (let f = 0; f <= N; f++) lam(i, t0, t1, f ? Y0 + f * H - 0.35 : 0, f < N ? Y0 + f * H + 0.9 : YR, 0.14, m, c);
  };
  // cubierta por triángulos del contorno
  const V = C.slice(), giro = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const cubierta = (y, m, c) => {
    while (V.length > 2) {
      let k = -1;
      for (let i = 0; i < V.length && k < 0; i++) {
        const a = V[(i + V.length - 1) % V.length], b = V[i], d = V[(i + 1) % V.length];
        if (giro(a, b, d) <= 0) continue;
        if (V.every(p => p === a || p === b || p === d || giro(a, b, p) < 0 || giro(b, d, p) < 0 || giro(d, a, p) < 0)) k = i;
      }
      if (k < 0) break;
      const a = V[(k + V.length - 1) % V.length], b = V[k], d = V[(k + 1) % V.length];
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [d[0], y, d[1]], [(a[0] + d[0]) / 2, y, (a[1] + d[1]) / 2], m, c);
      V.splice(k, 1);
    }
  };
  lado.forEach((e, i) => {
    const s = S[i], l = e.l;
    lam(i, 0, l, 0, YR, 0, s === 'p' ? 'ladrillo' : 'concreto', s === 'p' ? NAR : GRI);
    if (s === 'v') col(i, l / 2 - 0.6, l / 2 + 0.6, 'liso', LAD);
    if (s === 'p') col(i, l / 2 - 0.8, l / 2 + 0.8, 'concreto', GRI);
    if (s === 'e' || s === 'l') { col(i, l * 0.3 - 0.35, l * 0.3 + 0.35, 'liso', LAD); col(i, l - 2.5, l - 0.2, 'liso', LAD); }
    if (s === 'l') col(i, l / 2 - 0.7, l / 2 + 0.7, 'liso', LAD);
    if (s === 'b') {
      const a = l / 2 - 1.1, b = l / 2 + 1.1;
      col(i, 0.4, 1.6, 'liso', LAD);
      col(i, l - 1.6, l - 0.4, 'liso', LAD);
      if (l > 14) [0.17, 0.32, 0.68, 0.83].forEach(k => col(i, l * k - 0.6, l * k + 0.6, 'liso', LAD));
      lam(i, a, b, Y0, YT, 0.08, 'vidrio', VID);
      for (let f = 1; f < N; f++) {
        bloque(i, a, b, Y0 + f * H - 0.3, Y0 + f * H + 0.05, 0.72, 'liso', LAD);
        lam(i, a, b, Y0 + f * H + 0.05, Y0 + f * H + 0.95, 0.7, 'liso', CLA);
      }
    }
  });
  cubierta(YR - 0.5, 'concreto', GRI);
  caja(10.6, 15.0, YR - 0.5, 46.7, 6.7, 10.7, 'ladrillo', NAR);
  // acceso
  bloque(0, 0.5, 2.5, 2.5, 2.85, 0.6, 'concreto', OSC);
  lam(0, 0.6, 2.4, 0.1, 2.5, 0.2, 'vidrio', OSC);
}
