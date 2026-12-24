export const medidas = { ancho: 25.1, fondo: 31, alto: 11 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 25.1, X0 = 0.4, X1 = 24.7, ZB = 29.4, ZR = 29.6, ZF = -1.4;
  const BRICK = 0x9a5840, WHITE = 0xe4e6e6, BLUE = 0x2f5288, STEEL = 0x74695a;
  const GREY = 0x9aa7b4, ROOF = 0xa39c8c, DARK = 0x2c3036, GLASS = 0x40566c;
  const h = x => 7.5 + 3.4 * (1 - Math.pow((x - W / 2) / (W / 2), 2));

  // ---------- Main volume: brick base, light panelled upper walls ----------
  caja(X0, X1, 0, 4.3, 0, ZB, 'ladrillo', BRICK);
  caja(X0, X1, 4.3, 7.4, 0, ZB, 'liso', WHITE);
  caja(X0 - 0.08, X1 + 0.08, 0, 0.35, -0.08, ZB + 0.08, 'concreto', 0x8b8880);

  // ---------- Vaulted roof, gable ends and front truss ----------
  const N = 20;
  for (let i = 0; i < N; i++) {
    const a = W * i / N, b = W * (i + 1) / N;
    const ha = h(a), hb = h(b);
    cuad([a, ha, ZF], [b, hb, ZF], [b, hb, ZR], [a, ha, ZR], 'metal', ROOF);
    cuad([a, ha - 0.15, ZF], [b, hb - 0.15, ZF], [b, hb - 0.15, ZR], [a, ha - 0.15, ZR], 'metal', 0x85745c);
    cuad([a, ha - 0.15, ZF], [b, hb - 0.15, ZF], [b, hb, ZF], [a, ha, ZF], 'metal', STEEL);
    cuad([a, ha - 0.15, ZR], [b, hb - 0.15, ZR], [b, hb, ZR], [a, ha, ZR], 'metal', STEEL);
    // gable walls
    const c = Math.max(a, X0), d = Math.min(b, X1);
    cuad([c, 7.4, 0], [d, 7.4, 0], [d, h(d) - 0.13, 0], [c, h(c) - 0.13, 0], 'liso', BLUE);
    cuad([c, 7.4, ZB], [d, 7.4, ZB], [d, h(d) - 0.13, ZB], [c, h(c) - 0.13, ZB], 'liso', WHITE);
    // curved lattice truss under the front overhang
    const z = ZF + 0.1;
    const la = ha - 0.6, lb = hb - 0.6;
    cuad([a, la - 0.08, z], [b, lb - 0.08, z], [b, lb, z], [a, la, z], 'metal', STEEL);
    if (i % 2 === 0) {
      cuad([a, la, z], [a + 0.08, la, z], [b, hb - 0.12, z], [b - 0.08, hb - 0.12, z], 'metal', STEEL);
    } else {
      cuad([a, ha - 0.12, z], [a + 0.08, ha - 0.12, z], [b, lb, z], [b - 0.08, lb, z], 'metal', STEEL);
    }
  }
  // side closures between wall top and roof
  caja(X0, X0 + 0.15, 7.4, h(X0) - 0.13, 0, ZB, 'metal', BLUE);
  caja(X1 - 0.15, X1, 7.4, h(X1) - 0.13, 0, ZB, 'metal', BLUE);
  // gutters
  caja(0.02, 0.4, 7.2, 7.42, 0, ZB, 'metal', 0x6e7276);
  caja(W - 0.4, W - 0.02, 7.2, 7.42, 0, ZB, 'metal', 0x6e7276);
  // brackets that carry the front overhang
  for (const x of [1.5, 5.2, 9, 12.55, 16.1, 19.9, 23.6]) {
    const y = h(x) - 0.2;
    cuad([x, y, ZF + 0.05], [x, y - 0.15, ZF + 0.05], [x, y - 0.65, 0], [x, y, 0], 'metal', STEEL);
  }

  // ---------- Blue glazed band following the arch ----------
  const M = 14, gw = (X1 - X0) / M;
  for (let i = 0; i < M; i++) {
    const a = X0 + gw * i + 0.07, b = X0 + gw * (i + 1) - 0.07;
    const ya = Math.max(7.6, h(a) - 0.4), yb = Math.max(7.6, h(b) - 0.4);
    cuad([a, 7.5, -0.05], [b, 7.5, -0.05], [b, yb, -0.05], [a, ya, -0.05], 'vidrio', 0x34598f);
    if (i > 0) {
      const x = X0 + gw * i;
      caja(x - 0.05, x + 0.05, 7.4, h(x) - 0.35, -0.1, 0, 'metal', WHITE);
    }
  }
  caja(X0, X1, 7.28, 7.46, -0.14, 0, 'metal', WHITE);

  // ---------- Central brick panel and billboard ----------
  caja(6.9, 16.8, 4.3, 6.1, -0.06, 0, 'ladrillo', BRICK);
  caja(6.9, 16.8, 5.9, 9.65, -0.35, 0, 'metal', 0xd9d8cf);
  aviso('frente', 7.1, 11.7, 8.55, 9.4, -0.37, 'ADMISIONES', { fondo: 0xe6e4d8, tinta: 0x4d7468 });
  aviso('frente', 7.1, 11.7, 7.75, 8.45, -0.37, 'ABIERTAS', { fondo: 0x5c8a80, tinta: 0xffffff });
  pano('frente', 7.1, 11.7, 6.1, 7.6, -0.37, 'liso', 0xcbd3cb);
  for (let k = 0; k < 4; k++) {
    pano('frente', 7.4, 11.2 - (k % 2) * 0.7, 7.22 - k * 0.28, 7.32 - k * 0.28, -0.38, 'liso', 0x7c8a86);
  }
  // photograph of students
  pano('frente', 11.8, 16.6, 6.1, 9.45, -0.37, 'liso', 0xb9b69f);
  const shirts = [0x35435c, 0xe9e7e0, 0x6b4038, 0x2e3a4c, 0xdcdad2];
  for (let k = 0; k < 5; k++) {
    const x = 12.0 + k * 0.92, y = 7.6 + (k % 2) * 0.35;
    pano('frente', x, x + 0.75, 6.1, y, -0.38, 'liso', shirts[k]);
    pano('frente', x + 0.18, x + 0.57, y, y + 0.5, -0.38, 'liso', 0xb98a6c);
    pano('frente', x + 0.14, x + 0.61, y + 0.42, y + 0.68, -0.39, 'liso', 0x2d2320);
  }

  // ---------- White panelled bays with diagonal framing ----------
  function bay(a, b) {
    const m = (a + b) / 2;
    pano('frente', a, b, 5.65, 7.25, -0.03, 'liso', GREY);
    cuad([a, 5.65, -0.06], [a + 0.45, 5.65, -0.06], [m + 0.2, 7.25, -0.06], [m - 0.25, 7.25, -0.06], 'liso', 0xf3f4f3);
    cuad([b - 0.45, 5.65, -0.06], [b, 5.65, -0.06], [m + 0.25, 7.25, -0.06], [m - 0.2, 7.25, -0.06], 'liso', 0xf3f4f3);
    caja(a - 0.08, a + 0.08, 4.3, 7.3, -0.12, 0, 'metal', WHITE);
    caja(b - 0.08, b + 0.08, 4.3, 7.3, -0.12, 0, 'metal', WHITE);
    caja(a, b, 5.52, 5.68, -0.12, 0, 'metal', WHITE);
    ventana('frente', a + 0.25, b - 0.25, 4.5, 5.4, 0, { vidrio: GLASS, marco: 0xf0f0ee, nx: 4 });
  }
  bay(0.6, 3.65);
  bay(3.75, 6.75);
  bay(16.95, 20.7);
  bay(20.8, 24.55);
  caja(X0, X1, 4.18, 4.36, -0.13, 0, 'concreto', 0xc9c8c1);

  // ---------- Ground floor: brick piers, windows and entrances ----------
  for (const x of [0.65, 4.7, 8.75, 16.35, 20.4, 24.45]) {
    caja(x - 0.22, x + 0.22, 0, 4.2, -0.18, 0, 'ladrillo', 0x8c4e39);
  }
  for (const a of [1.15, 5.2, 16.85, 20.9]) {
    ventana('frente', a, a + 3.05, 1.45, 3.4, 0, { vidrio: GLASS, marco: 0xe5e4dd, nx: 3, ny: 2 });
    caja(a - 0.08, a + 3.13, 1.3, 1.43, -0.14, 0, 'concreto', 0xbab5aa);
  }
  // central double entrance
  ventana('frente', 10.85, 14.25, 0.36, 3.1, 0, { vidrio: 0x34414c, marco: DARK, nx: 4, ny: 2 });
  caja(10.4, 14.7, 3.2, 3.38, -1.1, 0, 'metal', BLUE);
  // yellow and black safety panels beside the entrance
  for (const a of [9.1, 14.6]) {
    pano('frente', a, a + 1.4, 0.4, 1.5, -0.03, 'liso', 0xe0ae35);
    for (let k = 0; k < 3; k++) {
      const x = a + k * 0.45;
      cuad([x, 0.4, -0.05], [x + 0.2, 0.4, -0.05], [x + 0.5, 1.5, -0.05], [x + 0.3, 1.5, -0.05], 'liso', 0x25262a);
    }
    ventana('frente', a, a + 1.4, 1.75, 3.1, 0, { vidrio: GLASS, marco: 0xe5e4dd, nx: 2 });
  }

  // ---------- Side facades: structural bays ----------
  const B = 6, bz = ZB / B;
  for (let i = 0; i <= B; i++) {
    const z = Math.min(ZB - 0.4, Math.max(0, i * bz - 0.2));
    caja(0.12, X0, 0, 7.2, z, z + 0.4, 'concreto', 0xb9b6ad);
    caja(X1, W - 0.12, 0, 7.2, z, z + 0.4, 'concreto', 0xb9b6ad);
  }
  for (let i = 0; i < B; i++) {
    const a = i * bz + 0.6, b = (i + 1) * bz - 0.6;
    for (const s of [['izq', X0], ['der', X1]]) {
      ventana(s[0], a, b, 5.2, 6.8, s[1], { vidrio: GLASS, marco: BLUE, nx: 4 });
      if (i % 2 === 0) {
        ventana(s[0], a + 0.4, b - 0.4, 1.8, 3.2, s[1], { vidrio: GLASS, marco: 0xe5e4dd, nx: 3 });
      }
    }
  }

  // ---------- Back facade ----------
  rejilla(X0, X1, 4.8, 6.9, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: GLASS, marco: BLUE, nx: 3 });
  }, { margenX: 0.5, margenY: 0.2 });
  pano('fondo', 11.3, 13.8, 0.35, 2.8, ZB + 0.03, 'metal', 0x59636d);
  caja(X0, X1, 4.2, 4.36, ZB, ZB + 0.12, 'concreto', 0xc9c8c1);

  // ---------- Roof seams and ridge ventilators ----------
  for (let k = 1; k < 8; k++) {
    const z = ZF + (ZR - ZF) * k / 8;
    for (let i = 0; i < N; i++) {
      const a = W * i / N, b = W * (i + 1) / N;
      cuad([a, h(a) + 0.02, z], [b, h(b) + 0.02, z], [b, h(b) + 0.02, z + 0.12], [a, h(a) + 0.02, z + 0.12], 'metal', 0x857e70);
    }
  }
}
