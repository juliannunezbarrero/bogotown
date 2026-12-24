export const medidas = { ancho: 16.5, fondo: 15.4, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OCRE = 0xc8922f, LAD = 0x96563d, LADC = 0xb08a62, TEJA = 0xa5603f, TEJA2 = 0x874a33;
  const BLANCO = 0xe2dfd6, MADERA = 0x6b3524, VID = 0x46525a, GRIS = 0x8f8b83;
  const W = 16.5, F = 15.4, D = 8, YE = 5.3, YR = 6.9, ZR = 7.7;

  // ---- Main volumes ----
  caja(0, D, 0, YE, 0, F, 'liso', OCRE);            // left wing, flush with the street
  caja(D, W, 0, 2.75, 1.2, F, 'ladrillo', LAD);     // right wing, ground floor
  caja(D, W, 2.75, YE, 1.9, F, 'liso', OCRE);       // right wing, set back behind the balcony
  caja(0, D, 0, 0.6, -0.05, 0, 'ladrillo', LAD);    // plinth

  // ---- Balcony slab, ceiling and posts ----
  caja(D, W, 2.55, 3.0, 0, 1.9, 'liso', OCRE);
  caja(D, W, 5.1, YE, 0, 1.9, 'liso', BLANCO);
  caja(D, W, 4.92, 5.2, -0.12, 0.06, 'liso', BLANCO);
  for (const x of [D + 0.02, 10.8, 13.6, W - 0.18]) {
    caja(x, x + 0.16, 3.0, 5.1, 0.04, 0.2, 'liso', BLANCO);
    caja(x, x + 0.16, 0, 2.55, 0.04, 0.2, 'liso', BLANCO);
  }
  baranda('frente', D + 0.1, W - 0.1, 3.0, 0.1, { alto: 0.95, color: MADERA, cada: 0.16 });
  baranda('der', 0.1, 1.9, 3.0, W - 0.1, { alto: 0.95, color: MADERA, cada: 0.16 });

  // ---- Gabled clay tile roof with corrugated relief ----
  function teja(x0, x1, ya, za, yb, zb) {
    const n = Math.round((x1 - x0) / 0.3), s = (x1 - x0) / n, h = 0.08;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * s, m = a + s / 2, b = a + s;
      cuad([a, ya, za], [m, ya + h, za], [m, yb + h, zb], [a, yb, zb], 'liso', TEJA);
      cuad([m, ya + h, za], [b, ya, za], [b, yb, zb], [m, yb + h, zb], 'liso', TEJA2);
    }
  }
  teja(0, W, YE - 0.06, -0.35, YR, ZR);
  teja(0, W, YE, F, YR, ZR);
  caja(0, W, YR - 0.06, YR + 0.14, ZR - 0.13, ZR + 0.13, 'liso', TEJA2);
  caja(0, D, 5.1, 5.24, -0.3, 0, 'liso', MADERA);
  for (const x of [0.01, W - 0.01]) {
    cuad([x, YE, 0], [x, YR, ZR], [x, YE, F], [x, YE, ZR], 'ladrillo', LAD);
  }

  // ---- Brick attic rising through the roof ----
  caja(9.2, 15.0, 5.2, 7.8, 2.6, 10.2, 'ladrillo', LAD);
  caja(9.05, 15.15, 7.8, 7.95, 2.4, 10.35, 'concreto', GRIS);
  caja(14.6, 15.1, 5.3, 8.15, 2.5, 3.0, 'ladrillo', LAD);
  ventana('frente', 10.1, 12.9, 6.15, 7.5, 2.6, { vidrio: VID, marco: BLANCO, grosor: 0.1, nx: 3, ny: 1 });
  caja(10.0, 13.0, 6.03, 6.13, 2.48, 2.6, 'concreto', BLANCO);
  ventana('fondo', 10.6, 13.2, 6.7, 7.5, 10.2, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('der', 5.6, 7.0, 7.0, 7.6, 15.0, { vidrio: VID, marco: BLANCO, nx: 2 });

  // ---- Pale masonry rooftop room at the rear left ----
  caja(1.0, 6.4, 5.2, 7.75, 9.4, 14.6, 'ladrillo', LADC);
  caja(0.9, 6.5, 7.75, 7.9, 9.3, 14.7, 'concreto', GRIS);
  caja(1.4, 3.2, 7.9, 8.2, 10.2, 12.6, 'ladrillo', LADC);
  ventana('fondo', 2.6, 4.6, 6.2, 7.3, 14.6, { vidrio: VID, marco: BLANCO, nx: 2 });

  // ---- Left wing front ----
  for (const x of [1.0, 4.9]) {
    ventana('frente', x, x + 2.1, 3.65, 4.85, 0, { vidrio: VID, marco: BLANCO, nx: 3 });
    caja(x - 0.1, x + 2.2, 3.5, 3.62, -0.12, 0, 'concreto', BLANCO);
  }
  caja(0, D, 2.7, 2.85, -0.06, 0, 'liso', MADERA);
  ventana('frente', 0.9, 3.0, 1.0, 2.25, 0, { vidrio: VID, marco: BLANCO, nx: 3 });
  caja(0.8, 3.1, 0.87, 0.97, -0.12, 0, 'concreto', BLANCO);
  for (let i = 0; i <= 10; i++) {
    const x = 0.95 + i * 0.2;
    caja(x - 0.012, x + 0.012, 0.97, 2.3, -0.1, -0.075, 'metal', 0x2e2b29);
  }
  caja(0.9, 3.0, 2.28, 2.33, -0.11, 0, 'metal', 0x2e2b29);
  // garage door
  caja(4.4, 7.4, 0, 2.4, -0.07, 0, 'metal', MADERA);
  for (let i = 0; i < 10; i++) {
    caja(4.5 + i * 0.29, 4.54 + i * 0.29, 0.1, 2.3, -0.1, -0.07, 'metal', 0x4e261b);
  }

  // ---- Right wing: ground floor beneath the balcony ----
  ventana('frente', 8.6, 10.5, 0.9, 2.2, 1.2, { vidrio: VID, marco: BLANCO, nx: 2 });
  caja(11.2, 12.2, 0, 2.15, 1.12, 1.2, 'liso', MADERA);
  ventana('frente', 12.3, 12.8, 0.9, 2.15, 1.2, { vidrio: VID, marco: BLANCO });
  ventana('frente', 13.8, 15.9, 0.9, 2.2, 1.2, { vidrio: VID, marco: BLANCO, nx: 3 });

  // ---- Right wing: balcony level ----
  ventana('frente', 8.6, 10.4, 3.7, 4.8, 1.9, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('frente', 11.2, 13.1, 3.02, 4.85, 1.9, { vidrio: VID, marco: MADERA, nx: 2 });
  ventana('frente', 14.0, 15.9, 3.7, 4.8, 1.9, { vidrio: VID, marco: BLANCO, nx: 2 });
  // hanging flowerpots on the front beam
  for (const x of [9.4, 12.2, 15.0]) {
    caja(x - 0.012, x + 0.012, 4.6, 4.95, -0.04, -0.016, 'metal', 0x3a3a38);
    caja(x - 0.14, x + 0.14, 4.38, 4.6, -0.17, 0.11, 'liso', BLANCO);
  }

  // ---- Side walls ----
  ventana('der', 4.2, 5.8, 3.7, 4.8, W, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('der', 9.6, 11.2, 3.7, 4.8, W, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('izq', 6.4, 7.6, 3.8, 4.8, 0, { vidrio: VID, marco: BLANCO, nx: 2 });

  // ---- Back ----
  rejilla(0.6, 15.9, 3.5, 4.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.9, a1 - 0.9, y0 + 0.1, y1 - 0.1, F, { vidrio: VID, marco: BLANCO, nx: 2 });
  });
  ventana('fondo', 1.5, 3.5, 1.0, 2.2, F, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('fondo', 12.2, 14.2, 1.0, 2.2, F, { vidrio: VID, marco: BLANCO, nx: 2 });
  pano('fondo', 6.5, 7.5, 0, 2.15, F + -0.0 , 'liso', MADERA);
}
