export const medidas = { ancho: 22.7, fondo: 36.7, alto: 19.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e8ea, W2 = 0xdadde0, SILL = 0x55534f, STONE = 0x4b4747, DARK = 0x1d1b1b;
  const CUR = 0x4d3229, GL = 0x3c4146, MAR = 0x2a211d, ROOF = 0x8d8a85;
  const vid = { vidrio: CUR, marco: MAR };
  const lat = { vidrio: GL, marco: MAR };

  // ---------- Ground floor and podium ----------
  caja(0.3, 10.9, 2.0, 4.55, 0.9, 4, 'liso', W);
  caja(0.3, 5.1, 0, 2.0, 1.6, 4, 'liso', DARK);
  caja(0.3, 0.7, 0, 2.0, 0.9, 1.6, 'concreto', STONE);
  caja(5.1, 10.9, 0, 2.0, 0.9, 4, 'liso', W);
  caja(10.9, 13.6, 0, 4.55, 2.0, 4, 'liso', W2);
  caja(13.6, 20.2, 0, 4.55, 1.3, 4, 'liso', W);
  caja(0.3, 3.8, 4.55, 5.9, 0.9, 4, 'liso', W);
  caja(0.3, 3.8, 0, 5.9, 4, 34, 'liso', W);
  techo(0.5, 3.8, 1.1, 33.8, 5.92, 'concreto', 0x9a7a68);
  caja(3.8, 21.9, 0, 4.55, 4, 34.1, 'liso', W);

  // ---------- Upper volumes ----------
  caja(5.3, 16.4, 4.55, 13.7, 0.6, 4, 'liso', W);
  caja(16.4, 19.9, 4.55, 13.7, 1.3, 1.9, 'liso', W);
  caja(16.4, 21.9, 0, 13.7, 1.8, 4, 'liso', W);
  caja(3.8, 21.9, 4.55, 13.7, 4, 34.1, 'liso', W);
  caja(4.1, 9.4, 0, 13.7, 34.1, 35.7, 'liso', W);
  caja(9.4, 16.8, 0, 13.7, 34.1, 36.4, 'liso', W);
  // pier between the long windows and the right bay
  caja(14.8, 16.4, 4.55, 14.5, 0, 1.3, 'liso', W);

  // white bands: [bottom, top]
  const bandas = [[4.55, 6.0], [7.55, 8.85], [10.4, 11.7], [13.25, 13.7]];
  bandas.forEach(([b, t], i) => {
    caja(3.8, 14.8, b, t, 0, 4, 'liso', W);
    caja(16.4, 20.2, b, t, 0.8, 1.85, 'liso', W);
    if (i < 3) {
      caja(3.76, 14.8, t, t + 0.07, -0.06, 0.62, 'concreto', SILL);
      caja(16.4, 20.26, t, t + 0.07, 0.74, 1.82, 'concreto', SILL);
    }
  });

  // front parapets
  caja(3.8, 14.8, 13.7, 14.5, 0, 0.25, 'liso', W);
  caja(3.8, 4.05, 13.7, 14.5, 0.25, 34.1, 'liso', W);
  caja(16.4, 20.2, 13.7, 14.5, 0.8, 1.05, 'liso', W);
  caja(19.95, 20.2, 13.7, 14.5, 1.05, 1.85, 'liso', W);
  caja(20.2, 21.9, 13.7, 14.5, 1.8, 2.05, 'liso', W);
  caja(21.65, 21.9, 13.7, 14.5, 2.05, 3.2, 'liso', W);
  caja(3.76, 16.44, 14.5, 14.56, -0.05, 0.28, 'concreto', SILL);
  caja(16.44, 20.25, 14.5, 14.56, 0.75, 1.08, 'concreto', SILL);
  caja(20.2, 21.95, 14.5, 14.56, 1.75, 2.08, 'concreto', SILL);
  techo(4.05, 21.65, 1.35, 34, 13.72, 'concreto', ROOF);

  // ---------- Main facade windows ----------
  const fr = [0, 0.16, 0.37, 0.45, 0.70, 0.75, 1];
  const pisos = [[6.07, 7.55], [8.92, 10.4], [11.77, 13.25]];
  pisos.forEach(([y0, y1]) => {
    for (let k = 0; k < 6; k++) {
      ventana('frente', 5.35 + 9.4 * fr[k], 5.35 + 9.4 * fr[k + 1], y0, y1, 0.6,
        { vidrio: k % 2 ? 0x57382d : CUR, marco: MAR, grosor: 0.06 });
    }
    ventana('izq', 0.7, 3.7, y0, y1, 5.3, { vidrio: CUR, marco: MAR, nx: 2 });
    const bx = [16.45, 17.75, 18.2, 19.88];
    for (let k = 0; k < 3; k++) ventana('frente', bx[k], bx[k + 1], y0, y1, 1.3, vid);
    ventana('der', 1.32, 1.78, y0, y1, 19.9, vid);
  });

  // corner balcony railings
  [8.92, 11.77].forEach(y => {
    baranda('frente', 3.85, 5.3, y, 0.1, { alto: 0.35, color: DARK, cada: 0.7 });
    baranda('izq', 0.1, 4, y, 3.88, { alto: 0.35, color: DARK, cada: 0.8 });
  });
  baranda('frente', 3.85, 5.3, 6.07, 0.1, { alto: 1.4, color: DARK, cada: 0.16 });
  baranda('izq', 0.1, 0.95, 6.07, 3.88, { alto: 1.4, color: DARK, cada: 0.16 });
  // side terrace railing
  caja(0.26, 3.8, 5.9, 5.97, 0.85, 1.1, 'concreto', SILL);
  baranda('frente', 0.35, 3.75, 5.97, 0.98, { alto: 1.3, color: DARK, cada: 0.17 });
  baranda('izq', 1, 12, 5.9, 0.4, { alto: 1.3, color: DARK, cada: 0.3 });
  baranda('izq', 12, 33.9, 5.9, 0.4, { alto: 1.1, color: DARK, cada: 0.8 });

  // ---------- Ground floor details ----------
  ventana('frente', 0.75, 3.9, 2.95, 4.5, 0.9, { vidrio: 0x38261f, marco: MAR, nx: 3 });
  ventana('frente', 5.2, 9.1, 2.95, 4.5, 0.9, { vidrio: 0x30241f, marco: MAR, nx: 3 });
  caja(0.26, 9.2, 2.86, 2.94, 0.8, 0.95, 'concreto', SILL);
  ventana('frente', 15.4, 19.9, 2.95, 4.5, 1.3, { vidrio: 0x596058, marco: MAR, nx: 6 });
  caja(15.2, 20.1, 2.84, 2.94, 1.12, 1.35, 'concreto', SILL);
  // garage gate
  pano('frente', 0.7, 5.1, 0.02, 2.0, 1.57, 'metal', 0x171717);
  for (let i = 0; i <= 22; i++) {
    const x = 0.75 + i * 0.19;
    caja(x, x + 0.04, 0, 2.0, 1.48, 1.58, 'metal', 0x2b2a2a);
  }
  caja(0.7, 5.1, 1.0, 1.07, 1.47, 1.58, 'metal', 0x2b2a2a);
  // wall lamps
  [2.4, 6.2].forEach(x => caja(x, x + 0.16, 2.3, 2.45, 0.78, 0.92, 'metal', 0x3a3a3a));
  // name on the wall
  aviso('frente', 9.25, 10.8, 3.85, 4.35, 0.87, 'Edificio El Parque', { fondo: W, tinta: 0x4a3a2c });
  aviso('frente', 9.4, 10.65, 3.45, 3.75, 0.87, 'Nº 7A-26', { fondo: W, tinta: 0x4a3a2c });

  // entrance: stairs, recessed door
  for (let i = 0; i < 8; i++) {
    const z = -1.4 + i * 0.28;
    caja(10.9, 13.6, i * 0.2, (i + 1) * 0.2, z, 2.0, 'concreto', 0xb9b5ac);
  }
  ventana('frente', 11.0, 12.7, 1.62, 4.45, 2.0, { vidrio: 0x1c1816, marco: DARK, nx: 3, ny: 2 });
  ventana('frente', 12.7, 13.5, 1.62, 4.45, 2.0, { vidrio: 0x2a211d, marco: DARK });
  for (let i = 0; i < 8; i++) {
    const x = 11.1 + i * 0.32;
    caja(x, x + 0.03, 1.6, 4.45, 1.9, 1.96, 'metal', DARK);
  }
  [10.95, 13.5].forEach(x => {
    for (let i = 0; i < 8; i++) {
      const z = -1.32 + i * 0.28, y = (i + 1) * 0.2;
      caja(x, x + 0.03, y, y + 0.88, z, z + 0.03, 'metal', DARK);
    }
    inclinado(x - 0.02, x + 0.06, 1.08, -1.32, 2.48, 0.67, 'metal', DARK);
    cuad([x, 1.02, -1.32], [x, 1.08, -1.32], [x, 2.48, 0.67], [x, 2.42, 0.67], 'metal', DARK);
  });

  // stone planters against the building
  caja(5.3, 10.85, 0, 1.0, -1.4, 0.95, 'concreto', STONE);
  caja(13.65, 20.2, 0, 1.15, -1.3, 1.35, 'concreto', STONE);
  caja(20.2, 21.8, 0, 1.15, -0.6, 1.85, 'concreto', STONE);
  techo(5.4, 10.75, -1.3, 0.88, 1.02, 'liso', 0x35502a);
  techo(13.75, 20.2, -1.2, 1.28, 1.17, 'liso', 0x35502a);
  techo(20.2, 21.7, -0.5, 1.78, 1.17, 'liso', 0x35502a);
  const verdes = [0x3f6a2e, 0x55803a, 0x2f5426, 0x6b8f48];
  const hoja = (x, y, z, h, dx, w, c) =>
    cuad([x - w, y, z], [x + w, y, z], [x + dx + 0.02, y + h, z], [x + dx - 0.02, y + h, z], 'liso', c);
  for (let i = 0; i < 90; i++) {
    const h = 0.4 + 0.12 * ((i * 7) % 5), dx = (((i * 5) % 7) - 3) * 0.08;
    hoja(5.75 + (i * 4.65) / 89, 0.98, -1.15 + ((i * 3) % 7) * 0.28, h, dx, 0.13, verdes[i % 4]);
  }
  for (let i = 0; i < 110; i++) {
    const h = 0.35 + 0.11 * ((i * 7) % 5), dx = (((i * 5) % 7) - 3) * 0.08;
    hoja(14.1 + (i * 7.2) / 109, 1.12, -0.4 + ((i * 3) % 6) * 0.27, h, dx, 0.13, verdes[i % 4]);
  }

  // ---------- Roof terrace ----------
  const bal = { alto: 0.75, color: 0x34383a, vidrio: 0xa9bcc0 };
  baranda('frente', 3.9, 16.3, 14.56, 0.1, bal);
  baranda('frente', 16.5, 20.1, 14.56, 0.9, bal);
  baranda('frente', 20.2, 21.8, 14.56, 1.9, bal);
  baranda('izq', 0.1, 10, 14.5, 3.92, bal);
  caja(4.05, 14.6, 13.7, 14.4, 0.25, 0.8, 'concreto', 0x6b665e);
  for (let i = 0; i < 100; i++) {
    const h = 0.7 + 0.11 * ((i * 7) % 6), dx = (((i * 5) % 7) - 3) * 0.05;
    hoja(4.3 + (i * 10) / 99, 14.38, 0.35 + ((i * 3) % 4) * 0.12, h, dx, 0.05, [0x6f8a63, 0x87a077, 0x557049][i % 3]);
  }
  caja(20.5, 21.5, 13.7, 14.5, 2.15, 2.9, 'concreto', 0x6b665e);
  for (let i = 0; i < 24; i++)
    hoja(20.65 + (i % 8) * 0.1, 14.48, 2.25 + (i % 3) * 0.25, 0.6 + (i % 4) * 0.15, ((i % 7) - 3) * 0.12, 0.1, verdes[i % 4]);

  // set-back fifth storey
  caja(17, 21.9, 13.7, 17.1, 3.2, 6.5, 'liso', W);
  caja(6, 21.9, 13.7, 17.1, 6.5, 33.2, 'liso', W);
  techo(6.1, 21.8, 6.6, 33.1, 17.12, 'concreto', ROOF);
  caja(17, 21.95, 17.1, 17.2, 3.12, 6.5, 'concreto', SILL);
  caja(5.95, 17, 17.1, 17.2, 6.42, 6.7, 'concreto', SILL);
  ventana('frente', 17.3, 21.5, 13.9, 16.3, 3.2, { vidrio: GL, marco: MAR, nx: 4 });
  ventana('frente', 6.5, 16.6, 13.9, 16.3, 6.5, { vidrio: GL, marco: MAR, nx: 8 });
  // lift / stair core
  caja(14.5, 18, 17.1, 19.1, 8.5, 12.5, 'liso', W);
  caja(14.45, 18.05, 19.1, 19.2, 8.45, 12.55, 'concreto', ROOF);
  ventana('frente', 15.2, 16.2, 17.7, 18.6, 8.5, lat);
  caja(9, 11, 17.1, 18.0, 20, 22, 'concreto', 0xb5b3ae);

  // ---------- Right side ----------
  [7.6, 15.6, 23.4, 31.6].forEach(z => {
    caja(21.7, 22.15, 0, 17.6, z, z + 0.4, 'liso', W);
  });
  const niv = [[3.0, 4.4], [6.05, 7.5], [8.9, 10.35], [11.75, 13.2], [14.75, 16.2]];
  ventana('der', 3.5, 7.2, 14.75, 16.2, 21.9, { vidrio: 0x6d7a80, marco: MAR, nx: 3 });
  caja(21.85, 22.05, 14.62, 14.74, 3.3, 7.4, 'concreto', SILL);
  [6.8, 9.65, 12.5].forEach(y => {
    ventana('der', 3.6, 7.1, y, y + 0.6, 21.9, { vidrio: 0x26282a, marco: MAR, nx: 2 });
    caja(21.85, 22.08, y - 0.12, y - 0.01, 3.4, 7.3, 'concreto', SILL);
    caja(21.85, 22.08, y + 0.61, y + 0.72, 3.4, 7.3, 'liso', W2);
  });
  niv.forEach(([y0, y1]) => {
    [[8.8, 14.8, 5], [17, 22.4, 4], [25, 30.6, 4]].forEach(([a, b, n]) => {
      ventana('der', a, b, y0, y1, 21.9, { vidrio: GL, marco: MAR, nx: n });
      caja(21.85, 22.03, y0 - 0.1, y0 - 0.01, a - 0.1, b + 0.1, 'concreto', SILL);
    });
  });

  // ---------- Left side (inferred) ----------
  niv.forEach(([y0, y1], i) => {
    if (i === 0) return;
    const p = i === 4 ? 6 : 3.8;
    [[8, 12.5, 4], [15, 18, 2], [20.5, 25, 4], [28, 31.5, 3]].forEach(([a, b, n]) => {
      ventana('izq', a, b, y0 + 0.1, y1, p, { vidrio: GL, marco: MAR, nx: n });
      caja(p - 0.12, p + 0.05, y0, y0 + 0.09, a - 0.1, b + 0.1, 'concreto', SILL);
    });
  });

  // ---------- Back (inferred) ----------
  niv.forEach(([y0, y1], i) => {
    if (i === 4) {
      [[7, 11], [12.5, 16], [17.5, 21]].forEach(([a, b]) =>
        ventana('fondo', a, b, y0, y1, 33.2, { vidrio: GL, marco: MAR, nx: 3 }));
      return;
    }
    ventana('fondo', 4.8, 8.8, y0, y1, 35.7, { vidrio: GL, marco: MAR, nx: 3 });
    ventana('fondo', 10, 16.2, y0, y1, 36.4, { vidrio: GL, marco: MAR, nx: 5 });
    ventana('fondo', 17.5, 21.2, y0, y1, 34.1, { vidrio: GL, marco: MAR, nx: 3 });
    caja(9.9, 16.3, y0 - 0.1, y0 - 0.01, 36.35, 36.52, 'concreto', SILL);
    caja(4.7, 8.9, y0 - 0.1, y0 - 0.01, 35.65, 35.82, 'concreto', SILL);
  });
  // rear roof edge
  baranda('fondo', 4.2, 9.4, 13.7, 35.6, { alto: 1.0, color: 0x34383a, cada: 0.5 });
  baranda('fondo', 9.5, 16.7, 13.7, 36.3, { alto: 1.0, color: 0x34383a, cada: 0.5 });
  caja(16.8, 21.9, 13.7, 14.5, 33.85, 34.1, 'liso', W);
}
