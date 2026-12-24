export const medidas = { ancho: 21.7, fondo: 60.2, alto: 36 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb98763, LAD2 = 0xa87553, LOSA = 0xc9a587, GRIS = 0x9b938d, GRIS2 = 0x857e79;
  const VID = 0x40505c, VAZ = 0x6d8fb3, MAR = 0x4a3c33, BLA = 0xdfe3e6, OSC = 0x33302e;
  const X0 = 0.4, X1 = 21.3, XM = 7, ZB = 27, ZF = 1.2;

  // ---------- Brick front building: cores ----------
  caja(XM, X1, 0, 15.4, ZF, ZB, 'ladrillo', LAD);
  caja(X0, XM, 0, 12.6, ZF + 0.8, ZB, 'ladrillo', LAD);

  // front skin of the taller right section, with really recessed openings
  const piers = [[7, 8.3], [12.1, 13], [16.8, 17.7], [20.5, X1]];
  const bays = [[8.3, 12.1], [13, 16.8], [17.7, 20.5]];
  caja(XM, X1, 11, 16, 0, ZF, 'ladrillo', LAD);
  caja(XM, X1, 7.5, 8.9, 0, ZF, 'ladrillo', LAD);
  caja(XM, X1, 4.1, 5.4, 0, ZF, 'ladrillo', LAD);
  for (const q of piers) {
    caja(q[0], q[1], 0, 4.1, 0, ZF, 'ladrillo', LAD2);
    caja(q[0], q[1], 5.4, 7.5, 0, ZF, 'ladrillo', LAD);
    caja(q[0], q[1], 8.9, 11, 0, ZF, 'ladrillo', LAD);
  }
  for (const b of bays) {
    ventana('frente', b[0] + 0.1, b[1] - 0.1, 5.5, 7.4, ZF, {vidrio: VID, marco: MAR, nx: 4});
    ventana('frente', b[0] + 0.1, b[1] - 0.1, 9, 10.9, ZF, {vidrio: VID, marco: MAR, nx: 4});
  }
  // projecting sills and canopy slab over the ground floor
  caja(XM, X1, 7.4, 7.6, -0.25, 0, 'concreto', LOSA);
  caja(XM, X1, 10.95, 11.15, -0.25, 0, 'concreto', LOSA);
  caja(X0, X1, 3.95, 4.3, -1, 0, 'concreto', LOSA);
  caja(X0, XM, 3.95, 4.3, 0, ZF + 0.8, 'concreto', LOSA);

  // ground floor shopfronts
  for (let i = 0; i < 3; i++) {
    const b = bays[i];
    if (i === 1) {
      ventana('frente', b[0] + 0.1, b[0] + 1.1, 0.2, 3, ZF, {vidrio: VID, marco: OSC});
      ventana('frente', b[0] + 1.15, b[1] - 1.15, 0.05, 3, ZF, {vidrio: 0x2e3a42, marco: OSC, nx: 2});
      ventana('frente', b[1] - 1.1, b[1] - 0.1, 0.2, 3, ZF, {vidrio: VID, marco: OSC});
    } else {
      ventana('frente', b[0] + 0.1, b[1] - 0.1, 0.4, 3, ZF, {vidrio: VID, marco: OSC, nx: 3});
    }
    caja(b[0], b[1], 3.05, 3.9, 0.45, ZF, 'liso', OSC);
  }

  // lower, set-back left section
  const ZL = ZF + 0.8;
  ventana('frente', 1.2, 3.5, 0.4, 3.1, ZL, {vidrio: VID, marco: OSC, nx: 2});
  ventana('frente', 3.9, 6.4, 0.1, 3.1, ZL, {vidrio: VID, marco: OSC, nx: 3});
  for (const y of [5.4, 8.9]) {
    ventana('frente', 1.3, 3.4, y, y + 2, ZL, {vidrio: VID, marco: MAR, nx: 2});
    ventana('frente', 4.1, 6.2, y, y + 2, ZL, {vidrio: VID, marco: MAR, nx: 2});
    caja(X0, XM, y - 0.35, y - 0.1, ZL - 0.4, ZL, 'concreto', LOSA);
  }
  caja(X0, X0 + 0.7, 0, 12.6, 0.8, ZL, 'ladrillo', LAD2);

  // brick roofs and parapets
  caja(XM, X1, 15.4, 16, ZB - 0.3, ZB, 'ladrillo', LAD);
  caja(X1 - 0.25, X1, 15.4, 16, ZF, ZB - 0.3, 'ladrillo', LAD);
  caja(XM, XM + 0.25, 15.4, 16, ZF, ZB - 0.3, 'ladrillo', LAD);
  caja(X0, XM, 12.6, 13.2, ZL, ZL + 0.25, 'ladrillo', LAD);
  caja(X0, X0 + 0.25, 12.6, 13.2, ZL + 0.25, ZB, 'ladrillo', LAD);
  caja(XM, X1, 16, 16.12, -0.08, ZF, 'concreto', LOSA);
  techo(XM + 0.25, X1 - 0.25, ZF, ZB - 0.3, 15.43, 'concreto', 0x8c8680);
  techo(X0 + 0.25, XM, ZL + 0.25, ZB, 12.63, 'concreto', 0x8c8680);
  caja(10, 13, 15.4, 17, 14, 17, 'metal', 0xa9adaf);
  caja(15, 17, 15.4, 16.7, 18, 20, 'metal', 0xb5b8b9);

  // right side: same rhythm between brick bands; left side: party wall
  for (let i = 0; i < 5; i++) {
    const a = 2.6 + i * 4.9;
    ventana('der', a, a + 3.6, 5.5, 7.4, X1, {vidrio: VID, marco: MAR, nx: 4});
    ventana('der', a, a + 3.6, 9, 10.9, X1, {vidrio: VID, marco: MAR, nx: 4});
    ventana('der', a, a + 3.6, 0.5, 3.1, X1, {vidrio: VID, marco: OSC, nx: 3});
  }
  for (const y of [4.1, 7.6, 11.05]) caja(X1, X1 + 0.15, y - 0.12, y + 0.12, 0, ZB, 'concreto', LOSA);

  // ---------- Grey tower behind ----------
  const T0 = 1.5, T1 = 20.4, Z0 = 26, Z1 = 52, H = 33;
  caja(T0, T1, 0, H, Z0, Z1, 'concreto', GRIS);
  const piso = 3.2;
  // front windows: square panes in pairs, visible above the brick roof
  for (let f = 0; f < 4; f++) {
    const y = 17.1 + f * piso;
    for (let g = 0; g < 4; g++) {
      const a = T0 + 0.75 + g * 4.6;
      ventana('frente', a, a + 1.6, y, y + 1.8, Z0, {vidrio: VAZ, marco: BLA, nx: 2});
      ventana('frente', a + 1.95, a + 3.55, y, y + 1.8, Z0, {vidrio: VAZ, marco: BLA, nx: 2});
    }
  }
  // sides and back
  for (let f = 0; f < 9; f++) {
    const y = f === 8 ? 26.7 : 1.1 + f * piso;
    for (let g = 0; g < 5; g++) {
      const a = 28 + g * 4.8;
      ventana('der', a, a + 1.6, y, y + 1.8, T1, {vidrio: VAZ, marco: BLA});
      ventana('der', a + 1.95, a + 3.55, y, y + 1.8, T1, {vidrio: VAZ, marco: BLA});
      if (f > 3 && g % 2 === 0) ventana('izq', a, a + 1.6, y, y + 1.8, T0, {vidrio: VAZ, marco: BLA});
    }
    if (f > 0) for (let g = 0; g < 4; g++) {
      const a = T0 + 0.95 + g * 4.6;
      ventana('fondo', a, a + 3.2, y + 0.1, y + 1.8, Z1, {vidrio: VAZ, marco: BLA, nx: 3});
    }
  }
  // thin panel joints on the tower
  for (let f = 0; f < 5; f++) {
    const y = 16.6 + f * piso;
    caja(T0, T1, y, y + 0.1, Z0 - 0.05, Z0, 'liso', GRIS2);
    caja(T1, T1 + 0.05, y, y + 0.1, Z0, Z1, 'liso', GRIS2);
    caja(T0 - 0.05, T0, y, y + 0.1, Z0, Z1, 'liso', GRIS2);
  }
  // cornice and light metal/glass sloped crown
  caja(T0 - 0.15, T1 + 0.15, H, H + 0.35, Z0 - 0.15, Z1 + 0.15, 'concreto', 0xaaa39d);
  techo(T0, T1, Z0, Z1, H + 0.37, 'concreto', 0x8a8580);
  const c0 = T0 + 0.6, c1 = T1 - 0.6, yb = H + 0.35, yt = 35.7, za = 27, zt = 34, zc = 46;
  inclinado(c0, c1, yb, za, yt, zt, 'vidrio', 0xa9bccb);
  techo(c0, c1, zt, zc, yt, 'metal', BLA);
  pano('fondo', c0, c1, yb, yt, zc, 'liso', BLA);
  for (const x of [c0, c1])
    cuad([x, yb, za], [x, yb, zc], [x, yt, zc], [x, yt, zt], 'liso', 0xc9ced1);
  caja(c0 - 0.1, c1 + 0.1, yt - 0.12, 35.85, zt - 0.12, zt + 0.12, 'metal', BLA);
  for (let i = 0; i <= 8; i++) {
    const x = c0 + (c1 - c0 - 0.12) * i / 8;
    inclinado(x, x + 0.12, yb + 0.05, za, yt + 0.05, zt, 'metal', BLA);
  }
  baranda('frente', T0, T1, H + 0.35, Z0 + 0.1, {alto: 0.9, color: BLA, cada: 1.5});

  // ---------- Low rear annex ----------
  caja(3, 18.8, 0, 4.2, Z1, 57, 'ladrillo', LAD2);
  techo(3, 18.8, Z1, 57, 4.23, 'concreto', 0x8c8680);
  for (let i = 0; i < 3; i++)
    ventana('fondo', 4.2 + i * 5, 7.6 + i * 5, 1, 3, 57, {vidrio: VID, marco: MAR, nx: 3});
}
