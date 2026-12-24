export const medidas = { ancho: 27.5, fondo: 21.2, alto: 9.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb5a88f, BEIGE2 = 0xa39780, FASCIA = 0xbcae92, JUNTA = 0x8f846d;
  const OSC = 0x25262a, VID = 0x2b3338, GRIS = 0x77746d, LONA = 0xa5a197, TINTA = 0x4a3026;
  const ZF = 6.42; // plane of the fascia and of the terrace parapet

  // ---------- main volumes ----------
  caja(10, 25.2, 0, 4.6, 6.9, 21.1, 'concreto', BEIGE2);
  caja(0.12, 10, 0, 4.7, 7.6, 21.1, 'concreto', BEIGE2);
  caja(11.3, 25.2, 4.6, 7.5, 7.4, 21.1, 'concreto', BEIGE);
  caja(1.8, 11.3, 4.6, 7.5, 9.5, 21.1, 'concreto', BEIGE);
  techo(1.8, 25.2, 17, 21.1, 7.52, 'concreto', 0x77756f);
  techo(0.12, 1.8, 9.5, 21.1, 4.72, 'concreto', 0x77756f);

  // ---------- roof slab with deep fascia ----------
  const RX0 = 1.8, RX1 = 27.0, RZ1 = 17;
  caja(RX0, RX1, 7.5, 8.6, ZF, RZ1, 'concreto', FASCIA);
  caja(RX0, RX1, 8.6, 9.5, ZF, ZF + 0.25, 'concreto', FASCIA);
  caja(RX0, RX1, 8.6, 9.5, RZ1 - 0.25, RZ1, 'concreto', FASCIA);
  caja(RX0, RX0 + 0.25, 8.6, 9.5, ZF + 0.25, RZ1 - 0.25, 'concreto', FASCIA);
  caja(RX1 - 0.25, RX1, 8.6, 9.5, ZF + 0.25, RZ1 - 0.25, 'concreto', FASCIA);
  techo(RX0 + 0.25, RX1 - 0.25, ZF + 0.25, RZ1 - 0.25, 8.62, 'concreto', 0x6d6b66);
  caja(RX0 + 0.12, RX1 - 0.12, 7.4, 7.5, ZF + 0.12, RZ1 - 0.12, 'liso', 0x4b473f);
  for (let i = 1; i < 14; i++) {
    const x = RX0 + i * 1.8;
    pano('frente', x - 0.015, x + 0.015, 7.5, 9.5, ZF - 0.01, 'liso', JUNTA);
  }
  for (let i = 1; i < 6; i++) {
    const z = ZF + i * 1.76;
    pano('der', z - 0.015, z + 0.015, 7.5, 9.5, RX1 + 0.01, 'liso', JUNTA);
    pano('izq', z - 0.015, z + 0.015, 7.5, 9.5, RX0 - 0.01, 'liso', JUNTA);
  }
  // rooftop equipment
  caja(6, 7.8, 8.6, 9.4, 12, 13.6, 'metal', 0x8d9091);
  caja(15, 17.2, 8.6, 9.4, 13, 14.8, 'metal', 0x8d9091);
  caja(20, 20.9, 8.6, 9.3, 12.5, 13.4, 'metal', 0x9a9c9c);
  caja(8, 10, 7.5, 8.3, 18.4, 20, 'metal', 0x8d9091);

  // ---------- burger logo ----------
  const punto = (cara, a, y, p) => cara === 'frente' ? [a, y, p] : [p, y, a];
  function elipse(cara, ac, yc, rx, ry, t0, t1, p, color) {
    const n = 7;
    for (let i = 0; i < n; i++) {
      const u0 = t0 + (t1 - t0) * i / n, u1 = t0 + (t1 - t0) * (i + 1) / n;
      const w0 = rx * Math.sqrt(Math.max(0.004, 1 - u0 * u0));
      const w1 = rx * Math.sqrt(Math.max(0.004, 1 - u1 * u1));
      cuad(punto(cara, ac - w0, yc + ry * u0, p), punto(cara, ac + w0, yc + ry * u0, p),
           punto(cara, ac + w1, yc + ry * u1, p), punto(cara, ac - w1, yc + ry * u1, p), 'liso', color);
    }
  }
  function logo(cara, ac, yc, rx, ry, p) {
    const s = cara === 'frente' ? -1 : 1;
    elipse(cara, ac, yc, rx, ry, -1, 1, p + s * 0.02, 0x33221a);
    elipse(cara, ac, yc, rx * 0.87, ry * 0.87, 0.3, 1, p + s * 0.035, 0xe9a52c);
    elipse(cara, ac, yc + ry * 0.12, rx * 0.6, ry * 0.62, 0.55, 0.95, p + s * 0.05, 0xf5c956);
    elipse(cara, ac, yc, rx * 0.87, ry * 0.87, -1, -0.5, p + s * 0.035, 0xe39a2a);
    aviso(cara, ac - rx * 1.05, ac + rx * 1.05, yc - ry * 0.4, yc + ry * 0.24, p + s * 0.055,
      'EL CORRAL', { fondo: 0x33221a, tinta: 0xe2532b });
  }
  logo('frente', 10.3, 8.5, 1.4, 0.88, ZF);
  aviso('frente', 12.3, 20.9, 7.75, 9.25, ZF - 0.02, 'EL CORRAL', { fondo: FASCIA, tinta: TINTA });
  logo('der', 8.2, 8.5, 1.2, 0.85, RX1);
  aviso('der', 9.7, 15.6, 7.85, 9.15, RX1 + 0.02, 'EL CORRAL', { fondo: FASCIA, tinta: TINTA });

  // ---------- upper floor, main glazing: three bays ----------
  const zv = 7.4;
  for (let b = 0; b < 3; b++) {
    const x0 = 11.65 + b * 3.85;
    ventana('frente', x0, x0 + 3.75, 4.75, 7.35, zv,
      { vidrio: VID, marco: OSC, grosor: 0.09, saliente: 0.07, nx: 4, ny: 2 });
  }
  caja(11.3, 11.6, 4.6, 7.4, 7.05, 7.4, 'concreto', BEIGE);
  caja(23.25, 23.6, 4.6, 7.4, 7.0, 7.4, 'concreto', FASCIA);
  caja(11.3, 23.6, 4.45, 4.7, 6.8, 7.4, 'concreto', FASCIA);
  techo(23.6, 25.2, 6.9, 7.4, 4.62, 'concreto', BEIGE2);

  // ---------- left wing: terrace, parapet, set-back windows ----------
  caja(0.12, 10, 3.6, 4.7, ZF + 0.25, 7.6, 'concreto', BEIGE2);
  caja(0.37, 11.3, 4.6, 4.75, ZF + 0.25, 9.5, 'concreto', 0x85807a);
  caja(0.12, 11.3, 3.6, 5.9, ZF, ZF + 0.25, 'concreto', FASCIA);
  caja(0.12, 0.37, 4.6, 5.9, ZF + 0.25, 9.6, 'concreto', FASCIA);
  for (let i = 1; i < 6; i++) {
    const x = 0.12 + i * 1.86;
    pano('frente', x - 0.015, x + 0.015, 3.6, 5.9, ZF - 0.01, 'liso', JUNTA);
  }
  logo('frente', 6.4, 4.78, 1.3, 0.86, ZF);
  baranda('frente', 0.2, 11.2, 5.9, ZF + 0.12, { alto: 0.75, color: 0x55585a, vidrio: 0x9fb0ae });
  // terrace planters
  caja(1.2, 11, 4.75, 5.7, 6.8, 7.3, 'concreto', 0x7b756a);
  for (let i = 0; i < 14; i++) {
    const x = 1.25 + i * 0.69;
    caja(x, x + 0.62, 5.7, 6.05 + 0.12 * (i * 5 % 4), 6.85, 7.25, 'liso', i % 2 ? 0x46592f : 0x3a4c2a);
  }
  for (let i = 0; i < 3; i++) {
    const x0 = 2.2 + i * 3;
    ventana('frente', x0, x0 + 2.85, 4.85, 7.3, 9.5, { vidrio: VID, marco: OSC, nx: 3, ny: 2 });
  }
  // terrace column under the roof
  caja(2.0, 2.3, 4.75, 7.4, 7.5, 7.8, 'concreto', BEIGE);

  // ground floor of the left wing, recessed below the parapet
  caja(0.12, 0.5, 0, 3.6, ZF + 0.05, 7.6, 'concreto', BEIGE2);
  caja(9.55, 10, 0, 3.6, ZF + 0.05, 7.6, 'concreto', GRIS);
  pano('frente', 0.5, 9.55, 0, 3.6, 7.58, 'concreto', GRIS);
  ventana('frente', 0.9, 2.3, 0.1, 3.0, 7.57, { vidrio: 0x202629, marco: OSC, nx: 1, ny: 2 });
  caja(2.6, 3.0, 0, 3.6, 7.25, 7.6, 'concreto', BEIGE);
  aviso('frente', 3.3, 4.3, 1.2, 2.5, 7.55, 'MENÚ', { fondo: 0x3a2a22, tinta: 0xe6b450 });
  ventana('frente', 4.9, 9.3, 0.05, 3.2, 7.57,
    { vidrio: 0x232a2d, marco: 0x1b1b1d, grosor: 0.1, saliente: 0.09, nx: 5, ny: 2 });
  caja(6.62, 6.67, 0.9, 1.6, 7.42, 7.57, 'metal', 0xb9b9b5);
  caja(7.53, 7.58, 0.9, 1.6, 7.42, 7.57, 'metal', 0xb9b9b5);

  // ---------- covered dining terrace, front and right ----------
  const TX0 = 10.1, TX1 = 27.4, TZ0 = 0.12, TZ1 = 15;
  caja(TX0, TX1, 0, 0.12, TZ0, 6.9, 'concreto', 0x6e6a63);
  caja(25.2, TX1, 0, 0.12, 6.9, TZ1, 'concreto', 0x6e6a63);
  // restaurant glazing below the canopy
  for (let i = 0; i < 4; i++) {
    const x0 = 10.35 + i * 3.7;
    ventana('frente', x0, x0 + 3.55, 0.2, 3.5, 6.9, { vidrio: 0x22292c, marco: OSC, nx: 3, ny: 2 });
  }
  for (let i = 0; i < 2; i++) {
    const z0 = 7.4 + i * 3.7;
    ventana('der', z0, z0 + 3.4, 0.2, 3.5, 25.2, { vidrio: 0x22292c, marco: OSC, nx: 3, ny: 2 });
  }
  // sloped canvas canopy, turning the corner
  const YA = 2.8, YB = 4.1;
  cuad([TX0, YA, TZ0], [TX1, YA, TZ0], [25.2, YB, 6.9], [TX0, YB, 6.9], 'liso', LONA);
  cuad([TX1, YA, TZ0], [TX1, YA, TZ1], [25.2, YB, TZ1], [25.2, YB, 6.9], 'liso', 0x98948a);
  // canopy edge beams
  caja(TX0, TX1, 2.62, 2.82, TZ0, TZ0 + 0.1, 'metal', 0x6b6860);
  caja(TX1 - 0.1, TX1, 2.62, 2.82, TZ0 + 0.1, TZ1, 'metal', 0x6b6860);
  caja(TX0, 25.2, 4.05, 4.17, 6.78, 6.9, 'metal', 0x3a3a3a);
  // ribs, posts and tie arms
  for (let i = 0; i <= 4; i++) {
    const x = TX0 + 0.05 + i * 3.75;
    cuad([x - 0.05, YA + 0.03, TZ0], [x + 0.05, YA + 0.03, TZ0],
         [x + 0.05, YB + 0.03, 6.9], [x - 0.05, YB + 0.03, 6.9], 'metal', 0x45443f);
    if (i > 0) {
      cuad([x, 3.4, 3.4], [x, 3.52, 3.4], [x, 5.5, 7.36], [x, 5.38, 7.36], 'metal', 0x303030);
      cuad([x - 0.04, 3.46, 3.4], [x + 0.04, 3.46, 3.4],
           [x + 0.04, 5.44, 7.36], [x - 0.04, 5.44, 7.36], 'metal', 0x303030);
    }
  }
  cuad([TX1 - 0.08, YA + 0.03, TZ0], [TX1, YA + 0.03, TZ0],
       [25.24, YB + 0.03, 6.9], [25.16, YB + 0.03, 6.9], 'metal', 0x45443f);
  for (let i = 0; i <= 5; i++) {
    const x = TX0 + i * (TX1 - TX0 - 0.1) / 5;
    caja(x, x + 0.1, 0, 2.7, TZ0, TZ0 + 0.1, 'metal', 0x2c2c2c);
  }
  for (let i = 1; i <= 4; i++) {
    const z = TZ0 + i * (TZ1 - TZ0 - 0.1) / 4;
    caja(TX1 - 0.1, TX1, 0, 2.7, z, z + 0.1, 'metal', 0x2c2c2c);
    cuad([TX1, YA + 0.03, z], [TX1, YA + 0.03, z + 0.08],
         [25.2, YB + 0.03, z + 0.08], [25.2, YB + 0.03, z], 'metal', 0x45443f);
  }
  // dark perforated screen with pale discs, hedge on top
  caja(TX0, TX1, 0, 1.75, TZ0 + 0.02, TZ0 + 0.16, 'liso', 0x20251f);
  caja(TX1 - 0.16, TX1 - 0.02, 0, 1.75, TZ0 + 0.16, TZ1, 'liso', 0x20251f);
  caja(TX0, 10.24, 0, 1.75, TZ0 + 0.16, 6.9, 'liso', 0x20251f);
  caja(25.2, TX1 - 0.02, 0, 2.7, TZ1 - 0.12, TZ1, 'concreto', BEIGE2);
  function disco(cara, a, y, p, r, color) {
    cuad(punto(cara, a - r, y, p), punto(cara, a - r / 2, y - r, p),
         punto(cara, a + r / 2, y - r, p), punto(cara, a + r, y, p), 'liso', color);
    cuad(punto(cara, a - r, y, p), punto(cara, a + r, y, p),
         punto(cara, a + r / 2, y + r, p), punto(cara, a - r / 2, y + r, p), 'liso', color);
  }
  rejilla(TX0 + 0.1, TX1 - 0.1, 0.1, 1.3, 46, 4, (a0, a1, y0, y1, i, j) => {
    disco('frente', (a0 + a1) / 2, (y0 + y1) / 2, TZ0 + 0.005, 0.085 + 0.02 * ((i + j) % 2),
      (i * 3 + j) % 4 ? 0x8d9891 : 0xc3c9c2);
  });
  rejilla(TZ0 + 0.3, TZ1 - 0.2, 0.1, 1.3, 36, 4, (a0, a1, y0, y1, i, j) => {
    disco('der', (a0 + a1) / 2, (y0 + y1) / 2, TX1 - 0.005, 0.085 + 0.02 * ((i + j) % 2),
      (i * 3 + j) % 4 ? 0x8d9891 : 0xc3c9c2);
  });
  for (let i = 0; i < 24; i++) {
    const x = TX0 + 0.12 + i * 0.708;
    caja(x, x + 0.7, 1.6, 1.88 + 0.07 * (i * 7 % 4), TZ0 + 0.05, TZ0 + 0.45, 'liso',
      i % 3 ? 0x34422a : 0x3f5030);
  }
  for (let i = 0; i < 18; i++) {
    const z = 0.65 + i * 0.78;
    caja(TX1 - 0.45, TX1 - 0.05, 1.6, 1.88 + 0.07 * (i * 5 % 4), z, z + 0.77, 'liso',
      i % 3 ? 0x34422a : 0x3f5030);
  }

  // ---------- right side, upper floor ----------
  ventana('der', 8.5, 11.2, 4.8, 7.2, 25.2, { vidrio: VID, marco: OSC, grosor: 0.09, nx: 3, ny: 2 });
  ventana('der', 11.9, 14.6, 4.8, 7.2, 25.2, { vidrio: VID, marco: OSC, grosor: 0.09, nx: 3, ny: 2 });
  caja(25.2, 25.5, 4.3, 7.4, 11.35, 11.75, 'concreto', FASCIA);
  caja(25.2, 25.5, 4.3, 7.4, 14.8, 15.2, 'concreto', FASCIA);
  ventana('der', 17.6, 19.8, 5.2, 6.8, 25.2, { vidrio: VID, marco: OSC, nx: 2 });
  // service door on the right side
  caja(25.2, 25.26, 0, 2.3, 17.2, 18.3, 'metal', 0x4a4b4a);

  // ---------- back ----------
  for (let i = 0; i < 5; i++) {
    const x0 = 3.2 + i * 4.4;
    ventana('fondo', x0, x0 + 2.4, 5.2, 6.7, 21.1, { vidrio: VID, marco: OSC, nx: 2 });
  }
  pano('fondo', 12, 13.2, 0, 2.3, 21.12, 'metal', 0x4a4b4a);
  pano('fondo', 0.12, 25.2, 4.5, 4.65, 21.12, 'liso', JUNTA);
}
