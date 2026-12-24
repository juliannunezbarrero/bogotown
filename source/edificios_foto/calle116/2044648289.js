export const medidas = { ancho: 5.9, fondo: 20.3, alto: 6.56 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1e20, GRAFITO = 0x34373a, GRIS = 0x8b8f8c, ROJO = 0xa3202a;
  const VERDE = 0x3f6f62, BLANCO = 0xe6e6e2, CLARO = 0xb9bbb6, VID = 0x46545a;
  const XL = 1.7, XR = 5.8, ZR = 1.2, H = 6.5, P1 = 3.75;

  // ---------- main volumes ----------
  caja(XL, XR, 0, P1, ZR, 8.05, 'liso', GRAFITO);
  caja(XL, XR, P1, 6.3, ZR, 8.05, 'metal', GRIS);
  caja(XL, XR, P1, 3.95, 0, ZR, 'metal', NEGRO);
  caja(XL, XR, 6.3, H, 0, 8.05, 'metal', GRAFITO);
  caja(0.15, XR, 0, 4.0, 8, 20.2, 'concreto', 0x9a9a94);

  // ---------- oblique left side ----------
  const L = (z, off) => 1.6 - 0.1875 * z + off;
  const Q = (z0, z1, y0, y1, off, mat, col) => cuad(
    [L(z0, off), y0, z0], [L(z1, off), y0, z1],
    [L(z1, off), y1, z1], [L(z0, off), y1, z0], mat, col);
  Q(0, 8, 0, P1, 0.1, 'liso', GRAFITO);
  Q(0, 8, P1, H, 0.1, 'metal', GRIS);
  cuad([XL, H, 0], [XL, H, 8], [L(8, 0.1), H, 8], [L(4, 0.1), H, 4], 'metal', 0x777b79);
  // green top band and frames
  Q(0, 8, 6.2, H, 0.07, 'metal', VERDE);
  Q(0, 8, 3.95, 4.12, 0.07, 'metal', GRAFITO);
  // upper glazing
  Q(0.25, 5.3, 4.3, 6.1, 0.07, 'vidrio', VID);
  for (let i = 0; i <= 5; i++) {
    const z = 0.2 + i * 1.02;
    Q(z, z + 0.09, 4.2, 6.2, 0.045, 'metal', CLARO);
  }
  Q(0.2, 5.39, 4.22, 4.31, 0.045, 'metal', CLARO);
  Q(0.2, 5.39, 5.5, 5.56, 0.045, 'metal', CLARO);
  Q(0.2, 5.39, 6.1, 6.18, 0.045, 'metal', CLARO);
  // corrugation on the rest of the upper side
  for (let z = 5.6; z < 7.9; z += 0.25) Q(z, z + 0.1, 4.12, 6.2, 0.08, 'metal', 0x757a78);
  // red fascia with lettering
  Q(0, 6, 3.1, P1, 0.065, 'liso', ROJO);
  Q(0, 6, 3.05, 3.11, 0.05, 'metal', NEGRO);
  const lat = 'EXPOLLANTAS';
  for (let i = 0; i < lat.length; i++) {
    const zc = 4.0 - i * 0.28;
    aviso('izq', zc - 0.13, zc + 0.13, 3.24, 3.62, L(zc - 0.13, 0.01), lat[i], {fondo: ROJO, tinta: 0xffffff});
  }
  // workshop openings on the ground floor
  Q(0.7, 3.0, 0.1, 2.95, 0.07, 'vidrio', 0x252b2f);
  Q(3.4, 5.8, 0, 2.95, 0.07, 'metal', 0x4b4e50);
  for (let y = 0.25; y < 2.9; y += 0.27) Q(3.4, 5.8, y, y + 0.04, 0.055, 'metal', 0x2c2e30);
  for (const z of [0.6, 1.8, 3.0, 3.3, 5.8]) Q(z, z + 0.1, 0, 3.05, 0.045, 'metal', ROJO);

  // ---------- front frame ----------
  caja(XL, XL + 0.12, 0, 6.3, 0, 0.12, 'metal', GRAFITO);
  caja(3.92, 4.02, 0, 6.3, 0, 0.12, 'metal', NEGRO);
  caja(XR - 0.12, XR, 0, 6.3, 0, 0.12, 'metal', GRAFITO);
  caja(XR - 0.08, XR, 0, P1, 0.12, ZR, 'liso', GRAFITO);
  caja(XL, XR, 6.24, H + 0.03, -0.05, 0.08, 'metal', VERDE);

  // ---------- recessed ground-floor shopfront ----------
  ventana('frente', 2.0, 2.95, 0.75, 2.6, ZR, {vidrio: 0x2c3438, marco: ROJO, nx: 2, ny: 2});
  ventana('frente', 3.0, 3.88, 0.05, 2.6, ZR, {vidrio: 0x2c3438, marco: ROJO, nx: 2, ny: 1});
  caja(1.95, 2.97, 0, 0.72, 1.05, ZR, 'liso', ROJO);
  for (let i = 0; i < 3; i++) caja(1.95, 2.97, 0.14 + i * 0.2, 0.22 + i * 0.2, 1.03, 1.06, 'liso', BLANCO);
  caja(1.82, 3.92, 2.66, 3.05, 1.08, ZR, 'liso', ROJO);
  ventana('frente', 1.95, 3.88, 3.1, 3.65, ZR, {vidrio: 0x2c3438, marco: NEGRO, nx: 4});
  ventana('frente', 4.15, 5.6, 0.1, 2.5, ZR, {vidrio: 0x30383b, marco: NEGRO, nx: 2, ny: 2});

  // ---------- black metal staircase, two flights ----------
  const N = 9, paso = 1.4 / N, alza = 1.88 / N;
  for (let i = 0; i < N; i++) {
    const xa = 4.05 + i * paso, ya = (i + 1) * alza;
    caja(xa, xa + paso + 0.04, ya - 0.06, ya, 0.14, 0.62, 'metal', NEGRO);
    const xb = 5.45 - (i + 1) * paso, yb = 1.88 + (i + 1) * alza;
    caja(xb - 0.04, xb + paso, yb - 0.06, yb, 0.62, 1.12, 'metal', NEGRO);
  }
  caja(5.4, 5.74, 1.8, 1.88, 0.14, 1.14, 'metal', NEGRO);
  for (const z of [0.14, 0.62]) {
    cuad([4.03, 0, z], [4.28, 0, z], [5.5, 1.88, z], [5.4, 1.96, z], 'metal', NEGRO);
  }
  for (const z of [0.63, 1.12]) {
    cuad([5.5, 1.8, z], [5.5, 2.02, z], [4.03, 3.93, z], [4.03, 3.7, z], 'metal', NEGRO);
  }
  // handrails
  cuad([4.05, 0.98, 0.13], [4.05, 1.04, 0.13], [5.5, 2.92, 0.13], [5.5, 2.86, 0.13], 'metal', NEGRO);
  for (let i = 0; i <= 5; i++) {
    const x = 4.06 + i * 0.28, y = (x - 4.05) * 1.34;
    caja(x, x + 0.03, y, y + 1.0, 0.12, 0.15, 'metal', NEGRO);
  }

  // ---------- upper floor: glazing behind the barred terrace ----------
  rejilla(1.85, 5.7, 4.1, 6.15, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZR, {vidrio: VID, marco: GRAFITO, ny: 2});
  }, {margenX: 0.06, margenY: 0.05});
  for (let x = 1.9; x < 5.65; x += 0.17) caja(x, x + 0.035, 3.95, 6.3, 0.03, 0.065, 'metal', 0xa3a59c);
  caja(XL, XR, 4.9, 4.96, 0.02, 0.08, 'metal', GRAFITO);
  for (let z = 0.25; z < 1.15; z += 0.18) caja(XR - 0.05, XR - 0.015, 3.95, 6.3, z, z + 0.035, 'metal', 0xa3a59c);
  caja(XR - 0.06, XR, 4.9, 4.96, 0.1, ZR, 'metal', GRAFITO);

  // ---------- SERVITECA 24 HORAS sign ----------
  caja(1.65, 3.98, 3.88, 4.82, -0.12, 0.04, 'metal', 0x55585a);
  pano('frente', 1.68, 3.95, 3.91, 4.79, -0.13, 'liso', NEGRO);
  aviso('frente', 1.76, 3.87, 4.42, 4.76, -0.14, 'SERVITECA', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 2.4, 3.24, 4.13, 4.42, -0.14, '24', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 2.35, 3.29, 3.94, 4.13, -0.14, 'HORAS', {fondo: NEGRO, tinta: 0xffffff});

  // ---------- vertical MONTALLANTAS sign at the corner ----------
  caja(1.64, 2.08, 0, 3.86, -0.1, 0.02, 'liso', BLANCO);
  pano('frente', 1.68, 2.04, 0.05, 3.82, -0.11, 'liso', NEGRO);
  const vert = 'MONTALLANTAS';
  for (let i = 0; i < vert.length; i++) {
    const y1 = 3.78 - i * 0.305;
    aviso('frente', 1.72, 2.0, y1 - 0.29, y1, -0.12, vert[i], {fondo: NEGRO, tinta: 0xffffff});
  }

  // ---------- round veterinary logo ----------
  const cx = 2.85, cy = 5.56;
  const disco = (x, y, r, z, col, n) => {
    const d = Math.PI * 2 / n;
    const pt = k => [x + r * Math.cos(k * d), y + r * Math.sin(k * d), z];
    for (let k = 0; k < n; k += 2) cuad([x, y, z], pt(k), pt(k + 1), pt(k + 2), 'liso', col);
  };
  caja(cx - 0.4, cx + 0.4, cy - 0.4, cy + 0.4, -0.06, 0.05, 'metal', NEGRO);
  disco(cx, cy, 0.64, -0.07, BLANCO, 28);
  disco(cx, cy, 0.61, -0.08, 0x111214, 28);
  for (let k = 0; k < 26; k++) {
    if (k === 0 || k === 13) continue;
    const a = k * Math.PI * 2 / 26, c = Math.cos(a), s = Math.sin(a), w = 0.036;
    const p = (r, t) => [cx + r * c - t * s, cy + r * s + t * c, -0.09];
    cuad(p(0.47, -w), p(0.47, w), p(0.55, w), p(0.55, -w), 'liso', BLANCO);
  }
  for (let k = 0; k < 6; k++) {
    const a = Math.PI / 2 + k * Math.PI / 3;
    const px = cx + 0.27 * Math.cos(a), py = cy + 0.27 * Math.sin(a);
    disco(px, py, 0.135, -0.09, BLANCO, 12);
    disco(px, py, 0.05, -0.1, 0x111214, 8);
  }
  disco(cx, cy, 0.1, -0.09, BLANCO, 10);

  // ---------- right side ----------
  for (let z = 1.35; z < 7.9; z += 0.3) {
    if ((z > 2.1 && z < 3.75) || (z > 4.9 && z < 6.55)) continue;
    caja(XR - 0.01, XR + 0.03, 3.95, 6.3, z, z + 0.12, 'metal', 0x9a9e9a);
  }
  ventana('der', 2.3, 3.7, 4.7, 5.9, XR, {vidrio: VID, marco: CLARO, nx: 2});
  ventana('der', 5.1, 6.5, 4.7, 5.9, XR, {vidrio: VID, marco: CLARO, nx: 2});
  caja(XR - 0.01, XR + 0.05, P1, 3.95, 0, 8, 'metal', NEGRO);
  for (let z = 8.1; z < 20.1; z += 2.95) caja(XR - 0.01, XR + 0.05, 0, 4.0, z, z + 0.2, 'concreto', 0x84847e);

  // ---------- roofs ----------
  for (let z = 0.6; z < 8; z += 0.6) caja(XL + 0.05, XR - 0.05, H, H + 0.04, z, z + 0.06, 'metal', 0x6e7371);
  techo(XL, XR, 0.08, 8.05, H + 0.01, 'metal', 0x777b79);
  caja(0.15, 0.3, 4.0, 4.3, 8, 20.2, 'concreto', 0x8d8d87);
  caja(XR - 0.15, XR, 4.0, 4.3, 8.05, 20.2, 'concreto', 0x8d8d87);
  caja(0.3, XR - 0.15, 4.0, 4.3, 20.05, 20.2, 'concreto', 0x8d8d87);
  caja(0.15, XL, 4.0, 4.3, 8, 8.15, 'concreto', 0x8d8d87);
  inclinado(0.3, XR - 0.15, 4.25, 8.05, 4.03, 20.05, 'metal', 0x8f9492);
  for (let x = 0.7; x < 5.5; x += 0.6) {
    cuad([x, 4.27, 8.06], [x + 0.08, 4.27, 8.06], [x + 0.08, 4.05, 20.05], [x, 4.05, 20.05], 'metal', 0x747977);
  }

  // ---------- back ----------
  ventana('fondo', 2.2, 3.6, 4.8, 5.9, 8.05, {vidrio: VID, marco: CLARO, nx: 2});
  ventana('fondo', 4.0, 5.4, 4.8, 5.9, 8.05, {vidrio: VID, marco: CLARO, nx: 2});
  ventana('fondo', 0.8, 2.4, 1.9, 3.1, 20.2, {vidrio: VID, marco: GRAFITO, nx: 2});
  ventana('fondo', 3.4, 5.0, 1.9, 3.1, 20.2, {vidrio: VID, marco: GRAFITO, nx: 2});
}
