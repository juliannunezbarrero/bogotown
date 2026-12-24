export const medidas = { ancho: 3.6, fondo: 30, alto: 8.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 3.52;
  const verde = 0xb8bd8e, crema = 0xd0cda6, gris = 0x77787a, negro = 0x242528;
  const blanco = 0xdcdcd6, oscuro = 0x39424a, teja = 0x55534f;
  const zF = 3.9, z2 = 4.5, zB = 16;

  // ---------- Main volumes ----------
  caja(0, W, 0, 5.2, z2, zB, 'liso', crema);
  caja(0, W, 5.2, 8.0, zF, zB, 'liso', crema);
  caja(0, W, 0, 3.2, zB, 30, 'concreto', 0xb5b2a2);
  caja(0, W, 3.2, 3.3, zB, 30, 'metal', 0x77756f);

  // ---------- Third storey: green painted brick ----------
  pano('frente', 0, W, 5.2, 8.78, zF - 0.012, 'ladrillo', verde);
  cuad([0, 8.0, zF], [W, 8.0, zF], [W, 8.78, zF], [0, 8.78, zF], 'liso', crema);
  // sloping tops of the side walls and back
  for (const x of [0, W]) {
    cuad([x, 8.0, zF], [x, 8.0, zB], [x, 8.08, zB], [x, 8.78, zF], 'liso', crema);
  }
  cuad([0, 8.0, zB], [W, 8.0, zB], [W, 8.08, zB], [0, 8.08, zB], 'liso', crema);
  // corrugated roof falling to the back
  cuad([0, 8.83, zF - 0.12], [W + 0.06, 8.83, zF - 0.12], [W + 0.06, 8.1, zB + 0.1], [0, 8.1, zB + 0.1], 'metal', teja);
  caja(0, W + 0.06, 8.75, 8.84, zF - 0.12, zF + 0.02, 'metal', 0x45443f);
  for (let i = 0; i < 18; i++) {
    const x = 0.04 + i * 0.196;
    caja(x, x + 0.1, 8.82, 8.89, zF - 0.14, zF + 0.06, 'metal', teja);
    cuad([x, 8.86, zF], [x + 0.1, 8.86, zF], [x + 0.1, 8.13, zB + 0.1], [x, 8.13, zB + 0.1], 'metal', 0x65625c);
  }
  // dark eave line on the right side
  cuad([W + 0.05, 8.7, zF - 0.1], [W + 0.05, 7.97, zB + 0.1], [W + 0.05, 8.1, zB + 0.1], [W + 0.05, 8.83, zF - 0.1], 'metal', 0x3a3a38);

  // three-pane window with white blinds
  ventana('frente', 0.45, 2.85, 6.72, 7.66, zF - 0.015, {vidrio: 0xb4bcbd, marco: blanco, grosor: 0.06, nx: 3, ny: 1});
  caja(0.4, 2.9, 6.64, 6.71, zF - 0.09, zF, 'liso', 0xc7caa2);

  // architect's sign with red roof logo
  caja(0.68, 3.12, 5.66, 6.4, zF - 0.06, zF, 'liso', 0x57504a);
  aviso('frente', 1.75, 3.08, 5.74, 6.3, zF - 0.075, 'el arquitecto', {fondo: 0x57504a, tinta: 0xc9282d});
  const zl = zF - 0.08;
  cuad([0.76, 5.76, zl], [0.98, 5.76, zl], [1.24, 6.28, zl], [1.02, 6.28, zl], 'liso', 0xc9282d);
  cuad([1.02, 6.28, zl], [1.44, 6.28, zl], [1.5, 6.12, zl], [0.96, 6.12, zl], 'liso', 0xc9282d);
  cuad([1.24, 6.28, zl], [1.44, 6.28, zl], [1.72, 5.76, zl], [1.5, 5.76, zl], 'liso', 0xc9282d);
  cuad([1.12, 5.76, zl], [1.36, 5.76, zl], [1.32, 6.02, zl], [1.16, 6.02, zl], 'liso', 0xc9282d);

  // ---------- Second storey, recessed under the overhang ----------
  pano('frente', 0, W, 3.3, 5.2, z2 - 0.012, 'liso', crema);
  ventana('frente', 0.3, 3.02, 3.62, 5.08, z2 - 0.015, {vidrio: oscuro, marco: negro, grosor: 0.06, nx: 3, ny: 1});
  caja(0, 0.14, 3.4, 5.2, zF + 0.05, z2, 'liso', crema);
  caja(3.12, W, 3.4, 5.2, z2 - 0.1, z2, 'liso', crema);

  // ---------- Ground floor: covered forecourt ----------
  caja(0, W, 0, 0.05, 0, z2, 'concreto', 0x9a968c);
  caja(0, 0.12, 0, 2.7, 0, z2, 'liso', 0x35353a);
  caja(W - 0.12, W, 0, 2.7, 0, z2, 'liso', 0xd6d5ce);
  // back wall of the forecourt with glazed shopfront
  pano('frente', 0.12, W - 0.12, 0.05, 2.7, z2 - 0.012, 'liso', 0xc9c7bb);
  ventana('frente', 0.3, 1.9, 0.08, 2.3, z2 - 0.015, {vidrio: 0x2f3a3e, marco: negro, nx: 2, ny: 1});
  ventana('frente', 2.1, 3.2, 0.9, 2.3, z2 - 0.015, {vidrio: 0x2f3a3e, marco: negro, nx: 2, ny: 1});

  // sloping grey canopy
  const yA = 2.8, yB = 3.58, zA = -0.35;
  inclinado(0, W, yA, zA, yB, z2, 'metal', 0x8b8b89);
  cuad([0, yA - 0.05, zA], [W, yA - 0.05, zA], [W, yB - 0.05, z2], [0, yB - 0.05, z2], 'metal', 0x5c5d5e);
  for (const x of [0.005, W - 0.005]) {
    cuad([x, 2.65, zA], [x, 2.65, z2], [x, yB, z2], [x, yA, zA], 'liso', gris);
  }
  for (let i = 1; i < 4; i++) {
    const x = i * W / 4;
    cuad([x - 0.015, yA + 0.012, zA], [x + 0.015, yA + 0.012, zA], [x + 0.015, yB + 0.012, z2], [x - 0.015, yB + 0.012, z2], 'metal', 0x747573);
  }
  caja(0, W, 2.62, 2.81, zA - 0.04, zA + 0.03, 'metal', 0x4c4d4f);
  caja(0, W, 2.55, 2.7, -0.03, 0.07, 'metal', negro);
  // brackets tying the front fascia to the gate beam
  for (const x of [0.03, W / 2 - 0.03, W - 0.09]) {
    caja(x, x + 0.06, 2.62, 2.7, zA, 0.05, 'metal', negro);
  }
  // small lamp
  caja(1.5, 1.62, 2.65, 2.77, zA - 0.08, zA - 0.03, 'liso', 0xc8c8c2);

  // ---------- Steel gate: posts, rails, vertical bars ----------
  for (const x of [0, W / 2 - 0.045, W - 0.09]) {
    caja(x, x + 0.09, 0, 2.6, -0.03, 0.06, 'metal', negro);
  }
  for (const y of [0.08, 1.28, 2.45]) {
    caja(0.05, W - 0.05, y, y + 0.06, -0.01, 0.04, 'metal', negro);
  }
  for (let i = 1; i < 24; i++) {
    if (i === 12) continue;
    const x = i * W / 24;
    caja(x - 0.012, x + 0.012, 0.08, 2.58, 0, 0.025, 'metal', 0x2b2c2f);
  }
  caja(W / 2 - 0.12, W / 2 + 0.12, 1.16, 1.4, -0.045, 0.03, 'metal', 0x303135);
  // white poster panel behind the left leaf
  caja(0.13, 0.62, 0.05, 2.25, 0.16, 0.2, 'liso', 0xd2d1cb);
  pano('frente', 0.18, 0.57, 0.3, 0.95, 0.155, 'liso', 0x77777a);

  // ---------- Right side windows, visible above the neighbour ----------
  ventana('der', 5.0, 7.2, 6.4, 7.5, W, {vidrio: 0xbac3c6, marco: blanco, grosor: 0.05, nx: 2, ny: 1, saliente: 0.05});
  ventana('der', 10.0, 12.0, 6.3, 7.3, W, {vidrio: 0xa4afb3, marco: blanco, grosor: 0.05, nx: 2, ny: 1, saliente: 0.05});

  // ---------- Back ----------
  ventana('fondo', 0.6, 2.9, 6.2, 7.4, zB, {vidrio: 0x7e8b91, marco: blanco, nx: 3, ny: 1});
  ventana('fondo', 0.6, 2.9, 3.9, 4.9, zB, {vidrio: 0x7e8b91, marco: blanco, nx: 3, ny: 1});
  pano('fondo', 0.4, 1.3, 0, 2.1, 30, 'metal', 0x55565a);
  ventana('fondo', 1.8, 3.1, 1.1, 2.2, 29.93, {vidrio: 0x6f7c82, marco: blanco, nx: 2, ny: 1});
}
