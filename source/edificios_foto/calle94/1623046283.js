export const medidas = { ancho: 31.3, fondo: 31.5, alto: 22.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9694d, BR2 = 0x97593f, GR = 0x85836f, GD = 0x6d6b5c, VE = 0x2f4a3a;
  const NE = 0x1b1b1d, MA = 0x26262a, CO = 0x9a958a, RO = 0x6f6d68;
  const L = 0.15, R = 31.15, G = 3.7, H = 3.0, TOP = 19.2, PAR = 20.2;
  const ZF = 13.4, LOW = 16.2, LOWP = 17.2, ZR = 28.3, ZL = 31.2;
  const vid = [0xa9b5ba, 0x6f7f88, 0xbcc3c3, 0x55636c, 0x8d9ca4];
  const wy = i => G + 1.15 + H * i;
  const WH = 1.85;
  const win = (c, a0, a1, i, p, k, nx = 2) =>
    ventana(c, a0, a1, wy(i), wy(i) + WH, p, { vidrio: vid[(k * 3 + i * 2) % 5], marco: MA, nx: nx, ny: 1 });

  // ---------- GROUND FLOOR VOLUMES ----------
  caja(L, 22.5, 0, G, 1.2, ZR, 'ladrillo', BR2);
  caja(22.5, 30.9, 0, G, 0.4, ZR, 'ladrillo', BR2);
  caja(L, 16.1, 0, G, ZR, ZL, 'ladrillo', BR2);
  caja(L, 30.9, 0, 0.15, 0.05, 1.2, 'concreto', 0x8a7468);
  techo(12, 17, ZF, ZR, G + 0.02, 'concreto', RO);

  // ---------- UPPER FRONT BLOCK ----------
  caja(L, 30.5, G, TOP, 0.35, ZF, 'ladrillo', BR);
  caja(L, 11.9, G, TOP, 0, 0.35, 'ladrillo', BR);
  caja(17.7, R, G, TOP, 0, 0.35, 'ladrillo', BR);
  caja(11.9, 17.7, 15.95, TOP, 0, 0.35, 'ladrillo', BR);
  caja(30.5, R, G, TOP, 0.35, 10, 'ladrillo', BR);
  techo(L, R, 0, ZF, TOP + 0.02, 'concreto', RO);
  // parapet
  caja(L, R, TOP, PAR, 0, 0.3, 'ladrillo', BR);
  caja(L, L + 0.3, TOP, PAR, 0.3, ZF, 'ladrillo', BR);
  caja(R - 0.3, R, TOP, PAR, 0.3, 10, 'ladrillo', BR);
  caja(30.2, 30.5, TOP, PAR, 10, ZF, 'ladrillo', BR);
  caja(L, 30.5, TOP, PAR, ZF - 0.3, ZF, 'ladrillo', BR);
  // grey string course
  caja(L, R, 19.5, 19.65, -0.05, 0, 'concreto', GR);
  caja(R, R + 0.05, 19.5, 19.65, 0, 10, 'concreto', GR);
  caja(L, R, PAR, PAR + 0.06, -0.03, 0.33, 'concreto', BR2);

  // ---------- REAR WINGS (one storey lower) ----------
  caja(17, R, G, LOW, ZF, ZR, 'ladrillo', BR);
  caja(L, 12, G, LOW, ZF, ZL, 'ladrillo', BR);
  techo(17, R, ZF, ZR, LOW + 0.02, 'concreto', RO);
  techo(L, 12, ZF, ZL, LOW + 0.02, 'concreto', RO);
  caja(R - 0.3, R, LOW, LOWP, ZF, ZR, 'ladrillo', BR);
  caja(17, 17.3, LOW, LOWP, ZF, ZR, 'ladrillo', BR);
  caja(17.3, R - 0.3, LOW, LOWP, ZR - 0.3, ZR, 'ladrillo', BR);
  caja(L, L + 0.3, LOW, LOWP, ZF, ZL, 'ladrillo', BR);
  caja(11.7, 12, LOW, LOWP, ZF, ZL, 'ladrillo', BR);
  caja(L + 0.3, 11.7, LOW, LOWP, ZL - 0.3, ZL, 'ladrillo', BR);
  caja(R, R + 0.05, 16.5, 16.65, ZF, ZR, 'concreto', GR);

  // ---------- MAIN FACADE: GREY PANELS ----------
  const gp = (a0, a1, y0, y1, p) => pano('frente', a0, a1, y0, y1, p - 0.02, 'liso', GR);
  const T = i => wy(i) + WH;
  gp(L, 2.45, wy(0), T(4), 0);
  gp(28.1, 30.0, wy(0), T(4), 0);
  gp(L, 0.7, G, wy(0), 0);
  // pairs: grey mullion, grey spandrels between floors 3-4 and outer 5-6
  const pares = [[5.5, 7.8, 8.35, 10.6, 0], [19.35, 21.6, 22.2, 24.5, 1]];
  for (const q of pares) {
    gp(q[1], q[2], wy(0), T(0), 0);
    gp(q[0], q[3], wy(1), T(2), 0);
    gp(q[1], q[2], wy(3), T(3), 0);
    if (q[4] === 0) gp(q[0], q[1], T(3), wy(4), 0);
    else gp(q[2], q[3], T(3), wy(4), 0);
  }
  // central recessed bay
  gp(12.7, 14.65, wy(1), T(3), 0.35);
  gp(15.4, 17.25, wy(1), T(3), 0.35);

  // ---------- MAIN FACADE: WINDOWS ----------
  const cols = [[0.7, 2.45], [5.5, 7.8], [8.35, 10.6], [12.7, 14.65], [15.4, 17.25], [19.35, 21.6], [22.2, 24.5], [28.1, 30.0]];
  for (let i = 0; i < 5; i++) {
    for (let c = 0; c < 8; c++) {
      const cen = (c === 3 || c === 4) && i < 4;
      win('frente', cols[c][0], cols[c][1], i, cen ? 0.32 : -0.03, c + 1);
    }
  }
  for (const c of [2, 3, 4, 5])
    baranda('frente', cols[c][0], cols[c][1], wy(4), -0.1, { alto: 0.75, color: NE, cada: 0.2 });

  // round dark ornaments
  for (let i = 0; i < 4; i++) {
    for (const x of [3.95, 26.6]) {
      const y = T(i) - 0.3;
      caja(x - 0.32, x + 0.32, y - 0.14, y + 0.14, -0.08, 0, 'metal', 0x2b2524);
      caja(x - 0.14, x + 0.14, y - 0.32, y + 0.32, -0.08, 0, 'metal', 0x2b2524);
      caja(x - 0.24, x + 0.24, y - 0.24, y + 0.24, -0.1, 0, 'metal', 0x3a302d);
    }
  }

  // name of the building
  aviso('frente', 13.3, 16.6, 6.85, 7.7, 0.31, 'Toulouse', { fondo: BR, tinta: 0x4a4a4c });

  // ---------- IRON TRELLIS TOWERS ----------
  for (const x of [11.4, 18.2]) {
    for (const s of [-0.27, 0.2]) {
      caja(x + s, x + s + 0.07, 4.2, 10.6, -0.32, -0.25, 'metal', NE);
      caja(x + s, x + s + 0.07, 4.2, 10.6, -0.07, 0, 'metal', NE);
    }
    for (let k = 0; k < 14; k++) {
      const y = 4.5 + k * 0.46;
      caja(x - 0.27, x + 0.27, y, y + 0.06, -0.32, 0, 'metal', NE);
      if (k < 13) {
        const d = k % 2 ? 1 : -1;
        cuad([x - 0.25 * d, y, -0.29], [x - 0.25 * d, y + 0.08, -0.29], [x + 0.25 * d, y + 0.5, -0.29], [x + 0.25 * d, y + 0.42, -0.29], 'metal', NE);
      }
    }
    caja(x - 0.18, x + 0.18, 10.5, 11.2, -0.25, 0, 'metal', NE);
    caja(x - 0.08, x + 0.08, 11.2, 11.9, -0.16, 0, 'metal', NE);
  }

  // ---------- ENTRANCE CANOPY ----------
  caja(9.5, 18.6, 3.45, 4.2, -1.4, 0.36, 'metal', NE);
  caja(9.4, 18.7, 4.2, 4.3, -1.45, 0.36, 'metal', 0x2c2c30);
  caja(9.4, 18.7, 3.38, 3.47, -1.45, 0.36, 'metal', 0x2c2c30);
  for (let k = 0; k < 6; k++) {
    const x = 10.6 + k * 1.38, y = 3.83;
    cuad([x - 0.45, y, -1.43], [x, y - 0.27, -1.43], [x + 0.45, y, -1.43], [x, y + 0.27, -1.43], 'metal', 0x77777a);
    cuad([x - 0.22, y, -1.44], [x, y - 0.13, -1.44], [x + 0.22, y, -1.44], [x, y + 0.13, -1.44], 'metal', NE);
  }

  // ---------- GROUND FLOOR FRONT ----------
  // left shop
  caja(L, 8.5, 3.0, G, 0.9, 1.2, 'liso', 0x3a302b);
  caja(L, 0.6, 0, G, 0, 1.2, 'ladrillo', BR);
  caja(8.5, 9.3, 0, G, 0, 1.2, 'ladrillo', BR);
  for (let k = 0; k < 4; k++) {
    const a = 0.7 + k * 1.94;
    ventana('frente', a, a + 1.88, 0.3, 3.0, 1.17, { vidrio: 0x59636a, marco: MA });
    if (k < 3) aviso('frente', a + 0.3, a + 1.6, 0.7, 2.75, 1.07, 'SALE 50%', { fondo: 0xc22a26, tinta: 0xffffff });
  }
  // entrance
  pano('frente', 9.3, 21.8, 0.15, G, 1.18, 'liso', 0x211f20);
  ventana('frente', 9.5, 11.4, 0.5, 3.2, 1.15, { vidrio: 0x3d484f, marco: NE, nx: 2 });
  ventana('frente', 12.0, 13.5, 0.15, 3.2, 1.15, { vidrio: 0x3d484f, marco: NE });
  ventana('frente', 13.6, 16.2, 0.15, 3.2, 1.15, { vidrio: 0x4b5860, marco: 0x4a4038, nx: 2, ny: 1 });
  ventana('frente', 16.3, 17.8, 0.15, 3.2, 1.15, { vidrio: 0x3d484f, marco: NE });
  ventana('frente', 18.8, 21.6, 0.5, 3.2, 1.15, { vidrio: 0x3d484f, marco: NE, nx: 3 });
  caja(11.45, 11.95, 0, G, 0.4, 1.2, 'liso', NE);
  caja(18.0, 18.6, 0, G, 0.2, 1.2, 'liso', NE);
  caja(21.8, 22.6, 0, G, 0, 1.2, 'ladrillo', BR);
  // Steren shop
  caja(22.6, 30.95, 2.8, G, 0.15, 0.4, 'liso', 0x15161c);
  aviso('frente', 24.5, 27.1, 2.9, 3.6, 0.12, 'Steren', { fondo: 0x15161c, tinta: 0xffffff });
  aviso('frente', 27.5, 30.2, 2.95, 3.55, 0.12, 'Soluciones en tecnología', { fondo: 0x15161c, tinta: 0xd8dce4 });
  pano('frente', 23.8, 24.4, 2.97, 3.53, 0.12, 'liso', 0x1f56c4);
  for (let k = 0; k < 4; k++) {
    const a = 22.7 + k * 2.03;
    ventana('frente', a, a + 1.97, k === 2 ? 0.1 : 0.35, 2.8, 0.37, { vidrio: 0x4f6474, marco: NE, nx: k === 2 ? 2 : 1 });
  }
  aviso('frente', 24.9, 26.5, 2.1, 2.6, 0.27, 'Steren', { fondo: 0x1b4fc0, tinta: 0xffffff });
  caja(30.7, R, 0, G, 0.05, 0.6, 'liso', 0x3b3936);

  // ---------- RIGHT SIDE FACADE ----------
  const dp = (a0, a1, y0, y1) => pano('der', a0, a1, y0, y1, R + 0.02, 'liso', GR);
  dp(0, 0.9, G, 19.5);
  for (let i = 0; i < 5; i++) win('der', 1.9, 2.6, i, R + 0.02, 2, 1);
  dp(4.0, 8.4, wy(1), T(2));
  dp(4.0, 8.4, wy(3), T(4));
  dp(5.9, 6.5, wy(0), T(0));
  for (let i = 0; i < 5; i++) {
    win('der', 4.0, 5.9, i, R + 0.03, 1);
    win('der', 6.5, 8.4, i, R + 0.03, 4);
  }
  // recessed terraces
  for (let i = 0; i < 5; i++) {
    const b = G + H * i;
    caja(30.5, R, b, b + 0.95, 10, ZF, 'ladrillo', BR);
    ventana('der', 10.3, 13.1, b + 1.0, b + 2.8, 30.52, { vidrio: 0x46535b, marco: MA, nx: 3 });
    baranda('der', 10.05, 13.35, b + 0.95, R - 0.08, { alto: 0.3, color: NE, cada: 0.4 });
  }
  // lower rear part
  dp(15.5, 20.1, wy(0), T(1));
  dp(15.5, 20.1, wy(2), T(3));
  for (let i = 0; i < 4; i++) {
    win('der', 15.5, 17.5, i, R + 0.03, 2);
    win('der', 18.1, 20.1, i, R + 0.03, 5);
    win('der', 22.3, 23.0, i, R + 0.02, 3, 1);
    win('der', 24.6, 26.4, i, R + 0.02, 1);
  }
  dp(27.6, ZR, G, 16.5);
  // side street shops
  const tienda = ['Steren', '', 'Café', '', 'Moda', ''];
  const tcol = [0x15161c, 0x15161c, 0x5b3a26, 0x3a3835, 0x1f6d78, 0x3a3835];
  for (let k = 0; k < 6; k++) {
    const a = 0.8 + k * 4.55;
    ventana('der', a, a + 4.0, 0.35, 2.8, 30.93, { vidrio: 0x566670, marco: NE, nx: 3 });
    caja(30.9, 31.05, 2.85, 3.6, a, a + 4.0, 'liso', tcol[k]);
    if (tienda[k]) aviso('der', a + 0.7, a + 3.3, 2.92, 3.52, 31.08, tienda[k], { fondo: tcol[k], tinta: 0xffffff });
    if (k > 0) caja(30.9, R, 0, G, a - 0.5, a - 0.05, 'ladrillo', BR);
  }

  // ---------- LEFT SIDE (mostly blank party wall) ----------
  pano('izq', 0, 0.9, G, 19.5, L - 0.02, 'liso', GR);
  for (let i = 0; i < 5; i++) {
    win('izq', 3.6, 4.6, i, L - 0.02, 2, 1);
    win('izq', 9.0, 10.4, i, L - 0.02, 4);
    if (i < 4) {
      win('izq', 17.5, 18.9, i, L - 0.02, 3);
      win('izq', 24.5, 25.9, i, L - 0.02, 1);
    }
  }

  // ---------- BACK AND COURTYARD ----------
  for (let i = 0; i < 4; i++) {
    for (const a of [1.6, 5.0, 8.4]) win('fondo', a, a + 2.1, i, ZL + 0.02, 2 + Math.floor(a));
    for (const a of [18.4, 22.8, 27.2]) win('fondo', a, a + 2.2, i, ZR + 0.02, Math.floor(a));
    win('fondo', 13.2, 15.8, i, ZF + 0.02, 3);
    for (const z of [16, 21, 25.4]) {
      win('der', z, z + 1.8, i, 12.02, 1 + Math.floor(z));
      win('izq', z, z + 1.8, i, 16.98, 2 + Math.floor(z));
    }
  }
  for (const a of [1.6, 5.0, 8.4, 13.2, 18.4, 22.8, 27.2])
    ventana('fondo', a, a + 2.1, 17.3, 18.7, a < 12 || a > 17 ? ZF + 0.02 : ZF + 0.02, { vidrio: 0x7d8c94, marco: MA, nx: 2 });
  ventana('fondo', 6, 8.4, 0.1, 2.5, ZL + 0.02, { vidrio: 0x46535b, marco: MA, nx: 2 });
  pano('fondo', 19, 23, 0, 2.7, ZR + 0.02, 'metal', 0x55565a);

  // ---------- ATTIC WITH GREEN ROOF ----------
  const A0 = 2.6, A1 = 28.9, Z0 = 2.0, Z1 = 10.5, AY = 21.45;
  caja(A0, A1, TOP, AY, Z0, Z1, 'liso', 0x4a4a42);
  caja(A0 - 0.1, A1 + 0.1, AY, AY + 0.3, Z0 - 0.7, Z1 + 0.2, 'metal', VE);
  inclinado(A0 - 0.1, A1 + 0.1, AY + 0.3, Z0 - 0.7, 22.1, 5, 'metal', VE);
  inclinado(A0 - 0.1, A1 + 0.1, AY + 0.3, Z1 + 0.2, 22.1, 5, 'metal', VE);
  for (const x of [A0 - 0.1, A1 + 0.1])
    cuad([x, AY + 0.3, Z0 - 0.7], [x, 22.1, 5], [x, 22.1, 5], [x, AY + 0.3, Z1 + 0.2], 'metal', VE);
  // sloping green ends
  cuad([0.6, TOP + 0.02, 1.3], [A0, AY + 0.3, 1.3], [A0, AY + 0.3, Z1], [0.6, TOP + 0.02, Z1], 'metal', VE);
  cuad([30.7, TOP + 0.02, 1.3], [A1, AY + 0.3, 1.3], [A1, AY + 0.3, Z1], [30.7, TOP + 0.02, Z1], 'metal', VE);
  for (const z of [1.3, Z1]) {
    cuad([0.6, TOP + 0.02, z], [A0, TOP + 0.02, z], [A0, AY + 0.3, z], [A0, AY + 0.3, z], 'metal', VE);
    cuad([30.7, TOP + 0.02, z], [A1, TOP + 0.02, z], [A1, AY + 0.3, z], [A1, AY + 0.3, z], 'metal', VE);
  }
  const tr = [[2.8, 4.8], [6.8, 9.0], [9.2, 11.4], [13.4, 15.3], [15.5, 17.3], [19.2, 21.6], [21.8, 24.3], [26.2, 28.7]];
  for (let k = 0; k < tr.length; k++) {
    ventana('frente', tr[k][0], tr[k][1], 19.7, 21.35, Z0 - 0.02, { vidrio: vid[k % 5], marco: MA, nx: 2 });
    ventana('fondo', tr[k][0], tr[k][1], 19.9, 21.2, Z1 + 0.02, { vidrio: 0x7d8c94, marco: MA });
  }

  // ---------- CHIMNEYS ----------
  const chim = (x0, x1, z0, z1) => {
    caja(x0, x1, TOP, 22.1, z0, z1, 'ladrillo', BR);
    caja(x0 + 0.12, x1 - 0.12, 22.1, 22.5, z0 + 0.12, z1 - 0.12, 'liso', 0x2a2523);
    for (const x of [x0, x1 - 0.2]) caja(x, x + 0.2, 22.1, 22.5, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.06, x1 + 0.06, 22.5, 22.7, z0 - 0.06, z1 + 0.06, 'concreto', BR2);
  };
  chim(5.0, 6.4, 0.1, 1.25);
  chim(11.7, 13.1, 0.1, 1.25);
  chim(17.5, 18.9, 0.1, 1.25);
  chim(24.5, 25.9, 0.1, 1.25);
  chim(29.9, 31.05, 5.7, 7.5);
  // stair / lift head on the roof of the rear wing
  caja(20, 24, LOW, 18.6, 14.5, 18, 'ladrillo', BR2);
  techo(20, 24, 14.5, 18, 18.62, 'concreto', CO);
  caja(4, 7.5, LOW, 18.4, 15, 18.5, 'ladrillo', BR2);
  techo(4, 7.5, 15, 18.5, 18.42, 'concreto', GD);
}
