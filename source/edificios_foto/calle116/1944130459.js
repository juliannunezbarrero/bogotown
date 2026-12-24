export const medidas = { ancho: 18.9, fondo: 27.0, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e6, GRIS = 0xc3c6c9, NEGRO = 0x24262a, ROJO = 0xb8433f;
  const VERDE = 0x17603f, METAL = 0x9a9ea1, LADR = 0xa8968a, VID = 0x4a5558;

  // ---------- main volumes ----------
  caja(1.45, 17.1, 0, 4.6, 0.9, 26.9, 'liso', 0xd9dada);
  // party-wall and rear parapets
  caja(1.45, 1.7, 4.6, 5.4, 0.9, 26.9, 'liso', 0xd2d3d3);
  caja(16.85, 17.1, 4.6, 5.4, 4.0, 26.9, 'liso', 0xd2d3d3);
  caja(1.7, 16.85, 4.6, 5.4, 26.65, 26.9, 'liso', 0xd2d3d3);
  // right-hand strip, lower
  caja(17.1, 18.75, 0, 3.3, 0.6, 4.0, 'liso', 0xcfcac2);
  caja(17.1, 18.75, 0, 4.0, 4.0, 26.9, 'liso', 0xdcdcd8);
  caja(17.1, 18.78, 4.0, 4.12, 3.95, 26.92, 'concreto', 0xb5b3ad);

  // ---------- low metal roof behind the parapets ----------
  const xr = 9.25, ye = 4.64, yr = 5.3;
  cuad([1.7, ye, 0.9], [xr, yr, 0.9], [xr, yr, 26.65], [1.7, ye, 26.65], 'metal', 0x8d9294);
  cuad([16.85, ye, 0.9], [xr, yr, 0.9], [xr, yr, 26.65], [16.85, ye, 26.65], 'metal', 0x868b8d);
  caja(xr - 0.15, xr + 0.15, yr - 0.08, yr + 0.05, 0.9, 26.65, 'metal', 0x777c7e);
  const yT = (x) => yr - Math.abs(x - xr) * (yr - ye) / 7.55 + 0.02;
  for (let i = 0; i < 4; i++) {
    const z = 5.5 + i * 5.4;
    cuad([3.6, yT(3.6), z], [7.4, yT(7.4), z], [7.4, yT(7.4), z + 1], [3.6, yT(3.6), z + 1], 'liso', 0xc9d2d2);
    cuad([11.1, yT(11.1), z], [14.9, yT(14.9), z], [14.9, yT(14.9), z + 1], [11.1, yT(11.1), z + 1], 'liso', 0xc9d2d2);
  }

  // ---------- white central facade, with real openings ----------
  const zf = 0.6, zb = 0.9;
  const muro = (a, b, c, d) => caja(a, b, c, d, zf, zb, 'liso', BLANCO);
  muro(5.0, 13.6, 2.93, 5.6);
  muro(5.0, 5.25, 0, 2.93);
  muro(5.25, 7.1, 0, 0.62);
  muro(7.1, 7.8, 0, 2.93);
  muro(7.8, 9.3, 2.12, 2.93);
  muro(9.3, 10.4, 0, 2.93);
  muro(10.4, 12.7, 0, 0.62);
  muro(12.7, 13.6, 0, 2.93);
  caja(5.0, 13.6, 5.6, 5.66, 0.56, 0.94, 'concreto', 0xb9bab9);
  caja(5.0, 7.8, 0, 0.12, 0.57, 0.6, 'concreto', 0xa9a8a4);
  caja(9.3, 13.6, 0, 0.12, 0.57, 0.6, 'concreto', 0xa9a8a4);
  // faint paint patches
  pano('frente', 7.4, 8.3, 4.0, 4.12, 0.592, 'liso', 0xd6d6d3);
  pano('frente', 8.6, 9.5, 4.08, 4.17, 0.592, 'liso', 0xd8d8d5);

  const enrejada = (a, b, n) => {
    ventana('frente', a, b, 0.62, 2.93, 0.88, {vidrio: VID, marco: 0xb9bcba, grosor: 0.07, nx: 3, ny: 1});
    for (let i = 0; i <= n; i++) {
      const x = a + 0.03 + (b - a - 0.06) * i / n;
      caja(x - 0.011, x + 0.011, 0.62, 2.93, 0.63, 0.655, 'metal', 0xc4c6c0);
    }
    for (const y of [0.66, 1.4, 2.15, 2.87]) caja(a, b, y - 0.018, y + 0.018, 0.625, 0.66, 'metal', 0xb4b7b1);
    caja(a - 0.04, b + 0.04, 0.56, 0.62, 0.55, 0.88, 'liso', 0xd6d7d7);
  };
  enrejada(5.25, 7.1, 14);
  enrejada(10.4, 12.7, 18);

  // black double door
  caja(7.8, 9.3, 0, 2.12, 0.72, 0.9, 'metal', NEGRO);
  caja(8.54, 8.56, 0.03, 2.1, 0.705, 0.72, 'metal', 0x08090a);
  caja(8.62, 8.67, 0.95, 1.15, 0.67, 0.72, 'metal', 0xa5a7a8);
  caja(8.43, 8.48, 0.95, 1.15, 0.67, 0.72, 'metal', 0xa5a7a8);

  // gas meter grille
  caja(9.78, 10.28, 0.15, 0.82, 0.56, 0.6, 'metal', 0xb9b29c);
  rejilla(9.81, 10.25, 0.19, 0.78, 4, 5, (a, b, c, d) => {
    pano('frente', a, b, c, d, 0.553, 'liso', 0x5d584c);
  }, {margenX: 0.02, margenY: 0.025});

  // ---------- discs (logos and round signs) ----------
  const disco = (cx, cy, rx, ry, z, color) => {
    const n = 16, P = (i) => [cx + rx * Math.cos(i * 2 * Math.PI / n), cy + ry * Math.sin(i * 2 * Math.PI / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], P(i), P(i + 1), P(i + 2), 'liso', color);
  };
  disco(5.45, 2.3, 0.14, 0.14, 0.615, 0xe3c521);
  pano('frente', 5.37, 5.53, 2.27, 2.33, 0.608, 'liso', 0x2a2820);
  disco(8.2, 1.93, 0.14, 0.14, 0.705, 0xe3c521);
  pano('frente', 8.12, 8.28, 1.9, 1.96, 0.698, 'liso', 0x2a2820);

  // ---------- STANKOV unit ----------
  caja(1.42, 5.0, 3.3, 5.4, 0.1, 0.9, 'liso', GRIS);
  caja(1.42, 5.0, 5.4, 5.45, 0.08, 0.92, 'concreto', 0xa9acae);
  caja(1.45, 5.0, 2.3, 3.3, 0.35, 0.9, 'liso', 0xd4d6d7);
  caja(1.45, 5.0, 3.12, 3.3, 0.2, 0.35, 'liso', 0xdfe0e1);
  caja(4.2, 5.0, 0, 2.3, 0.35, 0.9, 'liso', 0xdcddde);
  caja(1.45, 1.6, 0, 2.3, 0.35, 0.9, 'liso', 0xd4d6d7);
  // roller shutter
  caja(1.6, 4.2, 0, 2.3, 0.6, 0.9, 'metal', 0x8c9196);
  for (let i = 0; i < 20; i++) caja(1.6, 4.2, 0.05 + i * 0.112, 0.115 + i * 0.112, 0.575, 0.6, 'metal', 0xa2a7ac);
  caja(1.6, 1.66, 0, 2.3, 0.53, 0.6, 'metal', 0x777c80);
  caja(4.14, 4.2, 0, 2.3, 0.53, 0.6, 'metal', 0x777c80);
  // downpipe
  caja(4.78, 4.87, 0, 3.12, 0.26, 0.35, 'metal', 0xd0d2d2);

  // astronaut logo
  const lx = 3.2, ly = 4.68;
  disco(lx + 0.06, ly - 0.04, 0.56, 0.5, 0.085, 0xc02f36);
  disco(lx - 0.03, ly + 0.02, 0.54, 0.52, 0.075, 0x1d2a63);
  disco(lx, ly + 0.05, 0.43, 0.43, 0.065, 0xf1f3f5);
  disco(lx + 0.03, ly, 0.32, 0.32, 0.055, 0x1d2a63);
  disco(lx + 0.03, ly - 0.03, 0.24, 0.26, 0.045, 0xeef0f1);
  pano('frente', lx - 0.09, lx - 0.03, ly + 0.02, ly + 0.06, 0.037, 'liso', 0x1d2a63);
  pano('frente', lx + 0.09, lx + 0.15, ly + 0.02, ly + 0.06, 0.037, 'liso', 0x1d2a63);
  pano('frente', lx - 0.05, lx + 0.12, ly - 0.17, ly - 0.13, 0.037, 'liso', 0xc02f36);
  pano('frente', lx - 0.3, lx + 0.3, ly - 0.49, ly - 0.39, 0.045, 'liso', 0xf1f3f5);
  // star
  const sx = lx + 0.56, sy = ly + 0.36, w = 0.035;
  cuad([sx - 0.27, sy, 0.04], [sx, sy + w, 0.04], [sx + 0.27, sy, 0.04], [sx, sy - w, 0.04], 'liso', 0x1d2a63);
  cuad([sx, sy - 0.27, 0.036], [sx + w, sy, 0.036], [sx, sy + 0.27, 0.036], [sx - w, sy, 0.036], 'liso', 0x1d2a63);
  cuad([sx - 0.14, sy - 0.14, 0.032], [sx + w, sy - w, 0.032], [sx + 0.14, sy + 0.14, 0.032], [sx - w, sy + w, 0.032], 'liso', 0x1d2a63);
  cuad([sx - 0.14, sy + 0.14, 0.028], [sx + w, sy + w, 0.028], [sx + 0.14, sy - 0.14, 0.028], [sx - w, sy - w, 0.028], 'liso', 0x1d2a63);
  aviso('frente', 2.0, 4.45, 3.48, 4.05, 0.085, 'STANKOV', {fondo: GRIS, tinta: 0xc0303a});

  // ---------- razor wire ----------
  const alambre = (a, b, y, z) => {
    const n = Math.round((b - a) / 0.28), d = (b - a) / n, h = 0.34;
    for (let i = 0; i < n; i++) {
      const x = a + i * d;
      cuad([x, y, z], [x + 0.018, y, z], [x + d + 0.018, y + h, z], [x + d, y + h, z], 'metal', 0x8b8f92);
      cuad([x + d, y, z + 0.02], [x + d + 0.018, y, z + 0.02], [x + 0.018, y + h, z + 0.02], [x, y + h, z + 0.02], 'metal', 0x8b8f92);
    }
    const m = Math.max(2, Math.round((b - a) / 1.7));
    for (let i = 0; i <= m; i++) {
      const x = a + (b - a) * i / m;
      caja(x - 0.015, x + 0.015, y - 0.04, y + 0.42, z - 0.015, z + 0.015, 'metal', 0x6f7376);
    }
    caja(a, b, y + 0.33, y + 0.345, z - 0.006, z + 0.006, 'metal', 0x7f8386);
  };
  alambre(1.5, 4.9, 5.44, 0.7);
  alambre(5.05, 13.5, 5.65, 0.75);

  // ---------- PAPA JOHNS unit ----------
  caja(13.6, 17.1, 3.2, 6.0, 0.35, 4.0, 'ladrillo', LADR);
  caja(13.6, 17.1, 6.0, 6.06, 0.33, 4.02, 'concreto', 0x8f857b);
  caja(13.6, 13.85, 0, 3.2, 0.36, 0.9, 'ladrillo', 0x8a6555);
  caja(13.85, 17.1, 0, 3.2, 0.7, 0.9, 'liso', 0x3a2d29);
  caja(17.1, 18.75, 0, 3.3, 0.56, 0.6, 'liso', 0x3a2d29);
  ventana('frente', 14.05, 16.0, 0.75, 2.6, 0.7, {vidrio: 0x39423f, marco: 0x1d1c1b, nx: 3});
  ventana('frente', 16.15, 17.05, 0.05, 2.5, 0.7, {vidrio: 0x333b3a, marco: 0x1d1c1b, nx: 1});
  ventana('frente', 17.25, 18.6, 0.75, 2.6, 0.56, {vidrio: 0x39423f, marco: 0x1d1c1b, nx: 2});

  // green billboard
  caja(14.4, 16.6, 3.72, 5.98, 0.27, 0.35, 'liso', VERDE);
  aviso('frente', 15.2, 15.8, 5.68, 5.88, 0.262, 'PIZZA', {fondo: VERDE, tinta: 0xffffff});
  cuad([14.56, 5.08, 0.26], [16.44, 5.08, 0.26], [16.3, 5.62, 0.26], [14.7, 5.62, 0.26], 'liso', 0xf1efe9);
  cuad([14.7, 5.62, 0.26], [16.3, 5.62, 0.26], [15.9, 5.72, 0.26], [15.1, 5.72, 0.26], 'liso', 0xf1efe9);
  aviso('frente', 14.68, 16.32, 5.14, 5.57, 0.25, 'PAPA JOHNS', {fondo: 0xc4282f, tinta: 0xffffff});
  aviso('frente', 14.5, 16.45, 4.78, 4.98, 0.262, 'MEJORES INGREDIENTES', {fondo: VERDE, tinta: 0xffffff});
  aviso('frente', 14.5, 15.6, 4.55, 4.75, 0.262, 'MEJOR PIZZA', {fondo: VERDE, tinta: 0xffffff});
  disco(14.68, 4.13, 0.16, 0.16, 0.262, 0xffffff);
  disco(14.68, 4.13, 0.12, 0.12, 0.254, VERDE);
  aviso('frente', 14.9, 16.5, 3.92, 4.34, 0.262, '705-0505', {fondo: VERDE, tinta: 0xffffff});

  // red awning over the terrace
  inclinado(13.7, 18.75, 2.5, -1.4, 3.28, 0.36, 'liso', ROJO);
  cuad([13.7, 2.47, -1.4], [18.75, 2.47, -1.4], [18.75, 3.24, 0.36], [13.7, 3.24, 0.36], 'liso', 0x8f3331);
  caja(13.7, 18.75, 2.24, 2.5, -1.42, -1.39, 'liso', 0xa93a38);
  caja(13.7, 18.75, 3.2, 3.3, 0.3, 0.6, 'metal', 0x8f3331);
  for (const x of [13.75, 15.4, 17.05, 18.7]) {
    caja(x - 0.035, x + 0.035, 0, 2.48, -1.39, -1.32, 'metal', 0xd8d9d8);
    cuad([x - 0.02, 2.46, -1.38], [x + 0.02, 2.46, -1.38], [x + 0.02, 3.22, 0.36], [x - 0.02, 3.22, 0.36], 'metal', 0xc9caca);
  }

  // timber deck and dark slatted fence
  caja(13.7, 18.75, 0, 0.1, -1.4, 0.7, 'liso', 0x65564b);
  for (let i = 1; i < 9; i++) pano('frente', 13.7 + i * 0.56, 13.72 + i * 0.56, 0, 0.1, -1.405, 'liso', 0x3d332c);
  const cerca = (a, b) => {
    for (let j = 0; j < 6; j++) caja(a, b, 0.14 + j * 0.15, 0.26 + j * 0.15, -1.36, -1.32, 'liso', 0x2e2d2e);
    for (const x of [a, (a + b) / 2, b - 0.06]) caja(x, x + 0.06, 0.1, 1.08, -1.33, -1.27, 'liso', 0x222122);
  };
  cerca(13.75, 15.75);
  cerca(17.15, 18.7);
  for (let j = 0; j < 6; j++) caja(13.72, 13.76, 0.14 + j * 0.15, 0.26 + j * 0.15, -1.33, 0.36, 'liso', 0x2e2d2e);
  // timber planter at the entrance
  caja(15.75, 16.3, 0.1, 1.1, -1.38, -0.9, 'liso', 0xa8703c);
  caja(15.73, 16.32, 1.1, 1.15, -1.4, -0.88, 'liso', 0x2b2826);
  caja(15.73, 15.78, 0.1, 1.1, -1.4, -0.88, 'liso', 0x2b2826);
  caja(16.27, 16.32, 0.1, 1.1, -1.4, -0.88, 'liso', 0x2b2826);

  // wall lamp / camera on the white facade
  caja(13.1, 13.3, 4.35, 4.5, 0.45, 0.6, 'metal', 0xc8caca);

  // ---------- rear and side faces (inferred) ----------
  rejilla(2.2, 16.4, 2.7, 3.7, 5, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 26.9, {vidrio: VID, marco: METAL, nx: 3});
  }, {margenX: 0.6, margenY: 0.05});
  caja(8.4, 9.9, 0, 2.2, 26.9, 26.95, 'metal', 0x55595c);
  caja(9.14, 9.16, 0.03, 2.17, 26.95, 26.96, 'metal', 0x2a2c2e);
  for (let i = 0; i < 3; i++) {
    const z = 8 + i * 6;
    ventana('der', z, z + 1.6, 2.3, 3.2, 18.75, {vidrio: VID, marco: METAL, nx: 2});
  }
  // rooftop equipment
  caja(14.4, 15.6, 6.0, 6.09, 1.6, 2.8, 'metal', METAL);
  caja(11.6, 12.8, 4.7, 5.75, 21.5, 22.6, 'metal', 0xa6aaac);
}
