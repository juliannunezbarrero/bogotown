export const medidas = { ancho: 34, fondo: 18, alto: 30.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0714f, LAD2 = 0xa26546, LADOSC = 0x7d4c38;
  const VID = 0x8fa3a8, VOSC = 0x5f7278, MARCO = 0xc9c9c2, MOSC = 0x4a4c4c;
  const CONC = 0xa08c78, ROJO = 0xa3262c, ROJO2 = 0x86191f, GRIS = 0x8d9296;
  const T = 8.8, R = 33.6, F = 2.5, P = 2.2;
  const B = 0.6, H = 3.05, N = 9, YT = B + H * N, TOP = 29.6;
  const fy = i => B + H * i;

  // ---------- main tower ----------
  caja(T, 32.4, 0, YT, F, 14.4, 'ladrillo', LAD);
  caja(T, 17.7, 0, YT, 14.4, 17.8, 'ladrillo', LAD);

  // brick piers of the main facade
  caja(T, T + 3.5, 0, YT, P, F, 'ladrillo', LAD);
  caja(T + 21.5, R, 0, YT, P, 3.5, 'ladrillo', LAD);
  const piers = [[4.2, 5, 1], [7.4, 8.2, 0], [10.6, 11.3, 0], [13.7, 14.4, 0], [16.8, 17.6, 0], [20, 20.8, 1]];
  for (const [a, b, corto] of piers) {
    caja(T + a, T + b, 0, corto ? fy(8) + 0.5 : YT, P, F, 'ladrillo', LAD);
  }

  // front windows (the lowest two storeys are hidden by the podium)
  for (let i = 2; i < N; i++) {
    const y0 = fy(i) + 0.55, y1 = fy(i) + 2.75;
    if (i === N - 1) {
      ventana('frente', T + 3.5, T + 7.4, y0, y1, F, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
      ventana('frente', T + 17.6, T + 21.5, y0, y1, F, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
      ventana('frente', T + 8.2, T + 10.6, y0, y1, F, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      ventana('frente', T + 14.4, T + 16.8, y0, y1, F, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      // small vents over the louvre
      caja(T + 11.3, T + 13.7, fy(i), YT, P + 0.03, F, 'ladrillo', LAD);
      ventana('frente', T + 11.5, T + 13.5, y1 - 0.75, y1 - 0.15, P + 0.03, {vidrio: 0x3c4346, marco: MARCO, nx: 4});
    } else {
      for (const a of [5, 8.2, 14.4, 17.6]) {
        ventana('frente', T + a, T + a + 2.4, y0, y1, F, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      }
      ventana('frente', T + 3.5, T + 4.2, y0, y1, F, {vidrio: VID, marco: MARCO});
      ventana('frente', T + 20.8, T + 21.5, y0, y1, F, {vidrio: VID, marco: MARCO});
    }
    // projecting sills
    for (const [a, b] of [[3.5, 7.4], [8.2, 10.6], [14.4, 16.8], [17.6, 21.5]]) {
      caja(T + a, T + b, y0 - 0.12, y0, P + 0.08, F, 'ladrillo', LAD2);
    }
  }

  // central metal louvre
  const g0 = 6.3, g1 = fy(8);
  caja(T + 11.3, T + 13.7, g0, g1, P + 0.12, F, 'metal', 0x6f757a);
  for (let y = g0 + 0.15; y < g1 - 0.1; y += 0.3) {
    caja(T + 11.33, T + 13.67, y, y + 0.13, P + 0.02, P + 0.13, 'metal', 0xa9aeb2);
  }

  // open attic: recessed dark band, small columns and brick top beam
  caja(T + 0.3, 32.4, YT, 29.2, 3.4, 14.1, 'ladrillo', LADOSC);
  techo(T + 0.3, 32.4, 3.4, 14.1, 29.22, 'concreto', 0x8f8c86);
  caja(T, T + 3.5, YT, TOP, P, 3.4, 'ladrillo', LAD);
  caja(T + 21.5, R, YT, TOP, P, 3.5, 'ladrillo', LAD);
  caja(T + 3.5, T + 21.5, YT, YT + 0.3, P, 2.6, 'ladrillo', LAD);
  caja(T + 3.5, T + 21.5, 29.1, TOP, P, 2.7, 'ladrillo', LAD);
  techo(T + 3.5, T + 21.5, 2.7, 3.4, 29.2, 'concreto', 0x8f8c86);
  for (const a of [5.9, 8, 10.6, 13.9, 16.8, 19.2]) {
    caja(T + a, T + a + 0.28, YT + 0.3, 29.1, P + 0.1, 2.6, 'concreto', 0xc9bfb2);
  }
  caja(T, T + 0.3, YT, TOP, 3.4, 17.8, 'ladrillo', LAD);
  caja(T + 0.3, 17.7, YT, TOP, 17.5, 17.8, 'ladrillo', LAD);
  caja(17.4, 17.7, YT, TOP, 14.4, 17.5, 'ladrillo', LAD);
  caja(17.4, R, YT, TOP, 14.1, 14.4, 'ladrillo', LAD);
  techo(T + 0.3, 17.4, 14.1, 17.5, YT + 0.03, 'concreto', 0x8f8c86);
  // machine room
  caja(18, 23.5, 29.2, 30.9, 8, 12.5, 'ladrillo', LAD2);
  techo(18, 23.5, 8, 12.5, 30.9, 'concreto', 0x8f8c86);

  // ---------- right side: glazed bay and balconies ----------
  caja(32.4, R, 0, YT, 12.6, 14.4, 'ladrillo', LAD);
  caja(32.4, R, YT, YT + 0.3, 3.5, 14.1, 'ladrillo', LAD2);
  caja(33.25, R, YT + 0.3, TOP, 3.5, 14.1, 'ladrillo', LAD);
  caja(32.4, 33.35, 0, YT, 3.5, 6.2, 'vidrio', VOSC);
  for (let i = 0; i < N; i++) {
    const y = fy(i);
    caja(32.4, 33.42, y - 0.15, y + 0.1, 3.5, 6.2, 'metal', GRIS);
    caja(32.4, 33.55, y - 0.15, y + 0.08, 6.2, 12.6, 'concreto', 0xb9aa9b);
    if (i > 0) {
      ventana('der', 3.55, 6.15, y + 0.1, y + 2.9, 33.35, {vidrio: VOSC, marco: GRIS, nx: 2, ny: 2});
      ventana('der', 6.4, 9.2, y + 0.1, y + 2.6, 32.4, {vidrio: VID, marco: MOSC, nx: 3});
      ventana('der', 9.7, 12.4, y + 0.1, y + 2.6, 32.4, {vidrio: VID, marco: MOSC, nx: 3});
      baranda('der', 6.2, 12.6, y + 0.08, 33.47, {alto: 1, color: MOSC, vidrio: 0x9fb0b3});
    }
  }

  // ---------- recessed left wing ----------
  const W = 0.25, WZ = 9, WN = 8, WY = fy(WN), WT = WY + 1.45;
  caja(W, T, 0, WY, WZ + 0.3, 17.8, 'ladrillo', LAD);
  caja(W, W + 1.45, 0, WT, WZ, WZ + 0.3, 'ladrillo', LAD);
  caja(6.1, 6.9, 0, WY, WZ, WZ + 0.3, 'ladrillo', LAD);
  caja(8.2, T, 0, WT, WZ, WZ + 0.3, 'ladrillo', LAD);
  caja(3.2, 3.8, 0, fy(7) + 0.4, WZ, WZ + 0.3, 'ladrillo', LAD);
  for (let i = 1; i < WN; i++) {
    const y = fy(i), y0 = y + 0.55, y1 = y + 2.7;
    ventana('frente', 6.9, 8.2, y0, y1, WZ + 0.3, {vidrio: VID, marco: MOSC, ny: 2});
    if (i === WN - 1) {
      ventana('frente', 1.7, 6.1, y0, y1, WZ + 0.3, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
      baranda('frente', 1.7, 6.1, y + 0.4, WZ + 0.05, {alto: 0.9, color: MARCO, cada: 0.3});
    } else {
      ventana('frente', 1.7, 3.2, y0, y1, WZ + 0.3, {vidrio: VID, marco: MARCO, ny: 2});
      ventana('frente', 3.8, 6.1, y + 0.12, y1, WZ + 0.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
      caja(3.8, 6.1, y - 0.12, y + 0.1, WZ - 0.25, WZ + 0.3, 'concreto', 0xb39a86);
      baranda('frente', 3.8, 6.1, y + 0.1, WZ - 0.2, {alto: 0.95, color: MOSC, cada: 0.25});
    }
    caja(1.7, 8.2, y - 0.12, y + 0.4, WZ + 0.12, WZ + 0.31, 'ladrillo', LAD2);
  }
  // wing attic
  caja(W + 0.3, T, WY, WY + 1, WZ + 1.2, 17.5, 'ladrillo', LADOSC);
  techo(W + 0.3, T, WZ + 1.2, 17.5, WY + 1.02, 'concreto', 0x8f8c86);
  caja(W + 1.45, 8.2, WT - 0.4, WT, WZ, WZ + 0.3, 'ladrillo', LAD);
  caja(4, 4.3, WY, WT - 0.4, WZ + 0.02, WZ + 0.3, 'ladrillo', LAD);
  caja(6.4, 6.7, WY, WT - 0.4, WZ + 0.02, WZ + 0.3, 'ladrillo', LAD);
  caja(W, W + 0.3, WY, WT, WZ + 0.3, 17.8, 'ladrillo', LAD);
  caja(W + 0.3, T, WY, WT, 17.5, 17.8, 'ladrillo', LAD);
  // wing left side
  for (let i = 1; i < WN; i++) {
    const y = fy(i);
    ventana('izq', 11, 12.6, y + 0.6, y + 2.6, W, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 14.2, 15.8, y + 0.6, y + 2.6, W, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- back ----------
  for (let i = 0; i < N; i++) {
    const y0 = fy(i) + 0.6, y1 = fy(i) + 2.65;
    for (const x of [19, 22.4, 25.8, 29.2]) {
      ventana('fondo', x, x + 2.2, y0, y1, 14.4, {vidrio: VID, marco: MARCO, nx: 2});
    }
    for (const x of [10, 14]) {
      ventana('fondo', x, x + 2.3, y0, y1, 17.8, {vidrio: VID, marco: MARCO, nx: 2});
    }
    if (i < WN) {
      for (const x of [1.6, 5.3]) {
        ventana('fondo', x, x + 2.1, y0, y1, 17.8, {vidrio: VID, marco: MARCO, nx: 2});
      }
    }
  }

  // ---------- concrete podium with red sheet metal ----------
  caja(2.95, T, 0, 4.7, 0.6, WZ, 'concreto', CONC);
  caja(0.3, 2.95, 0, 3.3, 3.5, WZ, 'concreto', CONC);
  caja(T, 11.8, 0, 4.7, 0.6, P, 'concreto', CONC);
  caja(11.8, 28.4, 0, 6.3, 0.9, P, 'concreto', CONC);
  caja(23, 28.2, 4.2, 5.3, 0.84, 0.92, 'concreto', 0x6b645d);
  caja(11.7, 28.5, 6.3, 7.35, 0.8, P, 'metal', ROJO);
  inclinado(11.7, 28.5, 7.35, 0.75, 7.65, P, 'metal', ROJO);
  for (let k = 0; k < 4; k++) {
    caja(11.7, 28.5, 6.4 + k * 0.25, 6.47 + k * 0.25, 0.75, 0.82, 'metal', ROJO2);
  }
  caja(28.4, 33.7, 0, 5.2, 0.6, P, 'metal', ROJO);
  caja(28.4, 30.8, 5.2, 5.7, 0.9, P, 'metal', ROJO);
  for (let k = 0; k < 5; k++) {
    caja(28.4, 33.7, 3.75 + k * 0.29, 3.82 + k * 0.29, 0.55, 0.62, 'metal', ROJO2);
  }

  // red street-level enclosure
  caja(2.95, 33.9, 0, 0.45, 0.28, 0.62, 'concreto', 0x9b948a);
  caja(2.95, 33.9, 0.45, 3.4, 0.33, 0.62, 'metal', ROJO);
  for (let k = 0; k < 9; k++) {
    const y = 0.7 + k * 0.29;
    caja(2.95, 33.9, y, y + 0.04, 0.3, 0.34, 'metal', ROJO2);
  }
  caja(33.55, 33.9, 0, 3.4, 0.62, 14.4, 'metal', ROJO);
  for (let k = 0; k < 6; k++) {
    caja(33.88, 33.95, 0, 3.4, 1 + k * 2.6, 1.1 + k * 2.6, 'metal', 0x3a2a28);
  }
  // dark access opening at the left end
  caja(4.2, 8.4, 0, 2.9, 0.24, 0.34, 'metal', 0x26302b);
  // graffiti
  aviso('frente', 19.2, 22, 0.75, 2.8, 0.27, 'M', {fondo: ROJO, tinta: 0x7fae5a});
  aviso('frente', 22.6, 25.2, 0.75, 2.8, 0.27, 'O', {fondo: ROJO, tinta: 0x7fae5a});
  aviso('frente', 25.8, 28.6, 0.75, 2.8, 0.27, 'R', {fondo: ROJO, tinta: 0x7fae5a});
  aviso('frente', 29, 32, 0.8, 2.6, 0.27, 'EGO', {fondo: ROJO, tinta: 0xc79a4a});
  // sidewalk canopy
  cuad([2.95, 3.65, -1.4], [33.9, 3.65, -1.4], [33.9, 3.35, 0.4], [2.95, 3.35, 0.4], 'metal', ROJO2);
  caja(2.95, 33.9, 3.55, 3.7, -1.45, -1.37, 'metal', 0x5a2a28);
  for (let k = 0; k < 9; k++) {
    const x = 3 + k * 3.85;
    caja(x, x + 0.09, 0, 3.4, 0.2, 0.34, 'metal', 0x2f2625);
    cuad([x, 2.6, 0.25], [x, 2.75, 0.25], [x, 3.62, -1.38], [x, 3.5, -1.38], 'metal', 0x2f2625);
  }
}
