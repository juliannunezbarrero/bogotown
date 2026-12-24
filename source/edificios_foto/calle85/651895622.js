export const medidas = { ancho: 39.3, fondo: 30.8, alto: 60.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb87355, BR2 = 0xa9674b, TERRA = 0xb9603a, JUNTA = 0x7d3d26;
  const NEGRO = 0x24252a, GRIS = 0xa9a7a2, VID = 0x7d92a3, MARCO = 0x37332f;
  const CLARO = 0xd9b49c, SOFITO = 0x6d625a, VERDE = 0x4c6a33;
  const N = 18, H = 2.9, B = 4.3, S = 3.7;
  const T = B + N * H, P = T + 1.2;

  // ---------- Ground floor: recessed dark base and columns ----------
  caja(3, 27.3, 0, S, 7, 26.5, 'ladrillo', 0x6b4030);
  for (const x of [3.2, 8.6, 14.2, 20.6, 25.6]) caja(x, x + 1, 0, S, 3.8, 4.8, 'concreto', 0x9a948b);
  for (const x of [4.6, 10, 16, 21.8]) ventana('frente', x, x + 3.4, 0.3, 2.9, 7, {vidrio: 0x3c474f, marco: NEGRO, nx: 3});

  // ---------- Tower volumes ----------
  caja(2, 29.3, S, T, 4.7, 27, 'ladrillo', BR);
  caja(2, 17.2, S, T, 3.5, 4.7, 'ladrillo', BR);
  caja(17.2, 19, S, P, 2.5, 4.7, 'ladrillo', BR);
  caja(27.5, 29.3, S, P, 2.5, 4.7, 'ladrillo', BR);
  // side facade stepping outwards towards the back
  caja(29.3, 30.5, S, P, 8, 27, 'ladrillo', BR);
  caja(30.5, 31.7, S, P, 13, 27, 'ladrillo', BR);
  caja(31.7, 32.7, S, P, 18, 27, 'ladrillo', BR);
  caja(29.3, 29.55, 5, P, 7.88, 8, 'liso', CLARO);

  // ---------- Storeys ----------
  const PB = [[13, 3.5], [13.9, 1.9], [16.7, 1.9], [17.2, 2.5]];
  for (let f = 0; f <= N; f++) {
    const F = B + f * H, ultimo = f === N;
    // chamfered projecting bay: brick band
    const b0 = F - 0.55, b1 = ultimo ? P : F + 0.85;
    for (let k = 0; k < 3; k++) {
      const a = PB[k], c = PB[k + 1];
      cuad([a[0], b0, a[1]], [c[0], b0, c[1]], [c[0], b1, c[1]], [a[0], b1, a[1]], 'ladrillo', BR);
    }
    for (const y of [b0, b1]) {
      const col = y === b0 ? SOFITO : BR2;
      cuad([13, y, 3.5], [13.9, y, 1.9], [16.7, y, 1.9], [16.7, y, 3.5], 'liso', col);
      cuad([16.7, y, 3.5], [16.7, y, 1.9], [17.2, y, 2.5], [17.2, y, 3.5], 'liso', col);
    }
    // balcony band
    caja(19, 27.5, F - 0.55, ultimo ? P : F + 0.55, 2.5, 4.7, 'ladrillo', BR);
    if (ultimo) break;

    // bay glazing
    const w0 = F + 0.85, w1 = F + H - 0.55;
    ventana('frente', 14.1, 17.2, w0, w1, 2.6, {vidrio: VID, marco: MARCO, nx: 2});
    cuad([13.3, w0, 3.5], [14.1, w0, 2.6], [14.1, w1, 2.6], [13.3, w1, 3.5], 'vidrio', VID);

    // balcony interior: brick pier, angled glazing, rear window
    const c0 = F + 0.55, c1 = F + H - 0.55;
    caja(22.9, 23.7, c0, c1, 3.6, 4.7, 'ladrillo', BR2);
    cuad([19, c0, 2.9], [22.9, c0, 3.7], [22.9, c1, 3.7], [19, c1, 2.9], 'vidrio', 0x8ea3b0);
    caja(20.75, 20.85, c0, c1, 3.2, 3.32, 'metal', MARCO);
    ventana('frente', 23.8, 27.4, c0, c1 - 0.1, 4.7, {vidrio: 0x56646e, marco: MARCO, nx: 3});
    if (f === 5 || f === 7 || f === 8 || f === 9) {
      baranda('frente', 19, 27.5, c0, 2.6, {alto: 0.65, color: 0x8b98a5, vidrio: f === 5 ? 0xb9cbd3 : 0x6f86ab});
    } else {
      baranda('frente', 19, 27.5, c0, 2.6, {alto: 0.65, color: NEGRO, cada: f < 6 ? 0.5 : 0.9});
    }

    // left wing of the main facade
    for (const x of [3.2, 5.4, 7.9]) {
      ventana('frente', x, x + 1.05, F + 0.95, F + 2.15, 3.5, {vidrio: VID, marco: MARCO});
    }
    ventana('frente', 10, 12.7, F + 0.85, F + 2.2, 3.5, {vidrio: VID, marco: MARCO, nx: 2});

    // right side: window columns on the stepped faces
    if (f > 0) {
      ventana('der', 9, 11.7, F + 0.75, F + 2.3, 30.5, {vidrio: 0x9db2c0, marco: MARCO});
      ventana('der', 14, 16.7, F + 0.75, F + 2.3, 31.7, {vidrio: 0x9db2c0, marco: MARCO});
      ventana('der', 19.2, 21.6, F + 0.75, F + 2.3, 32.7, {vidrio: 0x9db2c0, marco: MARCO});
      pano('der', 23.8, 25.6, F + 0.75, F + 2.3, 32.72, 'vidrio', VID);
      pano('frente', 29.75, 30.2, F + 0.8, F + 2.1, 7.98, 'vidrio', 0x4b555d);
    }

    // left side and back
    for (const z of [6, 10.5, 16, 21.5]) {
      pano('izq', z, z + 1.8, F + 0.85, F + 2.2, 1.98, 'vidrio', VID);
    }
    for (const x of [4, 8.5, 13, 17.5, 22, 26.5]) {
      pano('fondo', x, x + 2.4, F + 0.8, F + 2.25, 27.02, 'vidrio', VID);
    }
  }

  // ---------- Roof ----------
  techo(2.3, 29.2, 4.7, 26.7, T + 0.02, 'concreto', 0x8f8b84);
  caja(2, 13, T, P, 3.5, 3.8, 'ladrillo', BR);
  caja(13, 17.2, T, P, 3.5, 3.8, 'ladrillo', BR);
  caja(2, 2.3, T, P, 3.8, 27, 'ladrillo', BR);
  caja(2.3, 29.3, T, P, 26.7, 27, 'ladrillo', BR);
  caja(29, 29.3, T, P, 4.7, 8, 'ladrillo', BR);
  caja(12, 21, T, 60.4, 11, 19, 'ladrillo', BR2);
  caja(11.8, 21.2, 60.4, 60.6, 10.8, 19.2, 'concreto', 0x99938a);
  for (const x of [13.5, 17]) pano('frente', x, x + 2, T + 1.7, T + 2.8, 10.98, 'vidrio', VID);

  // ---------- Right terrace podium ----------
  caja(27.3, 39.2, 0, 5, 0.05, 30, 'liso', TERRA);
  pano('der', 0.05, 30, 0, 5, 39.22, 'concreto', GRIS);
  pano('fondo', 27.3, 39.2, 0, 5, 30.02, 'concreto', GRIS);
  techo(27.3, 39.2, 0.05, 30, 5.01, 'concreto', 0x9b958b);
  for (let i = 1; i < 12; i++) {
    const y = i * 5 / 12;
    pano('frente', 27.3, 39.2, y - 0.015, y + 0.015, 0.03, 'liso', JUNTA);
  }
  for (let i = 1; i < 8; i++) {
    const x = 27.3 + i * 11.9 / 8;
    pano('frente', x - 0.015, x + 0.015, 0, 5, 0.025, 'liso', JUNTA);
  }
  caja(27.5, 39, 5, 5.75, 0.4, 1.4, 'liso', VERDE);
  caja(38, 39, 5, 5.6, 1.4, 9, 'liso', 0x425e2e);
  baranda('frente', 27.3, 39.1, 5, 0.25, {alto: 1.7, color: NEGRO, cada: 0.5});
  baranda('der', 0.25, 16, 5, 39.1, {alto: 1.7, color: NEGRO, cada: 0.8});
  // dark pergola on the terrace
  for (const x of [34, 37.3]) for (const z of [5, 10]) caja(x, x + 0.15, 5, 7.2, z, z + 0.15, 'metal', NEGRO);
  caja(33.8, 37.7, 7.2, 7.35, 4.8, 10.4, 'metal', NEGRO);
  // wall lamps at both ends of the terrace
  for (const x of [27.4, 38.8]) {
    caja(x, x + 0.1, 5, 6.1, 0.1, 0.2, 'metal', NEGRO);
    caja(x - 0.1, x + 0.2, 6.1, 6.4, 0.06, 0.36, 'liso', 0xe8e8e2);
  }

  // ---------- Street enclosure ----------
  caja(0, 3, 0, 1.7, 1.1, 1.4, 'liso', TERRA);
  baranda('frente', 0, 3, 1.7, 1.25, {alto: 0.7, color: NEGRO, cada: 0.4});
  caja(3, 3.2, 0, 2.6, 1.1, 1.4, 'metal', NEGRO);
  caja(3.2, 11.8, 0, 0.12, 1.2, 1.3, 'metal', NEGRO);
  baranda('frente', 3.2, 11.8, 0.12, 1.25, {alto: 2.3, color: NEGRO, cada: 0.35});
  caja(11.8, 12, 0, 2.6, 1.1, 1.4, 'metal', NEGRO);
  caja(12, 27.3, 0, 0.5, 1.1, 1.4, 'liso', TERRA);
  baranda('frente', 12, 26.2, 0.5, 1.25, {alto: 2, color: NEGRO, cada: 0.35});
  baranda('frente', 26.2, 27.3, 0.5, 1.25, {alto: 3.6, color: NEGRO, cada: 0.2});
  caja(26.3, 27.2, 0.5, 1.5, 1.1, 1.3, 'metal', 0x2c2c2e);
  // house number and small notice on the gate
  caja(12.1, 13.3, 0.5, 2.6, 1.14, 1.2, 'metal', NEGRO);
  aviso('frente', 12.15, 13.25, 1.85, 2.55, 1.12, '8-80', {fondo: 0x2b2d30, tinta: 0xffffff});
  caja(8, 8.7, 0.12, 2.2, 1.16, 1.2, 'metal', NEGRO);
  pano('frente', 8.05, 8.65, 1.7, 2.1, 1.14, 'liso', 0xe0a030);
}
