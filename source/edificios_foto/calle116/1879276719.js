export const medidas = { ancho: 20.1, fondo: 36.4, alto: 24.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8a4a38, BR2 = 0x74392b, ST = 0xb5ac98, ST2 = 0x958d7b, CR = 0xd2c8b0, GS = 0xcbb88f;
  const WO = 0x8a4022, WD = 0x5a2a18, FR = 0x2e2a28, IR = 0x1c1c1e, GR = 0x4d6b35;
  const L = 0.1, R = 16.1, Y0 = 2.85, H = 2.65, YT = 22.1, G = 1.1;

  // box with visible underside
  const cajaS = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };

  // ---------- massing ----------
  caja(L, R, 0, Y0, G + 0.3, 17, 'ladrillo', BR);
  caja(L, R, 0, Y0, G, G + 0.3, 'concreto', GS);
  cajaS(L, R, Y0, YT, 0, 17, 'ladrillo', BR);
  caja(0.5, 15.7, 0, 21.3, 17, 30, 'ladrillo', BR2);
  caja(L, 20, 0, 3.7, 30, 36.3, 'ladrillo', BR);
  // side garage wing, one storey
  caja(R, 20, 0, 3.7, 1.3, 30, 'ladrillo', BR);
  caja(R, 20, 3.7, 3.85, 1.25, 30, 'concreto', CR);
  techo(L, 20, 30, 36.3, 3.72, 'concreto', 0x8b8880);
  techo(0.5, 15.7, 17, 30, 21.32, 'concreto', 0x8b8880);

  // ---------- ground floor ----------
  for (const y of [0.55, 1.1, 1.65, 2.2]) {
    pano('frente', L, 6.9, y, y + 0.025, G - 0.01, 'liso', 0xa8976f);
    pano('frente', 8.95, 12.2, y, y + 0.025, G - 0.01, 'liso', 0xa8976f);
  }
  const arco = (cx, r, y0, ys, p, m, c) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * (1 - i / n), b = Math.PI * (1 - (i + 1) / n);
      const xa = cx + r * Math.cos(a), xb = cx + r * Math.cos(b);
      cuad([xa, y0, p], [xb, y0, p], [xb, ys + r * Math.sin(b), p], [xa, ys + r * Math.sin(a), p], m, c);
    }
  };
  for (const cx of [2.05, 4.85]) {
    arco(cx, 0.68, 0.88, 1.72, G - 0.03, 'liso', WO);
    arco(cx, 0.57, 0.98, 1.72, G - 0.05, 'vidrio', 0x2b2624);
    for (const dx of [-0.29, 0, 0.29])
      pano('frente', cx + dx - 0.022, cx + dx + 0.022, 0.98, dx === 0 ? 2.28 : 2.2, G - 0.07, 'liso', WO);
    for (const y of [1.3, 1.68, 1.98]) {
      const w = y > 1.72 ? 0.5 : 0.57;
      pano('frente', cx - w, cx + w, y, y + 0.045, G - 0.07, 'liso', WO);
    }
    caja(cx - 0.72, cx + 0.72, 0.8, 0.88, G - 0.1, G, 'liso', WD);
  }
  // entrance
  caja(6.92, 8.88, 0, 0.1, G - 0.3, G, 'concreto', 0x55514c);
  caja(6.95, 8.85, 0.1, 2.55, G - 0.06, G, 'liso', WD);
  ventana('frente', 7.02, 7.78, 0.15, 2.45, G - 0.06, {vidrio: 0x2b2624, marco: WO, grosor: 0.13, nx: 2, ny: 5});
  pano('frente', 7.8, 8.3, 0.12, 2.45, G - 0.07, 'vidrio', 0x141212);
  ventana('frente', 8.3, 8.8, 0.15, 2.45, G - 0.06, {vidrio: 0x2b2624, marco: WO, grosor: 0.1, nx: 2, ny: 5});
  // lobby picture window
  caja(9.4, 11.9, 0.92, 2.55, G - 0.05, G, 'liso', WD);
  ventana('frente', 9.45, 9.95, 0.98, 2.5, G - 0.05, {vidrio: 0x2b2624, marco: WO, nx: 2, ny: 4});
  ventana('frente', 9.95, 11.35, 0.98, 2.5, G - 0.05, {vidrio: 0x1f1d1d, marco: WO});
  ventana('frente', 11.35, 11.85, 0.98, 2.5, G - 0.05, {vidrio: 0x2b2624, marco: WO, nx: 2, ny: 4});
  // garage doors
  const porton = (a, b, p) => {
    caja(a, b, 0, 2.45, p - 0.05, p, 'liso', 0xa04a26);
    const n = Math.round((b - a) / 0.22);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      pano('frente', x - 0.012, x + 0.012, 0.05, 2.4, p - 0.06, 'liso', 0x6a2d18);
    }
    pano('frente', a, b, 2.45, 2.56, p - 0.03, 'liso', WD);
  };
  porton(12.35, 15.45, G);
  porton(16.4, 19.7, 1.3);
  // planters against the facade
  for (const [a, b] of [[0.3, 6.2], [9.6, 11.9]]) {
    caja(a, b, 0, 0.38, 0.45, G, 'ladrillo', 0x92503c);
    caja(a + 0.08, b - 0.08, 0.38, 0.58, 0.53, G, 'liso', GR);
  }

  // ---------- typical floors ----------
  const W = 0xc3c5c1, C = 0x9a9c9c, D = 0x4c5660, M = 0x7c8a90;
  const izq = [W, C, W, W, M, W, D];
  const cen = [C, W, D, D, M, W, D];
  const der = [C, W, D, D, D, W, C];
  const bI = [C, C, D, C, D, C, D];
  const bD = [C, W, D, D, D, W, D];
  for (let i = 0; i < 7; i++) {
    const s = 4.1 + H * i, t = s + 1.48, f = s - 0.62;
    // side bays
    ventana('frente', 0.4, 3.4, s, t, 0, {vidrio: izq[i], marco: FR});
    for (const x of [0.88, 2.95]) pano('frente', x, x + 0.06, s, t, -0.05, 'metal', FR);
    ventana('frente', 12.65, R - 0.03, s, t, 0, {vidrio: der[i], marco: FR});
    for (const x of [13.1, 15.55]) pano('frente', x, x + 0.06, s, t, -0.05, 'metal', FR);
    ventana('der', 0.03, 0.75, s, t, R, {vidrio: der[i], marco: FR, saliente: 0.04});
    cajaS(0.3, 3.5, t, t + 0.17, -0.12, 0, 'concreto', CR);
    cajaS(12.55, R + 0.08, t, t + 0.17, -0.12, 0, 'concreto', CR);
    caja(R, R + 0.08, t, t + 0.17, 0, 0.85, 'concreto', CR);
    cajaS(0.3, 3.5, s - 0.1, s, -0.09, 0, 'ladrillo', BR2);
    cajaS(12.55, R + 0.05, s - 0.1, s, -0.09, 0, 'ladrillo', BR2);
    // centre bay
    ventana('frente', 7.0, 8.75, s, t, 0, {vidrio: cen[i], marco: FR, nx: 2});
    cajaS(6.95, 8.8, t, t + 0.2, -0.22, 0, 'concreto', CR);
    if (i < 6) {
      caja(6.95, 8.8, t + 0.2, t + 0.45, -0.1, 0, 'concreto', ST);
      cajaS(6.95, 8.8, t + 0.45, t + 0.6, -0.26, 0, 'concreto', CR);
    }
    cajaS(6.95, 8.8, s - 0.07, s, -0.1, 0, 'ladrillo', BR2);
    // balconies
    for (const k of [0, 1]) {
      const a = k ? 10.5 : 3.6, b = k ? 12.4 : 5.3;
      const e0 = k ? a : a - 0.1, e1 = k ? b + 0.1 : b;
      ventana('frente', a + 0.02, b - 0.02, f, t, 0, {vidrio: (k ? bD : bI)[i], marco: FR, nx: 2});
      cajaS(e0, e1, f - 0.12, f, -0.58, 0, 'concreto', CR);
      cajaS(k ? a : a + 0.05, k ? b - 0.05 : b, f - 0.26, f - 0.12, -0.42, 0, 'concreto', CR);
      cajaS(k ? a : a + 0.12, k ? b - 0.12 : b, f - 0.4, f - 0.26, -0.26, 0, 'concreto', ST);
      baranda('frente', e0 + 0.03, e1 - 0.03, f, -0.53, {alto: 0.92, color: IR, cada: 0.14});
      baranda(k ? 'der' : 'izq', -0.53, 0, f, k ? e1 - 0.04 : e0 + 0.04, {alto: 0.92, color: IR, cada: 0.14});
      pano('frente', e0 + 0.03, e1 - 0.03, f + 0.68, f + 0.71, -0.54, 'metal', IR);
    }
  }
  // first-floor band below the centre bay
  cajaS(6.95, 8.8, Y0, Y0 + 0.16, -0.2, 0, 'concreto', CR);
  cajaS(6.95, 8.8, Y0 + 0.36, Y0 + 0.52, -0.26, 0, 'concreto', CR);
  // for-sale signs
  aviso('frente', 1.6, 2.3, 10.05, 10.5, -0.08, 'SE VENDE', {fondo: 0xf0f0ee, tinta: 0x444444});
  aviso('frente', 13.75, 15.1, 12.2, 13.3, -0.08, 'SE VENDE', {fondo: 0xf0f0ee, tinta: 0x555555});
  // flower boxes, third floor right balcony
  const fy = 4.1 + H * 2 - 0.62;
  for (let j = 0; j < 4; j++) {
    const x = 10.62 + j * 0.3;
    caja(x, x + 0.25, fy, fy + 0.5, -0.45, -0.15, 'liso', 0x8f4c2c);
    caja(x - 0.03, x + 0.27, fy + 0.5, fy + 1.05 + (j % 2) * 0.2, -0.48, -0.1, 'liso', 0x3b5a2c);
  }

  // ---------- stone piers ----------
  for (const [a, b] of [[5.3, 6.95], [8.8, 10.5]]) {
    cajaS(a, b, Y0 - 0.05, YT, -0.65, 0, 'concreto', ST);
    for (let y = Y0 + 0.6; y < YT - 0.2; y += 0.6625) {
      pano('frente', a, b, y, y + 0.025, -0.66, 'liso', ST2);
      pano('izq', -0.65, 0, y, y + 0.025, a - 0.01, 'liso', ST2);
      pano('der', -0.65, 0, y, y + 0.025, b + 0.01, 'liso', ST2);
    }
    const m = (a + b) / 2;
    pano('frente', m - 0.01, m + 0.01, Y0, YT, -0.66, 'liso', ST2);
  }

  // ---------- cornice and pediment ----------
  for (const [a, b] of [[0.02, 5.3], [10.5, 16.2]]) {
    cajaS(a, b, 21.72, 21.92, -0.3, 0, 'concreto', CR);
    cajaS(a, b, 21.92, 22.15, -0.5, 0.1, 'concreto', CR);
  }
  caja(R, 16.2, 21.8, 22.15, 0.1, 17, 'concreto', CR);
  caja(6.95, 8.8, 21.75, YT, -0.55, 0, 'concreto', ST);
  cajaS(5.2, 10.6, YT, 22.35, -0.72, 0.6, 'concreto', CR);
  const xm = 7.9, ya = 23.15, yb = 22.45;
  cuad([5.3, 22.35, -0.62], [xm, 22.35, -0.62], [xm, ya, -0.62], [5.3, yb, -0.62], 'concreto', ST);
  cuad([xm, 22.35, -0.62], [10.5, 22.35, -0.62], [10.5, yb, -0.62], [xm, ya, -0.62], 'concreto', ST);
  for (const x of [5.2, 10.6]) {
    cuad([x, yb, -0.74], [xm, ya, -0.74], [xm, ya + 0.14, -0.74], [x, yb + 0.14, -0.74], 'concreto', CR);
    cuad([x, yb, -0.74], [xm, ya, -0.74], [xm, ya, -0.6], [x, yb, -0.6], 'concreto', CR);
    cuad([x, yb + 0.14, -0.74], [xm, ya + 0.14, -0.74], [xm, ya + 0.14, 0.6], [x, yb + 0.14, 0.6], 'concreto', CR);
    cuad([x, 22.35, -0.62], [x, 22.35, 0.6], [x, yb + 0.14, 0.6], [x, yb + 0.14, -0.62], 'concreto', ST);
  }

  // ---------- roof ----------
  techo(L, R, 0, 17, YT + 0.02, 'concreto', 0x8b8880);
  caja(6.9, 8.9, YT, 23.25, 0.6, 2, 'concreto', ST);
  for (const [a, b] of [[5.35, 6.9], [8.9, 10.45]]) {
    caja(a, b, YT, 24.1, 0.3, 1.9, 'concreto', ST);
    cajaS(a - 0.08, b + 0.08, 24.1, 24.3, 0.22, 1.98, 'concreto', ST2);
    pano('frente', a + 0.45, b - 0.45, 23.55, 24.0, 0.29, 'liso', 0x2a2826);
  }
  // penthouse level and terrace enclosures
  caja(0.8, 15.4, YT, 23.5, 2, 14, 'ladrillo', BR);
  caja(0.7, 15.5, 23.5, 23.62, 1.95, 14.1, 'concreto', 0x8f8b82);
  caja(L, 0.8, YT, 23.2, 0.15, 17, 'ladrillo', BR);
  caja(0.8, 5.35, YT, 22.4, 0.3, 0.5, 'ladrillo', BR);
  caja(0.8, 5.35, 22.4, 23.25, 0.36, 0.44, 'vidrio', 0x7d8b91);
  rejilla(0.8, 5.35, 22.4, 23.3, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.36, {vidrio: 0x7d8b91, marco: 0x4a4c4c, grosor: 0.05});
  });
  caja(10.45, 12.6, YT, 22.4, 0.3, 0.5, 'ladrillo', BR);
  caja(10.45, 12.6, 22.4, 23.25, 0.36, 0.44, 'vidrio', 0x7d8b91);
  rejilla(10.45, 12.6, 22.4, 23.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.36, {vidrio: 0x7d8b91, marco: 0x4a4c4c, grosor: 0.05});
  });
  caja(12.6, 15.7, YT, 23.6, 0.3, 2, 'ladrillo', BR);
  caja(12.55, 15.75, 23.6, 23.7, 0.25, 2.05, 'concreto', ST2);
  caja(15.8, R, YT, 23.0, 0.3, 17, 'ladrillo', BR);
  caja(0.8, 15.8, YT, 23.0, 16.75, 17, 'ladrillo', BR);
  // rear body parapet
  caja(0.5, 0.7, 21.3, 22, 17, 30, 'ladrillo', BR2);
  caja(15.5, 15.7, 21.3, 22, 17, 30, 'ladrillo', BR2);
  caja(0.7, 15.5, 21.3, 22, 29.8, 30, 'ladrillo', BR2);
  caja(6, 9.5, 21.3, 23.8, 19, 23, 'ladrillo', BR);

  // ---------- sides and back ----------
  // left: mostly blank party wall, grey duct at the joint
  caja(0.2, 0.5, 0, 21.6, 17, 17.7, 'metal', 0x6d7072);
  // right: flue pipe
  caja(15.8, 16.05, 3.7, 24.0, 17, 17.25, 'metal', 0x3c3a39);
  for (let i = 0; i < 7; i++) {
    const s = 4.1 + H * i, t = s + 1.48;
    for (const [a, b, c] of [[4.2, 5.6, M], [8.2, 10.4, C], [13, 14.4, D]]) {
      ventana('der', a, b, s, t, R, {vidrio: c, marco: FR, nx: 2});
      caja(R, R + 0.07, t, t + 0.15, a - 0.08, b + 0.08, 'concreto', CR);
    }
    if (i < 6) {
      for (const [a, b] of [[19, 21.2], [24.5, 26.7]]) {
        ventana('der', a, b, s, t, 15.7, {vidrio: (i + a) % 2 < 1 ? C : D, marco: FR, nx: 2});
        ventana('izq', a, b, s, t, 0.5, {vidrio: i % 2 ? D : C, marco: FR, nx: 2});
      }
      [[1.2, 4.2], [5.2, 7.2], [9, 11], [12, 15]].forEach(([a, b], j) => {
        ventana('fondo', a, b, s, t, 30, {vidrio: (i + j) % 3 ? C : D, marco: FR, nx: 2});
        caja(a - 0.08, b + 0.08, t, t + 0.15, 30, 30.07, 'concreto', CR);
      });
    }
  }
  ventana('fondo', 3, 6, 1, 2.5, 36.3, {vidrio: D, marco: FR, nx: 3});
  ventana('fondo', 13, 16, 1, 2.5, 36.3, {vidrio: D, marco: FR, nx: 3});
  pano('fondo', 9, 10, 0, 2.2, 36.32, 'metal', 0x4a4440);
}
