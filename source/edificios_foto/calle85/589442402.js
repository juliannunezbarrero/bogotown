export const medidas = { ancho: 29.1, fondo: 20.8, alto: 20.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0.45, R = 28.9, S = 2.2, ZB = 17.25, ZR = 1.2;
  const NEGRO = 0x25272a, PANEL = 0x303236, VIGA = 0x1d1f21, LAMA = 0x7b7e80, FONDO = 0x2a2c2f;
  const BLANCO = 0xe4e3df, VID = 0x5f6d76, VIDOSC = 0x3b454c, ORO = 0xd9a441, ROJO = 0xc4202b;

  // ---------- MASSING ----------
  caja(L, R, 0, 4.9, ZR, ZB, 'liso', PANEL);
  caja(S, 8.85, 0, 4.9, 0, ZR, 'liso', 0x3a3b3d);
  caja(L, R, 4.9, 14.1, 1.3, ZB, 'liso', PANEL);
  caja(S, R, 4.9, 14.1, 0, 1.3, 'liso', NEGRO);
  // fifth level: open terrace on the left, glazed on the right
  caja(L, R, 14.1, 15.3, 1.9, ZB, 'liso', 0x1b1c1e);
  caja(L, S, 14.1, 15.3, 1.3, 1.9, 'liso', NEGRO);
  caja(22.25, R, 14.1, 15.3, 0, 1.9, 'liso', NEGRO);
  caja(L, R, 15.3, 16.6, 1.3, ZB, 'liso', PANEL);
  caja(S, R, 15.3, 16.6, 0, 1.3, 'liso', NEGRO);
  cuad([S, 15.29, 0], [22.25, 15.29, 0], [22.25, 15.29, 1.9], [S, 15.29, 1.9], 'liso', 0x1b1c1e);
  // rear wing following the lot
  caja(L, 20.4, 0, 16.6, ZB, 20.5, 'concreto', 0x55575a);
  // top floor and penthouse
  caja(S, 28.5, 16.6, 18.6, 0.6, 15, 'liso', 0x3a3a3b);
  caja(L + 0.1, S, 16.6, 18.6, 1.5, 15, 'liso', 0x3a3a3b);
  caja(10, 26.5, 18.6, 20.7, 4, 14.5, 'liso', 0x2b2d31);
  caja(9.8, 26.7, 20.7, 20.9, 3.8, 14.7, 'metal', 0x232528);
  ventana('frente', 10.4, 26.1, 19.1, 20.4, 4, {vidrio: VID, marco: NEGRO, nx: 10});
  ventana('izq', 5, 13.5, 19.1, 20.4, 10, {vidrio: VID, marco: NEGRO, nx: 5});
  caja(4, 7, 18.6, 19.5, 10, 12.5, 'metal', 0x8b8f91);
  techo(L + 0.3, 9.7, 1.8, 9.8, 18.62, 'concreto', 0x77777a);

  // white soffit of the overhang
  cuad([8.85, 4.89, -0.2], [R, 4.89, -0.2], [R, 4.89, ZR], [8.85, 4.89, ZR], 'liso', 0xdddbd5);

  // ---------- STRUCTURE OF THE FACADE ----------
  const C = [2.35, 8.95, 15.6, 22.25, 28.75];
  for (const c of C) caja(c - 0.15, c + 0.15, 4.9, 16.6, -0.16, 0.15, 'metal', NEGRO);
  caja(S, R, 4.9, 5.4, -0.22, 0, 'metal', NEGRO);
  caja(S, R, 5.1, 5.16, -0.28, -0.22, 'metal', 0x404347);

  // ---------- LOUVRE BANDS ----------
  const bandas = [[7.7, 9.0], [10.3, 11.6], [12.8, 14.1], [15.3, 16.6]];
  for (const [b0, b1] of bandas) {
    caja(2.05, R, b0, b1, -0.28, 0, 'liso', FONDO);
    caja(2.05, S, b0, b1, 0, 1.0, 'liso', FONDO);
    caja(L, S, b0, b1, 1.05, 1.3, 'liso', FONDO);
    const n = 9, d = (b1 - b0) / n;
    for (let i = 0; i < n; i++) {
      const y = b0 + i * d + 0.03;
      caja(1.95, R, y, y + 0.07, -0.42, -0.28, 'metal', LAMA);
      caja(1.95, 2.05, y, y + 0.07, -0.28, 1.0, 'metal', LAMA);
      caja(L, 1.95, y, y + 0.07, 0.95, 1.05, 'metal', LAMA);
    }
    for (let k = 0; k <= 8; k++) {
      const x = 2.0 + k * (R - 2.1) / 8;
      caja(x, x + 0.05, b0, b1, -0.45, -0.28, 'metal', 0x8b8e90);
    }
  }

  // ---------- UPPER WINDOWS ----------
  const pisos = [[5.42, 7.68], [9.02, 10.28], [11.62, 12.78]];
  pisos.forEach(([y0, y1]) => {
    for (let b = 0; b < 4; b++) {
      ventana('frente', C[b] + 0.2, C[b + 1] - 0.2, y0, y1, 0, {vidrio: VID, marco: 0x34373a, grosor: 0.05, nx: 5});
    }
    ventana('frente', 0.75, 2.0, y0 + 0.05, y1 - 0.05, 1.3, {vidrio: VIDOSC, marco: 0x8a8d8f, grosor: 0.05});
  });
  ventana('frente', C[3] + 0.2, C[4] - 0.2, 14.15, 15.25, 0, {vidrio: VID, marco: 0x9a9c9c, grosor: 0.06, nx: 2});
  ventana('frente', 0.75, 2.0, 14.2, 15.2, 1.3, {vidrio: VIDOSC, marco: NEGRO, grosor: 0.05});
  // terrace planting
  const verde = 0x47573a;
  caja(9.8, 10.9, 14.1, 14.9, 0.1, 0.6, 'liso', verde);
  caja(16.1, 17.0, 14.1, 14.7, 0.1, 0.5, 'liso', verde);
  caja(20.9, 21.7, 14.1, 14.75, 0.1, 0.5, 'liso', verde);

  // ---------- TOP FLOOR ----------
  for (let i = 0; i < 12; i++) {
    const w = (28.4 - 2.3) / 12, a = 2.3 + i * w;
    ventana('frente', a + 0.08, a + w - 0.08, 16.7, 18.3, 0.6, {vidrio: 0x9aa6a8, marco: i < 7 ? 0xa58a5e : 0x74777a, grosor: 0.07});
    if (i < 7) caja(a - 0.06, a + 0.06, 16.6, 18.5, 0.45, 0.6, 'liso', 0xa88b5c);
  }
  ventana('frente', 0.75, 2.05, 16.75, 18.3, 1.5, {vidrio: 0x9aa6a8, marco: 0x74777a});
  // bamboo canopy
  cuad([2.0, 18.42, -0.75], [17, 18.42, -0.75], [17, 18.75, 1.5], [2.0, 18.75, 1.5], 'liso', 0x9b7a45);
  caja(2.0, 17, 18.36, 18.46, -0.78, -0.7, 'liso', 0x7b5f38);
  for (let i = 0; i <= 10; i++) {
    const x = 2.1 + i * 1.47;
    cuad([x, 18.36, -0.72], [x + 0.08, 18.36, -0.72], [x + 0.08, 18.6, 0.62], [x, 18.6, 0.62], 'liso', 0x6b5130);
  }
  // steel and glass pergola on the right
  caja(17, 28.7, 18.4, 18.5, -0.4, -0.3, 'metal', 0x55585b);
  for (let i = 0; i <= 8; i++) {
    const x = 17.05 + i * 1.43;
    caja(x, x + 0.07, 18.4, 18.5, -0.3, 0.6, 'metal', 0x55585b);
    if (i % 2 === 0) caja(x, x + 0.07, 16.6, 18.4, -0.38, -0.3, 'metal', 0x55585b);
  }
  cuad([17, 18.52, -0.4], [28.7, 18.52, -0.4], [28.7, 18.62, 0.7], [17, 18.62, 0.7], 'vidrio', 0x9fb0b4);

  // ---------- DIAMONDS ----------
  const CX = 18.93;
  const rombo = (cy, hw, hh, z0, z1, col, canto) => {
    const p = [[CX, cy - hh], [CX + hw, cy], [CX, cy + hh], [CX - hw, cy]];
    cuad([p[0][0], p[0][1], z0], [p[1][0], p[1][1], z0], [p[2][0], p[2][1], z0], [p[3][0], p[3][1], z0], 'liso', col);
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], 'liso', canto);
    }
  };
  rombo(15.35, 3.0, 2.35, -0.75, 0, 0x3d3231, 0x241e1e);
  rombo(10.33, 3.35, 2.62, -0.75, 0, 0x2c2e32, 0x191a1c);
  // lower triangle
  cuad([15.55, 4.9, -0.7], [22.3, 4.9, -0.7], [CX + 0.03, 7.72, -0.7], [CX - 0.03, 7.72, -0.7], 'liso', 0x2a2c30);
  cuad([15.55, 4.9, -0.7], [CX, 7.72, -0.7], [CX, 7.72, 0], [15.55, 4.9, 0], 'liso', 0x191a1c);
  cuad([22.3, 4.9, -0.7], [CX, 7.72, -0.7], [CX, 7.72, 0], [22.3, 4.9, 0], 'liso', 0x191a1c);
  cuad([15.55, 4.9, -0.7], [22.3, 4.9, -0.7], [22.3, 4.9, 0], [15.55, 4.9, 0], 'liso', 0x202124);
  // smart fit logo with its smile
  aviso('frente', CX - 0.95, CX + 0.95, 10.95, 11.5, -0.78, 'smart', {fondo: 0x2c2e32, tinta: 0xf2f2f2});
  aviso('frente', CX - 1.1, CX + 1.1, 9.72, 10.95, -0.78, 'fit', {fondo: 0x2c2e32, tinta: ORO});
  const sonrisa = (cx, cy, w, h, t, z) => {
    for (let i = 0; i < 8; i++) {
      const u = -1 + i / 4, v = u + 0.25;
      const yu = cy + h * u * u, yv = cy + h * v * v;
      const tu = t * (1 - 0.75 * u * u), tv = t * (1 - 0.75 * v * v);
      cuad([cx + u * w, yu, z], [cx + v * w, yv, z], [cx + v * w, yv + tv, z], [cx + u * w, yu + tu, z], 'liso', ORO);
    }
  };
  sonrisa(CX, 9.28, 1.1, 0.35, 0.17, -0.79);

  // ---------- BILLBOARD, RIGHT BAY ----------
  caja(25.4, 28.55, 5.45, 7.65, -0.12, 0, 'liso', 0xeec35a);
  aviso('frente', 25.55, 27.6, 6.65, 7.45, -0.14, 'smart fit', {fondo: 0xeec35a, tinta: 0x222222});
  aviso('frente', 25.55, 27.6, 6.15, 6.55, -0.14, '¡INSCRÍBETE YA!', {fondo: 0xeec35a, tinta: 0x222222});
  aviso('frente', 25.55, 27.6, 5.75, 6.1, -0.14, 'SMARTFIT.COM.CO', {fondo: ROJO, tinta: 0xffffff});
  pano('frente', 27.8, 28.3, 6.2, 6.9, -0.14, 'liso', 0x74b3cc);
  pano('frente', 27.85, 28.25, 5.5, 6.2, -0.14, 'liso', 0x26282d);
  pano('frente', 27.93, 28.17, 6.9, 7.2, -0.14, 'liso', 0xb98362);

  // ---------- GROUND: LEFT SLOT ----------
  pano('frente', 0.7, 2.1, 0, 2.3, ZR - 0.02, 'liso', 0x0b0b0c);
  ventana('frente', 0.7, 2.1, 3.0, 4.75, ZR, {vidrio: 0x59645f, marco: NEGRO});
  caja(L, 0.7, 0, 4.9, 0.9, ZR, 'metal', NEGRO);

  // ---------- GROUND: BAY 1 (red shopfront) ----------
  caja(S, 8.85, 2.85, 4.9, -0.12, 0, 'liso', ROJO);
  for (let i = 0; i < 4; i++) {
    const a = 3.05 + i * 1.25;
    pano('frente', a, a + 1.23, 2.9, 4.4, -0.14, 'liso', 0xbdd2cc);
  }
  pano('frente', 3.4, 4.4, 4.45, 4.85, -0.14, 'liso', 0xd98a8a);
  caja(0.9, 9.1, 2.3, 2.85, -0.9, 0, 'liso', 0x17181a);
  caja(0.9, S, 2.3, 2.85, 0, ZR, 'liso', 0x17181a);
  aviso('frente', 2.5, 4.6, 2.38, 2.75, -0.92, 'JAVIER MURILLO', {fondo: 0x17181a, tinta: 0xd8d8d8});
  // triangular eye sign
  const tri = (cx, y0, w, h, z, col) =>
    cuad([cx - w, y0, z], [cx + w, y0, z], [cx + 0.02, y0 + h, z], [cx - 0.02, y0 + h, z], 'liso', col);
  tri(3.7, 2.7, 0.9, 1.45, -0.92, 0x141414);
  tri(3.7, 2.77, 0.76, 1.23, -0.935, ORO);
  tri(3.7, 2.82, 0.66, 1.07, -0.95, 0x141414);
  const disco = (cx, cy, r, z, col) => {
    const n = 16;
    for (let i = 0; i < n; i += 2) {
      const f = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], f(i), f(i + 1), f(i + 2), 'liso', col);
    }
  };
  disco(3.7, 3.12, 0.25, -0.965, ORO);
  disco(3.7, 3.12, 0.12, -0.98, 0x141414);
  // bowling saloon sign
  caja(0.95, 2.15, 2.4, 3.2, -1.02, -0.9, 'liso', 0xe6e4dc);
  aviso('frente', 1.0, 2.1, 2.78, 3.12, -1.04, 'LA BOLERA', {fondo: 0xe6e4dc, tinta: 0x2a2a2a});
  aviso('frente', 1.0, 2.1, 2.48, 2.75, -1.04, 'SALOON', {fondo: 0xe6e4dc, tinta: 0x2a2a2a});
  for (let i = 0; i < 3; i++) {
    const x = 1.15 + i * 0.3, h = i === 1 ? 0.12 : 0;
    caja(x, x + 0.22, 3.2, 3.6 + h, -1.0, -0.9, 'liso', 0xeeece6);
    caja(x + 0.05, x + 0.17, 3.6 + h, 3.7 + h, -1.0, -0.9, 'liso', ROJO);
    caja(x + 0.03, x + 0.19, 3.7 + h, 3.92 + h, -1.0, -0.9, 'liso', 0xeeece6);
  }
  // roller shutters
  pano('frente', 2.35, 3.7, 0, 2.3, -0.02, 'metal', 0x24375c);
  pano('frente', 3.85, 8.0, 0, 2.3, -0.02, 'metal', 0x2a2a2c);
  for (let i = 0; i < 11; i++) {
    const y = 0.12 + i * 0.2;
    caja(2.35, 3.7, y, y + 0.04, -0.05, 0, 'metal', 0x1b2a48);
    caja(3.85, 8.0, y, y + 0.04, -0.05, 0, 'metal', 0x1b1b1d);
  }
  caja(3.7, 3.85, 0, 2.3, -0.1, 0, 'metal', 0x3a2a26);
  caja(8.0, 8.85, 0, 2.3, -0.1, 0, 'liso', 0x1c1d1f);
  pano('frente', 8.12, 8.42, 1.3, 2.0, -0.12, 'liso', 0x7b5a55);
  pano('frente', 8.47, 8.77, 1.3, 2.0, -0.12, 'liso', 0xb9b3b0);
  // return wall of the red box
  pano('der', 0, ZR, 2.85, 4.9, 8.87, 'liso', 0x6f7472);
  aviso('der', 0.12, 1.08, 3.4, 4.3, 8.89, 'D1', {fondo: 0x6f7472, tinta: 0x35393a});

  // ---------- GROUND: BAY 2 (white wall, gym entrance, D1) ----------
  caja(8.85, 15.6, 2.55, 4.9, ZR - 0.15, ZR, 'liso', BLANCO);
  caja(12.3, 15.6, 0, 2.55, ZR - 0.15, ZR, 'liso', BLANCO);
  caja(8.85, 9.2, 0, 2.55, ZR - 0.15, ZR, 'liso', BLANCO);
  pano('frente', 9.2, 11.2, 0, 2.55, ZR - 0.02, 'liso', 0x141516);
  aviso('frente', 9.7, 10.8, 1.85, 2.2, ZR - 0.04, 'smart', {fondo: 0x141516, tinta: 0xf0f0f0});
  aviso('frente', 9.6, 10.9, 0.95, 1.85, ZR - 0.04, 'fit', {fondo: 0x141516, tinta: ORO});
  sonrisa(10.25, 0.65, 0.6, 0.2, 0.1, ZR - 0.05);
  ventana('frente', 11.2, 12.3, 0.02, 2.5, ZR, {vidrio: VIDOSC, marco: 0x9a9d9f, nx: 2});
  ventana('frente', 11.2, 14.1, 2.8, 4.75, ZR - 0.15, {vidrio: VIDOSC, marco: 0x55585a, nx: 3});
  disco(12.75, 3.78, 0.88, ZR - 0.24, 0xeceae6);
  caja(14.1, 15.65, 2.65, 4.75, 0.75, ZR - 0.15, 'liso', 0xeeeeee);
  pano('frente', 14.18, 15.57, 3.05, 4.67, 0.73, 'liso', ROJO);
  aviso('frente', 14.6, 15.5, 4.3, 4.6, 0.71, 'Tiendas', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 14.25, 15.1, 3.15, 4.25, 0.71, 'D', {fondo: ROJO, tinta: 0xffffff});
  disco(15.2, 3.9, 0.27, 0.7, 0xf0b92c);
  aviso('frente', 15.06, 15.34, 3.7, 4.1, 0.685, '1', {fondo: 0xf0b92c, tinta: 0x24346e});
  aviso('frente', 14.2, 15.55, 2.7, 3.02, 0.72, 'de todos!', {fondo: 0xeeeeee, tinta: 0x24346e});
  caja(9.0, 15.0, 0, 0.14, 0.4, ZR - 0.15, 'concreto', 0x8f8d88);

  // ---------- GROUND: BAY 3 (glass, V struts, louvred boxes) ----------
  ventana('frente', 15.7, 21.95, 1.4, 4.8, ZR, {vidrio: VID, marco: NEGRO, nx: 5, ny: 2});
  const riostra = (xa, ya, xb, yb) => {
    const z0 = 0.85, z1 = ZR, g = 0.2;
    cuad([xa, ya, z0], [xb, yb, z0], [xb, yb + g * 1.4, z0], [xa, ya + g * 1.4, z0], 'metal', 0x1a1b1d);
    cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'metal', 0x1a1b1d);
    cuad([xa, ya + g * 1.4, z0], [xb, yb + g * 1.4, z0], [xb, yb + g * 1.4, z1], [xa, ya + g * 1.4, z1], 'metal', 0x1a1b1d);
  };
  riostra(15.75, 4.6, CX, 1.5);
  riostra(21.95, 4.6, CX, 1.5);
  const celosia = (a0, a1, alto, col, n) => {
    caja(a0, a1, 0, alto, 0.45, ZR, 'liso', 0x35332c);
    const d = (alto - 0.15) / n;
    for (let i = 0; i < n; i++) caja(a0 + 0.05, a1 - 0.05, 0.12 + i * d, 0.12 + i * d + d * 0.62, 0.38, 0.45, 'liso', col);
  };
  celosia(15.1, 16.7, 1.75, 0xa8925f, 10);
  celosia(16.8, 18.6, 1.4, 0x8b8769, 10);
  celosia(18.6, 20.4, 1.4, 0x8b8769, 10);
  caja(20.45, 21.2, 0, 1.45, 0.45, ZR, 'metal', 0x1f2123);
  pano('frente', 20.6, 21.05, 1.05, 1.25, 0.43, 'liso', 0x7d7350);
  celosia(21.25, 22.4, 1.4, 0x8d897a, 10);
  caja(21.95, 22.35, 0, 4.9, 0.7, ZR, 'liso', BLANCO);
  caja(22.05, 22.3, 3.3, 3.75, 0.6, 0.7, 'liso', ROJO);

  // ---------- GROUND: BAY 4 (OXXO) ----------
  ventana('frente', 22.4, 28.6, 3.05, 4.75, ZR, {vidrio: VID, marco: 0x5a5d5f, nx: 5});
  for (let i = 0; i < 4; i++) {
    const a = 24.6 + i * 1.02;
    pano('frente', a, a + 0.7, 3.4, 4.45, ZR - 0.09, 'liso', 0xe9e9e6);
    pano('frente', a + 0.08, a + 0.62, 3.5, 4.32, ZR - 0.1, 'liso', [0x8fb39a, 0xc9b98c, 0xb8c4cf, 0x3b4a5c][i]);
  }
  caja(22.4, 28.6, 2.35, 3.05, 0.9, ZR, 'liso', 0xc9303a);
  aviso('frente', 22.6, 23.7, 2.65, 3.02, 0.88, '24', {fondo: 0xc9303a, tinta: 0xffffff});
  aviso('frente', 22.6, 23.7, 2.4, 2.65, 0.88, 'HORAS', {fondo: 0xc9303a, tinta: 0xffffff});
  caja(26.8, 28.6, 2.35, 3.05, 0.78, 0.9, 'liso', 0xf0b62e);
  aviso('frente', 26.85, 28.55, 2.45, 2.95, 0.76, 'OXXO', {fondo: 0xd2222c, tinta: 0xffffff});
  ventana('frente', 22.6, 24.7, 0.05, 2.3, ZR, {vidrio: VIDOSC, marco: ROJO, grosor: 0.1, nx: 3, ny: 2});
  ventana('frente', 24.8, 26.8, 0.05, 2.3, ZR, {vidrio: VIDOSC, marco: 0x8c8f91, nx: 2});
  ventana('frente', 26.9, 28.5, 0.7, 2.3, ZR, {vidrio: VID, marco: 0xc9c9c6, nx: 2});
  pano('frente', 26.9, 28.5, 0, 0.7, ZR - 0.02, 'liso', 0xcfcdc8);
  pano('frente', 25.0, 25.45, 1.2, 1.8, ZR - 0.09, 'liso', 0xe0432f);
  caja(28.6, R, 0, 4.9, 0.7, ZR, 'liso', 0xd9d6cf);
  // entrance awning and ramp railings
  caja(22.7, 27.3, 2.22, 2.32, -0.7, ZR, 'metal', 0x6a6d6f);
  for (const x of [22.75, 24.95, 27.15]) caja(x, x + 0.08, 0, 2.22, -0.68, -0.6, 'metal', 0x1f2022);
  caja(22.5, 27.4, 0, 0.12, -0.7, ZR, 'concreto', 0x6d6c69);
  baranda('frente', 25.0, 27.2, 0.12, -0.6, {alto: 0.95, color: 0x1f2022, cada: 0.7});
  baranda('der', -0.6, 1.1, 0.12, 24.95, {alto: 0.95, color: 0x1f2022, cada: 0.6});

  // ---------- LEFT SIDE (black panelled party wall) ----------
  for (const y of [4.9, 7.5, 10.1, 12.7, 15.1]) {
    caja(L - 0.1, L, y, y + 0.2, 1.35, 20.4, 'metal', VIGA);
    pano('der', 1.4, ZB - 0.1, y, y + 0.2, R + 0.03, 'metal', VIGA);
  }
  for (const z of [1.35, 7.5, 13.7, 20.1]) caja(L - 0.1, L, 0, 16.6, z, z + 0.25, 'metal', VIGA);
  for (const z of [1.5, 6.6, 11.8, 16.9]) pano('der', z, z + 0.25, 0, 16.6, R + 0.04, 'metal', VIGA);
  // louvre band wrapping the top of the left side
  for (let i = 0; i < 8; i++) caja(L - 0.13, L, 15.4 + i * 0.15, 15.47 + i * 0.15, 1.3, 14, 'metal', LAMA);
  for (let i = 0; i < 6; i++) {
    const a = 1.7 + i * 2.15;
    ventana('izq', a, a + 2.05, 16.7, 18.35, L + 0.1, {vidrio: 0x9aa6a8, marco: 0x74777a});
    ventana('der', a, a + 2.05, 16.9, 18.3, 28.5, {vidrio: VID, marco: 0x4a4d50});
  }

  // ---------- BACK ----------
  for (const y of [5.7, 8.3, 10.9, 13.5]) {
    rejilla(1.5, 19.6, y, y + 1.5, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 20.5, {vidrio: VIDOSC, marco: 0x6a6d70, nx: 2});
    }, {margenX: 0.35, margenY: 0});
    rejilla(21, 28.4, y, y + 1.5, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VIDOSC, marco: 0x6a6d70, nx: 2});
    }, {margenX: 0.3, margenY: 0});
  }
  pano('fondo', 3, 6, 0, 2.8, 20.52, 'metal', 0x6d7072);
  pano('fondo', 9, 10.1, 0, 2.2, 20.52, 'metal', 0x3c3f42);
  rejilla(1.5, 27.5, 16.9, 18.2, 8, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 15, {vidrio: VID, marco: 0x4a4d50, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  // rear roof terrace
  baranda('fondo', 0.6, 20.3, 16.6, 20.4, {alto: 1.0, color: 0x3a3d40, cada: 1.2});
  baranda('fondo', 20.4, 28.8, 16.6, 17.15, {alto: 1.0, color: 0x3a3d40, cada: 1.2});
  baranda('der', 17.2, 20.4, 16.6, 20.3, {alto: 1.0, color: 0x3a3d40, cada: 1.2});
  techo(0.6, 20.3, 15.05, 20.4, 16.62, 'concreto', 0x7d7c79);
  techo(20.3, 28.8, 15.05, 17.2, 16.62, 'concreto', 0x7d7c79);
}
