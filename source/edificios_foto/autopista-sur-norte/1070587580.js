export const medidas = { ancho: 16.5, fondo: 32.7, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xe6e6e3, B2 = 0xd8d8d4, GR = 0xb9b8b2, TE = 0x8d8a84, NE = 0x1b1b1d, WH = 0xf0f0ee;
  const VI = 0x4a5357, MA = 0x77787a;
  const XL = 0.5, XG = 0.9, XR = 16.2, ZG = 0.7;

  // ---------- helpers ----------
  const pt = (cara, a, y, p) => cara === 'izq' ? [p, y, a] : [a, y, p];
  // flat painted ellipse (12 sides, 5 quads)
  function mancha(cara, ca, cy, ra, ry, p, color){
    const v = [];
    for (let i = 0; i < 12; i++){
      const t = (i + 0.5) * Math.PI / 6;
      v.push(pt(cara, ca + ra * Math.cos(t), cy + ry * Math.sin(t), p));
    }
    for (let k = 0; k < 5; k++) cuad(v[k], v[k + 1], v[10 - k], v[11 - k], 'liso', color);
  }
  function trazo(cara, a0, y0, a1, y1, g, p, color){
    const dx = a1 - a0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad(pt(cara, a0 + nx, y0 + ny, p), pt(cara, a1 + nx, y1 + ny, p),
         pt(cara, a1 - nx, y1 - ny, p), pt(cara, a0 - nx, y0 - ny, p), 'liso', color);
  }
  // bubble-letter graffiti
  function grafiti(cara, a0, a1, y0, y1, p, n, borde, relleno, detalle){
    const w = (a1 - a0) / n, h = y1 - y0, cy = (y0 + y1) / 2;
    for (let i = 0; i < n; i++){
      const c = a0 + w * (i + 0.5), d = (i % 2 ? 0.05 : -0.05) * h;
      mancha(cara, c, cy + d, w * 0.62, h * 0.45, p - 0.012, borde);
    }
    for (let i = 0; i < n; i++){
      const c = a0 + w * (i + 0.5), d = (i % 2 ? 0.05 : -0.05) * h;
      mancha(cara, c, cy + d + h * 0.13, w * 0.43, h * 0.23, p - 0.02, relleno);
      mancha(cara, c + w * 0.04, cy + d - h * 0.15, w * 0.47, h * 0.23, p - 0.024, relleno);
      trazo(cara, c - w * 0.18, cy + d + h * 0.14, c + w * 0.16, cy + d + h * 0.17, h * 0.07, p - 0.03, detalle);
      trazo(cara, c - w * 0.12, cy + d - h * 0.17, c + w * 0.2, cy + d - h * 0.13, h * 0.07, p - 0.03, detalle);
    }
  }
  function garabato(cara, a0, a1, y0, y1, p, n, g, color){
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++){
      const s = ((i * 7) % 5) / 5 * 0.4;
      const lo = y0 + (y1 - y0) * s, hi = y1 - (y1 - y0) * (((i * 3) % 4) / 4 * 0.4);
      trazo(cara, a0 + w * i, i % 2 ? hi : lo, a0 + w * (i + 1), i % 2 ? lo : hi, g, p - 0.014, color);
    }
  }
  // sloped roof slab with thickness
  function losa(x0, x1, z0, y0, z1, y1, t){
    inclinado(x0, x1, y0, z0, y1, z1, 'concreto', TE);
    cuad([x0, y0 - t, z0], [x1, y0 - t, z0], [x1, y1 - t, z1], [x0, y1 - t, z1], 'liso', B2);
    pano('frente', x0, x1, y0 - t, y0, z0, 'concreto', 0xdcdcd8);
    pano('fondo', x0, x1, y1 - t, y1, z1, 'concreto', 0xdcdcd8);
    cuad([x0, y0 - t, z0], [x0, y0, z0], [x0, y1, z1], [x0, y1 - t, z1], 'concreto', 0xdcdcd8);
    cuad([x1, y0 - t, z0], [x1, y0, z0], [x1, y1, z1], [x1, y1 - t, z1], 'concreto', 0xdcdcd8);
  }

  // ---------- front volume ----------
  caja(XG, XR, 0, 2.85, ZG, 6.5, 'liso', B);
  caja(XL, XR, 2.85, 5.7, 0, 3.3, 'liso', B);
  caja(XG, XR, 2.85, 5.7, 3.3, 6.5, 'concreto', 0xdcdbd6);
  pano('frente', XL, XR, 5.7, 6.46, 0, 'liso', B);
  cuad([XL, 5.7, 0], [XL, 6.46, 0], [XL, 6.15, 3.3], [XL, 5.7, 3.3], 'liso', B);
  pano('fondo', XL, XG, 5.7, 6.15, 3.3, 'liso', B);
  cuad([XG, 5.7, 3.3], [XG, 6.15, 3.3], [XG, 5.86, 6.5], [XG, 5.7, 6.5], 'concreto', 0xdcdbd6);
  cuad([XR, 5.7, 0], [XR, 6.46, 0], [XR, 5.86, 6.5], [XR, 5.7, 6.5], 'liso', B2);
  losa(0.05, 16.5, -0.6, 6.85, 6.8, 6.15, 0.35);
  // lower edge of the projecting upper floor
  caja(XL - 0.04, XR, 2.78, 2.93, -0.04, 3.32, 'liso', B2);
  // rough chimney-like wall on the left side
  caja(XG - 0.12, XG + 0.1, 0, 5.75, 3.7, 5.6, 'concreto', 0xd2d1cb);

  // ---------- rear volume ----------
  caja(XG, XR, 0, 2.85, 6.5, 17, 'liso', B);
  caja(XL + 0.1, XR, 2.85, 5.2, 6.5, 17, 'liso', B);
  pano('frente', XL + 0.1, XR, 5.2, 6.38, 6.5, 'liso', B2);
  cuad([0.6, 5.2, 6.5], [0.6, 6.38, 6.5], [0.6, 5.25, 17], [0.6, 5.2, 17], 'liso', B);
  cuad([XR, 5.2, 6.5], [XR, 6.38, 6.5], [XR, 5.25, 17], [XR, 5.2, 17], 'liso', B2);
  pano('fondo', 0.6, XR, 5.2, 5.26, 17, 'liso', B);
  losa(0.1, 16.5, 6.2, 6.7, 17.4, 5.5, 0.3);
  caja(0.55, XR, 2.8, 2.93, 6.46, 17.04, 'liso', B2);

  // ---------- single-storey rear annex ----------
  caja(2.4, XR, 0, 2.9, 17, 31, 'liso', B);
  caja(2.0, XR, 2.9, 3.15, 17, 31.3, 'concreto', 0xdcdcd8);
  for (let i = 0; i < 5; i++){
    const z = 17.7 + i * 2.65;
    ventana('izq', z, z + 1.9, 0.9, 2.5, 2.4, {vidrio: VI, marco: 0xd0d0cc, nx: 3, ny: 2});
    caja(2.12, 2.42, 0, 2.95, z + 2.15, z + 2.4, 'liso', B2);
  }

  // ---------- main facade, upper floor ----------
  // corner window wrapping onto the side
  ventana('frente', 0.56, 1.1, 4.0, 5.9, 0, {vidrio: VI, marco: 0xa5a6a4, nx: 1, ny: 1});
  ventana('izq', 0.06, 2.4, 4.0, 5.9, XL, {vidrio: VI, marco: 0xa5a6a4, nx: 3, ny: 1});
  caja(XL - 0.16, 1.2, 3.86, 3.99, -0.14, 2.5, 'liso', WH);
  // large window
  ventana('frente', 4.4, 8.2, 3.4, 5.85, 0, {vidrio: 0x3d4745, marco: 0x55585a, nx: 1, ny: 1, saliente: 0.05});
  for (const x of [4.95, 7.6]) caja(x - 0.03, x + 0.03, 3.45, 5.8, -0.05, 0.02, 'metal', 0x55585a);
  // vertical ribs either side of it
  for (const x of [3.55, 3.85, 4.15, 8.4, 8.75, 9.1])
    caja(x, x + 0.13, 2.93, 6.42, -0.09, 0.02, 'liso', WH);
  // right-hand windows
  ventana('frente', 10.45, 12.2, 4.2, 5.95, 0, {vidrio: VI, marco: MA, nx: 3, ny: 1});
  ventana('frente', 13.75, 15.4, 4.2, 5.95, 0, {vidrio: VI, marco: MA, nx: 3, ny: 1});
  caja(10.38, 12.27, 4.1, 4.19, -0.1, 0.02, 'liso', B2);
  caja(13.68, 15.47, 4.1, 4.19, -0.1, 0.02, 'liso', B2);
  // rental banner
  caja(10.88, 14.02, 4.02, 5.28, -0.13, 0.01, 'liso', WH);
  aviso('frente', 10.92, 13.98, 4.86, 5.26, -0.145, 'ARRIENDO', {fondo: 0xf2f2f0, tinta: 0xd0262b});
  aviso('frente', 10.92, 13.98, 4.45, 4.86, -0.145, '300 2184300', {fondo: 0xf2f2f0, tinta: 0x151515});
  aviso('frente', 10.92, 13.98, 4.04, 4.45, -0.145, '6219966', {fondo: 0xf2f2f0, tinta: 0x151515});

  // upper graffiti
  garabato('frente', 0.7, 3.4, 2.98, 3.75, 0, 16, 0.12, 0x55555a);
  grafiti('frente', 1.3, 3.35, 3.85, 5.1, 0, 5, NE, 0xe3b53c, 0x8a6418);
  grafiti('frente', 5.0, 7.55, 3.85, 5.2, -0.05, 4, 0x5f8f3c, 0xe9ece8, 0x2a2d2c);
  grafiti('frente', 8.0, 9.15, 4.75, 5.35, -0.09, 2, NE, WH, 0x3a3a3c);
  grafiti('frente', 7.95, 9.0, 4.15, 4.75, -0.09, 2, NE, WH, 0x3a3a3c);
  garabato('frente', 8.9, 9.75, 4.0, 4.25, -0.09, 8, 0.035, NE);
  grafiti('frente', 9.95, 13.3, 2.98, 3.95, 0, 6, NE, 0x4a4b4e, 0xdedfe0);
  garabato('frente', 13.45, 14.6, 3.35, 3.95, 0, 9, 0.05, NE);
  garabato('frente', 3.62, 3.95, 4.2, 5.1, -0.09, 5, 0.035, NE);

  // ---------- main facade, ground floor ----------
  // blue graffiti wall and glazed shopfront
  grafiti('frente', 1.0, 1.95, 0.5, 1.9, ZG, 2, 0x1f3f78, 0x3f8fd0, 0xd8e6ee);
  garabato('frente', 1.0, 1.95, 1.95, 2.45, ZG, 7, 0.05, 0x8b3d8a);
  ventana('frente', 2.1, 3.5, 0.5, 2.55, ZG, {vidrio: 0x353c3e, marco: 0x5b5d5e, nx: 3, ny: 1});
  grafiti('frente', 2.2, 3.4, 0.8, 1.7, ZG - 0.05, 3, 0x2a2d2e, 0xcfd3d2, 0x4a4f50);
  // pier and entrance door
  caja(3.6, 4.15, 0, 2.8, ZG - 0.12, ZG + 0.05, 'liso', B);
  aviso('frente', 3.68, 4.07, 1.65, 2.05, ZG - 0.14, 'P', {fondo: 0xdfe3df, tinta: 0x3d6a4a});
  ventana('frente', 4.3, 5.25, 0.45, 2.6, ZG, {vidrio: 0x3c4548, marco: 0x8b8c8a, nx: 2, ny: 1});
  for (const y of [0.95, 1.6]) {
    pano('frente', 4.45, 5.1, y, y + 0.5, ZG - 0.075, 'liso', 0xdfe6df);
    garabato('frente', 4.55, 5.0, y + 0.1, y + 0.4, ZG - 0.075, 4, 0.04, 0x4d7a5a);
  }
  // blue bird mural
  mancha('frente', 5.95, 1.35, 0.52, 0.6, ZG - 0.012, 0x1d3a86);
  cuad([5.45, 1.4, ZG - 0.014], [5.42, 2.5, ZG - 0.014], [5.85, 1.95, ZG - 0.014], [6.0, 1.3, ZG - 0.014], 'liso', 0x1d3a86);
  cuad([5.85, 1.5, ZG - 0.014], [6.1, 2.3, ZG - 0.014], [6.5, 2.05, ZG - 0.014], [6.4, 1.4, ZG - 0.014], 'liso', 0x1d3a86);
  mancha('frente', 5.98, 1.35, 0.36, 0.4, ZG - 0.022, 0x3f86d2);
  trazo('frente', 5.6, 1.15, 6.3, 1.4, 0.13, ZG - 0.03, 0xd9772f);
  trazo('frente', 5.65, 1.55, 5.55, 2.2, 0.1, ZG - 0.03, 0x62b0e6);
  // white fin
  caja(6.72, 6.9, 0, 2.8, 0.05, ZG + 0.05, 'liso', WH);
  garabato('frente', 7.05, 7.35, 0.9, 2.1, ZG, 5, 0.05, NE);
  garabato('frente', 7.5, 8.6, 1.95, 2.45, ZG, 9, 0.05, 0xd8564e);
  garabato('frente', 7.4, 8.7, 0.9, 1.6, ZG, 8, 0.06, 0x3a3a3d);
  garabato('frente', 6.4, 7.9, 2.96, 3.2, 0, 12, 0.04, NE);
  // yellow poster
  pano('frente', 8.9, 9.95, 1.95, 2.5, ZG - 0.02, 'liso', 0xe2cf3a);
  garabato('frente', 9.0, 9.85, 2.05, 2.4, ZG - 0.02, 8, 0.03, 0x6b6430);
  garabato('frente', 10.0, 10.8, 2.2, 2.6, ZG, 7, 0.04, NE);
  // high horizontal window
  ventana('frente', 10.9, 12.85, 1.95, 2.65, ZG, {vidrio: 0x5b6c74, marco: 0x8d8f8f, nx: 2, ny: 1});
  garabato('frente', 10.9, 12.8, 0.7, 1.75, ZG, 9, 0.11, NE);
  // white louvred doors
  caja(13.25, 15.95, 0, 2.6, ZG - 0.05, ZG + 0.02, 'liso', 0xcfcfca);
  for (let i = 0; i < 4; i++){
    const a = 13.33 + i * 0.65;
    caja(a, a + 0.59, 0.08, 2.52, ZG - 0.08, ZG - 0.04, 'liso', WH);
    for (let j = 0; j < 14; j++)
      pano('frente', a + 0.09, a + 0.5, 0.25 + j * 0.155, 0.3 + j * 0.155, ZG - 0.085, 'liso', 0xa9a9a4);
  }
  garabato('frente', 13.0, 16.0, 1.45, 2.4, ZG - 0.085, 13, 0.07, NE);
  garabato('frente', 13.7, 16.1, 0.5, 1.4, ZG - 0.085, 11, 0.06, NE);
  // vent grilles above the doors
  for (const x of [13.5, 14.6]) caja(x, x + 0.7, 2.63, 2.76, ZG - 0.04, ZG + 0.02, 'metal', 0x8a8b88);

  // entrance landing, steps and ramp
  caja(2.7, 5.4, 0, 0.42, -0.9, ZG + 0.02, 'concreto', GR);
  for (let i = 0; i < 3; i++)
    caja(1.8 + i * 0.3, 2.75, 0, 0.105 * (i + 1), -0.9, ZG + 0.02, 'concreto', 0xc4c2ba);
  cuad([5.4, 0.42, -0.9], [8.2, 0.02, -0.9], [8.2, 0.02, ZG], [5.4, 0.42, ZG], 'concreto', GR);
  cuad([5.4, 0, -0.9], [8.2, 0, -0.9], [8.2, 0.02, -0.9], [5.4, 0.42, -0.9], 'liso', B2);
  cuad([5.4, 0.42, -0.9], [8.2, 0.02, -0.9], [8.2, 0.14, -0.92], [5.4, 0.54, -0.92], 'liso', WH);
  caja(2.7, 5.4, 0, 0.54, -1.0, -0.88, 'liso', WH);

  // ---------- left side ----------
  ventana('izq', 0.95, 3.2, 0.45, 2.6, XG, {vidrio: 0x3a3f41, marco: 0x9a9b98, nx: 4, ny: 1});
  grafiti('izq', 1.15, 3.0, 0.75, 2.1, XG - 0.05, 4, 0x5e2020, 0xa8463f, 0xd9b9b0);
  // green street-name plates
  aviso('izq', 0.25, 1.05, 3.2, 3.45, XL - 0.02, 'CALLE', {fondo: 0x2f6b4a, tinta: 0xf0f0f0});
  aviso('izq', 1.45, 2.0, 3.2, 3.42, XL - 0.02, 'BOGOTA', {fondo: 0xe8e8e8, tinta: 0x2f6b4a});
  // rear volume windows
  ventana('izq', 6.8, 7.8, 3.75, 5.3, 0.6, {vidrio: VI, marco: 0xa5a6a4, nx: 2, ny: 1});
  ventana('izq', 9.1, 10.3, 3.7, 5.2, 0.6, {vidrio: VI, marco: 0xa5a6a4, nx: 2, ny: 1});
  ventana('izq', 10.9, 12.3, 3.7, 5.2, 0.6, {vidrio: VI, marco: 0xa5a6a4, nx: 2, ny: 1});
  ventana('izq', 14.2, 15.6, 3.7, 4.95, 0.6, {vidrio: VI, marco: 0xa5a6a4, nx: 2, ny: 1});
  caja(0.5, 0.62, 3.58, 3.69, 9.0, 12.4, 'liso', WH);
  ventana('izq', 7.7, 9.3, 0.7, 2.5, XG, {vidrio: VI, marco: 0xa5a6a4, nx: 2, ny: 1});
  ventana('izq', 9.8, 12.8, 0.7, 2.5, XG, {vidrio: VI, marco: 0xa5a6a4, nx: 4, ny: 1});
  grafiti('izq', 10.0, 12.7, 0.6, 1.95, XG - 0.05, 4, 0x2c5f8c, 0xdfa53a, 0x7a4d1c);
  ventana('izq', 14.2, 15.8, 0.9, 2.4, XG, {vidrio: VI, marco: 0xa5a6a4, nx: 2, ny: 1});
  garabato('izq', 13.1, 14.0, 1.2, 2.0, XG, 6, 0.05, 0xb0455a);

  // ---------- back ----------
  for (const x of [1.8, 5.4, 9.0, 12.6])
    ventana('fondo', x, x + 1.8, 3.75, 4.95, 17, {vidrio: VI, marco: 0xa5a6a4, nx: 3, ny: 1});
  for (const x of [3.4, 6.6, 12.8])
    ventana('fondo', x, x + 1.9, 0.9, 2.4, 31, {vidrio: VI, marco: 0xd0d0cc, nx: 3, ny: 1});
  caja(10.2, 11.2, 0, 2.2, 30.95, 31.06, 'metal', 0x6d706f);

  // ---------- right side: blank party wall, slim details ----------
  caja(XR - 0.02, XR + 0.06, 0, 5.8, 0.75, 0.87, 'metal', 0xb5b5b0);
  // floodlight on the front eave
  caja(14.0, 14.45, 6.84, 6.89, -0.58, -0.3, 'metal', 0x3a3b3d);
}
