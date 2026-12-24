export const medidas = { ancho: 9.6, fondo: 13.9, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e2, BLANCO2 = 0xf2f2ef, VERDE = 0x1f6b35, MARCO = 0xb9bcb8;
  const VID = 0x6f7d80, TEJA = 0xb5604f, TEJA2 = 0x9c4b3e, GRIS = 0x8d8d88;
  const ZF = 2.35, XL = 0.2, XR = 9.6, ZB = 13.8;

  // ---------- Ground floor ----------
  caja(3.9, XR, 0, 2.95, ZF, ZB, 'liso', VERDE);
  caja(3.15, 3.9, 0, 2.95, 2.65, ZB, 'liso', BLANCO);
  caja(XL, 3.15, 0, 2.95, 7.4, ZB, 'liso', 0xcfcfca);
  caja(XL, 0.45, 0, 2.95, ZF, 7.4, 'liso', VERDE);
  caja(0.45, 3.9, 2.5, 2.95, ZF, 7.4, 'liso', BLANCO);
  // garage interior
  techo(0.45, 3.15, ZF, 7.4, 0.02, 'concreto', 0x5a4640);
  pano('frente', 0.45, 3.15, 0, 2.5, 7.38, 'liso', 0x3b3a39);
  pano('der', ZF, 7.4, 0, 2.5, 0.46, 'liso', 0x77766f);
  pano('izq', 2.65, 7.4, 0, 2.5, 3.14, 'liso', 0xc4c2bd);
  caja(0.44, 0.5, 0, 2.5, 2.32, 2.42, 'liso', BLANCO2);
  caja(3.82, 3.92, 0, 2.5, 2.32, 2.66, 'liso', BLANCO2);
  // white gated door beside the garage
  ventana('frente', 3.22, 3.8, 0.05, 2.4, 2.65, {vidrio: 0x8b8663, marco: BLANCO2, grosor: 0.07, saliente: 0.05});
  for (let i = 1; i < 5; i++) {
    const x = 3.27 + i * 0.096;
    caja(x - 0.008, x + 0.008, 0.1, 2.35, 2.6, 2.65, 'metal', BLANCO2);
  }
  for (let j = 1; j < 7; j++) {
    caja(3.27, 3.77, j * 0.34, j * 0.34 + 0.02, 2.6, 2.65, 'metal', BLANCO2);
  }

  // barred window with meter box in the green wall
  ventana('frente', 4.4, 5.42, 1.3, 2.4, ZF, {vidrio: 0xaeb6b8, marco: BLANCO2, grosor: 0.06, saliente: 0.1});
  caja(4.65, 5.02, 1.34, 2.26, 2.29, ZF, 'liso', 0xdfe1e0);
  pano('frente', 4.77, 4.9, 1.94, 2.14, 2.28, 'liso', 0x3a3833);
  pano('frente', 4.77, 4.9, 1.58, 1.63, 2.28, 'liso', 0x77797a);
  for (let i = 1; i < 6; i++) {
    const x = 4.4 + i * 0.17;
    caja(x - 0.01, x + 0.01, 1.33, 2.37, 2.25, 2.275, 'metal', BLANCO2);
  }
  for (let j = 1; j < 4; j++) {
    const y = 1.3 + j * 0.275;
    caja(4.43, 5.39, y - 0.01, y + 0.01, 2.25, 2.275, 'metal', BLANCO2);
  }

  // painted paw prints
  const disco = (cx, cy, rx, ry, col) => {
    const z = ZF - 0.012, p = [];
    for (let k = 0; k < 6; k++) {
      const a = Math.PI * k / 3;
      p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a), z]);
    }
    cuad(p[0], p[1], p[2], p[3], 'liso', col);
    cuad(p[0], p[3], p[4], p[5], 'liso', col);
  };
  const huella = (x, y, s, col) => {
    disco(x + 0.01 * s, y - 0.05 * s, 0.085 * s, 0.075 * s, col);
    disco(x - 0.11 * s, y + 0.02 * s, 0.032 * s, 0.045 * s, col);
    disco(x - 0.045 * s, y + 0.095 * s, 0.034 * s, 0.05 * s, col);
    disco(x + 0.045 * s, y + 0.095 * s, 0.034 * s, 0.05 * s, col);
    disco(x + 0.115 * s, y + 0.025 * s, 0.032 * s, 0.045 * s, col);
  };
  huella(5.75, 2.18, 1.0, 0xc5d8cf);
  huella(6.6, 1.6, 1.0, 0x94b8a4);
  huella(7.5, 1.92, 0.75, 0xd8e4dd);
  huella(5.05, 1.0, 0.7, 0xd8e4dd);
  huella(5.8, 0.82, 1.0, 0xbcd2c7);
  huella(7.35, 0.97, 1.05, 0xc5d8cf);
  huella(0.325, 2.05, 0.65, 0xd8e4dd);

  // ---------- Clay tile canopy ----------
  caja(XL, XR, 2.55, 2.7, 2.08, ZF + 0.02, 'liso', 0xd9d9d5);
  techo(XL, XR, ZF, 5.0, 2.97, 'concreto', GRIS);
  const X0 = 0.6, ZE = 2.0, ZT = 2.68, YE = 2.7, YT = 3.08;
  inclinado(X0, XR, YE, ZE, YT, ZT, 'liso', 0x6e362d);
  cuad([X0, 2.7, ZE], [X0, 2.7, ZT], [X0, YT, ZT], [X0, YT, ZT], 'liso', TEJA2);
  cuad([XR, 2.7, ZE], [XR, 2.7, ZT], [XR, YT, ZT], [XR, YT, ZT], 'liso', TEJA2);
  const NT = 32, paso = (XR - X0) / NT;
  for (let i = 0; i < NT; i++) {
    const xa = X0 + i * paso;
    const col = [TEJA, 0xbd6a58, 0xaa5747][(i * 7 + (i >> 2)) % 3];
    for (let r = 0; r < 2; r++) {
      const t0 = r * 0.5, t1 = t0 + 0.5;
      const za = ZE + (ZT - ZE) * t0, zb = ZE + (ZT - ZE) * t1;
      const ya = YE + (YT - YE) * t0 + 0.025, yb = YE + (YT - YE) * t1 + 0.005;
      for (let k = 0; k < 4; k++) {
        const h0 = 0.085 * Math.sin(Math.PI * k / 4), h1 = 0.085 * Math.sin(Math.PI * (k + 1) / 4);
        const x0 = xa + paso * k / 4, x1 = xa + paso * (k + 1) / 4;
        cuad([x0, ya + h0, za], [x1, ya + h1, za], [x1, yb + h1, zb], [x0, yb + h0, zb], 'liso', col);
        cuad([x0, ya - 0.025, za], [x1, ya - 0.025, za], [x1, ya + h1, za], [x0, ya + h0, za], 'liso', TEJA2);
      }
    }
  }
  // ridge caps
  for (let i = 0; i < 16; i++) {
    const w = (XR - X0) / 16, xa = X0 + i * w;
    caja(xa, xa + w - 0.05, 2.95, 3.17, 2.58, 2.76, 'liso', i % 2 ? TEJA : 0xa85546);
    caja(xa + w - 0.05, xa + w, 2.95, 3.2, 2.56, 2.77, 'liso', TEJA2);
  }

  // ---------- Upper floor: front wall set obliquely, receding to the right ----------
  const ZI = 2.55, ZD = 4.9, YW = 6.2;
  const DX = XR - XL, DZ = ZD - ZI, L = Math.sqrt(DX * DX + DZ * DZ);
  const ux = DX / L, uz = DZ / L;
  const P = (u, y, o) => [XL + ux * u + uz * o, y, ZI + uz * u - ux * o];
  const plano = (u0, u1, y0, y1, o, mat, col) =>
    cuad(P(u0, y0, o), P(u1, y0, o), P(u1, y1, o), P(u0, y1, o), mat, col);
  const barra = (u0, u1, y0, y1, o0, o1, mat, col) => {
    plano(u0, u1, y0, y1, o1, mat, col);
    cuad(P(u0, y1, o0), P(u1, y1, o0), P(u1, y1, o1), P(u0, y1, o1), mat, col);
    cuad(P(u0, y0, o0), P(u1, y0, o0), P(u1, y0, o1), P(u0, y0, o1), mat, col);
    cuad(P(u0, y0, o0), P(u0, y0, o1), P(u0, y1, o1), P(u0, y1, o0), mat, col);
    cuad(P(u1, y0, o0), P(u1, y0, o1), P(u1, y1, o1), P(u1, y1, o0), mat, col);
  };

  caja(XL, XR, 2.95, 6.1, ZD, ZB, 'concreto', BLANCO);
  plano(0, L, 2.95, YW, 0, 'concreto', BLANCO);
  pano('izq', ZI, ZD, 2.95, 6.1, XL, 'concreto', BLANCO);

  // low sloped roof with its side and rear closures
  const YB = 6.7;
  cuad([XL, 6.1, ZI], [XL, 6.1, ZB], [XL, YB, ZB], [XL, YW, ZI], 'concreto', BLANCO);
  cuad([XR, 6.1, ZD], [XR, 6.1, ZB], [XR, YB, ZB], [XR, YW, ZD], 'concreto', BLANCO);
  pano('fondo', XL, XR, 6.1, YB, ZB, 'concreto', BLANCO);
  cuad([XL, YW + 0.02, ZI], [XR, YW + 0.02, ZD], [XR, YB, ZB], [XL, YB, ZB], 'concreto', 0x9a9992);
  caja(XL, XR, 6.62, 6.78, ZB - 0.15, ZB, 'concreto', 0xb5b4ae);

  // eave and gutter
  barra(0, L - 0.1, 6.1, 6.24, 0, 0.26, 'liso', 0xdededa);
  barra(0, L - 0.1, 6.14, 6.3, 0.22, 0.34, 'metal', 0xd2d4d2);
  for (let i = 1; i < 9; i++) {
    const u = i * L / 9;
    barra(u - 0.03, u + 0.03, 6.12, 6.31, 0.2, 0.355, 'metal', 0xb4b6b3);
  }

  // continuous sill
  const Y0 = 4.3, Y1 = 5.86;
  barra(0.04, L - 0.12, Y0 - 0.08, Y0, 0, 0.1, 'liso', BLANCO2);

  // three window bays, five columns each: transom, main pane, low pane
  const vanos = [[0.13, 3.38], [3.58, 6.53], [6.69, 9.42]];
  const yA = Y0 + 0.27, yB = Y1 - 0.36;
  vanos.forEach((v, b) => {
    const a = v[0], c = v[1], w = (c - a) / 5;
    plano(a, c, Y0, Y1, 0.012, 'vidrio', b === 2 ? 0x59625f : VID);
    // pale curtains behind part of the glass
    if (b === 0) {
      for (let i = 0; i < 4; i++) {
        plano(a + i * w + (i ? 0.08 : 0.3), a + (i + 1) * w - 0.08, yA + 0.05, yB - 0.05, 0.018, 'liso', 0xb3b9b8);
      }
    }
    if (b === 1) {
      plano(a + w * 0.9, a + w * 2.2, Y0 + 0.08, yB - 0.42, 0.018, 'liso', 0x4f9c88);
    }
    // security bars in a staggered pattern
    for (let i = 0; i < 5; i++) {
      const s = a + i * w;
      for (let k = 1; k < 4; k++) {
        const u = s + w * k / 4;
        plano(u - 0.008, u + 0.008, Y0 + 0.03, yB, 0.024, 'metal', 0xd5d8d5);
      }
      for (let k = 0; k < 4; k++) {
        for (let j = 0; j < 3; j++) {
          const y = yA + 0.12 + j * 0.3 + (k % 2) * 0.14;
          if (y < yB - 0.03) {
            plano(s + w * k / 4, s + w * (k + 1) / 4, y, y + 0.016, 0.024, 'metal', 0xd5d8d5);
          }
        }
      }
    }
    // steel frame
    for (let i = 0; i <= 5; i++) {
      const u = a + i * w;
      barra(u - 0.025, u + 0.025, Y0, Y1, 0, 0.055, 'metal', MARCO);
    }
    [Y0 + 0.02, yA, yB, Y1 - 0.02].forEach(y =>
      barra(a, c, y - 0.02, y + 0.02, 0, 0.05, 'metal', MARCO));
  });
  // tilted-open transoms in the third bay
  [1, 3].forEach(i => {
    const w = (9.42 - 6.69) / 5, a = 6.69 + i * w;
    cuad(P(a + 0.03, Y1 - 0.04, 0.05), P(a + w - 0.03, Y1 - 0.04, 0.05),
      P(a + w - 0.03, yB + 0.06, 0.2), P(a + 0.03, yB + 0.06, 0.2), 'vidrio', 0x9aa5a6);
    cuad(P(a + 0.03, yB + 0.09, 0.19), P(a + w - 0.03, yB + 0.09, 0.19),
      P(a + w - 0.03, yB + 0.05, 0.205), P(a + 0.03, yB + 0.05, 0.205), 'metal', MARCO);
  });

  // YORK poster
  const yq = yB - 0.4;
  plano(4.12, 4.82, yq, yq + 0.3, 0.03, 'liso', 0xd9dedd);
  const trazo = (u0, v0, u1, v1) => {
    const du = u1 - u0, dv = v1 - v0, m = Math.sqrt(du * du + dv * dv);
    const nu = -dv / m * 0.01, nv = du / m * 0.01;
    cuad(P(u0 + nu, v0 + nv, 0.035), P(u1 + nu, v1 + nv, 0.035),
      P(u1 - nu, v1 - nv, 0.035), P(u0 - nu, v0 - nv, 0.035), 'liso', 0x3d4648);
  };
  const letras = [
    [[0, 1, 0.5, 0.5], [1, 1, 0.5, 0.5], [0.5, 0.5, 0.5, 0]],
    [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0], [1, 0, 0, 0]],
    [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0.5], [1, 0.5, 0, 0.5], [0.4, 0.5, 1, 0]],
    [[0, 0, 0, 1], [0, 0.45, 1, 1], [0.3, 0.6, 1, 0]]
  ];
  letras.forEach((l, i) => l.forEach(s => {
    const u = 4.2 + i * 0.145, h = yq + 0.08;
    trazo(u + s[0] * 0.095, h + s[1] * 0.14, u + s[2] * 0.095, h + s[3] * 0.14);
  }));

  // yellow round sticker and small notices on the glass
  const cu = 0.42, cy = 5.36, pr = [];
  for (let k = 0; k < 8; k++) {
    const t = Math.PI * k / 4;
    pr.push(P(cu + 0.14 * Math.cos(t), cy + 0.14 * Math.sin(t), 0.06));
  }
  cuad(pr[0], pr[1], pr[2], pr[3], 'liso', 0xe0c52c);
  cuad(pr[0], pr[3], pr[4], pr[7], 'liso', 0xe0c52c);
  cuad(pr[4], pr[5], pr[6], pr[7], 'liso', 0xe0c52c);
  plano(cu - 0.08, cu + 0.08, cy - 0.03, cy + 0.04, 0.064, 'liso', 0x4b4a2c);
  [0.5, 3.2, 3.66].forEach(u => {
    plano(u, u + 0.13, 5.57, 5.78, 0.03, 'liso', 0xe3e0c8);
    plano(u + 0.03, u + 0.1, 5.67, 5.74, 0.034, 'liso', 0x3b3b36);
  });

  // pilasters between bays
  barra(3.42, 3.54, Y0 - 0.02, 6.1, 0, 0.12, 'liso', BLANCO2);
  barra(6.56, 6.66, Y0 - 0.02, 6.1, 0, 0.12, 'liso', BLANCO2);

  // downspouts
  barra(0, 0.09, 2.95, 6.14, 0, 0.11, 'liso', BLANCO2);
  barra(L - 0.2, L - 0.11, 2.95, 6.14, 0, 0.1, 'liso', BLANCO2);
  [3.6, 4.9].forEach(y => {
    barra(0, 0.11, y, y + 0.05, 0, 0.125, 'metal', 0xc4c6c4);
    barra(L - 0.22, L - 0.1, y, y + 0.05, 0, 0.115, 'metal', 0xc4c6c4);
  });

  // ---------- Rear facade (inferred) ----------
  rejilla(0.8, 9.0, 4.2, 5.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  }, {margenX: 0.45, margenY: 0.05});
  pano('fondo', XL, XR, 0, 2.95, ZB + 0.01, 'concreto', 0xd8d8d2);
  ventana('fondo', 1.2, 3.0, 1.0, 2.3, ZB + 0.01, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('fondo', 6.4, 8.2, 1.0, 2.3, ZB + 0.01, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  caja(4.3, 5.2, 0, 2.15, ZB, ZB + 0.05, 'metal', 0xb9bcb8);
}
