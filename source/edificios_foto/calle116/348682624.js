export const medidas = { ancho: 33.6, fondo: 29, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaea, W2 = 0xdfe1e2, DK = 0x34363b, FR = 0x6c7b8e, GL = 0x4a5260, GR = 0x9b9c9a, SOF = 0x55585d;
  const F = k => 1.2 + 2.75 * k;
  const SI = 0.9, HE = 2.3, BA = 0.45;
  const op = (nx, extra) => Object.assign({ vidrio: GL, marco: FR, nx: nx, ny: 1 }, extra || {});

  // roof slab finish + perimeter parapet
  function parapeto(x0, x1, z0, z1, y, h, c) {
    const t = 0.16, col = c || W;
    techo(x0 + 0.05, x1 - 0.05, z0 + 0.05, z1 - 0.05, y + 0.02, 'concreto', GR);
    caja(x0, x1, y, y + h, z0, z0 + t, 'liso', col);
    caja(x0, x1, y, y + h, z1 - t, z1, 'liso', col);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, 'liso', col);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, 'liso', col);
  }

  // stacked bay: projecting white bands with recessed strips of glass
  function bloque(x0, x1, z0, z1, n, o) {
    const d = 0.15, k0 = o.k0 || 0, bal = o.bal || [];
    for (let k = k0; k < n; k++) {
      const y = F(k), g = (k === 0 && o.g) ? o.g : 0;
      const hondo = bal.indexOf(k) >= 0;
      const e = hondo ? 1.3 : d;
      const zf = z0 + g + (o.f ? (g ? 0 : e) : 0);
      const xi = x0 + (o.i ? (g ? 0.1 : d) : 0);
      const xd = x1 - (o.d ? (g ? 0.1 : e) : 0);
      if (g) {
        caja(xi, xd, 0, F(1) - BA, zf, z1, 'liso', W);
        ventana('frente', x0 + 0.55, x1 - 0.5, y + 0.7, y + HE - 0.1, zf, op(3, { grosor: 0.1 }));
        continue;
      }
      const yb = k === 0 ? 0 : (k === k0 ? y : y - BA);
      const prevG = (k === 1 && o.g);
      caja(x0, x1, yb, y + SI, z0, z1, 'liso', W);
      if (prevG) pano('frente', x0, x1, yb, yb + 0.07, z0 - 0.01, 'liso', SOF);
      caja(xi, xd, y + SI, y + HE, zf, z1, 'liso', hondo ? 0x8b8e92 : W2);
      const ya = y + SI + 0.01, yt = y + HE - 0.01;
      if (o.f) ventana('frente', Math.max(o.f[0], xi + 0.03), Math.min(o.f[1], xd - 0.03), ya, yt, zf, op(o.f[2] || 2));
      if (o.d) ventana('der', Math.max(o.d[0], zf + 0.03), o.d[1], ya, yt, xd, op(o.d[2] || 2));
      if (o.i) ventana('izq', Math.max(o.i[0], zf + 0.03), o.i[1], ya, yt, xi, op(o.i[2] || 1));
    }
    caja(x0, x1, F(n) - BA, F(n), z0, z1, 'liso', W);
    parapeto(x0, x1, z0, z1, F(n), o.p || 0.9);
  }

  // vertical column of black panels alternating with windows, on a front wall
  function columna(a0, a1, z, n, ini) {
    for (let k = ini; k <= n; k++) {
      const top = k === n ? F(k) + 0.7 : F(k) + SI;
      caja(a0 - 0.08, a1 + 0.08, k === 0 ? F(0) - 0.1 : F(k) - BA, top, z - 0.14, z + 0.05, 'liso', DK);
      if (k < n) ventana('frente', a0, a1, F(k) + SI + 0.02, F(k) + HE - 0.02, z, op(2));
    }
  }

  // ---------- LEFT: low annex and rear volume ----------
  caja(0.15, 3.0, 0, 4.4, 2.4, 13.2, 'liso', W);
  parapeto(0.15, 3.0, 2.4, 13.2, 4.4, 0.35);
  caja(0.85, 2.55, 0.9, 1.9, 2.26, 2.45, 'liso', DK);
  ventana('frente', 0.95, 2.45, 1.95, 3.35, 2.4, op(2));
  caja(0.85, 2.55, 3.4, 4.65, 2.26, 2.45, 'liso', DK);
  caja(0.3, 3.0, 0, F(4), 13, 26, 'liso', W);
  parapeto(0.3, 3.0, 13, 26, F(4), 0.9);
  columna(0.8, 2.3, 13, 4, 1);

  // ---------- LEFT WING ----------
  caja(2.9, 12.9, 0, F(4), 2.6, 26, 'liso', W);
  parapeto(2.9, 12.9, 2.6, 26, F(4), 0.9);
  caja(2.9, 6.2, 0, F(4) + 0.9, 1.4, 2.9, 'liso', W);
  columna(4.05, 5.65, 1.4, 4, 0);
  bloque(6.1, 10.4, 0.6, 6, 3, { f: [6.25, 10.25, 3], d: [0.8, 2.0, 1] });
  ventana('frente', 6.6, 9.6, F(3) + 1.0, F(3) + HE, 2.6, op(3));
  bloque(10, 13, 2.1, 9, 4, { f: [10.55, 12.85, 2], d: [2.3, 6.4, 3], bal: [2] });
  // small windows of the blank left wall
  for (let k = 1; k < 4; k++) {
    ventana('izq', 5.0, 5.9, F(k) + 1.25, F(k) + 2.05, 2.9, op(2));
    ventana('izq', 7.2, 8.1, F(k) + 1.25, F(k) + 2.05, 2.9, op(2));
  }
  // set-back fifth floor
  caja(3.9, 12.4, F(4), F(5), 4.8, 25, 'liso', W);
  parapeto(3.9, 12.4, 4.8, 25, F(5), 0.5);
  ventana('frente', 5.0, 6.4, F(4) + 1.0, F(4) + 2.2, 4.8, op(1));
  ventana('frente', 7.0, 11.0, F(4) + 1.0, F(4) + 2.2, 4.8, op(4));
  caja(12.35, 12.52, F(4) + 1.5, F(4) + 2.75, 5.6, 7.0, 'liso', DK);
  ventana('der', 5.7, 6.9, F(4) + 0.75, F(4) + 1.48, 12.4, op(1));
  // chimneys
  [[6.6, 7.6, 7, 7.9], [10.9, 11.9, 9, 9.9]].forEach(c => {
    caja(c[0], c[1], F(5), F(5) + 1.3, c[2], c[3], 'liso', W2);
    caja(c[0] - 0.1, c[1] + 0.1, F(5) + 1.3, F(5) + 1.45, c[2] - 0.1, c[3] + 0.1, 'metal', DK);
  });

  // ---------- ENTRANCE COURT ----------
  caja(12.5, 18.1, 0, F(5), 9, 21, 'liso', W);
  parapeto(12.5, 18.1, 9, 21, F(5), 0.5);
  caja(12.7, 15, 0, F(5) - 0.6, 7.5, 9.2, 'liso', W);
  columna(13.4, 14.6, 7.5, 4, 0);
  for (let k = 1; k < 5; k++) ventana('frente', 15.5, 17.2, F(k) + SI, F(k) + HE, 9, op(2));
  // court terrace, steps and rails
  caja(12.8, 17.7, 0, 1.2, 2.4, 9.1, 'concreto', 0xb3aca3);
  for (let s = 0; s < 6; s++)
    caja(13.1, 17.4, 0, 0.2 * (s + 1) - 0.01, 0.3 + 0.35 * s, 2.45, 'concreto', s % 2 ? 0x968a80 : 0x8b8077);
  baranda('izq', 2.5, 5.2, 1.2, 13.3, { alto: 0.9, color: 0x222326, cada: 0.6 });
  baranda('der', 2.5, 5.2, 1.2, 17.2, { alto: 0.9, color: 0x222326, cada: 0.6 });
  // entrance door
  ventana('frente', 15.2, 17.5, 1.22, 3.5, 9, op(3, { marco: 0x3b4048, grosor: 0.09 }));
  caja(15, 17.9, 3.6, 3.85, 7.6, 9.05, 'liso', W);

  // ---------- RIGHT WING CORE ----------
  caja(17.8, 30.5, 0, F(4), 5, 28, 'liso', W);
  parapeto(17.8, 30.5, 5, 28, F(4), 0.9);

  // front bays, stepping back toward the corner
  bloque(17.5, 21.8, 1.6, 6, 3, { f: [17.7, 21.45, 2], i: [1.8, 3.1, 1] });
  bloque(18.1, 21.8, 3.0, 6, 4, { k0: 3, f: [18.5, 21.4, 3] });
  bloque(21.5, 26.4, 0.1, 7, 4, { g: 0.7, f: [21.7, 26.2, 3], i: [0.3, 1.4, 1], d: [0.3, 1.4, 1], p: 1.2 });
  bloque(26, 28.3, 1.5, 7, 3, { f: [26.5, 28.1, 2], bal: [1] });
  bloque(28, 30.6, 3.0, 9, 4, { f: [28.35, 30.4, 2], bal: [2] });
  bloque(30.3, 32.4, 4.8, 11, 3, { f: [30.7, 32.2, 2], d: [5.0, 6.9, 1], bal: [1] });

  // side street facade: alternating bays and recessed balconies
  bloque(29, 33.3, 7, 11.5, 3, { f: [32.45, 33.1, 1], d: [7.2, 11.25, 3] });
  bloque(29, 32.2, 11.1, 14.5, 4, { d: [11.7, 13.9, 2], bal: [1, 2] });
  bloque(29, 33.4, 14, 19.5, 4, { d: [14.3, 19.2, 3] });
  bloque(29, 32.4, 19.1, 23, 4, { d: [19.7, 22.5, 2], bal: [1, 3] });
  bloque(29, 33.2, 22.7, 27.8, 3, { d: [23.0, 27.5, 3] });
  ventana('der', 9.4, 10.8, F(3) + 1.0, F(3) + HE, 30.5, op(1));
  ventana('der', 23.6, 27.2, F(3) + 1.0, F(3) + HE, 30.5, op(3));

  // set-back fifth floor
  caja(18.6, 29.5, F(4), F(5), 6.8, 26.5, 'liso', W);
  parapeto(18.6, 29.5, 6.8, 26.5, F(5), 0.6);
  ventana('frente', 19.2, 21.6, F(4) + 0.95, F(4) + HE, 6.8, op(2));
  ventana('frente', 22.5, 25.2, F(4) + 0.95, F(4) + HE, 6.8, op(2));
  ventana('frente', 26.2, 28.8, F(4) + 0.95, F(4) + HE, 6.8, op(2));
  [[7.8, 10.6], [12, 14.2], [15.4, 18.6], [20, 22], [23.4, 25.8]].forEach(r =>
    ventana('der', r[0], r[1], F(4) + 0.95, F(4) + HE, 29.5, op(2)));

  // stepped rooftop volumes
  caja(20.5, 27.6, F(5), F(5) + 2.0, 11, 20, 'liso', W);
  parapeto(20.5, 27.6, 11, 20, F(5) + 2.0, 0.35);
  ventana('der', 12.4, 14.2, F(5) + 0.8, F(5) + 1.7, 27.6, op(2));
  ventana('der', 16.5, 18.2, F(5) + 0.8, F(5) + 1.7, 27.6, op(2));
  ventana('frente', 22.5, 25.5, F(5) + 0.8, F(5) + 1.7, 11, op(3));
  caja(21.4, 22.5, F(5) + 2.0, F(5) + 3.0, 13, 14, 'liso', W2);
  caja(21.3, 22.6, F(5) + 3.0, F(5) + 3.15, 12.9, 14.1, 'metal', DK);

  // dark base line on the exposed front plinths
  [[2.95, 6.1, 1.4], [6.1, 10.4, 0.6], [17.5, 21.5, 1.6], [21.6, 26.3, 0.8], [26.4, 28.3, 1.5], [28.3, 30.6, 3.0], [30.6, 32.4, 4.8]].forEach(b =>
    caja(b[0], b[1], 1.02, 1.12, b[2] - 0.05, b[2] + 0.05, 'liso', SOF));

  // ---------- BACK ----------
  rejilla(18.4, 30.2, F(0), F(4), 4, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.6, a1 - 0.6, y0 + 0.95, y0 + HE, 28, op(2));
  });
  rejilla(3.4, 12.6, F(0), F(4), 3, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.6, a1 - 0.6, y0 + 0.95, y0 + HE, 26, op(2));
  });
  for (let k = 0; k < 5; k++) ventana('fondo', 14.2, 16.6, F(k) + 0.95, F(k) + HE, 21, op(2));
  ventana('fondo', 20.5, 23.5, F(4) + 0.95, F(4) + HE, 26.5, op(2));
  ventana('fondo', 24.8, 27.8, F(4) + 0.95, F(4) + HE, 26.5, op(2));
  ventana('fondo', 5.5, 10.5, F(4) + 0.95, F(4) + HE, 25, op(3));
}
