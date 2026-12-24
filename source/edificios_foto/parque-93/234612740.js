export const medidas = { ancho: 36, fondo: 31, alto: 24.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb89d80, BR2 = 0xae9377, BRP = 0xc0a88f, SOF = 0x7a604c;
  const WOOD = 0x6e3b22, WOOD2 = 0x4a2615, DARK = 0x23262a, RAIL = 0xb5b0a2;
  const GL = 0x59646a, GLD = 0x2f373b, MAR = 0x4b4640, ROOF = 0x8b8378;
  const ZB = 29.5, ZW = 2.4;

  // ---------- main volumes ----------
  caja(0, 28, 0, 14.9, ZW, ZB, 'ladrillo', BR);
  caja(0.2, 27.8, 14.9, 18.2, 1.5, ZB, 'ladrillo', BR);
  caja(2.2, 25.6, 18.2, 19.3, 1.0, 22, 'ladrillo', BR);
  techo(2.4, 25.4, 1.2, 21.8, 19.32, 'concreto', ROOF);
  techo(0.4, 27.6, 22.1, 29.3, 18.22, 'concreto', ROOF);

  // central pier rising as a tower, with stepped flanks
  caja(12.9, 14.6, 0, 21.4, 0.9, 6.5, 'ladrillo', BRP);
  caja(11.9, 15.7, 0, 14.9, 1.65, 2.5, 'ladrillo', BR);
  // stepped rooftop volumes
  caja(14.6, 19.5, 19.2, 23.6, 7.5, 15, 'ladrillo', BR);
  caja(17.5, 27.6, 18.1, 24.4, 15, 28, 'ladrillo', BR2);
  caja(6, 17.5, 19.2, 21.6, 12, 21.5, 'ladrillo', BR);
  techo(14.8, 19.3, 7.7, 14.8, 23.62, 'concreto', ROOF);
  techo(17.7, 27.4, 15.2, 27.8, 24.39, 'concreto', ROOF);
  techo(6.2, 17.3, 12.2, 21.3, 21.62, 'concreto', ROOF);
  ventana('der', 9, 12.5, 21.9, 22.8, 19.5, {vidrio: GLD, marco: MAR, nx: 2});
  ventana('frente', 20.8, 25.4, 21.6, 23.2, 15, {vidrio: GLD, marco: MAR, nx: 3});
  ventana('der', 17, 21, 21.2, 23.2, 27.6, {vidrio: GLD, marco: MAR, nx: 3});
  ventana('der', 23, 26, 21.2, 23.2, 27.6, {vidrio: GLD, marco: MAR, nx: 2});
  ventana('frente', 7.5, 12, 19.7, 21.1, 12, {vidrio: GL, marco: MAR, nx: 3});
  ventana('fondo', 19, 22, 21.2, 23.2, 28, {vidrio: GLD, marco: MAR, nx: 2});
  ventana('fondo', 23.3, 26.3, 21.2, 23.2, 28, {vidrio: GLD, marco: MAR, nx: 2});

  // ---------- main facade: two bays of balconies ----------
  const bays = [
    { b0: 0, b1: 12.9, w: [[3.4, 7.6, 3], [8.4, 11.4, 2]], col: [7.6, 8.4] },
    { b0: 14.6, b1: 27.5, w: [[16.3, 19.7, 2], [20.4, 24.9, 3]], col: [19.7, 20.4] }
  ];
  bays.forEach((b, n) => {
    for (let k = 0; k < 5; k++) {
      const y = 2.8 + 3 * k, t = y + 1.12;
      // slab, soffit, parapets
      caja(b.b0, b.b1, y, y + 0.25, 0, ZW + 0.05, 'ladrillo', BR2);
      caja(b.b0 + 0.15, b.b1 - 0.15, y - 0.03, y, 0.15, ZW + 0.05, 'liso', SOF);
      caja(b.b0, b.b1, y + 0.25, t, 0, 0.22, 'ladrillo', BRP);
      caja(b.b0, b.b0 + 0.22, y + 0.25, t, 0.22, ZW + 0.05, 'ladrillo', BRP);
      caja(b.b1 - 0.22, b.b1, y + 0.25, t, 0.22, ZW + 0.05, 'ladrillo', BRP);
      if (k < 4) {
        baranda('frente', b.b0 + 0.3, b.b1 - 0.3, t, 0.11, {alto: 0.32, color: RAIL, cada: 1.6});
        if (n === 0) baranda('izq', 0.15, 2.2, t, b.b0 + 0.11, {alto: 0.32, color: RAIL, cada: 1});
        else baranda('der', 0.15, 2.2, t, b.b1 - 0.11, {alto: 0.32, color: RAIL, cada: 1});
        for (const w of b.w)
          ventana('frente', w[0], w[1], y + 0.3, y + 2.75, ZW, {vidrio: GL, marco: MAR, nx: w[2]});
        caja(b.col[0], b.col[1], y + 0.25, y + 3, 1.95, ZW + 0.05, 'ladrillo', BR);
      }
    }
    // sixth floor: solid wall with long recessed slots
    const u0 = n === 0 ? 0.2 : 14.6, u1 = n === 0 ? 12.9 : 27.8;
    caja(u0, u1, 14.9, 16.1, 1.0, 1.55, 'ladrillo', BR);
    caja(u0, u1, 16.85, 18.2, 1.0, 1.55, 'ladrillo', BR);
    caja(u0, b.w[0][0], 16.1, 16.85, 1.0, 1.55, 'ladrillo', BR);
    caja(b.col[0], b.col[1], 16.1, 16.85, 1.0, 1.55, 'ladrillo', BR);
    caja(b.w[1][1], u1, 16.1, 16.85, 1.0, 1.55, 'ladrillo', BR);
    for (const w of b.w)
      ventana('frente', w[0], w[1], 16.1, 16.85, 1.5, {vidrio: GLD, marco: MAR, nx: w[2], grosor: 0.05});
  });

  // ---------- ground floor ----------
  const porton = (a0, a1, y1, p) => {
    caja(a0, a1, 0, y1, p - 0.06, p + 0.05, 'liso', WOOD2);
    const n = Math.round((a1 - a0) / 0.17), s = (a1 - a0) / n;
    for (let i = 0; i < n; i++)
      caja(a0 + i * s + 0.03, a0 + (i + 1) * s - 0.04, 0.05, y1 - 0.05, p - 0.12, p - 0.05, 'liso', WOOD);
    caja(a0 - 0.08, a1 + 0.08, y1 - 0.02, y1 + 0.1, p - 0.14, p + 0.05, 'liso', WOOD);
  };
  // left: living-room glazing behind the garden
  ventana('frente', 3.2, 4.3, 0.75, 2.6, ZW, {vidrio: GLD, marco: MAR});
  ventana('frente', 5.0, 6.7, 0.75, 2.6, ZW, {vidrio: GLD, marco: MAR, nx: 2});
  ventana('frente', 8.1, 11.6, 0.6, 2.65, ZW, {vidrio: GLD, marco: WOOD, grosor: 0.14, nx: 4});
  caja(6.9, 7.7, 0, 2.8, 1.95, ZW + 0.05, 'ladrillo', BR);
  // entrance: slatted wood with central door
  porton(16.3, 17.5, 2.6, ZW);
  porton(17.65, 19.3, 2.6, ZW);
  porton(19.45, 20.2, 2.6, ZW);
  caja(16.45, 17.35, 1.35, 1.65, ZW - 0.16, ZW - 0.1, 'liso', 0x9a6a45);
  caja(18.9, 18.96, 0.9, 1.6, ZW - 0.2, ZW - 0.1, 'metal', RAIL);
  // garage in the main body and its corner pier
  porton(22.7, 26.4, 2.55, ZW);
  caja(26.55, 28, 0, 14.9, 1.6, ZW + 0.05, 'ladrillo', BRP);
  // wall lamps
  caja(12.4, 12.55, 2.2, 2.45, 1.5, 1.68, 'metal', DARK);
  caja(14.9, 15.05, 2.2, 2.45, 1.5, 1.68, 'metal', DARK);

  // garden wall with black picket fence
  caja(0, 13, 0, 0.6, -1.4, -1.1, 'ladrillo', BR2);
  caja(12.7, 13, 0, 0.6, -1.1, 0.95, 'ladrillo', BR2);
  caja(0, 12.7, 0, 0.45, -1.1, ZW + 0.05, 'liso', 0x4b5a34);
  caja(0, 13, 0.8, 0.86, -1.24, -1.2, 'metal', DARK);
  caja(0, 13, 2.0, 2.06, -1.24, -1.2, 'metal', DARK);
  for (let i = 0; i < 50; i++) {
    const x = 0.05 + i * 0.26;
    caja(x, x + 0.11, 0.55, 2.4, -1.32, -1.2, 'metal', DARK);
  }
  caja(12.8, 12.9, 0.55, 2.4, -1.2, 0.95, 'metal', DARK);
  for (let i = 0; i < 9; i++)
    caja(12.9, 12.96, 0.6, 2.4, -1.15 + i * 0.23, -1.03 + i * 0.23, 'metal', DARK);
  // planter between entrance and garage
  caja(20.4, 22.5, 0, 0.55, -1.4, ZW + 0.05, 'ladrillo', BR2);
  techo(20.6, 22.3, -1.2, 2.2, 0.57, 'liso', 0x4b5a34);

  // ---------- low garage wing with terrace ----------
  caja(28, 36, 0, 4.3, 3.0, ZB, 'ladrillo', BR);
  caja(28, 36, 4.3, 4.45, 2.95, 3.3, 'concreto', 0xb0a797);
  techo(28.05, 35.95, 3.3, ZB - 0.05, 4.32, 'concreto', 0x9a8d7e);
  porton(28.7, 34.6, 2.75, 3.0);
  caja(30.6, 30.75, 3.05, 3.3, 2.85, 3.02, 'metal', DARK);
  caja(28, 36, 4.6, 4.66, 3.12, 3.16, 'metal', DARK);
  caja(28, 36, 5.4, 5.46, 3.12, 3.16, 'metal', DARK);
  for (let i = 0; i < 32; i++)
    caja(28.05 + i * 0.25, 28.16 + i * 0.25, 4.4, 5.7, 3.06, 3.14, 'metal', DARK);
  baranda('der', 3.2, ZB - 0.1, 4.3, 35.9, {alto: 1.2, color: DARK, cada: 0.5});
  baranda('fondo', 28.1, 35.9, 4.3, ZB - 0.1, {alto: 1.2, color: DARK, cada: 0.5});

  // ---------- side facades ----------
  for (let k = 0; k < 5; k++) {
    const y = 3 + 3 * k;
    const pr = k === 4 ? 27.8 : 28, pl = k === 4 ? 0.2 : 0;
    const a = k === 0 ? 4.75 : y + 0.9, c = k === 4 ? 17.3 : y + 2.5;
    [[6, 8.4], [11, 14.5], [17, 20.5], [23.5, 26.5]].forEach(w => {
      ventana('der', w[0], w[1], a, c, pr, {vidrio: GL, marco: MAR, nx: 2});
    });
    [[8, 9.6], [15, 17.4], [22.5, 24.1]].forEach(w => {
      ventana('izq', w[0], w[1], y + 1, c, pl, {vidrio: GL, marco: MAR, nx: 2});
    });
  }

  // ---------- back facade ----------
  rejilla(1, 27, 3, 18, 6, 5, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.6, a1 - 0.6, y0 + 0.7, y0 + 2.5, ZB, {vidrio: GL, marco: MAR, nx: 3});
  });
  for (let k = 1; k < 6; k++)
    caja(0.2, 27.8, 3 * k - 0.15, 3 * k + 0.1, ZB - 0.05, ZB + 0.08, 'concreto', 0xa89a88);
  ventana('fondo', 3, 7, 0.4, 2.5, ZB, {vidrio: GLD, marco: MAR, nx: 4});
  ventana('fondo', 10, 14, 0.4, 2.5, ZB, {vidrio: GLD, marco: MAR, nx: 4});
  caja(20, 21.1, 0, 2.2, ZB - 0.05, ZB + 0.06, 'metal', 0x5a544c);
}
