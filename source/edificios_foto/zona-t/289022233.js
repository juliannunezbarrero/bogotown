export const medidas = { ancho: 11.6, fondo: 24.5, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.6, D = 24.5, XU = 9.6, ZU = 4.2;
  const MURO = 0x7c8290, NEGRO = 0x1d1c20, PANEL = 0x292a2f, TECHO = 0x2c3033, ALERO = 0x1f2225;
  const NARANJA = 0xd4512f, BLANCO = 0xe4e4e0, MARRON = 0x4b342a, TOLDO = 0x77767a;

  // ---------- helpers ----------
  const RZ = [2.9, 9.0, 17.5, D], RY = [5.8, 6.5, 6.15, 6.75];
  const yr = (z) => {
    for (let i = 0; i < 3; i++) {
      if (z <= RZ[i + 1]) return RY[i] + (RY[i + 1] - RY[i]) * (z - RZ[i]) / (RZ[i + 1] - RZ[i]);
    }
    return RY[3];
  };
  const linea = (x, z0, y0, z1, y1, w, color) => {
    const dz = z1 - z0, dy = y1 - y0, L = Math.sqrt(dz * dz + dy * dy) || 1;
    const nz = -dy / L * w / 2, ny = dz / L * w / 2;
    cuad([x, y0 + ny, z0 + nz], [x, y1 + ny, z1 + nz], [x, y1 - ny, z1 - nz], [x, y0 - ny, z0 - nz], 'liso', color);
  };
  // point on a facade: der = plane x, frente = plane z
  const pt = (cara, a, y, p) => cara === 'der' ? [p, y, a] : [a, y, p];
  const disco = (cara, c, y, r, p, color) => {
    const n = 16, q = (i) => pt(cara, c + r * Math.cos(i * 2 * Math.PI / n), y + r * Math.sin(i * 2 * Math.PI / n), p);
    for (let i = 0; i < n; i += 2) cuad(pt(cara, c, y, p), q(i), q(i + 1), q(i + 2), 'liso', color);
  };
  const logo = (cara, c, y, p, s) => {
    const r = 0.36, n = 16;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      cuad(pt(cara, c + r * Math.cos(a), y + r * Math.sin(a), p), pt(cara, c + r * Math.cos(b), y + r * Math.sin(b), p),
        pt(cara, c + r * Math.cos(b), y + r * Math.sin(b), p + s * 0.06), pt(cara, c + r * Math.cos(a), y + r * Math.sin(a), p + s * 0.06), 'liso', 0x7a2c1c);
    }
    disco(cara, c, y, 0.36, p + s * 0.06, NARANJA);
    disco(cara, c, y, 0.31, p + s * 0.068, 0x18130f);
    const f = p + s * 0.076;
    const t = (a0, y0, a1, y1, w) => {
      const da = a1 - a0, dy = y1 - y0, L = Math.sqrt(da * da + dy * dy), na = -dy / L * w / 2, ny = da / L * w / 2;
      cuad(pt(cara, c + a0 + na, y + y0 + ny, f), pt(cara, c + a1 + na, y + y1 + ny, f),
        pt(cara, c + a1 - na, y + y1 - ny, f), pt(cara, c + a0 - na, y + y0 - ny, f), 'liso', NARANJA);
    };
    for (const m of [-1, 1]) {
      t(m * 0.03, -0.02, m * 0.17, 0.05, 0.035);
      t(m * 0.17, 0.05, m * 0.2, 0.19, 0.03);
      t(m * 0.1, 0.02, m * 0.1, 0.17, 0.025);
      t(m * 0.07, -0.04, 0, -0.25, 0.06);
      t(m * 0.05, -0.05, m * 0.17, -0.09, 0.035);
    }
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (0.2 + 0.1 * i);
      t(0.12 * Math.cos(a), 0.12 + 0.05 * Math.sin(a), 0.2 * Math.cos(a), 0.12 + 0.15 * Math.sin(a), 0.014);
    }
  };

  // ---------- main volume ----------
  caja(0, XU, 0, 5.7, ZU, D - 0.05, 'liso', MURO);
  const cortes = [ZU, 9.0, 17.5, D - 0.05];
  for (let i = 0; i < 3; i++) {
    const a = cortes[i], b = cortes[i + 1];
    for (const x of [0.01, XU]) {
      cuad([x, 5.65, a], [x, 5.65, b], [x, yr(b) - 0.18, b], [x, yr(a) - 0.18, a], 'liso', MURO);
    }
  }
  pano('frente', 0, XU, 5.65, yr(ZU) - 0.18, ZU, 'liso', MURO);
  pano('fondo', 0, XU, 5.65, yr(D - 0.05) - 0.18, D - 0.05, 'liso', MURO);

  // ---------- folded roof with deep eaves ----------
  const XR = 10.75, G = 0.2;
  for (let i = 0; i < 3; i++) {
    const a = RZ[i], b = RZ[i + 1], ya = RY[i], yb = RY[i + 1];
    inclinado(0, XR, ya, a, yb, b, 'metal', TECHO);
    cuad([0, ya - G, a], [XR, ya - G, a], [XR, yb - G, b], [0, yb - G, b], 'liso', ALERO);
    for (const x of [0, XR]) cuad([x, ya - G, a], [x, yb - G, b], [x, yb, b], [x, ya, a], 'metal', TECHO);
    for (let k = 0; k <= 18; k++) {
      const x = 0.05 + k * (XR - 0.1) / 18;
      cuad([x, ya - 0.02, a], [x, yb - 0.02, b], [x, yb + 0.045, b], [x, ya + 0.045, a], 'metal', 0x3a3f42);
    }
  }
  pano('frente', 0, XR, RY[0] - G, RY[0], RZ[0], 'metal', TECHO);
  pano('fondo', 0, XR, RY[3] - G, RY[3], D, 'metal', TECHO);
  // rafters and tube lights below the side eave
  for (let i = 0; i < 14; i++) {
    const z = 4.5 + i * 1.5, y = yr(z) - G;
    caja(XU - 0.02, XR - 0.08, y - 0.13, y + 0.02, z - 0.05, z + 0.05, 'metal', ALERO);
    caja(XU + 0.25, XR - 0.25, y - 0.19, y - 0.12, z - 0.03, z + 0.03, 'liso', 0xc9cbcd);
  }
  for (let i = 0; i < 6; i++) {
    const x = 0.6 + i * 1.75, y = RY[0] - G;
    caja(x - 0.05, x + 0.05, y - 0.12, y + 0.03, RZ[0] + 0.08, ZU + 0.02, 'metal', ALERO);
  }
  // valley gutter, downpipe, dish
  caja(XR - 0.1, XR + 0.05, 5.88, 6.1, 17.38, 17.62, 'metal', ALERO);
  caja(XU, XU + 0.08, 3.2, 4.2, 19.7, 19.8, 'liso', 0xa4a9b3);
  caja(10.2, 10.26, 6.1, 6.32, 17.2, 17.26, 'metal', 0x777777);
  cuad([10.3, 6.2, 17.0], [10.3, 6.2, 17.45], [10.15, 6.5, 17.45], [10.15, 6.5, 17.0], 'metal', 0x8b8e90);

  // ---------- upper side facade: slotted dark panels ----------
  const Y0 = 4.15, Y1 = 5.55;
  const paneles = [
    [5.5, 8.15, [[0, .55, .45, 1], [.2, 1, .75, 0], [.3, .75, 1, .35], [.45, 0, .8, .6], [.8, .6, .65, 1], [0, .2, .35, .55], [.8, .6, 1, .8]]],
    [13.5, 16.6, [[.03, .1, .3, .95], [.1, .7, .95, .05], [.25, .85, .5, .45], [.5, .45, .62, 1], [.55, .72, .97, .68], [.6, 0, .85, .7], [.05, .5, .22, .32], [.72, .35, .95, .5]]],
    [17.2, 20.3, [[.05, .6, .4, .05], [.12, .1, .17, .9], [.17, .85, .55, .3], [.3, .05, .68, 1], [.45, .45, .65, .42], [.68, .95, .85, .05], [.75, .35, .97, .8], [.5, .6, .65, .15]]],
    [20.8, 24.0, [[.03, .9, .35, .5], [.03, .4, .3, .05], [.2, .7, .3, .98], [.3, .1, .6, .95], [.45, .5, .55, .08], [.62, .75, .95, .6], [.55, .1, .7, .72], [.85, .64, .78, .2]]]
  ];
  for (const [a, b, ls] of paneles) {
    caja(XU, XU + 0.12, Y0, Y1, a, b, 'liso', PANEL);
    for (const [u0, v0, u1, v1] of ls) {
      linea(XU + 0.13, a + 0.04 + u0 * (b - a - 0.08), Y0 + 0.04 + v0 * (Y1 - Y0 - 0.08),
        a + 0.04 + u1 * (b - a - 0.08), Y0 + 0.04 + v1 * (Y1 - Y0 - 0.08), 0.05, 0x08080a);
    }
  }
  caja(XU, XU + 0.1, 4.2, 4.32, 13.2, 13.35, 'liso', 0xd5d5d5);

  // Quiebra-Canto painted sign
  {
    const a = 8.5, b = 13.0, y0 = 4.08, y1 = 5.78, x = XU + 0.15;
    caja(XU, XU + 0.14, y0, y1, a, b, 'liso', 0xa32c22);
    const poly = (c, ...q) => cuad(...q.map(([u, v]) => [x, y0 + v * (y1 - y0), a + u * (b - a)]), 'liso', c);
    const AM = 0xe5b13c, AZ = 0x63aac6, OS = 0x64191a, NA = 0xd65b29, CR = 0xe3d6b5;
    poly(OS, [0, .55], [.2, .7], [.14, 1], [0, 1]);
    poly(OS, [.6, 0], [.9, 0], [.8, .35], [.62, .3]);
    poly(NA, [.12, .45], [.32, .6], [.28, .75], [.1, .6]);
    poly(NA, [.75, .7], [1, .85], [1, 1], [.7, .95]);
    poly(AM, [0, .02], [.1, .02], [.3, .3], [.22, .36]);
    poly(AM, [.27, .62], [.33, .98], [.38, .95], [.36, .6]);
    poly(AM, [.33, .98], [.5, .62], [.45, .6], [.34, .85]);
    poly(AM, [.72, .22], [.98, .42], [.96, .5], [.74, .32]);
    poly(AM, [.4, .02], [.47, .02], [.56, .32], [.5, .32]);
    poly(AZ, [.02, .4], [.14, .58], [.12, .66], [.02, .5]);
    poly(AZ, [.1, .72], [.2, .8], [.17, .9], [.12, .86]);
    poly(AZ, [.5, .62], [.72, .68], [.8, .84], [.68, .78]);
    poly(AZ, [.3, .05], [.42, .3], [.38, .33], [.24, .1]);
    poly(AZ, [.8, .3], [.99, .62], [.97, .68], [.78, .42]);
    poly(CR, [.12, .2], [.24, .4], [.22, .44], [.1, .28]);
    poly(CR, [.6, .28], [.72, .06], [.75, .1], [.66, .3]);
    poly(0x241818, [.24, .34], [.77, .34], [.77, .6], [.24, .6]);
    aviso('der', a + 1.12, a + 3.42, y0 + 0.61, y0 + 0.99, x + 0.015, 'QUIEBRA-CANTO', {fondo: 0x3a1715, tinta: 0xf2efe8});
  }

  // upper front, set back behind the terrace roof
  for (let i = 0; i < 3; i++) {
    const a = 0.7 + i * 2.95;
    ventana('frente', a, a + 2.3, 4.2, 5.4, ZU, {vidrio: 0x343c44, marco: PANEL, nx: 3, ny: 1});
  }

  // ---------- Trotters corner, single storey ----------
  const ZT = 8.8, ZQ = 12.4, PX = 11.4, F0 = 2.9, F1 = 3.8;
  caja(0, PX, 0, 3.7, 0.12, ZT, 'liso', 0x232126);
  // dark fascia wrapping the corner
  caja(0, W - 0.1, F0, F1, -0.1, 0.12, 'liso', NEGRO);
  caja(PX - 0.1, W - 0.1, F0, F1, 0.1, ZQ, 'liso', NEGRO);
  techo(0, PX, 0.1, ZT, 3.72, 'liso', 0x3b3b3e);
  caja(0, W - 0.08, F1 - 0.04, F1, -0.12, 0.12, 'metal', 0x303035);
  caja(PX - 0.1, W - 0.08, F1 - 0.04, F1, 0.12, ZQ, 'metal', 0x303035);
  // glazing with the green wall behind it
  const VERDES = [0x46553a, 0x3c4b35, 0x4d5a3e, 0x3f5038, 0x485740];
  const bz = [0.15, 2.0, 3.75, 5.5, 6.95, 8.45];
  for (let i = 0; i < 5; i++) {
    ventana('der', bz[i], bz[i + 1], 0.85, 2.6, PX, {vidrio: VERDES[i], marco: 0x1b1a1c, grosor: 0.05, saliente: 0.05});
    caja(PX - 0.05, PX + 0.04, 0.18, 0.85, bz[i], bz[i + 1], 'metal', MARRON);
    for (let k = 0; k < 4; k++) {
      const z = bz[i] + 0.2 + k * (bz[i + 1] - bz[i] - 0.4) / 3;
      pano('der', z - 0.015, z + 0.015, 0.7, 0.73, PX + 0.045, 'metal', 0x9a7c68);
    }
  }
  for (const z of [3.75, 5.5, 8.5]) caja(PX - 0.05, PX + 0.09, 0, F0, z - 0.05, z + 0.05, 'metal', 0x151417);
  caja(PX - 0.05, PX + 0.08, 0, 0.18, 0.12, ZT, 'concreto', 0x2b2a2b);
  for (let i = 0; i < 6; i++) {
    const a = 0.2 + i * 1.86, b = a + 1.86;
    if (i === 2) {
      ventana('frente', a, b, 0.05, 2.6, 0.12, {vidrio: 0x2f3632, marco: 0x151417, grosor: 0.08, nx: 2, ny: 1});
      caja(b - 1.02, b - 0.98, 0.95, 1.35, 0.0, 0.12, 'metal', 0xb5b5b5);
    } else {
      ventana('frente', a, b, 0.85, 2.6, 0.12, {vidrio: VERDES[i % 5], marco: 0x1b1a1c, grosor: 0.05, saliente: 0.05});
      caja(a, b, 0.18, 0.85, 0.06, 0.14, 'metal', MARRON);
      caja(a, b, 0, 0.18, 0.03, 0.14, 'concreto', 0x2b2a2b);
    }
    caja(a - 0.04, a + 0.04, 0, F0, 0.02, 0.14, 'metal', 0x151417);
  }
  caja(PX - 0.08, PX + 0.06, 0, F0, 0.04, 0.18, 'metal', 0x2a292c);
  // leaves behind/against the glass
  const hojas = [0x5d7544, 0x36502e, 0x71874f, 0x2c4228];
  for (let i = 0; i < 5; i++) for (let k = 0; k < 16; k++) {
    const u = (k * 0.618 + i * 0.27) % 1, v = (k * 0.383 + i * 0.41) % 1;
    const z = bz[i] + 0.2 + u * (bz[i + 1] - bz[i] - 0.4), y = 0.95 + v * 1.4;
    const s = 0.07 + 0.02 * (k % 4), t = ((k * 7) % 5 - 2) * 0.04;
    cuad([PX + 0.02, y - s * 0.6, z - t], [PX + 0.02, y, z + s], [PX + 0.02, y + s, z + t], [PX + 0.02, y, z - s], 'liso', hojas[(k + i) % 4]);
  }
  // signs
  const SX = W - 0.09;
  aviso('der', 2.35, 6.05, 3.2, 3.72, SX, 'TROTTERS', {fondo: NEGRO, tinta: BLANCO});
  aviso('der', 3.4, 4.8, 2.98, 3.18, SX, 'Coffee & Beer', {fondo: NEGRO, tinta: 0xc9c9c6});
  logo('der', 1.55, 3.35, W - 0.1, 1);
  logo('der', 6.75, 3.35, W - 0.1, 1);
  aviso('der', 0.12, 0.45, 3.5, 3.66, SX, '80-05', {fondo: 0x15201b, tinta: BLANCO});
  aviso('frente', 3.9, 7.7, 3.2, 3.72, -0.11, 'TROTTERS', {fondo: NEGRO, tinta: BLANCO});
  aviso('frente', 5.1, 6.5, 2.98, 3.18, -0.11, 'Coffee & Beer', {fondo: NEGRO, tinta: 0xc9c9c6});
  logo('frente', 3.1, 3.35, -0.1, -1);
  logo('frente', 8.5, 3.35, -0.1, -1);
  // beer poster
  caja(PX, PX + 0.07, 0.95, 2.5, 4.1, 5.05, 'liso', 0xb52f34);
  aviso('der', 4.14, 5.01, 2.02, 2.4, PX + 0.08, 'TROTTERS', {fondo: 0xb52f34, tinta: 0xd9b36a});
  aviso('der', 4.14, 5.01, 1.76, 1.98, PX + 0.08, 'CERVEZAS', {fondo: 0xb52f34, tinta: 0xf0dcd6});
  aviso('der', 4.14, 5.01, 1.5, 1.75, PX + 0.08, '3.000 COP', {fondo: 0xb52f34, tinta: 0xffffff});
  aviso('der', 4.14, 5.01, 0.97, 1.15, PX + 0.08, 'BEER HAPPY', {fondo: 0x23292a, tinta: 0xd8e0d0});

  // ---------- Quiebra-Canto recessed entrance ----------
  caja(XU - 0.05, PX, 3.55, 3.7, ZT - 0.05, ZQ, 'liso', 0x1a191c);
  caja(XU - 0.05, W - 0.1, 0, 0.08, ZT - 0.05, ZQ, 'concreto', 0x5a5552);
  caja(PX - 0.06, W - 0.1, 0, F0 + 0.05, ZT - 0.08, ZT + 0.08, 'metal', 0x17161a);
  caja(PX - 0.06, W - 0.1, 0, F0 + 0.05, ZQ - 0.14, ZQ, 'metal', 0x17161a);
  pano('der', ZT, ZQ, 0.08, 3.55, XU + 0.01, 'liso', 0x1c2440);
  ventana('der', 11.0, 12.2, 0.08, 2.4, XU + 0.02, {vidrio: 0x17191d, marco: 0x5a2a20, nx: 2, ny: 1});
  {
    const m = (c, ...q) => cuad(...q.map(([z, y]) => [XU + 0.03, y, z]), 'liso', c);
    m(0x2f7f8f, [9.0, 1.2], [9.5, 1.2], [9.6, 3.3], [8.95, 3.3]);
    m(0xa93a2a, [9.5, 2.6], [10.1, 2.7], [10.0, 3.4], [9.45, 3.4]);
    m(0x2d5f9c, [9.7, 0.9], [10.8, 0.9], [10.6, 2.1], [9.9, 2.1]);
    m(0xc98b5c, [10.05, 2.1], [10.45, 2.1], [10.5, 2.75], [10.0, 2.75]);
    m(0x16120f, [9.95, 2.7], [10.55, 2.7], [10.45, 3.0], [10.05, 3.0]);
    m(0xb5642c, [9.5, 1.1], [10.3, 1.0], [10.4, 1.6], [9.6, 1.7]);
    m(0xd9a441, [10.3, 1.35], [10.95, 1.9], [10.9, 2.0], [10.25, 1.5]);
    m(0xc7452e, [11.0, 2.6], [11.6, 2.55], [11.6, 3.3], [11.0, 3.3]);
    m(0xd9a441, [11.65, 2.6], [12.2, 2.6], [12.2, 3.2], [11.65, 3.3]);
  }
  pano('fondo', XU, PX - 0.06, 0.08, 3.55, ZT + 0.01, 'liso', 0x1a1f3d);
  aviso('fondo', 9.75, 11.2, 2.3, 2.7, ZT + 0.03, 'I LUV', {fondo: 0x1a1f3d, tinta: 0x67a97b});
  aviso('fondo', 9.75, 11.2, 1.9, 2.28, ZT + 0.03, 'QUIEBRA CANTO', {fondo: 0x1a1f3d, tinta: 0x67a97b});
  // neon cactus sign
  aviso('der', 10.55, 11.45, 3.36, 3.6, SX, 'QUIEBRA', {fondo: NEGRO, tinta: 0xb9c4bd});
  aviso('der', 10.55, 11.45, 3.1, 3.34, SX, 'CANTO', {fondo: NEGRO, tinta: 0xb9c4bd});
  aviso('der', 10.5, 11.3, 3.62, 3.74, SX, 'WELCOME', {fondo: NEGRO, tinta: 0xb9c4bd});
  linea(SX, 10.3, 3.05, 10.3, 3.72, 0.09, 0xaebbb2);
  linea(SX, 10.12, 3.3, 10.3, 3.3, 0.06, 0xaebbb2);
  linea(SX, 10.12, 3.28, 10.12, 3.52, 0.06, 0xaebbb2);
  linea(SX, 10.3, 3.4, 10.46, 3.4, 0.06, 0xaebbb2);
  linea(SX, 10.46, 3.38, 10.46, 3.58, 0.06, 0xaebbb2);
  // planters with spiky leaves
  for (const [a, b] of [[9.0, 9.9], [10.95, 12.2]]) {
    caja(10.8, 11.4, 0, 0.75, a, b, 'liso', 0x232226);
    for (let k = 0; k < 4; k++) pano('der', a + 0.05, b - 0.05, 0.12 + k * 0.15, 0.15 + k * 0.15, 11.41, 'liso', 0x3b3a3e);
    for (let i = 0; i < 16; i++) {
      const u = (i + 0.5) / 16, z = a + 0.12 + u * (b - a - 0.24), x = 10.9 + ((i * 7) % 5) * 0.09;
      const h = 1.75 + ((i * 5) % 7) * 0.13, t = (u - 0.5) * 0.7;
      const zt = Math.max(ZT + 0.12, Math.min(ZQ - 0.16, z + t));
      cuad([x, 0.7, z - 0.03], [x, 0.7, z + 0.03], [x + 0.03, h, zt + 0.012], [x + 0.03, h, zt - 0.012], 'liso', i % 3 ? 0x5f7a45 : 0x7e955a);
    }
  }

  // ---------- Bendita restaurant: awning and glazed terrace ----------
  const ZE = D - 0.05;
  caja(XU - 0.05, W - 0.1, 0, 0.12, ZQ, ZE, 'concreto', 0x8a7a66);
  // patterned floor at the entrance
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const x = 9.7 + i * 0.45, z = 15.2 + j * 0.48;
    techo(x, x + 0.43, z, z + 0.46, 0.125, 'liso', (i + j) % 2 ? 0xb98a45 : 0xd0c6b0);
  }
  pano('der', ZQ, ZE, 0.12, 3.2, XU + 0.01, 'liso', 0x2a201c);
  for (const [a, b, n] of [[12.7, 14.9, 2], [15.1, 17.1, 2], [17.4, 20.6, 3], [20.9, 24.2, 3]]) {
    ventana('der', a, b, 0.14, 2.6, XU + 0.02, {vidrio: 0x2b2622, marco: 0x4a3125, nx: n, ny: 1});
  }
  // awning
  const TY = 3.35, TB = 2.78, TX = W - 0.02;
  cuad([XU, TY, ZQ], [XU, TY, ZE], [TX, TB, ZE], [TX, TB, ZQ], 'liso', TOLDO);
  for (const z of [ZQ, ZE]) cuad([XU, TY, z], [TX, TB, z], [TX, TB - 0.1, z], [XU, TB - 0.1, z], 'liso', 0x5d5b5d);
  caja(TX - 0.05, TX, TB - 0.12, TB, ZQ, ZE, 'metal', 0x5b4a40);
  for (let i = 1; i < 7; i++) {
    const z = ZQ + i * (ZE - ZQ) / 7;
    cuad([XU, TY + 0.012, z - 0.025], [XU, TY + 0.012, z + 0.025], [TX, TB + 0.012, z + 0.025], [TX, TB + 0.012, z - 0.025], 'liso', 0x4b4a4d);
  }
  for (const z of [ZQ + 0.06, 15.0, 17.25, 20.8, ZE - 0.06]) caja(PX - 0.06, PX + 0.02, 0, TB, z - 0.04, z + 0.04, 'metal', 0x4a342b);
  caja(PX - 0.06, PX + 0.02, 2.5, 2.58, 13.0, 17.25, 'metal', 0x4a342b);
  caja(PX + 0.02, PX + 0.12, 2.2, 3.05, 17.2, 17.3, 'metal', 0x5a392c);
  // glass screens with white kitchen drawings
  const pant = [[12.5, 14.95, 3], [17.32, 24.38, 6]];
  const GX = PX + 0.012;
  const icono = (t, z, y) => {
    const c = 0xd9dcda;
    if (t === 0) { // pot
      pano('der', z - 0.09, z + 0.09, y - 0.07, y + 0.05, GX, 'liso', c);
      pano('der', z - 0.13, z + 0.13, y + 0.065, y + 0.085, GX, 'liso', c);
    } else if (t === 1) { // spoon and fork
      linea(GX, z - 0.05, y - 0.14, z - 0.05, y + 0.06, 0.02, c);
      pano('der', z - 0.08, z - 0.02, y + 0.05, y + 0.14, GX, 'liso', c);
      linea(GX, z + 0.06, y - 0.14, z + 0.06, y + 0.14, 0.025, c);
    } else if (t === 2) { // fish
      cuad([GX, y, z - 0.12], [GX, y + 0.06, z - 0.02], [GX, y, z + 0.08], [GX, y - 0.06, z - 0.02], 'liso', c);
      cuad([GX, y, z + 0.06], [GX, y + 0.06, z + 0.14], [GX, y, z + 0.11], [GX, y - 0.06, z + 0.14], 'liso', c);
    } else if (t === 3) { // avocado
      disco('der', z, y, 0.08, GX, c);
    } else { // corn cob
      linea(GX, z - 0.09, y + 0.09, z + 0.08, y - 0.07, 0.08, c);
    }
  };
  for (const [a, b, n] of pant) {
    caja(PX - 0.1, PX + 0.05, 0, 0.3, a, b, 'concreto', 0x6d655d);
    caja(PX - 0.03, PX, 0.3, 2.3, a, b, 'vidrio', 0x353b3a);
    for (let i = 0; i <= n; i++) {
      const z = a + 0.02 + i * (b - a - 0.04) / n;
      caja(PX - 0.04, PX + 0.03, 0.3, 2.35, z - 0.02, z + 0.02, 'metal', 0x8a8d8e);
    }
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) for (let r = 0; r < 5; r++) {
      if (r === 2) continue;
      for (let k = 0; k < 3; k++) icono((i * 2 + r * 3 + k) % 5, a + i * w + w * (k + 0.5) / 3, 0.58 + r * 0.35);
      pano('der', a + i * w + 0.08, a + (i + 1) * w - 0.08, 0.39 + r * 0.35, 0.4 + r * 0.35, GX, 'liso', 0xb9bdbb);
    }
  }
  const ciud = [[12.58, 13.05, 'CALI'], [17.45, 18.4, 'BOGOTA'], [19.8, 20.75, 'PAISA'], [22.1, 23.1, 'CARTAGENA']];
  for (const [a, b, t] of ciud) aviso('der', a, b, 1.18, 1.4, GX + 0.005, t, {fondo: 0x353b3a, tinta: 0xe8eae8});
  // Bendita menu board
  caja(PX, PX + 0.1, 0.12, 2.48, 13.15, 14.7, 'liso', 0xd3bfa6);
  const BX = PX + 0.11;
  aviso('der', 13.3, 14.55, 2.14, 2.43, BX, 'Bendita', {fondo: 0xd3bfa6, tinta: 0x7a2a22});
  ['Bandeja Paisa', 'Frijolada', 'Mini paisa $14.900', 'Ajiaco', 'Mondongo', 'Entero', 'Bandeja', 'Carne', 'Churrasco', 'Sopa'].forEach((t, i) => {
    const y = 1.95 - i * 0.18;
    aviso('der', 13.22, 13.4 + t.length * 0.065, y, y + 0.14, BX, t, {fondo: 0xd3bfa6, tinta: i === 2 ? 0xc77a2c : 0x3a2a22});
  });

  // ---------- party walls ----------
  pano('izq', ZU, D - 0.05, 0, 0.5, -0 + 0.0, 'concreto', 0x6d7078);
  ventana('fondo', 2.0, 3.4, 4.3, 5.2, D - 0.05, {vidrio: 0x39424a, marco: 0x55585c, saliente: 0.04, nx: 2, ny: 1});
  ventana('fondo', 6.0, 7.4, 4.3, 5.2, D - 0.05, {vidrio: 0x39424a, marco: 0x55585c, saliente: 0.04, nx: 2, ny: 1});
}
