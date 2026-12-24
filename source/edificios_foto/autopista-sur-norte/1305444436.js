export const medidas = { ancho: 34.4, fondo: 23.9, alto: 26.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x5b5e61, GRIS2 = 0x484b4e, NEGRO = 0x1d1e21, JUNTA = 0x3f4245;
  const ALU = 0xb4b8ba, OSCURO = 0x30353b, ROJO = 0xd9232e, OXIDO = 0x9c3a30;
  const AZUL = [0x6f8db5, 0x6785ae, 0x7793ba, 0x6080a8, 0x7f9abf];
  const CLARO = 0xc3cbc6, LUZ = 0xd4d2ca;

  // ---------- helpers ----------
  const barra = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  };
  const sale = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  // curtain wall: individual panes, dark verticals, light horizontals
  const cortina = (cara, a0, a1, nx, ys, p, fuertes) => {
    const w = (a1 - a0) / nx, y0 = ys[0], y1 = ys[ys.length - 1];
    for (let i = 0; i < nx; i++)
      for (let j = 0; j < ys.length - 1; j++)
        pano(cara, a0 + i * w, a0 + (i + 1) * w, ys[j], ys[j + 1], sale(cara, p, 0.03), 'vidrio', AZUL[(i * 7 + j * 3 + ((i * j) % 4)) % 5]);
    for (let i = 0; i <= nx; i++) {
      const c = Math.min(a1 - 0.025, Math.max(a0 + 0.025, a0 + i * w));
      barra(cara, c - 0.025, c + 0.025, y0, y1, p, 0.06, 'metal', OSCURO);
    }
    for (let j = 0; j < ys.length; j++) {
      const f = fuertes(j), h = f ? 0.045 : 0.018;
      barra(cara, a0, a1, ys[j] - h, ys[j] + h, p, f ? 0.09 : 0.065, 'metal', f ? ALU : OSCURO);
    }
  };
  const juntas = (cara, a0, a1, y0, y1, p) => {
    for (let y = y0 + 0.6; y < y1 - 0.1; y += 0.6)
      pano(cara, a0, a1, y, y + 0.035, p, 'liso', JUNTA);
  };
  // Bosch emblem: ring with the armature inside
  const logo = (cara, c, y, p, r) => {
    const q = (a, h) => cara === 'frente' ? [a, h, p] : [p, h, a];
    const n = 16, ri = r * 0.8, col = 0xd5d8da;
    for (let k = 0; k < n; k++) {
      const t = k * 2 * Math.PI / n, u = (k + 1) * 2 * Math.PI / n;
      cuad(q(c + r * Math.cos(t), y + r * Math.sin(t)), q(c + r * Math.cos(u), y + r * Math.sin(u)),
           q(c + ri * Math.cos(u), y + ri * Math.sin(u)), q(c + ri * Math.cos(t), y + ri * Math.sin(t)), 'metal', col);
    }
    pano(cara, c - r * 0.42, c - r * 0.26, y - r * 0.5, y + r * 0.5, p, 'metal', col);
    pano(cara, c + r * 0.26, c + r * 0.42, y - r * 0.5, y + r * 0.5, p, 'metal', col);
    pano(cara, c - r * 0.26, c + r * 0.26, y - r * 0.09, y + r * 0.09, p, 'metal', col);
  };

  // ---------- levels ----------
  const B = 7.9, H = 3.2;
  const filas = [B];
  for (let s = 0; s < 5; s++) filas.push(B + s * H + 1.65, B + s * H + 2.43, B + (s + 1) * H);
  const fuerte = j => j % 3 !== 2;

  // ---------- massing ----------
  caja(1.2, 33.85, 0, 6.3, 1.9, 23.7, 'liso', NEGRO);             // ground floor + mezzanine core
  caja(6, 33.85, 6.3, 24.2, 3, 10.17, 'liso', GRIS);              // tower, front part
  caja(0.15, 33.85, 6.3, 24.2, 10.17, 23.7, 'liso', GRIS);        // tower, rear part
  caja(0.15, 6, 6.3, 22.8, 2.2, 10.17, 'liso', GRIS2);            // corner part under the terrace
  caja(3, 31.9, 6.3, 24.2, 0, 3, 'liso', GRIS);                   // projecting front volume
  caja(3, 31.9, 24.2, 24.8, 0, 0.35, 'liso', GRIS);               // front parapet
  caja(3, 3.35, 24.2, 24.8, 0.35, 3, 'liso', GRIS);
  caja(31.55, 31.9, 24.2, 24.8, 0.35, 3, 'liso', GRIS);
  caja(0.03, 1.5, 6.3, 23.2, 1.4, 4.6, 'liso', GRIS);             // corner pier
  caja(0.15, 1.3, 2.9, 6.3, 11.56, 23.7, 'liso', NEGRO);          // low rear part, side street
  caja(0.03, 0.4, 2.9, 24.4, 22.7, 23.7, 'liso', GRIS);           // rear pier, side street
  caja(31.9, 34.3, 0, 26.6, 1.45, 5.6, 'liso', GRIS);             // tall right pier
  caja(33.6, 34.0, 0, 24.9, 20.6, 23.7, 'liso', GRIS);            // rear right pier

  // soffits
  const sof = (x0, x1, z0, z1, y, c) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  sof(3, 31.9, 0, 1.9, 6.29, LUZ);
  sof(0.05, 3, 1.4, 11.56, 6.29, LUZ);
  sof(0.15, 1.3, 11.56, 23.7, 2.89, 0x8b8a86);

  // cladding joints
  juntas('frente', 3, 4.88, 6.3, 24.8, -0.01);
  juntas('frente', 4.88, 31.9, 6.3, 7.8, -0.01);
  juntas('frente', 4.88, 27, 23.2, 24.8, -0.01);
  juntas('izq', 0, 2.2, 6.3, 24.8, 2.99);
  juntas('izq', 1.4, 4.58, 6.3, 23.2, 0.015);
  juntas('frente', 0.03, 1.1, 6.3, 23.2, 1.385);
  juntas('izq', 22.75, 23.7, 2.9, 24.4, 0.015);
  juntas('frente', 31.9, 34.3, 6.3, 26.6, 1.435);
  juntas('der', 1.45, 5.6, 5, 26.6, 34.315);

  // ---------- main facade curtain wall ----------
  cortina('frente', 4.9, 31.9, 18, filas.slice(0, 15), 0, fuerte);
  // glazed return on the right
  cortina('der', 0.05, 1.4, 1, filas.slice(0, 15), 31.9, fuerte);

  // ---------- corner recess ----------
  pano('frente', 1.5, 3, 6.3, 22.8, 2.18, 'liso', NEGRO);
  pano('izq', 0.75, 2.17, 6.3, 23.3, 2.975, 'liso', NEGRO);
  for (let s = 0; s < 5; s++) {
    const y = B + s * H + 0.1, t = Math.min(y + 1.9, 22.7);
    ventana('izq', 0.95, 2.1, y, t, 2.97, {vidrio: 0x7089a8, marco: 0x7d8286, grosor: 0.05});
    ventana('frente', 1.75, 2.85, y, t, 2.17, {vidrio: 0x5d7492, marco: 0x7d8286, grosor: 0.05});
  }
  // vertical lattice strip
  caja(1.12, 1.46, 7.4, 22.9, 1.32, 1.4, 'metal', 0xa9adab);
  for (let y = 7.6; y < 22.8; y += 0.3) pano('frente', 1.17, 1.41, y, y + 0.12, 1.31, 'liso', 0x63686a);

  // ---------- side street (left) curtain wall ----------
  const w = (22.7 - 4.6) / 13, zS = 4.6 + 4 * w, zL = 4.6 + 5 * w;
  cortina('izq', 4.6, zS, 4, filas.slice(0, 14), 0.15, fuerte);
  cortina('izq', zS, 22.7, 9, filas, 0.15, fuerte);
  cortina('izq', zL, 22.7, 8, [4.0, 4.7, 6.35, 7.13, 7.9], 0.15, j => j !== 3);
  // Bosch panel
  caja(0.03, 0.3, 21.3, 23.0, 4.6, zS, 'liso', GRIS2);
  aviso('izq', 4.8, 8.6, 21.55, 22.75, 0.01, 'BOSCH', {fondo: GRIS2, tinta: 0xe0393c});
  logo('izq', 9.35, 22.15, 0.008, 0.58);

  // ---------- right side ----------
  const der = [6.0, 7.13, 7.9].concat(filas.slice(1));
  cortina('der', 5.6, 20.6, 10, der, 33.85, j => j % 3 !== 1);
  for (let s = 0; s < 6; s++) {
    const y = B + s * H - 0.72;
    caja(33.8, 33.97, y, y + 0.7, 5.6, 11.6, 'liso', 0xb9b6ab);
  }
  juntas('der', 20.6, 23.7, 5, 24.9, 34.01);

  // ---------- back ----------
  pano('fondo', 0.4, 33.6, 0, 24.2, 23.72, 'concreto', 0x8c8d8b);
  for (let s = -2; s < 5; s++)
    rejilla(1.5, 32.7, B + s * H + 0.8, B + s * H + 2.5, 6, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, 23.72, {vidrio: 0x66809f, marco: 0x8f9496, nx: 3}), {margenX: 0.5, margenY: 0});

  // ---------- Bosch sign, main facade ----------
  caja(27.2, 31.95, 23.2, 24.85, -0.18, 0.1, 'liso', GRIS2);
  aviso('frente', 28.65, 31.8, 23.4, 24.65, -0.2, 'BOSCH', {fondo: GRIS2, tinta: 0xe0393c});
  logo('frente', 27.95, 24.02, -0.21, 0.58);

  // ---------- ground floor, main street ----------
  const Z = 1.9;
  // black granite piers
  const pilar = (x0, x1) => {
    caja(x0, x1, 0, 6.3, 1.25, 2.2, 'liso', NEGRO);
    for (let y = 0.6; y < 6.2; y += 0.6) pano('frente', x0, x1, y, y + 0.025, 1.24, 'liso', 0x3a3b3f);
  };
  pilar(3.7, 5.6); pilar(12.5, 14.9); pilar(18.4, 19.3); pilar(25.1, 25.85);
  // steps
  caja(1.3, 25.8, 0, 0.12, 0.6, 1.95, 'concreto', 0xa58f7c);
  caja(3.2, 25.8, 0, 0.06, 0.2, 0.7, 'concreto', 0x9a8775);

  // Scotiabank Colpatria (front)
  ventana('frente', 1.25, 3.7, 4.0, 6.2, Z, {vidrio: CLARO, marco: 0xd8dbd8, nx: 2, ny: 3});
  ventana('frente', 5.6, 12.5, 4.0, 6.2, Z, {vidrio: CLARO, marco: 0xd8dbd8, nx: 4, ny: 3});
  ventana('frente', 1.25, 3.7, 0.12, 3.1, Z, {vidrio: 0x9aa39f, marco: 0xd8dbd8, nx: 2});
  pano('frente', 1.5, 2.3, 0.6, 2.5, Z - 0.09, 'liso', 0x4a3a35);
  ventana('frente', 5.6, 7.3, 0.12, 3.1, Z, {vidrio: 0x59646a, marco: 0xd8dbd8});
  ventana('frente', 7.3, 9.1, 0.12, 2.5, Z, {vidrio: 0x3f484e, marco: 0xd8dbd8, nx: 2});
  ventana('frente', 7.3, 9.1, 2.5, 3.1, Z, {vidrio: 0x59646a, marco: 0xd8dbd8});
  ventana('frente', 9.1, 12.5, 0.12, 3.1, Z, {vidrio: CLARO, marco: 0xd8dbd8, nx: 2});
  pano('frente', 10.95, 11.6, 0.7, 2.5, Z - 0.09, 'liso', ROJO);
  caja(1.0, 12.5, 3.1, 3.95, 1.1, 1.95, 'liso', ROJO);
  aviso('frente', 4.0, 11.4, 3.15, 3.9, 1.08, 'Scotiabank  COLPATRIA', {fondo: ROJO, tinta: 0xffffff});

  // Colsanitas
  ventana('frente', 14.9, 18.4, 3.95, 6.2, Z, {vidrio: 0x5f7b9b, marco: 0xc6cacb, nx: 3, ny: 3});
  ventana('frente', 14.9, 15.7, 0.12, 3.1, Z, {vidrio: 0x3c4a58, marco: 0xc6cacb});
  ventana('frente', 15.7, 17.6, 0.12, 2.6, Z, {vidrio: 0x2f3a44, marco: 0xc6cacb, nx: 2});
  ventana('frente', 15.7, 17.6, 2.6, 3.1, Z, {vidrio: 0x3c4a58, marco: 0xc6cacb});
  ventana('frente', 17.6, 18.4, 0.12, 3.1, Z, {vidrio: 0x3c4a58, marco: 0xc6cacb});
  caja(14.9, 18.4, 3.1, 3.95, 1.5, 1.95, 'liso', 0xd5d8d8);
  aviso('frente', 15.0, 17.6, 3.15, 3.9, 1.48, 'Colsanitas', {fondo: 0xd5d8d8, tinta: 0x35506b});
  pano('frente', 17.82, 18.22, 3.46, 3.6, 1.47, 'liso', 0x1d8a4a);
  pano('frente', 17.95, 18.09, 3.33, 3.73, 1.465, 'liso', 0x1d8a4a);

  // Office lobby
  ventana('frente', 19.3, 21.2, 3.2, 6.2, Z, {vidrio: 0x57718f, marco: 0xc6cacb, ny: 4});
  ventana('frente', 21.2, 23.3, 3.2, 6.2, Z, {vidrio: 0x6883a2, marco: 0xc6cacb, ny: 4});
  ventana('frente', 23.3, 25.1, 3.2, 6.2, Z, {vidrio: 0x4d6580, marco: 0xc6cacb, ny: 4});
  ventana('frente', 19.3, 21.2, 0.12, 3.2, Z, {vidrio: 0x34434d, marco: 0xc6cacb, ny: 2});
  ventana('frente', 23.3, 25.1, 0.12, 3.2, Z, {vidrio: 0x34434d, marco: 0xc6cacb, ny: 2});
  ventana('frente', 21.2, 23.3, 0.12, 2.65, Z, {vidrio: 0x15181b, marco: 0xc6cacb, nx: 2});
  caja(21.2, 23.35, 2.65, 3.2, 1.7, 1.95, 'liso', 0xd9dad6);
  aviso('frente', 21.25, 23.3, 2.7, 3.15, 1.68, 'Av Cra 45 No 108A50', {fondo: 0xd9dad6, tinta: 0x1c1c1c});
  // security cameras
  caja(18.7, 19.0, 3.3, 3.42, 0.9, 1.3, 'metal', 0xd8d8d8);

  // UID clinic
  caja(25.85, 31.9, 0, 3.0, 0.6, 2.2, 'liso', NEGRO);
  caja(25.85, 31.9, 3.0, 6.3, 0, 2.2, 'liso', NEGRO);
  sof(25.85, 31.9, 0, 0.6, 2.99, LUZ);
  ventana('frente', 25.95, 31.85, 4.65, 6.05, 0, {vidrio: 0x47606b, marco: 0x4b5054, nx: 3});
  caja(25.85, 31.9, 6.08, 6.3, -0.06, 0.05, 'metal', 0xc9ccca);
  ventana('izq', 0.1, 1.2, 4.65, 6.05, 25.85, {vidrio: 0x47606b, marco: 0x4b5054});
  pano('frente', 25.9, 26.8, 0, 2.95, 0.58, 'liso', 0xd3d5d2);
  ventana('frente', 26.8, 30.1, 0.1, 2.45, 0.6, {vidrio: 0x3d5470, marco: 0xc2c6c6, nx: 2});
  pano('frente', 27.5, 29.2, 0.9, 2.1, 0.5, 'liso', 0x2b4fb0);
  ventana('frente', 26.8, 30.1, 2.45, 2.95, 0.6, {vidrio: 0x7d8274, marco: 0xc2c6c6, nx: 3});
  ventana('frente', 30.5, 31.85, 0.1, 2.95, 0.6, {vidrio: 0x3f4c50, marco: 0xc2c6c6, nx: 2});
  ventana('frente', 31.95, 33.6, 0.1, 2.95, 1.45, {vidrio: 0x3f4c50, marco: 0xc2c6c6, nx: 2});
  pano('frente', 33.6, 34.3, 0, 3.0, 1.43, 'liso', NEGRO);
  // continuous sign box, running past the tower
  caja(31.9, 34.3, 3.0, 4.5, -0.05, 1.5, 'liso', 0x6f7577);
  sof(31.9, 34.3, -0.05, 1.45, 2.99, LUZ);
  caja(25.7, 34.35, 3.05, 4.55, -0.3, 0.02, 'liso', 0x1b7f8c);
  pano('frente', 25.7, 29.1, 3.1, 4.5, -0.31, 'liso', 0x2391a0);
  pano('frente', 32.3, 34.35, 3.1, 4.5, -0.31, 'liso', 0x2391a0);
  cuad([26.6, 3.1, -0.32], [27.5, 3.1, -0.32], [28.9, 4.5, -0.32], [28.3, 4.5, -0.32], 'liso', 0x2f6fc0);
  cuad([32.8, 3.1, -0.32], [33.3, 3.1, -0.32], [34.2, 4.5, -0.32], [33.8, 4.5, -0.32], 'liso', 0x2f6fc0);
  cuad([29.2, 3.1, -0.33], [32.2, 3.1, -0.33], [32.6, 4.5, -0.33], [28.8, 4.5, -0.33], 'liso', 0xe6e9e8);
  aviso('frente', 29.3, 30.65, 3.3, 4.3, -0.34, 'UTD', {fondo: 0xe6e9e8, tinta: 0x1d3140});
  aviso('frente', 30.7, 32.15, 3.45, 4.15, -0.34, 'Unidad de tratamiento del dolor', {fondo: 0xe6e9e8, tinta: 0x2a7f95});
  baranda('frente', 31.95, 34.3, 4.5, 0.1, {alto: 1.2, color: 0x9aa0a0, vidrio: 0x9fb0b2});

  // ---------- ground floor, side street ----------
  const X = 1.2;
  ventana('izq', 1.95, 10.6, 4.0, 6.2, X, {vidrio: CLARO, marco: 0xd8dbd8, nx: 5, ny: 3});
  ventana('izq', 1.95, 3.6, 0.1, 3.1, X, {vidrio: 0x8f9995, marco: 0xd8dbd8});
  pano('izq', 2.15, 3.4, 0.5, 2.8, X - 0.09, 'liso', 0x4b3b36);
  ventana('izq', 3.6, 10.6, 0.1, 3.1, X, {vidrio: CLARO, marco: 0xd8dbd8, nx: 4, ny: 2});
  pano('izq', 5.6, 6.8, 0.4, 2.2, X - 0.09, 'liso', 0x8d3c86);
  caja(0.75, 1.25, 3.1, 3.95, 1.4, 10.7, 'liso', ROJO);
  aviso('izq', 2.2, 9.9, 3.15, 3.9, 0.73, 'Scotiabank  COLPATRIA', {fondo: ROJO, tinta: 0xffffff});
  caja(0.9, 1.3, 0, 6.3, 10.7, 11.56, 'liso', NEGRO);
  caja(0.2, 1.3, 4.0, 6.3, 11.3, 11.6, 'liso', 0xc9cbc8);
  ventana('izq', 11.6, 16.9, 0.1, 2.85, X, {vidrio: 0xb4bbb6, marco: 0xc6cacb, nx: 4});
  caja(0.4, 1.3, 0, 2.9, 16.9, 17.8, 'liso', NEGRO);
  ventana('izq', 17.8, 22.7, 0.1, 2.85, X, {vidrio: 0x7e8d8c, marco: 0xc6cacb, nx: 4, ny: 2});
  pano('izq', 19.1, 20.1, 0.5, 2.0, X - 0.09, 'liso', 0x6b4a94);
  caja(0.05, 1.3, 0, 2.9, 22.7, 23.7, 'liso', NEGRO);

  // ---------- roof ----------
  techo(3.4, 33.8, 3, 23.6, 24.22, 'concreto', 0x8f8f8a);
  techo(0.35, 5.95, 2.3, 10.1, 22.82, 'concreto', 0xa08c78);
  caja(0.15, 33.85, 24.2, 24.75, 23.45, 23.7, 'liso', GRIS);
  caja(33.6, 33.85, 24.2, 24.75, 5.6, 20.6, 'liso', 0xa9aaa6);
  // red edge beam and pergola over the corner terrace
  caja(0.05, 0.4, 24.2, 24.5, 1.6, 22.7, 'metal', OXIDO);
  caja(0.4, 6.1, 24.2, 24.5, 1.6, 1.9, 'metal', OXIDO);
  for (let z = 2.5; z < 10; z += 0.75) caja(0.4, 6.1, 24.22, 24.46, z, z + 0.14, 'metal', OXIDO);
  caja(0.15, 0.45, 23.1, 24.2, 1.7, 2.0, 'metal', GRIS2);
  caja(0.15, 0.6, 22.8, 24.2, 8.9, 10.17, 'liso', 0xb7b8b4);
  baranda('frente', 1.5, 3, 22.8, 2.3, {alto: 1.0, color: 0x8b9092, vidrio: 0x8fa3b0});
  // steel louvre canopy along the main street
  for (let x = 4.2; x < 32; x += 3.4) {
    caja(x, x + 0.1, 24.7, 25.5, 0.1, 0.22, 'metal', 0x6d7476);
    caja(x, x + 0.1, 24.2, 25.5, 2.3, 2.42, 'metal', 0x6d7476);
    caja(x, x + 0.1, 25.4, 25.55, -0.8, 2.6, 'metal', 0x6d7476);
  }
  for (let k = 0; k < 14; k++) {
    const z = -0.8 + k * 0.255;
    caja(3.8, 31.8, 25.55, 25.62, z, z + 0.1, 'metal', 0x818a8a);
  }
  // machine rooms
  caja(4.5, 10, 24.2, 26.3, 14.5, 19.5, 'liso', 0x6a6d70);
  caja(4.3, 10.2, 26.3, 26.45, 14.3, 19.7, 'liso', 0x4c4f52);
  caja(20, 25, 24.2, 25.9, 14, 19, 'concreto', 0x8a8b89);
  rejilla(12, 18.5, 0, 1, 3, 1, (a0, a1) => caja(a0, a1, 24.2, 25.2, 15, 16.6, 'metal', 0xa3a8a8), {margenX: 0.3, margenY: 0});
}
