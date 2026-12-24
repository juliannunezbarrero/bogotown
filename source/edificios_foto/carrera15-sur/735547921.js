export const medidas = { ancho: 12.1, fondo: 27.0, alto: 19.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8593c, BLA = 0xe6e3da, CON = 0xc9c4b8, GRI = 0xb4b3ac, OSC = 0x1d1e20;
  const VID = 0x52605f, VIDV = 0x66807a, MAR = 0xdedfdc;
  const X0 = 0.1, X1 = 11.95, ZF = 10.5;

  // ---------- MASSING (H-shaped plan with two side light wells) ----------
  caja(X0, X1, 0, 2.9, 0.6, ZF, 'concreto', CON);
  caja(X0, X1, 2.9, 6.2, 0.5, ZF, 'concreto', CON);
  caja(X0, X1, 6.2, 14.95, 0.3, ZF, 'concreto', CON);
  caja(4.3, 8.0, 0, 14.95, ZF, 16.05, 'concreto', CON);
  caja(X0, 11.9, 0, 14.95, 16.05, 26.9, 'concreto', CON);

  // ---------- UPPER FLOORS, LEFT BRICK BAY ----------
  caja(X0, 4.4, 6.2, 14.95, 0, 0.3, 'ladrillo', LAD);
  const izqV = [[7.2, 8.75], [10.1, 11.6], [13.1, 14.5]];
  izqV.forEach(([a, b], i) => {
    caja(X0, 0.42, a - 0.05, b + 0.05, -0.06, 0, 'liso', BLA);
    ventana('frente', 0.42, 1.2, a, b, 0, {vidrio: VID, marco: MAR, nx: 2, saliente: 0.08});
    ventana('frente', 1.2, 2.85, a, b, 0, {vidrio: i === 1 ? VIDV : VID, marco: MAR, saliente: 0.05});
    caja(X0, 2.95, a - 0.1, a, -0.12, 0, 'liso', BLA);
  });

  // ---------- SLAB EDGES ----------
  [8.95, 11.8].forEach(y => {
    caja(X0, 4.4, y, y + 0.16, -0.2, 0, 'liso', BLA);
    caja(4.4, X1, y, y + 0.16, -0.4, 0.3, 'liso', BLA);
  });

  // ---------- UPPER FLOORS, RIGHT GLAZED BAY ----------
  const derV = [[7.0, 8.85], [10.2, 11.75], [13.3, 14.65]];
  derV.forEach(([a, b], i) => {
    const v = i === 1 ? VIDV : VID;
    ventana('frente', 4.45, 5.6, a, b, 0.3, {vidrio: v, marco: MAR});
    ventana('frente', 5.6, 6.9, a, b, 0.3, {vidrio: v, marco: BLA, nx: 3, grosor: 0.1, saliente: 0.1});
    ventana('frente', 6.9, 10.8, a, b, 0.3, {vidrio: v, marco: MAR, nx: 2});
    ventana('frente', 10.8, 11.7, a, b, 0.3, {vidrio: v, marco: BLA, nx: 2, grosor: 0.09, saliente: 0.1});
  });
  // white column at the right end
  caja(11.75, X1, 6.2, 14.75, -0.35, 0.3, 'liso', BLA);
  // projecting white concrete bands
  [[9.3, 10.2], [12.4, 13.3]].forEach(([a, b]) => {
    caja(3.8, X1, a, b, -0.8, -0.65, 'concreto', BLA);
    caja(3.8, X1, a, a + 0.15, -0.65, 0.3, 'concreto', 0xd2cec4);
    caja(3.8, 3.95, a + 0.15, b, -0.65, 0, 'concreto', BLA);
    caja(11.8, X1, a + 0.15, b, -0.65, 0.3, 'concreto', BLA);
    caja(3.76, X1, b, b + 0.05, -0.84, -0.6, 'liso', 0xbdb9af);
  });
  // letting banners
  aviso('frente', 7.0, 9.45, 14.0, 14.55, 0.2, 'SE ARRIENDA OFICINAS', {fondo: 0xe9e6df, tinta: 0x4a3a38});
  caja(7.0, 9.45, 14.0, 14.55, 0.21, 0.3, 'liso', 0xe9e6df);
  caja(8.3, 9.4, 8.0, 8.75, 0.21, 0.3, 'liso', 0xeeeae4);
  aviso('frente', 8.3, 9.4, 8.0, 8.75, 0.2, 'SE ARRIENDA INF', {fondo: 0xeeeae4, tinta: 0xc02a26});

  // ---------- TOP BRICK PARAPET ----------
  caja(X0, X1, 14.75, 14.95, -0.55, 0, 'liso', BLA);
  caja(4.4, X1, 14.75, 14.95, 0, 0.3, 'liso', BLA);
  caja(X0, X1, 14.95, 16.2, -0.45, -0.25, 'ladrillo', LAD);
  caja(X0, 0.28, 14.95, 16.2, -0.25, 2.2, 'ladrillo', LAD);
  caja(11.77, X1, 14.95, 16.2, -0.25, 2.2, 'ladrillo', LAD);
  caja(X0, X1, 16.2, 16.28, -0.5, -0.2, 'concreto', 0xa9a49a);

  // ---------- SET-BACK PENTHOUSE ----------
  caja(0.3, 11.7, 14.95, 17.95, 1.4, 2.2, 'liso', BLA);
  caja(X0, 11.8, 14.95, 18.95, 2.2, ZF, 'liso', GRI);
  caja(X0, 11.9, 18.95, 19.1, 2.0, ZF, 'concreto', 0x8f908c);
  techo(0.2, 11.8, 2.1, ZF - 0.1, 19.12, 'concreto', 0x85857f);
  rejilla(0.4, 11.6, 15.1, 17.1, 5, 1, (a, b, c, d) => {
    ventana('frente', a, b, c + 0.8, d, 1.4, {vidrio: VID, marco: BLA, nx: 3, grosor: 0.09});
  }, {margenX: 0.15, margenY: 0});
  [[0.4, 2.9], [3.1, 5.6], [6.2, 11.5]].forEach(([a, b]) => {
    ventana('frente', a, b, 17.25, 17.8, 1.4, {vidrio: 0x7c8788, marco: 0xf0eee8, nx: Math.round((b - a) / 0.32), ny: 2, grosor: 0.07, saliente: 0.1});
  });
  // chimney and antennas
  caja(6.3, 6.9, 19.1, 19.75, 3.0, 3.6, 'concreto', 0xa7a59e);
  caja(6.25, 6.95, 19.75, 19.83, 2.95, 3.65, 'concreto', 0x8b8983);
  caja(7.3, 7.34, 19.1, 19.88, 3.2, 3.24, 'metal', 0x55585a);
  caja(7.7, 7.74, 19.1, 19.7, 3.2, 3.24, 'metal', 0x55585a);

  // ---------- RAISED SHOP LEVEL: slab / balcony ----------
  caja(X0, 5.5, 2.65, 2.95, -1.1, 0.6, 'concreto', 0xaaa69c);
  caja(5.5, X1, 2.75, 3.05, -0.9, 0.6, 'liso', BLA);
  // soffit under the first upper floor
  caja(X0, X1, 6.05, 6.2, 0, 0.5, 'liso', 0xd8d4ca);

  // left shops
  caja(X0, 0.75, 2.95, 6.05, 0.1, 0.5, 'liso', 0xe4e2dc);
  aviso('frente', 0.18, 0.68, 3.6, 5.2, 0.08, 'MENU', {fondo: 0xf2f2ee, tinta: 0x3a6a86});
  ventana('frente', 0.8, 2.5, 2.98, 5.5, 0.5, {vidrio: 0x30353a, marco: 0x34302c, nx: 2, ny: 2});
  ventana('frente', 2.5, 4.1, 2.98, 5.5, 0.5, {vidrio: 0x3a3430, marco: 0x34302c, nx: 2});
  caja(0.8, 4.0, 5.5, 6.05, 0.3, 0.5, 'liso', 0x26231f);
  aviso('frente', 1.3, 2.8, 5.6, 5.95, 0.28, 'CERRAJERIA', {fondo: 0x14502f, tinta: 0xf4f0d8});
  aviso('frente', 2.9, 3.9, 5.6, 5.95, 0.28, 'LA DOÑA', {fondo: 0x7a2420, tinta: 0xf2e2b0});
  // window under FELLAS
  ventana('frente', 4.15, 5.6, 2.98, 5.5, 0.5, {vidrio: 0x2b3036, marco: 0x2a2a30, nx: 2});
  caja(5.6, 5.95, 3.05, 6.05, 0.1, 0.5, 'liso', 0x4b4a86);

  // right shops
  ventana('frente', 6.0, 7.5, 3.06, 5.5, 0.5, {vidrio: 0x59656a, marco: 0xf0efeb, nx: 3, grosor: 0.1});
  caja(7.5, 7.95, 3.05, 6.05, 0.25, 0.5, 'liso', 0xdad7cf);
  caja(7.95, 9.05, 3.2, 5.5, 0.3, 0.5, 'liso', 0xc9bfb6);
  aviso('frente', 7.97, 9.03, 3.22, 5.48, 0.28, 'PELUQUERIA SPA', {fondo: 0xb9aca3, tinta: 0x3a2c2a});
  ventana('frente', 9.05, 11.7, 3.06, 5.5, 0.5, {vidrio: 0x2d3338, marco: 0xe2e2de, nx: 3});
  aviso('frente', 9.3, 10.0, 4.6, 5.0, 0.4, 'Horario', {fondo: 0x2a2c30, tinta: 0xe9c04a});
  caja(9.3, 10.0, 4.6, 5.0, 0.41, 0.5, 'liso', 0x2a2c30);
  caja(11.7, X1, 3.05, 6.05, -0.1, 0.5, 'liso', 0xd6d2c8);

  // ---------- SIGNS ----------
  caja(3.7, X1, 6.22, 6.95, -0.85, 0, 'liso', 0xeceef0);
  caja(4.4, X1, 6.22, 6.95, 0, 0.3, 'liso', 0xd9dadb);
  aviso('frente', 3.75, 7.1, 6.42, 6.93, -0.87, 'YameviTravel', {fondo: 0xf3f4f6, tinta: 0xd23a4a});
  aviso('frente', 7.1, 11.9, 6.42, 6.93, -0.87, '90-36  Agencia de Viajes / Travel Agency', {fondo: 0xe6eaf0, tinta: 0x3a4a78});
  aviso('frente', 3.75, 11.9, 6.23, 6.42, -0.87, 'Vuelos - Hoteles - Traslados - Cruceros - Tours - Paquetes Vacacionales', {fondo: 0x2b2f86, tinta: 0xffffff});
  // bird spikes on top of the sign
  for (let x = 3.9; x < 11.8; x += 0.3) caja(x, x + 0.02, 6.95, 7.1, -0.6, -0.58, 'metal', 0x777a7c);
  caja(4.0, 6.15, 5.5, 6.22, -0.6, 0.1, 'liso', 0x14152a);
  aviso('frente', 4.02, 6.13, 5.52, 6.2, -0.62, 'FELLAS', {fondo: 0x14152a, tinta: 0xf4f4ff});
  caja(8.55, 11.9, 5.5, 6.22, -0.6, 0.1, 'liso', 0x15161f);
  aviso('frente', 8.57, 9.25, 5.52, 6.2, -0.62, 'A', {fondo: 0x23243a, tinta: 0xffffff});
  aviso('frente', 9.25, 11.88, 5.74, 6.2, -0.62, 'San Antonio', {fondo: 0x15161f, tinta: 0xf5f5f5});
  aviso('frente', 9.25, 11.88, 5.52, 5.74, -0.62, 'PELUQUERIA & SPA', {fondo: 0x15161f, tinta: 0xa9a9b4});

  // ---------- RAILINGS ----------
  baranda('frente', X0 + 0.05, 5.45, 2.95, -1.02, {alto: 0.85, color: 0x8f9294, cada: 0.6});
  caja(2.7, 4.7, 2.95, 3.6, -1.1, -1.04, 'liso', 0x8a5a34);
  caja(3.2, 4.1, 2.95, 4.0, -1.16, -1.1, 'liso', 0x2a1d17);
  aviso('frente', 3.22, 4.08, 3.0, 3.98, -1.18, 'La Doña', {fondo: 0x3a241b, tinta: 0xf3e6cf});
  baranda('frente', 5.55, 8.1, 3.05, -0.82, {alto: 1.1, color: 0xf2f1ec, cada: 0.14});
  baranda('izq', -0.82, 0.45, 3.05, 5.57, {alto: 1.1, color: 0xf2f1ec, cada: 0.14});
  baranda('frente', 8.1, 11.9, 3.05, -0.82, {alto: 0.35, color: 0xd8d8d4, cada: 0.6});

  // ---------- STREET LEVEL ----------
  // left semi-basement: dark front behind a black fence
  pano('frente', 0.3, 5.4, 0, 2.65, 0.57, 'liso', OSC);
  ventana('frente', 0.5, 2.6, 0.5, 2.3, 0.56, {vidrio: 0x23282b, marco: 0x3b3b3b, nx: 3});
  ventana('frente', 2.9, 4.9, 0.05, 2.3, 0.56, {vidrio: 0x23282b, marco: 0x3b3b3b, nx: 2});
  caja(X0, 0.3, 0, 2.65, -1.0, 0.6, 'concreto', 0x9d998f);
  caja(5.25, 5.5, 0, 2.65, -1.0, 0.6, 'liso', 0x2a2b2d);
  for (let x = 0.42; x < 5.2; x += 0.2) caja(x, x + 0.05, 0, 1.75, -0.95, -0.91, 'metal', 0x222325);
  caja(0.3, 5.25, 1.75, 1.83, -0.97, -0.89, 'metal', 0x222325);
  caja(0.3, 5.25, 0, 0.35, -0.94, -0.9, 'metal', 0x28292b);

  // right: white wall, pedestrian grille door, slatted garage door
  caja(5.5, 6.3, 0, 2.75, 0.2, 0.6, 'liso', 0xe2dfd7);
  pano('frente', 6.3, 7.3, 0, 2.35, 0.57, 'liso', 0x2c2c2c);
  for (let i = 0; i <= 6; i++) caja(6.32 + i * 0.15, 6.36 + i * 0.15, 0, 2.35, 0.44, 0.6, 'metal', 0xe8e6df);
  for (let i = 0; i <= 8; i++) caja(6.32, 7.26, 0.04 + i * 0.28, 0.07 + i * 0.28, 0.46, 0.6, 'metal', 0xe8e6df);
  caja(6.3, 8.1, 2.35, 2.75, 0.2, 0.6, 'liso', 0xe2dfd7);
  aviso('frente', 6.45, 7.35, 2.42, 2.7, 0.18, '90-36', {fondo: 0xe2dfd7, tinta: 0x2a2a2a});
  caja(7.3, 8.1, 0, 2.35, 0.2, 0.6, 'liso', 0xd9d5cb);
  pano('frente', 8.1, 11.7, 0, 2.4, 0.57, 'liso', 0x35322d);
  for (let x = 8.14; x < 11.65; x += 0.145) caja(x, x + 0.085, 0.05, 2.35, 0.46, 0.6, 'metal', 0xc9c0ab);
  [0.05, 1.15, 2.27].forEach(y => caja(8.1, 11.7, y, y + 0.08, 0.42, 0.6, 'metal', 0xb9b09b));
  caja(8.1, 11.7, 2.4, 2.75, 0.2, 0.6, 'liso', 0xd2cec3);
  caja(11.7, X1, 0, 2.75, 0.1, 0.6, 'liso', 0xd2cec3);
  caja(9.0, 10.7, 2.76, 3.04, -0.95, -0.9, 'liso', 0xf08a24);
  aviso('frente', 9.0, 10.7, 2.76, 3.04, -0.97, 'PARQUEADERO', {fondo: 0xf08a24, tinta: 0x7a1c10});
  // low brick wall beside the garage ramp
  caja(11.65, X1, 0, 1.05, -1.2, 0.1, 'ladrillo', 0x96604a);
  caja(11.62, X1, 1.05, 1.13, -1.23, 0.1, 'concreto', 0xb0aca2);

  // ---------- LIGHT WELLS ----------
  const pisos = [3.9, 7.2, 10.1, 13.0];
  pisos.forEach(y => {
    ventana('fondo', 1.0, 3.4, y, y + 1.4, ZF, {vidrio: VID, marco: MAR, nx: 3});
    ventana('fondo', 8.8, 11.2, y, y + 1.4, ZF, {vidrio: VID, marco: MAR, nx: 3});
    ventana('frente', 1.0, 3.4, y, y + 1.4, 16.05, {vidrio: VID, marco: MAR, nx: 3});
    ventana('frente', 8.8, 11.2, y, y + 1.4, 16.05, {vidrio: VID, marco: MAR, nx: 3});
    ventana('izq', 12.0, 14.5, y, y + 1.4, 4.3, {vidrio: VID, marco: MAR, nx: 2});
    ventana('der', 12.0, 14.5, y, y + 1.4, 8.0, {vidrio: VID, marco: MAR, nx: 2});
  });

  // ---------- BACK FACADE ----------
  [6.1, 8.95, 11.8].forEach(y => caja(X0, 11.9, y, y + 0.16, 26.9, 26.98, 'liso', BLA));
  pisos.forEach(y => {
    [[0.7, 3.5], [4.4, 7.6], [8.5, 11.3]].forEach(([a, b]) => {
      ventana('fondo', a, b, y, y + 1.5, 26.9, {vidrio: VID, marco: MAR, nx: 3});
    });
  });
  ventana('fondo', 1.0, 3.2, 0.9, 2.3, 26.9, {vidrio: VID, marco: MAR, nx: 2});
  pano('fondo', 5.4, 6.6, 0, 2.3, 26.93, 'metal', 0x6d6f70);
  ventana('fondo', 8.8, 11.0, 0.9, 2.3, 26.9, {vidrio: VID, marco: MAR, nx: 2});

  // ---------- PENTHOUSE BACK AND REAR ROOFS ----------
  ventana('fondo', 0.9, 3.7, 16.0, 17.6, ZF, {vidrio: VID, marco: MAR, nx: 3});
  ventana('fondo', 8.3, 11.1, 16.0, 17.6, ZF, {vidrio: VID, marco: MAR, nx: 3});
  pano('fondo', 5.6, 6.6, 14.97, 17.1, ZF + 0.03, 'metal', 0x74777a);
  techo(4.4, 7.9, ZF + 0.05, 16.2, 14.97, 'concreto', 0x8d8b84);
  techo(0.3, 11.7, 16.2, 26.7, 14.97, 'concreto', 0x8d8b84);
  caja(4.3, 4.45, 14.95, 15.75, ZF, 16.05, 'concreto', CON);
  caja(7.85, 8.0, 14.95, 15.75, ZF, 16.05, 'concreto', CON);
  caja(X0, 4.45, 14.95, 15.75, 16.05, 16.2, 'concreto', CON);
  caja(7.85, 11.9, 14.95, 15.75, 16.05, 16.2, 'concreto', CON);
  caja(X0, 0.25, 14.95, 15.75, 16.2, 26.75, 'concreto', CON);
  caja(11.75, 11.9, 14.95, 15.75, 16.2, 26.75, 'concreto', CON);
  caja(X0, 11.9, 14.95, 15.75, 26.75, 26.9, 'ladrillo', LAD);
  // stair head and water tank
  caja(4.8, 7.4, 14.95, 17.2, 17.5, 20.5, 'liso', GRI);
  caja(4.7, 7.5, 17.2, 17.32, 17.4, 20.6, 'concreto', 0x8f908c);
  pano('fondo', 5.6, 6.5, 14.98, 17.0, 20.53, 'metal', 0x6d6f70);
  caja(8.8, 10.4, 14.95, 16.3, 22.0, 23.6, 'concreto', 0xa7a59e);
}
