export const medidas = { ancho: 50.6, fondo: 119.2, alto: 11 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xaab0b5, JUNTA = 0x8f969c, OSC = 0x33373b, MAD = 0x75604e, MADO = 0x54443a;
  const TECHO = 0x9aa1a6, VID = 0x2b353d, AZUL = 0x1d4a8c, AMAR = 0xe3bf3a, BLANCO = 0xf2f4f5;
  const PAB = 0x7b838a, ZOC = 0x777773;

  // ---------- Main warehouse ----------
  caja(0.1, 28, 0, 8.4, 43, 117.4, 'liso', GRIS);
  caja(28, 31.8, 0, 8.4, 59, 117.4, 'liso', GRIS);
  caja(31.8, 44.7, 0, 6, 110.9, 116.7, 'liso', GRIS);
  caja(31.8, 44.7, 6, 6.2, 110.9, 116.7, 'metal', TECHO);
  // straight parapet towards the street
  caja(0.1, 28, 8.4, 9.4, 43, 43.3, 'liso', GRIS);
  caja(0.1, 28, 9.4, 9.5, 43, 43.35, 'metal', JUNTA);
  // low-pitched metal roof
  const hy = x => 9.2 - 0.8 * (x - 16) / 15.8;
  cuad([0.1, 8.4, 43.3], [16, 9.2, 43.3], [16, 9.2, 117.4], [0.1, 8.4, 117.4], 'metal', TECHO);
  cuad([16, 9.2, 43.3], [28, hy(28), 43.3], [28, hy(28), 117.4], [16, 9.2, 117.4], 'metal', TECHO);
  cuad([28, hy(28), 59], [31.8, 8.4, 59], [31.8, 8.4, 117.4], [28, hy(28), 117.4], 'metal', TECHO);
  cuad([28, 8.4, 59], [31.8, 8.4, 59], [28, hy(28), 59], [28, 8.4, 59], 'liso', GRIS);
  cuad([0.1, 8.4, 117.4], [31.8, 8.4, 117.4], [16, 9.2, 117.4], [0.1, 8.4, 117.4], 'liso', GRIS);
  caja(15.7, 16.3, 9.1, 9.3, 43.3, 117.4, 'metal', JUNTA);
  // panel joints
  for (let x = 9.6; x < 28; x += 1.2) pano('frente', x, x + 0.05, 0, 9.4, 42.98, 'liso', JUNTA);
  for (let z = 46; z < 117; z += 3) pano('izq', z, z + 0.08, 0, 8.4, 0.08, 'liso', JUNTA);
  for (let z = 62; z < 110; z += 3) pano('der', z, z + 0.08, 0, 8.4, 31.82, 'liso', JUNTA);
  for (let x = 3; x < 31; x += 3) pano('fondo', x, x + 0.08, 0, 8.4, 117.42, 'liso', JUNTA);
  // high strip windows on the sides and loading doors
  for (let z = 48; z < 113; z += 9) ventana('izq', z, z + 4.5, 6.2, 7.3, 0.1, {vidrio: VID, marco: OSC, nx: 4, saliente: 0.04});
  for (let z = 63; z < 106; z += 9) ventana('der', z, z + 4.5, 6.2, 7.3, 31.8, {vidrio: VID, marco: OSC, nx: 4});
  pano('der', 82, 86.5, 0, 4.6, 31.84, 'metal', 0x6b7278);
  pano('fondo', 6, 10.5, 0, 4.6, 117.45, 'metal', 0x6b7278);
  pano('fondo', 20, 24.5, 0, 4.6, 117.45, 'metal', 0x6b7278);

  // ---------- Oblique right wing with yellow end ----------
  const H = 9.4;
  const A = [34.2, 38.9], B = [41.1, 31.9], C = [50.3, 39.1], D = [28, 58.75];
  const muro = (p, q, y0, y1, m, c) => cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], m, c);
  caja(28, 40, 0, 9.2, 43, 48, 'liso', GRIS);
  muro([28, 43], [34.2, 43], 0, H, 'liso', GRIS);
  muro([34.2, 43], A, 0, H, 'liso', GRIS);
  muro(A, B, 0, H, 'liso', GRIS);
  muro(B, C, 0, H, 'liso', AMAR);
  muro(C, D, 0, H, 'liso', GRIS);
  muro([28, 43], D, 8.4, H, 'liso', GRIS);
  cuad([34.2, H, 38.9], [41.1, H, 31.9], [50.3, H, 39.1], [34.2, H, 53.29], 'metal', TECHO);
  cuad([28, H, 43], [34.2, H, 43], [34.2, H, 53.29], [28, H, 58.75], 'metal', TECHO);
  // joints and coping, slightly proud of the oblique walls
  const franja = (p, q, t0, t1, y0, y1, ox, oz, c) => {
    const f = t => [p[0] + (q[0] - p[0]) * t + ox, p[1] + (q[1] - p[1]) * t + oz];
    muro(f(t0), f(t1), y0, y1, 'liso', c);
  };
  for (let i = 1; i < 8; i++) franja(A, B, i / 8, i / 8 + 0.006, 0, H, -0.02, -0.02, JUNTA);
  for (let i = 1; i < 10; i++) franja(B, C, i / 10, i / 10 + 0.005, 0, H, 0.015, -0.02, 0xc4a22e);
  for (let i = 1; i < 20; i++) franja(C, D, i / 20, i / 20 + 0.003, 0, H, 0.015, 0.02, JUNTA);
  franja(A, B, 0, 1, 9.2, H, -0.03, -0.03, JUNTA);
  franja(B, C, 0, 1, 9.2, H, 0.02, -0.03, 0xc4a22e);
  franja(A, B, 0, 1, 0, 0.5, -0.03, -0.03, ZOC);
  franja(B, C, 0, 1, 0, 0.5, 0.02, -0.03, ZOC);

  // ---------- Timber-clad entrance portico ----------
  const zp = 40.15;
  caja(13, 16.2, 0, 7.6, zp, 43, 'liso', MAD);
  caja(23.8, 27, 0, 7.6, zp, 43, 'liso', MAD);
  caja(16.2, 23.8, 4.5, 7.6, zp, 43, 'liso', MAD);
  caja(12.9, 27.1, 7.6, 7.8, zp - 0.08, 43, 'metal', OSC);
  caja(12.88, 13, 0, 7.6, zp - 0.08, 43, 'metal', OSC);
  caja(27, 27.12, 0, 7.6, zp - 0.08, 43, 'metal', OSC);
  for (let y = 0.3; y < 7.5; y += 0.3) {
    if (y < 4.45) {
      pano('frente', 13, 16.2, y, y + 0.04, zp - 0.015, 'liso', MADO);
      pano('frente', 23.8, 27, y, y + 0.04, zp - 0.015, 'liso', MADO);
    } else pano('frente', 13, 27, y, y + 0.04, zp - 0.015, 'liso', MADO);
  }
  // recessed glazed entrance
  caja(16.2, 23.8, 0, 4.5, 42.2, 43, 'liso', OSC);
  ventana('frente', 16.3, 18.6, 0.1, 4.4, 42.2, {vidrio: VID, marco: OSC, nx: 2, ny: 2});
  ventana('frente', 18.7, 21.3, 0.1, 2.9, 42.2, {vidrio: 0x3b4a54, marco: 0x9aa1a6, nx: 2});
  ventana('frente', 18.7, 21.3, 3, 4.4, 42.2, {vidrio: VID, marco: OSC, nx: 2});
  ventana('frente', 21.4, 23.7, 0.1, 4.4, 42.2, {vidrio: VID, marco: OSC, nx: 2, ny: 2});
  caja(16.2, 23.8, 4.35, 4.5, zp - 0.05, zp + 0.1, 'metal', OSC);
  // lettering and bird logo
  aviso('frente', 18, 24.9, 6.05, 7.05, zp - 0.04, 'LAGOS DE TORCA', {fondo: MAD, tinta: BLANCO});
  aviso('frente', 18, 24.9, 5.3, 5.95, zp - 0.04, 'ATENCIÓN AL CIUDADANO', {fondo: MAD, tinta: BLANCO});
  const zl = zp - 0.05;
  cuad([25.1, 6.0, zl], [25.9, 6.1, zl], [26.6, 6.9, zl], [25.7, 6.5, zl], 'liso', BLANCO);
  cuad([25.5, 6.1, zl], [26.0, 5.5, zl], [26.1, 5.9, zl], [25.95, 6.3, zl], 'liso', BLANCO);
  cuad([25.1, 6.5, zl], [25.6, 6.3, zl], [25.9, 6.4, zl], [25.5, 6.55, zl], 'liso', BLANCO);

  // ---------- Lean-to beside the portico, falling to the right ----------
  const zn = 40.6;
  caja(27.12, 34.15, 0, 4.7, zn, 43, 'liso', GRIS);
  cuad([27.12, 4.7, zn], [34.15, 4.7, zn], [34.15, 4.9, zn], [27.12, 7, zn], 'liso', GRIS);
  cuad([34.15, 4.7, zn], [34.15, 4.7, 43], [34.15, 4.9, 43], [34.15, 4.9, zn], 'liso', GRIS);
  cuad([27.12, 7.02, zn - 0.3], [34.15, 4.92, zn - 0.3], [34.15, 4.92, 43], [27.12, 7.02, 43], 'metal', TECHO);
  cuad([27.12, 6.78, zn - 0.3], [34.15, 4.68, zn - 0.3], [34.15, 4.92, zn - 0.3], [27.12, 7.02, zn - 0.3], 'metal', OSC);
  rejilla(27.4, 33.9, 0.2, 3.2, 4, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, zn, {vidrio: VID, marco: OSC, ny: 2}), {margenX: 0.08, margenY: 0});
  for (let x = 28.2; x < 34; x += 1.1) pano('frente', x, x + 0.04, 3.4, 4.7, zn - 0.02, 'liso', JUNTA);

  // side door on the warehouse, left of the portico
  pano('frente', 10.2, 11.4, 0, 2.4, 42.95, 'metal', 0x5e656b);

  // ---------- Long low pavilion on the left ----------
  caja(0.3, 8, 0, 3.4, 1.2, 43, 'liso', PAB);
  caja(0.1, 8.6, 3.4, 4.1, 0.5, 42.95, 'metal', 0x858e96);
  caja(0.1, 8.62, 4.1, 4.18, 0.48, 42.95, 'metal', 0x656d74);
  techo(0.4, 8.3, 0.8, 42.7, 4.2, 'concreto', 0x8d9194);
  // glazed street front
  rejilla(3.1, 7.9, 0.15, 3.2, 3, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 1.2, {vidrio: VID, marco: OSC, ny: 2}), {margenX: 0.05, margenY: 0});
  // glazed courtyard side with columns in front
  rejilla(1.6, 39.6, 0.15, 3.2, 16, 1, (a0, a1, y0, y1, i) => {
    if (i % 5 === 4) pano('der', a0, a1, y0, y1, 8.02, 'liso', 0x5b636a);
    else ventana('der', a0, a1, y0, y1, 8, {vidrio: VID, marco: OSC, nx: 2});
  }, {margenX: 0.06, margenY: 0});
  for (let i = 0; i <= 8; i++) {
    const z = 0.9 + i * 4.85;
    caja(8.3, 8.45, 0, 3.4, z, z + 0.15, 'metal', OSC);
  }
  for (let z = 5; z < 40; z += 6) ventana('izq', z, z + 2.4, 1.6, 2.7, 0.3, {vidrio: VID, marco: OSC, nx: 2});
  // white sponsor sign standing on the roof edge
  caja(8.3, 8.45, 4.1, 5.2, 9, 35, 'liso', BLANCO);
  aviso('der', 27, 34.6, 4.25, 5.1, 8.48, 'LAGOS DE TORCA', {fondo: BLANCO, tinta: 0x2389a8});
  const logos = [0x3a9a4a, 0xd8432f, 0x2c66b0, 0xe58a2c, 0xc23a3a, 0x5a6670];
  logos.forEach((c, i) => pano('der', 10.4 + i * 2.6, 11.7 + i * 2.6, 4.45, 4.9, 8.48, 'liso', c));
  caja(3.6, 8.3, 4.1, 5.2, 0.8, 0.95, 'liso', BLANCO);
  aviso('frente', 3.8, 8.1, 4.25, 5.1, 0.77, 'LAGOS DE TORCA', {fondo: BLANCO, tinta: 0x2389a8});
  // rooftop units
  caja(2.5, 4.5, 4.18, 5, 14, 16, 'metal', 0x9da3a7);
  caja(2.5, 4.5, 4.18, 5, 27, 29, 'metal', 0x9da3a7);

  // ---------- Blue welcome totem ----------
  const zt = 0.45;
  caja(0.15, 2.95, 0, 11, zt, 1.3, 'liso', AZUL);
  const zf = zt - 0.02;
  const tri = (a, b, c, col) => cuad([a[0], a[1], zf], [b[0], b[1], zf], [c[0], c[1], zf], [a[0], a[1], zf], 'liso', col);
  tri([0.15, 11], [0.95, 11], [0.15, 10.2], 0x6fc0dc);
  tri([1.0, 11], [1.8, 11], [1.4, 10.55], BLANCO);
  tri([1.9, 11], [2.95, 11], [2.95, 10.1], 0x3f8fc4);
  tri([0.15, 0], [1.5, 0], [0.15, 1.5], 0x6fc0dc);
  tri([1.5, 0], [2.95, 0], [2.95, 1.6], 0x3f8fc4);
  tri([0.8, 1.0], [1.5, 0.2], [2.1, 1.0], BLANCO);
  tri([0.3, 1.9], [1.2, 1.3], [1.2, 2.2], 0x2f74b5);
  tri([1.9, 2.3], [2.7, 1.7], [2.7, 2.5], 0x6fc0dc);
  // totem bird
  tri([0.8, 9.5], [1.7, 9.6], [2.1, 10.3], BLANCO);
  tri([1.2, 9.55], [1.7, 9.6], [1.7, 9.1], BLANCO);
  aviso('frente', 0.6, 2.6, 8.4, 9.0, zf, 'TORCA', {fondo: AZUL, tinta: BLANCO});
  aviso('frente', 0.3, 2.8, 6.7, 7.2, zf, 'VIVE LA', {fondo: AZUL, tinta: BLANCO});
  aviso('frente', 0.3, 2.8, 6.1, 6.6, zf, 'EXPERIENCIA', {fondo: AZUL, tinta: BLANCO});
  aviso('frente', 0.3, 2.8, 5.5, 6.0, zf, 'DE LA NUEVA', {fondo: AZUL, tinta: BLANCO});
  aviso('frente', 0.3, 2.8, 4.9, 5.4, zf, 'BOGOTÁ', {fondo: AZUL, tinta: BLANCO});
  aviso('frente', 0.25, 2.85, 3.6, 4.3, zf, 'BIENVENIDOS', {fondo: AZUL, tinta: BLANCO});
}
