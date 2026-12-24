export const medidas = { ancho: 8.1, fondo: 17.6, alto: 6.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.1, F = 17.6;
  const AZUL = 0x283f83, AZUL_OSC = 0x1d2f66, BLANCO = 0xd9d9d5, ORO = 0xd99a2b, ORO_OSC = 0xa87420;
  const GRIS = 0x8d9296, NEGRO = 0x25272c, TEJA = 0xa2583c, TEJA_OSC = 0x874630;
  const ZG = 0.36;   // recessed glazing plane
  const ZF = -0.12;  // blue fascia plane

  // ---------- Volumes ----------
  caja(0, W, 0, 4.6, 0.5, F, 'concreto', 0xcfcdc6);
  caja(0, W, 3.05, 5.2, ZF, 0.5, 'liso', AZUL);
  caja(0, W, 5.2, 5.25, ZF, 0.5, 'metal', 0xb9bec4);
  // parapets
  caja(0, 0.15, 4.6, 5.0, 0.5, F, 'concreto', 0xc4c2bb);
  caja(W - 0.15, W, 4.6, 5.0, 0.5, F, 'concreto', 0xc4c2bb);
  caja(0.15, W - 0.15, 4.6, 5.0, F - 0.15, F, 'concreto', 0xc4c2bb);
  techo(0.15, W - 0.15, 0.5, F - 0.15, 4.62, 'concreto', 0x8f8e89);

  // white pillars and plinths
  caja(0, 0.38, 0, 3.05, 0, 0.5, 'liso', BLANCO);
  caja(4.6, 5.3, 0, 3.05, 0, 0.5, 'liso', BLANCO);
  caja(7.6, W, 0, 3.05, 0, 0.5, 'liso', BLANCO);
  caja(0.38, 4.6, 0, 0.08, 0.1, 0.5, 'concreto', 0x9b9a95);
  caja(5.3, 7.6, 0, 0.24, 0.05, 0.5, 'liso', BLANCO);

  // fascia panel joints
  for (const x of [1.35, 2.7, 4.05, 5.4, 6.75]) pano('frente', x - 0.01, x + 0.01, 3.05, 5.2, ZF - 0.005, 'liso', AZUL_OSC);
  pano('frente', 0, W, 3.41, 3.43, ZF - 0.005, 'liso', AZUL_OSC);
  pano('frente', 0, W, 4.86, 4.88, ZF - 0.005, 'liso', AZUL_OSC);

  // ---------- Main entrance: tall glass panels ----------
  const vidrio = 0x2c363b;
  const cortes = [0.38, 1.7, 2.45, 3.2, 4.6];
  for (let i = 0; i < 4; i++) {
    const puerta = i === 1 || i === 2;
    ventana('frente', cortes[i], cortes[i + 1], 0.08, 3.05, ZG,
      { vidrio: puerta ? 0x1b2226 : vidrio, marco: GRIS, grosor: 0.035, saliente: 0.05 });
  }
  // steel posts and door handles
  for (const x of [1.7, 3.2]) caja(x - 0.03, x + 0.03, 0.08, 3.05, ZG - 0.1, 0.5, 'metal', 0xaab0b4);
  for (const x of [2.35, 2.55]) caja(x - 0.018, x + 0.018, 0.75, 1.75, ZG - 0.09, 0.5, 'metal', 0xc5cacd);
  // notice on the glass
  caja(3.42, 3.62, 1.2, 1.48, ZG - 0.03, 0.5, 'liso', 0xe4e4dc);

  // ---------- Display window with banner ----------
  ventana('frente', 5.3, 7.6, 0.24, 3.05, ZG, { vidrio: 0x33403f, marco: 0xa9adac, grosor: 0.06, saliente: 0.06 });
  caja(5.84, 7.16, 1.37, 2.27, ZG - 0.04, 0.5, 'liso', 0xe3a02c);
  aviso('frente', 6.14, 6.86, 2.05, 2.21, ZG - 0.05, 'ÚLTIMOS DÍAS', { fondo: 0x25262b, tinta: 0xffffff });
  aviso('frente', 5.9, 7.1, 1.76, 2.02, ZG - 0.05, 'A PRECIOS DEL', { fondo: 0xe3a02c, tinta: 0xffffff });
  aviso('frente', 6.18, 6.82, 1.45, 1.71, ZG - 0.05, '2024', { fondo: 0xf0eee6, tinta: 0x25262b });

  // utility box on the pillar
  caja(4.82, 5.08, 1.1, 1.72, -0.06, 0.02, 'metal', 0xc3c5c3);
  pano('frente', 4.87, 5.03, 1.42, 1.64, -0.065, 'liso', 0x777c7e);

  // ---------- Raised letters: ELDORADO ----------
  const L0 = -0.25, L1 = ZF + 0.01;
  const barra = (x0, x1, y0, y1) => caja(x0, x1, y0, y1, L0, L1, 'liso', ORO);
  const prisma = (pts) => {
    cuad(...pts.map(p => [p[0], p[1], L0]), 'liso', ORO);
    for (let i = 0; i < 4; i++) {
      const a = pts[i], b = pts[(i + 1) % 4];
      cuad([a[0], a[1], L0], [b[0], b[1], L0], [b[0], b[1], L1], [a[0], a[1], L1], 'liso', ORO_OSC);
    }
  };
  const arco = (cx, cy, rx, ry, ix, iy, g0, g1, n) => {
    const pt = (r, s, g) => [cx + r * Math.cos(g), cy + s * Math.sin(g)];
    for (let i = 0; i < n; i++) {
      const a = g0 + (g1 - g0) * i / n, b = g0 + (g1 - g0) * (i + 1) / n;
      prisma([pt(rx, ry, a), pt(rx, ry, b), pt(ix, iy, b), pt(ix, iy, a)]);
    }
  };
  const PI = Math.PI;
  const yb = 3.6, yt = 4.32, ym = (yb + yt) / 2, h2 = (yt - yb) / 2;
  // E (large)
  barra(0.42, 0.6, 3.55, 4.62);
  barra(0.33, 0.98, 3.55, 3.66);
  barra(0.33, 0.96, 4.51, 4.62);
  barra(0.6, 0.86, 4.05, 4.15);
  barra(0.9, 0.98, 3.66, 3.8);
  barra(0.89, 0.96, 4.38, 4.51);
  barra(0.81, 0.86, 3.98, 4.22);
  // L
  barra(1.1, 1.24, yb, yt);
  barra(1.04, 1.45, yb, yb + 0.09);
  barra(1.04, 1.3, yt - 0.06, yt);
  barra(1.38, 1.45, yb + 0.09, yb + 0.2);
  // D
  const letraD = (x) => {
    barra(x + 0.04, x + 0.18, yb, yt);
    barra(x, x + 0.04, yb, yb + 0.06);
    barra(x, x + 0.04, yt - 0.06, yt);
    arco(x + 0.18, ym, 0.42, h2, 0.27, h2 - 0.075, -PI / 2, PI / 2, 10);
  };
  letraD(1.5);
  // O
  arco(2.48, ym, 0.34, h2 + 0.02, 0.2, h2 - 0.07, 0, 2 * PI, 18);
  // R
  barra(2.92, 3.06, yb, yt);
  barra(2.87, 3.11, yb, yb + 0.05);
  arco(3.06, yt - 0.2, 0.27, 0.2, 0.14, 0.13, -PI / 2, PI / 2, 8);
  prisma([[3.06, 3.96], [3.2, 3.96], [3.46, yb], [3.28, yb]]);
  // A
  prisma([[3.44, yb], [3.52, yb], [3.79, yt], [3.71, yt]]);
  prisma([[3.7, yt], [3.83, yt], [4.09, yb], [3.92, yb]]);
  barra(3.58, 3.93, 3.79, 3.86);
  // D
  letraD(4.1);
  // O (large)
  arco(5.2, 4.14, 0.44, 0.57, 0.27, 0.46, 0, 2 * PI, 24);

  // Raised letters: COLCHONES
  aviso('frente', 1.08, 4.66, 4.42, 4.73, ZF - 0.015, 'C O L C H O N E S', { fondo: AZUL, tinta: ORO });
  aviso('frente', 5.62, 5.78, 4.62, 4.78, ZF - 0.015, '®', { fondo: AZUL, tinta: ORO });

  // ---------- Sealy panel ----------
  caja(5.95, W, 3.6, 4.85, -0.3, ZF + 0.01, 'liso', NEGRO);
  caja(5.95, W, 4.85, 4.89, -0.32, ZF + 0.01, 'metal', 0x53565b);
  for (const x of [6.45, 7.4]) pano('frente', x, x + 0.012, 3.6, 4.85, -0.304, 'liso', 0x15161a);
  const hex = (cx, cy, a, b, h, z, c) => {
    cuad([cx - a, cy, z], [cx + a, cy, z], [cx + b, cy + h, z], [cx - b, cy + h, z], 'liso', c);
    cuad([cx - b, cy - h, z], [cx + b, cy - h, z], [cx + a, cy, z], [cx - a, cy, z], 'liso', c);
  };
  hex(6.9, 4.22, 0.52, 0.36, 0.42, -0.31, 0xf0f1f2);
  hex(6.9, 4.22, 0.47, 0.32, 0.37, -0.32, 0x2456a8);
  aviso('frente', 6.52, 7.28, 4.07, 4.37, -0.33, 'Sealy', { fondo: 0x2456a8, tinta: 0xffffff });
  aviso('frente', 7.5, 8.02, 4.08, 4.36, -0.31, 'Therapedic', { fondo: 0xe9eaea, tinta: 0x33415c });

  // ---------- Gooseneck lamps above the fascia ----------
  const curva = [[5.2, 0.15], [5.58, 0.1], [5.88, -0.08], [6.07, -0.36], [6.13, -0.72]];
  for (const x of [0.75, 2.3, 3.9, 5.5, 7.2]) {
    caja(x - 0.05, x + 0.05, 5.22, 5.3, 0.08, 0.22, 'metal', 0x777b7e);
    for (let i = 0; i < 4; i++) {
      const [y0, z0] = curva[i], [y1, z1] = curva[i + 1], r = 0.018;
      cuad([x - r, y0, z0], [x + r, y0, z0], [x + r, y1, z1], [x - r, y1, z1], 'metal', 0x8b8f92);
      const dy = y1 - y0, dz = z1 - z0, l = Math.sqrt(dy * dy + dz * dz);
      const ny = -dz / l * r, nz = dy / l * r;
      cuad([x, y0 + ny, z0 + nz], [x, y1 + ny, z1 + nz], [x, y1 - ny, z1 - nz], [x, y0 - ny, z0 - nz], 'metal', 0x8b8f92);
    }
    caja(x - 0.08, x + 0.08, 6.08, 6.17, -1.02, -0.68, 'metal', 0x4b4e52);
  }

  // ---------- Clay tile roof behind the parapet ----------
  const tx0 = 0.6, tx1 = 4.0, tz0 = 2.2, tzm = 5.2, tz1 = 8.2, te = 4.95, tc = 5.75;
  caja(tx0 + 0.1, tx1 - 0.1, 4.6, te, tz0 + 0.1, tz1 - 0.1, 'liso', 0xc9c4b8);
  inclinado(tx0, tx1, te, tz0, tc, tzm, 'ladrillo', TEJA);
  inclinado(tx0, tx1, tc, tzm, te, tz1, 'ladrillo', TEJA);
  for (const x of [tx0 + 0.1, tx1 - 0.1])
    cuad([x, te, tz0 + 0.1], [x, te, tz1 - 0.1], [x, tc - 0.02, tzm + 0.05], [x, tc - 0.02, tzm - 0.05], 'liso', 0xc9c4b8);
  for (let i = 0; i <= 16; i++) {
    const a = tx0 + (tx1 - tx0 - 0.08) * i / 16;
    inclinado(a, a + 0.08, te + 0.025, tz0, tc + 0.025, tzm, 'liso', TEJA_OSC);
    inclinado(a, a + 0.08, tc + 0.025, tzm, te + 0.025, tz1, 'liso', TEJA_OSC);
    caja(a, a + 0.08, te - 0.03, te + 0.03, tz0, tz0 + 0.12, 'liso', TEJA_OSC);
  }
  caja(tx0, tx1, tc - 0.05, tc + 0.07, tzm - 0.1, tzm + 0.1, 'liso', TEJA_OSC);

  // rooftop skylight on the rear part
  caja(4.9, 6.7, 4.6, 4.85, 10.5, 13, 'metal', 0x92979a);
  techo(5, 6.6, 10.6, 12.9, 4.86, 'vidrio', 0x5f737c);

  // ---------- Rear facade ----------
  ventana('fondo', 0.9, 2.7, 1.2, 2.5, F - 0.08, { vidrio: 0x3a464b, marco: GRIS, nx: 3 });
  caja(0.85, 2.75, 1.1, 1.18, F - 0.1, F, 'concreto', 0xa9a7a0);
  ventana('fondo', 5.4, 7.2, 1.2, 2.5, F - 0.08, { vidrio: 0x3a464b, marco: GRIS, nx: 3 });
  // glass sits on the wall, slightly inside the lot limit
  pano('fondo', 0.97, 2.63, 1.27, 2.43, F, 'vidrio', 0x3a464b);
  pano('fondo', 5.47, 7.13, 1.27, 2.43, F, 'vidrio', 0x3a464b);
  pano('fondo', 3.5, 4.5, 0, 2.2, F, 'metal', 0x6d7275);
}
