export const medidas = { ancho: 6.1, fondo: 15.0, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9c08a, CREMA2 = 0xcdb47f, AZUL = 0x6485cf, BLANCO = 0xe6e6e2;
  const VID = 0x85898c, NEGRO = 0x1d1d21, LAD = 0xa9694a, GRIS = 0x9b9a94;
  const W = 6.1, B = 14.8, ZG = 0.25, Z3 = -0.25;

  // Main volumes: recessed ground floor, second floor, projecting third floor
  caja(0, W, 0, 3.25, ZG, B, 'liso', CREMA);
  caja(0, W, 3.25, 5.05, 0, B, 'liso', CREMA);
  caja(0, W, 5.05, 7.95, Z3, B, 'liso', CREMA);

  // Slab edges and cornice
  caja(0, W, 5.05, 5.14, Z3 - 0.04, Z3, 'liso', CREMA2);
  caja(0, W, 3.25, 3.33, -0.04, 0, 'liso', CREMA2);
  caja(0, W, 7.95, 8.07, Z3 - 0.1, 0.1, 'concreto', GRIS);

  // Roof with low brick walls around it
  techo(0.15, W - 0.15, 0.1, B - 0.15, 7.97, 'concreto', 0x8b8a86);
  caja(0, 0.15, 7.95, 8.4, 0.1, B, 'ladrillo', LAD);
  caja(W - 0.15, W, 7.95, 8.4, 0.1, B, 'ladrillo', LAD);
  caja(0.15, W - 0.15, 7.95, 8.4, B - 0.15, B, 'ladrillo', LAD);
  caja(2.2, 3.9, 7.95, 8.55, 9.5, 11.5, 'ladrillo', LAD);
  caja(2.1, 4.0, 8.55, 8.6, 9.4, 11.6, 'metal', 0xa3a7a8);

  // Blue pilasters, stepping out with each storey
  for (const [a, b] of [[0, 0.45], [2.8, 3.38], [5.55, 6.1]]) {
    caja(a, b, 0, 3.25, 0.02, ZG, 'liso', AZUL);
    caja(a, b, 3.25, 5.05, -0.07, 0, 'liso', AZUL);
    caja(a, b, 5.05, 7.95, Z3 - 0.07, Z3, 'liso', AZUL);
  }

  // Three-part windows: narrow side, wide centre, narrow side
  const tri = (a, b, y0, y1, p) => {
    const w = b - a, s = w * 0.19;
    const o = { vidrio: VID, marco: 0xd5d7d6, grosor: 0.045, saliente: 0.05 };
    ventana('frente', a, a + s, y0, y1, p, o);
    ventana('frente', a + s, b - s, y0, y1, p, o);
    ventana('frente', b - s, b, y0, y1, p, o);
    caja(a - 0.02, b + 0.02, y0 - 0.07, y0, p - 0.08, p, 'concreto', 0xc2b28d);
  };
  for (const [a, b] of [[0.52, 2.74], [3.44, 5.49]]) {
    tri(a, b, 3.62, 4.88, 0);
    tri(a, b, 6.1, 7.5, Z3);
  }

  // Left ground floor: white metal doors with diamond grilles
  caja(0.47, 2.78, 2.36, 2.46, 0.16, ZG, 'metal', BLANCO);
  for (let i = 0; i < 3; i++) {
    const a = 0.49 + i * 0.76, b = a + 0.73;
    caja(a, b, 0.04, 2.36, 0.18, ZG, 'metal', BLANCO);
    const g0 = a + 0.14, g1 = b - 0.14, h0 = 1.15, h1 = 2.15;
    pano('frente', g0, g1, h0, h1, 0.172, 'vidrio', 0x4a5054);
    const nx = 2, ny = 4, dx = (g1 - g0) / nx, dy = (h1 - h0) / ny, t = 0.024;
    for (let u = 0; u < nx; u++) for (let v = 0; v < ny; v++) {
      const x0 = g0 + u * dx, x1 = x0 + dx, y0 = h0 + v * dy, y1 = y0 + dy - t;
      cuad([x0, y0, 0.166], [x1, y1, 0.166], [x1, y1 + t, 0.166], [x0, y0 + t, 0.166], 'liso', BLANCO);
      cuad([x0, y1, 0.164], [x1, y0, 0.164], [x1, y0 + t, 0.164], [x0, y1 + t, 0.164], 'liso', BLANCO);
    }
    pano('frente', a + 0.12, b - 0.12, 0.25, 0.95, 0.173, 'liso', 0xd2d3d0);
    caja(b - 0.08, b - 0.04, 1.0, 1.12, 0.13, 0.18, 'metal', 0x77797a);
  }

  // Right ground floor: dark salon shopfront with posters
  pano('frente', 3.38, 5.55, 0, 2.6, 0.235, 'liso', 0x242226);
  ventana('frente', 3.42, 4.02, 0.1, 2.35, 0.23, { vidrio: 0x2c3136, marco: 0xc9cbcb, grosor: 0.05 });
  ventana('frente', 4.02, 4.78, 0.04, 2.35, 0.23, { vidrio: 0x23272b, marco: 0xc9cbcb, grosor: 0.05 });
  caja(4.85, 5.52, 0.04, 2.35, 0.17, ZG, 'metal', 0xc8ccca);
  pano('frente', 4.93, 5.44, 1.1, 2.2, 0.16, 'liso', 0xf0f0ec);
  aviso('frente', 4.96, 5.41, 1.85, 2.12, 0.152, 'PELUQUERÍA', { fondo: 0xf0f0ec, tinta: 0x303036 });
  for (let k = 0; k < 5; k++)
    pano('frente', 4.99, 5.36, 1.2 + k * 0.12, 1.25 + k * 0.12, 0.152, 'liso', 0x77777c);
  // Portrait poster on the glass door
  pano('frente', 4.17, 4.62, 0.3, 1.0, 0.15, 'liso', 0xd8cfcb);
  pano('frente', 4.29, 4.5, 0.48, 0.86, 0.142, 'liso', 0x8c5a50);

  // Black and white striped awning
  const A0 = 2.95, A1 = 6.05, YT = 3.3, YB = 2.68, ZF = -1.1, N = 22;
  for (let i = 0; i < N; i++) {
    const a = A0 + (A1 - A0) * i / N, b = A0 + (A1 - A0) * (i + 1) / N;
    cuad([a, YT, 0], [b, YT, 0], [b, YB, ZF], [a, YB, ZF], 'liso', i % 2 ? 0xd9d9d6 : NEGRO);
  }
  caja(A0, A1, 2.4, YB, ZF - 0.03, ZF, 'liso', NEGRO);
  for (const x of [A0, A1]) {
    cuad([x, YT, 0], [x, YB, ZF], [x, 2.4, ZF], [x, 2.4, 0], 'liso', NEGRO);
  }
  aviso('frente', 3.45, 5.55, 2.43, 2.65, ZF - 0.04, 'Belleza y Color', { fondo: NEGRO, tinta: 0xf2f2f2 });
  aviso('izq', -1.02, -0.06, 2.43, 2.65, A0 - 0.01, 'Sala de Belleza', { fondo: NEGRO, tinta: 0xf2f2f2 });

  // Maroon awning over the left bay
  const M = 0x8a2f55;
  cuad([0.08, 3.3, 0], [2.85, 3.3, 0], [2.85, 2.88, -0.7], [0.08, 2.88, -0.7], 'liso', M);
  caja(0.08, 2.85, 2.7, 2.88, -0.73, -0.7, 'liso', 0x74264a);
  for (const x of [0.08, 2.85]) {
    cuad([x, 3.3, 0], [x, 2.88, -0.7], [x, 2.7, -0.7], [x, 2.7, 0], 'liso', M);
  }

  // Blank party walls, with slab lines
  for (const y of [3.2, 5.8]) {
    pano('izq', 0.3, B, y, y + 0.18, 0, 'concreto', GRIS);
    pano('der', 0.3, B, y, y + 0.18, W, 'concreto', GRIS);
  }

  // Back facade (inferred)
  for (const y of [3.75, 6.25]) {
    rejilla(0.5, 5.6, y, y + 1.25, 2, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, B, { vidrio: VID, marco: 0xd5d7d6, nx: 3, grosor: 0.05 });
    }, { margenX: 0.3, margenY: 0 });
  }
  caja(0.8, 1.75, 0, 2.15, B, B + 0.05, 'metal', BLANCO);
  ventana('fondo', 3.2, 5.2, 1.0, 2.2, B, { vidrio: VID, marco: 0xd5d7d6, nx: 3, grosor: 0.05 });
}
