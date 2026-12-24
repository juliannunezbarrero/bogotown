export const medidas = { ancho: 58.1, fondo: 23.0, alto: 46.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const P = [[0, 16.5], [1, 16.5], [1, 20.3], [4, 20.3], [4, 21.2], [14.7, 22.9], [19.5, 22.3], [19.5, 21.5], [25.4, 21.2], [25.5, 19.4], [32.6, 19.4], [32.7, 21.2], [38.6, 21.5], [38.6, 22.3], [43.4, 22.9], [54.1, 21.2], [54.1, 20.3], [57.1, 20.3], [57.1, 16.5], [58.1, 16.5], [58.1, 6.5], [57.1, 6.5], [57.1, 2.7], [54.1, 2.7], [54.1, 1.8], [43.4, 0.1], [38.6, 0.7], [38.6, 1.5], [32.7, 1.8], [32.6, 3.6], [25.5, 3.6], [25.4, 1.8], [19.5, 1.5], [19.5, 0.7], [14.7, 0.1], [4, 1.8], [4, 2.7], [1, 2.7], [1, 6.5], [0, 6.5]]; // planta simétrica, ajustada a la huella
  const LAD = 0x9a5535, LAD2 = 0x84462b, LOSA = 0x85867f, REJ = 0x8f979a, VID = 0x4b565e, BL = 0x59646b, N = 16, H = 2.65, T = N * H;
  const A0 = 23.0, L0 = 58.1, M = p => [p[1], p[0]]; // ancho y largo de la planta; M pasa (a lo ancho, a lo largo) a (x, z)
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
  for (let i = 0; i < n; i++) lam(lado(i), 0, lado(i).l, 0, T + 1.2, 0, 'ladrillo', LAD);
  cubierta(T, 'concreto', 0x8d8a82);
  const tramo = (p, q) => {
    const a = M(p), b = M(q), c = M([A0 / 2, L0 / 2]), l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], o = [u[1], -u[0]];
    const s = o[0] * ((a[0] + b[0]) / 2 - c[0]) + o[1] * ((a[1] + b[1]) / 2 - c[1]) > 0 ? 1 : -1;
    return { a, l, u, o: [o[0] * s, o[1] * s] };
  };
  // columna de balcones: puerta corrida de vidrio, losa y antepecho por piso
  const balcones = (e, t0, t1, d) => {
    lam(e, t0, t1, 0.4, T - 0.3, 0.08, 'vidrio', VID);
    for (let k = 1; k < N; k++) {
      lam(e, t0, t1, k * H - 0.2, k * H + 0.12, d, 'liso', LOSA);
      lam(e, t0, t1, k * H + 0.12, k * H + 1, d, 'vidrio', REJ);
      if (k < 14 || d > 0.6) tapa(e, t0, t1, k * H - 0.2, d, 'liso', LOSA); // más arriba no se distingue
    }
    lam(e, t0, t1, T - 0.3, T + 1.2, d, 'ladrillo', LAD); tapa(e, t0, t1, T - 0.3, d, 'liso', LOSA);
  };
  const machon = (e, t0, t1, d) => { lam(e, t0, t1, 0, T + 1.2, d, 'ladrillo', LAD2); canto(e, t0, 0, T + 1.2, d, 'ladrillo', LAD2); canto(e, t1, 0, T + 1.2, d, 'ladrillo', LAD2); };
  // columnas de ventanas: tira de vidrio por columna y franja de ladrillo por piso
  const ventanas = (e, cols, w, alto) => {
    cols.forEach(c => lam(e, c - w / 2, c + w / 2, 0.9, T - 0.4, 0.05, 'vidrio', BL));
    const a = Math.min(...cols) - w / 2 - 0.05, b = Math.max(...cols) + w / 2 + 0.05, m = (H - alto) / 2;
    for (let k = 0; k <= N; k++) lam(e, a, b, k ? k * H - m + 0.1 : 0, k < N ? k * H + m + 0.1 : T, 0.1, 'ladrillo', LAD);
    for (let k = 1; k < cols.length; k++) lam(e, cols[k - 1] + w / 2, cols[k] - w / 2, 0, T, 0.1, 'ladrillo', LAD);
  };
  // costados largos (las dos fachadas anchas son iguales y simétricas)
  for (const X of [x => x, x => A0 - x]) for (const Z of [z => z, z => L0 - z]) {
    const q = (a, b) => tramo([X(a[0]), Z(a[1])], [X(b[0]), Z(b[1])]);
    const A = q([21.2, 4], [22.9, 14.7]), B = q([22.9, 14.7], [22.3, 19.5]), C = q([21.5, 19.5], [21.2, 25.4]);
    ventanas(A, [1.3, 3.9], 1.1, 1.3);
    balcones(A, 5, A.l - 0.4, 0.5);
    machon(A, A.l - 0.4, A.l, 0.7);
    balcones(B, 0.3, 3.9, 0.5);
    ventanas(C, [1.6, 3.6], 1, 1.3);
  }
  for (const X of [x => x, x => A0 - x]) balcones(tramo([X(19.4), 25.5], [X(19.4), 32.6]), 1, 6.1, 1);
  // testeros: dos columnas de balcones, ventanitas al centro y una columna en cada extremo
  for (const Z of [z => z, z => L0 - z]) {
    const e = tramo([6.4, Z(0)], [16.5, Z(0)]);
    balcones(e, 0.2, 3.2, 0.45); balcones(e, 6.9, 9.9, 0.45);
    ventanas(e, [4.3, 5.8], 0.9, 0.7);
    for (const x of [2.6, 16.5]) ventanas(tramo([x, Z(1)], [x + 3.8, Z(1)]), [1.9], 1.1, 1.3);
  }
  // punto fijo, y primer piso
  const bloque = (a, b, y0, y1, c, d, m, k) => { const p = M([a, c]), q = M([b, d]); caja(p[0], q[0], y0, y1, p[1], q[1], m, k); };
  bloque(7, 16, T, T + 3.2, 24, 34, 'ladrillo', LAD);
  bloque(9, 14, T + 3.2, T + 4.2, 26, 32, 'liso', LOSA);
  ventana('frente', 26.2, 31.9, 0.2, 2.3, 3.6, { vidrio: VID, marco: 0x3a3c3e, nx: 4 });
  ventana('fondo', 26.2, 31.9, 0.2, 2.3, 19.45, { vidrio: VID, marco: 0x3a3c3e, nx: 4 });
}
