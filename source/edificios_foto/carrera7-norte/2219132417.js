export const medidas = { ancho: 26.2, fondo: 16.8, alto: 35.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa5694c, BR2 = 0xb87650, CON = 0x85877a, MAR = 0xc8cecb, OSC = 0x3b403e;
  const N = 12, H = 2.7, B = 0.3, F = 1.0, FR = 2.3, T = 32.9, P = 33.6;
  const XL = 1.1, X1 = 8.7, X2 = 14.7, XR = 23.7, XE = 25.1, ZB = 14.2, ZF = 15.1;

  // Main volumes
  caja(XL, X1, 0, T, F, ZB, 'ladrillo', BR);
  caja(X1, X2, 0, T - 0.2, FR, ZB, 'ladrillo', BR);
  caja(X2, XR, 0, T, F, ZB, 'ladrillo', BR);
  caja(XR, XE, 0, T, 4.7, ZB, 'ladrillo', BR);
  caja(5.3, 21.9, 0, T, ZB, ZF, 'ladrillo', BR);

  // Roof surfaces
  techo(XL, X1, F, ZB, T + 0.03, 'concreto', 0x8b8780);
  techo(X1, X2, FR, ZB, T - 0.17, 'concreto', 0x8b8780);
  techo(X2, XR, F, ZB, T + 0.03, 'concreto', 0x8b8780);
  techo(XR, XE, 4.7, ZB, T + 0.03, 'concreto', 0x8b8780);

  // Brick parapets with thin metal copings
  const pretil = (x0, x1, z0, z1) => {
    caja(x0, x1, T - 0.05, P - 0.06, z0, z1, 'ladrillo', BR);
    caja(x0, x1, P - 0.06, P, z0, z1, 'metal', 0x777a75);
  };
  pretil(XL, X1, F, F + 0.22);
  pretil(X2, XR, F, F + 0.22);
  pretil(XL, XL + 0.22, F + 0.22, ZB);
  pretil(X1 - 0.22, X1, F + 0.22, 5);
  pretil(X2, X2 + 0.22, F + 0.22, 5);
  pretil(XR - 0.22, XR, F + 0.22, 4.7);
  pretil(XR - 0.22, XE, 4.7, 4.92);
  pretil(XE - 0.22, XE, 4.92, ZB);
  pretil(XL + 0.22, 5.3, ZB - 0.22, ZB);
  pretil(21.9, XE - 0.22, ZB - 0.22, ZB);
  pretil(5.3, 21.9, ZF - 0.22, ZF);

  // Lift and stair housing on the roof
  caja(9.4, 15.6, T - 0.2, 35.5, 7.4, 12, 'ladrillo', BR);
  caja(9.3, 15.7, 35.5, 35.7, 7.3, 12.1, 'concreto', CON);
  ventana('frente', 10.2, 11.6, 33.8, 34.8, 7.4, {vidrio: 0x46545c, marco: MAR, nx: 2});
  pano('der', 9, 9.9, T, 35, 15.62, 'metal', 0x656a68);

  // Glass and curtain tones by storey, bottom to top
  const tonoA = [0x2b3133, 0x8e9d96, 0x6c84a4, 0x8796ae, 0xa9b6be, 0x6883a5, 0xa8bfb8, 0x64798d, 0x71849c, 0x8094a5, 0x9babb0, 0x7b909f];
  const tonoB = [0x2b3133, 0x87978f, 0x657d99, 0x8191a9, 0xb4bcc0, 0x6480a4, 0xb0c4bc, 0x8197ab, 0x66809e, 0x8ba0ae, 0xa9b6b8, 0x7b909f];

  // Paired windows of the brick walls
  const grupo = (c, i, espejo) => {
    const y0 = B + i * H + 0.72, y1 = B + i * H + 2.42;
    const a = c - 2.3, b = c + 2.3;
    if (i === N - 1) {
      const s = espejo ? a : c + 0.15;
      ventana('frente', s, s + 2.15, y0 + 0.1, y1, F, {vidrio: tonoA[i], marco: MAR, nx: 2});
      return;
    }
    ventana('frente', a, c - 0.15, y0, y1, F, {vidrio: espejo ? tonoB[(i + 3) % 11] : tonoA[i], marco: MAR, nx: 2});
    ventana('frente', c + 0.15, b, y0, y1, F, {vidrio: espejo ? tonoA[(i + 3) % 11] : tonoB[i], marco: MAR, nx: 2});
    caja(c - 0.15, c + 0.15, y0, y1, F - 0.03, F + 0.05, 'concreto', CON);
    caja(a - 0.03, b + 0.03, y1, y1 + 0.08, F - 0.07, F + 0.05, 'concreto', CON);
    caja(a - 0.03, b + 0.03, y0 - 0.07, y0, F - 0.08, F + 0.05, 'ladrillo', 0x94593f);
  };
  const cL = 4.9, cR = 19.35;
  for (let i = 0; i < N; i++) {
    grupo(cL, i, true);
    grupo(cR, i, false);
  }

  // The open casement on the eighth storey
  {
    const y0 = B + 7 * H + 0.78, y1 = B + 7 * H + 2.36, x = cR - 0.2;
    cuad([x, y0, F - 0.04], [x - 0.65, y0, F - 0.75], [x - 0.65, y1, F - 0.75], [x, y1, F - 0.04], 'vidrio', 0xa8bac5);
    cuad([x - 0.6, y0, F - 0.7], [x - 0.67, y0, F - 0.77], [x - 0.67, y1, F - 0.77], [x - 0.6, y1, F - 0.7], 'metal', MAR);
  }

  // For-sale sign and inner grilles on the ground floor
  aviso('frente', cR - 1.5, cR - 0.1, 1.3, 2.35, F - 0.09, 'VENDO', {fondo: 0xf0eee6, tinta: 0xd47832});
  for (const c of [cL, cR]) {
    for (const y of [1.45, 1.95]) {
      pano('frente', c + 0.2, c + 2.25, y, y + 0.03, F - 0.05, 'metal', 0xa9aeab);
    }
  }

  // Recessed central bay with brick-fronted balconies
  const xm = (X1 + X2) / 2;
  for (let i = 0; i < N; i++) {
    const y = B + i * H;
    const yb = i === 0 ? 0 : y - 0.25;
    caja(X1, X2, yb, y, F + 0.05, FR, 'concreto', CON);
    if (i > 0) cuad([X1, yb, F + 0.05], [X2, yb, F + 0.05], [X2, yb, FR], [X1, yb, FR], 'concreto', 0x74766b);
    caja(X1, X2, y, y + 0.82, F, F + 0.16, 'ladrillo', BR2);
    baranda('frente', X1, X2, y + 0.82, F + 0.08, {alto: 0.2, color: 0x9da39f, cada: 1.5});
    ventana('frente', X1 + 0.12, xm - 0.14, y + 0.08, y + 2.35, FR, {vidrio: i % 3 === 1 ? 0x9eabb0 : 0x5e7388, marco: MAR, nx: 2});
    ventana('frente', xm + 0.14, X2 - 0.12, y + 0.08, y + 2.35, FR, {vidrio: i % 4 === 2 ? 0xa8b2b3 : 0x566c80, marco: MAR, nx: 2});
    caja(xm - 0.14, xm + 0.14, y, y + 2.45, FR - 0.12, FR, 'concreto', CON);
  }
  // Top slab and terrace railing
  caja(X1, X2, T - 0.45, T - 0.17, F + 0.05, FR, 'concreto', CON);
  cuad([X1, T - 0.45, F + 0.05], [X2, T - 0.45, F + 0.05], [X2, T - 0.45, FR], [X1, T - 0.45, FR], 'concreto', 0x74766b);
  baranda('frente', X1, X2, T - 0.17, F + 0.12, {alto: 0.9, color: 0xc2c8c5, cada: 0.6});

  // Side facades
  for (let i = 0; i < N; i++) {
    const y = B + i * H;
    const v = tonoA[(i + 5) % 11], w = tonoB[(i + 2) % 11];
    ventana('izq', 3.6, 5.6, y + 0.72, y + 2.42, XL, {vidrio: v, marco: MAR, nx: 2});
    ventana('izq', 7.7, 8.7, y + 1.3, y + 2.42, XL, {vidrio: 0x71828a, marco: MAR});
    ventana('izq', 10.5, 12.5, y + 0.72, y + 2.42, XL, {vidrio: w, marco: MAR, nx: 2});
    ventana('der', 6, 8, y + 0.72, y + 2.42, XE, {vidrio: w, marco: MAR, nx: 2});
    ventana('der', 9.3, 10.2, y + 1.3, y + 2.42, XE, {vidrio: 0x71828a, marco: MAR});
    ventana('der', 11.4, 13.2, y + 0.72, y + 2.42, XE, {vidrio: v, marco: MAR, nx: 2});
  }

  // Back facade
  for (let i = 0; i < N; i++) {
    const y = B + i * H;
    const xs = [6.3, 9.2, 15.7, 18.6];
    for (let k = 0; k < xs.length; k++) {
      ventana('fondo', xs[k], xs[k] + 2.2, y + 0.72, y + 2.42, ZF, {vidrio: (i + k) % 3 === 0 ? 0xa3b0b3 : 0x64798b, marco: MAR, nx: 2});
    }
    if (i > 0) ventana('fondo', 12.8, 14.3, y + 1.1, y + 2.42, ZF, {vidrio: 0x71828a, marco: MAR, nx: 2});
  }
  // Rear entrance
  ventana('fondo', 12.5, 14.6, 0.05, 2.5, ZF, {vidrio: 0x3f4c52, marco: OSC, nx: 2});
  caja(12.1, 15, 2.6, 2.8, ZF, ZF + 0.08, 'concreto', CON);
}
