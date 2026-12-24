export const medidas = { ancho: 12.3, fondo: 30.5, alto: 22 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0906f, BR2 = 0xa07c5e, BRS = 0x9c7759, GRIS = 0x55575c, GRISC = 0x8b8c8b;
  const MARCO = 0x2b2826, CLARO = 0xb4bcbf, OSC = 0x414b52, MED = 0x7f8b92, CONC = 0x9a9488;
  const L = 0.1, R = 12.2, H2 = 3.8, H3 = 6.7, FH = 2.6, RF = 19.9, TOP = 20.5, HB = 17.3;
  const ZR = 1.9; // depth of the balcony recess
  const ZG = 1.6; // depth of the ground floor setback

  // ---------- MASSING ----------
  caja(L, R, 0, H2, ZG, 8.4, 'ladrillo', BR);
  caja(L, R, H2, H3, 0, 8.4, 'ladrillo', BR);
  caja(L, R, H3, RF, ZR, 8.4, 'ladrillo', BR);
  caja(L, 4.9, H3, RF, 0, ZR, 'ladrillo', BR);
  caja(7.6, R, H3, RF, 0, ZR, 'ladrillo', BR);
  caja(4.9, 7.6, 19.6, RF, 0, ZR, 'concreto', GRIS);
  cuad([4.9, H3, 0], [5.5, H3, ZR], [5.5, 19.6, ZR], [4.9, 19.6, 0], 'ladrillo', BR2);
  cuad([6.3, H3, ZR], [7.6, H3, 0], [7.6, 19.6, 0], [6.3, 19.6, ZR], 'ladrillo', BR);
  caja(2.1, R, 0, RF, 8.4, 15, 'ladrillo', BR2);
  caja(L, R, 0, RF, 15, 18.3, 'ladrillo', BR2);
  caja(L, 8.3, 0, RF, 18.3, 21.8, 'ladrillo', BR2);
  caja(L, 12.1, 0, HB, 21.8, 26.5, 'ladrillo', BR2);

  // oblique rear end
  const P = [[0.1, 26.5], [0.1, 27.6], [2.5, 30.2], [6.8, 28.0], [12.1, 26.5]];
  for (let i = 0; i < 4; i++) {
    const a = P[i], b = P[i + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], HB + 0.5, b[1]], [a[0], HB + 0.5, a[1]], 'ladrillo', BR2);
  }
  cuad([0.1, HB, 26.5], [0.1, HB, 27.6], [2.5, HB, 30.2], [6.8, HB, 28.0], 'concreto', GRISC);
  cuad([6.8, HB, 26.5], [12.1, HB, 26.5], [6.8, HB, 28.0], [0.1, HB, 26.5], 'concreto', GRISC);

  // ---------- ROOF ----------
  techo(L, R, 0.2, 8.4, RF + 0.02, 'concreto', GRISC);
  techo(2.1, R, 8.4, 15, RF + 0.02, 'concreto', GRISC);
  techo(L, R, 15, 18.3, RF + 0.02, 'concreto', GRISC);
  techo(L, 8.3, 18.3, 21.8, RF + 0.02, 'concreto', GRISC);
  techo(L, 12.1, 21.8, 26.5, HB + 0.02, 'concreto', GRISC);
  const par = (x0, x1, z0, z1) => caja(x0, x1, RF, TOP, z0, z1, 'ladrillo', BR);
  par(L, R, 0, 0.2);
  par(L, L + 0.2, 0.2, 8.4);
  par(L + 0.2, 2.3, 8.2, 8.4);
  par(2.1, 2.3, 8.4, 15);
  par(L, 2.3, 15, 15.2);
  par(L, L + 0.2, 15.2, 21.8);
  par(R - 0.2, R, 0.2, 18.3);
  par(8.3, R - 0.2, 18.1, 18.3);
  par(8.1, 8.3, 18.3, 21.8);
  par(L + 0.2, 8.1, 21.6, 21.8);
  caja(L, L + 0.2, HB, HB + 0.5, 21.8, 26.5, 'ladrillo', BR2);
  caja(11.9, 12.1, HB, HB + 0.5, 21.8, 26.5, 'ladrillo', BR2);
  caja(8.3, 11.9, HB, HB + 0.5, 21.8, 22, 'ladrillo', BR2);
  caja(5.9, 6.7, RF, 21.2, 0.8, 1.8, 'ladrillo', BR2);
  caja(5.85, 6.75, 21.2, 21.3, 0.75, 1.85, 'concreto', GRISC);
  caja(4.5, 8, RF, 21.85, 10, 14, 'ladrillo', BR2);
  caja(4.4, 8.1, 21.85, 22, 9.9, 14.1, 'concreto', GRISC);

  // ---------- FRONT WINDOWS ----------
  // aluminium window: low transom plus vertical mullions at the given fractions
  const vent = (a0, a1, y0, y1, vidrio, cortes) => {
    ventana('frente', a0, a1, y0, y1, 0, { vidrio: vidrio, marco: MARCO, grosor: 0.07, saliente: 0.05 });
    const yt = y0 + (y1 - y0) * 0.28;
    caja(a0 + 0.05, a1 - 0.05, yt - 0.03, yt + 0.03, -0.05, 0, 'metal', MARCO);
    for (const c of cortes) {
      const x = a0 + (a1 - a0) * c;
      caja(x - 0.025, x + 0.025, y0 + 0.05, y1 - 0.05, -0.045, 0, 'metal', MARCO);
    }
    // soldier-course lintel and brick sill
    pano('frente', a0 - 0.08, a1 + 0.03, y1 + 0.01, y1 + 0.24, -0.012, 'ladrillo', BRS);
    caja(a0 - 0.05, a1 + 0.03, y0 - 0.12, y0 - 0.01, -0.05, 0, 'ladrillo', BRS);
  };
  // second floor: larger windows with their own rhythm
  vent(0.25, 2.35, 4.55, 6.15, CLARO, [0.28]);
  vent(4.05, 5.95, 4.55, 6.15, CLARO, [0.62]);
  vent(6.2, 8.15, 4.55, 6.15, MED, [0.12, 0.36]);
  vent(9.65, 11.85, 4.55, 6.15, CLARO, [0.36]);

  // floors 3 to 7
  const tonos = [
    [MED, OSC, CLARO, MED],
    [OSC, OSC, CLARO, OSC],
    [CLARO, OSC, CLARO, CLARO],
    [CLARO, CLARO, CLARO, CLARO],
    [MED, CLARO, MED, CLARO]
  ];
  for (let f = 0; f < 5; f++) {
    const y0 = H3 + f * FH + 0.7, y1 = y0 + 1.55;
    vent(0.25, 1.85, y0, y1, tonos[f][0], [0.38]);
    vent(2.45, 4.25, y0, y1, tonos[f][1], [0.35, 0.68]);
    vent(7.9, 9.85, y0, y1, tonos[f][2], [0.33]);
    vent(10.07, 12.1, y0, y1, tonos[f][3], [0.6]);
  }
  // continuous soldier courses
  pano('frente', L, R, H3 - 0.27, H3 - 0.02, -0.018, 'ladrillo', BRS);
  pano('frente', L, R, H2, H2 + 0.24, -0.018, 'ladrillo', BRS);
  pano('frente', L, R, TOP - 0.22, TOP, -0.018, 'ladrillo', BRS);

  // ---------- RECESS AND CHAMFERED BALCONIES ----------
  caja(6.05, 6.27, H3, 19.6, 1.62, ZR, 'concreto', CONC);
  for (let f = 0; f < 5; f++) {
    const y = H3 + f * FH;
    const yb = f === 0 ? y - 0.05 : y - 0.18, yt = f === 0 ? y + 0.6 : y + 0.82;
    const Q = [[4.95, 0.12], [5.3, -0.5], [6.95, -0.5], [7.45, 0.12]];
    for (let i = 0; i < 3; i++) {
      const a = Q[i], b = Q[i + 1];
      cuad([a[0], yb, a[1]], [b[0], yb, b[1]], [b[0], yt, b[1]], [a[0], yt, a[1]], 'concreto', i === 1 ? GRIS : 0x4a4c51);
    }
    // inner face of the parapet and its coping
    pano('fondo', 5.35, 6.9, y, yt, -0.38, 'concreto', GRIS);
    caja(5.3, 6.95, yt - 0.06, yt, -0.5, -0.38, 'concreto', GRIS);
    // underside and floor
    for (const h of [yb, y + 0.02]) {
      cuad([4.95, h, 0.12], [5.3, h, -0.5], [6.95, h, -0.5], [7.45, h, 0.12], 'concreto', 0x46484d);
      cuad([4.95, h, 0.12], [7.45, h, 0.12], [6.3, h, ZR], [5.5, h, ZR], 'concreto', 0x46484d);
    }
    ventana('frente', 5.54, 6.02, y + 0.05, y + 2.15, ZR, { vidrio: OSC, marco: MARCO, grosor: 0.05 });
  }

  // ---------- GROUND FLOOR ----------
  pano('frente', L, 3.3, 0, H2, ZG - 0.02, 'liso', 0x34302d);
  caja(L, 0.35, 0, H2, 0.3, ZG, 'liso', 0x35363a);
  // glazed entrance
  ventana('frente', 0.45, 3.2, 1.2, 3.55, ZG - 0.03, { vidrio: 0x46525a, marco: 0x4a3a2f, grosor: 0.09 });
  caja(1.05, 1.1, 1.2, 3.5, ZG - 0.1, ZG, 'metal', 0x4a3a2f);
  caja(2.15, 2.2, 1.2, 3.5, ZG - 0.1, ZG, 'metal', 0x4a3a2f);
  caja(1.95, 3.0, 2.2, 2.29, ZG - 0.16, ZG, 'metal', 0x8a5a3c);
  aviso('frente', 0.5, 1.03, 3.05, 3.4, ZG - 0.12, '80', { fondo: 0x46525a, tinta: 0xc9cdcc });
  // office windows and the grey column between them
  ventana('frente', 3.85, 5.75, 1.6, 3.5, ZG, { vidrio: OSC, marco: MARCO, nx: 3, ny: 1 });
  caja(5.8, 6.25, 0, H2, 0.5, ZG, 'concreto', GRIS);
  ventana('frente', 6.3, 8.05, 1.6, 3.5, ZG, { vidrio: MED, marco: MARCO, nx: 3, ny: 1 });
  for (let i = 1; i < 10; i++) {
    const x = 6.3 + i * 0.175;
    caja(x - 0.01, x + 0.01, 1.65, 3.45, ZG - 0.09, ZG, 'metal', 0x3a3836);
  }
  // garage gate
  pano('frente', 9.1, 11.65, 0.1, 3.5, ZG - 0.02, 'liso', 0x17171a);
  for (let i = 0; i <= 14; i++) {
    const x = 9.12 + i * 0.178;
    caja(x - 0.022, x + 0.022, 0.1, 3.5, ZG - 0.1, ZG, 'metal', 0x2c2a2a);
  }
  for (const y of [0.1, 1.3, 2.5, 3.42]) caja(9.1, 11.65, y, y + 0.08, ZG - 0.12, ZG, 'metal', 0x2c2a2a);
  caja(11.7, R, 0, H2, 0, ZG, 'ladrillo', BR);
  caja(8.75, 8.95, H2 - 0.28, H2, 1.1, 1.35, 'metal', 0x2f3032);

  // entrance stairs with dark risers
  const N = 7, SX0 = 1.1, SX1 = 4.3, rise = 1.2 / N;
  for (let i = 0; i < N; i++) {
    const z = -1.4 + i * 0.3, yt = (i + 1) * rise;
    caja(SX0, SX1, 0, yt, z, i === N - 1 ? ZG : z + 0.3, 'concreto', 0xaaa9a4);
    pano('frente', SX0, SX1, yt - rise, yt - 0.03, z - 0.012, 'liso', 0x2c2b2d);
  }
  caja(L, SX0, 0, 1.2, 0.4, ZG, 'concreto', GRISC);
  // steel handrails
  for (const x of [SX0 + 0.05, SX1 - 0.05]) {
    for (const h of [0.5, 0.9]) {
      cuad([x, rise + h, -1.35], [x, 1.2 + h, 0.45], [x, 1.25 + h, 0.45], [x, rise + h + 0.05, -1.35], 'metal', 0xa9abab);
      cuad([x - 0.025, rise + h + 0.05, -1.35], [x + 0.025, rise + h + 0.05, -1.35], [x + 0.025, 1.25 + h, 0.45], [x - 0.025, 1.25 + h, 0.45], 'metal', 0xb9bbbb);
    }
    for (let k = 0; k < 4; k++) {
      const i = k * 2, z = -1.32 + i * 0.3, y = (i + 1) * rise;
      caja(x - 0.02, x + 0.02, y - 0.02, y + 0.93, z, z + 0.04, 'metal', 0xa9abab);
    }
  }
  // stepped concrete planters and ramp wall
  caja(L, SX0, 0, 0.55, -1.4, -0.5, 'concreto', GRISC);
  caja(L, SX0, 0, 0.9, -0.5, 0.4, 'concreto', GRISC);
  caja(SX1, 8.8, 0, 0.5, -1.4, -0.6, 'concreto', GRISC);
  caja(SX1, 8.8, 0, 0.85, -0.6, 0.3, 'concreto', GRISC);
  caja(SX1, 8.8, 0, 1.2, 0.3, ZG, 'concreto', GRISC);
  techo(SX1 + 0.12, 8.68, -1.28, -0.65, 0.515, 'liso', 0x4d5f34);
  techo(SX1 + 0.12, 8.68, -0.48, 0.25, 0.865, 'liso', 0x566a39);
  techo(SX1 + 0.12, 8.68, 0.42, 1.45, 1.215, 'liso', 0x4d5f34);
  techo(L + 0.1, SX0 - 0.1, -1.3, -0.55, 0.565, 'liso', 0x4d5f34);
  techo(L + 0.1, SX0 - 0.1, -0.4, 0.3, 0.915, 'liso', 0x566a39);
  caja(8.8, 9.02, 0, 1.3, -1.4, ZG, 'concreto', 0x7d8290);

  // address lettering, emblem and vent
  aviso('frente', 2.65, 3.8, 4.42, 4.68, -0.025, 'CALLE 80', { fondo: BR, tinta: 0x7d6428 });
  aviso('frente', 2.65, 3.8, 4.1, 4.36, -0.025, 'Nº 11-59', { fondo: BR, tinta: 0x7d6428 });
  caja(3.1, 3.2, 4.75, 4.98, -0.04, 0, 'metal', 0x2d2620);
  caja(3.25, 3.35, 4.75, 4.98, -0.04, 0, 'metal', 0x2d2620);
  caja(3.04, 3.41, 4.84, 4.9, -0.045, 0, 'metal', 0x2d2620);
  caja(0.18, 0.42, 4.15, 4.36, -0.035, 0, 'metal', 0x5d4030);

  // ---------- LEFT SIDE: blind brick with exposed concrete frame ----------
  const franjasIzq = (z0, z1, cols, techoY) => {
    for (let f = 0; f < 7; f++) {
      const y = f === 0 ? H2 - 0.15 : H3 + (f - 1) * FH - 0.15;
      if (y < techoY - 0.5) caja(0.05, L, y, y + 0.3, z0, z1, 'concreto', CONC);
    }
    for (const z of cols) caja(0.045, L, 0, techoY, z - 0.17, z + 0.17, 'concreto', CONC);
  };
  franjasIzq(1.9, 8.4, [4.2, 8.2], RF);
  franjasIzq(15, 21.8, [15.2, 18.5, 21.6], RF);
  franjasIzq(21.8, 27.5, [24.8], HB);
  // light court on the left
  for (let f = 0; f < 6; f++) {
    const y = f === 0 ? 4.6 : H3 + (f - 1) * FH + 0.75;
    ventana('izq', 9.0, 10.9, y, y + 1.4, 2.1, { vidrio: MED, marco: MARCO, nx: 2 });
    ventana('izq', 12.3, 14.2, y, y + 1.4, 2.1, { vidrio: OSC, marco: MARCO, nx: 2 });
  }

  // ---------- RIGHT SIDE ----------
  for (let f = 2; f < 5; f++) {
    const y = H3 + f * FH + 0.7;
    ventana('der', 0.12, 0.95, y, y + 1.55, R, { vidrio: MED, marco: MARCO, ny: 2, saliente: 0.05 });
    ventana('der', 4.2, 4.8, y + 0.35, y + 1.25, R, { vidrio: OSC, marco: MARCO, saliente: 0.05 });
  }
  caja(R, R + 0.08, 0, TOP, 1.65, 1.77, 'metal', 0xc2b7a2);
  // rear light court on the right
  for (let f = 0; f < 6; f++) {
    const y = f === 0 ? 4.6 : H3 + (f - 1) * FH + 0.75;
    ventana('der', 19.1, 21.0, y, y + 1.4, 8.3, { vidrio: MED, marco: MARCO, nx: 2 });
    ventana('fondo', 9.3, 11.2, y, y + 1.4, 18.3, { vidrio: OSC, marco: MARCO, nx: 2 });
  }

  // ---------- BACK ----------
  // upper floor set back above the rear volume
  ventana('fondo', 1.0, 3.2, HB + 0.7, HB + 2.1, 21.8, { vidrio: MED, marco: MARCO, nx: 2 });
  ventana('fondo', 4.8, 7.0, HB + 0.7, HB + 2.1, 21.8, { vidrio: MED, marco: MARCO, nx: 2 });
  // windows on the oblique rear walls
  const oblicua = (a, b, t0, t1, y0, y1) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.sqrt(dx * dx + dz * dz);
    const nx = -dz / len, nz = dx / len;
    const q = (s0, s1, h0, h1, o, mat, col) => {
      const p = (s, h) => [a[0] + dx * s / len + nx * o, h, a[1] + dz * s / len + nz * o];
      cuad(p(s0, h0), p(s1, h0), p(s1, h1), p(s0, h1), mat, col);
    };
    const s0 = t0 * len, s1 = t1 * len, m = (s0 + s1) / 2;
    q(s0, s1, y0, y1, 0.02, 'metal', MARCO);
    q(s0 + 0.07, m - 0.03, y0 + 0.07, y1 - 0.07, 0.04, 'vidrio', MED);
    q(m + 0.03, s1 - 0.07, y0 + 0.07, y1 - 0.07, 0.04, 'vidrio', MED);
  };
  for (let f = 0; f < 6; f++) {
    const y = f === 0 ? 1.4 : (f === 1 ? 4.6 : H3 + (f - 2) * FH + 0.75);
    oblicua(P[2], P[3], 0.1, 0.45, y, y + 1.4);
    oblicua(P[2], P[3], 0.57, 0.92, y, y + 1.4);
    oblicua(P[3], P[4], 0.1, 0.43, y, y + 1.4);
    oblicua(P[3], P[4], 0.57, 0.9, y, y + 1.4);
  }
}
