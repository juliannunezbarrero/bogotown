export const medidas = { ancho: 9.2, fondo: 110, alto: 3.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcd6, SUCIO = 0xb9b8b0, TEJA = 0x75736e, TEJA2 = 0x8b8983, BORDE = 0x4c4a47;
  const OSCURO = 0x2d2b2a, MADERA = 0x4a4038, VERDE = 0x2f7a55, AZUL = 0x34466e, NARANJA = 0xc9683c, ROJO = 0xa63a32;
  const VID = 0x2c353a, MARCO = 0x55534f;
  const XI = 5.4, XD = 9.0, EI = 5.12, ED = 9.18, G = 0.12;
  const yR = (x, d) => 3.3 + d - (x - EI) * 0.55 / (ED - EI);

  // ---------- long single-pitch roof, by sections ----------
  function cubierta(z0, z1, d) {
    const a = yR(EI, d), b = yR(ED, d);
    cuad([EI, a, z0], [EI, a, z1], [ED, b, z1], [ED, b, z0], 'liso', TEJA);
    cuad([EI, a - G, z0], [ED, b - G, z0], [ED, b - G, z1], [EI, a - G, z1], 'liso', BORDE);
    pano('izq', z0, z1, a - G, a, EI, 'liso', BORDE);
    pano('der', z0, z1, b - G, b, ED, 'liso', BORDE);
    for (const z of [z0, z1])
      cuad([EI, a - G, z], [ED, b - G, z], [ED, b, z], [EI, a, z], 'liso', BORDE);
    // overlapping corrugated sheets
    const n = Math.round((z1 - z0) / 1.0), s = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const z = z0 + (i + 0.45) * s;
      cuad([EI, a + 0.012, z], [EI, a + 0.012, z + 0.14], [ED, b + 0.012, z + 0.14], [ED, b + 0.012, z], 'liso', i % 3 ? TEJA2 : 0x5f5d59);
    }
  }
  // wedge between the wall top and the sloped roof
  function cuna(z, d, x0, color) {
    const y = 2.6 + d;
    cuad([x0, y, z], [XD, y, z], [XD, yR(XD, d) - G, z], [x0, yR(x0, d) - G, z], 'liso', color);
  }

  // ---------- section A (z 0 - 41): open stalls with painted fronts ----------
  const XR = 6.5;
  caja(XI, XD, 0, 2.6, 0.25, 0.9, 'liso', BLANCO);
  cuna(0.25, 0, XI, BLANCO);
  cuna(0.9, 0, XI, OSCURO);
  pano('izq', 0.25, 0.9, 2.6, yR(XI, 0) - G, XI, 'liso', BLANCO);
  caja(XR, XD, 0, 2.6, 0.9, 41, 'liso', BLANCO);
  pano('izq', 0.9, 41, 0, yR(XR, 0) - G, XR - 0.02, 'liso', OSCURO);
  pano('der', 0.25, 41, 2.6, yR(XD, 0) - G, XD, 'liso', BLANCO);
  techo(XI, XR, 0.9, 41, 0.04, 'concreto', 0x77736b);
  cubierta(0.02, 41.2, 0);

  // timber posts and header beam
  for (let i = 0; i <= 13; i++) {
    const z = 1.0 + i * 3.05;
    caja(XI + 0.04, XI + 0.18, 0, 3.13, z, z + 0.14, 'liso', MADERA);
  }
  caja(XI + 0.04, XI + 0.16, 2.92, 3.12, 0.9, 41, 'liso', MADERA);
  // stall partitions
  for (let i = 1; i <= 6; i++) caja(XI + 0.2, XR, 0, 2.95, 1 + i * 6.1, 1.12 + i * 6.1, 'liso', 0x6d6962);

  // striped painted fronts
  function franjas(z0, z1, cols, h) {
    const s = h / cols.length;
    for (let i = 0; i < cols.length; i++)
      caja(XI - (i % 2 ? 0 : 0.03), XI + 0.14, i * s, (i + 1) * s, z0, z1, 'liso', cols[i]);
  }
  franjas(1.7, 6.2, [VERDE, 0xd9ddd6, VERDE, 0xd9ddd6, VERDE], 2.1);
  franjas(6.3, 10.9, [VERDE, 0xd9ddd6, VERDE, 0xd9ddd6, VERDE], 2.1);
  franjas(11.4, 14.6, [AZUL, NARANJA, AZUL, NARANJA, AZUL], 2.1);
  franjas(14.7, 18.2, [AZUL, NARANJA, AZUL, NARANJA, AZUL], 2.1);
  // red / multicoloured painted drums at the ends
  franjas(0.92, 1.6, [ROJO, 0x7e2f2b, ROJO], 2.2);
  franjas(22.3, 23.3, [ROJO, AZUL, NARANJA, AZUL], 2.2);
  franjas(23.4, 24.4, [AZUL, ROJO, AZUL, ROJO], 2.2);
  // dark gate between the murals
  caja(XI + 0.06, XI + 0.14, 0, 2.3, 18.9, 21.6, 'metal', 0x35383a);
  pano('izq', 20.2, 20.26, 0, 2.3, XI + 0.05, 'metal', 0x777777);

  // whitish panels with green graffiti
  for (let i = 0; i < 6; i++) {
    const z = 25.1 + i * 2.65;
    caja(XI, XI + 0.14, 0, 2.35, z, z + 1.9, 'liso', i % 2 ? 0xc7cec6 : BLANCO);
    pano('izq', z + 0.2, z + 0.75, 0.5, 1.75, XI - 0.012, 'liso', i % 2 ? 0x6f9a80 : 0x87a894);
    pano('izq', z + 0.95, z + 1.6, 0.85, 1.35, XI - 0.012, 'liso', i % 3 ? 0x4f6f60 : 0x9c5a50);
  }

  // ---------- section B (z 41 - 110): closed white rooms ----------
  const D = -0.2;
  caja(XI, XD, 0, 2.4, 41, 109.75, 'liso', BLANCO);
  cuna(41, D, XI, BLANCO);
  cuna(109.75, D, XI, BLANCO);
  pano('izq', 41, 109.75, 2.4, yR(XI, D) - G, XI, 'liso', BLANCO);
  pano('der', 41, 109.75, 2.4, yR(XD, D) - G, XD, 'liso', BLANCO);
  cubierta(41, 109.98, D);

  function puerta(z, color) {
    caja(XI - 0.05, XI, 0, 2.15, z, z + 0.95, 'metal', color);
    pano('izq', z + 0.75, z + 0.83, 1.0, 1.12, XI - 0.06, 'metal', 0xb0b0b0);
  }
  for (let i = 0; i < 6; i++) {
    const z = 42.2 + i * 5.7;
    puerta(z, i % 2 ? 0x55504b : 0x8a3d35);
    ventana('izq', z + 1.9, z + 3.5, 1.0, 2.0, XI, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    caja(XI - 0.04, XI, 0, 2.7, z + 4.6, z + 4.8, 'liso', SUCIO);
  }
  for (let i = 0; i < 3; i++) {
    const z = 90.6 + i * 6.2;
    puerta(z, i % 2 ? 0x8a3d35 : 0x55504b);
    ventana('izq', z + 2, z + 3.7, 1.0, 2.0, XI, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }

  // ---------- projecting room on the left (z 76.5 - 89.3) ----------
  const bz0 = 76.9, bz1 = 88.9, bx = 0.25;
  const yB = x => 2.75 + x * 0.075;
  caja(bx, XI, 0, 2.6, bz0, bz1, 'liso', BLANCO);
  for (const z of [bz0, bz1])
    cuad([bx, 2.6, z], [XI, 2.6, z], [XI, yB(XI) - 0.1, z], [bx, yB(bx) - 0.1, z], 'liso', BLANCO);
  pano('izq', bz0, bz1, 2.6, yB(bx) - 0.1, bx, 'liso', BLANCO);
  const r0 = 76.65, r1 = 89.15, rx0 = 0.03;
  cuad([rx0, yB(rx0), r0], [rx0, yB(rx0), r1], [XI, yB(XI), r1], [XI, yB(XI), r0], 'liso', TEJA);
  cuad([rx0, yB(rx0) - 0.1, r0], [rx0, yB(rx0) - 0.1, r1], [XI, yB(XI) - 0.1, r1], [XI, yB(XI) - 0.1, r0], 'liso', BORDE);
  for (const z of [r0, r1])
    cuad([rx0, yB(rx0) - 0.1, z], [XI, yB(XI) - 0.1, z], [XI, yB(XI), z], [rx0, yB(rx0), z], 'liso', BORDE);
  pano('izq', r0, r1, yB(rx0) - 0.1, yB(rx0), rx0, 'liso', BORDE);
  pano('der', r0, r1, yB(XI) - 0.1, yB(XI), XI, 'liso', BORDE);
  for (let i = 0; i < 12; i++) {
    const z = r0 + 0.5 + i;
    cuad([rx0, yB(rx0) + 0.012, z], [rx0, yB(rx0) + 0.012, z + 0.14], [XI, yB(XI) + 0.012, z + 0.14], [XI, yB(XI) + 0.012, z], 'liso', TEJA2);
  }
  ventana('frente', 0.8, 2.7, 1.0, 2.05, bz0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(3.6, 4.55, 0, 2.15, bz0 - 0.05, bz0, 'metal', 0x55504b);
  ventana('izq', 78, 80, 1.0, 2.05, bx, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('izq', 81.8, 83.8, 1.0, 2.05, bx, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(bx - 0.05, bx, 0, 2.15, 85.4, 86.4, 'metal', 0x8a3d35);
  ventana('fondo', 1.6, 3.4, 1.0, 2.05, bz1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- main end facade (z = 0) ----------
  const F = 0.25;
  pano('frente', XI, XD, 0, 0.35, F - 0.012, 'liso', 0x8f8f86);
  ventana('frente', 5.75, 7.25, 0.95, 1.85, F, {vidrio: 0x26302f, marco: 0x3b4541, nx: 2, ny: 1});
  pano('frente', 6.2, 6.8, 1.91, 2.12, F - 0.015, 'liso', 0x35433e);
  // faded graffiti
  pano('frente', 7.35, 7.6, 0.6, 1.5, F - 0.015, 'liso', ROJO);
  pano('frente', 7.6, 7.85, 0.6, 1.25, F - 0.015, 'liso', 0x5c8063);
  pano('frente', 7.85, 8.15, 0.45, 0.85, F - 0.015, 'liso', ROJO);
  // small louvred vent window
  ventana('frente', 8.15, 8.75, 1.35, 1.8, F, {vidrio: VID, marco: 0x77766f, grosor: 0.05, nx: 1, ny: 3});

  // ---------- right side: party wall with pilasters and small vents ----------
  for (let i = 0; i <= 18; i++) {
    const z = 0.3 + i * 6.06;
    caja(XD, XD + 0.06, 0, 2.4, z, z + 0.25, 'liso', SUCIO);
    if (i < 18 && i % 2 === 1)
      ventana('der', z + 2.6, z + 3.6, 1.6, 2.1, XD, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  pano('der', 0.25, 109.75, 0, 0.35, XD + 0.012, 'liso', 0x8f8f86);
  pano('izq', 41, 76.9, 0, 0.3, XI - 0.012, 'liso', 0x8f8f86);
  pano('izq', 88.9, 109.75, 0, 0.3, XI - 0.012, 'liso', 0x8f8f86);
  pano('izq', bz0, bz1, 0, 0.3, bx - 0.012, 'liso', 0x8f8f86);

  // ---------- back ----------
  caja(5.9, 6.85, 0, 2.1, 109.75, 109.8, 'metal', 0x55504b);
  ventana('fondo', 7.4, 8.5, 1.0, 1.9, 109.75, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // weights holding the roof sheets along the eave
  for (let i = 0; i < 14; i++) {
    const z = 1.8 + i * 2.8, x = 5.45 + (i % 3) * 0.3;
    caja(x, x + 0.25, yR(x, 0) - 0.08, yR(x, 0) + 0.07, z, z + 0.35, 'concreto', 0x5a5752);
  }
}
