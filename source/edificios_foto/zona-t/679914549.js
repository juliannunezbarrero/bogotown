export const medidas = { ancho: 7.5, fondo: 13.1, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.5, D = 13.1, R = 0.25;
  const BL = 0xd3d2cd, BL2 = 0xc2c1bb, GR = 0xb4b3ae, SUC = 0x8d8982, NEG = 0x24221f;

  // stroke painted on a plane parallel to the facade
  const trazo = (x0, y0, x1, y1, w, color, z) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', color);
  };
  const linea = (pts, w, color, z) => {
    for (let i = 0; i < pts.length - 1; i++) trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, color, z);
  };

  // ---------- main volume ----------
  caja(0.04, W - 0.04, 0, 8.5, R, D - 0.1, 'concreto', BL2);
  techo(0.2, W - 0.2, 0.2, D - 0.2, 8.52, 'concreto', 0x85837e);

  // ---------- facade frame, standing in front of the recessed glazing ----------
  // ground floor piers
  caja(0, 0.38, 0, 3.2, 0, R, 'concreto', BL);
  caja(1.53, 1.85, 0, 3.2, 0, R, 'concreto', BL);
  caja(4.6, 5.0, 0, 3.2, 0, R, 'concreto', BL);
  caja(7.38, W, 0, 3.2, 0, R, 'concreto', BL);
  caja(0.38, 1.53, 2.5, 3.2, 0, R, 'concreto', BL);
  // first slab
  caja(0, W, 3.2, 3.45, -0.05, R, 'concreto', BL2);
  // second storey
  caja(0, 0.35, 3.45, 5.5, 0, R, 'concreto', BL);
  caja(7.25, W, 3.45, 5.5, 0, R, 'concreto', BL);
  caja(0, W, 5.5, 6.0, -0.04, R, 'concreto', BL);
  // third storey
  caja(0, 0.3, 6.0, 7.95, 0, R, 'concreto', BL);
  caja(4.3, 4.55, 6.0, 7.95, 0, R, 'concreto', BL);
  caja(7.2, W, 6.0, 7.95, 0, R, 'concreto', BL);
  caja(0, W, 7.95, 8.14, 0, R, 'concreto', BL2);
  // cornice and tall front parapet
  caja(0, W, 8.14, 8.24, -0.24, R, 'concreto', SUC);
  caja(0, W, 8.24, 9.36, -0.15, 0.15, 'concreto', 0xc5c6c4);
  caja(0, W, 9.36, 9.4, -0.18, 0.18, 'concreto', GR);
  // side and rear parapets
  caja(0, 0.2, 8.5, 9.0, 0.15, D, 'concreto', BL2);
  caja(W - 0.2, W, 8.5, 9.0, 0.15, D, 'concreto', BL2);
  caja(0.2, W - 0.2, 8.5, 9.0, D - 0.2, D, 'concreto', BL2);

  // weathering: peeled paint and water stains
  pano('frente', 0.9, 4.0, 8.02, 8.12, -0.008, 'concreto', 0x79583f);
  pano('frente', 4.7, 6.9, 8.05, 8.12, -0.008, 'concreto', 0x86705c);
  pano('frente', 0.05, 0.28, 5.62, 5.78, -0.048, 'concreto', 0x9a7a4e);
  for (let i = 0; i < 12; i++) {
    const x = 0.25 + i * 0.62, h = 0.12 + ((i * 7) % 5) * 0.06;
    pano('frente', x, x + 0.05, 9.34 - h, 9.35, -0.156, 'concreto', 0xaaaba8);
    pano('frente', x + 0.1, x + 0.14, 5.96 - h * 0.8, 5.98, -0.046, 'concreto', 0xb5b3ac);
  }

  // ---------- PLUR letters ----------
  const L = (x0, x1, y0, y1) => caja(x0, x1, y0, y1, -0.28, -0.15, 'liso', 0x292623);
  const yb = 8.42, yt = 9.2, s = 0.16, lw = 0.46;
  let x = 2.6; // P
  L(x, x + s, yb, yt);
  L(x + s, x + lw - 0.04, yt - s, yt);
  L(x + s, x + lw - 0.04, yb + 0.26, yb + 0.4);
  L(x + lw - s, x + lw, yb + 0.31, yt - 0.05);
  x = 3.18; // L
  L(x, x + s, yb, yt);
  L(x + s, x + lw - 0.02, yb, yb + s);
  x = 3.74; // U
  L(x, x + s, yb + 0.05, yt);
  L(x + lw - s, x + lw, yb + 0.05, yt);
  L(x + 0.05, x + lw - 0.05, yb, yb + s);
  x = 4.32; // R
  L(x, x + s, yb, yt);
  L(x + s, x + lw - 0.04, yt - s, yt);
  L(x + s, x + lw - 0.04, yb + 0.28, yb + 0.42);
  L(x + lw - s, x + lw, yb + 0.38, yt - 0.05);
  L(x + lw - s, x + lw, yb, yb + 0.3);

  // ---------- third storey windows, papered inside ----------
  ventana('frente', 0.3, 4.3, 6.0, 7.95, R, {vidrio: 0xa08567, marco: 0x8f8a80, grosor: 0.06, nx: 2, ny: 1});
  ventana('frente', 4.55, 7.2, 6.0, 7.95, R, {vidrio: 0x3f3a35, marco: 0x8f8a80, grosor: 0.06, nx: 1, ny: 1});
  // hanging cloth in the right window
  cuad([4.68, 7.87, 0.2], [7.02, 7.87, 0.2], [6.72, 6.45, 0.2], [6.1, 6.75, 0.2], 'liso', 0xa98c6b);
  cuad([4.64, 6.08, 0.2], [7.1, 6.08, 0.2], [6.9, 6.36, 0.2], [4.9, 6.3, 0.2], 'liso', 0x77654f);
  // paper seams in the left window
  trazo(0.4, 7.45, 2.2, 7.62, 0.025, 0x8a7055, 0.2);
  trazo(2.4, 7.5, 4.2, 7.4, 0.025, 0x8a7055, 0.2);
  trazo(1.3, 6.08, 1.35, 7.88, 0.02, 0x8a7055, 0.2);

  // ---------- second storey: full-width window with pale cloth ----------
  ventana('frente', 0.35, 7.25, 3.45, 5.5, R, {vidrio: 0xa9a698, marco: 0x77746c, grosor: 0.06, nx: 3, ny: 1});
  for (let i = 0; i < 9; i++) {
    const a = 0.55 + i * 0.75;
    trazo(a, 5.42, a + (i % 2 ? 0.22 : -0.12), 4.95, 0.03, 0x8f8c80, 0.2);
  }

  // pink relocation banner
  caja(1.7, 4.5, 3.68, 4.85, 0.12, R, 'liso', 0xe3a3c6);
  aviso('frente', 1.95, 4.42, 4.5, 4.8, 0.11, 'NOS TRASLADAMOS A 90 MTS', {fondo: 0xd77fb0, tinta: 0xffffff});
  pano('frente', 2.1, 4.1, 4.08, 4.38, 0.11, 'liso', 0xedbdd6);
  trazo(2.7, 4.23, 3.7, 4.23, 0.05, 0xffffff, 0.1);
  trazo(3.55, 4.33, 3.72, 4.23, 0.05, 0xffffff, 0.1);
  trazo(3.55, 4.13, 3.72, 4.23, 0.05, 0xffffff, 0.1);
  aviso('frente', 2.8, 4.0, 3.73, 3.98, 0.11, 'Homecenter', {fondo: 0xe3a3c6, tinta: 0xffffff});
  pano('frente', 1.78, 2.0, 4.12, 4.34, 0.105, 'liso', 0xa9c84a);
  pano('frente', 4.2, 4.42, 3.75, 3.95, 0.11, 'liso', 0x3a2b35);

  // rental notice
  caja(5.15, 6.75, 3.92, 5.08, 0.12, R, 'liso', 0xe6e6e8);
  aviso('frente', 5.2, 6.7, 4.76, 5.04, 0.11, 'ARRIENDO', {fondo: 0xe6e6e8, tinta: 0xb3243a});
  aviso('frente', 5.45, 6.45, 4.52, 4.74, 0.11, '282 MTS²', {fondo: 0xe6e6e8, tinta: 0xb3243a});
  aviso('frente', 5.4, 6.5, 4.3, 4.5, 0.11, 'ESCRIBENOS', {fondo: 0xe6e6e8, tinta: 0x25305c});
  aviso('frente', 5.2, 6.7, 3.96, 4.28, 0.11, '3176572518', {fondo: 0xe6e6e8, tinta: 0x1d2550});

  // ---------- ground floor: barred entrance ----------
  pano('frente', 0.38, 1.53, 0, 2.5, R - 0.01, 'liso', 0x45413c);
  caja(0.38, 0.45, 0, 2.5, 0.08, R, 'metal', 0xdad9d4);
  caja(1.46, 1.53, 0, 2.5, 0.08, R, 'metal', 0xdad9d4);
  caja(0.45, 1.46, 2.42, 2.5, 0.08, R, 'metal', 0xdad9d4);
  caja(0.45, 1.46, 0, 0.12, 0.08, R, 'metal', 0xc4c2bb);
  for (let i = 1; i < 9; i++) {
    const a = 0.45 + i * 1.01 / 9;
    caja(a - 0.014, a + 0.014, 0.12, 2.42, 0.12, 0.15, 'metal', 0xdedcd6);
  }
  for (let j = 1; j < 8; j++) {
    const y = 0.12 + j * 2.3 / 8;
    caja(0.45, 1.46, y - 0.016, y + 0.016, 0.1, 0.16, 'metal', 0xd2d0ca);
  }
  caja(0.9, 1.06, 1.05, 1.25, 0.07, 0.16, 'metal', 0x8d8b86);
  // scribble above the entrance
  linea([[0.72, 2.95], [0.55, 2.9], [0.53, 2.76], [0.72, 2.72], [0.82, 2.86], [0.92, 2.74], [1.0, 2.88], [1.1, 2.76], [1.2, 2.92], [1.42, 2.98]], 0.025, 0x3a3a3c, -0.008);

  // ---------- roller shutters ----------
  const persiana = (a0, a1, y1, col, col2) => {
    pano('frente', a0, a1, 0, y1, R - 0.01, 'metal', col);
    const n = 20;
    for (let j = 0; j < n; j++) {
      const y = 0.08 + j * (y1 - 0.08) / n;
      caja(a0 + 0.05, a1 - 0.05, y, y + 0.075, 0.21, R, 'metal', j % 2 ? col : col2);
    }
    caja(a0, a0 + 0.05, 0, y1, 0.16, R, 'metal', 0x77756f);
    caja(a1 - 0.05, a1, 0, y1, 0.16, R, 'metal', 0x77756f);
    caja(a0 + 0.05, a1 - 0.05, 0, 0.08, 0.18, R, 'metal', 0x65625c);
  };
  persiana(1.85, 4.6, 2.65, 0xa9a7a1, 0xb5b3ad);
  persiana(5.0, 7.38, 2.65, 0x9fa3a3, 0xabafae);

  // sign boxes above the shutters
  caja(1.85, 4.62, 2.65, 3.2, -0.07, R, 'concreto', 0xb9b2ad);
  caja(4.98, 7.42, 2.65, 3.12, -0.09, R, 'liso', 0x39332d);
  caja(4.98, 7.42, 3.12, 3.2, -0.12, R, 'metal', 0x8b8780);
  aviso('frente', 5.75, 7.3, 2.75, 3.02, -0.1, 'Cra 13 # 54', {fondo: 0x39332d, tinta: 0xd8d0bd});
  pano('frente', 5.05, 5.6, 2.72, 3.0, -0.1, 'liso', 0x77624c);
  for (let i = 0; i < 7; i++) {
    const a = 2.05 + i * 0.3;
    linea([[a, 2.8], [a + 0.06, 3.05], [a + 0.2, 3.03], [a + 0.13, 2.9], [a + 0.24, 2.8]], 0.035, 0xc98a9c, -0.08);
  }
  pano('frente', 4.3, 4.54, 2.74, 2.88, -0.08, 'liso', 0x34383f);

  // ---------- graffiti, centre shutter ----------
  const g = 0.2, gf = 0.195;
  const letras = [
    [[2.65, 2.3], [2.2, 2.2], [2.05, 1.55], [2.2, 1.0], [2.7, 0.95]],
    [[2.8, 0.9], [2.8, 2.35], [3.2, 2.15], [2.88, 1.65], [3.3, 0.9]],
    [[3.5, 0.95], [3.45, 2.3]],
    [[3.75, 0.9], [3.75, 2.25], [4.2, 1.05], [4.25, 2.4]]
  ];
  for (const l of letras) linea(l, 0.3, 0x28282a, g);
  for (const l of letras) linea(l, 0.17, 0xc9cac8, gf);
  linea([[1.98, 0.75], [2.7, 0.82], [3.4, 0.72], [4.45, 0.85]], 0.05, 0x28282a, g);
  linea([[2.0, 2.48], [2.5, 2.42], [3.1, 2.5]], 0.04, 0x28282a, g);
  linea([[2.1, 0.3], [2.25, 0.65], [2.4, 0.32], [2.55, 0.68], [2.72, 0.35], [2.95, 0.6]], 0.05, 0xc0569a, g);
  linea([[3.5, 0.35], [3.75, 0.6], [3.95, 0.3], [4.3, 0.55]], 0.04, 0xb8609a, g);

  // ---------- posters and graffiti, right shutter ----------
  pano('frente', 5.17, 7.3, 1.02, 2.46, g, 'liso', 0x8fb0b8);
  rejilla(5.2, 7.27, 1.05, 2.43, 5, 2, (a0, a1, y0, y1) => {
    const m = (a0 + a1) / 2, h = y1 - y0;
    pano('frente', a0, a1, y0, y1, 0.19, 'liso', 0x22222f);
    cuad([a0 + 0.04, y0 + h * 0.35, 0.18], [a1 - 0.04, y0 + h * 0.35, 0.18], [m + 0.07, y0 + h * 0.75, 0.18], [m - 0.07, y0 + h * 0.75, 0.18], 'liso', 0x5b5678);
    pano('frente', a0 + 0.06, a1 - 0.06, y0 + h * 0.12, y0 + h * 0.22, 0.18, 'liso', 0xb9c6cc);
    pano('frente', m - 0.05, m + 0.05, y0 + h * 0.4, y0 + h * 0.6, 0.17, 'liso', 0x17171f);
  }, {margenX: 0.03, margenY: 0.05});
  linea([[5.1, 0.95], [5.4, 0.75], [5.65, 1.0], [5.9, 0.6], [6.2, 0.95], [6.5, 0.65], [6.85, 0.95], [7.25, 0.7]], 0.12, 0x31547e, g);
  linea([[5.15, 0.6], [5.5, 0.4], [5.9, 0.55], [6.4, 0.35], [6.9, 0.55], [7.25, 0.4]], 0.08, 0x4d9ca4, g);
  for (let i = 0; i < 7; i++) trazo(5.3 + i * 0.29, 0.75, 5.3 + i * 0.29, 0.2 + (i % 3) * 0.1, 0.03, 0x3c6c8e, 0.195);

  // stickers, tags and dirt on the piers
  pano('frente', 0.06, 0.3, 1.35, 1.75, -0.008, 'liso', 0x7da7bd);
  pano('frente', 0.08, 0.28, 1.05, 1.28, -0.008, 'liso', 0xd9dcda);
  pano('frente', 0.12, 0.26, 2.05, 2.35, -0.008, 'liso', 0xa34a42);
  pano('frente', 1.6, 1.78, 1.2, 1.55, -0.008, 'liso', 0x9fb4bd);
  pano('frente', 1.58, 1.74, 1.7, 1.95, -0.008, 'liso', 0xd9c9a4);
  linea([[4.68, 1.1], [4.9, 1.4], [4.7, 1.6], [4.92, 1.9], [4.72, 2.15]], 0.07, 0x6d9fc0, -0.008);
  linea([[4.7, 0.85], [4.9, 1.05], [4.74, 1.3]], 0.05, 0x3e5f8a, -0.008);
  for (const q of [[0, 0.38], [1.53, 1.85], [4.6, 5.0]])
    pano('frente', q[0] + 0.01, q[1] - 0.01, 0, 0.3, -0.006, 'concreto', 0x8f8b84);

  // ---------- party walls: slab edges and columns in light relief ----------
  for (const y of [3.2, 5.6, 8.2]) {
    caja(0, 0.04, y, y + 0.3, R, D - 0.1, 'concreto', BL);
    caja(W - 0.04, W, y, y + 0.3, R, D - 0.1, 'concreto', GR);
  }
  const tramos = [[0, 3.2], [3.5, 5.6], [5.9, 8.2]];
  for (const z of [R, 4.4, 8.6, D - 0.4]) {
    for (const t of tramos) {
      caja(0, 0.04, t[0], t[1], z, z + 0.3, 'concreto', BL);
      caja(W - 0.04, W, t[0], t[1], z, z + 0.3, 'concreto', GR);
    }
  }

  // ---------- rear facade (inferred) ----------
  const zb = D - 0.1;
  for (const y of [4.1, 6.7]) {
    rejilla(0.6, 6.9, y, y + 1.3, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, zb, {vidrio: 0x59666b, marco: 0x9a9a96, nx: 2, ny: 1});
      caja(a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, zb, D - 0.01, 'concreto', GR);
    }, {margenX: 0.25, margenY: 0});
  }
  pano('fondo', 0.9, 1.9, 0, 2.2, zb + 0.02, 'metal', 0x6d706f);
  ventana('fondo', 3.0, 6.3, 1.1, 2.4, zb, {vidrio: 0x59666b, marco: 0x9a9a96, nx: 3, ny: 1});

  // ---------- roof details ----------
  caja(0.2, W - 0.2, 8.5, 8.56, 4.4, 4.55, 'concreto', 0x74726d);
  caja(0.2, W - 0.2, 8.5, 8.56, 8.6, 8.75, 'concreto', 0x74726d);
  caja(5.2, 6.2, 8.5, 8.8, 9.6, 10.6, 'concreto', GR);
  techo(5.3, 6.1, 9.7, 10.5, 8.82, 'vidrio', 0x7f9196);
}
