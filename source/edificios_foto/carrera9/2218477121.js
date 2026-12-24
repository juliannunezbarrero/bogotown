export const medidas = { ancho: 13.3, fondo: 25.8, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e4de, CREMA = 0xd6d1c6, ZOCALO = 0x8d8a84, TEJA = 0xa65f43, TEJA2 = 0x7f4633;
  const ROJO = 0xc23a2b, REJA = 0xf0f0ec, VID = 0x46535c, MARCO = 0xf2f1ec, LADR = 0xa3614a;

  // ---------- volumes ----------
  const WX0 = 0.1, WX1 = 4.7, WZ = 1.6;             // front left wing
  const X0 = 0.1, X1 = 13.1, Z0 = 6.4, Z1 = 16.2;   // main body
  const H = 5.7, RIDGE = 7.5, ZM = (Z0 + Z1) / 2;
  caja(WX0, WX1, 0, H, WZ, Z0 + 0.1, 'liso', BLANCO);
  caja(X0, X1, 0, H, Z0, Z1, 'liso', BLANCO);
  caja(X0, X1, 0, 3.3, Z1, 25.5, 'liso', CREMA);
  caja(X0, 7.2, 3.3, 5.5, Z1, 21.5, 'liso', CREMA);

  // plinths
  caja(WX0, WX1 + 0.05, 0, 0.4, WZ - 0.06, WZ + 0.1, 'concreto', ZOCALO);
  caja(WX1, X1, 0, 0.4, Z0 - 0.06, Z0 + 0.1, 'concreto', ZOCALO);

  // ---------- main gabled tile roof ----------
  const E0 = Z0 - 0.45, E1 = Z1 + 0.4, YE = H - 0.02;
  const RX0 = 0.06, RX1 = 13.14;
  inclinado(RX0, RX1, YE, E0, RIDGE, ZM, 'liso', TEJA);
  inclinado(RX0, RX1, YE, E1, RIDGE, ZM, 'liso', TEJA);
  caja(RX0, RX1, YE - 0.16, YE, E0, Z0 + 0.05, 'liso', TEJA2);
  caja(RX0, RX1, YE - 0.16, YE, Z1 - 0.05, E1, 'liso', TEJA2);
  caja(RX0, RX1, RIDGE - 0.08, RIDGE + 0.1, ZM - 0.14, ZM + 0.14, 'liso', TEJA2);
  for (const x of [X0, X1]) {
    cuad([x, H - 0.02, Z0], [x, H - 0.02, ZM], [x, H - 0.02, Z1], [x, RIDGE - 0.03, ZM], 'liso', BLANCO);
  }
  for (let i = 0; i < 32; i++) {
    const a = 0.25 + i * 0.4;
    inclinado(a, a + 0.09, YE + 0.025, E0, RIDGE + 0.025, ZM, 'liso', TEJA2);
    inclinado(a, a + 0.09, YE + 0.025, E1, RIDGE + 0.025, ZM, 'liso', TEJA2);
  }

  // ---------- wing roof: gable towards the street ----------
  const WE = WZ - 0.4, WM = 2.45, WR = 6.7, ZR = 9.1, L = 0.06, R = 4.86;
  cuad([L, YE, WE], [WM, WR, WE], [WM, WR, ZR], [L, YE, E0 + 0.3], 'liso', TEJA);
  cuad([R, YE, WE], [WM, WR, WE], [WM, WR, ZR], [R, YE, E0 + 0.3], 'liso', TEJA);
  cuad([WX0, H - 0.02, WZ], [WM, H - 0.02, WZ], [WX1, H - 0.02, WZ], [WM, WR - 0.03, WZ], 'liso', BLANCO);
  caja(WM - 0.12, WM + 0.12, WR - 0.08, WR + 0.08, WE, ZR - 0.2, 'liso', TEJA2);
  caja(L, R, YE - 0.14, YE, WE, WZ + 0.05, 'liso', TEJA2);
  caja(WX1 - 0.05, R, YE - 0.14, YE, WE, Z0, 'liso', TEJA2);
  for (let k = 0; k < 11; k++) {
    const z = WE + 0.12 + k * 0.42;
    cuad([L, YE + 0.025, z], [WM, WR + 0.025, z], [WM, WR + 0.025, z + 0.09], [L, YE + 0.025, z + 0.09], 'liso', TEJA2);
    cuad([R, YE + 0.025, z], [WM, WR + 0.025, z], [WM, WR + 0.025, z + 0.09], [R, YE + 0.025, z + 0.09], 'liso', TEJA2);
  }

  // ---------- wing facade ----------
  // white garage door
  caja(0.5, 3.1, 0, 2.6, WZ - 0.05, WZ + 0.05, 'metal', 0xd9dad8);
  for (let i = 1; i < 6; i++) caja(0.5, 3.1, i * 0.43, i * 0.43 + 0.04, WZ - 0.08, WZ, 'metal', 0xa9acab);
  ventana('frente', 3.4, 4.4, 0.95, 2.5, WZ, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
  caja(WX0, WX1 + 0.05, 2.95, 3.12, WZ - 0.12, WZ + 0.05, 'liso', ROJO);
  rejilla(0.45, 4.35, 3.55, 5.0, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, WZ, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.12, y0, WZ - 0.14, WZ + 0.05, 'liso', CREMA);
  }, { margenX: 0.15, margenY: 0 });
  // side of the wing, facing the front yard
  ventana('der', 2.6, 4.6, 0.95, 2.5, WX1, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('der', 2.6, 4.6, 3.55, 5.0, WX1, { vidrio: VID, marco: MARCO, nx: 3 });

  // ---------- recessed main facade ----------
  ventana('frente', 5.1, 7.4, 0.5, 2.6, Z0, { vidrio: VID, marco: MARCO, nx: 3, ny: 2 });
  ventana('frente', 7.8, 9.3, 0.05, 2.6, Z0, { vidrio: 0x39444b, marco: MARCO, nx: 2 });
  ventana('frente', 9.7, 12.7, 0.5, 2.6, Z0, { vidrio: VID, marco: MARCO, nx: 4, ny: 2 });
  caja(7.7, 9.4, 0, 0.12, Z0 - 0.6, Z0, 'concreto', ZOCALO);
  // red sign band; its lettering is not legible in the photos
  caja(WX1, X1, 2.8, 3.55, Z0 - 0.22, Z0 + 0.05, 'liso', ROJO);
  caja(WX1, X1, 3.55, 3.63, Z0 - 0.26, Z0 + 0.05, 'liso', MARCO);
  for (let i = 0; i < 9; i++) {
    const a = 6.7 + i * 0.5;
    pano('frente', a, a + (i % 3 === 1 ? 0.24 : 0.33), 3.0, 3.36, Z0 - 0.235, 'liso', 0xf3ece4);
  }
  rejilla(5.0, 12.9, 3.95, 5.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, Z0, { vidrio: VID, marco: MARCO, nx: 2 });
    caja(a0 - 0.06, a1 + 0.06, y0 - 0.1, y0, Z0 - 0.12, Z0 + 0.05, 'liso', CREMA);
  }, { margenX: 0.2, margenY: 0 });

  // ---------- white street fence, following the stepped lot ----------
  const FZ = 0.3, GZ = 5.45, FA = 1.95;
  caja(0.1, 4.8, 0, 0.4, FZ - 0.08, FZ + 0.08, 'ladrillo', LADR);
  baranda('frente', 0.1, 4.8, 0.4, FZ, { alto: FA, color: REJA, cada: 0.17 });
  for (const x of [0.1, 1.6, 3.15, 4.62]) caja(x, x + 0.18, 0, 2.5, FZ - 0.1, FZ + 0.1, 'liso', REJA);
  caja(4.63, 4.79, 0, 0.4, FZ, WZ + 0.05, 'ladrillo', LADR);
  baranda('der', FZ, WZ, 0.4, 4.71, { alto: FA, color: REJA, cada: 0.17 });
  caja(0.1, 0.25, 0, 2.5, FZ, WZ + 0.05, 'liso', CREMA);

  caja(WX1 - 0.05, X1, 0, 0.4, GZ - 0.08, GZ + 0.08, 'ladrillo', LADR);
  baranda('frente', WX1, X1, 0.4, GZ, { alto: FA, color: REJA, cada: 0.17 });
  for (const x of [6.7, 8.7, 10.8, 12.9]) caja(x, x + 0.18, 0, 2.5, GZ - 0.1, GZ + 0.1, 'liso', REJA);
  caja(12.95, X1, 0, 2.5, GZ, Z0 + 0.05, 'liso', CREMA);

  // ---------- rear volumes, roofs and back facade ----------
  techo(X0, X1, E1, 25.5, 3.32, 'concreto', 0x8f8c86);
  caja(X0, X1, 3.3, 3.65, 25.35, 25.5, 'liso', CREMA);
  caja(X1 - 0.15, X1, 3.3, 3.65, Z1, 25.5, 'liso', CREMA);
  caja(X0, X0 + 0.15, 3.3, 3.65, 21.5, 25.5, 'liso', CREMA);
  caja(X0, 7.3, 5.4, 5.55, Z1 + 0.1, 21.65, 'concreto', 0x99958d);
  ventana('fondo', 1.0, 3.0, 3.95, 5.0, 21.5, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 4.2, 6.2, 3.95, 5.0, 21.5, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 8.2, 10.0, 3.95, 5.0, Z1, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 10.8, 12.4, 3.95, 5.0, Z1, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 1.2, 3.6, 1.0, 2.4, 25.5, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('fondo', 8.4, 10.8, 1.0, 2.4, 25.5, { vidrio: VID, marco: MARCO, nx: 3 });
  caja(5.4, 6.4, 0, 2.2, 25.45, 25.56, 'metal', 0x8b8f90);
  ventana('der', 17.6, 19.6, 3.95, 5.0, 7.2, { vidrio: VID, marco: MARCO, nx: 2 });

  // water tank on the rear flat roof
  caja(9.6, 11.0, 3.3, 4.5, 20.5, 21.9, 'liso', 0x55606a);
}
