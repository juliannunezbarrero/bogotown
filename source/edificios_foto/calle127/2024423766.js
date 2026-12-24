export const medidas = { ancho: 10.6, fondo: 17.6, alto: 10.62 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e6, BLANCO2 = 0xd3d4d4, CEM = 0xa5a298, CEM2 = 0x8b8880;
  const NEGRO = 0x111214, REJA = 0x352d2a, VID = 0x3b4247, ZINC = 0x9a9a96, ZINC2 = 0x7d7d7a;
  const Z1 = 17.35;
  const e = z => 10.58 - 0.2586 * z;            // oblique right boundary
  const h = z => z < 7 ? 8.35 + 0.8 * z / 7 : 9.15 - 0.7 * (z - 7) / (Z1 - 7); // roof height

  // ---------- RIGHT WHITE BLOCK ----------
  caja(5.0, 10.5, 0, 5.3, 0.12, 0.3, 'liso', BLANCO);
  caja(5.0, 10.5, 5.3, 8.15, 0, 0.3, 'liso', BLANCO);
  const zs = [0.3, 7, Z1];
  for (let i = 0; i < 2; i++) {
    const a = zs[i], b = zs[i + 1];
    cuad([e(a), 0, a], [e(b), 0, b], [e(b), h(b), b], [e(a), h(a), a], 'liso', BLANCO2);
    cuad([5, 0, a], [5, 0, b], [5, h(b), b], [5, h(a), a], 'liso', BLANCO);
    cuad([5, h(a), a], [e(a), h(a), a], [e(b), h(b), b], [5, h(b), b], 'concreto', CEM);
  }
  pano('fondo', 5, e(Z1), 0, h(Z1), Z1, 'liso', BLANCO2);

  // cornice and weathered front edge
  caja(5.0, 10.5, 8.15, 8.4, -0.16, 0.32, 'concreto', CEM);
  caja(5.0, 10.5, 8.08, 8.15, -0.08, 0.05, 'concreto', CEM2);
  // ledge between storeys
  caja(5.0, 10.5, 5.26, 5.34, -0.05, 0.14, 'liso', BLANCO2);
  // roof sheet joints
  for (let z = 1.2; z < 7; z += 1.15) {
    const y = h(z) + 0.015, y2 = h(z + 0.07) + 0.015;
    cuad([5.05, y, z], [e(z) - 0.05, y, z], [e(z + 0.07) - 0.05, y2, z + 0.07], [5.05, y2, z + 0.07], 'concreto', CEM2);
  }
  // parapet along the oblique side
  for (let i = 0; i < 2; i++) {
    const a = zs[i], b = zs[i + 1];
    cuad([e(a), h(a), a], [e(b), h(b), b], [e(b), h(b) + 0.22, b], [e(a), h(a) + 0.22, a], 'concreto', CEM);
  }

  // window with sill and security bars
  const reja = (x0, x1, y0, y1, p, n, m) => {
    ventana('frente', x0, x1, y0, y1, p, { vidrio: VID, marco: REJA, grosor: 0.08, saliente: 0.06, nx: 2, ny: 1 });
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      pano('frente', x - 0.013, x + 0.013, y0, y1, p - 0.07, 'metal', REJA);
    }
    for (let j = 1; j < m; j++) {
      const y = y0 + (y1 - y0) * j / m;
      pano('frente', x0, x1, y - 0.015, y + 0.015, p - 0.075, 'metal', REJA);
    }
  };
  // top floor
  reja(5.15, 6.4, 6.65, 8.0, 0, 8, 4);
  reja(8.7, 9.7, 6.65, 8.0, 0, 7, 4);
  caja(5.1, 6.45, 6.57, 6.65, -0.08, 0.02, 'liso', BLANCO2);
  caja(8.65, 9.75, 6.57, 6.65, -0.08, 0.02, 'liso', BLANCO2);
  // middle floor
  reja(5.1, 7.6, 3.55, 5.2, 0.12, 15, 5);
  caja(5.05, 7.65, 3.47, 3.55, 0.04, 0.14, 'liso', BLANCO2);
  caja(5.2, 6.45, 3.95, 5.0, 0.02, 0.1, 'liso', 0xe9e9e6);
  aviso('frente', 5.22, 6.43, 4.36, 4.72, 0.01, 'ARRIENDO', { fondo: 0xe9e9e6, tinta: 0xb5382f });
  aviso('frente', 5.22, 6.43, 3.98, 4.34, 0.01, '321 347 57 22', { fondo: 0xe9e9e6, tinta: 0x25282c });
  aviso('frente', 5.22, 6.43, 4.76, 4.97, 0.01, 'INMOBILIARIA', { fondo: 0xe9e9e6, tinta: 0x55595e });
  // street door
  caja(6.7, 8.05, 0, 2.1, 0.07, 0.14, 'metal', REJA);
  pano('frente', 6.78, 7.4, 0.05, 2.03, 0.06, 'metal', 0x262220);
  pano('frente', 7.44, 7.97, 0.05, 2.03, 0.06, 'metal', 0x262220);
  // plinth, downpipe and meter box
  caja(5.0, 6.7, 0, 0.35, 0.08, 0.14, 'concreto', CEM2);
  caja(8.05, 10.5, 0, 0.35, 0.08, 0.14, 'concreto', CEM2);
  caja(10.32, 10.4, 0.3, 8.15, -0.06, 0.13, 'metal', 0xc9cac9);
  caja(10.18, 10.34, 3.9, 4.15, 0.04, 0.14, 'metal', 0x6f7274);
  // peeled paint and damp marks
  const manchas = [[6.7, 7.5, 6.1, 6.16], [7.2, 8.2, 6.42, 6.47], [9.1, 10.0, 5.85, 5.9], [6.5, 7.1, 5.55, 5.62], [7.9, 8.5, 7.6, 7.65]];
  for (const m of manchas) pano('frente', m[0], m[1], m[2], m[3], -0.008, 'liso', 0xbfc0be);

  // ---------- REAR LEFT VOLUME + BLACK WALL ----------
  caja(0, 5.0, 0, 8.3, 3.42, Z1, 'liso', BLANCO2);
  techo(0.02, 4.98, 3.6, Z1 - 0.02, 8.32, 'concreto', CEM2);
  caja(0.3, 5.0, 6.0, 9.5, 3.3, 3.5, 'liso', NEGRO);
  for (let x = 1.24; x < 4.9; x += 0.94)
    pano('frente', x - 0.01, x + 0.01, 6.05, 9.48, 3.292, 'liso', 0x24262a);
  aviso('frente', 1.2, 2.33, 7.95, 8.33, 3.28, 'VENDO', { fondo: 0xe6d9b0, tinta: 0xd0342a });
  aviso('frente', 2.42, 3.55, 7.95, 8.33, 3.28, 'ARRIENDO', { fondo: 0xe6d9b0, tinta: 0xd0342a });
  aviso('frente', 1.2, 2.33, 7.52, 7.93, 3.28, '321 347 5722', { fondo: 0xd9cc2e, tinta: 0x1c1c1c });
  aviso('frente', 2.42, 3.55, 7.52, 7.93, 3.28, '321 347 5722', { fondo: 0xd9cc2e, tinta: 0x1c1c1c });

  // ---------- LOW LEFT FRONT VOLUME ----------
  caja(0, 3.7, 0, 5.25, 1.35, 3.45, 'liso', BLANCO);
  cuad([0, 5.25, 1.35], [0, 5.25, 3.42], [0, 6.1, 3.42], [0, 5.35, 1.35], 'liso', BLANCO);
  cuad([3.7, 5.25, 1.35], [3.7, 5.25, 3.42], [3.7, 6.1, 3.42], [3.7, 5.35, 1.35], 'liso', BLANCO);
  inclinado(0, 3.7, 5.35, 1.3, 6.1, 3.42, 'metal', ZINC);
  for (let x = 0.12; x < 3.6; x += 0.24)
    inclinado(x, x + 0.09, 5.375, 1.3, 6.125, 3.42, 'metal', ZINC2);
  caja(0, 3.7, 5.22, 5.38, 1.2, 1.42, 'concreto', CEM2);
  reja(0.6, 2.4, 4.45, 5.12, 1.35, 11, 3);
  caja(0.55, 2.45, 4.38, 4.45, 1.27, 1.37, 'liso', BLANCO2);
  // dark awning and shutters
  inclinado(0, 3.65, 2.15, 0.45, 2.7, 1.35, 'metal', 0x4a4c50);
  caja(0, 3.65, 2.07, 2.17, 0.42, 0.5, 'metal', 0x36383b);
  for (const x of [0, 3.6])
    cuad([x, 2.1, 0.45], [x, 2.1, 1.35], [x, 2.7, 1.35], [x, 2.15, 0.45], 'metal', 0x3d3f42);
  caja(0.15, 3.5, 0, 2.3, 1.29, 1.37, 'metal', 0x2e2220);
  for (let x = 0.3; x < 3.45; x += 0.2)
    pano('frente', x, x + 0.1, 0.05, 2.25, 1.28, 'metal', 0x43302b);

  // ---------- RECESSED ENTRY WITH WHITE BARS ----------
  pano('frente', 3.8, 4.95, 0.05, 5.4, 3.4, 'liso', 0x5b5e60);
  for (let i = 0; i <= 8; i++) {
    const x = 3.82 + i * 0.135;
    caja(x, x + 0.035, 0, 5.4, 3.32, 3.42, 'metal', 0xdedfdf);
  }
  for (const y of [0.1, 2.2, 3.8, 5.35])
    caja(3.78, 4.96, y, y + 0.06, 3.3, 3.42, 'metal', 0xdedfdf);

  // ---------- ROOF ELEMENTS ----------
  caja(5.7, 7.0, 8.7, 9.2, 4.8, 5.9, 'concreto', CEM2);
  techo(5.75, 6.95, 4.85, 5.85, 9.21, 'metal', 0x6d7072);
  // black water tank
  const cx = 8.1, cz = 5, N = 14;
  caja(7.55, 8.65, 8.6, 9.25, 4.45, 5.55, 'concreto', CEM);
  const anillo = (r0, y0, r1, y1, col) => {
    for (let i = 0; i < N; i++) {
      const a = 2 * Math.PI * i / N, b = 2 * Math.PI * (i + 1) / N;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)], [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)], [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'liso', col);
    }
  };
  anillo(0.46, 9.25, 0.53, 10.3, 0x1d1e20);
  anillo(0.56, 10.3, 0.56, 10.38, 0x2a2b2e);
  anillo(0.53, 10.3, 0.56, 10.3, 0x2a2b2e);
  anillo(0.56, 10.38, 0.16, 10.58, 0x232427);
  caja(cx - 0.16, cx + 0.16, 10.5, 10.6, cz - 0.16, cz + 0.16, 'liso', 0x1d1e20);

  // razor wire: coils drawn as thin ribbons
  const espiral = (f, vueltas, r) => {
    const n = vueltas * 8;
    const P = i => {
      const c = f(i / n), a = 2 * Math.PI * i / 8;
      return [c[0] + c[3] * r * Math.cos(a), c[1] + r + r * Math.sin(a), c[2] + c[4] * r * Math.cos(a)];
    };
    for (let i = 0; i < n; i++) {
      const p = P(i), q = P(i + 1);
      cuad(p, q, [q[0], q[1] + 0.022, q[2]], [p[0], p[1] + 0.022, p[2]], 'metal', 0x8d9092);
    }
  };
  espiral(t => { const z = 0.6 + 10 * t; return [e(z) - 0.12, h(z) + 0.16, z, -0.2, 0.9]; }, 26, 0.2);
  espiral(t => [0.25 + 3.2 * t, 5.34, 1.42, 0.9, 0.1], 11, 0.16);

  // ---------- BACK ----------
  for (const y of [1.0, 3.7, 6.4]) {
    ventana('fondo', 0.7, 2.0, y, y + 1.25, Z1, { vidrio: VID, marco: REJA, nx: 2, ny: 1 });
    ventana('fondo', 3.0, 4.3, y, y + 1.25, Z1, { vidrio: VID, marco: REJA, nx: 2, ny: 1 });
  }
}
