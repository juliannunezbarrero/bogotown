export const medidas = { ancho: 20, fondo: 29.6, alto: 18.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8664a, BR2 = 0x96583f, CR = 0xd8ccb0, CR2 = 0xe2dccd, PI = 0xc9b893;
  const GL = 0x55656e, GD = 0x2c3437, MA = 0xc4c8c8, ME = 0xaab0b3, MD = 0x5b3a26, GR = 0x8b8b86;
  const VE = 0x3f5a30, OS = 0x4a4d50;
  const XL = 3.1, XR = 20, A = 4.6, B = 18.4, F = 29.6;
  const T = 15.7, P = 16.2, SB = 2.95;
  const pisos = [3.6, 6.65, 9.7, 12.75];
  const bajo = (x0, x1, z0, z1, y, m, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);

  // ---------- Ground floor volumes ----------
  caja(XL, XR, 0, SB, 4.5, F, 'ladrillo', BR);
  caja(11.3, B, 0, SB, 2.5, 4.5, 'concreto', PI);
  caja(A, B, 0, 0.1, 0.05, 4.5, 'concreto', 0xb5a68c);

  // ---------- Brick side bodies ----------
  caja(XL, A, 0, SB, 0, 1.6, 'ladrillo', BR);
  caja(XL + 0.25, A, 0, SB, 1.6, 4.5, 'ladrillo', BR2);
  caja(XL, A, SB, 12.9, 0, F, 'ladrillo', BR);
  bajo(XL, A, 1.6, 3.9, SB - 0.01, 'liso', CR);
  // top storey with the corner opening on the left side
  caja(XL, A, 12.9, T, 0, 1.6, 'ladrillo', BR);
  caja(XL, A, 12.9, T, 3.6, F, 'ladrillo', BR);
  caja(XL, A, 15.1, T, 1.6, 3.6, 'ladrillo', BR);
  bajo(XL, A, 1.6, 3.6, 15.09, 'liso', CR);
  pano('izq', 1.6, 3.6, 12.9, 15.1, A - 0.02, 'ladrillo', BR2);
  ventana('izq', 1.9, 3.3, 12.95, 14.9, A - 0.03, {vidrio: GL, marco: MA, nx: 2});
  // right brick body
  caja(B, XR, 0, T, 0, F, 'ladrillo', BR);

  // ---------- Recessed centre and rear body ----------
  caja(A, B, SB, T, 1.5, 6, 'liso', CR2);
  caja(A, B, SB, T, 6, F, 'ladrillo', BR);
  bajo(A, B, 1.5, 4.5, SB - 0.01, 'liso', CR2);
  // brick beam over the top balcony
  caja(A, B, 15.2, T, 0, 1.5, 'ladrillo', BR);
  bajo(A, B, 0, 1.5, 15.19, 'liso', CR);

  // Full-height cream shaft, rising above the roof
  caja(14.5, 16.5, SB, 15.2, 1.25, 1.5, 'concreto', CR2);
  caja(14.5, 16.5, T, 18.4, 1.3, 4.3, 'concreto', CR);
  caja(14.42, 16.58, 18.35, 18.5, 1.22, 4.38, 'concreto', CR2);

  // ---------- Bar railings ----------
  const rejaF = (x0, x1, y, z, n) => {
    for (let k = 0; k < 6; k++) {
      const yy = y + 0.14 + k * 0.17, t = k === 5 ? 0.06 : 0.025;
      caja(x0, x1, yy, yy + t, z, z + (k === 5 ? 0.06 : 0.03), 'metal', ME);
    }
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.05) * i / n;
      caja(x, x + 0.05, y, y + 1.0, z, z + 0.05, 'metal', ME);
    }
  };
  const rejaL = (z0, z1, y, x, n) => {
    for (let k = 0; k < 6; k++) {
      const yy = y + 0.14 + k * 0.17, t = k === 5 ? 0.06 : 0.025;
      caja(x, x + (k === 5 ? 0.06 : 0.03), yy, yy + t, z0, z1, 'metal', ME);
    }
    for (let i = 0; i <= n; i++) {
      const z = z0 + (z1 - z0 - 0.05) * i / n;
      caja(x, x + 0.05, y, y + 1.0, z, z + 0.05, 'metal', ME);
    }
  };

  // ---------- Balconies and main windows ----------
  const X0 = 4.5, X1 = 18.45, ZB = -1.2;
  pisos.forEach((s, i) => {
    caja(X0, X1, s - 0.65, s, ZB, 1.5, 'concreto', i === 0 ? CR2 : CR);
    bajo(X0, X1, ZB, 1.5, s - 0.66, 'liso', CR2);
    techo(X0 + 0.1, X1 - 0.1, ZB + 0.1, 1.5, s + 0.01, 'concreto', 0xa99a80);
    if (i === 0 || i === 3) {
      rejaF(X0 + 0.05, X1 - 0.05, s, ZB + 0.06, 12);
      rejaL(ZB + 0.06, 0, s, X0 + 0.05, 1);
      rejaL(ZB + 0.06, 0, s, X1 - 0.11, 1);
    } else {
      baranda('frente', X0 + 0.05, X1 - 0.05, s, ZB + 0.08, {alto: 1.05, color: ME, vidrio: 0x9fb6c4});
      baranda('izq', ZB + 0.08, 0, s, X0 + 0.08, {alto: 1.05, color: ME, vidrio: 0x9fb6c4});
      baranda('der', ZB + 0.08, 0, s, X1 - 0.08, {alto: 1.05, color: ME, vidrio: 0x9fb6c4});
    }
    const y0 = s + 0.03, y1 = s + 2.33;
    const v = i === 0 ? 0x4a4744 : GL;
    ventana('frente', 4.7, 7.6, y0, y1, 1.5, {vidrio: GL, marco: MA, nx: 3});
    ventana('frente', 7.85, 11.0, y0, y1, 1.5, {vidrio: GL, marco: MA, nx: 3});
    ventana('frente', 11.35, 14.4, y0, y1, 1.5, {vidrio: v, marco: MA, nx: 2});
    ventana('frente', 16.6, 18.3, y0, y1, 1.5, {vidrio: v, marco: MA, nx: 2});
  });
  // planters behind the top railing
  for (let k = 0; k < 9; k++) {
    const x = 4.8 + k * 1.5;
    const h = 0.55 + ((k * 7) % 4) * 0.12;
    caja(x, x + 1.35, 12.75, 13.05, -0.95, -0.55, 'concreto', 0x9a7a60);
    caja(x + 0.05, x + 1.3, 13.05, 13.05 + h, -0.98, -0.5, 'liso', k % 2 ? VE : 0x4c6a38);
  }
  // railing of the side opening
  rejaL(1.6, 3.6, 12.9, XL + 0.05, 2);

  // ---------- Ground floor: garage ----------
  const persiana = (x0, x1) => {
    caja(x0 - 0.12, x1 + 0.12, 0.1, 2.75, 4.4, 4.5, 'liso', MD);
    pano('frente', x0, x1, 0.1, 2.62, 4.38, 'metal', GR);
    for (let k = 0; k < 14; k++) {
      const y = 0.18 + k * 0.175;
      caja(x0, x1, y, y + 0.09, 4.33, 4.39, 'metal', 0xb0b0aa);
    }
  };
  pano('frente', A, 6.1, 0.1, SB, 4.48, 'concreto', PI);
  persiana(6.3, 8.6);
  persiana(8.9, 11.1);
  // side shutter behind the corner pier
  pano('izq', 1.8, 3.7, 0, 2.6, XL + 0.23, 'metal', GR);
  for (let k = 0; k < 13; k++) {
    const y = 0.08 + k * 0.19;
    caja(XL + 0.17, XL + 0.24, y, y + 0.09, 1.8, 3.7, 'metal', 0x9c9c96);
  }
  // wall lamp on the left pier
  caja(3.75, 4.05, 2.1, 2.45, -0.2, 0, 'metal', 0x54433a);

  // ---------- Ground floor: lobby ----------
  ventana('frente', 11.45, 14.2, 0.15, 2.8, 2.5, {vidrio: GD, marco: 0x3a3632, nx: 2});
  ventana('izq', 2.65, 4.3, 0.15, 2.8, 11.3, {vidrio: GD, marco: 0x3a3632});
  caja(14.3, 15.55, 0.1, SB, 2.25, 2.5, 'concreto', 0xd6c6a2);
  aviso('frente', 14.45, 15.4, 1.5, 2.25, 2.22, 'BARI', {fondo: 0xb9b5a8, tinta: 0x4c4a46});
  // stone joints
  for (let k = 1; k < 5; k++) {
    pano('frente', 15.55, 16.0, 0.1 + k * 0.57, 0.12 + k * 0.57, 2.485, 'liso', 0x9c8c6c);
    pano('frente', 17.9, B, 0.1 + k * 0.57, 0.12 + k * 0.57, 2.485, 'liso', 0x9c8c6c);
  }
  // entrance: timber frame, glass leaf, steel handle
  caja(16.0, 16.22, 0.1, 2.6, 2.38, 2.5, 'liso', MD);
  caja(17.68, 17.9, 0.1, 2.6, 2.38, 2.5, 'liso', MD);
  caja(16.22, 17.68, 2.45, 2.6, 2.38, 2.5, 'liso', MD);
  ventana('frente', 16.22, 17.68, 0.12, 2.45, 2.48, {vidrio: GD, marco: ME, grosor: 0.04, saliente: 0.04});
  caja(17.4, 17.44, 0.4, 2.1, 2.36, 2.48, 'metal', 0xd0d4d6);
  caja(15.9, 18.0, 0.1, 0.18, 0.3, 2.5, 'concreto', 0xc6bba6);

  // ---------- Low left wing, set back ----------
  caja(0.1, XL, 0, 3.2, 3.9, F, 'ladrillo', BR);
  caja(0.1, XL, 3.2, 3.32, 3.9, F, 'concreto', 0xa88b72);
  caja(0.1, 0.4, 0, 3.2, 3.78 + 0.13, 4.2, 'ladrillo', BR2);
  pano('frente', 0.75, 2.6, 0.1, 2.5, 3.88, 'ladrillo', BR2);
  techo(0.35, XL, 4.2, F - 0.3, 3.34, 'concreto', 0x8f8a80);

  // ---------- Left side windows ----------
  const zi = [[9.2, 10.6], [14.2, 16.0], [19.4, 21.2], [24.8, 26.4]];
  pisos.forEach((s) => {
    zi.forEach(([a, b]) => {
      ventana('izq', a, b, s + 0.9, s + 2.2, XL, {vidrio: GL, marco: MA, nx: 2});
      caja(XL - 0.08, XL, s + 0.8, s + 0.9, a - 0.08, b + 0.08, 'concreto', CR);
    });
  });

  // ---------- Right side windows (flush with the lot line) ----------
  pisos.forEach((s) => {
    [[8.5, 9.7], [15, 16.6], [22, 23.6]].forEach(([a, b]) => {
      ventana('der', a, b, s + 0.9, s + 2.2, XR - 0.03, {vidrio: GL, marco: MA, nx: 2, saliente: 0.03});
      pano('der', a, b, s + 0.9, s + 2.2, XR - 0.001 + 0.001, 'vidrio', GL);
    });
  });

  // ---------- Rear facade ----------
  pisos.forEach((s) => {
    pano('fondo', XL, XR, s - 0.35, s - 0.05, F, 'concreto', CR);
    rejilla(4.2, 19.0, s + 0.5, s + 2.25, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, F - 0.05, {vidrio: GL, marco: MA, nx: 2, saliente: 0.05});
      pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, F, 'vidrio', GL);
    }, {margenX: 0.45, margenY: 0});
  });
  pano('fondo', 6, 7.2, 0, 2.3, F, 'metal', 0x6a6f70);
  pano('fondo', 9.5, 12.5, 0.9, 2.3, F, 'vidrio', GL);
  pano('fondo', 14, 17, 0.9, 2.3, F, 'vidrio', GL);

  // ---------- Roof ----------
  techo(XL + 0.2, XR - 0.2, 0.2, F - 0.2, T + 0.02, 'concreto', 0x918c83);
  caja(XL, XR, T, P, 0, 0.25, 'ladrillo', BR);
  caja(XL, XR, T, P, F - 0.25, F, 'ladrillo', BR);
  caja(XL, XL + 0.25, T, P, 0.25, F - 0.25, 'ladrillo', BR);
  caja(XR - 0.25, XR, T, P, 0.25, F - 0.25, 'ladrillo', BR);
  caja(XL, XR, P, P + 0.06, 0, 0.3, 'metal', OS);
  caja(XL, XR, P, P + 0.06, F - 0.3, F, 'metal', OS);
  caja(XL, XL + 0.3, P, P + 0.06, 0.3, F - 0.3, 'metal', OS);
  caja(XR - 0.3, XR, P, P + 0.06, 0.3, F - 0.3, 'metal', OS);
  // roof garden along the left edge
  for (let k = 0; k < 12; k++) {
    const z = 5 + k * 1.7;
    const h = 0.95 + ((k * 5) % 4) * 0.16;
    caja(XL + 0.35, XL + 1.15, T, T + h, z, z + 1.5, 'liso', k % 2 ? VE : 0x4c6a38);
  }
  // stair and lift housing, skylights
  caja(10.5, 14.5, T, 18.0, 12, 17, 'ladrillo', BR);
  caja(10.4, 14.6, 18.0, 18.15, 11.9, 17.1, 'concreto', CR);
  pano('frente', 11, 12, T, 17.8, 11.98, 'metal', 0x6a6f70);
  ventana('izq', 13, 15.5, 16.7, 17.6, 10.5, {vidrio: GL, marco: MA, nx: 2});
  caja(7, 9, T, T + 0.35, 19, 22, 'concreto', CR);
  techo(7.12, 8.88, 19.12, 21.88, T + 0.37, 'vidrio', 0x7d929c);
  caja(15.5, 17.5, T, T + 0.35, 20, 23, 'concreto', CR);
  techo(15.62, 17.38, 20.12, 22.88, T + 0.37, 'vidrio', 0x7d929c);
}
