export const medidas = { ancho: 23.9, fondo: 7.0, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 23.9, B = 6.9, X = 14.4;
  const BLANCO = 0xc9c8c3, GRIS = 0x555a63, LADR = 0x8d5a44, NEGRO = 0x2b2b2d;
  const PARDO = 0x3f2d2b, CREMA = 0xdedbd0, VID = 0x56636a, CONC = 0x8f8d87;

  // ---------- Left volume: tall warehouse wall with gate ----------
  caja(0, X, 0, 6.2, 0, B, 'concreto', BLANCO);
  // grey painted wall with brick and concrete pier above
  caja(0, 4.7, 0, 3.9, -0.05, 0, 'liso', GRIS);
  caja(0, 2.6, 3.9, 6.2, -0.04, 0, 'ladrillo', LADR);
  caja(2.6, 4.7, 3.9, 6.2, -0.04, 0, 'concreto', 0xaaa8a1);
  // electricity meter box
  caja(3.3, 4.1, 1.35, 2.25, -0.13, -0.05, 'metal', 0xa3a7a8);
  pano('frente', 3.45, 3.95, 1.75, 2.1, -0.14, 'liso', 0x5d6467);

  // full-height metal gate
  caja(4.8, 9.5, 0.05, 6.0, -0.06, 0, 'metal', 0x393a3c);
  caja(4.7, 4.84, 0, 6.1, -0.12, 0, 'metal', 0x4b4a48);
  caja(9.46, 9.6, 0, 6.1, -0.12, 0, 'metal', 0x4b4a48);
  caja(4.7, 9.6, 6.0, 6.12, -0.12, 0, 'metal', 0x4b4a48);
  caja(4.84, 9.46, 3.85, 3.97, -0.11, -0.05, 'metal', 0x242527);
  for (let i = 1; i < 4; i++) {
    const x = 4.8 + i * 4.7 / 4;
    caja(x - 0.03, x + 0.03, 0.05, 6.0, -0.09, -0.05, 'metal', 0x2a2b2d);
  }

  // line graffiti on the gate
  const trazo = (pts, z, g, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * g / 2, ny = dx / l * g / 2;
      cuad([a[0] + nx, a[1] + ny, z], [b[0] + nx, b[1] + ny, z],
           [b[0] - nx, b[1] - ny, z], [a[0] - nx, a[1] - ny, z], 'liso', color);
    }
  };
  const TIZA = 0xb9b7a4;
  trazo([[5.2, 0.5], [5.1, 1.6], [5.4, 2.6], [6.1, 2.8], [6.4, 2.2], [5.9, 1.6], [6.5, 0.5], [6.0, 0.4], [5.6, 1.2], [5.6, 0.5], [5.2, 0.5]], -0.1, 0.06, TIZA);
  trazo([[6.7, 0.7], [6.6, 1.9], [7.0, 2.7], [7.7, 2.6], [7.9, 1.6], [7.6, 0.6], [7.0, 0.4], [6.7, 0.7]], -0.1, 0.06, TIZA);
  trazo([[7.0, 1.0], [7.0, 1.9], [7.4, 2.2], [7.5, 1.2], [7.0, 1.0]], -0.1, 0.05, TIZA);
  trazo([[8.1, 0.5], [8.2, 2.6], [8.9, 2.8], [9.2, 2.1], [8.6, 1.7], [9.2, 1.1], [8.8, 0.4], [8.1, 0.5]], -0.1, 0.06, TIZA);

  // whiter painted lower wall and black block graffiti
  pano('frente', 9.65, X, 0.25, 3.7, -0.015, 'liso', 0xdad9d5);
  pano('frente', 9.65, X, 0, 0.25, -0.02, 'liso', 0x77756f);
  const mancha = (x, y, w, h) => {
    const c = Math.min(w, h) * 0.25, z = -0.03;
    cuad([x, y + c, z], [x + w, y + c, z], [x + w, y + h - c, z], [x, y + h - c, z], 'liso', 0x29292d);
    cuad([x + c, y, z], [x + w - c, y, z], [x + w, y + c, z], [x, y + c, z], 'liso', 0x29292d);
    cuad([x, y + h - c, z], [x + w, y + h - c, z], [x + w - c, y + h, z], [x + c, y + h, z], 'liso', 0x29292d);
    pano('frente', x + w * 0.42, x + w * 0.58, y + h * 0.42, y + h * 0.62, -0.04, 'liso', 0xb9b9b8);
  };
  mancha(10.2, 1.85, 0.95, 1.15);
  mancha(11.05, 1.95, 0.9, 1.15);
  mancha(11.85, 1.85, 0.9, 1.1);
  mancha(10.3, 0.65, 0.95, 1.15);
  mancha(11.2, 0.6, 0.95, 1.2);
  mancha(12.1, 0.6, 0.9, 1.1);
  mancha(12.9, 0.7, 0.7, 0.8);
  // wall coping
  caja(0, X, 6.2, 6.3, -0.08, 0.25, 'concreto', 0x8a8780);

  // ---------- Glazed level above the wall ----------
  caja(1.2, X, 6.2, 7.75, 0.4, 6.6, 'concreto', CONC);
  rejilla(1.3, X, 6.35, 7.65, 8, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.4, { vidrio: VID, marco: 0x3c4042, grosor: 0.05, nx: 2, ny: 1 });
  }, { margenX: 0.03, margenY: 0 });
  caja(1.0, X, 7.75, 7.87, 0.15, 6.8, 'metal', 0xb5b6b3);

  // ---------- Open roof terrace with pale fascia ----------
  caja(5.2, X, 7.87, 8.8, 3.2, 6.5, 'ladrillo', 0x76594b);
  for (let i = 0; i < 6; i++) {
    const x = 4.7 + i * 1.92;
    caja(x, x + 0.1, 7.87, 8.8, 0.5, 0.6, 'metal', 0x55524e);
  }
  baranda('frente', 4.7, X, 7.87, 0.55, { alto: 0.5, color: 0x6a6660, cada: 0.6 });
  ventana('frente', 6.2, 8.4, 8.0, 8.65, 3.2, { vidrio: 0x39434a, marco: 0x6a665f, nx: 2 });
  ventana('frente', 9.6, 12.4, 8.0, 8.65, 3.2, { vidrio: 0x39434a, marco: 0x6a665f, nx: 3 });
  caja(4.3, 14.7, 8.8, 9.15, 0.1, 6.75, 'metal', 0xcfcec6);
  for (let i = 1; i < 18; i++) {
    const x = 4.3 + i * 10.4 / 18;
    caja(x - 0.02, x + 0.02, 8.8, 9.15, 0.07, 0.1, 'metal', 0xa5a49d);
  }

  // ---------- Right volume: dark brown house ----------
  caja(X, W, 0, 5.7, 0, B, 'liso', PARDO);
  // pale strip next to the white wall
  caja(X, 14.95, 2.9, 5.7, -0.04, 0, 'concreto', 0xb5b3ad);
  // slab bands, plinth, tile joints
  caja(14.95, W, 2.8, 3.0, -0.12, 0, 'liso', 0x2c2020);
  caja(X, W, 5.55, 5.75, -0.15, 0, 'liso', 0x2c2020);
  caja(X, W, 0, 0.2, -0.05, 0, 'concreto', 0x5c5753);
  for (let i = 1; i < 6; i++) {
    pano('frente', 14.95, W, 3.0 + i * 0.42, 3.02 + i * 0.42, -0.01, 'liso', 0x57413d);
  }

  // ground floor: entrance, window and wide panelled doors
  const puerta = (a0, a1, n) => {
    caja(a0 - 0.08, a1 + 0.08, 0.02, 2.6, -0.06, 0, 'metal', 0xc3c0b5);
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const x = a0 + i * w;
      caja(x + 0.03, x + w - 0.03, 0.08, 1.15, -0.1, -0.05, 'metal', CREMA);
      pano('frente', x + 0.15, x + w - 0.15, 0.25, 1.0, -0.11, 'metal', 0xc9c6bb);
      ventana('frente', x + 0.03, x + w - 0.03, 1.15, 2.5, -0.06, { vidrio: 0x3b454a, marco: CREMA, grosor: 0.08, saliente: 0.05, nx: 2, ny: 3 });
    }
  };
  puerta(15.0, 16.1, 1);
  ventana('frente', 16.7, 18.5, 1.0, 2.5, 0, { vidrio: 0x3b454a, marco: CREMA, grosor: 0.08, nx: 4, ny: 3 });
  caja(16.6, 18.6, 0.9, 1.0, -0.12, 0, 'concreto', 0x8c857d);
  puerta(19.3, 23.3, 4);

  // upper floor: large pale window
  ventana('frente', 15.5, 18.4, 3.4, 5.25, 0, { vidrio: 0x56616a, marco: CREMA, grosor: 0.11, saliente: 0.09, nx: 3, ny: 1 });
  caja(15.4, 18.5, 3.28, 3.4, -0.16, 0, 'liso', CREMA);

  // balcony
  caja(19.2, 23.6, 2.86, 3.04, -0.8, 0, 'concreto', 0xa9a59c);
  baranda('frente', 19.25, 23.55, 3.04, -0.74, { alto: 0.95, color: CREMA, cada: 0.17 });
  baranda('izq', -0.74, 0, 3.04, 19.27, { alto: 0.95, color: CREMA, cada: 0.17 });
  baranda('der', -0.74, 0, 3.04, 23.53, { alto: 0.95, color: CREMA, cada: 0.17 });
  ventana('frente', 19.8, 21.0, 3.06, 5.2, 0, { vidrio: 0x2f363a, marco: 0x6b5145, nx: 2, ny: 1 });
  ventana('frente', 21.4, 23.1, 3.7, 5.2, 0, { vidrio: 0x3a4449, marco: CREMA, nx: 2, ny: 1 });

  // ---------- Covered top terrace with sloping dark roof ----------
  const yT = x => 8.05 - (x - X) * (1.05 / (W - X));
  caja(X, W, 5.7, 6.95, 1.5, B, 'liso', 0x393232);
  cuad([X, 6.95, 1.5], [W, 6.95, 1.5], [W, yT(W), 1.5], [X, yT(X), 1.5], 'liso', 0x393232);
  cuad([X, 6.95, B], [W, 6.95, B], [W, yT(W), B], [X, yT(X), B], 'liso', 0x4a4240);
  caja(X, 14.55, 5.7, 7.95, 0, B, 'concreto', 0x7d7972);
  caja(23.75, W, 5.7, 6.95, 0, B, 'liso', 0x393232);
  cuad([X, yT(X), -0.6], [W, yT(W), -0.6], [W, yT(W), B], [X, yT(X), B], 'metal', 0x35302f);
  cuad([X, yT(X) - 0.4, -0.6], [W, yT(W) - 0.4, -0.6], [W, yT(W), -0.6], [X, yT(X), -0.6], 'metal', NEGRO);
  cuad([X, yT(X) - 0.4, -0.6], [X, yT(X) - 0.4, 0], [X, yT(X), 0], [X, yT(X), -0.6], 'metal', NEGRO);
  cuad([W, yT(W) - 0.4, -0.6], [W, yT(W) - 0.4, 0], [W, yT(W), 0], [W, yT(W), -0.6], 'metal', NEGRO);
  for (let i = 0; i < 5; i++) {
    const x = 14.6 + i * 2.26;
    caja(x, x + 0.1, 5.7, yT(x + 0.1), 0.02, 0.12, 'metal', 0x4a4340);
  }
  baranda('frente', 14.55, 23.75, 5.75, 0.06, { alto: 0.75, color: 0x4d4643, cada: 0.25 });
  ventana('frente', 15.4, 17.8, 5.95, 6.9, 1.5, { vidrio: 0x59666b, marco: 0x77716a, nx: 3 });
  ventana('frente', 18.8, 21.8, 5.95, 6.9, 1.5, { vidrio: 0x59666b, marco: 0x77716a, nx: 4 });

  // small glazed rooftop room at the junction
  caja(X, 17.2, 7.6, 8.85, 1.0, 6.4, 'liso', 0x403a38);
  ventana('frente', 14.75, 17.1, 8.1, 8.75, 1.0, { vidrio: 0x65747a, marco: 0x393634, nx: 3 });
  ventana('der', 1.3, 4.2, 8.0, 8.75, 17.2, { vidrio: 0x4b575c, marco: 0x393634, nx: 3 });
  caja(X, 17.7, 8.85, 9.0, 0.6, 6.7, 'metal', 0x3a3431);

  // ---------- Party walls and back ----------
  pano('izq', 0, B, 0, 6.2, 0, 'ladrillo', LADR);
  pano('der', 0, B, 0, 5.7, W, 'ladrillo', 0x80584a);
  pano('fondo', 0, X, 0, 6.2, 6.92, 'ladrillo', 0x8a6353);
  for (let i = 0; i < 3; i++) {
    const x = 2.0 + i * 4.3;
    ventana('fondo', x, x + 1.5, 4.0, 5.2, 6.92, { vidrio: VID, marco: 0x77756f, nx: 2 });
  }
  for (let j = 0; j < 2; j++) {
    for (let i = 0; i < 3; i++) {
      const x = 15.4 + i * 2.8;
      ventana('fondo', x, x + 1.5, 1.1 + j * 2.75, 2.3 + j * 2.75, B, { vidrio: VID, marco: CREMA, nx: 2 });
    }
  }
}
