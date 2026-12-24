export const medidas = { ancho: 25.7, fondo: 11, alto: 10.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb87750, LAD2 = 0xa9663f, BASE = 0x4d3f3e, FASCIA = 0x5d5250;
  const ROJO = 0xb8323f, ROJO2 = 0x7d2029, BLANCO = 0xd9dbdc, GRIS = 0x9b9fa1;
  const OSC = 0x2b282a, LAMA = 0x514b4b, VID = 0x2c3336, AMAR = 0xe0ac22;

  // ---------- 1. Brick volume ----------
  caja(0.3, 13, 0, 7.7, 2.3, 10.9, 'ladrillo', LAD);
  caja(0.3, 1.9, 1.65, 6.3, 1.7, 2.3, 'ladrillo', LAD);
  caja(10.4, 13, 1.65, 6.3, 1.7, 2.3, 'ladrillo', LAD);
  caja(0.3, 13, 6.3, 8.3, 1.7, 2.3, 'ladrillo', LAD);
  caja(0.3, 13, 0, 1.65, 1.66, 2.3, 'liso', BASE);
  // parapet and roof
  caja(0.3, 0.6, 7.7, 8.3, 2.3, 10.9, 'ladrillo', LAD);
  caja(12.7, 13, 7.7, 8.3, 2.3, 10.9, 'ladrillo', LAD);
  caja(0.6, 12.7, 7.7, 8.3, 10.6, 10.9, 'ladrillo', LAD);
  caja(0.3, 13, 8.3, 8.35, 1.68, 2.3, 'ladrillo', LAD2);
  techo(0.6, 12.7, 2.3, 10.6, 7.72, 'concreto', 0x77756f);
  caja(3, 5, 7.7, 8.7, 6, 7.6, 'metal', GRIS);
  caja(7.5, 9, 7.7, 8.6, 6.5, 8, 'metal', 0x8b8f90);
  // soldier course above the opening
  pano('frente', 1.9, 10.4, 6.3, 6.62, 1.685, 'ladrillo', LAD2);
  for (let i = 1; i < 56; i++) {
    const x = 1.9 + i * 8.5 / 56;
    pano('frente', x - 0.008, x + 0.008, 6.3, 6.62, 1.68, 'liso', 0xc79b7c);
  }
  // tile joints on the plinth
  for (let i = 1; i < 21; i++) {
    const x = 0.3 + i * 12.7 / 21;
    pano('frente', x - 0.006, x + 0.006, 0, 1.65, 1.652, 'liso', 0x3d3131);
  }
  for (const y of [0.55, 1.1]) pano('frente', 0.3, 13, y - 0.006, y + 0.006, 1.652, 'liso', 0x3d3131);
  // gravel bed, light edge and plants
  caja(1.9, 10.4, 1.65, 1.78, 1.74, 2.3, 'concreto', 0xc9c0b2);
  caja(1.9, 10.4, 1.65, 1.69, 1.65, 1.74, 'liso', 0xbdb6ac);
  for (const x of [2.5, 3.6, 5.2, 6.4, 8.0, 9.0, 9.9]) {
    for (let k = -2; k <= 2; k++) {
      const h = 0.5 - Math.abs(k) * 0.08;
      cuad([x + k * 0.02 - 0.03, 1.77, 1.98], [x + k * 0.02 + 0.03, 1.77, 1.98],
        [x + k * 0.1 + 0.008, 1.77 + h, 1.95], [x + k * 0.1 - 0.008, 1.77 + h, 1.95], 'liso', 0x66764a);
    }
  }
  // recessed fascia and shop window
  caja(1.9, 10.4, 4.65, 6.3, 2.12, 2.3, 'liso', FASCIA);
  ventana('frente', 1.9, 4.6, 1.78, 4.65, 2.3, {vidrio: VID, marco: 0x3a3838, nx: 2});
  ventana('frente', 4.6, 9.1, 1.78, 4.65, 2.3, {vidrio: 0x9fb5b2, marco: 0x8c9a98, nx: 3});
  ventana('frente', 9.1, 10.4, 1.78, 4.65, 2.3, {vidrio: VID, marco: 0x3a3838});
  // window posters
  const POS = 0xc6d9d5;
  for (let i = 0; i < 3; i++) pano('frente', 4.62 + i * 1.5, 6.08 + i * 1.5, 1.82, 4.6, 2.22, 'liso', POS);
  pano('frente', 5.05, 5.65, 3.45, 4.05, 2.205, 'liso', 0xc4262e);
  aviso('frente', 4.72, 5.98, 2.92, 3.25, 2.2, 'McCOMBO', {fondo: POS, tinta: 0x222222});
  aviso('frente', 4.95, 5.75, 2.74, 2.91, 2.2, 'DEL DÍA', {fondo: POS, tinta: 0x222222});
  aviso('frente', 4.68, 6.02, 2.34, 2.72, 2.2, '$19.900', {fondo: POS, tinta: 0xc4262e});
  const comida = (x, y, t) => {
    pano('frente', x - 0.36, x - 0.16, y, y + 0.28, 2.205, 'liso', 0xc8362c);
    pano('frente', x + 0.14, x + 0.38, y + 0.05, y + 0.34, 2.205, 'liso', 0x50251f);
    pano('frente', x - 0.22, x + 0.2, y, y + 0.09, 2.2, 'liso', 0xc98a45);
    pano('frente', x - 0.24, x + 0.22, y + 0.09, y + 0.16, 2.2, 'liso', 0x6d7a34);
    pano('frente', x - 0.2, x + 0.18, y + 0.16, y + 0.29, 2.2, 'liso', 0xd39a52);
    aviso('frente', x - 0.45, x + 0.45, y - 0.21, y - 0.03, 2.2, t, {fondo: POS, tinta: 0xd9a41c});
  };
  ['LUNES', 'MARTES', 'MIÉRCOLES', 'JUEVES'].forEach((t, i) => comida(6.85, 4.18 - i * 0.63, t));
  ['VIERNES', 'SÁBADO', 'DOMINGO'].forEach((t, i) => comida(8.35, 3.9 - i * 0.64, t));

  // main canopy
  caja(1.75, 10.55, 4.98, 5.14, 0.8, 0.88, 'metal', BLANCO);
  caja(1.9, 10.4, 4.94, 5.06, 2.02, 2.12, 'metal', GRIS);
  for (let i = 0; i < 4; i++) caja(1.8, 10.5, 5.02, 5.06, 1.05 + i * 0.25, 1.17 + i * 0.25, 'metal', 0xb9bdbe);
  for (const x of [1.95, 4.0, 6.1, 8.2, 10.28]) {
    caja(x, x + 0.07, 4.94, 5.08, 0.85, 2.12, 'metal', GRIS);
  }
  for (const x of [2.9, 5.1, 7.2, 9.3]) {
    caja(x - 0.03, x + 0.03, 5.0, 5.1, 0.85, 2.12, 'metal', GRIS);
    cuad([x - 0.012, 5.12, 0.88], [x + 0.012, 5.12, 0.88], [x + 0.012, 6.2, 2.12], [x - 0.012, 6.2, 2.12], 'metal', 0xb5b5b5);
  }

  // ---------- 2. Raised lettering ----------
  const trazo = (pts, ox, oy, s, g, zf, zb, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      let ax = ox + pts[i][0] * s, ay = oy + pts[i][1] * s;
      let bx = ox + pts[i + 1][0] * s, by = oy + pts[i + 1][1] * s;
      const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L;
      const e = g * 0.22, nx = -uy * g / 2, ny = ux * g / 2;
      ax -= ux * e; ay -= uy * e; bx += ux * e; by += uy * e;
      cuad([ax + nx, ay + ny, zf], [bx + nx, by + ny, zf], [bx - nx, by - ny, zf], [ax - nx, ay - ny, zf], 'liso', col);
      cuad([ax + nx, ay + ny, zf], [bx + nx, by + ny, zf], [bx + nx, by + ny, zb], [ax + nx, ay + ny, zb], 'liso', 0x8f9394);
      cuad([ax - nx, ay - ny, zf], [bx - nx, by - ny, zf], [bx - nx, by - ny, zb], [ax - nx, ay - ny, zb], 'liso', 0x6d7072);
    }
  };
  const arco = (cx, cy, rx, ry, d0, d1, n) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const t = (d0 + (d1 - d0) * i / n) * Math.PI / 180;
      r.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    return r;
  };
  const letras = [
    [0.8, [[[0, 0], [0, 1], [0.4, 0.1], [0.8, 1], [0.8, 0]]]],
    [0.5, [arco(0.28, 0.34, 0.28, 0.34, 45, 315, 8)]],
    [0.65, [[[0, 0], [0, 1], [0.3, 1], [0.57, 0.82], [0.65, 0.5], [0.57, 0.18], [0.3, 0], [0, 0]]]],
    [0.6, [arco(0.3, 0.34, 0.3, 0.34, 0, 360, 10)]],
    [0.48, [[[0, 0], [0, 0.68]], [[0, 0.5], [0.15, 0.66], [0.35, 0.66], [0.48, 0.5], [0.48, 0]]]],
    [0.48, [[[0.04, 0.55], [0.18, 0.68], [0.38, 0.67], [0.48, 0.52], [0.48, 0]],
      [[0.48, 0.38], [0.15, 0.35], [0.02, 0.2], [0.1, 0.03], [0.3, 0.02], [0.48, 0.15]]]],
    [0, [[[0, 0], [0, 1]]]],
    [0.58, [arco(0.29, 0.34, 0.29, 0.34, 0, 360, 10), [[0.58, 0], [0.58, 1]]]],
    [0.05, [[[0.06, 1.02], [0, 0.78]]]],
    [0.48, [[[0.47, 0.54], [0.35, 0.68], [0.12, 0.67], [0.03, 0.52], [0.14, 0.39], [0.36, 0.32], [0.48, 0.17], [0.38, 0.02], [0.12, 0], [0, 0.14]]]]
  ];
  let lx = 3.4;
  const esc = 0.73;
  for (const [w, trazos] of letras) {
    for (const t of trazos) trazo(t, lx, 6.86, esc, 0.145, 1.55, 1.7, 0xe2e4e5);
    lx += (w + 0.3) * esc;
  }

  // ---------- 3. Rear link and dessert kiosk ----------
  caja(13, 17.4, 0, 5.7, 4.5, 10.9, 'concreto', 0x565150);
  techo(13, 17.4, 4.5, 10.9, 5.72, 'concreto', 0x6f6d69);
  caja(13.6, 14.9, 5.7, 6.5, 7, 8.4, 'metal', GRIS);
  caja(13, 15, 0, 1.22, 1.72, 4.5, 'liso', BASE);
  caja(13, 15, 1.22, 3.45, 3.3, 4.5, 'liso', 0x5e2228);
  caja(13, 15, 3.45, 6.0, 1.9, 4.5, 'liso', 0xa9adaf);
  caja(13.05, 14.95, 1.2, 1.28, 1.6, 2.2, 'liso', 0xd8d6d0);
  aviso('frente', 13.15, 14.85, 0.28, 1.17, 1.7, 'McFlurry', {fondo: 0x8fc3d6, tinta: 0x4a2618});
  caja(13, 13.07, 0.2, 3.45, 1.64, 1.9, 'metal', GRIS);
  caja(14.93, 15, 0.2, 3.45, 1.64, 1.9, 'metal', GRIS);
  caja(13.07, 14.93, 0.2, 0.27, 1.66, 1.74, 'metal', GRIS);
  // sign and menu boards
  caja(13.07, 14.93, 3.18, 3.45, 1.95, 2.1, 'liso', 0x4a2024);
  aviso('frente', 13.2, 14.8, 3.2, 3.42, 1.93, 'POSTRES', {fondo: 0x4a2024, tinta: 0xe6e6e6});
  caja(13.05, 14.6, 2.45, 2.98, 3.2, 3.3, 'liso', 0x1d1d1f);
  for (let i = 0; i < 4; i++) {
    const x = 13.09 + i * 0.38;
    pano('frente', x, x + 0.34, 2.5, 2.93, 3.19, 'liso', 0xc9d3d6);
    pano('frente', x + 0.1, x + 0.24, 2.55, 2.8, 3.18, 'liso', i % 2 ? 0xb58a55 : 0x7a4a2c);
  }
  // roller shutter and white slats
  caja(13, 15, 3.42, 3.8, 1.7, 1.9, 'metal', 0xb4b7b8);
  for (let i = 0; i < 4; i++) pano('frente', 13, 15, 3.49 + i * 0.09, 3.505 + i * 0.09, 1.69, 'liso', 0x7c8082);
  for (let i = 0; i < 9; i++) {
    const y = 3.86 + i * 0.325;
    caja(13, 15, y, y + 0.2, 1.62, i > 6 ? 1.72 : 1.9, 'metal', BLANCO);
    inclinado(13, 15, y, 1.6, y + 0.2, 1.68, 'liso', 0xe6e8e8);
  }
  caja(14.9, 15, 3.8, 6.68, 1.7, 1.9, 'metal', GRIS);
  // kiosk canopy
  caja(13.05, 15.95, 5.08, 5.2, 0.55, 0.62, 'metal', BLANCO);
  caja(13.05, 13.12, 5.08, 5.18, 0.62, 1.65, 'metal', GRIS);
  caja(15.88, 15.95, 5.08, 5.18, 0.62, 1.65, 'metal', GRIS);
  caja(14.94, 15, 5.08, 5.18, 0.62, 1.65, 'metal', GRIS);
  caja(13.12, 15.88, 5.12, 5.16, 0.62, 1.64, 'metal', 0xb7bdbf);

  // ---------- 4. Red tower ----------
  caja(15, 15.9, 0, 10.46, 1.3, 4.8, 'liso', ROJO);
  caja(14.98, 15.92, 10.44, 10.5, 1.28, 4.82, 'liso', ROJO2);
  caja(14.98, 15.93, 0, 1.65, 1.27, 4.5, 'liso', BASE);
  caja(14.97, 15.94, 1.65, 1.68, 1.26, 4.5, 'metal', GRIS);
  for (const y of [3.95, 6.2, 8.1]) caja(14.99, 15.91, y, y + 0.035, 1.29, 4.81, 'liso', ROJO2);
  // golden arches
  const arcos = (P, w, h, d) => {
    const n = 14, f = u => 1 - Math.pow(Math.abs(u), 2.6);
    for (const c of [-w / 4, w / 4]) {
      const ro = w * 0.29, ri = w * 0.17;
      for (let i = 0; i < n; i++) {
        const u = -1 + 2 * i / n, v = -1 + 2 * (i + 1) / n;
        const a = [c + u * ro, h * f(u)], b = [c + v * ro, h * f(v)];
        const e = [c + v * ri, h * 0.9 * f(v)], g = [c + u * ri, h * 0.9 * f(u)];
        cuad(P(a[0], a[1], d), P(b[0], b[1], d), P(e[0], e[1], d), P(g[0], g[1], d), 'liso', AMAR);
        cuad(P(a[0], a[1], d), P(b[0], b[1], d), P(b[0], b[1], 0), P(a[0], a[1], 0), 'liso', 0xb98a1c);
        cuad(P(g[0], g[1], d), P(e[0], e[1], d), P(e[0], e[1], 0), P(g[0], g[1], 0), 'liso', 0xa67a18);
      }
    }
  };
  arcos((s, y, d) => [15 - d, 8.4 + y, 2.95 + s], 1.75, 1.6, 0.14);
  arcos((s, y, d) => [15.9 + d, 8.4 + y, 2.95 + s], 1.75, 1.6, 0.14);
  arcos((s, y, d) => [5.35 + s, 3.55 + y, 2.205 - d], 0.4, 0.38, 0.015);

  // ---------- 5. Entrance ----------
  for (let i = 0; i < 6; i++) {
    const z = 1.2 + i * 0.3;
    caja(15.9, 17.4, i * 0.2, (i + 1) * 0.2, z, 4.5, 'liso', 0x3f3636);
    caja(15.94, 17.4, (i + 1) * 0.2 - 0.03, (i + 1) * 0.2 + 0.005, z - 0.01, z + 0.05, 'metal', 0xa5a5a5);
  }
  ventana('frente', 15.95, 17.35, 1.2, 3.5, 4.5, {vidrio: VID, marco: 0x4a4a4c, nx: 2});
  aviso('der', 1.7, 2.5, 1.75, 3.2, 15.93, 'McCafé', {fondo: 0xd8d2ca, tinta: 0xb3262e});
  caja(15.9, 17.45, 4.2, 4.3, 1.1, 4.5, 'metal', 0xaeb3b5);
  caja(15.9, 17.5, 4.16, 4.34, 1.04, 1.1, 'metal', BLANCO);

  // ---------- 6. Dark slatted pavilion ----------
  caja(17.4, 25.68, 0, 1.5, 0.65, 10.9, 'liso', BASE);
  caja(17.4, 25.69, 1.5, 1.54, 0.63, 0.75, 'liso', 0x8d8482);
  for (let i = 1; i < 14; i++) {
    const x = 17.4 + i * 8.28 / 14;
    pano('frente', x - 0.006, x + 0.006, 0, 1.5, 0.642, 'liso', 0x3d3131);
  }
  pano('frente', 17.4, 25.68, 0.74, 0.752, 0.642, 'liso', 0x3d3131);
  caja(17.5, 25.5, 1.5, 3.5, 2.1, 10.85, 'liso', OSC);
  caja(17.5, 25.55, 3.5, 5.9, 1.68, 10.85, 'liso', OSC);
  // slats that wrap the full upper volume
  for (let i = 0; i < 17; i++) {
    const y = 3.5 + i * 0.147;
    caja(17.4, 25.65, y, y + 0.105, 1.6, 10.94, 'metal', LAMA);
  }
  techo(17.6, 25.45, 1.8, 10.75, 5.98, 'concreto', 0x55524f);
  caja(17.4, 25.65, 5.95, 6.0, 1.6, 1.8, 'metal', 0x3a3637);
  caja(21.68, 21.72, 3.5, 5.97, 1.585, 1.7, 'liso', 0x1d1b1c);
  for (const x of [18.6, 24.6]) caja(x, x + 0.25, 6.0, 6.1, 1.62, 1.8, 'metal', 0x2a2a2a);
  caja(19.5, 21.3, 5.9, 6.8, 6, 7.6, 'metal', GRIS);
  caja(22.6, 23.8, 5.9, 6.6, 7, 8.2, 'metal', 0x85898a);
  // slatted lower piers
  caja(17.5, 18.2, 1.5, 3.5, 1.7, 2.1, 'liso', OSC);
  caja(25.15, 25.55, 1.5, 3.5, 1.7, 2.1, 'liso', OSC);
  for (let i = 0; i < 13; i++) {
    const y = 1.56 + i * 0.149;
    caja(17.4, 18.3, y, y + 0.105, 1.6, 4.5, 'metal', LAMA);
    caja(25.08, 25.65, y, y + 0.105, 1.6, 2.5, 'metal', LAMA);
    caja(25.3, 25.65, y, y + 0.105, 6.6, 10.94, 'metal', LAMA);
  }
  // recessed glazing
  ventana('frente', 18.3, 25.08, 1.55, 3.5, 2.1, {vidrio: 0x4b5a5c, marco: 0x4a4848, nx: 4});
  caja(18.3, 18.65, 1.5, 3.5, 1.9, 2.1, 'liso', 0x5b5857);
  caja(24.6, 24.95, 1.5, 3.5, 1.9, 2.1, 'liso', 0x5b5857);
  ventana('der', 2.5, 6.6, 1.55, 3.5, 25.5, {vidrio: 0x4b5a5c, marco: 0x4a4848, nx: 3});
  aviso('frente', 21.75, 22.4, 2.75, 3.35, 2.02, 'BIG MAC', {fondo: 0xc9a26a, tinta: 0x3a1f16});
  pano('frente', 21.75, 22.4, 2.1, 2.75, 2.02, 'liso', 0x9a6a3c);
  // planter hedge
  for (let i = 0; i < 24; i++) {
    const x = 17.75 + i * 0.325;
    const h = 0.55 + 0.1 * Math.sin(i * 2.3) + 0.05 * Math.sin(i * 5.1);
    const q = 0.05 * Math.sin(i * 3.7);
    caja(x, x + 0.34, 1.5, 1.5 + h, 0.8 + q, 1.5 + q, 'concreto', [0x8d9130, 0xa3a138, 0x7c842c][i % 3]);
  }

  // ---------- 7. Back facade ----------
  rejilla(1.2, 12.2, 4.4, 6.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1 - 0.4, 10.9, {vidrio: VID, marco: 0x4a4848, nx: 2});
  }, {margenX: 0.6, margenY: 0});
  pano('fondo', 14.4, 15.6, 0, 2.3, 10.92, 'metal', 0x6d7072);
  pano('fondo', 14.98, 15.02, 0, 2.3, 10.93, 'liso', 0x3a3a3a);
}
