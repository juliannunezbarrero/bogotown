export const medidas = { ancho: 26.2, fondo: 42.8, alto: 60.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const P = [[26.2, 18.2], [25.9, 9.3], [24.8, 9.3], [24.7, 5.4], [25.9, 5.4], [25.8, 0.4], [16.3, 0.0], [16.4, 2.4], [12.3, 2.5], [11.6, 3.2], [11.9, 8.6], [12.5, 8.5], [12.5, 9.5], [13.5, 9.4], [13.6, 12.0], [6.8, 12.3], [7.4, 19.1], [0.0, 19.5], [0.0, 30.0], [3.3, 30.4], [3.5, 33.7], [1.2, 34.6], [1.4, 39.8], [2.1, 39.7], [2.1, 40.5], [6.5, 40.5], [6.7, 42.8], [14.9, 42.0], [14.9, 41.0], [16.3, 41.0], [16.3, 36.5], [14.4, 36.5], [14.6, 24.6], [13.5, 24.6], [13.4, 22.0], [14.8, 21.8], [14.7, 20.8], [21.8, 20.2], [21.8, 19.2]];
  const PIE = 0xb9b3a6, PIE2 = 0xa8a295, VID = 0x6b6455, OSC = 0x22262b, N = 19, H = 3, T = N * H, V = [1, 0];
  // muros oblicuos: P es la planta (metros locales); d separa la lámina hacia afuera
  const n = P.length, area = P.reduce((t, p, i) => { const q = P[(i + 1) % n]; return t + p[0] * q[1] - q[0] * p[1]; }, 0), g = Math.sign(area);
  const lado = i => { const a = P[i], b = P[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; return { a, l, u, o: [u[1] * g, -u[0] * g] }; };
  const pt = (e, t, d) => [e.a[0] + e.u[0] * t + e.o[0] * d, e.a[1] + e.u[1] * t + e.o[1] * d];
  const lam = (e, t0, t1, y0, y1, d, m, c) => { const p = pt(e, t0, d), q = pt(e, t1, d); cuad([p[0], y0, p[1]], [p[0], y1, p[1]], [q[0], y1, q[1]], [q[0], y0, q[1]], m, c); };
  const tapa = (e, t0, t1, y, d, m, c) => { const p = pt(e, t0, 0), q = pt(e, t1, 0), r = pt(e, t1, d), s = pt(e, t0, d); cuad([p[0], y, p[1]], [q[0], y, q[1]], [r[0], y, r[1]], [s[0], y, s[1]], m, c); };
  const canto = (e, t, y0, y1, d, m, c) => { const p = pt(e, t, 0), q = pt(e, t, d); cuad([p[0], y0, p[1]], [p[0], y1, p[1]], [q[0], y1, q[1]], [q[0], y0, q[1]], m, c); };
  // cubierta de planta irregular, por recorte de orejas
  const cubierta = (y, m, c) => {
    const I = P.map((_, i) => i), cz = (a, b, p) => ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) * g;
    let tope = 400;
    while (I.length > 2 && tope--) for (let k = 0; k < I.length; k++) {
      const i = I[(k + I.length - 1) % I.length], j = I[k], h = I[(k + 1) % I.length], A = P[i], B = P[j], C = P[h];
      if (cz(A, B, C) <= 0 || I.some(v => v !== i && v !== j && v !== h && cz(A, B, P[v]) >= 0 && cz(B, C, P[v]) >= 0 && cz(C, A, P[v]) >= 0)) continue;
      cuad([A[0], y, A[1]], [B[0], y, B[1]], [C[0], y, C[1]], [C[0], y, C[1]], m, c); I.splice(k, 1); break;
    }
  };
  for (let i = 0; i < n; i++) {
    const e = lado(i), l = e.l, ancha = Math.abs(e.o[0] * V[0] + e.o[1] * V[1]) > 0.7;
    // tramo de cortina: vidrio corrido, antepecho oscuro por piso y parteluces
    const cortina = (a, b) => {
      lam(e, a, b, 0, T, 0, 'vidrio', VID);
      for (let k = 0; k < N; k++) lam(e, a, b, k ? k * H - 0.55 : 0, k * H + 0.8, 0.08, 'vidrio', OSC);
      lam(e, a, b, T - 0.5, T, 0.08, 'liso', OSC);
      const m = Math.round((b - a) / 2.6);
      for (let k = 1; k < m; k++) { const t = a + (b - a) * k / m; lam(e, t - 0.06, t + 0.06, 0, T, 0.14, 'metal', 0x3a3c3e); }
    };
    // pantalla de piedra clara, sobresale del vidrio y sube sobre la cubierta
    const pantalla = (a, b, d) => {
      lam(e, a, b, 0, T + 1.5, d, 'concreto', PIE);
      if (d > 0.1) { canto(e, a, 0, T + 1.5, d, 'concreto', PIE2); canto(e, b, 0, T + 1.5, d, 'concreto', PIE2); }
    };
    if (ancha && l > 2) {
      cortina(0, l);
      if (l > 5) pantalla(0, 0.55, 0.3);
      if (l > 8) pantalla(l * 0.55, l * 0.55 + 0.45, 0.3);
    } else if (!ancha && l > 6) {
      pantalla(0, l * 0.36, 0.02); cortina(l * 0.36, l * 0.66); pantalla(l * 0.66, l, 0.02);
    } else if (!ancha && l > 4) {
      pantalla(0, l * 0.45, 0.02); cortina(l * 0.45, l);
    } else if (!ancha && l > 2.2) {
      cortina(0, l);
    } else pantalla(0, l, 0);
  }
  cubierta(T, 'concreto', 0x8d8a82);
  caja(15, 22, T, T + 3.2, 8, 16, 'concreto', PIE);
  caja(14.7, 22.3, T + 3.2, T + 3.6, 7.7, 16.3, 'liso', PIE2);
  caja(4, 12, T, T + 3.2, 26, 34, 'concreto', PIE);
  caja(3.7, 12.3, T + 3.2, T + 3.6, 25.7, 34.3, 'liso', PIE2);
}
