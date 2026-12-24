export const medidas = { ancho: 10, fondo: 17.9, alto: 11.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x222327, MURO = 0x292a2e, OSCURO = 0x101113, CLARO = 0xc4c4bf;
  const ORO = 0xa8905a, ORO2 = 0xd0a43c, AMARILLO = 0xd9a11e, BLANCO = 0xe9e9e6;

  // line of width w in a plane parallel to the main facade
  const linea = (xa, ya, xb, yb, w, z, mat, col) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], mat, col);
  };

  // ---------- MASSING ----------
  caja(0.1, 9.9, 3.6, 11.0, 1.4, 14, 'concreto', MURO);
  caja(0.1, 0.7, 0, 3.6, 0, 14, 'concreto', 0x2b2c30);
  caja(0.7, 4.3, 0, 3.6, 3, 14, 'liso', 0x141614);
  caja(4.3, 9.9, 0, 5.0, 0, 14, 'liso', 0x1a1a1d);
  caja(0.1, 9.9, 0, 7.6, 14, 17.8, 'concreto', MURO);
  caja(0.1, 9.9, 7.6, 8.8, 14, 17.8, 'concreto', 0x303135);

  // ---------- UPPER BLACK SCREEN ----------
  caja(0, 10, 3.7, 11.6, 1.1, 1.4, 'liso', NEGRO);
  const tonos = [0x2b2c30, 0x303136, 0x28292d, 0x33353a, 0x2d2e33];
  rejilla(1.08, 8.95, 4.72, 10.6, 9, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0 + 0.015, a1 - 0.015, y0 + 0.015, y1 - 0.015, 1.085, 'liso', tonos[(i * 2 + j * 3) % 5]);
  }, { margenX: 0, margenY: 0 });
  pano('frente', 0, 10, 10.6, 10.63, 1.08, 'liso', OSCURO);
  pano('frente', 3.9, 4.13, 8.95, 9.17, 1.07, 'liso', 0x050506);
  pano('frente', 5.95, 6.2, 8.95, 9.17, 1.07, 'liso', 0x050506);
  pano('frente', 5.02, 5.2, 8.88, 9.05, 1.07, 'liso', 0x5b5d60);
  for (const x of [2.15, 8.02]) {
    pano('frente', x - 0.08, x + 0.08, 10.65, 11.58, 1.08, 'liso', 0x08080a);
    pano('frente', x - 0.03, x + 0.05, 11.25, 11.58, 1.07, 'liso', 0xb8bcc0);
  }
  pano('frente', 2.07, 2.23, 3.75, 4.68, 1.08, 'liso', 0x08080a);

  const medallon = (cx, cy) => {
    const R = 0.43, N = 12, P = [];
    for (let i = 0; i < N; i++) {
      const t = i * Math.PI * 2 / N;
      P.push([Math.cos(t), Math.sin(t)]);
    }
    const q = (i, r, z) => [cx + P[i % N][0] * r, cy + P[i % N][1] * r, z];
    for (let i = 0; i < N; i += 2)
      cuad([cx, cy, 1.075], q(i, R, 1.075), q(i + 1, R, 1.075), q(i + 2, R, 1.075), 'liso', CLARO);
    for (let i = 0; i < N; i++) {
      const a = q(i, R * 0.86, 0), b = q(i + 1, R * 0.86, 0), c = q(i + 4, R * 0.86, 0);
      linea(a[0], a[1], b[0], b[1], 0.025, 1.06, 'liso', NEGRO);
      linea(a[0], a[1], c[0], c[1], 0.022, 1.06, 'liso', NEGRO);
    }
    for (let i = 0; i < 6; i++) {
      const a = q(i * 2, R * 0.38, 0);
      linea(cx, cy, a[0], a[1], 0.022, 1.06, 'liso', NEGRO);
    }
  };
  const fila = [0.58, 1.55, 2.75, 3.68, 4.62, 5.56, 6.5, 7.44, 8.55, 9.45];
  for (const x of fila) medallon(x, 11.1);
  for (const x of fila) if (x < 4) medallon(x, 4.2);
  for (let i = 0; i < 6; i++) {
    const y = 4.72 + (i + 0.5) * 0.98;
    medallon(0.55, y);
    medallon(9.47, y);
  }

  // ---------- NEXXUS ENTRANCE ----------
  caja(0.1, 4.3, 3.4, 3.6, -0.3, 3, 'liso', 0x1b1a18);
  caja(4.1, 4.3, 0, 3.4, -0.05, 0.1, 'metal', 0x18191b);
  pano('frente', 0.7, 4.3, 0, 3.4, 2.98, 'liso', 0x0c0e0c);
  techo(0.7, 4.3, 0, 3, 0.02, 'concreto', 0x3a3a3a);
  // green walls
  caja(3.75, 4.3, 0, 3.4, 0.12, 3, 'liso', 0x2f5a22);
  caja(0.7, 0.86, 0, 3.4, 0.12, 3, 'liso', 0x2c5220);
  const verdes = [0x3f7a2a, 0x2d5c20, 0x4d8a33, 0x376b26];
  for (let j = 0; j < 17; j++) {
    for (let i = 0; i < 3; i++) {
      const x = 3.74 + i * 0.12, y = j * 0.2;
      caja(x, x + 0.11, y + 0.01, y + 0.18, 0.07 + ((i + j) % 3) * 0.015, 0.14, 'liso', verdes[(i * 3 + j) % 4]);
    }
    for (let k = 0; k < 5; k++) {
      const z = 0.2 + k * 0.54;
      caja(3.68 + ((k + j) % 3) * 0.02, 3.76, j * 0.2 + 0.01, j * 0.2 + 0.18, z, z + 0.46, 'liso', verdes[(k + j * 3) % 4]);
    }
    caja(0.7, 0.88, j * 0.2 + 0.01, j * 0.2 + 0.18, 0.08, 0.14, 'liso', verdes[(j * 3) % 4]);
  }
  // hanging foliage and warm lamps
  for (let i = 0; i < 18; i++) {
    const x = 0.88 + i * 0.158, h = 0.18 + ((i * 7) % 5) * 0.07, z = 0.35 + (i % 3) * 0.3;
    caja(x, x + 0.13, 3.4 - h, 3.42, z, z + 0.12, 'liso', i % 3 === 0 ? 0x6b4a2a : (i % 3 === 1 ? 0x3a4a22 : 0x4f3a22));
  }
  for (const x of [1.35, 2.2, 3.0]) {
    caja(x - 0.01, x + 0.01, 3.0, 3.42, 0.28, 0.3, 'metal', 0x222222);
    caja(x - 0.04, x + 0.04, 2.86, 3.02, 0.25, 0.33, 'liso', 0xffc870);
  }
  // gate
  for (let i = 0; i <= 16; i++) {
    const x = 0.72 + i * 0.21;
    caja(x - 0.012, x + 0.012, 0, 2.6, 0.0, 0.025, 'metal', 0x55585b);
  }
  for (const y of [0.08, 0.9, 1.8, 2.57])
    caja(0.7, 4.12, y, y + 0.04, -0.01, 0.035, 'metal', 0x4a4d50);

  // rock arch
  const arco = [[0.1, 3.58], [0.45, 3.82], [0.95, 4.18], [1.5, 4.54], [2.0, 4.75], [2.5, 4.82], [3.05, 4.78], [3.5, 4.6], [3.9, 4.26], [4.15, 3.9], [4.3, 3.62]];
  const rocas = [0x71665b, 0x7b6d5f, 0x6b6259, 0x80705f, 0x756a60];
  const ZA = -0.35;
  for (let i = 0; i < arco.length - 1; i++) {
    const a = arco[i], b = arco[i + 1];
    cuad([a[0], 3.38, ZA], [b[0], 3.38, ZA], [b[0], b[1], ZA], [a[0], a[1], ZA], 'concreto', rocas[i % 5]);
    cuad([a[0], a[1], ZA], [b[0], b[1], ZA], [b[0], b[1], 1.12], [a[0], a[1], 1.12], 'concreto', 0x5d554d);
  }
  cuad([0.1, 3.38, ZA], [4.3, 3.38, ZA], [4.3, 3.38, 0], [0.1, 3.38, 0], 'concreto', 0x4c453e);
  cuad([0.1, 3.38, ZA], [0.1, 3.58, ZA], [0.1, 3.58, 1.12], [0.1, 3.38, 1.12], 'concreto', 0x5d554d);
  cuad([4.3, 3.38, ZA], [4.3, 3.62, ZA], [4.3, 3.62, 1.12], [4.3, 3.38, 1.12], 'concreto', 0x5d554d);
  const vetas = [
    [0.4, 3.5, 1.1, 3.9], [1.1, 3.9, 1.7, 4.45], [0.8, 3.45, 1.6, 3.75], [1.6, 3.75, 2.1, 3.7],
    [1.2, 4.2, 1.9, 4.6], [2.1, 3.7, 3.0, 3.5], [3.1, 3.9, 3.75, 3.6], [3.0, 4.6, 3.6, 4.2],
    [3.6, 4.2, 4.1, 3.6], [2.2, 4.65, 3.0, 4.68], [3.2, 4.35, 3.9, 3.9]
  ];
  vetas.forEach((v, i) => linea(v[0], v[1], v[2], v[3], 0.035, ZA - 0.012, 'liso', i % 3 === 0 ? 0xa58e73 : (i % 3 === 1 ? 0x453d37 : 0x94785a)));

  // NEXXUS logo
  caja(1.7, 3.1, 3.93, 4.37, -0.44, -0.34, 'liso', BLANCO);
  caja(2.2, 2.68, 3.76, 4.56, -0.45, -0.34, 'liso', BLANCO);
  aviso('frente', 1.75, 3.05, 3.97, 4.33, -0.465, 'NEXXUS', { fondo: BLANCO, tinta: 0x25221f });
  for (const d of [0, 0.12]) {
    linea(2.27 + d, 4.33, 2.36 + d, 4.52, 0.025, -0.47, 'liso', 0x25221f);
    linea(2.27 + d, 3.97, 2.36 + d, 3.8, 0.025, -0.47, 'liso', 0x25221f);
  }

  // ---------- LA SUCURSAL DEL CIELO ----------
  caja(4.3, 9.9, 3.3, 5.0, -0.2, 0, 'liso', 0x151518);
  for (let j = 0; j < 9; j++) for (let i = 0; i < 17; i++) {
    const x = 4.4 + i * 0.32 + ((j * 5) % 4) * 0.05, y = 3.4 + j * 0.17;
    if (x > 9.6 || (x > 6.85 && y < 4.75)) continue;
    const k = (i * 7 + j * 3) % 5;
    linea(x, y, x + 0.1 + k * 0.025, y + 0.06 + ((i + j) % 3) * 0.035, 0.014, -0.212, 'liso', k < 2 ? 0x8c8d92 : 0x4c4d53);
  }
  caja(6.4, 9.9, 5.0, 5.16, -0.75, 0.3, 'liso', 0xa39270);
  caja(4.3, 9.9, 3.22, 3.31, -0.45, 0, 'metal', 0xaaa8a2);

  const nube = (cx, y, w, h, z, g, col) => {
    const p = [[-0.44, 0], [-0.5, 0.18], [-0.49, 0.4], [-0.42, 0.53], [-0.3, 0.52], [-0.27, 0.76], [-0.17, 0.95], [-0.04, 1], [0.08, 0.92], [0.14, 0.72], [0.24, 0.8], [0.34, 0.7], [0.37, 0.5], [0.46, 0.44], [0.5, 0.2], [0.44, 0]];
    for (let i = 0; i < p.length - 1; i++)
      linea(cx + p[i][0] * w, y + p[i][1] * h, cx + p[i + 1][0] * w, y + p[i + 1][1] * h, g, z, 'liso', col);
  };
  caja(7.2, 9.5, 3.62, 4.12, -0.28, -0.19, 'liso', 0x1b1b1e);
  aviso('frente', 7.2, 9.5, 3.62, 4.12, -0.295, 'SUCURSAL del CIELO', { fondo: 0x1b1b1e, tinta: 0xf2f2f0 });
  aviso('frente', 7.22, 7.6, 4.14, 4.34, -0.225, 'LA', { fondo: 0x151518, tinta: 0xf2f2f0 });
  nube(8.35, 3.56, 2.7, 1.1, -0.24, 0.075, 0xf0f0ee);

  // shopfront
  const VID = 0x1b1c26;
  ventana('frente', 4.55, 6.95, 0.5, 2.72, 0, { vidrio: VID, marco: 0x202022, nx: 2, ny: 1 });
  ventana('frente', 4.55, 6.95, 2.74, 3.2, 0, { vidrio: VID, marco: 0x202022, nx: 4 });
  ventana('frente', 7.1, 8.45, 0.05, 3.2, 0, { vidrio: 0x171722, marco: 0x111113, nx: 4, ny: 6 });
  ventana('frente', 8.6, 9.8, 0.5, 2.72, 0, { vidrio: VID, marco: 0x202022 });
  ventana('frente', 8.6, 9.8, 2.74, 3.2, 0, { vidrio: VID, marco: 0x202022, nx: 2 });
  for (const x of [4.4, 6.95, 8.45, 9.78])
    caja(x, x + 0.12, 0, 3.25, -0.12, 0.02, 'metal', ORO);
  caja(7.75, 7.79, 1.0, 1.5, -0.12, 0, 'metal', 0xb0b0b0);
  const corazon = (x) => {
    linea(x, 2.8, x - 0.16, 2.97, 0.02, -0.075, 'liso', 0xb9a98a);
    linea(x - 0.16, 2.97, x - 0.08, 3.09, 0.02, -0.075, 'liso', 0xb9a98a);
    linea(x - 0.08, 3.09, x, 3.01, 0.02, -0.075, 'liso', 0xb9a98a);
    linea(x, 3.01, x + 0.08, 3.09, 0.02, -0.075, 'liso', 0xb9a98a);
    linea(x + 0.08, 3.09, x + 0.16, 2.97, 0.02, -0.075, 'liso', 0xb9a98a);
    linea(x + 0.16, 2.97, x, 2.8, 0.02, -0.075, 'liso', 0xb9a98a);
  };
  for (const x of [4.87, 5.45, 6.05, 6.63, 8.92, 9.48]) corazon(x);
  aviso('frente', 4.8, 6.7, 1.82, 2.14, -0.075, 'SUCURSAL del CIELO', { fondo: VID, tinta: ORO2 });
  aviso('frente', 6.0, 6.6, 1.64, 1.79, -0.075, 'BOGOTA', { fondo: VID, tinta: ORO2 });
  nube(5.75, 1.76, 2.05, 0.75, -0.085, 0.025, ORO2);
  aviso('frente', 8.72, 9.7, 1.85, 2.08, -0.075, 'SUCURSAL del CIELO', { fondo: VID, tinta: ORO2 });
  nube(9.2, 1.8, 1.05, 0.5, -0.085, 0.02, ORO2);

  // marble planters built against the shopfront
  const jardinera = (x0, x1) => {
    caja(x0, x1, 0, 0.62, -0.62, 0, 'liso', 0xdedcd7);
    techo(x0 + 0.05, x1 - 0.05, -0.57, -0.13, 0.63, 'liso', 0x3a2e24);
    const w = x1 - x0;
    cuad([x0 + w * 0.22, 0.12, -0.632], [x0 + w * 0.5, 0.05, -0.632], [x0 + w * 0.72, 0.5, -0.632], [x0 + w * 0.42, 0.42, -0.632], 'liso', 0x29251f);
    cuad([x0 + w * 0.7, 0.04, -0.632], [x0 + w * 0.95, 0.04, -0.632], [x0 + w * 0.97, 0.3, -0.632], [x0 + w * 0.82, 0.4, -0.632], 'liso', 0x2b2823);
    linea(x0 + w * 0.05, 0.55, x0 + w * 0.25, 0.08, 0.025, -0.635, 'liso', 0xb08a45);
    linea(x0 + w * 0.3, 0.2, x0 + w * 0.62, 0.4, 0.03, -0.64, 'liso', 0xb08a45);
    linea(x0 + w * 0.66, 0.58, x0 + w * 0.9, 0.2, 0.02, -0.64, 'liso', 0x77736c);
    const n = Math.floor(w / 0.085);
    for (let i = 0; i < n; i++) {
      const x = x0 + 0.1 + i * (w - 0.2) / n, h = 0.45 + ((i * 7) % 6) * 0.09;
      const d = (((i * 5) % 7) - 3) * 0.045, z = -0.5 + ((i * 3) % 4) * 0.09;
      const tx = Math.max(x0, Math.min(x1, x + d));
      cuad([x - 0.03, 0.6, z], [x + 0.04, 0.6, z], [tx + 0.035, 0.62 + h * 0.65, z], [tx, 0.62 + h, z], 'liso', [0x5f7a45, 0x8c9a58, 0x486638][i % 3]);
    }
  };
  jardinera(4.55, 6.95);
  jardinera(8.6, 9.88);

  // ---------- LEFT SIDE (parking lot) ----------
  pano('izq', 5.2, 13.95, 9.55, 10.95, 0.085, 'liso', 0x383a3f);
  for (const z of [7.4, 9.6, 11.8]) pano('izq', z - 0.015, z + 0.015, 9.55, 10.95, 0.075, 'liso', OSCURO);
  aviso('izq', 5.7, 12.7, 9.8, 10.75, 0.06, 'N E X X U S', { fondo: 0x383a3f, tinta: 0xd9b45a });
  'ROOFTOP'.split('').forEach((c, i) => {
    aviso('izq', 13.2, 13.45, 10.68 - i * 0.165, 10.84 - i * 0.165, 0.06, c, { fondo: 0x383a3f, tinta: AMARILLO });
  });
  for (let i = 0; i < 13; i++)
    pano('izq', 1.45, i < 8 ? 17.8 : 13.98, 3.7 + i * 0.45, 3.72 + i * 0.45, 0.09, 'liso', 0x1d1e21);
  caja(0.03, 0.1, 6.3, 6.6, 12.6, 12.9, 'metal', 0x8a8c8e);
  pano('izq', 9.5, 17.75, 0, 3.0, 0.085, 'ladrillo', AMARILLO);
  pano('izq', 0.05, 9.5, 0.35, 0.8, 0.085, 'liso', AMARILLO);
  ventana('izq', 14.6, 17.1, 0.9, 2.7, 0.08, { vidrio: 0x7d868a, marco: 0x2a2b2d, nx: 4, ny: 3, saliente: 0.04 });

  // ---------- REAR TERRACE ROOM ----------
  ventana('izq', 14.3, 17.5, 7.75, 8.75, 0.1, { vidrio: 0x23282c, marco: 0x17181a, nx: 3 });
  for (const x of [0.1, 9.9])
    cuad([x, 8.8, 14], [x, 8.8, 17.8], [x, 8.85, 17.8], [x, 9.45, 14], 'liso', 0x8d7d60);
  inclinado(0, 10, 9.46, 14, 8.86, 17.88, 'metal', 0xa39678);
  caja(0, 10, 8.76, 8.87, 17.78, 17.88, 'metal', 0x8a7d62);
  rejilla(0.5, 9.5, 7.75, 8.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.1, a1 - 0.1, y0, y1, 17.8, { vidrio: 0x23282c, marco: 0x17181a, nx: 2 });
  });
  rejilla(0.9, 9.1, 4.4, 5.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.6, a1 - 0.6, y0, y1, 17.8, { vidrio: 0x2a3034, marco: 0x17181a, nx: 2 });
  });
  caja(4.4, 5.5, 0, 2.2, 17.78, 17.85, 'metal', 0x3a3c3f);

  // ---------- RIGHT SIDE: blank party wall ----------
  for (let i = 0; i < 6; i++)
    pano('der', 1.45, 13.98, 5.5 + i * 0.9, 5.52 + i * 0.9, 9.91, 'liso', 0x1d1e21);

  // ---------- ROOF ----------
  techo(0.1, 9.9, 1.4, 14, 11.01, 'metal', 0x55585a);
  for (let i = 0; i < 24; i++) {
    const x = 0.35 + i * 0.4;
    caja(x, x + 0.06, 11.0, 11.06, 1.4, 13.9, 'metal', 0x66696b);
  }
  caja(0.02, 0.2, 10.96, 11.1, 1.4, 14.05, 'metal', 0x3c4340);
  caja(9.8, 9.98, 10.96, 11.1, 1.4, 14.05, 'metal', 0x3c4340);
  caja(0.02, 9.98, 10.96, 11.1, 13.88, 14.05, 'metal', 0x3c4340);
  caja(1.0, 4.4, 11.0, 11.28, 7.5, 11.5, 'metal', 0x2d302f);
  caja(6.6, 7.6, 11.0, 11.5, 9.5, 10.5, 'metal', 0x7c7f80);
  // struts holding the facade screen
  for (const x of [1.2, 3.7, 6.2, 8.7])
    cuad([x, 11.0, 2.3], [x + 0.08, 11.0, 2.3], [x + 0.08, 11.5, 1.4], [x, 11.5, 1.4], 'metal', 0x3a3c3e);
}
