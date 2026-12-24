export const medidas = { ancho: 28.6, fondo: 64, alto: 43.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xbf7f5a, BR2 = 0xb27350, GR = 0x9a9ea3, GR2 = 0x7f848a, MET = 0xa9adb0;
  const NEG = 0x24262a, MARCO = 0xd4d5d1, TEJ = 0x8b8780;
  const GL = [0x8fa3ae, 0xb9c3c6, 0x7a8f9c, 0xc9cfce, 0x9db0b9];
  const P = 3.6, h = 2.8;
  const H13 = P + 13 * h + 0.8, H12 = H13 - h, H11 = H13 - 2 * h;
  const XL = 1.2, XR = 17.2, ZB = 63.9;

  // ---------- helpers ----------
  const muro = (a, b, y0, y1, mat, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  const rail = (a, b, y, alto, n, col, mid) => {
    muro(a, b, y + alto - 0.07, y + alto, 'metal', col);
    if (mid) muro(a, b, y + 0.1, y + 0.15, 'metal', col);
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const w = 0.045 / L;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      muro([a[0] + dx * (t - w / 2), a[1] + dz * (t - w / 2)],
           [a[0] + dx * (t + w / 2), a[1] + dz * (t + w / 2)], y, y + alto, 'metal', col);
    }
  };
  const vent = (cara, a0, a1, y0, y1, p, k, mull) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0, a1, y0, y1, p + s * 0.03, 'liso', MARCO);
    pano(cara, a0 + 0.08, a1 - 0.08, y0 + 0.08, y1 - 0.08, p + s * 0.05, 'vidrio', GL[k % 5]);
    if (mull) {
      const m = a0 + (a1 - a0) * 0.5;
      pano(cara, m - 0.035, m + 0.035, y0 + 0.08, y1 - 0.08, p + s * 0.07, 'liso', MARCO);
    }
  };

  // ---------- main volumes ----------
  caja(3.6, 9, 0, H13, 5.2, 12, 'ladrillo', BR);
  caja(XL, 3.6, 0, H13, 8, 12, 'ladrillo', BR);
  caja(9, 12, 0, H13, 2.5, 12, 'ladrillo', BR);
  caja(12, 13.2, 0, H13, 2.5, 12, 'ladrillo', BR);
  caja(13.2, XR, 0, H13, 1.5, 12, 'ladrillo', BR);
  caja(XL, XR, 0, H13, 12, 29.5, 'ladrillo', BR);
  caja(2.6, XR, 0, H13, 29.5, 39.5, 'ladrillo', BR);
  caja(XL, XR, 0, H12, 39.5, 52, 'ladrillo', BR);
  caja(XL, XR, 0, H11, 52, ZB, 'ladrillo', BR);
  caja(XR, 28.5, 0, H12, 38, 50, 'ladrillo', BR);
  // oblique corner bay and front chamfer
  muro([XL, 8], [3.6, 4.4], 0, H13, 'ladrillo', BR);
  cuad([XL, H13, 8], [3.6, H13, 4.4], [3.6, H13, 8], [2.4, H13, 8], 'concreto', TEJ);
  muro([12, 2.5], [13.2, 1.5], 0, H13, 'ladrillo', 0xcb8d68);
  cuad([12, H13, 2.5], [13.2, H13, 1.5], [13.2, H13, 2.5], [12.6, H13, 2.5], 'concreto', TEJ);
  // grey column beside the curved balconies
  caja(3.4, 3.9, 0, H13 - 0.4, 4.3, 5.3, 'liso', GR2);

  // ---------- podium, left and curved corner ----------
  caja(0.1, 17, 0, P, 9, 63.8, 'ladrillo', BR2);
  const pod = [];
  for (let i = 0; i <= 7; i++) {
    const a = i / 7 * Math.PI / 2;
    pod.push([9 - 8.9 * Math.cos(a), 9 - 7.4 * Math.sin(a)]);
  }
  for (let i = 0; i < 7; i++) {
    const a = pod[i], b = pod[i + 1];
    muro(a, b, 0, P, 'ladrillo', BR2);
    cuad([a[0], P, a[1]], [b[0], P, b[1]], [b[0], P, 9], [a[0], P, 9], 'concreto', TEJ);
  }
  for (let i = 0; i < 9; i++)
    pano('izq', 10 + i * 2, 11.5 + i * 2, 2.4, 2.85, 0.06, 'vidrio', 0x3a4248);
  caja(0.1, 0.25, P, P + 0.3, 9, 63.8, 'ladrillo', BR2);
  for (let i = 0; i < 6; i++)
    rail([0.17, 9 + i * 9.13], [0.17, 9 + (i + 1) * 9.13], P + 0.3, 0.8, 7, MET, false);

  // ---------- curved podium terrace on the right, open and gated below ----------
  const pr = [[9, 1.6], [12, 0.5], [14.5, 0.1], [17, 0.6], [19, 2], [20, 4], [20, 12]];
  for (let i = 0; i < 6; i++) {
    const a = pr[i], b = pr[i + 1];
    muro(a, b, 2.55, 4.3, 'ladrillo', BR);
    muro([a[0], a[1] - 0.03], [b[0], b[1] - 0.03], 2.42, 2.6, 'liso', 0xe4e2da);
    rail(a, b, 4.3, 0.6, i === 5 ? 7 : 4, MET, true);
    if (b[0] - a[0] > 0.1) {
      cuad([a[0], P, a[1]], [b[0], P, b[1]], [b[0], P, 12], [a[0], P, 12], 'concreto', TEJ);
      cuad([a[0], 2.55, a[1]], [b[0], 2.55, b[1]], [b[0], 2.55, 12], [a[0], 2.55, 12], 'liso', 0xb9b2a6);
    }
    if (i >= 2) {
      rail(a, b, 0, 2.5, i === 5 ? 24 : 10, NEG, true);
      muro(a, b, 1.25, 1.31, 'metal', NEG);
    } else {
      muro(a, b, 0, 0.3, 'ladrillo', BR2);
    }
  }
  muro([20, 12], [XR, 12], 0, 4.3, 'ladrillo', BR);
  caja(19.5, 20, 0, 2.6, 3.7, 4.3, 'ladrillo', BR2);
  caja(19.5, 20, 0, 2.6, 11.5, 12, 'ladrillo', BR2);
  vent('der', 5, 7, 0.2, 2.3, XR, 2, true);
  // black security brackets
  const br = [[9.6, 1.3], [12, 0.5], [14.5, 0.1], [17, 0.6], [18.6, 1.7], [5, 2.4], [2.6, 3.9]];
  for (const q of br) {
    const x = q[0], z = q[1];
    cuad([x, 3.3, z + 0.05], [x + 0.06, 3.3, z + 0.05], [x + 0.36, 4.5, z - 0.7], [x + 0.3, 4.5, z - 0.7], 'metal', NEG);
    cuad([x, 3.35, z + 0.05], [x, 3.42, z + 0.05], [x + 0.2, 3.92, z - 0.35], [x + 0.2, 3.85, z - 0.35], 'metal', NEG);
  }

  // ---------- front: curved balconies, corner windows, small windows ----------
  const arc = [];
  for (let i = 0; i <= 6; i++) {
    const a = i / 6 * Math.PI / 2;
    arc.push([9 - 5.7 * Math.cos(a), 4.6 - 3.0 * Math.sin(a)]);
  }
  const nx = -0.832, nz = -0.555;
  const obl = (t, o) => [XL + 2.4 * t + nx * o, 8 - 3.6 * t + nz * o];
  for (let f = 0; f < 13; f++) {
    const y = P + f * h;
    for (let i = 0; i < 6; i++) {
      const a = arc[i], b = arc[i + 1];
      muro(a, b, y - 0.25, y + 0.38, 'liso', GR);
      cuad([a[0], y - 0.25, a[1]], [b[0], y - 0.25, b[1]], [b[0], y - 0.25, 5.2], [a[0], y - 0.25, 5.2], 'liso', 0x8d8a85);
      rail(a, b, y + 0.38, 0.77, 3, MET, false);
    }
    muro([9, 1.6], [9, 2.5], y - 0.25, y + 1.1, 'liso', GR);
    vent('frente', 4.3, 6.2, y + 0.05, y + 2.25, 5.2, f + 1, false);
    vent('frente', 7.0, 8.3, y + 0.05, y + 2.25, 5.2, f + 3, false);
    // oblique corner window
    muro(obl(0.1, 0.03), obl(0.9, 0.03), y + 0.75, y + 2.35, 'liso', MARCO);
    muro(obl(0.12, 0.05), obl(0.49, 0.05), y + 0.83, y + 2.27, 'vidrio', GL[(f * 2) % 5]);
    muro(obl(0.51, 0.05), obl(0.88, 0.05), y + 0.83, y + 2.27, 'vidrio', GL[(f * 2 + 1) % 5]);
    // small stair window
    ventana('frente', 10.4, 11.3, y + 1.0, y + 2.0, 2.5, { vidrio: 0x66757e, marco: 0xe6e6e2, nx: 2 });
  }
  // cap above the last balcony
  for (let i = 0; i < 6; i++) {
    const a = arc[i], b = arc[i + 1], yt = P + 13 * h;
    muro(a, b, yt - 0.2, H13, 'ladrillo', BR);
    cuad([a[0], yt - 0.2, a[1]], [b[0], yt - 0.2, b[1]], [b[0], yt - 0.2, 5.2], [a[0], yt - 0.2, 5.2], 'liso', GR);
    cuad([a[0], H13, a[1]], [b[0], H13, b[1]], [b[0], H13, 5.2], [a[0], H13, 5.2], 'concreto', TEJ);
  }
  muro([9, 1.6], [9, 2.5], P + 13 * h - 0.2, H13, 'ladrillo', BR);
  // vertical ventilation strip
  pano('frente', 9.12, 9.5, P, H13 - 0.6, 2.47, 'liso', 0xd9dad8);
  pano('frente', 9.21, 9.41, P + 0.1, H13 - 0.7, 2.45, 'metal', 0x59636f);
  caja(15.0, 15.2, 5.0, 5.35, 1.38, 1.5, 'liso', 0xe4e2da);

  // ---------- small projecting balconies ----------
  const balcon = (cara, z0, z1, y, k) => {
    const izq = cara === 'izq';
    const w = izq ? XL : XR, o = izq ? 0.35 : 18.1;
    caja(Math.min(w, o), Math.max(w, o), y - 0.2, y + 0.35, z0, z1, 'liso', GR);
    rail([o, z0], [o, z1], y + 0.35, 0.75, 6, MET, false);
    rail([w, z0], [o, z0], y + 0.35, 0.75, 1, MET, false);
    rail([w, z1], [o, z1], y + 0.35, 0.75, 1, MET, false);
    pano(cara, z0 + 0.3, z1 - 0.3, y + 0.35, y + 2.3, w + (izq ? -0.04 : 0.04), 'vidrio', GL[k % 5]);
  };

  // ---------- left side ----------
  const colsI = [[12.6, 14.4, 13], [16, 17.2, 13], [18.6, 19.8, 13], [25.6, 27, 13],
                 [41, 43, 12], [44.5, 45.8, 12], [53, 54.6, 11], [56, 57.2, 11], [58.6, 59.8, 11], [61, 63, 11]];
  for (let f = 0; f < 13; f++) {
    const y = P + f * h;
    ventana('izq', 9, 11.2, y + 0.8, y + 2.3, XL, { vidrio: GL[(f * 3) % 5], marco: MARCO, nx: 2 });
    for (let c = 0; c < colsI.length; c++) {
      const q = colsI[c];
      if (f < q[2]) vent('izq', q[0], q[1], y + 0.85, y + 2.3, XL, f * 2 + c * 3, q[1] - q[0] > 1.5);
    }
    balcon('izq', 21.5, 24.5, y, f + 2);
    if (f < 12) balcon('izq', 47.5, 50.5, y, f);
    // wide curved balconies
    for (let i = 0; i < 6; i++) {
      const a = [1.25 - 1.0 * Math.sin(Math.PI * i / 6), 29.5 + 10 * i / 6];
      const b = [1.25 - 1.0 * Math.sin(Math.PI * (i + 1) / 6), 29.5 + 10 * (i + 1) / 6];
      muro(a, b, y - 0.2, y + 0.38, 'liso', GR);
      cuad([a[0], y - 0.2, a[1]], [b[0], y - 0.2, b[1]], [2.6, y - 0.2, b[1]], [2.6, y - 0.2, a[1]], 'liso', 0x8d8a85);
      rail(a, b, y + 0.38, 0.75, 2, MET, false);
    }
    vent('izq', 30.2, 33.8, y + 0.05, y + 2.35, 2.6, f, true);
    vent('izq', 35.2, 38.8, y + 0.05, y + 2.35, 2.6, f + 2, true);
  }
  caja(0.9, 2.6, P, H13 - 0.8, 34.35, 34.65, 'liso', GR2);
  caja(0.7, 2.6, H13 - 0.8, H13 - 0.2, 29.5, 39.5, 'liso', GR);
  // brick pilasters breaking the long facade
  caja(0.85, XL, P, H13 + 0.4, 27.9, 29.5, 'ladrillo', BR2);
  caja(0.85, XL, P, H12 + 0.4, 39.5, 40.5, 'ladrillo', BR2);
  caja(0.95, XL, P, H11 + 0.4, 51.4, 52.3, 'ladrillo', BR2);

  // ---------- right side ----------
  const colsD = [[2.7, 4.5], [10, 12], [13.7, 15.7], [17.4, 19.4], [21.1, 22.9], [30.7, 31.9], [33.3, 34.5]];
  for (let f = 0; f < 13; f++) {
    const y = P + f * h;
    for (let c = 0; c < colsD.length; c++)
      vent('der', colsD[c][0], colsD[c][1], y + 0.8, y + 2.3, XR, f * 3 + c * 2, c < 5);
    balcon('der', 5.6, 8.6, y, f + 1);
    balcon('der', 25, 29.2, y, f + 3);
  }
  vent('der', 14, 21, 0.9, 2.7, XR, 2, true);
  vent('der', 25, 29, 0.6, 2.7, XR, 0, true);

  // ---------- rear wing and stair tower ----------
  pano('frente', 17.7, 20.1, 0.3, H12 - 1, 37.96, 'vidrio', 0x9fb4bf);
  for (let f = 0; f <= 12; f++)
    pano('frente', 17.7, 20.1, P + f * h - 0.25, P + f * h + 0.1, 37.93, 'liso', 0xc9ccca);
  pano('frente', 18.85, 18.95, 0.3, H12 - 1, 37.92, 'metal', MET);
  caja(14.6, 17.6, H13 - 1, 43.6, 36, 39.8, 'ladrillo', BR);
  caja(17.15, 17.6, 0, H13 - 1, 37.4, 38, 'ladrillo', BR2);
  vent('frente', 20.8, 24.2, 0.3, 2.9, 38, 1, true);
  vent('frente', 24.6, 28, 0.3, 2.9, 38, 3, true);
  for (let f = 0; f < 12; f++) {
    const y = P + f * h;
    vent('frente', 21.3, 22.7, y + 0.85, y + 2.3, 38, f, false);
    vent('frente', 24.6, 27, y + 0.85, y + 2.3, 38, f + 2, true);
    vent('der', 39.6, 41.6, y + 0.85, y + 2.3, 28.5, f + 1, false);
    vent('der', 43.2, 44.8, y + 0.85, y + 2.3, 28.5, f + 4, false);
    vent('der', 46.4, 48.4, y + 0.85, y + 2.3, 28.5, f + 2, false);
    vent('fondo', 19.5, 21.5, y + 0.85, y + 2.3, 50, f, false);
    vent('fondo', 24.5, 26.5, y + 0.85, y + 2.3, 50, f + 3, false);
  }

  // ---------- back ----------
  for (let f = 0; f < 11; f++) {
    const y = P + f * h;
    for (let c = 0; c < 4; c++)
      vent('fondo', 2.6 + c * 3.8, 4.4 + c * 3.8, y + 0.85, y + 2.3, ZB, f * 2 + c, false);
    vent('der', 53.5, 55.5, y + 0.85, y + 2.3, XR, f + 1, false);
    vent('der', 59, 61, y + 0.85, y + 2.3, XR, f + 3, false);
  }

  // ---------- roof ----------
  techo(4, 16.8, 5.6, 39.1, H13 + 0.02, 'concreto', TEJ);
  techo(1.6, 16.8, 40, 51.6, H12 + 0.02, 'concreto', TEJ);
  techo(1.6, 16.8, 52.4, 63.5, H11 + 0.02, 'concreto', TEJ);
  techo(17.6, 28.1, 38.4, 49.6, H12 + 0.02, 'concreto', TEJ);
  // stepped brick attics, machine rooms and chimneys
  caja(4.5, 13, H13, H13 + 1.3, 13, 27, 'ladrillo', BR);
  techo(4.7, 12.8, 13.2, 26.8, H13 + 1.32, 'concreto', TEJ);
  caja(6, 7.4, H13, 43.5, 7, 8.2, 'ladrillo', BR2);
  caja(5.9, 7.5, 43.2, 43.45, 6.9, 8.3, 'concreto', 0x8a6a58);
  caja(5, 12, H12, H12 + 1.7, 42, 49, 'ladrillo', BR);
  caja(3, 4.2, H12, H12 + 2.2, 44, 45.2, 'ladrillo', BR2);
  caja(5, 12, H11, H11 + 1.6, 54, 60, 'ladrillo', BR);
  caja(22, 23.2, H12, H12 + 2.3, 41, 42.2, 'ladrillo', BR2);
  // roof railings
  const RT = 0xc3c8ca;
  rail([1.3, 8.2], [1.3, 18.5], H13, 0.9, 8, RT, false);
  rail([1.3, 18.5], [1.3, 29.4], H13, 0.9, 8, RT, false);
  rail([1.3, 40.5], [1.3, 51.9], H12, 0.9, 8, RT, false);
  rail([1.3, 52.4], [1.3, 63.8], H11, 0.9, 8, RT, false);
  rail([1.3, 8], [3.6, 4.5], H13, 0.9, 3, RT, false);
  rail([17.1, 12], [17.1, 35.9], H13, 0.9, 14, RT, false);
  rail([1.3, 63.8], [17.1, 63.8], H11, 0.9, 10, RT, false);
  rail([17.7, 38.1], [28.4, 38.1], H12, 0.9, 8, RT, false);
}
