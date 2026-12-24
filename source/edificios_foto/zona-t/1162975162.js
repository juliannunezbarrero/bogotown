export const medidas = { ancho: 13.2, fondo: 21.5, alto: 11.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.2, B = 21.3;
  const NEGRO = 0x26262a, NEGRO2 = 0x1b1b1e, MARCO = 0x18181a, VERDE = 0x1f4a3b;
  const NARANJA = 0xd6502f, CREMA = 0xe9e6da, ROJO = 0x4a1719, GRIS = 0x55555a;
  const H1 = 3.0, V0 = 5.4, V1 = 8.7, HT = 10.2;

  // ---------- helpers ----------
  // horizontal quad (ceilings)
  const cielo = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  // flat ellipse on a z plane
  const disco = (cx, cy, rx, ry, z, c, n) => {
    const s = n || 16;
    const P = (i) => [cx + rx * Math.cos(i * 2 * Math.PI / s), cy + ry * Math.sin(i * 2 * Math.PI / s), z];
    for (let i = 0; i < s; i += 2) cuad([cx, cy, z], P(i), P(i + 1), P(i + 2), 'liso', c);
  };
  // raised stroke fixed to the wall (channel letters)
  const trazo = (pts, g, zf, zb, c) => {
    for (let i = 0; i < pts.length - 1; i++) {
      let [xa, ya] = pts[i], [xb, yb] = pts[i + 1];
      const L = Math.hypot(xb - xa, yb - ya);
      if (L < 0.001) continue;
      const ux = (xb - xa) / L, uy = (yb - ya) / L, e = g * 0.2, h = g / 2;
      xa -= ux * e; ya -= uy * e; xb += ux * e; yb += uy * e;
      const nx = -uy * h, ny = ux * h;
      cuad([xa + nx, ya + ny, zf], [xb + nx, yb + ny, zf], [xb - nx, yb - ny, zf], [xa - nx, ya - ny, zf], 'liso', c);
      cuad([xa + nx, ya + ny, zf], [xb + nx, yb + ny, zf], [xb + nx, yb + ny, zb], [xa + nx, ya + ny, zb], 'liso', 0xa83c22);
      cuad([xa - nx, ya - ny, zf], [xb - nx, yb - ny, zf], [xb - nx, yb - ny, zb], [xa - nx, ya - ny, zb], 'liso', 0xa83c22);
    }
  };
  const arco = (cx, cy, rx, ry, d0, d1, n) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const t = (d0 + (d1 - d0) * i / n) * Math.PI / 180;
      r.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    return r;
  };

  // ---------- main volumes ----------
  // ground floor
  caja(0, 4.2, 0, H1, 0.8, B, 'liso', NEGRO2);
  caja(8.7, 10.7, 0, H1, 0.3, B, 'liso', NEGRO2);
  caja(10.7, W, 0, H1, 0.9, B, 'liso', NEGRO2);
  caja(4.2, 8.7, 0, H1, 17, B, 'liso', 0xb9b8b2);
  caja(0, 0.45, 0, H1, 0, 0.8, 'liso', NEGRO);
  // lower band, first floor and top band
  caja(0, W, H1, V0, 0, B, 'liso', NEGRO);
  caja(0, 4.15, V0, V1, 0, B, 'liso', NEGRO);
  caja(8.45, W, V0, V1, 0, B, 'liso', NEGRO);
  caja(4.15, 8.45, V0, V1, 2.5, B, 'liso', NEGRO2);
  caja(0, W, V1, HT, 0, B, 'liso', NEGRO);
  // ceilings
  cielo(0, W, 0, 0.95, H1 - 0.01, 0x202023);
  cielo(4.2, 8.7, 0.95, 17, H1 - 0.01, 0x2b2b2e);
  cielo(4.15, 8.45, 0, 2.5, V1 - 0.01, 0x1a1a1c);

  // ---------- garage passage ----------
  techo(4.2, 8.7, 0, 17, 0.02, 'concreto', 0x4a4744);
  techo(4.2, 8.7, 0, 0.15, 0.03, 'liso', 0xb08d35);
  for (let i = 0; i < 3; i++) {
    const z = 4 + i * 4.5;
    caja(4.2, 4.5, 0, H1, z, z + 0.35, 'liso', 0x3a3a3d);
    caja(8.4, 8.7, 0, H1, z, z + 0.35, 'liso', 0x3a3a3d);
    caja(5.6, 7.2, H1 - 0.1, H1, z - 1.5, z - 1.35, 'liso', 0xe8e8dc);
  }
  caja(4.2, 8.7, 2.72, H1, 0.5, 0.65, 'metal', 0x303034);

  // ---------- ground floor left: dark glazing ----------
  rejilla(0.5, 3.95, 0.35, 2.85, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.8, { vidrio: 0x2a3033, marco: MARCO, grosor: 0.06, ny: 2 });
  }, { margenX: 0.03, margenY: 0 });
  caja(3.98, 4.5, 0, H1, 0.35, 0.8, 'liso', 0x222225);
  aviso('frente', 4.0, 4.48, 1.35, 1.95, 0.33, '3:00 AM', { fondo: 0xd9c22e, tinta: 0x1a1a1a });

  // ---------- ground floor right: red and black wall ----------
  caja(8.7, 8.95, 0, H1, 0.05, 0.3, 'liso', NEGRO);
  pano('frente', 9.0, 10.65, 0.05, 2.9, 0.28, 'liso', ROJO);
  ventana('frente', 9.2, 10.1, 0.9, 2.5, 0.28, { vidrio: 0x2b2527, marco: MARCO, nx: 2 });
  disco(10.4, 2.4, 0.15, 0.15, 0.25, 0xa58a3a, 8);

  // ---------- LET'S ROCK entrance portico ----------
  caja(10.6, 10.85, 0, 2.85, -0.2, 0.9, 'liso', NEGRO2);
  caja(10.7, 10.85, 0, 2.85, -1.35, -1.2, 'metal', MARCO);
  caja(13.03, W, 0, 2.85, -1.35, -1.2, 'metal', MARCO);
  caja(13.08, W, 0, 1.25, -1.2, 0.9, 'liso', NEGRO2);
  caja(13.05, W, 0, H1, 0, 0.9, 'liso', ROJO);
  caja(10.65, W, 2.85, 3.5, -1.4, 0, 'liso', NEGRO2);
  cielo(10.65, W, -1.4, 0, 2.84, 0x171719);
  caja(10.7, 13.15, 2.9, 3.46, -1.44, -1.4, 'liso', 0x2a2019);
  aviso('frente', 10.75, 13.1, 2.92, 3.44, -1.45, "LET'S ROCK!", { fondo: 0x2a2019, tinta: 0xe2b777 });
  pano('frente', 10.85, 13.05, 0.02, 2.95, 0.88, 'liso', 0x3a1416);
  ventana('frente', 12.0, 12.95, 0.05, 2.4, 0.87, { vidrio: 0x22262a, marco: MARCO, nx: 2 });
  caja(10.9, 11.9, 0.35, 1.75, 0.8, 0.88, 'liso', 0x7a1f22);
  aviso('frente', 10.95, 11.85, 1.35, 1.7, 0.78, 'LIVE MUSIC', { fondo: 0x7a1f22, tinta: 0xf0e8d8 });
  disco(11.2, 0.85, 0.2, 0.3, 0.78, 0x2a4a86, 8);
  disco(11.62, 0.8, 0.18, 0.28, 0.78, 0xc79a72, 8);

  // ---------- green wall ----------
  caja(10.5, W, 3.5, 4.6, -0.12, 0, 'liso', 0x3f5a24);
  rejilla(10.5, W, 3.5, 4.6, 13, 5, (a0, a1, y0, y1, i, j) => {
    const k = (i * 7 + j * 5) % 4;
    caja(a0, a1, y0, y1, -0.16 - k * 0.025, -0.12, 'liso', [0x4f7a2a, 0x5f8a32, 0x3d6322, 0x6d963c][k]);
  }, { margenX: 0.015, margenY: 0.015 });

  // ---------- lower band: rent banner ----------
  caja(1.85, 4.95, 3.06, 4.12, -0.05, 0, 'liso', 0xf0efeb);
  aviso('frente', 1.9, 4.9, 3.66, 4.09, -0.06, 'ARRIENDO LOCAL 970 mts²', { fondo: 0xf0efeb, tinta: 0xb8262c });
  aviso('frente', 1.9, 4.9, 3.09, 3.66, -0.06, '323 236 8441', { fondo: 0xf0efeb, tinta: 0x18181a });

  // ---------- McCARTHY'S sign ----------
  caja(0, 11.1, 4.62, 5.4, -0.18, 0, 'liso', VERDE);
  aviso('frente', 0.05, 11.0, 4.65, 5.37, -0.19, "McCARTHY'S IRISH PUB", { fondo: VERDE, tinta: 0xf4f3ee });

  // ---------- round logo ----------
  const lx = 12.05, ly = 4.68, R = 1.08, zl = -1.12;
  caja(lx - 0.6, lx - 0.5, ly - 0.05, ly + 0.05, zl + 0.12, 0, 'metal', MARCO);
  caja(lx + 0.5, lx + 0.6, ly - 0.05, ly + 0.05, zl + 0.12, 0, 'metal', MARCO);
  disco(lx, ly, R, R, zl, CREMA, 32);
  disco(lx, ly, R, R, zl + 0.14, 0x20382f, 32);
  for (let i = 0; i < 32; i++) {
    const a = i * Math.PI / 16, b = (i + 1) * Math.PI / 16;
    const xa = lx + R * Math.cos(a), ya = ly + R * Math.sin(a), xb = lx + R * Math.cos(b), yb = ly + R * Math.sin(b);
    cuad([xa, ya, zl], [xb, yb, zl], [xb, yb, zl + 0.14], [xa, ya, zl + 0.14], 'liso', CREMA);
  }
  disco(lx, ly, R - 0.07, R - 0.07, zl - 0.012, 0x24583f, 32);
  aviso('frente', lx - 0.62, lx + 0.62, ly + 0.5, ly + 0.74, zl - 0.024, "McCARTHY'S", { fondo: 0x24583f, tinta: CREMA });
  aviso('frente', lx - 0.5, lx + 0.5, ly - 0.86, ly - 0.66, zl - 0.024, 'IRISH PUB', { fondo: 0x24583f, tinta: CREMA });
  disco(lx, ly - 0.22, 0.4, 0.42, zl - 0.03, CREMA, 16);            // beard
  disco(lx, ly + 0.24, 0.42, 0.22, zl - 0.036, CREMA, 16);          // cap
  disco(lx, ly + 0.25, 0.35, 0.15, zl - 0.044, 0x24583f, 16);
  pano('frente', lx - 0.43, lx + 0.43, ly + 0.08, ly + 0.17, zl - 0.052, 'liso', CREMA);
  pano('frente', lx - 0.26, lx - 0.06, ly - 0.05, ly + 0.03, zl - 0.044, 'liso', 0x24583f);
  pano('frente', lx + 0.06, lx + 0.26, ly - 0.05, ly + 0.03, zl - 0.044, 'liso', 0x24583f);
  disco(lx, ly - 0.28, 0.17, 0.05, zl - 0.044, 0x24583f, 8);
  for (const s of [-1, 1]) {
    const tx = lx + s * 0.78;
    disco(tx - 0.06, ly, 0.06, 0.06, zl - 0.03, CREMA, 8);
    disco(tx + 0.06, ly, 0.06, 0.06, zl - 0.03, CREMA, 8);
    disco(tx, ly + 0.08, 0.06, 0.06, zl - 0.03, CREMA, 8);
    pano('frente', tx - 0.012, tx + 0.012, ly - 0.13, ly, zl - 0.03, 'liso', CREMA);
  }

  // ---------- first floor glazing ----------
  const ejes = [2.05, 4.15, 6.3, 8.45, 10.62];
  for (const x of ejes) caja(x - 0.06, x + 0.06, V0, V1, -0.1, 0.08, 'metal', MARCO);
  caja(2.0, 10.68, V1 - 0.08, V1 + 0.02, -0.12, 0.05, 'metal', MARCO);
  caja(2.0, 10.68, 6.55, 6.63, -0.08, 0.05, 'metal', MARCO);
  caja(2.0, 10.68, V0, V0 + 0.07, -0.1, 0.05, 'metal', MARCO);
  for (const [a, b] of [[2.11, 4.09], [8.51, 10.56]]) {
    ventana('frente', a, b, V0 + 0.07, 6.55, 0, { vidrio: 0x93a5a3, marco: MARCO, grosor: 0.04 });
    ventana('frente', a, b, 6.63, 8.22, 0, { vidrio: 0x8b9ca3, marco: MARCO, grosor: 0.05 });
    ventana('frente', a, b, 8.22, 8.62, 0, { vidrio: 0x7c8c93, marco: MARCO, grosor: 0.05 });
  }
  // open terrace bays: frosted lower glass and rail
  for (const [a, b] of [[4.21, 6.24], [6.36, 8.39]]) {
    pano('frente', a, b, V0 + 0.07, 6.55, 0, 'vidrio', 0x8b9c99);
    baranda('frente', a, b, 6.6, 0.04, { alto: 0.5, color: 0x3a2523, cada: 0.22 });
    caja(a, b, 6.8, 6.85, 0.02, 0.07, 'metal', 0x6b2a25);
    // rear wall of the terrace, with screens
    ventana('frente', a + 0.55, b - 0.45, 7.35, 8.1, 2.5, { vidrio: 0x3f4c50, marco: 0x0f0f10, grosor: 0.05 });
    caja(a + 0.2, b - 0.2, V0, 6.2, 1.9, 2.5, 'liso', 0x4b2620);
  }
  caja(6.22, 6.38, V0, V1, 2.3, 2.5, 'liso', MARCO);

  // ---------- left poster: ribs ----------
  const PN = 0xa9603f;
  caja(0.12, 1.96, 5.45, 8.62, -0.06, 0, 'liso', PN);
  aviso('frente', 0.3, 1.8, 8.12, 8.45, -0.07, 'santa costilla', { fondo: PN, tinta: 0xf3e3d2 });
  aviso('frente', 0.28, 1.6, 7.72, 7.94, -0.07, 'LAS COSTILLAS MÁS GRANDES', { fondo: PN, tinta: 0xf6ede2 });
  aviso('frente', 0.28, 1.5, 7.46, 7.72, -0.07, 'DE COLOMBIA', { fondo: PN, tinta: 0xffffff });
  aviso('frente', 0.4, 1.45, 7.14, 7.42, -0.07, '¡Están aquí!', { fondo: PN, tinta: 0xffffff });
  pano('frente', 0.14, 1.94, 5.47, 5.95, -0.066, 'liso', 0x6e3b28);
  disco(1.08, 6.28, 0.84, 0.36, -0.075, 0xeee9df, 16);
  disco(1.1, 6.36, 0.7, 0.26, -0.085, 0x7a2f18, 14);
  disco(1.25, 6.42, 0.45, 0.13, -0.092, 0xa44a22, 12);
  disco(0.62, 6.55, 0.3, 0.2, -0.095, 0xe5c98d, 10);
  disco(0.5, 5.78, 0.27, 0.27, -0.09, 0xefece4, 14);
  disco(0.5, 5.78, 0.2, 0.2, -0.097, 0x6e5a4c, 12);

  // ---------- right poster: live music ----------
  const PP = 0x2b302d;
  caja(10.72, 13.12, 5.05, 9.5, -0.06, 0, 'liso', PP);
  const lineas = [['WINGS', 0xf4f4f0], ['PLACE', 0xf4f4f0], ['LIVE', 0xd9562f], ['MUSIC', 0xd9562f], ['BEER!', 0xf4f4f0]];
  lineas.forEach(([t, c], i) => {
    const y = 9.3 - i * 0.34;
    aviso('frente', 11.15, 12.75, y - 0.33, y, -0.07, t, { fondo: PP, tinta: c });
  });
  pano('frente', 10.75, 13.09, 5.08, 6.0, -0.064, 'liso', 0x37402f);
  const gente = [
    [11.05, 6.95, 0x9a7152, 0x3b4a34], [11.55, 7.1, 0xb98a67, 0x5b3a30], [12.1, 7.0, 0xc79a78, 0x252a33],
    [12.65, 7.05, 0xb78662, 0x6a5a48], [11.2, 6.3, 0x8f6547, 0x2c3540], [12.8, 6.3, 0xb07c58, 0x30333a],
    [11.7, 6.1, 0xc98f6c, 0x3f9a3c], [12.4, 6.0, 0xbf8a66, 0x2a2d33]
  ];
  gente.forEach(([x, y, piel, ropa], i) => {
    const z = -0.07 - i * 0.006;
    disco(x, y - 0.5, 0.29, 0.4, z, ropa, 10);
    disco(x, y + 0.05, 0.17, 0.23, z - 0.002, 0x2a1d17, 10);
    disco(x, y, 0.14, 0.19, z - 0.004, piel, 10);
  });

  // ---------- "santa costilla" channel letters ----------
  const yb = 8.86, hx = 0.46, g = 0.105, zf = -0.14;
  const T = (pts) => trazo(pts, g, zf, 0, NARANJA);
  const m = yb + hx / 2, r = hx / 2;
  const letra = {
    s: (x, w) => T([[x + w, yb + hx * 0.92], [x + w * 0.7, yb + hx], [x + w * 0.25, yb + hx], [x, yb + hx * 0.78], [x + w * 0.2, yb + hx * 0.56],
      [x + w * 0.8, yb + hx * 0.44], [x + w, yb + hx * 0.22], [x + w * 0.75, yb], [x + w * 0.3, yb], [x, yb + hx * 0.08]]),
    a: (x, w) => { T(arco(x + w / 2, m, w / 2, r, 0, 360, 12)); T([[x + w, yb + hx], [x + w, yb]]); },
    n: (x, w) => { T([[x, yb], [x, yb + hx]]); T(arco(x + w / 2, m, w / 2, r, 180, 0, 7)); T([[x + w, m], [x + w, yb]]); },
    t: (x, w) => { T([[x + w * 0.35, yb + hx * 1.45], [x + w * 0.35, yb + 0.1], [x + w * 0.6, yb], [x + w, yb]]); T([[x, yb + hx], [x + w, yb + hx]]); },
    c: (x, w) => T(arco(x + w / 2, m, w / 2, r, 45, 315, 9)),
    o: (x, w) => T(arco(x + w / 2, m, w / 2, r, 0, 360, 12)),
    i: (x) => { T([[x, yb], [x, yb + hx]]); T([[x, yb + hx * 1.32], [x, yb + hx * 1.5]]); },
    l: (x) => T([[x, yb], [x, yb + hx * 1.6]])
  };
  letra.s(1.6, 0.4); letra.a(2.16, 0.44); letra.n(2.77, 0.4); letra.t(3.32, 0.32); letra.a(3.8, 0.44);
  letra.c(5.65, 0.46); letra.o(6.2, 0.5); letra.s(6.86, 0.4); letra.t(7.4, 0.32); letra.i(7.9, 0);
  letra.l(8.1, 0); letra.l(8.32, 0); letra.a(8.52, 0.46);
  T(arco(8.32, yb + hx * 1.6 + 0.12, 0.1, 0.1, -90, 230, 8)); // curl on the last l
  // winged pig
  caja(4.72, 5.18, 8.95, 9.2, -0.13, 0, 'liso', 0xa83c22);
  disco(4.95, 9.08, 0.36, 0.21, -0.14, NARANJA, 16);
  disco(5.27, 9.1, 0.16, 0.15, -0.145, NARANJA, 10);
  caja(5.36, 5.47, 9.03, 9.15, -0.14, 0, 'liso', NARANJA);
  for (const x of [4.72, 4.86, 5.08, 5.2]) caja(x, x + 0.07, 8.8, 8.98, -0.13, 0, 'liso', NARANJA);
  cuad([4.8, 9.18, -0.155], [5.1, 9.2, -0.155], [4.95, 9.46, -0.155], [4.6, 9.5, -0.155], 'liso', 0xe26a45);
  cuad([5.18, 9.2, -0.15], [5.3, 9.22, -0.15], [5.31, 9.33, -0.15], [5.22, 9.3, -0.15], 'liso', NARANJA);
  T([[4.6, 9.12], [4.5, 9.18], [4.5, 9.08]]);

  // ---------- big canopy rising towards the street ----------
  const cz = -1.42, cy = 11.25, wy = 10.02;
  cuad([0, wy, 0], [W, wy, 0], [W, cy, cz], [0, cy, cz], 'metal', 0x25252a);
  inclinado(0, W, cy + 0.08, cz, wy + 0.18, 0.05, 'metal', 0x34343a);
  caja(0, W, cy - 0.04, cy + 0.12, cz - 0.05, cz + 0.02, 'metal', 0x1d1d21);
  for (const x of [0, W]) cuad([x, wy, 0], [x, wy + 0.18, 0], [x, cy + 0.08, cz], [x, cy, cz], 'metal', 0x1d1d21);
  // ribs and struts
  for (let i = 0; i < 6; i++) {
    const x = 0.03 + i * (W - 0.1) / 5;
    for (const dx of [0, 0.04]) {
      cuad([x + dx, wy, 0], [x + dx, wy - 0.09, 0], [x + dx, cy - 0.09, cz], [x + dx, cy, cz], 'metal', 0x141416);
    }
    cuad([x, wy - 0.09, 0], [x + 0.04, wy - 0.09, 0], [x + 0.04, cy - 0.09, cz], [x, cy - 0.09, cz], 'metal', 0x141416);
    // diagonal strut to the wall
    const sy = 9.15;
    cuad([x, sy, 0], [x, sy + 0.08, 0], [x, cy - 0.04, cz + 0.1], [x, cy - 0.12, cz + 0.1], 'metal', 0x3a3a3e);
    cuad([x, sy, 0], [x + 0.05, sy, 0], [x + 0.05, cy - 0.12, cz + 0.1], [x, cy - 0.12, cz + 0.1], 'metal', 0x3a3a3e);
    caja(x, x + 0.06, sy - 0.12, sy + 0.18, -0.05, 0, 'metal', 0x3a3a3e);
  }
  // end trusses
  for (const x of [0.02, W - 0.02]) {
    cuad([x, 9.85, 0], [x, 9.92, 0], [x, 10.27, -0.75], [x, 10.2, -0.75], 'metal', 0x3a3a3e);
    cuad([x, 10.2, -0.75], [x, 10.27, -0.7], [x, 10.68, -0.75], [x, 10.6, -0.8], 'metal', 0x3a3a3e);
  }

  // ---------- roof ----------
  techo(0.2, W - 0.2, 0.2, B - 0.2, HT + 0.02, 'concreto', 0x6a6a69);
  caja(0, 0.2, HT, HT + 0.35, 0, B, 'liso', NEGRO);
  caja(W - 0.2, W, HT, HT + 0.35, 0, B, 'liso', NEGRO);
  caja(0.2, W - 0.2, HT, HT + 0.35, B - 0.2, B, 'liso', NEGRO);
  caja(0.2, W - 0.2, HT, HT + 0.3, 0, 0.2, 'liso', NEGRO);
  for (let i = 0; i < 3; i++) {
    const z = 4 + i * 4;
    caja(2.2, 5.4, HT, HT + 0.25, z, z + 1.6, 'metal', GRIS);
    techo(2.3, 5.3, z + 0.1, z + 1.5, HT + 0.27, 'vidrio', 0x8fa3aa);
  }
  caja(8.6, 10.2, HT, HT + 0.85, 7, 8.3, 'metal', 0x9a9c9c);
  caja(8.8, 10.0, HT + 0.85, HT + 0.92, 7.15, 8.15, 'metal', 0x3a3a3c);
  caja(8.6, 9.8, HT, HT + 0.75, 10, 11.1, 'metal', 0x8b8d8e);
  caja(9.0, 9.4, HT, HT + 0.4, 8.3, 10, 'metal', 0xa5a7a7);
  caja(10.5, 12.4, HT, HT + 1.0, 16.5, 19.2, 'concreto', 0x5c5c5e);

  // ---------- back facade ----------
  pano('fondo', 0, W, 0, HT, B + 0.01, 'concreto', 0x74726e);
  caja(0, W, 3.0, 3.2, B, B + 0.08, 'concreto', 0x5f5d5a);
  rejilla(0.8, W - 0.8, 5.6, 8.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B + 0.01, { vidrio: 0x5f7178, marco: MARCO, nx: 2, ny: 2 });
  }, { margenX: 0.45, margenY: 0.2 });
  ventana('fondo', 1.2, 3.2, 1.3, 2.5, B + 0.01, { vidrio: 0x55666c, marco: MARCO, nx: 3 });
  ventana('fondo', 9.8, 11.8, 1.3, 2.5, B + 0.01, { vidrio: 0x55666c, marco: MARCO, nx: 3 });
  caja(6.0, 7.1, 0, 2.3, B, B + 0.06, 'metal', 0x3c3d40);
}
