export const medidas = { ancho: 20.2, fondo: 37.9, alto: 16.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd8cda6, CREMA2 = 0xcfc49e, LAD = 0x9c573c, LAD2 = 0x8c4c35;
  const VERDE = 0x26332d, TEJA = 0x46544b, MARCO = 0xb9b9b0, OSC = 0x2b2a28;
  const W = 20.2, ZW = 0.7, ZS = 0.22, ZB = 16, ZF = 36;
  const H = 1.3, P = 2.6, S0 = 1.5, TOP = 14.3;
  const sill = i => S0 + P * i;

  // ---------- main volumes ----------
  caja(0, W, 0, 14.1, ZW, ZB, 'liso', CREMA);
  caja(3.1, 17.1, 0, 13.7, ZB, ZF, 'liso', CREMA2);

  // central brick tower
  caja(8.3, 11.3, 0, 15.4, 0, 2.6, 'ladrillo', LAD);
  caja(8.24, 11.36, 15.4, 15.5, 0, 2.66, 'liso', OSC);

  // stepped brick piers at both ends
  caja(0, 0.65, 0, 14.6, 0, 1.8, 'ladrillo', LAD2);
  caja(0.65, 1.3, 0, 14.4, 0.35, 1.8, 'ladrillo', LAD);
  caja(19.55, W, 0, 14.6, 0, 1.8, 'ladrillo', LAD2);
  caja(18.9, 19.55, 0, 14.4, 0.35, 1.8, 'ladrillo', LAD);
  caja(0, 0.65, 14.6, 14.67, 0, 1.8, 'liso', OSC);
  caja(19.55, W, 14.6, 14.67, 0, 1.8, 'liso', OSC);
  caja(0.65, 1.3, 14.4, 14.46, 0.35, 1.8, 'liso', OSC);
  caja(18.9, 19.55, 14.4, 14.46, 0.35, 1.8, 'liso', OSC);

  // top parapet, continuous on each side of the tower
  for (const [a, b] of [[1.3, 8.3], [11.3, 18.9]]) {
    caja(a, b, sill(4) + H, TOP, ZS, 1.0, 'liso', CREMA);
    caja(a, b, TOP, TOP + 0.07, ZS - 0.04, 1.02, 'liso', VERDE);
  }
  for (const x of [2.9, 6.9, 12.4, 17.6]) {
    caja(x - 0.08, x + 0.08, 13.75, 13.9, ZS - 0.12, ZS, 'metal', 0x6a6250);
  }

  // ---------- diamond security grille ----------
  function reja(a0, a1, y0, y1, z) {
    const h = y1 - y0, st = 0.26, t = 0.022;
    for (let c = a0 - h + st / 2; c < a1; c += st) {
      const u0 = Math.max(a0, c), u1 = Math.min(a1, c + h);
      if (u1 - u0 < 0.05) continue;
      const ya = y0 + (u0 - c), yb = y0 + (u1 - c);
      cuad([u0, ya, z], [u1, yb, z], [u1, yb + t, z], [u0, ya + t, z], 'metal', 0xe0ddd0);
      const yc = y1 - (u0 - c), yd = y1 - (u1 - c);
      cuad([u0, yc - t, z], [u1, yd - t, z], [u1, yd, z], [u0, yc, z], 'metal', 0xe0ddd0);
    }
  }

  // ---------- main facade, floor by floor ----------
  const bays = [[1.3, 3.8], [6.05, 8.3], [11.3, 13.5], [16.4, 18.9]];
  const vid = [
    [0x7d8b8a, 0x82908e, 0x59636a, 0x8c9694],
    [0x6d7778, 0x737d7d, 0x39434b, 0x8f9a96],
    [0x66727a, 0x8a9492, 0x424c55, 0xa0a8a2],
    [0x4c5862, 0x505c66, 0x5b676e, 0xb0b5ae],
    [0x4a5661, 0x4d5964, 0x505c66, 0xa3aaa6]
  ];
  for (let i = 0; i < 5; i++) {
    const s = sill(i), t = s + H, low = i === 0 ? 0 : sill(i - 1) + H;
    // projecting spandrels with dark sill
    for (const [a, b] of bays) {
      caja(a, b, low, s - 0.08, ZS, ZW, 'liso', CREMA);
      caja(a, b, s - 0.08, s, ZS - 0.06, ZW, 'liso', VERDE);
    }
    // left half
    ventana('frente', 1.36, 3.72, s, t, ZW, { vidrio: vid[i][0], marco: MARCO, nx: 3 });
    ventana('frente', 3.86, 4.95, s, t, ZW, { vidrio: vid[i][0], marco: MARCO, nx: 2 });
    ventana('frente', 5.42, 6.1, s, t, ZW, { vidrio: vid[i][1], marco: MARCO });
    ventana('frente', 6.16, 8.26, s, t, ZW, { vidrio: vid[i][1], marco: MARCO, nx: 3 });
    caja(3.8, 5.0, s - 0.08, s, ZW - 0.1, ZW, 'liso', VERDE);
    caja(5.38, 6.05, s - 0.08, s, ZW - 0.1, ZW, 'liso', VERDE);
    // right half
    ventana('frente', 11.34, 13.05, s, t, ZW, { vidrio: vid[i][2], marco: MARCO, nx: 2 });
    ventana('frente', 16.62, 18.85, s, t, ZW, { vidrio: vid[i][3], marco: MARCO, nx: 2 });
    ventana('frente', 13.25, 14.65, s + 0.1, t - 0.05, ZW, { vidrio: 0x3d4a50, marco: 0x4a5650, nx: 2 });
    ventana('frente', 15.05, 15.45, s + 0.1, t - 0.05, ZW, { vidrio: 0x35424a, marco: 0x4a5650 });
    ventana('frente', 15.65, 16.25, s + 0.5, t - 0.05, ZW, { vidrio: 0x4a5860, marco: 0x4a5650 });
    // dark green vertical fins over the service windows
    const z0 = 0.4, z1 = 0.54;
    for (let k = 0; k < 18; k++) {
      const x = 13.14 + k * 0.185;
      const b = (x < 13.52 || x > 16.34) ? s : s - 0.14;
      caja(x, x + 0.045, b, t - 0.02, z0, z1, 'metal', VERDE);
    }
    for (const y of [s + 0.12, t - 0.16]) {
      caja(13.12, 16.36, y, y + 0.04, z1 - 0.02, z1 + 0.03, 'metal', VERDE);
      for (const x of [13.14, 14.8, 16.3]) {
        caja(x, x + 0.04, y, y + 0.04, z1, ZW, 'metal', VERDE);
      }
    }
    // small vent in the recessed wall
    if (i > 0) {
      caja(14.05, 14.23, s - 0.72, s - 0.54, ZW - 0.03, ZW, 'metal', 0x8b8570);
    }
  }
  reja(1.4, 3.7, sill(1), sill(1) + H, ZW - 0.08);
  reja(3.88, 4.93, sill(1), sill(1) + H, ZW - 0.08);
  reja(5.44, 6.08, sill(1), sill(1) + H, ZW - 0.08);
  reja(6.18, 8.24, sill(1), sill(1) + H, ZW - 0.08);
  reja(11.36, 13.03, sill(0), sill(0) + H, ZW - 0.08);
  // downpipe on the recessed wall
  caja(14.82, 14.89, 0, 13.2, ZW - 0.06, ZW, 'liso', CREMA2);
  // wall lamps on the brick
  caja(9.6, 9.8, 4.0, 4.3, -0.16, 0, 'metal', 0x3a3836);
  caja(19.75, 19.93, 3.8, 4.1, -0.16, 0, 'metal', 0x3a3836);

  // ---------- front enclosure: green plinth and bar fence ----------
  caja(0, W, 0, 0.08, -1.4, ZW, 'concreto', 0x8d8b84);
  caja(0, W, 0, 0.85, -1.4, -1.22, 'liso', 0x2c4145);
  baranda('frente', 0.05, W - 0.05, 0.85, -1.3, { alto: 1.25, color: 0x1b1e1e, cada: 0.17 });

  // ---------- roof ----------
  const RY = 15.6, RZ = 8.4;
  inclinado(0, W, 14.12, 0.95, RY, RZ, 'liso', TEJA);
  inclinado(0, W, RY, RZ, 14.12, ZB, 'liso', TEJA);
  caja(0, W, RY - 0.08, RY + 0.06, RZ - 0.12, RZ + 0.12, 'liso', 0x39453e);
  for (const x of [0.01, W - 0.01]) {
    cuad([x, 14.08, 0.95], [x, 14.08, ZB], [x, RY, RZ + 0.04], [x, RY, RZ - 0.04], 'liso', CREMA2);
  }
  // roof tile ribs
  for (let k = 1; k < 34; k++) {
    const x = k * 0.6;
    if (x > 4 && x < 13) continue;
    inclinado(x - 0.04, x + 0.04, 14.15, 0.95, RY + 0.03, RZ, 'liso', 0x38443d);
  }
  // attic structures either side of the tower
  caja(4.1, 8.3, 14.0, 15.0, 1.1, 5.4, 'liso', CREMA2);
  caja(4.0, 6.9, 15.0, 15.08, 0.95, 5.6, 'liso', OSC);
  caja(6.9, 8.3, 15.0, 15.18, 0.85, 5.6, 'liso', OSC);
  ventana('frente', 4.2, 6.7, 14.38, 14.96, 1.1, { vidrio: 0x2f363a, marco: 0x4a3a32, nx: 4 });
  ventana('frente', 7.0, 8.26, 14.38, 14.96, 1.1, { vidrio: 0x2f363a, marco: 0x3a3532, nx: 2 });
  caja(11.3, 12.9, 14.0, 15.0, 1.1, 5.4, 'liso', CREMA2);
  caja(11.3, 12.75, 15.0, 15.16, 0.85, 5.6, 'liso', OSC);
  ventana('frente', 11.36, 12.6, 14.38, 14.96, 1.1, { vidrio: 0x2f363a, marco: 0x3a3532, nx: 2 });

  // antenna on the tower
  caja(9.93, 9.97, 15.5, 16.68, 1.2, 1.24, 'metal', 0x777a7c);
  caja(9.93, 10.75, 16.5, 16.53, 1.2, 1.23, 'metal', 0x777a7c);
  caja(9.93, 10.6, 15.8, 15.83, 1.2, 1.23, 'metal', 0x777a7c);
  for (const x of [10.2, 10.45, 10.7]) {
    caja(x, x + 0.02, 16.4, 16.62, 1.2, 1.23, 'metal', 0x777a7c);
  }

  // ---------- rear wing roof ----------
  techo(3.1, 17.1, ZB, ZF, 13.72, 'concreto', 0x77766f);
  caja(3.1, 3.3, 13.7, 14.1, ZB, ZF, 'liso', CREMA2);
  caja(16.9, 17.1, 13.7, 14.1, ZB, ZF, 'liso', CREMA2);
  caja(3.3, 16.9, 13.7, 14.1, ZF - 0.2, ZF, 'liso', CREMA2);
  caja(8.6, 11.6, 13.7, 15.3, 22, 26, 'ladrillo', LAD);
  caja(8.5, 11.7, 15.3, 15.42, 21.9, 26.1, 'concreto', 0x6f6e68);

  // ---------- rear and wing elevations ----------
  for (let i = 0; i < 5; i++) {
    const s = sill(i), t = s + H;
    for (const [a, b] of [[3.7, 6.1], [6.8, 8.2], [12.0, 13.4], [14.1, 16.5]]) {
      ventana('fondo', a, b, s, t, ZF, { vidrio: 0x5a666c, marco: MARCO, nx: 2 });
      caja(a - 0.05, b + 0.05, s - 0.08, s, ZF, ZF + 0.1, 'liso', VERDE);
    }
    for (const z of [18, 21.6, 27, 31.4]) {
      ventana('izq', z, z + 2, s, t, 3.1, { vidrio: 0x5a666c, marco: MARCO, nx: 2 });
      ventana('der', z, z + 2, s, t, 17.1, { vidrio: 0x5a666c, marco: MARCO, nx: 2 });
      caja(3.0, 3.1, s - 0.08, s, z - 0.05, z + 2.05, 'liso', VERDE);
      caja(17.1, 17.2, s - 0.08, s, z - 0.05, z + 2.05, 'liso', VERDE);
    }
    ventana('fondo', 0.8, 2.4, s, t, ZB, { vidrio: 0x5a666c, marco: MARCO, nx: 2 });
    ventana('fondo', 17.8, 19.4, s, t, ZB, { vidrio: 0x5a666c, marco: MARCO, nx: 2 });
  }
  caja(9.0, 11.2, 0, 14.1, ZF, ZF + 0.25, 'ladrillo', LAD);
}
