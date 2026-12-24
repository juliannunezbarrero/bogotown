export const medidas = { ancho: 60, fondo: 43, alto: 22.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9d6149, BR2 = 0x935943, OSC = 0x7f4b39, CAP = 0x4b4745, ROOF = 0x77726b;
  const MAR = 0x3b3631, VID = 0x82919b, CREMA = 0xc9bea8;
  const H = 2.75, B = 0.3;
  const piso = (i) => B + H * i;
  const sg = (c) => (c === 'frente' || c === 'izq') ? -1 : 1;

  // Brick volume with dark coping and flat roof
  function vol(x0, x1, y0, y1, z0, z1, color){
    caja(x0, x1, y0, y1 - 0.3, z0, z1, 'ladrillo', color || BR);
    caja(x0 - 0.05, x1 + 0.05, y1 - 0.3, y1, z0 - 0.05, z1 + 0.05, 'concreto', CAP);
    techo(x0 + 0.3, x1 - 0.3, z0 + 0.3, z1 - 0.3, y1 + 0.02, 'concreto', ROOF);
  }
  // One window with brick lintel, sill, mullions and optional low transom
  function vent(c, a0, a1, y0, y1, p, n, ancha){
    const s = sg(c);
    ventana(c, a0, a1, y0, y1, p, {vidrio: VID, marco: MAR});
    pano(c, a0 - 0.12, a1 + 0.12, y1 + 0.03, y1 + 0.3, p + s * 0.025, 'ladrillo', OSC);
    pano(c, a0 - 0.12, a1 + 0.12, y0 - 0.15, y0 - 0.02, p + s * 0.025, 'ladrillo', OSC);
    for (let k = 1; k < n; k++) {
      const m = a0 + (a1 - a0) * k / n;
      pano(c, m - 0.035, m + 0.035, y0, y1, p + s * 0.065, 'metal', MAR);
    }
    if (ancha) pano(c, a0, a1, y0 + 0.34, y0 + 0.4, p + s * 0.068, 'metal', MAR);
  }
  // Column of windows from storey i0 to i1
  function col(c, a0, a1, p, i0, i1, n, ancha){
    for (let i = i0; i <= i1; i++) {
      vent(c, a0, a1, piso(i) + (ancha ? 0.55 : 0.85), piso(i) + 2.35, p, n, ancha);
    }
  }
  // Cheap windows for hidden faces
  function colB(c, a0, a1, p, i0, i1){
    const s = sg(c);
    for (let i = i0; i <= i1; i++) {
      const y0 = piso(i) + 0.85, y1 = piso(i) + 2.35;
      pano(c, a0 - 0.07, a1 + 0.07, y0 - 0.07, y1 + 0.07, p + s * 0.025, 'metal', MAR);
      pano(c, a0, a1, y0, y1, p + s * 0.05, 'vidrio', VID);
    }
  }
  // Projecting brick quoins wrapping a corner
  function quoins(x0, x1, z0, z1, yIni, yFin){
    for (let y = yIni; y < yFin - 0.6; y += 1.375) {
      caja(x0, x1, y, y + 0.5, z0, z1, 'ladrillo', BR2);
    }
  }

  // ===== RIGHT WING: main masses =====
  vol(33, 39.1, 0, 20.0, 8, 19.8);
  vol(39.1, 52.8, 0, 20.2, 8, 32);

  // Stepped front bays, left to right
  vol(33, 35.3, 0, 17.3, 6.1, 8);
  vol(35.3, 37.8, 0, 20.05, 5.2, 8);
  vol(37.8, 41.2, 0, 20.3, 4.2, 8);
  vol(41.2, 42.6, 0, 20.6, 2.85, 8, BR2);
  vol(42.6, 45.8, 0, 20.85, 2.6, 8);
  vol(45.8, 46.9, 0, 20.65, 1.65, 8, BR2);
  vol(45.8, 46.9, 20.3, 22.6, 1.65, 3.2, BR2);
  vol(46.9, 50.4, 0, 17.3, 1.9, 4.2);
  vol(46.9, 50.4, 0, 20.1, 4.2, 8);
  vol(50.4, 54.7, 0, 20.4, 0.9, 3.9);
  vol(50.4, 54.0, 0, 20.15, 3.9, 5.2, BR2);
  vol(50.4, 55, 0, 20.75, 5.2, 12);

  // Front windows
  col('frente', 33.8, 34.9, 6.1, 0, 5, 2, false);
  vent('frente', 33.6, 35.0, 17.4, 19.3, 8, 2, false);
  baranda('frente', 33.05, 35.3, 17.3, 6.2, {alto: 0.8, color: MAR, cada: 0.25});
  baranda('izq', 6.2, 8, 17.3, 33.1, {alto: 0.8, color: MAR, cada: 0.25});
  col('frente', 35.65, 37.45, 5.2, 0, 6, 2, false);
  col('frente', 38.1, 40.95, 4.2, 0, 5, 3, true);
  vent('frente', 38.2, 39.35, piso(6) + 0.95, piso(6) + 2.3, 4.2, 2, false);
  vent('frente', 39.75, 40.9, piso(6) + 0.95, piso(6) + 2.3, 4.2, 2, false);
  col('frente', 42.95, 44.0, 2.6, 0, 5, 2, false);
  col('frente', 44.4, 45.45, 2.6, 0, 5, 2, false);
  vent('frente', 42.85, 45.55, piso(6) + 0.75, piso(6) + 2.35, 2.6, 3, true);
  caja(44.14, 44.26, 0, 17.2, 2.48, 2.62, 'metal', 0x5a3c30);
  for (let i = 0; i < 6; i++) {
    pano('frente', 42.66, 42.84, piso(i) + 0.35, piso(i) + 0.6, 2.57, 'metal', MAR);
    pano('frente', 45.55, 45.73, piso(i) + 0.35, piso(i) + 0.6, 2.57, 'metal', MAR);
  }
  col('frente', 47.2, 50.1, 1.9, 0, 5, 3, true);
  // Top terrace with slanted glass canopy
  vent('frente', 47.2, 50.1, 17.4, 19.2, 4.2, 3, false);
  baranda('frente', 46.9, 50.4, 17.3, 2.0, {alto: 0.7, color: MAR, cada: 0.25});
  inclinado(46.9, 50.4, 19.2, 2.0, 19.75, 4.2, 'vidrio', 0xb4c0c4);
  caja(46.9, 50.4, 19.1, 19.2, 1.95, 2.05, 'metal', MAR);
  for (let k = 1; k < 4; k++) {
    const x = 46.9 + 3.5 * k / 4;
    inclinado(x - 0.04, x + 0.04, 19.22, 2.0, 19.77, 4.2, 'metal', MAR);
  }
  col('frente', 50.9, 52.2, 0.9, 0, 6, 2, false);
  col('frente', 52.8, 54.1, 0.9, 0, 6, 2, false);

  quoins(54.25, 54.74, 0.86, 1.4, 0.6, 20.1);
  quoins(41.16, 41.7, 2.81, 3.3, 0.6, 20.3);
  quoins(32.96, 33.5, 6.06, 6.6, 0.6, 17.0);

  // ===== RIGHT SIDE =====
  col('der', 4.05, 5.05, 54.0, 0, 6, 1, false);
  caja(54.98, 55.06, 0, 20.4, 5.7, 5.8, 'metal', 0x6b3b2e);
  vol(52, 54.8, 0, 19.9, 15, 20);
  vol(52, 55, 0, 20.3, 20, 24);
  vol(52, 55.25, 0, 21.8, 24, 25, BR2);
  vol(52, 54.4, 0, 20.0, 25, 27.5);
  vol(52, 55.25, 0, 21.8, 27.5, 28.7, BR2);
  vol(52, 55, 0, 20.3, 28.7, 32);
  vol(52, 55.6, 0, 19.9, 32, 36.2);
  vol(54, 59.75, 0, 19.3, 36.2, 41.8);
  col('der', 15.6, 17.0, 54.8, 0, 6, 2, false);
  col('der', 17.8, 19.2, 54.8, 0, 6, 2, false);
  col('der', 20.6, 23.4, 55, 0, 6, 3, true);
  col('der', 25.8, 26.7, 54.4, 0, 6, 1, false);
  col('der', 29.1, 31.6, 55, 0, 6, 3, true);
  col('der', 32.5, 33.7, 55.6, 0, 6, 2, false);
  col('der', 34.4, 35.6, 55.6, 0, 6, 2, false);
  colB('der', 38.2, 39.8, 59.75, 0, 6);
  colB('der', 13, 14, 52.8, 0, 6);

  // ===== REAR BAR =====
  vol(22.9, 54, 0, 19.8, 29.1, 41.8);

  // ===== LEFT WING =====
  // Upper mass; ground floor recessed at the entrance (left side, front half)
  vol(0.5, 22.9, 3.05, 20.0, 18.2, 41.8);
  caja(2.4, 22.9, 0, 3.05, 18.2, 27, 'ladrillo', OSC);
  caja(0.5, 22.9, 0, 3.05, 27, 41.8, 'ladrillo', BR);

  // Stepped front bays
  vol(0.5, 3.3, 0, 19.7, 18.02, 19.2);
  vol(3.3, 6.3, 0, 20.2, 16.5, 18.2);
  vol(6.3, 9.3, 0, 20.5, 15.0, 18.2);
  vol(9.3, 12.3, 0, 20.8, 13.5, 18.2);
  vol(12.3, 17.5, 3.05, 21.0, 12.5, 18.2);
  vol(17.5, 22.9, 3.05, 20.6, 13.1, 18.2);
  caja(12.3, 22.9, 0, 3.05, 14.4, 18.2, 'ladrillo', OSC);
  // Soldier course along the overhang edge
  caja(12.28, 17.52, 3.02, 3.4, 12.46, 12.6, 'ladrillo', OSC);
  caja(17.5, 22.94, 3.02, 3.4, 13.06, 13.2, 'ladrillo', OSC);

  col('frente', 1.0, 2.8, 18.02, 1, 6, 2, false);
  col('frente', 4.0, 5.2, 16.5, 0, 6, 2, false);
  col('frente', 6.8, 8.8, 15.0, 0, 6, 2, true);
  col('frente', 10.1, 11.5, 13.5, 0, 6, 2, false);
  col('frente', 12.8, 15.0, 12.5, 1, 6, 3, true);
  col('frente', 15.7, 17.0, 12.5, 1, 6, 2, false);
  col('frente', 18.4, 19.9, 13.1, 1, 6, 2, false);
  // Recessed ground floor on the front
  ventana('frente', 13.2, 14.8, 0.05, 2.4, 14.4, {vidrio: 0x3c4549, marco: MAR, nx: 2});
  caja(20.6, 21.9, 0, 2.3, 14.33, 14.42, 'metal', 0x2f2d2b);

  quoins(22.4, 22.94, 13.06, 13.6, 3.5, 20.2);
  quoins(12.26, 12.8, 12.46, 12.95, 3.5, 20.6);

  // Left facade: chimneys and window rhythm
  vol(0.1, 1.4, 0, 21.9, 34, 35.1, BR2);
  vol(0.1, 1.4, 0, 22.1, 31, 32.1, BR2);
  vol(0.42, 7, 19.6, 21.2, 19.3, 23);
  col('izq', 39.2, 40.4, 0.5, 1, 5, 2, false);
  col('izq', 35.7, 37.6, 0.5, 0, 6, 2, true);
  col('izq', 33.15, 33.85, 0.5, 0, 6, 1, false);
  col('izq', 32.25, 32.95, 0.5, 0, 6, 1, false);
  col('izq', 27.8, 30.7, 0.5, 0, 6, 3, true);
  col('izq', 25.2, 26.8, 0.5, 1, 6, 2, false);
  col('izq', 23.1, 24.7, 0.5, 1, 6, 2, false);
  col('izq', 21.2, 22.3, 0.5, 1, 6, 2, false);
  col('izq', 18.6, 20.5, 0.5, 1, 6, 2, true);

  // Entrance under the overhang
  ventana('izq', 20.0, 22.6, 0.05, 2.5, 2.4, {vidrio: 0x39434a, marco: MAR, nx: 3});
  ventana('izq', 23.2, 26.4, 0.7, 2.5, 2.4, {vidrio: 0x39434a, marco: MAR, nx: 4});
  caja(0.5, 0.95, 0, 3.05, 23.0, 23.45, 'ladrillo', BR);
  caja(0.44, 0.6, 3.02, 3.6, 19.2, 27, 'ladrillo', BR2);
  aviso('izq', 21.2, 26.2, 3.1, 3.52, 0.41, 'Altos de Cantabria', {fondo: 0x935943, tinta: 0xd8c8b4});

  // ===== COURTYARD FACES =====
  col('der', 16.8, 18.6, 22.9, 0, 5, 2, false);
  col('der', 20.8, 22.8, 22.9, 0, 6, 2, true);
  colB('der', 25.4, 27.0, 22.9, 0, 6);
  // Top balcony
  caja(22.8, 23.6, 16.55, 16.8, 16.3, 19.3, 'concreto', 0x6d655e);
  vent('der', 16.8, 18.8, 16.85, 19.1, 22.9, 2, false);
  baranda('der', 16.3, 19.3, 16.8, 23.52, {alto: 1.0, color: MAR, cada: 0.2});
  baranda('frente', 22.9, 23.55, 16.8, 16.37, {alto: 1.0, color: MAR, cada: 0.2});
  baranda('fondo', 22.9, 23.55, 16.8, 19.23, {alto: 1.0, color: MAR, cada: 0.2});

  colB('frente', 24.2, 25.8, 29.1, 0, 6);
  colB('frente', 27.0, 29.2, 29.1, 1, 6);
  colB('frente', 30.6, 32.2, 29.1, 0, 6);
  colB('frente', 34.4, 36.2, 29.1, 0, 6);
  ventana('frente', 27.0, 29.2, 0.05, 2.4, 29.1, {vidrio: 0x4a555b, marco: MAR, nx: 2});
  colB('izq', 10.2, 11.6, 33, 0, 6);
  colB('izq', 15.2, 17.0, 33, 0, 6);
  colB('izq', 23.0, 25.0, 39.1, 0, 6);
  colB('fondo', 35.2, 37.0, 19.8, 0, 6);

  // ===== BACK =====
  rejilla(1.5, 58.5, 0, 1, 15, 1, (a0, a1, y0, y1, i) => {
    const m = (a0 + a1) / 2, w = i % 3 === 1 ? 1.25 : 0.75;
    colB('fondo', m - w, m + w, 41.8, 0, 6);
  });

  // ===== ROOFTOP =====
  caja(43, 48, 20.1, 22.5, 16, 21.5, 'liso', CREMA);
  caja(42.9, 48.1, 22.5, 22.75, 15.9, 21.6, 'concreto', CAP);
  colBTop(43.6, 45.0);
  colBTop(45.8, 47.3);
  function colBTop(a0, a1){
    pano('frente', a0, a1, 20.9, 22.1, 15.96, 'vidrio', VID);
  }
  caja(9, 13.5, 19.9, 22.3, 27, 32, 'ladrillo', BR2);
  caja(8.9, 13.6, 22.3, 22.5, 26.9, 32.1, 'concreto', CAP);
  caja(30, 33.5, 19.7, 21.8, 33.5, 37.5, 'ladrillo', BR2);
  caja(29.9, 33.6, 21.8, 22.0, 33.4, 37.6, 'concreto', CAP);
}
