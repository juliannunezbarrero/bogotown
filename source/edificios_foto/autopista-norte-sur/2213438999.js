export const medidas = { ancho: 65.2, fondo: 30.3, alto: 12.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa5634a, BRICK2 = 0x8f523d, BROWN = 0x5a3a30, WHITE = 0xdcdcd8;
  const GREY = 0x9aa3ad, GREYD = 0x858e98, ORANGE = 0xe85a2a, PURPLE = 0x46256e;
  const GLASS = 0x2b343a, FRAME = 0x33363a, ROOF = 0x77756f, SHUT = 0x7d8785;

  // Flat roof with parapets on top of a volume
  function azotea(x0, x1, z0, z1, y, h, mat, col){
    const t = 0.25;
    caja(x0, x1, y, y + h, z0, z0 + t, mat, col);
    caja(x0, x1, y, y + h, z1 - t, z1, mat, col);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, mat, col);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, mat, col);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y + 0.03, 'concreto', ROOF);
  }

  // ===== 1. WHITE CORNER (medical centre) =====
  caja(0.4, 7, 0, 3.6, 1.4, 5, 'liso', WHITE);
  caja(0.4, 7, 3.6, 7.6, 0, 5, 'liso', WHITE);
  caja(0.4, 0.75, 0, 3.6, 0, 1.4, 'liso', WHITE);
  caja(6.65, 7, 0, 3.6, 0, 1.4, 'liso', WHITE);
  caja(0.75, 6.65, 0, 1.0, 0, 1.4, 'concreto', 0x8b8279);
  azotea(0.4, 7, 0, 5, 7.6, 0.45, 'liso', WHITE);
  for (let i = 0; i < 5; i++) {
    caja(0.8, 3.2, i * 0.2, (i + 1) * 0.2, -1.4 + i * 0.28, 0, 'ladrillo', 0x7d5546);
  }
  ventana('frente', 0.8, 3.0, 1.02, 3.5, 1.4, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  ventana('frente', 3.1, 6.6, 1.02, 3.5, 1.4, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  baranda('frente', 3.3, 6.6, 1.0, 0.1, {alto: 0.9, color: 0x55585a, cada: 0.3});
  // left street side
  ventana('izq', 0.7, 2.1, 5.3, 7.0, 0.4, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  ventana('izq', 2.8, 4.2, 5.3, 7.0, 0.4, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  ventana('izq', 0.9, 2.2, 1.5, 3.4, 0.4, {vidrio: GLASS, marco: 0xc9c9c5, nx: 2, ny: 1});
  ventana('izq', 2.8, 4.1, 1.5, 3.4, 0.4, {vidrio: GLASS, marco: 0xc9c9c5, nx: 2, ny: 1});
  caja(0.25, 0.4, 3.75, 4.9, 0.1, 9, 'liso', 0xd9dcda);
  aviso('izq', 0.1, 3.6, 3.75, 4.9, 0.23, 'famisanar', {fondo: 0x2b8f98, tinta: 0xffffff});
  aviso('izq', 3.6, 9, 3.75, 4.9, 0.23, 'Colsubsidio  Centro Médico', {fondo: 0xd9dcda, tinta: 0x35506a});
  // mast on the roof
  caja(5.2, 5.28, 7.6, 12.8, 3, 3.08, 'metal', 0x77797b);
  caja(4.7, 5.6, 12.55, 12.6, 3.01, 3.06, 'metal', 0x77797b);

  // ===== 2. BRICK BODY =====
  caja(0.4, 7, 0, 7.2, 5, 19, 'ladrillo', BRICK);
  caja(7, 24, 0, 7.2, 0.35, 19, 'ladrillo', BRICK);
  caja(12, 24, 0, 7.2, 19, 30, 'ladrillo', BRICK);
  azotea(0.4, 7, 5, 19, 7.2, 0.45, 'ladrillo', BRICK2);
  azotea(7, 24, 0.35, 19, 7.2, 0.4, 'ladrillo', BRICK2);
  azotea(12, 24, 19, 30, 7.2, 0.4, 'ladrillo', BRICK2);
  // side windows
  for (let i = 0; i < 2; i++) {
    ventana('izq', 5.6 + i * 2, 7.0 + i * 2, 5.3, 7.0, 0.4, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  }
  for (let i = 0; i < 5; i++) {
    ventana('izq', 10.1 + i * 1.75, 11.2 + i * 1.75, 5.3, 6.9, 0.4, {vidrio: GLASS, marco: FRAME});
  }
  // front: brick piers and bands in front of recessed bays
  const bw = 17 / 3;
  caja(7, 24, 3.4, 4.6, 0, 0.35, 'ladrillo', BRICK);
  caja(7, 24, 6.4, 7.6, 0, 0.35, 'ladrillo', BRICK);
  caja(7, 24, 0, 0.35, 0.05, 0.35, 'concreto', 0x55504b);
  for (let i = 0; i < 4; i++) {
    const c = 7 + i * bw;
    const a = Math.max(7, c - 0.35), b = Math.min(24, c + 0.35);
    caja(a, b, 0, 7.6, -0.12, 0.35, 'ladrillo', BRICK2);
  }
  for (let i = 0; i < 3; i++) {
    const a = 7 + i * bw + 0.45, b = 7 + (i + 1) * bw - 0.45;
    pano('frente', a, b, 0.35, 3.4, 0.32, 'metal', BROWN);
    for (let k = 1; k < 6; k++) {
      const x = a + (b - a) * k / 6;
      caja(x - 0.03, x + 0.03, 0.35, 3.4, 0.24, 0.35, 'metal', 0x46302a);
    }
    rejilla(a, b, 4.7, 6.35, 3, 1, (x0, x1, y0, y1) => {
      ventana('frente', x0, x1, y0, y1, 0.35, {vidrio: GLASS, marco: 0x3a302b, nx: 1, ny: 2});
    }, {margenX: 0.2, margenY: 0.03});
  }

  // ===== 3. DARK GLASS VOLUME AT THE REAR LEFT, METAL HIPPED CROWN =====
  caja(1.4, 12, 0, 3.6, 19, 30, 'ladrillo', BRICK);
  caja(0.4, 12, 3.6, 7.5, 19, 30, 'ladrillo', BRICK);
  caja(0.4, 1.4, 0, 1.2, 19, 30, 'ladrillo', BRICK2);
  pano('izq', 19.2, 29.8, 4.5, 7.4, 0.36, 'vidrio', 0x2a2422);
  for (let i = 0; i <= 8; i++) {
    const z = 19.2 + i * 10.52 / 8;
    caja(0.28, 0.42, 4.5, 7.5, z, z + 0.08, 'metal', 0x3b302b);
  }
  for (let j = 0; j < 3; j++) {
    caja(0.28, 0.42, 4.45 + j * 1.48, 4.53 + j * 1.48, 19.2, 29.8, 'metal', 0x3b302b);
  }
  const MR = 0x5d5a57, xa = 0.4, xb = 4.2, xc = 8.2, xd = 12, ya = 7.5, yb = 9.8;
  cuad([xa, ya, 19], [xa, ya, 30], [xb, yb, 29], [xb, yb, 20], 'metal', MR);
  cuad([xd, ya, 19], [xd, ya, 30], [xc, yb, 29], [xc, yb, 20], 'metal', MR);
  cuad([xa, ya, 19], [xd, ya, 19], [xc, yb, 20], [xb, yb, 20], 'metal', MR);
  cuad([xa, ya, 30], [xd, ya, 30], [xc, yb, 29], [xb, yb, 29], 'metal', MR);
  techo(xb, xc, 20, 29, yb, 'metal', MR);
  for (let i = 0; i <= 10; i++) {
    const z0 = 19.05 + i * 1.08, z1 = 20.05 + i * 0.88;
    cuad([xa, ya + 0.05, z0], [xa, ya + 0.05, z0 + 0.1], [xb, yb + 0.05, z1 + 0.1], [xb, yb + 0.05, z1], 'metal', 0x86827d);
  }

  // ===== 4. ARA STORE =====
  caja(24, 36.2, 0, 3.5, 0.8, 30, 'concreto', GREY);
  caja(24, 36.2, 3.5, 7.4, 0, 30, 'concreto', GREY);
  azotea(24, 36.2, 0, 30, 7.4, 0.4, 'liso', GREYD);
  caja(24, 24.8, 0, 3.5, 0, 0.8, 'liso', GREY);
  caja(29.4, 30.4, 0, 3.5, 0, 0.8, 'liso', GREY);
  caja(35.5, 36.2, 0, 3.5, 0, 0.8, 'liso', GREY);
  // roller shutter boxes
  const sb = [[24.8, 29.4], [30.4, 35.5]];
  for (const [a, b] of sb) {
    caja(a, b, 2.75, 3.5, 0.2, 0.8, 'metal', 0x8b9197);
    for (let k = 0; k < 4; k++) {
      caja(a, b, 2.82 + k * 0.16, 2.86 + k * 0.16, 0.15, 0.2, 'metal', 0x6c7278);
    }
  }
  ventana('frente', 24.9, 27.5, 0.03, 2.72, 0.8, {vidrio: GLASS, marco: 0xb8bcbf, nx: 3, ny: 1});
  caja(27.55, 29.3, 0.05, 2.7, 0.68, 0.8, 'liso', 0x2f8a45);
  pano('frente', 28.05, 28.85, 1.15, 1.95, 0.65, 'liso', 0xf0f0ea);
  rejilla(28.1, 28.8, 1.2, 1.9, 5, 5, (x0, x1, y0, y1, i, j) => {
    if ((i * 3 + j * 2 + i * j) % 3 !== 1) pano('frente', x0, x1, y0, y1, 0.63, 'liso', 0x1c1c1c);
  }, {margenX: 0.01, margenY: 0.01});
  aviso('frente', 27.7, 29.15, 2.1, 2.55, 0.65, 'Descarga nuestra app', {fondo: 0x2f8a45, tinta: 0xffffff});
  aviso('frente', 27.7, 29.15, 0.4, 0.95, 0.65, 'Sorpresas', {fondo: 0x2f8a45, tinta: 0xf5e04a});
  ventana('frente', 30.5, 33.1, 0.03, 2.72, 0.8, {vidrio: GLASS, marco: 0xb8bcbf, nx: 3, ny: 1});
  ventana('frente', 33.2, 35.4, 0.03, 2.72, 0.8, {vidrio: GLASS, marco: 0xb8bcbf, nx: 2, ny: 1});
  pano('frente', 34.6, 35.2, 0.5, 2.3, 0.72, 'liso', 0xc23a2c);
  // poster on the central pier
  aviso('frente', 29.6, 30.2, 1.4, 2.5, -0.03, 'ara', {fondo: ORANGE, tinta: 0xffffff});
  pano('frente', 29.6, 30.2, 0.8, 1.3, -0.03, 'liso', 0x9ccb4a);

  // large projecting sign box
  const P = -0.6;
  caja(23.9, 33.6, 3.5, 7.95, P, 0.3, 'liso', ORANGE);
  caja(33.6, 36.25, 3.5, 7.95, P, 0.3, 'liso', PURPLE);
  caja(23.9, 36.25, 7.95, 8.02, P - 0.03, 0.33, 'metal', 0x6a5a55);
  caja(23.9, 36.25, 3.42, 3.5, P, 0.1, 'metal', 0x4a4a50);
  // logo: white backing, lettering and parrot
  const q = (a, b, c, d, z, col) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  q([26.55, 4.15], [29.9, 4.15], [29.8, 5.95], [26.8, 5.95], P - 0.03, 0xffffff);
  aviso('frente', 26.8, 29.55, 4.65, 5.88, P - 0.06, 'ara', {fondo: 0xffffff, tinta: 0xc4224f});
  aviso('frente', 26.7, 29.7, 4.2, 4.62, P - 0.06, 'Alegría al mejor precio', {fondo: 0xffffff, tinta: 0xc4224f});
  q([29.0, 6.0], [29.9, 5.6], [30.2, 6.6], [29.2, 6.9], P - 0.035, 0xffffff);
  q([29.6, 5.3], [30.7, 5.3], [31.15, 6.7], [30.75, 7.45], P - 0.04, 0xffffff);
  q([29.6, 5.5], [30.5, 5.6], [31.3, 4.15], [30.95, 4.0], P - 0.045, 0xffffff);
  q([29.95, 5.7], [30.25, 5.6], [30.85, 6.5], [30.72, 7.2], P - 0.07, 0xf3b72c);
  q([30.25, 5.6], [30.55, 5.5], [31.02, 6.6], [30.85, 6.5], P - 0.075, 0xd8342c);
  q([29.85, 5.4], [30.4, 5.5], [31.1, 4.3], [30.95, 4.2], P - 0.07, 0x5cae3c);
  q([29.3, 6.2], [29.55, 6.0], [29.7, 6.3], [29.45, 6.5], P - 0.07, 0x55565a);
  q([29.75, 6.4], [29.9, 6.4], [29.9, 6.55], [29.75, 6.55], P - 0.07, 0x222222);
  // Droguería
  q([34.65, 6.0], [34.95, 6.3], [35.25, 6.3], [34.95, 6.0], P - 0.04, 0xf5b81f);
  q([34.65, 6.0], [34.95, 5.7], [35.25, 5.7], [34.95, 6.0], P - 0.04, 0xf5b81f);
  aviso('frente', 33.75, 36.1, 5.1, 5.6, P - 0.04, 'Droguería', {fondo: PURPLE, tinta: 0xffffff});
  aviso('frente', 34.2, 35.7, 4.78, 5.08, P - 0.04, 'Colsubsidio', {fondo: PURPLE, tinta: 0xffffff});

  // ===== 5. GREY PAINTED BRICK HALL =====
  const gx0 = 36.2, gx1 = 65, gz = 21, n = 5, gw = (gx1 - gx0) / n;
  caja(gx0, gx1, 0, 7.6, 0, gz, 'ladrillo', GREY);
  caja(gx0, gx1, 7.35, 7.6, -0.12, 0, 'liso', GREYD);
  for (let i = 0; i <= n; i++) {
    const c = gx0 + i * gw;
    const a = Math.max(gx0, c - 0.4), b = Math.min(gx1, c + 0.4);
    caja(a, b, 0, 7.35, -0.3, 0, 'liso', GREY);
    if (i > 0 && i < n) caja(c - 0.55, c - 0.47, 0, 7.35, -0.1, 0, 'metal', GREYD);
  }
  for (let i = 0; i < n; i++) {
    const a = gx0 + i * gw + 0.65, b = gx0 + (i + 1) * gw - 0.6;
    ventana('frente', a, b, 5.85, 6.5, 0, {vidrio: 0x3c4d55, marco: 0x4b5358, nx: 6, ny: 1});
    if (i < 3) {
      // large opening closed by a horizontal-slat shutter
      ventana('frente', a, b, 1.2, 3.4, 0, {vidrio: 0x4d5a5b, marco: 0x59636a, saliente: 0.12});
      for (let k = 0; k < 13; k++) {
        const y = 1.32 + k * 0.155;
        caja(a + 0.08, b - 0.08, y, y + 0.085, -0.07, 0, 'metal', SHUT);
      }
      caja(a - 0.1, b + 0.1, 1.08, 1.2, -0.15, 0, 'concreto', GREYD);
      pano('frente', b - 1.5, b - 0.1, 0.1, 0.65, -0.02, 'metal', 0x34383b);
    } else {
      ventana('frente', a, b, 1.1, 3.6, 0, {vidrio: GLASS, marco: FRAME, nx: 4, ny: 1});
    }
  }
  // ventilation box beside the second pier
  caja(gx0 + gw + 0.45, gx0 + gw + 1.4, 0, 1.15, -0.35, 0, 'metal', 0xa9adae);
  for (let k = 0; k < 5; k++) {
    caja(gx0 + gw + 0.53, gx0 + gw + 1.32, 0.18 + k * 0.18, 0.25 + k * 0.18, -0.39, -0.35, 'metal', 0x5c6163);
  }
  // planter with stones, right-hand bays
  const px = gx0 + 3 * gw + 0.4;
  caja(px, gx1, 0, 0.85, -1.1, 0, 'concreto', GREYD);
  for (let i = 0; i < 22; i++) {
    const x = px + 0.15 + i * 0.49, s = 0.14 + ((i * 7) % 5) * 0.03;
    caja(x, x + 0.36, 0.85, 0.85 + s, -0.95 + (i % 3) * 0.12, -0.45, 'concreto', i % 2 ? 0xa89880 : 0x8d8273);
  }

  // low-pitched roof with deep trapezoidal ribs
  const RC = 0x6b6963, RT = 0x807d76, y0 = 7.62, y1 = 8.7, zr0 = 10, zr1 = 11, ze = -0.4;
  inclinado(gx0, gx1, y0, ze, y1, zr0, 'concreto', RC);
  inclinado(gx0, gx1, y0, gz, y1, zr1, 'concreto', RC);
  techo(gx0, gx1, zr0, zr1, y1, 'concreto', RC);
  for (const x of [gx0, gx1]) {
    cuad([x, 7.6, 0], [x, 7.6, gz], [x, y1, zr1], [x, y1, zr0], 'concreto', GREY);
  }
  const nr = 32, rw = (gx1 - gx0) / nr, h = 0.24;
  for (let i = 0; i < nr; i++) {
    const a = gx0 + i * rw + 0.08, b = a + 0.7, c = a + 0.17, d = b - 0.17;
    cuad([a, y0, ze], [b, y0, ze], [d, y0 + h, ze], [c, y0 + h, ze], 'concreto', 0x55534e);
    for (const [zs, zt] of [[ze, zr0], [gz, zr1]]) {
      cuad([c, y0 + h, zs], [d, y0 + h, zs], [d, y1 + h, zt], [c, y1 + h, zt], 'concreto', RT);
      cuad([a, y0, zs], [c, y0 + h, zs], [c, y1 + h, zt], [a, y1, zt], 'concreto', RC);
      cuad([b, y0, zs], [d, y0 + h, zs], [d, y1 + h, zt], [b, y1, zt], 'concreto', RC);
    }
  }
  caja(gx0, gx1, y1, y1 + 0.3, zr0 - 0.05, zr1 + 0.05, 'concreto', RT);

  // ===== 6. RIGHT SIDE AND BACK (inferred) =====
  for (let i = 0; i < 4; i++) {
    const a = 0.8 + i * 5.05;
    ventana('der', a, a + 4.2, 5.85, 6.5, gx1, {vidrio: 0x3c4d55, marco: 0x4b5358, nx: 6, ny: 1});
  }
  for (let i = 0; i < n; i++) {
    const a = gx0 + i * gw + 0.65;
    ventana('fondo', a, a + gw - 1.25, 5.85, 6.5, gz, {vidrio: 0x3c4d55, marco: 0x4b5358, nx: 6, ny: 1});
  }
  caja(46, 49.5, 0, 3.4, gz, gz + 0.1, 'metal', SHUT);
  caja(28, 32, 0, 3.4, 30, 30.1, 'metal', SHUT);
  for (let i = 0; i < 6; i++) {
    const a = 12.8 + i * 1.85;
    ventana('fondo', a, a + 1.2, 5.0, 6.6, 30, {vidrio: GLASS, marco: FRAME});
    ventana('fondo', a, a + 1.2, 1.4, 3.0, 30, {vidrio: GLASS, marco: FRAME});
  }
  ventana('fondo', 0.8, 11.6, 4.5, 7.3, 30, {vidrio: 0x2a2422, marco: 0x3b302b, nx: 8, ny: 2});
}
