export const medidas = { ancho: 19.0, fondo: 29.1, alto: 23.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb87454, BR2 = 0xa9674a, BR3 = 0xb06d4e;
  const CO = 0xa9a196, CO2 = 0xbdb3a3, NEGRO = 0x1e2022;
  const MAD = 0x8f5232, MAD2 = 0x5a3220, VID = 0x5f7078, VID2 = 0x7f98a8;
  const H = 2.9, F0 = 3.1, N = 6;
  const f = i => F0 + i * H;
  const TOP = f(N); // 20.5

  // ---------- MAIN BLOCK ----------
  caja(4, 13, 2.95, TOP, 2.2, 14, 'ladrillo', BR);
  caja(4, 13, 0, 2.95, 5.5, 14, 'ladrillo', BR2);
  // full-height left pier
  caja(4, 5, 0, TOP + 1.0, 0.6, 2.2, 'ladrillo', BR);
  // right wall of the entrance porch
  caja(11.9, 13, 0, 2.95, 0.3, 5.5, 'ladrillo', BR);
  // free-standing concrete column
  caja(5.6, 6.0, 0, 2.95, 2.9, 3.4, 'concreto', CO);

  // projecting brick bands, parapet included
  for (let i = 0; i <= N; i++) {
    const y = f(i);
    const yt = i === N ? y + 1.0 : y + 1.1;
    caja(5, 13, y - 0.15, yt, 0, 2.2, 'ladrillo', BR);
    caja(5.02, 12.98, y - 0.27, y - 0.15, 0.1, 2.2, 'concreto', CO);
    // soldier course along the top and bottom of the band
    caja(5, 13.03, yt - 0.24, yt + 0.02, -0.04, 0.3, 'ladrillo', BR3);
    caja(5, 13.02, y - 0.15, y - 0.02, -0.025, 0.3, 'ladrillo', BR2);
  }

  // main facade windows
  for (let i = 0; i < N; i++) {
    const y0 = f(i) + 1.1, y1 = f(i + 1) - 0.27;
    const lleno = i >= 3;
    const xr = lleno ? 12.4 : 9.8;
    caja(5, xr, y0, y1, 0.6, 2.2, 'liso', NEGRO);
    ventana('frente', 5.05, xr, y0 + 0.02, y1, 0.6,
      {vidrio: lleno ? VID2 : VID, marco: NEGRO, grosor: 0.08, nx: lleno ? 5 : 3, ny: 1});
    ventana('der', 0.66, 2.15, y0 + 0.02, y1, xr, {vidrio: VID, marco: NEGRO, nx: 1, ny: 1});
    // dark sill rail
    caja(5.05, lleno ? 12.7 : 10, y0 + 0.02, y0 + 0.08, 0.15, 0.2, 'metal', NEGRO);
    if (!lleno) {
      // loggia with timber louvres
      pano('frente', 10.0, 12.8, y0, y1, 2.17, 'liso', MAD2);
      for (let k = 0; k < 9; k++) {
        const s = y0 + 0.06 + k * 0.165;
        caja(10.0, 12.8, s, s + 0.1, 2.08, 2.2, 'liso', MAD);
      }
      caja(11.36, 11.46, y0, y1, 2.04, 2.2, 'liso', MAD2);
    }
  }

  // ---------- ENTRANCE ----------
  techo(5, 11.9, 0.6, 5.5, 0.03, 'ladrillo', 0xa87a5c);
  caja(5, 11.9, 0, 0.02, 0.6, 5.5, 'ladrillo', 0xa87a5c);
  // slatted timber gate
  caja(5.1, 9.0, 0, 2.6, 5.42, 5.5, 'liso', 0x2c1a12);
  for (let k = 0; k < 13; k++) {
    caja(5.1, 9.0, 0.1 + k * 0.19, 0.23 + k * 0.19, 5.34, 5.44, 'liso', 0xa8663c);
  }
  for (const x of [5.1, 6.37, 7.64, 8.9]) caja(x, x + 0.1, 0, 2.6, 5.3, 5.44, 'liso', MAD);
  // timber and glass doors
  caja(9.15, 11.85, 0, 2.75, 5.38, 5.5, 'liso', MAD2);
  for (let k = 0; k < 3; k++) {
    const a = 9.25 + k * 0.87;
    ventana('frente', a, a + 0.76, 0.1, 2.15, 5.38, {vidrio: 0x46545a, marco: MAD, grosor: 0.1, nx: 1, ny: 3});
    ventana('frente', a, a + 0.76, 2.24, 2.68, 5.38, {vidrio: 0x46545a, marco: MAD, grosor: 0.06});
  }
  // house number and round lamp on the first band
  aviso('frente', 4.35, 4.95, 2.05, 2.4, 0.58, '-36', {fondo: BR, tinta: 0x1a1a1a});
  caja(8.9, 9.1, 3.55, 3.75, -0.07, 0, 'metal', 0x4a3a30);
  // intercom on the porch side wall
  caja(11.84, 11.9, 1.2, 1.9, 2.8, 3.2, 'metal', NEGRO);

  // ---------- RIGHT WING, SET BACK, CONCRETE BALCONIES ----------
  caja(13, 15.6, 3.3, 19.6, 4.5, 14, 'ladrillo', BR2);
  caja(13, 17.6, 0, 3.0, 4.2, 14, 'ladrillo', BR);
  caja(13, 17.7, 3.0, 3.75, 4.05, 14, 'concreto', CO2);
  ventana('frente', 13.15, 14.7, 0.75, 2.75, 4.2, {vidrio: 0x2f3a40, marco: NEGRO, nx: 1, ny: 1});
  ventana('frente', 15.5, 17.0, 1.3, 2.6, 4.2, {vidrio: 0x2f3a40, marco: NEGRO, nx: 2});
  baranda('frente', 13.05, 17.6, 3.75, 4.12, {alto: 0.7, color: NEGRO, cada: 0.3});
  // long low planter
  caja(13, 18.8, 0, 0.5, 2.3, 2.6, 'concreto', CO);
  caja(13, 18.8, 0, 0.4, 2.6, 4.2, 'liso', 0x4a4030);
  for (let i = 0; i < N; i++) {
    const y = f(i);
    if (i > 0) {
      caja(13, 15.9, y, y + 1.05, 3.0, 4.5, 'concreto', CO2);
      // splayed soffit
      cuad([13, y, 3.0], [15.9, y, 3.0], [15.6, y - 0.45, 4.5], [13, y - 0.45, 4.5], 'concreto', CO);
      cuad([15.9, y, 3.0], [15.9, y, 4.5], [15.6, y - 0.45, 4.5], [15.6, y - 0.45, 4.5], 'concreto', CO);
      baranda('frente', 13.05, 15.85, y + 1.05, 3.06, {alto: 0.18, color: NEGRO, cada: 0.9});
    }
    const wt = Math.min(y + 2.5, 19.2);
    ventana('frente', 13.2, 15.3, y + 1.08, wt, 4.5, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('der', 6.2, 7.6, y + 0.95, wt, 15.6, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('der', 10.0, 11.2, y + 0.95, wt, 15.6, {vidrio: VID, marco: NEGRO, nx: 1});
  }
  caja(13, 15.65, 19.6, 19.75, 4.45, 14, 'concreto', CO);

  // ---------- LEFT SIDE ----------
  // low ground-floor volume beside the driveway
  caja(0.6, 4, 0, 3.0, 9, 14, 'ladrillo', BR2);
  caja(0.55, 4, 3.0, 3.12, 8.95, 14, 'concreto', CO);
  ventana('frente', 1.1, 2.3, 1.1, 2.2, 9, {vidrio: 0x4b4a42, marco: 0x4a4136, nx: 2});
  baranda('frente', 0.65, 4, 3.12, 9.02, {alto: 0.8, color: NEGRO, cada: 0.2});
  for (let i = 0; i < N; i++) {
    const y = f(i);
    // tall narrow windows in the brick side
    ventana('izq', 4.4, 5.5, y + 0.75, y + 2.45, 4, {vidrio: VID, marco: NEGRO, nx: 1, ny: 2});
    ventana('izq', 7.7, 8.5, y + 1.2, y + 2.3, 4, {vidrio: VID, marco: NEGRO});
    if (i > 0) {
      // projecting concrete balconies towards the back
      caja(2.6, 4, y - 0.15, y + 0.12, 10.8, 14, 'concreto', CO);
      caja(2.6, 2.75, y + 0.12, y + 0.55, 10.8, 14, 'concreto', CO2);
      caja(2.75, 4, y + 0.12, y + 0.55, 10.8, 10.95, 'concreto', CO2);
      baranda('izq', 10.85, 13.95, y + 0.55, 2.68, {alto: 0.5, color: NEGRO, cada: 0.25});
      baranda('frente', 2.68, 4, y + 0.55, 10.87, {alto: 0.5, color: NEGRO, cada: 0.25});
    }
    ventana('izq', 11.2, 13.6, y + 0.14, y + 2.4, 4, {vidrio: VID, marco: NEGRO, nx: 3});
  }

  // ---------- REAR VOLUME ----------
  caja(4, 16.4, 0, 20.2, 14, 26, 'ladrillo', BR);
  caja(2, 4, 0, f(5), 14, 26, 'ladrillo', BR2);
  caja(3.95, 16.45, 20.2, 20.35, 13.95, 26.05, 'concreto', CO);
  // terrace and light pergola at the top left
  caja(1.95, 4, f(5), f(5) + 0.12, 13.95, 26.05, 'concreto', CO);
  baranda('izq', 14.05, 25.95, f(5) + 0.12, 2.06, {alto: 0.9, color: NEGRO, cada: 0.3});
  baranda('frente', 2.06, 4, f(5) + 0.12, 14.05, {alto: 0.9, color: NEGRO, cada: 0.3});
  baranda('fondo', 2.06, 4, f(5) + 0.12, 25.95, {alto: 0.9, color: NEGRO, cada: 0.3});
  const pt = f(5) + 2.5;
  for (const z of [14.1, 17, 19.9]) caja(2.05, 2.17, f(5) + 0.12, pt, z, z + 0.12, 'metal', 0xd8d8d4);
  caja(2.05, 2.17, pt, pt + 0.12, 14.1, 20.02, 'metal', 0xd8d8d4);
  for (let k = 0; k < 11; k++) {
    const z = 14.1 + k * 0.58;
    caja(2.05, 4, pt + 0.12, pt + 0.2, z, z + 0.1, 'metal', 0xe2e2dc);
  }
  ventana('izq', 14.6, 19.6, f(5) + 0.15, f(5) + 2.35, 4, {vidrio: VID2, marco: NEGRO, nx: 5});

  for (let i = 0; i < N; i++) {
    const y = f(i), y0 = y + 0.95, y1 = y + 2.4;
    if (i < 5) {
      ventana('izq', 15.4, 17.0, y0, y1, 2, {vidrio: VID, marco: NEGRO, nx: 2});
      ventana('izq', 19.2, 20.4, y0, y1, 2, {vidrio: VID, marco: NEGRO, nx: 1});
      ventana('izq', 22.6, 24.2, y0, y1, 2, {vidrio: VID, marco: NEGRO, nx: 2});
    }
    // right side
    ventana('der', 15.2, 16.4, y0, y1, 16.4, {vidrio: VID, marco: NEGRO, nx: 1});
    ventana('der', 18.4, 19.9, y0, y1, 16.4, {vidrio: VID, marco: NEGRO, nx: 2});
    caja(16.4, 17.6, y - 0.12, y + 0.95, 22, 25.2, 'concreto', CO2);
    baranda('der', 22.05, 25.15, y + 0.95, 17.54, {alto: 0.2, color: NEGRO, cada: 0.6});
    ventana('der', 22.3, 24.9, y + 0.98, y1, 16.4, {vidrio: VID, marco: NEGRO, nx: 3});
    // back
    rejilla(4.4, 16.0, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 26, {vidrio: VID, marco: NEGRO, nx: 3});
    }, {margenX: 0.4, margenY: 0});
  }
  ventana('fondo', 5, 7.5, 0.9, 2.3, 26, {vidrio: VID, marco: NEGRO, nx: 3});
  caja(9, 10.1, 0, 2.2, 25.95, 26.05, 'metal', 0x4a4a48);
  ventana('fondo', 12, 14.5, 0.9, 2.3, 26, {vidrio: VID, marco: NEGRO, nx: 3});

  // ---------- ROOF ----------
  techo(4.25, 12.75, 2.2, 13.8, TOP + 0.02, 'concreto', 0x8f8a82);
  caja(4, 4.25, TOP, TOP + 1.0, 2.2, 14, 'ladrillo', BR);
  caja(12.75, 13, TOP, TOP + 1.0, 2.2, 14, 'ladrillo', BR);
  caja(4.25, 12.75, TOP, TOP + 1.0, 13.75, 14, 'ladrillo', BR);
  // lift and stair penthouse
  caja(7, 11, TOP, 23.25, 7, 11.5, 'ladrillo', BR2);
  caja(6.9, 11.1, 23.25, 23.4, 6.9, 11.6, 'concreto', CO);
  ventana('izq', 8, 9.2, TOP + 1.3, TOP + 2.2, 7, {vidrio: VID, marco: NEGRO});
  // rear parapet and skylight
  caja(4, 4.2, 20.35, 20.9, 14, 26, 'ladrillo', BR);
  caja(16.2, 16.4, 20.35, 20.9, 14, 26, 'ladrillo', BR);
  caja(4.2, 16.2, 20.35, 20.9, 25.8, 26, 'ladrillo', BR);
  caja(13, 16.2, 20.35, 20.9, 14, 14.2, 'ladrillo', BR);
  caja(8, 11, 20.35, 21.2, 18, 21, 'concreto', CO);
}
