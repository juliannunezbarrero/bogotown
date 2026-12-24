export const medidas = { ancho: 33.2, fondo: 30.8, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e7e8, W2 = 0xd6d8da, NEG = 0x1b1c1f, PIE = 0x2b2c30, COP = 0xb9a88a, GRAVA = 0xa39d92;
  const VID = 0x6a6e72, VOSC = 0x2a2d32, GRIS = 0x6d6e72;
  const S = 4.5, H = 2.55, R = 14.9, T = 15.5, BT = 14.75;

  // ---------- main volumes ----------
  caja(0, 29.6, 0, S, 6, 22, 'liso', W);
  caja(9, 29.6, 0, S, 22, 30.8, 'liso', W);
  caja(0, 30.4, S, R, 6, 22, 'liso', W);
  caja(9, 30.4, S, R, 22, 30.8, 'liso', W);
  techo(0.2, 30.2, 6, 22, R + 0.02, 'concreto', 0x9a9893);
  techo(9.2, 30.2, 22, 30.6, R + 0.02, 'concreto', 0x9a9893);

  // stepped front: x0, x1, z of the upper wall
  const sec = [
    [0, 5, 5.0], [5, 7.9, 5.0], [7.9, 12.3, 3.9], [12.3, 14.7, 3.8], [14.7, 17.7, 3.7],
    [17.7, 20.8, 3.2], [20.8, 22.9, 3.15], [22.9, 25.8, 2.9], [25.8, 27.5, 2.3], [27.5, 30.4, 2.15]
  ];
  for (const [x0, x1, z] of sec) {
    caja(x0, x1, S, R, z, 6, 'liso', W);
    caja(x0, x1, R, T, z, z + 1.2, 'liso', W);
    caja(x0, Math.min(x1, 29.6), 0, S, z + 0.9, 6, 'liso', W);
    cuad([x0, S, z], [x1, S, z], [x1, S, z + 0.95], [x0, S, z + 0.95], 'liso', W2);
  }

  // stepped right side: z0, z1, x plane
  const lat = [[10, 13.4, 30.6], [13.4, 19, 30.9], [19, 21, 30.8], [21, 30.8, 31.4]];
  for (const [z0, z1, p] of lat) {
    caja(30.4, p, S, R, z0, z1, 'liso', W);
    caja(p - 1.2, p, R, T, z0, z1, 'liso', W);
    cuad([29.55, S, z0], [p, S, z0], [p, S, z1], [29.55, S, z1], 'liso', W2);
  }
  cuad([29.55, S, 3], [30.4, S, 3], [30.4, S, 10], [29.55, S, 10], 'liso', W2);
  caja(30.2, 30.4, R, T, 3.3, 10, 'liso', W);
  // remaining parapets
  caja(0, 0.2, R, T, 6, 22, 'liso', W);
  caja(0, 9.2, R, T, 21.8, 22, 'liso', W);
  caja(9, 9.2, R, T, 22, 30.8, 'liso', W);
  caja(9.2, 30.3, R, T, 30.6, 30.8, 'liso', W);

  // ---------- dark glass bays ----------
  const paneles = (cara, a0, a1, p, n) => {
    const h = (BT - S) / 8, w = (a1 - a0) / n;
    for (let j = 0; j < 8; j++) for (let i = 0; i < n; i++) {
      pano(cara, a0 + i * w + 0.05, a0 + (i + 1) * w - 0.05, S + j * h + 0.05, S + (j + 1) * h - 0.05, p,
        'vidrio', j % 2 ? VID : VOSC);
    }
  };
  const mirador = (x0, x1, z, zw, n) => {
    caja(x0, x1, S, BT, z, zw, 'metal', NEG);
    cuad([x0, S, z], [x1, S, z], [x1, S, zw + 0.05], [x0, S, zw + 0.05], 'metal', NEG);
    caja(x0 - 0.04, x1 + 0.04, BT, BT + 0.1, z - 0.08, zw, 'metal', NEG);
    paneles('frente', x0, x1, z - 0.03, n);
    paneles('izq', z, zw, x0 - 0.03, 1);
  };
  mirador(5.05, 7.88, 4.3, 5.0, 2);
  mirador(12.3, 14.65, 3.1, 3.8, 2);
  mirador(20.85, 22.85, 2.75, 3.15, 2);
  // corner bay wrapping to the right side
  caja(27.6, 30.5, S, BT, 2.0, 2.2, 'metal', NEG);
  caja(30.38, 30.5, S, BT, 2.2, 4.6, 'metal', NEG);
  cuad([27.6, S, 2.0], [30.5, S, 2.0], [30.5, S, 2.2], [27.6, S, 2.2], 'metal', NEG);
  paneles('frente', 27.6, 30.5, 1.97, 2);
  paneles('der', 2.0, 4.6, 30.53, 2);
  // bays on the right side
  caja(30.6, 31.0, S, BT, 10, 13.4, 'metal', NEG);
  cuad([30.6, S, 10], [31, S, 10], [31, S, 13.4], [30.6, S, 13.4], 'metal', NEG);
  paneles('der', 10, 13.4, 31.03, 4);
  caja(30.8, 31.0, S, BT, 19, 21, 'metal', NEG);
  paneles('der', 19, 21, 31.03, 2);

  // ---------- upper windows ----------
  const V = { vidrio: VID, marco: NEG, nx: 2 };
  const V1 = { vidrio: 0x55595e, marco: NEG };
  const alf = (x0, x1, y, z) => caja(x0 - 0.08, x1 + 0.08, y - 0.08, y, z - 0.1, z, 'liso', W2);
  for (let k = 0; k < 4; k++) {
    const y = S + k * H, a = y + 1.0, b = y + 2.32;
    ventana('frente', 0.65, 1.4, y + 1.65, b, 5.0, V1);
    alf(0.65, 1.4, y + 1.65, 5.0);
    ventana('frente', 2.25, 3.0, a, b, 5.0, { vidrio: 0x55595e, marco: NEG, nx: 2 });
    alf(2.25, 3.0, a, 5.0);
    for (const [x0, x1, z] of [[3.45, 4.85, 5.0], [8.8, 11.5, 3.9], [15.1, 17.4, 3.7], [18.0, 20.3, 3.2], [23.3, 25.55, 2.9]]) {
      ventana('frente', x0, x1, a, b, z, V);
      alf(x0, x1, a, z);
    }
    // right side
    ventana('der', 5.8, 6.8, y + 1.25, b, 30.4, V1);
    ventana('der', 8.2, 9.5, y + 1.0, b, 30.4, V);
    ventana('der', 14.0, 16.0, a, b, 30.9, V);
    ventana('der', 16.6, 18.6, a, b, 30.9, V);
    ventana('der', 21.8, 24.0, a, b, 31.4, V);
    ventana('der', 25.0, 27.2, a, b, 31.4, V);
    ventana('der', 28.0, 30.0, a, b, 31.4, V);
    // back
    for (let i = 0; i < 6; i++) {
      const x = 10.2 + i * 3.5;
      ventana('fondo', x, x + (i % 2 ? 1.1 : 2.2), i % 2 ? y + 1.4 : a, b, 30.8, i % 2 ? V1 : V);
    }
    ventana('fondo', 1.4, 3.6, a, b, 22, V);
    ventana('fondo', 5.2, 7.4, a, b, 22, V);
    ventana('izq', 24, 26, a, b, 9, V);
    ventana('izq', 27.6, 28.7, y + 1.4, b, 9, V1);
  }

  // building name
  aviso('frente', 1.85, 4.25, 5.06, 5.36, 4.97, 'Edificio El Galeón 2', { fondo: W, tinta: 0x1a1a1a });
  aviso('frente', 2.0, 4.1, 4.74, 5.0, 4.97, 'Calle 116 No 14C-22', { fondo: W, tinta: 0x1a1a1a });

  // ---------- ground floor (recessed, raised) ----------
  const G = { vidrio: 0x5c564c, marco: NEG, nx: 2 };
  ventana('frente', 0.9, 1.8, 3.0, 4.25, 5.9, V1);
  ventana('frente', 2.1, 3.95, 2.7, 4.3, 5.9, { vidrio: 0x24262a, marco: NEG, nx: 6, ny: 2 });
  ventana('frente', 3.95, 5.1, 1.97, 4.3, 5.9, { vidrio: 0x24262a, marco: NEG, nx: 4, ny: 2 });
  for (const [x0, x1, z] of [[6.1, 7.7, 5.9], [9.4, 11.8, 4.8], [12.6, 14.4, 4.7], [15.1, 17.4, 4.6],
    [18.0, 20.3, 4.1], [21.0, 22.7, 4.05], [23.2, 25.5, 3.8], [27.3 + 0.35, 29.5, 3.05]]) {
    ventana('frente', x0, x1, 2.35, 4.2, z, G);
  }
  ventana('frente', 8.2, 8.9, 3.2, 4.2, 4.8, V1);
  ventana('der', 3.15, 5.0, 2.35, 4.2, 29.6, G);
  for (const [z0, z1] of [[7, 8.8], [10.4, 12.8], [14, 16], [16.8, 18.6], [21.8, 24], [25, 27.2], [28, 30]])
    ventana('der', z0, z1, 2.35, 4.2, 29.6, G);
  for (let i = 0; i < 5; i++) ventana('fondo', 10.5 + i * 3.8, 12.5 + i * 3.8, 2.35, 4.0, 30.8, G);

  // garage gate
  pano('frente', 0.35, 3.45, 0, 2.15, 5.87, 'metal', 0x101113);
  for (let i = 0; i < 16; i++) {
    const x = 0.38 + i * 0.196;
    caja(x, x + 0.11, 0.08, 2.1, 5.79, 5.88, 'metal', NEG);
  }
  caja(0.35, 3.45, 2.08, 2.18, 5.76, 5.9, 'metal', NEG);
  caja(0.35, 3.45, 0.02, 0.12, 5.76, 5.9, 'metal', NEG);
  pano('frente', 1.7, 2.2, 1.35, 1.65, 5.77, 'liso', 0xd3c94a);
  caja(0, 0.3, 0, 1.1, 3.0, 5.9, 'liso', PIE);

  // ---------- entrance stairs ----------
  const n = 12;
  for (let i = 0; i < n; i++) {
    const z = 0.4 + i * 4 / n;
    caja(3.9, 6.1, i * 1.95 / n, (i + 1) * 1.95 / n, z, 5.9, 'concreto', i % 2 ? GRIS : 0x77787c);
  }
  const muro = (x0, x1, h0, h1) => {
    for (const x of [x0, x1]) cuad([x, 0, 0.3], [x, 0, 4.6], [x, h1, 4.6], [x, h0, 0.3], 'liso', PIE);
    pano('frente', x0, x1, 0, h0, 0.3, 'liso', PIE);
    inclinado(x0 - 0.03, x1 + 0.03, h0 + 0.02, 0.3, h1 + 0.02, 4.6, 'liso', COP);
    caja(x0, x1, 0, h1, 4.6, 5.9, 'liso', PIE);
    techo(x0 - 0.03, x1 + 0.03, 4.6, 5.9, h1 + 0.02, 'liso', COP);
  };
  muro(3.55, 3.9, 1.0, 2.75);
  muro(6.1, 6.4, 1.6, 2.6);
  // handrail on the right wall
  cuad([6.04, 0.95, 0.5], [6.04, 1.01, 0.5], [6.04, 2.51, 4.4], [6.04, 2.45, 4.4], 'metal', 0xb4b6b8);
  cuad([6.0, 1.01, 0.5], [6.07, 1.01, 0.5], [6.07, 2.51, 4.4], [6.0, 2.51, 4.4], 'metal', 0xb4b6b8);
  for (let i = 0; i < 5; i++) {
    const z = 0.6 + i * 0.9, y = 0.98 + (z - 0.5) * 1.5 / 3.9;
    caja(6.02, 6.12, y - 0.04, y + 0.02, z, z + 0.05, 'metal', 0xb4b6b8);
  }

  // ---------- black planter terrace ----------
  const P = 1.55;
  caja(6.4, 26.7, 0, P, 0, 6, 'liso', PIE);
  techo(6.4, 26.7, 0.2, 6, P + 0.02, 'concreto', GRAVA);
  caja(26.7, 33.2, 0, P, 6, 30.8, 'liso', PIE);
  techo(29.6, 33, 6, 30.8, P + 0.02, 'concreto', GRAVA);
  caja(6.4, 27.2, P, P + 0.07, -0.04, 0.25, 'liso', COP);
  caja(32.95, 33.2, P, P + 0.07, 6, 30.8, 'liso', COP);
  pano('frente', 26.7, 27.2, 0, P, 0, 'liso', PIE);
  const N = 10, pt = (i, r) => {
    const t = i / N * Math.PI / 2;
    return [27.2 + r * Math.sin(t), 6 - r * Math.cos(t)];
  };
  for (let i = 0; i < N; i++) {
    const [ax, az] = pt(i, 6), [bx, bz] = pt(i + 1, 6), [cx, cz] = pt(i, 5.75), [dx, dz] = pt(i + 1, 5.75);
    cuad([ax, 0, az], [bx, 0, bz], [bx, P + 0.07, bz], [ax, P + 0.07, az], 'liso', PIE);
    cuad([ax, P + 0.07, az], [bx, P + 0.07, bz], [dx, P + 0.07, dz], [cx, P + 0.07, cz], 'liso', COP);
    cuad([ax, P + 0.02, az], [bx, P + 0.02, bz], [26.7, P + 0.02, bz], [26.7, P + 0.02, az], 'concreto', GRAVA);
  }
  // upper tier
  caja(7.2, 26.7, P, 1.9, 1.7, 6, 'liso', PIE);
  techo(7.4, 26.7, 1.9, 6, 1.92, 'concreto', GRAVA);
  caja(26.7, 30.8, P, 1.9, 1.7, 30.8, 'liso', PIE);
  techo(26.7, 30.6, 1.9, 30.8, 1.92, 'concreto', GRAVA);
  // cladding joints and basement vents
  for (let i = 0; i < 17; i++) pano('frente', 7.5 + i * 1.2, 7.52 + i * 1.2, 0, P, -0.01, 'liso', 0x45474c);
  pano('frente', 6.4, 27.2, 0.78, 0.8, -0.01, 'liso', 0x45474c);
  for (const [x0, x1] of [[7.9, 9.9], [12, 14.6], [18, 21.4], [23.6, 26.8]]) {
    pano('frente', x0, x1, 0.7, 1.05, -0.02, 'metal', 0x08090a);
    caja(x0, x1, 0.64, 0.7, -0.05, 0, 'liso', 0x3a3b40);
  }
  // terracotta planters
  for (const [x, z] of [[8.0, 4.2], [12.0, 4.0], [17.4, 3.6], [22.7, 3.2], [26.6, 2.6]])
    caja(x, x + 0.9, 1.9, 2.12, z, z + 0.3, 'liso', 0x9c5a41);

  // ---------- rooftop ----------
  caja(1.5, 6.8, R, 17.5, 8, 15, 'liso', W);
  caja(1.35, 6.95, 17.5, 17.6, 7.85, 15.15, 'liso', W2);
  caja(6.8, 13.0, R, 16.6, 7.5, 14.5, 'liso', W);
  caja(6.8, 13.15, 16.6, 16.72, 7.3, 14.6, 'liso', W2);
  ventana('frente', 7.6, 12.2, 15.5, 16.4, 7.5, { vidrio: VID, marco: NEG, nx: 4 });
  caja(20.4, 26.2, R, 16.7, 5.6, 15, 'liso', W);
  caja(20.25, 26.35, 16.7, 16.82, 5.4, 15.15, 'liso', W2);
  ventana('frente', 21, 25.6, 15.55, 16.5, 5.6, { vidrio: VID, marco: NEG, nx: 4 });

  // dark glazed conservatories
  const invernadero = (x0, x1, z0, z1, nx, nz) => {
    const y1 = 16.7, y2 = 17.3, zm = z0 + 1.3, M = 0x3a302b;
    caja(x0, x1, R, y1, z0, z1, 'metal', M);
    caja(x0, x1, y1, y2, zm, z1, 'metal', M);
    const w = (x1 - x0) / nx, d = (z1 - z0) / nz;
    for (let i = 0; i < nx; i++) {
      const a = x0 + i * w + 0.05, b = x0 + (i + 1) * w - 0.05;
      pano('frente', a, b, R + 0.1, y1 - 0.06, z0 - 0.02, 'vidrio', 0x4d4a48);
      pano('fondo', a, b, R + 0.1, y1 - 0.06, z1 + 0.02, 'vidrio', 0x4d4a48);
      inclinado(a, b, y1 + 0.03, z0, y2 + 0.03, zm, 'vidrio', 0x5a5755);
      techo(a, b, zm + 0.05, z1 - 0.05, y2 + 0.02, 'vidrio', 0x5a5755);
    }
    for (let i = 0; i < nz; i++) {
      const a = z0 + i * d + 0.05, b = z0 + (i + 1) * d - 0.05;
      pano('izq', a, b, R + 0.1, y1 - 0.06, x0 - 0.02, 'vidrio', 0x4d4a48);
      pano('der', a, b, R + 0.1, y1 - 0.06, x1 + 0.02, 'vidrio', 0x4d4a48);
    }
  };
  invernadero(13.4, 19.8, 5.0, 9.2, 6, 4);
  invernadero(26.9, 30.2, 13.8, 18.4, 3, 4);
}
