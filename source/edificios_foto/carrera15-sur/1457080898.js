export const medidas = { ancho: 29.9, fondo: 12.9, alto: 12.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcdc1a6, CREMA2 = 0xc2b699, ROSA = 0x9b8681, GRIS = 0x7e8376, GRIS2 = 0x6b7064;
  const BLANCO = 0xe4e4de, VID = 0x5d6a70, OSC = 0x2b3134, TECHO = 0x55524d, CORN = 0xa9a99d;
  const X0 = 0.1, X1 = 29.7, PB = 3.2, TOP = 11.3;
  const sills = [4.4, 7.08, 9.75];
  const HV = 1.4;

  // block sticking out s metres from a wall plane
  function blk(cara, a0, a1, y0, y1, p, s, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p + 0.02, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + s, mat, col);
    else if (cara === 'izq') caja(p - s, p + 0.02, y0, y1, a0, a1, mat, col);
    else caja(p - 0.02, p + s, y0, y1, a0, a1, mat, col);
  }

  // ---------- MASSING ----------
  caja(X0, X1, PB, TOP, 0, 7.1, 'concreto', CREMA);
  caja(X0, X1, 0, PB, 0.4, 7.1, 'concreto', 0xc9c4b6);
  caja(1.8, 19.8, 0, TOP, 7.1, 9.6, 'concreto', CREMA2);
  caja(19.8, X1, 0, TOP, 7.1, 9.85, 'concreto', CREMA2);
  caja(1.8, 5.7, 0, 11.0, 9.6, 12.65, 'concreto', CREMA2);
  caja(10.45, 19.75, 0, TOP, 9.6, 12.75, 'concreto', CREMA2);

  // ---------- WINDOW TYPES ----------
  function triple(cara, a0, a1, y0, p, vid){
    const w = a1 - a0, y1 = y0 + HV, s = w * 0.25;
    ventana(cara, a0, a1, y0, y1, p, {vidrio: vid, marco: BLANCO, grosor: 0.07, saliente: 0.06});
    blk(cara, a0 + s - 0.035, a0 + s + 0.035, y0, y1, p, 0.06, 'metal', BLANCO);
    blk(cara, a1 - s - 0.035, a1 - s + 0.035, y0, y1, p, 0.06, 'metal', BLANCO);
    blk(cara, a0, a0 + s, y1 - 0.4, y1 - 0.34, p, 0.055, 'metal', BLANCO);
    blk(cara, a1 - s, a1, y1 - 0.4, y1 - 0.34, p, 0.055, 'metal', BLANCO);
  }
  function columna(cara, a0, a1, p, k){
    const vids = [VID, 0x7b858a, 0x98a0a2];
    const pan = [[PB, sills[0]], [sills[0] + HV, sills[1]], [sills[1] + HV, sills[2]]];
    for (let i = 0; i < 3; i++){
      blk(cara, a0 - 0.05, a1 + 0.05, pan[i][0], pan[i][1], p, 0.03, 'concreto', ROSA);
      triple(cara, a0, a1, sills[i], p, vids[(i + k) % 3]);
      blk(cara, a0 - 0.05, a1 + 0.05, sills[i] - 0.06, sills[i], p, 0.08, 'liso', 0xb9b3a4);
    }
  }
  function chica(cara, a0, a1, y0, y1, p, s){
    const g = 0.15;
    blk(cara, a0, a1, y0, y0 + g, p, s, 'liso', GRIS);
    blk(cara, a0, a1, y1 - g, y1, p, s, 'liso', GRIS);
    blk(cara, a0, a0 + g, y0 + g, y1 - g, p, s, 'liso', GRIS);
    blk(cara, a1 - g, a1, y0 + g, y1 - g, p, s, 'liso', GRIS);
    ventana(cara, a0 + g, a1 - g, y0 + g, y1 - g, p, {vidrio: 0x78838a, marco: BLANCO, nx: 2, ny: 1, saliente: 0.05});
  }

  // ---------- MAIN FACADE: window columns ----------
  columna('frente', 0.8, 3.5, 0, 2);
  columna('frente', 4.85, 7.5, 0, 1);
  columna('frente', 22.4, 25.05, 0, 0);
  columna('frente', 26.35, 29.05, 0, 1);
  for (let i = 0; i < 3; i++){
    chica('frente', 8.2, 9.45, sills[i] - 0.02, sills[i] + 1.33, 0, 0.22);
    chica('frente', 20.45, 21.7, sills[i] - 0.02, sills[i] + 1.33, 0, 0.22);
  }

  // ---------- CENTRAL BALCONY BODY ----------
  const B0 = 9.6, B1 = 20.3;
  const bases = [3.25, 5.95, 8.65];
  for (let i = 0; i < 3; i++){
    const b = bases[i];
    // stepped slab and parapet
    caja(B0 + 0.18, B1 - 0.18, b, b + 0.32, -0.75, 0.02, 'liso', GRIS2);
    caja(B0, B1, b + 0.3, b + 0.95, -0.95, -0.8, 'liso', GRIS);
    caja(B0, B0 + 0.15, b + 0.3, b + 0.95, -0.8, 0.02, 'liso', GRIS);
    caja(B1 - 0.15, B1, b + 0.3, b + 0.95, -0.8, 0.02, 'liso', GRIS);
    caja(B0 + 0.15, B1 - 0.15, b + 0.3, b + 0.36, -0.8, 0.02, 'concreto', GRIS2);
    caja(B0 - 0.03, B1 + 0.03, b + 0.93, b + 0.99, -0.99, -0.78, 'liso', 0x8f9487);
    // small spotlights
    for (const lx of [10.5, 15, 19.5]) caja(lx, lx + 0.18, b + 0.38, b + 0.5, -1.06, -0.94, 'metal', 0x2c2c2a);
    // two wide window groups
    const y0 = b + 0.7, y1 = sills[i] + HV + 0.03, yb = sills[i] + 0.12;
    for (const g of [[10.35, 14.7], [15.4, 19.75]]){
      const w = g[1] - g[0];
      ventana('frente', g[0], g[1], y0, y1, 0, {vidrio: i === 2 ? 0x7d878b : VID, marco: BLANCO, grosor: 0.08, saliente: 0.07});
      const f = [0.14, 0.43, 0.57, 0.86];
      for (const q of f) caja(g[0] + q * w - 0.04, g[0] + q * w + 0.04, y0, y1, -0.07, 0.02, 'metal', BLANCO);
      caja(g[0], g[1], yb, yb + 0.07, -0.065, 0.02, 'metal', BLANCO);
      for (const q of [[0, 0.14], [0.43, 0.57], [0.86, 1]])
        caja(g[0] + q[0] * w, g[0] + q[1] * w, y1 - 0.4, y1 - 0.34, -0.065, 0.02, 'metal', BLANCO);
    }
  }
  // planter greenery on the first balcony
  for (let k = 0; k < 17; k++){
    const x = 9.95 + k * 0.59, h = 0.16 + ((k * 7) % 5) * 0.05;
    caja(x, x + 0.44, 3.6, 4.2 + h, -0.8, -0.45, 'liso', k % 3 === 0 ? 0x5c7040 : (k % 3 === 1 ? 0x3f5532 : 0x4b6338));
  }
  // Notaria 8 sign on the lowest parapet
  caja(15.8, 18.85, 3.42, 4.18, -1.03, -0.94, 'liso', 0xe9e9e6);
  aviso('frente', 15.83, 18.82, 3.45, 4.15, -1.05, 'Notaría 8', {fondo: 0xefefec, tinta: 0x1b1b1b});

  // vertical sign, one letter per cell
  caja(25.27, 26.13, 3.3, 8.6, -0.1, 0.02, 'liso', 0xb4c9c8);
  const letras = ['N', 'o', 't', 'a', 'r', 'í', 'a', '8'];
  const lh = 5.2 / 8;
  for (let i = 0; i < 8; i++)
    aviso('frente', 25.3, 26.1, 8.55 - (i + 1) * lh, 8.55 - i * lh, -0.12, letras[i], {fondo: 0xb4c9c8, tinta: 0x17201f});

  // ---------- CORNICE AND ROOF ----------
  caja(X0 - 0.1, B0, TOP - 0.05, 11.5, -0.15, 7.1, 'liso', CORN);
  caja(X0 - 0.1, B0, 11.5, 11.7, -0.25, 7.1, 'liso', 0x8d8f86);
  caja(B1, X1, TOP - 0.05, 11.5, -0.15, 7.1, 'liso', CORN);
  caja(B1, X1, 11.5, 11.7, -0.25, 7.1, 'liso', 0x8d8f86);
  caja(B0, B1, TOP - 0.02, 11.7, -0.1, 7.1, 'liso', CORN);
  caja(B0 - 0.1, B1 + 0.1, 11.38, 11.64, -1.1, 0.05, 'liso', 0x85877c);
  caja(B0 - 0.1, B1 + 0.1, 11.64, 11.72, -1.15, 0.05, 'liso', 0x6d6e66);
  const rz0 = -0.2, rz1 = 7.1, ry = 11.7, rt = 12.25;
  inclinado(2.8, 27, ry, rz0, rt, 3.3, 'concreto', TECHO);
  inclinado(2.8, 27, ry, rz1, rt, 3.7, 'concreto', TECHO);
  techo(2.8, 27, 3.3, 3.7, rt, 'concreto', TECHO);
  cuad([0.05, ry, rz0], [0.05, ry, rz1], [2.8, rt, 3.7], [2.8, rt, 3.3], 'concreto', TECHO);
  cuad([X1, ry, rz0], [X1, ry, rz1], [27, rt, 3.7], [27, rt, 3.3], 'concreto', TECHO);
  cuad([0.05, ry, rz0], [2.8, ry, rz0], [2.8, rt, 3.3], [2.79, rt, 3.3], 'concreto', TECHO);
  cuad([0.05, ry, rz1], [2.8, ry, rz1], [2.8, rt, 3.7], [2.79, rt, 3.7], 'concreto', TECHO);
  cuad([X1, ry, rz0], [27, ry, rz0], [27, rt, 3.3], [27.01, rt, 3.3], 'concreto', TECHO);
  cuad([X1, ry, rz1], [27, ry, rz1], [27, rt, 3.7], [27.01, rt, 3.7], 'concreto', TECHO);
  // rear flat roofs
  techo(1.85, 19.75, 7.1, 9.55, TOP + 0.02, 'concreto', 0x6a6761);
  techo(19.75, 29.65, 7.1, 9.8, TOP + 0.02, 'concreto', 0x6a6761);
  techo(10.5, 19.7, 9.55, 12.7, TOP + 0.02, 'concreto', 0x6a6761);
  caja(10.45, 19.75, TOP, 11.55, 12.6, 12.75, 'concreto', CREMA2);
  caja(10.45, 10.6, TOP, 11.55, 9.6, 12.6, 'concreto', CREMA2);
  caja(19.6, 19.75, TOP, 11.55, 9.85, 12.6, 'concreto', CREMA2);
  caja(5.7, 10.45, TOP, 11.55, 9.45, 9.6, 'concreto', CREMA2);
  caja(19.75, X1, TOP, 11.55, 9.7, 9.85, 'concreto', CREMA2);
  caja(13.5, 16.3, TOP, 12.3, 8.2, 10.6, 'concreto', 0xb3a990);
  // left rear wing eave
  caja(1.55, 5.7, 11.0, 11.2, 7.1, 12.65, 'liso', 0x85877c);

  // ---------- GROUND FLOOR, MAIN FACADE ----------
  const Z = 0.4;
  caja(X0, X1, 2.65, PB, 0, Z + 0.02, 'liso', 0xb9b2a0);
  const pilar = (a, b, c) => caja(a, b, 0, 2.66, 0, Z + 0.02, 'concreto', c);
  pilar(X0, 0.6, 0xd2d0c8);
  pilar(3.2, 3.5, 0xd2d0c8);
  pilar(4.95, 5.4, 0xd2d0c8);
  pilar(8.3, 8.42, 0xc9c4b6);
  pilar(9.55, 9.9, GRIS);
  pilar(12.35, 13.2, 0xdedcd4);
  pilar(14.7, 15.15, GRIS);
  pilar(19.75, 20.3, GRIS);
  pilar(24.55, 25.1, 0xb9b2a0);
  pilar(29.1, X1, 0xc9c4b6);

  function cortina(a0, a1, y1){
    pano('frente', a0, a1, 0, y1, Z - 0.03, 'metal', 0xcfd0cc);
    for (let y = 0.12; y < y1 - 0.05; y += 0.2) caja(a0, a1, y, y + 0.04, Z - 0.06, Z, 'metal', 0xb3b5b1);
  }
  // Cruz Verde pharmacy
  ventana('frente', 0.6, 3.2, 0.05, 2.65, Z, {vidrio: OSC, marco: BLANCO, nx: 2});
  for (let x = 0.72; x < 3.15; x += 0.2) caja(x, x + 0.035, 0.05, 1.45, 0.2, 0.235, 'metal', 0xe8e8e4);
  caja(0.6, 3.2, 1.4, 1.46, 0.19, 0.24, 'metal', 0xe8e8e4);
  caja(0.6, 3.2, 0.1, 0.16, 0.19, 0.24, 'metal', 0xe8e8e4);
  caja(1.15, 1.95, 1.1, 2.2, 0.16, Z, 'liso', 0x1d2b2a);
  aviso('frente', 1.17, 1.93, 1.15, 2.15, 0.14, '25', {fondo: 0x1d2b2a, tinta: 0xffffff});
  caja(2.05, 3.1, 1.1, 2.55, 0.16, Z, 'liso', 0x2a8a45);
  aviso('frente', 2.07, 3.08, 1.15, 2.5, 0.14, '-30%', {fondo: 0x2f9a4c, tinta: 0xffffff});
  cortina(3.5, 4.95, 2.65);
  caja(0.02, 4.95, 2.62, 3.2, -0.14, 0.05, 'liso', 0x1f6b3c);
  aviso('frente', 0.9, 4.4, 2.68, 3.14, -0.16, '✚ Cruz Verde', {fondo: 0x1f6b3c, tinta: 0xffffff});

  // Divisas Country
  ventana('frente', 5.4, 8.3, 0.75, 2.6, Z, {vidrio: OSC, marco: 0xc8b04a, nx: 2});
  caja(5.4, 8.3, 0, 0.75, 0.25, Z + 0.02, 'liso', 0xd6d2c6);
  caja(5.45, 8.25, 0.78, 1.3, Z - 0.09, Z, 'liso', 0xd8bf32);
  caja(6.4, 8.1, 2.2, 2.55, Z - 0.1, Z, 'liso', 0x101510);
  aviso('frente', 6.42, 8.08, 2.22, 2.53, Z - 0.12, 'DOMINO', {fondo: 0x101510, tinta: 0x45f060});
  ventana('frente', 8.42, 9.55, 0.02, 2.6, Z, {vidrio: 0x4a3f30, marco: 0xb8b2a4});
  caja(8.5, 9.45, 0.05, 1.05, Z - 0.09, Z, 'liso', 0xd9d4c8);
  aviso('frente', 8.65, 9.3, 0.25, 0.85, Z - 0.11, 'DC', {fondo: 0xe8e2d2, tinta: 0xc07a1c});
  caja(5.35, 9.4, 2.68, 3.16, -0.06, 0.02, 'liso', 0xa49a8d);
  aviso('frente', 5.4, 9.35, 2.71, 3.13, -0.08, 'DIVISAS COUNTRY', {fondo: 0xa49a8d, tinta: 0xa3211f});

  // Cafe
  ventana('frente', 9.9, 12.35, 0.02, 2.6, Z, {vidrio: 0x33241c, marco: 0x5a3a2a, nx: 2});
  caja(9.95, 12.35, 2.66, 3.14, -0.06, 0.02, 'liso', 0x3d1f18);
  aviso('frente', 9.98, 12.32, 2.69, 3.11, -0.08, 'Café Capuccino & Crepes', {fondo: 0x3d1f18, tinta: 0xf0e6d6});
  // white tiled pier joints
  for (let y = 0.3; y < 2.6; y += 0.32) caja(12.35, 13.2, y, y + 0.025, -0.012, 0.01, 'liso', 0xb5b3ab);
  // residential white door
  caja(13.2, 14.7, 0, 2.65, 0.28, Z + 0.02, 'liso', 0xd8d8d2);
  caja(13.4, 14.5, 0.03, 2.1, 0.22, 0.3, 'metal', 0xecece8);
  caja(13.93, 13.97, 0.03, 2.1, 0.2, 0.3, 'metal', 0xb5b5b0);
  ventana('frente', 13.4, 14.5, 2.18, 2.58, 0.28, {vidrio: 0x7b8588, marco: BLANCO, nx: 3});
  caja(14.32, 14.38, 0.95, 1.15, 0.17, 0.25, 'metal', 0x777777);

  // Notaria 8 entrance
  ventana('frente', 15.15, 17.2, 0.02, 2.62, Z, {vidrio: 0x37454a, marco: 0xc4c8c8, nx: 2});
  ventana('frente', 17.3, 19.75, 0.35, 2.62, Z, {vidrio: 0x37454a, marco: 0xc4c8c8});
  caja(17.2, 17.3, 0, 2.65, 0.25, Z + 0.02, 'metal', 0xd2d4d2);
  caja(17.3, 19.75, 0, 0.35, 0.2, Z + 0.02, 'concreto', 0x8a8c86);
  caja(15.15, 19.75, 2.62, 3.05, -0.08, 0.05, 'liso', 0xd5d2c8);
  caja(16.0, 16.35, 1.6, 2.0, Z - 0.09, Z, 'liso', 0x2467a8);
  caja(16.12, 16.16, 0.8, 1.5, Z - 0.12, Z, 'metal', 0xd8d8d8);

  // Comercializadora
  ventana('frente', 20.3, 22.6, 0.02, 2.62, Z, {vidrio: 0x2f2b28, marco: 0x9a9a94});
  ventana('frente', 22.6, 24.55, 0.02, 2.62, Z, {vidrio: 0x4a5a52, marco: 0xc9c9c2, nx: 3, ny: 4});
  const cubos = [0xb8322a, 0x2f7a55, 0xc98a2a, 0x2f5f94];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++)
    caja(20.38 + i * 0.36, 20.7 + i * 0.36, 0.1 + j * 0.5, 0.52 + j * 0.5, 0.18, Z, 'liso', cubos[(i * 2 + j) % 4]);
  caja(20.3, 22.65, 2.55, 3.17, -0.12, 0.02, 'liso', 0xd9dcdc);
  aviso('frente', 20.32, 22.63, 2.74, 3.15, -0.14, 'ComercialPlast', {fondo: 0xe2e0d8, tinta: 0xa8281f});
  aviso('frente', 20.32, 22.63, 2.56, 2.74, -0.14, 'Suministros institucionales', {fondo: 0x4b86b8, tinta: 0xffffff});
  caja(22.65, 23.4, 2.55, 3.17, -0.12, 0.02, 'liso', 0x2b7fb0);
  aviso('frente', 22.67, 23.38, 2.57, 3.15, -0.14, '20 años', {fondo: 0x2b7fb0, tinta: 0xf4e36a});
  caja(23.4, 24.75, 2.55, 3.17, -0.16, 0.02, 'metal', 0x17211f);
  aviso('frente', 23.45, 24.7, 2.86, 3.13, -0.18, 'PLÁSTICOS', {fondo: 0x0e2420, tinta: 0x4df0b0});
  aviso('frente', 23.45, 24.7, 2.59, 2.86, -0.18, '312 515409', {fondo: 0x0e2420, tinta: 0x4df0b0});

  // V&M
  ventana('frente', 25.1, 29.1, 0.02, 2.6, Z, {vidrio: 0x35302f, marco: 0xb5b5ae, nx: 3});
  for (let j = 0; j < 4; j++) caja(25.2, 26.35, 0.35 + j * 0.5, 0.55 + j * 0.5, Z - 0.1, Z, 'liso', j % 2 ? 0xa04a3a : 0x6b7f93);
  caja(25.15, 29.15, 2.58, 3.17, -0.12, 0.02, 'liso', 0xcfcac4);
  aviso('frente', 25.18, 26.3, 2.61, 3.14, -0.14, 'ASEO', {fondo: 0xb5474a, tinta: 0xffffff});
  aviso('frente', 26.3, 28.0, 2.61, 3.14, -0.14, 'V & M', {fondo: 0xd5d1cb, tinta: 0x1c1c1c});
  aviso('frente', 28.0, 29.12, 2.61, 3.14, -0.14, 'S2', {fondo: 0xc93b3f, tinta: 0xffffff});

  // stone cladding joints on plain wall strips
  for (const s of [[3.62, 4.72], [7.62, 8.12], [21.78, 22.28]])
    for (const y of [4.55, 5.9, 7.25, 8.6, 9.95])
      pano('frente', s[0], s[1], y, y + 0.02, -0.008, 'liso', 0xb0a58b);

  // ---------- LEFT SIDE (side street) ----------
  columna('izq', 0.95, 3.2, X0, 1);
  caja(0.02, 0.12, 2.62, 3.2, 0, 4.6, 'liso', 0x1f6b3c);
  aviso('izq', 0.5, 4.2, 2.68, 3.14, 0.01, 'Cruz Verde ✚', {fondo: 0x1f6b3c, tinta: 0xffffff});
  // side wall of the corner pier is flush with the ground floor body
  ventana('izq', 0.65, 2.3, 0.05, 2.6, X0, {vidrio: OSC, marco: BLANCO, nx: 2});
  ventana('izq', 2.6, 4.3, 0.05, 2.6, X0, {vidrio: OSC, marco: BLANCO, nx: 2});
  caja(0.02, 0.12, 1.1, 2.3, 0.85, 2.05, 'liso', 0xb8404c);
  aviso('izq', 0.87, 2.03, 1.15, 2.25, 0.01, '25', {fondo: 0xc24a56, tinta: 0xffffff});
  caja(0.02, 0.12, 1.2, 2.3, 3.0, 3.9, 'liso', 0xd8d4d2);
  aviso('izq', 3.02, 3.88, 1.25, 2.25, 0.01, '20', {fondo: 0xe2dcda, tinta: 0xb02a3a});
  caja(0.02, 0.12, 3.4, 4.35, 3.7, 6.5, 'liso', 0x9fb2b3);
  aviso('izq', 3.73, 6.47, 3.43, 4.32, 0.01, 'Notaría 8', {fondo: 0xa9bcbc, tinta: 0x141818});
  ventana('izq', 4.9, 6.6, 0.05, 2.5, X0, {vidrio: 0x30383a, marco: 0x55585a, nx: 2});
  // rear wing, set back
  for (let i = 0; i < 3; i++){
    chica('izq', 7.7, 8.95, sills[i] - 0.1, sills[i] + 1.2, 1.8, 0.15);
    ventana('izq', 9.8, 12.0, sills[i] - 0.1, sills[i] + 1.15, 1.8, {vidrio: VID, marco: BLANCO, nx: 3});
  }
  ventana('izq', 7.7, 8.8, 0.05, 2.3, 1.8, {vidrio: 0x3a4244, marco: 0x55585a});
  ventana('izq', 9.6, 12.2, 0.05, 2.5, 1.8, {vidrio: OSC, marco: 0x55585a, nx: 3});

  // ---------- BACK ----------
  for (let i = 0; i < 3; i++){
    const y = sills[i] - 0.1, o = {vidrio: VID, marco: BLANCO, nx: 3};
    ventana('fondo', 2.6, 4.9, y, y + 1.25, 12.65, o);
    ventana('fondo', 6.7, 9.4, y, y + 1.25, 9.6, o);
    ventana('fondo', 11.3, 14.0, y, y + 1.25, 12.75, o);
    ventana('fondo', 16.0, 18.7, y, y + 1.25, 12.75, o);
    ventana('fondo', 21.0, 23.7, y, y + 1.25, 9.85, o);
    ventana('fondo', 25.8, 28.5, y, y + 1.25, 9.85, o);
  }
  ventana('fondo', 7.4, 8.5, 0.05, 2.2, 9.6, {vidrio: 0x3a4244, marco: 0x77797a});
  ventana('fondo', 14.4, 15.6, 0.05, 2.2, 12.75, {vidrio: 0x3a4244, marco: 0x77797a});
  ventana('fondo', 24.0, 25.2, 0.05, 2.2, 9.85, {vidrio: 0x3a4244, marco: 0x77797a});

  // ---------- RIGHT SIDE: blank party wall with floor lines ----------
  for (const y of [3.2, 5.9, 8.6]) pano('der', 0.05, 9.8, y, y + 0.05, X1 + 0.01, 'concreto', 0xaea48c);
}
