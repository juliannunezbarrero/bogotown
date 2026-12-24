export const medidas = { ancho: 20.2, fondo: 38.9, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa35a42, BR2 = 0x8f4c38, NEGRO = 0x24282b, BLANCO = 0xe6e5e0;
  const GRIS = 0x8b8984, REJA = 0xd3d5d4, ROJO = 0x9c3b38;
  const CORT = 0xbfbeb6, OSC = 0x46535a, MED = 0x8a9496, PERS = 0xd2d0c8;
  const W = 20.2, R = 0.7, ZB = 16, H = 13.7, HP = 14.1;
  const N = 5, FH = 2.65, Y0 = 1.3, VH = 1.45;

  // ---------- main volume, with two vertical recesses in the front ----------
  caja(0.25, W, 0, H, R, ZB, 'ladrillo', BR);
  caja(0, 4.1, 0, HP, 0, R, 'ladrillo', BR);
  caja(6.7, 9.4, 0, HP, 0, R, 'ladrillo', BR);
  caja(9.4, 11.8, 0, HP + 0.3, 0, R, 'ladrillo', BR);
  caja(11.8, 14.4, 0, HP, 0, R, 'ladrillo', BR);
  caja(16.5, W, 0, HP, 0, R, 'ladrillo', BR);
  // white party wall on the left
  caja(0, 0.25, 0, 14.3, R, ZB, 'liso', BLANCO);
  // parapets
  caja(4.1, 6.7, H, HP, R, R + 0.2, 'ladrillo', BR);
  caja(14.4, 16.5, H, HP, R, R + 0.2, 'ladrillo', BR);
  caja(W - 0.2, W, H, HP, R, ZB, 'ladrillo', BR);
  caja(0.25, W - 0.2, H, HP, ZB - 0.2, ZB, 'ladrillo', BR);
  techo(0.25, W - 0.2, R + 0.2, ZB - 0.2, H + 0.02, 'concreto', GRIS);
  // thin copings
  const cop = [[0, 4.1, 0, HP], [4.1, 6.7, R, HP], [6.7, 9.4, 0, HP], [9.4, 11.8, 0, HP + 0.3],
               [11.8, 14.4, 0, HP], [14.4, 16.5, R, HP], [16.5, W, 0, HP]];
  for (const [a, b, z, y] of cop) caja(a, b, y, y + 0.05, z - 0.03, z + 0.22, 'ladrillo', BR2);

  // ---------- front windows ----------
  // glass tone per floor (ground to top): w1, w3, w4, w5, w6
  const tono = [
    [PERS, PERS, MED, MED, MED],
    [MED, OSC, CORT, CORT, OSC],
    [OSC, OSC, PERS, CORT, CORT],
    [CORT, CORT, OSC, MED, MED],
    [CORT, CORT, PERS, PERS, OSC]
  ];
  // bay: a0, a1, side of the narrow pane, x of the return wall, which way it faces
  const bahias = [
    [1.5, 4.05, 1, 4.1, 'der', 0],
    [6.75, 9.4, 1, 6.7, 'izq', 1],
    [11.8, 14.35, -1, 14.4, 'der', 2],
    [16.55, 19.0, 1, 16.5, 'izq', 4]
  ];
  for (let f = 0; f < N; f++) {
    const y0 = Y0 + f * FH, y1 = y0 + VH;
    for (const [a, b, lado, xr, cr, k] of bahias) {
      const c = tono[f][k], e = 0.5;
      if (lado > 0) {
        ventana('frente', a, b - e, y0, y1, 0, { vidrio: c, marco: NEGRO });
        ventana('frente', b - e, b, y0, y1, 0, { vidrio: OSC, marco: NEGRO });
      } else {
        ventana('frente', a, a + e, y0, y1, 0, { vidrio: OSC, marco: NEGRO });
        ventana('frente', a + e, b, y0, y1, 0, { vidrio: c, marco: NEGRO });
      }
      // glazed corner on the return into the recess
      const p = cr === 'der' ? xr + 0.02 : xr - 0.02;
      pano(cr, 0.06, R - 0.04, y0, y1, p, 'vidrio', OSC);
      // dark projecting hood and sill
      const h0 = cr === 'izq' ? xr - 0.12 : a - 0.08;
      const h1 = cr === 'der' ? xr + 0.12 : b + 0.08;
      caja(h0, h1, y1, y1 + 0.16, -0.28, R, 'metal', NEGRO);
      caja(h0, h1, y0 - 0.09, y0, -0.1, 0.1, 'metal', NEGRO);
    }
    // recess 1: dark window behind pale vertical fins
    ventana('frente', 4.15, 6.65, y0, y1, R, { vidrio: OSC, marco: NEGRO, nx: 3 });
    for (let i = 0; i < 13; i++) {
      const x = 4.27 + i * 0.187;
      caja(x, x + 0.06, y0 - 0.15, y1 + 0.12, 0.4, R, 'metal', REJA);
    }
    caja(4.1, 6.7, y0 - 0.02, y0 + 0.03, 0.5, 0.56, 'metal', REJA);
    caja(4.1, 6.7, y1 - 0.08, y1 - 0.03, 0.5, 0.56, 'metal', REJA);
    // recess 2: window between the two right bays
    ventana('frente', 14.45, 16.45, y0, y1, R, { vidrio: tono[f][3], marco: NEGRO, nx: 2 });
    caja(14.4, 16.5, y1, y1 + 0.14, 0.42, R, 'metal', NEGRO);
    caja(14.4, 16.5, y0 - 0.09, y0, 0.58, R, 'metal', NEGRO);
  }

  // ground floor security grilles on the right-hand windows
  const rejas = [[11.85, 14.3, 0], [14.5, 16.4, R], [16.6, 18.95, 0]];
  for (const [a, b, z] of rejas) {
    for (let i = 0; i <= 8; i++) {
      const x = a + (b - a - 0.03) * i / 8;
      caja(x, x + 0.03, Y0, Y0 + VH, z - 0.1, z, 'metal', REJA);
    }
    for (let j = 1; j < 4; j++) {
      const y = Y0 + VH * j / 4;
      caja(a, b, y, y + 0.03, z - 0.1, z - 0.07, 'metal', REJA);
    }
  }
  // sale notice behind the fourth-floor window
  aviso('frente', 7.35, 8.15, Y0 + 3 * FH + 0.45, Y0 + 3 * FH + 1.0, -0.05, 'SE VENDE', { fondo: 0xe8dcd8, tinta: 0xb5303a });
  // small floodlights under the parapet
  caja(1.55, 1.8, 13.72, 13.86, -0.35, 0, 'metal', NEGRO);
  caja(9.1, 9.35, 13.72, 13.86, -0.35, 0, 'metal', NEGRO);

  // ---------- rooftop level, set back behind the parapet ----------
  const px0 = 0.9, px1 = 16.4, pz0 = 1.3, pz1 = 9;
  caja(px0, px1, H, 15.0, pz0, pz1, 'liso', BLANCO);
  caja(px0 - 0.04, px0, H, 15.0, pz0, pz1, 'liso', ROJO);
  for (const x of [px0 - 0.03, px1])
    cuad([x, 15.0, pz0], [x, 15.0, pz1], [x, 15.8, pz1], [x, 15.06, pz0], 'liso', x < 5 ? ROJO : BLANCO);
  pano('fondo', px0, px1, 15.0, 15.8, pz1, 'liso', BLANCO);
  inclinado(px0 - 0.1, px1 + 0.1, 15.04, pz0 - 0.25, 15.85, pz1 + 0.1, 'metal', 0x77756f);
  caja(px0 - 0.1, px1 + 0.1, 14.94, 15.05, pz0 - 0.25, pz0, 'liso', 0xd5d5d0);
  // corrugated roof ribs
  for (let i = 0; i <= 38; i++) {
    const x = px0 + i * 0.405;
    caja(x, x + 0.12, 15.0, 15.09, pz0 - 0.29, pz0 - 0.1, 'metal', 0x5e5d59);
  }
  rejilla(px0 + 0.1, 9.7, 14.02, 14.9, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, pz0, { vidrio: 0x39434a, marco: 0x55585a });
  }, { margenX: 0.06, margenY: 0 });
  rejilla(11.6, px1 - 0.1, 14.02, 14.9, 3, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, pz0, { vidrio: 0x8fa0a6, marco: BLANCO, nx: 2 });
  }, { margenX: 0.06, margenY: 0 });
  rejilla(px0 + 0.3, px1 - 0.3, 13.95, 14.85, 5, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, pz1, { vidrio: OSC, marco: BLANCO, nx: 2 });
  }, { margenX: 0.3, margenY: 0 });

  // central brick chimney
  caja(10.2, 11.3, H, 15.85, 1.0, 2.0, 'ladrillo', 0x7d6a58);
  caja(10.1, 11.4, 15.85, 16.0, 0.9, 2.1, 'concreto', 0x6d675f);
  caja(10.45, 11.05, 16.0, 16.1, 1.2, 1.8, 'concreto', 0x55514b);
  // two chimneys on the white party wall
  for (const z of [7.2, 10.2]) {
    caja(0, 0.8, H, 14.95, z, z + 0.9, 'liso', BLANCO);
    caja(0, 0.8, 14.95, 15.4, z, z + 0.9, 'ladrillo', ROJO);
    caja(0, 0.86, 15.4, 15.48, z - 0.05, z + 0.95, 'concreto', 0x5b4a45);
  }
  // satellite dish
  caja(16.9, 16.97, H, 15.0, 1.5, 1.57, 'metal', 0x55585a);
  cuad([16.6, 14.95, 1.45], [16.95, 14.7, 1.4], [17.3, 15.05, 1.5], [16.95, 15.35, 1.58], 'metal', 0x6a6d70);

  // ---------- rear face of the front block ----------
  for (let f = 0; f < N; f++) {
    const y0 = Y0 + f * FH, y1 = y0 + VH;
    for (const [a, b] of [[1.2, 3.8], [16.2, 18.9]])
      ventana('fondo', a, b, y0, y1, ZB, { vidrio: f % 2 ? CORT : OSC, marco: NEGRO, nx: 2 });
  }

  // ---------- narrower rear wing with side courts ----------
  const qx0 = 5.3, qx1 = 14.9, qz1 = 38.8;
  caja(qx0, qx1, 0, H, ZB, qz1, 'ladrillo', BR);
  caja(qx0, qx0 + 0.2, H, HP, ZB, qz1, 'ladrillo', BR);
  caja(qx1 - 0.2, qx1, H, HP, ZB, qz1, 'ladrillo', BR);
  caja(qx0 + 0.2, qx1 - 0.2, H, HP, qz1 - 0.2, qz1, 'ladrillo', BR);
  techo(qx0 + 0.2, qx1 - 0.2, ZB, qz1 - 0.2, H + 0.02, 'concreto', GRIS);
  caja(8.6, 11.6, H, 15.6, 21, 25, 'ladrillo', BR2);
  techo(8.6, 11.6, 21, 25, 15.62, 'concreto', GRIS);
  for (let f = 0; f < N; f++) {
    const y0 = Y0 + f * FH, y1 = y0 + VH;
    for (let i = 0; i < 5; i++) {
      const z = 17.6 + i * 4.2;
      const c = (f + i) % 3 === 0 ? CORT : OSC;
      ventana('izq', z, z + 2.3, y0, y1, qx0, { vidrio: c, marco: NEGRO, nx: 2 });
      ventana('der', z, z + 2.3, y0, y1, qx1, { vidrio: c, marco: NEGRO, nx: 2 });
    }
    for (let i = 0; i < 3; i++) {
      const x = 6.0 + i * 2.9;
      ventana('fondo', x, x + 2.3, y0, y1, qz1, { vidrio: (f + i) % 2 ? CORT : OSC, marco: NEGRO, nx: 2 });
    }
  }

  // ---------- front enclosure: low brick wall and dark railing ----------
  caja(0, W, 0, 0.1, -1.4, 0, 'concreto', 0x8d8780);
  caja(0, W, 0, 0.7, -1.4, -1.2, 'ladrillo', BR2);
  caja(0, W, 0.7, 0.76, -1.43, -1.17, 'ladrillo', 0x9a6a55);
  baranda('frente', 0.05, W - 0.05, 0.76, -1.3, { alto: 1.35, color: 0x1b1c1e, cada: 0.17 });
  for (let i = 0; i <= 8; i++) {
    const x = 0.02 + i * (W - 0.12) / 8;
    caja(x, x + 0.08, 0.7, 2.2, -1.34, -1.26, 'metal', 0x1b1c1e);
  }
}
