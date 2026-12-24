export const medidas = { ancho: 7.3, fondo: 36, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb3a58c, BEIGE2 = 0x9d9079, LAD = 0x9c5f47, LAD2 = 0x87513e;
  const CONC = 0x8f8a80, MAD = 0x4d4034, ZINC = 0x858883, OXIDO = 0x6f5344;
  const BLANCO = 0xd6d6d0, OLIVA = 0x77704a, LONA = 0xb9b6ad, VID = 0x3c484d;
  const X0 = 0.1, X1 = 7.2, H = 2.9, L = 3.1;

  // ---------- Ground floor ----------
  caja(X0, 4.3, 0, H, 0, 15, 'liso', BEIGE);
  caja(4.3, X1, 0, H, 0.06, 15, 'ladrillo', LAD);
  caja(X0, X1, H, L, -0.12, 15, 'concreto', CONC);
  // plinth and exposed concrete frame
  caja(X0, 4.3, 0, 0.3, -0.03, 0, 'concreto', BEIGE2);
  for (const x of [X0, 4.2, X1 - 0.22]) caja(x, x + 0.22, 0, H, -0.04, 0.1, 'concreto', CONC);

  // white double metal door
  caja(0.75, 2.55, 0, 2.35, -0.05, 0, 'metal', 0xa9aaa5);
  for (let i = 0; i < 2; i++) {
    const a = 0.82 + i * 0.85;
    caja(a, a + 0.81, 0.05, 2.28, -0.08, -0.05, 'metal', BLANCO);
    for (let k = 1; k < 4; k++) caja(a + 0.05, a + 0.76, k * 0.55, k * 0.55 + 0.03, -0.095, -0.08, 'metal', 0xb8b8b2);
  }
  caja(1.7, 1.76, 1.0, 1.2, -0.12, -0.08, 'metal', 0x444444);
  // small window and meter box
  ventana('frente', 2.95, 3.95, 1.15, 2.2, 0, {vidrio: VID, marco: 0x5e5a50, nx: 2, ny: 1});
  for (let i = 0; i < 6; i++) {
    const x = 3.02 + i * 0.165;
    caja(x, x + 0.02, 1.15, 2.2, -0.09, 0, 'metal', 0x4b4a45);
  }
  caja(2.65, 2.85, 1.2, 1.65, -0.08, 0, 'metal', 0xc4c4be);
  // brick part: window with lintel and sill
  ventana('frente', 5.05, 6.45, 1.1, 2.2, 0.06, {vidrio: VID, marco: 0x6a665c, nx: 3, ny: 1});
  caja(4.9, 6.6, 2.26, 2.42, 0, 0.06, 'concreto', CONC);
  caja(4.95, 6.55, 0.94, 1.04, -0.05, 0.06, 'concreto', CONC);

  // ---------- Upper floor: improvised shed behind an open terrace ----------
  const ZT = 2.6, ZB = 11, HS = 5.0;
  caja(X0, 3.7, L, HS, ZT, ZB, 'ladrillo', LAD2);
  caja(3.7, X1, L, HS, ZT, ZB, 'metal', ZINC);
  for (let i = 0; i < 14; i++) {
    const x = 3.75 + i * 0.245;
    caja(x, x + 0.08, L, HS, ZT - 0.04, ZT, 'metal', i % 4 === 1 ? OXIDO : 0x989b96);
  }
  ventana('frente', 0.5, 1.8, 3.9, 4.75, ZT, {vidrio: VID, marco: 0x5a5148, nx: 2, ny: 1});
  caja(2.4, 3.25, L, 4.9, ZT - 0.05, ZT, 'metal', 0x5c4a3c);
  ventana('frente', 4.9, 6.2, 3.95, 4.7, ZT - 0.04, {vidrio: VID, marco: 0x6a6a66, nx: 2, ny: 1});
  // corrugated sides
  for (let i = 0; i < 26; i++) {
    const z = ZT + 0.1 + i * 0.32;
    caja(X1, X1 + 0.04, L, HS, z, z + 0.1, 'metal', i % 5 === 2 ? OXIDO : 0x989b96);
  }
  // pale tarp hanging over the left side
  caja(X0 - 0.05, X0, L, 4.85, 0.1, 8.5, 'liso', LONA);
  for (let i = 0; i < 9; i++) {
    const z = 0.3 + i * 0.95;
    caja(X0 - 0.09, X0 - 0.05, L, 4.8, z, z + 0.12, 'liso', 0xa5a298);
  }

  // posts and beams of the terrace canopy
  for (const x of [X0, 2.4, 4.7, X1 - 0.12]) {
    caja(x, x + 0.12, L, 4.88, 0.05, 0.17, 'liso', MAD);
    caja(x, x + 0.12, 4.88, 5.0, -0.3, ZT, 'liso', MAD);
  }
  caja(X0, X1, 4.76, 4.9, 0.05, 0.17, 'liso', MAD);

  // sheet roof, slightly sloping to the street, in uneven patches
  const patches = [0x77766f, 0x6d5a4c, 0x83847f, 0x74706a, 0x7d6657, 0x868883];
  const w = (X1 - X0) / 6;
  for (let i = 0; i < 6; i++) {
    const a = X0 + i * w, b = a + w;
    inclinado(a, b, 5.0, -0.4, 5.32, ZB + 0.2, 'metal', patches[i]);
    inclinado(a, b, 4.96, -0.4, 5.28, ZB + 0.2, 'metal', 0x4c4740);
    for (let k = 0; k < 4; k++) {
      const x = a + 0.1 + k * w / 4;
      inclinado(x, x + 0.09, 5.03, -0.4, 5.35, ZB + 0.2, 'metal', 0x92928c);
    }
  }
  caja(X0, X1, 4.93, 5.02, -0.42, -0.36, 'liso', MAD);
  // closing triangles and rear strip under the sheets
  for (const x of [X0 + 0.01, X1 - 0.01])
    cuad([x, 4.95, ZT], [x, 4.95, ZB], [x, 5.31, ZB], [x, 5.08, ZT], 'liso', MAD);
  pano('fondo', X0, X1, 4.95, 5.31, ZB, 'liso', MAD);
  pano('frente', X0, X1, 4.95, 5.08, ZT, 'liso', MAD);

  // terrace railing
  baranda('frente', X0, X1, L, -0.02, {alto: 0.85, color: 0xa39a8c, cada: 0.16});

  // stored sacks and junk behind the railing
  const sacos = [0xc9c7bd, 0x8fa3a0, 0xb5a98d, 0xd8d6ce, 0x6f8791, 0xa8785c];
  for (let i = 0; i < 11; i++) {
    const x = 0.4 + i * 0.58;
    const h = 0.55 + ((i * 7) % 5) * 0.09;
    caja(x, x + 0.54, L, L + h, 0.35, 1.15, 'liso', sacos[i % 6]);
    if (i % 3 !== 1) caja(x + 0.06, x + 0.48, L + h, L + h + 0.36, 0.45, 1.05, 'liso', sacos[(i * 5 + 2) % 6]);
  }

  // things lying on the roof: timber, bricks weighting the sheets
  for (let i = 0; i < 5; i++) {
    const x = 0.7 + i * 1.35, z = 1.2 + (i % 3) * 2.4;
    const y = 5.0 + (z + 0.4) * 0.0276;
    caja(x, x + 0.4, y - 0.02, y + 0.18, z, z + 0.22, 'ladrillo', LAD);
  }
  caja(3.6, 6.6, 5.05, 5.24, 3.2, 3.32, 'liso', MAD);

  // blue ladder-like steel frame
  const AZ = 0x2f5fa8;
  caja(1.3, 1.37, L, 6.9, 2.5, 2.57, 'metal', AZ);
  caja(1.93, 2.0, L, 6.9, 2.5, 2.57, 'metal', AZ);
  for (let i = 0; i < 4; i++) caja(1.3, 2.0, 5.4 + i * 0.47, 5.46 + i * 0.47, 2.5, 2.57, 'metal', AZ);

  // ---------- Slab behind the shed ----------
  caja(X0, X1, L, L + 0.6, 14.85, 15, 'ladrillo', LAD);
  caja(X0, X0 + 0.15, L, L + 0.6, ZB, 14.85, 'ladrillo', LAD);
  caja(X1 - 0.15, X1, L, L + 0.6, ZB, 14.85, 'ladrillo', LAD);
  ventana('fondo', 1.2, 2.6, 3.9, 4.7, ZB, {vidrio: VID, marco: 0x5a5148, nx: 2});
  caja(4.4, 5.3, L, 4.9, ZB, ZB + 0.05, 'metal', 0x5c4a3c);
  // rear face of the ground floor
  ventana('fondo', 0.9, 2.5, 1.0, 2.2, 15, {vidrio: VID, marco: 0x6a665c, nx: 2});
  caja(3.2, 4.1, 0, 2.2, 15, 15.05, 'metal', OLIVA);
  ventana('fondo', 4.9, 6.4, 1.0, 2.2, 15, {vidrio: VID, marco: 0x6a665c, nx: 2});

  // ---------- Yard with brick party walls ----------
  caja(X0, X1, 0, 0.06, 15, 29, 'concreto', 0x7d7a72);
  caja(X0, X0 + 0.16, 0, 2.4, 15, 29, 'ladrillo', LAD);
  caja(X1 - 0.16, X1, 0, 2.4, 15, 29, 'ladrillo', LAD);
  for (let i = 0; i < 4; i++) {
    const z = 17.6 + i * 2.9;
    caja(X0 - 0.03, X0 + 0.2, 0, 2.45, z, z + 0.22, 'concreto', CONC);
    caja(X1 - 0.2, X1 + 0.03, 0, 2.45, z, z + 0.22, 'concreto', CONC);
  }

  // ---------- Rear outbuilding ----------
  caja(X0, X1, 0, 2.6, 29, 35.7, 'ladrillo', LAD2);
  inclinado(X0, X1, 2.62, 28.7, 2.95, 35.8, 'metal', ZINC);
  for (const x of [X0 + 0.01, X1 - 0.01])
    cuad([x, 2.58, 29], [x, 2.58, 35.7], [x, 2.94, 35.7], [x, 2.63, 29], 'ladrillo', LAD2);
  pano('fondo', X0, X1, 2.58, 2.94, 35.7, 'ladrillo', LAD2);
  ventana('frente', 0.9, 2.4, 1.0, 2.1, 29, {vidrio: VID, marco: 0x6a665c, nx: 2});
  caja(3.2, 4.1, 0, 2.1, 28.95, 29, 'metal', OLIVA);
  ventana('frente', 4.9, 6.4, 1.0, 2.1, 29, {vidrio: VID, marco: 0x6a665c, nx: 2});
  ventana('fondo', 3.0, 4.2, 1.4, 2.1, 35.7, {vidrio: VID, marco: 0x6a665c, nx: 2});
}
