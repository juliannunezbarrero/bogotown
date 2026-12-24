export const medidas = { ancho: 150.0, fondo: 70.2, alto: 35.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xeeeeec, W2 = 0xdedfdf, G = 0xb9bbbb, LINE = 0x9b9d9e, DARK = 0x23282f;
  const NAVY = 0x1d2838, GL = 0x5d6f86, BLUE = 0x1f62c4, YEL = 0xf4c522, ROOF = 0x8d8d89;

  // ---------- helpers for the oblique left block (front runs from z=5.8 to z=0) ----------
  const zf = x => 5.85 * (1 - x / 57.6);
  const fq = (x0, x1, y0, y1, d, m, c) =>
    cuad([x0, y0, zf(x0) + d], [x1, y0, zf(x1) + d], [x1, y1, zf(x1) + d], [x0, y1, zf(x0) + d], m, c);
  const sp = (x0, x1, y0, y1, d0, d1, m, c) => {
    const a = zf(x0), b = zf(x1);
    fq(x0, x1, y0, y1, d0, m, c);
    fq(x0, x1, y0, y1, d1, m, c);
    cuad([x0, y0, a + d0], [x0, y0, a + d1], [x0, y1, a + d1], [x0, y1, a + d0], m, c);
    cuad([x1, y0, b + d0], [x1, y0, b + d1], [x1, y1, b + d1], [x1, y1, b + d0], m, c);
    cuad([x0, y1, a + d0], [x1, y1, b + d0], [x1, y1, b + d1], [x0, y1, a + d1], m, c);
    cuad([x0, y0, a + d0], [x1, y0, b + d0], [x1, y0, b + d1], [x0, y0, a + d1], m, c);
  };

  // ================= LEFT BLOCK: PODIUM =================
  const X0 = 1.4, X1 = 57.3, XW = 56.8, N = 8, bw = (X1 - X0) / N;
  sp(X0, XW, 0, 0.4, 0.9, 19.2, 'concreto', 0x6b6763);
  sp(X0, XW, 0.4, 4.2, 5, 19.2, 'liso', 0xd3d2cd);
  sp(X0, XW, 4.2, 11.6, 0.5, 19.2, 'concreto', 0xe2e2df);
  sp(X0 + 0.3, XW - 0.3, 11.6, 12.3, 1.5, 19.2, 'liso', DARK);
  sp(X0, X1, 12.3, 12.6, 0.4, 19.4, 'concreto', 0xb8aa94);
  for (let i = 0; i <= N; i++) {
    const last = i === N, w = last ? 0.9 : 0.5;
    const a = i === 0 ? X0 : last ? X1 - w : X0 + i * bw - w / 2;
    sp(a, a + w, 0, 11.9, 0.1, 1.0, 'concreto', W);
    sp(a + w / 2 - 0.08, a + w / 2 + 0.08, 11.9, 12.3, 0.45, 0.65, 'metal', W2);
  }
  for (let i = 0; i < N; i++) {
    const a = X0 + i * bw + 0.3, b = X0 + (i + 1) * bw - (i === N - 1 ? 0.95 : 0.3);
    // arcade parapet and rail
    sp(a - 0.1, b + 0.1, 0.3, 1.35, 0.6, 0.95, 'concreto', 0xe6e5e0);
    sp(a - 0.1, b + 0.1, 1.55, 1.72, 0.6, 0.74, 'metal', 0x59626b);
    // dark reveals beside the pillars
    fq(a - 0.05, a + 0.12, 4.2, 11.6, 0.45, 'liso', DARK);
    fq(b - 0.12, b + 0.05, 4.2, 11.6, 0.45, 'liso', DARK);
    // window band
    const wa = a + 0.12, wb = b - 0.12, pw = (wb - wa) / 5;
    fq(wa, wb, 8.45, 10.05, 0.46, 'liso', DARK);
    for (let k = 0; k < 5; k++)
      fq(wa + k * pw + 0.05, wa + (k + 1) * pw - 0.05, 8.53, 9.97, 0.42, 'vidrio', 0x596574);
    for (const k of [1, 4])
      fq(wa + k * pw - 0.2, wa + k * pw + 0.15, 8.53, 9.97, 0.38, 'liso', 0x2c2e30);
    fq(wa, wb, 10.75, 10.79, 0.46, 'liso', LINE);
    fq(wa, wb, 7.2, 7.24, 0.46, 'liso', LINE);
    fq(wa, wb, 4.7, 4.74, 0.46, 'liso', LINE);
    // wall inside the arcade
    if (i === N - 1) {
      fq(a + 0.6, a + 4.2, 0.6, 3.7, 4.94, 'liso', 0xe59a24);
      fq(a + 2.5, a + 3.4, 0.8, 3.1, 4.9, 'liso', 0xb8402c);
      fq(a + 4.4, b, 0.4, 3.7, 4.94, 'vidrio', 0x2b3138);
    } else {
      fq(a + 0.6, a + 1.7, 0.4, 3.1, 4.94, 'liso', 0x6d7276);
      if (i % 2) fq(a + 2.6, a + 5.2, 0.9, 3.1, 4.94, 'vidrio', 0x4b5560);
      else fq(a + 4.3, a + 5.4, 0.4, 3.1, 4.94, 'liso', 0x7f8486);
    }
  }
  // podium side towards the plaza
  pano('der', 0.7, 19.2, 4.2, 11.6, XW + 0.03, 'liso', 0x30343a);
  const zs = [6.5, 12.9, 18.9];
  for (const z of zs) caja(XW - 0.1, X1, 0, 11.9, z - 0.25, z + 0.25, 'concreto', W);
  caja(XW - 0.3, XW + 0.1, 0, 3.6, 1.1, 6.3, 'liso', 0xd9881f);
  caja(XW - 0.1, XW + 0.1, 0, 3.6, 6.7, 12.7, 'liso', 0xd9881f);
  aviso('der', 1.6, 5.8, 1.3, 2.8, XW + 0.14, 'ESTE 2025', {fondo: 0xe59a24, tinta: 0x4b1d14});
  aviso('der', 7.4, 12, 1.3, 2.8, XW + 0.14, 'EMOCIONES', {fondo: 0xe59a24, tinta: 0x4b1d14});
  caja(XW, XW + 0.15, 3.9, 11.3, 1.3, 6.0, 'liso', 0x4a1a22);
  aviso('der', 1.6, 5.7, 8.7, 10.3, XW + 0.19, 'FESTIVAL DEL MARIACHI', {fondo: 0x4a1a22, tinta: 0xf0d9a8});
  pano('der', 2.4, 4.6, 6.2, 8.2, XW + 0.18, 'liso', 0xd9b98a);
  pano('der', 2.9, 5.1, 4.4, 5.9, XW + 0.18, 'liso', 0x8c2f33);
  caja(XW, XW + 0.15, 3.9, 11.3, 7.2, 12.2, 'liso', 0xb23a3c);
  aviso('der', 7.5, 11.9, 9.2, 10.7, XW + 0.19, 'FESTIVAL', {fondo: 0xb23a3c, tinta: 0xffffff});
  pano('der', 8.2, 11.2, 4.8, 8.4, XW + 0.18, 'liso', 0x8a2630);
  caja(XW, XW + 0.12, 0, 11.3, 13.4, 18.4, 'concreto', 0xa9aaa8);
  pano('der', 13.8, 18.0, 5.2, 10.9, XW + 0.15, 'liso', 0x4c4f52);
  pano('der', 13.95, 17.85, 5.35, 10.75, XW + 0.18, 'concreto', 0xb7b8b6);
  aviso('der', 13.9, 17.9, 3.3, 4.5, XW + 0.17, 'TEATRO COLSUBSIDIO', {fondo: 0xa9aaa8, tinta: 0x55585a});

  // ================= TOWER =================
  const T0 = 1.8, T1 = 55.5, TB = 12.6, FH = 3.2, NF = 6, TT = TB + NF * FH, tw = (T1 - T0) / 8;
  const D0 = 4.6, D1 = 19.6;
  sp(T0, T1, TB, TT, D0, D1, 'liso', NAVY);
  sp(T0, T1 + 0.3, TT, TT + 0.5, D0 - 0.6, D1 + 0.3, 'concreto', 0xd9dad8);
  for (let i = 0; i < 8; i++) {
    const a = T0 + i * tw + 0.2, b = T0 + (i + 1) * tw - 0.2, pw = (b - a) / 4;
    for (let f = 0; f < NF; f++) {
      const y = TB + f * FH;
      fq(a, b, y + 0.08, y + 1.1, D0 - 0.04, 'vidrio', 0x3d4b5d);
      fq(a, b, y + 1.18, y + FH - 0.08, D0 - 0.04, 'vidrio', GL);
      fq(a + pw - 0.18, a + pw + 0.18, y + 1.18, y + FH - 0.2, D0 - 0.14, 'liso', 0x282a2d);
      fq(a + 3 * pw - 0.18, a + 3 * pw + 0.18, y + 1.18, y + FH - 0.2, D0 - 0.14, 'liso', 0x282a2d);
      fq(a, b, y + 0.3, y + FH - 0.3, D1 + 0.04, 'vidrio', 0x4a5b70);
    }
    for (let k = 1; k < 4; k++)
      fq(a + k * pw - 0.04, a + k * pw + 0.04, TB, TT, D0 - 0.09, 'metal', 0x8b949e);
  }
  for (let i = 0; i <= 8; i++) {
    const x = Math.min(T1 - 0.35, Math.max(T0, T0 + i * tw - 0.175));
    sp(x, x + 0.35, TB, TT + 0.2, D0 - 0.7, D0 + 0.05, 'concreto', W);
    sp(x, x + 0.35, TB, TT + 0.2, D1 - 0.05, D1 + 0.3, 'concreto', W2);
  }
  // tower side facing the plaza: dark curtain wall, 3 bays
  const s0 = zf(T1) + D0, s1 = zf(T1) + D1, sw = (s1 - s0) / 3;
  for (let i = 0; i < 3; i++) for (let f = 0; f < NF; f++) {
    const a = s0 + i * sw + 0.2, b = s0 + (i + 1) * sw - 0.2, y = TB + f * FH;
    ventana('der', a, b, y + 1.15, y + FH - 0.06, T1 + 0.02, {vidrio: 0x2b3d58, marco: 0x1b2330, nx: 4, ny: 1, grosor: 0.05, saliente: 0.05});
    pano('der', a, b, y + 0.06, y + 1.1, T1 + 0.03, 'vidrio', 0x1a2538);
  }
  for (let i = 0; i <= 3; i++) {
    const z = Math.min(s1 - 0.35, Math.max(s0, s0 + i * sw - 0.17));
    caja(T1 - 0.05, T1 + 0.6, TB, TT + 0.2, z, z + 0.35, 'concreto', W);
  }
  // left side of tower
  const l0 = zf(T0) + D0, l1 = zf(T0) + D1, lw = (l1 - l0) / 3;
  for (let i = 0; i < 3; i++) for (let f = 0; f < NF; f++)
    ventana('izq', l0 + i * lw + 0.3, l0 + (i + 1) * lw - 0.3, TB + f * FH + 1.1, TB + f * FH + 3, T0, {vidrio: 0x3b4c63, marco: 0x8b949e, nx: 3});
  // penthouse with sign
  caja(34, 52, TT + 0.4, 35.5, 9, 18, 'concreto', 0xd5d6d4);
  aviso('der', 10, 17, TT + 0.9, 35.2, 52.05, 'Colsubsidio', {fondo: 0x1d5596, tinta: YEL});
  caja(12, 20, TT + 0.4, 34.2, 12, 19, 'concreto', 0xc4c5c3);

  // ================= REAR OF LEFT BLOCK =================
  caja(2.1, 57.3, 0, 11.5, 19, 31.1, 'concreto', 0xd6d6d2);
  caja(26.6, 57.3, 0, 9.5, 31, 60.2, 'concreto', 0xd2d2ce);
  techo(2.3, 57.1, 25.6, 31, 11.53, 'concreto', ROOF);
  techo(26.8, 57.1, 31.2, 60, 9.53, 'concreto', ROOF);
  rejilla(27, 57, 1.2, 9, 6, 2, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 60.2, {vidrio: 0x55626f, marco: 0x9aa0a4, nx: 3}), {margenX: 1, margenY: 1});
  rejilla(3, 26, 4, 11, 4, 2, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 31.1, {vidrio: 0x55626f, marco: 0x9aa0a4, nx: 3}), {margenX: 1, margenY: 0.9});
  rejilla(32, 60, 4.5, 9, 5, 1, (a, b, c, d) =>
    ventana('izq', a, b, c, d, 26.6, {vidrio: 0x55626f, marco: 0x9aa0a4, nx: 3}), {margenX: 1, margenY: 1.2});

  // ================= CENTRAL BLOCK (behind the plaza) =================
  const CZ = 19.75, CG = 22, CS = 8, CT = 15;
  caja(57.2, 93.6, 0, CS, CG, 42, 'concreto', 0xdcdddc);
  caja(57.6, 93.05, CS, CT, CZ, 42, 'concreto', W);
  caja(57.2, 93.6, 0, 10, 41.9, 60.4, 'concreto', 0xd4d4d0);
  techo(57.8, 92.9, 20, 41.8, CT + 0.03, 'concreto', ROOF);
  techo(57.8, 93.4, 42.1, 60.2, 10.03, 'concreto', ROOF);
  caja(57.6, 93.05, CT, CT + 0.14, CZ, CZ + 0.3, 'metal', 0x77797a);
  // strip of 11 windows, paired small windows above, panel joints
  for (let i = 0; i < 11; i++) {
    const a = 58.1 + i * 2.95;
    ventana('frente', a, a + 2.6, 10.5, 11.75, CZ, {vidrio: 0x75828b, marco: 0xc6c9ca, nx: 2});
  }
  for (let i = 0; i < 6; i++) {
    const x = 60.3 + i * 5.6;
    ventana('frente', x, x + 0.6, 12.5, 13.4, CZ, {vidrio: 0x3b3f43, marco: 0x77736e, nx: 1});
    ventana('frente', x + 0.95, x + 1.55, 12.5, 13.4, CZ, {vidrio: 0x3b3f43, marco: 0x77736e, nx: 1});
    const j = 63.4 + i * 5.6;
    if (j < 93) pano('frente', j, j + 0.04, CS, CT, CZ - 0.015, 'liso', G);
    const l = 62.4 + i * 5.6;
    caja(l, l + 0.12, CT, CT + 0.45, CZ + 0.05, CZ + 0.2, 'metal', 0x3a3a3a);
    caja(l - 0.25, l + 0.35, CT + 0.35, CT + 0.7, CZ, CZ + 0.4, 'metal', 0x3a3a3a);
  }
  // ground-floor pillars
  for (const x of [57.6, 65.2, 71, 76.7, 82.6, 87.6, 92.4])
    caja(x, x + 0.5, 0, CS, CG - 0.5, CG + 0.1, 'concreto', W);
  // left entrance (health centre)
  pano('frente', 58.1, 65.2, 0, 5.8, CG - 0.02, 'liso', 0x2a2d30);
  ventana('frente', 58.6, 64.8, 0.1, 4.1, CG - 0.04, {vidrio: 0x37424b, marco: 0x85898c, nx: 4, ny: 2});
  caja(58.1, 65.2, 4.4, 5.5, CG - 0.4, CG, 'liso', 0xe8eaec);
  aviso('frente', 58.1, 61.6, 4.4, 5.5, CG - 0.43, 'Centro Médico', {fondo: 0xe9edf2, tinta: 0x24539b});
  aviso('frente', 61.6, 65.2, 4.4, 5.5, CG - 0.43, 'Famisanar', {fondo: 0x2b9fc4, tinta: 0xffffff});
  // cash machines
  for (const x of [66.4, 68.6]) {
    caja(x, x + 1.6, 0, 2.7, CG - 0.15, CG + 0.1, 'metal', 0x8b9196);
    pano('frente', x + 0.35, x + 1.25, 0.9, 1.8, CG - 0.17, 'vidrio', 0x26323d);
    aviso('frente', x, x + 1.6, 2.1, 2.7, CG - 0.18, 'ATM', {fondo: 0x234a9e, tinta: 0xffffff});
  }
  // supermarket entrance
  pano('frente', 71.5, 76.7, 0, 4.4, CG - 0.02, 'liso', 0x3a3d40);
  pano('frente', 77.2, 82.6, 0, 4.4, CG - 0.02, 'liso', 0x3a3d40);
  ventana('frente', 71.7, 76.5, 0.1, 4.2, CG - 0.04, {vidrio: 0x5b6b74, marco: 0xd5d7d8, nx: 4, ny: 2});
  ventana('frente', 77.4, 82.4, 0.1, 4.2, CG - 0.04, {vidrio: 0x5b6b74, marco: 0xd5d7d8, nx: 4, ny: 2});
  aviso('frente', 72.5, 75.7, 2.4, 3.8, CG - 0.14, 'Bienvenidos', {fondo: 0x3b2f86, tinta: 0xffffff});
  caja(71, 83.1, 4.4, 6.0, CG - 0.85, CG, 'liso', 0x1d80c8);
  pano('frente', 71, 74.4, 4.4, 6.0, CG - 0.87, 'liso', YEL);
  aviso('frente', 71.9, 73.6, 4.65, 5.75, CG - 0.9, '<m', {fondo: 0x1d64b4, tinta: 0xffffff});
  aviso('frente', 74.7, 79.6, 4.5, 5.9, CG - 0.9, 'merkado', {fondo: 0x1d80c8, tinta: 0xffffff});
  aviso('frente', 79.8, 82.9, 4.65, 5.5, CG - 0.9, 'Colsubsidio', {fondo: 0x1d80c8, tinta: 0xffffff});
  // right-hand window behind the statue
  ventana('frente', 88.3, 92.2, 1.7, 4.2, CG, {vidrio: 0x48545c, marco: 0x8b8f92, nx: 4, ny: 2});
  // rooftop plant, back
  caja(80, 87, CT, 17.2, 29, 35, 'concreto', 0xc9cac8);
  caja(64, 68, CT, 16.4, 30, 34, 'metal', 0xaeb2b4);
  rejilla(58, 93, 4, 9.5, 7, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 60.4, {vidrio: 0x55626f, marco: 0x9aa0a4, nx: 3}), {margenX: 1, margenY: 1.6});
  rejilla(58, 93, 11, 14, 7, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 42, {vidrio: 0x55626f, marco: 0x9aa0a4, nx: 3}), {margenX: 1, margenY: 0.7});

  // ================= RIGHT BLOCK (six thin-shell vaults) =================
  const V0 = 93.3, V1 = 124.95, B = 6, vw = (V1 - V0) / B, P = 1.3, SP = 8.8, R = 1.4, ZB = 52.9;
  caja(V0 + 0.15, V1, 0, SP, P, ZB, 'concreto', W);
  const arc = t => SP + 0.05 + R * 4 * t * (1 - t);
  const S = 12, th = 0.24;
  for (let i = 0; i < B; i++) {
    const x0 = V0 + i * vw;
    for (let k = 0; k < S; k++) {
      const a = x0 + vw * k / S, b = x0 + vw * (k + 1) / S;
      const ya = arc(k / S), yb = arc((k + 1) / S);
      cuad([a, ya + th, 0.35], [b, yb + th, 0.35], [b, yb + th, ZB], [a, ya + th, ZB], 'concreto', 0xb4b4b0);
      cuad([a, ya, 0.35], [b, yb, 0.35], [b, yb, P + 0.1], [a, ya, P + 0.1], 'concreto', 0xcfd0ce);
      cuad([a, ya, 0.35], [b, yb, 0.35], [b, yb + th, 0.35], [a, ya + th, 0.35], 'liso', 0xf0f0ee);
      cuad([a, SP - 0.1, P + 0.05], [b, SP - 0.1, P + 0.05], [b, yb + 0.05, P + 0.05], [a, ya + 0.05, P + 0.05], 'concreto', 0xc3c5c5);
      cuad([a, SP - 0.1, ZB], [b, SP - 0.1, ZB], [b, yb + th, ZB], [a, ya + th, ZB], 'concreto', 0xcfd0ce);
    }
  }
  for (let i = 0; i <= B; i++) {
    const c = V0 + i * vw, a = Math.max(V0, Math.min(V1 - 0.5, c - 0.25));
    caja(a, a + 0.5, 0.3, SP + 0.12, 0.5, P + 0.05, 'concreto', 0xf2f2f0);
    caja(a, a + 0.5, 0, 0.3, 0.5, P + 0.05, 'concreto', 0x77736c);
  }
  const glassCol = [0x2f86b8, BLUE, BLUE, BLUE, 0x2a72c6, 0x55666a];
  for (let i = 0; i < B; i++) {
    const a = V0 + i * vw + (i === 0 ? 0.5 : 0.25), b = V0 + (i + 1) * vw - (i === B - 1 ? 0.5 : 0.25), w = b - a;
    caja(a, b, 8.25, 8.72, 0.85, P + 0.05, 'concreto', 0xf0f0ee);
    caja(a, b, 5.2, 5.72, 1.05, P + 0.05, 'concreto', 0xf0f0ee);
    pano('frente', a, b, 5.68, 5.74, 1.03, 'liso', LINE);
    caja(a, b, 3.02, 3.2, 0.95, P + 0.05, 'concreto', 0xe4e4e2);
    for (const k of [1, 2]) {
      const x = a + w * k / 3;
      pano('frente', x - 0.015, x + 0.015, 5.75, 8.25, P - 0.015, 'liso', LINE);
      if (i > 0) pano('frente', x - 0.015, x + 0.015, 3.2, 5.2, P - 0.015, 'liso', LINE);
    }
    const clear = i === B - 1;
    caja(a, b, 0, clear ? 0.12 : 0.4, P - 0.25, P + 0.05, 'concreto', 0x9c866c);
    ventana('frente', a + 0.05, b - 0.05, clear ? 0.12 : 0.4, 3.0, P, {vidrio: glassCol[i], marco: 0xc3c8ca, nx: 3});
    if (!clear) {
      // vinyl clouds
      for (const [t, y, s] of [[0.12, 2.5, 0.8], [0.6, 2.62, 0.6]]) {
        const x = a + w * t;
        pano('frente', x, x + s, y, y + 0.14, P - 0.075, 'liso', 0xe9ebe4);
        pano('frente', x + s * 0.25, x + s * 0.7, y + 0.14, y + 0.27, P - 0.075, 'liso', 0xe9ebe4);
      }
    }
  }
  const bx = i => V0 + i * vw;
  // vinyl graphics and lettering
  pano('frente', bx(0) + 1.1, bx(0) + 1.9, 0.6, 1.5, P - 0.075, 'liso', 0xc9c637);
  pano('frente', bx(0) + 1.2, bx(0) + 1.9, 1.75, 2.15, P - 0.075, 'liso', 0xe4d04c);
  pano('frente', bx(0) + 2.3, bx(0) + 3.4, 0.8, 1.35, P - 0.075, 'liso', 0xd9e4e6);
  aviso('frente', bx(1) + 0.5, bx(2) - 0.5, 1.85, 2.3, P - 0.08, 'Cuando construimos algo,', {fondo: BLUE, tinta: 0xffffff});
  aviso('frente', bx(1) + 0.5, bx(2) - 0.5, 1.35, 1.85, P - 0.08, 'lo hacemos en grande.', {fondo: BLUE, tinta: YEL});
  aviso('frente', bx(2) + 0.5, bx(3) - 0.5, 1.85, 2.3, P - 0.08, 'Aquí lo estamos haciendo', {fondo: BLUE, tinta: 0xffffff});
  aviso('frente', bx(2) + 1.5, bx(3) - 1.5, 1.4, 1.85, P - 0.08, 'para ti.', {fondo: BLUE, tinta: 0xfff0a0});
  aviso('frente', bx(3) + 0.45, bx(3) + 1.25, 1.35, 2.3, P - 0.08, '<', {fondo: BLUE, tinta: YEL});
  aviso('frente', bx(3) + 1.3, bx(4) - 0.6, 1.45, 2.2, P - 0.08, 'Colsubsidio', {fondo: BLUE, tinta: 0xffffff});
  pano('frente', bx(4) + 1.2, bx(4) + 3.6, 0.5, 1.25, P - 0.075, 'liso', 0xd5e6e4);
  pano('frente', bx(4) + 4.2, bx(4) + 4.7, 0.6, 1.2, P - 0.075, 'liso', 0xe3cf4e);
  aviso('frente', bx(5) + 0.6, bx(5) + 1.7, 1.3, 2.4, P - 0.08, 'Droguería', {fondo: 0x2b2a5e, tinta: 0xffffff});
  pano('frente', bx(5) + 2.2, bx(5) + 3.2, 0.7, 2.4, P - 0.075, 'liso', 0xd5dcdf);
  pano('frente', bx(5) + 2.3, bx(5) + 2.7, 1.6, 2.3, P - 0.09, 'liso', 0x5b3f8f);
  pano('frente', bx(5) + 2.75, bx(5) + 3.1, 0.8, 1.5, P - 0.09, 'liso', 0x5b3f8f);
  // first bay: upper window band
  ventana('frente', V0 + 0.6, V0 + 3.9, 3.95, 5.15, P, {vidrio: 0x9ba3a5, marco: 0xd5d7d6, nx: 2});
  ventana('frente', V0 + 4.15, V0 + vw - 0.3, 3.95, 5.15, P, {vidrio: 0x9ba3a5, marco: 0xd5d7d6, nx: 1});
  // wall lamps
  for (const x of [bx(0) + 2.5, bx(3) + 0.7, bx(5) + 1.7])
    caja(x, x + 0.55, 5.5, 5.75, 0.7, 1.1, 'metal', 0xb9a878);
  // ventilation pipe at the right end
  caja(124.0, 124.35, 4.3, 6.9, 0.55, 0.9, 'metal', 0xdfe1e0);
  caja(124.0, 124.9, 6.7, 7.05, 0.25 + 0.15, 0.75, 'metal', 0xdfe1e0);
  caja(124.55, 124.9, 6.9, 10.4, 0.4, 0.75, 'metal', 0xdfe1e0);
  caja(124.1, 124.9, 10.2, 10.55, 0.4, 0.75, 'metal', 0xdfe1e0);
  caja(124.0, 124.5, 4.1, 4.4, 0.5, P, 'metal', 0xdfe1e0);

  // plaza-facing side of the vaulted block
  const XS = V0 + 0.15;
  caja(V0, XS + 0.05, SP - 0.3, SP + 0.12, 0.5, 21.9, 'concreto', 0xd8d9d7);
  caja(V0, XS + 0.05, 5.2, 5.45, P, 21.9, 'concreto', 0xe6e6e4);
  caja(V0, XS + 0.05, 3.55, 3.8, P, 21.9, 'concreto', 0xe6e6e4);
  for (const z of [1.9, 6.4, 10.9, 15.0])
    ventana('izq', z, z + (z > 14 ? 2.8 : 4), 3.9, 5.1, XS, {vidrio: 0x8f989b, marco: 0xd5d7d6, nx: 2});
  for (const z of [6.15, 10.65, 14.75, 18.4])
    pano('izq', z - 0.02, z + 0.02, 5.45, SP - 0.3, XS - 0.015, 'liso', LINE);
  // right side: blank party wall with pilasters
  for (let k = 0; k < 9; k++) {
    const z = 3 + k * 5.8;
    pano('der', z, z + 0.4, 0, SP, V1 + 0.02, 'concreto', 0xd2d3d1);
  }

  // ================= REAR ANNEX =================
  caja(93.0, 149.6, 0, 9, 52.85, 69.1, 'concreto', 0xd6d6d2);
  techo(93.2, 149.4, 53.1, 68.9, 9.03, 'concreto', ROOF);
  rejilla(94, 149, 0.5, 8.6, 10, 2, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 69.1, {vidrio: 0x55626f, marco: 0x9aa0a4, nx: 3}), {margenX: 1, margenY: 1.1});
  rejilla(126, 149, 4.5, 8.6, 4, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 52.85, {vidrio: 0x55626f, marco: 0x9aa0a4, nx: 3}), {margenX: 1, margenY: 1.1});
  rejilla(53.5, 68.5, 4.5, 8.6, 3, 1, (a, b, c, d) =>
    ventana('der', a, b, c, d, 149.6, {vidrio: 0x55626f, marco: 0x9aa0a4, nx: 3}), {margenX: 1, margenY: 1.1});
  caja(130, 136, 9, 10.6, 58, 63, 'metal', 0xb3b7b9);
}
