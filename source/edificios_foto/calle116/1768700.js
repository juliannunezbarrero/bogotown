export const medidas = { ancho: 17.8, fondo: 22, alto: 9.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.8, D = 22;
  const BLANCO = 0xe4e4e2, BLANCO2 = 0xd3d4d4, MARCO = 0x2e2822, OSCURO = 0x24211f;
  const VID = 0x59636b, VIDOSC = 0x2a3136, GRIS = 0x9499a1;
  const F = 'frente';
  const YB = 6.4, YT = 7.9;            // canopy underside and top
  const CX = 8.7, CY = 7.5, R = 2.45, RI = 1.28;
  const XL = CX - RI, XR = CX + RI;    // gap in the canopy under the arch

  // ---------- main volume, roof and parapets ----------
  caja(0, W, 0, 7.2, 0, D, 'liso', BLANCO2);
  techo(0.2, W - 0.2, 0.2, D - 0.2, 7.22, 'concreto', 0x85847f);
  caja(0, 0.2, 7.2, 7.6, 0.2, D, 'liso', BLANCO2);
  caja(W - 0.2, W, 7.2, 7.6, 0.2, D, 'liso', BLANCO2);
  caja(0.2, W - 0.2, 7.2, 7.6, D - 0.2, D, 'liso', BLANCO2);

  // ---------- projecting white canopy ----------
  for (const [a, b] of [[0, XL], [XR, W]]) {
    caja(a, b, YB, YT, -1.4, 0.2, 'liso', BLANCO);
    cuad([a, YB - 0.01, -1.4], [b, YB - 0.01, -1.4], [b, YB - 0.01, 0], [a, YB - 0.01, 0], 'liso', 0x8d827b);
  }
  caja(0, CX - 2.3, 7.72, YT + 0.02, -1.5, -1.38, 'liso', 0xf0f0ee);
  caja(CX + 2.3, W, 7.72, YT + 0.02, -1.5, -1.38, 'liso', 0xf0f0ee);
  // recessed spotlights
  for (const x of [3.2, 13.2, 16]) {
    cuad([x - 0.14, YB - 0.02, -0.85], [x + 0.14, YB - 0.02, -0.85], [x + 0.14, YB - 0.02, -0.57], [x - 0.14, YB - 0.02, -0.57], 'liso', 0x3a3431);
  }

  // ---------- arch ----------
  const P = (r, t, z) => [CX + r * Math.cos(t), CY + r * Math.sin(t), z];
  const anillo = (r0, r1, z, t0, t1, n, mat, col) => {
    for (let i = 0; i < n; i++) {
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
      cuad(P(r0, a, z), P(r1, a, z), P(r1, b, z), P(r0, b, z), mat, col);
    }
  };
  const tubo = (r, z0, z1, t0, t1, n, mat, col) => {
    for (let i = 0; i < n; i++) {
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
      cuad(P(r, a, z0), P(r, a, z1), P(r, b, z1), P(r, b, z0), mat, col);
    }
  };
  const abanico = (r, z, n, mat, col) => {
    for (let i = 0; i < n; i += 2) {
      cuad([CX, CY, z], P(r, Math.PI * i / n, z), P(r, Math.PI * (i + 1) / n, z), P(r, Math.PI * (i + 2) / n, z), mat, col);
    }
  };
  const PI = Math.PI, N = 32;
  anillo(RI, R - 0.02, -1.42, 0, PI, N, 'liso', BLANCO);
  anillo(RI, R - 0.02, 0.2, 0, PI, N, 'liso', BLANCO2);
  tubo(R - 0.02, -1.42, 0.2, 0, PI, N, 'liso', BLANCO);
  tubo(RI, -1.42, 0.2, 0, PI, N, 'liso', BLANCO2);
  // outer moulding, continuing the coping line
  const T0 = 0.09;
  anillo(R - 0.18, R, -1.5, T0, PI - T0, N, 'liso', 0xf0f0ee);
  tubo(R, -1.5, -1.36, T0, PI - T0, N, 'liso', 0xf0f0ee);
  tubo(R - 0.18, -1.5, -1.42, T0, PI - T0, N, 'liso', 0xbfc0c0);
  // thin inner lip
  anillo(RI, RI + 0.09, -1.45, 0, PI, N, 'liso', 0xf0f0ee);
  tubo(RI + 0.09, -1.45, -1.42, 0, PI, N, 'liso', 0xbfc0c0);

  // ---------- glazed barrel vault behind the arch ----------
  const ZV = 12;
  caja(XL, XR, 7.2, CY, 0, ZV, 'liso', BLANCO2);
  tubo(RI, 0.2, ZV, 0, PI, 16, 'vidrio', 0x9fb0bb);
  abanico(RI, ZV, 16, 'vidrio', 0x9fb0bb);
  for (let k = 0; k <= 8; k++) {
    const z = 0.22 + k * (ZV - 0.32) / 8;
    tubo(RI + 0.03, z, z + 0.09, 0, PI, 16, 'metal', MARCO);
  }
  for (let k = 1; k < 6; k++) {
    const t = PI * k / 6;
    cuad(P(RI + 0.03, t - 0.025, 0.2), P(RI + 0.03, t + 0.025, 0.2), P(RI + 0.03, t + 0.025, ZV), P(RI + 0.03, t - 0.025, ZV), 'metal', MARCO);
  }
  // glazed front with concentric dark ribs
  abanico(RI, -0.02, 32, 'vidrio', 0xb4c0c9);
  anillo(RI - 0.09, RI, -0.05, 0, PI, 24, 'metal', MARCO);
  anillo(0.86, 0.93, -0.05, 0, PI, 20, 'metal', MARCO);
  anillo(0.5, 0.56, -0.05, 0, PI, 16, 'metal', MARCO);
  for (let k = 1; k < 6; k++) {
    const t = PI * k / 6;
    cuad(P(0.5, t - 0.04, -0.05), P(RI, t - 0.018, -0.05), P(RI, t + 0.018, -0.05), P(0.5, t + 0.04, -0.05), 'metal', MARCO);
  }

  // ---------- facade: dark metal frame ----------
  pano(F, 0, 17.4, 0, YB, -0.01, 'metal', MARCO);
  caja(0, 17.4, 0, 0.2, -0.32, 0, 'liso', 0x35353a);
  caja(17.4, W, 0, YB, -0.12, 0, 'liso', BLANCO);
  caja(0, 17.4, 3.06, 3.22, -0.09, 0, 'metal', MARCO);
  const v = (a, b, y0, y1, col, o) =>
    ventana(F, a, b, y0, y1, -0.02, Object.assign({vidrio: col, marco: MARCO, grosor: 0.05, saliente: 0.05}, o || {}));
  const persiana = (a, b, y0, y1, n) => {
    pano(F, a, b, y0, y1, -0.03, 'metal', 0x878c8c);
    for (let i = 0; i < n; i++) {
      const y = y0 + (y1 - y0) * (i + 0.3) / n;
      pano(F, a, b, y, y + (y1 - y0) / n * 0.45, -0.04, 'metal', 0xc3c7c5);
    }
  };

  // ---------- left shop: World Bikes Tour ----------
  v(0.08, 1.2, 3.22, 6.38, VID, {ny: 2});
  v(1.2, 5.65, 5.55, 6.38, VID, {nx: 3});
  v(1.2, 5.65, 3.22, 3.95, VIDOSC, {nx: 3});
  v(0.08, 1.9, 0.2, 3.06, VIDOSC);
  v(1.9, 3.75, 0.2, 3.06, 0x1d2225, {nx: 2});
  v(3.75, 5.65, 0.2, 3.06, VIDOSC, {nx: 2});
  aviso(F, 2.0, 3.0, 3.4, 3.85, -0.09, 'SALE', {fondo: 0x2a2d30, tinta: 0xd8342c});
  // sign
  caja(0.95, 5.6, 3.95, 5.6, -0.16, 0, 'liso', 0x2c2625);
  aviso(F, 1.2, 2.68, 4.5, 5.0, -0.17, 'WORLD', {fondo: 0x2c2625, tinta: 0xf2f2f0});
  aviso(F, 3.95, 5.3, 4.5, 5.0, -0.17, 'TOUR', {fondo: 0x2c2625, tinta: 0xf2f2f0});
  pano(F, 1.2, 2.68, 4.36, 4.39, -0.175, 'liso', 0xd8d8d6);
  pano(F, 3.95, 5.3, 4.36, 4.39, -0.175, 'liso', 0xd8d8d6);
  const disco = (cx, cy, r0, r1, z, n, col) => {
    const q = i => {
      const r = i % 2 ? r1 : r0, t = 2 * PI * i / n;
      return [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
    };
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], q(i), q(i + 1), q(i + 2), 'liso', col);
  };
  disco(3.31, 4.75, 0.54, 0.62, -0.18, 48, 0xdedfdd);
  disco(3.31, 4.75, 0.45, 0.45, -0.19, 32, 0x8f9291);
  disco(3.31, 4.75, 0.42, 0.42, -0.2, 32, 0xe9e9e7);
  aviso(F, 2.86, 3.76, 4.59, 4.91, -0.21, 'BIKES', {fondo: 0x2a2626, tinta: 0xffffff});

  // ---------- bay with the left white column ----------
  v(5.65, 7.1, 3.22, 4.8, 0x7d878d);
  v(5.65, 7.1, 4.8, 6.38, 0x7d878d);
  v(5.65, 7.1, 0.2, 3.06, VID);
  persiana(5.72, 6.6, 0.28, 2.98, 18);
  caja(6.65, 7.02, 0.2, 3.06, -0.06, 0, 'liso', 0xdfe1e0);
  caja(6.65, 7.02, 3.22, YB, -0.06, 0, 'liso', 0xdfe1e0);

  // ---------- central entrance ----------
  v(7.1, 8.45, 0.2, 3.06, 0x4a5153);
  v(8.45, 10.4, 0.2, 2.6, 0x343a3c, {nx: 2});
  v(8.45, 10.4, 2.6, 3.06, 0x4a5153);
  const diag = (x0, y0, x1, y1) => {
    const L = Math.hypot(x1 - x0, y1 - y0), dx = -(y1 - y0) / L * 0.022, dy = (x1 - x0) / L * 0.022, z = -0.085;
    cuad([x0 - dx, y0 - dy, z], [x1 - dx, y1 - dy, z], [x1 + dx, y1 + dy, z], [x0 + dx, y0 + dy, z], 'metal', MARCO);
  };
  diag(7.16, 0.28, 8.4, 2.98); diag(7.16, 2.98, 8.4, 0.28);
  diag(8.5, 0.28, 9.4, 2.54); diag(8.5, 2.54, 9.4, 0.28);
  diag(9.45, 0.28, 10.34, 2.54); diag(9.45, 2.54, 10.34, 0.28);
  pano(F, 7.62, 8.28, 1.25, 2.5, -0.095, 'liso', 0xe9ecee);
  pano(F, 7.62, 8.28, 1.25, 1.55, -0.1, 'liso', 0xf0c92c);
  aviso(F, 7.68, 8.22, 1.95, 2.25, -0.1, 'LOCALES', {fondo: 0xe9ecee, tinta: 0x3f6fb0});

  // tall grey panel with its dark tracery
  pano(F, 7.16, 10.34, 3.22, 6.2, -0.03, 'liso', GRIS);
  pano(F, XL, XR, 6.2, CY, -0.03, 'vidrio', 0xa9b5be);
  const linea = (a, b, y0, y1) => pano(F, a, b, y0, y1, -0.06, 'metal', MARCO);
  linea(7.1, 7.18, 3.22, YB); linea(10.32, 10.4, 3.22, YB);
  linea(7.85, 7.92, 3.95, CY); linea(9.52, 9.59, 3.95, CY);
  linea(8.2, 8.25, 6.2, CY); linea(9.17, 9.22, 6.2, CY);
  linea(7.85, 9.59, 3.95, 4.02);
  linea(7.18, 7.85, 5.2, 5.26); linea(9.59, 10.32, 5.2, 5.26);
  linea(7.18, 10.32, 6.17, 6.24);
  linea(XL, XR, CY - 0.04, CY + 0.04);
  linea(XL, XL + 0.07, YB, CY); linea(XR - 0.07, XR, YB, CY);
  pano(F, 7.5, 8.45, 5.0, 5.55, -0.07, 'liso', 0xd9dde0);

  // ---------- right shop, upper floor ----------
  const cols = [10.4, 12.05, 13.72, 15.4, 17.05, 17.4];
  for (let i = 0; i < 5; i++) {
    v(cols[i], cols[i + 1], 3.22, 4.8, i === 4 ? 0x7d878d : VID);
    v(cols[i], cols[i + 1], 4.8, 6.38, i === 4 ? 0x7d878d : 0x68727a);
    if (i > 0 && i < 4) pano(F, cols[i] + 0.06, cols[i + 1] - 0.06, 3.28, 3.62, -0.04, 'liso', 0xb9bfc2);
  }
  caja(10.46, 10.84, 0.2, 3.06, -0.06, 0, 'liso', 0xdfe1e0);
  caja(10.46, 10.84, 3.22, YB, -0.06, 0, 'liso', 0xdfe1e0);
  // stout mullions
  for (const x of [5.65, 7.1, 10.4, 13.72, 17.05]) caja(x - 0.05, x + 0.05, 0.2, YB, -0.11, 0, 'metal', MARCO);

  // ---------- right shop, ground floor ----------
  persiana(10.86, 11.45, 0.25, 3.0, 18);
  pano(F, 11.45, 12.0, 0.25, 3.0, -0.04, 'liso', 0x79aaa0);
  for (let i = 0; i < 5; i++) pano(F, 11.5, 11.95, 0.4 + i * 0.52, 0.62 + i * 0.52, -0.05, 'liso', i % 2 ? 0xb9cfc4 : 0x477a72);
  v(12.05, 13.72, 0.2, 3.06, 0x17302b);
  // fashion poster: simplified figure in a green dress
  cuad([12.3, 0.4, -0.05], [12.85, 0.4, -0.05], [12.68, 1.75, -0.05], [12.42, 1.75, -0.05], 'liso', 0x2f7a5c);
  cuad([12.38, 1.7, -0.052], [12.72, 1.7, -0.052], [12.74, 2.3, -0.052], [12.4, 2.3, -0.052], 'liso', 0x3b8a68);
  pano(F, 12.48, 12.67, 2.32, 2.62, -0.05, 'liso', 0xc59a7c);
  v(13.72, 14.45, 0.2, 3.06, 0x1b1e20);
  aviso(F, 13.82, 14.35, 0.38, 0.62, -0.08, 'HND', {fondo: 0x1b1e20, tinta: 0xc9b04a});
  disco(14.08, 0.84, 0.15, 0.15, -0.08, 12, 0xc9b04a);
  disco(14.08, 0.84, 0.1, 0.1, -0.085, 12, 0x1b1e20);
  v(14.45, 17.05, 0.2, 3.06, VID);
  persiana(14.52, 16.98, 2.4, 3.0, 5);
  pano(F, 14.5, 17.0, 0.25, 2.42, -0.05, 'liso', 0xa8957a);
  for (const x of [15.3, 16.2]) pano(F, x, x + 0.02, 0.25, 2.42, -0.055, 'liso', 0x8d7b62);
  pano(F, 15.15, 15.42, 1.7, 2.05, -0.06, 'liso', 0xeeeeea);
  pano(F, 15.8, 16.5, 1.02, 1.2, -0.06, 'liso', 0xc9bda6);
  v(17.05, 17.4, 0.2, 3.06, 0x7d878d);

  // ---------- security cameras under the canopy ----------
  caja(6.75, 6.87, 6.22, YB, -1.3, -1.05, 'metal', 0x303030);
  caja(17.45, 17.57, 6.22, YB, -1.3, -1.05, 'metal', 0x303030);

  // ---------- plain rear elevation ----------
  rejilla(0.8, W - 0.8, 3.9, 5.7, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0});
  }, {margenX: 0.5, margenY: 0.1});
  pano('fondo', 7.6, 10, 0, 2.7, D, 'metal', 0x70757a);
}
