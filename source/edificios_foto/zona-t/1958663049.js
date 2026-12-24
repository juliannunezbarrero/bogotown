export const medidas = { ancho: 9.0, fondo: 17.5, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e2e0, MARCO = 0xe9e9e6, AZUL = 0x2f4278, AZULT = 0x34487c;
  const VID = 0x4a5357, OSC = 0x24292c, GRIS = 0x8d8f90, TEJA = 0x73777a;
  const W = 9, D = 17.3, H = 6.2, ZM = 8.6;

  // ---- main volume and plinth
  caja(0, W, 0, H, 0, D, 'liso', BLANCO);
  caja(0, 4.5, 0, 0.3, -0.04, 0, 'concreto', 0xa9a6a1);
  caja(6.95, W, 0, 0.42, -0.08, 0, 'concreto', 0xb5b1ab);

  // ---- low pitched roof with closed gables
  inclinado(0, W, 6.5, -0.3, 7.1, ZM, 'metal', TEJA);
  inclinado(0, W, 6.3, 17.45, 7.1, ZM, 'metal', TEJA);
  for (const x of [0.01, W - 0.01]) {
    cuad([x, H, 0], [x, 6.52, 0], [x, 7.1, ZM], [x, H, ZM], 'liso', 0xcfcdca);
    cuad([x, H, ZM], [x, 7.1, ZM], [x, 6.31, D], [x, H, D], 'liso', 0xcfcdca);
  }
  // roofing sheet seams
  for (let i = 1; i < 9; i++) {
    cuad([i - 0.03, 6.52, -0.3], [i + 0.03, 6.52, -0.3], [i + 0.03, 7.1, ZM], [i - 0.03, 7.1, ZM], 'metal', 0x5f6366);
  }

  // ---- front eave: blue fascia, gutter
  caja(0, W, 6.02, 6.32, -0.18, 0, 'liso', AZUL);
  caja(0, W, 6.32, 6.42, -0.36, 0, 'metal', 0x6c7072);
  caja(0, W, 6.42, 6.5, -0.4, 0, 'metal', 0xa7a9a8);
  // rear eave
  caja(0, W, 6.12, 6.3, D, 17.45, 'metal', 0x8b8e8f);

  // ---- downpipes
  for (const x of [0.06, 8.83]) {
    caja(x, x + 0.11, 0, 5.75, -0.13, 0, 'liso', 0xdad9d6);
    caja(x - 0.02, x + 0.13, 5.7, 6.05, -0.26, 0, 'liso', 0xdad9d6);
    for (const y of [1.3, 3.1, 4.9]) caja(x - 0.03, x + 0.14, y, y + 0.05, -0.15, 0, 'metal', 0xb4b4b1);
  }

  // ---- upper storey: blue border around the window strip
  caja(0.32, 8.74, 5.72, 5.82, -0.1, 0, 'liso', AZUL);
  caja(0.32, 8.74, 4.14, 4.23, -0.12, 0, 'liso', AZUL);
  caja(0.32, 0.42, 4.2, 5.75, -0.1, 0, 'liso', AZUL);
  caja(8.64, 8.74, 4.2, 5.75, -0.1, 0, 'liso', AZUL);

  const op = { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.06 };
  const alta = (a, b, partida) => {
    if (partida) {
      ventana('frente', a, b, 4.25, 5.2, 0, op);
      ventana('frente', a, b, 5.2, 5.71, 0, op);
    } else {
      ventana('frente', a, b, 4.25, 5.71, 0, op);
    }
  };
  alta(0.46, 1.98, false);
  alta(1.98, 2.96, true);
  alta(3.5, 4.5, true);
  alta(4.5, 5.62, false);
  alta(6.12, 7.64, false);
  alta(7.64, 8.62, true);

  // ---- staggered security grille
  const reja = (a, b, y0, y1, n, m) => {
    const g = 0.012, dx = (b - a) / n, dy = (y1 - y0) / m;
    for (let i = 1; i < n; i++) {
      const x = a + i * dx;
      caja(x - g, x + g, y0, y1, -0.055, 0, 'metal', 0xd9dad7);
    }
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < m; j++) {
        const y = y0 + (j + (i % 2 ? 0.75 : 0.3)) * dy;
        caja(a + i * dx, a + (i + 1) * dx, y - g, y + g, -0.05, 0, 'metal', 0xd9dad7);
      }
    }
  };
  const og = { vidrio: OSC, marco: MARCO, grosor: 0.06, saliente: 0.07 };

  // ---- ground floor, left: two wide barred windows
  ventana('frente', 0.28, 1.6, 1.0, 3.02, 0, og);
  reja(0.34, 1.54, 1.06, 2.96, 8, 4);
  ventana('frente', 1.68, 3.12, 1.0, 3.02, 0, og);
  reja(1.74, 3.06, 1.06, 2.96, 9, 4);
  caja(0.22, 3.18, 0.92, 1.0, -0.1, 0, 'liso', 0xd5d3d0);

  // narrow window with transom
  ventana('frente', 3.4, 4.22, 2.4, 3.04, 0, og);
  reja(3.46, 4.16, 2.46, 2.98, 6, 2);
  ventana('frente', 3.4, 4.22, 1.0, 2.26, 0, og);
  reja(3.46, 4.16, 1.06, 2.2, 6, 3);
  caja(3.34, 4.28, 0.92, 1.0, -0.1, 0, 'liso', 0xd5d3d0);

  // ---- doors with transoms
  const puerta = (a, b, bajo) => {
    ventana('frente', a, b, 2.42, 3.02, 0, og);
    caja(a, b, 2.28, 2.42, -0.07, 0, 'liso', MARCO);
    caja(a, a + 0.09, 0, 2.3, -0.08, 0, 'liso', MARCO);
    caja(b - 0.09, b, 0, 2.3, -0.08, 0, 'liso', MARCO);
    ventana('frente', a + 0.09, b - 0.09, 0.86, 2.28, 0, og);
    reja(a + 0.15, b - 0.15, 0.92, 2.22, 5, 4);
    caja(a + 0.09, b - 0.09, 0, 0.86, -0.05, 0, 'liso', MARCO);
    pano('frente', a + 0.17, b - 0.17, 0.14, 0.76, -0.06, 'liso', bajo);
    caja(b - 0.17, b - 0.13, 1.0, 1.16, -0.11, 0, 'metal', 0x777777);
  };
  puerta(4.55, 5.5, 0x48282b);
  reja(4.61, 5.44, 2.48, 2.96, 7, 2);
  puerta(5.98, 6.82, 0x3a3335);
  // small yellow notice and house number plates
  pano('frente', 6.03, 6.3, 2.46, 2.72, -0.08, 'liso', 0xd8c23c);
  aviso('frente', 4.92, 5.14, 3.06, 3.17, -0.02, '63', { fondo: 0x39424a, tinta: 0xffffff });
  aviso('frente', 6.34, 6.56, 2.3, 2.41, -0.08, '61', { fondo: 0x39424a, tinta: 0xffffff });

  // pier between doors
  caja(5.55, 5.93, 0, 3.4, -0.12, 0, 'liso', 0xdddbd8);
  caja(5.53, 5.95, 0, 0.5, -0.14, 0, 'concreto', 0xa6a39e);

  // ---- large meshed window on the right
  ventana('frente', 7.08, 8.74, 0.52, 2.98, 0, { vidrio: 0x4c4b46, marco: MARCO, grosor: 0.07, saliente: 0.08 });
  for (let i = 1; i < 20; i++) {
    const x = 7.15 + i * 1.52 / 20;
    caja(x - 0.007, x + 0.007, 0.58, 2.92, -0.055, 0, 'metal', 0xc9c5b8);
  }
  for (let j = 1; j < 28; j++) {
    const y = 0.58 + j * 2.34 / 28;
    caja(7.14, 8.68, y - 0.006, y + 0.006, -0.05, 0, 'metal', 0xc9c5b8);
  }
  for (const x of [7.62, 8.18]) caja(x - 0.025, x + 0.025, 0.55, 2.95, -0.08, 0, 'metal', MARCO);

  // ---- blue canopy over the entrances
  const A = 4.0, B = 9.0, a = 4.3, b = 8.72, yb = 3.56, yt = 4.16, zf = -1.05;
  caja(4.3, 8.95, 3.36, 3.5, -0.85, 0, 'liso', 0xd2d0cc);
  cuad([A, yb, zf], [B, yb, zf], [b, yt, 0], [a, yt, 0], 'metal', AZULT);
  cuad([A, yb, zf], [a, yt, 0], [A, yb, 0], [A, yb, -0.5], 'metal', 0x2a3a68);
  cuad([B, yb, zf], [b, yt, 0], [B, yb, 0], [B, yb, -0.5], 'metal', 0x2a3a68);
  caja(A, B, 3.47, yb, zf, 0, 'metal', 0x29365c);
  for (let i = 1; i < 9; i++) {
    const t = i / 9, x0 = A + (B - A) * t, x1 = a + (b - a) * t;
    cuad([x0 - 0.012, yb + 0.01, zf], [x0 + 0.012, yb + 0.01, zf],
         [x1 + 0.012, yt + 0.01, -0.01], [x1 - 0.012, yt + 0.01, -0.01], 'metal', 0x263560);
  }
  // lamp under the canopy
  caja(7.05, 7.17, 3.2, 3.36, -0.2, 0, 'liso', 0xb9b7b0);

  // ---- yellow notice banner (its small print is unreadable)
  caja(2.62, 3.66, 3.44, 4.12, -0.03, 0, 'liso', 0xc3c745);
  for (let j = 0; j < 5; j++) {
    const m = j === 0 ? 0.3 : 0.1;
    pano('frente', 2.62 + m, 3.66 - m, 3.94 - j * 0.1, 3.965 - j * 0.1, -0.036, 'liso', 0x7c8036);
  }

  // ---- back facade (inferred)
  const of = { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 2 };
  for (const [x0, x1] of [[0.7, 2.7], [3.5, 5.5], [6.3, 8.3]]) {
    ventana('fondo', x0, x1, 4.2, 5.5, D, of);
    caja(x0 - 0.06, x1 + 0.06, 4.1, 4.2, D, D + 0.09, 'concreto', 0xb9b6b1);
  }
  ventana('fondo', 0.7, 2.7, 1.1, 2.6, D, of);
  ventana('fondo', 6.3, 8.3, 1.1, 2.6, D, of);
  caja(4.0, 5.0, 0, 2.2, D, D + 0.05, 'metal', GRIS);
  caja(0, W, 3.2, 3.34, D, D + 0.04, 'concreto', 0xc4c1bc);
}
