export const medidas = { ancho: 12.5, fondo: 29.4, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const WALL = 0xdedccf, WALL2 = 0xcfcdc1, BLUE = 0x2f5da6, TRIM = 0x5a7296, WHITE = 0xe9e9e4;
  const GLASS = 0x46545c, MORTAR = 0xa8977a, RED = 0xc4242b, DARK = 0x2b2d31, ROOF = 0x8d8c86;
  const X0 = 4.05, X1 = 9.8, XR = 12.45, Z0 = 0.6, ZW = 1.5, H = 6.6, HP = 6.85;
  const STONES = [0xd0bb94, 0xc2a87c, 0xdccba8, 0xb99a6c, 0xcdb48a, 0xd8c4a0, 0xac9474, 0xc9b79a];

  // deterministic pseudo-noise
  const h = (i, j, k) => {
    const s = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453;
    return s - Math.floor(s);
  };

  // irregular flagstone cladding
  function piedra(cara, a0, a1, y0, y1, p, seed) {
    pano(cara, a0, a1, y0, y1, p - 0.012, 'concreto', MORTAR);
    const nx = Math.max(1, Math.round((a1 - a0) / 0.42));
    const ny = Math.max(1, Math.round((y1 - y0) / 0.36));
    const da = (a1 - a0) / nx, dy = (y1 - y0) / ny;
    const v = (i, j) => [
      a0 + i * da + ((i > 0 && i < nx) ? (h(i, j, seed) - 0.5) * da * 0.7 : 0),
      y0 + j * dy + ((j > 0 && j < ny) ? (h(i, j, seed + 5) - 0.5) * dy * 0.7 : 0)
    ];
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const c = [v(i, j), v(i + 1, j), v(i + 1, j + 1), v(i, j + 1)];
      const ca = (c[0][0] + c[1][0] + c[2][0] + c[3][0]) / 4;
      const cy = (c[0][1] + c[1][1] + c[2][1] + c[3][1]) / 4;
      const q = c.map(t => {
        const a = ca + (t[0] - ca) * 0.93, y = cy + (t[1] - cy) * 0.93;
        return cara === 'frente' ? [a, y, p - 0.025] : [p - 0.025, y, a];
      });
      cuad(q[0], q[1], q[2], q[3], 'concreto', STONES[Math.floor(h(i, j, seed + 9) * STONES.length)]);
    }
  }

  // ---------- MAIN VOLUMES ----------
  // front block, with the entrance recess at ground level
  caja(X0, 7.0, 0, 2.85, Z0, 3, 'liso', WALL);
  caja(7.0, 9.45, 0, 2.85, 1.3, 3, 'liso', WALL);
  caja(9.45, X1, 0, 2.85, Z0, 3, 'liso', WALL);
  caja(X0, X1, 2.85, H, Z0, 3, 'liso', WALL);
  caja(X0, X1, 0, H, 3, 17, 'liso', WALL);
  // recessed right wing
  caja(X1, XR, 0, H - 0.1, ZW, 17, 'liso', WALL);
  // left wing, behind the shop
  caja(0.12, X0, 0, 5.9, 10.5, 21, 'liso', WALL2);
  // rear block
  caja(X0, XR, 0, 5.6, 17, 28.7, 'liso', WALL2);
  caja(0.12, X0, 0, 3.2, 21, 28.6, 'liso', WALL2);

  // ---------- ROOFS AND PARAPETS ----------
  techo(X0 + 0.15, XR - 0.15, 1.7, 16.85, H + 0.02, 'concreto', ROOF);
  caja(X0, X1, H, HP, Z0, Z0 + 0.18, 'liso', WALL);
  caja(X0, X0 + 0.18, H, HP, Z0, 17, 'liso', WALL);
  caja(X1 - 0.18, X1, H, HP, Z0, ZW + 0.2, 'liso', WALL);
  caja(X1 - 0.18, XR, H - 0.1, HP - 0.08, ZW, ZW + 0.18, 'liso', WALL);
  caja(XR - 0.18, XR, H - 0.1, HP - 0.08, ZW, 17, 'liso', WALL);
  caja(X0, XR, H - 0.1, HP - 0.08, 16.82, 17, 'liso', WALL);
  // blue-grey coping
  caja(X0 - 0.06, X1 + 0.06, HP, HP + 0.07, Z0 - 0.06, Z0 + 0.22, 'liso', TRIM);
  caja(X0 - 0.06, X0 + 0.22, HP, HP + 0.07, Z0 + 0.22, 17, 'liso', TRIM);
  caja(X1 - 0.2, X1 + 0.06, HP, HP + 0.07, Z0 + 0.22, ZW + 0.2, 'liso', TRIM);
  caja(X1 + 0.06, XR, HP - 0.08, HP - 0.01, ZW - 0.06, ZW + 0.2, 'liso', TRIM);
  // left wing: grey sloping roof
  inclinado(0.12, X0, 5.92, 10.5, 6.5, 15.75, 'metal', 0x777b7e);
  inclinado(0.12, X0, 6.5, 15.75, 5.92, 21, 'metal', 0x777b7e);
  for (const x of [0.13, X0 - 0.01])
    cuad([x, 5.9, 10.5], [x, 5.9, 21], [x, 6.5, 15.75], [x, 6.5, 15.75], 'liso', WALL2);
  caja(0.12, X0, 5.8, 5.95, 10.42, 10.5, 'liso', BLUE);
  // rear roofs
  techo(X0, XR, 17, 28.7, 5.62, 'concreto', ROOF);
  techo(0.12, X0, 21, 28.6, 3.22, 'concreto', ROOF);
  caja(X0, XR, 5.6, 5.8, 28.52, 28.7, 'liso', WALL2);
  caja(XR - 0.18, XR, 5.6, 5.8, 17, 28.52, 'liso', WALL2);
  caja(X0, X0 + 0.18, 5.6, 5.8, 17, 28.52, 'liso', WALL2);
  // stair head and skylight
  caja(9.4, 12, H, 7.8, 12.5, 15.5, 'liso', WALL2);
  caja(9.3, 12.1, 7.8, 7.9, 12.4, 15.6, 'concreto', ROOF);
  caja(5.6, 7.8, H, 6.95, 8, 11, 'metal', 0x9a9d9e);
  techo(5.7, 7.7, 8.1, 10.9, 6.97, 'vidrio', 0x6d7f88);
  // roof floodlight arm above the logo
  caja(7.8, 7.85, HP, 7.45, 0.66, 0.71, 'metal', 0x77787a);
  caja(7.35, 7.85, 7.4, 7.45, 0.66, 0.71, 'metal', 0x77787a);
  caja(7.2, 7.45, 7.36, 7.46, 0.6, 0.78, 'metal', 0x8a6a50);

  // ---------- STONE CLADDING ----------
  piedra('frente', X0, 7.0, 0, 2.85, Z0, 1);
  piedra('izq', Z0, 5.8, 0, 2.85, X0, 2);
  piedra('izq', 5.8, 7.9, 0, H, X0, 3);
  piedra('frente', X1 + 0.18, XR, 0, 1.15, ZW, 4);

  // ---------- PROJECTING CORNER WINDOWS ----------
  function esquina(y0, y1, xE, zE, nf, ns, ny) {
    const xo = 3.8, zo = 0.32, t = 0.15;
    for (const [a, b] of [[y0, y0 + t], [y1 - t, y1]]) {
      caja(xo, xE, a, b, zo, Z0, 'liso', BLUE);
      caja(xo, X0, a, b, Z0, zE, 'liso', BLUE);
    }
    caja(xE - t, xE, y0 + t, y1 - t, zo, Z0, 'liso', BLUE);
    caja(xo, X0, y0 + t, y1 - t, zE - t, zE, 'liso', BLUE);
    const a = y0 + t, b = y1 - t, gx = xo + 0.09, gz = zo + 0.09;
    pano('frente', gx, xE - t, a, b, gz, 'vidrio', GLASS);
    pano('izq', gz, zE - t, a, b, gx, 'vidrio', GLASS);
    // corner post
    caja(xo + 0.03, xo + 0.12, a, b, zo + 0.03, zo + 0.12, 'metal', WHITE);
    for (let i = 1; i < nf; i++) {
      const x = gx + (xE - t - gx) * i / nf;
      caja(x - 0.03, x + 0.03, a, b, gz - 0.04, gz + 0.02, 'metal', WHITE);
    }
    for (let i = 1; i < ns; i++) {
      const z = gz + (zE - t - gz) * i / ns;
      caja(gx - 0.04, gx + 0.02, a, b, z - 0.03, z + 0.03, 'metal', WHITE);
    }
    for (let j = 1; j < ny; j++) {
      const y = a + (b - a) * j / ny;
      caja(gx, xE - t, y - 0.015, y + 0.015, gz - 0.03, gz + 0.02, 'metal', WHITE);
      caja(gx - 0.03, gx + 0.02, y - 0.015, y + 0.015, gz, zE - t, 'metal', WHITE);
    }
  }
  esquina(4.15, 5.7, 6.15, 5.6, 3, 6, 1);
  esquina(1.2, 2.8, 5.85, 4.3, 4, 7, 2);

  // ---------- ENTRANCE ----------
  caja(6.85, 9.95, 2.82, 2.98, 0.05, Z0, 'liso', BLUE);
  caja(6.9, 9.9, 2.76, 2.82, 0.1, Z0, 'liso', WHITE);
  caja(7.0, 9.45, 0, 0.17, 0.4, 1.3, 'concreto', 0xb5ab98);
  caja(7.0, 9.45, 0.17, 0.34, 0.8, 1.3, 'concreto', 0xbdb3a0);
  ventana('frente', 7.45, 8.75, 0.34, 2.25, 1.3, {vidrio: 0x36424a, marco: WHITE, grosor: 0.08, nx: 3, ny: 1});
  ventana('frente', 7.45, 8.75, 2.27, 2.7, 1.3, {vidrio: 0x4c6460, marco: WHITE, grosor: 0.06, nx: 4, ny: 1});
  for (let i = 0; i < 9; i++) {
    const x = 7.6 + i * 0.125;
    caja(x - 0.012, x + 0.012, 0.42, 2.18, 1.22, 1.3, 'metal', 0xd4d5d2);
  }
  caja(8.18, 8.22, 1.05, 1.45, 1.17, 1.3, 'metal', 0x6b6d70);
  // stone planter on the right of the door
  caja(8.95, 9.8, 0, 0.75, 0.42, Z0 + 0.1, 'concreto', 0xc7b48f);
  piedra('frente', 8.95, 9.8, 0, 0.75, 0.42, 6);

  // ---------- SIGNS ----------
  const zs = Z0 - 0.02;
  aviso('frente', 4.15, 9.15, 3.34, 3.7, zs, 'Bachillerato Flexible 2 grados en 1 año', {fondo: WALL, tinta: 0x33363a});
  aviso('frente', 6.4, 8.9, 3.02, 3.34, zs, 'PBX:6254205', {fondo: WALL, tinta: 0x17181a});
  aviso('frente', 6.4, 9.0, 3.8, 4.3, zs, 'UNICAP', {fondo: WALL, tinta: 0x6f7880});
  caja(7.4, 9.5, 4.34, 4.36, Z0 - 0.03, Z0, 'metal', 0x8b8f90);

  // round logo
  const cx = 7.75, cy = 5.08, R = 0.54, zl = Z0 - 0.1;
  caja(cx - 0.34, cx + 0.34, cy - 0.34, cy + 0.34, zl + 0.005, Z0, 'liso', 0x35749f);
  const N = 28, P = i => [cx + R * Math.cos(i * 2 * Math.PI / N), cy + R * Math.sin(i * 2 * Math.PI / N), zl];
  for (let i = 0; i < N; i += 2) cuad([cx, cy, zl], P(i), P(i + 1), P(i + 2), 'liso', 0x3f8fc4);
  for (let i = 0; i < N; i++) {
    const a = P(i), b = P(i + 1);
    cuad(a, b, [b[0], b[1], Z0], [a[0], a[1], Z0], 'liso', 0x2c6c9b);
  }
  for (const d of [-0.32, -0.12, 0.12, 0.32]) {
    const w = Math.sqrt(R * R - d * d) - 0.03;
    for (let k = 0; k < 6; k++) {
      const u0 = -1 + k / 3, u1 = -1 + (k + 1) / 3;
      const f = u => cy + d - 0.06 * (1 - u * u);
      cuad([cx + u0 * w, f(u0) - 0.014, zl - 0.008], [cx + u1 * w, f(u1) - 0.014, zl - 0.008],
           [cx + u1 * w, f(u1) + 0.014, zl - 0.008], [cx + u0 * w, f(u0) + 0.014, zl - 0.008], 'liso', 0xd7e8f0);
    }
  }
  // raised "U"
  caja(cx - 0.22, cx - 0.12, cy - 0.14, cy + 0.26, zl - 0.06, zl + 0.01, 'liso', 0xf2f4f4);
  caja(cx + 0.12, cx + 0.22, cy - 0.14, cy + 0.26, zl - 0.06, zl + 0.01, 'liso', 0xf2f4f4);
  caja(cx - 0.16, cx + 0.16, cy - 0.24, cy - 0.14, zl - 0.06, zl + 0.01, 'liso', 0xf2f4f4);
  caja(cx - 0.27, cx - 0.07, cy + 0.26, cy + 0.3, zl - 0.06, zl + 0.01, 'liso', 0xf2f4f4);
  caja(cx + 0.07, cx + 0.27, cy + 0.26, cy + 0.3, zl - 0.06, zl + 0.01, 'liso', 0xf2f4f4);

  // ---------- RIGHT WING ----------
  function cajon(y0, y1, ny) {
    const a = 10.3, b = 12.4, zf = ZW - 0.25, t = 0.14;
    caja(a, b, y0, y0 + t, zf, ZW, 'liso', BLUE);
    caja(a, b, y1 - t, y1, zf, ZW, 'liso', BLUE);
    caja(a, a + t, y0 + t, y1 - t, zf, ZW, 'liso', BLUE);
    caja(b - t, b, y0 + t, y1 - t, zf, ZW, 'liso', BLUE);
    ventana('frente', a + t, b - t, y0 + t, y1 - t, ZW - 0.08, {vidrio: GLASS, marco: WHITE, grosor: 0.05, nx: 3, ny: ny});
  }
  cajon(4.15, 5.7, 1);
  cajon(1.2, 2.8, 2);
  // downpipe
  caja(9.98, 10.07, 0, H - 0.1, ZW - 0.1, ZW, 'liso', 0xd2d0c5);

  // ---------- LEFT SHOP: PAPELERIA PARQUE ----------
  caja(0.12, X0 - 0.03, 0, 4.6, 7.9, 10.5, 'liso', DARK);
  techo(0.12, X0 - 0.03, 7.9, 10.5, 4.62, 'metal', 0x8e2a2c);
  caja(0.15, 3.98, 2.75, 4.75, 7.8, 7.9, 'metal', RED);
  for (let i = 0; i <= 19; i++) {
    const x = 0.17 + i * 0.198;
    caja(x, x + 0.035, 2.75, 4.75, 7.765, 7.8, 'metal', 0xa91c23);
  }
  pano('izq', 7.9, 10.5, 2.75, 4.6, 0.11, 'metal', RED);
  // awning
  inclinado(0.2, 3.9, 2.3, 7.28, 2.78, 7.8, 'liso', 0xd23a40);
  for (const x of [0.2, 3.9])
    cuad([x, 2.3, 7.28], [x, 2.78, 7.8], [x, 2.3, 7.9], [x, 2.3, 7.28], 'liso', RED);
  caja(0.2, 3.9, 1.96, 2.32, 7.28, 7.32, 'liso', 0xd23a40);
  caja(0.2, 0.25, 2.26, 2.32, 7.3, 7.9, 'metal', DARK);
  caja(3.85, 3.9, 2.26, 2.32, 7.3, 7.9, 'metal', DARK);
  aviso('frente', 0.6, 3.5, 1.98, 2.3, 7.265, 'Papelería Parque', {fondo: 0xd23a40, tinta: 0xffffff});
  // shopfront
  ventana('frente', 0.5, 1.9, 0.05, 2.25, 7.9, {vidrio: 0x2f3436, marco: 0x1d1e20, nx: 2, ny: 1});
  ventana('frente', 2.05, 3.55, 0.8, 2.25, 7.9, {vidrio: 0x4b5a60, marco: 0x1d1e20, nx: 2, ny: 1});
  aviso('frente', 2.15, 3.45, 0.2, 0.7, 7.87, 'COPIAS LASER', {fondo: 0x2674b8, tinta: 0xffffff});

  // ---------- SIDES AND BACK ----------
  // left wing, above the shop
  ventana('frente', 1.2, 3.0, 4.95, 5.6, 10.5, {vidrio: GLASS, marco: BLUE, nx: 3, ny: 1});
  // side of the rear block over the low rear roof
  rejilla(21.6, 28.2, 3.7, 5.0, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, X0, {vidrio: GLASS, marco: BLUE, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0});
  // back elevation
  rejilla(4.4, 12.1, 3.8, 5.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 28.7, {vidrio: GLASS, marco: BLUE, nx: 3, ny: 1});
  }, {margenX: 0.35, margenY: 0});
  ventana('fondo', 4.75, 6.6, 1.1, 2.5, 28.7, {vidrio: GLASS, marco: BLUE, nx: 3, ny: 1});
  ventana('fondo', 7.6, 8.7, 0.05, 2.4, 28.7, {vidrio: 0x36424a, marco: WHITE, nx: 2, ny: 1});
  ventana('fondo', 9.8, 11.7, 1.1, 2.5, 28.7, {vidrio: GLASS, marco: BLUE, nx: 3, ny: 1});
  ventana('fondo', 1.2, 2.9, 1.2, 2.4, 28.6, {vidrio: GLASS, marco: BLUE, nx: 2, ny: 1});
}
