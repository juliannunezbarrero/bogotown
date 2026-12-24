export const medidas = { ancho: 10.1, fondo: 15.4, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9b9da3, GRIS2 = 0x85878d, CLARO = 0xc3c5c9, BLANCO = 0xe2e3e2;
  const LAD = 0xa8714f, LAD2 = 0x8f5d42, VID = 0x9aa3a3, VIDOSC = 0x4d585c;
  const AZUL = 0x1c2444, NEGRO = 0x24262a, TECHO = 0x77756f;
  const F = 0.45;   // grey facade plane
  const B = 0.02;   // projecting brick plane
  const W = 9.9;

  // ---------- Main volumes ----------
  caja(0, W, 0, 8.3, F, 9.05, 'liso', GRIS);
  caja(0, 6.9, 0, 7.6, 9.05, 15.25, 'liso', GRIS);
  techo(0.2, W - 0.2, F + 0.2, 8.85, 8.32, 'concreto', TECHO);
  techo(0.2, 6.7, 9.06, 15.05, 7.62, 'concreto', TECHO);

  // Front volume parapets and copings
  caja(0, W, 8.3, 8.75, F, F + 0.2, 'liso', GRIS);
  caja(0, 0.2, 8.3, 8.75, F + 0.2, 9.05, 'liso', GRIS);
  caja(W - 0.2, W, 8.3, 8.75, F + 0.2, 9.05, 'liso', GRIS);
  caja(0.2, W - 0.2, 8.3, 8.75, 8.85, 9.05, 'liso', GRIS);
  caja(0, 3.3, 8.75, 8.85, F - 0.07, F + 0.25, 'liso', CLARO);
  caja(6.6, W, 8.75, 8.85, F - 0.07, F + 0.25, 'liso', CLARO);
  caja(0, 0.24, 8.75, 8.82, F + 0.25, 9.05, 'liso', CLARO);
  caja(W - 0.24, W, 8.75, 8.82, F + 0.25, 9.05, 'liso', CLARO);
  // Rear volume parapets
  caja(0, 0.2, 7.6, 7.95, 9.05, 15.25, 'liso', GRIS);
  caja(6.7, 6.9, 7.6, 7.95, 9.05, 15.25, 'liso', GRIS);
  caja(0.2, 6.7, 7.6, 7.95, 15.05, 15.25, 'liso', GRIS);
  // Rooftop access and tank
  caja(4.2, 6.4, 8.3, 9.0, 6.2, 8.4, 'concreto', GRIS2);

  // ---------- Central brick body with the arched recess ----------
  const bx0 = 3.3, bx1 = 6.6, ax0 = 4.1, ax1 = 5.8;
  const cx = (ax0 + ax1) / 2, R = (ax1 - ax0) / 2, ys = 6.45, yt = 7.4;
  caja(bx0, ax0, 0, yt, B, F, 'ladrillo', LAD);
  caja(ax1, bx1, 0, yt, B, F, 'ladrillo', LAD);
  caja(bx0, bx1, yt, 8.98, B, F + 0.3, 'ladrillo', LAD);
  caja(bx0 - 0.03, bx1 + 0.03, 8.98, 9.08, B - 0.02, F + 0.33, 'ladrillo', LAD2);

  const N = 18, zv = 0.36, ri = R - 0.07;
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
    const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
    const xa = cx + R * c0, ya = ys + R * s0, xb = cx + R * c1, yb = ys + R * s1;
    // brick above the arch
    cuad([xa, ya, B], [xb, yb, B], [xb, yt, B], [xa, yt, B], 'ladrillo', LAD);
    // brick-on-edge ring
    const re = R + 0.14;
    cuad([xa, ya, B - 0.012], [xb, yb, B - 0.012],
      [cx + re * c1, Math.min(yt, ys + re * s1), B - 0.012],
      [cx + re * c0, Math.min(yt, ys + re * s0), B - 0.012], 'ladrillo', LAD2);
    // soffit
    cuad([xa, ya, B], [xb, yb, B], [xb, yb, F], [xa, ya, F], 'ladrillo', LAD2);
    // arched glass
    cuad([xa, ys, zv + 0.03], [xb, ys, zv + 0.03], [xb, yb, zv + 0.03], [xa, ya, zv + 0.03], 'vidrio', VID);
    // curved white frame
    cuad([cx + ri * c0, ys + ri * s0, zv], [cx + ri * c1, ys + ri * s1, zv],
      [xb, yb, zv], [xa, ya, zv], 'liso', BLANCO);
  }
  // Straight part of the arched window
  pano('frente', ax0, ax1, 5.8, ys, zv + 0.03, 'vidrio', VID);
  caja(ax0, ax0 + 0.07, 5.8, ys, zv, F, 'liso', BLANCO);
  caja(ax1 - 0.07, ax1, 5.8, ys, zv, F, 'liso', BLANCO);
  ventana('frente', ax0, ax1, 5.3, 5.8, F, { vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.09 });
  caja(ax0, ax1, 5.22, 5.3, 0.3, F, 'liso', BLANCO);

  // Thin security-grille bars
  function reja(x0, x1, y0, y1, nx, ny, z, col) {
    const g = 0.011;
    for (let i = 1; i < nx; i++) {
      const x = x0 + (x1 - x0) * i / nx;
      caja(x - g, x + g, y0, y1, z - 0.03, z, 'metal', col);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      caja(x0, x1, y - g, y + g, z - 0.035, z, 'metal', col);
    }
  }

  // Grey spandrel and first-floor window inside the recess
  caja(ax0, ax1, 4.65, 5.22, 0.34, F, 'liso', GRIS);
  ventana('frente', ax0, ax1, 3.15, 4.65, F, { vidrio: VIDOSC, marco: BLANCO, nx: 2 });
  reja(ax0 + 0.07, ax1 - 0.07, 3.22, 4.58, 8, 5, F, BLANCO);
  ventana('frente', ax0, ax1, 2.7, 3.15, F, { vidrio: VIDOSC, marco: BLANCO, nx: 2 });
  caja(ax0, ax1, 2.45, 2.7, 0.3, F, 'liso', GRIS2);
  // Security camera
  caja(4.9, 5.0, 4.98, 5.06, 0.16, 0.34, 'metal', NEGRO);

  // ---------- Side bays: symmetric windows beside the brick ----------
  const vanos = [[0.85, 3.22, false], [6.68, 9.05, true]];
  for (const [x0, x1, der] of vanos) {
    // upper floor
    ventana('frente', x0, x1, 5.85, 7.3, F, { vidrio: VID, marco: BLANCO, grosor: 0.08 });
    ventana('frente', x0, x1, 5.35, 5.85, F, { vidrio: VID, marco: BLANCO, grosor: 0.07 });
    for (let k = 1; k < 7; k++) {
      const y = 5.93 + 1.29 * k / 7;
      caja(x0 + 0.08, x1 - 0.08, y - 0.008, y + 0.008, F - 0.02, F, 'metal', CLARO);
    }
    caja(x0 - 0.05, x1, 5.27, 5.35, F - 0.12, F, 'liso', CLARO);
    // first floor: narrow pane next to the brick, wide pane and lower strip
    const xm = der ? x0 + 0.48 : x1 - 0.48;
    ventana('frente', x0, xm, 3.15, 4.65, F, { vidrio: VID, marco: BLANCO, grosor: 0.08 });
    ventana('frente', xm, x1, 3.15, 4.65, F, { vidrio: VID, marco: BLANCO, grosor: 0.08 });
    ventana('frente', x0, x1, 2.8, 3.15, F, { vidrio: VID, marco: BLANCO, grosor: 0.06 });
    if (der) reja(xm + 0.08, x1 - 0.08, 3.23, 4.57, 9, 6, F, CLARO);
    else reja(x0 + 0.08, xm - 0.08, 3.23, 4.57, 9, 6, F, CLARO);
    caja(x0 - 0.05, x1, 2.72, 2.8, F - 0.12, F, 'liso', CLARO);
  }

  // ---------- Ground floor ----------
  // Dark plinth
  caja(0, 0.3, 0, 0.5, F - 0.05, F, 'concreto', GRIS2);
  caja(9.2, W, 0, 0.5, F - 0.05, F, 'concreto', GRIS2);
  // Left bay: garage gate
  pano('frente', 0.4, 3.15, 0, 2.35, F - 0.02, 'metal', 0x3b3d42);
  for (let i = 0; i <= 11; i++) {
    const x = 0.4 + 2.69 * i / 11;
    caja(x, x + 0.06, 0, 2.35, F - 0.06, F, 'metal', NEGRO);
  }
  caja(0.35, 3.2, 2.35, 2.47, F - 0.09, F, 'metal', NEGRO);
  // Centre: glazed door between the brick piers
  ventana('frente', ax0, ax1, 0.05, 2.45, F, { vidrio: VIDOSC, marco: NEGRO, nx: 2 });
  caja(ax0, ax1, 0, 0.08, 0.1, F, 'concreto', GRIS2);
  // Right bay: barred entrance and shop window
  ventana('frente', 6.72, 7.95, 0.03, 2.35, F, { vidrio: VIDOSC, marco: NEGRO, nx: 2 });
  reja(6.79, 7.88, 0.1, 2.28, 10, 3, F, NEGRO);
  ventana('frente', 8.1, 9.15, 0.8, 2.3, F, { vidrio: VIDOSC, marco: BLANCO });
  reja(8.17, 9.08, 0.87, 2.23, 6, 4, F, CLARO);

  // Navy awning with sign
  const t0 = 6.65, t1 = 9.3, zt = -0.4;
  cuad([t0, 2.38, zt], [t1, 2.38, zt], [t1, 2.72, F], [t0, 2.72, F], 'liso', AZUL);
  for (const x of [t0, t1]) {
    cuad([x, 2.1, zt], [x, 2.38, zt], [x, 2.72, F], [x, 2.1, F], 'liso', AZUL);
  }
  pano('frente', t0, t1, 2.1, 2.38, zt, 'liso', AZUL);
  aviso('frente', 6.95, 8.35, 2.11, 2.37, zt - 0.01, 'John', { fondo: AZUL, tinta: 0xf2f2f2 });

  // ---------- Rear facades (inferred); sides are blank party walls ----------
  rejilla(0.5, 6.4, 0.6, 7.2, 2, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 15.25, { vidrio: VIDOSC, marco: BLANCO, nx: 2 });
  }, { margenX: 0.5, margenY: 0.4 });
  rejilla(7.0, 9.8, 0.6, 7.6, 1, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 9.05, { vidrio: VIDOSC, marco: BLANCO, nx: 2 });
  }, { margenX: 0.4, margenY: 0.45 });
  rejilla(9.6, 14.8, 0.6, 7.2, 2, 3, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 6.9, { vidrio: VIDOSC, marco: BLANCO, nx: 2 });
  }, { margenX: 0.5, margenY: 0.45 });
}
