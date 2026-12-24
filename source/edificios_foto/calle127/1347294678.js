export const medidas = { ancho: 25.1, fondo: 42.8, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1d4c8f, AZUL2 = 0x1b3fa0, BLANCO = 0xe4e5e2, MURO = 0xd3d3ce;
  const VID = 0x56666b, VID2 = 0x414e53, MARCO = 0xd5d8d8, GRIS = 0x8f9496, TECHO = 0xa9adad;
  const X0 = 0.3, X1 = 25.03, G = 4.75, F = 4.25;
  const YF = 4.75, YT = 6.7;

  // ---------- Volumes ----------
  caja(X0, X1, 0, 5.9, G, 25.3, 'liso', MURO);            // showroom hall
  caja(6.8, X1, 0, 5.4, 25.3, 29.6, 'liso', MURO);        // link beside the patio
  caja(X0, X1, 0, 5.4, 29.6, 42.3, 'liso', MURO);         // rear workshop

  // Parapets of the hall
  caja(X0, X0 + 0.2, 5.9, YT, 4.95, 25.3, 'liso', MURO);
  caja(X1 - 0.2, X1, 5.9, YT, 4.95, 25.3, 'liso', BLANCO);
  caja(X0, X1, 5.9, YT, 25.1, 25.3, 'liso', MURO);

  // Low-pitched metal roofs
  inclinado(X0 + 0.2, X1 - 0.2, 5.92, 4.95, 6.5, 15, 'metal', TECHO);
  inclinado(X0 + 0.2, X1 - 0.2, 5.92, 25.1, 6.5, 15, 'metal', TECHO);
  for (let i = 0; i < 4; i++) {
    const x = 3.2 + i * 5.8;
    inclinado(x, x + 1.1, 6.05, 7, 6.44, 13.6, 'liso', 0xd9e0e0);
    inclinado(x, x + 1.1, 6.05, 23, 6.44, 16.4, 'liso', 0xd9e0e0);
  }
  techo(6.8, X1, 25.3, 29.6, 5.42, 'metal', 0x9b9f9f);
  inclinado(X0, X1, 5.42, 29.6, 5.95, 36, 'metal', TECHO);
  inclinado(X0, X1, 5.42, 42.3, 5.95, 36, 'metal', TECHO);
  for (const x of [X0, X1]) {
    cuad([x, 5.4, 29.6], [x, 5.4, 42.3], [x, 5.95, 36], [x, 5.95, 36], 'liso', MURO);
  }
  caja(17, 18.6, 5.4, 6.4, 26.4, 27.8, 'metal', 0xb9bdbc);
  caja(20, 21.4, 5.4, 6.3, 26.4, 27.8, 'metal', 0xb9bdbc);

  // ---------- Blue fascia ----------
  caja(X0 - 0.05, X1, YF, YT, F, 4.95, 'liso', AZUL);
  caja(X0 - 0.05, X1, YT, YT + 0.08, F, 4.98, 'metal', 0xc9d0d6);
  cuad([X0, YF, F], [X1, YF, F], [X1, YF, G], [X0, YF, G], 'liso', 0xc8cccc);
  // fascia return over the left side
  caja(X0 - 0.05, X0 + 0.1, YF, YT, 4.95, 13.2, 'liso', AZUL);
  caja(X0 - 0.05, X0 + 0.2, YT, YT + 0.08, 4.98, 13.2, 'metal', 0xc9d0d6);
  // white end wall on the right
  caja(24.8, X1, 0, YF, F, G, 'liso', BLANCO);

  // Diagonal light stripes at the right end of the fascia
  for (let i = 0; i < 5; i++) {
    const x = 20.6 + i * 0.85, h = 0.2 + i * 0.21;
    cuad([x, YF + 0.04, F - 0.02], [x + 0.13, YF + 0.04, F - 0.02],
         [24.98, YF + h + 0.1, F - 0.02], [24.98, YF + h, F - 0.02], 'liso', 0x9fb6d3);
  }

  // ---------- VARDÍ logo ----------
  const zl = F - 0.03;
  const trazo = (xa, ya, xb, yb, w) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([xa + nx, ya + ny, zl], [xb + nx, yb + ny, zl],
         [xb - nx, yb - ny, zl], [xa - nx, ya - ny, zl], 'liso', 0xffffff);
  };
  const linea = (pts, w) => {
    for (let i = 0; i < pts.length - 1; i++) {
      trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w);
    }
  };
  const b = 5.27, t = 6.22, w = 0.23;
  linea([[0.92, t], [1.42, b + 0.1], [1.68, b + 0.1], [2.18, t]], w);
  linea([[2.45, b], [2.95, t - 0.1], [3.21, t - 0.1], [3.71, b]], w);
  linea([[4.2, t - 0.1], [5.1, t - 0.1], [5.3, t - 0.25], [5.3, b + 0.47], [5.1, b + 0.33], [4.2, b + 0.33]], w);
  linea([[4.27, b + 0.33], [4.27, b]], w);
  linea([[4.85, b + 0.33], [5.32, b]], w);
  linea([[5.72, t - 0.1], [6.7, t - 0.1], [6.95, t - 0.33], [6.95, b + 0.33], [6.7, b + 0.1], [5.72, b + 0.1]], w);
  linea([[5.82, t - 0.1], [5.82, b + 0.1]], w);
  linea([[7.5, b], [7.5, t - 0.08]], w);
  linea([[7.47, t + 0.06], [7.8, t + 0.32]], 0.17);
  linea([[8.72, 5.12], [8.72, 6.38]], 0.06);
  aviso('frente', 9.1, 12.0, 5.78, 6.46, F - 0.03, 'Autos', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 9.1, 12.8, 5.02, 5.7, F - 0.03, 'Usados', {fondo: AZUL, tinta: 0xffffff});

  // ---------- Glazed front ----------
  const ejes = [0.35, 3.45, 6.2, 9.25, 11.25, 13.6, 16.5, 19.75, 23.0, 24.8];
  const YM = 2.4;
  for (let i = 0; i < ejes.length - 1; i++) {
    const a = ejes[i], c = ejes[i + 1];
    ventana('frente', a, c, YM, YF, G, {vidrio: i % 3 === 1 ? VID2 : VID, marco: MARCO, grosor: 0.06});
    if (i === 6 || i === 7) continue;
    if (i === 5) {
      ventana('frente', a, 15.2, 0.12, YM, G, {vidrio: VID2, marco: MARCO, grosor: 0.05});
      ventana('frente', 15.2, c, 0.05, YM, G, {vidrio: VID, marco: 0xf0f1f0, grosor: 0.12, saliente: 0.1});
    } else {
      ventana('frente', a, c, 0.12, YM, G, {vidrio: VID2, marco: MARCO, grosor: 0.06});
    }
  }
  ventana('frente', 16.5, 19.75, 0.12, YM, G, {vidrio: VID2, marco: MARCO, grosor: 0.06});
  ventana('frente', 19.75, 21.4, 0.05, YM, G, {vidrio: VID, marco: 0xf0f1f0, grosor: 0.12, saliente: 0.1});
  ventana('frente', 21.4, 23.0, 0.12, YM, G, {vidrio: VID2, marco: MARCO, grosor: 0.06});
  // slim posts, main column and plinth
  for (let i = 1; i < ejes.length - 1; i++) {
    if (i === 4) continue;
    caja(ejes[i] - 0.04, ejes[i] + 0.04, 0, YF, G - 0.12, G, 'metal', MARCO);
  }
  caja(11.13, 11.37, 0, YF, G - 0.28, G, 'metal', 0xf0f1ef);
  caja(X0, X0 + 0.14, 0, YF, G - 0.2, G, 'metal', 0xf0f1ef);
  caja(X0, 24.8, 0, 0.1, G - 0.1, G, 'concreto', 0x9a9a96);

  // Yellow lettering on the first pane
  const frases = ['RECIBIMOS', 'TU USADO', 'COMO PARTE', 'DE PAGO'];
  for (let i = 0; i < 4; i++) {
    aviso('frente', 0.85, 3.05, 4.05 - i * 0.38, 4.41 - i * 0.38, G - 0.03, frases[i], {fondo: 0x4d5a5a, tinta: 0xf2cf4a});
  }
  // White poster beside the column
  pano('frente', 9.4, 11.08, 0.75, 2.3, G - 0.08, 'liso', 0xe9ebe8);
  aviso('frente', 9.5, 11.0, 1.65, 2.0, G - 0.1, 'PRUEBA DE MANEJO', {fondo: 0xe9ebe8, tinta: 0x4a4f52});

  // ---------- Blue entrance portal ----------
  const P = 3.2;
  caja(2.2, 2.9, 0, 2.75, P, G, 'liso', AZUL2);
  caja(6.6, 7.5, 0, 2.75, P, G, 'liso', AZUL2);
  caja(2.9, 6.6, 2.15, 2.75, P, G, 'liso', AZUL2);
  cuad([2.9, 2.15, P], [6.6, 2.15, P], [6.6, 2.15, G], [2.9, 2.15, G], 'liso', 0xe8e9e8);
  aviso('frente', 3.5, 6.0, 2.27, 2.63, P - 0.02, 'BIENVENIDOS', {fondo: AZUL2, tinta: 0xffffff});
  ventana('frente', 3.0, 6.5, 0.05, 2.1, G - 0.08, {vidrio: VID, marco: 0xf0f1f0, grosor: 0.09, nx: 3});
  // QR poster on the right leg
  pano('frente', 6.74, 7.36, 1.0, 2.0, P - 0.02, 'liso', 0xf2f3f3);
  rejilla(6.82, 7.28, 1.22, 1.72, 5, 5, (a0, a1, y0, y1, i, j) => {
    if ((i * 3 + j * 2 + i * j) % 3 !== 1) pano('frente', a0, a1, y0, y1, P - 0.035, 'liso', 0x23314f);
  }, {margenX: 0.005, margenY: 0.005});

  // ---------- Left side ----------
  for (let i = 0; i < 3; i++) {
    const a = 4.9 + i * 2.75;
    ventana('izq', a, a + 2.7, YM, YF, X0, {vidrio: VID, marco: MARCO, grosor: 0.06});
    ventana('izq', a, a + 2.7, 0.12, YM, X0, {vidrio: VID2, marco: MARCO, grosor: 0.06});
  }
  for (let i = 0; i < 4; i++) {
    const a = 14 + i * 2.8;
    ventana('izq', a, a + 2.1, 3.3, 4.5, X0, {vidrio: VID2, marco: GRIS, nx: 2});
  }
  for (let i = 0; i < 4; i++) {
    const a = 30.4 + i * 3;
    ventana('izq', a, a + 2.1, 3.3, 4.4, X0, {vidrio: VID2, marco: GRIS, nx: 2});
  }
  // patio
  ventana('izq', 26, 29, 1.0, 2.4, 6.8, {vidrio: VID2, marco: GRIS, nx: 3});
  ventana('fondo', 1.5, 5.5, 1.0, 2.4, 25.3, {vidrio: VID2, marco: GRIS, nx: 3});

  // ---------- Back ----------
  for (let i = 0; i < 6; i++) {
    const a = 1.6 + i * 3.9;
    ventana('fondo', a, a + 2.4, 3.6, 4.7, 42.3, {vidrio: VID2, marco: GRIS, nx: 3});
  }
  pano('fondo', 10.5, 14.5, 0, 3.2, 42.33, 'metal', 0x9da2a3);
  for (let i = 1; i < 8; i++) {
    pano('fondo', 10.5, 14.5, i * 0.4, i * 0.4 + 0.04, 42.35, 'metal', 0x757b7d);
  }
  pano('fondo', 18, 19, 0, 2.1, 42.33, 'metal', 0x6f7678);
}
