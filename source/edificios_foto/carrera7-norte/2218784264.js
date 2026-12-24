export const medidas = { ancho: 20.4, fondo: 23.2, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5735a, BR2 = 0xa5634b, BRS = 0x9c5f49, GR = 0x8b9c68, GR2 = 0x75875a;
  const CREMA = 0xcdc3ac, ORO = 0x9c8751, OSC = 0x3a352c, GRIS = 0x8a8681, ROJO = 0x9a5145;
  const CLARO = 0xd3dadd, CORT = 0x77777f, NEGRO = 0x23262a;
  const R = 20.3, L = 4.8, B = 3.4, H = 2.75, FZ = 15, BZ = 22;

  // ---------- Low left volume with terrace ----------
  caja(0, 4.0, 0, 4.6, 0, BZ, 'ladrillo', BR);
  caja(4.0, L, B, 4.6, 0, FZ, 'ladrillo', BR);
  techo(0.05, L, 0.05, FZ, 4.62, 'concreto', ROJO);
  caja(0, L, 4.6, 4.72, 0, 0.2, 'ladrillo', BR2);
  baranda('frente', 0.05, L, 4.72, 0.1, {alto: 1.35, color: 0x6e6040, cada: 0.2});
  baranda('izq', 0.1, BZ - 0.1, 4.6, 0.08, {alto: 1.35, color: 0x6e6040, cada: 0.35});

  // window and gold metal door
  ventana('frente', 1.05, 2.05, 1.45, 3.2, 0, {vidrio: 0x4b4f49, marco: ORO, nx: 4, ny: 6, grosor: 0.05});
  ventana('frente', 2.05, 3.35, 2.85, 3.2, 0, {vidrio: 0x4b4f49, marco: ORO, nx: 5, ny: 1, grosor: 0.05});
  caja(2.08, 3.32, 0.6, 2.85, -0.06, 0, 'metal', ORO);
  ventana('frente', 2.3, 3.1, 1.75, 2.7, -0.06, {vidrio: 0x5c5a4c, marco: 0xb09a60, nx: 5, ny: 2, grosor: 0.04, saliente: 0.03});
  caja(2.3, 2.66, 0.8, 1.55, -0.09, -0.06, 'metal', 0xb09a60);
  caja(2.74, 3.1, 0.8, 1.55, -0.09, -0.06, 'metal', 0xb09a60);
  for (let i = 0; i < 3; i++) caja(1.9, 3.5, 0, 0.6 - i * 0.2, -0.35 - i * 0.3, -i * 0.3, 'liso', ROJO);

  // ---------- Ground floor, recessed ----------
  caja(4.0, 6.3, 0, B, 2.4, FZ, 'ladrillo', BRS);
  caja(6.3, R, 0, B, 1.8, FZ, 'ladrillo', BR);
  caja(4.0, R, 0, 4.2, FZ, BZ, 'ladrillo', BR2);
  techo(4.0, R, FZ, BZ, 4.22, 'concreto', GRIS);
  // entrance steps and doorway
  for (let i = 0; i < 6; i++) caja(4.0, 6.3, 0, 0.15 * (i + 1), i * 0.28, 2.4, 'liso', i % 2 ? ROJO : 0xa85d4e);
  pano('frente', 4.15, 6.15, 0.9, 3.3, 2.37, 'liso', 0xb9b3a5);
  ventana('frente', 4.7, 6.0, 0.9, 3.0, 2.36, {vidrio: 0x24221f, marco: OSC, nx: 2, ny: 1});
  // wrought iron arch above entrance
  caja(4.0, 6.3, 2.62, 2.68, 0.05, 0.1, 'metal', CREMA);
  for (let i = 0; i < 10; i++) {
    const a = Math.PI * i / 10, b = Math.PI * (i + 1) / 10;
    const xa = 5.15 - 1.1 * Math.cos(a), xb = 5.15 - 1.1 * Math.cos(b);
    const ya = 2.66 + 0.68 * Math.sin(a), yb = 2.66 + 0.68 * Math.sin(b);
    cuad([xa, ya, 0.07], [xb, yb, 0.07], [xb, yb + 0.05, 0.07], [xa, ya + 0.05, 0.07], 'metal', CREMA);
    if (i > 0) cuad([5.13, 2.66, 0.08], [5.17, 2.66, 0.08], [xa + 0.02, ya, 0.08], [xa - 0.02, ya, 0.08], 'metal', CREMA);
  }
  // wall between entrance and restaurant, end wall, terrace platform
  caja(6.3, 6.6, 0, B, 0, 1.8, 'ladrillo', BR);
  caja(R - 0.35, R, 0, B, 0, 1.8, 'ladrillo', BR);
  caja(6.6, R - 0.35, 0, 0.6, 0, 1.8, 'liso', ROJO);
  caja(11.3, 11.6, 0.6, B, 0.9, 1.2, 'ladrillo', BR2);
  caja(15.6, 15.95, 0.6, B, 0.9, 1.25, 'ladrillo', BR2);
  // restaurant front
  ventana('frente', 6.8, 8.1, 0.6, 3.1, 1.8, {vidrio: 0x25231f, marco: OSC, nx: 2, ny: 1});
  ventana('frente', 8.3, 11.1, 1.6, 3.1, 1.8, {vidrio: NEGRO, marco: OSC, nx: 3, ny: 1});
  caja(8.3, 11.1, 2.05, 3.2, 1.6, 1.8, 'liso', 0xe2832f);
  aviso('frente', 8.3, 11.1, 2.85, 3.2, 1.59, 'RESTAURANTE', {fondo: 0x2b5c9b, tinta: 0xd83a2c});
  aviso('frente', 8.3, 11.1, 2.42, 2.85, 1.59, 'SERVICIO A DOMICILIO', {fondo: 0xe8913a, tinta: 0x2f6b35});
  aviso('frente', 8.3, 11.1, 2.05, 2.42, 1.59, 'RESTAURANTE', {fondo: 0xe9eef2, tinta: 0x2a78bd});
  ventana('frente', 11.8, 13.4, 1.6, 3.1, 1.8, {vidrio: NEGRO, marco: OSC, nx: 2, ny: 1});
  ventana('frente', 13.6, 15.4, 0.6, 3.1, 1.8, {vidrio: NEGRO, marco: OSC, nx: 2, ny: 1});
  aviso('frente', 13.9, 15.1, 2.3, 2.65, 1.7, '2179412', {fondo: 0x1c1c1c, tinta: 0xf2f2f2});
  ventana('frente', 16.4, 19.6, 1.2, 3.15, 1.8, {vidrio: 0x59605a, marco: 0x6f6a50, nx: 10, ny: 2, grosor: 0.05});

  // ---------- Main tower ----------
  const TOP = 14.4, Y5 = B + 3 * H;
  caja(L, R, B, Y5 + 0.9, 0, FZ, 'ladrillo', BR);
  caja(L, 19.0, Y5 + 0.9, TOP, 0, FZ, 'ladrillo', BR);
  caja(19.0, R - 0.35, Y5 + 0.9, TOP, 0, 0.35, 'ladrillo', BR);
  // cream soffit of the overhang
  cuad([4.0, B - 0.01, 0], [R, B - 0.01, 0], [R, B - 0.01, 2.4], [4.0, B - 0.01, 2.4], 'liso', CREMA);
  caja(L, R, B - 0.02, B + 0.12, -0.04, 0, 'concreto', 0xb9ab8c);
  // left roof and parapets
  techo(L, 16, 0, FZ, TOP + 0.02, 'concreto', GRIS);
  caja(L, 16, TOP, 14.85, 0, 0.2, 'ladrillo', BR2);
  caja(L, L + 0.2, TOP, 14.85, 0.2, FZ, 'ladrillo', BR2);
  caja(L, 16, TOP, 14.85, FZ - 0.2, FZ, 'ladrillo', BR2);
  caja(7.5, 10.5, TOP, 16.2, 8, 11.5, 'ladrillo', BR2);
  techo(7.5, 10.5, 8, 11.5, 16.22, 'concreto', GRIS);

  // toothed brick corners
  for (let y = B + 0.25; y < TOP - 0.2; y += 0.3) {
    caja(L, L + 0.28, y, y + 0.15, -0.09, 0, 'ladrillo', BR2);
    if (y < Y5 + 0.7) caja(R - 0.28, R, y, y + 0.15, -0.09, 0, 'ladrillo', BR2);
  }

  // front windows
  for (let k = 0; k < 4; k++) {
    const y0 = B + k * H + 1.05, y1 = y0 + 1.5;
    const v = k === 0 ? CORT : (k === 3 ? 0x8d979c : CLARO);
    const o = {vidrio: v, marco: 0x5d5a45, grosor: 0.06};
    ventana('frente', 5.9, 7.55, y0, y1, 0, o);
    ventana('frente', 7.55, 8.2, y0, y1, 0, {vidrio: v, marco: 0x5d5a45, grosor: 0.06, nx: 1, ny: 2});
    ventana('frente', 8.2, 9.9, y0, y1, 0, o);
    caja(5.8, 10.0, y0 - 0.1, y0, -0.08, 0, 'ladrillo', BR2);
    const w = k < 2 ? 0xb9c0bb : 0x7f8b90;
    ventana('frente', 16.4, 17.6, y0, y1, 0, {vidrio: w, marco: 0x5d5a45, nx: 2, ny: 1, grosor: 0.06});
    caja(16.3, 17.7, y0 - 0.1, y0, -0.08, 0, 'ladrillo', BR2);
    if (k < 2) {
      ventana('frente', 18.2, 19.5, y0, y1, 0, {vidrio: k ? 0xa88f80 : 0xa9afac, marco: 0x5d5a45, nx: 2, ny: 1, grosor: 0.06});
      caja(18.1, 19.6, y0 - 0.1, y0, -0.08, 0, 'ladrillo', BR2);
    }
  }
  aviso('frente', 16.55, 16.95, B + 1.35, B + 2.2, -0.07, 'SE ARRIENDA', {fondo: 0xeee6d6, tinta: 0xd2622c});

  // ---------- Two green faceted shafts ----------
  const torre = (x0, x1, top) => {
    const xa = x0 + 0.65, xb = x1 - 0.3, z = -1.0, y0 = B - 0.05;
    caja(x0, x1, y0, top, 0, 0.9, 'liso', GR);
    cuad([x0, y0, 0], [xa, y0, z], [xa, top, z], [x0, top, 0], 'liso', GR);
    cuad([xa, y0, z], [xb, y0, z], [xb, top, z], [xa, top, z], 'liso', 0x94a570);
    cuad([xb, y0, z], [x1, y0, 0], [x1, top, 0], [xb, top, z], 'liso', GR2);
    cuad([x0, y0, 0], [xa, y0, z], [xb, y0, z], [x1, y0, 0], 'liso', CREMA);
    cuad([x0, top, 0], [xa, top, z], [xb, top, z], [x1, top, 0], 'concreto', GRIS);
    techo(x0, x1, 0, 0.9, top + 0.01, 'concreto', GRIS);
    caja(xa - 0.05, xb + 0.05, top - 0.15, top + 0.08, z - 0.05, 0.9, 'concreto', 0x8f7f69);
    for (let k = 1; k < 5; k++) {
      const y = B + k * H - 0.1;
      caja(xa, xb, y, y + 0.04, z - 0.015, z, 'liso', GR2);
    }
  };
  torre(11.3, 13.65, 15.5);
  torre(13.65, 15.95, 16.0);

  // ---------- Right top floor: recessed gallery, eave, sloped roof ----------
  techo(19.0, R, 0.35, FZ, Y5 + 0.92, 'concreto', ROJO);
  caja(R - 0.35, R, Y5 + 0.9, TOP, FZ - 0.3, FZ, 'ladrillo', BR);
  caja(R - 0.2, R, Y5 + 0.9, TOP, 7.3, 7.6, 'ladrillo', BR);
  pano('der', 0.35, FZ - 0.3, Y5 + 0.92, TOP, 19.01, 'liso', 0xd8d2c4);
  ventana('der', 0.5, 3.4, Y5 + 1.0, TOP - 0.15, 19.02, {vidrio: 0x3f474c, marco: OSC, nx: 3, ny: 1});
  ventana('der', 5.6, 8.4, Y5 + 1.1, TOP - 0.25, 19.02, {vidrio: 0x3f474c, marco: OSC, nx: 3, ny: 1});
  ventana('der', 10.2, 13.2, Y5 + 1.1, TOP - 0.25, 19.02, {vidrio: 0x3f474c, marco: OSC, nx: 3, ny: 1});
  caja(15.95, R + 0.05, TOP, 14.9, -0.15, FZ, 'ladrillo', BR2);
  cuad([19.0, TOP - 0.01, 0], [R, TOP - 0.01, 0], [R, TOP - 0.01, FZ], [19.0, TOP - 0.01, FZ], 'liso', 0xd8d2c4);
  techo(15.95, R, 0, FZ, 14.92, 'concreto', GRIS);
  caja(16.0, 17.4, 14.9, 16.75, 1.2, 14, 'ladrillo', BR2);
  caja(15.95, 17.5, 16.75, 16.88, 1.1, 14.1, 'concreto', 0x9b8a72);
  cuad([20.0, 14.95, 1.2], [20.0, 14.95, 14], [17.4, 16.75, 14], [17.4, 16.75, 1.2], 'metal', 0xc9c6a8);
  for (const z of [1.2, 14])
    cuad([17.4, 14.9, z], [20.0, 14.9, z], [20.0, 14.96, z], [17.4, 16.75, z], 'ladrillo', BR2);
  for (let i = 0; i <= 32; i++) {
    const z = 1.2 + i * 0.395;
    cuad([20.0, 14.98, z], [20.0, 14.98, z + 0.12], [17.4, 16.78, z + 0.12], [17.4, 16.78, z], 'metal', 0x9d9b80);
  }

  // ---------- Right side ----------
  for (let k = 0; k < 3; k++) {
    const y0 = B + k * H + 1.05;
    const o = {vidrio: 0x59646c, marco: OSC, nx: 2, ny: 1};
    if (k === 2) ventana('der', 4.0, 5.1, y0 + 0.2, y0 + 1.35, R, o);
    ventana('der', 7.6, 9.4, y0, y0 + 1.45, R, o);
    ventana('der', 11.6, 13.4, y0, y0 + 1.45, R, o);
  }
  ventana('der', 5.5, 8.7, 1.1, 2.9, R, {vidrio: 0x4b5250, marco: OSC, nx: 6, ny: 2});
  ventana('der', 11, 13, 1.1, 2.9, R, {vidrio: 0x4b5250, marco: OSC, nx: 4, ny: 2});

  // ---------- Left side of the tower, above the terrace ----------
  for (let k = 0; k < 4; k++) {
    const y0 = B + k * H + (k ? 1.05 : 1.5);
    ventana('izq', 6.2, 7.2, y0, B + k * H + 2.5, L, {vidrio: 0x5d676c, marco: OSC, nx: 2, ny: 1});
    ventana('izq', 10.6, 12.2, y0, B + k * H + 2.5, L, {vidrio: 0x5d676c, marco: OSC, nx: 2, ny: 1});
  }

  // ---------- Back ----------
  rejilla(L + 0.4, R - 1.4, B + H, TOP, 4, 3, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.7, a1 - 0.7, y0 + 1.0, y0 + 2.4, FZ, {vidrio: 0x78848a, marco: OSC, nx: 2, ny: 1});
  });
  for (let i = 0; i < 4; i++) {
    const a = 5.5 + i * 3.7;
    ventana('fondo', a, a + 2.0, 4.6, 5.9, FZ, {vidrio: 0x78848a, marco: OSC, nx: 2, ny: 1});
    ventana('fondo', a, a + 2.0, 1.1, 2.7, BZ, {vidrio: 0x5d676c, marco: OSC, nx: 2, ny: 1});
  }
  baranda('fondo', 0.1, R - 0.05, 4.2, BZ - 0.1, {alto: 1.4, color: 0x4a4438, cada: 0.3});
  baranda('der', FZ, BZ - 0.1, 4.2, R - 0.08, {alto: 1.4, color: 0x4a4438, cada: 0.3});

  // ---------- Projecting blade sign and wall lamp ----------
  caja(8.4, 8.55, 2.95, 4.75, -0.95, -0.15, 'metal', 0xc5c9cc);
  caja(8.45, 8.5, 4.45, 4.52, -0.2, 0, 'metal', OSC);
  caja(8.45, 8.5, 3.6, 3.67, -0.2, 0, 'metal', OSC);
  aviso('izq', -0.9, -0.2, 3.05, 4.65, 8.39, 'RESTAURANTE', {fondo: 0x9fa6ac, tinta: 0xc2452f});
  aviso('der', -0.9, -0.2, 3.05, 4.65, 8.56, 'RESTAURANTE', {fondo: 0xd5dadd, tinta: 0xc2452f});
  caja(4.62, 4.78, 3.75, 3.98, -0.18, 0, 'metal', NEGRO);
}
