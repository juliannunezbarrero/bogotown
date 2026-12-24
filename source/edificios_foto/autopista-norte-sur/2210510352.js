export const medidas = { ancho: 14.1, fondo: 12.0, alto: 3.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x7d3f30, ROJO2 = 0x6b3429, OXIDO = 0x54291f, OSCURO = 0x15161a;
  const CHAPA = 0x34322f, CHAPA2 = 0x25231f, MADERA = 0x6e5c47, BLANCO = 0xb5aaa2;
  const LADRILLO = 0xa8684f, COLUMNA = 0x8f8a80;
  const X0 = 0.35, X1 = 4.75, ZF = 4.0, R = 0.35;
  const yT = z => 2.62 - 0.08 * z; // roof falls gently to the back

  // main volume, set back behind the openings
  caja(X0, X1, 0, 2.28, R, ZF, 'liso', ROJO2);

  // front wall, leaving real openings
  const wx0 = 1.58, wx1 = 2.72, wy0 = 1.42, wy1 = 2.26;
  const dx0 = 3.3, dx1 = 4.25, dy1 = 2.26;
  caja(X0, wx0, 0, 2.6, 0, R, 'liso', ROJO);
  caja(wx0, wx1, 0, wy0, 0, R, 'liso', ROJO);
  caja(wx1, dx0, 0, 2.6, 0, R, 'liso', ROJO);
  caja(dx1, X1, 0, 2.6, 0, R, 'liso', ROJO2);
  caja(wx0, wx1, wy1, 2.6, 0, R, 'liso', ROJO);
  caja(dx0, dx1, dy1, 2.6, 0, R, 'liso', ROJO);

  // dark window and doorway
  ventana('frente', wx0, wx1, wy0, wy1, R - 0.03, {vidrio: OSCURO, marco: 0x2a1d19, grosor: 0.05, saliente: 0.03, nx: 1, ny: 1});
  ventana('frente', dx0, dx1, 0.05, dy1, R - 0.03, {vidrio: OSCURO, marco: 0x2a1d19, grosor: 0.05, saliente: 0.03, nx: 1, ny: 1});
  caja(dx0, dx1, 0, 0.05, 0, R, 'concreto', 0x77716a);

  // frames, sheet joints and base rail
  caja(wx0 - 0.05, wx1 + 0.05, wy0 - 0.05, wy0, -0.04, 0.02, 'metal', OXIDO);
  caja(wx0 - 0.05, wx0, wy0, wy1, -0.03, 0.02, 'metal', OXIDO);
  caja(wx1, wx1 + 0.05, wy0, wy1, -0.03, 0.02, 'metal', OXIDO);
  caja(dx0 - 0.05, dx0, 0, dy1, -0.03, 0.02, 'metal', OXIDO);
  caja(dx1, dx1 + 0.06, 0, dy1, -0.03, 0.02, 'metal', OXIDO);
  caja(X0, dx0 - 0.05, 0.5, 0.54, -0.025, 0.02, 'metal', OXIDO);
  caja(X0, X0 + 0.05, 0, 2.6, -0.025, 0.02, 'metal', OXIDO);
  caja(X1 - 0.05, X1, 0, 2.6, -0.025, 0.02, 'metal', OXIDO);
  caja(1.5, 1.53, 0, 2.6, -0.02, 0.02, 'metal', OXIDO);
  pano('frente', X0 + 0.05, dx0 - 0.05, 0, 0.14, -0.008, 'liso', 0x4b2d25);

  // side and back walls up to the sloping roof
  for (const x of [X0, X1]) {
    cuad([x, 2.28, R], [x, yT(R), R], [x, yT(ZF), ZF], [x, 2.28, ZF], 'liso', ROJO2);
  }
  caja(X0, X1, 2.26, 2.3, ZF - 0.06, ZF, 'liso', ROJO2);
  for (let i = 0; i <= 4; i++) {
    const z = 0.05 + i * 0.96;
    caja(X0 - 0.025, X0 + 0.01, 0, 2.27, z, z + 0.05, 'metal', OXIDO);
    caja(X1 - 0.01, X1 + 0.025, 0, 2.27, z, z + 0.05, 'metal', OXIDO);
  }

  // corrugated roof with overhang
  const rx0 = 0.08, rx1 = 5.2, rz0 = -0.55, rz1 = 4.25, n = 44;
  const paso = (rx1 - rx0) / n;
  for (let i = 0; i < n; i++) {
    const a = rx0 + i * paso, m = a + paso / 2, b = a + paso;
    const c = i % 9 === 4 ? 0x4a3a31 : CHAPA;
    cuad([a, yT(rz0), rz0], [m, yT(rz0) + 0.05, rz0], [m, yT(rz1) + 0.05, rz1], [a, yT(rz1), rz1], 'metal', c);
    cuad([m, yT(rz0) + 0.05, rz0], [b, yT(rz0), rz0], [b, yT(rz1), rz1], [m, yT(rz1) + 0.05, rz1], 'metal', CHAPA2);
  }
  // timber purlins and rafter ends below the sheets
  caja(rx0 + 0.04, rx1 - 0.04, yT(-0.42) - 0.08, yT(-0.42) + 0.01, -0.46, -0.38, 'liso', 0x2d251e);
  for (let i = 0; i < 6; i++) {
    const x = X0 + 0.04 + i * 0.85;
    caja(x, x + 0.06, 2.52, 2.61, -0.44, 0.03, 'liso', 0x3a2e25);
  }
  caja(X1 - 0.02, rx1 - 0.04, 2.5, 2.6, 0.12, 0.2, 'liso', 0x2d251e);
  caja(X1 - 0.02, rx1 - 0.04, 2.2, 2.3, 3.82, 3.9, 'liso', 0x2d251e);

  // timber post carrying the eave
  caja(3.72, 3.84, 0, 2.6, -0.48, -0.36, 'liso', MADERA);

  // low link between the front shack and the rear wing
  caja(X0, X1, 0, 2.2, ZF, 6.2, 'ladrillo', LADRILLO);
  techo(X0, X1, ZF, 6.15, 2.21, 'metal', CHAPA);

  // rear wing: raw brick walls with a rusty gabled sheet roof
  const bx0 = 0.2, bx1 = 13.9, bz0 = 6.15, bz1 = 11.85, zc = 9.0;
  const yB = z => 2.3 + 0.3 * (3 - Math.abs(z - zc));
  caja(bx0, bx1, 0, 2.34, bz0, bz1, 'ladrillo', LADRILLO);
  for (const x of [bx0, bx1]) {
    cuad([x, 2.3, bz0], [x, yB(bz0), bz0], [x, yB(zc), zc], [x, 2.3, zc], 'liso', CHAPA2);
    cuad([x, 2.3, zc], [x, yB(zc), zc], [x, yB(bz1), bz1], [x, 2.3, bz1], 'liso', CHAPA2);
  }
  // concrete columns and tie beam
  for (let i = 0; i <= 5; i++) {
    const x = bx0 + i * (bx1 - bx0 - 0.22) / 5;
    if (x > X1) caja(x, x + 0.22, 0, 2.3, bz0 - 0.03, bz0 + 0.02, 'concreto', COLUMNA);
    caja(x, x + 0.22, 0, 2.3, bz1 - 0.02, bz1 + 0.03, 'concreto', COLUMNA);
  }
  for (let i = 0; i <= 2; i++) {
    const z = bz0 + i * (bz1 - bz0 - 0.22) / 2;
    caja(bx0 - 0.03, bx0 + 0.02, 0, 2.3, z, z + 0.22, 'concreto', COLUMNA);
    caja(bx1 - 0.02, bx1 + 0.03, 0, 2.3, z, z + 0.22, 'concreto', COLUMNA);
  }
  caja(X1, bx1, 2.14, 2.3, bz0 - 0.025, bz0 + 0.02, 'concreto', COLUMNA);
  // plain openings facing the yard
  ventana('frente', 6.3, 7.5, 1.0, 1.95, bz0, {vidrio: 0x2b3236, marco: 0x4a4640, grosor: 0.06, saliente: 0.04, nx: 2, ny: 1});
  ventana('frente', 11.7, 12.9, 1.0, 1.95, bz0, {vidrio: 0x2b3236, marco: 0x4a4640, grosor: 0.06, saliente: 0.04, nx: 2, ny: 1});
  caja(9.3, 10.25, 0, 2.05, bz0 - 0.04, bz0 + 0.02, 'metal', 0x5a4a42);
  // corrugated gabled roof
  const gx0 = 0.1, gx1 = 14.0, gn = 56, gp = (gx1 - gx0) / gn;
  for (let i = 0; i < gn; i++) {
    const a = gx0 + i * gp, m = a + gp / 2, b = a + gp;
    const c = i % 7 === 3 ? 0x6f4636 : 0x8a4a35;
    for (const z of [6.0, 12.0]) {
      cuad([a, yB(z), z], [m, yB(z) + 0.04, z], [m, yB(zc) + 0.04, zc], [a, yB(zc), zc], 'metal', c);
      cuad([m, yB(z) + 0.04, z], [b, yB(z), z], [b, yB(zc), zc], [m, yB(zc) + 0.04, zc], 'metal', 0x73402f);
    }
  }

  // white graffiti on the left panel
  const trazo = (x0, y0, x1, y1, w) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const px = -dy / l * w / 2, py = dx / l * w / 2;
    cuad([x0 + px, y0 + py, -0.012], [x1 + px, y1 + py, -0.012],
         [x1 - px, y1 - py, -0.012], [x0 - px, y0 - py, -0.012], 'liso', BLANCO);
  };
  const arco = (cx, cy, rx, ry, g0, g1, w) => {
    const s = 9;
    for (let i = 0; i < s; i++) {
      const a = (g0 + (g1 - g0) * i / s) * Math.PI / 180;
      const b = (g0 + (g1 - g0) * (i + 1) / s) * Math.PI / 180;
      trazo(cx + rx * Math.cos(a), cy + ry * Math.sin(a), cx + rx * Math.cos(b), cy + ry * Math.sin(b), w);
    }
  };
  arco(0.74, 1.98, 0.24, 0.24, 20, 300, 0.06);
  arco(1.17, 2.0, 0.23, 0.2, -120, 190, 0.06);
  arco(0.95, 1.62, 0.42, 0.24, 160, 380, 0.07);
  arco(0.72, 1.3, 0.22, 0.26, 60, 290, 0.06);
  arco(1.14, 1.3, 0.25, 0.22, -150, 120, 0.06);
  arco(0.88, 0.92, 0.3, 0.17, 170, 400, 0.05);
  arco(1.1, 1.72, 0.14, 0.13, 0, 360, 0.04);
  trazo(0.52, 1.52, 1.0, 2.2, 0.05);
  trazo(0.9, 1.08, 1.38, 1.66, 0.05);
  trazo(0.55, 1.1, 0.98, 1.48, 0.045);
  trazo(1.0, 2.2, 1.05, 1.82, 0.045);

  // small faded lettering over the doorway
  for (let i = 0; i < 6; i++) {
    const x = 3.42 + i * 0.13;
    trazo(x, 2.34, x + 0.05, 2.46, 0.02);
    trazo(x + 0.05, 2.46, x + 0.09, 2.34, 0.02);
  }

  // red hose coiled on the right jamb
  for (let k = 0; k < 3; k++) {
    const s = 14, cx = 4.51, cy = 1.45, rx = 0.13 + k * 0.03, ry = 0.42 + k * 0.045;
    for (let i = 0; i < s; i++) {
      const a = i / s * Math.PI * 2, b = (i + 1) / s * Math.PI * 2, z = -0.03 - k * 0.006;
      const q = 0.022;
      cuad([cx + (rx - q) * Math.cos(a), cy + (ry - q) * Math.sin(a), z],
           [cx + (rx - q) * Math.cos(b), cy + (ry - q) * Math.sin(b), z],
           [cx + rx * Math.cos(b), cy + ry * Math.sin(b), z],
           [cx + rx * Math.cos(a), cy + ry * Math.sin(a), z], 'liso', k === 1 ? 0x8d4a3d : 0xa35a49);
    }
  }
  caja(4.48, 4.54, 1.9, 1.96, -0.06, 0.02, 'metal', OXIDO);

  // tyre and blue bundle weighing down the roof
  const tx = 4.05, tz = 0.35, tb = 2.56, ta = 2.8, ns = 14;
  for (let i = 0; i < ns; i++) {
    const a = i / ns * Math.PI * 2, b = (i + 1) / ns * Math.PI * 2;
    const p = (r, g, y) => [tx + r * Math.cos(g), y, tz + r * Math.sin(g)];
    cuad(p(0.42, a, tb), p(0.42, b, tb), p(0.42, b, ta), p(0.42, a, ta), 'liso', 0x1f1f20);
    cuad(p(0.24, a, tb), p(0.24, b, tb), p(0.24, b, ta), p(0.24, a, ta), 'liso', 0x141415);
    cuad(p(0.42, a, ta), p(0.42, b, ta), p(0.24, b, ta), p(0.24, a, ta), 'liso', 0x2b2b2c);
  }
  caja(2.75, 3.03, 2.56, 2.78, 0.1, 0.35, 'liso', 0x3f86a8);
  caja(2.98, 3.14, 2.56, 2.72, 0.14, 0.32, 'liso', 0x6fa9bf);
}
