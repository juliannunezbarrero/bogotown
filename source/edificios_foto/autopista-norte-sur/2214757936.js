export const medidas = { ancho: 10.2, fondo: 32.4, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.2, F = 32.4;
  const BLANCO = 0xe4e5e6, BLANCO2 = 0xd6d8d9, ROJO = 0x9c2229, ROJO_D1 = 0xd3202c;
  const GRIS = 0x8f9294, OSCURO = 0x24282b, ALU = 0xb9bdc0, VID = 0x4a5a64;
  const LADO = 0xb5b0a7, AMARILLO = 0xf2b51d;
  const R = 0.6; // shopfront recess

  // ---------- main volumes ----------
  caja(0, W, 0, 5.5, R, F, 'concreto', LADO);
  caja(0.75, 9.4, 3.2, 4.8, 0, R, 'liso', BLANCO);        // white upper wall
  caja(4.2, 5.75, 0, 3.2, 0, R, 'liso', BLANCO);          // central pier
  caja(0, 0.75, 0, 4.8, -0.06, R, 'liso', ROJO);          // red side pilasters
  caja(9.4, W, 0, 4.8, -0.06, R, 'liso', ROJO);
  caja(0, W, 4.8, 5.5, -0.06, R, 'liso', ROJO);           // red band
  caja(0, W, 5.5, 6.62, 0.04, 0.34, 'liso', BLANCO);      // tall white parapet
  caja(0, W, 6.62, 6.7, 0, 0.38, 'liso', BLANCO2);        // coping
  pano('frente', 0.75, 4.2, 0, 3.2, R - 0.01, 'liso', OSCURO);
  pano('frente', 5.75, 9.4, 0, 3.2, R - 0.01, 'liso', OSCURO);

  // parapet panel joints
  for (const x of [2.55, 5.1, 7.65]) caja(x - 0.012, x + 0.012, 5.5, 6.62, 0.03, 0.06, 'liso', 0xc2c5c7);

  // ---------- shutter boxes, lintels, sills ----------
  for (const [a, b] of [[0.75, 4.2], [5.75, 9.4]]) {
    caja(a, b, 2.72, 3.2, 0.14, R, 'metal', 0xc9cbcc);
    caja(a, b, 2.92, 2.97, 0.11, 0.16, 'metal', GRIS);
    caja(a, b, 3.18, 3.26, -0.05, 0.05, 'liso', BLANCO2);
    caja(a, a + 0.07, 0, 2.72, 0.12, 0.28, 'metal', GRIS);
    caja(b - 0.07, b, 0, 2.72, 0.12, 0.28, 'metal', GRIS);
    caja(a, b, 0, 0.1, 0.1, R, 'concreto', 0x85837f);
  }

  // ---------- left shopfront ----------
  const g = R - 0.03;
  ventana('frente', 0.82, 1.3, 0.1, 2.68, g, {vidrio: 0x323d44, marco: ALU, grosor: 0.05});
  ventana('frente', 1.3, 2.3, 0.1, 2.68, g, {vidrio: 0x323d44, marco: ALU, grosor: 0.06, nx: 2});
  ventana('frente', 2.3, 3.24, 0.1, 2.68, g, {vidrio: VID, marco: ALU, grosor: 0.07});
  ventana('frente', 3.24, 4.13, 0.1, 2.68, g, {vidrio: VID, marco: ALU, grosor: 0.07});
  caja(1.74, 1.77, 0.95, 1.4, g - 0.1, g, 'metal', ALU);
  caja(1.83, 1.86, 0.95, 1.4, g - 0.1, g, 'metal', ALU);

  // ---------- right shopfront ----------
  ventana('frente', 5.82, 6.8, 0.1, 2.68, g, {vidrio: VID, marco: ALU, grosor: 0.08});
  ventana('frente', 6.8, 8.35, 0.1, 2.68, g, {vidrio: 0x283137, marco: ALU, grosor: 0.05, nx: 2});
  ventana('frente', 8.35, 9.33, 0.1, 2.68, g, {vidrio: VID, marco: ALU, grosor: 0.07});

  // ---------- posters on the glass ----------
  const cartel = (a, b, y0, y1, fondo, franja, txt) => {
    const z = g - 0.08;
    caja(a, b, y0, y1, z, g + 0.02, 'liso', fondo);
    const h = y1 - y0, m = (b - a) * 0.1;
    aviso('frente', a + m, b - m, y1 - h * 0.3, y1 - h * 0.07, z - 0.01, txt, {fondo: franja, tinta: 0xffffff});
    rejilla(a + m, b - m, y0 + h * 0.08, y0 + h * 0.62, 2, 2, (p, q, r, s, i, j) => {
      const c = (i + j) % 2 ? 0xe7e2d5 : franja;
      pano('frente', p + 0.02, q - 0.02, r + 0.02, s - 0.02, z - 0.01, 'liso', c);
    });
  };
  cartel(2.42, 3.12, 1.35, 2.5, 0xb9414a, ROJO_D1, 'AHORRA');
  cartel(3.35, 4.02, 1.25, 2.5, 0x9fb6c8, 0x3d6c96, 'D1');
  cartel(5.95, 6.67, 1.2, 2.45, 0xa9bfce, 0x3f6f98, 'D1');
  cartel(8.5, 9.18, 1.25, 2.45, 0xb9414a, ROJO_D1, 'AHORRA');

  // ---------- notices on the pier ----------
  aviso('frente', 4.33, 4.79, 1.78, 2.18, -0.015, 'D1', {fondo: ROJO_D1, tinta: 0xffffff});
  pano('frente', 4.33, 4.79, 1.3, 1.7, -0.015, 'liso', 0xc9c4bf);
  pano('frente', 4.38, 4.74, 1.36, 1.42, -0.025, 'liso', ROJO_D1);
  caja(4.86, 5.38, 1.65, 2.35, -0.03, 0.01, 'liso', 0xa9aca9);
  rejilla(4.89, 5.35, 1.68, 2.32, 3, 2, (a, b, c, d) =>
    pano('frente', a + 0.015, b - 0.015, c + 0.02, d - 0.02, -0.04, 'liso', 0xe9e9e4));

  // ---------- ventilation grille and small plate ----------
  caja(2.92, 3.62, 3.4, 3.96, -0.03, 0.01, 'metal', 0xc3c5c5);
  for (let i = 0; i < 7; i++) {
    const y = 3.45 + i * 0.07;
    pano('frente', 2.96, 3.58, y, y + 0.03, -0.04, 'liso', 0x8b8e8f);
  }
  caja(2.08, 2.3, 3.46, 3.56, -0.03, 0.01, 'liso', 0x55595b);

  // ---------- projecting D1 sign ----------
  const sx0 = 4.3, sx1 = 5.74, sy0 = 4.48, sy1 = 5.86, zs = -0.36;
  caja(sx0, sx1, sy0, sy1, zs, 0.06, 'liso', 0xe9e6e4);
  pano('frente', sx0 + 0.05, sx1 - 0.05, sy0 + 0.05, sy1 - 0.05, zs - 0.01, 'liso', ROJO_D1);
  // slanted white "D"
  const ext = [[0, 0], [0, 1], [0.45, 1], [0.78, 0.82], [0.9, 0.5], [0.78, 0.18], [0.45, 0]];
  const int = [[0.27, 0.2], [0.27, 0.8], [0.42, 0.8], [0.56, 0.69], [0.62, 0.5], [0.56, 0.31], [0.42, 0.2]];
  const ang = 0.2, ca = Math.cos(ang), sa = Math.sin(ang);
  const tr = (p, z) => {
    const u = p[0] * 0.9, v = p[1] * 1.0;
    return [sx0 + 0.3 + u * ca - v * sa, sy0 + 0.12 + u * sa + v * ca, z];
  };
  for (let i = 0; i < ext.length; i++) {
    const j = (i + 1) % ext.length;
    cuad(tr(ext[i], zs - 0.02), tr(ext[j], zs - 0.02), tr(int[j], zs - 0.02), tr(int[i], zs - 0.02), 'liso', 0xf6f4f2);
  }
  // yellow disc with the "1"
  const disco = (cx, cy, r, z, color) => {
    const n = 16;
    const pt = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], pt(k), pt(k + 1), pt(k + 2), 'liso', color);
  };
  const dx = sx0 + 1.05, dy = sy0 + 0.98;
  disco(dx, dy, 0.31, zs - 0.03, ROJO_D1);
  disco(dx, dy, 0.27, zs - 0.04, AMARILLO);
  pano('frente', dx - 0.03, dx + 0.05, dy - 0.17, dy + 0.18, zs - 0.05, 'liso', ROJO_D1);
  cuad([dx - 0.13, dy + 0.06, zs - 0.05], [dx - 0.03, dy + 0.18, zs - 0.05],
       [dx - 0.03, dy + 0.08, zs - 0.05], [dx - 0.1, dy + 0.01, zs - 0.05], 'liso', ROJO_D1);

  // ---------- floodlights above the red band ----------
  for (const x of [0.85, 3.1, 5.98, 9.15]) {
    caja(x - 0.03, x + 0.03, 5.46, 5.56, -0.22, 0.06, 'metal', 0x3a3d3f);
    caja(x - 0.14, x + 0.14, 5.48, 5.6, -0.36, -0.2, 'metal', 0x34383a);
  }
  // small junction box and conduit by the right pilaster
  caja(9.3, 9.34, 3.26, 4.8, -0.03, 0.01, 'metal', 0xb4b7b8);
  caja(9.24, 9.39, 4.1, 4.35, -0.08, 0.01, 'metal', 0x73777a);

  // ---------- roof: low metal gable hidden by the parapets ----------
  const zr0 = 0.34, zr1 = F - 0.2, xm = W / 2, ye = 5.56, yc = 6.2;
  caja(0, 0.18, 5.5, 5.85, 0.34, F, 'concreto', LADO);
  caja(W - 0.18, W, 5.5, 5.85, 0.34, F, 'concreto', LADO);
  caja(0.18, W - 0.18, 5.5, 6.3, F - 0.2, F, 'concreto', LADO);
  cuad([0.18, ye, zr0], [0.18, ye, zr1], [xm, yc, zr1], [xm, yc, zr0], 'metal', 0x9a9fa1);
  cuad([W - 0.18, ye, zr0], [xm, yc, zr0], [xm, yc, zr1], [W - 0.18, ye, zr1], 'metal', 0x9a9fa1);
  caja(xm - 0.15, xm + 0.15, yc - 0.06, yc + 0.05, zr0, zr1, 'metal', 0x858a8c);
  const yt = x => ye + (yc - ye) * (x - 0.18) / (xm - 0.18);
  // sheet seams and translucent skylights
  for (let i = 1; i < 16; i++) {
    const z = zr0 + (zr1 - zr0) * i / 16, e = 0.015;
    const luz = i % 4 === 2, w = luz ? 0.45 : 0.03;
    const a = luz ? 1.2 : 0.18, b = luz ? 4.2 : xm - 0.15;
    const mat = luz ? 'vidrio' : 'metal', col = luz ? 0xb9c8cc : 0x7f8587;
    cuad([a, yt(a) + e, z - w], [a, yt(a) + e, z + w], [b, yt(b) + e, z + w], [b, yt(b) + e, z - w], mat, col);
    cuad([W - a, yt(a) + e, z - w], [W - b, yt(b) + e, z - w], [W - b, yt(b) + e, z + w], [W - a, yt(a) + e, z + w], mat, col);
  }

  // ---------- party walls: blank, with slim concrete frame marks ----------
  for (let i = 0; i <= 6; i++) {
    const z = 0.9 + i * 5.15;
    pano('izq', z, z + 0.3, 0, 5.5, -0.005, 'concreto', 0xa19c93);
    pano('der', z, z + 0.3, 0, 5.5, W + 0.005, 'concreto', 0xa19c93);
  }

  // ---------- back facade ----------
  rejilla(0.8, 9.4, 3.5, 4.5, 4, 1, (a, b, c, d) =>
    ventana('fondo', a + 0.3, b - 0.3, c, d, F - 0.07, {vidrio: VID, marco: GRIS, nx: 2}));
  pano('fondo', 1.2, 3.8, 0, 2.7, F + 0.005, 'metal', 0x8a8e90);
  for (let i = 1; i < 9; i++) pano('fondo', 1.2, 3.8, i * 0.3, i * 0.3 + 0.03, F + 0.01, 'metal', 0x686c6e);
  pano('fondo', 6.6, 7.6, 0, 2.2, F + 0.005, 'metal', 0x5d6265);
}
