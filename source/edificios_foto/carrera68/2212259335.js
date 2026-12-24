export const medidas = { ancho: 15.0, fondo: 40.3, alto: 6.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15, B = 40.15;
  const Y0 = 2.25, Y1 = 6.75;
  const NEGRO = 0x242225, MARCO = 0x1d1d1f, AZUL = 0x2c69bd;
  const VERDE = 0x2f9474, NARANJA = 0xd4582f, LETRA = 0xc3d6d3;
  const MURO = 0xa7a29a, TEJA = 0x8d9293;

  // ---------- Volumes ----------
  caja(0, W, 0, Y0, 0.12, 0.5, 'concreto', NEGRO);        // dark, slightly recessed base
  caja(0, W, Y0, Y1, 0, 0.5, 'liso', AZUL);               // blue clad facade / parapet
  caja(0, W, 0, 5.8, 0.5, B, 'concreto', MURO);           // warehouse behind
  caja(0, 0.2, 5.8, 6.55, 0.5, B, 'concreto', MURO);      // side parapets
  caja(W - 0.2, W, 5.8, 6.55, 0.5, B, 'concreto', MURO);
  caja(0.2, W - 0.2, 5.8, 6.55, B - 0.2, B, 'concreto', MURO);
  caja(0, W, Y1, 6.85, -0.1, 0.55, 'metal', 0x2a4f88);    // facade coping

  // ---------- Roof: low metal gables hidden by the parapet ----------
  const naves = 4, zA = 0.5, zB = B - 0.2, paso = (zB - zA) / naves;
  for (let i = 0; i < naves; i++) {
    const a = zA + i * paso, m = a + paso / 2, b = a + paso;
    inclinado(0.2, W - 0.2, 5.84, a, 6.4, m, 'metal', TEJA);
    inclinado(0.2, W - 0.2, 6.4, m, 5.84, b, 'metal', TEJA);
    caja(0.2, W - 0.2, 6.36, 6.44, m - 0.12, m + 0.12, 'metal', 0x75797a);
    for (let k = 0; k < 3; k++) {
      const x = 2.6 + k * 4.5;
      const h0 = 5.84 + 0.56 * 0.2 + 0.02, h1 = 5.84 + 0.56 * 0.8 + 0.02;
      const z0 = a + paso * 0.1, z1 = a + paso * 0.4;
      cuad([x, h0, z0], [x + 0.9, h0, z0], [x + 0.9, h1, z1], [x, h1, z1], 'liso', 0xc3c9c4);
    }
  }

  // ---------- Dark base: fine tile joints ----------
  for (let j = 1; j < 4; j++) {
    pano('frente', 0, W, j * 0.56, j * 0.56 + 0.012, 0.115, 'liso', 0x343235);
  }
  for (let i = 1; i < 13; i++) {
    const x = i * W / 13;
    pano('frente', x, x + 0.012, 0, Y0, 0.115, 'liso', 0x323033);
  }

  // ---------- Bulging horizontal blue cladding ----------
  const N = 17, H = (Y1 - Y0) / N;
  const mezcla = (c1, c2, t) => {
    const f = s => Math.round(((c1 >> s) & 255) * (1 - t) + ((c2 >> s) & 255) * t);
    return (f(16) << 16) | (f(8) << 8) | f(0);
  };
  const perfil = [[0, 0], [0.12, -0.07], [0.45, -0.1], [0.8, -0.065], [1, 0]];
  const tonos = [0.45, 0.1, 0, 0.16];
  const lama = (x0, x1, y, base) => {
    for (let k = 0; k < 4; k++) {
      const p = perfil[k], q = perfil[k + 1];
      cuad([x0, y + p[0] * H, p[1]], [x1, y + p[0] * H, p[1]],
           [x1, y + q[0] * H, q[1]], [x0, y + q[0] * H, q[1]],
           'liso', mezcla(base, 0x16366f, tonos[k]));
    }
  };
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    const base = mezcla(0x3280e0, 0x2f62ac, i / (N - 1));
    if (y > 3.2 && y + H < 4.45) {
      lama(0, 11.8, y, base);
      lama(11.8, W, y, mezcla(base, 0x35587f, 0.55));     // faded patch
    } else {
      lama(0, W, y, base);
    }
  }
  caja(0, 0.04, Y0, Y1, -0.1, 0, 'liso', AZUL);
  caja(W - 0.04, W, Y0, Y1, -0.1, 0, 'liso', AZUL);
  caja(0, W, Y0 - 0.04, Y0 + 0.05, -0.1, 0.14, 'metal', 0x2b70cc);
  [2.6, 4.1, 8.75, 11.6].forEach(x => caja(x, x + 0.02, Y0, Y1, -0.108, 0, 'liso', 0x24549a));

  // ---------- Strip window at the right end ----------
  const vx0 = 13.6, vx1 = 14.88, vy0 = 3.25, vy1 = 4.25;
  caja(vx0, vx1, vy0, vy1, -0.11, 0, 'liso', 0x1c2733);
  caja(vx0 - 0.08, vx1 + 0.08, vy1, vy1 + 0.09, -0.24, 0, 'liso', 0x2b6ac4);
  caja(vx0 - 0.08, vx1 + 0.08, vy0 - 0.09, vy0, -0.24, 0, 'liso', 0x2f78d8);
  caja(vx0 - 0.08, vx0, vy0, vy1, -0.24, 0, 'liso', 0x2861b4);
  caja(vx1, vx1 + 0.08, vy0, vy1, -0.24, 0, 'liso', 0x2861b4);
  ventana('frente', vx0, vx1, vy0, vy1, -0.11,
    { vidrio: 0x2b3336, marco: 0x202225, grosor: 0.05, saliente: 0.05, nx: 4, ny: 1 });

  // ---------- Large framed light boxes ----------
  const SY0 = 2.85, SY1 = 5.52, G = 0.12;
  const zCara = -0.36, zVerde = -0.366, zLetra = -0.373;

  const pieza = (pts, color) => {                         // quad cropped at the lot edge
    if (Math.max(pts[0][0], pts[1][0], pts[2][0], pts[3][0]) <= 0.01) return;
    const q = pts.map(p => [Math.max(0, p[0]), p[1], zLetra]);
    cuad(q[0], q[1], q[2], q[3], 'liso', color);
  };
  const anillo = (cx, cy, rx, ry, ix, iy, n) => {
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      pieza([
        [cx + rx * Math.cos(a), cy + ry * Math.sin(a)],
        [cx + rx * Math.cos(b), cy + ry * Math.sin(b)],
        [cx + ix * Math.cos(b), cy + iy * Math.sin(b)],
        [cx + ix * Math.cos(a), cy + iy * Math.sin(a)]
      ], LETRA);
    }
  };
  const barra = (x0, x1, y0, y1) =>
    pieza([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], LETRA);

  // d = horizontal shift; the left sign is cut by the lot boundary
  const valla = (d, cortada) => {
    const x0 = cortada ? 0 : 4.15 + d, x1 = 8.5 + d;
    const ix0 = cortada ? 0 : x0 + G, ix1 = x1 - G;
    caja(x0, x1, SY0, SY1, -0.35, 0, 'metal', MARCO);
    caja(x0, x1, SY1 - G, SY1, -0.45, -0.35, 'metal', MARCO);
    caja(x0, x1, SY0, SY0 + G, -0.45, -0.35, 'metal', MARCO);
    caja(ix1, x1, SY0 + G, SY1 - G, -0.45, -0.35, 'metal', MARCO);
    if (!cortada) caja(x0, ix0, SY0 + G, SY1 - G, -0.45, -0.35, 'metal', MARCO);

    const yb = SY0 + G, yt = SY1 - G, n = 14;
    pano('frente', ix0, ix1, yb, yt, zCara, 'liso', NARANJA);
    const borde = v => 0.1 + 0.52 * v * v;
    for (let i = 0; i < n; i++) {                         // glazed green disc
      const v0 = -1 + 2 * i / n, v1 = -1 + 2 * (i + 1) / n;
      const ya = yb + (yt - yb) * i / n, yc = yb + (yt - yb) * (i + 1) / n;
      const l0 = cortada ? 0 : ix0 + borde(v0), l1 = cortada ? 0 : ix0 + borde(v1);
      cuad([l0, ya, zVerde], [ix1 - borde(v0), ya, zVerde],
           [ix1 - borde(v1), yc, zVerde], [l1, yc, zVerde], 'vidrio', VERDE);
    }
    // vertical joints of the face
    [5.65, 7.05].forEach(x => {
      const u = x + d;
      if (u > 0.05) pano('frente', u, u + 0.012, yb, yt, -0.369, 'liso', 0x27785f);
    });

    // big figures
    if (!cortada) {
      anillo(5.28 + d, 4.49, 0.4, 0.34, 0.16, 0.14, 20);
      anillo(5.28 + d, 3.87, 0.45, 0.39, 0.19, 0.17, 20);
    }
    anillo(6.27 + d, 4.15, 0.48, 0.67, 0.21, 0.4, 28);
    // %
    anillo(6.98 + d, 4.67, 0.17, 0.18, 0.075, 0.08, 16);
    anillo(7.38 + d, 4.29, 0.17, 0.18, 0.075, 0.08, 16);
    pieza([[6.92 + d, 4.12], [7.05 + d, 4.12], [7.44 + d, 4.84], [7.31 + d, 4.84]], LETRA);
    // D
    barra(6.84 + d, 6.97 + d, 3.52, 4.06);
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + Math.PI * i / 10, b = -Math.PI / 2 + Math.PI * (i + 1) / 10;
      const cx = 7.03 + d, cy = 3.79;
      pieza([
        [cx + 0.29 * Math.cos(a), cy + 0.27 * Math.sin(a)],
        [cx + 0.29 * Math.cos(b), cy + 0.27 * Math.sin(b)],
        [cx + 0.15 * Math.cos(b), cy + 0.15 * Math.sin(b)],
        [cx + 0.15 * Math.cos(a), cy + 0.15 * Math.sin(a)]
      ], LETRA);
    }
    barra(6.97 + d, 7.03 + d, 3.52, 3.64);
    barra(6.97 + d, 7.03 + d, 3.94, 4.06);
    // t
    barra(7.42 + d, 7.53 + d, 3.52, 4.03);
    barra(7.36 + d, 7.62 + d, 3.82, 3.91);
    barra(7.53 + d, 7.61 + d, 3.52, 3.61);
    // o
    anillo(7.84 + d, 3.72, 0.2, 0.2, 0.09, 0.095, 18);

    // small lettering
    if (cortada) {
      aviso('frente', 0.08, 1.5, 4.9, 5.1, zLetra, 'IDACIÓN', { fondo: VERDE, tinta: LETRA });
      aviso('frente', 0.05, 1.8, 3.08, 3.19, zLetra, 'Válido hasta el 26 de febrero de 2020', { fondo: VERDE, tinta: LETRA });
    } else {
      aviso('frente', 5.1 + d, 7.5 + d, 4.9, 5.1, zLetra, 'LIQUIDACIÓN', { fondo: VERDE, tinta: LETRA });
      aviso('frente', 5.55 + d, 7.8 + d, 3.08, 3.19, zLetra, 'T&C en www.tiotti.com.co • Válido hasta el 26 de febrero de 2020', { fondo: VERDE, tinta: LETRA });
      // round "tt" logo
      const cx = 5.29 + d, cy = 3.2, r = 0.17;
      for (let i = 0; i < 8; i++) {
        const a = Math.PI * i / 8, b = Math.PI * (i + 1) / 8;
        cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), zLetra],
             [cx + r * Math.cos(b), cy + r * Math.sin(b), zLetra],
             [cx + r * Math.cos(b), cy - r * Math.sin(b), zLetra],
             [cx + r * Math.cos(a), cy - r * Math.sin(a), zLetra], 'liso', 0x3b9bd0);
      }
      aviso('frente', cx - 0.1, cx + 0.1, cy - 0.1, cy + 0.1, zLetra - 0.005, 'tt', { fondo: 0x3b9bd0, tinta: 0xeaf4f6 });
    }
  };
  valla(-6, true);
  valla(0, false);

  // ---------- Side party walls: shallow structural bands ----------
  for (let i = 1; i < 8; i++) {
    const z = i * 5;
    pano('izq', z - 0.15, z + 0.15, 0, 5.8, -0.005, 'concreto', 0x98938b);
    pano('der', z - 0.15, z + 0.15, 0, 5.8, W + 0.005, 'concreto', 0x98938b);
  }

  // ---------- Back: loading door, service door, high windows ----------
  caja(5.5, 9.5, 0, 3.6, B, B + 0.06, 'metal', 0x6d7274);
  for (let i = 1; i < 9; i++) {
    pano('fondo', 5.5, 9.5, i * 0.4, i * 0.4 + 0.03, B + 0.065, 'metal', 0x53585a);
  }
  caja(11.5, 12.5, 0, 2.2, B, B + 0.05, 'metal', 0x4b5053);
  rejilla(0.8, 14.2, 4.3, 5.3, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, { vidrio: 0x46555a, marco: 0x3a3d3f, nx: 3, ny: 1 });
  }, { margenX: 0.3, margenY: 0.05 });
}
