export const medidas = { ancho: 36.1, fondo: 11.8, alto: 48.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x7a2b38, ROJO2 = 0x61212c, BANDA = 0x8d887e, BANDA2 = 0x6c675f;
  const MARCO = 0xa4a9a6, PIEDRA = 0xb9b1a1, OSC = 0x39444a, LOSA = 0x99958c;
  const VID = [0xa9b8b8, 0xb9c4c2, 0x93a5a8, 0xc3cbc8, 0x7f9298];
  const G = 4, H = 3, N = 14, TOP = G + H * N;
  const vid = (a, b, c) => VID[(a * 7 + b * 3 + c * 5 + ((a * b) % 3)) % 5];

  // ---------- main volumes ----------
  caja(0.15, 33.5, G, TOP, 2, 8, 'liso', LOSA);
  caja(4, 33.5, G, TOP, 8, 9, 'liso', LOSA);
  caja(0.7, 4, 0, 37, 8, 9, 'liso', ROJO);
  caja(0.15, 33.5, G, 25, 9, 11.7, 'liso', LOSA);
  caja(0.3, 33.4, 3.5, 4, 0.15, 8, 'concreto', 0x9c968a);
  caja(0.3, 33.4, 3.5, 4, 9, 11.7, 'concreto', 0x9c968a);

  // ---------- recessed ground floor ----------
  caja(1.7, 33.5, 0, 3.6, 1.7, 11.6, 'concreto', PIEDRA);
  const vanos = [[2.6, 11.5, 4], [13.9, 21, 3], [22.9, 28, 2], [29.7, 32.6, 2]];
  for (const [a, b, n] of vanos) {
    ventana('frente', a, b, 0.5, 3.4, 1.7, {vidrio: OSC, marco: 0x5b5d5c, nx: n, ny: 1});
  }
  for (const [a, b] of [[11.7, 13.7], [21.2, 22.7], [28.1, 29.5], [32.7, 33.6]]) {
    caja(a, b, 0, 3.6, 0.9, 1.8, 'concreto', PIEDRA);
  }
  caja(1.3, 1.9, 0, 3.6, 1, 1.6, 'concreto', PIEDRA);
  caja(0.5, 1, 0, 3.6, 5.6, 6.2, 'concreto', PIEDRA);
  ventana('izq', 2.4, 5.4, 0.5, 3.3, 1.7, {vidrio: OSC, marco: 0x5b5d5c, nx: 2, ny: 1});
  pano('izq', 9.2, 11.4, 0, 2.9, 1.66, 'metal', 0x3c3d3d);

  // stone planter in front of the ground floor
  caja(0.1, 32, 0, 0.8, -1.2, 1.75, 'concreto', 0xa59c8e);
  for (let j = 0; j < 20; j++) {
    const a = 0.3 + j * 1.575;
    caja(a, a + 1.5, 0.75, 1.1 + ((j * 7) % 5) * 0.07, -1, 0.7, 'liso', [0x4c6b32, 0x5c7a3a, 0x3f5c2c][j % 3]);
  }

  // ---------- red vertical strips ----------
  const tiras = [[11.7, 13.7], [21.2, 22.7], [28.1, 29.5]];
  for (const [a, b] of tiras) {
    caja(a, b, 3.6, TOP + 1, 0.7, 2.1, 'liso', ROJO);
    for (let i = 0; i < N; i++) pano('frente', a, b, G + i * H, G + i * H + 0.05, 0.68, 'liso', ROJO2);
    pano('frente', (a + b) / 2 - 0.02, (a + b) / 2 + 0.02, G, TOP + 0.9, 0.68, 'liso', ROJO2);
  }

  // ---------- projecting glazed bays ----------
  const bahias = [
    [0.15, 11.7, 7, 8.1],
    [13.7, 21.2, 5, 2.05],
    [22.7, 28.1, 4, 2.05],
    [29.5, 33.5, 3, 9.1]
  ];
  // balconies: returns [x0, x1, side] or null
  const hueco = (k, i) => {
    if (k === 0 && (i === 1 || i === 2 || i === 11)) return [0.15, 2.4, 0];
    if (k === 0 && (i === 5 || i === 6)) return [9.4, 11.7, 1];
    if (k === 1 && (i === 9 || i === 10)) return [13.7, 15.9, 0];
    if (k === 2 && (i === 4 || i === 5)) return [26.2, 28.1, 1];
    return null;
  };

  for (let k = 0; k < 4; k++) {
    const [x0, x1, n, zf] = bahias[k];
    const bx0 = k === 0 ? 0 : x0, bx1 = k === 3 ? 33.65 : x1;
    for (let i = 0; i < N; i++) {
      const y = G + i * H, ya = y + 0.45, yb = y + H - 0.15, ym = y + 1.2;
      // ribbed bands between storeys
      caja(bx0, bx1, y - 0.15, y + 0.15, -0.1, zf, 'metal', BANDA);
      caja(bx0, bx1, y + 0.28, ya, -0.1, zf, 'metal', BANDA);
      const h = hueco(k, i);
      let a = x0, b = x1, m = n;
      if (h) {
        if (h[2] === 0) a = h[1]; else b = h[0];
        m = n - 1;
        caja(h[0], h[1], y, ya - 0.02, 0.1, 2.05, 'liso', BANDA2);
        ventana('frente', h[0] + 0.1, h[1] - 0.1, ya, yb, 2, {vidrio: 0x55646a, marco: MARCO, nx: 2, ny: 1});
        baranda('frente', h[0], h[1], ya, 0.02, {alto: 0.95, color: MARCO, vidrio: 0xa9c0c0});
        if (k === 0 && h[2] === 0) {
          baranda('izq', 0.05, 2, ya, 0.12, {alto: 0.95, color: MARCO, vidrio: 0xa9c0c0});
          caja(1.4, 1.75, ya, yb, 0.6, 0.95, 'liso', 0xd2d0c9);
        }
      }
      caja(a, b, y, y + H, 0.1, 2.05, 'liso', BANDA2);
      const w = (b - a) / m;
      pano('frente', a, b, ya, ym, 0.07, 'vidrio', 0x8c9da0);
      for (let j = 0; j < m; j++) {
        pano('frente', a + j * w, a + (j + 1) * w, ym, yb, 0.07, 'vidrio', vid(i, j, k));
      }
      for (let j = 0; j <= m; j++) {
        const c = Math.min(b - 0.035, Math.max(a + 0.035, a + j * w));
        caja(c - 0.035, c + 0.035, ya, yb, 0, 0.1, 'metal', MARCO);
      }
      caja(a, b, ym - 0.04, ym + 0.04, -0.02, 0.1, 'metal', MARCO);
    }
    // crown
    caja(bx0, bx1, TOP - 0.15, TOP + 0.25, -0.1, zf, 'metal', BANDA);
    baranda('frente', x0 + 0.1, x1 - 0.1, TOP + 0.25, 0.1, {alto: 0.9, color: MARCO, vidrio: 0xb4c6c6});
  }

  // ---------- left side facade ----------
  for (let i = 0; i < N; i++) {
    const y = G + i * H, ya = y + 0.45, yb = y + H - 0.15, ym = y + 1.2;
    const z0 = (i === 1 || i === 2 || i === 11) ? 2.02 : 0.1;
    const m = z0 > 1 ? 3 : 4, w = (8 - z0) / m;
    pano('izq', z0, 8, ya, ym, 0.12, 'vidrio', 0x8c9da0);
    for (let j = 0; j < m; j++) {
      pano('izq', z0 + j * w, z0 + (j + 1) * w, ym, yb, 0.12, 'vidrio', vid(i, j, 2));
    }
    for (let j = 1; j <= m; j++) {
      const c = Math.min(7.96, z0 + j * w);
      caja(0.05, 0.16, ya, yb, c - 0.035, c + 0.035, 'metal', MARCO);
    }
    caja(0.04, 0.16, ym - 0.04, ym + 0.04, z0, 8, 'metal', MARCO);
    if (y < 37) pano('izq', 8, 9, y, y + 0.05, 0.68, 'liso', ROJO2);
    // lower rear volume
    if (i < 7) {
      caja(0, 1.2, y - 0.15, y + 0.4, 9, 11.75, 'metal', BANDA);
      ventana('izq', 9.1, 11.6, ya, yb, 0.15, {vidrio: vid(i, 1, 1), marco: MARCO, nx: 2, ny: 2});
    }
  }

  // ---------- right side facade, above the annex ----------
  for (let i = 4; i < N; i++) {
    const y = G + i * H, ya = y + 0.45, yb = y + H - 0.15, ym = y + 1.2;
    pano('der', 0.1, 9, ya, ym, 33.53, 'vidrio', 0x71848b);
    for (let j = 0; j < 4; j++) {
      const a = 0.1 + j * 2.225;
      pano('der', a, a + 2.225, ym, yb, 33.53, 'vidrio', [0x71848b, 0x8b9ca1, 0x637780][(i + j * 2) % 3]);
      caja(33.49, 33.6, ya, yb, a + 2.13, a + 2.2, 'metal', MARCO);
    }
    caja(33.49, 33.61, ym - 0.04, ym + 0.04, 0.1, 9, 'metal', MARCO);
  }

  // ---------- right annex with the entrance ----------
  caja(33.5, 35.7, 0, 13, 1.6, 11.7, 'concreto', 0xaaa497);
  caja(33.5, 35.7, 13, 15.3, 3.8, 11.7, 'concreto', 0xaaa497);
  caja(35.55, 36.1, 0, 15.3, 0.4, 11.7, 'concreto', 0xb3ac9e);
  // entrance
  ventana('frente', 33.75, 35.45, 0.05, 3.7, 1.6, {vidrio: OSC, marco: 0x9a9d9b, nx: 2, ny: 1});
  caja(33.5, 35.6, 3.8, 4, 0.7, 1.7, 'metal', 0xa9aaa6);
  // recessed second level
  pano('frente', 33.6, 35.5, 4.2, 6.5, 1.57, 'vidrio', 0x4c585c);
  // glazed third and fourth levels
  caja(33.5, 35.6, 6.7, 12.95, 0.8, 1.65, 'liso', BANDA2);
  for (let i = 1; i < 3; i++) {
    const y = G + i * H;
    caja(33.5, 35.6, y - 0.3, y + 0.35, 0.6, 1.65, 'metal', BANDA);
    ventana('frente', 33.65, 35.5, y + 0.4, y + 2.65, 0.8, {vidrio: i === 1 ? 0x62757b : 0x8fa0a2, marco: MARCO, nx: 2, ny: 2});
  }
  // covered terrace
  caja(33.5, 35.6, 12.7, 13.2, 0.6, 3.9, 'metal', BANDA);
  baranda('frente', 33.55, 35.55, 13.2, 0.7, {alto: 1, color: MARCO, vidrio: 0xa9c0c0});
  ventana('frente', 33.7, 35.5, 13.25, 15.2, 3.8, {vidrio: 0x55646a, marco: MARCO, nx: 2, ny: 1});
  cuad([33.5, 16.3, 0.4], [36.1, 15.3, 0.4], [36.1, 15.3, 11.7], [33.5, 16.3, 11.7], 'metal', 0x77756f);
  cuad([33.5, 15.3, 11.7], [36.1, 15.3, 11.7], [36.1, 15.3, 11.7], [33.5, 16.3, 11.7], 'concreto', 0xaaa497);
  cuad([33.5, 16.1, 0.42], [36.1, 15.1, 0.42], [36.1, 15.3, 0.42], [33.5, 16.3, 0.42], 'metal', BANDA);

  // ---------- back facade ----------
  for (let i = 0; i < N; i++) {
    const y = G + i * H, bajo = i < 7, p = bajo ? 11.7 : 9;
    const xa = bajo ? 0.15 : 4;
    pano('fondo', xa, 33.5, y, y + 0.35, p + 0.02, 'liso', BANDA);
    const w = (33.5 - xa) / 4;
    for (let j = 0; j < 4; j++) {
      ventana('fondo', xa + j * w + 1, xa + (j + 1) * w - 1, y + 0.9, y + 2.6, p, {vidrio: vid(i, j, 3), marco: MARCO});
    }
  }
  pano('fondo', 14, 17, 0, 2.8, 11.63, 'metal', 0x55585a);

  // ---------- roofs ----------
  techo(0.15, 33.5, 9, 11.7, 25.03, 'concreto', 0x8b877e);
  baranda('izq', 9.1, 11.65, 25, 0.25, {alto: 1, color: MARCO, vidrio: 0xb4c6c6});
  baranda('fondo', 0.25, 33.4, 25, 11.6, {alto: 1, color: MARCO, vidrio: 0xb4c6c6});
  techo(0.2, 33.45, 2, 8, TOP + 0.27, 'concreto', 0x8b877e);
  caja(0.15, 33.5, TOP - 0.05, TOP + 0.25, 1.9, 8, 'concreto', 0x8b877e);
  caja(4, 33.5, TOP - 0.05, TOP + 0.25, 8, 9, 'concreto', 0x8b877e);
  baranda('izq', 0.1, 7.9, TOP + 0.25, 0.2, {alto: 0.9, color: MARCO, vidrio: 0xb4c6c6});
  baranda('der', 0.1, 8.9, TOP + 0.25, 33.4, {alto: 0.9, color: MARCO, vidrio: 0xb4c6c6});
  baranda('fondo', 4.1, 33.4, TOP + 0.25, 8.9, {alto: 0.9, color: MARCO, vidrio: 0xb4c6c6});
  caja(13, 22.5, TOP, 48.2, 4, 8, 'concreto', 0xa39d91);
  pano('frente', 14, 15, TOP + 0.3, 48.05, 3.97, 'metal', 0x5d6062);
  caja(26, 28.5, TOP, 47.5, 5, 7.2, 'metal', 0x8e9190);
}
