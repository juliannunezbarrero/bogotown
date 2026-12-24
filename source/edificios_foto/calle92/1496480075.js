export const medidas = { ancho: 18.8, fondo: 35.0, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xdcbd8c, CREMA2 = 0xcdb28a, NEGRO = 0x34363d, MARRON = 0x4b3431, MARRON2 = 0x3a2826;
  const NARANJA = 0xcb8c52, PIEDRA = 0xbdb6a8, BLANCO = 0xe6e3dc, MARCO = 0x3b332d;
  const VID = 0x4d5557, VID2 = 0x5f6a6e, VIDT = 0x46504f, GRIS = 0x8d8a84;
  const X0 = 2.5, X1 = 15.7, ZF = 25.5;

  // ---------- GROUND FLOOR ----------
  caja(2.5, 18.8, 0, 3.25, 3.0, ZF, 'liso', CREMA2);
  caja(0, 2.5, 0, 3.25, 1.6, ZF, 'liso', CREMA2);
  caja(2.5, 6.5, 0, 3.25, 0, 3.0, 'liso', NARANJA);
  caja(9.4, 18.8, 0, 3.25, 0, 3.0, 'liso', NARANJA);
  caja(0, 0.5, 0, 3.25, 1.3, 1.6, 'liso', NARANJA);

  // garage gate
  pano('frente', 0.5, 2.5, 0, 3.25, 1.58, 'metal', 0x241c19);
  for (let i = 0; i <= 14; i++) {
    const x = 0.52 + i * 0.137;
    caja(x, x + 0.045, 0.05, 3.15, 1.5, 1.58, 'metal', 0x3a2a24);
  }
  caja(0.5, 2.5, 0.05, 0.17, 1.47, 1.58, 'metal', 0x3a2a24);
  caja(0.5, 2.5, 1.5, 1.6, 1.47, 1.58, 'metal', 0x3a2a24);
  caja(0.5, 2.5, 3.05, 3.2, 1.47, 1.58, 'metal', 0x3a2a24);

  // stone plinth and sill
  caja(3.1, 6.5, 0, 0.35, -0.08, 0, 'concreto', PIEDRA);
  caja(9.4, 18.8, 0, 0.35, -0.08, 0, 'concreto', PIEDRA);
  caja(3.1, 6.5, 0.94, 1.0, -0.06, 0, 'metal', MARCO);
  caja(9.4, 18.3, 0.94, 1.0, -0.06, 0, 'metal', MARCO);

  // cafe shopfront with its glazed return to the entrance
  ventana('frente', 3.1, 5.6, 1.0, 3.18, 0, {vidrio: VIDT, marco: MARCO, grosor: 0.05});
  caja(5.6, 6.0, 1.0, 3.18, -0.03, 0, 'liso', BLANCO);
  ventana('frente', 6.0, 6.5, 1.0, 3.18, 0, {vidrio: VIDT, marco: MARCO, grosor: 0.05});
  ventana('der', 0.05, 2.9, 1.0, 3.18, 6.5, {vidrio: VIDT, marco: MARCO, grosor: 0.05, nx: 2});
  aviso('frente', 3.4, 5.45, 2.35, 3.05, -0.09, 'Hysteria', {fondo: 0x3b4245, tinta: 0xf4f2ff});
  aviso('frente', 3.6, 5.1, 2.08, 2.33, -0.09, 'Coffee Roasters', {fondo: 0x3b4245, tinta: 0xffffff});

  // salon shopfront
  const loc = [9.4, 10.7, 11.9, 12.35, 13.3, 14.9, 16.5, 17.6, 18.3];
  for (let i = 0; i < loc.length - 1; i++) {
    if (i === 2) caja(loc[i], loc[i + 1], 1.0, 3.18, -0.03, 0, 'liso', BLANCO);
    else ventana('frente', loc[i], loc[i + 1], 1.0, 3.18, 0, {vidrio: VIDT, marco: MARCO, grosor: 0.04});
  }
  aviso('frente', 12.4, 14.9, 2.56, 3.12, -0.09, 'Murano', {fondo: 0x353b38, tinta: 0xd8d860});
  aviso('frente', 13.2, 14.3, 2.36, 2.54, -0.09, 'Beauty Salon', {fondo: 0x353b38, tinta: 0xd8d860});

  // recessed entrance: steps, landing, doors
  for (let i = 0; i < 5; i++) {
    caja(7.5, 9.4, i * 0.18, (i + 1) * 0.18, -0.2 + i * 0.3, 3.0, 'concreto', i % 2 ? 0xc4bdaf : 0xb5ae9f);
  }
  caja(6.5, 7.5, 0, 0.9, 0.1, 3.0, 'concreto', PIEDRA);
  baranda('der', 0.15, 2.8, 0.9, 7.45, {alto: 0.9, color: 0xb8babb, cada: 0.9});
  ventana('frente', 6.55, 9.35, 0.92, 3.15, 3.0, {vidrio: 0x343b3d, marco: 0x2b2826, nx: 4});
  pano('izq', 0.1, 2.95, 0.95, 3.18, 9.38, 'vidrio', VIDT);

  // ---------- PODIUM SLAB AND BROWN FASCIA ----------
  caja(0, 18.8, 3.25, 4.6, 0.3, ZF, 'concreto', CREMA2);
  caja(0, 18.8, 3.25, 4.65, -1.0, 0.3, 'liso', MARRON);
  caja(0, 18.8, 4.58, 4.68, -1.05, -1.0, 'metal', MARRON2);
  caja(0, 18.8, 3.25, 3.32, -1.04, -1.0, 'metal', MARRON2);
  caja(0, 18.8, 4.3, 4.32, -1.015, -1.0, 'liso', MARRON2);
  caja(0.1, 18.7, 3.2, 3.25, -0.9, 0.0, 'liso', 0xcfc7b9);
  caja(6.5, 9.4, 3.19, 3.25, 0.0, 3.0, 'liso', 0xd8d1c4);
  aviso('frente', 6.4, 9.55, 3.74, 4.24, -1.03, 'CENTRO CHICO', {fondo: MARRON, tinta: 0xf1efeb});
  aviso('frente', 7.15, 8.75, 3.4, 3.64, -1.03, 'CALLE 92 N° 15-62', {fondo: MARRON, tinta: 0xb8aaa2});

  // ---------- TOWER ----------
  caja(X0, X1, 4.6, 14.3, 0.2, ZF, 'liso', CREMA);
  const pisos = [4.65, 7.2, 9.8, 12.4];
  const altos = [5.9, 8.5, 11.1, 13.7];
  // projecting cream bands
  for (let i = 0; i < 3; i++) {
    caja(X0, X1, altos[i], pisos[i + 1], 0, 0.2, 'liso', CREMA);
    caja(X0, X1, pisos[i + 1] - 0.05, pisos[i + 1], -0.03, 0, 'liso', 0xb99c70);
  }
  // black crown
  caja(X0, X1, 13.7, 15.0, 0, 0.2, 'liso', NEGRO);
  caja(X0, X1, 14.94, 15.0, -0.04, 0, 'metal', 0x25272c);
  caja(X0, X1, 14.4, 14.42, -0.015, 0, 'liso', 0x25272c);
  // side and rear parapets
  caja(X0, X1, 14.3, 15.0, 0.2, 0.4, 'liso', CREMA2);
  caja(X0, X0 + 0.2, 14.3, 15.0, 0.4, ZF, 'liso', CREMA);
  caja(X1 - 0.2, X1, 14.3, 15.0, 0.4, ZF, 'liso', CREMA);
  caja(X0 + 0.2, X1 - 0.2, 14.3, 15.0, ZF - 0.2, ZF, 'liso', CREMA);
  techo(X0 + 0.2, X1 - 0.2, 0.4, ZF - 0.2, 14.32, 'concreto', GRIS);

  // ribbon windows with the irregular mullion rhythm of each floor
  const ritmo = [
    [0, .085, .16, .25, .313, .388, .467, .547, .632, .69, .785, .9, 1],
    [0, .087, .16, .26, .322, .403, .48, .555, .635, .70, .82, .897, 1],
    [0, .087, .2, .256, .32, .40, .478, .555, .636, .70, .832, .90, 1],
    [0, .077, .135, .25, .315, .395, .476, .555, .63, .697, .757, .826, .893, 1]
  ];
  const W = X1 - X0;
  for (let f = 0; f < 4; f++) {
    const r = ritmo[f];
    for (let i = 0; i < r.length - 1; i++) {
      const claro = (i * 5 + f * 3) % 4 === 0;
      ventana('frente', X0 + r[i] * W, X0 + r[i + 1] * W, pisos[f], altos[f], 0.2,
        {vidrio: claro ? VID2 : VID, marco: MARCO, grosor: 0.045, saliente: 0.05});
    }
  }
  // thicker post on the top floor
  caja(X0 + .31 * W, X0 + .32 * W, 12.4, 13.7, 0.08, 0.2, 'metal', 0x2c2725);

  // signs on the glass
  aviso('frente', 11.3, 15.45, 5.33, 5.85, 0.12, 'PANAMERICAN', {fondo: 0x3f4648, tinta: 0xf2f4f5});
  aviso('frente', 13.45, 15.45, 5.0, 5.32, 0.12, 'Rentacar', {fondo: 0x3f4648, tinta: 0xf0a030});
  aviso('frente', 7.95, 8.7, 7.8, 8.3, 0.12, 'SE VENDE', {fondo: 0xe4e4e2, tinta: 0xb06a6a});
  aviso('frente', 9.0, 9.75, 7.8, 8.35, 0.12, 'SE ARRIENDA', {fondo: 0xe8e6e4, tinta: 0xc23a3a});
  aviso('frente', 12.2, 13.2, 7.5, 8.15, 0.12, '316 3271310', {fondo: 0xd8d2c0, tinta: 0x222222});
  aviso('frente', 13.6, 14.4, 10.2, 10.6, 0.12, 'SE ARRIENDA', {fondo: 0xe6e6e4, tinta: 0x222222});

  // ---------- TERRACES OVER THE PODIUM ----------
  techo(X1, 18.8, 0.3, ZF, 4.62, 'concreto', 0x9a958c);
  techo(0, X0, 0.3, ZF, 4.62, 'concreto', 0x9a958c);
  baranda('frente', X1, 18.7, 4.65, -0.9, {alto: 1.0, color: 0xc4cacb, vidrio: 0xb4c8cc});
  baranda('der', -0.9, 6.0, 4.6, 18.7, {alto: 1.05, color: 0xc4cacb, vidrio: 0xb4c8cc});
  aviso('frente', 16.2, 18.3, 5.1, 5.5, -0.97, 'PANAMERICAN', {fondo: 0xb9c9ce, tinta: 0x3d6488});
  caja(18.6, 18.8, 4.6, 5.6, 6.0, ZF, 'liso', CREMA2);
  // dark enclosure and brick pier on the left
  caja(0.6, X0, 4.6, 5.9, 1.5, 7.0, 'liso', 0x40322d);
  caja(0.1, 0.6, 4.6, 5.8, 1.4, 7.0, 'ladrillo', 0x94583f);
  ventana('frente', 0.65, 2.45, 4.75, 5.8, 1.5, {vidrio: 0x3d3835, marco: 0x4a3831, nx: 3});
  caja(0, 0.15, 4.6, 5.4, 7.0, ZF, 'liso', CREMA2);

  // ---------- SIDES ----------
  for (let f = 0; f < 4; f++) {
    const y = pisos[f] + 0.15;
    for (let k = 0; k < 6; k++) {
      const z = 4.0 + k * 3.5;
      ventana('der', z, z + 1.1, y, y + 1.05, X1, {vidrio: VID, marco: MARCO, nx: 2});
      if (f > 0 && k % 2 === 1) {
        ventana('izq', z, z + 1.1, y, y + 1.05, X0, {vidrio: VID, marco: MARCO, nx: 2});
      }
    }
  }

  // ---------- BACK ----------
  for (let f = 0; f < 4; f++) {
    rejilla(X0 + 0.6, X1 - 0.6, pisos[f] + 0.15, altos[f], 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0.08, margenY: 0});
  }
  // low rear wing
  caja(2.5, 15.6, 0, 4.4, ZF, 34.85, 'liso', CREMA2);
  techo(2.5, 15.6, ZF, 34.85, 4.42, 'concreto', GRIS);
  caja(2.5, 15.6, 4.4, 4.65, 34.65, 34.85, 'liso', CREMA);
  caja(2.5, 2.7, 4.4, 4.65, ZF, 34.65, 'liso', CREMA);
  caja(15.4, 15.6, 4.4, 4.65, ZF, 34.65, 'liso', CREMA);
  rejilla(3.1, 15.0, 1.1, 2.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 34.85, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.25, margenY: 0});

  // ---------- ROOF ----------
  caja(6.3, 10.2, 14.3, 17.25, 6.0, 11.0, 'liso', 0xcdb382);
  caja(6.2, 10.3, 17.25, 17.4, 5.9, 11.1, 'concreto', 0xa39a88);
  ventana('der', 8.0, 9.0, 14.35, 16.4, 10.2, {vidrio: 0x3a3f41, marco: MARCO});
  caja(12.0, 14.0, 14.3, 15.5, 15.0, 17.0, 'metal', 0x9b9d9c);
  caja(4.5, 6.0, 14.3, 15.3, 17.5, 19.0, 'metal', 0x8b8e8e);
}
