export const medidas = { ancho: 7.6, fondo: 18.7, alto: 13.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0.1, R = 7.4, ZB = 13, ZF = 18.6;
  const BR = 0xb9805f, BR2 = 0xa8714f, PUR = 0x786a6c, RED = 0x8a4540, RED2 = 0x743632;
  const CON = 0x8d857a, DARK = 0x17171a, STEEL = 0x3b3e42, FR = 0x35332f, GL = 0x59646b, CREAM = 0xc9bd93;

  // diamond security grille on a street-facing plane
  const rombos = (a0, a1, y0, y1, z, paso, col) => {
    const t = 0.025, w = a1 - a0 - t, h = y1 - y0, k = 1.5;
    for (let c = -h / k + paso / 2; c < w; c += paso) {
      const u0 = Math.max(0, -c * k), u1 = Math.min(h, (w - c) * k);
      if (u1 - u0 < 0.05) continue;
      const xa = c + u0 / k, xb = c + u1 / k;
      cuad([a0 + xa, y0 + u0, z], [a0 + xa + t, y0 + u0, z], [a0 + xb + t, y0 + u1, z], [a0 + xb, y0 + u1, z], 'metal', col);
      cuad([a1 - xa, y0 + u0, z], [a1 - xa - t, y0 + u0, z], [a1 - xb - t, y0 + u1, z], [a1 - xb, y0 + u1, z], 'metal', col);
    }
  };

  // ---------- GROUND FLOOR (projects in front of the upper floors) ----------
  caja(L, R, 0, 3.0, 0.9, ZF, 'liso', RED2);
  caja(L, 6.0, 0, 2.95, 0, 0.9, 'liso', RED);
  caja(7.22, R, 0, 2.95, 0, 0.9, 'liso', RED);
  caja(6.0, 7.22, 2.85, 2.95, 0, 0.9, 'liso', RED);
  // recessed workshop entrance
  pano('frente', 6.0, 7.22, 0, 2.85, 0.88, 'liso', DARK);
  caja(6.0, 7.22, 0, 0.06, 0, 0.9, 'concreto', 0x8f8662);
  caja(6.0, 7.22, 2.1, 2.18, 0.0, 0.08, 'metal', STEEL);
  caja(6.0, 6.06, 0, 2.85, -0.03, 0.06, 'metal', STEEL);
  caja(7.16, 7.22, 0, 2.85, -0.03, 0.06, 'metal', STEEL);
  pano('frente', 6.06, 7.16, 2.18, 2.85, 0.05, 'vidrio', 0x252a2e);
  rombos(6.06, 7.16, 2.18, 2.85, 0.02, 0.2, 0xb0b0a8);
  // open steel leaf
  const hx = 6.0, hz = -0.02, ex = 4.95, ez = -0.42;
  cuad([hx, 0.08, hz], [ex, 0.08, ez], [ex, 2.12, ez], [hx, 2.12, hz], 'metal', 0x4a4d52);
  for (let i = 0; i < 9; i++) {
    const f = 0.05 + i * 0.105, g = f + 0.025;
    const px = f => hx + (ex - hx) * f, pz = f => hz + (ez - hz) * f - 0.015;
    cuad([px(f), 0.14, pz(f)], [px(g), 0.14, pz(g)], [px(g), 2.06, pz(g)], [px(f), 2.06, pz(f)], 'metal', 0x2d3034);
  }
  // large lattice window beside the entrance
  ventana('frente', 4.25, 5.98, 1.15, 2.85, 0, {vidrio: 0x71828c, marco: 0x4b5055, grosor: 0.05, nx: 2, ny: 1});
  rombos(4.3, 5.93, 1.2, 2.8, -0.075, 0.24, 0xa9adab);
  // residential door
  caja(2.6, 3.5, 0.45, 2.5, -0.04, 0.02, 'metal', 0x24282c);
  for (let i = 0; i < 6; i++) caja(2.68 + i * 0.13, 2.72 + i * 0.13, 0.55, 1.7, -0.06, -0.03, 'metal', 0x3c4247);
  ventana('frente', 2.68, 3.42, 1.8, 2.42, -0.04, {vidrio: 0x3f4a50, marco: 0x24282c, grosor: 0.04, saliente: 0.03, nx: 4, ny: 2});
  // left window with grille
  ventana('frente', 0.45, 2.15, 1.35, 2.5, 0, {vidrio: GL, marco: FR, grosor: 0.05, nx: 3});
  rombos(0.5, 2.1, 1.4, 2.45, -0.075, 0.22, 0xa39d92);
  // bench plinth and step
  caja(L, 4.85, 0, 0.45, -0.6, 0.02, 'concreto', 0x8c5a52);
  caja(2.65, 3.6, 0, 0.23, -1.0, -0.58, 'concreto', 0x85605a);

  // corrugated lean-to roof
  const n = 50, x0 = 0.02, dx = 7.5 / n;
  for (let i = 0; i < n; i++) {
    const a = x0 + i * dx, b = a + dx, m = a + dx / 2, za = -0.35, zb = 1.6;
    cuad([a, 2.95, za], [m, 3.02, za], [m, 3.3, zb], [a, 3.23, zb], 'metal', 0x8b8578);
    cuad([m, 3.02, za], [b, 2.95, za], [b, 3.23, zb], [m, 3.3, zb], 'metal', 0x6f6a60);
  }
  caja(L, R, 2.88, 2.96, -0.12, 0.02, 'liso', 0x4d4038);
  // triangular closures below the lean-to
  for (const x of [L, R]) cuad([x, 2.94, 0], [x, 2.94, 1.6], [x, 3.22, 1.6], [x, 2.98, 0], 'metal', 0xb5b1a8);

  // ---------- SECOND FLOOR ----------
  caja(L, R, 3.0, 5.5, 1.6, ZF, 'liso', RED2);
  caja(L, R, 3.0, 5.5, 1.55, 1.62, 'ladrillo', PUR);
  pano('izq', 1.6, ZF, 3.0, 5.5, L - 0.01, 'ladrillo', 0x8f7568);
  for (const [a, b] of [[0.7, 2.95], [4.15, 6.5]]) {
    const w = b - a;
    ventana('frente', a, b, 3.75, 4.95, 1.55, {vidrio: GL, marco: FR, grosor: 0.06});
    for (const f of [0.38, 0.62]) caja(a + w * f - 0.025, a + w * f + 0.025, 3.8, 4.9, 1.49, 1.56, 'metal', FR);
    for (let j = 1; j < 4; j++) caja(a + w * 0.38, a + w * 0.62, 3.75 + j * 0.3 - 0.015, 3.75 + j * 0.3 + 0.015, 1.5, 1.56, 'metal', FR);
    caja(a - 0.06, b + 0.06, 3.67, 3.75, 1.47, 1.56, 'concreto', 0x6c6464);
  }

  // ---------- THIRD FLOOR ----------
  caja(L, R, 5.5, 8.1, 1.45, ZF, 'ladrillo', BR);
  caja(L - 0.03, R + 0.03, 5.45, 6.0, 1.42, 6.5, 'liso', 0x91483f);
  caja(0.75, 2.3, 5.72, 5.93, 1.41, 1.43, 'concreto', 0xb39b7c); // flaked paint
  ventana('frente', 1.0, 2.35, 6.4, 7.55, 1.45, {vidrio: 0x8b9396, marco: FR, grosor: 0.06, nx: 3});
  ventana('frente', 4.45, 6.15, 6.4, 7.65, 1.45, {vidrio: 0x8b9396, marco: FR, grosor: 0.06, nx: 3});
  caja(0.95, 2.4, 6.32, 6.4, 1.38, 1.46, 'concreto', CON);
  caja(4.4, 6.2, 6.32, 6.4, 1.38, 1.46, 'concreto', CON);
  // exposed hollow-brick gaps
  for (let j = 0; j < 6; j++) {
    caja(3.2, 3.32, 6.3 + j * 0.26, 6.42 + j * 0.26, 1.435, 1.46, 'liso', 0x5e3c2c);
    if (j % 2 === 0) caja(0.45, 0.55, 6.25 + j * 0.24, 6.36 + j * 0.24, 1.435, 1.46, 'liso', 0x5e3c2c);
    if (j % 2 === 1) caja(4.15, 4.25, 6.2 + j * 0.24, 6.32 + j * 0.24, 1.435, 1.46, 'liso', 0x5e3c2c);
  }

  // ---------- FOURTH FLOOR (open gallery at the right front corner) ----------
  caja(L - 0.05, R + 0.05, 8.0, 8.25, 1.35, ZB, 'concreto', CON);
  const X4 = 3.1, ZG = 6.0;
  caja(L, X4, 8.25, 10.35, 1.45, ZB, 'ladrillo', BR);
  caja(X4, R, 8.25, 10.35, ZG, ZB, 'ladrillo', BR2);
  caja(X4, R, 8.25, 9.25, 1.45, 1.6, 'ladrillo', BR);
  caja(R - 0.15, R, 8.25, 9.25, 1.6, ZG, 'ladrillo', BR);
  caja(X4, R + 0.03, 9.25, 9.32, 1.42, 1.63, 'concreto', CON);
  caja(R - 0.18, R + 0.03, 9.25, 9.32, 1.63, ZG, 'concreto', CON);
  // gallery interior walls
  pano('frente', X4, R, 8.25, 10.35, ZG - 0.02, 'liso', 0x4d413a);
  pano('der', 1.6, ZG, 8.25, 10.35, X4 + 0.02, 'liso', 0x66534a);
  // columns
  caja(X4 - 0.12, X4 + 0.12, 8.25, 10.35, 1.41, 1.65, 'concreto', CON);
  caja(R - 0.2, R + 0.01, 8.25, 10.35, 1.44, 1.65, 'concreto', CON);
  caja(4.5, 4.56, 9.3, 10.35, 1.5, 1.56, 'metal', STEEL);
  caja(5.9, 5.96, 9.3, 10.35, 1.5, 1.56, 'metal', STEEL);
  for (const z of [2.9, 4.4]) caja(R - 0.12, R - 0.02, 9.3, 10.35, z, z + 0.1, 'concreto', 0xa09582);
  ventana('frente', 1.0, 2.35, 8.95, 10.2, 1.45, {vidrio: 0x7f888b, marco: FR, grosor: 0.06, nx: 3});
  caja(0.95, 2.4, 8.87, 8.95, 1.38, 1.46, 'concreto', CON);

  // ---------- ROOF TERRACE ----------
  caja(L, R, 10.33, 10.52, 1.43, ZB, 'concreto', CON);
  const PT = 11.4;
  caja(L, R, 10.52, PT, 1.45, 1.6, 'ladrillo', BR);
  caja(L, L + 0.15, 10.52, PT, 1.6, ZB, 'ladrillo', BR);
  caja(R - 0.15, R, 10.52, PT, 1.6, ZB, 'ladrillo', BR);
  caja(L + 0.15, R - 0.15, 10.52, PT, ZB - 0.15, ZB, 'ladrillo', BR2);
  caja(L + 0.02, L + 0.24, 10.52, PT, 1.42, 1.62, 'concreto', CON);
  caja(X4 - 0.1, X4 + 0.1, 10.52, PT - 0.2, 1.42, 1.5, 'concreto', CON);

  // metal canopy, rising gently to the back
  const zr0 = 1.0, zr1 = 13.1, yr = z => 12.5 + (z - zr0) * 0.055;
  cuad([0.02, yr(zr0), zr0], [7.58, yr(zr0), zr0], [7.58, yr(zr1), zr1], [0.02, yr(zr1), zr1], 'metal', 0x77736e);
  for (let i = 0; i <= 25; i++) {
    const x = 0.04 + i * 0.3;
    inclinado(x, x + 0.05, yr(zr0) + 0.03, zr0, yr(zr1) + 0.03, zr1, 'metal', 0x8e8a84);
  }
  for (const x of [0.02, 7.58])
    cuad([x, yr(zr0) - 0.12, zr0], [x, yr(zr1) - 0.12, zr1], [x, yr(zr1) + 0.05, zr1], [x, yr(zr0) + 0.05, zr0], 'metal', 0x7b3d38);
  caja(0, 7.6, 12.38, 12.54, 0.9, 1.04, 'metal', 0xaaa9a4); // gutter
  for (const z of [1.5, 4.3, 7.1, 9.9, 12.85]) {
    const y = yr(z);
    caja(0.05, 7.55, y - 0.12, y - 0.01, z, z + 0.07, 'metal', STEEL);
    for (const x of [0.14, 7.28]) caja(x, x + 0.08, PT - 0.05, y - 0.08, z, z + 0.08, 'metal', STEEL);
  }
  for (const x of [2.5, 4.9]) {
    caja(x, x + 0.08, PT - 0.05, yr(1.5) - 0.08, 1.5, 1.58, 'metal', STEEL);
    caja(x, x + 0.08, PT - 0.05, yr(12.85) - 0.08, 12.85, 12.93, 'metal', STEEL);
  }
  for (const x of [1.3, 2.5, 3.7, 4.9, 6.1])
    cuad([x, yr(zr0) - 0.1, zr0], [x, yr(zr1) - 0.1, zr1], [x, yr(zr1), zr1], [x, yr(zr0), zr0], 'metal', STEEL);

  // cream downpipe at the right corner
  caja(7.12, 7.23, 5.5, 12.4, 1.32, 1.43, 'liso', CREAM);
  caja(7.12, 7.23, 12.3, 12.41, 1.0, 1.43, 'liso', CREAM);
  caja(7.12, 7.23, 5.42, 5.53, 1.32, 1.56, 'liso', CREAM);
  caja(7.12, 7.23, 3.2, 5.5, 1.45, 1.56, 'liso', CREAM);

  // ---------- RIGHT SIDE (stepped alley) ----------
  ventana('der', 3.2, 4.4, 1.35, 2.3, R, {vidrio: 0x454b4d, marco: 0x8c7c6c, grosor: 0.05, nx: 4, ny: 4});
  ventana('der', 2.7, 4.1, 3.75, 5.05, R, {vidrio: 0x4d5659, marco: FR, nx: 2});
  ventana('der', 2.6, 4.2, 6.35, 7.6, R, {vidrio: 0x647078, marco: FR, nx: 3});
  ventana('der', 7.5, 8.9, 6.35, 7.6, R, {vidrio: 0x647078, marco: FR, nx: 2});
  ventana('der', 7.5, 8.9, 9.0, 10.15, R, {vidrio: 0x647078, marco: FR, nx: 2});
  aviso('der', 1.75, 2.35, 3.95, 4.25, R + 0.03, 'AK 7', {fondo: 0x1e6650, tinta: 0xe8efe8});
  aviso('der', 1.75, 2.35, 3.6, 3.9, R + 0.03, 'CL 192A', {fondo: 0x1e6650, tinta: 0xe8efe8});

  // ---------- LEFT SIDE: raw party wall with exposed concrete frame ----------
  for (const z of [1.62, 5.4, 9.2, 12.7]) {
    caja(L - 0.04, L + 0.02, 5.5, 8.0, z, z + 0.25, 'concreto', CON);
    caja(L - 0.04, L + 0.02, 8.25, 10.4, z, z + 0.25, 'concreto', CON);
  }
  caja(L - 0.04, L + 0.02, 10.3, 10.5, 1.45, ZB, 'concreto', CON);

  // ---------- BACK (inferred): lower three-storey rear volume ----------
  caja(L, R, 8.1, 8.2, ZB, ZF, 'concreto', 0x807a70);
  caja(L, R, 8.2, 8.9, ZF - 0.15, ZF, 'ladrillo', BR2);
  caja(L, L + 0.15, 8.2, 8.9, ZB, ZF - 0.15, 'ladrillo', BR2);
  caja(R - 0.15, R, 8.2, 8.9, ZB, ZF - 0.15, 'ladrillo', BR2);
  caja(L, R, 5.4, 5.6, ZF - 0.02, ZF + 0.04, 'concreto', CON);
  for (const y of [3.8, 6.4]) {
    ventana('fondo', 1.1, 2.5, y, y + 1.15, ZF, {vidrio: GL, marco: FR, nx: 2});
    ventana('fondo', 4.8, 6.2, y, y + 1.15, ZF, {vidrio: GL, marco: FR, nx: 2});
  }
  ventana('fondo', 1.1, 2.5, 9.0, 10.1, ZB, {vidrio: GL, marco: FR, nx: 2});
  caja(4.8, 5.7, 8.2, 10.2, ZB - 0.02, ZB + 0.05, 'metal', 0x44484b);
}
