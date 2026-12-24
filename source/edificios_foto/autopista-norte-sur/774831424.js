export const medidas = { ancho: 13.2, fondo: 25, alto: 10.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1f4796, AZUL_OSC = 0x193b80, NEGRO = 0x222327, NEGRO2 = 0x34363b;
  const GRIS = 0xb4b2ac, VIDRIO = 0x27323c, BLANCO = 0xf0f2f4, ROJO = 0xd02a30, VERDE = 0x74dc3a;
  const XB = 9.0, W = 13.2, ZF = 24.9;

  // helpers for flat graphics on the main facade
  const q = (a, b, c, d, z, col) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  const disco = (cx, cy, r, z, col) => {
    const n = 12;
    const pt = i => [cx + r * Math.cos(i * 2 * Math.PI / n), cy + r * Math.sin(i * 2 * Math.PI / n)];
    for (let i = 0; i < n; i += 2) q([cx, cy], pt(i), pt(i + 1), pt(i + 2), z, col);
  };
  const moto = (cx, cy, s, z, col, piloto) => {
    for (const dx of [-0.72, 0.72]) {
      disco(cx + dx * s, cy, 0.42 * s, z, 0x111317);
      disco(cx + dx * s, cy, 0.29 * s, z - 0.008, 0x59636c);
      disco(cx + dx * s, cy, 0.1 * s, z - 0.016, 0x15171a);
    }
    const p = (x, y) => [cx + x * s, cy + y * s];
    q(p(-0.4, -0.15), p(0.35, -0.15), p(0.45, 0.4), p(-0.4, 0.4), z - 0.016, 0x1a1d22);
    q(p(-0.35, 0.35), p(0.45, 0.1), p(0.72, 0.72), p(-0.15, 0.72), z - 0.024, col);
    q(p(-1.05, 0.68), p(-0.95, 0.5), p(-0.1, 0.42), p(-0.15, 0.66), z - 0.024, col);
    q(p(0.62, 0), p(0.75, 0), p(0.55, 0.95), p(0.42, 0.95), z - 0.024, 0x2a2e34);
    if (piloto) {
      q(p(-0.5, 0.62), p(0, 0.62), p(0.22, 1.4), p(-0.25, 1.45), z - 0.03, 0x1c2636);
      q(p(0, 1.15), p(0.12, 1.32), p(0.6, 0.98), p(0.52, 0.85), z - 0.036, 0x24344c);
      q(p(-0.3, 0.72), p(-0.1, 0.55), p(0.35, 0.3), p(0.2, 0.7), z - 0.036, 0x151b26);
      disco(cx + 0.08 * s, cy + 1.62 * s, 0.23 * s, z - 0.036, 0x1b3f86);
    }
  };
  const logoS = (cx, cy, s, z, col) => {
    const p = (x, y) => [cx + x * s, cy + y * s];
    q(p(-1, 0.3), p(0, 1), p(0.35, 0.72), p(-0.35, 0.25), z, col);
    q(p(-1, 0.3), p(-0.35, 0.25), p(0.6, -0.42), p(0.1, -0.42), z, col);
    q(p(1, -0.3), p(0, -1), p(-0.35, -0.72), p(0.35, -0.25), z, col);
    q(p(1, -0.3), p(0.35, -0.25), p(-0.6, 0.42), p(-0.1, 0.42), z, col);
  };

  // ---------- MASSING ----------
  caja(0, W, 0, 3.0, 0.6, ZF, 'concreto', GRIS);
  caja(0, W, 3.0, 7.6, 0.3, ZF, 'concreto', GRIS);
  caja(0, XB, 3.0, 8.45, 0, 0.3, 'liso', AZUL);
  caja(XB, W, 3.0, 9.0, 0, 0.3, 'liso', NEGRO);

  // low gabled metal roof hidden behind the parapets
  const ZR = 12.6, YR = 8.3;
  inclinado(0, W, 7.6, 0.3, YR, ZR, 'metal', 0x8d9294);
  inclinado(0, W, YR, ZR, 7.6, ZF, 'metal', 0x8d9294);
  for (const x of [0, W]) {
    cuad([x, 7.6, 0.3], [x, 7.6, ZR], [x, YR, ZR], [x, (7.6 + YR) / 2, (0.3 + ZR) / 2], 'concreto', GRIS);
    cuad([x, 7.6, ZF], [x, 7.6, ZR], [x, YR, ZR], [x, (7.6 + YR) / 2, (ZF + ZR) / 2], 'concreto', GRIS);
  }
  caja(0, W, YR - 0.06, YR + 0.06, ZR - 0.2, ZR + 0.2, 'metal', 0x7b8083);

  // ---------- BLUE SHOP: upper wall ----------
  for (let x = 0.3; x < XB - 0.1; x += 0.3) pano('frente', x, x + 0.03, 3.05, 8.4, -0.008, 'liso', AZUL_OSC);
  caja(0, XB, 2.95, 3.2, -0.06, 0.1, 'liso', AZUL_OSC);

  // large motorcycle poster
  caja(0.15, 4.4, 3.35, 7.15, -0.08, 0, 'liso', 0x1a2630);
  pano('frente', 0.2, 4.35, 5.6, 7.1, -0.09, 'liso', 0x8fb9cd);
  pano('frente', 0.2, 4.35, 5.3, 5.95, -0.095, 'liso', 0xb9cfd3);
  pano('frente', 0.2, 4.35, 4.6, 5.35, -0.1, 'liso', 0x3f5a62);
  pano('frente', 0.2, 4.35, 3.4, 4.65, -0.1, 'liso', 0x2c3a45);
  const sky = [0.5, 0.75, 0.45, 0.9, 0.6, 0.35, 0.5, 0.3, 0.4, 0.28];
  sky.forEach((h, i) => pano('frente', 0.35 + i * 0.39, 0.62 + i * 0.39, 5.3, 5.4 + h, -0.105, 'liso', i % 2 ? 0x5f8496 : 0x74979f));
  pano('frente', 0.2, 4.35, 5.05, 5.1, -0.108, 'liso', 0xa9b6b8);
  moto(2.35, 4.35, 1.15, -0.115, 0x1c4fae, true);
  aviso('frente', 2.6, 4.2, 6.83, 7.03, -0.11, 'MOTOCICLETAS', {fondo: 0x8fb9cd, tinta: 0x1a2a44});
  for (let i = 0; i < 3; i++) pano('frente', 0.45 + i * 0.75, 0.9 + i * 0.75, 3.52, 3.62, -0.115, 'liso', 0xd8dde0);

  // CASCOS sign
  caja(4.5, 8.65, 5.3, 7.05, -0.1, 0, 'liso', 0x23282a);
  q([4.95, 6.2], [8.1, 6.2], [8.3, 6.88], [5.15, 6.88], -0.115, VERDE);
  q([5.2, 5.42], [7.75, 5.42], [7.85, 6.24], [5.3, 6.24], -0.115, VERDE);
  aviso('frente', 5.2, 8.05, 6.27, 6.82, -0.13, 'CASCOS', {fondo: VERDE, tinta: 0x10160f});
  aviso('frente', 5.4, 7.7, 5.87, 6.16, -0.13, 'PROTECCIÓN', {fondo: VERDE, tinta: 0x10160f});
  aviso('frente', 5.3, 7.7, 5.5, 5.82, -0.13, 'MOTOCICLISTAS', {fondo: VERDE, tinta: 0x10160f});

  // pair of small posters
  caja(4.95, 7.85, 3.35, 5.22, -0.08, 0, 'liso', 0x2a3a48);
  pano('frente', 5.0, 6.38, 3.72, 5.17, -0.09, 'liso', 0x9cc6d6);
  pano('frente', 6.42, 7.8, 3.72, 5.17, -0.09, 'liso', 0xd5dccf);
  q([6.42, 4.55], [7.8, 4.85], [7.8, 5.17], [6.42, 5.17], -0.095, 0x8fc3d4);
  pano('frente', 5.0, 7.8, 3.4, 3.74, -0.095, 'liso', 0x33454f);
  moto(5.68, 4.05, 0.52, -0.105, 0x1f2f4d, true);
  moto(7.1, 4.05, 0.52, -0.105, 0x2b7f83, false);
  aviso('frente', 5.75, 6.33, 4.88, 5.1, -0.105, 'HASTA', {fondo: 0x9cc6d6, tinta: 0xffffff});
  aviso('frente', 6.9, 7.75, 4.78, 5.05, -0.105, 'Pulsar', {fondo: 0xe7a13a, tinta: 0xffffff});

  // ---------- ROOFTOP SIGNS ----------
  caja(0, 4.48, 8.35, 9.9, -0.15, 0.08, 'metal', 0xc5c9ce);
  pano('frente', 0.05, 4.43, 8.4, 9.85, -0.16, 'liso', 0xcbd0d6);
  aviso('frente', 1.12, 4.35, 8.72, 9.42, -0.175, 'SUZUKI', {fondo: 0xcbd0d6, tinta: 0x1d2f74});
  logoS(0.62, 9.07, 0.43, -0.18, ROJO);

  caja(4.5, XB, 8.38, 10.05, -0.22, 0.08, 'metal', 0xdfe5ec);
  pano('frente', 4.56, 8.94, 8.44, 9.99, -0.23, 'liso', 0x2c63bd);
  aviso('frente', 6.15, 7.4, 9.65, 9.93, -0.245, 'UMA', {fondo: 0x2c63bd, tinta: 0xd8323a});
  aviso('frente', 6.2, 7.35, 9.46, 9.62, -0.245, 'MOTO BLITZ', {fondo: 0x2c63bd, tinta: BLANCO});
  aviso('frente', 5.8, 8.7, 8.82, 9.4, -0.245, 'BAJAJ', {fondo: 0x2c63bd, tinta: BLANCO});
  logoS(5.25, 9.1, 0.38, -0.25, BLANCO);
  ['Boxer', 'Pulsar', 'Discover', 'Platino', 'Dominar'].forEach((t, i) =>
    aviso('frente', 4.72 + i * 0.83, 5.42 + i * 0.83, 8.52, 8.7, -0.245, t, {fondo: 0x2c63bd, tinta: BLANCO}));
  // braces behind the signs
  for (const x of [0.3, 2.2, 4.3, 6.6, 8.7]) {
    caja(x, x + 0.08, 8.3, 9.7, 0.06, 0.14, 'metal', 0x6d7276);
    cuad([x, 9.6, 0.1], [x + 0.08, 9.6, 0.1], [x + 0.08, 7.65, 1.5], [x, 7.65, 1.5], 'metal', 0x6d7276);
  }

  // ---------- BLUE SHOP: ground floor ----------
  caja(0, 0.3, 0, 3.0, 0, 0.6, 'liso', AZUL);
  caja(4.35, 4.7, 0, 3.0, 0, 0.6, 'liso', AZUL);
  caja(8.35, XB, 0, 3.0, 0, 0.6, 'liso', AZUL);
  pano('frente', 0.3, 8.35, 0, 3.0, 0.59, 'liso', 0x1d2b48);
  ventana('frente', 0.35, 2.0, 0.12, 2.75, 0.58, {vidrio: VIDRIO, marco: AZUL_OSC, nx: 2, ny: 1});
  ventana('frente', 2.0, 4.3, 0.05, 2.75, 0.58, {vidrio: VIDRIO, marco: AZUL_OSC, nx: 2, ny: 1});
  ventana('frente', 4.75, 6.6, 0.05, 2.75, 0.58, {vidrio: VIDRIO, marco: AZUL_OSC, nx: 2, ny: 1});
  ventana('frente', 6.6, 8.3, 0.12, 2.75, 0.58, {vidrio: VIDRIO, marco: AZUL_OSC, nx: 2, ny: 1});
  // information poster and brand decals on the glass
  pano('frente', 1.15, 1.95, 0.7, 2.6, 0.5, 'liso', 0xdde2e6);
  aviso('frente', 1.2, 1.9, 2.25, 2.55, 0.485, 'SERVICIO', {fondo: 0x1d2f74, tinta: BLANCO});
  for (let i = 0; i < 6; i++) pano('frente', 1.25, 1.85, 0.85 + i * 0.22, 0.95 + i * 0.22, 0.485, 'liso', i % 2 ? 0x46546a : 0x2b57a8);
  aviso('frente', 2.4, 3.95, 2.05, 2.4, 0.5, 'SUZUKI', {fondo: 0x24365f, tinta: BLANCO});
  aviso('frente', 5.7, 7.4, 2.05, 2.4, 0.5, 'BAJAJ', {fondo: 0x24365f, tinta: BLANCO});
  // folded blue security grilles at both ends
  const reja = (x0, x1) => {
    for (const y of [0.05, 1.0, 1.9, 2.75]) caja(x0, x1, y, y + 0.06, -0.06, 0.01, 'metal', AZUL);
    const n = Math.round((x1 - x0) / 0.12);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.035) * i / n;
      caja(x, x + 0.035, 0, 2.95, -0.07, -0.02, 'metal', 0x2a57ab);
    }
  };
  reja(0.02, 0.95);
  reja(8.3, 8.98);

  // ---------- BLACK SECTION ----------
  // horizontal cladding joints
  for (const y of [4.05, 4.85, 5.6, 7.05, 8.05]) {
    caja(XB, W, y, y + 0.05, -0.03, 0.01, 'liso', NEGRO2);
    pano('frente', XB, W, y - 0.03, y, -0.008, 'liso', 0x131416);
  }
  caja(XB, W, 8.92, 9.03, -0.04, 0.32, 'metal', 0x2e3034);
  for (const [x, y] of [[10.1, 7.65], [11.2, 7.6], [12.4, 7.62]]) caja(x, x + 0.07, y, y + 0.07, -0.05, 0, 'liso', 0xd9dad8);
  caja(12.95, 13.15, 6.0, 6.12, -0.14, 0, 'liso', 0xd5d6d4);
  // projecting shutter housing
  caja(XB, 12.95, 3.0, 3.38, -0.32, 0.02, 'metal', 0x1d1e21);
  caja(XB, 12.95, 3.36, 3.42, -0.36, 0.02, 'metal', NEGRO2);
  // piers and rolling shutter
  caja(XB, 9.15, 0, 3.0, 0, 0.6, 'liso', NEGRO);
  caja(12.85, W, 0, 3.0, 0, 0.6, 'liso', NEGRO);
  caja(9.15, 12.85, 0, 3.0, 0.25, 0.6, 'metal', 0x17181a);
  for (let i = 0; i < 24; i++) {
    const y = 0.06 + i * 0.122;
    caja(9.15, 12.85, y, y + 0.075, 0.21, 0.26, 'metal', 0x2d2f33);
  }
  caja(9.15, 12.85, 0, 0.07, 0.17, 0.26, 'metal', 0x3c3e42);
  caja(10.85, 11.15, 0.45, 0.55, 0.16, 0.24, 'metal', 0x777a7e);

  // rusty steel column stub over the right end
  const OX = 0x5a3029;
  caja(12.78, 12.96, 8.9, 10.12, 0.08, 0.26, 'metal', OX);
  caja(12.62, 13.06, 9.62, 9.74, 0.06, 0.28, 'metal', OX);
  caja(12.66, 12.8, 9.7, 9.95, 0.1, 0.24, 'metal', 0x6b3a2f);
  caja(12.94, 13.1, 9.3, 9.5, 0.1, 0.24, 'metal', 0x6b3a2f);

  // ---------- BACK (inferred) ----------
  rejilla(0.8, 12.4, 4.4, 6.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: 0x44525c, marco: 0x8b8f92, nx: 3, ny: 1});
  }, {margenX: 0.5, margenY: 0.1});
  ventana('fondo', 7.5, 9.5, 1.2, 2.5, ZF, {vidrio: 0x44525c, marco: 0x8b8f92, nx: 2, ny: 1});
  caja(2.0, 3.1, 0, 2.2, ZF - 0.05, ZF + 0.05, 'metal', 0x5b6165);
  caja(0, W, 3.0, 3.15, ZF - 0.05, ZF + 0.04, 'concreto', 0x9d9b95);
  caja(0, W, 7.45, 7.62, ZF - 0.1, ZF + 0.08, 'metal', 0x7b8083);
}
