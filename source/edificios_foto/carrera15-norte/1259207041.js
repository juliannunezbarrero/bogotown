export const medidas = { ancho: 18.1, fondo: 23.2, alto: 15.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa0694c, BR2 = 0x8f5c43, CR = 0xd0c9ba, NG = 0x1d1d20, VI = 0x66635f, VO = 0x3f4447;
  const GR = 0x8d8a84, ROJO = 0xc4202f, AM = 0xf3c62f;
  const X0 = 0.1, X1 = 18.0, G = 0.9;

  // ---------- MASSING ----------
  caja(X0, 5.8, 0, 4, G, 8.4, 'ladrillo', BR2);
  caja(5.8, 7.4, 0, 4, 2.0, 8.4, 'liso', 0xb9b3a8);
  caja(7.4, X1, 0, 4, G, 8.4, 'ladrillo', BR2);
  caja(X0, X1, 4, 12.6, G, 8.4, 'ladrillo', BR2);
  caja(6.0, 12.6, 0, 12.6, 8.4, 12.6, 'ladrillo', BR2);
  caja(X0, X1, 0, 12.6, 12.6, 23.0, 'ladrillo', BR2);
  techo(X0, X1, 0.9, 8.4, 12.62, 'concreto', GR);
  techo(6.0, 12.6, 8.4, 12.6, 12.62, 'concreto', GR);
  techo(X0, X1, 12.6, 23.0, 12.62, 'concreto', GR);
  // rear parapets
  caja(X0, X1, 12.6, 13.3, 22.8, 23.0, 'ladrillo', BR2);
  caja(X0, X0 + 0.2, 12.6, 13.3, 12.6, 22.8, 'ladrillo', BR2);
  caja(X1 - 0.2, X1, 12.6, 13.3, 12.6, 22.8, 'ladrillo', BR2);
  caja(X0 + 0.2, 6.0, 12.6, 13.3, 12.6, 12.8, 'ladrillo', BR2);
  caja(12.6, X1 - 0.2, 12.6, 13.3, 12.6, 12.8, 'ladrillo', BR2);

  // ---------- FRONT BRICK VOLUMES ----------
  caja(X0, 0.5, 0, 6.5, 0, G, 'ladrillo', BR);
  caja(X0, 1.8, 6.5, 11.4, 0, G, 'ladrillo', BR);
  caja(X0, 6.5, 11.4, 14.7, 0, 8.4, 'ladrillo', BR);
  techo(X0 + 0.05, 6.45, 0.05, 8.35, 14.72, 'concreto', GR);
  caja(3.7, 5.7, 3.9, 10.6, -0.15, G, 'ladrillo', BR);
  caja(6.5, 7.5, 3.9, 15.35, -0.1, 1.6, 'ladrillo', BR);
  caja(11.0, 14.1, 3.9, 12.7, 0, G, 'ladrillo', BR);
  caja(12.9, 13.9, 12.7, 14.5, 0, 4.0, 'ladrillo', BR);
  caja(16.0, X1, 3.9, 8.2, -0.15, G, 'ladrillo', BR);
  caja(17.6, X1, 8.2, 14.4, 0, G, 'ladrillo', BR);
  caja(17.6, X1, 0, 3.9, 0, G, 'ladrillo', BR);
  caja(17.75, X1, 12.6, 14.4, G, 4.0, 'ladrillo', BR);

  // ---------- CONCRETE PLANTERS / BALCONY ----------
  caja(X0, 3.7, 4.0, 5.3, -0.5, G, 'concreto', CR);
  caja(1.75, 6.5, 11.3, 12.55, -0.45, 0.9, 'concreto', CR);
  caja(7.5, 11.05, 11.3, 12.6, -0.4, G, 'concreto', CR);
  caja(13.95, 17.6, 11.3, 12.6, -0.4, G, 'concreto', CR);

  // ---------- WINDOWS WITH NARROW STRIPS ----------
  // tiras: [left, right] fractions of each narrow strip; trans: transom heights in strips
  function vent(a0, a1, y0, y1, p, tiras, trans, enteros){
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VI, marco: NG, grosor: 0.08, saliente: 0.08});
    const w = a1 - a0;
    for (const t of tiras){
      const l = a0 + w * t[0], r = a0 + w * t[1];
      caja(l - 0.035, l + 0.035, y0, y1, p - 0.08, p, 'metal', NG);
      caja(r - 0.035, r + 0.035, y0, y1, p - 0.08, p, 'metal', NG);
      for (const h of trans) caja(l, r, h - 0.035, h + 0.035, p - 0.07, p, 'metal', NG);
    }
    for (const h of enteros) caja(a0, a1, h - 0.07, h + 0.07, p - 0.09, p, 'metal', NG);
  }
  // left bay: low band, tall glass, glass above the hanging brick volume
  vent(0.5, 1.8, 5.3, 6.5, G, [[0.35, 0.65]], [5.9], []);
  vent(1.8, 3.7, 5.3, 11.3, G, [[0.36, 0.56]], [5.9, 7.4, 8.4, 10.0], [6.55, 9.15]);
  ventana('frente', 3.7, 5.7, 10.6, 11.3, G, {vidrio: VI, marco: NG, nx: 3});
  // slim windows beside the hanging volume
  const flacas = [[4.1, 6.4], [6.8, 8.85], [9.2, 11.3]];
  for (const f of flacas) vent(5.7, 6.5, f[0], f[1], G, [[0.45, 0.72]], [(f[0] + f[1]) / 2], []);
  caja(5.7, 6.5, 6.4, 6.8, 0.65, G, 'concreto', CR);
  caja(5.7, 6.5, 8.85, 9.2, 0.65, G, 'concreto', CR);
  // centre bay: double height + single
  const tc = [[0.25, 0.36], [0.62, 0.73]];
  vent(7.5, 11.0, 4.1, 9.0, G, tc, [4.8, 5.7, 7.4, 8.2], [6.55]);
  caja(7.5, 11.0, 9.0, 9.3, 0.6, G, 'concreto', CR);
  vent(7.5, 11.0, 9.3, 11.3, G, tc, [9.9, 10.7], []);
  // right bay: single + double height
  vent(14.1, 16.0, 4.1, 6.45, G, [[0.14, 0.3], [0.78, 0.92]], [4.8, 5.7], []);
  caja(14.1, 16.0, 6.45, 6.85, 0.6, G, 'concreto', CR);
  caja(14.1, 17.6, 3.85, 4.1, 0.3, G, 'concreto', CR);
  vent(14.1, 16.0, 6.85, 11.3, G, [[0.12, 0.27], [0.72, 0.87]], [7.5, 8.3, 9.8, 10.5], [9.1]);
  vent(16.0, 17.6, 8.2, 11.3, G, [[0.42, 0.6]], [9.8, 10.5], [9.1]);

  // wall lamp box and small security camera
  caja(3.95, 4.65, 9.9, 10.55, -0.6, -0.15, 'metal', 0x242426);
  caja(17.5, 17.65, 7.2, 7.32, -0.45, -0.15, 'metal', 0xd8d8d8);

  // ---------- ATTIC ----------
  ventana('frente', 0.5, 2.8, 12.75, 14.0, 0, {vidrio: VI, marco: 0x4a4038, nx: 3});
  ventana('frente', 4.1, 5.9, 12.75, 14.0, 0, {vidrio: VI, marco: 0x4a4038, nx: 2});
  caja(7.5, 11.0, 12.6, 14.25, 0.3, 8.4, 'liso', 0x55504a);
  caja(11.0, 12.9, 12.6, 14.15, 0.75, 8.4, 'liso', 0x55504a);
  ventana('frente', 7.5, 11.0, 12.65, 14.15, 0.3, {vidrio: VI, marco: 0x2c2a29, nx: 4});
  ventana('frente', 11.0, 12.9, 12.7, 14.05, 0.75, {vidrio: VI, marco: 0x2c2a29, nx: 2});
  caja(7.5, 11.05, 14.25, 14.35, 0.15, 8.4, 'metal', 0x3a3734);
  caja(11.05, 12.9, 14.15, 14.25, 0.6, 8.4, 'metal', 0x3a3734);
  techo(7.5, 11.05, 0.2, 8.35, 14.37, 'concreto', GR);
  techo(11.05, 12.9, 0.65, 8.35, 14.27, 'concreto', GR);

  // right: glazed terrace with sloped translucent roof
  caja(13.9, X1, 12.6, 14.6, 4.0, 8.4, 'ladrillo', BR2);
  techo(13.95, X1 - 0.05, 4.05, 8.35, 14.62, 'concreto', GR);
  caja(12.9, 13.9, 12.6, 14.3, 4.0, 8.4, 'ladrillo', BR2);
  pano('frente', 13.9, 17.6, 12.6, 13.35, 0.1, 'vidrio', 0x65635e);
  pano('frente', 13.9, 17.6, 13.35, 14.05, 0.1, 'vidrio', 0xc9bea2);
  inclinado(13.9, 17.75, 14.05, 0.05, 14.55, 4.0, 'liso', 0xd8cfb8);
  for (let i = 0; i <= 5; i++){
    const x = 13.93 + i * 0.725;
    caja(x - 0.03, x + 0.03, 12.6, 14.05, 0.03, 0.12, 'metal', 0x6d665c);
    cuad([x - 0.03, 14.07, 0.04], [x + 0.03, 14.07, 0.04], [x + 0.03, 14.57, 4.0], [x - 0.03, 14.57, 4.0], 'metal', 0x6d665c);
  }
  caja(13.9, 17.6, 13.32, 13.38, 0.04, 0.12, 'metal', 0x6d665c);
  caja(13.9, 17.6, 13.99, 14.07, 0.02, 0.12, 'metal', 0x6d665c);
  caja(13.9, 17.6, 12.6, 12.66, 0.03, 0.12, 'metal', 0x6d665c);

  // brick copings
  caja(X0, 6.5, 14.7, 14.78, 0, 0.3, 'ladrillo', BR2);
  caja(X0, 0.35, 14.7, 14.78, 0.3, 8.4, 'ladrillo', BR2);

  // roof tanks and antenna
  for (const x of [8.3, 11.5]){
    caja(x, x + 1.1, 14.2, 15.1, 4.2, 5.3, 'liso', 0x26282b);
    caja(x + 0.15, x + 0.95, 15.1, 15.25, 4.35, 5.15, 'liso', 0x303236);
  }
  caja(10.2, 10.24, 14.3, 15.38, 3.0, 3.04, 'metal', 0x777777);
  caja(9.8, 10.64, 15.2, 15.23, 3.0, 3.04, 'metal', 0x777777);
  // stair head on the rear roof
  caja(7.5, 10.8, 12.6, 14.6, 13.6, 16.6, 'ladrillo', BR2);
  techo(7.5, 10.8, 13.6, 16.6, 14.62, 'concreto', GR);

  // ---------- GROUND FLOOR, LEFT ----------
  caja(X0, 5.8, 0, 0.3, -0.3, G, 'ladrillo', 0x8a5040);
  caja(0.5, 5.8, 3.05, 4.0, 0.35, G, 'concreto', CR);
  caja(4.5, 4.9, 0.3, 3.95, 0.05, G, 'ladrillo', BR);
  ventana('frente', 0.5, 1.4, 0.3, 3.05, G, {vidrio: VO, marco: 0xb8bab8, ny: 2});
  ventana('frente', 1.4, 3.0, 0.3, 2.55, G, {vidrio: VO, marco: 0xd0d2d0, nx: 2});
  ventana('frente', 1.4, 3.0, 2.55, 3.05, G, {vidrio: VO, marco: 0xb8bab8});
  ventana('frente', 3.0, 4.5, 0.3, 3.05, G, {vidrio: VO, marco: 0xb8bab8});
  ventana('frente', 4.9, 5.8, 0.3, 3.05, G, {vidrio: 0x6d7375, marco: 0xa5a7a5, ny: 2});
  pano('frente', 0.65, 1.25, 0.8, 2.1, 0.82, 'liso', 0x1f6b48);
  aviso('frente', 0.68, 1.22, 1.6, 2.0, 0.8, 'LOCAL', {fondo: 0xe9efe9, tinta: 0x1f6b48});
  aviso('frente', 3.15, 4.35, 1.75, 2.35, 0.82, 'ARRIENDO', {fondo: 0xf4f4f0, tinta: 0x26443a});
  inclinado(1.4, 3.1, 0.0, -1.4, 0.3, -0.3, 'ladrillo', 0xa35a48);
  cuad([1.4, 0, -1.4], [1.4, 0.3, -0.3], [1.4, 0, -0.3], [1.4, 0, -1.4], 'concreto', GR);
  cuad([3.1, 0, -1.4], [3.1, 0.3, -0.3], [3.1, 0, -0.3], [3.1, 0, -1.4], 'concreto', GR);

  // ---------- BUILDING ENTRANCE (recessed, barred) ----------
  caja(5.8, 7.4, 0, 0.3, -0.3, 2.0, 'ladrillo', 0x8a5040);
  caja(5.7, 7.5, 3.0, 4.0, 0.35, 2.0, 'concreto', 0xb5aea2);
  aviso('frente', 5.95, 7.3, 3.2, 3.85, 0.33, 'EDIFICIO ANA CAROLINA', {fondo: 0xa9a297, tinta: 0x35302c});
  ventana('frente', 5.8, 7.4, 0.3, 3.0, 2.0, {vidrio: 0x2a2d30, marco: NG, nx: 2});
  for (let i = 0; i <= 10; i++){
    const x = 5.84 + i * 0.152;
    caja(x - 0.015, x + 0.015, 0.3, 3.0, 0.95, 0.99, 'metal', NG);
  }
  for (const y of [0.4, 1.2, 1.9, 2.4, 2.94]) caja(5.8, 7.4, y - 0.03, y + 0.03, 0.94, 1.0, 'metal', NG);
  caja(7.4, 7.8, 0, 3.0, 0.05, G, 'ladrillo', BR);

  // ---------- SHOP ----------
  caja(7.8, 17.6, 0, 3.05, 0.5, G, 'liso', 0x77716a);
  caja(7.4, X1, 0, 0.2, -0.75, 0.5, 'ladrillo', 0x7f4b3d);
  caja(7.4, X1, 0.2, 0.42, -0.35, 0.5, 'ladrillo', 0x8a5040);
  ventana('frente', 7.8, 10.9, 0.6, 3.0, 0.5, {vidrio: 0x5d6e74, marco: 0xa9acab, nx: 3});
  ventana('frente', 10.95, 12.45, 0.42, 3.0, 0.5, {vidrio: 0x2c3032, marco: 0x55585a, nx: 2});
  caja(12.5, 12.95, 0.42, 3.05, 0.05, 0.5, 'ladrillo', BR);
  ventana('frente', 12.95, 17.0, 0.6, 3.0, 0.5, {vidrio: 0x7f979e, marco: 0xa9acab, nx: 4});
  // rolled grey shutter
  caja(17.0, 17.6, 0.42, 3.0, 0.42, 0.5, 'metal', 0x8b8d8d);
  for (let i = 0; i < 12; i++) caja(17.03, 17.57, 0.55 + i * 0.2, 0.6 + i * 0.2, 0.39, 0.42, 'metal', 0x6c6e6e);
  // orange decal strip and posters
  caja(7.8, 10.9, 1.42, 1.58, 0.42, 0.5, 'liso', 0xd99a45);
  caja(12.95, 17.0, 1.42, 1.58, 0.42, 0.5, 'liso', 0xd99a45);
  pano('frente', 16.25, 16.9, 0.7, 2.3, 0.4, 'liso', 0xe0705f);
  aviso('frente', 16.28, 16.87, 1.8, 2.2, 0.38, '50%', {fondo: 0xd8354a, tinta: 0xffffff});

  // striped fascia
  const S0 = 7.6, S1 = 17.7, Y0 = 3.0, Y1 = 4.0, ZS = -0.25;
  caja(S0, S1, Y0, Y1, ZS, 0.5, 'liso', ROJO);
  for (let i = 0; i < 5; i++){
    const a = 8.15 + i * 0.68;      // left half leans "\"
    cuad([a, Y0, ZS - 0.015], [a + 0.34, Y0, ZS - 0.015], [a - 0.16, Y1, ZS - 0.015], [a - 0.5, Y1, ZS - 0.015], 'liso', AM);
    const b = 17.15 - i * 0.68;     // right half leans "/"
    cuad([b - 0.34, Y0, ZS - 0.015], [b, Y0, ZS - 0.015], [b + 0.5, Y1, ZS - 0.015], [b + 0.16, Y1, ZS - 0.015], 'liso', AM);
  }
  pano('frente', 10.5, 14.8, Y0, Y1, ZS - 0.025, 'liso', AM);
  aviso('frente', 10.55, 13.25, 3.27, 3.97, ZS - 0.035, 'la rebaja', {fondo: AM, tinta: 0xb3123c});
  aviso('frente', 13.25, 14.75, 3.27, 3.97, ZS - 0.035, 'plus', {fondo: AM, tinta: 0x2a2560});
  aviso('frente', 10.7, 14.6, 3.03, 3.25, ZS - 0.035, 'MINIMARKET DROGUERIA', {fondo: AM, tinta: 0x8a1530});

  // ---------- REAR AND COURTYARDS ----------
  const niveles = [[1.0, 2.8], [4.6, 6.2], [7.1, 8.7], [9.7, 11.3]];
  for (const n of niveles){
    for (const x of [1.0, 4.6, 8.0, 11.4, 14.9])
      ventana('fondo', x, x + 2.1, n[0], n[1], 23.0, {vidrio: VI, marco: NG, nx: 3});
    ventana('fondo', 1.6, 4.4, n[0], n[1], 8.4, {vidrio: VI, marco: NG, nx: 3});
    ventana('fondo', 13.9, 16.7, n[0], n[1], 8.4, {vidrio: VI, marco: NG, nx: 3});
    ventana('frente', 1.6, 4.4, n[0], n[1], 12.6, {vidrio: VI, marco: NG, nx: 3});
    ventana('frente', 13.9, 16.7, n[0], n[1], 12.6, {vidrio: VI, marco: NG, nx: 3});
  }
  // slab lines on the rear wall
  for (const y of [3.9, 6.5, 9.1, 11.8]) caja(X0, X1, y, y + 0.2, 23.0, 23.05, 'concreto', CR);
}
