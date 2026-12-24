export const medidas = { ancho: 19.8, fondo: 7.5, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 19.8, B = 7.4;
  const BRICK = 0xa9674a, BRICK2 = 0xb98468, OLD = 0x8f8169, WHITE = 0xd6d2c6;
  const GREY = 0x9b978c, DARK = 0x3a3633, ROOF = 0x8d9092, FRAME = 0x4a3a30;

  // ---------- Old street wall and the raised yard behind it ----------
  caja(0, W, 0, 3.0, 0, 0.35, 'concreto', OLD);
  caja(0, W, 0, 2.3, 0.35, 3.2, 'concreto', 0x85806f);
  caja(0, 0.25, 2.3, 3.0, 0.35, 2.5, 'ladrillo', BRICK2);
  caja(W - 0.25, W, 2.3, 3.0, 0.35, 2.5, 'ladrillo', BRICK);
  caja(0, W, 0, 0.28, -0.06, 0, 'concreto', 0x6d675a);
  // uneven crumbling top courses
  for (let i = 0; i < 18; i++) {
    const h = 0.05 + ((i * 7) % 5) * 0.035;
    caja(i * 1.1, i * 1.1 + 1.1, 3.0, 3.0 + h, 0.02, 0.33, 'ladrillo', i % 3 ? 0x80664f : 0x927a60);
  }
  // exposed brick course and stains
  pano('frente', 0, W, 2.6, 2.95, -0.01, 'ladrillo', 0x7d6550);
  for (let i = 0; i < 9; i++) {
    const a = 0.4 + i * 2.15;
    pano('frente', a, a + 0.7 + (i % 3) * 0.3, 2.15 + (i % 2) * 0.15, 2.6, -0.012, 'concreto', i % 2 ? 0x74664f : 0xa3977e);
  }

  // ---------- Graffiti mural ----------
  pano('frente', 2.6, 17.0, 0.4, 2.3, -0.015, 'liso', 0xa39a85);
  pano('frente', 2.6, 17.0, 0.4, 1.15, -0.02, 'liso', 0xb29a5c);
  const trazo = (pts, w, z, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
      const ex = dx / l * w * 0.3, ey = dy / l * w * 0.3;
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      cuad([x0 - ex + nx, y0 - ey + ny, z], [x1 + ex + nx, y1 + ey + ny, z],
           [x1 + ex - nx, y1 + ey - ny, z], [x0 - ex - nx, y0 - ey - ny, z], 'liso', color);
    }
  };
  const letras = [
    [[4.0, 2.05], [6.3, 2.05], [6.0, 1.2], [5.3, 0.75], [4.2, 0.8], [3.6, 1.15]],
    [[10.6, 2.0], [9.3, 2.1], [8.2, 1.9], [8.3, 1.55], [9.6, 1.35], [10.4, 1.1], [9.9, 0.75], [8.5, 0.7], [7.6, 0.85]],
    [[15.2, 1.85], [14.2, 2.08], [12.9, 1.95], [12.2, 1.45], [12.7, 0.9], [13.9, 0.7], [15.6, 0.85]]
  ];
  for (const l of letras) {
    trazo(l, 0.52, -0.027, 0x6f6a68);
    trazo(l, 0.38, -0.034, 0xc9c4b8);
  }
  for (let i = 0; i < 14; i++) {
    const a = 2.8 + i;
    trazo([[a, 0.6], [a + 0.5, 0.75], [a + 1, 0.6]], 0.06, -0.04, 0x84703f);
  }
  // small dark tags at both ends
  trazo([[17.6, 2.1], [18.0, 2.4], [18.3, 2.05], [18.7, 2.4], [19.2, 2.1]], 0.07, -0.025, 0x2c2a2a);
  trazo([[17.7, 1.9], [18.5, 1.8], [19.1, 1.95]], 0.06, -0.025, 0x2c2a2a);
  trazo([[0.4, 1.3], [0.9, 1.9], [1.2, 1.2], [1.7, 1.8], [2.1, 1.3]], 0.08, -0.025, 0x35302e);

  // ---------- Wire mesh fence on top of the wall ----------
  baranda('frente', 0.1, W - 0.1, 3.0, 0.18, {alto: 1.05, color: 0x6a625a, cada: 0.3});
  for (let i = 0; i <= 9; i++) {
    const x = 0.1 + i * (W - 0.26) / 9;
    caja(x, x + 0.06, 2.95, 4.15, 0.15, 0.21, 'metal', 0x5b5149);
  }
  for (let j = 0; j < 4; j++) {
    caja(0.1, W - 0.1, 3.25 + j * 0.22, 3.265 + j * 0.22, 0.172, 0.187, 'metal', 0x6a625a);
  }

  // ---------- Left block: pale brick, stepped top ----------
  caja(0, 4.5, 0, 5.0, 2.5, B, 'ladrillo', BRICK2);
  caja(0, 2.6, 5.0, 5.45, 2.5, B, 'ladrillo', 0xb58d74);
  caja(0, 2.6, 5.45, 5.53, 2.45, B, 'concreto', GREY);
  caja(2.6, 4.5, 5.0, 5.08, 2.45, B, 'concreto', GREY);
  pano('frente', 0, 4.5, 4.05, 4.2, 2.485, 'concreto', 0xa39a8a);
  ventana('frente', 2.9, 4.1, 3.5, 4.6, 2.5, {vidrio: 0x39434a, marco: FRAME, nx: 2});

  // ---------- Recessed shed with tin roof ----------
  caja(4.5, 6.6, 0, 4.5, 4.6, B, 'liso', DARK);
  caja(4.5, 4.62, 2.3, 4.55, 2.9, 4.6, 'ladrillo', BRICK);
  caja(6.45, 6.6, 2.3, 4.55, 2.9, 4.6, 'ladrillo', BRICK);
  caja(4.5, 6.6, 4.5, 4.62, 2.7, B, 'metal', ROOF);
  inclinado(4.5, 6.6, 4.62, 2.7, 4.95, B, 'metal', 0xa9aaa8);
  // rendered yard wall in front
  caja(4.5, 8.2, 2.2, 3.55, 2.2, 2.4, 'concreto', 0xa7a08f);
  for (let i = 0; i < 4; i++) {
    pano('frente', 4.8 + i * 0.9, 4.95 + i * 0.9, 2.4, 3.5, 2.185, 'concreto', 0x8a8474);
  }

  // ---------- Low brick wing ----------
  caja(6.6, 9.2, 0, 5.35, 3.2, B, 'ladrillo', BRICK);
  caja(6.55, 9.2, 5.35, 5.5, 3.0, B, 'concreto', 0xb5b0a4);
  rejilla(6.75, 9.1, 3.9, 5.1, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.2, {vidrio: 0x36414a, marco: FRAME, nx: 2});
  }, {margenX: 0.13, margenY: 0.05});

  // ---------- White upper house with two windows ----------
  caja(9.2, 17.2, 0, 6.25, 3.2, B, 'liso', WHITE);
  caja(9.15, 17.2, 6.25, 6.42, 2.95, B, 'concreto', 0xb9b5aa);
  pano('frente', 9.2, 17.2, 6.02, 6.25, 3.185, 'liso', 0xbab5a8);
  for (const a of [10.3, 13.9]) {
    ventana('frente', a, a + 2.1, 4.4, 5.85, 3.2, {vidrio: 0x3b454c, marco: FRAME, grosor: 0.1, nx: 3});
    caja(a - 0.12, a + 2.22, 4.24, 4.33, 3.05, 3.2, 'concreto', 0x9d978b);
  }
  caja(9.2, 9.32, 4.1, 6.25, 3.12, 3.2, 'liso', 0xa7a295);
  caja(17.08, 17.2, 4.1, 6.25, 3.12, 3.2, 'liso', 0xa7a295);

  // ---------- Orange brick boundary wall in front of the house ----------
  caja(8.2, 13.0, 2.2, 3.95, 2.2, 2.42, 'ladrillo', BRICK);
  caja(13.0, W, 2.2, 4.15, 2.2, 2.42, 'ladrillo', 0xa86043);
  caja(8.2, 13.0, 3.95, 4.02, 2.16, 2.46, 'concreto', GREY);
  caja(13.0, W, 4.15, 4.22, 2.16, 2.46, 'concreto', GREY);
  for (const x of [8.2, 13.0, 16.5, W - 0.25]) {
    caja(x, x + 0.25, 2.2, 3.95, 2.14, 2.2, 'concreto', 0x9a8f80);
  }

  // ---------- Right brick stair block ----------
  caja(17.2, W, 0, 6.6, 3.0, B, 'ladrillo', 0xb0694a);
  caja(17.2, W, 6.6, 6.7, 2.95, B, 'concreto', GREY);
  caja(17.2, W, 4.55, 4.7, 2.96, 3.0, 'concreto', 0xa09689);
  // satellite dish, bracketed to the brick
  caja(18.45, 18.51, 5.2, 5.26, 2.7, 3.0, 'metal', 0x777777);
  const cx = 18.48, cy = 5.23, r = 0.36;
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 6, b = a + Math.PI / 6;
    cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), 2.7], [cx + r * Math.cos(b), cy + r * Math.sin(b), 2.7],
         [cx - r * Math.cos(a), cy - r * Math.sin(a), 2.7], [cx - r * Math.cos(b), cy - r * Math.sin(b), 2.7], 'liso', 0xd5d7d6);
  }

  // ---------- Roof surfaces: corrugated sheets ----------
  techo(9.3, 17.1, 3.1, B - 0.1, 6.43, 'metal', ROOF);
  for (let i = 0; i < 13; i++) {
    caja(9.5 + i * 0.6, 9.56 + i * 0.6, 6.42, 6.47, 3.0, B - 0.05, 'metal', 0x7d8082);
  }
  techo(6.65, 9.1, 3.1, B - 0.1, 5.51, 'metal', 0x969893);
  for (let i = 0; i < 4; i++) {
    caja(6.8 + i * 0.6, 6.86 + i * 0.6, 5.5, 5.55, 3.05, B - 0.05, 'metal', 0x7d8082);
  }

  // ---------- Back: plain rendered base, sparse windows ----------
  pano('fondo', 9.2, 17.2, 0, 2.7, B + 0.012, 'concreto', 0xaaa497);
  caja(9.2, 17.2, 2.7, 2.85, B, B + 0.06, 'concreto', GREY);
  for (const a of [10.4, 14.4]) {
    ventana('fondo', a, a + 1.5, 3.9, 5.2, B, {vidrio: 0x3b454c, marco: FRAME, nx: 2});
    ventana('fondo', a, a + 1.5, 1.1, 2.3, B + 0.012, {vidrio: 0x3b454c, marco: FRAME, nx: 2});
  }
  ventana('fondo', 1.5, 2.8, 3.3, 4.4, B, {vidrio: 0x39434a, marco: FRAME, nx: 2});
  pano('fondo', 7.3, 8.3, 0, 2.15, B + 0.015, 'metal', 0x5a4a40);
}
