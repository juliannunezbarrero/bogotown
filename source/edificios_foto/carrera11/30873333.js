export const medidas = { ancho: 25.6, fondo: 16.9, alto: 20.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xc4bfb6, CON2 = 0xb4b0a8, BLANCO = 0xd0cfca, OSC = 0x24282b, MARCO = 0x3b4144;
  const V = 0x3c4a52, V2 = 0x5b6f7d, VC = 0xa3b8c8, ROOF = 0x8b8984;
  const F = [0, 2.9, 6.1, 9.1, 12.1, 16.1];
  const B = 16.8; // back wall

  // glass curtain wall between two plan points (left to right seen from outside)
  function muro(a, b, ys, n, col) {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const P = (s, y, o) => [a[0] + ux * s + nx * o, y, a[1] + uz * s + nz * o];
    const y0 = ys[0], y1 = ys[ys.length - 1], w = 0.035;
    for (let j = 0; j < ys.length - 1; j++) for (let i = 0; i < n; i++) {
      const s0 = L * i / n, s1 = L * (i + 1) / n;
      cuad(P(s0, ys[j], 0), P(s1, ys[j], 0), P(s1, ys[j + 1], 0), P(s0, ys[j + 1], 0), 'vidrio', col);
    }
    for (let i = 0; i <= n; i++) {
      const s = Math.min(L - w, Math.max(w, L * i / n));
      cuad(P(s - w, y0, 0.03), P(s + w, y0, 0.03), P(s + w, y1, 0.03), P(s - w, y1, 0.03), 'metal', MARCO);
    }
    for (let j = 0; j < ys.length; j++) {
      const y = Math.min(y1 - w, Math.max(y0 + w, ys[j]));
      cuad(P(0, y - w, 0.035), P(L, y - w, 0.035), P(L, y + w, 0.035), P(0, y + w, 0.035), 'metal', MARCO);
    }
  }
  const h4 = (a, b, c, d, y, m, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], m, col);

  // ---------- main masses ----------
  caja(5, 21, 0, F[1], 1.8, B, 'liso', CON2);
  caja(5, 21, F[1], F[5], 1.8, B, 'concreto', BLANCO);
  caja(18.6, 21, F[1], F[5], 0.8, 1.8, 'concreto', BLANCO);
  caja(20.7, 21, 0, F[1], 0.8, 1.8, 'concreto', BLANCO);
  techo(5, 21, 1.8, B, F[5] + 0.02, 'concreto', ROOF);
  // low rear wing on the right
  caja(21, 25.6, 0, 3.2, 11.3, B, 'liso', 0x4a4946);
  techo(21, 25.6, 11.3, B, 3.22, 'concreto', ROOF);
  pano('frente', 21.3, 25.3, 0.2, 2.7, 11.27, 'liso', 0x2f2d2b);
  ventana('frente', 22.2, 24.4, 0.3, 2.5, 11.25, { vidrio: V, marco: MARCO, nx: 2 });

  // ---------- main facade: glass bands, each one projecting over the one below ----------
  const XR = 18.6;
  const bandas = [
    { x: 9.4, y0: F[1], y1: F[2], z: 0.1, n: 9 },
    { x: 8.1, y0: F[2], y1: F[3], z: 0.1, n: 10 },
    { x: 7.5, y0: F[3], y1: F[4], z: -0.6, n: 11 },
    { x: 7.0, y0: F[4], y1: F[5], z: -1.3, n: 11 }
  ];
  bandas.forEach((b, k) => {
    caja(b.x, XR, b.y0, b.y1, b.z, 2.0, 'liso', OSC);
    const filas = k === 3 ? [[b.y0 + 0.15, 14.85], [14.85, b.y1]] : [[b.y0 + (k === 2 ? 0.15 : 0), b.y1]];
    for (const f of filas) {
      ventana('frente', b.x, XR, f[0], f[1], b.z, { vidrio: k === 3 ? V2 : V, marco: MARCO, nx: b.n, ny: 1, grosor: 0.06, saliente: 0.05 });
      ventana('izq', b.z + 0.02, 1.75, f[0], f[1], b.x, { vidrio: k === 3 ? VC : V2, marco: MARCO, nx: k > 1 ? 2 : 1, grosor: 0.06, saliente: 0.05 });
      if (k > 1) ventana('der', b.z + 0.02, 0.75, f[0], f[1], XR, { vidrio: V2, marco: MARCO, nx: 1, grosor: 0.06, saliente: 0.05 });
    }
    if (k > 1) caja(b.x - 0.06, XR + 0.06, b.y0 - 0.04, b.y0 + 0.16, b.z - 0.08, 1.8, 'metal', 0x2b2e30);
    techo(b.x, XR, b.z, 2.0, b.y1 + 0.02, 'concreto', ROOF);
  });
  // folded, set back glass strip at the right end
  const ysR = [F[1], F[2], F[3], F[4], 14.85, F[5]];
  muro([XR, 0.1], [19.3, 0.76], ysR, 1, VC);
  for (const y of [F[1], F[5]]) h4([XR, 0.1], [18.95, 0.43], [19.3, 0.8], [XR, 0.8], y, 'metal', MARCO);
  for (let j = 0; j < 5; j++)
    ventana('frente', 19.3, 20.75, ysR[j], ysR[j + 1], 0.8, { vidrio: V, marco: MARCO, nx: 2, grosor: 0.06, saliente: 0.05 });
  caja(20.75, 21, F[1], F[5] + 0.15, 0.7, 0.8, 'metal', 0x33373a);

  // ---------- ground floor, main street ----------
  caja(9.4, 20.7, 2.5, F[1], 1.0, 1.8, 'liso', 0x35513f);
  caja(9.4, 20.7, 2.42, 2.55, 0.94, 1.8, 'metal', 0xc9a63a);
  caja(9.4, 20.7, 0, 0.12, 1.5, 1.8, 'concreto', 0x77736c);
  const tiendas = [[9.6, 11.9, 3], [12.1, 14.2, 2], [14.4, 17.2, 3], [17.4, 20.5, 4]];
  tiendas.forEach((t, i) => {
    ventana('frente', t[0], t[1], 0.12, 2.42, 1.78, { vidrio: i === 2 ? 0x6b5a45 : V, marco: 0x2a2c2d, nx: t[2], ny: i === 1 ? 1 : 2 });
  });
  for (const x of [12.0, 14.3, 17.3]) caja(x - 0.12, x + 0.12, 0, 2.6, 1.45, 1.8, 'concreto', CON2);
  // blank concrete wall between the tower and the shops
  caja(6.6, 9.4, 0, F[2], 1.5, 1.8, 'concreto', CON);
  aviso('frente', 7.4, 8.8, 1.1, 2.1, 1.46, 'CRA 11', { fondo: 0x3a3d40, tinta: 0xe8e6e0 });

  // ---------- cylindrical corner tower ----------
  const cx = 4.7, cz = 4.0, R = 3.7, HT = 19.85;
  const C = (t, r, y) => [cx - r * Math.sin(t), y, cz - r * Math.cos(t)];
  const ts = 0.44, hs = 0.055, N = 44;
  const t0 = ts + hs, dt = (2 * Math.PI - 2 * hs) / N;
  for (let i = 0; i < N; i++) {
    const a = t0 + i * dt, b = a + dt;
    cuad(C(b, R, 0), C(a, R, 0), C(a, R, HT), C(b, R, HT), 'concreto', CON);
  }
  // vertical glazed slot
  const ri = R - 0.16;
  cuad(C(ts + hs, R, 0), C(ts + hs, ri, 0), C(ts + hs, ri, HT), C(ts + hs, R, HT), 'concreto', CON2);
  cuad(C(ts - hs, R, 0), C(ts - hs, ri, 0), C(ts - hs, ri, HT), C(ts - hs, R, HT), 'concreto', CON2);
  for (let j = 0; j < 9; j++) {
    const y0 = HT * j / 9, y1 = HT * (j + 1) / 9;
    cuad(C(ts + hs, ri, y0), C(ts - hs, ri, y0), C(ts - hs, ri, y1), C(ts + hs, ri, y1), 'vidrio', j % 3 === 1 ? V : V2);
    cuad(C(ts + hs, ri + 0.04, y0), C(ts - hs, ri + 0.04, y0), C(ts - hs, ri + 0.04, y0 + 0.1), C(ts + hs, ri + 0.04, y0 + 0.1), 'metal', MARCO);
  }
  // thin dark rim and roof disc
  const RR = 3.84, M = 44, d2 = 2 * Math.PI / M;
  for (let i = 0; i < M; i++) {
    const a = i * d2, b = a + d2;
    cuad(C(b, RR, HT - 0.05), C(a, RR, HT - 0.05), C(a, RR, 20.08), C(b, RR, 20.08), 'metal', 0x55585a);
    cuad(C(b, R - 0.05, HT - 0.05), C(a, R - 0.05, HT - 0.05), C(a, RR, HT - 0.05), C(b, RR, HT - 0.05), 'metal', 0x45484a);
    if (i % 2 === 0) cuad([cx, 20.08, cz], C(a, RR, 20.08), C(b, RR, 20.08), C(b + d2, RR, 20.08), 'concreto', ROOF);
  }

  // ---------- lettering that follows the curve: "edificio 9 e mil 11" ----------
  const L = {
    '9': [0.6, [[0.5, 0.45], [0.08, 0.45], [0.08, 1], [0.5, 1], [0.5, 0.35], [0.2, 0]]],
    '@': [0.75, [[0.15, 0.32], [0.55, 0.38], [0.5, 0.68], [0.15, 0.68], [0, 0.35], [0.15, 0], [0.6, 0.05]]],
    'm': [0.85, [[0, 0], [0.08, 0.6], [0.36, 0.6], [0.34, 0]], [[0.36, 0.6], [0.7, 0.6], [0.66, 0]]],
    'i': [0.25, [[0, 0], [0.06, 0.6]], [[0.08, 0.78], [0.1, 0.92]]],
    'l': [0.4, [[0.12, 1.1], [0, 0], [0.22, 0]]],
    '1': [0.42, [[0, 0.8], [0.2, 1], [0.2, 0]]],
    'e': [0.65, [[0.05, 0.32], [0.45, 0.32], [0.45, 0.62], [0.05, 0.62], [0.05, 0], [0.45, 0]]],
    'd': [0.65, [[0.45, 1], [0.45, 0], [0.05, 0], [0.05, 0.6], [0.45, 0.6]]],
    'f': [0.5, [[0.4, 1], [0.18, 1], [0.18, 0]], [[0, 0.6], [0.38, 0.6]]],
    'c': [0.6, [[0.45, 0.6], [0.05, 0.6], [0.05, 0], [0.45, 0]]],
    'o': [0.6, [[0.05, 0], [0.45, 0], [0.45, 0.6], [0.05, 0.6], [0.05, 0]]]
  };
  function letras(txt, s0, y0, e, g) {
    let s = s0;
    const tc = 1.05;
    for (const ch of txt) {
      const l = L[ch];
      for (let k = 1; k < l.length; k++) for (let i = 0; i < l[k].length - 1; i++) {
        const p = l[k][i], q = l[k][i + 1];
        let ax = s + p[0] * e, ay = y0 + p[1] * e, bx = s + q[0] * e, by = y0 + q[1] * e;
        const len = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / len, uy = (by - ay) / len;
        ax -= ux * g; ay -= uy * g; bx += ux * g; by += uy * g;
        const T = (x, y) => C(tc - x / R, R + 0.035, y);
        cuad(T(ax - uy * g, ay + ux * g), T(ax + uy * g, ay - ux * g), T(bx + uy * g, by - ux * g), T(bx - uy * g, by + ux * g), 'liso', 0x1c1c1c);
      }
      s += l[0] * e;
    }
  }
  letras('9@mil11', -1.4, 3.2, 0.76, 0.05);
  letras('edificio', -0.85, 4.2, 0.34, 0.018);

  // ---------- left (side street) wing ----------
  caja(0.8, 5, 0, F[1], 11.3, B, 'liso', 0xd6d4ce);
  caja(0.1, 5, F[1], 15.6, 11.2, B, 'liso', OSC);
  techo(0.1, 5, 11.2, B, 15.62, 'concreto', ROOF);
  const ysL = [F[1], F[2], F[3], F[4], 14.4, 15.6];
  for (let j = 0; j < 5; j++)
    ventana('izq', 11.2, B, ysL[j], ysL[j + 1], 0.1, { vidrio: j === 4 ? V2 : V, marco: MARCO, nx: 6, grosor: 0.06, saliente: 0.05 });
  // folds
  const p0 = [0.1, 11.2], p1 = [0.9, 10.35], p2 = [2.6, 10.4], p3 = [2.1, 9.3], p4 = [2.0, 6.6];
  muro(p0, p1, ysL, 1, VC);
  muro(p1, p2, ysL, 2, V);
  h4(p0, p1, p2, [3.2, 11.3], F[1], 'liso', 0x8d8a84);
  h4(p0, p1, p2, [3.2, 11.3], 15.6, 'concreto', ROOF);
  // core behind the tall bay
  caja(3.2, 7.5, 0, 17.2, 6.0, 11.3, 'liso', CON2);
  techo(3.2, 7.5, 6.0, 11.3, 17.22, 'concreto', ROOF);
  // tall bay beside the tower, overhanging a two-storey recess
  const ysB = [F[2], F[3], F[4], 15.6, 17.2];
  muro(p2, p3, ysB, 2, V);
  muro(p3, p4, ysB, 1, VC);
  for (const y of [F[2], 17.2]) {
    h4(p2, p3, p4, [3.2, 6.6], y, 'liso', y > 10 ? ROOF : 0x6e6d69);
    h4(p2, [3.2, 6.6], [3.2, 9], [3.2, 11.3], y, 'liso', y > 10 ? ROOF : 0x6e6d69);
  }
  cuad([2.6, 15.6, 10.4], [3.2, 15.6, 11.3], [3.2, 17.2, 11.3], [2.6, 17.2, 10.4], 'metal', 0x6b7074);
  cuad([2.6, F[1], 10.4], [3.2, F[1], 11.3], [3.2, F[2], 11.3], [2.6, F[2], 10.4], 'metal', MARCO);
  // recessed glazing and shop under the bay
  ventana('izq', 7.2, 11.2, 3.1, 6.0, 3.2, { vidrio: V, marco: MARCO, nx: 4 });
  ventana('izq', 7.2, 11.2, 0.15, 2.5, 3.2, { vidrio: V, marco: 0x2f6b50, nx: 4, ny: 2 });
  caja(3.0, 3.2, 2.55, 3.05, 7.2, 11.3, 'liso', 0x2f7a58);
  // side street ground floor
  ventana('frente', 1.0, 3.0, 0.1, 2.6, 11.3, { vidrio: V, marco: MARCO, nx: 2 });
  ventana('izq', 11.6, 13.2, 0.05, 2.5, 0.8, { vidrio: V, marco: 0x4a3a30, nx: 2 });
  ventana('izq', 14.0, 16.2, 1.6, 2.5, 0.8, { vidrio: V, marco: MARCO, nx: 3 });

  // ---------- right side wall ----------
  for (let f = 1; f < 5; f++) {
    const y0 = F[f] + 1.0, y1 = F[f] + 2.5;
    for (const w of [[2.2, 5.0, 3], [5.9, 7.9, 2], [8.8, 10.8, 2], [12.4, 15.4, 3]])
      ventana('der', w[0], w[1], y0, y1, 21, { vidrio: V2, marco: 0x55595b, nx: w[2] });
    pano('der', 0.8, B, F[f] - 0.04, F[f] + 0.04, 21.02, 'liso', 0xa9a7a1);
  }
  ventana('der', 3.0, 5.2, 0.9, 2.3, 21, { vidrio: V, marco: MARCO, nx: 4 });
  pano('der', 7.2, 8.3, 0, 2.2, 21.03, 'metal', 0x6a6d6e);

  // ---------- back ----------
  for (let f = 1; f < 5; f++)
    rejilla(0.8, 20.4, F[f] + 1.0, F[f] + 2.6, 7, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, B, { vidrio: V, marco: MARCO, nx: 2 });
    }, { margenX: 0.35, margenY: 0 });
  pano('fondo', 3, 4.2, 0, 2.2, B + 0.03, 'metal', 0x5c5f60);

  // ---------- roof ----------
  // parapets
  caja(20.8, 21, F[5], F[5] + 0.35, 0.8, B, 'concreto', BLANCO);
  caja(5, 21, F[5], F[5] + 0.35, B - 0.2, B, 'concreto', BLANCO);
  caja(0.1, 5, 15.6, 15.9, B - 0.2, B, 'concreto', BLANCO);
  // set back glazed rooftop strip
  caja(8.4, 17.4, F[5], 17.2, 2.4, 10.5, 'liso', 0x8f9496);
  techo(8.4, 17.4, 2.4, 10.5, 17.22, 'concreto', ROOF);
  ventana('frente', 8.4, 12.7, F[5] + 0.1, 17.2, 2.4, { vidrio: VC, marco: MARCO, nx: 5 });
  ventana('frente', 13.3, 17.4, F[5] + 0.1, 17.2, 2.4, { vidrio: VC, marco: MARCO, nx: 5 });
  ventana('der', 2.4, 10.5, F[5] + 0.1, 17.2, 17.4, { vidrio: V2, marco: MARCO, nx: 8 });
  // left wing rooftop strip
  caja(1.2, 5, 15.6, 16.7, 12.0, 16.0, 'liso', 0x8f9496);
  techo(1.2, 5, 12.0, 16.0, 16.72, 'concreto', ROOF);
  ventana('izq', 12.0, 16.0, 15.7, 16.7, 1.2, { vidrio: V2, marco: MARCO, nx: 5 });
  // antennas
  const antena = (x, z, y, h) => {
    caja(x - 0.04, x + 0.04, y, y + h, z - 0.04, z + 0.04, 'metal', 0x8a8d8f);
    caja(x - 0.14, x + 0.14, y + h * 0.45, y + h * 0.95, z - 0.12, z - 0.03, 'liso', 0xc9cbcb);
  };
  caja(12.5, 13.5, 17.2, 17.8, 3.2, 4.0, 'metal', 0xa5a8a9);
  antena(12.7, 3.6, 17.8, 1.6);
  antena(13.3, 3.6, 17.8, 2.0);
  antena(14.0, 4.0, 17.2, 1.7);
  antena(2.0, 12.6, 16.7, 2.0);
  antena(2.6, 12.9, 16.7, 2.3);
  antena(3.2, 12.6, 16.7, 1.9);
  caja(9.0, 9.05, 17.2, 19.6, 4.0, 4.05, 'metal', 0x8a8d8f);
}
