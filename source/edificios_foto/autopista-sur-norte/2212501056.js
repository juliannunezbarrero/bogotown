export const medidas = { ancho: 63.8, fondo: 82.5, alto: 13.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X = 24.7, W = 35;
  const AZUL = 0x2f86c4, AZUL2 = 0x2877b2, BLANCO = 0xdedddb, TEJA = 0xd3d1c3;
  const NEGRO = 0x25262b, JUNTA = 0x8b8b88, GRIS = 0x9a9c9e, LONA = 0xe9e6da;
  const VID = 0x2b3640, MARCO = 0x3a3d40;
  // front gable profile (local x, height)
  const perfil = [[0, 8.5], [14.9, 11.2], [17.3, 13.6], [20.1, 11.2], [35, 8.5]];
  const alturaEn = (l) => {
    for (let i = 0; i < 4; i++) {
      const a = perfil[i], b = perfil[i + 1];
      if (l <= b[0]) return a[1] + (b[1] - a[1]) * (l - a[0]) / (b[0] - a[0]);
    }
    return 8.5;
  };
  // tile joints on a wall plane
  const juntas = (cara, a0, a1, y0, y1, p, nx) => {
    const n = Math.max(1, Math.round((y1 - y0) / 0.43));
    for (let i = 1; i < n; i++) {
      const y = y0 + (y1 - y0) * i / n;
      pano(cara, a0, a1, y - 0.012, y + 0.012, p, 'liso', JUNTA);
    }
    for (let i = 1; i < nx; i++) {
      const a = a0 + (a1 - a0) * i / nx;
      pano(cara, a - 0.012, a + 0.012, y0, y1, p, 'liso', JUNTA);
    }
  };

  // ---------- FRONT HALL: massing ----------
  caja(25.2, 58.9, 0, 2.5, 1.2, 54.2, 'liso', 0xc9c8c4);
  caja(25.2, 59.4, 2.5, 8.5, 0.6, 54.2, 'liso', BLANCO);
  // slightly oblique left party wall
  cuad([24.7, 0, 0.5], [25.2, 0, 52.1], [25.2, 8.5, 52.1], [24.7, 8.5, 0.5], 'concreto', 0xcfcdc8);
  caja(X, X + W, 5.6, 8.5, 0, 0.7, 'liso', AZUL);

  // ---------- Blue corrugated gable ----------
  for (let i = 0; i < 4; i++) {
    const a = perfil[i], b = perfil[i + 1];
    cuad([X + a[0], 5.55, -0.05], [X + b[0], 5.55, -0.05], [X + b[0], b[1], -0.05], [X + a[0], a[1], -0.05], 'metal', AZUL);
  }
  for (let i = 0; i <= 77; i++) {
    const l = 0.1 + i * 0.45;
    const h = Math.min(alturaEn(l), alturaEn(l + 0.09));
    caja(X + l, X + l + 0.09, 5.55, h - 0.02, -0.11, -0.04, 'liso', AZUL2);
  }
  caja(X, X + W, 5.5, 5.62, -0.17, 0, 'metal', AZUL2);
  // metal capping along the roof line
  for (let i = 0; i < 4; i++) {
    const a = perfil[i], b = perfil[i + 1];
    cuad([X + a[0], a[1] - 0.12, -0.13], [X + b[0], b[1] - 0.12, -0.13], [X + b[0], b[1], -0.13], [X + a[0], a[1], -0.13], 'metal', 0x4a93c4);
  }
  // floodlights on the roof edge
  for (const l of [12.3, 23.2]) {
    const h = alturaEn(l);
    caja(X + l, X + l + 0.35, h - 0.2, h + 0.22, -0.13, 0.2, 'metal', 0x3a7098);
    caja(X + l + 0.5, X + l + 0.65, h - 0.2, h + 0.4, -0.1, 0.1, 'metal', 0x66615a);
  }

  // ---------- Main sign and round logo ----------
  caja(X + 5.9, X + 25.9, 7.2, 8.75, -0.15, -0.04, 'liso', AZUL);
  aviso('frente', X + 5.9, X + 25.9, 7.2, 8.75, -0.17, 'SAN ANDRESITO NORTE', { fondo: AZUL, tinta: 0xf0f0ee });
  const LX = X + 27.4, LY = 8.0;
  const disco = (r, z, col) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const t0 = -Math.PI / 2 + Math.PI * (i + 0.02) / n, t1 = -Math.PI / 2 + Math.PI * (i + 0.98) / n;
      const c0 = Math.max(0.03, r * Math.cos(t0)), c1 = Math.max(0.03, r * Math.cos(t1));
      const y0 = LY + r * Math.sin(-Math.PI / 2 + Math.PI * i / n), y1 = LY + r * Math.sin(-Math.PI / 2 + Math.PI * (i + 1) / n);
      cuad([LX - c0, y0, z], [LX + c0, y0, z], [LX + c1, y1, z], [LX - c1, y1, z], 'liso', col);
    }
  };
  caja(LX - 0.65, LX + 0.65, LY - 0.65, LY + 0.65, -0.16, -0.04, 'liso', AZUL2);
  disco(1.05, -0.17, 0xa9d3ee);
  disco(0.98, -0.19, 0x3b9ade);
  cuad([LX - 0.45, LY - 0.1, -0.21], [LX + 0.25, LY - 0.25, -0.21], [LX + 0.45, LY + 0.45, -0.21], [LX - 0.3, LY + 0.6, -0.21], 'liso', 0xf1e6a0);
  cuad([LX - 0.05, LY + 0.3, -0.22], [LX + 0.75, LY + 0.2, -0.22], [LX + 1.0, LY + 1.0, -0.22], [LX + 0.2, LY + 0.95, -0.22], 'liso', 0xe6cf62);
  cuad([LX - 0.7, LY - 0.5, -0.21], [LX + 0.6, LY - 0.5, -0.21], [LX + 0.75, LY - 0.36, -0.21], [LX - 0.8, LY - 0.36, -0.21], 'liso', 0xbfe0f4);

  // ---------- Black tiled pilasters ----------
  const pil = [[0, 0.8], [5.9, 6.7], [9.6, 10.4], [15.1, 16.0], [21.9, 22.9], [28.2, 29.1], [34.1, 35]];
  for (const q of pil) {
    caja(X + q[0], X + q[1], 0, 5.55, -0.15, 1.25, 'liso', NEGRO);
    juntas('frente', X + q[0], X + q[1], 0, 5.55, -0.17, 2);
  }

  // ---------- Bays of the main facade ----------
  const zocalo = (a, b, h, z) => {
    caja(a, b, 0, h, z, 1.25, 'liso', NEGRO);
    juntas('frente', a, b, 0, h, z - 0.02, Math.max(2, Math.round((b - a) / 0.45)));
  };
  const panel = (a, b, y) => {
    caja(a, b, y, 5.55, 0, 0.65, 'liso', BLANCO);
  };
  // bay 1: small entrance
  panel(X + 0.8, X + 5.9, 2.8);
  pano('frente', X + 0.8, X + 5.9, 4.28, 4.31, -0.02, 'liso', 0xb9b8b5);
  ventana('frente', X + 0.85, X + 2.3, 0.1, 2.45, 1.17, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
  ventana('frente', X + 2.35, X + 4.4, 0.02, 2.45, 1.17, { vidrio: 0x1d262d, marco: 0x6a6d70, nx: 2 });
  ventana('frente', X + 4.45, X + 5.85, 0.1, 2.45, 1.17, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
  // bay 2: blank wall
  caja(X + 6.7, X + 9.6, 0.7, 5.55, 0, 1.25, 'liso', BLANCO);
  zocalo(X + 6.7, X + 9.6, 0.7, -0.04);
  // bay 3: dark roller shutters
  panel(X + 10.4, X + 15.1, 2.5);
  zocalo(X + 10.4, X + 15.1, 0.7, 0);
  caja(X + 10.4, X + 15.1, 0.7, 2.5, 0.25, 1.25, 'metal', 0x1f2024);
  for (let i = 1; i < 9; i++) pano('frente', X + 10.4, X + 15.1, 0.7 + i * 0.19, 0.72 + i * 0.19, 0.23, 'metal', 0x3a3b40);
  caja(X + 12.7, X + 12.82, 0.7, 2.5, 0.1, 0.3, 'metal', GRIS);
  caja(X + 10.4, X + 15.1, 2.35, 2.65, -0.2, 0.3, 'metal', GRIS);
  // bay 4: main entrance
  panel(X + 16, X + 21.9, 3.0);
  ventana('frente', X + 16.05, X + 17.9, 0.1, 2.45, 1.17, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', X + 17.95, X + 20.2, 0.02, 2.45, 1.17, { vidrio: 0x46545f, marco: 0xb5b8ba, nx: 2 });
  ventana('frente', X + 20.25, X + 21.85, 0.1, 2.45, 1.17, { vidrio: VID, marco: 0xb5b8ba, nx: 2 });
  // bays 5 and 6: shopfronts
  for (const q of [[22.9, 28.2], [29.1, 34.1]]) {
    const a = X + q[0], b = X + q[1];
    panel(a, b, 2.5);
    zocalo(a, b, 0.45, 0);
    caja(a, b, 0.45, 2.5, 0.4, 1.25, 'liso', 0x2c2e31);
    rejilla(a, b, 0.45, 2.38, 3, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0, a1, y0, y1, 0.37, { vidrio: VID, marco: 0x55585b, nx: 2 });
    }, { margenX: 0.04, margenY: 0.02 });
    caja(a, b, 2.35, 2.65, -0.25, 0.45, 'metal', 0xb4b6b6);
  }

  // ---------- Tensile awnings ----------
  const toldo = (a, b, yb, alto) => {
    const n = 12, f = (u) => yb + alto * (1 - Math.pow(Math.abs(u), 1.5));
    for (let i = 0; i < n; i++) {
      const u0 = -1 + 2 * i / n, u1 = -1 + 2 * (i + 1) / n;
      const x0 = a + (b - a) * i / n, x1 = a + (b - a) * (i + 1) / n;
      const y0 = f(u0), y1 = f(u1);
      cuad([x0, y0, -1.45], [x1, y1, -1.45], [x1, y1 + 0.15, 0.02], [x0, y0 + 0.15, 0.02], 'liso', i % 2 ? LONA : 0xe2dfd2);
      cuad([x0, y0 - 0.07, -1.45], [x1, y1 - 0.07, -1.45], [x1, y1, -1.45], [x0, y0, -1.45], 'liso', 0xc9c5b8);
    }
    const m = (a + b) / 2;
    caja(m - 0.04, m + 0.04, yb + alto - 0.07, yb + alto + 0.02, -1.42, 0.1, 'metal', 0xd8d8d4);
    for (const x of [a + 0.3, b - 0.38]) caja(x, x + 0.08, yb + 0.05, yb + 0.2, -1.3, 0, 'metal', 0xd8d8d4);
  };
  toldo(X + 0.05, X + 6.1, 2.25, 0.75);
  toldo(X + 15.5, X + 23.0, 2.55, 1.15);

  // small information signs on the pilasters
  for (const l of [5.95, 22.05]) {
    caja(X + l, X + l + 0.7, 1.35, 2.15, -0.21, -0.14, 'liso', 0x1f6fb5);
    for (let i = 0; i < 3; i++) pano('frente', X + l + 0.1, X + l + 0.6, 1.5 + i * 0.2, 1.57 + i * 0.2, -0.23, 'liso', 0xe6eef4);
  }
  caja(X + 9.8, X + 10.15, 2.1, 2.45, -0.2, -0.14, 'liso', 0xe0c02c);

  // ---------- Front hall roof (runs into the rear hall) ----------
  for (let i = 0; i < 4; i++) {
    const a = perfil[i], b = perfil[i + 1];
    const xa = X + a[0], xb = X + b[0];
    cuad([xa, a[1], -0.05], [xb, b[1], -0.05], [xb, b[1], 54.1], [i === 0 ? 25.2 : xa, a[1], 54.1], 'metal', i === 1 || i === 2 ? 0xdcdacb : TEJA);
    if (i === 1 || i === 2) {
      cuad([xa, a[1], 54.1], [xb, b[1], 54.1], [xb, b[1], 68.2], [xa, a[1], 68.2], 'metal', 0xdcdacb);
    } else {
      cuad([i === 0 ? 25.2 : xa, a[1], 54.1], [xb, b[1], 54.1], [xb, b[1], 67], [i === 0 ? 25.2 : xa, a[1], 67], 'metal', TEJA);
    }
  }
  // sheet seams on the raised ridge
  for (let k = 1; k < 27; k++) {
    const z = k * 2;
    cuad([X + 17.3, 13.62, z], [X + 20.1, 11.22, z], [X + 20.1, 11.22, z + 0.08], [X + 17.3, 13.62, z + 0.08], 'metal', 0xb4b2a4);
    cuad([X + 14.9, 11.22, z], [X + 17.3, 13.62, z], [X + 17.3, 13.62, z + 0.08], [X + 14.9, 11.22, z + 0.08], 'metal', 0xb4b2a4);
  }

  // ---------- Right side of the front hall ----------
  juntas('der', 0, 1.25, 0, 5.55, 59.71, 3);
  caja(59.3, 59.62, 2.5, 5.6, 1.25, 54, 'liso', BLANCO);
  caja(58.8, 59.55, 0, 0.4, 1.25, 54, 'liso', NEGRO);
  caja(59.3, 59.68, 2.35, 2.62, 1.25, 54, 'metal', 0xb0b2b2);
  const nb = 12, paso = (54 - 1.25) / nb;
  for (let i = 0; i < nb; i++) {
    const z0 = 1.25 + i * paso, z1 = z0 + paso;
    caja(58.8, 59.6, 0, 2.5, z1 - 0.4, z1, 'liso', NEGRO);
    juntas('der', z1 - 0.4, z1, 0, 2.35, 59.62, 1);
    ventana('der', z0 + 0.03, z1 - 0.43, 0.4, 2.42, 58.95, { vidrio: VID, marco: 0x5b5e60, nx: 3 });
    pano('der', z1 - 0.02, z1, 2.62, 5.6, 59.64, 'liso', 0xc3c2be);
  }
  // blue ventilation louvres
  pano('der', 0.7, 54, 5.6, 7.2, 59.43, 'liso', 0x1c4f7c);
  for (let k = 0; k < 8; k++) caja(59.4, 59.6, 5.62 + k * 0.2, 5.71 + k * 0.2, 0.7, 54, 'metal', AZUL);
  for (let i = 0; i <= nb; i++) {
    const z = Math.min(53.85, 0.75 + i * 4.42);
    caja(59.4, 59.65, 5.6, 7.2, z, z + 0.14, 'metal', AZUL2);
  }
  // white fascia with the second sign
  caja(59.3, 59.67, 7.2, 8.7, 0.1, 54, 'liso', 0xe2e1dc);
  aviso('der', 0.8, 17.5, 7.3, 8.6, 59.69, 'SAN ANDRESITO NORTE', { fondo: 0xe2e1dc, tinta: 0x26397c });

  // ---------- REAR TRANSVERSE HALL ----------
  caja(0.1, 63.15, 0, 8.5, 54.1, 82.3, 'liso', BLANCO);
  caja(0.1, 25.25, 0, 8.5, 52.2, 54.15, 'liso', BLANCO);
  techo(0.1, 25.25, 52.2, 54.15, 8.52, 'metal', TEJA);
  const pz = [[54.1, 8.5], [66.0, 11.2], [68.2, 13.5], [70.4, 11.2], [82.4, 8.5]];
  for (let i = 0; i < 4; i++) {
    const a = pz[i], b = pz[i + 1];
    cuad([0.1, a[1], a[0]], [63.45, a[1], a[0]], [63.45, b[1], b[0]], [0.1, b[1], b[0]], 'metal', i === 1 || i === 2 ? 0xdcdacb : TEJA);
    for (const x of [0.12, 63.42]) {
      cuad([x, 8.4, a[0]], [x, 8.4, b[0]], [x, b[1], b[0]], [x, a[1], a[0]], 'metal', 0xdfe3dd);
    }
  }
  // right gable end: white wall, blue band, shopfronts
  caja(63.1, 63.4, 2.5, 5.6, 54.1, 82.3, 'liso', BLANCO);
  caja(63.1, 63.44, 5.6, 7.2, 54.1, 82.3, 'metal', AZUL);
  caja(63.1, 63.42, 7.2, 8.5, 54.1, 82.3, 'liso', 0xe2e1dc);
  for (let k = 0; k < 7; k++) pano('der', 54.1, 82.3, 5.72 + k * 0.2, 5.78 + k * 0.2, 63.46, 'metal', 0x1c5f94);
  caja(63.1, 63.46, 2.35, 2.62, 54.1, 82.3, 'metal', 0xb0b2b2);
  for (let i = 0; i < 6; i++) {
    const z0 = 54.1 + i * 4.7, z1 = z0 + 4.7;
    caja(63.1, 63.4, 0, 2.5, z0, z0 + 0.45, 'liso', NEGRO);
    ventana('der', z0 + 0.5, z1 - 0.05, 0.3, 2.35, 63.17, { vidrio: VID, marco: 0x5b5e60, nx: 3 });
  }
  caja(63.1, 63.4, 0, 2.5, 81.95, 82.3, 'liso', NEGRO);
  // short return wall facing the main street
  pano('frente', 59.7, 63.4, 5.6, 7.2, 54.06, 'metal', AZUL);
  ventana('frente', 60.1, 63.0, 0.3, 2.4, 54.09, { vidrio: VID, marco: 0x5b5e60, nx: 3, saliente: 0.04 });

  // ---------- Inferred left, inner and rear elevations ----------
  pano('izq', 52.2, 82.3, 5.6, 7.2, 0.06, 'metal', AZUL);
  pano('frente', 0.1, 24.9, 5.6, 7.2, 52.16, 'metal', AZUL);
  pano('fondo', 0.1, 63.15, 5.6, 7.2, 82.34, 'metal', AZUL);
  for (let i = 0; i < 10; i++) {
    const x = 0.4 + i * 6.25;
    caja(x, x + 0.5, 0, 5.6, 82.25, 82.42, 'liso', 0xc4c3bf);
    if (i % 3 === 1) {
      pano('fondo', x + 1.2, x + 5.2, 0, 3.4, 82.33, 'metal', 0x7d8184);
      for (let k = 1; k < 9; k++) pano('fondo', x + 1.2, x + 5.2, k * 0.38, k * 0.38 + 0.03, 82.35, 'metal', 0x5f6366);
    } else {
      ventana('fondo', x + 1.7, x + 4.7, 3.6, 4.6, 82.32, { vidrio: VID, marco: 0x6d7073, nx: 3 });
    }
  }
}
