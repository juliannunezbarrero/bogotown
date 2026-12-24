export const medidas = { ancho: 36.3, fondo: 39.8, alto: 35.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb4926c, CREAM = 0xc8bda0, GREY = 0xa9a69c, DARK = 0x25282b;
  const GLASS = 0x8d9ba3, FRAME = 0x33363a, RED = 0xa3262b, ORANGE = 0xa86a48;
  const X0 = 0.15, XT = 28.15, X1 = 36.15, B = 4;   // tower ends at XT, low wing at X1
  const ZR = 1.2, ZM = 20, ZB = 39.65, XB = 14.15;
  const PB = 3.8, FH = 2.85;
  const fy = i => PB + FH * (i - 1);                // floor level of storey i (1 = first above ground)
  const TOP = fy(11), WING = fy(7), BACK = fy(9);
  const BAL = 5;                                    // recessed balcony bay
  const xb = i => X0 + B * i;

  // ---------- main volumes ----------
  caja(X0, XT, 0, TOP, ZR, ZM, 'ladrillo', BRICK);
  caja(XT, X1, 0, WING, ZR, ZM, 'ladrillo', BRICK);
  caja(X0, XB, 0, BACK, ZM, ZB, 'concreto', GREY);

  // front layer, leaving the balcony bay and the top right corner recessed
  caja(X0, xb(BAL), PB, TOP, 0, ZR, 'ladrillo', BRICK);
  caja(xb(BAL + 1), XT, PB, fy(10), 0, ZR, 'ladrillo', BRICK);
  caja(XT, X1, 0, WING, 0, ZR, 'ladrillo', BRICK);

  // grey concrete skin on the left side wall
  pano('izq', 0, ZM, PB, TOP, X0 - 0.02, 'concreto', GREY);
  pano('izq', ZR, ZM, 0, PB, X0 - 0.02, 'concreto', GREY);

  // ---------- ground floor ----------
  caja(X0, X1, 3.2, PB + 0.12, -0.45, ZR, 'liso', CREAM);
  caja(X0, X0 + 0.7, 0, 3.2, 0, ZR, 'liso', CREAM);
  for (const c of [2, 3, 4, 5]) caja(xb(c) - 0.2, xb(c) + 0.2, 0, 3.2, 0.1, ZR, 'ladrillo', BRICK);
  caja(XT - 0.35, XT, 0, 3.2, 0, ZR, 'ladrillo', BRICK);

  const SG = 0x39444a;
  ventana('frente', 0.95, 5.1, 0.25, 3.1, ZR, {vidrio: SG, marco: DARK, nx: 3});
  ventana('frente', 5.2, 7.85, 0.03, 3.1, ZR, {vidrio: 0x2d363b, marco: DARK, nx: 2, saliente: 0.1});
  caja(6.35, 6.42, 0.9, 1.7, ZR - 0.16, ZR, 'metal', 0xc5c8ca);
  caja(6.63, 6.70, 0.9, 1.7, ZR - 0.16, ZR, 'metal', 0xc5c8ca);
  for (let i = 2; i < 5; i++)
    ventana('frente', xb(i) + 0.25, xb(i + 1) - 0.25, 0.25, 3.1, ZR, {vidrio: SG, marco: DARK, nx: 2});
  aviso('frente', 1.3, 4.8, 1.5, 2.25, ZR - 0.12, 'PARABELLA', {fondo: 0x30393e, tinta: 0xdfe3e4});
  aviso('frente', 8.6, 11.7, 1.5, 2.25, ZR - 0.12, 'PARABELLA', {fondo: 0x30393e, tinta: 0xdfe3e4});
  caja(0.95, 5.0, 0, 0.45, 0.45, ZR, 'ladrillo', ORANGE);
  caja(8.5, 11.8, 0, 0.45, 0.45, ZR, 'ladrillo', ORANGE);
  caja(12.5, 15.8, 0, 0.45, 0.45, ZR, 'ladrillo', ORANGE);

  // louvred garage gate
  pano('frente', 20.4, 27.75, 0, 3.15, ZR - 0.04, 'metal', 0x202327);
  for (let k = 0; k < 12; k++)
    caja(20.4, 27.75, 0.15 + k * 0.25, 0.26 + k * 0.25, ZR - 0.12, ZR, 'metal', 0x34383d);
  for (const x of [20.4, 24.03, 27.65])
    caja(x, x + 0.1, 0, 3.2, ZR - 0.16, ZR, 'metal', 0x191b1e);
  pano('frente', 23.0, 23.5, 1.5, 2.0, ZR - 0.17, 'liso', 0xd8ae35);
  caja(22.95, 23.55, 1.45, 2.05, ZR - 0.165, ZR, 'metal', DARK);

  // right part: brick wall, high windows and low planters
  ventana('frente', 28.9, 31.4, 1.9, 2.9, 0, {vidrio: SG, marco: FRAME, nx: 3});
  ventana('frente', 32.9, 35.4, 1.9, 2.9, 0, {vidrio: SG, marco: FRAME, nx: 3});
  caja(28.6, 32.2, 0, 0.65, -0.9, 0, 'ladrillo', BRICK);
  caja(32.2, 34.2, 0, 1.0, -0.9, 0, 'ladrillo', BRICK);
  caja(32.2, 34.2, 1.0, 1.08, -0.95, 0, 'liso', CREAM);
  pano('frente', 32.5, 33.9, 0.2, 0.8, -0.92, 'metal', DARK);
  caja(34.2, 35.9, 0, 0.55, -0.9, 0, 'ladrillo', BRICK);

  // ---------- main facade ----------
  for (let f = 1; f <= 10; f++) {
    const y = fy(f);
    if (f > 1) {
      const xe = f <= 7 ? X1 : XT;
      caja(X0, xe, y - 0.2, y + 0.14, -0.12, ZR, 'liso', CREAM);
    }
    for (let i = 0; i < 9; i++) {
      if (i > 6 && f > 6) continue;
      const a = xb(i), y0 = y + 0.28, y1 = y + 2.4;
      const rec = i === BAL || (f === 10 && i === 6);
      if (rec) {
        ventana('frente', a + 0.35, a + B - 0.35, y + 0.16, y1, ZR, {vidrio: 0x66757d, marco: FRAME, nx: 3});
        if (f < 10) baranda('frente', a, a + B, y + 0.14, 0.02, {alto: 0.95, color: DARK, cada: 0.3});
      } else if (i === 0) {
        ventana('frente', a + 0.75, a + 1.55, y0, y1, 0, {vidrio: GLASS, marco: FRAME, ny: 2});
        ventana('frente', a + 2.05, a + 3.8, y0, y1, 0, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 2});
      } else {
        ventana('frente', a + 0.65, a + 3.35, y0, y1, 0, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 2});
      }
    }
  }
  // cream vertical framing
  caja(X0, X0 + 0.5, PB, TOP, -0.1, 0, 'liso', CREAM);
  caja(xb(BAL) - 0.3, xb(BAL), PB, TOP, -0.1, 0, 'liso', CREAM);
  caja(xb(BAL + 1), xb(BAL + 1) + 0.3, PB, fy(10), -0.1, 0, 'liso', CREAM);
  caja(X1 - 0.35, X1, PB, WING, -0.1, 0, 'liso', CREAM);

  // recessed corner terrace on the top storey
  baranda('frente', xb(BAL), XT, fy(10) + 0.14, -0.05, {alto: 1.0, color: DARK, cada: 0.3});
  baranda('der', -0.05, ZR, fy(10) + 0.14, XT - 0.05, {alto: 1.0, color: DARK, cada: 0.3});
  caja(XT - 0.3, XT, fy(10), TOP, 0, 0.3, 'liso', CREAM);

  // ---------- left side (visible above the neighbour) ----------
  for (let f = 5; f <= 10; f++) {
    const y = fy(f);
    for (let k = 0; k < 4; k++) {
      const z = 2 + k * 4.5;
      ventana('izq', z, z + 2.4, y + 0.4, y + 2.4, X0 - 0.02, {vidrio: GLASS, marco: 0xd0d0ca, nx: 2});
    }
    if (f <= 8) for (let k = 0; k < 4; k++) {
      const z = 21.6 + k * 4.5;
      ventana('izq', z, z + 2, y + 0.6, y + 2.3, X0, {vidrio: GLASS, marco: 0xd0d0ca, nx: 2});
    }
  }

  // ---------- right side ----------
  for (let f = 1; f <= 10; f++) {
    const y = fy(f), low = f <= 6, p = low ? X1 : XT;
    for (let k = 0; k < 3; k++) {
      const z = 3 + k * 5.6;
      ventana('der', z, z + 2.3, y + 0.5, y + 2.35, p, {vidrio: GLASS, marco: FRAME, nx: 2});
    }
    if (f > 1) caja(p - 0.1, p + 0.06, y - 0.15, y + 0.1, 0, ZM, 'liso', CREAM);
  }

  // ---------- back and inner side of the rear wing ----------
  for (let f = 1; f <= 10; f++) {
    const y = fy(f);
    for (let k = 0; k < 5; k++) {
      const x = 15.4 + k * 4.2;
      if (f > 6 && x + 2.2 > XT) continue;
      ventana('fondo', x, x + 2.2, y + 0.6, y + 2.3, ZM, {vidrio: GLASS, marco: FRAME});
    }
    if (f <= 8) {
      for (let k = 0; k < 3; k++) {
        const x = 1.5 + k * 4.2;
        ventana('fondo', x, x + 2.4, y + 0.6, y + 2.3, ZB, {vidrio: GLASS, marco: FRAME});
        const z = 22.5 + k * 5.6;
        ventana('der', z, z + 2.4, y + 0.6, y + 2.3, XB, {vidrio: GLASS, marco: FRAME});
      }
    }
  }

  // ---------- roofs ----------
  const parapet = (a, b, c, d, y, h) => {
    caja(a, b, y, y + h, c, c + 0.2, 'liso', CREAM);
    caja(a, b, y, y + h, d - 0.2, d, 'liso', CREAM);
    caja(a, a + 0.2, y, y + h, c + 0.2, d - 0.2, 'liso', CREAM);
    caja(b - 0.2, b, y, y + h, c + 0.2, d - 0.2, 'liso', CREAM);
  };
  caja(X0, XT, TOP - 0.25, TOP + 0.15, -0.15, ZM, 'liso', CREAM);
  parapet(X0, XT, -0.15, ZM, TOP + 0.15, 0.6);
  techo(X0 + 0.2, XT - 0.2, 0.05, ZM - 0.2, TOP + 0.17, 'concreto', 0x8b8880);
  baranda('frente', 20.5, XT, TOP + 0.75, -0.05, {alto: 0.5, color: DARK, cada: 0.5});

  // red penthouse volume
  caja(9.5, 20.2, TOP + 0.15, 35.4, 1.6, 10.5, 'liso', RED);
  caja(9.4, 20.3, 35.4, 35.6, 1.5, 10.6, 'liso', 0x8c2025);
  ventana('fondo', 11, 14, TOP + 0.9, TOP + 2.5, 10.5, {vidrio: GLASS, marco: FRAME, nx: 2});
  caja(3, 7, TOP + 0.15, TOP + 2.4, 12, 17, 'concreto', GREY);

  // terrace over the lower right wing
  caja(XT, X1, WING - 0.2, WING + 0.14, -0.12, ZM, 'liso', CREAM);
  techo(XT, X1, 0, ZM, WING + 0.16, 'concreto', 0x94867a);
  caja(XT, X1, WING + 0.14, WING + 0.5, -0.12, 0.08, 'liso', CREAM);
  caja(X1 - 0.2, X1, WING + 0.14, WING + 0.5, 0.08, ZM, 'liso', CREAM);
  caja(XT, X1 - 0.2, WING + 0.14, WING + 0.5, ZM - 0.2, ZM, 'liso', CREAM);
  baranda('frente', XT, X1, WING + 0.5, -0.02, {alto: 0.6, color: DARK, cada: 0.4});
  baranda('der', 0, ZM, WING + 0.5, X1 - 0.1, {alto: 0.6, color: DARK, cada: 0.6});

  // rear wing roof
  parapet(X0, XB, ZM, ZB, BACK, 0.7);
  techo(X0 + 0.2, XB - 0.2, ZM + 0.2, ZB - 0.2, BACK + 0.03, 'concreto', 0x8b8880);
}
