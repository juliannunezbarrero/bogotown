export const medidas = { ancho: 14.8, fondo: 31.7, alto: 17.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd8d4c6, MURO2 = 0xcdc8b9, CORN = 0xdedcd3, MARCO = 0xe9ebe9;
  const OSC = 0x4a5558, MED = 0x74848a, CLARO = 0xc3cbca, GRIS = 0x8f8f8a;
  const FONDO = 31.0;

  // box attached to a wall plane, projecting d outwards
  function barra(cara, a0, a1, y0, y1, p, d, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p + 0.02, y0, y1, a0, a1, mat, col);
    else caja(p - 0.02, p + d, y0, y1, a0, a1, mat, col);
  }
  // window with a high transom and irregular mullions (fractions of the width)
  function vent(cara, a0, a1, y0, y1, p, cortes, vidrio, medio){
    ventana(cara, a0, a1, y0, y1, p, {vidrio: vidrio, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: 1, ny: 1});
    const w = a1 - a0, yt = y1 - (y1 - y0) * 0.29;
    barra(cara, a0 + 0.05, a1 - 0.05, yt - 0.025, yt + 0.025, p, 0.05, 'metal', MARCO);
    for (const c of cortes){
      const m = a0 + w * c;
      barra(cara, m - 0.028, m + 0.028, y0 + 0.05, y1 - 0.05, p, 0.055, 'metal', MARCO);
    }
    if (medio){
      const m = a0 + w * medio;
      barra(cara, m - 0.02, m + 0.02, y0 + 0.05, yt, p, 0.05, 'metal', MARCO);
    }
    barra(cara, a0 - 0.04, a1 + 0.04, y0 - 0.07, y0, p, 0.1, 'concreto', 0xa9a59a);
  }

  // ---------- MASSING ----------
  // ground floor, recessed under the upper storeys
  caja(0.75, 10.0, 0, 4.45, 1.0, 28.4, 'concreto', MURO2);
  caja(10.0, 13.95, 0, 4.45, 1.9, 28.4, 'concreto', MURO2);
  caja(0.75, 13.0, 0, 4.45, 28.4, FONDO - 0.1, 'concreto', MURO2);
  // piers of the ground floor
  caja(9.62, 10.05, 0, 4.45, 0.7, 1.95, 'concreto', MURO);
  caja(4.3, 4.6, 0, 4.45, 0.85, 1.05, 'concreto', MURO);
  caja(0.72, 1.0, 0, 4.45, 0.85, 1.05, 'concreto', MURO);
  caja(13.6, 14.0, 0, 4.45, 1.75, 2.1, 'concreto', MURO);
  // three upper storeys
  caja(0.6, 14.2, 4.45, 12.55, 0.6, 28.4, 'concreto', MURO);
  caja(0.6, 13.2, 4.45, 12.55, 28.4, FONDO, 'concreto', MURO);

  // ---------- PROJECTING CROWN AND TERRACE ----------
  caja(0.0, 14.8, 12.55, 13.1, -0.3, 28.6, 'liso', CORN);
  caja(0.0, 13.8, 12.55, 13.1, 28.6, 31.6, 'liso', CORN);
  techo(0.2, 14.6, -0.1, 28.4, 13.12, 'concreto', GRIS);
  techo(0.2, 13.6, 28.4, 31.4, 13.12, 'concreto', GRIS);
  const parapetos = [
    [0.0, 14.8, -0.3, -0.1],
    [0.0, 0.2, -0.1, 31.4],
    [14.6, 14.8, -0.1, 28.4],
    [13.6, 14.8, 28.4, 28.6],
    [13.6, 13.8, 28.6, 31.4],
    [0.0, 13.8, 31.4, 31.6]
  ];
  for (const [x0, x1, z0, z1] of parapetos){
    caja(x0, x1, 13.1, 13.7, z0, z1, 'liso', CORN);
    caja(x0, x1, 13.7, 13.77, z0, z1, 'metal', 0xa9adb0);
  }

  // ---------- MAIN FACADE ----------
  const P = 0.6;
  // 4th storey: three wide windows
  vent('frente', 1.0, 4.2, 10.9, 12.4, P, [0.36, 0.65], MED, 0);
  vent('frente', 5.2, 8.9, 10.9, 12.4, P, [0.37, 0.61], OSC, 0.49);
  vent('frente', 9.9, 14.16, 10.9, 12.4, P, [0.08, 0.42, 0.65], MED, 0.53);
  // 3rd storey: 3 + 1
  vent('frente', 1.0, 4.3, 8.2, 9.7, P, [0.37, 0.62], MED, 0.5);
  vent('frente', 4.6, 6.95, 8.2, 9.7, P, [0.17, 0.83], OSC, 0);
  vent('frente', 7.2, 9.4, 8.2, 9.7, P, [0.2, 0.82], MED, 0);
  vent('frente', 9.95, 14.16, 8.2, 9.7, P, [0.08, 0.42, 0.68], MED, 0.55);
  // 2nd storey: 3 + 1
  vent('frente', 1.0, 4.3, 5.5, 7.0, P, [0.4, 0.62], CLARO, 0);
  vent('frente', 4.55, 7.0, 5.5, 7.0, P, [0.17, 0.83], OSC, 0);
  vent('frente', 7.2, 9.6, 5.5, 7.0, P, [0.2, 0.78], CLARO, 0);
  vent('frente', 10.0, 13.9, 5.5, 7.0, P, [0.1, 0.48, 0.75], MED, 0.61);
  // ground floor windows, high above the garage level
  vent('frente', 1.05, 4.25, 2.8, 4.3, 1.0, [0.33, 0.66], MED, 0);
  vent('frente', 4.7, 6.95, 2.8, 4.3, 1.0, [0.2, 0.8], OSC, 0);
  vent('frente', 7.15, 9.55, 2.8, 4.3, 1.0, [0.2, 0.78], MED, 0);
  vent('frente', 10.15, 13.5, 2.8, 4.3, 1.9, [0.28, 0.6], MED, 0);

  // garage door: white vertical boards
  caja(5.5, 9.6, 0, 1.95, 0.93, 1.02, 'metal', 0xc4c4bd);
  caja(5.6, 9.52, 0.04, 1.86, 0.89, 0.95, 'metal', 0xe4e3dc);
  for (let i = 1; i < 16; i++){
    const x = 5.6 + i * 3.92 / 16;
    caja(x - 0.015, x + 0.015, 0.06, 1.84, 0.87, 0.9, 'metal', i % 4 === 0 ? 0x9a9a94 : 0xc9c8c1);
  }
  // lamp over the garage
  caja(7.45, 7.7, 2.2, 2.35, 0.85, 1.02, 'metal', 0x3a3a3a);

  // ---------- RIGHT SIDE (cross street) ----------
  const pisos = [[5.5, 7.0], [8.2, 9.7], [10.9, 12.4]];
  const tramos = [[5.2, 8.0], [9.4, 12.2], [13.6, 16.4], [17.8, 20.6], [22.0, 24.8]];
  pisos.forEach(([y0, y1], f) => {
    // the corner windows wrap around the edge
    if (f > 0) vent('der', 0.64, 3.8, y0, y1, 14.2, [0.35, 0.68], MED, 0);
    else vent('der', 1.2, 3.8, y0, y1, 14.2, [0.5], MED, 0);
    tramos.forEach(([a, b], i) => {
      vent('der', a, b, y0, y1, 14.2, [0.33, 0.67], [MED, OSC, CLARO][(i + f) % 3], 0);
    });
    vent('der', 26.0, 27.8, y0, y1, 14.2, [0.5], MED, 0);
  });
  tramos.forEach(([a, b], i) => {
    vent('der', a, b, 2.8, 4.3, 13.95, [0.33, 0.67], i % 2 ? OSC : MED, 0);
  });

  // ---------- LEFT SIDE ----------
  const izq = [[2.6, 4.2], [6.2, 7.8], [10.0, 12.4], [15.0, 16.6], [19.0, 21.4], [25.0, 26.6]];
  pisos.forEach(([y0, y1], f) => {
    izq.forEach(([a, b], i) => {
      vent('izq', a, b, y0, y1, 0.6, [0.5], (i + f) % 3 === 0 ? CLARO : MED, 0);
    });
  });
  izq.forEach(([a, b]) => vent('izq', a, b, 2.9, 4.2, 0.75, [0.5], MED, 0));

  // ---------- BACK ----------
  pisos.forEach(([y0, y1], f) => {
    [[1.4, 4.2], [5.4, 8.2], [9.4, 12.2]].forEach(([a, b], i) => {
      vent('fondo', a, b, y0, y1, FONDO, [0.33, 0.67], (i + f) % 2 ? OSC : MED, 0);
    });
  });
  vent('fondo', 1.4, 4.2, 2.8, 4.3, FONDO - 0.1, [0.33, 0.67], MED, 0);
  vent('fondo', 9.4, 12.2, 2.8, 4.3, FONDO - 0.1, [0.33, 0.67], MED, 0);

  // ---------- SET-BACK ATTIC ----------
  caja(2.5, 12.3, 13.1, 15.4, 3.6, 24.0, 'concreto', MURO);
  caja(2.1, 12.7, 15.4, 15.6, 3.1, 24.4, 'liso', CORN);
  techo(2.2, 12.6, 3.2, 24.3, 15.62, 'concreto', GRIS);
  ventana('frente', 3.0, 7.2, 13.6, 15.1, 3.6, {vidrio: OSC, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', 7.7, 11.8, 13.6, 15.1, 3.6, {vidrio: MED, marco: MARCO, nx: 4, ny: 1});
  for (let i = 0; i < 4; i++){
    const z = 4.6 + i * 4.8;
    ventana('der', z, z + 3.2, 13.6, 15.1, 12.3, {vidrio: MED, marco: MARCO, nx: 3, ny: 1});
    ventana('izq', z, z + 3.2, 13.6, 15.1, 2.5, {vidrio: MED, marco: MARCO, nx: 3, ny: 1});
  }
  ventana('fondo', 4.0, 7.0, 13.6, 15.1, 24.0, {vidrio: MED, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 8.0, 11.0, 13.6, 15.1, 24.0, {vidrio: MED, marco: MARCO, nx: 3, ny: 1});

  // low gable on top of the attic
  const g0 = 3.5, g1 = 20, yb = 15.6, yc = 16.3;
  cuad([2.6, yb, g0], [5.8, yc, g0], [5.8, yc, g1], [2.6, yb, g1], 'liso', 0xb9b8b1);
  cuad([5.8, yc, g0], [9.0, yb, g0], [9.0, yb, g1], [5.8, yc, g1], 'liso', 0xb9b8b1);
  cuad([5.8, yc, g0], [2.6, yb, g0], [5.8, yb, g0], [9.0, yb, g0], 'liso', CORN);
  cuad([5.8, yc, g1], [2.6, yb, g1], [5.8, yb, g1], [9.0, yb, g1], 'liso', CORN);

  // chimneys
  caja(9.6, 10.4, 15.6, 16.4, 5.4, 6.2, 'concreto', MURO2);
  caja(9.5, 10.5, 16.4, 16.5, 5.3, 6.3, 'concreto', GRIS);
  caja(13.0, 13.9, 13.1, 15.0, 15.0, 16.2, 'concreto', MURO2);
  caja(12.9, 14.0, 15.0, 15.12, 14.9, 16.3, 'concreto', 0x77756f);
  caja(13.15, 13.75, 15.12, 15.4, 15.2, 16.0, 'metal', 0x6f7274);

  // TV antenna
  caja(11.38, 11.42, 15.6, 17.3, 7.98, 8.02, 'metal', 0x8a8d8f);
  caja(10.8, 12.0, 17.1, 17.14, 7.98, 8.02, 'metal', 0x8a8d8f);
  for (let i = 0; i < 4; i++){
    const x = 10.9 + i * 0.33;
    caja(x, x + 0.03, 17.1, 17.13, 7.7, 8.3, 'metal', 0x8a8d8f);
  }
}
