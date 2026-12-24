export const medidas = { ancho: 8.1, fondo: 22.2, alto: 6.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.1, D = 22.2;
  const NAVY = 0x1d2148, NAVY2 = 0x272c58, DARK = 0x171a38, WHITE = 0xe4e6e8;
  const WALL = 0xa7a49c, SLAT = 0x8f959e, ROOF = 0x8d9296, BLUE = 0x2f62b5;

  // ---------- main volume ----------
  caja(0, W, 0, 5.1, 0.5, D, 'concreto', WALL);
  // front body above the shutters
  caja(0, W, 2.5, 5.85, 0, 0.5, 'liso', NAVY);
  // party wall parapets and back parapet
  caja(0, 0.18, 5.1, 5.6, 0.5, D, 'concreto', WALL);
  caja(W - 0.18, W, 5.1, 5.6, 0.5, D, 'concreto', WALL);
  caja(0.18, W - 0.18, 5.1, 5.6, D - 0.18, D, 'concreto', WALL);
  caja(0, 0.22, 5.6, 5.65, 0.5, D, 'metal', 0xb9bcbe);
  caja(W - 0.22, W, 5.6, 5.65, 0.5, D, 'metal', 0xb9bcbe);
  caja(0.22, W - 0.22, 5.6, 5.65, D - 0.22, D, 'metal', 0xb9bcbe);

  // ---------- low pitched sheet roof ----------
  const cx = 4.05, zb = D - 0.18;
  cuad([0.18, 5.15, 0.5], [cx, 5.55, 0.5], [cx, 5.55, zb], [0.18, 5.15, zb], 'metal', ROOF);
  cuad([W - 0.18, 5.15, 0.5], [cx, 5.55, 0.5], [cx, 5.55, zb], [W - 0.18, 5.15, zb], 'metal', ROOF);
  for (let i = 1; i < 14; i++) {
    const z = 0.5 + i * 1.5;
    cuad([0.18, 5.17, z], [cx, 5.57, z], [cx, 5.57, z + 0.06], [0.18, 5.17, z + 0.06], 'metal', 0x74797d);
    cuad([W - 0.18, 5.17, z], [cx, 5.57, z], [cx, 5.57, z + 0.06], [W - 0.18, 5.17, z + 0.06], 'metal', 0x74797d);
  }

  // ---------- raised central ridge: the small peak seen above the sign ----------
  const lx0 = 3.15, lx1 = 4.95, lz0 = 0.9, lz1 = 20.5, ey = 5.8, py = 6.48;
  caja(lx0, lx1, 5.1, ey, lz0, lz1, 'metal', 0x4a5068);
  cuad([lx0, ey, lz0], [cx, ey, lz0], [lx1, ey, lz0], [cx, py, lz0], 'liso', 0x3a4060);
  cuad([lx0, ey, lz1], [cx, ey, lz1], [lx1, ey, lz1], [cx, py, lz1], 'liso', 0x3a4060);
  cuad([lx0, ey, lz0], [cx, py, lz0], [cx, py, lz1], [lx0, ey, lz1], 'metal', ROOF);
  cuad([lx1, ey, lz0], [cx, py, lz0], [cx, py, lz1], [lx1, ey, lz1], 'metal', ROOF);
  // white edging on the peak
  const ez = lz0 - 0.02;
  cuad([lx0, ey - 0.03, ez], [cx, py - 0.05, ez], [cx, py + 0.05, ez], [lx0, ey + 0.07, ez], 'liso', WHITE);
  cuad([lx1, ey - 0.03, ez], [cx, py - 0.05, ez], [cx, py + 0.05, ez], [lx1, ey + 0.07, ez], 'liso', WHITE);
  caja(cx - 0.05, cx + 0.05, py - 0.03, py + 0.05, ez, lz1, 'metal', 0xb9bcbe);

  // ---------- large projecting corrugated sign fascia ----------
  const fy0 = 2.85, fy1 = 5.9, fz = -0.35;
  caja(0, W, fy0, fy1, fz, 0, 'liso', NAVY);
  const n = 46;
  for (let i = 0; i < n; i++) {
    const x = 0.14 + (W - 0.28) * (i + 0.5) / n;
    caja(x - 0.035, x + 0.035, fy0 + 0.08, fy1 - 0.08, fz - 0.03, fz, 'liso', NAVY2);
  }
  // white frame
  caja(0, W, fy1 - 0.09, fy1, fz - 0.1, fz, 'liso', WHITE);
  caja(0, W, fy0, fy0 + 0.08, fz - 0.1, fz, 'liso', WHITE);
  caja(0, 0.09, fy0 + 0.08, fy1 - 0.09, fz - 0.1, fz, 'liso', WHITE);
  caja(W - 0.12, W, fy0 + 0.08, fy1 - 0.09, fz - 0.1, fz, 'liso', WHITE);
  // top flashing
  caja(0, W, fy1, fy1 + 0.04, fz - 0.1, 0.05, 'metal', 0xc9ccd0);

  // lettering
  const sz = fz - 0.035;
  const op = { fondo: NAVY, tinta: 0xf2f3f5 };
  aviso('frente', 2.7, 6.0, 4.88, 5.24, sz, 'COLCHONES', op);
  aviso('frente', 2.55, 6.2, 4.2, 4.85, sz, 'Confort', op);
  aviso('frente', 3.0, 6.3, 3.58, 4.2, sz, 'Center', op);
  aviso('frente', 2.6, 6.15, 2.96, 3.24, sz, 'CUIDA TUS SUEÑOS', op);
  aviso('frente', 0.5, 1.9, 3.2, 3.52, sz, 'Beautyrest', op);
  caja(6.42, 7.8, 3.14, 3.58, fz - 0.05, fz, 'liso', WHITE);
  aviso('frente', 6.45, 7.77, 3.17, 3.55, fz - 0.055, 'AMERICANA DE COLCHONES', { fondo: 0x2b4a86, tinta: 0xf2f3f5 });

  // white dot beside "Confort"
  const dx = 2.12, dy = 4.5, r = 0.26, dz = sz - 0.012;
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, b = a + Math.PI / 8, c = a + Math.PI / 4;
    cuad([dx, dy, dz],
      [dx + r * Math.cos(a), dy + r * Math.sin(a), dz],
      [dx + r * Math.cos(b), dy + r * Math.sin(b), dz],
      [dx + r * Math.cos(c), dy + r * Math.sin(c), dz], 'liso', 0xf2f3f5);
  }

  // blue swoosh, tapered at both ends
  const N = 18, P0 = [1.3, 4.08], P1 = [3.3, 2.95], P2 = [6.35, 3.68];
  const pt = (t) => {
    const u = 1 - t;
    return [u * u * P0[0] + 2 * u * t * P1[0] + t * t * P2[0],
            u * u * P0[1] + 2 * u * t * P1[1] + t * t * P2[1],
            0.01 + 0.085 * Math.sin(Math.PI * t)];
  };
  for (let i = 0; i < N; i++) {
    const a = pt(i / N), b = pt((i + 1) / N);
    cuad([a[0], a[1] - a[2], dz], [b[0], b[1] - b[2], dz],
         [b[0], b[1] + b[2], dz], [a[0], a[1] + a[2], dz], 'liso', BLUE);
  }

  // ---------- ground floor: two recessed shopfronts behind roller grilles ----------
  caja(0, 0.38, 0, 2.5, 0, 0.5, 'liso', NAVY);
  caja(3.76, 3.96, 0, 2.5, 0.05, 0.5, 'liso', DARK);
  caja(7.6, W, 0, 2.5, 0, 0.5, 'liso', NAVY);
  // lintel and shutter housing under the sign
  caja(0, W, 2.5, 2.85, -0.06, 0, 'liso', DARK);
  // plinth
  caja(0, 0.38, 0, 0.15, -0.03, 0, 'liso', DARK);
  caja(7.6, W, 0, 0.15, -0.03, 0, 'liso', DARK);

  const bays = [[0.38, 3.76], [3.96, 7.6]];
  for (let k = 0; k < 2; k++) {
    const a = bays[k][0], b = bays[k][1];
    caja(a, b, 0, 0.1, 0.1, 0.5, 'concreto', 0x6c6e78);
    ventana('frente', a + 0.03, b - 0.03, 0.12, 2.47, 0.5,
      { vidrio: 0x34435c, marco: 0x2a2f4c, nx: 3, ny: 1 });
    // signs on the glass, seen through the grille
    const m = (a + b) / 2;
    aviso('frente', a + 0.35, m - 0.15, 1.75, 2.2, 0.42, 'Confort Center',
      { fondo: 0x2c4a78, tinta: 0xc9d6e6 });
    aviso('frente', m + 0.1, b - 0.25, 1.75, 2.2, 0.42, 'AMERICANA DE COLCHONES',
      { fondo: 0x2c4a78, tinta: 0xc9d6e6 });
    // horizontal slats
    const s = 22;
    for (let i = 0; i < s; i++) {
      const y = 0.16 + i * 0.105;
      caja(a, b, y, y + 0.042, 0.2, 0.23, 'metal', SLAT);
    }
    // bottom bar, guides and vertical links
    caja(a, b, 0.1, 0.17, 0.17, 0.25, 'metal', 0x6f757e);
    caja(a, a + 0.06, 0.1, 2.5, 0.15, 0.27, 'metal', 0x4b5064);
    caja(b - 0.06, b, 0.1, 2.5, 0.15, 0.27, 'metal', 0x4b5064);
    for (let i = 1; i < 8; i++) {
      const x = a + (b - a) * i / 8;
      caja(x - 0.012, x + 0.012, 0.1, 2.5, 0.19, 0.235, 'metal', 0x737985);
    }
  }

  // ---------- back facade (inferred) ----------
  caja(0.9, 1.95, 0, 2.2, D - 0.04, D, 'metal', 0x4a4f5c);
  ventana('fondo', 2.9, 4.7, 1.1, 2.2, D - 0.07, { vidrio: 0x46525c, marco: 0x6d7074, nx: 2 });
  ventana('fondo', 5.4, 7.2, 1.1, 2.2, D - 0.07, { vidrio: 0x46525c, marco: 0x6d7074, nx: 2 });
  ventana('fondo', 2.9, 4.7, 3.5, 4.5, D - 0.07, { vidrio: 0x46525c, marco: 0x6d7074, nx: 2 });
  ventana('fondo', 5.4, 7.2, 3.5, 4.5, D - 0.07, { vidrio: 0x46525c, marco: 0x6d7074, nx: 2 });
}
