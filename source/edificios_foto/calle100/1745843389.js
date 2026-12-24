export const medidas = { ancho: 7.0, fondo: 8.1, alto: 5.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5a44, LAD2 = 0x83503f, LADL = 0xa8654c, CON = 0x8f887c, MORT = 0x9b9184;
  const BLANCO = 0xc9cac4, GRIS = 0x7d8285, VID = 0x46554c, OSC = 0x2c2f2e;
  const X0 = 2.9, X1 = 6.1, W = X1 - X0, D = 5.0, H = 4.6, R = 0.3;

  // ---------- Guard booth: core and front skin with recessed openings ----------
  caja(X0, X1, 0, H, R, D, 'ladrillo', LAD);
  const sx0 = X0 + 0.4, sx1 = X1 - 0.28, sy0 = 3.45, sy1 = 4.08; // long slit
  const bx0 = X0 + 1.22, bx1 = X0 + 2.2, by0 = 2.78, by1 = 3.14; // small window
  caja(X0, X1, 0, 2.55, 0, R, 'ladrillo', LAD2);
  caja(X0, X1, 2.55, by0, 0, R, 'ladrillo', LAD);
  caja(X0, bx0, by0, by1, 0, R, 'ladrillo', LAD);
  caja(bx1, X1, by0, by1, 0, R, 'ladrillo', LAD);
  caja(X0, X1, by1, sy0, 0, R, 'ladrillo', LAD);
  caja(X0, sx0, sy0, sy1, 0, R, 'ladrillo', LAD);
  caja(sx1, X1, sy0, sy1, 0, R, 'ladrillo', LAD);
  caja(X0, X1, sy1, H, 0, R, 'ladrillo', LAD);

  // Long observation slit
  ventana('frente', sx0, sx1, sy0, sy1, R - 0.06, {vidrio: VID, marco: 0x8d8b78, grosor: 0.05, saliente: 0.05, nx: 3, ny: 1});
  caja(sx0 - 0.08, sx1 + 0.08, sy1, sy1 + 0.07, -0.04, 0.1, 'concreto', 0xa39a89);
  caja(sx0 - 0.08, sx1 + 0.08, sy0 - 0.07, sy0, -0.05, 0.12, 'concreto', 0xa39a89);

  // Small barred window
  ventana('frente', bx0, bx1, by0, by1, R - 0.1, {vidrio: OSC, marco: BLANCO, grosor: 0.05, saliente: 0.05, nx: 1, ny: 1});
  for (let i = 1; i < 6; i++) {
    const x = bx0 + (bx1 - bx0) * i / 6;
    caja(x - 0.012, x + 0.012, by0, by1, 0.05, 0.075, 'metal', 0x55585a);
  }
  caja(bx0 - 0.06, bx1 + 0.06, by0 - 0.06, by0, -0.04, 0.1, 'concreto', 0xb5ada0);
  caja(bx0 - 0.06, bx1 + 0.06, by1, by1 + 0.05, -0.03, 0.1, 'concreto', 0xb5ada0);

  // Construction joints, old mortar stains, top of the original wall
  pano('frente', X0 + 1.27, X0 + 1.3, 0, 2.55, -0.012, 'liso', 0x55392f);
  pano('frente', X0, X1, 2.53, 2.57, -0.012, 'concreto', MORT);
  const manchas = [
    [0.02, 0.3, 1.7, 2.5], [0.02, 0.2, 2.6, 3.2], [0.1, 0.42, 1.35, 1.72],
    [3.02, 3.18, 1.75, 2.9], [3.06, 3.18, 3.0, 4.3], [0.02, 0.12, 3.3, 4.1]
  ];
  for (const m of manchas) {
    cuad([X0 + m[0], m[2], -0.014], [X0 + m[1], m[2] + 0.12, -0.014],
         [X0 + m[1] - 0.06, m[3], -0.014], [X0 + m[0], m[3] - 0.08, -0.014], 'concreto', MORT);
  }

  // Slightly varied bricks on the front
  for (let j = 0; j < 22; j++) {
    for (let i = 0; i < 3; i++) {
      const x = X0 + 0.45 + ((i * 1.07 + j * 0.61) % 2.3);
      const y = 0.12 + j * 0.108;
      pano('frente', x, x + 0.24, y, y + 0.065, -0.008, 'liso', (i + j) % 3 === 0 ? 0x6d4034 : ((i + j) % 3 === 1 ? 0xa3674f : 0x8d5443));
    }
  }

  // ---------- Left side ----------
  ventana('izq', 0.75, 2.6, 3.4, 4.08, X0, {vidrio: VID, marco: 0x8d8b78, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
  ventana('izq', 1.25, 1.85, 2.5, 2.95, X0, {vidrio: OSC, marco: 0xa39a89, grosor: 0.07, saliente: 0.05});
  caja(X0 - 0.06, X0, 4.08, 4.16, 0.65, 2.7, 'concreto', 0xa39a89);

  // ---------- Right side ----------
  ventana('der', 0.75, 2.6, 3.4, 4.08, X1, {vidrio: VID, marco: 0x8d8b78, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});

  // ---------- Back: metal door and window ----------
  caja(X0 + 0.45, X0 + 1.4, 0, 2.15, D, D + 0.05, 'metal', 0x5a6064);
  caja(X0 + 1.24, X0 + 1.3, 1.0, 1.12, D + 0.05, D + 0.09, 'metal', 0xb5b8b8);
  caja(X0 + 0.35, X0 + 1.5, 2.15, 2.27, D, D + 0.08, 'concreto', CON);
  ventana('fondo', X0 + 1.8, X0 + 2.8, 1.1, 2.15, D, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});

  // ---------- Flat roof with a thin slab edge ----------
  caja(X0 - 0.04, X1 + 0.04, H, H + 0.09, -0.04, D + 0.04, 'concreto', 0x8a6c5e);
  techo(X0 + 0.1, X1 - 0.1, 0.1, D - 0.1, H + 0.1, 'concreto', 0x77736b);

  // Roof posts and security wire
  const RY = H + 0.08, PT = 5.28;
  for (const x of [X0 + 0.12, X0 + 1.1, X0 + 2.1, X1 - 0.12]) {
    caja(x - 0.035, x + 0.035, RY, PT, D - 0.35, D - 0.28, 'metal', GRIS);
  }
  for (const z of [0.9, 2.7]) {
    caja(X0 + 0.085, X0 + 0.155, RY, PT, z, z + 0.07, 'metal', GRIS);
  }
  for (const y of [4.9, 5.05, 5.2]) {
    caja(X0 + 0.12, X1 - 0.12, y, y + 0.014, D - 0.32, D - 0.306, 'metal', 0x8b8f90);
    caja(X0 + 0.113, X0 + 0.127, y, y + 0.014, 0.93, D - 0.31, 'metal', 0x8b8f90);
  }

  // ---------- Attached brick wall with mesh fence ----------
  const MY = 1.7, FY = 4.1;
  function malla(x0, x1, y0, y1, z) {
    const h = y1 - y0, s = 0.19, w = 0.02;
    for (let c = x0 - h + s / 2; c < x1; c += s) {
      const a = Math.max(x0, c), b = Math.min(x1, c + h);
      if (b - a < 0.04) continue;
      const ya = y0 + (a - c), yb = y0 + (b - c);
      cuad([a, ya, z], [b, yb, z], [b, yb + w, z], [a, ya + w, z], 'metal', 0xa9adab);
      cuad([a, y1 - (a - c), z], [b, y1 - (b - c), z], [b, y1 - (b - c) + w, z], [a, y1 - (a - c) + w, z], 'metal', 0xa9adab);
    }
  }
  function panel(x0, x1) {
    const t = 0.06, z0 = 0.08, z1 = 0.14;
    caja(x0, x0 + t, MY, FY, z0, z1, 'metal', BLANCO);
    caja(x1 - t, x1, MY, FY, z0, z1, 'metal', BLANCO);
    caja(x0 + t, x1 - t, MY + 0.02, MY + 0.08, z0, z1, 'metal', BLANCO);
    caja(x0 + t, x1 - t, FY - t, FY, z0, z1, 'metal', BLANCO);
    malla(x0 + t, x1 - t, MY + 0.08, FY - t, 0.11);
  }
  function muro(x0, x1) {
    caja(x0, x1, 0, MY - 0.06, 0, 0.25, 'ladrillo', LAD2);
    caja(x0, x1, MY - 0.06, MY, -0.02, 0.27, 'ladrillo', LADL);
    caja(x0, x1, 0, 0.12, -0.03, 0, 'concreto', CON);
  }
  muro(0, X0);
  muro(X1, 7.0);
  panel(0, 0.62);
  panel(0.66, X0);
  panel(X1 + 0.06, 7.0);

  // Mortar patch under the fence post
  cuad([0.5, 1.15, -0.012], [0.85, 1.05, -0.012], [0.92, 1.62, -0.012], [0.45, 1.62, -0.012], 'concreto', MORT);

  // Grey post against the right corner of the booth
  caja(X1, X1 + 0.07, 0, 4.75, 0.02, 0.09, 'metal', GRIS);
}
