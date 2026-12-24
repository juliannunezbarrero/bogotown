export const medidas = { ancho: 10, fondo: 19.4, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd2d3d1, SUCIO = 0xb4b6b3, GRIS = 0x8f9290, ZOCALO = 0x74777a;
  const TEJA = 0x99664f, TEJA2 = 0x835442, LAMINA = 0xb0b4b5, LAMINA2 = 0x989da0;
  const MARCO = 0x34383a, VIDRIO = 0x46525a, CANAL = 0x858b8f;
  const X1 = 2.6, X2 = 9.9, Z0 = 0.2, ZL = 4.2, ZR = 10.5, ZB = 17.1, ZF = 18.7;

  // ---------- main volumes ----------
  caja(0, X1, 0, 5.3, Z0, ZB, 'liso', BLANCO);            // left white block
  caja(X1, X2, 0, 4.0, Z0, ZL, 'liso', SUCIO);            // low front bay
  caja(X1, X2, 0, 5.6, ZL, ZB, 'liso', BLANCO);           // tall hall behind
  caja(3.1, X2, 0, 5.6, ZB, ZF, 'liso', SUCIO);           // rear extension

  // ---------- left block roof ----------
  const yL = z => 5.36 + 0.84 * z / ZR;
  const yB = z => 6.2 - 0.6 * (z - ZR) / (ZF - ZR);
  inclinado(0, X1, yL(-0.2), -0.2, 6.2, ZR, 'liso', TEJA);
  inclinado(0, X1, 6.2, ZR, yB(ZB), ZB, 'liso', TEJA);
  cuad([0, 5.3, Z0], [0, 5.3, ZR], [0, 6.2, ZR], [0, yL(Z0), Z0], 'liso', BLANCO);
  cuad([0, 5.3, ZR], [0, 5.3, ZB], [0, yB(ZB), ZB], [0, 6.2, ZR], 'liso', BLANCO);
  cuad([X1, 5.3, Z0], [X1, 5.3, ZR], [X1, 6.2, ZR], [X1, yL(Z0), Z0], 'liso', BLANCO);
  pano('fondo', 0, 3.1, 5.3, yB(ZB), ZB, 'liso', SUCIO);
  caja(0, X1, 5.2, 5.33, -0.2, Z0, 'liso', TEJA2);        // eave
  for (let i = 0; i <= 8; i++) {
    const x = 0.03 + i * 0.3;
    cuad([x, yL(-0.2) + 0.03, -0.2], [x + 0.1, yL(-0.2) + 0.03, -0.2],
         [x + 0.1, 6.23, ZR], [x, 6.23, ZR], 'liso', TEJA2);
  }

  // ---------- hall roof ----------
  inclinado(X1, X2, 5.6, 3.95, 6.2, ZR, 'liso', TEJA);
  inclinado(X1, X2, 6.2, ZR, yB(ZB), ZB, 'liso', TEJA);
  inclinado(3.1, X2, yB(ZB), ZB, 5.6, ZF, 'liso', TEJA);
  cuad([X2, 5.5, ZL], [X2, 5.5, ZR], [X2, 6.2, ZR], [X2, 5.62, ZL], 'liso', BLANCO);
  cuad([X2, 5.5, ZR], [X2, 5.5, ZF], [X2, 5.61, ZF], [X2, 6.2, ZR], 'liso', BLANCO);
  caja(X1, X2, 5.46, 5.6, 3.95, ZL, 'liso', TEJA2);
  for (let i = 0; i < 24; i++) {
    const x = X1 + 0.08 + i * 0.3;
    cuad([x, 5.63, 3.95], [x + 0.1, 5.63, 3.95], [x + 0.1, 6.23, ZR], [x, 6.23, ZR], 'liso', TEJA2);
  }
  caja(0, X2, 6.14, 6.28, ZR - 0.14, ZR + 0.14, 'liso', TEJA2); // ridge

  // ---------- corrugated lean-to roof ----------
  const E = -0.3, yE = 4.1, yT = 5.12;
  const yR = z => yE + (yT - yE) * (z - E) / (ZL - E);
  inclinado(X1, X2, yE, E, yT, ZL, 'metal', LAMINA);
  for (let i = 0; i < 36; i++) {
    const x = X1 + 0.04 + i * 0.2;
    cuad([x, yE + 0.025, E], [x + 0.08, yE + 0.025, E],
         [x + 0.08, yT + 0.025, ZL], [x, yT + 0.025, ZL], 'metal', LAMINA2);
  }
  // sheet overlap joints
  for (const z of [1.2, 2.7]) {
    cuad([X1, yR(z) + 0.035, z], [X2, yR(z) + 0.035, z],
         [X2, yR(z + 0.07) + 0.035, z + 0.07], [X1, yR(z + 0.07) + 0.035, z + 0.07], 'metal', GRIS);
  }
  cuad([X2, 3.95, Z0], [X2, 3.95, ZL], [X2, yT, ZL], [X2, yR(Z0), Z0], 'liso', SUCIO);
  caja(X1, X2, 5.08, 5.18, 4.08, ZL, 'metal', GRIS);      // flashing
  // eave fascia, gutter and soffit
  caja(X1, X2, 3.88, 4.09, E, Z0, 'liso', SUCIO);
  caja(X1, X2, 3.7, 3.9, -0.4, -0.2, 'metal', CANAL);
  caja(X1, X2, 3.55, 3.72, 0.02, Z0, 'liso', GRIS);
  for (let i = 0; i < 5; i++) {
    const x = X1 + 0.15 + i * 1.72;
    caja(x, x + 0.1, 3.6, 3.9, -0.3, Z0, 'metal', ZOCALO);
  }

  // ---------- main facade, left block ----------
  ventana('frente', 0.12, 1.5, 3.6, 4.7, Z0, {vidrio: VIDRIO, marco: MARCO, nx: 4, ny: 2});
  caja(0.04, 1.58, 3.5, 3.58, 0.08, Z0, 'concreto', SUCIO);
  caja(0, X1, 3.2, 3.34, 0.06, Z0, 'concreto', GRIS);
  pano('frente', 0, X1, 0, 3.2, Z0 - 0.015, 'liso', SUCIO);
  ventana('frente', 0.3, 1.9, 1.2, 2.5, Z0 - 0.02, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 2});
  caja(2.42, 2.52, 0, 5.25, 0.08, Z0, 'metal', ZOCALO);   // downpipe

  // ---------- main facade, low bay ----------
  caja(3.0, 4.0, 0, 2.3, 0.12, Z0, 'metal', 0x565c5f);    // service door
  caja(3.82, 3.88, 1.0, 1.15, 0.06, 0.12, 'metal', 0xb0b0b0);
  rejilla(4.5, 9.7, 1.2, 2.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, Z0, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 2});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0 - 0.01, 0.08, Z0, 'concreto', GRIS);
  }, {margenX: 0.2, margenY: 0});
  caja(9.76, 9.86, 0, 3.75, 0.08, Z0, 'metal', ZOCALO);

  // plinth
  caja(0, 2.95, 0, 0.4, 0.13, Z0, 'concreto', ZOCALO);
  caja(4.05, X2, 0, 0.4, 0.13, Z0, 'concreto', ZOCALO);

  // ---------- rooftop vent on the left block ----------
  caja(2.12, 2.52, 5.3, 6.35, 0.9, 1.3, 'metal', 0x69747d);
  caja(2.04, 2.6, 6.35, 6.45, 0.82, 1.38, 'metal', 0x505a62);
  caja(2.28, 2.36, 6.45, 6.7, 1.06, 1.14, 'metal', 0x505a62);

  // ---------- side walls: inferred, mostly blank ----------
  for (const z of [4.2, 8.4, 12.6]) {
    pano('izq', z, z + 0.12, 0, 5.3, -0 + 0.0, 'concreto', GRIS);
    pano('der', z, z + 0.12, 0, 5.5, X2 + 0.005, 'concreto', GRIS);
  }
  pano('der', Z0, ZF, 0, 0.4, X2 + 0.004, 'concreto', ZOCALO);

  // ---------- back: inferred ----------
  rejilla(5.2, 9.7, 3.4, 4.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1, saliente: 0.03});
  }, {margenX: 0.2, margenY: 0});
  pano('fondo', 3.7, 4.7, 0, 2.2, ZF + 0.01, 'metal', 0x565c5f);
  ventana('fondo', 0.6, 2.0, 1.2, 2.4, ZB, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1, saliente: 0.03});
}
