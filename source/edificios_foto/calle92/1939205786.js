export const medidas = { ancho: 19.5, fondo: 26.7, alto: 19.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0714f, BR2 = 0xa3664a, SOL = 0x8f5a42, MARCO = 0x857866, OSC = 0x2c2e2d;
  const MAD = 0x8a4a2b, MAD2 = 0x6d381f, MAD3 = 0x9c5835, CON = 0xa39c90, BLANCO = 0xcfc8bd, COP = 0x5f4a3e;
  const F = 0.1, C = 0.35;      // upper facade plane and its glass plane
  const G = 1.0, GC = 1.25;     // recessed lower facade plane and its glass plane
  const XL = 2.9, XR = 16.1, ZB = 22;

  // ---------- main volumes ----------
  caja(XL, XR, 0, 5.5, GC, ZB, 'ladrillo', BR);
  caja(XR, 19.5, 0, 6.0, GC, ZB, 'ladrillo', BR);
  caja(XL, XR, 5.5, 14.3, C, ZB, 'ladrillo', BR);
  caja(0, XL, 0, 5.4, 4.2, ZB, 'ladrillo', BR);
  caja(0, 19.5, 0, 4.6, ZB, 26.7, 'ladrillo', BR2);
  techo(XL + 0.2, XR - 0.2, C, ZB - 0.2, 14.32, 'concreto', 0x8d8981);
  techo(XR, 19.3, GC, ZB - 0.2, 6.02, 'concreto', 0x8d8981);
  techo(0.2, XL, 4.4, ZB - 0.2, 5.42, 'concreto', 0x8d8981);
  techo(0.2, 19.3, ZB, 26.5, 4.62, 'concreto', 0x8d8981);

  // underside of the cantilever
  cuad([XL, 5.5, F], [XR, 5.5, F], [XR, 5.5, GC], [XL, 5.5, GC], 'liso', SOL);

  // ---------- upper facade: brick bands and recessed ribbon windows ----------
  const bandas = [[5.5, 6.4], [8.3, 9.2], [11.0, 11.95], [13.7, 15.0]];
  for (const [a, b] of bandas) caja(XL, XR, a, b, F, C, 'ladrillo', BR);
  const filas = [[6.4, 8.3, 0x25282a], [9.2, 11.0, 0x77776d], [11.95, 13.7, 0x3d4344]];
  const WR = 15.2;
  for (const [y0, y1, vid] of filas) {
    caja(WR, XR, y0, y1, F, C, 'ladrillo', BR);
    ventana('frente', XL, WR, y0, y1, C, {vidrio: vid, marco: MARCO, grosor: 0.08, saliente: 0.08});
    const yt = y0 + (y1 - y0) * 0.33;
    caja(XL + 0.05, WR - 0.05, yt - 0.04, yt + 0.04, C - 0.08, C, 'metal', MARCO);
    // wide pane + narrow pane, repeated from the right end
    let x = WR;
    for (let k = 0; k < 5; k++) {
      x -= 1.95;
      caja(x - 0.03, x + 0.03, y0 + 0.05, y1 - 0.05, C - 0.09, C, 'metal', MARCO);
      x -= 0.45;
      if (x > XL + 0.2) caja(x - 0.03, x + 0.03, y0 + 0.05, y1 - 0.05, C - 0.09, C, 'metal', MARCO);
    }
    // sill
    caja(XL, WR, y0 - 0.03, y0 + 0.03, F + 0.02, C, 'metal', COP);
    // glass turning the left corner
    ventana('izq', C, 1.7, y0, y1, XL, {vidrio: vid, marco: MARCO, saliente: 0.04});
  }

  // ---------- parapets ----------
  caja(XL, XL + 0.2, 14.3, 15.0, C, ZB, 'ladrillo', BR);
  caja(XR - 0.2, XR, 14.3, 15.0, C, ZB, 'ladrillo', BR);
  caja(XL + 0.2, XR - 0.2, 14.3, 15.0, ZB - 0.2, ZB, 'ladrillo', BR);
  caja(XL, XR, 15.0, 15.07, F, C + 0.02, 'metal', COP);
  caja(XL, XL + 0.22, 15.0, 15.07, C + 0.02, ZB, 'metal', COP);
  caja(XR - 0.22, XR, 15.0, 15.07, C + 0.02, ZB, 'metal', COP);
  baranda('frente', XL + 0.1, XR - 0.1, 15.07, 0.24, {alto: 0.5, color: 0xb5b5ae, cada: 1.5});

  // ---------- set-back penthouse and stair / lift tower ----------
  caja(3.5, 15.5, 14.3, 16.9, 2.4, 18, 'ladrillo', BR);
  caja(3.35, 15.65, 16.9, 17.1, 2.0, 18.15, 'concreto', 0x8a7466);
  cuad([3.35, 16.9, 2.0], [15.65, 16.9, 2.0], [15.65, 16.9, 2.4], [3.35, 16.9, 2.4], 'liso', SOL);
  ventana('frente', 5.1, 15.2, 14.7, 16.7, 2.4, {vidrio: 0x454c4e, marco: MARCO, nx: 7, ny: 1});
  ventana('der', 3.2, 8.2, 14.9, 16.6, 15.5, {vidrio: 0x454c4e, marco: MARCO, nx: 3, ny: 1});
  ventana('izq', 3.6, 6.8, 14.9, 16.6, 3.5, {vidrio: 0x454c4e, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 5, 14, 14.9, 16.6, 18, {vidrio: 0x454c4e, marco: MARCO, nx: 6, ny: 1});
  caja(3.4, 4.9, 14.3, 17.7, 1.9, 4.6, 'ladrillo', BR);
  caja(3.34, 4.96, 17.7, 17.8, 1.84, 4.66, 'metal', COP);
  caja(4.2, 9.0, 17.0, 19.3, 8, 13, 'ladrillo', BR);
  caja(4.14, 9.06, 19.3, 19.4, 7.94, 13.06, 'metal', COP);

  // ---------- first floor over the garages ----------
  const y0 = 3.3, y1 = 5.15;
  caja(XL, 19.5, 2.85, y0, G, GC, 'ladrillo', BR);
  caja(XL, XR, y1, 5.5, G, GC, 'ladrillo', BR);
  caja(XR, 19.5, y1, 6.9, G, GC, 'ladrillo', BR);
  for (const [a, b] of [[XL, 4.9], [10.8, 11.7], [18.8, 19.5]]) caja(a, b, y0, y1, G, GC, 'ladrillo', BR);
  caja(16.4, 16.65, y0, y1, G + 0.05, GC, 'metal', 0x65594c);
  const vent = [[4.9, 10.8, [6.9, 8.85]], [11.7, 16.4, [14.05]], [16.65, 18.8, []]];
  for (const [a, b, ms] of vent) {
    ventana('frente', a, b, y0, y1, GC, {vidrio: 0x45443a, marco: 0x65594c, grosor: 0.08, saliente: 0.08});
    caja(a + 0.05, b - 0.05, 3.89, 3.99, GC - 0.09, GC, 'metal', 0x75685a);
    for (const m of ms) caja(m - 0.04, m + 0.04, y0 + 0.05, y1 - 0.05, GC - 0.08, GC, 'metal', 0x65594c);
    // curtain folds
    for (let x = a + 0.25; x < b - 0.15; x += 0.3)
      pano('frente', x, x + 0.05, 4.02, y1 - 0.1, GC - 0.02, 'liso', 0x5f5b4d);
  }
  aviso('frente', 10.95, 11.5, 3.75, 4.05, G - 0.02, '883', {fondo: 0x1f5a3c, tinta: 0xffffff});
  caja(11.05, 11.17, 5.0, 5.12, G - 0.3, G, 'metal', 0xe4e4e0);
  caja(11.35, 11.6, 4.75, 4.85, G - 0.15, G, 'metal', 0xcfcfc8);

  // ---------- timber garage front ----------
  const GX0 = 5.5, GX1 = 19.1;
  caja(XL, GX0, 0, 2.85, G, GC, 'ladrillo', BR);
  caja(GX1, 19.5, 0, 2.85, G, GC, 'ladrillo', BR);
  caja(GX0, GX1, 2.5, 2.85, G + 0.04, GC, 'liso', MAD2);
  for (let x = GX0 + 0.05; x < GX1 - 0.08; x += 0.16)
    pano('frente', x, x + 0.09, 2.54, 2.81, G + 0.02, 'liso', MAD3);
  const puertas = [[5.65, 8.0], [8.25, 10.65], [10.9, 13.3], [13.55, 15.95], [16.35, 19.0]];
  let ant = GX0;
  for (const [a, b] of puertas) {
    caja(ant, a, 0, 2.5, G + 0.04, GC, 'liso', 0x7d4327);
    ant = b;
    caja(a, b, 0, 2.5, G + 0.15, GC, 'liso', MAD);
    const n = 20, w = (b - a) / n;
    for (let i = 0; i < n; i++)
      pano('frente', a + i * w + w * 0.72, a + (i + 1) * w, 0.08, 2.45, G + 0.135, 'liso', MAD2);
    pano('frente', a, b, 1.22, 1.26, G + 0.125, 'liso', MAD2);
    pano('frente', a, b, 0, 0.08, G + 0.12, 'liso', 0x3a2a20);
  }
  caja(ant, GX1, 0, 2.5, G + 0.04, GC, 'liso', 0x7d4327);

  // ---------- front steps at the left ----------
  for (let i = 0; i < 5; i++)
    caja(XL, 5.0, 0, 0.17 * (i + 1), F + 0.05 + i * 0.17, G, 'ladrillo', i % 2 ? 0x8f6150 : 0x9a6a57);
  caja(5.0, 5.25, 0, 1.15, F + 0.05, G, 'ladrillo', BR);
  caja(4.97, 5.28, 1.15, 1.22, F + 0.05, G, 'concreto', CON);

  // ---------- recessed entrance ----------
  pano('frente', 0, XL, 0, 1.5, 4.18, 'concreto', 0x94806f);
  ventana('frente', 0.5, 2.5, 1.5, 4.1, 4.2, {vidrio: 0x1c2429, marco: OSC, grosor: 0.1, nx: 2, ny: 1});
  caja(0, XL, 4.2, 4.85, 4.0 + 0.2, 4.3, 'concreto', CON);
  pano('frente', 0.05, XL, 4.2, 4.85, 4.17, 'concreto', CON);
  caja(0, 0.2, 5.4, 5.8, 4.2, ZB, 'ladrillo', BR);
  caja(0.2, XL, 5.4, 5.8, 4.2, 4.4, 'ladrillo', BR);
  baranda('frente', 0.05, XL - 0.05, 5.8, 4.3, {alto: 0.8, color: 0x3c3a36, cada: 0.16});
  baranda('izq', 4.3, 12, 5.8, 0.1, {alto: 0.8, color: 0x3c3a36, cada: 0.25});

  // ---------- right wing terrace ----------
  caja(19.3, 19.5, 6.0, 6.9, GC, ZB, 'ladrillo', BR);
  caja(XR, 19.3, 6.0, 6.9, ZB - 0.2, ZB, 'ladrillo', BR);
  caja(XR, 19.5, 6.9, 6.96, G, GC + 0.02, 'concreto', CON);
  caja(19.28, 19.5, 6.9, 6.96, GC + 0.02, ZB, 'concreto', CON);

  // ---------- right side: pale render between brick piers ----------
  pano('der', 0.95, 7.0, 6.0, 14.9, XR + 0.015, 'concreto', BLANCO);
  caja(XR, XR + 0.35, 6.0, 15.0, 7.0, 8.2, 'ladrillo', BR);
  pano('der', 8.2, 15.0, 6.0, 14.9, XR + 0.015, 'concreto', BLANCO);
  caja(XR, XR + 0.35, 6.0, 15.0, 15.0, ZB, 'ladrillo', BR);
  for (const y of [6.7, 9.4, 12.1])
    ventana('der', 17.2, 19.4, y, y + 1.4, XR + 0.35, {vidrio: 0x3d4344, marco: MARCO, nx: 2});

  // ---------- left side ----------
  for (const y of [6.7, 9.4, 12.1]) {
    ventana('izq', 7.0, 8.6, y, y + 1.4, XL, {vidrio: 0x3d4344, marco: MARCO, nx: 2});
    ventana('izq', 12.0, 13.6, y, y + 1.4, XL, {vidrio: 0x3d4344, marco: MARCO, nx: 2});
    ventana('izq', 17.0, 19.4, y, y + 1.4, XL, {vidrio: 0x3d4344, marco: MARCO, nx: 3});
  }

  // ---------- back ----------
  for (const [a, b, v] of filas)
    rejilla(3.6, 15.4, a, b, 4, 1, (p, q, r, s) => {
      ventana('fondo', p, q, r, s, ZB, {vidrio: v, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.25, margenY: 0.05});
  rejilla(1, 18.5, 1.0, 3.2, 5, 1, (p, q, r, s) => {
    ventana('fondo', p, q, r, s, 26.7, {vidrio: 0x3d4344, marco: MARCO, nx: 2, saliente: 0});
  }, {margenX: 0.4, margenY: 0.1});
  baranda('fondo', 0.1, 19.4, 4.6, 26.6, {alto: 0.95, color: 0x3c3a36, cada: 0.4});
}
