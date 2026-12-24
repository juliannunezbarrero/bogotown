export const medidas = { ancho: 17.7, fondo: 8.5, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1f55c4, AZUL2 = 0x255dd0, AZULOSC = 0x143a8c;
  const BLANCO = 0xe6e7ea, MARCO = 0xf3f4f5, VERDE = 0x9ccbc1;
  const NEGRO = 0x23252a, PIEDRA = 0xc9c4b4, ORO = 0xb3a07c, GRIS = 0x8b8d90;

  // ---------- Main volumes ----------
  caja(5.95, 17.4, 3.2, 6.3, 0, 8.5, 'liso', BLANCO);        // white upper floor, overhanging
  caja(5.95, 16.8, 0, 3.2, 0.6, 8.5, 'liso', BLANCO);        // recessed ground floor
  caja(0, 2.3, 0, 6.3, -0.3, 8.5, 'liso', AZUL);             // left blue body
  caja(4.9, 5.95, 0, 6.3, -0.3, 8.5, 'liso', AZUL);          // blue pillar
  caja(2.3, 4.9, 3.2, 6.3, 0, 8.5, 'liso', BLANCO);          // bay above the entrance
  caja(2.3, 4.9, 0, 3.2, 0.7, 8.5, 'liso', BLANCO);          // recessed entrance wall
  caja(16.8, 17.6, 0, 6.3, 7.7, 8.5, 'liso', AZUL);          // blue pillar at the rear of the right side

  // ---------- Blue crown and roof ----------
  caja(0, 17.64, 6.3, 7.6, -0.3, 8.5, 'liso', AZUL);
  caja(0, 17.64, 7.6, 8.1, -0.3, -0.05, 'liso', AZUL);
  caja(0, 17.64, 7.6, 8.1, 8.25, 8.5, 'liso', AZUL);
  caja(0, 0.25, 7.6, 8.1, -0.05, 8.25, 'liso', AZUL);
  caja(17.39, 17.64, 7.6, 8.1, -0.05, 8.25, 'liso', AZUL);
  techo(0.25, 17.39, -0.05, 8.25, 7.62, 'concreto', 0x85868a);

  // Raised faceted cladding: matching left/right outlines from top to bottom
  const relieve = (L, R) => {
    const z0 = -0.3, z1 = -0.4, n = L.length;
    for (let k = 0; k < n - 1; k++) {
      const a = L[k], b = R[k], c = R[k + 1], d = L[k + 1];
      cuad([d[0], d[1], z1], [c[0], c[1], z1], [b[0], b[1], z1], [a[0], a[1], z1], 'liso', AZUL2);
      cuad([a[0], a[1], z0], [a[0], a[1], z1], [d[0], d[1], z1], [d[0], d[1], z0], 'liso', AZULOSC);
      cuad([b[0], b[1], z0], [b[0], b[1], z1], [c[0], c[1], z1], [c[0], c[1], z0], 'liso', AZULOSC);
    }
    const tapa = (p, q, col) =>
      cuad([p[0], p[1], z0], [q[0], q[1], z0], [q[0], q[1], z1], [p[0], p[1], z1], 'liso', col);
    tapa(L[0], R[0], AZUL2);
    tapa(L[n - 1], R[n - 1], AZULOSC);
  };
  relieve(
    [[0, 8.1], [0, 6.8], [0, 5.7], [0, 3.5], [0, 0.45]],
    [[2.75, 8.1], [2.85, 6.8], [1.3, 5.7], [1.5, 3.5], [1.1, 0.45]]
  );
  const franja = (a, da, b, db) => relieve(
    [[a, 8.1], [a + da, 7.05], [a + da * 0.3, 6.3]],
    [[b, 8.1], [b + db, 7.05], [b + db * 0.3, 6.3]]
  );
  franja(4.5, 0.25, 6.6, -0.3);
  franja(8.3, 0.35, 10.9, -0.25);
  franja(13.6, 0.3, 16.7, -0.35);

  // Chevron seams on the right side of the crown
  [2.3, 4.6, 6.7].forEach((z, i) => {
    const d = i % 2 ? -0.3 : 0.3, x = 17.66;
    cuad([x, 8.1, z], [x, 8.1, z + 0.05], [x, 7.05, z + d + 0.05], [x, 7.05, z + d], 'liso', AZULOSC);
    cuad([x, 7.05, z + d], [x, 7.05, z + d + 0.05], [x, 6.3, z + 0.05], [x, 6.3, z], 'liso', AZULOSC);
  });

  // Horizontal joints of the blue panels
  [2.0, 4.2, 6.25].forEach(y => {
    pano('frente', 0, 2.3, y, y + 0.025, -0.41, 'liso', AZULOSC);
    pano('frente', 4.9, 5.95, y, y + 0.025, -0.31, 'liso', AZULOSC);
  });
  aviso('frente', 5.15, 5.72, 3.02, 3.2, -0.32, '119-10', { fondo: AZUL, tinta: 0xd5dbe6 });

  // ---------- Arched window above the entrance ----------
  const ax0 = 2.38, ax1 = 4.82, ac = 3.6, ah = 1.22, ay = 5.62;
  const arco = x => ay + 0.5 * (1 - Math.pow((x - ac) / ah, 2));
  pano('frente', 2.3, 4.9, 5.5, 6.3, -0.015, 'concreto', PIEDRA);
  pano('frente', ax0, ax1, 4.0, ay, -0.035, 'vidrio', VERDE);
  const N = 14;
  for (let i = 0; i < N; i++) {
    const a = ax0 + (ax1 - ax0) * i / N, b = ax0 + (ax1 - ax0) * (i + 1) / N;
    const ya = arco(a), yb = arco(b);
    cuad([a, ay, -0.035], [b, ay, -0.035], [b, yb, -0.035], [a, ya, -0.035], 'vidrio', VERDE);
    cuad([a, ya - 0.03, -0.08], [b, yb - 0.03, -0.08], [b, yb + 0.04, -0.08], [a, ya + 0.04, -0.08], 'liso', MARCO);
    cuad([a, ya + 0.04, 0], [b, yb + 0.04, 0], [b, yb + 0.04, -0.08], [a, ya + 0.04, -0.08], 'liso', MARCO);
  }
  caja(3.48, 3.72, 6.14, 6.3, -0.1, 0, 'concreto', PIEDRA);
  [[2.38, 5.62], [2.74, 5.62], [3.6, 6.08], [4.46, 5.62], [4.82, 5.62]].forEach(m =>
    caja(m[0] - 0.03, m[0] + 0.03, 4.0, m[1], -0.09, 0, 'liso', MARCO));
  [4.0, 4.92, 5.6].forEach(y => caja(ax0, ax1, y - 0.03, y + 0.03, -0.09, 0, 'liso', MARCO));
  caja(2.3, 4.9, 3.9, 3.98, -0.13, 0, 'liso', BLANCO);

  // ---------- Entrance: landing, steps and glass doors ----------
  caja(2.3, 4.9, 0, 0.45, -0.3, 0.7, 'concreto', 0x7d8583);
  caja(2.3, 4.9, 0, 0.45, -0.6, -0.3, 'concreto', PIEDRA);
  caja(2.2, 5.0, 0, 0.3, -0.95, -0.6, 'concreto', PIEDRA);
  caja(2.05, 5.1, 0, 0.15, -1.3, -0.95, 'concreto', PIEDRA);
  pano('frente', 2.5, 3.6, 0.5, 2.8, 0.67, 'vidrio', 0x4f9484);
  pano('frente', 3.6, 4.7, 0.5, 2.8, 0.67, 'vidrio', 0x2c3837);
  caja(2.43, 4.77, 2.78, 2.9, 0.6, 0.7, 'metal', ORO);
  caja(2.43, 4.77, 0.45, 0.53, 0.6, 0.7, 'metal', ORO);
  caja(2.43, 2.5, 0.45, 2.8, 0.6, 0.7, 'metal', ORO);
  caja(4.7, 4.77, 0.45, 2.8, 0.6, 0.7, 'metal', ORO);
  caja(3.585, 3.615, 0.53, 2.78, 0.64, 0.7, 'metal', 0x5f6b69);
  caja(3.45, 3.49, 1.35, 1.9, 0.58, 0.68, 'metal', 0xd5d8da);
  caja(3.71, 3.75, 1.35, 1.9, 0.58, 0.68, 'metal', 0xd5d8da);
  caja(3.45, 3.75, 3.14, 3.2, 0.2, 0.45, 'metal', 0x77797b);

  // ---------- Three upper windows with side lights ----------
  [[6.4, 8.97], [10.15, 12.8], [14.75, 17.05]].forEach(w => {
    const a = w[0], b = w[1], y0 = 4.42, y1 = 6.24, m = 0.13;
    caja(a, b, y0, y0 + m, -0.07, 0, 'liso', BLANCO);
    caja(a, b, y1 - m, y1, -0.07, 0, 'liso', BLANCO);
    caja(a, a + m, y0 + m, y1 - m, -0.07, 0, 'liso', BLANCO);
    caja(b - m, b, y0 + m, y1 - m, -0.07, 0, 'liso', BLANCO);
    ventana('frente', a + m, b - m, y0 + m, y1 - m, 0, { vidrio: VERDE, marco: MARCO, grosor: 0.06, saliente: 0.09 });
    const l = (b - a) * 0.17;
    caja(a + l - 0.035, a + l + 0.035, y0 + m, y1 - m, -0.085, 0, 'liso', MARCO);
    caja(b - l - 0.035, b - l + 0.035, y0 + m, y1 - m, -0.085, 0, 'liso', MARCO);
  });
  pano('frente', 17.02, 17.34, 3.28, 3.5, -0.02, 'liso', 0x24564a);

  // ---------- Ground floor: continuous glazing and louvre ----------
  ventana('frente', 6.3, 16.45, 1.25, 2.84, 0.6, { vidrio: 0x9fb5b3, marco: 0xdfe2e3, grosor: 0.06, saliente: 0.06, nx: 7, ny: 1 });
  rejilla(6.36, 16.39, 1.32, 2.78, 7, 1, (a, b, y0, y1, i) => {
    if (i === 2) return;
    const n = 9, desde = i % 2 ? 0.08 : 0.3;
    for (let k = 0; k < n; k++) {
      const x = a + (b - a) * (desde + 0.62 * k / (n - 1));
      pano('frente', x, x + 0.035, y0, y1, 0.575, 'liso', k % 2 ? 0xc9d0d2 : 0x6f7a7d);
    }
  });
  pano('frente', 6.1, 16.6, 2.88, 3.18, 0.585, 'metal', 0x37342f);
  for (let k = 0; k < 4; k++)
    caja(6.1, 16.6, 2.89 + k * 0.075, 2.92 + k * 0.075, 0.52, 0.6, 'metal', 0x77706a);
  for (let k = 0; k <= 6; k++)
    caja(6.1 + k * 1.74, 6.15 + k * 1.74, 2.88, 3.18, 0.51, 0.6, 'metal', 0x57524c);
  caja(6.2, 16.55, 1.16, 1.24, 0.5, 0.6, 'liso', BLANCO);
  caja(6.0, 6.2, 1.75, 2.15, 0.54, 0.6, 'metal', 0xb9b7ad);

  // Black granite planters attached to the facade
  const jardinera = (x0, x1, y, z0, z1) => {
    caja(x0, x1, 0, y, z0, z1, 'liso', NEGRO);
    techo(x0 + 0.08, x1 - 0.08, z0 + 0.08, z1 - 0.02, y + 0.012, 'concreto', 0x3f5230);
  };
  jardinera(5.95, 16.9, 0.42, -0.5, 0.6);
  jardinera(5.15, 7.1, 0.6, -1.4, -0.5);
  caja(5.15, 5.95, 0, 0.6, -0.5, -0.3, 'liso', NEGRO);
  jardinera(0.1, 2.0, 0.5, -1.2, -0.3);

  // ---------- Right side facade ----------
  ventana('der', 1.7, 2.9, 4.4, 6.0, 17.4, { vidrio: 0x7fa39e, marco: MARCO, nx: 2 });
  ventana('der', 4.0, 5.0, 4.75, 5.9, 17.4, { vidrio: 0x87a5a2, marco: MARCO, ny: 4 });
  ventana('der', 5.5, 7.5, 4.3, 6.0, 17.4, { vidrio: VERDE, marco: MARCO, nx: 2 });
  ventana('der', 1.2, 7.2, 1.1, 2.84, 16.8, { vidrio: 0x8fa6a4, marco: 0xdfe2e3, nx: 6 });
  for (let k = 0; k < 24; k++) {
    const z = 1.35 + k * 0.245;
    caja(16.8, 16.89, 1.15, 2.8, z, z + 0.025, 'metal', 0xd2d5d6);
  }
  caja(16.8, 16.86, 2.9, 3.16, 1.2, 7.2, 'metal', 0x4a4641);

  // ---------- Rear facade (inferred) ----------
  // Windows sit in the lot limit, so they are flush glass panes with flat frames
  [[1.0, 2.2], [6.8, 8.6], [10.4, 12.2], [14.0, 15.8]].forEach(w => {
    pano('fondo', w[0] - 0.07, w[1] + 0.07, 4.43, 5.87, 8.49 + 0.01, 'liso', MARCO);
    pano('fondo', w[0], w[1], 4.5, 5.8, 8.5, 'vidrio', VERDE);
  });

  // ---------- Rooftop equipment ----------
  const equipo = (x0, x1, y1, z0, z1, col) => {
    caja(x0, x1, 7.6, y1, z0, z1, 'metal', col);
    for (let k = 0; k < 4; k++)
      caja(x1, x1 + 0.03, 7.78 + k * 0.2, 7.83 + k * 0.2, z0 + 0.1, z1 - 0.1, 'metal', 0x55585b);
  };
  equipo(14.2, 15.4, 8.75, 3.0, 4.2, 0xa9adb0);
  equipo(14.0, 15.2, 8.65, 4.7, 5.6, GRIS);
  [6.1, 6.6].forEach(z => {
    caja(14.6, 14.8, 7.6, 8.9, z, z + 0.2, 'metal', 0xc3c7ca);
    caja(14.0, 14.6, 8.7, 8.9, z, z + 0.2, 'metal', 0xc3c7ca);
  });
  caja(8.0, 9.2, 7.6, 8.05, 4.5, 5.7, 'metal', GRIS);
}
