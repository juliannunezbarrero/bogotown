export const medidas = { ancho: 8.2, fondo: 6.6, alto: 5.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd9d0bd, ZOCALO = 0x8a7a69, MADERA = 0x5a3d2a, MARCO = 0xe8e4da;
  const VID = 0x4f606a, GRIS = 0x7d8082, TEJA = 0xb07a63;
  const tejas = [0xb9836b, 0xa96f59, 0xc49680, 0xb27560, 0xcaa593, 0x9d6552, 0xbd8a74];

  // --- Main single-storey volume and low flat-roofed annex on the left
  const X0 = 1.9, X1 = 8.0, Z0 = 0, Z1 = 6.1, H = 2.48;
  caja(X0, X1, 0, H, Z0, Z1, 'liso', MURO);
  caja(0.3, X0, 0, 2.2, 0.5, 5.6, 'liso', 0xcfc5b1);
  caja(0.22, X0, 2.2, 2.32, 0.4, 5.7, 'concreto', 0x9b958b);

  // Plinths
  caja(X0 - 0.03, X1 + 0.03, 0, 0.35, Z0 - 0.04, Z1 + 0.04, 'concreto', ZOCALO);
  caja(0.26, X0, 0, 0.35, 0.46, 5.64, 'concreto', ZOCALO);

  // --- Gabled clay-tile roof, ridge parallel to the street
  const RX0 = 1.7, RX1 = 8.2, ZF = -0.45, ZR = 3.05, ZB = 6.55, YE = 2.4, YR = 3.2;
  inclinado(RX0, RX1, YE, ZF, YR, ZR, 'liso', TEJA);
  inclinado(RX0, RX1, YR, ZR, YE, ZB, 'liso', TEJA);

  // Gable walls
  for (const x of [X0, X1]) {
    cuad([x, H - 0.02, Z0], [x, H - 0.02, Z1], [x, YR - 0.03, ZR + 0.05], [x, YR - 0.03, ZR - 0.05], 'liso', MURO);
  }

  // Barrel tiles in overlapping courses
  const cols = 30, filas = 9, paso = (RX1 - RX0) / cols;
  for (let s = 0; s < 2; s++) {
    const ze = s === 0 ? ZF : ZB;
    for (let j = 0; j < filas; j++) {
      const t0 = j / filas, t1 = (j + 1) / filas;
      const za = ze + (ZR - ze) * t0, zb = ze + (ZR - ze) * t1;
      const ya = YE + (YR - YE) * t0, yb = YE + (YR - YE) * t1;
      for (let i = 0; i < cols; i++) {
        const a = RX0 + i * paso + 0.02, b = RX0 + (i + 1) * paso - 0.02, m = (a + b) / 2;
        const c = tejas[(i * 5 + j * 3 + ((i * j) % 4) + s) % tejas.length];
        cuad([a, ya + 0.015, za], [m, ya + 0.095, za], [m, yb + 0.055, zb], [a, yb + 0.005, zb], 'liso', c);
        cuad([m, ya + 0.095, za], [b, ya + 0.015, za], [b, yb + 0.005, zb], [m, yb + 0.055, zb], 'liso', c);
      }
    }
  }
  // Ridge tiles
  const nc = 18, pc = (RX1 - RX0) / nc;
  for (let i = 0; i < nc; i++) {
    const a = RX0 + i * pc, b = a + pc, c = tejas[(i * 3 + 2) % tejas.length];
    cuad([a, YR, ZR - 0.15], [b, YR, ZR - 0.15], [b, YR + 0.11, ZR], [a, YR + 0.13, ZR], 'liso', c);
    cuad([a, YR + 0.13, ZR], [b, YR + 0.11, ZR], [b, YR, ZR + 0.15], [a, YR, ZR + 0.15], 'liso', c);
  }
  // Eave fascias, gutter and verge boards
  caja(RX0, RX1, YE - 0.12, YE + 0.01, ZF, ZF + 0.05, 'liso', MADERA);
  caja(RX0, RX1, YE - 0.12, YE + 0.01, ZB - 0.05, ZB, 'liso', MADERA);
  for (const x of [RX0, RX1]) {
    cuad([x, YE - 0.12, ZF], [x, YE + 0.02, ZF], [x, YR + 0.02, ZR], [x, YR - 0.12, ZR], 'liso', MADERA);
    cuad([x, YE - 0.12, ZB], [x, YE + 0.02, ZB], [x, YR + 0.02, ZR], [x, YR - 0.12, ZR], 'liso', MADERA);
  }
  // Rafter tails under both eaves
  for (let i = 0; i < 9; i++) {
    const x = 2.0 + i * 0.73;
    caja(x, x + 0.08, YE - 0.1, YE + 0.01, ZF + 0.04, 0.02, 'liso', MADERA);
    caja(x, x + 0.08, YE - 0.1, YE + 0.01, Z1 - 0.02, ZB - 0.04, 'liso', MADERA);
  }

  // --- Main facade
  const vent = { vidrio: VID, marco: MARCO, nx: 3, ny: 1 };
  ventana('frente', 2.15, 3.4, 0.9, 2.05, Z0, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', 5.75, 7.6, 0.9, 2.05, Z0, vent);
  caja(2.08, 3.47, 0.8, 0.9, -0.12, 0.02, 'concreto', 0xa79c8b);
  caja(5.68, 7.67, 0.8, 0.9, -0.12, 0.02, 'concreto', 0xa79c8b);
  // Door with frame, panels and step
  caja(4.2, 5.3, 0, 2.15, -0.06, 0.02, 'liso', MARCO);
  caja(4.28, 5.22, 0.1, 2.07, -0.09, 0, 'liso', MADERA);
  rejilla(4.34, 5.16, 0.2, 1.98, 2, 3, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.095, 'liso', 0x6d4b34);
  }, { margenX: 0.05, margenY: 0.06 });
  caja(5.1, 5.15, 1.0, 1.12, -0.13, -0.08, 'metal', 0xb8b4a8);
  caja(4.05, 5.45, 0, 0.1, -0.4, 0.02, 'concreto', 0x9b958b);
  // Annex window
  ventana('frente', 0.7, 1.5, 1.15, 1.85, 0.5, { vidrio: VID, marco: MARCO, nx: 2 });

  // --- Sides and back
  ventana('der', 1.0, 2.3, 0.95, 2.05, X1, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('der', 3.9, 5.2, 0.95, 2.05, X1, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('izq', 2.5, 3.5, 1.2, 1.85, 0.3, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 2.4, 3.8, 0.95, 2.05, Z1, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 6.0, 7.4, 0.95, 2.05, Z1, { vidrio: VID, marco: MARCO, nx: 2 });
  caja(4.5, 5.4, 0, 2.05, Z1 - 0.02, Z1 + 0.06, 'liso', MADERA);

  // --- Slim electrical service mast rising above the roof
  const px = 3.75;
  caja(px - 0.035, px + 0.035, 0, 5.15, -0.13, -0.06, 'metal', GRIS);
  caja(px - 0.06, px + 0.06, 0.7, 0.78, -0.14, 0.02, 'metal', GRIS);
  caja(px - 0.06, px + 0.06, 2.1, 2.18, -0.14, 0.02, 'metal', GRIS);
  caja(px - 0.05, px + 0.05, 5.1, 5.2, -0.145, -0.045, 'metal', 0x55585a);
  caja(px, px + 0.16, 5.0, 5.05, -0.115, -0.075, 'metal', 0x55585a);
  caja(px, px + 0.14, 4.3, 4.35, -0.115, -0.075, 'metal', 0x55585a);

  // --- Satellite dish on the annex roof
  const C = [1.05, 2.86, 1.2];
  caja(C[0] - 0.03, C[0] + 0.03, 2.3, C[1], C[2], C[2] + 0.06, 'metal', GRIS);
  caja(C[0] - 0.13, C[0] + 0.13, 2.31, 2.35, C[2] - 0.1, C[2] + 0.16, 'metal', GRIS);
  const nl = Math.sqrt(0.25 + 0.16 + 0.49);
  const n = [-0.5 / nl, 0.4 / nl, -0.7 / nl];
  const hl = Math.sqrt(n[0] * n[0] + n[2] * n[2]);
  const u = [-n[2] / hl, 0, n[0] / hl];
  const v = [
    n[1] * u[2] - n[2] * u[1],
    n[2] * u[0] - n[0] * u[2],
    n[0] * u[1] - n[1] * u[0]
  ];
  const punto = (r, ang, d) => {
    const a = r * Math.cos(ang), b = r * Math.sin(ang);
    return [0, 1, 2].map(k => C[k] + u[k] * a + v[k] * b + n[k] * d);
  };
  const anillos = [[0.02, 0], [0.23, 0.035], [0.42, 0.11]];
  const seg = 16;
  for (let r = 0; r < 2; r++) {
    const A = anillos[r], B = anillos[r + 1];
    for (let i = 0; i < seg; i++) {
      const t0 = i / seg * Math.PI * 2, t1 = (i + 1) / seg * Math.PI * 2;
      cuad(punto(A[0], t0, A[1]), punto(B[0], t0, B[1]), punto(B[0], t1, B[1]), punto(A[0], t1, A[1]),
        'liso', r === 0 ? 0xa9a59d : 0xb8b4ab);
    }
  }
  // Feed arm and receiver
  const q0 = punto(0.4, -Math.PI / 2, 0.1), q1 = punto(0.4, Math.PI / 2, 0.1);
  const low = q0[1] < q1[1] ? q0 : q1;
  const f = [0, 1, 2].map(k => C[k] + n[k] * 0.42);
  cuad([low[0] - 0.015, low[1], low[2]], [low[0] + 0.015, low[1], low[2]],
    [f[0] + 0.015, f[1], f[2]], [f[0] - 0.015, f[1], f[2]], 'metal', GRIS);
  caja(f[0] - 0.04, f[0] + 0.04, f[1] - 0.04, f[1] + 0.04, f[2] - 0.04, f[2] + 0.04, 'liso', 0x6a6a68);
}
