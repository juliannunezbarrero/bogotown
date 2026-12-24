export const medidas = { ancho: 14.8, fondo: 28.0, alto: 16.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe3dfd0, LEDGE = 0xeeebdf, LINEA = 0x85786a, SOF = 0xc9c4b5;
  const MARCO = 0x4d4138, ALU = 0x8d8f8c, BEIGE = 0xd3c7a6;
  const VERDE = 0x33463f, CORT = 0x949a99, GRIS = 0x6f7776, OSC = 0x3e4546;
  const X0 = 0.2, XR = 14.7, ZB = 27.8, YS = 2.8, YT = 12.9;

  // horizontal slab with a visible underside
  function losa(x0, x1, y0, y1, z0, z1, col){
    caja(x0, x1, y0, y1, z0, z1, 'liso', col);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], 'liso', SOF);
  }

  // ---------- Volumes ----------
  // recessed ground floor
  caja(1.2, XR, 0, YS + 0.05, 1.2, 11.4, 'liso', CREMA);
  caja(1.2, 8.5, 0, YS + 0.05, 11.3, 15.3, 'liso', CREMA);
  caja(1.2, XR, 0, YS + 0.05, 15.2, ZB, 'liso', CREMA);
  // cantilevered upper floors
  losa(X0, XR, YS, YT, 0, 11.4, CREMA);
  losa(X0, 8.5, YS, YT, 11.3, 15.3, CREMA);
  losa(X0, XR, YS, YT, 15.2, ZB, CREMA);
  // party wall end reaching the ground at the right
  caja(14.42, XR, 0, YS + 0.05, 0.05, 1.25, 'liso', BEIGE);

  // ---------- Projecting ledges ----------
  function cornisa(y, h){
    losa(0, XR, y, y + h, -0.2, 0.05, LEDGE);
    losa(0, 0.25, y, y + h, 0.05, 28, LEDGE);
    losa(0.25, XR, y, y + h, ZB - 0.05, 28, LEDGE);
    // thin dark drip cap
    caja(0, XR, y + h, y + h + 0.05, -0.2, 0.04, 'liso', LINEA);
    caja(0, 0.24, y + h, y + h + 0.05, 0.04, 28, 'liso', LINEA);
  }

  const lados = [[0.7, 4.2], [4.9, 7.6], [8.6, 11.6], [12.4, 15.4], [16.4, 19.4], [20.2, 23.2], [24.2, 27.2]];
  const frente = [[0.35, 4.2, 2], [4.5, 7.1, 1], [7.4, 10.9, 2], [11.7, 14.35, 2]];
  const vidrios = [
    [GRIS, CORT, CORT, CORT],
    [VERDE, CORT, GRIS, GRIS],
    [GRIS, CORT, CORT, OSC]
  ];

  for (let k = 0; k < 3; k++) {
    const s = 4.35 + 2.85 * k, t = s + 1.45;
    cornisa(s - 0.3, 0.2);
    const marco = k === 2 ? 0x77706a : MARCO;

    // main facade
    for (let i = 0; i < frente.length; i++) {
      const f = frente[i];
      const n = (k === 0 && i === 0) ? 3 : f[2];
      ventana('frente', f[0], f[1], s, t, 0, {vidrio: vidrios[k][i], marco: marco, nx: n, ny: 1, grosor: 0.08});
    }
    // dark pier between the first two windows
    pano('frente', 4.2, 4.5, s, t, -0.02, 'liso', 0x9a9082);

    // left side street facade
    for (let i = 0; i < lados.length; i++) {
      const l = lados[i];
      const c = (i + k) % 3 === 0 ? GRIS : ((i + k) % 3 === 1 ? OSC : CORT);
      ventana('izq', l[0], l[1], s, t, X0, {vidrio: c, marco: marco, nx: 3, ny: 1, grosor: 0.08});
    }

    // back facade
    rejilla(0.6, 14.3, s, t, 4, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: i % 2 ? CORT : GRIS, marco: marco, nx: 2, ny: 1});
    }, {margenX: 0.35, margenY: 0});

    // light court on the right
    ventana('fondo', 9.3, 11.2, s, t, 11.4, {vidrio: GRIS, marco: marco, nx: 2});
    ventana('fondo', 12.0, 13.9, s, t, 11.4, {vidrio: CORT, marco: marco, nx: 2});
    ventana('frente', 9.3, 11.2, s, t, 15.2, {vidrio: CORT, marco: marco, nx: 2});
    ventana('frente', 12.0, 13.9, s, t, 15.2, {vidrio: GRIS, marco: marco, nx: 2});
    ventana('der', 12.2, 14.4, s, t, 8.5, {vidrio: GRIS, marco: marco, nx: 2});
  }

  // ---------- Top cornice and roof terrace ----------
  cornisa(12.72, 0.2);
  techo(X0, XR, 0, 11.4, YT + 0.02, 'concreto', 0x9b968c);
  techo(X0, 8.5, 11.4, 15.2, YT + 0.02, 'concreto', 0x9b968c);
  techo(X0, XR, 15.2, ZB, YT + 0.02, 'concreto', 0x9b968c);

  // glazed set-back top storey
  const P0 = 12.85, P1 = 14.5;
  caja(0.7, 14.45, P0, P1, 0.5, 11.1, 'liso', 0xbab7ad);
  caja(0.7, 8.2, P0, P1, 11.0, 20, 'liso', 0xbab7ad);
  losa(0.45, XR, P1, P1 + 0.14, 0.2, 11.3, 0x6d675f);
  losa(0.45, 8.4, P1, P1 + 0.14, 11.3, 20.2, 0x6d675f);
  techo(0.55, 14.6, 0.3, 11.2, P1 + 0.16, 'concreto', 0x8f8b83);
  techo(0.55, 8.3, 11.2, 20.1, P1 + 0.16, 'concreto', 0x8f8b83);
  rejilla(0.75, 13.7, 13.08, 14.46, 5, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.5, {vidrio: i % 2 ? 0x87918f : 0x758180, marco: 0x5f5d59, nx: 2, ny: 1, grosor: 0.06});
  });
  rejilla(0.55, 19.9, 13.08, 14.46, 7, 1, (a0, a1, y0, y1, i) => {
    ventana('izq', a0, a1, y0, y1, 0.7, {vidrio: i % 2 ? 0x758180 : 0x87918f, marco: 0x5f5d59, nx: 2, ny: 1, grosor: 0.06});
  });
  ventana('fondo', 9.2, 13.6, 13.2, 14.3, 11.1, {vidrio: GRIS, marco: ALU, nx: 3});
  ventana('fondo', 1.5, 7.4, 13.2, 14.3, 20, {vidrio: GRIS, marco: ALU, nx: 4});
  // raised party wall at the right end
  caja(14.4, XR, 12.8, 14.75, 0.05, 11.35, 'liso', BEIGE);
  // low parapet around the rear terrace
  caja(X0, 0.38, YT, 13.55, 20, ZB, 'liso', CREMA);
  caja(X0, XR, YT, 13.55, ZB - 0.18, ZB, 'liso', CREMA);
  caja(14.52, XR, YT, 13.55, 15.2, ZB, 'liso', CREMA);
  caja(8.4, XR, YT, 13.55, 15.2, 15.38, 'liso', CREMA);

  // roof equipment: chimneys, tank housing, antenna
  caja(10.3, 10.8, 14.6, 15.7, 2.6, 3.1, 'concreto', 0x77736c);
  caja(11.1, 11.6, 14.6, 15.5, 2.6, 3.1, 'concreto', 0x77736c);
  caja(10.22, 10.88, 15.7, 15.8, 2.52, 3.18, 'metal', 0x55534f);
  caja(11.02, 11.68, 15.5, 15.6, 2.52, 3.18, 'metal', 0x55534f);
  caja(4.5, 7.6, 14.6, 16.0, 11.5, 14.8, 'liso', 0xc9c5b8);
  caja(7.9, 7.96, 14.6, 16.8, 6, 6.06, 'metal', 0x6a6a6a);
  caja(7.4, 8.46, 16.45, 16.5, 6, 6.05, 'metal', 0x6a6a6a);
  caja(7.55, 8.31, 16.15, 16.2, 6, 6.05, 'metal', 0x6a6a6a);

  // ---------- Ground floor: shops on the main street ----------
  const G = 1.2;
  caja(1.2, XR, 0, 0.12, 1.08, 1.3, 'concreto', 0x8b857a);
  // columns
  const cols = [[1.2, 1.7], [4.6, 4.85], [8.05, 8.45], [11.55, 11.9]];
  for (let i = 0; i < cols.length; i++) {
    caja(cols[i][0], cols[i][1], 0, YS + 0.02, 1.0, 1.3, 'liso', i === 0 ? CREMA : 0xb9ad95);
  }
  const tiendas = [
    [1.75, 4.55, 0x5e6f76, 0x4a4d50],
    [4.9, 8.0, 0x4e4a45, 0x8d2f28],
    [8.5, 11.5, 0x596467, 0x5a4a3c]
  ];
  for (let i = 0; i < tiendas.length; i++) {
    const a = tiendas[i][0], b = tiendas[i][1], v = tiendas[i][2];
    const d = b - 0.95;
    ventana('frente', a, d, 0.25, 2.12, G, {vidrio: v, marco: 0xa5a7a5, nx: 3, ny: 4, grosor: 0.06});
    ventana('frente', d + 0.03, b, 0.12, 2.12, G, {vidrio: 0x2b2d2e, marco: 0x6b665f, nx: 1, ny: 1});
    caja(a, b, 2.16, 2.66, 1.06, 1.25, 'liso', tiendas[i][3]);
    pano('frente', a + 0.1, a + 1.25, 2.23, 2.59, 1.05, 'liso', i === 1 ? 0xe0d9c8 : 0xc8cbc8);
    pano('frente', a + 1.4, b - 0.1, 2.23, 2.59, 1.05, 'liso', i === 2 ? 0xb6a272 : 0x747c80);
  }
  // small coloured merchandise panels beside the third shop
  caja(11.6, 11.85, 0.5, 2.0, 0.93, 1.02, 'liso', 0xb58a35);
  // brown roller shutter
  caja(11.95, 14.4, 2.3, 2.7, 1.04, 1.25, 'liso', 0x4a332c);
  pano('frente', 11.95, 14.4, 0, 2.3, 1.17, 'metal', 0x5b3a33);
  for (let i = 0; i < 11; i++) {
    caja(12.0, 14.38, 0.12 + i * 0.2, 0.17 + i * 0.2, 1.13, 1.2, 'metal', 0x6e4a41);
  }

  // ---------- Ground floor: left side ----------
  caja(1.08, 1.25, 0, 0.35, 1.2, ZB, 'liso', 0x7d5345);
  const bajos = [[1.9, 3.7], [4.3, 6.1], [9.4, 11.8], [12.8, 15.2], [16.6, 19.0], [20.2, 22.6], [24.2, 26.6]];
  for (let i = 0; i < bajos.length; i++) {
    ventana('izq', bajos[i][0], bajos[i][1], 0.4, 2.45, G, {vidrio: i < 2 ? 0x4b4237 : 0x4d5553, marco: 0x5e4030, nx: 3, ny: 2, grosor: 0.09});
  }
  // residential entrance
  caja(1.0, 1.25, 0, 2.6, 6.75, 6.95, 'liso', 0x6a4635);
  caja(1.0, 1.25, 0, 2.6, 8.65, 8.85, 'liso', 0x6a4635);
  caja(1.0, 1.25, 2.4, 2.6, 6.75, 8.85, 'liso', 0x6a4635);
  ventana('izq', 6.97, 8.63, 0.36, 2.38, G, {vidrio: 0x35332f, marco: 0x5e4030, nx: 2, ny: 1, grosor: 0.09});
  caja(0.5, 1.2, 0, 0.17, 6.75, 8.85, 'ladrillo', 0x9a5a48);
  caja(0.8, 1.2, 0.17, 0.34, 6.75, 8.85, 'ladrillo', 0x9a5a48);

  // ---------- Ground floor: back and light court ----------
  rejilla(2, 14, 0.9, 2.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: GRIS, marco: MARCO, nx: 2});
  }, {margenX: 0.5, margenY: 0});
  ventana('der', 12.4, 14.2, 0.3, 2.3, 8.5, {vidrio: GRIS, marco: MARCO, nx: 2});
}
