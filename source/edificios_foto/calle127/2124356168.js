export const medidas = { ancho: 13.0, fondo: 22.2, alto: 6.9 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x17382d, VERDE2 = 0x0f2a21, BLANCO = 0xeef0ea, NEGRO = 0x222225, NEGRO2 = 0x17181a;
  const GRIS = 0x8f8f89, PIEDRA = 0x80664c, LADR = 0x9a5a42, ROSA = 0xb04a60, OSC = 0x2b3533;
  const M = 6.6;      // party line between Amico and Rider Spot
  const B = 22.1;     // back wall plane

  // ================= AMICO: volumes =================
  caja(0, M, 0, 2.85, 1.3, B, 'concreto', GRIS);
  caja(0, M, 2.85, 6.3, 0.6, B, 'concreto', GRIS);
  caja(0, M, 2.85, 6.8, 0, 0.6, 'liso', VERDE);
  // parapets around the roof
  caja(0, 0.15, 6.3, 6.6, 0.6, B, 'concreto', GRIS);
  caja(M - 0.15, M, 6.3, 6.6, 0.6, B, 'concreto', GRIS);
  caja(0.15, M - 0.15, 6.3, 6.6, B - 0.15, B, 'concreto', GRIS);
  techo(0.15, M - 0.15, 0.6, B - 0.15, 6.32, 'concreto', 0x77756f);
  caja(2.2, 4.2, 6.3, 6.55, 8, 10.5, 'metal', 0x9aa0a0);
  techo(2.3, 4.1, 8.1, 10.4, 6.57, 'vidrio', 0x6f8288);

  // sign band
  caja(0, M, 5.35, 6.8, -0.2, 0, 'liso', VERDE);
  caja(0, M, 6.8, 6.86, -0.24, 0.6, 'metal', VERDE2);
  caja(0, M, 5.27, 5.37, -0.26, 0, 'metal', VERDE2);
  // side frames and lower ledge of the display window
  caja(0, 0.28, 3.15, 5.27, -0.2, 0, 'liso', VERDE);
  caja(M - 0.2, M, 3.15, 5.27, -0.2, 0, 'liso', VERDE);
  caja(0, M, 2.85, 3.15, -0.3, 0, 'liso', VERDE);
  caja(0, M, 3.12, 3.18, -0.34, 0, 'metal', 0x24503f);

  // big first-floor display window
  ventana('frente', 0.28, M - 0.2, 3.18, 5.27, -0.06, {vidrio: 0x66736f, marco: VERDE2, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});

  // lettering
  const S = -0.215;
  const o = {fondo: VERDE, tinta: BLANCO};
  aviso('frente', 1.95, 4.98, 5.76, 6.5, S, 'Amico', o);
  aviso('frente', 1.9, 5.05, 5.57, 5.74, S, 'CENTRO DE EXPERIENCIA PARA MASCOTAS', o);
  aviso('frente', 2.55, 3.95, 5.4, 5.55, S, 'CEL: 302 508 4631', o);
  aviso('frente', 0.6, 1.9, 6.3, 6.5, S, 'SPA Y PELUQUERIA', o);
  aviso('frente', 0.6, 1.2, 5.9, 6.1, S, 'HOTEL', o);
  aviso('frente', 0.55, 1.75, 5.5, 5.72, S, '@amicopets', o);
  aviso('frente', 5.25, 6.25, 6.38, 6.58, S, 'GUARDERIA', o);
  aviso('frente', 5.15, 6.25, 5.97, 6.17, S, 'VETERINARIA', o);
  aviso('frente', 5.45, 6.25, 5.55, 5.75, S, 'PETSHOP', o);

  // flat silhouettes on the facade
  const q = (z, a, b, c, d, col) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  // little running dog above the name
  const D = -0.225;
  q(D, [2.95, 6.55], [3.38, 6.53], [3.4, 6.64], [2.95, 6.65], BLANCO);
  q(D, [3.36, 6.58], [3.6, 6.64], [3.52, 6.73], [3.36, 6.66], BLANCO);
  q(D, [2.72, 6.68], [2.95, 6.6], [2.95, 6.64], [2.74, 6.72], BLANCO);
  q(D, [2.82, 6.5], [2.88, 6.49], [3.05, 6.56], [2.97, 6.6], BLANCO);
  q(D, [3.3, 6.56], [3.5, 6.49], [3.54, 6.51], [3.38, 6.6], BLANCO);

  // dog + cat logo and arch on the glass
  const L = -0.085;
  q(L, [2.86, 3.5], [3.38, 3.5], [3.38, 4.15], [3.1, 4.2], BLANCO);
  q(L, [3.1, 4.15], [3.42, 4.1], [3.45, 4.5], [3.12, 4.5], BLANCO);
  q(L, [3.12, 4.5], [3.45, 4.5], [3.36, 4.66], [3.2, 4.66], BLANCO);
  q(L, [3.42, 4.25], [3.68, 4.3], [3.64, 4.42], [3.44, 4.5], BLANCO);
  q(L, [3.02, 4.2], [3.12, 4.18], [3.2, 4.58], [3.08, 4.52], 0xd5dad5);
  q(L, [3.36, 3.5], [3.74, 3.5], [3.68, 3.9], [3.45, 3.95], BLANCO);
  q(L, [3.42, 3.88], [3.74, 3.88], [3.76, 4.1], [3.42, 4.1], BLANCO);
  q(L, [3.42, 4.1], [3.52, 4.1], [3.45, 4.2], [3.43, 4.2], BLANCO);
  q(L, [3.64, 4.1], [3.76, 4.1], [3.76, 4.2], [3.73, 4.2], BLANCO);
  const cx = 3.4, r = 0.72, yc = 4.42, n = 12, w = 0.025;
  q(L, [cx - r, 3.65], [cx - r + w, 3.65], [cx - r + w, yc], [cx - r, yc], BLANCO);
  q(L, [cx + r - w, 3.65], [cx + r, 3.65], [cx + r, yc], [cx + r - w, yc], BLANCO);
  for (let i = 0; i < n; i++) {
    const a = Math.PI * i / n, b = Math.PI * (i + 1) / n, s = r - w;
    q(L, [cx + r * Math.cos(a), yc + r * Math.sin(a)], [cx + r * Math.cos(b), yc + r * Math.sin(b)],
      [cx + s * Math.cos(b), yc + s * Math.sin(b)], [cx + s * Math.cos(a), yc + s * Math.sin(a)], BLANCO);
  }
  const g = {fondo: 0x4b5854, tinta: BLANCO};
  aviso('frente', 2.65, 4.15, 3.29, 3.43, L, 'HUELLAS INFINITAS', g);
  aviso('frente', 2.32, 2.62, 4.45, 4.57, L, 'EST', g);
  aviso('frente', 4.18, 4.55, 4.45, 4.57, L, '2022', g);

  // ---- recessed ground floor
  caja(0, M, 0, 0.3, 0, 1.3, 'ladrillo', PIEDRA);
  techo(0.2, 6.1, 0, 1.3, 0.31, 'liso', 0xa59a88);
  caja(0, 0.22, 0.3, 2.85, 0, 1.3, 'ladrillo', PIEDRA);
  caja(6.12, M, 0.3, 2.85, 0, 1.3, 'ladrillo', PIEDRA);
  caja(1.5, 1.68, 0.3, 2.85, 0.1, 1.3, 'liso', 0xd6d3c8);
  caja(0.22, 6.12, 2.62, 2.85, 0.05, 1.3, 'liso', 0x3a3530);
  // stair entrance, deeper
  ventana('frente', 0.3, 1.45, 0.31, 2.6, 1.28, {vidrio: 0x3a3a34, marco: 0xc9c7bd, grosor: 0.06, nx: 2, ny: 1});
  for (let i = 0; i < 4; i++) caja(0.55, 1.48, 0.3 + i * 0.17, 0.47 + i * 0.17, 0.75 + i * 0.12, 1.3, 'liso', 0x7a5138);
  // shop glazing
  caja(1.68, 6.12, 0.3, 2.62, 0.6, 1.3, 'liso', OSC);
  ventana('frente', 1.68, 3.35, 0.32, 2.6, 0.6, {vidrio: 0x46524f, marco: 0x202624, nx: 2, ny: 1});
  ventana('frente', 3.35, 4.95, 0.32, 2.6, 0.6, {vidrio: 0x2c3532, marco: 0x202624, nx: 2, ny: 1});
  ventana('frente', 4.95, 6.12, 0.32, 2.6, 0.6, {vidrio: 0x46524f, marco: 0x202624, nx: 1, ny: 1});
  // security bars behind the entrance and door handles
  for (let i = 0; i < 9; i++) caja(3.5 + i * 0.16, 3.52 + i * 0.16, 0.4, 2.5, 0.55, 0.6, 'metal', 0x15191a);
  // posters
  pano('frente', 1.78, 2.1, 1.65, 2.15, 0.52, 'liso', 0x4b9fc4);
  pano('frente', 2.72, 3.2, 0.75, 1.75, 0.52, 'liso', 0x3a9a97);
  pano('frente', 2.8, 3.12, 0.9, 1.25, 0.51, 'liso', 0xd98450);
  pano('frente', 5.15, 5.5, 1.95, 2.3, 0.52, 'liso', 0xc8473f);
  pano('frente', 5.6, 6.02, 1.45, 2.3, 0.52, 'liso', 0x5fa9cf);

  // ================= RIDER SPOT: volumes =================
  caja(M, 13, 0, 5.3, 1.6, B, 'concreto', 0x85847f);
  caja(M, 13, 3.0, 6.1, 0, 1.6, 'liso', NEGRO);
  caja(M, 13, 6.1, 6.15, -0.05, 0.2, 'metal', NEGRO2);
  // low gabled sheet-metal roof behind the parapet
  const xm = (M + 13) / 2;
  cuad([M, 5.3, 1.6], [M, 5.3, B], [xm, 5.95, B], [xm, 5.95, 1.6], 'metal', 0x8b8d8c);
  cuad([13, 5.3, 1.6], [13, 5.3, B], [xm, 5.95, B], [xm, 5.95, 1.6], 'metal', 0x818382);
  cuad([M, 5.3, B], [13, 5.3, B], [xm, 5.95, B], [xm, 5.95, B], 'concreto', 0x85847f);
  // tarpaulin seams and folds
  for (let i = 1; i < 8; i++) {
    const x = M + i * 0.8;
    caja(x, x + 0.025, 3.8, 6.08, -0.02, 0, 'liso', i % 2 ? 0x2d2d31 : 0x19191b);
  }

  // hexagonal logo sign
  const hc = 9.65, hm = 4.75;
  caja(hc - 1.2, hc + 1.2, hm - 0.5, hm + 0.5, -0.06, 0, 'metal', NEGRO2);
  const hexa = (z, W, T, H, h, col) => {
    q(z, [hc - W, hm - h], [hc - T, hm - H], [hc - T, hm + H], [hc - W, hm + h], col);
    q(z, [hc - T, hm - H], [hc + T, hm - H], [hc + T, hm + H], [hc - T, hm + H], col);
    q(z, [hc + T, hm - H], [hc + W, hm - h], [hc + W, hm + h], [hc + T, hm + H], col);
  };
  hexa(-0.07, 1.65, 0.6, 0.84, 0.45, 0xe3c9cb);
  hexa(-0.085, 1.59, 0.58, 0.78, 0.41, ROSA);
  const h = {fondo: ROSA, tinta: 0xf5ecec};
  aviso('frente', hc - 1.42, hc + 1.42, hm - 0.28, hm + 0.36, -0.1, 'RIDER SPOT', h);
  aviso('frente', hc - 0.8, hc + 0.8, hm - 0.5, hm - 0.35, -0.1, 'SALON DE ALTO CILINDRAJE', h);

  // awning over the sidewalk
  const ya = 3.8, yb = 3.12, zb = -1.4;
  cuad([M + 0.05, ya, 0], [12.98, ya, 0], [12.98, yb, zb], [M + 0.05, yb, zb], 'liso', 0x55565a);
  cuad([M + 0.05, ya, 0], [M + 0.05, yb, 0], [M + 0.05, yb, zb], [M + 0.05, yb, zb], 'liso', 0x3c3d40);
  cuad([12.98, ya, 0], [12.98, yb, 0], [12.98, yb, zb], [12.98, yb, zb], 'liso', 0x3c3d40);
  caja(M + 0.05, 12.98, yb - 0.17, yb + 0.02, zb, zb + 0.04, 'liso', 0x47484c);
  // white printed strip on the awning
  const yA = z => ya + (yb - ya) * (z / zb) + 0.015;
  cuad([8.1, yA(-0.5), -0.5], [12.2, yA(-0.5), -0.5], [12.5, yA(-0.95), -0.95], [7.8, yA(-0.95), -0.95], 'liso', 0xdcdcda);
  // awning arms
  for (const x of [M + 0.1, 8.7, 10.8, 12.88]) caja(x, x + 0.05, yb - 0.05, yb, zb + 0.02, 0.02, 'metal', 0x2a2b2d);

  // ---- open recessed shopfront
  caja(M, 6.95, 0, 3.0, 0, 1.6, 'liso', NEGRO2);
  caja(12.65, 13, 0, 3.0, 0, 1.6, 'liso', NEGRO2);
  caja(M, 13, 0, 0.08, 0, 1.6, 'concreto', 0x77736b);
  caja(9.12, 9.3, 0.08, 3.0, 0.5, 1.6, 'liso', NEGRO2);
  caja(10.9, 11.08, 0.08, 3.0, 0.5, 1.6, 'liso', NEGRO2);
  caja(6.95, 12.65, 2.55, 3.0, 0.3, 1.6, 'liso', 0x1d1e20);
  aviso('frente', 7.05, 9.05, 2.62, 2.88, 0.28, 'TALLER GENERAL', {fondo: 0x34332f, tinta: 0xd8d4c4});
  // left bay
  ventana('frente', 6.95, 9.12, 0.1, 2.55, 1.58, {vidrio: 0x262b2d, marco: 0x111213, nx: 3, ny: 2});
  aviso('frente', 7.1, 7.75, 1.4, 1.7, 1.48, 'RIDER', {fondo: 0x1a1a1a, tinta: 0xd8a23c});
  // central glass front with brand stickers
  caja(9.3, 10.9, 0.08, 2.55, 0.8, 1.6, 'liso', 0x1b1d20);
  ventana('frente', 9.3, 10.9, 0.1, 2.55, 0.8, {vidrio: 0x30383c, marco: 0x15161a, nx: 2, ny: 1});
  aviso('frente', 9.5, 10.25, 2.17, 2.48, 0.71, 'LIQUI', {fondo: 0x1d3f77, tinta: 0xffffff});
  aviso('frente', 9.5, 10.25, 1.87, 2.17, 0.71, 'MOLY', {fondo: 0xc4302f, tinta: 0xffffff});
  for (let i = 0; i < 4; i++) pano('frente', 9.42 + i * 0.36, 9.68 + i * 0.36, 1.62, 1.74, 0.71, 'liso', i % 2 ? 0xd9d9d6 : 0xb8322f);
  aviso('frente', 9.65, 10.7, 1.02, 1.48, 0.71, "Meguiar's", {fondo: 0x17171a, tinta: 0xe0b23c});
  pano('frente', 9.38, 10.82, 0.36, 0.9, 0.71, 'liso', 0x47708c);
  aviso('frente', 9.38, 10.82, 0.14, 0.36, 0.71, 'Mitas   Mitas', {fondo: 0x1f3f86, tinta: 0xffffff});
  // right bay: entrance and dark folding door
  ventana('frente', 11.08, 11.8, 0.1, 2.55, 1.58, {vidrio: 0x1f2426, marco: 0x111213, nx: 1, ny: 1});
  caja(11.8, 12.65, 0.08, 2.55, 0.7, 1.6, 'metal', 0x25272a);
  for (let i = 0; i < 5; i++) caja(11.88 + i * 0.16, 11.91 + i * 0.16, 0.1, 2.5, 0.67, 0.7, 'metal', 0x3a3d40);
  pano('frente', 12.0, 12.2, 1.45, 1.65, 0.65, 'liso', 0xb9bf5a);
  pano('frente', 12.3, 12.5, 1.2, 1.4, 0.65, 'liso', 0xb9bf5a);
  // folded pale metal gate beside the party wall
  for (let i = 0; i < 4; i++) caja(M + 0.03 + i * 0.075, M + 0.075 + i * 0.075, 0, 2.6, -0.1, 0, 'metal', 0xb9bab6);
  caja(M + 0.03, M + 0.3, 2.45, 2.52, -0.12, 0, 'metal', 0xa4a5a1);

  // ================= back facade (inferred) =================
  rejilla(0.5, M - 0.5, 3.7, 5.1, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: 0x55646a, marco: 0xc9c9c4, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0.05});
  ventana('fondo', 3.6, 5.6, 1.0, 2.3, B, {vidrio: 0x55646a, marco: 0xc9c9c4, nx: 2, ny: 1});
  caja(1.0, 1.95, 0, 2.15, B, B + 0.05, 'metal', 0x4c5150);
  rejilla(M + 0.5, 12.5, 3.4, 4.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: 0x55646a, marco: 0x55585a, nx: 2, ny: 1});
  }, {margenX: 0.25, margenY: 0.05});
  caja(8.4, 11.2, 0, 2.6, B, B + 0.05, 'metal', 0x5d6263);
}
