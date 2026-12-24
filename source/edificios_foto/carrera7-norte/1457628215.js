export const medidas = { ancho: 70.8, fondo: 29.0, alto: 25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa7a49b, CON2 = 0x96958f, LAT = 0xb3ab9a, SLATE = 0x4b5058, JUNTA = 0x34383e;
  const ROJO = 0xa8322a, NAR = 0xe2552b, GL = 0x4d6172, GLD = 0x36424d, NEG = 0x1d2126;
  const NAVY = 0x14244f, AZUL = 0x16308c, BLANCO = 0xe6e7e8, BEIGE = 0xc9c5bc;
  const F = [5.5, 9.1, 12.7, 16.3, 19.9];
  const TOP = 25, CIEL = 23.7, SOF = 4.9, ROOF = 24;
  const R = z => 67.5 + 0.0996 * z;   // upper right wall (oblique)
  const G = z => 66.2 + 0.0996 * z;   // ground-floor right wall
  const L = z => 0.02 + 0.1004 * z;   // left wall
  const B = x => 26.5 - (x - 2.65) * 2.2 / 48.2; // back wall

  // vertical quad between two plan points
  const muro = (xa, za, xb, zb, y0, y1, m, c) =>
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], m, c);
  // quad on right oblique wall
  const der = (z0, z1, y0, y1, o, m, c) => muro(R(z0) + o, z0, R(z1) + o, z1, y0, y1, m, c);
  const derG = (z0, z1, y0, y1, o, m, c) => muro(G(z0) + o, z0, G(z1) + o, z1, y0, y1, m, c);
  // horizontal quad
  const horiz = (x0, x1, z0, z1, y, m, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);
  // projecting band on right wall
  const bandaDer = (z0, z1, y0, y1, o, m, c) => {
    der(z0, z1, y0, y1, o, m, c);
    for (const y of [y0, y1])
      cuad([R(z0) - 0.05, y, z0], [R(z0) + o, y, z0], [R(z1) + o, y, z1], [R(z1) - 0.05, y, z1], m, c);
    for (const z of [z0, z1])
      muro(R(z) - 0.05, z, R(z) + o, z, y0, y1, m, c);
  };

  // ---------- MASSING ----------
  // ground floor, set back under the overhang
  caja(3.9, 66.1, 0, SOF, 1.9, 22.5, 'concreto', CON2);
  caja(3.9, 50.8, 0, SOF, 22.5, 24.2, 'concreto', CON2);
  caja(54.3, 66.1, 0, SOF, 22.5, 27.9, 'concreto', CON2);
  pano('frente', 1.4, 66.38, 0, SOF, 1.8, 'concreto', CON2);
  muro(1.4, 1.8, 2.62, 26.5, 0, SOF, 'concreto', CON2);
  derG(1.8, 28, 0, SOF, 0, 'liso', BEIGE);
  // upper floors
  caja(2.75, 5, SOF, CIEL, 0.3, 24.2, 'concreto', CON);
  caja(5, 43, SOF, CIEL, 2, 24.2, 'concreto', CON2);
  caja(43, 67.4, SOF, CIEL, 0.05, 22.5, 'concreto', CON2);
  caja(43, 50.8, SOF, CIEL, 22.5, 24.2, 'concreto', CON2);
  caja(54.3, 67.4, SOF, CIEL, 22.5, 27.9, 'concreto', CON2);
  // overhang soffits
  horiz(0.05, 67.5, 0, 2, SOF, 'concreto', 0x85847f);
  cuad([66.2, SOF, 1.8], [R(1.8), SOF, 1.8], [R(28), SOF, 28], [69, SOF, 28], 'concreto', 0x85847f);
  cuad([L(0), SOF, 0], [3, SOF, 0], [3, SOF, 26.3], [2.65, SOF, 26.4], 'concreto', 0x85847f);

  // left blank wall with panel joints
  muro(L(0), 0, 2.65, 26.5, SOF, TOP, 'concreto', LAT);
  for (let y = 5.8; y < 24.8; y += 0.95)
    muro(L(0.1) - 0.015, 0.1, 2.64, 26.4, y, y + 0.035, 'liso', 0x8b8577);

  // back walls
  muro(2.65, 26.5, 50.85, 24.3, 0, TOP, 'concreto', LAT);
  muro(50.85, 24.3, 50.85, 22.6, 0, TOP, 'concreto', LAT);
  muro(50.85, 22.6, 54.2, 22.6, 0, TOP, 'concreto', LAT);
  muro(54.2, 22.6, 54.2, 28, 0, TOP, 'concreto', LAT);
  muro(54.2, 28, 70.28, 28, 0, TOP, 'concreto', LAT);
  for (const f of F) {
    for (let i = 0; i < 11; i++) {
      const a = 5 + i * 4.1, b = a + 3.2;
      muro(a - 0.08, B(a) + 0.03, b + 0.08, B(b) + 0.03, f + 0.82, f + 2.88, 'metal', NEG);
      muro(a, B(a) + 0.05, b, B(b) + 0.05, f + 0.9, f + 2.8, 'vidrio', GL);
      const m = (a + b) / 2;
      muro(m - 0.03, B(m) + 0.08, m + 0.03, B(m) + 0.08, f + 0.9, f + 2.8, 'metal', NEG);
    }
    for (let i = 0; i < 4; i++)
      ventana('fondo', 55.2 + i * 3.7, 58.2 + i * 3.7, f + 0.9, f + 2.8, 28, { vidrio: GL, marco: NEG, nx: 2 });
  }
  pano('fondo', 57, 61, 0, 3.2, 28.04, 'metal', 0x5a5e62);

  // ---------- ROOF ----------
  cuad([L(0), ROOF, 0], [50.85, ROOF, 0], [50.85, ROOF, 24.3], [2.65, ROOF, 26.5], 'concreto', 0x85837d);
  cuad([50.85, ROOF, 0], [67.5, ROOF, 0], [R(22.6), ROOF, 22.6], [50.85, ROOF, 22.6], 'concreto', 0x85837d);
  cuad([54.2, ROOF, 22.6], [R(22.6), ROOF, 22.6], [R(28), ROOF, 28], [54.2, ROOF, 28], 'concreto', 0x85837d);
  caja(28, 35, CIEL, 24.95, 13, 19, 'concreto', CON);
  caja(56, 61, CIEL, 24.9, 13, 18, 'concreto', CON);
  for (let i = 0; i < 4; i++) caja(12 + i * 3.4, 14 + i * 3.4, CIEL, 24.8, 15, 17, 'metal', 0x9a9c9d);

  // ---------- SLATE FRAME ----------
  caja(0.05, 2.5, SOF, CIEL, 0, 0.4, 'liso', SLATE);
  caja(0.05, 67.5, CIEL, TOP, 0, 0.35, 'liso', SLATE);
  for (let y = 5.8; y < 24.8; y += 0.95)
    pano('frente', 0.06, y > CIEL ? 67.5 : 2.5, y, y + 0.03, -0.015, 'liso', JUNTA);
  pano('frente', 1.25, 1.28, SOF, CIEL, -0.015, 'liso', JUNTA);
  for (let x = 2.5; x < 67; x += 1.5) pano('frente', x, x + 0.03, CIEL, TOP, -0.015, 'liso', JUNTA);
  // vertical glazed slot
  pano('frente', 2.5, 3.7, SOF, CIEL, 0.26, 'vidrio', GLD);
  caja(2.5, 2.8, SOF, CIEL, 0.1, 0.35, 'metal', NEG);
  pano('frente', 3.2, 3.25, SOF, CIEL, 0.22, 'metal', NEG);
  for (let y = 5.5; y < 23.6; y += 1.2) pano('frente', 2.8, 3.7, y, y + 0.05, 0.22, 'metal', NEG);
  // grey pilasters framing the balconies
  caja(3.7, 5, SOF, CIEL, -0.05, 2, 'concreto', CON);
  caja(41.6, 43, SOF, CIEL, -0.35, 2, 'concreto', CON);
  horiz(41.6, 43, -0.35, 0.1, SOF, 'concreto', CON2);
  for (let y = 5.8; y < 23.5; y += 0.9) {
    pano('frente', 3.7, 5, y, y + 0.03, -0.065, 'liso', 0x77766f);
    pano('frente', 41.6, 43, y, y + 0.03, -0.365, 'liso', 0x77766f);
  }

  // ---------- BALCONIES ----------
  const X0 = 5, X1 = 41.6;
  caja(X0, X1, 23.2, CIEL, 0, 2, 'concreto', CON);
  horiz(X0, X1, 0, 2, 23.19, 'liso', 0x8d8b85);
  F.forEach((f, k) => {
    if (k === 0) {
      caja(X0, X1, SOF, f, -0.05, 2, 'concreto', CON);
      for (let x = X0 + 2.4; x < X1; x += 2.44) pano('frente', x, x + 0.03, SOF, f, -0.065, 'liso', 0x77766f);
    } else {
      caja(X0, X1, f - 0.5, f, 0, 2, 'concreto', CON);
      horiz(X0, X1, 0.12, 2, f - 0.51, 'liso', ROJO);
      pano('frente', X0, X1, f - 0.7, f - 0.5, 1.93, 'liso', ROJO);
      // soffit downlights
      for (let x = X0 + 1.5; x < X1; x += 3) horiz(x, x + 0.25, 0.8, 1.05, f - 0.525, 'liso', 0xf3ead2);
    }
    baranda('frente', X0, X1, f, 0.1, { alto: 1.05, color: 0xaab4b8, vidrio: 0xb9cdd6, cada: 1.5 });
    const n = 9, w = (X1 - X0) / n;
    for (let i = 0; i < n; i++) {
      const a = X0 + i * w;
      ventana('frente', a + 0.06, a + w * 0.7, f + 0.05, f + 2.88, 2, { vidrio: GLD, marco: NEG, nx: 2 });
      ventana('frente', a + w * 0.7 + 0.04, a + w - 0.06, f + 0.05, f + 2.88, 2, { vidrio: GL, marco: NEG, nx: (i + k) % 2 ? 2 : 1 });
    }
  });

  // ---------- CORNER CURTAIN WALL: FRONT ----------
  const C0 = 43, C1 = 67.5, N = 17, W = (C1 - C0) / N;
  for (const f of F) pano('frente', C0, C1, f, f + 3.8 > CIEL ? CIEL : f + 3.6, 0, 'vidrio', GL);
  for (let i = 0; i <= N; i++) {
    const x = Math.min(C0 + i * W, C1 - 0.05);
    caja(x, x + 0.05, 5.8, CIEL, -0.05, 0.02, 'metal', NEG);
  }
  for (const f of F) for (const d of [0.35, 1.6, 2.85])
    pano('frente', C0, C1, f + d, f + d + 0.05, -0.04, 'metal', NEG);
  // concrete bands of different lengths, wrapping the corner
  const largo = [17, 10, 12, 9, 11];
  F.forEach((f, k) => {
    const x0 = C1 - largo[k] * W, y0 = k ? f - 0.3 : SOF, y1 = k ? f + 0.32 : 5.85;
    const xe = R(-0.5);
    caja(x0, xe, y0, y1, -0.5, 0.03, 'concreto', CON);
    horiz(x0, xe, -0.5, 0.03, y0, 'concreto', CON2);
    bandaDer(-0.5, k ? 19 : 28, y0, y1, 0.4, 'concreto', CON);
  });
  // tilted-open awning windows
  const abiertas = [[0, 2], [0, 4], [0, 6], [0, 7], [0, 8], [0, 11], [1, 8], [1, 10], [1, 12], [2, 5], [3, 9]];
  for (const [k, i] of abiertas) {
    const a = C0 + i * W + 0.08, b = a + W - 0.12, y = F[k] + (k ? 1.6 : 1.55);
    cuad([a, y, -0.04], [b, y, -0.04], [b, y - 0.65, -0.42], [a, y - 0.65, -0.42], 'vidrio', 0x9fb0ba);
    pano('frente', a, b, y - 0.75, y - 0.02, -0.03, 'liso', NEG);
  }

  // ---------- CORNER CURTAIN WALL: RIGHT SIDE ----------
  for (const f of F) der(0, 27.2, f, Math.min(f + 3.6, CIEL), 0, 'vidrio', GLD);
  for (let i = 0; i <= 13; i++) {
    const z = i * 1.46;
    der(z, z + 0.05, 5.8, CIEL, 0.04, 'metal', NEG);
  }
  for (let i = 1; i < 6; i++) der(19.5 + i * 1.3, 19.55 + i * 1.3, 5.8, CIEL, 0.04, 'metal', NEG);
  for (const f of F) for (const d of [0.35, 1.6, 2.85])
    der(0, 27.2, f + d, f + d + 0.05, 0.035, 'metal', NEG);
  bandaDer(19, 19.45, 5.85, CIEL, 0.2, 'metal', NEG);
  for (const [k, i] of [[1, 5], [1, 7], [2, 2], [2, 4], [2, 6], [3, 5], [2, 11], [3, 12], [1, 11]]) {
    const a = i * 1.46 + 0.08, b = a + 1.34, y = F[k] + 1.6;
    cuad([R(a) + 0.04, y, a], [R(b) + 0.04, y, b], [R(b) + 0.42, y - 0.65, b], [R(a) + 0.42, y - 0.65, a], 'vidrio', 0x9fb0ba);
    der(a, b, y - 0.75, y - 0.02, 0.03, 'liso', NEG);
  }
  // top fascia and orange frame at the rear of the side
  der(0, 19.4, CIEL, TOP, 0, 'liso', SLATE);
  der(19.4, 28, CIEL, TOP, 0, 'liso', NAR);
  bandaDer(19.4, 28, CIEL - 0.3, TOP, 0.35, 'liso', NAR);
  bandaDer(27.1, 28, 5.85, CIEL, 0.35, 'liso', NAR);

  // ---------- GROUND FLOOR: FRONT ----------
  const P = 1.8, S = 1.68;
  const letrero = (a, b, y0, c) => caja(a, b, y0, SOF, S, P + 0.1, 'liso', c);
  caja(1.45, 2.3, 0, SOF, 1.5, 2, 'concreto', CON2);

  // Mitsubishi
  letrero(2.3, 9, 3.75, 0x25211f);
  aviso('frente', 4, 8.6, 3.95, 4.75, S - 0.02, 'MITSUBISHI MOTORS', { fondo: 0x25211f, tinta: 0xf2f2f2 });
  const rombo = (x, y, w, h, z, c) =>
    cuad([x - w, y, z], [x, y - h, z], [x + w, y, z], [x, y + h, z], 'liso', c);
  rombo(3.3, 4.53, 0.16, 0.25, S - 0.03, 0xd8202a);
  cuad([3.3, 4.28, S - 0.03], [3.14, 4.03, S - 0.03], [2.82, 4.03, S - 0.03], [2.98, 4.28, S - 0.03], 'liso', 0xd8202a);
  cuad([3.3, 4.28, S - 0.03], [3.46, 4.03, S - 0.03], [3.78, 4.03, S - 0.03], [3.62, 4.28, S - 0.03], 'liso', 0xd8202a);
  ventana('frente', 2.4, 8.9, 0.05, 3.7, P, { vidrio: GLD, marco: 0x7d8286, nx: 5 });
  aviso('frente', 2.6, 6.6, 2.9, 3.6, P - 0.1, 'PARA COMENZAR UNA AVENTURA', { fondo: 0x2b5f9e, tinta: 0xffffff });
  pano('frente', 2.6, 6.6, 2.7, 2.9, P - 0.1, 'liso', 0xb3282c);

  // Bancolombia
  letrero(9, 17.5, 3.75, 0x241d1b);
  aviso('frente', 11.6, 15.6, 3.98, 4.75, S - 0.02, 'Bancolombia', { fondo: 0x241d1b, tinta: 0xffffff });
  for (let i = 0; i < 3; i++) {
    const y = 4.15 + i * 0.17, d = i === 1 ? 0.06 : 0;
    cuad([11.05 + d, y, S - 0.03], [11.45 + d, y + 0.09, S - 0.03], [11.45 + d, y + 0.18, S - 0.03], [11.05 + d, y + 0.09, S - 0.03], 'liso', 0xffffff);
  }
  pano('frente', 9, 17.5, 3.75, 3.86, S - 0.02, 'liso', 0xf0b62a);
  ventana('frente', 9.1, 15.8, 0.05, 3.7, P, { vidrio: GLD, marco: 0x9a9fa2, nx: 5 });
  pano('frente', 15.8, 17.4, 0, 3.75, P - 0.04, 'liso', BLANCO);
  ventana('frente', 10.5, 12.9, 0.05, 2.4, P - 0.05, { vidrio: 0x5b6c76, marco: 0xb5babd, nx: 2 });
  // coloured strokes on the glass
  [[13.1, 14.2, 1.2, 0xe8642f], [13.4, 14.9, 1.0, 0x7cc4e0], [13.2, 14.8, 0.65, 0xd4d84a], [14.9, 15.7, 1.25, 0xe6d63c], [14.9, 15.7, 0.7, 0x7a55b5], [9.3, 10.3, 0.9, 0x36a5d8], [9.5, 10.4, 1.2, 0x5fbf5a]]
    .forEach(([a, b, y, c]) => cuad([a, y, P - 0.08], [b, y + 0.18, P - 0.08], [b, y + 0.4, P - 0.08], [a, y + 0.2, P - 0.08], 'liso', c));

  // Hyundai
  letrero(17.5, 25, 3.75, 0x2f2a28);
  aviso('frente', 19.2, 24.7, 3.95, 4.75, S - 0.02, 'HYUNDAI  Automotor.co', { fondo: 0x2f2a28, tinta: 0xe4e6e8 });
  for (let i = 0; i < 12; i++) {
    const t = i * Math.PI / 6, u = (i + 1) * Math.PI / 6;
    const q = (r, s, e) => [18.4 + r * Math.cos(e), 4.34 + s * Math.sin(e), S - 0.03];
    cuad(q(0.5, 0.3, t), q(0.5, 0.3, u), q(0.42, 0.23, u), q(0.42, 0.23, t), 'metal', 0xd5d8da);
  }
  cuad([18.12, 4.17, S - 0.03], [18.22, 4.15, S - 0.03], [18.32, 4.52, S - 0.03], [18.22, 4.54, S - 0.03], 'metal', 0xd5d8da);
  cuad([18.48, 4.15, S - 0.03], [18.58, 4.17, S - 0.03], [18.68, 4.54, S - 0.03], [18.58, 4.52, S - 0.03], 'metal', 0xd5d8da);
  pano('frente', 18.25, 18.55, 4.31, 4.38, S - 0.03, 'metal', 0xd5d8da);
  ventana('frente', 17.7, 24.9, 0.05, 3.7, P, { vidrio: 0x66757c, marco: 0x9a9fa2, nx: 5 });

  // orange portal
  caja(25, 27.4, 0, SOF, 1.45, 2, 'liso', NAR);

  // Imagenes Diagnosticas del Country
  letrero(27.4, 51.5, 3.6, NAVY);
  aviso('frente', 34.4, 39.6, 3.7, 4.8, S - 0.02, 'Imágenes Diagnósticas del Country', { fondo: NAVY, tinta: 0xffffff });
  for (let i = 0; i < 6; i++) {
    const t = i * Math.PI / 6, u = t + Math.PI / 6, c = [33.8, 4.25, S - 0.03];
    const q = e => [33.8 + 0.42 * Math.cos(e), 4.25 + 0.42 * Math.sin(e), S - 0.03];
    cuad(q(t), q(u), q(t + Math.PI), q(u + Math.PI), 'liso', 0xc9d2e2);
    cuad(c, q(t), q(u), c, 'liso', 0xc9d2e2);
    cuad(c, q(t + Math.PI), q(u + Math.PI), c, 'liso', 0xc9d2e2);
  }
  pano('frente', 33.73, 33.87, 3.98, 4.52, S - 0.045, 'liso', NAVY);
  pano('frente', 33.53, 34.07, 4.18, 4.32, S - 0.045, 'liso', NAVY);
  ventana('frente', 27.5, 33.4, 0.05, 3.55, P, { vidrio: GLD, marco: 0x3a3e42, nx: 4 });
  ventana('frente', 33.7, 39.9, 0.05, 3.55, P, { vidrio: GLD, marco: 0x3a3e42, nx: 4 });
  pano('frente', 33.42, 33.68, 0, 3.6, P - 0.05, 'liso', BLANCO);
  for (const y of [0.75, 3.0]) pano('frente', 27.5, 39.9, y, y + 0.16, P - 0.08, 'liso', 0x22262b);
  // hexagonal vinyl lattice
  for (const x0 of [28.2, 31.6, 37]) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const x = x0 + i * 0.38, y = 1.25 + j * 0.45;
    rombo(x, y, 0.15, 0.19, P - 0.08, 0xaeb6bb);
  }
  // white hoarding panels
  pano('frente', 40, 51.5, 0, 3.6, P - 0.06, 'liso', BLANCO);
  for (let x = 41.9; x < 51; x += 1.92) pano('frente', x, x + 0.03, 0, 3.6, P - 0.075, 'liso', 0xb4b6b8);

  // Colmedica: diamond mural
  pano('frente', 51.5, 57, 0, 3.6, P - 0.06, 'liso', 0xeceef2);
  const azules = [0x173a9e, 0x7284bf, 0x1b2f86, 0x9aa7cd, 0x2a56b8];
  for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) {
    const x = 51.85 + i * 0.6 + (j % 2) * 0.3, y = 0.42 + j * 0.345;
    if (x > 56.72) continue;
    const h = (i * 7 + j * 5 + i * j * 3) % 11;
    if (h === 4 || (i + j === 12) || (i === 0 && j > 3 && j < 7)) continue;
    rombo(x, y, 0.275, 0.315, P - 0.075, azules[h % 5]);
  }
  // Colmedica sign over white fascia
  caja(51.5, 66.3, 3.6, SOF, S + 0.02, P + 0.1, 'liso', BEIGE);
  caja(53.2, 65.2, 3.75, 4.72, S - 0.12, S + 0.05, 'liso', AZUL);
  aviso('frente', 53.4, 59.4, 3.8, 4.67, S - 0.14, 'Centro de Diagnóstico', { fondo: 0x14286f, tinta: 0xffffff });
  pano('frente', 59.6, 60.3, 3.75, 4.72, S - 0.14, 'liso', 0xd8392f);
  aviso('frente', 60.5, 64.7, 3.8, 4.67, S - 0.14, 'COLMÉDICA', { fondo: 0x14286f, tinta: 0xffffff });
  ventana('frente', 57.05, 66.3, 0.05, 3.58, P, { vidrio: 0x5f6f76, marco: 0xa4a9ab, nx: 7 });
  pano('frente', 61.6, 62.8, 0.1, 3.5, P - 0.03, 'liso', 0xd6dad8);
  for (const y of [0.65, 1.15]) pano('frente', 57.1, 66.25, y, y + 0.32, P - 0.08, 'liso', 0xa3adb0);

  // ---------- GROUND FLOOR: RIGHT SIDE ----------
  derG(1.85, 12.2, 0.05, 3.55, 0.03, 'vidrio', 0x5f6f76);
  for (let i = 0; i <= 8; i++) derG(1.85 + i * 1.28, 1.91 + i * 1.28, 0, 3.6, 0.07, 'metal', 0xa4a9ab);
  derG(1.85, 12.2, 3.52, 3.6, 0.07, 'metal', 0xa4a9ab);
  derG(8.3, 10.7, 0.1, 3.5, 0.05, 'liso', 0xd6dad8);
  for (const y of [0.65, 1.15]) derG(1.9, 12.1, y, y + 0.32, 0.08, 'liso', 0xa3adb0);
  caja(66.3, 67.0, 3.75, 4.72, 3, 7.4, 'liso', AZUL);
  aviso('der', 3.1, 6.6, 3.8, 4.67, 67.02, 'Centro de Diagnóstico', { fondo: 0x14286f, tinta: 0xffffff });
  pano('der', 6.7, 7.4, 3.75, 4.72, 67.02, 'liso', 0xd8392f);
  caja(66.5, 67.33, 3.72, 4.4, 7.9, 11.2, 'liso', BEIGE);
  aviso('der', 7.95, 11.15, 3.75, 4.38, 67.35, 'COLMÉDICA', { fondo: BEIGE, tinta: 0x1c43b8 });
  // orange portals and recessed entrance
  caja(66.8, 68.65, 0, SOF, 12.3, 13.7, 'liso', NAR);
  derG(13.7, 21, 0.05, 3.6, 0.03, 'vidrio', GLD);
  for (let i = 0; i <= 5; i++) derG(13.75 + i * 1.42, 13.81 + i * 1.42, 0, 3.6, 0.06, 'metal', NEG);
  derG(13.7, 21, 3.6, SOF, 0.03, 'liso', 0x55585c);
  caja(67.5, 69.5, 0, SOF, 21, 27.9, 'liso', NAR);
  pano('der', 22.2, 25.4, 0, 3.1, 69.52, 'metal', 0xc24a28);
  for (let y = 0.4; y < 3.1; y += 0.4) pano('der', 22.2, 25.4, y, y + 0.04, 69.54, 'liso', 0x8f351d);
}
