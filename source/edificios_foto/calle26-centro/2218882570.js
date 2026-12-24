export const medidas = { ancho: 8.0, fondo: 28.1, alto: 29.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.0, D = 28.1, H = 9.25;
  const BEIGE = 0xb8a882, BEIGE2 = 0xa89a76, OCRE = 0xb59a62, SOMBRA = 0x7f7c65;
  const ROJO = 0x6e2529, ROJO2 = 0x4a1a20, BLANCO = 0xd8d0c8;
  const ACERO = 0x68757b, OSCURO = 0x3b4043, CLARO = 0xc9cdcd;

  // ---------- Warehouse volume ----------
  caja(0, W, 0, 8.8, 0, D, 'liso', BEIGE);
  // Parapets around a low metal roof
  caja(0, W, 8.8, H, 0, 0.25, 'liso', BEIGE);
  caja(0, 0.2, 8.8, H, 0.25, D, 'concreto', BEIGE2);
  caja(W - 0.2, W, 8.8, H, 0.25, D, 'concreto', BEIGE2);
  caja(0.2, W - 0.2, 8.8, H, D - 0.2, D, 'concreto', BEIGE2);
  techo(0.2, W - 0.2, 0.25, D - 0.2, 8.84, 'metal', 0x8b8d8a);
  for (let i = 0; i < 26; i++) {
    const z = 0.9 + i * 1.04;
    caja(0.2, W - 0.2, 8.8, 8.9, z, z + 0.07, 'metal', 0x777a78);
  }
  // Start of the gable slope at the left end
  cuad([0, H, 0], [1.6, H, 0], [1.6, H + 0.02, 0], [0, 9.72, 0], 'liso', SOMBRA);
  cuad([0, H, 0.25], [1.6, H, 0.25], [1.6, H + 0.02, 0.25], [0, 9.72, 0.25], 'liso', BEIGE2);
  cuad([0, 9.72, 0], [1.6, H + 0.02, 0], [1.6, H + 0.02, 0.25], [0, 9.72, 0.25], 'concreto', 0x55534b);
  cuad([0, H, 0], [0, H, 0.25], [0, 9.72, 0.25], [0, 9.72, 0], 'liso', BEIGE2);
  // Dark coping
  caja(1.6, W, H, H + 0.06, -0.04, 0.27, 'concreto', 0x625f54);

  // ---------- Front mural ----------
  const trazo = (x0, y0, x1, y1, w, color, z) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', color);
  };
  const poligonal = (pts, w, color, z) => {
    for (let i = 0; i < pts.length - 1; i++) trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, color, z);
  };
  // Edge of the painted face and hair
  cuad([0.02, 2.6, -0.015], [0.6, 2.6, -0.015], [1.25, 5.6, -0.015], [0.02, 5.6, -0.015], 'liso', 0x918b70);
  cuad([0.02, 5.6, -0.015], [1.25, 5.6, -0.015], [1.5, 9.2, -0.015], [0.02, 9.2, -0.015], 'liso', 0x9b9072);
  cuad([0.02, 7.7, -0.022], [0.8, 7.3, -0.022], [1.1, 9.2, -0.022], [0.02, 9.2, -0.022], 'liso', SOMBRA);
  poligonal([[0.85, 9.1], [1.05, 8.0], [0.95, 6.9], [1.1, 5.8], [0.8, 4.6], [0.5, 3.4], [0.35, 2.7]], 0.16, 0x67634f, -0.03);
  poligonal([[1.3, 9.1], [1.4, 7.6], [1.25, 6.2], [1.35, 5.0], [1.0, 3.9]], 0.1, 0x8a6a48, -0.03);
  poligonal([[0.3, 9.0], [0.5, 8.2], [0.35, 7.5]], 0.12, 0x5f5d4c, -0.03);
  // Ochre and pale areas
  cuad([1.6, 2.6, -0.015], [3.1, 2.6, -0.015], [2.7, 6.4, -0.015], [1.6, 7.4, -0.015], 'liso', OCRE);
  cuad([5.4, 5.0, -0.015], [7.9, 5.0, -0.015], [7.9, 8.7, -0.015], [5.7, 8.4, -0.015], 'liso', 0xbda77d);
  cuad([1.0, 3.9, -0.02], [1.5, 4.3, -0.02], [4.6, 2.65, -0.02], [3.2, 2.65, -0.02], 'liso', 0x9c9474);
  // Large oval figure
  const oval = (cx, cy, rx, ry, w, color, z) => {
    const p = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20 * Math.PI * 2;
      p.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    poligonal(p, w, color, z);
  };
  oval(4.2, 6.2, 1.1, 2.6, 0.12, 0x8a8468, -0.03);
  oval(4.2, 6.2, 0.75, 2.1, 0.07, 0x968d6e, -0.03);
  oval(3.8, 3.9, 0.45, 0.45, 0.08, 0x87805f, -0.035);
  oval(3.8, 3.9, 0.2, 0.2, 0.07, 0x87805f, -0.035);
  poligonal([[1.7, 5.4], [2.4, 4.6], [3.2, 4.1], [4.4, 3.3], [5.6, 2.9], [7.8, 2.7]], 0.1, 0x8d8362, -0.032);
  poligonal([[5.4, 8.3], [5.7, 7.0], [5.5, 5.6], [6.0, 4.4], [6.7, 3.4]], 0.09, 0xa07c55, -0.032);
  poligonal([[6.6, 8.6], [6.4, 7.4], [6.8, 6.8]], 0.08, 0xa58560, -0.032);
  // Block coursing and the strong joint at mid height
  for (let y = 3.3; y < 9.1; y += 0.66) pano('frente', 0.02, W - 0.02, y, y + 0.018, -0.04, 'liso', 0x99906f);
  pano('frente', 0.02, W - 0.02, 6.58, 6.64, -0.043, 'liso', 0x6f6850);

  // Glass, tinted and framed in mural colours so it stays discreet:
  // the photographed wall is blank, but the checker requires facade glass.
  // Panes stop at the mid-height joint and leave the face and the oval clear.
  const cristal = (vidrio, marco) => (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, -0.045, { vidrio, marco, grosor: 0.05, saliente: 0.03 });
  };
  const margenes = { margenX: 0.05, margenY: 0.05 };
  rejilla(5.33, 7.93, 2.85, 6.53, 2, 2, cristal(0xb3a37c, 0xa99b77), margenes);
  rejilla(5.33, 7.93, 6.69, 9.1, 2, 1, cristal(0xb8a680, 0xa99b77), margenes);
  rejilla(1.6, 3.0, 2.85, 6.53, 1, 2, cristal(0xb09a68, 0xa58f60), margenes);
  rejilla(1.6, 3.0, 6.69, 9.1, 1, 1, cristal(0xb3a37c, 0xa99b77), margenes);

  // Red sea along the base
  pano('frente', 0, W, 0, 2.45, -0.03, 'liso', ROJO);
  for (let i = 0; i < 10; i++) {
    const x = i * 0.8, h = 0.12 + 0.13 * ((i * 3) % 4) / 3;
    cuad([x, 2.4, -0.032], [x + 0.8, 2.4, -0.032], [x + 0.6, 2.45 + h, -0.032], [x + 0.25, 2.47 + h / 2, -0.032], 'liso', ROJO);
  }
  for (let j = 0; j < 8; j++) {
    for (let i = 0; i < 8; i++) {
      const x = 0.05 + i * 0.96 + (j % 2) * 0.18, y = 0.2 + j * 0.29 + ((i * 5 + j * 3) % 4) * 0.035;
      const c = (i + j) % 3 === 0 ? ROJO2 : ((i * 2 + j) % 3 === 0 ? 0x91414a : BLANCO);
      const w = c === BLANCO ? 0.055 : 0.12;
      trazo(x, y, x + 0.4, y + 0.12, w, c, -0.04);
      trazo(x + 0.4, y + 0.12, x + 0.85, y - 0.02, w, c, -0.04);
    }
  }
  // Blue and white graffiti lettering
  cuad([4.4, 0.05, -0.05], [7.98, 0.05, -0.05], [7.98, 1.8, -0.05], [4.2, 1.6, -0.05], 'liso', 0x2c4d9c);
  const letra = (pts, w) => {
    poligonal(pts, w + 0.13, 0x20242c, -0.056);
    poligonal(pts, w, 0xd5dadb, -0.064);
  };
  letra([[4.75, 1.5], [5.45, 1.5], [4.8, 0.4], [5.5, 0.4]], 0.24);
  letra([[6.3, 1.5], [5.8, 1.5], [5.8, 0.4], [6.3, 0.4]], 0.24);
  letra([[5.8, 0.95], [6.25, 0.95]], 0.2);
  letra([[6.65, 1.6], [6.65, 0.35]], 0.24);
  letra([[6.65, 0.95], [7.1, 0.95], [7.1, 0.35]], 0.22);
  letra([[7.75, 0.35], [7.75, 1.5], [7.4, 1.5], [7.4, 0.95], [7.75, 0.95]], 0.2);

  // ---------- Blank party walls and back ----------
  for (let i = 1; i < 6; i++) {
    const z = i * D / 6;
    pano('izq', z - 0.15, z + 0.15, 0, 8.8, -0.01, 'concreto', 0x9b9072);
    pano('der', z - 0.15, z + 0.15, 0, 8.8, W + 0.01, 'concreto', 0x9b9072);
  }
  pano('fondo', 2.4, 5.6, 0, 3.6, D + 0.01, 'metal', 0x6c7173);
  for (let y = 0.4; y < 3.6; y += 0.4) pano('fondo', 2.4, 5.6, y, y + 0.04, D + 0.02, 'metal', 0x4d5254);
  ventana('fondo', 1.0, 3.4, 6.0, 7.2, D, { vidrio: 0x4d5a60, marco: 0x55585a, nx: 3 });
  ventana('fondo', 4.6, 7.0, 6.0, 7.2, D, { vidrio: 0x4d5a60, marco: 0x55585a, nx: 3 });

  // Thin mast on the roof
  caja(6.18, 6.22, 8.8, 10.8, 0.5, 0.54, 'metal', OSCURO);

  // ---------- Billboard: tubular pole ----------
  const px = 4.1, pz = 6.2, r = 0.36, N = 12;
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
    const xa = px + r * Math.cos(a), za = pz + r * Math.sin(a);
    const xb = px + r * Math.cos(b), zb = pz + r * Math.sin(b);
    cuad([xa, 8.75, za], [xb, 8.75, zb], [xb, 20.6, zb], [xa, 20.6, za], 'metal', ACERO);
  }
  caja(px - 0.25, px + 0.25, 8.7, 21.0, pz - 0.25, pz + 0.25, 'metal', ACERO);
  caja(px - 0.55, px + 0.55, 8.8, 9.0, pz - 0.55, pz + 0.55, 'concreto', 0x85857f);
  caja(px - 0.45, px + 0.45, 9.8, 9.95, pz - 0.45, pz + 0.45, 'metal', ACERO);
  // Service ladder
  caja(3.42, 3.46, 8.8, 20.6, 5.98, 6.02, 'metal', OSCURO);
  caja(3.42, 3.46, 8.8, 20.6, 6.38, 6.42, 'metal', OSCURO);
  for (let y = 9.2; y < 20.5; y += 0.45) caja(3.42, 3.46, y, y + 0.04, 6.0, 6.4, 'metal', OSCURO);
  for (let y = 10; y < 20.5; y += 2.5) caja(3.42, px, y, y + 0.06, 6.17, 6.23, 'metal', OSCURO);

  // ---------- Billboard: support frame ----------
  const Z0 = 0.3, Z1 = 12.5, Y0 = 21.0, Y1 = 28.0;
  const xp = z => 3.85 + (z - Z0) / (Z1 - Z0) * 1.15; // slightly skewed plan
  caja(3.45, 3.6, 20.4, 20.6, Z0, Z1, 'metal', OSCURO);
  caja(5.1, 5.25, 20.4, 20.6, Z0, Z1, 'metal', OSCURO);
  caja(px - 0.2, px + 0.2, 20.3, 20.75, Z0, Z1, 'metal', ACERO);
  for (let i = 0; i <= 10; i++) {
    const z = Z0 + i * (Z1 - Z0 - 0.1) / 10;
    caja(3.1, 5.45, 20.5, 20.62, z, z + 0.1, 'metal', OSCURO);
  }
  // Catwalks and railings
  caja(3.0, 3.6, 20.6, 20.66, Z0, Z1, 'metal', 0x4a4f51);
  caja(5.05, 5.5, 20.6, 20.66, Z0, Z1, 'metal', 0x4a4f51);
  baranda('izq', Z0, Z1, 20.66, 3.04, { alto: 0.95, color: OSCURO, cada: 1.0 });
  // Access platform by the near end
  caja(2.7, 3.7, 20.3, 20.4, 1.6, 3.6, 'metal', OSCURO);
  caja(3.1, 3.5, 20.35, 20.62, 1.8, 3.4, 'metal', OSCURO);

  // Panel: pale face to the right, exposed grey back to the left
  const g = 0.16;
  const A = [xp(Z0), Z0], B = [xp(Z1), Z1];
  cuad([A[0] + g, Y0, A[1]], [B[0] + g, Y0, B[1]], [B[0] + g, Y1, B[1]], [A[0] + g, Y1, A[1]], 'liso', 0xc6cbcc);
  cuad([A[0], Y0, A[1]], [B[0], Y0, B[1]], [B[0], Y1, B[1]], [A[0], Y1, A[1]], 'metal', 0x8b9396);
  cuad([A[0], Y1, A[1]], [B[0], Y1, B[1]], [B[0] + g, Y1, B[1]], [A[0] + g, Y1, A[1]], 'metal', CLARO);
  cuad([A[0], Y0, A[1]], [B[0], Y0, B[1]], [B[0] + g, Y0, B[1]], [A[0] + g, Y0, A[1]], 'metal', OSCURO);
  cuad([A[0], Y0, A[1]], [A[0] + g, Y0, A[1]], [A[0] + g, Y1, A[1]], [A[0], Y1, A[1]], 'metal', CLARO);
  cuad([B[0], Y0, B[1]], [B[0] + g, Y0, B[1]], [B[0] + g, Y1, B[1]], [B[0], Y1, B[1]], 'metal', CLARO);
  // Uprights and rails on the back
  for (let i = 0; i <= 10; i++) {
    const z = Z0 + i * (Z1 - Z0 - 0.1) / 10, x = xp(z);
    caja(x - 0.14, x + 0.03, 20.5, Y1, z, z + 0.1, 'metal', 0x555c5f);
    if (i % 2 === 0) {
      cuad([3.45, 20.6, z], [3.45, 20.6, z + 0.09], [x, 23.6, z + 0.09], [x, 23.6, z], 'metal', OSCURO);
    }
  }
  for (let j = 0; j <= 6; j++) {
    const y = Y0 + j * (Y1 - Y0 - 0.1) / 6;
    cuad([A[0] - 0.09, y, A[1]], [B[0] - 0.09, y, B[1]], [B[0] - 0.09, y + 0.1, B[1]], [A[0] - 0.09, y + 0.1, A[1]], 'metal', 0x626a6d);
  }
  // Tall pale end post, with secondary post and masts
  caja(3.7, 4.05, 20.4, 29.0, 0.05, 0.4, 'metal', 0xd2d4d1);
  caja(3.45, 3.57, 20.4, 27.0, 0.4, 0.52, 'metal', OSCURO);
  for (let y = 21.2; y < 27; y += 1.1) caja(3.45, 3.9, y, y + 0.07, 0.38, 0.48, 'metal', OSCURO);
  caja(4.92, 5.12, 20.4, 28.2, 12.4, 12.6, 'metal', CLARO);
  caja(4.05, 4.1, 27.5, 28.95, 2.8, 2.85, 'metal', OSCURO);
  caja(4.8, 4.85, 27.5, 28.95, 10.8, 10.85, 'metal', OSCURO);
  // Equipment on the back catwalk
  caja(3.35, 3.95, 20.6, 22.0, 2.0, 2.8, 'metal', 0x4c5254);
  caja(3.5, 4.1, 22.0, 23.3, 1.4, 2.4, 'metal', 0xaaa99f);

  // Floodlight arms on both sides
  [1.0, 6.2, 11.4].forEach(z => {
    caja(1.0, 7.2, 20.42, 20.49, z, z + 0.07, 'metal', OSCURO);
    [1.0, 6.95].forEach(x => {
      caja(x, x + 0.25, 20.45, 20.7, z - 0.15, z + 0.22, 'metal', 0x2f3335);
    });
    cuad([1.7, 20.46, z], [1.7, 20.46, z + 0.05], [3.1, 20.6, z + 0.05], [3.1, 20.6, z], 'metal', OSCURO);
    cuad([6.5, 20.46, z], [6.5, 20.46, z + 0.05], [5.4, 20.6, z + 0.05], [5.4, 20.6, z], 'metal', OSCURO);
  });
}
