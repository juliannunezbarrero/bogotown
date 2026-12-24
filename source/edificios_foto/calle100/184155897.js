export const medidas = { ancho: 28.8, fondo: 48.8, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 28.8, D = 48.8, H = 8.7;
  const DARK = 0x35393c, DARK2 = 0x3c4144, DARK3 = 0x303437, JOINT = 0x232628;
  const BLACK = 0x17181a, LIGHT = 0xa9aaa8, SLAT = 0x92959a, SLAT2 = 0x7d8085;
  const GLASS = 0x2b3a42, FRAME = 0x1d1f21, WHITE = 0xf2f2f0, LIME = 0xb5d321, RED = 0xc8283a;
  const tones = [DARK, DARK2, DARK3, DARK2, DARK, 0x393d41, DARK3];

  // ---------- Massing ----------
  caja(1.1, 27.9, 0, 3.2, 0.6, 17, 'liso', BLACK);
  caja(1.1, 27.0, 0, 3.2, 17, 48.5, 'liso', BLACK);
  caja(0.25, 28.5, 3.2, 8.1, 0.6, 48.6, 'liso', DARK3);
  // continuous upper band, doubling as roof parapet
  caja(0.06, 28.74, 6.1, H, 0, 0.6, 'liso', JOINT);
  caja(0.06, 28.74, 6.1, H, 48.3, D, 'liso', DARK);
  caja(0.06, 0.45, 6.1, H, 0.6, 48.3, 'liso', JOINT);
  caja(28.35, 28.74, 6.1, H, 0.6, 48.3, 'liso', JOINT);
  // overhanging front corners
  caja(0.06, 1.1, 3.1, 6.1, 0, 0.7, 'liso', DARK);
  caja(27.9, 28.74, 3.1, 6.1, 0, 0.7, 'liso', DARK);

  // ---------- Stone panel cladding on the band ----------
  const clad = (cara, a0, a1, p, nx) => rejilla(a0, a1, 6.12, 8.62, nx, 4, (b0, b1, y0, y1, i, j) => {
    pano(cara, b0, b1, y0, y1, p, 'liso', tones[(i * 3 + j * 5 + ((i * j) % 4)) % 7]);
  }, { margenX: 0.02, margenY: 0.02 });
  clad('frente', 0.08, 28.72, -0.015, 24);
  clad('izq', 0.05, 48.75, 0.045, 36);
  clad('der', 0.05, 48.75, 28.755, 36);
  rejilla(0.08, 1.08, 3.12, 6.08, 1, 5, (a0, a1, y0, y1, i, j) =>
    pano('frente', a0, a1, y0, y1, -0.015, 'liso', tones[(j * 3 + 1) % 7]), { margenX: 0.02, margenY: 0.02 });
  rejilla(27.92, 28.72, 3.12, 6.08, 1, 5, (a0, a1, y0, y1, i, j) =>
    pano('frente', a0, a1, y0, y1, -0.015, 'liso', tones[(j * 3 + 2) % 7]), { margenX: 0.02, margenY: 0.02 });

  // ---------- Main facade: giant billboard in a recess ----------
  caja(1.1, 1.45, 0, 6.1, 0.05, 0.7, 'liso', LIGHT);
  caja(19.05, 19.4, 0, 6.1, 0.05, 0.7, 'liso', LIGHT);
  caja(1.45, 19.05, 0, 6.1, 0.5, 0.6, 'liso', LIGHT);
  caja(1.45, 19.05, 0, 0.25, 0.2, 0.5, 'concreto', LIGHT);
  caja(1.45, 19.05, 5.95, 6.1, 0.1, 0.5, 'liso', JOINT);
  pano('frente', 1.45, 19.05, 0.25, 5.95, 0.49, 'vidrio', 0x8fa9c2);
  const q = (z, c, a, b, d, e) => cuad([a[0], a[1], z], [b[0], b[1], z], [d[0], d[1], z], [e[0], e[1], z], 'liso', c);
  // clouds
  q(0.482, 0xb4c2cf, [5, 3.2], [9.5, 2.4], [9, 4.6], [5.6, 5.2]);
  q(0.482, 0xa6b7c8, [12.2, 2], [18.6, 1.2], [17.5, 2.7], [12.8, 3.6]);
  // trees at the left
  q(0.475, 0x2f4a31, [1.45, 2.6], [5.4, 2.3], [4.5, 4.5], [1.45, 5.4]);
  q(0.473, 0x3b5a38, [1.45, 4.4], [3.6, 4.2], [3.0, 5.45], [1.45, 5.7]);
  q(0.473, 0x263c2a, [3.2, 2.5], [6.6, 2.0], [5.8, 3.5], [3.8, 3.9]);
  // stands and distant tree line
  q(0.468, 0x25302f, [1.45, 2.5], [7, 1.3], [7, 2.75], [1.45, 3.2]);
  q(0.468, 0x202a2c, [7, 1.3], [12.6, 0.25], [12.2, 1.65], [7, 2.75]);
  q(0.468, 0x26332d, [12.6, 0.25], [19.05, 0.25], [19.05, 0.65], [12.2, 1.65]);
  q(0.464, 0x7f8f98, [7, 2.05], [12.2, 1.05], [12.2, 1.13], [7, 2.15]);
  // pitch
  q(0.46, 0x5f9a3c, [1.45, 0.25], [12.6, 0.25], [7, 1.45], [1.45, 2.65]);
  q(0.456, 0x73ad48, [1.45, 0.9], [6.5, 0.3], [6.2, 0.6], [1.45, 1.6]);
  // goal and light mast
  q(0.452, WHITE, [1.6, 2.5], [1.67, 2.5], [1.97, 3.9], [1.9, 3.9]);
  q(0.452, WHITE, [1.45, 3.95], [1.9, 3.83], [1.95, 3.9], [1.45, 4.03]);
  q(0.452, 0xc5ccd0, [3.3, 2.4], [3.37, 2.4], [4.1, 4.9], [4.02, 4.9]);
  // runner
  const SKIN = 0x56372b, TEAL = 0x35b7a4, NAVY = 0x1b2444, SOCK = 0x7fd6d2;
  q(0.448, SKIN, [10.2, 5.1], [11.5, 5.45], [11.4, 5.7], [10.1, 5.45]);
  q(0.446, SKIN, [11.4, 5.4], [12.05, 5.3], [11.9, 5.75], [11.3, 5.8]);
  q(0.446, TEAL, [9.8, 4.75], [10.6, 5.2], [10.4, 5.6], [9.6, 5.35]);
  q(0.445, TEAL, [9.6, 3.5], [11.0, 3.6], [10.4, 5.3], [9.0, 5.0]);
  q(0.443, SKIN, [8.75, 3.9], [9.0, 3.85], [9.4, 4.9], [9.05, 5.0]);
  q(0.443, SKIN, [8.75, 3.7], [9.6, 3.95], [9.5, 4.15], [8.75, 3.95]);
  q(0.443, SKIN, [8.8, 5.1], [9.35, 5.05], [9.45, 5.6], [8.85, 5.65]);
  q(0.441, 0x17110f, [8.75, 5.5], [9.45, 5.5], [9.35, 5.82], [8.85, 5.82]);
  q(0.442, SKIN, [8.6, 2.7], [9.9, 2.8], [9.9, 3.4], [8.7, 3.15]);
  q(0.442, SKIN, [8.65, 1.7], [9.0, 1.7], [9.1, 2.9], [8.6, 2.9]);
  q(0.441, SOCK, [8.65, 0.75], [8.95, 0.75], [9.05, 1.8], [8.65, 1.8]);
  q(0.44, SOCK, [8.45, 0.5], [9.15, 0.65], [9.05, 0.9], [8.6, 0.85]);
  q(0.442, SKIN, [11.3, 1.3], [11.7, 1.4], [11.35, 2.6], [10.6, 2.4]);
  q(0.442, SKIN, [11.75, 0.75], [12.05, 0.85], [11.7, 1.5], [11.3, 1.4]);
  q(0.44, SOCK, [11.9, 0.35], [12.4, 0.35], [12.05, 0.95], [11.7, 0.8]);
  q(0.439, NAVY, [10.4, 2.25], [11.35, 2.45], [11.0, 3.65], [9.6, 3.6]);
  q(0.438, NAVY, [9.45, 2.75], [10.6, 2.45], [10.5, 3.6], [9.6, 3.6]);
  // ball
  for (let k = 0; k < 4; k++) {
    const t = k * Math.PI / 4, r = 0.45, s = t + Math.PI / 4;
    const cx = 6.95, cy = 0.9;
    q(0.448 - k * 0.001, k % 2 ? 0xe0634a : 0xe6dc62,
      [cx + r * Math.cos(t), cy + r * Math.sin(t)], [cx + r * Math.cos(s), cy + r * Math.sin(s)],
      [cx - r * Math.cos(t), cy - r * Math.sin(t)], [cx - r * Math.cos(s), cy - r * Math.sin(s)]);
  }
  // swoosh
  q(0.46, 0x101418, [16.95, 5.2], [17.2, 5.02], [17.35, 5.17], [17.02, 5.45]);
  q(0.46, 0x101418, [17.2, 5.02], [17.4, 5.04], [18.15, 5.42], [17.3, 5.18]);

  // ---------- Main facade: dark striped wall, MEGAOUTLET ----------
  caja(19.4, 27.9, 0, 6.1, 0.15, 0.7, 'liso', JOINT);
  for (let j = 0; j < 12; j++) {
    const y = j * 0.5, out = j % 2 ? 0.09 : 0.12;
    caja(19.42, 27.88, y + 0.02, y + 0.48, out, 0.15, 'liso', j % 2 ? 0x41464a : 0x303538);
  }
  aviso('frente', 21.0, 25.3, 3.55, 4.45, 0.075, 'MEGAOUTLET', { fondo: 0x373c40, tinta: WHITE });
  aviso('frente', 1.15, 7.4, 6.95, 7.85, -0.035, 'PROCHAMPIONS', { fondo: DARK, tinta: WHITE });
  pano('frente', 3.4, 5.2, 6.68, 6.82, -0.035, 'liso', LIME);

  // ---------- Left side: shopfronts and sign fascia ----------
  const PI = 0.25;
  aviso('izq', 0.9, 9.0, 3.9, 5.9, PI - 0.03, 'PROCHAMPIONS', { fondo: BLACK, tinta: WHITE });
  pano('izq', 0.75, 9.1, 3.25, 6.05, PI - 0.015, 'liso', BLACK);
  pano('izq', 3.6, 6.4, 3.55, 3.75, PI - 0.03, 'liso', LIME);
  for (let k = 0; k < 4; k++) ventana('izq', 9.4 + k * 2.85, 12.1 + k * 2.85, 3.4, 5.95, PI, { vidrio: GLASS, marco: FRAME, nx: 2 });
  pano('izq', 21, 28.5, 3.25, 6.05, PI - 0.015, 'liso', BLACK);
  pano('izq', 22, 27.5, 4.4, 5.2, PI - 0.03, 'liso', RED);
  pano('izq', 28.8, 37.4, 3.25, 6.05, PI - 0.015, 'liso', BLACK);
  aviso('izq', 29.4, 36.8, 4.6, 5.9, PI - 0.03, 'REMODELA', { fondo: BLACK, tinta: WHITE });
  aviso('izq', 30.2, 36, 3.6, 4.4, PI - 0.03, 'Pisos, Paredes', { fondo: BLACK, tinta: WHITE });
  pano('izq', 37.8, 40.2, 3.3, 6.0, PI - 0.02, 'liso', 0xd8d9d7);
  pano('izq', 40.5, 43, 3.3, 6.0, PI - 0.02, 'liso', BLACK);
  for (let k = 0; k < 4; k++) pano('izq', 40.8, 42.7, 3.7 + k * 0.5, 3.9 + k * 0.5, PI - 0.03, 'liso', WHITE);
  ventana('izq', 43.4, 48.2, 3.4, 5.95, PI, { vidrio: GLASS, marco: FRAME, nx: 3 });
  for (let k = 0; k < 16; k++) {
    const z = 0.85 + k * 2.96;
    const door = k % 4 === 2;
    ventana('izq', z, z + 2.75, door ? 0.03 : 0.2, 3.0, 1.1, { vidrio: door ? 0x3a4a50 : GLASS, marco: FRAME, nx: 2 });
    if (k % 4 === 1) pano('izq', z + 0.3, z + 1.2, 0.5, 2.3, 1.02, 'liso', RED);
  }
  for (let k = 0; k < 7; k++) caja(0.4, 0.65, 0, 3.2, 0.9 + k * 7.8, 1.15 + k * 7.8, 'metal', 0x2b2d30);

  // ---------- Right side ----------
  const PD = 28.5;
  aviso('der', 0.7, 7.6, 6.85, 7.95, 28.775, 'PROCHAMPIONS', { fondo: DARK, tinta: WHITE });
  pano('der', 3.0, 5.2, 6.55, 6.72, 28.775, 'liso', LIME);
  const slats = (z0, z1) => {
    caja(PD, 28.58, 3.2, 6.1, z0, z1, 'metal', SLAT2);
    for (let j = 0; j < 14; j++) pano('der', z0, z1, 3.23 + j * 0.205, 3.38 + j * 0.205, 28.595, 'metal', SLAT);
  };
  ventana('der', 0.8, 5.4, 3.3, 6.0, PD, { vidrio: GLASS, marco: FRAME, nx: 3 });
  slats(5.6, 13.3);
  aviso('der', 7.5, 12.7, 3.75, 5.75, 28.63, 'Archies', { fondo: SLAT, tinta: RED });
  ventana('der', 13.5, 16.8, 3.4, 6.0, PD, { vidrio: 0x34454c, marco: FRAME, nx: 2 });
  ventana('der', 17.1, 27.8, 3.4, 6.0, PD, { vidrio: GLASS, marco: FRAME, nx: 5 });
  pano('der', 19, 26, 4.5, 5.0, 28.6, 'liso', 0x8f2630);
  slats(28.0, 32.4);
  rejilla(32.6, 45, 3.4, 6.0, 4, 1, (a0, a1, y0, y1) =>
    ventana('der', a0, a1, y0, y1, PD, { vidrio: GLASS, marco: FRAME, nx: 2 }), { margenX: 0.1, margenY: 0 });
  slats(45.2, 48.5);
  aviso('der', 33, 46.6, 6.95, 7.85, 28.775, 'PIZZERIA ARTESANAL', { fondo: BLACK, tinta: WHITE });
  // ground floor: closed shutter at the corner, then shopfronts
  caja(27.9, 27.98, 0, 3.1, 0.8, 5.4, 'metal', 0x5c6064);
  for (let j = 0; j < 10; j++) pano('der', 0.85, 5.35, 0.08 + j * 0.3, 0.29 + j * 0.3, 27.995, 'metal', 0x6d7175);
  for (let k = 0; k < 4; k++) ventana('der', 5.7 + k * 2.8, 8.3 + k * 2.8, k === 2 ? 0.03 : 0.2, 3.0, 27.9, { vidrio: GLASS, marco: FRAME, nx: 2 });
  for (let k = 0; k < 11; k++) ventana('der', 17.3 + k * 2.8, 19.9 + k * 2.8, k % 4 === 2 ? 0.03 : 0.4, 3.0, 27.0, { vidrio: GLASS, marco: FRAME, nx: 2 });
  // black awnings with valance, and posts
  for (let k = 0; k < 5; k++) {
    const z0 = 17.2 + k * 6.1, z1 = z0 + 5.8;
    cuad([28.5, 3.65, z0], [28.5, 3.65, z1], [28.79, 2.95, z1], [28.79, 2.95, z0], 'liso', BLACK);
    caja(28.4, 28.79, 2.65, 3.2, z0, z1, 'liso', 0x1c1d1f);
    caja(28.5, 28.62, 0, 2.7, z0 + 0.1, z0 + 0.22, 'metal', 0x2b2d30);
  }

  // ---------- Back: plain service wall ----------
  rejilla(0.3, 28.4, 3.25, 6.05, 12, 2, (a0, a1, y0, y1, i, j) =>
    pano('fondo', a0, a1, y0, y1, 48.62, 'liso', tones[(i * 2 + j * 3) % 7]), { margenX: 0.02, margenY: 0.02 });
  for (let k = 0; k < 3; k++) {
    const x = 3 + k * 8;
    caja(x, x + 3.2, 0, 2.9, 48.5, 48.58, 'metal', 0x63676b);
    for (let j = 0; j < 8; j++) pano('fondo', x + 0.05, x + 3.15, 0.08 + j * 0.35, 0.36 + j * 0.35, 48.6, 'metal', 0x777b7f);
  }

  // ---------- Flat roof behind the parapet ----------
  techo(0.45, 28.35, 0.6, 48.3, 8.12, 'concreto', 0x85868a);
  for (let k = 0; k < 5; k++) {
    const z = 6 + k * 8.4;
    caja(6, 9, 8.1, 8.3, z, z + 1.5, 'metal', 0x9a9da0);
    techo(6.15, 8.85, z + 0.15, z + 1.35, 8.32, 'vidrio', 0x9fb4bd);
    caja(18, 20, 8.1, 8.6, z + 1, z + 2.6, 'metal', 0xa7aaac);
  }
  // metal coping
  techo(0.06, 28.74, 0, 0.6, H, 'metal', 0x4a4e52);
  techo(0.06, 28.74, 48.3, D, H, 'metal', 0x4a4e52);
  techo(0.06, 0.45, 0.6, 48.3, H, 'metal', 0x4a4e52);
  techo(28.35, 28.74, 0.6, 48.3, H, 'metal', 0x4a4e52);
}
