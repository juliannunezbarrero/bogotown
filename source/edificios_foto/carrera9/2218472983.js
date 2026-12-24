export const medidas = { ancho: 22, fondo: 15.8, alto: 10.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x5c5a5a, JUNTA = 0x3b3939, MARRON = 0x3f3231, NEGRO = 0x262324,
        BEIGE = 0xa79d85, JBEIGE = 0x8b826d, ROJO = 0xb3202a, AMARILLO = 0xe0ac1c,
        LADRILLO = 0x86503c, VIDRIO = 0x65747c, MARCO = 0xa39d94, CUBIERTA = 0x77746e, LETRA = 0xdedede;

  // ---------- helpers ----------
  // polyline of flat strokes, mapped from (u, v) to 3D
  const trazo = (pts, w, map, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
      const ex = dx / l * w * 0.3, ey = dy / l * w * 0.3;
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      cuad(map(a[0] - ex + nx, a[1] - ey + ny), map(b[0] + ex + nx, b[1] + ey + ny),
           map(b[0] + ex - nx, b[1] + ey - ny), map(a[0] - ex - nx, a[1] - ey - ny), 'liso', color);
    }
  };
  const O = [[0.17, 0], [0.38, 0], [0.55, 0.2], [0.55, 0.5], [0.38, 0.7], [0.17, 0.7], [0, 0.5], [0, 0.2], [0.17, 0]];
  const letras = [
    [0.8, [[[0, 0], [0, 1], [0.4, 0.15], [0.8, 1], [0.8, 0]]]],
    [0.5, [[[0.5, 0.55], [0.36, 0.7], [0.17, 0.7], [0, 0.5], [0, 0.2], [0.17, 0], [0.36, 0], [0.5, 0.15]]]],
    [0.65, [[[0, 0], [0, 1], [0.35, 1], [0.65, 0.75], [0.65, 0.25], [0.35, 0], [0, 0]]]],
    [0.55, [O]],
    [0.5, [[[0, 0], [0, 0.7]], [[0, 0.5], [0.2, 0.7], [0.38, 0.68], [0.5, 0.5], [0.5, 0]]]],
    [0.55, [O, [[0.55, 0], [0.55, 0.7]]]],
    [0, [[[0, 0], [0, 1]]]],
    [0.55, [O, [[0.55, 0], [0.55, 1]]]],
    [0, [[[0, 0.75], [0, 1]]]],
    [0.5, [[[0.5, 0.58], [0.3, 0.7], [0.08, 0.64], [0.05, 0.46], [0.45, 0.27], [0.46, 0.08], [0.25, 0], [0, 0.1]]]]
  ];
  const rotulo = (map, color) => {
    let u = 0;
    for (const [ancho, trazos] of letras) {
      for (const t of trazos) trazo(t.map(q => [q[0] + u, q[1]]), 0.15, map, color);
      u += ancho + 0.2;
    }
  };
  const arcosM = [[0, 0], [0.05, 0.45], [0.14, 0.85], [0.25, 1], [0.36, 0.85], [0.45, 0.5], [0.5, 0.15],
                  [0.55, 0.5], [0.64, 0.85], [0.75, 1], [0.86, 0.85], [0.95, 0.45], [1, 0]];
  const parapeto = (x0, x1, z0, z1, y, h, t, color) => {
    caja(x0, x1, y, y + h, z0, z0 + t, 'liso', color);
    caja(x0, x1, y, y + h, z1 - t, z1, 'liso', color);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, 'liso', color);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, 'liso', color);
  };
  const louver = (cara, a0, a1, y0, y1, p, s) => {
    pano(cara, a0, a1, y0, y1, p + s * 0.02, 'metal', 0x4a4740);
    const n = 5, d = (y1 - y0) / n;
    for (let i = 0; i < n; i++) pano(cara, a0, a1, y0 + i * d, y0 + (i + 0.45) * d, p + s * 0.035, 'metal', 0x8d8574);
  };

  // ---------- grey front portal ----------
  const X0 = 0.05, X1 = 9.35, V0 = 1.9, V1 = 7.5;
  caja(X0, V0, 0, 8.6, 0, 0.9, 'concreto', GRIS);
  caja(V1, X1, 0, 8.6, 0, 0.9, 'concreto', GRIS);
  caja(V0, V1, 7.15, 8.6, 0, 0.9, 'concreto', GRIS);
  caja(V0, V1, 3.0, 3.85, 0.05, 0.9, 'liso', MARRON);
  caja(V0, V1, 3.85, 7.15, 0.22, 0.9, 'liso', NEGRO);
  ventana('frente', V0, V1, 3.85, 7.15, 0.2, {vidrio: VIDRIO, marco: MARCO, nx: 6, ny: 2, grosor: 0.08, saliente: 0.1});
  caja(X0, X1, 8.6, 8.66, 0, 0.12, 'metal', 0x4a5350);

  // panel joints and plinths
  for (const y of [2.2, 4.1, 5.7, 7.3]) {
    pano('frente', X0, V0, y, y + 0.035, -0.01, 'liso', JUNTA);
    pano('frente', V1, X1, y, y + 0.035, -0.01, 'liso', JUNTA);
    pano('izq', 0, 0.9, y, y + 0.035, X0 - 0.01, 'liso', JUNTA);
    pano('der', 0, 0.9, y, y + 0.035, X1 + 0.01, 'liso', JUNTA);
  }
  for (const x of [V0, V1]) pano('frente', x - 0.015, x + 0.015, 7.15, 8.6, -0.01, 'liso', JUNTA);
  pano('frente', X0, V0, 0, 0.38, -0.012, 'liso', 0x443a39);
  pano('frente', V1, X1, 0, 0.38, -0.012, 'liso', 0x443a39);
  pano('izq', 0, 0.9, 0, 0.38, X0 - 0.012, 'liso', 0x443a39);
  pano('der', 0, 0.9, 0, 0.38, X1 + 0.012, 'liso', 0x443a39);
  // wall lamps
  for (const x of [0.85, 8.3]) {
    caja(x, x + 0.32, 2.75, 3.35, -0.18, 0, 'metal', 0xc9c5bb);
    pano('frente', x + 0.03, x + 0.29, 2.78, 3.32, -0.19, 'liso', 0xd8d4ca);
  }

  // raised lettering on the facade
  rotulo((u, v) => [3.0 + u * 0.52, 7.52 + v * 0.55, -0.015], 0x8a8a8a);
  rotulo((u, v) => [2.97 + u * 0.52, 7.55 + v * 0.55, -0.05], LETRA);

  // ---------- yellow arch over the roof ----------
  const arco = x => 8.55 + 1.35 * (1 - Math.pow((x - 4.7) / 4.6, 2));
  const N = 20, za = 0.2, zb = 0.7, g = 0.28;
  for (let i = 0; i < N; i++) {
    const a = 0.1 + 9.2 * i / N, b = 0.1 + 9.2 * (i + 1) / N, ya = arco(a), yb = arco(b);
    cuad([a, ya, za], [b, yb, za], [b, yb + g, za], [a, ya + g, za], 'liso', AMARILLO);
    cuad([a, ya, zb], [b, yb, zb], [b, yb + g, zb], [a, ya + g, zb], 'liso', AMARILLO);
    cuad([a, ya + g, za], [b, yb + g, za], [b, yb + g, zb], [a, ya + g, zb], 'liso', AMARILLO);
    cuad([a, ya, za], [b, yb, za], [b, yb, zb], [a, ya, zb], 'liso', 0xb98a1c);
  }
  for (const x of [0.1, 9.3]) cuad([x, 8.55, za], [x, 8.55, zb], [x, 8.55 + g, zb], [x, 8.55 + g, za], 'liso', AMARILLO);
  for (const x of [2.5, 2.9, 6.4, 6.8]) caja(x, x + 0.09, 8.6, arco(x) + 0.08, 0.4, 0.5, 'metal', 0xd9d9d6);

  // ---------- front body: upper floor over an open porch ----------
  caja(0.1, 9.3, 3.0, 8.2, 0.9, 6.8, 'liso', MARRON);
  techo(0.3, 7.9, 1.0, 6.7, 8.22, 'concreto', CUBIERTA);
  cuad([0.1, 2.98, 0.06], [9.3, 2.98, 0.06], [9.3, 2.98, 3.05], [0.1, 2.98, 3.05], 'liso', 0xb3ada4);
  caja(0.3, 9.3, 0, 3.0, 3.0, 6.8, 'ladrillo', LADRILLO);
  // round column
  const cx = 4.5, cz = 0.75, r = 0.32;
  for (let i = 0; i < 12; i++) {
    const t0 = i * Math.PI / 6, t1 = (i + 1) * Math.PI / 6;
    const xa = Math.cos(t0), z0 = Math.sin(t0), xb = Math.cos(t1), z1 = Math.sin(t1);
    cuad([cx + xa * r, 0, cz + z0 * r], [cx + xb * r, 0, cz + z1 * r],
         [cx + xb * r, 3.0, cz + z1 * r], [cx + xa * r, 3.0, cz + z0 * r], 'concreto', 0x6a6968);
    const q = r + 0.03;
    cuad([cx + xa * q, 0, cz + z0 * q], [cx + xb * q, 0, cz + z1 * q],
         [cx + xb * q, 0.35, cz + z1 * q], [cx + xa * q, 0.35, cz + z0 * q], 'concreto', 0x55504e);
  }
  // porch back wall: dark shutters and glazed entrance
  pano('frente', 1.4, 5.1, 0, 2.45, 2.98, 'metal', 0x1f1c1d);
  for (let i = 1; i < 10; i++) pano('frente', 1.4, 5.1, i * 0.245, i * 0.245 + 0.02, 2.965, 'metal', 0x353133);
  pano('frente', 2.75, 2.85, 0, 2.45, 2.955, 'metal', 0x403a3a);
  ventana('frente', 5.4, 7.9, 0.05, 2.55, 2.98, {vidrio: 0x3f4a50, marco: 0x242223, nx: 3, ny: 2});

  // side windows of the upper hall
  ventana('der', 0.98, 2.82, 3.85, 7.1, 9.3, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 2, saliente: 0.05});
  ventana('izq', 0.98, 2.82, 3.85, 7.1, 0.1, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 2, saliente: 0.05});
  pano('izq', 2.95, 4.5, 3.0, 8.2, 0.08, 'liso', ROJO);
  ventana('izq', 4.8, 6.5, 4.4, 6.6, 0.1, {vidrio: VIDRIO, marco: NEGRO, nx: 2, ny: 2, saliente: 0.05});
  ventana('izq', 3.5, 6.3, 0.1, 2.5, 0.3, {vidrio: 0x4d5a60, marco: NEGRO, nx: 3, ny: 2});

  // ---------- red tower ----------
  caja(7.95, 9.38, 0, 10.2, 2.9, 4.5, 'liso', ROJO);
  for (const y of [2.6, 4.4, 6.2, 8.0]) pano('der', 2.9, 4.5, y, y + 0.03, 9.387, 'liso', 0x8c1720);
  trazo(arcosM, 0.15, (u, v) => [9.392, 8.72 + v * 1.0, 3.17 + u * 1.08], 0x8a6a14);
  trazo(arcosM, 0.13, (u, v) => [9.398, 8.75 + v * 1.0, 3.15 + u * 1.08], AMARILLO);

  // ---------- glazed stair volume ----------
  caja(9.3, 14.0, 0, 7.0, 4.56, 7.2, 'liso', NEGRO);
  techo(9.5, 13.8, 4.8, 6.7, 7.02, 'concreto', 0x5e5b58);
  ventana('frente', 9.55, 13.7, 2.9, 6.4, 4.56, {vidrio: 0x6d7a78, marco: MARCO, nx: 2, ny: 2, saliente: 0.05});
  ventana('der', 4.75, 6.75, 2.9, 6.4, 13.95 + 0.05, {vidrio: 0x6d7a78, marco: MARCO, nx: 2, ny: 2, saliente: 0.05});
  // burger billboard
  pano('frente', 9.6, 13.65, 0.95, 2.78, 4.545, 'liso', 0xb08a62);
  pano('frente', 9.6, 13.65, 0.95, 1.3, 4.54, 'liso', 0x8a5c3c);
  const burger = (x, y, w, capas) => {
    const h = w * 0.13, p = 4.525;
    pano('frente', x - w * 0.45, x + w * 0.45, y, y + h, p, 'liso', 0xb8742f);
    let t = y + h;
    for (let i = 0; i < capas; i++) {
      pano('frente', x - w * 0.48, x + w * 0.48, t, t + h, p, 'liso', 0x4a2516);
      pano('frente', x - w * 0.5, x + w * 0.5, t + h, t + h * 1.45, p, 'liso', i % 2 ? 0x7f9a3a : 0xe5a52a);
      t += h * 1.45;
    }
    cuad([x - w * 0.48, t, p], [x + w * 0.48, t, p], [x + w * 0.42, t + h * 1.3, p], [x - w * 0.42, t + h * 1.3, p], 'liso', 0xc27a34);
    cuad([x - w * 0.42, t + h * 1.3, p], [x + w * 0.42, t + h * 1.3, p], [x + w * 0.22, t + h * 2, p], [x - w * 0.22, t + h * 2, p], 'liso', 0xcf8a42);
  };
  burger(10.3, 1.45, 0.95, 2);
  burger(11.65, 1.03, 1.2, 3);
  burger(11.65, 2.02, 0.85, 2);
  burger(12.95, 1.45, 1.05, 2);
  for (const [x, y] of [[10.1, 2.3], [12.75, 2.4], [10.7, 1.05]]) {
    pano('frente', x, x + 0.42, y, y + 0.24, 4.53, 'liso', 0x1c1a1a);
    pano('frente', x, x + 0.42, y - 0.1, y, 4.53, 'liso', 0xe0a020);
  }
  louver('frente', 11.9, 13.6, 0.15, 0.75, 4.56, -1);
  pano('der', 4.7, 6.8, 0.1, 2.5, 14.015, 'liso', 0x393233);

  // ---------- beige rear volumes ----------
  const F = 15.7;
  caja(0.1, 14.0, 3.0, 7.7, 6.8, F, 'concreto', BEIGE);
  caja(0.1, 14.0, 0, 3.0, 6.8, F, 'ladrillo', LADRILLO);
  parapeto(0.1, 14.0, 6.8, F, 7.7, 0.25, 0.18, BEIGE);
  techo(0.28, 13.82, 6.98, F - 0.18, 7.72, 'concreto', CUBIERTA);
  caja(14.0, 20.0, 0, 8.15, 7.2, F, 'concreto', BEIGE);
  parapeto(14.0, 20.0, 7.2, F, 8.15, 0.25, 0.18, BEIGE);
  parapeto(13.98, 20.02, 7.18, F + 0.02, 8.4, 0.05, 0.22, 0x5d584f);
  techo(14.18, 19.82, 7.38, F - 0.18, 8.17, 'concreto', CUBIERTA);

  // front of the beige block
  for (const y of [3.05, 5.4, 7.3]) pano('frente', 14, 20, y, y + 0.025, 7.19, 'liso', JBEIGE);
  for (const x of [15.2, 17.4]) pano('frente', x, x + 0.025, 3.05, 8.15, 7.19, 'liso', JBEIGE);
  pano('frente', 15.6, 20, 0, 0.45, 7.185, 'liso', 0x4a3d38);
  louver('frente', 16.1, 16.5, 6.15, 6.5, 7.2, -1);
  louver('frente', 16.1, 16.5, 4.2, 4.55, 7.2, -1);
  caja(17.85, 18.13, 3.2, 3.8, 7.02, 7.2, 'metal', 0xc3bcab);
  aviso('frente', 19.35, 19.85, 2.65, 2.9, 7.17, 'AUTOMAC', {fondo: 0x1f6b52, tinta: 0xffffff});
  // service door under a small awning
  pano('frente', 14.1, 15.5, 0, 2.3, 7.18, 'liso', 0x1d1a1a);
  inclinado(14.02, 15.9, 2.45, 6.82, 2.7, 7.2, 'metal', 0x77736a);
  caja(14.02, 15.9, 2.38, 2.46, 6.82, 7.2, 'metal', 0x5d5952);
  // 24 Horas sign box
  caja(18.0, 20.0, 7.0, 8.0, 6.92, 7.2, 'metal', 0x373538);
  aviso('frente', 18.55, 19.92, 7.15, 7.85, 6.9, '24 Horas', {fondo: 0x373538, tinta: 0xc9c9c9});
  pano('frente', 18.16, 18.5, 7.33, 7.67, 6.9, 'liso', AMARILLO);
  trazo(arcosM, 0.16, (u, v) => [18.22 + u * 0.22, 7.4 + v * 0.2, 6.885], 0x373538);

  // right side: vertical McDonald's lettering
  for (const y of [3.05, 7.0]) pano('der', 7.2, F, y, y + 0.025, 20.01, 'liso', JBEIGE);
  pano('der', 11.4, 11.425, 0, 8.15, 20.01, 'liso', JBEIGE);
  pano('der', 7.2, 10.0, 0, 0.45, 20.015, 'liso', 0x4a3d38);
  rotulo((u, v) => [20.02, 3.27 + u * 0.72, 8.32 - v * 0.72], 0x6f6a60);
  rotulo((u, v) => [20.06, 3.3 + u * 0.72, 8.27 - v * 0.72], LETRA);
  aviso('der', 7.45, 8.0, 2.35, 2.65, 20.03, 'AUTOMAC', {fondo: 0x1f6b52, tinta: 0xffffff});

  // low dark drive-thru volume with canopy
  caja(20.0, 21.0, 0, 2.9, 10.0, F, 'liso', 0x3a3231);
  caja(20.0, 21.95, 3.2, 3.5, 9.25, 13.6, 'metal', NEGRO);
  caja(20.0, 20.9, 2.9, 3.2, 10.2, 13.4, 'liso', NEGRO);
  for (const z of [9.35, 13.25]) {
    caja(21.65, 21.9, 0, 3.2, z, z + 0.25, 'liso', ROJO);
    caja(21.62, 21.93, 0, 0.2, z - 0.03, z + 0.28, 'liso', NEGRO);
  }
  ventana('der', 11.0, 12.4, 1.0, 2.2, 21.0, {vidrio: 0x4d5a60, marco: NEGRO, nx: 2, ny: 1});
  pano('der', 13.9, 15.0, 0.05, 2.2, 21.02, 'metal', 0x5a5350);

  // ---------- left side ----------
  pano('izq', 6.8, F, 3.0, 3.35, 0.085, 'liso', MARRON);
  ventana('izq', 7.3, 11.3, 4.5, 6.3, 0.1, {vidrio: VIDRIO, marco: NEGRO, nx: 5, ny: 2, saliente: 0.05});
  pano('izq', 11.9, 11.925, 3.35, 7.7, 0.085, 'liso', JBEIGE);
  pano('izq', 6.8, F, 6.8, 6.825, 0.085, 'liso', JBEIGE);
  ventana('izq', 7.3, 9.7, 0.1, 2.6, 0.1, {vidrio: 0x4d5a60, marco: NEGRO, nx: 3, ny: 2, saliente: 0.05});
  ventana('izq', 10.4, 12.8, 0.1, 2.6, 0.1, {vidrio: 0x4d5a60, marco: NEGRO, nx: 3, ny: 2, saliente: 0.05});

  // ---------- rear ----------
  for (const y of [3.05, 5.4]) pano('fondo', 0.1, 20, y, y + 0.025, F + 0.01, 'liso', JBEIGE);
  for (const x of [2.0, 5.2, 8.4, 11.6]) {
    ventana('fondo', x, x + 1.4, 4.7, 5.9, F, {vidrio: VIDRIO, marco: NEGRO, nx: 2, ny: 1});
  }
  pano('fondo', 9.0, 10.2, 0, 2.2, F + 0.02, 'metal', 0x4b4644);
  pano('fondo', 15.5, 17.7, 0, 2.5, F + 0.02, 'metal', 0x4b4644);
  louver('fondo', 12.0, 13.0, 1.7, 2.3, F, 1);
  louver('fondo', 18.3, 19.1, 6.0, 6.5, F, 1);

  // ---------- rooftop equipment ----------
  caja(3.0, 5.2, 7.7, 8.7, 9.5, 11.2, 'metal', 0x9b9b97);
  louver('frente', 3.2, 5.0, 7.95, 8.55, 9.5, -1);
  caja(8.0, 9.6, 7.7, 8.5, 11.5, 13.0, 'metal', 0x8f908d);
  caja(16.0, 17.6, 8.15, 8.95, 12.0, 13.6, 'metal', 0x9b9b97);
  // round extractor beside the stair roof
  for (let i = 0; i < 10; i++) {
    const t0 = i * Math.PI / 5, t1 = (i + 1) * Math.PI / 5;
    const p = (t, y, q) => [10.6 + Math.cos(t) * q, y, 5.8 + Math.sin(t) * q];
    cuad(p(t0, 7.0, 0.3), p(t1, 7.0, 0.3), p(t1, 7.4, 0.3), p(t0, 7.4, 0.3), 'metal', 0xb9b8b2);
    cuad(p(t0, 7.4, 0.4), p(t1, 7.4, 0.4), p(t1, 7.55, 0.02), p(t0, 7.55, 0.02), 'metal', 0xc6c5bf);
  }
}
