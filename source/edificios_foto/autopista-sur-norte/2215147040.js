export const medidas = { ancho: 33.4, fondo: 31.9, alto: 11.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d6da, SIDING = 0xc3c7cc, GRIS = 0xb4b8bd, JUNTA = 0x9da2a8;
  const BORDE = 0xe6e8ea, CONC = 0xa3a39c, OSCURO = 0x2b2e31, VID = 0x55636b;
  const MARCO = 0xc9cdd0, NARANJA = 0xe8602c, CUB = 0x9a9d9f;

  // horizontal cladding joints on front / side walls
  const juntasF = (x0, x1, y0, y1, p, paso) => {
    for (let y = y0 + paso; y < y1 - 0.1; y += paso)
      caja(x0, x1, y, y + 0.03, p - 0.015, p + 0.05, 'liso', JUNTA);
  };
  const juntasIzq = (z0, z1, y0, y1, p, paso) => {
    for (let y = y0 + paso; y < y1 - 0.1; y += paso)
      caja(p - 0.015, p + 0.05, y, y + 0.03, z0, z1, 'liso', JUNTA);
  };
  const juntasDer = (z0, z1, y0, y1, p, paso) => {
    for (let y = y0 + paso; y < y1 - 0.1; y += paso)
      pano('der', z0, z1, y, y + 0.03, p, 'liso', JUNTA);
  };

  // ---------- MASSING ----------
  // left wing
  caja(1.3, 11.3, 0, 7.9, 2.7, 11.1, 'liso', SIDING);
  caja(3.6, 11.3, 0, 3.7, 2.1, 2.75, 'liso', BLANCO);
  caja(3.6, 11.3, 3.7, 7.9, 2.25, 2.75, 'liso', SIDING);
  // rear volumes
  caja(0.4, 10.2, 0, 7.3, 11.1, 25.7, 'liso', GRIS);
  caja(10.2, 33.4, 0, 7.3, 11.1, 31.9, 'liso', GRIS);
  // entrance bay
  caja(11.3, 15.7, 0, 7.5, 3.7, 11.1, 'liso', BLANCO);
  caja(11.3, 15.7, 3.5, 7.5, 2.35, 3.75, 'liso', SIDING);
  cuad([11.3, 3.5, 2.35], [15.7, 3.5, 2.35], [15.7, 3.5, 3.7], [11.3, 3.5, 3.7], 'liso', 0xa9adb0);
  caja(11.3, 15.7, 0, 0.3, 2.15, 3.75, 'concreto', 0xa9a9a4);
  // central projecting block
  caja(15.7, 26.7, 0, 7.4, 0.5, 11.1, 'liso', BLANCO);
  // garage bay
  caja(26.7, 33.4, 0, 7.4, 5.5, 11.1, 'liso', GRIS);
  caja(26.7, 33.4, 3.4, 7.4, 1.0, 5.55, 'liso', GRIS);
  cuad([26.7, 3.4, 1.0], [33.4, 3.4, 1.0], [33.4, 3.4, 5.5], [26.7, 3.4, 5.5], 'liso', 0x55585a);
  caja(26.7, 27.15, 0, 7.4, 0.95, 5.55, 'liso', BORDE);
  caja(32.85, 33.4, 0, 3.4, 1.0, 5.55, 'liso', BLANCO);

  // ---------- LEFT WING FRONT ----------
  juntasF(1.3, 3.6, 0, 7.9, 2.7, 0.6);
  juntasF(3.6, 11.3, 3.95, 7.9, 2.25, 0.45);
  juntasF(3.6, 11.3, 0, 3.7, 2.1, 1.22);
  caja(3.6, 11.3, 3.66, 3.74, 2.06, 2.3, 'liso', BORDE);
  // sign: orange mark, name, orange corner
  aviso('frente', 5.75, 8.7, 3.85, 4.55, 2.21, 'compensar', { fondo: 0xd9dbdd, tinta: 0xd9552a });
  caja(5.25, 5.7, 3.95, 4.45, 2.19, 2.3, 'liso', NARANJA);
  cuad([10.1, 4.6, 2.2], [11.25, 4.6, 2.2], [11.25, 3.85, 2.2], [11.15, 3.85, 2.2], 'liso', NARANJA);
  // access ramp handrail
  baranda('frente', 5.0, 7.6, 0, 2.05, { alto: 0.95, color: 0xb9bdc0, cada: 0.65 });

  // ---------- ENTRANCE ----------
  ventana('frente', 11.45, 13.35, 0.3, 3.4, 3.7, { vidrio: 0x4b575d, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', 13.45, 15.55, 0.3, 3.4, 3.7, { vidrio: 0x3c474c, marco: MARCO, nx: 2, ny: 1 });
  for (let i = 0; i < 5; i++)
    caja(11.55, 13.25, 0.75 + i * 0.42, 0.93 + i * 0.42, 3.62, 3.72, 'liso', 0xb9c2c4);
  caja(13.45, 15.55, 2.55, 2.63, 3.6, 3.72, 'metal', MARCO);
  caja(14.38, 14.42, 1.1, 1.8, 3.58, 3.72, 'metal', 0xe0e2e3);
  baranda('frente', 12.9, 15.65, 0.3, 2.25, { alto: 0.95, color: 0xc6cacc, cada: 0.45 });
  juntasF(11.3, 15.7, 3.5, 7.5, 2.35, 0.6);

  // ---------- CENTRAL BLOCK FRONT ----------
  juntasF(15.7, 20.1, 0, 7.4, 0.5, 0.61);
  juntasF(23.8, 26.7, 0, 7.4, 0.5, 0.61);
  juntasF(20.1, 23.8, 6.15, 7.4, 0.5, 0.55);
  juntasIzq(0.5, 2.35, 0, 7.4, 15.7, 0.61);
  caja(15.7, 26.7, 0, 0.25, 0.46, 0.55, 'concreto', 0x9c9d9b);
  // upper window with grey apron
  ventana('frente', 20.3, 23.6, 4.55, 6.05, 0.5, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  caja(20.3, 23.6, 4.1, 4.55, 0.46, 0.55, 'liso', 0xa4a9ad);
  // lower stair window
  ventana('frente', 20.1, 23.5, 1.05, 3.5, 0.5, { vidrio: 0x48555b, marco: MARCO, nx: 3, ny: 2 });
  // staircase seen against the glass
  const tira = (xa, ya, xb, yb, h, c) =>
    cuad([xa, ya, 0.445], [xb, yb, 0.445], [xb, yb + h, 0.445], [xa, ya + h, 0.445], 'liso', c);
  tira(20.25, 1.15, 22.2, 2.35, 0.2, 0xd5d8da);
  tira(20.25, 1.85, 22.0, 2.95, 0.05, 0xc3c8ca);
  tira(22.2, 2.35, 23.35, 2.35, 0.16, 0xd5d8da);
  tira(21.0, 3.3, 22.9, 2.5, 0.12, 0xb9bfc2);

  // ---------- GARAGE BAY ----------
  juntasF(27.15, 33.4, 3.4, 7.4, 1.0, 0.4);
  caja(27.15, 32.85, 3.22, 3.45, 0.93, 1.1, 'metal', 0xd2d5d7);
  caja(27.15, 32.85, 2.75, 3.4, 1.5, 1.6, 'vidrio', 0x59646a);
  caja(27.15, 32.85, 2.68, 2.76, 1.46, 1.64, 'metal', 0xa5a9ab);
  pano('frente', 27.15, 32.85, 0, 3.4, 5.47, 'liso', OSCURO);
  caja(28.6, 32.3, 0.75, 2.6, 5.35, 5.52, 'liso', 0x8f8a82);
  caja(30.0, 32.1, 1.95, 2.45, 5.28, 5.4, 'liso', 0x17191b);
  caja(28.9, 30.4, 1.15, 1.5, 5.28, 5.4, 'liso', 0xb8432f);
  caja(30.6, 32.1, 1.15, 1.5, 5.28, 5.4, 'liso', 0xc9c6bf);
  techo(27.15, 32.85, 1.0, 5.47, 0.02, 'concreto', 0x4c4d4d);

  // ---------- PARAPET CAPS ----------
  caja(3.55, 11.35, 7.9, 8.0, 2.2, 2.75, 'metal', BORDE);
  caja(1.3, 3.6, 7.9, 8.0, 2.65, 2.9, 'metal', BORDE);
  caja(1.3, 1.5, 7.9, 8.0, 2.75, 11.1, 'metal', BORDE);
  caja(11.15, 11.35, 7.9, 8.0, 2.75, 11.1, 'metal', BORDE);
  caja(11.3, 15.7, 7.5, 7.6, 2.3, 2.55, 'metal', BORDE);
  caja(15.65, 26.75, 7.4, 7.55, 0.42, 0.75, 'metal', BORDE);
  caja(15.65, 15.9, 7.4, 7.55, 0.75, 11.1, 'metal', BORDE);
  caja(26.75, 33.4, 7.4, 7.55, 0.92, 1.25, 'metal', BORDE);
  caja(33.15, 33.4, 7.3, 7.55, 1.25, 31.9, 'metal', BORDE);
  caja(10.2, 33.15, 7.3, 7.5, 31.65, 31.9, 'metal', BORDE);
  caja(0.4, 10.2, 7.3, 7.5, 25.45, 25.7, 'metal', BORDE);
  caja(0.4, 0.65, 7.3, 7.5, 11.1, 25.45, 'metal', BORDE);
  caja(10.2, 10.45, 7.3, 7.5, 25.7, 31.65, 'metal', BORDE);

  // ---------- ROOFS ----------
  techo(1.5, 11.15, 2.75, 11.1, 7.92, 'metal', CUB);
  techo(11.35, 15.65, 2.55, 11.1, 7.52, 'metal', CUB);
  techo(15.9, 33.15, 1.25, 11.1, 7.42, 'metal', CUB);
  techo(0.65, 10.45, 11.1, 25.45, 7.32, 'metal', CUB);
  techo(10.45, 33.15, 11.1, 31.65, 7.32, 'metal', CUB);
  for (let i = 0; i < 15; i++)
    caja(11.5 + i * 1.5, 11.56 + i * 1.5, 7.3, 7.38, 11.2, 31.6, 'metal', 0x858a8d);
  for (let i = 0; i < 6; i++)
    caja(1.6 + i * 1.5, 1.66 + i * 1.5, 7.3, 7.38, 11.2, 25.4, 'metal', 0x858a8d);
  for (let i = 0; i < 3; i++)
    caja(13.5 + i * 6, 16 + i * 6, 7.3, 7.6, 15, 22, 'vidrio', 0x93a5ab);
  caja(28.5, 30.3, 7.4, 8.3, 7.5, 9.0, 'metal', 0xa8acae);
  caja(5.0, 6.6, 7.3, 8.2, 18, 19.4, 'metal', 0xa8acae);

  // ---------- ROOFTOP CONCRETE TOWER ----------
  caja(16.7, 20.3, 7.4, 8.5, 2.5, 7.0, 'liso', 0xbfc1bf);
  caja(16.62, 20.38, 8.5, 10.6, 2.42, 7.08, 'concreto', CONC);
  caja(16.55, 20.45, 10.6, 10.72, 2.35, 7.15, 'metal', 0x4e5051);
  caja(18.45, 18.5, 8.5, 10.6, 2.39, 2.5, 'liso', 0x7f807b);
  caja(16.62, 20.38, 8.46, 8.54, 2.38, 2.5, 'liso', 0x7f807b);
  caja(18.0, 18.25, 10.7, 11.6, 3.6, 3.85, 'metal', 0xb09a62);
  caja(18.5, 18.65, 10.7, 11.25, 3.6, 3.75, 'metal', 0xb09a62);
  // service landing, door and railing beside it
  caja(20.3, 22.0, 7.4, 8.5, 3.6, 6.4, 'liso', 0xb3b6b6);
  pano('der', 4.4, 5.3, 8.5, 10.4, 20.4, 'metal', 0x6d7274);
  baranda('frente', 20.4, 22.0, 8.5, 3.65, { alto: 0.95, color: 0x8f9496, cada: 0.3 });
  baranda('der', 3.65, 6.35, 8.5, 21.95, { alto: 0.95, color: 0x8f9496, cada: 0.3 });

  // ---------- SIDES ----------
  juntasIzq(2.7, 11.1, 0, 7.9, 1.3, 0.6);
  juntasIzq(11.1, 25.7, 0, 7.3, 0.4, 1.2);
  juntasDer(5.5, 31.9, 0, 7.3, 33.395, 1.2);

  // ---------- BACK (inferred) ----------
  rejilla(12, 32, 4.4, 6.0, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.9, a1 - 0.9, y0, y1, 31.84, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  }, { margenX: 0, margenY: 0 });
  rejilla(1.2, 9.6, 4.4, 6.0, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 1.0, a1 - 1.0, y0, y1, 25.7, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  }, { margenX: 0, margenY: 0 });
  pano('fondo', 14, 15.1, 0, 2.2, 31.9, 'metal', 0x767b7e);
}
