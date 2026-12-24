export const medidas = { ancho: 52.5, fondo: 32.7, alto: 25.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb8ab90, BEIGE2 = 0xa89b80, JUNTA = 0x857a64, VERDE = 0x3c4c33, FASCIA = 0x48663a;
  const FASCIA2 = 0x24482f, FASCIA3 = 0x55624b, LADR = 0x9e6246, LADR2 = 0x8a5139, MURO = 0x4c5543;
  const VID = 0x7d8c96, VIDOSC = 0x3a454b, MARCO = 0xd6d8d6, GRIS = 0x8f918c, TECHO = 0x8b8780;
  const F0 = 4.6, H = 2.55, N = 7, TOP = F0 + N * H, PAR = TOP + 0.65, ZF = 0.12, ZB = 14;
  const X0 = 0.15, XR = 52.5;

  // bottom face, for overhangs seen from the street
  const bajo = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // ---------- podium and rear deck ----------
  caja(X0, XR, 0, F0, 0, 16, 'concreto', MURO);
  caja(X0, XR, 0, 3.4, 16, 32.6, 'concreto', BEIGE2);
  techo(X0, XR, 16, 32.6, 3.42, 'concreto', TECHO);
  caja(X0, XR, 3.4, 4.2, 32.4, 32.6, 'ladrillo', LADR);
  caja(X0, X0 + 0.2, 3.4, 4.2, 16, 32.4, 'ladrillo', LADR);
  caja(XR - 0.2, XR, 3.4, 4.2, 16, 32.4, 'ladrillo', LADR);

  // ---------- repeated facade parts ----------
  const colBeige = (a0, a1) => {
    caja(a0, a1, F0, PAR, 0, 0.3, 'concreto', BEIGE);
    for (let f = 1; f <= N; f++) pano('frente', a0, a1, F0 + f * H - 0.03, F0 + f * H + 0.03, -0.012, 'liso', JUNTA);
  };
  const colLadrillo = (a0, a1) => caja(a0, a1, F0, PAR, 0, 0.3, 'ladrillo', LADR);
  const colVerde = (a0, a1, p) => {
    pano('frente', a0, a1, F0, PAR - 0.05, p - 0.015, 'concreto', VERDE);
    const m = (a0 + a1) / 2;
    for (let f = 0; f < N; f++) {
      const y = F0 + f * H;
      ventana('frente', a0 + 0.1, m - 0.07, y + 0.85, y + 2.25, p - 0.02, { vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.05 });
      ventana('frente', m + 0.07, a1 - 0.1, y + 0.85, y + 2.25, p - 0.02, { vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.05 });
      pano('frente', a0 + 0.05, a1 - 0.05, y + 0.74, y + 0.85, p - 0.03, 'ladrillo', LADR);
      pano('frente', m - 0.42, m - 0.17, y + 0.32, y + 0.42, p - 0.03, 'liso', 0x8c8a5c);
      pano('frente', m + 0.1, m + 0.35, y + 0.32, y + 0.42, p - 0.03, 'liso', 0x8c8a5c);
    }
  };
  const parapeto = (x0, x1, z0, z1) => {
    caja(x0, x1, TOP, PAR, z0, z0 + 0.2, 'concreto', BEIGE);
    caja(x0, x1, TOP, PAR, z1 - 0.2, z1, 'concreto', BEIGE);
    caja(x0, x0 + 0.2, TOP, PAR, z0 + 0.2, z1 - 0.2, 'concreto', BEIGE);
    caja(x1 - 0.2, x1, TOP, PAR, z0 + 0.2, z1 - 0.2, 'concreto', BEIGE);
    techo(x0 + 0.2, x1 - 0.2, z0 + 0.2, z1 - 0.2, TOP + 0.02, 'concreto', TECHO);
  };
  const juntasLado = (cara, p, z0, z1) => {
    for (let f = 1; f <= N; f++) pano(cara, z0, z1, F0 + f * H - 0.03, F0 + f * H + 0.03, p, 'liso', JUNTA);
  };

  // recessed bay with two stacks of projecting balconies
  const balcones = (b0, b1) => {
    const zw = 1.3, zo = -1.2, m = (b0 + b1) / 2;
    pano('frente', b0, b1, F0, TOP, zw - 0.01, 'ladrillo', LADR2);
    pano('der', ZF, zw, F0, TOP, b0 + 0.01, 'concreto', BEIGE);
    pano('izq', ZF, zw, F0, TOP, b1 - 0.01, 'ladrillo', LADR);
    caja(m - 0.15, m + 0.15, F0, TOP, zo + 0.02, zw, 'ladrillo', LADR);
    for (let f = 0; f < N; f++) {
      const y = F0 + f * H, yt = y + 0.15;
      const lados = [[b0, m - 0.15], [m + 0.15, b1]];
      for (let k = 0; k < 2; k++) {
        const a0 = lados[k][0], a1 = lados[k][1];
        if (f === 0) {
          caja(a0, a1, y, yt, zo, zw, 'ladrillo', LADR);
        } else {
          caja(a0, a1, y - 0.35, yt, zo, zw, 'concreto', BEIGE);
          bajo(a0, a1, zo, zw, y - 0.35, 'concreto', BEIGE2);
        }
        const v0 = k === 0 ? a0 + 0.1 : a0 + 0.25;
        ventana('frente', v0, v0 + 2.15, yt, y + 2.15, zw - 0.02, { vidrio: VID, marco: MARCO, nx: 3, ny: 1, grosor: 0.05 });
        baranda('frente', a0, a1, yt, zo + 0.06, { alto: 0.95, color: 0xc3c6c6, cada: 1.0 });
        if (k === 0) baranda('izq', zo + 0.06, ZF, yt, a0 + 0.05, { alto: 0.95, color: 0xc3c6c6, cada: 1.2 });
        else baranda('der', zo + 0.06, ZF, yt, a1 - 0.05, { alto: 0.95, color: 0xc3c6c6, cada: 1.2 });
      }
    }
    // roof over the top balconies
    caja(b0 - 0.15, b1 + 0.15, TOP - 0.1, TOP + 0.4, zo, zw + 0.3, 'concreto', BEIGE);
    bajo(b0 - 0.15, b1 + 0.15, zo, zw, TOP - 0.1, 'concreto', BEIGE2);
    caja(b0 - 0.15, b1 + 0.15, TOP + 0.4, TOP + 0.8, zo + 0.05, zo + 0.25, 'ladrillo', LADR);
    caja(b0 - 0.15, b0 + 0.05, TOP + 0.4, TOP + 0.8, zo + 0.25, zw, 'ladrillo', LADR);
    caja(b1 - 0.05, b1 + 0.15, TOP + 0.4, TOP + 0.8, zo + 0.25, zw, 'ladrillo', LADR);
  };
  const torre = (x0, x1, b0, b1) => {
    caja(x0, b0, F0, TOP, ZF, ZB, 'concreto', BEIGE);
    caja(b0, b1, F0, TOP, 1.3, ZB, 'concreto', BEIGE);
    caja(b1, x1, F0, TOP, ZF, ZB, 'concreto', BEIGE);
    parapeto(x0, x1, ZF, ZB);
    balcones(b0, b1);
  };

  // ---------- tower A (OXXO corner) ----------
  torre(X0, 18.4, 4.6, 11);
  colBeige(X0, 0.7);
  colVerde(0.7, 3.7, ZF);
  colBeige(3.7, 4.6);
  colLadrillo(11, 13.2);
  colVerde(13.2, 16.6, ZF);
  colBeige(16.6, 18.4);

  // ---------- tower B ----------
  torre(21, 39, 27.2, 33.6);
  colBeige(21, 21.8);
  colVerde(21.8, 25.2, ZF);
  colBeige(25.2, 27.2);
  colLadrillo(33.6, 34.8);
  colVerde(34.8, 38, ZF);
  colBeige(38, 39);

  // ---------- tower C ----------
  caja(42, 50.2, F0, TOP, ZF, ZB, 'concreto', BEIGE);
  parapeto(42, 50.2, ZF, ZB);
  colBeige(42, 42.7);
  colVerde(42.7, 45.9, ZF);
  colBeige(45.9, 47.4);
  pano('frente', 47.4, 49.4, F0, PAR, ZF - 0.015, 'concreto', BEIGE);
  for (let f = 0; f < N; f++) {
    const y = F0 + f * H;
    ventana('frente', 47.45, 49.35, y + 0.5, y + 2.35, ZF - 0.02, { vidrio: 0x8b9eac, marco: MARCO, nx: 2, ny: 2, grosor: 0.05 });
    pano('frente', 47.4, 49.4, y + 0.38, y + 0.5, ZF - 0.03, 'ladrillo', LADR);
  }
  colLadrillo(49.4, 50.2);
  pano('der', 0.02, 1.0, F0, PAR, 50.215, 'ladrillo', LADR);

  // ---------- recessed links between towers ----------
  const nucleo = (x0, x1, z0, mat, col) => {
    caja(x0, x1, F0, TOP, z0, ZB, mat, col);
    caja(x0, x1, TOP, TOP + 0.4, z0, z0 + 0.2, 'concreto', BEIGE);
    caja(x0, x1, TOP, TOP + 0.4, ZB - 0.2, ZB, 'concreto', BEIGE);
    techo(x0, x1, z0, ZB, TOP + 0.02, 'concreto', TECHO);
    techo(x0, x1, 0.2, z0, F0 + 0.02, 'concreto', TECHO);
    caja(x0, x1, F0, F0 + 0.6, 0, 0.2, 'ladrillo', LADR);
    baranda('frente', x0, x1, F0 + 0.6, 0.1, { alto: 0.5, color: GRIS, cada: 1.0 });
  };
  nucleo(18.4, 21, 3.4, 'ladrillo', LADR);
  nucleo(39, 42, 6, 'concreto', BEIGE);
  nucleo(50.2, XR, 6, 'concreto', BEIGE);
  for (let f = 0; f < N; f++) {
    const y = F0 + f * H;
    pano('frente', 18.4, 21, y + 2.3, y + 2.75, 3.385, 'concreto', VERDE);
    ventana('frente', 18.5, 19.65, y + 0.85, y + 2.25, 3.38, { vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.05 });
    ventana('frente', 19.75, 20.9, y + 0.85, y + 2.25, 3.38, { vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.05 });
    pano('frente', 40, 41, y + 0.95, y + 2.1, 5.98, 'vidrio', VID);
  }
  inclinado(18.4, 21, 6.95, 0.8, 7.25, 3.4, 'metal', 0xc9c2ad); // terrace canopy

  // joints and downpipes on side walls in the recesses
  juntasLado('der', 18.412, 0.3, 3.4);
  juntasLado('izq', 20.988, 0.3, 3.4);
  juntasLado('der', 39.012, 0.3, 6);
  juntasLado('izq', 41.988, 0.3, 6);
  juntasLado('der', 50.212, 1.0, 6);
  caja(18.4, 18.52, F0, TOP, 0.5, 0.62, 'metal', 0xc2b79d);
  caja(39, 39.12, F0, TOP, 1.0, 1.12, 'metal', 0xc2b79d);
  caja(41.88, 42, F0, TOP, 1.6, 1.72, 'metal', 0xc2b79d);
  caja(50.2, 50.32, F0, TOP, 1.4, 1.52, 'metal', 0xc2b79d);

  // ---------- left side facade (corner street) ----------
  juntasLado('izq', X0 - 0.01, 0.3, ZB);
  const colsIzq = [[2.2, 4.6], [9.2, 11.6]];
  for (let c = 0; c < 2; c++) {
    const a0 = colsIzq[c][0], a1 = colsIzq[c][1];
    pano('izq', a0, a1, F0, PAR - 0.05, X0 - 0.02, 'concreto', VERDE);
    for (let f = 0; f < N; f++) {
      const y = F0 + f * H;
      ventana('izq', a0 + 0.1, a1 - 0.1, y + 0.85, y + 2.25, X0 - 0.025, { vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.05 });
    }
  }

  // ---------- back facade ----------
  const colsFondo = [[1.6, 4.8], [7, 10.2], [13, 16.2], [22.4, 25.6], [28.2, 31.4], [34.4, 37.6], [43, 45.4], [46.8, 49.2]];
  for (let c = 0; c < colsFondo.length; c++) {
    const a0 = colsFondo[c][0], a1 = colsFondo[c][1], m = (a0 + a1) / 2;
    pano('fondo', a0, a1, F0, PAR - 0.05, ZB + 0.015, 'concreto', VERDE);
    for (let f = 0; f < N; f++) {
      const y = F0 + f * H;
      pano('fondo', a0 + 0.1, a1 - 0.1, y + 0.8, y + 2.3, ZB + 0.03, 'metal', MARCO);
      pano('fondo', a0 + 0.16, m - 0.04, y + 0.86, y + 2.24, ZB + 0.045, 'vidrio', VID);
      pano('fondo', m + 0.04, a1 - 0.16, y + 0.86, y + 2.24, ZB + 0.045, 'vidrio', VID);
    }
  }
  for (let f = 1; f <= N; f++) pano('fondo', X0, XR, F0 + f * H - 0.03, F0 + f * H + 0.03, ZB + 0.01, 'liso', JUNTA);

  // ---------- rooftop stair / lift housings ----------
  const cuartos = [[7, 11], [28, 32], [44.5, 48]];
  for (let i = 0; i < 3; i++) {
    caja(cuartos[i][0], cuartos[i][1], TOP, 25.05, 7.5, 11.5, 'concreto', BEIGE2);
    caja(cuartos[i][0] - 0.12, cuartos[i][1] + 0.12, 25.05, 25.2, 7.38, 11.62, 'concreto', TECHO);
  }

  // ---------- green fascia over the shops ----------
  const Y1 = 3.3;
  const fascia = (x0, x1, z, col) => {
    caja(x0, x1, Y1, F0 + 0.02, z, 0, 'concreto', col);
    bajo(x0, x1, z, 0, Y1, 'concreto', MURO);
  };
  fascia(X0, 4.4, -0.25, FASCIA);
  fascia(4.4, 11.2, -1.2, FASCIA);
  fascia(11.2, 27, -0.25, FASCIA);
  fascia(27, 33.8, -1.2, FASCIA);
  fascia(33.8, 39.4, -0.25, FASCIA2);
  fascia(39.4, XR, -0.25, FASCIA3);

  // OXXO red band with the yellow line, following the step
  const ROJO = 0xb3202b, AMAR = 0xe0a126;
  const banda = (x0, x1, z) => {
    caja(x0, x1, 3.4, 4.12, z, z + 0.1, 'liso', ROJO);
    caja(x0, x1, 3.24, 3.4, z, z + 0.1, 'liso', AMAR);
  };
  banda(X0, 4.3, -0.34);
  banda(4.3, 11.3, -1.29);
  banda(11.3, 16.7, -0.34);
  caja(4.3, 4.4, 3.4, 4.12, -1.19, -0.24, 'liso', ROJO);
  caja(4.3, 4.4, 3.24, 3.4, -1.19, -0.24, 'liso', AMAR);
  caja(11.2, 11.3, 3.4, 4.12, -1.19, -0.24, 'liso', ROJO);
  caja(11.2, 11.3, 3.24, 3.4, -1.19, -0.24, 'liso', AMAR);
  pano('izq', 0, 5, 3.4, 4.12, X0 - 0.03, 'liso', ROJO);
  pano('izq', 0, 5, 3.24, 3.4, X0 - 0.03, 'liso', AMAR);
  aviso('frente', 1.5, 3.4, 3.44, 4.08, -0.36, 'OXXO', { fondo: ROJO, tinta: 0xffffff });
  aviso('izq', 1.4, 3.4, 3.44, 4.08, X0 - 0.05, 'OXXO', { fondo: ROJO, tinta: 0xffffff });

  // ---------- shopfronts ----------
  const vitrina = (a0, a1, y0, y1, nx, ny, vid) => {
    ventana('frente', a0, a1, y0, y1, -0.01, { vidrio: vid || VIDOSC, marco: 0xe2e4e2, nx: nx, ny: ny, grosor: 0.08 });
    if (y0 > 0.2) caja(a0 - 0.05, a1 + 0.05, y0 - 0.18, y0, -0.1, 0, 'ladrillo', LADR);
  };
  const persiana = (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, -0.06, 0, 'metal', 0xa3a39b);
    for (let i = 1; i < 7; i++) {
      const y = y0 + (y1 - y0) * i / 7;
      pano('frente', a0 + 0.04, a1 - 0.04, y - 0.025, y + 0.025, -0.07, 'liso', 0x65665f);
    }
  };

  // OXXO
  pano('frente', X0, 11.9, 0, 3.24, -0.005, 'concreto', 0x77706a);
  ventana('frente', 1.9, 3.9, 0.05, 2.5, -0.01, { vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', 1.9, 3.9, 2.55, 3.2, -0.01, { vidrio: VID, marco: MARCO });
  vitrina(4.5, 8, 0.5, 2.3, 3, 2);
  persiana(4.5, 8, 2.35, 3.2);
  aviso('frente', 4.65, 5.55, 1.5, 2.2, -0.09, 'PIZZA', { fondo: 0x7a1c1c, tinta: 0xffffff });
  vitrina(8.3, 12.5, 0.5, 2.3, 3, 2);
  persiana(8.3, 12.5, 2.35, 3.2);
  // small hanging sign fixed to the fascia soffit
  caja(9.4, 10.2, 2.92, 3.32, -0.95, -0.83, 'liso', ROJO);
  aviso('frente', 9.42, 10.18, 2.95, 3.22, -0.965, 'OXXO', { fondo: ROJO, tinta: 0xffffff });
  // breakfast poster
  vitrina(12.8, 16.3, 0.5, 3.2, 2, 3, 0x8f8d88);
  aviso('frente', 12.95, 16.15, 2.4, 3.1, -0.09, 'Desayuno', { fondo: 0x8c8b89, tinta: 0xffffff });
  pano('frente', 12.95, 16.15, 0.65, 2.3, -0.085, 'liso', 0xb9aaa0);
  pano('frente', 13.05, 13.9, 0.75, 1.6, -0.09, 'liso', 0xb56a35);
  pano('frente', 14.2, 15.3, 0.9, 1.7, -0.09, 'liso', 0xe4ddd2);
  pano('frente', 14.35, 15.15, 1.1, 1.6, -0.095, 'liso', 0x7c5132);
  pano('frente', 15.45, 16.0, 0.9, 2.15, -0.09, 'liso', 0xe6a62e);
  aviso('frente', 15.4, 16.1, 0.66, 0.86, -0.1, 'OXXO', { fondo: ROJO, tinta: 0xffffff });
  // service unit on the green wall
  caja(16.7, 18.1, 1.1, 2.2, -0.08, 0, 'metal', 0xb9bab5);
  pano('frente', 17.2, 18.0, 1.25, 2.1, -0.095, 'vidrio', 0x26302f);

  // courier shop and stationery
  ventana('frente', 18.5, 20.7, 0.05, 2.2, -0.01, { vidrio: 0x5d7069, marco: MARCO, nx: 2, ny: 1 });
  caja(18.4, 20.8, 2.35, 3.05, -0.12, 0, 'liso', 0x17191b);
  aviso('frente', 18.45, 20.75, 2.4, 3.0, -0.135, 'timo FACIL', { fondo: 0x17191b, tinta: 0xffffff });
  vitrina(21, 25.1, 0.35, 2.2, 3, 2);
  pano('frente', 22.45, 23.6, 0.4, 2.1, -0.08, 'liso', 0xdfe1df);
  caja(21, 23.8, 2.28, 3.25, -0.1, 0, 'liso', 0xe8e6e1);
  pano('frente', 21.1, 22.3, 2.36, 3.17, -0.11, 'liso', 0xf5f2ed);
  pano('frente', 22.45, 23.7, 2.36, 3.17, -0.11, 'liso', 0xf5f2ed);
  for (let i = 0; i < 5; i++) {
    pano('frente', 21.35, 22.05, 2.5 + i * 0.13, 2.53 + i * 0.13, -0.12, 'liso', 0x77716c);
    pano('frente', 22.7, 23.45, 2.5 + i * 0.13, 2.53 + i * 0.13, -0.12, 'liso', 0x77716c);
  }
  caja(23.8, 25.1, 2.28, 3.25, -0.12, 0, 'liso', 0xc3202c);
  aviso('frente', 23.85, 25.05, 2.6, 3.2, -0.135, 'PAGA TODO', { fondo: 0xc3202c, tinta: 0xffffff });
  aviso('frente', 23.85, 25.05, 2.3, 2.56, -0.135, 'BetPlay', { fondo: 0x18265c, tinta: 0xffffff });
  aviso('frente', 22.5, 23.5, 2.02, 2.17, -0.1, 'PAPELERIA', { fondo: 0xe8e8e8, tinta: 0x222222 });
  aviso('frente', 22.7, 23.2, 1.4, 1.9, -0.1, 'Claro', { fondo: 0xc8242b, tinta: 0xffffff });
  pano('frente', 23.7, 24.8, 1.4, 1.85, -0.1, 'liso', 0xe4a52c);
  pano('frente', 23.0, 23.9, 0.8, 1.25, -0.1, 'liso', 0x3b86b8);

  // Pinky Promise
  ventana('frente', 25.4, 26.7, 0.05, 2.25, -0.01, { vidrio: 0x2a3230, marco: 0x59635c, nx: 2, ny: 1 });
  caja(25.25, 27.15, 2.35, 3.15, -0.12, 0, 'liso', 0xe6dccd);
  pano('frente', 25.6, 26.8, 2.5, 2.95, -0.13, 'liso', 0xe9a995);
  aviso('frente', 25.6, 26.8, 2.52, 2.93, -0.14, 'Pinky Promise', { fondo: 0xe9a995, tinta: 0x3b302d });
  aviso('frente', 26.8, 27.15, 0.9, 2.1, -0.02, 'Pinky', { fondo: 0xd9594c, tinta: 0xffffff });

  // Best
  vitrina(27.4, 31.4, 0.4, 3.2, 3, 3);
  pano('frente', 27.5, 31.3, 2.35, 3.1, -0.085, 'liso', 0xc6c3b5);
  caja(29.8, 32.4, 3.45, 4.35, -1.32, -1.18, 'liso', 0x191b1d);
  aviso('frente', 29.85, 32.35, 3.5, 4.3, -1.335, 'Best', { fondo: 0x191b1d, tinta: 0xffffff });
  ventana('frente', 32, 33, 0.05, 3.1, -0.01, { vidrio: 0x2b3231, marco: 0xa9ada8, nx: 1, ny: 2 });
  aviso('frente', 32.1, 32.9, 0.9, 1.9, -0.09, 'Best', { fondo: 0x15171a, tinta: 0xffffff });
  // barber pole
  caja(31.62, 31.8, 1.7, 2.5, -0.2, 0, 'liso', 0xe8e8e8);
  pano('frente', 31.62, 31.8, 1.85, 2.0, -0.21, 'liso', 0xbd2c32);
  pano('frente', 31.62, 31.8, 2.15, 2.3, -0.21, 'liso', 0x315a9d);

  // Kids shop
  vitrina(33.5, 37, 0.4, 3.2, 3, 3);
  caja(35.5, 38, 3.4, 4.4, -0.36, -0.24, 'liso', 0xd49a55);
  aviso('frente', 35.55, 37.95, 3.45, 4.35, -0.375, 'Kids', { fondo: 0xd49a55, tinta: 0x4b2d1a });
  caja(37.2, 38.7, 0, 3.2, -0.05, 0, 'metal', 0x1f6b45);
  ventana('frente', 37.4, 38.4, 0.1, 2.3, -0.06, { vidrio: VIDOSC, marco: 0x1f6b45 });
  caja(37.65, 38.25, 2.4, 3.0, -0.25, 0, 'liso', 0xc52f3c);

  // bakery / restaurant
  vitrina(39.2, 43.6, 0.5, 2.25, 3, 2);
  persiana(39.2, 43.6, 2.3, 3.2);
  pano('frente', 39.3, 40.7, 0.6, 2.15, -0.085, 'liso', 0xbd7b4c);
  pano('frente', 39.5, 40.4, 1.1, 1.8, -0.095, 'liso', 0xe0ad78);
  ventana('frente', 43.9, 45.2, 0.05, 2.3, -0.01, { vidrio: 0x23292a, marco: 0x3a3a38, nx: 2, ny: 1 });
  caja(43.85, 45.25, 2.4, 3.2, -0.2, 0, 'liso', 0x211f1c);
  aviso('frente', 43.9, 45.2, 2.45, 3.15, -0.215, 'Gusto', { fondo: 0x211f1c, tinta: 0xe5d5a4 });
  ventana('frente', 45.5, 47.7, 0.05, 3.1, -0.01, { vidrio: VID, marco: 0xe2e4e2, nx: 4, ny: 2 });
  pano('frente', 45.6, 46.05, 0.2, 2.0, -0.085, 'liso', 0xc98450);
  vitrina(48.8, 52, 0.45, 3.1, 2, 2, VID);

  // left side ground floor and rear deck openings
  ventana('izq', 1.2, 4.6, 0.5, 3.1, X0 - 0.01, { vidrio: VIDOSC, marco: MARCO, nx: 3, ny: 2 });
  for (let i = 0; i < 4; i++) {
    const z = 17.5 + i * 3.7;
    pano('izq', z, z + 2.2, 1.9, 2.8, X0 - 0.02, 'vidrio', VIDOSC);
  }
  for (let i = 0; i < 9; i++) {
    const x = 2.2 + i * 5.6;
    pano('fondo', x, x + 3, 1.8, 2.8, 32.62, 'vidrio', VIDOSC);
  }
}
