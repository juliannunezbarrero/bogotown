export const medidas = { ancho: 13.2, fondo: 23.1, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb9ab8c, BEIGE2 = 0xa59676, JUNTA = 0x94866a, GRIS = 0x8b8172, MARCO = 0x6f6555,
        NEGRO = 0x1e1f20, VID = 0x5d6c74, VIDOSC = 0x2b3338, AZUL = 0x1f3f86, TOLDO = 0x4b93c4,
        BLANCO = 0xe9e9e6, AMAR = 0xd8c98a, PANEL = 0x9aa3ad, ALU = 0xa9adab, CUB = 0x77746d;
  const H = 12.9, W = 12.3, X0 = 4.9, B = 3.6;

  // ---------- main volumes ----------
  caja(X0, W, B, H, 0, 10.8, 'concreto', BEIGE);
  caja(7.4, W, 0, H, 10.8, 23.0, 'concreto', BEIGE);
  caja(X0, W, 0, B, 0.8, 10.8, 'liso', BLANCO);
  pano('frente', X0, W, B - 0.02, B + 0.3, -0.01, 'concreto', BEIGE2);
  cuad([X0, B, 0], [W, B, 0], [W, B, 0.8], [X0, B, 0.8], 'liso', 0xcfcabd);

  const prisma = (q, y0, y1, col) => {
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'concreto', col);
    }
    cuad([q[0][0], y1, q[0][1]], [q[1][0], y1, q[1][1]], [q[2][0], y1, q[2][1]], [q[3][0], y1, q[3][1]], 'concreto', CUB);
  };
  // Oblique left wing: overhanging upper floors and recessed ground floor
  prisma([[0, 3.4], [4.9, 1.49], [4.9, 7.0], [1.5, 8.2]], 3.3, 12.6, BEIGE);
  cuad([0, 3.3, 3.4], [4.9, 3.3, 1.49], [4.9, 3.3, 7.0], [1.5, 3.3, 8.2], 'liso', 0xcfcabd);
  prisma([[0.5, 4.75], [4.9, 3.0], [4.9, 7.0], [1.5, 8.2]], 0, 3.3, BLANCO);
  cuad([0.5, 0, 4.7], [4.9, 0, 2.95], [4.9, 1.3, 2.95], [0.5, 1.3, 4.7], 'liso', AZUL);
  // Rear wings
  prisma([[2.6, 11.5], [7.5, 10.8], [7.5, 14.5], [3.8, 15.4]], 0, H - 0.1, BEIGE2);
  prisma([[4.7, 18.5], [7.5, 17.7], [7.5, 23.0], [6.2, 23.08]], 0, H - 0.1, BEIGE2);

  // ---------- oblique wing facade ----------
  const dx = 0.9317, dz = -0.3632;
  const P = (t, y, o) => [t * dx + o * dz, y, 3.4 + t * dz - o * dx];
  const ob = (t0, t1, y0, y1, o, m, c) => cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), m, c);
  const obVent = (t0, t1, y0, y1, n, vid, mar) => {
    ob(t0, t1, y0, y1, 0.03, 'metal', mar);
    const w = (t1 - t0 - 0.06) / n;
    for (let i = 0; i < n; i++) ob(t0 + 0.06 + i * w, t0 + i * w + w, y0 + 0.06, y1 - 0.06, 0.06, 'vidrio', vid);
  };
  obVent(0.35, 4.65, 11.35, 12.15, 5, VID, ALU);
  ob(0.35, 4.65, 9.85, 11.33, 0.05, 'metal', PANEL);
  obVent(0.35, 4.65, 8.45, 9.3, 5, VIDOSC, ALU);
  ob(0.35, 4.65, 6.85, 8.43, 0.05, 'metal', PANEL);
  for (let i = 1; i < 14; i++) {
    const t = 0.35 + i * 4.3 / 14;
    ob(t, t + 0.02, 9.85, 11.33, 0.065, 'metal', 0x858e98);
    ob(t, t + 0.02, 6.85, 8.43, 0.065, 'metal', 0x858e98);
  }
  ob(0.3, 4.75, 9.35, 9.8, 0.04, 'concreto', BEIGE2);
  obVent(0.35, 4.65, 3.95, 6.45, 3, VIDOSC, NEGRO);
  ob(0.45, 2.95, 4.05, 6.0, 0.08, 'liso', 0xa99f83);
  ob(3.25, 4.5, 4.6, 6.0, 0.08, 'liso', 0xa99f83);
  // Metal pergola above second-floor opening
  cuad(P(0.4, 6.72, 0), P(4.75, 6.72, 0), P(4.75, 6.62, 0.8), P(0.6, 6.62, 0.8), 'vidrio', 0x75807c);
  cuad(P(0.6, 6.55, 0.8), P(4.75, 6.55, 0.8), P(4.75, 6.68, 0.8), P(0.6, 6.68, 0.8), 'metal', 0x2f3b36);
  for (let i = 0; i < 6; i++) {
    const t = 0.65 + i * 0.8;
    cuad(P(t, 6.74, 0), P(t + 0.06, 6.74, 0), P(t + 0.06, 6.67, 0.8), P(t, 6.67, 0.8), 'metal', 0x2f3b36);
  }

  // ---------- yellow exterior stair ----------
  caja(3.4, X0, 3.35, 3.6, 0.9, 2.15, 'metal', AMAR);
  const N = 16;
  for (let i = 0; i < N; i++) {
    const x = 0.2 + i * 0.2, y = (i + 1) * 3.6 / N;
    caja(x, x + 0.22, Math.max(0, y - 0.28), y, 0.95, 1.95, 'metal', i % 2 ? AMAR : 0xcbbb7b);
  }
  for (const z of [0.92, 1.98]) {
    cuad([0.15, 0, z], [0.45, 0, z], [3.4, 3.35, z], [3.4, 3.65, z], 'metal', AMAR);
    for (const h of [0.5, 0.95])
      cuad([0.2, 0.2 + h, z], [0.2, 0.27 + h, z], [3.4, 3.67 + h, z], [3.4, 3.6 + h, z], 'metal', AMAR);
    for (let i = 0; i < 5; i++) {
      const x = 0.2 + i * 0.78, y = i * 0.86;
      caja(x, x + 0.06, y, y + 1.2, z - 0.03, z + 0.03, 'metal', AMAR);
    }
  }
  baranda('frente', 3.4, X0, 3.6, 0.94, { alto: 1.0, color: AMAR, cada: 0.7 });

  // ---------- front facade ----------
  for (const y of [4.5, 5.3, 6.1, 6.9, 7.7, 8.5, 9.3, 10.1, 10.9, 11.7, 12.4])
    pano('frente', 8.75, W, y, y + 0.025, -0.012, 'liso', JUNTA);
  for (const y of [7.0, 8.55, 10.15, 11.75])
    pano('frente', 8.75, W, y, y + 0.22, -0.008, 'concreto', 0xb09a70);
  pano('frente', 10.5, 10.52, 6.1, H, -0.012, 'liso', JUNTA);
  pano('frente', 8.75, 8.77, B, H, -0.012, 'liso', JUNTA);
  pano('frente', X0, 8.75, 9.75, 10.2, -0.012, 'concreto', BEIGE2);
  pano('frente', X0, 8.75, 6.85, 7.2, -0.012, 'concreto', BEIGE2);
  ventana('frente', 5.2, 8.45, 10.35, 12.4, 0, { vidrio: VID, marco: ALU, nx: 3, ny: 2, grosor: 0.09 });
  ventana('frente', 5.2, 8.5, 7.35, 9.5, 0, { vidrio: VIDOSC, marco: ALU, nx: 3, ny: 2, grosor: 0.09 });
  ventana('frente', 5.2, 8.6, 4.0, 6.6, 0, { vidrio: VIDOSC, marco: NEGRO, grosor: 0.1 });
  pano('frente', 5.32, 8.48, 4.12, 5.9, -0.05, 'liso', 0xb3a98c);
  for (const x of [6.1, 6.9, 7.7]) pano('frente', x, x + 0.02, 4.12, 5.9, -0.056, 'liso', 0x968c70);
  // Green awning
  cuad([5.15, 9.6, 0], [8.65, 9.6, 0], [8.65, 9.4, -0.65], [5.15, 9.4, -0.65], 'liso', 0x24483e);
  pano('frente', 5.15, 8.65, 9.24, 9.4, -0.65, 'liso', 0x1c3a32);
  // Wall lettering
  aviso('frente', 9.1, 12.1, 5.0, 6.05, -0.03, 'RENATA', { fondo: BEIGE, tinta: 0xffffff });
  aviso('frente', 9.2, 12.1, 4.5, 4.95, -0.03, 'TACOS - CERVEZA - LICORES', { fondo: BEIGE, tinta: 0xffffff });

  // Ground floor: white and blue wall, kiosk and shopfront
  pano('frente', X0, 9.0, 0, 1.3, 0.78, 'liso', AZUL);
  aviso('frente', 6.7, 8.5, 1.5, 1.8, 0.77, 'RENATA TACOS CERVEZA LICORES', { fondo: NEGRO, tinta: 0xdddddd });
  caja(X0, 6.15, 0, 2.6, 0.1, 0.82, 'liso', BLANCO);
  pano('frente', X0, 6.15, 0, 1.25, 0.09, 'metal', AZUL);
  for (let i = 1; i < 7; i++) pano('frente', X0, 6.15, i * 0.18, i * 0.18 + 0.03, 0.08, 'metal', 0x142c62);
  ventana('frente', 5.0, 6.05, 1.35, 2.45, 0.1, { vidrio: VID, marco: BLANCO });
  caja(9.0, W, 0, B, 0.05, 0.85, 'liso', BLANCO);
  pano('frente', 9.0, W, 0, 1.4, 0.04, 'liso', AZUL);
  ventana('frente', 9.4, 12.0, 0.75, 2.6, 0.04, { vidrio: VIDOSC, marco: AZUL, grosor: 0.12 });
  aviso('frente', 9.55, 11.85, 0.85, 1.6, -0.04, 'RENATA', { fondo: AZUL, tinta: 0xffffff });
  caja(9.3, 12.1, 0.5, 0.66, -0.12, 0.06, 'liso', 0x183169);

  // ---------- Renata awning wrapping the corner ----------
  const XA = 13.18, ZA = -1.2, ZF = 8.3;
  cuad([X0, 3.0, ZA], [XA, 3.0, ZA], [W, 3.92, 0], [X0, 3.92, 0], 'liso', TOLDO);
  cuad([XA, 3.0, ZA], [XA, 3.0, ZF], [W, 3.98, ZF], [W, 3.92, 0], 'liso', TOLDO);
  cuad([W, 2.6, ZF], [XA, 2.6, ZF], [XA, 3.0, ZF], [W, 3.98, ZF], 'liso', AZUL);
  cuad([X0, 2.6, ZA], [X0, 3.0, ZA], [X0, 3.92, 0], [X0, 3.5, 0], 'liso', TOLDO);
  cuad([X0, 2.6, ZA], [XA, 2.6, ZA], [XA, 3.0, ZA], [X0, 3.0, ZA], 'liso', AZUL);
  cuad([XA, 2.6, ZA], [XA, 2.6, ZF], [XA, 3.0, ZF], [XA, 3.0, ZA], 'liso', AZUL);
  for (let i = 0; i < 4; i++) {
    const a = X0 + 0.1 + i * 2.05;
    aviso('frente', a, a + 0.65, 2.65, 2.96, ZA - 0.015, 'Corona', { fondo: AZUL, tinta: 0xffffff });
    aviso('frente', a + 0.7, a + 1.95, 2.63, 2.98, ZA - 0.015, 'RENATA', { fondo: AZUL, tinta: 0xffffff });
    const b = ZA + 0.15 + i * 2.35;
    aviso('der', b, b + 1.45, 2.63, 2.98, XA + 0.012, 'RENATA', { fondo: AZUL, tinta: 0xffffff });
    aviso('der', b + 1.5, b + 2.2, 2.65, 2.96, XA + 0.012, 'Corona', { fondo: AZUL, tinta: 0xffffff });
  }
  // Bunting
  for (let i = 0; i < 16; i++) {
    const a = X0 + 0.5 + i * 0.49;
    cuad([a, 2.6, ZA], [a + 0.28, 2.6, ZA], [a + 0.15, 2.28, ZA], [a + 0.13, 2.28, ZA], 'liso', i % 2 ? BLANCO : 0x2f5fb8);
  }
  // Terrace enclosed with clear plastic
  caja(W, 13.05, 0, 2.95, 0.05, ZF - 0.05, 'liso', 0x24375f);
  for (let i = 0; i < 3; i++) {
    const a = 0.2 + i * 2.68;
    pano('der', a, a + 2.6, 0.25, 2.65, 13.07, 'vidrio', 0x4a4c4c);
    pano('der', a + 2.6, a + 2.67, 0, 2.7, 13.08, 'metal', 0xc8cacb);
  }
  pano('der', 0.05, ZF - 0.05, 0, 0.24, 13.08, 'liso', 0x2342a8);

  // ---------- long right facade ----------
  const marcoDer = (a, b, y0, y1, nx, vid) => {
    const g = 0.15, s = W + 0.32;
    caja(W, s, y1, y1 + g, a - g, b + g, 'concreto', MARCO);
    caja(W, s, y0 - g, y0, a - g, b + g, 'concreto', MARCO);
    caja(W, s, y0, y1, a - g, a, 'concreto', MARCO);
    caja(W, s, y0, y1, b, b + g, 'concreto', MARCO);
    cuad([W, y0 - g, a - g], [W, y0 - g, b + g], [s, y0 - g, b + g], [s, y0 - g, a - g], 'concreto', MARCO);
    ventana('der', a, b, y0, y1, W + 0.02, { vidrio: vid, marco: 0x7d7a70, nx: nx });
    // Water stains below the sill
    for (let i = 0; i < 7; i++) {
      const z = a + (b - a) * (i + 0.2) / 7;
      pano('der', z, z + 0.16, y0 - g - 0.22 - ((i * 5) % 4) * 0.12, y0 - g, W + 0.012, 'concreto', 0x80735a);
    }
  };
  for (const a of [0.95, 8.45]) {
    marcoDer(a, a + 2.5, 11.0, 12.2, 2, VID);
    marcoDer(a, a + 2.5, 8.0, 9.4, 2, VIDOSC);
    ventana('der', a - 0.1, a + 2.6, 4.75, 6.4, W, { vidrio: VIDOSC, marco: NEGRO, grosor: 0.12, saliente: 0.14 });
  }
  for (const a of [17.55, 20.55]) {
    marcoDer(a, a + 1.95, 11.0, 12.2, 1, VID);
    marcoDer(a, a + 1.95, 8.0, 9.4, 1, VIDOSC);
    ventana('der', a - 0.1, a + 2.05, 4.55, 6.3, W, { vidrio: VIDOSC, marco: NEGRO, grosor: 0.09, nx: 2 });
  }
  // Slab lines and vertical joints
  for (const y of [6.95, 9.95]) {
    pano('der', 0, 4.2, y, y + 0.03, W + 0.01, 'liso', JUNTA);
    pano('der', 7.9, 11.4, y, y + 0.03, W + 0.01, 'liso', JUNTA);
    pano('der', 17, 23, y, y + 0.03, W + 0.01, 'liso', JUNTA);
  }
  for (const z of [0.5, 11.35, 17.1, 20.0, 22.8]) pano('der', z, z + 0.03, 4, H, W + 0.01, 'liso', JUNTA);

  // Concave grey concrete panel
  const Z1 = 4.2, Z2 = 7.9, K = 10, curva = u => W + 0.06 + 0.3 * (2 * u - 1) * (2 * u - 1);
  for (let i = 0; i < K; i++) {
    const u = i / K, v = (i + 1) / K, a = Z1 + u * (Z2 - Z1), b = Z1 + v * (Z2 - Z1), xa = curva(u), xb = curva(v);
    cuad([xa, 4.0, a], [xb, 4.0, b], [xb, H + 0.15, b], [xa, H + 0.15, a], 'concreto', GRIS);
    cuad([W - 0.15, H + 0.15, a], [W - 0.15, H + 0.15, b], [xb, H + 0.15, b], [xa, H + 0.15, a], 'concreto', 0x6d6558);
  }
  for (const z of [Z1, Z2])
    cuad([W - 0.15, 4.0, z], [curva(0), 4.0, z], [curva(0), H + 0.15, z], [W - 0.15, H + 0.15, z], 'concreto', GRIS);
  cuad([W - 0.15, H, Z1], [W - 0.15, H, Z2], [W - 0.15, H + 0.15, Z2], [W - 0.15, H + 0.15, Z1], 'concreto', GRIS);
  for (const y of [8.6, 11.45]) {
    caja(W, W + 0.46, y - 0.12, y + 0.72, Z1 + 0.3, Z2 - 0.3, 'concreto', MARCO);
    ventana('der', Z1 + 0.42, Z2 - 0.42, y, y + 0.6, W + 0.46, { vidrio: VIDOSC, marco: 0x5a5347, nx: 3, grosor: 0.05 });
  }
  // White louvred screen
  caja(W, W + 0.42, 4.05, 6.85, Z1 + 0.02, Z2 - 0.02, 'liso', 0x55585a);
  for (let i = 0; i < 14; i++) {
    const y = 4.05 + i * 0.203;
    caja(W + 0.4, W + 0.5, y, y + 0.13, Z1, Z2, 'metal', 0xf0f0ee);
  }
  for (const z of [Z1, Z2 - 0.08]) caja(W + 0.4, W + 0.51, 4.05, 6.85, z, z + 0.08, 'metal', 0xf0f0ee);

  // Large glazed bay with stacked projecting boxes
  ventana('der', 11.6, 16.9, 10.2, 12.5, W, { vidrio: 0x72858a, marco: 0x55605f, nx: 4 });
  ventana('der', 11.6, 16.9, 6.9, 9.5, W, { vidrio: VIDOSC, marco: 0x3a4040, nx: 4 });
  aviso('der', 12.9, 14.1, 7.9, 9.0, W + 0.08, 'ARRIENDO 315 361 3634', { fondo: 0xe8e8e8, tinta: 0xc03a35 });
  const XB = 13.12;
  const cajon = (yc0, yc1, yv0, yv1, vid) => {
    caja(W, XB, yc0, yc1, 14.4, 16.6, 'concreto', 0x6f675a);
    cuad([W, yc0, 14.4], [W, yc0, 16.6], [XB, yc0, 16.6], [XB, yc0, 14.4], 'concreto', 0x5a5349);
    caja(W, XB - 0.05, yv0, yv1, 14.45, 16.55, 'vidrio', vid);
    for (const z of [14.45, 15.48, 16.5]) pano('der', z, z + 0.05, yv0, yv1, XB - 0.035, 'metal', 0x4b5555);
    caja(W, XB, yv1, yv1 + 0.06, 14.4, 16.6, 'metal', 0x4b5555);
  };
  cajon(10.05, 11.0, 11.0, 12.5, 0x71868a);
  cajon(6.75, 7.85, 7.85, 9.5, 0x343b3e);
  cuad([W, 6.75, 14.4], [W, 6.75, 16.6], [XB, 6.75, 16.6], [XB, 6.75, 14.4], 'concreto', 0x5a5349);

  // Restaurant awning: grey upper roof and black corrugated slope
  ventana('der', 11.5, 13.4, 3.8, 6.2, W, { vidrio: VID, marco: NEGRO, nx: 2 });
  cuad([W, 6.6, 11.5], [W, 6.6, 17.2], [12.95, 6.3, 17.2], [12.95, 6.3, 11.5], 'metal', 0x8b8d8b);
  cuad([12.95, 6.12, 11.5], [12.95, 6.12, 17.2], [12.95, 6.3, 17.2], [12.95, 6.3, 11.5], 'metal', 0x5c5e5d);
  cuad([W, 6.05, 12.4], [W, 6.05, 17.3], [13.17, 3.9, 17.3], [13.17, 3.9, 12.4], 'metal', 0x2c3033);
  for (let i = 0; i < 15; i++) {
    const z = 12.45 + i * 0.335;
    cuad([W + 0.02, 6.07, z], [W + 0.02, 6.07, z + 0.09], [13.19, 3.92, z + 0.09], [13.19, 3.92, z], 'metal', 0x545b60);
  }
  for (const z of [12.4, 17.3])
    cuad([W, 6.05, z], [W, 5.6, z], [13.17, 3.55, z], [13.17, 3.9, z], 'metal', NEGRO);
  cuad([13.17, 3.55, 12.4], [13.17, 3.55, 17.3], [13.17, 3.9, 17.3], [13.17, 3.9, 12.4], 'metal', NEGRO);
  // Flat entrance canopy
  caja(W, 13.15, 3.35, 3.65, 8.4, 12.35, 'liso', 0x343536);
  // Dark ground floors
  pano('der', 8.35, 23.0, 0, 3.75, W + 0.015, 'liso', 0x232423);
  pano('der', 9.0, 11.3, 0, 3.1, W + 0.03, 'liso', 0x0f1010);
  for (const z of [8.4, 11.6, 14.4, 17.1]) caja(W, W + 0.16, 0, 3.6, z, z + 0.16, 'metal', NEGRO);
  for (let i = 0; i < 2; i++)
    ventana('der', 11.9 + i * 2.75, 14.3 + i * 2.7, 0.9, 3.2, W + 0.02, { vidrio: VIDOSC, marco: 0x3d2c22, nx: 3 });
  aviso('der', 14.8, 16.8, 3.2, 3.5, W + 0.1, 'BISTRO', { fondo: NEGRO, tinta: 0xd8d4c8 });
  caja(W, 12.75, 0, 0.6, 12.0, 16.9, 'concreto', 0x8f9190);

  // El Padrino
  caja(W, 12.95, 3.6, 3.78, 17.35, 22.95, 'metal', 0x6c6862);
  caja(W, 12.6, 3.15, 3.6, 17.35, 22.95, 'metal', NEGRO);
  aviso('der', 18.9, 20.5, 2.75, 3.4, 12.64, 'EL PADRINO', { fondo: 0x2a2b2c, tinta: 0xd5d2c8 });
  caja(W, 12.62, 2.75, 3.2, 18.9, 20.5, 'metal', NEGRO);
  ventana('der', 17.5, 18.8, 0.9, 3.1, W + 0.02, { vidrio: VIDOSC, marco: NEGRO, nx: 2 });
  ventana('der', 20.7, 22.6, 0.9, 3.1, W + 0.02, { vidrio: VIDOSC, marco: NEGRO, nx: 3 });
  for (let i = 0; i <= 12; i++) {
    const z = 18.95 + i * 0.122, h = 2.1 + 0.4 * Math.sin(Math.PI * i / 12);
    caja(W, W + 0.1, 0, h, z, z + 0.03, 'metal', 0x3a3a38);
    pano('der', z - 0.01, z + 0.04, h - 0.1, h, W + 0.11, 'metal', 0xb79a52);
  }
  for (const y of [0.1, 1.05, 1.95]) caja(W, W + 0.11, y, y + 0.07, 18.9, 20.5, 'metal', NEGRO);
  for (const z of [18.8, 20.5, 22.8]) caja(W, 12.6, 0, 3.2, z, z + 0.14, 'metal', NEGRO);
  caja(W, 12.95, 0, 0.95, 17.4, 18.75, 'metal', 0x292a2b);
  caja(W, 12.95, 0, 0.95, 20.65, 22.75, 'metal', 0x292a2b);

  // ---------- back and hidden left sides ----------
  for (const y of [1.2, 4.7, 7.9, 10.9])
    for (const x of [7.9, 10.2])
      ventana('fondo', x, x + 1.5, y, y + 1.3, 23.0, { vidrio: VID, marco: 0x7d7a70, nx: 2 });
  for (const y of [4.7, 7.9, 10.9]) {
    ventana('izq', 15.6, 17.2, y, y + 1.3, 7.4, { vidrio: VID, marco: 0x7d7a70, nx: 2 });
    ventana('izq', 8.0, 10.0, y, y + 1.3, X0, { vidrio: VID, marco: 0x7d7a70, nx: 2 });
  }

  // ---------- roof ----------
  techo(X0 + 0.2, W - 0.2, 0.2, 10.8, H + 0.02, 'concreto', CUB);
  techo(7.6, W - 0.2, 10.8, 22.8, H + 0.02, 'concreto', CUB);
  caja(X0, W, H, H + 0.12, 0, 0.2, 'concreto', 0x81775f);
  caja(W - 0.18, W + 0.05, H, H + 0.12, 0, Z1, 'concreto', 0x81775f);
  caja(W - 0.18, W + 0.05, H, H + 0.12, Z2, 23.0, 'concreto', 0x81775f);
  caja(7.4, W, H, H + 0.12, 22.8, 23.0, 'concreto', 0x81775f);
  caja(X0, X0 + 0.18, H, H + 0.12, 0, 10.8, 'concreto', 0x81775f);
  baranda('frente', 6.7, 12.2, H + 0.12, 0.12, { alto: 0.95, color: 0x3a3a3a, cada: 0.85 });
  baranda('der', 0.12, 4.1, H + 0.12, W - 0.08, { alto: 0.95, color: 0x3a3a3a, cada: 0.85 });
  baranda('frente', X0, 6.7, H + 0.12, 0.1, { alto: 1.3, color: 0x9fb0b2, vidrio: 0xa9bcc0 });
  baranda('der', 17.2, 22.9, H + 0.12, W - 0.08, { alto: 0.3, color: 0x3a3a3a, cada: 1.4 });
  // Glass balustrade on the oblique wing
  cuad(P(0.1, 12.6, -0.08), P(4.85, 12.6, -0.08), P(4.85, 13.8, -0.08), P(0.1, 13.8, -0.08), 'vidrio', 0xa9bcc0);
  cuad(P(0.05, 12.5, 0.05), P(4.85, 12.5, 0.05), P(4.85, 12.68, 0.05), P(0.05, 12.68, 0.05), 'metal', 0x3a3a3a);
  // Terrace canopies
  const LONA = 0x4a4b50;
  const poste = (x, z, y0, y1) => caja(x, x + 0.09, y0, y1, z, z + 0.09, 'metal', 0x2f3032);
  cuad([0.3, 14.5, 3.7], [2.0, 13.95, 2.9], [3.0, 13.95, 6.8], [1.6, 14.5, 7.6], 'metal', LONA);
  cuad([2.0, 13.95, 2.9], [4.95, 14.45, 1.8], [4.95, 14.45, 6.5], [3.0, 13.95, 6.8], 'metal', LONA);
  poste(2.0, 3.2, 12.55, 13.98);
  poste(2.85, 6.4, 12.55, 13.98);
  poste(4.8, 2.1, 12.55, 14.45);
  poste(4.8, 6.2, 12.55, 14.45);
  caja(4.7, 6.7, 15.2, 15.6, 0.7, 5.2, 'metal', 0x8d9092);
  cuad([4.7, 15.19, 0.7], [6.7, 15.19, 0.7], [6.7, 15.19, 5.2], [4.7, 15.19, 5.2], 'metal', LONA);
  cuad([4.72, 14.4, 1.8], [4.72, 15.2, 0.9], [4.72, 15.2, 5.1], [4.72, 14.4, 5.1], 'metal', LONA);
  for (const x of [4.95, 6.5]) for (const z of [0.9, 4.9]) poste(x, z, H, 15.2);
  // Lean-to rooftop room, sloping down to the right
  cuad([6.7, H, 3.0], [10.6, H, 3.0], [10.6, H + 0.15, 3.0], [6.7, 14.7, 3.0], 'ladrillo', 0x75695a);
  cuad([6.7, H, 8.5], [10.6, H, 8.5], [10.6, H + 0.15, 8.5], [6.7, 14.7, 8.5], 'ladrillo', 0x75695a);
  cuad([6.7, H, 3.0], [6.7, H, 8.5], [6.7, 14.7, 8.5], [6.7, 14.7, 3.0], 'liso', BEIGE2);
  cuad([6.7, 14.7, 2.9], [10.7, H + 0.13, 2.9], [10.7, H + 0.13, 8.6], [6.7, 14.7, 8.6], 'metal', 0x8a8478);
  // Skylight and small roof equipment
  caja(9.2, 11.0, H, 13.3, 13.2, 15.4, 'metal', 0x70777a);
  techo(9.3, 10.9, 13.3, 15.3, 13.32, 'vidrio', 0x8296a0);
  caja(10.6, 11.4, H, 13.35, 10.2, 11.0, 'metal', 0x4a4a48);
}
