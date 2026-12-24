export const medidas = { ancho: 14.3, fondo: 17.9, alto: 12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8a4f3c, BRICK_D = 0x6b3d30, TEJA = [0xa65f48, 0x9a5641, 0xb06a50, 0x8c4f3d, 0xa15a45];
  const AZUL = 0x1d2f7d, TOLDO = 0xb5604f, TOLDO_D = 0x96473a, TEAL = 0x3f9c8c, AMAR = 0xe2b93b;
  const ROJO = 0xa8322b, NEGRO = 0x1b1b1d, CONC = 0x8f8f88, VID = 0x2a3440;
  const X0 = 4.6, X1 = 14.1, ZF = 1.9, ZR = 6.3, ZB = 10.8, YE = 7.4, YR = 11.8;

  // ellipse facing the street
  const disco = (cx, cy, rx, ry, z, color) => {
    const n = 20, p = k => [cx + rx * Math.cos(k * 2 * Math.PI / n), cy + ry * Math.sin(k * 2 * Math.PI / n), z];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], p(k), p(k + 1), p(k + 2), 'liso', color);
  };
  const rombo = (cx, cy, rx, ry, z, color) =>
    cuad([cx - rx, cy, z], [cx, cy - ry, z], [cx + rx, cy, z], [cx, cy + ry, z], 'liso', color);

  // ---------- main volumes ----------
  caja(X0, X1, 0, YE, ZF, ZB, 'ladrillo', BRICK);
  caja(0.25, X0, 0, 4.5, ZF, 14.6, 'concreto', 0x8c8b84);
  caja(X0, 9.8, 0, 3.7, ZB, 17.4, 'concreto', 0xa09a8e);
  caja(9.8, X1, 0, 3.7, ZB, 13.9, 'concreto', 0xa09a8e);
  caja(X0, 9.8, 3.7, 3.95, 17.2, 17.4, 'concreto', CONC);
  caja(9.8, X1, 3.7, 3.95, 13.7, 13.9, 'concreto', CONC);

  // ---------- gable walls ----------
  for (const x of [X0, X1]) {
    cuad([x, YE, ZR], [x, YE, ZF], [x, YR, ZR], [x, YE, ZB], 'ladrillo', BRICK);
  }

  // ---------- main roof ----------
  inclinado(X0, X1, YE, ZF, YR, ZR, 'liso', 0x7d4636);
  const nc = 31, nf = 15, wx = (X1 - X0) / nc;
  for (let j = 0; j < nf; j++) {
    const za = 1.7 + (ZR - 1.7) * j / nf, zb = 1.7 + (ZR - 1.7) * (j + 1) / nf;
    const ya = za + 5.5 + 0.09, yb = zb + 5.5 + 0.03;
    for (let i = 0; i < nc; i++) {
      const a = X0 + i * wx, m = a + wx / 2, b = a + wx;
      const c = TEJA[(i * 7 + j * 3 + ((i * j) % 4)) % 5];
      cuad([a, ya, za], [m, ya + 0.08, za], [m, yb + 0.08, zb], [a, yb, zb], 'liso', c);
      cuad([m, ya + 0.08, za], [b, ya, za], [b, yb, zb], [m, yb + 0.08, zb], 'liso', c);
    }
  }
  const sB = (YR - YE) / (ZB - ZR);
  for (let j = 0; j < 12; j++) {
    const za = ZR + (ZB + 0.2 - ZR) * j / 12, zb = ZR + (ZB + 0.2 - ZR) * (j + 1) / 12;
    cuad([X0, YR + 0.03 - (za - ZR) * sB, za], [X1, YR + 0.03 - (za - ZR) * sB, za],
      [X1, YR + 0.09 - (zb - ZR) * sB, zb], [X0, YR + 0.09 - (zb - ZR) * sB, zb], 'liso', TEJA[j % 5]);
  }
  caja(X0, X1, YR - 0.05, YR + 0.16, ZR - 0.12, ZR + 0.12, 'liso', 0x8c4f3d);

  // raised gable edges
  for (const [xa, xb] of [[X0 - 0.06, X0 + 0.2], [X1 - 0.2, X1 + 0.06]]) {
    for (const [z0, y0, z1, y1] of [[1.7, 7.2, ZR, YR], [ZB + 0.2, YE - 0.2, ZR, YR]]) {
      const h = 0.18;
      cuad([xa, y0 + h, z0], [xb, y0 + h, z0], [xb, y1 + h, z1], [xa, y1 + h, z1], 'liso', 0x8d7768);
      cuad([xa, y0 - 0.1, z0], [xa, y0 + h, z0], [xa, y1 + h, z1], [xa, y1 - 0.1, z1], 'ladrillo', BRICK_D);
      cuad([xb, y0 - 0.1, z0], [xb, y0 + h, z0], [xb, y1 + h, z1], [xb, y1 - 0.1, z1], 'ladrillo', BRICK_D);
      cuad([xa, y0 - 0.1, z0], [xb, y0 - 0.1, z0], [xb, y0 + h, z0], [xa, y0 + h, z0], 'ladrillo', BRICK_D);
    }
  }
  // eaves, gutter and downpipe
  caja(X0, X1, 7.12, 7.26, 1.68, ZF, 'metal', 0x3b2d29);
  caja(X0, X1, 6.98, 7.12, 1.84, ZF, 'ladrillo', BRICK_D);
  caja(4.68, 4.77, 4.2, 7.15, 1.79, ZF, 'metal', 0x2c2827);

  // ---------- dormer ----------
  caja(8.7, 10.3, 9.1, 10.3, 3.7, 4.95, 'liso', 0x6e4536);
  ventana('frente', 8.8, 10.2, 9.28, 10.22, 3.7, {vidrio: 0x46525a, marco: 0x2a2827, nx: 4, ny: 3});
  const DT = 0x96533f, xm = 9.5;
  cuad([8.52, 10.22, 3.48], [xm, 10.85, 4.15], [xm, 10.85, 5.4], [8.52, 10.22, 4.8], 'liso', DT);
  cuad([10.48, 10.22, 3.48], [xm, 10.85, 4.15], [xm, 10.85, 5.4], [10.48, 10.22, 4.8], 'liso', DT);
  cuad([xm, 10.22, 3.48], [10.48, 10.22, 3.48], [xm, 10.85, 4.15], [8.52, 10.22, 3.48], 'liso', 0xa65f48);
  cuad([8.52, 10.22, 3.48], [10.48, 10.22, 3.48], [10.48, 10.22, 4.8], [8.52, 10.22, 4.8], 'liso', 0x5a382d);

  // ---------- side gable window with white shutter ----------
  ventana('izq', 6.2, 7.2, 7.7, 8.85, X0, {vidrio: VID, marco: 0xd8d5cc, nx: 2, ny: 3});
  caja(X0 - 0.09, X0, 7.7, 8.85, 7.22, 7.72, 'liso', 0xd8d5cc);

  // ---------- upper facade banner ----------
  const zb = 1.78;
  caja(6.2, 12.5, 4.15, 7.05, zb, ZF, 'liso', 0xd99b6c);
  pano('frente', 6.2, 12.5, 6.05, 7.05, zb - 0.01, 'liso', 0x9c4a3e);
  pano('frente', 6.2, 12.5, 6.86, 7.05, zb - 0.02, 'liso', TEAL);
  for (let i = 0; i < 9; i++) {
    const a = 6.3 + i * 0.69;
    pano('frente', a, a + 0.2, 6.08, 6.84, zb - 0.02, 'liso', TEAL);
    pano('frente', a + 0.28, a + 0.6, 6.16, 6.74, zb - 0.02, 'liso', 0xd9a35a);
    pano('frente', a + 0.33, a + 0.55, 6.22, 6.68, zb - 0.03, 'liso', ROJO);
  }
  disco(6.8, 5.25, 0.55, 0.62, zb - 0.02, 0x7a3428);
  disco(6.75, 5.3, 0.36, 0.4, zb - 0.03, 0xb35a3c);
  disco(9.4, 6.25, 0.95, 0.78, zb - 0.045, 0xe0b659);
  disco(9.4, 6.22, 0.76, 0.6, zb - 0.06, 0x24382a);
  caja(9.1, 9.7, 6.5, 6.8, zb - 0.09, zb - 0.02, 'liso', ROJO);
  aviso('frente', 8.8, 10.0, 5.98, 6.44, zb - 0.08, 'VIEJO Cafetal', {fondo: 0x24382a, tinta: 0xf0dc8a});
  aviso('frente', 7.5, 12.4, 5.0, 5.42, zb - 0.03, 'PROXIMAMENTE REAPERTURA', {fondo: 0xd99b6c, tinta: 0xc23a4a});
  aviso('frente', 7.5, 12.4, 4.6, 4.98, zb - 0.03, 'FRIJOLADA - TIPICOS - ASADOS', {fondo: 0xd99b6c, tinta: 0x2a201c});
  aviso('frente', 6.3, 12.4, 4.18, 4.55, zb - 0.03, 'Domicilios: 310 765 1846', {fondo: 0xc4493f, tinta: 0xf5ead8});

  // ---------- extraction duct ----------
  caja(12.95, 13.2, 3.7, 8.5, 1.55, 1.9, 'metal', 0xa3a5a3);
  caja(12.85, 13.3, 8.4, 8.95, 1.45, 2.0, 'metal', 0x8b8d8a);
  caja(12.93, 13.22, 8.95, 9.1, 1.53, 1.92, 'metal', 0x737572);
  for (const y of [4.9, 6.2]) caja(12.88, 13.27, y, y + 0.08, 1.5, 1.9, 'metal', 0x6d6f6d);

  // ---------- left terrace: parapet and pergola ----------
  caja(0.25, X0, 4.5, 5.6, ZF, 2.08, 'concreto', 0x85857d);
  caja(0.25, 0.43, 4.5, 5.6, 2.08, 14.6, 'concreto', 0x85857d);
  caja(0.43, X0, 4.5, 5.6, 14.42, 14.6, 'concreto', 0x85857d);
  caja(0.22, X0, 5.6, 5.68, 1.86, 2.12, 'concreto', 0x6f706a);
  const pz = 1.4;
  for (let i = 0; i < 6; i++) {
    const z = 2.0 + i * pz;
    caja(0.3, 0.38, 5.5, 6.15, z, z + 0.08, 'metal', 0xb9bcb9);
    caja(2.4, 2.48, 4.5, 6.58, z, z + 0.08, 'metal', 0xb9bcb9);
    cuad([0.27, 6.02, z], [X0, 6.92, z], [X0, 7.05, z], [0.27, 6.15, z], 'metal', 0xc3c6c2);
    if (i < 5) {
      for (let k = 0; k < 4; k++) {
        const w = (X0 - 0.27) / 4, a = 0.27 + k * w, b = a + w;
        const ya = 6.15 + k * 0.225, yb = ya + 0.225;
        cuad([a, ya, z], [b, yb, z], [b, yb, z + pz], [a, ya, z + pz], 'liso', (i + k) % 2 ? 0xc2c5bd : 0xb2b6af);
      }
    }
  }
  for (let k = 0; k < 4; k++) {
    const x = 0.27 + k * 1.08, y = 6.05 + k * 0.225;
    caja(x, x + 0.06, y, y + 0.12, 2.0, 9.08, 'metal', 0xb0b3b0);
  }
  // access from the house to the terrace
  ventana('izq', 3.4, 4.5, 4.55, 6.3, X0, {vidrio: VID, marco: 0x4a3028, nx: 2, ny: 3});
  // small blue round sign next to the brick corner
  caja(3.3, 3.5, 4.7, 5.1, 1.78, 1.9, 'metal', NEGRO);
  disco(3.4, 4.95, 0.42, 0.55, 1.77, 0x1f3f8f);
  disco(3.4, 4.95, 0.3, 0.4, 1.75, 0x16285c);

  // ---------- awnings ----------
  const toldo = (a, b, yA, zA, yB, zB, col, colD, val) => {
    inclinado(a, b, yB, zB, yA, zA, 'liso', col);
    cuad([a, yB - 0.05, zB + 0.02], [b, yB - 0.05, zB + 0.02], [b, yA - 0.05, zA], [a, yA - 0.05, zA], 'liso', colD);
    pano('frente', a, b, yB - val, yB, zB, 'liso', colD);
    for (const x of [a, b]) cuad([x, yB - val, zB], [x, yB, zB], [x, yA, zA], [x, yA - val, zA], 'liso', colD);
  };
  toldo(0.25, 2.95, 4.4, ZF, 3.4, 0.5, TOLDO, TOLDO_D, 0.24);
  toldo(5.7, 9.7, 3.95, ZF, 3.3, 0.45, TOLDO, TOLDO_D, 0.22);
  toldo(9.7, X1, 4.0, ZF, 3.42, 0.5, 0x8b877b, 0x5b584f, 0.1);
  for (let i = 0; i < 16; i++) {
    const x = 9.75 + i * 0.272;
    cuad([x, 3.44, 0.5], [x + 0.08, 3.44, 0.5], [x + 0.08, 4.02, ZF], [x, 4.02, ZF], 'liso', 0x6f6c62);
  }

  // ---------- blue grilles ----------
  const reja = (a, b, z, h, color, paso) => {
    const n = Math.round((b - a) / paso);
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.04) * i / n;
      caja(x, x + 0.04, 0, h, z, z + 0.04, 'metal', color);
    }
    for (const y of [0.12, 1.25, 2.45, h - 0.08]) caja(a, b, y, y + 0.07, z - 0.01, z + 0.05, 'metal', color);
  };
  // left premises
  caja(0.25, 2.85, 0, 0.35, 1.7, ZF, 'liso', 0x1a2550);
  pano('frente', 0.25, 2.85, 0.35, 3.6, 1.88, 'liso', 0x1c2446);
  ventana('frente', 0.35, 1.5, 0.45, 2.7, 1.87, {vidrio: VID, marco: AZUL, nx: 3, ny: 2});
  ventana('frente', 1.65, 2.75, 0.1, 2.7, 1.87, {vidrio: VID, marco: AZUL, nx: 2, ny: 3});
  reja(0.27, 2.85, 1.35, 3.6, AZUL, 0.16);
  caja(1.45, 1.55, 0, 3.6, 1.32, 1.42, 'metal', AZUL);
  disco(0.98, 1.05, 0.62, 0.48, 1.31, 0x2a55a8);
  disco(0.98, 1.05, 0.52, 0.38, 1.295, 0x14204a);
  aviso('frente', 0.6, 1.36, 0.88, 1.22, 1.28, 'Viejo Cafetal', {fondo: 0x14204a, tinta: 0xe2a13b});
  // central premises
  caja(5.75, 9.7, 0, 0.35, 1.7, ZF, 'liso', 0x1a2550);
  pano('frente', 5.75, 9.7, 0.35, 3.6, 1.88, 'liso', 0x1c2446);
  rejilla(5.8, 9.65, 0.42, 2.85, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.87, {vidrio: VID, marco: AZUL, nx: 2, ny: 3});
  }, {margenX: 0.08, margenY: 0.03});
  reja(5.75, 9.7, 1.0, 3.42, AZUL, 0.165);
  for (const x of [7.6, 9.6]) caja(x, x + 0.1, 0, 3.42, 0.97, 1.08, 'metal', AZUL);

  // ---------- painted portal ----------
  for (const a of [2.85, 4.88]) {
    const b = a + 0.87, m = a + 0.435;
    caja(a, b, 0, 4.2, 0.9, ZF, 'liso', TEAL);
    caja(a - 0.03, b + 0.03, 0, 0.18, 0.86, ZF, 'liso', 0x2e7468);
    rombo(m, 0.88, 0.22, 0.52, 0.885, AMAR);
    caja(a - 0.03, b + 0.03, 1.6, 1.72, 0.85, 0.95, 'liso', ROJO);
    caja(a - 0.03, b + 0.03, 1.72, 1.82, 0.85, 0.95, 'liso', 0x24221f);
    pano('frente', a + 0.04, b - 0.04, 1.9, 3.1, 0.885, 'liso', AMAR);
    pano('frente', a + 0.18, b - 0.18, 2.02, 2.98, 0.875, 'liso', ROJO);
    pano('frente', a + 0.27, m - 0.03, 2.12, 2.88, 0.865, 'liso', 0xd99a35);
    pano('frente', m + 0.03, b - 0.27, 2.12, 2.88, 0.865, 'liso', 0xd99a35);
    caja(a - 0.03, b + 0.03, 3.15, 3.27, 0.85, 0.95, 'liso', ROJO);
    caja(a - 0.03, b + 0.03, 3.27, 3.36, 0.85, 0.95, 'liso', 0x24221f);
    rombo(m, 3.76, 0.26, 0.3, 0.885, AMAR);
  }
  caja(3.72, 4.88, 3.2, 4.2, 0.95, ZF, 'liso', TEAL);
  caja(2.8, 5.8, 4.2, 4.3, 0.85, ZF, 'liso', 0x2e7468);
  pano('frente', 3.72, 4.88, 0, 3.2, 1.87, 'liso', 0x181513);
  ventana('frente', 3.85, 4.75, 0.05, 2.5, 1.86, {vidrio: 0x1c2226, marco: 0x2b211c, nx: 2, ny: 3});

  // round hanging sign
  caja(4.05, 4.75, 3.35, 4.1, 0.62, 0.96, 'metal', 0x2a2724);
  disco(4.4, 3.72, 1.02, 1.02, 0.61, 0xd8b04a);
  disco(4.4, 3.72, 0.95, 0.95, 0.595, 0xe6c45e);
  disco(4.4, 3.66, 0.74, 0.7, 0.58, 0x1f3526);
  cuad([3.8, 4.2, 0.565], [3.9, 4.28, 0.565], [4.45, 3.75, 0.565], [4.37, 3.67, 0.565], 'liso', 0xd8b04a);
  caja(4.3, 4.85, 3.95, 4.2, 0.55, 0.6, 'liso', ROJO);
  aviso('frente', 3.78, 5.02, 3.4, 3.82, 0.55, 'VIEJO Cafetal', {fondo: 0x1f3526, tinta: 0xf0dc8a});
  aviso('frente', 4.0, 4.8, 4.42, 4.58, 0.58, 'RESTAURANTE', {fondo: 0xe6c45e, tinta: 0x2a2520});

  // ---------- Mercado Mexico ----------
  const zm = 1.25, VERDE = 0x2c3a2b;
  caja(9.75, X1, 0, 3.4, zm, ZF, 'liso', 0xa87b2c);
  caja(9.75, X1, 0, 0.18, zm - 0.08, zm, 'concreto', 0x6c675d);
  ventana('frente', 9.95, 11.1, 0.35, 2.75, zm, {vidrio: 0x3a4438, marco: VERDE, nx: 3, ny: 4});
  ventana('frente', 11.2, 12.45, 0.18, 2.75, zm, {vidrio: 0x3a4240, marco: NEGRO, nx: 2, ny: 3});
  ventana('frente', 12.6, 13.85, 0.35, 2.75, zm, {vidrio: 0x44382c, marco: VERDE, nx: 3, ny: 2});
  for (const x of [9.75, 11.1, 12.47, 13.95]) caja(x, x + 0.12, 0, 3.42, 0.9, zm, 'metal', VERDE);
  for (let i = 1; i < 26; i++) {
    const x = 9.85 + i * 0.16;
    pano('frente', x, x + 0.022, 0.1, 2.85, 0.96, 'metal', NEGRO);
  }
  for (const y of [0.1, 1.0, 2.0, 2.8]) caja(9.8, 14.05, y, y + 0.05, 0.94, 1.0, 'metal', NEGRO);
  caja(9.95, 13.95, 2.86, 3.34, 0.62, 0.95, 'liso', NEGRO);
  pano('frente', 9.98, 13.92, 2.89, 3.31, 0.61, 'liso', 0xd9d9d4);
  aviso('frente', 10.02, 13.88, 2.92, 3.28, 0.6, 'MERCADO MEXICO', {fondo: 0x17181a, tinta: 0xf4f4f0});

  // ---------- rear elevations (inferred) ----------
  rejilla(5.0, 13.7, 4.6, 6.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: 0xd0ccc2, nx: 2, ny: 2});
  }, {margenX: 0.45, margenY: 0.2});
  ventana('fondo', 5.2, 6.8, 1.1, 2.6, 17.4, {vidrio: VID, marco: 0xd0ccc2, nx: 2});
  ventana('fondo', 7.6, 8.6, 0.05, 2.3, 17.4, {vidrio: VID, marco: 0x4a3a30, ny: 2});
  ventana('fondo', 10.8, 12.8, 1.1, 2.6, 13.9, {vidrio: VID, marco: 0xd0ccc2, nx: 3});
  ventana('fondo', 1.2, 3.0, 1.1, 2.6, 14.6, {vidrio: VID, marco: 0xd0ccc2, nx: 2});
}
