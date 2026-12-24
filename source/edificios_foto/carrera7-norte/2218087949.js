export const medidas = { ancho: 9.3, fondo: 7.7, alto: 4.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Photos 1, 2 and 4 show the dark graffiti wall; photos 3 and 5 show the blue-fascia shopfront.
  // They are combined here: graffiti wall to the street, shopfront on the right side and rear wing.
  // The rear wing's street-facing glazing is inferred: it is not visible in photos 1 and 2.
  const NEGRO = 0x26282c, GRIS = 0xaaa79f, BLANCO = 0xd3d2cc, AZUL = 0x24408f;
  const TEAL = 0x4c9a92, PLATA = 0xb9b8b8, OSC = 0x34363a, VID = 0x27323a, ROJO = 0xc22a30;
  const W = 6.2, H = 4.9, HP = 4.0;
  const zf = x => x * 1.2 / 9.3;
  const zb = x => 7.7 - x * 0.4 / 9.3;
  const P = (x, y, o) => [x, y, zf(x) - o];

  // ---- main volume ----
  caja(0.04, W - 0.02, 0, 4.68, 0.86, 7.38, 'concreto', 0x77756f);
  cuad(P(0, 0, 0), P(W, 0, 0), P(W, HP, 0), P(0, HP, 0), 'liso', NEGRO);
  cuad(P(0, HP, 0), P(W, HP, 0), P(W, H, 0), P(0, H, 0), 'liso', GRIS);
  cuad([0, 0, 0], [0, 0, 7.7], [0, HP, 7.7], [0, HP, 0], 'concreto', 0x4a4a4a);
  cuad([0, HP, 0], [0, HP, 7.7], [0, H, 7.7], [0, H, 0], 'liso', GRIS);
  cuad([0, 0, zb(0)], [W, 0, zb(W)], [W, H, zb(W)], [0, H, zb(0)], 'ladrillo', 0x9a6550);
  cuad([W, 0, zf(W)], [W, 0, zb(W)], [W, H, zb(W)], [W, H, zf(W)], 'liso', BLANCO);
  cuad([0, 4.7, 0], [W, 4.7, zf(W)], [W, 4.7, zb(W)], [0, 4.7, zb(0)], 'metal', 0x8b8c8a);
  for (let i = 1; i < 12; i++) {
    caja(i * W / 12 - 0.03, i * W / 12 + 0.03, 4.69, 4.75, 0.9, 7.35, 'metal', 0x7b7d7c);
  }

  // Dark coping, joint and base on the oblique front
  const banda = (x0, x1, y0, y1, o, mat, col) => {
    cuad(P(x0, y0, o), P(x1, y0, o), P(x1, y1, o), P(x0, y1, o), mat, col);
    cuad(P(x0, y1, o), P(x1, y1, o), P(x1, y1, 0), P(x0, y1, 0), mat, col);
    cuad(P(x0, y0, o), P(x1, y0, o), P(x1, y0, 0), P(x0, y0, 0), mat, col);
  };
  banda(0, W, 4.85, 4.93, 0.07, 'metal', 0x303236);
  banda(0, W, 3.95, 4.03, 0.06, 'metal', 0x1c1d20);
  banda(0, W, 0, 0.28, 0.02, 'concreto', 0x4b4844);
  [1.9, 3.95].forEach(x => banda(x - 0.012, x + 0.012, 4.03, 4.85, 0.012, 'liso', 0x85827b));

  // ---- graffiti ----
  const trazo = (pts, w, o, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.sqrt(dx * dx + dy * dy) || 1;
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      const ex = dx / l * w * 0.3, ey = dy / l * w * 0.3;
      cuad(P(a[0] - ex + nx, a[1] - ey + ny, o), P(b[0] + ex + nx, b[1] + ey + ny, o),
           P(b[0] + ex - nx, b[1] + ey - ny, o), P(a[0] - ex - nx, a[1] - ey - ny, o), 'liso', col);
    }
  };
  // Teal background clouds
  [[0.1, 1.2, 0.7, 2.6], [1.0, 2.1, 0.5, 2.75], [2.0, 3.3, 0.65, 2.8], [3.2, 4.5, 0.5, 2.65], [4.4, 5.6, 0.7, 2.5]].forEach((r, i) => {
    cuad(P(r[0], r[2] + 0.25, 0.012 + i * 0.001), P(r[1], r[2], 0.012 + i * 0.001),
         P(r[1] - 0.1, r[3], 0.012 + i * 0.001), P(r[0] + 0.15, r[3] - 0.2, 0.012 + i * 0.001), 'liso', i % 2 ? 0x28525a : 0x2d626a);
  });
  // Brick and yellow patch at the left end
  cuad(P(0, 0.3, 0.02), P(0.16, 0.3, 0.02), P(0.35, 1.3, 0.02), P(0, 1.3, 0.02), 'ladrillo', 0x7d4536);
  cuad(P(0, 1.4, 0.021), P(0.2, 1.5, 0.021), P(0.16, 2.6, 0.021), P(0, 2.7, 0.021), 'liso', 0xc9a53c);
  // Large silver letters
  const letras = [
    [[0.3, 2.3], [1.25, 2.35], [0.45, 1.15], [1.4, 1.1]],
    [[1.55, 1.15], [1.85, 2.3], [2.3, 1.2], [1.65, 1.5]],
    [[2.45, 1.15], [2.5, 2.3], [3.05, 1.2], [3.1, 2.3]],
    [[4.05, 2.3], [3.4, 2.2], [3.4, 1.15], [4.1, 1.1]],
    [[3.45, 1.7], [3.95, 1.7]],
    [[4.4, 1.0], [4.4, 2.3], [5.1, 2.1], [4.6, 1.65], [5.35, 1.0]]
  ];
  letras.forEach(l => trazo(l, 0.52, 0.026, 0x111215));
  letras.forEach((l, i) => trazo(l, 0.36, 0.034 + i * 0.0005, PLATA));
  letras.forEach(l => trazo(l, 0.03, 0.042, 0x55575b));
  // Upper outlined lettering
  const contorno = (cx, cy, rx, ry, col) => {
    const pts = [];
    for (let i = 0; i <= 8; i++) {
      const a = i * Math.PI / 4 + 0.3;
      pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    trazo(pts, 0.04, 0.03, col);
  };
  trazo([[1.75, 3.1], [1.8, 3.65], [1.98, 3.3], [2.15, 3.68], [2.2, 3.1]], 0.05, 0.03, TEAL);
  trazo([[2.3, 3.1], [2.47, 3.7], [2.65, 3.1]], 0.05, 0.03, TEAL);
  [2.9, 3.27, 3.64, 4.0].forEach(x => {
    contorno(x, 3.4, 0.2, 0.33, TEAL);
    contorno(x, 3.4, 0.08, 0.15, TEAL);
  });
  [4.45, 4.95, 5.45].forEach(x => {
    contorno(x, 3.38, 0.27, 0.42, 0x92969a);
    contorno(x + 0.03, 3.4, 0.12, 0.2, 0x92969a);
  });
  trazo([[0.95, 2.95], [1.5, 2.95], [1.5, 3.75], [0.95, 3.75], [0.95, 2.95]], 0.04, 0.03, TEAL);
  trazo([[1.05, 3.05], [1.4, 3.6]], 0.04, 0.03, TEAL);
  trazo([[1.4, 3.05], [1.05, 3.6]], 0.04, 0.03, TEAL);
  trazo([[0.4, 3.2], [0.4, 3.65], [0.72, 3.65], [0.72, 3.2]], 0.03, 0.03, 0x3a716f);
  // White tags at the right end and on the parapet
  trazo([[4.9, 2.55], [5.1, 2.15], [5.3, 2.65]], 0.05, 0.05, 0xc5c8c8);
  [[5.35, 1.7], [5.55, 1.95], [5.73, 2.15], [5.9, 2.35]].forEach(c => contorno(c[0], c[1], 0.1, 0.13, 0xc5c8c8));
  trazo([[5.7, 0.7], [5.9, 0.95], [5.7, 1.2], [5.95, 1.45]], 0.04, 0.03, 0x4b7a5a);
  [4.65, 4.85, 5.05, 5.25].forEach(x => contorno(x, 4.4, 0.1, 0.12, OSC));
  trazo([[4.5, 4.23], [5.45, 4.3]], 0.025, 0.03, OSC);
  trazo([[5.86, 3.3], [6.08, 3.3]], 0.09, 0.03, 0xc8a83c);
  trazo([[5.97, 3.18], [5.97, 3.42]], 0.09, 0.031, 0xc8a83c);

  // ---- right side: shopfront with blue fascia ----
  caja(W, W + 0.14, HP, H, 0.9, 5.5, 'liso', AZUL);
  caja(W, W + 0.16, HP, 4.55, 0.83, 0.9, 'liso', ROJO);
  caja(W, W + 0.05, 0, 0.3, 0.9, 5.5, 'concreto', 0x77787a);
  aviso('der', 1.15, 2.5, 4.2, 4.75, W + 0.15, 'UMA', {fondo: AZUL, tinta: 0xe03a40});
  aviso('der', 2.9, 5.1, 4.25, 4.65, W + 0.15, 'COLCAMER CR7', {fondo: AZUL, tinta: 0xffffff});
  ventana('der', 1.6, 3.6, 0.8, 3.75, W, {vidrio: VID, marco: 0x1d1f22, nx: 4, ny: 3});
  ventana('der', 3.85, 5.3, 0.05, 3.75, W, {vidrio: VID, marco: 0x1d1f22, nx: 2, ny: 2});

  // ---- rear right wing ----
  const X1 = 9.24, ZF = 5.5;
  caja(W, X1, 0, 4.7, ZF, 7.26, 'liso', BLANCO);
  caja(W, X1 + 0.04, 3.85, 4.8, ZF - 0.12, ZF, 'liso', AZUL);
  caja(X1, X1 + 0.04, 3.85, 4.8, ZF, 7.26, 'liso', AZUL);
  techo(W, X1, ZF, 7.26, 4.72, 'metal', 0x8b8c8a);
  aviso('frente', 6.75, 8.85, 4.05, 4.62, ZF - 0.13, 'BAJAJ', {fondo: AZUL, tinta: 0xffffff});
  ventana('frente', 6.45, 7.65, 0.05, 2.75, ZF, {vidrio: VID, marco: 0x1d1f22, nx: 2, ny: 2});
  ventana('frente', 7.8, 9.05, 0.75, 2.75, ZF, {vidrio: VID, marco: 0x1d1f22, nx: 3, ny: 2});
  ventana('frente', 6.45, 9.05, 3.05, 3.75, ZF, {vidrio: VID, marco: 0x1d1f22, nx: 6, ny: 1});
  ventana('der', 5.85, 6.95, 0.9, 3.5, X1, {vidrio: VID, marco: 0x1d1f22, nx: 2, ny: 3});
  ventana('fondo', 7.2, 8.4, 2.2, 3.2, 7.26, {vidrio: VID, marco: 0x55585a, nx: 2, ny: 1});

  // ---- light corrugated carport beside the wall ----
  caja(W, 9.2, 2.86, 2.94, 2.2, ZF, 'metal', 0xcfd5d0);
  caja(W, 9.2, 2.76, 2.95, 2.14, 2.2, 'metal', 0xe0e3df);
  for (let i = 0; i < 12; i++) {
    const x = W + 0.12 + i * 0.255;
    caja(x, x + 0.06, 2.94, 2.98, 2.2, ZF - 0.02, 'metal', 0xb3beb7);
  }
  caja(9.1, 9.2, 0, 2.86, 2.2, 2.3, 'metal', 0xd8dad8);
  caja(9.1, 9.2, 0, 2.86, 3.9, 4.0, 'metal', 0xd8dad8);
  caja(9.12, 9.18, 2.74, 2.86, 2.2, ZF, 'metal', 0xc5c9c6);
}
