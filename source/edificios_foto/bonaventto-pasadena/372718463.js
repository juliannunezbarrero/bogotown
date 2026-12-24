export const medidas = { ancho: 9.1, fondo: 27, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.1;
  const BLANCO = 0xe6e7ea, SUCIO = 0xcfcfcd, NEGRO = 0x25252a, TEJA = 0xa5654a, TEJA2 = 0x874c38;
  const VID = 0x39434b, MARCO = 0x2e2a2a, LAMINA = 0xdfe3e6, LAMINA2 = 0xb4babf, PISO = 0x8a5647;
  const ZF = 3.5, ZR = 12.5, EAVE = 6.45, RIDGE = 7.5, ZC = 8;

  // ---------- main volumes ----------
  caja(0, W, 0, 6.35, ZF, ZR, 'liso', BLANCO);
  caja(0, W, 0, 3.1, ZR, 20, 'liso', SUCIO);
  caja(0, W, 3.1, 3.25, ZR, 20, 'concreto', 0x9b9791);

  // back patio with boundary walls
  caja(0, W, 0, 0.1, 20, 27, 'concreto', 0x8f8b84);
  caja(0, 0.15, 0, 2.5, 20, 27, 'ladrillo', 0x9c6a54);
  caja(W - 0.15, W, 0, 2.5, 20, 27, 'ladrillo', 0x9c6a54);
  caja(0.15, W - 0.15, 0, 2.5, 26.85, 27, 'ladrillo', 0x9c6a54);

  // ---------- gabled clay tile roof ----------
  caja(0, W, 6.3, EAVE, 3.0, 13.0, 'liso', 0x3a3230);
  for (const x of [0.02, W - 0.02]) {
    cuad([x, EAVE, 3.0], [x, EAVE, ZC], [x, RIDGE, ZC], [x, EAVE + 0.02, 3.0], 'liso', BLANCO);
    cuad([x, EAVE, 13.0], [x, EAVE, ZC], [x, RIDGE, ZC], [x, EAVE + 0.02, 13.0], 'liso', BLANCO);
  }
  const nT = 32, dT = W / nT;
  for (let i = 0; i < nT; i++) {
    const a = i * dT, m = a + dT / 2, b = a + dT;
    for (const z of [2.95, 13.05]) {
      cuad([a, EAVE, z], [m, EAVE + 0.1, z], [m, RIDGE + 0.1, ZC], [a, RIDGE, ZC], 'liso', i % 3 === 0 ? 0xb37557 : TEJA);
      cuad([m, EAVE + 0.1, z], [b, EAVE, z], [b, RIDGE, ZC], [m, RIDGE + 0.1, ZC], 'liso', TEJA2);
      cuad([a, EAVE - 0.02, z], [b, EAVE - 0.02, z], [m, EAVE + 0.1, z], [m, EAVE + 0.1, z], 'liso', TEJA2);
    }
  }
  caja(0, W, RIDGE - 0.05, RIDGE + 0.16, ZC - 0.13, ZC + 0.13, 'liso', TEJA2);
  // small roof vent
  caja(7.85, 8.0, 6.7, 7.6, 6.2, 6.35, 'metal', 0x77797a);
  caja(7.77, 8.08, 7.56, 7.66, 6.12, 6.43, 'metal', 0x66686a);

  // ---------- upper floor windows with dark security bars ----------
  for (const [a, b] of [[0.4, 3.05], [5.45, 8.2]]) {
    ventana('frente', a, b, 4.65, 6.05, ZF, { vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.06, nx: 4, ny: 1 });
    baranda('frente', a, b, 4.65, ZF - 0.08, { alto: 1.4, color: MARCO, cada: 0.17 });
    caja(a, b, 5.3, 5.34, ZF - 0.1, ZF, 'metal', MARCO);
    caja(a - 0.08, b + 0.08, 4.55, 4.65, ZF - 0.12, ZF, 'liso', SUCIO);
  }

  // ---------- front porch / garage ----------
  caja(0, W, 0, 0.08, 0, ZF, 'ladrillo', PISO);
  caja(0, 0.15, 0, 3.1, 0, ZF, 'liso', BLANCO);
  caja(W - 0.3, W, 0, 3.1, 0, ZF, 'liso', BLANCO);

  // corrugated white canopy, sloping to the street
  const yc0 = 3.15, yc1 = 3.95, zc0 = -0.35;
  const yAt0 = yc0 + (yc1 - yc0) * 0.35 / (ZF + 0.35);
  for (const x of [0.02, W - 0.02]) {
    cuad([x, 3.08, 0], [x, 3.08, ZF], [x, yc1, ZF], [x, yAt0, 0], 'liso', BLANCO);
  }
  const nC = 40, dC = W / nC;
  for (let i = 0; i < nC; i++) {
    const a = i * dC, m = a + dC / 2, b = a + dC;
    cuad([a, yc0, zc0], [m, yc0 + 0.07, zc0], [m, yc1 + 0.07, ZF], [a, yc1, ZF], 'metal', LAMINA);
    cuad([m, yc0 + 0.07, zc0], [b, yc0, zc0], [b, yc1, ZF], [m, yc1 + 0.07, ZF], 'metal', LAMINA2);
  }
  // canopy front beam and rafters
  caja(0, W, 2.98, 3.2, 0, 0.1, 'metal', NEGRO);
  for (let i = 1; i < 5; i++) {
    const x = i * W / 5;
    cuad([x, yAt0 - 0.14, 0.05], [x, yAt0, 0.05], [x, yc1, ZF], [x, yc1 - 0.14, ZF], 'metal', NEGRO);
  }

  // ground floor wall behind the fence
  ventana('frente', 5.6, 8.1, 1.1, 2.75, ZF, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
  baranda('frente', 5.6, 8.1, 1.1, ZF - 0.08, { alto: 1.65, color: MARCO, cada: 0.2 });
  caja(3.9, 4.9, 0.08, 2.35, ZF - 0.05, ZF, 'liso', 0x4b3527);
  ventana('frente', 3.9, 4.9, 2.4, 2.8, ZF, { vidrio: VID, marco: MARCO });
  ventana('frente', 0.7, 3.1, 1.0, 2.75, ZF, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });

  // full height dark metal fence and gates
  const F0 = 0.15, F1 = W - 0.3;
  baranda('frente', F0, F1, 0.05, 0.05, { alto: 2.95, color: NEGRO, cada: 0.12 });
  for (const x of [F0, 1.6, 3.95, 6.3, F1 - 0.09]) {
    caja(x, x + 0.09, 0, 3.0, 0, 0.1, 'metal', NEGRO);
  }
  for (const y of [0.08, 1.05, 2.3]) {
    caja(F0, F1, y, y + 0.07, 0.01, 0.09, 'metal', NEGRO);
  }
  // solid lower kick plate and lock box on the pedestrian gate
  caja(F0, F1, 0.08, 0.4, 0.03, 0.07, 'metal', 0x303036);
  caja(1.42, 1.6, 1.0, 1.25, -0.02, 0.1, 'metal', 0x3c3c42);

  // ---------- back elevation ----------
  for (const [a, b] of [[0.9, 3.1], [5.9, 8.1]]) {
    ventana('fondo', a, b, 4.5, 5.9, ZR, { vidrio: VID, marco: 0xd0d0d0, nx: 3, ny: 1 });
  }
  ventana('fondo', 1.0, 4.2, 0.1, 2.4, 20, { vidrio: VID, marco: 0xd0d0d0, nx: 4, ny: 1 });
  ventana('fondo', 5.8, 7.8, 1.0, 2.4, 20, { vidrio: VID, marco: 0xd0d0d0, nx: 2, ny: 1 });

  // skylight on the rear low roof
  caja(3.4, 5.7, 3.25, 3.5, 14.8, 17.2, 'metal', 0x8d9296);
  techo(3.5, 5.6, 14.9, 17.1, 3.52, 'vidrio', 0x7d95a3);
}
