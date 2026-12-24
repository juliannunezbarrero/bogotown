export const medidas = { ancho: 10.5, fondo: 19.1, alto: 21.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const XL = 0.03, XR = 10.47, ZB = 19.0;
  const PIEDRA = 0xcfc8ba, JUNTA = 0x8d867a, BLANCO = 0xdcdddb, GRIS = 0xa9a9a6;
  const OSCURO = 0x24262b, AZUL = 0x34557f, MARCO = 0x2b3a50, GRANITO = 0x5d5049;
  const Y0 = 3.4, YG = 18.0, YP = 19.0, YT = 21.3;
  const GX0 = 0.48, GX1 = 4.9;   // curtain wall
  const SX0 = 7.7, SX1 = 8.05;   // dark vertical strip
  const TX = 6.1;                // full-height stone corner of the tower

  // ---------- main volumes ----------
  caja(XL, XR, 0, Y0, 1.3, ZB, 'concreto', BLANCO);
  caja(XL, XR, Y0, YG, 0.25, ZB, 'concreto', BLANCO);
  cuad([XL, Y0, 0], [XR, Y0, 0], [XR, Y0, 1.32], [XL, Y0, 1.32], 'liso', 0x8b8880);

  // upper tower / penthouse
  caja(GX1, XR, YG, 21.05, 1.0, 17.5, 'concreto', BLANCO);
  caja(TX, XR, YG, 20.4, 0.25, 1.0, 'liso', PIEDRA);

  // stone skin of the main facade
  caja(XL, GX0, Y0, YP, 0, 0.75, 'liso', PIEDRA);
  caja(GX1, TX, Y0, YT, 0, 0.25, 'liso', PIEDRA);
  caja(GX1, TX, YG, YT, 0.25, 1.0, 'liso', PIEDRA);
  caja(TX, SX0, Y0, 20.4, 0, 0.25, 'liso', PIEDRA);
  caja(SX1, XR, Y0, 20.4, 0, 0.25, 'liso', PIEDRA);

  // recessed dark strip
  pano('frente', SX0, SX1, Y0, 20.4, 0.2, 'vidrio', OSCURO);
  for (let y = Y0 + 1.45; y < 20.2; y += 1.45) {
    pano('frente', SX0, SX1, y, y + 0.05, 0.185, 'metal', 0x3a3c40);
  }

  // shadow slot and projecting roof slab
  pano('frente', TX, XR, 20.4, 21.05, 0.98, 'liso', 0x55534f);
  caja(TX, XR, 21.05, YT, -0.4, 17.8, 'concreto', 0xb9b5ab);
  caja(GX1, TX, 21.05, YT, 1.0, 17.8, 'concreto', 0xb9b5ab);
  cuad([TX, 21.05, -0.4], [XR, 21.05, -0.4], [XR, 21.05, 1.0], [TX, 21.05, 1.0], 'liso', 0x77736b);
  caja(XR - 0.3, XR, 20.4, 21.05, 0, 1.0, 'liso', PIEDRA);

  // ---------- small windows ----------
  const filas = [6.1, 9.0, 11.9, 14.8, 17.7];
  const cols = [[5.6, 6.06], [9.2, 9.66]];
  const HV = 0.37;
  filas.forEach((c, j) => {
    cols.forEach((q, i) => {
      const abierta = (i === 0 && j === 0) || (i === 1 && j === 1);
      ventana('frente', q[0], q[1], c - HV, c + HV, 0,
        { vidrio: abierta ? 0x15181c : 0x55708c, marco: 0x33363a, grosor: 0.05, saliente: 0.05 });
      if (abierta) {
        const a = q[0] + 0.02, b = q[1] - 0.02, t = c + HV - 0.03, s = c - HV + 0.08;
        cuad([a, t, -0.05], [b, t, -0.05], [b, s, -0.32], [a, s, -0.32], 'vidrio', 0x8fa3b3);
        cuad([a, s, -0.32], [b, s, -0.32], [b, s - 0.05, -0.32], [a, s - 0.05, -0.32], 'metal', 0x33363a);
      }
    });
  });

  // ---------- stone joints ----------
  const PASO = 0.483, EJ = 0.03;
  for (let y = Y0 + PASO; y < YT - 0.1; y += PASO) {
    const enVentana = filas.some(c => y > c - HV - 0.06 && y < c + HV + 0.04);
    const enLogo = y > 19.0 && y < 20.15;
    if (y < YP - 0.05) {
      pano('frente', XL, GX0, y, y + EJ, -0.012, 'liso', JUNTA);
      pano('izq', 0, 0.75, y, y + EJ, XL - 0.012, 'liso', JUNTA);
    }
    if (!enLogo) {
      const fin = y < 20.35 ? SX0 : TX;
      if (enVentana) {
        pano('frente', GX1, cols[0][0], y, y + EJ, -0.012, 'liso', JUNTA);
        pano('frente', cols[0][1], fin, y, y + EJ, -0.012, 'liso', JUNTA);
        pano('frente', SX1, cols[1][0], y, y + EJ, -0.012, 'liso', JUNTA);
        pano('frente', cols[1][1], XR, y, y + EJ, -0.012, 'liso', JUNTA);
      } else {
        pano('frente', GX1, fin, y, y + EJ, -0.012, 'liso', JUNTA);
        if (y < 20.35) pano('frente', SX1, XR, y, y + EJ, -0.012, 'liso', JUNTA);
      }
    }
    if (y > YG + 0.1) pano('izq', 0, 1.0, y, y + EJ, GX1 - 0.012, 'liso', JUNTA);
    if (y < 20.35) pano('der', 0, 7, y, y + EJ, XR + 0.024, 'liso', JUNTA);
  }
  // right side: stone return, then plain party wall
  pano('der', 0.25, 7, Y0, 20.4, XR + 0.012, 'liso', PIEDRA);

  // ---------- glass curtain wall ----------
  const op = { vidrio: AZUL, marco: MARCO, grosor: 0.045, saliente: 0.05, nx: 3 };
  const lineas = [Y0 + 0.05, 4.05, 5.4];
  filas.forEach((c, j) => {
    if (j < 4) lineas.push(c, c + 0.7, c + 2.2);
    else lineas.push(YG);
  });
  for (let k = 0; k < lineas.length - 1; k++) {
    const y0 = lineas[k], y1 = lineas[k + 1];
    const tono = y1 < 8.4 ? 0x3d4c50 : (y1 - y0 < 1 ? 0x2c4a72 : AZUL);
    ventana('frente', GX0, GX1, y0, y1, 0.25, Object.assign({}, op, { vidrio: tono }));
  }
  caja(GX0, GX1, YG, YG + 0.15, 0.08, 0.45, 'liso', PIEDRA);
  caja(GX0, GX1, Y0, Y0 + 0.06, 0.05, 0.25, 'metal', 0x4a4d50);

  // ---------- logo and lettering ----------
  aviso('frente', 5.05, 6.4, 19.1, 20.1, -0.02, 'OG', { fondo: PIEDRA, tinta: 0x4b4d52 });
  aviso('frente', 6.45, 7.66, 19.2, 19.75, -0.02, 'Fetal', { fondo: PIEDRA, tinta: 0x4b4d52 });
  aviso('frente', 8.09, 9.25, 19.2, 19.75, -0.02, 'Clinic', { fondo: PIEDRA, tinta: 0x4b4d52 });
  const cx = 9.55, cy = 19.6, N = 14;
  for (let k = 0; k < N; k++) {
    const a = -2.3 + k * 4.4 / N, b = -2.3 + (k + 1) * 4.4 / N;
    const ga = 0.04 + 0.13 * Math.sin(Math.PI * k / N), gb = 0.04 + 0.13 * Math.sin(Math.PI * (k + 1) / N);
    const P = (t, r) => [cx + r * Math.cos(t), cy + r * Math.sin(t), -0.025];
    cuad(P(a, 0.5), P(b, 0.5), P(b, 0.5 - gb), P(a, 0.5 - ga), 'metal', 0x5a5c61);
  }

  // ---------- ground floor ----------
  const ZG = 1.3;
  caja(XL, 1.0, 0, Y0, ZG - 0.15, ZG, 'liso', 0x6e4d43);
  caja(4.6, 5.8, 0, Y0, ZG - 0.15, ZG, 'liso', GRANITO);
  caja(8.0, XR, 0, Y0, ZG - 0.15, ZG, 'liso', GRANITO);
  for (let y = 0.85; y < Y0; y += 0.85) {
    pano('frente', XL, 1.0, y, y + 0.025, ZG - 0.162, 'liso', 0x3c302c);
    pano('frente', 4.6, 5.8, y, y + 0.025, ZG - 0.162, 'liso', 0x352e2b);
    pano('frente', 8.0, XR, y, y + 0.025, ZG - 0.162, 'liso', 0x352e2b);
  }
  // garage gate with light horizontal slats
  pano('frente', 1.0, 4.6, 0, Y0, ZG - 0.02, 'liso', 0x25272a);
  caja(1.0, 4.6, 3.1, Y0, ZG - 0.15, ZG, 'liso', 0x4c4642);
  for (let k = 0; k < 11; k++) {
    const y = 0.12 + k * 0.27;
    caja(1.05, 4.55, y, y + 0.13, ZG - 0.1, ZG - 0.02, 'metal', 0xc3c7c9);
  }
  [1.0, 2.76, 4.52].forEach(x => caja(x, x + 0.08, 0, 3.1, ZG - 0.14, ZG - 0.02, 'metal', 0xb0b4b6));
  // glazed entrance
  ventana('frente', 5.8, 8.0, 0.05, 2.45, ZG, { vidrio: 0x2a3135, marco: 0x1d1f21, grosor: 0.07, saliente: 0.08, nx: 3 });
  ventana('frente', 5.8, 8.0, 2.45, 3.35, ZG, { vidrio: 0x2a3135, marco: 0x1d1f21, grosor: 0.07, saliente: 0.08, nx: 3 });
  caja(5.8, 8.0, 0, 0.05, ZG - 0.3, ZG, 'concreto', 0x77736d);
  [6.85, 7.35].forEach(x => caja(x, x + 0.04, 0.9, 1.6, ZG - 0.13, ZG, 'metal', 0xc0c0c0));

  // brick planter with spiky plants
  caja(8.1, XR, 0, 0.5, -0.9, ZG - 0.15, 'ladrillo', 0x8d5140);
  caja(8.05, XR, 0.5, 0.57, -0.95, ZG - 0.15, 'concreto', 0x9b7364);
  techo(8.25, XR - 0.15, -0.75, ZG - 0.2, 0.585, 'liso', 0x43412c);
  const matas = [[8.75, 0.1, 1.2], [9.4, -0.2, 1.6], [9.75, 0.45, 1.8]];
  matas.forEach((m, n) => {
    for (let k = 0; k < 12; k++) {
      const a = k * Math.PI / 6 + n * 0.3, r = 0.38 + 0.14 * (k % 3), h = m[2] * (0.65 + 0.12 * (k % 4));
      const dx = Math.cos(a), dz = Math.sin(a), w = 0.045;
      cuad([m[0] - dz * w, 0.55, m[1] + dx * w], [m[0] + dz * w, 0.55, m[1] - dx * w],
        [m[0] + dx * r + dz * 0.01, 0.55 + h, m[1] + dz * r - dx * 0.01],
        [m[0] + dx * r - dz * 0.01, 0.55 + h, m[1] + dz * r + dx * 0.01],
        'liso', k % 2 ? 0x66783f : 0x87935a);
    }
  });

  // ---------- left party wall ----------
  caja(XL, XL + 0.25, YG, YP, 0.75, ZB, 'concreto', 0xcfd0cd);
  pano('izq', 0.75, ZB, YG - 0.05, YG + 0.02, XL - 0.01, 'liso', 0xb5b6b3);
  [5.2, 9.8, 14.4].forEach(z => pano('izq', z, z + 0.03, Y0, YG - 0.05, XL - 0.01, 'liso', 0xc3c4c1));
  [[7.4, 12.2], [11.8, 12.2], [7.4, 9.2], [11.8, 9.2]].forEach(q =>
    pano('izq', q[0], q[0] + 0.18, q[1], q[1] + 0.25, XL - 0.012, 'liso', 0x85878a));

  // ---------- roof terrace and penthouse ----------
  techo(XL + 0.25, GX1, 0.45, ZB - 0.2, YG + 0.02, 'concreto', 0x8f8d88);
  techo(GX1, XR, 17.5, ZB - 0.2, YG + 0.02, 'concreto', 0x8f8d88);
  caja(XL + 0.25, XR, YG, YP, ZB - 0.2, ZB, 'concreto', 0xcfd0cd);
  caja(XR - 0.2, XR, YG, YP, 17.5, ZB - 0.2, 'concreto', 0xcfd0cd);
  baranda('frente', GX0, GX1, YG + 0.15, 0.2, { alto: 0.85, color: 0x85888b, cada: 1.1 });
  [0.38, 0.62].forEach(h =>
    caja(GX0, GX1, YG + 0.15 + h, YG + 0.18 + h, 0.185, 0.215, 'metal', 0x85888b));
  for (let k = 0; k < 4; k++) {
    const z = 5.5 + k * 2.9;
    ventana('izq', z, z + 2.4, 18.9, 20.6, GX1, { vidrio: 0x39434d, marco: 0x55595d, nx: 2 });
  }
  // floodlights on the tower side
  [2.0, 3.6].forEach(z => {
    caja(GX1 - 0.35, GX1, 19.9, 19.96, z, z + 0.06, 'metal', 0x3b3d40);
    caja(GX1 - 0.5, GX1 - 0.25, 19.8, 20.0, z - 0.15, z + 0.2, 'metal', 0x3b3d40);
  });
  // rooftop machine housing
  caja(1.4, 3.6, YG, YG + 0.8, 12.5, 14.5, 'metal', GRIS);

  // ---------- rear facade (inferred) ----------
  rejilla(0.8, 9.7, Y0 + 0.2, YG - 0.1, 3, 5, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: 0x4b6076, marco: 0x55595d, nx: 2 });
  }, { margenX: 0.5, margenY: 0.7 });
  ventana('fondo', 1.2, 3.6, 0.9, 2.5, ZB, { vidrio: 0x4b6076, marco: 0x55595d, nx: 2 });
  pano('fondo', 5.0, 6.0, 0, 2.2, ZB + 0.015, 'metal', 0x54585c);
  ventana('fondo', 6.2, 9.4, 19.1, 20.5, 17.5, { vidrio: 0x4b6076, marco: 0x55595d, nx: 3 });
}
