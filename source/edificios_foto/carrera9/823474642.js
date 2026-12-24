export const medidas = { ancho: 16.9, fondo: 8.0, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedfdc, GRIS = 0x92948f, PARAPETO = 0x8e908c, MARCO = 0xe6e7e4;
  const VID = 0x59636a, VIDALTO = 0x464e55, REJA = 0xd2d4d1, REJAOSC = 0x74797b;
  const yP = 5.45, yT = 6.6;

  // vertical security bars and horizontal rails, fixed to the window
  function rejas(cara, a0, a1, y0, y1, p, paso, color, rieles){
    const n = Math.max(2, Math.round((a1 - a0) / paso));
    const g = 0.011;
    for (let i = 1; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      if (cara === 'frente') caja(a - g, a + g, y0, y1, p - 0.08, p, 'metal', color);
      else caja(p, p + 0.08, y0, y1, a - g, a + g, 'metal', color);
    }
    for (const y of rieles) {
      if (cara === 'frente') caja(a0, a1, y - 0.025, y + 0.025, p - 0.09, p, 'metal', color);
      else caja(p, p + 0.09, y - 0.025, y + 0.025, a0, a1, 'metal', color);
    }
  }

  // ---------- GROUND FLOOR: volumes ----------
  caja(0, 15.2, 0, 2.7, 0.4, 8, 'liso', BLANCO);
  caja(15.2, 16.45, 0, 2.7, 1.5, 8, 'liso', BLANCO);
  // oblique wall under the overhanging corner
  cuad([15.2, 0, 0.65], [16.7, 0, 1.5], [16.7, 2.7, 1.5], [15.2, 2.7, 0.65], 'liso', BLANCO);

  // front piers, plinth and floor band
  const pilares = [[0, 0.3], [2.75, 3.45], [5.85, 6.4], [8.95, 9.35], [11.65, 11.9]];
  for (const [a, b] of pilares) caja(a, b, 0, 2.55, 0.12, 0.4, 'liso', BLANCO);
  caja(0.3, 15.0, 0, 0.14, 0.16, 0.4, 'concreto', 0xb9bab5);
  caja(0, 15.0, 2.55, 2.95, 0.12, 0.65, 'liso', BLANCO);
  cuad([0, 2.55, 0.12], [15.0, 2.55, 0.12], [15.0, 2.55, 0.4], [0, 2.55, 0.4], 'liso', BLANCO);
  // full-height last pier
  caja(15.0, 15.2, 0, yP, 0.12, 0.66, 'liso', BLANCO);

  // front ground-floor glazing
  const bajos = [[0.3, 2.75, 3], [3.45, 5.85, 3], [6.4, 8.95, 3], [11.9, 15.0, 4]];
  for (const [a, b, n] of bajos) {
    rejilla(a, b, 0.14, 2.55, n, 1, (x0, x1, y0, y1) => {
      ventana('frente', x0, x1, y0, y1, 0.4, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.07});
    });
    rejas('frente', a + 0.04, b - 0.04, 0.18, 2.5, 0.4, 0.14, REJA, [1.1, 2.3]);
  }
  // entrance bay
  ventana('frente', 9.35, 9.72, 0.14, 2.55, 0.4, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 9.72, 10.7, 0.14, 2.55, 0.4, {vidrio: 0x23282b, marco: MARCO, grosor: 0.08, saliente: 0.1});
  ventana('frente', 10.7, 11.65, 0.14, 2.55, 0.4, {vidrio: VID, marco: MARCO, grosor: 0.06});
  rejas('frente', 10.74, 11.61, 0.18, 2.5, 0.4, 0.14, REJA, [1.1, 2.3]);
  caja(10.57, 10.61, 0.95, 1.3, 0.26, 0.4, 'metal', 0xb0b3b3);
  caja(9.65, 10.77, 0, 0.1, 0.02, 0.16, 'concreto', 0xa5a59f);

  // right-hand ground floor: piers, plinth, lintel
  for (const [a, b] of [[1.5, 1.8], [4.7, 4.86], [7.7, 8]])
    caja(16.45, 16.7, 0, 2.7, a, b, 'liso', BLANCO);
  for (const [a, b] of [[1.8, 4.7], [4.86, 7.7]]) {
    caja(16.45, 16.68, 0, 0.18, a, b, 'concreto', 0xb9bab5);
    caja(16.45, 16.7, 2.52, 2.7, a, b, 'liso', BLANCO);
    rejilla(a, b, 0.18, 2.52, 2, 1, (z0, z1, y0, y1) => {
      ventana('der', z0, z1, y0, y1, 16.45, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.07});
    });
    rejas('der', a + 0.04, b - 0.04, 0.22, 2.48, 16.45, 0.13, REJA, [0.55, 2.3]);
  }

  // ---------- UPPER FLOOR: volumes ----------
  caja(0.15, 16.3, 2.7, yP, 0.65, 7.85, 'liso', GRIS);
  caja(0, 0.15, 2.7, yP, 0.65, 8, 'liso', BLANCO);
  caja(0.15, 16.3, 2.7, yP, 7.85, 8, 'liso', BLANCO);
  // front solid walls and fins
  for (const [a, b] of [[0, 2.0], [3.3, 3.55], [5.0, 6.6], [9.2, 9.4], [11.75, 11.95]])
    caja(a, b, 2.95, yP, 0.12, 0.65, 'liso', BLANCO);
  // overhanging blank corner
  caja(15.2, 16.7, 2.7, yP, 0.55, 0.75, 'liso', BLANCO);
  caja(16.3, 16.7, 2.7, yP, 0.75, 2.75, 'liso', BLANCO);
  cuad([15.2, 2.7, 0.55], [16.7, 2.7, 0.55], [16.7, 2.7, 1.55], [15.2, 2.7, 1.55], 'liso', 0xc9cac6);
  // right side: sill, central pier, blank end wall
  caja(16.3, 16.7, 2.7, 2.95, 2.75, 6.0, 'liso', BLANCO);
  caja(16.3, 16.7, 2.95, yP, 4.4, 4.55, 'liso', BLANCO);
  caja(16.3, 16.7, 2.7, yP, 6.0, 8, 'liso', BLANCO);

  // upper window: tall barred pane above a row of small lower panes
  function alta(cara, a0, a1, p, n){
    ventana(cara, a0, a1, 3.36, 5.3, p, {vidrio: VIDALTO, marco: 0xc3c6c4, grosor: 0.05, nx: n, ny: 1});
    ventana(cara, a0, a1, 3.05, 3.36, p, {vidrio: 0x7b858a, marco: MARCO, grosor: 0.06, saliente: 0.08, nx: n, ny: 1});
    rejas(cara, a0 + 0.03, a1 - 0.03, 3.36, 5.27, p, 0.13, REJAOSC, [3.75, 4.95]);
  }
  alta('frente', 2.15, 3.2, 0.65, 1);
  alta('frente', 3.7, 4.85, 0.65, 1);
  alta('frente', 6.95, 9.05, 0.65, 3);
  alta('frente', 12.2, 14.9, 0.65, 4);
  // small window in the recessed bay
  ventana('frente', 10.0, 11.1, 3.65, 4.8, 0.65, {vidrio: VIDALTO, marco: 0xc3c6c4, grosor: 0.06, nx: 2, ny: 1});
  rejas('frente', 10.03, 11.07, 3.68, 4.77, 0.65, 0.12, REJAOSC, [4.2]);
  alta('der', 2.82, 4.33, 16.3, 2);
  alta('der', 4.62, 5.75, 16.3, 2);

  // ---------- PARAPET AND ROOF ----------
  caja(0, 16.9, yP, yT, 0, 0.25, 'concreto', PARAPETO);
  caja(16.65, 16.9, yP, yT, 0.25, 8, 'concreto', PARAPETO);
  caja(0, 0.25, yP, yT, 0.25, 8, 'concreto', PARAPETO);
  caja(0.25, 16.65, yP, yT, 7.75, 8, 'concreto', PARAPETO);
  caja(0.25, 16.65, yP, 6.1, 0.25, 7.75, 'concreto', 0x777a78);
  // soffit of the projecting band
  cuad([0, yP, 0], [16.9, yP, 0], [16.9, yP, 0.66], [0, yP, 0.66], 'liso', 0xaeb0ac);
  cuad([16.28, yP, 0.66], [16.9, yP, 0.66], [16.9, yP, 8], [16.28, yP, 8], 'liso', 0xaeb0ac);
  // thin metal flashing on the street edges
  caja(0, 16.9, yT - 0.05, yT - 0.005, -0.02, 0, 'metal', 0xa2a4a1);

  // ---------- SMALL DETAILS ----------
  // street-name plate on the corner
  pano('der', 0.8, 1.35, 3.72, 3.96, 16.715, 'liso', 0x1f6b4c);
  pano('der', 0.88, 1.27, 3.87, 3.9, 16.72, 'liso', 0xe4eee8);
  pano('der', 0.88, 1.2, 3.78, 3.81, 16.72, 'liso', 0xe4eee8);
  // floodlights below the parapet
  caja(14.98, 15.2, 5.28, 5.42, -0.02, 0.12, 'metal', 0xd5d7d5);
  caja(16.7, 16.88, 5.28, 5.42, 4.38, 4.58, 'metal', 0xd5d7d5);
  // security camera and cable conduit
  caja(16.7, 16.86, 5.26, 5.36, 2.2, 2.45, 'metal', 0xe2e3e1);
  caja(16.7, 16.74, 0, yP, 7.9, 7.95, 'metal', 0x6d7070);
}
