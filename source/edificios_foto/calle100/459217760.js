export const medidas = { ancho: 38.8, fondo: 27, alto: 67.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2d2d32, GRANITO = 0x151518, JUNTA = 0x111114, MARCO = 0x0b0b0d;
  const BLANCO = 0xd6d8dc, JB = 0x7c8086, VID = 0x9db6bb, VOSC = 0x20262a, CORONA = 0x8ca5a6;
  const S = 10.5, W0 = 11.9, F = 3.2, HV = 2.0;
  const T1 = W0 + 15 * F - 0.25, T2 = W0 + 16 * F - 0.25;
  const TC = 67.2, TB = 65.6, YB = 7.4, D = 1.5;
  const X0 = 5.4, X1 = 30.2, P = (X1 - X0) / 11, ZF = 0.3;

  // ---------- main volumes ----------
  caja(0.6, 38.2, 0, T1, 4.6, 24.7, 'liso', NEGRO);
  caja(2.4, 35.9, 0, T1, 24.7, 27, 'liso', NEGRO);
  caja(3.0, 5.4, 0, T1, 2.4, 4.6, 'liso', NEGRO);
  caja(X0, X1, S, T1, ZF, 4.6, 'liso', NEGRO);
  caja(X0 + P, X1 - P, T1, T2, ZF, 4.6, 'liso', NEGRO);
  cuad([X0, S, ZF], [X1, S, ZF], [X1, S, 4.6], [X0, S, 4.6], 'liso', 0x0d0d0f);

  // ---------- glass crown and roof ----------
  caja(5.6, X1, T1, TC, 1.6, 23.5, 'vidrio', CORONA);
  caja(X1, 34.5, T1, TC, 4.6, 23.5, 'vidrio', CORONA);
  techo(5.6, X1, 1.6, 23.5, TC + 0.02, 'concreto', 0x77787a);
  techo(X1, 34.5, 4.6, 23.5, TC + 0.02, 'concreto', 0x77787a);
  caja(14, 25, TC, 67.8, 9, 18, 'metal', 0x63676b);
  for (let k = 0; k <= 11; k++) {
    const x = 5.65 + k * 2.22;
    pano('frente', x, x + 0.06, T1, TC, 1.57, 'metal', 0x56666a);
    pano('fondo', x, x + 0.06, T1, TC, 23.53, 'metal', 0x56666a);
  }
  for (let k = 0; k <= 9; k++) {
    const z = 1.7 + k * 2.4;
    pano('izq', z, z + 0.06, T1, TC, 5.57, 'metal', 0x56666a);
    if (z > 4.6) pano('der', z, z + 0.06, T1, TC, 34.53, 'metal', 0x56666a);
  }
  for (const y of [T1 + 2.4, T1 + 4.9, TC - 0.1]) {
    pano('frente', 5.6, X1, y, y + 0.08, 1.56, 'metal', 0x56666a);
    pano('izq', 1.6, 23.5, y, y + 0.08, 5.56, 'metal', 0x56666a);
    pano('der', 4.6, 23.5, y, y + 0.08, 34.54, 'metal', 0x56666a);
    pano('fondo', 5.6, 34.5, y, y + 0.08, 23.54, 'metal', 0x56666a);
  }
  aviso('frente', 19.6, 26.8, T2 + 0.4, TC - 0.3, 1.5, 'Itaú', {fondo: CORONA, tinta: 0xf4f6f6});

  // ---------- main facade: 11 columns, 16 rows ----------
  for (let j = 0; j < 16; j++) {
    const y = W0 + j * F;
    const a = j === 15 ? X0 + P : X0, b = j === 15 ? X1 - P : X1;
    pano('frente', a, b, y - 0.22, y - 0.18, ZF - 0.015, 'liso', JUNTA);
    pano('frente', a, b, y + HV + 0.18, y + HV + 0.22, ZF - 0.015, 'liso', JUNTA);
    for (let i = 0; i < 11; i++) {
      if (j === 15 && (i === 0 || i === 10)) continue;
      const x = X0 + i * P;
      ventana('frente', x + 0.33, x + P - 0.33, y, y + HV, ZF, {vidrio: VID, marco: MARCO, grosor: 0.09, saliente: 0.05});
    }
  }
  pano('frente', X0, X1, S + 0.6, S + 0.64, ZF - 0.015, 'liso', JUNTA);
  for (let i = 1; i < 11; i++) {
    const x = X0 + i * P;
    pano('frente', x - 0.02, x + 0.02, S, (i === 1 || i === 10) ? T1 : T2, ZF - 0.012, 'liso', JUNTA);
  }

  // ---------- left side ----------
  const PZ = 19.6 / 8;
  for (let j = 0; j < 15; j++) {
    const y = W0 + j * F;
    pano('izq', 4.6, 24.7, y - 0.22, y - 0.18, 0.585, 'liso', JUNTA);
    pano('der', 4.6, 24.7, y - 0.22, y - 0.18, 38.215, 'liso', JUNTA);
    pano('fondo', 2.4, 35.9, y - 0.22, y - 0.18, 27.015 - 0.02 + 0.004, 'liso', JUNTA);
    // blank stepped corner, panel joints
    pano('frente', 3.0, 5.4, y - 0.22, y - 0.18, 2.385, 'liso', JUNTA);
    pano('frente', 0.6, 3.0, y - 0.22, y - 0.18, 4.585, 'liso', JUNTA);
    pano('izq', 2.4, 4.6, y - 0.22, y - 0.18, 2.985, 'liso', JUNTA);
    pano('izq', ZF, 2.4, y - 0.22, y - 0.18, 5.385, 'liso', JUNTA);
    for (let i = 0; i < 8; i++) {
      const z = 4.85 + i * PZ;
      ventana('izq', z + 0.4, z + PZ - 0.4, y, y + HV, 0.6, {vidrio: VID, marco: MARCO, grosor: 0.09, saliente: 0.05});
      pano('der', z + 0.32, z + PZ - 0.32, y - 0.08, y + HV + 0.08, 38.22, 'liso', MARCO);
      pano('der', z + 0.42, z + PZ - 0.42, y, y + HV, 38.25, 'vidrio', VID);
    }
  }
  for (const x of [1.8, 4.2]) {
    pano('frente', x - 0.02, x + 0.02, 0, T1, x < 3 ? 4.58 : 2.38, 'liso', JUNTA);
  }

  // ---------- back: wall panes just inside the lot line ----------
  const PB = 33.5 / 14;
  for (let j = 0; j < 15; j++) {
    const y = W0 + j * F;
    for (let i = 0; i < 14; i++) {
      const x = 2.4 + i * PB;
      pano('fondo', x + 0.32, x + PB - 0.32, y - 0.08, y + HV + 0.08, 27.01, 'liso', MARCO);
      pano('fondo', x + 0.42, x + PB - 0.42, y, y + HV, 27.03, 'vidrio', VID);
    }
  }
  // lower floors of back and sides
  for (let i = 0; i < 7; i++) {
    const x = 2.4 + i * PB * 2;
    pano('fondo', x + 0.4, x + PB * 2 - 0.4, 0.6, 4.2, 27.02, 'vidrio', 0x53666a);
    pano('fondo', x + 0.4, x + PB * 2 - 0.4, 5.1, 9.6, 27.02, 'vidrio', 0x3a484c);
  }
  for (let i = 0; i < 4; i++) {
    const z = 4.85 + i * PZ * 2;
    pano('izq', z + 0.4, z + PZ * 2 - 0.4, 1.5, 4.4, 0.57, 'vidrio', 0x53666a);
    pano('izq', z + 0.4, z + PZ * 2 - 0.4, 5.2, 9.7, 0.57, 'vidrio', 0x3a484c);
    pano('der', z + 0.4, z + PZ * 2 - 0.4, 1.5, 4.4, 38.23, 'vidrio', VOSC);
    pano('der', z + 0.4, z + PZ * 2 - 0.4, 5.2, 9.7, 38.23, 'vidrio', VOSC);
  }

  // ---------- white volume with rounded end ----------
  const C = [[33.6, 0], [34.3, 0.15], [34.8, 0.65], [35.15, 1.5], [35.6, 2.7], [36.3, 4.6]];
  caja(X1, 33.6, YB, TB, 0, 4.6, 'liso', BLANCO);
  cuad([X1, YB, 0], [33.6, YB, 0], [33.6, YB, 4.6], [X1, YB, 4.6], 'liso', 0x0d0d0f);
  cuad([33.6, T1, 4.6], [36.3, T1, 4.6], [36.3, TB, 4.6], [33.6, TB, 4.6], 'liso', BLANCO);
  for (let k = 0; k < 5; k++) {
    const a = C[k], b = C[k + 1];
    cuad([a[0], YB, a[1]], [b[0], YB, b[1]], [b[0], TB, b[1]], [a[0], TB, a[1]], 'liso', BLANCO);
    cuad([a[0], YB, a[1]], [b[0], YB, b[1]], [b[0], YB, 4.6], [a[0], YB, 4.6], 'liso', 0x0d0d0f);
    cuad([a[0], TB, a[1]], [b[0], TB, b[1]], [b[0], TB, 4.6], [a[0], TB, 4.6], 'liso', 0xb9bbbf);
  }
  for (let j = 0; j < 18; j++) {
    const y = S + 0.1 + j * F;
    if (y > TB - 0.3) break;
    pano('frente', X1, 33.6, y, y + 0.045, -0.015, 'liso', JB);
    for (let k = 0; k < 5; k++) {
      const a = C[k], b = C[k + 1];
      const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
      const nx = dz / L * 0.015, nz = -dx / L * 0.015;
      cuad([a[0] + nx, y, a[1] + nz], [b[0] + nx, y, b[1] + nz], [b[0] + nx, y + 0.045, b[1] + nz], [a[0] + nx, y + 0.045, a[1] + nz], 'liso', JB);
    }
  }
  for (const x of [31.05, 31.9, 32.75, 33.58]) pano('frente', x, x + 0.035, YB, TB, -0.013, 'liso', JB);
  cuad([35.165, YB, 1.49], [35.18, YB, 1.53], [35.18, TB, 1.53], [35.165, TB, 1.49], 'liso', JB);

  // ---------- recessed lobby and podium ----------
  const ZL = 2.0;
  caja(X0, X1, 0, S, ZL, 4.6, 'liso', GRANITO);
  caja(X0, 35, 0, D, 1.2, 4.6, 'liso', 0x1d1d20);
  // black granite piers
  caja(9.3, 10.5, D, S, 1.35, ZL, 'liso', GRANITO);
  caja(17.6, 19.4, D, S, 1.35, ZL, 'liso', GRANITO);
  // core below the white volume
  caja(X1 - 0.2, 32.7, D, S, 1.25, 4.6, 'liso', GRANITO);
  caja(32.7, 35.2, D, YB, 2.7, 4.6, 'vidrio', VOSC);
  for (let k = 1; k < 5; k++) {
    const y = D + k * 1.2;
    pano('frente', X1 - 0.2, 32.7, y, y + 0.03, 1.235, 'liso', 0x3b3b40);
    pano('frente', 32.7, 35.2, y, y + 0.03, 2.685, 'liso', 0x3b3b40);
  }
  for (const x of [30.85, 31.75]) pano('frente', x, x + 0.03, D, YB, 1.232, 'liso', 0x3b3b40);
  for (const x of [33.5, 34.3]) pano('frente', x, x + 0.03, D, YB, 2.68, 'liso', 0x3b3b40);
  pano('frente', 31.2, 31.85, 3.5, 4.2, 1.22, 'liso', 0xe6e6e6);
  pano('frente', 31.24, 31.81, 3.54, 4.16, 1.21, 'liso', 0x101012);
  pano('frente', 31.36, 31.69, 3.66, 3.72, 1.2, 'liso', 0xe6e6e6);
  pano('frente', 31.36, 31.69, 3.79, 3.85, 1.2, 'liso', 0xe6e6e6);

  // main lobby glazing
  const LA = 19.4, LB = 30.0;
  ventana('frente', LA, 25.8, D, 4.7, ZL, {vidrio: 0x6f8a8a, marco: 0x4a4f52, grosor: 0.06, nx: 4, ny: 1});
  ventana('frente', 25.8, 27.9, D, 4.7, ZL, {vidrio: 0x587276, marco: 0xaab0b3, grosor: 0.1, saliente: 0.12, nx: 2, ny: 1});
  ventana('frente', 27.9, LB, D, 4.7, ZL, {vidrio: 0x7d9797, marco: 0xaab0b3, grosor: 0.08, nx: 2, ny: 1});
  caja(LA, LB, 4.7, 5.6, 1.85, ZL, 'metal', 0x85898e);
  ventana('frente', LA, LB, 5.6, S, ZL, {vidrio: 0x7f9294, marco: 0x4a4f52, grosor: 0.05, nx: 7, ny: 3});
  for (let k = 1; k < 7; k++) {
    const x = LA + k * (LB - LA) / 7;
    caja(x - 0.03, x + 0.03, 5.6, S, 1.8, ZL, 'metal', 0x25282b);
  }
  // dark middle bay
  ventana('frente', 10.5, 17.6, D, 4.5, ZL, {vidrio: 0x86a09f, marco: 0x8d9698, grosor: 0.06, nx: 6, ny: 1});
  ventana('frente', 10.5, 17.6, 4.7, S, ZL, {vidrio: VOSC, marco: 0x0d0d0f, grosor: 0.06, nx: 4, ny: 3});
  // left bay
  ventana('frente', X0, 9.3, D, 4.5, ZL, {vidrio: 0x6f8a8a, marco: 0x4a4f52, grosor: 0.06, nx: 3, ny: 1});
  ventana('frente', X0, 9.3, 4.7, S, ZL, {vidrio: 0x35444a, marco: 0x1a1c1e, grosor: 0.06, nx: 3, ny: 3});
  // soffit downlights
  for (let k = 0; k < 6; k++) {
    const x = 8 + k * 4;
    cuad([x, S - 0.02, 0.9], [x + 0.25, S - 0.02, 0.9], [x + 0.25, S - 0.02, 1.15], [x, S - 0.02, 1.15], 'liso', 0xf1ecd8);
  }

  // ---------- black stairs, planter, handrails ----------
  const N = 9;
  for (let k = 0; k < N; k++) {
    const h = D * (k + 1) / (N + 1), z = -1.4 + k * 2.6 / N;
    for (const [a, b] of [[X0, 20.6], [28.8, 34.5]]) {
      caja(a, b, 0, h, z, 1.2, 'liso', 0x232327);
      pano('frente', a, b, h - 0.03, h, z - 0.008, 'liso', 0x5a5a60);
    }
  }
  caja(20.6, 28.8, 0, 1.75, -1.45, 1.2, 'liso', GRANITO);
  caja(20.8, 28.6, 1.75, 2.0, -1.3, -0.4, 'liso', 0x7d8a35);
  for (let k = 1; k < 7; k++) {
    const x = 20.6 + k * 8.2 / 7;
    pano('frente', x, x + 0.025, 0, 1.75, -1.46, 'liso', 0x35353a);
  }
  pano('frente', 20.6, 28.8, 0.87, 0.895, -1.462, 'liso', 0x35353a);
  for (const x of [9.5, 15.5, 31.8]) {
    caja(x - 0.03, x + 0.03, 0, 1.1, -1.35, -1.29, 'metal', 0xb9bdc0);
    caja(x - 0.03, x + 0.03, 1.2, 2.45, 1.1, 1.16, 'metal', 0xb9bdc0);
    cuad([x, 1.02, -1.32], [x, 2.37, 1.13], [x, 2.45, 1.13], [x, 1.1, -1.32], 'metal', 0xb9bdc0);
    cuad([x - 0.03, 1.1, -1.32], [x + 0.03, 1.1, -1.32], [x + 0.03, 2.45, 1.13], [x - 0.03, 2.45, 1.13], 'metal', 0xb9bdc0);
  }

  // ---------- parapet copings on the lower roofs ----------
  techo(0.6, 5.6, 4.6, 24.7, T1 + 0.02, 'concreto', 0x6b6c6e);
  techo(34.5, 38.2, 4.6, 24.7, T1 + 0.02, 'concreto', 0x6b6c6e);
  techo(2.4, 35.9, 24.7, 27, T1 + 0.02, 'concreto', 0x6b6c6e);
  caja(0.6, 0.8, T1, T1 + 0.5, 4.6, 24.7, 'liso', NEGRO);
  caja(38.0, 38.2, T1, T1 + 0.5, 4.6, 24.7, 'liso', NEGRO);
  caja(2.4, 35.9, T1, T1 + 0.5, 26.8, 27, 'liso', NEGRO);
}
