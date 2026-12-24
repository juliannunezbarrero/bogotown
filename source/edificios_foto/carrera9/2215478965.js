// NOTE: the photos mostly show an open field between the red marks, with no building standing at 40 m.
// This models the closest visible match to the 58.1 x 7.6 m lot: the long three-storey brick
// housing bar with a light metal roof (photos 1, 2 and 5). Its back and fine details are inferred.
export const medidas = { ancho: 58.1, fondo: 7.6, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8f5a48, BRICK_DARK = 0x74483b, GABLE = 0x9a4a35;
  const CONC = 0xa9a49c, PANEL = 0x8d929b, ROOF = 0xb4bac0, FRAME = 0xd6d6d2;
  const GLASS = 0x46525f, DOOR = 0x4a4f55;
  const X0 = 0.1, X1 = 58.0, Z0 = 0.35, Z1 = 7.25;
  const H = 2.65, EAVE = 8.1, N = 8, M = (X1 - X0) / N;

  // Main volume and plinth
  caja(X0, X1, 0, EAVE, Z0, Z1, 'ladrillo', BRICK);
  caja(X0 - 0.04, X1 + 0.04, 0, 0.3, Z0 - 0.06, Z1 + 0.06, 'concreto', 0x85807a);

  // Gable ends in redder brick
  pano('izq', Z0, Z1, 0.3, EAVE, X0 - 0.02, 'ladrillo', GABLE);
  pano('der', Z0, Z1, 0.3, EAVE, X1 + 0.02, 'ladrillo', GABLE);
  for (let f = 1; f < 3; f++) {
    const y = 0.15 + f * H;
    caja(X0 - 0.06, X0, y - 0.08, y + 0.08, Z0, Z1, 'concreto', CONC);
    caja(X1, X1 + 0.06, y - 0.08, y + 0.08, Z0, Z1, 'concreto', CONC);
  }

  // Long facades
  const fachada = (front) => {
    const cara = front ? 'frente' : 'fondo';
    const p = front ? Z0 : Z1;
    const s = front ? -1 : 1;
    const box = (a, b, y0, y1, d, mat, col) =>
      caja(a, b, y0, y1, front ? p - d : p, front ? p : p + d, mat, col);

    // Floor slab bands
    for (let f = 1; f < 3; f++) {
      const y = 0.15 + f * H;
      box(X0, X1, y - 0.08, y + 0.08, 0.05, 'concreto', CONC);
    }
    // Brick piers between modules
    for (let i = 0; i <= N; i++) {
      const c = X0 + i * M;
      box(Math.max(X0, c - 0.18), Math.min(X1, c + 0.18), 0, EAVE, 0.16, 'ladrillo', BRICK_DARK);
    }

    for (let i = 0; i < N; i++) {
      const x = X0 + i * M;
      // Two window bays per module, with grey spandrel panels
      const bays = [[0.6, 2.45], [M - 2.45, M - 0.6]];
      for (const b of bays) {
        for (let f = 0; f < 3; f++) {
          const y = 0.15 + f * H;
          pano(cara, x + b[0], x + b[1], y + 0.18, y + 0.95, p + s * 0.02, 'liso', PANEL);
          ventana(cara, x + b[0], x + b[1], y + 0.98, y + 2.3, p,
            { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 });
          box(x + b[0] - 0.05, x + b[1] + 0.05, y + 0.89, y + 0.97, 0.1, 'concreto', CONC);
        }
      }
      // Central bay: stairwell at the front, service windows at the back
      const c = x + M / 2;
      if (front) {
        box(c - 0.95, c - 0.72, 0, EAVE, 0.12, 'ladrillo', BRICK_DARK);
        box(c + 0.72, c + 0.95, 0, EAVE, 0.12, 'ladrillo', BRICK_DARK);
        box(c - 0.58, c + 0.58, 0, 2.2, 0.08, 'metal', DOOR);
        ventana(cara, c - 0.38, c + 0.38, 1.05, 2.0, p - 0.08,
          { vidrio: GLASS, marco: 0x6b7076, grosor: 0.05, saliente: 0.03 });
        box(c - 0.95, c + 0.95, 2.38, 2.52, 0.34, 'concreto', CONC);
        ventana(cara, c - 0.5, c + 0.5, 3.35, 5.05, p,
          { vidrio: GLASS, marco: FRAME, nx: 1, ny: 2 });
        ventana(cara, c - 0.5, c + 0.5, 5.95, 7.6, p,
          { vidrio: GLASS, marco: FRAME, nx: 1, ny: 2 });
      } else {
        for (let f = 0; f < 3; f++) {
          const y = 0.15 + f * H;
          ventana(cara, c - 0.45, c + 0.45, y + 1.4, y + 2.3, p,
            { vidrio: GLASS, marco: FRAME });
        }
      }
    }
    // Rainwater downpipes
    for (let i = 2; i < N; i += 2) {
      const d = X0 + i * M + 0.25;
      box(d, d + 0.1, 0.1, EAVE, 0.12, 'metal', 0x9a9d9f);
    }
  };
  fachada(true);
  fachada(false);

  // Eaves slab and low-pitched metal roof
  const E = 8.25, R = 9.2, W = 58.1, D = 7.6, A = 3.65, B = 3.95;
  caja(0, W, EAVE, E, 0, D, 'metal', 0xc3c7ca);
  cuad([0, E, 0], [W, E, 0], [W, R, A], [0, R, A], 'metal', ROOF);
  cuad([0, E, D], [W, E, D], [W, R, B], [0, R, B], 'metal', ROOF);
  techo(0, W, A, B, R, 'metal', 0xc3c7ca);
  cuad([X0, E, 0.15], [X0, E, D - 0.15], [X0, R, B], [X0, R, A], 'ladrillo', GABLE);
  cuad([X1, E, 0.15], [X1, E, D - 0.15], [X1, R, B], [X1, R, A], 'ladrillo', GABLE);

  // Roof sheet seams
  for (let i = 1; i < 32; i++) {
    const x = i * W / 32;
    cuad([x - 0.03, E + 0.02, 0], [x + 0.03, E + 0.02, 0],
         [x + 0.03, R + 0.02, A], [x - 0.03, R + 0.02, A], 'metal', 0x969da4);
    cuad([x - 0.03, E + 0.02, D], [x + 0.03, E + 0.02, D],
         [x + 0.03, R + 0.02, B], [x - 0.03, R + 0.02, B], 'metal', 0x969da4);
  }

  // Small brick vents, one per module, behind the ridge
  for (let i = 0; i < N; i++) {
    const c = X0 + (i + 0.5) * M;
    caja(c - 0.4, c + 0.4, EAVE, 9.6, 4.3, 5.0, 'ladrillo', BRICK);
    caja(c - 0.46, c + 0.46, 9.6, 9.7, 4.24, 5.06, 'concreto', CONC);
  }
}
