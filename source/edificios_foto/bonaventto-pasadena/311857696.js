export const medidas = { ancho: 24.3, fondo: 9.0, alto: 7.12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xeeeef0, W2 = 0xe2e3e6, SOF = 0xd3d5d9, ROOF = 0xb4b5b5;
  const TEAL = 0x1f7f93, MAR = 0x4a2426, STONE = 0xbdbab2, DARK = 0x2b3034;
  const GL = 0x6f8794, GD = 0x39434a, MW = 0xf4f4f4;
  const L = 'liso';
  const win = (c, a0, a1, y0, y1, p, o) =>
    ventana(c, a0, a1, y0, y1, p, Object.assign({ vidrio: GL, marco: MW, grosor: 0.06, saliente: 0.05 }, o || {}));
  const horiz = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], L, col);

  // ---------- LOW LEFT WING, PATIO WALL ----------
  caja(0.05, 5.4, 0, 2.35, 0.3, 8.9, L, W);
  techo(0.15, 5.3, 0.4, 8.8, 2.37, 'concreto', ROOF);
  // louvred metal door
  caja(0.25, 1.45, 0, 2.05, 0.2, 0.32, 'metal', 0xdfe1e3);
  for (let i = 0; i < 14; i++) caja(0.33, 1.37, 0.2 + i * 0.125, 0.25 + i * 0.125, 0.17, 0.21, 'metal', 0xb9bdc1);
  // white gate panels
  for (let i = 0; i < 3; i++) {
    const a = 1.65 + i * 1.22;
    caja(a, a + 1.17, 0.05, 2.1, 0.25, 0.32, 'metal', 0xe9eaec);
  }
  pano('frente', 4.95, 5.2, 1.0, 1.7, 0.29, 'metal', 0x9da2a6);
  baranda('frente', 0.1, 5.35, 2.35, 0.4, { alto: 0.7, color: 0xe6e8ea, cada: 0.22 });

  caja(5.4, 11.7, 0, 2.8, 0.9, 1.1, L, W);
  caja(5.4, 11.7, 2.76, 2.82, 0.86, 1.14, L, W2);
  baranda('frente', 5.45, 11.65, 2.82, 1.0, { alto: 0.95, color: 0xe6e8ea, cada: 0.18 });
  // barred window in the patio wall
  win('frente', 8.2, 10.1, 1.75, 2.55, 0.9, { vidrio: GD });
  for (let i = 0; i < 15; i++) {
    const a = 8.28 + i * 0.123;
    caja(a, a + 0.035, 1.75, 2.55, 0.81, 0.86, 'metal', 0xf0f0f0);
  }
  caja(8.18, 10.12, 1.72, 1.77, 0.8, 0.9, 'metal', 0xf0f0f0);
  caja(8.18, 10.12, 2.53, 2.58, 0.8, 0.9, 'metal', 0xf0f0f0);
  // single-storey volume behind the patio
  caja(5.4, 11.95, 0, 2.7, 5.9, 8.9, L, W);
  techo(5.5, 11.85, 6.0, 8.8, 2.72, 'concreto', ROOF);
  win('frente', 6.2, 8.2, 0.3, 2.3, 5.9, { nx: 2 });
  win('frente', 9.0, 10.8, 0.9, 2.3, 5.9, { nx: 2 });

  // ---------- GROUND FLOOR OF THE HOUSE ----------
  caja(11.9, 23.0, 0, 2.9, 2.0, 8.9, L, W);
  caja(17.6, 23.0, 0, 2.9, 0.9, 2.0, L, W);
  caja(21.85, 23.3, 0, 0.88, 0.8, 3.75, L, W);
  caja(22.9, 23.25, 0, 2.9, 3.7, 8.9, L, W);
  caja(11.6, 11.75, 0, 2.9, 0.9, 2.1, L, W);
  caja(11.6, 11.95, 0, 2.9, 2.0, 2.2, L, W);
  techo(11.6, 11.95, 0.9, 2.1, 2.9, L, W);
  // curved walls flanking the entrance, with maroon skirting
  const N = 12;
  const curve = (cx, rx, rz, y0, y1, col) => {
    for (let i = 0; i < N; i++) {
      const t0 = i / N * Math.PI / 2, t1 = (i + 1) / N * Math.PI / 2;
      const xa = cx + rx * Math.cos(t0), za = 2.0 - rz * Math.sin(t0);
      const xb = cx + rx * Math.cos(t1), zb = 2.0 - rz * Math.sin(t1);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], L, col);
    }
  };
  curve(17.6, -1.2, 1.1, 0, 2.9, W);
  curve(17.6, -1.22, 1.12, 0, 0.53, MAR);
  curve(11.7, 0.9, 1.1, 0, 2.9, W);
  curve(11.7, 0.92, 1.12, 0, 0.53, MAR);
  // panel joints on the front wall
  pano('frente', 19.35, 19.37, 0, 2.9, 0.893, L, 0xcfd1d5);
  pano('frente', 19.85, 19.87, 0, 2.9, 0.893, L, 0xcfd1d5);

  // entrance steps
  caja(11.9, 17.0, 0, 0.22, -0.1, 2.0, 'concreto', STONE);
  cuad([17.0, 0, -0.1], [17.7, 0, 0.6], [17.7, 0.22, 0.6], [17.0, 0.22, -0.1], 'concreto', STONE);
  cuad([17.0, 0.22, -0.1], [17.7, 0.22, 0.6], [17.7, 0.22, 0.95], [17.0, 0.22, 1.5], 'concreto', STONE);
  cuad([17.7, 0, 0.6], [17.7, 0, 0.95], [17.7, 0.22, 0.95], [17.7, 0.22, 0.6], 'concreto', STONE);
  caja(12.4, 16.5, 0.2, 0.45, 0.4, 2.0, 'concreto', 0xc6c3bb);
  cuad([16.5, 0.2, 0.4], [17.1, 0.2, 1.0], [17.1, 0.45, 1.0], [16.5, 0.45, 0.4], 'concreto', 0xc6c3bb);
  cuad([16.5, 0.45, 0.4], [17.1, 0.45, 1.0], [17.1, 0.45, 1.6], [16.5, 0.45, 1.6], 'concreto', 0xc6c3bb);
  techo(12.45, 16.5, 0.52, 0.56, 0.455, L, DARK);
  techo(11.95, 17.0, 0.02, 0.06, 0.225, L, DARK);
  for (let i = 0; i < 3; i++) {
    const a = 13.3 + i * 1.4;
    pano('frente', a, a + 0.035, 0, 0.22, -0.106, L, DARK);
    pano('frente', a, a + 0.035, 0.22, 0.45, 0.394, L, DARK);
    techo(a, a + 0.035, 0.4, 2.0, 0.456, L, DARK);
  }
  // skirting on the recessed wall
  caja(12.6, 13.5, 0.45, 0.54, 1.96, 2.0, L, MAR);
  caja(14.65, 16.4, 0.45, 0.54, 1.96, 2.0, L, MAR);
  // left pier standing proud, door, dark strips
  caja(12.75, 13.5, 0.45, 2.9, 1.82, 2.0, L, W);
  pano('frente', 12.62, 12.74, 0.65, 2.45, 1.985, 'vidrio', GD);
  aviso('frente', 12.95, 13.27, 2.55, 2.68, 1.81, '58 - 15', { fondo: 0x1d2a28, tinta: 0xffffff });
  caja(13.52, 14.62, 0.45, 2.85, 1.95, 2.0, L, 0xf6f6f6);
  pano('frente', 13.5, 13.53, 0.45, 2.88, 1.94, L, 0xa9acb0);
  pano('frente', 14.62, 14.65, 0.45, 2.88, 1.94, L, 0xa9acb0);
  pano('frente', 14.25, 14.47, 2.02, 2.78, 1.94, 'vidrio', DARK);
  pano('frente', 14.25, 14.47, 1.72, 1.94, 1.94, 'vidrio', DARK);
  pano('frente', 14.25, 14.47, 0.55, 1.62, 1.94, 'vidrio', DARK);
  caja(13.62, 13.8, 1.45, 1.49, 1.88, 1.95, 'metal', 0x8b8f93);
  caja(13.62, 13.68, 1.66, 1.72, 1.91, 1.95, 'metal', 0x8b8f93);
  // intercom
  caja(14.78, 14.98, 2.0, 2.28, 1.92, 2.0, 'metal', 0xb9bcbe);
  pano('frente', 14.82, 14.94, 2.15, 2.24, 1.914, L, 0x33383b);
  // narrow dark window beside the curved wall
  win('frente', 15.98, 16.36, 0.62, 2.5, 2.0, { vidrio: DARK });

  // ground-floor corner glazing
  win('frente', 21.9, 22.3, 0.9, 2.85, 0.9, { vidrio: 0x8d9994 });
  win('frente', 22.3, 23.0, 0.9, 2.85, 0.9, { vidrio: 0x8d9994 });
  win('der', 0.92, 2.6, 0.9, 2.85, 23.0, { vidrio: 0x7e8c8c });
  win('der', 2.6, 3.68, 0.9, 2.85, 23.0, { vidrio: 0x7e8c8c });
  // side window with horizontal louvres
  win('der', 5.5, 7.7, 0.85, 2.6, 23.25, { vidrio: 0x59646b, nx: 2 });
  for (let i = 0; i < 12; i++) {
    const y = 0.95 + i * 0.135;
    caja(23.25, 23.33, y, y + 0.05, 5.56, 7.64, 'metal', 0xdadde0);
  }

  // ---------- UPPER FLOOR: RIGHT BLOCK ----------
  caja(16.3, 23.55, 2.9, 5.75, 0.45, 8.9, L, W);
  caja(15.3, 16.4, 2.9, 5.75, 0.8, 8.9, L, W2);
  caja(15.7, 19.35, 2.9, 4.2, 0.1, 0.85, L, W);
  caja(19.85, 23.9, 2.9, 4.2, 0.1, 1.6, L, W);
  caja(17.7, 19.35, 4.2, 5.4, 0.1, 0.5, L, W);
  caja(19.85, 21.5, 4.2, 5.4, 0.1, 0.5, L, W);
  caja(15.7, 23.9, 5.4, 5.75, 0.1, 0.85, L, W);
  caja(23.4, 23.9, 5.4, 5.75, 0.1, 1.6, L, W);
  caja(23.4, 23.9, 2.9, 5.75, 1.6, 8.9, L, W);
  horiz(15.7, 23.9, 0.1, 0.8, 5.395, SOF);
  horiz(23.5, 23.9, 0.1, 1.6, 5.393, SOF);
  horiz(15.7, 23.9, 0.1, 8.9, 2.895, SOF);
  // recessed teal slot
  pano('frente', 19.35, 19.85, 2.9, 5.4, 0.44, L, TEAL);
  pano('der', 0.1, 0.45, 2.9, 5.4, 19.356, L, 0x186a7c);
  pano('izq', 0.1, 0.45, 2.9, 5.4, 19.844, L, 0x2790a5);
  // projecting sills
  caja(15.66, 17.75, 4.18, 4.24, 0.04, 0.5, L, 0xf7f7f7);
  caja(21.45, 23.96, 4.18, 4.24, 0.04, 0.5, L, 0xf7f7f7);
  caja(23.5, 23.96, 4.18, 4.24, 0.5, 1.62, L, 0xf7f7f7);
  // left window with its glazed return
  win('frente', 16.3, 17.3, 4.24, 5.4, 0.45);
  win('frente', 17.3, 17.7, 4.24, 5.4, 0.45);
  pano('izq', 0.47, 0.8, 4.24, 5.4, 16.29, 'vidrio', GL);
  // corner window
  win('frente', 21.5, 21.9, 4.24, 5.4, 0.45);
  win('frente', 21.9, 23.55, 4.24, 5.4, 0.45);
  win('der', 0.45, 1.6, 4.24, 5.4, 23.55);
  // right side windows
  win('der', 4.5, 5.25, 4.1, 5.5, 23.9);
  win('der', 5.9, 7.7, 4.1, 5.5, 23.9);
  win('der', 7.7, 8.15, 4.1, 5.5, 23.9);
  caja(23.9, 23.97, 4.04, 4.1, 4.45, 5.3, L, 0xf7f7f7);
  caja(23.9, 23.97, 4.04, 4.1, 5.85, 8.2, L, 0xf7f7f7);
  pano('der', 1.7, 8.9, 3.98, 4.0, 23.905, L, 0xd5d7da);
  // street sign
  aviso('der', 0.4, 1.1, 3.02, 3.26, 23.92, 'CARRERA 47', { fondo: 0x17604a, tinta: 0xffffff });

  // ---------- UPPER FLOOR: LEFT BLOCK ----------
  caja(12.25, 15.35, 2.9, 5.45, 0.6, 8.9, L, W);
  caja(11.9, 15.35, 2.9, 4.1, 0.3, 8.9, L, W);
  caja(11.9, 12.4, 4.1, 5.45, 1.8, 8.9, L, W);
  caja(11.9, 15.35, 5.25, 5.45, 0.3, 1.8, L, W);
  horiz(11.9, 15.35, 0.3, 1.8, 5.245, SOF);
  horiz(11.9, 15.35, 0.3, 8.9, 2.895, SOF);
  caja(11.85, 15.38, 4.08, 4.14, 0.24, 0.62, L, 0xf7f7f7);
  caja(11.85, 12.3, 4.08, 4.14, 0.6, 1.82, L, 0xf7f7f7);
  win('frente', 12.25, 13.55, 4.14, 5.25, 0.6, { vidrio: 0x8b9a9b });
  win('frente', 13.55, 13.9, 4.14, 5.25, 0.6, { vidrio: 0x77868a });
  win('frente', 13.9, 15.25, 4.14, 5.25, 0.6, { vidrio: 0x8b9a9b });
  win('izq', 0.6, 1.8, 4.14, 5.25, 12.25, { vidrio: 0x8b9a9b });
  // roller blinds seen as pale bands
  pano('frente', 12.35, 13.46, 5.0, 5.17, 0.585, L, 0xc9cbc6);
  pano('frente', 14.0, 15.16, 4.95, 5.17, 0.585, L, 0xc9cbc6);
  // inferred patio side
  win('izq', 3.6, 5.2, 4.1, 5.2, 11.9, { nx: 2 });
  win('izq', 6.6, 7.8, 4.1, 5.2, 11.9, { nx: 2 });
  win('izq', 3.0, 4.8, 0.1, 2.3, 11.9, { nx: 2 });

  // ---------- SLOPED ROOFS WITH DEEP FASCIAS ----------
  const prism = (x0, x1, yb, ya, yc, z0, z1) => {
    cuad([x0, yb, z0], [x1, yb, z0], [x1, yc, z0], [x0, ya, z0], L, W);
    cuad([x0, yb, z1], [x1, yb, z1], [x1, yc, z1], [x0, ya, z1], L, W);
    cuad([x0, yb, z0], [x0, yb, z1], [x0, ya, z1], [x0, ya, z0], L, W);
    cuad([x1, yb, z0], [x1, yb, z1], [x1, yc, z1], [x1, yc, z0], L, W);
    cuad([x0, ya, z0], [x1, yc, z0], [x1, yc, z1], [x0, ya, z1], L, 0xf4f4f5);
    horiz(x0, x1, z0, z1, yb, SOF);
  };
  // right block: high at the joint, falling to the street corner
  prism(15.5, 24.25, 5.75, 7.09, 6.25, -0.4, 9.0);
  const yr = x => 7.09 + (x - 15.5) * (6.25 - 7.09) / 8.75 + 0.02;
  cuad([15.75, yr(15.75), -0.15], [24.0, yr(24.0), -0.15], [24.0, yr(24.0), 8.75], [15.75, yr(15.75), 8.75], 'concreto', ROOF);
  // thin drip line at the top of the fascia
  cuad([15.5, 7.0, -0.406], [24.25, 6.16, -0.406], [24.25, 6.18, -0.406], [15.5, 7.02, -0.406], L, 0xc9cbce);
  pano('der', -0.4, 9.0, 6.14, 6.16, 24.256, L, 0xc9cbce);
  // left block: rises from the patio side, then levels off
  prism(11.4, 14.9, 5.42, 5.56, 6.82, 0.0, 9.0);
  prism(14.9, 15.55, 5.42, 6.82, 6.82, 0.0, 9.0);
  const yl = x => 5.56 + (x - 11.4) * (6.82 - 5.56) / 3.5 + 0.02;
  cuad([11.65, yl(11.65), 0.25], [14.9, yl(14.9), 0.25], [14.9, yl(14.9), 8.75], [11.65, yl(11.65), 8.75], 'concreto', ROOF);

  // small fittings: corner camera, side spotlights, entrance camera
  caja(23.35, 23.5, 5.6, 5.75, -0.1, 0.1, 'metal', 0xe8e8e8);
  pano('frente', 23.38, 23.47, 5.63, 5.72, -0.106, L, DARK);
  for (const z of [1.9, 5.5, 8.4]) caja(23.9, 24.08, 5.62, 5.75, z, z + 0.14, 'metal', 0xd8d8d8);
  caja(12.62, 12.76, 2.76, 2.9, 1.5, 1.7, 'metal', 0x2f3335);

  // ---------- BACK (inferred) ----------
  win('fondo', 12.8, 14.4, 4.1, 5.2, 8.9, { nx: 2 });
  win('fondo', 17.0, 18.6, 4.1, 5.3, 8.9, { nx: 2 });
  win('fondo', 20.6, 22.2, 4.1, 5.3, 8.9, { nx: 2 });
  win('fondo', 17.0, 18.6, 1.0, 2.3, 8.9, { nx: 2 });
  win('fondo', 20.6, 22.2, 1.0, 2.3, 8.9, { nx: 2 });
}
