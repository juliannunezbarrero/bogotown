export const medidas = { ancho: 12, fondo: 66.7, alto: 20.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa85a40, BR2 = 0x9c5039, BRD = 0x7f412f, CON = 0xa39c92, ROOF = 0x6f6963;
  const RED = 0x8e3a30, DK = 0x23201f, GL = 0x5d6d78, GL2 = 0x8d989c, GLD = 0x2f3a46;
  const FH = 2.7, F0 = 2.9, CX = 10.6, PX = 11.85, ZB = 66.5;
  const fy = n => F0 + FH * n;
  const tono = k => [GL, GL2, GLD, GL2, GL][k % 5];

  // overhanging volume on the long right side, with its underside
  const bloque = (x1, z0, z1, y0, y1, col) => {
    caja(CX - 0.4, x1, y0, y1, z0, z1, 'ladrillo', col);
    if (y0 > 0) cuad([CX - 0.4, y0, z0], [x1, y0, z0], [x1, y0, z1], [CX - 0.4, y0, z1], 'ladrillo', BRD);
  };
  // large window of the long side: low rail, side mullion and brick sill
  const grande = (z0, z1, y0, y1, p, k) => {
    ventana('der', z0, z1, y0, y1, p, {vidrio: tono(k), marco: DK});
    caja(p, p + 0.05, y0 + 0.32, y0 + 0.37, z0, z1, 'metal', DK);
    caja(p, p + 0.05, y0, y1, z1 - 0.42, z1 - 0.37, 'metal', DK);
    caja(p - 0.05, p + 0.09, y0 - 0.12, y0, z0 - 0.08, z1 + 0.08, 'ladrillo', BRD);
  };

  // ---------- MAIN MASS ----------
  caja(0.1, 3.4, 0, 15.5, 0.15, 8, 'ladrillo', BR);
  caja(3.4, 8.6, 0, 17.0, 0.15, 8, 'ladrillo', BR);
  caja(8.6, CX, 0, 17.4, 1.15, 8, 'ladrillo', BR);
  caja(0.1, CX, 0, 16.4, 8, ZB, 'ladrillo', BR2);
  techo(0.35, 3.4, 0.4, 8, 15.52, 'concreto', ROOF);
  techo(3.4, 8.6, 0.4, 8, 17.02, 'concreto', ROOF);
  techo(0.35, CX - 0.4, 8, ZB - 0.25, 16.43, 'concreto', ROOF);
  // parapets
  caja(0.1, 0.35, 16.4, 16.95, 8, ZB, 'ladrillo', BR2);
  caja(0.35, CX, 16.4, 16.95, ZB - 0.25, ZB, 'ladrillo', BR2);
  caja(0.1, 0.35, 15.5, 15.85, 0.15, 8, 'ladrillo', BR);
  caja(0.35, 3.4, 15.5, 15.85, 0.15, 0.4, 'ladrillo', BR);

  // ---------- LONG RIGHT SIDE: VOLUMES ----------
  caja(CX - 0.4, 11.2, 0, 17.4, 1.15, 3.2, 'ladrillo', BR);
  bloque(11.2, 3.2, 8.5, F0, 17.0, BR);
  pano('der', 3.17, 3.24, F0, 17.0, 11.215, 'liso', BRD);
  bloque(PX, 11.8, 17.0, F0 - 0.2, 16.95, BR);
  bloque(11.3, 17.0, 19.3, F0 - 0.2, 16.6, BR2);
  bloque(PX, 19.3, 25.4, F0 - 0.2, 16.75, BR);
  bloque(PX, 28.5, 34.7, F0, 16.75, BR);
  bloque(11.2, 36.2, 46.3, F0, 17.0, BR);
  bloque(PX, 49.4, 56.4, F0, 16.8, BR);
  bloque(11.5, 56.4, 62.0, F0, 16.6, BR2);
  bloque(PX, 62.6, ZB, F0, 16.9, BR);
  // parapet across the recesses
  [[8.5, 11.8], [25.4, 28.5], [34.7, 36.2], [46.3, 49.4], [62.0, 62.6]].forEach(r =>
    caja(CX - 0.3, CX, 16.4, 16.8, r[0], r[1], 'ladrillo', BR2));

  // ---------- TOWERS AND ROOF ----------
  const torre = (z0, z1, h) => {
    caja(6.6, 11.3, 16.4, h, z0, z1, 'ladrillo', BR);
    caja(10.7, 11.42, 16.6, h - 0.7, z1, z1 + 0.5, 'ladrillo', BR2);
    caja(10.6, 11.42, h - 0.7, h - 0.55, z1, z1 + 0.6, 'concreto', BRD);
    techo(6.8, 11.1, z0 + 0.2, z1 - 0.2, h + 0.02, 'concreto', ROOF);
    [8.2, 9.8].forEach(x => {
      caja(x, x + 0.2, h, h + 0.4, z0 + 1, z0 + 1.2, 'metal', 0x55585a);
      caja(x - 0.12, x + 0.32, h + 0.4, h + 0.5, z0 + 0.88, z0 + 1.32, 'metal', 0x55585a);
    });
  };
  torre(16.2, 19.2, 20.2);
  torre(50.8, 54.8, 20.0);
  // red sloping roof lights
  const cuna = (x0, x1, z0, z1, yb, h) => {
    inclinado(x0, x1, yb, z0, yb + h, z1, 'liso', RED);
    cuad([x0, yb, z1], [x1, yb, z1], [x1, yb + h, z1], [x0, yb + h, z1], 'liso', RED);
    cuad([x0, yb, z0], [x0, yb, z1], [x0, yb + h, z1], [x0, yb, z0], 'liso', RED);
    cuad([x1, yb, z0], [x1, yb, z1], [x1, yb + h, z1], [x1, yb, z0], 'liso', RED);
  };
  cuna(6.2, 8.3, 0.8, 3.2, 17.0, 1.2);
  cuna(8.8, 10.4, 1.7, 3.8, 17.4, 1.0);
  cuna(7.6, 10.1, 9, 11.5, 16.4, 1.1);
  cuna(7.6, 10.1, 24.5, 27.5, 16.4, 1.2);
  cuna(7.6, 10.1, 31, 34, 16.4, 1.2);
  cuna(7.6, 10.1, 44, 47, 16.4, 1.2);
  cuna(7.6, 10.1, 59, 62, 16.4, 1.2);

  // ---------- MAIN (SHORT) FACADE ----------
  for (let n = 0; n < 5; n++) {
    const y = fy(n);
    ventana('frente', 5.5, 5.85, y + 0.75, y + 2.05, 0.15, {vidrio: GLD, marco: DK, grosor: 0.05});
    ventana('frente', 6.3, 8.25, y + 0.55, y + 2.25, 0.15, {vidrio: n % 2 ? GL : GL2, marco: DK});
    caja(6.3, 8.25, y + 0.9, y + 0.95, 0.1, 0.15, 'metal', DK);
    caja(5.4, 8.4, y + 0.4, y + 0.55, 0.02, 0.15, 'ladrillo', BRD);
    caja(6.2, 8.4, y + 2.27, y + 2.4, 0.06, 0.15, 'ladrillo', BRD);
    if (n < 4) ventana('frente', 10.35, 10.65, y + 0.75, y + 2.0, 1.15, {vidrio: GLD, marco: DK, grosor: 0.05});
  }
  ventana('frente', 9.3, 11.0, fy(4) + 0.55, fy(4) + 2.3, 1.15, {vidrio: GL, marco: DK});
  caja(9.2, 11.1, fy(4) + 0.42, fy(4) + 0.55, 1.03, 1.15, 'ladrillo', BRD);
  caja(0.1, 8.6, 2.75, 2.87, 0.08, 0.15, 'ladrillo', BRD);
  // street number plate at the corner
  pano('der', 1.4, 2.2, 3.0, 3.25, 11.22, 'liso', 0x2c5a50);

  // ---------- LONG RIGHT SIDE: WINDOWS ----------
  for (let n = 0; n < 5; n++) {
    const y = fy(n), a = y + 0.6, b = y + 2.25;
    if (n < 4) grande(4.6, 7.1, a, b, 11.2, n + 1);
    grande(13.2, 16.2, a, b, PX, n);
    ventana('der', 17.35, 18.7, a - 0.1, b - 0.1, 11.3, {vidrio: GL2, marco: DK});
    grande(20.9, 23.9, a, b, PX, n + 3);
    if (n < 4) {
      grande(29.8, 32.5, a, b, PX, n + 2);
      ventana('der', 33.5, 33.9, a + 0.1, b - 0.1, PX, {vidrio: GLD, marco: DK, grosor: 0.05});
      grande(42.2, 44.8, a, b, 11.2, n + 1);
    }
    if (n > 0) ventana('der', 39.5, 39.95, a + 0.1, b - 0.1, 11.2, {vidrio: GLD, marco: DK, grosor: 0.05});
    grande(50.8, 53.8, a, b, PX, n + 4);
    grande(57.5, 60.5, a, b, 11.5, n + 1);
    ventana('der', 63.8, 65.4, a, b, PX, {vidrio: tono(n), marco: DK});
    // recesses: alternating balconies and windows
    [[8.5, 11.8], [25.4, 28.5], [46.3, 49.4]].forEach(r => {
      const z0 = r[0], z1 = r[1];
      if (n === 1 || n === 3) {
        const bx = z0 < 10 ? 11.75 : 11.8;
        caja(CX, bx, y - 0.2, y + 0.3, z0, z1, 'concreto', CON);
        cuad([CX, y - 0.2, z0], [bx, y - 0.2, z0], [bx, y - 0.2, z1], [CX, y - 0.2, z1], 'concreto', 0x857e76);
        baranda('der', z0 + 0.05, z1 - 0.05, y + 0.3, bx - 0.08, {alto: 0.65, color: DK, cada: 0.22});
        ventana('der', z0 + 0.35, z1 - 0.45, y + 0.3, y + 2.35, CX, {vidrio: GL, marco: DK, nx: 2});
      } else {
        ventana('der', z0 + 0.45, z1 - 0.55, y + 0.35, y + 2.3, CX, {vidrio: n ? GLD : GL2, marco: DK, nx: 2});
      }
    });
    if (n === 1 || n === 3) {
      caja(CX, 11.75, y - 0.2, y + 0.3, 34.7, 36.2, 'concreto', CON);
      cuad([CX, y - 0.2, 34.7], [11.75, y - 0.2, 34.7], [11.75, y - 0.2, 36.2], [CX, y - 0.2, 36.2], 'concreto', 0x857e76);
      baranda('der', 34.75, 36.15, y + 0.3, 11.67, {alto: 0.65, color: DK, cada: 0.22});
    }
    ventana('der', 34.95, 35.95, y + 0.4, y + 2.3, CX, {vidrio: GLD, marco: DK});
  }

  // ---------- GROUND FLOOR, RIGHT SIDE ----------
  // garage entrance under the overhang
  pano('der', 3.4, 8.0, 0, 2.55, CX + 0.02, 'metal', 0x1d1b1b);
  for (let i = 0; i < 12; i++) caja(CX, CX + 0.07, 0, 2.55, 3.5 + i * 0.39, 3.56 + i * 0.39, 'metal', 0x383433);
  caja(CX, CX + 0.12, 2.55, 2.9, 3.2, 8.3, 'ladrillo', BRD);
  // concrete plinth, interrupted at the entrance
  caja(CX, CX + 0.08, 0, 0.55, 8.4, 34.6, 'concreto', CON);
  caja(CX, CX + 0.08, 0, 0.55, 43.6, ZB, 'concreto', CON);
  ventana('der', 8.9, 11.3, 0.65, 2.6, CX, {vidrio: GL2, marco: DK});
  ventana('der', 13.2, 15.8, 0.65, 2.5, CX, {vidrio: GL, marco: DK, nx: 2});
  // projecting ground-floor bay with service vent
  caja(CX, 11.2, 0, 2.7, 17.0, 20.2, 'ladrillo', BR);
  ventana('der', 17.5, 19.6, 1.3, 1.85, 11.2, {vidrio: GLD, marco: DK, nx: 3});
  pano('der', 16.2, 16.7, 1.5, 2.1, CX + 0.02, 'liso', 0xd8d4cf);
  ventana('der', 21.2, 22.4, 1.9, 2.55, CX, {vidrio: GLD, marco: DK});
  ventana('der', 22.8, 25.0, 1.9, 2.55, CX, {vidrio: GLD, marco: DK, nx: 2});
  ventana('der', 31.0, 33.4, 0.65, 2.6, CX, {vidrio: GLD, marco: DK, nx: 2});
  // entrance: steps, glazed doors and planter canopy
  caja(CX, 11.9, 0, 0.18, 35, 43.4, 'concreto', CON);
  caja(CX, 11.5, 0.18, 0.36, 35, 43.4, 'concreto', CON);
  ventana('der', 35.4, 38.8, 0.36, 2.65, CX, {vidrio: GLD, marco: DK, nx: 4});
  ventana('der', 39.8, 42.8, 0.8, 2.6, CX, {vidrio: GL, marco: DK, nx: 2});
  caja(CX, 11.92, 2.72, 3.5, 34.72, 44.6, 'concreto', 0xb0aaa1);
  cuad([CX, 2.72, 34.72], [11.92, 2.72, 34.72], [11.92, 2.72, 44.6], [CX, 2.72, 44.6], 'concreto', 0x857e76);
  baranda('der', 34.8, 44.5, 3.5, 11.84, {alto: 0.6, color: DK, cada: 0.3});
  // small canopy lettering, illegible in the photos
  caja(11.92, 11.95, 3.15, 3.27, 37.2, 38.5, 'metal', 0x4a4643);
  caja(11.92, 11.95, 2.94, 3.04, 37.4, 38.4, 'metal', 0x4a4643);
  baranda('der', 35.0, 36.4, 0.18, 11.84, {alto: 0.9, color: 0x77797a, cada: 0.45});
  [[46.8, 49], [50.8, 53.6], [57.2, 60.4], [63.4, 65.6]].forEach((r, i) =>
    ventana('der', r[0], r[1], 0.7, 2.5, CX, {vidrio: tono(i), marco: DK, nx: 2}));

  // ---------- LEFT SIDE (inferred) ----------
  for (let n = 0; n < 5; n++) {
    const y = fy(n);
    for (let k = 0; k < 9; k++) {
      const z = 9.5 + k * 6.3;
      ventana('izq', z, z + 2.4, y + 0.65, y + 2.25, 0.1, {vidrio: tono(n + k), marco: DK});
      if (k % 2 === 0) ventana('izq', z + 3.7, z + 4.2, y + 0.85, y + 2.1, 0.1, {vidrio: GLD, marco: DK, grosor: 0.05});
    }
  }
  for (let k = 0; k < 9; k++)
    ventana('izq', 9.8 + k * 6.3, 11.6 + k * 6.3, 1.0, 2.3, 0.1, {vidrio: GLD, marco: DK});

  // ---------- BACK (inferred) ----------
  for (let n = 0; n < 5; n++) {
    const y = fy(n);
    ventana('fondo', 1.8, 4.0, y + 0.65, y + 2.25, ZB, {vidrio: tono(n), marco: DK});
    ventana('fondo', 5.4, 5.8, y + 0.8, y + 2.1, ZB, {vidrio: GLD, marco: DK, grosor: 0.05});
    ventana('fondo', 7.2, 9.4, y + 0.65, y + 2.25, ZB, {vidrio: tono(n + 2), marco: DK});
  }
  pano('fondo', 4.8, 6.0, 0, 2.2, ZB + 0.02, 'metal', 0x3a3533);
}
