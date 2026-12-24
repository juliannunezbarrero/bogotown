export const medidas = { ancho: 31.8, fondo: 13.5, alto: 10 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e2, BLANCO2 = 0xd6d8d8, NEGRO = 0x2a2a2d, CORNISA = 0x3b3e43;
  const ROJO = 0xb5474b, ROJO2 = 0x9c383d, MADERA = 0x4a3b35, MADERA2 = 0x382c28;
  const ORO = 0xe0a63a, VID = 0x39434a, TECHO = 0x9a9c9b;

  // ---------- LEFT VOLUME: white, two storeys ----------
  caja(0.1, 11.5, 0, 3.3, 3.2, 12.1, 'liso', BLANCO2);        // recessed ground floor
  caja(0.1, 11.6, 3.2, 7.3, 1.5, 8, 'liso', BLANCO);          // upper floor and parapet
  caja(0.1, 11.5, 3.2, 7.9, 8, 12.1, 'liso', BLANCO2);        // rear body
  caja(7.6, 11.5, 0, 7.9, 12.1, 13.4, 'liso', BLANCO2);
  caja(0.1, 9.0, 7.2, 8.0, 3.2, 8.1, 'liso', BLANCO2);        // set-back upper tier
  techo(0.15, 8.95, 3.25, 8.0, 8.02, 'concreto', TECHO);
  techo(0.15, 11.45, 8.1, 12.05, 8.03 - 0.1, 'concreto', TECHO);
  techo(7.65, 11.45, 12.05, 13.35, 7.93, 'concreto', TECHO);
  techo(9.05, 11.5, 1.7, 7.95, 7.32, 'concreto', TECHO);
  // parapet copings and panel joints
  caja(0.1, 11.6, 7.27, 7.36, 1.44, 1.64, 'metal', 0xc4c6c6);
  caja(0.1, 9.0, 7.96, 8.06, 3.14, 3.3, 'metal', 0xc4c6c6);
  for (let i = 1; i < 6; i++) pano('frente', i * 1.25, i * 1.25 + 0.025, 6.22, 7.27, 1.49, 'liso', 0xbfc1c1);
  for (let i = 1; i < 7; i++) pano('frente', i * 1.25, i * 1.25 + 0.025, 7.36, 7.96, 3.19, 'liso', 0xbabcbc);
  // dark cornice above the windows
  caja(0.1, 11.6, 5.92, 6.2, 1.22, 1.52, 'liso', CORNISA);

  // upper windows with diamond security grilles
  const reja = (a0, a1, y0, y1, z) => {
    const h = y1 - y0, w = 0.012, paso = 0.34;
    for (let s = a0 - h + paso; s < a1; s += paso) {
      const t0 = Math.max(0, a0 - s), t1 = Math.min(h, a1 - s);
      if (t1 - t0 < 0.08) continue;
      cuad([s + t0 - w, y0 + t0, z], [s + t0 + w, y0 + t0, z], [s + t1 + w, y0 + t1, z], [s + t1 - w, y0 + t1, z], 'metal', 0x17171a);
      cuad([s + t0 - w, y1 - t0, z], [s + t0 + w, y1 - t0, z], [s + t1 + w, y1 - t1, z], [s + t1 - w, y1 - t1, z], 'metal', 0x17171a);
    }
  };
  const vent = [[0.2, 1.15, 1], [2.1, 6.5, 4], [8.1, 10.85, 3]];
  for (const [a, b, n] of vent) {
    ventana('frente', a, b, 4.5, 5.9, 1.5, { vidrio: VID, marco: NEGRO, grosor: 0.08, nx: n, ny: 1 });
    reja(a + 0.08, b - 0.08, 4.58, 5.82, 1.445);
  }

  // recessed ground floor: pillars, side walls, black roller shutters
  caja(0.1, 0.4, 0, 3.3, 1.5, 3.25, 'liso', BLANCO);
  caja(11.0, 11.6, 0, 3.3, 1.5, 3.25, 'liso', BLANCO);
  caja(5.3, 5.65, 0, 3.3, 1.5, 1.85, 'liso', BLANCO);
  caja(5.3, 5.65, 0, 3.3, 3.05, 3.25, 'liso', BLANCO2);
  caja(0.1, 11.6, 0, 0.08, 1.5, 3.25, 'ladrillo', 0x8a5648);
  for (const [a, b] of [[0.4, 5.3], [5.65, 11.0]]) {
    pano('frente', a, b, 0.08, 3.2, 3.17, 'metal', 0x2c2a2c);
    for (let y = 0.3; y < 3.1; y += 0.22) pano('frente', a, b, y, y + 0.03, 3.155, 'metal', 0x18181a);
    caja(a, b, 2.85, 3.2, 2.95, 3.18, 'metal', 0x232225);
  }

  // ---------- Red awnings ----------
  const toldo = (x0, x1, yt, zt, yb, zb, vuelo) => {
    cuad([x0, yt, zt], [x1, yt, zt], [x1, yb, zb], [x0, yb, zb], 'liso', ROJO);
    cuad([x0, yb, zb], [x1, yb, zb], [x1, yb - vuelo, zb], [x0, yb - vuelo, zb], 'liso', ROJO2);
    for (const x of [x0, x1])
      cuad([x, yt, zt], [x, yb, zb], [x, yb - vuelo, zb], [x, yt - 0.45, zt], 'liso', ROJO2);
    const n = Math.round((x1 - x0) / 1.45);
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      cuad([x, yt + 0.012, zt], [x + 0.035, yt + 0.012, zt], [x + 0.035, yb + 0.012, zb], [x, yb + 0.012, zb], 'liso', ROJO2);
    }
    caja(x0, x1, yt - 0.05, yt + 0.05, zt - 0.06, zt + 0.02, 'metal', 0x6d3033);
  };
  toldo(0.1, 11.6, 3.55, 1.5, 2.45, -0.2, 0.22);
  toldo(11.62, 31.7, 3.42, 0, 2.55, -1.42, 0.22);

  // ---------- Banners and pylon sign ----------
  caja(7.6, 10.75, 6.22, 7.36, 1.42, 1.52, 'liso', 0xe9e6df);
  aviso('frente', 7.65, 10.7, 6.99, 7.2, 1.405, 'POR SU SEGURIDAD', { fondo: 0xc23b3e, tinta: 0xffffff });
  aviso('frente', 7.65, 10.7, 6.64, 6.99, 1.405, 'NO NOS HACEMOS RESPONSABLES', { fondo: 0xe9e6df, tinta: 0x55555a });
  aviso('frente', 7.65, 10.7, 6.38, 6.64, 1.405, 'TOME MEDIDAS PREVENTIVAS', { fondo: 0xe9e6df, tinta: 0xc2343a });
  for (const y of [6.23, 7.21]) {
    pano('frente', 7.6, 10.75, y, y + 0.14, 1.41, 'liso', 0xe3c62f);
    for (let i = 0; i < 15; i++) {
      const x = 7.62 + i * 0.205;
      cuad([x, y, 1.4], [x + 0.1, y, 1.4], [x + 0.2, y + 0.14, 1.4], [x + 0.1, y + 0.14, 1.4], 'liso', 0x222222);
    }
  }
  // double-sided sign, perpendicular to the street
  caja(11.15, 11.45, 7.2, 10.0, 1.65, 4.4, 'metal', 0x3a3e43);
  for (const [c, p] of [['izq', 11.13], ['der', 11.47]]) {
    aviso(c, 1.75, 4.3, 9.4, 9.9, p, 'La', { fondo: 0x34373b, tinta: ORO });
    aviso(c, 1.75, 4.3, 8.45, 9.4, p, 'Munich', { fondo: 0x34373b, tinta: ORO });
    aviso(c, 1.75, 4.3, 7.45, 8.3, p, '1974', { fondo: 0x26282b, tinta: 0xf0f0f0 });
    pano(c, 1.75, 4.3, 8.34, 8.4, p, 'metal', 0xb99a5a);
  }
  // slogan banner on the right flank
  caja(11.58, 11.64, 5.85, 7.15, 2.0, 7.4, 'liso', 0xded9cc);
  aviso('der', 3.5, 7.3, 5.95, 7.05, 11.655, 'Sabor que se nota, calidad que se disfruta', { fondo: 0xded9cc, tinta: 0x5c6650 });
  pano('der', 2.05, 3.45, 5.95, 7.05, 11.655, 'liso', 0x9b6a4c);
  // floodlight arm at the corner
  caja(11.3, 11.36, 7.3, 7.6, 1.55, 1.61, 'metal', 0x55585b);
  caja(11.3, 12.1, 7.55, 7.6, 1.55, 1.61, 'metal', 0x55585b);
  caja(12.0, 12.4, 7.5, 7.62, 1.48, 1.68, 'metal', 0x3a3c3f);
  // roof items: black water tank and floodlight
  caja(0.35, 1.25, 7.3, 7.75, 2.1, 3.0, 'liso', 0x202124);
  caja(0.45, 1.15, 7.75, 7.88, 2.2, 2.9, 'liso', 0x2a2b2e);
  caja(2.0, 2.06, 7.3, 7.55, 1.7, 1.76, 'metal', 0x44474a);
  caja(2.34, 2.4, 7.3, 7.55, 1.7, 1.76, 'metal', 0x44474a);
  caja(1.95, 2.45, 7.5, 7.62, 1.6, 1.85, 'metal', 0x2e3033);

  // ---------- RIGHT VOLUME: single-storey shop ----------
  // (the tall ribbed warehouse seen behind it stands well beyond this lot)
  caja(11.6, 31.7, 0, 3.45, 0.7, 8.6, 'liso', BLANCO2);
  caja(11.5, 17.5, 0, 3.45, 8.6, 9.9, 'liso', BLANCO2);
  caja(20.1, 31.7, 0, 3.45, 8.6, 10.6, 'liso', BLANCO2);
  caja(11.6, 31.7, 2.95, 3.5, 0, 0.75, 'liso', NEGRO);
  techo(11.65, 31.65, 0.8, 8.6, 3.48, 'metal', TECHO);
  techo(11.55, 17.45, 8.6, 9.85, 3.48, 'metal', TECHO);
  techo(20.15, 31.65, 8.6, 10.55, 3.48, 'metal', TECHO);
  for (let x = 12.3; x < 31.5; x += 0.8) caja(x, x + 0.06, 3.46, 3.53, 0.8, 8.55, 'metal', 0x868988);
  caja(31.5, 31.7, 3.4, 3.85, 0.3, 10.6, 'liso', BLANCO);
  caja(20.1, 31.7, 3.4, 3.7, 10.4, 10.6, 'liso', BLANCO);
  caja(14.0, 14.8, 3.4, 4.1, 5.5, 6.3, 'metal', 0xb4b6b6);
  caja(26.5, 27.5, 3.4, 4.2, 6.5, 7.4, 'metal', 0xb4b6b6);

  // shopfront: wood-clad counter, wide dark glazing, open entrance bay
  caja(31.1, 31.7, 0, 3.0, 0, 0.75, 'liso', BLANCO);
  caja(11.6, 11.8, 0, 3.0, 0.4, 0.75, 'liso', BLANCO);
  const bx0 = 11.8, bw = (31.1 - bx0) / 8;
  for (let i = 0; i < 8; i++) {
    const a = bx0 + i * bw, b = a + bw;
    if (i === 4) {
      ventana('frente', a + 0.08, b - 0.08, 0.05, 2.9, 0.7, { vidrio: 0x262c30, marco: NEGRO, nx: 2, ny: 1 });
      caja(a + bw / 2 - 0.12, a + bw / 2 - 0.08, 0.9, 1.4, 0.58, 0.7, 'metal', 0xb8b8b8);
      caja(a + bw / 2 + 0.08, a + bw / 2 + 0.12, 0.9, 1.4, 0.58, 0.7, 'metal', 0xb8b8b8);
    } else {
      caja(a, b, 0, 1.0, 0.5, 0.72, 'liso', 0x9b7a5d);
      for (const y of [0.24, 0.48, 0.72]) pano('frente', a, b, y, y + 0.025, 0.49, 'liso', 0x6d523d);
      caja(a, b, 1.0, 1.07, 0.42, 0.72, 'liso', 0x5a4336);
      ventana('frente', a + 0.08, b - 0.08, 1.08, 2.9, 0.7, { vidrio: 0x2d353a, marco: NEGRO, nx: 2, ny: 1 });
    }
    if (i > 0) caja(a - 0.07, a + 0.07, 0, 3.0, 0.45, 0.72, 'metal', NEGRO);
  }

  // ---------- Slatted timber screen ----------
  const S0 = 11.62, S1 = 31.7, Y0 = 3.5, Y1 = 5.4;
  caja(S0, S1, Y0, Y0 + 0.08, 0, 0.16, 'metal', NEGRO);
  const nl = 11, pasoY = (Y1 - Y0 - 0.1) / nl;
  for (let j = 0; j < nl; j++) {
    const y = Y0 + 0.1 + j * pasoY;
    caja(S0, S1, y, y + 0.115, 0.02, 0.07, 'liso', j % 3 === 1 ? 0x54443d : MADERA);
  }
  for (let i = 0; i <= 11; i++) {
    const x = S0 + (S1 - S0 - 0.1) * i / 11;
    caja(x, x + 0.1, 3.4, Y1 + 0.03, 0, 0.16, 'liso', MADERA2);
    if (i < 11 && i % 2 === 0) {
      const x2 = x + 1.8;
      cuad([x, 3.6, 0.12], [x + 0.1, 3.6, 0.12], [x2 + 0.1, 5.3, 0.12], [x2, 5.3, 0.12], 'liso', MADERA2);
    }
  }
  // solid timber panel behind the logo
  caja(19.2, 24.95, Y0, Y1, 0.0, 0.1, 'liso', 0x44362f);
  for (let j = 1; j < 9; j++) pano('frente', 19.2, 24.95, Y0 + j * 0.21, Y0 + j * 0.21 + 0.025, -0.01, 'liso', 0x2c2320);

  // ---------- "La Munich 1974" logo ----------
  caja(19.9, 23.85, 3.68, 4.88, -0.2, 0.02, 'liso', 0x1d1c1e);
  caja(20.25, 21.25, 4.8, 5.5, -0.2, 0.02, 'liso', 0x1d1c1e);
  aviso('frente', 20.3, 21.2, 4.87, 5.45, -0.215, 'La', { fondo: 0x1d1c1e, tinta: ORO });
  aviso('frente', 19.95, 23.8, 3.72, 4.85, -0.215, 'Munich', { fondo: 0x1d1c1e, tinta: ORO });
  caja(21.25, 22.05, 4.8, 5.08, -0.2, 0.02, 'liso', 0x1d1c1e);
  cuad([21.3, 4.87, -0.22], [21.85, 4.87, -0.22], [22.0, 5.05, -0.22], [21.42, 5.0, -0.22], 'liso', 0xe8e8e8);
  caja(23.85, 24.85, 3.9, 4.32, -0.12, 0.02, 'liso', 0x1d1c1e);
  aviso('frente', 23.88, 24.82, 3.93, 4.29, -0.135, '1974', { fondo: 0x1d1c1e, tinta: 0xf2f2f2 });

  // ---------- Unseen sides: plausible, mostly blank ----------
  for (const z of [4.2, 7.2]) ventana('izq', z, z + 1.3, 4.6, 5.8, 0.1, { vidrio: VID, marco: NEGRO, nx: 2 });
  for (const x of [1.2, 4.4]) {
    ventana('fondo', x, x + 1.8, 4.6, 5.8, 12.1, { vidrio: VID, marco: NEGRO, nx: 2 });
    ventana('fondo', x, x + 1.8, 1.2, 2.4, 12.1, { vidrio: VID, marco: NEGRO, nx: 2 });
  }
  ventana('fondo', 8.6, 10.4, 4.6, 5.8, 13.4, { vidrio: VID, marco: NEGRO, nx: 2 });
  pano('fondo', 9.0, 10.0, 0, 2.2, 13.42, 'metal', 0x4a4d50);
  for (const x of [21.5, 25, 28.5]) ventana('fondo', x, x + 1.6, 1.8, 2.7, 10.6, { vidrio: VID, marco: NEGRO, nx: 2 });
  pano('fondo', 13.5, 15.5, 0, 2.4, 9.92, 'metal', 0x4a4d50);
}
