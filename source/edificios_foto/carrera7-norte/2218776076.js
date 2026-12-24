export const medidas = { ancho: 12.4, fondo: 10.3, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c5a44, LAD2 = 0x874b3a, NEGRO = 0x24252a, MARCO = 0x2b3230;
  const CORTINA = 0xc6cbc8, OSCURO = 0x39443f, VERDE = 0x5b948a, GRIS = 0x98989a, ZOCALO = 0xa9adb5;
  const H = 8.4, T = 0.4, P = 0.3, ZB = 10.2;

  // box attached to the front or left face, d = depth into the building
  const bx = (cara, a0, a1, y0, y1, d0, d1, m, c) => {
    if (a1 - a0 < 0.005 || y1 - y0 < 0.005) return;
    if (cara === 'frente') caja(a0, a1, y0, y1, d0, d1, m, c);
    else caja(d0, d1, y0, y1, a0, a1, m, c);
  };
  // brick wall band with real openings [a0, a1, y0, y1]
  const banda = (cara, A0, A1, y0, y1, huecos) => {
    let a = A0;
    for (const h of huecos) {
      bx(cara, a, h[0], y0, y1, 0, T, 'ladrillo', LAD);
      bx(cara, h[0], h[1], y0, h[2], 0, T, 'ladrillo', LAD);
      bx(cara, h[0], h[1], h[3], y1, 0, T, 'ladrillo', LAD);
      a = h[1];
    }
    bx(cara, a, A1, y0, y1, 0, T, 'ladrillo', LAD);
  };
  // staggered security grille in front of the glass
  const reja = (a0, a1, y0, y1, color) => {
    const n = Math.max(1, Math.round((a1 - a0) / 0.21)), w = (a1 - a0) / n;
    for (let i = 0; i <= n; i++) {
      const x = Math.min(a1 - 0.012, Math.max(a0 + 0.012, a0 + i * w));
      caja(x - 0.01, x + 0.01, y0, y1, P - 0.04, P, 'metal', color);
    }
    for (let i = 0; i < n; i++) {
      for (let y = y0 + (i % 2 ? 0.2 : 0.42); y < y1 - 0.06; y += 0.46) {
        caja(a0 + i * w, a0 + (i + 1) * w, y - 0.01, y + 0.01, P - 0.035, P, 'metal', color);
      }
    }
  };

  // ---------- Massing ----------
  caja(T, 12.36, 0, 8.0, T, ZB, 'ladrillo', LAD);
  techo(T, 12.36, T, ZB, 8.02, 'concreto', 0x85837e);
  // right party wall, grey render with a horizontal joint
  caja(12.36, 12.385, 0, 4.6, 0, ZB, 'concreto', 0xa3a3a5);
  caja(12.36, 12.4, 4.6, H, 0, ZB, 'concreto', GRIS);
  // parapets at right and back
  caja(12.16, 12.36, 8.0, H, T, ZB, 'concreto', GRIS);
  caja(T, 12.16, 8.0, H, ZB - 0.2, ZB, 'ladrillo', LAD);

  // ---------- Main facade ----------
  const X = [[1.3, 3.65], [5.75, 8.5], [10.05, 12.0]];
  const G = [[1.2, 3.75], [5.75, 8.6], [9.9, 12.0]];
  banda('frente', 0, 12.36, 0, 2.9, G.map(g => [g[0], g[1], 0, 2.65]));
  banda('frente', 0, 12.36, 2.9, 5.55, X.map(x => [x[0], x[1], 3.15, 5.3]));
  banda('frente', 0, 12.36, 5.55, 8.12, X.map((x, i) => [x[0], x[1], i === 0 ? 6.25 : 5.7, 7.75]));
  caja(0, 12.36, 8.12, H, 0, T, 'ladrillo', LAD2);

  // soldier courses around the openings
  X.forEach((x, i) => {
    const b = i === 0 ? 6.25 : 5.7;
    caja(x[0] - 0.1, x[1] + 0.1, b - 0.2, b, -0.012, 0.05, 'ladrillo', LAD2);
    caja(x[0] - 0.1, x[1] + 0.1, 5.3, 5.48, -0.012, 0.05, 'ladrillo', LAD2);
    caja(x[0] - 0.1, x[1] + 0.1, 2.93, 3.15, -0.012, 0.05, 'ladrillo', LAD2);
  });

  // upper windows
  for (let i = 0; i < 3; i++) {
    for (let f = 0; f < 2; f++) {
      const a0 = X[i][0], a1 = X[i][1];
      const top = f ? 7.75 : 5.3;
      let bot = f ? (i === 0 ? 6.25 : 5.7) : 3.15;
      // black steel lintel
      caja(a0, a1, top - 0.27, top, 0.06, T, 'metal', NEGRO);
      const yt = top - 0.27;
      if (i > 0) {
        ventana('frente', a0, a1, bot, bot + 0.5, P, {vidrio: VERDE, marco: MARCO, grosor: 0.05, nx: i === 1 ? 7 : 5, ny: 1});
        bot += 0.5;
      } else if (f === 0) {
        bot = 3.6;
      }
      if (i === 0) {
        const b = a0 + 0.32, c = f ? a1 - 0.62 : a1 - 0.36;
        ventana('frente', a0, b, bot, yt, P, {vidrio: 0x6f8f88, marco: MARCO, grosor: 0.05});
        ventana('frente', b, c, bot, yt, P, {vidrio: CORTINA, marco: MARCO, grosor: 0.05});
        ventana('frente', c, a1, bot, yt, P, {vidrio: f ? OSCURO : CORTINA, marco: MARCO, grosor: 0.05, nx: f ? 2 : 1});
        reja(b + 0.06, c - 0.06, bot + 0.05, yt - 0.05, 0xa4aaa8);
        reja(c + 0.06, a1 - 0.06, bot + 0.05, yt - 0.05, f ? 0xb5bbb8 : 0xa4aaa8);
      } else {
        const c = i === 1 ? a1 - 0.3 : a1;
        ventana('frente', a0, c, bot, yt, P, {vidrio: i === 2 && f === 0 ? 0x8f9896 : CORTINA, marco: MARCO, grosor: 0.05, nx: i === 2 ? 2 : 1});
        reja(a0 + 0.06, c - 0.06, bot + 0.05, yt - 0.05, i === 2 && f === 0 ? 0xdadedb : 0xa4aaa8);
        if (i === 1) ventana('frente', c, a1, bot, yt, P, {vidrio: OSCURO, marco: MARCO, grosor: 0.05});
      }
    }
  }

  // USAQUEN sign under the first-floor left window
  caja(1.28, 3.67, 3.13, 3.6, -0.05, T, 'liso', 0x2450a0);
  pano('frente', 1.28, 1.95, 3.13, 3.6, -0.06, 'liso', 0xc3cbce);
  // round teal logo
  const cx = 1.61, cy = 3.41, r = 0.12;
  for (let k = 0; k < 8; k++) {
    const t0 = k * Math.PI / 4, t1 = (k + 1) * Math.PI / 4, tm = (t0 + t1) / 2;
    cuad([cx, cy, -0.068], [cx + r * Math.cos(t0), cy + r * Math.sin(t0), -0.068],
      [cx + r * Math.cos(tm), cy + r * Math.sin(tm), -0.068],
      [cx + r * Math.cos(t1), cy + r * Math.sin(t1), -0.068], 'liso', 0x168b9b);
  }
  pano('frente', 1.44, 1.78, 3.19, 3.24, -0.068, 'liso', 0x3b7f8c);
  pano('frente', 1.95, 3.4, 3.47, 3.6, -0.06, 'liso', 0x2389a8);
  aviso('frente', 2.55, 3.64, 3.15, 3.42, -0.062, 'USAQUEN', {fondo: 0x2450a0, tinta: 0xffffff});
  pano('frente', 3.44, 3.6, 3.43, 3.58, -0.065, 'liso', 0xe2e6e8);

  // ground floor shopfronts
  G.forEach((g, i) => {
    const a0 = g[0], a1 = g[1];
    caja(a0, a1, 2.4, 2.65, 0.04, T, 'metal', NEGRO);
    caja(a0, a1, 0, 0.92, 0.08, T, 'liso', ZOCALO);
    const op = {vidrio: 0x59646a, marco: 0x5c554b, grosor: 0.06};
    if (i === 2) {
      ventana('frente', a0, a1, 0.92, 2.4, 0.26, {...op, nx: 2});
    } else {
      const l = i === 0 ? a0 + 0.25 : a0, d = a1 - 0.35;
      if (i === 0) ventana('frente', a0, l, 0.92, 2.4, 0.26, op);
      ventana('frente', l, d, 0.92, 2.4, 0.26, op);
      ventana('frente', d, a1, 0.92, 2.4, 0.26, op);
    }
  });

  // vertical gardens on the brick piers
  const hojas = [0x4c5a2c, 0x6b6a35, 0x39431f, 0x7a5a3a, 0x59703a, 0x5a3b30];
  [[0.02, 1.2, 0.85, 2.4], [3.82, 5.7, 0.8, 2.6], [8.66, 9.84, 0.75, 2.6], [12.03, 12.36, 0.7, 2.6]].forEach((v, q) => {
    caja(v[0], v[1], v[2], v[3], -0.1, 0.05, 'liso', 0x2a251f);
    const nx = Math.max(2, Math.round((v[1] - v[0]) / 0.17)), ny = 8;
    rejilla(v[0], v[1], v[2], v[3], nx, ny, (a0, a1, y0, y1, i, j) => {
      const s = (i * 7 + j * 11 + q * 5 + i * j * 3) % 13;
      if (s === 4) return;
      const h = (y1 - y0) * (0.5 + (s % 4) * 0.12);
      caja(a0 + 0.008, a1 - 0.008, y0 + 0.01, y0 + h, -0.13 - (s % 5) * 0.022, -0.08, 'liso', hojas[s % 6]);
    }, {margenX: 0, margenY: 0});
  });

  // facade fittings: conduit, plaque, street plate, camera arm
  caja(0.93, 0.98, 2.4, 7.55, -0.05, 0.02, 'metal', 0x39363a);
  caja(1.02, 1.95, 5.5, 6.02, -0.03, 0.02, 'liso', 0xbd8b7c);
  caja(0.3, 0.86, 3.6, 3.84, -0.04, 0.02, 'liso', 0x4d7a70);
  caja(0.05, 0.8, 3.98, 4.03, -0.2, -0.14, 'metal', 0xd8d8d6);
  caja(0.4, 0.46, 3.95, 4.05, -0.18, 0.02, 'metal', 0xd8d8d6);
  caja(0.62, 0.86, 4.0, 4.14, -0.34, -0.12, 'liso', 0xe6e6e4);
  caja(0.7, 0.84, 3.86, 4.0, -0.3, -0.16, 'liso', 0x26282c);

  // ---------- Left facade ----------
  const Z = [[1.1, 2.5], [3.4, 4.3], [5.05, 5.95], [6.7, 7.6], [8.35, 9.25]];
  banda('izq', T, ZB, 0, 2.9, [[1.3, 9.4, 0, 2.65]]);
  banda('izq', T, ZB, 2.9, 5.55, Z.map(z => [z[0], z[1], 3.15, 5.3]));
  banda('izq', T, ZB, 5.55, 8.12, Z.map(z => [z[0], z[1], 5.7, 7.75]));
  caja(0, T, 8.12, H, T, ZB, 'ladrillo', LAD2);
  Z.forEach((z, i) => {
    [[3.15, 5.3], [5.7, 7.75]].forEach(y => {
      caja(0.06, T, y[1] - 0.27, y[1], z[0], z[1], 'metal', NEGRO);
      ventana('izq', z[0], z[1], y[0], y[0] + 0.5, P, {vidrio: VERDE, marco: MARCO, grosor: 0.05, nx: i === 0 ? 4 : 2});
      ventana('izq', z[0], z[1], y[0] + 0.5, y[1] - 0.27, P, {vidrio: i === 0 ? 0x66736f : 0x9da5a2, marco: MARCO, grosor: 0.05, nx: i === 0 ? 4 : 3, ny: 3});
    });
  });
  // ground floor: steel beam, low wall, glazing and side door
  caja(0.04, T, 2.38, 2.65, 1.3, 9.4, 'metal', NEGRO);
  caja(0.1, T, 0, 0.92, 1.3, 5.0, 'liso', ZOCALO);
  caja(0.1, T, 0, 0.92, 6.2, 9.4, 'liso', ZOCALO);
  ventana('izq', 1.3, 5.0, 0.92, 2.38, P, {vidrio: 0x59646a, marco: 0x5c554b, nx: 3});
  ventana('izq', 5.0, 6.2, 0, 2.38, P, {vidrio: 0x465056, marco: 0x3a3733, nx: 2});
  ventana('izq', 6.2, 9.4, 0.92, 2.38, P, {vidrio: 0x59646a, marco: 0x5c554b, nx: 3});
  caja(0.02, 0.09, 2.4, 7.7, 2.9, 2.96, 'metal', 0x39363a);

  // ---------- Back (inferred) ----------
  [[1.4, 3.4], [5.4, 7.4], [9.2, 11.2]].forEach(x => {
    ventana('fondo', x[0], x[1], 3.6, 5.1, ZB, {vidrio: 0x8d9795, marco: MARCO, nx: 3, ny: 2});
    ventana('fondo', x[0], x[1], 6.1, 7.55, ZB, {vidrio: 0x8d9795, marco: MARCO, nx: 3, ny: 2});
  });
  ventana('fondo', 1.4, 2.4, 0, 2.2, ZB, {vidrio: 0x465056, marco: 0x3a3733});
  ventana('fondo', 5.4, 7.4, 1.1, 2.3, ZB, {vidrio: 0x6d7776, marco: MARCO, nx: 3});
}
