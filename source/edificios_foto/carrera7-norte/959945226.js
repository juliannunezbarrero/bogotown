export const medidas = { ancho: 19.3, fondo: 17.4, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const STONE = 0xcfc8b8, STONE2 = 0xc4bba8, BLACK = 0x1b1c1e, TAN = 0xa87f55,
        RED = 0x9a4a30, BRICK = 0x8f4f3a, JOINT = 0xa39b8b, SLAB = 0xbdb3a0;
  const CURT = 0xa9afae, DARK = 0x46545a;
  const ZB = 11.9;

  // ---------- MASSING ----------
  // recessed ground floor (open porch on the left corner)
  caja(2.4, 19.3, 0, 3.2, 1.7, ZB, 'liso', 0x4a4540);
  // canopy slab wrapping the corner
  caja(0, 16.3, 3.0, 3.4, -0.3, ZB, 'concreto', SLAB);
  // dark recessed gap over the slab
  caja(0.55, 19.25, 3.15, 3.78, 1.0, ZB - 0.05, 'liso', 0x2b2927);
  // upper floors core
  caja(0.3, 19.3, 3.75, 11.2, 0.75, ZB, 'concreto', STONE2);
  // rear single-storey annex
  caja(0.6, 9.2, 0, 3.3, ZB, 17.1, 'concreto', 0xc9c4b8);
  caja(0.6, 9.2, 3.3, 3.6, 16.9, 17.1, 'concreto', SLAB);
  caja(0.6, 0.8, 3.3, 3.6, ZB, 16.9, 'concreto', SLAB);
  caja(9.0, 9.2, 3.3, 3.6, ZB, 16.9, 'concreto', SLAB);

  // ---------- MAIN FACADE ----------
  // blank stone ends
  caja(0.3, 1.4, 3.75, 11.2, 0.5, 0.75, 'concreto', STONE);
  caja(17.6, 19.3, 3.75, 11.2, 0.5, 0.75, 'concreto', STONE);

  // a row of panes with uneven widths
  const panes = (a0, a1, y0, y1, p, ws, color, g) => {
    let total = 0;
    for (const w of ws) total += w;
    let a = a0;
    for (const w of ws) {
      const b = a + (a1 - a0) * w / total;
      ventana('frente', a, b, y0, y1, p, {vidrio: color, marco: BLACK, grosor: g, saliente: 0.05});
      a = b;
    }
  };

  const strips = [
    [1.4, 4.05, [15, 57, 13]],
    [8.5, 12.5, [14, 43, 15, 43, 14]],
    [15.95, 17.6, [38, 14]]
  ];
  const bays = [
    [4.05, 8.5, [38, 15, 37, 14, 37]],
    [12.5, 15.95, [37, 15, 37, 14]]
  ];
  for (let k = 0; k < 3; k++) {
    const b = 3.75 + 2.45 * k;
    strips.forEach((s, i) => {
      caja(s[0], s[1], b, b + 1.25, 0.5, 0.75, 'concreto', STONE);
      const n = i === 1 ? 3 : 2;
      for (let j = 1; j < n; j++) {
        const xj = s[0] + (s[1] - s[0]) * j / n;
        pano('frente', xj - 0.01, xj + 0.01, b, b + 1.25, 0.49, 'liso', JOINT);
      }
      const col = i === 2 ? DARK : (i === 0 && k === 2 ? 0x59605f : CURT);
      panes(s[0], s[1], b + 1.25, b + 2.45, 0.7, s[2], col, 0.06);
    });
    bays.forEach((s, i) => {
      caja(s[0], s[1], b, b + 0.4, 0.48, 0.75, 'metal', BLACK);
      caja(s[0], s[1], b + 0.4, b + 2.45, 0.62, 0.75, 'metal', BLACK);
      const col = i === 1 && k < 2 ? DARK : CURT;
      panes(s[0], s[1], b + 0.4, b + 1.2, 0.62, s[2], i === 1 && k === 1 ? DARK : 0x8b918f, 0.05);
      panes(s[0], s[1], b + 1.2, b + 2.45, 0.62, s[2], col, 0.06);
      baranda('frente', s[0] + 0.03, s[1] - 0.03, b + 0.4, 0.53, {alto: 0.82, color: BLACK, cada: 0.17});
    });
    // stone joints on the blank ends
    pano('frente', 0.3, 1.4, b + 1.24, b + 1.26, 0.49, 'liso', JOINT);
    pano('frente', 17.6, 19.3, b + 1.24, b + 1.26, 0.49, 'liso', JOINT);
    if (k > 0) {
      pano('frente', 0.3, 1.4, b - 0.01, b + 0.01, 0.49, 'liso', JOINT);
      pano('frente', 17.6, 19.3, b - 0.01, b + 0.01, 0.49, 'liso', JOINT);
    }
  }
  pano('frente', 18.44, 18.46, 3.75, 11.1, 0.49, 'liso', JOINT);

  // ---------- LEFT FACADE ----------
  for (let k = 0; k < 3; k++) {
    const b = 3.75 + 2.45 * k;
    ventana('izq', 3.2, 5.4, b + 1.1, b + 2.35, 0.3, {vidrio: 0x737c7d, marco: BLACK, nx: 3, ny: 1});
    ventana('izq', 6.4, 10.8, b + 1.1, b + 2.35, 0.3, {vidrio: 0x7d8584, marco: BLACK, nx: 5, ny: 1});
    pano('izq', 0.5, ZB, b + 1.0, b + 1.02, 0.29, 'liso', JOINT);
    if (k > 0) pano('izq', 0.5, ZB, b - 0.01, b + 0.01, 0.29, 'liso', JOINT);
  }
  for (const z of [1.8, 5.9, 11.3]) pano('izq', z - 0.01, z + 0.01, 3.75, 11.1, 0.285, 'liso', JOINT);

  // ---------- BACK FACADE ----------
  for (let k = 0; k < 3; k++) {
    const b = 3.75 + 2.45 * k;
    for (const w of [[1.6, 4.2], [5.6, 8.2], [10.4, 13.0], [14.8, 17.6]]) {
      ventana('fondo', w[0], w[1], b + 1.05, b + 2.3, ZB, {vidrio: 0x69757a, marco: BLACK, nx: 3, ny: 1});
    }
  }
  ventana('fondo', 11, 14, 0.9, 2.5, ZB, {vidrio: DARK, marco: BLACK, nx: 3, ny: 1});
  caja(15.6, 16.7, 0, 2.3, ZB, ZB + 0.06, 'metal', 0x3a3a3a);
  // annex openings
  ventana('izq', 12.6, 15.8, 1.0, 2.6, 0.6, {vidrio: DARK, marco: BLACK, nx: 4, ny: 1});
  ventana('fondo', 2, 4.6, 1.0, 2.6, 17.1, {vidrio: DARK, marco: BLACK, nx: 3, ny: 1});
  ventana('fondo', 5.8, 7.8, 1.0, 2.6, 17.1, {vidrio: DARK, marco: BLACK, nx: 2, ny: 1});

  // ---------- GROUND FLOOR ----------
  for (const x of [0.5, 3.75, 7.3, 9.35, 11.4, 15.95]) {
    caja(x - 0.18, x + 0.18, 0, 3.05, 0.45, 0.85, 'concreto', TAN);
  }
  for (const z of [4.2, 7.9, 11.4]) caja(0.32, 0.68, 0, 3.05, z - 0.2, z + 0.2, 'concreto', TAN);
  // tan piers on the shopfront line and low plinth
  for (const x of [2.55, 3.75, 7.3, 9.35, 11.4, 15.95]) {
    caja(x - 0.15, x + 0.15, 0, 3.05, 1.5, 1.75, 'concreto', 0x96704a);
  }
  caja(2.4, 16.2, 0, 0.12, 1.45, 1.75, 'concreto', 0x6d625a);
  // shop windows
  ventana('frente', 2.7, 3.6, 0.12, 2.9, 1.7, {vidrio: 0x2e3336, marco: BLACK, nx: 2, ny: 3});
  ventana('frente', 3.9, 5.9, 0.12, 2.9, 1.7, {vidrio: 0x596063, marco: BLACK, nx: 3, ny: 2});
  ventana('frente', 5.9, 7.15, 0.12, 2.9, 1.7, {vidrio: 0x1f2325, marco: BLACK, nx: 2, ny: 1});
  ventana('frente', 7.45, 9.2, 0.12, 2.9, 1.7, {vidrio: 0x343a3d, marco: BLACK, nx: 2, ny: 2});
  ventana('frente', 9.5, 11.25, 0.12, 2.9, 1.7, {vidrio: 0x262b2e, marco: BLACK, nx: 2, ny: 1});
  ventana('frente', 11.55, 12.8, 0.12, 2.9, 1.7, {vidrio: 0x3a4144, marco: BLACK});
  ventana('frente', 12.8, 15.8, 0.12, 2.9, 1.7, {vidrio: 0x3a4549, marco: BLACK, nx: 3, ny: 1});
  // posters and window graphics
  pano('frente', 2.8, 3.5, 0.3, 0.8, 1.62, 'liso', 0xa03030);
  rejilla(4.0, 5.8, 0.4, 1.8, 4, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 1.62, 'liso', (i + j) % 3 === 0 ? 0xc9a9a0 : 0xd2d0ca);
  }, {margenX: 0.05, margenY: 0.05});
  pano('frente', 7.55, 9.1, 0.25, 0.95, 1.62, 'liso', 0xa52c2c);
  pano('frente', 11.7, 12.65, 0.5, 2.15, 1.62, 'liso', 0xe0cbb8);
  pano('frente', 11.95, 12.4, 1.0, 1.6, 1.61, 'liso', 0xc98f70);
  pano('frente', 11.98, 12.37, 1.6, 1.95, 1.61, 'liso', 0xb98a35);
  pano('frente', 12.08, 12.27, 1.12, 1.2, 1.605, 'liso', 0xb02a3a);
  pano('frente', 13.0, 15.6, 0.2, 0.5, 1.62, 'liso', 0xc9c9c4);
  // security grilles
  baranda('frente', 2.72, 3.58, 0.12, 1.53, {alto: 2.7, color: BLACK, cada: 0.17});
  baranda('frente', 3.92, 5.9, 0.12, 1.53, {alto: 2.7, color: BLACK, cada: 0.2});
  baranda('frente', 7.47, 9.18, 0.12, 1.53, {alto: 2.7, color: BLACK, cada: 0.17});
  // Magic Nails sign hanging from the slab
  caja(11.5, 14.75, 2.25, 3.02, 0.6, 0.7, 'liso', 0xd79a8a);
  aviso('frente', 11.52, 14.73, 2.27, 2.99, 0.58, 'Magic Nails', {fondo: 0xd99c8c, tinta: 0x4b2a5c});

  // garage gate at the right end
  caja(16.13, 19.3, 0, 3.78, 1.15, 1.75, 'liso', 0x302d2b);
  caja(16.13, 19.3, 2.95, 3.35, 0.7, 1.2, 'concreto', TAN);
  caja(19.02, 19.3, 0, 3.78, 0.6, 1.2, 'concreto', STONE);
  caja(16.13, 19.02, 0, 0.1, 1.0, 1.2, 'metal', BLACK);
  rejilla(16.2, 19.0, 0.12, 2.6, 4, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 1.12, 'metal', 0x4b4843);
    baranda('frente', a0, a1, y0 - 0.02, 1.06, {alto: 2.6, color: BLACK, cada: 0.16});
  }, {margenX: 0.04, margenY: 0});
  caja(16.13, 19.02, 1.25, 1.35, 1.02, 1.16, 'metal', BLACK);

  // left side under the overhang: entrance and glazing
  ventana('izq', 2.1, 4.6, 0.3, 2.8, 2.4, {vidrio: 0x2f3639, marco: BLACK, nx: 4, ny: 2});
  ventana('izq', 5.3, 7.3, 0.05, 2.7, 2.4, {vidrio: 0x3b4447, marco: 0x5a4630, nx: 2, ny: 1});
  ventana('izq', 8.3, 11.3, 0.9, 2.7, 2.4, {vidrio: 0x2f3639, marco: BLACK, nx: 4, ny: 1});
  for (const z of [4.95, 7.8]) caja(2.28, 2.45, 0, 3.05, z - 0.2, z + 0.2, 'concreto', TAN);

  // ---------- CORNICE AND PARAPET ----------
  caja(0.12, 19.3, 11.12, 11.3, 0.25, ZB, 'liso', RED);
  caja(0, 19.3, 11.3, 11.7, 0.1, 12.0, 'concreto', STONE);
  caja(0, 19.3, 11.7, 12.5, 0.1, 0.35, 'concreto', STONE);
  caja(0, 0.25, 11.7, 12.5, 0.35, 12.0, 'concreto', STONE);
  caja(19.05, 19.3, 11.7, 12.5, 0.35, 12.0, 'concreto', STONE);
  caja(0.25, 19.05, 11.7, 12.5, 11.8, 12.0, 'concreto', STONE);
  techo(0.25, 19.05, 0.35, 11.8, 11.72, 'concreto', 0x8f7565);
  for (let i = 1; i < 14; i++) {
    const x = 19.3 * i / 14;
    pano('frente', x - 0.01, x + 0.01, 11.3, 12.5, 0.09, 'liso', JOINT);
  }
  // dark terrace screens on the parapet
  const screen = (a0, a1, n) => {
    baranda('frente', a0, a1, 12.5, 0.22, {alto: 0.95, color: 0x2a2826, vidrio: 0x55544e});
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.03, x + 0.03, 12.48, 13.47, 0.18, 0.28, 'metal', 0x2a2826);
    }
  };
  screen(0.15, 4.5, 4);
  screen(11.5, 15.4, 4);
  screen(16.0, 18.8, 3);
  baranda('izq', 0.4, 11.7, 12.5, 0.12, {alto: 0.45, color: 0xd6d3cb, cada: 0.35});

  // ---------- PENTHOUSE ----------
  const X0 = 1.8, X1 = 18.6, Z0 = 2.8, Z1 = 11.5, ZR = 7.0, YE = 14.0, YR = 15.4;
  caja(X0, X1, 11.7, YE, Z0, Z1, 'ladrillo', BRICK);
  caja(X0 + 0.2, X1, 11.7, 13.65, Z0 - 0.06, Z0 + 0.05, 'concreto', 0xb9ab8c);
  // tan eave band
  caja(X0 - 0.25, X1 + 0.1, 13.65, YE + 0.05, Z0 - 0.3, Z0 + 0.1, 'concreto', 0xb8a988);
  caja(X0 - 0.25, X1 + 0.1, 13.75, YE + 0.05, Z1 - 0.1, Z1 + 0.25, 'concreto', 0xb8a988);
  // gable ends
  for (const x of [X0, X1]) {
    cuad([x, YE, Z0], [x, YE, Z1], [x, YR, ZR + 0.05], [x, YR, ZR - 0.05], 'ladrillo', BRICK);
  }
  // pitched roof
  const xa = X0 - 0.25, xb = X1 + 0.1, zf = Z0 - 0.3, zb = Z1 + 0.25;
  cuad([xa, YE + 0.05, zf], [xb, YE + 0.05, zf], [xb, YR + 0.1, ZR], [xa, YR + 0.1, ZR], 'concreto', 0x9c8f78);
  cuad([xa, YE + 0.05, zb], [xb, YE + 0.05, zb], [xb, YR + 0.1, ZR], [xa, YR + 0.1, ZR], 'concreto', 0x9c8f78);
  // pale raking fascias
  for (const x of [xa, xb]) {
    cuad([x, YE - 0.25, zf], [x, YE + 0.05, zf], [x, YR + 0.1, ZR], [x, YR - 0.2, ZR], 'liso', 0xd3ccbc);
    cuad([x, YE - 0.25, zb], [x, YE + 0.05, zb], [x, YR + 0.1, ZR], [x, YR - 0.2, ZR], 'liso', 0xd3ccbc);
  }
  // soffits of the left overhang
  cuad([xa, YE - 0.25, zf], [X0, YE - 0.25, zf], [X0, YR - 0.2, ZR], [xa, YR - 0.2, ZR], 'liso', 0xb8ae9c);
  cuad([xa, YE - 0.25, zb], [X0, YE - 0.25, zb], [X0, YR - 0.2, ZR], [xa, YR - 0.2, ZR], 'liso', 0xb8ae9c);
  // penthouse glazing
  for (const w of [[2.4, 4.3, 2], [6.0, 7.7, 2], [8.0, 11.0, 3], [11.4, 14.6, 3], [16.2, 18.2, 2]]) {
    ventana('frente', w[0], w[1], 11.95, 13.5, Z0 - 0.06, {vidrio: 0x5c6b73, marco: 0x2a2a2a, nx: w[2], ny: 1});
  }
  ventana('izq', 4.2, 6.8, 11.9, 13.9, X0, {vidrio: 0x5c6b73, marco: 0x3a2a22, nx: 3, ny: 1});
  ventana('izq', 7.2, 9.8, 11.9, 13.9, X0, {vidrio: 0x5c6b73, marco: 0x3a2a22, nx: 3, ny: 1});
  cuad([X0 - 0.03, 13.98, 4.6], [X0 - 0.03, 13.98, 6.8], [X0 - 0.03, 14.95, 6.8], [X0 - 0.03, 14.3, 4.6], 'vidrio', 0x5c6b73);
  cuad([X0 - 0.03, 13.98, 9.4], [X0 - 0.03, 13.98, 7.2], [X0 - 0.03, 14.95, 7.2], [X0 - 0.03, 14.3, 9.4], 'vidrio', 0x5c6b73);
  for (const w of [[3, 6], [8, 11], [13, 16.5]]) {
    ventana('fondo', w[0], w[1], 12.3, 13.6, Z1, {vidrio: 0x5c6b73, marco: 0x2a2a2a, nx: 3, ny: 1});
  }

  // brick chimneys
  const chimney = (x0, x1, z0, z1, y0, y1) => {
    caja(x0, x1, y0, y1, z0, z1, 'ladrillo', 0x94523c);
    caja(x0 - 0.06, x1 + 0.06, y1, y1 + 0.12, z0 - 0.06, z1 + 0.06, 'concreto', 0x7a4a3a);
  };
  chimney(4.6, 5.3, 2.1, 2.85, 11.7, 15.0);
  chimney(15.2, 15.75, 2.1, 2.85, 11.7, 14.9);
  chimney(12.2, 12.9, 6.6, 7.4, 14.5, 16.0);

  // rooftop tank room
  caja(8.4, 10.1, 14.3, 15.75, 5.2, 7.0, 'concreto', 0xb5b0a4);
  caja(8.25, 10.25, 15.75, 15.87, 5.05, 7.15, 'concreto', 0x8d8a82);
  ventana('frente', 8.8, 9.8, 15.0, 15.6, 5.2, {vidrio: 0x5c6b73, marco: 0x3a3a3a, nx: 2, ny: 1});
  // antenna
  caja(8.68, 8.72, 15.8, 16.9, 5.98, 6.02, 'metal', 0x6a6a6a);
  caja(8.3, 9.1, 16.7, 16.73, 5.98, 6.02, 'metal', 0x6a6a6a);
  caja(8.42, 8.98, 16.45, 16.48, 5.98, 6.02, 'metal', 0x6a6a6a);
}
