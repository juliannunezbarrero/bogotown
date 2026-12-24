export const medidas = { ancho: 19.2, fondo: 13.9, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e7e8, S = 0xdcdedf, BE = 0xb5aa94, ST = 0xa89c80, BR = 0x64554d;
  const TILE = 0x93604a, TILE2 = 0x7a4b3a, WOOD = 0x40302a, G = 0x59666e, GD = 0x2b3338;
  const FR = 0xd5d7d8, ROOF = 0x92918d, GREY = 0xa9aaa8;
  const L = 0.4, B = 13.8, R = 19.2, M = 7.8;

  // vertical security bars in front of glazing
  function barras(cara, a0, a1, y0, y1, p, paso, color){
    const n = Math.max(2, Math.round((a1 - a0) / paso));
    for (let i = 1; i < n; i++){
      const a = a0 + (a1 - a0) * i / n;
      pano(cara, a - 0.014, a + 0.014, y0, y1, p, 'metal', color);
    }
    const ym = y0 + (y1 - y0) * 0.45;
    pano(cara, a0, a1, ym - 0.014, ym + 0.014, p, 'metal', color);
  }

  // ---------- GROUND FLOOR (recessed below the upper storey) ----------
  caja(1.2, M, 0, 2.6, 1.2, 8, 'concreto', BE);
  caja(L + 0.1, M, 0, 2.6, 8, B, 'concreto', S);
  caja(M, R, 0, 2.6, 1.0, B, 'liso', W);
  caja(18.85, R, 0, 2.6, 0, 1.0, 'liso', W);

  // ---------- UPPER FLOOR ----------
  caja(L, 2.8, 2.6, 5.8, 0, 1.6, 'concreto', W);
  caja(L, M, 2.6, 5.8, 1.6, 10, 'concreto', W);
  caja(L, M, 2.6, 5.35, 10, B, 'concreto', S);
  caja(M, R, 2.6, 6.05, 0, 4.5, 'liso', W);
  caja(M, R, 2.6, 4.8, 4.5, B, 'concreto', S);

  // recessed balcony
  caja(2.8, 4.1, 2.6, 2.8, 0, 1.6, 'concreto', W);
  caja(2.8, 4.1, 2.8, 3.05, 0, 0.15, 'concreto', W);
  caja(2.8, 4.1, 3.05, 3.65, 0, 0.15, 'concreto', ST);

  // second bay
  caja(4.1, M, 2.6, 5.6, 0, 1.6, 'concreto', W);
  caja(4.0, M + 0.1, 5.55, 5.72, -0.3, 1.6, 'liso', W);
  caja(4.1, M, 5.72, 6.35, -0.12, 0.1, 'concreto', BR);
  caja(4.1, 4.25, 5.72, 6.35, 0.1, 1.7, 'concreto', BR);

  // ---------- ROOFS ----------
  const perf = [[1.6, 5.95], [5, 6.9], [6.2, 6.9], [B, 5.4]];
  for (let i = 0; i < perf.length - 1; i++){
    const [z0, y0] = perf[i], [z1, y1] = perf[i + 1];
    cuad([L, 5.3, z0], [L, 5.3, z1], [L, y1, z1], [L, y0, z0], 'concreto', W);
    cuad([M, 4.8, z0], [M, 4.8, z1], [M, y1, z1], [M, y0, z0], 'concreto', S);
    cuad([L, y0, z0], [M, y0, z0], [M, y1, z1], [L, y1, z1], 'concreto', ROOF);
    // grey flashing along the gable edge
    cuad([L - 0.03, y0 - 0.09, z0], [L - 0.03, y1 - 0.09, z1], [L - 0.03, y1 + 0.03, z1], [L - 0.03, y0 + 0.03, z0], 'liso', GREY);
    cuad([L - 0.03, y0 + 0.03, z0], [L - 0.03, y1 + 0.03, z1], [L + 0.15, y1 + 0.03, z1], [L + 0.15, y0 + 0.03, z0], 'liso', GREY);
  }
  pano('frente', L, M, 5.7, 5.95, 1.6, 'concreto', W);
  pano('fondo', L, M, 5.3, 5.4, B, 'concreto', S);

  // right half: level parapet, then sloping to the back
  cuad([M, 6.05, 4.5], [R, 6.05, 4.5], [R, 4.82, B], [M, 4.82, B], 'concreto', ROOF);
  cuad([R, 4.8, 4.5], [R, 4.8, B], [R, 4.82, B], [R, 6.05, 4.5], 'concreto', W);
  caja(M, R, 5.72, 6.12, -0.12, 0.12, 'liso', 0xd9dadb);
  caja(M, R, 6.08, 6.15, -0.16, 0.16, 'liso', GREY);

  // clay tile roof over the corner volume
  caja(0, 4.1, 5.68, 5.86, -0.45, 1.7, 'liso', WOOD);
  caja(0, L + 0.1, 5.68, 5.86, 1.7, 3.2, 'liso', WOOD);
  const ty0 = 5.9, ty1 = 6.42, tz0 = -0.45, tz1 = 3.2;
  cuad([0, ty0, tz0], [4.1, ty0, tz0], [4.1, ty1, tz1], [0, ty1, tz1], 'ladrillo', TILE2);
  cuad([0, 5.8, tz0], [0, 5.8, tz1], [0, ty1, tz1], [0, ty0, tz0], 'liso', TILE2);
  cuad([4.1, 5.7, tz0], [4.1, 5.7, tz1], [4.1, ty1, tz1], [4.1, ty0, tz0], 'liso', BR);
  pano('fondo', 0, L, 5.8, ty1, tz1, 'liso', TILE2);
  const nt = 18;
  for (let i = 0; i < nt; i++){
    const a = 4.1 * i / nt, b = a + 4.1 / nt * 0.72, m = (a + b) / 2, h = 0.09;
    cuad([a, ty0, tz0], [m, ty0 + h, tz0], [m, ty1 + h, tz1], [a, ty1, tz1], 'liso', TILE);
    cuad([m, ty0 + h, tz0], [b, ty0, tz0], [b, ty1, tz1], [m, ty1 + h, tz1], 'liso', TILE);
    caja(a, b, 5.82, 5.95, tz0 - 0.04, tz0 + 0.06, 'liso', TILE);
  }

  // water tank, antenna and dish
  caja(5.0, 6.3, 6.2, 6.95, 2.8, 4.1, 'concreto', BR);
  caja(5.2, 6.1, 6.95, 7.6, 3.0, 3.9, 'liso', 0x1d1f21);
  caja(5.35, 5.95, 7.6, 7.7, 3.15, 3.75, 'liso', 0x1d1f21);
  caja(4.6, 4.64, 5.95, 8.15, 2.2, 2.24, 'metal', 0x777777);
  caja(4.2, 5.05, 8.05, 8.09, 2.2, 2.24, 'metal', 0x777777);
  for (let i = 0; i < 4; i++) caja(4.25 + i * 0.22, 4.27 + i * 0.22, 8.05, 8.08, 2.0, 2.44, 'metal', 0x777777);
  caja(4.65, 4.7, 5.7, 6.6, 0.5, 0.55, 'metal', 0x444444);
  cuad([4.4, 6.5, 0.4], [4.95, 6.4, 0.4], [5.05, 6.9, 0.7], [4.5, 7.0, 0.7], 'metal', 0x4a4a4a);

  // ---------- MAIN FACADE, UPPER WINDOWS ----------
  ventana('frente', 0.5, 2.72, 3.85, 5.15, 0, {vidrio: G, marco: FR, nx: 3, ny: 1});
  barras('frente', 0.55, 2.68, 3.9, 5.1, -0.05, 0.19, FR);
  pano('frente', 0.5, 2.72, 4.83, 4.88, -0.055, 'metal', FR);
  caja(L - 0.05, 2.8, 3.72, 3.82, -0.08, 0.05, 'liso', W);

  ventana('frente', 4.2, 7.65, 3.75, 5.4, 0, {vidrio: G, marco: FR, nx: 4, ny: 1});
  barras('frente', 4.25, 7.6, 3.8, 5.35, -0.05, 0.21, FR);
  ventana('izq', 0.2, 1.5, 3.75, 5.4, 4.1, {vidrio: G, marco: FR, nx: 2, ny: 1});
  caja(4.05, M, 3.62, 3.73, -0.07, 0.05, 'liso', W);

  ventana('frente', 8.0, 11.1, 3.75, 5.3, 0, {vidrio: GD, marco: FR, nx: 4, ny: 1});
  barras('frente', 8.05, 11.05, 3.8, 5.25, -0.05, 0.26, 0x8e9496);
  ventana('frente', 11.45, 14.2, 3.75, 5.3, 0, {vidrio: GD, marco: FR, nx: 3, ny: 1});
  barras('frente', 11.5, 14.15, 3.8, 5.25, -0.05, 0.26, 0x8e9496);
  // last window: narrow - wide - narrow panes
  ventana('frente', 15.2, 17.7, 3.7, 5.3, 0, {vidrio: GD, marco: FR});
  caja(15.63, 15.7, 3.75, 5.25, -0.06, 0.02, 'metal', FR);
  caja(17.2, 17.27, 3.75, 5.25, -0.06, 0.02, 'metal', FR);

  // slab lines
  caja(L, M, 2.56, 2.66, -0.04, 0.2, 'liso', GREY);
  caja(M, R, 2.56, 2.64, -0.04, 0.2, 'liso', GREY);
  aviso('frente', 0.5, 1.05, 2.78, 3.05, -0.03, 'CALLE', {fondo: 0x1d5a45, tinta: 0xffffff});

  // ---------- MAIN FACADE, GROUND FLOOR ----------
  caja(1.0, 4.3, 0, 0.16, 0.45, 1.2, 'concreto', 0x9b968c);
  // white grille door
  ventana('frente', 1.6, 2.7, 0.16, 2.5, 1.2, {vidrio: GD, marco: 0xf0f0f0, nx: 2, ny: 1});
  for (let i = 0; i < 9; i++) pano('frente', 1.65, 2.65, 0.35 + i * 0.25, 0.39 + i * 0.25, 1.14, 'metal', 0xf0f0f0);
  barras('frente', 1.65, 2.65, 0.2, 2.45, 1.145, 0.18, 0xf0f0f0);
  // decorative stones set in the beige wall
  const piedras = [[2.95, 1.9], [3.65, 2.1], [3.3, 1.1], [3.95, 1.35], [3.0, 0.5], [3.8, 0.6]];
  for (const [x, y] of piedras) cuad([x, y, 1.17], [x + 0.2, y - 0.07, 1.17], [x + 0.27, y + 0.13, 1.17], [x + 0.08, y + 0.2, 1.17], 'concreto', 0x6f6252);

  caja(4.3, 8.5, 0, 1.05, 0.55, 1.2, 'concreto', BE);
  caja(4.25, 8.55, 1.05, 1.12, 0.5, 1.2, 'concreto', 0xc5bda9);
  for (let i = 0; i < 4; i++){
    const x = 4.7 + i * 0.95, y = 0.4 + (i % 2) * 0.25;
    cuad([x, y, 0.53], [x + 0.2, y - 0.05, 0.53], [x + 0.24, y + 0.14, 0.53], [x + 0.05, y + 0.18, 0.53], 'concreto', 0x6f6252);
  }
  ventana('frente', 4.35, 7.65, 1.15, 2.48, 1.2, {vidrio: GD, marco: FR, nx: 4, ny: 1});
  barras('frente', 4.4, 7.6, 1.2, 2.43, 1.15, 0.17, FR);
  pano('frente', 4.4, 7.6, 2.08, 2.11, 1.15, 'metal', FR);

  ventana('frente', 8.6, 11.0, 0.9, 2.48, 1.0, {vidrio: GD, marco: FR, nx: 4, ny: 1});
  barras('frente', 8.65, 10.95, 0.95, 2.43, 0.95, 0.19, FR);
  ventana('frente', 11.4, 14.3, 0.1, 2.48, 1.0, {vidrio: GD, marco: FR, nx: 4, ny: 2});
  // garage door with transom lights
  pano('frente', 14.8, 18.6, 0.05, 2.5, 0.97, 'liso', 0xf0f1f1);
  ventana('frente', 14.95, 16.6, 1.98, 2.36, 0.96, {vidrio: GD, marco: 0xf0f1f1, nx: 4, ny: 2, grosor: 0.05});
  ventana('frente', 16.8, 18.45, 1.98, 2.36, 0.96, {vidrio: GD, marco: 0xf0f1f1, nx: 4, ny: 2, grosor: 0.05});
  for (let i = 0; i <= 8; i++){
    const x = 14.85 + i * 0.46;
    pano('frente', x, x + 0.025, 0.08, 1.9, 0.955, 'liso', 0xb9bcbd);
  }
  caja(14.5, 18.95, 2.6, 2.67, -0.55, 0.05, 'metal', 0xb8babb);

  // ---------- LEFT SIDE ----------
  ventana('izq', 0.12, 5.0, 3.8, 5.2, L, {vidrio: 0x87939a, marco: FR, nx: 7, ny: 1});
  caja(L - 0.08, L + 0.05, 3.68, 3.79, 0, 5.15, 'liso', W);
  caja(L - 0.2, L + 0.02, 4.75, 5.15, 5.55, 5.75, 'metal', 0x33373a);
  ventana('izq', 6.4, 7.5, 4.5, 5.15, L, {vidrio: GD, marco: FR, nx: 2, ny: 1});
  pano('izq', 6.2, 7.7, 2.95, 3.6, L - 0.02, 'concreto', ST);
  pano('izq', 7.75, 8.5, 3.0, 5.15, L - 0.02, 'concreto', ST);
  pano('izq', 8.5, 10.2, 2.95, 3.6, L - 0.02, 'concreto', ST);
  ventana('izq', 8.55, 13.45, 3.72, 5.1, L, {vidrio: 0x6b777d, marco: FR, nx: 8, ny: 1});
  barras('izq', 8.6, 13.4, 3.77, 5.05, L - 0.05, 0.2, FR);
  aviso('izq', 10.5, 12.3, 2.78, 3.6, L - 0.04, 'BiomediZIN', {fondo: 0x4b3f8c, tinta: 0xffffff});
  caja(L - 0.3, L + 0.1, 2.58, 2.68, 6.2, B, 'concreto', 0xbfc0bd);

  // ground floor under the overhang
  caja(0.9, 1.2, 0, 0.95, 1.2, 6.4, 'concreto', BE);
  ventana('izq', 1.4, 6.3, 1.0, 2.48, 1.2, {vidrio: GD, marco: FR, nx: 6, ny: 1});
  barras('izq', 1.45, 6.25, 1.05, 2.43, 1.15, 0.2, FR);
  for (let i = 0; i < 4; i++){
    const z = 1.8 + i * 1.15, y = 0.35 + (i % 2) * 0.2;
    cuad([0.88, y, z], [0.88, y - 0.05, z + 0.2], [0.88, y + 0.14, z + 0.24], [0.88, y + 0.18, z + 0.05], 'concreto', 0x6f6252);
  }
  pano('izq', 6.6, 7.9, 0, 2.5, 1.18, 'liso', W);
  const Q = L + 0.1;
  pano('izq', 8.1, 10.0, 0.05, 1.8, Q - 0.02, 'liso', 0xe9ebec);
  ventana('izq', 8.1, 10.0, 1.88, 2.45, Q, {vidrio: GD, marco: FR, nx: 3, ny: 1});
  ventana('izq', 10.25, 11.25, 0.1, 2.45, Q, {vidrio: GD, marco: 0xf0f0f0, nx: 2, ny: 3});
  barras('izq', 10.3, 11.2, 0.15, 2.4, Q - 0.05, 0.16, 0xf0f0f0);
  ventana('izq', 11.5, 13.5, 1.0, 2.45, Q, {vidrio: GD, marco: FR, nx: 3, ny: 1});
  barras('izq', 11.55, 13.45, 1.05, 2.4, Q - 0.05, 0.18, FR);

  // ---------- BACK (inferred) ----------
  for (const [a, b] of [[1.4, 3.6], [4.6, 6.8], [9.0, 11.2], [12.4, 14.6], [15.8, 18.0]]){
    ventana('fondo', a, b, 3.5, 4.5, B, {vidrio: G, marco: FR, nx: 3, ny: 1});
    ventana('fondo', a, b, 1.0, 2.2, B, {vidrio: GD, marco: FR, nx: 3, ny: 1});
  }

  // ---------- RIGHT SIDE: blank stucco party wall ----------
  pano('der', 0.35, 4.5, 0, 6.0, R - 0.001, 'concreto', S);
}
