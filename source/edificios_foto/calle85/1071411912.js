export const medidas = { ancho: 20, fondo: 31.8, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const C = 0xaaa79f, CB = 0xb9b6ae, RIB = 0x7d7672, SOF = 0x5d5654, DARK = 0x35312f;
  const WHITE = 0xdedee0, BLACK = 0x23252a, POLE = 0xbdb29a, NET = 0xc8693a;
  const X0 = 0.1, X1 = 19.7, ZB = 31.1;
  const tops = [7.0, 10.1, 13.2];
  const segs = [[X0, 12.9, 1.2], [12.9, 13.9, 2.0], [13.9, X1, 0.7]];

  // ---------- ground slab, ties everything together ----------
  caja(X0, X1, 0, 0.08, 0.3, 8.9, 'concreto', 0x85827c);
  caja(X0, 12.4, 0, 0.08, 8.9, 16.5, 'concreto', 0x85827c);
  caja(X0, X1, 0, 0.08, 16.5, ZB, 'concreto', 0x85827c);

  // ---------- dark recessed interior volume ----------
  const yc = 13.1;
  caja(2.2, 18, 0, yc, 5.6, 8.3, 'concreto', DARK);
  caja(2.2, 11, 0, yc, 8.3, 17.5, 'concreto', DARK);
  caja(2.2, 18, 0, yc, 17.5, 29.4, 'concreto', DARK);

  // ---------- floor plates with exposed ribs ----------
  tops.forEach((t) => {
    segs.forEach(([a, b, zf]) => {
      caja(a, b, t - 0.14, t, zf + 0.2, 8.9, 'concreto', SOF);
      caja(a, b, t - 0.5, t + 0.03, zf, zf + 0.25, 'concreto', CB);
    });
    caja(X0, 12.4, t - 0.14, t, 8.9, 16.5, 'concreto', SOF);
    caja(X0, X1, t - 0.14, t, 16.5, ZB - 0.05, 'concreto', SOF);
    // light top surfaces
    techo(X0 + 0.25, 12.9, 1.45, 8.9, t + 0.012, 'concreto', C);
    techo(12.9, X1 - 0.25, 2.25, 8.9, t + 0.012, 'concreto', C);
    techo(X0 + 0.25, 12.15, 8.9, 16.5, t + 0.012, 'concreto', C);
    techo(X0 + 0.25, X1 - 0.25, 16.7, ZB - 0.25, t + 0.012, 'concreto', C);
    // perimeter edge beams
    caja(X0, X0 + 0.25, t - 0.5, t + 0.03, 1.45, ZB, 'concreto', CB);
    caja(X1 - 0.25, X1, t - 0.5, t + 0.03, 0.95, 8.9, 'concreto', CB);
    caja(X1 - 0.25, X1, t - 0.5, t + 0.03, 16.5, ZB, 'concreto', CB);
    caja(X0 + 0.25, X1 - 0.25, t - 0.5, t + 0.03, ZB - 0.25, ZB, 'concreto', CB);
    caja(12.4, X1 - 0.25, t - 0.5, t + 0.03, 8.65, 8.9, 'concreto', CB);
    caja(12.15, 12.4, t - 0.5, t + 0.03, 8.65, 16.7, 'concreto', CB);
    caja(12.4, X1 - 0.25, t - 0.5, t + 0.03, 16.5, 16.75, 'concreto', CB);
    // step returns of the front edge
    caja(12.7, 12.9, t - 0.5, t + 0.02, 1.45, 2.25, 'concreto', CB);
    caja(13.9, 14.1, t - 0.5, t + 0.02, 0.95, 2.25, 'concreto', CB);
    // long beams parallel to the street
    caja(0.35, 19.45, t - 0.52, t - 0.1, 3.05, 3.4, 'concreto', RIB);
    caja(0.35, 19.45, t - 0.52, t - 0.1, 5.3, 5.62, 'concreto', RIB);
    // ribs perpendicular to the street
    for (let i = 0; i < 20; i++) {
      const x = 1.0 + i * 0.95;
      const zf = x < 12.9 ? 1.2 : (x < 13.9 ? 2.0 : 0.7);
      caja(x - 0.06, x + 0.06, t - 0.45, t - 0.1, zf + 0.2, 5.4, 'concreto', RIB);
    }
    // deep girders on the column lines
    [1.6, 7.3, 14.5, 18.7].forEach((x) => {
      const zf = x < 12.9 ? 1.2 : 0.7;
      caja(x - 0.27, x + 0.27, t - 0.56, t - 0.1, zf + 0.2, 5.6, 'concreto', 0x8b8580);
    });
    // ribs on the left side and the back
    for (let i = 0; i < 20; i++) {
      const z = 6.6 + i * 1.2;
      caja(0.3, 2.25, t - 0.45, t - 0.1, z - 0.06, z + 0.06, 'concreto', RIB);
    }
    for (let i = 0; i < 16; i++) {
      const x = 1.0 + i * 1.2;
      caja(x - 0.06, x + 0.06, t - 0.45, t - 0.1, 29.3, ZB - 0.2, 'concreto', RIB);
    }
  });

  // ---------- columns ----------
  const H = 13.1;
  const col = (x, z, w, d) => caja(x - w / 2, x + w / 2, 0, H, z - d / 2, z + d / 2, 'concreto', C);
  col(1.6, 3.2, 0.95, 0.8);
  col(7.3, 3.2, 0.8, 0.8);
  col(14.5, 3.3, 1.0, 1.4);
  col(18.7, 3.2, 0.7, 0.8);
  [9.5, 15.5, 21.5, 27].forEach((z) => col(1.3, z, 0.6, 0.9));
  [1.6, 7.3, 13.2, 18.7].forEach((x) => col(x, 30.2, 0.8, 0.6));
  [19, 24.5].forEach((z) => col(18.8, z, 0.6, 0.9));
  col(18.8, 7.6, 0.6, 0.9);
  col(11.6, 12.7, 0.6, 0.9);

  // ---------- dark recessed glazing closing the open floors ----------
  const G = { vidrio: 0x22262a, marco: 0x4a4542, grosor: 0.08, saliente: 0.05, nx: 2, ny: 1 };
  const levels = [[0.3, 6.35], [7.15, 9.5], [10.25, 12.6]];
  levels.forEach(([y0, y1]) => {
    rejilla(2.4, 17.8, y0, y1, 6, 1, (a0, a1, b0, b1) => ventana('frente', a0, a1, b0, b1, 5.6, G), { margenX: 0.12, margenY: 0 });
    rejilla(6.2, 29, y0, y1, 7, 1, (a0, a1, b0, b1) => ventana('izq', a0, a1, b0, b1, 2.2, G), { margenX: 0.3, margenY: 0 });
    rejilla(2.6, 17.6, y0, y1, 5, 1, (a0, a1, b0, b1) => ventana('fondo', a0, a1, b0, b1, 29.4, G), { margenX: 0.3, margenY: 0 });
    rejilla(18, 29, y0, y1, 3, 1, (a0, a1, b0, b1) => ventana('der', a0, a1, b0, b1, 18, G), { margenX: 0.3, margenY: 0 });
  });

  // ---------- shoring poles and orange safety net ----------
  [0, 1].forEach((k) => {
    const y = tops[k], yt = tops[k + 1] - 0.48;
    [0.45, 2.5, 4.6, 6.7, 8.8, 10.8, 12.6].forEach((x) =>
      caja(x - 0.035, x + 0.035, y, yt, 1.3, 1.37, 'metal', POLE));
    [14.15, 15.7, 17.3, 19.4].forEach((x) =>
      caja(x - 0.035, x + 0.035, y, yt, 0.8, 0.87, 'metal', POLE));
    [3.5, 5.6, 9.8, 16.4].forEach((x) =>
      caja(x - 0.03, x + 0.03, y, tops[k + 1] - 0.4, 2.8, 2.86, 'metal', POLE));
    for (let i = 0; i < 9; i++) {
      const z = 4.2 + i * 3;
      caja(0.2, 0.27, y, yt, z, z + 0.07, 'metal', POLE);
    }
    const net = { alto: 0.95, color: NET, cada: 0.3 };
    segs.forEach(([a, b, zf]) => {
      baranda('frente', a + 0.05, b - 0.05, y + 0.02, zf + 0.17, net);
      [0.2, 0.4, 0.6, 0.78].forEach((h) =>
        caja(a + 0.05, b - 0.05, y + h, y + h + 0.018, zf + 0.16, zf + 0.18, 'liso', NET));
    });
    baranda('izq', 1.4, 30.8, y + 0.02, 0.24, { alto: 0.95, color: NET, cada: 0.6 });
    baranda('fondo', 0.4, 19.4, y + 0.02, 30.95, { alto: 0.95, color: NET, cada: 0.6 });
  });
  // green tarpaulin
  cuad([15.7, 7.02, 0.82], [18.1, 7.02, 0.82], [18.1, 7.98, 0.82], [15.7, 7.72, 0.82], 'liso', 0x4f9c86);
  // shores under the first slab
  [4.5, 10.4, 16.2, 17.6].forEach((x) =>
    caja(x - 0.035, x + 0.035, 0, 6.6, 4.3, 4.37, 'metal', POLE));

  // ---------- rebar starter bars above the roof ----------
  const rebar = (x, z) => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) {
      const px = x - 0.33 + i * 0.22, pz = z - 0.25 + j * 0.5;
      caja(px - 0.013, px + 0.013, 13.1, 14.35 + ((i + j) % 3) * 0.12, pz - 0.013, pz + 0.013, 'metal', 0x5b4a42);
    }
  };
  [1.6, 7.3, 14.5, 18.7].forEach((x) => { rebar(x, 3.2); rebar(x, 30.2); });
  [9.5, 15.5, 21.5, 27].forEach((z) => rebar(1.3, z));

  // ---------- white street hoarding wall ----------
  const W = 0.22;
  caja(X0, 6.2, 0, 2.62, W, 0.42, 'liso', WHITE);
  caja(6.2, X1, 0, 2.74, W, 0.42, 'liso', WHITE);
  caja(X0, 6.2, 2.62, 2.68, 0.18, 0.5, 'metal', 0x45423f);
  caja(6.2, X1, 2.74, 2.8, 0.18, 0.5, 'metal', 0x45423f);
  [0.45, 1.05, 1.65, 2.25].forEach((y) => {
    pano('frente', X0, 12.7, y, y + 0.012, W - 0.004, 'liso', 0xb9b9bc);
    pano('frente', 14.2, X1, y, y + 0.012, W - 0.004, 'liso', 0xb9b9bc);
  });
  pano('frente', X0, 12.8, 0, 0.12, W - 0.006, 'liso', 0xa9a7a4);
  pano('frente', 14.2, X1, 0, 0.12, W - 0.006, 'liso', 0xa9a7a4);
  // side and back lot walls
  caja(X0, 0.24, 0, 2.62, 0.42, ZB, 'ladrillo', 0x9a6a55);
  caja(X1 - 0.14, X1, 0, 2.62, 0.42, 8.9, 'ladrillo', 0x9a6a55);
  caja(X1 - 0.14, X1, 0, 2.62, 16.5, ZB, 'ladrillo', 0x9a6a55);
  caja(0.24, X1 - 0.14, 0, 2.62, ZB - 0.14, ZB, 'ladrillo', 0x9a6a55);

  // ---------- landscape posters ----------
  // [centre, sky top, sky low, far land, near land, foreground]
  const posters = [
    [1.3, 0x8fa6b8, 0xc3ccd0, 0x6b4a3a, 0x8c9296, 0xa89a55],
    [3.8, 0x4f86bd, 0xa9c4d8, 0x4a5a68, 0xa8874a, 0x2b4a7c],
    [6.3, 0x8a6a94, 0xe09a62, 0xb5604c, 0x9a4038, 0x6e2a2c],
    [8.8, 0x1d4c8c, 0x5f92c4, 0xd5dce2, 0x85724f, 0x5d5138],
    [11.3, 0x5a86b0, 0xb8c8cc, 0x56683f, 0x8a7a3c, 0x4d5a2c],
    [15.7, 0x8a6a3c, 0xb98a4a, 0x5c4a2a, 0x6d5a30, 0x3c3a20],
    [18.2, 0x5b4f8e, 0xc2b0c0, 0x7a7a44, 0xb59a44, 0x7c6a2c]
  ];
  posters.forEach(([c, s1, s2, far, near, fg], i) => {
    const a = c - 0.7, b = c + 0.7, y0 = 0.6, y1 = 2.14, p = 0.165;
    caja(a - 0.13, b + 0.13, y0 - 0.12, y1 + 0.12, 0.19, W + 0.02, 'liso', 0xe8e8ea);
    caja(a, b, y0, y1, 0.17, 0.2, 'liso', s1);
    pano('frente', a, b, 1.42, 1.78, p, 'liso', s2);
    pano('frente', a, b, 1.05, 1.42, p, 'liso', near);
    pano('frente', a, b, y0, 1.05, p, 'liso', fg);
    if (i !== 2) {
      const pk = i === 3 ? 0.35 : -0.1 + (i % 3) * 0.12;
      const hh = i === 3 ? 1.86 : 1.64;
      const m = i === 3 ? near : far;
      cuad([a + 0.05, 1.38, 0.16], [b, 1.38, 0.16], [c + pk + 0.14, hh, 0.16], [c + pk - 0.1, hh - 0.03, 0.16], 'liso', m);
      cuad([a, 0.82, 0.158], [b, 0.72, 0.158], [b, 1.16, 0.158], [a, 0.98, 0.158], 'liso', i === 1 ? 0xa67b45 : near);
    } else {
      pano('frente', a, b, 1.4, 1.46, 0.16, 'liso', 0xf0b878);
      cuad([c + 0.05, y0, 0.16], [b, y0, 0.16], [b, 1.08, 0.16], [c + 0.4, 0.92, 0.16], 'liso', 0x8c4a3c);
      pano('frente', c - 0.5, c - 0.32, 1.31, 1.34, 0.158, 'liso', 0x30222a);
      cuad([b - 0.4, 1.62, 0.158], [b, 1.46, 0.158], [b, 1.78, 0.158], [b - 0.2, 1.74, 0.158], 'liso', 0x2c3028);
    }
    pano('frente', a + 0.05, a + 0.6, 2.0, 2.08, 0.155, 'liso', 0xc9a83c);
  });

  // service door in the hoarding
  caja(12.85, 14.05, 0, 2.3, 0.18, W + 0.02, 'liso', 0xc9c9cc);
  caja(12.95, 13.95, 0.1, 2.22, 0.16, 0.2, 'liso', 0xe6e6e8);
  caja(12.95, 13.95, 0, 0.1, 0.15, 0.2, 'liso', 0x2c2b2a);
  caja(13.78, 13.84, 1.05, 1.17, 0.13, 0.17, 'metal', 0x55555a);

  // decorative ventilation grille
  caja(4.82, 5.4, 0.62, 1.0, 0.17, W + 0.02, 'liso', 0xc4c2bc);
  pano('frente', 4.87, 5.35, 0.67, 0.95, 0.166, 'liso', 0x4a4948);
  for (let i = 0; i < 5; i++) {
    const x = 4.88 + i * 0.09;
    cuad([x, 0.67, 0.162], [x + 0.02, 0.67, 0.162], [x + 0.11, 0.95, 0.162], [x + 0.09, 0.95, 0.162], 'liso', 0xd0cec8);
    cuad([x + 0.09, 0.67, 0.16], [x + 0.11, 0.67, 0.16], [x + 0.02, 0.95, 0.16], [x, 0.95, 0.16], 'liso', 0xd0cec8);
  }
  // blue graffiti strokes
  for (let i = 0; i < 6; i++) {
    const x = 2.22 + i * 0.1, d = i % 2 ? 0.09 : -0.05;
    cuad([x, 1.5, 0.21], [x + 0.025, 1.5, 0.21], [x + d + 0.025, 1.8, 0.21], [x + d, 1.8, 0.21], 'liso', 0x3f6fb0);
  }

  // ---------- corrugated canopy over the sidewalk ----------
  const zi = 0.45, zo = -1.44, yi = 3.3, yo = 3.8;
  const yAt = (z) => yi + (yo - yi) * (zi - z) / (zi - zo);
  const n = 56, dx = (X1 - X0) / n;
  for (let i = 0; i < n; i++) {
    const a = X0 + i * dx, b = a + dx;
    const color = i % 8 === 0 ? 0x74787c : (i % 2 ? 0xa3a8ac : 0x8f9498);
    cuad([a, yi, zi], [b, yi, zi], [b, yo, zo], [a, yo, zo], 'metal', color);
  }
  [zi - 0.06, -0.5, zo].forEach((z) => {
    const y = yAt(z + 0.06);
    caja(X0, X1, y - 0.1, y - 0.005, z, z + 0.06, 'metal', BLACK);
  });
  [0.2, 5.0, 9.9, 14.7, 19.55].forEach((x) => {
    const a = x - 0.05, b = x + 0.05;
    caja(a, b, 0, 3.28, 0.39, 0.49, 'metal', BLACK);
    // sloping rafter
    [a, b].forEach((q) =>
      cuad([q, yi - 0.15, 0.4], [q, yi - 0.01, 0.4], [q, yo - 0.01, zo + 0.02], [q, yo - 0.13, zo + 0.02], 'metal', BLACK));
    cuad([a, yi - 0.15, 0.4], [b, yi - 0.15, 0.4], [b, yo - 0.13, zo + 0.02], [a, yo - 0.13, zo + 0.02], 'metal', BLACK);
    // knee brace
    [a, b].forEach((q) =>
      cuad([q, 2.82, 0.4], [q, 2.94, 0.4], [q, 3.42, -0.2], [q, 3.32, -0.25], 'metal', BLACK));
    cuad([a, 2.82, 0.4], [b, 2.82, 0.4], [b, 3.32, -0.25], [a, 3.32, -0.25], 'metal', BLACK);
  });
}
