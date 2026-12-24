export const medidas = { ancho: 69.8, fondo: 22.7, alto: 25.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const WHITE = 0xdad9d6, WHITE2 = 0xcfcecb, BRICK = 0x9a5b43, BRICK2 = 0x8d5039;
  const GLASS = 0x3d4a54, GLASS2 = 0x55636d, FRAME = 0x2d2b2a, METAL = 0x4a4a4a;
  const X0 = 0.1, X1 = 69.7, ZB = 21.9;
  const GF = 3.0, H = 2.7, N = 7, ROOF = GF + H * N, PAR = ROOF + 0.75;
  const op = (nx, v) => ({ vidrio: v || GLASS, marco: FRAME, nx: nx, ny: 1, grosor: 0.07, saliente: 0.05 });

  // ground floor, set back under the brick band
  caja(X0, X1, 0, GF, 1.0, ZB, 'liso', WHITE);
  // continuous brick band
  caja(0.04, 69.76, 2.85, 3.85, 0.0, 22.2, 'ladrillo', BRICK);
  caja(0.02, 69.78, 3.85, 3.93, 0.0, 22.25, 'concreto', 0xa87560);

  // bays between brick piers: x0, x1, front plane, windows [from, to, panes]
  const PW = 1.4;
  const piers = [0, 9, 17, 24, 32, 42.5, 53, 64];
  const bays = [
    { a: X0, b: 9.7, l: 1.4, r: 9, z: 0.8, w: [[0.06, 0.56, 3], [0.68, 0.94, 2]] },
    { a: 9.7, b: 17.7, l: 10.4, r: 17, z: 0.8, w: [[0.06, 0.56, 2], [0.68, 0.94, 1]] },
    { a: 17.7, b: 24.7, l: 18.4, r: 24, z: 0.8, w: [[0.08, 0.92, 3]] },
    { a: 24.7, b: 32.7, l: 25.4, r: 32, z: 0.8, w: [[0.06, 0.6, 2], [0.7, 0.95, 2]] },
    { a: 32.7, b: 43.2, l: 33.4, r: 42.5, z: 0.8, w: [[0.04, 0.3, 2], [0.37, 0.63, 2], [0.7, 0.96, 2]] },
    { a: 43.2, b: 53.7, l: 43.9, r: 53, z: 1.6, w: [[0.03, 0.48, 3], [0.52, 0.97, 3]] },
    { a: 53.7, b: 64.7, l: 54.4, r: 64, z: 0.8, w: [[0.07, 0.42, 2], [0.48, 0.94, 3]] },
    { a: 64.7, b: X1, l: 65.4, r: 69.7, z: 0.3, w: [[0.12, 0.96, 3]] }
  ];

  bays.forEach((B, k) => {
    caja(B.a, B.b, 3.9, ROOF, B.z, ZB, 'liso', k === 5 ? WHITE2 : WHITE);
    // parapets, front and back
    caja(B.a, B.b, ROOF, PAR, B.z, B.z + 0.25, 'liso', WHITE);
    caja(B.a, B.b, ROOF, PAR, ZB - 0.25, ZB, 'liso', WHITE);
    caja(B.a, B.b, PAR, PAR + 0.08, B.z - 0.05, B.z + 0.3, 'concreto', 0x9b9994);
    const W = B.r - B.l;
    for (let f = 0; f < N; f++) {
      const y = GF + f * H;
      B.w.forEach((w, j) => {
        const v = (f * 3 + j * 2 + k) % 5 === 0 ? GLASS2 : GLASS;
        ventana('frente', B.l + w[0] * W, B.l + w[1] * W, y + 1.0, y + 2.4, B.z, op(w[2], v));
      });
      // thin slab joint line
      if (f > 0) pano('frente', B.l, B.r, y + 0.1, y + 0.14, B.z - 0.01, 'liso', 0xb9b8b4);
      // back facade
      ventana('fondo', B.l + 0.08 * W, B.l + 0.46 * W, y + 1.0, y + 2.4, ZB, op(2));
      ventana('fondo', B.l + 0.6 * W, B.l + 0.9 * W, y + 1.0, y + 2.4, ZB, op(1, GLASS2));
    }
    // ground floor rear
    ventana('fondo', B.l + 0.15 * W, B.l + 0.8 * W, 1.0, 2.5, ZB, op(3));
  });

  // brick piers rising above the parapet
  piers.forEach((x, i) => {
    const top = PAR + (i % 2 ? 0.75 : 0.5);
    caja(x, x + PW, 3.9, top, 0.12, 1.9, 'ladrillo', i % 2 ? BRICK2 : BRICK);
    caja(x, x + PW, 3.9, top - 0.3, 21.4, 22.3, 'ladrillo', BRICK);
  });

  // side facades
  const sideW = [[4.4, 6.8, 2], [9.6, 13.8, 3], [16.8, 20.6, 3]];
  caja(X0, X0 + 0.25, ROOF, PAR, 1.0, ZB, 'liso', WHITE);
  caja(X1 - 0.25, X1, ROOF, PAR, 0.5, ZB, 'liso', WHITE);
  [7.5, 14.7].forEach(z => {
    caja(0.0, 0.5, 3.9, PAR + 0.5, z, z + PW, 'ladrillo', BRICK);
    caja(69.3, 69.8, 3.9, PAR + 0.5, z, z + PW, 'ladrillo', BRICK);
  });
  for (let f = 0; f < N; f++) {
    const y = GF + f * H;
    sideW.forEach(s => {
      ventana('izq', s[0], s[1], y + 1.0, y + 2.4, X0, op(s[2]));
      ventana('der', s[0], s[1], y + 1.0, y + 2.4, X1, op(s[2]));
    });
    // glazing that turns the right-hand corner
    ventana('der', 0.42, 3.4, y + 1.0, y + 2.4, X1, op(2));
  }
  sideW.forEach(s => {
    ventana('izq', s[0], s[1], 1.0, 2.5, X0, op(s[2]));
    ventana('der', s[0], s[1], 1.0, 2.5, X1, op(s[2]));
  });

  // main facade ground floor
  const gw = [
    [1.6, 4.6, 2], [5.6, 8.4, 2], [10.4, 13.6, 2], [14.4, 16.6, 2],
    [18.4, 21.0, 2], [21.8, 23.8, 1], [25.4, 28.6, 2], [29.4, 31.6, 2],
    [33.2, 35.4, 2], [42.8, 46.6, 3], [48.0, 51.8, 3],
    [54.4, 58.8, 4], [59.8, 63.2, 2], [64.4, 65.6, 1]
  ];
  gw.forEach(g => ventana('frente', g[0], g[1], 0.7, 2.6, 1.0, op(g[2])));
  // barred window by the right corner
  ventana('frente', 66.6, 69.2, 0.9, 2.7, 1.0, { vidrio: GLASS2, marco: 0xe4e4e2, nx: 4, ny: 2 });
  pano('frente', 65.85, 66.25, 1.6, 1.85, 0.98, 'liso', 0x2c7a4d);
  // base course
  caja(0.05, 36.6, 0, 0.35, 0.9, 1.1, 'concreto', 0x8f8b84);
  caja(41.4, 69.75, 0, 0.35, 0.9, 1.1, 'concreto', 0x8f8b84);

  // entrance
  caja(36.6, 37.0, 0, 2.9, 0.4, 1.1, 'ladrillo', BRICK);
  caja(41.0, 41.4, 0, 2.9, 0.4, 1.1, 'ladrillo', BRICK);
  ventana('frente', 37.1, 40.9, 0.05, 2.5, 1.0, { vidrio: 0x2f3a42, marco: FRAME, nx: 4, ny: 1 });
  caja(36.4, 41.6, 2.62, 2.86, 0.1, 1.1, 'concreto', 0xbdbab4);
  caja(36.6, 41.4, 0, 0.12, 0.2, 1.0, 'concreto', 0x99958d);

  // glazed canopy over the recessed top-floor terrace
  inclinado(43.7, 53.2, PAR - 0.1, 0.5, PAR + 0.45, 3.2, 'vidrio', 0x6d7a80);
  caja(43.7, 53.2, PAR - 0.2, PAR - 0.08, 0.42, 0.56, 'metal', METAL);
  caja(43.7, 53.2, ROOF, PAR + 0.42, 3.1, 3.25, 'liso', WHITE2);
  for (let i = 0; i <= 6; i++) {
    const x = 44.0 + i * 1.47;
    cuad([x, PAR - 0.07, 0.5], [x + 0.08, PAR - 0.07, 0.5], [x + 0.08, PAR + 0.48, 3.2], [x, PAR + 0.48, 3.2], 'metal', METAL);
  }

  // roof
  techo(X0 + 0.25, X1 - 0.25, 1.9, ZB - 0.25, ROOF + 0.03, 'concreto', 0x85837e);
  [[13, 18.5], [34.5, 40.5], [56, 61.5]].forEach((c, i) => {
    const h = i === 1 ? 25.05 : 24.6;
    caja(c[0], c[1], ROOF, h, 9.5, 14.5, i === 1 ? 'ladrillo' : 'liso', i === 1 ? BRICK : WHITE2);
    caja(c[0] - 0.15, c[1] + 0.15, h, h + 0.15, 9.35, 14.65, 'concreto', 0x96948f);
    ventana('frente', c[0] + 1.2, c[0] + 3.2, ROOF + 0.9, ROOF + 1.7, 9.5, op(2));
    pano('fondo', c[0] + 1.5, c[0] + 2.5, ROOF + 0.05, ROOF + 2.1, 14.52, 'metal', 0x6a6a68);
  });
  // small roof vents
  [6, 22, 29, 48, 66].forEach(x => caja(x, x + 0.9, ROOF, ROOF + 0.9, 16, 17, 'metal', 0x8b8d8e));
}
