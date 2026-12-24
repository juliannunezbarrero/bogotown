export const medidas = { ancho: 52.1, fondo: 24.5, alto: 27.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xb9a992, PIEDRA2 = 0xa89882, GRIS = 0xb5afa5, JUNTA = 0x9b8d79;
  const VID = 0x86aeb0, VIDOSC = 0x2c3a3c, ALU = 0xc3c7cc, BARRA = 0x6f757b, OSC = 0x25272a;
  const MARRON = 0x49342f, BLANCO = 0xe4e2dc;
  const yb = 5.0, h = 3.65, yt = yb + 5 * h; // 23.25
  const yTop = 25;
  // folded line of the glass facade
  const P = [[5.5, 0.15], [18, 0.15], [26, 2.3], [50.3, 2.3]];

  // ---------- MAIN MASSES ----------
  caja(5.1, 52.1, 4.1, 24.4, 2.35, 24.5, 'concreto', PIEDRA);
  caja(5.1, 19, 0, 4.1, 3, 24.5, 'concreto', PIEDRA2);
  caja(19, 41, 0, 4.1, 6.5, 24.5, 'concreto', PIEDRA2);
  caja(41, 49.4, 0, 4.1, 12, 24.5, 'liso', 0x3a3835);
  caja(49.4, 52.1, 0, 4.1, 2.35, 24.5, 'concreto', PIEDRA);
  // left stone body and front pylon
  caja(0, 5.1, 0, 24.4, 4, 24.5, 'concreto', PIEDRA);
  caja(2.9, 5.1, 0, 25.4, 1.2, 4.4, 'concreto', GRIS);
  caja(0.9, 2.9, 0, 23.8, 3, 4, 'concreto', GRIS);
  caja(0, 0.9, 0, 23.8, 3.6, 4, 'concreto', PIEDRA2);
  // louvred slot between pylon and glass
  caja(5.1, 5.5, 4.1, yt, 1.0, 2.4, 'metal', 0x4a4e52);
  for (let i = 0; i < 45; i++) {
    const y = 5.1 + i * 0.4;
    pano('frente', 5.12, 5.48, y, y + 0.14, 0.98, 'metal', 0x7d8286);
  }
  // stone courses
  for (let i = 1; i < 34; i++) {
    const y = i * 0.74;
    pano('frente', 2.92, 5.08, y, y + 0.025, 1.185, 'liso', 0x918b82);
    if (y < 24.3) {
      pano('frente', 50.32, 52.08, y, y + 0.025, 2.335, 'liso', JUNTA);
      pano('der', 2.4, 24.4, y, y + 0.025, 52.09, 'liso', JUNTA);
    }
  }

  // ---------- FOLDED GLASS FACADE ----------
  function tira(y0, y1, d, mat, color) {
    for (let i = 0; i < 3; i++) {
      const a = P[i], b = P[i + 1];
      const za = a[1] - d, zb = b[1] - d;
      if (i === 1) cuad([a[0], y0, za], [b[0], y0, zb], [b[0], y1, zb], [a[0], y1, za], mat, color);
      else pano('frente', a[0], b[0], y0, y1, za, mat, color);
      if (d > 0.04) {
        cuad([a[0], y1, za], [b[0], y1, zb], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, color);
        cuad([a[0], y0, za], [b[0], y0, zb], [b[0], y0, b[1]], [a[0], y0, a[1]], mat, color);
      }
    }
    if (d > 0.04) {
      // right end cap and return round the left corner
      cuad([50.3, y0, 2.3 - d], [50.3, y0, 2.36], [50.3, y1, 2.36], [50.3, y1, 2.3 - d], mat, color);
      caja(5.5 - Math.min(d, 0.3), 5.5, y0, y1, 0.15 - d, 1.0, mat, color);
    }
  }
  for (let f = 0; f < 5; f++) tira(yb + f * h, yb + (f + 1) * h, 0, 'vidrio', VID);
  pano('izq', 0.15, 1.0, yb, yt, 5.5, 'vidrio', VID);
  // vertical glass joints
  const mods = [7, 5, 13];
  for (let i = 0; i < 3; i++) {
    const a = P[i], b = P[i + 1], n = mods[i];
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      const x = Math.min(a[0] + (b[0] - a[0]) * t, 50.26);
      const z = a[1] + (b[1] - a[1]) * t - 0.025;
      pano('frente', x, x + 0.035, yb, yt, z, 'liso', 0x567577);
    }
  }
  // horizontal aluminium bands and bars
  tira(4.1, yb, 0.2, 'metal', ALU);
  for (let f = 0; f < 5; f++) {
    const y = yb + f * h;
    if (f > 0) {
      tira(y - 0.17, y + 0.17, 0.3, 'metal', ALU);
      tira(y - 0.02, y + 0.03, 0.32, 'metal', 0x8d9298);
    }
    tira(y + 0.68, y + 0.77, 0.22, 'metal', BARRA);
    tira(y + 1.03, y + 1.12, 0.22, 'metal', BARRA);
    tira(y + h - 0.88, y + h - 0.78, 0.22, 'metal', BARRA);
  }
  // joints in the lower fascia
  for (let x = 7.5; x < 18; x += 2.5) pano('frente', x, x + 0.03, 4.12, 4.98, -0.065, 'liso', 0x8b8f94);
  for (let x = 28.5; x < 50; x += 2.5) pano('frente', x, x + 0.03, 4.12, 4.98, 2.085, 'liso', 0x8b8f94);
  // some top-hung vents left open
  const vents = [[8.5, 1], [12.3, 2], [15.8, 2], [30.5, 1], [33.4, 1], [45.5, 0], [9.8, 3], [38.5, 2]];
  for (const v of vents) {
    const z = v[0] < 18 ? 0.1 : 2.25, y = yb + v[1] * h;
    pano('frente', v[0], v[0] + 1.3, y + 0.79, y + 1.02, z, 'liso', OSC);
  }
  // soffit
  const ys = 4.09;
  for (let i = 0; i < 3; i++) {
    const a = P[i], b = P[i + 1];
    cuad([a[0], ys, a[1] - 0.2], [b[0], ys, b[1] - 0.2], [b[0], ys, 3], [a[0], ys, 3], 'liso', 0xcfcac0);
  }
  cuad([19, ys, 2.9], [49.4, ys, 2.9], [49.4, ys, 6.5], [19, ys, 6.5], 'liso', 0xcfcac0);
  cuad([41, ys, 6.5], [49.4, ys, 6.5], [49.4, ys, 12], [41, ys, 12], 'liso', 0x77736c);

  // ---------- STONE CROWN ----------
  const C = [[5.1, 0], [13, 0], [52.1, 2.2]];
  for (let i = 0; i < 2; i++) {
    const a = C[i], b = C[i + 1];
    cuad([a[0], yt, a[1]], [b[0], yt, b[1]], [b[0], yTop, b[1]], [a[0], yTop, a[1]], 'concreto', PIEDRA);
    cuad([a[0], yt, a[1]], [b[0], yt, b[1]], [b[0], yt, 2.4], [a[0], yt, 2.4], 'concreto', PIEDRA2);
    cuad([a[0], yTop, a[1]], [b[0], yTop, b[1]], [b[0], yTop, 2.7], [a[0], yTop, 2.7], 'concreto', PIEDRA2);
    for (const yy of [yt + 0.58, yt + 1.16])
      cuad([a[0], yy, a[1] - 0.012], [b[0], yy, b[1] - 0.012], [b[0], yy + 0.025, b[1] - 0.012], [a[0], yy + 0.025, a[1] - 0.012], 'liso', JUNTA);
  }
  cuad([5.1, yt, 0], [5.1, yt, 2.4], [5.1, yTop, 2.4], [5.1, yTop, 0], 'concreto', PIEDRA);
  cuad([52.1, yt, 2.2], [52.1, yt, 2.4], [52.1, yTop, 2.4], [52.1, yTop, 2.2], 'concreto', PIEDRA);
  aviso('frente', 5.8, 12.4, yt + 0.25, yTop - 0.2, -0.03, 'YANBAL', {fondo: PIEDRA, tinta: 0xc5402f});

  // ---------- ROOF ----------
  caja(5.1, 52.1, 24.4, yTop, 2.35, 2.7, 'concreto', PIEDRA);
  caja(51.8, 52.1, 24.4, yTop, 2.7, 24.5, 'concreto', PIEDRA);
  caja(0, 52.1, 24.4, yTop, 24.2, 24.5, 'concreto', PIEDRA);
  caja(0, 0.3, 24.4, yTop, 4, 24.2, 'concreto', PIEDRA);
  caja(0.3, 2.9, 24.4, yTop, 4, 4.3, 'concreto', PIEDRA);
  techo(0.3, 51.8, 4.4, 24.2, 24.42, 'concreto', 0x9c968c);
  baranda('frente', 5.2, 51.9, yTop, 2.55, {alto: 1, vidrio: 0xa9c4c6, color: 0x8f959a});
  baranda('izq', 4.2, 24.3, yTop, 0.15, {alto: 1, vidrio: 0xa9c4c6, color: 0x8f959a});
  caja(20, 32, 24.4, 27.2, 13, 20, 'liso', 0xb8b3a8);
  ventana('frente', 21, 31, 24.9, 26.6, 13, {vidrio: VID, marco: BARRA, nx: 6});
  caja(38, 42, 24.4, 26, 15, 18, 'metal', 0x9da1a4);
  caja(44, 47, 24.4, 25.8, 15, 18, 'metal', 0x9da1a4);

  // ---------- GLASS STRIP LEFT OF THE PYLON ----------
  for (let f = 0; f < 5; f++) {
    const y = yb + f * h;
    ventana('frente', 0.95, 2.88, y + 0.15, y + h - 0.15, 3, {vidrio: VID, marco: BARRA, grosor: 0.05, nx: 2});
    caja(0.9, 2.9, y - 0.15, y + 0.15, 2.82, 3, 'metal', ALU);
    caja(0.9, 2.9, y + 0.7, y + 0.78, 2.86, 3, 'metal', BARRA);
    caja(0.9, 2.9, y + h - 0.88, y + h - 0.8, 2.86, 3, 'metal', BARRA);
    pano('izq', 3.02, 3.58, y + 0.15, y + h - 0.15, 0.88, 'vidrio', VID);
  }

  // ---------- LEFT SIDE FACADE: stone with ribbon windows ----------
  for (let f = 0; f < 5; f++) {
    const y = yb + f * h;
    ventana('izq', 7.4, 24.2, y + 0.95, y + 2.95, 0, {vidrio: VID, marco: 0x5d6468, grosor: 0.06, saliente: 0.0, nx: 11});
    pano('izq', 7.46, 24.14, y + 1.32, y + 1.38, -0.0, 'metal', BARRA);
    for (const d of [0.05, 0.5, 3.35])
      pano('izq', 4.02, 24.48, y + d, y + d + 0.025, 0, 'liso', JUNTA);
  }
  rejilla(8, 23.8, 1.0, 3.6, 4, 1, (a0, a1, y0, y1, i) => {
    if (i === 1) {
      ventana('izq', a0 + 0.5, a1 - 0.5, 0.05, 3.2, 0, {vidrio: VIDOSC, marco: OSC, saliente: 0, nx: 2});
    } else {
      ventana('izq', a0 + 0.2, a1 - 0.2, y0, y1, 0, {vidrio: VID, marco: 0x5d6468, saliente: 0, nx: 3});
    }
  });

  // ---------- BROWN RESTAURANT VOLUME (left ground floor) ----------
  caja(0, 5.0, 0, 4.75, 0, 4, 'liso', MARRON);
  caja(0, 5.05, 4.72, 4.85, -0.06, 4, 'metal', 0x35292a);
  caja(0, 5.0, 0, 0.35, -0.12, 0, 'concreto', 0x4b4b4d);
  ventana('frente', 0.25, 3.3, 0.35, 3.5, 0, {vidrio: VIDOSC, marco: OSC, grosor: 0.12, nx: 7, ny: 7});
  pano('frente', 3.45, 5.0, 2.0, 2.03, -0.012, 'liso', 0x2c1f1d);
  pano('frente', 3.45, 3.48, 0.35, 3.6, -0.012, 'liso', 0x2c1f1d);
  pano('frente', 0, 5.0, 3.6, 3.63, -0.012, 'liso', 0x2c1f1d);
  aviso('frente', 0.3, 2.2, 3.75, 4.55, -0.02, 'GI BBQ', {fondo: MARRON, tinta: 0x1b1718});
  caja(4.1, 4.35, 2.75, 3.55, -0.22, 0, 'metal', 0x1d1d1f);
  ventana('izq', 0.6, 3.4, 0.5, 3.4, 0, {vidrio: VIDOSC, marco: OSC, saliente: 0, nx: 5, ny: 5});

  // ---------- LA TAQUERIA ----------
  caja(5.1, 18.6, 0, 0.25, 0.2, 3, 'concreto', 0xb5aa94);
  ventana('frente', 5.3, 8.5, 0.25, 3.6, 3, {vidrio: VIDOSC, marco: OSC, nx: 4});
  caja(8.6, 17.4, 0.25, 3.45, 0.6, 3, 'liso', BLANCO);
  for (let i = 0; i < 6; i++) pano('frente', 8.65, 17.35, 0.42 + i * 0.17, 0.44 + i * 0.17, 0.585, 'liso', 0x8f8b80);
  for (let i = 1; i < 7; i++) {
    const x = 8.6 + i * 8.8 / 7;
    pano('frente', x, x + 0.03, 0.28, 1.4, 0.58, 'liso', 0x8f8b80);
  }
  ventana('frente', 8.7, 17.3, 1.42, 2.6, 0.6, {vidrio: VIDOSC, marco: 0x5a5a58, grosor: 0.05, nx: 5});
  ventana('frente', 8.6, 17.4, 2.66, 3.42, 0.6, {vidrio: 0x3b3f40, marco: BLANCO, grosor: 0.13, saliente: 0.1});
  ventana('izq', 0.7, 2.9, 1.42, 3.3, 8.6, {vidrio: VIDOSC, marco: 0x5a5a58, nx: 2});
  aviso('frente', 10.8, 15.8, 1.3, 1.95, 0.5, 'LA TAQUERIA', {fondo: 0x3a4142, tinta: 0xffffff});
  aviso('frente', 9.2, 9.95, 1.7, 2.45, 0.5, 'TACOS', {fondo: 0x6aa5c4, tinta: 0xf2dfc0});
  caja(8.8, 17.3, 0.25, 0.55, 0.25, 0.6, 'liso', 0x67402e);
  // light canvas awning
  inclinado(5.2, 18.6, 3.4, -1.3, 4.2, -0.04, 'liso', 0xd9d7d2);
  pano('frente', 5.2, 18.6, 3.22, 3.4, -1.3, 'liso', 0xcac8c3);
  cuad([5.2, 3.4, -1.3], [5.2, 4.2, -0.04], [5.2, 4.1, -0.04], [5.2, 3.22, -1.3], 'liso', 0xcac8c3);
  cuad([18.6, 3.4, -1.3], [18.6, 4.2, -0.04], [18.6, 4.1, -0.04], [18.6, 3.22, -1.3], 'liso', 0xcac8c3);

  // ---------- LOBBY, STEPS AND PLANTER ----------
  caja(18.6, 21.2, 0, 4.1, 2.4, 6.5, 'concreto', PIEDRA);
  caja(21.2, 41, 0, 0.9, 3.9, 6.5, 'concreto', 0xb3a896);
  for (let i = 0; i < 5; i++)
    caja(21.2, 28, 0, 0.9 - i * 0.18, 3.55 - i * 0.35, 3.9 - i * 0.35, 'concreto', 0x68645f);
  caja(28, 41, 0, 0.55, 2.3, 3.9, 'concreto', 0x3d3e3f);
  ventana('frente', 21.6, 24.2, 0.9, 3.9, 6.5, {vidrio: VIDOSC, marco: BARRA, nx: 2});
  ventana('frente', 24.4, 27.4, 0.9, 3.9, 6.5, {vidrio: 0x4b6264, marco: ALU, nx: 2, ny: 2});
  ventana('frente', 27.6, 40.4, 0.9, 3.9, 6.5, {vidrio: VIDOSC, marco: BARRA, nx: 7});
  for (const x of [28.1, 34.5]) caja(x, x + 0.5, 0.5, 4.1, 3.6, 4.1, 'concreto', PIEDRA2);
  // stair handrails
  for (const x of [24.4, 27.8]) {
    for (let i = 0; i < 3; i++) {
      const z = 2.35 + i * 0.65, y = 0.18 + i * 0.32;
      caja(x, x + 0.05, 0, y + 0.95, z, z + 0.05, 'metal', 0xb4b8bb);
    }
    cuad([x, 1.08, 2.35], [x, 1.72, 3.7], [x, 1.78, 3.7], [x, 1.14, 2.35], 'metal', 0xb4b8bb);
    cuad([x, 1.72, 3.7], [x + 0.05, 1.72, 3.7], [x + 0.05, 1.14, 2.35], [x, 1.14, 2.35], 'metal', 0xb4b8bb);
  }

  // ---------- GARAGE ENTRANCE ----------
  caja(40.6, 41, 0, 4.1, 3.9, 6.5, 'concreto', PIEDRA);
  pano('der', 6.5, 12, 0, 4.1, 41.01, 'concreto', 0x7b7266);
  pano('izq', 2.4, 12, 0, 4.1, 49.39, 'concreto', PIEDRA);
  pano('frente', 42, 48.6, 0, 3.2, 11.98, 'metal', 0x1f2022);
  for (let i = 1; i < 8; i++) pano('frente', 42, 48.6, i * 0.4, i * 0.4 + 0.03, 11.96, 'metal', 0x3b3d40);
  caja(41, 49.4, 3.6, 4.1, 5.8, 6.1, 'liso', 0x8d877c);

  // ---------- RIGHT SIDE AND BACK ----------
  for (let f = 0; f < 5; f++) {
    const y = yb + f * h;
    rejilla(11, 23, y + 0.95, y + 2.85, 3, 1, (a0, a1, y0, y1) => {
      ventana('der', a0 + 0.5, a1 - 0.5, y0, y1, 52.1, {vidrio: VID, marco: 0x5d6468, saliente: 0, nx: 2});
    });
    rejilla(1, 51.1, y + 0.95, y + 2.95, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0 + 0.25, a1 - 0.25, y0, y1, 24.5, {vidrio: VID, marco: 0x5d6468, saliente: 0, nx: 6});
    });
    pano('fondo', 0.02, 52.08, y, y + 0.03, 24.5, 'liso', JUNTA);
  }
  rejilla(3, 49, 1.2, 3.3, 6, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) ventana('fondo', a0 + 2.5, a1 - 2.5, 0.05, 2.8, 24.5, {vidrio: VIDOSC, marco: OSC, saliente: 0, nx: 2});
    else ventana('fondo', a0 + 1, a1 - 1, y0, y1, 24.5, {vidrio: VID, marco: 0x5d6468, saliente: 0, nx: 4});
  });
}
