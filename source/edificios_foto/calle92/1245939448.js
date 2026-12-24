export const medidas = { ancho: 14, fondo: 29.8, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xcbcdce, FAJA = 0xbfc1bf, LINEA = 0x989b9e, MARCO = 0xe9ebea;
  const OSCURO = 0x3b464c, CORTINA = 0x858a88, ALFEIZAR = 0x8b8e90, REMATE = 0x666b78;
  const XL = 0.45, XR = 13.55, XM = 2.2, ZB = 29.4;
  const SILL = [1.9, 4.65, 7.4, 10.15], HV = 1.55;
  const SOF = 12.1, LOSA = 12.9, TOP = 13.4;

  // Main volumes
  caja(XL, XR, 0, SOF, 0, 8.0, 'concreto', MURO);
  caja(XM, XR, 0, SOF, 8.0, 23.2, 'concreto', MURO);
  caja(XL, XR, 0, SOF, 23.2, ZB, 'concreto', MURO);

  // Overhanging crown
  caja(0, 14, SOF, LOSA, -0.6, 8.4, 'concreto', FAJA);
  caja(1.8, 14, SOF, LOSA, 8.4, 22.8, 'concreto', FAJA);
  caja(0, 14, SOF, LOSA, 22.8, 29.8, 'concreto', FAJA);

  // Hollow parapet with dark capping
  const murete = (x0, x1, z0, z1) => {
    caja(x0, x1, LOSA, TOP - 0.05, z0, z1, 'concreto', FAJA);
    caja(x0, x1, TOP - 0.05, TOP, z0, z1, 'liso', REMATE);
  };
  murete(0, 14, -0.6, -0.4);
  murete(0, 14, 29.6, 29.8);
  murete(13.8, 14, -0.4, 29.6);
  murete(0, 0.2, -0.4, 8.4);
  murete(0.2, 2.0, 8.2, 8.4);
  murete(1.8, 2.0, 8.4, 22.8);
  murete(0.2, 2.0, 22.8, 23.0);
  murete(0, 0.2, 22.8, 29.6);
  techo(0.2, 13.8, -0.4, 8.2, LOSA + 0.02, 'concreto', 0x8f8f8b);
  techo(2.0, 13.8, 8.2, 23.0, LOSA + 0.02, 'concreto', 0x8f8f8b);
  techo(0.2, 13.8, 23.0, 29.6, LOSA + 0.02, 'concreto', 0x8f8f8b);

  // Set-back rooftop volume
  caja(3.2, 12.6, LOSA, 15.5, 5.5, 20, 'concreto', MURO);
  caja(3.0, 12.8, 15.5, 15.7, 5.3, 20.2, 'concreto', FAJA);
  rejilla(3.6, 12.2, 13.9, 15.1, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 5.5, {vidrio: OSCURO, marco: MARCO, nx: 2});
  }, {margenX: 0.2, margenY: 0});
  rejilla(6, 19.5, 13.9, 15.1, 5, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, 3.2, {vidrio: OSCURO, marco: MARCO, nx: 2});
    ventana('der', a, b, c, d, 12.6, {vidrio: OSCURO, marco: MARCO, nx: 2});
  }, {margenX: 0.4, margenY: 0});

  // Box resting on a wall plane and projecting outward by d
  const pieza = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  };

  // Window: high transom, narrow side lights
  // tipo 1 = narrow + wide, tipo 2 = narrow + wide + narrow
  const vent = (cara, a0, a1, piso, p, tipo, sinAlf) => {
    const y0 = SILL[piso], y1 = y0 + HV, w = a1 - a0;
    ventana(cara, a0, a1, y0, y1, p, {vidrio: piso < 2 ? CORTINA : OSCURO, marco: MARCO, grosor: 0.08});
    const t = y1 - 0.45;
    pieza(cara, a0 + 0.04, a1 - 0.04, t - 0.03, t + 0.03, p, 0.065, 'liso', MARCO);
    const m1 = a0 + w * (tipo === 1 ? 0.29 : 0.21);
    pieza(cara, m1 - 0.035, m1 + 0.035, y0 + 0.04, y1 - 0.04, p, 0.07, 'liso', MARCO);
    if (tipo === 2) {
      const m2 = a1 - w * 0.21;
      pieza(cara, m2 - 0.035, m2 + 0.035, y0 + 0.04, y1 - 0.04, p, 0.07, 'liso', MARCO);
    }
    if (!sinAlf) pieza(cara, a0 - 0.06, a1 + 0.06, y0 - 0.07, y0, p, 0.12, 'concreto', ALFEIZAR);
  };

  // Horizontal joints on every wall
  const juntas = [1.25, 3.65, 4.0, 6.4, 9.15, 11.9];
  for (const y of juntas) {
    const h = 0.035, d = 0.015;
    pieza('frente', XL, XR, y, y + h, 0, d, 'liso', LINEA);
    pieza('der', 0, ZB, y, y + h, XR, d, 'liso', LINEA);
    pieza('fondo', XL, XR, y, y + h, ZB, d, 'liso', LINEA);
    pieza('izq', 0, 8.0, y, y + h, XL, d, 'liso', LINEA);
    pieza('izq', 23.2, ZB, y, y + h, XL, d, 'liso', LINEA);
    if (y > 3) pieza('izq', 8.0, 23.2, y, y + h, XM, d, 'liso', LINEA);
  }
  // Fascia joint
  pieza('frente', 0, 14, 12.5, 12.53, -0.6, 0.015, 'liso', LINEA);

  // MAIN FACADE: four columns by four storeys
  for (let f = 0; f < 4; f++) {
    vent('frente', 1.76, 3.55, f, 0, 1);
    vent('frente', 3.93, 6.2, f, 0, 2);
    vent('frente', 7.04, 8.94, f, 0, 1, f > 0);
    vent('frente', 9.7, 11.78, f, 0, 2);
    if (f > 0) {
      const y = SILL[f], x0 = 6.78, x1 = 9.0, d = 0.55;
      const yb = y - 0.95, yc = y - 0.83;
      caja(x0, x1, yc, y - 0.05, -d, 0, 'concreto', MURO);
      caja(x0 - 0.03, x1 + 0.03, y - 0.05, y, -d - 0.03, 0, 'concreto', ALFEIZAR);
      // chamfered underside
      cuad([x0, yc, -d], [x1, yc, -d], [x1 - 0.08, yb, -d + 0.12], [x0 + 0.08, yb, -d + 0.12], 'concreto', FAJA);
      cuad([x0 + 0.08, yb, -d + 0.12], [x1 - 0.08, yb, -d + 0.12], [x1 - 0.08, yb, 0], [x0 + 0.08, yb, 0], 'concreto', 0xa9abab);
      cuad([x0, yc, -d], [x0 + 0.08, yb, -d + 0.12], [x0 + 0.08, yb, 0], [x0, yc, 0], 'concreto', FAJA);
      cuad([x1, yc, -d], [x1 - 0.08, yb, -d + 0.12], [x1 - 0.08, yb, 0], [x1, yc, 0], 'concreto', FAJA);
    }
  }

  // Drain spouts on the front fascia
  for (const x of [3.2, 4.9, 8.5]) {
    caja(x - 0.05, x + 0.05, 12.72, 12.82, -1.0, -0.6, 'metal', 0x5b5d5e);
    caja(x - 0.09, x + 0.09, 12.67, 12.87, -0.65, -0.6, 'metal', 0x77797a);
  }

  // Street plate at the left corner
  aviso('frente', 0.6, 1.3, 3.15, 3.42, -0.03, 'Calle 92', {fondo: 0x174a3a, tinta: 0xffffff});
  caja(0.6, 1.3, 3.15, 3.42, -0.025, 0, 'metal', 0x174a3a);

  // LEFT SIDE, front wing: projecting boxes near the corner
  for (let f = 0; f < 4; f++) {
    const y = SILL[f];
    vent('izq', 1.3, 3.5, f, XL, 1, f > 0);
    vent('izq', 5.2, 6.9, f, XL, 1);
    if (f > 0) {
      caja(0.03, XL, y - 0.93, y - 0.05, 1.1, 3.7, 'concreto', MURO);
      caja(0, XL, y - 0.05, y, 1.07, 3.73, 'concreto', ALFEIZAR);
    }
    // recessed middle section
    if (f > 0) vent('izq', 11.0, 12.8, f, XM, 1);
    vent('izq', 8.8, 10.2, f, XM, 1);
    vent('izq', 14.2, 16.4, f, XM, 2);
    vent('izq', 17.6, 19.4, f, XM, 1);
    vent('izq', 20.4, 22.4, f, XM, 2);
    // rear wing
    vent('izq', 25.2, 27.4, f, XL, 2);
  }

  // Wooden entrance in the recessed side
  caja(2.12, XM, 0, 2.5, 10.9, 12.9, 'liso', 0xd8d9d7);
  caja(2.07, 2.12, 0.12, 2.38, 11.05, 11.88, 'liso', 0x8a4f2a);
  caja(2.07, 2.12, 0.12, 2.38, 11.92, 12.75, 'liso', 0x8a4f2a);
  caja(2.03, 2.07, 1.0, 1.3, 11.78, 11.82, 'metal', 0xc0b28a);
  caja(2.03, 2.07, 1.0, 1.3, 11.98, 12.02, 'metal', 0xc0b28a);
  caja(1.8, XM, 0, 0.12, 10.7, 13.1, 'concreto', 0x9c9c98);
  caja(1.8, XM, 2.65, 2.83, 10.6, 13.2, 'concreto', FAJA);

  // RIGHT SIDE
  const der = [[2.6, 4.4, 1], [6.4, 8.6, 2], [11.0, 12.6, 1], [15.0, 17.2, 2], [19.6, 21.4, 1], [24.4, 26.6, 2]];
  for (let f = 0; f < 4; f++) {
    for (const [a, b, t] of der) vent('der', a, b, f, XR, t);
  }

  // BACK
  for (let f = 0; f < 4; f++) {
    vent('fondo', 1.8, 3.9, f, ZB, 2);
    vent('fondo', 4.9, 6.5, f, ZB, 1);
    vent('fondo', 7.5, 9.1, f, ZB, 1);
    vent('fondo', 10.1, 12.2, f, ZB, 2);
  }
  caja(6.5, 7.5, 0, 2.2, ZB, ZB + 0.06, 'metal', 0x8d9192);
}
