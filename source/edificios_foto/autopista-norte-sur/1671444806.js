export const medidas = { ancho: 13.5, fondo: 29.2, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.5, D = 29.2, ZB = 8, ZF = 24;
  const BRICK = 0xa8694c, BRICK2 = 0xb5603a, WHITE = 0xd9d5c8, GRIS = 0x6d6f6e;
  const TEJA = 0xb8694a, TEJA2 = 0xa2573c, ROJO = 0xc1272d, OSC = 0x2b2e33;

  // ---------- VOLUMES ----------
  // front single-storey body, seen between the two side walls
  caja(0.2, W - 0.2, 0, 3.1, 1.2, ZB, 'concreto', 0xa9a498);
  // side walls: white on the left, dark grey on the right
  caja(0, 0.2, 0, 3.3, 0.3, ZB, 'liso', WHITE);
  caja(W - 0.2, W, 0, 3.2, 0.3, ZB, 'concreto', GRIS);
  // two-storey brick block
  caja(0, W, 0, 7.4, ZB, ZF, 'ladrillo', BRICK);
  pano('izq', ZB, ZF, 0, 3.3, -0.01, 'liso', WHITE);
  pano('der', ZB, ZF, 0, 3.2, W + 0.01, 'concreto', GRIS);
  // rear single-storey body
  caja(0, W, 0, 3.2, ZF, D, 'concreto', 0xb9b3a5);

  // ---------- FRONT WALL ----------
  caja(0, 5.9, 0, 3.35, 0.14, 1.2, 'ladrillo', BRICK2);
  caja(7.0, W, 0, 3.35, 0.14, 1.2, 'ladrillo', BRICK2);
  caja(5.9, 7.0, 2.65, 3.35, 0.14, 1.2, 'ladrillo', BRICK2);
  // brick piers
  caja(0, 0.4, 0, 3.35, 0, 0.14, 'ladrillo', BRICK2);
  caja(5.1, 5.9, 0, 3.35, -0.12, 0.14, 'ladrillo', BRICK2);
  caja(7.0, 7.9, 0, 3.35, -0.12, 0.14, 'ladrillo', BRICK2);
  caja(12.95, W, 0, 3.35, 0, 0.14, 'ladrillo', BRICK2);
  // brick lintel above the murals
  caja(0.4, 5.1, 2.8, 3.35, 0, 0.14, 'ladrillo', BRICK2);
  caja(7.9, 12.95, 2.8, 3.35, 0, 0.14, 'ladrillo', BRICK2);

  // recessed entrance with a white barred gate
  ventana('frente', 5.9, 7.0, 0.05, 2.65, 1.19, {vidrio: 0x39434a, marco: 0xd8d8d4, nx: 2, ny: 2});
  for (let i = 0; i <= 8; i++) {
    const x = 5.9 + i * 0.133;
    caja(x, x + 0.03, 0, 2.65, 0.4, 0.43, 'metal', 0xe2e2de);
  }
  for (const y of [0.08, 0.95, 1.75, 2.55]) caja(5.9, 7.0, y, y + 0.05, 0.39, 0.44, 'metal', 0xe2e2de);
  caja(5.9, 7.0, 0, 0.06, 0.14, 1.2, 'concreto', 0x8b8780);

  // ---------- MURALS ----------
  const Y0 = 0.12, Y1 = 2.8;
  const mural = (x0, x1) => {
    const X = u => x0 + u * (x1 - x0), Y = v => Y0 + v * (Y1 - Y0), Z = l => 0.128 - l * 0.012;
    return {
      q: (l, a, b, c, d, col) => cuad([X(a[0]), Y(a[1]), Z(l)], [X(b[0]), Y(b[1]), Z(l)],
        [X(c[0]), Y(c[1]), Z(l)], [X(d[0]), Y(d[1]), Z(l)], 'liso', col),
      r: (l, u0, u1, v0, v1, col) => pano('frente', X(u0), X(u1), Y(v0), Y(v1), Z(l), 'liso', col),
      X, Y, Z
    };
  };
  const disco = (cx, cy, r, z, col, n) => {
    const pt = k => [cx + r * Math.cos(k * Math.PI / n), cy + r * Math.sin(k * Math.PI / n), z];
    for (let k = 0; k < n; k++) cuad([cx, cy, z], pt(2 * k), pt(2 * k + 1), pt(2 * k + 2), 'liso', col);
  };

  // left mural: drone, skyline and operator
  const A = mural(0.4, 5.1);
  A.r(0, 0, 1, 0, 1, 0x8fc9d3);
  A.q(1, [0, 0.45], [0.22, 0.6], [0.16, 1], [0, 1], 0xe9d3a4);
  A.q(1, [0.4, 0.62], [0.72, 0.5], [0.8, 0.85], [0.5, 0.98], 0xf0ead8);
  A.q(1, [0.72, 0.55], [1, 0.4], [1, 0.95], [0.82, 0.88], 0xecc98d);
  A.q(1, [0.2, 0.75], [0.42, 0.82], [0.4, 0.98], [0.24, 0.95], 0x3fa3b5);
  [[0.02, 0.09, 0.34, 0xb8403a], [0.1, 0.17, 0.47, 0x2d8492], [0.18, 0.23, 0.36, 0xd5dedb],
   [0.44, 0.5, 0.46, 0x2d8492], [0.55, 0.62, 0.62, 0x23707f], [0.64, 0.7, 0.5, 0x58aab5],
   [0.72, 0.77, 0.6, 0x2d8492]].forEach(e => A.r(2, e[0], e[1], 0.08, e[2], e[3]));
  A.r(3, 0, 1, 0, 0.13, ROJO);
  A.q(3, [0.25, 0.1], [1, 0.1], [0.82, 0.5], [0.72, 0.46], ROJO);
  A.q(4, [0.3, 0.12], [0.45, 0.12], [0.78, 0.46], [0.74, 0.46], 0xe05a4e);
  // drone
  A.q(5, [0.25, 0.5], [0.46, 0.5], [0.42, 0.76], [0.29, 0.76], OSC);
  A.q(5, [0.08, 0.77], [0.3, 0.6], [0.3, 0.68], [0.09, 0.83], 0x3b3f46);
  A.q(5, [0.42, 0.6], [0.64, 0.73], [0.63, 0.79], [0.42, 0.68], 0x3b3f46);
  A.q(5, [0.27, 0.27], [0.3, 0.27], [0.32, 0.52], [0.27, 0.52], OSC);
  A.q(5, [0.41, 0.27], [0.44, 0.27], [0.45, 0.52], [0.4, 0.52], OSC);
  A.q(5, [0.01, 0.85], [0.1, 0.81], [0.2, 0.86], [0.1, 0.87], 0x4c5259);
  A.q(5, [0.52, 0.8], [0.63, 0.78], [0.74, 0.82], [0.62, 0.83], 0x4c5259);
  A.q(5, [0.24, 0.9], [0.35, 0.87], [0.48, 0.91], [0.35, 0.92], 0x4c5259);
  A.r(5, 0.345, 0.365, 0.74, 0.9, OSC);
  disco(A.X(0.355), A.Y(0.56), 0.21, A.Z(6), 0x8e979d, 6);
  disco(A.X(0.355), A.Y(0.56), 0.12, A.Z(7), ROJO, 5);
  A.r(6, 0.29, 0.32, 0.67, 0.72, ROJO);
  A.r(6, 0.39, 0.42, 0.67, 0.72, ROJO);
  // small distant drone
  A.q(5, [0.68, 0.7], [0.72, 0.67], [0.76, 0.7], [0.72, 0.73], 0x8a3a35);
  // crouching operator
  A.q(5, [0.82, 0.3], [0.94, 0.28], [0.93, 0.62], [0.85, 0.62], 0x3f454b);
  A.q(5, [0.78, 0.1], [0.96, 0.1], [0.95, 0.32], [0.81, 0.34], 0x59758a);
  A.q(6, [0.77, 0.4], [0.87, 0.48], [0.87, 0.55], [0.78, 0.46], 0x30353b);
  A.r(6, 0.86, 0.91, 0.62, 0.73, 0xb98463);
  A.r(7, 0.845, 0.915, 0.7, 0.76, 0x25282c);

  // right mural: airliner and crew
  const B = mural(7.9, 12.95);
  B.r(0, 0, 1, 0, 1, 0x9bd0d6);
  B.q(1, [0, 0.55], [0.3, 0.68], [0.25, 1], [0, 1], 0xeed8a8);
  B.q(1, [0.3, 0.8], [0.6, 0.85], [0.55, 1], [0.32, 1], 0x4aa7b8);
  B.q(1, [0.7, 0.86], [1, 0.8], [1, 1], [0.72, 1], 0xf1e6cd);
  for (let i = 0; i < 12; i++) {
    const h = 0.24 + ((i * 7) % 5) * 0.045;
    B.r(2, 0.02 + i * 0.081, 0.08 + i * 0.081, 0.08, h, i % 2 ? 0x2f8b99 : 0x62b2bb);
  }
  B.r(3, 0, 1, 0, 0.12, ROJO);
  B.q(3, [0.3, 0.1], [1, 0.1], [1, 0.24], [0.62, 0.17], ROJO);
  // fuselage
  B.q(4, [0.34, 0.36], [0.95, 0.24], [1, 0.62], [0.52, 0.7], 0xe9e9e6);
  B.q(4, [0.34, 0.36], [0.52, 0.7], [0.45, 0.65], [0.31, 0.48], 0xe9e9e6);
  B.q(5, [0.36, 0.56], [1, 0.56], [1, 0.86], [0.7, 0.86], ROJO);
  B.q(6, [0.42, 0.52], [1, 0.48], [1, 0.54], [0.4, 0.57], 0xf6f4ef);
  B.q(6, [0.74, 0.74], [0.8, 0.74], [0.82, 0.8], [0.77, 0.8], OSC);
  B.q(6, [0.82, 0.74], [0.88, 0.74], [0.89, 0.8], [0.84, 0.8], OSC);
  B.q(5, [0.32, 0.3], [0.62, 0.36], [0.7, 0.44], [0.6, 0.44], 0xbcc3c6);
  B.r(5, 0.78, 0.8, 0.12, 0.3, 0x555b60);
  disco(B.X(0.79), B.Y(0.12), 0.12, B.Z(6), OSC, 5);
  // turbine
  disco(B.X(0.055), B.Y(0.34), 0.26, B.Z(5), 0xb23a35, 7);
  disco(B.X(0.055), B.Y(0.34), 0.19, B.Z(6), OSC, 6);
  disco(B.X(0.055), B.Y(0.34), 0.06, B.Z(7), 0xc9cdd0, 4);
  // pilot and flight attendant
  B.r(7, 0.135, 0.158, 0.1, 0.38, 0x29364a);
  B.r(7, 0.163, 0.186, 0.1, 0.38, 0x29364a);
  B.r(7, 0.125, 0.195, 0.36, 0.64, 0x39506a);
  B.r(8, 0.152, 0.168, 0.46, 0.63, 0xf0f0ec);
  B.r(7, 0.143, 0.177, 0.64, 0.75, 0xc08d6b);
  B.r(8, 0.138, 0.182, 0.73, 0.78, 0x1f2937);
  B.q(7, [0.215, 0.26], [0.3, 0.26], [0.285, 0.68], [0.23, 0.68], ROJO);
  B.r(7, 0.235, 0.25, 0.08, 0.27, 0xc08d6b);
  B.r(7, 0.262, 0.277, 0.08, 0.27, 0xc08d6b);
  B.r(7, 0.24, 0.274, 0.68, 0.79, 0xc08d6b);
  B.r(8, 0.236, 0.278, 0.77, 0.82, ROJO);

  // ---------- CLAY TILE EAVES ----------
  const nT = 50, tw = W / nT;
  caja(0, W, 3.27, 3.37, -0.32, 1.2, 'liso', 0x7a4a35);
  inclinado(0, W, 3.37, -0.38, 3.85, 0.9, 'liso', 0x8d4a33);
  for (let i = 0; i < nT; i++) {
    const a = i * tw, m = a + tw / 2, b = a + tw, c = i % 3 === 0 ? TEJA2 : (i % 3 === 1 ? TEJA : 0xc67d5b);
    cuad([a, 3.37, -0.42], [m, 3.48, -0.42], [m, 3.96, 0.9], [a, 3.85, 0.9], 'liso', c);
    cuad([m, 3.48, -0.42], [b, 3.37, -0.42], [b, 3.85, 0.9], [m, 3.96, 0.9], 'liso', c);
  }
  inclinado(0, W, 3.88, 0.9, 3.3, 1.9, 'liso', TEJA2);
  cuad([0, 3.35, -0.38], [0, 3.85, 0.9], [0, 3.3, 1.9], [0, 3.1, 0.9], 'liso', TEJA2);
  cuad([W, 3.35, -0.38], [W, 3.85, 0.9], [W, 3.3, 1.9], [W, 3.1, 0.9], 'liso', TEJA2);
  // tile coping on the right wall, white cap on the left one
  for (let i = 0; i < 20; i++) {
    const z = 1.6 + i * 0.32;
    caja(W - 0.32, W, 3.2, 3.29 + (i % 2) * 0.04, z, z + 0.32, 'liso', i % 2 ? TEJA : TEJA2);
  }
  caja(0, 0.28, 3.3, 3.4, 1.9, ZB, 'liso', 0xe4e1d8);

  // ---------- SIGNS ----------
  caja(3.5, 9.7, 2.93, 3.3, -0.46, 0.1, 'concreto', 0xb0a697);
  aviso('frente', 3.6, 9.6, 2.97, 3.26, -0.47, 'ESCUELA COLOMBIANA DE HOTELERIA Y TURISMO', {fondo: 0xb0a697, tinta: 0x5a5148});
  caja(4.4, 8.9, 3.3, 4.75, -0.6, -0.4, 'metal', 0xbfc2c4);
  for (const x of [5.2, 8.2]) caja(x, x + 0.08, 3.3, 4.5, -0.42, 0.5, 'metal', 0x6a6d70);
  aviso('frente', 5.45, 8.85, 3.8, 4.7, -0.61, 'Ecotet', {fondo: 0xbfc2c4, tinta: 0x62686d});
  aviso('frente', 4.9, 8.85, 3.36, 3.76, -0.61, 'AVIATION ACADEMY', {fondo: 0xd3d5d6, tinta: 0xc4202a});
  // red disc with the winged EA monogram
  const cx = 4.55, cy = 4.5;
  disco(cx, cy, 0.95, -0.63, 0x8e1c22, 12);
  disco(cx, cy, 0.9, -0.66, 0xc4202a, 12);
  const s = (a, b, c, d) => cuad([cx + a[0], cy + a[1], -0.69], [cx + b[0], cy + b[1], -0.69],
    [cx + c[0], cy + c[1], -0.69], [cx + d[0], cy + d[1], -0.69], 'liso', 0xf5f5f3);
  s([-0.62, 0.22], [0.12, 0.22], [0.2, 0.34], [-0.5, 0.34]);
  s([-0.74, -0.02], [0.02, -0.02], [0.08, 0.1], [-0.66, 0.1]);
  s([-0.82, -0.28], [-0.06, -0.28], [0.0, -0.15], [-0.74, -0.15]);
  s([-0.06, -0.28], [0.1, -0.28], [0.46, 0.34], [0.3, 0.34]);
  s([0.3, 0.34], [0.46, 0.34], [0.68, -0.28], [0.52, -0.28]);
  s([0.2, -0.1], [0.58, -0.1], [0.55, 0.0], [0.26, 0.0]);

  // ---------- UPPER FLOOR, FRONT ----------
  caja(0, W, 3.1, 3.42, ZB - 0.1, ZB, 'liso', 0xe0ddd3);
  rejilla(0.25, W - 0.25, 4.75, 6.3, 6, 1, (a0, a1, y0, y1) => {
    const l = a0 + 0.23, r = a1 - 0.23;
    ventana('frente', l, r, y0, y1, ZB, {vidrio: 0x8b9aa3, marco: 0xe6e6e2, nx: 3, ny: 1, grosor: 0.06});
    caja(l - 0.06, r + 0.06, y0 - 0.1, y0, ZB - 0.09, ZB, 'ladrillo', 0x95583f);
    // pale horizontal blinds
    for (let k = 1; k < 7; k++) {
      const y = y0 + k * (y1 - y0) / 7;
      pano('frente', l + 0.08, r - 0.08, y, y + 0.05, ZB - 0.035, 'liso', 0xc4cacc);
    }
  }, {margenX: 0, margenY: 0});
  // soldier course and parapet cap
  caja(0, W, 6.55, 6.63, ZB - 0.03, ZB, 'ladrillo', 0x95583f);
  caja(0, W, 7.4, 7.5, ZB - 0.06, ZB + 0.2, 'concreto', 0x9c7460);
  caja(0, 0.2, 7.4, 7.5, ZB + 0.2, ZF, 'concreto', 0x9c7460);
  caja(W - 0.2, W, 7.4, 7.5, ZB + 0.2, ZF, 'concreto', 0x9c7460);
  caja(0, W, 7.4, 7.5, ZF - 0.2, ZF, 'concreto', 0x9c7460);
  // downpipe and lamps
  caja(0.12, 0.2, 3.4, 7.3, ZB - 0.08, ZB, 'metal', 0x4a4a48);
  caja(4.72, 4.98, 5.75, 5.95, ZB - 0.25, ZB, 'metal', OSC);

  // ---------- ROOFS ----------
  techo(0.2, W - 0.2, ZB + 0.2, ZF - 0.2, 7.42, 'concreto', 0x86837c);
  // raised structure with corrugated roof behind the parapet, left side
  caja(0.6, 6.4, 7.4, 7.85, 9.2, 15, 'liso', 0xb9a78d);
  inclinado(0.3, 6.7, 7.85, 8.7, 8.25, 12.1, 'metal', 0x76503f);
  inclinado(0.3, 6.7, 8.25, 12.1, 7.85, 15.5, 'metal', 0x76503f);
  for (const x of [0.6, 6.4]) cuad([x, 7.8, 9.2], [x, 8.24, 12.1], [x, 7.8, 15], [x, 7.6, 12.1], 'liso', 0xb9a78d);
  for (let i = 0; i <= 20; i++) {
    const x = 0.3 + i * 0.312;
    inclinado(x, x + 0.1, 7.88, 8.7, 8.28, 12.1, 'metal', 0x5d3f33);
  }
  // skylights over the front body
  for (const x of [2.2, 8.4]) {
    caja(x, x + 2.6, 3.1, 3.3, 3.8, 6, 'metal', 0x9a9c9c);
    techo(x + 0.1, x + 2.5, 3.9, 5.9, 3.31, 'vidrio', 0x7f98a3);
  }
  // rear roof edge
  caja(0, W, 3.2, 3.35, D - 0.2, D, 'concreto', 0x9d978b);

  // ---------- BACK (inferred) ----------
  rejilla(0.25, W - 0.25, 4.75, 6.3, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.3, a1 - 0.3, y0, y1, ZF, {vidrio: 0x82929b, marco: 0xe0e0dc, nx: 2, ny: 1});
  }, {margenX: 0, margenY: 0});
  for (const x of [1.2, 4.0, 8.4, 11.0])
    ventana('fondo', x, x + 1.5, 1.0, 2.4, D, {vidrio: 0x82929b, marco: 0xe0e0dc, nx: 2, ny: 1});
  pano('fondo', 6.3, 7.4, 0, 2.3, D + 0.0, 'metal', 0x555a5e);
}
