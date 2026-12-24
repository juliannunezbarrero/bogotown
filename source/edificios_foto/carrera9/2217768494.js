export const medidas = { ancho: 14.8, fondo: 10.8, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TERRA = 0xcf8468, TERRA2 = 0xb96f56, BLANCO = 0xebe9e4, TEJA = 0xb5654a, TEJA2 = 0xc87a5c;
  const ROJO = 0xb8493f, ROJO2 = 0xcb5f52, OSCURO = 0x3b342e, VID = 0x5c6a70, MARCO = 0x4a4038, LETRA = 0xf7f5ef;
  const ZR = 5.5, ZB = 10.35;

  // tiled slope with raised barrel tiles; (ya, za) low edge, (yb, zb) high edge
  function tejas(x0, x1, ya, za, yb, zb, c1, c2, paso) {
    cuad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], 'liso', c1);
    const n = Math.max(1, Math.round((x1 - x0) / paso)), w = (x1 - x0) / n, h = 0.07;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + w * 0.12, b = a + w * 0.76, m = (a + b) / 2;
      cuad([a, ya, za], [m, ya + h, za], [m, yb + h, zb], [a, yb, zb], 'liso', c2);
      cuad([m, ya + h, za], [b, ya, za], [b, yb, zb], [m, yb + h, zb], 'liso', c1);
      cuad([a, ya - 0.05, za], [b, ya - 0.05, za], [m, ya + h, za], [m, ya + h, za], 'liso', c2);
    }
  }
  function cubierta(x0, x1, zf, H, yr, vi, vd, cIzqF, cIzqB, cDer) {
    // gable infill
    cuad([x0, H, zf], [x0, H, ZR], [x0, yr, ZR], [x0, H, zf], 'liso', cIzqF);
    cuad([x0, H, ZB], [x0, H, ZR], [x0, yr, ZR], [x0, H, ZB], 'liso', cIzqB);
    cuad([x1, H, zf], [x1, H, ZR], [x1, yr, ZR], [x1, H, zf], 'liso', cDer);
    cuad([x1, H, ZB], [x1, H, ZR], [x1, yr, ZR], [x1, H, ZB], 'liso', cDer);
    const sf = (yr - H) / (ZR - zf), sb = (yr - H) / (ZB - ZR), a = x0 - vi, b = x1 + vd, t = 0.06;
    tejas(a, b, H - sf * 0.35 + t, zf - 0.35, yr + t, ZR, TEJA, TEJA2, 0.24);
    tejas(a, b, H - sb * 0.25 + t, ZB + 0.25, yr + t, ZR, TEJA, TEJA2, 0.24);
    caja(a, b, yr, yr + 0.15, ZR - 0.12, ZR + 0.12, 'liso', TEJA2);
    // eave soffits
    caja(a, b, H - 0.1, H, zf - 0.28, zf, 'liso', TERRA2);
    caja(a, b, H - 0.1, H, ZB, ZB + 0.2, 'liso', TERRA2);
  }

  // ---- volumes ----
  caja(0.8, 4.1, 0, 5.2, 0, ZB, 'liso', TERRA);
  caja(4.1, 7.95, 0, 5.15, 2.1, ZB, 'liso', TERRA);
  caja(7.95, 14.6, 2.8, 5.0, 3.35, ZB, 'liso', BLANCO);
  caja(7.95, 14.6, 0, 2.8, 4.7, ZB, 'liso', BLANCO);
  caja(14.4, 14.6, 0, 2.8, 3.35, 4.7, 'liso', BLANCO);
  caja(11.0, 11.35, 0, 2.8, 3.35, 4.7, 'liso', BLANCO);
  caja(7.95, 8.1, 0, 2.8, 3.35, 4.7, 'liso', TERRA);
  cubierta(0.8, 4.1, 0, 5.2, 6.4, 0.2, 0.2, TERRA, BLANCO, TERRA);
  cubierta(4.1, 7.95, 2.1, 5.15, 6.1, 0, 0.15, TERRA, TERRA, TERRA);
  cubierta(7.95, 14.6, 3.35, 5.0, 5.8, 0, 0.18, BLANCO, BLANCO, BLANCO);

  // left white projecting upper volume
  caja(0.36, 0.8, 2.75, 4.95, 4.1, 7.4, 'liso', BLANCO);
  cuad([0.2, 4.93, 4.0], [0.2, 4.93, 7.5], [0.8, 5.4, 7.5], [0.8, 5.4, 4.0], 'liso', TEJA);
  cuad([0.36, 4.95, 4.1], [0.8, 4.95, 4.1], [0.8, 5.4, 4.1], [0.36, 5.05, 4.1], 'liso', BLANCO);
  for (let i = 0; i < 14; i++) {
    const z = 4.05 + i * 0.25;
    cuad([0.2, 5.0, z], [0.2, 4.95, z + 0.18], [0.8, 5.42, z + 0.18], [0.8, 5.48, z], 'liso', TEJA2);
  }
  pano('izq', 7.4, ZB, 2.75, 5.2, 0.785, 'liso', BLANCO);

  // ---- chimneys and tank ----
  function chimenea(x, z, y0, y1, s, c) {
    caja(x - s, x + s, y0, y1 - 0.2, z - s, z + s, 'liso', c);
    caja(x - s - 0.08, x + s + 0.08, y1 - 0.2, y1 - 0.12, z - s - 0.08, z + s + 0.08, 'liso', TEJA);
    inclinado(x - s - 0.1, x + s + 0.1, y1 - 0.12, z - s - 0.1, y1, z, 'liso', TEJA2);
    inclinado(x - s - 0.1, x + s + 0.1, y1 - 0.12, z + s + 0.1, y1, z, 'liso', TEJA2);
  }
  chimenea(3.5, 3.0, 5.5, 7.05, 0.32, TERRA);
  chimenea(13.6, 7.6, 5.0, 6.7, 0.28, BLANCO);
  chimenea(1.4, 6.6, 5.6, 6.95, 0.2, BLANCO);
  caja(4.9, 5.7, 5.6, 6.6, 4.5, 5.3, 'liso', 0x25272a);
  caja(5.0, 5.6, 6.6, 6.7, 4.6, 5.2, 'liso', 0x25272a);

  // ---- red tiled canopies ----
  function alero(x0, x1, z, y0, y1, d) {
    tejas(x0, x1, y0, z - d, y1, z, ROJO, ROJO2, 0.22);
    caja(x0, x1, y0 - 0.1, y0 - 0.02, z - d + 0.04, z, 'liso', TERRA2);
    for (const x of [x0, x1])
      cuad([x, y0 - 0.02, z - d], [x, y0 - 0.02, z], [x, y1, z], [x, y0, z - d], 'liso', ROJO);
  }
  alero(0.6, 4.3, 0, 2.9, 3.25, 0.75);
  alero(4.3, 7.95, 2.1, 2.8, 3.15, 0.7);
  alero(7.95, 11.2, 3.35, 2.75, 3.1, 0.65);
  alero(11.5, 14.6, 3.35, 2.65, 2.9, 0.4);
  alero(1.25, 3.7, 0, 2.45, 2.65, 0.35);

  // ---- CHOPINAR letters standing on the canopy ----
  const LY = 3.06, LH = 0.82, LZ = -0.5, G = 0.095;
  caja(0.68, 4.3, 2.94, 3.08, LZ, LZ + 0.05, 'metal', 0xd8d2c8);
  function trazo(xa, ya, xb, yb, g) {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy), t = (g || G) / 2;
    const nx = -dy / l * t, ny = dx / l * t;
    for (const z of [LZ, LZ + 0.05])
      cuad([xa + nx, LY + ya + ny, z], [xb + nx, LY + yb + ny, z], [xb - nx, LY + yb - ny, z], [xa - nx, LY + ya - ny, z], 'liso', z === LZ ? LETRA : 0xcfc8bd);
  }
  function arco(cx, cy, rx, ry, a0, a1, n, g) {
    for (let i = 0; i < n; i++) {
      const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180, b = (a0 + (a1 - a0) * (i + 1) / n) * Math.PI / 180;
      trazo(cx + rx * Math.cos(a), cy + ry * Math.sin(a), cx + rx * Math.cos(b), cy + ry * Math.sin(b), g);
    }
  }
  const M = LH / 2;
  arco(1.0, M, 0.25, M - 0.04, 50, 310, 12);                       // C
  trazo(1.33, 0, 1.33, LH); trazo(1.62, 0, 1.62, LH); trazo(1.33, 0.32, 1.62, 0.32); // H
  arco(2.0, M, 0.28, M - 0.04, 0, 360, 16);                        // O
  arco(2.0, M - 0.03, 0.1, 0.12, 0, 360, 8, 0.08);
  trazo(1.9, 0.18, 2.1, 0.18, 0.06);
  trazo(2.4, 0, 2.4, LH); arco(2.44, 0.57, 0.23, 0.21, 90, -90, 7); // P
  trazo(2.82, 0, 2.82, LH);                                        // I
  trazo(3.0, 0, 3.0, LH); trazo(3.0, LH - 0.04, 3.3, 0.04); trazo(3.3, 0, 3.3, LH); // N
  trazo(3.48, 0, 3.48, 0.58); trazo(3.8, 0, 3.8, 0.58);            // A
  arco(3.64, 0.58, 0.16, 0.2, 0, 180, 8); trazo(3.48, 0.32, 3.8, 0.32);
  trazo(3.99, 0, 3.99, LH); arco(4.02, 0.59, 0.2, 0.19, 90, -90, 7); trazo(4.03, 0.4, 4.24, 0.02); // R

  // ---- front corner block ----
  ventana('frente', 1.5, 3.3, 3.85, 4.8, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  pano('frente', 1.57, 2.45, 3.92, 4.73, -0.03, 'liso', 0xd5d5cf);
  caja(3.32, 3.72, 3.8, 4.85, -0.08, 0, 'liso', 0xe3ddd2);
  ventana('frente', 1.35, 3.6, 0.8, 2.3, 0, {vidrio: 0x4a4a40, marco: OSCURO, nx: 4, ny: 1});
  for (let i = 0; i < 9; i++) caja(1.32, 3.63, 0.85 + i * 0.17, 0.88 + i * 0.17, -0.16, -0.13, 'metal', OSCURO);
  for (let i = 0; i < 5; i++) {
    const x = 1.32 + i * 0.57;
    caja(x, x + 0.03, 0.8, 2.3, -0.17, 0, 'metal', OSCURO);
  }
  caja(1.25, 3.7, 0.66, 0.78, -0.2, 0, 'liso', TERRA2);

  // ---- middle block: roller shutter ----
  ventana('frente', 4.7, 7.0, 3.8, 4.75, 2.1, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  pano('frente', 4.77, 5.8, 3.87, 4.68, 2.07, 'liso', 0xd5d5cf);
  caja(7.02, 7.4, 3.75, 4.8, 2.02, 2.1, 'liso', 0xe3ddd2);
  aviso('frente', 5.0, 7.1, 3.2, 3.68, 2.02, 'EXPRESS', {fondo: TERRA, tinta: LETRA});
  caja(5.0, 7.1, 3.15, 3.2, 1.98, 2.1, 'metal', 0xd8d2c8);
  caja(4.4, 7.5, 0, 2.55, 2.04, 2.1, 'metal', 0x6d674e);
  for (let i = 0; i < 16; i++) caja(4.5, 7.4, 0.04 + i * 0.155, 0.16 + i * 0.155, 2.0, 2.05, 'metal', 0x979273);
  [[4.6, 1.95, 0.25], [4.95, 2.1, 0.3], [5.5, 2.0, 0.28], [6.7, 1.9, 0.3], [7.05, 1.55, 0.28]].forEach((s, i) =>
    pano('frente', s[0], s[0] + s[2], s[1], s[1] + 0.32, 1.985, 'liso', i % 2 ? 0xe9e4dc : 0xc8393c));
  aviso('frente', 4.35, 4.85, 2.58, 2.74, 2.06, '51-01', {fondo: 0xe9e4dc, tinta: 0x333333});

  // ---- right white block ----
  for (const x of [8.3, 11.5]) {
    ventana('frente', x, x + 2.0, 3.65, 4.65, 3.35, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    pano('frente', x + 0.07, x + 1.2, 3.72, 4.58, 3.32, 'liso', 0xd2d4d0);
    caja(x + 2.02, x + 2.42, 3.6, 4.7, 3.24, 3.35, 'liso', 0xf2f0ea);
  }
  // terracotta slatted gate
  for (let i = 0; i < 17; i++) caja(8.1, 11.0, 0.06 + i * 0.155, 0.15 + i * 0.155, 3.46, 3.5, 'metal', 0xa9593f);
  for (let i = 0; i < 4; i++) caja(8.1 + i * 0.95, 8.16 + i * 0.95, 0, 2.8, 3.42, 3.52, 'metal', 0x7d412f);
  pano('frente', 8.1, 11.0, 0, 2.8, 4.68, 'liso', TERRA2);
  // barred gate with entrance behind
  for (let i = 0; i < 20; i++) caja(11.4 + i * 0.155, 11.425 + i * 0.155, 0, 2.7, 3.46, 3.49, 'metal', 0x55504a);
  for (const y of [0.1, 1.3, 2.65]) caja(11.35, 14.4, y, y + 0.05, 3.44, 3.5, 'metal', 0x55504a);
  ventana('frente', 11.8, 12.9, 1.0, 2.2, 4.7, {vidrio: VID, marco: 0xdedbd3, nx: 2});
  caja(13.2, 14.1, 0, 2.2, 4.63, 4.7, 'liso', 0x6b4a38);

  // ---- left side ----
  caja(0.72, 0.8, 3.75, 4.85, 0.25, 3.5, 'liso', 0x9c3c3c);
  aviso('izq', 0.28, 3.47, 3.78, 4.82, 0.71, 'CHOPINAR', {fondo: 0xb04a4b, tinta: 0xf0dcd4});
  ventana('izq', 1.2, 2.75, 0.8, 2.35, 0.8, {vidrio: 0x4a5050, marco: OSCURO, nx: 3, ny: 1});
  for (let i = 0; i < 8; i++) caja(0.67, 0.7, 0.9 + i * 0.18, 0.93 + i * 0.18, 1.2, 2.75, 'metal', OSCURO);
  for (const z of [1.2, 1.95, 2.72]) caja(0.67, 0.8, 0.8, 2.35, z, z + 0.03, 'metal', OSCURO);
  caja(0.76, 0.8, 0.2, 0.45, 2.6, 2.95, 'metal', OSCURO);
  caja(0.62, 0.8, 2.2, 2.5, 3.6, 3.75, 'metal', OSCURO);
  ventana('izq', 5.2, 6.4, 3.6, 4.6, 0.36, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 4.8, 5.9, 1.1, 2.3, 0.8, {vidrio: VID, marco: OSCURO, nx: 3, ny: 3});
  caja(0.74, 0.8, 0, 2.2, 7.2, 8.2, 'liso', 0x6b4a38);
  ventana('izq', 8.3, 9.4, 3.6, 4.6, 0.78, {vidrio: VID, marco: MARCO, nx: 2});

  // ---- right side ----
  caja(4.1, 4.15, 1.1, 1.85, 0.7, 1.5, 'liso', 0x6b5a4a);
  pano('der', 0.77, 1.43, 1.17, 1.78, 4.16, 'liso', 0xcfc3ad);
  ventana('der', 7.6, 9.6, 3.6, 4.7, 14.6, {vidrio: 0x7d8486, marco: 0x6b6b68, nx: 3});
  pano('der', 7.7, 8.9, 3.67, 4.63, 14.63, 'liso', 0x8f9290);
  // round club emblem
  const cy = 4.0, cz = 4.35;
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
    const p = (r, t) => [14.64, cy + r * Math.sin(t), cz + r * Math.cos(t)];
    cuad([14.62, cy, cz], [14.62, cy + 0.45 * Math.sin(a), cz + 0.45 * Math.cos(a)], [14.62, cy + 0.45 * Math.sin(b), cz + 0.45 * Math.cos(b)], [14.62, cy, cz], 'liso', 0xc9cac6);
    cuad(p(0.38, a), p(0.45, a), p(0.45, b), p(0.38, b), 'liso', 0x6f7472);
  }
  aviso('der', 4.07, 4.63, 3.87, 4.13, 14.65, 'CLUB', {fondo: 0xc9cac6, tinta: 0x4d5250});
  caja(14.6, 14.67, 0, 5.0, 3.42, 3.5, 'metal', 0x5a4a40);
  caja(14.6, 14.67, 0, 5.0, 6.6, 6.67, 'metal', 0xd8d6d0);
  caja(14.6, 14.78, 4.92, 5.04, 3.2, ZB, 'liso', TEJA);

  // ---- back ----
  for (const x of [1.5, 5.0, 9.0, 12.0]) {
    ventana('fondo', x, x + 1.6, 3.6, 4.6, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', x, x + 1.4, 1.0, 2.2, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  }
}
