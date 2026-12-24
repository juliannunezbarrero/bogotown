export const medidas = { ancho: 28.9, fondo: 10.1, alto: 8.1 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xf1f1ee, ESTUCO = 0xebe9e4, AZUL = 0x2f55c0, CAFE = 0xa8674a, CAFE2 = 0x8f5239;
  const MARCO = 0x5c5a52, VERDE = 0x3f8a50, VERDE2 = 0x25a548, TUBO = 0xd5d2cc, NEGRO = 0x1c2421;
  const V1 = 14.8, V2 = 24.6, XR = 28.75, ZB = 9.8, F = -0.35, ZF = 10.03;

  // ---------- massing ----------
  // ground floor, set back under the upper storey
  caja(0.75, 1.4, 0, 2.5, 0.5, 7.6, 'liso', BLANCO);
  caja(1.3, V1, 0, 2.5, 0.5, ZB, 'liso', BLANCO);
  caja(V1, XR, 0, 2.5, 0.5, ZB, 'concreto', 0xd9cfc4);
  // floor bands
  caja(0.15, 1.3, 2.45, 2.85, -0.12, 7.8, 'liso', AZUL);
  caja(1.3, V1, 2.45, 2.85, -0.12, ZB + 0.08, 'liso', AZUL);
  caja(V1, XR, 2.45, 2.85, -0.12, ZB + 0.08, 'liso', CAFE);
  cuad([0.15, 2.45, -0.12], [XR, 2.45, -0.12], [XR, 2.45, 0.5], [0.15, 2.45, 0.5], 'liso', 0xcfccc6);
  cuad([0.15, 2.45, 0.5], [0.75, 2.45, 0.5], [0.75, 2.45, 7.8], [0.15, 2.45, 7.8], 'liso', 0xcfccc6);
  // upper storey
  caja(0.3, 1.3, 2.85, 5.2, 0, 7.7, 'liso', BLANCO);
  caja(1.3, V1, 2.85, 5.2, 0, ZB, 'liso', BLANCO);
  caja(V1, XR, 2.85, 5.2, 0, ZB, 'concreto', ESTUCO);

  // ---------- roof profile: large blue gable, brown gable, half gable ----------
  const P = [[0, 5.75], [7.4, 8.0], [V1, 6.05], [19.7, 7.55], [V2, 6.1], [XR, 7.35]];
  const yAt = (x) => {
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[i], b = P[i + 1];
      if (x <= b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
    }
    return P[P.length - 1][1];
  };
  const muro = (xa, xb, z, mat, col) =>
    cuad([xa, 5.2, z], [xb, 5.2, z], [xb, yAt(xb) - 0.03, z], [xa, yAt(xa) - 0.03, z], mat, col);
  const faldon = (xa, xb, z0, z1, col) =>
    cuad([xa, yAt(xa), z0], [xb, yAt(xb), z0], [xb, yAt(xb), z1], [xa, yAt(xa), z1], 'concreto', col);
  // fascia board with soffit; zw = wall plane, ze = outer edge
  const alero = (xa, xb, zw, ze, col, col2) => {
    const s = ze < zw ? -1 : 1, h = 0.5, ya = yAt(xa), yb = yAt(xb);
    cuad([xa, ya - h, ze], [xb, yb - h, ze], [xb, yb, ze], [xa, ya, ze], 'liso', col);
    cuad([xa, ya - h, zw], [xb, yb - h, zw], [xb, yb - h, ze], [xa, ya - h, ze], 'liso', 0xc9c4ba);
    const zt = ze + s * 0.04;
    cuad([xa, ya - 0.15, zt], [xb, yb - 0.15, zt], [xb, yb + 0.02, zt], [xa, ya + 0.02, zt], 'liso', col2);
    cuad([xa, ya + 0.02, zt], [xb, yb + 0.02, zt], [xb, yb + 0.02, ze - s * 0.2], [xa, ya + 0.02, ze - s * 0.2], 'liso', col2);
    cuad([xa, ya - 0.15, zt], [xb, yb - 0.15, zt], [xb, yb - 0.15, ze], [xa, ya - 0.15, ze], 'liso', col2);
  };

  // gable walls, front and back
  const tramos = [[0.3, 7.4], [7.4, V1], [V1, 19.7], [19.7, V2], [V2, XR]];
  tramos.forEach((t, i) => {
    const az = i < 2;
    const mat = az ? 'liso' : 'concreto', col = az ? BLANCO : ESTUCO;
    muro(t[0], t[1], 0, mat, col);
    muro(i === 0 ? 1.3 : t[0], t[1], ZB, mat, col);
    const xa = i === 0 ? 0 : t[0];
    const c1 = az ? AZUL : CAFE, c2 = az ? 0x4a74dc : CAFE2;
    alero(xa, t[1], 0, F, c1, c2);
    alero(i === 0 ? 1.1 : xa, t[1], ZB, ZF, c1, c2);
  });
  muro(0.3, 1.3, 7.7, 'liso', BLANCO);
  // side walls up to the roof
  pano('izq', 0, 7.7, 5.2, yAt(0.3) - 0.03, 0.3, 'liso', BLANCO);
  pano('izq', 7.7, ZB, 5.2, yAt(1.3) - 0.03, 1.3, 'liso', BLANCO);
  pano('der', 0, ZB, 5.2, yAt(XR) - 0.03, XR, 'concreto', 0xdedbd4);
  // right end of the fascia
  pano('der', F, 0, yAt(XR) - 0.5, yAt(XR), XR, 'liso', CAFE);

  // roof slopes
  const TEJA = 0x9d9a92, TEJA2 = 0x8d857c;
  faldon(0, 1.1, F, 7.95, TEJA);
  faldon(1.1, 7.4, F, ZF, TEJA);
  faldon(7.4, V1, F, ZF, TEJA);
  faldon(V1, 19.7, F, ZF, TEJA2);
  faldon(19.7, V2, F, ZF, TEJA2);
  faldon(V2, XR, F, ZF, TEJA2);
  // sheet overlaps on the roof
  [1.9, 3.7, 5.5, 9.2, 11, 12.8, 16.4, 18, 21.3, 22.9, 26, 27.4].forEach((x) => {
    const c = x < V1 ? 0x83817a : 0x756e66;
    cuad([x, yAt(x) + 0.02, F + 0.25], [x + 0.08, yAt(x + 0.08) + 0.02, F + 0.25],
         [x + 0.08, yAt(x + 0.08) + 0.02, ZF - 0.25], [x, yAt(x) + 0.02, ZF - 0.25], 'concreto', c);
  });
  // ridge caps
  [[7.4, 0x8a8881], [19.7, 0x7b736a]].forEach(([x, c]) => {
    [-1, 1].forEach((s) => cuad([x, yAt(x) + 0.05, F], [x + s * 0.25, yAt(x + s * 0.25) + 0.03, F],
      [x + s * 0.25, yAt(x + s * 0.25) + 0.03, ZF], [x, yAt(x) + 0.05, ZF], 'concreto', c));
  });
  // valley gutters
  caja(V1 - 0.12, V1 + 0.12, 5.95, 6.1, F, ZF, 'metal', 0x8c8c88);
  caja(V2 - 0.12, V2 + 0.12, 6.0, 6.15, F, ZF, 'metal', 0x7d736a);
  // left eave
  caja(0, 0.08, 5.4, 5.77, F, 7.95, 'liso', AZUL);
  cuad([0.08, 5.42, F], [0.3, 5.42, F], [0.3, 5.42, 7.95], [0.08, 5.42, 7.95], 'liso', 0xd5d8e0);
  // projecting fascia end at the second valley
  caja(24.2, 24.62, 5.55, 6.13, -0.45, 0, 'liso', CAFE);

  // ---------- helpers for openings ----------
  const rombos = (a0, a1, y0, y1, z, nx, ny, col) => {
    const w = 0.012;
    rejilla(a0, a1, y0, y1, nx, ny, (x0, x1, b0, b1) => {
      cuad([x0 - w, b0, z], [x0 + w, b0, z], [x1 + w, b1, z], [x1 - w, b1, z], 'metal', col);
      cuad([x1 - w, b0, z], [x1 + w, b0, z], [x0 + w, b1, z], [x0 - w, b1, z], 'metal', col);
    }, { margenX: 0, margenY: 0 });
  };
  const barras = (a0, a1, y0, y1, z, n, col) => {
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano('frente', x - 0.015, x + 0.015, y0, y1, z, 'metal', col);
    }
    [0.05, 0.5, 0.95].forEach((t) => {
      const y = y0 + (y1 - y0) * t;
      pano('frente', a0, a1, y - 0.015, y + 0.015, z, 'metal', col);
    });
  };
  const alfeizar = (a0, a1, y, z, col) => caja(a0 - 0.12, a1 + 0.12, y - 0.13, y, z - 0.14, z + 0.02, 'concreto', col);

  // ---------- upper windows, brown houses ----------
  // wide four-light window on the left
  ventana('frente', 15.8, 18.2, 3.9, 5.55, 0, { vidrio: 0x77828a, marco: MARCO, nx: 4, ny: 1 });
  caja(15.8, 16.4, 5.1, 5.15, -0.06, 0, 'metal', MARCO);
  caja(17.6, 18.2, 5.1, 5.15, -0.06, 0, 'metal', MARCO);
  rombos(15.87, 18.13, 3.97, 5.1, -0.075, 9, 3, 0xb9b8b0);
  alfeizar(15.8, 18.2, 3.9, 0, 0x7d776c);
  // curtained windows with one narrow light
  [[21.65, 23.65, 3.95, 5.6], [25.55, 27.4, 3.95, 5.6]].forEach(([a, b, y0, y1]) => {
    const m = a + (b - a) * 0.3;
    ventana('frente', a, b, y0, y1, 0, { vidrio: 0xa9b7c4, marco: MARCO });
    caja(m - 0.035, m + 0.035, y0, y1, -0.06, 0, 'metal', MARCO);
    caja(a, m, y1 - 0.38, y1 - 0.32, -0.06, 0, 'metal', MARCO);
    rombos(a + 0.07, b - 0.07, y0 + 0.07, y1 - 0.12, -0.075, 7, 4, 0x55554f);
    alfeizar(a, b, y0, 0, 0x7d6f62);
  });

  // ---------- upper windows, blue house ----------
  [[0.95, 3.0], [11.45, 13.8]].forEach(([a, b], i) => {
    ventana('frente', a, b, 3.85, 5.4, 0, { vidrio: 0x6d7a80, marco: 0x77787a, nx: 4, ny: 1 });
    if (i === 1) pano('frente', a + 0.07, b - 0.07, 3.92, 4.45, -0.03, 'liso', 0x59c4c6);
    barras(a + 0.07, b - 0.07, 3.92, 5.33, -0.09, 12, 0xe4e4de);
    alfeizar(a, b, 3.85, 0, AZUL);
  });
  // conduits on the blue front
  caja(5.6, 5.64, 2.85, 5.6, -0.04, 0, 'metal', 0xb9b9b6);
  caja(9.3, 9.36, 2.85, 5.5, -0.05, 0, 'metal', 0x9c9c99);

  // ---------- ground floor, blue house ----------
  ventana('frente', 1.9, 5.0, 0.75, 2.3, 0.5, { vidrio: 0x7c868a, marco: 0xe8e8e4, nx: 4, ny: 1 });
  barras(2.0, 4.9, 0.82, 2.25, 0.4, 18, 0xf0f0ec);
  alfeizar(1.9, 5.0, 0.75, 0.5, AZUL);
  caja(1.0, 1.55, 0.7, 2.35, 0.46, 0.5, 'liso', 0xe6df4c);
  caja(5.4, 6.9, 0.95, 2.2, 0.45, 0.5, 'liso', 0xf7f7f4);
  rejilla(5.5, 6.8, 1.05, 2.1, 4, 3, (a, b, c, d) =>
    pano('frente', a, b, c, d, 0.44, 'liso', 0x9aa0a0), { margenX: 0.06, margenY: 0.06 });
  caja(7.3, 8.3, 0.6, 2.35, 0.46, 0.5, 'liso', 0xe6df4c);
  // glazed entrance
  ventana('frente', 8.9, 10.1, 0.05, 2.35, 0.5, { vidrio: 0x5f7076, marco: 0xe8e8e4, nx: 2, ny: 1 });
  caja(8.8, 10.2, 0, 0.1, 0.2, 0.5, 'concreto', 0xa9a49b);
  ventana('frente', 10.9, 13.9, 0.7, 2.3, 0.5, { vidrio: 0x7c868a, marco: 0xf0f0ec, nx: 4, ny: 3 });
  barras(11, 13.8, 0.77, 2.25, 0.4, 14, 0xf0f0ec);
  alfeizar(10.9, 13.9, 0.7, 0.5, AZUL);
  // blue plinth
  caja(0.72, V1, 0, 0.3, 0.46, 0.52, 'liso', AZUL);

  // ---------- shop signs ----------
  const aro = (cx, cy, r, z) => {
    for (let k = 0; k < 10; k++) {
      const a = k * Math.PI / 5, b = (k + 1) * Math.PI / 5, q = r * 0.72;
      cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), z], [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
           [cx + q * Math.cos(b), cy + q * Math.sin(b), z], [cx + q * Math.cos(a), cy + q * Math.sin(a), z], 'liso', 0x8ccf3c);
    }
  };
  caja(0.35, 4.3, 2.87, 3.7, -0.12, 0, 'liso', NEGRO);
  aviso('frente', 1.75, 4.2, 3.12, 3.65, -0.135, 'BIKE CLUB', { fondo: NEGRO, tinta: 0xffffff });
  aro(0.8, 3.36, 0.19, -0.135);
  aro(1.3, 3.36, 0.19, -0.135);
  cuad([0.8, 3.36, -0.137], [0.84, 3.34, -0.137], [1.02, 3.58, -0.137], [0.98, 3.6, -0.137], 'liso', 0x8ccf3c);
  cuad([1.3, 3.36, -0.137], [1.26, 3.34, -0.137], [1.1, 3.58, -0.137], [1.14, 3.6, -0.137], 'liso', 0x8ccf3c);
  pano('frente', 0.4, 4.25, 2.9, 3.06, -0.135, 'liso', 0xb9d84a);
  // small warning-type panel beside the sign
  caja(4.4, 5.2, 2.87, 3.65, -0.06, 0, 'liso', 0xf3f1e8);
  cuad([4.5, 3.12, -0.07], [5.1, 3.12, -0.07], [4.82, 3.6, -0.07], [4.78, 3.6, -0.07], 'liso', 0xe9a52c);
  pano('frente', 4.5, 5.1, 2.93, 3.07, -0.07, 'liso', 0xe0c23a);
  // sign on the side street
  caja(0.18, 0.3, 2.87, 3.7, 0.2, 3.3, 'liso', NEGRO);
  aviso('izq', 0.3, 3.2, 3.12, 3.65, 0.165, 'BIKE CLUB', { fondo: NEGRO, tinta: 0xffffff });
  pano('izq', 0.25, 3.25, 2.9, 3.06, 0.165, 'liso', 0xb9d84a);

  // ---------- ground floor, brown houses ----------
  caja(15.2, 16.2, 0, 2.25, 0.44, 0.5, 'liso', 0x6d3b28);
  caja(15.3, 16.1, 1.2, 2.1, 0.41, 0.45, 'liso', 0x7f4933);
  caja(15.3, 16.1, 0.15, 1.05, 0.41, 0.45, 'liso', 0x7f4933);
  caja(15.1, 16.3, 0, 0.1, 0.15, 0.5, 'concreto', 0x9c8f84);
  [[17.6, 19.1, 3], [19.75, 21.2, 3], [22.6, 24.2, 3], [25.35, 27.5, 4]].forEach(([a, b, n]) => {
    ventana('frente', a, b, 0.85, 2.4, 0.5, { vidrio: 0x4a5054, marco: 0x4a4038, nx: n, ny: 1 });
    // curtain folds seen as pale strips
    const k = n * 3;
    for (let i = 0; i < k; i++) {
      const x = a + 0.1 + (b - a - 0.2) * (i + 0.3) / k;
      pano('frente', x, x + 0.06, 0.95, 2.32, 0.47, 'liso', 0xb5b0a6);
    }
    alfeizar(a, b, 0.85, 0.5, 0x8d6a56);
  });
  caja(V1, XR, 0, 0.35, 0.46, 0.52, 'liso', CAFE);

  // ---------- green awning ----------
  const A0 = 14.5, A1 = 19.2, ZA = -1.42, YT = 2.92, YB = 2.42;
  inclinado(A0, A1, YB, ZA, YT, -0.1, 'liso', VERDE);
  cuad([A0, YB - 0.02, ZA], [A1, YB - 0.02, ZA], [A1, YT - 0.03, -0.1], [A0, YT - 0.03, -0.1], 'liso', 0x2f6b3e);
  cuad([A0, YB - 0.22, ZA], [A1, YB - 0.22, ZA], [A1, YB, ZA], [A0, YB, ZA], 'liso', VERDE2);
  [A0, A1].forEach((x) => cuad([x, YB - 0.22, ZA], [x, YB, ZA], [x, YT, -0.1], [x, YT - 0.25, -0.1], 'liso', VERDE2));
  for (let i = 1; i < 6; i++) {
    const x = A0 + (A1 - A0) * i / 6;
    cuad([x - 0.02, YB + 0.012, ZA], [x + 0.02, YB + 0.012, ZA], [x + 0.02, YT + 0.012, -0.1], [x - 0.02, YT + 0.012, -0.1], 'liso', 0x5fa56c);
  }
  caja(A0, A1, 2.86, 2.96, -0.13, 0, 'metal', 0x8f9490);
  caja(17.15, 17.21, 0, 2.5, -1.38, -1.32, 'metal', 0x8b8f92);
  caja(A0 + 0.05, A0 + 0.11, 0, 2.45, -1.38, -1.32, 'metal', 0x8b8f92);

  // ---------- downpipes ----------
  caja(V1 - 0.06, V1 + 0.06, 0, 5.6, -0.2, -0.08, 'metal', TUBO);
  caja(V1 - 0.13, V1 + 0.13, 5.4, 5.72, -0.24, 0, 'metal', 0xbfc0be);
  caja(24.3, 24.44, 2.2, 5.6, -0.22, -0.08, 'metal', TUBO);
  caja(24.3, 24.44, 0, 2.3, -0.2, -0.08, 'metal', TUBO);
  caja(24.27, 24.47, 2.25, 2.4, -0.25, -0.06, 'metal', 0xe2dfd8);
  [3.4, 4.8].forEach((y) => {
    caja(24.27, 24.47, y, y + 0.05, -0.23, 0, 'metal', 0xb5b2ab);
    caja(V1 - 0.09, V1 + 0.09, y, y + 0.05, -0.21, 0, 'metal', 0xb5b2ab);
  });

  // ---------- satellite dish at the first valley ----------
  caja(14.55, 14.6, 6.0, 6.65, 0.1, 0.15, 'metal', 0x6f7274);
  cuad([14.25, 6.5, 0.08], [14.75, 6.4, 0.08], [14.95, 6.85, 0.22], [14.45, 6.95, 0.22], 'metal', 0xb9bcbd);
  cuad([14.55, 6.45, 0.1], [14.55, 6.5, 0.1], [14.1, 6.85, -0.25], [14.1, 6.8, -0.25], 'metal', 0x6f7274);

  // ---------- left side facade (side street) ----------
  [[1.2, 2.9], [4.6, 6.3]].forEach(([a, b]) => {
    ventana('izq', a, b, 3.85, 5.25, 0.3, { vidrio: 0x6d7a80, marco: 0xdededa, nx: 3, ny: 1 });
    caja(0.16, 0.32, 3.72, 3.85, a - 0.1, b + 0.1, 'liso', AZUL);
  });
  ventana('izq', 1.0, 2.2, 0.05, 2.3, 0.75, { vidrio: 0x5f7076, marco: 0xf0f0ec, nx: 2, ny: 3 });
  ventana('izq', 3.0, 4.6, 0.8, 2.3, 0.75, { vidrio: 0x7c868a, marco: 0xf0f0ec, nx: 4, ny: 2 });
  ventana('izq', 5.2, 6.9, 0.8, 2.3, 0.75, { vidrio: 0x7c868a, marco: 0xf0f0ec, nx: 4, ny: 2 });
  caja(0.71, 0.77, 0, 0.3, 2.3, 7.6, 'liso', AZUL);

  // ---------- back facade (inferred) ----------
  [[2.6, 4.4], [6.4, 8.2], [10.8, 12.8], [16, 17.8], [21.4, 23.2], [25.7, 27.3]].forEach(([a, b]) => {
    const az = a < V1;
    ventana('fondo', a, b, 3.9, 5.2, ZB, { vidrio: 0x74818a, marco: az ? 0xdededa : MARCO, nx: 3, ny: 1 });
    caja(a - 0.1, b + 0.1, 3.78, 3.9, ZB - 0.02, ZB + 0.12, 'concreto', az ? AZUL : 0x7d776c);
    ventana('fondo', a, b, 0.95, 2.2, ZB, { vidrio: 0x59646a, marco: az ? 0xdededa : MARCO, nx: 3, ny: 1 });
  });
  caja(9.1, 10.0, 0, 2.15, ZB - 0.02, ZB + 0.05, 'metal', 0xd2d4d4);
  caja(19.2, 20.1, 0, 2.15, ZB - 0.02, ZB + 0.05, 'liso', 0x6d3b28);
}
