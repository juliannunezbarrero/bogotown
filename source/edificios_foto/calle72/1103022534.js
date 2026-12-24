export const medidas = { ancho: 32, fondo: 30.5, alto: 43 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x838a88, PIER = 0x959b9a, CLARO = 0xa3a8a6, OSC = 0x23272a, MARCO = 0x202427;
  const VID = 0x39434d, VAZ = 0x465a72, TECHO = 0x70736f;
  const B = 6.6, H = 3.0, N = 11, NW = 8, W = 1.6;
  const vo = { vidrio: VID, marco: MARCO };

  // ---------- PODIUM ----------
  caja(0, 23.8, 0, 4.7, 0, 2.5, 'concreto', GRIS);
  caja(28.4, 31.9, 0, 4.7, 0, 2.5, 'concreto', CLARO);
  caja(0, 31.9, 4.7, B, -0.5, 2.5, 'concreto', GRIS);
  pano('frente', 0, 31.9, 4.7, 4.82, -0.51, 'liso', 0x4d5352);
  caja(0, 31.9, B, B + 0.1, -0.55, -0.25, 'liso', 0x5a605f);
  caja(0, 8.5, 0, B, 2.5, 12, 'concreto', GRIS);
  caja(8.5, 16, 0, B, 2.5, 22, 'concreto', GRIS);
  caja(16, 31.9, 0, B, 2.5, 30, 'concreto', GRIS);
  techo(0.1, 14.2, 0, 11.9, B + 0.02, 'concreto', TECHO);
  caja(0, 0.2, B, B + 0.3, -0.25, 12, 'concreto', GRIS);
  caja(0.2, 8.5, B, B + 0.3, 11.8, 12, 'concreto', GRIS);

  // Floodlights on the fascia
  for (const x of [3.2, 10.4, 18.7, 26.4]) {
    caja(x - 0.05, x + 0.05, 5.5, 5.95, -0.75, -0.5, 'metal', OSC);
    caja(x - 0.2, x + 0.2, 5.85, 6.0, -1.1, -0.7, 'metal', OSC);
  }

  // Drugstore
  ventana('frente', 0.7, 3.0, 0.1, 3.3, 0, { vidrio: 0x5c6a70, marco: 0x777d7f, nx: 2 });
  ventana('frente', 3.0, 5.0, 0.1, 3.3, 0, { vidrio: 0x47555c, marco: 0x777d7f, nx: 2 });
  ventana('frente', 5.0, 7.2, 0.1, 3.3, 0, { vidrio: 0x5c6a70, marco: 0x777d7f, nx: 2 });
  caja(0.7, 7.2, 2.4, 2.95, -0.09, 0, 'liso', 0x8b9897);
  caja(0.7, 7.2, 3.35, 4.65, -0.2, 0, 'liso', 0x43295f);
  aviso('frente', 0.9, 6.5, 3.45, 4.55, -0.22, 'Droguería Colsubsidio', { fondo: 0x43295f, tinta: 0xffffff });
  pano('frente', 6.55, 7.15, 3.45, 4.55, -0.22, 'liso', 0xf0b72b);
  aviso('frente', 0.75, 1.45, 0.3, 2.2, -0.1, '10%', { fondo: 0x5a3185, tinta: 0xffd23c });
  aviso('frente', 1.55, 2.4, 0.3, 2.2, -0.1, '30%', { fondo: 0xe8bd35, tinta: 0x43295f });
  caja(7.25, 7.85, 0, 4.7, -0.12, 0, 'liso', 0x17191b);

  // Restaurant / convenience shop
  ventana('frente', 7.9, 10.0, 0.1, 3.8, 0, { vidrio: 0x39363a, marco: OSC, nx: 2 });
  ventana('frente', 10.0, 12.2, 0.1, 3.8, 0, { vidrio: 0x2f3236, marco: OSC, nx: 2 });
  ventana('frente', 12.2, 14.2, 0.1, 3.8, 0, { vidrio: 0x39363a, marco: OSC, nx: 2 });
  caja(7.9, 14.2, 3.85, 4.65, -0.12, 0, 'liso', 0x24231f);
  aviso('frente', 8.7, 12.2, 3.9, 4.6, -0.14, 'COMBO72', { fondo: 0x3a3218, tinta: 0xf0ce45 });
  aviso('frente', 8.0, 9.6, 0.4, 2.5, -0.1, 'Platos a la carta', { fondo: 0xc8432f, tinta: 0xffffff });
  pano('frente', 10.8, 11.6, 0.2, 1.2, -0.1, 'liso', 0xc92b2b);
  aviso('frente', 12.3, 13.2, 0.3, 1.8, -0.1, 'MENÚ', { fondo: 0x1c1f1e, tinta: 0xdedede });
  pano('frente', 13.35, 13.95, 0.2, 2.2, -0.1, 'liso', 0xbd2930);
  caja(14.2, 14.5, 0, 4.7, -0.12, 0, 'liso', 0x17191b);

  // Frosted glass front with dark horizontal lines
  const fro = { vidrio: 0x929a99, marco: 0x6d7473, grosor: 0.05 };
  ventana('frente', 14.5, 17.6, 0.3, 4.65, 0, fro);
  ventana('frente', 17.6, 20.0, 3.0, 4.65, 0, fro);
  ventana('frente', 20.0, 23.1, 0.3, 4.65, 0, fro);
  ventana('frente', 17.6, 18.9, 0.1, 3.0, 0, { vidrio: 0x66706f, marco: 0x555c5b });
  ventana('frente', 18.9, 20.0, 0.1, 3.0, 0, { vidrio: 0x252a2d, marco: OSC });
  for (const y of [0.9, 1.6, 2.3, 3.05, 3.55]) {
    pano('frente', 14.55, 17.55, y, y + 0.08, -0.08, 'liso', 0x363c3d);
    pano('frente', 20.05, 23.05, y, y + 0.08, -0.08, 'liso', 0x363c3d);
  }
  aviso('frente', 17.75, 19.85, 3.1, 3.75, -0.08, 'FOMA', { fondo: 0x858d8c, tinta: 0x353b3c });
  rejilla(17.75, 18.7, 1.7, 2.5, 3, 2, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.08, 'liso', 0xd9dcd8);
  }, { margenX: 0.05, margenY: 0.05 });
  caja(23.1, 23.8, 0, 4.7, -0.15, 0, 'concreto', 0xb7bcba);

  // Raised, recessed entrance and steps
  caja(23.8, 28.4, 0, 1.0, 0, 2.5, 'concreto', 0x8a8d8b);
  for (let i = 0; i < 5; i++) {
    caja(23.8, 31.8, i * 0.2, (i + 1) * 0.2, -1.45 + i * 0.29, 0, 'concreto', i % 2 ? 0x8b8f8d : 0x959896);
  }
  ventana('frente', 23.9, 25.0, 1.0, 4.6, 2.5, { vidrio: 0x2c3338, marco: OSC });
  ventana('frente', 25.0, 27.0, 1.0, 3.6, 2.5, { vidrio: 0x20272c, marco: OSC, nx: 2 });
  ventana('frente', 27.0, 28.3, 1.0, 4.6, 2.5, { vidrio: 0x2c3338, marco: OSC });
  aviso('frente', 25.1, 26.9, 3.7, 4.5, 2.44, 'EDIFICIO', { fondo: 0x1c2125, tinta: 0xbfe0f0 });
  aviso('frente', 29.2, 30.9, 3.0, 3.6, -0.03, '9-55', { fondo: 0xa3a8a6, tinta: 0x1c1f20 });
  caja(23.8, 24.8, 0, 1.3, -1.45, -0.7, 'concreto', 0xa5aaa8);
  // Stair handrail
  for (let i = 0; i < 4; i++) {
    const z = -1.35 + i * 0.4;
    caja(27.38, 27.43, 0, 1.15 + i * 0.27, z, z + 0.05, 'metal', 0x8e9698);
  }
  cuad([27.4, 1.1, -1.35], [27.4, 1.92, -0.12], [27.4, 2.0, -0.12], [27.4, 1.18, -1.35], 'metal', 0x9fa7a9);
  cuad([27.4, 0.4, -1.35], [27.4, 1.2, -0.12], [27.4, 1.85, -0.12], [27.4, 1.05, -1.35], 'vidrio', 0x9aa9ab);

  // ---------- MAIN TOWER ----------
  const T = B + (N - 1) * H + W; // 38.2
  caja(14.4, 30.4, B, T, 3.0, 16, 'concreto', GRIS);
  caja(14.4, 16.6, B, T + 0.4, 2.0, 3.0, 'concreto', PIER);
  caja(28.4, 30.4, B, T + 0.4, 2.0, 3.0, 'concreto', PIER);
  // Blank side faces of the front piers
  pano('izq', 3.0, 7.0, B, T, 14.38, 'concreto', PIER);
  pano('der', 3.0, 7.0, B, T, 30.42, 'concreto', PIER);
  // Projecting central bay
  caja(17.9, 27.2, B, T, 1.7, 3.0, 'concreto', 0x4b5051);

  for (let k = 0; k < N; k++) {
    const y = B + k * H, t = y + W;
    ventana('frente', 17.9, 21.6, y + 0.04, t, 1.7, vo);
    ventana('frente', 21.6, 23.4, y + 0.04, t, 1.7, { vidrio: VID, marco: MARCO, nx: 4 });
    ventana('frente', 23.4, 27.2, y + 0.04, t, 1.7, vo);
    ventana('frente', 16.6, 17.9, y + 0.04, t, 3.0, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('frente', 27.2, 28.4, y + 0.04, t, 3.0, { vidrio: VID, marco: MARCO, nx: 2 });
    if (k < N - 1) {
      // The first spandrel runs on across the right-hand pier
      caja(17.8, k === 0 ? 30.6 : 27.3, t, y + H, 1.1, k === 0 ? 2.0 : 1.7, 'concreto', GRIS);
      caja(16.6, 17.9, t, y + H, 2.5, 3.0, 'concreto', 0x7c8381);
      caja(27.2, 28.4, t, y + H, 2.5, 3.0, 'concreto', 0x7c8381);
    }
  }
  // Tower crown
  caja(17.8, 27.3, T, T + 1.0, 1.1, 6, 'concreto', GRIS);
  caja(14.4, 14.7, T, T + 0.6, 3, 16, 'concreto', PIER);
  caja(30.1, 30.4, T, T + 0.6, 3, 16, 'concreto', PIER);
  caja(14.7, 30.1, T, T + 0.6, 15.7, 16, 'concreto', PIER);
  techo(14.7, 30.1, 6, 15.7, T + 0.03, 'concreto', TECHO);
  caja(19, 26, T, 41, 8.5, 14, 'concreto', 0x8c9290);
  techo(19.1, 25.9, 8.6, 13.9, 41.02, 'concreto', TECHO);
  ventana('fondo', 21.5, 23.5, 39.2, 40.4, 14, vo);
  for (const [x, z, h] of [[20, 10, 42.8], [22, 12.5, 42.3], [25, 11, 42.9]]) {
    caja(x, x + 0.07, 41, h, z, z + 0.07, 'metal', 0x777d7f);
    caja(x - 0.4, x + 0.47, h - 0.5, h - 0.44, z, z + 0.07, 'metal', 0x777d7f);
  }

  // Angled chevron window bays on both tower flanks
  const chevron = (X, tip) => {
    for (let k = 0; k < N; k++) {
      const y = B + k * H, t = y + W, e = k < N - 1 ? y + H : T + 0.6;
      for (const [xa, za, xb, zb] of [[X, 7, tip, 9.5], [tip, 9.5, X, 12]]) {
        cuad([xa, y, za], [xb, y, zb], [xb, t, zb], [xa, t, za], 'vidrio', VID);
        cuad([xa, t, za], [xb, t, zb], [xb, e, zb], [xa, e, za], 'concreto', CLARO);
      }
      const s = tip < X ? -0.03 : 0.03;
      caja(Math.min(tip, tip + s), Math.max(tip, tip + s), y, t, 9.46, 9.54, 'metal', MARCO);
    }
    const c = T + 0.6;
    cuad([X, c, 7], [tip, c, 9.5], [X, c, 12], [X, c, 9.5], 'concreto', TECHO);
  };
  chevron(14.4, 13.3);
  chevron(30.4, 31.5);
  // Vertical fins beside the chevrons
  caja(13.7, 14.4, B, T, 12.1, 13.0, 'concreto', CLARO);
  caja(30.4, 31.1, B, T, 12.1, 13.0, 'concreto', CLARO);

  // ---------- LOWER REAR WINGS ----------
  const R = B + NW * H; // 30.6
  caja(8.5, 16, B, R, 13, 22, 'concreto', GRIS);
  caja(16, 31.7, B, R, 13, 29.8, 'concreto', GRIS);
  caja(12.5, 13.1, B, R + 0.5, 12.4, 13, 'concreto', CLARO);

  for (let k = 0; k < NW; k++) {
    const y = B + k * H, t = y + 1.8, e = y + H;
    const az = { vidrio: VAZ, marco: MARCO, nx: 2 };
    // Left wing: glazed corner
    ventana('frente', 8.5, 12.4, y + 0.05, t, 13, { vidrio: VAZ, marco: MARCO, nx: 3 });
    ventana('izq', 13, 17.2, y + 0.05, t, 8.5, { vidrio: VAZ, marco: MARCO, nx: 3 });
    caja(8.25, 12.5, t, e, 12.75, 13, 'concreto', GRIS);
    caja(8.25, 8.5, t, e, 13, 17.3, 'concreto', GRIS);
    caja(8.5, 12.4, y + 0.65, y + 0.71, 12.9, 13, 'metal', OSC);
    caja(8.4, 8.5, y + 0.65, y + 0.71, 13, 17.2, 'metal', OSC);
    ventana('frente', 13.15, 13.68, y + 0.4, t, 13, vo);
    ventana('izq', 18.2, 21.2, y + 0.7, t, 8.5, { vidrio: VID, marco: MARCO, nx: 2 });
    // Right wing: narrow strips, then broad glazing
    ventana('der', 13.6, 18.6, y + 0.8, t, 31.7, { vidrio: VID, marco: MARCO, nx: 3 });
    ventana('der', 20, 27.6, y + 0.05, t, 31.7, { vidrio: VAZ, marco: MARCO, nx: 4 });
    caja(31.7, 31.95, t, e, 19.9, 27.7, 'concreto', GRIS);
    // Rear
    ventana('fondo', 9.5, 12.2, y + 0.5, t, 22, az);
    ventana('fondo', 12.9, 15.4, y + 0.5, t, 22, az);
    ventana('fondo', 17, 21, y + 0.3, t, 29.8, az);
    ventana('fondo', 22, 25.8, y + 0.3, t, 29.8, az);
    ventana('fondo', 26.8, 30.8, y + 0.3, t, 29.8, az);
    ventana('izq', 24, 28, y + 0.5, t, 16, az);
  }
  // Fins on the right flank
  caja(31.7, 31.98, B, R + 0.4, 19, 19.8, 'concreto', CLARO);
  caja(31.7, 31.98, B, R + 0.4, 27.8, 28.8, 'concreto', CLARO);

  // Wing parapets and roofs
  const P = R + 0.5;
  caja(8.5, 14.4, R, P, 13, 13.25, 'concreto', GRIS);
  caja(8.5, 8.75, R, P, 13.25, 22, 'concreto', GRIS);
  caja(8.75, 16, R, P, 21.75, 22, 'concreto', GRIS);
  caja(16, 16.25, R, P, 22, 29.8, 'concreto', GRIS);
  caja(16.25, 31.7, R, P, 29.55, 29.8, 'concreto', GRIS);
  caja(31.45, 31.7, R, P, 13, 29.55, 'concreto', GRIS);
  caja(30.4, 31.45, R, P, 13, 13.25, 'concreto', GRIS);
  techo(8.75, 16.25, 16, 21.75, R + 0.03, 'concreto', TECHO);
  techo(8.75, 14.4, 13.25, 16, R + 0.03, 'concreto', TECHO);
  techo(16.25, 31.45, 16, 29.55, R + 0.03, 'concreto', TECHO);
  caja(21, 26, R, R + 2.2, 21, 25, 'concreto', 0x8c9290);
  for (const [x, z] of [[28.5, 22], [30, 25], [29.2, 27.5]]) {
    caja(x, x + 0.08, R, R + 3.2, z, z + 0.08, 'metal', 0x858b8d);
    caja(x - 0.35, x + 0.43, R + 2.6, R + 2.66, z, z + 0.08, 'metal', 0x858b8d);
  }

  // Upper tower windows above the rear wings
  for (let k = NW + 1; k < N; k++) {
    const y = B + k * H;
    ventana('fondo', 16, 20.5, y + 0.3, y + W, 16, { vidrio: VID, marco: MARCO, nx: 3 });
    ventana('fondo', 24.3, 28.8, y + 0.3, y + W, 16, { vidrio: VID, marco: MARCO, nx: 3 });
  }
}
