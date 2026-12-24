export const medidas = { ancho: 12.3, fondo: 33.8, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const M = 0x9c8f7a, MB = 0x91846f, MS = 0x7d7262, BL = 0xe4e4df, TEJA = 0x75604f, TEJA2 = 0x8a705b;
  const VID = 0x39414a, VOSC = 0x23282c, MARCO = 0xb9b7ae, PISO = 0x9b9a94, OSC = 0x3b352d;
  const SOF = 3.7, AL = 7.15;

  // ---------- Main volumes ----------
  // left body: recessed ground floor, projecting upper floor
  caja(0, 7.65, 0, SOF, 0.7, 14.7, 'concreto', MB);
  caja(0, 7.8, SOF, AL, 0, 14.7, 'concreto', M);
  cuad([0, SOF, 0], [7.8, SOF, 0], [7.8, SOF, 0.72], [0, SOF, 0.72], 'liso', MS);
  cuad([7.64, SOF, 0.7], [7.8, SOF, 0.7], [7.8, SOF, 5.1], [7.64, SOF, 5.1], 'liso', MS);

  // right body, set back
  caja(7.6, 10.25, 0, SOF, 5.1, 14.7, 'concreto', MB);
  caja(10.25, 12.2, 0, SOF, 6.9, 14.7, 'concreto', MB);
  caja(12.0, 12.2, 0, SOF, 4.5, 6.9, 'concreto', M);
  caja(7.8, 12.2, SOF, AL, 4.5, 14.7, 'concreto', M);
  cuad([7.8, SOF, 4.5], [12.2, SOF, 4.5], [12.2, SOF, 5.12], [7.8, SOF, 5.12], 'liso', MS);
  cuad([10.25, SOF, 5.1], [12.2, SOF, 5.1], [12.2, SOF, 6.92], [10.25, SOF, 6.92], 'liso', MS);

  // rear volumes, following the lot outline
  caja(0, 9.9, 0, 6.7, 14.7, 15.7, 'concreto', MB);
  caja(0, 10.7, 0, 6.7, 15.7, 17.5, 'concreto', MB);
  caja(0, 12.2, 0, 6.7, 17.5, 23.9, 'concreto', MB);
  caja(0, 5.0, 0, 3.7, 23.9, 33.7, 'concreto', MB);
  techo(0.15, 12.05, 17.65, 23.75, 6.72, 'concreto', 0x85817a);
  techo(0.15, 9.8, 14.75, 17.6, 6.72, 'concreto', 0x85817a);
  techo(0.15, 4.85, 24.0, 33.55, 3.72, 'concreto', 0x85817a);
  // rear parapets
  caja(0, 12.2, 6.7, 6.95, 23.75, 23.9, 'concreto', MS);
  caja(0, 0.15, 6.7, 6.95, 14.7, 23.75, 'concreto', MS);
  caja(12.05, 12.2, 6.7, 6.95, 17.5, 23.75, 'concreto', MS);
  caja(0, 5.0, 3.7, 3.95, 33.55, 33.7, 'concreto', MS);
  caja(0, 0.15, 3.7, 3.95, 23.9, 33.55, 'concreto', MS);
  caja(4.85, 5.0, 3.7, 3.95, 23.9, 33.55, 'concreto', MS);

  // ---------- Clay tile roofs with gable ends ----------
  function cubierta(x0, x1, z0, zr, z1, yr, colDer) {
    const ye = AL + 0.08;
    for (const x of [x0, x1]) {
      const c = x === x1 ? colDer : M;
      cuad([x, AL, z0], [x, AL, zr], [x, yr, zr], [x, ye, z0], 'concreto', c);
      cuad([x, AL, zr], [x, AL, z1], [x, ye, z1], [x, yr, zr], 'concreto', c);
    }
    pano('frente', x0, x1, AL, ye, z0, 'concreto', MS);
    pano('fondo', x0, x1, AL, ye, z1, 'concreto', MS);
    inclinado(x0, x1, ye, z0, yr, zr, 'ladrillo', TEJA);
    inclinado(x0, x1, yr, zr, ye, z1, 'ladrillo', TEJA);
    const n = Math.round((x1 - x0) / 0.26), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d + 0.04, b = a + d * 0.55;
      inclinado(a, b, ye + 0.03, z0, yr + 0.03, zr, 'liso', TEJA2);
      inclinado(a, b, yr + 0.03, zr, ye + 0.03, z1, 'liso', TEJA2);
      caja(a, b, AL, ye + 0.05, z0 - 0.14, z0 + 0.05, 'liso', TEJA2);
    }
    caja(x0, x1, AL - 0.03, AL + 0.04, z0 - 0.1, z0 + 0.02, 'liso', OSC);
    caja(x0, x1, yr - 0.05, yr + 0.08, zr - 0.12, zr + 0.12, 'liso', TEJA2);
    // tile edging along the right gable
    cuad([x1 - 0.14, ye + 0.06, z0], [x1, ye + 0.06, z0], [x1, yr + 0.06, zr], [x1 - 0.14, yr + 0.06, zr], 'liso', TEJA);
  }
  cubierta(0, 7.8, 0, 5.0, 14.7, 8.2, M);
  cubierta(7.8, 12.2, 4.5, 9.5, 14.7, 8.1, 0xc9c6bd);
  caja(8.4, 9.2, 7.6, 8.6, 8.8, 9.6, 'concreto', 0x6d675e);

  // ---------- Helpers ----------
  function franja(xs, y0, y1, z, vid, marco) {
    for (let i = 0; i < xs.length - 1; i++)
      ventana('frente', xs[i], xs[i + 1], y0, y1, z, {vidrio: vid, marco: marco, grosor: 0.045, saliente: 0.05});
    caja(xs[0] - 0.06, xs[xs.length - 1] + 0.06, y0 - 0.07, y0, z - 0.09, z + 0.02, 'concreto', MS);
  }
  function rejaH(a0, a1, y0, y1, n, z, col) {
    for (let i = 1; i < n; i++) {
      const y = y0 + (y1 - y0) * i / n;
      caja(a0, a1, y - 0.012, y + 0.012, z - 0.06, z, 'metal', col);
    }
  }
  function rejaV(a0, a1, y0, y1, n, z, w, col) {
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - w) * i / n;
      caja(x, x + w, y0, y1, z - 0.07, z, 'metal', col);
    }
  }

  // ---------- Left body: front ----------
  franja([1.1, 1.6, 3.15, 3.7], 4.95, 6.45, 0, VID, MARCO);
  franja([3.9, 4.4, 6.2, 6.8], 4.95, 6.45, 0, VID, MARCO);

  franja([4.2, 4.75, 6.75, 7.4], 2.05, 3.5, 0.7, VOSC, MARCO);
  rejaH(4.2, 7.4, 2.05, 3.5, 8, 0.7, 0x77736a);
  rejaV(4.8, 6.7, 2.05, 3.5, 5, 0.7, 0.02, 0x77736a);

  // semi-basement: white grille and barred windows below a white ledge
  caja(0.2, 7.65, 0.86, 1.02, 0.56, 0.72, 'liso', BL);
  pano('frente', 0.3, 4.6, 0.04, 0.86, 0.68, 'vidrio', 0x1f2325);
  rejaV(0.3, 4.6, 0, 0.87, 20, 0.69, 0.11, BL);
  caja(0.3, 4.6, 0.0, 0.09, 0.61, 0.7, 'liso', BL);
  caja(0.3, 4.6, 0.42, 0.5, 0.61, 0.7, 'liso', BL);
  ventana('frente', 5.0, 7.3, 0.25, 0.84, 0.7, {vidrio: 0x1f2325, marco: BL, grosor: 0.05, nx: 3});
  rejaV(5.05, 7.25, 0.25, 0.84, 14, 0.7, 0.025, BL);

  // ---------- Left body: exposed right side ----------
  caja(7.79, 7.9, 3.78, 6.75, 0.2, 0.32, 'liso', BL);
  caja(7.79, 7.9, 3.72, 3.83, 0.2, 4.5, 'liso', BL);
  caja(7.64, 7.76, 0, 3.75, 4.7, 4.82, 'liso', BL);
  caja(7.64, 7.9, 0, 0.62, 0.95, 1.75, 'metal', BL);
  caja(7.64, 7.9, 0, 0.62, 1.85, 2.65, 'metal', BL);
  for (const z of [1.0, 1.9]) {
    pano('der', z + 0.08, z + 0.42, 0.14, 0.48, 7.91, 'liso', 0x6d7072);
  }
  caja(7.64, 7.7, 2.0, 2.3, 0.74, 0.98, 'metal', 0x25282a);

  // ---------- Right body: front ----------
  franja([8.2, 8.55, 9.75, 10.15, 11.45, 11.9], 5.1, 6.7, 4.5, VID, MARCO);
  franja([7.95, 8.35, 9.75, 10.15], 2.1, 3.55, 5.1, VOSC, MARCO);
  rejaH(7.95, 10.15, 2.1, 3.55, 8, 5.1, 0x77736a);
  rejaV(8.4, 9.7, 2.1, 3.55, 4, 5.1, 0.02, 0x77736a);
  ventana('frente', 8.15, 9.6, 0.3, 0.88, 5.1, {vidrio: 0x1f2325, marco: MS, grosor: 0.05, nx: 2});
  rejaV(8.2, 9.55, 0.3, 0.88, 10, 5.1, 0.025, BL);

  // entrance stairs, kept inside the lot line
  for (let i = 0; i < 8; i++) {
    const h = 0.175 * (i + 1), z = 4.5 + i * 0.2;
    caja(10.25, 12.0, 0, h, z, 6.9, 'concreto', i % 2 ? PISO : 0x908f89);
    caja(10.25, 12.0, h - 0.035, h + 0.003, z - 0.02, z + 0.03, 'liso', 0xb8b6ae);
  }
  // stepped stair parapet
  caja(10.03, 10.25, 0, 0.95, 4.5, 4.82, 'concreto', MS);
  caja(10.03, 10.25, 0, 1.4, 4.82, 5.12, 'concreto', MS);
  caja(10.0, 10.27, 0.95, 1.01, 4.48, 4.82, 'concreto', M);
  caja(10.0, 10.27, 1.4, 1.46, 4.8, 5.12, 'concreto', M);

  // double door with security bars
  ventana('frente', 10.4, 11.15, 1.42, 3.5, 6.9, {vidrio: VOSC, marco: 0x75664e, grosor: 0.08});
  ventana('frente', 11.15, 11.9, 1.42, 3.5, 6.9, {vidrio: VOSC, marco: 0x75664e, grosor: 0.08});
  rejaV(10.48, 11.82, 1.45, 3.46, 11, 6.9, 0.025, 0x8a795c);
  caja(10.4, 11.9, 2.35, 2.45, 6.82, 6.9, 'metal', 0x75664e);

  // sign and wall lamp
  caja(10.45, 11.6, 3.8, 4.22, 4.45, 4.51, 'liso', 0xd9d9d3);
  aviso('frente', 10.47, 11.58, 3.82, 4.2, 4.44, 'C. Mistral', {fondo: 0xdcdcd6, tinta: 0x2a2a2a});
  caja(10.62, 10.7, 4.5, 4.9, 4.42, 4.51, 'metal', 0x6b6048);
  caja(10.5, 10.82, 4.62, 4.68, 4.36, 4.51, 'metal', 0x6b6048);
  caja(10.58, 10.74, 4.68, 4.88, 4.32, 4.45, 'liso', 0xd8cfb0);

  // ---------- Right side, mostly a pale party wall ----------
  pano('der', 4.5, 14.7, 0, AL, 12.215, 'concreto', 0xc9c6bd);
  ventana('der', 10.2, 12.0, 5.0, 6.4, 12.22, {vidrio: VID, marco: MARCO, nx: 3, saliente: 0.05});

  // ---------- Patio and rear (inferred) ----------
  ventana('der', 15.95, 17.2, 4.7, 6.0, 10.7, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 15.95, 17.2, 1.5, 2.9, 10.7, {vidrio: VID, marco: MARCO, nx: 2});
  rejilla(5.3, 12.0, 0.6, 6.5, 2, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.5, y1 - 0.3, 23.9, {vidrio: VID, marco: MARCO, nx: 3});
  }, {margenX: 0.5, margenY: 0.2});
  ventana('fondo', 1.0, 4.0, 4.6, 6.0, 23.9, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 0.8, 2.6, 1.2, 2.7, 33.7, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 3.2, 4.2, 0.05, 2.3, 33.7, {vidrio: VOSC, marco: 0x75664e, grosor: 0.09});
  for (let i = 0; i < 3; i++) {
    const z = 25.0 + i * 2.9;
    ventana('der', z, z + 1.7, 1.1, 2.6, 5.0, {vidrio: VID, marco: MARCO, nx: 2});
  }
}
