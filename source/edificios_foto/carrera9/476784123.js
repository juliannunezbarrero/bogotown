export const medidas = { ancho: 25.8, fondo: 16.2, alto: 18.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xc8aa86, BR2 = 0xd3ae84, BLANCO = 0xd9d6d1, CON = 0xaaa69c, GRIS = 0x85888c;
  const OSC = 0x34363a, VID = 0x8d9aa3, VOSC = 0x3c464c, MAR = 0x8b8d88, BAR = 0x85806a;
  const pisos = [3.2, 6.0, 8.8, 11.6], T = 14.4;
  const V = { vidrio: VID, marco: MAR };

  // ---------- LEFT BRICK VOLUME: recessed ground floor ----------
  caja(1.2, 12.5, 0, 3.2, 1.2, 12.1, 'ladrillo', BR);
  caja(1.1, 7.4, 0, 0.25, 1.05, 1.2, 'ladrillo', BR);
  ventana('frente', 1.25, 7.3, 0.25, 2.95, 1.2, { vidrio: VOSC, marco: OSC, nx: 3, ny: 3 });
  ventana('izq', 1.25, 5.2, 0.25, 2.95, 1.2, { vidrio: VOSC, marco: OSC, nx: 2, ny: 3 });
  caja(0.9, 1.25, 0, 3.2, 0.9, 1.25, 'metal', OSC);
  aviso('frente', 7.55, 9.05, 1.65, 2.35, 1.17, 'TAPYR', { fondo: BR, tinta: 0x2a2420 });
  ventana('frente', 9.3, 10.9, 0.05, 2.9, 1.2, { vidrio: VOSC, marco: 0x77736a, nx: 2, ny: 4 });
  caja(11.1, 12.5, 0, 3.2, 0.5, 1.2, 'ladrillo', BR);
  // grey canopy
  caja(0, 12.6, 3.0, 3.2, -0.9, 1.25, 'liso', GRIS);
  caja(0, 12.6, 3.14, 3.22, -0.94, -0.88, 'metal', 0x9a9da1);

  // upper core and brick skin
  caja(0.3, 12.5, 3.2, T, 0.3, 12.1, 'ladrillo', BR);
  caja(5.3, 6.0, 3.2, T, 0, 0.3, 'ladrillo', BR);
  caja(11.3, 12.5, 3.2, T, 0, 0.3, 'ladrillo', BR);
  caja(0, 0.3, 3.2, T, 4.6, 12.1, 'ladrillo', BR);
  let prevG = 3.2, prevR = 3.2;
  for (let i = 0; i < 4; i++) {
    const b = pisos[i], g0 = b + 0.8, g1 = b + 2.5;
    // wrap-around corner window bands
    caja(0, 5.3, prevG, g0, 0, 0.3, 'ladrillo', BR);
    caja(0, 0.3, prevG, g0, 0.3, 4.6, 'ladrillo', BR);
    caja(0, 5.4, g0, g0 + 0.07, -0.07, 0.3, 'metal', 0x6d655b);
    caja(0, 0.3, g0, g0 + 0.07, 0.3, 4.65, 'metal', 0x6d655b);
    ventana('frente', 0.35, 5.27, g0 + 0.07, g1, 0.3, { vidrio: 0xa3adb3, marco: MAR, nx: 2 });
    ventana('izq', 0.35, 4.57, g0 + 0.07, g1, 0.3, { vidrio: 0xa3adb3, marco: MAR, nx: 2 });
    pano('frente', 0, 5.6, g1, g1 + 0.28, -0.012, 'ladrillo', BR2);
    prevG = g1;
    // service windows
    if (i < 3) {
      const r0 = b + 1.1, r1 = b + 2.2;
      caja(6.0, 11.3, prevR, r0, 0, 0.3, 'ladrillo', BR);
      caja(5.95, 11.35, r0, r0 + 0.06, -0.06, 0.3, 'metal', 0x6d655b);
      ventana('frente', 6.03, 7.5, r0 + 0.06, r1, 0.25, { vidrio: 0x74838b, marco: MAR, nx: 2 });
      caja(7.5, 8.7, r0 + 0.06, r1, 0.08, 0.3, 'concreto', CON);
      ventana('frente', 8.7, 11.27, r0 + 0.06, r1, 0.25, { vidrio: 0x74838b, marco: MAR, nx: 2 });
      pano('frente', 5.8, 11.5, r1, r1 + 0.26, -0.012, 'ladrillo', BR2);
      prevR = r1;
      for (const vx of [6.75, 11.0]) for (const vy of [b + 0.45, b + 2.6]) {
        caja(vx, vx + 0.36, vy, vy + 0.26, -0.03, 0, 'metal', 0x8e8371);
        for (let k = 0; k < 4; k++)
          pano('frente', vx + 0.04, vx + 0.32, vy + 0.035 + k * 0.055, vy + 0.06 + k * 0.055, -0.036, 'liso', 0x3b352d);
      }
    } else {
      caja(6.0, 11.3, prevR, g0, 0, 0.3, 'ladrillo', BR);
      caja(6.0, 8.6, g0, g1, 0, 0.3, 'ladrillo', BR);
      caja(8.55, 11.35, g0, g0 + 0.07, -0.07, 0.3, 'metal', 0x6d655b);
      ventana('frente', 8.63, 11.27, g0 + 0.07, g1, 0.3, { vidrio: 0xa3adb3, marco: MAR, nx: 2 });
      pano('frente', 8.4, 11.5, g1, g1 + 0.28, -0.012, 'ladrillo', BR2);
      prevR = g1;
    }
    // rest of the left side
    ventana('izq', 6.0, 7.8, b + 1.0, b + 2.4, 0.05, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('izq', 9.2, 11.0, b + 1.0, b + 2.4, 0.05, { vidrio: VID, marco: MAR, nx: 2 });
  }
  caja(0, 5.3, prevG, T, 0, 0.3, 'ladrillo', BR);
  caja(0, 0.3, prevG, T, 0.3, 4.6, 'ladrillo', BR);
  caja(6.0, 11.3, prevR, T, 0, 0.3, 'ladrillo', BR);
  aviso('frente', 0.8, 1.9, 7.35, 8.0, 0.22, '310 281 65 18', { fondo: 0xe8e8e6, tinta: 0x55585c });

  // ---------- REAR VOLUME ----------
  caja(0.8, 14.7, 0, T, 12.1, 16.1, 'ladrillo', BR);
  techo(0.8, 14.7, 12.1, 16.1, T + 0.02, 'concreto', 0x8f8c86);
  caja(0.8, 14.7, T, T + 0.5, 15.9, 16.1, 'ladrillo', BR);
  caja(0.8, 1.0, T, T + 0.5, 12.1, 15.9, 'ladrillo', BR);
  caja(14.5, 14.7, T, T + 0.5, 12.1, 15.9, 'ladrillo', BR);
  for (const b of pisos) {
    rejilla(1.6, 13.9, b + 0.9, b + 2.4, 4, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, 16.1, { vidrio: VID, marco: MAR, nx: 2 }), { margenX: 0.45, margenY: 0 });
    ventana('izq', 13.2, 15.0, b + 1.0, b + 2.4, 0.8, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('fondo', 15.7, 19.8, b + 0.9, b + 2.4, 12.1, { vidrio: VID, marco: MAR, nx: 3 });
  }

  // ---------- GLAZED STAIR STRIP ----------
  caja(12.5, 14.7, 0, 17.8, 0.45, 12.1, 'ladrillo', BR);
  caja(12.5, 14.7, 0, 0.25, 0.25, 0.45, 'concreto', CON);
  pano('frente', 12.5, 14.7, 0.25, 8.9, 0.4, 'vidrio', VOSC);
  pano('frente', 12.5, 14.7, 8.9, 17.7, 0.4, 'vidrio', 0x7d8b98);
  for (let k = 0; k <= 22; k++) {
    const y = 0.25 + k * 0.79;
    caja(12.5, 14.7, y, y + 0.055, 0.32, 0.45, 'metal', 0xa2a5a5);
  }
  caja(12.5, 12.56, 0.25, 17.7, 0.32, 0.45, 'metal', MAR);
  caja(14.64, 14.7, 0.25, 17.7, 0.32, 0.45, 'metal', MAR);
  caja(12.2, 14.9, 17.75, 17.95, 0.2, 12.1, 'concreto', 0x8b8379);

  // ---------- RIGHT VOLUME ----------
  caja(14.7, 20.8, 0, T, 0.7, 12.1, 'ladrillo', BR);
  caja(14.7, 15.45, 0, 17.6, 0.4, 0.7, 'ladrillo', BR);
  // ground floor garage grille
  function reja(a0, a1, y0, y1, p) {
    pano('frente', a0, a1, y0, y1, p - 0.02, 'liso', 0x17140f);
    const n = Math.round((y1 - y0) / 0.2);
    for (let k = 0; k <= n; k++) {
      const y = y0 + (y1 - y0 - 0.06) * k / n;
      caja(a0, a1, y, y + 0.06, p - 0.08, p, 'metal', 0x5a4c3c);
    }
    for (let k = 0; k <= 2; k++) {
      const x = a0 + (a1 - a0 - 0.06) * k / 2;
      caja(x, x + 0.06, y0, y1, p - 0.1, p, 'metal', 0x3a3128);
    }
  }
  reja(15.8, 19.3, 0.05, 2.7, 0.7);
  pano('frente', 15.45, 20.8, 2.72, 3.0, 0.685, 'ladrillo', BR2);
  // floor 2: balcony
  caja(15.3, 20.8, 3.15, 3.45, -0.4, 0.7, 'concreto', 0xb5ada0);
  ventana('frente', 15.8, 19.8, 3.45, 5.88, 0.7, { vidrio: 0xa0a4a2, marco: 0x5a5a55, nx: 3 });
  baranda('frente', 15.35, 20.75, 3.45, -0.34, { alto: 1.0, color: BAR, cada: 0.9 });
  baranda('izq', -0.34, 0.65, 3.45, 15.36, { alto: 1.0, color: BAR, cada: 0.5 });
  baranda('der', -0.34, 0.65, 3.45, 20.74, { alto: 1.0, color: BAR, cada: 0.5 });
  for (let k = 1; k <= 4; k++) {
    const y = 3.45 + k * 0.19;
    caja(15.35, 20.75, y, y + 0.025, -0.355, -0.33, 'metal', BAR);
  }
  aviso('frente', 16.35, 17.05, 4.65, 5.15, 0.62, 'SE ARRIENDA', { fondo: 0xf2f2f0, tinta: 0xc4262b });
  aviso('frente', 17.65, 18.2, 4.55, 5.1, 0.62, 'ARRIENDA', { fondo: 0xf2f2f0, tinta: 0xb02a6a });
  // floor 3: white box
  caja(15.45, 20.5, 5.9, 8.9, -0.5, 0.7, 'liso', BLANCO);
  ventana('frente', 16.3, 19.4, 7.05, 8.4, -0.5, { vidrio: 0x66757b, marco: MAR, nx: 3 });
  ventana('frente', 16.3, 19.4, 6.65, 7.05, -0.5, { vidrio: 0x66757b, marco: MAR, nx: 3 });
  // floor 4: recessed terrace
  caja(15.1, 20.8, 8.8, 9.05, -0.45, 0.7, 'concreto', CON);
  caja(14.85, 15.45, 8.3, 9.05, -0.1, 0.7, 'concreto', CON);
  caja(20.45, 20.8, 9.05, 9.6, -0.1, 0.7, 'concreto', CON);
  ventana('frente', 15.7, 19.8, 9.05, 11.4, 0.7, { vidrio: 0x5b5f60, marco: 0x55534e, nx: 3 });
  baranda('frente', 15.5, 20.75, 9.05, -0.38, { alto: 0.95, color: BAR, cada: 0.9 });
  baranda('der', -0.38, 0.65, 9.05, 20.74, { alto: 0.95, color: BAR, cada: 0.5 });
  for (let k = 1; k <= 4; k++) {
    const y = 9.05 + k * 0.18;
    caja(15.5, 20.75, y, y + 0.025, -0.395, -0.37, 'metal', BAR);
  }
  // floor 5: white frame with a recessed window
  caja(15.45, 20.5, 11.5, 12.15, -0.5, 0.7, 'liso', BLANCO);
  caja(15.45, 20.5, 14.05, 14.45, -0.5, 0.7, 'liso', BLANCO);
  caja(15.45, 15.85, 12.15, 14.05, -0.5, 0.7, 'liso', BLANCO);
  caja(20.0, 20.5, 12.15, 14.05, -0.5, 0.7, 'liso', BLANCO);
  caja(15.85, 20.0, 12.15, 14.05, -0.1, 0.7, 'liso', BLANCO);
  ventana('frente', 15.88, 19.97, 12.17, 14.03, -0.1, { vidrio: 0x99a5ac, marco: MAR, nx: 3 });
  baranda('frente', 15.87, 19.98, 12.15, -0.44, { alto: 0.65, color: BAR, cada: 0.8 });
  for (let k = 1; k <= 2; k++)
    caja(15.86, 19.99, 12.15 + k * 0.2, 12.175 + k * 0.2, -0.455, -0.43, 'metal', BAR);

  // right side wall windows
  for (let i = 0; i < 4; i++) {
    const b = pisos[i];
    if (i > 0) {
      ventana('der', 2.4, 3.3, b + 0.9, b + 2.4, 20.8, { vidrio: 0x6d7a80, marco: OSC, ny: 2 });
      ventana('der', 5.0, 7.6, b + 1.0, b + 2.4, 20.8, { vidrio: VID, marco: MAR, nx: 3 });
      ventana('der', 9.0, 11.0, b + 1.0, b + 2.4, 20.8, { vidrio: VID, marco: MAR, nx: 2 });
    } else {
      ventana('der', 3.4, 7.0, 3.4, 5.6, 20.8, { vidrio: VID, marco: MAR, nx: 3 });
    }
  }

  // ---------- LOW RIGHT WING ----------
  caja(20.8, 25.7, 0, 3.3, 2.65, 12.1, 'ladrillo', BR);
  techo(20.8, 25.7, 2.65, 12.1, 3.32, 'concreto', 0x9a8f80);
  caja(20.8, 25.7, 3.1, 4.4, 2.55, 2.8, 'ladrillo', BR);
  caja(25.45, 25.7, 3.3, 4.4, 2.8, 12.1, 'ladrillo', BR);
  caja(20.8, 25.45, 3.3, 4.4, 11.85, 12.1, 'ladrillo', BR);
  caja(24.9, 25.7, 3.3, 5.5, 2.55, 3.3, 'ladrillo', BR);
  pano('frente', 20.8, 25.7, 3.1, 3.35, 2.535, 'ladrillo', BR2);
  baranda('frente', 20.85, 24.88, 4.4, 2.68, { alto: 1.0, color: MAR, vidrio: 0x9aa6a4 });
  reja(21.2, 24.4, 0.05, 2.7, 2.65);
  ventana('fondo', 21.8, 24.6, 1.0, 2.4, 12.1, { vidrio: VID, marco: MAR, nx: 2 });

  // ---------- PENTHOUSE AND TERRACES ----------
  techo(0, 12.5, 0, 12.1, T + 0.02, 'concreto', 0x9a8f80);
  techo(14.7, 20.8, 0.7, 12.1, T + 0.02, 'concreto', 0x9a8f80);
  caja(0, 12.5, T, T + 0.1, -0.08, 0.35, 'metal', 0x6d655b);
  caja(0, 0.25, T, T + 0.35, 0.35, 12.1, 'ladrillo', BR);
  baranda('frente', 0.1, 8.0, T + 0.1, 0.1, { alto: 0.8, color: BAR, cada: 1.0 });
  baranda('izq', 0.1, 12.0, T + 0.35, 0.1, { alto: 0.6, color: BAR, cada: 1.2 });

  // penthouse body with a sloping slab roof, high edge toward the street
  function atico(x0, x1, z0, z1, rx0, rx1, rz0, colorMuro, mat) {
    const yf = 18.3, yb = 17.1, rz1 = 12.1;
    const yy = z => yf + (yb - yf) * (z - rz0) / (rz1 - rz0);
    caja(x0, x1, T, 17.05, z0, z1, mat, colorMuro);
    cuad([x0, 17.05, z0], [x1, 17.05, z0], [x1, yy(z0), z0], [x0, yy(z0), z0], mat, colorMuro);
    for (const x of [x0, x1])
      cuad([x, 17.05, z0], [x, 17.05, z1], [x, yy(z1), z1], [x, yy(z0), z0], mat, colorMuro);
    cuad([x0, 17.05, z1], [x1, 17.05, z1], [x1, yy(z1), z1], [x0, yy(z1), z1], mat, colorMuro);
    const e = 0.25, R = 0x4a4a4f;
    cuad([rx0, yf, rz0], [rx1, yf, rz0], [rx1, yb, rz1], [rx0, yb, rz1], 'liso', R);
    cuad([rx0, yf + e, rz0], [rx1, yf + e, rz0], [rx1, yb + e, rz1], [rx0, yb + e, rz1], 'metal', 0x6a6c70);
    cuad([rx0, yf, rz0], [rx1, yf, rz0], [rx1, yf + e, rz0], [rx0, yf + e, rz0], 'metal', 0x5b5c61);
    cuad([rx0, yb, rz1], [rx1, yb, rz1], [rx1, yb + e, rz1], [rx0, yb + e, rz1], 'metal', 0x5b5c61);
    for (const x of [rx0, rx1])
      cuad([x, yf, rz0], [x, yb, rz1], [x, yb + e, rz1], [x, yf + e, rz0], 'metal', 0x5b5c61);
  }
  atico(1.4, 8.6, 2.4, 11.9, 0.7, 8.9, 0.5, BR, 'ladrillo');
  ventana('frente', 1.7, 8.2, T + 0.05, 17.2, 2.4, { vidrio: 0x75828a, marco: MAR, nx: 5 });
  ventana('izq', 2.8, 7.2, T + 0.05, 16.8, 1.4, { vidrio: 0x75828a, marco: MAR, nx: 3 });
  ventana('izq', 8.6, 10.8, T + 0.9, 16.6, 1.4, { vidrio: 0x75828a, marco: MAR, nx: 2 });
  ventana('fondo', 2.4, 7.6, T + 0.6, 16.7, 11.9, { vidrio: VID, marco: MAR, nx: 4 });

  // middle part: slanted window wall, brick terrace edge and round column
  caja(8.6, 12.5, T, 17.0, 2.2, 11.9, 'ladrillo', BR);
  cuad([8.9, T, 2.2], [12.5, T, 0.8], [12.5, 17.0, 0.8], [8.9, 17.0, 2.2], 'ladrillo', BR);
  cuad([9.2, T + 0.5, 2.04], [11.6, T + 0.5, 1.11], [11.6, 16.5, 1.11], [9.2, 16.5, 2.04], 'vidrio', 0x93a0a8);
  for (const t of [0, 0.5, 1]) {
    const x = 9.2 + 2.4 * t, z = 2.04 - 0.93 * t;
    caja(x - 0.035, x + 0.035, T + 0.5, 16.5, z - 0.05, z + 0.05, 'metal', MAR);
  }
  caja(8.1, 12.5, 16.9, 17.55, 0.2, 11.9, 'ladrillo', BR);
  caja(8.05, 12.5, 17.55, 17.62, 0.15, 11.9, 'concreto', 0x8b8379);
  baranda('frente', 8.95, 12.2, 17.62, 0.3, { alto: 0.4, color: MAR, cada: 1.0 });
  caja(8.55, 8.85, T, 16.9, 0.55, 0.85, 'concreto', CON);
  caja(8.6, 8.8, T, 16.9, 0.5, 0.9, 'concreto', CON);

  // right penthouse
  atico(15.2, 20.3, 1.9, 11.9, 14.95, 20.7, 0.1, BLANCO, 'liso');
  ventana('frente', 15.5, 19.9, T + 0.05, 17.0, 1.9, { vidrio: 0x75828a, marco: MAR, nx: 3 });
  ventana('der', 3.0, 6.6, T + 0.6, 16.7, 20.3, { vidrio: VID, marco: MAR, nx: 3 });
  ventana('der', 8.0, 10.4, T + 0.9, 16.6, 20.3, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('fondo', 16.0, 19.6, T + 0.6, 16.7, 11.9, { vidrio: VID, marco: MAR, nx: 3 });
  baranda('frente', 15.5, 20.45, 14.45, -0.42, { alto: 0.85, color: BAR, cada: 0.9 });
  baranda('der', -0.42, 1.8, 14.4, 20.45, { alto: 0.9, color: BAR, cada: 0.7 });
  for (let k = 1; k <= 3; k++)
    caja(15.5, 20.45, 14.45 + k * 0.2, 14.475 + k * 0.2, -0.435, -0.41, 'metal', BAR);

  // planters with greenery along the terrace edges
  function jardin(x0, x1, z0, y, n) {
    caja(x0, x1, y, y + 0.35, z0, z0 + 0.55, 'concreto', 0x8c7f6c);
    const w = (x1 - x0) / n, verdes = [0x7d8c3a, 0x68792f, 0x93a04a];
    for (let i = 0; i < n; i++) {
      const h = 0.75 + 0.22 * Math.sin(i * 2.3) + 0.13 * Math.sin(i * 5.1);
      const d = 0.05 * (i % 3);
      caja(x0 + i * w, x0 + (i + 1) * w, y + 0.35, y + 0.35 + h, z0 + d, z0 + 0.42 + d, 'liso', verdes[i % 3]);
    }
  }
  jardin(0.8, 7.9, 0.4, T, 26);
  jardin(16.0, 20.1, -0.25, 14.45, 15);
}
