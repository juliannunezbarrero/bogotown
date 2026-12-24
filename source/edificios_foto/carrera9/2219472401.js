export const medidas = { ancho: 11.4, fondo: 16.6, alto: 8.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.4, D = 16.6, H = 8.9;
  const NAR = 0xc4481f, NARP = 0xcc4a29, MOLD = 0xd8663c, NARL = 0xb8441f;
  const NEGRO = 0x24272a, VID = 0xb4c0bf, AMA = 0xe3a52c;
  const TAN = 0x9c8468, CREMA = 0xb9b3a0, MORADO = 0x70667a;

  // ---------- main volume, parapets and roof ----------
  caja(0, W, 0, 8.2, 0, D, 'liso', NAR);
  caja(0, W, 8.2, H, 0, 0.25, 'liso', NAR);
  caja(0, W, 8.2, 8.6, D - 0.2, D, 'liso', NARL);
  caja(0, 0.2, 8.2, 8.6, 0.25, D - 0.2, 'liso', NARL);
  caja(W - 0.2, W, 8.2, 8.6, 0.25, D - 0.2, 'liso', NARL);
  caja(0, W, H, H + 0.05, -0.04, 0.29, 'metal', 0x8d4a34);
  techo(0.2, W - 0.2, 0.25, D - 0.2, 8.22, 'metal', 0x8b8d8c);
  for (let i = 1; i < 14; i++) {
    const x = 0.2 + i * 0.785;
    caja(x - 0.03, x + 0.03, 8.2, 8.27, 0.25, D - 0.2, 'metal', 0x7b7e7e);
  }
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) {
    const x = 2.2 + i * 5, z = 3 + j * 4.4;
    caja(x, x + 1.9, 8.2, 8.42, z, z + 1.3, 'metal', 0x9da1a1);
    techo(x + 0.1, x + 1.8, z + 0.1, z + 1.2, 8.43, 'vidrio', 0xa9bcc0);
  }

  // ---------- ground floor: printed orange hoarding ----------
  const ZP = -0.06;
  caja(0, W, 0.28, 2.9, ZP, 0, 'liso', NARP);
  caja(0, W, 0, 0.14, -0.02, 0, 'concreto', 0x34343a);
  caja(0, W, 0.14, 0.24, -0.1, 0, 'liso', 0xd0683f);
  caja(0, W, 0.24, 0.3, -0.12, 0, 'metal', 0xc5c1bb);
  aviso('frente', 0.25, 10.4, 0.92, 2.08, ZP - 0.012, 'CALIDAD Y FRESCURA', {fondo: NARP, tinta: 0xf0ecea});

  // yellow line drawings
  const zt = ZP - 0.018;
  const linea = (pts, color, g) => {
    const h = (g || 0.03) / 2;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
      if (l < 0.001) continue;
      const nx = -dy / l * h, ny = dx / l * h;
      cuad([a[0] + nx, a[1] + ny, zt], [b[0] + nx, b[1] + ny, zt],
           [b[0] - nx, b[1] - ny, zt], [a[0] - nx, a[1] - ny, zt], 'liso', color);
    }
  };
  const arco = (cx, cy, rx, ry, t0, t1, n, giro) => {
    const p = [], c = Math.cos(giro || 0), s = Math.sin(giro || 0);
    for (let i = 0; i <= n; i++) {
      const t = t0 + (t1 - t0) * i / n;
      const u = Math.cos(t) * rx, v = Math.sin(t) * ry;
      p.push([cx + u * c - v * s, cy + u * s + v * c]);
    }
    linea(p, AMA);
  };
  const PI = Math.PI;
  const tomate = (x, y, r) => {
    arco(x, y, r * 1.15, r, 0, 2 * PI, 14);
    arco(x, y, r * 0.65, r * 0.55, 0, 2 * PI, 10);
    linea([[x - r * 0.4, y], [x + r * 0.4, y]], AMA);
    linea([[x, y - r * 0.35], [x, y + r * 0.35]], AMA);
  };
  const zanahoria = (x, y, l) => {
    linea([[x, y], [x + l * 0.65, y + 0.27], [x + l * 0.72, y + 0.17], [x + l * 0.62, y + 0.05], [x, y]], AMA);
    for (let i = 1; i < 4; i++) linea([[x + l * 0.16 * i, y + 0.03], [x + l * 0.16 * i + 0.04, y + 0.06 * i]], AMA);
    linea([[x + l * 0.7, y + 0.18], [x + l * 0.85, y + 0.36], [x + l * 0.82, y + 0.24], [x + l, y + 0.28], [x + l * 0.7, y + 0.16]], AMA);
  };
  const mazorca = (x, y) => {
    arco(x, y + 0.3, 0.17, 0.3, 0, 2 * PI, 14);
    for (let i = -1; i < 2; i++) linea([[x + i * 0.08, y + 0.1], [x + i * 0.08, y + 0.5]], AMA, 0.02);
    for (let i = 0; i < 4; i++) linea([[x - 0.14, y + 0.16 + i * 0.1], [x + 0.14, y + 0.16 + i * 0.1]], AMA, 0.02);
    linea([[x, y], [x - 0.24, y + 0.12], [x - 0.34, y + 0.42], [x - 0.12, y + 0.2]], AMA);
    linea([[x, y], [x + 0.24, y + 0.12], [x + 0.34, y + 0.42], [x + 0.12, y + 0.2]], AMA);
  };
  const pimiento = (x, y) => {
    arco(x, y, 0.36, 0.2, 0, 2 * PI, 14, 0.5);
    arco(x - 0.03, y, 0.24, 0.1, 0.3, 2.6, 6, 0.5);
    linea([[x + 0.28, y + 0.18], [x + 0.36, y + 0.32], [x + 0.46, y + 0.32]], AMA);
  };
  const hojas = (x, y) => {
    for (let i = -2; i < 3; i++) {
      const u = x + i * 0.17;
      linea([[x, y], [u - 0.05, y + 0.34], [u + 0.02, y + 0.55 - Math.abs(i) * 0.06], [u + 0.06, y + 0.32], [x, y]], AMA, 0.025);
    }
  };
  tomate(0.6, 2.5, 0.22); zanahoria(1.4, 2.35, 1.1); tomate(4.1, 2.48, 0.24);
  pimiento(5.7, 2.46); tomate(7.4, 2.5, 0.23); tomate(9.1, 2.48, 0.27); zanahoria(9.85, 2.32, 1.35);
  hojas(0.65, 0.35); pimiento(1.9, 0.6); hojas(3.9, 0.35); hojas(5.1, 0.35);
  pimiento(6.6, 0.6); hojas(8.15, 0.35); mazorca(9.5, 0.33); pimiento(10.7, 0.58);
  // watermelon slice
  linea([[10.48, 1.3], [11.18, 1.95]], AMA);
  arco(10.83, 1.625, 0.48, 0.42, -PI, 0, 10, 0.75);
  arco(10.83, 1.625, 0.39, 0.32, -PI, 0, 8, 0.75);
  for (let i = 0; i < 4; i++) linea([[10.72 + i * 0.1, 1.4 + i * 0.09], [10.75 + i * 0.1, 1.36 + i * 0.09]], AMA);

  // concealed door in the hoarding
  const JUN = 0x8f321c;
  linea([[1.4, 0.3], [1.4, 0.92]], JUN, 0.02);
  linea([[3.3, 0.3], [3.3, 0.92]], JUN, 0.02);
  linea([[1.4, 2.08], [1.4, 2.62], [3.3, 2.62], [3.3, 2.08]], JUN, 0.025);
  caja(1.33, 1.47, 2.59, 2.65, -0.1, ZP, 'metal', 0xb9b5b0);
  caja(3.23, 3.37, 2.59, 2.65, -0.1, ZP, 'metal', 0xb9b5b0);

  // ---------- projecting checkerboard louvre band ----------
  const B0 = 2.9, B1 = 4.8;
  caja(0, W, B0, B1, -0.24, 0, 'metal', 0x5d5550);
  caja(0, W, B0 - 0.05, B0 + 0.07, -0.34, 0, 'metal', 0x8f7a60);
  caja(0, W, B1 - 0.05, B1 + 0.05, -0.34, 0, 'metal', 0xa08d74);
  const cols = [0, 1.74, 3.82, 5.9, 7.98, 10.06, W];
  const tonos = [MORADO, CREMA, TAN];
  const filas = 6, lam = 5, y0b = B0 + 0.07, hf = (B1 - 0.05 - y0b) / filas, hl = hf / lam;
  for (let c = 0; c < 6; c++) for (let f = 0; f < filas; f++) {
    const col = tonos[(f + c + 2) % 3];
    const yt = B1 - 0.05 - f * hf;
    for (let k = 0; k < lam; k++) {
      const a = yt - k * hl, b = a - hl * 0.86;
      cuad([cols[c], b, -0.315], [cols[c + 1], b, -0.315], [cols[c + 1], a, -0.255], [cols[c], a, -0.255], 'metal', col);
    }
  }

  // ---------- upper floor: blind panel with rental sign ----------
  const V0 = 4.87, V1 = 6.7, XP = 5.2;
  caja(0, XP, B1, 7.2, -0.05, 0, 'liso', 0xc84a22);
  caja(0, XP + 0.1, 7.17, 7.33, -0.15, 0, 'liso', MOLD);
  caja(0, 0.14, 6.7, 7.17, -0.15, 0, 'liso', MOLD);
  caja(XP - 0.06, XP + 0.1, 6.7, 7.17, -0.15, 0, 'liso', MOLD);
  caja(1.4, 3.65, 5.12, 6.4, -0.09, -0.05, 'liso', 0x4c4d94);
  aviso('frente', 1.45, 3.6, 5.72, 6.2, -0.1, 'Local En Arriendo', {fondo: 0x4c4d94, tinta: 0xe9e9f4});
  aviso('frente', 1.45, 3.6, 5.2, 5.6, -0.1, '601-285-0881  310-345-2400', {fondo: 0x4c4d94, tinta: 0xe9e9f4});
  pano('frente', 1.5, 2.0, 6.25, 6.33, -0.1, 'liso', 0xd5d8ea);

  // moulding above the windows and its diagonal
  caja(XP + 0.1, 11.0, 6.72, 6.88, -0.15, 0, 'liso', MOLD);
  const zd = -0.12, ax = 9.85, bx = 10.84, g = 0.17, ya = H, yb = 6.86;
  cuad([bx, yb, zd], [bx + g, yb, zd], [ax + g, ya, zd], [ax, ya, zd], 'liso', MOLD);
  cuad([bx, yb, zd], [ax, ya, zd], [ax, ya, 0], [bx, yb, 0], 'liso', 0xb9512c);
  cuad([bx + g, yb, zd], [ax + g, ya, zd], [ax + g, ya, 0], [bx + g, yb, 0], 'liso', 0x8a3a20);

  // ---------- ribbon window with its irregular rhythm ----------
  const YT = 5.32;
  const ejes = [5.25, 5.94, 7.31, 8.35, 9.42, 9.67, 10.79, W];
  caja(5.22, W, V0 - 0.02, V1 + 0.02, -0.02, 0, 'metal', NEGRO);
  for (let i = 0; i < ejes.length - 1; i++) {
    const a = ejes[i], b = ejes[i + 1];
    const op = {vidrio: VID, marco: NEGRO, grosor: 0.045, saliente: 0.05};
    if (i === 5) {
      const m = 10.24;
      ventana('frente', a + 0.03, m, YT, V1, -0.03, {vidrio: 0xaab8b4, marco: NEGRO, grosor: 0.06, saliente: 0.08});
      ventana('frente', m, b - 0.03, YT, V1, -0.03, {vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.05});
    } else {
      ventana('frente', a, b, YT, V1, -0.03, op);
    }
    if (i === 3) {
      ventana('frente', a, 8.85, V0, YT, -0.03, op);
      ventana('frente', 8.85, b, V0, YT, -0.03, op);
    } else {
      ventana('frente', a, b, V0, YT, -0.03, op);
    }
  }
  [5.25, 9.42, 9.67, 10.79].forEach(x => {
    const c = Math.max(x, 5.27);
    caja(c - 0.04, c + 0.04, V0, V1, -0.11, 0, 'metal', NEGRO);
  });
  caja(5.23, W, YT - 0.03, YT + 0.03, -0.1, 0, 'metal', NEGRO);

  // ---------- floodlights ----------
  [0.9, 5.9, 10.9].forEach(x => {
    caja(x - 0.03, x + 0.03, B1, B1 + 0.09, -0.4, -0.2, 'metal', 0x2b2b2d);
    caja(x - 0.15, x + 0.15, B1 + 0.03, B1 + 0.13, -0.58, -0.38, 'metal', 0x2b2b2d);
  });
  [3.9, 8.9].forEach(x => {
    caja(x - 0.03, x + 0.03, 8.52, 8.58, -0.3, 0, 'metal', 0x55504c);
    caja(x - 0.16, x + 0.16, 8.42, 8.62, -0.42, -0.28, 'metal', 0x77736e);
    pano('frente', x - 0.12, x + 0.12, 8.45, 8.59, -0.425, 'vidrio', 0xc9cdca);
  });
  // thin cable along the parapet
  caja(6.3, 9.9, 8.3, 8.32, -0.02, 0, 'metal', 0x5a3428);

  // ---------- inferred party walls: blank, lightly jointed ----------
  for (let i = 1; i < 4; i++) {
    const z = i * D / 4;
    pano('izq', z - 0.03, z + 0.03, 0, 8.2, -0.004 + 0.004, 'liso', 0xa93f1f);
    pano('der', z - 0.03, z + 0.03, 0, 8.2, W, 'liso', 0xa93f1f);
  }

  // ---------- inferred rear facade ----------
  rejilla(0.6, W - 0.6, 5.0, 6.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.06, nx: 3, ny: 1});
    pano('fondo', a0 + 0.06, a1 - 0.06, y0 + 0.06, y1 - 0.06, D, 'vidrio', VID);
  }, {margenX: 0.2, margenY: 0});
  pano('fondo', 1.2, 4.2, 0, 2.8, D, 'metal', 0x85888a);
  for (let i = 1; i < 9; i++) pano('fondo', 1.2, 4.2, i * 0.31, i * 0.31 + 0.025, D, 'metal', 0x606366);
  pano('fondo', 7.6, 8.6, 0, 2.2, D, 'metal', 0x4b4f52);
}
