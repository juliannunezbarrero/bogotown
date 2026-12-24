export const medidas = { ancho: 19.1, fondo: 12.8, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xdcc998, CREMA2 = 0xcfbc8d, CLARO = 0xe0d3b0, ROJO = 0x8c3432, VID = 0x46536a,
        MARCO = 0xa39a7c, NEGRO = 0x25262a, TEJA = 0x8d8a82, TEJA2 = 0x6f6d68, BLANCO = 0xe8e8e4, GRIS = 0x8f8b80;
  const h = z => 8.4 + 0.04 * z;
  const mC = [10, 5], bC = [1.5, 3.8];
  // ---- helpers for oblique walls ----
  const muro = (p, q, y0, yp, yq, mat, col) =>
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], yq, q[1]], [p[0], yp, p[1]], mat, col);
  const plano = (p, q, c) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    let nx = uz, nz = -ux;
    if ((p[0] - c[0]) * nx + (p[1] - c[1]) * nz < 0) { nx = -nx; nz = -nz; }
    return { L, pt: (a, o) => [p[0] + ux * a + nx * o, p[1] + uz * a + nz * o] };
  };
  const tira = (w, a, b, y0, y1, o, mat, col) => muro(w.pt(a, o), w.pt(b, o), y0, y1, y1, mat, col);
  const vent = (w, a, b, y0, y1, n, m, marco) => {
    const g = 0.06;
    tira(w, a, b, y0, y1, 0.025, 'vidrio', VID);
    tira(w, a, b, y0, y0 + g, 0.05, 'metal', marco);
    tira(w, a, b, y1 - g, y1, 0.05, 'metal', marco);
    for (let i = 0; i <= n; i++) {
      const c = a + g / 2 + (b - a - g) * i / n;
      tira(w, c - g / 2, c + g / 2, y0, y1, 0.05, 'metal', marco);
    }
    for (let j = 1; j < m; j++) {
      const y = y0 + (y1 - y0) * j / m;
      tira(w, a, b, y - 0.02, y + 0.02, 0.05, 'metal', marco);
    }
  };

  // ---- main body ----
  const A = [2.5, 0], B = [2.7, 1.6], C = [3.0, 5.2], D = [3.9, 12.8], E = [18.5, 10], G = [19.1, 0];
  const T = [3.426, 8.8];
  pano('frente', 2.5, 19.1, 0, 3.3, 0, 'liso', CREMA);
  muro(A, B, 0, 5.9, 5.9, 'liso', CLARO);
  muro(B, C, 0, 5.9, 5.9, 'liso', CLARO);
  muro(C, D, 0, 5.9, 5.9, 'liso', CLARO);
  muro(D, E, 0, h(D[1]), h(E[1]), 'concreto', 0xb9ab88);
  muro(E, G, 0, h(E[1]), h(0), 'concreto', 0xc2b48e);
  muro(T, D, 5.9, h(T[1]), h(D[1]), 'liso', CLARO);
  // projecting upper floors on the front
  caja(2.5, 19.1, 3.3, 5.9, -0.3, 0.02, 'liso', CREMA2);
  caja(8, 19.1, 5.8, 8.4, -0.4, 0.02, 'liso', CREMA2);
  caja(2.5, 8, 5.8, 6.35, -0.4, -0.2, 'liso', CREMA2);
  caja(2.5, 19.1, 5.76, 5.88, -0.45, -0.28, 'liso', 0xb9a679);

  // ---- open corner terrace, third floor ----
  cuad([2.5, 5.91, -0.3], [8, 5.91, -0.3], [8, 5.91, 8.8], [T[0], 5.91, 8.8], 'concreto', 0x9b8f7c);
  cuad([8, 5.9, -0.3], [8, 5.9, 8.8], [8, h(8.8), 8.8], [8, h(-0.3), -0.3], 'liso', 0xb7a67c);
  pano('frente', T[0], 8, 5.9, h(8.8), 8.8, 'liso', 0xb7a67c);
  ventana('izq', 1.2, 3.0, 6.7, 7.9, 8, {vidrio: VID, marco: ROJO, nx: 3, ny: 1});
  ventana('izq', 4.6, 6.6, 6.7, 7.9, 8, {vidrio: VID, marco: ROJO, nx: 3, ny: 1});
  pano('izq', 7.3, 8.2, 5.92, 7.9, 7.97, 'metal', 0x6e3b32);
  ventana('frente', 4.6, 6.8, 6.7, 7.9, 8.8, {vidrio: VID, marco: ROJO, nx: 3, ny: 1});
  caja(5.2, 5.5, 6.3, 8.4, -0.4, -0.15, 'liso', CREMA2);
  caja(7.8, 8.02, 6.3, 8.4, -0.4, -0.15, 'liso', CREMA2);
  caja(2.5, 2.66, 5.9, 8.4, -0.4, -0.24, 'liso', ROJO);
  caja(2.5, 8, 8.2, 8.4, -0.38, -0.24, 'liso', ROJO);
  baranda('frente', 5.5, 7.8, 6.35, -0.3, {alto: 0.75, color: 0x6b2d2a, cada: 0.14});
  baranda('frente', 2.66, 5.2, 6.35, -0.3, {alto: 0.75, color: 0x6b2d2a, cada: 0.14});
  // left edge of the terrace
  const wt = plano([2.5, 0], T, mC);
  tira(wt, 0, wt.L, 5.7, 6.2, 0.02, 'liso', CLARO);
  tira(wt, 0, wt.L, 5.72, 5.86, 0.05, 'liso', ROJO);
  tira(wt, 0, wt.L, 6.55, 6.6, 0, 'metal', 0x6b2d2a);
  tira(wt, 0, wt.L, 7.0, 7.06, 0, 'metal', 0x6b2d2a);
  for (let i = 0; i <= 58; i++) {
    const a = 0.03 + (wt.L - 0.06) * i / 58;
    tira(wt, a - 0.012, a + 0.012, 6.15, 7.03, 0, 'metal', 0x6b2d2a);
  }
  for (let i = 1; i < 5; i++) {
    const z = 8.8 * i / 5, x = 2.5 + 0.926 * i / 5;
    caja(x, x + 0.11, 5.9, h(z), z - 0.055, z + 0.055, 'metal', ROJO);
  }
  cuad([2.52, 8.2, -0.3], [T[0], h(8.8) - 0.2, 8.8], [T[0], h(8.8), 8.8], [2.52, h(-0.3), -0.3], 'liso', ROJO);

  // ---- roof: corrugated sheets, gentle slope ----
  const zf = -0.75;
  const roofX = (s, z) => {
    const l = 2.5 + 1.4 * Math.max(0, z) / 12.8;
    const r = 19.1 - 0.06 * Math.max(0, z);
    return l + (r - l) * s;
  };
  cuad([2.5, h(zf) + 0.1, zf], [19.1, h(zf) + 0.1, zf], [18.5, h(10) + 0.1, 10], [3.9, h(12.8) + 0.1, 12.8], 'concreto', TEJA);
  cuad([2.5, h(zf), zf], [19.1, h(zf), zf], [18.5, h(10), 10], [3.9, h(12.8), 12.8], 'concreto', 0x77736a);
  muro([2.5, zf], [19.1, zf], h(zf), h(zf) + 0.1, h(zf) + 0.1, 'concreto', TEJA2);
  const canto = (p, q) => cuad([p[0], h(p[1]), p[1]], [q[0], h(q[1]), q[1]], [q[0], h(q[1]) + 0.1, q[1]], [p[0], h(p[1]) + 0.1, p[1]], 'concreto', TEJA2);
  canto([2.5, zf], D); canto(D, E); canto(E, [19.1, zf]);
  const NR = 60;
  for (let i = 0; i < NR; i++) {
    const s = (i + 0.25) / NR, s2 = (i + 0.7) / NR;
    const x0 = 2.5 + 16.6 * s, x1 = 2.5 + 16.6 * s2;
    const zb = 12.8 - 2.8 * s2 - 0.05;
    cuad([x0, h(zf) + 0.13, zf], [x1, h(zf) + 0.13, zf], [roofX(s2, zb), h(zb) + 0.13, zb], [roofX(s, zb), h(zb) + 0.13, zb], 'concreto', 0x9d9a91);
    caja(x0, x1, h(zf) + 0.02, h(zf) + 0.13, zf - 0.02, zf + 0.06, 'concreto', 0x858178);
  }
  // metal flue and small tank at the back left
  caja(6.0, 6.4, 8.6, 9.45, 9.6, 10.0, 'metal', 0xb4b6b6);
  caja(5.88, 6.52, 9.45, 9.68, 9.48, 10.12, 'metal', 0xc6c8c8);
  caja(4.7, 5.5, 8.6, 9.2, 10.3, 11.1, 'liso', 0xd4d4ce);

  // ---- front: third floor windows ----
  const v3 = [[8.7, 10.5, 3], [11.4, 13.0, 3], [14.0, 15.5, 3], [16.6, 18.0, 3]];
  for (const [a, b, n] of v3) {
    ventana('frente', a, b, 6.5, 8.12, -0.4, {vidrio: VID, marco: MARCO, nx: n, ny: 1});
    caja(a - 0.06, b + 0.06, 6.42, 6.5, -0.48, -0.38, 'concreto', 0xb5a47b);
  }
  for (const x of [8.35, 10.95, 13.5, 16.05, 18.5]) caja(x - 0.12, x + 0.12, 5.88, 8.4, -0.44, -0.38, 'liso', 0xd4c294);
  // second floor windows
  const v2 = [[4.4, 6.1, 3], [10.05, 11.8, 3], [14.0, 15.65, 4], [16.0, 17.6, 3]];
  for (const [a, b, n] of v2) {
    ventana('frente', a, b, 4.0, 5.45, -0.3, {vidrio: 0x7b879a, marco: MARCO, nx: n, ny: 1});
    caja(a - 0.06, b + 0.06, 3.93, 4.0, -0.38, -0.28, 'concreto', 0xb5a47b);
  }
  ventana('frente', 8.95, 9.4, 4.75, 5.3, -0.3, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
  // drain spouts
  for (const x of [7.4, 13.2, 15.85]) caja(x - 0.05, x + 0.05, 5.6, 5.7, -0.5, -0.28, 'metal', 0x6d6a62);
  // red trims
  caja(18.8, 19.1, 3.3, 5.76, -0.33, -0.29, 'liso', ROJO);
  caja(17.6, 19.1, 3.3, 3.42, -0.35, -0.29, 'liso', ROJO);
  caja(2.5, 2.78, 3.3, 5.76, -0.33, -0.29, 'liso', ROJO);
  caja(2.5, 3.6, 3.3, 3.5, -0.35, -0.29, 'liso', ROJO);

  // ---- front: ground floor ----
  const reja = (a, b, y0, y1, n) => {
    ventana('frente', a, b, y0, y1, 0, {vidrio: 0x39414f, marco: 0x5e3024, nx: 2, ny: 1});
    const w = (b - a) / n, H = y1 - y0, m = Math.max(1, Math.round(H / w)), k = H / m, t = 0.018, z = -0.07;
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const x = a + i * w, y = y0 + j * k;
      cuad([x, y, z], [x + t, y, z], [x + w, y + k, z], [x + w - t, y + k, z], 'metal', 0x5e3024);
      cuad([x + w - t, y, z], [x + w, y, z], [x + t, y + k, z], [x, y + k, z], 'metal', 0x5e3024);
    }
  };
  reja(16.2, 17.5, 1.15, 2.5, 5);
  reja(5.2, 6.7, 1.15, 2.4, 5);
  // roller shutter
  caja(10.1, 12.9, 0, 2.75, -0.04, 0.02, 'metal', 0x6b6659);
  for (let i = 0; i < 22; i++) caja(10.2, 12.8, 0.05 + i * 0.112, 0.13 + i * 0.112, -0.075, -0.03, 'metal', 0x98958a);
  caja(10.1, 12.9, 2.53, 2.78, -0.12, 0, 'metal', 0x7d786a);
  caja(13.05, 13.4, 2.4, 2.52, -0.03, 0, 'liso', 0x2d3a35);
  // red skirting, damp base, vent, meter, downpipe
  caja(2.55, 10.1, 0.62, 0.74, -0.025, 0, 'liso', ROJO);
  caja(2.5, 10.1, 0, 0.14, -0.03, 0, 'concreto', GRIS);
  caja(12.9, 19.1, 0, 0.14, -0.03, 0, 'concreto', GRIS);
  caja(18.2, 18.5, 2.3, 2.52, -0.03, 0, 'metal', 0x6d4a3a);
  caja(18.5, 18.75, 1.45, 1.85, -0.12, 0, 'metal', 0x9a9a88);
  caja(18.9, 19.0, 0, 3.3, -0.1, 0, 'liso', 0xd2c195);

  // ---- corrugated awning on steel posts ----
  const ax0 = 3.0, ax1 = 18.1, yo = 2.95, yi = 3.5, zo = -1.45;
  inclinado(ax0, ax1, yo, zo, yi, -0.3, 'concreto', 0x7b7770);
  cuad([ax0, yo - 0.03, zo], [ax1, yo - 0.03, zo], [ax1, yi - 0.03, -0.3], [ax0, yi - 0.03, -0.3], 'metal', 0x55524d);
  for (let i = 0; i < 54; i++) {
    const x = ax0 + (ax1 - ax0) * (i + 0.25) / 54;
    inclinado(x, x + 0.13, yo + 0.03, zo - 0.02, yi + 0.03, -0.3, 'concreto', 0x99958c);
    pano('frente', x, x + 0.13, yo - 0.05, yo + 0.03, zo - 0.02, 'concreto', 0x858178);
  }
  caja(ax0, ax1, yo - 0.1, yo - 0.04, zo, zo + 0.06, 'metal', 0x40302b);
  caja(ax0, ax1, yo - 0.36, yo - 0.31, zo, zo + 0.05, 'metal', 0x40302b);
  for (let i = 0; i < 30; i++) {
    const w = (ax1 - ax0) / 30, x = ax0 + i * w, z = zo + 0.02;
    const y0 = i % 2 ? yo - 0.06 : yo - 0.34, y1 = i % 2 ? yo - 0.34 : yo - 0.06;
    cuad([x, y0, z], [x + 0.03, y0, z], [x + w, y1, z], [x + w - 0.03, y1, z], 'metal', 0x40302b);
  }
  for (let i = 0; i <= 5; i++) {
    const x = ax0 + (ax1 - ax0 - 0.07) * i / 5;
    caja(x, x + 0.07, 0, yo - 0.02, zo, zo + 0.07, 'metal', 0x3a2f2c);
    caja(x, x + 0.05, yo - 0.36, yo - 0.3, zo, 0, 'metal', 0x40302b);
  }
  for (const x of [ax0, ax1])
    cuad([x, yo - 0.45, zo], [x, yo - 0.4, 0], [x, yi - 0.03, -0.3], [x, yo, zo], 'liso', NEGRO);

  // ---- two-storey projecting volume on the left ----
  const P = [0, 2.2], Q = [2.7, 1.6], R = [3.0, 5.2], S = [0.5, 5.9];
  muro(P, Q, 0, 5.7, 6.15, 'liso', CLARO);
  muro(P, S, 0, 5.7, 5.75, 'liso', CLARO);
  muro(S, R, 0, 5.75, 6.15, 'liso', CLARO);
  cuad([0, 5.78, 2.15], [2.7, 6.23, 1.5], [3.0, 6.23, 5.25], [0.5, 5.82, 5.9], 'concreto', 0xb39a83);
  const wf = plano(P, Q, bC), wl = plano(P, S, bC), ws = plano(S, R, bC);
  cuad([0, 5.62, 2.17], [2.7, 6.07, 1.52], [2.7, 6.23, 1.5], [0, 5.78, 2.15], 'liso', ROJO);
  tira(wl, 0, wl.L, 5.64, 5.79, 0.03, 'liso', ROJO);
  tira(wf, 0, wf.L, 3.15, 3.3, 0.04, 'liso', ROJO);
  tira(wl, 0, wl.L, 3.15, 3.3, 0.03, 'liso', ROJO);
  tira(ws, 0, ws.L, 3.15, 3.3, 0.03, 'liso', ROJO);
  for (const [w, o] of [[wf, 0.03], [wl, 0.02], [ws, 0.02]]) tira(w, 0, w.L, 0, 0.35, o, 'concreto', 0xa39a88);
  // upper glazing
  vent(wf, 0.25, 1.75, 4.1, 5.5, 3, 1, 0xb9b5a4);
  vent(wl, 0.15, 0.95, 4.1, 5.45, 2, 3, 0xd8d6cc);
  vent(wl, 1.15, 3.55, 4.1, 5.45, 5, 1, 0x8a4038);
  for (const a of [1.05, 2.35, 3.62]) tira(wl, a - 0.05, a + 0.05, 3.3, 5.65, 0.07, 'metal', ROJO);
  vent(ws, 0.4, 2.1, 4.1, 5.45, 3, 1, 0x8a4038);
  // barred window to the street
  vent(wf, 0.55, 1.9, 1.5, 2.45, 8, 2, BLANCO);
  tira(wf, 2.25, 2.45, 1.6, 1.95, 0.05, 'metal', 0x77776f);
  // white door on the left face
  tira(wl, 2.35, 3.25, 0, 2.35, 0.02, 'metal', BLANCO);
  vent(wl, 2.45, 3.15, 1.1, 2.25, 5, 4, BLANCO);

  // ---- rear part of the left side ----
  const wr = plano(C, D, mC);
  tira(wr, 0.8, wr.L, 3.15, 3.32, 0.04, 'liso', ROJO);
  tira(wr, wr.L - 0.18, wr.L, 3.3, 5.9, 0.05, 'liso', ROJO);
  vent(wr, 1.0, 3.6, 4.1, 5.45, 5, 1, 0x8a4038);
  vent(wr, 4.0, 7.2, 4.1, 5.45, 6, 1, 0x8a4038);
  tira(wr, 1.1, 5.0, 0, 2.6, 0.02, 'metal', BLANCO);
  for (let i = 0; i < 4; i++) vent(wr, 1.2 + i * 0.96, 2.02 + i * 0.96, 1.2, 2.45, 4, 4, BLANCO);
  vent(wr, 5.7, 6.9, 1.2, 2.3, 4, 2, BLANCO);
  const wc = plano(T, D, mC);
  vent(wc, 1.1, 2.9, 6.8, 7.95, 3, 1, MARCO);
  tira(wc, 0, wc.L, 5.76, 5.9, 0.05, 'liso', ROJO);
  tira(wc, 0, 0.15, 5.9, h(8.8), 0.04, 'liso', ROJO);
  tira(wc, wc.L - 0.15, wc.L, 5.9, h(12.6), 0.04, 'liso', ROJO);

  // ---- back facade: plain, few windows ----
  const wb = plano(D, E, mC);
  for (let f = 0; f < 3; f++) for (let i = 0; i < 4; i++)
    vent(wb, 1.5 + i * 3.5, 2.8 + i * 3.5, 1.2 + f * 2.75, 2.3 + f * 2.75, 2, 1, MARCO);
  for (const y of [3.2, 5.85]) tira(wb, 0, wb.L, y, y + 0.12, 0.03, 'concreto', 0x9c9277);

  // ---- banners ----
  aviso('izq', 0.0, 3.4, 6.55, 7.95, 2.44, 'SENADO 7', {fondo: 0x2f9a72, tinta: 0xffffff});
  pano('frente', 2.95, 4.75, 5.2, 8.2, -0.47, 'liso', 0xe4e0dc);
  pano('frente', 3.3, 4.4, 6.35, 7.3, -0.48, 'liso', 0x8f8583);
  pano('frente', 3.6, 4.1, 7.0, 7.6, -0.49, 'liso', 0xb98f7c);
  pano('frente', 3.1, 4.6, 7.75, 7.95, -0.48, 'liso', 0xb0484a);
  pano('frente', 3.15, 4.55, 5.75, 6.1, -0.48, 'liso', 0x3c3f4a);
}
