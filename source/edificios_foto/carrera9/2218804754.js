export const medidas = { ancho: 30.5, fondo: 60.1, alto: 38.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb5654a, LAD2 = 0xa65a42, CON = 0x8f8c82, CON2 = 0x77746b, BEI = 0xc8b38e;
  const VID = 0x8fa3ad, VOS = 0x5f717b, MAR = 0xd2d2cc, MOS = 0x4a4c4c;
  const B = 3.0, F = 2.95, N = 11, T = B + N * F, P = T + 0.85;
  const fy = i => B + i * F;

  // ---------- massing ----------
  caja(4.8, 28, 0, T, 1.6, 40.7, 'ladrillo', LAD);
  caja(0.4, 28, 0, T, 40.7, 51.3, 'ladrillo', LAD);
  caja(7, 14.6, 0, T, 51.2, 55.3, 'ladrillo', LAD);
  caja(14.5, 28, 0, T, 51.2, 59, 'ladrillo', LAD);

  // front facade: corner bays, concrete strips, recessed brick columns
  caja(6.4, 10.2, 0, T, 0, 1.7, 'ladrillo', LAD);
  caja(10.2, 13, 0, T, 0.7, 1.7, 'concreto', CON);
  caja(13, 16, 0, T, 1.2, 1.7, 'ladrillo', LAD2);
  caja(20, 23, 0, T, 1.2, 1.7, 'ladrillo', LAD2);
  caja(23, 26.6, 0, T, 0.7, 1.7, 'concreto', CON);
  caja(26.6, 29.6, 0, T, 0, 1.7, 'ladrillo', LAD);

  // right side: blank brick wall, balcony void, pier, windows, concrete strip
  caja(27.9, 29.6, 0, T, 1.7, 16.6, 'ladrillo', LAD);
  caja(27.9, 30.25, 0, P, 29.4, 29.7, 'concreto', CON);
  caja(27.9, 30, 0, T, 41, 45, 'ladrillo', LAD);
  caja(27.9, 29.6, 0, T, 45, 52.5, 'ladrillo', LAD2);
  caja(27.9, 30, 0, T, 52.5, 59, 'concreto', CON);

  // panel joints on the concrete strips
  for (let i = 0; i < N; i++) {
    for (let k = 0; k < 2; k++) {
      const y = fy(i) + k * F / 2;
      pano('frente', 10.2, 13, y, y + 0.05, 0.68, 'liso', CON2);
      pano('frente', 23, 26.6, y, y + 0.05, 0.68, 'liso', CON2);
      pano('der', 52.5, 59, y, y + 0.05, 30.02, 'liso', CON2);
    }
  }

  // ---------- windows and balconies, floor by floor ----------
  const o = { vidrio: VID, marco: MAR, nx: 2 };
  const s = { vidrio: VID, marco: MAR };
  const d = { vidrio: VOS, marco: MOS, nx: 3 };
  const simple = (cara, a0, a1, y0, y1, p, sgn) => {
    pano(cara, a0 - 0.08, a1 + 0.08, y0 - 0.08, y1 + 0.08, p + sgn * 0.02, 'liso', MAR);
    pano(cara, a0, a1, y0, y1, p + sgn * 0.05, 'vidrio', VID);
  };
  for (let i = 0; i < N; i++) {
    const y = fy(i), a = y + 0.85, b = y + 2.45;
    // front
    ventana('frente', 26.75, 29.5, a, b, 0, o);
    ventana('der', 0.1, 1.5, a, b, 29.6, s);
    ventana('frente', 6.5, 10.05, a, b, 0, o);
    ventana('izq', 0.1, 1.3, a, b, 6.4, s);
    ventana('frente', 20.4, 22.7, a, b, 1.2, o);
    ventana('frente', 13.3, 15.6, a, b, 1.2, o);
    ventana('frente', 16.5, 17.7, a + 0.5, b, 1.6, s);
    ventana('frente', 18.3, 19.5, a + 0.5, b, 1.6, s);
    // right side
    ventana('der', 13, 16.1, a, b, 29.6, o);
    ventana('der', 45.4, 48.4, a, b, 29.6, o);
    ventana('der', 49.2, 52.1, a, b, 29.6, o);
    ventana('der', 17.1, 22.6, y + 0.3, y + 2.5, 28, d);
    ventana('der', 23.4, 28.9, y + 0.3, y + 2.5, 28, d);
    ventana('der', 30.2, 34.9, y + 0.3, y + 2.5, 28, d);
    ventana('der', 35.8, 40.5, y + 0.3, y + 2.5, 28, d);

    // balconies: solid beige parapets on the top three floors
    const alta = i >= N - 3;
    const col = alta ? BEI : CON;
    const h = alta ? 1.0 : 0.5;
    caja(27.9, 30.4, y - 0.2, y + 0.08, 16.2, 29.4, 'concreto', CON);
    caja(30.24, 30.42, y - 0.25, y + h, 16.2, 29.4, 'concreto', col);
    caja(29.55, 30.3, y - 0.2, y + h, 16.2, 16.4, 'concreto', col);
    caja(27.9, 30.05, y - 0.2, y + 0.08, 29.7, 41, 'concreto', CON);
    caja(29.9, 30.08, y - 0.25, y + h, 29.7, 41, 'concreto', col);
    if (!alta) {
      baranda('der', 16.3, 29.3, y + h, 30.33, { alto: 0.5, color: MOS, cada: 1.4 });
      baranda('der', 29.8, 40.9, y + h, 29.99, { alto: 0.5, color: MOS, cada: 1.4 });
    }

    // left side and back
    for (let k = 0; k < 4; k++) {
      const z = 4.5 + k * 9.2;
      simple('izq', z, z + (k % 2 ? 2.2 : 3.4), a, b, 4.8, -1);
    }
    simple('izq', 44, 48, a, b, 0.4, -1);
    simple('frente', 1.4, 3.8, a, b, 40.7, -1);
    simple('fondo', 2, 5.4, a, b, 51.3, 1);
    simple('fondo', 9, 12.4, a, b, 55.3, 1);
    for (let k = 0; k < 3; k++) {
      const x = 16 + k * 4.4;
      simple('fondo', x, x + 2.8, a, b, 59, 1);
    }
  }
  // concrete strips on the left side
  caja(4.7, 4.9, 0, T, 9.2, 12.4, 'concreto', CON);
  caja(4.7, 4.9, 0, T, 27.6, 30.8, 'concreto', CON);

  // ---------- ground floor ----------
  const reja = (cara, a0, a1, p, sgn) => {
    pano(cara, a0, a1, 1.6, 2.2, p + sgn * 0.02, 'liso', 0x2a2422);
    const n = 8, w = (a1 - a0) / n;
    for (let k = 1; k < n; k++)
      pano(cara, a0 + k * w - 0.05, a0 + k * w + 0.05, 1.6, 2.2, p + sgn * 0.04, 'ladrillo', LAD);
    pano(cara, a0, a1, 1.86, 1.94, p + sgn * 0.04, 'ladrillo', LAD);
  };
  reja('frente', 27.1, 29.1, 0, -1);
  reja('frente', 7.3, 9.3, 0, -1);
  reja('der', 4, 6, 29.6, 1);
  reja('der', 9, 11, 29.6, 1);
  reja('der', 47.5, 49.5, 29.6, 1);
  ventana('frente', 16.3, 19.7, 0.05, 2.5, 1.6, { vidrio: VOS, marco: MOS, nx: 4 });
  ventana('frente', 20.5, 22.6, 0.9, 2.4, 1.2, o);
  ventana('frente', 13.4, 15.5, 0.9, 2.4, 1.2, o);
  ventana('der', 17.2, 28.8, 0.2, 2.4, 28, { vidrio: VOS, marco: MOS, nx: 5 });
  ventana('der', 30.3, 40.4, 0.2, 2.4, 28, { vidrio: VOS, marco: MOS, nx: 5 });
  // entrance pergola
  caja(15.6, 15.75, 2.7, 2.88, -1.2, 1.65, 'metal', MAR);
  caja(20.25, 20.4, 2.7, 2.88, -1.2, 1.65, 'metal', MAR);
  for (let k = 0; k < 8; k++) {
    const z = -1.2 + k * 0.33;
    caja(15.6, 20.4, 2.86, 2.95, z, z + 0.1, 'metal', MAR);
  }

  // ---------- roof ----------
  const R = 0x86837b;
  techo(4.8, 28, 1.6, 40.7, T + 0.03, 'concreto', R);
  techo(0.4, 28, 40.7, 51.25, T + 0.03, 'concreto', R);
  techo(7, 14.5, 51.25, 55.3, T + 0.03, 'concreto', R);
  techo(14.5, 28, 51.25, 59, T + 0.03, 'concreto', R);
  // parapets with grey coping
  const pret = (x0, x1, z0, z1, m, c) => {
    caja(x0, x1, T - 0.05, P - 0.15, z0, z1, m, c);
    caja(x0 - 0.03, x1 + 0.03, P - 0.15, P, z0 - 0.03, z1 + 0.03, 'concreto', CON2);
  };
  pret(6.4, 10.2, 0, 0.3, 'ladrillo', LAD);
  pret(10.2, 13, 0.7, 1, 'concreto', CON);
  pret(13, 23, 1.2, 1.7, 'ladrillo', LAD2);
  pret(23, 26.6, 0.7, 1, 'concreto', CON);
  pret(26.6, 29.6, 0, 0.3, 'ladrillo', LAD);
  pret(6.4, 6.7, 0.3, 1.7, 'ladrillo', LAD);
  pret(29.3, 29.6, 0.3, 16.6, 'ladrillo', LAD);
  pret(29.7, 30, 41, 45, 'ladrillo', LAD);
  pret(29.3, 29.6, 45, 52.5, 'ladrillo', LAD2);
  pret(29.7, 30, 52.5, 59, 'concreto', CON);
  pret(4.8, 5.1, 1.7, 40.7, 'ladrillo', LAD);
  pret(0.4, 4.9, 40.7, 41, 'ladrillo', LAD);
  pret(0.4, 0.7, 41, 51.3, 'ladrillo', LAD);
  pret(0.7, 7, 51, 51.3, 'ladrillo', LAD);
  pret(7, 7.3, 51.3, 55.3, 'ladrillo', LAD);
  pret(7.3, 14.5, 55, 55.3, 'ladrillo', LAD);
  pret(14.5, 14.8, 55.3, 59, 'ladrillo', LAD);
  pret(14.8, 29.7, 58.7, 59, 'ladrillo', LAD);

  // slab over the first balcony stack and glazed penthouse behind it
  caja(26, 29.9, T, T + 0.22, 16.6, 29.4, 'concreto', CON);
  caja(21, 27.2, T, T + 2.1, 17.5, 28.5, 'concreto', CON);
  ventana('der', 17.7, 28.3, T + 0.35, T + 1.95, 27.2, { vidrio: VID, marco: MOS, nx: 6 });
  ventana('frente', 21.3, 26.9, T + 0.35, T + 1.95, 17.5, { vidrio: VID, marco: MOS, nx: 3 });
  caja(20.8, 27.5, T + 2.1, T + 2.25, 17.3, 28.7, 'metal', CON2);

  // steel pergolas over the second stack and the next bay
  caja(29.8, 30, P, P + 0.18, 29.4, 53, 'metal', MOS);
  caja(26, 26.2, T, P + 0.18, 29.6, 29.8, 'metal', MOS);
  caja(26, 26.2, T, P + 0.18, 52.4, 52.6, 'metal', MOS);
  caja(26, 26.2, P, P + 0.18, 29.6, 52.6, 'metal', MOS);
  for (let k = 0; k < 24; k++) {
    const z = 29.7 + k * 0.97;
    caja(25.8, 30.2, P + 0.17, P + 0.29, z, z + 0.12, 'metal', CON);
  }

  // brick chimneys
  const chim = (x, z) => {
    caja(x, x + 1.5, T, 38.1, z, z + 1.8, 'ladrillo', LAD2);
    caja(x - 0.1, x + 1.6, 38.1, 38.3, z - 0.1, z + 1.9, 'concreto', CON2);
  };
  chim(27.2, 14.4);
  chim(27.2, 42);
  // lift and stair core
  caja(13, 19, T, T + 2.5, 20, 27, 'ladrillo', LAD);
  caja(12.85, 19.15, T + 2.5, T + 2.65, 19.85, 27.15, 'concreto', CON2);
  caja(10, 15, T, T + 2.3, 43, 48, 'ladrillo', LAD);
  caja(9.85, 15.15, T + 2.3, T + 2.45, 42.85, 48.15, 'concreto', CON2);
}
