export const medidas = { ancho: 12.1, fondo: 21.1, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.1;
  const BLANCO = 0xd6d4cd, CLARO = 0xe4e2dc, LATERAL = 0xbdb9b0, MARCO = 0xe2e1db;
  const NEGRO = 0x1d1c1e, OSCURO = 0x2a2828, MADERA = 0x9b7548, MADERA2 = 0x6f4f2e;
  const Z = 0.2, ZB = 0.45; // facade skin / recessed glass plane

  // ---------- MASSING ----------
  caja(0, W, 2.8, 11.6, ZB, 9.8, 'concreto', LATERAL);
  caja(0, W, 0, 2.8, 1.5, 9.8, 'concreto', LATERAL);
  caja(0, 7.4, 0, 11.6, 9.8, 15.1, 'concreto', LATERAL);
  caja(0, 12.0, 0, 11.6, 15.1, 20.9, 'concreto', LATERAL);
  techo(0, W, ZB, 9.8, 11.62, 'concreto', 0x8f8c86);
  techo(0, 7.4, 9.8, 15.1, 11.62, 'concreto', 0x8f8c86);
  techo(0, 12.0, 15.1, 20.9, 11.62, 'concreto', 0x8f8c86);
  // parapets
  caja(0, 0.15, 11.6, 11.95, ZB, 20.9, 'concreto', LATERAL);
  caja(W - 0.15, W, 11.6, 11.95, ZB, 9.8, 'concreto', LATERAL);
  caja(7.4, W, 11.6, 11.95, 9.65, 9.8, 'concreto', LATERAL);
  caja(7.25, 7.4, 11.6, 11.95, 9.8, 15.1, 'concreto', LATERAL);
  caja(7.4, 12.0, 11.6, 11.95, 15.1, 15.25, 'concreto', LATERAL);
  caja(11.85, 12.0, 11.6, 11.95, 15.1, 20.9, 'concreto', LATERAL);
  caja(0, 12.0, 11.6, 11.95, 20.75, 20.9, 'concreto', LATERAL);

  // ---------- FRONT SKIN ----------
  const bays = [[0.4, 2.8], [3.45, 5.95], [6.5, 8.95], [9.4, 11.7]];
  const rows = [[3.8, 5.4], [6.45, 7.95], [9.1, 10.55]];
  const bands = [[2.8, 3.8], [5.4, 6.45], [7.95, 9.1], [10.55, 11.95]];
  bands.forEach(b => caja(0, W, b[0], b[1], Z, ZB, 'concreto', BLANCO));
  const piers = [[0, 0.4], [2.8, 3.45], [5.95, 6.5], [8.95, 9.4], [11.7, W]];
  rows.forEach(r => piers.forEach(p => caja(p[0], p[1], r[0], r[1], Z, ZB, 'concreto', BLANCO)));

  const vidrios = [
    [0x74756f, 0x6d6e69, 0x656762, 0x62645f],
    [0x8d9997, 0x7c8789, 0x4c6278, 0x748084],
    [0x596267, 0x5a6064, 0x525b62, 0x5d666b]
  ];
  rows.forEach((r, j) => bays.forEach((b, i) => {
    const a0 = b[0], a1 = b[1], y0 = r[0], y1 = r[1], v = vidrios[j][i];
    // projecting surround
    caja(a0 - 0.1, a1 + 0.1, y0 - 0.1, y0, 0.0, ZB, 'liso', CLARO);
    caja(a0 - 0.08, a1 + 0.08, y1, y1 + 0.08, 0.05, ZB, 'liso', CLARO);
    caja(a0 - 0.08, a0, y0, y1, 0.05, ZB, 'liso', CLARO);
    caja(a1, a1 + 0.08, y0, y1, 0.05, ZB, 'liso', CLARO);
    // narrow side lights and wide central pane
    const s = 0.42;
    ventana('frente', a0, a0 + s, y0, y1, ZB, {vidrio: v, marco: MARCO, grosor: 0.05});
    ventana('frente', a0 + s, a1 - s, y0, y1, ZB, {vidrio: v, marco: MARCO, grosor: 0.06});
    ventana('frente', a1 - s, a1, y0, y1, ZB, {vidrio: v, marco: MARCO, grosor: 0.05});
    if (j === 1) { // white security bars on the side lights
      [a0, a1 - s].forEach(q => {
        for (let k = 1; k <= 3; k++) {
          const x = q + k * s / 4;
          caja(x - 0.009, x + 0.009, y0, y1, ZB - 0.04, ZB, 'metal', 0xd8d8d4);
        }
        caja(q, q + s, y0 + 0.72, y0 + 0.75, ZB - 0.04, ZB, 'metal', 0xd8d8d4);
      });
    }
    if (j === 0 || (j === 1 && i === 0)) { // curtain folds
      const n = 11, c0 = a0 + s + 0.1, c1 = a1 - s - 0.1;
      for (let k = 0; k <= n; k++) {
        const x = c0 + (c1 - c0) * k / n;
        caja(x - 0.012, x + 0.012, y0 + 0.06, y1 - 0.06, ZB - 0.025, ZB, 'liso', j ? 0xb4bfba : 0x96958a);
      }
    }
  }));
  aviso('frente', 10.05, 10.75, 9.6, 10.05, ZB - 0.07, 'SE ARRIENDA', {fondo: 0xf0eeea, tinta: 0xc8323a});
  caja(8.6, 9.75, 8.2, 8.8, Z - 0.03, Z, 'liso', 0xd9d9d5);
  aviso('frente', 8.6, 9.75, 8.2, 8.8, Z - 0.04, 'ARRIENDO', {fondo: 0xd9d9d5, tinta: 0xb98a72});

  // ribbed top band and ribbed canopy fascia
  caja(0, W, 11.6, 11.95, 0.05, Z, 'liso', CLARO);
  caja(0, W, 11.95, 12.0, 0.0, ZB, 'metal', 0xc9c9c5);
  caja(0, W, 2.8, 3.25, -0.3, Z, 'liso', CLARO);
  caja(0, W, 3.25, 3.29, -0.33, Z, 'liso', 0xc9c6be);
  for (let k = 0; k <= 60; k++) {
    const x = 0.03 + k * (W - 0.06) / 60;
    caja(x - 0.015, x + 0.015, 2.82, 3.25, -0.325, -0.3, 'liso', 0xc2c0b9);
    caja(x - 0.015, x + 0.015, 11.62, 11.95, 0.03, 0.05, 'liso', 0xbdbbb5);
  }
  // downpipe at the right end
  caja(11.98, 12.06, 3.29, 11.6, 0.12, Z, 'metal', 0xb5b2aa);

  // ---------- GROUND FLOOR ----------
  caja(0, W, 0, 0.1, Z, 1.5, 'concreto', 0x9a968e);
  // black tiled piers
  [[0, 0.5], [2.7, 3.5], [6.1, 6.45], [8.8, 9.0]].forEach(p =>
    caja(p[0], p[1], 0, 2.8, Z, 1.5, 'liso', NEGRO));
  caja(12.0, W, 0, 2.8, Z, 1.5, 'liso', BLANCO);

  // shop 1: dark entrance with display cases
  pano('frente', 0.5, 2.7, 0.1, 2.8, 1.48, 'liso', OSCURO);
  caja(0.5, 0.95, 0.1, 2.45, 0.6, 1.5, 'liso', 0x35383c);
  ventana('frente', 0.5, 0.95, 0.15, 2.4, 0.6, {vidrio: 0x46525a, marco: 0x222222, ny: 4});
  ventana('frente', 0.95, 1.95, 0.1, 2.4, 1.48, {vidrio: 0x24282b, marco: 0x4a4a4a});
  caja(1.95, 2.7, 0.1, 1.5, 0.9, 1.5, 'liso', 0xb9bcbb);
  ventana('frente', 1.95, 2.7, 0.15, 1.45, 0.9, {vidrio: 0x8b9a9d, marco: 0xc8c8c4, ny: 4});
  caja(0.5, 2.7, 2.5, 2.8, 0.1, 0.35, 'liso', 0xcfc9b4);
  aviso('frente', 0.5, 2.7, 2.52, 2.78, 0.08, 'COPIAS  IMPRESIONES  PCS', {fondo: 0xd6cfae, tinta: 0x3a3a55});
  // signs on the left pier
  caja(0.08, 0.36, 0.7, 2.4, 0.14, Z, 'liso', 0xc3272d);
  aviso('frente', 0.08, 0.36, 0.7, 2.4, 0.12, 'I\nM\nP\nR\nE\nS', {fondo: 0xc3272d, tinta: 0xffffff});
  // vertical signs on the central pier
  aviso('frente', 2.74, 2.98, 0.35, 2.72, Z - 0.02, 'S\nE\nR\nV\nI\nC\nI\nO', {fondo: 0x1a1a1a, tinta: 0xf0c52a});
  caja(3.0, 3.25, 0.6, 2.3, 0.13, Z, 'liso', 0xc02a34);
  aviso('frente', 3.0, 3.25, 0.6, 2.3, 0.11, 'F\nO\nT\nO\nC\nO\nP\nI\nA\nS', {fondo: 0xc02a34, tinta: 0xf3dede});
  caja(3.27, 3.48, 0.95, 2.4, 0.13, Z, 'liso', 0xe2562a);
  aviso('frente', 3.27, 3.48, 0.95, 2.4, 0.11, 'P\nC\nS', {fondo: 0xe2562a, tinta: 0xffffff});

  // shop 2: computers and printers
  pano('frente', 3.5, 6.1, 0.1, 2.8, 1.48, 'liso', OSCURO);
  ventana('frente', 3.8, 5.3, 1.3, 2.3, 1.48, {vidrio: 0x2b3033, marco: 0x55585a, nx: 2});
  caja(3.5, 3.8, 0.1, 2.2, 0.45, 1.5, 'liso', 0x9ba3a5);
  ventana('frente', 3.5, 3.8, 0.12, 2.18, 0.45, {vidrio: 0x74868c, marco: 0xc4c6c6, ny: 5});
  caja(4.2, 5.3, 0.1, 1.3, 1.1, 1.5, 'liso', 0xc9cccb);
  ventana('frente', 4.2, 5.3, 0.15, 1.27, 1.1, {vidrio: 0x9aa5a8, marco: 0xdadad6, nx: 4, ny: 4});
  caja(5.3, 6.1, 0.1, 2.25, 0.45, 1.5, 'liso', 0xa9b3b5);
  ventana('frente', 5.3, 6.1, 0.12, 2.22, 0.45, {vidrio: 0x7d9299, marco: 0xd2d4d2, nx: 2, ny: 5});
  caja(3.5, 6.1, 2.48, 2.8, 0.05, 0.35, 'liso', 0xe0662c);
  aviso('frente', 3.5, 6.1, 2.48, 2.8, 0.03, 'VENTA Y REPARACION DE\nCOMPUTADORES Y PORTATILES IMPRESORAS', {fondo: 0xe0662c, tinta: 0x2a1a18});
  caja(3.5, 4.55, 2.25, 2.48, 0.1, 0.35, 'liso', 0x2f3f94);
  aviso('frente', 3.5, 4.55, 2.25, 2.48, 0.08, 'RECARGA TONER', {fondo: 0x2f3f94, tinta: 0xffffff});
  caja(5.25, 6.1, 2.25, 2.48, 0.1, 0.35, 'liso', 0x27479f);
  aviso('frente', 5.25, 6.1, 2.25, 2.48, 0.08, 'EPSON', {fondo: 0x27479f, tinta: 0xffffff});

  // shop 3: Jawan / Lenovo
  pano('frente', 6.45, 8.8, 0.1, 2.8, 1.48, 'liso', 0x3a3a3b);
  ventana('frente', 6.6, 8.5, 1.35, 2.35, 1.48, {vidrio: 0x2d3336, marco: 0x77797a, nx: 3});
  caja(6.45, 6.55, 0.1, 2.4, 0.3, 1.5, 'liso', 0xc9c9c6);
  caja(8.6, 8.8, 0.1, 2.4, 0.3, 1.5, 'liso', 0xc9c9c6);
  caja(6.7, 8.3, 0.1, 1.25, 1.0, 1.5, 'liso', 0x4e6b45);
  aviso('frente', 6.7, 8.3, 0.15, 1.2, 0.98, 'JAWAN', {fondo: 0x55794a, tinta: 0xd8412c});
  caja(8.3, 8.6, 0.1, 1.25, 1.0, 1.5, 'liso', 0x8a6038);
  caja(6.4, 8.85, 2.4, 2.8, 0.03, 0.35, 'liso', 0xc4232c);
  aviso('frente', 6.4, 7.45, 2.55, 2.8, 0.01, 'JAWAN', {fondo: 0x2a1c1c, tinta: 0xf05a32});
  aviso('frente', 7.45, 8.85, 2.55, 2.8, 0.01, 'Lenovo.', {fondo: 0xd3222d, tinta: 0xffffff});
  aviso('frente', 6.4, 8.85, 2.4, 2.55, 0.01, 'SERVICIO TECNICO  TOSHIBA  ASUS  ACER', {fondo: 0x151515, tinta: 0xf2f2f2});

  // timber garage doors
  caja(9.0, 12.0, 0.03, 2.8, 0.38, 1.5, 'liso', MADERA);
  caja(9.0, 12.0, 2.42, 2.5, 0.32, 0.38, 'liso', MADERA2);
  [9.0, 9.85, 10.55, 11.93].forEach(x =>
    caja(x, x + 0.07, 0.05, 2.8, 0.32, 0.38, 'liso', MADERA2));
  for (let k = 1; k < 13; k++) {
    const y = k * 0.185;
    caja(9.07, 11.93, y, y + 0.014, 0.365, 0.38, 'liso', 0x7f5c36);
  }
  caja(9.73, 9.78, 1.1, 1.25, 0.3, 0.38, 'metal', 0x3a3530);
  caja(10.75, 11.0, 2.52, 2.77, 0.33, 0.38, 'liso', 0xeeeeea);
  aviso('frente', 10.75, 11.0, 2.52, 2.77, 0.31, 'P', {fondo: 0xf0efeb, tinta: 0x222222});

  // small signs on the canopy fascia
  caja(8.55, 9.15, 2.88, 3.28, -0.42, -0.3, 'liso', 0x2468a8);
  aviso('frente', 8.55, 9.15, 2.88, 3.28, -0.44, 'Lenovo\nSERVICIO TECNICO', {fondo: 0x2468a8, tinta: 0xffffff});
  aviso('frente', 4.6, 4.92, 3.0, 3.18, -0.34, '14-39', {fondo: 0xe9e6df, tinta: 0x7c3b34});
  aviso('frente', 7.75, 8.08, 2.86, 3.02, -0.34, '14-41', {fondo: 0xe8d9c6, tinta: 0xb03a28});
  caja(10.2, 10.65, 2.98, 3.2, -0.34, -0.3, 'liso', 0x23261f);
  aviso('frente', 10.2, 10.65, 2.98, 3.2, -0.36, '14-45', {fondo: 0x23261f, tinta: 0xc9b46a});
  // electric meter box on the left
  caja(0.1, 0.25, 4.1, 4.4, 0.08, Z, 'metal', 0x55534e);

  // ---------- GLAZED ROOFTOP STOREY ----------
  const px0 = 0.2, px1 = 10.9, pz0 = 0.5, pz1 = 7.0, pr = 3.8;
  caja(px0, px1, 11.6, 13.4, pz0, pz1, 'liso', 0x77787a);
  rejilla(px0, px1, 11.98, 13.38, 7, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, pz0, {vidrio: 0x45494c, marco: 0x6c6e6f, grosor: 0.04, saliente: 0.04});
  }, {margenX: 0, margenY: 0});
  [['izq', px0], ['der', px1]].forEach(c => {
    for (let k = 0; k < 4; k++) {
      const a = pz0 + 0.1 + k * 1.58;
      ventana(c[0], a, a + 1.55, 12.0, 13.35, c[1], {vidrio: 0x4d5255, marco: 0x77797a, grosor: 0.04, saliente: 0.04});
    }
  });
  ventana('fondo', 1.2, 4.2, 12.4, 13.3, pz1, {vidrio: 0x565d61, marco: 0xb0b0ac, nx: 3});
  caja(6.0, 6.9, 11.62, 13.3, pz1, pz1 + 0.05, 'metal', 0x6b6d6e);
  // metal roof with light eaves
  caja(0.05, 11.0, 13.4, 13.52, 0.2, 7.2, 'metal', 0xc4c8ca);
  inclinado(0.05, 11.0, 13.52, 0.2, 14.05, pr, 'metal', 0xb3b8bb);
  inclinado(0.05, 11.0, 14.05, pr, 13.52, 7.2, 'metal', 0xa5aaad);
  [0.05, 11.0].forEach(x =>
    cuad([x, 13.52, 0.2], [x, 14.05, pr], [x, 13.52, 7.2], [x, 13.52, pr], 'metal', 0x9b9fa1));
  // open terrace frame at the right end
  baranda('frente', 10.9, 12.0, 11.98, 0.3, {alto: 0.75, color: 0x8c8e8e, cada: 0.25});
  baranda('der', 0.5, 7.0, 11.95, 12.02, {alto: 0.75, color: 0x8c8e8e, cada: 0.4});
  caja(11.35, 11.4, 11.6, 13.0, 0.5, 0.55, 'metal', 0x96999a);
  caja(10.9, 11.4, 12.95, 13.0, 0.5, 0.55, 'metal', 0x96999a);
  cuad([10.9, 13.4, 0.52], [11.4, 13.0, 0.52], [11.4, 13.0, 3.0], [10.9, 13.4, 3.0], 'vidrio', 0x8d999d);
  caja(11.35, 11.4, 11.6, 13.0, 2.95, 3.0, 'metal', 0x96999a);
  // antenna
  caja(11.6, 11.64, 11.6, 14.9, 1.5, 1.54, 'metal', 0x4b4b4b);
  caja(11.25, 11.99, 14.0, 14.03, 1.5, 1.54, 'metal', 0x4b4b4b);
  caja(11.35, 11.89, 14.4, 14.43, 1.5, 1.54, 'metal', 0x4b4b4b);

  // ---------- BACK, LIGHT WELL ----------
  const pisos = [0.9, 3.9, 6.55, 9.2];
  pisos.forEach((y, j) => {
    [[0.8, 2.8], [3.7, 5.7], [6.5, 8.5], [9.3, 11.3]].forEach((b, i) => {
      if (j === 0 && i === 1) return;
      ventana('fondo', b[0], b[1], y, y + 1.35, 20.9, {vidrio: 0x5f696d, marco: 0xd0cec7, nx: 3});
      caja(b[0] - 0.06, b[1] + 0.06, y - 0.08, y, 20.9, 21.0, 'concreto', BLANCO);
    });
    ventana('fondo', 9.4, 11.4, y, y + 1.3, 9.8, {vidrio: 0x5f696d, marco: 0xd0cec7, nx: 2});
    ventana('frente', 8.4, 10.8, y, y + 1.3, 15.1, {vidrio: 0x5f696d, marco: 0xd0cec7, nx: 3});
    ventana('der', 11.2, 13.8, y, y + 1.3, 7.4, {vidrio: 0x5f696d, marco: 0xd0cec7, nx: 3});
  });
  caja(4.2, 5.2, 0, 2.15, 20.9, 20.96, 'metal', 0x6d6f70);
  // stair head / water tank room on the rear roof
  caja(1.0, 4.0, 11.6, 13.6, 11.0, 14.2, 'concreto', LATERAL);
  caja(0.9, 4.1, 13.6, 13.72, 10.9, 14.3, 'concreto', 0x9a968e);
  caja(2.0, 2.9, 11.62, 13.5, 14.2, 14.25, 'metal', 0x6b6d6e);
}
