export const medidas = { ancho: 12.4, fondo: 19.1, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.4;
  const BLANCO = 0xe9e9e6, CREMA = 0xd8c9a4, TEJA = 0x9a5f48, TEJA2 = 0x7d4a3a;
  const MARCO = 0x4a302b, VID = 0x46525a, NEGRO = 0x25272b, GRIS = 0x74787d, VERDE = 0x55c832;

  // ---------- Main volumes ----------
  caja(0, W, 2.9, 5.5, 0, 10.3, 'concreto', BLANCO);       // upper floor
  caja(0, 5.6, 0, 2.9, 0, 10.3, 'concreto', BLANCO);       // ground floor, left
  caja(5.6, W, 0, 2.9, 1.1, 10.3, 'liso', CREMA);          // ground floor, recessed
  caja(12.15, W, 0, 2.9, 0, 1.1, 'concreto', BLANCO);      // right party wall end
  caja(0, 4.0, 0, 5.2, 10.3, 19.0, 'concreto', 0xdededa);  // rear wing

  // ---------- Main tiled gable roof ----------
  const yE = 5.55, yR = 6.88, zF = -0.4, zR = 5.1, zB = 10.48;
  caja(0, W, 5.2, 5.5, -0.32, 0, 'liso', 0xf1f1ee);        // white eave fascia
  caja(0, W, 5.47, 5.56, -0.4, 0.05, 'liso', 0xd2d0ca);
  caja(0, W, 5.4, 5.56, 10.25, 10.48, 'liso', BLANCO);
  inclinado(0, W, yE, zF, yR, zR, 'liso', TEJA);
  inclinado(0, W, yR, zR, yE, zB, 'liso', TEJA);
  for (const x of [0.01, W - 0.01]) {
    cuad([x, 5.5, zF], [x, 5.5, zR], [x, 5.5, zB], [x, yR, zR], 'concreto', BLANCO);
  }
  for (let i = 0; i < 41; i++) {
    const x = 0.06 + i * 0.3;
    const c = i % 3 === 0 ? 0xb07a5e : TEJA2;
    inclinado(x, x + 0.12, yE + 0.03, zF, yR + 0.03, zR, 'liso', c);
    inclinado(x, x + 0.12, yR + 0.03, zR, yE + 0.03, zB, 'liso', c);
  }
  caja(0, W, 6.82, 6.98, zR - 0.13, zR + 0.13, 'liso', TEJA2);

  // Rear wing: low parapet and flat roof
  techo(0, 4.0, 10.48, 19.0, 5.22, 'concreto', 0x8f8c86);
  caja(0, 0.15, 5.2, 5.45, 10.48, 19.0, 'concreto', BLANCO);
  caja(3.85, 4.0, 5.2, 5.45, 10.48, 19.0, 'concreto', BLANCO);
  caja(0.15, 3.85, 5.2, 5.45, 18.85, 19.0, 'concreto', BLANCO);

  // ---------- Upper floor windows ----------
  const vs = [[0.5, 3.4, 4, 1.45], [3.75, 6.05, 3, 4.85], [8.3, 10.9, 3, 9.95]];
  for (const [a, b, n, g] of vs) {
    ventana('frente', a, b, 3.62, 4.92, 0, {vidrio: VID, marco: MARCO, grosor: 0.09, saliente: 0.07, nx: n, ny: 1});
    caja(a - 0.08, b + 0.08, 3.52, 3.62, -0.12, 0, 'liso', 0xf3f3f0);
    // green window decals
    const p = -0.075;
    pano('frente', g - 0.28, g + 0.28, 4.38, 4.45, p, 'liso', VERDE);
    pano('frente', g - 0.06, g + 0.22, 4.12, 4.38, p, 'liso', VERDE);
    pano('frente', g - 0.2, g + 0.06, 4.02, 4.13, p, 'liso', VERDE);
    pano('frente', g - 0.2, g - 0.13, 3.83, 4.02, p, 'liso', VERDE);
    pano('frente', g + 0.12, g + 0.2, 3.83, 4.12, p, 'liso', VERDE);
  }
  pano('frente', 1.08, 1.3, 3.74, 3.96, -0.076, 'liso', 0xf4f4f0);

  // Floodlights above the right window
  for (const x of [9.25, 10.6]) {
    caja(x - 0.03, x + 0.03, 4.98, 5.1, -0.16, 0, 'metal', NEGRO);
    caja(x - 0.14, x + 0.14, 4.88, 5.02, -0.25, -0.12, 'metal', NEGRO);
  }

  // ---------- Ground floor ----------
  pano('frente', 0, 5.6, 0, 2.9, -0.01, 'liso', CREMA);
  pano('frente', 0, 5.6, 0, 0.45, -0.02, 'liso', 0x55504c);
  ventana('frente', 0.4, 2.9, 0.7, 2.25, -0.01, {vidrio: 0x2c3336, marco: 0xe4e0d6, nx: 3, ny: 1});
  ventana('frente', 3.3, 5.2, 0.05, 2.3, -0.02, {vidrio: 0x2c3336, marco: MARCO, nx: 2, ny: 1});
  // curved cream awning, faceted
  const arco = [[0, 2.72], [-0.22, 2.66], [-0.42, 2.5], [-0.52, 2.28]];
  for (let i = 0; i < 3; i++) {
    const [z0, y0] = arco[i], [z1, y1] = arco[i + 1];
    cuad([0.3, y0, z0], [3.0, y0, z0], [3.0, y1, z1], [0.3, y1, z1], 'liso', 0xdcb978);
  }
  pano('frente', 3.4, 5.5, 2.42, 2.72, -0.025, 'liso', 0xc9603a);

  // Recessed terrace shopfront
  ventana('frente', 5.9, 8.0, 0.1, 2.4, 1.1, {vidrio: 0x2a3033, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 8.3, 9.4, 0.05, 2.4, 1.1, {vidrio: 0x2a3033, marco: MARCO, nx: 1, ny: 2});
  ventana('frente', 9.7, 11.9, 0.6, 2.4, 1.1, {vidrio: 0x2a3033, marco: MARCO, nx: 3, ny: 1});
  for (const x of [5.75, 8.0, 10.2]) {
    caja(x - 0.13, x + 0.13, 0, 2.9, 0, 0.26, 'liso', 0xb59a72);
  }

  // ---------- Corrugated metal canopy ----------
  const yA = 3.3, yB = 2.68, zC = -1.48;
  cuad([0, yA, 0], [W, yA, 0], [W, yB, zC], [0, yB, zC], 'metal', GRIS);
  for (let i = 0; i < 41; i++) {
    const x = 0.05 + i * 0.3;
    cuad([x, yA + 0.025, 0], [x + 0.1, yA + 0.025, 0], [x + 0.1, yB + 0.025, zC], [x, yB + 0.025, zC],
      'metal', i % 2 ? 0x555a60 : 0x92969a);
  }
  caja(0, W, 2.58, 2.69, -1.48, -1.4, 'metal', NEGRO);
  caja(0, W, 3.2, 3.32, -0.06, 0, 'metal', 0x4c5055);
  for (const x of [0.05, 4.2, 6.4, 12.27]) {
    caja(x, x + 0.08, 0, 2.6, -1.48, -1.4, 'metal', NEGRO);
    cuad([x + 0.04, 2.6, -1.44], [x + 0.04, 2.7, -1.44], [x + 0.04, 3.28, 0], [x + 0.04, 3.16, 0], 'metal', NEGRO);
  }
  // Meter pillar beside the entrance
  caja(3.75, 4.2, 0, 2.0, -1.48, -1.15, 'concreto', 0xc9c8c2);
  pano('frente', 3.82, 4.13, 0.35, 1.1, -1.49, 'metal', 0x65686a);

  // Dark steel gate under the canopy, right of the entrance
  for (const y of [0.1, 1.3, 2.15]) caja(6.4, 12.3, y, y + 0.06, -1.47, -1.41, 'metal', NEGRO);
  for (let i = 1; i < 34; i++) {
    const x = 6.44 + i * 0.172;
    caja(x, x + 0.03, 0.1, 2.2, -1.46, -1.42, 'metal', NEGRO);
  }
  pano('frente', 6.6, 6.88, 1.0, 1.4, -1.485, 'liso', 0x2c69b5);
  // Terrace planter
  caja(6.7, 9.2, 0, 0.42, -1.1, -0.7, 'liso', 0xc66a35);
  caja(9.2, 12.1, 0, 0.42, -1.1, -0.7, 'liso', 0xb9b5aa);

  // ---------- Rear and courtyard faces (inferred) ----------
  for (const [a, b] of [[4.8, 6.8], [7.6, 9.4], [10.1, 11.8]]) {
    ventana('fondo', a, b, 3.6, 4.8, 10.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  ventana('fondo', 4.8, 7.2, 0.05, 2.3, 10.3, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 8.4, 11.2, 0.9, 2.2, 10.3, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  for (const z of [11.6, 14.2, 16.8]) {
    ventana('der', z, z + 1.4, 3.5, 4.6, 4.0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('der', z, z + 1.4, 0.9, 2.1, 4.0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  ventana('fondo', 1.1, 2.9, 3.5, 4.6, 19.0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 1.1, 2.9, 0.9, 2.1, 19.0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
}
