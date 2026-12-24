export const medidas = { ancho: 12.1, fondo: 6.6, alto: 12.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x8f8267, MURO2 = 0x857859, BANDA = 0x7c6f54, LOSA = 0x6f6652;
  const MARCO = 0xb9b5a4, VID = 0x66747a, VIDOSC = 0x3b4344, CORT = 0xa9afac;
  const VERDE = 0x8b8c62, VERDEOSC = 0x5f6848, GRIS = 0x8d9190, TEJA = 0x8b8983;
  const X0 = 0.1, X1 = 12.0;

  // ---------- main volumes (rear light well between the two wings) ----------
  const cuerpo = (y0, y1, zf, mat, col) => {
    caja(X0, 3.85, y0, y1, zf, 6.45, mat, col);
    caja(3.85, 6.05, y0, y1, zf, 4.45, mat, col);
    caja(6.05, X1, y0, y1, zf, 6.5, mat, col);
  };
  cuerpo(0, 2.9, 0.35, 'concreto', MURO2);
  cuerpo(2.9, 8.4, 0.25, 'concreto', MURO);
  cuerpo(8.4, 11.05, -0.45, 'concreto', MURO);

  // ---------- floors 2 and 3: front skin with recessed windows ----------
  const piso = (yb, yt, s, h, vanos) => {
    caja(X0, X1, yb, s, 0, 0.25, 'concreto', MURO);
    caja(X0, X1, h, yt, 0, 0.25, 'concreto', MURO);
    let x = X0;
    for (const v of vanos) {
      caja(x, v[0], s, h, 0, 0.25, 'concreto', MURO);
      x = v[1];
    }
    caja(x, X1, s, h, 0, 0.25, 'concreto', MURO);
    for (const v of vanos) {
      ventana('frente', v[0], v[1], s, h, 0.24, {vidrio: v[3], marco: MARCO, nx: v[2], ny: 1, grosor: 0.06});
      caja(v[0] - 0.06, v[1] + 0.06, s - 0.09, s, -0.07, 0.2, 'concreto', BANDA);
    }
  };
  piso(2.9, 5.7, 3.75, 5.4, [
    [1.15, 3.05, 3, VID], [3.8, 5.15, 2, VID], [5.3, 8.4, 4, VIDOSC], [9.4, 11.1, 3, VIDOSC]
  ]);
  piso(5.7, 8.4, 6.55, 8.0, [
    [0.95, 2.95, 3, VID], [3.8, 4.85, 2, VIDOSC], [5.45, 8.0, 4, VID], [9.1, 10.75, 3, VID]
  ]);

  // curtains visible behind the panes
  pano('frente', 1.25, 1.72, 3.85, 5.3, 0.215, 'liso', CORT);
  pano('frente', 2.5, 2.95, 3.85, 5.3, 0.215, 'liso', CORT);
  pano('frente', 1.05, 1.55, 6.65, 7.9, 0.215, 'liso', CORT);
  pano('frente', 5.55, 6.05, 6.65, 7.9, 0.215, 'liso', CORT);
  pano('frente', 9.2, 9.6, 6.65, 7.9, 0.215, 'liso', CORT);
  // blue cloth hanging from the second-floor window
  caja(3.75, 4.12, 4.15, 5.3, -0.05, 0.02, 'liso', 0x59718a);
  // security bars on the large second-floor window
  for (let i = 1; i < 12; i++) {
    const x = 5.3 + i * 3.1 / 12;
    caja(x - 0.012, x + 0.012, 3.75, 5.4, 0.06, 0.085, 'metal', 0x5b5143);
  }

  // slab lines and small projecting beam ends
  caja(X0, X1, 2.78, 3.0, -0.14, 0.36, 'concreto', LOSA);
  caja(X0, X1, 5.68, 5.82, -0.08, 0.02, 'concreto', BANDA);
  for (let i = 0; i < 6; i++) {
    const x = 1.0 + i * 2.0;
    caja(x, x + 0.45, 5.98, 6.05, -0.16, 0.02, 'concreto', LOSA);
  }
  // drainpipe
  caja(5.18, 5.26, 2.9, 8.4, -0.07, 0.02, 'metal', 0x77705d);

  // ---------- ground floor ----------
  const puerta = (a, b, n) => {
    caja(a, b, 0, 2.5, 0.29, 0.37, 'metal', VERDE);
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const p = a + i * w;
      ventana('frente', p + 0.08, p + w - 0.08, 1.25, 2.35, 0.29,
        {vidrio: VIDOSC, marco: VERDEOSC, nx: 2, ny: 2, grosor: 0.05, saliente: 0.04});
      pano('frente', p + 0.1, p + w - 0.1, 0.15, 1.1, 0.28, 'metal', 0x9a9a70);
    }
  };
  puerta(0.7, 3.2, 3);
  puerta(6.1, 7.0, 1);
  puerta(8.7, 11.4, 3);
  ventana('frente', 3.8, 4.6, 1.0, 2.4, 0.35, {vidrio: VIDOSC, marco: VERDE, nx: 2, ny: 2});
  ventana('frente', 4.95, 5.75, 1.0, 2.4, 0.35, {vidrio: VIDOSC, marco: VERDE, nx: 2, ny: 2});
  ventana('frente', 7.3, 8.3, 1.0, 2.4, 0.35, {vidrio: VIDOSC, marco: VERDE, nx: 2, ny: 2});
  caja(X0, X1, 0, 0.14, 0.24, 0.36, 'concreto', LOSA);

  // ---------- fourth floor: projecting parapet and glazed gallery ----------
  caja(0.02, 12.08, 8.35, 9.5, -0.62, 0.3, 'concreto', MURO);
  caja(0.0, 12.1, 9.46, 9.56, -0.67, 0.3, 'concreto', BANDA);
  caja(0.02, 12.08, 8.3, 8.4, -0.65, 0.05, 'concreto', LOSA);
  const G0 = 9.58, G1 = 10.95, PG = -0.45;
  ventana('frente', 0.12, 2.6, G0, G1, PG, {vidrio: 0x7d8887, marco: GRIS, nx: 4, ny: 1, grosor: 0.05});
  ventana('frente', 2.65, 3.3, G0, G1, PG, {vidrio: 0x23282a, marco: GRIS, nx: 2, ny: 1, grosor: 0.05});
  rejilla(3.35, 4.55, G0, G1, 2, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, PG, {vidrio: 0x838b88, marco: GRIS, nx: 1, ny: 2, grosor: 0.05});
  }, {margenX: 0.02, margenY: 0});
  caja(4.62, 4.88, 9.5, 11.05, -0.55, -0.4, 'concreto', 0xa39a83);
  caja(5.08, 5.4, 9.5, 11.05, -0.55, -0.4, 'concreto', 0x9a9079);
  ventana('frente', 5.5, 6.4, G0, G1, PG, {vidrio: 0x2a2d2b, marco: 0x5b5244, nx: 2, ny: 1, grosor: 0.05});
  for (let i = 1; i < 8; i++) {
    const x = 5.5 + i * 0.9 / 8;
    caja(x - 0.012, x + 0.012, 9.5, 11.0, -0.56, -0.535, 'metal', 0x4c443a);
  }
  caja(5.5, 6.4, 10.2, 10.23, -0.56, -0.44, 'metal', 0x4c443a);
  rejilla(6.45, 11.95, G0, G1, 5, 1, (a, b, c, d, i) => {
    ventana('frente', a, b, c, d, PG, {vidrio: i % 2 ? 0x6f7a78 : 0x59635f, marco: 0xaaa28d, nx: 2, ny: 1, grosor: 0.06});
  }, {margenX: 0.04, margenY: 0});

  // ---------- left side: mostly blank party wall ----------
  pano('izq', 0.4, 6.4, 0, 5.6, 0.085, 'liso', 0x8b919b);
  ventana('izq', -0.35, 2.3, G0, G1, X0, {vidrio: VIDOSC, marco: GRIS, nx: 4, ny: 1, grosor: 0.05, saliente: 0.05});

  // ---------- right side ----------
  ventana('der', -0.35, 2.9, G0, G1, X1, {vidrio: VID, marco: 0xaaa28d, nx: 4, ny: 1, grosor: 0.05, saliente: 0.05});
  ventana('der', 3.5, 5.7, G0, G1, X1, {vidrio: VID, marco: 0xaaa28d, nx: 3, ny: 1, grosor: 0.05, saliente: 0.05});
  for (const y of [3.95, 6.75]) {
    ventana('der', 1.4, 2.6, y, y + 1.25, X1, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1, saliente: 0.05});
    ventana('der', 4.2, 5.4, y, y + 1.25, X1, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1, saliente: 0.05});
  }
  for (const y of [2.8, 5.65]) caja(11.95, 12.05, y, y + 0.16, 0.3, 6.45, 'concreto', BANDA);

  // ---------- back and light well ----------
  for (const y of [0.95, 3.85, 6.65, 9.45]) {
    ventana('fondo', 1.2, 2.8, y, y + 1.3, 6.45, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 4.4, 5.5, y, y + 1.3, 4.45, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 7.0, 8.7, y, y + 1.3, 6.5, {vidrio: VIDOSC, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', 9.8, 11.2, y, y + 1.3, 6.5, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1});
  }

  // ---------- thin roof with front eave ----------
  const losa = (y0, y1, zf, mat, col) => {
    caja(0, 3.88, y0, y1, zf, 6.5, mat, col);
    caja(3.88, 6.02, y0, y1, zf, 4.48, mat, col);
    caja(6.02, 12.1, y0, y1, zf, 6.58, mat, col);
  };
  losa(11.03, 11.2, -0.85, 'metal', TEJA);
  caja(0, 12.1, 11.0, 11.24, -0.92, -0.82, 'metal', 0xb5b2a8);
  caja(0.1, 12.0, 10.95, 11.04, -0.6, -0.4, 'liso', 0x5d5546);
  // corrugated sheet ribs
  for (let i = 0; i < 24; i++) {
    const x = 0.25 + i * 0.5;
    const zb = x < 3.75 ? 6.45 : (x < 6.05 ? 4.4 : 6.5);
    caja(x, x + 0.07, 11.19, 11.24, -0.82, zb, 'metal', 0x7b7973);
  }

  // satellite dish at the front edge of the roof
  caja(5.38, 5.44, 11.15, 11.85, -0.6, -0.54, 'metal', 0x3f4042);
  cuad([5.0, 11.95, -0.62], [5.35, 11.6, -0.72], [5.8, 11.8, -0.56], [5.4, 12.15, -0.46], 'metal', 0x55585a);
  cuad([5.41, 11.7, -0.58], [5.41, 11.76, -0.58], [6.0, 12.25, -0.75], [6.0, 12.18, -0.75], 'metal', 0x3f4042);
  caja(5.95, 6.06, 12.15, 12.28, -0.8, -0.7, 'metal', 0x3f4042);
}
