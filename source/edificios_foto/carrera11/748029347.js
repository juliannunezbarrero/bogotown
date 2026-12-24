export const medidas = { ancho: 23.1, fondo: 30.1, alto: 10.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xd9d2c0, CREMA = 0xe9e5da, BLANCO = 0xf0efeb, TAN = 0xb9a98c;
  const LADR = 0x9c5f49, ROJO = 0x7a3a33, VID = 0x2b343c, NEGRO = 0x1d1e20;
  const AZUL = 0x23309a, VERDE = 0x20382e, GRIS = 0xb9bbb9, MARCO = 0xe8e8e4;

  // ---------- helpers ----------
  const trazo = (pts, w, z, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.sqrt(dx * dx + dy * dy);
      if (l < 0.001) continue;
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      const ex = dx / l * w * 0.3, ey = dy / l * w * 0.3;
      cuad([a[0] + nx - ex, a[1] + ny - ey, z], [b[0] + nx + ex, b[1] + ny + ey, z],
           [b[0] - nx + ex, b[1] - ny + ey, z], [a[0] - nx - ex, a[1] - ny - ey, z], 'liso', color);
    }
  };
  const elipse = (cx, cy, rx, ry, z, color, n) => {
    for (let i = 0; i < n; i++) {
      const s0 = -1 + 2 * i / n, s1 = -1 + 2 * (i + 1) / n;
      const h0 = Math.sqrt(Math.max(0, 1 - s0 * s0)) + 0.02, h1 = Math.sqrt(Math.max(0, 1 - s1 * s1)) + 0.02;
      cuad([cx + s0 * rx, cy - h0 * ry, z], [cx + s1 * rx, cy - h1 * ry, z],
           [cx + s1 * rx, cy + h1 * ry, z], [cx + s0 * rx, cy + h0 * ry, z], 'liso', color);
    }
  };
  const aro = (cx, cy, rx, ry, w, z, color) => {
    const p = [];
    for (let i = 0; i <= 12; i++) p.push([cx + rx * Math.cos(i * Math.PI / 6), cy + ry * Math.sin(i * Math.PI / 6)]);
    trazo(p, w, z, color);
  };
  const tanque = (cx, cz, r, y0, y1) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const A = [cx + r * Math.cos(a), cz + r * Math.sin(a)], B = [cx + r * Math.cos(b), cz + r * Math.sin(b)];
      cuad([A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], 'liso', NEGRO);
      cuad([A[0], y1, A[1]], [B[0], y1, B[1]], [cx, y1 + 0.12, cz], [cx, y1 + 0.12, cz], 'liso', 0x2a2b2d);
    }
  };
  // window with the staggered security grille
  const conReja = (cara, a0, a1, y0, y1, p, nx, s) => {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco: MARCO, nx: nx, ny: 1, grosor: 0.08 });
    const q = p + s * 0.045, n = Math.round((a1 - a0) / 0.2), d = (a1 - a0) / n;
    for (let i = 1; i < n; i++) pano(cara, a0 + i * d - 0.011, a0 + i * d + 0.011, y0 + 0.06, y1 - 0.06, q, 'liso', GRIS);
    for (let i = 0; i < n; i++) for (let k = 1; k <= 3; k++) {
      const y = y0 + (y1 - y0) * (k - (i % 2 ? 0.5 : 0.1)) / 3;
      if (y > y0 + 0.08 && y < y1 - 0.08) pano(cara, a0 + i * d, a0 + (i + 1) * d, y - 0.011, y + 0.011, q, 'liso', GRIS);
    }
  };

  // ---------- volumes ----------
  caja(0, 3.2, 0, 3.1, 0.7, 15.4, 'liso', BEIGE);
  caja(3.2, 18.3, 0, 3.1, 0.6, 15, 'liso', BEIGE);
  caja(18.3, 19.4, 0, 3.1, 1.6, 15, 'liso', 0x4a4d52);
  caja(18.3, 19.4, 2.35, 3.1, 0.6, 1.6, 'liso', BEIGE);
  caja(19.4, 22.5, 0, 3.1, 0.6, 15, 'liso', BEIGE);
  // second storey, overhanging the shops
  caja(3.2, 17.1, 3.1, 6.2, 0, 15, 'liso', CREMA);
  cuad([3.2, 3.09, 0], [17.1, 3.09, 0], [17.1, 3.09, 0.6], [3.2, 3.09, 0.6], 'liso', TAN);
  // mural wall and recessed side balcony
  caja(17.1, 22.5, 3.1, 6.2, 0.6, 2.6, 'concreto', 0xdcd8cc);
  caja(17.1, 21.3, 3.1, 5.95, 2.6, 15, 'liso', BEIGE);
  caja(17.1, 22.5, 5.95, 6.2, 2.6, 15, 'liso', BEIGE);
  cuad([21.3, 5.94, 2.6], [22.5, 5.94, 2.6], [22.5, 5.94, 15], [21.3, 5.94, 15], 'liso', BEIGE);
  caja(21.3, 22.5, 3.1, 5.95, 14.6, 15, 'liso', BEIGE);
  // rear of the left terrace
  caja(0, 3.2, 3.1, 6.2, 5, 15.4, 'liso', CREMA);
  caja(-0.0, 3.2, 6.2, 6.32, 4.9, 15.4, 'concreto', 0x9a958a);
  // set-back third storey and roof
  caja(3.6, 21.3, 6.2, 8.8, 1.8, 14.4, 'ladrillo', LADR);
  caja(3.2, 21.8, 8.8, 9.0, 1.1, 14.8, 'liso', ROJO);
  cuad([3.2, 8.79, 1.1], [21.8, 8.79, 1.1], [21.8, 8.79, 14.8], [3.2, 8.79, 14.8], 'liso', 0x6a3a34);
  caja(3.4, 21.6, 9.0, 9.07, 1.3, 14.6, 'concreto', 0x85817a);
  // white rear building on the side street
  caja(12.2, 22.75, 0, 8.6, 15, 29.9, 'liso', BLANCO);
  caja(12.2, 22.8, 8.6, 8.8, 15, 29.95, 'liso', 0xd8d8d4);
  caja(12.5, 22.5, 8.8, 8.85, 15.3, 29.6, 'concreto', 0x8b8983);

  // ---------- left ground floor: shutters with graffiti ----------
  const persiana = (a0, a1, y0, y1, p) => {
    pano('frente', a0, a1, y0, y1, p - 0.02, 'metal', 0xc2c3c2);
    for (let y = y0 + 0.12; y < y1; y += 0.13) pano('frente', a0, a1, y, y + 0.02, p - 0.025, 'liso', 0x969a9b);
    caja(a0 - 0.06, a0, y0, y1 + 0.06, p - 0.06, p, 'liso', TAN);
    caja(a1, a1 + 0.06, y0, y1 + 0.06, p - 0.06, p, 'liso', TAN);
  };
  persiana(0.2, 3.05, 0.5, 2.7, 0.7);
  persiana(3.4, 5.85, 0.5, 2.7, 0.6);
  persiana(6.45, 7.35, 0.5, 2.5, 0.6);
  caja(0, 3.2, 2.85, 3.2, 0.5, 0.7, 'liso', BLANCO);
  pano('frente', 0, 3.2, 0, 0.48, 0.68, 'liso', BLANCO);
  pano('frente', 3.2, 14.8, 0, 0.48, 0.58, 'liso', BLANCO);
  // black and white tag
  const g1 = 0.665;
  cuad([0.3, 1.0, g1], [2.8, 0.85, g1], [3.0, 1.95, g1], [0.45, 2.1, g1], 'liso', 0xe4e5e4);
  const tag = [
    [[0.35, 2.2], [0.6, 1.5], [0.95, 1.65], [1.0, 2.25], [1.15, 1.2], [0.8, 0.85], [0.35, 1.05], [0.5, 1.25], [0.85, 1.2]],
    [[1.7, 2.0], [1.25, 1.9], [1.2, 1.0], [1.7, 0.85], [1.65, 1.15], [1.4, 1.2], [1.65, 1.5], [1.4, 1.6]],
    [[1.8, 0.8], [1.85, 1.95], [2.25, 1.9], [2.25, 1.45], [1.95, 1.4], [2.4, 0.75]],
    [[2.95, 2.1], [2.5, 1.95], [2.45, 1.5], [2.85, 1.35], [2.75, 0.95], [2.4, 1.0]],
    [[0.3, 0.95], [1.1, 0.7], [1.9, 0.72], [2.6, 0.62]]
  ];
  tag.forEach(t => trazo(t, 0.09, g1 - 0.008, 0x18191b));
  // salmon tag
  const g2 = 0.565;
  elipse(4.0, 1.6, 0.52, 0.68, g2, 0xb9776a, 10);
  cuad([4.3, 0.9, g2], [5.75, 0.85, g2], [5.8, 2.1, g2], [4.3, 2.2, g2], 'liso', 0xb9776a);
  aro(4.0, 1.6, 0.52, 0.68, 0.08, g2 - 0.008, 0x43211f);
  aro(4.0, 1.6, 0.16, 0.34, 0.07, g2 - 0.008, 0x43211f);
  trazo([[4.5, 2.2], [4.5, 1.1], [4.85, 0.95], [4.95, 2.1]], 0.08, g2 - 0.008, 0x43211f);
  trazo([[5.1, 0.9], [5.1, 2.05], [5.4, 1.2], [5.45, 2.1], [5.75, 1.9], [5.7, 0.9]], 0.08, g2 - 0.008, 0x43211f);
  aro(4.35, 0.85, 0.2, 0.2, 0.06, g2 - 0.008, 0x43211f);
  aviso('frente', 4.55, 5.1, 1.7, 2.15, g2 - 0.02, 'SE ARRIENDA', { fondo: 0xf4f2ee, tinta: 0xc23a30 });
  // yellow tag
  elipse(6.9, 1.75, 0.34, 0.4, g2, 0xd9c26a, 8);
  aro(6.9, 1.75, 0.34, 0.4, 0.05, g2 - 0.008, 0x55503a);
  trazo([[6.65, 1.3], [6.9, 0.8], [7.15, 1.3]], 0.06, g2 - 0.008, 0x55503a);

  // ---------- The Royal ----------
  [[7.5, 7.75], [10.25, 10.6], [11.78, 12.05], [14.68, 14.9]].forEach(q => caja(q[0], q[1], 0, 2.42, 0.52, 0.6, 'liso', TAN));
  ventana('frente', 7.8, 10.18, 0.55, 2.42, 0.6, { vidrio: 0x23292c, marco: 0xd8d3c6, nx: 1, ny: 1 });
  ventana('frente', 12.12, 14.62, 0.55, 2.42, 0.6, { vidrio: 0x23292c, marco: 0xd8d3c6, nx: 1, ny: 1 });
  ventana('frente', 10.68, 11.72, 0.05, 2.42, 0.6, { vidrio: 0x2a3033, marco: BLANCO, grosor: 0.12, nx: 1, ny: 2 });
  caja(11.52, 11.57, 0.95, 1.3, 0.48, 0.56, 'metal', 0x9a9c9c);
  aviso('frente', 8.2, 9.8, 0.62, 0.82, 0.53, 'MANTENIMIENTO LIMPIEZA Y BRILLADO', { fondo: 0x23292c, tinta: 0xd9c47c });
  aviso('frente', 12.5, 14.3, 0.62, 0.82, 0.53, 'LIMPIEZA PROFUNDA - BRILLADO', { fondo: 0x23292c, tinta: 0xd9c47c });
  // plant decal
  for (let i = 0; i < 5; i++) {
    const s = i % 2 ? 1 : -1, y = 1.05 + i * 0.17;
    cuad([8.2, y, 0.53], [8.2 + s * 0.18, y + 0.02, 0.53], [8.2 + s * 0.34, y + 0.18, 0.53], [8.2 + s * 0.12, y + 0.17, 0.53], 'liso', 0x7d9a4a);
  }
  trazo([[8.2, 0.65], [8.2, 1.85]], 0.03, 0.53, 0x5d7a3a);
  caja(7.7, 14.82, 2.42, 2.8, 0.36, 0.6, 'liso', VERDE);
  aviso('frente', 7.8, 9.4, 2.5, 2.7, 0.35, 'THEROYALSHOESHINE.COM', { fondo: VERDE, tinta: 0xe6e2d0 });
  aviso('frente', 13.9, 14.7, 2.45, 2.78, 0.35, 'The Royal', { fondo: VERDE, tinta: 0xe6dfb8 });

  // ---------- Mundofarma ----------
  ventana('frente', 15.0, 16.65, 0.1, 2.3, 0.6, { vidrio: 0x2c3a36, marco: 0xc9c9c4, nx: 2, ny: 1 });
  const botellas = [0x3f7f55, 0xb8c4c0, 0x2f5f8a, 0xa8493c, 0xc9b25a, 0x6fa08c];
  for (let f = 0; f < 6; f++) {
    const y = 0.25 + f * 0.33;
    pano('frente', 15.08, 16.57, y - 0.03, y, 0.545, 'liso', 0xd4d6d2);
    for (let i = 0; i < 12; i++) pano('frente', 15.12 + i * 0.12, 15.19 + i * 0.12, y, y + 0.19, 0.545, 'liso', botellas[(i * 5 + f * 2 + (i >> 2)) % 6]);
  }
  caja(16.7, 17.1, 0, 2.3, 0.5, 0.6, 'liso', BLANCO);
  for (let i = 0; i < 7; i++) {
    const x = 16.8 + (i % 2) * 0.2, y = 0.3 + i * 0.28;
    cuad([x, y, 0.49], [x + 0.05, y + 0.06, 0.49], [x, y + 0.18, 0.49], [x - 0.05, y + 0.06, 0.49], 'liso', 0x2b55b0);
  }
  ventana('frente', 17.15, 18.28, 0.08, 2.3, 0.6, { vidrio: 0x3a474d, marco: 0xc4c7c8, nx: 1, ny: 1 });
  pano('frente', 18.3, 19.4, 0, 2.35, 1.58, 'vidrio', 0x20262b);
  ventana('frente', 19.42, 21.5, 0.08, 2.3, 0.6, { vidrio: 0x3a474d, marco: 0xc4c7c8, nx: 3, ny: 1 });
  aviso('frente', 19.65, 20.05, 0.75, 1.1, 0.53, 'OFERTA', { fondo: 0xc93230, tinta: 0xffffff });
  pano('frente', 20.25, 20.7, 0.3, 0.95, 0.53, 'liso', 0xd9dcdc);
  pano('frente', 20.9, 21.3, 0.3, 0.8, 0.53, 'liso', 0xb8433c);
  caja(21.6, 22.5, 0, 2.3, 0.5, 0.6, 'liso', 0x2c55a6);
  [[1.75, 0xbfd8ea], [1.25, 0xe2e6e8], [0.75, 0x7fb4dc]].forEach(q => pano('frente', 21.8, 22.25, q[0], q[0] + 0.4, 0.49, 'liso', q[1]));
  caja(14.88, 22.5, 2.3, 2.82, 0.3, 0.6, 'liso', AZUL);
  [15.6, 19.35].forEach(x => {
    aviso('frente', x + 0.35, x + 2.35, 2.39, 2.74, 0.29, 'Mundofarma', { fondo: AZUL, tinta: 0xffffff });
    aviso('frente', x + 1.75, x + 2.4, 2.31, 2.4, 0.285, 'Parcelaria', { fondo: AZUL, tinta: 0xd5dcf5 });
    elipse(x + 0.12, 2.57, 0.18, 0.18, 0.285, 0xffffff, 8);
    elipse(x + 0.16, 2.6, 0.11, 0.11, 0.278, 0x3b8fd8, 6);
  });

  // ---------- second storey front ----------
  conReja('frente', 3.45, 6.15, 3.95, 5.72, 0, 4, -1);
  conReja('frente', 7.5, 11.65, 3.95, 5.72, 0, 5, -1);
  conReja('frente', 12.0, 14.7, 4.3, 5.72, 0, 4, -1);
  ventana('frente', 14.9, 16.5, 5.0, 5.72, 0, { vidrio: 0x55646b, marco: MARCO, nx: 2, ny: 1 });
  caja(3.35, 11.75, 3.86, 3.95, -0.1, 0, 'liso', BLANCO);
  caja(11.92, 14.78, 4.21, 4.3, -0.1, 0, 'liso', BLANCO);
  // lap siding under the windows
  for (let i = 0; i < 5; i++) caja(3.25, 11.75, 3.22 + i * 0.125, 3.31 + i * 0.125, -0.05, 0, 'liso', 0xe2ddd0);
  caja(3.2, 17.1, 3.08, 3.2, -0.08, 0, 'liso', 0xcfc6b2);
  caja(3.2, 17.15, 6.05, 6.25, -0.1, 0.1, 'liso', BLANCO);
  caja(17.15, 22.5, 6.08, 6.25, 0.52, 0.7, 'concreto', 0xc4bdad);
  // weathering
  pano('frente', 14.9, 17.0, 3.2, 3.42, -0.012, 'liso', 0xcfcab9);

  // ---------- mural ----------
  const m = 0.585;
  elipse(18.05, 4.0, 0.75, 0.55, m, 0x35393d, 10);
  elipse(18.85, 3.95, 1.0, 0.68, m - 0.006, 0x5f8596, 14);
  for (let i = 0; i < 18; i++) {
    const a = i * Math.PI / 9, c = Math.cos(a), s = Math.sin(a);
    trazo([[18.85 + c * 0.8, 3.95 + s * 0.52], [18.85 + c * 1.12, 3.95 + s * 0.8]], 0.05, m - 0.01, i % 2 ? 0x2a3338 : 0x7fa5b4);
  }
  elipse(18.8, 3.62, 0.52, 0.28, m - 0.012, 0x20262a, 8);
  for (let i = 0; i < 7; i++) {
    const x = 18.38 + i * 0.125;
    cuad([x, 3.7, m - 0.018], [x + 0.1, 3.7, m - 0.018], [x + 0.07, 3.25, m - 0.018], [x + 0.03, 3.25, m - 0.018], 'liso', 0xe6e8e6);
  }
  elipse(18.75, 4.0, 0.24, 0.13, m - 0.018, 0x39505c, 6);
  [[18.4, 4.28, 0xd8dcd8], [19.15, 4.32, 0xd6a93c]].forEach(o => {
    elipse(o[0], o[1], 0.2, 0.18, m - 0.018, o[2], 8);
    elipse(o[0], o[1], 0.07, 0.08, m - 0.024, 0x15171a, 4);
  });
  trazo([[17.25, 4.9], [17.6, 4.75], [17.85, 5.0]], 0.05, m, 0x3a3d40);
  trazo([[18.1, 5.05], [18.7, 5.2], [19.3, 5.0]], 0.05, m, 0x3a3d40);
  trazo([[19.5, 4.9], [19.9, 4.7]], 0.05, m, 0x3a3d40);
  [[20.1, 3.7], [17.4, 3.25], [20.0, 4.55]].forEach(q => {
    trazo([[q[0] - 0.18, q[1]], [q[0] + 0.18, q[1]]], 0.05, m - 0.02, 0x222426);
    trazo([[q[0], q[1] - 0.22], [q[0], q[1] + 0.22]], 0.05, m - 0.02, 0x222426);
  });
  trazo([[20.9, 4.75], [20.55, 4.6], [20.45, 4.1], [20.85, 3.95], [20.5, 3.6], [20.35, 3.1], [20.8, 3.0], [21.1, 3.5], [21.05, 4.3], [20.9, 4.75]], 0.09, m, 0x1d1f21);
  trazo([[21.15, 4.8], [21.3, 4.1], [21.7, 4.5], [21.5, 3.9], [21.95, 3.8], [21.6, 3.5], [22.0, 3.1], [21.3, 3.05], [21.2, 3.5]], 0.09, m, 0x1d1f21);
  // damp stains
  for (let i = 0; i < 9; i++) pano('frente', 17.3 + i * 0.57, 17.42 + i * 0.57, 5.45 + (i % 3) * 0.15, 6.08, 0.592, 'concreto', 0xbdb7a8);

  // ---------- left terrace ----------
  caja(0, 0.3, 3.1, 4.9, 0.7, 1.0, 'liso', BEIGE);
  caja(0, 0.15, 3.1, 4.3, 1.0, 5, 'liso', BEIGE);
  baranda('frente', 0.3, 3.2, 3.2, 0.75, { alto: 1.1, color: 0x6e4a40, cada: 0.14 });
  caja(0.3, 3.2, 3.1, 3.2, 0.7, 0.85, 'liso', BLANCO);
  caja(0.5, 3.0, 3.1, 3.5, 1.0, 1.4, 'liso', 0x8c4f3c);
  for (let i = 0; i < 12; i++) {
    const x = 0.6 + i * 0.2, h = 4.4 + (i * 7 % 5) * 0.16;
    cuad([x - 0.04, 3.5, 1.2], [x + 0.04, 3.5, 1.2], [x + 0.25, h, 1.1 + (i % 3) * 0.1], [x - 0.2, h - 0.15, 1.25], 'liso', i % 2 ? 0x5c7a40 : 0x78924f);
  }
  ventana('frente', 0.4, 1.9, 4.0, 5.6, 5, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', 2.1, 2.95, 3.12, 5.6, 5, { vidrio: VID, marco: MARCO, nx: 1, ny: 2 });

  // ---------- third storey ----------
  baranda('frente', 3.2, 17.1, 6.25, 0.05, { alto: 0.95, color: ROJO, cada: 0.17 });
  baranda('frente', 17.1, 22.45, 6.25, 0.62, { alto: 0.95, color: ROJO, cada: 0.17 });
  baranda('der', 0.62, 14.95, 6.2, 22.44, { alto: 0.95, color: ROJO, cada: 0.2 });
  baranda('der', 0.05, 0.62, 6.25, 17.08, { alto: 0.95, color: ROJO, cada: 0.17 });
  baranda('izq', 0.05, 5, 6.2, 3.24, { alto: 0.95, color: ROJO, cada: 0.2 });
  for (let i = 0; i < 6; i++) {
    const x = 3.6 + i * 3.5;
    caja(x, x + 0.12, 6.2, 8.8, 1.25, 1.37, 'liso', ROJO);
  }
  [[4.1, 6.6], [7.6, 10.1], [11.3, 13.8]].forEach(q => ventana('frente', q[0], q[1], 6.7, 8.45, 1.8, { vidrio: 0x46525a, marco: 0x8a4a40, nx: 4, ny: 1 }));
  pano('frente', 14.5, 17, 6.2, 8.5, 1.77, 'liso', 0x8f8172);
  for (let i = 0; i < 9; i++) pano('frente', 14.5 + i * 0.3, 14.55 + i * 0.3, 6.2, 8.5, 1.755, 'liso', 0x695c50);
  ventana('frente', 18.7, 21.1, 6.65, 8.5, 1.8, { vidrio: 0x8b9ba3, marco: BLANCO, nx: 3, ny: 2 });
  // planters
  [[4.4, 6.2], [8, 10], [14.8, 16.6]].forEach(q => {
    caja(q[0], q[1], 6.2, 6.5, 0.3, 0.6, 'liso', 0x9a5540);
    for (let x = q[0] + 0.1; x < q[1] - 0.1; x += 0.22) {
      const h = 6.85 + (Math.round(x * 10) % 4) * 0.08;
      cuad([x - 0.05, 6.5, 0.45], [x + 0.1, 6.5, 0.45], [x + 0.2, h, 0.35], [x - 0.15, h - 0.08, 0.5], 'liso', 0x657f42);
    }
  });
  aviso('frente', 10.5, 10.9, 6.6, 6.85, 0.02, 'SE VENDE', { fondo: 0xe0a92e, tinta: 0x222222 });

  // ---------- right side, front building ----------
  pano('der', 0.6, 15, 0, 0.9, 22.515, 'liso', 0x2f4f9c);
  ventana('der', 1.0, 3.0, 0.9, 2.3, 22.5, { vidrio: 0x3a474d, marco: 0xc4c7c8, nx: 2, ny: 1 });
  caja(22.5, 22.53, 2.3, 2.82, 0.6, 4, 'liso', AZUL);
  aviso('der', 1.0, 3.4, 2.4, 2.74, 22.54, 'Mundofarma', { fondo: AZUL, tinta: 0xffffff });
  [[3.6, 5.6], [6.2, 8.2], [8.8, 10.8]].forEach((q, i) => {
    pano('der', q[0], q[1], 0.9, 2.3, 22.515, 'liso', i % 2 ? 0x8fb6c4 : 0x6f9fb4);
    pano('der', q[0] + 0.3, q[1] - 0.5, 1.1, 1.8, 22.525, 'liso', 0xc9d2b4);
  });
  ventana('der', 11.8, 13.2, 0.05, 2.4, 22.5, { vidrio: 0x23282e, marco: 0x2a3a66, nx: 2, ny: 1 });
  baranda('der', 2.6, 14.6, 3.1, 22.42, { alto: 1.05, color: ROJO, cada: 0.16 });
  [6.6, 10.6].forEach(z => caja(22.25, 22.45, 3.1, 5.95, z, z + 0.2, 'liso', BEIGE));
  [[3.0, 6.2], [7.0, 10.2], [11.0, 14.2]].forEach(q => {
    conReja('der', q[0], q[1], 3.8, 5.6, 21.3, 4, 1);
    ventana('der', q[0], q[1], 6.7, 8.45, 21.3, { vidrio: 0x46525a, marco: 0xd8d4ca, nx: 4, ny: 1 });
  });

  // ---------- right side, white rear building ----------
  const R = 22.75;
  pano('der', 15, 29.9, 0, 0.5, R + 0.012, 'liso', 0x77777a);
  [[15.6, 18.4], [19.0, 21.8], [26.2, 29.2]].forEach(q => {
    pano('der', q[0], q[1], 0, 2.6, R + 0.02, 'metal', 0x39414f);
    for (let y = 0.2; y < 2.6; y += 0.2) pano('der', q[0], q[1], y, y + 0.02, R + 0.028, 'liso', 0x252b35);
  });
  ventana('der', 22.4, 25.6, 0.5, 2.6, R, { vidrio: VID, marco: 0x55585c, nx: 3, ny: 1 });
  caja(R, R + 0.12, 2.9, 3.08, 15, 29.9, 'liso', 0xd5d5d0);
  [[15.5, 19.9], [20.4, 24.8], [25.3, 29.5]].forEach(q => {
    ventana('der', q[0], q[1], 3.9, 5.3, R, { vidrio: 0x3b464e, marco: BLANCO, nx: 5, ny: 1 });
    ventana('der', q[0], q[1], 6.5, 8.2, R, { vidrio: 0x5b6d78, marco: BLANCO, nx: 5, ny: 1 });
  });
  caja(R, R + 0.05, 5.55, 6.4, 15, 29.9, 'ladrillo', 0x9a5a42);

  // ---------- back and inner sides ----------
  rejilla(12.6, 22.4, 0.3, 8.5, 4, 3, (a0, a1, y0, y1) =>
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0 + 0.7, y1 - 0.45, 29.9, { vidrio: VID, marco: BLANCO, nx: 2, ny: 1 }));
  rejilla(3.6, 11.9, 0, 6.1, 3, 2, (a0, a1, y0, y1) =>
    ventana('fondo', a0 + 0.45, a1 - 0.45, y0 + 1.0, y1 - 0.45, 15, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 }));
  rejilla(4, 11.9, 6.2, 8.8, 3, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0 + 0.4, a1 - 0.4, y0 + 0.8, y1 - 0.4, 14.4, { vidrio: VID, marco: 0x8a4a40, nx: 3, ny: 1 }));
  ventana('fondo', 0.8, 2.4, 4.1, 5.5, 15.4, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  rejilla(16, 29.2, 0.3, 8.5, 3, 3, (a0, a1, y0, y1) =>
    ventana('izq', a0 + 1.2, a1 - 1.2, y0 + 0.8, y1 - 0.5, 12.2, { vidrio: VID, marco: BLANCO, nx: 2, ny: 1 }));
  ventana('izq', 2.0, 4.0, 4.0, 5.6, 3.2, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  [[3, 5.2], [7, 9.2], [11, 13.2]].forEach(q =>
    ventana('izq', q[0], q[1], 6.9, 8.4, 3.6, { vidrio: 0x46525a, marco: 0x8a4a40, nx: 3, ny: 1 }));

  // ---------- roof objects ----------
  caja(14.6, 15.4, 9.0, 9.45, 3.2, 4.0, 'ladrillo', 0x7d5546);
  caja(14.45, 15.55, 9.45, 9.55, 3.05, 4.15, 'concreto', 0x55524d);
  caja(17.6, 20.8, 9.0, 9.2, 11.6, 13.4, 'concreto', 0x9a958a);
  tanque(18.4, 12.5, 0.6, 9.18, 10.15);
  tanque(20.0, 12.5, 0.6, 9.18, 10.15);
  caja(14, 16.2, 8.8, 9.9, 23, 25.5, 'liso', 0xd8d8d4);
}
