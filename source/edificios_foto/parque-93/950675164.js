export const medidas = { ancho: 36.0, fondo: 34.2, alto: 19.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa3664d, BV = 0x98583f, BL = 0xb0725a, BD = 0x6e4030;
  const TAN = 0xab9a7c, GL = 0x33433f, GV = 0x5f8478, FR = 0x4a4032;
  const DARK = 0x1e1e22, ROOF = 0x8a8680, WOOD = 0x5c2b1d;
  const PIT = 3.15, WH = 1.65, Y2 = 5.0, YL = 3.7, YR = 16.6, YP = 17.3, YB = 17.8;
  const filas = (k0, k1) => {
    const r = [];
    for (let k = k0; k <= k1; k++) r.push([Y2 + k * PIT, Y2 + k * PIT + WH]);
    return r;
  };
  const inward = { frente: 1, izq: 1, fondo: -1, der: -1 };
  // box attached to a wall: a = along the wall, p..q = depth range
  const bx = (cara, a0, a1, y0, y1, p, q, mat, col) => {
    const lo = Math.min(p, q), hi = Math.max(p, q);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, lo, hi, mat, col);
    else caja(lo, hi, y0, y1, a0, a1, mat, col);
  };
  // brick skin with recessed window strips
  const piel = (cara, a0, a1, y0, y1, p, d, g0, g1, n, rows, vid) => {
    const s = inward[cara], q = p + s * d;
    bx(cara, a0, g0, y0, y1, p, q, 'ladrillo', BR);
    bx(cara, g1, a1, y0, y1, p, q, 'ladrillo', BR);
    let y = y0;
    for (const r of rows) {
      bx(cara, g0, g1, y, r[0], p, q, 'ladrillo', BV);
      bx(cara, g0 - 0.05, g1 + 0.05, r[0] - 0.16, r[0], p - s * 0.05, p + s * 0.1, 'ladrillo', BL);
      y = r[1];
      const w = (g1 - g0) / n;
      for (let i = 0; i <= n; i++) {
        const c = g0 + i * w;
        const m0 = i === 0 ? c : c - 0.14, m1 = i === n ? c : c + 0.14;
        bx(cara, m0, m1, r[0], r[1], p + s * 0.08, q, 'concreto', TAN);
        if (i < n) ventana(cara, c + 0.14, c + w - 0.14, r[0], r[1], q,
          { vidrio: vid || GL, marco: FR, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1 });
      }
    }
    bx(cara, g0, g1, y, y1, p, q, 'ladrillo', BV);
  };
  const bajo = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'ladrillo', col);

  // ---------- MASSING ----------
  caja(10, 33.3, 0, YL, 2.8, 33.8, 'ladrillo', BR);
  caja(1.6, 10, 0, YL, 6, 33.8, 'ladrillo', BR);
  caja(1.6, 33.3, YL, YR, 2.8, 33.8, 'ladrillo', BR);
  caja(1.6, 2.7, YL, YR, 1.4, 2.8, 'ladrillo', BR);
  caja(2.7, 15.2, YL, YR, 0.4, 2.8, 'ladrillo', BR);
  caja(15.2, 20.8, 6.8, YR, 1.4, 2.8, 'ladrillo', BR);
  caja(20.8, 33.3, YL, YR, 0.4, 2.8, 'ladrillo', BR);
  caja(33.3, 36, 0, 13.5, 1.4, 11.1, 'ladrillo', BR);
  caja(33.3, 36, 0, YR, 14.1, 33.8, 'ladrillo', BR);
  // recessed ground floors
  caja(10, 15.2, 0, YL, 0.7, 2.8, 'ladrillo', BR);
  caja(20.8, 33.3, 0, YL, 0.8, 2.8, 'ladrillo', BR);
  caja(1.6, 3.2, 0, YL, 1.1, 6, 'ladrillo', BR);
  // undersides of the overhangs
  bajo(2.7, 15.2, 0.1, 6, YL - 0.01, BD);
  bajo(20.8, 33.3, 0.1, 0.8, YL - 0.01, BD);
  bajo(1.2, 1.6, 1.1, 34.08, YL - 0.01, BD);

  // ---------- FRONT FACADE ----------
  caja(1.3, 2.7, YL, YP, 1.1, 1.4, 'ladrillo', BR);
  piel('frente', 2.7, 15.2, YL, YP, 0.1, 0.3, 3.2, 13.5, 4, filas(0, 3));
  piel('frente', 15.2, 20.8, 6.8, YP, 1.1, 0.3, 15.6, 20.3, 2, filas(1, 3), GV);
  piel('frente', 20.8, 33.3, YL, YB, 0.1, 0.3, 21.9, 32.3, 4, filas(0, 3));
  piel('frente', 33.3, 36, 0, 14.0, 1.1, 0.3, 33.8, 35.5, 1, [[0.5, 3.4]].concat(filas(0, 2)), GV);
  // soldier-course ledges over the ground floor
  caja(20.75, 33.35, YL, YL + 0.28, 0.02, 0.4, 'ladrillo', BL);
  caja(2.65, 15.25, YL, YL + 0.28, 0.02, 0.4, 'ladrillo', BL);
  // raised end piers of the right block and of the right wing
  caja(20.8, 21.9, YB, 18.1, 0.1, 1.2, 'ladrillo', BR);
  caja(32.3, 33.3, YB, 18.1, 0.1, 1.2, 'ladrillo', BR);
  caja(35.4, 36, 13.5, 14.9, 1.1, 3.2, 'ladrillo', BR);

  // ground floor windows of the right block
  for (const w of [[22.0, 24.4], [27.2, 29.8]]) {
    caja(w[0] - 0.2, w[0], 0.4, 3.65, 0.7, 0.8, 'concreto', TAN);
    caja(w[1], w[1] + 0.2, 0.4, 3.65, 0.7, 0.8, 'concreto', TAN);
    ventana('frente', w[0], w[1], 0.45, 3.65, 0.8,
      { vidrio: w[0] < 25 ? GL : GV, marco: FR, nx: 2, ny: 1 });
  }

  // AECID lettering on the third floor glass
  const ly = Y2 + PIT + 0.75;
  for (let i = 0; i < 4; i++) {
    const c = 21.9 + i * 2.6;
    if (i < 3) aviso('frente', c + 0.35, c + 1.15, ly, ly + 0.34, 0.33, 'aecid', { fondo: 0x33433f, tinta: 0xe8efec });
    aviso('frente', c + 1.42, c + 2.28, ly, ly + 0.34, 0.33, 'Cooperación Española', { fondo: 0x33433f, tinta: 0xe8efec });
  }
  aviso('frente', 18.25, 18.95, ly, ly + 0.32, 1.33, 'aecid', { fondo: 0x4d6a61, tinta: 0xe8efec });
  aviso('frente', 19.2, 20.0, ly, ly + 0.32, 1.33, 'Cooperación Española', { fondo: 0x4d6a61, tinta: 0xe8efec });

  // ---------- ENTRANCE ----------
  caja(15.2, 16.1, 0, 6.8, 1.1, 2.8, 'ladrillo', BR);
  caja(20.0, 20.8, 0, 6.8, 1.1, 2.8, 'ladrillo', BR);
  caja(16.1, 16.4, 0, 6.8, 1.5, 2.8, 'ladrillo', BV);
  caja(19.7, 20.0, 0, 6.8, 1.5, 2.8, 'ladrillo', BV);
  caja(16.4, 19.7, 6.5, 6.8, 1.5, 2.8, 'ladrillo', BV);
  bajo(16.4, 19.7, 1.5, 2.8, 6.49, BD);
  bajo(16.1, 20.0, 1.1, 1.5, 6.79, BD);
  caja(15.2, 20.8, 0, 0.15, -0.7, 2.8, 'ladrillo', BL);
  caja(15.2, 20.8, 0.15, 0.3, -0.3, 2.8, 'ladrillo', BL);
  caja(15.2, 20.8, 0.3, 0.45, 0.1, 2.8, 'ladrillo', BV);
  ventana('frente', 16.4, 19.7, 3.9, 6.5, 2.8, { vidrio: 0x2a3331, marco: DARK, nx: 3, ny: 1 });
  ventana('frente', 16.4, 17.1, 0.45, 3.3, 2.8, { vidrio: 0x2a3331, marco: DARK });
  ventana('frente', 19.1, 19.7, 0.45, 3.3, 2.8, { vidrio: 0x2a3331, marco: DARK });
  ventana('frente', 17.1, 18.1, 0.45, 3.1, 2.8, { vidrio: 0x2c2826, marco: WOOD, grosor: 0.14, saliente: 0.1, nx: 2, ny: 4 });
  ventana('frente', 18.1, 19.1, 0.45, 3.1, 2.8, { vidrio: 0x2c2826, marco: WOOD, grosor: 0.14, saliente: 0.1, nx: 2, ny: 4 });
  caja(17.1, 19.1, 3.1, 3.3, 2.65, 2.8, 'liso', WOOD);
  // dark metal canopy with tie rods
  caja(15.4, 19.9, 3.3, 3.85, -1.0, 2.8, 'metal', 0x25262c);
  cuad([15.4, 3.29, -1.0], [19.9, 3.29, -1.0], [19.9, 3.29, 2.8], [15.4, 3.29, 2.8], 'liso', 0x18181c);
  caja(15.35, 19.95, 3.8, 3.9, -1.05, 1.0, 'metal', 0x34353c);
  for (const x of [16.7, 19.3])
    cuad([x, 3.88, -0.4], [x + 0.05, 3.88, -0.4], [x + 0.05, 6.5, 1.6], [x, 6.5, 1.6], 'metal', 0x77777a);

  // round embassy plaques
  const disco = (x, y, z, r, col) => {
    const k = r * 0.414;
    cuad([x - k, y - r, z], [x + k, y - r, z], [x + r, y - k, z], [x - r, y - k, z], 'liso', col);
    cuad([x - r, y - k, z], [x + r, y - k, z], [x + r, y + k, z], [x - r, y + k, z], 'liso', col);
    cuad([x - r, y + k, z], [x + r, y + k, z], [x + k, y + r, z], [x - k, y + r, z], 'liso', col);
  };
  disco(21.12, 2.75, 0.77, 0.27, 0x17171a);
  disco(21.12, 2.75, 0.75, 0.16, 0xc2a04a);
  disco(21.62, 2.75, 0.77, 0.16, 0x17171a);
  disco(21.62, 2.75, 0.75, 0.09, 0x8b8a80);
  // wall lantern
  caja(21.0, 21.08, 4.3, 4.85, 0.0, 0.1, 'metal', DARK);
  caja(20.98, 21.1, 4.75, 4.82, -0.35, 0.1, 'metal', DARK);
  caja(20.88, 21.2, 4.5, 4.75, -0.48, -0.16, 'liso', 0xe6e3d8);
  caja(20.85, 21.23, 4.75, 4.88, -0.51, -0.13, 'metal', DARK);

  // ---------- LEFT GROUND FLOOR: garage, grille, number ----------
  pano('frente', 3.2, 10, 0, YL, 5.97, 'liso', 0x2a2422);
  caja(6.5, 7.0, 0, YL, 0.8, 1.4, 'ladrillo', BR);
  for (let x = 7.1; x < 10; x += 0.2) caja(x, x + 0.07, 0, YL, 1.2, 1.28, 'metal', 0x2b211d);
  caja(7.0, 10, 3.45, YL, 1.15, 1.33, 'metal', 0x2b211d);
  caja(7.0, 10, 0, 0.12, 1.15, 1.33, 'metal', 0x2b211d);
  for (let x = 3.4; x < 6.5; x += 0.3) caja(x, x + 0.06, 0, YL, 5.8, 5.9, 'metal', 0x4a3a32);
  ventana('frente', 11.9, 14.6, 1.15, 2.05, 0.7, { vidrio: 0x25302d, marco: DARK, nx: 1, ny: 1 });
  aviso('frente', 13.5, 14.6, 2.3, 2.75, 0.66, '867', { fondo: BR, tinta: 0x17130f });

  // flags on slanted poles
  const bandera = (x, cols) => {
    const a = [x, 4.05, 0.1], b = [x, 5.25, -1.3];
    cuad(a, [x + 0.05, a[1], a[2]], [x + 0.05, b[1], b[2]], b, 'metal', 0xd0d0cc);
    cuad(a, [x, a[1] + 0.06, a[2]], [x, b[1] + 0.06, b[2]], b, 'metal', 0xd0d0cc);
    const n = cols.length;
    const P = (t) => [x, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    for (let i = 0; i < n; i++) {
      const t0 = 0.3 + 0.7 * i / n, t1 = 0.3 + 0.7 * (i + 1) / n;
      const p = P(t0), q = P(t1);
      const s0 = 0.15 - 0.75 * i / n, s1 = 0.15 - 0.75 * (i + 1) / n;
      cuad(p, q, [x + s1, q[1] - 1.75, q[2] + 0.1], [x + s0, p[1] - 1.35, p[2]], 'liso', cols[i]);
    }
  };
  bandera(12.9, [0xf0f0ec, 0x3a62ad, 0xf0f0ec, 0x3a62ad, 0xf0f0ec, 0xe2bd4a]);
  bandera(13.9, [0x24377f, 0xf0f0ec, 0xc42f3a, 0xc42f3a, 0xf0f0ec, 0x24377f]);
  bandera(14.9, [0x2540a8, 0x2540a8, 0xd6b54a, 0x2540a8]);

  // ---------- PLANTERS ----------
  const jardin = (x0, x1, z0, z1, h) => {
    caja(x0, x1, 0, h, z0, z1, 'ladrillo', BV);
    caja(x0 - 0.04, x1 + 0.04, h - 0.1, h, z0 - 0.04, z1, 'ladrillo', BL);
    const n = Math.max(2, Math.round((x1 - x0) / 0.6)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const v = (i * 7) % 5;
      caja(x0 + i * w, x0 + (i + 1) * w, h, h + 0.18 + v * 0.06, z0 + 0.03 * v, z1 - 0.05,
        'liso', [0x3f5f2c, 0x4d7034, 0x35522a, 0x587a3c, 0x46672f][v]);
    }
  };
  jardin(20.85, 24.8, -1.3, 0.8, 0.85);
  jardin(24.85, 33.25, 0.0, 0.8, 0.4);
  jardin(33.4, 35.9, 0.45, 1.1, 0.4);
  jardin(10.1, 15.1, -0.7, 0.7, 0.5);

  // ---------- LEFT SIDE ----------
  piel('izq', 1.1, 17, YL, YP, 1.3, 0.3, 8, 16, 4, filas(0, 3));
  piel('izq', 17, 26, YL, YP, 1.2, 0.4, 17.8, 25.2, 4, filas(0, 3));
  piel('izq', 26, 34.08, YL, YP, 1.2, 0.4, 27.2, 32.8, 3, filas(0, 3));
  // side terrace with planter and high brick parapet
  caja(0.15, 1.35, 3.4, 4.6, 7.5, 12, 'ladrillo', BR);
  bajo(0.15, 1.6, 7.5, 12, 3.39, BD);
  caja(0.15, 1.35, 0, 6.2, 12, 16.6, 'ladrillo', BR);
  caja(1.3, 1.6, 0, YL, 12, 16.6, 'ladrillo', BR);
  baranda('izq', 7.55, 12, 4.6, 0.22, { alto: 0.95, color: 0x6b5a48, cada: 0.2 });
  caja(0.45, 1.15, 4.6, 5.35, 8, 11.7, 'liso', 0x3f5f2c);
  caja(0.55, 1.05, 5.35, 5.6, 8.6, 10.6, 'liso', 0x4d7034);
  // dark service openings on the ground floor
  pano('izq', 7.6, 11.8, 0, 3.0, 1.58, 'liso', 0x2a2422);
  for (let z = 7.7; z < 11.8; z += 0.3) caja(1.5, 1.6, 0, 3.0, z, z + 0.07, 'metal', 0x2b211d);

  // ---------- BACK ----------
  const atras = [[1.4, 2.7]].concat(filas(0, 3));
  piel('fondo', 1.25, 13, 0, YP, 34.1, 0.3, 2.5, 12, 4, atras);
  piel('fondo', 13, 24.5, 0, YP, 34.1, 0.3, 14, 23.5, 4, atras);
  piel('fondo', 24.5, 36, 0, YP, 34.1, 0.3, 25.5, 34.8, 4, atras);

  // ---------- RIGHT SIDE: light well ----------
  for (const r of [[1.4, 3.05]].concat(filas(0, 3)))
    ventana('der', 11.6, 13.6, r[0], r[1], 33.3, { vidrio: GL, marco: FR, nx: 2, ny: 1 });

  // ---------- ROOF ----------
  techo(1.6, 33.3, 2.8, 33.8, YR + 0.02, 'concreto', ROOF);
  techo(2.7, 15.2, 0.4, 2.8, YR + 0.02, 'concreto', ROOF);
  techo(15.2, 20.8, 1.4, 2.8, YR + 0.02, 'concreto', ROOF);
  techo(20.8, 33.3, 0.4, 2.8, YR + 0.02, 'concreto', ROOF);
  techo(33.3, 36, 14.1, 33.8, YR + 0.02, 'concreto', ROOF);
  techo(33.3, 36, 1.4, 11.1, 13.52, 'concreto', ROOF);
  // parapets
  caja(2.7, 3.0, YR, YP, 0.4, 1.4, 'ladrillo', BR);
  caja(14.9, 15.2, YR, YP, 0.4, 1.4, 'ladrillo', BR);
  caja(20.8, 21.1, YR, YB, 0.4, 12, 'ladrillo', BR);
  caja(33.0, 33.3, YR, YB, 0.4, 12, 'ladrillo', BR);
  caja(21.1, 33.0, YR, YB, 11.7, 12, 'ladrillo', BR);
  caja(33.0, 33.3, YR, YP, 12, 14.4, 'ladrillo', BR);
  caja(33.3, 36, YR, YP, 14.1, 14.4, 'ladrillo', BR);
  caja(35.7, 36, YR, YP, 14.4, 33.8, 'ladrillo', BR);
  caja(35.7, 36, 13.5, 14.0, 3.2, 11.1, 'ladrillo', BR);
  caja(33.3, 35.7, 13.5, 14.0, 10.8, 11.1, 'ladrillo', BR);
  // roof railings
  baranda('frente', 24.2, 30.2, YB, 0.25, { alto: 0.7, color: 0x2c2c2e, cada: 0.25 });
  baranda('frente', 15.3, 20.7, YP, 1.25, { alto: 0.7, color: 0x2c2c2e, cada: 0.25 });
  baranda('frente', 4.0, 13.0, YP, 0.25, { alto: 0.7, color: 0x2c2c2e, cada: 0.25 });
  baranda('izq', 2.5, 32, YP, 1.45, { alto: 0.7, color: 0x2c2c2e, cada: 0.5 });
  baranda('frente', 33.4, 35.4, 14.0, 1.25, { alto: 0.6, color: 0x2c2c2e, cada: 0.25 });

  // glazed rooftop room with green pitched roof, behind the right block
  caja(27, 33.0, YR, 18.2, 6, 11, 'ladrillo', BR);
  caja(33.3, 35.6, 13.5, 18.2, 6, 10.8, 'concreto', 0xb9bdb8);
  caja(33.0, 33.3, YB, 18.2, 6, 11, 'concreto', 0xb9bdb8);
  ventana('frente', 33.4, 35.5, 14.1, 17.9, 6, { vidrio: 0x9fb3ae, marco: 0xc9ccc8, nx: 2, ny: 3 });
  const VT = 0x3f7f6c;
  inclinado(26.8, 35.8, 18.15, 5.8, 19.7, 8.4, 'metal', VT);
  inclinado(26.8, 35.8, 19.7, 8.4, 18.15, 11.05, 'metal', VT);
  for (const x of [26.85, 35.75])
    cuad([x, 18.15, 5.85], [x, 18.15, 11.0], [x, 19.68, 8.45], [x, 19.68, 8.35], 'metal', 0x356b5b);
  for (let x = 27.4; x < 35.7; x += 0.9)
    cuad([x, 18.2, 5.8], [x + 0.06, 18.2, 5.8], [x + 0.06, 19.75, 8.4], [x, 19.75, 8.4], 'metal', 0x2f6152);
  // lift / stair core and plant
  caja(11, 15.5, YR, 19.2, 14, 19, 'ladrillo', BR);
  techo(11, 15.5, 14, 19, 19.22, 'concreto', ROOF);
  ventana('frente', 12, 13, 16.7, 18.7, 14, { vidrio: GL, marco: FR });
  caja(19, 21.5, YR, 17.9, 20, 22, 'metal', 0x9a9c9c);
  caja(23, 25, YR, 17.7, 20, 22, 'metal', 0x9a9c9c);
}
