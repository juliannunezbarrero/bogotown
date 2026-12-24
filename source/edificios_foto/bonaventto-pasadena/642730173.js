export const medidas = { ancho: 6.4, fondo: 25.4, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.4;
  const BLANCO = 0xe6e5e0, BLANCO2 = 0xd6d5cf, LAD = 0xa9694a, MARCO = 0x3a2f2a;
  const NEGRO = 0x1f2023, TEJA = 0xb8694a, TEJA2 = 0x9c5439, CORTINA = 0xb4b2a2, GRIS = 0x8d8c88;

  // ---------- Front yard: paving and party walls ----------
  caja(0, W, 0, 0.06, 0, 5.1, 'concreto', 0x99948b);
  caja(0, 0.12, 0, 2.3, 0.3, 5.1, 'concreto', BLANCO2);
  caja(W - 0.12, W, 0, 2.3, 0.3, 5.1, 'concreto', BLANCO2);

  // ---------- Street enclosure: pillars, beam, clay tile coping, gates ----------
  caja(0, 0.16, 0, 2.25, 0, 0.32, 'concreto', BLANCO);
  caja(2.65, 3.07, 0, 2.25, -0.03, 0.35, 'concreto', BLANCO);
  caja(W - 0.16, W, 0, 2.25, 0, 0.32, 'concreto', BLANCO);
  caja(0, W, 2.22, 2.52, 0, 0.32, 'concreto', BLANCO);
  caja(0, W, 2.5, 2.55, -0.22, 0.5, 'concreto', TEJA2);
  inclinado(0, W, 2.55, -0.22, 2.74, 0.14, 'ladrillo', TEJA2);
  inclinado(0, W, 2.74, 0.14, 2.55, 0.5, 'ladrillo', TEJA2);
  const nT = 32, pT = W / nT;
  for (let i = 0; i < nT; i++) {
    const a = i * pT + 0.01, b = (i + 1) * pT - 0.01, m = (a + b) / 2;
    const c = i % 3 === 0 ? 0xc67a58 : (i % 3 === 1 ? TEJA : 0xaa5f43);
    cuad([a, 2.55, -0.24], [m, 2.63, -0.24], [m, 2.82, 0.14], [a, 2.74, 0.14], 'liso', c);
    cuad([m, 2.63, -0.24], [b, 2.55, -0.24], [b, 2.74, 0.14], [m, 2.82, 0.14], 'liso', c);
    cuad([a, 2.55, 0.5], [m, 2.63, 0.5], [m, 2.82, 0.14], [a, 2.74, 0.14], 'liso', c);
    cuad([m, 2.63, 0.5], [b, 2.55, 0.5], [b, 2.74, 0.14], [m, 2.82, 0.14], 'liso', c);
  }
  const reja = (a, b) => {
    caja(a, b, 2.12, 2.22, 0.12, 0.18, 'metal', NEGRO);
    caja(a, b, 1.78, 1.83, 0.12, 0.18, 'metal', NEGRO);
    caja(a, b, 0.95, 1.0, 0.12, 0.18, 'metal', NEGRO);
    caja(a, b, 0.08, 0.16, 0.12, 0.18, 'metal', NEGRO);
    const mid = (a + b) / 2;
    for (const x of [a, mid - 0.035, b - 0.07]) caja(x, x + 0.07, 0, 2.22, 0.11, 0.19, 'metal', NEGRO);
    const n = Math.round((b - a) / 0.13), d = (b - a) / n;
    for (let i = 1; i < n; i++) {
      const x = a + i * d;
      caja(x - 0.011, x + 0.011, 0.1, 2.15, 0.138, 0.162, 'metal', NEGRO);
      // wrought-iron ornaments
      if (i % 2 === 0) {
        for (const y of [1.6, 0.8]) {
          cuad([x - 0.075, y, 0.135], [x, y - 0.09, 0.135], [x + 0.075, y, 0.135], [x, y + 0.09, 0.135], 'metal', NEGRO);
        }
      }
    }
  };
  reja(0.16, 2.65);
  reja(3.07, W - 0.16);

  // ---------- Entrance stairs up to the raised ground floor ----------
  for (let i = 0; i < 6; i++) {
    caja(0.9, 2.05, 0, 0.18 * (i + 1), 3.2 + i * 0.3, 5.05, 'concreto', 0x9a8f84);
  }
  for (const x of [0.78, 2.05]) {
    const q = x + 0.12;
    cuad([x, 0, 3.1], [x, 0.4, 3.1], [x, 1.5, 5.0], [x, 0, 5.0], 'concreto', BLANCO);
    cuad([q, 0, 3.1], [q, 0.4, 3.1], [q, 1.5, 5.0], [q, 0, 5.0], 'concreto', BLANCO);
    cuad([x, 0, 3.1], [q, 0, 3.1], [q, 0.4, 3.1], [x, 0.4, 3.1], 'concreto', BLANCO);
    inclinado(x, q, 0.4, 3.1, 1.5, 5.0, 'concreto', BLANCO);
  }

  // ---------- Main volume, ground floor ----------
  caja(0, W, 0, 1.1, 5.0, 17, 'concreto', BLANCO2);
  caja(0, W, 1.1, 3.55, 5.8, 17, 'concreto', BLANCO);
  caja(0, 0.12, 1.1, 3.55, 5.0, 5.8, 'concreto', BLANCO);
  caja(0.12, 0.9, 1.1, 3.55, 5.0, 5.8, 'ladrillo', LAD);
  caja(2.05, 2.75, 1.1, 3.55, 5.0, 5.8, 'ladrillo', LAD);
  caja(2.75, 6.0, 1.1, 3.55, 5.12, 5.8, 'concreto', BLANCO);
  caja(6.0, W, 1.1, 3.55, 5.0, 5.8, 'ladrillo', LAD);
  // recessed red wooden door
  caja(0.9, 2.05, 3.35, 3.55, 5.7, 5.8, 'liso', MARCO);
  caja(0.95, 2.0, 1.1, 3.35, 5.72, 5.8, 'liso', 0x6e2a22);
  rejilla(1.0, 1.95, 1.2, 3.3, 3, 4, (a, b, c, d) => {
    caja(a, b, c, d, 5.69, 5.73, 'liso', 0x84352a);
  }, { margenX: 0.04, margenY: 0.05 });
  caja(1.84, 1.88, 2.0, 2.25, 5.64, 5.7, 'metal', 0xb59a5a);
  caja(2.3, 2.5, 2.85, 2.97, 4.98, 5.0, 'liso', 0x2b2826);
  // large living-room window with dark timber posts
  ventana('frente', 2.75, 6.0, 1.45, 3.5, 5.12, { vidrio: 0xb3b9b8, marco: MARCO, grosor: 0.08 });
  caja(2.75, 6.0, 1.1, 1.45, 5.0, 5.12, 'concreto', BLANCO);
  caja(4.3, 4.34, 1.45, 3.5, 5.06, 5.12, 'metal', 0x77746d);
  caja(5.42, 5.52, 1.45, 3.5, 5.0, 5.12, 'liso', 0x4a3328);
  caja(5.88, 6.0, 1.45, 3.5, 4.98, 5.12, 'liso', 0x4a3328);

  // ---------- Upper floor, cantilevered ----------
  caja(0, W, 3.55, 6.5, 4.38, 17, 'concreto', BLANCO);
  caja(0, W, 3.55, 3.85, 4.2, 4.38, 'concreto', BLANCO);
  caja(0, 0.1, 3.85, 6.5, 4.2, 4.38, 'concreto', BLANCO);
  // full-height brick piers
  caja(0.1, 0.68, 3.85, 6.42, 4.16, 4.38, 'ladrillo', LAD);
  caja(2.62, 3.4, 3.85, 6.42, 4.16, 4.38, 'ladrillo', LAD);
  caja(6.08, W, 3.85, 6.42, 4.16, 4.38, 'ladrillo', LAD);
  const alta = (a, b, m1, m2) => {
    caja(a, b, 3.85, 4.88, 4.2, 4.38, 'concreto', BLANCO);
    caja(a, b, 4.88, 4.95, 4.12, 4.38, 'concreto', 0xf0efea);
    ventana('frente', a, b, 4.95, 6.38, 4.38, { vidrio: CORTINA, marco: MARCO, grosor: 0.07, saliente: 0.07 });
    for (const x of [m1, m2]) caja(x - 0.035, x + 0.035, 4.95, 6.38, 4.3, 4.38, 'metal', MARCO);
    caja(a, b, 6.38, 6.5, 4.2, 4.38, 'concreto', BLANCO2);
  };
  alta(0.68, 2.62, 1.15, 2.1);
  alta(3.4, 6.08, 3.95, 5.55);
  // central curtain tone in the right window
  pano('frente', 4.35, 5.0, 5.03, 6.3, 4.35, 'vidrio', 0xc2b48f);
  caja(4.33, 4.37, 5.0, 6.35, 4.33, 4.38, 'metal', 0x77705f);

  // ---------- Roof, eave and parapets ----------
  caja(0, W, 6.42, 6.68, 3.9, 4.6, 'concreto', BLANCO);
  caja(0, W, 6.68, 6.74, 3.84, 4.65, 'concreto', 0xb9b8b2);
  techo(0, W, 4.6, 17, 6.51, 'concreto', GRIS);
  caja(0, 0.15, 6.5, 6.8, 4.6, 17, 'concreto', BLANCO);
  caja(W - 0.15, W, 6.5, 6.8, 4.6, 17, 'concreto', BLANCO);
  caja(0.15, W - 0.15, 6.5, 6.8, 16.85, 17, 'concreto', BLANCO);

  // downpipe at the right end
  caja(6.22, 6.31, 3.65, 6.42, 4.07, 4.16, 'metal', 0xdad9d4);
  caja(6.22, 6.31, 3.46, 3.55, 4.2, 5.0, 'metal', 0xdad9d4);
  caja(6.22, 6.31, 3.46, 3.68, 4.07, 4.2, 'metal', 0xdad9d4);
  caja(6.22, 6.31, 0.06, 3.5, 4.91, 5.0, 'metal', 0xdad9d4);

  // roof floodlight
  caja(6.0, 6.04, 6.74, 7.1, 4.1, 4.14, 'metal', 0x77777a);
  caja(5.98, 6.06, 7.06, 7.1, 3.75, 4.14, 'metal', 0x77777a);
  caja(5.9, 6.14, 6.94, 7.1, 3.6, 3.8, 'metal', 0x9a9b9b);

  // black water tank on its plinth
  caja(0.5, 1.9, 6.5, 6.9, 10.3, 11.7, 'concreto', BLANCO2);
  const pt = (i, r, y) => {
    const t = Math.PI * 2 * i / 12;
    return [1.2 + r * Math.cos(t), y, 11 + r * Math.sin(t)];
  };
  for (let i = 0; i < 12; i++) {
    cuad(pt(i, 0.52, 6.9), pt(i + 1, 0.52, 6.9), pt(i + 1, 0.62, 7.55), pt(i, 0.62, 7.55), 'liso', 0x28292b);
    cuad(pt(i, 0.62, 7.55), pt(i + 1, 0.62, 7.55), pt(i + 1, 0.25, 7.7), pt(i, 0.25, 7.7), 'liso', 0x323335);
  }
  caja(0.98, 1.42, 7.66, 7.75, 10.78, 11.22, 'liso', 0x28292b);

  // ---------- Lower rear volume with sloping roof ----------
  caja(0, W, 0, 5.1, 17, 21.6, 'concreto', BLANCO);
  for (const x of [0, W]) {
    cuad([x, 5.1, 17], [x, 6.0, 17], [x, 5.25, 21.6], [x, 5.1, 21.6], 'concreto', BLANCO);
  }
  inclinado(0, W, 6.0, 17, 5.25, 21.6, 'concreto', 0x93877c);
  pano('fondo', 0, W, 5.1, 5.25, 21.6, 'concreto', BLANCO);

  // rear elevation
  ventana('fondo', 0.7, 2.7, 3.7, 4.9, 21.6, { vidrio: 0x7d8b92, marco: MARCO, nx: 3 });
  ventana('fondo', 3.6, 5.7, 3.7, 4.9, 21.6, { vidrio: 0x7d8b92, marco: MARCO, nx: 3 });
  ventana('fondo', 0.7, 3.2, 0.12, 2.4, 21.6, { vidrio: 0x7d8b92, marco: MARCO, nx: 3 });
  ventana('fondo', 4.0, 5.7, 1.1, 2.4, 21.6, { vidrio: 0x7d8b92, marco: MARCO, nx: 2 });

  // ---------- Back patio ----------
  caja(0, W, 0, 0.06, 21.6, 25.4, 'concreto', 0x99948b);
  caja(0, 0.15, 0, 2.5, 21.6, 25.4, 'concreto', BLANCO2);
  caja(W - 0.15, W, 0, 2.5, 21.6, 25.4, 'concreto', BLANCO2);
  caja(0.15, W - 0.15, 0, 2.5, 25.25, 25.4, 'concreto', BLANCO2);
}
