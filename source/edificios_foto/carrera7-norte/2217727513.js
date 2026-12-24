export const medidas = { ancho: 25, fondo: 21, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 24.45, ZB = 20.8, ZR = 10;
  const BRICK = 0xa56f50, BRICK2 = 0x8a5a45, BLUE = 0x1b2468, NAVY = 0x161d4c;
  const WHITE = 0xe4e5e6, BLACK = 0x17181b, GLASS = 0x2a3338, CONC = 0x9a958a;
  const YEL = 0xf0d568, RED = 0xe0343a, LED = 0x2f7fe8, STEEL = 0xd9dbdc;
  // oblique main facade line, and roof profile
  const F = x => 0.35 + 0.12 * x;
  const R = z => z < ZR ? 7.3 - 0.15 * (ZR - z) : 7.3 - (z - ZR) / 6;
  // panel parallel to the oblique facade, d metres in front of it
  const Q = (x0, x1, y0, y1, d, m, c) =>
    cuad([x0, y0, F(x0) - d], [x1, y0, F(x1) - d], [x1, y1, F(x1) - d], [x0, y1, F(x0) - d], m, c);
  // oblique box from offset d0 (back) to d1 (front)
  const B = (x0, x1, y0, y1, d0, d1, m, c) => {
    Q(x0, x1, y0, y1, d1, m, c);
    for (const y of [y0, y1])
      cuad([x0, y, F(x0) - d0], [x1, y, F(x1) - d0], [x1, y, F(x1) - d1], [x0, y, F(x0) - d1], m, c);
    for (const x of [x0, x1])
      cuad([x, y0, F(x) - d0], [x, y0, F(x) - d1], [x, y1, F(x) - d1], [x, y1, F(x) - d0], m, c);
  };

  // ---------- solid core ----------
  caja(0.3, W - 0.3, 0, 5.3, 3.6, 15.3, 'ladrillo', BRICK);
  caja(0.3, 21.9, 0, 5.3, 15.3, 20.6, 'ladrillo', BRICK);
  caja(21.9, W - 0.03, 2.5, 5.3, 15.3, 20.6, 'liso', 0xcfcac0);

  // ---------- main facade wall ----------
  Q(0, W, 2.4, 6.7, 0, 'ladrillo', BRICK);
  const open = [[4.3, 7.4], [8.3, 16.25], [16.9, 19.8], [22.7, 24.0]];
  let px = 0;
  for (const [a, b] of open) {
    Q(px, a, 0, 2.4, 0, 'ladrillo', BRICK2);
    for (const x of [a, b])
      cuad([x, 0, F(x)], [x, 0, F(x) + 0.3], [x, 2.4, F(x) + 0.3], [x, 2.4, F(x)], 'liso', BLUE);
    cuad([a, 2.4, F(a)], [b, 2.4, F(b)], [b, 2.4, F(b) + 0.3], [a, 2.4, F(a) + 0.3], 'liso', NAVY);
    Q(a, b, 0, 2.4, -0.3, 'liso', 0x14171a);
    px = b;
  }
  Q(px, W, 0, 2.4, 0, 'ladrillo', BRICK2);

  // roller shutter
  B(4.3, 4.5, 0, 2.4, -0.2, 0.05, 'liso', BLUE);
  B(7.2, 7.4, 0, 2.4, -0.2, 0.05, 'liso', BLUE);
  Q(4.5, 7.2, 0, 2.4, -0.15, 'metal', 0x28336a);
  for (let i = 1; i < 20; i++) Q(4.5, 7.2, i * 0.12, i * 0.12 + 0.03, -0.135, 'metal', NAVY);

  // shop windows
  const panes = [[8.5, 10.85], [11.1, 13.4], [13.65, 16.05]];
  for (const [a, b] of panes) {
    Q(a, b, 0.12, 2.4, -0.2, 'vidrio', GLASS);
    B(a, b, 0.12, 0.18, -0.2, -0.14, 'metal', 0xaeb2b5);
    B(a, b, 2.3, 2.4, -0.2, -0.14, 'metal', 0x202a60);
  }
  B(8.3, 16.25, 0, 0.12, -0.25, 0.05, 'liso', BLUE);
  for (const [a, b] of [[8.3, 8.5], [10.85, 11.1], [13.4, 13.65], [16.05, 16.25]])
    B(a, b, 0, 2.4, -0.25, 0.07, 'liso', BLUE);
  const zg = x => F(x) + 0.2 - 0.03;
  aviso('frente', 15.35, 15.75, 1.95, 2.2, zg(15.35), 'LIQUI MOLY', {fondo: 0xc92a35, tinta: 0xffffff});
  aviso('frente', 15.5, 15.85, 1.6, 1.75, zg(15.5), 'ABIERTO', {fondo: 0x2c9a55, tinta: 0xffffff});

  // glazed double entrance door
  B(16.9, 17.1, 0, 2.4, -0.25, 0.07, 'liso', BLUE);
  B(19.6, 19.8, 0, 2.4, -0.25, 0.07, 'liso', BLUE);
  Q(17.1, 19.6, 0, 2.4, -0.2, 'vidrio', GLASS);
  B(17.1, 19.6, 0, 0.09, -0.2, -0.14, 'metal', 0xb5b8ba);
  B(17.1, 19.6, 2.3, 2.4, -0.2, -0.14, 'metal', 0x30363a);
  for (const x of [17.12, 18.32, 19.54]) B(x, x + 0.05, 0.09, 2.3, -0.2, -0.15, 'metal', 0x8d9296);
  for (const x of [18.15, 18.5]) B(x, x + 0.04, 0.75, 1.55, -0.2, -0.1, 'metal', STEEL);
  for (let i = 0; i < 4; i++) {
    const a = 17.2 + i * 0.6;
    aviso('frente', a, a + 0.53, 1.0, 1.17, zg(a), 'NASCAR', {fondo: 0x20262b, tinta: 0xffffff});
  }
  Q(17.1, 19.6, 0.9, 0.96, -0.17, 'liso', 0xe7b93a);

  // blue metal door at the right
  Q(22.7, 24.0, 0, 2.4, -0.12, 'metal', 0x232d6b);
  for (const x of [22.7, 23.32, 23.92]) B(x, x + 0.08, 0, 2.4, -0.12, -0.05, 'metal', NAVY);
  B(23.45, 23.5, 1.0, 1.2, -0.12, -0.02, 'metal', STEEL);

  // ---------- signs on the oblique facade ----------
  const S = (x0, x1, y0, y1, lines, fondo, tinta) => {
    caja(x0, x1, y0, y1, F(x0) - 0.08, F(x1) + 0.03, 'liso', fondo);
    const h = (y1 - y0) / lines.length;
    lines.forEach((t, i) =>
      aviso('frente', x0 + 0.02, x1 - 0.02, y1 - (i + 1) * h + 0.01, y1 - i * h - 0.01, F(x0) - 0.1, t, {fondo, tinta}));
  };
  S(3.4, 4.45, 2.95, 3.32, ['ALINEACIÓN', '& BALANCEO'], BLACK, LED);
  S(5.85, 6.65, 2.97, 3.32, ['BATERÍAS'], BLACK, RED);
  S(8.0, 9.1, 2.95, 3.34, ['AUTOLAVADO', '15 MINUTOS'], BLACK, LED);
  S(10.45, 11.15, 2.97, 3.34, ['FRENOS'], BLACK, RED);
  S(12.45, 13.65, 2.97, 3.34, ['MONTALLANTAS'], BLACK, LED);
  S(15.05, 16.05, 2.97, 3.36, ['SUSPENSIÓN'], BLACK, RED);
  S(17.45, 18.8, 2.96, 3.37, ['CAMBIO DE ACEITE', '10 MINUTOS'], BLACK, LED);
  S(20.2, 21.1, 2.97, 3.37, ['SCANNER'], BLACK, RED);
  S(22.55, 23.7, 2.96, 3.37, ['LUJOS &', 'AUTOPARTES'], BLACK, LED);
  S(4.95, 5.5, 3.42, 3.75, ['MAC'], 0x1c1a12, 0xf2cf2c);
  S(13.9, 14.7, 3.48, 3.82, ['Motorcraft'], 0xb58a3a, 0xffffff);
  S(16.1, 17.3, 3.48, 3.87, ['Mobil Super'], 0xe6e8ea, 0x1f3f94);
  S(18.65, 19.75, 3.52, 3.87, ['Castrol'], 0x1f9150, 0xffffff);
  Q(18.66, 18.9, 3.53, 3.86, 0.13, 'liso', 0xd8323a);
  S(21.2, 21.75, 3.5, 3.87, ['LIQUI', 'MOLY'], 0xc92a35, 0xffffff);
  S(21.75, 22.4, 3.5, 3.87, ['LUBRICANTES', 'Y ADITIVOS', 'ALEMANES'], 0xeeeeee, 0x111111);
  S(23.8, 24.35, 3.5, 3.82, ['elf'], 0xe8eaec, 0x2a4c9c);
  S(3.5, 4.05, 2.02, 2.26, ['AVISO'], 0xe6e6e2, 0x333333);
  S(7.55, 8.1, 2.0, 2.3, ['PARQUEADERO', 'USO EXCLUSIVO', 'PARA CLIENTES'], 0xeee6a8, 0x3a3a20);
  S(21.15, 21.8, 2.0, 2.3, ['PARQUEADERO', 'USO EXCLUSIVO', 'PARA CLIENTES'], 0xeee6a8, 0x3a3a20);
  // Shell emblem (octagons)
  const oct = (cx, cy, r, d, c) => {
    const k = r * 0.414;
    const P = (dx, dy) => [cx + dx, cy + dy, F(cx + dx) - d];
    cuad(P(-r, -k), P(r, -k), P(r, k), P(-r, k), 'liso', c);
    cuad(P(-r, k), P(r, k), P(k, r), P(-k, r), 'liso', c);
    cuad(P(-k, -r), P(k, -r), P(r, -k), P(-r, -k), 'liso', c);
  };
  B(2.42, 2.78, 3.18, 3.54, 0, 0.05, 'liso', 0xd8322c);
  oct(2.6, 3.36, 0.3, 0.06, 0xd8322c);
  oct(2.6, 3.37, 0.23, 0.08, 0xf5c52a);
  for (const t of [-0.12, 0, 0.12])
    cuad([2.59, 3.2, F(2.59) - 0.1], [2.61, 3.2, F(2.61) - 0.1], [2.615 + t, 3.54, F(2.615 + t) - 0.1], [2.585 + t, 3.54, F(2.585 + t) - 0.1], 'liso', 0xd8322c);

  // ---------- blue canopy band ----------
  B(2.0, W + 0.5, 2.4, 2.9, 0, 0.7, 'liso', BLUE);
  caja(W, W + 0.5, 2.4, 2.9, F(W + 0.5) - 0.68, 7.6, 'liso', BLUE);
  const marca = cx => {
    aviso('frente', cx - 0.9, cx - 0.1, 2.51, 2.79, F(cx - 0.9) - 0.72, 'GOOD', {fondo: BLUE, tinta: YEL});
    aviso('frente', cx + 0.1, cx + 0.9, 2.51, 2.79, F(cx + 0.1) - 0.72, 'YEAR', {fondo: BLUE, tinta: YEL});
    const z = F(cx) - 0.75;
    cuad([cx - 0.09, 2.66, z], [cx + 0.03, 2.64, z], [cx + 0.17, 2.84, z], [cx - 0.05, 2.8, z], 'liso', YEL);
    cuad([cx - 0.08, 2.46, z], [cx - 0.04, 2.46, z], [cx + 0.06, 2.66, z], [cx - 0.04, 2.66, z], 'liso', YEL);
  };
  for (const c of [4.1, 7.25, 10.4, 16.7, 19.8, 22.95]) marca(c);
  aviso('frente', 12.6, 13.5, 2.51, 2.79, F(12.6) - 0.72, 'SERVI', {fondo: BLUE, tinta: YEL});
  aviso('frente', 13.5, 14.4, 2.51, 2.79, F(13.5) - 0.72, 'TECA', {fondo: BLUE, tinta: YEL});
  aviso('der', 4.2, 6.1, 2.5, 2.8, W + 0.52, 'GOODYEAR', {fondo: BLUE, tinta: YEL});

  // ---------- upper floor windows ----------
  const V = (x0, x1, nx) => {
    const y0 = 3.95, y1 = 4.97, c = 0x24282b;
    Q(x0, x1, y0, y1, 0.03, 'vidrio', GLASS);
    B(x0, x1, y0, y0 + 0.05, 0, 0.07, 'metal', c);
    B(x0, x1, y1 - 0.05, y1, 0, 0.07, 'metal', c);
    for (let i = 0; i <= nx; i++) {
      const x = x0 + (x1 - x0 - 0.05) * i / nx;
      B(x, x + 0.05, y0, y1, 0, 0.07, 'metal', c);
    }
    for (let j = 1; j < 4; j++) {
      const y = y0 + (y1 - y0) * j / 4;
      Q(x0, x1, y - 0.015, y + 0.015, 0.05, 'metal', 0x4a5054);
    }
  };
  for (const [a, b, n] of [[2.65, 3.55, 2], [3.8, 4.75, 2], [4.95, 5.95, 2], [6.25, 7.55, 2], [8.8, 9.75, 2], [10.3, 12.1, 3],
    [12.6, 14.4, 3], [14.9, 15.85, 2], [17.1, 18.7, 3], [19.0, 19.95, 2], [20.3, 21.3, 2], [22.8, 23.8, 2]]) V(a, b, n);

  // white horizontal louvre rails wrapping the corner
  for (let i = 0; i < 5; i++) {
    const y = 3.93 + i * 0.225;
    B(2.0, W + 0.45, y, y + 0.07, 0.42, 0.5, 'metal', STEEL);
    caja(W + 0.38, W + 0.45, y, y + 0.07, F(W + 0.45) - 0.48, 8.1, 'metal', STEEL);
  }
  for (let i = 0; i < 10; i++) {
    const x = 2.1 + i * 2.46;
    B(x, x + 0.05, 3.9, 4.93, 0.36, 0.43, 'metal', 0xc3c6c8);
    B(x, x + 0.05, 3.93, 3.98, 0, 0.43, 'metal', 0xc3c6c8);
    B(x, x + 0.05, 4.83, 4.88, 0, 0.43, 'metal', 0xc3c6c8);
  }
  for (const z of [3.4, 5.2, 7.2]) {
    caja(W + 0.32, W + 0.39, 3.9, 4.93, z, z + 0.05, 'metal', 0xc3c6c8);
    caja(W, W + 0.39, 3.93, 3.98, z, z + 0.05, 'metal', 0xc3c6c8);
    caja(W, W + 0.39, 4.83, 4.88, z, z + 0.05, 'metal', 0xc3c6c8);
  }

  // ---------- chequered crown, leaning outwards at the bottom ----------
  const ys = [5.02, 5.89, 6.75], df = [0.6, 0.45, 0.3], ds = [0.5, 0.375, 0.25];
  const N = 31, M = 7;
  for (let r = 0; r < 2; r++) {
    const fx = (i, k) => { const x = (W + ds[k]) * i / N; return [x, ys[k], F(x) - df[k]]; };
    for (let i = 0; i < N; i++)
      cuad(fx(i, r), fx(i + 1, r), fx(i + 1, r + 1), fx(i, r + 1), 'liso', (i + r) % 2 === 1 ? BLACK : WHITE);
    const sz = (i, k) => { const z0 = F(W + ds[k]) - df[k]; return [W + ds[k], ys[k], z0 + (8.1 - z0) * i / M]; };
    for (let i = 0; i < M; i++)
      cuad(sz(i, r), sz(i + 1, r), sz(i + 1, r + 1), sz(i, r + 1), 'liso', (i + r) % 2 === 0 ? BLACK : WHITE);
  }
  for (const k of [0, 2]) {
    const y = ys[k], xr = W + ds[k], c = k ? 0xd2d4d5 : 0x8b8d8e;
    cuad([0, y, F(0) - df[k]], [xr, y, F(xr) - df[k]], [xr, y, F(xr) + 0.12], [0, y, F(0) + 0.12], 'liso', c);
    cuad([W - 0.12, y, F(W)], [xr, y, F(xr) - df[k]], [xr, y, 8.1], [W - 0.12, y, 8.1], 'liso', c);
  }
  cuad([0, 5.02, F(0)], [0, 5.02, F(0) - 0.6], [0, 6.75, F(0) - 0.3], [0, 6.75, F(0)], 'liso', WHITE);
  Q(0, W, 5.6, 6.75, -0.12, 'liso', 0xb9b9b6);
  caja(W - 0.12, W, 5.6, 6.75, F(W), 8.1, 'liso', 0xb9b9b6);

  // ---------- chequered vertical banner, left end of the main facade ----------
  B(0, 2.0, 0.12, 6.9, 0, 0.66, 'liso', 0x3a3c3f);
  for (let j = 0; j < 8; j++) for (let i = 0; i < 2; i++) {
    const h = (6.9 - 0.12) / 8;
    Q(i, i + 1, 0.12 + j * h, 0.12 + (j + 1) * h, 0.68, 'liso', (i + j) % 2 ? BLACK : WHITE);
  }
  B(0.1, 1.9, 4.75, 6.4, 0.66, 0.74, 'liso', 0x40484c);
  aviso('frente', 0.25, 1.0, 5.25, 6.2, F(0.25) - 0.76, 'D', {fondo: 0x40484c, tinta: RED});
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++)
    Q(1.1 + i * 0.22, 1.32 + i * 0.22, 5.42 + j * 0.2 + i * 0.04, 5.62 + j * 0.2 + i * 0.04, 0.77, 'liso', (i + j) % 2 ? BLACK : WHITE);
  aviso('frente', 0.25, 1.75, 4.98, 5.18, F(0.25) - 0.76, 'DAYTONA EXPRESS', {fondo: 0x40484c, tinta: RED});

  // ---------- side walls (gable profile) ----------
  const G = (x, z0, z1, y0, c) =>
    cuad([x, y0, z0], [x, y0, z1], [x, R(z1) + 0.15, z1], [x, R(z0) + 0.15, z0], 'ladrillo', c);
  G(0, F(0), ZR, 0, BRICK2);
  G(0, ZR, ZB, 0, BRICK2);
  G(W, F(W), ZR, 0, BRICK);
  G(W, ZR, 15.6, 0, BRICK);
  G(W, 15.6, 20.4, 2.5, BRICK);
  G(W, 20.4, ZB, 0, BRICK);
  // gable copings
  for (const [x0, x1, zf] of [[0, 0.25, F(0)], [W - 0.2, W + 0.06, F(W)]])
    for (const [a, b] of [[zf, ZR], [ZR, ZB]]) {
      const ya = R(a) + 0.16, yb = R(b) + 0.16;
      cuad([x0, ya, a], [x1, ya, a], [x1, yb, b], [x0, yb, b], 'ladrillo', 0x7d4c3b);
      for (const x of [x0, x1])
        cuad([x, ya - 0.17, a], [x, yb - 0.17, b], [x, yb, b], [x, ya, a], 'ladrillo', 0x7d4c3b);
    }

  // right side: concrete frame
  caja(W - 0.05, W + 0.05, 0, 2.4, F(W) + 0.01, F(W) + 0.4, 'concreto', CONC);
  caja(W - 0.05, W + 0.05, 0, 5.95, 15.25, 15.6, 'concreto', CONC);
  caja(W - 0.05, W + 0.05, 2.5, 2.75, 10.8, ZB, 'concreto', CONC);
  caja(W - 0.05, W + 0.05, 0, 5.4, 20.45, ZB, 'concreto', 0x6d7466);
  caja(W - 0.05, W + 0.05, 2.9, 3.0, F(W) + 0.1, 8.1, 'concreto', CONC);

  // right side windows
  ventana('der', 3.75, 4.95, 3.95, 4.97, W, {vidrio: GLASS, marco: 0x24282b, nx: 2, ny: 4});
  ventana('der', 5.5, 6.65, 3.95, 4.97, W, {vidrio: GLASS, marco: 0x24282b, nx: 2, ny: 4});
  const gb = {vidrio: 0xa9b8b8, marco: 0xd5d6d2, grosor: 0.05, saliente: 0.04};
  ventana('der', 5.9, 6.65, 1.05, 2.3, W, {...gb, nx: 3, ny: 6});
  for (const [a, b] of [[4.0, 4.8], [5.9, 6.7], [7.3, 8.0]]) ventana('der', a, b, 0.25, 0.8, W, {...gb, nx: 4, ny: 3});

  // right side signs
  const D = (a, b, y0, y1, lines, fondo, tinta, t = 0.09) => {
    caja(W, W + t, y0, y1, a, b, 'liso', fondo);
    const h = (y1 - y0) / lines.length;
    lines.forEach((s, i) =>
      aviso('der', a + 0.03, b - 0.03, y1 - (i + 1) * h + 0.01, y1 - i * h - 0.01, W + t + 0.02, s, {fondo, tinta}));
  };
  D(3.4, 6.2, 3.45, 3.83, ['Punto certificado   Mobil  Castrol'], 0xe9ebe6, 0x3a6b4a);
  D(4.9, 6.2, 3.03, 3.4, ['LIMPIEZA DE', 'INYECTORES'], BLACK, RED);
  D(6.4, 7.7, 3.3, 3.7, ['ELECTRICIDAD', 'AUTOMOTRIZ'], BLACK, RED);
  D(12.1, 13.6, 2.8, 3.02, ['SERVICIO TALLER'], BLACK, RED);
  D(16.3, 19.3, 2.95, 3.25, ['ENTRADA'], 0xf0f0ec, 0x151515);
  for (const a of [16.3, 19.0]) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++)
    pano('der', a + i * 0.15, a + (i + 1) * 0.15, 2.95 + j * 0.15, 3.1 + j * 0.15, W + 0.13, 'liso', (i + j) % 2 ? BLACK : WHITE);
  D(3.75, 4.4, 2.1, 2.3, ['CALLE'], 0x2d6b4c, 0xffffff, 0.04);

  // chequered banner on the side, plus its extension and Liqui Moly board
  const PX = W + 0.5;
  caja(W - 0.1, PX - 0.02, 0.2, 7.2, 8.1, 10.8, 'liso', 0x3a3c3f);
  for (let j = 0; j < 9; j++) for (let i = 0; i < 3; i++) {
    const h = 7 / 9;
    pano('der', 8.1 + i * 0.9, 9 + i * 0.9, 0.2 + j * h, 0.2 + (j + 1) * h, PX, 'liso', (i + j) % 2 ? BLACK : WHITE);
  }
  pano('der', 8.3, 10.5, 5.2, 6.95, PX + 0.02, 'liso', 0x40484c);
  aviso('der', 8.5, 9.4, 5.75, 6.75, PX + 0.035, 'D', {fondo: 0x40484c, tinta: RED});
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++)
    pano('der', 9.5 + i * 0.27, 9.77 + i * 0.27, 5.9 + j * 0.24, 6.14 + j * 0.24, PX + 0.035, 'liso', (i + j) % 2 ? BLACK : WHITE);
  aviso('der', 8.5, 10.3, 5.35, 5.6, PX + 0.035, 'DAYTONA EXPRESS', {fondo: 0x40484c, tinta: RED});
  aviso('der', 8.4, 10.5, 4.42, 4.68, PX + 0.02, 'CAMBIO DE ACEITE', {fondo: BLACK, tinta: LED});
  aviso('der', 8.7, 10.2, 4.14, 4.4, PX + 0.02, '10 MINUTOS', {fondo: BLACK, tinta: LED});
  aviso('der', 8.6, 10.3, 3.5, 3.74, PX + 0.02, 'AUTOLAVADO', {fondo: BLACK, tinta: RED});
  aviso('der', 8.7, 10.2, 3.24, 3.48, PX + 0.02, '15 MINUTOS', {fondo: BLACK, tinta: RED});
  caja(W, W + 0.28, 3.1, 5.7, 10.8, 11.8, 'liso', 0x3a3c3f);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++)
    pano('der', 10.8 + i * 0.5, 11.3 + i * 0.5, 3.1 + j * 2.6 / 3, 3.1 + (j + 1) * 2.6 / 3, W + 0.3, 'liso', (i + j) % 2 ? WHITE : BLACK);
  caja(W, W + 0.28, 3.1, 5.7, 11.8, 14.1, 'liso', 0xeceeee);
  pano('der', 11.95, 13.95, 4.35, 5.6, W + 0.295, 'liso', 0x24408c);
  aviso('der', 12.02, 13.88, 4.98, 5.53, W + 0.31, 'LIQUI', {fondo: 0x24408c, tinta: 0xffffff});
  aviso('der', 12.02, 13.88, 4.42, 4.96, W + 0.31, 'MOLY', {fondo: 0xc92a35, tinta: 0xffffff});
  ['LUBRICANTES', 'Y ADITIVOS', 'ALEMANES'].forEach((t, i) =>
    aviso('der', 11.95, 13.95, 3.92 - i * 0.36, 4.26 - i * 0.36, W + 0.3, t, {fondo: 0xeceeee, tinta: 0x151515}));
  // meter box
  caja(W, W + 0.12, 0.9, 1.55, 12.0, 12.8, 'metal', 0xb9b7ad);
  pano('der', 12.1, 12.7, 1.0, 1.45, W + 0.135, 'metal', 0x77786f);

  // recessed vehicle entrance
  pano('der', 15.3, 20.45, 0, 2.5, 21.93, 'liso', 0xdedbd2);
  caja(21.9, W - 0.02, 0, 2.5, 15.3, 15.6, 'liso', 0xd8d5cc);
  caja(21.9, W - 0.02, 0, 2.5, 20.4, 20.7, 'liso', 0xd8d5cc);
  techo(21.9, W, 15.6, 20.4, 0.02, 'concreto', 0x77756f);
  for (let i = 0; i < 16; i++) for (let j = 0; j < 3; j++)
    pano('der', 15.6 + i * 0.3, 15.9 + i * 0.3, j * 0.27, (j + 1) * 0.27, 21.95, 'liso', (i + j) % 2 ? BLACK : WHITE);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++)
    pano('frente', 21.95 + i * 0.3, 22.25 + i * 0.3, j * 0.27, (j + 1) * 0.27, 20.38, 'liso', (i + j) % 2 ? BLACK : WHITE);
  caja(W - 0.3, W - 0.15, 0, 2.5, 19.7, 19.85, 'metal', 0xe8b02c);
  for (const a of [15.27, 20.47]) for (let i = 0; i < 2; i++) for (let j = 0; j < 5; j++)
    pano('der', a + i * 0.16, a + (i + 1) * 0.16, j * 0.16, (j + 1) * 0.16, W + 0.065, 'liso', (i + j) % 2 ? BLACK : 0xe8b02c);

  // ---------- back wall ----------
  const yb = R(ZB);
  pano('fondo', 0, W, 0, yb + 0.15, ZB, 'ladrillo', BRICK2);
  for (let i = 0; i <= 5; i++) {
    const x = i * (W - 0.35) / 5;
    caja(x, x + 0.35, 0, yb, ZB - 0.1, ZB + 0.04 - 0.04 * x / W, 'concreto', CONC);
  }
  for (let i = 0; i < 5; i++) {
    const x = 1.4 + i * 4.82;
    ventana('fondo', x, x + 2.4, 3.9, 4.8, ZB, {vidrio: GLASS, marco: 0x3a3e40, nx: 4, ny: 2, saliente: 0.03});
  }

  // ---------- gabled roof ----------
  const zw = F(W);
  cuad([0, R(F(0)), F(0)], [W, R(zw), zw], [W, 7.3, ZR], [0, 7.3, ZR], 'metal', 0x8f8d87);
  inclinado(0, W, 7.3, ZR, yb, ZB, 'metal', 0x8f8d87);
  caja(0.2, W - 0.2, 7.22, 7.37, ZR - 0.18, ZR + 0.18, 'metal', 0x7b7974);
  for (let i = 1; i < 24; i++) {
    const x = i * W / 24, z0 = F(x) + 0.15, tr = i % 6 === 3;
    const w = tr ? 0.7 : 0.05, c = tr ? 0xc5cdca : 0x75736e;
    inclinado(x, x + w, R(z0 + 0.1) + 0.025, z0 + 0.1, 7.325, ZR, 'metal', c);
    inclinado(x, x + w, 7.325, ZR, yb + 0.025, ZB, 'metal', c);
  }

  // ---------- rooftop billboard, parallel to the side street ----------
  for (const z of [4.6, 6.9, 9.1]) {
    caja(23.2, 23.3, R(z) - 0.1, 8.3, z, z + 0.1, 'metal', 0x55595c);
    cuad([22.3, R(z) - 0.05, z], [22.4, R(z) - 0.05, z], [23.25, 7.9, z], [23.15, 7.9, z], 'metal', 0x55595c);
  }
  caja(23.3, 23.45, 7.1, 8.4, 4.2, 9.6, 'liso', 0xdcdedd);
  pano('izq', 4.2, 9.6, 7.1, 8.4, 23.28, 'liso', 0x6fa3c4);
  aviso('der', 5.2, 8.7, 7.68, 8.3, 23.47, 'TALLER', {fondo: 0xdcdedd, tinta: 0xb5272f});
  aviso('der', 5.5, 8.7, 7.2, 7.64, 23.47, 'AUTOMOTRIZ', {fondo: 0xdcdedd, tinta: 0xb5272f});
  ['Mobil', 'Motorcraft', 'Castrol', 'elf'].forEach((t, i) => {
    aviso('der', 4.3, 5.05, 8.05 - i * 0.28, 8.29 - i * 0.28, 23.47, t, {fondo: 0xdcdedd, tinta: 0x2b3a66});
    aviso('der', 8.85, 9.5, 8.05 - i * 0.28, 8.29 - i * 0.28, 23.47, t, {fondo: 0xdcdedd, tinta: 0x8a2a30});
  });

  // floodlights on the crown
  for (const x of [13.0, 13.4, 21.6, 24.0]) {
    B(x, x + 0.05, 6.72, 6.92, 0.1, 0.16, 'metal', 0x3a3d40);
    B(x - 0.12, x + 0.17, 6.88, 7.06, 0.08, 0.3, 'metal', 0x2b2e31);
  }
}
