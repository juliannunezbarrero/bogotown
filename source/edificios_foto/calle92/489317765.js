export const medidas = { ancho: 30, fondo: 30.7, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe8e9eb, W2 = 0xdadbdd, SILL = 0x8a8478, GRIS = 0xa5a39d;
  const MARCO = 0xb9bcbc, OSC = 0x2c2f31, VERDE = 0x3f5a2c, ESC = 0x8c7a68;
  const L = 0.12, R = 29.88, B = 30.5;

  // ---------- main volumes ----------
  caja(L, 13.4, 0, 4.45, 0.9, B, 'liso', W);
  caja(16.2, R, 0, 4.45, 0.9, B, 'liso', W);
  caja(13.4, 16.2, 0, 4.45, 1.5, B, 'liso', W);
  caja(L, R, 4.45, 13.9, 0.2, B, 'liso', W);

  // front skin: white spandrels with the ribbon windows set back between them
  const X0 = 1.8, X1 = 27.3;
  const filas = [[5.6, 7.1], [8.35, 9.85], [11.1, 12.6]];
  [[4.45, 5.6], [7.1, 8.35], [9.85, 11.1], [12.6, 13.0]].forEach(b => caja(L, R, b[0], b[1], 0, 0.2, 'liso', W));
  filas.forEach(f => {
    caja(L, X0, f[0], f[1], 0, 0.2, 'liso', W);
    caja(X1, R, f[0], f[1], 0, 0.2, 'liso', W);
    caja(X0 - 0.15, X1 + 0.15, f[0] - 0.1, f[0], -0.12, 0.2, 'concreto', SILL);
  });

  // ---------- ribbon windows: 5 + 5 wide panes with narrow casements between ----------
  const tintes = [
    [0x3b4247, 0x343a3e, 0x2f3538, 0x2f3538, 0x353a3c, 0xa3aca8, 0x9fa9a5, 0x3a3734, 0x353230, 0x9ba6a0],
    [0x9c9d94, 0xa3a398, 0xa5a498, 0xa8a79b, 0xa3a59c, 0x7d918a, 0x81958e, 0x7b9088, 0x71867e, 0x7a9187],
    [0x8d979b, 0x56616a, 0x65717a, 0x77838b, 0x7d8990, 0x4a5966, 0x4d5c69, 0x617080, 0x57636d, 0x4d565c]
  ];
  const mitad = (X1 - X0) / 2, nar = 0.32, big = (mitad - 6 * nar) / 5;
  filas.forEach((f, k) => {
    for (let h = 0; h < 2; h++) {
      let x = X0 + h * mitad;
      for (let i = 0; i < 6; i++) {
        ventana('frente', x, x + nar, f[0], f[1], 0.2, {vidrio: 0x59656a, marco: 0xd0d3d3, grosor: 0.05, saliente: 0.1});
        x += nar;
        if (i < 5) {
          ventana('frente', x, x + big, f[0], f[1], 0.2, {vidrio: tintes[k][h * 5 + i], marco: MARCO, grosor: 0.05, saliente: 0.06});
          x += big;
        }
      }
    }
  });

  // ---------- projecting top fascia ----------
  caja(0, 30, 13.0, 13.9, -0.8, 0.2, 'liso', W);
  caja(0, 30, 13.9, 14.4, -0.8, -0.5, 'liso', W);
  caja(0, 30, 14.4, 14.46, -0.8, -0.5, 'concreto', 0xa7a59f);
  pano('frente', 0, 30, 13.0, 13.07, -0.81, 'concreto', 0x9d9b95);
  caja(L, 0.37, 13.9, 14.4, -0.5, B, 'liso', W2);
  caja(29.63, R, 13.9, 14.4, -0.5, B, 'liso', W2);
  caja(0.37, 29.63, 13.9, 14.4, B - 0.25, B, 'liso', W2);
  techo(0.37, 29.63, -0.5, B - 0.25, 13.92, 'concreto', 0x8f8b84);
  baranda('frente', 0.3, 29.5, 14.46, -0.65, {alto: 0.8, vidrio: 0xb9d0d6, color: 0xc5cccd});
  baranda('izq', -0.4, 9, 14.4, 0.25, {alto: 0.85, vidrio: 0xb9d0d6, color: 0xc5cccd});
  baranda('der', -0.4, 9, 14.4, 29.75, {alto: 0.85, vidrio: 0xb9d0d6, color: 0xc5cccd});
  caja(29.6, 29.95, 14.4, 15.4, -0.75, -0.45, 'liso', W2);

  // ---------- roof terrace: set-back rooms, pergolas, chimneys ----------
  caja(5.6, 23.2, 13.9, 16.3, 4.4, 10.5, 'liso', W2);
  caja(5.5, 23.3, 16.3, 16.42, 4.3, 10.6, 'concreto', 0x8f8b84);
  const pergola = (a, b) => {
    const MAD = 0xb08a5c, z0 = 0.4, z1 = 4.4;
    [a, (a + b) / 2 - 0.08, b - 0.16].forEach(x => {
      caja(x, x + 0.16, 13.9, 16.5, z0, z0 + 0.16, 'liso', MAD);
      caja(x, x + 0.16, 16.32, 16.5, z0, z1, 'liso', MAD);
    });
    caja(a, b, 16.3, 16.55, z0 - 0.04, z0 + 0.14, 'liso', MAD);
    for (let i = 1; i < 8; i++) {
      const x = a + (b - a) * i / 8;
      caja(x - 0.04, x + 0.04, 16.42, 16.55, z0, z1, 'liso', 0x6d5138);
    }
    caja(a - 0.12, b + 0.12, 16.55, 16.62, z0 - 0.2, z1 + 0.1, 'vidrio', 0x75828a);
    caja(a - 0.14, b + 0.14, 16.53, 16.68, z0 - 0.26, z0 - 0.14, 'metal', 0x37302d);
    ventana('frente', a + 0.2, b - 0.2, 14.0, 16.15, 4.4, {vidrio: 0x5d6b72, marco: 0x8d7250, nx: 4});
  };
  pergola(6.3, 12.9);
  pergola(15.6, 22.4);
  caja(13.3, 14.1, 13.9, 16.6, 2.6, 3.6, 'liso', W);
  caja(14.3, 15.0, 13.9, 16.8, 2.9, 3.9, 'liso', W);
  caja(13.2, 14.2, 16.6, 16.7, 2.5, 3.7, 'concreto', GRIS);
  caja(14.2, 15.1, 16.8, 16.9, 2.8, 4.0, 'concreto', GRIS);
  caja(12.5, 17, 13.9, 16.2, 17, 22, 'liso', W2);
  techo(12.5, 17, 17, 22, 16.21, 'concreto', 0x8f8b84);

  // ---------- ground floor, recessed under the upper storeys ----------
  const bajos = (a, b, n, espejo) => {
    caja(a - 0.1, b + 0.1, 2.68, 2.8, 0.7, 0.9, 'concreto', SILL);
    const paso = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const x = a + i * paso, m = 0.4;
      const g0 = espejo ? x + m : x, n0 = espejo ? x : x + paso - m;
      ventana('frente', g0, g0 + paso - m, 2.8, 4.35, 0.9, {vidrio: i % 2 ? 0x6d736e : 0x3a3f40, marco: 0x9da09e, grosor: 0.05, nx: 2});
      ventana('frente', n0, n0 + m, 2.8, 4.35, 0.9, {vidrio: 0x4a5051, marco: 0xc4c7c6, grosor: 0.05});
    }
    baranda('frente', a, b, 2.8, 0.76, {alto: 1.5, color: 0x8b8e8c, cada: 0.3});
  };
  bajos(0.6, 12.5, 5, false);
  bajos(16.9, 29.3, 5, true);

  // entrance
  ventana('frente', 13.45, 14.1, 1.7, 4.2, 1.5, {vidrio: 0x2b2522, marco: OSC, grosor: 0.05});
  ventana('frente', 14.1, 15.5, 1.7, 4.2, 1.5, {vidrio: 0x3a2d25, marco: 0xa9acac, grosor: 0.05, nx: 2});
  ventana('frente', 15.5, 16.15, 1.7, 4.2, 1.5, {vidrio: 0x2b2522, marco: OSC, grosor: 0.05});
  aviso('frente', 12.72, 13.32, 3.95, 4.2, 0.88, '16-68', {fondo: W, tinta: 0x2a2a2a});
  caja(16.45, 16.7, 3.1, 3.4, 0.85, 0.9, 'metal', 0x9a9d9e);

  // garage doors on both sides of the stairs
  [[7.3, 9.8], [20.2, 22.7]].forEach(g => {
    caja(g[0] - 0.08, g[1] + 0.08, 0, 2.0, 0.84, 0.9, 'metal', 0x4f452b);
    rejilla(g[0], g[1], 0.03, 1.93, 2, 4, (a0, a1, y0, y1) => {
      caja(a0, a1, y0, y1, 0.79, 0.84, 'metal', 0x857245);
    }, {margenX: 0.03, margenY: 0.02});
  });
  aviso('frente', 8.4, 8.7, 1.45, 1.85, 0.77, 'NO PARQUEAR', {fondo: 0xf0f0f0, tinta: 0xb02020});

  // ---------- entrance stairs ----------
  for (let i = 0; i < 10; i++) {
    const a = i < 5 ? 10.6 + i * 0.12 : 12.6;
    const b = i < 5 ? 19.0 - i * 0.12 : 17.0;
    const z = -1.5 + i * 0.24, y = 0.17 * i;
    caja(a, b, y, y + 0.17, z, 0.9, 'concreto', ESC);
    pano('frente', a, b, y, y + 0.11, z - (i ? 0.005 : 0), 'concreto', 0x6d5c4e);
  }
  caja(13.4, 16.2, 0, 1.7, 0.9, 1.5, 'concreto', ESC);

  // stepped white planters flanking the stairs
  const jardinera = (a, b, y, z0) => {
    caja(a, b, 0, y, z0, 0.9, 'liso', W);
    caja(a + 0.12, b - 0.12, y, y + 0.22, z0 + 0.12, 0.88, 'liso', VERDE);
  };
  jardinera(10.0, 12.6, 1.25, -0.3);
  jardinera(11.5, 12.6, 1.75, 0.25);
  jardinera(17.0, 19.6, 1.25, -0.3);
  jardinera(17.0, 18.1, 1.75, 0.25);
  caja(9.95, 10.6, 0, 0.95, -1.3, -0.3, 'liso', W);
  caja(19.0, 19.65, 0, 0.95, -1.3, -0.3, 'liso', W);

  // front garden walls
  [[0, 6.7], [23.3, 30]].forEach(j => {
    caja(j[0], j[1], 0, 0.75, -1.5, 0.9, 'liso', W2);
    caja(j[0] + 0.2, j[1] - 0.2, 0.75, 1.0, -1.3, 0.88, 'liso', VERDE);
    caja(j[0] + 0.5, j[1] - 0.5, 1.0, 1.25, -0.5, 0.88, 'liso', 0x4b6833);
  });

  // black handrail
  const hx = 15.7;
  [[0, -1.38], [4, -0.42], [5, -0.18], [9, 0.78]].forEach(s => {
    const y = 0.17 * (s[0] + 1);
    caja(hx - 0.025, hx + 0.025, y, y + 0.9, s[1] - 0.025, s[1] + 0.025, 'metal', 0x17181a);
  });
  cuad([hx, 1.02, -1.4], [hx, 2.55, 0.8], [hx, 2.62, 0.8], [hx, 1.09, -1.4], 'metal', 0x17181a);
  cuad([hx - 0.03, 1.09, -1.4], [hx + 0.03, 1.09, -1.4], [hx + 0.03, 2.62, 0.8], [hx - 0.03, 2.62, 0.8], 'metal', 0x17181a);

  // small fixtures on the first white band
  caja(14.85, 14.97, 4.85, 5.15, -0.12, 0, 'metal', 0x1b1c1e);
  [2.0, 10.4, 19.7, 26.6].forEach(x => {
    caja(x - 0.03, x + 0.03, 4.78, 4.84, -0.6, 0, 'metal', 0x55585a);
    caja(x - 0.32, x + 0.32, 4.84, 4.9, -0.7, -0.45, 'metal', 0x4a4d4f);
  });

  // ---------- side facades ----------
  pano('der', 1.4, B, 0, 4.45, 29.9, 'concreto', GRIS);
  pano('der', 0.7, B, 4.45, 14.4, 29.9, 'concreto', GRIS);
  const niveles = [2.8, 5.6, 8.35, 11.1];
  niveles.forEach(y => {
    for (let i = 0; i < 8; i++) {
      const z = 2.6 + i * 3.5;
      ventana('der', z, z + 1.7, y, y + 1.4, 29.9, {vidrio: 0x4b555b, marco: 0xa79d8b, saliente: 0.06, nx: 2});
      caja(29.88, 29.99, y - 0.1, y, z - 0.08, z + 1.78, 'concreto', 0xc2bcae);
    }
    for (let i = 0; i < 7; i++) {
      const z = 3.4 + i * 3.8;
      ventana('izq', z, z + 1.8, y, y + 1.4, L, {vidrio: 0x55616a, marco: MARCO, saliente: 0.06, nx: 2});
      caja(0.02, L, y - 0.1, y, z - 0.08, z + 1.88, 'concreto', SILL);
    }
  });
  // downpipe on the right side
  caja(29.88, 29.98, 0, 13.9, 1.9, 2.0, 'metal', 0x8b8d8c);

  // ---------- back ----------
  niveles.forEach(y => {
    for (let i = 0; i < 8; i++) {
      const x = 1.7 + i * 3.45;
      ventana('fondo', x, x + 2.4, y, y + 1.4, B, {vidrio: 0x55616a, marco: MARCO, saliente: 0.06, nx: 2});
    }
    caja(1.5, 28.5, y - 0.1, y, B, B + 0.1, 'concreto', SILL);
  });
  caja(14.2, 15.4, 0, 2.2, B, B + 0.06, 'metal', 0x5a5d5e);
}
