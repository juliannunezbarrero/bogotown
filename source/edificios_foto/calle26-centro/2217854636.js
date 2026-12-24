export const medidas = { ancho: 18.5, fondo: 40, alto: 9.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1f3190, NAVY = 0x1b2547, BLANCO = 0xd9dade, TEAL = 0x9cc3cf, AMAR = 0xd9cf62;
  const CELESTE = 0x4f9fd0, ROJO = 0xc2332f, NEGRO = 0x17191d, VID = 0x46525c, ORO = 0xe0ac35;
  const PALIDO = 0x84add0, GRIS = 0x8b8d92, VERDE = 0x2f6f63;
  const XI = 0.12, XD = 18.2, F = 40, ZB = 0.5, B = 6.6;

  // ---------- helpers ----------
  const fr = (b) => (u, v, d) => [u, v, b - d];
  const F0 = fr(0), FB = fr(ZB);
  const D0 = (u, v, d) => [XD + d, v, u];
  const q = (P, d, pts, color) =>
    cuad(P(pts[0][0], pts[0][1], d), P(pts[1][0], pts[1][1], d), P(pts[2][0], pts[2][1], d), P(pts[3][0], pts[3][1], d), 'liso', color);
  const disco = (P, d, cu, cv, ru, rv, color) => {
    const n = 12, pt = (i) => [cu + ru * Math.cos(i * 2 * Math.PI / n), cv + rv * Math.sin(i * 2 * Math.PI / n)];
    for (let i = 0; i < n; i += 2) q(P, d, [[cu, cv], pt(i), pt(i + 1), pt(i + 2)], color);
  };
  const trazo = (P, d, pts, w, color, dx, dy) => {
    for (let i = 0; i < pts.length - 1; i++) {
      let ax = pts[i][0] + dx, ay = pts[i][1] + dy, bx = pts[i + 1][0] + dx, by = pts[i + 1][1] + dy;
      const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, e = w * 0.3, h = w / 2;
      ax -= ux * e; ay -= uy * e; bx += ux * e; by += uy * e;
      q(P, d, [[ax - uy * h, ay + ux * h], [bx - uy * h, by + ux * h], [bx + uy * h, by - ux * h], [ax + uy * h, ay - ux * h]], color);
    }
  };

  // ---------- massing ----------
  caja(XI, XD, 0, 3.3, 1.5, F, 'concreto', 0x9a978f);
  caja(XI, XD, 3.3, 8.4, 0, F, 'liso', AZUL);
  // parapets
  caja(XI, XD, 8.4, 9.1, 0, 0.25, 'liso', AZUL);
  caja(XI, XD, 8.4, 9.1, F - 0.3, F - 0.05, 'liso', AZUL);
  caja(XI, XI + 0.25, 8.4, 9.1, 0.25, F - 0.3, 'liso', AZUL);
  caja(XD - 0.25, XD, 8.4, 9.1, 0.25, F - 0.3, 'liso', AZUL);
  // copings
  caja(XI - 0.06, XD + 0.08, 9.1, 9.2, -0.1, 0.32, 'liso', NAVY);
  caja(XI - 0.06, XD + 0.08, 9.1, 9.2, F - 0.36, F, 'liso', NAVY);
  caja(XI - 0.06, XI + 0.3, 9.1, 9.2, 0.32, F - 0.36, 'liso', NAVY);
  caja(XD - 0.3, XD + 0.08, 9.1, 9.2, 0.32, F - 0.36, 'liso', NAVY);
  // raised pilaster heads
  [[XI, 0.95, AZUL], [5.8, 6.8, BLANCO], [11.7, 12.7, AMAR], [17.3, XD, AZUL]].forEach(([a, b, c]) => {
    caja(a, b, 8.4, 9.4, -0.06, 0.5, 'liso', c);
    caja(a - 0.1, b + 0.1, 9.4, 9.54, -0.16, 0.6, 'liso', NAVY);
  });
  for (let k = 1; k <= 6; k++) {
    const c = Math.min(k * B, F - 0.6);
    caja(XD - 0.4, XD + 0.05, 8.4, 9.4, c - 0.4, c + 0.4, 'liso', AZUL);
    caja(XD - 0.5, XD + 0.15, 9.4, 9.54, c - 0.5, c + 0.5, 'liso', NAVY);
  }

  // ---------- roof ----------
  techo(XI + 0.25, XD - 0.25, 0.25, F - 0.3, 8.42, 'concreto', 0x85868a);
  for (let k = 0; k < 4; k++) {
    caja(7.5, 10.5, 8.4, 8.65, 6 + k * 8, 8.2 + k * 8, 'metal', 0x9aa0a5);
    techo(7.65, 10.35, 6.15 + k * 8, 8.05 + k * 8, 8.67, 'vidrio', 0x9fb4bf);
  }
  caja(5.97, 6.03, 8.4, 9.5, 1.0, 1.06, 'metal', 0x33363b);
  disco(fr(1.0), 0.02, 6.0, 9.53, 0.4, 0.38, 0x2b2f38);

  // ---------- front mural ----------
  q(F0, 0.02, [[2.2, 9.1], [3.6, 9.1], [2.4, 6.45], [1.55, 6.45]], TEAL);
  q(F0, 0.02, [[3.6, 9.1], [9.9, 9.1], [8.2, 6.45], [2.4, 6.45]], BLANCO);
  q(F0, 0.02, [[9.9, 9.1], [14.7, 9.1], [15.75, 6.45], [8.2, 6.45]], AMAR);
  q(F0, 0.02, [[14.7, 9.1], [15.15, 9.1], [16.25, 6.45], [15.75, 6.45]], BLANCO);
  q(F0, 0.02, [[15.15, 9.1], [16.3, 9.1], [16.95, 6.45], [16.25, 6.45]], TEAL);
  q(F0, 0.02, [[5.75, 6.45], [6.85, 6.45], [6.85, 4.65], [5.75, 5.35]], BLANCO);
  q(F0, 0.02, [[11.65, 6.45], [12.75, 6.45], [12.75, 5.55], [11.65, 4.9]], AMAR);
  // panel joints
  [7.35, 8.25].forEach(y => pano('frente', XI, XD, y, y + 0.015, -0.025, 'liso', 0x8d97a8));

  // BODY, slanted block letters
  const letra = (x, segs) => segs.forEach(s =>
    trazo(F0, 0.035, s.map(([u, v]) => [x + u + v * 0.2, 6.8 + v]), 0.38, CELESTE, 0, 0));
  letra(3.45, [[[0.2, 0.15], [0.2, 1.7]], [[0.2, 1.7], [0.7, 1.7], [0.88, 1.5], [0.88, 1.15], [0.65, 0.95], [0.2, 0.95]],
    [[0.65, 0.95], [0.92, 0.72], [0.92, 0.35], [0.7, 0.15], [0.2, 0.15]]]);
  const anillo = [[0.4, 0.15], [0.2, 0.4], [0.2, 1.45], [0.4, 1.7], [0.7, 1.7], [0.9, 1.45], [0.9, 0.4], [0.7, 0.15], [0.4, 0.15]];
  letra(4.75, [anillo]);
  letra(6.03, [[[0.2, 0.15], [0.2, 1.7], [0.65, 1.7], [0.9, 1.45], [0.9, 0.4], [0.65, 0.15], [0.2, 0.15]]]);
  letra(7.25, [[[0.12, 1.75], [0.55, 0.8], [0.98, 1.75]], [[0.55, 0.8], [0.55, 0.1]]]);

  // Healthy, brush script with white shadow
  const script = [
    [[10.0, 8.6], [9.4, 7.9], [8.75, 7.15]],
    [[10.65, 8.95], [9.9, 7.95], [9.05, 6.7]],
    [[8.1, 7.6], [9.2, 7.7], [10.25, 7.95]],
    [[10.2, 7.6], [10.6, 7.8], [10.55, 8.02], [10.35, 7.98], [10.15, 7.6], [10.25, 7.35], [10.5, 7.35], [10.85, 7.6]],
    [[11.35, 7.95], [11.05, 7.95], [10.85, 7.6], [10.92, 7.35], [11.1, 7.38], [11.4, 7.9], [11.25, 7.4], [11.45, 7.38]],
    [[12.0, 8.5], [11.6, 7.65], [11.6, 7.35], [11.85, 7.45]],
    [[12.5, 8.45], [12.1, 7.6], [12.12, 7.35], [12.3, 7.4]],
    [[11.95, 8.05], [12.75, 8.15]],
    [[13.0, 8.55], [12.5, 7.35], [12.85, 7.85], [13.05, 7.85], [12.95, 7.4], [13.15, 7.45]],
    [[13.45, 7.95], [13.25, 7.5], [13.4, 7.4], [13.85, 8.1]],
    [[13.85, 8.1], [13.3, 7.05], [12.75, 6.62], [12.3, 6.3], [12.05, 6.4], [12.15, 6.7], [12.6, 6.98], [13.3, 7.2], [13.9, 7.65], [15.3, 7.8]]
  ];
  script.forEach(s => trazo(F0, 0.045, s, 0.24, 0xf2f2f2, 0.06, -0.07));
  script.forEach(s => trazo(F0, 0.06, s, 0.2, NAVY, 0, 0));

  // ---------- front upper windows ----------
  [[0.65, 5.75], [6.85, 11.65], [12.75, 17.55]].forEach(([a, b]) => {
    caja(a, b, 6.17, 6.45, -0.05, 0, 'metal', NEGRO);
    for (let i = 0; i < 3; i++) pano('frente', a + 0.05, b - 0.05, 6.21 + i * 0.08, 6.24 + i * 0.08, -0.06, 'metal', 0x3a3d42);
    ventana('frente', a, b, 3.95, 6.17, 0, { vidrio: VID, marco: NEGRO, nx: 4, ny: 1, grosor: 0.08 });
  });
  aviso('frente', 7.1, 9.65, 5.5, 6.03, -0.04, 'ENTRENA', { fondo: 0x4b555c, tinta: 0xd5e6e4 });
  aviso('frente', 7.1, 8.4, 4.8, 5.33, -0.04, 'CON', { fondo: 0x4b555c, tinta: 0xd5e6e4 });
  aviso('frente', 7.1, 10.1, 4.1, 4.63, -0.04, 'NOSOTROS', { fondo: 0x4b555c, tinta: 0xd5e6e4 });

  // ---------- canopy bands and signs ----------
  caja(8.7, 18.5, 3.32, 3.9, -0.45, 0, 'liso', ROJO);
  caja(8.7, 18.5, 3.2, 3.32, -0.4, 0.5, 'liso', ORO);
  caja(XD, 18.5, 3.32, 3.9, 0, 27, 'liso', ROJO);
  caja(XD, 18.46, 3.2, 3.32, 0.5, 27, 'liso', ORO);
  caja(XI, 1.5, 3.3, 3.85, -0.2, 0, 'liso', 0x182668);
  // La Rebaja light box
  caja(1.5, 8.7, 3.2, 3.95, -0.7, 0, 'liso', ORO);
  caja(1.7, 8.7, 3.0, 3.2, -0.55, 0.5, 'liso', 0x7d1f22);
  const SG = fr(-0.7);
  [1.6, 2.25, 2.9, 6.55, 7.2, 7.85].forEach(x =>
    q(SG, 0.015, [[x, 3.22], [x + 0.33, 3.22], [x + 0.63, 3.93], [x + 0.3, 3.93]], ROJO));
  aviso('frente', 3.6, 6.5, 3.38, 3.92, -0.73, 'la rebaja plus', { fondo: ORO, tinta: 0xb3202c });
  aviso('frente', 3.6, 6.5, 3.23, 3.38, -0.73, 'MINIMARKET DROGUERIA', { fondo: ORO, tinta: 0x3a2a5c });
  // OXXO logo
  caja(14.65, 15.95, 3.28, 3.96, -0.55, -0.45, 'liso', ORO);
  caja(14.7, 15.9, 3.34, 3.9, -0.58, -0.55, 'liso', 0xf3efe8);
  aviso('frente', 14.75, 15.85, 3.42, 3.82, -0.6, 'OXXO', { fondo: 0xd0252b, tinta: 0xffffff });
  // floodlight
  caja(11.95, 12.25, 3.9, 4.15, -0.35, 0, 'metal', NEGRO);

  // ---------- ground floor, front (recessed under the upper storey) ----------
  const muro = (a, b, c) => caja(a, b, 0, 3.3, ZB, 1.5, 'liso', c);
  muro(XI, 2.4, AZUL);
  muro(2.4, 3.2, PALIDO);
  muro(5.7, 6.5, PALIDO);
  muro(6.5, 8.4, 0x2b2a2c);
  muro(8.4, 9.1, PALIDO);
  muro(9.1, 12.05, 0x6f7073);
  muro(12.05, 12.55, GRIS);
  muro(12.55, 14.4, 0x77797c);
  muro(16.2, 17.1, 0x77797c);
  muro(17.1, XD, 0xc9a53a);
  caja(3.2, 5.7, 2.75, 3.3, ZB, 1.5, 'liso', 0x55585e);
  caja(14.4, 16.2, 2.75, 3.3, ZB, 1.5, 'metal', 0x77797c);
  // kettlebell mural
  q(FB, 0.02, [[0.15, 0], [1.6, 0], [1.1, 3.1], [0.15, 3.1]], 0xd8cf79);
  trazo(FB, 0.035, [[0.95, 1.5], [0.8, 2.5], [1.05, 2.75], [1.75, 2.75], [2.0, 2.5], [1.85, 1.5]], 0.27, 0x4a2338, 0, 0);
  disco(FB, 0.045, 1.4, 1.05, 0.85, 0.95, 0x4a2338);
  disco(FB, 0.055, 1.35, 1.05, 0.7, 0.8, 0xc9707c);
  disco(FB, 0.065, 1.25, 1.45, 0.28, 0.24, 0xf0ece6);
  disco(FB, 0.075, 1.2, 1.42, 0.1, 0.12, NEGRO);
  disco(FB, 0.075, 0.75, 0.75, 0.3, 0.25, 0xf0ece6);
  disco(FB, 0.075, 0.5, 1.5, 0.17, 0.3, CELESTE);
  // drugstore entrance
  ventana('frente', 3.2, 5.7, 0, 2.75, 1.5, { vidrio: 0x2a3036, marco: NEGRO, nx: 3 });
  aviso('frente', 3.9, 5.2, 2.8, 3.0, ZB - 0.03, 'DROGUERIA', { fondo: 0x20262c, tinta: 0xbfe6ff });
  caja(3.25, 4.05, 0, 1.15, 0.7, 1.45, 'liso', 0xe6e4e2);
  aviso('frente', 3.3, 4.0, 0.45, 0.95, 0.68, 'Crem Helado', { fondo: 0xd0303a, tinta: 0xffffff });
  // drugstore window: grille, poster, zigzag plinth
  ventana('frente', 6.6, 8.3, 0.85, 2.75, ZB, { vidrio: 0x343c42, marco: NEGRO });
  for (let i = 1; i < 7; i++) caja(6.6 + i * 0.243, 6.625 + i * 0.243, 0.85, 2.75, ZB - 0.08, ZB, 'metal', NEGRO);
  for (let i = 1; i < 7; i++) caja(6.6, 8.3, 0.85 + i * 0.27, 0.875 + i * 0.27, ZB - 0.08, ZB, 'metal', NEGRO);
  pano('frente', 6.75, 7.55, 0.95, 2.4, ZB - 0.1, 'liso', 0xe3c65a);
  rejilla(6.8, 7.5, 1.0, 1.95, 2, 4, (a, b, c, d, i, j) =>
    pano('frente', a, b, c, d, ZB - 0.11, 'liso', (i + j) % 2 ? 0xc9b6da : 0xefe0a8), { margenX: 0.03, margenY: 0.03 });
  aviso('frente', 6.8, 7.5, 2.0, 2.35, ZB - 0.11, '20%', { fondo: 0xe3c65a, tinta: 0xc2332f });
  caja(5.7, 8.95, 0, 0.7, ZB - 0.05, ZB, 'liso', 0x2a2422);
  for (let i = 0; i < 5; i++) {
    const x = 5.78 + i * 0.63;
    trazo(FB, 0.065, [[x, 0.62], [x + 0.3, 0.08], [x + 0.58, 0.62]], 0.07, 0xc98f4a, 0, 0);
    trazo(FB, 0.065, [[x + 0.15, 0.64], [x + 0.3, 0.36], [x + 0.44, 0.64]], 0.06, 0xc98f4a, 0, 0);
  }
  for (let i = 0; i < 4; i++) trazo(FB, 0.02, [[6.55 + i * 0.46, 2.8], [6.78 + i * 0.46, 3.0], [6.98 + i * 0.46, 2.8]], 0.06, 0xc98f4a, 0, 0);
  // graffiti tags
  trazo(FB, 0.03, [[5.8, 1.0], [5.85, 1.9], [6.15, 1.6], [5.95, 1.05], [6.35, 1.9], [6.4, 1.1]], 0.1, 0xf0f0f0, 0, 0);
  for (let i = 0; i < 4; i++) trazo(FB, 0.03, [[2.55, 0.8 + i * 0.4], [2.7, 1.0 + i * 0.4], [2.8, 0.8 + i * 0.4], [3.0, 1.0 + i * 0.4]], 0.035, 0x26304f, 0, 0);
  pano('frente', 8.85, 9.1, 0, 3.0, ZB - 0.02, 'liso', ORO);
  // roller shutter
  caja(9.1, 12.05, 2.75, 3.15, ZB - 0.12, ZB, 'metal', 0x85878a);
  pano('frente', 9.15, 11.1, 0.1, 2.75, ZB - 0.03, 'metal', 0xb4b6b9);
  for (let i = 0; i < 17; i++) pano('frente', 9.15, 11.1, 0.18 + i * 0.15, 0.21 + i * 0.15, ZB - 0.04, 'liso', 0x7c7f84);
  trazo(FB, 0.055, [[9.9, 2.2], [10.1, 2.45], [10.25, 2.15], [10.45, 2.45], [10.6, 2.15], [10.9, 2.35]], 0.06, NEGRO, 0, 0);
  trazo(FB, 0.055, [[9.3, 0.6], [9.45, 0.9], [9.6, 0.6], [9.75, 0.95], [9.95, 0.6]], 0.06, NEGRO, 0, 0);
  trazo(FB, 0.055, [[10.2, 1.0], [10.0, 1.4], [10.3, 1.8], [10.7, 1.6], [10.7, 1.1], [10.2, 1.0]], 0.05, 0x5b3d78, 0, 0);
  // grilled window
  ventana('frente', 11.15, 12.02, 0.1, 2.75, ZB, { vidrio: 0x59636a, marco: 0x55585c });
  for (let i = 1; i < 5; i++) caja(11.15 + i * 0.174, 11.17 + i * 0.174, 0.1, 2.75, ZB - 0.08, ZB, 'metal', NEGRO);
  for (let i = 1; i < 10; i++) caja(11.15, 12.02, 0.1 + i * 0.265, 0.12 + i * 0.265, ZB - 0.08, ZB, 'metal', NEGRO);
  for (let i = 0; i < 4; i++) trazo(FB, 0.03, [[12.12, 0.9 + i * 0.45], [12.28, 1.15 + i * 0.45], [12.36, 0.9 + i * 0.45], [12.48, 1.1 + i * 0.45]], 0.05, i % 2 ? 0x9fb84a : 0x5c4a70, 0, 0);
  // OXXO shopfront
  caja(12.55, 17.1, 2.75, 3.15, ZB - 0.12, ZB, 'metal', 0x7c7e81);
  ventana('frente', 12.6, 14.4, 0.1, 2.75, ZB, { vidrio: 0x66747c, marco: 0xc9cccf, nx: 2 });
  aviso('frente', 12.7, 13.42, 1.95, 2.5, ZB - 0.08, '50%', { fondo: 0xe6c33c, tinta: 0xc2332f });
  aviso('frente', 12.7, 13.42, 1.25, 1.9, ZB - 0.08, '50%', { fondo: 0xe6c33c, tinta: 0xc2332f });
  pano('frente', 13.55, 14.32, 0.9, 2.65, ZB - 0.08, 'liso', 0x8e1f22);
  aviso('frente', 13.6, 14.28, 2.25, 2.6, ZB - 0.09, 'PIZZA', { fondo: 0x8e1f22, tinta: 0xf2dfc0 });
  disco(FB, 0.1, 13.95, 1.45, 0.36, 0.5, 0xd98a35);
  disco(FB, 0.11, 13.95, 1.45, 0.29, 0.42, 0xc7502c);
  ventana('frente', 14.4, 16.2, 0, 2.75, 1.5, { vidrio: 0x2f373d, marco: 0xc9cccf, nx: 2 });
  caja(15.3, 16.0, 0, 1.9, 1.0, 1.48, 'liso', 0x9c2226);
  pano('frente', 15.37, 15.93, 0.3, 1.6, 0.98, 'vidrio', 0x39444b);
  ventana('frente', 16.25, 17.05, 0.1, 2.75, ZB, { vidrio: 0x5a6a78, marco: 0xc9cccf, nx: 2 });
  for (let i = 0; i < 4; i++) trazo(FB, 0.03, [[17.25, 0.4 + i * 0.6], [17.45, 0.8 + i * 0.6], [17.6, 0.4 + i * 0.6], [17.8, 0.8 + i * 0.6], [18.0, 0.45 + i * 0.6]], 0.06, 0x3a3226, 0, 0);

  // ---------- right side (avenue) ----------
  // upper mural
  const dq = (pts, c, d) => q(D0, d || 0.02, pts, c);
  for (let k = 0; k < 5; k++) {
    const a = k * B + (k ? 0.45 : 0.6), b = (k + 1) * B - 0.45;
    caja(XD, XD + 0.05, 6.17, 6.4, a, b, 'metal', NEGRO);
    ventana('der', a, b, 3.95, 6.17, XD, { vidrio: VID, marco: NEGRO, nx: 4, grosor: 0.08 });
  }
  // dumbbell
  caja(XD, XD + 0.02, 7.35, 7.65, 0.8, 12.2, 'liso', 0x7d8794);
  [[1.0, 0.9], [1.6, 1.15], [2.2, 1.0], [10.2, 1.0], [10.8, 1.15], [11.4, 0.9]].forEach(([z, h]) =>
    pano('der', z, z + 0.5, 7.5 - h, 7.5 + h, XD + 0.03, 'liso', 0x8f98a5));
  // girl character
  dq([[3.3, 8.9], [9.9, 8.9], [9.3, 7.0], [3.9, 7.0]], 0xc9464a, 0.035);
  dq([[8.4, 9.0], [10.2, 8.6], [9.9, 6.9], [8.9, 7.6]], 0xe58a80, 0.04);
  disco(D0, 0.05, 6.4, 7.65, 2.1, 1.15, 0xf0e4da);
  [[4.5, 5.6], [5.6, 6.8], [6.8, 8.2]].forEach(([a, b]) => dq([[a, 8.85], [b, 8.85], [(a + b) / 2, 8.1], [(a + b) / 2, 8.1]], 0xc9464a, 0.06));
  disco(D0, 0.06, 5.6, 7.6, 0.2, 0.38, NEGRO);
  disco(D0, 0.06, 7.2, 7.6, 0.2, 0.38, NEGRO);
  disco(D0, 0.06, 4.9, 7.1, 0.3, 0.2, 0x8fd0cf);
  disco(D0, 0.06, 7.95, 7.1, 0.3, 0.2, 0x8fd0cf);
  trazo(D0, 0.06, [[6.1, 7.0], [6.4, 6.85], [6.7, 7.0]], 0.08, 0x8c2f36, 0, 0);
  for (let i = 0; i < 8; i++) pano('der', B - 0.43, B + 0.43, 3.95 + i * 0.31, 4.26 + i * 0.31, XD + 0.03, 'liso', i % 2 ? 0xe4d873 : 0x6cb7d2);
  // yellow character with weight plate
  dq([[12.3, 8.7], [17.6, 8.9], [18.2, 6.5], [12.6, 6.5]], 0xe0b049, 0.035);
  pano('der', 2 * B - 0.43, 2 * B + 0.43, 3.95, 6.45, XD + 0.03, 'liso', 0xe0b049);
  disco(D0, 0.05, 14.8, 7.9, 1.3, 0.7, 0xf0ece2);
  disco(D0, 0.06, 15.1, 7.75, 0.35, 0.35, NEGRO);
  trazo(D0, 0.06, [[13.6, 7.0], [14.8, 6.8], [16.0, 7.05]], 0.1, NEGRO, 0, 0);
  disco(D0, 0.05, 18.4, 7.55, 1.3, 1.1, 0x6f7681);
  disco(D0, 0.06, 18.4, 7.55, 0.85, 0.75, 0xa7adb6);
  disco(D0, 0.07, 18.4, 7.55, 0.3, 0.27, 0x4a5059);
  // far characters
  dq([[21.2, 8.8], [25.0, 8.8], [26.0, 6.6], [20.6, 6.6]], TEAL, 0.035);
  disco(D0, 0.05, 23.2, 7.7, 1.5, 0.95, 0xefe6dc);
  disco(D0, 0.06, 22.7, 7.8, 0.17, 0.3, NEGRO);
  disco(D0, 0.06, 23.8, 7.8, 0.17, 0.3, NEGRO);
  dq([[26.2, 8.8], [29.6, 8.8], [30.4, 6.6], [27.0, 6.6]], 0xd2574f, 0.035);
  disco(D0, 0.05, 28.6, 7.7, 1.2, 0.85, 0xe6d46e);
  dq([[32.0, 8.9], [34.0, 8.9], [37.5, 3.6], [35.0, 3.6]], TEAL, 0.03);
  dq([[34.0, 8.9], [35.2, 8.9], [38.9, 3.6], [37.5, 3.6]], 0x4f9fd0, 0.03);

  // ground floor, avenue side
  pano('der', ZB, 1.4, 0, 3.2, XD + 0.015, 'liso', 0xc9a53a);
  for (let i = 0; i < 3; i++) trazo(D0, 0.03, [[0.6, 0.6 + i * 0.7], [0.8, 1.0 + i * 0.7], [1.0, 0.6 + i * 0.7], [1.25, 1.0 + i * 0.7]], 0.06, 0x3a3226, 0, 0);
  for (let k = 0; k < 4; k++) {
    const z = k * B;
    caja(XD, XD + 0.1, 2.75, 3.2, z + 1.4, z + B - 0.5, 'metal', 0x85878a);
    caja(XD, XD + 0.06, 0, 3.2, z + B - 0.45, z + B + 0.45, 'liso', k % 2 ? 0xd8d4c8 : 0xc9b98c);
    if (k % 2 === 0) {
      ventana('der', z + 1.5, z + 4.1, 0.1, 2.75, XD, { vidrio: 0x5f6f78, marco: 0xd5d7d9, nx: 3 });
      ventana('der', z + 4.2, z + B - 0.55, 0, 2.75, XD, { vidrio: 0x3b454c, marco: 0xd5d7d9, nx: 2 });
      pano('der', z + 1.65, z + 2.25, 1.0, 2.2, XD + 0.08, 'liso', 0xc2332f);
      pano('der', z + 3.35, z + 3.95, 1.0, 2.2, XD + 0.08, 'liso', 0xe6c33c);
    } else {
      ventana('der', z + 0.6, z + 2.9, 0, 2.75, XD, { vidrio: 0x3b454c, marco: 0xd5d7d9, nx: 2 });
      pano('der', z + 3.1, z + B - 0.55, 0.05, 2.75, XD + 0.03, 'metal', 0xd9dbdc);
      for (let i = 0; i < 13; i++) pano('der', z + 3.1, z + B - 0.55, 0.2 + i * 0.19, 0.23 + i * 0.19, XD + 0.04, 'liso', 0x9a9da1);
    }
  }
  pano('der', 4 * B + 0.5, F, 0, 3.3, XD + 0.015, 'liso', AZUL);
  pano('der', 29, 31.6, 0, 2.7, XD + 0.03, 'metal', 0x5c6a78);
  for (let i = 1; i < 9; i++) pano('der', 29, 31.6, i * 0.3, i * 0.3 + 0.03, XD + 0.04, 'liso', 0x3d4854);

  // ---------- left side: blue wall, green slots and downpipes ----------
  pano('izq', 1.5, F, 0, 3.3, XI - 0.015, 'liso', AZUL);
  [[12.6, 14.2], [33.6, 35.0]].forEach(([a, b]) => {
    caja(XI - 0.1, XI, 6.7, 6.9, a - 0.1, b + 0.1, 'liso', VERDE);
    ventana('izq', a, b, 3.9, 6.7, XI, { vidrio: 0x2f3a40, marco: VERDE, grosor: 0.2, saliente: 0.08, nx: 2 });
  });
  [[0.8, 6.9], [10.6, 6.6], [21, 6.6], [29.5, 6.4]].forEach(([z, h]) =>
    caja(XI - 0.1, XI, 3.3, h, z, z + 0.25, 'liso', VERDE));
  [9.6, 25].forEach(z => caja(XI - 0.08, XI, 0, 9.1, z, z + 0.08, 'metal', 0x6d7fae));
  for (let i = 1; i < 6; i++) pano('izq', i * B, i * B + 0.03, 3.3, 9.1, XI - 0.012, 'liso', 0x17256f);

  // ---------- back: plain wall with small service windows ----------
  pano('fondo', XI, XD, 0, 0.6, F - 0.0, 'concreto', 0x6d6f74);
  rejilla(1.5, 17, 4.6, 5.9, 4, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, F - 0.07 + 0.01, { vidrio: VID, marco: NEGRO, nx: 2, saliente: 0.06 }), { margenX: 0.9, margenY: 0 });
}
