export const medidas = { ancho: 18, fondo: 36.6, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x8fae86, VERDE2 = 0x7d9c76, OSC = 0x1f4f3c, CREMA = 0xd9d0b8, BLANCO = 0xc9cac8;
  const HOARD = 0xa9a7a8, LONA = 0xd2bd98, GRIS = 0x9b9b9a, VID = 0x27323a, ESM = 0xa9c6c4;
  const MAD = 0x6b4430, MAD2 = 0x4a2f2a, ALU = 0xc2c6c8;
  const M = 4.4, XR = 17.9, XT = 13.3, ZT = 9, ZU = 28;

  // ---------- Main volumes ----------
  caja(0, XR, 0, 3.7, M, 36.6, 'liso', CREMA);
  caja(0.5, XT, 3.7, 6.7, 4.5, ZU, 'liso', BLANCO);
  caja(XT, XR, 3.7, 6.7, ZT, ZU, 'liso', BLANCO);
  // cream slab edge under the upper floor
  caja(0.5, XR, 3.1, 3.72, 4.32, 4.6, 'liso', 0xddd5c0);
  caja(0.5, XR, 3.66, 3.74, 4.3, 4.6, 'liso', 0xb9b2a0);

  // ---------- Upper facade: glazing ----------
  const bay = (XT - 0.5) / 4;
  for (let i = 0; i < 4; i++) {
    const a = 0.5 + i * bay;
    ventana('frente', a + 0.03, a + bay - 0.03, 3.74, 5.9, 4.5, { vidrio: VID, marco: 0x59605f, grosor: 0.04, saliente: 0.04 });
  }
  for (let i = 0; i <= 4; i++) {
    const c = Math.min(XT - 0.05, Math.max(0.55, 0.5 + i * bay));
    caja(c - 0.04, c + 0.04, 3.72, 5.92, 4.36, 4.52, 'metal', ALU);
  }
  // frosted glass panels in front of the glazing
  for (let i = 0; i < 5; i++) {
    const a = 0.5 + i * 1.02;
    caja(a + 0.01, a + 1.0, 3.72, 4.55, 4.33, 4.37, 'liso', ESM);
  }
  for (let i = 0; i < 2; i++) {
    const a = 11.4 + i * 0.95;
    caja(a + 0.01, a + 0.93, 3.72, 4.55, 4.33, 4.37, 'liso', ESM);
  }
  // louvre strip
  caja(0.5, XT, 5.9, 6.27, 4.42, 4.55, 'liso', 0x55595b);
  for (let k = 0; k < 5; k++) caja(0.5, XT, 5.92 + k * 0.07, 5.955 + k * 0.07, 4.36, 4.44, 'metal', 0xb4b8b9);
  for (let i = 0; i <= 13; i++) {
    const c = 0.53 + i * (XT - 0.56) / 13;
    caja(c - 0.03, c + 0.03, 5.88, 6.27, 4.34, 4.44, 'metal', ALU);
  }
  // parapets
  caja(0.5, XT, 6.25, 6.95, 4.32, 4.6, 'concreto', 0xc4c5c4);
  caja(0.48, XT, 6.95, 7.0, 4.3, 4.64, 'metal', 0x8e9192);
  caja(0.5, 0.7, 6.6, 6.95, 4.6, ZU, 'liso', BLANCO);
  caja(XR - 0.2, XR, 6.6, 6.95, ZT, ZU, 'liso', BLANCO);
  caja(0.7, XR - 0.2, 6.6, 6.95, ZU - 0.2, ZU, 'liso', BLANCO);
  caja(XT - 0.2, XT, 6.6, 6.95, 4.6, ZT, 'liso', BLANCO);
  caja(XT, XR - 0.2, 6.6, 6.95, ZT, ZT + 0.2, 'liso', BLANCO);

  // left side: glass return, then party wall with a few windows
  ventana('izq', 4.6, 6.3, 3.74, 5.9, 0.5, { vidrio: VID, marco: 0x7a8080, grosor: 0.05 });
  for (let i = 0; i < 4; i++) ventana('izq', 9 + i * 4.6, 11 + i * 4.6, 4.5, 5.8, 0.5, { vidrio: VID, marco: ALU, nx: 2 });

  // ---------- Corner terrace, upper right ----------
  ventana('der', 4.7, 8.9, 3.76, 6.1, XT, { vidrio: VID, marco: 0x59605f, nx: 3 });
  ventana('frente', XT + 0.2, XR - 0.2, 3.76, 6.1, ZT, { vidrio: VID, marco: 0x59605f, nx: 3 });
  techo(XT, XR, 4.6, ZT, 3.73, 'liso', 0x7b6a58);
  caja(14.1, 14.5, 3.7, 6.5, 5.3, 5.7, 'liso', 0xd6d6d2);
  const px = [XT + 0.02, XR - 0.2];
  for (const x of px) caja(x, x + 0.18, 3.7, 6.75, 4.36, 4.54, 'metal', MAD);
  caja(XR - 0.2, XR - 0.02, 3.7, 6.75, 6.6, 6.78, 'metal', MAD);
  caja(XT, XR, 6.5, 6.78, 4.34, 4.5, 'metal', MAD);
  caja(XR - 0.18, XR, 6.5, 6.78, 4.5, ZT, 'metal', MAD);
  caja(XT, XT + 0.12, 6.5, 6.7, 4.5, ZT, 'metal', MAD);
  // geometric timber lattice roof
  const nxL = 6, nzL = 6, dx = (XR - XT - 0.2) / nxL, dz = (ZT - 4.45) / nzL;
  for (let i = 0; i < nxL; i++) {
    for (let j = 0; j < nzL; j++) {
      const x = XT + 0.06 + i * dx, z = 4.45 + j * dz;
      cuad([x + dx / 2, 6.62, z], [x + dx, 6.62, z + dz / 2], [x + dx / 2, 6.62, z + dz], [x, 6.62, z + dz / 2], 'liso', (i + j) % 2 ? MAD : MAD2);
    }
    caja(XT + 0.03 + i * dx, XT + 0.09 + i * dx, 6.52, 6.61, 4.45, ZT, 'liso', MAD);
  }
  // chevron balustrade, front and right side
  const cols = [MAD, 0xb8c4c2, 0x5a3036, 0x8a7164, 0xb8c4c2];
  pano('frente', XT, XR, 3.72, 5.05, 4.42, 'vidrio', 0x73807f);
  pano('der', 4.42, ZT, 3.72, 5.05, XR - 0.06, 'vidrio', 0x73807f);
  const chev = (n, a0, a1, f) => {
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const a = a0 + i * w, b = a + w, l = i % 2 ? 0.22 : 0, r = i % 2 ? 0 : 0.22;
      for (let k = 0; k < 5; k++) {
        const y = 3.76 + k * 0.21;
        cuad(f(a, y + l), f(b, y + r), f(b, y + r + 0.16), f(a, y + l + 0.16), 'liso', cols[(k + (i >> 1)) % 5]);
      }
    }
  };
  chev(10, XT, XR, (a, y) => [a, y, 4.39]);
  chev(10, 4.42, ZT, (a, y) => [XR - 0.03, y, a]);
  for (let i = 0; i <= 5; i++) {
    const x = XT + i * (XR - XT - 0.05) / 5;
    caja(x, x + 0.05, 3.7, 5.08, 4.34, 4.43, 'metal', MAD2);
    const z = 4.42 + i * (ZT - 4.5) / 5;
    caja(XR - 0.07, XR, 3.7, 5.08, z, z + 0.05, 'metal', MAD2);
  }
  caja(XT, XR, 5.04, 5.1, 4.34, 4.44, 'metal', MAD2);
  caja(XR - 0.08, XR, 5.04, 5.1, 4.44, ZT, 'metal', MAD2);

  // ---------- Restaurant pavilion ----------
  const R0 = 1.6, R1 = 6.3;
  caja(R0, R1, 0, 2.78, 0.06, M, 'liso', VERDE);
  caja(R0, R1, 0, 0.2, 0, 0.1, 'liso', VERDE2);
  const w5 = (R1 - R0 - 0.2) / 5;
  for (let i = 0; i < 5; i++) {
    const a = R0 + 0.15 + i * w5;
    ventana('frente', a, a + w5, 1.05, 2.5, 0.06, { vidrio: 0x2a3029, marco: VERDE, grosor: 0.05, saliente: 0.05, ny: 3 });
    caja(a + 0.03, a + w5 - 0.03, 0.27, 0.95, 0.03, 0.08, 'liso', 0x96b48c);
  }
  caja(R0, R1, 0.97, 1.05, -0.02, 0.08, 'liso', VERDE);
  caja(R0, R0 + 0.14, 0, 2.78, -0.03, 0.1, 'liso', VERDE);
  // plain panelled right flank
  for (let i = 0; i < 3; i++) pano('der', 0.2 + i * 1.35, 1.45 + i * 1.35, 0.25, 2.6, R1 + 0.01, 'liso', VERDE2);

  // recessed entrance
  caja(0, R0, 0, 2.75, 2.4, M, 'liso', 0xd8d2bf);
  ventana('frente', 0.75, 1.5, 0.05, 2.3, 2.4, { vidrio: 0x20271f, marco: VERDE2, ny: 3 });
  aviso('frente', 0.22, 0.6, 1.6, 1.85, 2.37, 'BO BAR', { fondo: 0xc9a13a, tinta: 0x2a2a20 });
  caja(0, 0.12, 0, 2.75, 0, 0.14, 'liso', VERDE);
  caja(0, 0.06, 0, 2.75, 0.1, 2.45, 'liso', VERDE);
  // folded glazed door leaves
  for (let i = 0; i < 2; i++) ventana('der', 0.2 + i * 1.05, 1.2 + i * 1.05, 0.1, 2.45, 0.06, { vidrio: 0x55685c, marco: VERDE, nx: 2, ny: 5, grosor: 0.06 });
  // entrance canopy
  caja(0, R0, 2.75, 2.87, -0.42, M, 'metal', 0xb3b4b0);
  caja(0.5, R0, 2.87, 3.15, 3.9, M, 'liso', 0xc2bf9d);

  // round hanging sign
  caja(0.28, 0.36, 2.55, 2.78, -0.34, -0.26, 'metal', 0x6b7a74);
  caja(0.12, 0.52, 2.08, 2.52, -0.35, -0.25, 'liso', 0x9cc4bd);
  const disco = (r, z, c) => {
    const p = t => [0.32 + r * Math.cos(t), 2.3 + r * Math.sin(t), z];
    for (let i = 0; i < 8; i++) {
      const t = i * Math.PI / 4;
      cuad([0.32, 2.3, z], p(t), p(t + Math.PI / 8), p(t + Math.PI / 4), 'liso', c);
    }
  };
  disco(0.31, -0.36, 0x9cc4bd);
  disco(0.26, -0.375, 0xf0f0e8);
  aviso('frente', 0.12, 0.52, 2.2, 2.4, -0.39, 'BO BAR', { fondo: 0xf0f0e8, tinta: 0x1f5a45 });

  // sloped awning with stripes
  const zA = -0.42, yA = 2.8, zB = M, yB = 3.58;
  const slope = (x0, x1, up, t0, t1, m, c) => {
    const y = t => yA + (yB - yA) * t + up, z = t => zA + (zB - zA) * t;
    cuad([x0, y(t0), z(t0)], [x1, y(t0), z(t0)], [x1, y(t1), z(t1)], [x0, y(t1), z(t1)], m, c);
  };
  slope(R0 - 0.1, R1, 0, 0, 1, 'liso', 0x8f908e);
  const ns = 12, ws = (R1 - R0 - 0.5) / ns;
  for (let i = 0; i < ns; i++) {
    const a = R0 + 0.3 + i * ws;
    slope(a, a + ws - 0.05, 0.015, 0.06, 0.7, 'liso', i % 2 ? LONA : OSC);
    slope(a + ws - 0.05, a + ws, 0.03, 0, 1, 'metal', 0xd0d2d0);
  }
  slope(R0 - 0.1, R0 + 0.12, 0.035, 0, 1, 'liso', OSC);
  slope(R1 - 0.16, R1, 0.035, 0, 1, 'liso', OSC);
  for (const x of [R0 - 0.1, R1]) {
    cuad([x, 2.7, zA], [x, 2.7, zB], [x, yB + 0.03, zB], [x, yA + 0.03, zA], 'liso', OSC);
  }
  // fascia and lettering
  caja(R0 - 0.1, R1, 2.56, 2.82, -0.46, -0.38, 'liso', OSC);
  caja(R0 - 0.1, R1, 2.8, 2.84, -0.48, -0.36, 'metal', 0xc8cac6);
  const tx = [[1.55, 2.15, 'JAMESON'], [2.25, 3.6, 'BURGERS · SHAKES · BEERS'], [3.68, 4.28, 'JAMESON'], [4.36, 5.6, 'BURGERS · SHAKES · BEERS'], [5.66, 6.26, 'JAMESON']];
  for (const t of tx) aviso('frente', t[0], t[1], 2.59, 2.78, -0.475, t[2], { fondo: OSC, tinta: 0xe9e6d6 });
  // scalloped valance
  const nv = 10, wv = (R1 - R0 + 0.1) / nv;
  for (let i = 0; i < nv; i++) {
    const a = R0 - 0.1 + i * wv, b = a + wv, c = i % 2 ? LONA : OSC, z = -0.43;
    cuad([a, 2.58, z], [b, 2.58, z], [b, 2.42, z], [a, 2.42, z], 'liso', c);
    cuad([a, 2.42, z], [b, 2.42, z], [b - wv * 0.25, 2.3, z], [a + wv * 0.25, 2.3, z], 'liso', c);
    cuad([a, 2.58, z], [b, 2.58, z], [b, 2.66, 0.06], [a, 2.66, 0.06], 'liso', c);
  }

  // ---------- Grey hoarding following the lot line ----------
  caja(R1 + 0.1, 11.5, 0, 2.7, 4.31, M, 'liso', HOARD);
  for (let i = 1; i < 4; i++) caja(6.4 + i * 1.28, 6.42 + i * 1.28, 0, 2.7, 4.3, 4.33, 'liso', 0x858385);
  aviso('frente', 7.9, 8.85, 1.35, 2.0, 4.29, 'SE ARRIENDA', { fondo: HOARD, tinta: 0x222222 });
  caja(11.52, XR, 0, 2.7, 1.93, 2.02, 'liso', HOARD);
  caja(11.52, 11.61, 0, 2.7, 2.02, M, 'liso', HOARD);
  caja(XR - 0.09, XR, 0, 2.7, 2.02, M, 'liso', HOARD);
  for (let i = 1; i < 5; i++) caja(11.5 + i * 1.28, 11.52 + i * 1.28, 0, 2.7, 1.915, 1.95, 'liso', 0x858385);
  caja(15.2, 15.27, 0, 2.78, 1.91, 2.0, 'metal', 0x2b2c2e);
  aviso('frente', 12.95, 13.95, 1.35, 2.0, 1.9, 'SE ARRIENDA', { fondo: HOARD, tinta: 0x222222 });
  techo(11.6, XR - 0.09, 2.02, M, 0.03, 'concreto', 0x8c8a86);
  // ground floor openings behind the hoarding
  ventana('frente', 12.2, 14.6, 0.6, 3.0, M, { vidrio: VID, marco: 0x6a6a68, nx: 3 });
  ventana('frente', 15.3, 17.5, 0.6, 3.0, M, { vidrio: VID, marco: 0x6a6a68, nx: 3 });

  // ---------- Roofs ----------
  techo(0.7, XT - 0.2, 4.64, ZU - 0.2, 6.72, 'concreto', GRIS);
  techo(XT - 0.2, XR - 0.2, ZT + 0.2, ZU - 0.2, 6.72, 'concreto', GRIS);
  techo(0, XR, ZU, 36.6, 3.72, 'concreto', 0x8f8e8b);
  for (let i = 0; i < 3; i++) {
    caja(3 + i * 4, 5 + i * 4, 6.7, 6.95, 12, 14, 'metal', 0xaeb2b3);
    techo(3.1 + i * 4, 4.9 + i * 4, 12.1, 13.9, 6.97, 'vidrio', 0x6f8790);
  }
  caja(4, 5.6, 6.7, 7.5, 20, 21.2, 'metal', 0xb9bcbc);
  caja(6.2, 7.8, 6.7, 7.5, 20, 21.2, 'metal', 0xb9bcbc);
  caja(12, 13, 6.7, 7.6, 22, 23, 'metal', 0xa5a8a8);
  // low back roof parapet
  caja(0, 0.15, 3.7, 4.1, ZU, 36.6, 'liso', CREMA);
  caja(XR - 0.15, XR, 3.7, 4.1, ZU, 36.6, 'liso', CREMA);
  caja(0.15, XR - 0.15, 3.7, 4.1, 36.45, 36.6, 'liso', CREMA);

  // ---------- Back ----------
  for (let i = 0; i < 5; i++) {
    const a = 1.3 + i * 3.35;
    ventana('fondo', a, a + 2.2, 4.4, 6.0, ZU, { vidrio: VID, marco: ALU, nx: 2 });
    if (i !== 2) ventana('fondo', a, a + 2.2, 1.0, 2.6, 36.53, { vidrio: VID, marco: ALU, nx: 2, saliente: 0.07 });
  }
  pano('fondo', 8.3, 9.6, 0, 2.4, 36.6, 'metal', 0x6d7270);
}
