export const medidas = { ancho: 19.2, fondo: 29.5, alto: 17.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8705a, BR2 = 0x99634e, BR3 = 0x8a5745, CREMA = 0xd2cdc2, BLANCO = 0xe6e2d6;
  const MARCO = 0x2c2c2e, OSC = 0x4c565d, GRIS = 0x77858c, CLARO = 0xb4bfc3, BLA = 0xd3d8d8, BEI = 0xb0a68c, CAFE = 0x6b5c52;
  const XR = 18.8, ZB = 25.9, X0 = 0.1, SOF = 5.2;

  // ---------- Ground floor and mezzanine, set back behind the arcade ----------
  caja(2.6, XR, 0, 3.1, 3.2, ZB, 'ladrillo', BR2);
  caja(2.6, XR, 3.1, SOF, 4.6, ZB, 'liso', 0x8d8378);
  caja(1.5, 2.6, 0, SOF, 8.2, ZB, 'ladrillo', BR2);
  // pale soffit of the overhang
  caja(X0 + 0.05, XR, SOF - 0.06, SOF, 0.05, ZB, 'liso', CREMA);

  // Brick pillars of the arcade
  for (const c of [2.6, 7.8, 13.0, 18.35]) {
    caja(c - 0.42, c + 0.42, 0, SOF, 0.12, 1.3, 'ladrillo', BR);
  }
  caja(0.3, 1.5, 0, SOF, 24.9, ZB, 'ladrillo', BR);

  // Round white columns
  const columna = (cx, cz, y0, y1, r) => {
    const n = 10;
    for (let k = 0; k < n; k++) {
      const a = k / n * Math.PI * 2, b = (k + 1) / n * Math.PI * 2;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'liso', CREMA);
    }
  };
  columna(1.0, 5.6, 0, SOF, 0.2);
  columna(1.0, 12.4, 0, SOF, 0.2);
  columna(1.0, 19.2, 0, SOF, 0.2);
  columna(6.9, 3.95, 3.1, SOF, 0.23);
  columna(11.9, 3.95, 3.1, SOF, 0.23);
  columna(16.6, 3.95, 3.1, SOF, 0.23);

  // Mezzanine windows
  const mez = [CAFE, 0x84705a, 0x84705a, OSC, GRIS, OSC, CAFE, OSC];
  rejilla(2.9, 18.6, 3.45, 4.95, 8, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 4.6, { vidrio: mez[i], marco: MARCO, nx: 2 });
  }, { margenX: 0.08, margenY: 0 });

  // Building entrance, with brick fascia above
  caja(2.6, 6.3, 2.55, 3.55, 3.05, 3.3, 'ladrillo', BR2);
  ventana('frente', 2.9, 6.2, 0.08, 2.5, 3.2, { vidrio: 0x5b5346, marco: 0x6b5a45, nx: 4 });
  aviso('frente', 3.9, 5.6, 2.05, 2.5, 3.1, 'EDIFICIO LA GALLERIE', { fondo: 0xd9d8d2, tinta: 0x2a2a2a });
  aviso('frente', 3.6, 4.8, 2.95, 3.35, 3.02, '118 03', { fondo: BR2, tinta: 0xe0dcd2 });

  // Shops with slanted glazed canopies
  const locales = [
    [6.3, 8.8, 'Claro  ACCELSTORE', 0xc3272f, 0xffffff, 0x6e6a5e],
    [8.8, 11.0, 'FERRETERIA 118', 0xd8cf4a, 0x23301f, 0x4e5450],
    [11.0, 13.4, 'ACCESORIOS', 0xc09a58, 0xf5efdc, 0x5a5a50],
    [13.4, 16.1, 'FRUTOS SECOS', 0x2c8a56, 0xffffff, 0x5d5a48],
    [16.1, 18.7, 'LA TIENDA', 0xb07a42, 0xfff2d0, 0x8a8a3c]
  ];
  for (const [a, b, t, f, k, v] of locales) {
    caja(a, b, 2.9, 3.5, 3.08, 3.3, 'liso', 0x55504a);
    aviso('frente', a + 0.05, b - 0.05, 2.95, 3.47, 3.05, t, { fondo: f, tinta: k });
    ventana('frente', a + 0.12, b - 0.12, 0.35, 2.3, 3.2, { vidrio: v, marco: 0xd8d6d0, nx: 3 });
    cuad([a + 0.08, 2.9, 3.1], [b - 0.08, 2.9, 3.1], [b - 0.08, 2.3, 2.45], [a + 0.08, 2.3, 2.45], 'vidrio', 0x5a5c58);
    for (let q = 0; q <= 3; q++) {
      const x = a + 0.08 + (b - a - 0.22) * q / 3;
      cuad([x, 2.93, 3.09], [x + 0.06, 2.93, 3.09], [x + 0.06, 2.33, 2.44], [x, 2.33, 2.44], 'metal', 0xe4e2dc);
    }
    caja(a + 0.08, b - 0.08, 2.27, 2.33, 2.42, 2.48, 'metal', 0xe4e2dc);
    // slanted white side frames
    for (const x of [a + 0.03, b - 0.09]) {
      caja(x, x + 0.06, 0, 2.9, 3.1, 3.2, 'metal', 0xe4e2dc);
      cuad([x, 2.9, 3.1], [x, 2.3, 2.45], [x, 2.1, 2.45], [x, 2.1, 3.1], 'metal', 0xe4e2dc);
    }
  }
  // Advertising fixed to the pillars
  aviso('frente', 7.42, 8.18, 0.1, 2.1, 0.08, 'ACCELSTORE', { fondo: 0xb8252b, tinta: 0xf6e04a });
  aviso('frente', 12.62, 13.38, 0.1, 2.1, 0.08, 'FRUTOS SECOS', { fondo: 0xdfe3cf, tinta: 0x3f8a45 });

  // ---------- Side staircase up to the mezzanine ----------
  const NS = 14, zs = 3.4, dz = 4.8 / NS, dy = 3.1 / NS;
  for (let k = 0; k < NS; k++) {
    caja(1.45, 2.6, 0, (k + 1) * dy, zs + k * dz, zs + (k + 1) * dz, 'concreto', 0x6a5146);
    caja(1.47, 1.5, (k + 1) * dy, (k + 1) * dy + 0.9, zs + (k + 0.45) * dz, zs + (k + 0.55) * dz, 'metal', 0x252525);
  }
  cuad([1.485, dy + 0.82, zs], [1.485, 3.1 + 0.88, zs + 4.8], [1.485, 3.1 + 0.96, zs + 4.8], [1.485, dy + 0.92, zs], 'metal', 0x252525);

  // ---------- Left side shops (two levels) ----------
  const lat = [
    ['CAFETERIA', 0xd8c04a, 0x2a2a2a], ['VARIEDADES', 0x2c8a56, 0xffffff], ['COMIDAS', 0xe6e6e0, 0x9a2222],
    ['PAPELERIA', 0x2f5ea8, 0xffffff], ['BELLEZA', 0x4a4a78, 0xffffff]
  ];
  const lz = (24.8 - 8.4) / 5;
  for (let k = 0; k < 5; k++) {
    const a = 8.4 + k * lz, b = a + lz;
    ventana('izq', a + 0.1, b - 0.1, 0.1, 2.35, 1.5, { vidrio: 0x59615f, marco: 0xc8c8c4, nx: 3 });
    caja(1.38, 1.5, 2.45, 2.98, a + 0.03, b - 0.03, 'liso', 0x55504a);
    aviso('izq', a + 0.08, b - 0.08, 2.48, 2.95, 1.35, lat[k][0], { fondo: lat[k][1], tinta: lat[k][2] });
    ventana('izq', a + 0.06, b - 0.06, 3.15, 5.0, 1.5, { vidrio: k < 3 ? 0x3f7d58 : OSC, marco: MARCO, nx: 2 });
  }

  // ---------- Four upper storeys: projecting brick bands, piers, recessed glass ----------
  const H = 2.6, YB = 6.2, HV = 1.7;
  const cx = k => 2.6 * (k + 1);              // front piers
  const PZ = 3.42, cz = k => 1.6 + PZ * k;    // side piers
  const tono = [
    [GRIS, OSC, GRIS, 0x8f9a9e, OSC, BEI, CLARO],
    [CLARO, CLARO, CAFE, GRIS, OSC, BLA, BLA],
    [0x9aa9b0, 0x51474a, 0xc7bd9c, BLA, BLA, OSC, OSC],
    [CLARO, CLARO, 0x93a3ab, BEI, GRIS, OSC, OSC]
  ];
  const tonoL = [GRIS, OSC, CLARO, OSC, GRIS, OSC, BEI];
  for (let i = 0; i < 4; i++) {
    const o = 0.1 * i, y = YB + H * i, yt = y + HV;
    const bx = X0 + o, by = i === 0 ? SOF : y - 0.9;
    const pf = o + 0.45, px = X0 + o + 0.45;
    // band and its projecting sill course
    caja(bx, XR, by, y, o, ZB, 'ladrillo', BR);
    caja(bx - 0.04, XR, y - 0.13, y, o - 0.04, ZB, 'ladrillo', BR2);
    caja(bx - 0.03, XR, by, by + 0.1, o - 0.03, ZB, 'ladrillo', BR3);
    // recessed core
    caja(px, XR, y, yt, pf, ZB, 'ladrillo', BR2);
    // front
    for (let k = 0; k < 6; k++) caja(cx(k) - 0.37, cx(k) + 0.37, y, yt, o + 0.2, pf + 0.05, 'ladrillo', BR);
    caja(18.1, XR, y, yt, o + 0.2, pf + 0.05, 'ladrillo', BR);
    for (let k = 0; k < 7; k++) {
      const a = k === 0 ? px : cx(k - 1) + 0.37;
      const b = k === 6 ? 18.1 : cx(k) - 0.37;
      ventana('frente', a, b, y, yt, pf, { vidrio: tono[i][k], marco: MARCO });
    }
    // left side: glazed corner return, then seven bays
    ventana('izq', pf, cz(0) - 0.42, y, yt, px, { vidrio: tono[i][0], marco: MARCO });
    for (let k = 0; k < 8; k++) {
      caja(bx + 0.2, px + 0.05, y, yt, cz(k) - 0.42, Math.min(ZB, cz(k) + 0.42), 'ladrillo', BR);
      if (k < 7) ventana('izq', cz(k) + 0.42, cz(k + 1) - 0.42, y, yt, px, { vidrio: tonoL[(k * 3 + i * 2) % 7], marco: MARCO });
    }
  }

  // Signs on the facade
  aviso('frente', 0.65, 4.4, 5.36, 6.03, -0.05, 'LA GALLERIE', { fondo: BR, tinta: 0xffffff });
  aviso('frente', 0.85, 1.75, 6.65, 7.6, 0.36, 'VENDE', { fondo: 0xf0efec, tinta: 0xc02a30 });
  aviso('frente', 10.95, 12.1, 9.55, 10.35, 0.46, 'VENDO ARRIENDO', { fondo: 0xf0efec, tinta: 0xa03038 });
  aviso('frente', 10.9, 12.5, 6.27, 6.55, 0.36, 'CA', { fondo: 0x2453a0, tinta: 0xffffff });
  aviso('izq', 5.9, 7.2, 6.6, 7.4, 0.46, 'VENDE', { fondo: 0xf0efec, tinta: 0xc02a30 });

  // ---------- Top fascia with recessed white arches ----------
  const P = 0.3, PX = X0 + P, Y0 = 15.7, YT = 17.15, YR = 16.65, AH = 0.85;
  caja(PX + 0.25, XR, Y0, YR, P + 0.25, ZB, 'ladrillo', BR2);
  const pt = (cara, a, y, d) => cara === 'frente' ? [a, y, P + d] : [PX + d, y, a];
  const arco = (cara, a0, a1) => {
    const n = 12, c = (a0 + a1) / 2, r = (a1 - a0) / 2, g = 0.2;
    pano(cara, a0, a1, Y0, Y0 + AH + 0.03, (cara === 'frente' ? P : PX) + 0.17, 'liso', BLANCO);
    for (let k = 0; k < n; k++) {
      const t0 = Math.PI * (1 - k / n), t1 = Math.PI * (1 - (k + 1) / n);
      const u0 = c + r * Math.cos(t0), v0 = Y0 + AH * Math.sin(t0);
      const u1 = c + r * Math.cos(t1), v1 = Y0 + AH * Math.sin(t1);
      cuad(pt(cara, u0, v0, 0), pt(cara, u1, v1, 0), pt(cara, u1, YT, 0), pt(cara, u0, YT, 0), 'ladrillo', BR);
      cuad(pt(cara, u0, v0, 0), pt(cara, u1, v1, 0), pt(cara, u1, v1, 0.18), pt(cara, u0, v0, 0.18), 'ladrillo', BR3);
      const U0 = c + (r + g) * Math.cos(t0), V0 = Y0 + (AH + g) * Math.sin(t0);
      const U1 = c + (r + g) * Math.cos(t1), V1 = Y0 + (AH + g) * Math.sin(t1);
      cuad(pt(cara, u0, v0, -0.02), pt(cara, u1, v1, -0.02), pt(cara, U1, V1, -0.02), pt(cara, U0, V0, -0.02), 'ladrillo', BR3);
    }
  };
  // front: solid parts, imposts and six arches
  caja(PX, cx(0) + 0.37, Y0, YT, P, P + 0.25, 'ladrillo', BR);
  for (let k = 0; k < 6; k++) {
    const a = cx(k) + 0.37, b = k === 5 ? 18.1 : cx(k + 1) - 0.37;
    arco('frente', a, b);
    caja(b, k === 5 ? XR : b + 0.74, Y0, YT, P, P + 0.25, 'ladrillo', BR);
    caja(cx(k) - 0.4, cx(k) + 0.4, Y0 - 0.14, Y0 + 0.02, P - 0.05, P + 0.3, 'ladrillo', BR3);
  }
  caja(18.07, XR, Y0 - 0.14, Y0 + 0.02, P - 0.05, P + 0.3, 'ladrillo', BR3);
  // left side: seven arches
  caja(PX, PX + 0.25, Y0, YT, P + 0.25, cz(0) + 0.42, 'ladrillo', BR);
  for (let k = 0; k < 8; k++) {
    caja(PX - 0.05, PX + 0.3, Y0 - 0.14, Y0 + 0.02, cz(k) - 0.45, Math.min(ZB, cz(k) + 0.45), 'ladrillo', BR3);
    if (k < 7) {
      const b = cz(k + 1) - 0.42;
      arco('izq', cz(k) + 0.42, b);
      caja(PX, PX + 0.25, Y0, YT, b, Math.min(ZB, b + 0.84), 'ladrillo', BR);
    }
  }
  // brick coping
  caja(PX - 0.02, XR, YT - 0.12, YT, P - 0.03, P + 0.28, 'ladrillo', BR2);
  caja(PX - 0.03, PX + 0.28, YT - 0.12, YT, P + 0.28, ZB, 'ladrillo', BR2);

  // ---------- Rear wing ----------
  const XW = 9.4, ZW = 29.3;
  caja(XW, XR, 0, YR, ZB, ZW, 'ladrillo', BR2);

  // Remaining parapets, roof and low rooftop elements
  caja(XR - 0.25, XR, YR, YT, P + 0.28, ZW, 'ladrillo', BR2);
  caja(PX + 0.28, XW + 0.25, YR, YT, ZB - 0.25, ZB, 'ladrillo', BR2);
  caja(XW, XW + 0.25, YR, YT, ZB, ZW, 'ladrillo', BR2);
  caja(XW + 0.25, XR - 0.25, YR, YT, ZW - 0.25, ZW, 'ladrillo', BR2);
  techo(PX + 0.28, XR - 0.25, P + 0.28, ZB - 0.25, YR + 0.02, 'concreto', 0x8b8984);
  techo(XW + 0.25, XR - 0.25, ZB - 0.25, ZW - 0.25, YR + 0.02, 'concreto', 0x8b8984);
  caja(11.5, 15, YR, YT - 0.05, 13, 17, 'concreto', 0x9c968c);
  caja(5, 7, YR, YT - 0.1, 9, 12, 'metal', 0x8f979b);

  // ---------- Back elevations (inferred) ----------
  for (let i = 0; i < 4; i++) {
    const y = YB + H * i;
    rejilla(1.2, 9.0, y, y + 1.5, 3, 1, (a0, a1, y0, y1, k) => {
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: (k + i) % 2 ? GRIS : OSC, marco: MARCO, nx: 2 });
    }, { margenX: 0.4, margenY: 0 });
    rejilla(9.6, 18.6, y, y + 1.5, 4, 1, (a0, a1, y0, y1, k) => {
      ventana('fondo', a0, a1, y0, y1, ZW, { vidrio: (k + i) % 3 ? OSC : CLARO, marco: MARCO, nx: 2 });
    }, { margenX: 0.35, margenY: 0 });
    caja(XW, XR, y - 0.13, y, ZW, ZW + 0.06, 'ladrillo', BR3);
  }
  rejilla(9.6, 18.6, 3.3, 4.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZW, { vidrio: OSC, marco: MARCO, nx: 2 });
  }, { margenX: 0.35, margenY: 0 });
  pano('fondo', 13.4, 14.5, 0, 2.2, ZW + 0.02, 'metal', 0x4a4a4a);
}
