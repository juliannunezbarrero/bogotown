export const medidas = { ancho: 47.0, fondo: 23.9, alto: 60.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const P = [[44.5, 13.8], [47.0, 8.4], [42.8, 6.0], [42.0, 7.6], [38.5, 5.6], [39.0, 4.9], [31.4, 0.7], [30.4, 2.5], [29.7, 2.1], [28.1, 4.8], [26.9, 4.1], [22.0, 11.6], [20.0, 10.6], [19.9, 8.8], [12.8, 4.6], [12.3, 5.2], [9.1, 3.5], [9.9, 2.1], [6.1, 0.0], [5.4, 1.2], [4.7, 0.9], [2.7, 4.5], [2.1, 4.2], [0.0, 7.8], [2.2, 9.3], [0.5, 12.3], [1.2, 12.8], [0.9, 13.5], [5.5, 16.4], [7.1, 14.5], [10.1, 16.4], [8.9, 19.2], [14.9, 23.1], [15.5, 22.1], [18.5, 23.9], [22.3, 17.1], [27.7, 20.5], [30.9, 15.0], [33.2, 16.2], [33.2, 18.0], [38.1, 20.8], [40.8, 17.1], [42.8, 18.2], [45.1, 14.2]];
  const PIE = 0xb9b3a6, PIE2 = 0xa8a295, VID = 0x6b6455, OSC = 0x22262b, N = 19, H = 3, T = N * H, V = [0.48, -0.87];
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
  caja(9, 17, T, T + 3.2, 7, 15, 'concreto', PIE);
  caja(8.7, 17.3, T + 3.2, T + 3.6, 6.7, 15.3, 'liso', PIE2);
  caja(29, 37, T, T + 3.2, 7, 15, 'concreto', PIE);
  caja(28.7, 37.3, T + 3.2, T + 3.6, 6.7, 15.3, 'liso', PIE2);
}
