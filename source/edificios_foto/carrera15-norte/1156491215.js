export const medidas = { ancho: 17.5, fondo: 23.9, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e9e6, W2 = 0xdcdddb, GR = 0x9a9da0, AZ = 0x3a4d60, AZ2 = 0x2b3a49;
  const ROJO = 0xc4402f, AMA = 0xe9b250, OSC = 0x2a2a2c, VID = 0x39444a, LAD = 0x8c4a38;
  const CEM = 0xa39e94, BLANCO = 0xf4f4f2;

  // ---------- Ground floor massing (steps follow the slanted left boundary) ----------
  caja(0.27, 17.4, 0, 3.6, 1.2, 8, 'liso', W);
  caja(0.57, 17.4, 0, 3.6, 8, 16.85, 'liso', W);
  caja(0.8, 16.45, 0, 3.6, 16.85, 23.75, 'liso', W);
  // front strip with real recesses
  caja(0.07, 5.1, 0, 3.6, 0, 1.2, 'liso', W);
  caja(7.05, 13.25, 0, 3.6, 0, 1.2, 'liso', W);
  caja(16.2, 17.4, 0, 3.6, 0, 1.2, 'liso', W);
  caja(5.1, 7.05, 2.65, 3.6, 0, 1.2, 'liso', W);
  caja(13.25, 16.2, 2.65, 3.6, 0, 1.2, 'liso', W);
  caja(5.1, 7.05, 0, 0.3, 0, 1.2, 'concreto', CEM);
  caja(13.25, 16.2, 0, 0.18, 0, 1.2, 'concreto', CEM);
  // recess ceilings
  cuad([5.1, 2.65, 0], [7.05, 2.65, 0], [7.05, 2.65, 1.2], [5.1, 2.65, 1.2], 'liso', W2);
  cuad([13.25, 2.65, 0], [16.2, 2.65, 0], [16.2, 2.65, 1.2], [13.25, 2.65, 1.2], 'liso', W2);

  // ---------- Projecting fascia ----------
  caja(0.07, 10.85, 2.65, 3.38, -0.6, 0, 'liso', AMA);
  caja(0.07, 10.85, 3.38, 3.6, -0.68, 0, 'metal', 0xb9bdc0);
  caja(10.85, 17.4, 2.65, 3.55, -0.6, 0, 'liso', W);
  caja(10.85, 17.4, 3.55, 3.63, -0.65, 0, 'liso', W2);
  cuad([0.07, 2.65, -0.6], [17.4, 2.65, -0.6], [17.4, 2.65, 0], [0.07, 2.65, 0], 'liso', 0xcfcfcb);
  for (const x of [12.7, 15.05]) pano('frente', x, x + 0.03, 2.65, 3.55, -0.61, 'liso', 0xa9aaa8);

  // Diagonal red and yellow stripes
  const raya = (x) => {
    if (x < 0.07 || x + 0.9 > 10.85) return;
    cuad([x, 2.67, -0.62], [x + 0.42, 2.67, -0.62], [x + 0.9, 3.36, -0.62], [x + 0.48, 3.36, -0.62], 'liso', ROJO);
  };
  for (const x of [0.08, 3.1, 3.95, 4.8, 5.6, 8.35, 9.15, 9.94]) raya(x);
  // Logos
  for (const x of [0.8, 6.15]) {
    aviso('frente', x, x + 2.5, 2.86, 3.33, -0.64, 'la rebaja plus', { fondo: 0xf0c46c, tinta: 0xb8281f });
    aviso('frente', x + 0.1, x + 2.4, 2.69, 2.86, -0.64, 'MINIMARKET DROGUERIA', { fondo: 0xf0c46c, tinta: 0x3a2a22 });
  }

  // ---------- Barred shop windows ----------
  const reja = (a, b, y0, y1, n, z) => {
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, z, 0, 'metal', BLANCO);
    }
    for (const y of [y0, (y0 + y1) / 2 - 0.25, y1 - 0.03])
      caja(a, b, y, y + 0.03, z - 0.005, 0, 'metal', BLANCO);
  };
  ventana('frente', 1.35, 4.3, 0.6, 2.6, 0, { vidrio: VID, marco: W2, nx: 3, ny: 1, saliente: 0.04 });
  ventana('frente', 7.2, 10.2, 0.55, 2.6, 0, { vidrio: VID, marco: W2, nx: 3, ny: 1, saliente: 0.04 });
  // posters behind the bars
  pano('frente', 7.35, 8.15, 1.85, 2.5, -0.05, 'liso', 0xf0c63c);
  pano('frente', 7.45, 8.05, 2.0, 2.2, -0.055, 'liso', 0xd8452f);
  pano('frente', 7.3, 8.1, 0.9, 1.55, -0.05, 'liso', 0xa9c6e0);
  pano('frente', 8.3, 9.0, 0.65, 1.35, -0.05, 'liso', 0xc93636);
  pano('frente', 8.42, 8.88, 0.85, 1.2, -0.055, 'liso', 0xf3e6e2);
  pano('frente', 9.05, 9.9, 0.65, 1.3, -0.05, 'liso', 0xe4e2da);
  pano('frente', 2.8, 3.95, 0.68, 1.5, -0.05, 'liso', 0xb9bfc2);
  for (const [a, b] of [[1.4, 4.25], [7.25, 10.15]]) {
    pano('frente', a, b, 1.62, 1.8, -0.06, 'liso', 0xe0913a);
    for (let x = a + 0.1; x < b - 0.2; x += 0.3)
      cuad([x, 1.62, -0.065], [x + 0.1, 1.62, -0.065], [x + 0.18, 1.8, -0.065], [x + 0.08, 1.8, -0.065], 'liso', ROJO);
  }
  reja(1.4, 4.25, 0.6, 2.6, 20, -0.1);
  reja(7.25, 10.15, 0.55, 2.6, 20, -0.1);

  // ---------- Recessed pharmacy entrance ----------
  ventana('frente', 5.2, 6.95, 0.3, 2.6, 1.2, { vidrio: 0x2c3336, marco: 0xc9cbca, nx: 2, ny: 1 });
  for (let i = 0; i < 6; i++) // folded grille at the left jamb
    caja(5.1, 5.14, 0.3, 2.62, 0.1 + i * 0.17, 0.13 + i * 0.17, 'metal', BLANCO);

  // Access ramp and white railing
  caja(4.4, 6.9, 0, 0.3, -1.4, 0, 'concreto', CEM);
  cuad([6.9, 0.3, -1.4], [8.9, 0.02, -1.4], [8.9, 0.02, 0], [6.9, 0.3, 0], 'concreto', CEM);
  cuad([6.9, 0, -1.4], [8.9, 0, -1.4], [8.9, 0.02, -1.4], [6.9, 0.3, -1.4], 'concreto', 0x8f8a81);
  const ZB = -1.32;
  const suelo = (x) => x <= 6.9 ? 0.3 : 0.3 - 0.28 * (x - 6.9) / 2;
  for (const x of [4.7, 5.8, 6.9, 7.8, 8.75])
    caja(x - 0.03, x + 0.03, 0, suelo(x) + 0.92, ZB - 0.03, ZB + 0.03, 'metal', BLANCO);
  for (const h of [0.48, 0.86]) {
    caja(4.7, 6.9, 0.3 + h, 0.36 + h, ZB - 0.03, ZB + 0.03, 'metal', BLANCO);
    const y0 = suelo(6.9) + h, y1 = suelo(8.75) + h;
    cuad([6.9, y0, ZB - 0.03], [8.75, y1, ZB - 0.03], [8.75, y1 + 0.06, ZB - 0.03], [6.9, y0 + 0.06, ZB - 0.03], 'metal', BLANCO);
    cuad([6.9, y0 + 0.06, ZB - 0.03], [8.75, y1 + 0.06, ZB - 0.03], [8.75, y1 + 0.06, ZB + 0.03], [6.9, y0 + 0.06, ZB + 0.03], 'metal', BLANCO);
  }

  // ---------- Brick-framed door with white grille ----------
  caja(11.15, 11.37, 0.12, 2.62, -0.05, 0, 'ladrillo', LAD);
  caja(12.3, 12.5, 0.12, 2.62, -0.05, 0, 'ladrillo', LAD);
  caja(11.15, 12.5, 0, 0.14, -0.15, 0, 'ladrillo', LAD);
  pano('frente', 11.37, 12.3, 0.14, 2.62, -0.02, 'vidrio', 0x4a4642);
  cuad([11.37, 2.3, -0.045], [11.62, 2.62, -0.045], [11.37, 2.62, -0.045], [11.37, 2.46, -0.045], 'ladrillo', LAD);
  cuad([12.3, 2.3, -0.045], [12.3, 2.46, -0.045], [12.3, 2.62, -0.045], [12.05, 2.62, -0.045], 'ladrillo', LAD);
  for (let i = 0; i <= 8; i++) {
    const x = 11.4 + i * 0.108;
    caja(x - 0.012, x + 0.012, 0.16, 2.55, -0.08, 0, 'metal', BLANCO);
  }
  for (const y of [0.16, 0.85, 1.35, 2.05, 2.5])
    caja(11.37, 12.3, y, y + 0.045, -0.085, 0, 'metal', BLANCO);
  caja(12.08, 12.22, 1.2, 1.4, -0.1, 0, 'metal', 0xc8c8c4);

  // ---------- Right-hand shopfront ----------
  caja(13.25, 14.55, 0.18, 0.3, 0.35, 1.2, 'liso', W2);
  ventana('frente', 13.25, 14.55, 0.3, 2.62, 0.4, { vidrio: 0xa39882, marco: 0x4a4642, grosor: 0.05 });
  caja(13.25, 14.55, 0.3, 2.65, 0.41, 1.2, 'liso', 0xb5aa94);
  ventana('frente', 14.6, 15.4, 0.18, 2.62, 1.2, { vidrio: 0x30363a, marco: OSC, grosor: 0.05 });
  ventana('frente', 15.4, 16.17, 0.18, 2.62, 1.2, { vidrio: 0x24282b, marco: OSC, grosor: 0.05 });
  caja(14.85, 14.91, 0.18, 2.65, 0.38, 0.44, 'metal', OSC);

  // Downpipes, joints, street plate, worn base
  caja(10.66, 10.74, 0, 2.65, -0.08, 0, 'liso', W2);
  caja(12.8, 12.87, 0, 2.65, -0.07, 0, 'liso', W2);
  caja(0.5, 0.57, 0, 2.65, -0.07, 0, 'liso', 0xc9cac8);
  pano('frente', 16.62, 17.25, 2.3, 2.5, -0.02, 'liso', 0x2f6b4a);
  pano('frente', 16.62, 17.25, 2.08, 2.26, -0.02, 'liso', 0x2f6b4a);
  pano('frente', 16.2, 17.4, 0, 0.18, -0.015, 'concreto', 0xb3aea4);

  // ---------- Low left roof: white metal sheets ----------
  const CH = 0xe3e6e8;
  inclinado(0.6, 8.6, 3.63, 0, 4.5, 8, 'metal', CH);
  inclinado(0.8, 8.6, 4.5, 8, 3.63, 23.7, 'metal', 0xc3c7c9);
  cuad([0.6, 3.5, 0], [0.6, 3.5, 8], [0.6, 4.5, 8], [0.6, 3.63, 0], 'liso', W2);
  cuad([0.8, 3.5, 8], [0.8, 3.5, 23.7], [0.8, 3.63, 23.7], [0.8, 4.5, 8], 'liso', W2);
  for (let x = 1.4; x < 8.5; x += 0.9)
    cuad([x, 3.64, 0], [x + 0.04, 3.64, 0], [x + 0.04, 4.51, 8], [x, 4.51, 8], 'metal', 0xb4b9bc);
  // Sheets in front of the blue gable
  inclinado(8.6, 11.6, 3.63, 0, 3.96, 3, 'metal', 0xeceeef);
  cuad([11.6, 3.55, 0], [11.6, 3.55, 3], [11.6, 3.96, 3], [11.6, 3.63, 0], 'liso', W2);
  inclinado(11.6, 15.4, 3.63, 0.8, 3.95, 3, 'metal', GR);
  cuad([15.4, 3.55, 0.8], [15.4, 3.55, 3], [15.4, 3.95, 3], [15.4, 3.63, 0.8], 'liso', GR);
  caja(11.7, 12.9, 3.6, 3.9, 1.3, 2.0, 'metal', 0x8d9194);

  // ---------- Upper storey: blue gabled volume ----------
  const xl = 8.6, xp = 14.3, xr = 17.3, xb = 16.4, ye = 5.0, yp = 6.4, yr = 5.2;
  const yb = yp - (yp - yr) * (xb - xp) / (xr - xp);
  caja(xl, xr, 3.5, ye, 3, 16.8, 'liso', AZ);
  caja(xl, xb, 3.5, ye, 16.8, 23.6, 'liso', AZ);
  cuad([xl, ye, 3], [xr, ye, 3], [xr, yr, 3], [xp, yp, 3], 'liso', AZ);
  cuad([xl, ye, 23.6], [xb, ye, 23.6], [xb, yb, 23.6], [xp, yp, 23.6], 'liso', AZ);
  cuad([xb, ye, 16.8], [xr, ye, 16.8], [xr, yr, 16.8], [xb, yb, 16.8], 'liso', AZ);
  pano('der', 3, 16.8, ye, yr, xr, 'liso', AZ);
  pano('der', 16.8, 23.6, ye, yb, xb, 'liso', AZ);
  // horizontal siding joints
  for (let y = 3.72; y < 6.3; y += 0.17) {
    let a = xl, b = xr;
    if (y > ye) a = xl + (xp - xl) * (y - ye) / (yp - ye) + 0.05;
    if (y > yr) b = xr - (xr - xp) * (y - yr) / (yp - yr) - 0.05;
    if (b - a > 0.2) pano('frente', a, b, y, y + 0.025, 2.985, 'liso', AZ2);
    if (y < ye) pano('izq', 3, 23.6, y, y + 0.025, xl - 0.015, 'liso', AZ2);
  }
  // gable roof and white verge trim
  const TE = 0x8b9196, zf = 2.85;
  cuad([xl, ye + 0.02, zf], [xp, yp + 0.02, zf], [xp, yp + 0.02, 23.65], [xl, ye + 0.02, 23.65], 'metal', TE);
  cuad([xp, yp + 0.02, zf], [xr, yr + 0.02, zf], [xr, yr + 0.02, 16.8], [xp, yp + 0.02, 16.8], 'metal', TE);
  cuad([xp, yp + 0.02, 16.8], [xb, yb + 0.02, 16.8], [xb, yb + 0.02, 23.65], [xp, yp + 0.02, 23.65], 'metal', TE);
  cuad([xl, ye - 0.09, zf], [xp, yp - 0.09, zf], [xp, yp + 0.03, zf], [xl, ye + 0.03, zf], 'liso', BLANCO);
  cuad([xp, yp - 0.09, zf], [xr, yr - 0.09, zf], [xr, yr + 0.03, zf], [xp, yp + 0.03, zf], 'liso', BLANCO);
  caja(xl - 0.08, xl + 0.02, ye - 0.1, ye + 0.03, zf, 23.6, 'liso', BLANCO);

  // White glazed bay and small balcony at the right end
  caja(15.6, 16.65, 3.55, 5.02, 1.95, 3, 'liso', BLANCO);
  ventana('frente', 15.72, 16.57, 3.72, 4.9, 1.95, { vidrio: 0x2f3a42, marco: BLANCO, nx: 2, ny: 4 });
  ventana('der', 2.1, 2.9, 3.72, 4.9, 16.65, { vidrio: 0x2f3a42, marco: BLANCO });
  caja(15.45, 17.4, 5.0, 5.15, 1.75, 3, 'liso', BLANCO);
  cuad([15.45, 5.0, 1.75], [17.4, 5.0, 1.75], [17.4, 5.0, 3], [15.45, 5.0, 3], 'liso', W2);
  caja(17.22, 17.32, 3.55, 5.02, 1.9, 2.0, 'liso', BLANCO);
  baranda('frente', 16.65, 17.25, 3.6, 1.97, { alto: 0.8, color: 0x3a3c3e, cada: 0.12 });
  ventana('frente', 16.72, 17.2, 3.65, 4.85, 3, { vidrio: 0x2f3a42, marco: BLANCO });

  // ---------- Inferred sides and back ----------
  for (const z of [4.2, 8.0, 11.8]) {
    ventana('der', z, z + 1.6, 1.0, 2.3, 17.4, { vidrio: VID, marco: BLANCO, nx: 2 });
    ventana('der', z, z + 1.6, 3.85, 4.8, xr, { vidrio: VID, marco: BLANCO, nx: 2 });
  }
  rejilla(9.0, 16.0, 3.7, 4.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.4, a1 - 0.4, y0 + 0.1, y1 - 0.05, 23.6, { vidrio: VID, marco: BLANCO, nx: 2 });
  });
  ventana('fondo', 2.2, 4.2, 1.0, 2.3, 23.75, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('fondo', 10.5, 12.5, 1.0, 2.3, 23.75, { vidrio: VID, marco: BLANCO, nx: 2 });
  caja(6.6, 7.6, 0, 2.2, 23.75, 23.8, 'metal', 0x6d7276);
}
