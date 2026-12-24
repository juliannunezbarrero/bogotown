export const medidas = { ancho: 13.0, fondo: 19.6, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe8e8e4, SOMBRA = 0xcfd0cd, ZOCALO = 0x9c9c98;
  const AZUL = 0x1f4596, VIDRIO = 0x2b4468, MARCO = 0x2a2d33, VERDE = 0x9be03a;
  const TEJA = 0x99958b, TEJA2 = 0x7d7a72, PUERTA = 0xc3c7c9;
  const zI = 6.0, zM = 3.8, zD = 0.35, zB = 19.4;
  const xA = 0.1, xB = 3.8, xC = 8.1, xD = 12.95;

  // ---------- Main volumes ----------
  caja(xA, xB, 0, 5.75, zI, zB, 'liso', BLANCO);
  caja(xB, xC, 0, 5.55, zM, zB, 'liso', BLANCO);
  caja(xC, xD, 0, 5.95, zD, zB, 'liso', BLANCO);

  // Plinths
  caja(xA, xB, 0, 0.25, zI - 0.04, zI + 0.1, 'concreto', ZOCALO);
  caja(xB, xC, 0, 0.25, zM - 0.04, zM + 0.1, 'concreto', ZOCALO);
  caja(xC, xD, 0, 0.2, zD - 0.04, zD + 0.1, 'concreto', ZOCALO);

  // ---------- Corrugated gable roof, left and centre ----------
  const zR = 12, yR = 6.5;
  const yF = z => 5.64 + (z - 3.4) * (yR - 5.64) / (zR - 3.4);
  const yT = z => yR - (z - zR) * (yR - 5.72) / (19.55 - zR);
  inclinado(0.02, xB, yF(5.4), 5.4, yR, zR, 'concreto', TEJA);
  inclinado(xB, xC, yF(3.4), 3.4, yR, zR, 'concreto', TEJA);
  inclinado(0.02, xC, yR, zR, yT(19.55), 19.55, 'concreto', TEJA);
  for (let i = 0; i < 27; i++) {
    const x = 0.12 + i * 0.3;
    const zs = x < xB ? 5.4 : 3.4;
    cuad([x, yF(zs) + 0.025, zs], [x + 0.1, yF(zs) + 0.025, zs],
         [x + 0.1, yR + 0.025, zR], [x, yR + 0.025, zR], 'concreto', TEJA2);
    cuad([x, yR + 0.025, zR], [x + 0.1, yR + 0.025, zR],
         [x + 0.1, yT(19.55) + 0.025, 19.55], [x, yT(19.55) + 0.025, 19.55], 'concreto', TEJA2);
  }
  caja(0.02, xC, yR - 0.03, yR + 0.06, zR - 0.15, zR + 0.15, 'concreto', TEJA2);

  // Eaves and fascias
  caja(0.02, xB, 5.6, 5.82, 5.4, zI + 0.1, 'liso', BLANCO);
  caja(xB - 0.1, xC, 5.42, 5.63, 3.4, zM + 0.1, 'liso', BLANCO);
  caja(0.02, xC, 5.5, 5.71, zB - 0.05, 19.55, 'liso', SOMBRA);

  // Gable closures on both sides and at the step
  cuad([xA, 5.7, 5.7], [xA, yR, zR], [xA, 5.7, 19.4], [xA, 5.7, zR], 'liso', BLANCO);
  cuad([xC - 0.02, 5.5, 3.6], [xC - 0.02, yR, zR], [xC - 0.02, 5.5, 19.4], [xC - 0.02, 5.5, zR], 'liso', BLANCO);
  cuad([xB, 5.5, zM], [xB, 5.5, zI + 0.1], [xB, yF(zI + 0.1), zI + 0.1], [xB, yF(zM), zM], 'liso', BLANCO);

  // ---------- Right wing roof slab ----------
  caja(xC - 0.2, 13.0, 5.93, 6.24, -0.1, zM, 'liso', 0xf0f0ed);
  caja(xC, 13.0, 5.93, 6.24, zM, 19.5, 'liso', BLANCO);
  techo(xC, 12.9, 0.05, 19.4, 6.26, 'concreto', 0x9a9890);
  caja(xC - 0.22, 13.0, 6.2, 6.28, -0.13, -0.02, 'metal', 0x85878a);
  // Rooftop tank housing
  caja(9.6, 11.2, 6.2, 7.2, 11.5, 13.1, 'concreto', 0x77736c);
  caja(9.5, 11.3, 7.2, 7.3, 11.4, 13.2, 'concreto', 0x8b877f);

  // ---------- Left section, upper floor ----------
  ventana('frente', 0.3, 3.5, 3.7, 5.35, zI, {vidrio: AZUL, marco: MARCO, nx: 3, ny: 1});
  caja(0.15, 3.65, 3.5, 3.66, zI - 0.3, zI + 0.1, 'liso', SOMBRA);
  const letIzq = ['ROLL UP', 'SKYLINE', 'COUNTER'];
  for (let i = 0; i < 3; i++) {
    const a = 0.3 + i * 3.2 / 3;
    aviso('frente', a + 0.12, a + 0.8, 3.85, 5.2, zI - 0.05, letIzq[i], {fondo: 0x182c55, tinta: VERDE});
  }
  // Left section, ground floor
  ventana('frente', 0.4, 2.1, 0.9, 2.7, zI, {vidrio: AZUL, marco: 0xe2e4e4, nx: 3, ny: 2});
  ventana('frente', 2.4, 3.45, 0.05, 2.7, zI, {vidrio: AZUL, marco: 0xe2e4e4, nx: 2, ny: 2});

  // ---------- Centre section, upper floor ----------
  caja(xB, xB + 0.25, 0, 5.5, zM - 0.18, zM + 0.1, 'liso', BLANCO);
  ventana('frente', 4.25, 6.55, 3.1, 5.3, zM, {vidrio: AZUL, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 6.75, 8.0, 3.1, 5.3, zM, {vidrio: 0x2857b5, marco: MARCO, nx: 1, ny: 1});
  aviso('frente', 4.4, 5.25, 3.25, 5.15, zM - 0.05, 'ARAÑAS', {fondo: 0x182c55, tinta: VERDE});
  aviso('frente', 5.52, 6.4, 3.25, 5.15, zM - 0.05, 'BANDERAS', {fondo: 0x182c55, tinta: VERDE});
  aviso('frente', 6.9, 7.6, 3.25, 5.15, zM - 0.05, 'STANDS', {fondo: 0x2450a8, tinta: VERDE});
  caja(xB + 0.2, xC, 2.88, 3.02, zM - 0.12, zM + 0.1, 'liso', SOMBRA);

  // Centre section, ground floor: wide opening and entrance
  caja(4.3, 6.2, 0, 2.6, zM - 0.05, zM + 0.1, 'metal', 0x8d7358);
  for (let i = 1; i < 4; i++) {
    pano('frente', 4.3 + i * 0.475 - 0.015, 4.3 + i * 0.475 + 0.015, 0.05, 2.55, zM - 0.06, 'metal', 0x66523f);
  }
  ventana('frente', 6.5, 7.9, 0.05, 2.5, zM, {vidrio: VIDRIO, marco: 0xd9dcdc, nx: 2, ny: 1});
  // Sloping entrance canopy against the wing
  inclinado(6.2, xC, 2.6, 2.4, 2.92, zM, 'vidrio', 0x7f9994);
  caja(6.2, xC, 2.54, 2.62, 2.36, 2.44, 'metal', 0x8b9391);
  for (let i = 0; i < 3; i++) {
    const x = 6.2 + i * 0.92;
    cuad([x, 2.61, 2.4], [x + 0.05, 2.61, 2.4], [x + 0.05, 2.93, zM], [x, 2.93, zM], 'metal', 0x8b9391);
  }

  // ---------- Vertical green sign, on the wing's left return ----------
  caja(xC - 0.06, xC + 0.05, 3.15, 5.75, 0.55, 1.45, 'liso', 0x69b52d);
  caja(xC - 0.06, xC + 0.05, 3.0, 3.15, 0.7, 1.3, 'liso', 0x69b52d);
  aviso('izq', 0.6, 1.4, 3.9, 5.6, xC - 0.08, 'GRUPO', {fondo: 0x69b52d, tinta: 0xffffff});
  aviso('izq', 0.7, 1.3, 3.2, 3.8, xC - 0.08, '2', {fondo: 0xf4f7ef, tinta: 0x69b52d});

  // ---------- Right wing, upper floor ----------
  ventana('frente', 8.3, 12.1, 3.85, 5.6, zD, {vidrio: VIDRIO, marco: 0x30343a, nx: 4, ny: 1});
  // Low transom across the ribbon window
  caja(8.35, 12.05, 4.2, 4.25, zD - 0.06, zD + 0.02, 'metal', 0x30343a);
  caja(8.2, 12.2, 3.7, 3.79, zD - 0.12, zD + 0.05, 'liso', SOMBRA);

  // Right wing, ground floor: panelled metal gates with glass slots
  caja(8.4, 12.5, 0, 2.85, zD - 0.08, zD + 0.05, 'metal', PUERTA);
  const zp = zD - 0.08;
  rejilla(8.45, 12.45, 0.08, 2.78, 12, 7, (a0, a1, y0, y1, i, j) => {
    const ranura = (i === 1 || i === 3 || i === 5 || i === 7 || i === 9 || i === 10);
    if (ranura && j >= 3 && j <= 5) return;
    pano('frente', a0, a1, y0, y1, zp - 0.012, 'metal', (i + j) % 2 ? 0xd9dcdd : 0xd0d4d5);
  }, {margenX: 0.035, margenY: 0.035});
  const paso = 4 / 12, alt = 2.7 / 7;
  [1, 3, 5, 7, 9, 10].forEach(i => {
    const a = 8.45 + i * paso;
    ventana('frente', a + 0.03, a + paso - 0.03, 0.08 + 3 * alt, 0.08 + 6 * alt, zp,
      {vidrio: 0x27479a, marco: 0xe3e5e5, grosor: 0.035, saliente: 0.03});
  });
  for (let i = 0; i <= 3; i++) {
    const x = 8.4 + i * 4.04 / 3;
    caja(x, x + 0.06, 0, 2.85, zp - 0.04, zp + 0.02, 'metal', 0x9da3a6);
  }
  caja(8.35, 12.55, 2.85, 2.95, zD - 0.13, zD + 0.05, 'metal', 0xaab0b2);

  // Downpipes
  caja(12.72, 12.81, 0, 5.95, zD - 0.09, zD + 0.02, 'metal', 0xd2d4d2);
  caja(0.13, 0.21, 0, 5.65, zI - 0.08, zI + 0.02, 'metal', 0xd2d4d2);

  // ---------- Rear facade (inferred) ----------
  [[0.8, 2.8], [4.6, 7.0], [9.0, 11.8]].forEach(v => {
    ventana('fondo', v[0], v[1], 3.8, 5.1, zB, {vidrio: VIDRIO, marco: 0xd9dcdc, nx: 3, ny: 1});
  });
  ventana('fondo', 0.8, 2.8, 1.0, 2.4, zB, {vidrio: VIDRIO, marco: 0xd9dcdc, nx: 3, ny: 1});
  ventana('fondo', 9.0, 11.8, 1.0, 2.4, zB, {vidrio: VIDRIO, marco: 0xd9dcdc, nx: 3, ny: 1});
  caja(5.2, 6.2, 0, 2.2, zB - 0.05, zB + 0.05, 'metal', 0x7d8386);
  caja(xA, xD, 2.9, 3.02, zB - 0.05, zB + 0.06, 'liso', SOMBRA);
}
