export const medidas = { ancho: 13.0, fondo: 9.0, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xdedfdc, MURO2 = 0xc9cac7, ZOC = 0x8b8a86, TEJA = 0x8a8784, TEJA2 = 0x74716e;
  const BLANCO = 0xeeeeea, OSC = 0x3a3d40, VID = 0x35424c, PUERTA = 0x5b4636, PORTON = 0x6d7173;
  const XR = 12.9, ZB = 8.9, YE = 5.6, YC = 7.3, ZC = 4.5;
  const yT = z => z <= ZC ? YE + (YC - YE) * z / ZC : YC - (YC - YE) * (z - ZC) / (9 - ZC);

  // Massing: two wings joined by a recessed centre
  caja(0, 6.3, 0, YE, 0, 5.1, 'liso', MURO);
  caja(0, 6.1, 0, YE, 5.1, ZB, 'liso', MURO);
  caja(6.3, 8.5, 0, YE, 0.9, 5.1, 'liso', MURO2);
  caja(8.5, XR, 0, YE, 0.1, 5.1, 'liso', MURO);
  caja(9.7, XR, 0, YE, 5.1, ZB, 'liso', MURO);

  // Pitched roof
  inclinado(0, XR, yT(-0.4), -0.4, YC, ZC, 'liso', TEJA);
  inclinado(0, 6.1, YC, ZC, YE, 9, 'liso', TEJA);
  inclinado(6.1, 9.7, YC, ZC, yT(5.1), 5.1, 'liso', TEJA);
  inclinado(9.7, XR, YC, ZC, YE, 9, 'liso', TEJA);
  // Sheet joints
  for (let i = 1; i < 16; i++) {
    const x = i * XR / 16;
    inclinado(x - 0.03, x + 0.03, yT(-0.4) + 0.02, -0.4, YC + 0.02, ZC, 'liso', TEJA2);
    const zf = (x > 6.1 && x < 9.7) ? 5.1 : 9;
    inclinado(x - 0.03, x + 0.03, YC + 0.02, ZC, yT(zf) + 0.02, zf, 'liso', TEJA2);
  }
  caja(0, XR, YC - 0.08, YC + 0.07, ZC - 0.14, ZC + 0.14, 'liso', TEJA2);

  // Gable ends and the walls around the rear patio
  for (const x of [0, XR]) {
    cuad([x, YE, 0], [x, YE, 9], [x, YC, ZC], [x, yT(2.25), 2.25], 'liso', MURO);
  }
  for (const x of [6.1, 9.7]) {
    cuad([x, YE, 5.1], [x, YE, 9], [x, yT(7), 7], [x, yT(5.1), 5.1], 'liso', MURO2);
  }
  pano('fondo', 6.1, 9.7, YE, yT(5.1), 5.1, 'liso', MURO2);

  // Eaves, fascia and gutters
  caja(0, XR, 5.3, 5.44, -0.4, 0.95, 'liso', BLANCO);
  caja(0, XR, 5.3, 5.46, -0.47, -0.4, 'metal', OSC);
  caja(0, 6.1, 5.42, 5.6, 8.85, 9, 'metal', OSC);
  caja(9.7, XR, 5.42, 5.6, 8.85, 9, 'metal', OSC);

  // Chimney
  caja(4.7, 5.4, 6.2, 7.75, 5.4, 6.0, 'ladrillo', 0x8d6251);
  caja(4.62, 5.48, 7.75, 7.9, 5.32, 6.08, 'concreto', ZOC);

  // Plinth and floor band
  caja(0, 0.5, 0, 0.45, -0.05, 0, 'concreto', ZOC);
  caja(3.4, 6.3, 0, 0.45, -0.05, 0, 'concreto', ZOC);
  caja(8.5, 9.9, 0, 0.45, 0.05, 0.1, 'concreto', ZOC);
  caja(12.7, XR, 0, 0.45, 0.05, 0.1, 'concreto', ZOC);
  caja(0, 6.3, 2.7, 2.92, -0.1, 0, 'liso', BLANCO);
  caja(8.5, XR, 2.7, 2.92, 0, 0.1, 'liso', BLANCO);

  // Garage doors
  const porton = (a, b, p) => {
    caja(a, b, 0, 2.35, p - 0.04, p, 'metal', PORTON);
    for (let k = 1; k < 6; k++) caja(a, b, k * 0.39 - 0.02, k * 0.39 + 0.02, p - 0.07, p - 0.04, 'metal', OSC);
    caja(a - 0.1, b + 0.1, 2.35, 2.47, p - 0.1, p, 'liso', BLANCO);
  };
  porton(0.5, 3.3, 0);
  porton(10.0, 12.6, 0.1);

  // Windows with sills
  const vent = (cara, a, b, y0, y1, p, nx, ny) => {
    ventana(cara, a, b, y0, y1, p, { vidrio: VID, marco: BLANCO, nx: nx, ny: ny });
    const s = cara === 'frente' ? -1 : 1;
    caja(a - 0.08, b + 0.08, y0 - 0.1, y0, Math.min(p, p + s * 0.1), Math.max(p, p + s * 0.1), 'concreto', MURO2);
  };
  const reja = (a, b, y0, y1, p) => {
    for (let x = a + 0.1; x < b; x += 0.2) caja(x - 0.012, x + 0.012, y0, y1, p - 0.1, p - 0.05, 'metal', OSC);
    caja(a, b, y0, y0 + 0.04, p - 0.1, p, 'metal', OSC);
    caja(a, b, y1 - 0.04, y1, p - 0.1, p, 'metal', OSC);
  };
  // Left wing
  vent('frente', 3.8, 5.8, 0.95, 2.3, 0, 3, 1);
  reja(3.8, 5.8, 0.95, 2.3, 0);
  vent('frente', 0.6, 2.7, 3.6, 4.95, 0, 3, 1);
  vent('frente', 3.6, 5.7, 3.6, 4.95, 0, 3, 1);
  // Right wing
  vent('frente', 8.8, 9.6, 0.95, 2.3, 0.1, 1, 2);
  reja(8.8, 9.6, 0.95, 2.3, 0.1);
  vent('frente', 8.95, 10.3, 3.6, 4.95, 0.1, 2, 1);
  vent('frente', 10.95, 12.4, 3.6, 4.95, 0.1, 2, 1);

  // Recessed entrance
  caja(6.3, 8.5, 0, 0.15, 0.3, 0.9, 'concreto', ZOC);
  caja(6.6, 7.55, 0.15, 2.3, 0.84, 0.9, 'liso', PUERTA);
  caja(7.38, 7.44, 1.1, 1.3, 0.79, 0.84, 'metal', 0xc0c0bc);
  ventana('frente', 7.65, 8.2, 0.3, 2.3, 0.9, { vidrio: VID, marco: BLANCO, nx: 1, ny: 3 });
  caja(6.3, 8.5, 2.6, 2.78, 0.1, 0.9, 'concreto', MURO2);
  vent('frente', 6.7, 8.1, 3.6, 4.95, 0.9, 2, 1);

  // Back facade
  vent('fondo', 0.7, 2.4, 3.6, 4.9, ZB, 2, 1);
  vent('fondo', 3.6, 5.3, 3.6, 4.9, ZB, 2, 1);
  vent('fondo', 0.7, 2.4, 1.0, 2.3, ZB, 2, 1);
  caja(3.8, 4.7, 0, 2.15, ZB, 8.95, 'metal', PORTON);
  vent('fondo', 10.4, 12.2, 3.6, 4.9, ZB, 2, 1);
  vent('fondo', 10.4, 12.2, 1.0, 2.3, ZB, 2, 1);
  vent('fondo', 7.0, 8.8, 3.6, 4.9, 5.1, 2, 1);
  ventana('fondo', 6.8, 9.0, 0.1, 2.3, 5.1, { vidrio: VID, marco: BLANCO, nx: 3, ny: 1 });
  // Patio-side windows
  ventana('der', 6.3, 7.5, 3.6, 4.9, 6.1, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('izq', 6.3, 7.5, 3.6, 4.9, 9.7, { vidrio: VID, marco: BLANCO, nx: 2 });

  // Downpipes in the entrance recess
  caja(6.3, 6.38, 0, 5.3, 0.8, 0.9, 'metal', MURO2);
  caja(8.42, 8.5, 0, 5.3, 0.8, 0.9, 'metal', MURO2);
}
