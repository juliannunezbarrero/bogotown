export const medidas = { ancho: 50.1, fondo: 58.0, alto: 12.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x5b5e63, GRISOSC = 0x3f4247, BLANCO = 0xe4e6e6, AZUL = 0x1f5fc4, CELESTE = 0x86a9dc;
  const VID = 0x2b363f, MARCO = 0xd5d8da, TECHO = 0x8b8c88, ZOCALO = 0x77797a, LETRA = 0xf2f4f5;
  const Y1 = 3.6, Y2 = 6.6, Y3 = 9.3, Y4 = 11.7;

  // ---------- Front showroom: recessed ground floor and grey fascia ----------
  caja(22.8, 41.5, 0, Y1, 1.5, 28, 'liso', BLANCO);
  caja(7.5, 22.8, 0, Y1, 10.4, 23.9, 'liso', BLANCO);
  caja(22.8, 41.5, Y1, Y2, 0.3, 28, 'liso', GRIS);
  caja(7.5, 22.8, Y1, Y2, 9, 23.9, 'liso', GRIS);
  cuad([22.8, Y1, 0.3], [41.5, Y1, 0.3], [41.5, Y1, 1.6], [22.8, Y1, 1.6], 'liso', 0xc9cbcc);

  // Oblique left front: t runs along the wall, n goes inward
  const L = 17.6, dx = 15.3 / L, dz = -8.7 / L;
  const Q = (t, n, y) => [7.5 + dx * t - dz * n, y, 9 + dz * t + dx * n];
  const obl = (t0, t1, y0, y1, n, mat, col) =>
    cuad(Q(t0, n, y0), Q(t1, n, y0), Q(t1, n, y1), Q(t0, n, y1), mat, col);
  obl(0, L, Y1, Y2, 0, 'liso', GRIS);
  cuad([15.15, Y2, 4.65], [22.8, Y2, 0.3], [22.8, Y2, 9], [7.5, Y2, 9], 'liso', TECHO);
  cuad(Q(0, 0, Y1), Q(L, 0, Y1), Q(L, 1.5, Y1), Q(0, 1.5, Y1), 'liso', 0xc9cbcc);
  obl(-0.7, L, 0, Y1, 1.2, 'vidrio', VID);
  obl(-0.7, L, 0, 0.3, 1.14, 'liso', ZOCALO);
  obl(-0.7, L, 2.6, 2.7, 1.14, 'metal', MARCO);
  obl(-0.7, L, 3.4, Y1, 1.14, 'metal', MARCO);
  for (let i = 0; i <= 10; i++) {
    const t = -0.6 + i * 1.78;
    obl(t, t + 0.1, 0.3, 3.4, 1.13, 'metal', MARCO);
  }
  for (let i = 0; i < 4; i++) {
    const c = Q(2 + i * 4.4, 0.5, 0);
    caja(c[0] - 0.18, c[0] + 0.18, 0, Y1, c[2] - 0.18, c[2] + 0.18, 'liso', BLANCO);
  }
  // Fascia trims and panel joints
  obl(0, L, Y1, Y1 + 0.12, -0.02, 'metal', 0xaeb2b5);
  obl(0, L, Y2 - 0.14, Y2, -0.02, 'metal', GRISOSC);
  for (let i = 1; i < 6; i++) obl(i * L / 6, i * L / 6 + 0.04, Y1 + 0.12, Y2 - 0.14, -0.015, 'liso', GRISOSC);
  pano('frente', 22.8, 41.5, Y1, Y1 + 0.12, 0.28, 'metal', 0xaeb2b5);
  pano('frente', 22.8, 41.5, Y2 - 0.14, Y2, 0.28, 'metal', GRISOSC);
  for (let i = 1; i < 6; i++) {
    const x = 22.8 + i * 18.7 / 6;
    pano('frente', x, x + 0.04, Y1 + 0.12, Y2 - 0.14, 0.285, 'liso', GRISOSC);
  }

  // FOTON raised lettering on the oblique fascia
  const B = 4.55, H = 1.1, W = 1.05, G = 0.22;
  const trazo = (t, a, b, c, d) => obl(t + a, t + b, B + c, B + d, -0.05, 'liso', LETRA);
  const letraO = (t) => {
    trazo(t, 0, W, 0, G); trazo(t, 0, W, H - G, H);
    trazo(t, 0, G, G, H - G); trazo(t, W - G, W, G, H - G);
  };
  let t0 = 7.6;
  trazo(t0, 0, G, 0, H); trazo(t0, G, W, H - G, H); trazo(t0, G, W * 0.85, 0.4, 0.4 + G);
  t0 += 1.35; letraO(t0);
  t0 += 1.35; trazo(t0, 0, W, H - G, H); trazo(t0, W / 2 - G / 2, W / 2 + G / 2, 0, H - G);
  t0 += 1.35; letraO(t0);
  t0 += 1.35; trazo(t0, 0, G, 0, H); trazo(t0, W - G, W, 0, H); trazo(t0, G, W - G, H - G, H);
  // Round logo
  for (let i = 0; i < 14; i++) {
    const a = i * Math.PI / 7, b = (i + 1) * Math.PI / 7, c = 6.3, y = 5.1;
    cuad(Q(c + 0.8 * Math.cos(a), -0.05, y + 0.72 * Math.sin(a)), Q(c + 0.8 * Math.cos(b), -0.05, y + 0.72 * Math.sin(b)),
      Q(c + 0.68 * Math.cos(b), -0.05, y + 0.6 * Math.sin(b)), Q(c + 0.68 * Math.cos(a), -0.05, y + 0.6 * Math.sin(a)), 'metal', 0xd4d7d9);
  }
  for (let i = 0; i < 3; i++) {
    const s = 5.82 + i * 0.3;
    cuad(Q(s + 0.12, -0.05, 4.72 + i * 0.05), Q(s + 0.26, -0.05, 4.72 + i * 0.05),
      Q(s + 0.4, -0.05, 5.4), Q(s + 0.16, -0.05, 5.4), 'metal', 0xd4d7d9);
  }

  // Straight front: glazing, columns, sign
  rejilla(22.8, 41.5, 0.1, 3.5, 5, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0 + 0.1, a1 - 0.1, y0, y1, 1.5, { vidrio: VID, marco: MARCO, nx: i === 2 ? 4 : 3, ny: 2 });
  });
  for (let i = 0; i <= 5; i++) {
    const x = 22.8 + i * 18.34 / 5;
    caja(x, x + 0.36, 0, Y1, 0.45, 0.81, 'liso', BLANCO);
  }
  aviso('frente', 23.4, 30.6, 4.2, 6.0, 0.24, 'corautos', { fondo: GRIS, tinta: 0xffffff });

  // Right side
  pano('der', 1.5, 28, 0, 0.4, 41.52, 'liso', AZUL);
  rejilla(2.2, 17, 0.7, 3.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0 + 0.35, a1 - 0.35, y0, y1, 41.5, { vidrio: VID, marco: MARCO, nx: 2 });
  });
  pano('der', 18.6, 21.4, 0, 3.0, 41.53, 'metal', 0x8d9398);
  ventana('der', 22.4, 26.8, 0.8, 3.0, 41.5, { vidrio: VID, marco: MARCO, nx: 3 });
  aviso('der', 18.4, 26.4, 4.0, 6.2, 41.54, 'DONGFENG', { fondo: 0x3b4148, tinta: 0xf0f0f0 });

  // Left side
  pano('izq', 10.4, 23.9, 0, 0.4, 7.48, 'liso', AZUL);
  rejilla(11, 23.4, 1.0, 2.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0 + 0.5, a1 - 0.5, y0, y1, 7.5, { vidrio: VID, marco: MARCO, saliente: 0.04, nx: 2 });
  });

  // ---------- Second storey, set back, white and blue ----------
  caja(8.5, 41.3, Y2, Y3, 10, 23.9, 'liso', BLANCO);
  caja(22.8, 41.3, Y2, Y3, 23.9, 27.9, 'liso', BLANCO);
  caja(8.4, 41.35, 8.65, 9.45, 9.85, 10.1, 'liso', AZUL);
  pano('frente', 8.5, 41.3, Y2, 7.15, 9.97, 'liso', AZUL);
  pano('izq', 10, 23.9, 8.65, Y3, 8.47, 'liso', AZUL);
  pano('izq', 10, 23.9, Y2, 7.15, 8.47, 'liso', AZUL);
  pano('der', 10, 27.9, 8.65, Y3, 41.33, 'liso', AZUL);
  rejilla(8.9, 40.9, 7.3, 8.5, 10, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0 + 0.75, a1 - 0.75, y0, y1, 10, { vidrio: VID, marco: 0xf2f2f2, nx: 2 });
  });
  rejilla(10.5, 23.5, 7.3, 8.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0 + 0.8, a1 - 0.8, y0, y1, 8.5, { vidrio: VID, marco: 0xf2f2f2, nx: 2 });
  });
  rejilla(10.5, 27.5, 7.3, 8.5, 5, 1, (a0, a1, y0, y1) => {
    ventana('der', a0 + 0.8, a1 - 0.8, y0, y1, 41.3, { vidrio: VID, marco: 0xf2f2f2, nx: 2 });
  });

  // ---------- Long third storey with corrugated gable roof ----------
  const X0 = 14, X1 = 41.3, ZR = 20.8, YR = 12.7;
  caja(X0, X1, Y3, Y4, 16, 25.7, 'liso', BLANCO);
  pano('frente', X0, X1, Y3, 9.95, 15.97, 'liso', CELESTE);
  pano('der', 16, 25.7, Y3, 9.95, 41.33, 'liso', AZUL);
  pano('izq', 16, 25.7, Y3, 9.95, 13.97, 'liso', AZUL);
  rejilla(X0 + 0.3, X1 - 0.3, 10.05, 11.4, 9, 1, (a0, a1, y0, y1, i) => {
    const m = i % 3 === 1 ? 0.75 : 0.3;
    ventana('frente', a0 + m, a1 - m, y0, y1, 16, { vidrio: 0x232b32, marco: 0xc4c8ca, nx: i % 3 === 1 ? 2 : 3 });
  });
  for (const cara of ['izq', 'der']) {
    rejilla(16.4, 25.3, 10.1, 11.3, 3, 1, (a0, a1, y0, y1) => {
      ventana(cara, a0 + 0.6, a1 - 0.6, y0, y1, cara === 'izq' ? X0 : X1, { vidrio: VID, marco: 0xf2f2f2, nx: 2 });
    });
  }
  rejilla(X0 + 0.5, X1 - 0.5, 10.1, 11.3, 7, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.9, a1 - 0.9, y0, y1, 25.7, { vidrio: VID, marco: 0xc4c8ca, saliente: 0.04, nx: 2 });
  });
  inclinado(X0 - 0.2, X1 + 0.1, Y4, 15.4, YR, ZR, 'metal', TECHO);
  inclinado(X0 - 0.2, X1 + 0.1, YR, ZR, Y4, 25.72, 'metal', TECHO);
  caja(X0 - 0.2, X1 + 0.1, Y4 - 0.18, Y4, 15.4, 16.05, 'metal', 0x6e7072);
  for (const x of [X0, X1]) {
    cuad([x, Y4, ZR], [x, Y4, 16], [x, YR, ZR], [x, Y4, 25.7], 'liso', BLANCO);
  }
  // Corrugation ribs
  for (let i = 0; i <= 26; i++) {
    const x = X0 + i * 1.04;
    cuad([x, Y4 + 0.03, 15.4], [x + 0.12, Y4 + 0.03, 15.4], [x + 0.12, YR + 0.03, ZR], [x, YR + 0.03, ZR], 'metal', 0x73756f);
  }

  // ---------- Rear link and transverse block ----------
  caja(26.6, 41.5, 0, 7, 28, 33.5, 'liso', BLANCO);
  caja(0.3, 45.8, 0, 7, 33.5, 37.9, 'liso', BLANCO);
  techo(0.3, 45.8, 33.5, 37.9, 7.03, 'metal', TECHO);
  techo(26.6, 41.5, 28, 33.5, 7.03, 'metal', TECHO);
  pano('frente', 0.3, 26.6, 6.3, 7, 33.47, 'liso', AZUL);
  pano('fondo', 7.5, 34.6, 6.3, 7, 37.93, 'liso', AZUL);
  rejilla(1, 26, 0.9, 6, 7, 2, (a0, a1, y0, y1) => {
    ventana('frente', a0 + 0.8, a1 - 0.8, y0 + 0.4, y1 - 0.5, 33.5, { vidrio: VID, marco: MARCO, nx: 2 });
  });
  rejilla(8, 34, 0.9, 6, 7, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.8, a1 - 0.8, y0 + 0.4, y1 - 0.5, 37.9, { vidrio: VID, marco: MARCO, nx: 2 });
  });

  // ---------- Rear left wing ----------
  caja(0.3, 7.3, 0, 5.6, 37.9, 50.9, 'liso', BLANCO);
  techo(0.3, 7.3, 37.9, 50.9, 5.63, 'metal', TECHO);
  pano('izq', 33.5, 50.9, 4.9, 5.6, 0.27, 'liso', AZUL);
  pano('fondo', 0.3, 7.3, 4.9, 5.6, 50.93, 'liso', AZUL);
  rejilla(38.5, 50.4, 1.4, 3.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0 + 0.7, a1 - 0.7, y0, y1, 0.3, { vidrio: VID, marco: MARCO, nx: 2 });
  });

  // ---------- Rear right workshop with blue gable roof ----------
  const A = 35.5, C = 49.3, M = 42.4, Z0 = 37.9, Z1 = 57.2, E = 6, R = 8.4;
  caja(A, C, 0, E, Z0, Z1, 'liso', BLANCO);
  cuad([A, E, Z0], [M, R, Z0], [M, R, Z1], [A, E, Z1], 'metal', 0x2f74d6);
  cuad([M, R, Z0], [C, E, Z0], [C, E, Z1], [M, R, Z1], 'metal', 0x2f74d6);
  for (const z of [Z0, Z1]) {
    cuad([M, E, z], [A, E, z], [M, R, z], [C, E, z], 'liso', AZUL);
  }
  for (let i = 1; i < 13; i++) {
    const z = Z0 + i * 1.48;
    cuad([M, R + 0.03, z], [C, E + 0.03, z], [C, E + 0.03, z + 0.1], [M, R + 0.03, z + 0.1], 'metal', 0x2460b8);
    cuad([A, E + 0.03, z], [M, R + 0.03, z], [M, R + 0.03, z + 0.1], [A, E + 0.03, z + 0.1], 'metal', 0x2460b8);
  }
  pano('der', Z0, Z1, 5.2, E, C + 0.02, 'liso', AZUL);
  rejilla(Z0 + 0.4, Z1 - 0.4, 0, 4.7, 4, 1, (a0, a1, y0, y1) => {
    pano('der', a0 + 0.35, a1 - 0.35, y0, y1, C + 0.02, 'metal', 0x30353a);
    for (let k = 1; k < 5; k++) {
      pano('der', a0 + 0.35, a1 - 0.35, k * 0.94, k * 0.94 + 0.05, C + 0.035, 'metal', 0x50565b);
    }
  });
  pano('frente', 46.2, 49, 0, 4.7, Z0 - 0.02, 'metal', 0x30353a);
  rejilla(A + 0.5, C - 0.5, 2.6, 4.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.6, a1 - 0.6, y0, y1, Z1, { vidrio: VID, marco: MARCO, nx: 2 });
  });
  rejilla(39, 56.6, 2.6, 4.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0 + 0.7, a1 - 0.7, y0, y1, A, { vidrio: VID, marco: MARCO, nx: 2 });
  });
}
