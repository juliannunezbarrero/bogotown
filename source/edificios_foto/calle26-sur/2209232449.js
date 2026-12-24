export const medidas = { ancho: 73.9, fondo: 44.9, alto: 44 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CLARO = 0xc9c4bb, GRIS = 0x716a66, OSC = 0x25262a, ROJO = 0x4b1f23;
  const VID = 0x87949a, VOSC = 0x3d4a4e, JUNTA = 0x99948c, SUELO = 0x8b8a86;
  const X0 = 0.3, X1 = 73.7, XB = 36.3, ZF = 28.2, P = 3.6;
  const Y = f => 5.1 + (f - 1) * P;

  // ---------- main volumes ----------
  caja(3.8, 73.3, 0, 4.2, 1.2, ZF, 'liso', 0x2d2223);
  caja(X0, X1, 4.2, Y(8), 0.9, ZF, 'liso', CLARO);
  caja(XB, X1, Y(8), Y(11), 0.9, ZF, 'liso', CLARO);
  // soffits
  cuad([X0, 4.19, 0], [X1, 4.19, 0], [X1, 4.19, 1.25], [X0, 4.19, 1.25], 'liso', 0x5a5654);
  cuad([X0, 4.19, 1.25], [3.9, 4.19, 1.25], [3.9, 4.19, ZF], [X0, 4.19, ZF], 'liso', 0x5a5654);
  cuad([31.5, 8.39, 0], [X1, 8.39, 0], [X1, 8.39, 0.9], [31.5, 8.39, 0.9], 'liso', 0x5a5654);

  // ---------- double-height recessed openings: [x0, x1, lower floor, nx] ----------
  const dobles = [
    [X0, 7.8, 1, 4], [14.9, 16.2, 1, 1], [27.1, 28.5, 1, 1],
    [19.2, 22, 2, 2], [39, 40.3, 2, 1], [56.1, 58, 2, 1],
    [29, 30.4, 3, 1], [48.8, 50.3, 3, 1],
    [11.5, 18.2, 4, 6],
    [24.7, 26.3, 5, 1], [39.7, 41, 5, 1], [47.5, 54.2, 5, 6], [61.2, 63, 5, 1],
    [4.5, 5.7, 6, 1],
    [39.5, 46, 8, 6], [56, 58, 8, 1],
    [49, 50.5, 9, 1]
  ];

  // ---------- window rhythm per floor (pairs start, end) ----------
  const vent = {
    1: [9,10.1, 11.3,11.9, 13.1,14.4, 17.6,19, 20.2,21, 21.5,22.3, 23,24.4, 25.4,26.4, 28.9,29.4, 29.8,30.3],
    2: [8.9,9.4, 10.6,11.8, 12.4,13.6, 16.8,18.1, 23.4,24.3, 24.8,25.7, 28.8,29.8, 30.4,30.9, 31.5,32, 32.5,33.7, 34.8,35.4, 35.9,36.5, 37,37.7,
        41.2,42.3, 43,44.1, 45.4,45.9, 47.2,47.7, 48.9,50.2, 50.8,51.3, 51.8,53.4, 53.8,54.9, 59,60.2, 60.7,61.8, 63,64, 64.6,65.9],
    3: [X0,0.5, 1,2, 2.5,3.1, 3.6,4.6, 5.8,6.9, 8,9.1, 10.3,10.9, 11.5,12.1, 13.2,14.4, 15.7,16.3, 17,17.6, 23.2,23.9, 24.4,25.8, 26.3,28,
        31.7,32.8, 33.3,33.9, 34.4,35.6, 36.6,38, 41.3,41.8, 42.3,42.9, 44,45.2, 47.1,48.3, 51.3,52.3, 52.8,54, 54.6,55.3, 59,59.8, 60.5,61.3, 62.4,63.2, 64,64.7, 65.2,65.9],
    4: [0.6,1.1, 2.1,2.6, 3.7,4.2, 5.3,6.4, 7.5,8.1, 8.6,9.7, 10.4,10.9, 19,19.7, 20.2,21, 22.2,23.7, 24.9,25.8, 27,28,
        31.7,32.3, 33,33.6, 34.7,35.2, 36.4,37.7, 39.2,39.8, 40.3,41.5, 42.6,43.2, 44,44.6, 45.6,46.9, 47.8,48.3, 51.1,51.8, 52.3,53.2, 54,55, 55.6,56.2, 57,58, 58.6,59.2, 60,61, 61.6,62.3, 63,64, 64.6,65.2],
    5: [1,2.1, 2.7,3.2, 3.8,4.3, 4.9,6, 6.5,7.6, 8.8,9.3, 9.9,10.5, 12.2,13.2, 14.4,15, 16,17.1, 19.6,21, 21.7,23.2, 27.7,28.6, 29.2,30, 30.7,31.4,
        31.9,32.9, 33.5,34.2, 35.3,36.5, 37,38.2, 42,42.5, 43.2,43.8, 44.6,45.2, 45.8,46.5, 55,55.6, 56.2,57, 57.6,58.2, 59,60, 64,64.6, 65.1,65.7],
    6: [X0,0.9, 1.9,3.2, 6.7,8, 8.5,9.7, 10.3,10.9, 12.1,13.3, 13.9,14.5, 15.6,16.2, 16.8,17.5, 18.7,20.1, 21,21.8, 22.3,23.2, 27.3,28.8, 30,31.3, 31.8,33.1, 34.3,35.5,
        37,38.2, 42,43, 43.6,44.2, 45,46.2, 55,55.7, 56.4,57.4, 58,58.6, 59.4,60.4, 63.8,64.4, 65,65.7],
    7: [X0,0.7, 1.4,2, 2.5,3.2, 7,7.5, 8.6,9.2, 10.3,11.4, 12.6,13.2, 13.8,15, 16.2,17.4, 18.4,19.1, 20.4,21, 21.5,22.1, 23.4,24.8, 25.2,26, 27,28.4, 29.4,30.2, 31.3,32, 33,33.8, 34.8,35.5,
        36.8,37.9, 38.6,39.2, 40.3,41.4, 42.2,43.3, 44,44.6, 45.3,46.4, 47.4,48, 48.8,49.6, 50.4,51.5, 52.3,52.9, 53.6,54.7, 55.5,56.1, 57,57.8, 58.7,59.3, 60,61, 61.8,62.4, 63.1,64, 64.8,65.5],
    8: [37,38.3, 38.7,39.2, 46.6,47.6, 48.2,48.8, 49.6,50.7, 51.5,52.1, 52.9,53.9, 54.5,55.1, 59,59.7, 60.3,61.3, 62,62.6, 63.4,64.3, 65,65.6],
    9: [36.9,38, 47,47.7, 51.3,52.3, 52.9,53.5, 54.3,55.2, 58.6,59.5, 60.2,60.8, 61.5,62.5, 63.3,63.9, 64.7,65.6],
    10: [36.8,37.8, 38.9,40, 41,41.8, 42.6,43.7, 44.4,45, 45.8,46.9, 47.5,48.1, 51.4,52.4, 53,53.6, 54.4,55.4, 56.2,56.8, 57.6,58.6, 59.4,60, 60.8,61.7, 62.5,63.1, 63.9,64.5, 65.1,65.8]
  };
  // the large square window covers part of floor 5: remove the hidden rhythm there
  vent[5] = vent[5].filter((v, i) => { const a = vent[5][i - i % 2]; return !(a > 11.4 && a < 18.2); });

  const gris = {
    1: [8.2,9, 16.2,17.6, 26.4,27.1, 30.3,31.5],
    2: [9.4,10.6, 16.2,16.8, 32,32.5, 36.5,37, 50.2,50.8, 58,59],
    3: [0.5,1, 3.1,3.6, 12.1,13.2, 16.3,17, 22,23.2, 30.4,31.7, 38,39, 42.9,44, 50.3,51.3, 63.2,64],
    4: [4.2,5.3, 8.1,8.6, 18.2,19, 35.2,36.4, 41.5,42.6, 50.3,51.1, 56.2,57],
    5: [2.1,2.7, 21,21.7, 30,30.7, 32.9,33.5, 43.8,44.6, 46.5,47.5, 63,64],
    6: [3.2,4.5, 9.7,10.3, 17.5,18.7, 26.3,27.3, 41,42, 46.2,47.5, 57.4,58],
    7: [2,2.5, 13.2,13.8, 22.1,23.4, 30.2,31.3, 39.2,40.3, 48,48.8, 56.1,57, 62.4,63.1],
    8: [38.3,38.7, 47.6,48.2, 53.9,54.5, 58,59, 62.6,63.4],
    9: [38,39.5, 46,47, 50.5,51.3, 53.5,54.3, 60.8,61.5],
    10: [37.8,38.9, 45,45.8, 50.5,51.4, 56.8,57.6, 63.1,63.9]
  };

  // solid cladding between openings
  const relleno = (a, b, y0, y1, huecos) => {
    const h = huecos.slice().sort((m, n) => m[0] - n[0]);
    let x = a;
    for (const q of h) {
      if (q[1] <= a || q[0] >= b) continue;
      if (q[0] - x > 0.02) caja(x, q[0], y0, y1, 0, 0.9, 'liso', CLARO);
      x = Math.max(x, q[1]);
    }
    if (b - x > 0.02) caja(x, b, y0, y1, 0, 0.9, 'liso', CLARO);
  };

  for (let f = 1; f <= 10; f++) {
    const a = f >= 8 ? XB : X0, b = f === 1 ? 31.5 : X1;
    const h = dobles.filter(d => d[2] === f || d[2] + 1 === f).map(d => [d[0], d[1]]);
    const v = vent[f];
    for (let i = 0; i < v.length; i += 2) {
      h.push([v[i], v[i + 1]]);
      pano('frente', v[i], v[i + 1], Y(f) + 0.3, Y(f) + 3.3, 0.3, 'vidrio', VID);
      // dark jamb
      pano('frente', v[i + 1] - 0.07, v[i + 1], Y(f) + 0.3, Y(f) + 3.3, 0.27, 'metal', OSC);
    }
    relleno(a, b, Y(f) + 0.3, Y(f) + 3.3, h);
    const g = gris[f];
    for (let i = 0; i < g.length; i += 2)
      caja(g[i], g[i + 1], Y(f) - 0.28, Y(f) + 3.32, -0.03, 0.1, 'liso', GRIS);
  }
  // horizontal bands on the floor lines
  relleno(X0, 31.5, 4.2, 5.4, []);
  for (let l = 2; l <= 11; l++) {
    relleno(l >= 9 ? XB : X0, X1, Y(l) - 0.3, Y(l) + 0.3,
      dobles.filter(d => d[2] + 1 === l).map(d => [d[0], d[1]]));
  }
  // dark accents in the lower band
  for (const q of [[1.2, 2.2], [3.9, 4.5], [6.2, 7.3]])
    caja(q[0], q[1], 4.22, 5.38, -0.03, 0.1, 'liso', GRIS);

  // glass, reveals and mullions of the double-height openings
  for (const d of dobles) {
    const a = d[0], b = d[1], y0 = Y(d[2]) + 0.3, y1 = Y(d[2] + 1) + 3.3, n = d[3];
    pano('frente', a, b, y0, y1, 0.8, 'vidrio', VID);
    caja(b - 0.12, b, y0, y1, 0.02, 0.85, 'liso', ROJO);
    caja(a, b - 0.12, y1 - 0.15, y1, 0.05, 0.85, 'liso', OSC);
    const ym = Y(d[2] + 1);
    caja(a, b - 0.12, ym - 0.05, ym + 0.05, 0.7, 0.85, 'metal', OSC);
    if (n === 6) caja(a, b - 0.12, ym + 0.35, ym + 0.42, 0.7, 0.85, 'metal', OSC);
    if (d[2] === 1 && n === 4) caja(a, b - 0.12, y1 - 1.35, y1 - 1.29, 0.7, 0.85, 'metal', OSC);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.035, x + 0.035, y0, y1 - 0.15, 0.7, 0.85, 'metal', OSC);
    }
  }

  // joints of the blank right-hand strip
  for (let l = 2; l <= 11; l++) pano('frente', 66.2, X1, Y(l) - 0.32, Y(l) - 0.28, -0.012, 'liso', JUNTA);
  for (const x of [66.2, 68.7, 71.2]) pano('frente', x - 0.015, x + 0.015, 8.4, Y(11) + 0.3, -0.012, 'liso', JUNTA);

  // ---------- dark curtain wall, first floor right ----------
  pano('frente', 31.5, X1, 4.2, 8.4, 0.5, 'vidrio', VOSC);
  pano('der', 0.5, 0.95, 4.2, 8.4, X1, 'vidrio', VOSC);
  pano('der', 0.95, 27.8, 4.2, 8.4, X1 + 0.03, 'vidrio', VOSC);
  for (let i = 0; i <= 31; i++) {
    const x = 31.53 + i * (X1 - 31.6) / 31;
    caja(x - 0.03, x + 0.03, 4.2, 8.4, 0.42, 0.55, 'metal', OSC);
  }
  caja(31.5, X1, 5.05, 5.15, 0.41, 0.55, 'metal', OSC);
  caja(31.5, X1, 4.2, 4.35, 0.4, 0.55, 'metal', OSC);
  for (let i = 1; i < 14; i++) pano('der', i * 2 - 0.03, i * 2 + 0.03, 4.2, 8.4, X1 + 0.05, 'metal', OSC);

  // ---------- ground floor ----------
  for (let i = 0; i <= 13; i++) {
    const x = 3.8 + i * 5.3;
    pano('frente', x, x + 0.55, 0, 4.2, 1.17, 'liso', 0x3b3634);
    for (const k of [1.9, 3.6])
      pano('frente', Math.min(x + k, 73.2), Math.min(x + k + 0.05, 73.25), 0, 4.2, 1.18, 'metal', 0x151314);
  }
  pano('frente', 3.8, 73.3, 3.05, 3.11, 1.165, 'metal', 0x151314);
  // mural and glazing in the central part
  pano('frente', 27.2, 30.2, 0.1, 4.1, 1.15, 'liso', 0x4a2c2c);
  pano('frente', 30.2, 32.6, 0.1, 4.1, 1.15, 'liso', 0x596573);
  ventana('frente', 32.7, 36.2, 0.1, 4.1, 1.15, {vidrio: 0x5f7285, marco: OSC, nx: 3, ny: 2});
  ventana('frente', 36.4, 37.8, 0.1, 4.1, 1.15, {vidrio: 0x5f7285, marco: OSC, nx: 1, ny: 2});
  ventana('frente', 24.6, 26.4, 0.05, 2.7, 1.15, {vidrio: 0x3a3032, marco: OSC, nx: 2});
  aviso('frente', 6.4, 20.3, 0.75, 2.6, 1.12, 'PROXIMAMENTE', {fondo: 0x2d2223, tinta: 0xe4e2df});
  aviso('frente', 38.2, 69.5, 0.75, 2.6, 1.12, '¡ALGO NUEVO PARA INSPIRAR TU VIDA!', {fondo: 0x2d2223, tinta: 0xe4e2df});
  for (let i = 0; i < 5; i++)
    ventana('der', 2 + i * 5, 6 + i * 5, 0.2, 3.7, 73.3, {vidrio: VOSC, marco: OSC, nx: 3});

  // ---------- side facades ----------
  const lados = [
    [[3.2,4.8], [8.4,10.4], [13.2,14.2], [18.2,19.8], [22.6,24]],
    [[3.2,4.8], [8.4,9.5], [11.6,13.6], [17.4,18.4], [20.4,22.4]],
    [[3.2,4.8], [9.4,11.2], [15.6,17.2], [19.4,20.6], [24.6,25.8]],
    [[3.2,4.8], [7.6,9.4], [12.6,13.6], [16.6,18.6], [22,23.8]]
  ];
  const ladosG = [[10.4,11.8], [13.6,14.8], [7.8,9.4], [18.6,20]];
  const lateral = (cara, p, f0, f1, s) => {
    for (let f = f0; f <= f1; f++) {
      const k = (f + (s > 0 ? 0 : 2)) % 4;
      for (const q of lados[k]) {
        if (cara === 'izq' && f <= 2 && q[0] < 7.5) continue;
        if (cara === 'der' && f === 2 && q[0] > 7 && q[0] < 13) continue;
        ventana(cara, q[0], q[1], Y(f) + 0.3, Y(f) + 3.3, p, {vidrio: VID, marco: OSC, grosor: 0.05, saliente: 0.04});
      }
      const g = ladosG[k];
      if (!(cara === 'der' && f === 2)) {
        const o = p + s * 0.025;
        caja(Math.min(p - s * 0.1, o), Math.max(p - s * 0.1, o), Y(f) - 0.28, Y(f) + 3.32, g[0], g[1], 'liso', GRIS);
      }
      pano(cara, 0.95, ZF, Y(f) - 0.32, Y(f) - 0.28, p + s * 0.012, 'liso', JUNTA);
    }
  };
  lateral('der', X1, 2, 10, 1);
  lateral('izq', X0, 1, 7, -1);
  // large dark opening low on the right side
  ventana('der', 7.6, 12, 8.6, Y(3) - 0.3, X1, {vidrio: VOSC, marco: ROJO, grosor: 0.15, nx: 3});
  // glazed corner returning on the left side
  ventana('izq', 0.95, 7, 5.4, Y(2) + 3.3, X0, {vidrio: VID, marco: OSC, nx: 3, ny: 2});
  // left side of the tall block above the penthouse terrace
  for (let l = 9; l <= 11; l++) pano('izq', 0, 3.4, Y(l) - 0.32, Y(l) - 0.28, XB - 0.012, 'liso', JUNTA);

  // ---------- back facade ----------
  for (let f = 1; f <= 10; f++) {
    for (let i = 0; i < 18; i++) {
      const a = 2 + i * 4 + (f % 3) * 0.5, b = a + (((i + f) % 2) ? 1.2 : 1.9);
      if (b > 73) continue;
      if (f <= 7 && b > 24.3 && a < 57.4) continue;
      if (f >= 8 && a < XB + 0.5) continue;
      pano('fondo', a, b, Y(f) + 0.3, Y(f) + 3.3, ZF + 0.03, 'vidrio', VID);
      if ((i + f) % 3 === 0 && b + 0.8 < 73 && (f > 7 || b + 0.8 < 24.5 || a > 57.4))
        pano('fondo', b, b + 0.8, Y(f) - 0.28, Y(f) + 3.32, ZF + 0.03, 'liso', GRIS);
    }
  }

  // ---------- rear wing following the oblique lot outline ----------
  const A = [24.8, 28.1], B = [24.8, 39.9], C = [54.3, 44.5], D = [56.8, 28.1], H = Y(8);
  const muro = (p, q, n) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = -dz / L * 0.05, nz = dx / L * 0.05;
    cuad([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], H + 0.4, q[1]], [p[0], H + 0.4, p[1]], 'liso', CLARO);
    const tramo = (s0, s1, y0, y1, m, c) => {
      const x0 = p[0] + dx * s0 / L + nx, z0 = p[1] + dz * s0 / L + nz;
      const x1 = p[0] + dx * s1 / L + nx, z1 = p[1] + dz * s1 / L + nz;
      cuad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], m, c);
    };
    tramo(0.1, L - 0.1, 0, 4.2, 'liso', 0x2d2223);
    const paso = (L - 1) / n;
    for (let f = 1; f <= 7; f++) for (let i = 0; i < n; i++) {
      const s = 0.8 + i * paso + (f % 2) * 0.4, w = (i + f) % 2 ? 1.1 : 1.7;
      tramo(s, s + w, Y(f) + 0.3, Y(f) + 3.3, 'vidrio', VID);
      if ((i + f) % 3 === 0) tramo(s + w, s + w + 0.6, Y(f) - 0.28, Y(f) + 3.32, 'liso', GRIS);
    }
  };
  muro(B, A, 3);
  muro(C, B, 8);
  muro(D, C, 4);
  cuad([A[0], H, A[1]], [B[0], H, B[1]], [C[0], H, C[1]], [D[0], H, D[1]], 'concreto', SUELO);

  // ---------- terrace and glass penthouse ----------
  techo(X0, XB, 0.9, ZF, H + 0.02, 'concreto', SUELO);
  caja(X0, X0 + 0.3, H, H + 0.3, 0.9, ZF, 'liso', CLARO);
  caja(X0, XB, H, H + 0.3, ZF - 0.3, ZF, 'liso', CLARO);
  baranda('frente', X0 + 0.1, XB, H + 0.3, 0.2, {alto: 1.1, color: 0x3a3d40, vidrio: 0xa9b8bb});
  baranda('izq', 0.2, ZF - 0.1, H + 0.3, X0 + 0.15, {alto: 1.1, color: 0x3a3d40, vidrio: 0xa9b8bb});
  const px0 = 2, pz0 = 3.5, pz1 = 26, pt = 40.3;
  caja(px0, XB, H, pt, pz0, pz1, 'vidrio', 0x82918f);
  for (const y of [33.4, 36.9, pt - 0.12]) {
    const e = y > 40 ? 0.12 : 0.4;
    caja(px0 - 0.05, XB, y, y + e, pz0 - 0.05, pz1 + 0.05, 'metal', 0x3c4548);
  }
  for (let i = 0; i <= 26; i++) {
    const x = px0 + 0.03 + i * (XB - px0 - 0.1) / 26;
    caja(x - 0.025, x + 0.025, H, pt, pz0 - 0.08, pz0 + 0.02, 'metal', 0x3c4548);
    if (i % 2 === 0) pano('fondo', x - 0.03, x + 0.03, H, pt, pz1 + 0.06, 'metal', 0x3c4548);
  }
  for (let i = 0; i <= 15; i++) {
    const z = pz0 + 0.05 + i * (pz1 - pz0 - 0.1) / 15;
    pano('izq', z - 0.03, z + 0.03, H, pt, px0 - 0.06, 'metal', 0x3c4548);
  }
  techo(px0, XB, pz0, pz1, pt + 0.02, 'concreto', SUELO);

  // ---------- roof of the tall block ----------
  const T = Y(11);
  techo(XB, X1, 0.9, ZF, T + 0.02, 'concreto', SUELO);
  caja(XB, XB + 0.3, T, T + 0.3, 0.9, ZF, 'liso', CLARO);
  caja(X1 - 0.3, X1, T, T + 0.3, 0.9, ZF, 'liso', CLARO);
  caja(XB, X1, T, T + 0.3, ZF - 0.3, ZF, 'liso', CLARO);
  caja(50, 59, T, 43.9, 13, 20, 'liso', 0xb5b0a8);
  for (let i = 0; i < 3; i++) {
    caja(41 + i * 2.8, 43 + i * 2.8, T, T + 1.5, 15, 17.5, 'metal', 0x9a9d9e);
  }
}
