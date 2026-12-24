export const medidas = { ancho: 9.1, fondo: 24.2, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e2dc, BLANCO2 = 0xd2d0c9, LAD = 0x9c5a40, MARRON = 0x5b3a2a;
  const NEGRO = 0x24211f, VID = 0x39444c, TEJA = 0x9a4a35, BEIGE = 0xcdb78e, GRIS = 0x8f8d88;
  const X0 = 0.05, X1 = 8.95;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, 0.08, 0.12, 3.7, 'liso', 0x8a4a3c);            // front patio floor
  caja(X0, X1, 0, 2.8, 3.6, 19.5, 'liso', BLANCO2);              // ground floor
  caja(X0, X1, 2.8, 5.5, 2.6, 19.5, 'liso', BLANCO);             // upper floor
  caja(X0, 2.75, 0, 2.8, 19.4, 24.0, 'liso', BLANCO2);           // rear wing
  caja(X0, 2.75, 2.8, 2.95, 19.4, 24.05, 'concreto', GRIS);

  // ---------- Slab and white fascia bands ----------
  caja(X0, X1, 2.65, 3.1, 1.9, 3.7, 'liso', BLANCO);
  caja(X0, X1, 5.4, 6.15, 2.0, 2.75, 'liso', BLANCO);
  caja(X0, X1, 6.12, 6.2, 1.94, 2.8, 'concreto', 0xb9b6ae);
  caja(X0, 0.22, 5.4, 6.15, 2.7, 19.5, 'liso', BLANCO);
  caja(8.78, X1, 5.4, 6.15, 2.7, 19.5, 'liso', BLANCO);
  caja(X0, X1, 5.4, 6.0, 19.32, 19.5, 'liso', BLANCO);

  // ---------- Low pitched roof behind the parapet ----------
  inclinado(0.2, 8.8, 5.95, 2.7, 6.75, 11.0, 'liso', TEJA);
  inclinado(0.2, 8.8, 6.75, 11.0, 5.95, 19.35, 'liso', TEJA);
  for (const x of [0.21, 8.79]) {
    cuad([x, 5.5, 2.7], [x, 5.5, 11.0], [x, 6.75, 11.0], [x, 5.95, 2.7], 'liso', BLANCO2);
    cuad([x, 5.5, 11.0], [x, 5.5, 19.35], [x, 5.95, 19.35], [x, 6.75, 11.0], 'liso', BLANCO2);
  }
  caja(0.2, 8.8, 6.68, 6.82, 10.88, 11.12, 'liso', 0x84402f);

  // ---------- Upper floor, street side ----------
  caja(7.1, X1, 3.1, 5.4, 2.45, 2.65, 'ladrillo', LAD);
  caja(X0, 0.35, 3.1, 5.4, 2.0, 2.65, 'liso', BLANCO);
  caja(0.35, 7.1, 3.1, 3.85, 2.5, 2.65, 'liso', MARRON);
  caja(0.35, 7.1, 5.2, 5.4, 2.5, 2.65, 'liso', MARRON);
  rejilla(0.4, 7.05, 3.85, 5.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.58, {vidrio: VID, marco: MARRON, grosor: 0.09, saliente: 0.08, nx: 2, ny: 1});
  }, {margenX: 0.08, margenY: 0.02});
  for (let i = 0; i <= 4; i++) {
    const x = 0.4 + i * 6.65 / 4;
    caja(x - 0.07, x + 0.07, 3.1, 5.4, 2.4, 2.65, 'liso', MARRON);
  }
  baranda('frente', 0.35, X1, 3.1, 2.0, {alto: 0.75, color: NEGRO, cada: 0.16});

  // ---------- Recessed ground floor behind the gates ----------
  caja(X0, 4.5, 0.08, 2.65, 3.45, 3.65, 'ladrillo', LAD);
  ventana('frente', 0.6, 2.4, 0.95, 2.3, 3.45, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
  caja(2.95, 3.95, 0.08, 2.3, 3.38, 3.5, 'liso', 0x4a2d20);
  ventana('frente', 3.3, 3.6, 1.2, 2.1, 3.38, {vidrio: VID, marco: MARRON, grosor: 0.04, saliente: 0.03});
  ventana('frente', 5.0, 8.4, 0.3, 2.4, 3.6, {vidrio: VID, marco: NEGRO, nx: 4, ny: 2});

  // Party walls of the front yard
  caja(X0, 0.2, 0, 2.7, 0.15, 3.7, 'ladrillo', LAD);
  caja(8.8, X1, 0, 2.7, 0.15, 3.7, 'liso', BLANCO);

  // ---------- Street enclosure ----------
  caja(X0, 0.6, 0, 2.55, 0.14, 0.55, 'ladrillo', LAD);
  caja(3.4, 4.75, 0, 2.55, 0.14, 0.55, 'ladrillo', LAD);
  caja(8.55, X1, 0, 2.65, 0.14, 0.55, 'ladrillo', LAD);
  // small barred opening and meter box in the wide brick pier
  ventana('frente', 3.85, 4.3, 1.35, 2.05, 0.14, {vidrio: 0x20262a, marco: NEGRO, grosor: 0.05, saliente: 0.04, nx: 2, ny: 2});
  caja(3.6, 3.95, 0.7, 1.15, 0.08, 0.16, 'metal', 0x77756f);

  const reja = (a, b, alto, hojas, paso) => {
    caja(a, b, 0.08, 0.2, 0.28, 0.36, 'metal', NEGRO);
    caja(a, b, alto - 0.08, alto, 0.28, 0.36, 'metal', NEGRO);
    caja(a, b, 1.1, 1.18, 0.29, 0.35, 'metal', NEGRO);
    caja(a, b, 0.2, 0.75, 0.31, 0.34, 'metal', 0x302b28);
    for (let i = 0; i <= hojas; i++) {
      const x = a + (b - a) * i / hojas;
      caja(Math.max(a, x - 0.04), Math.min(b, x + 0.04), 0.08, alto, 0.27, 0.37, 'metal', NEGRO);
    }
    const n = Math.round((b - a) / paso);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.012, x + 0.012, 0.7, alto - 0.04, 0.308, 0.332, 'metal', NEGRO);
    }
  };
  reja(0.6, 3.4, 2.5, 3, 0.13);
  reja(4.75, 8.55, 2.6, 4, 0.13);

  // Beige canopy over the pedestrian entrance
  caja(X0, 4.85, 2.5, 2.62, -0.35, 0.75, 'liso', BEIGE);
  caja(X0, 4.85, 2.58, 2.7, -0.4, -0.3, 'liso', 0xb89f74);
  inclinado(X0, 4.85, 2.62, -0.32, 2.88, 1.95, 'liso', BEIGE);
  // Lintel over the garage gate and beams back to the house
  caja(4.75, X1, 2.58, 2.72, 0.2, 0.5, 'metal', 0x3a3532);
  for (const x of [4.8, 6.7, 8.8]) caja(x, x + 0.1, 2.6, 2.7, 0.4, 2.0, 'metal', 0x3a3532);

  // ---------- Rear elevation (inferred) ----------
  rejilla(3.1, 8.7, 3.8, 5.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 19.5, {vidrio: VID, marco: MARRON, nx: 2, ny: 1});
  }, {margenX: 0.25, margenY: 0});
  ventana('fondo', 3.4, 5.8, 0.15, 2.3, 19.5, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  ventana('fondo', 6.5, 8.3, 1.0, 2.3, 19.5, {vidrio: VID, marco: MARRON, nx: 2, ny: 1});
  ventana('fondo', 0.7, 2.1, 1.0, 2.2, 24.0, {vidrio: VID, marco: MARRON, nx: 2, ny: 1});
  ventana('der', 20.6, 22.6, 1.0, 2.2, 2.75, {vidrio: VID, marco: MARRON, nx: 2, ny: 1});
}
