export const medidas = { ancho: 18.2, fondo: 41.6, alto: 21.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5795c, BR2 = 0x9c5a43, CORAL = 0xb8694e, CORAL2 = 0xa85a45;
  const CREMA = 0xcfc3a4, CREMA2 = 0xa3977b, QUOIN = 0xe4dfd0;
  const MARCO = 0x25282a, VID = 0x9fb0b8, VIDC = 0xc3cccd, REJA = 0x9a8252, OSC = 0x17181a;
  const XL = 4.1, XR = 18.0, ZB = 37.6, H = 19.2, N = 6, HP = 2.7;
  const F = i => 3.0 + HP * i;

  // ---------- ground floor (set back under the overhang) ----------
  caja(XL, 17.0, 0, 2.6, 1.2, 36.9, 'liso', CORAL);
  caja(XL, 6.2, 0, 2.6, 0.8, 1.3, 'liso', CORAL);
  caja(10.7, 11.1, 0, 2.6, 0.6, 1.3, 'liso', CORAL);
  caja(16.1, 17.0, 0, 2.6, 0.6, 1.3, 'liso', CORAL);
  pano('frente', 6.2, 10.7, 0, 2.55, 1.18, 'liso', OSC);
  pano('frente', 11.1, 16.1, 0, 2.55, 1.18, 'liso', OSC);
  caja(9.7, 10.7, 0, 0.95, 0.75, 1.2, 'ladrillo', BR);
  caja(11.1, 16.1, 0, 0.95, 0.75, 1.2, 'ladrillo', BR);
  baranda('frente', 6.2, 9.7, 0, 0.85, { alto: 2.5, color: REJA, cada: 0.17 });
  baranda('frente', 9.7, 10.7, 0.95, 0.85, { alto: 1.55, color: REJA, cada: 0.17 });
  baranda('frente', 11.1, 16.1, 0.95, 0.85, { alto: 1.55, color: REJA, cada: 0.17 });
  caja(6.2, 10.7, 1.08, 1.14, 0.82, 0.88, 'metal', REJA);
  caja(6.2, 9.7, 0.12, 0.18, 0.82, 0.88, 'metal', REJA);
  caja(11.1, 16.1, 1.08, 1.14, 0.82, 0.88, 'metal', REJA);
  caja(9.64, 9.74, 0, 2.55, 0.8, 0.9, 'metal', REJA);

  // side ground floor: columns and dark glazing
  for (const z of [8.6, 13.7, 18.5, 23.2, 28.0, 35.9]) {
    caja(16.9, 17.85, 0, 2.6, z, z + 0.9, 'liso', CORAL);
  }
  for (const w of [[3.2, 5.4], [6.0, 8.1], [10.1, 13.1], [15.2, 17.9], [20.0, 22.6], [24.7, 27.3], [29.6, 31.8], [32.5, 34.7]]) {
    ventana('der', w[0], w[1], 0.5, 2.3, 17.0, { vidrio: 0x4b565b, marco: MARCO, nx: 2, ny: 1 });
  }

  // ---------- tower ----------
  caja(XL, 17.85, 2.55, H, 1.3, ZB, 'ladrillo', BR);
  const sof = (x0, x1, z0, z1, y, c) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', c);
  sof(XL, XR, 0, 1.4, 2.54, CREMA2);
  sof(16.9, XR, 1.4, ZB, 2.54, CREMA2);
  sof(XL, 17, 36.8, ZB, 2.54, CREMA2);

  // front layer
  caja(XL, 5.3, 2.55, H, 0.15, 1.35, 'ladrillo', BR);
  caja(6.85, 8.05, 2.55, H, 0, 1.35, 'ladrillo', BR);
  caja(8.05, 13.3, 2.55, H, 0.28, 1.35, 'liso', CORAL);
  caja(13.3, 14.5, 2.55, H, 0, 1.35, 'ladrillo', BR);
  caja(16.1, XR, 2.55, H, 0.15, 1.35, 'ladrillo', BR);

  // stone band above ground floor
  caja(XL, 18.12, 2.55, 2.9, -0.1, 0.6, 'concreto', CREMA);
  caja(XL, 18.16, 2.88, 2.98, -0.18, 0.6, 'concreto', CREMA2);
  caja(17.6, 18.12, 2.55, 2.9, 0.5, ZB, 'concreto', CREMA);
  caja(17.6, 18.16, 2.88, 2.98, 0.5, ZB, 'concreto', CREMA2);

  // front windows: big pane plus ladder strip at the outer edge
  for (let i = 0; i < N; i++) {
    const y0 = F(i) + 0.6, y1 = F(i) + 2.45;
    const v1 = i % 2 ? VID : VIDC, v2 = i % 3 === 1 ? VID : VIDC;
    ventana('frente', 8.3, 8.64, y0, y1, 0.28, { vidrio: VID, marco: MARCO, ny: 5 });
    ventana('frente', 8.62, 10.38, y0, y1, 0.28, { vidrio: v1, marco: MARCO });
    ventana('frente', 11.0, 12.78, y0, y1, 0.28, { vidrio: v2, marco: MARCO });
    ventana('frente', 12.76, 13.1, y0, y1, 0.28, { vidrio: VID, marco: MARCO, ny: 5 });
    caja(8.25, 10.43, y0 - 0.12, y0, 0.16, 0.32, 'ladrillo', BR2);
    caja(10.95, 13.15, y0 - 0.12, y0, 0.16, 0.32, 'ladrillo', BR2);
    pano('frente', 8.05, 13.3, F(i) + 0.12, F(i) + 0.15, 0.27, 'liso', 0x8a4a38);
  }

  // balconies
  const balcon = (a0, a1) => {
    pano('frente', a0, a1, 2.95, H, 1.28, 'liso', CORAL2);
    pano('der', 0.2, 1.3, 2.95, H, a0 + 0.012, 'liso', CORAL2);
    pano('izq', 0.05, 1.3, 2.95, H, a1 - 0.012, 'liso', CORAL2);
    const S = 6, w = a1 - a0;
    const zc = t => -0.22 - 0.38 * Math.sin(Math.PI * t);
    for (let i = 0; i < N; i++) {
      const f = F(i) + 0.2, b = i === 0 ? 2.9 : f - 0.5;
      caja(a0 - 0.08, a1 + 0.08, b, f, -0.22, 1.3, 'concreto', CREMA);
      sof(a0 - 0.08, a1 + 0.08, -0.22, 1.3, b - 0.005, CREMA2);
      for (let s = 0; s < S; s++) {
        const t0 = s / S, t1 = (s + 1) / S;
        const xa = a0 + w * t0, xb = a0 + w * t1, za = zc(t0), zb = zc(t1);
        cuad([xa, f - 0.16, za], [xb, f - 0.16, zb], [xb, f + 0.02, zb], [xa, f + 0.02, za], 'concreto', CREMA);
        cuad([xa, f + 0.02, za], [xb, f + 0.02, zb], [xb, f + 0.02, -0.2], [xa, f + 0.02, -0.2], 'concreto', CREMA2);
        cuad([xa, f - 0.16, za], [xb, f - 0.16, zb], [xb, f - 0.16, -0.2], [xa, f - 0.16, -0.2], 'concreto', CREMA2);
        cuad([xa, f + 0.89, za + 0.05], [xb, f + 0.89, zb + 0.05], [xb, f + 0.95, zb + 0.05], [xa, f + 0.95, za + 0.05], 'metal', REJA);
      }
      for (let k = 0; k <= 10; k++) {
        const t = 0.015 + 0.97 * k / 10, x = a0 + w * t, z = zc(t) + 0.06;
        caja(x - 0.014, x + 0.014, f - 0.02, f + 0.94, z - 0.014, z + 0.014, 'metal', REJA);
      }
      ventana('frente', a0 + 0.15, a0 + 0.95, f, f + 2.05, 1.28, { vidrio: 0x6d7a80, marco: MARCO });
    }
    // stone hood closing the recess at the top
    caja(a0 - 0.08, a1 + 0.08, H - 0.45, H + 0.1, -0.3, 1.3, 'concreto', CREMA);
    sof(a0 - 0.08, a1 + 0.08, -0.3, 1.3, H - 0.455, CREMA2);
  };
  balcon(5.3, 6.85);
  balcon(14.5, 16.1);

  // ---------- right side facade ----------
  pano('der', 2.9, 35.0, 2.95, H, 17.86, 'liso', CORAL);
  for (const b of [[1.3, 2.9], [8.5, 10.0], [13.6, 14.9], [22.9, 24.2], [27.8, 29.3], [35.0, ZB]]) {
    caja(17.7, XR, 2.55, H, b[0], b[1], 'ladrillo', BR);
  }
  const lateral = [
    [3.2, 5.3, -1, 0], [6.0, 8.1, 1, 0], [10.5, 13.1, 0, 0],
    [15.4, 18.1, 0, 1], [19.7, 22.4, 0, 1],
    [24.7, 27.3, 0, 0], [29.7, 31.8, -1, 0], [32.5, 34.6, 1, 0]
  ];
  for (let i = 0; i < N; i++) {
    ventana('der', 1.5, 2.25, F(i) + 1.45, F(i) + 2.25, XR, { vidrio: 0x5d6a70, marco: MARCO });
    lateral.forEach((w, j) => {
      const y0 = F(i) + (w[3] ? 1.2 : 0.6), y1 = F(i) + 2.45;
      const v = (i * 3 + j) % 4 === 0 ? 0x74838a : ((i + j) % 2 ? VID : VIDC);
      let a = w[0], b = w[1];
      if (w[2] < 0) {
        ventana('der', a, a + 0.34, y0, y1, 17.86, { vidrio: VID, marco: MARCO, ny: 5 });
        a += 0.32;
      } else if (w[2] > 0) {
        ventana('der', b - 0.34, b, y0, y1, 17.86, { vidrio: VID, marco: MARCO, ny: 5 });
        b -= 0.32;
      }
      ventana('der', a, b, y0, y1, 17.86, { vidrio: v, marco: MARCO, nx: w[3] ? 2 : 1, ny: 1 });
      caja(17.8, 17.97, y0 - 0.12, y0, w[0] - 0.05, w[1] + 0.05, 'ladrillo', BR2);
    });
  }

  // ---------- stone panels with X relief ----------
  const equisF = (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, -0.1, 0.1, 'concreto', CREMA);
    const z = -0.115, t = 0.09, m = 0.14;
    const l = a0 + m, r = a1 - m, b = y0 + m, u = y1 - m;
    cuad([l, b, z], [l + t, b, z], [r, u, z], [r - t, u, z], 'concreto', CREMA2);
    cuad([r - t, b, z], [r, b, z], [l + t, u, z], [l, u, z], 'concreto', CREMA2);
    pano('frente', l, r, b - 0.05, b, z, 'concreto', CREMA2);
    pano('frente', l, r, u, u + 0.05, z, 'concreto', CREMA2);
    pano('frente', l - 0.05, l, b, u, z, 'concreto', CREMA2);
    pano('frente', r, r + 0.05, b, u, z, 'concreto', CREMA2);
  };
  const equisD = (a0, a1, y0, y1) => {
    caja(17.8, 18.1, y0, y1, a0, a1, 'concreto', CREMA);
    const x = 18.115, t = 0.09, m = 0.14;
    const l = a0 + m, r = a1 - m, b = y0 + m, u = y1 - m;
    cuad([x, b, l], [x, b, l + t], [x, u, r], [x, u, r - t], 'concreto', CREMA2);
    cuad([x, b, r - t], [x, b, r], [x, u, l + t], [x, u, l], 'concreto', CREMA2);
    pano('der', l, r, b - 0.05, b, x, 'concreto', CREMA2);
    pano('der', l, r, u, u + 0.05, x, 'concreto', CREMA2);
  };
  for (const y of [[2.95, 4.2], [H - 1.25, H]]) {
    equisF(6.9, 8.05, y[0], y[1]);
    equisF(13.3, 14.45, y[0], y[1]);
    equisD(8.55, 9.95, y[0], y[1]);
    equisD(27.85, 29.25, y[0], y[1]);
  }

  // ---------- toothed corner quoins ----------
  caja(XL - 0.04, XL + 0.2, 2.98, H, 0.1, 0.35, 'concreto', QUOIN);
  caja(XR - 0.2, XR + 0.04, 2.98, H, 0.1, 0.35, 'concreto', QUOIN);
  caja(XR - 0.2, XR + 0.04, 2.98, H, ZB - 0.2, ZB + 0.04, 'concreto', QUOIN);
  for (let k = 0; k < 27; k++) {
    const y = 2.98 + k * 0.6;
    caja(XL - 0.04, XL + 0.42, y, y + 0.3, 0.09, 0.55, 'concreto', QUOIN);
    caja(XR - 0.42, XR + 0.045, y, y + 0.3, 0.09, 0.55, 'concreto', QUOIN);
    caja(XR - 0.3, XR + 0.045, y, y + 0.3, ZB - 0.42, ZB + 0.045, 'concreto', QUOIN);
  }

  // ---------- back and left facades ----------
  for (let i = 0; i < N; i++) {
    const y0 = F(i) + 0.6, y1 = F(i) + 2.4;
    for (const w of [[5.2, 7.2], [8.3, 9.6], [12.4, 13.7], [14.8, 16.8]]) {
      ventana('fondo', w[0], w[1], w[1] - w[0] < 1.5 ? y0 + 0.6 : y0, y1, ZB, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    }
    for (const w of [[5.0, 7.0], [11.0, 13.0], [16.0, 17.4], [20.2, 21.6], [24.6, 26.6], [31.0, 33.0]]) {
      ventana('izq', w[0], w[1], w[1] - w[0] < 1.5 ? y0 + 0.6 : y0 + 0.2, y1, XL, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    }
  }

  // ---------- roof ----------
  caja(XL - 0.05, 18.14, H - 0.15, H + 0.12, -0.12, ZB + 0.06, 'concreto', CREMA);
  techo(XL + 0.2, XR - 0.2, 0.3, ZB - 0.2, H + 0.14, 'concreto', 0x8b8780);
  const P0 = H + 0.1, P1 = 19.85;
  caja(XL, XR, P0, P1, 0, 0.25, 'ladrillo', BR);
  caja(XL, XR, P0, P1, ZB - 0.25, ZB, 'ladrillo', BR);
  caja(XL, XL + 0.25, P0, P1, 0.25, ZB - 0.25, 'ladrillo', BR);
  caja(XR - 0.25, XR, P0, P1, 0.25, ZB - 0.25, 'ladrillo', BR);
  const COP = 0x6b5548;
  caja(XL - 0.05, XR + 0.1, P1, P1 + 0.1, -0.1, 0.3, 'concreto', COP);
  caja(XL - 0.05, XR + 0.1, P1, P1 + 0.1, ZB - 0.3, ZB + 0.06, 'concreto', COP);
  caja(XL - 0.05, XL + 0.3, P1, P1 + 0.1, 0.3, ZB - 0.3, 'concreto', COP);
  caja(XR - 0.3, XR + 0.1, P1, P1 + 0.1, 0.3, ZB - 0.3, 'concreto', COP);
  for (const z of [8.6, 27.9]) {
    caja(16.5, 17.7, H, 21.3, z, z + 1.3, 'ladrillo', BR2);
    caja(16.42, 17.78, 21.3, 21.5, z - 0.08, z + 1.38, 'concreto', COP);
  }
  // stair / lift housing
  caja(8.6, 12.6, H, 21.1, 16.5, 21.5, 'ladrillo', BR);
  caja(8.5, 12.7, 21.1, 21.25, 16.4, 21.6, 'concreto', COP);

  // ---------- low terrace wing on the left ----------
  caja(0.15, XL + 0.05, 0, 2.6, 2.9, ZB, 'liso', CORAL);
  caja(0.15, XL + 0.05, 2.55, 2.95, 2.36, ZB, 'concreto', CREMA);
  sof(0.15, XL, 2.36, 2.95, 2.54, CREMA2);
  caja(0.15, 3.9, 0, 2.95, ZB - 0.05, 41.5, 'ladrillo', BR);
  techo(0.35, XL, 2.6, 41.3, 2.97, 'concreto', 0x97705c);
  caja(0.15, XL, 2.93, 4.05, 2.4, 2.65, 'ladrillo', BR);
  caja(0.15, XL, 4.05, 4.13, 2.36, 2.69, 'concreto', CREMA2);
  caja(0.15, 0.4, 2.93, 4.05, 2.65, 41.5, 'ladrillo', BR);
  caja(0.4, 3.9, 2.93, 4.05, 41.25, 41.5, 'ladrillo', BR);
  caja(3.65, 3.9, 2.93, 4.05, ZB, 41.25, 'ladrillo', BR);
  baranda('frente', 0.2, XL, 4.13, 2.52, { alto: 1.2, color: REJA, cada: 0.17 });
  // drainpipe
  caja(0.5, 0.62, 0, 2.56, 2.78, 2.92, 'metal', 0x3a3634);
}
