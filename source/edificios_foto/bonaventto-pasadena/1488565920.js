export const medidas = { ancho: 9.0, fondo: 16.7, alto: 6.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9, L = 0.15;
  const BL = 0xe3e3de, BL2 = 0xd3d3cd, GR = 0xa9aaa5, ROOF = 0x8d8c86;
  const VE = 0x22352e, VID = 0x39444a, OSC = 0x1d2624;

  // ---- main volumes ----
  caja(L, W, 0, 2.5, 0.6, 12, 'concreto', BL);          // ground floor, set back
  caja(L, W, 2.5, 5.3, 0.6, 12, 'concreto', BL);        // upper floor
  // upper floor front, projecting around the deep window recess
  const R0 = 2.5, R1 = 6.6, RY0 = 3.35, RY1 = 4.85;
  caja(L, R0, 2.5, 5.3, 0, 0.6, 'concreto', BL);
  caja(R1, W, 2.5, 5.3, 0, 0.6, 'concreto', BL);
  caja(R0, R1, 2.5, RY0, 0, 0.6, 'concreto', BL);
  caja(R0, R1, RY1, 5.3, 0, 0.6, 'concreto', BL);
  // plinth
  caja(L, W, 0, 0.25, 0.56, 0.6, 'concreto', BL2);
  // low rear service wing
  caja(L, W, 0, 2.7, 12, 16.6, 'concreto', BL);
  caja(L, W, 2.7, 2.95, 12, 12.15, 'concreto', BL2);
  caja(L, W, 2.7, 2.95, 16.45, 16.6, 'concreto', BL2);
  caja(L, L + 0.15, 2.7, 2.95, 12.15, 16.45, 'concreto', BL2);
  caja(W - 0.15, W, 2.7, 2.95, 12.15, 16.45, 'concreto', BL2);
  techo(L + 0.15, W - 0.15, 12.15, 16.45, 2.72, 'concreto', GR);

  // ---- upper floor: recessed window band ----
  const pz = 0.6;
  ventana('frente', R0 + 0.03, 3.15, RY0 + 0.04, RY1 - 0.03, pz, {vidrio: VID, marco: VE, nx: 1, ny: 1});
  ventana('frente', 3.33, 5.5, RY0 + 0.04, RY1 - 0.03, pz, {vidrio: VID, marco: VE, nx: 4, ny: 1});
  ventana('frente', 5.68, R1 - 0.03, RY0 + 0.04, RY1 - 0.03, pz, {vidrio: VID, marco: VE, nx: 2, ny: 1});
  // security bars on the side casements
  for (const [a, b] of [[3.4, 3.85], [4.98, 5.45], [5.75, 6.1]]) {
    for (let k = 1; k < 4; k++) {
      const y = RY0 + k * 0.37;
      caja(a, b, y, y + 0.03, 0.53, 0.6, 'metal', VE);
    }
  }
  // white posts inside the recess
  caja(3.16, 3.32, RY0, RY1, 0.3, 0.6, 'concreto', BL);
  caja(5.51, 5.67, RY0, RY1, 0.3, 0.6, 'concreto', BL);
  // sill
  caja(R0 - 0.05, R1 + 0.05, RY0 - 0.07, RY0, -0.05, 0.1, 'concreto', BL2);

  // right window with grille
  ventana('frente', 6.9, 8.45, 3.6, 4.88, 0, {vidrio: VID, marco: VE, nx: 3, ny: 1});
  for (let k = 1; k < 9; k++) {
    const x = 6.9 + k * 1.55 / 9;
    caja(x - 0.01, x + 0.01, 3.65, 4.84, -0.05, 0, 'metal', VE);
  }
  for (let k = 1; k < 4; k++) {
    const y = 3.6 + k * 0.32;
    caja(6.95, 8.4, y - 0.01, y + 0.01, -0.05, 0, 'metal', VE);
  }
  caja(6.85, 8.5, 3.53, 3.6, -0.05, 0, 'concreto', BL2);

  // small white wall lamps under the recess
  for (const x of [3.2, 4.6, 6.0, 7.3]) {
    caja(x - 0.1, x + 0.1, 2.78, 2.88, -0.14, 0, 'liso', 0xf0efe8);
    caja(x - 0.07, x + 0.07, 2.74, 2.78, -0.12, -0.02, 'liso', 0x77776f);
  }
  // street nameplate at the corner
  aviso('frente', 0.3, 0.82, 2.76, 3.0, -0.02, 'CALLE', {fondo: 0x1d5a45, tinta: 0xffffff});
  caja(0.3, 0.82, 2.76, 3.0, -0.015, 0, 'metal', 0x1d5a45);

  // ---- ground floor ----
  const g = 0.6;
  ventana('frente', 0.75, 3.1, 2.08, 2.46, g, {vidrio: VID, marco: VE, nx: 5, ny: 1});
  ventana('frente', 3.5, 4.75, 2.08, 2.46, g, {vidrio: VID, marco: VE, nx: 3, ny: 1});
  for (const x of [1.75, 2.3, 2.85, 3.5, 4.05, 4.6]) {
    ventana('frente', x, x + 0.25, 0.55, 1.85, g, {vidrio: VID, marco: VE, grosor: 0.04});
  }
  // entrance door with small glazed panel
  caja(5.1, 5.98, 0, 2.2, 0.54, 0.6, 'metal', VE);
  caja(5.18, 5.9, 0.1, 1.1, 0.51, 0.54, 'metal', 0x2d443b);
  ventana('frente', 5.25, 5.83, 1.25, 2.05, 0.54, {vidrio: VID, marco: VE, grosor: 0.05, nx: 2, ny: 2});
  // garage: dark louvred doors
  caja(6.2, 8.7, 0, 2.35, 0.55, 0.6, 'metal', OSC);
  rejilla(6.24, 8.66, 0.05, 2.3, 4, 1, (a0, a1, y0, y1) => {
    caja(a0, a0 + 0.05, y0, y1, 0.48, 0.55, 'metal', VE);
    caja(a1 - 0.05, a1, y0, y1, 0.48, 0.55, 'metal', VE);
    for (let k = 0; k < 14; k++) {
      const y = y0 + 0.03 + k * (y1 - y0 - 0.06) / 14;
      caja(a0 + 0.05, a1 - 0.05, y, y + 0.07, 0.51, 0.55, 'metal', 0x33453f);
    }
  }, {margenX: 0.03, margenY: 0});

  // ---- left side ----
  ventana('izq', 1.6, 2.7, 3.55, 4.75, L, {vidrio: VID, marco: VE, nx: 2, ny: 1});
  ventana('izq', 4.5, 5.6, 3.55, 4.75, L, {vidrio: VID, marco: VE, nx: 2, ny: 1});
  ventana('izq', 8.6, 9.7, 3.55, 4.75, L, {vidrio: VID, marco: VE, nx: 2, ny: 1});
  ventana('izq', 1.5, 2.8, 0.85, 2.2, L, {vidrio: VID, marco: VE, nx: 3, ny: 2});
  ventana('izq', 4.4, 5.7, 0.85, 2.2, L, {vidrio: VID, marco: VE, nx: 3, ny: 2});
  ventana('izq', 8.5, 9.8, 0.85, 2.2, L, {vidrio: VID, marco: VE, nx: 3, ny: 2});
  caja(L - 0.05, L, 0, 2.1, 6.8, 7.7, 'metal', VE);

  // ---- back ----
  for (const x of [1.2, 4.0, 6.8]) {
    ventana('fondo', x, x + 1.4, 3.6, 4.8, 12, {vidrio: VID, marco: VE, nx: 2, ny: 1});
  }
  ventana('fondo', 1.5, 3.1, 1.0, 2.1, 16.6, {vidrio: VID, marco: VE, nx: 3, ny: 1, saliente: 0.05});
  ventana('fondo', 6.0, 7.6, 1.0, 2.1, 16.6, {vidrio: VID, marco: VE, nx: 3, ny: 1, saliente: 0.05});
  caja(4.2, 5.1, 0, 2.1, 16.6, 16.65, 'metal', VE);

  // ---- roof: shallow gable in corrugated sheet ----
  const ZF = -0.2, ZM = 6, ZB = 12.2, YE = 5.3, YR = 6.0;
  caja(0, W, 5.06, 5.3, ZF, 0, 'concreto', GR);
  caja(0, W, 5.06, 5.3, 12, ZB, 'concreto', GR);
  inclinado(0, W, YE, ZF, YR, ZM, 'concreto', ROOF);
  inclinado(0, W, YR, ZM, YE, ZB, 'concreto', ROOF);
  const N = 45, d = W / N, h = 0.07;
  for (let i = 0; i < N; i++) {
    const a = i * d, m = a + d / 2, b = a + d;
    cuad([a, YE, ZF], [m, YE + h, ZF], [m, YR + h, ZM], [a, YR, ZM], 'concreto', ROOF);
    cuad([m, YE + h, ZF], [b, YE, ZF], [b, YR, ZM], [m, YR + h, ZM], 'concreto', 0x7d7c76);
    cuad([a, YR, ZM], [m, YR + h, ZM], [m, YE + h, ZB], [a, YE, ZB], 'concreto', ROOF);
    cuad([m, YR + h, ZM], [b, YR, ZM], [b, YE, ZB], [m, YE + h, ZB], 'concreto', 0x7d7c76);
  }
  // gable ends
  for (const x of [L, W]) {
    cuad([x, YE, ZF], [x, YR, ZM], [x, YE, ZB], [x, YE, ZM], 'concreto', BL);
  }
  // sloping verge band on the left side
  cuad([0, YE - 0.24, ZF], [0, YE, ZF], [0, YR, ZM], [0, YR - 0.24, ZM], 'concreto', GR);
  cuad([0, YR - 0.24, ZM], [0, YR, ZM], [0, YE, ZB], [0, YE - 0.24, ZB], 'concreto', GR);
  cuad([0, YE - 0.24, ZF], [L, YE - 0.24, ZF], [L, YR - 0.24, ZM], [0, YR - 0.24, ZM], 'concreto', BL2);
  cuad([0, YR - 0.24, ZM], [L, YR - 0.24, ZM], [L, YE - 0.24, ZB], [0, YE - 0.24, ZB], 'concreto', BL2);

  // arched translucent skylight
  const cx = 5.3, rx = 1.35, ry = 0.85, yb = 5.6, z0 = 2.8, z1 = 5.6, S = 10;
  for (let i = 0; i < S; i++) {
    const t0 = Math.PI * i / S, t1 = Math.PI * (i + 1) / S;
    const xa = cx - rx * Math.cos(t0), ya = yb + ry * Math.sin(t0);
    const xb = cx - rx * Math.cos(t1), y2 = yb + ry * Math.sin(t1);
    cuad([xa, ya, z0], [xb, y2, z0], [xb, y2, z1], [xa, ya, z1], 'liso', 0xb9b8ac);
    for (const z of [z0, z1]) {
      cuad([xa, yb, z], [xa, ya, z], [xb, y2, z], [xb, yb, z], 'liso', 0xa3a59f);
    }
  }

  // satellite dish
  const dx = 7.7, dy = 6.15, dz = 0.7, r = 0.42;
  caja(dx - 0.025, dx + 0.025, 5.3, dy, dz, dz + 0.05, 'metal', 0x55585a);
  const P = (k) => {
    const t = Math.PI * 2 * k / 12, v = r * Math.sin(t);
    return [dx + r * Math.cos(t), dy + v * 0.75, dz + v * 0.66];
  };
  for (let k = 0; k < 12; k += 2) {
    cuad([dx, dy, dz], P(k), P(k + 1), P(k + 2), 'metal', 0x6d7072);
  }
  caja(dx - 0.012, dx + 0.012, dy - 0.02, dy + 0.02, dz - 0.4, dz, 'metal', 0x55585a);

  // aerial mast
  caja(6.68, 6.72, 5.3, 6.8, 1.0, 1.04, 'metal', 0x4a4c4c);
  caja(6.5, 6.9, 6.6, 6.63, 1.0, 1.04, 'metal', 0x4a4c4c);
  caja(6.56, 6.84, 6.4, 6.43, 1.0, 1.04, 'metal', 0x4a4c4c);
}
