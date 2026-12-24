export const medidas = { ancho: 17.8, fondo: 23.7, alto: 7.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.8, D = 23.7;
  const BLANCO = 0xe6e6e8, MURO = 0xd3d4d7, GRIS = 0x9b9da0, ALU = 0xb4b7b9;
  const VID = 0x39444a, ROJO = 0xb81f2b, PLATA = 0xa9adb3, OSC = 0x55585a;
  const Y0 = 0.45, YT = 3.2, YL = 5.35, YF = 5.95, YA = 7.55, YR = 6.85;
  const G = 0.5; // glazing plane, recessed under the fascia

  // ---------- Massing ----------
  caja(0.05, W - 0.05, 0, YR, G, D - 0.05, 'liso', MURO);
  techo(0.05, W - 0.05, G, D - 0.05, YR + 0.01, 'concreto', 0x8d8e8c);
  caja(0, W, 0, Y0, 0.12, G, 'concreto', 0x8f8d88);

  // White fascia, its soffit and top flashing
  caja(0, W, YF, YA - 0.05, 0, 0.75, 'liso', BLANCO);
  caja(0, W, YA - 0.05, YA, 0, 0.8, 'metal', 0xc3c5c8);
  cuad([0, YF - 0.005, 0], [W, YF - 0.005, 0], [W, YF - 0.005, G], [0, YF - 0.005, G], 'liso', 0xc9cacc);

  // End pillars
  const X0 = 0.42, X1 = 17.25;
  caja(0, X0, 0, YF, 0.06, G, 'liso', BLANCO);
  caja(X1, W, 0, YF, 0.06, G, 'liso', BLANCO);

  // ---------- Main facade: 9 bays, two glass rows and a louvre band ----------
  const N = 9, B = (X1 - X0) / N;
  for (let i = 0; i < N; i++) {
    const a = X0 + i * B, b = a + B;
    const puerta = i < 2;
    ventana('frente', a, b, Y0 + 0.06, YT - 0.05, G, { vidrio: VID, marco: ALU, grosor: puerta ? 0.09 : 0.05, saliente: 0.06 });
    ventana('frente', a, b, YT + 0.05, YL, G, { vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.06 });
    pano('frente', a, b, YL, YF, G - 0.01, 'metal', OSC);
    for (let k = 0; k < 7; k++) {
      const y = YL + 0.05 + k * 0.078;
      caja(a, b, y, y + 0.035, G - 0.07, G, 'metal', 0x85888a);
    }
  }
  for (let i = 0; i <= N; i++) {
    const x = X0 + i * B;
    caja(x - 0.035, x + 0.035, Y0, YF, G - 0.13, G, 'metal', ALU);
  }
  caja(X0, X1, YT - 0.05, YT + 0.05, G - 0.12, G, 'metal', ALU);
  caja(X0, X1, YL - 0.03, YL + 0.03, G - 0.12, G, 'metal', ALU);
  caja(X0, X1, Y0, Y0 + 0.07, G - 0.12, G, 'metal', GRIS);

  // Large entrance leaves in the two left bays
  caja(X0, X0 + 2 * B, YT - 0.17, YT - 0.05, G - 0.15, G, 'metal', 0xc2c4c5);
  caja(X0 + 2 * B - 0.07, X0 + 2 * B + 0.07, Y0, YT, G - 0.15, G, 'metal', 0xc2c4c5);
  caja(X0 + B - 0.13, X0 + B - 0.08, 1.2, 1.9, G - 0.13, G, 'metal', 0x777b7e);
  caja(X0 + B + 0.08, X0 + B + 0.13, 1.2, 1.9, G - 0.13, G, 'metal', 0x777b7e);

  // Small camera on the third mullion
  caja(X0 + 3 * B - 0.06, X0 + 3 * B + 0.06, YL - 0.08, YL + 0.06, G - 0.3, G - 0.1, 'metal', 0x2c2e30);

  // ---------- Raised lettering ----------
  const ZL = -0.09;
  function prisma(pts, color) {
    const f = pts.map(p => [p[0], p[1], ZL]);
    const t = pts.map(p => [p[0], p[1], 0]);
    cuad(f[0], f[1], f[2], f[3], 'liso', color);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(f[i], f[j], t[j], t[i], 'liso', color);
    }
  }
  function bloque(x0, x1, y0, y1, color) {
    prisma([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], color);
  }
  const LY = 6.46, LH = 0.72, LW = 1.16, PASO = 1.26, LX = 5.1, S = 0.13;
  const T = LY + LH;

  // H
  let x = LX;
  bloque(x + 0.1, x + 0.38, LY + S, T - S, ROJO);
  bloque(x + LW - 0.38, x + LW - 0.1, LY + S, T - S, ROJO);
  bloque(x, x + 0.48, LY, LY + S, ROJO);
  bloque(x, x + 0.48, T - S, T, ROJO);
  bloque(x + LW - 0.48, x + LW, LY, LY + S, ROJO);
  bloque(x + LW - 0.48, x + LW, T - S, T, ROJO);
  bloque(x + 0.38, x + LW - 0.38, LY + 0.29, LY + 0.43, ROJO);

  // O
  x = LX + PASO;
  const SEG = 16, cx = x + LW / 2, cy = LY + LH / 2;
  for (let k = 0; k < SEG; k++) {
    const a = k / SEG * Math.PI * 2, b = (k + 1) / SEG * Math.PI * 2;
    const re = LW / 2, he = LH / 2, ri = 0.29, hi = 0.23;
    prisma([
      [cx + re * Math.cos(a), cy + he * Math.sin(a)],
      [cx + re * Math.cos(b), cy + he * Math.sin(b)],
      [cx + ri * Math.cos(b), cy + hi * Math.sin(b)],
      [cx + ri * Math.cos(a), cy + hi * Math.sin(a)]
    ], ROJO);
  }

  // N
  x = LX + PASO * 2;
  bloque(x + 0.12, x + 0.29, LY + S, T - S, ROJO);
  bloque(x + LW - 0.29, x + LW - 0.12, LY + S, T - S, ROJO);
  bloque(x, x + 0.42, LY, LY + S, ROJO);
  bloque(x, x + 0.45, T - S, T, ROJO);
  bloque(x + LW - 0.42, x + LW, T - S, T, ROJO);
  prisma([[x + 0.12, T - S], [x + 0.45, T - S], [x + LW - 0.12, LY], [x + LW - 0.4, LY]], ROJO);

  // D
  x = LX + PASO * 3;
  bloque(x + 0.1, x + 0.38, LY + S, T - S, ROJO);
  bloque(x, x + 0.6, LY, LY + S, ROJO);
  bloque(x, x + 0.6, T - S, T, ROJO);
  for (let k = 0; k < 8; k++) {
    const a = -Math.PI / 2 + k / 8 * Math.PI, b = -Math.PI / 2 + (k + 1) / 8 * Math.PI;
    const ox = x + 0.6;
    prisma([
      [ox + 0.56 * Math.cos(a), cy + LH / 2 * Math.sin(a)],
      [ox + 0.56 * Math.cos(b), cy + LH / 2 * Math.sin(b)],
      [ox + 0.26 * Math.cos(b), cy + 0.23 * Math.sin(b)],
      [ox + 0.26 * Math.cos(a), cy + 0.23 * Math.sin(a)]
    ], ROJO);
  }

  // A
  x = LX + PASO * 4;
  prisma([[x + 0.1, LY + S], [x + 0.27, LY + S], [x + 0.6, T], [x + 0.42, T]], ROJO);
  prisma([[x + 0.73, LY + S], [x + 1.06, LY + S], [x + 0.74, T], [x + 0.42, T]], ROJO);
  bloque(x, x + 0.4, LY, LY + S, ROJO);
  bloque(x + 0.64, x + LW, LY, LY + S, ROJO);
  bloque(x + 0.32, x + 0.78, LY + 0.22, LY + 0.33, ROJO);

  // Silver emblem: rounded, tapering frame with the H inside
  const ex = 4.32, ey = 6.82;
  const ext = [[-0.36, -0.39], [0.36, -0.39], [0.45, -0.3], [0.54, 0.28], [0.44, 0.39], [-0.44, 0.39], [-0.54, 0.28], [-0.45, -0.3]];
  const int = [[-0.33, -0.33], [0.33, -0.33], [0.39, -0.27], [0.47, 0.26], [0.4, 0.33], [-0.4, 0.33], [-0.47, 0.26], [-0.39, -0.27]];
  const E = p => [ex + p[0], ey + p[1]];
  for (let k = 0; k < 8; k++) {
    const j = (k + 1) % 8;
    prisma([E(ext[k]), E(ext[j]), E(int[j]), E(int[k])], PLATA);
  }
  prisma([E([-0.28, -0.33]), E([-0.12, -0.33]), E([-0.19, 0.33]), E([-0.37, 0.33])], PLATA);
  prisma([E([0.12, -0.33]), E([0.28, -0.33]), E([0.37, 0.33]), E([0.19, 0.33])], PLATA);
  prisma([E([-0.15, -0.1]), E([0.15, -0.1]), E([0.17, 0.05]), E([-0.17, 0.05])], PLATA);

  // ---------- Party walls: blank, with shallow structural ribs ----------
  for (let k = 0; k <= 4; k++) {
    const z = 0.75 + k * 5.6;
    caja(0, 0.08, 0, YR, z, z + 0.4, 'liso', 0xc7c8ca);
    caja(W - 0.08, W, 0, YR, z, z + 0.4, 'liso', 0xc7c8ca);
  }

  // Parapets
  const YP = 7.2;
  caja(0, 0.22, YR - 0.1, YP, 0.75, D, 'liso', MURO);
  caja(W - 0.22, W, YR - 0.1, YP, 0.75, D, 'liso', MURO);
  caja(0.22, W - 0.22, YR - 0.1, YP, D - 0.22, D, 'liso', MURO);

  // ---------- Back: service door, high windows ----------
  const ZB = D - 0.05;
  caja(1.4, 5.0, 0, 3.3, ZB - 0.02, D, 'metal', 0x8b8f92);
  for (let k = 1; k < 10; k++) {
    pano('fondo', 1.4, 5.0, k * 0.33, k * 0.33 + 0.03, D, 'metal', 0x64686b);
  }
  caja(6.0, 7.0, 0, 2.2, ZB - 0.02, D, 'metal', 0x6d7174);
  rejilla(1.4, 16.4, 4.2, 5.5, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VID, marco: GRIS, nx: 2, saliente: 0.04 });
  }, { margenX: 0.3, margenY: 0.05 });
  rejilla(8.4, 16.4, 1.2, 2.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VID, marco: GRIS, nx: 2, saliente: 0.04 });
  }, { margenX: 0.3, margenY: 0.05 });

  // ---------- Roof: seams, skylights and low equipment ----------
  for (let k = 1; k < 8; k++) {
    const z = 0.8 + k * 2.8;
    caja(0.22, W - 0.22, YR, YR + 0.04, z, z + 0.06, 'metal', 0x7c7e7d);
  }
  for (let k = 0; k < 3; k++) {
    const z = 4.2 + k * 5.6;
    caja(3.2, 7.2, YR, YR + 0.2, z, z + 1.3, 'metal', GRIS);
    techo(3.3, 7.1, z + 0.1, z + 1.2, YR + 0.21, 'vidrio', 0x71858d);
  }
  caja(11.2, 13.0, YR, 7.5, 14.0, 15.5, 'metal', 0xb2b5b5);
  caja(13.7, 15.5, YR, 7.5, 14.0, 15.5, 'metal', 0xb2b5b5);
  techo(11.45, 12.75, 14.2, 15.3, 7.51, 'metal', 0x4d5051);
  techo(13.95, 15.25, 14.2, 15.3, 7.51, 'metal', 0x4d5051);
  caja(11.9, 12.3, YR, 7.15, 15.5, 20.0, 'metal', GRIS);
}
