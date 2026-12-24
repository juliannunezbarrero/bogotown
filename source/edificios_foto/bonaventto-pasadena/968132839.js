export const medidas = { ancho: 23.8, fondo: 9.0, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaea, W2 = 0xd6d8d9, BLK = 0x1b1c1f, DK = 0x2a2b2e;
  const GL = 0x4d5a63, FR = 0x3a3c3f, FRL = 0xb9bdbf;
  const TILE = 0x8f8468, GREY = 0x77736c, BASE = 0x8b8780;
  const zb = 8.9, zg = 1.3, yf = 2.65, yt = 5.35;

  // ---- Massing: recessed ground floor, projecting upper floor ----
  caja(2.5, 23.8, 0, yf, zg, zb, 'liso', W);
  caja(2.5, 23.8, yf, yt, 0, zb, 'liso', W);
  caja(0.1, 2.5, 0, 5.1, 6.4, 8.88, 'liso', W);
  caja(0.1, 2.5, 5.1, 5.22, 6.4, 8.88, 'concreto', GREY);

  // Party walls framing the ground floor recess
  for (const [a, b] of [[2.5, 2.75], [8.1, 8.35], [13.9, 14.15], [23.55, 23.8]]) {
    caja(a, b, 0, yf, 0, zg, 'liso', W);
  }
  // Slab edge line and joints between houses
  caja(2.5, 23.8, yf, yf + 0.14, -0.06, 0, 'liso', W2);
  caja(8.18, 8.26, yf + 0.14, yt, -0.04, 0, 'liso', W2);
  caja(13.96, 14.08, yf + 0.14, yt, -0.05, 0, 'liso', W2);

  // ---- Ground floor: black metal garage gates ----
  const porton = (a0, a1, z) => {
    caja(a0, a1, 0, 2.4, z - 0.08, z, 'metal', BLK);
    const n = Math.max(2, Math.round((a1 - a0) / 0.3));
    const s = (a1 - a0) / n;
    for (let i = 0; i <= n; i++) {
      const x = Math.min(a1 - 0.05, a0 + i * s);
      caja(x, x + 0.05, 0, 2.4, z - 0.13, z - 0.08, 'metal', DK);
    }
    caja(a0, a1, 1.15, 1.25, z - 0.14, z - 0.08, 'metal', DK);
    caja(a0, a1, 2.32, 2.42, z - 0.14, z - 0.08, 'metal', DK);
  };
  const puerta = (a0, a1, z) => {
    caja(a0, a1, 0, 2.2, z - 0.07, z, 'metal', 0x33302d);
    ventana('frente', a0 + 0.2, a1 - 0.2, 1.3, 2.0, z - 0.07, {vidrio: GL, marco: BLK, grosor: 0.05, saliente: 0.03});
  };

  // Left and middle houses
  for (const x of [2.75, 8.35]) {
    porton(x + 0.1, x + 3.3, zg);
    puerta(x + 3.5, x + 4.4, zg);
    ventana('frente', x + 4.55, x + 5.25, 0.9, 2.2, zg, {vidrio: GL, marco: BLK, nx: 2, ny: 2});
    // open bar fence at the street line
    baranda('frente', x, x + 5.35, 0, 0.1, {alto: 2.0, color: BLK, cada: 0.2});
  }

  // Right house: garage, then fenced front garden
  porton(14.25, 17.3, 0.5);
  caja(17.35, 17.6, 0, yf, 0, zg, 'liso', W);
  caja(14.15, 17.35, 2.4, yf, 0.4, zg, 'liso', W);
  puerta(17.8, 18.8, zg);
  ventana('frente', 19.2, 23.2, 0.7, 2.25, zg, {vidrio: GL, marco: BLK, nx: 4, ny: 1});
  caja(17.6, 23.55, 0, 0.6, 0, 0.18, 'liso', W);
  baranda('frente', 17.6, 23.55, 0.6, 0.09, {alto: 1.3, color: BLK, cada: 0.16});

  // ---- Upper floor windows ----
  const v = (a0, a1, y0, y1, nx, marco) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: GL, marco: marco, grosor: 0.08, saliente: 0.07, nx: nx, ny: 1});
    caja(a0 - 0.1, a1 + 0.1, y0 - 0.1, y0, -0.12, 0, 'liso', W2);
  };
  v(3.2, 5.3, 3.65, 4.95, 3, FRL);
  v(6.3, 7.5, 3.65, 4.95, 2, FRL);
  v(8.9, 11.0, 3.65, 4.95, 3, FRL);
  v(12.0, 13.2, 3.4, 4.95, 2, FRL);
  // Right house: two dark-framed windows near its ends
  v(15.4, 17.7, 3.55, 5.0, 3, FR);
  v(21.2, 23.3, 3.55, 5.0, 3, FR);

  // Rear-left wing
  ventana('frente', 0.65, 1.95, 3.5, 4.7, 6.4, {vidrio: GL, marco: FRL, nx: 2});
  ventana('frente', 0.65, 1.95, 1.0, 2.2, 6.4, {vidrio: GL, marco: FRL, nx: 2});

  // Back facade
  for (const x of [3.4, 6.0, 9.2, 11.8, 15.2, 18.2, 21.2]) {
    ventana('fondo', x, x + 1.5, 3.6, 4.8, zb, {vidrio: GL, marco: FRL, nx: 2, saliente: 0.05});
    ventana('fondo', x, x + 1.5, 0.9, 2.1, zb, {vidrio: GL, marco: FRL, nx: 2, saliente: 0.05});
  }
  // Left side: small window; right side is a blank party wall
  ventana('izq', 2.8, 4.0, 3.7, 4.8, 2.5, {vidrio: GL, marco: FRL, nx: 2});

  // Plinths
  caja(2.5, 2.75, 0, 0.25, -0.03, 0, 'concreto', BASE);
  caja(8.1, 8.35, 0, 0.25, -0.03, 0, 'concreto', BASE);
  caja(13.9, 14.15, 0, 0.25, -0.03, 0, 'concreto', BASE);

  // ---- Left and middle roof: low corrugated gable ----
  const zr = 4.5, ye = 5.5, yr = 6.45;
  caja(2.5, 14, yt, ye, -0.4, 8.95, 'liso', W2);
  cuad([2.5, ye, -0.4], [14, ye, -0.4], [14, yr, zr], [2.5, yr, zr], 'concreto', GREY);
  cuad([14, ye, 8.95], [2.5, ye, 8.95], [2.5, yr, zr], [14, yr, zr], 'concreto', GREY);
  for (const x of [2.5, 14]) {
    cuad([x, ye, -0.4], [x, ye, zr], [x, ye, 8.95], [x, yr, zr], 'liso', W);
  }
  // Corrugation ribs
  for (let i = 0; i <= 28; i++) {
    const x = 2.52 + i * 0.405;
    cuad([x, ye + 0.03, -0.4], [x + 0.1, ye + 0.03, -0.4], [x + 0.1, yr + 0.03, zr], [x, yr + 0.03, zr], 'concreto', 0x5f5c57);
  }
  caja(2.5, 14, yr - 0.08, yr + 0.06, zr - 0.12, zr + 0.12, 'concreto', 0x66625c);
  // Party parapet between houses
  cuad([8.22, ye, -0.4], [8.22, yr, zr], [8.22, yr + 0.18, zr], [8.22, ye + 0.18, -0.4], 'liso', W);

  // ---- Right house: hipped tile roof with a pointed peak ----
  const e = 5.55, xa = 18.6, xb = 19.2, yp = 7.4;
  caja(14, 23.8, yt, e, -0.5, 8.95, 'liso', 0x6d675b);
  cuad([14, e, -0.5], [23.8, e, -0.5], [xb, yp, zr], [xa, yp, zr], 'concreto', TILE);
  cuad([23.8, e, 8.95], [14, e, 8.95], [xa, yp, zr], [xb, yp, zr], 'concreto', TILE);
  cuad([14, e, 8.95], [14, e, zr], [14, e, -0.5], [xa, yp, zr], 'concreto', 0x857a60);
  cuad([23.8, e, -0.5], [23.8, e, zr], [23.8, e, 8.95], [xb, yp, zr], 'concreto', 0x857a60);
  // Tile courses on the front slope
  for (let i = 1; i < 9; i++) {
    const t = i / 9, t2 = t + 0.018;
    const L = (k) => 14 + (xa - 14) * k, R = (k) => 23.8 + (xb - 23.8) * k;
    const Y = (k) => e + (yp - e) * k + 0.025, Z = (k) => -0.5 + (zr + 0.5) * k;
    cuad([L(t), Y(t), Z(t)], [R(t), Y(t), Z(t)], [R(t2), Y(t2), Z(t2)], [L(t2), Y(t2), Z(t2)], 'concreto', 0x6f664f);
  }
  caja(xa - 0.05, xb + 0.05, yp - 0.1, 7.6, zr - 0.15, zr + 0.15, 'concreto', 0x7a705a);

  // ---- Rooftop water tanks on their plinths ----
  for (const x of [10.6, 12.5]) {
    caja(x - 0.1, x + 1.1, 5.6, 6.5, 2.6, 3.8, 'liso', W2);
    caja(x, x + 1.0, 6.5, 7.25, 2.7, 3.7, 'liso', 0x222326);
    caja(x + 0.2, x + 0.8, 7.25, 7.37, 2.9, 3.5, 'liso', 0x2d2e31);
  }
  // Small roof chimney on the left house
  caja(5.4, 5.9, 5.7, 6.95, 3.2, 3.7, 'liso', W);
  caja(5.33, 5.97, 6.95, 7.05, 3.13, 3.77, 'concreto', GREY);
}
