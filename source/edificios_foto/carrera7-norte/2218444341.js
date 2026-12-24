export const medidas = { ancho: 11.8, fondo: 25.9, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a5440, ORANGE = 0xd9942c, YELLOW = 0xe2ab30, GREEN = 0x1f8a5b, DGREEN = 0x1d5138;
  const BLACK = 0x1b1c1e, WHITE = 0xd9d8cc, SILVER = 0xc4c8ca, BLUE = 0x2b4a86, RED = 0xa32a24;

  // ---------- Envelope: walls following the lot outline ----------
  const H = 4.9, RIDGE = 5.45;
  const wall = (x0, z0, x1, z1, y0, y1, m, c) =>
    cuad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], m, c);
  wall(0.05, 0.02, 3.25, 25.6, 0, H, 'ladrillo', BRICK);
  wall(11.74, 1.2, 11.35, 21.95, 0, H, 'ladrillo', BRICK);
  wall(11.75, 0.3, 11.74, 1.2, 4.4, H, 'liso', ORANGE);
  wall(3.25, 25.6, 11.35, 21.95, 0, H, 'concreto', 0x9b978d);
  // rear gable
  cuad([3.25, H, 25.6], [11.35, H, 21.95], [7.3, RIDGE, 23.775], [7.3, RIDGE, 23.775], 'concreto', 0x9b978d);

  // rear openings, on the oblique wall
  const back = (t0, t1, y0, y1, off, m, c) => {
    const p = t => [3.25 + 8.1 * t + 0.41 * off, 25.6 - 3.65 * t + 0.91 * off];
    const a = p(t0), b = p(t1);
    wall(a[0], a[1], b[0], b[1], y0, y1, m, c);
  };
  for (const t of [0.1, 0.4, 0.7]) {
    back(t - 0.01, t + 0.21, 2.75, 4.05, 0.03, 'metal', 0x55585a);
    back(t, t + 0.095, 2.85, 3.95, 0.05, 'vidrio', 0x4a5a60);
    back(t + 0.105, t + 0.2, 2.85, 3.95, 0.05, 'vidrio', 0x4a5a60);
  }
  back(0.42, 0.54, 0, 2.15, 0.03, 'metal', 0x4b5154);

  // ---------- Low gabled metal roof ----------
  const FL = [0.1, 0.35], FR = [11.74, 0.35], FM = [6, 0.35];
  const BL = [3.25, 25.6], BR = [11.35, 21.95], BM = [7.3, 23.775];
  const mix = (a, b, t) => a + (b - a) * t;
  const roofPt = (side, u, v, dy) => {
    const f = side ? FR : FL, b = side ? BR : BL;
    const ex = mix(f[0], b[0], v), ez = mix(f[1], b[1], v);
    const mx = mix(FM[0], BM[0], v), mz = mix(FM[1], BM[1], v);
    return [mix(ex, mx, u), mix(H, RIDGE, u) + dy, mix(ez, mz, u)];
  };
  const roofPatch = (s, u0, u1, v0, v1, dy, m, c) =>
    cuad(roofPt(s, u0, v0, dy), roofPt(s, u1, v0, dy), roofPt(s, u1, v1, dy), roofPt(s, u0, v1, dy), m, c);
  for (let s = 0; s < 2; s++) {
    roofPatch(s, 0, 1, 0, 1, 0, 'metal', 0x8d8f8c);
    for (let i = 1; i < 16; i++) {
      roofPatch(s, 0, 1, i / 16 - 0.0015, i / 16 + 0.0015, 0.025, 'metal', 0x737674);
    }
    for (const v of [0.2, 0.45, 0.7]) {
      roofPatch(s, 0.15, 0.85, v, v + 0.035, 0.04, 'liso', 0xc9d2cb);
    }
    roofPatch(s, 0.96, 1, 0, 1, 0.045, 'metal', 0x6d706e);
  }

  // ---------- Left brick pier ----------
  caja(0.2, 0.5, 0, 5.85, 0.02, 1.6, 'ladrillo', BRICK);
  pano('frente', 0.05, 0.5, 0, 5.85, 0.01, 'ladrillo', BRICK);
  wall(0.05, 0.02, 0.24, 1.6, 0, 5.85, 'ladrillo', BRICK);
  cuad([0.05, 5.85, 0.02], [0.5, 5.85, 0.02], [0.5, 5.85, 1.6], [0.24, 5.85, 1.6], 'concreto', 0x8f8a80);

  // ---------- Recessed portal: columns, beam, soffit ----------
  caja(0.5, 0.9, 0, 4.4, 1.2, 1.6, 'liso', ORANGE);
  caja(11.3, 11.72, 0, 4.4, 1.2, 1.6, 'liso', ORANGE);
  pano('izq', 1.25, 1.55, 0, 1.3, 11.29, 'liso', DGREEN);
  caja(0.5, 11.72, 3.9, 4.45, 1.2, 1.6, 'liso', ORANGE);
  cuad([0.5, 3.9, 1.2], [11.72, 3.9, 1.2], [11.72, 3.9, 1.6], [0.5, 3.9, 1.6], 'liso', 0xb87a22);
  cuad([0.5, 4.4, 0.02], [11.75, 4.4, 0.02], [11.72, 4.4, 1.2], [0.5, 4.4, 1.2], 'liso', 0xc4852a);
  caja(0.9, 11.3, 3.66, 3.9, 1.3, 1.55, 'liso', DGREEN);
  ventana('frente', 0.9, 11.3, 3.34, 3.66, 1.5, {vidrio: 0x2c3836, marco: DGREEN, grosor: 0.05, nx: 8, ny: 1});
  // diagonal braces
  for (const z of [1.18, 1.42]) {
    cuad([11.3, 3.0, z], [11.3, 3.25, z], [10.65, 3.9, z], [10.4, 3.9, z], 'liso', ORANGE);
    cuad([0.9, 3.0, z], [0.9, 3.25, z], [1.55, 3.9, z], [1.8, 3.9, z], 'liso', ORANGE);
  }

  // ---------- Projecting billboard ----------
  caja(0.5, 11.75, 4.4, 5.7, 0.02, 0.35, 'metal', 0x6f7471);
  pano('frente', 0.5, 7.2, 4.4, 5.7, 0.0, 'liso', GREEN);
  pano('frente', 7.2, 11.75, 4.4, 5.7, 0.0, 'liso', YELLOW);
  cuad([7.2, 4.4, -0.015], [7.2, 4.4, -0.015], [7.65, 5.7, -0.015], [7.2, 5.7, -0.015], 'liso', GREEN);
  pano('frente', 0.5, 3.5, 4.4, 5.7, -0.01, 'liso', 0x59615f);
  cuad([3.5, 4.4, -0.015], [3.75, 4.4, -0.015], [3.5, 5.7, -0.015], [3.5, 5.7, -0.015], 'liso', 0x59615f);
  aviso('frente', 3.95, 7.1, 4.68, 5.42, -0.03, 'WEST LAKE', {fondo: GREEN, tinta: 0xf3b52f});
  aviso('frente', 7.8, 11.55, 4.95, 5.55, -0.03, 'AUTO TECH', {fondo: YELLOW, tinta: 0x1d1d1b});
  aviso('frente', 8.9, 11.55, 4.5, 4.88, -0.03, '3102484997', {fondo: YELLOW, tinta: 0x1d1d1b});
  caja(0.5, 11.75, 5.68, 5.74, 0.0, 0.37, 'metal', 0x4d5552);

  const disc = (cx, cy, rx, ry, z, c) => {
    const n = 16;
    for (let i = 0; i < n; i += 2) {
      const p = k => [cx + rx * Math.cos(k * 2 * Math.PI / n), cy + ry * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', c);
    }
  };
  for (const cx of [1.45, 2.85]) {
    const cy = 5.05, r = 0.6, w = 0.55;
    disc(cx - w, cy, 0.36, r, -0.02, 0xa9adac);
    pano('frente', cx - w, cx, cy - r, cy + r, -0.024, 'liso', 0xa9adac);
    for (let i = 0; i < 6; i++) {
      const y = cy - r + 0.1 + i * 0.19;
      cuad([cx - w - 0.2, y, -0.028], [cx - 0.1, y + 0.05, -0.028],
        [cx - 0.1, y + 0.1, -0.028], [cx - w - 0.2, y + 0.05, -0.028], 'liso', 0x3a3d3e);
    }
    disc(cx, cy, 0.4, r, -0.032, 0x2b2d2e);
    disc(cx, cy, 0.29, 0.45, -0.038, 0xd5d8d8);
    disc(cx, cy, 0.24, 0.38, -0.043, 0x4b4f50);
    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 3, ca = Math.cos(a), sa = Math.sin(a);
      const q = (l, o) => [cx + 0.65 * (ca * l - sa * o), cy + ca * o + sa * l, -0.048];
      cuad(q(0, -0.05), q(0.4, -0.04), q(0.4, 0.04), q(0, 0.05), 'liso', 0xdfe2e2);
    }
  }

  // floodlights on arms above the sign
  for (const x of [3.2, 8.6]) {
    cuad([x - 0.025, 5.7, 0.15], [x + 0.025, 5.7, 0.15], [x + 0.025, 6.65, -0.9], [x - 0.025, 6.65, -0.9], 'metal', 0x3f4345);
    cuad([x, 5.66, 0.15], [x, 5.72, 0.15], [x, 6.69, -0.9], [x, 6.61, -0.9], 'metal', 0x3f4345);
    caja(x - 0.13, x + 0.13, 6.58, 6.7, -1.1, -0.85, 'metal', 0x4a4e50);
  }

  // ---------- Open workshop bay ----------
  cuad([0.05, 0.05, 0.02], [11.75, 0.05, 0.02], [11.65, 0.05, 7], [0.9, 0.05, 7], 'liso', 0x6f9a78);
  caja(0.5, 11.75, 0, 0.07, 0.02, 0.14, 'liso', 0xd2a53a);
  pano('frente', 0.9, 11.65, 0, H, 7, 'liso', 0x3b403e);
  // left and right inner faces
  wall(0.5, 1.6, 0.98, 7, 0, 1.3, 'liso', DGREEN);
  wall(0.5, 1.6, 0.98, 7, 1.3, H, 'liso', 0xb9b9ac);
  pano('izq', 1.6, 7, 0, 1.3, 11.6, 'liso', DGREEN);
  pano('izq', 1.6, 7, 1.3, H, 11.6, 'liso', WHITE);
  // car mural and brake sign on the right wall
  pano('izq', 3.1, 5.5, 1.75, 3.2, 11.57, 'liso', 0x20231f);
  cuad([11.55, 2.05, 3.4], [11.55, 2.05, 5.2], [11.55, 2.5, 5.1], [11.55, 2.55, 3.5], 'liso', 0xb8bcae);
  cuad([11.55, 2.5, 3.8], [11.55, 2.5, 4.9], [11.55, 2.9, 4.6], [11.55, 2.9, 4.1], 'liso', 0x8c958c);
  aviso('izq', 2.0, 2.65, 2.2, 3.1, 11.56, 'FRENOS', {fondo: 0xe8bd35, tinta: 0xa32a24});

  // tyre racks facing the street
  const X0 = 1.3, X1 = 6.1;
  for (let i = 0; i <= 3; i++) {
    const x = mix(X0, X1, i / 3);
    caja(x - 0.04, x + 0.04, 0, 3.6, 5.7, 5.78, 'metal', BLUE);
  }
  for (let l = 0; l < 5; l++) {
    const y = 0.3 + l * 0.7;
    caja(X0, X1, y, y + 0.08, 5.7, 6.4, 'metal', YELLOW);
    for (let i = 0; i < 17; i++) {
      const x = X0 + 0.08 + i * 0.275;
      caja(x, x + 0.22, y + 0.08, y + 0.6, 5.82, 6.38, 'liso', i % 4 === 1 ? 0x303336 : BLACK);
    }
  }
  // glazed office / parts counter at the rear
  ventana('frente', 6.5, 11.3, 1.0, 2.9, 6.98, {vidrio: 0x2b3638, marco: 0x4b504e, nx: 5, ny: 2});
  aviso('frente', 6.6, 9.0, 3.05, 3.5, 6.95, 'LUBRICACIÓN', {fondo: YELLOW, tinta: 0x1d1d1b});
  caja(6.5, 9.2, 0, 0.95, 6.3, 7, 'metal', 0x4a4d4e);

  // small tyre stand beside the left column
  for (const x of [1.0, 1.65]) caja(x, x + 0.05, 0, 1.9, 1.9, 1.95, 'metal', SILVER);
  for (const y of [0.55, 1.25]) {
    caja(1.0, 1.7, y, y + 0.05, 1.85, 2.4, 'metal', SILVER);
    for (let i = 0; i < 3; i++) {
      caja(1.02 + i * 0.225, 1.2 + i * 0.225, y + 0.05, y + 0.58, 1.86, 2.38, 'liso', BLACK);
    }
  }
  caja(1.05, 1.6, 0, 0.5, 1.75, 2.3, 'liso', 0xd19a2c);

  // red vehicle lift and ramps
  for (const x of [2.6, 5.4]) {
    caja(x, x + 0.22, 0, 3.1, 3.9, 4.15, 'metal', RED);
    caja(x - 0.15, x + 0.37, 0, 0.12, 3.75, 4.3, 'metal', RED);
  }
  caja(2.6, 5.62, 3.05, 3.2, 3.95, 4.1, 'metal', RED);
  for (const x of [7.0, 8.6]) {
    caja(x, x + 0.55, 0, 0.28, 3.2, 5.6, 'metal', RED);
    inclinado(x, x + 0.55, 0.05, 2.5, 0.28, 3.2, 'metal', RED);
  }

  // cross beams carrying industrial lamps
  for (const z of [2.7, 5.0]) {
    caja(0.6, 11.6, 4.45, 4.65, z - 0.08, z + 0.08, 'metal', 0x6a746c);
    cuad([0.6, 4.45, z - 0.08], [11.6, 4.45, z - 0.08], [11.6, 4.45, z + 0.08], [0.6, 4.45, z + 0.08], 'metal', 0x5a635c);
    for (const x of [2.6, 6.1, 9.4]) {
      caja(x - 0.02, x + 0.02, 3.75, 4.47, z - 0.02, z + 0.02, 'metal', 0x4a4e4c);
      caja(x - 0.2, x + 0.2, 3.5, 3.77, z - 0.2, z + 0.2, 'metal', SILVER);
      cuad([x - 0.19, 3.5, z - 0.19], [x + 0.19, 3.5, z - 0.19], [x + 0.19, 3.5, z + 0.19], [x - 0.19, 3.5, z + 0.19], 'liso', 0xfff6d8);
    }
  }

  // service sign on the inner side of the brick pier
  aviso('der', 0.1, 1.15, 2.1, 3.0, 0.53, 'MONTALLANTAS', {fondo: 0xe6d931, tinta: 0x1d1d1b});
}
