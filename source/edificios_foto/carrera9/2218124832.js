export const medidas = { ancho: 44.4, fondo: 31.6, alto: 46.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb87a50, BR2 = 0xa96b45, CO = 0xa8a196, SL = 0xb0a99d, ST = 0xc2b396;
  const FR = 0x8d8b84, RAIL = 0x77736b, DK = 0x24262c;
  const N = 15, H = 2.6, Y0 = 4.7, YB = 3.0, T = Y0 + N * H;
  const GL = [0xc9cfd0, 0x8796a1, 0xb4bfc4, 0x5f6d78, 0xd6d6d0];
  const fy = i => Y0 + i * H;
  const tone = (i, k) => GL[(i * 7 + k * 3 + ((i * k) % 4)) % 5];

  // plane p moved outwards by o
  const off = (c, p, o) => (c === 'frente' || c === 'izq') ? p - o : p + o;
  const P = (c, a, y, p, o) => (c === 'frente' || c === 'fondo') ? [a, y, off(c, p, o)] : [off(c, p, o), y, a];
  const B = (c, p, a0, a1, y0, y1, o, m, col) => {
    const q = off(c, p, o), lo = Math.min(p, q), hi = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, lo, hi, m, col);
    else caja(lo, hi, y0, y1, a0, a1, m, col);
  };
  // light window: frame panel plus glass panes
  const vent = (c, a0, a1, y0, y1, p, n, col) => {
    pano(c, a0, a1, y0, y1, off(c, p, 0.03), 'metal', FR);
    const g = 0.06, w = (a1 - a0 - g) / n;
    for (let k = 0; k < n; k++)
      pano(c, a0 + g + k * w, a0 + (k + 1) * w, y0 + g, y1 - g, off(c, p, 0.05), 'vidrio', col);
  };
  const rail = (A, C, y, h) => cuad([A[0], y, A[2]], [C[0], y, C[2]], [C[0], y + h, C[2]], [A[0], y + h, A[2]], 'metal', RAIL);

  // column of balconies; doors = [[a0, a1, panes], ...]
  const balcones = (c, p, a0, a1, o, doors, k) => {
    for (let i = 0; i < N; i++) {
      const y = fy(i), yb = i === 0 ? YB : y - 0.34;
      B(c, p, a0, a1, yb, y, o, 'concreto', SL);
      cuad(P(c, a0, yb, p, 0), P(c, a1, yb, p, 0), P(c, a1, yb, p, o), P(c, a0, yb, p, o), 'concreto', 0x89847b);
      const e = o - 0.06, l = a0 + 0.06, r = a1 - 0.06;
      const L = P(c, l, 0, p, e), R = P(c, r, 0, p, e), L0 = P(c, l, 0, p, 0), R0 = P(c, r, 0, p, 0);
      for (let j = 0; j < 4; j++) rail(L, R, y + 0.2 + j * 0.25, j === 3 ? 0.07 : 0.035);
      rail(L, P(c, l + 0.06, 0, p, e), y, 1.0);
      rail(P(c, r - 0.06, 0, p, e), R, y, 1.0);
      for (const h of [0.5, 0.95]) {
        rail(L0, L, y + h, 0.05);
        rail(R0, R, y + h, 0.05);
      }
      doors.forEach((d, j) => vent(c, d[0], d[1], y + 0.02, y + 2.2, p, d[2], tone(i, k + j)));
    }
    B(c, p, a0, a1, T - 0.15, T + 0.2, o, 'concreto', SL);
    cuad(P(c, a0, T - 0.15, p, 0), P(c, a1, T - 0.15, p, 0), P(c, a1, T - 0.15, p, o), P(c, a0, T - 0.15, p, o), 'concreto', 0x89847b);
  };
  const ventanas = (c, p, a0, a1, k, s, h) => {
    for (let i = 0; i < N; i++)
      ventana(c, a0, a1, fy(i) + s, fy(i) + h, p, { vidrio: tone(i, k), marco: FR, nx: 2, ny: 1, grosor: 0.06 });
  };
  const simples = (c, p, a0, a1, k, n, s, h) => {
    for (let i = 0; i < N; i++) vent(c, a0, a1, fy(i) + s, fy(i) + h, p, n, tone(i, k));
  };

  // ---------- volumes ----------
  const F = 0.9, ZR = 13, XL = 22.5, XR = 43.0, ZB = 30.6;
  const vols = [
    [0.2, 5.4, F, 19], [5.4, 10.9, 0, 19], [10.9, 13.1, 2.4, ZB], [13.1, XL, F, ZB],
    [XL, XR, ZR, 21.2], [XL, 41.5, 21.2, 22.8], [XL, 43.9, 22.8, 26.2], [XL, XR, 26.2, ZB]
  ];
  for (const v of vols) {
    caja(v[0], v[1], YB, T, v[2], v[3], 'ladrillo', BR);
    techo(v[0], v[1], v[2], v[3], T + 0.03, 'concreto', 0x8b8780);
    cuad([v[0], YB, v[2]], [v[1], YB, v[2]], [v[1], YB, v[3]], [v[0], YB, v[3]], 'concreto', 0x8a8378);
  }

  // ---------- parapets ----------
  const g = 0.22, TP = T + 0.9;
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, T, TP, z0, z1, 'ladrillo', BR2);
    techo(x0, x1, z0, z1, TP + 0.02, 'concreto', CO);
  };
  par(0.2, 5.4, F, F + g); par(5.4, 10.9, 0, g); par(10.9, 13.1, 2.4, 2.4 + g); par(13.1, XL, F, F + g);
  par(5.4, 5.4 + g, g, F); par(10.9 - g, 10.9, g, 2.4); par(13.1, 13.1 + g, F + g, 2.4);
  par(0.2, 0.2 + g, F + g, 19); par(0.2, 10.9, 19 - g, 19); par(10.9, 10.9 + g, 19, ZB);
  par(10.9, XR, ZB - g, ZB);
  par(XL - g, XL, F + g, ZR); par(XL, XR, ZR, ZR + g);
  par(XR - g, XR, ZR + g, 21.2); par(41.5 - g, 41.5, 21.2, 22.8);
  par(41.5, XR, 21.2 - g, 21.2); par(41.5, 43.9, 22.8, 22.8 + g);
  par(43.9 - g, 43.9, 22.8 + g, 26.2); par(XR, 43.9 - g, 26.2 - g, 26.2); par(XR - g, XR, 26.2, ZB - g);

  // rooftop lift and stair cores
  caja(14.8, 21, T, 46.6, 14, 20, 'ladrillo', BR2);
  techo(14.8, 21, 14, 20, 46.65, 'concreto', 0x8b8780);
  caja(29, 34.5, T, T + 2.3, 19, 24.5, 'ladrillo', BR2);
  techo(29, 34.5, 19, 24.5, T + 2.34, 'concreto', 0x8b8780);
  vent('frente', 16.5, 17.7, T + 1.1, T + 2.1, 14, 2, GL[3]);

  // ---------- left wing, street front ----------
  balcones('frente', F, 0.4, 5.4, 1.2, [[0.7, 2.5, 2], [3.3, 5.0, 2]], 0);
  B('frente', 0, 5.4, 6.5, YB, TP, 0.1, 'concreto', CO);
  ventanas('frente', 0, 7.1, 8.9, 1, 0.45, 2.1);
  for (let i = 0; i < N; i++) pano('frente', 7.9, 8.15, fy(i) - 0.35, fy(i) - 0.05, -0.02, 'liso', 0x3a332c);
  B('frente', 2.4, 10.9, 11.4, YB, T, 0.35, 'concreto', CO);
  ventanas('frente', 2.4, 11.6, 12.9, 2, 0.4, 2.2);
  balcones('frente', F, 13.1, 19.2, 1.25, [[13.4, 18.2, 4]], 3);
  ventanas('frente', F, 19.8, 21.5, 4, 0.4, 2.0);

  // ---------- left wing, face to the court ----------
  simples('der', XL, 1.8, 2.3, 1, 1, 0.4, 2.0);
  simples('der', XL, 4.2, 4.7, 3, 1, 0.4, 2.0);
  balcones('der', XL, 5.6, 8.6, 1.2, [[5.9, 8.3, 2]], 2);
  B('der', XL, 8.6, 9.6, YB, TP, 0.12, 'concreto', CO);
  ventanas('der', XL, 10.1, 11.6, 5, 0.45, 2.0);

  // ---------- right wing, set back street front ----------
  B('frente', ZR, 22.5, 22.95, YB, T, 0.1, 'concreto', CO);
  balcones('frente', ZR, 23.0, 25.8, 1.1, [[23.2, 25.6, 2]], 4);
  B('frente', ZR, 25.8, 26.9, YB, TP, 0.3, 'ladrillo', BR);
  balcones('frente', ZR, 26.9, 30.7, 1.3, [[27.6, 30.6, 3]], 1);
  // louvred strip beside the doors
  pano('frente', 26.95, 27.55, Y0, T - 0.2, ZR - 0.02, 'liso', 0xb9b2a2);
  B('frente', ZR, 30.75, 32.85, YB + 1.4, T, 0.04, 'concreto', 0x8e8a82);
  for (let i = 0; i < N; i++)
    ventana('frente', 30.8, 32.8, fy(i) + 0.05, fy(i) + 2.3, ZR - 0.04, { vidrio: GL[(i % 3) * 2], marco: FR, nx: 1, ny: 2 });
  ventanas('frente', ZR, 34.0, 35.6, 2, 0.45, 2.05);
  B('frente', ZR, 36.2, 37.2, YB, TP, 0.12, 'concreto', CO);
  balcones('frente', ZR, 37.2, 40.2, 1.2, [[37.5, 39.9, 2]], 5);
  simples('frente', ZR, 40.8, 41.25, 2, 1, 0.4, 2.0);
  simples('frente', ZR, 42.2, 42.65, 4, 1, 0.4, 2.0);
  inclinado(33.4, 37.1, 6.95, 11.9, 7.2, 12.98, 'metal', 0x4a4b4d);

  // ---------- right wing, right side ----------
  ventanas('der', XR, 13.7, 15.3, 3, 0.4, 2.0);
  balcones('der', XR, 16.0, 21.2, 1.3, [[16.6, 20.9, 4]], 2);
  ventanas('der', 41.5, 21.4, 22.5, 1, 0.4, 2.2);
  ventanas('der', 43.9, 23.3, 24.8, 5, 0.45, 2.1);
  B('der', 43.9, 25.2, 26.2, YB, TP, 0.1, 'concreto', CO);
  balcones('der', XR, 26.2, 30.5, 1.3, [[26.5, 28.0, 2], [28.7, 30.2, 2]], 3);

  // ---------- back and left side (inferred) ----------
  simples('fondo', ZB, 14.0, 15.7, 1, 2, 0.45, 2.05);
  simples('fondo', ZB, 19.0, 20.7, 4, 2, 0.45, 2.05);
  simples('fondo', ZB, 26.5, 28.2, 2, 2, 0.45, 2.05);
  simples('fondo', ZB, 34.5, 36.2, 5, 2, 0.45, 2.05);
  simples('fondo', 19, 4.5, 6.2, 3, 2, 0.45, 2.05);
  simples('izq', 0.2, 5.5, 6.0, 2, 1, 0.4, 2.0);
  simples('izq', 0.2, 13.0, 14.6, 1, 2, 0.45, 2.05);
  simples('izq', 10.9, 24.0, 25.6, 4, 2, 0.45, 2.05);

  // ---------- ground floor ----------
  const Z1 = 1.5;
  caja(0.6, 22.1, 0, YB, Z1, 18.6, 'concreto', ST);
  caja(11.3, 22.1, 0, YB, 18.6, 30.2, 'concreto', ST);
  caja(5.8, 10.5, 0, YB, 0.6, Z1, 'concreto', ST);
  caja(22.1, 36.2, 0, YB, 17, 30.2, 'liso', 0x4b4742);
  caja(36.2, 42.6, 0, YB, 13.4, 30.2, 'concreto', ST);
  // stone joints
  for (const y of [0.75, 1.5, 2.25]) {
    pano('frente', 5.8, 10.5, y, y + 0.025, 0.585, 'liso', 0x9f9279);
    pano('frente', 36.2, 42.6, y, y + 0.025, 13.385, 'liso', 0x9f9279);
    pano('der', 1.5, 13, y, y + 0.025, 22.115, 'liso', 0x9f9279);
  }
  const vt = { vidrio: 0x9fb0b0, marco: 0xa9a38f, nx: 3, ny: 2 };
  ventana('frente', 0.9, 5.5, 0.25, 2.7, Z1, vt);
  ventana('frente', 11.2, 14.2, 0.4, 2.6, Z1, vt);
  ventana('frente', 14.4, 18.2, 0.4, 2.6, Z1, vt);
  ventana('frente', 19.9, 21.6, 0.4, 2.6, Z1, { vidrio: 0x9fb0b0, marco: 0xa9a38f, nx: 1, ny: 2 });
  ventana('der', 14.5, 19.5, 0.5, 2.6, 42.6, vt);
  ventana('der', 23.5, 28.5, 0.5, 2.6, 42.6, vt);
  ventana('izq', 4, 8, 0.6, 2.6, 0.6, vt);
  ventana('fondo', 14, 19, 0.6, 2.6, 30.2, vt);
  ventana('fondo', 37, 41, 0.6, 2.6, 30.2, vt);

  // parking under the right wing: columns, dark fence and mesh canopy
  for (const x of [25.9, 30.2, 34.4]) caja(x, x + 0.6, 0, YB, 13.4, 14.0, 'concreto', CO);
  const ZF = 9.8;
  caja(22.1, 36.6, 2.72, 2.82, ZF, 13.4, 'metal', 0x35363a);
  caja(22.1, 36.6, 0, 0.2, ZF, ZF + 0.15, 'concreto', 0x77736c);
  caja(36.45, 36.6, 0, 0.2, ZF, 13.4, 'concreto', 0x77736c);
  for (let k = 0; k <= 48; k++) {
    const x = 22.15 + k * 0.298;
    cuad([x, 0.15, ZF + 0.04], [x + 0.13, 0.15, ZF + 0.04], [x + 0.13, 2.74, ZF + 0.04], [x, 2.74, ZF + 0.04], 'metal', DK);
  }
  for (let k = 0; k < 12; k++) {
    const z = ZF + 0.1 + k * 0.29;
    cuad([36.54, 0.15, z], [36.54, 0.15, z + 0.13], [36.54, 2.74, z + 0.13], [36.54, 2.74, z], 'metal', DK);
  }
}
