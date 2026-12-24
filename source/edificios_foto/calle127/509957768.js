export const medidas = { ancho: 32.1, fondo: 18.4, alto: 7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e4, LAD = 0xa4573c, LAD2 = 0x8c4630, METAL = 0xa3a7aa, NEGRO = 0x222225;
  const OLIVA = 0x57584c, CREMA = 0xe2d3bd, TERRA = 0xa9705c, RELIEVE = 0xe6cfc0, VID = 0x2c3a42;
  const MARCO = 0x8d9396, VERDE = 0x5f6b4a, ROJO = 0xc8262c, AZUL = 0x23408f;

  // ---------- helpers ----------
  // convex polygon with an even number of points
  const poli = (pts, mat, col) => {
    for (let i = 1; i + 2 < pts.length; i += 2) cuad(pts[0], pts[i], pts[i + 1], pts[i + 2], mat, col);
  };
  const elipse = (cx, cy, rx, ry, z, col, n = 8) => {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i + 0.5) / n * Math.PI * 2;
      pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a), z]);
    }
    poli(pts, 'liso', col);
  };
  const trazo = (x0, y0, x1, y1, g, z, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  };
  // round metal gutter along x or z
  const tubo = (eje, a0, a1, y, c, r) => {
    const n = 10;
    const P = (a, i) => {
      const t = i / n * Math.PI * 2, u = c + r * Math.cos(t), v = y + r * Math.sin(t);
      return eje === 'x' ? [a, v, u] : [u, v, a];
    };
    for (let i = 0; i < n; i++) cuad(P(a0, i), P(a1, i), P(a1, i + 1), P(a0, i + 1), 'metal', METAL);
    for (const a of [a0, a1]) {
      const pts = [];
      for (let i = 0; i < n; i++) pts.push(P(a, i));
      poli(pts, 'metal', METAL);
    }
  };

  // ---------- main volume ----------
  caja(13.2, 27.45, 0, 6.1, 0.3, 18.2, 'liso', BLANCO);
  caja(27.45, 29.85, 0, 6.1, 2.2, 18.2, 'liso', BLANCO);
  caja(13.2, 18.7, 4.2, 6.05, -0.5, 0.35, 'liso', 0xf0f0ee);
  caja(19.2, 29.85, 4.2, 6.05, -0.5, 2.25, 'liso', CREMA);
  // low side annex
  caja(29.8, 30.85, 0, 3, 4, 11.5, 'liso', 0xdedcd6);

  // roof
  inclinado(13.2, 29.85, 6.1, -0.5, 6.7, 9, 'metal', 0x8f9496);
  inclinado(13.2, 29.85, 6.7, 9, 6.1, 18.2, 'metal', 0x8f9496);
  for (const x of [13.2, 29.85])
    cuad([x, 6.05, -0.5], [x, 6.05, 18.2], [x, 6.7, 9.02], [x, 6.7, 8.98], 'liso', BLANCO);
  for (let x = 14.2; x < 29.6; x += 1.4) {
    cuad([x, 6.15, -0.4], [x + 0.06, 6.15, -0.4], [x + 0.06, 6.73, 9], [x, 6.73, 9], 'metal', 0x777c7f);
    cuad([x, 6.73, 9], [x + 0.06, 6.73, 9], [x + 0.06, 6.13, 18.2], [x, 6.13, 18.2], 'metal', 0x777c7f);
  }
  caja(16, 17.3, 6.2, 6.95, 12, 13.1, 'metal', 0xb5b8b8);
  caja(23, 24.3, 6.2, 6.95, 12.4, 13.5, 'metal', 0xb5b8b8);

  // eaves and gutters
  caja(12.4, 18.7, 5.98, 6.12, -0.75, 0.3, 'liso', 0xd9d9d6);
  caja(12.4, 13.25, 5.98, 6.12, -0.75, 10.8, 'liso', 0xd9d9d6);
  caja(19.2, 29.9, 5.98, 6.12, -0.75, 0.3, 'liso', 0xd9d9d6);
  tubo('x', 12.2, 18.7, 6.1, -0.75, 0.24);
  tubo('x', 19.2, 29.93, 6.1, -0.75, 0.24);
  tubo('z', -0.75, 10.85, 6.1, 12.42, 0.24);
  for (const x of [14.4, 16.6, 21.3, 23.5, 25.7, 27.9])
    caja(x, x + 0.05, 5.85, 6.36, -1.01, -0.5, 'metal', 0x85898c);

  // roof-edge floodlights
  for (const x of [13.2, 15.9, 22.4, 26.8]) {
    caja(x, x + 0.05, 6.2, 6.68, -0.78, -0.72, 'metal', 0x4a4d50);
    caja(x, x + 0.05, 6.62, 6.68, -1.1, -0.72, 'metal', 0x4a4d50);
    caja(x - 0.15, x + 0.2, 6.42, 6.64, -1.22, -0.98, 'metal', 0x55585b);
  }

  // ---------- brick pillar between the shops ----------
  caja(18.65, 19.25, 0, 6.68, -1.05, 0.4, 'ladrillo', LAD);
  caja(18.58, 19.32, 6.6, 6.8, -1.12, 0.45, 'ladrillo', LAD2);
  for (const y of [3.3, 4.7, 5.5]) caja(18.62, 19.28, y, y + 0.08, -1.09, 0.4, 'ladrillo', LAD2);
  caja(18.6, 19.3, 0, 0.9, -1.1, 0.4, 'ladrillo', LAD);
  pano('frente', 18.82, 19.05, 2.3, 2.6, -1.07, 'liso', 0xd9a821);

  // ---------- EXPLORA ----------
  aviso('frente', 13.35, 14.1, 4.62, 5.3, -0.53, 'e', {fondo: 0xf0f0ee, tinta: AZUL});
  aviso('frente', 14.85, 18.25, 4.6, 5.45, -0.53, 'plora', {fondo: 0xf0f0ee, tinta: AZUL});
  aviso('frente', 17.3, 18.5, 4.28, 4.58, -0.53, 'mundo', {fondo: 0xf0f0ee, tinta: AZUL});
  aviso('frente', 18.27, 18.55, 5.35, 5.65, -0.53, '®', {fondo: 0xf0f0ee, tinta: AZUL});
  trazo(13.85, 4.34, 15.15, 5.65, 0.24, -0.57, ROJO);
  trazo(14.2, 5.4, 14.78, 4.52, 0.24, -0.58, ROJO);
  // black band
  caja(13.15, 18.65, 2.9, 4.2, 0, 0.35, 'liso', NEGRO);
  caja(13.13, 18.65, 3.5, 3.56, -0.03, 0.3, 'liso', 0xd8d8d8);
  const escudo = (cx, cy, s, z, c) => poli([
    [cx - 0.42 * s, cy + 0.42 * s, z], [cx, cy + 0.54 * s, z], [cx + 0.42 * s, cy + 0.42 * s, z],
    [cx + 0.38 * s, cy - 0.15 * s, z], [cx, cy - 0.56 * s, z], [cx - 0.38 * s, cy - 0.15 * s, z]], 'liso', c);
  escudo(15.8, 3.56, 1.08, -0.05, 0xf2f2f2);
  escudo(15.8, 3.56, 0.94, -0.065, ROJO);
  escudo(15.8, 3.56, 0.72, -0.08, 0xf2f2f2);
  escudo(15.8, 3.56, 0.64, -0.095, ROJO);
  pano('frente', 15.74, 15.86, 3.38, 3.78, -0.11, 'liso', 0xffffff);
  pano('frente', 15.6, 16, 3.52, 3.64, -0.112, 'liso', 0xffffff);
  aviso('frente', 16.3, 17.85, 3.03, 3.4, -0.02, 'SWISSPASS', {fondo: NEGRO, tinta: 0xd8302c});
  // shopfront
  ventana('frente', 13.25, 14.3, 0.1, 2.9, 0.3, {vidrio: VID, marco: MARCO});
  ventana('frente', 14.3, 16.15, 0.05, 2.9, 0.3, {vidrio: 0x1b2327, marco: MARCO, nx: 2});
  caja(16.15, 18.65, 0, 0.42, 0.05, 0.35, 'ladrillo', LAD);
  ventana('frente', 16.2, 18.65, 0.42, 2.9, 0.3, {vidrio: VID, marco: MARCO, nx: 2});

  // Explora side, facing the car park
  caja(13.1, 13.3, 2.9, 4.2, 0, 9.9, 'liso', NEGRO);
  caja(13.07, 13.3, 3.5, 3.56, 0, 9.9, 'liso', 0xd8d8d8);
  for (let i = 0; i < 4; i++) {
    const z0 = 0.4 + i * 2.38;
    ventana('izq', z0, z0 + 2.3, 0.42, 2.9, 13.2, {vidrio: VID, marco: MARCO, nx: 2});
  }
  caja(13.05, 13.3, 0, 0.42, 0.3, 9.9, 'ladrillo', LAD);

  // ---------- KUMPET fascia: carved relief ----------
  const zf = -0.52, zr = -0.56, zs = -0.54, SOM = 0x8a5140;
  pano('frente', 19.27, 21.9, 4.22, 5.97, zf, 'liso', 0xc39a86);
  pano('frente', 27.2, 29.83, 4.22, 5.97, zf, 'liso', 0xc39a86);
  pano('frente', 21.9, 27.2, 4.22, 4.75, zf, 'liso', 0xb98a76);
  pano('frente', 21.9, 27.2, 4.75, 4.88, zf, 'liso', 0xd0b39e);
  caja(19.25, 29.87, 4.18, 4.26, -0.55, -0.4, 'liso', TERRA);
  const el = (x, y, rx, ry, c) => {
    elipse(x + 0.03, y - 0.03, rx + 0.02, ry + 0.02, zs, SOM);
    elipse(x, y, rx, ry, zr, c || RELIEVE);
  };
  const tr = (a, b, c, d, g, col) => trazo(a, b, c, d, g, zr - 0.008, col || RELIEVE);
  // lion
  el(19.72, 5.02, 0.27, 0.33, 0xd9b8a5);
  elipse(19.7, 5.05, 0.14, 0.18, zr - 0.02, 0xf0e2d6);
  el(20.0, 4.67, 0.4, 0.2);
  tr(19.6, 4.8, 19.55, 4.35, 0.12); tr(19.82, 4.75, 19.85, 4.35, 0.12); tr(20.25, 4.65, 20.3, 4.35, 0.12);
  tr(20.35, 4.7, 20.65, 4.62, 0.05);
  // deer
  el(20.85, 5.15, 0.36, 0.14);
  tr(21.1, 5.2, 21.25, 5.52, 0.1); el(21.3, 5.55, 0.12, 0.06);
  tr(21.25, 5.58, 21.15, 5.8, 0.03); tr(21.28, 5.58, 21.36, 5.8, 0.03);
  for (const x of [20.57, 20.7, 21, 21.12]) tr(x, 5.1, x - 0.03, 4.74, 0.05);
  el(20.82, 5.42, 0.13, 0.12);
  // giraffes
  tr(28.35, 4.85, 27.72, 5.5, 0.14); el(27.62, 5.53, 0.14, 0.07);
  tr(28.55, 4.85, 28.0, 5.8, 0.13); el(27.9, 5.82, 0.13, 0.06);
  el(28.42, 4.85, 0.24, 0.17);
  for (const x of [28.28, 28.42, 28.56]) tr(x, 4.8, x, 4.36, 0.06);
  // elephants / rhino
  el(29.18, 4.78, 0.48, 0.24, 0xf0e4d8); el(28.76, 4.85, 0.2, 0.2, 0xf0e4d8);
  tr(28.62, 4.8, 28.5, 4.45, 0.09, 0xf0e4d8);
  for (const x of [28.85, 29.05, 29.35, 29.55]) tr(x, 4.7, x, 4.36, 0.13, 0xf0e4d8);
  el(26.93, 4.6, 0.25, 0.16); tr(26.76, 4.58, 26.76, 4.34, 0.08); tr(27.08, 4.58, 27.08, 4.34, 0.08);
  el(27.72, 4.6, 0.13, 0.13); tr(27.66, 4.55, 27.66, 4.34, 0.05); tr(27.79, 4.55, 27.79, 4.34, 0.05);
  // tree trunks and branches
  tr(19.4, 4.3, 19.36, 5.9, 0.12, 0xb98370);
  tr(29.7, 4.7, 29.55, 5.9, 0.14, 0xd2ab98);
  tr(28.3, 5.88, 29.65, 5.6, 0.07, 0xd2ab98);
  tr(25.95, 5.6, 27.1, 5.75, 0.05, 0xb98370);
  tr(21.3, 4.4, 23.6, 4.5, 0.07, 0xd2ab98); tr(23.6, 4.5, 25.0, 4.72, 0.08, 0xd2ab98);
  tr(23.8, 4.62, 24.9, 4.38, 0.07, 0xd2ab98);
  // leaves
  const hojas = (x0, x1, y0, y1, nx, ny) => {
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const x = x0 + (i + 0.5 + 0.28 * Math.sin(i * 2.3 + j * 4.1)) * (x1 - x0) / nx;
      const y = y0 + (j + 0.5 + 0.28 * Math.cos(i * 3.7 + j * 1.9)) * (y1 - y0) / ny;
      const a = i * 1.9 + j * 2.7, c = Math.cos(a), s = Math.sin(a), l = 0.13, w = 0.065;
      cuad([x + c * l, y + s * l, zr - 0.015], [x - s * w, y + c * w, zr - 0.015],
        [x - c * l, y - s * l, zr - 0.015], [x + s * w, y - c * w, zr - 0.015],
        'liso', (i + j) % 3 ? 0xdcbcab : 0xb67c69);
    }
  };
  hojas(19.35, 20.2, 5.5, 5.92, 6, 3);
  hojas(21.45, 22.75, 5.45, 5.92, 8, 3);
  hojas(25.9, 27.05, 5.25, 5.92, 6, 3);
  hojas(28.2, 29.7, 5.2, 5.92, 9, 4);
  hojas(21.4, 25.0, 4.28, 4.7, 17, 2);
  // lettering
  aviso('frente', 22.35, 25.1, 4.9, 5.55, -0.545, 'Kumpet', {fondo: CREMA, tinta: 0x35391f});
  aviso('frente', 25.0, 25.9, 4.76, 4.96, -0.55, 'SAFARI', {fondo: 0xd9c4ae, tinta: 0x5a5238});

  // ---------- KUMPET shopfront ----------
  caja(19.25, 27.45, 3.65, 4.2, 0.08, 0.35, 'liso', OLIVA);
  const rot = [[19.4, 20.55, 'VETERINARIA'], [20.9, 21.7, 'PET SPA'], [22.5, 23.4, 'PET SHOP'],
    [24, 25.35, 'RESTAURANTE'], [25.65, 26.75, 'HELADERIA']];
  for (const [a, b, t] of rot) aviso('frente', a, b, 3.8, 4.05, 0.06, t, {fondo: OLIVA, tinta: 0xe9e6dc});
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2 + 0.3;
    elipse(22.18 + 0.11 * Math.cos(a), 3.95 + 0.11 * Math.sin(a), 0.09, 0.09, 0.05 - i * 0.003, i % 2 ? 0xe39a68 : 0xd98355, 6);
  }
  trazo(24.0, 4.15, 23.85, 3.98, 0.07, 0.05, 0xa77a97);
  trazo(26.95, 4.15, 26.85, 3.98, 0.07, 0.05, 0xa77a97);
  // transom
  const mx = [19.25, 20.5, 22.0, 24.05, 25.5, 27.45];
  for (let i = 0; i < 5; i++)
    ventana('frente', mx[i], mx[i + 1], 2.9, 3.65, 0.3, {vidrio: 0x33454f, marco: 0x6d7375, grosor: 0.05});
  // display windows
  caja(19.25, 21.95, 0, 0.32, 0.1, 0.35, 'ladrillo', LAD);
  caja(24.25, 27.45, 0, 0.32, 0.1, 0.35, 'ladrillo', LAD);
  ventana('frente', 19.25, 20.5, 0.32, 2.9, 0.3, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 20.5, 22.0, 0.32, 2.9, 0.3, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 24.2, 25.5, 0.32, 2.9, 0.3, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 25.5, 27.45, 0.32, 2.9, 0.3, {vidrio: VID, marco: MARCO, grosor: 0.05});
  caja(24.85, 27.4, 0.32, 1.0, 0.2, 0.32, 'liso', 0xa98256);
  for (let x = 25; x < 27.35; x += 0.16) pano('frente', x, x + 0.03, 0.34, 0.98, 0.19, 'liso', 0x86643f);
  // patterned strip beside the pillar
  caja(19.25, 19.45, 0.32, 2.85, 0.2, 0.32, 'liso', 0x5d4a35);
  // entrance and its two open glass leaves
  ventana('frente', 22.0, 24.2, 0.02, 2.9, 0.3, {vidrio: 0x14191b, marco: MARCO, nx: 2});
  for (const [a, b] of [[22.05, 21.5], [24.15, 24.7]]) {
    cuad([a, 0.04, 0.26], [b, 0.04, -0.55], [b, 2.75, -0.55], [a, 2.75, 0.26], 'vidrio', 0x6f8589);
    caja(b - 0.03, b + 0.03, 0, 2.78, -0.58, -0.52, 'metal', MARCO);
    cuad([a, 2.7, 0.25], [b, 2.7, -0.56], [b, 2.78, -0.56], [a, 2.78, 0.25], 'metal', MARCO);
    cuad([a, 0, 0.25], [b, 0, -0.56], [b, 0.12, -0.56], [a, 0.12, 0.25], 'metal', MARCO);
  }
  aviso('frente', 22.55, 23.65, 0.65, 0.95, 0.22, 'Bienvenidos', {fondo: 0x2a302e, tinta: 0xf0f0ee});
  // braided garlands
  for (const y of [3.48, 2.9]) {
    for (let i = 0; i < 34; i++) {
      const x = 19.27 + i * 0.241, d = i % 2 ? 0.03 : -0.03;
      caja(x, x + 0.25, y + d - 0.045, y + d + 0.045, 0.1, 0.3, 'liso', i % 2 ? 0xe2cdbb : 0xbd9180);
    }
    for (let i = 0; i < 10; i++) {
      const x = 19.6 + i * 0.82;
      elipse(x, y, 0.15, 0.1, 0.09, 0xe9d3c4);
      elipse(x + 0.02, y, 0.07, 0.05, 0.08, 0xb57f6d, 6);
    }
  }
  for (let i = 0; i < 11; i++) {
    const y = 0.95 + i * 0.18, d = i % 2 ? 0.03 : -0.03;
    caja(25.68 + d, 25.84 + d, y, y + 0.19, 0.08, 0.3, 'liso', i % 2 ? 0xe2cdbb : 0xbd9180);
  }

  // ---------- recessed terrace with green arch on the right ----------
  pano('der', 0.35, 2.15, 0.3, 3.6, 27.47, 'vidrio', VID);
  ventana('frente', 27.6, 28.8, 0.05, 2.5, 2.2, {vidrio: 0x26332f, marco: VERDE, nx: 2});
  const N = 10, ax = 27.4, ay = 2.3;
  const Q = (i, r, z) => {
    const t = Math.PI / 2 * (1 - i / N);
    return [ax + (1.85 - r) * Math.cos(t), ay + (1.92 - r) * Math.sin(t), z];
  };
  for (let i = 0; i < N; i++) {
    cuad(Q(i, 0, 0.1), Q(i + 1, 0, 0.1), Q(i + 1, 0.3, 0.1), Q(i, 0.3, 0.1), 'liso', VERDE);
    cuad(Q(i, 0, 0.5), Q(i + 1, 0, 0.5), Q(i + 1, 0.3, 0.5), Q(i, 0.3, 0.5), 'liso', VERDE);
    cuad(Q(i, 0, 0.1), Q(i + 1, 0, 0.1), Q(i + 1, 0, 0.5), Q(i, 0, 0.5), 'liso', 0x6d7956);
    cuad(Q(i, 0.3, 0.1), Q(i + 1, 0.3, 0.1), Q(i + 1, 0.3, 0.5), Q(i, 0.3, 0.5), 'liso', 0x4c573a);
    // white scalloped panel inside the arch
    const h = 0.55 + 0.22 * Math.abs(Math.sin(i * 0.95));
    const h2 = 0.55 + 0.22 * Math.abs(Math.sin((i + 1) * 0.95));
    cuad(Q(i, 0.28, 0.35), Q(i + 1, 0.28, 0.35), Q(i + 1, h2, 0.35), Q(i, h, 0.35), 'liso', 0xe4e5df);
  }
  caja(28.95, 29.25, 0, 2.3, 0.1, 0.5, 'liso', VERDE);
  caja(27.4, 27.6, 0, 4.2, 0.1, 0.5, 'liso', VERDE);

  // ---------- right side and back ----------
  for (const z of [12.6, 15.4]) ventana('der', z, z + 1.6, 3.2, 4.5, 29.85, {vidrio: VID, marco: 0x4b3a30, nx: 2});
  for (const z of [4.6, 7.8]) ventana('der', z, z + 1.8, 3.6, 4.8, 29.85, {vidrio: VID, marco: 0x4b3a30, nx: 2});
  ventana('der', 6.5, 8.5, 1, 2.2, 30.85, {vidrio: VID, marco: 0x4b3a30, nx: 2});
  caja(13.2, 29.85, 0, 0.6, 18.15, 18.26, 'ladrillo', LAD);
  rejilla(14, 29.2, 3, 4.2, 5, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 18.2, {vidrio: VID, marco: MARCO, nx: 2}), {margenX: 0.7, margenY: 0});
  for (const x of [16.6, 25.4]) caja(x, x + 1.1, 0, 2.2, 18.15, 18.3, 'metal', 0x6b6f70);

  // ---------- MISTER LEE wing (set back behind the car park) ----------
  caja(0.8, 13.3, 0, 5.3, 11.4, 18.2, 'liso', BLANCO);
  caja(0.75, 11.4, 4.2, 5.25, 11.15, 11.5, 'liso', 0xe4e4e1);
  caja(0.55, 11.4, 5.16, 5.32, 11.02, 11.5, 'liso', 0xd5d6d4);
  caja(0.55, 0.9, 5.16, 5.32, 11.02, 18.1, 'liso', 0xd5d6d4);
  tubo('x', 0.36, 11.4, 5.32, 11.02, 0.22);
  tubo('z', 11.02, 18.15, 5.32, 0.58, 0.22);
  inclinado(0.6, 13.2, 5.32, 11.1, 5.75, 14.8, 'metal', 0x8f9496);
  inclinado(0.6, 13.2, 5.75, 14.8, 5.3, 18.2, 'metal', 0x8f9496);
  cuad([0.8, 5.28, 11.1], [0.8, 5.28, 18.2], [0.8, 5.75, 14.82], [0.8, 5.75, 14.78], 'liso', BLANCO);
  // brick piers
  caja(0.62, 1.4, 0, 5.15, 10.95, 11.7, 'ladrillo', LAD);
  caja(3.2, 3.6, 0, 3.4, 11.15, 11.45, 'ladrillo', LAD);
  caja(8, 8.4, 0, 3.4, 11.15, 11.45, 'ladrillo', LAD);
  caja(11.3, 13.25, 0, 5.95, 10.8, 11.9, 'ladrillo', LAD);
  caja(11.22, 13.25, 5.8, 5.98, 10.74, 11.95, 'ladrillo', LAD2);
  // entrance glazing
  ventana('frente', 1.4, 3.2, 0.05, 2.75, 11.4, {vidrio: 0x232c30, marco: 0x55595b, nx: 2});
  ventana('frente', 1.4, 3.6, 3.4, 4.2, 11.4, {vidrio: VID, marco: 0x55595b, nx: 2});
  ventana('frente', 1.4, 3.2, 2.75, 3.4, 11.4, {vidrio: VID, marco: 0x55595b, nx: 2});
  // sign panels
  caja(3.6, 8, 2.65, 4.2, 11.25, 11.45, 'liso', 0x24282a);
  aviso('frente', 5.1, 7.0, 3.5, 4.15, 11.22, 'MISTER', {fondo: 0x24282a, tinta: 0x1f7a45});
  aviso('frente', 5.4, 6.7, 2.92, 3.5, 11.22, 'LEE', {fondo: 0x24282a, tinta: 0x1f7a45});
  aviso('frente', 6.0, 7.95, 2.68, 2.9, 11.215, 'Delicias de la Cocina Oriental', {fondo: 0x24282a, tinta: 0xe8e8e8});
  elipse(4.35, 3.05, 0.52, 0.3, 11.21, ROJO);
  elipse(4.35, 3.4, 0.27, 0.22, 11.2, 0xf0d9c4);
  cuad([3.85, 3.5, 11.19], [4.85, 3.5, 11.19], [4.45, 3.95, 11.19], [4.25, 3.95, 11.19], 'liso', ROJO);
  caja(3.6, 8, 0, 0.7, 11.2, 11.45, 'ladrillo', LAD);
  ventana('frente', 3.6, 8, 0.7, 2.65, 11.4, {vidrio: VID, marco: 0x55595b, nx: 3});
  caja(3.7, 5.1, 1.15, 2.6, 11.28, 11.42, 'liso', 0xdfe6d8);
  aviso('frente', 4.35, 5.05, 2.2, 2.5, 11.26, '$14.300', {fondo: 0x2f8a4c, tinta: 0xffffff});
  elipse(4.3, 1.68, 0.42, 0.32, 11.26, 0x3a3a34);
  elipse(4.3, 1.7, 0.32, 0.24, 11.25, 0xd9a650);
  caja(5.15, 7.95, 1.15, 2.6, 11.28, 11.42, 'liso', 0x1c241e);
  aviso('frente', 5.2, 6.5, 1.75, 2.45, 11.26, 'SUSHI', {fondo: 0x1c241e, tinta: 0xd7dd3a});
  for (let i = 0; i < 6; i++) {
    const x = 6.75 + (i % 3) * 0.42, y = 1.55 + Math.floor(i / 3) * 0.55;
    elipse(x, y, 0.19, 0.19, 11.26, 0xeeeade);
    elipse(x, y, 0.1, 0.1, 11.25, i % 2 ? 0xe0793a : 0x6f9a45, 6);
  }
  // right-hand glazing
  caja(8.4, 11.3, 0, 0.3, 11.2, 11.45, 'ladrillo', LAD);
  ventana('frente', 8.4, 9.8, 0.05, 3.1, 11.4, {vidrio: 0x232c30, marco: 0x55595b, nx: 2});
  ventana('frente', 9.8, 11.3, 0.3, 3.1, 11.4, {vidrio: 0x3a2526, marco: 0x55595b});
  ventana('frente', 8, 11.3, 3.4, 4.2, 11.4, {vidrio: VID, marco: 0x55595b, nx: 3});
  pano('frente', 8.4, 11.3, 3.1, 3.4, 11.37, 'liso', 0x55595b);
  caja(9.9, 11.2, 1.2, 2.55, 11.28, 11.42, 'liso', 0xeef0e4);
  aviso('frente', 9.95, 11.15, 2.1, 2.5, 11.26, 'Pasta', {fondo: 0xeef0e4, tinta: ROJO});
  elipse(10.35, 1.65, 0.34, 0.27, 11.26, 0xc9502f);
  elipse(10.9, 1.7, 0.2, 0.2, 11.26, ROJO);

  // wing left side
  for (const z of [13.9, 16.0]) caja(0.62, 0.9, 0, 5.15, z, z + 0.45, 'ladrillo', LAD);
  caja(0.62, 0.9, 0, 5.15, 17.7, 18.2, 'ladrillo', LAD);
  for (const [a, b] of [[11.7, 13.9], [14.35, 16.0], [16.45, 17.7]]) {
    caja(0.68, 0.9, 0, 0.7, a, b, 'ladrillo', LAD);
    ventana('izq', a, b, 0.7, 2.8, 0.8, {vidrio: VID, marco: 0x55595b, nx: 2});
  }
  caja(0.68, 0.9, 2.8, 4.1, 11.7, 13.9, 'liso', 0x24282a);
  aviso('izq', 11.75, 13.85, 3.0, 3.9, 0.66, 'MISTER LEE', {fondo: 0x24282a, tinta: 0x1f7a45});

  // wing back
  caja(0.8, 13.2, 0, 0.6, 18.15, 18.26, 'ladrillo', LAD);
  rejilla(1.6, 12.6, 2.4, 3.6, 4, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 18.2, {vidrio: VID, marco: MARCO, nx: 2}), {margenX: 0.6, margenY: 0});
}
