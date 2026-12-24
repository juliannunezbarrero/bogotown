export const medidas = { ancho: 13.5, fondo: 15.5, alto: 16 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa39b8c, CON2 = 0x8f887b, CON3 = 0x6f695f, NEG = 0x17181b;
  const VID = 0x46525a, VOSC = 0x252c31, BLIND = 0xcfd2cf, MAR = 0x1b1c1e;
  const G = 0.8;      // front glass plane, recessed behind the slab edges
  const S = 12.9;     // right side glass plane
  const pisos = [[4.2, 6.5], [7.3, 9.6], [10.4, 12.7]];

  // ---------- massing ----------
  caja(0.25, S, 3.5, 13.2, G, 11.3, 'concreto', CON2);
  caja(2.2, 12.6, 0, 3.5, 1.0, 11.3, 'liso', 0x2a2a2b);
  caja(0.25, 2.2, 0, 3.5, 2.4, 11.3, 'liso', 0x2a2a2b);
  caja(0.25, 8.9, 0, 13.3, 11.3, 15.35, 'concreto', CON);
  // left party wall and the double blade at the front
  caja(0.03, 0.27, 0, 14.0, 0.3, 15.35, 'concreto', CON);
  caja(0.27, 0.55, 0, 13.6, 0.5, 2.4, 'concreto', CON2);
  for (let k = 1; k < 5; k++) pano('izq', 0.3, 15.35, k * 2.8, k * 2.8 + 0.04, 0.01, 'liso', CON3);
  for (let k = 1; k < 4; k++) pano('izq', k * 3.9, k * 3.9 + 0.04, 0, 14, 0.01, 'liso', CON3);

  // ---------- double slab edges with shadow groove ----------
  const banda = (y0, y1) => {
    const m = (y0 + y1) / 2;
    caja(0.5, 13.35, y0, m - 0.06, 0, 11.2, 'concreto', CON);
    caja(0.6, 13.15, m - 0.06, m + 0.06, 0.22, 11.15, 'concreto', CON3);
    caja(0.5, 13.35, m + 0.06, y1, 0, 11.2, 'concreto', CON);
  };
  banda(3.5, 4.2);
  banda(6.5, 7.3);
  banda(9.6, 10.4);
  banda(12.7, 13.35);

  // concrete cheeks closing each storey frame
  for (const [a, b] of pisos) {
    caja(0.5, 0.9, a, b, 0.06, G + 0.05, 'concreto', CON2);
    caja(12.92, 13.33, a, b, 0.06, 0.55, 'concreto', CON2);
    caja(S - 0.05, 13.33, a, b, 10.5, 10.8, 'concreto', CON2);
  }
  // rear blades of the side facade
  caja(12.6, 13.4, 0, 15.9, 11.05, 11.35, 'concreto', CON);
  caja(12.6, 13.2, 0, 15.6, 10.8, 11.05, 'concreto', CON2);

  // ---------- main facade, upper storeys ----------
  const oMain = {marco: MAR, grosor: 0.08, saliente: 0.08};
  const v = (a0, a1, y0, y1, vidrio, extra) =>
    ventana('frente', a0, a1, y0, y1, G, Object.assign({}, oMain, {vidrio}, extra || {}));
  pisos.forEach(([a, b], i) => {
    // dark structural mullion pairs
    caja(4.96, 5.08, a, b, G - 0.16, G + 0.02, 'metal', MAR);
    caja(5.48, 5.6, a, b, G - 0.16, G + 0.02, 'metal', MAR);
    caja(9.44, 9.56, a, b, G - 0.16, G + 0.02, 'metal', MAR);
    caja(10.02, 10.14, a, b, G - 0.16, G + 0.02, 'metal', MAR);
    if (i === 0) {
      v(0.9, 2.45, a, b, VOSC);
      v(2.45, 4.96, a, b, BLIND);
      v(5.08, 5.48, a, b, VOSC);
      v(5.6, 6.55, a, b, VID);
      v(6.55, 9.44, a, b, BLIND);
      pano('frente', 5.7, 6.5, a + 1.25, b - 0.1, G - 0.06, 'liso', BLIND);
      pano('frente', 6.65, 9.34, a + 0.1, a + 0.55, G - 0.06, 'vidrio', VID);
      v(9.56, 10.02, a, b, BLIND);
      v(10.14, 12.85, a, b, BLIND, {nx: 2});
    } else if (i === 1) {
      v(0.9, 2.9, a, b, VOSC);
      v(2.9, 4.96, a, b, 0x6d6c66);
      v(5.08, 5.48, a, b, VID);
      v(5.6, 9.44, a, b, VID);
      v(9.56, 10.02, a, b, VID);
      v(10.14, 12.85, a, b, VID);
    } else {
      v(0.9, 2.45, a, b, VID);
      v(2.45, 4.96, a, b, BLIND, {nx: 2});
      v(5.08, 5.48, a, b, VOSC);
      v(5.6, 6.65, a, b, VID);
      v(6.65, 9.44, a, b, BLIND, {nx: 2});
      v(9.56, 10.02, a, b, VID);
      v(10.14, 12.85, a, b, 0x5c6a73);
      pano('frente', 10.24, 12.75, b - 0.5, b - 0.45, G - 0.07, 'metal', MAR);
    }
  });

  // third-storey vinyl graphics
  const zp = G - 0.06;
  aviso('frente', 3.95, 4.85, 8.75, 9.2, zp, 'AQUÍ', {fondo: 0x6d6c66, tinta: 0xf0f0ea});
  aviso('frente', 3.95, 4.85, 8.3, 8.75, zp, 'VIVE', {fondo: 0x6d6c66, tinta: 0xc9a63a});
  aviso('frente', 3.95, 4.85, 7.95, 8.3, zp, 'EL DISEÑO', {fondo: 0x6d6c66, tinta: 0xd8b84a});
  aviso('frente', 3.95, 4.85, 7.6, 7.95, zp, 'EN BOGOTÁ', {fondo: 0x6d6c66, tinta: 0xf0f0ea});
  const tiras = [[6.3, 6.75, 0x3f7f9c], [6.75, 7.3, 0x86aebb], [7.3, 7.5, 0x23303a], [7.5, 8.05, 0xd59b3c],
    [8.05, 8.5, 0x2c5a4c], [8.5, 9.34, 0x3d7a5c]];
  for (const [x0, x1, c] of tiras) pano('frente', x0, x1, 7.95, 9.5, zp, 'liso', c);
  cuad([6.4, 8.1, zp - 0.02], [6.75, 8.1, zp - 0.02], [7.25, 9.4, zp - 0.02], [6.95, 9.4, zp - 0.02], 'liso', 0xb8482f);
  cuad([8.6, 8.5, zp - 0.02], [9.0, 8.3, zp - 0.02], [9.28, 8.9, zp - 0.02], [8.85, 9.3, zp - 0.02], 'liso', 0xd8cdb8);
  cuad([8.7, 8.65, zp - 0.03], [8.95, 8.5, zp - 0.03], [9.1, 8.8, zp - 0.03], [8.85, 8.95, zp - 0.03], 'liso', 0xb93a2c);
  const rojo = [0xc2452f, 0xb93c2c, 0xcf5a34, 0x4f8a4b, 0xc2452f, 0xc9502f];
  for (let k = 0; k < 6; k++) {
    const x = 5.72 + k * 0.61, d = (k % 2) * 0.08;
    pano('frente', x, x + 0.54, 7.42 + d, 7.94 + d, zp - 0.02, 'liso', rojo[k]);
    pano('frente', x + 0.17, x + 0.37, 7.5 + d, 7.78 + d, zp - 0.035, 'liso', 0x2a2524);
  }
  pano('frente', 10.25, 10.85, 7.42, 7.95, zp, 'liso', 0xc2452f);
  pano('frente', 10.45, 10.65, 7.5, 7.78, zp - 0.02, 'liso', 0x2a2524);
  pano('frente', 10.25, 10.85, 7.98, 9.3, zp, 'liso', 0x8c9a8d);
  cuad([10.85, 7.5, zp], [11.5, 7.5, zp], [11.25, 9.3, zp], [10.85, 9.3, zp], 'liso', 0x3a7d86);
  cuad([10.9, 8.3, zp - 0.02], [11.3, 8.1, zp - 0.02], [11.2, 8.9, zp - 0.02], [10.9, 9.1, zp - 0.02], 'liso', 0xcf7a3c);

  // ---------- corner sign: TS + TRUE. ----------
  caja(10.3, 13.46, 4.1, 7.1, -0.15, 0.15, 'liso', NEG);
  caja(13.2, 13.46, 4.1, 7.1, 0.1, 2.7, 'liso', NEG);
  caja(10.75, 13.1, 3.2, 4.12, -0.12, 0.15, 'liso', NEG);
  const logo = (P) => {
    const q = (pts, c) => {
      const r = pts.map(([px, py]) => P((px - 540) / 157, 7.1 - (py - 390) / 50));
      cuad(r[0], r[1], r[2], r[3], 'liso', c);
    };
    q([[562, 415], [627, 415], [610, 434], [562, 434]], 0x3a9fb5);
    q([[580, 434], [602, 434], [602, 470], [580, 470]], 0x35a39f);
    q([[580, 470], [602, 470], [602, 508], [580, 508]], 0x55b79a);
    q([[627, 411], [655, 411], [668, 430], [612, 431]], 0xc93a55);
    q([[610, 434], [634, 434], [628, 454], [610, 462]], 0xe07b3a);
    q([[610, 454], [656, 454], [648, 472], [610, 472]], 0xeda23e);
    q([[656, 454], [668, 466], [668, 490], [648, 472]], 0xe9b64a);
    q([[648, 472], [668, 490], [655, 507], [646, 489]], 0xf0bd4c);
    q([[610, 489], [646, 489], [655, 507], [622, 507]], 0xeba63f);
  };
  logo((u, y) => [10.3 + u * 3.16, y, -0.175]);
  logo((u, y) => [13.485, y, -0.05 + u * 2.65]);
  aviso('frente', 11.15, 12.75, 3.3, 3.85, -0.14, 'TRUE.', {fondo: NEG, tinta: 0xf4f4f4});
  pano('frente', 11.2, 12.45, 3.91, 3.97, -0.14, 'liso', 0xf4f4f4);

  // ---------- ground floor, main street ----------
  const Z = 1.0;
  caja(2.2, 12.6, 0, 0.22, 0.92, 1.1, 'liso', 0x141517);
  const og = {marco: MAR, grosor: 0.06, saliente: 0.06};
  const esc = [2.2, 3.7, 5.1];
  for (let k = 0; k < 2; k++) {
    ventana('frente', esc[k], esc[k + 1], 0.22, 2.65, Z, Object.assign({vidrio: VOSC}, og));
    ventana('frente', esc[k], esc[k + 1], 2.65, 3.5, Z, Object.assign({vidrio: 0x2f383d}, og));
  }
  const der = [7.7, 9.6, 11.2, 12.6];
  for (let k = 0; k < 3; k++) {
    ventana('frente', der[k], der[k + 1], 0.22, 2.65, Z, Object.assign({vidrio: VOSC}, og));
    ventana('frente', der[k], der[k + 1], 2.65, 3.5, Z, Object.assign({vidrio: 0x2f383d}, og));
  }
  ventana('frente', 5.1, 7.7, 2.75, 3.5, Z, Object.assign({vidrio: 0x2f383d}, og));
  aviso('frente', 5.5, 6.9, 2.92, 3.32, Z - 0.07, 'TIENDA', {fondo: 0x2f383d, tinta: 0xdfe3e3});
  // entrance portal in dark red-brown
  const POR = 0x43231f;
  caja(5.1, 5.35, 0, 2.75, 0.8, 1.05, 'metal', POR);
  caja(7.45, 7.7, 0, 2.75, 0.8, 1.05, 'metal', POR);
  caja(5.1, 7.7, 2.62, 2.78, 0.8, 1.05, 'metal', POR);
  ventana('frente', 5.35, 6.4, 0.02, 2.62, Z, {vidrio: 0x15181a, marco: MAR, grosor: 0.05});
  ventana('frente', 6.4, 7.45, 0.02, 2.62, Z, {vidrio: 0x20272a, marco: MAR, grosor: 0.05});
  for (const x of [5.5, 6.85]) {
    caja(x, x + 0.05, 0, 1.55, 0.9, 1.0, 'liso', 0xc9cdca);
    caja(x + 0.28, x + 0.33, 0, 1.55, 0.9, 1.0, 'liso', 0xc9cdca);
    caja(x, x + 0.33, 1.5, 1.55, 0.9, 1.0, 'liso', 0xc9cdca);
  }
  // window display: figure in striped jersey
  const zd = Z - 0.055;
  pano('frente', 3.85, 5.0, 0.6, 2.4, zd, 'liso', 0x7fa3bf);
  cuad([3.88, 0.62, zd - 0.015], [4.97, 0.62, zd - 0.015], [4.85, 1.65, zd - 0.015], [4.2, 1.75, zd - 0.015], 'liso', 0x22242c);
  cuad([3.92, 1.0, zd - 0.025], [4.92, 0.85, zd - 0.025], [4.9, 1.05, zd - 0.025], [3.98, 1.22, zd - 0.025], 'liso', 0xd9dade);
  cuad([4.05, 1.4, zd - 0.025], [4.88, 1.28, zd - 0.025], [4.86, 1.48, zd - 0.025], [4.15, 1.6, zd - 0.025], 'liso', 0xd9dade);
  pano('frente', 4.4, 4.75, 1.68, 2.08, zd - 0.02, 'liso', 0xb98a72);
  pano('frente', 4.35, 4.82, 2.05, 2.3, zd - 0.03, 'liso', 0x9c3338);
  // right display
  pano('frente', 8.0, 9.1, 1.2, 2.45, zd, 'liso', 0x9dbdd6);
  pano('frente', 8.0, 9.1, 1.2, 1.5, zd - 0.01, 'liso', 0xd4dadd);
  pano('frente', 11.45, 12.2, 0.3, 2.6, zd, 'liso', 0xa59d8a);
  // recessed bay at the left
  ventana('frente', 0.6, 2.15, 0.1, 2.5, 2.4, {vidrio: VOSC, marco: MAR, nx: 2});
  ventana('frente', 0.6, 2.15, 2.5, 3.4, 2.4, {vidrio: VOSC, marco: MAR, nx: 2});
  ventana('izq', 1.1, 2.3, 0.1, 3.4, 2.2, {vidrio: VOSC, marco: MAR});
  // small blade sign
  caja(1.0, 1.08, 2.75, 3.52, 0.1, 0.6, 'liso', NEG);
  aviso('izq', 0.12, 0.58, 2.95, 3.3, 0.98, 'TRUE', {fondo: NEG, tinta: 0xf4f4f4});

  // ---------- right side facade ----------
  const w = (z0, z1, y0, y1, vidrio, nx) =>
    ventana('der', z0, z1, y0, y1, S, {vidrio, marco: MAR, grosor: 0.08, saliente: 0.08, nx: nx || 1});
  const celosia = (z0, z1, y0, y1) => {
    w(z0, z1, y0, y1, VOSC, 3);
    for (let k = 0; k <= 3; k++) {
      const z = z0 + (z1 - z0 - 0.08) * k / 3;
      caja(S - 0.02, 13.2, y0, y1, z, z + 0.08, 'metal', 0x77766f);
    }
    for (let k = 0; k < 9; k++) {
      const y = y0 + 0.12 + k * (y1 - y0 - 0.2) / 9;
      caja(13.02, 13.22, y, y + 0.06, z0, z1, 'metal', 0x9a978e);
    }
  };
  pisos.forEach(([a, b], i) => {
    w(0.6, 2.9, a, b, VID);
    if (i === 1) {
      w(3.0, 5.9, a, b, VID);
      caja(S - 0.02, 13.05, a, b, 5.9, 6.4, 'metal', 0x3a3c3d);
      w(6.4, 10.5, a, b, 0x55646e);
    } else {
      celosia(3.0, 7.2, a, b);
      caja(S - 0.02, 13.05, a, b, 7.2, 7.4, 'metal', MAR);
      w(7.4, 10.5, a, b, 0x4b5b68);
    }
  });
  aviso('der', 4.2, 5.4, 8.75, 9.05, 12.97, 'AQUÍ VIVE', {fondo: VID, tinta: 0xc9a63a});
  aviso('der', 4.2, 5.4, 8.45, 8.75, 12.97, 'EL DISEÑO', {fondo: VID, tinta: 0xd8b84a});
  cuad([12.98, 7.5, 4.4], [12.98, 7.5, 5.4], [12.98, 8.1, 5.3], [12.98, 8.2, 4.6], 'liso', 0xcdb044);
  // university sign
  caja(13.15, 13.4, 4.95, 6.15, 3.2, 6.6, 'liso', NEG);
  aviso('der', 3.4, 6.4, 5.7, 6.05, 13.42, 'Universitaria', {fondo: NEG, tinta: 0xe6e6e6});
  aviso('der', 3.3, 6.5, 5.02, 5.7, 13.42, 'CINCO', {fondo: NEG, tinta: 0xffffff});
  // side ground floor
  const X = 12.6;
  caja(12.5, 12.68, 0, 0.22, 1.0, 10.8, 'liso', 0x141517);
  for (const [z0, z1] of [[1.0, 2.8], [2.8, 4.6], [4.6, 6.4]]) {
    ventana('der', z0, z1, 0.22, 2.65, X, {vidrio: VOSC, marco: MAR});
    ventana('der', z0, z1, 2.65, 3.5, X, {vidrio: 0x2f383d, marco: MAR});
  }
  caja(12.5, 13.1, 0, 3.52, 6.5, 7.3, 'concreto', CON);
  ventana('der', 7.4, 9.2, 0.05, 3.4, X, {vidrio: VOSC, marco: 0x2c2220, nx: 2, ny: 2});
  caja(12.5, 12.72, 0, 3.5, 9.2, 10.8, 'liso', NEG);
  aviso('der', 9.35, 10.65, 2.0, 2.4, 12.74, 'AQUÍ', {fondo: NEG, tinta: 0xf0f0ea});
  aviso('der', 9.35, 10.65, 1.6, 2.0, 12.74, 'VIVE', {fondo: NEG, tinta: 0xc9a63a});
  aviso('der', 9.35, 10.65, 1.25, 1.6, 12.74, 'EL DISEÑO', {fondo: NEG, tinta: 0xd8b84a});
  aviso('der', 9.35, 10.65, 0.9, 1.25, 12.74, 'EN BOGOTÁ', {fondo: NEG, tinta: 0xf0f0ea});

  // ---------- back (inferred) ----------
  const niveles = [[1.0, 2.7], [4.6, 6.2], [7.7, 9.3], [10.8, 12.4]];
  niveles.forEach(([a, b], i) => {
    if (i === 0) {
      caja(1.2, 2.3, 0, 2.3, 15.3, 15.38, 'metal', 0x4a4b4c);
      ventana('fondo', 4.8, 8.0, a, b, 15.35, {vidrio: VID, marco: MAR, nx: 3, saliente: 0.04});
    } else {
      ventana('fondo', 1.0, 4.0, a, b, 15.35, {vidrio: VID, marco: MAR, nx: 3, saliente: 0.04});
      ventana('fondo', 4.8, 8.0, a, b, 15.35, {vidrio: VID, marco: MAR, nx: 3, saliente: 0.04});
      ventana('der', 12.2, 14.6, a, b, 8.9, {vidrio: VID, marco: MAR, nx: 2});
      ventana('fondo', 9.5, 12.2, a, b, 11.3, {vidrio: VID, marco: MAR, nx: 2, saliente: 0.05});
    }
  });

  // ---------- roof ----------
  techo(0.6, 13.2, 0.2, 11.1, 13.37, 'liso', 0x77756f);
  techo(0.3, 8.8, 11.2, 15.25, 13.34, 'liso', 0x77756f);
  caja(0.5, 13.35, 13.3, 13.55, 0, 0.18, 'concreto', CON);
  caja(13.17, 13.35, 13.3, 13.55, 0.18, 11.1, 'concreto', CON);
  caja(0.25, 8.9, 13.25, 13.55, 15.17, 15.35, 'concreto', CON);
  caja(8.72, 8.9, 13.25, 13.55, 11.2, 15.2, 'concreto', CON);
  // set-back stair / top room at the rear right
  caja(8.6, 12.9, 13.3, 15.6, 4.6, 10.9, 'concreto', CON2);
  caja(8.4, 13.2, 15.55, 15.85, 4.3, 11.1, 'concreto', CON);
  techo(8.5, 13.1, 4.4, 11.0, 15.87, 'liso', 0x77756f);
  caja(12.8, 13.2, 13.3, 15.6, 4.35, 4.65, 'concreto', CON);
  ventana('der', 4.9, 7.6, 13.6, 15.45, 12.9, {vidrio: VID, marco: MAR, nx: 2});
  ventana('der', 7.8, 10.5, 13.6, 15.45, 12.9, {vidrio: VID, marco: MAR, nx: 2});
  ventana('frente', 9.2, 12.5, 13.6, 15.4, 4.6, {vidrio: VID, marco: MAR, nx: 3});
  caja(3.0, 4.4, 13.3, 14.1, 8.0, 9.2, 'metal', 0x9b9d9c);
  // floodlights on arms along the front edge
  for (const x of [1.6, 5.0, 8.6, 11.6]) {
    caja(x, x + 0.05, 13.5, 14.0, 0.05, 0.1, 'metal', 0x3a3a3a);
    caja(x, x + 0.05, 13.95, 14.0, -0.6, 0.1, 'metal', 0x3a3a3a);
    caja(x - 0.12, x + 0.17, 13.86, 14.06, -0.75, -0.55, 'metal', 0x2c2d2e);
  }
}
