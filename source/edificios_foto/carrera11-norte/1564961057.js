export const medidas = { ancho: 18.1, fondo: 32.7, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb56c4c, LAD2 = 0x9a5a41, AZUL = 0x9fb6ba, AZUL2 = 0x8ba3a8;
  const NEGRO = 0x24272a, PIZ = 0x474f54, VID = 0x7d8b90, VOSC = 0x35424e, GRIS = 0x85868a;
  const PISO = 2.7;

  // ---------- main volumes ----------
  // ground floor, set back under the upper storeys
  caja(0.75, 3.7, 0, 3.6, 0.95, 6.5, 'liso', AZUL);
  caja(0.69, 3.7, 0, 0.32, 0.89, 6.5, 'ladrillo', LAD2);
  caja(3.7, 8.5, 0, 3.6, 0.95, 6.5, 'ladrillo', LAD);
  caja(11.6, 18.05, 0, 3.3, 1.1, 6.5, 'ladrillo', LAD);
  // recessed service strip
  caja(8.5, 11.6, 0, 12.7, 1.5, 6.5, 'ladrillo', LAD);
  // upper storeys
  caja(0.5, 3.7, 3.6, 12.75, 0.4, 6.5, 'liso', AZUL);
  caja(3.7, 8.5, 3.6, 12.4, 0.4, 6.5, 'ladrillo', LAD);
  caja(11.6, 18.05, 3.3, 12.9, 0.6, 6.5, 'ladrillo', LAD);
  // long body along the side street
  caja(0.5, 18.05, 0, 12.7, 6.5, 28.6, 'ladrillo', LAD);
  caja(0.5, 14.95, 0, 12.7, 28.6, 31, 'ladrillo', LAD);
  caja(0.95, 14.95, 0, 12.7, 31, 32.6, 'ladrillo', LAD);
  // soffits
  cuad([0.5, 3.6, 0.4], [3.7, 3.6, 0.4], [3.7, 3.6, 6.5], [0.5, 3.6, 6.5], 'liso', AZUL2);
  // dark slabs over the ground floor
  caja(3.7, 8.7, 3.46, 3.62, 0.3, 1.55, 'liso', PIZ);
  cuad([3.7, 3.46, 0.3], [8.7, 3.46, 0.3], [8.7, 3.46, 1.55], [3.7, 3.46, 1.55], 'liso', PIZ);
  caja(9.2, 18.05, 3.2, 3.34, 0.45, 1.55, 'liso', PIZ);
  cuad([9.2, 3.2, 0.45], [18.05, 3.2, 0.45], [18.05, 3.2, 1.55], [9.2, 3.2, 1.55], 'liso', PIZ);

  // ---------- main facade, floors 2 to 4 ----------
  for (let f = 0; f < 3; f++) {
    const d = f * PISO;
    // blue glazed corner
    ventana('frente', 0.58, 3.62, 4.25 + d, 6.22 + d, 0.4, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
    ventana('izq', 0.48, 1.55, 4.25 + d, 6.22 + d, 0.5, {vidrio: VID, marco: NEGRO, nx: 1, ny: 1});
    ventana('izq', 2.0, 6.1, 4.25 + d, 6.22 + d, 0.5, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
    // living-room window in the brick bay
    ventana('frente', 4.8, 8.4, 4.2 + d, 6.12 + d, 0.4, {vidrio: f === 2 ? VOSC : VID, marco: NEGRO, nx: 3, ny: 1});
    ventana('der', 0.52, 1.4, 4.2 + d, 6.12 + d, 8.5, {vidrio: VOSC, marco: NEGRO, nx: 1, ny: 1});
    // recess: two small windows and a tall one
    ventana('frente', 8.65, 9.12, 4.65 + d, 5.55 + d, 1.5, {vidrio: VID, marco: NEGRO, nx: 1, ny: 1});
    ventana('frente', 9.4, 10.4, 4.65 + d, 5.55 + d, 1.5, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
    ventana('frente', 10.7, 11.4, 3.95 + d, 5.55 + d, 1.5, {vidrio: VID, marco: NEGRO, nx: 1, ny: 2});
    // small vent
    pano('frente', 8.8, 9.0, 4.05 + d, 4.25 + d, 1.48, 'liso', 0x3a2a24);
    // right-hand block
    ventana('frente', 13.0, 14.35, 4.4 + d, 5.95 + d, 0.6, {vidrio: VID, marco: PIZ, grosor: 0.14, nx: 2, ny: 1});
    ventana('frente', 15.3, 16.65, 4.4 + d, 5.95 + d, 0.6, {vidrio: VID, marco: PIZ, grosor: 0.14, nx: 2, ny: 1});
  }
  aviso('frente', 7.15, 8.15, 7.75, 8.6, 0.32, 'VENTA', {fondo: 0xb8323a, tinta: 0xffffff});
  // downpipe
  caja(9.2, 9.31, 3.3, 12.3, 1.38, 1.5, 'metal', NEGRO);
  caja(9.14, 9.37, 12.2, 12.4, 1.3, 1.5, 'metal', NEGRO);

  // ---------- tubular railings wrapping the blue corner ----------
  const tubos = (y, n) => {
    for (let i = 0; i < n; i++) {
      const h = y + i * 0.28;
      caja(0.18, 3.95, h, h + 0.05, 0.08, 0.13, 'metal', NEGRO);
      caja(0.18, 0.23, h, h + 0.05, 0.08, 6.75, 'metal', NEGRO);
      caja(3.9, 3.95, h, h + 0.05, 0.08, 0.42, 'metal', NEGRO);
      caja(0.18, 0.52, h, h + 0.05, 6.7, 6.75, 'metal', NEGRO);
    }
    const top = y + (n - 1) * 0.28 + 0.05;
    for (const x of [1.55, 3.3]) {
      caja(x, x + 0.05, y - 0.65, top, 0.09, 0.14, 'metal', NEGRO);
      caja(x, x + 0.05, y - 0.65, y - 0.6, 0.09, 0.42, 'metal', NEGRO);
    }
    for (const z of [1.75, 4.0, 6.3]) {
      caja(0.19, 0.24, y - 0.65, top, z, z + 0.05, 'metal', NEGRO);
      caja(0.19, 0.52, y - 0.65, y - 0.6, z, z + 0.05, 'metal', NEGRO);
    }
  };
  tubos(4.4, 3);
  tubos(4.4 + PISO, 3);
  tubos(4.4 + 2 * PISO, 3);
  tubos(12.6, 3);

  // ---------- main facade, ground floor ----------
  const reja = (a0, a1, y0, y1, p, n) => {
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano('frente', x - 0.012, x + 0.012, y0, y1, p, 'metal', 0x14110f);
    }
  };
  ventana('frente', 0.98, 3.62, 1.5, 3.4, 0.95, {vidrio: 0x5d5a52, marco: NEGRO, nx: 2, ny: 2});
  reja(0.98, 3.62, 2.5, 3.35, 0.87, 14);
  ventana('izq', 1.45, 6.2, 1.5, 3.4, 0.75, {vidrio: 0x5d5a52, marco: NEGRO, nx: 3, ny: 2});
  ventana('frente', 4.8, 8.0, 1.45, 3.25, 0.95, {vidrio: 0x4e4a45, marco: NEGRO, nx: 3, ny: 1});
  reja(4.8, 8.0, 1.5, 3.2, 0.87, 18);
  aviso('frente', 8.08, 8.4, 2.55, 2.95, 0.93, 'AVISO', {fondo: 0xd8b92e, tinta: 0x222222});
  ventana('frente', 8.65, 10.05, 2.05, 3.05, 1.5, {vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1});
  reja(8.65, 10.05, 2.08, 3.0, 1.42, 9);
  ventana('frente', 10.2, 11.45, 2.05, 3.05, 1.5, {vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1});
  reja(10.2, 11.45, 2.08, 3.0, 1.42, 8);
  ventana('frente', 11.75, 12.5, 0.95, 3.0, 1.1, {vidrio: VID, marco: NEGRO, nx: 1, ny: 2});
  ventana('frente', 13.0, 14.5, 0.95, 3.0, 1.1, {vidrio: VID, marco: NEGRO, nx: 2, ny: 2});
  ventana('frente', 15.5, 17.0, 1.5, 3.0, 1.1, {vidrio: VID, marco: PIZ, grosor: 0.12, nx: 2, ny: 1});
  // basement lights
  ventana('frente', 4.8, 8.1, 0.12, 0.6, 0.95, {vidrio: 0x1d2022, marco: NEGRO, nx: 4, ny: 1});
  ventana('frente', 8.8, 11.4, 0.12, 0.6, 1.5, {vidrio: 0x1d2022, marco: NEGRO, nx: 3, ny: 1});
  ventana('frente', 13.0, 15.0, 0.12, 0.6, 1.1, {vidrio: 0x1d2022, marco: NEGRO, nx: 3, ny: 1});

  // ---------- side street facade (left) ----------
  for (const z of [7.4, 10.7, 14.0]) {
    for (let f = 0; f < 3; f++) {
      const d = f * PISO;
      ventana('izq', z, z + 1.6, 4.4 + d, 6.0 + d, 0.5, {vidrio: VID, marco: PIZ, grosor: 0.14, nx: 2, ny: 1});
    }
    ventana('izq', z, z + 1.6, 1.4, 3.05, 0.5, {vidrio: VOSC, marco: NEGRO, grosor: 0.1, nx: 2, ny: 1});
  }
  ventana('izq', 8, 14.5, 0.12, 0.6, 0.5, {vidrio: 0x1d2022, marco: NEGRO, nx: 6, ny: 1});
  // stair strip with diamond bracing
  caja(0.42, 0.6, 3.3, 13.1, 17.7, 20.9, 'liso', AZUL2);
  for (let f = 0; f < 3; f++) {
    const y0 = 3.95 + f * PISO, y1 = y0 + 2.15, za = 17.95, zb = 20.65;
    ventana('izq', za, zb, y0, y1, 0.42, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
    const zm = (za + zb) / 2, ym = (y0 + y1) / 2, x = 0.35, g = 0.09;
    const barra = (z0, h0, z1, h1) =>
      cuad([x, h0 - g, z0], [x, h0 + g, z0], [x, h1 + g, z1], [x, h1 - g, z1], 'liso', 0xc3cfd1);
    barra(za, ym, zm, y1 - g);
    barra(zm, y1 - g, zb, ym);
    barra(za, ym, zm, y0 + g);
    barra(zm, y0 + g, zb, ym);
  }
  // entrance
  caja(0.4, 0.6, 0, 3.0, 17.7, 18.0, 'liso', AZUL2);
  caja(0.4, 0.6, 0, 3.0, 20.6, 20.9, 'liso', AZUL2);
  ventana('izq', 18.0, 20.6, 0.05, 2.9, 0.5, {vidrio: VOSC, marco: NEGRO, nx: 3, ny: 1});
  caja(0.05, 0.6, 3.0, 3.25, 17.4, 21.2, 'liso', PIZ);
  cuad([0.05, 3.0, 17.4], [0.6, 3.0, 17.4], [0.6, 3.0, 21.2], [0.05, 3.0, 21.2], 'liso', PIZ);
  // rear part of the side facade
  for (const z of [22.2, 25.0, 27.8]) {
    for (let f = 0; f < 3; f++) {
      const d = f * PISO;
      ventana('izq', z, z + 1.3, 4.4 + d, 6.0 + d, 0.5, {vidrio: VID, marco: PIZ, grosor: 0.12, nx: 2, ny: 1});
    }
  }
  ventana('izq', 23.5, 26.5, 1.5, 2.1, 0.5, {vidrio: VOSC, marco: NEGRO, nx: 3, ny: 1});

  // ---------- back ----------
  for (let f = 0; f < 4; f++) {
    const y = 1.55 + f * PISO + (f > 0 ? 0.15 : 0);
    for (const x of [2.0, 5.3, 8.6, 11.9]) {
      ventana('fondo', x, x + 1.9, y, y + 1.55, 32.6, {vidrio: VID, marco: PIZ, grosor: 0.1, nx: 2, ny: 1});
    }
    ventana('fondo', 15.8, 17.2, y, y + 1.55, 28.6, {vidrio: VID, marco: PIZ, grosor: 0.1, nx: 2, ny: 1});
  }

  // ---------- fifth floor and roof ----------
  techo(0.75, 3.7, 0.65, 6.4, 12.77, 'concreto', 0x9a8a7c);
  techo(11.8, 17.85, 0.8, 6.9, 12.92, 'concreto', 0x9a8a7c);
  techo(0.7, 17.85, 6.7, 28.4, 12.72, 'concreto', 0x8e8a84);
  techo(1.1, 14.8, 28.4, 32.4, 12.72, 'concreto', 0x8e8a84);
  // penthouse body
  caja(3.7, 11.6, 12.4, 14.9, 1.5, 22, 'ladrillo', LAD);
  techo(3.9, 11.4, 1.7, 21.8, 14.92, 'concreto', 0x85807a);
  // brick shoulder beside the glazed room
  caja(3.7, 4.75, 12.4, 13.5, 0.4, 1.5, 'ladrillo', LAD);
  // glazed room over the bay
  caja(4.75, 8.5, 12.4, 14.4, 0.5, 1.5, 'liso', NEGRO);
  ventana('frente', 4.8, 8.45, 12.45, 14.35, 0.5, {vidrio: VOSC, marco: NEGRO, nx: 5, ny: 2});
  ventana('izq', 0.55, 1.45, 13.5, 14.35, 4.75, {vidrio: VOSC, marco: NEGRO, nx: 1, ny: 1});
  ventana('der', 0.55, 1.45, 12.45, 14.35, 8.5, {vidrio: VOSC, marco: NEGRO, nx: 1, ny: 2});
  inclinado(4.6, 8.65, 14.4, 0.3, 14.88, 1.55, 'metal', 0x4b4d50);
  caja(4.6, 8.65, 14.32, 14.42, 0.3, 0.52, 'metal', NEGRO);
  // strip window over the recess
  ventana('frente', 8.7, 11.4, 12.7, 13.6, 1.5, {vidrio: VID, marco: NEGRO, nx: 6, ny: 1});
  // glazing towards the corner terrace
  ventana('izq', 2.2, 5.9, 12.8, 14.6, 3.7, {vidrio: VOSC, marco: NEGRO, nx: 4, ny: 1});

  // sloped metal roof rising from the side street
  cuad([3.0, 14.1, 6.5], [7.5, 15.9, 6.5], [7.5, 15.9, 17], [3.0, 14.1, 17], 'metal', GRIS);
  for (const z of [6.5, 17]) {
    cuad([3.0, 12.7, z], [7.5, 12.7, z], [7.5, 15.9, z], [3.0, 14.1, z], 'ladrillo', LAD);
    cuad([1.7, 12.7, z], [3.0, 12.7, z], [3.0, 14.1, z], [1.7, 13.2, z], 'liso', AZUL);
  }
  cuad([7.5, 14.85, 6.5], [7.5, 14.85, 17], [7.5, 15.9, 17], [7.5, 15.9, 6.5], 'ladrillo', LAD);
  for (let i = 1; i < 14; i++) {
    const z = 6.5 + i * 0.75;
    cuad([3.0, 14.14, z], [7.5, 15.94, z], [7.5, 15.94, z + 0.07], [3.0, 14.14, z + 0.07], 'metal', 0x66686c);
  }
  // pale blue slanted apron below it
  cuad([1.7, 13.2, 6.5], [3.0, 14.1, 6.5], [3.0, 14.1, 17], [1.7, 13.2, 17], 'liso', 0xb4c6cb);
  cuad([1.7, 12.7, 6.5], [1.7, 13.2, 6.5], [1.7, 13.2, 17], [1.7, 12.7, 17], 'liso', AZUL);
  baranda('izq', 6.8, 14, 12.7, 0.6, {alto: 0.8, color: NEGRO, cada: 0.6});

  // slanted brick crests
  const cresta = (x0, x1, z0, z1, ya, yb) => {
    const y = 12.65;
    for (const x of [x0, x1])
      cuad([x, y, z0], [x, y, z1], [x, yb, z1], [x, ya, z0], 'ladrillo', LAD);
    cuad([x0, y, z0], [x1, y, z0], [x1, ya, z0], [x0, ya, z0], 'ladrillo', LAD);
    cuad([x0, y, z1], [x1, y, z1], [x1, yb, z1], [x0, yb, z1], 'ladrillo', LAD);
    cuad([x0, ya, z0], [x1, ya, z0], [x1, yb, z1], [x0, yb, z1], 'ladrillo', LAD2);
  };
  cresta(0.5, 3.4, 14.2, 17.7, 12.9, 14.7);
  cresta(0.5, 3.6, 20.9, 24.0, 14.3, 12.9);
  cresta(0.5, 3.6, 27.0, 31.0, 13.7, 12.9);
  cresta(13.4, 18.05, 7.0, 13.0, 14.7, 13.8);
  ventana('frente', 14.4, 17.0, 13.0, 14.3, 7.0, {vidrio: VOSC, marco: NEGRO, nx: 3, ny: 1});

  // chimneys
  const chimenea = (x0, x1, z0, z1, y1) => {
    caja(x0, x1, 14.85, y1, z0, z1, 'ladrillo', LAD);
    caja(x0 - 0.08, x1 + 0.08, y1, y1 + 0.12, z0 - 0.08, z1 + 0.08, 'concreto', 0x8a6a58);
  };
  chimenea(8.7, 10.0, 3.0, 4.3, 16.2);
  chimenea(4.3, 5.3, 4.6, 5.6, 15.7);
  chimenea(9.0, 10.2, 18.0, 19.2, 16.0);
  // metal cowl beside the right-hand terrace
  caja(12.1, 12.25, 12.9, 13.6, 1.6, 1.75, 'metal', NEGRO);
  caja(11.75, 12.6, 13.6, 13.7, 1.25, 2.1, 'metal', NEGRO);

  // terracotta pots and planters on the terraces
  const maceta = (x, z, h) => {
    caja(x - 0.2, x + 0.2, 12.7, 13.15, z - 0.2, z + 0.2, 'liso', 0xa8583c);
    caja(x - 0.3, x + 0.3, 13.15, 13.15 + h * 0.6, z - 0.3, z + 0.3, 'liso', 0x4d5f35);
    caja(x - 0.18, x + 0.18, 13.15 + h * 0.6, 13.15 + h, z - 0.2, z + 0.16, 'liso', 0x5d7040);
  };
  maceta(1.0, 0.9, 1.1);
  maceta(2.0, 0.85, 0.8);
  maceta(3.0, 0.85, 1.2);
  maceta(1.0, 2.1, 0.9);
  maceta(1.0, 3.3, 1.2);
  maceta(1.0, 4.5, 0.8);
  maceta(1.0, 5.7, 1.0);
  for (let i = 0; i < 9; i++) {
    const x = 13.4 + i * 0.5;
    caja(x, x + 0.46, 12.88, 13.2 + (i * 3 % 4) * 0.12, 0.72, 1.3 + (i % 3) * 0.1, 'liso', i % 2 ? 0x66703a : 0x55642f);
  }
}
