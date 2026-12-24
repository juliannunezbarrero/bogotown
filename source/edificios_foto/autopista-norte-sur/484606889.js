export const medidas = { ancho: 10, fondo: 19.3, alto: 6.7 };

export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d4d2, GRIS = 0xa9adad, ZOCALO = 0x85898a;
  const TEJA = 0xa8705f, TEJA2 = 0x8c594b, OSCURO = 0x2b2d30;
  const VID = 0x46525a, LAMINA = 0x777d80;
  const E = 5.3;            // eave height
  const M = 2.7;            // level between floors
  const X0 = 0.25, X1 = 9.75, W0 = 6.3;
  const ZF = 7.6, ZB = 16.8;

  // ---------- Volumes ----------
  caja(X0, X1, 0, M, ZF, ZB, 'liso', GRIS);
  caja(X0, X1, M, E, ZF, ZB, 'liso', BLANCO);
  caja(W0, X1, 0, M, 0, ZF, 'liso', GRIS);
  caja(W0, X1, M, E, 0, ZF, 'liso', BLANCO);
  // low rear annex
  caja(X0, 6.5, 0, 2.6, ZB, 18.2, 'liso', GRIS);
  caja(X0 - 0.1, 6.6, 2.6, 2.72, ZB, 18.3, 'concreto', LAMINA);

  // plinths
  caja(W0 - 0.04, X1 + 0.04, 0, 0.35, -0.04, ZF, 'concreto', ZOCALO);
  caja(X0 - 0.04, X1 + 0.04, 0, 0.35, ZF - 0.04, ZB + 0.04, 'concreto', ZOCALO);

  // ---------- Main gabled roof, ridge parallel to the street ----------
  const zA = 7.36, zR = 12.2, zC = 17.0, yE = E + 0.08, yR = 6.55;
  const yMain = z => z <= zR ? yE + (yR - yE) * (z - zA) / (zR - zA)
                             : yR - (yR - yE) * (z - zR) / (zC - zR);
  cuad([0.03, yE, zA], [9.97, yE, zA], [9.97, yR, zR], [0.03, yR, zR], 'liso', TEJA);
  cuad([0.03, yR, zR], [9.97, yR, zR], [9.97, yE, zC], [0.03, yE, zC], 'liso', TEJA);
  caja(0.03, 9.97, yR - 0.06, yR + 0.08, zR - 0.12, zR + 0.12, 'liso', TEJA2);
  // gable walls
  for (const x of [X0, X1]) {
    cuad([x, E, ZF], [x, E, ZB], [x, yMain(ZB), ZB], [x, yMain(ZF), ZF], 'liso', BLANCO);
    cuad([x, yMain(ZF), ZF], [x, yMain(ZB), ZB], [x, yR, zR], [x, yR, zR], 'liso', BLANCO);
  }

  // ---------- Front wing roof, low slope running into the main one ----------
  const wA = -0.35, wB = 10.2, yB = yMain(wB);
  const yWing = z => yE + (yB - yE) * (z - wA) / (wB - wA);
  cuad([6.08, yE, wA], [9.97, yE, wA], [9.97, yB, wB], [6.08, yB, wB], 'liso', TEJA);
  for (const x of [W0, X1]) {
    cuad([x, E, 0], [x, E, wB], [x, yB, wB], [x, yWing(0), 0], 'liso', BLANCO);
  }

  // tile courses
  for (let i = 0; i <= 32; i++) {
    const x = 0.06 + i * 0.3;
    cuad([x, yE + 0.02, zA], [x + 0.08, yE + 0.02, zA],
         [x + 0.08, yR + 0.02, zR], [x, yR + 0.02, zR], 'liso', TEJA2);
    cuad([x, yR + 0.02, zR], [x + 0.08, yR + 0.02, zR],
         [x + 0.08, yE + 0.02, zC], [x, yE + 0.02, zC], 'liso', TEJA2);
  }
  for (let i = 0; i <= 12; i++) {
    const x = 6.12 + i * 0.31;
    cuad([x, yE + 0.02, wA], [x + 0.08, yE + 0.02, wA],
         [x + 0.08, yB + 0.02, wB], [x, yB + 0.02, wB], 'liso', TEJA2);
  }

  // eaves: soffits, fascias and gutters
  caja(6.08, 9.97, E - 0.06, E + 0.06, wA, 0.02, 'liso', 0xbfc0bd);
  caja(6.08, 9.97, E - 0.02, E + 0.09, wA - 0.08, wA, 'metal', 0x6b5a55);
  caja(0.03, W0, E - 0.06, E + 0.06, zA, ZF + 0.02, 'liso', 0xbfc0bd);
  caja(0.03, 6.08, E - 0.02, E + 0.09, zA - 0.01, zA + 0.05, 'metal', 0x6b5a55);
  caja(0.03, 9.97, E - 0.06, E + 0.06, ZB - 0.02, zC, 'liso', 0xbfc0bd);

  // ---------- Grey sheet apron between the two floors ----------
  cuad([6.1, M - 0.05, -0.75], [9.95, M - 0.05, -0.75],
       [9.95, M + 0.22, 0], [6.1, M + 0.22, 0], 'metal', LAMINA);
  caja(6.1, 9.95, M - 0.17, M - 0.05, -0.75, 0.02, 'liso', 0x5d6264);
  caja(X0, W0, M - 0.12, M + 0.06, 7.38, ZF + 0.02, 'metal', LAMINA);

  // ---------- Windows facing the street ----------
  const op = { vidrio: VID, marco: OSCURO, grosor: 0.09, saliente: 0.07, nx: 3, ny: 1 };
  const alf = (a, b, y, p) => caja(a - 0.1, b + 0.1, y - 0.1, y, p - 0.12, p + 0.02, 'concreto', 0xb5b6b3);

  // front wing
  ventana('frente', 6.95, 9.15, 3.35, 4.75, 0, op);
  alf(6.95, 9.15, 3.35, 0);
  ventana('frente', 6.8, 8.35, 0.95, 2.2, 0, op);
  alf(6.8, 8.35, 0.95, 0);
  caja(8.65, 9.5, 0.05, 2.25, -0.06, 0.02, 'liso', 0x4a3a30);
  ventana('frente', 8.85, 9.3, 1.45, 2.05, -0.06, { vidrio: VID, marco: OSCURO, grosor: 0.04, saliente: 0.02 });

  // set-back main body
  ventana('frente', 0.8, 2.75, 3.35, 4.75, ZF, op);
  alf(0.8, 2.75, 3.35, ZF);
  ventana('frente', 3.7, 5.75, 3.35, 4.75, ZF, op);
  alf(3.7, 5.75, 3.35, ZF);
  ventana('frente', 0.8, 2.75, 0.8, 2.25, ZF, op);
  ventana('frente', 3.7, 5.75, 0.35, 2.25, ZF, { vidrio: VID, marco: OSCURO, grosor: 0.09, nx: 3, ny: 1 });

  // black downpipes
  caja(3.18, 3.28, 0, E, ZF - 0.1, ZF + 0.02, 'metal', OSCURO);
  caja(9.58, 9.68, 0, E, -0.1, 0.02, 'metal', OSCURO);
  caja(6.36, 6.46, 0, E, -0.1, 0.02, 'metal', OSCURO);

  // ---------- Sides ----------
  // wing, facing the front patio
  ventana('izq', 1.2, 2.8, 3.35, 4.7, W0, { vidrio: VID, marco: OSCURO, nx: 2 });
  ventana('izq', 4.4, 6.0, 3.35, 4.7, W0, { vidrio: VID, marco: OSCURO, nx: 2 });
  ventana('izq', 1.2, 2.8, 0.95, 2.2, W0, { vidrio: VID, marco: OSCURO, nx: 2 });
  caja(W0 - 0.05, W0 + 0.02, 0.05, 2.25, 4.7, 5.65, 'liso', 0x4a3a30);
  // outer sides: mostly blank walls with small openings
  ventana('der', 3.0, 4.1, 3.7, 4.7, X1, { vidrio: VID, marco: OSCURO, nx: 2 });
  ventana('der', 11.6, 12.7, 3.7, 4.7, X1, { vidrio: VID, marco: OSCURO, nx: 2 });
  ventana('izq', 11.6, 12.7, 3.7, 4.7, X0, { vidrio: VID, marco: OSCURO, nx: 2 });

  // ---------- Back ----------
  rejilla(0.6, 9.4, 3.3, 4.75, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VID, marco: OSCURO, nx: 2 });
  }, { margenX: 0.5, margenY: 0.05 });
  ventana('fondo', 7.2, 9.2, 0.35, 2.25, ZB, { vidrio: VID, marco: OSCURO, nx: 2 });
  ventana('fondo', 1.0, 2.6, 1.0, 2.1, 18.2, { vidrio: VID, marco: OSCURO, nx: 2 });
  caja(4.3, 5.2, 0.05, 2.15, 18.18, 18.25, 'liso', 0x5a5f61);
}
