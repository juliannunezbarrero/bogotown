export const medidas = { ancho: 33.5, fondo: 17.8, alto: 20.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8916f, DARK = 0x4f4440, LIGHT = 0xc5cabf, SLAB = 0x5a4e49;
  const GLASS = 0x8499a3, DGLASS = 0x4d5a61, FRAME = 0xdcdcd6, BLACK = 0x26272a;
  const RAIL = 0xa9c4bc, GREEN = 0x5f8a5c, ROOF = 0x8d8a84;
  const L = [0, 3.2, 6.1, 9.0, 11.9, 14.8];
  const TOP = 17.7, PAR = 18.4;
  const X0 = 1.5, X1 = 30.1, ZB = 13.7, ZR = 16.7, RX = 27.0;
  const B0 = 14, B1 = 21.5, R = 1.6;

  // ---------- main volumes ----------
  caja(X0, X1, 0, TOP, R, ZB, 'ladrillo', BRICK);
  caja(X0, RX, 0, TOP, ZB, ZR, 'ladrillo', BRICK);
  // front layer, leaving the balcony bay and the terrace recessed
  caja(X0, X1, 0, L[1], 0, R, 'ladrillo', BRICK);
  caja(X0, 8, L[1], L[2], 0, R, 'ladrillo', BRICK);
  caja(X0, B0, L[2], TOP, 0, R, 'ladrillo', BRICK);
  caja(B1, X1, L[1], TOP, 0, R, 'ladrillo', BRICK);
  caja(B0, B1, 17.2, TOP, 0, R, 'ladrillo', BRICK);

  // oblique light-coloured party wall on the right
  const wx = 33.35;
  cuad([X1, 0, 0], [wx, 0, ZB], [wx, PAR, ZB], [X1, PAR, 0], 'liso', LIGHT);
  cuad([X1, 0, ZB], [wx, 0, ZB], [wx, PAR, ZB], [X1, PAR, ZB], 'ladrillo', BRICK);
  cuad([X1 - 0.1, TOP + 0.01, 0.1], [X1, TOP + 0.01, 0.1], [wx, TOP + 0.01, ZB], [X1 - 0.1, TOP + 0.01, ZB], 'concreto', ROOF);

  // ---------- roof and parapets ----------
  techo(X0 + 0.25, X1, 0.25, ZB, TOP + 0.02, 'concreto', ROOF);
  techo(X0 + 0.25, RX - 0.25, ZB, ZR - 0.25, TOP + 0.02, 'concreto', ROOF);
  caja(X0, X1, TOP, PAR, 0, 0.25, 'ladrillo', BRICK);
  caja(X0, X0 + 0.25, TOP, PAR, 0.25, ZR, 'ladrillo', BRICK);
  caja(X0 + 0.25, RX, TOP, PAR, ZR - 0.25, ZR, 'ladrillo', BRICK);
  caja(RX - 0.25, RX, TOP, PAR, ZB, ZR - 0.25, 'ladrillo', BRICK);
  caja(RX, X1, TOP, PAR, ZB - 0.25, ZB, 'ladrillo', BRICK);
  caja(X0, X1, PAR, PAR + 0.07, -0.05, 0.3, 'concreto', 0xb5a890);
  baranda('frente', X0 + 0.2, X1 - 0.2, PAR + 0.07, 0.15, { alto: 0.6, color: 0x9a9c9c, cada: 2.2 });

  // stair / lift housing
  caja(11, 16.5, TOP, 20.5, 7, 12, 'ladrillo', BRICK);
  caja(10.9, 16.6, 20.5, 20.6, 6.9, 12.1, 'concreto', ROOF);
  ventana('frente', 12, 14, 18.5, 19.8, 7, { vidrio: DGLASS, marco: BLACK, nx: 2 });
  pano('der', 8.5, 9.5, TOP, 19.8, 16.52, 'metal', 0x6b6e70);
  // dark glazed penthouse next to the light side wall
  caja(26.2, 30, TOP, 19.3, 3.5, 9, 'liso', DARK);
  ventana('der', 3.8, 8.7, 18.3, 19.2, 30, { vidrio: DGLASS, marco: BLACK, nx: 4 });
  ventana('frente', 26.5, 29.7, 18.2, 19.2, 3.5, { vidrio: DGLASS, marco: BLACK, nx: 3 });
  inclinado(26.2, 30, 19.31, 3.5, 19.9, 9, 'vidrio', DGLASS);
  cuad([26.2, 19.3, 9], [30, 19.3, 9], [30, 19.9, 9], [26.2, 19.9, 9], 'liso', DARK);
  cuad([30, 19.3, 3.5], [30, 19.3, 9], [30, 19.9, 9], [30, 19.31, 3.5], 'vidrio', DGLASS);
  cuad([26.2, 19.3, 3.5], [26.2, 19.3, 9], [26.2, 19.9, 9], [26.2, 19.31, 3.5], 'vidrio', DGLASS);

  // ---------- projecting dark panels ----------
  const P = -0.6;
  caja(X0, B0, 5.75, 14.8, P, 0, 'liso', DARK);
  caja(B1, 29.7, 2.9, 6.3, P, 0, 'liso', DARK);
  // panel joints
  for (let k = 3; k < 5; k++) {
    pano('frente', X0, B0, L[k] - 0.03, L[k] + 0.01, P - 0.01, 'liso', 0x3c3431);
  }

  // left windows: two columns on storeys 3 to 6
  for (let k = 2; k < 6; k++) {
    const p = k === 5 ? 0 : P;
    ventana('frente', 2.5, 6.9, L[k] + 0.55, L[k] + 2.4, p, { vidrio: GLASS, marco: FRAME, nx: 3, ny: 2 });
    ventana('frente', 8.3, 12.7, L[k] + 0.55, L[k] + 2.4, p, { vidrio: GLASS, marco: FRAME, nx: 3, ny: 2 });
  }
  // storey 2: left window and the big one in the right dark panel
  ventana('frente', 2.8, 6.8, L[1] + 0.55, L[1] + 2.3, 0, { vidrio: GLASS, marco: FRAME, nx: 3, ny: 2 });
  ventana('frente', 22.5, 28, L[1] + 0.5, L[1] + 2.5, P, { vidrio: GLASS, marco: FRAME, nx: 4, ny: 3 });

  // ---------- recessed balcony bay ----------
  for (let k = 2; k < 6; k++) {
    caja(B0, B1, L[k] - 0.35, L[k], P, R, 'liso', SLAB);
    baranda('frente', B0 + 0.05, B1 - 0.05, L[k], P + 0.06, { alto: 1.0, color: 0xb9bdbb, vidrio: k === 2 ? GREEN : RAIL });
    baranda('izq', P + 0.06, 0, L[k], B0 + 0.06, { alto: 1.0, color: 0xb9bdbb, vidrio: RAIL });
    baranda('der', P + 0.06, 0, L[k], B1 - 0.06, { alto: 1.0, color: 0xb9bdbb, vidrio: RAIL });
    if (k < 5) caja(B0, B1, L[k], L[k + 1] - 0.35, R - 0.1, R, 'liso', DARK);
    const q = k < 5 ? R - 0.1 : R;
    ventana('frente', B0 + 0.4, B0 + 4.7, L[k] + 0.05, L[k] + 2.3, q, { vidrio: DGLASS, marco: FRAME, nx: 3 });
    ventana('frente', B0 + 5.2, B1 - 0.4, L[k] + 0.7, L[k] + 2.3, q, { vidrio: DGLASS, marco: FRAME, nx: 2 });
  }
  // planting behind the storey 3 balustrade
  caja(B0 + 0.5, B1 - 0.5, L[2], L[2] + 0.8, -0.4, -0.05, 'liso', 0x4c6b3a);

  // storey 2: long terrace
  caja(8, B1, 2.9, L[1], P, 0, 'liso', SLAB);
  baranda('frente', 8.05, B1 - 0.05, L[1], P + 0.06, { alto: 1.0, color: 0xb9bdbb, vidrio: RAIL });
  baranda('izq', P + 0.06, 0, L[1], 8.06, { alto: 1.0, color: 0xb9bdbb, vidrio: RAIL });
  ventana('frente', 8.5, 12.6, L[1] + 0.05, L[1] + 2.35, R, { vidrio: DGLASS, marco: FRAME, nx: 3 });
  ventana('frente', 13.6, 17.3, L[1] + 0.05, L[1] + 2.35, R, { vidrio: DGLASS, marco: FRAME, nx: 3 });
  ventana('frente', 18, 21.1, L[1] + 0.05, L[1] + 2.35, R, { vidrio: DGLASS, marco: FRAME, nx: 2 });
  caja(12.9, 13.3, L[1], 5.75, 0, 0.4, 'liso', DARK);

  // ---------- ground floor ----------
  caja(X0, X1, 0, 0.25, -0.06, 0, 'concreto', 0x77706a);
  // black garage gate
  pano('frente', 2.3, 7.5, 0.02, 2.65, -0.08, 'metal', BLACK);
  for (let i = 0; i <= 13; i++) {
    const x = 2.3 + i * 0.4 - (i === 13 ? 0.06 : 0);
    caja(x, x + 0.06, 0.02, 2.65, -0.13, 0, 'metal', 0x3a3b3e);
  }
  caja(2.3, 7.5, 2.65, 2.8, -0.14, 0, 'metal', BLACK);
  // pedestrian entrance
  ventana('frente', 8.6, 11.2, 0.05, 2.6, -0.07, { vidrio: DGLASS, marco: BLACK, nx: 2 });
  caja(9.98, 10.04, 0.9, 1.6, -0.17, 0, 'metal', 0xb8b8b4);
  // glazed fronts between brick piers
  ventana('frente', 12.4, 16.4, 0.3, 2.65, -0.02, { vidrio: DGLASS, marco: BLACK, nx: 3 });
  ventana('frente', 17.2, 21.2, 0.3, 2.65, -0.02, { vidrio: DGLASS, marco: BLACK, nx: 3 });
  ventana('frente', 22.4, 28.4, 0.3, 2.65, -0.02, { vidrio: DGLASS, marco: BLACK, nx: 4 });

  // ---------- back facade (inferred) ----------
  for (let k = 0; k < 6; k++) {
    rejilla(X0 + 0.6, RX - 0.6, L[k] + 0.8, L[k] + 2.4, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZR, { vidrio: GLASS, marco: FRAME, nx: 3 });
    }, { margenX: 0.9, margenY: 0 });
    if (k > 0) {
      pano('fondo', X0, RX, L[k] - 0.2, L[k], ZR + 0.01, 'concreto', 0x8f8472);
      ventana('fondo', 28, 31.5, L[k] + 0.8, L[k] + 2.4, ZB, { vidrio: GLASS, marco: FRAME, nx: 2 });
    }
  }

  // ---------- left side: party wall with slab lines and small service windows ----------
  for (let k = 1; k < 6; k++) {
    pano('izq', 0, ZR, L[k] - 0.2, L[k], X0 - 0.01, 'concreto', 0x8f8472);
  }
  for (let k = 4; k < 6; k++) {
    ventana('izq', 6, 7.4, L[k] + 1.1, L[k] + 2.2, X0, { vidrio: GLASS, marco: FRAME });
    ventana('izq', 10.5, 11.9, L[k] + 1.1, L[k] + 2.2, X0, { vidrio: GLASS, marco: FRAME });
  }
}
