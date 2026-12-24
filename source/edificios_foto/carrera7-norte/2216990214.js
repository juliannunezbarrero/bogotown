export const medidas = { ancho: 15.4, fondo: 27.4, alto: 4.02 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa67d69, BR2 = 0x97705f, BR3 = 0xb58c76, TEJA = 0x8b6c65, TEJA2 = 0x7d5f59;
  const HIERRO = 0x3b3639, HIERRO2 = 0x4a4447, PIEDRA = 0xa9a198;

  // ---------- ground slab of the entrance court ----------
  caja(0, 8.8, 0, 0.05, 0.1, 4.6, 'concreto', 0x8d8a86);

  // ---------- ENTRANCE PORTAL ----------
  const xa = 1.2, xb = 4.5, cx = 2.85, rx = 1.65, ys = 2.3, ry = 0.7, yt = 3.5, zp = 0.9;
  caja(0.12, xa, 0, yt, 0, zp, 'ladrillo', BR);
  caja(xb, 5.6, 0, yt, 0, zp, 'ladrillo', BR);

  // arched opening: spandrel front/back and soffit
  const N = 20;
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
    const x0 = cx + rx * Math.cos(t0), x1 = cx + rx * Math.cos(t1);
    const y0 = ys + ry * Math.sin(t0), y1 = ys + ry * Math.sin(t1);
    cuad([x0, y0, 0], [x1, y1, 0], [x1, yt, 0], [x0, yt, 0], 'ladrillo', BR);
    cuad([x0, y0, zp], [x1, y1, zp], [x1, yt, zp], [x0, yt, zp], 'ladrillo', BR);
    cuad([x0, y0, 0], [x1, y1, 0], [x1, y1, zp], [x0, y0, zp], 'ladrillo', BR3);
  }
  // radial brick ring
  const V = 38, g = 0.28;
  for (let i = 0; i < V; i++) {
    const t0 = Math.PI * (1 - i / V), t1 = Math.PI * (1 - (i + 1) / V);
    const c0 = Math.cos(t0), c1 = Math.cos(t1), s0 = Math.sin(t0), s1 = Math.sin(t1);
    cuad([cx + rx * c0, ys + ry * s0, -0.015], [cx + rx * c1, ys + ry * s1, -0.015],
         [cx + (rx + g) * c1, ys + (ry + g) * s1, -0.015], [cx + (rx + g) * c0, ys + (ry + g) * s0, -0.015],
         'liso', i % 2 ? 0xb18a75 : 0x9a7462);
  }

  // brick cornice courses
  caja(0.08, 5.64, 3.42, 3.48, -0.05, zp + 0.05, 'ladrillo', BR3);
  caja(0.04, 5.68, 3.48, 3.55, -0.1, zp + 0.1, 'ladrillo', BR2);

  // hipped clay-tile roof
  const ex0 = 0, ex1 = 5.72, rx0 = 0.5, rx1 = 5.22, ye = 3.6, yr = 3.97, zf = -0.18, zb = 1.08, zr = 0.45;
  caja(ex0, ex1, 3.54, ye, zf, zb, 'liso', TEJA2);
  const T = 30;
  for (let i = 0; i < T; i++) {
    const a = i / T, b = (i + 1) / T, col = i % 2 ? TEJA : TEJA2;
    const e0 = ex0 + (ex1 - ex0) * a, e1 = ex0 + (ex1 - ex0) * b;
    const r0 = rx0 + (rx1 - rx0) * a, r1 = rx0 + (rx1 - rx0) * b;
    cuad([e0, ye, zf], [e1, ye, zf], [r1, yr, zr], [r0, yr, zr], 'liso', col);
    cuad([e0, ye, zb], [e1, ye, zb], [r1, yr, zr], [r0, yr, zr], 'liso', col);
  }
  cuad([ex0, ye, zf], [ex0, ye, zr], [ex0, ye, zb], [rx0, yr, zr], 'liso', TEJA);
  cuad([ex1, ye, zf], [ex1, ye, zr], [ex1, ye, zb], [rx1, yr, zr], 'liso', TEJA);
  caja(rx0 - 0.03, rx1 + 0.03, yr - 0.07, yr + 0.04, zr - 0.08, zr + 0.08, 'liso', 0x94756c);

  // left pilaster with stone cap
  caja(0.35, 0.9, 0, 2.2, -0.14, 0.02, 'ladrillo', BR);
  caja(0.29, 0.96, 2.2, 2.42, -0.2, 0.02, 'concreto', 0x7d6c69);
  // right pilaster strip
  caja(5.2, 5.6, 0, 2.2, -0.06, 0.02, 'ladrillo', BR2);

  // address plate
  caja(0.4, 0.86, 2.62, 2.84, -0.03, 0.01, 'metal', 0x24465a);
  aviso('frente', 0.41, 0.85, 2.76, 2.83, -0.036, 'CARRERA 7', {fondo: 0x24465a, tinta: 0xffffff});
  aviso('frente', 0.41, 0.85, 2.63, 2.76, -0.036, '174 - 80', {fondo: 0x1d3d50, tinta: 0xffffff});

  // ZARAUZ stone plaque
  caja(2.33, 3.33, 3.12, 3.42, -0.05, 0.01, 'concreto', PIEDRA);
  aviso('frente', 2.36, 3.3, 3.15, 3.39, -0.056, 'ZARAUZ', {fondo: 0xaba399, tinta: 0x5a504c});

  // school shield
  const sx0 = 4.86, sx1 = 5.5, sm = 5.18;
  const escudo = (d, z, col) => {
    cuad([sx0 - d, 2.48, z], [sx1 + d, 2.48, z], [sx1 + d, 3.28 + d, z], [sx0 - d, 3.28 + d, z], 'liso', col);
    cuad([sx0 - d, 2.48, z], [sm, 2.36 - d, z], [sx1 + d, 2.48, z], [sm, 2.48, z], 'liso', col);
  };
  caja(sx0, sx1, 2.48, 3.28, -0.06, 0.01, 'liso', 0x232c55);
  escudo(0.03, -0.062, 0xc79a4a);
  escudo(0, -0.068, 0x232c55);
  const penta = (r0, r1, z, col) => {
    for (let i = 0; i < 5; i++) {
      const a = Math.PI / 2 + i * Math.PI * 0.4, b = a + Math.PI * 0.4;
      const p = (r, t) => [sm + r * Math.cos(t), 3.01 + r * Math.sin(t), z];
      cuad(p(r0, a), p(r1, a), p(r1, b), p(r0, b), 'liso', col);
    }
  };
  penta(0.15, 0.235, -0.074, 0xd9663a);
  penta(0.05, 0.11, -0.074, 0xd9663a);
  aviso('frente', sx0 + 0.05, sx1 - 0.05, 2.69, 2.77, -0.074, 'COLEGIO', {fondo: 0x232c55, tinta: 0xe3b765});
  aviso('frente', sx0 + 0.02, sx1 - 0.02, 2.59, 2.69, -0.074, 'CLAUSTRO', {fondo: 0x232c55, tinta: 0xe3b765});
  aviso('frente', sx0 + 0.05, sx1 - 0.05, 2.5, 2.59, -0.074, 'MODERNO', {fondo: 0x232c55, tinta: 0xe3b765});

  // ---------- IRON GATE (recessed) ----------
  const zg = 0.5;
  caja(xa, xb, 0.04, 2.24, zg, zg + 0.05, 'metal', HIERRO);
  caja(xa, xb, 2.22, 2.3, zg - 0.03, zg + 0.07, 'metal', HIERRO2);
  caja(xa, xb, 0.04, 0.14, zg - 0.03, zg + 0.06, 'metal', HIERRO2);
  caja(xa, xa + 0.06, 0, 2.3, zg - 0.04, zg + 0.07, 'metal', HIERRO2);
  caja(xb - 0.06, xb, 0, 2.3, zg - 0.04, zg + 0.07, 'metal', HIERRO2);
  caja(2.12, 2.2, 0.04, 2.3, zg - 0.04, zg + 0.07, 'metal', HIERRO2);
  // barred pedestrian leaf on the left
  for (let i = 1; i < 9; i++) {
    const x = xa + 0.06 + i * 0.096;
    caja(x - 0.012, x + 0.012, 0.9, 2.22, zg - 0.03, zg + 0.01, 'metal', 0x5a5356);
  }
  caja(xa + 0.06, 2.12, 0.86, 0.93, zg - 0.035, zg + 0.01, 'metal', HIERRO2);
  caja(xa + 0.06, 2.12, 1.86, 1.91, zg - 0.035, zg + 0.01, 'metal', HIERRO2);
  // sheet seams on the vehicle leaf
  for (let i = 1; i < 12; i++) {
    const x = 2.2 + i * 0.187;
    caja(x - 0.008, x + 0.008, 0.14, 2.22, zg - 0.012, zg + 0.01, 'metal', 0x2e2a2d);
  }
  caja(2.2, xb - 0.06, 0.82, 0.87, zg - 0.02, zg + 0.01, 'metal', HIERRO2);
  // scrollwork crest
  const aro = (x, y, r, a0, a1, n) => {
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n, q = r - 0.022;
      cuad([x + r * Math.cos(a), y + r * Math.sin(a), zg], [x + r * Math.cos(b), y + r * Math.sin(b), zg],
           [x + q * Math.cos(b), y + q * Math.sin(b), zg], [x + q * Math.cos(a), y + q * Math.sin(a), zg], 'metal', HIERRO2);
    }
  };
  for (let i = 0; i < 8; i++) {
    const x = 1.62 + i * 0.351;
    aro(x, 2.29, 0.175, 0, Math.PI, 8);
    aro(x - 0.075, 2.36, 0.07, 0, Math.PI * 2, 8);
    aro(x + 0.075, 2.36, 0.07, 0, Math.PI * 2, 8);
  }
  caja(cx - 0.012, cx + 0.012, 2.29, 2.72, zg - 0.01, zg + 0.015, 'metal', HIERRO2);

  // no-parking sign
  caja(2.5, 2.94, 1.42, 1.98, zg - 0.045, zg + 0.01, 'liso', 0xe6e4e4);
  aviso('frente', 2.63, 2.81, 1.67, 1.88, zg - 0.05, 'P', {fondo: 0xe6e4e4, tinta: 0x222222});
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8, b = (i + 1) * Math.PI / 8, p = (r, t) => [2.72 + r * Math.cos(t), 1.775 + r * Math.sin(t), zg - 0.055];
    cuad(p(0.135, a), p(0.17, a), p(0.17, b), p(0.135, b), 'liso', 0xc8382f);
  }
  cuad([2.61, 1.865, zg - 0.056], [2.63, 1.885, zg - 0.056], [2.83, 1.685, zg - 0.056], [2.81, 1.665, zg - 0.056], 'liso', 0xc8382f);
  aviso('frente', 2.52, 2.92, 1.51, 1.58, zg - 0.05, 'PROHIBIDO', {fondo: 0xe6e4e4, tinta: 0x222222});
  aviso('frente', 2.52, 2.92, 1.44, 1.51, zg - 0.05, 'PARQUEAR', {fondo: 0xe6e4e4, tinta: 0x222222});

  // ---------- LOWER STREET WALL ----------
  caja(5.6, 8.8, 0, 3.0, 0.12, 0.42, 'ladrillo', BR2);
  caja(5.6, 8.8, 3.0, 3.1, 0.07, 0.47, 'ladrillo', 0x8a6556);
  caja(8.45, 8.8, 0, 3.0, 0.04, 0.14, 'ladrillo', BR);
  // small window with projecting brick surround
  caja(6.5, 7.8, 1.08, 1.18, 0.02, 0.14, 'ladrillo', BR3);
  caja(6.5, 7.8, 1.9, 2.0, 0.04, 0.14, 'ladrillo', BR3);
  ventana('frente', 6.6, 7.7, 1.18, 1.9, 0.12, {vidrio: 0x8fa0aa, marco: 0x2b2829, nx: 2, ny: 1});

  // ---------- COURT SIDE WALLS ----------
  caja(0, 0.2, 0, 2.6, zp, 4.6, 'ladrillo', BR2);
  caja(8.6, 8.8, 0, 2.6, 0.42, 4.6, 'ladrillo', BR2);

  // ---------- FRONT PAVILION, gable facing the street ----------
  const h0 = 4.6, h1 = 12.4, he = 2.6, hr = 3.55, xr = 4.7;
  caja(0, 8.8, 0, he, h0, h1, 'ladrillo', BR);
  for (const z of [h0, h1]) cuad([0, he, z], [xr, he, z], [8.8, he, z], [xr, hr, z], 'ladrillo', BR);
  const zo = h0 - 0.35, R = 13;
  for (let i = 0; i < R; i++) {
    const a = zo + (h1 - zo) * i / R, b = zo + (h1 - zo) * (i + 1) / R, col = i % 2 ? 0xa39aa3 : 0x968d97;
    cuad([0, he + 0.03, a], [0, he + 0.03, b], [xr, hr + 0.03, b], [xr, hr + 0.03, a], 'liso', col);
    cuad([8.8, he + 0.03, a], [8.8, he + 0.03, b], [xr, hr + 0.03, b], [xr, hr + 0.03, a], 'liso', col);
  }
  cuad([0, he - 0.08, zo], [0, he + 0.03, zo], [xr, hr + 0.03, zo], [xr, hr - 0.08, zo], 'liso', 0x6d5548);
  cuad([8.8, he - 0.08, zo], [8.8, he + 0.03, zo], [xr, hr + 0.03, zo], [xr, hr - 0.08, zo], 'liso', 0x6d5548);
  caja(xr - 0.09, xr + 0.09, hr - 0.03, hr + 0.08, zo, h1, 'liso', 0x857b84);
  ventana('frente', 0.7, 2.7, 0.9, 2.2, h0, {vidrio: 0x71828c, marco: 0x4a3a32, nx: 3, ny: 1});
  ventana('frente', 5.5, 8.1, 0.9, 2.2, h0, {vidrio: 0x71828c, marco: 0x4a3a32, nx: 4, ny: 1});
  caja(3.5, 4.6, 0.05, 2.2, h0 - 0.05, h0 + 0.02, 'liso', 0x573f33);
  ventana('fondo', 1.2, 2.8, 1.0, 2.1, h1, {vidrio: 0x71828c, marco: 0x4a3a32, nx: 2});
  ventana('fondo', 4.4, 6.0, 1.0, 2.1, h1, {vidrio: 0x71828c, marco: 0x4a3a32, nx: 2});

  // ---------- MIDDLE LINK ----------
  const hb = 2.85;
  caja(7.25, 8.8, 0, hb, 12.4, 13.0, 'ladrillo', BR2);
  caja(7.25, 12.3, 0, hb, 13.0, 18.12, 'ladrillo', BR2);
  caja(7.25, 12.3, hb, hb + 0.12, 13.0, 18.12, 'concreto', 0x9b948b);
  ventana('frente', 9.5, 11.6, 1.0, 2.2, 13.0, {vidrio: 0x71828c, marco: 0x4a3a32, nx: 3});
  ventana('der', 13.7, 15.2, 1.0, 2.2, 12.3, {vidrio: 0x71828c, marco: 0x4a3a32, nx: 2});
  ventana('der', 15.9, 17.4, 1.0, 2.2, 12.3, {vidrio: 0x71828c, marco: 0x4a3a32, nx: 2});
  ventana('izq', 14.4, 16.6, 1.0, 2.2, 7.25, {vidrio: 0x71828c, marco: 0x4a3a32, nx: 3});

  // ---------- REAR VOLUME, following the oblique outline ----------
  const hc = 3.1;
  const P = [[7.25, 18.52], [0.12, 21.03], [0.05, 24.15], [5.28, 24.05], [5.22, 27.33], [15.3, 25.35], [15.3, 18.44], [12.3, 18.12]];
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], hc, b[1]], [a[0], hc, a[1]], 'ladrillo', BR);
  }
  const losa = (a, b, c, d) => cuad([P[a][0], hc, P[a][1]], [P[b][0], hc, P[b][1]], [P[c][0], hc, P[c][1]], [P[d][0], hc, P[d][1]], 'concreto', 0x9b948b);
  losa(0, 1, 2, 3);
  losa(0, 3, 4, 5);
  losa(0, 5, 6, 7);
  for (let i = 0; i < 3; i++) {
    const z = 19.1 + i * 2.05;
    ventana('der', z, z + 1.5, 1.0, 2.3, 15.3, {vidrio: 0x71828c, marco: 0x4a3a32, nx: 2});
  }
  // windows on the oblique back wall
  const q = (t, y) => [P[4][0] + (P[5][0] - P[4][0]) * t, y, P[4][1] + (P[5][1] - P[4][1]) * t + 0.02];
  for (let i = 0; i < 4; i++) {
    const t = 0.08 + i * 0.23;
    cuad(q(t, 1.0), q(t + 0.15, 1.0), q(t + 0.15, 2.3), q(t, 2.3), 'vidrio', 0x71828c);
  }
}
