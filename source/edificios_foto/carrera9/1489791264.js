export const medidas = { ancho: 13.0, fondo: 19.9, alto: 9.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe6e0cd, ROSA = 0xc4937c, ROSA2 = 0xb27f69, GRIS = 0x9c9787;
  const TEJA = 0x9b5b45, NEGRO = 0x25262a, VID = 0x3a444a, MARCO = 0x2b2523, MADERA = 0x69402f;
  const W = 13, XP = 10.6, ZF = -0.9, ZB = 18, ZR = 11, YB = 4.3, YE = 7.5, YF = 7.9, YR = 9.0;
  const yTecho = z => YF + (z - ZF) * (YR - YF) / (ZR - ZF);
  const op = (nx, ny) => ({ vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: nx, ny: ny });

  // ---- Main volumes ----
  caja(0.04, W, 0, YE, 0.5, ZB, 'liso', CREMA);
  caja(0.04, XP, 0, YB, 0, 0.5, 'liso', CREMA);
  caja(XP, W, 0, 1.35, 0, 0.5, 'liso', CREMA);
  // projecting upper floor
  caja(0.04, XP, YB, YE, ZF, 0.5, 'liso', ROSA);

  // left party wall, bare cement render, flush with the projection
  pano('izq', 0, ZB, 0, YE, 0.02, 'concreto', GRIS);
  pano('izq', ZF, 0, YB, YE, 0.02, 'concreto', GRIS);
  cuad([0.02, YE, ZF], [0.02, YF, ZF], [0.02, YR, ZR], [0.02, YE, ZB], 'concreto', GRIS);
  // tiled edge of the party wall
  cuad([0, YF - 0.16, ZF], [0, YF, ZF], [0, YR, ZR], [0, YR - 0.16, ZR], 'liso', TEJA);
  cuad([0, YR - 0.16, ZR], [0, YR, ZR], [0, YE, ZB], [0, YE - 0.16, ZB], 'liso', TEJA);

  // ---- Fascia and roof ----
  caja(0.04, XP + 0.12, 7.25, YF - 0.06, ZF - 0.14, 0.5, 'liso', ROSA);
  caja(0.02, XP + 0.17, YF - 0.06, YF + 0.02, ZF - 0.2, 0.5, 'liso', TEJA);
  caja(XP, W, 7.25, 7.92, 0.15, 0.6, 'liso', ROSA);
  caja(XP, W, 7.92, 8.0, 0.1, 0.6, 'liso', TEJA);
  inclinado(0, XP, YF, ZF, YR, ZR, 'concreto', TEJA);
  inclinado(XP, W, yTecho(0.15), 0.15, YR, ZR, 'concreto', TEJA);
  inclinado(0, W, YR, ZR, YE, ZB, 'concreto', TEJA);
  cuad([XP, YE, ZF], [XP, YF, ZF], [XP, yTecho(0.5), 0.5], [XP, YE, 0.5], 'liso', ROSA);
  cuad([W, YE, 0.5], [W, yTecho(0.5), 0.5], [W, YR, ZR], [W, YE, ZB], 'liso', CREMA);
  caja(0, W, YR - 0.08, YR + 0.07, ZR - 0.14, ZR + 0.14, 'liso', 0x87503e);

  // chimney with tiled cap
  caja(9.0, 9.95, 7.5, 9.3, 2.4, 3.2, 'liso', 0xded9cc);
  caja(8.92, 10.03, 9.3, 9.4, 2.32, 3.28, 'liso', 0xcfc9bb);
  for (let i = 0; i < 3; i++) {
    caja(9.05 + i * 0.32, 9.25 + i * 0.32, 9.4, 9.65, 2.45, 3.15, 'liso', 0x4b4440);
  }
  caja(8.9, 10.05, 9.65, 9.75, 2.3, 3.3, 'liso', TEJA);
  inclinado(8.9, 10.05, 9.75, 2.3, 9.95, 2.8, 'liso', TEJA);
  inclinado(8.9, 10.05, 9.95, 2.8, 9.75, 3.3, 'liso', TEJA);

  // ---- Semi-basement windows ----
  ventana('frente', 1.0, 3.0, 0.5, 1.15, 0, op(4, 1));
  ventana('frente', 3.45, 6.2, 0.5, 1.15, 0, op(5, 1));
  caja(0.9, 3.1, 0.42, 0.5, -0.08, 0, 'liso', 0xd2cbb8);
  caja(3.35, 6.3, 0.42, 0.5, -0.08, 0, 'liso', 0xd2cbb8);
  for (let i = 1; i < 16; i++) {
    const a = 1.0 + i * 0.125;
    caja(a - 0.01, a + 0.01, 0.52, 1.13, -0.05, 0, 'metal', NEGRO);
  }
  for (let i = 1; i < 22; i++) {
    const a = 3.45 + i * 0.125;
    caja(a - 0.01, a + 0.01, 0.52, 1.13, -0.05, 0, 'metal', NEGRO);
  }

  // ---- Raised first floor ----
  ventana('frente', 1.0, 2.5, 2.4, 4.2, 0, op(1, 1));
  ventana('frente', 2.5, 3.05, 2.4, 4.2, 0, op(1, 1));
  ventana('frente', 3.4, 7.1, 2.4, 4.2, 0, op(4, 1));
  ventana('frente', 9.0, 10.2, 2.4, 4.2, 0, op(2, 1));
  caja(0.95, 3.1, 2.32, 2.4, -0.09, 0, 'liso', MARCO);
  caja(3.35, 7.15, 2.32, 2.4, -0.09, 0, 'liso', MARCO);
  caja(8.95, 10.25, 2.32, 2.4, -0.09, 0, 'liso', MARCO);
  // security grilles seen behind the panes
  const reja = (a0, a1, n) => {
    for (let i = 1; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      caja(a - 0.008, a + 0.008, 2.46, 4.14, -0.025, 0, 'metal', 0x716f68);
    }
    for (let j = 1; j < 4; j++) {
      const y = 2.4 + j * 0.45;
      caja(a0 + 0.06, a1 - 0.06, y - 0.008, y + 0.008, -0.025, 0, 'metal', 0x716f68);
    }
  };
  reja(1.0, 2.5, 9);
  reja(2.5, 3.05, 4);
  reja(3.4, 7.1, 22);

  // ---- Projecting upper floor windows ----
  ventana('frente', 1.4, 3.1, 5.5, 7.2, ZF, op(2, 1));
  ventana('frente', 3.6, 7.1, 5.5, 7.2, ZF, op(4, 1));
  caja(1.35, 3.15, 5.43, 5.5, ZF - 0.09, ZF, 'liso', MARCO);
  caja(3.55, 7.15, 5.43, 5.5, ZF - 0.09, ZF, 'liso', MARCO);
  // corner window with timber jamb
  caja(8.85, 9.2, 5.5, 7.25, ZF - 0.12, ZF, 'liso', MADERA);
  ventana('frente', 9.2, XP, 5.5, 7.25, ZF, op(2, 1));
  ventana('der', ZF, 0.45, 5.5, 7.25, XP, op(2, 1));
  caja(8.8, XP + 0.1, 5.42, 5.5, ZF - 0.13, 0.5, 'liso', ROSA2);
  // for-sale posters
  aviso('frente', 4.62, 5.3, 6.72, 7.02, ZF - 0.08, 'SE VENDE', { fondo: 0xe6c92c, tinta: 0x1c1c1c });
  aviso('frente', 4.62, 5.3, 6.32, 6.72, ZF - 0.08, '321 934 0071', { fondo: 0xc93a24, tinta: 0xf2d43a });
  aviso('frente', 1.65, 2.15, 6.3, 6.85, ZF - 0.08, 'SE VENDE', { fondo: 0xc93a24, tinta: 0xf2d43a });

  // soffit downlights
  for (const x of [2.0, 5.2, 8.4]) caja(x - 0.09, x + 0.09, YB - 0.05, YB, -0.55, -0.37, 'metal', 0x8b8780);

  // ---- Set-back right bay ----
  ventana('frente', 11.2, 12.4, 5.9, 7.1, 0.5, op(2, 1));
  ventana('frente', 11.2, 12.4, 2.95, 4.05, 0.5, op(2, 1));
  caja(11.15, 12.45, 5.83, 5.9, 0.42, 0.5, 'liso', MARCO);
  caja(11.15, 12.45, 2.88, 2.95, 0.42, 0.5, 'liso', MARCO);
  caja(12.8, 12.9, 1.35, 7.25, 0.4, 0.5, 'metal', 0xb9b4a6);

  // ---- Garage gates with diagonal slats ----
  const porton = (a0, a1, sentido) => {
    caja(a0, a1, 0, 1.3, -0.06, 0, 'metal', NEGRO);
    caja(a0, a1, 1.24, 1.32, -0.11, 0, 'metal', 0x34353a);
    caja(a0, a0 + 0.08, 0, 1.3, -0.11, 0, 'metal', 0x34353a);
    caja(a1 - 0.08, a1, 0, 1.3, -0.11, 0, 'metal', 0x34353a);
    const n = Math.floor((a1 - a0 - 1.3) / 0.2);
    for (let i = 0; i <= n; i++) {
      const b = a0 + 0.08 + i * 0.2;
      const p = sentido > 0 ? b : b + 1.1, q = sentido > 0 ? b + 1.1 : b;
      cuad([p, 0.06, -0.075], [p + 0.06, 0.06, -0.075], [q + 0.06, 1.24, -0.075], [q, 1.24, -0.075], 'metal', 0x4b4c51);
    }
  };
  porton(6.6, 9.7, 1);
  porton(9.8, 12.9, -1);

  // ---- Building name, address, emblem and lamp ----
  aviso('frente', 6.35, 9.35, 1.88, 2.18, -0.02, 'EDIFICIO VERACRUZ', { fondo: CREMA, tinta: 0x34332f });
  aviso('frente', 6.95, 8.75, 1.5, 1.74, -0.02, 'AVDA. 9 Nº 117.A.05', { fondo: CREMA, tinta: 0x34332f });
  cuad([7.95, 3.2, -0.03], [8.1, 3.2, -0.03], [8.16, 2.95, -0.03], [8.1, 2.88, -0.03], 'liso', NEGRO);
  cuad([8.1, 2.88, -0.03], [8.16, 3.0, -0.03], [8.36, 3.2, -0.03], [8.3, 3.05, -0.03], 'liso', NEGRO);
  caja(6.12, 6.3, 1.98, 2.18, -0.26, 0, 'metal', NEGRO);

  // brown downpipe at the left corner
  caja(0.1, 0.2, 0, 4.0, -0.1, 0, 'metal', 0x8d6250);
  cuad([0.1, 4.0, -0.05], [0.2, 4.0, -0.05], [0.2, YB, -0.6], [0.1, YB, -0.6], 'metal', 0x8d6250);
  caja(0.1, 0.2, 3.92, 4.02, -0.1, 0, 'metal', 0x8d6250);

  // base course
  caja(0.04, 6.55, 0, 0.22, -0.04, 0, 'concreto', 0xb5ad9b);

  // ---- Back facade (inferred) ----
  rejilla(0.8, 12.2, 2.4, 4.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, op(2, 1));
  }, { margenX: 0.4, margenY: 0 });
  rejilla(0.8, 12.2, 5.4, 6.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, op(2, 1));
  }, { margenX: 0.4, margenY: 0 });
  pano('fondo', 5.9, 6.9, 0, 2.1, ZB + 0.02, 'metal', 0x4a3b33);
  caja(0.04, W, YE - 0.2, YE, ZB, ZB + 0.12, 'liso', ROSA2);
}
