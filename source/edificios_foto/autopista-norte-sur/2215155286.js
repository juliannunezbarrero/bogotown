export const medidas = { ancho: 7.6, fondo: 10.8, alto: 7.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.6, NEGRO = 0x25272b, OSC = 0x17191c, AZUL = 0x2f8fd8, BLANCO = 0xf0f2f3;
  const GRIS = 0x8f8d87, LAD = 0x74483a, CHAPA = 0x87919a;

  // ---------- Massing ----------
  caja(0, W, 0, 6.5, 3, 10.7, 'concreto', GRIS);
  caja(0, W, 4.4, 6.5, 0.25, 3, 'concreto', GRIS);
  caja(0, 0.3, 0, 4.4, 0.25, 3, 'concreto', GRIS);
  caja(4.0, 4.4, 0, 4.4, 0.25, 3, 'ladrillo', LAD);
  caja(4.4, W, 0, 4.4, 0.6, 3, 'concreto', GRIS);

  // ---------- Black front skin ----------
  caja(0, 0.5, 0, 4.4, 0, 0.25, 'liso', NEGRO);
  caja(4.0, 4.45, 0, 4.4, 0, 0.25, 'liso', NEGRO);
  caja(7.3, W, 0, 4.4, 0, 0.6, 'liso', NEGRO);
  caja(4.45, 7.3, 3.1, 4.4, 0, 0.6, 'liso', NEGRO);
  caja(0, W, 4.4, 7.08, 0, 0.25, 'liso', NEGRO);
  for (let i = 1; i < 6; i++) {
    const x = i * W / 6;
    pano('frente', x - 0.008, x + 0.008, 4.45, 6.95, -0.006, 'liso', 0x1c1e21);
  }
  // steel lintel and string of bulbs
  caja(0, W, 4.4, 4.5, -0.05, 0, 'metal', OSC);
  for (let i = 0; i < 19; i++) {
    const x = 0.2 + i * 0.4;
    caja(x - 0.025, x + 0.025, 4.34, 4.4, -0.05, 0.01, 'liso', 0xe8e6da);
  }

  // ---------- Left bay: deep recess with open gate ----------
  caja(0.3, 4.0, 0, 0.04, 0.05, 3, 'concreto', 0x6d6e6d);
  caja(0.5, 4.0, 0, 0.05, 0, 0.18, 'liso', 0x3a78a5);
  pano('izq', 0.25, 3, 0.04, 4.4, 3.985, 'ladrillo', LAD);
  pano('frente', 0.3, 4.0, 0.04, 4.4, 2.985, 'liso', 0x292524);
  pano('frente', 2.9, 3.98, 0.04, 4.4, 2.97, 'ladrillo', 0x5c3a30);
  ventana('frente', 0.5, 2.8, 0.05, 3.2, 2.96, {vidrio: 0x14181c, marco: 0x303236, nx: 3, ny: 2});
  caja(0.5, 4.0, 4.2, 4.4, 0.1, 0.3, 'metal', 0x202225);
  caja(3.88, 4.0, 0, 4.4, 0.05, 0.2, 'metal', 0x2b2d31);

  // corrugated metal gate, swung inward from the left jamb
  const gx0 = 0.5, gz0 = 0.2, gx1 = 2.2, gz1 = 1.35, n = 28;
  const gp = i => {
    const t = i / n, o = (i % 2 ? 0.035 : -0.035);
    return [gx0 + (gx1 - gx0) * t + o * 0.55, gz0 + (gz1 - gz0) * t - o * 0.83];
  };
  for (let i = 0; i < n; i++) {
    const a = gp(i), b = gp(i + 1);
    cuad([a[0], 0.03, a[1]], [b[0], 0.03, b[1]], [b[0], 4.4, b[1]], [a[0], 4.4, a[1]],
      'metal', i % 2 ? CHAPA : 0x77818a);
  }
  [0.05, 2.1, 4.2].forEach(y =>
    cuad([gx0, y, gz0 - 0.05], [gx1, y, gz1 - 0.05], [gx1, y + 0.1, gz1 - 0.05], [gx0, y + 0.1, gz0 - 0.05],
      'metal', 0x606a72));
  caja(gx1 - 0.04, gx1 + 0.04, 0, 4.4, gz1 - 0.04, gz1 + 0.04, 'metal', 0x59626a);

  // ---------- Right bay: half-raised roller shutter ----------
  ventana('frente', 4.45, 7.3, 0.05, 2.5, 0.58, {vidrio: 0x12161a, marco: 0x26282b, nx: 3, ny: 1});
  caja(4.45, 7.3, 0, 0.05, 0.02, 0.6, 'concreto', 0x777773);
  caja(4.45, 7.3, 2.42, 3.1, 0.28, 0.6, 'metal', 0xa3a9aa);
  for (let i = 0; i < 7; i++) {
    const y = 2.46 + i * 0.09;
    caja(4.45, 7.3, y, y + 0.045, 0.25, 0.28, 'metal', 0xb8bdbd);
  }
  caja(4.45, 7.3, 2.38, 2.45, 0.23, 0.6, 'metal', 0x6d7375);
  caja(4.45, 4.53, 0, 3.1, 0.18, 0.6, 'metal', 0x3b3e42);
  caja(7.22, 7.3, 0, 3.1, 0.18, 0.6, 'metal', 0x3b3e42);

  // ---------- Rounded light-box signs ----------
  function pastilla(x0, x1, y0, y1, sal, color) {
    const r = (y1 - y0) / 2, k = 8;
    caja(x0 + r, x1 - r, y0, y1, -sal, 0, 'liso', color);
    for (let i = 0; i < k; i++) {
      const ya = y0 + i * 2 * r / k, yb = ya + 2 * r / k;
      const d = (ya + yb) / 2 - (y0 + r), c = Math.sqrt(r * r - d * d);
      caja(x0 + r - c, x0 + r, ya, yb, -sal, 0, 'liso', color);
      caja(x1 - r, x1 - r + c, ya, yb, -sal, 0, 'liso', color);
    }
  }
  function letrero(x0, x1, y0, y1, l1, l2) {
    pastilla(x0, x1, y0, y1, 0.1, 0xb9def5);
    pastilla(x0 + 0.035, x1 - 0.035, y0 + 0.035, y1 - 0.035, 0.13, AZUL);
    const m = (y0 + y1) / 2, a = x0 + 0.22, b = x1 - 0.22;
    aviso('frente', a, b, m, y1 - 0.055, -0.136, l1, {fondo: AZUL, tinta: 0xffffff});
    aviso('frente', a, b, y0 + 0.055, m, -0.136, l2, {fondo: AZUL, tinta: 0xffffff});
  }
  letrero(0.3, 1.95, 4.7, 5.22, 'MOTOR', 'A VAPOR');
  letrero(2.2, 4.45, 4.7, 5.3, 'DETAILING', 'PORCENALIZADO');
  letrero(4.75, 6.75, 4.75, 5.33, 'LAVADO DE', 'COJINERIA');

  // AUTOLAVADO sign
  caja(4.15, 5.05, 3.55, 4.28, -0.1, 0, 'liso', AZUL);
  pastilla(4.15, 5.8, 3.55, 3.95, 0.1, AZUL);
  aviso('frente', 4.2, 5.02, 3.93, 4.25, -0.108, 'AUTO', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 4.2, 5.62, 3.6, 3.92, -0.108, 'LAVADO', {fondo: AZUL, tinta: 0xffffff});

  // 24 HORAS round sign
  function disco(cx, cy, r, sal, color) {
    const k = 14;
    for (let i = 0; i < k; i++) {
      const ya = cy - r + i * 2 * r / k, yb = ya + 2 * r / k;
      const d = (ya + yb) / 2 - cy, c = Math.sqrt(r * r - d * d);
      caja(cx - c, cx + c, ya, yb, -sal, 0, 'liso', color);
    }
  }
  disco(6.45, 3.93, 0.44, 0.08, 0xd4eaf6);
  disco(6.45, 3.93, 0.4, 0.1, AZUL);
  disco(6.45, 3.93, 0.335, 0.12, 0xdcebf3);
  aviso('frente', 6.2, 6.7, 3.88, 4.14, -0.126, '24', {fondo: 0xdcebf3, tinta: 0x1f6fae});
  aviso('frente', 6.2, 6.7, 3.74, 3.88, -0.126, 'HORAS', {fondo: 0xdcebf3, tinta: 0x1f6fae});

  // ---------- LP AUTO CARE logo ----------
  function barra(x0, x1, y0, y1) {
    caja(x0, x1, y0, y1, -0.08, 0, 'liso', BLANCO);
  }
  function relleno(x0, x1, y0, y1) {
    caja(x0, x1, y0, y1, -0.1, 0, 'liso', NEGRO);
  }
  // L
  barra(2.3, 2.62, 5.88, 6.86);
  barra(2.3, 3.12, 5.88, 6.16);
  relleno(2.35, 2.57, 5.93, 6.81);
  relleno(2.35, 3.07, 5.93, 6.11);
  // P
  barra(2.74, 3.02, 6.24, 6.86);
  barra(2.74, 3.52, 6.6, 6.86);
  barra(3.26, 3.52, 6.24, 6.86);
  barra(2.94, 3.52, 6.24, 6.48);
  relleno(2.79, 2.97, 6.29, 6.81);
  relleno(2.79, 3.47, 6.65, 6.81);
  relleno(3.31, 3.47, 6.29, 6.81);
  relleno(2.99, 3.47, 6.29, 6.43);
  // car
  const zc = -0.085;
  caja(3.25, 4.4, 5.95, 6.2, -0.08, 0, 'liso', BLANCO);
  caja(3.6, 4.2, 6.2, 6.5, -0.08, 0, 'liso', BLANCO);
  cuad([3.25, 6.18, zc], [4.42, 6.18, zc], [4.3, 6.42, zc], [3.55, 6.42, zc], 'liso', BLANCO);
  cuad([3.55, 6.4, zc], [4.3, 6.4, zc], [4.05, 6.78, zc], [3.6, 6.86, zc], 'liso', BLANCO);
  cuad([3.66, 6.46, -0.09], [4.17, 6.44, -0.09], [3.99, 6.7, -0.09], [3.66, 6.77, -0.09], 'liso', NEGRO);
  cuad([3.45, 6.2, -0.09], [3.8, 6.12, -0.09], [3.76, 6.2, -0.09], [3.52, 6.27, -0.09], 'liso', NEGRO);
  cuad([4.05, 6.12, -0.09], [4.36, 6.2, -0.09], [4.32, 6.27, -0.09], [4.08, 6.2, -0.09], 'liso', NEGRO);
  cuad([3.5, 6.0, -0.09], [4.3, 6.0, -0.09], [4.2, 6.08, -0.09], [3.6, 6.08, -0.09], 'liso', NEGRO);
  caja(4.05, 4.3, 6.7, 6.84, -0.08, 0, 'liso', BLANCO);
  // lettering
  caja(2.3, 4.45, 5.44, 5.8, -0.04, 0, 'liso', NEGRO);
  aviso('frente', 2.3, 4.45, 5.44, 5.8, -0.046, 'AUTO CARE', {fondo: NEGRO, tinta: 0xffffff});

  // ---------- Corrugated sheet roof, falling to the back ----------
  const ry = z => 7.15 - 0.05 * z;
  caja(0, W, 6.99, 7.13, -0.06, 0.25, 'metal', 0x3a3a39);
  const ond = 76, dx = W / ond;
  for (let i = 0; i < ond; i++) {
    const h0 = i % 2 ? 0.045 : -0.035, h1 = i % 2 ? -0.035 : 0.045;
    const xa = i * dx, xb = Math.min(W, (i + 1) * dx);
    const claro = i % 24 > 10 && i % 24 < 17;
    cuad([xa, ry(-0.14) + h0, -0.14], [xb, ry(-0.14) + h1, -0.14],
      [xb, ry(10.78) + h1, 10.78], [xa, ry(10.78) + h0, 10.78], 'metal', claro ? 0xa4a69f : 0x85837d);
  }
  // wedges closing the walls up to the roof
  [0.004, W - 0.004].forEach(x =>
    cuad([x, 6.45, 0.2], [x, 6.45, 10.7], [x, ry(10.7), 10.7], [x, ry(0.2), 0.2], 'concreto', GRIS));
  cuad([0, 6.45, 10.69], [W, 6.45, 10.69], [W, ry(10.69), 10.69], [0, ry(10.69), 10.69], 'concreto', GRIS);

  // ---------- Side party walls: concrete frame lines ----------
  [3.0, 5.5, 8.0, 10.4].forEach(z => {
    pano('izq', z, z + 0.25, 0, 6.45, 0.002, 'concreto', 0x7d7b76);
    pano('der', z, z + 0.25, 0, 6.45, W - 0.002, 'concreto', 0x7d7b76);
  });

  // ---------- Back ----------
  rejilla(0.5, 7.1, 4.6, 5.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 10.7, {vidrio: 0x3a464d, marco: 0x55585a, nx: 3, ny: 1});
  }, {margenX: 0.3, margenY: 0.1});
  caja(3.3, 4.3, 0, 2.2, 10.7, 10.75, 'metal', 0x5d6468);
}
