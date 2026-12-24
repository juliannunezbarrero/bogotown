export const medidas = { ancho: 30.4, fondo: 14.7, alto: 11.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xecece9, NEGRO = 0x25272a, CARBON = 0x383c41, GRIS = 0x6e7173, GRISCL = 0xaaa8a1;
  const ROJO = 0xc5161d, VID = 0x4d5b63, VOSC = 0x23292d, ACERO = 0x9aa0a4, MADERA = 0xa9795a;
  const XK = 18.5, XR = 30.2, ZL = 2.0, ZR = 1.2, ZB = 12.2, ZKB = 14.6;

  // ---------- WHITE BUILDING: volumes ----------
  caja(0, 10.4, 0, 5.8, ZL, ZB, 'concreto', BLANCO);
  caja(10.4, XK, 0, 5.8, ZR, ZB, 'concreto', BLANCO);

  // sloped roofline with thick black fascia
  function tramo(xa, xb, ya, yb, zf) {
    const zo = zf - 0.35, h = 0.45;
    cuad([xa, 5.8, zf], [xb, 5.8, zf], [xb, yb, zf], [xa, ya, zf], 'concreto', BLANCO);
    cuad([xa, 5.8, ZB], [xb, 5.8, ZB], [xb, yb, ZB], [xa, ya, ZB], 'concreto', BLANCO);
    cuad([xa, ya - h, zo], [xb, yb - h, zo], [xb, yb, zo], [xa, ya, zo], 'liso', NEGRO);
    cuad([xa, ya - h, zo], [xb, yb - h, zo], [xb, yb - h, zf], [xa, ya - h, zf], 'liso', NEGRO);
    cuad([xa, ya, zo], [xb, yb, zo], [xb, yb, zf + 0.35], [xa, ya, zf + 0.35], 'liso', NEGRO);
    cuad([xa, ya, zf + 0.35], [xb, yb, zf + 0.35], [xb, yb, ZB], [xa, ya, ZB], 'metal', 0xb4b7b8);
  }
  tramo(0, 4.7, 6.55, 6.3, ZL);
  tramo(4.7, 10.4, 6.3, 7.25, ZL);
  tramo(10.4, 16.4, 7.25, 7.9, ZR);
  tramo(16.4, XK, 7.9, 7.55, ZR);
  // left gable and fascia ends
  cuad([0, 5.8, ZL], [0, 5.8, ZB], [0, 6.55, ZB], [0, 6.55, ZL], 'concreto', BLANCO);
  cuad([0, 6.1, ZL - 0.35], [0, 6.1, ZL], [0, 6.55, ZL], [0, 6.55, ZL - 0.35], 'liso', NEGRO);
  // return where the right half steps forward
  cuad([10.4, 5.8, ZR], [10.4, 5.8, ZL], [10.4, 7.25, ZL], [10.4, 7.25, ZR], 'concreto', BLANCO);
  cuad([10.4, 6.8, ZR - 0.35], [10.4, 6.8, ZL], [10.4, 7.25, ZL], [10.4, 7.25, ZR - 0.35], 'liso', NEGRO);
  cuad([XK, 7.1, ZR - 0.35], [XK, 7.1, ZR], [XK, 7.55, ZR], [XK, 7.55, ZR - 0.35], 'liso', NEGRO);
  // standing seams on the roof
  for (let i = 1; i < 10; i++) {
    const x = i * 0.47, y = 6.55 - 0.25 * x / 4.7;
    caja(x - 0.03, x + 0.03, y - 0.05, y + 0.05, ZL + 0.4, ZB, 'metal', 0xc6c9ca);
  }

  // upper windows: large pane with a narrow transom strip
  function ventanal(a, b, y0, y1, p, div) {
    const yt = y1 - 0.38;
    ventana('frente', a, b, y0, yt, p, { vidrio: VID, marco: NEGRO, grosor: 0.09, saliente: 0.08 });
    ventana('frente', a, b, yt, y1, p, { vidrio: VID, marco: NEGRO, grosor: 0.07, saliente: 0.08, nx: div, ny: 1 });
  }
  ventanal(1.3, 4.3, 3.7, 5.75, ZL, 2);
  ventanal(5.1, 7.9, 3.7, 5.75, ZL, 2);
  ventana('frente', 11.6, 14.5, 3.75, 5.85, ZR, { vidrio: 0x66757b, marco: NEGRO, grosor: 0.09, saliente: 0.08 });
  ventanal(14.9, 18.0, 3.75, 5.85, ZR, 3);
  aviso('frente', 5.75, 6.95, 4.35, 5.15, ZL - 0.1, 'ARRIENDA 313 377 1207', { fondo: 0xf2f2f2, tinta: 0x243a78 });
  // downpipe and roof vent
  caja(4.67, 4.77, 3.4, 6.0, ZL - 0.1, ZL, 'metal', NEGRO);
  caja(4.62, 4.82, 5.9, 6.75, ZL - 0.45, ZL - 0.25, 'metal', 0x6b6e70);

  // ---------- Ground floor behind the glazed enclosure ----------
  ventana('frente', 1.0, 3.9, 0.1, 2.9, ZL, { vidrio: VOSC, marco: BLANCO, nx: 3, ny: 1 });
  ventana('frente', 4.3, 6.4, 0.1, 2.9, ZL, { vidrio: 0x15181a, marco: NEGRO, nx: 2, ny: 1 });
  ventana('frente', 6.8, 9.1, 0.8, 2.9, ZL, { vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1 });

  // ---------- Black glazed enclosure with canopy ----------
  const ZE = -0.8;
  caja(0.05, 9.3, 0, 0.08, ZE, ZL, 'ladrillo', 0x80584a);
  inclinado(0, 9.45, 3.4, -1.05, 3.6, ZL, 'metal', 0x4b5054);
  inclinado(0, 9.45, 3.32, -1.05, 3.5, ZL, 'metal', NEGRO);
  caja(0, 9.45, 3.25, 3.42, -1.1, -0.98, 'metal', NEGRO);
  for (let i = 0; i <= 6; i++) {
    const x = 0.05 + i * 1.53;
    caja(x, x + 0.07, 3.2, 3.4, -1.0, ZL, 'metal', NEGRO);
  }
  function vitrina(a, b, n) {
    caja(a, b, 0, 1.0, ZE, ZE + 0.08, 'metal', CARBON);
    ventana('frente', a, b, 1.0, 2.8, ZE + 0.05, { vidrio: VOSC, marco: NEGRO, grosor: 0.07, saliente: 0.06, nx: n, ny: 1 });
    caja(a, b, 2.78, 2.86, ZE - 0.02, ZE + 0.08, 'metal', CARBON);
    const k = Math.round((b - a) / 0.16);
    for (let i = 0; i <= k; i++) {
      const x = a + (b - a - 0.03) * i / k;
      caja(x, x + 0.03, 2.84, 3.3, ZE, ZE + 0.03, 'metal', NEGRO);
    }
  }
  vitrina(0.1, 4.3, 3);
  vitrina(6.2, 9.2, 3);
  for (const x of [0.05, 4.25, 6.1, 9.15]) caja(x, x + 0.12, 0, 3.4, ZE - 0.05, ZE + 0.1, 'metal', NEGRO);
  // left side of the enclosure
  caja(0.05, 0.12, 0, 1.0, ZE, ZL, 'metal', CARBON);
  ventana('izq', ZE, ZL, 1.0, 2.8, 0.1, { vidrio: VOSC, marco: NEGRO, saliente: 0.04, nx: 3, ny: 1 });
  for (let i = 0; i < 16; i++) caja(0.06, 0.09, 2.78, 3.35, ZE + i * 0.17, ZE + i * 0.17 + 0.03, 'metal', NEGRO);
  // lintel and open barred gate leaf at the entrance
  caja(4.3, 6.2, 2.95, 3.3, ZE, ZE + 0.08, 'metal', NEGRO);
  for (let i = 0; i < 11; i++) caja(6.05, 6.08, 0.05, 2.95, ZE + 0.1 + i * 0.14, ZE + 0.13 + i * 0.14, 'metal', NEGRO);
  for (const y of [0.1, 1.2, 2.85]) caja(6.04, 6.1, y, y + 0.06, ZE + 0.05, ZE + 1.55, 'metal', NEGRO);
  // small round-style plate beside the door
  pano('frente', 6.4, 6.75, 2.2, 2.65, ZE - 0.08, 'liso', 0x3d8fb8);

  // ---------- Tall black bar fence ----------
  pano('frente', 9.35, 10.4, 0, 3.0, ZL - 0.02, 'liso', 0x3b3d3f);
  ventana('frente', 10.6, 12.0, 0.1, 2.9, ZR, { vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1 });
  for (let i = 0; i <= 19; i++) {
    const x = 9.32 + i * 0.145;
    caja(x, x + 0.045, 0, 3.25, ZE, ZE + 0.045, 'metal', NEGRO);
  }
  for (const y of [0.12, 1.55, 3.1]) caja(9.25, 12.15, y, y + 0.07, ZE - 0.01, ZE + 0.06, 'metal', NEGRO);
  caja(12.08, 12.22, 0, 3.3, ZE - 0.05, ZE + 0.1, 'metal', NEGRO);
  for (let i = 0; i < 13; i++) caja(12.13, 12.17, 0, 3.2, ZE + 0.1 + i * 0.15, ZE + 0.14 + i * 0.15, 'metal', NEGRO);
  for (const y of [0.12, 3.1]) caja(12.12, 12.18, y, y + 0.07, ZE, ZR, 'metal', NEGRO);
  caja(9.25, 12.2, 3.25, 3.33, ZE - 0.05, ZE + 0.1, 'metal', NEGRO);

  // ---------- White lattice gate ----------
  const g0 = 12.9, g1 = 16.2, h0 = 0.12, h1 = 2.95, zg = ZR - 0.05;
  pano('frente', g0, g1, h0, h1, ZR - 0.02, 'liso', 0x3c3f41);
  const w = 0.045;
  for (let c = g0 - h1; c < g1; c += 0.27) {
    const ya = Math.max(h0, g0 - c), yb = Math.min(h1, g1 - c);
    if (yb - ya > 0.1) {
      cuad([c + ya, ya, zg], [c + ya + w, ya, zg], [c + yb + w, yb, zg], [c + yb, yb, zg], 'metal', 0xd9dcdc);
      const m = g0 + g1;
      cuad([m - c - ya, ya, zg], [m - c - ya - w, ya, zg], [m - c - yb - w, yb, zg], [m - c - yb, yb, zg], 'metal', 0xd9dcdc);
    }
  }
  for (let i = 0; i <= 4; i++) {
    const x = g0 + (g1 - g0) * i / 4;
    caja(x - 0.05, x + 0.05, 0, h1 + 0.05, ZR - 0.12, ZR, 'metal', 0xe2e4e4);
  }
  caja(g0 - 0.05, g1 + 0.05, h1, h1 + 0.12, ZR - 0.14, ZR, 'metal', 0xe2e4e4);
  caja(g0 - 0.05, g1 + 0.05, 0, 0.12, ZR - 0.14, ZR, 'metal', 0xb9bcbc);
  caja(14.4, 14.7, 1.3, 1.45, ZR - 0.16, ZR, 'metal', ACERO);
  caja(12.3, XK, 3.3, 3.55, ZR - 0.2, ZR, 'liso', BLANCO);

  // ---------- Rooftop plant next to KFC ----------
  caja(16.0, XK, 7.0, 9.7, 5.0, 8.6, 'metal', 0x9da0a1);
  for (let i = 0; i < 11; i++) {
    const y = 7.95 + i * 0.155;
    caja(16.0, XK, y, y + 0.07, 4.93, 5.0, 'metal', 0xc3c6c7);
    caja(15.94, 16.0, y, y + 0.07, 5.0, 8.6, 'metal', 0xc3c6c7);
  }
  caja(13.0, 16.0, 6.8, 8.8, 6.2, 9.4, 'concreto', 0xb9b8b2);
  baranda('frente', 13.0, 15.9, 8.8, 6.25, { alto: 0.7, color: 0x85898b, cada: 0.25 });

  // ---------- KFC: volumes ----------
  const KH = 11.0, ZRO = 1.03;
  caja(XK, XR, 0, KH, ZR, ZKB, 'liso', GRIS);
  pano('izq', ZR + 0.02, ZKB, 6.2, KH, XK - 0.02, 'concreto', GRISCL);
  caja(23.0, 29.2, 0, KH + 0.05, ZRO, ZR + 0.3, 'liso', ROJO);
  techo(XK + 0.2, XR - 0.2, ZR + 0.4, ZKB - 0.2, KH + 0.02, 'concreto', 0x85868a);
  // panel joints on the grey cladding
  for (const y of [3.75, 6.95, 8.4, 9.9]) pano('frente', XK, 23.0, y, y + 0.03, ZR - 0.015, 'liso', 0x55585a);
  for (const x of [20.0, 21.5]) pano('frente', x, x + 0.03, 6.95, KH, ZR - 0.015, 'liso', 0x55585a);
  for (const y of [3.4, 7.05]) pano('frente', 23.0, 29.2, y, y + 0.03, ZRO - 0.015, 'liso', 0x98100f);

  // first floor windows
  ventana('frente', 18.9, 20.6, 4.2, 6.75, ZR, { vidrio: VID, marco: 0x4a4d50, nx: 1, ny: 1 });
  ventana('frente', 21.0, 22.85, 4.2, 6.75, ZR, { vidrio: VID, marco: 0x4a4d50, nx: 1, ny: 1 });
  ventana('frente', 24.4, 27.9, 4.3, 6.75, ZRO, { vidrio: VID, marco: 0x4a4d50, nx: 2, ny: 1 });
  pano('frente', 24.4, 27.9, 3.5, 4.28, ZRO - 0.02, 'liso', 0xbfc1c2);
  // ground floor shopfront
  ventana('frente', 18.8, 20.7, 0.3, 3.1, ZR, { vidrio: VOSC, marco: 0x55585a, nx: 2, ny: 1 });
  caja(20.8, 21.3, 0, 3.4, ZRO, ZR, 'liso', ROJO);
  ventana('frente', 21.4, 22.9, 0.3, 3.1, ZR, { vidrio: VOSC, marco: 0x55585a, nx: 1, ny: 1 });
  ventana('frente', 24.3, 28.0, 0.15, 3.1, ZRO, { vidrio: VOSC, marco: 0x8d9194, nx: 4, ny: 1 });
  pano('frente', 24.3, 28.0, 2.45, 2.52, ZRO - 0.08, 'metal', 0x8d9194);

  // ---------- KFC lettering (italic slab letters) ----------
  const zl = ZR - 0.07, LY = 8.55, LH = 1.45, SH = 0.2;
  const q = (ox, pts, z, col) => {
    const P = pts.map(([u, v]) => [ox + u + v * SH, LY + v * LH, z]);
    cuad(P[0], P[1], P[2], P[3], 'liso', col);
  };
  function letra(ox, trazos) {
    for (const t of trazos) {
      q(ox + 0.05, t.map(([u, v]) => [u, v - 0.03]), ZR - 0.03, 0x3c3e40);
      q(ox, t, zl, 0xf6f6f4);
    }
  }
  const R = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
  letra(19.0, [
    R(0.1, 0.42, 0, 1), R(0, 0.55, 0, 0.13), R(0, 0.55, 0.87, 1),
    [[0.4, 0.38], [0.4, 0.6], [0.8, 1], [1.12, 1]],
    [[0.48, 0.52], [0.72, 0.66], [1.22, 0], [0.85, 0]],
    R(0.72, 1.2, 0.87, 1), R(0.78, 1.28, 0, 0.13)
  ]);
  letra(20.4, [
    R(0.1, 0.42, 0, 1), R(0, 0.58, 0, 0.13), R(0, 1.05, 0.83, 1),
    R(0.4, 0.8, 0.42, 0.58), R(0.88, 1.05, 0.66, 0.84), R(0.7, 0.82, 0.33, 0.67)
  ]);
  letra(21.6, [
    R(0, 0.32, 0.25, 0.75),
    [[0, 0.75], [0.32, 0.72], [0.5, 0.85], [0.3, 1]],
    [[0, 0.25], [0.32, 0.28], [0.5, 0.15], [0.3, 0]],
    R(0.3, 0.85, 0.85, 1), R(0.3, 0.8, 0, 0.15),
    R(0.82, 1.0, 0.62, 1), [[0.8, 0], [0.76, 0.15], [0.9, 0.32], [1.05, 0.25]]
  ]);

  // ---------- Colonel sign ----------
  caja(24.65, 27.65, 7.25, 10.25, ZRO - 0.14, ZRO, 'liso', 0xf3f3f1);
  const zc = ZRO - 0.16;
  pano('frente', 24.77, 27.53, 7.37, 10.13, zc + 0.005, 'liso', 0x9b9d9e);
  pano('frente', 24.85, 27.45, 7.45, 10.05, zc - 0.005, 'liso', 0xf3f3f1);
  function disco(cx, cy, rx, ry, z, col) {
    const n = 12, pt = k => [cx + rx * Math.cos(k * Math.PI * 2 / n), cy + ry * Math.sin(k * Math.PI * 2 / n), z];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], pt(k), pt(k + 1), pt(k + 2), 'liso', col);
  }
  function coronel(cx, cy, s, z) {
    const N = 0x1d1d1f, B = 0xf3f3f1;
    const c4 = (pts, dz, col) => {
      const P = pts.map(([u, v]) => [cx + u * s, cy + v * s, z - dz]);
      cuad(P[0], P[1], P[2], P[3], 'liso', col);
    };
    c4([[-0.8, -1.15], [0.8, -1.15], [0.4, -0.55], [-0.4, -0.55]], 0.005, N);
    c4([[-0.35, -1.15], [0.35, -1.15], [0.22, -0.6], [-0.22, -0.6]], 0.01, B);
    disco(cx, cy + 0.2 * s, 0.72 * s, 0.92 * s, z - 0.012, N);
    disco(cx, cy + 0.32 * s, 0.63 * s, 0.76 * s, z - 0.018, B);
    disco(cx, cy + 0.08 * s, 0.5 * s, 0.68 * s, z - 0.024, N);
    disco(cx, cy + 0.1 * s, 0.44 * s, 0.61 * s, z - 0.03, B);
    for (const d of [-1, 1]) {
      disco(cx + d * 0.21 * s, cy + 0.24 * s, 0.18 * s, 0.13 * s, z - 0.036, N);
      disco(cx + d * 0.21 * s, cy + 0.24 * s, 0.12 * s, 0.08 * s, z - 0.042, B);
      disco(cx + d * 0.2 * s, cy + 0.24 * s, 0.05 * s, 0.05 * s, z - 0.048, N);
      c4([[d * 0.05, 0.42], [d * 0.36, 0.47], [d * 0.36, 0.53], [d * 0.05, 0.47]], 0.036, N);
      c4([[0, -0.1], [d * 0.3, -0.2], [d * 0.32, -0.12], [0, -0.03]], 0.036, N);
      c4([[0, -0.72], [d * 0.3, -0.86], [d * 0.3, -0.58], [0, -0.68]], 0.036, N);
    }
    c4([[-0.18, -0.26], [0.18, -0.26], [0.12, -0.33], [-0.12, -0.33]], 0.036, N);
    c4([[-0.1, -0.4], [0.1, -0.4], [0.05, -0.62], [-0.05, -0.62]], 0.036, N);
  }
  coronel(26.15, 8.7, 1.05, zc - 0.005);

  // ---------- KFC roof visor, beams and lamps ----------
  for (let i = 0; i <= 8; i++) {
    const x = XK + 0.1 + i * 1.42;
    caja(x, x + 0.13, KH, KH + 0.16, 0.35, 3.2, 'metal', 0x54585a);
  }
  inclinado(XK, XR, KH + 0.17, 0.3, KH + 0.32, 2.2, 'vidrio', 0x9fb4bf);
  caja(XK, XR, KH + 0.1, KH + 0.18, 0.3, 0.36, 'metal', 0x7c8184);
  for (const x of [24.3, 26.1, 28.0]) {
    caja(x, x + 0.05, KH, KH + 0.08, 0.1, ZR, 'metal', NEGRO);
    caja(x - 0.12, x + 0.17, KH - 0.08, KH + 0.08, -0.05, 0.14, 'metal', NEGRO);
  }

  // ---------- KFC canopy ----------
  const C0 = 16.6, ZT = -1.3;
  inclinado(C0, XR, 3.36, ZT - 0.05, 3.5, ZR, 'vidrio', 0x7f979c);
  inclinado(C0, XR, 3.3, ZT - 0.05, 3.44, ZR, 'metal', 0x7d8688);
  caja(C0, XR, 3.2, 3.4, ZT - 0.1, ZT, 'metal', 0x3f5357);
  caja(C0, XR, 3.25, 3.38, -0.1, 0, 'metal', 0x3f5357);
  for (let i = 0; i <= 9; i++) {
    const x = C0 + i * (XR - C0 - 0.08) / 9;
    caja(x, x + 0.08, 3.22, 3.4, ZT, ZR, 'metal', 0x3f5357);
  }
  for (const x of [18.7, 23.4, 28.8]) {
    cuad([x, 3.35, -0.95], [x + 0.09, 3.35, -0.95], [x + 0.09, 5.3, ZRO], [x, 5.3, ZRO], 'metal', 0x4a5558);
    cuad([x, 3.35, -0.95], [x, 3.47, -0.95], [x, 5.42, ZRO], [x, 5.3, ZRO], 'metal', 0x4a5558);
  }
  aviso('frente', 27.4, 30.0, 2.7, 3.2, ZT - 0.06, 'KFC PROMOS', { fondo: ROJO, tinta: 0xffffff });
  caja(27.4, 30.0, 2.7, 3.25, ZT - 0.04, ZT, 'liso', ROJO);

  // ---------- KFC terrace ----------
  caja(C0, XR, 0, 0.18, ZT, ZR, 'concreto', 0x8c8379);
  caja(C0, 24.4, 0, 0.75, ZT, ZT + 0.14, 'liso', MADERA);
  caja(26.0, XR, 0, 0.75, ZT, ZT + 0.14, 'liso', MADERA);
  caja(C0 - 0.05, C0 + 0.1, 0, 0.95, ZT, ZR, 'liso', 0x2b2927);
  caja(XR - 0.14, XR, 0, 0.75, ZT, ZR, 'liso', MADERA);
  baranda('frente', C0 + 0.1, 24.4, 0.75, ZT + 0.07, { alto: 1.2, color: ACERO, vidrio: 0xa9bcc2 });
  baranda('frente', 26.0, XR - 0.05, 0.75, ZT + 0.07, { alto: 1.2, color: ACERO, vidrio: 0xa9bcc2 });
  baranda('izq', ZT + 0.1, ZR, 0.93, C0 + 0.05, { alto: 1.05, color: ACERO, vidrio: 0xa9bcc2 });
  baranda('der', ZT + 0.1, ZR, 0.75, XR - 0.07, { alto: 1.2, color: ACERO, vidrio: 0xa9bcc2 });
  for (let i = 0; i <= 8; i++) {
    const x = C0 + 0.12 + i * 0.95;
    caja(x, x + 0.05, 0.7, 2.05, ZT + 0.02, ZT + 0.08, 'metal', ACERO);
  }
  for (let i = 0; i <= 4; i++) {
    const x = 26.0 + i * 1.02;
    caja(x, x + 0.05, 0.7, 2.05, ZT + 0.02, ZT + 0.08, 'metal', ACERO);
  }

  // ---------- KFC right side ----------
  rejilla(2.0, 13.8, 4.2, 6.75, 4, 1, (a, b, y0, y1) => {
    ventana('der', a, b, y0, y1, XR, { vidrio: VID, marco: 0x4a4d50, nx: 2, ny: 1 });
  }, { margenX: 0.35, margenY: 0 });
  rejilla(2.0, 9.9, 0.4, 3.1, 3, 1, (a, b, y0, y1) => {
    ventana('der', a, b, y0, y1, XR, { vidrio: VOSC, marco: 0x55585a, nx: 2, ny: 1 });
  }, { margenX: 0.3, margenY: 0 });
  pano('der', 11.2, 12.4, 0, 2.3, XR + 0.02, 'metal', 0x4b4e50);
  for (const y of [3.75, 6.95, 8.4, 9.9]) pano('der', ZR, ZKB, y, y + 0.03, XR + 0.015, 'liso', 0x55585a);

  // ---------- Back ----------
  rejilla(0.6, 17.9, 3.8, 5.2, 5, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, ZB, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 });
  }, { margenX: 0.8, margenY: 0 });
  rejilla(0.6, 17.9, 1.0, 2.5, 5, 1, (a, b, y0, y1, i) => {
    if (i !== 2) ventana('fondo', a, b, y0, y1, ZB, { vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1 });
  }, { margenX: 0.8, margenY: 0 });
  pano('fondo', 8.7, 9.8, 0, 2.3, ZB + 0.02, 'metal', CARBON);
  rejilla(18.8, 29.9, 4.4, 6.2, 3, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, ZKB, { vidrio: VID, marco: 0x4a4d50, nx: 2, ny: 1 });
  }, { margenX: 0.7, margenY: 0 });
  pano('fondo', 23.6, 25.4, 0, 2.5, ZKB + 0.02, 'metal', 0x4b4e50);
}
