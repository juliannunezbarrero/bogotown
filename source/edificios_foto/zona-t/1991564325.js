export const medidas = { ancho: 17.8, fondo: 14.8, alto: 19.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa5785c, BR2 = 0x8f6249, BRL = 0xb58c6c, ROJO = 0x7c322e, ROJO2 = 0xa5302a;
  const BLANCO = 0xbfbbaf, GRIS = 0x8d8a82, NEGRO = 0x2a2828, VID = 0x7c8a92, VOSC = 0x2c3338;
  const FL = 2.6, S0 = 4.4, WH = 1.72;
  const G = 0.9;   // ground floor plane (upper storeys overhang it)
  const F = 0.05;  // main upper facade plane
  const FA = 0.25; // left bay plane

  // ---------- MASSING ----------
  // ground floor
  caja(0.3, 16.75, 0, 3.5, G, 8.8, 'ladrillo', BR);
  caja(0.3, 15.8, 0, 3.5, 8.8, 11.2, 'ladrillo', BR);
  caja(0.3, 16.75, 0, 3.5, 11.2, 14.7, 'ladrillo', BR);
  // left bay (one storey lower)
  caja(0.1, 2.6, 3.5, 14.5, FA, 5, 'ladrillo', BR);
  caja(0.3, 2.6, 3.5, 14.5, 5, 14.7, 'ladrillo', BRL);
  // core
  caja(2.6, 16.2, 3.5, 17.0, 3.8, 14.7, 'ladrillo', BR);
  // front bays
  caja(2.6, 3.1, 3.5, 15.4, F, 3.8, 'ladrillo', BR);
  caja(3.1, 5.55, 3.5, 17.4, F, 3.8, 'ladrillo', BR);
  caja(5.75, 9.0, 3.5, 17.0, F, 3.8, 'ladrillo', BR);
  caja(10.3, 13.7, 3.5, 17.1, F, 3.8, 'ladrillo', BR);
  caja(13.85, 16.75, 3.5, 17.5, F, 3.8, 'ladrillo', BR);
  // recessed joints between bays
  [[5.55, 5.75], [9.0, 9.15], [10.15, 10.3], [13.7, 13.85]].forEach(function (c) {
    caja(c[0], c[1], 3.5, 16.95, 0.28, 3.8, 'concreto', 0xa8a297);
  });
  // tall projecting pier / chimney
  caja(9.15, 10.15, 2.7, 19.45, -0.2, 1.5, 'ladrillo', BR);
  caja(9.1, 10.2, 19.45, 19.6, -0.25, 1.55, 'concreto', GRIS);
  // right side volumes
  caja(16.2, 16.95, 3.5, 17.5, 4.8, 8.6, 'ladrillo', BR);
  caja(16.2, 16.95, 3.5, 14.2, 8.6, 11.8, 'ladrillo', BR);
  caja(16.2, 17.7, 3.5, 14.6, 11.8, 14.7, 'ladrillo', BR);
  // concrete shaft in the side slot
  caja(15.8, 16.5, 3.5, 18.7, 4.5, 4.8, 'concreto', BLANCO);

  // rising parapet on the right corner
  inclinado(16.35, 16.75, 17.5, F, 18.6, 3.8, 'concreto', GRIS);
  cuad([16.75, 17.5, F], [16.75, 17.5, 3.8], [16.75, 18.6, 3.8], [16.75, 17.5, F], 'ladrillo', BR);
  cuad([16.35, 17.5, F], [16.35, 17.5, 3.8], [16.35, 18.6, 3.8], [16.35, 17.5, F], 'ladrillo', BR);
  cuad([16.35, 17.0, 3.8], [16.75, 17.0, 3.8], [16.75, 18.6, 3.8], [16.35, 18.6, 3.8], 'ladrillo', BR);

  // ---------- ROOF ----------
  techo(2.65, 16.15, 3.85, 14.65, 17.03, 'concreto', 0x77736c);
  techo(0.35, 2.55, 0.4, 14.6, 14.53, 'concreto', 0x84715f);
  techo(5.8, 8.95, 0.3, 3.8, 17.03, 'concreto', 0x77736c);
  caja(2.6, 16.2, 17.0, 17.4, 14.5, 14.7, 'ladrillo', BR);
  caja(2.6, 2.8, 17.0, 17.4, 3.8, 14.5, 'ladrillo', BR);
  caja(16.0, 16.2, 17.0, 17.4, 8.6, 14.5, 'ladrillo', BR);
  // copings
  caja(3.08, 5.57, 17.4, 17.47, F - 0.03, 3.8, 'concreto', GRIS);
  caja(10.3, 13.7, 17.1, 17.18, F - 0.03, 3.8, 'concreto', 0x7d8274);
  caja(13.85, 16.35, 17.5, 17.56, F - 0.03, 3.8, 'concreto', GRIS);
  caja(0.08, 2.6, 14.5, 14.57, FA - 0.03, FA + 0.2, 'ladrillo', BR2);
  caja(16.2, 16.97, 17.5, 17.57, 4.8, 8.62, 'concreto', GRIS);
  // penthouse behind the third bay
  caja(5.75, 9.15, 17.0, 18.8, 1.3, 7.5, 'ladrillo', BR);
  caja(5.6, 9.15, 18.8, 18.95, 0.95, 7.6, 'metal', 0x5b4038);
  ventana('frente', 5.95, 9.0, 17.45, 18.65, 1.3, {vidrio: VID, marco: ROJO, nx: 3, ny: 2});
  ventana('izq', 1.7, 4.2, 17.6, 18.65, 5.75, {vidrio: VID, marco: ROJO, nx: 2});
  baranda('frente', 5.8, 8.95, 17.0, 0.15, {alto: 0.75, color: NEGRO, cada: 0.8});
  // stair / lift housing and flues
  caja(10.5, 14.0, 17.0, 19.0, 8.5, 12.0, 'ladrillo', BR);
  caja(10.4, 14.1, 19.0, 19.12, 8.4, 12.1, 'concreto', GRIS);
  caja(0.35, 1.0, 14.5, 16.6, 13.9, 14.6, 'ladrillo', BR2);
  caja(0.42, 0.93, 16.6, 17.2, 13.97, 14.53, 'concreto', GRIS);
  // terrace railing over the left bay, with its diagonal braces
  baranda('frente', 0.2, 2.5, 14.55, 0.38, {alto: 1.0, color: NEGRO, cada: 1.15});
  baranda('izq', 0.4, 4.9, 14.5, 0.2, {alto: 1.0, color: NEGRO, cada: 1.1});
  cuad([0.25, 14.55, 0.38], [0.31, 14.55, 0.38], [1.38, 15.52, 0.38], [1.32, 15.52, 0.38], 'metal', NEGRO);
  cuad([1.32, 15.52, 0.38], [1.38, 15.52, 0.38], [2.45, 14.55, 0.38], [2.39, 14.55, 0.38], 'metal', NEGRO);

  // ---------- WINDOWS ----------
  // every window has a low horizontal transom
  function vent(cara, a0, a1, y0, p, nx, vid, marco) {
    ventana(cara, a0, a1, y0 + 0.4, y0 + WH, p, {vidrio: vid, marco: marco, nx: nx, ny: 1});
    ventana(cara, a0, a1, y0, y0 + 0.42, p, {vidrio: vid, marco: marco, nx: nx, ny: 1});
  }
  const tonos = [0x87918f, 0x6d777c, 0x9aa09f, 0x8b9497, 0x65727c];
  // columns with pale spandrels
  function columna(a0, a1, p, filas) {
    for (let i = 0; i < filas; i++) {
      const y = S0 + i * FL;
      vent('frente', a0, a1, y, p, 1, tonos[(i + filas) % 5], ROJO);
      if (i < filas - 1) caja(a0, a1, y + WH, y + FL, p - 0.03, p + 0.05, 'concreto', BLANCO);
    }
    caja(a0 - 0.05, a1 + 0.05, S0 - 0.16, S0, p - 0.05, p + 0.05, 'ladrillo', BR2);
  }
  columna(1.05, 2.3, FA, 4);
  columna(3.95, 5.35, F, 5);
  columna(13.98, 15.55, F, 5);
  caja(3.95, 5.35, S0 + 4 * FL + WH, 17.15, F - 0.03, F + 0.05, 'concreto', BLANCO);
  caja(13.98, 15.55, S0 + 4 * FL + WH, 17.15, F - 0.03, F + 0.05, 'concreto', BLANCO);
  // wide windows with soldier courses
  [[5.93, 8.72], [10.45, 13.45]].forEach(function (c, k) {
    for (let i = 0; i < 5; i++) {
      const y = S0 + i * FL;
      const t = (k === 1 && i === 0) ? 0x4b5358 : tonos[(i + 1 + k * 2) % 5];
      if (k === 1 && i === 0) {
        ventana('frente', c[0], c[1], y + 0.4, y + WH, F, {vidrio: t, marco: ROJO});
        ventana('frente', c[0], c[1], y, y + 0.42, F, {vidrio: t, marco: ROJO, nx: 2});
      } else vent('frente', c[0], c[1], y, F, 2, t, ROJO);
      caja(c[0] - 0.06, c[1] + 0.06, y - 0.18, y, F - 0.06, F + 0.05, 'ladrillo', BR2);
      if (i < 4) caja(c[0] - 0.06, c[1] + 0.06, y + WH, y + WH + 0.2, F - 0.02, F + 0.05, 'ladrillo', BR2);
    }
  });
  caja(10.3, 13.7, S0 + 4 * FL + WH + 0.02, 17.1, F - 0.03, F + 0.05, 'concreto', 0x85877b);
  // base band of the overhang
  [[0.1, 2.6, FA], [2.6, 5.55, F], [5.75, 9.0, F], [10.3, 13.7, F], [13.85, 16.75, F]].forEach(function (b) {
    caja(b[0], b[1], 3.5, 3.66, b[2] - 0.03, b[2] + 0.05, 'ladrillo', BR2);
  });

  // red downpipes
  [5.65, 9.075, 10.225, 13.775].forEach(function (x) {
    caja(x - 0.05, x + 0.05, 3.4, 16.9, 0.14, 0.29, 'metal', ROJO2);
    caja(x - 0.05, x + 0.05, 3.36, 3.5, 0.14, G, 'metal', ROJO2);
    caja(x - 0.05, x + 0.05, 0, 3.4, G - 0.1, G + 0.02, 'metal', ROJO2);
  });
  caja(0.12, 0.22, 3.4, 14.5, FA - 0.1, FA + 0.02, 'metal', ROJO2);
  caja(0.32, 0.42, 0, 3.5, G - 0.1, G + 0.02, 'metal', ROJO2);
  caja(0.12, 0.42, 3.38, 3.5, FA - 0.1, G, 'metal', ROJO2);

  // ---------- GROUND FLOOR, FRONT ----------
  function reja(a0, a1, y0, y1, n, m, z, col) {
    const w = (a1 - a0) / n, h = (y1 - y0) / m, t = 0.025;
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const xa = a0 + i * w, xb = xa + w, ya = y0 + j * h, yb = ya + h;
      cuad([xa, ya, z], [xa + t, ya, z], [xb, yb, z], [xb - t, yb, z], 'metal', col);
      cuad([xb - t, ya, z], [xb, ya, z], [xa + t, yb, z], [xa, yb, z], 'metal', col);
    }
  }
  function disco(cx, cy, r, z, col) {
    const P = [];
    for (let i = 0; i <= 16; i++) {
      const a = i * Math.PI / 8;
      P.push([cx + r * Math.cos(a), cy + r * Math.sin(a), z]);
    }
    for (let i = 0; i < 16; i += 2) cuad([cx, cy, z], P[i], P[i + 1], P[i + 2], 'liso', col);
  }
  function escalera(x0, x1) {
    for (let i = 0; i < 4; i++) caja(x0, x1, i * 0.18, (i + 1) * 0.18, -0.4 + i * 0.3, G + 0.02, 'concreto', i % 2 ? 0x94806f : 0x8a7767);
  }
  function pasamanos(x) {
    caja(x - 0.025, x + 0.025, 0, 0.95, -0.4, -0.35, 'metal', ROJO2);
    caja(x - 0.025, x + 0.025, 0.7, 1.65, 0.7, 0.75, 'metal', ROJO2);
    cuad([x, 0.9, -0.38], [x, 0.96, -0.38], [x, 1.66, 0.73], [x, 1.6, 0.73], 'metal', ROJO2);
    cuad([x - 0.025, 0.96, -0.38], [x + 0.025, 0.96, -0.38], [x + 0.025, 1.66, 0.73], [x - 0.025, 1.66, 0.73], 'metal', ROJO2);
  }
  function puerta(x0, x1, vid) {
    const xm = (x0 + x1) / 2;
    ventana('frente', x0, x1, 2.5, 3.0, G, {vidrio: vid, marco: ROJO2, grosor: 0.08});
    ventana('frente', x0, xm, 0.72, 2.52, G, {vidrio: vid, marco: ROJO2, grosor: 0.12});
    ventana('frente', xm, x1, 0.72, 2.52, G, {vidrio: vid, marco: ROJO2, grosor: 0.12});
    caja(xm - 0.12, xm - 0.08, 1.4, 1.9, G - 0.12, G, 'metal', 0xc9c4b8);
    caja(xm + 0.08, xm + 0.12, 1.4, 1.9, G - 0.12, G, 'metal', 0xc9c4b8);
  }
  // Desswar showroom
  caja(0.95, 3.7, 3.0, 3.5, G - 0.04, G + 0.05, 'liso', 0xd2cec3);
  ventana('frente', 1.0, 3.65, 0.9, 3.0, G, {vidrio: 0xa3aeb0, marco: ROJO2, grosor: 0.08});
  caja(0.9, 3.75, 0.25, 0.9, G - 0.12, G + 0.05, 'ladrillo', BR);
  pano('frente', 0.9, 3.75, 0, 0.25, G - 0.02, 'liso', 0x25211f);
  caja(0.55, 0.75, 2.5, 2.7, G - 0.06, G + 0.02, 'metal', NEGRO);
  disco(0.65, 2.6, 0.42, G - 0.06, 0xe2e2de);
  aviso('frente', 0.33, 0.97, 2.46, 2.74, G - 0.08, 'Desswar', {fondo: 0xe2e2de, tinta: 0x4a4a4a});
  // entrance 11-57
  caja(4.05, 5.5, 3.0, 3.5, G - 0.04, G + 0.05, 'liso', 0xd2cec3);
  aviso('frente', 4.4, 5.15, 3.14, 3.38, G - 0.06, '11-57', {fondo: 0xd2cec3, tinta: 0x222222});
  puerta(4.1, 5.45, 0x59666a);
  escalera(3.75, 5.5);
  pasamanos(5.45);
  // Caprichos grocery
  caja(6.15, 8.98, 2.72, 3.48, G - 0.14, G + 0.05, 'metal', 0x8a8a84);
  aviso('frente', 6.18, 8.95, 3.1, 3.46, G - 0.16, 'CIGARRERIA Y FRUTERIA', {fondo: 0xd9d6c8, tinta: 0xb5432c});
  aviso('frente', 6.18, 7.6, 2.74, 3.1, G - 0.16, 'CAPRICHOS', {fondo: 0xd9d6c8, tinta: 0xb5432c});
  aviso('frente', 7.6, 8.95, 2.74, 3.1, G - 0.16, 'RANCHO LICORES', {fondo: 0xd9d6c8, tinta: 0x2f3a36});
  ventana('frente', 6.2, 7.5, 0.85, 2.72, G, {vidrio: VOSC, marco: ROJO2});
  reja(6.27, 7.43, 0.92, 2.66, 5, 6, G - 0.07, 0xdedcd6);
  ventana('frente', 7.55, 8.65, 0.72, 2.72, G, {vidrio: 0x1d2022, marco: ROJO2});
  caja(8.67, 8.97, 0.72, 2.7, G - 0.08, G + 0.02, 'liso', 0xd9d3b8);
  pano('frente', 8.7, 8.94, 1.9, 2.4, G - 0.1, 'liso', 0xc8742e);
  pano('frente', 8.7, 8.94, 1.1, 1.6, G - 0.1, 'liso', 0x6f9a4a);
  escalera(7.55, 9.35);
  pasamanos(9.3);
  // right shop
  caja(10.45, 13.5, 3.0, 3.5, G - 0.04, G + 0.05, 'liso', 0xd2cec3);
  ventana('frente', 10.5, 13.45, 2.5, 3.0, G, {vidrio: VOSC, marco: ROJO2, nx: 2});
  ventana('frente', 10.5, 13.45, 0.95, 2.52, G, {vidrio: VOSC, marco: ROJO2, nx: 2});
  caja(10.56, 10.95, 2.58, 2.94, G - 0.08, G, 'metal', ROJO2);
  caja(10.4, 13.55, 0.28, 0.95, G - 0.1, G + 0.05, 'ladrillo', BR);
  pano('frente', 10.4, 13.55, 0, 0.28, G - 0.02, 'liso', 0x25211f);
  // entrance 11-65, Orinoco Green Beef
  caja(13.95, 15.65, 3.0, 3.5, G - 0.04, G + 0.05, 'liso', 0xd2cec3);
  aviso('frente', 14.4, 15.2, 3.14, 3.38, G - 0.06, '11-65', {fondo: 0xd2cec3, tinta: 0x222222});
  puerta(13.98, 15.6, VOSC);
  reja(14.1, 14.68, 0.86, 2.4, 2, 5, G - 0.07, 0x9a9890);
  reja(14.9, 15.48, 0.86, 2.4, 2, 5, G - 0.07, 0x9a9890);
  escalera(13.95, 15.75);
  pasamanos(14.0);
  caja(16.05, 16.25, 2.2, 2.9, G - 0.06, G + 0.02, 'metal', 0x4d6b47);
  disco(16.15, 2.75, 0.48, G - 0.06, 0xb9c79c);
  disco(16.15, 2.75, 0.38, G - 0.08, 0x47694a);
  cuad([15.95, 2.4, G - 0.07], [16.35, 2.4, G - 0.07], [16.42, 1.95, G - 0.07], [15.98, 1.95, G - 0.07], 'liso', 0xa9ba8c);
  aviso('frente', 15.8, 16.5, 2.78, 2.98, G - 0.1, 'ORINOCO', {fondo: 0x47694a, tinta: 0xe6ead6});
  aviso('frente', 15.8, 16.5, 2.55, 2.75, G - 0.1, 'GREEN BEEF', {fondo: 0x47694a, tinta: 0xe6ead6});

  // ---------- RIGHT SIDE ----------
  for (let i = 0; i < 5; i++) {
    const y = S0 + i * FL;
    // narrow windows inside the slot
    ventana('der', 3.88, 4.46, y, y + WH, 16.2, {vidrio: VID, marco: ROJO, ny: 2});
    if (i < 4) pano('der', 3.88, 4.46, y + WH, y + FL, 16.23, 'concreto', BLANCO);
    // column with spandrels
    vent('der', 6.3, 7.9, y, 16.95, 1, tonos[i], ROJO);
    if (i < 4) caja(16.9, 16.98, y + WH, y + FL, 6.3, 7.9, 'concreto', BLANCO);
    if (i < 4) {
      vent('der', 8.95, 11.45, y, 16.95, 2, tonos[(i + 2) % 5], ROJO);
      caja(16.9, 17.0, y - 0.18, y, 8.9, 11.5, 'ladrillo', BR2);
      vent('der', 12.5, 14.0, y, 17.7, 1, tonos[(i + 3) % 5], ROJO);
      if (i < 3) caja(17.65, 17.73, y + WH, y + FL, 12.5, 14.0, 'concreto', BLANCO);
    }
  }
  caja(16.93, 17.02, 3.5, 14.2, 8.62, 8.72, 'metal', ROJO2);
  // top terrace
  techo(16.2, 16.93, 8.62, 11.8, 14.22, 'concreto', 0x84715f);
  baranda('der', 8.7, 11.75, 14.2, 16.88, {alto: 0.95, color: ROJO, cada: 0.25});
  ventana('der', 8.95, 11.5, 14.4, 16.6, 16.2, {vidrio: VID, marco: ROJO, nx: 3});
  ventana('der', 12.2, 14.3, 14.9, 16.6, 16.2, {vidrio: VID, marco: ROJO, nx: 2});
  techo(16.2, 17.65, 11.85, 14.65, 14.63, 'concreto', 0x77736c);
  baranda('der', 11.9, 14.6, 14.6, 17.6, {alto: 0.9, color: ROJO, cada: 0.3});
  // side ground floor: name, recessed lobby, gate
  aviso('der', 5.6, 7.8, 2.3, 2.65, 16.78, 'EDIFICIO', {fondo: BR, tinta: 0x2b2320});
  ventana('der', 9.0, 11.0, 0.15, 2.8, 15.8, {vidrio: VOSC, marco: ROJO, nx: 3});
  caja(15.8, 16.75, 0, 0.15, 8.8, 11.2, 'concreto', GRIS);
  caja(16.7, 16.82, 0, 2.7, 12.0, 14.2, 'metal', 0x7b4a31);
  for (let i = 0; i < 9; i++) caja(16.8, 16.86, 0.1, 2.6, 12.1 + i * 0.24, 12.16 + i * 0.24, 'metal', 0x55301f);

  // ---------- LEFT SIDE ----------
  for (let i = 0; i < 4; i++) {
    const y = S0 + i * FL;
    vent('izq', 1.7, 3.7, y, 0.1, 2, tonos[(i + 1) % 5], NEGRO);
    caja(0.05, 0.15, y - 0.16, y, 1.65, 3.75, 'ladrillo', BRL);
    [[5.7, 7.7], [8.3, 10.3], [11.4, 13.4]].forEach(function (c, k) {
      vent('izq', c[0], c[1], y, 0.3, 2, tonos[(i + k) % 5], NEGRO);
      caja(0.25, 0.35, y - 0.16, y, c[0] - 0.05, c[1] + 0.05, 'ladrillo', BR2);
      caja(0.27, 0.35, y + WH, y + WH + 0.2, c[0] - 0.05, c[1] + 0.05, 'ladrillo', BR2);
    });
  }
  [[4.6, 6.6], [8.3, 10.3], [11.4, 13.4]].forEach(function (c) {
    ventana('izq', c[0], c[1], 14.9, 16.5, 2.6, {vidrio: VID, marco: NEGRO, nx: 2});
  });
  ventana('izq', 1.7, 3.9, 0.9, 2.9, 0.3, {vidrio: VOSC, marco: ROJO2, nx: 2});
  ventana('izq', 5.7, 7.7, 1.0, 2.8, 0.3, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('izq', 8.8, 9.9, 0.05, 2.5, 0.3, {vidrio: VOSC, marco: NEGRO});
  ventana('izq', 11.4, 13.4, 1.0, 2.8, 0.3, {vidrio: VID, marco: NEGRO, nx: 2});

  // ---------- BACK ----------
  rejilla(2.8, 16.0, S0 - 0.44, S0 - 0.44 + 5 * FL, 4, 5, function (a0, a1, y0, y1, i, j) {
    const m = (a0 + a1) / 2;
    ventana('fondo', m - 1.0, m + 1.0, y0 + 0.44, y0 + 0.44 + 1.5, 14.7, {vidrio: tonos[(i + j) % 5], marco: ROJO, nx: 2});
  });
  for (let i = 0; i < 4; i++) ventana('fondo', 0.9, 2.0, S0 + i * FL, S0 + i * FL + 1.4, 14.7, {vidrio: VID, marco: ROJO});
  ventana('fondo', 7.5, 8.6, 0.05, 2.4, 14.7, {vidrio: VOSC, marco: ROJO});
  ventana('fondo', 3.5, 5.5, 1.0, 2.6, 14.7, {vidrio: VID, marco: ROJO, nx: 2});
  ventana('fondo', 11.0, 13.0, 1.0, 2.6, 14.7, {vidrio: VID, marco: ROJO, nx: 2});
}
