export const medidas = { ancho: 23.1, fondo: 13.3, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9694f, BR2 = 0x9a5c45, VE = 0x6c7d49, VE2 = 0x5c6c3e;
  const MA = 0x2f2a26, VI = 0x8797a0, VO = 0x4a545a, GR = 0x85827a, ME = 0x3b3632;
  const P = 2.7, N = 5, ZB = 13.2;

  // Volume with a flat roof and a brick parapet
  function bloque(x0, x1, z0, z1, h){
    const r = h - 0.55, t = 0.2;
    caja(x0, x1, 0, r, z0, z1, 'ladrillo', BR);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, r + 0.02, 'concreto', GR);
    caja(x0, x1, r, h, z0, z0 + t, 'ladrillo', BR);
    caja(x0, x1, r, h, z1 - t, z1, 'ladrillo', BR);
    caja(x0, x0 + t, r, h, z0 + t, z1 - t, 'ladrillo', BR);
    caja(x1 - t, x1, r, h, z0 + t, z1 - t, 'ladrillo', BR);
  }
  const HL = 14.2, HM = 13.9, HT = 13.9, HR = 13.5;
  bloque(1.1, 5.0, 0.07, ZB, HL);
  bloque(5.0, 9.0, 1.2, ZB, HM);
  bloque(9.0, 13.2, 2.9, ZB, HT);
  bloque(13.2, 22.55, 4.2, ZB, HR);

  // ---------- Left block, front: wide window + small window ----------
  for (let i = 0; i < N; i++){
    const y = i * P;
    if (i === 0){
      ventana('frente', 2.3, 3.4, 1.3, 2.2, 0.07, {vidrio: VO, marco: MA, nx: 5});
      ventana('frente', 3.9, 4.6, 1.3, 2.2, 0.07, {vidrio: VO, marco: MA, nx: 4});
    } else {
      ventana('frente', 2.3, 3.4, y + 0.95, y + 2.3, 0.07, {vidrio: VI, marco: MA, nx: 2});
      ventana('frente', 3.85, 4.6, y + 0.95, y + 2.2, 0.07, {vidrio: VI, marco: MA, nx: 2});
      pano('frente', 3.55, 3.73, y + 1.95, y + 2.15, 0.055, 'liso', 0x5d4437);
      pano('frente', 4.0, 4.2, y + 0.4, y + 0.6, 0.055, 'liso', 0x5d4437);
    }
  }

  // ---------- Left side: large green bay ----------
  const bx = 0.1, bz0 = 3.55, bz1 = 9.5;
  caja(bx, 1.1, 0, 2.5, bz0, bz1, 'ladrillo', BR);
  caja(bx, 1.1, 2.5, 13.05, bz0, bz1, 'liso', VE);
  cuad([bx, 13.05, bz0], [bx, 13.05, bz1], [1.1, 13.5, bz1], [1.1, 13.5, bz0], 'liso', VE2);
  cuad([bx, 13.05, bz0], [1.1, 13.05, bz0], [1.1, 13.5, bz0], [1.1, 13.5, bz0], 'liso', VE);
  cuad([bx, 13.05, bz1], [1.1, 13.05, bz1], [1.1, 13.5, bz1], [1.1, 13.5, bz1], 'liso', VE);
  for (let i = 0; i < N; i++){
    const y = i * P;
    const y0 = y + 0.85, y1 = y + 2.35;
    ventana('izq', bz0 + 0.08, 6.5, y0, y1, bx, {vidrio: VI, marco: MA, nx: 2});
    ventana('izq', 6.55, bz1 - 0.08, y0, y1, bx, {vidrio: VI, marco: MA, nx: 2});
    if (i > 0){
      ventana('frente', bx + 0.06, 1.04, y0, y1, bz0, {vidrio: VI, marco: MA, nx: 2});
      ventana('fondo', bx + 0.06, 1.04, y0, y1, bz1, {vidrio: VI, marco: MA});
      caja(bx - 0.05, 1.1, y1 + 0.02, y1 + 0.09, bz0 - 0.05, bz1 + 0.05, 'liso', VE2);
    }
  }

  // ---------- Middle section: green bay column ----------
  caja(5.9, 8.2, 0, 2.6, 0.75, 1.2, 'ladrillo', BR);
  caja(5.9, 8.2, 2.6, 13.25, 0.75, 1.2, 'liso', VE);
  for (let i = 0; i < N; i++){
    const y = i * P, y0 = y + 0.85, y1 = y + 2.45;
    ventana('frente', 5.96, 8.14, y0, y1, 0.75, {vidrio: i === 0 ? VO : VI, marco: MA, nx: i === 0 ? 6 : 3});
    if (i > 0){
      ventana('izq', 0.79, 1.17, y0, y1, 5.9, {vidrio: VI, marco: MA, grosor: 0.05});
      ventana('der', 0.79, 1.17, y0, y1, 8.2, {vidrio: VI, marco: MA, grosor: 0.05});
    }
    if (i === 1 || i === 4)
      baranda('frente', 5.96, 8.14, y0, 0.68, {alto: 0.75, color: i === 4 ? 0xd8d6d0 : ME, cada: 0.16});
  }
  // Downpipe in the inner corner
  caja(5.05, 5.17, 0, 13.6, 1.08, 1.2, 'metal', 0x4a3f38);

  // ---------- Entrance tower with the tall arched recess ----------
  const ax0 = 9.4, ax1 = 10.9, zf = 1.7, zr = 2.9, ys = 11.45, R = 0.75, cx = 10.15;
  caja(9.0, ax0, 0, HT, zf, zr, 'ladrillo', BR);
  caja(ax1, 13.2, 0, HT, zf, zr, 'ladrillo', BR);
  caja(ax0, ax1, 2.45, 4.2, zf, zr, 'ladrillo', BR);
  cuad([ax0, 2.45, zf], [ax1, 2.45, zf], [ax1, 2.45, zr], [ax0, 2.45, zr], 'liso', 0x5a463c);
  caja(ax0, ax1, ys + R, HT, zf, zr, 'ladrillo', BR);
  const S = 12;
  for (let k = 0; k < S; k++){
    const a = Math.PI * (1 - k / S), b = Math.PI * (1 - (k + 1) / S);
    const xa = cx + R * Math.cos(a), ya = ys + R * Math.sin(a);
    const xb = cx + R * Math.cos(b), yb = ys + R * Math.sin(b);
    cuad([xa, ya, zf], [xb, yb, zf], [xb, ys + R, zf], [xa, ys + R, zf], 'ladrillo', BR);
    cuad([xa, ya, zf], [xb, yb, zf], [xb, yb, zr], [xa, ya, zr], 'ladrillo', BR2);
    // Brick ring outlining the arch
    const q = (R + 0.2) / R;
    cuad([xa, ya, zf - 0.015], [xb, yb, zf - 0.015],
      [cx + (xb - cx) * q, ys + (yb - ys) * q, zf - 0.015],
      [cx + (xa - cx) * q, ys + (ya - ys) * q, zf - 0.015], 'ladrillo', BR2);
  }
  // Back of the recess: green bands and windows
  for (let i = 2; i < N; i++){
    const y = i * P;
    caja(ax0, ax1, y - 0.2, y + 0.85, zr - 0.14, zr, 'liso', VE);
    ventana('frente', ax0 + 0.03, ax1 - 0.03, y + 0.88, Math.min(y + 2.35, 12.0) - (i === 4 ? 0.35 : 0), zr, {vidrio: VO, marco: MA, nx: 2});
  }
  // Slanted glazing at the foot of the arch
  ventana('frente', ax0, ax1, 4.2, 5.25, zf + 0.08, {vidrio: VO, marco: MA, nx: 4});
  cuad([ax0, 5.25, zf + 0.08], [ax1, 5.25, zf + 0.08], [ax1, 6.2, zr], [ax0, 6.2, zr], 'vidrio', VO);
  for (let k = 0; k <= 4; k++){
    const x = ax0 + (ax1 - ax0 - 0.06) * k / 4;
    cuad([x, 5.27, zf + 0.07], [x + 0.06, 5.27, zf + 0.07], [x + 0.06, 6.23, zr - 0.01], [x, 6.23, zr - 0.01], 'metal', MA);
  }
  // Recessed entrance door
  ventana('frente', ax0 + 0.03, ax1 - 0.03, 0.03, 2.42, zr, {vidrio: 0x2b2f31, marco: MA, nx: 2});
  // Street number
  aviso('frente', 11.2, 12.8, 3.1, 3.5, zf - 0.02, '141-18', {fondo: BR, tinta: 0x2f2c26});
  aviso('frente', 12.15, 12.5, 3.55, 3.88, zf - 0.02, 'O', {fondo: BR, tinta: 0x2f2c26});
  // Security lights
  caja(11.75, 11.92, 2.5, 2.6, zf - 0.1, zf, 'liso', 0xe4e2dc);
  caja(12.95, 13.15, 2.5, 2.62, zf - 0.15, zf, 'liso', 0xe4e2dc);

  // Tower return: green strip with narrow windows
  caja(13.2, 13.26, 0.6, 13.1, 2.3, 3.1, 'liso', VE);
  for (let i = 0; i < N; i++)
    ventana('der', 2.38, 3.02, i * P + 0.85, i * P + 2.3, 13.26, {vidrio: VO, marco: MA, saliente: 0.04});

  // ---------- Entrance canopy ----------
  const c0 = 5.1, c1 = 11.1, zc = 0.2;
  cuad([c0, 2.58, zc], [c1, 2.58, zc], [c1, 3.02, zf], [c0, 3.02, zf], 'metal', 0x54483f);
  caja(c0, c1, 2.48, 2.6, zc - 0.06, zc + 0.04, 'metal', ME);
  for (let k = 0; k <= 10; k++){
    const x = c0 + (c1 - c0 - 0.05) * k / 10;
    cuad([x, 2.61, zc], [x + 0.05, 2.61, zc], [x + 0.05, 3.05, zf], [x, 3.05, zf], 'metal', ME);
  }
  for (const x of [5.15, 8.5, 10.95])
    caja(x, x + 0.09, 0, 2.5, zc - 0.04, zc + 0.04, 'metal', ME);
  pano('frente', 10.6, 11.05, 2.4, 2.7, zc - 0.075, 'liso', 0xe0a92e);

  // ---------- Right wing, front ----------
  for (let i = 0; i < N; i++){
    const y = i * P, v = i === 0 ? VO : VI;
    ventana('frente', 13.8, 14.6, y + 1.2, y + 2.2, 4.2, {vidrio: VO, marco: MA});
    ventana('frente', 17.6, 19.4, y + 0.8, y + 2.3, 4.2, {vidrio: v, marco: MA, nx: 3});
    ventana('frente', 20.9, 22.5, y + 0.8, y + 2.3, 4.2, {vidrio: v, marco: MA, nx: 3});
    ventana('der', 4.25, 5.0, y + 0.8, y + 2.3, 22.55, {vidrio: v, marco: MA});
  }

  // ---------- Right side: green bay towards the back ----------
  const rx = 22.95, rz0 = 8.3, rz1 = 12.2;
  caja(22.55, rx, 0, 2.5, rz0, rz1, 'ladrillo', BR);
  caja(22.55, rx, 2.5, 13.05, rz0, rz1, 'liso', VE);
  for (let i = 0; i < N; i++){
    const y = i * P, y0 = y + 0.85, y1 = y + 2.35;
    ventana('der', rz0 + 0.06, rz1 - 0.06, y0, y1, rx, {vidrio: i === 0 ? VO : VI, marco: MA, nx: 4});
    if (i > 0){
      ventana('frente', 22.59, rx - 0.03, y0, y1, rz0, {vidrio: VI, marco: MA, grosor: 0.05});
      ventana('fondo', 22.59, rx - 0.03, y0, y1, rz1, {vidrio: VI, marco: MA, grosor: 0.05});
    }
  }

  // ---------- Back facade (inferred) ----------
  for (let i = 0; i < N; i++){
    const y = i * P;
    for (const [a, b, n] of [[2.0, 3.8, 3], [6.0, 7.8, 3], [14.2, 16.0, 3], [19.6, 21.4, 3]])
      ventana('fondo', a, b, y + 0.85, y + 2.3, ZB, {vidrio: VI, marco: MA, nx: n});
    for (const a of [4.5, 9.4, 12.0, 17.4])
      ventana('fondo', a, a + 0.75, y + 1.2, y + 2.2, ZB, {vidrio: VO, marco: MA});
  }

  // ---------- Rooftop TV antenna ----------
  caja(3.7, 3.76, 13.6, 15.7, 3.0, 3.06, 'metal', 0x77777a);
  caja(2.9, 4.6, 15.5, 15.54, 3.01, 3.05, 'metal', 0x77777a);
  for (let k = 0; k < 6; k++){
    const x = 2.95 + k * 0.31;
    caja(x, x + 0.03, 15.5, 15.54, 2.7, 3.36, 'metal', 0x77777a);
  }
}
