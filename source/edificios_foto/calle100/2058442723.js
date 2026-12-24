export const medidas = { ancho: 41.5, fondo: 32.8, alto: 23.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8644a, CO = 0xc9c5bc, GR = 0x67686e, GRL = 0x8b8c91;
  const VI = 0x7fa6a0, VD = 0x3f5553, MA = 0xd8d8d4, MO = 0x3a3d40, BA = 0xa9c4c2;
  const X0 = 0.4, XR = 41.0, ZB = 32.3;
  const G = 4.2, P = 3.1, N = 5, R = G + P * N, H = R + 1.0;
  const DF = 1.4, DS = 1.5, S0 = 24.4, S1 = 30.2;
  const M = (XR - X0) / 4;

  // ---------- Massing ----------
  caja(X0, XR - DS, 0, R, DF, ZB, 'ladrillo', BR);
  // side strip, interrupted by the recessed balconies
  caja(XR - DS, XR, 0, R, DF, S0, 'ladrillo', BR);
  caja(XR - DS, XR, 0, R, S1, ZB, 'ladrillo', BR);
  caja(XR - DS, XR, 0, G, S0, S1, 'ladrillo', BR);
  caja(XR - DS, XR, R - 0.35, R, S0, S1, 'concreto', CO);
  // front strip, four bays with recessed balconies
  for (let k = 0; k < 4; k++) {
    const r = XR - k * M;
    caja(r - 0.35, r, 0, R, 0, DF, 'ladrillo', BR);
    caja(r - M, r - 2.75, 0, R, 0, DF, 'ladrillo', BR);
    caja(r - 2.75, r - 0.35, 0, G, 0, DF, 'ladrillo', BR);
    caja(r - 2.75, r - 0.35, R - 0.35, R, 0, DF, 'concreto', CO);
  }

  // ---------- Main facade, upper floors ----------
  for (let k = 0; k < 4; k++) {
    const r = XR - k * M;
    for (let i = 0; i < N; i++) {
      const y = G + P * i;
      // balcony: slab, concrete upstand, glass railing
      caja(r - 2.95, r - 0.1, y - 0.22, y + 0.1, -0.5, 0, 'concreto', CO);
      caja(r - 2.75, r - 0.35, y - 0.05, y + 0.1, 0, DF, 'concreto', CO);
      caja(r - 2.95, r - 0.1, y + 0.1, y + 0.42, -0.5, -0.38, 'concreto', CO);
      baranda('frente', r - 2.95, r - 0.1, y + 0.42, -0.44, { alto: 0.65, color: GRL, vidrio: BA });
      pano('frente', r - 2.75, r - 0.35, y + 0.1, y + P - 0.35, DF - 0.02, 'liso', GR);
      ventana('frente', r - 2.6, r - 0.5, y + 0.12, y + 2.5, DF - 0.03, { vidrio: VD, marco: MO, nx: 2 });
      // window beside the balcony
      ventana('frente', r - 5.15, r - 2.95, y + 0.3, y + 2.65, 0, { vidrio: VI, marco: MA, nx: 3 });
      // window beyond the brick pier
      ventana('frente', r - 9.5, r - 7.3, y + 0.3, y + 2.65, 0, { vidrio: VI, marco: MA, nx: 3 });
      caja(r - 9.6, r - 7.2, y + 0.18, y + 0.29, -0.08, 0, 'concreto', CO);
      // white ventilation grille on the pier
      caja(r - 6.9, r - 5.5, y + 2.72, y + 2.88, -0.04, 0, 'metal', MA);
    }
  }
  caja(X0, XR, G - 0.3, G - 0.02, -0.1, 0, 'concreto', CO);

  // ---------- Right side facade ----------
  for (let i = 0; i < N; i++) {
    const y = G + P * i;
    // pale slab bands
    caja(XR, XR + 0.08, y - 0.22, y + 0.14, 0, S0, 'concreto', CO);
    caja(XR, XR + 0.08, y - 0.22, y + 0.14, S1, ZB, 'concreto', CO);
    // small grilles near the corner
    caja(XR, XR + 0.05, y + 2.5, y + 2.66, 1.2, 5.6, 'metal', MA);
    caja(XR, XR + 0.05, y + 2.24, y + 2.38, 1.2, 5.6, 'metal', MA);
    // large window in brick
    ventana('der', 8.6, 13.2, y + 0.3, y + 2.65, XR, { vidrio: VI, marco: MA, nx: 4 });
    // grey louvred panel
    caja(XR, XR + 0.05, y + 0.14, y + P - 0.22, 14.4, 17.8, 'metal', GR);
    for (let j = 0; j < 6; j++) {
      const l = y + 0.45 + j * 0.4;
      caja(XR + 0.05, XR + 0.09, l, l + 0.07, 14.5, 17.7, 'metal', GRL);
    }
    // pale framed window
    caja(XR, XR + 0.06, y + 0.14, y + P - 0.22, 19.0, 24.0, 'liso', CO);
    ventana('der', 19.3, 23.7, y + 0.35, y + 2.6, XR + 0.06, { vidrio: VI, marco: MA, nx: 3 });
    // recessed balcony
    caja(XR - DS, XR + 0.3, y - 0.22, y + 0.12, S0, S1, 'concreto', CO);
    pano('der', S0, S1, y + 0.12, y + P - 0.3, XR - DS + 0.02, 'liso', GR);
    ventana('der', S0 + 0.3, S1 - 0.3, y + 0.14, y + 2.55, XR - DS + 0.03, { vidrio: VD, marco: MO, nx: 4 });
    baranda('der', S0, S1, y + 0.12, XR + 0.22, { alto: 1.0, color: GRL, vidrio: BA });
    // grey end panel
    caja(XR, XR + 0.05, y + 0.14, y + P - 0.22, S1 + 0.3, ZB - 0.1, 'metal', GR);
  }
  caja(XR, XR + 0.08, R - 0.22, R + 0.14, 0, ZB, 'concreto', CO);

  // ---------- Ground floor ----------
  for (let k = 0; k < 4; k++) {
    const r = XR - k * M;
    caja(r - M, r, 0, 0.35, -0.06, 0, 'concreto', 0x9b978f);
    if (k === 2) {
      // main entrance
      caja(r - 7.6, r - 2.4, 0, 3.5, -0.08, 0, 'concreto', CO);
      ventana('frente', r - 7.2, r - 2.8, 0.05, 3.1, -0.08, { vidrio: VD, marco: MO, nx: 4, ny: 2 });
      caja(r - 8, r - 2, 3.3, 3.55, -1.4, 0, 'concreto', CO);
    } else {
      ventana('frente', r - 4.9, r - 0.7, 0.4, 3.4, 0, { vidrio: VD, marco: MO, nx: 3 });
      ventana('frente', r - 9.5, r - 5.6, 0.4, 3.4, 0, { vidrio: VD, marco: MO, nx: 3 });
    }
  }
  caja(XR, XR + 0.06, 0, 0.35, 0, ZB, 'concreto', 0x9b978f);
  ventana('der', 1.2, 6.4, 0.4, 3.4, XR, { vidrio: VD, marco: MO, nx: 4 });
  ventana('der', 8.0, 13.2, 0.4, 3.4, XR, { vidrio: VD, marco: MO, nx: 4 });
  ventana('der', 14.8, 18.0, 0.4, 3.4, XR, { vidrio: VD, marco: MO, nx: 2 });
  caja(XR, XR + 0.08, 0, 3.2, 19.2, 24.0, 'metal', GRL);
  for (let j = 1; j < 7; j++) {
    caja(XR + 0.08, XR + 0.11, j * 0.45, j * 0.45 + 0.05, 19.2, 24.0, 'metal', GR);
  }
  ventana('der', 25.2, 30.6, 0.4, 3.4, XR, { vidrio: VD, marco: MO, nx: 4 });

  // ---------- Back ----------
  rejilla(X0 + 0.6, XR - 0.6, G, R, 8, N, (a, b, c, d, i, j) => {
    ventana('fondo', a, b, c + 0.6, d - 0.45, ZB, { vidrio: VI, marco: MA, nx: 2 });
  }, { margenX: 1.2, margenY: 0 });
  for (let i = 0; i <= N; i++) {
    const y = G + P * i;
    caja(X0, XR, y - 0.18, y + 0.1, ZB, ZB + 0.07, 'concreto', CO);
  }
  for (let k = 0; k < 4; k++) {
    const a = X0 + k * M;
    ventana('fondo', a + 2, a + M - 2, 0.8, 3.2, ZB, { vidrio: VD, marco: MO, nx: 4 });
  }

  // ---------- Left side: mostly blank brick ----------
  for (let i = 0; i < N; i++) {
    const y = G + P * i;
    caja(X0 - 0.06, X0, y - 0.18, y + 0.1, 0, ZB, 'concreto', CO);
    ventana('izq', 7, 9.2, y + 0.6, y + 2.6, X0, { vidrio: VI, marco: MA, nx: 2 });
    ventana('izq', 15.2, 17.4, y + 0.6, y + 2.6, X0, { vidrio: VI, marco: MA, nx: 2 });
    ventana('izq', 23.4, 25.6, y + 0.6, y + 2.6, X0, { vidrio: VI, marco: MA, nx: 2 });
  }

  // ---------- Roof ----------
  techo(X0, XR, 0, ZB, R + 0.02, 'concreto', 0x8f8c86);
  caja(X0, XR, R, H, 0, 0.3, 'ladrillo', BR);
  caja(X0, XR, R, H, ZB - 0.3, ZB, 'ladrillo', BR);
  caja(X0, X0 + 0.3, R, H, 0.3, ZB - 0.3, 'ladrillo', BR);
  caja(XR - 0.3, XR, R, H, 0.3, ZB - 0.3, 'ladrillo', BR);
  // coping
  caja(X0 - 0.05, XR + 0.05, H, H + 0.08, -0.05, 0.35, 'concreto', CO);
  caja(X0 - 0.05, XR + 0.05, H, H + 0.08, ZB - 0.35, ZB + 0.05, 'concreto', CO);
  caja(X0 - 0.05, X0 + 0.35, H, H + 0.08, 0.35, ZB - 0.35, 'concreto', CO);
  caja(XR - 0.35, XR + 0.05, H, H + 0.08, 0.35, ZB - 0.35, 'concreto', CO);
  // glass terrace balustrade
  baranda('frente', X0 + 0.2, XR - 0.2, H + 0.08, 0.15, { alto: 0.8, color: GRL, vidrio: BA });
  baranda('der', 0.2, 17, H + 0.08, XR - 0.15, { alto: 0.8, color: GRL, vidrio: BA });
  // stair and lift housings
  caja(16, 23, R, 22.5, 13, 20, 'ladrillo', BR);
  caja(15.85, 23.15, 22.5, 22.65, 12.85, 20.15, 'concreto', CO);
  ventana('frente', 17, 19.4, R + 0.3, 22.1, 13, { vidrio: VD, marco: MO, nx: 2 });
  caja(35.5, 38.5, R, 22.3, 9, 12.5, 'liso', 0xb9b8b4);
  caja(35.4, 38.6, 22.3, 22.42, 8.9, 12.6, 'metal', GRL);
  // metal chimneys with caps
  const ch = [[30.5, 3.5], [37.2, 3.2], [38.7, 5.2], [38.5, 7.2], [21, 5], [10, 5], [8, 22], [30, 24]];
  for (let i = 0; i < ch.length; i++) {
    const x = ch[i][0], z = ch[i][1];
    caja(x - 0.32, x + 0.32, R, 22.8, z - 0.32, z + 0.32, 'metal', 0xa5a7a8);
    caja(x - 0.48, x + 0.48, 22.8, 23.2, z - 0.48, z + 0.48, 'metal', 0x8d8f91);
  }
}
