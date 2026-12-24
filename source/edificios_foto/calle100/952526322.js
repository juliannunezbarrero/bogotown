export const medidas = { ancho: 15.7, fondo: 10.6, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdfe3e2, MURO = 0xd2d7d5, TEJA = 0x99604e, TEJA2 = 0x82503f;
  const MADERA = 0x5a2c25, MADERA2 = 0x6d382e, HIERRO = 0x24282a, VIDRIO = 0x4b5557;

  // Barrel tiles: slope from low point A to high point B, repeated n times along u
  function tejas(A, B, u, n, h) {
    const xs = [0, 0.2, 0.5, 0.8, 1], hs = [0, 0.75, 1, 0.75, 0];
    const pt = (P, t, k) => [P[0] + u[0] * t, P[1] + u[1] * t + h * k, P[2] + u[2] * t];
    for (let i = 0; i < n; i++) {
      for (let s = 0; s < 4; s++) {
        cuad(pt(A, i + xs[s], hs[s]), pt(A, i + xs[s + 1], hs[s + 1]),
             pt(B, i + xs[s + 1], hs[s + 1]), pt(B, i + xs[s], hs[s]),
             'liso', (i % 3 === 1) ? TEJA2 : TEJA);
      }
    }
  }
  function tejasX(x0, x1, yA, zA, yB, zB) {
    const n = Math.max(1, Math.round((x1 - x0) / 0.27));
    inclinado(x0, x1, yA, zA, yB, zB, 'liso', TEJA2);
    tejas([x0, yA, zA], [x0, yB, zB], [(x1 - x0) / n, 0, 0], n, 0.09);
  }
  // Street wall with its tiled coping; zf is the wall face
  function muro(x0, x1, zf) {
    caja(x0, x1, 0, 2.72, zf, zf + 0.22, 'concreto', MURO);
    tejasX(x0, x1, 2.55, zf - 0.17, 2.84, zf + 0.12);
    caja(x0, x1, 2.7, 2.95, zf + 0.08, zf + 0.26, 'liso', TEJA2);
  }

  // ---------- Main two-storey house, gable facing the street ----------
  const X0 = 4.4, X1 = 14.2, XM = 9.3, Z0 = 4.9, Z1 = 10.35, YE = 6.7, YC = 8.25;
  caja(X0, X1, 0, YE, Z0, Z1, 'concreto', BLANCO);
  for (const z of [Z0, Z1]) {
    cuad([X0, YE, z], [XM, YE, z], [X1, YE, z], [XM, YC, z], 'concreto', BLANCO);
  }
  const RZ0 = Z0 - 0.14, RZ1 = Z1 + 0.14, nz = 20, dz = (RZ1 - RZ0) / nz;
  const pend = (YC - YE) / (XM - X0), yAl = YE - 0.2 * pend;
  for (const xe of [X0 - 0.2, X1 + 0.2]) {
    cuad([xe, yAl, RZ0], [xe, yAl, RZ1], [XM, YC, RZ1], [XM, YC, RZ0], 'liso', TEJA2);
    tejas([xe, yAl + 0.04, RZ0], [XM, YC + 0.04, RZ0], [0, 0, dz], nz, 0.08);
    for (const z of [RZ0, RZ1]) {
      cuad([xe, yAl - 0.1, z], [XM, YC - 0.1, z], [XM, YC + 0.08, z], [xe, yAl + 0.08, z], 'liso', TEJA2);
    }
  }
  caja(XM - 0.13, XM + 0.13, YC - 0.05, YC + 0.18, RZ0, RZ1, 'liso', TEJA);

  // Projecting upper bay, its window and small tiled canopy
  const ZB = Z0 - 0.28;
  caja(7.65, 10.15, 3.15, 6.5, ZB, Z0 + 0.02, 'concreto', BLANCO);
  ventana('frente', 7.85, 10.0, 5.4, 6.2, ZB, {vidrio: VIDRIO, marco: MADERA, nx: 3, ny: 1, grosor: 0.08});
  caja(7.75, 10.1, 5.3, 5.4, ZB - 0.07, ZB + 0.02, 'liso', 0xe8ebea);
  caja(7.3, 10.5, 6.36, 6.46, ZB - 0.3, Z0 + 0.02, 'liso', MADERA);
  tejasX(7.2, 10.6, 6.46, ZB - 0.4, 6.9, Z0);
  for (const x of [7.2, 10.6]) {
    cuad([x, 6.4, ZB - 0.4], [x, 6.4, Z0], [x, 6.9, Z0], [x, 6.48, ZB - 0.4], 'liso', TEJA2);
  }

  // Ground-floor window with its iron grille
  ventana('frente', 8.25, 9.6, 1.6, 3.08, Z0, {vidrio: VIDRIO, marco: HIERRO, nx: 2, ny: 2});
  for (let i = 0; i <= 10; i++) {
    const x = 8.2 + i * 0.142;
    caja(x, x + 0.025, 1.45, 3.13, Z0 - 0.17, Z0 - 0.145, 'metal', HIERRO);
  }
  for (const y of [1.55, 2.3, 3.05]) {
    caja(8.1, 9.72, y, y + 0.03, Z0 - 0.18, Z0 - 0.14, 'metal', HIERRO);
    for (const x of [8.1, 9.69]) caja(x, x + 0.03, y, y + 0.03, Z0 - 0.18, Z0 + 0.02, 'metal', HIERRO);
  }

  // ---------- Set-back street wall on the right, with the barred opening ----------
  const ZM = 3.7;
  muro(5.08, 7.55, ZM);
  muro(10.4, 14.65, ZM);
  caja(7.55, 10.4, 0, 0.93, ZM, Z0, 'concreto', MURO);
  caja(7.55, 10.4, 0.93, 0.98, ZM - 0.05, ZM + 0.24, 'liso', 0xe8ebea);
  techo(7.55, 10.4, ZM + 0.24, Z0, 0.94, 'liso', 0x56643e);
  for (let i = 0; i <= 11; i++) {
    const x = 7.6 + i * 0.247;
    caja(x, x + 0.025, 0.95, 2.62, ZM + 0.09, ZM + 0.115, 'metal', HIERRO);
  }
  for (const y of [1.15, 2.4]) caja(7.5, 10.45, y, y + 0.03, ZM + 0.085, ZM + 0.12, 'metal', HIERRO);
  // Flower pots
  const macetas = [7.75, 8.18, 8.64, 9.06, 9.52, 10.06];
  macetas.forEach((x, i) => {
    const r = i === 3 || i === 5 ? 0.2 : 0.16;
    const col = i === 3 ? 0xb06a45 : 0x7b4d3c;
    caja(x - r * 0.8, x + r * 0.8, 0.92, 1.2, 4.1, 4.1 + r * 1.6, 'liso', col);
    caja(x - r, x + r, 1.18, 1.36, 4.06, 4.06 + r * 2, 'liso', col);
    caja(x - r * 0.8, x + r * 0.8, 1.34, 1.52, 4.1, 4.1 + r * 1.6, 'liso', 0x3f6335);
    caja(x - 0.06, x + 0.07, 1.5, 1.68 + (i % 2) * 0.1, 4.16, 4.28, 'liso', 0x527a40);
    if (i !== 1) caja(x - 0.1, x - 0.01, 1.48, 1.58, 4.05, 4.14, 'liso', 0xc03243);
  });

  // ---------- Forward left section: garage gate and wall ----------
  const ZG = 0.27;
  muro(2.95, 5.24, ZG);
  caja(0.12, 0.3, 0, 2.72, ZG, ZG + 0.22, 'concreto', MURO);
  caja(0.3, 2.95, 2.45, 2.72, ZG, ZG + 0.22, 'concreto', MURO);
  tejasX(0.12, 2.95, 2.55, ZG - 0.17, 2.84, ZG + 0.12);
  caja(0.12, 2.95, 2.7, 2.95, ZG + 0.08, ZG + 0.26, 'liso', TEJA2);
  caja(0.3, 2.95, 0, 2.45, ZG + 0.1, ZG + 0.2, 'liso', MADERA);
  rejilla(0.36, 2.9, 0.1, 2.4, 4, 3, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, ZG + 0.06, ZG + 0.12, 'liso', MADERA2);
    pano('frente', a0 + 0.09, a1 - 0.09, y0 + 0.09, y1 - 0.09, ZG + 0.05, 'liso', MADERA);
  }, {margenX: 0.04, margenY: 0.04});
  caja(1.6, 1.66, 0, 2.45, ZG + 0.03, ZG + 0.12, 'liso', 0x32191a);
  // Side walls of the front court
  caja(5.02, 5.24, 0, 2.72, ZG + 0.2, ZM + 0.22, 'concreto', MURO);
  caja(4.99, 5.27, 2.7, 2.9, ZG + 0.2, ZM + 0.22, 'liso', TEJA2);
  caja(0.12, 0.32, 0, 2.72, ZG + 0.2, 2.6, 'concreto', MURO);
  caja(0.11, 0.35, 2.7, 2.9, ZG + 0.2, 2.6, 'liso', TEJA2);
  techo(0.3, 5.05, ZG + 0.2, Z0, 0.04, 'concreto', 0x8d8b84);

  // ---------- Lower left wing with stepped tiled roofs ----------
  const W0 = 0.14, W1 = X0;
  caja(W0, W1, 0, 2.95, 2.6, 10.35, 'concreto', BLANCO);
  caja(W0, W1, 2.9, 5.2, 6.0, 10.35, 'concreto', BLANCO);
  tejasX(W0, W1, 2.92, 2.35, 3.8, 6.0);
  tejasX(W0, W1, 5.15, 5.75, 6.05, 8.2);
  inclinado(W0, W1, 6.05, 8.2, 5.15, 10.5, 'liso', TEJA);
  caja(W0, W1, 6.0, 6.2, 8.1, 8.3, 'liso', TEJA2);
  for (const x of [W0, W1]) {
    cuad([x, 2.9, 2.6], [x, 2.9, 6.0], [x, 3.8, 6.0], [x, 2.95, 2.6], 'concreto', BLANCO);
    cuad([x, 5.18, 6.0], [x, 5.18, 8.2], [x, 5.18, 10.35], [x, 6.04, 8.2], 'concreto', BLANCO);
  }
  ventana('frente', 0.8, 1.9, 4.05, 4.9, 6.0, {vidrio: VIDRIO, marco: MADERA, nx: 2});
  ventana('frente', 2.6, 3.7, 4.05, 4.9, 6.0, {vidrio: VIDRIO, marco: MADERA, nx: 2});
  ventana('frente', 0.8, 1.9, 1.0, 2.2, 2.6, {vidrio: VIDRIO, marco: MADERA, nx: 2});
  caja(2.7, 3.6, 0, 2.2, 2.54, 2.62, 'liso', MADERA);

  // ---------- Right garden wall, following the oblique lot edge ----------
  const a = [14.65, 3.75], b = [15.45, 10.4], g = 0.2;
  cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 2.72, b[1]], [a[0], 2.72, a[1]], 'concreto', MURO);
  cuad([a[0] - g, 0, a[1]], [b[0] - g, 0, b[1]], [b[0] - g, 2.72, b[1]], [a[0] - g, 2.72, a[1]], 'concreto', MURO);
  cuad([a[0], 2.72, a[1]], [b[0], 2.72, b[1]], [b[0] - g / 2, 2.92, b[1]], [a[0] - g / 2, 2.92, a[1]], 'liso', TEJA);
  cuad([a[0] - g, 2.72, a[1]], [b[0] - g, 2.72, b[1]], [b[0] - g / 2, 2.92, b[1]], [a[0] - g / 2, 2.92, a[1]], 'liso', TEJA2);
  caja(X1, 15.43, 0, 2.72, 10.2, 10.4, 'concreto', MURO);
  caja(X1, 15.43, 2.7, 2.9, 10.17, 10.43, 'liso', TEJA2);
  techo(10.4, 14.5, ZM + 0.2, Z0, 0.04, 'liso', 0x5d7c40);
  techo(X1, 14.6, Z0, 10.2, 0.04, 'liso', 0x5d7c40);

  // ---------- Inferred side and rear openings ----------
  ventana('der', 6.0, 7.2, 4.4, 5.6, X1, {vidrio: VIDRIO, marco: MADERA, nx: 2});
  ventana('der', 8.2, 9.4, 4.4, 5.6, X1, {vidrio: VIDRIO, marco: MADERA, nx: 2});
  ventana('der', 6.4, 8.8, 0.9, 2.3, X1, {vidrio: VIDRIO, marco: MADERA, nx: 3});
  for (const x of [5.4, 8.5, 11.6]) {
    ventana('fondo', x, x + 1.5, 4.3, 5.6, Z1, {vidrio: VIDRIO, marco: MADERA, nx: 2});
    ventana('fondo', x, x + 1.5, 1.0, 2.3, Z1, {vidrio: VIDRIO, marco: MADERA, nx: 2});
  }
  ventana('fondo', 1.4, 2.9, 3.6, 4.7, Z1, {vidrio: VIDRIO, marco: MADERA, nx: 2});
}
