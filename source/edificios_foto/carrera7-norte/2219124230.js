export const medidas = { ancho: 15.7, fondo: 9.3, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd8d0c0, TAN = 0xc2a88a, OSCURO = 0x3f444b, TEJA = 0x555a61;
  const LAMA = 0x4d535c, GRIS = 0x8b8f92, VID = 0x5f7280, MARCO = 0x3a3d41, MADERA = 0x9a6b45;
  const X0 = 0.7, X1 = 15.7, ZF = 2.8, ZB = 9.3, ZM = 4.2, XT = 4.6;

  // top of the single-pitch roof, falling towards the right
  const H = x => 6.1 - (x - X0) / (X1 - X0) * 1.5;

  // bar that follows the roof pitch; d0/d1 = distances below the roof top
  const barra = (a, b, d0, d1, z0, z1, mat, col) => {
    const A = H(a), B = H(b);
    cuad([a, A - d0, z0], [b, B - d0, z0], [b, B - d0, z1], [a, A - d0, z1], mat, col);
    cuad([a, A - d1, z0], [b, B - d1, z0], [b, B - d1, z1], [a, A - d1, z1], mat, col);
    cuad([a, A - d1, z0], [b, B - d1, z0], [b, B - d0, z0], [a, A - d0, z0], mat, col);
    cuad([a, A - d1, z1], [b, B - d1, z1], [b, B - d0, z1], [a, A - d0, z1], mat, col);
    cuad([a, A - d1, z0], [a, A - d1, z1], [a, A - d0, z1], [a, A - d0, z0], mat, col);
    cuad([b, B - d1, z0], [b, B - d1, z1], [b, B - d0, z1], [b, B - d0, z0], mat, col);
  };

  // wall volume with a sloping head
  const volumen = (a, b, z0, z1, col) => {
    const y = 4.2, A = H(a) - 0.3, B = H(b) - 0.3;
    caja(a, b, 0, y, z0, z1, 'liso', col);
    cuad([a, y, z0], [b, y, z0], [b, B, z0], [a, A, z0], 'liso', col);
    cuad([a, y, z1], [b, y, z1], [b, B, z1], [a, A, z1], 'liso', col);
    cuad([a, y, z0], [a, y, z1], [a, A, z1], [a, A, z0], 'liso', col);
    cuad([b, y, z0], [b, y, z1], [b, B, z1], [b, B, z0], 'liso', col);
  };

  // main body and tan entrance volume
  volumen(X0 + 0.1, X1 - 0.1, ZM, ZB - 0.1, CREMA);
  volumen(X0 + 0.1, XT, ZF + 0.1, ZM, TAN);

  // dark roof slab with standing seams
  barra(X0, X1, 0.04, 0.38, ZF, ZB, 'metal', OSCURO);
  for (let i = 0; i <= 12; i++) {
    const z = ZF + 0.03 + i * (ZB - ZF - 0.12) / 12;
    barra(X0, X1, 0, 0.05, z, z + 0.06, 'metal', TEJA);
  }

  // slatted sunshade under the eave
  for (let i = 0; i < 7; i++) {
    const z = ZF + 0.03 + i * 0.19, d = 1.3 - i * 0.12;
    barra(XT, X1 - 0.1, d - 0.07, d, z, z + 0.12, 'metal', LAMA);
  }
  const nR = 6;
  for (let i = 0; i <= nR; i++) {
    const x = XT + 0.02 + i * (X1 - 0.24 - XT) / nR;
    for (const xx of [x, x + 0.1]) {
      const h = H(xx);
      cuad([xx, h - 1.44, ZF + 0.03], [xx, h - 0.66, ZM], [xx, h - 0.48, ZM], [xx, h - 1.24, ZF + 0.03], 'metal', OSCURO);
    }
    const h0 = H(x), h1 = H(x + 0.1);
    cuad([x, h0 - 1.44, ZF + 0.03], [x + 0.1, h1 - 1.44, ZF + 0.03], [x + 0.1, h1 - 0.66, ZM], [x, h0 - 0.66, ZM], 'metal', OSCURO);
  }
  // slender posts, up to the eave
  for (const x of [8.55, 12.0, 15.42]) {
    caja(x, x + 0.16, 0, H(x + 0.16) - 0.36, ZF + 0.04, ZF + 0.2, 'metal', GRIS);
  }

  // oblique entrance canopy following the lot line
  const P = [[0.65, 0.05], [8.42, 1.64], [8.36, 2.9], [0.08, 2.79]];
  const yb = 3.05, yt = 3.6;
  cuad(...P.map(p => [p[0], yt, p[1]]), 'concreto', GRIS);
  cuad(...P.map(p => [p[0], yb, p[1]]), 'liso', CREMA);
  for (let i = 0; i < 4; i++) {
    const a = P[i], b = P[(i + 1) % 4];
    cuad([a[0], yb, a[1]], [b[0], yb, b[1]], [b[0], yt, b[1]], [a[0], yt, a[1]], 'liso', 0xb9b3a6);
  }
  caja(0.78, 1.08, 0, yb + 0.05, 0.3, 0.6, 'liso', TAN);
  caja(4.3, 4.6, 0, yb + 0.05, 1.0, 1.3, 'liso', TAN);
  caja(7.95, 8.25, 0, yb + 0.05, 1.75, 2.05, 'liso', TAN);
  // low timber fence at the porch
  caja(4.3, 4.6, 0, 1.6, 1.3, 2.0, 'liso', TAN);
  baranda('frente', 4.6, 7.95, 0, 1.9, { alto: 1.5, color: MADERA, cada: 0.16 });

  // main facade: entrance volume
  const zt = ZF + 0.1;
  ventana('frente', 1.1, 2.5, 0.8, 2.75, zt, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 2.8, 4.3, 0.05, 2.75, zt, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 1.1, 4.3, 3.95, 4.8, zt, { vidrio: VID, marco: MARCO, nx: 4 });
  // recessed wall below the sunshade
  ventana('frente', 4.95, 7.75, 0.1, 2.9, ZM, { vidrio: VID, marco: MARCO, nx: 4 });
  ventana('frente', 8.2, 10.0, 0.1, 2.9, ZM, { vidrio: VID, marco: GRIS, nx: 3 });
  ventana('frente', 10.9, 12.5, 1.0, 2.6, ZM, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 13.3, 14.9, 1.0, 2.6, ZM, { vidrio: VID, marco: MARCO, nx: 2 });
  pano('frente', XT, X1 - 0.1, 0, 0.09, ZM - 0.02, 'concreto', GRIS);

  // sides
  ventana('izq', 4.7, 6.1, 1.0, 2.6, X0 + 0.1, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('izq', 7.0, 8.4, 1.0, 2.6, X0 + 0.1, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('der', 5.7, 7.3, 1.0, 2.6, X1 - 0.1, { vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2 });

  // back
  rejilla(1.4, 15.0, 1.0, 2.6, 5, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) {
      pano('fondo', a0 + 0.5, a1 - 0.5, 0, 2.4, ZB - 0.08, 'metal', GRIS);
    } else {
      ventana('fondo', a0, a1, y0, y1, ZB - 0.1, { vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2 });
    }
  }, { margenX: 0.5, margenY: 0 });
}
