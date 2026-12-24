export const medidas = { ancho: 14.9, fondo: 15.3, alto: 4.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AM = 0xe0a21c, AM2 = 0xc98f18, NE = 0x24221f, GR = 0x9b9fa0, GR2 = 0x7f8486, VI = 0x3a464c;
  const H = 4.0;

  // ---- Volumes: long rear body + narrow wing reaching the street ----
  caja(0, 14.8, 0, H, 9.4, 14.9, 'liso', AM);
  caja(0, 2.8, 0, H, 1.2, 9.4, 'liso', AM);

  // ---- Oblique street front of the wing ----
  const L = 2.8, nx = 0.371, nz = -0.929;
  const P = (x, y, o) => [x + nx * o, y, x * 0.4 + nz * o];
  const ob = (a, b, y0, y1, o, m, c) =>
    cuad(P(a, y0, o), P(b, y0, o), P(b, y1, o), P(a, y1, o), m, c);
  ob(0, L, 0, H, 0, 'liso', AM);
  cuad([0, 0, 0], [0, 0, 1.2], [0, H, 1.2], [0, H, 0], 'liso', AM);
  cuad([L, 0, 1.12], [L, 0, 1.2], [L, H, 1.2], [L, H, 1.12], 'liso', AM);
  cuad([0, H, 0], [L, H, 1.12], [L, H, 1.2], [0, H, 1.2], 'metal', GR);
  // black bands
  ob(0, L, 3.4, 3.85, 0.03, 'liso', NE);
  ob(0, L, 0, 0.6, 0.02, 'liso', NE);
  // glazed entrance behind a black grille
  ob(0.35, 2.45, 0, 2.65, 0.03, 'liso', NE);
  ob(0.45, 1.36, 0.1, 2.5, 0.045, 'vidrio', VI);
  ob(1.44, 2.35, 0.1, 2.5, 0.045, 'vidrio', VI);
  for (let i = 0; i <= 12; i++) {
    const x = 0.45 + i * 0.155;
    ob(x, x + 0.035, 0.05, 2.55, 0.06, 'metal', 0x1b1b1b);
  }
  for (const y of [0.1, 1.2, 2.45]) ob(0.4, 2.4, y, y + 0.06, 0.065, 'metal', 0x1b1b1b);

  // small pitched yellow canopy over the entrance
  const e0 = P(0.1, 2.8, 0), e1 = P(2.7, 2.8, 0), m0 = P(1.4, 3.3, 0);
  const f0 = P(0.1, 2.8, 0.5), f1 = P(2.7, 2.8, 0.5), m1 = P(1.4, 3.3, 0.5);
  cuad(e0, f0, m1, m0, 'metal', AM2);
  cuad(m0, m1, f1, e1, 'metal', AM2);
  cuad(f0, f1, m1, m1, 'liso', AM);
  cuad(e0, e1, f1, f0, 'liso', NE);

  // ---- Bands on the long recessed yellow wall ----
  caja(2.8, 14.8, 3.4, 3.85, 9.35, 9.4, 'liso', NE);
  caja(2.8, 14.8, 0, 0.6, 9.36, 9.4, 'liso', NE);
  caja(2.8, 14.8, 3.92, 4.06, 9.34, 9.5, 'metal', GR);
  // shallow pilasters
  for (let i = 0; i < 4; i++) {
    const x = 5.7 + i * 3;
    caja(x, x + 0.12, 0.6, 3.4, 9.365, 9.4, 'liso', AM2);
  }
  // high, dark horizontal windows
  ventana('frente', 8.95, 11.15, 2.75, 3.3, 9.4, {vidrio: 0x2b3032, marco: NE, nx: 4, saliente: 0.04});
  ventana('frente', 3.4, 5.2, 2.55, 3.2, 9.4, {vidrio: VI, marco: NE, nx: 3, saliente: 0.04});
  // small green sign plate
  pano('frente', 6.7, 7.6, 2.3, 2.75, 9.37, 'liso', 0x2f7a3c);
  pano('frente', 6.8, 7.5, 2.48, 2.57, 9.36, 'liso', 0xd9e2d2);

  // ---- Wing, right side (towards the grass plot) ----
  caja(2.8, 2.84, 3.4, 3.85, 1.2, 9.35, 'liso', NE);
  caja(2.8, 2.83, 0, 0.6, 1.2, 9.35, 'liso', NE);
  ventana('der', 2.2, 3.8, 1.3, 2.6, 2.8, {vidrio: VI, marco: NE, nx: 3});
  ventana('der', 6.4, 8.0, 1.3, 2.6, 2.8, {vidrio: VI, marco: NE, nx: 3});
  pano('der', 4.6, 5.6, 0, 2.3, 2.835, 'metal', NE);

  // ---- Left side: bands, metal shutter ----
  pano('izq', 0, 14.9, 3.4, 3.85, -0.015, 'liso', NE);
  pano('izq', 0, 14.9, 0, 0.6, -0.01, 'liso', NE);
  pano('izq', 4.2, 7.2, 0, 2.7, -0.02, 'metal', GR2);
  for (let i = 1; i < 12; i++)
    pano('izq', 4.2, 7.2, i * 0.22, i * 0.22 + 0.03, -0.03, 'metal', 0x5f6365);
  ventana('izq', 9.6, 11.4, 1.5, 2.6, 0, {vidrio: VI, marco: NE, nx: 3, saliente: 0.03});

  // ---- Right and rear party walls ----
  pano('der', 9.4, 14.9, 3.4, 3.85, 14.815, 'liso', NE);
  pano('der', 9.4, 14.9, 0, 0.6, 14.815, 'liso', NE);
  pano('fondo', 0, 14.8, 0, H, 14.92, 'concreto', 0xa39d92);

  // ---- Corrugated metal roof on the rear body, rising to the back ----
  const zA = 9.5, zB = 14.9, yA = 4.03, yB = 4.6;
  inclinado(0, 14.8, yA, zA, yB, zB, 'metal', GR);
  cuad([0, H, zA], [0, H, zB], [0, yB, zB], [0, yA, zA], 'metal', GR2);
  cuad([14.8, H, zA], [14.8, H, zB], [14.8, yB, zB], [14.8, yA, zA], 'metal', GR2);
  pano('fondo', 0, 14.8, H, yB, 14.9, 'metal', GR2);
  for (let i = 0; i < 25; i++) {
    const x = 0.1 + i * 0.6;
    inclinado(x, x + 0.07, yA + 0.025, zA, yB + 0.025, zB, 'metal', GR2);
  }
  // translucent roof sheets
  for (const x of [3.2, 7.4, 11.6])
    inclinado(x, x + 0.45, yA + 0.015, zA, yB + 0.015, zB, 'metal', 0xc6cdca);

  // ---- Wing roof with low edge trims ----
  techo(0, 2.8, 1.2, 9.4, H + 0.01, 'metal', GR);
  for (let i = 0; i < 13; i++)
    caja(0.05, 2.75, H, H + 0.04, 1.4 + i * 0.6, 1.46 + i * 0.6, 'metal', GR2);
  caja(0, 0.1, H, H + 0.1, 1.2, 9.5, 'metal', GR);
  caja(2.7, 2.8, H, H + 0.1, 1.2, 9.4, 'metal', GR);
}
