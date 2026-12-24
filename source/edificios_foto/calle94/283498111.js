export const medidas = { ancho: 20, fondo: 31.4, alto: 24.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa67459, BR2 = 0xb58468, BRD = 0x94644d, PALE = 0xc9b9a4;
  const MARCO = 0x2b2725, GL = 0x56616a, GLD = 0x343b40, CORT = 0x85847f, VERDE = 0x5d7a35;
  const B0 = 4.5, P = 2.8, BH = 1.2, TOP = 22.5, ZB = 30.5;
  const L = 3.03, R = 16.97, BX = 7.1;

  // ---------- ground floor and base ----------
  caja(4.65, R, 0, B0, 0.5, 9, 'ladrillo', BR);
  caja(L, 4.65, 0, B0, 3, 9, 'ladrillo', BRD);
  caja(L, 4.65, 0, 1.2, 0.5, 3, 'ladrillo', BR);
  ventana('frente', 3.15, 4.55, 1.2, 3.9, 3, {vidrio: GLD, marco: MARCO, nx: 2});
  // right wing with terrace
  caja(R, 19.8, 0, 4.4, 1.25, ZB, 'ladrillo', BR);
  techo(R, 19.8, 1.25, ZB, 4.42, 'concreto', 0x9a8f84);
  ventana('frente', 17.35, 19.5, 2.4, 4.0, 1.25, {vidrio: GLD, marco: MARCO, nx: 4});
  baranda('frente', 17.05, 19.75, 4.4, 1.35, {alto: 2.1, color: 0x2a2624, cada: 0.2});
  baranda('der', 1.35, 9, 4.4, 19.72, {alto: 1.1, color: 0x2a2624, cada: 0.3});
  // left low volume (lobby) and entrance platform
  caja(0.15, L, 0, 4.3, 7, ZB, 'ladrillo', BRD);
  caja(0.1, L, 0, 1.2, 0.9, 7, 'ladrillo', BR);
  ventana('frente', 0.5, 2.8, 1.2, 3.7, 7, {vidrio: GLD, marco: MARCO, nx: 3});
  // entrance steps
  for (let i = 0; i < 5; i++) {
    caja(0.1, 2.2, 0, 0.24 * (i + 1), -1.4 + i * 0.46, 0.95, 'ladrillo', i % 2 ? BR2 : BR);
  }
  // entrance canopy
  caja(0.05, 3.03, 3.65, 4.45, 1.0, 3.6, 'ladrillo', BR2);
  caja(0.05, 0.5, 3.65, 4.45, 3.6, 7, 'ladrillo', BR);
  caja(2.4, 3.03, 3.65, 4.45, 3.6, 7, 'ladrillo', BR);
  caja(2.35, 2.95, 1.2, 3.65, 1.1, 1.7, 'ladrillo', BR);
  caja(0.1, 0.6, 1.2, 3.65, 1.1, 1.6, 'ladrillo', BR);
  caja(0.1, 0.6, 1.2, 3.65, 4.4, 4.9, 'ladrillo', BRD);
  aviso('frente', 0.25, 2.25, 4.03, 4.4, 0.98, 'CHICO 94', {fondo: BR2, tinta: 0x2a2320});
  aviso('frente', 0.25, 2.25, 3.72, 4.0, 0.98, 'CALLE 94 Nº 1834', {fondo: BR2, tinta: 0x2a2320});

  // planter beside the steps
  caja(2.2, 5.3, 0, 1.7, -1.4, 0.5, 'ladrillo', BR2);
  techo(2.4, 5.1, -1.2, 0.45, 1.72, 'liso', VERDE);
  // raised front garden
  caja(9.7, 16.97, 0, 1.75, -1.4, 0.5, 'ladrillo', BR2);
  caja(16.97, 19.9, 0, 1.75, -1.4, 1.25, 'ladrillo', BR2);
  caja(9.7, 19.9, 1.75, 1.87, -1.4, -1.15, 'ladrillo', BR);
  techo(9.9, 16.97, -1.15, 0.5, 1.77, 'liso', VERDE);
  techo(16.97, 19.9, -1.15, 1.25, 1.77, 'liso', VERDE);
  caja(9.5, 9.72, 0, 2.6, 0.2, 0.5, 'concreto', PALE);

  // garage door
  pano('frente', 5.4, 9.5, 0, 2.25, 0.47, 'metal', 0x34332f);
  for (let i = 0; i <= 20; i++) {
    const x = 5.42 + i * 0.2;
    caja(x, x + 0.04, 0, 2.25, 0.43, 0.48, 'metal', 0x25241f);
  }
  caja(5.35, 9.6, 2.25, 2.37, 0.38, 0.5, 'concreto', PALE);
  pano('frente', 5.35, 9.5, 2.37, 2.6, 0.485, 'ladrillo', BR2);

  // ground floor windows, with security bars
  [[5.5, 7.8, 3], [8.1, 11.35, 3], [12.35, 16.1, 4]].forEach(([a, b, n]) => {
    ventana('frente', a, b, 2.8, 4.45, 0.5, {vidrio: GLD, marco: MARCO, nx: n});
    for (let x = a + 0.25; x < b - 0.1; x += 0.25) {
      pano('frente', x, x + 0.025, 2.85, 4.4, 0.45, 'metal', 0x1f1c1a);
    }
    caja(a - 0.05, b + 0.05, 2.68, 2.8, 0.42, 0.5, 'ladrillo', BR2);
  });
  caja(16.6, 16.75, 1.75, B0, 0.42, 0.5, 'concreto', PALE);

  // ---------- tower volumes ----------
  caja(BX, R, B0, 21.4, 0.25, 9, 'ladrillo', BR);
  caja(L, BX, B0, 21.4, 2.2, 9, 'ladrillo', BR);
  caja(L, BX, B0 + 4 * P, 21.4, 0.25, 2.2, 'ladrillo', BR);
  caja(L, R, 0, 22.2, 9, 14, 'ladrillo', BR);
  caja(1.4, 18.6, 0, 22.2, 14, ZB, 'ladrillo', BR);
  caja(R, 18.6, 0, 22.2, 9, 14, 'ladrillo', BR);
  // oblique transition on the right side
  cuad([R, 4.4, 7.4], [18.6, 4.4, 9], [18.6, TOP, 9], [R, TOP, 7.4], 'ladrillo', BR);
  cuad([R, TOP, 7.4], [18.6, TOP, 9], [R, TOP, 9], [R, TOP, 9], 'concreto', 0x8f857b);

  // ---------- projecting brick bands ----------
  for (let k = 0; k <= 6; k++) {
    const y = B0 + k * P;
    caja(3, 17, y, y + BH, 0, 2.3, 'ladrillo', BR);
    pano('frente', 3, 17, y + BH - 0.24, y + BH, -0.012, 'ladrillo', BR2);
    pano('frente', 3, 17, y, y + 0.22, -0.012, 'ladrillo', BRD);
  }

  // ---------- front windows ----------
  const F = {marco: MARCO, grosor: 0.06};
  for (let k = 0; k < 6; k++) {
    const y0 = B0 + k * P + BH, y1 = B0 + (k + 1) * P;
    const w = (a, b, v, nx) => ventana('frente', a, b, y0, y1, 0.25,
      {vidrio: v, marco: F.marco, grosor: F.grosor, nx: nx || 1});
    if (k >= 4) {
      w(3.15, 6.95, CORT, 2);
      w(7.1, 11.1, k === 4 ? CORT : 0x6d7172, 2);
      w(11.1, 12.7, CORT, 2);
      w(12.75, 16.85, k === 5 ? GL : 0x6f716f, 2);
    } else {
      w(7.15, 11.2, k === 3 ? 0xa39c90 : GL, k === 0 ? 3 : 1);
      w(11.2, 12.0, CORT);
      w(12.0, 12.7, k % 2 ? GLD : CORT);
      w(12.75, 16.85, GL, 2);
      // recessed balcony
      ventana('frente', 3.5, 6.95, y0, y1 - 0.12, 2.2, {vidrio: GLD, marco: MARCO, nx: 3});
      pano('izq', 0.35, 2.15, y0 + 0.03, y1 - 0.05, BX - 0.02, 'vidrio', GLD);
      caja(3.12, BX, y1 - 0.06, y1, 0.12, 2.2, 'liso', 0xb9aca0);
      baranda('frente', 3.05, BX, y0, 0.12, {alto: 0.45, color: 0x3a3633, vidrio: 0x7b8587});
      baranda('izq', 0.12, 2.2, y0, 3.08, {alto: 0.45, color: 0x3a3633, vidrio: 0x7b8587});
    }
    // corner glazing returning on the right side
    ventana('der', 0.32, 1.7, y0, y1, R, {vidrio: GL, marco: MARCO});

    // ---------- right side ----------
    ventana('der', 4.4, 5.1, y0 + 0.3, y1 - 0.3, R, {vidrio: GLD, marco: MARCO});
    const q = (t, y) => [R + 1.63 * t + 0.035, y, 7.4 + 1.6 * t - 0.035];
    cuad(q(0.15, y0 - 0.07), q(0.9, y0 - 0.07), q(0.9, y1 + 0.02), q(0.15, y1 + 0.02), 'metal', MARCO);
    const g = (t, y) => [R + 1.63 * t + 0.055, y, 7.4 + 1.6 * t - 0.055];
    cuad(g(0.19, y0), g(0.86, y0), g(0.86, y1 - 0.05), g(0.19, y1 - 0.05), 'vidrio', GL);
    [[10, 11.8, 2], [13.6, 14.3, 1], [16, 18, 2], [20, 20.7, 1], [22.4, 24.4, 2], [26.6, 28.8, 2]].forEach(([a, b, n]) => {
      ventana('der', a, b, y0 - 0.1, y1 - 0.1, 18.6, {vidrio: n > 1 ? GL : GLD, marco: MARCO, nx: n});
    });

    // ---------- left side ----------
    [[4.6, 5.3, 1], [7, 8.6, 2], [10.6, 12.2, 2]].forEach(([a, b, n]) => {
      ventana('izq', a, b, y0, y1 - 0.15, L, {vidrio: GLD, marco: MARCO, nx: n});
    });
    [[15.6, 17.2, 2], [19.2, 19.9, 1], [22, 23.8, 2], [26.4, 28.4, 2]].forEach(([a, b, n]) => {
      ventana('izq', a, b, y0, y1 - 0.15, 1.4, {vidrio: GLD, marco: MARCO, nx: n});
    });

    // ---------- back ----------
    [[2.2, 5.8, 3], [6.8, 9.2, 2], [10.8, 13.2, 2], [14.2, 17.8, 3]].forEach(([a, b, n]) => {
      ventana('fondo', a, b, y0, y1 - 0.05, ZB, {vidrio: GL, marco: MARCO, nx: n});
    });
    caja(1.4, 18.6, y0 - BH, y0 - 0.1, ZB, ZB + 0.15, 'ladrillo', BR2);
  }
  // back ground floor
  ventana('fondo', 3, 8, 1.4, 3.8, ZB, {vidrio: GLD, marco: MARCO, nx: 4});
  ventana('fondo', 11, 17, 1.4, 3.8, ZB, {vidrio: GLD, marco: MARCO, nx: 4});

  // ---------- roof ----------
  caja(L, R, 21.4, 22.2, 2.3, 9, 'ladrillo', BR);
  techo(3.3, 16.7, 2.3, 14, 22.22, 'concreto', 0x8f857b);
  techo(1.7, 18.3, 14, ZB - 0.3, 22.23, 'concreto', 0x8f857b);
  // parapets
  caja(L, 3.3, 22.2, TOP, 2.3, 14, 'ladrillo', BR);
  caja(16.67, R, 22.2, TOP, 2.3, 7.4, 'ladrillo', BR);
  caja(18.3, 18.6, 22.2, TOP, 9, ZB, 'ladrillo', BR);
  caja(1.4, 1.7, 22.2, TOP, 14, ZB, 'ladrillo', BR);
  caja(1.4, 3.3, 22.2, TOP, 14, 14.3, 'ladrillo', BR);
  caja(1.7, 18.3, 22.2, TOP, ZB - 0.3, ZB, 'ladrillo', BR);
  // rooftop railing
  const RB = {alto: 0.75, color: 0x3b3a3a, cada: 0.25};
  baranda('frente', 3.2, 16.8, TOP, 0.25, RB);
  baranda('izq', 0.25, 14, TOP, 3.15, RB);
  baranda('der', 0.25, 7.4, TOP, 16.82, RB);
  baranda('der', 9, ZB - 0.15, TOP, 18.45, RB);
  baranda('izq', 14.15, ZB - 0.15, TOP, 1.55, RB);
  baranda('fondo', 1.55, 18.45, TOP, ZB - 0.15, RB);
  // stair and lift head, set far back
  caja(7.5, 12.5, 22.2, 24.4, 16, 21, 'ladrillo', BRD);
  caja(7.4, 12.6, 24.4, 24.55, 15.9, 21.1, 'concreto', 0x9a8f84);
  pano('frente', 9.5, 10.4, 22.25, 24.2, 15.98, 'metal', 0x4a4744);
}
