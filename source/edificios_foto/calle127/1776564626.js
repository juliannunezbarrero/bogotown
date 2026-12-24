export const medidas = { ancho: 13.3, fondo: 18.2, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROSA = 0xd8cdc6, CREMA = 0xdfcb94, OLIVA = 0x4b5a2c, NEGRO = 0x25302a;
  const GARAJE = 0x1d382e, TEJA = 0x865a47, TEJA2 = 0xa57560, ROJO = 0x9a4636;
  const VID = 0x54626a, PERSIANA = 0xb4b7ae, ALERO = 0xcfc4b0, MADERA = 0x4a372b;
  const X0 = 2.2, XM = 6.88, X1 = 11.6, ZB = 13.1, H = 7.6;

  // tiled slope with barrel ribs
  const tejado = (x0, x1, z0, y0, z1, y1) => {
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', TEJA);
    const n = Math.max(2, Math.round((x1 - x0) / 0.28));
    const d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d + d * 0.2, b = a + d * 0.6, m = (a + b) / 2, h = 0.07;
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'liso', TEJA2);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'liso', TEJA2);
    }
  };
  // diagonal lattice
  const rombos = (a0, a1, y0, y1, p, nx, ny, color) => {
    const t = 0.018;
    rejilla(a0, a1, y0, y1, nx, ny, (u0, u1, v0, v1) => {
      cuad([u0 - t, v0, p], [u0 + t, v0, p], [u1 + t, v1, p], [u1 - t, v1, p], 'liso', color);
      cuad([u1 - t, v0, p], [u1 + t, v0, p], [u0 + t, v1, p], [u0 - t, v1, p], 'liso', color);
    }, { margenX: 0, margenY: 0 });
  };

  // ---------- MAIN VOLUME: two mirrored houses ----------
  caja(X0, XM, 0, 2.35, 0.6, ZB, 'liso', ROSA);
  caja(XM, X1, 0, 2.35, 0.6, ZB, 'liso', CREMA);
  caja(X0, XM, 2.35, H, 0, ZB, 'concreto', ROSA);
  caja(XM, X1, 2.35, H, 0, ZB, 'concreto', CREMA);
  // ground floor side piers
  caja(X0, X0 + 0.25, 0, 2.35, 0.05, 0.6, 'liso', ROSA);
  caja(X1 - 0.15, X1, 0, 2.35, 0.05, 0.6, 'liso', CREMA);
  // party line and downpipe
  caja(XM - 0.03, XM + 0.03, 2.35, 7.5, -0.05, 0, 'liso', 0xb9ae9c);

  // ---------- GARAGES ----------
  caja(X0 + 0.25, X1 - 0.15, 2.17, 2.35, 0.4, 0.6, 'liso', 0x182c25);
  caja(XM - 0.12, XM + 0.12, 0, 2.17, 0.4, 0.6, 'liso', 0x24443a);
  const hojas = [
    [2.5, 3.55], [3.6, 4.62], [4.67, 5.68], [5.73, 6.74],
    [7.02, 7.85], [7.9, 8.75], [9.8, 10.58], [10.63, 11.42]
  ];
  hojas.forEach(([a, b], i) => {
    caja(a, b, 0.04, 2.15, 0.52, 0.6, 'liso', GARAJE);
    rejilla(a + 0.06, b - 0.06, 0.12, 2.08, 2, 3, (u0, u1, v0, v1, c, f) => {
      if (f === 2 && (i === 1 || i === 2)) return;
      pano('frente', u0 + 0.04, u1 - 0.04, v0 + 0.05, v1 - 0.05, 0.505, 'liso', 0x284a3d);
    }, { margenX: 0, margenY: 0 });
  });
  ventana('frente', 4.05, 4.5, 1.6, 1.95, 0.52, { vidrio: VID, marco: 0x16291f, grosor: 0.04, saliente: 0.03 });
  ventana('frente', 4.85, 5.3, 1.6, 1.95, 0.52, { vidrio: VID, marco: 0x16291f, grosor: 0.04, saliente: 0.03 });
  // open garage leaf (dark opening)
  pano('frente', 8.78, 9.78, 0, 2.17, 0.59, 'liso', 0x11110f);
  caja(8.76, 8.82, 0, 2.17, 0.5, 0.6, 'liso', GARAJE);
  caja(9.74, 9.8, 0, 2.17, 0.5, 0.6, 'liso', GARAJE);

  // ---------- LEFT HOUSE WINDOWS ----------
  ventana('frente', 3.5, 5.02, 6.2, 7.4, 0, { vidrio: 0x68757a, marco: OLIVA, grosor: 0.08, saliente: 0.08 });
  ventana('frente', 5.02, 5.8, 6.2, 7.4, 0, { vidrio: VID, marco: OLIVA, grosor: 0.08, saliente: 0.08, nx: 4, ny: 5 });
  caja(2.45, 5.85, 6.08, 6.17, -0.1, 0, 'liso', OLIVA);
  // lower box window with security bars
  caja(2.45, 5.85, 3.45, 5.08, -0.18, 0, 'liso', OLIVA);
  ventana('frente', 2.5, 5.0, 3.55, 5.0, -0.18, { vidrio: 0x7a807c, marco: OLIVA, grosor: 0.07, saliente: 0.05, nx: 2 });
  ventana('frente', 5.0, 5.8, 3.55, 5.0, -0.18, { vidrio: VID, marco: OLIVA, grosor: 0.07, saliente: 0.05, nx: 4, ny: 5 });
  for (let i = 1; i < 16; i++) {
    const x = 2.5 + i * 2.5 / 16;
    caja(x - 0.012, x + 0.012, 3.58, 4.97, -0.25, -0.18, 'metal', 0x59604a);
  }
  caja(2.53, 4.97, 4.24, 4.28, -0.25, -0.18, 'metal', 0x59604a);
  caja(2.38, 5.9, 3.38, 3.47, -0.26, 0, 'liso', OLIVA);

  // ---------- RIGHT HOUSE WINDOWS ----------
  ventana('frente', 7.95, 8.6, 6.2, 7.4, 0, { vidrio: VID, marco: NEGRO, grosor: 0.08, saliente: 0.08, nx: 3, ny: 5 });
  ventana('frente', 8.6, 10.3, 6.2, 7.4, 0, { vidrio: 0x8b918c, marco: NEGRO, grosor: 0.08, saliente: 0.08, nx: 2 });
  caja(7.9, 11.5, 6.08, 6.17, -0.1, 0, 'liso', NEGRO);
  caja(7.95, 11.35, 3.45, 5.08, -0.18, 0, 'liso', NEGRO);
  ventana('frente', 8.0, 8.92, 3.55, 5.0, -0.18, { vidrio: VID, marco: NEGRO, grosor: 0.07, saliente: 0.05, nx: 4, ny: 5 });
  ventana('frente', 8.92, 11.3, 3.55, 5.0, -0.18, { vidrio: PERSIANA, marco: NEGRO, grosor: 0.07, saliente: 0.05, nx: 2 });
  rombos(9.0, 10.07, 3.65, 4.92, -0.2, 5, 5, 0x7d8178);
  rombos(10.15, 11.22, 3.95, 4.92, -0.2, 5, 4, 0x8d9188);
  caja(7.9, 11.42, 3.38, 3.47, -0.26, 0, 'liso', NEGRO);

  // vertical timber slats under the windows
  [3.4, 4.95, 5.8].forEach(x => caja(x - 0.04, x + 0.04, 5.35, 6.1, -0.06, 0, 'liso', OLIVA));
  [3.2, 4.9, 5.8].forEach(x => caja(x - 0.04, x + 0.04, 2.7, 3.4, -0.06, 0, 'liso', OLIVA));
  [8.0, 8.85, 10.4, 11.3].forEach(x => caja(x - 0.04, x + 0.04, 5.35, 6.1, -0.06, 0, 'liso', NEGRO));
  [8.05, 8.97, 10.55].forEach(x => caja(x - 0.04, x + 0.04, 2.7, 3.4, -0.06, 0, 'liso', NEGRO));

  // floodlights
  caja(2.8, 3.12, 7.1, 7.32, -0.2, 0, 'metal', 0x2b2b29);
  caja(7.02, 7.28, 6.15, 6.35, -0.18, 0, 'metal', 0x2b2b29);

  // ---------- MAIN ROOF ----------
  caja(X0 - 0.25, X1 + 0.25, 7.5, 7.62, -0.5, 0, 'liso', ALERO);
  for (let i = 0; i < 13; i++) {
    const x = 2.2 + i * 0.775;
    caja(x, x + 0.09, 7.38, 7.5, -0.42, 0, 'liso', MADERA);
  }
  tejado(X0 - 0.25, X1 + 0.25, -0.52, 7.64, 6.55, 9.1);
  tejado(X0 - 0.25, X1 + 0.25, 13.15, 7.64, 6.55, 9.1);
  caja(X0 - 0.25, X1 + 0.25, 9.04, 9.2, 6.43, 6.67, 'liso', TEJA2);
  // tile ends along the front eave
  for (let i = 0; i < 35; i++) {
    const x = 1.99 + i * 0.283;
    caja(x, x + 0.17, 7.6, 7.71, -0.57, -0.45, 'liso', i % 3 ? TEJA2 : 0x75493a);
  }
  // gable ends
  [[X0, ROSA], [X1, CREMA]].forEach(([x, c]) => {
    cuad([x, 7.6, 0], [x, 7.74, 0], [x, 9.1, 6.55], [x, 7.6, 6.55], 'concreto', c);
    cuad([x, 7.6, 6.55], [x, 9.1, 6.55], [x, 7.66, 13.1], [x, 7.6, 13.1], 'concreto', c);
  });
  // chimney
  caja(6.4, 7.15, 7.6, 9.12, 2.2, 3.0, 'concreto', 0xb39c84);
  caja(6.3, 7.25, 9.12, 9.24, 2.1, 3.1, 'liso', TEJA);
  caja(6.42, 7.13, 9.24, 9.4, 2.22, 2.98, 'liso', 0x6d4638);

  // ---------- RECESSED SIDE WINGS WITH RAISED ENTRANCES ----------
  const ala = (x0, x1, color, marco, puerta) => {
    const zf = 4, piso = 2.4, xc = (x0 + x1) / 2;
    caja(x0, x1, 0, 7.25, zf, ZB, 'concreto', color);
    // stairs
    const n = 13, zi = 0.4, dz = 2.5 / n;
    for (let i = 0; i < n; i++) {
      caja(x0, x1, i * piso / n, (i + 1) * piso / n, zi + i * dz, zf, 'liso', i % 2 ? ROJO : 0xa65040);
    }
    // arched door
    const r = 0.52, ya = 4.1;
    caja(xc - r - 0.08, xc - r, piso, ya, zf - 0.08, zf, 'liso', marco);
    caja(xc + r, xc + r + 0.08, piso, ya, zf - 0.08, zf, 'liso', marco);
    pano('frente', xc - r, xc + r, piso, ya, zf - 0.02, 'liso', puerta);
    for (let i = 0; i < 6; i++) {
      const a = Math.PI * i / 6, b = Math.PI * (i + 1) / 6;
      const R = r + 0.08, z = zf - 0.03;
      const P = (q, t, zz) => [xc + q * Math.cos(t), ya + q * Math.sin(t), zz];
      cuad(P(0.01, a, z), P(r, a, z), P(r, b, z), P(0.01, b, z), 'liso', puerta);
      cuad(P(r, a, z - 0.03), P(R, a, z - 0.03), P(R, b, z - 0.03), P(r, b, z - 0.03), 'liso', marco);
    }
    rombos(xc - r + 0.06, xc + r - 0.06, piso + 0.15, ya, zf - 0.035, 4, 6, 0x7a6a4c);
    // tiled canopy over the door
    caja(x0, x1, 4.88, 4.98, 3.15, zf, 'liso', MADERA);
    tejado(x0, x1, 3.05, 4.99, zf, 5.42);
    // upper window
    ventana('frente', xc - 0.65, xc + 0.65, 5.75, 7.0, zf, { vidrio: VID, marco: marco, grosor: 0.08, saliente: 0.07, nx: 4, ny: 4 });
    // roof
    caja(x0, x1, 7.17, 7.27, 3.6, zf, 'liso', ALERO);
    tejado(x0, x1, 3.55, 7.29, 8.3, 8.2);
    tejado(x0, x1, ZB, 7.27, 8.3, 8.2);
    const xe = x0 < 5 ? x0 : x1;
    cuad([xe, 7.25, zf], [xe, 7.37, zf], [xe, 8.2, 8.3], [xe, 7.25, 8.3], 'concreto', color);
    cuad([xe, 7.25, 8.3], [xe, 8.2, 8.3], [xe, 7.27, ZB], [xe, 7.25, ZB], 'concreto', color);
  };
  ala(0.03, X0, ROSA, OLIVA, 0x2c2a20);
  ala(X1, 13.17, CREMA, NEGRO, 0x2a241b);

  // boundary walls beside the stairs
  caja(0.03, 0.2, 0, 1.5, 0.3, 1.6, 'concreto', 0xc9c0b2);
  caja(0.03, 0.2, 0, 4.9, 1.6, 4, 'concreto', 0xc9c0b2);
  caja(13.0, 13.17, 0, 1.6, 0.3, 1.3, 'concreto', CREMA);
  caja(13.0, 13.17, 0, 5.7, 1.3, 4, 'concreto', CREMA);

  // black iron gate at the right entrance
  baranda('frente', X1, 13.0, 1.85, 2.35, { alto: 1.8, color: 0x171918, cada: 0.12 });
  caja(X1, X1 + 0.06, 1.8, 3.7, 2.32, 2.38, 'metal', 0x171918);
  caja(12.94, 13.0, 1.8, 3.7, 2.32, 2.38, 'metal', 0x171918);
  // handrail on the left stair landing
  caja(0.2, 0.26, 2.4, 3.3, 2.9, 2.96, 'metal', OLIVA);

  // ---------- REAR ANNEX ----------
  caja(2.25, 7.75, 0, 5.0, ZB, 17.95, 'concreto', 0xd0c5b8);
  caja(2.25, 7.75, 5.0, 5.2, 17.8, 17.95, 'liso', ALERO);
  caja(2.25, 2.4, 5.0, 5.2, ZB, 17.8, 'liso', ALERO);
  caja(7.6, 7.75, 5.0, 5.2, ZB, 17.8, 'liso', ALERO);
  techo(2.4, 7.6, ZB, 17.8, 5.02, 'concreto', 0x8f8a82);
  [[2.9, 4.5], [5.4, 7.0]].forEach(([a, b]) => {
    ventana('fondo', a, b, 3.4, 4.6, 17.95, { vidrio: VID, marco: OLIVA, nx: 2 });
    ventana('fondo', a, b, 0.9, 2.1, 17.95, { vidrio: VID, marco: OLIVA, nx: 2 });
    ventana('fondo', a, b, 6.0, 7.1, ZB, { vidrio: VID, marco: OLIVA, nx: 2 });
  });
  ventana('der', 14.6, 16.2, 3.4, 4.6, 7.75, { vidrio: VID, marco: NEGRO, nx: 2 });

  // rear facade of the right house
  ventana('fondo', 8.5, 10.7, 6.0, 7.2, ZB, { vidrio: VID, marco: NEGRO, nx: 3 });
  ventana('fondo', 8.5, 10.7, 3.4, 4.8, ZB, { vidrio: VID, marco: NEGRO, nx: 3 });
  ventana('fondo', 8.7, 10.5, 0.1, 2.2, ZB, { vidrio: VID, marco: NEGRO, nx: 2 });
  ventana('fondo', 11.95, 12.8, 6.0, 7.0, ZB, { vidrio: VID, marco: NEGRO });
  ventana('fondo', 0.6, 1.6, 6.0, 7.0, ZB, { vidrio: VID, marco: OLIVA });
}
