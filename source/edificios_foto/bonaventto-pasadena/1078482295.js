export const medidas = { ancho: 9.0, fondo: 23.8, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e4, BEIGE = 0xcdb78f, VERDE = 0x3f6b52, VERDE_OSC = 0x1f4a36;
  const MARCO = 0x1d2b27, VID = 0x5f6f78, GRIS = 0x9a968e, REJA = 0xeeeeea;
  const ZF = 3.5, ZB = 4.3, ZT = 13.2;

  // ---------- main volumes ----------
  caja(0, 9, 0, 0.06, 0, ZB, 'concreto', GRIS);              // front yard slab
  caja(0, 9, 0, 2.8, ZB, ZT, 'liso', BLANCO);                // ground floor
  caja(0, 9, 2.75, 5.95, ZF, ZT, 'liso', BLANCO);            // projecting upper floor
  caja(5.15, 9, 0, 2.9, ZT, 23.8, 'liso', 0xd8d5cd);         // rear wing
  caja(5.15, 9, 2.9, 3.05, ZT, 23.8, 'concreto', 0x8d8a84);
  caja(0, 9, 2.72, 2.84, ZF - 0.03, ZF + 0.1, 'liso', 0xcfcfcc);

  // ---------- roof ----------
  const ZR = 8.4, YR = 6.65;
  inclinado(0, 9, 6.1, 3.65, YR, ZR, 'concreto', 0x8a8780);
  cuad([0, YR, ZR], [9, YR, ZR], [9, 5.95, ZT], [0, 5.95, ZT], 'concreto', 0x8a8780);
  for (const x of [0, 9]) {
    cuad([x, 5.9, 3.65], [x, 6.1, 3.65], [x, YR, ZR], [x, 5.9, ZR], 'liso', BLANCO);
    cuad([x, 5.9, ZR], [x, YR, ZR], [x, 5.95, ZT], [x, 5.9, ZT], 'liso', BLANCO);
    cuad([x, 5.46, 3.1], [x, 6.1, 3.65], [x, 5.9, 3.65], [x, 5.38, 3.5], 'liso', VERDE);
  }
  caja(0, 9, YR - 0.05, YR + 0.05, ZR - 0.12, ZR + 0.12, 'concreto', 0x77746e);
  // sloping green fascia
  caja(0, 9, 5.36, 5.5, 3.08, 3.55, 'liso', VERDE_OSC);
  inclinado(0, 9, 5.5, 3.1, 6.1, 3.6, 'metal', VERDE);
  caja(0, 9, 6.04, 6.15, 3.55, 3.72, 'liso', 0x56836a);
  caja(0, 9, 5.76, 5.8, 3.29, 3.4, 'liso', VERDE_OSC);
  caja(0, 9, 5.8, 5.95, ZT - 0.05, ZT + 0.1, 'liso', 0xb9b7b0);

  // ---------- upper floor windows ----------
  const Y0 = 3.75, Y1 = 5.2;
  const op = { vidrio: VID, marco: MARCO, grosor: 0.07 };
  // left window: barred side lights and a large central pane
  ventana('frente', 0.6, 1.2, Y0, Y1, ZF, { ...op, nx: 2, ny: 5 });
  ventana('frente', 1.2, 3.35, Y0, Y1, ZF, op);
  ventana('frente', 3.35, 3.95, Y0, Y1, ZF, { ...op, nx: 2, ny: 5 });
  // right window
  ventana('frente', 5.2, 5.65, Y0, Y1, ZF, { ...op, nx: 1, ny: 1 });
  ventana('frente', 5.65, 7.8, Y0, Y1, ZF, op);
  ventana('frente', 7.8, 8.4, Y0, Y1, ZF, { ...op, nx: 2, ny: 5 });
  caja(0.52, 4.03, Y0 - 0.09, Y0, ZF - 0.1, ZF + 0.02, 'liso', 0xd2d2ce);
  caja(5.12, 8.48, Y0 - 0.09, Y0, ZF - 0.1, ZF + 0.02, 'liso', 0xd2d2ce);
  // wall lamp
  caja(4.5, 4.62, 3.5, 3.72, ZF - 0.12, ZF + 0.01, 'metal', 0x333333);

  // ---------- recessed ground floor ----------
  ventana('frente', 2.3, 4.0, 0.9, 2.2, ZB, { ...op, nx: 3 });
  caja(0.7, 1.7, 0.06, 2.2, ZB - 0.05, ZB + 0.02, 'liso', 0x5a3b28);
  caja(5.5, 8.5, 0.06, 2.4, ZB - 0.06, ZB + 0.02, 'liso', 0x4b3024);
  for (let i = 0; i <= 10; i++) {
    const x = 5.5 + i * 0.295;
    caja(x, x + 0.05, 0.06, 2.4, ZB - 0.09, ZB - 0.05, 'liso', 0x35211a);
  }
  caja(5.45, 8.55, 2.3, 2.42, ZB - 0.1, ZB, 'liso', 0x35211a);

  // ---------- beige entrance porch ----------
  const F = 0, G = 0.22;
  caja(0, 0.25, 0, 2.62, F, G, 'concreto', BEIGE);
  caja(1.95, 2.4, 0, 2.62, F, G, 'concreto', BEIGE);
  caja(3.8, 4.25, 0, 2.62, F, G, 'concreto', BEIGE);
  caja(2.4, 3.8, 0, 0.7, F, G, 'concreto', BEIGE);
  caja(0.25, 1.95, 2.5, 2.62, F, G, 'concreto', BEIGE);
  caja(2.4, 3.8, 2.48, 2.62, F, G, 'concreto', BEIGE);
  // arch
  const cx = 3.1, r = 0.7, ys = 1.75, N = 14;
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
    const xa = cx + r * Math.cos(t0), xb = cx + r * Math.cos(t1);
    const ya = ys + r * Math.sin(t0), yb = ys + r * Math.sin(t1);
    for (const z of [F, G])
      cuad([xa, ya, z], [xb, yb, z], [xb, 2.5, z], [xa, 2.5, z], 'concreto', BEIGE);
    cuad([xa, ya, F], [xb, yb, F], [xb, yb, G], [xa, ya, G], 'concreto', 0xb9a47e);
  }
  // white sunburst grille in the arch
  const ox = 3.1, oy = 0.7, zb = 0.1;
  for (let i = 1; i < 20; i++) {
    const a = Math.PI * i / 20, dx = Math.cos(a), dy = Math.sin(a);
    let L = 0.1;
    for (let k = 0; k < 60; k++) {
      const x = ox + dx * (L + 0.03), y = oy + dy * (L + 0.03);
      const dentro = y <= ys ? Math.abs(x - cx) < r
        : (x - cx) * (x - cx) + (y - ys) * (y - ys) < r * r;
      if (!dentro) break;
      L += 0.03;
    }
    L += 0.03;
    const w = 0.013, ex = ox + dx * L, ey = oy + dy * L;
    cuad([ox - dy * w, oy + dx * w, zb], [ox + dy * w, oy - dx * w, zb],
         [ex + dy * w, ey - dx * w, zb], [ex - dy * w, ey + dx * w, zb], 'metal', REJA);
  }
  // planting visible through the arch
  caja(2.4, 3.8, 0.05, 0.98, G, 0.6, 'liso', 0x466332);

  // entrance gate: green frame, beige sheet, white rays
  caja(0.25, 1.95, 0.05, 2.5, 0.1, 0.16, 'liso', 0xc6ae84);
  caja(0.25, 0.33, 0, 2.5, 0.02, 0.16, 'metal', VERDE);
  caja(1.87, 1.95, 0, 2.5, 0.02, 0.16, 'metal', VERDE);
  caja(0.25, 1.95, 2.42, 2.5, 0.02, 0.16, 'metal', VERDE);
  caja(0.25, 1.95, 0.05, 0.13, 0.02, 0.16, 'metal', VERDE);
  for (let i = 1; i < 16; i++) {
    const a = Math.PI * i / 16, dx = Math.cos(a), dy = Math.sin(a);
    const L = Math.min(2.29 / dy, 0.77 / Math.max(Math.abs(dx), 0.001));
    const w = 0.012, x0 = 1.1, y0 = 0.13, z = 0.08;
    const ex = x0 + dx * L, ey = y0 + dy * L;
    cuad([x0 - dy * w, y0 + dx * w, z], [x0 + dy * w, y0 - dx * w, z],
         [ex + dy * w, ey - dx * w, z], [ex - dy * w, ey + dx * w, z], 'metal', REJA);
  }
  for (let i = 0; i < 10; i++) {
    const a0 = Math.PI * i / 10, a1 = Math.PI * (i + 1) / 10, R = 0.75, q = 0.71;
    cuad([1.1 + R * Math.cos(a0), 0.13 + R * Math.sin(a0), 0.075],
         [1.1 + R * Math.cos(a1), 0.13 + R * Math.sin(a1), 0.075],
         [1.1 + q * Math.cos(a1), 0.13 + q * Math.sin(a1), 0.075],
         [1.1 + q * Math.cos(a0), 0.13 + q * Math.sin(a0), 0.075], 'metal', REJA);
  }
  ventana('frente', 0.85, 1.3, 1.45, 1.95, 0.1, { vidrio: 0x3c454a, marco: 0xf2f2ee, grosor: 0.08 });

  // porch roof with green edging
  caja(0, 4.3, 2.6, 2.74, 0, ZB, 'liso', 0xc9c2b2);
  caja(0, 4.35, 2.55, 2.7, -0.18, 0.05, 'metal', VERDE_OSC);
  inclinado(0, 4.35, 2.7, -0.18, 2.98, 0.4, 'metal', VERDE);
  cuad([0, 2.98, 0.4], [4.35, 2.98, 0.4], [4.35, 2.74, 0.9], [0, 2.74, 0.9], 'metal', VERDE);
  for (const x of [0, 4.35])
    cuad([x, 2.7, -0.18], [x, 2.98, 0.4], [x, 2.74, 0.9], [x, 2.6, 0.05], 'metal', VERDE);
  caja(4.25, 4.35, 2.55, 2.74, 0, ZF, 'metal', VERDE_OSC);
  caja(0, 0.12, 0, 2.62, G, ZB, 'concreto', BEIGE);

  // ---------- green fence to the right ----------
  caja(4.25, 4.6, 0, 1.0, 0, 0.35, 'concreto', 0x8f8d83);
  caja(4.23, 4.62, 1.0, 1.1, 0, 0.37, 'liso', VERDE_OSC);
  caja(4.6, 9, 0, 0.55, 0.03, 0.22, 'concreto', 0xaaa79f);
  for (const x of [4.6, 6.0, 7.45, 8.92])
    caja(x, x + 0.08, 0.5, 2.25, 0.08, 0.16, 'metal', VERDE_OSC);
  for (const y of [0.62, 1.55, 2.02])
    caja(4.6, 9, y, y + 0.06, 0.09, 0.15, 'metal', VERDE);
  for (let x = 4.74; x < 8.9; x += 0.14)
    caja(x, x + 0.022, 0.55, 2.25, 0.11, 0.132, 'metal', 0x20342b);
  // side boundary wall of the yard
  caja(8.88, 9, 0, 1.6, 0.22, ZB, 'concreto', 0xc4c1b8);

  // ---------- rear ----------
  ventana('fondo', 0.8, 2.6, 3.8, 5.1, ZT, { ...op, nx: 2 });
  ventana('fondo', 3.3, 4.6, 3.8, 5.1, ZT, { ...op, nx: 2 });
  ventana('fondo', 6.0, 8.0, 3.8, 5.1, ZT, { ...op, nx: 3 });
  ventana('fondo', 0.8, 3.2, 0.1, 2.3, ZT, { ...op, nx: 3 });
  for (let i = 0; i < 3; i++)
    ventana('izq', 14.6 + i * 3, 16.2 + i * 3, 0.95, 2.2, 5.15, { ...op, saliente: 0.03, nx: 2 });
}
