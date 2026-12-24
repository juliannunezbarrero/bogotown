export const medidas = { ancho: 15.6, fondo: 36, alto: 27.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x80614e, LAD2 = 0x6d5040, OSC = 0x2d3235, SLAT = 0x3d4347;
  const CON = 0x8d8b84, MET = 0x3a444a, VID = 0x9fb0b8, VOSC = 0x4a5960, MAR = 0x2b3033;
  const X0 = 5, XB = 10.1, XG = 14.2, XW = 15.25, ZB = 35.5, ZG = 1.75;
  const Y1 = 3.8, H = 2.7, N = 8, YT = 25.3, YP = 26.2;

  // box standing just behind plane p (front or right face)
  const barra = (cara, a0, a1, y0, y1, p, g, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p, p + g, 'metal', col);
    else caja(p - g, p, y0, y1, a0, a1, 'metal', col);
  };
  // railing with horizontal bars
  const reja = (cara, a0, a1, y, p, paso) => {
    barra(cara, a0, a1, y + 0.98, y + 1.05, p, 0.08, MAR);
    for (let i = 0; i < 5; i++) {
      const b = y + 0.14 + i * 0.165;
      barra(cara, a0, a1, b, b + 0.03, p, 0.03, MET);
    }
    const n = Math.max(1, Math.round((a1 - a0) / paso));
    for (let i = 0; i <= n; i++) {
      const c = a0 + (a1 - a0 - 0.05) * i / n;
      barra(cara, c, c + 0.05, y, y + 1.0, p, 0.05, MAR);
    }
  };
  // louvred metal panel in front of a wall plane p
  const persiana = (cara, a0, a1, y0, y1, p, n) => {
    const s = (y1 - y0) / n;
    if (cara === 'frente') {
      caja(a0, a1, y0, y1, p - 0.04, p, 'metal', OSC);
      for (let i = 0; i < n; i++) caja(a0, a1, y0 + i * s + s * 0.3, y0 + i * s + s * 0.85, p - 0.08, p - 0.04, 'metal', SLAT);
    } else {
      caja(p, p + 0.04, y0, y1, a0, a1, 'metal', OSC);
      for (let i = 0; i < n; i++) caja(p + 0.04, p + 0.08, y0 + i * s + s * 0.3, y0 + i * s + s * 0.85, a0, a1, 'metal', SLAT);
    }
  };

  // ---------- GROUND FLOOR, set back under the tower ----------
  caja(X0, 14.4, 0, 3.0, ZG, ZB, 'ladrillo', LAD);
  persiana('frente', 6.3, 13.0, 0.1, 2.8, ZG, 18);
  persiana('der', 3.6, 8.2, 0.1, 2.8, 14.4, 14);
  persiana('der', 9.6, 15.6, 0.1, 2.8, 14.4, 14);
  persiana('der', 18.0, 24.6, 0.1, 2.8, 14.4, 14);
  persiana('der', 27.0, 33.0, 0.1, 2.8, 14.4, 14);

  // ---------- OVERHANGING BRICK BAND ----------
  caja(X0, XW, 3.0, Y1, 0, ZB, 'ladrillo', LAD);
  caja(X0, XW, 3.0, 3.22, -0.03, 0, 'ladrillo', LAD2);
  caja(XB, XW, 3.62, Y1, -0.03, 0, 'ladrillo', LAD2);
  caja(XW, XW + 0.03, 3.0, 3.22, 0, ZB, 'ladrillo', LAD2);
  // street name plate
  caja(14.25, 15.1, 3.3, 3.58, -0.04, 0, 'metal', 0x1f4d47);
  aviso('frente', 14.25, 15.1, 3.3, 3.58, -0.05, 'Calle 92', { fondo: 0x1f4d47, tinta: 0xffffff });
  // white sensor posts and cameras at the band ends
  caja(5.02, 5.08, 3.1, 4.2, -0.09, 0, 'metal', 0xe4e4e0);
  caja(4.98, 5.2, 3.0, 3.14, -0.16, 0, 'metal', MAR);
  caja(15.12, 15.18, 3.1, 4.4, -0.09, 0, 'metal', 0xe4e4e0);
  caja(15.0, 15.22, 3.02, 3.16, -0.18, 0, 'metal', 0xd8d8d4);

  // ---------- GARAGE WING WITH TERRACE ----------
  caja(0.3, X0, 0, Y1, ZG, ZB, 'ladrillo', LAD);
  caja(0.3, X0, Y1, 4.3, ZG, ZG + 0.2, 'ladrillo', LAD);
  caja(0.3, 0.5, Y1, 4.3, ZG + 0.2, ZB, 'ladrillo', LAD);
  caja(0.5, X0, Y1, 4.3, ZB - 0.2, ZB, 'ladrillo', LAD);
  techo(0.5, X0, ZG + 0.2, ZB - 0.2, Y1 + 0.02, 'concreto', 0x8a837a);
  caja(0.3, X0, 4.14, 4.3, ZG - 0.03, ZG, 'ladrillo', LAD2);
  caja(0.3, X0, 2.92, 3.14, ZG - 0.03, ZG, 'ladrillo', LAD2);
  persiana('frente', 0.6, 4.92, 0.05, 2.9, ZG, 24);
  for (let i = 1; i < 4; i++) {
    const c = 0.6 + i * 1.08;
    caja(c - 0.02, c + 0.02, 0.05, 2.9, ZG - 0.09, ZG - 0.04, 'metal', OSC);
  }
  aviso('frente', 2.62, 3.0, 1.35, 1.62, ZG - 0.1, 'P', { fondo: 0x1c1f22, tinta: 0xffffff });
  aviso('frente', 3.05, 3.5, 1.35, 1.58, ZG - 0.1, 'GARAJE', { fondo: 0xe8e4dc, tinta: 0xb03a2a });
  // dark mast at the lot edge and conduit on the wall
  caja(0.3, 0.42, 0, 5.4, ZG - 0.12, ZG, 'metal', MET);
  caja(2.95, 2.99, 3.1, 4.6, ZG - 0.05, ZG, 'metal', MET);
  // terrace railing
  for (let i = 0; i < 2; i++) caja(0.42, X0, 4.52 + i * 0.24, 4.56 + i * 0.24, ZG + 0.05, ZG + 0.09, 'metal', MET);
  for (let i = 0; i < 4; i++) {
    const c = 0.42 + i * 1.5;
    caja(c, c + 0.04, 4.3, 4.8, ZG + 0.05, ZG + 0.09, 'metal', MET);
  }
  // terrace canopy
  for (const px of [0.95, 4.25]) for (const pz of [3.1, 6.3]) caja(px, px + 0.08, Y1, 5.5, pz, pz + 0.08, 'metal', MAR);
  caja(0.75, 4.5, 5.45, 5.6, 2.9, 6.6, 'metal', 0x55504d);
  {
    const a = [0.75, 5.6, 2.9], b = [4.5, 5.6, 2.9], c = [4.5, 5.6, 6.6], d = [0.75, 5.6, 6.6];
    const e = [2.2, 6.0, 4.4], f = [3.05, 6.0, 4.4], g = [3.05, 6.0, 5.1], h = [2.2, 6.0, 5.1];
    const col = 0xb9b7b2;
    cuad(a, b, f, e, 'liso', col);
    cuad(b, c, g, f, 'liso', col);
    cuad(c, d, h, g, 'liso', col);
    cuad(d, a, e, h, 'liso', col);
    techo(2.2, 3.05, 4.4, 5.1, 6.0, 'liso', col);
  }

  // ---------- TOWER MASSING ----------
  caja(X0, XG, Y1, YT, 1.1, ZB, 'ladrillo', LAD);
  caja(X0, XB, Y1, YT, 0, 1.1, 'ladrillo', LAD);
  // right-hand skin, leaving the balcony bays recessed
  const F5 = Y1 + 4 * H;
  caja(XG, XW, Y1, YT, 2.0, 4.1, 'ladrillo', LAD);
  caja(XG, XW, Y1, F5, 4.1, 6.8, 'ladrillo', LAD);
  caja(XG, XW, F5 + 2.4, YT, 4.1, 6.8, 'ladrillo', LAD);
  caja(XG, XW, Y1, YT, 6.8, 8.8, 'ladrillo', LAD);
  caja(XG, XW, Y1, YT, 15.8, 17.8, 'ladrillo', LAD);
  caja(XG, XW, Y1, YT, 24.8, ZB, 'ladrillo', LAD);

  // ---------- ROOF ----------
  caja(X0, XW, YT, 25.5, 0, ZB, 'ladrillo', LAD);
  techo(X0 + 0.25, XW - 0.25, 0.25, ZB - 0.25, 25.52, 'concreto', 0x827d76);
  caja(X0, XW, 25.5, YP, 0, 0.25, 'ladrillo', LAD);
  caja(X0, XW, 25.5, YP, ZB - 0.25, ZB, 'ladrillo', LAD);
  caja(X0, X0 + 0.25, 25.5, YP, 0.25, ZB - 0.25, 'ladrillo', LAD);
  caja(XW - 0.25, XW, 25.5, YP, 0.25, ZB - 0.25, 'ladrillo', LAD);
  caja(X0, XW, YP, YP + 0.06, -0.03, 0.28, 'metal', MET);
  caja(X0, XW, YP, YP + 0.06, ZB - 0.28, ZB, 'metal', MET);
  caja(X0, X0 + 0.28, YP, YP + 0.06, 0.28, ZB - 0.28, 'metal', MET);
  caja(XW - 0.28, XW + 0.03, YP, YP + 0.06, 0.28, ZB - 0.28, 'metal', MET);
  caja(7.6, 11.2, 25.5, 27.8, 14.5, 20.0, 'ladrillo', LAD);
  caja(7.5, 11.3, 27.8, 27.9, 14.4, 20.1, 'concreto', CON);
  caja(13.4, 14.6, 25.5, 27.1, 7.2, 8.4, 'ladrillo', LAD);
  caja(13.4, 14.6, 25.5, 27.1, 25.2, 26.4, 'ladrillo', LAD);

  // ---------- TYPICAL FLOORS ----------
  for (let i = 0; i < N; i++) {
    const f = Y1 + i * H;

    // front: small square window in the brick wall
    ventana('frente', 6.95, 7.87, f + 1.2, f + 2.14, 0, { vidrio: i === 0 ? VOSC : VID, marco: MAR, grosor: 0.07, saliente: 0.04 });
    caja(6.88, 7.94, f + 2.14, f + 2.34, -0.02, 0, 'ladrillo', LAD2);

    // glazed corner behind the balcony
    ventana('frente', 10.35, 14.15, f + 0.05, f + 2.35, 1.1, { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
    ventana('der', 1.15, 1.95, f + 0.05, f + 2.35, XG, { vidrio: VID, marco: MAR });

    // corner balcony
    if (i > 0) {
      caja(XB, XW, f - 0.24, f, 0, 1.1, 'concreto', CON);
      caja(XG, XW, f - 0.24, f, 1.1, 2.0, 'concreto', CON);
      caja(XB, XW, f - 0.07, f + 0.03, -0.05, 0, 'metal', MET);
      caja(XW, XW + 0.05, f - 0.07, f + 0.03, -0.05, 2.0, 'metal', MET);
    }
    reja('frente', XB, XW, f, 0, 1.3);
    reja('der', 0.08, 2.0, f, XW, 1.0);

    // side: tall window columns with low railings
    if (i === 4) {
      ventana('der', 4.25, 6.65, f + 0.05, f + 2.3, XG, { vidrio: VOSC, marco: MAR, nx: 2, ny: 1 });
      reja('der', 4.1, 6.8, f, XW, 1.35);
    } else {
      ventana('der', 4.1, 6.8, f + 0.1, f + 2.35, XW, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    }
    ventana('der', 29.4, 32.2, f + 0.1, f + 2.35, XW, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    for (let k = 0; k < 5; k++) {
      const y = f + 0.28 + k * 0.17;
      const g = k === 4 ? 0.06 : 0.03;
      if (i !== 4) caja(XW, XW + 0.12, y, y + g, 4.1, 6.8, 'metal', MET);
      caja(XW, XW + 0.12, y, y + g, 29.4, 32.2, 'metal', MET);
    }

    // side: small square windows
    for (const z of [7.4, 16.5, 26.0]) {
      ventana('der', z, z + 0.75, f + 1.2, f + 2.1, XW, { vidrio: VOSC, marco: MAR, saliente: 0.04 });
    }

    // side: two recessed bays with long balconies
    for (const z of [8.8, 17.8]) {
      ventana('der', z + 0.2, z + 6.8, f + 0.05, f + 2.35, XG, { vidrio: VID, marco: MAR, nx: 5, ny: 1 });
      if (i > 0) {
        caja(XG, 15.55, f - 0.22, f, z, z + 7, 'concreto', CON);
        caja(15.55, 15.6, f - 0.07, f + 0.03, z, z + 7, 'metal', MET);
        reja('der', z, z + 7, f, 15.55, 1.4);
        for (const e of [z, z + 6.95]) {
          caja(XW, 15.5, f + 0.98, f + 1.05, e, e + 0.05, 'metal', MAR);
          caja(XW, 15.5, f + 0.47, f + 0.5, e, e + 0.05, 'metal', MET);
        }
      } else {
        reja('der', z, z + 7, f, XW, 1.4);
      }
    }

    // left side (inferred)
    for (const z of [6.5, 27.5]) {
      ventana('izq', z, z + 2.2, f + 0.9, f + 2.3, X0, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    }
    ventana('izq', 16.8, 17.6, f + 1.2, f + 2.1, X0, { vidrio: VOSC, marco: MAR });

    // back (inferred)
    ventana('fondo', 6.2, 8.8, f + 0.6, f + 2.3, ZB, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    ventana('fondo', 9.8, 10.6, f + 1.2, f + 2.1, ZB, { vidrio: VOSC, marco: MAR });
    ventana('fondo', 11.6, 14.2, f + 0.6, f + 2.3, ZB, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
  }

  // planters on the first-floor corner terrace
  for (let i = 0; i < 3; i++) {
    const c = 10.8 + i * 1.35;
    caja(c, c + 1.05, Y1, Y1 + 0.38, 0.35, 0.8, 'concreto', 0xa29c90);
  }
}
