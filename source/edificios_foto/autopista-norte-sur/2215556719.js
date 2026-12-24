export const medidas = { ancho: 7.9, fondo: 15.4, alto: 6.65 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e1, AZUL = 0xa6bad3, CREMA = 0xcfc48c, VIDRIO = 0x59636a;
  const CORTINA = 0xd6d6d2, LINEA = 0xb4b4b0, ZOCALO = 0x85817a, TEJA = 0x8d8f8f;
  const W = 7.6;    // upper floor right wall
  const G = 7.0;    // ground floor right wall
  const ZG = 0.7;   // ground floor front wall
  const D = 15.3;   // back wall
  const PISO = 3.0, ALERO = 5.5;

  // ---------- main volumes ----------
  caja(0, G, 0, PISO, ZG, D, 'liso', BLANCO);
  caja(0, W, PISO, ALERO, 0, D, 'liso', BLANCO);
  // slab edge band under the projecting upper floor
  caja(0, W + 0.04, PISO, PISO + 0.24, -0.04, D, 'liso', 0xeeeeeb);

  // plinth
  caja(0, G + 0.04, 0, 0.35, ZG - 0.04, D, 'concreto', ZOCALO);

  // ---------- low gable roof, ridge parallel to the main street ----------
  const zA = -0.35, zR = 7.3, zB = 15.4, yE = 5.7, yR = 6.65, t = 0.2, X = 7.9;
  inclinado(0, X, yE, zA, yR, zR, 'concreto', TEJA);
  cuad([0, yR, zR], [X, yR, zR], [X, yE, zB], [0, yE, zB], 'concreto', TEJA);
  // soffits
  cuad([0, yE - t, zA], [X, yE - t, zA], [X, yR - t, zR], [0, yR - t, zR], 'liso', 0xd2d3d2);
  cuad([0, yR - t, zR], [X, yR - t, zR], [X, yE - t, zB], [0, yE - t, zB], 'liso', 0xd2d3d2);
  // front and back fascias
  pano('frente', 0, X, yE - t, yE, zA, 'liso', 0xf0f0ed);
  pano('fondo', 0, X, yE - t, yE, zB, 'liso', 0xe2e2de);
  // raking fascias and gable walls
  for (const x of [0, X]) {
    cuad([x, yE - t, zA], [x, yR - t, zR], [x, yR, zR], [x, yE, zA], 'liso', 0xf0f0ed);
    cuad([x, yR - t, zR], [x, yE - t, zB], [x, yE, zB], [x, yR, zR], 'liso', 0xf0f0ed);
  }
  for (const x of [0, W]) {
    const c = x === 0 ? BLANCO : AZUL;
    cuad([x, ALERO, 0], [x, ALERO, zR], [x, yR - t, zR], [x, yE - t + 0.04, 0], 'liso', c);
    cuad([x, ALERO, zR], [x, ALERO, D], [x, yE - t + 0.01, D], [x, yR - t, zR], 'liso', c);
  }
  // roof sheet ribs
  for (let i = 1; i < 10; i++) {
    const x = i * 0.79;
    cuad([x - 0.03, yE + 0.005, zA], [x + 0.03, yE + 0.005, zA], [x + 0.03, yR - 0.002, zR], [x - 0.03, yR - 0.002, zR], 'concreto', 0x747777);
    cuad([x - 0.03, yR - 0.002, zR], [x + 0.03, yR - 0.002, zR], [x + 0.03, yE + 0.005, zB], [x - 0.03, yE + 0.005, zB], 'concreto', 0x747777);
  }

  // ---------- upper floor, main facade ----------
  const yb = PISO + 0.3;
  pano('frente', 0.4, 2.45, yb, 5.45, -0.015, 'concreto', AZUL);
  pano('frente', 2.85, 5.1, yb, 5.45, -0.015, 'concreto', AZUL);
  pano('frente', 5.5, W, yb, 5.45, -0.015, 'concreto', AZUL);
  // white pilasters
  caja(0, 0.4, PISO, ALERO, -0.09, 0, 'liso', 0xececea);
  caja(2.45, 2.85, PISO, ALERO, -0.09, 0, 'liso', 0xececea);
  caja(5.1, 5.5, PISO, ALERO, -0.09, 0, 'liso', 0xececea);

  // three-part window: narrow sashes at each side, wide centre pane
  function ventanaTriple(cara, a0, a1, y0, y1, p) {
    const s = (a1 - a0) * 0.2;
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VIDRIO, marco: CREMA, grosor: 0.08 });
    const w = 0.035;
    for (const a of [a0 + s, a1 - s]) {
      if (cara === 'frente') caja(a - w, a + w, y0, y1, p - 0.05, p + 0.03, 'liso', CREMA);
      else caja(p - 0.03, p + 0.05, y0, y1, a - w, a + w, 'liso', CREMA);
    }
    // transoms in the side sashes
    const yt = y1 - (y1 - y0) * 0.3;
    for (const q of [[a0, a0 + s], [a1 - s, a1]]) {
      if (cara === 'frente') caja(q[0], q[1], yt - 0.025, yt + 0.025, p - 0.045, p + 0.03, 'liso', CREMA);
      else caja(p - 0.03, p + 0.045, yt - 0.025, yt + 0.025, q[0], q[1], 'liso', CREMA);
    }
  }
  ventanaTriple('frente', 0.5, 2.38, 4.3, 5.42, -0.02);
  ventanaTriple('frente', 2.9, 5.05, 4.25, 5.42, -0.02);
  // lower row of small panes in the central window
  ventana('frente', 2.9, 5.05, 3.92, 4.25, -0.02, { vidrio: 0x6d726c, marco: CREMA, grosor: 0.07, nx: 5, ny: 1 });
  aviso('frente', 3.65, 4.3, 4.7, 5.12, -0.1, 'SE ARRIENDA', { fondo: 0xe9dedd, tinta: 0xc23a3a });

  // corner window wrapping onto the side street
  ventana('frente', 6.05, W, 4.3, 5.42, -0.02, { vidrio: VIDRIO, marco: CREMA, grosor: 0.08, nx: 2, ny: 1 });
  caja(6.05, 6.45, 5.05, 5.1, -0.065, 0, 'liso', CREMA);

  // ---------- upper floor, side street ----------
  pano('der', 0, 13.6, yb, ALERO, W + 0.015, 'concreto', AZUL);
  ventana('der', 0, 1.9, 4.3, 5.42, W + 0.02, { vidrio: VIDRIO, marco: CREMA, grosor: 0.08, nx: 2, ny: 1 });
  caja(W - 0.05, W + 0.07, 4.3, 5.42, -0.07, 0.05, 'liso', CREMA);
  ventanaTriple('der', 3.4, 6.3, 4.25, 5.42, W + 0.02);
  ventanaTriple('der', 8.0, 10.8, 4.25, 5.42, W + 0.02);
  ventana('der', 11.7, 13.0, 4.4, 5.4, W + 0.02, { vidrio: VIDRIO, marco: CREMA, nx: 2, ny: 1 });
  caja(W, W + 0.08, PISO, ALERO, 13.6, 13.9, 'liso', 0xececea);

  // ---------- roller shutters ----------
  function cortina(cara, a0, a1, y1) {
    const n = 13, y0 = 0.08;
    if (cara === 'frente') {
      caja(a0, a1, y0, y1, ZG - 0.07, ZG, 'metal', CORTINA);
      caja(a0 - 0.06, a1 + 0.06, y1, y1 + 0.2, ZG - 0.14, ZG, 'liso', 0xdededa);
      pano('frente', a0, a1, y0, 0.5, ZG - 0.075, 'liso', 0x9b9b97);
    } else {
      caja(G, G + 0.07, y0, y1, a0, a1, 'metal', CORTINA);
      caja(G, G + 0.14, y1, y1 + 0.2, a0 - 0.06, a1 + 0.06, 'liso', 0xdededa);
      pano('der', a0, a1, y0, 0.5, G + 0.075, 'liso', 0x9b9b97);
    }
    for (let i = 1; i < n; i++) {
      const y = 0.5 + (y1 - 0.5) * i / n;
      if (cara === 'frente') pano('frente', a0, a1, y - 0.015, y + 0.015, ZG - 0.08, 'liso', LINEA);
      else pano('der', a0, a1, y - 0.015, y + 0.015, G + 0.08, 'liso', LINEA);
    }
  }
  cortina('frente', 0.3, 1.95, 2.5);
  cortina('frente', 2.3, 3.95, 2.5);
  cortina('frente', 4.35, 6.3, 2.5);
  aviso('frente', 5.0, 5.6, 1.55, 1.95, ZG - 0.09, 'SE ARRIENDA', { fondo: 0xeadfde, tinta: 0xc23a3a });
  cortina('der', 1.3, 3.2, 2.5);
  cortina('der', 3.8, 5.7, 2.5);

  // ---------- shop on the side street ----------
  caja(G, G + 0.05, 0.05, 2.7, 6.9, 13.1, 'liso', 0x3b3d3f);
  ventana('der', 7.0, 8.9, 0.4, 2.6, G + 0.05, { vidrio: 0x46525a, marco: 0xd8d8d4, nx: 2, ny: 1 });
  ventana('der', 9.0, 10.8, 0.08, 2.6, G + 0.05, { vidrio: 0x30383d, marco: 0xd8d8d4, nx: 2, ny: 1 });
  ventana('der', 10.9, 13.0, 0.4, 2.6, G + 0.05, { vidrio: 0x46525a, marco: 0xd8d8d4, nx: 2, ny: 1 });
  // yellow product posters beside the shop
  caja(G, G + 0.08, 0.9, 2.5, 6.0, 6.75, 'liso', 0xe3bd2e);
  rejilla(6.05, 6.7, 0.95, 2.45, 1, 3, function(a0, a1, y0, y1) {
    pano('der', a0, a1, y0, y1, G + 0.09, 'liso', 0xb98d3a);
  }, { margenX: 0.08, margenY: 0.08 });

  // signs
  caja(W, W + 0.16, 3.05, 4.1, 6.8, 11.0, 'liso', 0xe6cf2a);
  aviso('der', 6.8, 11.0, 3.35, 4.1, W + 0.17, 'GRIVAL', { fondo: 0xf0d92c, tinta: 0x2c6fa8 });
  pano('der', 7.2, 10.6, 3.17, 3.25, W + 0.17, 'liso', 0x4a7f9c);
  caja(W, W + 0.2, 3.05, 4.15, 11.0, 13.3, 'liso', 0xc4272d);
  aviso('der', 11.05, 13.25, 3.15, 4.05, W + 0.21, 'GRICOL', { fondo: 0xcf2a30, tinta: 0xffffff });
  // blue canopy sign below
  caja(G, 7.8, 2.68, 3.0, 11.0, 14.2, 'liso', 0x256f9f);
  aviso('der', 11.0, 14.2, 2.7, 2.98, 7.81, 'GRIVAL', { fondo: 0x2a79ad, tinta: 0xffffff });
  // white post at the end of the overhang
  caja(7.4, 7.55, 0, PISO, 13.7, 13.85, 'liso', 0xe8e8e5);
  // rear service door
  caja(G, G + 0.05, 0.05, 2.2, 14.1, 15.0, 'metal', 0xb9bab7);

  // ---------- back (inferred) ----------
  for (const a of [1.0, 4.6]) {
    ventana('fondo', a, a + 1.8, 4.2, 5.3, D, { vidrio: VIDRIO, marco: CREMA, nx: 2, ny: 1, saliente: 0.05 });
  }
  ventana('fondo', 4.4, 6.0, 1.2, 2.3, D, { vidrio: VIDRIO, marco: CREMA, nx: 2, ny: 1, saliente: 0.05 });
  pano('fondo', 1.2, 2.1, 0.02, 2.15, D + 0.02, 'metal', 0xa9aaa7);
}
