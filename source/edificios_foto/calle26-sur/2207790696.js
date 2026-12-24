export const medidas = { ancho: 98.7, fondo: 172.7, alto: 9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8644c, BR2 = 0x97573f, CREMA = 0xcfc8b4, NEGRO = 0x24262a;
  const VID = 0x7f8d90, VOSC = 0x23292d, GRIS = 0x8b8d8c, LAM = 0xa3a8a8, BLANCO = 0xe4e4de;

  // ---------- Two-storey brick front block ----------
  const X0 = 56.4, X1 = 91, P0 = 79, P1 = 88.5, ZB = 20;
  caja(X0, P0, 0, 4.3, 0, ZB, 'ladrillo', BR);
  caja(P1, X1, 0, 4.3, 0, ZB, 'ladrillo', BR);
  caja(P0, P1, 0, 4.3, 2.5, ZB, 'ladrillo', BR2);
  caja(X0, X1, 4.3, 7.7, 0, ZB, 'ladrillo', BR);
  // parapet
  caja(X0, X1, 7.7, 8.1, 0, 0.3, 'ladrillo', BR);
  caja(X0, X1, 7.7, 8.1, ZB - 0.3, ZB, 'ladrillo', BR);
  caja(X0, X0 + 0.3, 7.7, 8.1, 0.3, ZB - 0.3, 'ladrillo', BR);
  caja(X1 - 0.3, X1, 7.7, 8.1, 0.3, ZB - 0.3, 'ladrillo', BR);
  caja(X0, X1, 8.1, 8.2, -0.05, 0.35, 'concreto', 0x9a7a68);
  caja(X0, X1, 8.1, 8.2, ZB - 0.35, ZB, 'concreto', 0x9a7a68);
  caja(X0, X0 + 0.35, 8.1, 8.2, 0.35, ZB - 0.35, 'concreto', 0x9a7a68);
  caja(X1 - 0.35, X1, 8.1, 8.2, 0.35, ZB - 0.35, 'concreto', 0x9a7a68);
  techo(X0 + 0.3, X1 - 0.3, 0.3, ZB - 0.3, 7.73, 'concreto', GRIS);
  // rooftop equipment
  caja(62, 64.4, 7.7, 8.9, 10, 12, 'metal', 0xb4b8b8);
  caja(66, 67.8, 7.7, 8.7, 10, 11.6, 'metal', 0xb4b8b8);
  caja(80, 83, 7.7, 9, 13, 16, 'ladrillo', BR2);

  // recessed entrance: dark glazing, doors and columns
  caja(P0, P1, 0, 0.12, 0, 2.5, 'concreto', 0x77736c);
  for (let i = 0; i < 5; i++) {
    const a = P0 + 0.15 + i * 1.84;
    ventana('frente', a, a + 1.8, i === 2 ? 0.14 : 0.35, 3.2, 2.5, {vidrio: VOSC, marco: 0x15171a, nx: 2, ny: i === 2 ? 1 : 2});
  }
  for (const x of [P0 + 0.05, 82.1, 85.2, P1 - 0.3])
    caja(x, x + 0.25, 0, 3.4, 0.1, 0.35, 'metal', NEGRO);

  // black fascia with the company sign
  caja(77, X1, 3.4, 4.3, -0.6, 0, 'liso', NEGRO);
  caja(77, X1, 4.3, 4.36, -0.65, 0, 'metal', 0x55585b);
  pano('frente', 80.05, 80.55, 3.62, 4.1, -0.61, 'liso', 0xb52a2c);
  aviso('frente', 80.6, 82.8, 3.5, 4.2, -0.61, 'VECOL', {fondo: NEGRO, tinta: 0xf2f2f2});
  aviso('frente', 83, 89.2, 3.6, 4.1, -0.61, 'EMPRESA COLOMBIANA DE PRODUCTOS VETERINARIOS', {fondo: NEGRO, tinta: 0xe6e6e6});

  // front windows
  const vent = (cara, a0, a1, y0, y1, p, nx) =>
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: CREMA, grosor: 0.09, nx: nx || 3, ny: 2});
  vent('frente', 78, 81, 4.75, 6.5, 0, 4);
  vent('frente', 81.2, 83.2, 4.75, 6.5, 0, 3);
  caja(77.9, 83.3, 4.62, 4.75, -0.12, 0, 'concreto', CREMA);
  caja(77.9, 83.3, 6.5, 6.7, -0.1, 0, 'concreto', CREMA);
  for (let i = 0; i < 5; i++) {
    const a = 57.7 + i * 4.05;
    vent('frente', a, a + 2.4, 4.75, 6.5, 0);
    vent('frente', a, a + 2.4, 1.1, 2.9, 0);
    caja(a - 0.1, a + 2.5, 4.62, 4.75, -0.12, 0, 'concreto', CREMA);
    caja(a - 0.1, a + 2.5, 0.97, 1.1, -0.12, 0, 'concreto', CREMA);
  }
  caja(X0, 77, 3.75, 3.95, -0.06, 0, 'concreto', 0xa39a8a);
  // sides of the front block
  for (let i = 0; i < 4; i++) {
    const a = 1.8 + i * 4.6;
    for (const c of [['izq', X0], ['der', X1]]) {
      vent(c[0], a, a + 1.7, 4.75, 6.5, c[1], 2);
      vent(c[0], a, a + 1.7, 1.1, 2.7, c[1], 2);
    }
  }

  // ---------- Low single-storey brick wing ----------
  const L0 = 14.4, L1 = 98.1, LZ = 66.8, LH = 4.2;
  caja(L0, L1, 0, LH, ZB, LZ, 'ladrillo', BR);
  techo(L0, L1, ZB, LZ, LH + 0.02, 'concreto', GRIS);
  // dark roof band
  caja(L0, X0, LH - 0.35, LH + 0.35, ZB - 0.1, ZB + 0.25, 'liso', 0x3b3e41);
  caja(X1, L1, LH - 0.35, LH + 0.35, ZB - 0.1, ZB + 0.25, 'liso', 0x3b3e41);
  caja(L0 - 0.1, L0 + 0.2, LH - 0.35, LH + 0.35, ZB, LZ - 0.5, 'liso', 0x3b3e41);
  caja(L1 - 0.2, L1 + 0.1, LH - 0.35, LH + 0.35, ZB, LZ, 'liso', 0x3b3e41);
  for (let i = 0; i < 9; i++) {
    const a = 15.6 + i * 4.5;
    if (i === 4) {
      ventana('frente', a, a + 2.8, 0.05, 3, ZB, {vidrio: VOSC, marco: BLANCO, nx: 2});
      caja(a - 0.4, a + 3.2, 3.1, 3.3, ZB - 0.15, ZB, 'concreto', CREMA);
    } else {
      ventana('frente', a, a + 2.8, 1, 3, ZB, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
      caja(a - 0.1, a + 2.9, 0.86, 1, ZB - 0.12, ZB, 'concreto', CREMA);
    }
  }
  for (let i = 0; i < 2; i++) {
    const a = 91.7 + i * 3.1;
    ventana('frente', a, a + 2.6, 0.9, 3, ZB, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
  }
  for (let i = 0; i < 10; i++) {
    const a = 21.6 + i * 4.5;
    ventana('der', a, a + 2.7, 1, 3, L1, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
    if (i < 9) ventana('izq', a, a + 2.7, 1, 3, L0, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
  }
  // skylights and vents on the low roof
  for (let i = 0; i < 6; i++) {
    const x = 21 + i * 12.5;
    caja(x, x + 5, LH, LH + 0.5, 34, 36, 'metal', 0xc2c8c8);
    techo(x + 0.2, x + 4.8, 34.2, 35.8, LH + 0.53, 'vidrio', 0x9fb0b4);
    caja(x + 1, x + 2.8, LH, LH + 1.2, 50, 51.8, 'metal', 0xb0b4b3);
  }

  // ---------- Production sheds at the back ----------
  const nave = (x0, x1, z0, z1, h, r) => {
    const zm = (z0 + z1) / 2;
    caja(x0, x1, 0, h, z0, z1, 'ladrillo', BR2);
    inclinado(x0, x1, h, z0, h + r, zm, 'metal', LAM);
    inclinado(x0, x1, h + r, zm, h, z1, 'metal', LAM);
    for (const x of [x0, x1])
      cuad([x, h, z0], [x, h, zm], [x, h, z1], [x, h + r, zm], 'ladrillo', BR2);
    caja(x0, x1, h + r - 0.12, h + r + 0.08, zm - 0.3, zm + 0.3, 'metal', 0x858a8b);
  };
  const D0 = 0.3, D1 = 94;
  for (let i = 0; i < 3; i++) {
    const z0 = 66.8 + i * 15.4, z1 = z0 + 15.4;
    nave(D0, D1, z0, z1, 5.4, 1.7);
    for (let k = 0; k < 3; k++) {
      const a = z0 + 1.4 + k * 4.6;
      ventana('izq', a, a + 3, 3.2, 4.6, D0, {vidrio: VID, marco: GRIS, nx: 3});
      ventana('der', a, a + 3, 3.2, 4.6, D1, {vidrio: VID, marco: GRIS, nx: 3});
    }
    // loading doors
    pano('izq', z0 + 5.7, z0 + 9.3, 0, 3, D0 - 0.03, 'metal', 0x6f7779);
    pano('der', z0 + 5.7, z0 + 9.3, 0, 3, D1 + 0.03, 'metal', 0x6f7779);
  }
  // rear body, with the oblique left wall following the lot
  nave(29.4, 91.9, 113, 132.3, 5, 1.8);
  cuad([0.3, 0, 113.3], [29.4, 0, 126.6], [29.4, 4.6, 126.6], [0.3, 4.6, 113.3], 'ladrillo', BR2);
  cuad([0.3, 4.6, 113], [29.4, 4.6, 113], [29.4, 4.6, 126.6], [0.3, 4.6, 113.3], 'concreto', GRIS);
  for (let i = 0; i < 4; i++) {
    const a = 71 + i * 5;
    ventana('fondo', a, a + 3, 1.2, 3.2, 132.3, {vidrio: VID, marco: GRIS, nx: 3, ny: 2});
  }
  for (let i = 0; i < 3; i++) {
    const a = 115 + i * 5.5;
    ventana('der', a, a + 3, 2.6, 4.2, 91.9, {vidrio: VID, marco: GRIS, nx: 3});
  }
  // last shed, oblique on its right side
  const F0 = 34, F1 = 68.3, G0 = 132.3, G1 = 172.2, FH = 4.8;
  caja(F0, F1, 0, FH, G0, G1, 'ladrillo', BR2);
  techo(F0, F1, G0, G1, FH + 0.02, 'metal', LAM);
  cuad([68.3, 0, 133], [82.5, 0, G1], [82.5, FH, G1], [68.3, FH, 133], 'ladrillo', BR2);
  cuad([68.3, 0, G1], [82.5, 0, G1], [82.5, FH, G1], [68.3, FH, G1], 'ladrillo', BR2);
  cuad([68.2, FH, 132.8], [68.3, FH, 133], [82.5, FH, G1], [68.2, FH, G1], 'metal', LAM);
  for (let i = 0; i < 7; i++) {
    const a = 135 + i * 5.2;
    ventana('izq', a, a + 3, 2.4, 4, F0, {vidrio: VID, marco: GRIS, nx: 3});
    if (i !== 3) ventana('fondo', 36 + i * 6.5, 39.2 + i * 6.5, 2.4, 4, G1, {vidrio: VID, marco: GRIS, nx: 3});
  }
  pano('fondo', 55, 59.5, 0, 3.6, G1 + 0.03, 'metal', 0x6f7779);
  for (let i = 0; i < 4; i++)
    caja(42 + i * 6, 43.6 + i * 6, FH, FH + 1, 150, 151.6, 'metal', 0xb0b4b3);
}
