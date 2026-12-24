export const medidas = { ancho: 16.0, fondo: 30.8, alto: 21.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xbd8f6c, BR2 = 0xb08160, CON = 0xaaa493, CON2 = 0xc2baa6;
  const VID = 0x8fa0a6, VOSC = 0x2c3336, MAR = 0x35322f, WOOD = 0x7d4129, DARK = 0x2d2a30;
  const T = 21.1, ROOF = 20.4, B = 3.6;
  const X0 = 1.2, XF = 11.1, XS = 11.5, XC = 11.15, ZF = 0.8, ZN = 1.9;
  const base = k => 3.7 + 2.8 * (k - 1);

  // Wall layer with real openings; ops = [a0, a1, y0, y1]
  function muro(cara, a0, a1, y0, y1, p0, p1, ops, color) {
    const box = (u0, u1, v0, v1) => {
      if (cara === 'frente') caja(u0, u1, v0, v1, p0, p1, 'ladrillo', color);
      else caja(p0, p1, v0, v1, u0, u1, 'ladrillo', color);
    };
    const ys = [y0, y1];
    ops.forEach(o => { ys.push(o[2]); ys.push(o[3]); });
    ys.sort((a, b) => a - b);
    for (let i = 0; i < ys.length - 1; i++) {
      const v0 = ys[i], v1 = ys[i + 1];
      if (v1 - v0 < 0.001) continue;
      const m = (v0 + v1) / 2;
      const row = ops.filter(o => o[2] < m && o[3] > m).sort((a, b) => a[0] - b[0]);
      let c = a0;
      row.forEach(o => {
        if (o[0] - c > 0.001) box(c, o[0], v0, v1);
        c = o[1];
      });
      if (a1 - c > 0.001) box(c, a1, v0, v1);
    }
    // lintel undersides
    ops.forEach(o => {
      const y = o[3];
      if (cara === 'frente') cuad([o[0], y, p0], [o[1], y, p0], [o[1], y, p1], [o[0], y, p1], 'concreto', CON);
      else cuad([p0, y, o[0]], [p1, y, o[0]], [p1, y, o[1]], [p0, y, o[1]], 'concreto', CON);
    });
  }

  // ---------- MAIN MASS ----------
  caja(1.5, XC, 0, B, 2.9, 30.35, 'ladrillo', BR2);
  caja(1.5, XC, B, ROOF, 2.0, 30.35, 'ladrillo', BR);
  caja(X0, XF, B, ROOF, 1.15, 2.0, 'ladrillo', BR);
  caja(X0, 1.5, B, T, 1.15, 2.8, 'ladrillo', BR);

  // ---------- FRONT, UPPER FLOORS ----------
  const fo = [];
  [2, 3].forEach(k => {
    fo.push([2.1, 4.4, base(k) + 0.8, base(k) + 2.4]);
    fo.push([6.4, 8.8, base(k) + 0.8, base(k) + 2.4]);
  });
  const top5 = [2.3, 9.3, 15.6, 17.3], top6 = [2.3, 9.3, 18.0, 20.2];
  muro('frente', X0, XF, B, T, ZF, 1.15, fo.concat([top5, top6]), BR);
  fo.forEach(o => {
    ventana('frente', o[0], o[1], o[2] + 0.38, o[3], 1.12, { vidrio: VID, marco: MAR });
    ventana('frente', o[0], o[1], o[2], o[2] + 0.38, 1.12, { vidrio: VOSC, marco: MAR, nx: 2 });
    caja(o[0], o[1], o[2] - 0.06, o[2] + 0.02, 0.76, 1.1, 'ladrillo', BR2);
  });
  [top5, top6].forEach(o => {
    ventana('frente', o[0], 5.7, o[2], o[3], 1.12, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('frente', 5.9, o[1], o[2], o[3], 1.12, { vidrio: VID, marco: MAR, nx: 2 });
    caja(5.7, 5.9, o[2], o[3], 0.95, 1.15, 'concreto', CON);
  });
  // concrete balcony between the two top floors
  caja(2.0, 9.4, 17.35, 17.55, 0.05, 0.85, 'concreto', CON);
  caja(2.0, 9.4, 17.55, 18.3, 0.05, 0.2, 'concreto', CON);
  caja(2.0, 2.15, 17.55, 18.3, 0.2, 0.8, 'concreto', CON);
  caja(9.25, 9.4, 17.55, 18.3, 0.2, 0.8, 'concreto', CON);
  cuad([2.0, 17.35, 0.05], [9.4, 17.35, 0.05], [9.4, 17.35, 0.8], [2.0, 17.35, 0.8], 'concreto', 0x8d887a);

  // ---------- RIGHT SIDE ----------
  const cols = [10.0, 14.3, 18.6, 23.0];
  const so = [], balc = [];
  for (let k = 1; k <= 6; k++) {
    cols.forEach((z, c) => {
      const puerta = (k === 2 && c === 1) || (k === 5 && c >= 2);
      const o = [z - 0.75, z + 0.75, base(k) + (puerta ? 0.1 : 0.9), base(k) + 2.4];
      so.push(o);
      if (puerta) balc.push(o);
    });
  }
  const band = [3.1, 4.6, base(4) + 0.9, base(4) + 2.4];
  const esq = [3.5, 4.9, 4.5, 6.5];
  const gd = [5.2, 8.3, 0.4, 3.2];
  const g2 = [17.9, 19.3, 1.2, 2.8], g3 = [22.3, 23.7, 1.2, 2.8];
  muro('der', ZN, 30.35, 0, T, XC, XS, so.concat([band, esq, gd, g2, g3]), BR);
  so.concat([band, esq, g2, g3]).forEach(o => {
    ventana('der', o[0], o[1], o[2], o[3], XC + 0.03, { vidrio: VID, marco: MAR, nx: 2 });
    caja(XC, XS + 0.04, o[2] - 0.06, o[2] + 0.02, o[0], o[1], 'ladrillo', BR2);
  });
  ventana('der', gd[0], gd[1], gd[2], gd[3], XC + 0.03, { vidrio: VOSC, marco: MAR, nx: 3 });
  // planter below the ground floor glazing
  caja(XS, XS + 0.4, 0, 0.45, 5.2, 8.3, 'concreto', CON);
  // concrete band on the fourth upper floor
  caja(XS, XS + 0.05, band[2] - 0.08, band[3] + 0.08, 2.3, band[0], 'concreto', CON);
  caja(XS, XS + 0.05, band[2] - 0.08, band[3] + 0.08, band[1], 9.25, 'concreto', CON);
  // small concrete balconies
  balc.forEach(o => {
    const y = o[2] - 0.15, a = o[0] - 0.15, b = o[1] + 0.15;
    caja(XS, 11.88, y, y + 0.15, a, b, 'concreto', CON);
    caja(11.78, 11.88, y + 0.15, y + 0.85, a, b, 'concreto', CON);
    caja(XS, 11.78, y + 0.15, y + 0.85, a, a + 0.1, 'concreto', CON);
    caja(XS, 11.78, y + 0.15, y + 0.85, b - 0.1, b, 'concreto', CON);
    cuad([XS, y, a], [11.88, y, a], [11.88, y, b], [XS, y, b], 'concreto', 0x8d887a);
  });

  // ---------- GROUND FLOOR, FRONT ----------
  cuad([X0, B, ZF], [XS, B, ZF + 0.3], [XS, B, 2.9], [X0, B, 2.9], 'concreto', CON2);
  // brick pier with the street number
  caja(10.1, XS, 0, B, 1.1, ZN, 'ladrillo', BR);
  caja(10.1, XC, 0, B, ZN, 2.9, 'ladrillo', BR);
  aviso('frente', 10.35, 11.25, 2.15, 2.6, 1.07, '10-11', { fondo: BR, tinta: 0x2a2422 });
  // low volume at the left
  caja(0.05, 1.5, 0, 3.9, 2.9, 13.0, 'ladrillo', BR);
  caja(0.0, 1.5, 3.9, 4.0, 2.85, 13.0, 'concreto', CON);
  // concrete beam and piers
  caja(0.05, 10.1, 3.0, B, 2.4, 2.9, 'concreto', CON2);
  cuad([0.05, 3.0, 2.4], [10.1, 3.0, 2.4], [10.1, 3.0, 2.9], [0.05, 3.0, 2.9], 'concreto', CON);
  caja(1.45, 2.1, 0, 3.0, 1.9, 2.9, 'concreto', CON2);
  caja(6.0, 6.7, 0, B, 1.6, 2.9, 'concreto', CON2);
  caja(0.05, 0.25, 0, 3.0, 2.4, 2.9, 'concreto', CON2);
  caja(0.25, 6.0, 0, 0.45, 2.6, 2.9, 'concreto', CON);
  ventana('frente', 0.25, 1.45, 0.45, 3.0, 2.86, { vidrio: VOSC, marco: MAR });
  ventana('frente', 2.1, 6.0, 0.45, 3.0, 2.86, { vidrio: VOSC, marco: MAR, nx: 3 });
  // entrance
  ventana('frente', 6.7, 7.7, 0.05, 3.0, 2.86, { vidrio: VOSC, marco: MAR });
  ventana('frente', 7.7, 9.3, 0.05, 2.5, 2.86, { vidrio: 0x3a4448, marco: MAR, nx: 2 });
  ventana('frente', 7.7, 9.3, 2.5, 3.0, 2.86, { vidrio: VOSC, marco: MAR });
  ventana('frente', 9.3, 10.1, 0.05, 3.0, 2.86, { vidrio: VOSC, marco: MAR });
  pano('frente', 6.8, 10.0, 1.15, 1.3, 2.77, 'liso', 0xa9b0b0);

  // ---------- ENTRANCE CANOPY ----------
  caja(5.2, 9.9, 3.22, 3.52, -1.4, 2.4, 'metal', DARK);
  cuad([5.25, 3.2, -1.35], [9.85, 3.2, -1.35], [9.85, 3.2, 2.4], [5.25, 3.2, 2.4], 'liso', WOOD);
  for (let i = 1; i < 12; i++) {
    const x = 5.25 + i * 0.383;
    cuad([x, 3.19, -1.35], [x + 0.04, 3.19, -1.35], [x + 0.04, 3.19, 2.4], [x, 3.19, 2.4], 'liso', 0x4d281b);
  }
  caja(5.15, 9.95, 3.15, 3.58, -1.45, -1.38, 'metal', 0x6d6c58);
  aviso('frente', 5.2, 9.3, 3.17, 3.56, -1.47, 'Mercure HOTEL', { fondo: 0x6d6c58, tinta: 0xe8e6dc });
  pano('frente', 9.3, 9.93, 3.17, 3.56, -1.47, 'liso', 0x4a3270);
  [6.0, 9.2].forEach(x => {
    cuad([x, 4.75, 0.8], [x + 0.05, 4.75, 0.8], [x + 0.05, 3.5, -1.15], [x, 3.5, -1.15], 'metal', DARK);
    cuad([x, 4.78, 0.8], [x, 4.72, 0.8], [x, 3.49, -1.15], [x, 3.55, -1.15], 'metal', DARK);
    caja(x - 0.08, x + 0.13, 4.65, 4.87, 0.73, 0.8, 'metal', DARK);
  });
  // wall lights
  caja(9.95, 10.2, 3.85, 4.5, 0.55, 0.8, 'metal', 0x4a5563);
  caja(11.2, 11.42, 3.85, 4.5, 1.65, 1.9, 'metal', 0x4a5563);

  // ---------- VERTICAL SIGN (reads upward in the corner notch) ----------
  const G = {
    M: [1, [[0,0,.2,1],[.8,0,1,1],[.4,.3,.6,1],[0,.82,1,1]]],
    e: [.7, [[0,0,.18,.7],[0,.56,.7,.7],[0,.29,.7,.42],[0,0,.7,.14],[.53,.29,.7,.7]]],
    r: [.5, [[0,0,.18,.7],[0,.54,.5,.7]]],
    c: [.6, [[0,0,.18,.7],[0,.55,.6,.7],[0,0,.6,.15]]],
    u: [.7, [[0,0,.18,.7],[.52,0,.7,.7],[0,0,.7,.15]]],
    H: [.65, [[0,0,.12,.9],[.53,0,.65,.9],[0,.4,.65,.52]]],
    O: [.7, [[0,0,.12,.9],[.58,0,.7,.9],[0,.78,.7,.9],[0,0,.7,.12]]],
    T: [.65, [[.26,0,.39,.9],[0,.78,.65,.9]]],
    E: [.6, [[0,0,.12,.9],[0,.78,.6,.9],[0,.4,.52,.52],[0,0,.6,.12]]],
    L: [.55, [[0,0,.12,.9],[0,0,.55,.12]]]
  };
  const S = 0.74;
  let u = 12.7;
  'Mercure HOTEL'.split('').forEach(ch => {
    if (ch === ' ') { u += 0.25; return; }
    const g = G[ch];
    g[1].forEach(q => {
      const ya = u + q[0] * S, yb = u + q[2] * S;
      const za = 1.7 - q[3] * S, zb = 1.7 - q[1] * S;
      caja(XF, XF + 0.08, ya - 0.03, yb + 0.03, za - 0.03, zb + 0.03, 'liso', 0xcbb9c9);
      caja(XF, XF + 0.16, ya, yb, za, zb, 'liso', 0x49356b);
    });
    u += (g[0] + 0.17) * S;
  });

  // ---------- GARAGE WING ----------
  const W = 4.0, gate = [11.9, 15.2, 0, 3.1];
  caja(XS, 15.95, 0, W - 0.3, 9.3, 16.35, 'ladrillo', BR2);
  muro('frente', XS, 15.95, 0, W, 8.98, 9.3, [gate], BR);
  caja(15.7, 15.95, W - 0.3, W, 9.3, 16.35, 'ladrillo', BR2);
  caja(XS, 15.7, W - 0.3, W, 16.1, 16.35, 'ladrillo', BR2);
  techo(XS, 15.7, 9.3, 16.1, W - 0.28, 'concreto', 0x8b8780);
  caja(XS, 15.97, W, W + 0.08, 8.95, 9.32, 'concreto', CON);
  caja(15.25, 15.95, 0, 4.5, 8.96, 9.6, 'ladrillo', BR);
  caja(15.22, 15.97, 4.5, 4.58, 8.94, 9.62, 'concreto', CON);
  pano('frente', gate[0], gate[1], 0, 3.1, 9.28, 'liso', 0x40211a);
  for (let i = 0; i < 14; i++) {
    const y = 0.05 + i * 0.217;
    caja(gate[0], gate[1], y, y + 0.18, 9.2, 9.3, 'liso', i % 2 ? WOOD : 0x87482e);
  }
  caja(13.52, 13.58, 0, 3.1, 9.17, 9.3, 'liso', 0x40211a);

  // ---------- LEFT SIDE ----------
  ventana('izq', 6.6, 8.1, base(4) + 0.8, base(4) + 2.4, 1.5, { vidrio: VID, marco: MAR, grosor: 0.1, nx: 2 });
  caja(1.42, 1.5, base(4) + 0.7, base(4) + 0.8, 6.5, 8.2, 'concreto', CON);
  // grey panelled stair tower
  caja(0.3, 1.5, 0, T + 0.1, 13.0, 20.0, 'concreto', 0x9b9c95);
  caja(0.26, 1.6, T + 0.1, T + 0.2, 12.96, 20.04, 'concreto', 0x85867f);
  for (let y = 0.6; y < 21; y += 0.6) {
    pano('izq', 13.0, 20.0, y, y + 0.04, 0.285, 'liso', 0x6d6e69);
    pano('frente', 0.3, 1.5, y, y + 0.04, 12.985, 'liso', 0x6d6e69);
  }
  for (let k = 1; k <= 6; k++) {
    ventana('izq', 17.9, 19.3, base(k) + 0.7, base(k) + 2.4, 0.27, { vidrio: VID, marco: MAR });
    [22.6, 26.6].forEach(z =>
      ventana('izq', z, z + 1.5, base(k) + 0.9, base(k) + 2.4, 1.5, { vidrio: VID, marco: MAR, nx: 2 }));
  }

  // ---------- BACK ----------
  caja(1.5, XS, 0, T, 30.35, 30.6, 'ladrillo', BR);
  for (let k = 1; k <= 6; k++) {
    [2.5, 5.7, 8.9].forEach(x =>
      ventana('fondo', x, x + 1.6, base(k) + 0.9, base(k) + 2.4, 30.6, { vidrio: VID, marco: MAR, nx: 2 }));
  }
  ventana('fondo', 2.5, 4.1, 1.2, 2.7, 30.6, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('fondo', 8.9, 10.0, 0.05, 2.4, 30.6, { vidrio: VOSC, marco: MAR });

  // ---------- ROOF ----------
  techo(1.5, XC, 1.15, 30.35, ROOF + 0.02, 'concreto', 0x86827a);
  caja(1.5, 1.75, ROOF, T, 2.8, 30.35, 'ladrillo', BR);
  caja(X0 - 0.02, XF + 0.02, T, T + 0.06, ZF - 0.02, 1.17, 'concreto', BR2);
  caja(XC - 0.02, XS + 0.02, T, T + 0.06, ZN - 0.02, 30.6, 'concreto', BR2);
  caja(1.48, XC, T, T + 0.06, 30.33, 30.62, 'concreto', BR2);
  caja(1.48, 1.77, T, T + 0.06, 2.8, 30.33, 'concreto', BR2);
  caja(4.0, 7.0, ROOF, 21.1, 14.0, 18.0, 'concreto', CON);
  caja(8.0, 9.2, ROOF, 21.0, 20.0, 21.4, 'metal', 0x9a9d9e);
  caja(8.0, 9.2, ROOF, 21.0, 22.2, 23.6, 'metal', 0x9a9d9e);
}
