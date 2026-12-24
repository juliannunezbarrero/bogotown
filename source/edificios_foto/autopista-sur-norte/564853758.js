export const medidas = { ancho: 4.4, fondo: 10.4, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e6e3, BL2 = 0xd6d6d2, OSC = 0x34363a, OSC2 = 0x3f4145;
  const TRIM = 0x2b2d30, VID = 0x6f7c84, MAR = 0xeeeeeb, ROOF = 0xb4b8b9;
  const F = 10.4, ZB = 5.0, ZR = 5.5;   // depth, end of balcony, start of left porch
  const Y1 = 2.6, YB = 3.55, YE = 6.15; // overhang, balcony floor, eave
  const xs = y => 4.4 - 0.9 * (y - Y1) / (YE - Y1); // mansard slope

  // --- Ground floor, set back under the overhangs
  caja(0, 4.0, 0, Y1, 0, 0.2, 'liso', BL);
  caja(0.8, 4.0, 0, Y1, 0.2, ZR, 'liso', BL2);
  caja(0.9, 4.0, 0, Y1, ZR, F, 'liso', BL2);

  // --- Upper floor
  caja(0, 3.5, Y1, YE, 0, ZR, 'liso', BL);
  caja(0.9, 3.5, Y1, YE, ZR, F, 'liso', BL);

  // Soffits
  cuad([0, Y1, 0.2], [0.8, Y1, 0.2], [0.8, Y1, ZR], [0, Y1, ZR], 'liso', BL2);
  cuad([4.0, Y1, 0], [4.4, Y1, 0], [4.4, Y1, F], [4.0, Y1, F], 'liso', BL2);

  // --- Right-hand balcony cut into the mansard
  caja(3.5, 4.15, Y1, YB, 0, ZB, 'liso', BL);
  cuad([4.15, Y1, 0], [4.4, Y1, 0], [xs(YB), YB, 0], [4.15, YB, 0], 'liso', BL);
  techo(3.5, xs(YB), 0, ZB, YB + 0.01, 'concreto', 0x9b9994);
  pano('der', 0.15, ZB, YB, YE, 3.515, 'liso', OSC);

  // White front fin, splayed toward its base
  cuad([3.5, YB, 0], [3.74, YB, 0], [3.52, YE, 0], [3.5, YE, 0], 'liso', BL);
  cuad([3.5, YB, 0.15], [3.74, YB, 0.15], [3.52, YE, 0.15], [3.5, YE, 0.15], 'liso', OSC);
  cuad([3.74, YB, 0], [3.74, YB, 0.15], [3.52, YE, 0.15], [3.52, YE, 0], 'liso', OSC2);

  // Dark shingle courses
  const filas = 16, dy = (YE - Y1) / filas;
  for (let i = 0; i < filas; i++) {
    const a = Y1 + i * dy, b = a + dy;
    const col = i % 2 ? OSC : OSC2;
    cuad([xs(a), a, ZB], [xs(a), a, F], [xs(b), b, F], [xs(b), b, ZB], 'liso', col);
    if (a < YB - 0.05) {
      const t = Math.min(b, YB);
      cuad([xs(a), a, 0], [xs(a), a, ZB], [xs(t), t, ZB], [xs(t), t, 0], 'liso', col);
    }
  }
  // Mansard end faces
  cuad([3.5, YB, ZB], [xs(YB), YB, ZB], [3.52, YE, ZB], [3.5, YE, ZB], 'liso', OSC);
  cuad([3.5, Y1, F], [4.4, Y1, F], [3.52, YE, F], [3.5, YE, F], 'liso', BL);

  // Balcony openings and glass balustrade
  ventana('der', 0.6, 1.5, 4.35, 5.65, 3.52, { vidrio: VID, marco: MAR, grosor: 0.1, saliente: 0.12 });
  ventana('der', 1.95, 2.85, YB + 0.02, 5.65, 3.52, { vidrio: VID, marco: MAR, grosor: 0.1, saliente: 0.12 });
  baranda('der', 0.08, ZB, YB, 4.1, { alto: 0.95, color: 0xd5d8d9, vidrio: 0xc3d0d4 });
  baranda('frente', 3.7, 4.1, YB, 0.08, { alto: 0.95, color: 0xd5d8d9, vidrio: 0xc3d0d4 });

  // Three dormer windows in the rear mansard
  for (const [a, b, n] of [[5.35, 6.15, 1], [6.5, 7.95, 2], [8.3, 9.1, 1]]) {
    caja(3.5, 4.0, 4.2, 5.6, a, b, 'liso', BL);
    ventana('der', a + 0.03, b - 0.03, 4.24, 5.56, 4.0, { vidrio: VID, marco: MAR, grosor: 0.09, nx: n });
  }

  // Right side, ground floor
  ventana('der', 0.7, 1.7, 0.05, 2.25, 4.0, { vidrio: VID, marco: MAR, nx: 2, ny: 3 });
  ventana('der', 2.3, 3.9, 0.9, 2.2, 4.0, { vidrio: VID, marco: MAR, nx: 3 });
  pano('der', 5.0, 5.95, 0, 2.2, 4.015, 'liso', 0x5a4636);
  ventana('der', 6.7, 8.1, 0.9, 2.2, 4.0, { vidrio: VID, marco: MAR, nx: 2 });

  // --- Main facade
  ventana('frente', 0.35, 1.05, 4.35, 5.5, 0, { vidrio: VID, marco: 0xc9cac8, grosor: 0.05 });
  ventana('frente', 1.25, 3.0, 4.35, 5.5, 0, { vidrio: VID, marco: 0xc9cac8, grosor: 0.05 });
  for (const x of [1.52, 2.12, 2.72]) caja(x - 0.02, x + 0.02, 4.38, 5.47, -0.05, 0, 'metal', 0xc9cac8);
  caja(0.3, 1.1, 4.28, 4.35, -0.09, 0, 'liso', BL2);
  caja(1.2, 3.05, 4.28, 4.35, -0.09, 0, 'liso', BL2);
  ventana('frente', 0.4, 1.4, 1.1, 2.2, 0, { vidrio: 0x3b444a, marco: 0x4a4c4e, nx: 2 });
  ventana('frente', 1.7, 3.5, 1.1, 2.2, 0, { vidrio: 0x3b444a, marco: 0x4a4c4e, nx: 3 });

  // --- Left side
  for (const [a, b] of [[0.7, 1.75], [3.3, 4.35]]) {
    ventana('izq', a, b, 4.2, 5.5, 0.0, { vidrio: VID, marco: MAR, nx: 2, saliente: 0 });
  }
  ventana('izq', 6.3, 7.2, 4.2, 5.5, 0.9, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('izq', 1.2, 2.6, 0.9, 2.1, 0.8, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('izq', 3.3, 4.7, 0.9, 2.1, 0.8, { vidrio: VID, marco: MAR, nx: 2 });

  // Rear porch: landing, end wall, roof slab, post and entrance door
  const YL = 3.3, ZL = 9.0;
  caja(0, 0.9, 0, YL, ZL, 10.25, 'liso', BL);
  caja(0, 0.9, 0, YE, 10.25, F, 'liso', BL);
  caja(0, 0.9, 6.0, YE, ZR, 10.25, 'liso', BL2);
  cuad([0, 6.0, ZR], [0.9, 6.0, ZR], [0.9, 6.0, 10.25], [0, 6.0, 10.25], 'liso', BL2);
  caja(0.02, 0.1, 0, 6.0, 5.55, 5.63, 'metal', TRIM);
  pano('izq', 9.2, 10.1, YL, 5.5, 0.885, 'liso', 0x4d3f35);
  ventana('izq', 9.3, 10.0, 4.5, 5.4, 0.88, { vidrio: VID, marco: 0x4d3f35 });

  // External stair climbing toward the back
  const N = 14, Z0 = 5.7, paso = (ZL - Z0) / N, h = YL / (N + 1);
  for (let i = 0; i < N; i++) {
    caja(0.03, 0.9, 0, (i + 1) * h, Z0 + i * paso, Z0 + (i + 1) * paso, 'concreto', 0xaaa7a0);
  }
  for (let i = 0; i < N; i += 2) {
    const z = Z0 + (i + 0.5) * paso, y = (i + 1) * h;
    caja(0.06, 0.09, y, y + 0.9, z - 0.015, z + 0.015, 'metal', 0xc8cac9);
  }
  const ya = h + 0.85, yb = YL + 0.85;
  cuad([0.075, ya, Z0], [0.075, yb, ZL], [0.075, yb + 0.06, ZL], [0.075, ya + 0.06, Z0], 'metal', 0xc8cac9);
  baranda('izq', ZL, 10.25, YL, 0.075, { alto: 0.9, color: 0xc8cac9, cada: 0.25 });

  // --- Back
  ventana('fondo', 1.4, 2.9, 4.2, 5.5, F, { vidrio: VID, marco: MAR, nx: 2, saliente: 0 });
  ventana('fondo', 1.4, 2.9, 0.9, 2.1, F, { vidrio: VID, marco: MAR, nx: 2, saliente: 0 });

  // --- Gable roof, ridge running front to back
  const XR = 1.75, YR = 7.0, YI = 6.35, ZF = -0.08;
  for (const z of [0, F]) {
    cuad([0, YE, z], [3.5, YE, z], [XR, YR, z], [0, YI, z], 'liso', BL);
  }
  pano('izq', 0, F, YE, YI, 0, 'liso', BL);
  cuad([0, YI + 0.04, ZF], [XR, YR + 0.04, ZF], [XR, YR + 0.04, F], [0, YI + 0.04, F], 'metal', ROOF);
  cuad([XR, YR + 0.04, ZF], [3.56, YE + 0.04, ZF], [3.56, YE + 0.04, F], [XR, YR + 0.04, F], 'metal', ROOF);
  // Dark verge and eave trims
  for (const z of [ZF, F]) {
    cuad([0, YI - 0.05, z], [XR, YR - 0.05, z], [XR, YR + 0.05, z], [0, YI + 0.05, z], 'metal', TRIM);
    cuad([XR, YR - 0.05, z], [3.56, YE - 0.05, z], [3.56, YE + 0.05, z], [XR, YR + 0.05, z], 'metal', TRIM);
  }
  caja(0, 0.05, YI - 0.08, YI + 0.05, ZF, F, 'metal', TRIM);
  caja(3.48, 3.57, YE - 0.06, YE + 0.05, ZF, F, 'metal', TRIM);
  caja(XR - 0.06, XR + 0.06, YR, YR + 0.07, ZF, F, 'metal', 0x9da1a2);
}
