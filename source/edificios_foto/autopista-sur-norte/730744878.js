export const medidas = { ancho: 26.0, fondo: 16.9, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xeeeeec, BLANCO2 = 0xdfe0df, MADERA = 0x4b352a, LISTON = 0x5d4335, OSCURO = 0x2b2523;
  const TEJA = 0x9a7055, TEJA2 = 0xb08767, VID = 0x35434a, NEGRO = 0x1b1c1e, MURO = 0xcfc8bb;
  const XJ = 16.3, ZC = 4.8, YC = 7.1;
  // height of the roof plane at depth z
  const hz = z => z <= ZC ? YC - 0.337 * (ZC - z) : YC - 0.528 * (z - ZC);

  // ---------- MASSING ----------
  // left (brown) wing, body behind the timber skin
  caja(0.2, XJ, 0, 3.7, 1.0, 11.1, 'liso', MURO);
  caja(0.2, XJ, 3.7, 5.3, 1.0, 8, 'liso', MURO);
  // right (white) wing: recessed ground floor and overhanging upper floor
  caja(XJ, 20.2, 0, 2.7, 0.75, 8, 'liso', BLANCO);
  caja(20.2, 25.35, 0, 2.7, 1.35, 8, 'liso', BLANCO);
  caja(XJ, 25.5, 2.7, 5.3, 0.35, 8, 'liso', BLANCO);
  caja(XJ, 25.5, 0, 3.25, 8, 12, 'liso', BLANCO);
  // low rear volume
  caja(3.8, 23.2, 0, 3.0, 11.1, 16.4, 'liso', MURO);
  techo(3.8, 23.2, 12.1, 16.4, 3.02, 'concreto', 0x8f8c86);
  caja(3.8, 23.2, 3.0, 3.2, 16.2, 16.4, 'concreto', 0xb9b3a8);
  caja(3.8, 4.0, 3.0, 3.2, 12.1, 16.2, 'concreto', 0xb9b3a8);
  caja(23.0, 23.2, 3.0, 3.2, 12.1, 16.2, 'concreto', 0xb9b3a8);

  // gable walls
  const hastial = (x, zf, zb, yb, col) => {
    cuad([x, 5.3, zf], [x, 5.3, ZC], [x, YC, ZC], [x, hz(zf), zf], 'liso', col);
    cuad([x, 5.3, ZC], [x, 5.3, 8], [x, hz(8), 8], [x, YC, ZC], 'liso', col);
    cuad([x, yb, 8], [x, yb, zb], [x, hz(zb), zb], [x, hz(8), 8], 'liso', col);
  };
  hastial(0.2, 0.7, 11.1, 3.7, MURO);
  hastial(25.5, 0.35, 12, 3.25, BLANCO);

  // ---------- CLAY TILE ROOF ----------
  const E = 0.05;
  const faldon = (x0, x1, zf, zb) => {
    inclinado(x0, x1, hz(zf) + E, zf, YC + E, ZC, 'liso', TEJA);
    inclinado(x0, x1, YC + E, ZC, hz(zb) + E, zb, 'liso', TEJA);
    const n = Math.round((x1 - x0) / 0.36), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + d * (i + 0.2), m = x0 + d * (i + 0.5), b = x0 + d * (i + 0.8);
      const c = i % 3 === 0 ? 0xa67a5c : (i % 3 === 1 ? TEJA2 : 0x94694f);
      [[zf, ZC], [ZC, zb]].forEach(([z0, z1]) => {
        const y0 = hz(z0) + E, y1 = hz(z1) + E;
        cuad([a, y0, z0], [m, y0 + 0.08, z0], [m, y1 + 0.08, z1], [a, y1, z1], 'liso', c);
        cuad([m, y0 + 0.08, z0], [b, y0, z0], [b, y1, z1], [m, y1 + 0.08, z1], 'liso', c);
      });
    }
  };
  faldon(0.2, XJ, 0.42, 11.1);
  faldon(XJ, 25.75, -0.05, 12.05);
  caja(0.2, 25.75, YC, YC + 0.17, ZC - 0.12, ZC + 0.12, 'liso', 0x8d6249);
  // roof vent
  caja(8.5, 8.85, 6.7, 7.5, 4.1, 4.45, 'metal', 0x9a9c9b);
  caja(8.35, 9.0, 7.5, 7.58, 3.95, 4.6, 'metal', 0x7f8382);
  caja(8.52, 8.83, 7.58, 7.68, 4.12, 4.43, 'metal', 0x7f8382);

  // eaves: greenish gutter on the brown wing, thick white fascia on the white one
  caja(0.2, XJ, 5.3, 5.42, 0.4, 1.0, 'liso', 0x3a3a36);
  caja(0.2, XJ, 5.42, 5.6, 0.36, 0.7, 'metal', 0x68746a);
  caja(XJ, 26, 5.12, 5.5, -0.2, 0, 'liso', BLANCO);
  caja(XJ, 26, 5.12, 5.38, 0, 0.36, 'liso', BLANCO2);
  // thick white verge along the right gable
  [[-0.2, ZC], [ZC, 12.1]].forEach(([z0, z1]) => {
    const a = hz(z0) + 0.12, b = hz(z1) + 0.12, g = 0.42;
    cuad([26, a - g, z0], [26, b - g, z1], [26, b, z1], [26, a, z0], 'liso', BLANCO);
    cuad([25.72, a, z0], [26, a, z0], [26, b, z1], [25.72, b, z1], 'liso', BLANCO);
    cuad([25.5, a - g, z0], [26, a - g, z0], [26, b - g, z1], [25.5, b - g, z1], 'liso', BLANCO2);
  });
  {
    const b = hz(12.1) + 0.12;
    cuad([25.5, b - 0.42, 12.1], [26, b - 0.42, 12.1], [26, b, 12.1], [25.5, b, 12.1], 'liso', BLANCO);
  }

  // ---------- BROWN FACADE "WELCOME" ----------
  // [x0, x1, sill, springing, top, is door]
  const arcos = [
    [0.95, 3.45, 0.36, 2.45, 3.5, 0],
    [4.7, 6.5, 0, 1.75, 2.58, 1],
    [7.5, 9.15, 0.36, 1.7, 2.52, 0],
    [9.6, 11.3, 0.36, 1.7, 2.52, 0],
    [11.75, 13.4, 0.36, 1.7, 2.52, 0],
    [13.85, 15.4, 0.36, 1.7, 2.52, 0]
  ];
  const curva = (A, x) => {
    const c = (A[0] + A[1]) / 2, r = (A[1] - A[0]) / 2, u = (x - c) / r;
    return A[3] + (A[4] - A[3]) * Math.sqrt(Math.max(0, 1 - u * u));
  };
  let xp = 0.2;
  arcos.forEach(A => {
    const [a, b, s, m, t, puerta] = A;
    caja(xp, a, 0, 5.3, 0.7, 1.0, 'liso', MADERA);
    xp = b;
    caja(a, b, t, 5.3, 0.7, 1.0, 'liso', MADERA);
    if (s > 0) caja(a, b, 0, s, 0.66, 1.0, 'liso', OSCURO);
    caja(a, b, s, t, 0.94, 1.0, 'vidrio', VID);
    const N = 12, c = (a + b) / 2, r = (b - a) / 2;
    for (let i = 0; i < N; i++) {
      const q0 = c - r * Math.cos(Math.PI * i / N), q1 = c - r * Math.cos(Math.PI * (i + 1) / N);
      const y0 = curva(A, q0), y1 = curva(A, q1);
      cuad([q0, y0, 0.7], [q1, y1, 0.7], [q1, t + 0.01, 0.7], [q0, t + 0.01, 0.7], 'liso', MADERA);
      cuad([q0, y0, 0.7], [q1, y1, 0.7], [q1, y1, 0.95], [q0, y0, 0.95], 'liso', 0x85827e);
    }
    pano('der', 0.7, 0.95, s, m, a + 0.005, 'liso', 0x85827e);
    pano('izq', 0.7, 0.95, s, m, b - 0.005, 'liso', 0x85827e);
    // black ironwork
    const nv = puerta ? 4 : (b - a > 2 ? 4 : 3);
    for (let i = 0; i <= nv; i++) {
      const x = a + 0.03 + (b - a - 0.06) * i / nv;
      caja(x - 0.03, x + 0.03, s, Math.max(m, curva(A, x)), 0.88, 0.94, 'metal', NEGRO);
    }
    caja(a, b, m - 0.03, m + 0.04, 0.88, 0.94, 'metal', NEGRO);
    caja(a, b, s, s + 0.08, 0.88, 0.94, 'metal', NEGRO);
    if (!puerta) {
      caja(a, b, s + 0.72, s + 0.77, 0.88, 0.94, 'metal', NEGRO);
      const k = Math.round((b - a) / 0.17);
      for (let i = 1; i < k; i++) {
        const x = a + (b - a) * i / k;
        caja(x - 0.012, x + 0.012, s, s + 0.74, 0.89, 0.94, 'metal', NEGRO);
      }
    } else {
      // stickers on the entrance door
      [[5.4, 2.1], [5.65, 1.9], [5.35, 1.6], [5.75, 1.5], [5.5, 1.25], [5.9, 1.2]].forEach(([x, y]) =>
        caja(x - 0.05, x + 0.05, y - 0.05, y + 0.05, 0.92, 0.94, 'liso', 0xa9d5cf));
    }
  });
  caja(xp, XJ, 0, 5.3, 0.7, 1.0, 'liso', MADERA);
  caja(16.08, XJ, 0, 5.3, 0.42, 0.7, 'liso', 0x3d2b23);
  // vertical timber battens
  for (let i = 0; i < 79; i++) {
    const x = 0.27 + i * 0.2;
    let y0 = 0.34;
    arcos.forEach(A => { if (x + 0.07 > A[0] && x < A[1]) y0 = Math.max(curva(A, x), curva(A, x + 0.07), A[3]) + 0.02; });
    caja(x, x + 0.07, y0, 5.3, 0.67, 0.7, 'liso', LISTON);
  }
  // dark plinth between openings
  let zp = 0.2;
  arcos.forEach(A => { caja(zp, A[0], 0, 0.34, 0.65, 0.7, 'liso', OSCURO); zp = A[1]; });
  caja(zp, 16.08, 0, 0.34, 0.65, 0.7, 'liso', OSCURO);

  // sign: strokes and discs
  const trazo = (pts, w, z, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, h = w / 2, e = w * 0.16;
      const x0 = ax - ux * e, y0 = ay - uy * e, x1 = bx + ux * e, y1 = by + uy * e;
      cuad([x0 - uy * h, y0 + ux * h, z], [x1 - uy * h, y1 + ux * h, z],
           [x1 + uy * h, y1 - ux * h, z], [x0 + uy * h, y0 - ux * h, z], 'liso', col);
    }
  };
  const letra = pts => { trazo(pts, 0.3, 0.655, 0x2c3a40); trazo(pts, 0.21, 0.63, 0xc3dbe6); };
  const arco = (cx, cy, rx, ry, g0, g1, n) => {
    const p = [];
    for (let i = 0; i <= n; i++) {
      const t = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      p.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    return p;
  };
  const disco = (cx, cy, rx, ry, g0, g1, z, col) => {
    const p = arco(cx, cy, rx, ry, g0, g1, 16);
    for (let i = 0; i < 16; i += 2)
      cuad([cx, cy, z], [p[i][0], p[i][1], z], [p[i + 1][0], p[i + 1][1], z], [p[i + 2][0], p[i + 2][1], z], 'liso', col);
  };
  const yb = 4.05, yt = 4.8, ym = 4.43;
  // w
  letra([[6.22, yt], [6.24, 4.3], [6.36, 4.1], [6.52, yb], [6.68, 4.12], [6.79, 4.3], [6.8, 4.7]]);
  letra([[6.8, 4.3], [6.92, 4.12], [7.08, yb], [7.24, 4.1], [7.36, 4.3], [7.38, yt]]);
  // e
  letra(arco(8.05, ym, 0.4, 0.38, 0, 315, 10));
  letra([[7.7, ym], [8.42, ym]]);
  // l
  letra([[8.76, 5.15], [8.76, yb]]);
  // c
  letra(arco(9.42, ym, 0.38, 0.38, 50, 310, 9));
  // m
  letra([[11.2, yb], [11.2, 4.55], [11.3, 4.74], [11.46, yt], [11.62, 4.74], [11.72, 4.55], [11.72, yb]]);
  letra([[11.72, 4.55], [11.82, 4.74], [11.98, yt], [12.14, 4.74], [12.24, 4.55], [12.24, yb]]);
  // e
  letra(arco(12.98, ym, 0.4, 0.38, 0, 315, 10));
  letra([[12.63, ym], [13.35, ym]]);
  // light green bar with rounded ends
  caja(6.6, 13.4, 3.1, 3.72, 0.56, 0.7, 'liso', 0xcfd9ad);
  disco(6.6, 3.41, 0.31, 0.31, 90, 270, 0.6, 0xcfd9ad);
  disco(13.4, 3.41, 0.31, 0.31, -90, 90, 0.6, 0xcfd9ad);
  aviso('frente', 6.8, 9.6, 3.18, 3.64, 0.545, 'B A B Y', {fondo: 0xcfd9ad, tinta: 0xe9edd8});
  aviso('frente', 11.3, 13.3, 3.18, 3.64, 0.545, 'S P A', {fondo: 0xcfd9ad, tinta: 0xe9edd8});
  // baby face ("o") and tub
  disco(10.42, 4.5, 0.64, 0.6, 0, 360, 0.62, 0x4a4636);
  disco(9.86, 4.48, 0.13, 0.13, 0, 360, 0.61, 0xd5d3ae);
  disco(10.98, 4.48, 0.13, 0.13, 0, 360, 0.61, 0xd5d3ae);
  disco(10.42, 4.5, 0.55, 0.52, 0, 360, 0.6, 0xdcdab6);
  trazo(arco(10.22, 4.52, 0.1, 0.09, 0, 180, 5), 0.045, 0.58, 0x4a4636);
  trazo(arco(10.62, 4.52, 0.1, 0.09, 0, 180, 5), 0.045, 0.58, 0x4a4636);
  trazo(arco(10.42, 4.38, 0.18, 0.14, 180, 360, 6), 0.045, 0.58, 0x4a4636);
  trazo(arco(10.42, 4.9, 0.1, 0.09, -90, 120, 5), 0.045, 0.58, 0x4a4636);
  disco(10.45, 3.82, 0.78, 0.84, 180, 360, 0.54, 0x46565c);
  disco(10.45, 3.78, 0.7, 0.74, 180, 360, 0.52, 0xb5d3e2);
  [[10.05, 3.66, 0.12], [10.28, 3.55, 0.08], [10.86, 3.66, 0.12], [10.66, 3.55, 0.08]].forEach(([x, y, r]) =>
    disco(x, y, r, r, 0, 360, 0.5, 0xe4ebd2));

  // ---------- WHITE FRONT: UPPER FLOOR ----------
  const cartel = (x0, x1, y0, y1, p, cols) => {
    caja(x0, x1, y0, y1, p - 0.03, p, 'liso', 0xf1f3f5);
    const h = (y1 - y0) / (cols.length + 1);
    cols.forEach((c, i) => {
      const y = y1 - h * (i + 0.95);
      pano('frente', x0 + 0.07, x1 - 0.07, y, y + h * 0.62, p - 0.04, 'liso', c);
    });
  };
  [[17.0, [0x3b4256, 0x8a93a5, 0x2f5fa0, 0xd59a4c]],
   [20.1, [0x2b3c66, 0xc05a4a, 0x2b3c66, 0x3a6fb5]],
   [23.1, [0xaab0ba, 0xe0703a, 0xc63f35, 0x2b3c66]]].forEach(([x, cols]) => {
    caja(x - 0.08, x + 1.53, 3.67, 5.07, 0.17, 0.35, 'liso', 0xf6f6f4);
    ventana('frente', x, x + 1.45, 3.75, 5.0, 0.17, {vidrio: 0x8d9aa0, marco: 0xf4f4f2, grosor: 0.08});
    cartel(x + 0.42, x + 1.27, 3.85, 4.92, 0.15, cols);
  });

  // heart logo
  const corazon = (cx, cy, s, z, col, i0, i1) => {
    const P = i => {
      const t = i * Math.PI / 16;
      return [cx + s * 16 * Math.pow(Math.sin(t), 3),
              cy + s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)), z];
    };
    for (let i = i0; i < i1; i += 2) cuad([cx, cy, z], P(i), P(i + 1), P(i + 2), 'liso', col);
  };
  corazon(19.3, 4.45, 0.038, 0.33, 0x6b3a34, 0, 32);
  corazon(19.32, 4.45, 0.033, 0.315, 0xb8432f, 0, 16);
  corazon(19.27, 4.45, 0.033, 0.315, 0xd9d4d0, 16, 32);
  trazo([[18.95, 4.65], [19.1, 4.5], [18.98, 4.35], [19.15, 4.2]], 0.04, 0.3, 0x6b4a46);
  trazo([[19.2, 4.7], [19.12, 4.55], [19.22, 4.4]], 0.04, 0.3, 0x6b4a46);

  // VIDA sign and licence banner
  caja(16.95, 18.95, 2.8, 3.6, 0.25, 0.35, 'liso', 0xf3f2ef);
  aviso('frente', 17.0, 18.9, 3.02, 3.57, 0.24, 'VIDA', {fondo: 0xf3f2ef, tinta: 0x35302e});
  aviso('frente', 17.0, 18.9, 2.83, 3.01, 0.24, 'SEGURIDAD Y SALUD EN EL TRABAJO', {fondo: 0xf3f2ef, tinta: 0x7a4a3c});
  caja(19.2, 22.35, 2.74, 3.72, 0.28, 0.35, 'liso', 0xe6e0ec);
  aviso('frente', 19.25, 21.15, 3.1, 3.68, 0.27, 'Exámenes para Licencia de Conducción', {fondo: 0xe6e0ec, tinta: 0x3a2f63});
  pano('frente', 19.2, 19.5, 2.74, 3.1, 0.27, 'liso', 0x8f7fc0);
  pano('frente', 20.2, 20.9, 2.82, 3.02, 0.27, 'liso', 0xd9683a);
  cuad([21.0, 2.74, 0.265], [22.35, 2.74, 0.265], [22.35, 3.72, 0.265], [21.35, 3.72, 0.265], 'liso', 0xe58a3c);
  [[21.55, 0xf2f4f6], [22.0, 0x2f5f9e]].forEach(([x, c]) => {
    cuad([x - 0.2, 2.74, 0.25], [x + 0.2, 2.74, 0.25], [x + 0.15, 3.25, 0.25], [x - 0.15, 3.25, 0.25], 'liso', c);
    disco(x, 3.4, 0.11, 0.14, 0, 360, 0.25, 0xc99372);
    disco(x, 3.46, 0.12, 0.1, 0, 180, 0.24, 0x3a2620);
  });
  caja(24.75, 25.25, 3.72, 3.95, 0.31, 0.35, 'liso', 0x2f6b4c);
  // floor-line shadow joint
  caja(XJ, 25.5, 2.68, 2.74, 0.33, 0.36, 'liso', 0xcfd0cf);
  // small floodlights
  caja(21.95, 22.2, 4.85, 5.0, 0.1, 0.35, 'metal', 0xb5b7b8);
  caja(16.7, 16.95, 4.98, 5.12, 0.05, 0.3, 'metal', 0xd5d6d6);

  // ---------- WHITE FRONT: GROUND FLOOR ----------
  ventana('frente', 17.85, 18.95, 0.03, 2.25, 0.75, {vidrio: 0x7d929a, marco: 0x9aa3a6, grosor: 0.09, nx: 2});
  caja(18.0, 18.32, 1.25, 1.65, 0.7, 0.75, 'liso', 0xe9eef0);
  caja(18.48, 18.8, 1.3, 1.6, 0.7, 0.75, 'liso', 0xd4e3ea);
  caja(19.15, 20.05, 0.08, 2.15, 0.72, 0.75, 'liso', 0xe4e5e4);
  ventana('frente', 20.7, 21.95, 0.75, 2.4, 1.35, {vidrio: 0x71828a, marco: 0xf6f6f4, grosor: 0.1, saliente: 0.1});
  cartel(20.98, 21.72, 0.92, 2.28, 1.33, [0x9fb2c4, 0x2c4f86, 0x3b69a0, 0xa8b4c0]);
  ventana('frente', 23.25, 24.75, 0.75, 2.45, 1.35, {vidrio: 0x71828a, marco: 0xf6f6f4, grosor: 0.1, saliente: 0.1});
  cartel(23.55, 24.6, 0.9, 2.33, 1.33, [0x2b2f55, 0xc23b34, 0x2b3c66, 0xc23b34, 0x6d87a8]);
  // planter against the recessed wall
  caja(20.3, 25.2, 0, 0.5, 0.8, 1.35, 'liso', 0x3b3532);
  techo(20.36, 25.14, 0.86, 1.33, 0.51, 'liso', 0x3f5a32);
  caja(16.4, 17.6, 0, 0.45, 0.35, 0.75, 'liso', 0x3b3532);
  techo(16.45, 17.55, 0.4, 0.74, 0.46, 'liso', 0x3f5a32);

  // ---------- RIGHT GABLE FACADE ----------
  const marcoD = (z0, z1, y0, y1) => caja(25.5, 25.62, y0 - 0.07, y1 + 0.07, z0 - 0.07, z1 + 0.07, 'liso', 0xf6f6f4);
  marcoD(1.2, 2.4, 3.85, 5.0);
  ventana('der', 1.2, 2.4, 3.85, 5.0, 25.62, {vidrio: 0x5d6d74, marco: 0xf4f4f2, grosor: 0.08, nx: 2});
  marcoD(4.8, 5.95, 3.9, 5.05);
  ventana('der', 4.8, 5.95, 3.9, 5.05, 25.62, {vidrio: 0x5d6d74, marco: 0xf4f4f2, grosor: 0.08});
  ventana('der', 6.3, 7.4, 3.8, 5.05, 25.5, {vidrio: 0x2a3338, marco: 0x2a2a2c, grosor: 0.07});
  // black panel and name board
  caja(25.5, 25.56, 3.7, 5.05, 2.65, 4.5, 'liso', NEGRO);
  ventana('der', 2.8, 4.35, 3.8, 4.95, 25.56, {vidrio: 0x262c31, marco: 0x232326, grosor: 0.06, nx: 2});
  caja(25.5, 25.62, 2.75, 3.7, 1.1, 7.5, 'liso', NEGRO);
  aviso('der', 1.25, 7.35, 2.88, 3.58, 25.63, 'DRA. VIVIANA POVEDA', {fondo: 0x1b1c1e, tinta: 0xe8e4da});
  // ground floor
  ventana('der', 1.75, 2.85, 0.8, 2.35, 25.35, {vidrio: 0x5d6d74, marco: 0xf6f6f4, grosor: 0.1, saliente: 0.1});
  ventana('der', 4.1, 5.7, 0.03, 2.4, 25.35, {vidrio: 0x5f757b, marco: 0xc9cccc, grosor: 0.08, nx: 2});
  caja(25.35, 25.95, 0, 0.14, 3.9, 5.9, 'concreto', 0xa39d92);
  ventana('der', 6.35, 7.5, 0.9, 2.35, 25.35, {vidrio: 0x5d6d74, marco: 0xf6f6f4, grosor: 0.08});
  // white latticed window under the low end of the roof
  ventana('der', 8.5, 11.2, 0.9, 2.6, 25.5, {vidrio: 0x7b898d, marco: 0xf6f6f4, grosor: 0.08, nx: 6, ny: 5});

  // ---------- REAR AND HIDDEN SIDES (inferred) ----------
  rejilla(4.6, 22.4, 1.0, 2.3, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16.4, {vidrio: 0x5d6d74, marco: 0xe6e6e2, nx: 2});
  }, {margenX: 0.7, margenY: 0});
  ventana('der', 13.2, 14.8, 1.0, 2.3, 23.2, {vidrio: 0x5d6d74, marco: 0xe6e6e2, nx: 2});
  ventana('fondo', 23.7, 24.9, 1.0, 2.3, 12, {vidrio: 0x5d6d74, marco: 0xf4f4f2});
}
