export const medidas = { ancho: 18.1, fondo: 46.7, alto: 31 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CLARO = 0xa8937a, OSCURO = 0x6f5e4d, MARRON = 0x5a4340, MARRON2 = 0x4a3330;
  const GRIS = 0x7d7d80, SHAFT = 0x656366, BANDA = 0x5b5656, NEGRO = 0x15161a, REJA = 0x26272b;
  const VID = 0x8fa3ae, VIDOSC = 0x2c353b, MARCO = 0x2b2b2e, ROOF = 0x8a8883;
  const H = 2.75, B = 8;
  const F = i => B + i * H;
  const R = u => 18 - u; // rear facade: distance from its left end -> x

  // box with a visible underside
  const cajaB = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };
  // wall layer with real openings; windows sit at the bottom of the recess
  const muro = (cara, a0, a1, y0, y1, p, d, m, c, ops) => {
    const z0 = cara === 'frente' ? p : p - d, z1 = cara === 'frente' ? p + d : p;
    const q = cara === 'frente' ? p + d - 0.02 : p - d + 0.02;
    let a = a0;
    for (const o of ops) {
      if (o[0] > a + 0.01) caja(a, o[0], y0, y1, z0, z1, m, c);
      if (o[2] > y0 + 0.01) caja(o[0], o[1], y0, o[2], z0, z1, m, c);
      if (o[3] < y1 - 0.01) cajaB(o[0], o[1], o[3], y1, z0, z1, 'concreto', BANDA);
      ventana(cara, o[0], o[1], o[2], o[3], q, { vidrio: VID, marco: MARCO, nx: o[4] || 1, ny: o[5] || 1 });
      a = o[1];
    }
    if (a < a1 - 0.01) caja(a, a1, y0, y1, z0, z1, m, c);
  };
  // roof surface with parapets
  const azotea = (x0, x1, z0, z1, y, h, c) => {
    techo(x0, x1, z0, z1, y + 0.03, 'concreto', ROOF);
    caja(x0, x1, y, y + h, z0, z0 + 0.2, 'ladrillo', c);
    caja(x0, x1, y, y + h, z1 - 0.2, z1, 'ladrillo', c);
    caja(x0, x0 + 0.2, y, y + h, z0 + 0.2, z1 - 0.2, 'ladrillo', c);
    caja(x1 - 0.2, x1, y, y + h, z0 + 0.2, z1 - 0.2, 'ladrillo', c);
  };

  // ───────── PODIUM ─────────
  caja(0, 18, 0, B, 1.5, 45.9, 'ladrillo', CLARO);
  caja(0, 18, 3, B, 0, 1.5, 'ladrillo', CLARO);
  cuad([0, 3, 0], [18, 3, 0], [18, 3, 1.5], [0, 3, 1.5], 'liso', 0xd5d2cb);
  techo(0, 7.1, 0.2, 32, B + 0.03, 'concreto', ROOF);
  caja(0, 7.1, B, 8.9, 0, 0.25, 'ladrillo', CLARO);
  caja(0, 0.2, B, 8.9, 0.25, 32, 'ladrillo', CLARO);

  // ───────── MAIN FRONT: GROUND FLOOR (Calle 104A) ─────────
  caja(0, 1.2, 0, 3, 0, 1.5, 'ladrillo', CLARO);
  caja(1.2, 6.3, 0, 3, 0.5, 1.5, 'liso', NEGRO);
  for (const x of [1.2, 3.68, 6.18]) caja(x, x + 0.12, 0, 3, 0.25, 0.5, 'metal', REJA);
  for (const y of [0.05, 1.1, 2.05, 2.88]) caja(1.32, 6.18, y, y + 0.11, 0.28, 0.5, 'metal', REJA);
  for (let k = 0; k < 22; k++) {
    const y = 0.2 + k * 0.122;
    caja(1.32, 6.18, y, y + 0.055, 0.36, 0.5, 'metal', REJA);
  }
  aviso('frente', 3.9, 4.35, 1.25, 1.5, 0.27, 'PRECAUCION', { fondo: 0xe9e6d2, tinta: 0x8a7a1c });
  pano('frente', 3.2, 3.62, 1.22, 1.38, 0.27, 'liso', 0xcfc9a8);
  // logo wall
  caja(6.3, 9.9, 0, 3, 0, 1.5, 'concreto', GRIS);
  const lx = 8.3, ly = 2.35, lr = 0.38;
  for (let k = 0; k < 8; k++) {
    const t0 = -Math.PI / 2 + k * Math.PI / 8, t1 = t0 + Math.PI / 8;
    const w0 = Math.max(0.02, Math.cos(t0) * lr), w1 = Math.max(0.02, Math.cos(t1) * lr);
    const y0 = ly + Math.sin(t0) * lr, y1 = ly + Math.sin(t1) * lr;
    cuad([lx - w0, y0, -0.02], [lx + w0, y0, -0.02], [lx + w1, y1, -0.02], [lx - w1, y1, -0.02], 'liso', 0xc3c3c3);
  }
  pano('frente', lx - 0.025, lx + 0.025, ly - 0.36, ly + 0.25, -0.03, 'liso', 0x55555a);
  for (let k = 0; k < 4; k++) {
    const y = ly - 0.16 + k * 0.1, w = 0.24 - k * 0.035;
    for (const s of [-1, 1])
      cuad([lx, y, -0.03], [lx + s * w, y + 0.12, -0.03], [lx + s * w, y + 0.17, -0.03], [lx, y + 0.04, -0.03], 'liso', 0x55555a);
  }
  aviso('frente', 7.0, 9.6, 1.4, 1.92, -0.02, 'ESSENA', { fondo: GRIS, tinta: 0xd0d0d0 });
  aviso('frente', 7.8, 8.8, 1.2, 1.39, -0.02, 'P A R K', { fondo: GRIS, tinta: 0xd0d0d0 });
  aviso('frente', 7.0, 9.6, 0.92, 1.17, -0.02, 'CALLE 104A No. 47A-06', { fondo: GRIS, tinta: 0x35353a });
  // recessed entrance
  ventana('frente', 9.9, 13.9, 0.05, 2.95, 1.48, { vidrio: VIDOSC, marco: MARCO, nx: 4, ny: 1 });
  caja(11.2, 11.45, 0, 3, 1.2, 1.5, 'liso', 0xc2542b);
  caja(13.9, 14.6, 0, 3, 0.02, 1.5, 'liso', 0xe2dfd8);
  caja(14.6, 18, 0, 3, 0, 1.5, 'concreto', GRIS);

  // ───────── MAIN FRONT: PROJECTING SLOTTED BOX ─────────
  const bx0 = 1.2, bx1 = 18.05, L = bx1 - bx0;
  cajaB(bx0, bx1, 2.95, 3.65, -0.9, 0, 'liso', MARRON);
  caja(bx0, bx1, 7.15, 7.8, -0.9, 0, 'liso', MARRON);
  pano('frente', bx0, bx1, 3.6, 7.2, -0.3, 'liso', NEGRO);
  const ranF = [0.055, 0.087, 0.138, 0.207, 0.259, 0.286, 0.354, 0.405, 0.434, 0.5, 0.552, 0.581,
    0.65, 0.704, 0.731, 0.786, 0.832, 0.864, 0.922, 0.97];
  let a = bx0;
  for (const t of ranF) {
    const c = bx0 + t * L;
    caja(a, c - 0.075, 3.65, 7.15, -0.9, 0, 'liso', MARRON);
    a = c + 0.075;
  }
  caja(a, bx1, 3.65, 7.15, -0.9, 0, 'liso', MARRON);
  pano('frente', bx0, bx1, 7.38, 7.41, -0.91, 'liso', 0x3d2c2a);
  pano('frente', bx0, bx1, 3.4, 3.43, -0.91, 'liso', 0x3d2c2a);

  // ───────── TOWER MASSING ─────────
  const T = 7.1;
  caja(T, 18, B, F(8), 1.8, 30, 'ladrillo', CLARO);
  azotea(T, 18, 1.8, 30, F(8), 0.6, CLARO);
  caja(T, 14.7, B, F(7), 30, 45.3, 'ladrillo', CLARO);
  caja(14.7, 18, B, F(4), 30, 45.8, 'ladrillo', CLARO);
  caja(10.3, 14.7, B, F(7), 45.3, 45.8, 'ladrillo', CLARO);
  azotea(10, 14.7, 30, 46.3, F(7), 0.65, OSCURO);
  techo(T, 10, 30, 40, F(7) + 0.03, 'concreto', ROOF);
  caja(T, T + 0.2, F(7), F(7) + 0.65, 30, 40, 'ladrillo', OSCURO);
  azotea(14.7, 18, 30, 46.3, F(4), 0.45, CLARO);
  baranda('fondo', 14.75, 17.95, F(4) + 0.45, 46.2, { alto: 0.6, color: MARCO, cada: 0.4 });
  baranda('der', 30.2, 46.2, F(4) + 0.45, 17.9, { alto: 0.6, color: MARCO, cada: 0.8 });
  // rooftop machine room
  caja(11, 15, F(8), 30.9, 12, 18, 'concreto', SHAFT);

  // ───────── MAIN FRONT: TOWER ─────────
  caja(T - 0.05, 10, B - 0.2, 31, 0.3, 6.5, 'concreto', SHAFT);
  caja(10, 10.6, B - 0.2, F(8), 1.0, 1.8, 'concreto', BANDA);
  caja(10.6, 14, B - 0.2, F(8), 0.6, 1.8, 'ladrillo', CLARO);
  caja(17.3, 18, B - 0.2, F(8) + 0.6, 0.3, 1.8, 'ladrillo', OSCURO);
  for (let i = 0; i < 8; i++) {
    const y = F(i);
    muro('frente', 10.6, 14, y, y + H, 0.3, 0.3, 'ladrillo', CLARO, [[12.95, 13.4, y + 0.75, y + 2.25]]);
    caja(10.58, 14.02, y - 0.1, y + 0.08, 0.27, 0.6, 'concreto', BANDA);
    ventana('frente', 10.03, 10.57, y + 0.7, y + 2.3, 0.98, { vidrio: VIDOSC, marco: MARCO });
    cajaB(14, 17.3, y - 0.22, y + 0.05, 0.3, 1.8, 'concreto', 0x8b8782);
    ventana('frente', 14.1, 17.2, y + 0.06, y + 2.35, 1.78, { vidrio: VID, marco: MARCO, nx: 3 });
    baranda('frente', 14.02, 17.28, y + 0.05, 0.38, { alto: 1.0, color: MARCO, vidrio: 0xa9c0c9 });
    pano('frente', T, 9.95, y - 0.03, y, 0.29, 'concreto', 0x4a484b);
  }
  cajaB(10, 18, F(8) - 0.15, F(8) + 0.6, 0.3, 1.8, 'ladrillo', CLARO);

  // ───────── REAR FRONT: GROUND FLOOR ─────────
  const Z = 45.9;
  pano('fondo', 0.5, 18, 0, 2.8, Z + 0.02, 'concreto', 0x85868a);
  ventana('fondo', R(6.9), R(0.8), 0.6, 2.05, Z + 0.03, { vidrio: VIDOSC, marco: 0x8b8b88, nx: 5 });
  caja(R(6.9), R(0.8), 2.05, 2.4, Z, Z + 0.09, 'metal', 0x77756f);
  for (let k = 0; k < 4; k++) pano('fondo', R(6.9), R(0.8), 2.1 + k * 0.08, 2.13 + k * 0.08, Z + 0.1, 'metal', 0x4c4b48);
  caja(R(7.75), R(7.45), 0.5, 2.4, Z, Z + 0.06, 'metal', 0x77756f);
  for (let k = 0; k < 12; k++) pano('fondo', R(7.72), R(7.48), 0.58 + k * 0.15, 0.63 + k * 0.15, Z + 0.07, 'metal', 0x4c4b48);
  pano('fondo', R(9.12), R(9.1), 0, 2.8, Z + 0.03, 'liso', 0x55565a);
  // pedestrian door
  caja(R(13.38), R(12.15), 0, 2.78, Z, Z + 0.05, 'concreto', 0x77756a);
  caja(R(13.25), R(12.28), 0.03, 2.7, Z, Z + 0.09, 'metal', 0x9b9ca2);
  caja(R(12.45), R(12.33), 1.18, 1.24, Z, Z + 0.15, 'metal', 0xd0d0d0);
  // vehicle gate
  const g0 = R(17.35), g1 = R(13.42), gm = (g0 + g1) / 2;
  pano('fondo', g0, g1, 0, 2.78, Z + 0.04, 'liso', NEGRO);
  for (const x of [g0, gm - 0.07, g1 - 0.13]) caja(x, x + 0.13, 0, 2.78, Z, Z + 0.2, 'metal', REJA);
  for (const y of [0.05, 1.35, 2.3, 2.67]) caja(g0, g1, y, y + 0.1, Z, Z + 0.17, 'metal', REJA);
  for (let k = 0; k < 20; k++) {
    const y = 0.2 + k * 0.122;
    caja(g0, g1, y, y + 0.055, Z, Z + 0.12, 'metal', REJA);
  }
  pano('fondo', gm + 0.12, gm + 0.55, 1.55, 1.82, Z + 0.19, 'liso', 0xd8d5c8);
  aviso('fondo', gm - 0.6, gm - 0.15, 1.5, 1.8, Z + 0.19, 'PRECAUCION', { fondo: 0xe6e4d8, tinta: 0x8a7a1c });
  caja(gm - 0.06, gm + 0.06, 2.78, 2.98, Z, Z + 0.25, 'liso', 0xb3261e);

  // ───────── REAR FRONT: BROWN SLANTED BELT AND SLOTTED BAND ─────────
  const ZB = 46.6;
  cuad([0.5, 2.8, Z + 0.06], [18, 2.8, Z + 0.06], [18, 5.6, ZB], [0.5, 5.6, ZB], 'liso', MARRON2);
  for (const x of [0.5, 18])
    cuad([x, 2.8, Z], [x, 2.8, Z + 0.06], [x, 5.6, ZB], [x, 5.6, Z], 'liso', MARRON2);
  cuad([0.5, 2.8, Z], [18, 2.8, Z], [18, 2.8, Z + 0.06], [0.5, 2.8, Z + 0.06], 'liso', MARRON2);
  caja(0.5, 18, 5.6, 5.95, Z, ZB, 'liso', MARRON);
  caja(0.5, 18, 7.85, 8.4, Z, ZB, 'liso', MARRON);
  pano('fondo', 0.5, 18, 5.9, 7.9, Z + 0.03, 'liso', NEGRO);
  pano('fondo', 0.5, 18, 8.02, 8.05, ZB + 0.01, 'liso', 0x35241f);
  pano('fondo', 0.5, 18, 5.8, 5.83, ZB + 0.01, 'liso', 0x35241f);
  // corner picture window
  caja(R(0.3), 18, 5.95, 7.85, Z, ZB, 'liso', MARRON);
  caja(R(2.15), R(0.3), 5.95, 7.85, Z, 46.45, 'liso', MARRON2);
  ventana('fondo', R(2.15), R(0.3), 5.95, 7.85, 46.47, { vidrio: 0xa3b0b5, marco: 0x8d8778, nx: 2, ny: 2 });
  const ranR = [172, 200, 250, 293, 320, 372, 440, 470, 500, 553, 625, 657, 715, 790, 824, 885, 966, 1000, 1037];
  let u = 2.15;
  ranR.forEach((px, k) => {
    const c = (px - 12) / 60;
    caja(R(c - 0.07), R(u), 5.95, 7.85, Z, ZB, 'liso', MARRON);
    if (k >= 3 && k <= 6) {
      caja(R(c + 0.07), R(c - 0.07), 5.95, 7.85, Z, 46.4, 'liso', 0x8696a2);
      pano('fondo', R(c + 0.07), R(c - 0.07), 5.95, 7.85, 46.42, 'vidrio', 0x9fb2c0);
    }
    u = c + 0.07;
  });
  caja(0.5, R(u), 5.95, 7.85, Z, ZB, 'liso', MARRON);

  // ribbed strip against the neighbour
  caja(0, 0.5, 0, 2.8, Z - 0.6, Z + 0.1, 'concreto', 0x7e807d);
  caja(0, 0.5, 2.8, 13.8, Z - 0.6, Z + 0.1, 'liso', 0x65503f);
  for (let k = 0; k < 4; k++) {
    const x = 0.02 + k * 0.125;
    caja(x, x + 0.07, 0, 2.8, Z + 0.1, Z + 0.22, 'concreto', 0x929490);
    caja(x, x + 0.07, 2.8, 13.8, Z + 0.1, Z + 0.22, 'liso', 0x806a57);
  }

  // ───────── REAR: STAIR SHAFT ─────────
  caja(T, 10, B, 30.7, 40, 45.35, 'concreto', SHAFT);
  for (let i = 1; i < 9; i++) pano('fondo', T, 10, F(i) - 0.03, F(i), 45.37, 'concreto', 0x454347);
  caja(10, 10.35, B, F(7), 45.2, 45.35, 'concreto', BANDA);

  // ───────── REAR: STEPPED BRICK BLOCK ─────────
  const tono = [CLARO, OSCURO, OSCURO, CLARO, CLARO, OSCURO, OSCURO];
  for (let i = 0; i < 7; i++) {
    const y = F(i), ops = [];
    const big = i === 0 ? [3.8, 4.75] : i < 3 ? [0.9, 1.85] : i < 5 ? [3.5, 4.6] : [4.9, 6.0];
    if (i < 4) ops.push([R(5.95), R(5.5), y + 0.75, y + 2.25, 1, 1]);
    ops.push([R(big[1]), R(big[0]), y + 0.4, y + 2.25, 2, 2]);
    const xe = i < 4 ? 18 : 14.7;
    muro('fondo', 10.3, xe, y, y + H, 46.3, 0.5, 'ladrillo', tono[i], ops);
    caja(10.28, xe, y + H - 0.14, y + H + 0.04, 45.8, 46.33, 'concreto', BANDA);
    ventana('izq', 45.5, 46.15, y + 0.75, y + 2.2, 10.29, { vidrio: VIDOSC, marco: MARCO });
    caja(9.75, 10.3, y + 2.3, y + 2.5, 45.3, 45.85, 'concreto', 0x4a484b);
  }

  // ───────── REAR: LOW 3-STOREY BLOCK ─────────
  caja(0.5, T, B, F(3), 32, 44.6, 'ladrillo', CLARO);
  caja(4.1, T, B, F(3), 44.6, 45.8, 'ladrillo', CLARO);
  for (let i = 0; i < 3; i++) {
    const y = F(i), c = i === 0 ? OSCURO : CLARO;
    const w = i === 0 ? [12.25, 13.45] : [11.3, 12.45];
    muro('fondo', 4.1, T, y, y + H, 46.3, 0.5, 'ladrillo', c, [[R(w[1]), R(w[0]), y + 0.4, y + 2.25, 2, 2]]);
    caja(4.08, T, y + H - 0.14, y + H + 0.04, 45.8, 46.33, 'concreto', BANDA);
    caja(0.5, 0.9, y, y + H, 44.6, 46.3, 'ladrillo', c);
    cajaB(0.9, 4.1, y - 0.15, y + 0.42, 44.6, 46.28, 'concreto', BANDA);
    ventana('fondo', 0.95, 4.05, y + 0.42, y + 2.45, 44.62, { vidrio: VID, marco: MARCO, nx: 3 });
    baranda('fondo', 0.92, 4.08, y + 0.42, 46.2, { alto: 0.95, color: MARCO, vidrio: 0xa9c0c9 });
  }
  cajaB(0.9, 4.1, F(3) - 0.2, F(3), 44.6, 46.3, 'concreto', BANDA);
  azotea(0.5, T, 32, 46.3, F(3), 0.7, CLARO);
  caja(0.5, 0.75, F(3) + 0.7, F(3) + 1.1, 44.8, 46.3, 'ladrillo', CLARO);

  // ───────── RIGHT SIDE (facing the park) ─────────
  pano('der', 1.5, 45.9, 0, 2.9, 18.01, 'concreto', GRIS);
  for (let k = 0; k < 7; k++) {
    const z = 5 + k * 5.6;
    ventana('der', z, z + 2.6, 0.7, 2.4, 18.02, { vidrio: VIDOSC, marco: MARCO, nx: 3 });
    ventana('der', z, z + 2.6, 4.4, 6.6, 18.0, { vidrio: VID, marco: MARCO, nx: 3 });
  }
  for (let i = 0; i < 8; i++) {
    const y = F(i);
    const fin = i < 4 ? 45.8 : 30;
    pano('der', 1.8, fin, y - 0.12, y + 0.06, 18.02, 'concreto', BANDA);
    for (let k = 0; k < 8; k++) {
      const z = 3.6 + k * 5.2;
      if (z + 3.9 > fin) continue;
      ventana('der', z, z + 1.9, y + 0.35, y + 2.3, 18.0, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
      ventana('der', z + 3.1, z + 3.6, y + 0.75, y + 2.25, 18.0, { vidrio: VID, marco: MARCO });
    }
    if (i >= 4 && i < 7) {
      pano('der', 30, 45.8, y + H - 0.12, y + H, 14.72, 'concreto', BANDA);
      for (let k = 0; k < 3; k++) {
        const z = 31.5 + k * 4.8;
        ventana('der', z, z + 2.4, y + 0.6, y + 2.3, 14.7, { vidrio: VID, marco: MARCO, nx: 2 });
      }
    }
  }

  // ───────── LEFT SIDE OF THE TOWER ─────────
  for (let i = 0; i < 8; i++) {
    const y = F(i);
    pano('izq', 6.5, 30, y - 0.12, y + 0.06, T - 0.02, 'concreto', BANDA);
    for (let k = 0; k < 4; k++) {
      const z = 8.2 + k * 5.5;
      ventana('izq', z, z + 2.0, y + 0.6, y + 2.3, T, { vidrio: VID, marco: MARCO, nx: 2 });
      ventana('izq', z + 3.4, z + 3.9, y + 0.75, y + 2.25, T, { vidrio: VID, marco: MARCO });
    }
    if (i >= 4 && i < 7) {
      pano('izq', 30, 40, y - 0.12, y + 0.06, T - 0.02, 'concreto', BANDA);
      ventana('izq', 32, 34, y + 0.6, y + 2.3, T, { vidrio: VID, marco: MARCO, nx: 2 });
      ventana('izq', 36.5, 38.5, y + 0.6, y + 2.3, T, { vidrio: VID, marco: MARCO, nx: 2 });
    }
  }
  // low block, windows over the podium terrace
  for (let i = 0; i < 3; i++) {
    const y = F(i);
    ventana('frente', 1.4, 3.2, y + 0.5, y + 2.3, 32, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('frente', 4.4, 6.2, y + 0.5, y + 2.3, 32, { vidrio: VID, marco: MARCO, nx: 2 });
  }
}
