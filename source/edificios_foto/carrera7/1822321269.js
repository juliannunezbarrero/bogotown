export const medidas = { ancho: 16.0, fondo: 26.1, alto: 34.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8b897d, GRIS2 = 0x828075, BLANCO = 0xe6e5e1, CLARO = 0xbdb7a8;
  const PIEDRA = 0xb5a798, BEIGE = 0xcdb79f, FRANJA = 0x6e4a38, NEGRO = 0x25221f;
  const MURO = 0xaba18c, VID = 0x5d6b75, VOSC = 0x2c3336, SOFITO = 0xcfc7ba;
  const XL = 0.2, XR = 15.8, ZW = 0.5, ZB = 1.5, ZF = 25.9;
  const T = 1.3, S = 4.2, Y1 = 5.0, H = 2.7, N = 10, TOP = Y1 + H * N;

  // ---------- Main volumes ----------
  caja(XL, XR, 0, S, ZB, ZF, 'concreto', BEIGE);
  caja(XL, XR, S, TOP, ZB, 8.5, 'liso', GRIS);
  caja(1.6, 14.4, S, TOP, 8.5, 14, 'liso', GRIS2);
  caja(XL, XR, S, TOP, 14, ZF, 'liso', GRIS);
  caja(XL, 4, 4.9, TOP, ZW, ZB, 'liso', GRIS);
  caja(12, XR, 4.9, TOP, ZW, ZB, 'liso', GRIS);

  // Stone band above the ground floor
  caja(XL, 4, S, 4.9, ZW, ZB, 'concreto', PIEDRA);
  caja(12, XR, S, 4.9, ZW, ZB, 'concreto', PIEDRA);
  caja(4, 12, S, 4.9, 0, ZB, 'concreto', PIEDRA);
  // Soffits
  cuad([XL, S, ZW], [XR, S, ZW], [XR, S, ZB], [XL, S, ZB], 'liso', SOFITO);
  cuad([3.6, S, ZW], [4, S, 0], [12, S, 0], [12.4, S, ZW], 'liso', SOFITO);

  // Chamfers joining the wings to the projecting balcony bay
  const chaflan = (y0, y1, d, mat, col) => {
    cuad([3.6 - d, y0, ZW - d], [4 - d, y0, -d], [4 - d, y1, -d], [3.6 - d, y1, ZW - d], mat, col);
    cuad([12 + d, y0, -d], [12.4 + d, y0, ZW - d], [12.4 + d, y1, ZW - d], [12 + d, y1, -d], mat, col);
  };
  chaflan(S, 4.9, 0, 'concreto', PIEDRA);
  chaflan(4.9, TOP, 0, 'liso', CLARO);

  // White walls between balconies
  caja(4, 4.16, 4.9, TOP, 0, ZB, 'liso', BLANCO);
  caja(7.92, 8.08, 4.9, TOP, 0, ZB, 'liso', BLANCO);
  caja(11.84, 12, 4.9, TOP, 0, ZB, 'liso', BLANCO);

  // White bands around the building
  const banda = (y0, y1) => {
    const d = 0.04;
    caja(XL - d, 3.6, y0, y1, ZW - d, ZW + 0.1, 'liso', BLANCO);
    caja(12.4, XR + d, y0, y1, ZW - d, ZW + 0.1, 'liso', BLANCO);
    caja(3.97, 12.03, y0, y1, -d, ZB, 'liso', BLANCO);
    chaflan(y0, y1, d, 'liso', BLANCO);
    pano('izq', ZW - d, 8.5, y0, y1, XL - d, 'liso', BLANCO);
    pano('der', ZW - d, 8.5, y0, y1, XR + d, 'liso', BLANCO);
    pano('izq', 8.5, 14, y0, y1, 1.6 - d, 'liso', BLANCO);
    pano('der', 8.5, 14, y0, y1, 14.4 + d, 'liso', BLANCO);
    pano('izq', 14, ZF, y0, y1, XL - d, 'liso', BLANCO);
    pano('der', 14, ZF, y0, y1, XR + d, 'liso', BLANCO);
    pano('fondo', XL, XR, y0, y1, ZF + d, 'liso', BLANCO);
  };
  banda(4.9, 5.0);

  // ---------- Ten typical storeys ----------
  for (let f = 0; f < N; f++) {
    const y = Y1 + f * H, a = y + 0.9, b = y + 2.2;
    banda(b, y + H);

    // Corner windows of both wings: wide / narrow / wide / narrow panes
    ventana('frente', 0.24, 2.65, a, b, ZW, { vidrio: VID, marco: NEGRO });
    ventana('frente', 13.35, 15.76, a, b, ZW, { vidrio: VID, marco: NEGRO });
    const cortes = [0.8, 1.17, 2.23];
    for (let k = 0; k < 3; k++) {
      const m = 0.24 + cortes[k];
      pano('frente', m - 0.035, m + 0.035, a, b, ZW - 0.055, 'metal', NEGRO);
      pano('frente', 16 - m - 0.035, 16 - m + 0.035, a, b, ZW - 0.055, 'metal', NEGRO);
    }
    caja(0.14, 2.7, a - 0.07, a, ZW - 0.12, ZW + 0.05, 'metal', NEGRO);
    caja(13.3, 15.86, a - 0.07, a, ZW - 0.12, ZW + 0.05, 'metal', NEGRO);
    ventana('izq', 0.52, 0.98, a, b, XL, { vidrio: VID, marco: NEGRO });
    ventana('der', 0.52, 0.98, a, b, XR, { vidrio: VID, marco: NEGRO });

    // Recessed balconies
    pano('frente', 4.16, 7.92, y, b, ZB - 0.01, 'liso', BLANCO);
    pano('frente', 8.08, 11.84, y, b, ZB - 0.01, 'liso', BLANCO);
    ventana('frente', 4.2, 7.75, y + 0.02, y + 2.08, ZB - 0.02, { vidrio: VOSC, marco: NEGRO, nx: 4 });
    ventana('frente', 8.12, 11.67, y + 0.02, y + 2.08, ZB - 0.02, { vidrio: VOSC, marco: NEGRO, nx: 4 });
    cuad([4.16, b - 0.005, 0], [11.84, b - 0.005, 0], [11.84, b - 0.005, ZB], [4.16, b - 0.005, ZB], 'liso', SOFITO);
    baranda('frente', 4.16, 7.92, y, 0.06, { alto: 0.9, color: NEGRO, cada: 0.25 });
    baranda('frente', 8.08, 11.84, y, 0.06, { alto: 0.9, color: NEGRO, cada: 0.25 });
    if (f === 3) pano('frente', 4.16, 7.92, y, y + 1.1, 0.12, 'vidrio', 0x7f9bb0);

    // Right side: small projecting boxes and service windows
    caja(XR, 15.97, y + 1.0, y + 1.65, 3.6, 4.4, 'liso', 0x77756a);
    ventana('der', 6.2, 7.2, a, b, XR, { vidrio: VID, marco: NEGRO });
    ventana('der', 10.2, 12.2, a, b, 14.4, { vidrio: VID, marco: NEGRO });
    ventana('der', 17, 18.6, a, b, XR, { vidrio: VID, marco: NEGRO });

    // Left side: strip and square windows in the recess and rear volume
    ventana('izq', 9.2, 10.1, a, b, 1.6, { vidrio: VID, marco: NEGRO });
    ventana('izq', 11, 13.2, y + 1.5, b, 1.6, { vidrio: VID, marco: NEGRO });
    ventana('izq', 16, 17.1, a, b, XL, { vidrio: VID, marco: NEGRO });

    // Rear facade
    ventana('fondo', 1.2, 3.8, a, b, ZF, { vidrio: VID, marco: NEGRO });
    ventana('fondo', 5.2, 7.4, a, b, ZF, { vidrio: VID, marco: NEGRO });
    ventana('fondo', 8.6, 10.8, a, b, ZF, { vidrio: VID, marco: NEGRO });
    ventana('fondo', 12.2, 14.8, a, b, ZF, { vidrio: VID, marco: NEGRO });
  }

  // ---------- Roof ----------
  const ROOF = 0x9a958b, PT = TOP + 0.35;
  techo(XL, XR, ZW, 8.5, TOP + 0.01, 'concreto', ROOF);
  techo(1.6, 14.4, 8.5, 14, TOP + 0.01, 'concreto', ROOF);
  techo(XL, XR, 14, ZF, TOP + 0.01, 'concreto', ROOF);
  cuad([3.6, TOP + 0.01, ZW], [4, TOP + 0.01, 0], [12, TOP + 0.01, 0], [12.4, TOP + 0.01, ZW], 'concreto', ROOF);
  caja(XL, 3.6, TOP, PT, ZW, ZW + 0.15, 'liso', BLANCO);
  caja(12.4, XR, TOP, PT, ZW, ZW + 0.15, 'liso', BLANCO);
  caja(4, 12, TOP, PT, 0, 0.15, 'liso', BLANCO);
  chaflan(TOP, PT, 0, 'liso', BLANCO);
  const lados = [[ZW, 8.5, XL, XR], [8.5, 14, 1.6, 14.4], [14, ZF, XL, XR]];
  for (let i = 0; i < 3; i++) {
    const q = lados[i];
    caja(q[2], q[2] + 0.15, TOP, PT, q[0], q[1], 'liso', BLANCO);
    caja(q[3] - 0.15, q[3], TOP, PT, q[0], q[1], 'liso', BLANCO);
  }
  const cruces = [8.35, 14];
  for (let i = 0; i < 2; i++) {
    caja(XL, 1.75, TOP, PT, cruces[i], cruces[i] + 0.15, 'liso', BLANCO);
    caja(14.25, XR, TOP, PT, cruces[i], cruces[i] + 0.15, 'liso', BLANCO);
  }
  caja(XL, XR, TOP, PT, ZF - 0.15, ZF, 'liso', BLANCO);
  baranda('frente', XL + 0.05, 3.6, PT, ZW + 0.08, { alto: 0.5, color: 0x55585a, cada: 1.1 });
  baranda('frente', 4, 12, PT, 0.08, { alto: 0.5, color: 0x55585a, cada: 1.1 });
  baranda('frente', 12.4, XR - 0.05, PT, ZW + 0.08, { alto: 0.5, color: 0x55585a, cada: 1.1 });
  baranda('izq', ZW + 0.1, 8.4, PT, XL + 0.08, { alto: 0.5, color: 0x55585a, cada: 1.3 });
  baranda('der', ZW + 0.1, 8.4, PT, XR - 0.08, { alto: 0.5, color: 0x55585a, cada: 1.3 });
  // Lift and stair core, set back
  caja(5, 11, TOP, 34.4, 9, 13.8, 'liso', GRIS);
  pano('frente', 7.4, 8.3, TOP, TOP + 2, 8.97, 'metal', 0x4b4b48);

  // ---------- Raised terrace, stone walls and entrance steps ----------
  caja(XL, 4.6, 0, T, -0.4, ZB, 'ladrillo', MURO);
  caja(9, XR, 0, T, -0.4, ZB, 'ladrillo', MURO);
  techo(XL, 4.6, -0.4, ZB, T + 0.01, 'concreto', 0x9b7f72);
  techo(9, XR, -0.4, ZB, T + 0.01, 'concreto', 0x9b7f72);
  caja(XL, 4.6, 0, 0.72, -1.5, -0.4, 'ladrillo', MURO);
  caja(9, XR, 0, 0.72, -1.5, -0.4, 'ladrillo', MURO);
  caja(XL + 0.1, 4.4, 0.72, 0.95, -1.25, -0.45, 'concreto', 0x8f9a7c);
  caja(9.2, XR - 0.1, 0.72, 0.95, -1.25, -0.45, 'concreto', 0x9a9c3c);
  const ne = 8, hs = T / ne;
  for (let i = 0; i < ne; i++) {
    const z = -1.5 + i * 0.27;
    caja(4.6, 9, i * hs, (i + 1) * hs, z, ZB, 'concreto', 0x69483e);
    techo(4.6, 9, z, i === ne - 1 ? ZB : z + 0.27, (i + 1) * hs + 0.006, 'concreto', 0xa98f83);
  }
  // Black sloping handrail
  caja(8.86, 8.91, T, T + 0.92, 0.4, 0.45, 'metal', NEGRO);
  caja(8.86, 8.91, hs, 1.12, -1.4, -1.35, 'metal', NEGRO);
  cuad([8.885, 1.05, -1.42], [8.885, 1.13, -1.42], [8.885, 2.25, 0.47], [8.885, 2.17, 0.47], 'metal', NEGRO);
  cuad([8.85, 1.13, -1.42], [8.92, 1.13, -1.42], [8.92, 2.25, 0.47], [8.85, 2.25, 0.47], 'metal', NEGRO);

  // ---------- Ground floor ----------
  const pilar = (x0, x1) => {
    caja(x0, x1, T, S, 1.0, ZB, 'concreto', BEIGE);
    for (let k = 0; k < 5; k++) {
      const y = T + 0.5 + k * 0.52;
      caja(x0 - 0.01, x1 + 0.01, y, y + 0.07, 0.98, ZB, 'liso', FRANJA);
    }
  };
  pilar(XL + 0.02, 1.3);
  pilar(7.4, 8.4);
  pilar(9.8, 11.1);
  pilar(15.2, XR - 0.02);
  pano('frente', 0.45, 0.95, T + 0.08, T + 0.48, 0.96, 'metal', 0x3a302a);

  // Left window, glazed lobby and centre window
  ventana('frente', 1.3, 3.8, 2.4, 4.05, ZB, { vidrio: VOSC, marco: NEGRO, grosor: 0.1 });
  ventana('frente', 3.8, 7.4, T + 0.03, 4.05, ZB, { vidrio: VOSC, marco: NEGRO, nx: 4, grosor: 0.05 });
  aviso('frente', 4.15, 4.4, 3.15, 3.55, ZB - 0.09, 'P', { fondo: 0xe8e8e8, tinta: 0x222233 });
  ventana('frente', 8.4, 9.8, 2.4, 3.6, ZB, { vidrio: VID, marco: NEGRO });
  ventana('frente', 8.4, 9.8, 3.6, 4.05, ZB, { vidrio: VOSC, marco: NEGRO, nx: 2 });

  // Hairdresser's shopfront
  ventana('frente', 11.1, 11.95, T + 0.03, 4.05, ZB, { vidrio: VOSC, marco: NEGRO, grosor: 0.09 });
  ventana('frente', 11.95, 15.2, 2.3, 3.6, ZB, { vidrio: VOSC, marco: NEGRO, nx: 3 });
  caja(11.95, 15.2, 3.6, 4.1, ZB - 0.1, ZB, 'liso', NEGRO);
  aviso('frente', 12.0, 15.15, 3.63, 4.07, ZB - 0.12, "D' LILIANA PELUQUERIA", { fondo: 0x25201b, tinta: 0xc2a05a });

  // Street numbers
  aviso('frente', 7.75, 8.3, 3.63, 3.85, 0.96, '78-30', { fondo: BEIGE, tinta: 0x2a211c });
  aviso('frente', 10.45, 11.0, 3.63, 3.85, 0.96, '78-26', { fondo: BEIGE, tinta: 0x2a211c });
  aviso('frente', 15.24, 15.74, 3.63, 3.85, 0.96, '78-22', { fondo: BEIGE, tinta: 0x2a211c });

  // Ground floor sides and back
  ventana('der', 4, 7, 2.4, 3.7, XR, { vidrio: VOSC, marco: NEGRO, nx: 3 });
  ventana('izq', 9, 11, 2.6, 3.7, XL, { vidrio: VOSC, marco: NEGRO, nx: 2 });
  ventana('fondo', 2, 5, 2.2, 3.7, ZF, { vidrio: VOSC, marco: NEGRO, nx: 3 });
  ventana('fondo', 11, 14, 2.2, 3.7, ZF, { vidrio: VOSC, marco: NEGRO, nx: 3 });
  pano('fondo', 7.4, 8.6, 0, 2.3, ZF + 0.03, 'metal', 0x4a4742);
}
