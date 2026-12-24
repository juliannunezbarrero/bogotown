export const medidas = { ancho: 8.9, fondo: 18.1, alto: 7.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.9, D = 18.1;
  const NAVY = 0x2b3345, BRICK = 0xa27c62, BRICK2 = 0x86604a, WHITE = 0xe9e9e4;
  const DARK = 0x1d1f24, BLUE = 0x2f6f9f, GREY = 0x8d8c88, ROOF = 0x77716a, WOOD = 0x4d3a2e;
  const curve = x => 6.55 + 0.7 * (1 - Math.pow((x - W / 2) / (W / 2), 2));

  // ---------- Massing ----------
  caja(0, W, 0, 3.6, 1.2, D, 'concreto', GREY);
  caja(0, W, 3.6, 6.2, 0, D, 'concreto', GREY);
  caja(0, 0.25, 0, 3.6, 0, 1.2, 'liso', DARK);
  caja(W - 0.25, W, 0, 3.6, 0, 1.2, 'liso', NAVY);
  caja(3.98, 4.28, 0, 3.6, 0, 1.2, 'liso', NAVY);

  // Brick upper storey
  caja(0, W, 3.6, 6.12, -0.06, 0, 'ladrillo', BRICK);
  caja(0, W, 3.88, 4.2, -0.12, -0.06, 'liso', DARK);

  // ---------- Curved parapet and vaulted roof ----------
  const N = 20, zf = -0.12, zb = 0.25, drop = 0.35;
  for (let i = 0; i < N; i++) {
    const a = W * i / N, b = W * (i + 1) / N;
    const ya = curve(a), yb = curve(b);
    cuad([a, 6.08, zf], [b, 6.08, zf], [b, yb, zf], [a, ya, zf], 'liso', NAVY);
    cuad([a, 6.1, zb], [b, 6.1, zb], [b, yb, zb], [a, ya, zb], 'concreto', GREY);
    // clay coping
    cuad([a, ya, zf - 0.06], [b, yb, zf - 0.06], [b, yb + 0.08, zf - 0.06], [a, ya + 0.08, zf - 0.06], 'ladrillo', BRICK2);
    cuad([a, ya + 0.08, zf - 0.06], [b, yb + 0.08, zf - 0.06], [b, yb + 0.08, zb], [a, ya + 0.08, zb], 'ladrillo', BRICK2);
    cuad([a, ya, zf - 0.06], [b, yb, zf - 0.06], [b, yb, zf], [a, ya, zf], 'ladrillo', BRICK2);
    cuad([a, ya, zb], [b, yb, zb], [b, yb + 0.08, zb], [a, ya + 0.08, zb], 'ladrillo', BRICK2);
    // roof and rear gable
    cuad([a, ya - drop, zb], [b, yb - drop, zb], [b, yb - drop, D], [a, ya - drop, D], 'metal', ROOF);
    cuad([a, 6.15, D], [b, 6.15, D], [b, yb - drop, D], [a, ya - drop, D], 'concreto', GREY);
  }
  // parapet ends and underside
  for (const x of [0, W]) {
    cuad([x, 6.08, zf], [x, 6.08, zb], [x, 6.63, zb], [x, 6.63, zf], 'liso', NAVY);
  }
  cuad([0, 6.08, zf], [W, 6.08, zf], [W, 6.08, 0], [0, 6.08, 0], 'liso', NAVY);

  // ---------- "yumi yumi" sign with its swoosh ----------
  aviso('frente', 2.95, 5.75, 6.42, 7.06, -0.15, 'yumi yumi', {fondo: NAVY, tinta: 0xffffff});
  const S = 10, sx0 = 3.15, sx1 = 5.95;
  const sw = t => 6.24 + 0.32 * t * t;
  for (let i = 0; i < S; i++) {
    const t0 = i / S, t1 = (i + 1) / S;
    const xa = sx0 + (sx1 - sx0) * t0, xb = sx0 + (sx1 - sx0) * t1;
    const ha = 0.015 + 0.06 * Math.sin(Math.PI * t0), hb = 0.015 + 0.06 * Math.sin(Math.PI * t1);
    cuad([xa, sw(t0), -0.16], [xb, sw(t1), -0.16], [xb, sw(t1) + hb, -0.16], [xa, sw(t0) + ha, -0.16], 'liso', WHITE);
  }

  // ---------- Six white multi-pane windows, 3 + 3 ----------
  const wins = [[0.41, 1.2], [1.64, 2.43], [2.91, 3.7], [5.25, 6.02], [6.48, 7.26], [7.68, 8.46]];
  for (const [a, b] of wins) {
    ventana('frente', a, b, 4.6, 5.93, -0.06, {vidrio: 0x59656d, marco: WHITE, grosor: 0.07, saliente: 0.06, nx: 3, ny: 4});
    caja(a - 0.06, b + 0.06, 4.5, 4.6, -0.16, -0.06, 'ladrillo', BRICK2);
    caja(a - 0.06, b + 0.06, 5.95, 6.08, -0.1, -0.06, 'ladrillo', BRICK2);
  }
  // Vertical ornament between both window groups
  caja(4.16, 4.52, 4.55, 5.95, -0.1, -0.06, 'liso', 0x6b5140);
  for (let i = 0; i < 4; i++) {
    const y = 4.62 + i * 0.33;
    caja(4.2, 4.48, y, y + 0.07, -0.15, -0.1, 'liso', DARK);
    caja(4.2, 4.27, y + 0.07, y + 0.25, -0.15, -0.1, 'liso', DARK);
    caja(4.41, 4.48, y + 0.07, y + 0.25, -0.15, -0.1, 'liso', DARK);
  }

  // ---------- Ground floor, recessed under the upper storey ----------
  pano('frente', 0.25, 3.98, 0, 3.6, 1.18, 'liso', DARK);
  pano('frente', 4.28, W - 0.25, 0, 3.6, 1.18, 'liso', NAVY);
  ventana('frente', 0.4, 1.5, 0.5, 2.8, 1.17, {vidrio: 0x2c343a, marco: 0x111214, nx: 2, ny: 2});
  ventana('frente', 1.6, 2.6, 0.03, 2.8, 1.17, {vidrio: 0x2c343a, marco: 0x111214, nx: 2, ny: 1});
  ventana('frente', 2.7, 3.85, 0.5, 2.8, 1.17, {vidrio: 0x2c343a, marco: 0x111214, nx: 2, ny: 2});
  // Roller shutter and doorway
  caja(4.42, 5.65, 0, 2.9, 1.1, 1.18, 'metal', 0x989b9b);
  for (let i = 1; i < 12; i++) {
    caja(4.42, 5.65, i * 0.24, i * 0.24 + 0.03, 1.07, 1.1, 'metal', 0x6d7173);
  }
  ventana('frente', 5.8, 7.0, 0.03, 2.8, 1.17, {vidrio: 0x2a3138, marco: 0x15181d, nx: 2, ny: 1});
  ventana('frente', 7.1, 8.5, 0.7, 2.8, 1.17, {vidrio: 0x2a3138, marco: 0x15181d, nx: 3, ny: 2});

  // ---------- Awnings ----------
  const toldo = (x0, x1, yTop, yMid, yBot, z, col) => {
    inclinado(x0, x1, yMid, z, yTop, -0.05, 'liso', col);
    cuad([x0, yMid - 0.03, z], [x1, yMid - 0.03, z], [x1, yTop - 0.03, -0.05], [x0, yTop - 0.03, -0.05], 'liso', col);
    cuad([x0, yBot, z], [x1, yBot, z], [x1, yMid, z], [x0, yMid, z], 'liso', col);
    for (const x of [x0, x1]) {
      cuad([x, yBot, z], [x, yMid, z], [x, yTop, -0.05], [x, yMid - 0.1, -0.05], 'liso', col);
    }
  };
  toldo(0, 4.05, 3.9, 3.5, 3.2, -1.2, 0x23242d);
  toldo(4.08, W, 3.95, 3.58, 3.08, -1.25, BLUE);
  // Lettering
  aviso('frente', 1.35, 2.05, 3.25, 3.45, -1.22, 'YUMI', {fondo: 0x23242d, tinta: 0xdedede});
  aviso('frente', 2.8, 3.5, 3.25, 3.45, -1.22, 'YUMI', {fondo: 0x23242d, tinta: 0xdedede});
  aviso('frente', 4.2, 5.05, 3.17, 3.5, -1.27, 'Corona', {fondo: BLUE, tinta: 0xf3e9b8});
  aviso('frente', 5.4, 7.5, 3.25, 3.57, -1.27, 'RENATA', {fondo: BLUE, tinta: 0xffffff});
  aviso('frente', 5.4, 7.5, 3.1, 3.24, -1.27, 'TACOS - CERVEZA - LICORES', {fondo: BLUE, tinta: 0xffffff});
  aviso('frente', 7.9, 8.78, 3.17, 3.5, -1.27, 'Corona', {fondo: BLUE, tinta: 0xf3e9b8});
  // Pennants
  const NP = 16, pw = (W - 4.08) / NP;
  for (let i = 0; i < NP; i++) {
    const a = 4.08 + i * pw, m = a + pw / 2;
    cuad([a + 0.02, 3.09, -1.25], [a + pw - 0.02, 3.09, -1.25], [m + 0.01, 2.86, -1.25], [m - 0.01, 2.86, -1.25],
      'liso', i % 2 ? 0x3d78ad : WHITE);
  }
  // Awning posts
  for (const x of [0.03, 4.08, W - 0.09]) {
    caja(x, x + 0.06, 0, 3.4, -1.18, -1.12, 'metal', DARK);
  }

  // ---------- Terrace enclosures ----------
  // Wooden fence on the left half
  for (let i = 0; i < 6; i++) {
    caja(0.09, 3.6, 0.06 + i * 0.16, 0.18 + i * 0.16, -1.17, -1.12, 'liso', WOOD);
  }
  for (const x of [0.09, 1.23, 2.38, 3.52]) {
    caja(x, x + 0.08, 0, 1.12, -1.2, -1.1, 'liso', 0x3a2b22);
  }
  // Black railing and RENATA board on the right half
  baranda('frente', 5.55, W - 0.05, 0, -1.15, {alto: 1.25, color: 0x17181b, cada: 0.16});
  caja(5.5, 5.58, 0, 1.7, -1.2, -1.12, 'metal', 0x17181b);
  caja(W - 0.13, W - 0.05, 0, 1.7, -1.2, -1.12, 'metal', 0x17181b);
  caja(5.5, W - 0.05, 1.64, 1.7, -1.2, -1.12, 'metal', 0x17181b);
  caja(6.55, 8.65, 0.5, 1.66, -1.24, -1.16, 'liso', 0x26364a);
  aviso('frente', 6.6, 8.6, 0.88, 1.6, -1.26, 'RENATA', {fondo: 0x26364a, tinta: 0xffffff});
  aviso('frente', 6.6, 8.6, 0.56, 0.86, -1.26, 'TACOS - CERVEZA - LICORES', {fondo: 0x26364a, tinta: 0xffffff});

  // ---------- Party walls and rear ----------
  for (let i = 1; i < 4; i++) {
    const z = D * i / 4;
    pano('izq', z - 0.12, z + 0.12, 0, 6.2, -0.01, 'concreto', 0x7d7c78);
    pano('der', z - 0.12, z + 0.12, 0, 6.2, W + 0.01, 'concreto', 0x7d7c78);
  }
  for (const a of [0.9, 3.75, 6.6]) {
    ventana('fondo', a, a + 1.4, 4.4, 5.6, D, {vidrio: 0x59656d, marco: WHITE, saliente: 0.03, nx: 2, ny: 2});
  }
  ventana('fondo', 0.9, 2.3, 1.1, 2.5, D, {vidrio: 0x59656d, marco: WHITE, saliente: 0.03, nx: 2, ny: 2});
  pano('fondo', 4.0, 5.0, 0, 2.2, D + 0.01, 'metal', 0x50555a);

  // ---------- Rooftop equipment ----------
  caja(7.3, 8.1, 6.2, 7.0, 3.0, 3.9, 'metal', 0x9a9d9e);
  caja(7.55, 7.85, 6.2, 7.2, 6.5, 6.8, 'metal', 0xb3b6b7);
  caja(1.0, 2.0, 6.2, 7.05, 11.0, 12.2, 'metal', 0x8e9192);
}
