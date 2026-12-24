export const medidas = { ancho: 9.0, fondo: 17.9, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9eaec, SOMBRA = 0xd5d8dc, TEJA = 0x8f8d89, TEJA2 = 0xa3a19c;
  const NEGRO = 0x1f2124, MARCO = 0x4a423e, VID = 0x39424b, MADERA = 0x5a3b28;

  // Corrugated tile roof: base plane plus raised ribs
  function tejas(x0, x1, y0, z0, y1, z1) {
    inclinado(x0, x1, y0, z0, y1, z1, 'concreto', TEJA);
    const n = Math.max(1, Math.round((x1 - x0) / 0.28));
    const w = (x1 - x0) / n, h = 0.07;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + w * 0.15, b = x0 + (i + 1) * w - w * 0.15, m = (a + b) / 2;
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'concreto', TEJA2);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'concreto', TEJA);
    }
  }
  // Iron bars in front of a window on a 'frente' wall
  function rejas(a0, a1, y0, y1, p, n) {
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, p - 0.09, p + 0.02, 'metal', NEGRO);
    }
    caja(a0, a1, y0 + 0.12, y0 + 0.15, p - 0.09, p + 0.02, 'metal', NEGRO);
    caja(a0, a1, y1 - 0.15, y1 - 0.12, p - 0.09, p + 0.02, 'metal', NEGRO);
  }

  const yAlta = z => 5.95 + 0.12 * (z - 4.95);
  const yBaja = z => 3.15 + 0.17 * (z - 0.1);

  // ---------- Volumes ----------
  caja(0, 9, 0, 5.9, 5.15, 12.45, 'liso', BLANCO);        // two-storey main body
  caja(0, 2.5, 0, 5.72, 3.8, 5.2, 'liso', BLANCO);        // left two-storey wing
  caja(2.5, 9, 0, 3.7, 3.8, 5.2, 'liso', BLANCO);         // low band under tiled roof
  caja(6.5, 9, 0, 3.0, 0.1, 3.85, 'liso', BLANCO);        // front single-storey volume
  caja(0, 3.5, 0, 3.2, 12.4, 17.8, 'liso', SOMBRA);       // rear wing

  // ---------- Main roof ----------
  const zc = 8.9, yc = yAlta(zc), yb = 5.98;
  tejas(0, 2.5, yAlta(3.6), 3.6, yAlta(4.95), 4.95);
  tejas(0, 9, yAlta(4.95), 4.95, yc, zc);
  tejas(0, 9, yb, 12.6, yc, zc);
  caja(0, 9, yc - 0.06, yc + 0.1, zc - 0.12, zc + 0.12, 'concreto', TEJA);
  // Eaves and fascias
  caja(0, 2.5, 5.62, 5.78, 3.6, 3.85, 'liso', SOMBRA);
  caja(2.5, 9, 5.77, 5.94, 4.95, 5.2, 'liso', SOMBRA);
  caja(0, 9, 5.8, 5.97, 12.4, 12.6, 'liso', SOMBRA);
  // Gable infill
  for (const x of [0.01, 8.99]) {
    cuad([x, 5.85, 5.15], [x, yAlta(5.15), 5.15], [x, yc, zc], [x, 5.85, zc], 'liso', BLANCO);
    cuad([x, 5.85, zc], [x, yc, zc], [x, 5.99, 12.45], [x, 5.85, 12.45], 'liso', BLANCO);
  }
  for (const x of [0.01, 2.49]) {
    cuad([x, 5.65, 3.8], [x, yAlta(3.8), 3.8], [x, yAlta(5.2), 5.2], [x, 5.65, 5.2], 'liso', BLANCO);
  }

  // ---------- Lower tiled roof ----------
  tejas(2.5, 6.5, yBaja(3.6), 3.6, yBaja(5.15), 5.15);
  tejas(6.5, 9, yBaja(0.3), 0.3, yBaja(5.15), 5.15);
  caja(2.5, 6.5, 3.56, 3.73, 3.6, 3.85, 'liso', SOMBRA);
  cuad([6.51, 2.95, 0.3], [6.51, yBaja(0.3), 0.3], [6.51, yBaja(3.85), 3.85], [6.51, 2.95, 3.85], 'liso', BLANCO);
  cuad([8.99, 2.95, 0.3], [8.99, yBaja(0.3), 0.3], [8.99, yBaja(5.15), 5.15], [8.99, 2.95, 5.15], 'liso', BLANCO);
  caja(2.5, 9, 3.98, 4.08, 5.07, 5.2, 'liso', SOMBRA);
  // Double moulding on top of the front wall
  caja(6.5, 9, 2.86, 2.95, 0.03, 0.2, 'liso', SOMBRA);
  caja(6.5, 9, 2.95, 3.2, 0.1, 0.32, 'liso', BLANCO);

  // ---------- Stone base ----------
  caja(6.65, 9, 0, 1.05, 0.05, 0.15, 'concreto', 0x8d8069);
  const piedra = [0xb5a486, 0xa39479, 0xc0ae8c, 0x9b8c74, 0xad9a78];
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 6; i++) {
      const w = 2.35 / 6, d = 0.05 * (((i * 3 + j * 5) % 4) - 1.5);
      const a = 6.65 + i * w + 0.02, b = 6.65 + (i + 1) * w - 0.02;
      const y0 = j * 0.35 + 0.02, y1 = (j + 1) * 0.35 - 0.02;
      const e = 0.04 * ((i + j) % 2);
      cuad([a, y0 + e, 0.035], [b, y0 + 0.04 - e, 0.035],
           [Math.min(8.99, b - Math.abs(d) * 0.5), y1 - e, 0.035], [a + Math.abs(d), y1 - 0.04 + e, 0.035],
           'concreto', piedra[(i * 2 + j * 3) % 5]);
    }
  }

  // ---------- Front wall window with grille ----------
  ventana('frente', 7.75, 8.85, 1.85, 2.7, 0.1, {vidrio: VID, marco: 0xd9dbde, nx: 2, ny: 1});
  rejas(7.72, 8.88, 1.82, 2.73, 0.1, 8);

  // ---------- Gate pillar, plinth and iron fence ----------
  caja(6.35, 6.67, 0, 2.85, 0.04, 0.36, 'liso', 0xf0f1f2);
  caja(4.6, 6.4, 0, 0.32, 0.1, 0.3, 'liso', BLANCO);
  caja(4.6, 4.66, 0, 2.6, 0.17, 0.23, 'metal', NEGRO);
  for (let i = 1; i < 14; i++) {
    const x = 4.63 + i * 0.128, alto = i % 2 ? 2.5 : 2.35;
    caja(x - 0.011, x + 0.011, 0.3, alto, 0.19, 0.212, 'metal', NEGRO);
  }
  for (const y of [0.5, 1.3, 2.15]) caja(4.6, 6.4, y, y + 0.035, 0.185, 0.22, 'metal', NEGRO);

  // ---------- Ground floor facade ----------
  ventana('frente', 0.55, 2.05, 1.05, 2.4, 3.8, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  rejas(0.5, 2.1, 1.0, 2.45, 3.8, 10);
  caja(0.45, 2.15, 0.92, 1.0, 3.7, 3.85, 'liso', SOMBRA);
  caja(2.85, 3.95, 0, 2.4, 3.74, 3.85, 'liso', MARCO);
  caja(2.93, 3.87, 0.04, 2.32, 3.71, 3.8, 'liso', MADERA);
  for (let j = 0; j < 3; j++) {
    pano('frente', 3.03, 3.36, 0.2 + j * 0.7, 0.78 + j * 0.7, 3.7, 'liso', 0x6d4a33);
    pano('frente', 3.44, 3.77, 0.2 + j * 0.7, 0.78 + j * 0.7, 3.7, 'liso', 0x6d4a33);
  }
  caja(2.75, 4.05, 0, 0.1, 3.62, 3.82, 'concreto', 0x9c6a58);
  caja(2.4, 2.5, 2.1, 2.4, 3.65, 3.82, 'metal', NEGRO);   // wall lantern
  ventana('frente', 4.7, 6.1, 1.0, 2.4, 3.8, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  rejas(4.65, 6.15, 0.95, 2.45, 3.8, 10);

  // ---------- Upper floor windows ----------
  const altas = [[1.0, 2.05, 3.8, 3, 1], [3.05, 3.95, 5.15, 3, 1], [5.75, 6.85, 5.15, 5, 3], [7.95, 8.9, 5.15, 3, 2]];
  for (const [a, b, p, nx, ny] of altas) {
    ventana('frente', a, b, 4.62, 5.25, p, {vidrio: VID, marco: MARCO, grosor: 0.05, nx, ny});
    caja(a - 0.05, b + 0.05, 4.54, 4.62, p - 0.09, p + 0.03, 'liso', SOMBRA);
  }

  // ---------- White box, camera and service mast ----------
  caja(7.3, 7.8, 3.1, 4.35, 0.6, 0.85, 'liso', 0xdfe2e5);
  caja(7.36, 7.41, 4.35, 4.58, 0.7, 0.75, 'metal', 0xc8cbce);
  caja(7.33, 7.65, 4.55, 4.67, 0.62, 0.76, 'liso', 0xf2f2f2);
  caja(6.68, 6.74, 0, 6.1, 0.0, 0.06, 'metal', 0x34363a);
  caja(6.68, 6.74, 2.7, 2.78, 0.0, 0.15, 'metal', 0x34363a);
  caja(6.68, 6.9, 6.05, 6.11, 0.0, 0.06, 'metal', 0x34363a);
  caja(6.86, 6.9, 5.85, 6.08, 0.0, 0.06, 'metal', 0x34363a);

  // ---------- TV antenna ----------
  caja(1.48, 1.52, 6.3, 7.75, 8.88, 8.92, 'metal', 0x8a8d90);
  caja(1.0, 2.0, 7.55, 7.58, 8.885, 8.915, 'metal', 0x8a8d90);
  for (let i = 0; i < 5; i++) {
    const x = 1.05 + i * 0.22;
    caja(x, x + 0.02, 7.55, 7.575, 8.65, 9.15, 'metal', 0x8a8d90);
  }

  // ---------- Rear facades ----------
  for (const [a, b] of [[4.3, 5.7], [6.9, 8.3]]) {
    ventana('fondo', a, b, 3.9, 5.1, 12.45, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', a, b, 0.95, 2.3, 12.45, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }
  ventana('fondo', 1.0, 2.5, 4.1, 5.1, 12.45, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 0.9, 2.5, 1.0, 2.3, 17.8, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('der', 14.0, 15.6, 1.0, 2.3, 3.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  // Rear wing roof slab and coping
  techo(0, 3.5, 12.5, 17.8, 3.215, 'concreto', 0x9a9994);
  caja(0, 3.5, 3.15, 3.38, 17.66, 17.8, 'liso', SOMBRA);
  caja(0, 0.14, 3.15, 3.38, 12.45, 17.7, 'liso', SOMBRA);
  caja(3.36, 3.5, 3.15, 3.38, 12.45, 17.7, 'liso', SOMBRA);
}
