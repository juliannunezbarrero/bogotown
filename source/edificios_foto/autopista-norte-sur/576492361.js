export const medidas = { ancho: 15.3, fondo: 22.4, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15.3, D = 22.4, F = 2.6, H = 7.6;
  const NEGRO = 0x25272b, RIB = 0x34373c, GRIS = 0xb9bbbb, PANEL = 0xa6a8a9;
  const CONC = 0xb3b1aa, BLANCO = 0xd2d1cb, AZUL = 0x3d5388, LETRA = 0xd0d2d2;

  // ---------- Main shed ----------
  caja(0.12, W - 0.12, 0, 6.2, F + 0.2, D - 0.05, 'concreto', CONC);
  const M = W / 2, z0 = F + 0.2, z1 = D;
  cuad([0.02, 6.2, z0], [M, 7.15, z0], [M, 7.15, z1], [0.02, 6.2, z1], 'metal', 0x8d9390);
  cuad([W - 0.02, 6.2, z0], [M, 7.15, z0], [M, 7.15, z1], [W - 0.02, 6.2, z1], 'metal', 0x8d9390);
  cuad([0.12, 6.2, D - 0.05], [M, 6.2, D - 0.05], [W - 0.12, 6.2, D - 0.05], [M, 7.15, D - 0.05], 'concreto', CONC);
  caja(M - 0.15, M + 0.15, 7.08, 7.2, z0, z1, 'metal', 0x7b817e);
  // eaves and gutters
  caja(0.01, 0.16, 6.05, 6.24, z0, D, 'metal', 0x8a938c);
  caja(W - 0.16, W - 0.01, 6.05, 6.24, z0, D, 'metal', 0x8a938c);

  // left side: weathered bays, pale pilasters, painted base
  const bays = [2.8, 8.6, 13.4, 17.6, 22.3];
  const tonos = [0xbbb9b2, 0xb4b2aa, 0x9f9e97, 0xa5a39b];
  for (let i = 0; i < 4; i++) {
    pano('izq', bays[i], bays[i + 1], 2.9, 6.05, 0.105, 'concreto', tonos[i]);
    if (i > 0) caja(0.04, 0.14, 2.9, 6.06, bays[i] - 0.11, bays[i] + 0.11, 'liso', BLANCO);
  }
  pano('izq', 10.9, 13.3, 2.9, 5.9, 0.095, 'concreto', 0xc0beb7);
  pano('izq', 2.8, 22.3, 0, 1.3, 0.1, 'liso', AZUL);
  pano('izq', 2.8, 22.3, 1.3, 1.95, 0.1, 'liso', 0xd9dad8);
  pano('izq', 2.8, 22.3, 1.95, 2.9, 0.1, 'liso', AZUL);
  caja(0.02, 0.13, 0, 6.1, 2.95, 3.06, 'metal', 0x77817b);

  // right side: blank party wall
  for (let i = 1; i < 4; i++)
    caja(W - 0.14, W - 0.04, 0, 6.06, bays[i] - 0.11, bays[i] + 0.11, 'liso', BLANCO);

  // back
  for (let i = 0; i < 4; i++) {
    const a = 1.2 + i * 3.4;
    ventana('fondo', a, a + 2.4, 4.1, 5.2, D - 0.05, {vidrio: 0x52616a, marco: 0x4a4d50, nx: 3, saliente: 0.04});
  }
  pano('fondo', 6.2, 9, 0, 2.7, D - 0.03, 'metal', 0x5c6064);

  // ---------- Black metal facade ----------
  caja(0, W, 0, H, F, F + 0.2, 'metal', NEGRO);
  caja(0, W, 5.85, H, F - 0.3, F, 'metal', NEGRO);
  caja(0, W, 5.5, 5.75, F - 0.18, F, 'metal', NEGRO);
  caja(0, W, 5.75, 5.92, F - 0.5, F, 'liso', GRIS);
  for (let i = 0; i < 51; i++) {
    const x = 0.1 + i * 0.3;
    caja(x, x + 0.07, 5.92, H, F - 0.34, F - 0.3, 'metal', RIB);
    caja(x, x + 0.07, 5.5, 5.75, F - 0.21, F - 0.18, 'metal', RIB);
  }
  for (let i = 0; i < 14; i++) {
    const x = 0.1 + i * 0.3;
    caja(x, x + 0.07, 0, 5.5, F - 0.04, F, 'metal', RIB);
  }
  // braces behind the parapet
  for (let i = 0; i < 5; i++) {
    const x = 0.6 + i * 3.5;
    cuad([x, 6.2, F + 0.9], [x + 0.08, 6.2, F + 0.9], [x + 0.08, 7.4, F + 0.2], [x, 7.4, F + 0.2], 'metal', 0x6b7074);
  }

  // ---------- Parapet lettering and icons ----------
  const P = F - 0.36;
  aviso('frente', 8.0, 14.6, 6.1, 7.05, P, 'BIKE + COFFEE', {fondo: NEGRO, tinta: LETRA});

  const linea = (xa, ya, xb, yb, g, z, c) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', c);
  };
  const aro = (cx, cy, r, g, z, c, n) => {
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      linea(cx + r * Math.cos(a), cy + r * Math.sin(a), cx + r * Math.cos(b), cy + r * Math.sin(b), g, z, c);
    }
  };
  // bicycle
  aro(0.72, 6.2, 0.22, 0.07, P, LETRA, 14);
  aro(1.42, 6.2, 0.22, 0.07, P, LETRA, 14);
  [[0.72, 6.2, 0.9, 6.5], [0.9, 6.5, 1.28, 6.5], [0.9, 6.5, 1.03, 6.2], [0.72, 6.2, 1.03, 6.2],
   [1.03, 6.2, 1.28, 6.5], [1.42, 6.2, 1.25, 6.66], [1.25, 6.66, 1.42, 6.66], [0.9, 6.5, 0.86, 6.62],
   [0.76, 6.63, 0.98, 6.63]].forEach(s => linea(s[0], s[1], s[2], s[3], 0.06, P, LETRA));
  // coffee cup
  cuad([1.88, 6.36, P], [2.36, 6.36, P], [2.26, 6.03, P], [1.98, 6.03, P], 'liso', LETRA);
  aro(2.4, 6.23, 0.09, 0.045, P, LETRA, 8);
  linea(1.8, 5.98, 2.46, 5.98, 0.06, P, LETRA);
  for (let i = 0; i < 3; i++) {
    const x = 2.0 + i * 0.12;
    linea(x, 6.42, x + 0.05, 6.52, 0.045, P, LETRA);
    linea(x + 0.05, 6.52, x, 6.64, 0.045, P, LETRA);
  }
  // wrench
  linea(2.85, 6.26, 3.55, 6.12, 0.15, P, LETRA);
  aro(2.8, 6.27, 0.1, 0.1, P, LETRA, 10);
  aro(3.58, 6.12, 0.1, 0.1, P, LETRA, 10);

  // ---------- KOM logo ----------
  const K = F - 0.06;
  aviso('frente', 0.95, 2.95, 3.4, 4.12, K, 'KOM', {fondo: NEGRO, tinta: 0xe2e4e4});
  linea(1.1, 4.22, 1.82, 5.12, 0.12, K, 0xe2e4e4);
  linea(1.82, 5.12, 2.12, 4.62, 0.12, K, 0xe2e4e4);
  linea(2.12, 4.62, 2.36, 4.92, 0.1, K, 0xe2e4e4);
  linea(2.36, 4.92, 2.8, 4.22, 0.12, K, 0xe2e4e4);
  cuad([1.82, 5.14, K], [2.08, 4.72, K], [1.86, 4.5, K], [1.72, 4.85, K], 'liso', 0xe2e4e4);
  // facade cameras / spotlights
  caja(0.35, 0.47, 4.55, 4.67, F - 0.35, F, 'liso', 0xd5d6d4);
  caja(0.3, 0.42, 3.55, 3.67, F - 0.35, F, 'liso', 0xd5d6d4);
  caja(0.75, 0.84, 5.0, 5.22, F - 0.12, F, 'liso', 0xe4e4e0);

  // ---------- Upper glazed band ----------
  const cortes = [4.1, 7.4, 9.95, 12.4, 14.95];
  const vid = [0x71828a, 0x8b9ca2, 0x84969d, 0x7d9098];
  for (let i = 0; i < 4; i++)
    ventana('frente', cortes[i], cortes[i + 1], 3.2, 5.5, F, {vidrio: vid[i], marco: 0x2c3034, grosor: 0.05, saliente: 0.07});
  // blue vinyl stripes
  [[4.15, 4.75, 0x9fd3e3], [4.75, 5.35, 0x62bce2], [5.35, 6.0, 0x3b9fd6], [6.0, 6.45, 0x246f9f]]
    .forEach(s => pano('frente', s[0], s[1], 3.25, 5.45, F - 0.05, 'liso', s[2]));
  // cyclist graphic
  const G = F - 0.05, CI = 0x3c515b;
  cuad([10.75, 3.25, G], [11.75, 3.25, G], [11.5, 4.15, G], [11.0, 4.3, G], 'liso', CI);
  linea(11.4, 4.1, 11.95, 3.7, 0.16, G, CI);
  linea(11.95, 3.7, 12.1, 3.35, 0.13, G, CI);
  cuad([10.98, 4.3, G - 0.005], [11.3, 4.25, G - 0.005], [11.32, 4.58, G - 0.005], [11.02, 4.6, G - 0.005], 'liso', 0x6c6a66);
  cuad([10.92, 4.55, G - 0.01], [11.4, 4.5, G - 0.01], [11.28, 4.75, G - 0.01], [11.02, 4.77, G - 0.01], 'liso', 0x26343c);

  // ---------- Projecting terrace ----------
  const T0 = 3.6, T1 = 10, TH = 3.12;
  caja(T0, T1, 0, TH, 0.06, F, 'metal', NEGRO);
  caja(T0 - 0.04, T1 + 0.04, TH - 0.08, TH + 0.04, 0, F, 'metal', 0x1d1f22);
  // horizontal siding on both sides
  for (let i = 0; i < 6; i++) {
    const y = 2.1 + i * 0.16;
    caja(T0 - 0.03, T0, y, y + 0.06, 0.06, F, 'metal', RIB);
    caja(T1, T1 + 0.03, y, y + 0.06, 0.06, F, 'metal', RIB);
  }
  // vertical siding and front windows
  for (let i = 0; i < 4; i++) caja(3.66 + i * 0.25, 3.73 + i * 0.25, 2.02, 3.04, 0.02, 0.06, 'metal', RIB);
  for (let i = 0; i < 6; i++) caja(8.5 + i * 0.25, 8.57 + i * 0.25, 2.02, 3.04, 0.02, 0.06, 'metal', RIB);
  ventana('frente', 4.62, 8.42, 2.02, 3.02, 0.06, {vidrio: 0x35383a, marco: 0x1b1d20, nx: 4, saliente: 0.05});
  aviso('frente', 4.66, 5.12, 2.25, 2.75, -0.01, 'P', {fondo: 0xe8eaec, tinta: 0x23345f});

  // grey panels with network artwork
  caja(T0 - 0.05, T1 + 0.05, 0.38, 2.0, 0, F, 'liso', PANEL);
  const TINTA = 0x2b2d30;
  const red = (pt, largo, semilla) => {
    const seg = (a, b, c, d, g) => {
      const dx = c - a, dy = d - b, l = Math.sqrt(dx * dx + dy * dy) || 1;
      const nx = -dy / l * g / 2, ny = dx / l * g / 2;
      cuad(pt(a + nx, b + ny), pt(c + nx, d + ny), pt(c - nx, d - ny), pt(a - nx, b - ny), 'liso', TINTA);
    };
    const n = Math.max(2, Math.round(largo / 0.8)), nodos = [];
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) * largo / n;
      nodos.push([u, 0.72 + ((i * 7 + semilla) % 5) * 0.09]);
      nodos.push([u + 0.15 * Math.sin(i * 2.3 + semilla), 1.4 + ((i * 3 + semilla) % 4) * 0.11]);
    }
    for (let i = 0; i < nodos.length; i++) {
      const a = nodos[i];
      for (let k = 1; k <= 3; k++)
        if (i + k < nodos.length) seg(a[0], a[1], nodos[i + k][0], nodos[i + k][1], 0.022);
      const borde = i % 2 ? 1.97 : 0.42;
      seg(a[0], a[1], Math.min(largo - 0.05, a[0] + 0.35), borde, 0.018);
      seg(a[0], a[1], Math.max(0.05, a[0] - 0.3), borde, 0.018);
      const r = 0.05;
      cuad(pt(a[0] - r, a[1]), pt(a[0], a[1] + r), pt(a[0] + r, a[1]), pt(a[0], a[1] - r), 'liso', TINTA);
    }
  };
  red((u, y) => [T0 + u, y, -0.015], T1 - T0, 1);
  red((u, y) => [T0 - 0.065, y, u], F, 2);
  red((u, y) => [T1 + 0.065, y, u], F, 3);
  // panel joints
  for (let i = 1; i < 5; i++) {
    const x = T0 + i * 1.28;
    pano('frente', x - 0.012, x + 0.012, 0.38, 2.0, -0.01, 'liso', 0x6b6d6f);
  }

  // planters on a dark plinth
  caja(3.8, 9.8, 0, 0.26, -0.75, 0.06, 'liso', 0x323539);
  for (let i = 0; i < 9; i++) {
    const a = 3.9 + i * 0.65, b = a + 0.58, zb = -0.6, zt = -0.7;
    caja(a + 0.06, b - 0.06, 0.26, 1.0, zb, -0.02, 'liso', 0x6d7375);
    cuad([a + 0.06, 0.26, zb - 0.01], [b - 0.06, 0.26, zb - 0.01], [b, 1.02, zt], [a, 1.02, zt], 'liso', 0x7b8183);
    caja(a, b, 0.96, 1.04, zt, -0.02, 'liso', 0x858b8d);
    techo(a + 0.05, b - 0.05, zt + 0.05, -0.06, 1.05, 'liso', 0x465a2e);
  }

  // ---------- Right ground floor: entrance and parking sign ----------
  caja(10.05, W, 2.75, 3.1, F - 0.45, F, 'metal', 0x202225);
  ventana('frente', 10.2, 13.3, 1.55, 2.72, F, {vidrio: 0x3a4145, marco: 0x1c1e21, nx: 3});
  caja(10.05, 13.35, 0, 1.5, F - 0.16, F, 'liso', 0x64696e);
  aviso('frente', 10.3, 13.1, 0.55, 1.35, F - 0.175, 'PARQUEADEROS EXCLUSIVOS', {fondo: 0x64696e, tinta: 0xe6e8e8});
  ventana('frente', 13.5, 15.1, 0.05, 2.72, F, {vidrio: 0x3f4a50, marco: 0x1c1e21, nx: 2});
  caja(13.4, 15.2, 0, 0.05, F - 0.35, F, 'concreto', 0x85857f);
  caja(14.22, 14.26, 0.95, 1.5, F - 0.12, F, 'metal', 0xb8bcbe);
  caja(14.34, 14.38, 0.95, 1.5, F - 0.12, F, 'metal', 0xb8bcbe);
}
