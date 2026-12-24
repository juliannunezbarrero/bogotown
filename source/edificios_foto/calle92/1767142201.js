export const medidas = { ancho: 18.5, fondo: 22.0, alto: 16.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 'ladrillo', C = 'concreto', M = 'metal', V = 'vidrio';
  const B = 0xa5623f, B2 = 0x8c4f35, G = 0x9a958a, N = 0x26231f, VI = 0x5b6b74, VO = 0x2c3438, VE = 0x1f6b55;
  const T = 4.2, R = 12.8, X = 16.95;
  const op = { vidrio: VI, marco: N };
  // [y0, y1] of the windows on the three upper floors
  const pisos = [[4.4, 6.2], [7.2, 9.05], [10.05, 11.9]];
  // concrete bands between those windows
  const bandas = [[6.2, 7.2], [9.05, 10.05], [11.9, 12.3]];

  // ---------- Main volumes ----------
  caja(3, 11.2, 0, T, 0.4, 3.9, L, B);
  caja(0.35, 3, 0, T, 3.6, 3.9, L, B);
  caja(0.35, 17.6, 0, T, 3.9, 21.8, L, B);
  caja(3, 11.2, T, R, 1.6, 3.9, L, B);
  caja(3, 17.6, T, R, 3.9, 21.2, L, B);
  caja(2.0, 3, T, 13.1, 7, 12.5, L, B);
  caja(1.2, 3, T, 12.5, 14, 21.2, L, B);
  caja(11.2, 16.7, T, R, 0.7, 3.9, L, B);

  // ---------- Main facade, left part ----------
  for (const [a, b] of [[3, 3.8], [5.0, 6.6], [8.4, 11.2]]) caja(a, b, T, 12.3, 1.1, 1.6, L, B);
  caja(3, 11.2, 12.3, 13.0, 1.1, 1.6, L, B);
  caja(3, 11.2, 13.0, 13.1, 1.06, 1.6, L, B2);
  for (const [a, b] of [[3.8, 5.0], [6.6, 8.4]]) {
    for (const [y0, y1] of pisos) ventana('frente', a + 0.03, b - 0.03, y0, y1, 1.6, { vidrio: VI, marco: N, nx: b - a > 1.5 ? 2 : 1 });
    for (const [y0, y1] of bandas) caja(a, b, y0, y1, 1.25, 1.6, C, G);
    caja(a, b, T, 4.4, 1.25, 1.6, C, G);
    baranda('frente', a, b, T, 1.17, { alto: 1.95, color: N, cada: 0.16 });
  }
  // stepped brick corbels next to the right bay
  caja(10.5, 11.2, T, 13.1, 0.85, 1.1, L, B);
  caja(10.73, 11.2, T, 13.2, 0.57, 0.85, L, B);
  caja(10.96, 11.2, 0, 13.35, 0.28, 0.57, L, B);

  // ground floor
  ventana('frente', 4.2, 8.8, 2.0, 3.6, 0.4, { vidrio: VO, marco: N, nx: 2, grosor: 0.1 });
  caja(4.1, 8.9, 1.88, 2.0, 0.32, 0.4, L, B2);
  ventana('frente', 10.0, 10.45, 2.0, 3.6, 0.4, { vidrio: VO, marco: N });
  caja(3, 10.96, 4.08, 4.26, 0.34, 0.5, L, B2);
  baranda('frente', 3.05, 10.9, 4.26, 0.42, { alto: 0.45, color: N, cada: 0.25 });

  // low left wing with its terrace
  ventana('frente', 0.8, 2.75, 2.0, 3.4, 3.6, { vidrio: VO, marco: N, nx: 2 });
  caja(0.35, 2.98, 1.75, 1.9, 3.52, 3.6, L, B2);
  baranda('frente', 0.4, 2.95, 1.9, 3.56, { alto: 1.2, color: N, cada: 0.18 });
  baranda('frente', 0.4, 2.95, T, 3.68, { alto: 1.0, color: N, cada: 0.2 });
  baranda('izq', 3.7, 21.7, T, 0.42, { alto: 1.0, color: N, cada: 0.25 });

  // ---------- Right bay ----------
  const P = 1.7;
  caja(11.2, 12.6, 0, 12.3, 0, 0.7, L, B);
  caja(15.9, X, 0, 12.3, 0, 0.8, L, B);
  caja(11.2, X, 12.3, 13.4, 0, 0.7, L, B);
  caja(11.2, X, 13.4, 13.5, -0.04, 0.7, L, B2);
  caja(12.6, 15.9, T, 5.1, 0, 0.7, L, B);
  ventana('frente', 12.63, 15.87, 5.1, 6.5, 0.7, { vidrio: VI, marco: N, nx: 2 });
  caja(12.6, 15.9, 6.5, 7.2, 0.15, 0.7, C, G);
  caja(12.6, 15.9, 7.2, 7.8, 0.1, 0.7, L, B);
  ventana('frente', 12.63, 15.87, 7.8, 9.15, 0.7, { vidrio: VO, marco: N, nx: 2 });
  caja(12.6, 15.9, 9.15, 10.15, 0.12, 0.7, C, G);
  ventana('frente', 12.63, 15.87, 10.15, 12.3, 0.7, { vidrio: VI, marco: N, nx: 1, grosor: 0.1 });

  // garage and concrete lintel
  caja(12.6, 15.9, 0, P, 0.4, 0.7, L, B);
  caja(12.6, 15.9, 1.2, P, -0.04, 0.4, C, G);
  pano('frente', 12.6, 15.9, 0, 1.2, 0.39, 'liso', 0x6b4128);
  for (let i = 0; i < 7; i++) {
    const d = 0.05 + i * 0.22, w = 0.04;
    const h = Math.min(1.18, 1.6 - d);
    cuad([14.25 + d, 0, 0.37], [14.25 + d + w, 0, 0.37], [14.25 + d + w, h, 0.37], [14.25 + d, h, 0.37], 'liso', 0x3c2417);
    cuad([14.25 - d - w, 0, 0.37], [14.25 - d, 0, 0.37], [14.25 - d, h, 0.37], [14.25 - d - w, h, 0.37], 'liso', 0x3c2417);
  }

  // entrance porch: raised floor, side steps, arch
  caja(11.2, 15.2, 0, P, 0.7, 3.9, L, B2);
  for (let i = 0; i < 7; i++) {
    const x0 = 15.2 + i * 0.25;
    caja(x0, x0 + 0.25, 0, P - 0.21 * (i + 1), 0.7, 3.9, L, i % 2 ? B2 : 0x7c4632);
  }
  const cx = 14.25, r = 1.65, ys = 2.5, n = 14;
  for (let i = 0; i < n; i++) {
    const a = Math.PI * (1 - i / n), b = Math.PI * (1 - (i + 1) / n);
    const xa = cx + r * Math.cos(a), ya = ys + r * Math.sin(a);
    const xb = cx + r * Math.cos(b), yb = ys + r * Math.sin(b);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, T, 0], [xa, T, 0], L, B);
    cuad([xa, ya, 0.7], [xb, yb, 0.7], [xb, T, 0.7], [xa, T, 0.7], L, B);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, yb, 0.7], [xa, ya, 0.7], L, B2);
  }
  baranda('frente', 12.6, 15.9, P, 0.2, { alto: 0.9, color: N, cada: 0.3 });
  // entrance door at the back of the porch
  ventana('frente', 12.2, 14.6, P, 3.9, 3.9, { vidrio: VO, marco: 0x4a2e1d, nx: 2, grosor: 0.1 });

  // right flank of the bay
  caja(16.7, X, T, 13.5, 3.3, 3.9, L, B);
  caja(16.7, X, 12.3, 13.5, 0.7, 3.3, L, B);
  caja(16.7, X, 3.75, 4.4, 0.8, 3.9, C, G);
  for (const [y0, y1] of pisos) ventana('der', 0.83, 3.27, y0, y1, 16.7, { vidrio: VI, marco: N, nx: 2 });
  for (const [y0, y1] of bandas) caja(16.7, X, y0, y1, 0.8, 3.3, C, G);
  caja(11.2, 11.5, R, 13.5, 0.7, 3.9, L, B);
  aviso('der', 0.08, 0.72, 4.5, 4.8, X + 0.02, 'Calle 92', { fondo: 0x1d3f73, tinta: 0xffffff });

  // ---------- Right side facade ----------
  caja(17.6, 18.0, 0, 13.1, 3.95, 6.6, L, B);
  caja(17.6, 18.1, 0, 13.1, 9.6, 9.85, L, B);
  caja(17.6, 18.2, 0, 13.1, 9.85, 10.1, L, B);
  caja(17.6, 18.3, 0, 13.1, 10.1, 13, L, B);
  caja(17.6, 18.0, 0, 13.1, 15, 17.5, L, B);
  caja(17.6, 18.0, 0, 13.1, 19.5, 21.2, L, B);
  for (const [a, b] of [[6.6, 9.6], [13, 15], [17.5, 19.5]]) {
    caja(17.6, 17.95, 12.3, 13.1, a, b, L, B);
    for (const [y0, y1] of pisos) ventana('der', a + 0.03, b - 0.03, y0, y1, 17.6, { vidrio: VI, marco: N, nx: 2 });
    for (const [y0, y1] of bandas) caja(17.6, 17.92, y0, y1, a, b, C, G);
    caja(17.6, 17.92, 3.6, 4.4, a, b, C, G);
    ventana('der', a + 0.03, b - 0.03, 1.8, 3.6, 17.6, { vidrio: VO, marco: N, nx: 2 });
    caja(17.6, 17.9, 0, 1.8, a, b, L, B);
    baranda('der', a, b, 1.8, 17.82, { alto: 1.75, color: N, cada: 0.16 });
  }
  for (const y of [2.6, 5.2, 8.0, 10.9]) ventana('der', 11.2, 11.8, y, y + 0.65, 18.3, { vidrio: VO, marco: N, saliente: 0.04 });

  // ---------- Left side facade ----------
  for (const [a, b, p] of [[3.9, 6.2, 3], [8.4, 10.9, 2], [16, 18.6, 1.2]]) {
    for (const [y0, y1] of pisos) ventana('izq', a, b, y0, y1, p, { vidrio: VI, marco: N, nx: 2 });
    for (const [y0, y1] of bandas) caja(p - 0.15, p, y0, y1, a, b, C, G);
  }
  // front-facing slits on the stepped volumes
  for (const [y0, y1] of pisos) {
    ventana('frente', 1.6, 2.6, y0, y1, 14, op);
    ventana('frente', 2.2, 2.8, y0 + 0.5, y1, 7, op);
  }

  // ---------- Back ----------
  rejilla(2, 17.2, 4.2, 12.6, 4, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.85, y1 - 0.25, 21.2, { vidrio: VI, marco: N, nx: 2 });
    caja(a0, a1, y0 + 0.1, y0 + 0.8, 21.2, 21.35, C, G);
  }, { margenX: 0.8, margenY: 0 });
  rejilla(1.5, 17.2, 1.4, 3.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 21.8, { vidrio: VO, marco: N, nx: 2 });
  }, { margenX: 0.9, margenY: 0 });

  // ---------- Roof ----------
  caja(3, 3.25, R, 13.1, 1.6, 21.2, L, B);
  caja(3.25, 17.6, R, 13.1, 20.95, 21.2, L, B);
  caja(17.35, 17.6, R, 13.1, 3.9, 20.95, L, B);
  techo(3.25, 17.35, 3.9, 20.95, R + 0.02, C, 0x8b8780);
  baranda('frente', 11.3, 16.9, 13.5, 0.2, { alto: 0.8, color: 0x7f9aa3, vidrio: 0x7fa6b5 });
  baranda('der', 0.25, 3.8, 13.5, 16.8, { alto: 0.8, color: 0x7f9aa3, vidrio: 0x7fa6b5 });

  // rooftop room, glazed front and green awning
  caja(4.5, 13.4, R, 15.1, 4.2, 14, L, B);
  caja(4.4, 13.5, 15.1, 15.25, 4.1, 14.1, C, G);
  caja(4.6, 13.3, R, 14.5, 2.4, 4.2, V, VI);
  ventana('frente', 4.6, 13.3, 13.0, 14.45, 2.4, { vidrio: VI, marco: 0x3d4a4c, nx: 7 });
  const na = 20, wa = 9.1 / na;
  for (let i = 0; i < na; i++) {
    const x0 = 4.4 + i * wa, x1 = x0 + wa, xm = (x0 + x1) / 2;
    const c = i % 2 ? VE : 0x2a7d64;
    cuad([x0, 14.55, 1.9], [xm, 14.68, 1.9], [xm, 15.25, 4.2], [x0, 15.15, 4.2], 'liso', c);
    cuad([xm, 14.68, 1.9], [x1, 14.55, 1.9], [x1, 15.15, 4.2], [xm, 15.25, 4.2], 'liso', c);
    cuad([x0, 14.38, 1.9], [x1, 14.38, 1.9], [x1, 14.55, 1.9], [x0, 14.55, 1.9], 'liso', c);
    cuad([x0, 14.55, 1.9], [x1, 14.55, 1.9], [xm, 14.68, 1.9], [xm, 14.68, 1.9], 'liso', c);
  }
  for (const x of [4.42, 7.4, 10.4, 13.4]) caja(x, x + 0.07, R, 14.6, 1.92, 1.99, M, 0x3d4a4c);
  ventana('izq', 6, 9, 13.3, 14.7, 4.5, { vidrio: VI, marco: N, nx: 2 });
  ventana('der', 7, 11, 13.3, 14.7, 13.4, { vidrio: VI, marco: N, nx: 3 });

  // chimney
  caja(14.0, 15.7, R, 16.55, 4.3, 5.6, L, B);
  caja(13.95, 15.75, 16.55, 16.7, 4.25, 5.65, L, B2);
  pano('frente', 14.5, 15.2, 16.1, 16.4, 4.28, 'liso', 0x1d1a18);
  pano('izq', 4.65, 5.25, 16.1, 16.4, 13.98, 'liso', 0x1d1a18);
  pano('der', 4.65, 5.25, 16.1, 16.4, 15.72, 'liso', 0x1d1a18);

  // stair and machine room at the back
  caja(7, 11, R, 15.0, 15.2, 19, L, B);
  caja(6.9, 11.1, 15.0, 15.15, 15.1, 19.1, C, G);
}
