export const medidas = { ancho: 18.1, fondo: 28.7, alto: 19.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const G = 0x9b9b9e, GP = 0xa3a3a5, GB = 0xa19f9b, OSC = 0x6f6e70, MURO = 0x77767a;
  const MARCO = 0x3b322d, NEGRO = 0x17181a, VID = 0x7d8a96, CORT = 0xc3cbd0;
  const X0 = 0.12, X1 = 17.98, ZB = 28.65;
  const YS = 5.4, H = 2.65, YT = 16.1, ZG = 1.0;

  // ---------- upper massing (with side light court) ----------
  caja(X0, X1, YS, YT, 0.25, 12.3, 'concreto', G);
  caja(4.62, X1, 0, YT, 12.3, 17.42, 'concreto', G);
  caja(X0, X1, 0, YT, 17.42, ZB, 'concreto', G);
  techo(X0, X1, 0.25, 12.3, YT + 0.02, 'concreto', 0x7c7a77);
  techo(4.62, X1, 12.3, 17.42, YT + 0.02, 'concreto', 0x7c7a77);
  techo(X0, X1, 17.42, ZB, YT + 0.02, 'concreto', 0x7c7a77);

  const soffit = (a, b, z0, z1, y, c) =>
    cuad([a, y, z0], [b, y, z0], [b, y, z1], [a, y, z1], 'concreto', c);
  soffit(X0, X1, 0.25, 2.0, YS - 0.005, OSC);

  // projecting vertical piers of the facade
  const piers = [[X0, 1.9, 0], [3.35, 4.1, 0], [7.2, 8.0, 0], [11.05, 12.95, 0], [14.65, 16.1, 0.12], [16.1, X1, 0]];
  for (const [a, b, z] of piers) {
    caja(a, b, YS, 16.75, z, 0.45, 'concreto', GP);
    soffit(a, b, z, 0.26, YS, OSC);
  }
  // front parapet over recessed bays
  for (const [a, b] of [[1.9, 3.35], [4.1, 7.2], [8.0, 11.05], [12.95, 14.65]])
    caja(a, b, YT, 16.6, 0.25, 0.45, 'concreto', G);
  // remaining parapets
  caja(X0, X0 + 0.2, YT, 16.6, 0.45, 12.3, 'concreto', G);
  caja(X0, X0 + 0.2, YT, 16.6, 17.42, ZB, 'concreto', G);
  caja(X1 - 0.2, X1, YT, 16.6, 0.45, ZB, 'concreto', G);
  caja(X0 + 0.2, X1 - 0.2, YT, 16.6, ZB - 0.2, ZB, 'concreto', G);
  caja(X0 + 0.2, 4.82, YT, 16.6, 12.1, 12.3, 'concreto', G);
  caja(X0 + 0.2, 4.82, YT, 16.6, 17.42, 17.62, 'concreto', G);
  caja(4.62, 4.82, YT, 16.6, 12.3, 17.42, 'concreto', G);

  // ---------- upper windows: 4 floors ----------
  const banda = (a, b, y0, y1, p, n, seed, transom) => {
    const w = (b - a) / n, yt = transom ? y0 + transom : y0;
    for (let i = 0; i < n; i++) {
      const claro = (i * 2 + seed * 3) % 5 < 2;
      ventana('frente', a + i * w, a + (i + 1) * w, yt, y1, p, {vidrio: claro ? CORT : VID, marco: MARCO, grosor: 0.045});
    }
    if (transom)
      ventana('frente', a, b, y0, yt, p, {vidrio: 0x8b939a, marco: MARCO, grosor: 0.045, nx: n > 2 ? n : 1});
  };
  for (let f = 0; f < 4; f++) {
    const y = YS + f * H, s = y + 0.85, t = y + 2.6;
    banda(1.98, 3.3, s, t, 0.25, 2, f + 1, 0);
    banda(4.13, 7.17, s, t, 0.25, 4, f, 0.36);
    banda(8.03, 11.02, s, t, 0.25, 4, f + 2, 0.36);
    banda(13.05, 14.6, s + 0.05, t, 0.25, 2, f + 3, 0);
    // narrow, taller window with unequal panes
    const n0 = s - 0.27, n1 = t + 0.02;
    ventana('frente', 14.85, 15.4, n0 + 0.4, n1, 0.12, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('frente', 15.4, 16.05, n0 + 0.4, n1, 0.12, {vidrio: f % 2 ? VID : CORT, marco: MARCO, grosor: 0.05});
    ventana('frente', 14.85, 16.05, n0, n0 + 0.4, 0.12, {vidrio: 0x8b939a, marco: MARCO, grosor: 0.05});
    // white roller blind strip at the top of the narrow window
    pano('frente', 14.92, 15.98, n1 - 0.32, n1 - 0.06, 0.075, 'liso', 0xd9dcde);
  }
  aviso('frente', 4.6, 6.9, 5.52, 5.98, 0.235, 'Cascada 6', {fondo: G, tinta: 0x26262a});

  // ---------- ground floor, set back under the overhang ----------
  caja(X0, 4.2, 0, YS, ZG, 12.3, 'concreto', GB);
  caja(4.2, 7.1, 0, 1.5, ZG, 2.0, 'concreto', 0xa58f6a);
  caja(4.2, 7.1, 0, YS, 2.0, 12.3, 'concreto', GB);
  caja(7.1, 13.9, 0, YS, ZG, 12.3, 'concreto', GB);
  caja(17.5, X1, 0, YS, ZG, 12.3, 'concreto', GB);
  caja(13.9, 17.5, 2.35, YS, ZG, 12.3, 'concreto', GB);
  // garage
  caja(13.9, 17.5, 0, 2.35, 3.2, 12.3, 'liso', 0x151517);
  pano('frente', 13.95, 17.45, 0.02, 2.3, 3.18, 'liso', 0x0d0e10);
  soffit(13.9, 17.5, ZG, 3.2, 2.345, 0x3a3a3c);
  caja(13.9, 14.02, 0, 2.35, 1.1, 1.25, 'metal', 0x2b2b2d);
  caja(17.38, 17.5, 0, 2.35, 1.1, 1.25, 'metal', 0x2b2b2d);
  caja(14.02, 17.38, 2.15, 2.35, 1.1, 1.25, 'metal', 0x2b2b2d);
  // pilasters and base band
  for (const [a, b] of [[7.1, 7.72], [10.72, 11.22], [13.78, 14.75], [17.68, X1]])
    caja(a, b, 2.9, YS, 0.88, ZG, 'concreto', GP);
  caja(7.1, X1, 2.35, 2.9, 0.88, ZG, 'concreto', GP);

  // glazed ground-floor windows with diamond grilles
  const rombos = (a, b, y0, y1, p) => {
    const k = 1.15, paso = 0.42, w = b - a, h = y1 - y0, g = 0.013;
    for (let c = -w * k + paso / 2; c < h; c += paso) {
      const u0 = Math.max(0, -c / k), u1 = Math.min(w, (h - c) / k);
      if (u1 - u0 < 0.06) continue;
      const v0 = c + k * u0, v1 = c + k * u1;
      cuad([a + u0, y0 + v0 - g, p], [a + u1, y0 + v1 - g, p], [a + u1, y0 + v1 + g, p], [a + u0, y0 + v0 + g, p], 'liso', 0xb3a595);
      cuad([b - u0, y0 + v0 - g, p], [b - u1, y0 + v1 - g, p], [b - u1, y0 + v1 + g, p], [b - u0, y0 + v0 + g, p], 'liso', 0xb3a595);
    }
  };
  ventana('frente', 7.8, 10.65, 3.35, 5.33, ZG, {vidrio: 0x3d3230, marco: MARCO, nx: 4, saliente: 0.08});
  ventana('frente', 7.8, 10.65, 2.95, 3.35, ZG, {vidrio: 0x3d3230, marco: MARCO, nx: 4, saliente: 0.08});
  rombos(7.87, 10.58, 3.1, 5.26, 0.94);
  ventana('frente', 11.3, 13.7, 3.35, 5.33, ZG, {vidrio: 0x45322d, marco: MARCO, nx: 3, saliente: 0.08});
  ventana('frente', 11.3, 13.7, 2.95, 3.35, ZG, {vidrio: 0x45322d, marco: MARCO, nx: 3, saliente: 0.08});
  rombos(11.37, 13.63, 3.1, 5.26, 0.94);
  ventana('frente', 14.92, 15.5, 3.65, 5.3, ZG, {vidrio: 0x4a5158, marco: NEGRO, saliente: 0.08});
  ventana('frente', 15.5, 16.9, 3.65, 5.3, ZG, {vidrio: 0x56606a, marco: NEGRO, saliente: 0.08});
  ventana('frente', 16.9, 17.5, 3.65, 5.3, ZG, {vidrio: 0x4a5158, marco: NEGRO, saliente: 0.08});
  rombos(14.99, 16.83, 3.72, 5.23, 0.94);

  // recessed glass entrance
  ventana('frente', 4.25, 5.1, 1.5, 5.3, 2.0, {vidrio: 0x23282d, marco: NEGRO, ny: 2});
  ventana('frente', 5.1, 6.2, 1.5, 4.0, 2.0, {vidrio: 0x2c3238, marco: NEGRO, nx: 2});
  ventana('frente', 5.1, 6.2, 4.0, 5.3, 2.0, {vidrio: 0x23282d, marco: NEGRO});
  ventana('frente', 6.2, 7.05, 1.5, 5.3, 2.0, {vidrio: 0x23282d, marco: NEGRO, ny: 2});
  caja(5.62, 5.68, 2.3, 3.1, 1.88, 2.0, 'metal', 0xa8a8a8);
  // service door and window on the left
  ventana('frente', 2.35, 3.25, 1.5, 4.0, ZG, {vidrio: 0x25282c, marco: NEGRO});
  ventana('frente', 0.6, 1.8, 3.2, 4.9, ZG, {vidrio: 0x4a5158, marco: MARCO, nx: 2});

  // ---------- entrance stairs, planters ----------
  for (let i = 0; i < 8; i++)
    caja(3.6, 6.2, 0, (i + 1) * 0.1875, -1.5 + i * 0.3, ZG, 'concreto', i % 2 ? 0xb79d70 : 0xad9367);
  for (const [a, b] of [[3.4, 3.6], [6.2, 6.42]]) {
    caja(a, b, 0, 1.1, -1.5, ZG, 'concreto', MURO);
    caja(a, b, 1.1, 1.6, 0, ZG, 'concreto', MURO);
    const xm = (a + b) / 2;
    for (let i = 0; i < 9; i++) {
      const z = -1.42 + i * 0.29;
      caja(xm - 0.015, xm + 0.015, 1.05, 1.95 + i * 0.07, z, z + 0.03, 'metal', NEGRO);
    }
    cuad([xm, 1.92, -1.45], [xm, 2.51, 0.98], [xm, 2.57, 0.98], [xm, 1.98, -1.45], 'metal', NEGRO);
    cuad([xm - 0.03, 1.98, -1.45], [xm + 0.03, 1.98, -1.45], [xm + 0.03, 2.57, 0.98], [xm - 0.03, 2.57, 0.98], 'metal', NEGRO);
  }
  // main planter
  caja(6.42, 13.88, 0, 1.1, -1.5, ZG, 'concreto', MURO);
  caja(6.42, 13.88, 0.72, 0.75, -1.51, -1.5, 'liso', 0x55545a);
  techo(6.6, 13.68, -1.32, ZG, 1.115, 'liso', 0x5f8a34);
  caja(6.6, 13.68, 1.1, 1.32, 0.0, 0.35, 'liso', 0x8d9a78);
  caja(6.6, 13.68, 1.1, 1.7, 0.35, 0.86, 'liso', 0x33482b);
  for (let i = 0; i < 90; i++) {
    const x = 6.85 + i * 0.074, dx = Math.sin(i * 2.4) * 0.2;
    const z = 0.42 + (i % 4) * 0.1, h = 2.35 + Math.sin(i * 1.7) * 0.3;
    cuad([x - 0.035, 1.5, z], [x + 0.035, 1.5, z], [x + dx + 0.008, h, z - 0.08], [x + dx - 0.008, h, z - 0.08],
      'liso', i % 3 ? 0x4c6a3c : 0x6b8550);
  }
  // left planter
  caja(X0, 3.4, 0, 1.1, -1.5, ZG, 'concreto', MURO);
  techo(X0 + 0.18, 3.3, -1.32, ZG, 1.115, 'liso', 0x5f8a34);
  caja(X0 + 0.18, 2.2, 1.1, 1.6, 0.4, 0.95, 'liso', 0x3b5230);
  // garage ramp side wall with brick coping
  caja(17.55, X1, 0, 1.15, -1.5, ZG, 'concreto', MURO);
  caja(17.55, X1, 1.15, 1.25, -1.5, ZG, 'ladrillo', 0x7d5140);

  // ---------- attic / penthouse ----------
  caja(3.35, 8.0, YT, 18.45, 0.46, 4.0, 'concreto', G);
  caja(4.62, 14.2, YT, 18.45, 4.0, 17.4, 'concreto', G);
  caja(3.3, 7.2, 18.45, 18.6, 0.36, 4.05, 'concreto', 0x858487);
  caja(4.62, 14.3, 18.45, 18.6, 4.05, 17.4, 'concreto', 0x858487);
  caja(7.2, 8.0, 16.75, 18.9, 0, 1.6, 'concreto', GP);
  caja(7.12, 8.08, 18.9, 19.0, 0, 1.7, 'concreto', 0x858487);
  caja(3.35, 3.7, 16.75, 18.45, 0.2, 0.46, 'concreto', GP);
  banda(3.75, 7.15, 16.72, 18.35, 0.46, 4, 1, 0);
  ventana('izq', 0.9, 3.6, 16.9, 18.3, 3.35, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('der', 1.9, 3.7, 16.3, 18.3, 8.0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 8.5, 13.8, 16.25, 18.2, 4.0, {vidrio: VID, marco: MARCO, nx: 5});
  ventana('der', 5.5, 9.5, 16.9, 18.2, 14.2, {vidrio: VID, marco: MARCO, nx: 4});
  ventana('fondo', 6, 12.5, 16.9, 18.2, 17.4, {vidrio: VID, marco: MARCO, nx: 5});
  caja(10.5, 11.6, 18.6, 19.1, 9, 10.2, 'concreto', 0x8d8c8e);
  caja(10.4, 11.7, 19.1, 19.2, 8.9, 10.3, 'concreto', 0x77767a);
  // rooftop hedge on the right end
  caja(15.6, 17.7, YT, 17.15, 0.5, 1.2, 'liso', 0x3c5a31);

  // ---------- light court, back and sides ----------
  for (let f = 0; f < 5; f++) {
    const y = f === 0 ? 2.75 : YS + (f - 1) * H, s = y + 0.9, t = y + 2.4;
    ventana('izq', 13.2, 14.5, s, t, 4.62, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 15.2, 16.5, s, t, 4.62, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 1.4, 3.2, s, t, 12.3, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 1.4, 3.2, s, t, 17.42, {vidrio: VID, marco: MARCO, nx: 2});
    for (const [a, b, n] of [[1.2, 3.0, 2], [4.2, 7.2, 4], [8.0, 11.0, 4], [12.4, 14.0, 2], [15.0, 16.6, 2]])
      ventana('fondo', a, b, s, t, ZB, {vidrio: (f + n) % 3 ? VID : CORT, marco: MARCO, nx: n});
  }
  ventana('fondo', 7.4, 9.0, 0.05, 2.3, ZB, {vidrio: 0x2c3238, marco: NEGRO, nx: 2});
}
