export const medidas = { ancho: 12.3, fondo: 24.5, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.3, D = 24.5, RX = 5.95;
  const BRICK = 0xa8674c, WHITE = 0xeeeeea, BLUE = 0x1f56a8, FRAME = 0x3474b8;
  const DARK = 0x2b2f38, GLASS = 0x5f7480, BAR = 0xd3d9de;

  // ---------- Main volumes ----------
  caja(1.2, 12.2, 0, 3.5, 2, 24.4, 'liso', 0xd8d6cf);
  caja(0.1, 1.2, 0, 3.5, 2, 10.3, 'ladrillo', BRICK);
  caja(0.1, 1.2, 0, 3.5, 14.2, 24.4, 'ladrillo', BRICK);
  caja(0.1, 6.2, 0, 2.7, 0.5, 2, 'liso', WHITE);
  caja(9.1, 12.2, 0, 2.7, 0.5, 2, 'liso', WHITE);
  caja(0.1, 12.2, 2.7, 3.5, 0, 2, 'ladrillo', BRICK);
  caja(0.1, 12.2, 3.5, 5.7, 0, 24.4, 'ladrillo', BRICK);
  // undersides of the overhang and of the side gate
  cuad([0, 2.7, 0], [W, 2.7, 0], [W, 2.7, 2], [0, 2.7, 2], 'liso', 0xd5d5d0);
  cuad([0.1, 3.5, 10.3], [1.2, 3.5, 10.3], [1.2, 3.5, 14.2], [0.1, 3.5, 14.2], 'liso', 0xc4c4be);

  // ---------- Front gable and back gable ----------
  const EL = 5.95, ER = 6.05, AP = 7.65;
  const gable = (z0, z1, yb) => {
    for (const z of [z0, z1]) {
      cuad([0, yb, z], [RX, yb, z], [RX, AP, z], [0, EL, z], 'liso', WHITE);
      cuad([RX, yb, z], [W, yb, z], [W, ER, z], [RX, AP, z], 'liso', WHITE);
    }
    cuad([0, EL, z0], [RX, AP, z0], [RX, AP, z1], [0, EL, z1], 'liso', 0xd9d9d4);
    cuad([RX, AP, z0], [W, ER, z0], [W, ER, z1], [RX, AP, z1], 'liso', 0xd9d9d4);
    cuad([0, yb, z0], [0, yb, z1], [0, EL, z1], [0, EL, z0], 'liso', WHITE);
    cuad([W, yb, z0], [W, yb, z1], [W, ER, z1], [W, ER, z0], 'liso', WHITE);
  };
  gable(-0.03, 0.25, 5.4);
  gable(24.25, 24.5, 5.4);

  // ---------- Corrugated gable roof ----------
  const n = 40, rz0 = 0.25, rz1 = 24.25, dz = (rz1 - rz0) / n;
  for (let i = 0; i < n; i++) {
    const a = rz0 + i * dz, b = a + dz;
    const c = i % 10 === 5 ? 0xc3cbc8 : (i % 2 ? 0x9b9c98 : 0xa8a9a4);
    cuad([0, 5.75, a], [RX, 7.4, a], [RX, 7.4, b], [0, 5.75, b], 'metal', c);
    cuad([RX, 7.4, a], [W, 5.8, a], [W, 5.8, b], [RX, 7.4, b], 'metal', c);
  }
  caja(RX - 0.15, RX + 0.15, 7.3, 7.46, rz0, rz1, 'metal', 0x8b8c88);

  // ---------- Front: upper floor ----------
  const F = -0.01;
  pano('frente', 0, W, 3.1, 5.4, F, 'ladrillo', BRICK);
  caja(0, W, 2.7, 3.1, -0.05, 0.3, 'liso', WHITE);
  caja(0, W, 5.4, 5.5, -0.08, 0.1, 'liso', 0xe2e2dc);
  pano('frente', 0.05, 1.08, 5.2, 5.4, -0.02, 'concreto', 0xb9ae9b);

  const barras = (cara, a0, a1, y0, y1, p, m) => {
    for (let i = 1; i < m; i++) {
      const a = a0 + (a1 - a0) * i / m;
      pano(cara, a - 0.012, a + 0.012, y0, y1, p, 'liso', BAR);
    }
    for (const t of [0.3, 0.72]) {
      const y = y0 + (y1 - y0) * t;
      pano(cara, a0, a1, y - 0.012, y + 0.012, p, 'liso', BAR);
    }
  };
  const Y0 = 3.8, Y1 = 5.36;
  const grupos = [[1.1, 1.47, 3.02, 3.35, 4.9, 5.23], [6.42, 6.74, 8.09, 8.46, 9.85, 10.26]];
  for (let g = 0; g < 2; g++) {
    const e = grupos[g];
    for (let i = 0; i < 5; i++) {
      const wide = i % 2 === 1;
      ventana('frente', e[i], e[i + 1], Y0, Y1, F, { vidrio: wide ? GLASS : 0x8fa9bd, marco: FRAME, grosor: 0.05 });
      if (wide && !(g === 0 && i === 1)) barras('frente', e[i] + 0.06, e[i + 1] - 0.06, Y0 + 0.06, Y1 - 0.06, -0.055, 8);
    }
    caja(e[0] - 0.04, e[5] + 0.04, Y0 - 0.07, Y0, -0.1, 0, 'liso', FRAME);
  }
  ventana('frente', 10.76, 11.6, 4.6, 5.38, F, { vidrio: GLASS, marco: FRAME, grosor: 0.06 });
  pano('frente', 10.8, 11.56, 5.02, 5.07, -0.06, 'liso', FRAME);
  barras('frente', 10.82, 11.54, 4.66, 5.02, -0.055, 6);
  // green street plate
  pano('frente', 0.17, 0.75, 3.52, 3.82, -0.025, 'liso', 0x2f7a5c);
  pano('frente', 0.23, 0.69, 3.69, 3.74, -0.035, 'liso', 0xdfe9e2);
  pano('frente', 0.3, 0.62, 3.59, 3.63, -0.035, 'liso', 0xdfe9e2);

  // ---------- Brushed steel sign with logo ----------
  caja(1.35, 10.67, 2.8, 3.74, -0.22, 0, 'metal', 0x92989a);
  cuad([1.35, 2.8, -0.22], [10.67, 2.8, -0.22], [10.67, 2.8, 0], [1.35, 2.8, 0], 'metal', 0x6f7577);
  aviso('frente', 4.45, 8.4, 2.88, 3.67, -0.235, 'Crosswagen', { fondo: 0x92989a, tinta: 0x2240b4 });
  const disco = (cx, cy, z, r, col, mat) => {
    const s = 16;
    for (let i = 0; i < s; i += 2) {
      const p = [0, 1, 2].map(k => {
        const t = (i + k) * 2 * Math.PI / s;
        return [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
      });
      cuad([cx, cy, z], p[0], p[1], p[2], mat, col);
    }
  };
  const LX = 3.86, LY = 3.28;
  disco(LX, LY, -0.235, 0.39, 0xf4f6f8, 'liso');
  disco(LX, LY, -0.247, 0.34, 0x1d4a9c, 'liso');
  const w = [[-0.24, 0.15], [-0.11, -0.17], [0, 0.1], [0.11, -0.17], [0.24, 0.15]];
  for (let i = 0; i < 4; i++) {
    const a = w[i], b = w[i + 1], h = 0.035;
    cuad([LX + a[0] - h, LY + a[1], -0.259], [LX + a[0] + h, LY + a[1], -0.259],
         [LX + b[0] + h, LY + b[1], -0.259], [LX + b[0] - h, LY + b[1], -0.259], 'liso', 0xffffff);
  }

  // ---------- Front: ground floor ----------
  const reja = (a0, a1, y0, y1, z, step, col) => {
    const h = y1 - y0, t = 0.014;
    for (let c = a0 - h + step / 2; c < a1; c += step) {
      const s0 = Math.max(0, a0 - c), s1 = Math.min(h, a1 - c);
      if (s1 - s0 < 0.05) continue;
      cuad([c + s0 - t, y0 + s0, z], [c + s0 + t, y0 + s0, z], [c + s1 + t, y0 + s1, z], [c + s1 - t, y0 + s1, z], 'liso', col);
      cuad([c + s0 - t, y1 - s0, z], [c + s0 + t, y1 - s0, z], [c + s1 + t, y1 - s1, z], [c + s1 - t, y1 - s1, z], 'liso', col);
    }
  };
  // columns
  caja(0, 0.37, 0, 2.7, 0.1, 0.6, 'liso', WHITE);
  caja(2.5, 2.8, 0, 2.7, 0.3, 0.6, 'liso', WHITE);
  caja(9.1, 9.58, 1.15, 2.7, 0.3, 0.6, 'liso', WHITE);
  caja(9.1, 9.58, 0, 1.15, 0.29, 0.6, 'liso', 0x3b8fcb);
  caja(11.65, 12.3, 0, 2.7, 0.3, 0.6, 'liso', WHITE);
  // left roller shutter on a low brick base
  caja(0.37, 2.5, 0, 0.4, 0.4, 0.55, 'ladrillo', BRICK);
  pano('frente', 0.37, 2.5, 0.4, 2.7, 0.47, 'metal', BLUE);
  for (let i = 0; i < 15; i++) pano('frente', 0.4, 2.47, 0.48 + i * 0.12, 0.505 + i * 0.12, 0.455, 'liso', 0x173f80);
  caja(0.37, 2.5, 2.3, 2.7, 0.4, 0.5, 'liso', 0x2460b8);
  // glazed door behind lattice gate
  ventana('frente', 2.8, 6.15, 0.05, 2.2, 0.49, { vidrio: 0x24364c, marco: BLUE, grosor: 0.07, nx: 4 });
  reja(2.88, 6.07, 0.12, 2.14, 0.41, 0.24, 0xb9cbe4);
  caja(6.1, 6.22, 0, 2.2, 0.38, 0.6, 'liso', BLUE);
  // blue lintel over door and garage
  caja(2.8, 9.1, 2.2, 2.7, 0.38, 0.62, 'liso', 0x2460b8);
  cuad([6.2, 2.2, 0.38], [9.1, 2.2, 0.38], [9.1, 2.2, 0.62], [6.2, 2.2, 0.62], 'liso', BLUE);
  aviso('frente', 6.95, 8.3, 2.3, 2.62, 0.365, '128A-07', { fondo: 0x2460b8, tinta: 0xf2f2ee });
  // open garage: dark recess
  pano('frente', 6.2, 9.1, 0, 2.7, 1.98, 'liso', 0x17191d);
  pano('der', 0.6, 1.98, 0, 2.7, 6.215, 'liso', 0x22252b);
  pano('izq', 0.6, 1.98, 0, 2.7, 9.085, 'liso', 0x22252b);
  caja(6.2, 9.1, 0, 0.06, 0.4, 0.6, 'liso', 0x2f6fd0);
  // right shop window
  caja(9.58, 11.65, 0, 0.7, 0.38, 0.55, 'ladrillo', BRICK);
  ventana('frente', 9.58, 11.65, 0.7, 2.2, 0.49, { vidrio: 0x34485a, marco: BLUE, grosor: 0.07, nx: 2 });
  reja(9.66, 11.57, 0.77, 1.75, 0.41, 0.22, 0xb9cbe4);
  pano('frente', 9.62, 11.61, 1.74, 1.79, 0.405, 'liso', FRAME);
  caja(9.58, 11.65, 2.2, 2.7, 0.38, 0.5, 'liso', 0x2460b8);

  // ---------- Left side: five bays ----------
  const P = [0, 4.9, 9.8, 14.7, 19.6, 24.2];
  for (let i = 0; i < 6; i++) caja(0, 0.2, i === 0 ? 2.7 : 0, 5.4, P[i], P[i] + 0.3, 'liso', WHITE);
  caja(0, 0.2, 0, 2.7, 0.5, 0.75, 'liso', WHITE);
  caja(0, 0.2, 5.2, 5.75, 0.25, 24.25, 'liso', WHITE);
  caja(0, 0.2, 2.7, 3.1, 0.3, 10.1, 'liso', WHITE);
  caja(0, 0.2, 2.7, 3.1, 14.4, 24.2, 'liso', WHITE);
  for (const i of [0, 1, 3, 4]) {
    const a = i === 0 ? 0.75 : P[i] + 0.3, b = P[i + 1];
    pano('izq', a, b, 0, 2.7, 0.08, 'metal', DARK);
    for (let k = 1; k < 13; k++) pano('izq', a, b, k * 0.2, k * 0.2 + 0.025, 0.07, 'liso', 0x1c1f26);
  }
  // barred windows in the first bay
  for (const [a, b] of [[1.0, 2.55], [2.85, 4.35]]) {
    ventana('izq', a, b, 3.72, 5.15, 0.1, { vidrio: 0x566a78, marco: FRAME, grosor: 0.06, nx: 2 });
    barras('izq', a + 0.07, b - 0.07, 3.79, 5.08, 0.05, 9);
  }
  // tall side gate, recessed
  caja(0, 0.25, 0, 3.7, 10.1, 10.35, 'liso', WHITE);
  caja(0, 0.25, 0, 3.7, 14.15, 14.4, 'liso', WHITE);
  caja(0, 0.25, 3.5, 3.72, 10.1, 14.4, 'liso', WHITE);
  pano('izq', 10.3, 14.2, 0, 3.5, 1.18, 'liso', 0x1b1d21);
  pano('fondo', 0.25, 1.18, 0, 3.5, 10.315, 'liso', 0x2a2d32);
  pano('frente', 0.25, 1.18, 0, 3.5, 14.185, 'liso', 0x2a2d32);
  caja(0.3, 0.38, 0, 3.5, 13.3, 14.2, 'metal', 0x2c4e80);
  // small white plate in the fourth bay
  caja(0.04, 0.12, 3.35, 4.15, 16.3, 17.3, 'liso', 0xe6e8ea);

  // ---------- Right side: blank party wall ----------
  pano('der', 0.25, 24.25, 0, 5.75, 12.22, 'concreto', 0xcfccc3);
  for (let i = 0; i < 6; i++) caja(12.1, 12.3, 0, 5.4, i === 0 ? 0.3 : P[i], (i === 0 ? 0.3 : P[i]) + 0.3, 'liso', 0xdddbd4);
  caja(12.1, 12.3, 5.4, 5.8, 0.25, 24.25, 'liso', 0xdddbd4);

  // ---------- Back wall ----------
  pano('fondo', 0.1, 12.2, 0, 2.7, 24.42, 'concreto', 0xc9c5bb);
  caja(0, W, 2.7, 3.1, 24.3, 24.5, 'liso', WHITE);
  for (const x of [0, 4, 8, 12]) caja(x, x + 0.3, 0, 5.4, 24.3, 24.5, 'liso', WHITE);
  for (const x of [1.4, 5.4, 9.4]) ventana('fondo', x, x + 1.5, 3.9, 5.1, 24.4, { vidrio: 0x566a78, marco: FRAME, grosor: 0.06, nx: 2 });

  // ---------- Satellite dish on the left corner ----------
  caja(0.47, 0.53, 5.9, 6.5, 0.08, 0.14, 'metal', 0x55585c);
  disco(0.5, 6.5, 0.07, 0.29, 0x34373c, 'liso');
  cuad([0.48, 6.35, 0.07], [0.52, 6.35, 0.07], [0.52, 6.5, -0.15], [0.48, 6.5, -0.15], 'metal', 0x6a6d70);
}
