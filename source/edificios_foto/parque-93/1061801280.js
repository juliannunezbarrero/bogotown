export const medidas = { ancho: 31.7, fondo: 33.9, alto: 20.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xad7d62, BR2 = 0x8c5c47, SILL = 0xb98566, GR = 0x8f9186, GR2 = 0x7d7f75;
  const VID = 0x9fb0ba, MAR = 0x8b877a, NEG = 0x1b1b1d, ROOF = 0x77736c, OSC = 0x2f2c2a;
  const H0 = 2.7, HR = 17.6, HT = 18.1;
  const sills = [3.8, 6.7, 9.5, 12.3, 15.1];
  const heads = [5.4, 8.1, 10.9, 13.7, 16.5];
  const ZB = 1.0, ZC = 1.45, ZG = 2.3, XA = 11.8, XB = 19.7;

  // ---------- main volumes ----------
  caja(0, XA, H0, HR, ZB, 7, 'ladrillo', BR);
  caja(XB, 31.3, H0, HR, ZB, 7, 'ladrillo', BR);
  caja(XA, XB, 0, 17.2, ZG, 7, 'liso', GR);
  caja(0.5, 31.3, 0, HR, 7, 17, 'ladrillo', BR);
  caja(0.5, 31.5, 0, HR, 17, 33.9, 'ladrillo', BR);
  caja(0, 0.5, 0, HR, 29, 33.9, 'ladrillo', BR);
  caja(0, 0.5, 0, HR, 16.4, 18, 'ladrillo', BR);

  // ---------- ground floor: open garage under the bays ----------
  caja(0, XA, 0, H0, 5, 7, 'ladrillo', BR);
  caja(XB, 31.3, 0, H0, 5, 7, 'ladrillo', BR);
  pano('frente', 0.35, XA, 0, H0, 4.97, 'liso', OSC);
  pano('frente', XB, 26.7, 0, H0, 4.97, 'liso', OSC);
  cuad([0, H0 - 0.01, ZB], [XA, H0 - 0.01, ZB], [XA, H0 - 0.01, 5], [0, H0 - 0.01, 5], 'concreto', 0x6d6a64);
  cuad([XB, H0 - 0.01, ZB], [31.3, H0 - 0.01, ZB], [31.3, H0 - 0.01, 5], [XB, H0 - 0.01, 5], 'concreto', 0x6d6a64);
  caja(0, 0.35, 0, H0, 1.1, 5, 'ladrillo', BR);
  caja(30.95, 31.3, 0, H0, 1.1, 5, 'ladrillo', BR);
  [[5.3, 5.9], [11.25, XA], [XB, 20.25], [26.4, 27.0]].forEach(c => caja(c[0], c[1], 0, H0, 1.1, 1.8, 'ladrillo', BR));
  ventana('frente', 27.6, 30.2, 0.05, 2.35, 4.98, {vidrio: 0x6f7d84, marco: NEG, nx: 3});
  ventana('frente', 12.5, 19.0, 1.2, 2.3, ZG, {vidrio: 0x5d686d, marco: GR2, nx: 5});

  // ---------- faceted brick bays ----------
  const poly = (a, b, zf, o) => {
    const c = 1.0 - 0.4 * o;
    return [[a, ZB - o], [a + c, zf - o], [b - c, zf - o], [b, ZB - o]];
  };
  const prisma = (a, b, zf, o, y0, y1, mat, col, tapas) => {
    const p = poly(a, b, zf, o);
    for (let i = 0; i < 3; i++) {
      const q = p[i], r = p[i + 1];
      cuad([q[0], y0, q[1]], [r[0], y0, r[1]], [r[0], y1, r[1]], [q[0], y1, q[1]], mat, col);
    }
    if (tapas) {
      [y0, y1].forEach(y => cuad([p[0][0], y, p[0][1]], [p[1][0], y, p[1][1]], [p[2][0], y, p[2][1]], [p[3][0], y, p[3][1]], mat, col));
    }
  };
  const bays = [[0, 5.6, 0.1], [5.6, XA, 0.1], [XB, 26.7, 0.35], [26.7, 31.3, 0.1]];
  bays.forEach(([a, b, zf], n) => {
    for (let f = 0; f <= 5; f++) {
      const y0 = f === 0 ? H0 : heads[f - 1];
      const y1 = f === 5 ? HT : sills[f];
      prisma(a, b, zf, 0, y0, y1, 'ladrillo', BR, true);
      // dark soldier course over each window / at the base
      prisma(a, b, zf, 0.05, y0, y0 + 0.24, 'ladrillo', BR2, true);
      if (f < 5) prisma(a, b, zf, 0.03, y1 - 0.1, y1 + 0.02, 'ladrillo', SILL, true);
      else {
        prisma(a, b, zf, 0.05, HT - 0.28, HT, 'ladrillo', BR2, true);
        prisma(a, b, zf, 0.03, HT - 0.55, HT - 0.45, 'ladrillo', BR2, true);
      }
    }
    for (let f = 0; f < 5; f++) {
      const y0 = sills[f], y1 = heads[f];
      prisma(a, b, zf, -0.15, y0, y1, 'vidrio', VID, false);
      prisma(a, b, zf, -0.1, y0, y0 + 0.08, 'metal', MAR, true);
      prisma(a, b, zf, -0.1, y1 - 0.07, y1, 'metal', MAR, true);
      const g = poly(a, b, zf, -0.13);
      const post = (x, z, w) => caja(x - w, x + w, y0, y1, z - w, z + w, 'metal', MAR);
      post(g[1][0], g[1][1], 0.035);
      post(g[2][0], g[2][1], 0.035);
      const mid = n < 2 ? 0.55 : 0.5;
      post(g[1][0] + (g[2][0] - g[1][0]) * mid, g[1][1], 0.018);
      [0.55].forEach(t => {
        post(g[0][0] + (g[1][0] - g[0][0]) * t, g[0][1] + (g[1][1] - g[0][1]) * t, 0.022);
        post(g[3][0] + (g[2][0] - g[3][0]) * t, g[3][1] + (g[2][1] - g[3][1]) * t, 0.022);
      });
      // brick piers in the valleys between bays
      const t = 0.27, zt = ZB + (zf - ZB) * t;
      [[a, a + t], [b, b - t]].forEach(([u, v]) => {
        cuad([u, y0, ZB], [v, y0, zt], [v, y1, zt], [u, y1, ZB], 'ladrillo', BR);
        cuad([v, y0, zt], [v, y0, ZB], [v, y1, ZB], [v, y1, zt], 'ladrillo', BR2);
      });
    }
  });

  // ---------- central grey body with curved balconies ----------
  const X0 = 12.3, X1 = 19.2, XM = (XA + XB) / 2;
  caja(XA, X0, 0, 16.9, ZC, ZG, 'liso', GR);
  caja(X1, XB, 0, 16.9, ZC, ZG, 'liso', GR);
  const N = 14;
  const arc = (x, o) => {
    const u = (x - XM) / ((X1 - X0) / 2);
    return 1.5 - 0.8 * (1 - u * u) + o;
  };
  for (let f = 0; f < 5; f++) {
    const y0 = f === 0 ? 2.6 : heads[f - 1], y1 = sills[f], yp = y0 + 0.28;
    for (let i = 0; i < N; i++) {
      const a = X0 + (X1 - X0) * i / N, b = X0 + (X1 - X0) * (i + 1) / N;
      const za = arc(a, 0), zb = arc(b, 0), ia = za + 0.18, ib = zb + 0.18;
      cuad([a, y0, za], [b, y0, zb], [b, y1, zb], [a, y1, za], 'liso', GR);
      cuad([a, yp, ia], [b, yp, ib], [b, y1, ib], [a, y1, ia], 'liso', GR2);
      cuad([a, y0, za], [b, y0, zb], [b, y0, ZG], [a, y0, ZG], 'liso', GR2);
      cuad([a, yp, ia], [b, yp, ib], [b, yp, ZG], [a, yp, ZG], 'concreto', 0x85796c);
      // brick coping
      const ca = za - 0.04, cb = zb - 0.04;
      cuad([a, y1 + 0.07, ca], [b, y1 + 0.07, cb], [b, y1 + 0.07, ib], [a, y1 + 0.07, ia], 'ladrillo', SILL);
      cuad([a, y1 - 0.01, ca], [b, y1 - 0.01, cb], [b, y1 + 0.07, cb], [a, y1 + 0.07, ca], 'ladrillo', SILL);
      cuad([a, y1 - 0.01, ia], [b, y1 - 0.01, ib], [b, y1 + 0.07, ib], [a, y1 + 0.07, ia], 'ladrillo', SILL);
    }
    // panel joint in the middle of the parapet
    caja(XM - 0.012, XM + 0.012, y0 + 0.02, y1 - 0.02, arc(XM, 0) - 0.01, arc(XM, 0) + 0.05, 'liso', GR2);
    ventana('frente', X0 + 0.05, X1 - 0.05, yp + 0.02, heads[f] - 0.03, ZG, {vidrio: VID, marco: MAR, nx: 5});
  }

  // ---------- arched crown ----------
  caja(XA, XB, 16.5, 16.87, ZC, ZG, 'liso', GR);
  cuad([X0, 16.49, ZC], [X1, 16.49, ZC], [X1, 16.49, ZG], [X0, 16.49, ZG], 'liso', GR2);
  const yO = x => { const u = (x - XM) / ((XB - XA) / 2); return 17.3 + 1.65 * (1 - u * u); };
  const yI = x => { const v = (x - XM) / 3.3; return 16.85 + 1.5 * Math.max(0, 1 - v * v); };
  const M = 24;
  for (let i = 0; i < M; i++) {
    const a = XA + (XB - XA) * i / M, b = XA + (XB - XA) * (i + 1) / M;
    const oa = yO(a), ob = yO(b), ia = yI(a), ib = yI(b);
    cuad([a, ia, ZC], [b, ib, ZC], [b, ob, ZC], [a, oa, ZC], 'liso', GR);
    cuad([a, oa, ZC], [b, ob, ZC], [b, ob, 7], [a, oa, 7], 'concreto', ROOF);
    cuad([a, 17.1, 7], [b, 17.1, 7], [b, ob, 7], [a, oa, 7], 'liso', GR);
    if (ia > 16.86 || ib > 16.86) {
      cuad([a, ia, ZC], [b, ib, ZC], [b, ib, 1.8], [a, ia, 1.8], 'liso', GR2);
      cuad([a, 16.85, 1.75], [b, 16.85, 1.75], [b, ib, 1.75], [a, ia, 1.75], 'vidrio', VID);
    }
    // brick edge following the arch
    cuad([a, oa - 0.08, ZC - 0.06], [b, ob - 0.08, ZC - 0.06], [b, ob + 0.05, ZC - 0.06], [a, oa + 0.05, ZC - 0.06], 'ladrillo', BR2);
    cuad([a, oa + 0.05, ZC - 0.06], [b, ob + 0.05, ZC - 0.06], [b, ob + 0.05, ZC + 0.3], [a, oa + 0.05, ZC + 0.3], 'ladrillo', BR2);
    cuad([a, oa - 0.08, ZC - 0.06], [b, ob - 0.08, ZC - 0.06], [b, ob - 0.08, ZC], [a, oa - 0.08, ZC], 'ladrillo', BR2);
  }
  caja(XM - 0.42, XM - 0.24, 16.85, 18.32, ZC + 0.02, 1.8, 'liso', GR);
  caja(XM + 0.24, XM + 0.42, 16.85, 18.32, ZC + 0.02, 1.8, 'liso', GR);
  [-1.7, 1.7].forEach(d => caja(XM + d - 0.025, XM + d + 0.025, 16.85, yI(XM + d), 1.69, 1.76, 'metal', MAR));

  // ---------- entrance canopy, sign and gate ----------
  const C0 = 25.3, C1 = 29.8;
  caja(C0, C1, 2.62, 3.12, -1.4, 0.34, 'metal', NEG);
  cuad([C0, 2.61, -1.4], [C1, 2.61, -1.4], [C1, 2.61, 0.34], [C0, 2.61, 0.34], 'metal', 0x26262a);
  caja(C0 - 0.04, C1 + 0.04, 3.1, 3.16, -1.44, 0.34, 'metal', 0x2a2a2d);
  aviso('frente', C0 + 0.6, C1 - 0.6, 2.67, 3.07, -1.42, 'Prados del Museo', {fondo: 0x1b1b1d, tinta: 0xd9bd7a});
  [C0 + 0.3, C1 - 0.3].forEach(x => caja(x - 0.07, x + 0.07, 0, 2.63, -1.32, -1.18, 'metal', NEG));
  baranda('frente', C0 + 0.3, C1 - 0.3, 0, -1.25, {alto: 2.05, color: NEG, cada: 0.17});
  caja(C0 + 0.3, C1 - 0.3, 1.0, 1.06, -1.28, -1.22, 'metal', NEG);
  aviso('frente', C0 + 0.05, C0 + 0.65, 1.62, 1.84, -1.34, '93B-25', {fondo: 0x2a2a2a, tinta: 0xe6e2d4});
  // wrought-iron scrolls over the sign
  const cx = (C0 + C1) / 2;
  [[0, 0.32], [-0.42, 0.18], [0.42, 0.18]].forEach(([dx, r]) => {
    for (let i = 0; i < 10; i++) {
      const p = Math.PI * 2 * i / 10, q = Math.PI * 2 * (i + 1) / 10, s = r - 0.035, y = 3.14 + r;
      cuad([cx + dx + r * Math.cos(p), y + r * Math.sin(p), -1.36], [cx + dx + r * Math.cos(q), y + r * Math.sin(q), -1.36],
           [cx + dx + s * Math.cos(q), y + s * Math.sin(q), -1.36], [cx + dx + s * Math.cos(p), y + s * Math.sin(p), -1.36], 'metal', NEG);
    }
  });
  caja(cx - 0.02, cx + 0.02, 3.14, 3.9, -1.38, -1.34, 'metal', NEG);

  // ---------- side and rear windows ----------
  const op = {vidrio: 0x8797a0, marco: MAR, nx: 2};
  const hueco = (cara, a, b, f, p) => {
    ventana(cara, a, b, sills[f], heads[f], p, op);
    const y = heads[f];
    if (cara === 'izq') caja(p - 0.05, p + 0.02, y, y + 0.22, a - 0.1, b + 0.1, 'ladrillo', BR2);
    else if (cara === 'der') caja(p - 0.02, p + 0.05, y, y + 0.22, a - 0.1, b + 0.1, 'ladrillo', BR2);
  };
  for (let f = 0; f < 5; f++) {
    if (f < 3) hueco('izq', 3.6, 5.2, f, 0.0 + 0.0);
    [8.4, 11.2, 14.0, 19.4, 22.6, 25.8].forEach(z => hueco('izq', z, z + 1.6, f, 0.5));
    [4.0, 8.6, 12.4].forEach(z => hueco('der', z, z + 1.7, f, 31.3));
    [18.6, 22.4, 26.2, 30.0].forEach(z => hueco('der', z, z + 1.7, f, 31.5));
    [2.0, 6.6, 11.2, 18.2, 22.8, 27.2].forEach(x => {
      ventana('fondo', x, x + 2.7, sills[f], heads[f], 33.9 - 0.06, {vidrio: 0x8797a0, marco: MAR, nx: 3, saliente: 0.05});
    });
    ventana('fondo', 15.2, 16.6, sills[f] + 0.3, heads[f], 33.9 - 0.06, {vidrio: 0x8797a0, marco: MAR, saliente: 0.05});
  }

  // ---------- roof, parapets and rooftop block ----------
  techo(0.2, XA, 1.2, 7, HR + 0.02, 'concreto', ROOF);
  techo(XB, 31.1, 1.2, 7, HR + 0.02, 'concreto', ROOF);
  techo(0.7, 31.1, 7, 33.7, HR + 0.02, 'concreto', ROOF);
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, HR, HT - 0.12, z0, z1, 'ladrillo', BR);
    caja(x0, x1, HT - 0.12, HT, z0, z1, 'ladrillo', BR2);
  };
  par(0, XA, ZB, 1.25);
  par(XB, 31.3, ZB, 1.25);
  par(0, 0.25, 1.25, 7);
  par(0, 0.75, 7, 7.25);
  par(0.5, 0.75, 7.25, 16.4);
  par(0, 0.75, 16.4, 18);
  par(0.5, 0.75, 18, 29);
  par(0, 0.75, 29, 33.65);
  par(31.05, 31.3, 1.25, 17);
  par(31.25, 31.5, 17, 33.65);
  par(0, 31.5, 33.65, 33.9);
  par(XA - 0.25, XA, 1.25, 7);
  par(XB, XB + 0.25, 1.25, 7);
  caja(13.2, 18.4, HR, 20.1, 14, 19.5, 'ladrillo', BR);
  caja(13.1, 18.5, 20.1, 20.3, 13.9, 19.6, 'ladrillo', BR2);
  ventana('frente', 14.2, 15.8, 18.5, 19.5, 14, op);
  pano('frente', 16.7, 17.6, HR + 0.03, 19.6, 13.98, 'metal', 0x5b5853);
  caja(6, 8, HR, 18.0, 12, 15, 'metal', 0x8d9194);
  caja(23.5, 25.5, HR, 18.0, 12, 15, 'metal', 0x8d9194);
  techo(6.1, 7.9, 12.1, 14.9, 18.02, 'vidrio', VID);
  techo(23.6, 25.4, 12.1, 14.9, 18.02, 'vidrio', VID);
}
