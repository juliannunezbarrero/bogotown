export const medidas = { ancho: 19.8, fondo: 29.9, alto: 17 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xeceded, OSCURO = 0x3b3d42, ALERO = 0x4c535c, ALFEIZAR = 0x99927f;
  const VID = 0x8b9799, VIDC = 0xa9b0ab, ROJO = 0x4b2f30, MARCO = 0x4a4a46, BEIGE = 0xaaa58a, TEJA = 0x9a9d9c;
  const W = 18.2, F = 2.65, H = 13.95, ZF = 13, ZR = 7.5, YR = 16.3;

  // ---------- Front block ----------
  caja(0, W, 0, H, 1, ZF, 'liso', BLANCO);
  // dark recessed strips
  caja(2.45, 5.35, 0, 13.4, 0.9, 1, 'liso', OSCURO);
  caja(12.1, 14.0, 0, 13.4, 0.9, 1, 'liso', OSCURO);
  // white projecting bodies
  caja(0, 2.45, 0, 13.4, 0, 1, 'liso', BLANCO);
  caja(5.35, 8.8, 0, 13.4, 0, 1, 'liso', BLANCO);
  caja(8.8, 12.1, 0, 13.4, 0, 1, 'liso', BLANCO);
  caja(14.0, W, 0, 13.4, 0, 1, 'liso', BLANCO);
  // eave
  caja(0, W, 13.35, 13.5, -0.75, 1, 'liso', 0xdcdcd8);
  caja(0, W, 13.5, H, -0.85, 1, 'liso', ALERO);

  // white diamond lattice in front of a window
  function reja(a0, a1, y0, y1, p) {
    const paso = 0.36, g = 0.022, w = a1 - a0, h = y1 - y0;
    for (let c = paso; c < w + h - 0.05; c += paso) {
      const ua = Math.max(0, c - h), ub = Math.min(w, c);
      if (ub - ua < 0.05) continue;
      const va = c - ua, vb = c - ub;
      cuad([a0 + ua, y0 + va - g, p], [a0 + ub, y0 + vb - g, p], [a0 + ub, y0 + vb + g, p], [a0 + ua, y0 + va + g, p], 'liso', 0xd5d5cd);
      cuad([a1 - ua, y0 + va - g, p], [a1 - ub, y0 + vb - g, p], [a1 - ub, y0 + vb + g, p], [a1 - ua, y0 + va + g, p], 'liso', 0xd5d5cd);
    }
  }

  for (let i = 0; i < 5; i++) {
    const yb = F * i;
    const y0 = i === 0 ? 0.95 : yb + 1.2;
    const y1 = yb + F - 0.05;
    const claro = i % 2 ? VIDC : VID;

    // column 1: left corner bay
    ventana('frente', 0.12, 2.4, y0, y1, 0, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('der', 0.06, 0.85, y0, y1, 2.45, { vidrio: VID, marco: MARCO });
    caja(0, 2.55, y0 - 0.1, y0, -0.12, 0.9, 'concreto', ALFEIZAR);
    if (i === 1) reja(0.12, 2.4, y0, y1, -0.08);

    // column 2: beige vertical louvres in the dark recess
    ventana('frente', 2.85, 5.0, y0, y1, 0.9, { vidrio: 0x4d5455, marco: OSCURO });
    caja(2.75, 5.05, y0 - 0.08, y0, 0.5, 0.9, 'metal', BEIGE);
    caja(2.75, 5.05, y1 - 0.08, y1, 0.5, 0.9, 'metal', BEIGE);
    for (let k = 0; k < 12; k++) {
      const x = 2.77 + k * 0.2;
      caja(x, x + 0.07, y0, y1 - 0.08, 0.5, 0.75, 'metal', BEIGE);
    }

    // column 3: window over projecting white band
    ventana('frente', 5.5, 7.7, y0, y1, 0, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('izq', 0.06, 0.85, y0, y1, 5.35, { vidrio: VID, marco: MARCO });
    if (i < 2) reja(5.5, 7.7, y0, y1, -0.08);

    // column 4: wide bay, glass turning the corner to the recess
    ventana('frente', i ? 8.9 : 8.7, 12.05, y0, y1, 0, { vidrio: i ? claro : ROJO, marco: MARCO, nx: 3 });
    ventana('der', 0.06, 0.85, y0, y1, 12.1, { vidrio: i ? VIDC : ROJO, marco: MARCO });

    if (i > 0) {
      caja(5.1, 7.85, yb, y0 - 0.08, -0.38, 0.9, 'liso', BLANCO);
      caja(5.05, 7.88, y0 - 0.08, y0, -0.44, 0.9, 'concreto', ALFEIZAR);
      caja(8.75, 12.35, yb, y0 - 0.08, -0.38, 0.9, 'liso', BLANCO);
      caja(8.72, 12.41, y0 - 0.08, y0, -0.44, 0.9, 'concreto', ALFEIZAR);
    } else {
      caja(5.35, 7.8, y0 - 0.1, y0, -0.1, 0.9, 'concreto', ALFEIZAR);
      caja(8.65, 12.15, y0 - 0.1, y0, -0.1, 0.9, 'concreto', ALFEIZAR);
    }

    // column 5: window in the dark recess
    ventana('frente', 12.4, 13.95, y0, y1, 0.9, { vidrio: i ? VIDC : ROJO, marco: MARCO, nx: 2 });
    caja(12.1, 14.0, y0 - 0.08, y0, 0.78, 0.9, 'concreto', ALFEIZAR);

    // column 6: right corner window
    ventana('frente', 15.3, 18.17, y0, y1, 0, { vidrio: i ? claro : ROJO, marco: MARCO, nx: 3 });
    ventana('der', 0.03, 0.75, y0, y1, W, { vidrio: i ? VIDC : ROJO, marco: MARCO });
    caja(15.2, 18.32, y0 - 0.1, y0, -0.13, 0, 'concreto', ALFEIZAR);
    caja(W, 18.32, y0 - 0.1, y0, 0, 0.85, 'concreto', ALFEIZAR);

    // right side wall: one small window per floor, plus rear corner slits
    ventana('der', 6.4, 6.95, yb + 1.35, yb + 2.2, W, { vidrio: 0x5c6668, marco: MARCO, ny: 2 });
    if (i > 0) ventana('der', 12.2, 12.9, y0, y1, W, { vidrio: VID, marco: MARCO, saliente: 0.12 });
  }

  // street plate and wall lamp
  pano('frente', 17.2, 17.9, 2.86, 3.14, -0.03, 'liso', 0x2f6f58);
  caja(W, 18.75, 3.72, 3.78, 0.95, 1.01, 'metal', 0x333333);
  caja(18.6, 18.8, 3.76, 3.9, 0.9, 1.06, 'metal', 0x333333);

  // dark plinth on the right side
  caja(W, W + 0.04, 0, 0.84, 0, ZF, 'liso', OSCURO);

  // ---------- Pitched roof of the front block ----------
  for (const x of [0, W]) {
    cuad([x, H, 0], [x, YR, ZR], [x, H, ZF], [x, H, ZR], 'liso', BLANCO);
  }
  inclinado(0, W, H, 0, YR, ZR, 'metal', TEJA);
  inclinado(0, W, YR, ZR, H, ZF, 'metal', TEJA);
  // thin edge flashing over the right gable
  cuad([W + 0.03, H - 0.08, 0], [W + 0.03, YR - 0.08, ZR], [W + 0.03, YR + 0.04, ZR], [W + 0.03, H + 0.04, 0], 'metal', 0xb9bcbc);
  cuad([W + 0.03, H - 0.08, ZF], [W + 0.03, YR - 0.08, ZR], [W + 0.03, YR + 0.04, ZR], [W + 0.03, H + 0.04, ZF], 'metal', 0xb9bcbc);

  // set-back glazed attic
  caja(2.2, 14.2, 13.9, 16.0, 2.5, ZR, 'liso', 0xd9dbda);
  rejilla(2.3, 14.1, 14.8, 15.88, 7, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.5, { vidrio: VID, marco: 0xd0d2d0, nx: 2 });
  }, { margenX: 0.06, margenY: 0.02 });
  ventana('der', 2.7, 4.6, 15.35, 15.9, 14.2, { vidrio: VID, marco: 0xd0d2d0, nx: 2 });
  caja(2.05, 14.35, 16.0, 16.1, 2.25, ZR, 'metal', 0x7d8283);
  inclinado(2.05, 14.35, 16.1, 2.25, 16.36, ZR, 'metal', TEJA);
  for (let x = 2.2; x < 14.3; x += 0.4) {
    caja(x, x + 0.12, 16.08, 16.16, 2.2, 2.5, 'metal', TEJA);
  }
  // chimney
  caja(7.8, 8.7, 15.9, 16.75, 4.6, 5.3, 'liso', 0xd4d4d0);
  caja(7.65, 8.85, 16.75, 16.9, 4.45, 5.45, 'concreto', 0x6b6d6e);

  // ---------- Connecting core ----------
  caja(4.5, 14, 0, 13.7, ZF, 19, 'liso', 0xe2e3e2);
  techo(4.5, 14, ZF, 19, 13.72, 'concreto', 0x8a8b88);
  caja(7.5, 10.5, 13.7, 15.4, 14.5, 17.5, 'liso', BLANCO);
  caja(7.4, 10.6, 15.4, 15.55, 14.4, 17.6, 'liso', ALERO);

  // ---------- Rear block, projecting to the right ----------
  const X0 = 8.3, X1 = 19.7, Z0 = 19, Z1 = 29.7;
  caja(X0, X1, 0, H, Z0, Z1, 'liso', BLANCO);
  caja(X0, X1, H - 0.4, H, Z0 - 0.35, Z0, 'liso', ALERO);
  // pitched roof
  const zc = 24.5, yc = 15.6;
  for (const x of [X0, X1]) {
    cuad([x, H, Z0], [x, yc, zc], [x, H, Z1], [x, H, zc], 'liso', BLANCO);
  }
  inclinado(X0, X1, H, Z0, yc, zc, 'metal', TEJA);
  inclinado(X0, X1, yc, zc, H, Z1, 'metal', TEJA);
  // plinth and dark vertical strips on the right side
  caja(X1, X1 + 0.03, 0, 0.84, Z0, Z1, 'liso', OSCURO);
  caja(14, X1, 0, 0.84, Z0 - 0.04, Z0, 'liso', OSCURO);
  pano('der', 21.6, 23.4, 0.84, 13.8, X1 + 0.02, 'liso', OSCURO);
  pano('der', 26.4, 28.0, 0.84, 13.8, X1 + 0.02, 'liso', OSCURO);

  for (let i = 0; i < 5; i++) {
    const yb = F * i, y0 = yb + 1.2, y1 = yb + F - 0.05;
    // rear block: front face, corner windows
    ventana('frente', 16.4, 19.65, y0, y1, Z0, { vidrio: i ? VIDC : ROJO, marco: MARCO, nx: 3 });
    caja(16.3, 19.78, y0 - 0.1, y0, Z0 - 0.12, Z0, 'concreto', ALFEIZAR);
    ventana('der', 19.05, 19.8, y0, y1, X1, { vidrio: VIDC, marco: MARCO });
    // rear block: right side
    ventana('der', 21.8, 23.2, y0, y1, X1 + 0.02, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('der', 24.6, 25.2, yb + 1.35, yb + 2.2, X1, { vidrio: VID, marco: MARCO });
    ventana('der', 26.5, 27.9, y0, y1, X1 + 0.02, { vidrio: VID, marco: MARCO, nx: 2 });
    // back facade
    rejilla(X0 + 0.3, X1 - 0.3, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, Z1, { vidrio: VID, marco: MARCO, nx: 2 });
    }, { margenX: 0.35, margenY: 0 });
    // rear block: left side
    ventana('izq', 21, 23, y0, y1, X0, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('izq', 25.5, 27.5, y0, y1, X0, { vidrio: VID, marco: MARCO, nx: 2 });
    // core, light wells
    ventana('der', 15, 17, y0, y1, 14, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('izq', 15, 17, y0, y1, 4.5, { vidrio: VID, marco: MARCO, nx: 2 });
    // front block: rear face
    ventana('fondo', 1.2, 3.6, y0, y1, ZF, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('fondo', 14.9, 17.6, y0, y1, ZF, { vidrio: VID, marco: MARCO, nx: 2 });
  }

  // ---------- Front planter with dark wall and fence ----------
  caja(0, W, 0, 0.8, -1.48, -1.3, 'concreto', OSCURO);
  caja(W - 0.18, W, 0, 0.8, -1.3, 0, 'concreto', OSCURO);
  caja(0, W - 0.18, 0, 0.55, -1.3, 0.9, 'concreto', 0x59683a);
  for (let k = 0; k < 6; k++) {
    const x = 0.5 + k * 2.9;
    caja(x, x + 2.3, 0.5, 0.82 + (k % 2) * 0.1, -1.15, -0.6, 'concreto', k % 2 ? 0x66743a : 0xa89f3c);
  }
  baranda('frente', 0.05, W - 0.05, 0.8, -1.39, { alto: 0.85, color: 0x25272a, cada: 0.2 });
  baranda('der', -1.36, -0.05, 0.8, W - 0.09, { alto: 0.85, color: 0x25272a, cada: 0.2 });
}
