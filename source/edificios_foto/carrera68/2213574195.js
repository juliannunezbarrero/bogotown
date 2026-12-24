export const medidas = { ancho: 8.8, fondo: 19.2, alto: 13.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.8, D = 19.2;
  const BLANCO = 0xdedfdc, BLANCO2 = 0xd2d3d0, LATERAL = 0xc4c2bb;
  const NEGRO = 0x202126, OSCURO = 0x111214, GRIS = 0x777b7e, GRIS2 = 0x62666a;
  const TINTA = 0xf2f2f2, ROTULO = 0xb9b9b3;
  const yPiso = 3.2, yTecho = 8.45, yTop = 8.95;
  const zPB = 1.0; // ground floor wall, set back under the upper floor

  // ---------- Ground floor volumes, with a real opening in the right bay ----------
  const g1a = 0.65, g1b = 4.1, g2a = 4.65, g2b = 8.2, yAb = 2.0, zInt = 4.2;
  caja(0, g2a, 0, yPiso, zPB, zInt, 'liso', BLANCO2);
  caja(g2b, W, 0, yPiso, zPB, zInt, 'liso', BLANCO2);
  caja(g2a, g2b, yAb, yPiso, zPB, zInt, 'liso', BLANCO2);
  caja(0, W, 0, yPiso, zInt, D, 'concreto', LATERAL);

  // dark inside of the open garage
  pano('frente', g2a, g2b, 0, yAb, zInt - 0.02, 'liso', OSCURO);
  pano('der', zPB, zInt, 0, yAb, g2a + 0.01, 'liso', 0x1b1c1e);
  pano('izq', zPB, zInt, 0, yAb, g2b - 0.01, 'liso', 0x1b1c1e);
  cuad([g2a, yAb - 0.01, zPB], [g2b, yAb - 0.01, zPB], [g2b, yAb - 0.01, zInt], [g2a, yAb - 0.01, zInt], 'liso', 0x17181a);
  techo(g2a, g2b, zPB, zInt, 0.02, 'concreto', 0x4a4a48);

  // pillars standing in front of the shutters
  caja(0, g1a, 0, yPiso, 0.7, zPB, 'liso', BLANCO);
  caja(g1b, g2a, 0, yPiso, 0.7, zPB, 'liso', BLANCO);
  caja(g2b, W, 0, yPiso, 0.7, zPB, 'liso', BLANCO);
  // stained plinths
  pano('frente', 0, g1a, 0, 0.25, 0.69, 'concreto', 0xa3a29c);
  pano('frente', g1b, g2a, 0, 0.25, 0.69, 'concreto', 0xa3a29c);
  pano('frente', g2b, W, 0, 0.25, 0.69, 'concreto', 0xa3a29c);

  // roller shutters
  const persiana = (a, b, y0, y1) => {
    pano('frente', a, b, y0, y1, zPB - 0.02, 'metal', GRIS2);
    const n = Math.round((y1 - y0) / 0.14), h = (y1 - y0) / n;
    for (let i = 0; i < n; i++)
      caja(a + 0.05, b - 0.05, y0 + i * h + 0.02, y0 + (i + 1) * h - 0.015, zPB - 0.06, zPB, 'metal', GRIS);
    caja(a, a + 0.06, 0, y1, zPB - 0.1, zPB, 'metal', 0x4d5053);
    caja(b - 0.06, b, 0, y1, zPB - 0.1, zPB, 'metal', 0x4d5053);
  };
  persiana(g1a, g1b, 0, 2.72);
  persiana(g2a, g2b, yAb, 2.72);
  caja(g2a, g2b, yAb - 0.04, yAb + 0.05, zPB - 0.08, zPB, 'metal', 0x9a9d9f);

  // signs above the shutters
  caja(g1a, g1b, 2.72, 3.17, 0.82, zPB, 'liso', ROTULO);
  caja(g2a, g2b, 2.72, 3.17, 0.82, zPB, 'liso', ROTULO);
  aviso('frente', g1a + 0.2, g1b - 0.1, 2.76, 3.13, 0.8, 'AV CR 68 # 67D - 76', {fondo: ROTULO, tinta: 0x1c1c1c});
  aviso('frente', g2a + 0.03, 6.35, 2.76, 3.13, 0.8, 'ZONA DE CARGA', {fondo: ROTULO, tinta: 0x1c1c1c});
  aviso('frente', 6.45, g2b - 0.03, 2.76, 3.13, 0.8, 'ZONA DE DESCARGA', {fondo: ROTULO, tinta: 0x1c1c1c});

  // ---------- Upper floor, overhanging the ground floor ----------
  caja(0, W, yPiso, yTecho, 0, D, 'liso', BLANCO);
  cuad([0, yPiso - 0.01, 0], [W, yPiso - 0.01, 0], [W, yPiso - 0.01, zPB], [0, yPiso - 0.01, zPB], 'liso', 0xb4b5b2);
  // party walls
  pano('izq', 0.02, D, yPiso, yTecho, -0.005 + 0.004, 'concreto', LATERAL);
  pano('der', 0.02, D, yPiso, yTecho, W, 'concreto', LATERAL);

  // parapet and roof
  caja(0, W, yTecho, yTop, 0, 0.2, 'liso', BLANCO);
  caja(0, 0.18, yTecho, yTop, 0.2, D, 'concreto', LATERAL);
  caja(W - 0.18, W, yTecho, yTop, 0.2, D, 'concreto', LATERAL);
  caja(0.18, W - 0.18, yTecho, yTop - 0.15, D - 0.18, D, 'concreto', LATERAL);
  techo(0.18, W - 0.18, 0.2, D - 0.18, yTecho + 0.02, 'concreto', 0x8f8f8a);
  // low roof sheets and skylights
  inclinado(0.18, W - 0.18, yTecho + 0.04, 5, yTecho + 0.4, 11.5, 'metal', 0x9da1a2);
  inclinado(0.18, W - 0.18, yTecho + 0.4, 11.5, yTecho + 0.04, 18, 'metal', 0x9da1a2);
  for (const x of [2, 5.6]) {
    inclinado(x, x + 1, yTecho + 0.08, 5.4, yTecho + 0.43, 11.3, 'vidrio', 0xaebcc0);
  }
  // small brick element behind the parapet
  caja(1.1, 2.0, yTecho, 9.2, 1.4, 2.4, 'ladrillo', 0x8d5247);

  // long dark window, slightly framed
  ventana('frente', 1.05, 7.65, 4.38, 6.48, 0, {vidrio: 0x2b3438, marco: 0x55585a, grosor: 0.07, saliente: 0.05, nx: 4, ny: 1});
  caja(0.98, 7.72, 4.28, 4.38, -0.08, 0, 'liso', 0xc3c4c0);

  // ---------- Black billboard ----------
  const zc = -0.14;
  caja(1.3, W, 6.85, 8.58, -0.12, 0, 'liso', NEGRO);
  caja(1.3, W, 6.8, 6.85, -0.13, 0, 'metal', 0x3b3d42);
  // logo: white arch and tail, traced from the photo
  const P = (q) => [(q[0] - 40) / 35, 8.55 - (q[1] - 480) / 36.5, zc];
  const tira = (a, b) => {
    for (let i = 0; i < a.length - 1; i++)
      cuad(P(a[i]), P(a[i + 1]), P(b[i + 1]), P(b[i]), 'liso', TINTA);
  };
  tira([[115, 484], [140, 481], [158, 483], [168, 490], [170, 505], [170, 535]],
       [[115, 485], [140, 488], [152, 493], [160, 501], [164, 512], [165, 535]]);
  tira([[163, 502], [145, 508], [128, 520], [116, 536]],
       [[164, 509], [148, 516], [135, 526], [121, 535]]);
  aviso('frente', 3.8, 5.05, 7.98, 8.52, zc, 'CM', {fondo: NEGRO, tinta: TINTA});
  aviso('frente', 3.8, 5.45, 7.58, 7.97, zc, 'CARPAS', {fondo: NEGRO, tinta: TINTA});
  aviso('frente', 3.8, 5.45, 7.17, 7.57, zc, 'MIAMI', {fondo: NEGRO, tinta: TINTA});
  aviso('frente', 6.75, 8.7, 7.1, 7.42, zc, 'MÁS QUE CARPAS', {fondo: NEGRO, tinta: TINTA});
  pano('frente', 5.6, 8.75, 7.04, 7.065, zc, 'liso', 0xc9c9c9);

  // floodlight on the parapet
  caja(3.42, 3.47, yTop - 0.05, 9.12, -0.3, 0.1, 'metal', 0x2a2b2d);
  caja(3.27, 3.62, 9.03, 9.2, -0.45, -0.28, 'metal', 0x1d1e20);
  // security cameras
  caja(0.22, 0.32, 3.55, 3.75, -0.14, 0, 'metal', 0xe6e6e6);
  caja(0.18, 0.36, 3.5, 3.6, -0.32, -0.1, 'metal', 0x3a3b3d);
  caja(8.2, 8.55, 8.68, 8.85, -0.3, 0, 'metal', 0xb9bab8);

  // ---------- Flagpole with hanging Colombian flag ----------
  const fx = 8.42, fz = 0.45;
  caja(fx - 0.03, fx + 0.03, yTecho, 13.2, fz - 0.03, fz + 0.03, 'metal', 0x8c8f91);
  caja(fx - 0.12, fx + 0.12, yTecho, yTecho + 0.25, fz - 0.12, fz + 0.12, 'concreto', 0x9b9b96);
  cuad([fx, 12.75, fz], [fx - 0.17, 11.4, fz - 0.06], [fx - 0.3, 10.1, fz - 0.1], [fx, 10.4, fz], 'liso', 0xc9a21f);
  cuad([fx, 12.5, fz], [fx + 0.1, 11.0, fz - 0.05], [fx + 0.06, 10.4, fz - 0.05], [fx, 10.3, fz], 'liso', 0xb08d1e);
  cuad([fx, 10.7, fz], [fx + 0.14, 10.75, fz - 0.04], [fx - 0.02, 9.9, fz - 0.06], [fx - 0.26, 10.12, fz - 0.09], 'liso', 0x2b3c78);
  cuad([fx, 10.3, fz], [fx + 0.04, 9.95, fz - 0.05], [fx - 0.08, 9.3, fz - 0.07], [fx - 0.24, 10.12, fz - 0.08], 'liso', 0xa52a35);

  // ---------- Back facade (inferred) ----------
  rejilla(0.7, 8.1, 4.5, 6.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: 0x3a464b, marco: 0x8b8e8f, saliente: 0, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0});
  ventana('fondo', 4.6, 7.4, 1.2, 2.4, D, {vidrio: 0x3a464b, marco: 0x8b8e8f, saliente: 0, nx: 3, ny: 1});
  pano('fondo', 1.2, 2.2, 0, 2.2, D, 'metal', 0x595d60);
}
