export const medidas = { ancho: 9.7, fondo: 22.9, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.7, ZB = 22.8, ZR = 0.45;
  const TAN = 0xb39c75, TAN2 = 0xa58e68, CREMA = 0xc9b88f, OSC = 0x24242a, BLANCO = 0xd9d6cc, NEGRO = 0x17171a;

  // ---------- drawing helpers for the murals (on front-facing planes) ----------
  const trazo = (pts, w, z, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy);
      if (l < 0.001) continue;
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      const ex = dx / l * w * 0.3, ey = dy / l * w * 0.3;
      cuad([ax - ex + nx, ay - ey + ny, z], [ax - ex - nx, ay - ey - ny, z],
           [bx + ex - nx, by + ey - ny, z], [bx + ex + nx, by + ey + ny, z], 'liso', col);
    }
  };
  const elipse = (cx, cy, rx, ry, z, col) => {
    const n = 8, m = 1.4;
    for (let i = 0; i < n; i++) {
      const t0 = -m + 2 * m * i / n, t1 = -m + 2 * m * (i + 1) / n;
      const c0 = Math.cos(t0) * rx, c1 = Math.cos(t1) * rx;
      const y0 = cy + Math.sin(t0) * ry, y1 = cy + Math.sin(t1) * ry;
      cuad([cx - c0, y0, z], [cx + c0, y0, z], [cx + c1, y1, z], [cx - c1, y1, z], 'liso', col);
    }
  };
  const burbuja = (cx, cy, rx, ry, z, borde, dentro, g) => {
    elipse(cx, cy, rx, ry, z, borde);
    elipse(cx, cy, rx - g, ry - g, z - 0.004, dentro);
  };
  const garabato = (x0, x1, y0, y1, n, w, z, col) => {
    const p = [];
    for (let i = 0; i <= n; i++) {
      const up = i % 2 ? 1 - 0.13 * (i % 3) : 0.14 * (i % 4);
      p.push([x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * up]);
    }
    trazo(p, w, z, col);
  };

  // ---------- main volume ----------
  caja(0, W, 0, 5.6, ZR, ZB, 'concreto', TAN2);
  // perimeter parapets
  caja(0, 0.18, 5.6, 6.0, ZR, ZB, 'concreto', 0xa39a88);
  caja(W - 0.18, W, 5.6, 6.0, ZR, ZB, 'concreto', 0xa39a88);
  caja(0.18, W - 0.18, 5.6, 6.0, ZB - 0.18, ZB, 'concreto', 0xa39a88);
  // low sheet roof behind the parapet
  const zr = 11.6;
  inclinado(0.18, W - 0.18, 5.62, ZR, 5.95, zr, 'metal', 0x8d8f8e);
  inclinado(0.18, W - 0.18, 5.95, zr, 5.62, ZB - 0.18, 'metal', 0x858786);
  caja(0.18, W - 0.18, 5.6, 5.98, zr - 0.1, zr + 0.1, 'metal', 0x777a7a);
  // blank plastered party walls
  pano('izq', ZR, ZB, 0, 6.0, 0, 'concreto', 0x9d9584);
  pano('der', ZR, ZB, 0, 6.0, W, 'concreto', 0xa09886);

  // ---------- upper storey frame ----------
  caja(0, 0.58, 3.7, 5.52, 0, ZR, 'concreto', TAN);
  caja(4.08, 5.1, 3.7, 5.52, 0, ZR, 'concreto', TAN);
  caja(9.3, W, 3.7, 5.52, 0, ZR, 'concreto', TAN);
  caja(0, W, 5.52, 6.22, 0, ZR, 'concreto', TAN);
  caja(0, W, 6.22, 6.3, -0.04, ZR + 0.04, 'concreto', 0x8f7d60);
  caja(0.58, 4.08, 3.7, 3.84, 0, ZR, 'concreto', CREMA);
  caja(5.1, 9.3, 3.7, 3.84, 0, ZR, 'concreto', CREMA);

  // left opening: painted-over panel + glazed half, low transom strip
  const MAR = 0x6f6a5e, VID = 0x39444a;
  ventana('frente', 0.6, 2.32, 4.12, 5.5, ZR, { vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.04 });
  ventana('frente', 2.32, 4.06, 4.12, 5.5, ZR, { vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.04 });
  ventana('frente', 0.6, 4.06, 3.84, 4.12, ZR, { vidrio: 0x7c888c, marco: MAR, grosor: 0.04, saliente: 0.04, nx: 4 });
  const zv = 0.405;
  pano('frente', 0.68, 2.25, 4.19, 5.43, zv, 'liso', 0xa9693a);
  garabato(0.78, 2.15, 4.85, 5.35, 9, 0.05, zv - 0.005, 0x5d2f22);
  garabato(0.78, 2.15, 4.3, 4.78, 8, 0.05, zv - 0.005, 0x6b3524);
  // green-capped face
  elipse(3.25, 4.72, 0.7, 0.5, zv, NEGRO);
  elipse(3.25, 4.7, 0.63, 0.43, zv - 0.005, 0xc9cbb8);
  elipse(3.22, 5.08, 0.68, 0.33, zv - 0.01, 0x2f6b4c);
  trazo([[2.6, 4.92], [3.2, 4.98], [3.88, 4.88]], 0.06, zv - 0.015, NEGRO);
  trazo([[2.85, 4.76], [3.12, 4.7]], 0.05, zv - 0.015, NEGRO);
  trazo([[3.38, 4.7], [3.65, 4.76]], 0.05, zv - 0.015, NEGRO);
  trazo([[2.95, 4.47], [3.25, 4.54], [3.55, 4.45]], 0.045, zv - 0.015, NEGRO);

  // right opening: three panes with yellow/black piece
  ventana('frente', 5.12, 6.55, 3.84, 5.5, ZR, { vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.04 });
  ventana('frente', 6.55, 8.35, 3.84, 5.5, ZR, { vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.04 });
  ventana('frente', 8.35, 9.28, 3.84, 5.5, ZR, { vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.04 });
  pano('frente', 5.35, 5.95, 4.7, 5.35, zv, 'liso', 0x65573d);
  garabato(5.43, 5.87, 4.78, 5.27, 5, 0.04, zv - 0.005, 0x292620);
  garabato(5.3, 6.35, 4.2, 4.45, 9, 0.03, zv, 0x5a4a78);
  const letras = [[6.75, 4.62, 0.42, 0.52], [7.3, 4.58, 0.4, 0.55], [7.85, 4.66, 0.4, 0.5], [8.35, 4.6, 0.4, 0.5], [8.8, 4.58, 0.36, 0.46]];
  for (const [x, y, a, b] of letras) elipse(x, y, a, b, zv, 0x111112);
  for (const [x, y, a, b] of letras) elipse(x, y, a - 0.1, b - 0.11, zv - 0.005, 0xa8953f);
  trazo([[6.95, 4.88], [6.6, 4.8], [6.85, 4.6], [6.58, 4.38]], 0.06, zv - 0.01, NEGRO);
  trazo([[7.2, 4.95], [7.25, 4.55], [7.45, 4.9]], 0.06, zv - 0.01, NEGRO);
  trazo([[7.3, 4.55], [7.35, 4.25]], 0.06, zv - 0.01, NEGRO);
  trazo([[7.75, 4.9], [7.98, 4.7], [7.72, 4.55], [7.98, 4.35]], 0.06, zv - 0.01, NEGRO);
  trazo([[8.25, 4.85], [8.45, 4.62], [8.25, 4.35]], 0.06, zv - 0.01, NEGRO);
  trazo([[8.68, 4.82], [8.92, 4.78], [8.75, 4.35]], 0.06, zv - 0.01, NEGRO);
  burbuja(6.2, 4.9, 0.17, 0.14, zv, NEGRO, 0xa8953f, 0.05);

  // dark feather figure on the central pier
  trazo([[4.38, 4.1], [4.55, 4.35], [4.68, 4.65], [4.75, 5.0]], 0.13, -0.012, 0x3b3026);
  for (let i = 0; i < 4; i++) trazo([[4.42 + i * 0.07, 4.2 + i * 0.18], [4.62 + i * 0.06, 4.24 + i * 0.18]], 0.06, -0.016, 0x3b3026);

  // ---------- band between storeys ----------
  caja(0, W, 2.6, 3.7, 0, ZR, 'concreto', TAN2);
  caja(0, 3.35, 2.68, 3.62, -0.12, 0, 'concreto', CREMA);
  caja(3.35, 6.38, 3.52, 3.7, -0.12, 0, 'concreto', TAN);
  caja(3.35, 6.38, 2.6, 2.82, -0.12, 0, 'concreto', CREMA);
  for (const x of [0.12, 2.68]) {
    pano('frente', x, x + 0.34, 2.9, 3.42, -0.13, 'liso', 0xa9a081);
    garabato(x + 0.04, x + 0.3, 2.95, 3.37, 5, 0.045, -0.137, 0x2c2a27);
  }
  garabato(0.7, 1.35, 3.0, 3.3, 6, 0.03, -0.13, 0x6b6252);
  // row of small painted figures
  for (let i = 0; i < 6; i++) {
    const x = 4.2 + i * 0.35;
    elipse(x, 3.33, 0.11, 0.1, -0.012, 0x4d3b2b);
    trazo([[x, 3.28], [x + 0.06, 3.1], [x - 0.06, 2.94]], 0.08, -0.016, 0x4d3b2b);
  }
  // GUARAPO sign box
  caja(6.38, W, 2.68, 3.78, -0.24, 0, 'liso', BLANCO);
  aviso('frente', 6.6, 8.85, 3.12, 3.72, -0.25, 'GUARAPO', { fondo: BLANCO, tinta: 0xcf8748 });
  garabato(6.48, 7.95, 2.76, 3.06, 17, 0.04, -0.255, NEGRO);
  garabato(8.25, 9.6, 2.78, 3.04, 9, 0.045, -0.255, NEGRO);
  burbuja(9.25, 3.4, 0.24, 0.25, -0.252, 0x35332f, 0xb9b5a6, 0.05);
  garabato(9.1, 9.4, 3.27, 3.53, 5, 0.03, -0.262, 0x35332f);

  // ---------- ground floor piers ----------
  caja(0, 3.3, 0, 2.6, 0, ZR, 'concreto', TAN);
  caja(4.35, 5.15, 0, 2.6, 0, ZR, 'concreto', CREMA);
  caja(6.15, 6.6, 0, 2.6, -0.05, ZR, 'liso', BLANCO);
  caja(8.95, W, 0, 2.6, 0, ZR, 'liso', 0xcfcabb);
  caja(0, 3.3, 0, 0.12, -0.03, 0, 'concreto', 0x7d7466);
  caja(0, 0.42, 0.12, 2.6, -0.05, 0, 'concreto', CREMA);
  pano('frente', 0.08, 0.36, 0.14, 1.1, -0.06, 'metal', 0x1f1f20);
  garabato(0.08, 0.36, 1.5, 2.2, 5, 0.035, -0.06, 0x4a443a);

  // bubble character mural
  const MG = 0x6d2a3c, RS = 0xc9a48d;
  const cuerpo = [[1.05, 0.95, 0.42, 0.42], [1.65, 0.85, 0.5, 0.45], [2.2, 0.98, 0.4, 0.42], [1.55, 1.45, 0.62, 0.5]];
  for (const [x, y, a, b] of cuerpo) elipse(x, y, a, b, -0.008, MG);
  for (const [x, y, a, b] of cuerpo) elipse(x, y, a - 0.06, b - 0.06, -0.013, RS);
  burbuja(1.65, 2.2, 0.42, 0.24, -0.016, 0x33262a, 0xbda27c, 0.05);
  burbuja(1.6, 1.98, 0.72, 0.13, -0.021, 0x33262a, 0xbda27c, 0.04);
  elipse(1.4, 1.66, 0.14, 0.13, -0.018, 0xe0dccb);
  elipse(1.76, 1.66, 0.14, 0.13, -0.018, 0xe0dccb);
  elipse(1.43, 1.63, 0.05, 0.06, -0.023, NEGRO);
  elipse(1.79, 1.63, 0.05, 0.06, -0.023, NEGRO);
  trazo([[1.15, 1.35], [1.55, 1.24], [1.98, 1.36]], 0.06, -0.02, 0x9c2f3f);
  garabato(1.0, 1.4, 0.75, 1.0, 5, 0.03, -0.02, MG);
  garabato(1.85, 2.3, 0.75, 1.0, 5, 0.03, -0.02, MG);
  // white/dark figure next to the first door
  trazo([[3.0, 0.25], [3.05, 0.9], [3.02, 1.35]], 0.3, -0.01, 0x2f4d4e);
  elipse(3.05, 1.6, 0.19, 0.24, -0.014, 0xd2d3c6);
  trazo([[2.95, 1.62], [3.13, 1.58]], 0.04, -0.019, NEGRO);
  trazo([[2.92, 0.4], [3.12, 0.8], [2.95, 1.2]], 0.05, -0.016, 0xc5c8ba);

  // ---------- doors (recessed) ----------
  const puerta = (a0, a1) => {
    caja(a0, a1, 0, 0.1, 0.05, ZR, 'concreto', 0x6d675d);
    caja(a0, a1, 0.1, 2.6, 0.32, ZR, 'metal', OSC);
    const m = (a0 + a1) / 2;
    caja(a0, a0 + 0.06, 0.1, 2.6, 0.27, 0.32, 'metal', 0x3a393b);
    caja(a1 - 0.06, a1, 0.1, 2.6, 0.27, 0.32, 'metal', 0x3a393b);
    caja(a0 + 0.06, a1 - 0.06, 2.12, 2.18, 0.27, 0.32, 'metal', 0x3a393b);
    caja(m - 0.02, m + 0.02, 0.1, 2.12, 0.29, 0.32, 'metal', 0x3a393b);
  };
  puerta(3.3, 4.35);
  puerta(5.15, 6.15);
  const zp = 0.28;
  burbuja(3.8, 1.72, 0.32, 0.26, zp, 0xc8c8bd, 0x2c2e33, 0.06);
  garabato(3.6, 4.0, 1.6, 1.85, 5, 0.04, zp - 0.01, 0xc8c8bd);
  burbuja(3.95, 0.85, 0.32, 0.5, zp, 0xb9c4c8, 0x3e6f9c, 0.06);
  trazo([[3.8, 1.05], [4.1, 0.95], [3.82, 0.75], [4.08, 0.6]], 0.05, zp - 0.01, 0xd8c65c);
  garabato(3.42, 4.22, 2.26, 2.5, 7, 0.035, zp, 0xa9a9a2);
  burbuja(5.65, 1.25, 0.38, 0.5, zp, 0xc9bcc8, 0x54304f, 0.06);
  trazo([[5.42, 1.42], [5.6, 1.3]], 0.08, zp - 0.01, 0xe4dfdc);
  trazo([[5.7, 1.3], [5.88, 1.42]], 0.08, zp - 0.01, 0xe4dfdc);
  garabato(5.45, 5.85, 0.95, 1.12, 7, 0.04, zp - 0.01, 0xe4dfdc);
  garabato(5.27, 6.03, 0.3, 0.6, 6, 0.04, zp, 0x8b4a6d);
  garabato(5.27, 6.03, 2.24, 2.5, 7, 0.035, zp, 0x9a9a95);

  // painted pier between doors, with dark vent box at its foot
  caja(4.4, 5.02, 0.04, 0.7, -0.08, 0, 'metal', 0x1c1c1e);
  for (let i = 0; i < 4; i++) caja(4.44, 4.98, 0.14 + i * 0.14, 0.18 + i * 0.14, -0.1, -0.08, 'metal', 0x3b3b3d);
  garabato(4.42, 5.08, 2.0, 2.4, 6, 0.07, -0.01, 0x3d87a0);
  burbuja(4.62, 1.55, 0.2, 0.32, -0.01, 0xd08a35, 0xd9cfae, 0.06);
  burbuja(4.9, 1.2, 0.2, 0.34, -0.016, 0x4b8f8d, 0xd8b064, 0.06);
  garabato(4.42, 5.05, 0.78, 0.92, 7, 0.03, -0.01, 0x2f2d2a);

  // white pier: purple emblem and red lettering
  elipse(6.38, 2.35, 0.12, 0.13, -0.06, 0x5b3566);
  trazo([[6.28, 1.75], [6.48, 1.68], [6.28, 1.5], [6.48, 1.4], [6.28, 1.22], [6.48, 1.1], [6.28, 0.92], [6.48, 0.8], [6.3, 0.55]], 0.05, -0.06, 0xb9493f);
  garabato(6.24, 6.52, 1.85, 2.08, 5, 0.03, -0.06, 0x55514b);

  // ---------- roller shutter ----------
  caja(6.6, 8.95, 0, 0.1, 0.05, ZR, 'concreto', 0x6d675d);
  caja(6.6, 8.95, 0.1, 2.6, 0.26, ZR, 'metal', 0x9d9279);
  for (let i = 0; i < 17; i++) caja(6.67, 8.88, 0.12 + i * 0.13, 0.215 + i * 0.13, 0.235, 0.26, 'metal', 0xb8ab8d);
  caja(6.6, 6.67, 0.1, 2.35, 0.18, 0.26, 'metal', 0x8a8272);
  caja(8.88, 8.95, 0.1, 2.35, 0.18, 0.26, 'metal', 0x8a8272);
  caja(6.6, 8.95, 2.35, 2.6, 0.08, 0.26, 'metal', 0xb5a988);
  aviso('frente', 6.72, 8.8, 2.37, 2.59, 0.07, 'ANGELUS', { fondo: 0xb5a988, tinta: 0x2f2a45 });
  const zs = 0.225;
  trazo([[6.8, 1.7], [7.3, 2.0], [7.7, 1.8], [8.2, 2.2], [8.75, 1.95]], 0.09, zs, 0x7197a8);
  trazo([[8.0, 1.6], [8.35, 2.25]], 0.08, zs, 0x7197a8);
  const O = 0x2e2940, G = 0x77718c;
  const pieza = [
    [[6.95, 0.75], [7.05, 1.72], [7.45, 1.6], [7.5, 0.95], [6.98, 0.78]],
    [[7.7, 0.65], [7.75, 1.75], [8.1, 1.6], [7.8, 1.25], [8.15, 0.7]],
    [[8.68, 1.75], [8.32, 1.6], [8.35, 1.22], [8.62, 1.2]],
    [[8.35, 1.22], [8.38, 0.78], [8.72, 0.85]]
  ];
  for (const l of pieza) trazo(l, 0.3, zs - 0.005, O);
  for (const l of pieza) trazo(l, 0.13, zs - 0.01, G);
  garabato(6.8, 8.75, 0.3, 0.58, 12, 0.04, zs, NEGRO);

  // ---------- right-hand service bay with barred opening ----------
  ventana('frente', 9.05, 9.62, 0.85, 2.12, 0, { vidrio: 0x34383a, marco: 0x8f8b80, grosor: 0.05, saliente: 0.05 });
  for (let i = 1; i < 5; i++) caja(9.05 + i * 0.114 - 0.01, 9.05 + i * 0.114 + 0.01, 0.88, 2.09, -0.06, 0, 'metal', 0xa09b8d);
  for (let i = 1; i < 6; i++) caja(9.08, 9.59, 0.85 + i * 0.21 - 0.01, 0.85 + i * 0.21 + 0.01, -0.06, 0, 'metal', 0xa09b8d);
  garabato(9.08, 9.6, 2.24, 2.48, 5, 0.04, -0.01, NEGRO);
  garabato(9.03, 9.62, 0.45, 0.72, 6, 0.045, -0.01, NEGRO);
  garabato(9.03, 9.62, 0.12, 0.4, 7, 0.045, -0.01, 0x2d2b2b);

  // ---------- back facade (inferred) ----------
  for (const [a, b] of [[0.9, 2.9], [3.9, 5.8], [6.8, 8.8]])
    ventana('fondo', a, b, 3.9, 5.1, ZB, { vidrio: 0x46525a, marco: 0x77736a, nx: 2 });
  ventana('fondo', 0.9, 2.9, 1.0, 2.2, ZB, { vidrio: 0x46525a, marco: 0x77736a, nx: 2 });
  ventana('fondo', 6.8, 8.8, 1.0, 2.2, ZB, { vidrio: 0x46525a, marco: 0x77736a, nx: 2 });
  caja(4.3, 5.3, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x55534e);
}
