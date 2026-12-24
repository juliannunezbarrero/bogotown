export const medidas = { ancho: 8.5, fondo: 42.5, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0.05, R = 8.45, T = 2.7, ZH = 1.2, ZB = 19;
  const YEL = 0xc99a2a, WHITE = 0xc9c4b6, GREY = 0x8b877e, GREEN = 0x4f8450;
  const BLUE = 0x55769b, DARK = 0x4b4d55, ROOF = 0x6b6259, BLACK = 0x1d1b22;
  const PURPLE = 0x4a2850, LILAC = 0xb5b0b8, TURQ = 0x79b5ad, ORANGE = 0xd9854f, LIME = 0xcfc850;

  // ---------- street wall, terrace and house ----------
  caja(L, R, 0, T, 0, ZB, 'concreto', GREY);
  caja(L, R, T - 0.12, T + 0.04, -0.05, 0.3, 'concreto', 0x77736a);
  caja(L, R, T, 5.5, ZH, ZB, 'liso', YEL);

  // zigzag corrugated sheet roof
  const corrugado = (x0, x1, ya, za, yb, zb, n) => {
    const w = (x1 - x0) / n, h = 0.09;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, m = a + w / 2, b = a + w;
      cuad([a, ya, za], [m, ya + h, za], [m, yb + h, zb], [a, yb, zb], 'metal', ROOF);
      cuad([m, ya + h, za], [b, ya, za], [b, yb, zb], [m, yb + h, zb], 'metal', 0x574f48);
    }
  };
  corrugado(L, 4.0, 5.55, 0.85, 6.1, ZB, 14);
  corrugado(4.0, R, 5.57, 1.5, 6.1, ZB, 15);
  caja(L, 4.0, 5.45, 5.55, 0.95, ZH + 0.1, 'liso', 0x5a4636);
  for (const x of [L, R]) {
    cuad([x, 5.5, ZH], [x, 5.5, ZB], [x, 6.1, ZB], [x, 5.56, ZH], 'liso', YEL);
  }
  pano('fondo', L, R, 5.5, 6.1, ZB, 'liso', YEL);

  // yellow facade
  ventana('frente', 0.75, 3.15, 3.55, 4.95, ZH, {marco: 0x8c6a22, nx: 3, ny: 1});
  caja(L, 4.0, T, T + 0.25, ZH - 0.03, ZH, 'liso', 0x9b7a2c);

  // ---------- white painted wall with rising top ----------
  const wx0 = 4.0, wx1 = 7.5, wz0 = 1.0, wz1 = 1.5, ya = 5.7, yb = 6.4;
  caja(wx0, wx1, T, ya, wz0, wz1, 'ladrillo', WHITE);
  cuad([wx0, ya, wz0], [wx1, ya, wz0], [wx1, yb, wz0], [wx0, ya + 0.02, wz0], 'ladrillo', WHITE);
  cuad([wx0, ya, wz1], [wx1, ya, wz1], [wx1, yb, wz1], [wx0, ya + 0.02, wz1], 'ladrillo', WHITE);
  cuad([wx1, ya, wz0], [wx1, ya, wz1], [wx1, yb, wz1], [wx1, yb, wz0], 'ladrillo', 0x94785f);
  // worn concrete coping
  const cz0 = wz0 - 0.07, cz1 = wz1 + 0.07;
  cuad([wx0, ya, cz0], [wx1, yb - 0.02, cz0], [wx1, yb + 0.12, cz0], [wx0, ya + 0.14, cz0], 'concreto', 0x77736a);
  cuad([wx0, ya, cz1], [wx1, yb - 0.02, cz1], [wx1, yb + 0.12, cz1], [wx0, ya + 0.14, cz1], 'concreto', 0x77736a);
  cuad([wx0, ya + 0.14, cz0], [wx1, yb + 0.12, cz0], [wx1, yb + 0.12, cz1], [wx0, ya + 0.14, cz1], 'concreto', 0x858178);
  cuad([wx1, yb - 0.02, cz0], [wx1, yb - 0.02, cz1], [wx1, yb + 0.12, cz1], [wx1, yb + 0.12, cz0], 'concreto', 0x77736a);
  cuad([wx0, ya, cz0], [wx0, ya, cz1], [wx0, ya + 0.14, cz1], [wx0, ya + 0.14, cz0], 'concreto', 0x77736a);
  // grass on the coping
  for (let i = 0; i < 12; i++) {
    const x = 4.3 + i * 0.26, y = ya + 0.12 + (x - wx0) / (wx1 - wx0) * (yb - ya);
    const h = 0.08 + (i * 7 % 5) * 0.025;
    cuad([x, y - 0.03, 1.2], [x + 0.14, y, 1.2], [x + 0.17, y + h, 1.24], [x + 0.03, y + h, 1.2], 'liso', 0x5c6540);
  }
  // blue lettering
  aviso('frente', 4.25, 7.3, 4.25, 5.55, wz0 - 0.02, 'OBWS', {fondo: WHITE, tinta: 0x46669b});
  aviso('frente', 5.7, 7.3, 3.55, 4.15, wz0 - 0.02, 'CREWS', {fondo: WHITE, tinta: 0x3c5488});

  // broken brick edge, stepped down to the right
  caja(wx1, 7.72, T, 6.12, wz0, wz1, 'ladrillo', 0xa08a72);
  caja(7.72, 7.9, T, 5.85, wz0, wz1, 'ladrillo', 0xb5a78f);
  caja(7.9, R, 4.75, 5.65, wz0, wz1, 'ladrillo', 0xb5a78f);
  caja(7.9, R, T, 4.75, wz0, wz1, 'ladrillo', DARK);
  for (let i = 0; i < 6; i++) {
    const y = 2.85 + i * 0.5;
    caja(7.5 + (i % 2) * 0.1, 7.82 + (i % 3) * 0.05, y, y + 0.2, wz0 - 0.05, wz0, 'ladrillo', i % 2 ? 0x8a6c55 : 0xb8ab96);
  }
  // exposed reinforcing bars
  caja(8.0, 8.03, 5.6, 7.1, 1.22, 1.25, 'metal', 0x3a3434);
  caja(8.22, 8.25, 5.6, 7.02, 1.22, 1.25, 'metal', 0x3a3434);

  // ---------- yellow pipe railing ----------
  const PIPE = 0xb08d2c;
  caja(L, 7.6, 3.85, 3.92, 0.13, 0.2, 'metal', PIPE);
  caja(7.53, 7.6, 3.85, 3.92, 0.13, wz0, 'metal', PIPE);
  for (const x of [L, 2.7, 5.5]) caja(x, x + 0.07, T, 3.9, 0.13, 0.2, 'metal', PIPE);

  // ---------- flower pots ----------
  const pots = [[0.3, 1], [1.2, 0], [2.05, 2], [3.05, 0], [4.05, 0], [6.1, 1]];
  pots.forEach(([x, tipo], k) => {
    const w = 0.62, c = k % 2 ? 0xb5654a : 0xa9553c;
    caja(x + 0.05, x + w - 0.05, T, 3.15, 0.35, 0.85, 'liso', c);
    caja(x, x + w, 3.13, 3.25, 0.3, 0.9, 'liso', 0xbd7053);
    const cx = x + w / 2, cz = 0.6;
    if (tipo === 1) {
      caja(x + 0.03, x + w - 0.03, 3.25, 3.45, 0.38, 0.82, 'liso', 0x3f5a30);
      for (let i = 0; i < 9; i++) {
        const fx = x - 0.02 + (i * 5 % 9) * 0.07, fy = 3.33 + (i % 3) * 0.08;
        caja(fx, fx + 0.1, fy, fy + 0.1, 0.33, 0.45, 'liso', 0xb3202e);
      }
    } else {
      const n = tipo === 2 ? 7 : 13, h = tipo === 2 ? 0.85 : 0.65;
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1) * 2 - 1, dz = ((i * 3) % 5 - 2) * 0.08;
        const tx = Math.max(0.06, cx + t * 0.5), ty = 3.25 + h * (1 - 0.55 * t * t);
        cuad([cx - 0.05 + t * 0.12, 3.22, cz], [cx + 0.05 + t * 0.12, 3.22, cz],
          [tx + 0.02, ty, cz + dz], [tx - 0.01, ty, cz + dz], 'liso', i % 2 ? 0x4f6b38 : 0x6f8048);
      }
    }
  });

  // ---------- street mural ----------
  const trazo = (pts, w, z, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [xa, y0] = pts[i], [xb, y1] = pts[i + 1];
      const dx = xb - xa, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * w / 2, ny = dx / l * w / 2, ex = dx / l * w * 0.25, ey = dy / l * w * 0.25;
      cuad([xa - ex + nx, y0 - ey + ny, z], [xb + ex + nx, y1 + ey + ny, z],
        [xb + ex - nx, y1 + ey - ny, z], [xa - ex - nx, y0 - ey - ny, z], 'liso', color);
    }
  };
  const letra = (pts, w, color, borde) => {
    trazo(pts, w + 0.16, -0.02, borde);
    trazo(pts, w, -0.03, color);
  };
  pano('frente', L, R, 0.35, 2.5, -0.01, 'liso', PURPLE);
  pano('frente', L, R, 0, 0.35, -0.01, 'concreto', 0x77756f);
  letra([[0.3, 0.6], [0.55, 1.2], [0.35, 1.9]], 0.36, TURQ, BLACK);
  letra([[2.9, 2.1], [2.2, 2.25], [1.4, 2.1], [1.2, 1.7], [1.7, 1.35], [2.6, 1.15], [3.1, 0.85], [2.7, 0.5], [1.4, 0.5]], 0.42, LILAC, 0xe2dfe2);
  trazo([[2.7, 2.15], [2.2, 2.27], [1.5, 2.1]], 0.1, -0.04, LIME);
  trazo([[1.3, 1.6], [1.7, 1.33], [2.4, 1.18]], 0.1, -0.04, LIME);
  trazo([[2.9, 0.75], [2.6, 0.5], [1.6, 0.48]], 0.1, -0.04, LIME);
  trazo([[1.7, 0.85], [2.3, 0.8]], 0.2, -0.03, 0x77729a);
  letra([[3.3, 2.0], [4.3, 1.95]], 0.36, TURQ, BLACK);
  letra([[3.6, 1.3], [4.4, 1.35]], 0.32, TURQ, BLACK);
  letra([[4.5, 0.5], [4.75, 1.4], [4.7, 2.25]], 0.5, TURQ, BLACK);
  letra([[4.7, 2.2], [5.4, 2.15], [5.9, 1.3], [6.3, 0.5]], 0.46, TURQ, BLACK);
  letra([[4.9, 1.1], [5.8, 1.1]], 0.26, TURQ, BLACK);
  letra([[6.1, 2.1], [7.1, 2.05], [7.5, 1.75], [6.6, 1.5]], 0.38, TURQ, BLACK);
  letra([[6.6, 1.4], [7.6, 1.3], [7.9, 0.9], [7.2, 0.55]], 0.38, TURQ, BLACK);
  trazo([[4.9, 2.25], [5.4, 2.17], [5.6, 1.85]], 0.17, -0.04, ORANGE);
  trazo([[5.9, 1.25], [6.1, 0.85]], 0.16, -0.04, ORANGE);
  trazo([[6.8, 2.1], [7.2, 2.0]], 0.17, -0.04, ORANGE);
  trazo([[7.5, 0.72], [7.8, 0.88]], 0.17, -0.04, ORANGE);
  trazo([[5.2, 0.45], [5.4, 0.85]], 0.24, -0.03, 0xaaa3bf);

  // ---------- rear yard with green brick perimeter walls ----------
  const F = 42.45;
  caja(L, R, 0, 0.1, ZB, F, 'concreto', 0x827b6f);
  caja(L, L + 0.25, 0, 2.6, ZB, F, 'ladrillo', GREEN);
  caja(R - 0.25, R, 0, 2.6, ZB, F, 'ladrillo', GREEN);
  caja(L, R, 0, 2.6, F - 0.25, F, 'ladrillo', GREEN);
  caja(L, L + 0.3, 2.6, 2.72, ZB, F, 'concreto', 0x52604a);
  caja(R - 0.3, R, 2.6, 2.72, ZB, F, 'concreto', 0x52604a);
  caja(L, R, 2.6, 2.72, F - 0.3, F, 'concreto', 0x52604a);

  // side mural: blue over green with yellow strokes
  pano('der', 0.3, F, 0, 1.35, R + 0.01, 'ladrillo', GREEN);
  pano('der', 0.3, F, 1.35, 2.5, R + 0.01, 'ladrillo', BLUE);
  const lado = (za, y0, zb, y1, w, color, x) => {
    cuad([x, y0, za], [x, y0, za + w], [x, y1, zb + w], [x, y1, zb], 'liso', color);
  };
  for (let i = 0; i < 9; i++) {
    const z = 1.5 + i * 4.5;
    const s = [[0, 0.7, 0.9, 2.2], [1.5, 2.3, 2.1, 0.8], [2.7, 0.6, 3.2, 1.9]];
    for (const [a, y0, b, y1] of s) {
      lado(z + a - 0.07, y0 - 0.06, z + b - 0.07, y1 + 0.06, 0.42, 0xd2d6d0, R + 0.02);
      lado(z + a, y0, z + b, y1, 0.26, 0xd0a03c, R + 0.03);
    }
  }

  // low corrugated shed at the back
  for (const x of [0.35, 4.15, 7.95]) {
    caja(x, x + 0.2, 0.1, 3.2, 34, 34.2, 'concreto', 0xc9c6bc);
    caja(x, x + 0.2, 0.1, 2.95, 42.0, 42.2, 'concreto', 0xc9c6bc);
  }
  caja(L, R, 3.08, 3.22, 34, 34.2, 'metal', 0x4d4640);
  caja(L, R, 2.72, 2.96, 42.2, F, 'ladrillo', GREEN);
  corrugado(L, R, 3.22, 33.7, 2.95, F, 28);

  // ---------- rear face of the house ----------
  ventana('fondo', 0.9, 2.5, 3.6, 4.9, ZB, {marco: 0x8c6a22, nx: 2});
  ventana('fondo', 5.8, 7.4, 3.6, 4.9, ZB, {marco: 0x8c6a22, nx: 2});
  ventana('fondo', 5.8, 7.4, 1.0, 2.1, ZB, {marco: 0x8c6a22, nx: 2});
  pano('fondo', 1.2, 2.2, 0.1, 2.2, ZB + 0.02, 'metal', 0x5b4a35);
}
