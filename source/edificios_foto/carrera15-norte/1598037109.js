export const medidas = { ancho: 25.2, fondo: 23.7, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e4e2, W2 = 0xd2d2cf, K = 0x2b2c30, K2 = 0x1d1e21, TEJA = 0x9c6e52, TEJA2 = 0x7d5540;
  const DG = 0x2a3034, BL = 0xf2f2f2, LAD = 0x8f5a48;
  const B = 12.6, R = 25.08;

  // ================= WHITE HOUSE (left half) =================
  caja(0, B, 0, 4.8, 0.5, 18.9, 'concreto', W);
  // front layer, with recessed gates
  caja(0, 0.15, 0, 2.1, 0, 0.5, 'concreto', W);
  caja(5.35, 5.75, 0, 4.8, 0, 0.5, 'concreto', W);
  caja(12.3, B, 0, 4.8, 0, 0.5, 'concreto', W);
  caja(0, 2.1, 2.1, 2.5, 0, 0.5, 'concreto', W);
  caja(0, 2.1, 2.5, 4.8, 0.3, 0.5, 'concreto', W);
  caja(2.1, 5.35, 2.1, 4.8, 0, 0.5, 'concreto', W);
  caja(5.75, 12.3, 3.35, 4.8, 0, 0.5, 'concreto', W);
  caja(5.75, 12.3, 0, 0.5, 0, 0.5, 'concreto', 0x9a6a5a);
  caja(0, 2.1, 4.62, 4.8, -0.12, 0.3, 'liso', TEJA);

  // gable profile, extruded towards the back
  const P = [[0, 4.8], [2.1, 5.2], [4.8, 6.0], [7.6, 6.8], [10.6, 7.8], [12.4, 8.9], [12.6, 8.7]];
  const zf = -0.4, zb = 18.95, t = 0.16;
  for (let i = 0; i < P.length - 1; i++) {
    const [xa, ya] = P[i], [xb, yb] = P[i + 1];
    cuad([xa, 4.8, 0], [xb, 4.8, 0], [xb, yb, 0], [xa, ya, 0], 'concreto', W);
    cuad([xa, 4.8, 18.9], [xb, 4.8, 18.9], [xb, yb, 18.9], [xa, ya, 18.9], 'concreto', W);
    cuad([xa, ya, zf], [xb, yb, zf], [xb, yb, zb], [xa, ya, zb], 'liso', W2);
    cuad([xa, ya + t, zf], [xb, yb + t, zf], [xb, yb + t, zb], [xa, ya + t, zb], 'ladrillo', TEJA);
    cuad([xa, ya, zf], [xb, yb, zf], [xb, yb + t, zf], [xa, ya + t, zf], 'liso', TEJA2);
    cuad([xa, ya, zb], [xb, yb, zb], [xb, yb + t, zb], [xa, ya + t, zb], 'liso', TEJA2);
    for (let k = 0; k < 32; k++) {
      const z = zf + 0.1 + k * 0.6;
      cuad([xa, ya + t + 0.03, z], [xb, yb + t + 0.03, z], [xb, yb + t + 0.03, z + 0.16], [xa, ya + t + 0.03, z + 0.16], 'liso', TEJA2);
    }
  }
  pano('izq', zf, zb, 4.8, 4.8 + t, 0, 'liso', TEJA2);
  pano('der', 0, 18.9, 4.8, 8.7, B, 'concreto', W);
  pano('der', zf, zb, 8.7, 8.7 + t, B, 'liso', TEJA2);
  // tile ends along the raking eave
  for (let i = 0; i < P.length - 2; i++) {
    const [xa, ya] = P[i], [xb, yb] = P[i + 1];
    const n = Math.round((xb - xa) / 0.4);
    for (let k = 0; k < n; k++) {
      const x = xa + (xb - xa) * k / n, y = ya + (yb - ya) * k / n;
      caja(x, x + 0.2, y + 0.04, y + t + 0.07, zf - 0.03, zf + 0.25, 'liso', 0xb08a70);
    }
  }
  // chimney
  caja(10.2, 11.0, 7.2, 9.1, 9, 9.8, 'ladrillo', 0x9a5f48);
  caja(10.1, 11.1, 9.1, 9.22, 8.9, 9.9, 'concreto', 0x8c8378);

  // rounded opening corners
  const arco = (xc, dir, top, r, z) => {
    const n = 7;
    for (let k = 0; k < n; k++) {
      const d0 = r * k / n, d1 = r * (k + 1) / n;
      const h0 = r - Math.sqrt(Math.max(0, r * r - (r - d0) * (r - d0)));
      const h1 = r - Math.sqrt(Math.max(0, r * r - (r - d1) * (r - d1)));
      cuad([xc + dir * d0, top, z], [xc + dir * d1, top, z], [xc + dir * d1, top - h1, z], [xc + dir * d0, top - h0, z], 'concreto', W);
    }
  };
  arco(5.35, -1, 2.1, 0.75, 0.01);
  arco(0.15, 1, 2.1, 0.3, 0.01);
  arco(5.75, 1, 3.35, 0.95, 0.01);

  // left ground floor: white grille and glazed door
  pano('frente', 0.15, 5.35, 0, 2.1, 0.47, 'vidrio', 0x3a3f40);
  for (let i = 0; i <= 22; i++) {
    const x = 0.17 + i * 0.163;
    pano('frente', x, x + 0.035, 0, 2.1, 0.12, 'metal', BL);
    for (let j = 0; j < 4; j++) {
      const y = 0.15 + j * 0.5 + (i % 2) * 0.25;
      if (i < 22) pano('frente', x, x + 0.163, y, y + 0.035, 0.12, 'metal', BL);
    }
  }
  caja(3.78, 3.88, 0, 2.1, 0.08, 0.5, 'metal', BL);
  rejilla(3.9, 5.33, 0.02, 2.08, 4, 4, (a0, a1, y0, y1, i, j) => {
    const solid = (i === 1 || i === 2) && (j === 1 || j === 2);
    ventana('frente', a0, a1, y0, y1, 0.3, { vidrio: solid ? 0xdadada : 0x4a5152, marco: BL, grosor: 0.05, saliente: 0.04 });
  }, { margenX: 0.01, margenY: 0.01 });
  aviso('frente', 0.5, 1.4, 1.35, 2.0, 0.08, 'SE ARRIENDA', { fondo: 0xe8e8e4, tinta: 0x222222 });

  // left upper windows
  ventana('frente', 0.95, 1.6, 3.1, 4.42, 0.3, { vidrio: 0x55616a, marco: 0x8b8a84, grosor: 0.06 });
  ventana('frente', 2.25, 4.6, 3.07, 4.45, 0, { vidrio: 0x46545a, marco: 0x8b8a84, grosor: 0.07 });
  caja(2.2, 4.65, 2.98, 3.07, -0.08, 0, 'concreto', W2);

  // right ground floor: white panel gate + dark gate
  pano('frente', 5.75, 12.3, 0.5, 3.35, 0.47, 'vidrio', 0x24282a);
  for (let i = 0; i < 4; i++) pano('frente', 5.78 + i * 0.16, 5.81 + i * 0.16, 0.5, 3.35, 0.14, 'metal', W2);
  for (let j = 0; j < 9; j++) pano('frente', 5.75, 6.35, 0.6 + j * 0.31, 0.63 + j * 0.31, 0.14, 'metal', W2);
  caja(6.35, 8.3, 0.5, 3.1, 0.12, 0.2, 'liso', 0xe9e9e9);
  for (let i = 1; i < 8; i++) pano('frente', 6.35 + i * 0.244, 6.37 + i * 0.244, 0.5, 3.1, 0.11, 'liso', 0xb9bbbd);
  for (let j = 0; j < 10; j++) for (let i = 0; i < 8; i++) {
    const x = 6.35 + i * 0.244, y = 0.6 + j * 0.25 + (i % 2) * 0.12;
    if (y < 3.05) pano('frente', x, x + 0.244, y, y + 0.018, 0.11, 'liso', 0xb9bbbd);
  }
  pano('frente', 7.3, 7.33, 0.5, 3.1, 0.105, 'liso', 0x55585a);
  aviso('frente', 7.65, 8.25, 2.1, 3.0, 0.09, 'MENU', { fondo: 0xe6e2d4, tinta: 0xb04a2a });
  caja(8.3, 8.4, 0.5, 3.35, 0.08, 0.5, 'metal', 0x2a2c2e);
  for (let i = 0; i <= 24; i++) {
    const x = 8.42 + i * 0.158;
    pano('frente', x, x + 0.03, 0.5, 3.35, 0.14, 'metal', 0x6f7476);
  }
  for (const y of [0.52, 1.2, 1.9, 2.6, 2.95, 3.28]) pano('frente', 8.4, 12.3, y, y + 0.05, 0.13, 'metal', 0x4c5052);
  for (const x of [9.7, 11.0]) caja(x, x + 0.06, 0.5, 3.35, 0.1, 0.18, 'metal', 0x2a2c2e);

  aviso('frente', 6.5, 8.65, 3.42, 4.05, -0.05, 'LA CHABATTA', { fondo: 0xe3d95a, tinta: 0x3c7a62 });
  caja(6.5, 8.65, 3.42, 4.05, -0.04, 0, 'liso', 0x8a8440);

  // upper windows with wooden blinds
  const persiana = (a0, a1, y0, y1, nx) => {
    ventana('frente', a0, a1, y0, y1, 0, { vidrio: 0x8d7550, marco: 0x77746c, grosor: 0.07, nx: nx, ny: 1 });
    for (let k = 1; k < 16; k++) {
      const y = y0 + 0.05 + (y1 - y0 - 0.1) * k / 16;
      pano('frente', a0 + 0.08, a1 - 0.08, y, y + 0.03, -0.04, 'liso', 0x5f4d33);
    }
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.09, y0, -0.1, 0, 'concreto', W2);
  };
  persiana(6.55, 9.4, 4.35, 6.1, 2);
  persiana(10.25, 11.75, 4.35, 6.1, 1);

  // line drawing painted near the corner
  const dib = [[11.75, 3.55], [12.0, 3.75], [11.9, 3.95], [12.1, 4.15], [12.05, 4.4], [12.25, 4.1], [12.2, 3.9], [12.42, 3.7], [12.3, 3.5], [11.75, 3.55]];
  for (let i = 0; i < dib.length - 1; i++) {
    const a = dib[i], b = dib[i + 1];
    cuad([a[0], a[1], -0.015], [b[0], b[1], -0.015], [b[0] + 0.03, b[1] + 0.03, -0.015], [a[0] + 0.03, a[1] + 0.03, -0.015], 'liso', 0x222222);
  }

  // ================= BIKE HOUSE (right half) =================
  caja(B, R, 0, 7.0, 0.9, 20.1, 'concreto', K);
  techo(B + 0.2, R - 0.2, 0.9, 19.9, 7.02, 'concreto', 0x77777a);
  // front layer around shopfront and garage
  caja(B, 19.1, 0, 0.5, 0, 0.9, 'concreto', K2);
  caja(B, 12.85, 0.5, 3.2, 0, 0.9, 'liso', K);
  caja(18.7, 19.1, 0.5, 3.2, 0, 0.9, 'liso', K);
  caja(24.8, R, 0, 3.2, 0, 0.9, 'liso', K);
  caja(19.1, 24.8, 2.1, 3.2, 0, 0.9, 'liso', K);
  caja(B, R, 3.2, 7.0, 0, 0.9, 'liso', K);
  // stepped parapet
  caja(B, 19.5, 7.0, 8.1, 0, 0.25, 'liso', K);
  caja(19.5, R, 7.0, 7.5, 0, 0.25, 'liso', K);
  for (const z of [0, 0.25]) cuad([19.5, 7.5, z], [20.2, 7.5, z], [19.5, 8.1, z], [19.5, 8.1, z], 'liso', K);
  cuad([19.5, 8.13, -0.04], [20.2, 7.53, -0.04], [20.2, 7.53, 0.29], [19.5, 8.13, 0.29], 'metal', 0xc4c8cc);
  cuad([19.5, 8.07, -0.04], [20.2, 7.47, -0.04], [20.2, 7.53, -0.04], [19.5, 8.13, -0.04], 'metal', 0xc4c8cc);
  caja(B, 19.5, 8.08, 8.14, -0.04, 0.29, 'metal', 0x9a9ea2);
  caja(20.2, R, 7.48, 7.54, -0.04, 0.29, 'metal', 0xc4c8cc);
  // side and rear parapets
  caja(B, B + 0.2, 7.0, 7.4, 0.25, 20.1, 'concreto', K);
  caja(R - 0.2, R, 7.0, 7.4, 0.25, 20.1, 'concreto', K);
  caja(B + 0.2, R - 0.2, 7.0, 7.4, 19.9, 20.1, 'concreto', K);
  for (let i = 0; i < 3; i++) {
    caja(15 + i * 3.2, 16.6 + i * 3.2, 7.0, 7.3, 7, 10, 'metal', 0x8c9094);
    techo(15.1 + i * 3.2, 16.5 + i * 3.2, 7.1, 9.9, 7.32, 'vidrio', 0x9db0ba);
  }

  // large upper display window
  ventana('frente', 13.3, 17.75, 3.9, 6.1, 0, { vidrio: 0x6d7b80, marco: 0xb9bdc0, grosor: 0.07, saliente: 0.07 });
  pano('frente', 13.37, 17.68, 5.78, 5.83, -0.05, 'metal', 0xc9cdd0);
  for (const x of [14.8, 16.25]) pano('frente', x, x + 0.04, 5.83, 6.05, -0.05, 'metal', 0xc9cdd0);

  // projecting ledge above the shop
  caja(B, 18.85, 3.2, 3.6, -0.35, 0, 'liso', K);
  caja(B, 18.85, 3.56, 3.62, -0.38, 0, 'liso', 0x3b3d42);
  aviso('frente', 15.6, 15.95, 3.32, 3.48, -0.36, '9', { fondo: 0xb8bcb8, tinta: 0x222222 });

  // shopfront
  const zS = 0.25;
  ventana('frente', 12.85, 14.45, 0.55, 3.2, zS, { vidrio: 0x49565a, marco: K2, grosor: 0.06 });
  ventana('frente', 14.45, 15.95, 0.5, 3.2, zS + 0.12, { vidrio: 0x232323, marco: K2, grosor: 0.05, nx: 2, ny: 1 });
  ventana('frente', 15.95, 16.85, 0.55, 3.2, zS, { vidrio: 0x414c50, marco: K2, grosor: 0.06 });
  ventana('frente', 16.85, 18.7, 0.55, 3.2, zS, { vidrio: 0x4b585c, marco: K2, grosor: 0.06 });
  caja(15.9, 15.98, 0.5, 3.2, 0.1, 0.4, 'metal', K2);
  for (const x of [14.55, 15.75]) caja(x, x + 0.05, 1.0, 2.7, 0.2, 0.38, 'metal', 0xc2c6c8);
  aviso('frente', 15.99, 16.75, 1.95, 2.3, 0.16, 'Compra ya', { fondo: 0xe6e03a, tinta: 0x1c1c1c });
  aviso('frente', 15.99, 16.75, 1.3, 1.95, 0.16, '0%', { fondo: 0xe6e03a, tinta: 0x1c1c1c });
  aviso('frente', 15.99, 16.75, 0.95, 1.3, 0.16, 'interés', { fondo: 0xe6e03a, tinta: 0x1c1c1c });
  aviso('frente', 16.3, 16.55, 2.45, 2.7, 0.16, 'P', { fondo: 0x2f6cb8, tinta: 0xffffff });
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4, b = (k + 1) * Math.PI / 4, cx = 17.2, cy = 2.9, r = 0.16;
    cuad([cx, cy, 0.17], [cx + r * Math.cos(a), cy + r * Math.sin(a), 0.17], [cx + r * Math.cos(b), cy + r * Math.sin(b), 0.17], [cx, cy, 0.17], 'liso', 0x2fa878);
  }
  // brick entrance steps
  caja(B, 18.9, 0, 0.45, -0.4, 0, 'ladrillo', LAD);
  caja(B, 18.9, 0, 0.22, -0.8, -0.4, 'ladrillo', LAD);
  // low black walls beside the garage ramp
  caja(18.9, 19.1, 0, 0.95, -1.45, 0, 'concreto', K);
  caja(24.85, R, 0, 0.9, -0.7, 0, 'concreto', K);
  caja(24.85, R, 0, 0.6, -1.45, -0.7, 'concreto', K);

  // recessed garage door, panelled leaves
  pano('frente', 19.1, 24.8, 0, 2.1, 0.88, 'metal', 0x2c2d31);
  rejilla(19.15, 24.75, 0.05, 2.05, 8, 4, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.82, 0.9, 'metal', 0x3a3b40);
  }, { margenX: 0.06, margenY: 0.05 });
  caja(21.92, 21.98, 0, 2.1, 0.78, 0.9, 'metal', K2);

  // logo
  aviso('frente', 19.9, 23.95, 3.62, 4.38, -0.03, 'bikehouse', { fondo: K, tinta: 0xffffff });
  const zl = -0.04;
  const aspa = (xb, xt, yt, wt) => cuad([xb, 4.8, zl], [xb + 0.13, 4.8, zl], [xt + wt, yt, zl], [xt, yt - 0.05, zl], 'liso', BL);
  aspa(21.62, 21.48, 5.65, 0.2);
  aspa(21.79, 21.76, 5.78, 0.24);
  aspa(21.96, 22.1, 5.68, 0.22);
  const sw = [[20.0, 4.42, 0.02], [20.8, 4.56, 0.06], [21.6, 4.66, 0.09], [22.4, 4.7, 0.1], [23.1, 4.72, 0.09], [23.8, 4.75, 0.02]];
  for (let i = 0; i < sw.length - 1; i++) {
    const a = sw[i], b = sw[i + 1];
    cuad([a[0], a[1], zl], [b[0], b[1], zl], [b[0], b[1] + b[2], zl], [a[0], a[1] + a[2], zl], 'liso', BL);
  }
  cuad([21.9, 4.6, zl], [23.8, 4.75, zl], [22.8, 4.55, zl], [21.9, 4.55, zl], 'liso', BL);

  // ================= REAR =================
  caja(9.9, 16.6, 0, 3.6, 18.8, 23.35, 'concreto', 0xcfccc4);
  techo(9.9, 16.6, 18.95, 23.35, 3.62, 'concreto', 0x85827c);
  rejilla(10.2, 16.3, 1.0, 2.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 23.35, { vidrio: 0x56646a, marco: 0x8b8a84, nx: 2 });
  }, { margenX: 0.3, margenY: 0 });
  rejilla(0.5, 9.5, 0.9, 2.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 18.9, { vidrio: 0x56646a, marco: 0x8b8a84, nx: 2 });
  }, { margenX: 0.5, margenY: 0 });
  rejilla(4.8, 12.2, 4.3, 5.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 18.9, { vidrio: 0x56646a, marco: 0x8b8a84, nx: 2 });
  }, { margenX: 0.4, margenY: 0 });
  rejilla(17, 24.8, 0.9, 6.3, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 20.1, { vidrio: 0x4b585c, marco: 0x55585c, nx: 2 });
  }, { margenX: 0.35, margenY: 0.6 });
}
