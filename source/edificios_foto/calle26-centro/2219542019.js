export const medidas = { ancho: 28.8, fondo: 150.1, alto: 6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xf3ede6, CREMA = 0xdcc19a, LAD = 0xa9644e, LADC = 0xb98270;
  const TEJA = 0x9c5a40, GRIS = 0x8b8a85, SUCIO = 0xd8d3c8, OSC = 0x2e2d2b;

  // ---------- Street wall: white render, brick pilasters, cream coping ----------
  const H = 4.2;
  caja(0, 28.72, 0, H - 0.2, 0, 0.35, 'liso', BLANCO);
  caja(0, 28.74, 0, 0.55, -0.06, 0, 'liso', 0xe9e2d8);
  caja(0, 28.8, H - 0.2, H - 0.07, -0.1, 0.42, 'liso', CREMA);
  caja(0, 28.8, H - 0.07, H, -0.15, 0.45, 'liso', 0xb99a76);

  // Plain section
  const pil = [9.2, 12.8, 16.4, 20.0, 23.6, 26.6];
  for (const x of pil) {
    caja(x - 0.3, x + 0.3, 0.95, H - 0.2, -0.06, 0, 'ladrillo', LAD);
  }
  // Exposed brick at the street corner, returning along the side
  caja(28.2, 28.8, 0.95, H - 0.2, -0.06, 0.4, 'ladrillo', LADC);
  caja(28.35, 28.8, 0, 0.95, -0.06, 0.4, 'liso', BLANCO);

  // Taller pilaster where the decorated section begins
  caja(5.1, 5.9, 0.95, H - 0.2, -0.08, 0, 'ladrillo', LAD);
  caja(0, 6.2, H, H + 0.14, -0.2, 0.48, 'liso', CREMA);
  caja(0, 6.3, H + 0.14, H + 0.26, -0.26, 0.52, 'liso', 0xe3cfae);
  caja(0, 0.5, 0.95, H - 0.2, -0.08, 0, 'ladrillo', LAD);

  // Stepped brick panel with cross medallion
  const cx = 2.8, cy = 2.35;
  caja(cx - 0.75, cx + 0.75, cy - 1.2, cy + 1.2, -0.04, 0, 'ladrillo', LAD);
  caja(cx - 1.2, cx - 0.75, cy - 0.8, cy + 0.8, -0.04, 0, 'ladrillo', LAD);
  caja(cx + 0.75, cx + 1.2, cy - 0.8, cy + 0.8, -0.04, 0, 'ladrillo', LAD);
  const r = 0.68, k = 0.28, zd = -0.055;
  cuad([cx - k, cy + r, zd], [cx + k, cy + r, zd], [cx + r, cy + k, zd], [cx - r, cy + k, zd], 'liso', BLANCO);
  cuad([cx - r, cy + k, zd], [cx + r, cy + k, zd], [cx + r, cy - k, zd], [cx - r, cy - k, zd], 'liso', BLANCO);
  cuad([cx - r, cy - k, zd], [cx + r, cy - k, zd], [cx + k, cy - r, zd], [cx - k, cy - r, zd], 'liso', BLANCO);
  const zc = -0.07, b = 0.48, w = 0.17, n = 0.05;
  cuad([cx - w, cy + b, zc], [cx + w, cy + b, zc], [cx + n, cy, zc], [cx - n, cy, zc], 'liso', LAD);
  cuad([cx - n, cy, zc], [cx + n, cy, zc], [cx + w, cy - b, zc], [cx - w, cy - b, zc], 'liso', LAD);
  cuad([cx - b, cy + w, zc], [cx - b, cy - w, zc], [cx, cy - n, zc], [cx, cy + n, zc], 'liso', LAD);
  cuad([cx + b, cy + w, zc], [cx + b, cy - w, zc], [cx, cy - n, zc], [cx, cy + n, zc], 'liso', LAD);

  // ---------- Long, shallow row of shops on the side street ----------
  const X0 = 26.2, XF = 27.9, HS = 3.2;
  caja(X0, XF, 0, HS, 0.35, 150, 'liso', SUCIO);
  caja(X0, X0 + 0.18, HS, 3.65, 0.35, 150, 'ladrillo', LADC);

  const N = 41, Z0 = 0.6, paso = (149.6 - Z0) / N;
  const toldos = [0x6f9460, 0xa9b095, 0x80695a, 0x6d9a78, 0x8a5b45, 0xd9dcda, 0x77756f];
  const techos = [0x77777a, 0x85837e, 0x6d625b, TEJA, TEJA, 0x8c8a86, TEJA];
  const cortinas = [0x66706a, 0x77807a, 0x59615f, 0x8a8d88, 0x4f6a5a, 0x6e6660];
  const muros = [0xe6e1d6, 0xd5d0c4, 0xece8e0, 0xc9c6bd];
  const graf = [0x5a78a8, 0xb9bdb8, 0x8a4f6a, 0x3c4a48];

  for (let i = 0; i < N; i++) {
    const a = Z0 + i * paso, c = a + paso, g = Math.floor(i / 2);
    const muro = muros[(i * 3) % 4];
    // piers and lintel
    caja(XF, XF + 0.16, 0, 2.95, a, a + 0.5, 'liso', muro);
    caja(XF, XF + 0.12, 2.5, 2.95, a + 0.5, c, 'liso', i < 2 ? 0x55744c : muro);
    const p0 = a + 0.6, p1 = c - 0.1;
    if (i === 0 || i === 1) {
      // open shops: dark doorway with glazing
      pano('der', p0, p1, 0, 2.5, XF + 0.02, 'liso', OSC);
      ventana('der', p0 + 1.2, p1, 0.9, 2.4, XF + 0.03, { vidrio: 0x3a4444, marco: 0x5d6b58, nx: 2 });
      caja(XF, XF + 0.08, 0, 0.9, p0 + 1.2, p1, 'liso', 0xb9b5a8);
    } else if (i % 5 === 4) {
      // low wall with window and narrow door
      caja(XF, XF + 0.08, 0, 2.5, p0 + 1.1, p1, 'liso', muro);
      ventana('der', p0 + 1.3, p1 - 0.2, 1.05, 2.2, XF + 0.08, { vidrio: 0x4a5658, marco: 0x4b5a50, nx: 3 });
      pano('der', p0, p0 + 1.0, 0, 2.35, XF + 0.03, 'metal', 0x4d6656);
      pano('der', p0 + 1.3, p1 - 0.3, 0.2, 0.85, XF + 0.09, 'liso', graf[i % 4]);
    } else {
      // roll-up shutters
      const col = cortinas[i % 6];
      pano('der', p0, p1, 0, 2.5, XF + 0.03, 'metal', col);
      for (let y = 0.3; y < 2.4; y += 0.36) {
        pano('der', p0, p1, y, y + 0.04, XF + 0.04, 'liso', 0x424845);
      }
      if (i % 3 !== 1) {
        const m = (p0 + p1) / 2, q = graf[(i + 1) % 4], xg = XF + 0.05;
        cuad([xg, 0.8, m - 0.9], [xg, 1.0, m - 0.8], [xg, 1.8, m - 0.2], [xg, 1.6, m - 0.3], 'liso', q);
        cuad([xg, 1.7, m - 0.2], [xg, 1.8, m - 0.05], [xg, 0.9, m + 0.4], [xg, 0.8, m + 0.2], 'liso', q);
        cuad([xg, 0.8, m + 0.4], [xg, 0.9, m + 0.6], [xg, 1.8, m + 0.9], [xg, 1.7, m + 0.7], 'liso', q);
      }
    }
    // corrugated awning
    const tc = toldos[g % 7];
    const bajo = 2.62 + (g % 3) * 0.06, tiras = 8;
    for (let t = 0; t < tiras; t++) {
      const z0 = a + paso * t / tiras, z1 = a + paso * (t + 1) / tiras;
      const color = t % 2 ? tc : tc - 0x0c0c0c;
      cuad([XF, 3.16, z0], [XF, 3.16, z1], [28.78, bajo, z1], [28.78, bajo, z0], 'metal', color);
    }
    caja(28.72, 28.78, bajo - 0.06, bajo + 0.02, a, c, 'metal', tc - 0x181818);
    caja(XF, 28.75, bajo - 0.06, bajo, a + 0.04, a + 0.1, 'metal', 0x5b5a55);
    // sloping roof sheet
    const yr = 3.62 + (g % 3) * 0.05;
    cuad([X0, yr, a], [X0, yr, c], [XF + 0.1, 3.24, c], [XF + 0.1, 3.24, a], techos[g % 7] === TEJA ? 'ladrillo' : 'metal', techos[g % 7]);
    // rooftop tanks and masonry stubs
    if (i < 5 || i % 6 === 2) {
      caja(26.5, 27.3, HS, 4.05 + (i % 2) * 0.12, a + 0.7, a + 1.9, 'concreto', i % 2 ? 0xc9c6be : 0xdedad0);
    }
    // courtyard side
    if (i % 2 === 0 && (c < 59.5 || (a > 68 && c < 93))) {
      ventana('izq', a + 0.8, a + 2.2, 1.0, 2.2, X0, { vidrio: 0x4d5a60, marco: 0x6a6660, nx: 2 });
    }
  }
  aviso('der', Z0 + 0.6, Z0 + 2.8, 2.53, 2.9, XF + 0.14, 'ORECIA', { fondo: 0x55744c, tinta: 0xe6e8d8 });
  // antenna behind the corner
  caja(27.0, 27.05, HS, 6, 5.6, 5.65, 'metal', 0x9a9a98);
  caja(26.8, 27.25, 5.8, 5.84, 5.6, 5.65, 'metal', 0x9a9a98);

  // ---------- Cross wing behind the yard ----------
  const HA = 3.5;
  caja(0.12, 26.2, 0, HA, 60.42, 67.28, 'liso', 0xe2dccf);
  caja(0.12, 26.2, 0, 0.6, 60.38, 60.42, 'liso', 0xa87a66);
  rejilla(0.6, 25.8, 0.95, 2.95, 9, 1, (a0, a1, y0, y1, i) => {
    if (i === 4) {
      ventana('frente', a0, a1, 0.1, y1, 60.38, { vidrio: 0x55666c, marco: 0x6b5a4a, nx: 2 });
    } else {
      ventana('frente', a0, a1, y0, y1, 60.42, { vidrio: 0x55666c, marco: 0x6b5a4a, nx: 3 });
    }
  }, { margenX: 0.3, margenY: 0 });
  for (let i = 0; i < 6; i++) {
    ventana('fondo', 1.5 + i * 4, 3.5 + i * 4, 1, 2.5, 67.28, { vidrio: 0x55666c, marco: 0x6b5a4a, nx: 2 });
  }
  inclinado(0.12, 26.2, HA, 60.42, 5, 63.85, 'ladrillo', TEJA);
  inclinado(0.12, 26.2, 5, 63.85, HA, 67.28, 'ladrillo', TEJA);
  for (const x of [0.12, 26.2]) {
    cuad([x, HA, 60.42], [x, HA, 67.28], [x, 4.98, 63.9], [x, 4.98, 63.8], 'liso', 0xe2dccf);
  }

  // ---------- Irregular rear volumes ----------
  const prisma = (p, h, col, ct) => {
    for (let i = 0; i < 4; i++) {
      const u = p[i], v = p[(i + 1) % 4];
      cuad([u[0], 0, u[1]], [v[0], 0, v[1]], [v[0], h, v[1]], [u[0], h, u[1]], 'liso', col);
    }
    cuad([p[0][0], h, p[0][1]], [p[1][0], h, p[1][1]], [p[2][0], h, p[2][1]], [p[3][0], h, p[3][1]], 'metal', ct);
  };
  prisma([[26.2, 93.75], [4.9, 103.27], [24.8, 103.1], [26.25, 103.1]], 3.3, 0xd6d0c3, GRIS);
  prisma([[24.8, 103.12], [5.85, 108.5], [26.25, 108.5], [26.25, 103.12]], 3.4, 0xcfc9bc, 0x7d7c78);
  prisma([[5.85, 115.5], [6.85, 120.5], [26.25, 120.5], [26.25, 115.5]], 3.5, 0xd9d3c6, GRIS);
  prisma([[6.85, 120.5], [9.15, 150], [26.25, 150], [26.25, 120.5]], 3.5, 0xd9d3c6, GRIS);
  caja(5.85, 26.2, 0, 3.5, 108.5, 115.5, 'liso', 0xd9d3c6);

  // Tiled gable over the rear hall
  const gx0 = 9.3, gx1 = 26.2, gm = 17.75, gy = 5.3, za = 108.6, zb = 149.95;
  cuad([gx0, 3.5, za], [gx0, 3.5, zb], [gm, gy, zb], [gm, gy, za], 'ladrillo', TEJA);
  cuad([gm, gy, za], [gm, gy, zb], [gx1, 3.5, zb], [gx1, 3.5, za], 'ladrillo', 0x93543c);
  for (const z of [za, zb]) {
    cuad([gx0, 3.5, z], [gx1, 3.5, z], [gm + 0.05, gy - 0.02, z], [gm - 0.05, gy - 0.02, z], 'liso', 0xd9d3c6);
  }
  for (let i = 0; i < 4; i++) {
    ventana('fondo', 10.5 + i * 3.9, 12.5 + i * 3.9, 1.1, 2.5, 150, { vidrio: 0x55666c, marco: 0x6a6660, nx: 2 });
  }
  for (let i = 0; i < 2; i++) {
    ventana('izq', 109.5 + i * 3, 111.3 + i * 3, 1.1, 2.4, 5.85, { vidrio: 0x55666c, marco: 0x6a6660, nx: 2 });
  }
}
