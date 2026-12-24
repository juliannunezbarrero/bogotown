export const medidas = { ancho: 10, fondo: 26.8, alto: 14.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x929496, JUNTA = 0x5e6163, OSC = 0x4b4c4d, JOSC = 0x333536;
  const LAT = 0xb4b5b3, PERFIL = 0xb9c2cc, AZUL = 0x4968ab, AZUL2 = 0x3d5a9c;
  const VID = 0x4c7086, ALU = 0xd3d7d9, NEGRO = 0x26292b;
  const X0 = 0.02, X1 = 9.98, ZB = 26.7;
  const Y1 = 3.0, YT = 12.9, YP = 13.4;
  const F = 0.9; // depth of the front layer that holds the recesses

  // ---------- Massing ----------
  caja(X0, X1, 0, Y1, 0.7, ZB, 'liso', OSC);
  caja(X0, X1, Y1, YT, F, ZB, 'liso', GRIS);
  caja(X0, 0.25, 0, Y1, 0, 0.7, 'liso', GRIS);
  // front layer
  caja(X0, 6.65, Y1, YT, 0, F, 'liso', GRIS);
  caja(9.3, X1, Y1, YT, 0, F, 'liso', GRIS);
  caja(6.65, 9.3, Y1, 4.2, 0, F, 'liso', GRIS);
  caja(6.65, 7.2, 4.2, 6.1, 0, F, 'liso', GRIS);
  caja(6.65, 9.3, 6.1, 7.55, 0, F, 'liso', GRIS);
  caja(6.65, 9.3, 9.4, 10.65, 0, F, 'liso', GRIS);
  caja(6.65, 7.2, 10.65, 12.2, 0, F, 'liso', GRIS);
  caja(6.65, 9.3, 12.2, YT, 0, F, 'liso', GRIS);
  // undersides
  const sofito = (a, b, y, z0, z1, c) =>
    cuad([a, y, z0], [b, y, z0], [b, y, z1], [a, y, z1], 'liso', c);
  sofito(X0, X1, Y1 - 0.005, 0, 0.7, 0x77797b);
  sofito(6.65, 9.3, 9.395, 0, F, 0x77797b);
  sofito(7.2, 9.3, 6.095, 0, 0.35, 0x77797b);
  sofito(7.2, 9.3, 12.195, 0, 0.35, 0x77797b);

  // ---------- Parapet and roof ----------
  caja(X0, X1, YT, YP, 0, 0.25, 'liso', GRIS);
  caja(X0, X1, YT, YP, ZB - 0.2, ZB, 'liso', LAT);
  caja(X0, 0.22, YT, YP, 0.25, ZB - 0.2, 'liso', GRIS);
  caja(9.78, X1, YT, YP, 0.25, ZB - 0.2, 'liso', GRIS);
  techo(0.22, 9.78, 0.25, ZB - 0.2, YT + 0.01, 'concreto', 0x85857f);
  caja(5.6, 9.4, YT, 14.3, 9, 14, 'liso', 0xa4a6a6);
  caja(5.5, 9.5, 14.3, 14.4, 8.9, 14.1, 'metal', 0x7b7e80);
  pano('frente', 6.2, 7.1, YT + 0.05, 14.1, 8.98, 'metal', 0x5c6063);
  caja(2, 3.6, YT, 13.7, 17, 18.6, 'metal', 0xa9adae);
  caja(4.4, 6, YT, 13.7, 17, 18.6, 'metal', 0xa9adae);

  // ---------- Blue curtain wall ----------
  const gx0 = 0.65, gx1 = 6.1, gy0 = 4.15, gy1 = 12.2, gh = gy1 - gy0;
  const fr = [0, 0.05, 0.267, 0.39, 0.495, 0.663, 0.767, 0.85, 1];
  const ys = fr.map(f => gy0 + f * gh);
  const pw = (gx1 - gx0) / 6;
  for (let j = 0; j < 8; j++) {
    for (let i = 0; i < 6; i++) {
      const c = (j === 2 || j === 3 || j === 5 || j === 6) ? AZUL2 : AZUL;
      pano('frente', gx0 + i * pw, gx0 + (i + 1) * pw, ys[j], ys[j + 1], -0.015, 'vidrio', c);
    }
  }
  for (let j = 0; j <= 8; j++) {
    caja(gx0, gx1, ys[j] - 0.025, ys[j] + 0.025, -0.06, 0, 'metal', PERFIL);
  }
  for (let i = 0; i <= 6; i++) {
    const x = gx0 + i * pw, w = (i === 0 || i === 6) ? 0.03 : 0.014;
    caja(x - w, x + w, gy0, gy1, -0.045, 0, 'metal', 0x6c7d9c);
  }

  // ---------- Recessed window column ----------
  const recesoVentana = (y0, y1) => {
    caja(7.2, 9.3, y0, y1, 0.35, F, 'liso', NEGRO);
    ventana('frente', 7.2, 9.3, y0, y1, 0.35,
      { vidrio: VID, marco: ALU, grosor: 0.07, saliente: 0.06, nx: 3, ny: 1 });
  };
  recesoVentana(4.2, 6.1);
  recesoVentana(10.65, 12.2);
  // balcony on the middle upper floor
  ventana('frente', 6.7, 9.25, 7.57, 9.36, F,
    { vidrio: 0x36505c, marco: 0x8f979b, grosor: 0.06, saliente: 0.05, nx: 4, ny: 1 });
  baranda('frente', 6.65, 9.3, 7.55, 0.08, { alto: 0.9, color: 0xb5babd, vidrio: 0x7f9ca6 });

  // ---------- Cladding joints on the facade ----------
  const jv = (x, y0, y1) => pano('frente', x - 0.012, x + 0.012, y0, y1, -0.008, 'liso', JUNTA);
  const jh = (a, b, y) => pano('frente', a, b, y - 0.012, y + 0.012, -0.008, 'liso', JUNTA);
  const xs = [];
  for (let i = 0; i <= 6; i++) xs.push(gx0 + i * pw);
  xs.push(7.2, 8.25, 9.3);
  xs.forEach(x => {
    jv(x, 12.23, YP);
    jv(x, Y1, 4.1);
  });
  jh(X0, X1, 12.25);
  jh(X0, X1, 4.1);
  jv(6.65, 4.1, 12.23);
  [[6.1, 7.55], [9.4, 10.65]].forEach(r => {
    jv(7.2, r[0], r[1]);
    jv(8.25, r[0], r[1]);
    jv(9.3, r[0], r[1]);
  });
  [5.15, 6.1, 7.55, 8.5, 9.4, 10.65, 11.45].forEach(y => {
    jh(X0, gx0 - 0.03, y);
    jh(gx1 + 0.03, 6.65, y);
    jh(9.3, X1, y);
  });
  [[6.65, 7.2, 5.15], [6.65, 7.2, 11.45], [6.65, 9.3, 6.85], [6.65, 9.3, 10.05]]
    .forEach(r => jh(r[0], r[1], r[2]));

  // ---------- Ground floor: dark recessed panels ----------
  const zp = 0.69;
  for (let i = 0; i <= 5; i++) {
    const x = 0.25 + i * 1.16;
    pano('frente', x - 0.012, x + 0.012, 0, Y1, zp, 'liso', JOSC);
  }
  [0.85, 1.65, 2.42].forEach(y =>
    pano('frente', 0.25, 6.05, y - 0.012, y + 0.012, zp, 'liso', JOSC));
  // high strip windows
  ventana('frente', 0.4, 2.0, 2.5, 2.86, 0.7,
    { vidrio: 0x35516e, marco: 0x24282b, grosor: 0.04, saliente: 0.04, nx: 2, ny: 1 });
  ventana('frente', 3.8, 5.4, 2.5, 2.86, 0.7,
    { vidrio: 0x35516e, marco: 0x24282b, grosor: 0.04, saliente: 0.04, nx: 2, ny: 1 });
  // flush service door
  pano('frente', 2.6, 3.5, 0.03, 2.35, 0.68, 'liso', 0x565758);
  [2.6, 3.05, 3.5].forEach(x =>
    pano('frente', x - 0.015, x + 0.015, 0.03, 2.35, 0.67, 'liso', JOSC));
  pano('frente', 2.6, 3.5, 2.33, 2.36, 0.67, 'liso', JOSC);
  // glazed entrance
  ventana('frente', 6.2, 6.85, 0.05, 2.85, 0.7,
    { vidrio: 0x3b5361, marco: 0x9da2a4, grosor: 0.05, saliente: 0.05, nx: 1, ny: 2 });
  caja(6.9, 7.2, 0, Y1, 0.45, 0.7, 'liso', 0x3e4041);
  caja(9.3, 9.6, 0, Y1, 0.45, 0.7, 'liso', 0x3e4041);
  ventana('frente', 7.2, 9.3, 0.03, 2.4, 0.7,
    { vidrio: 0x34505d, marco: NEGRO, grosor: 0.08, saliente: 0.06, nx: 3, ny: 1 });
  caja(7.2, 9.3, 2.4, Y1, 0.5, 0.7, 'liso', 0x35383a);
  aviso('frente', 7.35, 9.15, 2.52, 2.86, 0.48, 'Av Calle 116', { fondo: 0x35383a, tinta: 0xdfe3e5 });
  caja(7.9, 7.94, 0.8, 1.6, 0.58, 0.7, 'metal', ALU);
  caja(8.56, 8.6, 0.8, 1.6, 0.58, 0.7, 'metal', ALU);

  // ---------- Side walls: blank, panelled ----------
  [['izq', 0.012], ['der', 9.988]].forEach(s => {
    [Y1, 4.1, 6.1, 7.55, 9.4, 10.65, 12.25].forEach(y =>
      pano(s[0], 0, ZB, y - 0.012, y + 0.012, s[1], 'liso', JUNTA));
    for (let z = 1.9; z < ZB - 0.5; z += 1.9) {
      pano(s[0], z - 0.012, z + 0.012, Y1, YP, s[1], 'liso', JUNTA);
    }
  });

  // ---------- Back ----------
  for (let f = 0; f < 3; f++) {
    const y = 4.2 + f * 3.1;
    rejilla(0.6, 9.4, y, y + 1.7, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB,
        { vidrio: VID, marco: ALU, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1 });
    }, { margenX: 0.25, margenY: 0 });
    pano('fondo', X0, X1, y - 0.6, y - 0.57, ZB + 0.01, 'liso', JUNTA);
  }
  ventana('fondo', 1, 3.6, 0.9, 2.4, ZB,
    { vidrio: VID, marco: ALU, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1 });
  pano('fondo', 6.4, 7.5, 0.02, 2.3, ZB + 0.02, 'metal', 0x6a6e70);
}
