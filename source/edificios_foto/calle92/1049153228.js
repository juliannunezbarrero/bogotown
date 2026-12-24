export const medidas = { ancho: 36.1, fondo: 29.5, alto: 20.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8f5a48, BR2 = 0xa5553a, BL = 0xe4e2dc, ST = 0xd3c5b0, TEJA = 0x85837f;
  const MARCO = 0xe9e8e3, OSC = 0x2a3136, CLA = 0xb9c0bd, MED = 0x6f7b7d;
  const X0 = 0.2, X1 = 36.0, ZB = 28.5, YS = 4.1, YT = 13.8;
  const tono = { o: OSC, c: CLA, m: MED };

  // ---------- Main volumes ----------
  caja(X0, X1, 0, YS, 2.4, ZB, 'ladrillo', BR);
  caja(X0, 17.2, 0, YS, 1.0, 2.4, 'ladrillo', BR);
  caja(20.5, X1, 0, YS, 1.0, 2.4, 'ladrillo', BR);
  caja(17.2, 20.5, 0, 1.3, 1.0, 2.4, 'ladrillo', BR2);
  caja(X0, X1, YS, YT, 0, ZB, 'ladrillo', BR);
  // soffit of the overhanging upper floors
  cuad([X0, YS - 0.01, 0], [X1, YS - 0.01, 0], [X1, YS - 0.01, 2.4], [X0, YS - 0.01, 2.4], 'liso', 0xcfcac0);

  // ---------- Upper floors: ribbon windows ----------
  const grupos = [
    [1.2, 6.9, [1, 3, 3, 1, 2.4]],
    [7.4, 11.3, [3.2, 0.8, 0.8]],
    [11.8, 16.7, [1, 3, 2.6]],
    [17.1, 23.1, [1.1, 2.6, 2.6]],
    [23.6, 29.6, [2, 2, 1, 2.4]],
    [30.2, 34.7, [1, 2.6, 2]]
  ];
  const pisos = [
    { y: 5.25, h: 1.6, c: ['ooomo', 'ooo', 'moo', 'ooc', 'omcc', 'ccm'] },
    { y: 8.05, h: 1.6, c: ['mcccm', 'cco', 'ccc', 'ccc', 'omcc', 'ccc'] },
    { y: 10.85, h: 1.55, c: ['mccmc', 'cco', 'cmo', 'occ', 'oocc', 'omm'] }
  ];
  for (const f of pisos) {
    caja(1.1, 34.8, f.y - 0.08, f.y + f.h + 0.06, -0.05, 0, 'liso', BL);
    grupos.forEach((g, k) => {
      const tot = g[2].reduce((s, v) => s + v, 0);
      let a = g[0];
      g[2].forEach((w, i) => {
        const b = a + (g[1] - g[0]) * w / tot;
        ventana('frente', a, b, f.y, f.y + f.h, -0.05, { vidrio: tono[f.c[k][i]], marco: MARCO, grosor: 0.06, saliente: 0.05 });
        a = b;
      });
    });
    // projecting white spandrel boxes
    for (const [a, b] of [[7.2, 16.7], [20.8, 30.0]]) {
      const y0 = f.y - 1.12, y1 = f.y - 0.05;
      caja(a, b, y0, y1, -0.7, 0, 'liso', BL);
      cuad([a, y0, -0.7], [b, y0, -0.7], [b, y0, 0], [a, y0, 0], 'liso', 0xb9b5ad);
      caja(a, b, y0, y0 + 0.07, -0.73, -0.7, 'liso', 0x9c7566);
    }
  }

  // ---------- Ground floor ----------
  const bajos = [
    [1.4, 5.6, [2, 2, 1], 'mmo', 1], [6.1, 11.1, [3, 3, 0.8, 0.8], 'mmoo', 1], [11.7, 16.0, [2.6, 2.6, 0.9], 'omo', 1],
    [21.6, 25.3, [1, 2.4, 2], 'ooo', 0], [25.7, 29.5, [2, 0.9, 2.4], 'omo', 0], [30.2, 34.6, [1, 2.4, 2.4], 'ooo', 0]
  ];
  for (const [g0, g1, ws, cs, reja] of bajos) {
    caja(g0 - 0.08, g1 + 0.08, 2.12, 3.93, 0.95, 1.0, 'liso', BL);
    const tot = ws.reduce((s, v) => s + v, 0);
    let a = g0;
    ws.forEach((w, i) => {
      const b = a + (g1 - g0) * w / tot;
      ventana('frente', a, b, 2.2, 3.85, 0.95, { vidrio: tono[cs[i]], marco: MARCO, grosor: 0.06, saliente: 0.05 });
      if (reja && w >= 2) {
        // diamond security lattice
        const n = 6, d = (b - a - 0.12) / n, t = 0.018;
        for (let j = 0; j < n; j++) {
          for (let r = 0; r < 3; r++) {
            const xa = a + 0.06 + j * d, xb = xa + d, ya = 2.26 + r * 0.51, yb = ya + 0.51, z = 0.93;
            cuad([xa - t, ya, z], [xa + t, ya, z], [xb + t, yb, z], [xb - t, yb, z], 'metal', 0xb5b3aa);
            cuad([xb - t, ya, z], [xb + t, ya, z], [xa + t, yb, z], [xa - t, yb, z], 'metal', 0xb5b3aa);
          }
        }
      }
      a = b;
    });
  }

  // Recessed entrance
  caja(17.2, 20.5, 3.75, YS, 1.0, 2.4, 'ladrillo', BR);
  pano('frente', 17.2, 20.5, 1.3, 3.75, 2.38, 'liso', 0x3a2a22);
  ventana('frente', 17.35, 18.0, 1.32, 3.6, 2.36, { vidrio: 0x1d2224, marco: 0x3b2c24 });
  ventana('frente', 18.0, 18.95, 1.32, 3.6, 2.36, { vidrio: 0x1d2224, marco: 0x3b2c24, grosor: 0.1 });
  ventana('frente', 18.95, 19.9, 1.32, 3.6, 2.36, { vidrio: 0x1d2224, marco: 0x3b2c24, grosor: 0.1 });
  ventana('frente', 19.9, 20.4, 1.32, 3.6, 2.36, { vidrio: 0x1d2224, marco: 0x3b2c24 });
  caja(16.75, 16.98, 2.9, 3.15, 0.96, 1.0, 'liso', 0xe8e6df);

  // Front steps: three wide lower ones, five narrower upper ones
  for (let i = 0; i < 8; i++) {
    const a = i < 3 ? 11.2 : 16.6, b = i < 3 ? 25.4 : 21.4;
    const y = (i + 1) * 0.1625, z = -1.5 + i * 0.3;
    caja(a, b, 0, y, z, 1.0, 'ladrillo', i % 2 ? 0xa65a41 : 0xb0644a);
    caja(a, b, y, y + 0.012, z, z + 0.06, 'liso', 0xc98d74);
  }
  // Handrail
  for (const [y, z] of [[0.48, -0.85], [0.97, 0.05], [1.3, 0.85]]) caja(19.48, 19.52, y, y + 0.9, z - 0.02, z + 0.02, 'metal', 0x25282a);
  cuad([19.5, 1.34, -0.85], [19.5, 1.4, -0.85], [19.5, 2.22, 0.85], [19.5, 2.16, 0.85], 'metal', 0x25282a);
  cuad([19.47, 1.4, -0.85], [19.53, 1.4, -0.85], [19.53, 2.22, 0.85], [19.47, 2.22, 0.85], 'metal', 0x25282a);

  // Brick planters with flowers
  const jardinera = (a, b, h, z0, flor) => {
    caja(a, b, 0, h, z0, 1.0, 'ladrillo', BR2);
    caja(a, b, h, h + 0.06, z0, z0 + 0.16, 'liso', 0xb87355);
    caja(a + 0.12, b - 0.12, h, h + 0.13, z0 + 0.18, 0.9, 'liso', 0x4c5f33);
    const n = Math.max(3, Math.round((b - a) / 0.36)), d = (b - a - 0.3) / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) {
      const k = (i * 7 + j * 5) % 6, x = a + 0.15 + i * d, z = z0 + 0.2 + j * 0.42;
      caja(x, x + d * 0.92, h, h + 0.2 + k * 0.035, z, z + 0.38, 'liso', k % 3 === 2 ? 0x5d7139 : flor[k % 2]);
    }
  };
  const naranja = [0xb9583a, 0xc97a58], palida = [0xb9a883, 0xa98a62], verde = [0x5b7040, 0x6d8149];
  jardinera(0.2, 7.3, 0.85, -1.5, naranja);
  jardinera(10.1, 11.2, 1.05, -1.5, palida);
  jardinera(11.4, 16.5, 0.95, -0.4, verde);
  jardinera(21.5, 25.3, 0.95, -0.4, verde);
  jardinera(25.4, 27.9, 1.1, -1.5, palida);
  jardinera(29.4, 36.0, 0.85, -1.5, naranja);

  // Agaves against the facade
  for (const x of [1.0, 2.6, 4.6, 6.4, 15.6, 22.3, 24.3, 30.4, 31.9, 33.6, 35.1]) {
    for (let i = 0; i < 7; i++) {
      const s = (i - 3) / 3, xt = Math.min(35.95, Math.max(0.25, x + s * 0.65)), yt = 2.3 - Math.abs(s) * 0.55, z = 0.6 + (i % 2) * 0.12;
      cuad([x + s * 0.12 - 0.05, 0.8, z], [x + s * 0.12 + 0.05, 0.8, z], [xt + 0.01, yt, z - 0.1], [xt - 0.01, yt, z - 0.1], 'liso', i % 2 ? 0x4b5a3d : 0x5e6d4a);
    }
  }

  // Garage door and small service door in the plinth
  caja(7.6, 9.9, 0, 1.95, 0.93, 1.0, 'metal', 0xc3c4c1);
  for (let i = 1; i < 10; i++) pano('frente', 7.6 + i * 0.23, 7.62 + i * 0.23, 0.05, 1.9, 0.92, 'liso', 0x8f918f);
  caja(28.1, 29.2, 0, 1.85, 0.93, 1.0, 'metal', 0xb9bab6);

  // Colombian flag on its pole
  caja(4.38, 4.43, 0.8, 4.6, -1.2, -1.15, 'metal', 0xd5d5d0);
  pano('frente', 4.42, 4.58, 2.5, 4.5, -1.18, 'liso', 0xe6bd2b);
  pano('frente', 4.58, 4.7, 2.4, 4.35, -1.18, 'liso', 0x2b458f);
  pano('frente', 4.7, 4.82, 2.3, 4.2, -1.18, 'liso', 0xb52c32);

  // ---------- Right side: brick return, then cream stucco ----------
  const PD = 36.02;
  caja(35.9, PD, 0, 13.6, 3.0, ZB, 'concreto', ST);
  const lado = [[8.6, 9.3], [10.2, 12.0], [15.3, 16.5], [17.6, 19.3], [22.2, 23.1], [25.4, 26.2]];
  for (let f = 0; f < 4; f++) {
    const y = 2.4 + f * 2.8;
    lado.forEach(([a, b], i) => {
      if (f === 0 && i % 2 === 0) return;
      ventana('der', a, b, y, y + 1.35, PD, { vidrio: i % 2 ? MED : OSC, marco: MARCO, saliente: 0.05, nx: b - a > 1 ? 2 : 1 });
    });
  }

  // ---------- Left side (inferred): brick with punched windows ----------
  for (let f = 0; f < 4; f++) {
    const y = 2.45 + f * 2.8;
    for (const [a, b] of [[4.0, 6.4], [9.0, 10.2], [13.0, 15.4], [18.5, 19.7], [22.5, 24.9]]) {
      ventana('izq', a, b, y, y + 1.4, X0, { vidrio: b - a > 2 ? MED : OSC, marco: MARCO, saliente: 0.05, nx: b - a > 2 ? 3 : 1 });
    }
  }

  // ---------- Back (inferred) ----------
  for (let f = 0; f < 4; f++) {
    const y = 2.45 + f * 2.8;
    rejilla(1.4, 34.8, y, y + 1.5, 7, 1, (a, b, y0, y1, i) => {
      ventana('fondo', a, b, y0, y1, ZB, { vidrio: (i + f) % 3 ? MED : CLA, marco: MARCO, nx: 3 });
    }, { margenX: 0.6, margenY: 0 });
  }

  // ---------- Terrace, coping and balustrade ----------
  techo(X0, X1, 0, ZB, YT + 0.01, 'concreto', 0x9a958c);
  caja(X0, X1, YT, YT + 0.12, 0, 0.3, 'liso', 0xa58c7e);
  caja(X0, X0 + 0.3, YT, YT + 0.12, 0.3, ZB, 'liso', 0xa58c7e);
  caja(X1 - 0.3, X1, YT, YT + 0.12, 0.3, ZB, 'liso', 0xb9ab99);
  caja(X0 + 0.3, X1 - 0.3, YT, YT + 0.12, ZB - 0.3, ZB, 'liso', 0xa58c7e);
  baranda('frente', 1.0, 35.2, YT + 0.12, 0.2, { alto: 0.65, color: 0xdedbd3, cada: 0.3 });

  // ---------- Set-back attic with pitched tiled roof ----------
  const A0 = 2.6, A1 = 33.6, Z0 = 4.2, Z1 = 20.8, ZR = 12.5, YE = 15.65, YR = 19.2;
  caja(A0, A1, YT, YE, Z0, Z1, 'ladrillo', BR);
  rejilla(A0 + 0.3, A1 - 0.3, 14.05, 15.4, 9, 1, (a, b, y0, y1, i) => {
    ventana('frente', a, b, y0, y1, Z0, { vidrio: i % 3 === 1 ? MED : OSC, marco: MARCO, nx: 3 });
    ventana('fondo', a, b, y0, y1, Z1, { vidrio: OSC, marco: MARCO, nx: 2 });
  }, { margenX: 0.3, margenY: 0 });
  const R0 = A0 - 0.4, R1 = A1 + 0.4, E0 = Z0 - 0.6, E1 = Z1 + 0.6;
  cuad([R0, YE, E0], [R1, YE, E0], [R1, YR, ZR], [R0, YR, ZR], 'liso', TEJA);
  cuad([R0, YE, E1], [R1, YE, E1], [R1, YR, ZR], [R0, YR, ZR], 'liso', 0x7b7975);
  cuad([R0, YE, E0], [R1, YE, E0], [R1, YE, E1], [R0, YE, E1], 'liso', 0xc9c4ba);
  // gable ends
  for (const x of [A0, A1]) {
    cuad([x, YE, E0], [x, YE, ZR], [x, YR, ZR], [x, (YE + YR) / 2, (E0 + ZR) / 2], 'ladrillo', BR);
    cuad([x, YE, E1], [x, YE, ZR], [x, YR, ZR], [x, (YE + YR) / 2, (E1 + ZR) / 2], 'ladrillo', BR);
  }
  // tile ribs and courses on the street slope
  const pend = (YR - YE) / (ZR - E0);
  for (let i = 0; i <= 62; i++) {
    const x = R0 + 0.05 + i * (R1 - R0 - 0.16) / 62;
    cuad([x, YE + 0.03, E0], [x + 0.06, YE + 0.03, E0], [x + 0.06, YR + 0.03, ZR], [x, YR + 0.03, ZR], 'liso', 0x6d6b68);
  }
  for (let j = 1; j < 9; j++) {
    const z = E0 + j * (ZR - E0) / 9, y = YE + (z - E0) * pend + 0.04;
    cuad([R0, y, z], [R1, y, z], [R1, y + 0.05 * pend, z + 0.05], [R0, y + 0.05 * pend, z + 0.05], 'liso', 0x9a9893);
  }
  caja(R0, R1, YR - 0.08, YR + 0.1, ZR - 0.14, ZR + 0.14, 'liso', 0x73716d);
  caja(R0, R1, YE - 0.12, YE + 0.04, E0 - 0.06, E0 + 0.04, 'liso', 0xd6d2c8);

  // Brick chimneys
  for (const [x, z, h] of [[5.7, 8.0, 19.6], [16.0, 8.0, 20.2], [27.2, 8.6, 19.8]]) {
    caja(x, x + 1.4, YE, h, z, z + 1.0, 'ladrillo', 0x9c5f49);
    caja(x - 0.1, x + 1.5, h, h + 0.14, z - 0.1, z + 1.1, 'concreto', 0x6b6560);
  }
}
