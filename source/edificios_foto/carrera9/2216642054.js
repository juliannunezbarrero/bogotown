export const medidas = { ancho: 5.1, fondo: 15.1, alto: 6.56 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e5e1, VERDE = 0x1f8a57, VERDECLARO = 0x7fbfa0, CREMA = 0xd9c9a6;
  const VIDRIO = 0x2b3136, MARCO = 0xb9bcbd, ROJO = 0xb5443f, CLARO = 0xdedcd8, GRIS = 0x8d9092;
  const XI = 0.45, XD = 4.95, ZF = 0.12, ZB = 15.1, H = 6.5, HR = 6.0;

  // Main volume
  caja(XI, XD, 0, HR, ZF, ZB, 'liso', BLANCO);

  // Parapets, coping and roof
  caja(XI, XD, HR, H, 0, 0.2, 'liso', BLANCO);
  caja(XI, XD, HR, H, ZB - 0.18, ZB, 'liso', BLANCO);
  caja(XI, XI + 0.18, HR, H, 0.2, ZB - 0.18, 'liso', BLANCO);
  caja(XD - 0.18, XD, HR, H, 0.2, ZB - 0.18, 'liso', BLANCO);
  caja(XI - 0.03, XD + 0.03, H, H + 0.06, 0, 0.23, 'metal', 0xc9cac8);
  caja(XI - 0.03, XD + 0.03, H, H + 0.06, ZB - 0.21, ZB, 'metal', 0xc9cac8);
  caja(XI - 0.03, XI + 0.21, H, H + 0.06, 0.23, ZB - 0.21, 'metal', 0xc9cac8);
  caja(XD - 0.21, XD + 0.03, H, H + 0.06, 0.23, ZB - 0.21, 'metal', 0xc9cac8);
  techo(XI + 0.18, XD - 0.18, 0.2, ZB - 0.18, HR + 0.02, 'concreto', 0x8f8d88);
  caja(2.0, 3.0, HR, HR + 0.45, 9.0, 9.9, 'metal', 0xb4b6b5);
  caja(2.0, 3.0, HR, HR + 0.45, 11.0, 11.9, 'metal', 0xb4b6b5);

  // MAIN FACADE: white frame around the recessed curtain wall
  const gx0 = 0.6, gx1 = 4.45, gy0 = 0.3, gy1 = 5.3;
  caja(XI, gx0, 0, HR, 0, ZF, 'liso', BLANCO);
  caja(gx1, XD, 0, HR, 0, ZF, 'liso', BLANCO);
  caja(gx0, gx1, gy1, HR, 0, ZF, 'liso', BLANCO);
  caja(gx0, gx1, 0, gy0, 0, ZF, 'concreto', 0xa9a8a3);
  ventana('frente', gx0, gx1, gy0, gy1, ZF, {vidrio: VIDRIO, marco: MARCO, grosor: 0.06, saliente: 0.08});
  const nc = 4, nf = 5;
  for (let i = 1; i < nc; i++) {
    const x = gx0 + (gx1 - gx0) * i / nc;
    caja(x - 0.02, x + 0.02, gy0, gy1, 0.045, ZF, 'metal', MARCO);
  }
  for (let j = 1; j < nf; j++) {
    const y = gy0 + (gy1 - gy0) * j / nf;
    caja(gx0, gx1, y - 0.02, y + 0.02, 0.05, ZF, 'metal', MARCO);
  }

  // Star decal on the glass
  const cx = (gx0 + gx1) / 2, cy = 2.98, R = 1.55;
  const N = 32;
  const pc = (i, r, z) => {
    const a = Math.PI / 2 + i * 2 * Math.PI / N;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a), z];
  };
  for (let i = 0; i < N; i += 2) {
    cuad([cx, cy, 0.1], pc(i, R, 0.1), pc(i + 1, R, 0.1), pc(i + 2, R, 0.1), 'liso', ROJO);
  }
  const ps = (k, r) => {
    const a = Math.PI / 2 + k * Math.PI / 5;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a), 0.085];
  };
  for (let k = 0; k < 10; k += 2) {
    cuad([cx, cy, 0.085], ps(k - 1, 0.62), ps(k, 1.48), ps(k + 1, 0.62), 'liso', CLARO);
  }
  // Red T inside the star
  pano('frente', cx - 0.38, cx + 0.38, cy + 0.2, cy + 0.36, 0.07, 'liso', ROJO);
  pano('frente', cx - 0.38, cx - 0.29, cy + 0.08, cy + 0.2, 0.07, 'liso', ROJO);
  pano('frente', cx + 0.29, cx + 0.38, cy + 0.08, cy + 0.2, 0.07, 'liso', ROJO);
  pano('frente', cx - 0.09, cx + 0.09, cy - 0.42, cy + 0.2, 0.07, 'liso', ROJO);
  pano('frente', cx - 0.19, cx + 0.19, cy - 0.5, cy - 0.41, 0.07, 'liso', ROJO);

  // TEXACO lettering across the bottom of the glass
  const LW = 0.43, LP = 0.53, LY = 0.46, LH = 0.66, G = 0.12, ZL = 0.075;
  const lx = cx - (5 * LP + LW) / 2;
  const barra = (n, a, b, c, d) =>
    pano('frente', lx + n * LP + a, lx + n * LP + b, LY + c, LY + d, ZL, 'liso', CLARO);
  const trazo = (n, xa, ya, xb, yb) => {
    const o = lx + n * LP;
    cuad([o + xa, LY + ya, ZL], [o + xa + G, LY + ya, ZL],
         [o + xb + G, LY + yb, ZL], [o + xb, LY + yb, ZL], 'liso', CLARO);
  };
  barra(0, 0, LW, LH - G, LH);
  barra(0, (LW - G) / 2, (LW + G) / 2, 0, LH - G);
  barra(1, 0, G, 0, LH);
  barra(1, G, LW, LH - G, LH);
  barra(1, G, LW - 0.05, (LH - G) / 2, (LH + G) / 2);
  barra(1, G, LW, 0, G);
  trazo(2, 0, 0, LW - G, LH);
  trazo(2, LW - G, 0, 0, LH);
  trazo(3, 0, 0, (LW - G) / 2, LH);
  trazo(3, LW - G, 0, (LW - G) / 2, LH);
  barra(3, 0.1, LW - 0.1, 0.15, 0.25);
  barra(4, 0, G, 0.05, LH - 0.05);
  barra(4, 0.05, LW, LH - G, LH);
  barra(4, 0.05, LW, 0, G);
  barra(5, 0, G, 0.05, LH - 0.05);
  barra(5, LW - G, LW, 0.05, LH - 0.05);
  barra(5, 0.05, LW - 0.05, LH - G, LH);
  barra(5, 0.05, LW - 0.05, 0, G);

  // LEFT SIDE: storefront facing the filling station
  const op = (nx, ny) => ({vidrio: 0x46525a, marco: 0xd3d5d4, grosor: 0.06, saliente: 0.05, nx: nx, ny: ny});
  ventana('izq', 0.4, 3.95, 3.2, 5.35, XI, op(3, 2));
  ventana('izq', 4.4, 7.3, 3.2, 5.35, XI, op(3, 2));
  ventana('izq', 0.4, 2.1, 0.3, 2.5, XI, op(2, 3));
  ventana('izq', 2.25, 3.95, 0.05, 2.5, XI, op(2, 1));
  ventana('izq', 4.4, 7.3, 0.3, 2.5, XI, op(3, 3));
  // Door handles
  caja(XI - 0.09, XI, 0.95, 1.35, 3.0, 3.04, 'metal', 0xd8d8d8);
  caja(XI - 0.09, XI, 0.95, 1.35, 3.16, 3.2, 'metal', 0xd8d8d8);
  // Service door and rear opening
  caja(XI - 0.04, XI, 0, 2.2, 8.2, 9.2, 'metal', 0xc4c6c5);
  pano('izq', 8.28, 9.12, 0.05, 2.12, XI - 0.05, 'metal', 0xdadbd8);
  ventana('izq', 10.4, 11.8, 1.1, 2.3, XI, op(2, 1));
  // Base strip
  caja(XI - 0.03, XI, 0, 0.2, 0.12, 2.2, 'concreto', 0x9b9a96);
  caja(XI - 0.03, XI, 0, 0.2, 4.0, 8.15, 'concreto', 0x9b9a96);
  caja(XI - 0.03, XI, 0, 0.2, 9.25, ZB, 'concreto', 0x9b9a96);

  // Light sloping canopy with metal brackets
  const cz0 = 0.15, cz1 = 10.0;
  caja(XI - 0.05, XI, 2.9, 2.98, cz0, cz1, 'metal', GRIS);
  caja(0.0, 0.05, 2.68, 2.76, cz0, cz1, 'metal', GRIS);
  cuad([0.0, 2.77, cz0], [XI, 2.98, cz0], [XI, 2.98, cz1], [0.0, 2.77, cz1], 'metal', 0xc3c9ca);
  for (let i = 0; i <= 10; i++) {
    const z = cz0 + (cz1 - cz0 - 0.04) * i / 10;
    caja(0.02, XI, 2.68, 2.73, z, z + 0.04, 'metal', GRIS);
    cuad([0.03, 2.7, z + 0.02], [0.03, 2.76, z + 0.02],
         [XI, 2.96, z + 0.02], [XI, 2.7, z + 0.02], 'metal', GRIS);
  }

  // RIGHT SIDE: projecting green lower wall, pale upper wall
  caja(XD, 5.1, 0, 4.2, 0.3, ZB, 'liso', VERDE);
  caja(XD, 5.1, 4.2, 4.26, 0.3, ZB, 'metal', 0x2c6e4c);
  pano('der', 0.3, 5.5, 4.26, H, XD + 0.012, 'liso', VERDECLARO);
  pano('der', 5.5, 6.7, 4.26, H, XD + 0.012, 'liso', CREMA);
  pano('der', 6.7, ZB, 4.26, H, XD + 0.012, 'concreto', 0xc9c5ba);

  // BACK: plain wall with small service windows
  ventana('fondo', 1.2, 2.3, 3.9, 4.9, ZB - 0.06, op(2, 1));
  ventana('fondo', 3.0, 4.1, 3.9, 4.9, ZB - 0.06, op(2, 1));
  pano('fondo', 1.2, 2.3, 3.9, 4.9, ZB - 0.002 + 0.002, 'vidrio', 0x46525a);
  pano('fondo', 3.0, 4.1, 3.9, 4.9, ZB, 'vidrio', 0x46525a);
}
