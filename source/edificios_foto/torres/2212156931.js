export const medidas = { ancho: 21.0, fondo: 23.9, alto: 62.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // torre en H de ladrillo con franjas y cajas grises oscuras, trazada sobre el contorno del lote
  const VID = 0x66747c, LAD = 0x8c4b33, GRI = 0x4a4d51, OSC = 0x33363a;
  const N = 22, H = 2.65, Y0 = 0.6;
  const C = [[0.3, 0.2], [6.67, 0.49], [6.77, 2.26], [14.23, 2.36], [14.23, 0.49], [20.7, 0.2], [20.8, 11.02], [15.8, 11.61], [15.8, 9.34], [14.62, 9.34], [14.62, 11.31], [13.44, 11.41], [14.13, 15.05], [15.9, 15.05], [15.9, 14.06], [17.46, 14.06], [17.46, 14.95], [20.8, 14.85], [20.7, 23.7], [14.23, 23.31], [14.33, 21.54], [6.67, 21.54], [6.67, 22.91], [0.3, 23.7], [0.3, 15.05], [7.75, 14.06], [7.56, 11.31], [6.38, 11.41], [6.38, 9.25], [5.1, 9.34], [5.2, 11.61], [0.3, 11.11]];
  // un estilo por lado del contorno: e fachada, g patio con galería, n rincón gris, v angosto, - liso
  const S = 'e-e-eegn-n-e----nee-e-eegv-n-nne';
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
    const s = S[i], l = e.l, g = s === 'n' || (s === '-' && i % 2);
    lam(i, 0, l, 0, YR, 0, g ? 'liso' : 'ladrillo', g ? GRI : LAD);
    if (s === 'n') col(i, l / 2 - 0.5, l / 2 + 0.5, 'liso', GRI);
    if (s === 'v') col(i, l / 2 - 0.7, l / 2 + 0.7, 'liso', LAD);
    if (s === 'g') { col(i, 0.8, 2.2, 'liso', LAD); col(i, l - 2.6, l - 0.6, 'liso', GRI); }
    if (s === 'e') {
      // franja gris con ventanas hasta dos tercios de la altura, rematada por una caja
      const w = Math.min(2.2, l * 0.4), y = Y0 + (10 + i % 3 * 2) * H;
      col(i, l - w, l - 0.3, 'liso', GRI);
      bloque(i, l - w - 0.25, l - 0.05, y, y + 2 * H, 0.18, 'liso', GRI);
      lam(i, l - w + 0.15, l - 0.45, y + 0.9, y + H - 0.35, 0.26, 'vidrio', VID);
      lam(i, l - w + 0.15, l - 0.45, y + H + 0.9, y + 2 * H - 0.35, 0.26, 'vidrio', VID);
      const r = l - w - 0.3, k = r > 6 ? 3 : r > 2.8 ? 2 : 1;
      for (let j = 0; j < k; j++) col(i, r * (j + 0.5) / k - 0.55, r * (j + 0.5) / k + 0.55, 'liso', LAD);
    }
  });
  cubierta(YR - 0.5, 'concreto', GRI);
  caja(8.5, 12.5, YR - 0.5, 62.4, 11.4, 14.6, 'liso', GRI);
  // acceso
  bloque(4, 0.5, 2.5, 2.5, 2.85, 0.6, 'concreto', OSC);
  lam(4, 0.6, 2.4, 0.1, 2.5, 0.2, 'vidrio', OSC);
}
