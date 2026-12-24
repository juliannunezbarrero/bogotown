export const medidas = { ancho: 24.8, fondo: 35.1, alto: 10.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9eaec, AZUL = 0x3f74c4, OSCURO = 0x243f8f, CELESTE = 0x8fb9e8;
  const CLARO = 0x6fa3e0, NARANJA = 0xe8703a, ROJO = 0xc9432f, AMARILLO = 0xf0c93a;
  const VID = 0x2c3a40, MARCO = 0x3a3f44, GRIS = 0xb9bbbd, LADR = 0xa3523c;

  // flat polygon (4 points in x,y) painted on the front
  const q = (a, b, c, d, z, col) =>
    cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  // curved band: the orange toy tracks of the mural
  const arco = (cx, cy, rx, ry, t0, t1, w, n, z, col) => {
    for (let i = 0; i < n; i++) {
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
      q([cx + rx * Math.cos(a), cy + ry * Math.sin(a)],
        [cx + rx * Math.cos(b), cy + ry * Math.sin(b)],
        [cx + (rx - w) * Math.cos(b), cy + (ry - w) * Math.sin(b)],
        [cx + (rx - w) * Math.cos(a), cy + (ry - w) * Math.sin(a)], z, col);
    }
  };

  // ---------- MASSING ----------
  caja(0.35, 20.2, 0, 8.4, 1.5, 24.0, 'liso', BLANCO);
  caja(20.2, 24.7, 0, 9.0, 0.95, 24.0, 'liso', BLANCO);
  caja(17.85, 24.7, 0, 6.2, 24.0, 34.7, 'concreto', 0xcfcfca);
  // left mural wall, upper mural band, slab band, central pillar, plinth
  caja(0.1, 4.4, 0, 8.8, 0.5, 1.8, 'liso', CLARO);
  caja(4.4, 20.2, 5.7, 8.8, 0.6, 1.8, 'liso', AZUL);
  caja(4.4, 20.2, 3.3, 4.1, 0.8, 1.5, 'liso', CELESTE);
  caja(11.8, 13.4, 0, 5.75, 0.5, 1.5, 'liso', AZUL);
  caja(4.4, 20.2, 0, 0.25, 0.45, 1.5, 'ladrillo', LADR);
  caja(20.2, 24.7, 0, 0.25, 0.85, 0.95, 'ladrillo', LADR);
  // slanted right edge of the left mural wall
  cuad([4.38, 0, 0.5], [4.45, 0, 0.5], [5.1, 5.75, 0.5], [4.38, 5.75, 0.5], 'liso', CLARO);
  cuad([4.45, 0, 0.5], [4.45, 0, 1.5], [5.1, 5.75, 1.5], [5.1, 5.75, 0.5], 'liso', 0x5a8bd0);
  q([4.38, 5.7], [5.1, 5.7], [5.4, 8.8], [4.38, 8.8], 0.5, OSCURO);
  cuad([5.1, 5.7, 0.5], [5.1, 5.7, 0.6], [5.4, 8.8, 0.6], [5.4, 8.8, 0.5], 'liso', OSCURO);

  // ---------- MURAL: LEFT WALL ----------
  q([0.1, 5.9], [4.4, 5.2], [4.4, 8.8], [0.1, 8.8], 0.47, OSCURO);
  q([0.1, 6.6], [2.6, 8.8], [1.4, 8.8], [0.1, 7.7], 0.44, AZUL);
  q([1.8, 6.0], [4.4, 7.4], [4.4, 8.1], [1.6, 6.3], 0.44, 0x4f8fe0);
  const torres = [[0.25, 1.2, 4.6, 0x9cc0ee], [1.35, 2.6, 3.5, 0x4a6fc0], [2.75, 3.9, 2.4, 0xa9c8f0]];
  for (const [a, b, h, col] of torres) {
    q([a, 0.1], [b, 0.1], [b, h], [a, h - 0.4], 0.45, col);
    const filas = Math.floor((h - 0.8) / 0.5);
    rejilla(a + 0.1, b - 0.1, 0.3, 0.3 + filas * 0.5, 3, filas, (x0, x1, y0, y1) => {
      pano('frente', x0, x1, y0, y1, 0.42, 'liso', col === 0x4a6fc0 ? 0xb9d3f5 : 0x4d74c4);
    }, { margenX: 0.06, margenY: 0.1 });
  }
  arco(3.0, 5.0, 1.35, 0.95, 0.3, 5.6, 0.34, 14, 0.39, NARANJA);
  arco(3.0, 5.0, 1.02, 0.62, 0.3, 5.6, 0.1, 14, 0.37, 0xf5b08a);
  q([1.7, 3.0], [3.4, 2.7], [4.2, 3.6], [2.3, 3.8], 0.39, ROJO);
  q([2.1, 3.2], [3.1, 3.0], [3.5, 3.4], [2.5, 3.55], 0.36, 0xf08a5a);
  q([0.4, 6.1], [1.7, 6.0], [1.5, 6.45], [0.7, 6.5], 0.41, 0x4a4650);
  // mural returning on the left side
  pano('izq', 0.5, 1.8, 5.6, 8.8, 0.07, 'liso', OSCURO);

  // ---------- MURAL: UPPER BAND ----------
  q([5.4, 5.7], [7.6, 5.7], [6.6, 8.8], [5.7, 8.8], 0.57, OSCURO);
  q([8.6, 5.7], [10.4, 5.7], [12.0, 8.8], [10.8, 8.8], 0.57, 0x5c97e2);
  q([11.0, 5.7], [14.2, 5.7], [13.2, 8.8], [12.4, 8.8], 0.57, OSCURO);
  q([14.4, 5.7], [15.4, 5.7], [17.0, 8.8], [14.8, 8.8], 0.57, 0x6da5ea);
  q([17.6, 5.7], [20.2, 5.7], [20.2, 7.2], [18.6, 6.6], 0.57, OSCURO);
  arco(7.0, 6.1, 2.3, 1.5, 0.1, 3.0, 0.42, 12, 0.54, NARANJA);
  arco(7.0, 6.1, 1.9, 1.1, 0.1, 3.0, 0.1, 12, 0.52, 0xf6b48e);
  q([5.3, 5.8], [9.2, 5.8], [8.6, 6.15], [5.3, 6.25], 0.53, ROJO);
  // toy car
  q([10.9, 6.2], [12.7, 5.95], [12.9, 6.45], [11.0, 6.8], 0.54, 0x39404e);
  q([11.3, 6.72], [12.3, 6.55], [12.0, 6.95], [11.6, 7.05], 0.52, 0xb8d4ee);
  q([11.1, 6.08], [11.5, 6.02], [11.5, 6.42], [11.1, 6.48], 0.51, ROJO);
  q([12.2, 5.9], [12.6, 5.84], [12.6, 6.24], [12.2, 6.3], 0.51, ROJO);
  // pale comic burst
  q([12.6, 7.4], [14.0, 6.9], [15.0, 7.9], [13.4, 8.5], 0.54, 0xb9c9dc);
  // flames on the right
  q([14.8, 5.8], [17.0, 5.8], [19.6, 8.2], [18.8, 8.2], 0.54, NARANJA);
  q([16.4, 5.75], [18.4, 5.75], [20.1, 7.6], [19.4, 7.5], 0.52, ROJO);
  q([15.7, 6.9], [16.6, 6.9], [18.6, 8.7], [17.9, 8.7], 0.53, 0xf08b4c);
  q([15.7, 5.95], [16.5, 5.95], [18.3, 7.6], [17.9, 7.6], 0.5, 0xf6b07a);
  aviso('frente', 7.9, 10.7, 7.35, 8.35, 0.5, 'pepeganga', { fondo: AZUL, tinta: 0xffffff });
  // coping
  caja(0.1, 20.2, 8.8, 8.9, 0.5, 1.8, 'metal', 0x4a5568);

  // ---------- CENTRAL PILLAR ----------
  q([11.85, 0.3], [12.6, 0.3], [12.4, 2.2], [11.85, 2.6], 0.47, CELESTE);
  q([12.7, 0.3], [13.35, 0.3], [13.35, 1.9], [12.8, 1.7], 0.47, OSCURO);
  arco(12.6, 3.6, 0.68, 1.1, -1.4, 3.4, 0.26, 10, 0.45, NARANJA);
  q([12.0, 1.2], [12.5, 1.0], [13.2, 2.7], [12.8, 2.8], 0.44, AMARILLO);
  q([12.1, 4.7], [13.2, 4.9], [13.0, 5.5], [12.2, 5.3], 0.45, ROJO);
  rejilla(11.9, 12.5, 0.4, 2.0, 2, 4, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.42, 'liso', 0x3f6cc0);
  }, { margenX: 0.06, margenY: 0.08 });

  // ---------- RECESSED GLAZING ----------
  ventana('frente', 5.15, 11.75, 4.15, 5.65, 1.48, { vidrio: VID, marco: MARCO, nx: 5, ny: 1 });
  ventana('frente', 13.45, 20.1, 4.15, 5.65, 1.48, { vidrio: VID, marco: MARCO, nx: 5, ny: 1 });
  // ground floor: left bay with the entrance
  ventana('frente', 4.95, 8.0, 0.27, 3.28, 1.48, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  ventana('frente', 8.0, 9.7, 0.27, 2.6, 1.46, { vidrio: 0x35464c, marco: 0xa8adb0, nx: 2, ny: 1, saliente: 0.09 });
  ventana('frente', 8.0, 9.7, 2.6, 3.28, 1.48, { vidrio: VID, marco: MARCO });
  ventana('frente', 9.7, 11.75, 0.27, 3.28, 1.48, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  for (const x of [8.8, 8.96]) caja(x - 0.02, x + 0.02, 1.0, 1.8, 1.33, 1.47, 'metal', 0xc8ccd0);
  // ground floor: right bay
  ventana('frente', 13.45, 17.0, 0.27, 3.28, 1.48, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  ventana('frente', 17.0, 20.1, 0.27, 3.28, 1.48, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  // window graphics
  q([9.8, 2.7], [10.5, 3.2], [11.6, 0.9], [10.9, 0.4], 1.38, NARANJA);
  q([10.1, 2.6], [10.4, 2.85], [11.35, 0.95], [11.05, 0.7], 1.35, AMARILLO);
  pano('frente', 14.6, 16.6, 0.35, 1.0, 1.38, 'liso', 0xc98a4a);
  pano('frente', 19.1, 20.0, 0.9, 2.5, 1.38, 'liso', ROJO);
  // slim steel columns between the bays
  for (const x of [8.0, 17.0]) caja(x - 0.09, x + 0.09, 0.25, 5.7, 1.25, 1.5, 'metal', 0xc4ccd4);

  // ---------- WHITE SECTION ----------
  ventana('frente', 21.8, 24.4, 0.3, 3.2, 0.93, { vidrio: VID, marco: 0xd5d7d9, nx: 3, ny: 1 });
  pano('frente', 21.87, 24.33, 0.37, 0.95, 0.84, 'liso', AMARILLO);
  aviso('frente', 21.2, 24.3, 4.6, 5.6, 0.91, 'pepeganga', { fondo: BLANCO, tinta: 0x2565b8 });
  pano('frente', 20.2, 24.7, 3.45, 3.52, 0.92, 'liso', 0xc8cacc);
  pano('frente', 20.2, 24.7, 6.3, 6.35, 0.92, 'liso', 0xd2d4d6);
  caja(20.2, 24.7, 9.0, 9.1, 0.9, 1.2, 'metal', 0x9a9da0);

  // ---------- LEFT SIDE ----------
  caja(0.1, 0.35, 0, 0.9, 1.8, 24.0, 'concreto', GRIS);
  caja(0.1, 0.35, 7.0, 8.55, 1.8, 24.0, 'liso', 0xdfe1e2);
  const n = 5, paso = 22.2 / n;
  for (let i = 0; i <= n; i++) {
    const z = 1.8 + i * paso;
    const a = Math.min(Math.max(z - 0.25, 1.8), 23.5);
    caja(0.1, 0.35, 0.9, 7.0, a, a + 0.5, 'liso', BLANCO);
  }
  for (let i = 0; i < n; i++) {
    const a = 1.8 + i * paso + (i === 0 ? 0.55 : 0.3), b = 1.8 + (i + 1) * paso - (i === n - 1 ? 0.55 : 0.3);
    ventana('izq', a, b, 1.0, 3.8, 0.34, { vidrio: 0x5a5f4c, marco: MARCO, nx: 4, ny: 2 });
    ventana('izq', a, b, 4.1, 6.9, 0.34, { vidrio: 0x4b5550, marco: MARCO, nx: 4, ny: 2 });
    // yellowish panels in the grid
    const w = (b - a) / 4;
    pano('izq', a + w + 0.08, a + 2 * w - 0.08, 4.25, 5.4, 0.26, 'liso', 0xc9a94e);
    pano('izq', a + 3 * w + 0.08, b - 0.12, 2.5, 3.65, 0.26, 'liso', 0xc9a94e);
  }

  // ---------- RIGHT SIDE (party wall) ----------
  for (let i = 1; i < 6; i++) {
    pano('der', 0.95 + i * 3.85 - 0.04, 0.95 + i * 3.85 + 0.04, 0.1, 8.9, 24.72, 'liso', 0xc6c8ca);
  }
  pano('der', 0.95, 24.0, 4.4, 4.5, 24.73, 'liso', 0xc6c8ca);

  // ---------- BACK ----------
  rejilla(1.0, 17.2, 4.6, 6.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 24.0, { vidrio: 0x3b484e, marco: MARCO, nx: 3 });
  }, { margenX: 0.5, margenY: 0.1 });
  pano('fondo', 7.0, 10.4, 0, 3.2, 24.04, 'metal', 0x7d8388);
  pano('fondo', 12.6, 13.6, 0, 2.2, 24.04, 'metal', 0x5d6368);
  // rear wing
  rejilla(18.2, 24.4, 3.7, 5.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 34.7, { vidrio: 0x3b484e, marco: MARCO, nx: 2 });
  }, { margenX: 0.3, margenY: 0.05 });
  pano('fondo', 19.6, 22.6, 0, 3.0, 34.74, 'metal', 0x7d8388);
  rejilla(25.0, 34.2, 3.7, 5.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 17.85, { vidrio: 0x3b484e, marco: MARCO, nx: 2 });
  }, { margenX: 0.5, margenY: 0.05 });
  techo(18.05, 24.5, 24.0, 34.5, 6.23, 'concreto', 0x8f8f8b);
  caja(17.85, 18.05, 6.2, 6.5, 24.0, 34.7, 'concreto', GRIS);
  caja(24.5, 24.7, 6.2, 6.5, 24.0, 34.7, 'concreto', GRIS);
  caja(18.05, 24.5, 6.2, 6.5, 34.5, 34.7, 'concreto', GRIS);

  // ---------- GABLED ROOF, ridge running to the back ----------
  const xl = 0.4, xr = 20.15, xm = 11.4, ye = 8.45, yr = 10.4, zf = 1.85, zb = 23.95;
  const TEJA = 0x8b7568;
  cuad([xl, ye, zf], [xm, yr, zf], [xm, yr, zb], [xl, ye, zb], 'metal', TEJA);
  cuad([xm, yr, zf], [xr, ye, zf], [xr, ye, zb], [xm, yr, zb], 'metal', TEJA);
  for (const z of [zf, zb]) {
    cuad([xl, 8.35, z], [xm, 8.35, z], [xm, yr, z], [xl, ye, z], 'liso', BLANCO);
    cuad([xm, 8.35, z], [xr, 8.35, z], [xr, ye, z], [xm, yr, z], 'liso', BLANCO);
  }
  // dark trim along the front gable
  cuad([xl, ye - 0.1, 1.82], [xm, yr - 0.16, 1.82], [xm, yr + 0.02, 1.82], [xl, ye + 0.04, 1.82], 'metal', 0x4c4a4a);
  cuad([xm, yr - 0.16, 1.82], [xr, ye - 0.1, 1.82], [xr, ye + 0.04, 1.82], [xm, yr + 0.02, 1.82], 'metal', 0x4c4a4a);
  caja(xm - 0.15, xm + 0.15, yr - 0.12, yr + 0.06, zf, zb, 'metal', 0x6f5d53);
  // translucent roof strips
  const yL = x => ye + (yr - ye) * (x - xl) / (xm - xl) + 0.04;
  const yR = x => ye + (yr - ye) * (xr - x) / (xr - xm) + 0.04;
  for (let i = 0; i < 4; i++) {
    const z = 4.5 + i * 5;
    cuad([3, yL(3), z], [9.5, yL(9.5), z], [9.5, yL(9.5), z + 0.9], [3, yL(3), z + 0.9], 'liso', 0xc3cbd0);
    cuad([13, yR(13), z], [18.2, yR(18.2), z], [18.2, yR(18.2), z + 0.9], [13, yR(13), z + 0.9], 'liso', 0xc3cbd0);
  }

  // ---------- FLAT ROOF OF THE WHITE SECTION ----------
  techo(20.4, 24.5, 1.2, 23.8, 9.03, 'concreto', 0x94948f);
  caja(20.2, 20.4, 9.0, 9.3, 1.2, 24.0, 'liso', BLANCO);
  caja(24.5, 24.7, 9.0, 9.3, 1.2, 24.0, 'liso', BLANCO);
  caja(20.4, 24.5, 9.0, 9.3, 23.8, 24.0, 'liso', BLANCO);
  caja(21.4, 23.0, 9.0, 9.9, 9.0, 10.4, 'metal', 0xa9adb0);
  caja(21.4, 23.0, 9.0, 9.9, 12.0, 13.4, 'metal', 0xa9adb0);
}
