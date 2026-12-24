export const medidas = { ancho: 11.2, fondo: 14.2, alto: 11.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694a, BR2 = 0x93573d, BR3 = 0x9c6a50, CON = 0x9b9892, OSC = 0x24262a;
  const XL = 0.3, XM = 8.75, XR = 11.2, ZB = 14.1;
  const Y1 = 2.75, YR = 8.7, YT = 9.2;

  // ---------- main volumes ----------
  caja(XL, XM, 0, Y1, 0.5, ZB, 'ladrillo', BR3);
  caja(XL, XM, Y1, YR, 0.35, ZB, 'ladrillo', BR);
  caja(XM, XR, 0, Y1, 1.5, ZB, 'ladrillo', BR3);
  caja(XM, XR, Y1, YR, 0.8, ZB, 'ladrillo', BR);

  // slightly oblique left party wall
  cuad([0.3, 0, 0], [0.01, 0, ZB], [0.01, YT, ZB], [0.3, YT, 0], 'ladrillo', BR3);
  cuad([0.3, YT, 0], [0.3, YT, ZB], [0.01, YT, ZB], [0.155, YT, 7.05], 'concreto', CON);
  cuad([0.01, 0, ZB], [0.3, 0, ZB], [0.3, YT, ZB], [0.01, YT, ZB], 'ladrillo', BR3);

  // ---------- front brick skin with deep window reveals ----------
  const vent = [[1.0, 2.5], [4.0, 5.5], [6.95, 8.35]];
  const filas = [[4.1, 5.65], [6.55, 8.05]];
  const Z1 = 0.35;
  caja(XL, XM, Y1, filas[0][0], 0, Z1, 'ladrillo', BR);
  caja(XL, XM, filas[0][1], filas[1][0], 0, Z1, 'ladrillo', BR);
  caja(XL, XM, filas[1][1], YT, 0, Z1, 'ladrillo', BR);
  for (const [y0, y1] of filas) {
    let x = XL;
    for (const [a, b] of vent) {
      caja(x, a, y0, y1, 0, Z1, 'ladrillo', BR);
      x = b;
    }
    caja(x, XM, y0, y1, 0, Z1, 'ladrillo', BR);
  }

  // windows, brick sills and lintels, guard bars
  filas.forEach(([y0, y1], f) => {
    vent.forEach(([a, b], i) => {
      ventana('frente', a, b, y0, y1, Z1, {
        vidrio: f === 1 ? 0xb4babd : 0x4c565c, marco: 0x25282a, grosor: 0.06, nx: 2, ny: 1
      });
      caja(a - 0.05, b + 0.05, y0 - 0.1, y0, -0.03, 0.1, 'ladrillo', BR2);
      pano('frente', a - 0.08, b + 0.08, y1, y1 + 0.2, -0.01, 'ladrillo', BR2);
      baranda('frente', a, b, y0, 0.14, { alto: f === 1 ? 0.7 : 0.45, color: 0x202225, cada: 0.15 });
      if (f === 1) {
        aviso('frente', a + 0.3, b - 0.25, y0 + 0.5, y0 + 0.98, 0.27, 'SE ARRIENDA', { fondo: 0x3f6db5, tinta: 0xffffff });
        pano('frente', a + 0.3, b - 0.25, y0 + 0.2, y0 + 0.5, 0.27, 'liso', 0xe6e9ec);
      }
    });
  });

  // second-floor window posters
  pano('frente', 1.12, 2.4, 4.2, 5.15, 0.27, 'liso', 0xc9cbcb);
  pano('frente', 1.32, 2.15, 4.55, 4.9, 0.26, 'liso', 0x25272b);
  pano('frente', 1.88, 2.06, 4.63, 4.81, 0.25, 'liso', 0x73808c);
  pano('frente', 1.12, 2.4, 4.2, 4.36, 0.26, 'liso', 0xa34b40);
  pano('frente', 4.12, 5.38, 4.2, 5.45, 0.27, 'liso', 0xc3cdc5);
  pano('frente', 4.3, 4.72, 4.45, 5.2, 0.26, 'liso', 0x30363a);
  pano('frente', 4.88, 5.25, 4.4, 4.95, 0.26, 'liso', 0x5c9460);
  pano('frente', 7.07, 8.23, 4.2, 4.95, 0.27, 'liso', 0xb9c2bd);
  pano('frente', 7.07, 8.23, 4.95, 5.12, 0.26, 'liso', 0x5a9a4c);
  pano('frente', 7.3, 7.75, 4.35, 4.8, 0.26, 'liso', 0x3a4146);

  // white banner between bays 2 and 3
  caja(5.7, 6.75, 3.95, 5.75, -0.05, 0, 'liso', 0xe4e6e3);
  pano('frente', 5.8, 6.65, 4.65, 5.3, -0.06, 'liso', 0xb7c4c6);
  pano('frente', 5.8, 6.65, 4.1, 4.3, -0.06, 'liso', 0x6d9a62);

  // purple banner on the set-back right wall
  caja(9.85, 11.0, 3.8, 6.5, 0.73, 0.8, 'liso', 0x2c2747);
  pano('frente', 9.95, 10.9, 3.9, 6.4, 0.72, 'liso', 0x38305c);

  // ---------- parapet and roof ----------
  caja(XM, XR, YR, YT, 0.8, 1.05, 'ladrillo', BR);
  caja(XM - 0.25, XM, YR, YT, Z1, 1.05, 'ladrillo', BR);
  caja(XL, XL + 0.2, YR, YT, Z1, ZB, 'ladrillo', BR);
  caja(XR - 0.2, XR, YR, YT, 1.05, ZB, 'ladrillo', BR);
  caja(XL + 0.2, XR - 0.2, YR, YT, ZB - 0.2, ZB, 'ladrillo', BR);
  caja(XL, XM, YT, YT + 0.07, -0.04, 0.38, 'ladrillo', BR2);
  caja(XM, XR, YT, YT + 0.07, 0.76, 1.08, 'ladrillo', BR2);
  techo(XL + 0.2, XR - 0.2, 1.05, ZB - 0.2, YR + 0.02, 'concreto', 0x8a8782);

  // unfinished brick volume at the rear of the roof, with column stubs
  caja(4.6, 10.9, YR, 11.1, 8, 13.8, 'ladrillo', 0xa2705a);
  caja(4.55, 10.95, 11.1, 11.22, 7.95, 13.85, 'concreto', CON);
  for (const x of [4.6, 6.6, 8.6, 10.6]) {
    caja(x, x + 0.3, 11.22, 11.8, 8, 8.3, 'ladrillo', 0xb08a70);
    caja(x, x + 0.3, 11.22, 11.8, 13.5, 13.8, 'ladrillo', 0xb08a70);
  }
  caja(5.2, 6.1, YR, 10.75, 7.95, 8, 'metal', 0x55585a);
  ventana('frente', 7.2, 8.6, 9.6, 10.6, 8, { vidrio: 0x46525a, marco: 0x55585a, nx: 2 });

  // satellite dishes at the left corner
  const plato = (x, z, r) => {
    caja(x - 0.03, x + 0.03, YR, YT + 0.45, z, z + 0.06, 'metal', 0x6d7072);
    const y = YT + 0.4, k = r * 0.7;
    cuad([x - k, y - k, z - 0.02], [x + k, y - k, z - 0.02], [x + k, y + k, z + 0.12], [x - k, y + k, z + 0.12], 'metal', 0x8d9192);
    cuad([x - r, y, z + 0.04], [x, y - r, z - 0.05], [x + r, y, z + 0.04], [x, y + r, z + 0.14], 'metal', 0x8d9192);
  };
  plato(0.85, 0.7, 0.3);
  plato(1.6, 0.9, 0.38);

  // ---------- ground floor ----------
  // brick piers and plinth
  for (const [a, b] of [[XL, 0.6], [3.4, 3.7], [8.45, XM]]) caja(a, b, 0, Y1, 0, 0.5, 'ladrillo', BR2);
  caja(0.6, 3.4, 0, 0.18, 0.05, 0.5, 'concreto', 0x85807a);
  caja(3.7, 8.45, 0, 0.15, 0.05, 0.5, 'concreto', 0x85807a);

  // shop 1: open folding gate, dark display and glazed door
  ventana('frente', 0.6, 2.35, 0.18, Y1, 0.5, { vidrio: 0x2d3336, marco: 0x8d8875, nx: 2, ny: 1 });
  ventana('frente', 2.35, 3.4, 0.18, Y1, 0.5, { vidrio: 0x59656a, marco: 0xb8b6aa, nx: 1, ny: 1 });
  for (let i = 0; i < 4; i++) {
    const x = 0.62 + i * 0.13;
    caja(x, x + 0.08, 0.18, Y1, 0.2 + (i % 2) * 0.08, 0.42, 'metal', 0x96907a);
  }
  caja(3.27, 3.4, 0.18, Y1, 0.15, 0.42, 'metal', 0x96907a);

  // shop 2: courier shopfront with pale frames and transom
  ventana('frente', 3.7, 4.55, 0.15, 2.15, 0.5, { vidrio: 0x3d474c, marco: 0xc4c6c4 });
  ventana('frente', 4.55, 6.75, 0.55, 2.15, 0.5, { vidrio: 0x4b585e, marco: 0xc4c6c4, nx: 2 });
  caja(4.55, 6.75, 0.15, 0.55, 0.4, 0.5, 'liso', 0xa9aaa6);
  ventana('frente', 3.7, 6.75, 2.15, Y1, 0.5, { vidrio: 0x7f8d94, marco: 0xc4c6c4, nx: 4 });
  aviso('frente', 4.8, 6.5, 1.65, 1.95, 0.42, 'ENVIOS', { fondo: 0x2f62a8, tinta: 0xffffff });
  caja(6.75, 6.95, 0.15, Y1, 0.1, 0.5, 'ladrillo', BR2);
  // stair door to the upper floors
  caja(6.95, 7.95, 0.15, 2.2, 0.42, 0.5, 'metal', 0x55595b);
  for (let i = 0; i < 3; i++) pano('frente', 7.08, 7.82, 0.35 + i * 0.6, 0.83 + i * 0.6, 0.41, 'metal', 0x6b7072);
  caja(7.78, 7.84, 1.1, 1.25, 0.36, 0.42, 'metal', 0xb8b8b0);
  ventana('frente', 6.95, 7.95, 2.2, Y1, 0.5, { vidrio: 0x59656a, marco: 0x55595b, nx: 2 });
  caja(7.95, 8.45, 0.15, Y1, 0.2, 0.5, 'ladrillo', BR2);

  // shop 3: recessed dark motorcycle shop
  caja(XM, XM + 0.15, 0, Y1, 0.8, 1.5, 'ladrillo', BR2);
  caja(10.9, XR, 0, Y1, 0.8, 1.5, 'ladrillo', BR2);
  ventana('frente', 8.9, 9.9, 0.05, 2.3, 1.5, { vidrio: 0x202528, marco: OSC });
  ventana('frente', 9.9, 10.9, 0.05, 2.3, 1.5, { vidrio: 0x2c3337, marco: OSC, ny: 2 });
  caja(8.9, 10.9, 2.3, Y1, 1.35, 1.5, 'metal', OSC);

  // ---------- signs ----------
  caja(0.35, 3.5, 2.75, 3.65, -0.12, 0, 'liso', 0xd9dad5);
  pano('frente', 0.4, 3.45, 2.8, 3.6, -0.125, 'liso', 0xeceeea);
  aviso('frente', 1.65, 2.35, 3.12, 3.56, -0.135, 'CP', { fondo: 0xeceeea, tinta: 0x2b2b2b });
  aviso('frente', 1.2, 2.8, 2.86, 3.1, -0.135, 'CONTRAPUNTO', { fondo: 0xeceeea, tinta: 0x55585a });
  pano('frente', 0.6, 0.85, 2.95, 3.25, -0.135, 'liso', 0x4fa3bd);
  pano('frente', 0.85, 1.05, 2.95, 3.4, -0.135, 'liso', 0x79bccb);
  pano('frente', 2.95, 3.12, 2.95, 3.3, -0.135, 'liso', 0x8dbfa8);
  pano('frente', 3.14, 3.28, 2.95, 3.18, -0.135, 'liso', 0xd6a878);

  caja(3.7, 8.2, 2.75, 3.45, -0.1, 0, 'liso', 0xdfe2e3);
  pano('frente', 3.75, 5.0, 2.8, 3.4, -0.11, 'liso', 0x2f62a8);
  aviso('frente', 3.85, 4.9, 2.92, 3.28, -0.12, 'ENVIOS', { fondo: 0x2f62a8, tinta: 0xffffff });
  aviso('frente', 5.05, 8.1, 2.82, 3.38, -0.12, 'COORDINADORA', { fondo: 0xe9ecee, tinta: 0x1f5fa6 });

  caja(8.85, 11.1, 2.75, 3.65, 0.66, 0.8, 'liso', 0x17181a);
  aviso('frente', 9.55, 11.0, 2.95, 3.45, 0.64, 'MOTOS', { fondo: 0x17181a, tinta: 0xf0f0f0 });
  pano('frente', 9.0, 9.2, 3.0, 3.2, 0.64, 'liso', 0xe8e8e8);
  pano('frente', 9.3, 9.5, 3.0, 3.2, 0.64, 'liso', 0xe8e8e8);
  pano('frente', 9.1, 9.42, 3.2, 3.34, 0.64, 'liso', 0xe8e8e8);
  pano('frente', 9.6, 10.95, 2.83, 2.91, 0.64, 'liso', 0xb3282d);

  // security cameras and downpipe
  caja(0.42, 0.52, 5.72, 5.8, -0.22, 0, 'metal', 0xd8d8d4);
  caja(0.38, 0.56, 5.62, 5.72, -0.3, -0.1, 'metal', 0xe6e6e2);
  caja(9.2, 9.3, 5.2, 5.28, 0.58, 0.8, 'metal', 0xd8d8d4);
  caja(9.16, 9.34, 5.1, 5.2, 0.5, 0.7, 'metal', 0xe6e6e2);
  caja(8.8, 8.88, 3.65, YT, 0.72, 0.8, 'metal', 0x7d5544);

  // ---------- inferred back facade ----------
  rejilla(0.6, 10.9, 3.2, 8.6, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.2, y1 - 0.2, ZB, { vidrio: 0x56636a, marco: 0x3a3d3f, nx: 2 });
  }, { margenX: 0.9, margenY: 0.4 });
  ventana('fondo', 1.5, 3.0, 1.1, 2.3, ZB, { vidrio: 0x56636a, marco: 0x3a3d3f, nx: 2 });
  ventana('fondo', 8.0, 9.5, 1.1, 2.3, ZB, { vidrio: 0x56636a, marco: 0x3a3d3f, nx: 2 });
  caja(5.1, 6.1, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x55595b);
  for (const y of [2.95, 5.85]) pano('fondo', XL, XR, y, y + 0.2, ZB + 0.01, 'concreto', CON);
}
