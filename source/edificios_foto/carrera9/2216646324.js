export const medidas = { ancho: 8, fondo: 20.6, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8, F = 20.6, C = 4;
  const ROJO = 0x6a3a2f, ROJO2 = 0x59302a, PIEDRA = 0xc6b9a6, GRIS = 0x45484e;
  const BEIGE = 0xa8946a, BEIGE2 = 0x8f7d58, NEGRO = 0x2a2725, VID = 0x2b3238, BLANCO = 0xf2f2ee;
  const RET = 0.8;                                  // ground floor recess
  const yg = x => 8.5 - 0.5 * Math.abs(x - C);      // gable line

  // ---------- Massing ----------
  caja(0, W, 0, 2.6, RET, F, 'liso', ROJO);
  caja(0, W, 2.6, 6.3, 0, F, 'liso', ROJO);

  // ---------- Upper stone facade and gable ----------
  pano('frente', 0.18, W - 0.18, 2.85, 6.3, -0.015, 'ladrillo', PIEDRA);
  cuad([0, 6.3, -0.015], [C, 6.3, -0.015], [C, 8.4, -0.015], [0, 6.4, -0.015], 'ladrillo', PIEDRA);
  cuad([C, 6.3, -0.015], [W, 6.3, -0.015], [W, 6.4, -0.015], [C, 8.4, -0.015], 'ladrillo', PIEDRA);

  // back gable
  cuad([0, 6.3, F], [C, 6.3, F], [C, 8.3, F], [0, 6.35, F], 'concreto', 0xa39d94);
  cuad([C, 6.3, F], [W, 6.3, F], [W, 6.35, F], [C, 8.3, F], 'concreto', 0xa39d94);
  pano('fondo', 0, W, 0, 6.3, F, 'concreto', 0xa39d94);

  // ---------- Pitched roof, ridge running to the back ----------
  const TEJA = 0xb9bcbb;
  for (const s of [0, W]) {
    cuad([s, 6.3, 0.25], [s, 6.3, F], [C, 8.3, F], [C, 8.3, 0.25], 'metal', TEJA);
    // translucent sheets
    for (const z of [4, 9, 14]) {
      const a = s + (C - s) * 0.25, b = s + (C - s) * 0.8;
      const h = x => 6.32 + 2 * (1 - Math.abs(x - C) / C);
      cuad([a, h(a), z], [a, h(a), z + 1], [b, h(b), z + 1], [b, h(b), z], 'liso', 0xe0e5e4);
    }
  }
  caja(C - 0.12, C + 0.12, 8.2, 8.34, 0.25, F, 'metal', 0xa4a7a6);

  // ---------- Red-brown coping on the gable ----------
  for (const s of [0, W]) {
    const y0 = yg(s), y1 = yg(C), t = 0.27, zf = -0.14, zb = 0.25;
    cuad([s, y0 - t, zf], [C, y1 - t, zf], [C, y1, zf], [s, y0, zf], 'liso', ROJO);
    cuad([s, y0, zf], [C, y1, zf], [C, y1, zb], [s, y0, zb], 'liso', ROJO2);
    cuad([s, y0 - t, zf], [C, y1 - t, zf], [C, y1 - t, 0], [s, y0 - t, 0], 'liso', ROJO2);
    cuad([s, y0 - t, zb], [C, y1 - t, zb], [C, y1, zb], [s, y0, zb], 'liso', ROJO2);
    cuad([s, y0 - t, zf], [s, y0 - t, zb], [s, y0, zb], [s, y0, zf], 'liso', ROJO);
  }
  // corner trims and lower fascia
  caja(0, 0.18, 2.6, 6.24, -0.08, 0, 'liso', ROJO);
  caja(W - 0.18, W, 2.6, 6.24, -0.08, 0, 'liso', ROJO);
  caja(0, W, 2.6, 2.86, -0.1, 0, 'liso', ROJO2);

  // ---------- Central dark grey band ----------
  const B0 = 2.9, B1 = 5.1, ZB = -0.22;
  const ys = yg(B0) + 0.1, yp = 8.6;
  caja(B0, B1, 2.4, 7.7, ZB, 0.1, 'liso', GRIS);
  for (const s of [B0, B1]) {
    cuad([s, 7.7, ZB], [C, 7.7, ZB], [C, yp, ZB], [s, ys, ZB], 'liso', GRIS);
    cuad([s, 7.7, 0.3], [C, 7.7, 0.3], [C, yp, 0.3], [s, ys, 0.3], 'liso', GRIS);
    cuad([s, ys, ZB], [C, yp, ZB], [C, yp, 0.3], [s, ys, 0.3], 'liso', 0x3b3e43);
    cuad([s, 7.7, ZB], [s, 7.7, 0.3], [s, ys, 0.3], [s, ys, ZB], 'liso', GRIS);
  }

  // Logo: open book and flame
  const zl = ZB - 0.012;
  const q = (a, b, c, d) => cuad([C + a[0], a[1], zl], [C + b[0], b[1], zl], [C + c[0], c[1], zl], [C + d[0], d[1], zl], 'liso', BLANCO);
  q([-0.42, 5.68], [-0.03, 5.68], [-0.03, 5.76], [-0.34, 5.86]);
  q([0.03, 5.68], [0.42, 5.68], [0.34, 5.86], [0.03, 5.76]);
  q([-0.34, 5.86], [-0.03, 5.76], [-0.08, 5.83], [-0.2, 5.87]);
  q([0.34, 5.86], [0.03, 5.76], [0.08, 5.83], [0.2, 5.87]);
  const llama = pts => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      q([a[0], a[2]], [a[1], a[2]], [b[1], b[2]], [b[0], b[2]]);
    }
  };
  llama([[-0.05, -0.02, 5.8], [-0.17, -0.07, 5.9], [-0.23, -0.1, 6.0], [-0.21, -0.05, 6.12], [-0.1, 0.02, 6.25], [0.02, 0.06, 6.37], [0.06, 0.07, 6.46]]);
  llama([[-0.02, 0.01, 5.8], [-0.05, 0.05, 5.92], [-0.06, 0.07, 6.02], [0.0, 0.11, 6.13], [0.09, 0.15, 6.23], [0.14, 0.15, 6.31]]);
  llama([[0.02, 0.05, 5.81], [0.07, 0.16, 5.91], [0.1, 0.21, 6.0], [0.15, 0.21, 6.08], [0.19, 0.2, 6.15]]);

  // Lettering
  aviso('frente', 3.12, 4.88, 5.24, 5.49, zl, 'Iglesia Adventista', { fondo: GRIS, tinta: BLANCO });
  aviso('frente', 3.2, 4.8, 5.0, 5.24, zl, 'del Séptimo Día', { fondo: GRIS, tinta: BLANCO });
  aviso('frente', 3.6, 4.4, 4.8, 4.95, zl, 'PATMOS', { fondo: GRIS, tinta: BLANCO });

  // Spotlights above the logo
  for (const x of [3.95, 4.45]) {
    caja(x, x + 0.05, 6.98, 7.03, ZB - 0.32, ZB, 'metal', 0x1d1e20);
    caja(x - 0.1, x + 0.15, 6.9, 7.05, ZB - 0.42, ZB - 0.3, 'metal', 0x1d1e20);
  }

  // ---------- Upper windows with security bars ----------
  for (const [a, b] of [[0.5, 2.68], [5.32, 7.5]]) {
    ventana('frente', a, b, 4.2, 5.95, -0.015, { vidrio: VID, marco: NEGRO, grosor: 0.07, saliente: 0.07, nx: 3, ny: 1 });
    const n = 12;
    for (let i = 1; i < n; i++) {
      if (i % 4 === 0) continue;
      const x = a + (b - a) * i / n;
      caja(x - 0.011, x + 0.011, 4.24, 5.91, -0.055, -0.015, 'metal', 0x5b5042);
    }
    for (const y of [4.62, 5.5])
      caja(a + 0.05, b - 0.05, y, y + 0.022, -0.06, -0.015, 'metal', 0x5b5042);
  }

  // ---------- Ground floor (recessed) ----------
  const zp = RET - 0.015;
  pano('frente', 0.3, W - 0.3, 0, 2.6, zp, 'ladrillo', PIEDRA);
  pano('frente', 0.3, W - 0.3, 2.47, 2.6, zp - 0.01, 'liso', ROJO2);

  // garage gates: glazed grid above, sheet panels below
  const porton = (a, b, hojas, yv, nx, ny) => {
    caja(a, b, 0, 2.47, RET - 0.06, RET, 'metal', BEIGE);
    const w = (b - a) / hojas;
    for (let i = 0; i < hojas; i++) {
      const x0 = a + i * w, x1 = x0 + w;
      ventana('frente', x0 + 0.04, x1 - 0.04, yv, 2.4, RET - 0.065, { vidrio: 0x343a3b, marco: BEIGE, grosor: 0.045, saliente: 0.04, nx, ny });
      rejilla(x0 + 0.06, x1 - 0.06, 0.1, yv - 0.06, 1, 2, (p0, p1, r0, r1) => {
        caja(p0, p1, r0 + 0.03, r1 - 0.03, RET - 0.085, RET - 0.06, 'metal', BEIGE2);
      });
      if (i > 0) caja(x0 - 0.012, x0 + 0.012, 0.03, 2.45, RET - 0.1, RET - 0.06, 'metal', 0x665a40);
    }
  };
  porton(0.35, 2.75, 2, 0.75, 5, 6);
  porton(4.98, 7.65, 4, 1.25, 3, 3);

  // stainless steel entrance door
  caja(3.32, 4.62, 0, 2.47, RET - 0.05, RET, 'metal', 0x4c4a46);
  for (const [a, b] of [[3.38, 3.96], [3.98, 4.56]]) {
    caja(a, b, 0.04, 2.4, RET - 0.08, RET - 0.05, 'metal', 0x9c978c);
    pano('frente', a + 0.12, b - 0.12, 1.55, 2.1, RET - 0.085, 'metal', 0xbab5a8);
    pano('frente', a + 0.12, b - 0.12, 0.3, 1.0, RET - 0.085, 'metal', 0xaaa598);
  }
  caja(3.87, 3.91, 0.95, 1.5, RET - 0.14, RET - 0.08, 'metal', 0xd2cfc6);
  caja(4.03, 4.07, 0.95, 1.5, RET - 0.14, RET - 0.08, 'metal', 0xd2cfc6);

  // end pillars with slanted brackets carrying the overhang
  for (const [a, b] of [[0, 0.3], [W - 0.3, W]]) {
    caja(a, b, 0, 2.6, 0.5, RET, 'liso', ROJO);
    inclinado(a, b, 2.6, 0.03, 1.95, 0.5, 'liso', ROJO);
    cuad([a, 2.6, 0.03], [b, 2.6, 0.03], [b, 1.95, 0.5], [a, 1.95, 0.5], 'liso', ROJO);
    for (const x of [a, b])
      cuad([x, 2.6, 0.03], [x, 2.6, 0.5], [x, 1.95, 0.5], [x, 2.27, 0.268], 'liso', ROJO);
  }
  // utility meter on the right pillar
  caja(7.74, 7.94, 1.5, 1.85, 0.44, 0.5, 'metal', 0xb9b4a8);

  // ---------- Back facade (inferred) ----------
  ventana('fondo', 0.9, 3.0, 4.1, 5.5, F, { vidrio: VID, marco: NEGRO, nx: 3, saliente: 0 });
  ventana('fondo', 5.0, 7.1, 4.1, 5.5, F, { vidrio: VID, marco: NEGRO, nx: 3, saliente: 0 });
  ventana('fondo', 5.0, 7.1, 1.1, 2.2, F, { vidrio: VID, marco: NEGRO, nx: 3, saliente: 0 });
}
