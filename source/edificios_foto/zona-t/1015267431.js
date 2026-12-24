export const medidas = { ancho: 12.2, fondo: 30.3, alto: 17.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa4573c, LAD2 = 0x96492f, LAD3 = 0xb0654a, SARD = 0x8c452f;
  const MARCO = 0x3a3128, BLANCO = 0xdedcd6, NEGRO = 0x1b1b1d, CONC = 0xa39a8b;
  const V1 = 0x2c3034, V2 = 0x383b3e, V3 = 0x1f2326, CORT = 0x73726d;
  const TOP = 17.5, AZ = 17.05;

  // ---------- main volumes ----------
  // front block
  const FX0 = 0.5, FX1 = 10.6, FP = 0.3, FG = 0.6, FB = 11.5;
  caja(FX0, FX1, 6.2, AZ, FG, FB, 'ladrillo', LAD);
  caja(FX0, FX1, 0, 6.2, 2.2, FB, 'ladrillo', LAD);
  // rear block (second street)
  const BX0 = 2.0, BX1 = 11.9, BA = 18.4, BG = 29.2, BP = 29.5;
  caja(BX0, BX1, 3.5, AZ, BA, BG, 'ladrillo', LAD);
  caja(BX0, BX1, 0, 3.5, BA, 24, 'ladrillo', LAD);
  // connecting core
  caja(4.75, 7.6, 0, 17.2, FB, BA, 'ladrillo', LAD2);
  caja(7.6, 10.8, 0, AZ, 16.8, BA, 'ladrillo', LAD);

  // frame with a rectangular opening
  function marco(x0, x1, y0, y1, a0, a1, b0, b1, z0, z1, col) {
    caja(x0, a0, y0, y1, z0, z1, 'ladrillo', col);
    caja(a1, x1, y0, y1, z0, z1, 'ladrillo', col);
    caja(a0, a1, y0, b0, z0, z1, 'ladrillo', col);
    caja(a0, a1, b1, y1, z0, z1, 'ladrillo', col);
  }

  // ---------- curtain walls: n W W W n n W W W n ----------
  const mods = [0.45, 1.0667, 1.0667, 1.0667, 0.45, 0.45, 1.0667, 1.0667, 1.0667, 0.45];
  function cortina(cara, x0, y0, pisos, p, claros, abiertas) {
    const s = cara === 'frente' ? -1 : 1;
    const xs = [x0];
    for (let i = 0; i < mods.length; i++) xs.push(xs[i] + mods[i]);
    const ys = [y0];
    for (let r = 0; r < pisos * 2 - 1; r++) ys.push(ys[r] + (r % 2 ? 1.1 : 1.5));
    const xe = xs[10], ye = ys[ys.length - 1];
    for (let r = 0; r < ys.length - 1; r++) {
      for (let c = 0; c < 10; c++) {
        let col = r % 2 ? V2 : ((c * 3 + r) % 4 === 0 ? V3 : V1);
        if (claros.indexOf(r * 10 + c) >= 0) col = CORT;
        pano(cara, xs[c], xs[c + 1], ys[r], ys[r + 1], p + s * 0.015, 'vidrio', col);
      }
    }
    for (let i = 0; i <= 10; i++) {
      const g = (i === 0 || i === 10 || i === 5) ? 0.045 : 0.028;
      const a = Math.max(x0, xs[i] - g), b = Math.min(xe, xs[i] + g);
      caja(a, b, y0, ye, Math.min(p, p + s * 0.08), Math.max(p, p + s * 0.08), 'metal', MARCO);
    }
    for (let r = 0; r < ys.length; r++) {
      const a = Math.max(y0, ys[r] - 0.03), b = Math.min(ye, ys[r] + 0.03);
      caja(x0, xe, a, b, Math.min(p, p + s * 0.07), Math.max(p, p + s * 0.07), 'metal', MARCO);
    }
    // open casements, hinged at the top
    for (const k of abiertas) {
      const r = Math.floor(k / 10), c = k % 10;
      const a = xs[c] + 0.03, b = xs[c + 1] - 0.03, y1 = ys[r + 1] - 0.03, yb = ys[r] + 0.06;
      const zt = p + s * 0.07, zb = p + s * 0.36;
      cuad([a, yb, zb], [b, yb, zb], [b, y1, zt], [a, y1, zt], 'vidrio', 0x5b6064);
      cuad([a, yb, zb], [a, y1, zt], [a, y1, p], [a, yb, zb - s * 0.05], 'metal', MARCO);
      cuad([b, yb, zb], [b, y1, zt], [b, y1, p], [b, yb, zb - s * 0.05], 'metal', MARCO);
    }
    return [xs, ys];
  }

  // ---------- FRONT: upper brick frame ----------
  const fw0 = 1.45, fw1 = 9.65, fy0 = 7.3, fy1 = 16.6;
  marco(FX0, FX1, 6.2, TOP, fw0 - 0.36, fw1 + 0.36, fy0 - 0.36, fy1 + 0.36, FP, FG, LAD);
  marco(fw0 - 0.36, fw1 + 0.36, fy0 - 0.36, fy1 + 0.36, fw0 - 0.18, fw1 + 0.18, fy0 - 0.18, fy1 + 0.18, FP + 0.09, FG, LAD2);
  marco(fw0 - 0.18, fw1 + 0.18, fy0 - 0.18, fy1 + 0.18, fw0, fw1, fy0, fy1, FP + 0.18, FG, SARD);
  cortina('frente', fw0, fy0, 4, FG,
    [21, 22, 23, 26, 27, 28, 41, 42, 43, 44, 46, 47], [9, 20, 29, 49]);
  // soldier courses, coping and pale soffit edge
  caja(FX0, FX1, 6.22, 6.55, FP - 0.03, FP, 'ladrillo', LAD3);
  caja(FX0, FX1, TOP - 0.2, TOP, FP - 0.03, FP, 'ladrillo', SARD);
  caja(FX0, FX1, 6.1, 6.22, FP - 0.05, 2.2, 'concreto', 0xc2b9a9);
  aviso('frente', 4.4, 6.7, 6.62, 6.88, FP - 0.02, 'Edificio Lago 80', {fondo: 0x9c5038, tinta: 0xc39a5c});
  aviso('frente', 7.1, 8.9, 15.75, 16.4, FG - 0.09, 'ABOGADOS', {fondo: 0x596660, tinta: 0x58a06c});

  // ---------- FRONT: ground floor and mezzanine ----------
  const u = (a) => FX0 + a;
  // left bay
  caja(u(0), u(2.45), 0, 6.1, 0.6, 2.2, 'ladrillo', LAD);
  caja(u(0), u(0.32), 0, 6.1, FP, 0.6, 'ladrillo', LAD);
  caja(u(0.32), u(2.45), 5.95, 6.1, FP, 0.6, 'ladrillo', LAD);
  ventana('frente', u(0.32), u(2.45), 4.85, 5.95, 0.6, {vidrio: V1, marco: MARCO, nx: 2});
  ventana('frente', u(0.32), u(2.45), 4.1, 4.85, 0.6, {vidrio: V2, marco: MARCO, nx: 2});
  // stepped brick piers and lintel of the entrance portal
  caja(u(2.45), u(2.95), 0, 6.1, FP - 0.08, 2.2, 'ladrillo', LAD2);
  caja(u(6.95), u(7.45), 0, 6.1, FP - 0.08, 2.2, 'ladrillo', LAD2);
  caja(u(2.95), u(6.95), 5.6, 6.1, FP - 0.08, 2.2, 'ladrillo', LAD2);
  caja(u(2.62), u(2.95), 0, 5.9, FP - 0.14, FP - 0.08, 'ladrillo', LAD3);
  caja(u(6.95), u(7.28), 0, 5.9, FP - 0.14, FP - 0.08, 'ladrillo', LAD3);
  caja(u(2.95), u(6.95), 5.6, 5.9, FP - 0.14, FP - 0.08, 'ladrillo', LAD3);
  // central mezzanine glazing
  caja(u(2.95), u(6.95), 3.5, 5.6, 0.5, 2.2, 'liso', 0x3b332b);
  const cx = [2.95, 4.95, 5.85, 6.95];
  for (let i = 0; i < 3; i++) {
    ventana('frente', u(cx[i]), u(cx[i + 1]), 4.9, 5.6, 0.5, {vidrio: i ? V1 : CORT, marco: MARCO, nx: i ? 1 : 2});
    }
  ventana('frente', u(2.95), u(4.95), 3.62, 4.9, 0.5, {vidrio: V2, marco: MARCO});
  ventana('frente', u(4.95), u(6.95), 3.62, 4.9, 0.5, {vidrio: V2, marco: MARCO});
  caja(u(2.95), u(6.95), 3.46, 3.6, FP - 0.05, 0.5, 'metal', 0x8a7f6c);
  aviso('frente', u(4.9), u(5.45), 3.68, 3.98, 0.42, 'Kra 14', {fondo: 0x17140f, tinta: 0xd8b765});
  // entrance recess
  caja(u(2.95), u(6.95), 0, 0.5, FP, 2.2, 'concreto', 0x8f8578);
  caja(u(4.3), u(5.95), 0.5, 0.68, 1.1, 2.2, 'concreto', 0x4d544e);
  caja(u(4.3), u(5.95), 0.68, 0.86, 1.5, 2.2, 'concreto', 0x4d544e);
  pano('frente', u(2.95), u(6.95), 0.5, 3.46, 2.18, 'liso', 0x40382f);
  ventana('frente', u(4.55), u(5.2), 0.86, 2.85, 2.17, {vidrio: V1, marco: 0x5b4a35, ny: 2});
  ventana('frente', u(5.2), u(5.85), 0.86, 2.85, 2.17, {vidrio: V1, marco: 0x5b4a35, ny: 2});
  ventana('frente', u(4.55), u(5.85), 2.85, 3.42, 2.17, {vidrio: V2, marco: 0x5b4a35});
  // shop door on the left of the recess and its glazed return
  caja(u(2.95), u(3.9), 0.5, 3.46, 0.55, 2.18, 'liso', NEGRO);
  ventana('frente', u(3.0), u(3.85), 0.52, 2.65, 0.55, {vidrio: V1, marco: MARCO, nx: 2});
  ventana('frente', u(3.0), u(3.85), 2.7, 3.42, 0.55, {vidrio: V3, marco: MARCO});
  ventana('der', 0.65, 2.1, 1.1, 3.4, u(3.9), {vidrio: V2, marco: MARCO, nx: 2});
  caja(u(3.9), u(4.3), 0.5, 1.1, 0.7, 2.18, 'liso', BLANCO);
  // right side panel with papered glass
  caja(u(5.95), u(6.95), 0.5, 3.46, 0.5, 2.18, 'liso', 0x4a3f31);
  ventana('frente', u(6.0), u(6.92), 2.6, 3.42, 0.5, {vidrio: V1, marco: 0x5b4a35});
  ventana('frente', u(6.0), u(6.92), 1.55, 2.6, 0.5, {vidrio: 0xc3c4c0, marco: 0x5b4a35});
  ventana('frente', u(6.0), u(6.92), 0.55, 1.55, 0.5, {vidrio: 0xb9bab6, marco: 0x5b4a35});
  // right bay
  caja(u(7.45), u(10.1), 0, 6.1, 0.6, 2.2, 'ladrillo', LAD);
  caja(u(9.65), u(10.1), 0, 6.1, FP, 0.6, 'ladrillo', LAD);
  caja(u(7.45), u(9.65), 0, 0.95, FP, 0.6, 'ladrillo', LAD);
  const ry = [0.95, 3.1, 3.6, 4.9, 6.08];
  for (let i = 0; i < 4; i++) {
    ventana('frente', u(7.45), u(9.1), ry[i], ry[i + 1], 0.6, {vidrio: i === 0 ? 0x8b8d8c : (i % 2 ? V3 : V1), marco: MARCO});
    ventana('frente', u(9.1), u(9.65), ry[i], ry[i + 1], 0.6, {vidrio: i === 0 ? 0x8b8d8c : V2, marco: MARCO});
  }
  // white security grille
  for (let i = 0; i <= 14; i++) {
    const x = u(7.49) + i * 0.15;
    caja(x - 0.012, x + 0.012, 0.95, 3.2, 0.44, 0.48, 'metal', 0xe2e2de);
  }
  for (let j = 0; j < 5; j++) {
    const y = 0.97 + j * 0.53;
    caja(u(7.45), u(9.65), y, y + 0.035, 0.42, 0.45, 'metal', 0xe2e2de);
  }
  for (let i = 0; i < 14; i++) {
    const x = u(7.49) + i * 0.15, y = 1.23 + (i % 4) * 0.53;
    pano('frente', x, x + 0.15, y, y + 0.05, 0.435, 'metal', 0xe2e2de);
  }
  aviso('frente', u(9.72), u(10.02), 2.35, 2.55, FP - 0.02, '79-26', {fondo: 0xe6e6e2, tinta: 0x444444});

  // black shopfront box
  caja(u(0), u(2.92), 0.3, 4.1, -0.1, 0.6, 'liso', NEGRO);
  ventana('frente', u(0.08), u(1.8), 0.95, 3.0, -0.1, {vidrio: 0x3b3d40, marco: 0x0f0f10, nx: 1});
  aviso('frente', u(0.35), u(2.2), 3.3, 3.8, -0.13, 'PICO', {fondo: 0x1b1b1d, tinta: 0xf2f2f2});
  for (let i = 1; i < 4; i++) caja(u(1.9), u(2.9), 0.3 + i * 0.9, 0.32 + i * 0.9, -0.115, -0.1, 'metal', 0x333336);

  // entrance steps and raised terrace
  for (let i = 0; i < 3; i++) {
    const z0 = -1.4 + i * 0.4, h = 0.17 * (i + 1);
    caja(FX0, u(7.3), 0, h, z0, FP, 'concreto', CONC);
    techo(FX0 + 0.05, u(7.25), z0 + 0.12, FP - 0.15, h + 0.006, 'ladrillo', 0x9b5a4a);
  }
  caja(u(7.3), FX1, 0, 0.35, -1.4, FP, 'concreto', CONC);
  techo(u(7.35), FX1 - 0.25, -1.25, FP - 0.05, 0.356, 'ladrillo', 0x9b5a4a);
  caja(FX1 - 0.22, FX1, 0.35, 0.6, -1.2, FP, 'concreto', CONC);

  // ---------- REAR STREET FACADE ----------
  const bw0 = 2.85, bw1 = 11.05, by0 = 4.7, by1 = 16.6;
  marco(BX0, BX1, 3.5, TOP, bw0 - 0.36, bw1 + 0.36, by0 - 0.36, by1 + 0.36, BG, BP, LAD);
  marco(bw0 - 0.36, bw1 + 0.36, by0 - 0.36, by1 + 0.36, bw0 - 0.18, bw1 + 0.18, by0 - 0.18, by1 + 0.18, BG, BP - 0.09, LAD2);
  marco(bw0 - 0.18, bw1 + 0.18, by0 - 0.18, by1 + 0.18, bw0, bw1, by0, by1, BG, BP - 0.18, SARD);
  cortina('fondo', bw0, by0, 5, BG,
    [2, 21, 22, 23, 24, 62, 67, 86, 87, 88], [49, 45, 89]);
  caja(BX0, BX1, 3.5, 3.82, BP, BP + 0.03, 'ladrillo', LAD3);
  caja(BX0, BX1, TOP - 0.2, TOP, BP, BP + 0.03, 'ladrillo', SARD);
  aviso('fondo', 4.55, 5.25, 10.55, 11.0, BG + 0.09, 'ARRIENDO', {fondo: 0xd9d6cf, tinta: 0xb8452f});
  aviso('fondo', 3.5, 4.2, 13.2, 13.6, BG + 0.09, 'ARRIENDO', {fondo: 0xd9d6cf, tinta: 0xb8452f});
  pano('fondo', 5.55, 6.15, 5.05, 5.75, BG + 0.03, 'liso', 0x2f7a4b);
  pano('fondo', 3.5, 4.1, 5.05, 5.75, BG + 0.03, 'liso', 0x2f7a4b);

  // parking opening (left as seen from the rear street)
  caja(11.65, BX1, 0, 3.5, 24, BP, 'ladrillo', LAD);
  pano('fondo', 7.5, 11.65, 0, 3.5, 24.02, 'liso', 0xcfcabd);
  pano('fondo', 7.5, 11.65, 1.2, 1.32, 24.04, 'liso', 0xd19a2e);
  pano('fondo', 7.5, 11.65, 1.08, 1.2, 24.04, 'liso', 0x222222);
  pano('izq', 24.02, 29.3, 0, 3.5, 11.63, 'liso', 0xcfcabd);
  ventana('fondo', 9.6, 10.6, 2.7, 3.2, 24.03, {vidrio: V3, marco: MARCO, nx: 2});
  caja(8.85, 9.15, 0, 3.5, 25.6, 25.9, 'liso', BLANCO);
  caja(8.83, 9.17, 0.9, 1.15, 25.58, 25.92, 'liso', 0xd19a2e);
  techo(BX0 + 0.9, 11.65, 24, 29.4, 0.03, 'concreto', 0x8f8674);

  // gate with diagonal timber slats
  const gz = 29.05;
  caja(7.5, 8.8, 0, 3.5, gz - 0.08, gz, 'liso', 0x2a1712);
  for (let k = 0; k < 13; k++) {
    const yl = 0.35 + k * 0.34;
    let t0 = 0, t1 = 1;
    const d = 1.15, h = 0.2;
    if (yl + h > 3.45) t0 = (yl + h - 3.45) / d;
    if (yl - d < 0.05) t1 = (yl - 0.05) / d;
    if (t1 - t0 < 0.05) continue;
    const xa = 8.78 - 1.26 * t0, xb = 8.78 - 1.26 * t1, ya = yl - d * t0, yb = yl - d * t1;
    cuad([xa, ya, gz + 0.02], [xb, yb, gz + 0.02], [xb, yb + h, gz + 0.02], [xa, ya + h, gz + 0.02], 'liso', 0x7a3a2a);
  }
  caja(8.74, 8.84, 0, 3.5, gz - 0.1, gz + 0.05, 'metal', 0x5a281d);
  // folded leaf turning into the garage
  caja(8.8, 8.88, 0, 3.5, 27.9, gz - 0.08, 'liso', 0x6b3022);
  for (let i = 0; i < 6; i++) caja(8.88, 8.91, 0, 3.5, 27.95 + i * 0.17, 28.04 + i * 0.17, 'liso', 0x8a4633);

  // white wall with narrow window
  caja(6.0, 7.5, 0, 3.5, 24, 29.3, 'liso', BLANCO);
  ventana('fondo', 6.2, 6.7, 1.7, 3.45, 29.3, {vidrio: V3, marco: MARCO});
  aviso('fondo', 6.88, 7.4, 2.75, 3.3, 29.33, 'NO PARQUEAR', {fondo: 0xf0eeea, tinta: 0xb3261e});

  // recessed ramp bay
  caja(2.9, 6.0, 1.0, 3.5, 24, 27.4, 'liso', 0xd3d1cb);
  pano('fondo', 2.9, 6.0, 0, 1.0, 24.02, 'liso', 0x3a1f1a);
  pano('fondo', 4.9, 6.0, 0, 1.0, 27.2, 'liso', 0x4a231b);
  ventana('fondo', 4.3, 5.85, 2.55, 3.4, 27.4, {vidrio: V3, marco: 0x3a2020, nx: 8});
  aviso('fondo', 5.0, 5.5, 1.35, 1.9, 27.43, 'NO PARQUEAR', {fondo: 0xf0eeea, tinta: 0xb3261e});
  caja(2.9, 3.5, 0, 1.3, 24.2, 29.2, 'liso', BLANCO);
  caja(BX0, 2.9, 0, 3.5, 24, 29.35, 'liso', BLANCO);
  caja(2.9, 3.02, 1.3, 3.5, 28.7, 29.3, 'liso', 0xcac8c2);

  // ---------- inner courtyard elevations ----------
  for (let f = 0; f < 6; f++) {
    const y = 1.2 + f * 2.7;
    ventana('fondo', 1.2, 4.0, y, y + 1.4, FB, {vidrio: V1, marco: MARCO, nx: 3});
    ventana('fondo', 8.2, 10.1, y, y + 1.4, FB, {vidrio: V1, marco: MARCO, nx: 2});
    ventana('frente', 2.4, 4.3, y, y + 1.4, BA, {vidrio: V1, marco: MARCO, nx: 2});
    ventana('frente', 8.1, 10.4, y, y + 1.4, 16.8, {vidrio: V1, marco: MARCO, nx: 2});
    ventana('izq', 14.2, 15.4, y, y + 1.0, 4.75, {vidrio: V2, marco: MARCO});
    ventana('der', 13.4, 14.6, y, y + 1.0, 7.6, {vidrio: V2, marco: MARCO});
  }

  // ---------- roofs and parapets ----------
  const GR = 0x86817a;
  techo(FX0, FX1, FG, FB, AZ + 0.01, 'concreto', GR);
  caja(FX0, FX0 + 0.2, AZ, TOP, FG, FB, 'ladrillo', LAD);
  caja(FX1 - 0.2, FX1, AZ, TOP, FG, FB, 'ladrillo', LAD);
  caja(FX0 + 0.2, FX1 - 0.2, AZ, TOP, FB - 0.2, FB, 'ladrillo', LAD);
  techo(BX0, BX1, BA, BG, AZ + 0.01, 'concreto', GR);
  techo(7.6, 10.8, 16.8, BA, AZ + 0.01, 'concreto', GR);
  caja(BX0, BX0 + 0.2, AZ, TOP, BA, BG, 'ladrillo', LAD);
  caja(BX1 - 0.2, BX1, AZ, TOP, BA, BG, 'ladrillo', LAD);
  caja(BX0 + 0.2, BX1 - 0.2, AZ, TOP, BA, BA + 0.2, 'ladrillo', LAD);
  techo(4.75, 7.6, FB, BA, 17.21, 'concreto', 0x77726b);
  caja(5.2, 7.1, 17.2, 17.45, 12.8, 15.8, 'concreto', 0x9a948a);
  caja(3.0, 4.2, AZ, 17.4, 6.0, 7.2, 'metal', 0x9aa0a2);
  caja(7.6, 8.8, AZ, 17.4, 22.5, 23.7, 'metal', 0x9aa0a2);
}
