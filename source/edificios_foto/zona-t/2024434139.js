export const medidas = { ancho: 9.4, fondo: 15.2, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 1.35, X1 = 9.3, XW = 6.5, ZB = 8.7, ZF = 15.1, H = 6.15;
  const WHITE = 0xd9cdb6, TAN = 0xc9b083, CREAM = 0xd8cbb0, GREEN = 0x3c5140,
        MINT = 0x9dbb98, MINTD = 0x7fa07c, DARK = 0x20262a, STEEL = 0x9a9da0, GRILL = 0xd5d8d4;

  // ---------- main volumes ----------
  caja(X0, X1, 0, H, 0.6, ZB, 'ladrillo', WHITE);
  caja(X0, XW, 0, H, ZB, ZF, 'ladrillo', TAN);
  // front layer, leaving the entrance recessed
  caja(X0, X1, 3.05, H, 0, 0.6, 'ladrillo', WHITE);
  caja(X0, 8.1, 0, 3.05, 0, 0.6, 'ladrillo', WHITE);
  caja(9.1, X1, 0, 3.05, 0, 0.6, 'ladrillo', WHITE);
  caja(8.1, 9.1, 0, 0.3, -0.05, 0.6, 'ladrillo', 0x9c4f3c);
  caja(8.1, 9.1, 0, 0.15, -0.4, -0.05, 'ladrillo', 0x9c4f3c);

  // ---------- main facade, upper floor ----------
  caja(X0, X1, 4.3, 5.92, -0.02, 0, 'ladrillo', TAN);
  caja(X0, X1, 5.92, H, -0.05, 0, 'liso', CREAM);
  caja(X0, X1, 4.18, 4.3, -0.12, 0, 'concreto', 0xd9d0bf);

  // cara, range, sections, staggered grille pattern
  function reja(cara, a0, a1, y0, y1, p, n, stag){
    ventana(cara, a0, a1, y0, y1, p, {vidrio: 0x56636a, marco: GREEN, grosor: 0.08, saliente: 0.07, nx: n, ny: 1});
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const q = p + s * 0.05, w = (a1 - a0) / n, yt = y1 - (y1 - y0) * 0.3;
    pano(cara, a0, a1, yt - 0.03, yt + 0.03, p + s * 0.065, 'metal', GREEN);
    const rows = 7, rh = (y1 - y0) / rows;
    for (let j = 1; j < rows; j++) pano(cara, a0 + 0.05, a1 - 0.05, y0 + j * rh - 0.008, y0 + j * rh + 0.008, q, 'metal', GRILL);
    for (let i = 0; i < n; i++) {
      if (!stag) {
        for (let k = 1; k < 4; k++) {
          const a = a0 + w * (i + k / 4);
          pano(cara, a - 0.008, a + 0.008, y0 + 0.05, y1 - 0.05, q, 'metal', GRILL);
        }
      } else {
        for (let j = 0; j < rows; j++) for (let k = 0; k < 3; k++) {
          const a = a0 + w * (i + (k + (j % 2 ? 0.75 : 0.35)) / 3.2);
          pano(cara, a - 0.008, a + 0.008, y0 + j * rh, y0 + (j + 1) * rh, q, 'metal', GRILL);
        }
      }
    }
  }
  reja('frente', 1.76, 5.38, 4.32, 5.62, -0.02, 6, false);
  reja('frente', 6.23, 8.93, 4.32, 5.62, -0.02, 4, true);

  // ---------- shop sign ----------
  caja(1.92, 4.86, 3.42, 4.17, -0.14, 0, 'liso', 0xe6e4df);
  aviso('frente', 2.0, 4.78, 3.7, 4.14, -0.15, 'mar a mar', {fondo: 0xe6e4df, tinta: 0xa98c4a});
  aviso('frente', 2.5, 4.28, 3.47, 3.68, -0.15, '• OPA DE VERANO •', {fondo: 0xe6e4df, tinta: 0x6d6555});

  // ---------- shopfront ----------
  ventana('frente', 1.42, 2.24, 0.32, 3.0, 0, {vidrio: 0x6f7674, marco: 0xc3c5c3, grosor: 0.06, saliente: 0.05});
  ventana('frente', 2.26, 5.17, 0.5, 3.0, 0, {vidrio: 0x7d7f7a, marco: 0xc3c5c3, grosor: 0.05, saliente: 0.05});
  caja(2.08, 2.12, 1.2, 2.0, -0.1, 0, 'metal', 0xd0d2d2);
  caja(2.26, 5.2, 0.38, 0.5, -0.1, 0, 'liso', 0xe2ded4);
  caja(X0, 2.3, 0, 0.3, -0.7, 0, 'concreto', 0xb5aa98);
  caja(X0, 2.3, 0, 0.15, -1.05, -0.7, 'concreto', 0xb5aa98);

  // folded steel shutters
  const hojas = [[5.24, 5.98], [6.02, 6.85]];
  for (const h of hojas) {
    caja(h[0], h[0] + 0.05, 0.34, 3.08, -0.1, 0, 'metal', STEEL);
    caja(h[1] - 0.05, h[1], 0.34, 3.08, -0.1, 0, 'metal', STEEL);
    for (let k = 0; k <= 18; k++) {
      const y = 0.34 + k * 0.15;
      caja(h[0] + 0.05, h[1] - 0.05, y, y + 0.035, -0.08, 0, 'metal', 0xb2b5b7);
    }
  }
  // plain rendered panel
  caja(6.9, 8.1, 0.25, 3.05, -0.03, 0, 'liso', 0xcdbea2);
  caja(7.7, 7.8, 3.52, 3.6, -0.05, 0, 'liso', 0x2c2a28);

  // entrance door
  pano('frente', 8.1, 9.1, 0.3, 3.05, 0.59, 'liso', 0x232825);
  ventana('frente', 8.14, 8.68, 0.32, 2.4, 0.59, {vidrio: 0x2b3532, marco: 0x26382f, grosor: 0.07, nx: 1, ny: 3});
  ventana('frente', 8.7, 9.06, 0.32, 2.4, 0.59, {vidrio: 0x2b3532, marco: 0x26382f, grosor: 0.06, nx: 1, ny: 3});
  ventana('frente', 8.14, 9.06, 2.45, 3.0, 0.59, {vidrio: 0x2b3532, marco: 0x26382f, nx: 2, ny: 1});
  pano('frente', 8.3, 8.55, 1.35, 1.7, 0.5, 'liso', 0xe4e4de);

  // corrugated entrance canopy
  const cx0 = 7.92, cn = 7, cw = (9.36 - cx0) / cn;
  for (let i = 0; i < cn; i++) {
    const a = cx0 + i * cw, b = a + cw * 0.5, c = a + cw;
    cuad([a, 3.4, 0], [b, 3.46, 0], [b, 2.76, -1.35], [a, 2.7, -1.35], 'metal', 0xa9afb3);
    cuad([b, 3.46, 0], [c, 3.4, 0], [c, 2.7, -1.35], [b, 2.76, -1.35], 'metal', 0x858c91);
  }
  caja(cx0, 9.36, 2.66, 2.71, -1.32, -1.27, 'metal', 0x4a4d4f);
  caja(9.27, 9.33, 0, 2.7, -1.32, -1.26, 'metal', 0x2b2d2e);
  cuad([9.3, 3.36, 0], [9.3, 3.42, 0], [9.3, 2.72, -1.32], [9.3, 2.66, -1.32], 'metal', 0x4a4d4f);

  // downpipes on the front
  caja(9.2, 9.29, 0, H, -0.11, 0, 'metal', 0xd2d0c8);
  caja(1.37, 1.46, 3.05, H, -0.11, 0, 'metal', GREEN);

  // ---------- left side: stone cladding ----------
  const SZ = 5.05;
  caja(X0 - 0.02, X0, 0, H, 0, SZ, 'liso', 0xa88f66);
  const piedra = [0xcdb587, 0xc4a977, 0xd6c29a, 0xbd9f6c, 0xcbb890, 0xd1b67f, 0xb9a27a];
  const mz = 0.72, my = 0.56;
  function losa(a, b, c, d, k){
    pano('izq', a + 0.008, b - 0.008, c + 0.008, d - 0.008, X0 - 0.03, 'liso', piedra[k % 7]);
  }
  for (let i = 0; i < 7; i++) for (let j = 0; j < 11; j++) {
    const a = i * mz, b = a + mz, c = j * my - 0.0, d = Math.min(c + my, H);
    const m = (c + d) / 2, k = i * 5 + j * 3 + ((i * j) % 4), t = (i * 3 + j * 5 + i * j) % 4;
    if (t === 0) { losa(a, b, c, m, k); losa(a, b, m, d, k + 2); }
    else if (t === 1) { losa(a, a + 0.44, c, d, k); losa(a + 0.44, b, c, m, k + 3); losa(a + 0.44, b, m, d, k + 1); }
    else if (t === 2) { losa(a, a + 0.28, c, m, k + 1); losa(a + 0.28, b, c, m, k + 4); losa(a, a + 0.5, m, d, k + 2); losa(a + 0.5, b, m, d, k); }
    else { losa(a, a + 0.26, c, d, k + 5); losa(a + 0.26, b, c, m, k); losa(a + 0.26, b, m, d, k + 3); }
  }
  pano('izq', 1.1, 1.32, 0.85, 1.07, X0 - 0.04, 'liso', 0x2d2924);
  pano('izq', 0, SZ, 4.28, 4.3, X0 - 0.04, 'liso', 0x4a443a);

  // upper side wall with its windows
  caja(X0 - 0.02, X0, 3.4, H, SZ, ZF, 'ladrillo', TAN);
  caja(X0 - 0.05, X0, 5.92, H, 0, ZF, 'liso', CREAM);
  reja('izq', 5.25, 8.25, 4.36, 5.65, X0 - 0.02, 4, true);
  reja('izq', 8.85, 10.35, 4.36, 5.65, X0 - 0.02, 2, true);
  reja('izq', 11.3, 14.5, 4.36, 5.65, X0 - 0.02, 5, true);
  caja(X0 - 0.12, X0, 4.1, H, 10.78, 10.88, 'metal', GREEN);
  caja(X0 - 0.12, X0, 4.1, H, 14.9, 15.0, 'metal', GREEN);

  // side planter
  caja(0.3, X0, 0, 0.6, 0.12, 5.3, 'concreto', 0x9a8b74);
  caja(0.13, 0.3, 0, 0.75, 0.12, 5.3, 'concreto', 0xc4ae90);
  caja(0.6, X0, 0.6, 0.95, 4.6, 5.3, 'concreto', 0xb8a27c);

  // ---------- green restaurant extension ----------
  const R = 0.58, R0 = 5.3;
  caja(R, X0, 0, 3.7, R0, 9.3, 'liso', MINT);
  caja(R, X0, 0, 3.7, 10.4, ZF, 'liso', MINT);
  caja(R, X0, 2.95, 3.7, 9.3, 10.4, 'liso', MINT);
  caja(1.15, X0, 0, 2.95, 9.3, 10.4, 'liso', DARK);
  ventana('izq', 9.36, 10.34, 0.05, 2.9, 1.15, {vidrio: 0x2a2f30, marco: MINTD, nx: 2, ny: 1});
  const naves = [[R0, 9.3], [10.4, ZF]];
  for (const n of naves) {
    const a = n[0], b = n[1];
    caja(R - 0.04, R, 0, 0.65, a, b, 'concreto', 0x8d8c83);
    // vertical boarding
    const nb = Math.round((b - a) / 0.16), bw = (b - a) / nb;
    for (let i = 1; i < nb; i++) pano('izq', a + i * bw - 0.01, a + i * bw + 0.01, 0.65, 1.62, R - 0.012, 'liso', MINTD);
    caja(R - 0.06, R, 1.6, 1.68, a, b, 'liso', MINT);
    ventana('izq', a + 0.14, b - 0.14, 1.68, 2.62, R, {vidrio: 0x23282a, marco: MINT, grosor: 0.06, saliente: 0.05});
    // mesh panel above the awning
    ventana('izq', a + 0.14, b - 0.14, 2.76, 3.56, R, {vidrio: 0x4d6250, marco: MINT, grosor: 0.06, saliente: 0.05, nx: 4, ny: 1});
    // posts
    caja(R - 0.09, R, 0, 3.7, a, a + 0.13, 'liso', MINT);
    caja(R - 0.09, R, 0, 3.7, b - 0.13, b, 'liso', MINT);
    // flap awning
    cuad([R, 2.72, a + 0.1], [R, 2.72, b - 0.1], [0.32, 2.5, b - 0.1], [0.32, 2.5, a + 0.1], 'metal', 0xa9c6a5);
    caja(0.32, 0.35, 2.47, 2.51, a + 0.1, b - 0.1, 'metal', MINTD);
  }
  // neon sign
  aviso('izq', 6.0, 8.7, 2.8, 3.27, R - 0.08, 'MEXICAAN', {fondo: 0x3f5243, tinta: 0xe8604c});
  aviso('izq', 7.0, 7.7, 3.28, 3.52, R - 0.08, 'EL', {fondo: 0x3f5243, tinta: 0xe8604c});

  // painted end wall
  const txt = [['TODOS', 0xb08a35], ['LOS', 0xc23a35], ['TACOS', 0xc23a35], ['TODOS', 0xb08a35], ['LOS DÍAS', 0xc23a35]];
  for (let i = 0; i < 5; i++) {
    const y = 2.72 - i * 0.42;
    aviso('frente', R + 0.05, X0 - 0.06, y, y + 0.38, R0 - 0.02, txt[i][0], {fondo: MINT, tinta: txt[i][1]});
  }
  // gooseneck lamps
  for (const x of [0.72, 1.12]) {
    caja(x - 0.015, x + 0.015, 3.3, 3.33, R0 - 0.35, R0, 'metal', 0xb9d0b5);
    caja(x - 0.015, x + 0.015, 3.2, 3.33, R0 - 0.36, R0 - 0.33, 'metal', 0xb9d0b5);
    caja(x - 0.09, x + 0.09, 3.12, 3.21, R0 - 0.44, R0 - 0.26, 'metal', 0xb9d0b5);
  }

  // corrugated lean-to roof
  const rn = 40, rz = R0 - 0.08, rw = (ZF - rz) / rn;
  for (let i = 0; i < rn; i++) {
    const a = rz + i * rw, b = a + rw / 2, c = a + rw;
    cuad([X0, 4.22, a], [X0, 4.27, b], [0.34, 3.65, b], [0.34, 3.6, a], 'metal', 0x7c8a7b);
    cuad([X0, 4.27, b], [X0, 4.22, c], [0.34, 3.6, c], [0.34, 3.65, b], 'metal', 0x5f6e60);
  }
  cuad([R, 3.7, R0], [X0, 3.7, R0], [X0, 4.23, R0], [R, 3.76, R0], 'liso', MINT);
  cuad([R, 3.7, ZF], [X0, 3.7, ZF], [X0, 4.23, ZF], [R, 3.76, ZF], 'liso', MINT);
  caja(R - 0.02, R + 0.03, 3.68, 3.76, R0, ZF, 'liso', MINT);

  // ---------- back and courtyard ----------
  rejilla(6.6, 9.2, 0.6, 5.8, 2, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.15, a1 - 0.15, y0 + 0.55, y1 - 0.45, ZB, {vidrio: 0x5b686e, marco: GREEN, nx: 2, ny: 2});
  });
  rejilla(9.2, 14.8, 0.6, 5.8, 3, 2, (a0, a1, y0, y1) => {
    ventana('der', a0 + 0.3, a1 - 0.3, y0 + 0.6, y1 - 0.45, XW, {vidrio: 0x5b686e, marco: GREEN, nx: 2, ny: 2});
  });
  rejilla(1.6, 6.3, 3.3, 5.8, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0 + 0.8, y1 - 0.3, ZF, {vidrio: 0x5b686e, marco: GREEN, nx: 3, ny: 2});
  });

  // ---------- eaves and low hipped roof ----------
  const E = 6.33, RG = 6.85, XL = 1.0, ZE = -0.42, ZM = 4.14, XM = 3.75, ZR = 15.15, TEJA = 0x6f6a60;
  caja(XL, X1, H, E, ZE, ZB, 'liso', 0xd4c9b2);
  caja(XL, XW, H, E, ZB, ZR, 'liso', 0xd4c9b2);
  caja(XL, X1, 6.2, 6.38, ZE - 0.07, ZE, 'metal', GREEN);
  caja(XL - 0.07, XL, 6.2, 6.38, ZE - 0.07, ZR, 'metal', GREEN);
  cuad([XL, E, ZE], [X1, E, ZE], [X1, RG, ZM], [XM, RG, ZM], 'concreto', TEJA);
  cuad([XL, E, ZE], [XM, RG, ZM], [XM, RG, ZR], [XL, E, ZR], 'concreto', TEJA);
  cuad([X1, E, ZB], [XW, E, ZB], [XM, RG, ZM], [X1, RG, ZM], 'concreto', TEJA);
  cuad([XW, E, ZB], [XW, E, ZR], [XM, RG, ZR], [XM, RG, ZM], 'concreto', TEJA);
  cuad([XL, E, ZR], [XM, E, ZR], [XW, E, ZR], [XM, RG, ZR], 'liso', CREAM);
  cuad([X1, E, ZE], [X1, E, ZM], [X1, E, ZB], [X1, RG, ZM], 'liso', CREAM);

  // ---------- chimneys, dishes and aerials ----------
  caja(1.75, 2.35, 6.3, 7.25, 1.8, 2.4, 'concreto', 0xa8946f);
  caja(1.7, 2.4, 7.25, 7.42, 1.75, 2.45, 'ladrillo', 0x96593f);
  caja(8.5, 8.85, 6.3, 7.05, 2.6, 2.95, 'concreto', 0xb09a80);
  caja(8.45, 8.9, 7.05, 7.13, 2.55, 3.0, 'ladrillo', 0x96593f);
  caja(8.57, 8.78, 7.13, 7.3, 2.67, 2.88, 'ladrillo', 0x9c6046);

  function plato(x, y, z, r, color){
    const k = r * 0.414;
    cuad([x, y - r, z - k], [x, y - r, z + k], [x, y - k, z + r], [x, y - k, z - r], 'metal', color);
    cuad([x, y - k, z - r], [x, y - k, z + r], [x, y + k, z + r], [x, y + k, z - r], 'metal', color);
    cuad([x, y + k, z - r], [x, y + k, z + r], [x, y + r, z + k], [x, y + r, z - k], 'metal', color);
  }
  caja(1.6, 1.9, 7.3, 7.34, 1.5, 1.54, 'metal', 0x6b6d6e);
  caja(1.86, 1.9, 7.3, 7.34, 1.5, 1.8, 'metal', 0x6b6d6e);
  plato(1.6, 7.45, 1.5, 0.3, 0x5c5f61);
  caja(1.6, 1.9, 7.0, 7.04, 2.7, 2.74, 'metal', 0x6b6d6e);
  caja(1.86, 1.9, 7.0, 7.04, 2.38, 2.74, 'metal', 0x6b6d6e);
  plato(1.6, 7.12, 2.72, 0.26, 0x8b8e8f);

  function antena(x, z, y0, y1){
    caja(x - 0.02, x + 0.02, y0, y1, z - 0.02, z + 0.02, 'metal', 0x55585a);
    caja(x - 0.5, x + 0.5, y1 - 0.12, y1 - 0.09, z - 0.015, z + 0.015, 'metal', 0x6d7072);
    for (let i = 0; i < 6; i++) {
      const a = x - 0.47 + i * 0.185, l = 0.32 - i * 0.03;
      caja(a, a + 0.015, y1 - 0.12, y1 - 0.105, z - l, z + l, 'metal', 0x6d7072);
    }
  }
  antena(2.05, 2.1, 7.4, 8.85);
  antena(8.67, 2.78, 7.28, 8.85);
}
