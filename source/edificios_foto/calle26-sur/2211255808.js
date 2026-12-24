export const medidas = { ancho: 42.8, fondo: 10, alto: 4.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 42.8, X0 = 0.08, X1 = 42.72, ZB = 9.88;
  const H = 2.6, ZR = 5, YR = 3.9;

  // ---------- low shed volume ----------
  caja(X0, X1, 0, H, 0, ZB, 'liso', 0x8b8579);

  // gable ends
  for (const x of [X0, X1]) {
    cuad([x, H, 0], [x, H, ZB], [x, YR - 0.03, ZR + 0.02], [x, YR - 0.03, ZR - 0.02], 'metal', 0x857c70);
  }

  // ---------- patched corrugated sheets, front ----------
  const tonos = [0x9a9488, 0x8a8478, 0xa39b8a, 0x7d786e, 0x958b78, 0xaaa496, 0x86796a];
  const n = 18, w = (X1 - X0) / n;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < 3; j++) {
      pano('frente', X0 + i * w, X0 + (i + 1) * w, j * 0.72, (j + 1) * 0.72, -0.012,
        'liso', tonos[(i * 3 + j * 5 + (i * j) % 4) % 7]);
    }
  }

  // painted backgrounds of the murals
  const fondo = (a, b, y0, y1, c) => pano('frente', a, b, y0, y1, -0.02, 'liso', c);
  fondo(5.2, 12.2, 0.35, 2.05, 0xaaa89f);
  fondo(12.6, 17.8, 0.3, 2.0, 0x91a19a);
  fondo(18.2, 25.0, 0.35, 2.05, 0xa89b72);
  fondo(25.3, 31.0, 0.3, 2.1, 0xb9b6ac);
  fondo(31.2, 38.2, 0.2, 2.12, 0x91473d);
  fondo(38.4, 42.4, 0.25, 2.05, 0x66605c);

  // horizontal corrugation
  for (let k = 0; k < 12; k++) {
    const y = 0.09 + k * 0.18;
    caja(X0, X1, y, y + 0.035, -0.035, 0.01, 'liso', k % 3 === 0 ? 0x6d665b : 0x8f887b);
  }
  caja(X0, X1, 0, 0.1, -0.05, 0.02, 'concreto', 0x6b665e);

  // ---------- graffiti ----------
  const G = -0.043;
  const trazo = (xa, ya, xb, yb, g, c, p) => {
    const dx = xb - xa, dy = yb - ya, L = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / L * g / 2, ny = dx / L * g / 2;
    cuad([xa + nx, ya + ny, p], [xb + nx, yb + ny, p], [xb - nx, yb - ny, p], [xa - nx, ya - ny, p], 'liso', c);
  };
  const linea = (pts, x, y, sx, sy, g, c, p) => {
    for (let i = 0; i < pts.length - 1; i++)
      trazo(x + pts[i][0] * sx, y + pts[i][1] * sy, x + pts[i + 1][0] * sx, y + pts[i + 1][1] * sy, g, c, p);
  };
  const letras = [
    [[0.9, 0.9], [0.3, 1], [0, 0.6], [0.7, 0.45], [0.9, 0.15], [0.1, 0]],
    [[0, 0], [0.15, 1], [0.6, 0.35], [0.95, 1], [0.85, 0]],
    [[0, 0.1], [0.45, 1], [0.95, 0], [0.7, 0.4], [0.2, 0.4]],
    [[0.05, 1], [0.15, 0.1], [0.75, 0], [0.95, 0.95]],
    [[0, 0], [0.1, 1], [0.85, 0.85], [0.75, 0.5], [0.15, 0.45], [0.95, 0]],
    [[0.95, 0.85], [0.35, 1], [0, 0.5], [0.3, 0], [0.95, 0.15], [0.6, 0.5]],
    [[0, 1], [0.95, 0.95], [0.5, 0.9], [0.4, 0]]
  ];
  const palabra = (a, b, y, h, m, s, c1, c2) => {
    const q = (b - a) / m;
    for (let i = 0; i < m; i++) {
      const L = letras[(i * 3 + s) % 7], dy = ((i + s) % 3) * 0.06;
      linea(L, a + i * q + 0.08, y + dy, q * 0.95, h, 0.24, c1, G);
      linea(L, a + i * q + 0.13, y + dy + 0.03, q * 0.95, h, 0.09, c2, G - 0.012);
    }
  };
  palabra(1.0, 4.8, 0.6, 1.0, 4, 1, 0x5b5a57, 0xa9a69d);
  palabra(5.4, 12.0, 0.45, 1.35, 6, 0, 0x242426, 0xd2d0c8);
  palabra(12.8, 17.6, 0.45, 1.3, 4, 3, 0x2d3b3d, 0x9fc0b8);
  palabra(18.4, 24.8, 0.5, 1.3, 5, 5, 0x3b3833, 0xc9b56c);
  palabra(31.5, 38.0, 0.4, 1.45, 5, 2, 0x2b1d1e, 0xd9b5ae);
  palabra(38.6, 42.2, 0.45, 1.3, 3, 4, 0x1e1e21, 0xc07a80);

  // black loops on pale sheets
  const aro = (cx, cy, rx, ry, g, c) => {
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
      trazo(cx + rx * Math.cos(a), cy + ry * Math.sin(a), cx + rx * Math.cos(b), cy + ry * Math.sin(b), g, c, G);
    }
  };
  aro(26.2, 1.1, 0.6, 0.65, 0.13, 0x1c1c1e);
  aro(27.5, 1.0, 0.5, 0.55, 0.13, 0x1c1c1e);
  aro(28.7, 1.6, 0.3, 0.32, 0.12, 0x1c1c1e);
  aro(29.4, 1.6, 0.3, 0.32, 0.12, 0x1c1c1e);
  aro(30.1, 1.6, 0.3, 0.32, 0.12, 0x1c1c1e);
  linea([[0, 0.2], [0.3, 0.9], [0.5, 0.1], [0.8, 0.7], [1, 0.2]], 28.3, 0.35, 2.4, 0.8, 0.12, 0x1c1c1e, G);

  // sheet joints
  for (let i = 0; i <= n; i++) {
    const x = Math.min(X1 - 0.05, X0 + i * w);
    caja(x, x + 0.05, 0, H, -0.04, 0.01, 'metal', 0x6a6257);
  }

  // Narrow, weathered translucent strip below the eave (kept discreet)
  for (let i = 0; i < n; i++) {
    const a = X0 + i * w;
    ventana('frente', a + 0.12, a + w - 0.07, 2.2, 2.52, -0.005,
      { vidrio: 0x77756c, marco: 0x7c7467, grosor: 0.035, saliente: 0.025, nx: 3, ny: 1 });
  }

  // ---------- side and rear sheet cladding ----------
  for (let k = 0; k < 13; k++) {
    const y = 0.12 + k * 0.19, c = k % 3 === 0 ? 0x6f685d : 0x979083;
    caja(0.045, X0 + 0.01, y, y + 0.04, 0, ZB, 'liso', c);
    caja(X1 - 0.01, W - 0.045, y, y + 0.04, 0, ZB, 'liso', c);
    caja(X0, X1, y, y + 0.04, ZB - 0.01, ZB + 0.035, 'liso', c);
  }
  for (let i = 0; i < 5; i++) {
    const z = i * 2.44;
    caja(0.035, X0 + 0.01, 0, H, z, z + 0.07, 'metal', 0x6a6257);
    caja(X1 - 0.01, W - 0.035, 0, H, z, z + 0.07, 'metal', 0x6a6257);
  }
  for (let i = 0; i < n; i++) {
    const x = X0 + i * w;
    caja(x, x + 0.06, 0, H, ZB - 0.01, ZB + 0.045, 'metal', 0x6a6257);
  }

  // ---------- rusty two-slope corrugated roof ----------
  const ZF = -0.28, YE = 2.58;
  const yF = z => YE + (YR - YE) * (z - ZF) / (ZR - ZF);
  const yT = z => YR - (YR - YE) * (z - ZR) / (10 - ZR);
  const oxido = [0x7d5146, 0x8a5c4e, 0x70483f, 0x946a5b, 0x805a50, 0x694740, 0x8d7064, 0x7a4b3f];
  const m = 46, rw = W / m, zm = 2.3, zt = 7.5;
  for (let i = 0; i < m; i++) {
    const a = i * rw, b = (i + 1) * rw;
    let c1 = oxido[(i * 5 + (i * i) % 7) % 8];
    let c2 = oxido[(i * 3 + 2 + (i * i) % 5) % 8];
    if (i === 1 || i === 2 || i === 3) c2 = 0xc3c1ba; // newer pale sheets at the left end
    if (i === 17 || i === 33) c1 = 0x9b8b80;
    inclinado(a, b, YE, ZF, yF(zm), zm, 'liso', c1);
    inclinado(a, b, yF(zm), zm, YR, ZR, 'liso', c2);
    cuad([a, YR, ZR], [b, YR, ZR], [b, yT(zt), zt], [a, yT(zt), zt], 'liso', c1);
    cuad([a, yT(zt), zt], [b, yT(zt), zt], [b, YE, 10], [a, YE, 10], 'liso', c2);
    // raised corrugation lines
    for (let k = 0; k < 2; k++) {
      const s = a + (k + 0.4) * rw / 2;
      inclinado(s, s + 0.07, YE + 0.025, ZF, YR + 0.025, ZR, 'liso', k ? 0x5d4039 : 0x9a7566);
    }
  }
  // sheet overlap, ridge cap and eaves
  inclinado(0, W, yF(zm) + 0.03, zm, yF(zm + 0.09) + 0.03, zm + 0.09, 'liso', 0x553a34);
  caja(0, W, YR - 0.05, YR + 0.07, ZR - 0.14, ZR + 0.14, 'metal', 0x79584c);
  caja(0, W, YE - 0.05, YE + 0.02, ZF, ZF + 0.06, 'metal', 0x65483f);
  caja(0, W, YE - 0.05, YE + 0.02, 9.92, 10, 'metal', 0x65483f);
  // soffit boards joining the eave to the wall
  caja(0, W, YE - 0.04, YE, ZF + 0.05, 0.05, 'liso', 0x5a4a41);
}
