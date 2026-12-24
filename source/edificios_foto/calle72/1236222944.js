export const medidas = { ancho: 22.6, fondo: 63.9, alto: 15.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x94593f, LAD2 = 0x8a523b, AMA = 0xd0b673, GRIS = 0x8c8f86, BLANCO = 0xdedfdc;
  const MARCO = 0xa9b0b8, OSC = 0x2c343b, CORT = 0x8f979d, MET = 0x737981, ROJO = 0x8c2f27, ROJO2 = 0x64201b;
  const W = 9.5, B = 3.6, P = 2.7, T = 11.7;

  // plate attached to a wall, projecting outward by d
  const placa = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (cara === 'der') caja(p, p + d, y0, y1, a0, a1, mat, col);
    else caja(p - d, p, y0, y1, a0, a1, mat, col);
  };
  const fuera = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;

  // yellow vertical bay with three-part windows
  const bahia = (cara, a0, a1, p, vidrios) => {
    placa(cara, a0, a1, B, T, p, 0.05, 'liso', AMA);
    const q = fuera(cara, p, 0.05), w = a1 - a0;
    for (let f = 0; f < 3; f++) {
      const y0 = B + f * P + 1.2, y1 = y0 + 1.45;
      ventana(cara, a0 + 0.04, a1 - 0.04, y0, y1, q, {vidrio: vidrios[f], marco: MARCO, grosor: 0.08, saliente: 0.09});
      for (const k of [0.23, 0.77]) {
        const c = a0 + w * k;
        placa(cara, c - 0.04, c + 0.04, y0, y1, q, 0.08, 'metal', MARCO);
      }
      placa(cara, a0, a1, y0 - 0.07, y0, q, 0.12, 'liso', MARCO);
    }
  };
  const chicas = (cara, a0, a1, p) => {
    for (let f = 0; f < 3; f++) {
      const y = B + f * P + 1.98;
      ventana(cara, a0, a1, y, y + 0.55, p, {vidrio: OSC, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: 2});
    }
  };

  // ---------- FRONT BLOCK ----------
  caja(0, W, 0, B, 0.3, 16, 'ladrillo', LAD2);
  caja(0, W, B, T, 0, 16, 'ladrillo', LAD);
  caja(0, W + 0.35, T, T + 0.4, -0.35, 16, 'concreto', GRIS);
  techo(0.25, W + 0.1, -0.1, 15.9, T + 0.42, 'concreto', 0x77776f);

  bahia('frente', 0.18, 2.6, 0, [OSC, CORT, CORT]);
  bahia('frente', 6.45, 9.12, 0, [OSC, OSC, CORT]);
  chicas('frente', 3.9, 5.2, 0);

  // right side of the front block
  chicas('der', 5.0, 6.0, W);
  bahia('der', 8.0, 10.2, W, [CORT, OSC, CORT]);
  bahia('der', 12.4, 15.4, W, [OSC, CORT, OSC]);

  // ---------- GROUND FLOOR ----------
  caja(W, 17, 0, B, 0.3, 6, 'liso', BLANCO);
  techo(W, 17, 0.1, 6, B + 0.02, 'concreto', 0x85857e);
  // concrete band running over the whole ground floor
  caja(0, 17, 3.0, B, -0.15, 0.3, 'concreto', GRIS);
  // white piers and wall sections
  caja(0, 0.7, 0, 3.0, -0.05, 0.3, 'liso', BLANCO);
  caja(9.0, 9.45, 0, 3.0, -0.08, 0.3, 'liso', BLANCO);
  caja(12.1, 13.35, 0, 3.0, 0, 0.3, 'liso', BLANCO);
  caja(15.05, 17, 0, 3.0, 0, 0.3, 'liso', BLANCO);
  caja(16.7, 17, 0, 3.75, -0.2, 6, 'liso', 0xe6e6e3);

  // slatted garage door
  caja(0.7, 4.65, 0, 3.0, 0.12, 0.3, 'metal', 0x5d636b);
  for (let i = 0; i < 15; i++) {
    const y = 0.05 + i * 0.196;
    caja(0.74, 4.61, y, y + 0.14, 0.05, 0.12, 'metal', MET);
  }
  caja(2.64, 2.71, 0, 3.0, 0.03, 0.12, 'metal', 0x666c74);
  caja(4.65, 4.77, 0, 3.0, -0.02, 0.3, 'metal', MARCO);

  // glazed shopfront behind diamond lattice
  caja(4.77, 6.5, 0, 0.12, 0, 0.3, 'concreto', 0xa9a9a4);
  ventana('frente', 4.77, 6.5, 0.12, 3.0, 0.2, {vidrio: 0x59636a, marco: MARCO, nx: 2});
  caja(6.5, 6.62, 0, 3.0, -0.02, 0.3, 'metal', MARCO);
  caja(6.62, 9.0, 0, 0.5, -0.04, 0.3, 'liso', BLANCO);
  ventana('frente', 6.62, 9.0, 0.5, 3.0, 0.2, {vidrio: 0x353d42, marco: MARCO, nx: 2});
  const reja = (a0, a1, y0, y1) => {
    const z = 0.12, m = 1.45, paso = 0.36, t = 0.018, h = y1 - y0;
    for (let s = a0 - h / m + paso / 2; s < a1; s += paso) {
      const xa = Math.max(a0, s), xb = Math.min(a1, s + h / m);
      if (xb - xa < 0.05) continue;
      const ya = y0 + (xa - s) * m, yb = y0 + (xb - s) * m;
      cuad([xa - t, ya, z], [xa + t, ya, z], [xb + t, yb, z], [xb - t, yb, z], 'metal', 0xc3c7c8);
      const xc = a0 + a1 - xa, xd = a0 + a1 - xb;
      cuad([xc - t, ya, z], [xc + t, ya, z], [xd + t, yb, z], [xd - t, yb, z], 'metal', 0xc3c7c8);
    }
  };
  reja(4.8, 6.47, 0.12, 3.0);
  reja(6.65, 8.97, 0.5, 3.0);

  // red relief panel with squared spirals
  caja(9.45, 12.1, 0, 0.42, -0.03, 0.3, 'liso', BLANCO);
  caja(9.45, 12.1, 0.42, 3.0, 0.08, 0.3, 'liso', ROJO2);
  rejilla(9.47, 12.08, 0.44, 2.98, 4, 4, (a0, a1, y0, y1) => {
    const g = 0.03, b = 0.075, x0 = a0 + g, x1 = a1 - g, v0 = y0 + g, v1 = y1 - g;
    caja(x0, x1, v1 - b, v1, 0.0, 0.08, 'liso', ROJO);
    caja(x0, x1, v0, v0 + b, 0.0, 0.08, 'liso', ROJO);
    caja(x0, x0 + b, v0 + b, v1 - b, 0.0, 0.08, 'liso', ROJO);
    caja(x1 - b, x1, v0 + b, v1 - b - 0.09, 0.0, 0.08, 'liso', ROJO);
    caja(x0 + 0.17, x1 - 0.17, v0 + 0.17, v1 - 0.17, 0.0, 0.08, 'liso', ROJO);
  }, {margenX: 0, margenY: 0});

  // entrance door, recessed
  caja(13.35, 15.05, 2.75, 3.0, 0, 0.3, 'liso', BLANCO);
  caja(13.35, 15.05, 0, 0.1, 0, 0.3, 'concreto', 0x9c9c97);
  caja(13.4, 15.0, 0.1, 2.75, 0.2, 0.3, 'metal', 0xa4a9ac);
  for (let i = 0; i < 6; i++) {
    const x = 13.48 + i * 0.25;
    caja(x, x + 0.18, 0.2, 2.65, 0.16, 0.2, 'metal', 0xb3b8ba);
  }
  caja(14.8, 14.86, 1.05, 1.4, 0.1, 0.16, 'metal', 0x4a4d50);
  caja(12.95, 13.13, 1.45, 2.0, -0.05, 0, 'metal', 0x777b7e);
  pano('frente', 12.75, 13.1, 2.55, 2.75, -0.02, 'liso', 0x3b3b3b);
  caja(15.35, 15.7, 2.5, 2.7, -0.08, 0, 'metal', 0x55585a);

  // signs
  aviso('frente', 4.8, 8.95, 3.02, 3.58, -0.18, 'WOK PAISA', {fondo: 0x1f5a41, tinta: 0xffffff});
  aviso('frente', 2.35, 3.15, 2.9, 3.5, -0.18, 'GARAJE', {fondo: 0xd9c59a, tinta: 0xa5402c});

  // ---------- SECOND BLOCK with open stair ----------
  const X2 = 13;
  caja(0.4, W, 0, T, 16, 32, 'ladrillo', LAD);
  caja(W, X2, 0, T, 17.5, 32, 'ladrillo', LAD);
  caja(W, 10.5, 0, T, 16, 17.5, 'ladrillo', LAD2);
  caja(12.3, X2, 0, T, 16, 17.5, 'ladrillo', LAD2);
  pano('frente', 10.5, 12.3, 0, T, 17.47, 'liso', 0x4a3830);
  for (let f = 0; f < 3; f++) {
    const y = B + f * P;
    caja(10.5, 12.3, y - 0.25, y, 16, 17.5, 'concreto', 0x9a9a92);
    baranda('frente', 10.5, 12.3, y, 16.06, {alto: 0.95, color: 0xe2e2dd, cada: 0.16});
  }
  caja(0.1, X2 + 0.35, T, T + 0.4, 15.7, 32.3, 'concreto', GRIS);
  techo(0.4, X2, 16.1, 32, T + 0.42, 'concreto', 0x77776f);
  chicas('der', 18.6, 19.6, X2);
  bahia('der', 21.2, 23.8, X2, [OSC, CORT, OSC]);
  bahia('der', 27.0, 29.8, X2, [CORT, OSC, CORT]);
  bahia('fondo', 9.7, 12.2, 32, [OSC, CORT, OSC]);
  bahia('izq', 20.5, 23.0, 0.4, [OSC, CORT, OSC]);
  chicas('izq', 25.5, 26.5, 0.4);

  // ---------- LINK ----------
  caja(0.4, 8, 0, T - 0.3, 32, 36, 'ladrillo', LAD2);
  techo(0.4, 8, 32, 36, T - 0.28, 'concreto', 0x77776f);
  chicas('der', 33.4, 34.6, 8);

  // ---------- REAR BLOCK ----------
  caja(0.4, X2, 0, T, 36, 52, 'ladrillo', LAD);
  caja(0.1, X2 + 0.35, T, T + 0.4, 35.7, 52.35, 'concreto', GRIS);
  techo(0.4, X2, 36, 52, T + 0.42, 'concreto', 0x77776f);
  bahia('frente', 9.7, 12.3, 36, [OSC, CORT, OSC]);
  chicas('der', 37.4, 38.4, X2);
  bahia('der', 40.0, 42.6, X2, [CORT, OSC, OSC]);
  bahia('der', 46.2, 49.0, X2, [OSC, CORT, OSC]);
  bahia('izq', 40.0, 42.6, 0.4, [OSC, OSC, CORT]);
  bahia('izq', 46.2, 49.0, 0.4, [CORT, OSC, OSC]);
  bahia('fondo', 1.0, 3.6, 52, [OSC, CORT, OSC]);
  chicas('fondo', 6.1, 7.4, 52);
  bahia('fondo', 9.8, 12.4, 52, [CORT, OSC, CORT]);
  // ground-floor openings of the rear blocks
  for (const z of [21.2, 27.0, 40.0, 46.2])
    ventana('der', z, z + 2.6, 1.0, 2.5, X2, {vidrio: OSC, marco: MARCO, nx: 3});
  ventana('fondo', 1.0, 3.6, 1.0, 2.5, 52, {vidrio: OSC, marco: MARCO, nx: 3});
  ventana('fondo', 9.8, 12.4, 1.0, 2.5, 52, {vidrio: OSC, marco: MARCO, nx: 3});
  caja(6.2, 7.2, 0, 2.2, 52, 52.06, 'metal', MET);

  // ---------- ROOFTOP ----------
  const R = T + 0.4;
  caja(5, 8.5, R, R + 1.3, 24, 28, 'ladrillo', LAD2);
  caja(4.8, 8.7, R + 1.3, R + 1.45, 23.8, 28.2, 'concreto', GRIS);
  // telecom antennas
  caja(4.4, 7.2, R, R + 0.15, 4.2, 6.2, 'metal', 0x84888b);
  const mastiles = [[4.6, 4.4], [5.8, 4.4], [7.0, 4.4], [5.2, 6.0], [6.5, 6.0]];
  mastiles.forEach(([x, z], i) => {
    const h = 2.4 + (i % 2) * 0.35;
    caja(x - 0.05, x + 0.05, R, R + h, z - 0.05, z + 0.05, 'metal', 0x8d9194);
    caja(x - 0.16, x + 0.16, R + 0.7, R + 2.3, z - 0.2, z - 0.05, 'liso', 0xd5d8d9);
  });
  caja(4.55, 7.05, R + 1.0, R + 1.07, 4.4, 4.47, 'metal', 0x8d9194);
  caja(5.15, 6.55, R + 1.0, R + 1.07, 6.0, 6.07, 'metal', 0x8d9194);
  caja(5.77, 5.83, R, 15.15, 5.2, 5.26, 'metal', 0x9a9ea0);
}
