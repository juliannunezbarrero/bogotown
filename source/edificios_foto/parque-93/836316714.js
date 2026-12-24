export const medidas = { ancho: 9.0, fondo: 7.8, alto: 3.86 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1917, MADERA = 0x352720, MADERA2 = 0x443128, LETRERO = 0x3f2a22;
  const CREMA = 0xd9cfb8, OXIDO = 0x74483a, VID = 0x46525a, PISO = 0x9a7a55;

  // stroke polyline on a front-facing plane
  const trazo = (pts, z, w, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
      if (l < 1e-6) continue;
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', color);
    }
  };
  const toro = (cx, cy, s, z, w, color) => {
    const f = a => a.map(([x, y]) => [cx + x * s, cy + y * s]);
    trazo(f([[-0.18, 0.2], [-0.42, 0.24], [-0.5, 0.42], [-0.4, 0.55]]), z, w, color);
    trazo(f([[0.18, 0.2], [0.42, 0.24], [0.5, 0.42], [0.4, 0.55]]), z, w, color);
    trazo(f([[-0.18, 0.2], [0.18, 0.2], [0.24, 0.02], [0.12, -0.38], [0, -0.48], [-0.12, -0.38], [-0.24, 0.02], [-0.18, 0.2]]), z, w, color);
    trazo(f([[-0.22, 0.08], [-0.42, 0.04], [-0.24, -0.04]]), z, w, color);
    trazo(f([[0.22, 0.08], [0.42, 0.04], [0.24, -0.04]]), z, w, color);
  };
  const hexLinea = (cx, cy, a, b, z, w, color) =>
    trazo([[cx, cy + b], [cx + a, cy + b * 0.55], [cx + a, cy - b * 0.55], [cx, cy - b], [cx - a, cy - b * 0.55], [cx - a, cy + b * 0.55], [cx, cy + b]], z, w, color);

  // ---------- MASSING ----------
  // left, set-back wing
  caja(0.1, 2.5, 0, 2.85, 0.9, 7.7, 'liso', NEGRO);
  // main pavilion, with a real open entrance recess
  caja(2.5, 4.6, 0, 2.75, 0, 7.7, 'liso', NEGRO);
  caja(6.8, 8.9, 0, 2.75, 0, 7.7, 'liso', NEGRO);
  caja(4.6, 6.8, 0, 2.75, 2.2, 7.7, 'liso', NEGRO);
  caja(4.6, 6.8, 0, 0.3, 0, 2.2, 'concreto', 0xa39a8c);

  // ---------- ROOFS ----------
  caja(0, 2.5, 2.85, 3.0, 0.5, 7.8, 'liso', MADERA);
  caja(0, 2.5, 3.0, 3.07, 0.42, 7.8, 'metal', 0x2b2a2a);
  techo(0.08, 2.42, 0.55, 7.7, 3.08, 'metal', 0x77797a);
  caja(2.4, 9, 2.75, 3.22, -0.2, 7.8, 'liso', MADERA);
  caja(2.4, 9, 3.22, 3.3, -0.42, 7.8, 'metal', 0x2b2a2a);
  techo(2.5, 8.92, -0.34, 7.7, 3.31, 'metal', 0x7d7f80);
  for (let i = 0; i <= 8; i++) {
    const x = 2.55 + i * 0.785;
    caja(x, x + 0.06, 3.3, 3.36, -0.38, 7.75, 'metal', 0x3a3938);
  }
  for (let i = 0; i <= 3; i++) {
    const x = 0.06 + i * 0.76;
    caja(x, x + 0.06, 3.07, 3.13, 0.48, 7.75, 'metal', 0x3a3938);
  }
  // overlapping timber boards of the fascia
  for (let i = 0; i < 4; i++) {
    const y = 2.72 + i * 0.125;
    caja(2.4, 9, y, y + 0.105, -0.27 - i * 0.035, -0.19, 'liso', i % 2 ? MADERA2 : MADERA);
    caja(8.89, 9, y, y + 0.105, -0.2, 7.8, 'liso', i % 2 ? MADERA2 : MADERA);
  }
  for (let i = 0; i < 2; i++) caja(0, 2.42, 2.78 + i * 0.11, 2.87 + i * 0.11, 0.4, 0.52, 'liso', i ? MADERA2 : MADERA);

  // ---------- MAIN FRONT ----------
  for (const [a, b] of [[2.5, 2.68], [4.52, 4.66], [6.74, 6.88], [8.74, 8.9]])
    caja(a, b, 0.25, 2.75, -0.1, 0.06, 'liso', MADERA);
  ventana('frente', 2.68, 4.52, 1.0, 2.68, 0, { vidrio: VID, marco: 0x2a211d, grosor: 0.05, nx: 2 });
  ventana('frente', 6.88, 8.74, 1.0, 2.68, 0, { vidrio: VID, marco: 0x2a211d, grosor: 0.05, nx: 2 });
  for (const [a, b] of [[2.68, 4.52], [6.88, 8.74]])
    for (let i = 0; i < 4; i++) caja(a, b, 0.32 + i * 0.17, 0.47 + i * 0.17, -0.04, 0.02, 'liso', i % 2 ? MADERA : MADERA2);

  // left wing glazing
  ventana('frente', 0.25, 2.4, 0.85, 2.72, 0.9, { vidrio: 0x3d4a4b, marco: 0x241e1b, grosor: 0.06, nx: 2 });
  caja(0.1, 0.24, 0, 2.85, 0.8, 0.95, 'liso', MADERA);
  hexLinea(1.75, 1.8, 0.27, 0.33, 0.84, 0.02, 0xc9c9c2);
  toro(1.75, 1.78, 0.34, 0.835, 0.018, 0xc9c9c2);
  pano('frente', 0.45, 0.8, 2.25, 2.42, 0.85, 'liso', 0xd6d8d4);

  // posters with three bottles
  for (const x of [2.88, 8.16]) {
    pano('frente', x, x + 0.45, 1.62, 2.34, -0.07, 'liso', 0xd8dccb);
    for (let k = 0; k < 3; k++) {
      const c = x + 0.11 + k * 0.115;
      pano('frente', c - 0.035, c + 0.035, 1.77, 2.0, -0.078, 'liso', 0x6b3322);
      pano('frente', c - 0.014, c + 0.014, 2.0, 2.13, -0.078, 'liso', 0x6b3322);
      pano('frente', c - 0.033, c + 0.033, 1.83, 1.91, -0.084, 'liso', 0xc9a25a);
    }
  }
  // round badge
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4, b = a + Math.PI / 4, r = 0.14, cx = 2.87, cy = 2.52;
    cuad([cx, cy, -0.11], [cx + r * Math.cos(a), cy + r * Math.sin(a), -0.11],
      [cx + r * Math.cos((a + b) / 2), cy + r * Math.sin((a + b) / 2), -0.11],
      [cx + r * Math.cos(b), cy + r * Math.sin(b), -0.11], 'liso', k % 2 ? 0xd9dcd8 : 0xb9c4c8);
  }
  // etched logos on the glass
  hexLinea(3.93, 2.02, 0.27, 0.32, -0.07, 0.02, 0xd2d2cc);
  toro(3.93, 2.0, 0.34, -0.075, 0.018, 0xd2d2cc);
  // butcher's cow diagram on the right glass
  trazo([[6.98, 2.2], [7.08, 2.42], [7.25, 2.4], [7.9, 2.43], [7.98, 2.3], [7.97, 1.85], [7.9, 1.62], [7.8, 1.62], [7.78, 1.9],
    [7.4, 1.86], [7.36, 1.62], [7.26, 1.62], [7.22, 1.95], [7.08, 2.08], [6.98, 2.2]], -0.072, 0.025, 0xd2d2cc);
  trazo([[7.25, 2.4], [7.22, 1.95]], -0.072, 0.018, 0xd2d2cc);
  trazo([[7.5, 2.4], [7.48, 1.88]], -0.072, 0.018, 0xd2d2cc);
  trazo([[7.76, 2.41], [7.78, 1.9]], -0.072, 0.018, 0xd2d2cc);
  trazo([[7.24, 2.15], [7.97, 2.15]], -0.072, 0.018, 0xd2d2cc);

  // ---------- ENTRANCE RECESS ----------
  pano('frente', 4.62, 6.78, 0.3, 2.74, 2.18, 'liso', 0x2a2422);
  aviso('frente', 4.75, 6.05, 2.28, 2.6, 2.165, 'LETRAS', { fondo: 0x2a2422, tinta: 0xa9a59b });
  aviso('frente', 4.72, 6.1, 1.62, 2.26, 2.165, 'Asacho', { fondo: 0x2a2422, tinta: 0xd8d4c8 });
  aviso('frente', 6.2, 6.72, 1.98, 2.14, 2.165, 'HAM', { fondo: 0x2a2422, tinta: 0xd8d4c8 });
  aviso('frente', 6.2, 6.72, 1.81, 1.97, 2.165, 'BURGUE', { fondo: 0x2a2422, tinta: 0xd8d4c8 });
  aviso('frente', 6.2, 6.72, 1.64, 1.8, 2.165, 'SAS', { fondo: 0x2a2422, tinta: 0xd8d4c8 });
  trazo([[4.85, 1.56], [5.4, 1.6], [6.0, 1.56]], 2.16, 0.03, 0xd8d4c8);
  caja(4.62, 6.78, 0.3, 0.75, 1.75, 2.2, 'liso', 0x5a3c2b);
  caja(4.62, 6.78, 0.75, 0.8, 1.7, 2.2, 'liso', 0x7a5236);
  // patterned floor
  for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) {
    const x = 4.6 + i * 0.275, z = j * 0.28;
    techo(x, x + 0.275, z, z + 0.28, 0.306, 'liso', (i + j) % 2 ? 0xb7aa98 : 0x84786e);
  }

  // ---------- HEXAGONAL SIGN ----------
  {
    const cx = 5.68, a = 1.16, zf = -0.58, zb = -0.36;
    const P = [[cx, 3.85], [cx + a, 3.47], [cx + a, 2.77], [cx, 2.4], [cx - a, 2.77], [cx - a, 3.47]];
    for (const z of [zf, zb]) {
      cuad([P[0][0], P[0][1], z], [P[1][0], P[1][1], z], [P[2][0], P[2][1], z], [P[3][0], P[3][1], z], 'liso', LETRERO);
      cuad([P[0][0], P[0][1], z], [P[5][0], P[5][1], z], [P[4][0], P[4][1], z], [P[3][0], P[3][1], z], 'liso', LETRERO);
    }
    for (let i = 0; i < 6; i++) {
      const p = P[i], q = P[(i + 1) % 6];
      cuad([p[0], p[1], zf], [q[0], q[1], zf], [q[0], q[1], zb], [p[0], p[1], zb], 'liso', NEGRO);
    }
    caja(cx - 0.9, cx + 0.9, 2.85, 3.28, -0.4, -0.15, 'liso', NEGRO);
    hexLinea(cx, 3.125, a - 0.03, 0.69, zf - 0.008, 0.025, 0x241814);
    // timber joints
    for (const y of [2.8, 3.42]) trazo([[cx - 1.1, y], [cx + 1.1, y]], zf - 0.005, 0.01, 0x2c1c17);
    aviso('frente', cx - 0.25, cx + 0.25, 3.42, 3.69, zf - 0.015, 'DE', { fondo: LETRERO, tinta: CREMA });
    aviso('frente', cx - 0.86, cx + 0.86, 2.87, 3.4, zf - 0.015, 'FIERRO', { fondo: LETRERO, tinta: CREMA });
    aviso('frente', cx - 1.11, cx - 0.88, 3.08, 3.23, zf - 0.015, '20', { fondo: LETRERO, tinta: CREMA });
    aviso('frente', cx + 0.88, cx + 1.11, 3.08, 3.23, zf - 0.015, '21', { fondo: LETRERO, tinta: CREMA });
    toro(cx, 2.66, 0.38, zf - 0.02, 0.026, CREMA);
  }

  // ---------- TERRACE ----------
  caja(0, 2.45, 0, 0.15, -1.3, 0.9, 'concreto', 0x77736b);
  const bases = [[2.45, 5.2], [6.4, 9.0]];
  for (const [a, b] of bases) {
    caja(a, b, 0, 0.3, -1.4, 0, 'concreto', 0x9b8d7c);
    techo(a, b, -1.36, 0, 0.306, 'liso', PISO);
    caja(a, b, 0.27, 0.32, -1.43, -1.35, 'concreto', 0x8a7966);
    const n = Math.round((b - a) / 0.27), w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const x = a + i * w, c = x + w / 2, z = -1.412;
      pano('frente', x + 0.006, x + w - 0.006, 0.01, 0.265, -1.406, 'liso', 0xcdc2ae);
      for (let k = 0; k < 5; k++) {
        const t = Math.PI * (k + 0.5) / 5, r = 0.115, d = 0.2;
        cuad([c, 0.03, z], [c + r * 0.65 * Math.cos(t - d), 0.03 + r * 1.2 * Math.sin(t - d), z],
          [c + r * Math.cos(t), 0.03 + r * 1.8 * Math.sin(t), z],
          [c + r * 0.65 * Math.cos(t + d), 0.03 + r * 1.2 * Math.sin(t + d), z], 'liso', k % 2 ? 0x6c8797 : 0xb4623c);
      }
    }
  }
  // tiled entrance ramp
  const yr = z => 0.02 + 0.28 * (z + 1.4) / 1.4;
  caja(5.2, 6.4, 0, 0.02, -1.4, 0, 'concreto', 0x9b8d7c);
  inclinado(5.2, 6.4, 0.02, -1.4, 0.3, 0, 'liso', 0xc9c3b5);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 6; j++) {
    const w = 0.24, d = 1.4 / 6, cx = 5.2 + (i + 0.5) * w, cz = -1.4 + (j + 0.5) * d;
    const rombo = (r, h, col) => cuad([cx - r, yr(cz) + h, cz], [cx, yr(cz - r) + h, cz - r], [cx + r, yr(cz) + h, cz], [cx, yr(cz + r) + h, cz + r], 'liso', col);
    rombo(0.108, 0.006, (i + j) % 2 ? 0x4d7894 : 0xb8613a);
    rombo(0.055, 0.011, (i + j) % 2 ? 0xd9cdb5 : 0x365a78);
  }

  // corten planters and clipped hedges
  const VERDES = [0x2c3a20, 0x38482a, 0x243019, 0x445330];
  const seto = (a, b, y0, y1, y2, n, z0, z1) => {
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      caja(a + i * w + 0.012, a + (i + 1) * w - 0.012, y0, y1, z0, z1, 'metal', OXIDO);
      caja(a + i * w + 0.005, a + (i + 1) * w - 0.005, y1 - 0.05, y1, z0 - 0.02, z1 + 0.02, 'metal', 0x855646);
    }
    caja(a + 0.05, b - 0.05, y1 - 0.02, y2 - 0.03, z0 + 0.03, z1 - 0.03, 'liso', VERDES[0]);
    const m = Math.round((b - a) / 0.15), q = (b - a - 0.1) / m, f = 5, h = (y2 - y1 - 0.03) / f;
    for (let i = 0; i < m; i++) {
      const x = a + 0.05 + i * q;
      for (let j = 0; j < f; j++) {
        const s = (i * 7 + j * 5 + i * j * 3) % 11;
        caja(x + 0.008 * (s % 3), x + q - 0.006 * (s % 4), y1 + j * h + 0.004 * (s % 4), y1 + (j + 1) * h - 0.003 * (s % 5),
          z0 - 0.002 * s, z0 + 0.05, 'liso', VERDES[s % 4]);
      }
      const t = (i * 5 + 3) % 7;
      caja(x, x + q, y2 - 0.05, y2 - 0.022 + 0.004 * t, z0 + 0.04, z1 - 0.04, 'liso', VERDES[t % 4]);
    }
  };
  seto(0.02, 1.38, 0.15, 0.62, 1.52, 1, -1.2, -0.6);
  seto(2.48, 4.65, 0.3, 0.82, 1.56, 2, -1.25, -0.65);
  seto(6.92, 8.98, 0.3, 0.82, 1.56, 2, -1.25, -0.65);

  // menu board
  {
    const a = 1.5, b = 2.32, z = -1.1;
    caja(a, a + 0.06, 0.1, 1.72, z, z + 0.07, 'liso', MADERA2);
    caja(b - 0.06, b, 0.1, 1.72, z, z + 0.07, 'liso', MADERA2);
    caja(a, b, 0.42, 1.7, z + 0.015, z + 0.06, 'liso', MADERA);
    pano('frente', a + 0.08, b - 0.08, 0.47, 1.58, z - 0.004, 'liso', 0xd9d2c5);
    rejilla(a + 0.1, b - 0.1, 0.5, 1.55, 3, 6, (x0, x1, y0, y1, i, j) => {
      const s = (i * 2 + j * 3) % 5;
      pano('frente', x0, x1, y0, y1, z - 0.01, 'liso', [0xb5602f, 0xe2dccf, 0xc88a45, 0x8e3d28, 0xd8c7a8][s]);
    }, { margenX: 0.025, margenY: 0.025 });
    const c = (a + b) / 2;
    cuad([a + 0.12, 1.68, z - 0.008], [b - 0.12, 1.68, z - 0.008], [b - 0.12, 1.87, z - 0.008], [a + 0.12, 1.87, z - 0.008], 'liso', LETRERO);
    cuad([a + 0.12, 1.87, z - 0.008], [c, 1.95, z - 0.008], [b - 0.12, 1.87, z - 0.008], [c, 1.86, z - 0.008], 'liso', LETRERO);
    caja(a + 0.12, b - 0.12, 1.64, 1.87, z, z + 0.05, 'liso', LETRERO);
    aviso('frente', a + 0.15, b - 0.15, 1.7, 1.86, z - 0.016, 'FIERRO', { fondo: LETRERO, tinta: CREMA });
  }

  // ---------- LEFT SIDE: glazed, with painted logo ----------
  for (let i = 0; i < 3; i++) {
    const z0 = 1.05 + i * 1.75;
    ventana('izq', z0, z0 + 1.6, 0.85, 2.7, 0.1, { vidrio: 0x3d4a4b, marco: 0x241e1b, grosor: 0.06 });
  }
  {
    const x = 0.03, c = 3.6;
    cuad([x, 1.45, c - 0.65], [x, 1.45, c + 0.65], [x, 2.05, c + 0.65], [x, 2.05, c - 0.65], 'liso', 0xcfd0c8);
    cuad([x, 2.05, c - 0.65], [x, 2.35, c], [x, 2.05, c + 0.65], [x, 2.04, c], 'liso', 0xcfd0c8);
    aviso('izq', c - 0.55, c + 0.55, 1.5, 1.88, 0.02, 'FIERRO', { fondo: 0xcfd0c8, tinta: 0x2a2422 });
    aviso('izq', c - 0.2, c + 0.2, 1.9, 2.1, 0.02, 'DE', { fondo: 0xcfd0c8, tinta: 0x2a2422 });
  }
  for (let i = 0; i < 4; i++) caja(0.06, 0.12, 0.1 + i * 0.18, 0.26 + i * 0.18, 0.95, 7.7, 'liso', i % 2 ? MADERA : MADERA2);

  // ---------- RIGHT SIDE: timber boarding and glazing ----------
  for (let i = 0; i < 5; i++) caja(8.88, 8.94, 0.1 + i * 0.18, 0.26 + i * 0.18, 0.02, 7.7, 'liso', i % 2 ? MADERA : MADERA2);
  for (let i = 0; i < 2; i++)
    ventana('der', 0.2 + i * 1.8, 1.85 + i * 1.8, 1.05, 2.65, 8.9, { vidrio: VID, marco: 0x2a211d, grosor: 0.06 });
  for (let i = 0; i < 9; i++) caja(8.88, 8.94, 1.02 + i * 0.19, 1.19 + i * 0.19, 4.0, 7.7, 'liso', i % 2 ? MADERA : MADERA2);

  // ---------- BACK: service wall ----------
  caja(0.1, 8.9, 0, 2.8, 7.66, 7.72, 'concreto', 0x6d6560);
  pano('fondo', 1.2, 2.15, 0, 2.1, 7.735, 'metal', 0x3b3a39);
  caja(2.0, 2.06, 0.95, 1.1, 7.71, 7.77, 'metal', 0x9a9a98);
  ventana('fondo', 4.0, 5.2, 1.7, 2.35, 7.72, { vidrio: VID, marco: 0x2a211d, nx: 2 });
  ventana('fondo', 6.6, 7.8, 1.7, 2.35, 7.72, { vidrio: VID, marco: 0x2a211d, nx: 2 });
}
