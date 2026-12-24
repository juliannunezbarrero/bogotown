export const medidas = { ancho: 10.1, fondo: 19.1, alto: 6.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1f479f, AZUL2 = 0x183a86, AMAR = 0xe2a51c, AMAR2 = 0xc98f1b;
  const ZINC = 0x9b9d9b, OXIDO = 0x77564a, OSCURO = 0x2b2623, MADERA = 0x4b3a2e;
  const X0 = 0.15, XM = 4.9, X1 = 9.85, ZB = 11;
  const ZR = 5, YR = 5.9;
  const yT = z => z < ZR ? YR - (ZR - z) * 1.6 / 5.5 : YR - (z - ZR) * 1.9 / 6.4;

  // ---- main volumes ----
  caja(X0, XM, 0, 3.8, 0, ZB, 'liso', AZUL);
  caja(XM, X1, 0, 3.8, 0, ZB, 'liso', AMAR);
  caja(X0, XM, 3.8, 4.3, 0, 0.3, 'liso', AZUL);
  // dark ventilation gap below the roof, recessed
  caja(X0, X1, 3.8, 4.42, 0.3, 0.45, 'liso', OSCURO);
  // back wall up to the eave
  caja(X0, X1, 3.8, 4.1, ZB - 0.15, ZB, 'metal', 0x85867f);

  // ---- corrugated side walls, following the gable ----
  const grises = [0x8f918d, 0x7d7f7c, 0x9da09b, 0x868781, 0x74736e];
  const n = 22;
  for (let i = 0; i < n; i++) {
    const za = 0.3 + (ZB - 0.3) * i / n, zb = 0.3 + (ZB - 0.3) * (i + 1) / n;
    const c = grises[(i * 7 + (i >> 1)) % 5];
    const pr = i % 2 ? 0.03 : 0.06;
    cuad([X1 + pr, 0, za], [X1 + pr, 0, zb], [X1 + pr, yT(zb) - 0.03, zb], [X1 + pr, yT(za) - 0.03, za], 'metal', i < 2 ? MADERA : c);
    cuad([X0 - 0.02, 0, za], [X0 - 0.02, 0, zb], [X0 - 0.02, yT(zb) - 0.03, zb], [X0 - 0.02, yT(za) - 0.03, za], 'liso', i < 5 ? AZUL2 : c);
  }
  // side wall timbers
  caja(X1, X1 + 0.1, 2.5, 2.6, 0.3, ZB, 'liso', 0x5d5147);
  caja(X1, X1 + 0.11, 0, 4.3, 0, 0.14, 'liso', MADERA);
  caja(X1, X1 + 0.11, 0, 4.6, 1.2, 1.32, 'liso', MADERA);

  // ---- corrugated gable roof with rusty and pale sheets ----
  const chapa = [0xc9c7c2, OXIDO, 0xaaa7a2, 0x866458, 0xd8d6d0, 0x6b5148, 0x96908b];
  const ondas = 34, w = 10.1 / ondas;
  const filas = [[-0.5, 1.4], [1.4, 3.2], [3.2, 5], [5, 7.1], [7.1, 9.3], [9.3, 11.4]];
  for (let f = 0; f < filas.length; f++) {
    const za = filas[f][0], zb = filas[f][1], ya = yT(za), yb = yT(zb);
    for (let i = 0; i < ondas; i++) {
      const xa = i * w, xm = xa + w / 2, xb = xa + w;
      const c = chapa[((i >> 1) * 5 + f * 3 + (i % 5)) % 7];
      const c2 = i % 3 === 0 ? OXIDO : c;
      cuad([xa, ya, za], [xm, ya + 0.08, za], [xm, yb + 0.08, zb], [xa, yb, zb], 'metal', c);
      cuad([xm, ya + 0.08, za], [xb, ya, za], [xb, yb, zb], [xm, yb + 0.08, zb], 'metal', c2);
    }
  }
  // ridge cap
  cuad([0, 5.88, 4.7], [10.1, 5.88, 4.7], [10.1, 6.03, 5], [0, 6.03, 5], 'metal', 0x8a8580);
  cuad([0, 6.03, 5], [10.1, 6.03, 5], [10.1, 5.88, 5.3], [0, 5.88, 5.3], 'metal', 0x8a8580);
  // timber verge boards
  [0.03, 10.07].forEach(x => {
    cuad([x, yT(-0.5) - 0.13, -0.5], [x, yT(-0.5), -0.5], [x, YR, ZR], [x, YR - 0.13, ZR], 'liso', MADERA);
    cuad([x, YR - 0.13, ZR], [x, YR, ZR], [x, yT(11.4), 11.4], [x, yT(11.4) - 0.13, 11.4], 'liso', MADERA);
  });
  // eave beam and rafters
  caja(0.05, 10.05, 4.2, 4.3, -0.42, -0.32, 'liso', MADERA);
  for (let i = 0; i < 9; i++) {
    const x = 0.2 + i * 1.19;
    caja(x, x + 0.08, 4.2, 4.31, -0.42, 0.35, 'liso', MADERA);
  }

  // ---- yellow half ----
  for (let i = 0; i < 5; i++) {
    caja(XM + 0.08, X1, 2.93 + i * 0.18, 3.08 + i * 0.18, -0.04, 0, 'liso', i % 2 ? AMAR2 : 0xd89a1c);
  }
  caja(XM - 0.06, XM + 0.07, 0, 4.3, -0.08, 0.3, 'liso', MADERA);
  caja(X1 - 0.12, X1, 2.9, 4.3, -0.07, 0.3, 'liso', MADERA);
  caja(7.3, 7.4, 3.8, 4.3, 0, 0.3, 'liso', MADERA);
  pano('frente', XM + 0.07, X1, 0, 0.3, -0.012, 'liso', 0xb07c1c);
  // banner of the association
  caja(5.7, 8.75, 2.92, 3.95, -0.09, -0.03, 'liso', 0x40357c);
  aviso('frente', 6.6, 8.1, 3.52, 3.88, -0.1, 'ASOCIACIÓN', {fondo: 0x40357c, tinta: 0xffffff});
  aviso('frente', 6.6, 8.1, 3.1, 3.48, -0.1, 'BAR DEL NORTE', {fondo: 0x40357c, tinta: 0x8a78bd});
  cuad([5.78, 3.45, -0.1], [6.1, 3.85, -0.1], [6.5, 3.6, -0.1], [6.2, 3.3, -0.1], 'liso', 0xe6c06a);
  pano('frente', 5.95, 6.45, 3.02, 3.25, -0.1, 'liso', 0xe2b22c);
  pano('frente', 8.2, 8.65, 3.05, 3.4, -0.1, 'liso', 0xe2b22c);
  pano('frente', 8.28, 8.55, 3.4, 3.62, -0.1, 'liso', 0xf0e6cc);

  // painted beer advert
  aviso('frente', 5.5, 7.35, 1.6, 2.3, -0.02, 'Sí Somos', {fondo: AMAR, tinta: 0x1c1712});
  cuad([6.08, 0.98, -0.025], [7.42, 1.08, -0.025], [7.42, 1.65, -0.025], [6.08, 1.55, -0.025], 'liso', 0x1d1a18);
  aviso('frente', 6.18, 7.34, 1.12, 1.52, -0.035, 'ÁGUILA', {fondo: 0x1d1a18, tinta: 0xffffff});
  pano('frente', 6.3, 7.2, 0.8, 0.86, -0.02, 'liso', 0x3a2a16);
  // tilted bottle: s along its axis, half widths a and b
  const bx = 7.65, by = 0.75, ux = 0.53, uy = 0.848;
  const tramo = (s0, s1, a, b, p, c) => cuad(
    [bx + ux * s0 - uy * a, by + uy * s0 + ux * a, p],
    [bx + ux * s0 + uy * a, by + uy * s0 - ux * a, p],
    [bx + ux * s1 + uy * b, by + uy * s1 - ux * b, p],
    [bx + ux * s1 - uy * b, by + uy * s1 + ux * b, p], 'liso', c);
  tramo(0, 1.1, 0.29, 0.29, -0.02, 0x5d3015);
  tramo(1.1, 1.45, 0.29, 0.11, -0.02, 0x6d3a18);
  tramo(1.45, 1.95, 0.11, 0.09, -0.02, 0x5d3015);
  tramo(1.95, 2.07, 0.11, 0.11, -0.02, 0xd9b04a);
  tramo(0.25, 0.9, 0.29, 0.29, -0.03, 0x263a77);
  tramo(0.42, 0.72, 0.22, 0.22, -0.04, 0xe9dfc4);
  tramo(1.5, 1.72, 0.11, 0.1, -0.03, 0xe0c060);
  // small painted figure near the post
  pano('frente', 5.08, 5.4, 1.0, 1.55, -0.02, 'liso', 0x2c3c78);
  pano('frente', 5.13, 5.34, 1.55, 1.8, -0.02, 'liso', 0x6b3a22);
  // faded ochre drawing at the right
  cuad([8.85, 1.5, -0.02], [9.5, 1.75, -0.02], [9.55, 1.81, -0.02], [8.85, 1.56, -0.02], 'liso', 0xc47a1c);
  cuad([9.0, 1.2, -0.02], [9.06, 1.2, -0.02], [9.4, 1.95, -0.02], [9.34, 1.95, -0.02], 'liso', 0xc47a1c);

  // ---- blue half ----
  for (let i = 0; i < 12; i++) {
    caja(X0, XM - 0.06, 2.2 + i * 0.175, 2.215 + i * 0.175, -0.02, 0, 'liso', AZUL2);
  }
  pano('frente', X0, 2.2, 0, 0.35, -0.012, 'liso', AZUL2);
  // doorway and glazed shop window
  caja(2.2, 2.28, 0, 2.18, -0.06, 0, 'liso', 0x2d5cb8);
  caja(3.17, 3.25, 0, 2.18, -0.06, 0, 'liso', 0x2d5cb8);
  caja(2.2, 3.25, 2.1, 2.2, -0.06, 0, 'liso', 0x2d5cb8);
  pano('frente', 2.28, 3.17, 0, 2.1, -0.015, 'vidrio', 0x15191f);
  caja(2.28, 2.36, 0, 2.1, -0.04, 0, 'metal', 0x26448c);
  ventana('frente', 3.35, 4.15, 0.85, 2.15, 0, {vidrio: 0x2a3c55, marco: 0x2d5cb8, nx: 3, ny: 2});
  ventana('frente', 0.4, 0.95, 2.25, 2.8, 0, {vidrio: 0x2a3548, marco: 0x2d5cb8, nx: 2, ny: 1});
  // hand-painted name
  aviso('frente', 2.5, 3.95, 2.55, 2.98, -0.035, 'ANDINA', {fondo: AZUL2, tinta: 0xd9dde6});
  // painted beer bottles and round badges
  [0.85, 1.2].forEach((x, i) => {
    pano('frente', x, x + 0.24, 1.05, 1.65, -0.025, 'liso', i ? 0x9c2c22 : 0x6b321c);
    pano('frente', x + 0.07, x + 0.17, 1.65, 2.0, -0.025, 'liso', 0x7a3c20);
    pano('frente', x + 0.02, x + 0.22, 1.22, 1.45, -0.035, 'liso', 0xe6dcc6);
  });
  [[0.55, 1.55], [1.65, 1.75]].forEach(b => {
    const r = 0.17;
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2, m = a + Math.PI / 4, e = a + Math.PI / 2;
      cuad([b[0], b[1], -0.025],
        [b[0] + r * Math.cos(a), b[1] + r * Math.sin(a), -0.025],
        [b[0] + r * Math.cos(m), b[1] + r * Math.sin(m), -0.025],
        [b[0] + r * Math.cos(e), b[1] + r * Math.sin(e), -0.025], 'liso', 0xb9cbe6);
    }
  });
  aviso('frente', 0.45, 1.95, 0.5, 0.9, -0.025, 'ANDINA', {fondo: AZUL, tinta: 0xe8ecf2});
  // white mountain logo by the post
  pano('frente', 3.45, 4.7, 0.12, 0.74, -0.02, 'liso', 0x3f6fc0);
  cuad([3.5, 0.18, -0.03], [4.1, 0.68, -0.03], [4.25, 0.5, -0.03], [3.9, 0.18, -0.03], 'liso', 0xe4e9f0);
  cuad([4.05, 0.18, -0.03], [4.35, 0.6, -0.03], [4.65, 0.18, -0.03], [4.4, 0.25, -0.03], 'liso', 0xe4e9f0);

  // white corrugated awning
  const na = 22, wa = 4.3 / na;
  for (let i = 0; i < na; i++) {
    const a = 0.02 + i * wa, m = a + wa / 2, b = a + wa;
    cuad([a, 3.12, -1.1], [m, 3.18, -1.1], [m, 3.76, 0], [a, 3.7, 0], 'metal', 0xd5dade);
    cuad([m, 3.18, -1.1], [b, 3.12, -1.1], [b, 3.7, 0], [m, 3.76, 0], 'metal', 0xb4bcc4);
  }
  caja(0.05, 4.3, 3.07, 3.13, -1.08, -1.02, 'metal', 0x6d7880);
  [0.2, 2.15, 4.15].forEach(x => {
    cuad([x, 3.07, -1.05], [x, 3.13, -1.05], [x, 2.72, 0], [x, 2.65, 0], 'metal', 0x4d5963);
    cuad([x, 3.09, -1.05], [x, 3.14, -1.05], [x, 3.69, 0], [x, 3.62, 0], 'metal', 0x4d5963);
  });

  // ---- low rear annex (inferred) ----
  caja(X0, X1, 0, 2.55, ZB, 19, 'ladrillo', 0x94654e);
  const nr = 20, wr = 10 / nr;
  for (let i = 0; i < nr; i++) {
    const a = 0.05 + i * wr, m = a + wr / 2, b = a + wr;
    const c = chapa[(i * 3 + 2) % 7];
    cuad([a, 3.1, ZB], [m, 3.16, ZB], [m, 2.64, 19.1], [a, 2.58, 19.1], 'metal', c);
    cuad([m, 3.16, ZB], [b, 3.1, ZB], [b, 2.58, 19.1], [m, 2.64, 19.1], 'metal', ZINC);
  }
  [X0, X1].forEach(x => {
    cuad([x, 2.5, ZB], [x, 3.1, ZB], [x, 2.58, 19], [x, 2.5, 19], 'ladrillo', 0x94654e);
  });
  caja(X0, X1, 2.5, 2.6, 18.9, 19, 'concreto', 0x8c867c);
  ventana('fondo', 2, 3.2, 1.1, 2.1, 19, {vidrio: 0x33404a, marco: 0x5a5550, nx: 2, ny: 1, saliente: 0.05});
  caja(6.5, 7.4, 0, 2.1, 19, 19.05, 'metal', 0x59636a);
}
