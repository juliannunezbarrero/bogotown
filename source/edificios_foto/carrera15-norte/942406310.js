export const medidas = { ancho: 16.9, fondo: 22.5, alto: 13.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const DARK = 0x35363a, DARK2 = 0x2a2b2f, JOINT = 0x46484d, BLACK = 0x17181b;
  const WHITE = 0xe4e5e4, CREAM = 0xd3d2cc, SILL = 0xc9c8c3, STEEL = 0xaeb2b4;
  const GLASS = 0x5f6e76, GLASS_D = 0x36424a, FRAME = 0xb9bcbd;
  const W = 8.6, X = 16.9;

  // ---------- Dark tiled corner building (4 storeys) ----------
  caja(0, 8.35, 0, 13.2, 0.3, 9, 'liso', DARK2);
  // front skin, leaving the window columns recessed at both ends
  caja(1.4, 6.4, 4.2, 11.5, 0, 0.3, 'liso', DARK);
  caja(0, W, 11.5, 13.5, 0, 0.3, 'liso', DARK);
  caja(0, W, 3.0, 4.2, 0, 0.3, 'liso', DARK2);
  // right side skin
  caja(8.35, W, 0, 13.5, 1.25, 9, 'liso', DARK);
  caja(8.35, W, 11.5, 13.5, 0.3, 1.25, 'liso', DARK);
  caja(8.35, W, 3.0, 4.2, 0.3, 1.25, 'liso', DARK2);
  // parapets and roof
  caja(0, 0.25, 13.2, 13.5, 0.3, 9, 'liso', DARK);
  caja(0.25, 8.35, 13.2, 13.5, 8.75, 9, 'liso', DARK);
  techo(0.25, 8.35, 0.3, 8.75, 13.22, 'concreto', 0x8a8a86);

  // tile joints
  for (let k = 1; k < 34; k++) {
    const y = 4.2 + k * 0.275;
    if (y > 13.4) break;
    if (y > 11.5) {
      pano('frente', 0, W, y, y + 0.018, -0.012, 'liso', JOINT);
      pano('der', 0, 9, y, y + 0.018, W + 0.012, 'liso', JOINT);
    } else {
      if (y > 4.1 && y < 6.25) {
        pano('frente', 1.4, 2.65, y, y + 0.018, -0.012, 'liso', JOINT);
        pano('frente', 5.3, 6.4, y, y + 0.018, -0.012, 'liso', JOINT);
      } else {
        pano('frente', 1.4, 6.4, y, y + 0.018, -0.012, 'liso', JOINT);
      }
      pano('der', 1.25, 9, y, y + 0.018, W + 0.012, 'liso', JOINT);
    }
    // staggered vertical joints
    if (y > 6.3 && y < 13.1) {
      for (let c = 0; c < 8; c++) {
        const x = 1.7 + c * 0.6 + (k % 2) * 0.3;
        if (x < 6.35) pano('frente', x, x + 0.014, y, y + 0.275, -0.011, 'liso', JOINT);
      }
    }
  }

  // recessed window columns with pale spandrels; the right one turns the corner
  const floors = [[4.3, 6.1], [7.1, 8.95], [9.75, 11.45]];
  floors.forEach(([a, b], i) => {
    ventana('frente', 0.05, 1.38, a, b, 0.3, {vidrio: GLASS, marco: FRAME, nx: i === 0 ? 2 : 1});
    ventana('frente', 6.45, 8.33, a, b, 0.3, {vidrio: i === 1 ? 0x9aa6a8 : GLASS, marco: FRAME});
    ventana('der', 0.32, 1.23, a, b, 8.35, {vidrio: GLASS, marco: FRAME});
  });
  [[6.15, 7.05], [9.0, 9.7]].forEach(([a, b]) => {
    caja(0, 1.4, a, b, 0.08, 0.3, 'concreto', SILL);
    caja(6.4, 8.52, a, b, 0.08, 0.3, 'concreto', SILL);
    caja(8.35, 8.52, a, b, 0.3, 1.25, 'concreto', SILL);
  });
  caja(6.4, 8.52, 4.2, 4.3, 0.08, 0.3, 'concreto', SILL);
  caja(0, 1.4, 4.2, 4.3, 0.08, 0.3, 'concreto', SILL);

  // central first-floor window
  ventana('frente', 2.75, 3.95, 4.25, 6.1, 0, {vidrio: GLASS, marco: FRAME});
  ventana('frente', 4.05, 5.2, 4.25, 6.1, 0, {vidrio: GLASS_D, marco: 0x55585b});
  aviso('frente', 2.95, 3.75, 4.55, 5.1, -0.08, '3185648977', {fondo: 0xf0f0ee, tinta: 0x222222});
  aviso('frente', 0.4, 1.15, 4.6, 5.15, 0.22, '3185648977', {fondo: 0xf0f0ee, tinta: 0x222222});
  aviso('frente', 0.35, 1.05, 7.95, 8.4, 0.22, 'SE ARRIENDA', {fondo: 0xeeeeec, tinta: 0xb04a5a});

  // round green "Flor de Marzo" sign
  const disc = (cx, cy, r, z, col) => {
    const n = 16;
    for (let i = 0; i < n / 2; i++) {
      const t0 = Math.PI * i / (n / 2), t1 = Math.PI * (i + 1) / (n / 2);
      const x0 = cx + r * Math.cos(t0), x1 = cx + r * Math.cos(t1);
      const h0 = r * Math.sin(t0), h1 = r * Math.sin(t1);
      cuad([x0, cy - h0, z], [x1, cy - h1, z], [x1, cy + h1, z], [x0, cy + h0, z], 'liso', col);
    }
  };
  disc(7.35, 5.25, 0.68, 0.22, 0x1d4a38);
  aviso('frente', 6.87, 7.83, 5.24, 5.56, 0.2, 'FLOR', {fondo: 0x1d4a38, tinta: 0xd9e0cf});
  aviso('frente', 6.87, 7.83, 4.92, 5.24, 0.2, 'DE MARZO', {fondo: 0x1d4a38, tinta: 0xd9e0cf});

  // ---------- Optician's shopfront ----------
  disc(2.05, 3.72, 0.27, -0.03, 0xe8efec);
  disc(2.05, 3.7, 0.17, -0.045, 0x1f7a57);
  aviso('frente', 2.4, 4.75, 3.5, 3.95, -0.03, 'Centro Óptico', {fondo: DARK2, tinta: 0xffffff});
  aviso('frente', 4.75, 6.05, 3.5, 3.95, -0.03, 'Óptimo', {fondo: DARK2, tinta: 0x3a9a6c});
  // awning
  inclinado(0, 8.8, 3.05, -0.9, 3.42, 0, 'liso', BLACK);
  caja(0, 8.8, 2.98, 3.04, -0.9, 0.3, 'liso', BLACK);
  caja(0, 8.8, 2.75, 3.06, -0.95, -0.9, 'liso', BLACK);
  cuad([8.8, 3.0, -0.9], [8.8, 3.0, 0], [8.8, 3.42, 0], [8.8, 3.06, -0.9], 'liso', BLACK);
  aviso('frente', 6.3, 8.1, 2.79, 3.02, -0.97, 'Centro Óptico Óptimo', {fondo: BLACK, tinta: 0xffffff});
  // glazing
  caja(0, 8.35, 0, 0.15, 0.15, 0.3, 'concreto', 0x77736c);
  ventana('frente', 0.1, 1.75, 0.15, 2.9, 0.3, {vidrio: 0x74828a, marco: STEEL, nx: 2});
  ventana('frente', 1.85, 3.35, 0.05, 2.9, 0.3, {vidrio: GLASS_D, marco: STEEL, nx: 2});
  ventana('frente', 3.45, 6.0, 0.15, 2.9, 0.3, {vidrio: 0x5a666b, marco: STEEL, nx: 3});
  ventana('frente', 6.35, 8.3, 0.15, 2.9, 0.3, {vidrio: 0x5a666b, marco: STEEL, nx: 2});
  ventana('der', 0.35, 1.2, 0.15, 2.9, 8.35, {vidrio: 0x5a666b, marco: STEEL});
  caja(6.02, 6.33, 0, 3, 0.1, 0.3, 'liso', DARK);
  caja(8.35, W, 0, 3, 0.1, 0.32, 'liso', DARK);
  pano('frente', 0.2, 0.85, 0.3, 2.7, 0.22, 'liso', 0xcfc6bd);
  // door handles and shop logo on the glass
  caja(2.48, 2.52, 0.8, 1.9, 0.18, 0.3, 'metal', 0xd8dadb);
  caja(2.68, 2.72, 0.8, 1.9, 0.18, 0.3, 'metal', 0xd8dadb);
  aviso('frente', 4.0, 5.6, 0.25, 0.5, 0.22, 'Centro Óptico Óptimo', {fondo: 0x26302d, tinta: 0xe6efe9});

  // ---------- Side entrance 119-32/38 ----------
  aviso('der', 2.9, 6.4, 3.15, 3.85, W + 0.03, '119-32/38', {fondo: BLACK, tinta: 0xd5d6d6});
  ventana('der', 2.9, 6.4, 0.05, 3.0, W, {vidrio: 0x66747a, marco: 0x202225, nx: 4, ny: 3});
  ventana('der', 3.2, 6.8, 4.7, 6.1, W, {vidrio: GLASS_D, marco: 0x55585b, nx: 3});

  // ---------- White rear volumes ----------
  caja(0, W, 0, 10.2, 9, 22.5, 'liso', WHITE);
  caja(W, X, 0, 10.2, 12, 22.5, 'liso', WHITE);
  techo(0.2, X - 0.2, 12.2, 22.3, 10.22, 'concreto', 0x9a9a95);
  techo(0.2, W - 0.2, 9, 12.2, 10.22, 'concreto', 0x9a9a95);
  caja(0, 0.2, 10.2, 10.55, 9, 22.5, 'liso', WHITE);
  caja(X - 0.2, X, 10.2, 10.55, 12, 22.5, 'liso', WHITE);
  caja(0.2, X - 0.2, 10.2, 10.55, 22.3, 22.5, 'liso', WHITE);
  caja(W - 0.2, X - 0.2, 10.2, 10.55, 12, 12.2, 'liso', WHITE);
  caja(W - 0.2, W, 10.2, 10.55, 9, 12, 'liso', WHITE);
  // rooftop stair house
  caja(3, 6.5, 10.2, 12.4, 14, 18, 'liso', CREAM);
  caja(2.85, 6.65, 12.4, 12.55, 13.85, 18.15, 'concreto', 0x9a9a95);
  ventana('der', 15.2, 16.8, 11, 12, 6.5, {vidrio: GLASS_D});
  // windows above the passage roof
  ventana('der', 9.6, 11.4, 8.5, 9.7, W, {vidrio: GLASS_D, marco: FRAME, nx: 2});
  rejilla(9, 16.5, 8.6, 9.7, 4, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 12, {vidrio: GLASS_D, marco: FRAME, nx: 2}), {margenX: 0.25, margenY: 0});
  // back facade
  rejilla(0.4, 16.5, 0.6, 9.9, 6, 3, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 22.5, {vidrio: GLASS, marco: FRAME, nx: 2}), {margenX: 0.45, margenY: 0.75});
  [3.6, 6.7].forEach(y => pano('fondo', 0, X, y, y + 0.08, 22.515, 'liso', 0xbfc1c0));
  // high windows on the right side, over the neighbour
  rejilla(13, 21.5, 8.7, 9.7, 3, 1, (a, b, c, d) =>
    ventana('der', a, b, c, d, X - 0.06, {vidrio: GLASS_D, marco: FRAME, saliente: 0.05}), {margenX: 0.5, margenY: 0});

  // ---------- Halley passage ----------
  caja(W, X, 0, 7.6, 8, 12, 'liso', CREAM);
  caja(X - 0.2, X, 0, 7.6, 2.3, 8, 'liso', WHITE);
  caja(W, X, 7.6, 7.85, 2.3, 12, 'metal', 0xd4d6d5);
  for (let i = 0; i < 20; i++) {
    const x = W + 0.15 + i * 0.41;
    caja(x, x + 0.1, 7.85, 7.93, 2.3, 12, 'metal', 0xe3e5e4);
  }
  // pale stepped soffit under the sign
  caja(W, X - 0.2, 5.0, 5.5, 3.2, 3.5, 'liso', WHITE);
  caja(W, X - 0.2, 5.4, 5.5, 2.3, 3.2, 'liso', 0xcfd0ce);
  caja(W, X - 0.2, 5.0, 5.1, 3.5, 8, 'liso', 0xcfd0ce);

  // black ribbed sign
  caja(W, X, 5.4, 8.2, 1.8, 2.3, 'metal', BLACK);
  for (let i = 0; i < 40; i++) {
    const x = W + 0.05 + i * 0.207;
    caja(x, x + 0.06, 5.42, 8.18, 1.775, 1.8, 'metal', 0x26272b);
  }
  caja(W, X, 8.2, 8.28, 1.75, 2.35, 'metal', 0xc9cbcb);

  // HALLEY: arched solid letters made from strokes in a unit cell (-0.5..0.5)
  const bar = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  const T = 0.27;
  const G = {
    H: [bar(-0.5, -0.5 + T, -0.5, 0.5), bar(0.5 - T, 0.5, -0.5, 0.5), bar(-0.3, 0.3, -0.12, 0.12)],
    A: [[[-0.55, -0.5], [-0.27, -0.5], [0.12, 0.5], [-0.17, 0.5]],
        [[0.55, -0.5], [0.27, -0.5], [-0.12, 0.5], [0.17, 0.5]],
        bar(-0.3, 0.3, -0.27, -0.07)],
    L: [bar(-0.42, -0.42 + T, -0.5, 0.5), bar(-0.42, 0.45, -0.5, -0.26)],
    E: [bar(-0.42, -0.42 + T, -0.5, 0.5), bar(-0.42, 0.45, -0.5, -0.28),
        bar(-0.42, 0.38, -0.11, 0.11), bar(-0.42, 0.45, 0.28, 0.5)],
    Y: [bar(-0.14, 0.14, -0.5, 0.05),
        [[-0.14, -0.05], [0.14, 0.05], [-0.25, 0.5], [-0.55, 0.5]],
        [[0.14, -0.05], [-0.14, 0.05], [0.25, 0.5], [0.55, 0.5]]]
  };
  const letra = (ch, cx, cy, deg) => {
    const t = deg * Math.PI / 180, c = Math.cos(t), s = Math.sin(t);
    G[ch].forEach(q => {
      const p = q.map(([u, v]) => {
        const a = u * 1.0, b = v * 1.12;
        return [cx + a * c - b * s, cy + a * s + b * c, 1.75];
      });
      cuad(p[0], p[1], p[2], p[3], 'liso', 0xeeeeec);
    });
  };
  letra('H', 9.55, 6.95, 14);
  letra('A', 10.75, 7.18, 9);
  letra('L', 11.9, 7.33, 4);
  letra('L', 13.4, 7.35, -4);
  letra('E', 14.65, 7.2, -9);
  letra('Y', 15.9, 6.95, -14);
  // little comet emblem
  disc(12.62, 7.88, 0.16, 1.75, 0xd5d6d6);
  cuad([12.45, 7.8, 1.752], [12.62, 7.72, 1.752], [12.3, 7.5, 1.752], [12.25, 7.55, 1.752], 'liso', 0xb9bbbb);
  aviso('frente', 9.4, 16.05, 5.72, 6.24, 1.75, 'CENTRO COMERCIAL', {fondo: BLACK, tinta: 0xeeeeec});

  // black support at the right end
  caja(X - 0.45, X, 0, 5.4, 1.8, 2.3, 'metal', BLACK);

  // inner facade: upper glazing, white band, entrance and Ágilex shop
  rejilla(8.8, 16.6, 3.95, 4.9, 5, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 8, {vidrio: GLASS_D, marco: FRAME, nx: 2}), {margenX: 0.06, margenY: 0.05});
  ventana('frente', 8.8, 13.2, 0.05, 3.0, 8, {vidrio: 0x6d7b80, marco: STEEL, nx: 5, ny: 2});
  caja(13.4, 16.7, 0, 3.9, 6.6, 8, 'liso', WHITE);
  aviso('frente', 13.6, 15.5, 3.15, 3.75, 6.57, 'ÁGILEX', {fondo: 0xe9e9e6, tinta: 0x1d3f94});
  pano('frente', 15.5, 15.75, 3.28, 3.62, 6.57, 'liso', 0xe6b422);
  ventana('frente', 13.55, 16.55, 1.45, 3.05, 6.6, {vidrio: 0x8593a0, marco: STEEL, nx: 3});
  aviso('frente', 15.65, 16.4, 1.9, 2.6, 6.5, 'ÁGILEX', {fondo: 0x4b78b0, tinta: 0xffffff});
  pano('frente', 14.65, 15.4, 1.8, 2.7, 6.5, 'liso', 0xc5c0b6);
  // barred opening to the basement
  pano('frente', 13.55, 16.55, 0.05, 1.3, 6.58, 'liso', 0x222427);
  for (let i = 0; i <= 15; i++) {
    const x = 13.55 + i * 0.197;
    caja(x, x + 0.035, 0, 1.32, 6.5, 6.6, 'metal', 0xc4c7c8);
  }
  caja(13.5, 16.6, 0.62, 0.67, 6.5, 6.6, 'metal', 0xc4c7c8);
  caja(13.5, 16.6, 1.28, 1.34, 6.5, 6.6, 'metal', 0xc4c7c8);

  // black planter wall beside the access ramp
  caja(11.0, 13.6, 0, 0.85, 3.6, 4.3, 'liso', BLACK);
  caja(13.3, 13.6, 0, 0.85, 4.3, 6.6, 'liso', BLACK);
  for (let i = 0; i < 6; i++) {
    const x = 11.1 + i * 0.4;
    caja(x, x + 0.34, 0.85, 1.25 + (i % 3) * 0.14, 3.7, 4.2, 'liso', i % 2 ? 0x4d6b34 : 0x3f5c2d);
  }

  // steel space-frame canopy over the entrance
  const cx0 = W, cx1 = 13.2, zs = [2.4, 4.2, 6.0];
  zs.forEach(z => {
    caja(cx0, cx1, 3.72, 3.78, z, z + 0.06, 'metal', 0xcfd2d2);
    caja(cx0, cx1, 4.2, 4.26, z, z + 0.06, 'metal', 0xcfd2d2);
    const n = 8, d = (cx1 - cx0) / n;
    for (let i = 0; i < n; i++) {
      const a = cx0 + i * d, up = i % 2 === 0;
      const ya = up ? 3.75 : 4.2, yb = up ? 4.2 : 3.75;
      cuad([a, ya, z + 0.03], [a + d, yb, z + 0.03], [a + d, yb + 0.05, z + 0.03], [a, ya + 0.05, z + 0.03], 'metal', 0xcfd2d2);
    }
  });
  for (let i = 0; i <= 4; i++) {
    const x = Math.min(cx0 + i * 1.15, cx1 - 0.06);
    caja(x, x + 0.06, 4.2, 4.26, 2.4, 6.06, 'metal', 0xcfd2d2);
  }
  caja(cx0, cx1, 4.26, 4.29, 2.3, 6.1, 'metal', 0xb4babc);
  caja(cx1 - 0.08, cx1, 0, 4.26, 2.4, 2.48, 'metal', 0xcfd2d2);
  caja(cx1 - 0.08, cx1, 0, 4.26, 5.98, 6.06, 'metal', 0xcfd2d2);
  caja(10.9, 10.98, 0, 4.26, 2.4, 2.48, 'metal', 0xcfd2d2);
}
