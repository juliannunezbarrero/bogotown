export const medidas = { ancho: 25, fondo: 8.6, alto: 12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xc8202c, GRIS = 0x9b9a95, BLANCO = 0xe4e4e0, AZULG = 0x4a505b;
  const PARED = 0xb9b8b2, OSC = 0x33373d, VID = 0x3b4850, AMAR = 0xf0b62c;

  // ---------- Base slab joining all the parts ----------
  caja(0, 25, 0, 0.08, 0, 8.6, 'concreto', 0x9c9a94);

  // ---------- Shop building at the back ----------
  const ZW = 6.7;
  caja(0.15, 24.85, 0, 3.45, ZW, 8.5, 'liso', PARED);
  // continuous dark fascia
  caja(0.05, 24.95, 2.7, 3.6, 6.25, 6.75, 'liso', AZULG);
  cuad([0.05, 2.7, 6.25], [24.95, 2.7, 6.25], [24.95, 2.7, ZW], [0.05, 2.7, ZW], 'liso', 0x6b6e72);
  caja(0.03, 24.97, 3.55, 3.63, 6.2, 6.3, 'metal', 0xb9bbbb);

  // sloped roof: white sheet, clay-coloured stretch, white sheet
  const yR = z => 3.62 + (z - 6.2) * (4.45 - 3.62) / (8.6 - 6.2);
  const tramos = [[0.05, 13, 0xe2e5e6], [13, 18.6, 0xa9604c], [18.6, 24.95, 0xd3d6d6]];
  for (const [a, b, c] of tramos) inclinado(a, b, yR(6.2), 6.2, yR(8.6), 8.6, 'metal', c);
  for (let i = 1; i < 31; i++) {
    const x = i * 0.8;
    const c = (x > 13 && x < 18.6) ? 0x8c4a3a : 0xb8bdbf;
    inclinado(x - 0.035, x + 0.035, yR(6.2) + 0.02, 6.2, yR(8.6) + 0.02, 8.6, 'metal', c);
  }
  for (const x of [0.15, 24.85]) {
    cuad([x, 3.4, 6.25], [x, 3.4, 8.5], [x, yR(8.5), 8.5], [x, yR(6.25), 6.25], 'liso', PARED);
  }
  cuad([0.15, 3.4, 8.5], [24.85, 3.4, 8.5], [24.85, yR(8.5), 8.5], [0.15, yR(8.5), 8.5], 'liso', PARED);

  // shopfront bays
  const N = 8, X0 = 0.15, W = 24.7 / N;
  for (let i = 0; i <= N; i++) {
    const c = Math.min(Math.max(X0 + i * W, X0 + 0.15), 24.7);
    caja(c - 0.15, c + 0.15, 0, 2.75, 6.45, 6.75, 'liso', 0xc9c9c4);
  }
  for (let i = 0; i < N; i++) {
    const a = X0 + i * W + 0.2, b = X0 + (i + 1) * W - 0.2;
    if (i === 3 || i === 5) {
      // glazed entrance with side panes
      const m = (a + b) / 2;
      ventana('frente', a, m - 0.75, 0.3, 2.6, ZW, {vidrio: VID, marco: OSC, ny: 2});
      ventana('frente', m - 0.7, m + 0.7, 0.1, 2.2, ZW, {vidrio: 0x46555e, marco: 0xa9acad, nx: 2});
      ventana('frente', m - 0.7, m + 0.7, 2.22, 2.6, ZW, {vidrio: VID, marco: OSC});
      ventana('frente', m + 0.75, b, 0.3, 2.6, ZW, {vidrio: VID, marco: OSC, ny: 2});
    } else if (i === 6) {
      // convenience store with red panel and teal posters
      caja(a, a + 0.7, 0.05, 2.65, 6.6, 6.75, 'liso', ROJO);
      ventana('frente', a + 0.75, b, 0.3, 2.1, ZW, {vidrio: 0x3d6467, marco: 0xd8d8d4, nx: 3});
      aviso('frente', a + 0.75, b, 2.15, 2.6, 6.62, 'altoque', {fondo: 0x1f6a62, tinta: 0xffffff});
      caja(a + 0.75, b, 2.15, 2.6, 6.63, 6.72, 'liso', 0x1f6a62);
      pano('frente', a + 0.95, a + 1.45, 0.7, 1.7, 6.66, 'liso', 0x6fb3ad);
    } else {
      ventana('frente', a, b, 0.35, 2.6, ZW, {vidrio: VID, marco: OSC, nx: 4, ny: 2});
    }
  }
  aviso('frente', 18.9, 21.3, 2.85, 3.45, 6.22, 'altoque', {fondo: ROJO, tinta: 0xffffff});

  // side and back faces of the shop
  ventana('izq', 7.05, 8.2, 1.0, 2.4, 0.15, {vidrio: VID, marco: OSC, nx: 2});
  ventana('der', 7.05, 8.2, 1.0, 2.4, 24.85, {vidrio: VID, marco: OSC, nx: 2});
  for (let i = 0; i < N; i++) {
    const c = X0 + (i + 0.5) * W;
    if (i === 2 || i === 6) {
      caja(c - 0.5, c + 0.5, 0.05, 2.2, 8.45, 8.55, 'metal', 0x6d7276);
    } else {
      ventana('fondo', c - 0.7, c + 0.7, 1.9, 2.6, 8.5, {vidrio: VID, marco: OSC, nx: 2});
    }
  }

  // ---------- Fuel canopy ----------
  const F = 0.85, B = 6.35, Y0 = 4.8, Y1 = 5.4, Y2 = 5.7;
  caja(0, 25, Y1, Y2, F, B, 'metal', GRIS);
  cuad([0, Y1, F], [25, Y1, F], [25, Y1, B], [0, Y1, B], 'liso', 0x8b8b87);
  // red band, ends tapering inwards towards the bottom
  const zf = F + 0.06, zb = B - 0.06, xi = 0.08, xb = 0.5;
  cuad([xb, Y0, zf], [25 - xb, Y0, zf], [25 - xi, Y1, zf], [xi, Y1, zf], 'liso', ROJO);
  cuad([xb, Y0, zb], [25 - xb, Y0, zb], [25 - xi, Y1, zb], [xi, Y1, zb], 'liso', ROJO);
  cuad([xb, Y0, zf], [xb, Y0, zb], [xi, Y1, zb], [xi, Y1, zf], 'liso', ROJO);
  cuad([25 - xb, Y0, zf], [25 - xb, Y0, zb], [25 - xi, Y1, zb], [25 - xi, Y1, zf], 'liso', ROJO);
  // soffit with joints and light panels
  cuad([xb, Y0, zf], [25 - xb, Y0, zf], [25 - xb, Y0, zb], [xb, Y0, zb], 'liso', 0xb4b4af);
  for (let i = 1; i < 16; i++) {
    const x = xb + i * 1.5;
    cuad([x - 0.02, Y0 - 0.01, zf], [x + 0.02, Y0 - 0.01, zf], [x + 0.02, Y0 - 0.01, zb], [x - 0.02, Y0 - 0.01, zb], 'liso', 0x8f8f8b);
  }
  for (const x of [2.7, 7.2, 10.2, 14.7, 17.7, 22.2]) {
    for (const z of [2, 4.8]) {
      cuad([x - 0.3, Y0 - 0.015, z - 0.3], [x + 0.3, Y0 - 0.015, z - 0.3], [x + 0.3, Y0 - 0.015, z + 0.3], [x - 0.3, Y0 - 0.015, z + 0.3], 'liso', 0xf4f4ec);
    }
  }
  // roof sheet seams
  for (let i = 1; i < 12; i++) techo(i * 2.08 - 0.03, i * 2.08 + 0.03, F + 0.1, B - 0.1, Y2 - 0.0 - 0.005 + 0.01, 'metal', 0x7f7f7b);

  // polygonal disc in an x = const plane, with thickness; dir = outward sign
  const disco = (x, dir, cy, cz, r, esp, color, canto) => {
    const n = 16, xp = x + dir * esp, p = [];
    for (let k = 0; k <= n; k++) {
      const t = k * 2 * Math.PI / n;
      p.push([cy + r * Math.sin(t), cz + r * Math.cos(t)]);
    }
    for (let k = 0; k < n; k += 2) {
      cuad([xp, cy, cz], [xp, p[k][0], p[k][1]], [xp, p[k + 1][0], p[k + 1][1]], [xp, p[k + 2][0], p[k + 2][1]], 'liso', color);
    }
    if (canto) for (let k = 0; k < n; k++) {
      cuad([x, p[k][0], p[k][1]], [x, p[k + 1][0], p[k + 1][1]], [xp, p[k + 1][0], p[k + 1][1]], [xp, p[k][0], p[k][1]], 'liso', canto);
    }
  };

  // canopy lettering
  aviso('frente', 1.75, 3.05, 4.9, 5.32, zf - 0.02, 'terpel', {fondo: ROJO, tinta: 0xffffff});
  caja(1.45, 1.71, 4.98, 5.24, zf - 0.04, zf + 0.02, 'liso', AMAR);
  caja(1.52, 1.64, 5.05, 5.17, zf - 0.05, zf, 'liso', 0xfff0c0);

  // ---------- Columns, islands and pumps ----------
  for (const x of [4.8, 12.3, 19.9]) {
    caja(x - 1.9, x + 1.9, 0.05, 0.24, 3.0, 4.0, 'concreto', 0xb5b3aa);
    caja(x - 1.92, x - 1.75, 0.05, 0.25, 2.98, 4.02, 'liso', 0xe0b020);
    caja(x + 1.75, x + 1.92, 0.05, 0.25, 2.98, 4.02, 'liso', 0xe0b020);
    caja(x - 0.3, x + 0.3, 0.2, 4.82, 3.25, 3.75, 'liso', 0xa3a4a1);
    caja(x - 0.33, x + 0.33, 0.9, 2.3, 3.2, 3.8, 'liso', 0x2c6c9c);
    pano('frente', x - 0.25, x + 0.25, 1.5, 2.15, 3.185, 'liso', 0xcfe3ec);
    for (const s of [-1.15, 1.15]) {
      const c = x + s;
      caja(c - 0.38, c + 0.38, 0.2, 1.35, 3.25, 3.75, 'liso', 0xd9d9d5);
      caja(c - 0.38, c + 0.38, 1.35, 1.95, 3.25, 3.75, 'liso', 0x3a3d42);
      caja(c - 0.42, c + 0.42, 1.95, 2.15, 3.2, 3.8, 'liso', ROJO);
      pano('frente', c - 0.25, c + 0.25, 1.48, 1.82, 3.235, 'vidrio', 0x7f97a0);
      pano('fondo', c - 0.25, c + 0.25, 1.48, 1.82, 3.765, 'vidrio', 0x7f97a0);
      for (const h of [-0.24, 0, 0.24]) caja(c + h - 0.05, c + h + 0.05, 0.85, 1.2, 3.17, 3.27, 'liso', 0x25272a);
    }
  }

  // tank vent pipes in front of the canopy
  caja(15.9, 17.1, 0.05, 0.22, 0.3, 0.7, 'concreto', 0xaaa89f);
  for (let i = 0; i < 4; i++) {
    const x = 16.05 + i * 0.28;
    caja(x, x + 0.07, 0.1, 7.0, 0.45, 0.52, 'metal', 0xa9aaa6);
    caja(x - 0.03, x + 0.1, 6.95, 7.08, 0.42, 0.55, 'metal', 0x8c8d8a);
  }
  caja(16.03, 16.98, 2.5, 2.56, 0.46, 0.51, 'metal', 0x8c8d8a);
  caja(16.03, 16.98, 5.2, 5.26, 0.46, 0.51, 'metal', 0x8c8d8a);

  // ---------- Totem sign, edge-on to the street ----------
  caja(3.75, 5.15, 0, 0.2, -1.5, 0.6, 'concreto', 0x8a8780);
  caja(4.15, 4.75, 0.1, 11.8, -1.15, 0.02, 'liso', ROJO);
  // grey blade, gently curved, lower than the red body
  const H = 9.9, S = 10;
  for (let i = 0; i < S; i++) {
    const t = i / (S - 1);
    caja(4.06, 4.84, 0.1 + i * (H - 0.1) / S, 0.1 + (i + 1) * (H - 0.1) / S, -1.48 + 0.25 * t * t, -1.02, 'metal', 0xb4b5b2);
  }
  // sign boxes, projecting towards the station
  caja(4.03, 4.87, 8.45, 12, -0.6, 0.75, 'liso', BLANCO);
  caja(4.03, 4.87, 6.15, 8.15, -0.55, 0.65, 'liso', BLANCO);
  caja(4.03, 4.87, 3.6, 5.5, -0.65, 0.65, 'liso', 0xc3c5c5);
  caja(4.03, 4.87, 2.2, 2.75, -0.7, 0.6, 'liso', 0xc3c5c5);

  for (const [cara, x, d] of [['izq', 4.03, -1], ['der', 4.87, 1]]) {
    // Terpel logo
    disco(x, d, 10.8, 0.075, 0.62, 0.14, ROJO, 0xb9bab8);
    disco(x + d * 0.14, d, 10.8, 0.075 + d * 0.1, 0.42, 0.015, AMAR, 0);
    disco(x + d * 0.155, d, 10.8, 0.075 + d * 0.17, 0.27, 0.015, 0xf7dc8a, 0);
    aviso(cara, -0.52, 0.67, 9.2, 9.85, x + d * 0.02, 'terpel', {fondo: BLANCO, tinta: ROJO});
    // altoque: smile and lettering
    const xs = x + d * 0.03, cz = 0.05, cy = 7.6;
    for (let k = 0; k < 6; k++) {
      const t0 = Math.PI * (1 + k / 6), t1 = Math.PI * (1 + (k + 1) / 6);
      const e = t => [xs, cy + 0.36 * Math.sin(t), cz + 0.36 * Math.cos(t)];
      const q = t => [xs, cy + 0.1 * Math.sin(t), cz + 0.34 * Math.cos(t)];
      cuad(e(t0), e(t1), q(t1), q(t0), 'liso', ROJO);
    }
    for (const o of [-0.2, 0.2]) pano(cara, cz + o - 0.08, cz + o + 0.08, 7.75, 7.82, xs, 'liso', ROJO);
    aviso(cara, -0.48, 0.58, 6.4, 6.95, x + d * 0.02, 'altoque', {fondo: BLANCO, tinta: ROJO});
    // price board
    const precios = ['15.690', '17.810', '10.590'];
    const cols = [ROJO, 0x27488c, ROJO];
    for (let k = 0; k < 3; k++) {
      const y1 = 5.44 - k * 0.48, y0 = y1 - 0.44;
      // label on the viewer's left of the figures
      const lab = d < 0 ? [0.27, 0.61] : [-0.61, -0.27];
      const num = d < 0 ? [-0.61, 0.25] : [-0.25, 0.61];
      pano(cara, lab[0], lab[1], y0, y1, x + d * 0.02, 'liso', cols[k]);
      aviso(cara, num[0], num[1], y0, y1, x + d * 0.02, precios[k], {fondo: 0x1c2024, tinta: 0xf2f2ee});
    }
    for (let k = 0; k < 3; k++) {
      disco(x, d, 3.81, -0.38 + k * 0.38, 0.13, 0.02, k === (d < 0 ? 2 : 0) ? 0x3c78b4 : ROJO, 0);
    }
    aviso(cara, -0.64, 0.54, 2.25, 2.7, x + d * 0.02, 'Mobil 1', {fondo: 0xd5d7d8, tinta: 0x24408c});
  }
}
