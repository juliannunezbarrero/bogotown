export const medidas = { ancho: 12.0, fondo: 24.4, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const V = 0x9fc486, V2 = 0x8fb577, NEG = 0x17181a, GRIS = 0xaaa69b, BL = 0xf1f2ef;
  const VID = 0x30383a, CAL = 0x4a4033;
  const ZB = 18.8, ZE = 24.2;

  // ---------- Main volumes ----------
  caja(0, 12, 0, 2.55, 1.6, ZB, 'concreto', GRIS);
  caja(0, 8.75, 0, 2.55, 0.6, 1.6, 'liso', NEG);
  caja(10.65, 12, 0, 2.55, 0.6, 1.6, 'liso', NEG);
  caja(0, 12, 2.5, 8.45, 0.15, ZB, 'concreto', GRIS);
  caja(0, 12, 8.45, 10.15, 0.95, ZB, 'concreto', GRIS);
  caja(4, 12, 0, 5.6, ZB, ZE, 'concreto', GRIS);

  // ---------- Green facade frame, floors 2 and 3 ----------
  caja(0, 12, 2.5, 3.12, -0.12, 0.15, 'liso', V);
  caja(0, 12, 3.12, 3.2, 0, 0.15, 'liso', V);
  caja(0, 12, 5.25, 5.98, 0, 0.15, 'liso', V);
  caja(0, 12, 7.9, 8.47, 0, 0.15, 'liso', V);
  const pil = [[0, 0.24], [4.12, 4.46], [7.56, 7.9], [11.7, 12]];
  for (const [a, b] of pil) {
    caja(a, b, 3.2, 5.25, 0, 0.15, 'liso', V);
    caja(a, b, 5.98, 7.9, 0, 0.15, 'liso', V);
  }
  const cols = [[0.24, 4.12, 4], [4.46, 7.56, 3], [7.9, 11.7, 4]];
  cols.forEach(([a, b, n], i) => {
    ventana('frente', a, b, 3.2, 5.25, 0.13, {vidrio: VID, marco: NEG, nx: n, ny: 1});
    caja(a, b, 4.7, 4.75, 0.06, 0.14, 'metal', NEG);
    ventana('frente', a, b, 5.98, 7.9, 0.13, {vidrio: i === 2 ? 0xa9adad : VID, marco: NEG, nx: n, ny: 1});
    caja(a, b, 7.32, 7.37, 0.06, 0.14, 'metal', NEG);
  });
  // frosted pane, third floor left
  pano('frente', 3.22, 4.03, 6.07, 7.3, 0.1, 'vidrio', 0xa4a9a6);

  // ---------- Fourth floor: solid logo panel + deep loggia ----------
  caja(0, 4.45, 8.45, 9.72, 0, 0.95, 'liso', V);
  caja(0, 0.28, 9.72, 10.15, 0, 0.95, 'liso', V);
  caja(4.2, 4.45, 9.72, 10.15, 0, 0.95, 'liso', V);
  caja(0.2, 4.3, 9.66, 9.76, -0.16, 0.05, 'liso', V2);
  ventana('frente', 0.28, 4.2, 9.75, 10.13, 0.92, {vidrio: VID, marco: NEG, nx: 4, ny: 1});
  caja(11.7, 12, 8.45, 10.15, 0, 0.95, 'liso', V);
  pano('frente', 4.45, 11.7, 8.45, 10.15, 0.93, 'liso', 0x202220);
  techo(4.45, 11.7, 0.15, 0.95, 8.48, 'liso', V2);
  caja(4.45, 11.7, 10.09, 10.15, 0.05, 0.95, 'liso', 0x202220);
  caja(7.55, 7.88, 8.45, 10.1, 0.3, 0.95, 'liso', V);
  ventana('frente', 4.5, 7.55, 8.5, 9.88, 0.91, {vidrio: 0x3c484a, marco: NEG, nx: 3, ny: 2});
  ventana('frente', 7.88, 11.65, 8.5, 9.88, 0.91, {vidrio: 0x3c484a, marco: NEG, nx: 4, ny: 2});

  // ---------- Roof ----------
  caja(0, 12, 10.15, 10.54, 0, 0.25, 'liso', V);
  caja(0, 12, 10.54, 10.6, -0.06, 0.28, 'liso', V2);
  caja(0, 12, 10.15, 10.3, 0.25, ZB, 'concreto', 0x8d8b84);
  caja(0, 0.18, 10.3, 10.6, 0.28, ZB, 'concreto', GRIS);
  caja(11.82, 12, 10.3, 10.6, 0.28, ZB, 'concreto', GRIS);
  caja(0.18, 11.82, 10.3, 10.6, ZB - 0.18, ZB, 'concreto', GRIS);
  caja(4.6, 7.4, 10.3, 10.48, 8, 11, 'metal', 0x9a9d9d);
  techo(4.7, 7.3, 8.1, 10.9, 10.5, 'vidrio', 0x6d7f86);
  caja(4, 4.18, 5.6, 5.95, ZB, ZE, 'concreto', GRIS);
  caja(11.82, 12, 5.6, 5.95, ZB, ZE, 'concreto', GRIS);
  caja(4.18, 11.82, 5.6, 5.95, ZE - 0.18, ZE, 'concreto', GRIS);
  techo(4.18, 11.82, ZB, ZE - 0.18, 5.62, 'concreto', 0x8d8b84);

  // ---------- Back ----------
  const atras = {vidrio: VID, marco: 0x3a3c3d, nx: 3, ny: 2};
  for (const y of [6.3, 8.6]) {
    for (const [a, b] of [[0.7, 3.4], [4.8, 7.5], [8.5, 11.2]]) ventana('fondo', a, b, y, y + 1.35, ZB, atras);
  }
  ventana('fondo', 0.7, 3.3, 3.5, 4.9, ZB, atras);
  ventana('fondo', 0.7, 3.3, 0.3, 2.3, ZB, atras);
  for (const [a, b] of [[4.8, 7.5], [8.5, 11.2]]) {
    ventana('fondo', a, b, 3.5, 4.9, ZE, atras);
    ventana('fondo', a, b, 0.8, 2.3, ZE, atras);
  }

  // ---------- Ground floor (set back) ----------
  caja(0, 0.42, 0, 2.5, 0.12, 0.62, 'liso', V);
  caja(4.05, 4.52, 0, 2.5, 0.12, 0.62, 'liso', V);
  caja(11.6, 12, 0, 2.5, 0.12, 0.62, 'liso', V);
  caja(0.42, 4.05, 0, 0.24, 0.45, 0.6, 'liso', NEG);
  caja(4.52, 7.95, 0, 0.24, 0.45, 0.6, 'liso', NEG);
  // white product poster
  caja(0.45, 1.48, 0.28, 2.45, 0.53, 0.6, 'liso', 0xd5d7d6);
  cuad([0.62, 1.35, 0.515], [0.7, 1.28, 0.515], [1.3, 1.88, 0.515], [1.22, 1.95, 0.515], 'liso', 0x70757a);
  cuad([0.62, 0.75, 0.515], [0.7, 0.68, 0.515], [1.3, 1.2, 0.515], [1.22, 1.27, 0.515], 'liso', 0x70757a);
  pano('frente', 0.75, 1.2, 2.02, 2.25, 0.515, 'liso', 0x55595d);
  pano('frente', 0.6, 1.3, 0.4, 0.5, 0.515, 'liso', 0x55595d);
  // display windows
  ventana('frente', 1.5, 4.05, 0.24, 2.48, 0.58, {vidrio: CAL, marco: NEG, nx: 2, ny: 1});
  ventana('frente', 4.52, 5.95, 0.24, 2.48, 0.58, {vidrio: 0x343634, marco: NEG, nx: 1, ny: 1});
  pano('frente', 1.6, 1.78, 0.95, 1.15, 0.51, 'liso', 0x2f6fb5);
  // black glassware poster
  caja(5.98, 7.95, 0.05, 2.48, 0.5, 0.6, 'liso', 0x12110f);
  aviso('frente', 6.08, 7.85, 2.12, 2.4, 0.485, '¡ENCUENTRA LA MEJOR', {fondo: 0x12110f, tinta: 0xf0e6c0});
  aviso('frente', 6.08, 7.85, 1.84, 2.12, 0.485, 'CRISTALERÍA AQUÍ!', {fondo: 0x12110f, tinta: 0xe6c02e});
  const copas = [0xd9a441, 0xc9584a, 0xe7d9a8, 0xb8c9cf, 0xd98a35, 0xc7b36a];
  copas.forEach((c, i) => {
    const x = 6.27 + i * 0.28, y = 1.32 + (i % 2) * 0.08;
    cuad([x - 0.03, y + 0.1, 0.485], [x + 0.03, y + 0.1, 0.485], [x + 0.1, y + 0.32, 0.485], [x - 0.1, y + 0.32, 0.485], 'liso', c);
    pano('frente', x - 0.012, x + 0.012, y, y + 0.1, 0.485, 'liso', c);
    pano('frente', x - 0.06, x + 0.06, y - 0.02, y, 0.485, 'liso', c);
  });
  aviso('frente', 6.2, 7.75, 1.05, 1.18, 0.485, 'DESCUENTOS DESDE 20%', {fondo: 0xc8a02c, tinta: 0x14120f});
  [0xc83a34, 0xe9e4df, 0x3f9a45].forEach((c, i) => {
    const x = 6.3 + i * 0.48;
    pano('frente', x, x + 0.38, 0.65, 0.98, 0.485, 'liso', c);
    pano('frente', x + 0.13, x + 0.25, 0.76, 0.87, 0.475, 'liso', i === 1 ? 0xc83a34 : BL);
  });
  aviso('frente', 6.15, 7.8, 0.36, 0.58, 0.485, 'ENVÍOS A TODA COLOMBIA', {fondo: 0x12110f, tinta: 0xe6c02e});
  aviso('frente', 6.65, 7.3, 0.16, 0.3, 0.485, 'BARTENDING', {fondo: BL, tinta: 0x14120f});
  // entrance: door leaf, open recess, side poster
  ventana('frente', 8.05, 8.75, 0.04, 2.45, 0.58, {vidrio: 0x3a3d3b, marco: NEG, grosor: 0.09});
  aviso('frente', 8.2, 8.6, 1.6, 1.78, 0.5, 'ABIERTO', {fondo: 0x24282a, tinta: 0xe8e8e4});
  ventana('frente', 8.75, 10.65, 0.04, 2.45, 1.58, {vidrio: 0x7a5a37, marco: NEG, nx: 2, ny: 1});
  techo(8.75, 10.65, 0.6, 1.6, 0.03, 'liso', 0x8a6b48);
  caja(8.75, 10.65, 2.4, 2.52, 0.55, 0.7, 'metal', NEG);
  caja(10.68, 11.25, 0.15, 2.4, 0.53, 0.6, 'liso', 0xcfd1d0);
  for (let i = 0; i < 3; i++) {
    const y = 0.45 + i * 0.6;
    cuad([10.8, y, 0.515], [10.92, y, 0.515], [11.12, y + 0.42, 0.515], [11.03, y + 0.42, 0.515], 'liso', i === 1 ? 0x8a5a3a : 0x5d6063);
  }

  // ---------- Round logo ----------
  const cx = 1.95, cy = 8.98, R = 0.58, N = 20;
  const pt = (k, z) => {
    const a = k * 2 * Math.PI / N;
    return [cx + R * Math.sin(a), cy + R * Math.cos(a), z];
  };
  for (let k = 0; k < N; k++) cuad(pt(k, 0), pt(k + 1, 0), pt(k + 1, -0.07), pt(k, -0.07), 'liso', 0xc9ccca);
  for (let k = 1; k < N / 2 - 1; k++) cuad(pt(k, -0.07), pt(k + 1, -0.07), pt(N - k - 1, -0.07), pt(N - k, -0.07), 'liso', BL);
  cuad(pt(0, -0.07), pt(1, -0.07), [cx, pt(1, 0)[1], -0.07], pt(N - 1, -0.07), 'liso', BL);
  cuad(pt(N / 2, -0.07), pt(N / 2 + 1, -0.07), [cx, pt(N / 2 + 1, 0)[1], -0.07], pt(N / 2 - 1, -0.07), 'liso', BL);

  // ---------- Stroke lettering ----------
  const trazo = (x0, y0, x1, y1, t, z, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    if (l < 0.001) return;
    const ux = dx / l * t * 0.3, uy = dy / l * t * 0.3, nx = -dy / l * t / 2, ny = dx / l * t / 2;
    cuad([x0 - ux + nx, y0 - uy + ny, z], [x0 - ux - nx, y0 - uy - ny, z],
         [x1 + ux - nx, y1 + uy - ny, z], [x1 + ux + nx, y1 + uy + ny, z], 'liso', col);
  };
  // bartender figure of the logo
  [[-0.05, -0.42, 0.0, -0.05, 0.05], [0.0, -0.05, -0.03, 0.18, 0.1], [-0.03, 0.18, -0.24, 0.33, 0.045],
   [0.0, 0.16, 0.2, 0.24, 0.045], [0.2, 0.24, 0.3, 0.38, 0.06], [0.0, -0.05, 0.1, -0.22, 0.05],
   [0.1, -0.22, 0.02, -0.4, 0.04], [-0.03, 0.27, 0.01, 0.34, 0.09]
  ].forEach(([a, b, c, d, t]) => trazo(cx + a, cy + b, cx + c, cy + d, t, -0.085, 0x1b1b1b));

  const G = {
    A: [[0, 0, 0.5, 1, 1, 0], [0.2, 0.33, 0.8, 0.33]],
    B: [[0, 0, 0, 1, 0.7, 1, 0.9, 0.87, 0.9, 0.65, 0.7, 0.53, 0, 0.53], [0.7, 0.53, 1, 0.38, 1, 0.15, 0.75, 0, 0, 0]],
    C: [[1, 0.82, 0.7, 1, 0.3, 1, 0, 0.7, 0, 0.3, 0.3, 0, 0.7, 0, 1, 0.18]],
    D: [[0, 0, 0, 1, 0.6, 1, 1, 0.7, 1, 0.3, 0.6, 0, 0, 0]],
    E: [[0.9, 1, 0, 1, 0, 0, 0.9, 0], [0, 0.52, 0.75, 0.52]],
    G: [[1, 0.82, 0.7, 1, 0.3, 1, 0, 0.7, 0, 0.3, 0.3, 0, 0.7, 0, 1, 0.15, 1, 0.48, 0.6, 0.48]],
    H: [[0, 0, 0, 1], [1, 0, 1, 1], [0, 0.52, 1, 0.52]],
    I: [[0.5, 0, 0.5, 1]],
    L: [[0, 1, 0, 0, 0.9, 0]],
    M: [[0, 0, 0.1, 1, 0.5, 0.25, 0.9, 1, 1, 0]],
    N: [[0, 0, 0, 1, 1, 0, 1, 1]],
    O: [[0.3, 0, 0, 0.3, 0, 0.7, 0.3, 1, 0.7, 1, 1, 0.7, 1, 0.3, 0.7, 0, 0.3, 0]],
    R: [[0, 0, 0, 1, 0.75, 1, 0.95, 0.87, 0.95, 0.63, 0.75, 0.5, 0, 0.5], [0.5, 0.5, 1, 0]],
    T: [[0, 1, 1, 1], [0.5, 1, 0.5, 0]],
    U: [[0, 1, 0, 0.3, 0.3, 0, 0.7, 0, 1, 0.3, 1, 1]]
  };
  const anchoL = c => c === 'I' ? 0.25 : c === ' ' ? 0.45 : c === 'M' ? 1.25 : 1;
  const rotulo = (txt, x0, x1, y0, h, t, z, col, mayus) => {
    const sep = 0.38;
    let total = -sep;
    for (const c of txt) total += anchoL(c) + sep;
    const u = (x1 - x0) / total;
    let x = x0;
    for (let i = 0; i < txt.length; i++) {
      const c = txt[i], w = anchoL(c) * u;
      const alto = (mayus && mayus.indexOf(i) < 0) ? h * 0.8 : h;
      for (const p of (G[c] || [])) {
        for (let k = 0; k + 3 < p.length; k += 2) {
          trazo(x + p[k] * w, y0 + t / 2 + p[k + 1] * (alto - t), x + p[k + 2] * w, y0 + t / 2 + p[k + 3] * (alto - t), t, z, col);
        }
      }
      x += w + sep * u;
    }
  };
  // grey offset copies give the metal letters some thickness
  rotulo('BARTENDING', 0.2, 4.67, 5.58, 0.52, 0.105, -0.03, 0x8e9692);
  rotulo('BARTENDING', 0.17, 4.64, 5.6, 0.52, 0.105, -0.08, BL);
  rotulo('COLOMBIA', 1.03, 3.73, 5.13, 0.37, 0.08, -0.03, 0x8e9692);
  rotulo('COLOMBIA', 1.0, 3.7, 5.15, 0.37, 0.08, -0.08, BL);
  rotulo('LA CUCHILLERIA', 5.77, 11.17, 5.64, 0.48, 0.055, -0.03, 0x7f8984);
  rotulo('LA CUCHILLERIA', 5.75, 11.15, 5.66, 0.48, 0.055, -0.08, 0xe9ebea, [0, 3]);

  // ---------- Knife-shaped sign ----------
  const cu = [[5.42, 5.28, 5.42], [5.52, 5.17, 5.52], [5.72, 5.11, 5.57], [6.0, 5.12, 5.57], [6.5, 5.2, 5.54],
    [7.1, 5.25, 5.51], [7.5, 5.22, 5.49], [7.6, 5.06, 5.49], [8.8, 5.04, 5.47], [9.8, 5.07, 5.46],
    [10.6, 5.16, 5.48], [11.2, 5.33, 5.53], [11.6, 5.55, 5.58]];
  for (let i = 0; i + 1 < cu.length; i++) {
    const a = cu[i], b = cu[i + 1];
    cuad([a[0], a[1], -0.1], [b[0], b[1], -0.1], [b[0], b[2], -0.1], [a[0], a[2], -0.1], 'liso', i < 6 ? 0xe6e9e8 : 0xdce1e1);
    cuad([a[0], a[1], -0.1], [b[0], b[1], -0.1], [b[0], b[1], 0], [a[0], a[1], 0], 'liso', 0x9ba3a1);
    cuad([a[0], a[2], -0.1], [b[0], b[2], -0.1], [b[0], b[2], 0], [a[0], a[2], 0], 'liso', 0xc4cac8);
  }
  for (const x of [5.85, 6.45, 7.05]) {
    const r = 0.06, y = 5.37, q = r * 0.45;
    cuad([x - r, y - q, -0.115], [x + r, y - q, -0.115], [x + r, y + q, -0.115], [x - r, y + q, -0.115], 'liso', 0x2a2c2c);
    cuad([x - q, y + r, -0.115], [x + q, y + r, -0.115], [x + r, y + q, -0.115], [x - r, y + q, -0.115], 'liso', 0x2a2c2c);
    cuad([x - r, y - q, -0.115], [x + r, y - q, -0.115], [x + q, y - r, -0.115], [x - q, y - r, -0.115], 'liso', 0x2a2c2c);
  }

  // small wall lamp at the right edge
  caja(11.83, 11.89, 4.72, 4.78, -0.3, 0, 'metal', NEG);
  caja(11.76, 11.96, 4.6, 4.72, -0.42, -0.2, 'metal', NEG);
}
