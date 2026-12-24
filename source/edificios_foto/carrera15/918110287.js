export const medidas = { ancho: 20, fondo: 6, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xecebe7, W2 = 0xd9d8d3, RED = 0xd3282c, DK = 0x2b2f33, GL = 0x39444c, GR = 0x8d979d;
  const STEEL = 0xa9adb0, CONC = 0xa8a49b;
  const TEJ = [0xb9633f, 0xc77048, 0xa95636, 0xc06a45, 0xb35c3b];
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const up = (p, h) => [p[0], p[1] + h, p[2]];
  // corrugated clay tiles: a-b is the eave, d-c the ridge
  const tejado = (a, b, c, d, n, h = 0.08) => {
    for (let i = 0; i < n; i++) {
      const t0 = i / n, tm = (i + 0.5) / n, t1 = (i + 1) / n;
      const e = up(lerp(a, b, tm), h), r = up(lerp(d, c, tm), h);
      const col = TEJ[(i * 3 + (i % 4)) % 5];
      cuad(lerp(a, b, t0), e, r, lerp(d, c, t0), 'liso', col);
      cuad(e, lerp(a, b, t1), lerp(d, c, t1), r, 'liso', col);
    }
  };
  const tri = (p0, p1, p2, mat, col) => cuad(lerp(p0, p2, 0.5), p0, p1, p2, mat, col);

  // ---------- LEFT WING: parking passage with upper floor ----------
  caja(0, 0.25, 0, 3, 2.3, 6, 'liso', W);
  caja(4.6, 7, 0, 3, 2.3, 6, 'liso', W);
  caja(0, 7, 3, 5.45, 2.3, 6, 'liso', W);
  cuad([0.25, 2.99, 2.3], [4.6, 2.99, 2.3], [4.6, 2.99, 6], [0.25, 2.99, 6], 'liso', 0x8a8986);
  caja(0.25, 4.6, 2.65, 3, 2.3, 2.45, 'liso', DK);
  caja(0.25, 4.6, 2.65, 3, 5.85, 6, 'liso', W2);
  for (const z of [3.4, 4.8]) {
    caja(4.45, 4.6, 0, 0.9, z, z + 0.15, 'liso', 0xe0b021);
    caja(4.45, 4.6, 0.9, 3, z, z + 0.15, 'liso', DK);
    caja(0.25, 0.4, 0, 0.9, z, z + 0.15, 'liso', 0xe0b021);
    caja(0.25, 0.4, 0.9, 3, z, z + 0.15, 'liso', DK);
  }
  ventana('frente', 5.0, 6.5, 0.95, 2.4, 2.3, { vidrio: GL, marco: DK, nx: 2 });
  // parking sign
  caja(1.1, 4.3, 2.5, 3.08, 2.16, 2.3, 'liso', 0x1d2b6b);
  aviso('frente', 1.6, 3.8, 2.8, 3.06, 2.14, 'Parqueadero exclusivo clientes', { fondo: 0x1d2b6b, tinta: 0xffffff });
  aviso('frente', 1.6, 3.8, 2.52, 2.78, 2.14, '↓ Salida      Entrada ↑', { fondo: 0x1d2b6b, tinta: 0xffffff });
  aviso('frente', 1.14, 1.56, 2.58, 3.0, 2.14, '10', { fondo: 0xffffff, tinta: 0x1d2b6b });
  aviso('frente', 3.84, 4.26, 2.58, 3.0, 2.14, 'P', { fondo: 0xffffff, tinta: 0xc02a35 });
  // slatted parapet and window band
  caja(0, 7, 3.1, 3.18, 2.2, 2.3, 'liso', W2);
  caja(0, 7, 3.72, 3.82, 2.18, 2.3, 'liso', W);
  for (let x = 0.08; x < 6.95; x += 0.2) caja(x, x + 0.09, 3.18, 3.72, 2.23, 2.3, 'liso', 0xf6f5f2);
  rejilla(0.15, 6.95, 3.84, 5.28, 7, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 2.3, { vidrio: i === 2 ? 0x59636a : GR, marco: 0xf2f1ee, grosor: 0.08 });
    if (i === 2) pano('frente', a0 + 0.1, a1 - 0.1, y0 + 0.1, y0 + 0.75, 2.24, 'liso', 0xb9bfc2);
  }, { margenX: 0.04, margenY: 0 });

  // ---------- MIDDLE: showroom under the lower eave ----------
  caja(7, 11.3, 0, 3.6, 0, 6, 'liso', W);
  caja(7, 11.3, 3.6, 4.65, 0.9, 6, 'liso', W2);
  caja(7, 8.75, 3.6, 4.65, 0, 0.9, 'liso', W);
  caja(8.75, 11.3, 4.5, 4.65, 0, 0.15, 'liso', W);
  cuad([8.75, 4.5, 0.15], [11.3, 4.5, 0.15], [11.3, 4.64, 0.9], [8.75, 4.64, 0.9], 'liso', 0x77756f);
  caja(7, 11.3, 4.65, 5.45, 2.3, 6, 'liso', W);
  cuad([7.01, 4.6, 0], [7.01, 4.7, 0], [7.01, 5.5, 2.3], [7.01, 4.6, 2.3], 'liso', W);
  ventana('frente', 8.85, 11.2, 3.65, 4.5, 0.9, { vidrio: DK, marco: 0x55585a, nx: 3 });
  // stair window with sloping sill
  const sy = x => 2.7 + (x - 7) * 0.5;
  for (let i = 0; i < 3; i++) {
    const a = 7.08 + i * 0.55, b = a + 0.47;
    cuad([a, sy(a) + 0.35, -0.03], [b, sy(b) + 0.35, -0.03], [b, 4.5, -0.03], [a, 4.5, -0.03], 'vidrio', GR);
    caja(b, b + 0.08, sy(b) + 0.2, 4.6, -0.07, 0, 'liso', 0xf6f5f2);
  }
  caja(7, 7.08, 2.9, 4.6, -0.07, 0, 'liso', 0xf6f5f2);
  for (const d of [0, 0.32]) {
    cuad([7, sy(7) + d, -0.09], [8.75, sy(8.75) + d, -0.09], [8.75, sy(8.75) + d + 0.08, -0.09], [7, sy(7) + d + 0.08, -0.09], 'liso', 0xf6f5f2);
    cuad([7, sy(7) + d + 0.08, -0.09], [8.75, sy(8.75) + d + 0.08, -0.09], [8.75, sy(8.75) + d + 0.08, 0], [7, sy(7) + d + 0.08, 0], 'liso', 0xf6f5f2);
  }
  for (let x = 7.05; x < 8.7; x += 0.16) caja(x, x + 0.07, sy(x), sy(x) + 0.36, -0.06, 0, 'liso', W2);
  // small tiled ledge over the shop window
  caja(8.6, 11.25, 3.56, 3.64, -0.32, 0, 'liso', W2);
  tejado([8.6, 3.64, -0.36], [11.25, 3.64, -0.36], [11.25, 3.86, 0.05], [8.6, 3.86, 0.05], 11, 0.06);
  aviso('frente', 9.7, 10.9, 3.33, 3.54, -0.02, 'MOTOS EL', { fondo: 0xeeeeea, tinta: RED });
  ventana('frente', 8.45, 10.85, 0.95, 3.28, 0, { vidrio: GL, marco: 0xf4f3f0, grosor: 0.1 });
  aviso('frente', 10.05, 10.6, 2.6, 3.0, -0.07, 'NIU', { fondo: 0x59636a, tinta: 0xffffff });
  // round red signs
  const disco = (cx, cy, r) => {
    const p = [];
    for (let k = 0; k < 12; k++) p.push([cx + r * Math.cos(k * Math.PI / 6), cy + r * Math.sin(k * Math.PI / 6), -0.1]);
    for (let k = 0; k < 12; k += 2) cuad([cx, cy, -0.1], p[k], p[k + 1], p[(k + 2) % 12], 'liso', RED);
    caja(cx - r * 0.6, cx + r * 0.6, cy - r * 0.6, cy + r * 0.6, -0.09, 0, 'liso', RED);
  };
  disco(7.95, 2.75, 0.27);
  disco(8.0, 2.18, 0.19);
  aviso('frente', 7.77, 8.13, 2.65, 2.86, -0.12, 'NIU', { fondo: RED, tinta: 0xffffff });

  // continuous tiled roof (left wing + middle)
  tejado([0, 5.4, 2.0], [7, 5.4, 2.0], [7, 6.38, 4.8], [0, 6.38, 4.8], 26);
  tejado([7, 4.6, -0.3], [11.3, 4.6, -0.3], [11.3, 6.38, 4.8], [7, 6.38, 4.8], 16);
  tejado([0, 5.45, 6], [11.3, 5.45, 6], [11.3, 6.38, 4.8], [0, 6.38, 4.8], 42);
  caja(0, 11.3, 6.36, 6.5, 4.7, 4.9, 'liso', 0xa95636);
  caja(0, 7, 5.3, 5.41, 2.02, 2.32, 'liso', W);
  caja(7, 11.3, 4.5, 4.61, -0.28, 0.02, 'liso', W);
  tri([0.01, 5.44, 2.3], [0.01, 6.38, 4.8], [0.01, 5.44, 6], 'liso', W);

  // ---------- RIGHT: NIU two-storey volume ----------
  caja(11.3, 19.97, 0, 5.9, 0, 6, 'liso', W);
  caja(16.3, 19.97, 5.9, 6.12, 0, 6, 'liso', W);
  // gable
  tri([11.8, 5.88, -0.01], [14.1, 7.04, -0.01], [16.4, 5.88, -0.01], 'liso', W);
  tri([11.8, 5.88, 5.98], [14.1, 7.04, 5.98], [16.4, 5.88, 5.98], 'liso', W);
  tejado([11.2, 5.68, -0.4], [11.2, 5.68, 6], [14.1, 7.1, 6], [14.1, 7.1, -0.4], 23);
  tejado([16.7, 5.83, -0.4], [16.7, 5.83, 6], [14.1, 7.1, 6], [14.1, 7.1, -0.4], 23);
  caja(14.0, 14.2, 7.06, 7.24, -0.4, 6, 'liso', 0xa95636);
  // barge boards
  cuad([11.2, 5.52, -0.4], [14.1, 6.94, -0.4], [14.1, 7.12, -0.4], [11.2, 5.7, -0.4], 'liso', 0x6b4a38);
  cuad([16.7, 5.67, -0.4], [14.1, 6.94, -0.4], [14.1, 7.12, -0.4], [16.7, 5.85, -0.4], 'liso', 0x6b4a38);
  // gable window
  ventana('frente', 12.9, 15.3, 5.16, 5.78, 0, { vidrio: 0xaab0ae, marco: 0xf4f3f0, nx: 2 });
  cuad([12.9, 5.84, -0.04], [15.3, 5.84, -0.04], [14.45, 6.48, -0.04], [13.75, 6.48, -0.04], 'vidrio', GL);
  caja(12.85, 15.35, 5.76, 5.86, -0.09, 0, 'liso', 0xf4f3f0);
  caja(14.06, 14.14, 5.84, 6.5, -0.08, 0, 'liso', 0xf4f3f0);
  // right tiled roof
  tejado([16.4, 6.1, -0.35], [20, 6.1, -0.35], [20, 6.8, 3], [16.4, 6.8, 3], 13);
  tejado([16.4, 6.1, 6], [20, 6.1, 6], [20, 6.8, 3], [16.4, 6.8, 3], 13);
  caja(16.4, 20, 6.78, 6.92, 2.9, 3.1, 'liso', 0xa95636);
  caja(16.4, 20, 6.0, 6.11, -0.33, 0.02, 'liso', W);
  tri([19.98, 6.1, 0], [19.98, 6.8, 3], [19.98, 6.1, 6], 'ladrillo', 0xb98d68);
  tri([16.42, 6.1, -0.3], [16.42, 6.8, 3], [16.42, 6.1, 6], 'liso', W);
  // chimney with tiled cap
  caja(11.5, 12.35, 4.8, 7.95, 0.9, 1.7, 'liso', W);
  caja(11.35, 12.5, 7.95, 8.05, 0.75, 1.85, 'liso', W2);
  {
    const x0 = 11.25, x1 = 12.6, z0 = 0.65, z1 = 1.95, y0 = 8.04, y1 = 8.38;
    const a = [11.8, y1, 1.2], b = [12.05, y1, 1.2], c = [12.05, y1, 1.4], d = [11.8, y1, 1.4];
    tejado([x0, y0, z0], [x1, y0, z0], b, a, 5, 0.06);
    tejado([x1, y0, z0], [x1, y0, z1], c, b, 5, 0.06);
    tejado([x1, y0, z1], [x0, y0, z1], d, c, 5, 0.06);
    tejado([x0, y0, z1], [x0, y0, z0], a, d, 5, 0.06);
    caja(11.78, 12.07, 8.3, 8.48, 1.18, 1.42, 'liso', 0xa95636);
  }

  // main red sign
  caja(11.3, 18, 3.75, 5.12, -0.25, 0, 'liso', RED);
  cuad([11.3, 3.75, -0.25], [18, 3.75, -0.25], [18, 3.75, 0], [11.3, 3.75, 0], 'liso', 0x8e1c20);
  aviso('frente', 12.2, 13.35, 4.08, 4.82, -0.27, 'NIU', { fondo: RED, tinta: 0xffffff });
  aviso('frente', 13.4, 15.3, 4.1, 4.8, -0.27, 'BOGOTÁ', { fondo: RED, tinta: 0xf3c9c9 });
  aviso('frente', 16.1, 17.2, 4.45, 4.75, -0.27, 'Motos', { fondo: RED, tinta: 0xffffff });
  aviso('frente', 16.1, 17.2, 4.15, 4.45, -0.27, 'Eléctricas', { fondo: RED, tinta: 0xffffff });
  // logo: horned triangle
  const L = (a, b, c, d) => cuad([a[0], a[1], -0.28], [b[0], b[1], -0.28], [c[0], c[1], -0.28], [d[0], d[1], -0.28], 'liso', 0xffffff);
  L([11.52, 4.76], [11.64, 4.76], [11.9, 4.24], [11.83, 4.12]);
  L([12.14, 4.76], [12.02, 4.76], [11.76, 4.24], [11.83, 4.12]);
  L([11.62, 4.6], [12.04, 4.6], [12.0, 4.5], [11.66, 4.5]);
  // scooter pictogram
  L([17.35, 4.28], [17.8, 4.28], [17.8, 4.4], [17.35, 4.4]);
  L([17.4, 4.5], [17.62, 4.5], [17.62, 4.72], [17.4, 4.72]);
  L([17.7, 4.4], [17.77, 4.4], [17.72, 4.75], [17.65, 4.75]);

  // upper right window
  ventana('frente', 17.2, 19.3, 4.15, 5.95, 0, { vidrio: GR, marco: 0xe6e6e3, nx: 2 });
  // red flag sign
  caja(19.55, 19.65, 4.2, 5.95, -0.85, 0, 'liso', RED);
  aviso('izq', -0.8, -0.05, 4.7, 5.5, 19.53, 'NIU', { fondo: RED, tinta: 0xffffff });
  aviso('der', -0.8, -0.05, 4.7, 5.5, 19.67, 'NIU', { fondo: RED, tinta: 0xffffff });

  // ground floor
  caja(11.0, 12.35, 0.95, 3.45, -0.06, 0, 'liso', 0x1d1c20);
  aviso('frente', 11.05, 12.3, 2.85, 3.4, -0.08, 'KQi3 Pro', { fondo: 0x1d1c20, tinta: 0xffffff });
  aviso('frente', 11.05, 12.3, 2.3, 2.8, -0.08, 'La ciudad a tus pies', { fondo: 0x1d1c20, tinta: 0xd8d8d8 });
  pano('frente', 11.05, 12.3, 1.0, 1.75, -0.08, 'liso', 0x8f2c2a);
  aviso('frente', 11.05, 12.3, 1.8, 2.15, -0.08, 'NIU', { fondo: RED, tinta: 0xffffff });
  ventana('frente', 13.4, 15.4, 0.8, 3.35, 0, { vidrio: 0x23292e, marco: 0x33373a, nx: 2 });
  caja(14.32, 14.36, 1.6, 2.2, -0.12, 0, 'metal', STEEL);
  caja(15.75, 16.1, 1.9, 2.4, -0.05, 0, 'liso', 0xb9bcbc);
  ventana('frente', 16.45, 19.2, 0.9, 3.35, 0, { vidrio: GL, marco: 0xf4f3f0, grosor: 0.1, nx: 2 });

  // ---------- access ramp, landing and steps ----------
  const RZ = -1.2, H = 0.75;
  cuad([7.05, 0.02, RZ], [12, H, RZ], [12, H, 0], [7.05, 0.02, 0], 'concreto', CONC);
  tri([7.05, 0, RZ], [12, H, RZ], [12, 0, RZ], 'liso', W);
  caja(12, 16.2, 0, H, RZ, 0, 'liso', W);
  techo(12, 16.2, RZ, 0, H + 0.01, 'concreto', CONC);
  for (let i = 0; i < 4; i++) caja(16.2 + i * 0.3, 16.5 + i * 0.3, 0, H - (i + 1) * 0.15, RZ, 0, 'concreto', CONC);
  const floorY = x => x < 12 ? Math.max(0, (x - 7.05) / 4.95 * H) : x <= 16.2 ? H : Math.max(0, H - (x - 16.2) / 1.2 * H);
  const rail = (xa, xb) => {
    for (const h of [0.4, 0.68, 0.96]) {
      const t = h > 0.9 ? 0.06 : 0.04, ya = floorY(xa) + h, yb = floorY(xb) + h;
      cuad([xa, ya, RZ + 0.03], [xb, yb, RZ + 0.03], [xb, yb + t, RZ + 0.03], [xa, ya + t, RZ + 0.03], 'metal', STEEL);
      cuad([xa, ya + t, RZ + 0.03], [xb, yb + t, RZ + 0.03], [xb, yb + t, RZ + 0.09], [xa, ya + t, RZ + 0.09], 'metal', STEEL);
    }
  };
  rail(7.1, 12);
  rail(12, 16.2);
  rail(16.2, 17.35);
  for (const x of [7.1, 8.3, 9.55, 10.8, 12, 13.4, 14.8, 16.14, 17.3])
    caja(x, x + 0.05, Math.max(0, floorY(x) - 0.12), floorY(x) + 1.0, RZ + 0.03, RZ + 0.08, 'metal', STEEL);

  // ---------- party wall and back ----------
  pano('der', 0.05, 5.95, 2.9, 6.1, 19.99, 'ladrillo', 0xb98d68);
  pano('der', 0.0, 0.3, 2.9, 6.1, 19.995, 'liso', W);
  for (const x of [0.6, 2.7, 4.8]) ventana('fondo', x, x + 1.5, 3.8, 4.95, 6 - 0.06, { vidrio: GR, marco: 0xf2f1ee, nx: 2, saliente: 0.05, grosor: 0.07 });
}
