export const medidas = { ancho: 24.1, fondo: 49.8, alto: 29.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xbdb8ab, LAD = 0x8f4e38, COP = 0x6a4034, CREMA = 0xd8d0be, MARCO = 0xc4c4be;
  const OSC = 0x343a40, GRIS = 0x66707a, PERS = 0xb4bab9, ROSA = 0x3a2a30, TECHO = 0x85827b;
  const PISOS = 5, ALT = 3, Y0 = 6.4, YT = 21.4;

  // ---------- Main volumes ----------
  caja(0, 21.4, 0, 4.8, 2.3, 28, 'liso', 0xc9c1b0);
  caja(20.9, 21.9, 0, 4.8, 2.3, 4.4, 'ladrillo', LAD);
  caja(0, 22, 4.8, 6.4, 1.3, 4.4, 'concreto', CON);
  caja(0, 21.4, 4.8, 6.4, 4.4, 28, 'concreto', CON);
  caja(0, 0.85, 0, 4.8, 1.5, 2.3, 'liso', CREMA);
  techo(0, 6.4, 4.4, 28, 6.42, 'concreto', TECHO);
  caja(6.4, 21.9, Y0, YT, 1.45, 4.4, 'ladrillo', LAD);
  caja(6.4, 21.4, Y0, YT, 4.4, 28, 'ladrillo', LAD);
  caja(21.4, 22, 0, 23.9, 4.4, 10, 'ladrillo', LAD);
  caja(21.4, 22.2, 0, 22.3, 20, 28, 'ladrillo', LAD);
  caja(17, 22.7, 0, 29.6, 14.5, 20, 'ladrillo', LAD);
  caja(16.9, 22.8, 29.6, 29.75, 14.4, 20.1, 'concreto', COP);
  techo(17.1, 22.6, 14.6, 19.9, 29.77, 'concreto', TECHO);
  caja(18.5, 20, 29.7, 29.9, 16, 17.5, 'metal', 0x888888);

  // Low rear volume
  caja(0.1, 23.7, 0, 4.6, 28, 49.4, 'concreto', 0xb9b09e);
  techo(0.3, 23.5, 28.2, 49.2, 4.63, 'concreto', TECHO);
  caja(0.1, 23.7, 4.6, 5.0, 49.2, 49.4, 'concreto', CON);
  caja(0.1, 0.3, 4.6, 5.0, 28, 49.2, 'concreto', CON);
  caja(23.5, 23.7, 4.6, 5.0, 28, 49.2, 'concreto', CON);
  for (let i = 0; i < 3; i++) caja(5 + i * 5.5, 7.5 + i * 5.5, 4.6, 5.0, 35, 41, 'vidrio', 0x8b9da5);
  rejilla(1, 23, 1.4, 3.4, 6, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 49.4, { vidrio: OSC, marco: MARCO, nx: 3 }), { margenX: 0.5, margenY: 0 });

  // ---------- Podium coping ----------
  caja(0, 22, 6.36, 6.48, 1.2, 1.5, 'ladrillo', COP);
  caja(21.8, 22.05, 6.36, 6.48, 1.3, 4.4, 'ladrillo', COP);
  caja(6.02, 6.1, 5.7, 6.4, 1.22, 1.32, 'metal', 0x6d6a64);

  // ---------- Front windows: B n B n B | B n B n B ----------
  const ritmo = [2.3, 0.45, 2.3, 0.45, 2.3, 2.3, 0.45, 2.3, 0.45, 2.3];
  const tonos = [
    [PERS, PERS, PERS, PERS, GRIS, OSC, OSC, 0x24272b, OSC, 0x24272b],
    [0x4b5359, GRIS, 0x4b5359, OSC, 0x454c52, 0x858b84, PERS, OSC, GRIS, 0x59615f],
    [PERS, PERS, PERS, GRIS, PERS, 0x8c969f, GRIS, 0x7e8a95, GRIS, 0x7e8a95],
    [GRIS, GRIS, 0x555e68, GRIS, 0x555e68, 0xa9b0b5, GRIS, OSC, GRIS, 0xa9b0b5],
    [0x747c83, GRIS, 0x6a737b, GRIS, 0x8d98a3, 0x465363, OSC, 0x465363, GRIS, 0x77797a]
  ];
  for (let k = 0; k < PISOS; k++) {
    const y = Y0 + k * ALT;
    let x = 6.35;
    for (let i = 0; i < ritmo.length; i++) {
      const w = ritmo[i];
      ventana('frente', x + 0.03, x + w - 0.03, y + 0.1, y + 1.6, 1.45,
        { vidrio: tonos[k][i], marco: MARCO, grosor: w < 1 ? 0.06 : 0.07 });
      x += w;
    }
    // Horizontal blinds on the light coloured panes
    if (k === 0 || k === 2) {
      const lim = k === 0 ? [[6.5, 8.55], [9.25, 11.3]] : [[6.5, 8.55], [9.25, 11.3], [12, 14]];
      for (const r of lim) for (let j = 0; j < 6; j++)
        pano('frente', r[0], r[1], y + 0.27 + j * 0.21, y + 0.34 + j * 0.21, 1.4, 'liso', 0xd3d5d1);
    }
    // Corner return
    ventana('der', 1.5, 2.75, y + 0.1, y + 1.6, 21.9, { vidrio: tonos[k][9], marco: MARCO });
    ventana('der', 2.8, 3.2, y + 0.1, y + 1.6, 21.9, { vidrio: GRIS, marco: MARCO });
    ventana('der', 3.25, 4.35, y + 0.1, y + 1.6, 21.9, { vidrio: OSC, marco: MARCO });
    // Rough concrete band and its brick sill
    caja(6.3, 22, y + 1.6, y + 3, 1.3, 4.4, 'concreto', CON);
    caja(6.15, 22, y + 2.96, y + 3.08, 1.2, 1.5, 'ladrillo', COP);
    caja(21.8, 22.07, y + 2.96, y + 3.08, 1.3, 4.4, 'ladrillo', COP);
    caja(6.2, 6.42, y + 2.96, y + 3.08, 1.3, 4.4, 'ladrillo', COP);
  }

  // ---------- Setback top floor with its two staggered oblique walls ----------
  const YP = 23.9;
  caja(6.6, 14.3, YT, YP, 3, 10, 'concreto', CON);
  caja(14.3, 21.9, YT, YP, 2.9, 10, 'concreto', CON);
  const oblicuo = (x0, x1, z0, z1, zf) => {
    cuad([x0, YT, z0], [x1, YT, z1], [x1, YP, z1], [x0, YP, z0], 'concreto', CON);
    cuad([x0, YP, z0], [x1, YP, z1], [x1, YP, zf], [x0, YP, zf], 'concreto', TECHO);
    cuad([x0, YT, z0], [x0, YT, zf], [x0, YP, zf], [x0, YP, z0], 'concreto', CON);
    cuad([x1, YT, z1], [x1, YT, zf], [x1, YP, zf], [x1, YP, z1], 'concreto', CON);
    cuad([x0, YP - 0.02, z0 - 0.04], [x1, YP - 0.02, z1 - 0.04], [x1, YP + 0.1, z1 - 0.04], [x0, YP + 0.1, z0 - 0.04], 'liso', 0x514744);
    cuad([x0, YP + 0.1, z0 - 0.04], [x1, YP + 0.1, z1 - 0.04], [x1, YP + 0.1, z1 + 0.2], [x0, YP + 0.1, z0 + 0.2], 'liso', 0x514744);
  };
  oblicuo(6.6, 14.3, 1.65, 2.9, 3);
  oblicuo(14.3, 21.9, 1.5, 2.75, 2.9);
  techo(6.6, 21.9, 3, 10, 23.92, 'concreto', TECHO);
  caja(21.4, 22.06, 23.9, 24.02, 4.35, 10.05, 'concreto', COP);
  ventana('der', 3, 4.3, 21.7, 23.4, 21.9, { vidrio: OSC, marco: MARCO });
  rejilla(7, 16.8, 21.8, 23.5, 3, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 10, { vidrio: GRIS, marco: MARCO, nx: 3 }), { margenX: 0.3, margenY: 0 });

  // Rear roof and parapets
  techo(6.6, 21.4, 10, 27.8, 21.43, 'concreto', TECHO);
  caja(6.4, 6.65, YT, 22.3, 10, 28, 'ladrillo', LAD);
  caja(6.4, 21.4, YT, 22.3, 27.75, 28, 'ladrillo', LAD);
  caja(6.35, 6.7, 22.3, 22.4, 10, 28.05, 'concreto', COP);
  caja(6.7, 21.4, 22.3, 22.4, 27.7, 28.05, 'concreto', COP);
  caja(21.1, 21.75, YT, 22.5, 10, 14.5, 'ladrillo', LAD);
  caja(21.05, 21.8, 22.5, 22.6, 10, 14.5, 'concreto', COP);
  caja(21.3, 22.25, 22.3, 22.4, 20, 28.05, 'concreto', COP);
  caja(20.6, 22.5, 22.4, 22.65, 25, 28.2, 'concreto', CON);
  caja(9, 11.5, YT, 23, 20, 23, 'concreto', 0xa7a195);

  // ---------- Right side: brick wall with small windows ----------
  for (let k = 0; k <= PISOS; k++) {
    const y = Y0 + k * ALT;
    ventana('der', 6.7, 7.7, y + 0.15, y + 1.6, 22, { vidrio: k % 2 ? 0x8d979b : OSC, marco: MARCO });
    caja(21.95, 22.1, y + 1.6, y + 1.78, 6.6, 7.8, 'concreto', 0xd0cabb);
  }
  // Recessed bay with concrete bands
  caja(21.3, 21.75, 3.9, 6.4, 10, 14.5, 'concreto', CON);
  ventana('der', 10.3, 14.2, 2.2, 3.8, 21.4, { vidrio: OSC, marco: MARCO, nx: 4 });
  for (let k = 0; k < PISOS; k++) {
    const y = Y0 + k * ALT;
    ventana('der', 10.1, 11.7, y + 0.1, y + 1.7, 21.4, { vidrio: k % 2 ? PERS : GRIS, marco: MARCO });
    ventana('der', 11.75, 12.25, y + 0.1, y + 1.7, 21.4, { vidrio: GRIS, marco: MARCO });
    ventana('der', 12.3, 14.4, y + 0.1, y + 1.7, 21.4, { vidrio: k === 0 ? PERS : OSC, marco: MARCO, nx: 2 });
    if (k < PISOS - 1) caja(21.3, 21.75, y + 1.7, y + 3, 10, 14.5, 'concreto', CON);
    else caja(21.3, 21.75, y + 1.7, y + 3, 10, 14.5, 'ladrillo', LAD);
    caja(21.3, 21.83, y - 0.04, y + 0.08, 10, 14.5, 'ladrillo', COP);
  }
  // Stair tower: horizontal strips at half levels
  for (let k = 0; k < 8; k++) {
    const y = 5.0 + k * ALT;
    ventana('der', 14.65, 19.3, y, y + 0.65, 22.7, { vidrio: 0x3f484d, marco: 0x8f918c, nx: 5 });
    caja(22.6, 22.88, y + 0.65, y + 0.92, 14.5, 19.45, 'concreto', 0xd0cabb);
  }
  // Rear brick section
  for (let k = 0; k < PISOS; k++) {
    const y = Y0 + k * ALT;
    ventana('der', 21.4, 22.8, y + 0.15, y + 1.6, 22.2, { vidrio: 0xb9bdb9, marco: MARCO });
    caja(22.15, 22.32, y + 1.6, y + 1.8, 21.3, 22.9, 'concreto', 0xd0cabb);
    ventana('der', 25.4, 26.3, y + 0.05, y + 1.6, 22.2, { vidrio: OSC, marco: MARCO, ny: 2 });
    caja(22.15, 22.32, y + 1.6, y + 1.8, 25.3, 26.4, 'concreto', 0xd0cabb);
  }

  // ---------- Left side and back (inferred) ----------
  for (let k = 0; k < PISOS; k++) {
    const y = Y0 + k * ALT;
    for (const z of [8, 13.5, 19, 24.5]) {
      ventana('izq', z, z + 1.3, y + 0.2, y + 1.6, 6.4, { vidrio: OSC, marco: MARCO });
      caja(6.28, 6.45, y + 1.6, y + 1.78, z - 0.1, z + 1.4, 'concreto', 0xd0cabb);
    }
    rejilla(6.8, 21.2, y + 0.1, y + 1.6, 5, 1, (a, b, c, d, i) =>
      ventana('fondo', a, b, c, d, 28, { vidrio: (i + k) % 3 ? OSC : PERS, marco: MARCO, nx: 2 }), { margenX: 0.08, margenY: 0 });
    caja(6.4, 21.4, y + 1.65, y + 3, 27.9, 28.15, 'concreto', CON);
  }

  // ---------- Glazed terrace over the left of the podium ----------
  caja(0.55, 6.4, 6.4, 7.85, 1.55, 6, 'vidrio', 0x9eaaa8);
  const tx = [0.55, 1.28, 2.0, 2.68, 3.38, 4.08, 5.1, 6.36];
  for (let i = 0; i < 7; i++)
    ventana('frente', tx[i], tx[i + 1], 6.46, 7.85, 1.55, { vidrio: i % 2 ? 0xa4afac : 0x93a19f, marco: 0xaaa9a1, grosor: 0.05 });
  rejilla(1.55, 6, 6.46, 7.85, 5, 1, (a, b, c, d) =>
    ventana('izq', a, b, c, d, 0.55, { vidrio: 0x9eaaa8, marco: 0xaaa9a1, grosor: 0.05 }), { margenX: 0, margenY: 0 });
  caja(0.45, 6.4, 7.85, 7.95, 1.45, 6.1, 'metal', 0x9b9c96);
  inclinado(0.5, 6.4, 7.95, 1.5, 8.2, 6.05, 'metal', 0xa5a7a2);
  cuad([0.5, 7.9, 6.05], [6.4, 7.9, 6.05], [6.4, 8.2, 6.05], [0.5, 8.2, 6.05], 'metal', 0x9b9c96);

  // ---------- Ground floor: 11 equal bays, set back under the slab ----------
  const G = 2.3, W = 20 / 11, bx = i => 0.9 + i * W;
  for (let i = 0; i < 11; i++) {
    const a = bx(i), b = bx(i + 1);
    ventana('frente', a, b, 4.4, 4.78, G, { vidrio: 0x4b4240, marco: MARCO, grosor: 0.05 });
    ventana('frente', a, b, 2.95, 4.4, G, { vidrio: i < 3 ? 0x4c4a4a : ROSA, marco: MARCO, grosor: 0.05 });
    caja(a - 0.04, a + 0.04, 0, 4.8, G - 0.12, G, 'metal', MARCO);
    if (i < 3) {
      if (i !== 1) {
        ventana('frente', a, b, 0.12, 1.2, G, { vidrio: i ? 0x8a8a83 : ROSA, marco: MARCO });
        ventana('frente', a, b, 1.2, 2.55, G, { vidrio: 0x46403f, marco: MARCO });
      }
      ventana('frente', a, b, 2.55, 2.95, G, { vidrio: 0x6c6763, marco: MARCO, grosor: 0.05 });
    } else {
      pano('frente', a + 0.04, b - 0.04, 1.7, 2.95, G - 0.03, 'liso', CREMA);
      if (i !== 4) {
        caja(a, b, 0, 0.35, G - 0.15, G, 'ladrillo', 0x5e3d33);
        ventana('frente', a, b, 0.35, 1.3, G, { vidrio: 0x3a3b3c, marco: 0xd5d3ca });
        ventana('frente', a, b, 1.3, 1.7, G, { vidrio: 0x55575a, marco: 0xd5d3ca, grosor: 0.05 });
        // White security bars
        for (let j = 1; j < 9; j++) {
          const x = a + j * W / 9;
          pano('frente', x - 0.012, x + 0.012, 0.4, 1.66, G - 0.08, 'metal', 0xd5d3ca);
        }
      }
    }
  }
  caja(20.86, 20.94, 0, 4.8, G - 0.12, G, 'metal', MARCO);
  caja(0.9, 20.9, 2.9, 2.98, G - 0.1, G, 'metal', MARCO);

  // White double door
  const d0 = bx(1), dm = d0 + W / 2, d1 = bx(2);
  for (const r of [[d0 + 0.06, dm], [dm, d1 - 0.06]]) {
    ventana('frente', r[0], r[1], 0.05, 1.1, G, { vidrio: 0x55504e, marco: 0xe2e2dc, grosor: 0.11, saliente: 0.09 });
    ventana('frente', r[0], r[1], 1.1, 2.55, G, { vidrio: 0x55504e, marco: 0xe2e2dc, grosor: 0.11, saliente: 0.09 });
  }
  caja(dm - 0.1, dm - 0.06, 0.95, 1.4, G - 0.15, G, 'metal', 0x999999);
  caja(dm + 0.06, dm + 0.1, 0.95, 1.4, G - 0.15, G, 'metal', 0x999999);

  // Hair salon entrance
  ventana('frente', bx(4) + 0.05, bx(5) - 0.05, 0.02, 1.95, G, { vidrio: 0x141315, marco: 0xb9b7ae, grosor: 0.08 });

  // Signs
  aviso('frente', bx(2) + 0.04, bx(3) - 0.04, 3.95, 4.36, G - 0.1, 'VENTA-ARRIENDO', { fondo: 0x9c3036, tinta: 0xffffff });
  aviso('frente', bx(2) + 0.04, bx(3) - 0.04, 3.5, 3.95, G - 0.1, 'Área: 247 m2', { fondo: 0xe9e6e0, tinta: 0x7b3034 });
  aviso('frente', bx(2) + 0.04, bx(3) - 0.04, 3.2, 3.5, G - 0.1, '3112027578', { fondo: 0x9c3036, tinta: 0xffffff });
  caja(8.2, 11.8, 1.95, 2.85, G - 0.17, G, 'liso', 0x211a1a);
  aviso('frente', 8.2, 11.8, 1.95, 2.85, G - 0.18, 'PELUQUERIA GOLDEN HAIR', { fondo: 0x211a1a, tinta: 0xf3eee6 });
  pano('frente', 8.28, 8.8, 2.0, 2.8, G - 0.19, 'liso', 0xa8714d);
  caja(13.65, 18.1, 1.8, 2.9, G - 0.17, G, 'liso', 0x3d9c9b);
  aviso('frente', 13.65, 18.1, 2.5, 2.9, G - 0.18, 'ZAPATERIA Y ARREGLOS DE', { fondo: 0x3d9c9b, tinta: 0xf3e34a });
  aviso('frente', 13.65, 18.1, 2.12, 2.5, G - 0.18, 'TODA CLASE DE MALETAS', { fondo: 0x3d9c9b, tinta: 0x1f2f68 });
  aviso('frente', 13.65, 18.1, 1.8, 2.12, G - 0.18, 'NACIONALES E IMPORTADOS', { fondo: 0x3d9c9b, tinta: 0x1f2f68 });
  aviso('frente', bx(3) + 0.1, bx(4) - 0.12, 1.12, 1.4, G - 0.1, 'DEPILACIÓN COMPLETA', { fondo: 0xe8e8e4, tinta: 0x33343a });
  aviso('frente', bx(3) + 0.1, bx(4) - 0.12, 0.84, 1.12, G - 0.1, 'CERA DESECHABLE', { fondo: 0xe8e8e4, tinta: 0x33343a });
  aviso('frente', bx(3) + 0.1, bx(4) - 0.12, 0.56, 0.84, G - 0.1, 'PESTAÑAS PELO A PELO', { fondo: 0xe8e8e4, tinta: 0x33343a });
  aviso('frente', bx(5) + 0.35, bx(5) + 1.4, 0.95, 1.22, G - 0.1, 'TINTES', { fondo: 0x3a3b3c, tinta: 0xffffff });
  aviso('frente', bx(5) + 0.25, bx(5) + 1.5, 0.52, 0.92, G - 0.1, 'PEINADOS INFANTILES', { fondo: 0x3a3b3c, tinta: 0xffffff });
  aviso('frente', bx(7) + 0.75, bx(8) - 0.05, 0.7, 1.4, G - 0.1, 'ZAPATERIA', { fondo: 0xe9e4dc, tinta: 0xa83235 });
  aviso('frente', bx(9) + 0.45, bx(10) - 0.35, 3.75, 4.25, G - 0.1, 'SE ARRIENDA', { fondo: 0x9c3546, tinta: 0xf0dada });

  // ---------- Residential entrance on the right side ----------
  caja(21.9, 23.9, 2.7, 3.5, 4.6, 9.2, 'liso', CREMA);
  caja(23.55, 23.85, 0, 2.7, 4.7, 5, 'liso', CREMA);
  aviso('frente', 22.1, 23.8, 2.9, 3.3, 4.58, 'EDIFICIO RESIDENCIAL', { fondo: CREMA, tinta: 0x33302c });
  ventana('der', 5.3, 6.4, 0.05, 2.4, 22, { vidrio: OSC, marco: 0x77756f, nx: 2 });
  caja(23.55, 23.75, 0, 2.7, 9, 28, 'liso', 0xcbc4ae);
}
