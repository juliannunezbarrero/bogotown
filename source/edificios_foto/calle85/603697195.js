export const medidas = { ancho: 41, fondo: 22.7, alto: 35.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa28c78, BR2 = 0xab9683, SOF = 0x866c57, OSC = 0x23262a;
  const VID = 0x3d4a50, BAR = 0x9fb8b6, CON = 0x9a958c;
  const F0 = 3.2, H = 3.05, N = 9, TOP = F0 + N * H;
  const op = (nx, ny) => ({ vidrio: VID, marco: OSC, nx: nx || 1, ny: ny || 1 });
  const rail = { alto: 0.6, color: 0x2e3336, vidrio: BAR, cada: 1.6 };

  // ---------- Main volumes ----------
  caja(0.2, 39, 2.85, TOP, 1.7, 17, 'ladrillo', BR);
  caja(0.2, 38, 0, 2.85, 3.5, 17, 'ladrillo', 0x7d6a5b);
  caja(6, 33, 0, TOP, 17, 22.4, 'ladrillo', BR);
  // Blank brick pier at the right corner, and rear pier on the right side
  caja(35.5, 39.5, 0, TOP + 0.95, 1, 4, 'ladrillo', BR);
  caja(37.9, 39.5, 0, TOP + 0.85, 14.5, 17, 'ladrillo', BR);
  // Brick bay between the balconies, and dividing fin
  caja(14, 20.5, 2.85, TOP + 0.8, 0.12, 1.7, 'ladrillo', BR);
  caja(28.3, 28.7, 2.85, TOP, 0.15, 1.7, 'ladrillo', BR);

  // Oblique brick panel with optional glass guard above
  const oblicuo = (x0, z0, x1, z1, y0, y1) => {
    cuad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], 'ladrillo', BR2);
    cuad([x0, y1, z0], [x1, y1, z1], [x1, y1 + 0.56, z1], [x0, y1 + 0.56, z0], 'vidrio', BAR);
    cuad([x0, y1 + 0.55, z0], [x1, y1 + 0.55, z1], [x1, y1 + 0.61, z1], [x0, y1 + 0.61, z0], 'metal', 0x2e3336);
  };

  // ---------- Bands, balconies and windows on each storey ----------
  for (let i = 0; i <= N; i++) {
    const f = F0 + i * H, a = f - 0.35, b = f + 0.85;

    // Continuous front band and balcony slabs
    caja(0.2, 28.5, a, b, 0, 0.2, 'ladrillo', BR2);
    caja(0.2, 0.4, a, b, 0.2, 1.7, 'ladrillo', BR2);
    caja(0.4, 14, a + 0.01, f, 0.2, 1.7, 'ladrillo', SOF);
    caja(20.5, 28.5, a + 0.01, f, 0.2, 1.7, 'ladrillo', SOF);
    baranda('frente', 0.3, 14, b, 0.1, rail);
    baranda('izq', 0.1, 1.7, b, 0.3, rail);
    baranda('frente', 20.5, 28.4, b, 0.1, rail);

    // Projecting balcony with splayed ends beside the pier
    for (const y of [a + 0.01, f]) {
      const c = y === f ? CON : SOF;
      cuad([28.5, y, 0], [29.5, y, -0.8], [34, y, -0.8], [35.5, y, 1], 'ladrillo', c);
      cuad([28.5, y, 0], [35.5, y, 1], [35.5, y, 1.7], [28.5, y, 1.7], 'ladrillo', c);
    }
    caja(29.5, 34, a, b, -0.8, -0.6, 'ladrillo', BR2);
    oblicuo(28.5, 0, 29.5, -0.8, a, b);
    oblicuo(34, -0.8, 35.5, 1, a, b);
    baranda('frente', 29.5, 34, b, -0.7, rail);

    // Right side balconies
    caja(39, 40.8, a + 0.01, f, 2.4, 13, 'ladrillo', SOF);
    for (const y of [a + 0.01, f]) {
      cuad([39, y, 13], [41, y, 13], [39.5, y, 14.5], [39, y, 14.5], 'ladrillo', y === f ? CON : SOF);
    }
    caja(39.5, 41, a, b, 2.2, 2.4, 'ladrillo', BR2);
    caja(40.8, 41, a, b, 2.4, 13, 'ladrillo', BR2);
    oblicuo(41, 13, 39.5, 14.5, a, b);
    baranda('frente', 39.5, 40.9, b, 2.3, rail);
    baranda('der', 2.3, 13, b, 40.9, rail);

    // Small vent grilles in the band
    pano('frente', 14.7, 15.2, f + 0.25, f + 0.45, -0.01, 'metal', 0x4a4742);

    if (i === N) continue;
    const t = f + 2.6;

    // Main facade
    ventana('frente', 1.5, 7.3, f + 0.05, t, 1.7, op(2));
    ventana('frente', 7.4, 13.2, f + 0.05, t, 1.7, op(2));
    ventana('frente', 15.2, 18.4, f + 0.86, t, 0.12, op(3));
    ventana('frente', 21, 24, f + 0.05, t, 1.7, op(2));
    ventana('frente', 24.7, 27.8, f + 0.05, t, 1.7, op(2));
    ventana('frente', 29.2, 31.4, f + 0.05, t, 1.7, op(2));
    ventana('frente', 32, 35.3, f + 0.05, t, 1.7, op(2));

    // Right side
    ventana('der', 4.4, 9, f + 0.05, t, 39, op(3));
    ventana('der', 9.6, 14, f + 0.05, t, 39, op(3));

    // Left side: wide windows, a small one, and a second wide column
    const alta = i >= N - 2;
    ventana('izq', 3.6, 9.4, f + (alta ? 0.4 : 0.8), t, 0.2, op(alta ? 2 : 4));
    ventana('izq', 10.7, 11.7, f + 1.1, f + 2.3, 0.2, op(1));
    ventana('izq', 13, 16.3, f + 0.6, t, 0.2, op(2));
    pano('izq', 2.6, 17, f - 0.3, f - 0.12, 0.18, 'liso', 0x8b7766);

    // Back and rear wing sides
    rejilla(7, 32, f + 0.8, f + 2.5, 5, 1, (p, q, r, s) => {
      ventana('fondo', p, q, r, s, 22.4, op(2));
    }, { margenX: 0.9, margenY: 0 });
    ventana('fondo', 1.5, 4.8, f + 0.8, f + 2.5, 17, op(2));
    ventana('fondo', 34.2, 37.2, f + 0.8, f + 2.5, 17, op(2));
    ventana('izq', 18.6, 20.8, f + 0.9, f + 2.4, 6, op(2));
    ventana('der', 18.6, 20.8, f + 0.9, f + 2.4, 33, op(2));
  }

  // ---------- Recessed ground floor ----------
  caja(0.2, 1.2, 0, 2.86, 0.6, 3.5, 'ladrillo', BR2);
  for (const x of [7.5, 14, 20.5, 28.3]) {
    caja(x, x + 0.5, 0, 2.86, 1.2, 1.7, 'concreto', 0x80766b);
  }
  ventana('frente', 2, 7.4, 0.15, 2.7, 3.5, op(4));
  ventana('frente', 8.2, 13.8, 0.15, 2.7, 3.5, op(4));
  ventana('frente', 14.8, 20.2, 0.15, 2.7, 3.5, op(4));
  pano('frente', 21.2, 27.8, 0, 2.6, 3.48, 'metal', 0x292c2e);
  for (let k = 0; k < 6; k++) {
    pano('frente', 21.3, 27.7, 0.35 + k * 0.38, 0.39 + k * 0.38, 3.46, 'metal', 0x4a4e50);
  }
  ventana('frente', 29.2, 34.8, 0.15, 2.7, 3.5, op(4));

  // Entrance and garage below the right side balconies
  ventana('der', 5, 8, 0.05, 2.55, 38, op(4, 1));
  caja(38, 38.12, 0.9, 1.2, 6.45, 6.55, 'metal', 0xb0aca2);
  pano('der', 9.2, 13.8, 0, 2.5, 38.02, 'metal', 0x2b2d2f);
  for (let k = 0; k < 6; k++) {
    pano('der', 9.3, 13.7, 0.3 + k * 0.38, 0.34 + k * 0.38, 38.04, 'metal', 0x4d5052);
  }
  caja(39, 39.4, 0, 2.86, 8.4, 8.8, 'ladrillo', BR);
  ventana('izq', 5, 9, 0.8, 2.4, 0.2, op(3));
  ventana('izq', 13, 16, 0.8, 2.4, 0.2, op(2));
  pano('fondo', 10, 12, 0, 2.3, 22.43, 'metal', 0x34373a);
  ventana('fondo', 15, 20, 0.9, 2.4, 22.4, op(3));
  ventana('fondo', 24, 29, 0.9, 2.4, 22.4, op(3));

  // Black and yellow sign on the corner pier
  caja(38.55, 39.45, 0.75, 2.45, 0.92, 1, 'metal', 0x1c1d1d);
  aviso('frente', 38.58, 39.42, 0.8, 2.4, 0.9, 'OCHO 85', { fondo: 0x1c1d1d, tinta: 0xe0b32a });

  // ---------- Roof terrace ----------
  techo(0.4, 39, 1.7, 17, TOP + 0.02, 'concreto', CON);
  techo(6.2, 32.8, 17, 22.2, TOP + 0.02, 'concreto', CON);
  const P = TOP + 0.85;
  caja(0.2, 0.4, TOP, P, 1.7, 17, 'ladrillo', BR2);
  caja(0.4, 6, TOP, P, 16.8, 17, 'ladrillo', BR2);
  caja(33, 38, TOP, P, 16.8, 17, 'ladrillo', BR2);
  caja(6, 6.2, TOP, P, 17, 22.4, 'ladrillo', BR2);
  caja(32.8, 33, TOP, P, 17, 22.4, 'ladrillo', BR2);
  caja(6.2, 32.8, TOP, P, 22.2, 22.4, 'ladrillo', BR2);
  baranda('izq', 1.7, 17, P, 0.3, rail);
  baranda('fondo', 6.2, 32.8, P, 22.3, rail);

  // Set-back rooftop rooms
  caja(9, 31, TOP, TOP + 2.8, 6, 15.5, 'ladrillo', BR);
  caja(8.7, 31.3, TOP + 2.8, TOP + 3.05, 5.7, 15.8, 'concreto', 0xa39d92);
  rejilla(9.5, 30.5, TOP + 0.2, TOP + 2.5, 5, 1, (p, q, r, s) => {
    ventana('frente', p, q, r, s, 6, op(2));
    ventana('fondo', p, q, r, s, 15.5, op(2));
  }, { margenX: 0.4, margenY: 0 });
  ventana('izq', 7, 12, TOP + 0.2, TOP + 2.5, 9, op(3));
  ventana('der', 7, 12, TOP + 0.2, TOP + 2.5, 31, op(3));

  // Lift and stair core, chimney
  caja(17, 23, TOP + 3.05, 35, 9, 14, 'ladrillo', BR);
  caja(16.9, 23.1, 35, 35.2, 8.9, 14.1, 'concreto', 0x8f8a81);
  caja(2, 3.5, TOP, TOP + 2.5, 12.5, 14, 'ladrillo', BR);

  // Dark pergola at the front left corner
  for (const x of [1, 7.3]) for (const z of [2.2, 6.2]) {
    caja(x, x + 0.12, TOP, TOP + 2.5, z, z + 0.12, 'metal', OSC);
  }
  caja(0.9, 7.5, TOP + 2.5, TOP + 2.65, 2.1, 2.3, 'metal', OSC);
  caja(0.9, 7.5, TOP + 2.5, TOP + 2.65, 6.15, 6.35, 'metal', OSC);
  for (let k = 0; k < 10; k++) {
    const x = 0.95 + k * 0.71;
    caja(x, x + 0.1, TOP + 2.6, TOP + 2.75, 2.1, 6.35, 'metal', OSC);
  }
}
