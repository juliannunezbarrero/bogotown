export const medidas = { ancho: 55, fondo: 25.8, alto: 12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xf0eeea, TEJA = 0xa8735a, TEJA2 = 0x7f5343, MADERA = 0x6b4630;
  const VID = 0x3a444a, PIEDRA = 0x8a7758, ALB = 0xb9ad94, NEGRO = 0x24282b;
  const PASTO = 0x6f8f3a, G = 4.2;
  const hash = (i, j) => {
    const s = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
    return s - Math.floor(s);
  };

  // ---------- Terraced ground that carries the house ----------
  function terraza(x0, x1, color) {
    caja(x0, x1, 0, 3.4, 0.4, 14, 'concreto', PIEDRA);
    caja(x0, x1, 0, G, 14, 25.8, 'concreto', PIEDRA);
    inclinado(x0, x1, 3.42, 0.4, G + 0.02, 14, 'liso', color);
    techo(x0, x1, 14, 25.8, G + 0.02, 'liso', color);
    for (const x of [x0, x1]) {
      cuad([x, 3.3, 0.4], [x, 3.42, 0.4], [x, G, 14], [x, 3.3, 14], 'concreto', PIEDRA);
    }
  }
  terraza(0, 31, PASTO);
  terraza(36.5, 55, 0x4a6130);
  // driveway behind the gate
  caja(31, 36.5, 0, 0.06, 0, 1.6, 'concreto', 0x8f8d80);
  inclinado(31, 36.5, 0.06, 1.6, G, 14, 'concreto', 0x8f8d80);
  caja(31, 36.5, 0, G, 14, 25.8, 'concreto', 0x8f8d80);

  // ---------- Irregular stone wall along the street ----------
  const tonos = [0xb29a6c, 0xa48f6c, 0x968672, 0xc0a469, 0x8d8070, 0xb8a888, 0xa98350, 0x9c8e78, 0xc4b494, 0x94704e];
  const tramos = [[0, 17, 3.9], [17, 24, 3.6], [24, 31, 3.35], [36.5, 55, 3.4]];
  tramos.forEach((t, k) => {
    const x0 = t[0], x1 = t[1], h = t[2];
    caja(x0, x1, 0, h, 0, 0.42, 'concreto', 0x776850);
    const nx = Math.round((x1 - x0) / 0.54), ny = 7;
    const dx = (x1 - x0) / nx, dy = h / ny;
    const P = (i, j) => {
      const jx = (i === 0 || i === nx) ? 0 : (hash(i + k * 97, j + 3) - 0.5) * 0.62;
      const jy = (j === 0 || j === ny) ? 0 : (hash(i + k * 97 + 41, j + 19) - 0.5) * 0.62;
      return [x0 + (i + jx) * dx, (j + jy) * dy];
    };
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const q = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)];
      const cx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4;
      const cy = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
      const r = q.map(p => [cx + (p[0] - cx) * 0.94, cy + (p[1] - cy) * 0.94, -0.02]);
      const c = tonos[Math.floor(hash(i * 3 + k * 31, j * 7 + 5) * tonos.length) % tonos.length];
      cuad(r[0], r[1], r[2], r[3], 'concreto', c);
    }
    caja(x0, x1, h, h + 0.1, -0.07, 0.48, 'concreto', ALB);
    const f0 = k === 3 ? 41.1 : x0 + 0.05;
    baranda('frente', f0, x1 - 0.05, h + 0.1, 0.25, { alto: 1.0, color: NEGRO, cada: 0.22 });
  });

  // ---------- Vehicle gate ----------
  caja(31, 36.5, 0.06, 3.0, 1.1, 1.22, 'metal', 0x2c3135);
  caja(31, 36.5, 2.92, 3.06, 1.02, 1.28, 'metal', 0x22272a);
  caja(31, 36.5, 0.06, 0.2, 1.03, 1.26, 'metal', 0x22272a);
  for (let i = 0; i < 24; i++) {
    const x = 31.1 + i * 0.226;
    caja(x, x + 0.09, 0.2, 2.92, 1.04, 1.1, 'metal', 0x363c41);
  }
  caja(34.6, 34.68, 0.1, 2.92, 1.0, 1.1, 'metal', 0x16191b);
  caja(36.32, 36.5, 0, 3.1, 1.0, 1.3, 'metal', 0x22272a);
  caja(31, 31.15, 0, 3.1, 1.0, 1.3, 'metal', 0x22272a);

  // ---------- Roof helpers ----------
  // hip roof, bounds include the eaves
  function cuatroAguas(x0, x1, z0, z1, y, h, col, col2, paso) {
    caja(x0, x1, y - 0.14, y, z0, z1, 'liso', col2);
    const run = Math.min((z1 - z0) / 2, (x1 - x0) / 2 - 0.2);
    const a = x0 + run, b = x1 - run, zm = (z0 + z1) / 2, c = zm - 0.08, d = zm + 0.08, t = y + h;
    cuad([x0, y, z0], [x1, y, z0], [b, t, c], [a, t, c], 'liso', col);
    cuad([x1, y, z1], [x0, y, z1], [a, t, d], [b, t, d], 'liso', col);
    cuad([x0, y, z1], [x0, y, z0], [a, t, c], [a, t, d], 'liso', col);
    cuad([x1, y, z0], [x1, y, z1], [b, t, d], [b, t, c], 'liso', col);
    techo(a, b, c, d, t, 'liso', col2);
    const n = Math.floor((x1 - x0) / paso);
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      const s = Math.min(1, (x - x0 - 0.06) / run, (x1 - x - 0.06) / run);
      if (s < 0.05) continue;
      cuad([x - 0.05, y + 0.03, z0], [x + 0.05, y + 0.03, z0],
           [x + 0.05, y + 0.03 + h * s, z0 + (c - z0) * s], [x - 0.05, y + 0.03 + h * s, z0 + (c - z0) * s], 'liso', col2);
    }
  }
  // gable roof with its ridge running to the back
  function dosAguas(x0, x1, z0, z1, y, h, vuelo) {
    const m = (x0 + x1) / 2, a = x0 - vuelo, b = x1 + vuelo, yb = y - vuelo * h / (m - x0);
    for (const z of [z0, z1]) {
      cuad([x0, y, z], [x1, y, z], [m + 0.05, y + h - 0.02, z], [m - 0.05, y + h - 0.02, z], 'liso', BLANCO);
    }
    const f = z0 - vuelo, g = z1 + vuelo;
    cuad([a, yb, f], [m, y + h, f], [m, y + h, g], [a, yb, g], 'liso', TEJA);
    cuad([b, yb, f], [m, y + h, f], [m, y + h, g], [b, yb, g], 'liso', TEJA);
    cuad([a, yb - 0.16, f], [m, y + h - 0.16, f], [m, y + h, f], [a, yb, f], 'liso', TEJA2);
    cuad([b, yb - 0.16, f], [m, y + h - 0.16, f], [m, y + h, f], [b, yb, f], 'liso', TEJA2);
    caja(m - 0.1, m + 0.1, y + h - 0.08, y + h + 0.05, f, g, 'liso', TEJA2);
    for (let i = 1; i < 22; i++) {
      const z = f + (g - f) * i / 22;
      cuad([a, yb + 0.03, z], [a, yb + 0.03, z + 0.1], [m, y + h + 0.03, z + 0.1], [m, y + h + 0.03, z], 'liso', TEJA2);
      cuad([b, yb + 0.03, z], [b, yb + 0.03, z + 0.1], [m, y + h + 0.03, z + 0.1], [m, y + h + 0.03, z], 'liso', TEJA2);
    }
  }
  const vent = (cara, a0, a1, y0, y1, p, nx, ny) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco: MADERA, grosor: 0.09, saliente: 0.07, nx: nx || 2, ny: ny || 1 });
  function arco(x0, x1, y0, yi, p) {
    const m = (x0 + x1) / 2, r = (x1 - x0) / 2, n = 10;
    const Y = x => yi + Math.sqrt(Math.max(0, r * r - (x - m) * (x - m)));
    for (let i = 0; i < n; i++) {
      const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n;
      cuad([a, y0, p - 0.03], [b, y0, p - 0.03], [b, Y(b), p - 0.03], [a, Y(a), p - 0.03], 'vidrio', 0x2b3032);
    }
    caja(m - 0.04, m + 0.04, y0, yi + r - 0.02, p - 0.07, p, 'liso', MADERA);
    caja(x0, x1, yi - 0.04, yi + 0.04, p - 0.07, p, 'liso', MADERA);
  }

  // ---------- White house ----------
  // A: left gabled wing
  caja(2, 9, G, 8.9, 14.6, 25.2, 'liso', BLANCO);
  dosAguas(2, 9, 14.6, 25.2, 8.9, 1.5, 0.45);
  vent('frente', 3.1, 4.5, 7.1, 8.3, 14.6, 2, 2);
  vent('frente', 6.3, 7.7, 7.1, 8.3, 14.6, 2, 2);
  arco(3.0, 4.6, G + 0.05, 5.5, 14.6);
  vent('frente', 6.2, 7.8, 5.0, 6.2, 14.6, 3, 1);

  // B: recessed section with timber balcony over arches
  caja(9, 17, G, 9.0, 16.2, 25.2, 'liso', BLANCO);
  cuatroAguas(8.8, 17.3, 14.8, 25.6, 9.12, 1.5, TEJA, TEJA2, 0.42);
  caja(9, 17, 6.72, 6.92, 14.95, 16.2, 'liso', 0x9a5f38);
  for (let i = 0; i < 5; i++) {
    const x = 9.05 + i * 1.94;
    caja(x, x + 0.14, 6.92, 8.98, 14.98, 15.12, 'liso', 0x9a5f38);
    caja(x - 0.03, x + 0.17, G, 6.72, 14.98, 15.18, 'liso', BLANCO);
  }
  baranda('frente', 9.05, 16.95, 6.92, 15.05, { alto: 0.9, color: 0x9a5f38, cada: 0.18 });
  rejilla(9.2, 16.8, 7.0, 8.6, 4, 1, (a0, a1, y0, y1) => vent('frente', a0, a1, y0, y1, 16.2, 2, 2), { margenX: 0.35, margenY: 0.02 });
  for (let i = 0; i < 4; i++) arco(9.4 + i * 1.94, 10.9 + i * 1.94, G + 0.05, 5.4, 16.2);

  // C: taller central block
  caja(17, 22, G, 10.0, 14.9, 25.2, 'liso', BLANCO);
  cuatroAguas(16.55, 22.45, 14.45, 25.65, 10.12, 1.35, TEJA, TEJA2, 0.42);
  vent('frente', 18.8, 20.2, 7.2, 9.2, 14.9, 2, 3);
  caja(18.5, 20.5, 7.02, 7.14, 14.45, 14.9, 'liso', BLANCO);
  baranda('frente', 18.55, 20.45, 7.14, 14.5, { alto: 0.8, color: NEGRO, cada: 0.15 });
  vent('frente', 17.8, 18.9, 4.5, 6.4, 14.9, 2, 3);
  vent('frente', 20.1, 21.2, 4.5, 6.4, 14.9, 2, 3);

  // D: long right wing
  caja(22, 30.4, G, 8.8, 15.6, 25.2, 'liso', BLANCO);
  cuatroAguas(21.9, 30.9, 15.1, 25.65, 8.92, 1.45, TEJA, TEJA2, 0.42);
  vent('frente', 22.6, 24.6, 7.4, 8.3, 15.6, 4, 1);
  vent('frente', 27.2, 29.4, 7.4, 8.3, 15.6, 4, 1);
  vent('frente', 22.7, 24.5, 4.9, 6.0, 15.6, 3, 1);
  vent('frente', 25.5, 26.4, 4.6, 6.0, 15.6, 2, 2);
  vent('frente', 27.9, 29.7, 4.9, 6.0, 15.6, 3, 1);

  // sides and back
  for (let i = 0; i < 3; i++) {
    const z = 16.2 + i * 3;
    vent('izq', z, z + 1.4, 7.0, 8.2, 2, 2, 2);
    vent('izq', z, z + 1.4, 4.9, 6.1, 2, 2, 2);
    vent('der', z + 0.6, z + 2.2, 7.3, 8.3, 30.4, 3, 1);
    vent('der', z + 0.6, z + 2.2, 4.9, 6.0, 30.4, 3, 1);
  }
  for (const x of [3.2, 6.4, 10, 12.6, 15.1, 17.7, 20, 23, 25.6, 28.2]) {
    vent('fondo', x, x + 1.3, 7.1, 8.3, 25.2, 2, 2);
    vent('fondo', x, x + 1.3, 4.9, 6.1, 25.2, 2, 2);
  }

  // chimneys
  function chimenea(x, z, y0, y1) {
    caja(x, x + 0.9, y0, y1 - 0.12, z, z + 0.8, 'liso', BLANCO);
    caja(x - 0.08, x + 0.98, y1 - 0.12, y1, z - 0.08, z + 0.88, 'liso', 0xdcd8d0);
    for (let i = 0; i < 3; i++) {
      pano('frente', x + 0.12 + i * 0.24, x + 0.28 + i * 0.24, y1 - 0.5, y1 - 0.24, z - 0.02, 'liso', 0x4a4643);
    }
  }
  chimenea(15.2, 18.6, 8.9, 11.9);
  chimenea(2.5, 17.5, 8.5, 11.3);

  // ---------- Low white annex at the right ----------
  caja(43, 53, G, 7.0, 18, 25, 'liso', BLANCO);
  cuatroAguas(42.5, 53.5, 17.5, 25.5, 7.12, 1.3, TEJA, TEJA2, 0.45);
  rejilla(43.4, 52.6, 5.2, 6.4, 4, 1, (a0, a1, y0, y1) => {
    vent('frente', a0, a1, y0, y1, 18, 3, 1);
    vent('fondo', a0, a1, y0, y1, 25, 3, 1);
  }, { margenX: 0.4, margenY: 0.02 });
  vent('izq', 20.5, 22.3, 5.2, 6.4, 43, 3, 1);
  vent('der', 20.5, 22.3, 5.2, 6.4, 53, 3, 1);

  // ---------- Brick guardhouse beside the gate ----------
  caja(36.6, 41, 3.3, 5.15, 0.03, 3.8, 'ladrillo', 0x92543f);
  cuatroAguas(36.15, 41.7, -0.42, 4.25, 5.25, 0.85, 0x5a443b, 0x3d302b, 0.3);
  ventana('frente', 36.95, 40.5, 4.1, 4.8, 0.03, { vidrio: 0x1f2628, marco: 0x2a2523, grosor: 0.06, nx: 3 });
  ventana('izq', 0.6, 3.0, 4.1, 4.8, 36.6, { vidrio: 0x1f2628, marco: 0x2a2523, grosor: 0.06, nx: 2 });
  ventana('der', 0.7, 2.6, 3.7, 4.9, 41, { vidrio: 0x1f2628, marco: 0x2a2523, nx: 2 });
  ventana('fondo', 38.0, 39.0, 3.6, 4.9, 3.8, { vidrio: 0x1f2628, marco: 0x2a2523 });

  // ---------- Plaques in their cream frame ----------
  caja(37.0, 39.5, 1.15, 2.6, -0.07, 0, 'liso', 0xd6cbb0);
  caja(36.95, 39.55, 2.54, 2.64, -0.13, 0, 'liso', 0xe2d8c0);
  caja(36.95, 39.55, 1.1, 1.18, -0.12, 0, 'liso', 0xc9bd9f);
  caja(37.25, 38.1, 1.45, 2.32, -0.11, -0.06, 'metal', 0x8b7747);
  for (let i = 0; i < 4; i++) {
    pano('frente', 37.38, 37.97, 1.6 + i * 0.1, 1.63 + i * 0.1, -0.115, 'liso', 0x5b4c2c);
  }
  pano('frente', 37.58, 37.77, 2.06, 2.24, -0.115, 'liso', 0x5b4c2c);
  caja(38.4, 39.22, 1.45, 2.32, -0.11, -0.06, 'liso', 0x17181a);
  const ovalo = (rx, ry, p, col) => {
    const n = 8, cx = 38.81, cy = 1.885;
    for (let i = 0; i < n; i++) {
      const u = -0.97 + 1.94 * i / n, v = -0.97 + 1.94 * (i + 1) / n;
      const yu = ry * Math.sqrt(1 - u * u), yv = ry * Math.sqrt(1 - v * v);
      cuad([cx + u * rx, cy - yu, p], [cx + v * rx, cy - yv, p], [cx + v * rx, cy + yv, p], [cx + u * rx, cy + yu, p], 'liso', col);
    }
  };
  ovalo(0.32, 0.38, -0.116, 0xeeeeea);
  ovalo(0.21, 0.26, -0.122, 0xc9d3dc);
  pano('frente', 38.69, 38.81, 1.88, 2.02, -0.128, 'liso', 0xb8322c);
  pano('frente', 38.81, 38.93, 1.88, 2.02, -0.128, 'liso', 0xe0b532);
  pano('frente', 38.69, 38.93, 1.74, 1.88, -0.128, 'liso', 0x2d4f96);

  // small street number plate left of the gate
  caja(30.3, 30.8, 2.95, 3.15, -0.06, 0, 'liso', 0x6fa3b5);
}
