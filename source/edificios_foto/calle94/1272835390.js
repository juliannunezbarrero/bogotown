export const medidas = { ancho: 18, fondo: 20.8, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9ec, BLANCO2 = 0xd9dadc, GRIS = 0xb4b5b9, GRIS2 = 0x9c9da2;
  const VERDE = 0xa3c220, VIDRIO = 0x59666c, MARCO = 0x85898c, TEJA = 0x94583f, LOSA = 0x8b8b88;
  const X0 = 3.1, X1 = 14.8, YB = 2.6, YT = 7.2, ZF = 12;

  // ---------- main volume: recessed ground floor, projecting upper box ----------
  caja(X0, X1, 0, YB, 0.8, ZF, 'liso', BLANCO2);
  caja(X0, X1, YB, YT, 0, ZF, 'liso', BLANCO);
  // parapet
  caja(X0, X1, YT, 7.55, 0, 0.2, 'liso', BLANCO);
  caja(X0, X1, YT, 7.55, ZF - 0.2, ZF, 'liso', BLANCO);
  caja(X0, X0 + 0.2, YT, 7.55, 0.2, ZF - 0.2, 'liso', BLANCO);
  caja(X1 - 0.2, X1, YT, 7.55, 0.2, ZF - 0.2, 'liso', BLANCO);
  // thin metal coping
  caja(X0, X1, 7.55, 7.6, 0, 0.22, 'metal', 0xc9cacc);
  caja(X0, X0 + 0.22, 7.55, 7.6, 0.22, ZF, 'metal', 0xc9cacc);
  caja(X1 - 0.22, X1, 7.55, 7.6, 0.22, ZF, 'metal', 0xc9cacc);
  // roof finish and skylight
  techo(X0 + 0.2, X1 - 0.2, 0.2, ZF - 0.2, YT + 0.02, 'concreto', LOSA);
  caja(7.8, 10.2, YT, 7.5, 6, 8, 'metal', 0xa9adb0);
  techo(7.95, 10.05, 6.15, 7.85, 7.52, 'vidrio', VIDRIO);

  // ---------- upper facade: green panels and windows ----------
  // left strip: green above, window below
  caja(3.6, 4.8, 5.0, 6.6, -0.03, 0, 'liso', VERDE);
  ventana('frente', 3.6, 4.8, 3.9, 5.0, 0, {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.04});
  // second strip: window above, green below
  ventana('frente', 6.2, 7.4, 3.75, 5.0, 0, {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.04});
  caja(6.2, 7.4, 2.62, 3.75, -0.03, 0, 'liso', VERDE);
  // right horizontal band: window and green panel
  ventana('frente', 9.3, 11.75, 3.9, 5.05, 0, {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 2, ny: 2});
  caja(11.75, 14.3, 3.9, 5.05, -0.03, 0, 'liso', VERDE);

  // ---------- sale banner ----------
  caja(3.1, 6.15, 2.62, 3.88, -0.06, 0, 'liso', 0xf6f6f6);
  caja(3.2, 4.0, 3.58, 3.76, -0.075, -0.06, 'liso', 0x20264a);
  aviso('frente', 4.1, 5.6, 3.5, 3.84, -0.08, 'VENDE', {fondo: 0xf6f6f6, tinta: 0x20264a});
  aviso('frente', 3.2, 4.6, 3.26, 3.48, -0.08, 'Lote 648m²', {fondo: 0xf6f6f6, tinta: 0xc22a30});
  aviso('frente', 3.2, 6.05, 3.02, 3.25, -0.08, 'Uso: Comercial, Vivienda', {fondo: 0xf6f6f6, tinta: 0x7a2438});
  aviso('frente', 3.5, 6.05, 2.66, 3.0, -0.08, '317 573 7861', {fondo: 0xf6f6f6, tinta: 0xc8232b});

  // ---------- ground floor: two wide grey shutters between white posts ----------
  caja(X0, X0 + 0.45, 0, YB, 0.5, 0.8, 'liso', BLANCO);
  caja(8.75, 9.05, 0, YB, 0.5, 0.8, 'liso', BLANCO);
  caja(X1 - 0.35, X1, 0, YB, 0.5, 0.8, 'liso', BLANCO);
  const persianas = [[X0 + 0.45, 8.75], [9.05, X1 - 0.35]];
  for (const [a, b] of persianas) {
    caja(a, b, 0.05, 2.5, 0.72, 0.8, 'metal', GRIS);
    for (let i = 1; i < 10; i++) {
      const y = 0.05 + i * 0.245;
      pano('frente', a, b, y, y + 0.02, 0.715, 'liso', GRIS2);
    }
    caja(a, b, 0, 0.07, 0.68, 0.8, 'metal', 0x808287);
  }
  // faded outline graffiti
  aviso('frente', 3.8, 8.5, 0.5, 2.2, 0.7, 'ECLAP', {fondo: 0xb1b2b6, tinta: 0x96979d});

  // ---------- low side wings with garage gates ----------
  // left wing
  caja(0, X0, 0, 3.6, 0.6, 6.5, 'liso', BLANCO2);
  caja(0, X0, 3.6, 3.75, 0.5, 6.5, 'liso', BLANCO);
  techo(0.1, X0, 0.7, 6.4, 3.77, 'concreto', LOSA);
  caja(0.25, 2.85, 0.05, 2.95, 0.53, 0.6, 'metal', 0xc3c5c8);
  for (let i = 1; i < 4; i++) {
    const x = 0.25 + i * 0.65;
    pano('frente', x - 0.015, x + 0.015, 0.05, 2.95, 0.52, 'liso', GRIS2);
  }
  pano('frente', 0.25, 2.85, 2.2, 2.23, 0.52, 'liso', GRIS2);
  caja(1.62, 1.68, 0.95, 1.35, 0.46, 0.53, 'metal', 0x55585c);
  aviso('frente', 0.5, 1.0, 3.15, 3.38, 0.58, '6-26', {fondo: BLANCO2, tinta: 0x3a3a3c});

  // right wing
  caja(X1, 18, 0, 3.6, 0.6, 6.5, 'liso', 0xcfd0d2);
  caja(X1, 18, 3.6, 3.75, 0.5, 6.5, 'liso', BLANCO2);
  techo(X1, 17.9, 0.7, 6.4, 3.77, 'concreto', LOSA);
  caja(15.1, 17.75, 0.05, 2.4, 0.53, 0.6, 'metal', 0xb9bbbe);
  for (let i = 1; i < 4; i++) {
    const x = 15.1 + i * 0.6625;
    pano('frente', x - 0.015, x + 0.015, 0.05, 2.4, 0.52, 'liso', GRIS2);
  }
  pano('frente', 15.1, 17.75, 1.75, 1.78, 0.52, 'liso', GRIS2);
  caja(16.4, 16.46, 0.9, 1.25, 0.46, 0.53, 'metal', 0x55585c);
  aviso('frente', 16.1, 16.7, 2.75, 3.0, 0.58, '6-32', {fondo: 0xcfd0d2, tinta: 0x3a3a3c});

  // ---------- side patios closed by party walls ----------
  caja(0, 0.2, 0, 3.2, 6.5, ZF, 'liso', BLANCO2);
  caja(17.8, 18, 0, 3.2, 6.5, ZF, 'liso', BLANCO2);
  techo(0.2, X0, 6.5, ZF, 0.04, 'concreto', LOSA);
  techo(X1, 17.8, 6.5, ZF, 0.04, 'concreto', LOSA);

  // windows of the main volume over the patios
  for (const z of [7.6, 9.8]) {
    ventana('izq', z, z + 1.3, 4.0, 5.3, X0, {vidrio: VIDRIO, marco: MARCO, nx: 2});
    ventana('der', z, z + 1.3, 4.0, 5.3, X1, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  }

  // ---------- rear volume with tiled gable roof ----------
  const ZB = 20.6, ZM = 16.3, YE = 5.4, YR = 6.8;
  caja(0, 18, 0, YE, ZF, ZB, 'liso', BLANCO2);
  inclinado(0, 18, YE, ZF, YR, ZM, 'ladrillo', TEJA);
  inclinado(0, 18, YE, ZB, YR, ZM, 'ladrillo', TEJA);
  for (const x of [0.02, 17.98]) {
    cuad([x, YE, ZF], [x, YE, ZB], [x, YR, ZM + 0.05], [x, YR, ZM - 0.05], 'liso', BLANCO2);
  }
  caja(0, 18, YR - 0.08, YR + 0.06, ZM - 0.12, ZM + 0.12, 'liso', 0x7d4733);
  // small windows facing the patios
  ventana('frente', 1.2, 2.0, 3.9, 4.9, ZF, {vidrio: VIDRIO, marco: MARCO});
  ventana('frente', 15.9, 16.7, 3.9, 4.9, ZF, {vidrio: VIDRIO, marco: MARCO});

  // back facade: two storeys
  rejilla(0.6, 17.4, 3.3, 4.7, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  }, {margenX: 0.75, margenY: 0.05});
  rejilla(0.6, 17.4, 0.9, 2.3, 5, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) {
      caja(a0 + 0.3, a1 - 0.3, 0, 2.3, ZB, ZB + 0.06, 'metal', 0x8b8e91);
    } else {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VIDRIO, marco: MARCO, nx: 2});
    }
  }, {margenX: 0.75, margenY: 0.05});
  caja(0, 18, 2.7, 2.85, ZB, ZB + 0.08, 'liso', BLANCO);
}
