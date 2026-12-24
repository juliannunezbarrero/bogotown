export const medidas = { ancho: 4.2, fondo: 6.3, alto: 6.02 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a6248, BRICK_D = 0x6f4a3b, CREAM = 0xc9bb8c, CREAM_L = 0xd8cda6;
  const INK = 0x1b2230, GREEN = 0x74a673, BLUE = 0x3f74b4, PALE = 0xb9bfc4;
  const W = 4.2, D = 6.3, HW = 3.4;

  // Ground slab and street wall
  caja(0, W, 0, 0.1, 0, D, 'concreto', 0x8b877d);
  caja(0, W, 0, HW - 0.08, 0, 0.25, 'ladrillo', BRICK);
  caja(0, W, HW - 0.08, HW, -0.03, 0.28, 'ladrillo', 0x7d5140);
  pano('frente', 0, W, 0, 0.42, -0.006, 'ladrillo', BRICK_D);

  // Boundary walls: rendered on the left, brick around the right patio
  caja(0.1, 0.25, 0, HW - 0.1, 0.25, 0.95, 'liso', CREAM);
  caja(4.05, W, 0, 3.1, 0.25, D, 'ladrillo', BRICK);
  caja(3.1, 4.05, 0, 3.1, 6.12, D, 'ladrillo', BRICK);
  caja(4.03, W, 3.1, 3.16, 0.28, D, 'concreto', 0xb5b0a4);
  caja(3.1, 4.03, 3.1, 3.16, 6.1, D, 'concreto', 0xb5b0a4);

  // Broken-glass topping and razor wire
  for (let i = 0; i < 42; i++) {
    const x = i * 0.1, h = 0.05 + ((i * 7) % 5) * 0.012;
    const z = 0.06 + ((i * 3) % 4) * 0.04;
    cuad([x, HW, z], [x + 0.1, HW, z], [x + 0.065, HW + h, z], [x + 0.04, HW + h, z],
      'liso', i % 3 ? 0xd5dad4 : 0xa9b8ae);
  }
  for (let k = 0; k < 10; k++) {
    const cx = 0.24 + k * 0.41, r = 0.2, t = 0.012;
    for (let s = 0; s < 7; s++) {
      const a = Math.PI * s / 7, b = Math.PI * (s + 1) / 7;
      cuad([cx + r * Math.cos(a), HW + r * Math.sin(a), 0.14],
        [cx + r * Math.cos(b), HW + r * Math.sin(b), 0.14],
        [cx + (r - t) * Math.cos(b), HW + (r - t) * Math.sin(b), 0.14],
        [cx + (r - t) * Math.cos(a), HW + (r - t) * Math.sin(a), 0.14], 'metal', 0x9a9a96);
    }
  }

  // Graffiti, traced in photo-1 pixel coordinates
  const gx = u => Math.max(0, Math.min(W, (u - 110) / 176 * W));
  const gy = v => (820 - v) / 188 * HW;
  const shape = (pts, z, color) => {
    const q = pts.map(p => [gx(p[0]), gy(p[1]), z]);
    cuad(q[0], q[1], q[2], q[3], 'liso', color);
  };
  const letter = pts => {
    let cx = 0, cy = 0;
    for (const p of pts) { cx += p[0] / 4; cy += p[1] / 4; }
    const big = pts.map(p => {
      const dx = p[0] - cx, dy = p[1] - cy, l = Math.sqrt(dx * dx + dy * dy);
      return [p[0] + dx / l * 5, p[1] + dy / l * 5];
    });
    shape(big, -0.026, GREEN);
    shape(pts, -0.036, INK);
  };
  shape([[110, 782], [150, 776], [196, 780], [190, 797]], -0.012, PALE);
  shape([[110, 780], [150, 778], [150, 800], [112, 798]], -0.012, PALE);
  shape([[205, 672], [252, 680], [262, 700], [215, 700]], -0.012, PALE);
  shape([[132, 664], [176, 662], [172, 676], [136, 678]], -0.012, 0x6d8fb5);
  shape([[165, 708], [210, 704], [214, 750], [170, 752]], -0.018, BLUE);
  shape([[110, 690], [124, 684], [128, 750], [110, 752]], -0.018, BLUE);
  shape([[236, 690], [262, 694], [262, 745], [240, 748]], -0.018, BLUE);
  letter([[111, 702], [160, 672], [176, 690], [120, 735]]);
  letter([[112, 742], [165, 705], [186, 735], [130, 775]]);
  letter([[160, 671], [205, 665], [242, 692], [185, 705]]);
  letter([[180, 722], [215, 692], [246, 702], [206, 752]]);
  letter([[150, 748], [205, 737], [226, 760], [165, 776]]);
  letter([[238, 718], [286, 690], [286, 716], [250, 735]]);
  letter([[236, 738], [276, 726], [286, 756], [246, 766]]);
  // Thin highlights inside the letters
  const strokes = [
    [118, 726, 168, 684], [128, 762, 172, 722], [172, 680, 226, 688],
    [196, 738, 232, 704], [162, 764, 212, 750], [246, 756, 280, 742], [250, 724, 284, 704]
  ];
  for (const s of strokes)
    shape([[s[0], s[1]], [s[2], s[3]], [s[2], s[3] + 2.4], [s[0], s[1] + 2.4]], -0.045, GREEN);
  // Green drop shadow with dark ticks
  shape([[114, 776], [204, 764], [204, 775], [114, 788]], -0.026, GREEN);
  for (let i = 0; i < 9; i++) {
    const u = 118 + i * 9.5, v = 777 - i * 1.27;
    shape([[u, v], [u + 4, v - 0.5], [u + 4, v + 8], [u, v + 8.5]], -0.036, INK);
  }

  // Small gabled house behind the wall, ridge parallel to the street
  const X0 = 0.1, X1 = 3.1, Z0 = 0.9, Z1 = 6.1;
  const E0 = 0.7, E1 = 6.3, ZR = 3.5, YE = 3.95, YR = 5.88;
  const roofY = z => YE + (YR - YE) * (z <= ZR ? (z - E0) / (ZR - E0) : (E1 - z) / (E1 - ZR));
  caja(X0, X1, 0, 4.0, Z0, Z1, 'liso', CREAM);
  for (const x of [X0, X1]) {
    const col = x === X0 ? CREAM : CREAM_L;
    cuad([x, 3.99, Z0], [x, 3.99, ZR], [x, YR, ZR], [x, roofY(Z0), Z0], 'liso', col);
    cuad([x, 3.99, ZR], [x, 3.99, Z1], [x, roofY(Z1), Z1], [x, YR, ZR], 'liso', col);
  }

  // Clay tile roof: stepped courses of ridged tiles
  const tiles = [0x7c4438, 0x6b3b33, 0x874c3c, 0x5c3731];
  const RX = 3.2, ribs = 14, rows = 9, rw = RX / ribs;
  for (let side = 0; side < 2; side++) {
    const ze = side ? E1 : E0;
    cuad([0, YE, ze], [RX, YE, ze], [RX, YR, ZR], [0, YR, ZR], 'liso', 0x52332c);
    for (let j = 0; j < rows; j++) {
      const za = ze + (ZR - ze) * j / rows, zb = ze + (ZR - ze) * (j + 1) / rows;
      const ya = roofY(za) + 0.035, yb = roofY(zb) + 0.008;
      for (let i = 0; i < ribs; i++) {
        const a = i * rw, m = a + rw / 2, b = a + rw;
        const c = tiles[(i * 5 + j * 3 + (i * j) % 3) % 4];
        cuad([a, ya, za], [m, ya + 0.065, za], [m, yb + 0.065, zb], [a, yb, zb], 'liso', c);
        cuad([m, ya + 0.065, za], [b, ya, za], [b, yb, zb], [m, yb + 0.065, zb], 'liso', c);
      }
    }
    // Verge boards along both gables
    for (const x of [0, RX])
      cuad([x, YE - 0.12, ze], [x, YE + 0.05, ze], [x, YR + 0.05, ZR], [x, YR - 0.12, ZR],
        'liso', x === 0 ? 0xa99b72 : 0x4d3a33);
  }
  caja(0, RX, YR - 0.05, 6.02, ZR - 0.1, ZR + 0.1, 'liso', 0x70402f);
  caja(0, RX, YE - 0.12, YE, E0, Z0 + 0.02, 'liso', 0x5a4036);
  caja(0, RX, YE - 0.12, YE, Z1 - 0.02, E1, 'liso', 0x5a4036);

  // Inferred openings: the street wall hides the house front in the photos
  const glass = { vidrio: 0x52636b, marco: 0xd8d5c8, nx: 2, ny: 2 };
  ventana('frente', 0.3, 1.5, 2.1, 3.78, Z0, glass);
  ventana('frente', 1.7, 2.9, 2.1, 3.78, Z0, glass);
  ventana('fondo', 0.5, 1.4, 1.1, 2.4, Z1, glass);
  ventana('fondo', 1.8, 2.7, 1.1, 2.4, Z1, glass);
  ventana('der', 3.6, 4.9, 1.1, 2.4, X1, glass);
  caja(X1, X1 + 0.05, 0.1, 2.2, 1.7, 2.6, 'metal', 0x6d6e6b);
}
