export const medidas = { ancho: 12.1, fondo: 19.3, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.0;
  const blanco = 0xe4e5e6, blanco2 = 0xd3d4d4, madera = 0x2b211d, marco = 0x241d1b;
  const vid = 0x66747c, vidOsc = 0x3b444a, tejaBase = 0x5d4a3e;
  const tejas = [0x8a705d, 0x77604f, 0x9a806b, 0x6b5648, 0x927460, 0x806a5b];

  // ---------- Massing ----------
  caja(0, W, 0, 5.4, 1.6, 12.9, 'liso', blanco);
  caja(0, 4.85, 0, 5.2, 12.9, 19.0, 'liso', blanco2);
  // side piers framing the facade
  caja(0, 0.35, 0, 5.4, 0, 1.6, 'liso', blanco);
  caja(11.7, W, 0, 5.4, 0.12, 1.6, 'liso', blanco);
  // upper floor overhanging garage and entrance
  caja(0.35, 8.2, 2.7, 5.4, 0.35, 1.6, 'liso', blanco);
  // balcony parapet and lintel
  caja(8.2, 11.7, 2.7, 3.05, 0.35, 1.6, 'liso', blanco);
  caja(8.2, 11.7, 5.08, 5.4, 0.35, 1.6, 'liso', blanco);
  // flush ground floor on the right, column beside the garage
  caja(7.25, 11.7, 0, 2.7, 0.35, 1.6, 'liso', blanco);
  caja(4.8, 5.18, 0, 2.7, 0.4, 1.6, 'liso', blanco);

  // ---------- Upper floor windows ----------
  const fila = (lista, y0, y1, p) => {
    for (const v of lista) {
      ventana('frente', v[0], v[1], y0, y1, p, {vidrio: v[4] || vid, marco: marco, grosor: 0.07, saliente: 0.07, nx: v[2], ny: v[3]});
    }
  };
  fila([[2.15, 3.5, 1, 1], [3.5, 4.0, 2, 4, vidOsc], [4.0, 4.9, 1, 1], [4.9, 5.5, 2, 4]], 3.7, 5.0, 0.35);
  caja(2.1, 5.53, 3.62, 3.7, 0.25, 0.35, 'liso', blanco2);
  // central window on a slightly projecting panel
  caja(5.58, 8.2, 3.5, 5.05, 0.2, 0.35, 'liso', blanco);
  fila([[5.65, 6.15, 2, 4], [6.15, 7.6, 1, 1], [7.6, 8.12, 2, 4]], 3.62, 4.93, 0.2);

  // balcony
  fila([[8.25, 8.95, 1, 1, vidOsc], [8.95, 10.55, 2, 1], [10.55, 11.15, 2, 5]], 3.07, 5.02, 1.6);
  baranda('frente', 8.25, 11.7, 3.05, 0.42, {alto: 0.8, color: 0x1c1a1a, cada: 0.13});
  caja(8.2, 11.7, 3.8, 3.88, 0.37, 0.47, 'liso', madera);
  caja(8.2, 11.7, 3.05, 3.13, 0.37, 0.47, 'liso', madera);

  // ---------- Ground floor ----------
  // garage door with vertical timber boards
  caja(0.35, 4.8, 0, 2.5, 1.52, 1.6, 'liso', 0x35271f);
  for (let i = 0; i <= 18; i++) {
    const x = 0.36 + i * 0.243;
    caja(x, x + 0.045, 0, 2.48, 1.48, 1.52, 'liso', 0x211814);
  }
  for (const y of [0.05, 1.2, 2.38]) caja(0.35, 4.8, y, y + 0.09, 1.46, 1.52, 'liso', 0x281d18);
  // recessed entrance
  caja(5.18, 7.25, 0, 2.7, 1.54, 1.6, 'liso', 0x30231d);
  ventana('frente', 5.25, 5.95, 0.15, 2.4, 1.54, {vidrio: vidOsc, marco: marco, nx: 2, ny: 5});
  caja(6.0, 6.95, 0, 2.25, 1.47, 1.54, 'liso', 0x422d22);
  for (let j = 0; j < 3; j++) {
    caja(6.12, 6.42, 0.2 + j * 0.67, 0.75 + j * 0.67, 1.44, 1.47, 'liso', 0x563b2c);
    caja(6.53, 6.83, 0.2 + j * 0.67, 0.75 + j * 0.67, 1.44, 1.47, 'liso', 0x563b2c);
  }
  caja(5.18, 7.25, 0, 0.1, 0.5, 1.54, 'concreto', 0x8d7a6d);
  // timber beam ends under the overhang
  caja(0.35, 7.25, 2.62, 2.7, 0.36, 0.46, 'liso', madera);
  for (let i = 0; i < 13; i++) {
    const x = 0.6 + i * 0.52;
    caja(x, x + 0.1, 2.58, 2.7, 0.28, 1.4, 'liso', madera);
  }
  // house number plates
  caja(6.02, 6.28, 2.78, 2.92, 0.32, 0.35, 'liso', 0x56636b);
  caja(6.75, 7.02, 2.78, 2.92, 0.32, 0.35, 'liso', 0x3d6e86);

  // ground floor window with security grille
  ventana('frente', 7.4, 10.75, 0.7, 2.5, 0.35, {vidrio: vidOsc, marco: marco, grosor: 0.09, nx: 4, ny: 1});
  for (const y of [0.66, 1.25, 1.9, 2.5]) caja(7.32, 10.85, y, y + 0.035, 0.18, 0.35, 'metal', 0x1b1a1b);
  for (let i = 0; i <= 25; i++) {
    const x = 7.32 + i * 0.14;
    caja(x, x + 0.022, 0.62, 2.58, 0.17, 0.2, 'metal', 0x1b1a1b);
  }

  // ---------- Eaves ----------
  caja(0, W, 5.27, 5.53, -0.55, 0.35, 'liso', blanco);
  for (let i = 0; i < 21; i++) {
    const x = 0.45 + i * 0.545;
    caja(x, x + 0.1, 5.12, 5.27, -0.42, 0.35, 'liso', madera);
  }
  caja(0, W, 5.3, 5.5, 12.9, 13.18, 'liso', blanco2);

  // ---------- Main gable roof ----------
  const zE = -0.6, yE = 5.55, zR = 6.4, yR = 8.45, zB = 13.18, yB = 5.5;
  const yf = z => yE + (yR - yE) * (z - zE) / (zR - zE);
  const yb = z => yR + (yB - yR) * (z - zR) / (zB - zR);
  inclinado(0, W, yE, zE, yR, zR, 'liso', tejaBase);
  cuad([0, yR, zR], [W, yR, zR], [W, yB, zB], [0, yB, zB], 'liso', tejaBase);
  for (const x of [0, W]) {
    cuad([x, 5.35, zE + 0.05], [x, yR, zR], [x, 5.35, zB], [x, 5.35, zR], 'liso', blanco2);
  }
  // barrel tiles, front slope in overlapping courses
  const N = 40, F = 12, dx = W / N, dz = (zR - zE) / F;
  for (let i = 0; i < N; i++) {
    const x0 = i * dx + 0.02, x1 = (i + 1) * dx - 0.02, xm = (x0 + x1) / 2;
    for (let j = 0; j < F; j++) {
      const z0 = zE + j * dz, z1 = z0 + dz;
      const a = yf(z0) + 0.03, b = yf(z1);
      const c = tejas[(i * 7 + j * 5 + ((i * j) % 4)) % 6];
      cuad([x0, a, z0], [xm, a + 0.1, z0], [xm, b + 0.08, z1], [x0, b, z1], 'liso', c);
      cuad([xm, a + 0.1, z0], [x1, a, z0], [x1, b, z1], [xm, b + 0.08, z1], 'liso', c);
    }
    // back slope, long ribs
    const c2 = tejas[(i * 5) % 6];
    cuad([x0, yR, zR], [xm, yR + 0.09, zR], [xm, yB + 0.09, zB], [x0, yB, zB], 'liso', c2);
    cuad([xm, yR + 0.09, zR], [x1, yR, zR], [x1, yB, zB], [xm, yB + 0.09, zB], 'liso', c2);
  }
  for (let i = 0; i < 30; i++) {
    caja(i * 0.4, i * 0.4 + 0.39, yR - 0.05, yR + 0.13, zR - 0.12, zR + 0.12, 'liso', tejas[(i * 5 + 1) % 6]);
  }
  // pale translucent roof sheets
  const lucera = (x0, x1, z0, z1, c) => {
    inclinado(x0, x1, yf(z0) + 0.14, z0, yf(z1) + 0.14, z1, 'liso', c);
    cuad([x0, yf(z0), z0], [x1, yf(z0), z0], [x1, yf(z0) + 0.14, z0], [x0, yf(z0) + 0.14, z0], 'liso', c);
  };
  lucera(3.9, 4.9, 5.2, 6.25, 0xd9dcdc);
  lucera(6.8, 7.7, 5.2, 6.25, 0xd9dcdc);
  lucera(10.0, 10.9, 5.2, 6.25, 0xcfd2d0);
  lucera(0.95, 2.2, 0.7, 1.95, 0xaaa08a);

  // ---------- Dormer ----------
  const ax = 1.65, ay = 8.6, ey = 7.6, e0 = 0.3, e1 = 3.0, dz0 = 1.6;
  caja(0.85, 2.45, 6.3, 7.98, 2.0, 5.2, 'liso', blanco);
  cuad([0.85, 7.98, 2.0], [ax, 8.57, 2.0], [2.45, 7.98, 2.0], [ax, 7.98, 2.0], 'liso', blanco);
  ventana('frente', 0.98, 2.22, 6.76, 7.46, 2.0, {vidrio: vidOsc, marco: marco, nx: 4, ny: 3});
  for (const ex of [e0, e1]) {
    cuad([ex, ey, dz0], [ax, ay, dz0], [ax, ay, 6.4], [ex, ey, 4.45], 'liso', tejaBase);
    // white verge board and underside
    cuad([ex, ey - 0.16, dz0], [ax, ay - 0.16, dz0], [ax, ay, dz0], [ex, ey, dz0], 'liso', blanco);
    cuad([ex, ey - 0.05, dz0], [ax, ay - 0.05, dz0], [ax, ay - 0.05, 2.0], [ex, ey - 0.05, 2.0], 'liso', blanco2);
    // tiles running down each side
    for (let k = 0; k < 11; k++) {
      const z0 = dz0 + k * 0.26, z1 = z0 + 0.24, zm = (z0 + z1) / 2, c = tejas[(k * 5 + 2) % 6];
      cuad([ex, ey + 0.01, z0], [ex, ey + 0.1, zm], [ax, ay + 0.09, zm], [ax, ay + 0.01, z0], 'liso', c);
      cuad([ex, ey + 0.1, zm], [ex, ey + 0.01, z1], [ax, ay + 0.01, z1], [ax, ay + 0.09, zm], 'liso', c);
    }
  }
  caja(ax - 0.1, ax + 0.1, ay - 0.04, ay + 0.13, dz0, 6.3, 'liso', 0x806a5b);

  // satellite dish and antenna
  caja(0.4, 0.44, 6.4, 7.2, 2.3, 2.34, 'metal', 0x3a3b3d);
  cuad([0.2, 7.05, 2.27], [0.42, 6.85, 2.27], [0.66, 7.1, 2.3], [0.42, 7.34, 2.34], 'metal', 0x3a3d42);
  caja(2.1, 2.13, 8.0, 8.78, 2.8, 2.83, 'metal', 0x55585a);

  // ---------- Chimney ----------
  caja(11.1, 11.85, 6.8, 8.02, 3.0, 4.1, 'liso', blanco);
  caja(11.02, 11.93, 7.95, 8.05, 2.92, 4.18, 'liso', blanco2);
  for (let i = 0; i < 5; i++) {
    const x0 = 10.98 + i * 0.2, x1 = x0 + 0.19, c = tejas[(i * 5 + 1) % 6];
    cuad([x0, 8.05, 2.85], [x1, 8.05, 2.85], [x1, 8.45, 3.55], [x0, 8.45, 3.55], 'liso', c);
    cuad([x0, 8.45, 3.55], [x1, 8.45, 3.55], [x1, 8.05, 4.25], [x0, 8.05, 4.25], 'liso', c);
  }
  for (const x of [11.02, 11.93]) {
    cuad([x, 8.05, 2.92], [x, 8.43, 3.55], [x, 8.05, 4.18], [x, 8.05, 3.55], 'liso', blanco2);
  }

  // ---------- Rear wing roof ----------
  const wx = 2.45, wy = 6.3, wz0 = 11.3, wz1 = 19.2;
  for (const ex of [0, 4.9]) {
    cuad([ex, 5.2, wz0], [wx, wy, wz0], [wx, wy, wz1], [ex, 5.2, wz1], 'liso', tejaBase);
    for (let k = 0; k < 20; k++) {
      const z0 = 13.2 + k * 0.3, z1 = z0 + 0.28, zm = z0 + 0.14, c = tejas[(k * 5 + 3) % 6];
      cuad([ex, 5.21, z0], [ex, 5.29, zm], [wx, wy + 0.08, zm], [wx, wy, z0], 'liso', c);
      cuad([ex, 5.29, zm], [ex, 5.21, z1], [wx, wy, z1], [wx, wy + 0.08, zm], 'liso', c);
    }
  }
  caja(wx - 0.1, wx + 0.1, wy - 0.05, wy + 0.12, 11.5, wz1, 'liso', 0x806a5b);
  cuad([0, 5.2, 19.0], [wx, wy, 19.0], [4.85, 5.2, 19.0], [wx, 5.2, 19.0], 'liso', blanco2);

  // ---------- Rear and courtyard openings ----------
  const op = {vidrio: vid, marco: marco, nx: 3, ny: 2};
  ventana('fondo', 0.9, 3.9, 3.6, 4.8, 19.0, op);
  ventana('fondo', 0.9, 3.9, 0.15, 2.3, 19.0, {vidrio: vidOsc, marco: marco, nx: 4, ny: 1});
  ventana('fondo', 5.7, 8.0, 3.6, 4.8, 12.9, op);
  ventana('fondo', 9.0, 11.3, 3.6, 4.8, 12.9, op);
  ventana('fondo', 5.7, 8.4, 0.15, 2.3, 12.9, {vidrio: vidOsc, marco: marco, nx: 3, ny: 1});
  ventana('fondo', 9.3, 11.2, 1.0, 2.3, 12.9, op);
  ventana('der', 14.0, 15.6, 3.6, 4.8, 4.85, op);
  ventana('der', 16.6, 18.2, 3.6, 4.8, 4.85, op);
  ventana('der', 14.0, 15.6, 1.0, 2.3, 4.85, op);
  caja(4.85, 4.9, 0, 2.2, 16.9, 17.8, 'liso', 0x422d22);
}
