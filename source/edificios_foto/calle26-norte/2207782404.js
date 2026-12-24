export const medidas = { ancho: 25.1, fondo: 10, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 25.1, D = 10;
  const ROJO = 0xc23a30, ROJO2 = 0xd8392b, OSC = 0x3b3b40, GRIS = 0x8d9094, CLARO = 0xc9cbcb;
  const AZUL = 0x2f4660, AMAR = 0xe0a02c, VID = 0x2c363e, MARCO = 0xa9adb0, NEGRO = 0x26282b;
  const L = 0.15, R = W - 0.15, B = D - 0.15, F = 1.2;

  // main volumes: recessed ground floor and upper floor
  caja(L, R, 0, 3.4, F, B, 'concreto', 0x77787a);
  caja(L, R, 3.4, 7.7, F, B, 'liso', OSC);

  // roof slab, red fascia and parapets
  caja(0, W, 7.6, 7.95, -0.6, D, 'liso', ROJO);
  caja(0, W, 7.95, 8.5, -0.6, -0.35, 'liso', ROJO);
  caja(0, W, 7.95, 8.5, D - 0.25, D, 'liso', ROJO);
  caja(0, 0.25, 7.95, 8.5, -0.35, D - 0.25, 'liso', ROJO);
  caja(W - 0.25, W, 7.95, 8.5, -0.35, D - 0.25, 'liso', ROJO);
  techo(0.25, W - 0.25, -0.35, D - 0.25, 7.97, 'concreto', 0x85868a);
  caja(0, W, 8.5, 8.55, -0.6, -0.33, 'metal', 0x9a4a42);
  for (let i = 1; i < 14; i++) {
    const x = i * W / 14;
    pano('frente', x - 0.012, x + 0.012, 7.62, 8.48, -0.61, 'liso', 0x9c2d26);
  }

  // dark rooftop volume at the left and equipment
  caja(0.4, 4.4, 7.95, 9.1, 4.6, 9, 'metal', 0x45484d);
  for (let i = 1; i < 6; i++) {
    pano('frente', 0.4 + i * 0.667, 0.43 + i * 0.667, 8, 9.08, 4.59, 'metal', 0x2d3035);
  }
  caja(10, 11.8, 7.95, 8.75, 5.5, 7, 'metal', 0x9a9d9f);
  caja(17, 18.6, 7.95, 8.7, 6, 7.3, 'metal', 0x9a9d9f);

  // red vertical end of the frame
  caja(0, 1.1, 5.3, 7.6, -0.6, F, 'liso', ROJO);
  caja(0, 0.35, 0, 5.3, 0, F, 'liso', ROJO);
  caja(W - 0.35, W, 0, 7.6, 0, F, 'liso', GRIS);

  // upper ribbon windows
  const n = 8, x0 = 2.7, x1 = W - 0.5, pw = (x1 - x0) / n;
  for (let i = 0; i < n; i++) {
    ventana('frente', x0 + i * pw, x0 + (i + 1) * pw, 5.98, 6.95, F,
      {vidrio: 0x59636a, marco: MARCO, nx: 3, ny: 1, grosor: 0.06});
  }
  caja(2.5, W - 0.35, 6.95, 7.1, 0.7, F, 'metal', CLARO);
  caja(2.5, W - 0.35, 6.42, 6.5, 0.85, F, 'metal', GRIS);
  caja(1.1, W - 0.35, 5.82, 5.97, 0.6, F, 'metal', GRIS);
  for (let i = 0; i <= 4; i++) {
    const x = 2.7 + i * 5.45;
    caja(x - 0.05, x + 0.05, 5.97, 7.6, 0.75, F, 'metal', GRIS);
  }

  // left canopy: red edge with a pale metal top
  caja(0, 11.2, 4.7, 5.12, -1.35, F, 'liso', ROJO2);
  caja(0, 11.2, 5.12, 5.3, -1.45, F, 'metal', CLARO);
  caja(0.35, 11, 4.6, 4.7, -1.1, F, 'liso', 0xb9bab8);

  // yellow slanted accent and blue sign band
  cuad([10.7, 4.8, -0.1], [12.2, 4.8, -0.1], [12.2, 5.9, -0.1], [11.7, 5.9, -0.1], 'liso', AMAR);
  cuad([10.7, 4.8, -0.1], [11.7, 5.9, -0.1], [11.7, 5.9, F], [10.7, 4.8, F], 'liso', AMAR);
  caja(12.2, W, 4.8, 5.9, -0.1, F, 'liso', AZUL);
  for (let i = 1; i < 8; i++) {
    const x = 15.4 + i * 1.2;
    pano('frente', x - 0.01, x + 0.01, 4.82, 5.88, -0.11, 'liso', 0x22354b);
  }
  aviso('frente', 12.5, 14.5, 4.92, 5.78, -0.12, 'vanti', {fondo: AZUL, tinta: 0xffffff});
  // yellow tick of the logo
  cuad([14.5, 5.55, -0.13], [14.72, 5.55, -0.13], [14.88, 5.2, -0.13], [14.78, 4.98, -0.13], 'liso', 0xf2b632);
  cuad([14.78, 4.98, -0.13], [14.92, 4.98, -0.13], [15.28, 5.78, -0.13], [15.02, 5.78, -0.13], 'liso', 0xf5a51f);

  // intermediate glazing beneath the canopy and sign
  for (let i = 0; i < 10; i++) {
    const a = 0.5 + i * 2.41;
    ventana('frente', a, a + 2.41, 4.08, 4.65, F, {vidrio: VID, marco: 0x55595d, nx: 2, ny: 1, grosor: 0.05});
  }

  // pale first-floor slab edge
  caja(0.35, W - 0.35, 3.4, 4.05, 0.1, F, 'liso', CLARO);
  caja(0.35, W - 0.35, 3.3, 3.4, 0.2, F, 'liso', 0x6d6f72);

  // ground floor: columns, shopfronts and entrances
  const bays = 6, bw = (W - 0.7) / bays;
  for (let i = 0; i < bays; i++) {
    const a = 0.35 + i * bw, b = a + bw;
    if (i > 0) {
      const yellow = i === 3;
      caja(a - 0.2, a + 0.2, 0, 3.3, 0.25, 0.65, yellow ? 'liso' : 'concreto', yellow ? AMAR : 0xb4b5b3);
    }
    caja(a + 0.15, b - 0.15, 2.75, 3.25, F - 0.08, F, 'liso', NEGRO);
    if (i === 1 || i === 3) {
      ventana('frente', a + 0.2, a + 1.15, 0.12, 2.7, F, {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
      ventana('frente', a + 1.15, b - 1.15, 0.03, 2.7, F, {vidrio: 0x394851, marco: 0xc4c7c8, nx: 2, ny: 1, saliente: 0.1});
      ventana('frente', b - 1.15, b - 0.2, 0.12, 2.7, F, {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
      caja((a + b) / 2 - 0.12, (a + b) / 2 - 0.08, 0.9, 1.5, F - 0.16, F, 'metal', CLARO);
      caja((a + b) / 2 + 0.08, (a + b) / 2 + 0.12, 0.9, 1.5, F - 0.16, F, 'metal', CLARO);
    } else {
      caja(a + 0.15, b - 0.15, 0, 0.4, F - 0.08, F, 'liso', i > 3 ? AMAR : 0x55585b);
      ventana('frente', a + 0.2, b - 0.2, 0.42, 2.7, F, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
    }
  }

  // side facades
  const sides = [['izq', L], ['der', R]];
  for (let s = 0; s < 2; s++) {
    const c = sides[s][0], p = sides[s][1];
    const q = s === 0 ? 0.04 : W - 0.04;
    const lo = Math.min(p, q), hi = Math.max(p, q);
    caja(lo, hi, 3.4, 4.05, F, B, 'liso', CLARO);
    caja(lo, hi, 5.75, 5.95, F, B, 'metal', GRIS);
    caja(lo, hi, 4.75, 5.1, F, B, 'liso', s === 0 ? ROJO2 : AZUL);
    for (let i = 0; i < 3; i++) {
      const a = 1.6 + i * 2.7;
      ventana(c, a, a + 2.5, 6.0, 6.95, p, {vidrio: 0x59636a, marco: MARCO, nx: 3, ny: 1});
      if (i < 2) ventana(c, a, a + 2.5, 0.5, 2.7, p, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    }
  }

  // rear facade: service side
  caja(L, R, 3.4, 3.8, B, D - 0.03, 'liso', CLARO);
  for (let i = 0; i < 8; i++) {
    const a = 0.7 + i * 3;
    ventana('fondo', a, a + 2.6, 5.9, 6.9, B, {vidrio: 0x59636a, marco: MARCO, nx: 3, ny: 1});
    if (i === 2 || i === 5) {
      caja(a, a + 2.6, 0, 2.9, B, B + 0.06, 'metal', 0x888c90);
      for (let j = 1; j < 9; j++) {
        pano('fondo', a, a + 2.6, j * 0.32, j * 0.32 + 0.03, B + 0.07, 'metal', 0x5f6366);
      }
    } else {
      ventana('fondo', a + 0.3, a + 2.3, 1.5, 2.6, B, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
  }
}
