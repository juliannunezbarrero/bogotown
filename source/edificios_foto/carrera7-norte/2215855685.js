export const medidas = { ancho: 18.3, fondo: 14.6, alto: 17.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb87458, BR2 = 0xa9674e, AZ = 0x5c5a7c, GR = 0xa9a698, BE = 0xb3a578,
        TOP = 0xa8604c, DK = 0x55525a, MA = 0xdcdcd8, VI = 0x8b98a3, VC = 0xb9c0c4, REJ = 0xe2e0da;
  const H = 2.5, N = 5, E = H * N;
  const XL = 1.6, XR = 16.65, F = 0.6, B = 14.1, BL = 6.4, BR_X = 11.5, RZ = 1.75, MID = 8.95;

  // Main volumes: two brick bodies and a recessed balcony bay
  caja(XL, BL, 0, E, F, B, 'ladrillo', BR);
  caja(BR_X, XR, 0, E, F, B, 'ladrillo', BR);
  caja(BL, BR_X, 0, E, RZ, B, 'ladrillo', BR);
  // Set-back links to the neighbouring blocks
  caja(0.1, XL, 0, 14.7, 2.85, 11.8, 'ladrillo', BR2);
  caja(XR, 18.15, 0, 14.7, 2.85, 11.75, 'ladrillo', BR2);
  // Beige vertical stripes
  caja(0.1, 0.72, 0, 14.75, 2.8, 2.95, 'liso', BE);
  caja(17.52, 18.15, 0, 14.75, 2.75, 2.95, 'liso', BE);

  // Plinth
  caja(XL, BL, 0, 0.25, F - 0.04, F + 0.1, 'concreto', GR);
  caja(BR_X, XR, 0, 0.25, F - 0.04, F + 0.1, 'concreto', GR);

  // Blue floor bands
  for (let f = 1; f < N; f++) {
    const y0 = f * H - 0.1, y1 = f * H + 0.1;
    caja(XL - 0.03, BL, y0, y1, F - 0.04, F + 0.1, 'liso', AZ);
    caja(BR_X, XR + 0.03, y0, y1, F - 0.04, F + 0.1, 'liso', AZ);
    pano('izq', F, 2.85, y0, y1, XL - 0.03, 'liso', AZ);
    pano('der', F, 2.85, y0, y1, XR + 0.03, 'liso', AZ);
    pano('izq', 11.8, B, y0, y1, XL - 0.03, 'liso', AZ);
    pano('der', 11.75, B, y0, y1, XR + 0.03, 'liso', AZ);
    pano('fondo', XL, XR, y0, y1, B + 0.03, 'liso', AZ);
    pano('frente', 0.72, XL, y0, y1, 2.82, 'liso', AZ);
    pano('frente', XR, 17.52, y0, y1, 2.82, 'liso', AZ);
    pano('izq', 2.85, 11.8, y0, y1, 0.07, 'liso', AZ);
    pano('der', 2.85, 11.75, y0, y1, 18.18, 'liso', AZ);
  }

  // Main facade windows, two columns on each side of the balconies
  const cols = [[2.2, 3.25], [4.55, 5.6], [12.4, 13.45], [14.95, 16.0]];
  for (let f = 0; f < N; f++) {
    const y = f * H;
    cols.forEach((c, i) => {
      const v = (f * 3 + i * 2) % 5 < 2 ? VI : VC;
      ventana('frente', c[0], c[1], y + 0.85, y + 2.2, F, {vidrio: v, marco: MA, grosor: 0.06, nx: 2, ny: 1});
      pano('frente', c[0] + 0.05, c[1] - 0.05, y + 1.8, y + 1.85, F - 0.07, 'metal', MA);
      caja(c[0] - 0.05, c[1] + 0.05, y + 0.77, y + 0.85, F - 0.08, F + 0.05, 'concreto', GR);
    });
    // Narrow windows in the set-back links
    ventana('frente', 0.85, 1.45, y + 0.85, y + 2.2, 2.85, {vidrio: VI, marco: MA, grosor: 0.05});
    ventana('frente', 16.8, 17.4, y + 0.85, y + 2.2, 2.85, {vidrio: VI, marco: MA, grosor: 0.05});

    // Balconies: slab, sliding doors, railings
    if (f > 0) caja(BL, BR_X, y - 0.12, y + 0.1, F - 0.06, RZ, 'concreto', GR);
    else caja(BL, BR_X, 0, 0.1, F - 0.02, RZ, 'concreto', GR);
    ventana('frente', 6.7, 8.6, y + 0.1, y + 2.2, RZ, {vidrio: f % 2 ? VC : VI, marco: MA, grosor: 0.07, nx: 3, ny: 1});
    ventana('frente', 9.35, 11.2, y + 0.1, y + 2.2, RZ, {vidrio: f % 2 ? VI : VC, marco: MA, grosor: 0.07, nx: 3, ny: 1});
    baranda('frente', BL + 0.03, MID - 0.1, y + 0.1, F + 0.04, {alto: 0.98, color: REJ, cada: 0.15});
    baranda('frente', MID + 0.1, BR_X - 0.03, y + 0.1, F + 0.04, {alto: 0.98, color: REJ, cada: 0.15});
  }
  // Central dividing wall and slim edge posts of the balcony bay
  caja(MID - 0.1, MID + 0.1, 0, E, F - 0.03, RZ, 'concreto', GR);
  caja(BL - 0.05, BL + 0.08, 0, E, F - 0.03, F + 0.12, 'concreto', GR);
  caja(BR_X - 0.08, BR_X + 0.05, 0, E, F - 0.03, F + 0.12, 'concreto', GR);

  // Concrete eave around the fifth-floor roof
  caja(XL - 0.1, XR + 0.1, E - 0.1, E + 0.14, F - 0.18, 2.95, 'concreto', GR);
  caja(XL - 0.05, XR + 0.05, E - 0.1, E + 0.14, 2.95, B + 0.05, 'concreto', GR);

  // Set-back sixth floor
  const T = E + 0.1;
  const tapa = (x0, x1, y, z0, z1) => {
    caja(x0 - 0.05, x1 + 0.05, y, y + 0.12, z0 - 0.05, z1 + 0.05, 'concreto', DK);
  };
  caja(XL, XR, T, 14.6, 4.0, 11.9, 'ladrillo', TOP);
  tapa(XL, XR, 14.6, 4.0, 11.9);
  tapa(0.15, XL, 14.7, 2.9, 11.7);
  tapa(XR, 18.1, 14.7, 2.9, 11.7);
  // Taller left and right blocks
  caja(2.4, 4.5, T, 15.0, 3.0, 11.0, 'ladrillo', TOP);
  tapa(2.4, 4.5, 15.0, 3.0, 11.0);
  caja(13.3, 15.4, T, 15.4, 3.0, 11.0, 'ladrillo', TOP);
  tapa(13.3, 15.4, 15.4, 3.0, 11.0);
  caja(15.4, 16.4, T, 15.05, 3.2, 11.0, 'ladrillo', TOP);
  tapa(15.4, 16.4, 15.05, 3.2, 11.0);
  // Two-storey central tower
  caja(BL, 11.2, T, 17.3, 2.8, 11.3, 'ladrillo', TOP);
  tapa(BL, 11.2, 17.3, 2.8, 11.3);
  caja(BL - 0.03, 11.23, 14.9, 15.08, 2.76, 11.34, 'liso', AZ);
  caja(8.2, 8.3, T, 17.3, 2.77, 2.9, 'liso', AZ);

  // Upper-floor windows
  for (const y of [13.2, 15.6]) {
    ventana('frente', 6.7, 7.4, y, y + 1.35, 2.8, {vidrio: VI, marco: MA, grosor: 0.05, nx: 2});
    ventana('frente', 10.25, 10.95, y, y + 1.35, 2.8, {vidrio: VI, marco: MA, grosor: 0.05, nx: 2});
    ventana('fondo', 6.9, 7.9, y, y + 1.3, 11.3, {vidrio: VI, marco: MA, nx: 2});
    ventana('fondo', 9.7, 10.7, y, y + 1.3, 11.3, {vidrio: VI, marco: MA, nx: 2});
  }
  ventana('izq', 4.6, 5.6, 15.6, 16.9, BL, {vidrio: VI, marco: MA, nx: 2});
  ventana('der', 4.6, 5.6, 15.6, 16.9, 11.2, {vidrio: VI, marco: MA, nx: 2});
  ventana('frente', 4.8, 6.1, 13.2, 14.3, 4.0, {vidrio: VI, marco: MA, grosor: 0.05, nx: 3});
  ventana('frente', 11.6, 12.9, 13.2, 14.3, 4.0, {vidrio: VI, marco: MA, grosor: 0.05, nx: 3});
  ventana('fondo', 2.7, 3.8, 13.2, 14.3, 11.9, {vidrio: VI, marco: MA, nx: 2});
  ventana('fondo', 14.4, 15.5, 13.2, 14.3, 11.9, {vidrio: VI, marco: MA, nx: 2});

  // Back facade: inferred, same rhythm with a central stair column
  const bc = [[2.2, 3.25], [4.55, 5.6], [6.6, 7.5], [10.4, 11.3], [12.4, 13.45], [14.95, 16.0]];
  for (let f = 0; f < N; f++) {
    const y = f * H;
    bc.forEach((c, i) => ventana('fondo', c[0], c[1], y + 0.85, y + 2.2, B,
      {vidrio: (f + i) % 3 ? VI : VC, marco: MA, grosor: 0.06, nx: 2}));
    if (f > 0) ventana('fondo', 8.4, 9.5, y + 0.85, y + 2.1, B, {vidrio: VI, marco: MA, nx: 2});
  }
  ventana('fondo', 8.2, 9.7, 0.05, 2.25, B, {vidrio: VI, marco: DK, grosor: 0.09, nx: 2});
  caja(7.9, 10.0, 2.3, 2.45, B - 0.05, B + 0.2, 'concreto', GR);
}
