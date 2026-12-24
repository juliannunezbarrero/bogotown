export const medidas = { ancho: 57.8, fondo: 32.7, alto: 37.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x87614f, BR2 = 0x74503f, CO = 0xc6b8a3, CO2 = 0xb3a590, MA = 0x3a3430, PI = 0x55463e, RO = 0x8d8881;
  const TINTES = [0x6f8798, 0x7f97a8, 0xc3c9c8, 0x5d717e, 0x8fa3ae];
  const g = (i, k) => TINTES[(i * 7 + k * 3 + ((i * k) % 3)) % 5];
  const Y0 = 4.6, H = 3.05, N = 10, B = 4.1, T = 35.1;
  // box with a visible underside
  const losa = (x0, x1, y0, y1, z0, z1, m, c, cb) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], 'liso', cb === undefined ? CO2 : cb);
  };
  // spandrel with pale concrete line at its bottom
  const banda = (x0, x1, y, z0, z1, claro) => {
    losa(x0, x1, y - 0.5, y - 0.32, z0 - 0.08, z1, 'concreto', CO);
    caja(x0, x1, y - 0.32, y + 0.45, z0, z1, claro ? 'concreto' : 'ladrillo', claro ? CO : BR);
  };

  // ================= LEFT BLOCK: MASSING =================
  caja(1.6, 36, B, T, 3.8, 30.5, 'ladrillo', BR);
  caja(0.4, 4.7, B, T, 0.9, 8, 'ladrillo', BR);
  caja(0.9, 1.6, B, T, 8, 17, 'ladrillo', BR);
  caja(0.4, 1.6, B, T, 17, 19.5, 'ladrillo', BR);
  caja(0.4, 1.6, B, T, 28, 30.5, 'ladrillo', BR);
  // tall corner fin
  caja(0.4, 1.1, B, 36.6, 0.3, 3.2, 'ladrillo', BR);
  // full-height front piers, down to the ground
  const FT = 29.5;
  caja(4.7, 5.5, 0, FT, 1.55, 3.8, 'ladrillo', BR2);
  caja(12.4, 13.5, 0, FT, 1.55, 3.8, 'ladrillo', BR2);
  caja(15.9, 17, 0, FT, 1.55, 3.8, 'ladrillo', BR2);
  // flush window columns
  caja(13.5, 15.9, B, FT, 2.1, 3.8, 'ladrillo', BR);
  caja(17, 21, B, FT - 0.5, 2.3, 3.8, 'ladrillo', BR);
  // frame head over the balcony bay
  losa(5.5, 12.4, 28.35, FT, 1.55, 3.8, 'ladrillo', BR);
  // ground floor soffits
  cuad([0.4, B, 0.9], [4.7, B, 0.9], [4.7, B, 8], [0.4, B, 8], 'liso', CO2);
  cuad([4.7, B - 0.01, 1.9], [36, B - 0.01, 1.9], [36, B - 0.01, 6.2], [4.7, B - 0.01, 6.2], 'liso', CO2);
  cuad([0.4, B, 8], [3.2, B, 8], [3.2, B, 30.5], [0.4, B, 30.5], 'liso', CO2);

  // ================= LEFT BLOCK: FLOORS =================
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H, a = y + 0.45, b = y + 2.55;
    const claro = k >= 5;
    // left corner column
    banda(1.1, 4.7, y, 0.3, 0.9, k >= 4);
    ventana('frente', 1.2, 4.6, a, b, 0.9, {vidrio: g(1, k), marco: MA, nx: 2});
    if (k < 8) {
      // balcony bay
      if (k === 0) banda(5.5, 12.4, y, 1.75, 3.8, false);
      else losa(5.5, 12.4, y - 0.5, y + 0.15, 1.6, 3.8, 'concreto', CO);
      baranda('frente', 5.5, 12.4, k === 0 ? a : y + 0.15, 1.8, {alto: k === 0 ? 0.45 : 0.95, color: MA, vidrio: 0x9fb2ba});
      ventana('frente', 5.6, 12.3, y + 0.15, b, 3.8, {vidrio: k % 3 === 0 ? 0x8b8a80 : 0x4d5a60, marco: MA, nx: 4});
      // single window column
      losa(13.5, 15.9, y - 0.5, y - 0.32, 1.95, 2.1, 'concreto', CO);
      ventana('frente', 13.6, 15.8, a, b, 2.1, {vidrio: g(2, k), marco: MA});
      // wide bay: window + loggia + projecting glass bay
      banda(17, 25.5, y, 1.95, 3.8, claro);
      banda(25.5, 32, y, 1.65, 3.8, claro);
      ventana('frente', 17.1, 20.95, a, b, 2.3, {vidrio: g(3, k), marco: MA});
      ventana('frente', 21.2, 25.3, a, b, 3.8, {vidrio: 0x46535a, marco: MA, nx: 2});
      baranda('frente', 21, 25.5, a, 2.05, {alto: 0.5, color: MA, vidrio: 0x9fb2ba});
      caja(25.5, 32, a, y + H - 0.5, 1.75, 3.8, 'vidrio', g(4, k));
      ventana('frente', 25.5, 32, a, b, 1.74, {vidrio: g(4, k), marco: MA, nx: 2});
    } else {
      // set-back penthouse levels with continuous terraces
      const z = k === 8 ? 1.65 : 2.3;
      losa(4.7, 34, y - 0.5, y + 0.4, z, 3.8, 'concreto', CO);
      baranda('frente', 4.7, 34, y + 0.4, z + 0.12, {alto: 0.6, color: MA, vidrio: 0x8fa9bb});
      for (let i = 0; i < 5; i++) {
        const x = 5.1 + i * 5.75;
        ventana('frente', x, x + 5.3, y + 0.4, b, 3.8, {vidrio: g(i, k), marco: MA, nx: 2});
      }
    }
    // recessed right end
    banda(k < 8 ? 32 : 34, 36, y, 3.1, 3.8, claro);
    ventana('frente', k < 8 ? 32.4 : 34.2, 35.8, a, b, 3.8, {vidrio: g(5, k), marco: MA});

    // --- left side ---
    pano('izq', 5.6, 6.2, a + 0.4, b, 0.37, 'vidrio', 0x4d5a60);
    losa(0.5, 0.9, y - 0.5, y + 0.45, 8, 17, k >= 3 ? 'concreto' : 'ladrillo', k >= 3 ? CO : BR);
    ventana('izq', 8.2, 12.3, a, b, 0.9, {vidrio: g(6, k), marco: MA, nx: 2});
    ventana('izq', 12.7, 16.8, a, b, 0.9, {vidrio: g(7, k), marco: MA, nx: 2});
    losa(0.45, 1.6, y - 0.5, y + 0.15, 19.5, 28, 'concreto', CO);
    baranda('izq', 19.5, 28, y + 0.15, 0.6, {alto: 0.95, color: MA, vidrio: 0x9fb2ba});
    pano('izq', 19.8, 27.7, y + 0.15, b, 1.57, 'vidrio', 0x55656e);

    // --- right side, facing the gap ---
    caja(36, 36.12, y + 0.3, a, 8, 14, 'concreto', CO);
    ventana('der', 8.1, 10.8, a, b, 36, {vidrio: g(8, k), marco: MA});
    ventana('der', 11.2, 13.9, a, b, 36, {vidrio: g(9, k), marco: MA});
    losa(36, 37, y - 0.5, y + 0.15, 17, 21.5, 'concreto', CO);
    if (k > 0) baranda('der', 17, 21.5, y + 0.15, 36.94, {alto: 0.95, color: MA, vidrio: 0x9fb2ba});
    pano('der', 17.3, 21.2, y + 0.15, b, 36.03, 'vidrio', 0x55656e);

    // --- back ---
    for (let i = 0; i < 6; i++) {
      const x = 2.6 + i * 5.6;
      pano('fondo', x, x + 3.8, a, b, 30.53, 'vidrio', g(i + 2, k));
      pano('fondo', x - 0.1, x + 3.9, a - 0.2, a, 30.54, 'concreto', CO);
    }
  }

  // ================= LEFT BLOCK: TOP =================
  techo(1, 35.8, 3.8, 30.3, T + 0.03, 'concreto', RO);
  const P0 = 34.6, P1 = 35.9;
  losa(1.1, 4.7, P0, P1, 0.3, 1.1, 'concreto', CO);
  losa(4.7, 34, P0, P1 - 0.2, 2.2, 2.5, 'concreto', CO);
  // roof overhang with open pergola slots
  losa(4.7, 7, P0 + 0.1, T, 2.5, 3.8, 'concreto', CO);
  losa(11, 26, P0 + 0.1, T, 2.5, 3.8, 'concreto', CO);
  losa(31, 34, P0 + 0.1, T, 2.5, 3.8, 'concreto', CO);
  for (let i = 0; i < 5; i++) losa(7.55 + i * 0.68, 7.8 + i * 0.68, P0 + 0.1, T, 2.5, 3.8, 'concreto', CO);
  for (let i = 0; i < 6; i++) losa(26.55 + i * 0.72, 26.8 + i * 0.72, P0 + 0.1, T, 2.5, 3.8, 'concreto', CO);
  caja(34, 36.05, P0, P1, 3.6, 3.9, 'concreto', CO);
  caja(0.35, 0.65, P0, P1, 3.2, 30.55, 'concreto', CO);
  caja(0.65, 1.65, P0, T, 8, 28, 'concreto', CO);
  caja(35.8, 36.05, P0, P1, 3.9, 30.55, 'concreto', CO);
  caja(0.35, 36.05, P0, P1, 30.3, 30.55, 'concreto', CO);
  caja(13, 20, T, 37.5, 13, 19, 'ladrillo', BR);
  techo(12.9, 20.1, 12.9, 19.1, 37.55, 'concreto', CO2);
  caja(28, 32, T, 37, 12, 17, 'concreto', CO2);

  // ================= LEFT BLOCK: GROUND FLOOR =================
  caja(3.2, 36, 0, B, 6.2, 30.3, 'ladrillo', PI);
  const cols = [[0.45, 1.45, 1, 3], [0.45, 1.45, 7.6, 8.8], [0.45, 1.45, 17, 19], [0.45, 1.45, 28, 30.3]];
  for (const c of cols) caja(c[0], c[1], 0, B, c[2], c[3], 'ladrillo', BR2);
  caja(24.2, 25.4, 0, B, 2.1, 6.2, 'concreto', CO);
  caja(31.4, 32.4, 0, B, 2.1, 3.6, 'concreto', CO);
  caja(35, 36, 0, B, 3.9, 6.2, 'ladrillo', BR2);
  // raised base and entrance steps
  caja(10.5, 36, 0, 0.9, 1.9, 6.2, 'concreto', CO);
  caja(5.5, 10.5, 0, 0.9, 3.4, 6.2, 'concreto', CO2);
  for (let i = 0; i < 4; i++) caja(5.5, 10.5, 0, 0.18 * (i + 1), 1.8 + i * 0.4, 3.4, 'concreto', CO2);
  ventana('frente', 5.8, 10.2, 0.9, 3.7, 6.2, {vidrio: 0x3f4a50, marco: MA, nx: 4});
  ventana('frente', 11, 17, 0.9, 3.7, 6.2, {vidrio: 0x46535a, marco: MA, nx: 4});
  ventana('frente', 17.6, 23.8, 0.9, 3.7, 6.2, {vidrio: 0x46535a, marco: MA, nx: 4});
  ventana('frente', 26, 34.5, 1.2, 3.7, 6.2, {vidrio: 0x46535a, marco: MA, nx: 5});
  for (let i = 0; i < 4; i++) pano('izq', 9.5 + i * 4.8, 12.5 + i * 4.8, 1, 3.4, 3.17, 'vidrio', 0x46535a);
  for (let i = 0; i < 5; i++) pano('fondo', 4.5 + i * 6.2, 8.5 + i * 6.2, 0.6, 3.2, 30.33, 'vidrio', 0x46535a);

  // ================= GAP: LOW LINK, TERRACE, FENCE =================
  caja(36, 42.9, 0, B, 5, 28, 'ladrillo', BR);
  techo(36, 42.9, 5, 28, B + 0.03, 'concreto', RO);
  losa(36, 42.9, B - 0.15, B + 0.05, 4.9, 5.3, 'concreto', CO);
  caja(36, 42.9, B + 0.05, 5, 5, 5.25, 'ladrillo', BR);
  baranda('frente', 36, 42.9, 5, 5.12, {alto: 1.05, color: 0x6b645c, cada: 0.3});
  caja(36, 42.9, B, 5.2, 27.75, 28, 'ladrillo', BR);
  ventana('frente', 37, 42, 1.2, 3.6, 5, {vidrio: 0x3f4a50, marco: MA, nx: 3});
  caja(36, 42.7, 0, 0.9, 1.9, 5, 'concreto', CO2);
  caja(25.4, 42.7, 0, 0.92, 1.82, 1.92, 'ladrillo', BR);
  caja(25.4, 42.7, 0.9, 1.05, 1.8, 2.1, 'concreto', CO);
  baranda('frente', 25.4, 42.7, 1.05, 1.95, {alto: 1.7, color: 0xb5a68c, cada: 0.3});

  // ================= RIGHT TOWER: MASSING =================
  caja(42.9, 57.6, B, T, 1.2, 25.3, 'ladrillo', BR);
  caja(42.9, 54.8, 0, T, 25.3, 30, 'ladrillo', BR);
  caja(46.6, 48.8, 0, T, 0.3, 1.2, 'ladrillo', BR);
  caja(52, 53.8, B, T, 0.3, 1.2, 'ladrillo', BR);
  caja(46.7, 47.8, T, 36.9, 0.3, 2.6, 'ladrillo', BR);
  cuad([42.9, B, 0.3], [57.6, B, 0.3], [57.6, B, 2.8], [42.9, B, 2.8], 'liso', CO2);

  // ================= RIGHT TOWER: FLOORS =================
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H, a = y + 0.45, b = y + 2.55;
    banda(42.95, 46.6, y, 0.3, 1.2, k >= 3);
    banda(48.8, 52, y, 0.6, 1.2, k >= 8);
    banda(53.8, 57.55, y, 0.3, 1.2, k >= 8);
    ventana('frente', 43.1, 46.5, a, b, 1.2, {vidrio: g(3, k + 1), marco: MA, nx: 2});
    ventana('frente', 48.9, 51.9, a, b, 1.2, {vidrio: g(5, k + 2), marco: MA, nx: 2});
    ventana('frente', 53.9, 57.4, a, b, 1.2, {vidrio: g(8, k + 1), marco: MA, nx: 2});
    // left side, facing the gap
    losa(41.9, 42.9, y - 0.5, y + 0.15, 15, 19.5, 'concreto', CO);
    if (k > 0) baranda('izq', 15, 19.5, y + 0.15, 41.96, {alto: 0.95, color: MA, vidrio: 0x9fb2ba});
    pano('izq', 15.3, 19.2, y + 0.15, b, 42.87, 'vidrio', 0x55656e);
    ventana('izq', 10.5, 13, a, b, 42.9, {vidrio: g(2, k + 3), marco: MA});
    pano('izq', 22, 25, a, b, 42.87, 'vidrio', g(4, k));
    // right side
    for (let i = 0; i < 4; i++) {
      const z = 3 + i * 5.6;
      pano('der', z, z + 3.6, a, b, 57.63, 'vidrio', g(i, k + 1));
      pano('der', z - 0.1, z + 3.7, a - 0.2, a, 57.64, 'concreto', CO);
    }
    // back
    for (let i = 0; i < 2; i++) {
      const x = 44 + i * 5.4;
      pano('fondo', x, x + 4, a, b, 30.03, 'vidrio', g(i + 1, k));
      pano('fondo', x - 0.1, x + 4.1, a - 0.2, a, 30.04, 'concreto', CO);
    }
  }

  // ================= RIGHT TOWER: TOP =================
  techo(43, 57.5, 1.2, 25.2, T + 0.03, 'concreto', RO);
  techo(43, 54.7, 25.2, 29.9, T + 0.03, 'concreto', RO);
  losa(42.9, 46.6, P0, P1, 0.3, 1.3, 'concreto', CO);
  losa(48.8, 57.6, P0, P1, 0.3, 1.3, 'concreto', CO);
  caja(47.8, 48.8, T, P1, 0.3, 1.3, 'ladrillo', BR);
  caja(42.85, 43.1, P0, P1, 1.3, 30, 'concreto', CO);
  caja(57.4, 57.65, P0, P1, 1.3, 25.35, 'concreto', CO);
  caja(54.8, 57.65, P0, P1, 25.1, 25.35, 'concreto', CO);
  caja(54.6, 54.85, P0, P1, 25.3, 30.05, 'concreto', CO);
  caja(42.85, 54.85, P0, P1, 29.8, 30.05, 'concreto', CO);
  caja(46, 52, T, 37.4, 10, 17, 'ladrillo', BR);
  techo(45.9, 52.1, 9.9, 17.1, 37.45, 'concreto', CO2);
  // light steel pergola on the front-left terrace
  caja(43.1, 43.2, P1, 36.8, 0.5, 0.6, 'metal', MA);
  caja(43.1, 43.2, T, 36.8, 3.4, 3.5, 'metal', MA);
  caja(46.6, 46.7, T, 36.8, 3.4, 3.5, 'metal', MA);
  caja(43.1, 46.7, 36.7, 36.85, 0.5, 0.6, 'metal', MA);
  caja(43.1, 46.7, 36.7, 36.85, 3.4, 3.5, 'metal', MA);
  for (let i = 0; i < 5; i++) caja(43.1 + i * 0.85, 43.2 + i * 0.85, 36.72, 36.85, 0.6, 3.4, 'metal', MA);

  // ================= RIGHT TOWER: GROUND FLOOR =================
  caja(42.9, 57.2, 0, B, 2.8, 25.3, 'ladrillo', PI);
  caja(52, 53.2, 0, B, 1, 2.8, 'liso', PI);
  caja(57, 57.55, 0, B, 1, 3.4, 'ladrillo', BR2);
  ventana('frente', 53.4, 56.7, 0.3, 3.5, 2.8, {vidrio: 0x3f4a50, marco: MA, nx: 3});
  ventana('frente', 49, 51.7, 1.2, 3.6, 2.8, {vidrio: 0x46535a, marco: MA, nx: 2});
  ventana('frente', 43.4, 46.3, 1.2, 3.6, 2.8, {vidrio: 0x46535a, marco: MA, nx: 2});
  caja(53.2, 57, 0, 0.3, 1.2, 2.8, 'concreto', CO2);
  caja(42.9, 52, 0, 0.95, 0.35, 2.8, 'ladrillo', BR);
  caja(42.9, 52, 0.95, 1.1, 0.3, 0.7, 'concreto', CO);
  for (let i = 0; i < 4; i++) pano('der', 5 + i * 5, 8 + i * 5, 1, 3.3, 57.23, 'vidrio', 0x46535a);
  for (let i = 0; i < 2; i++) pano('fondo', 44 + i * 5.4, 48 + i * 5.4, 0.6, 3.2, 30.03, 'vidrio', 0x46535a);
}
