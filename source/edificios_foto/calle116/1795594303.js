export const medidas = { ancho: 19.9, fondo: 38.0, alto: 19.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd0c09c, CREMA2 = 0xc6b793, LAD = 0x8f5138, LAD2 = 0x9c5a3f;
  const MARCO = 0x3a322c, OSC = 0x2a2725, ROJO = 0x8e3428, BLANCO = 0xe9e6dd;
  const AZUL = 0x34465c, NEGRO = 0x26303a, CLARO = 0xb4bfc4, MEDIO = 0x71828f;
  const W = 19.9, ROOF = 15.0, PAR = 15.6;
  const XA = 1.5, XB = 18.1, L = XB - XA;
  const S0 = 2.1, H = 2.7, HV = 1.48;

  // ---- Main volumes, following the lot outline with its two side patios
  caja(0, W, 0, ROOF, 0.25, 9.4, 'liso', CREMA);
  caja(0, 13.4, 0, ROOF, 9.4, 38, 'liso', CREMA2);
  caja(13.4, 19.75, 0, ROOF, 15.15, 23.45, 'liso', CREMA2);
  caja(13.4, 19.75, 0, ROOF, 28.75, 38, 'liso', CREMA2);
  techo(0.3, 19.6, 0.4, 9.2, ROOF + 0.02, 'concreto', 0x9a7566);
  techo(0.2, 13.2, 9.4, 37.8, ROOF + 0.02, 'concreto', 0x8f8c86);
  techo(13.4, 19.6, 15.3, 23.3, ROOF + 0.02, 'concreto', 0x8f8c86);
  techo(13.4, 19.6, 28.9, 37.8, ROOF + 0.02, 'concreto', 0x8f8c86);

  // ---- Main facade: projecting cream bands
  caja(XA, XB, 0, S0, 0, 0.25, 'liso', CREMA);
  for (let f = 0; f < 5; f++) {
    const y1 = S0 + f * H + HV;
    const top = f < 4 ? S0 + (f + 1) * H : PAR;
    caja(XA, XB, y1, top, 0, 0.25, 'liso', CREMA);
  }

  // ---- Continuous window strips: [start, end, panes] as fractions of the strip
  const vanos = [
    [0.004, 0.103, 2], [0.115, 0.277, 2], [0.290, 0.485, 2],
    [0.525, 0.722, 2], [0.735, 0.900, 2], [0.908, 0.996, 1]
  ];
  const tonos = [
    [CLARO, CLARO, CLARO, MEDIO, CLARO, NEGRO],
    [NEGRO, MEDIO, NEGRO, CLARO, CLARO, MEDIO],
    [CLARO, MEDIO, CLARO, NEGRO, CLARO, CLARO],
    [CLARO, AZUL, AZUL, MEDIO, CLARO, AZUL],
    [MEDIO, MEDIO, NEGRO, CLARO, CLARO, CLARO]
  ];
  for (let f = 0; f < 5; f++) {
    const y0 = S0 + f * H, y1 = y0 + HV;
    caja(XA, XB, y0, y1, 0.2, 0.25, 'metal', OSC);
    // the two lower storeys have a cream pier at the centre
    if (f < 2) caja(XA + 0.487 * L, XA + 0.523 * L, y0, y1, 0, 0.25, 'liso', CREMA);
    for (let i = 0; i < 6; i++) {
      const v = vanos[i];
      const a = XA + v[0] * L, b = XA + v[1] * L;
      ventana('frente', a, b, y0 + 0.03, y1 - 0.03, 0.2,
        { vidrio: tonos[f][i], marco: MARCO, grosor: 0.06, saliente: 0.05, nx: v[2], ny: 1 });
      // horizontal blinds seen in some panes
      if ((f === 1 && i === 3) || (f === 2 && i === 2) || (f === 4 && (i === 3 || i === 4))) {
        for (let k = 1; k < 7; k++) {
          const yy = y0 + 0.08 + k * 0.19;
          caja(a + 0.08, b - 0.08, yy, yy + 0.035, 0.16, 0.2, 'liso', 0xd4d6d4);
        }
      }
    }
  }

  // ---- Brick piers with taller projecting outer fins
  caja(0.55, XA, 0, 15.85, -0.08, 0.6, 'ladrillo', LAD);
  caja(0, 0.55, 0, 16.4, -0.8, 1.6, 'ladrillo', LAD2);
  caja(XB, 19.3, 0, 15.85, -0.08, 0.6, 'ladrillo', LAD);
  caja(19.3, W, 0, 16.4, -0.8, 1.6, 'ladrillo', LAD2);

  // ---- White balustrade on the front parapet
  caja(XA, XB, PAR, PAR + 0.06, 0.02, 0.24, 'liso', BLANCO);
  caja(XA, XB, PAR + 0.42, PAR + 0.5, 0.02, 0.24, 'liso', BLANCO);
  const nb = 66;
  for (let i = 0; i < nb; i++) {
    const c = XA + (i + 0.5) * L / nb;
    const g = i % 11 === 0 ? 0.09 : 0.05;
    caja(c - g, c + g, PAR + 0.06, PAR + 0.42, 0.08, 0.18, 'liso', BLANCO);
  }

  // ---- Side and rear parapets
  caja(0, 0.2, ROOF, PAR, 1.6, 38, 'liso', CREMA);
  caja(19.7, W, ROOF, PAR, 1.6, 9.4, 'liso', CREMA);
  caja(13.4, 19.7, ROOF, PAR, 9.2, 9.4, 'liso', CREMA);
  caja(13.2, 13.4, ROOF, PAR, 9.4, 15.15, 'liso', CREMA2);
  caja(13.2, 13.4, ROOF, PAR, 23.45, 28.75, 'liso', CREMA2);
  caja(13.4, 19.75, ROOF, PAR, 15.15, 15.35, 'liso', CREMA2);
  caja(13.4, 19.75, ROOF, PAR, 23.25, 23.45, 'liso', CREMA2);
  caja(19.55, 19.75, ROOF, PAR, 15.35, 23.25, 'liso', CREMA2);
  caja(13.4, 19.75, ROOF, PAR, 28.75, 28.95, 'liso', CREMA2);
  caja(19.55, 19.75, ROOF, PAR, 28.95, 37.8, 'liso', CREMA2);
  caja(0.2, 19.75, ROOF, PAR, 37.8, 38, 'liso', CREMA2);

  // ---- Rooftop room with dark overhanging roof
  caja(9.9, 13.7, ROOF, 17.95, 4.6, 9.0, 'liso', CREMA2);
  caja(9.6, 14.3, 17.95, 18.15, 3.9, 9.3, 'liso', 0x2d2422);
  ventana('frente', 10.3, 13.4, ROOF + 0.15, 17.4, 4.6, { vidrio: NEGRO, marco: MARCO, nx: 4, ny: 1 });
  ventana('der', 5.2, 8.4, 15.9, 17.3, 13.7, { vidrio: NEGRO, marco: MARCO, nx: 3, ny: 1 });

  // ---- Twin brick chimneys, one behind the other
  caja(8.95, 9.85, ROOF, 19.0, 4.0, 5.0, 'ladrillo', LAD);
  caja(8.85, 9.95, 19.0, 19.2, 3.9, 5.1, 'ladrillo', LAD2);
  caja(8.95, 9.85, ROOF, 19.25, 5.7, 6.7, 'ladrillo', LAD);
  caja(8.85, 9.95, 19.25, 19.45, 5.6, 6.8, 'ladrillo', LAD2);
  caja(9.32, 9.48, 19.2, 19.7, 4.42, 4.58, 'metal', 0x8a3f30);
  caja(9.32, 9.48, 19.45, 19.9, 6.12, 6.28, 'metal', 0x8a3f30);
  // small chimney on the left
  caja(5.3, 5.95, ROOF, 17.1, 4.0, 4.6, 'ladrillo', LAD);
  caja(5.22, 6.03, 17.1, 17.22, 3.92, 4.68, 'concreto', 0xa59d8e);
  // stair and lift core further back
  caja(5, 9, ROOF, 17.6, 18, 23, 'liso', CREMA2);
  caja(4.85, 9.15, 17.6, 17.75, 17.85, 23.15, 'concreto', 0x8f8c86);

  // ---- Front plinth, red garden wall and black fence
  caja(0, W, 0, 0.12, -1.4, 0.25, 'concreto', 0x77705f);
  caja(0, W, 0, 0.95, -1.4, -1.2, 'liso', ROJO);
  baranda('frente', 0, W, 0.95, -1.3, { alto: 0.95, color: 0x1c1b1c, cada: 0.2 });

  // ---- Rear and patio windows (inferred)
  for (let f = 0; f < 5; f++) {
    const y0 = S0 + f * H, y1 = y0 + HV;
    const o = { vidrio: f % 2 ? AZUL : MEDIO, marco: MARCO, nx: 2, ny: 1 };
    for (let i = 0; i < 6; i++) {
      const c = 1.9 + i * 3.2;
      ventana('fondo', c - 1.05, c + 1.05, y0, y1, 38, o);
    }
    for (let i = 0; i < 2; i++) {
      const c = 15.1 + i * 3.0;
      ventana('fondo', c - 0.9, c + 0.9, y0, y1, 9.4, o);
      ventana('frente', c - 0.9, c + 0.9, y0, y1, 15.15, o);
      ventana('fondo', c - 0.9, c + 0.9, y0, y1, 23.45, o);
      ventana('frente', c - 0.9, c + 0.9, y0, y1, 28.75, o);
    }
    ventana('der', 11.2, 13.4, y0, y1, 13.4, o);
    ventana('der', 25.0, 27.2, y0, y1, 13.4, o);
  }
  // rear access door
  caja(9.0, 10.0, 0, 2.05, 37.9, 38, 'metal', 0x4a3a30);
}
