export const medidas = { ancho: 6.0, fondo: 19.5, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e7e0, CREMA = 0xc9b08c, NEGRO = 0x25272b, NEGRO2 = 0x34373c;
  const AZUL = 0x4f86d6, AZUL2 = 0x3c6cb8, GRIS = 0x4b5057, MARRON = 0x6b4c38, VID = 0x39444c;

  // oblique box following the segment (xa,za)-(xb,zb), thickness t
  function barra(xa, za, xb, zb, t, y0, y1, mat, col){
    const dx = xb - xa, dz = zb - za, l = Math.sqrt(dx * dx + dz * dz);
    const nx = -dz / l * t / 2, nz = dx / l * t / 2;
    const e = [[xa + nx, za + nz], [xb + nx, zb + nz], [xb - nx, zb - nz], [xa - nx, za - nz]];
    for (let i = 0; i < 4; i++) {
      const a = e[i], b = e[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    for (const y of [y0, y1]) {
      cuad([e[0][0], y, e[0][1]], [e[1][0], y, e[1][1]], [e[2][0], y, e[2][1]], [e[3][0], y, e[3][1]], mat, col);
    }
  }

  // ---------- front yard ----------
  cuad([0.35, 0.04, 2.85], [5.93, 0.04, 0.2], [5.93, 0.04, 4.25], [2.8, 0.04, 4.25], 'concreto', 0x85827b);
  cuad([0.35, 0.04, 2.85], [2.8, 0.04, 4.25], [2.8, 0.04, 7.2], [2.8, 0.04, 7.1], 'concreto', 0x85827b);

  // ---------- house: two storeys behind the fence ----------
  caja(2.75, 5.98, 0, 6.0, 4.2, 16.5, 'liso', BLANCO);
  caja(1.15, 2.75, 0, 5.4, 10.2, 16.5, 'liso', 0xdedad0);
  caja(0.15, 4.85, 0, 5.4, 14.2, 19.3, 'liso', 0xdedad0);

  // upper front: tan wall, white band under the window
  pano('frente', 2.75, 5.98, 4.1, 6.0, 4.18, 'liso', CREMA);
  caja(3.05, 5.98, 3.0, 4.2, 4.1, 4.2, 'liso', 0xf1efea);
  ventana('frente', 3.15, 5.85, 4.25, 5.7, 4.17, {vidrio: VID, marco: 0xe8e8e4, nx: 4, ny: 1, grosor: 0.08});
  // ground floor, hidden by the fence
  ventana('frente', 4.3, 5.75, 0.9, 2.4, 4.19, {vidrio: VID, marco: 0xe8e8e4, nx: 2, ny: 1});
  caja(3.1, 4.0, 0, 2.3, 4.14, 4.2, 'metal', 0x4a4f55);

  // deep white fascia with brown soffit and sloping roof
  caja(2.72, 5.99, 6.0, 6.9, 3.65, 3.95, 'liso', 0xf2f1ec);
  caja(2.72, 5.99, 5.9, 6.0, 3.68, 4.3, 'liso', MARRON);
  inclinado(2.72, 5.99, 6.88, 3.95, 6.15, 10.2, 'liso', 0xd9d8d2);
  for (const x of [2.74, 5.98]) {
    cuad([x, 6.0, 3.95], [x, 6.0, 10.2], [x, 6.15, 10.2], [x, 6.88, 3.95], 'liso', 0xe6e4dd);
  }
  pano('fondo', 2.74, 5.98, 6.0, 6.15, 10.2, 'liso', 0xe6e4dd);

  // rear roof: parapets and small equipment
  caja(2.75, 2.9, 6.0, 6.3, 10.2, 16.5, 'liso', BLANCO);
  caja(5.83, 5.98, 6.0, 6.3, 10.2, 16.5, 'liso', BLANCO);
  caja(2.9, 5.83, 6.0, 6.3, 16.35, 16.5, 'liso', BLANCO);
  techo(2.9, 5.83, 10.2, 16.35, 6.02, 'concreto', 0x8f8d86);
  techo(0.15, 4.85, 16.5, 19.3, 5.42, 'concreto', 0x8f8d86);
  techo(1.15, 2.75, 10.2, 16.5, 5.42, 'concreto', 0x8f8d86);
  caja(0.15, 4.85, 5.4, 5.65, 19.15, 19.3, 'liso', BLANCO);
  caja(0.15, 0.3, 5.4, 5.65, 14.2, 19.15, 'liso', BLANCO);
  caja(4.7, 4.85, 5.4, 5.65, 16.5, 19.15, 'liso', BLANCO);
  caja(4.3, 5.3, 6.0, 6.8, 12.2, 13.1, 'metal', 0xb4b7b8);

  // side and back windows
  ventana('izq', 4.9, 6.4, 4.25, 5.6, 2.75, {vidrio: VID, marco: 0xe8e8e4, nx: 2, ny: 1});
  ventana('izq', 7.6, 9.0, 4.25, 5.6, 2.75, {vidrio: VID, marco: 0xe8e8e4, nx: 2, ny: 1});
  ventana('izq', 11.2, 12.7, 3.6, 4.8, 1.15, {vidrio: VID, marco: 0xe8e8e4, nx: 2, ny: 1});
  rejilla(0.4, 4.6, 0.4, 5.2, 2, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 19.3, {vidrio: VID, marco: 0xe8e8e4, nx: 2, ny: 1});
  }, {margenX: 0.35, margenY: 0.5});

  // ---------- black sheet-metal fence along the oblique street line ----------
  const fx0 = 0.32, fz0 = 2.82, fx1 = 5.93, fz1 = 0.19;
  const P = t => [fx0 + (fx1 - fx0) * t, fz0 + (fz1 - fz0) * t];
  barra(fx0, fz0, fx1, fz1, 0.08, 0, 3.1, 'metal', NEGRO);
  const n = 30;
  for (let i = 0; i < n; i++) {
    const a = P((i + 0.25) / n), b = P((i + 0.65) / n);
    const enPorton = i >= 7 && i < 23;
    barra(a[0], a[1] - 0.05, b[0], b[1] - 0.05, 0.05, 0.05, enPorton ? 2.3 : 3.0, 'metal', enPorton ? 0x1d1f23 : NEGRO2);
  }
  // gate frame and top rail
  const g0 = P(7 / n), g1 = P(23 / n);
  barra(g0[0], g0[1] - 0.05, g1[0], g1[1] - 0.05, 0.08, 2.32, 2.46, 'metal', 0x3d4046);
  for (const t of [7 / n, 15 / n, 23 / n]) {
    const a = P(t - 0.006), b = P(t + 0.006);
    barra(a[0], a[1] - 0.05, b[0], b[1] - 0.05, 0.08, 0, 2.4, 'metal', 0x3d4046);
  }
  barra(fx0, fz0, fx1, fz1, 0.12, 3.06, 3.16, 'metal', 0x3a3d42);
  // side fences tying back to the house
  barra(5.92, 0.24, 5.92, 4.25, 0.08, 0, 3.1, 'metal', NEGRO);
  barra(0.42, 2.92, 2.8, 7.12, 0.08, 0, 3.1, 'metal', NEGRO);
  // security wire on posts
  for (let i = 0; i <= 8; i++) {
    const a = P(0.01 + i * 0.12), b = P(0.018 + i * 0.12);
    barra(a[0], a[1], b[0], b[1], 0.04, 3.1, 3.5, 'metal', 0x6d7073);
  }
  for (const y of [3.28, 3.46]) barra(fx0, fz0, fx1, fz1, 0.02, y, y + 0.025, 'metal', 0x8b8e90);

  // ---------- blue billboard mast ----------
  const px = 1.75, pz = 3.25, lados = 12;
  const tramos = [[0, 0.36, 7, 0.35, AZUL], [7, 0.32, 13.4, 0.31, AZUL], [13.4, 0.27, 18.2, 0.25, AZUL]];
  for (const [ya, ra, yb, rb, col] of tramos) {
    for (let i = 0; i < lados; i++) {
      const a = i / lados * Math.PI * 2, b = (i + 1) / lados * Math.PI * 2;
      cuad([px + ra * Math.cos(a), ya, pz + ra * Math.sin(a)], [px + ra * Math.cos(b), ya, pz + ra * Math.sin(b)],
           [px + rb * Math.cos(b), yb, pz + rb * Math.sin(b)], [px + rb * Math.cos(a), yb, pz + rb * Math.sin(a)], 'liso', col);
    }
  }
  caja(px - 0.25, px + 0.25, 18.1, 18.25, pz - 0.25, pz + 0.25, 'metal', AZUL2);
  caja(px - 0.42, px + 0.42, 0, 0.3, pz - 0.42, pz + 0.42, 'concreto', 0x8c8982);
  // joint rings
  for (const y of [6.95, 13.35]) caja(px - 0.34, px + 0.34, y, y + 0.1, pz - 0.34, pz + 0.34, 'metal', AZUL2);

  // ---------- billboard running into the depth of the lot ----------
  const ax = 2.45, az = 3.0, bx = 3.85, bz = 13.0;
  const Q = t => [ax + (bx - ax) * t, az + (bz - az) * t];
  barra(ax, az, bx, bz, 0.34, 14.2, 18.5, 'metal', GRIS);
  barra(ax, az, bx, bz, 0.42, 18.44, 18.58, 'metal', 0xc9ccce);
  barra(ax, az, bx, bz, 0.42, 14.1, 14.24, 'metal', AZUL2);
  // sheet joints on both faces
  for (let i = 0; i <= 8; i++) {
    const a = Q(i / 8 * 0.985), b = Q(i / 8 * 0.985 + 0.008);
    barra(a[0], a[1], b[0], b[1], 0.39, 14.2, 18.48, 'metal', 0x3c4046);
  }
  // supporting truss under the panel
  barra(ax, az, bx, bz, 0.2, 13.2, 13.4, 'metal', AZUL);
  const m = 10;
  for (let i = 0; i < m; i++) {
    const a = Q(i / m), b = Q((i + 1) / m), up = i % 2 === 0;
    const y0 = up ? 13.3 : 14.1, y1 = up ? 14.1 : 13.3;
    cuad([a[0], y0, a[1]], [b[0], y1, b[1]], [b[0], y1 + 0.12, b[1]], [a[0], y0 + 0.12, a[1]], 'metal', AZUL);
    const c = Q(i / m + 0.01);
    barra(a[0], a[1], c[0], c[1], 0.12, 13.3, 14.2, 'metal', AZUL);
  }
  // arms from the mast to the panel
  for (const y of [13.2, 14.3, 16.2, 17.8]) caja(px, 2.6, y, y + 0.2, pz - 0.12, pz + 0.12, 'metal', AZUL);
  // diagonal brace from the mast to the truss
  const d = Q(0.4);
  cuad([px, 10.9, pz], [px, 11.15, pz], [d[0], 13.4, d[1]], [d[0], 13.2, d[1]], 'metal', AZUL2);

  // ladder on the mast
  for (const x of [px - 0.2, px + 0.16]) caja(x, x + 0.04, 3.2, 18.2, pz - 0.44, pz - 0.4, 'metal', 0xb9c6da);
  for (let i = 0; i < 36; i++) caja(px - 0.2, px + 0.2, 3.4 + i * 0.41, 3.43 + i * 0.41, pz - 0.44, pz - 0.4, 'metal', 0xb9c6da);
  for (let i = 0; i < 6; i++) caja(px - 0.03, px + 0.03, 3.8 + i * 2.7, 3.86 + i * 2.7, pz - 0.42, pz - 0.2, 'metal', AZUL2);
}
