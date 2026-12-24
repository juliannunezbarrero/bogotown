export const medidas = { ancho: 18.6, fondo: 22.7, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MORADO = 0x3b2d8f, MORADO_OSC = 0x2e2374, VERDE = 0x94b52b, CREMA = 0xe8deb0;
  const NEGRO = 0x1d202b, BLANCO = 0xdedcd6, PIEDRA = 0xd0bb9b, PIEDRA2 = 0xb9a283;
  const MURO = 0xb3aca0, GRIS = 0x8b8b88, VID = 0x27323b, ALU = 0xc4c8ca, OSC = 0x17181c;

  // ---------- helpers ----------
  const sofito = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  const tronco = (cx, cz, y0, y1, r0, r1, n, c1, c2) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, b = ((i + 1) / n) * Math.PI * 2;
      cuad([cx + Math.cos(a) * r0, y0, cz + Math.sin(a) * r0],
           [cx + Math.cos(b) * r0, y0, cz + Math.sin(b) * r0],
           [cx + Math.cos(b) * r1, y1, cz + Math.sin(b) * r1],
           [cx + Math.cos(a) * r1, y1, cz + Math.sin(a) * r1],
           'concreto', i % 2 ? c1 : c2);
    }
  };

  const columna = (cx, cz, yb, r) => {
    const q = r + 0.07;
    caja(cx - q, cx + q, yb, yb + 0.16, cz - q, cz + q, 'concreto', PIEDRA);
    tronco(cx, cz, yb + 0.16, yb + 0.34, r + 0.06, r, 12, PIEDRA, PIEDRA);
    tronco(cx, cz, yb + 0.34, 5.02, r, r * 0.86, 20, PIEDRA, PIEDRA2);
    // flared, leafy capital
    caja(cx - r - 0.01, cx + r + 0.01, 5.0, 5.07, cz - r - 0.01, cz + r + 0.01, 'liso', BLANCO);
    tronco(cx, cz, 5.07, 5.28, r * 0.88, r + 0.06, 12, BLANCO, 0xc3c0b8);
    tronco(cx, cz, 5.26, 5.48, r * 0.92, r + 0.1, 12, 0xc9c6be, BLANCO);
    caja(cx - q - 0.03, cx + q + 0.03, 5.46, 5.6, cz - q - 0.03, cz + q + 0.03, 'liso', BLANCO);
  };

  const persiana = (a0, a1, y0, y1, p, col, col2) => {
    pano('frente', a0, a1, y0, y1, p - 0.01, 'metal', col);
    const n = Math.floor((y1 - y0) / 0.17);
    for (let i = 0; i < n; i++) {
      const y = y0 + i * 0.17;
      caja(a0, a1, y + 0.03, y + 0.1, p - 0.035, p, 'metal', col2);
    }
  };

  // =====================================================
  // LEFT HALF: classical two-storey building (x 0 .. 8.6)
  // =====================================================
  caja(0, 5.6, 0, 6.1, 0, 17, 'liso', MURO);
  caja(5.6, 8.6, 0, 6.1, 0, 22.6, 'liso', MURO);
  techo(0.15, 5.6, 0.2, 16.85, 6.12, 'concreto', 0x85827c);
  techo(5.6, 8.6, 0.2, 22.45, 6.12, 'concreto', 0x85827c);
  // parapets
  caja(0, 0.15, 6.1, 6.45, 0, 17, 'liso', MURO);
  caja(0, 5.6, 6.1, 6.45, 16.85, 17, 'liso', MURO);
  caja(5.6, 5.75, 6.1, 6.45, 16.85, 22.6, 'liso', MURO);
  caja(5.6, 8.6, 6.1, 6.45, 22.45, 22.6, 'liso', MURO);

  // main entablature
  caja(3.0, 8.6, 5.6, 6.3, -0.48, 0.2, 'liso', NEGRO);
  sofito(3.0, 8.6, -0.48, 0, 5.6, 0xc9c4b6);
  caja(3.0, 8.6, 6.28, 6.38, -0.54, 0.25, 'liso', 0xc9c8c4);
  caja(3.0, 8.6, 6.38, 6.5, -0.62, 0.25, 'liso', BLANCO);
  caja(3.0, 8.6, 6.5, 6.6, -0.7, 0.25, 'liso', 0xe8e6e0);
  sofito(3.0, 8.6, -0.7, -0.48, 6.29, 0xbdbbb5);

  // portico entablature
  caja(0.08, 3.05, 5.6, 6.3, -1.36, 0.2, 'liso', NEGRO);
  sofito(0.08, 3.05, -1.36, 0, 5.6, 0xd6d0c0);
  caja(0.05, 3.1, 6.28, 6.38, -1.4, 0.25, 'liso', 0xc9c8c4);
  caja(0.02, 3.16, 6.38, 6.5, -1.45, 0.25, 'liso', BLANCO);
  caja(0, 3.22, 6.5, 6.6, -1.5, 0.25, 'liso', 0xe8e6e0);
  sofito(0.02, 3.2, -1.48, -1.36, 6.29, 0xbdbbb5);

  // portico platform
  caja(0, 3.1, 0, 0.12, -1.5, 0, 'concreto', 0x34343a);
  caja(0, 3.1, 0.12, 0.2, -1.5, 0, 'concreto', 0xc2bfb8);

  // columns
  columna(0.36, -1.1, 0.2, 0.2);
  columna(2.74, -1.1, 0.2, 0.2);
  columna(0.33, -0.22, 0.2, 0.16);
  columna(2.78, -0.22, 0.2, 0.16);
  columna(6.13, -0.24, 0, 0.17);
  columna(8.32, -0.24, 0, 0.17);

  // entrance bay
  pano('frente', 0, 3.0, 3.55, 5.6, -0.015, 'liso', CREMA);
  pano('frente', 0, 3.0, 0.2, 3.55, -0.015, 'liso', 0x2a2422);
  ventana('frente', 0.5, 2.62, 4.55, 5.5, -0.03, {vidrio: VID, marco: ALU, grosor: 0.05, nx: 3, ny: 1});
  caja(0.5, 2.62, 3.08, 3.52, -0.14, 0, 'liso', 0xd8c61e);
  aviso('frente', 0.52, 2.6, 3.1, 3.5, -0.155, 'LA CHABATTA gourmet', {fondo: 0xf0de25, tinta: 0x2b2f9a});
  ventana('frente', 0.55, 2.57, 0.22, 3.02, -0.03, {vidrio: 0x1c1a1a, marco: 0x2b201b, grosor: 0.09, nx: 4, ny: 1});
  for (let i = 0; i < 9; i++) {
    const x = 0.68 + i * 0.1;
    caja(x, x + 0.025, 0.3, 2.95, -0.08, -0.02, 'metal', 0x33231d);
  }
  caja(1.95, 1.99, 1.0, 1.7, -0.14, -0.02, 'metal', 0x9a9a98);
  // chandelier hanging from the portico soffit
  caja(1.53, 1.57, 5.35, 5.62, -0.72, -0.68, 'metal', OSC);
  caja(1.3, 1.8, 5.32, 5.37, -0.73, -0.67, 'metal', OSC);
  caja(1.52, 1.58, 5.32, 5.37, -0.95, -0.45, 'metal', OSC);
  for (const d of [[1.3, -0.7], [1.8, -0.7], [1.55, -0.95], [1.55, -0.45]])
    caja(d[0] - 0.04, d[0] + 0.04, 5.3, 5.45, d[1] - 0.04, d[1] + 0.04, 'metal', 0x2a2622);

  // bay 1: cream spandrel, long window, navy awning band, shopfront
  pano('frente', 3.0, 6.13, 3.5, 5.6, -0.015, 'liso', CREMA);
  ventana('frente', 3.12, 5.9, 4.55, 5.55, -0.03, {vidrio: VID, marco: ALU, grosor: 0.05, nx: 3, ny: 1});
  caja(3.05, 5.95, 3.16, 3.5, -0.2, 0, 'liso', 0x1d2740);
  sofito(3.05, 5.95, -0.2, 0, 3.16, 0x141a2a);
  pano('frente', 3.0, 6.13, 0, 3.2, -0.015, 'liso', 0x25252a);
  persiana(3.12, 5.92, 2.0, 3.16, -0.02, 0x1b1c20, 0x2b2c31);
  ventana('frente', 3.12, 5.92, 0.25, 2.0, -0.03, {vidrio: 0x39434a, marco: 0x3a3b3e, grosor: 0.05, nx: 3, ny: 1});

  // bay 2: white spandrel, window, dark roller shutter
  pano('frente', 6.13, 8.6, 3.5, 5.6, -0.015, 'liso', 0xd9dade);
  ventana('frente', 6.35, 8.12, 4.55, 5.55, -0.03, {vidrio: VID, marco: ALU, grosor: 0.05, nx: 3, ny: 1});
  caja(6.32, 8.14, 3.16, 3.5, -0.2, 0, 'liso', 0x1d2740);
  sofito(6.32, 8.14, -0.2, 0, 3.16, 0x141a2a);
  pano('frente', 6.13, 8.6, 0, 3.2, -0.015, 'liso', 0x25252a);
  persiana(6.35, 8.12, 0.05, 3.16, -0.02, 0x1a1b1f, 0x2a2b30);

  // =====================================================
  // RIGHT HALF: ISIMO store (x 8.6 .. 18.3)
  // =====================================================
  const X0 = 8.6, X1 = 18.3, W = 0.35, D = 1.1;
  caja(X0, X1, 0, 5.8, D, 22.6, 'liso', MURO);
  // piers and lateral returns
  caja(X0, 9.15, 0, 5.7, 0, D, 'liso', MORADO);
  caja(17.75, X1, 0, 5.7, 0, D, 'liso', MORADO);
  // green fascia
  caja(X0, X1, 5.65, 6.6, -0.06, 0.45, 'liso', VERDE);
  caja(X0, X1, 6.58, 6.64, -0.09, 0.48, 'metal', 0xa6c43c);
  sofito(X0, X1, -0.06, W, 5.65, 0x6f8a22);
  // recessed upper wall
  caja(9.15, 17.75, 3.05, 5.7, W, D, 'liso', MORADO);
  for (let i = 1; i < 9; i++) {
    const x = 9.15 + i * 0.956;
    pano('frente', x - 0.012, x + 0.012, 3.25, 5.65, W - 0.012, 'liso', MORADO_OSC);
  }
  // ledge between the upper wall and the shopfront
  caja(9.15, 15.5, 3.05, 3.24, 0.12, W, 'liso', MORADO_OSC);
  sofito(9.15, 15.5, 0.12, W, 3.05, 0x241b5c);
  caja(15.5, 17.75, 3.1, 3.2, 0.24, W, 'liso', MORADO_OSC);

  // poster window block
  caja(9.15, 11.75, 0, 3.05, W, D, 'liso', MORADO);
  ventana('frente', 9.25, 11.45, 0.85, 2.9, W - 0.02, {vidrio: 0x4b5a5c, marco: 0x9fa3a8, grosor: 0.06, nx: 2, ny: 1});
  pano('frente', 9.4, 10.18, 1.3, 2.75, W - 0.1, 'liso', 0xe2bd2c);
  pano('frente', 9.5, 10.08, 2.05, 2.6, W - 0.11, 'liso', 0x6a3d9a);
  pano('frente', 9.5, 10.08, 1.42, 1.85, W - 0.11, 'liso', 0xd98a2a);
  pano('frente', 10.5, 11.25, 1.3, 2.75, W - 0.1, 'liso', 0xd9e2e8);
  pano('frente', 10.6, 11.15, 1.75, 2.6, W - 0.11, 'liso', 0x4d7fb5);
  pano('frente', 10.6, 11.15, 1.4, 1.65, W - 0.11, 'liso', 0x7fae35);
  pano('frente', 11.5, 11.72, 2.3, 2.75, W - 0.015, 'liso', 0xf0f0f0);

  // recessed glazed entrance
  sofito(11.75, 15.05, W, D, 3.05, 0xd8d8d6);
  caja(11.75, 15.05, 0, 0.06, W, D, 'concreto', 0xa3a19b);
  pano('der', W, D, 0.06, 3.05, 11.765, 'liso', 0xd5d5d8);
  pano('izq', W, D, 0.06, 3.05, 15.035, 'liso', 0xe6e6e4);
  ventana('frente', 11.8, 15.0, 0.08, 2.98, D - 0.02, {vidrio: 0x37454a, marco: 0xd3d6d8, grosor: 0.08, nx: 4, ny: 1});
  caja(11.8, 15.0, 2.55, 2.63, D - 0.09, D, 'metal', 0xd3d6d8);
  pano('frente', 12.1, 12.55, 1.5, 2.1, D - 0.1, 'liso', 0x8fc63a);
  pano('frente', 12.85, 13.3, 1.95, 2.45, D - 0.1, 'liso', 0x8fc63a);
  pano('frente', 12.9, 13.28, 1.45, 1.8, D - 0.1, 'liso', 0xf1f1ef);
  pano('frente', 14.05, 14.32, 1.35, 1.65, D - 0.1, 'liso', 0x55b848);

  // purple roller shutter
  caja(15.05, 17.75, 0, 3.05, W, D, 'liso', MORADO);
  persiana(15.5, 17.7, 0.05, 3.05, W - 0.01, 0x33277d, 0x43359c);
  caja(15.44, 15.5, 0, 3.1, W - 0.07, W, 'metal', MORADO_OSC);
  caja(17.69, 17.75, 0, 3.1, W - 0.07, W, 'metal', MORADO_OSC);

  // ISIMO logo: dark raised contour, white lettering, green leaves
  const PL = 0x1b1748;
  caja(12.35, 15.0, 3.8, 4.7, 0.2, W, 'liso', PL);
  caja(12.1, 13.05, 4.6, 5.32, 0.2, W, 'liso', PL);
  caja(12.22, 12.5, 4.1, 4.7, 0.2, W, 'liso', PL);
  aviso('frente', 12.42, 14.94, 3.84, 4.66, 0.185, 'isimo', {fondo: PL, tinta: 0xffffff});
  const hoja = (bx, by, dx, dy, w) => {
    const l = Math.sqrt(dx * dx + dy * dy), nx = -dy / l * w, ny = dx / l * w, z = 0.18;
    const mx = bx + dx * 0.62, my = by + dy * 0.62;
    cuad([bx, by, z], [mx + nx, my + ny, z], [bx + dx, by + dy, z], [mx - nx, my - ny, z], 'liso', 0xa4d233);
  };
  hoja(12.62, 4.68, -0.44, 0.24, 0.09);
  hoja(12.66, 4.72, -0.17, 0.54, 0.1);
  hoja(12.74, 4.7, 0.24, 0.42, 0.09);

  // floodlights and small wall signs
  for (const x of [9.4, 17.3]) {
    caja(x, x + 0.05, 5.3, 5.36, 0.1, W, 'metal', 0x55565a);
    caja(x - 0.12, x + 0.17, 5.22, 5.42, 0.02, 0.14, 'metal', 0xd2d2d0);
  }
  for (const x of [11.3, 13.6, 15.9]) caja(x, x + 0.14, 5.5, 5.58, 0.2, W, 'metal', 0xc8c8c8);
  pano('frente', 17.88, 18.17, 1.55, 2.2, -0.015, 'liso', 0x6fae3a);
  pano('frente', 17.94, 18.11, 1.75, 2.05, -0.025, 'liso', 0xf0f0f0);
  pano('frente', 8.76, 8.98, 1.6, 2.4, -0.015, 'liso', 0xd9dade);

  // low-pitched sheet roof behind the fascia
  const ZA = 0.45, ZM = 11.5, ZB = 22.6, YA = 5.8, YM = 7.1;
  inclinado(X0, X1, YA, ZA, YM, ZM, 'metal', 0x9b9c98);
  inclinado(X0, X1, YM, ZM, YA, ZB, 'metal', 0x92938f);
  for (const x of [X0, X1])
    cuad([x, YA, ZA], [x, YM, ZM], [x, YA, ZB], [x, YA, ZM], 'liso', MURO);
  caja(X0, X1, 5.65, 5.81, ZA, D, 'liso', MURO);
  for (let i = 1; i < 16; i++) {
    const x = X0 + i * (X1 - X0) / 16;
    inclinado(x - 0.03, x + 0.03, YA + 0.03, ZA, YM + 0.03, ZM, 'metal', 0x7f807d);
    inclinado(x - 0.03, x + 0.03, YM + 0.03, ZM, YA + 0.03, ZB, 'metal', 0x7f807d);
  }
  caja(X0, X1, YM - 0.08, YM + 0.06, ZM - 0.15, ZM + 0.15, 'metal', 0x868783);
  // translucent roof lights
  for (const x of [10.7, 13.15, 15.6])
    inclinado(x, x + 0.55, YA + 0.045 + 1.3 * 3 / 11.05, ZA + 3, YA + 0.045 + 1.3 * 8 / 11.05, ZA + 8, 'liso', 0xc9d2cf);

  // camera mast at the junction
  caja(8.72, 8.77, 6.6, 7.12, 0.15, 0.2, 'metal', 0xb5b5b2);
  caja(8.66, 8.84, 7.06, 7.16, 0.08, 0.24, 'metal', 0xdadad8);

  // rooftop equipment on the left building
  caja(1.2, 2.2, 6.1, 6.75, 10, 11, 'metal', 0xa9abaa);
  caja(6.6, 7.5, 6.1, 6.8, 14, 15, 'liso', 0x6d7072);
  caja(3.6, 4.4, 6.1, 6.4, 6, 6.8, 'metal', 0x9a9c9b);

  // =====================================================
  // BACK (inferred): plain plaster with modest openings
  // =====================================================
  rejilla(0.4, 5.3, 4.2, 5.4, 2, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 17.02, {vidrio: VID, marco: ALU, nx: 2, ny: 1}), {margenX: 0.35, margenY: 0});
  rejilla(0.4, 5.3, 1.1, 2.3, 2, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 17.02, {vidrio: VID, marco: ALU, nx: 2, ny: 1}), {margenX: 0.35, margenY: 0});
  ventana('fondo', 6.2, 8.0, 4.2, 5.4, 22.62, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  caja(6.6, 7.6, 0, 2.2, 22.58, 22.65, 'metal', 0x5b5d60);
  rejilla(9.0, 18.0, 4.0, 4.8, 4, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 22.62, {vidrio: VID, marco: ALU, nx: 2, ny: 1}), {margenX: 0.4, margenY: 0});
  caja(12.0, 14.6, 0, 2.8, 22.58, 22.65, 'metal', GRIS);
  caja(X0, X1, 5.6, 5.78, 22.55, 22.68, 'metal', 0x7b7d7c);
}
