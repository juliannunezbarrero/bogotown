export const medidas = { ancho: 54.4, fondo: 35.8, alto: 23.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xbd7558, LAD2 = 0xa9624a, GRIS = 0x8b887d, GRISO = 0x6f6c63, SAL = 0xc8694b;
  const VID = 0x3b4854, MAR = 0x4b4138, BEI = 0xa79b86, OSC = 0x2b2a29, CLA = 0xd9d3c6;
  const H = 21, F = 24;
  const win = (c, a0, a1, y0, y1, p, nx, ny, o) =>
    ventana(c, a0, a1, y0, y1, p, Object.assign({ vidrio: VID, marco: MAR, nx: nx, ny: ny }, o || {}));
  const pisos = [6.2, 9.6, 12.8, 15.9, 18.9]; // window centres, floors 2-6

  // ---------- LEFT BLOCK (university) ----------
  caja(0, 14.2, 7.1, H, 0, F, 'ladrillo', LAD);
  caja(0, 14.2, 0, 7.1, 1.4, F, 'ladrillo', LAD);
  caja(0, 3.9, 0, 7.1, 0, 1.4, 'ladrillo', LAD);
  caja(10.5, 14.2, 0, 7.1, 0, 1.4, 'ladrillo', LAD);
  caja(3.9, 10.5, 3.5, 7.1, 0, 1.4, 'ladrillo', LAD);

  // ground floor
  win('frente', 1.0, 3.5, 1.75, 3.3, 0, 3, 2);
  aviso('frente', 1.1, 3.4, 2.35, 2.62, -0.08, 'UNIVERSIDAD SERGIO ARBOLEDA', { fondo: 0xb9c0c0, tinta: 0x26304a });
  win('frente', 10.75, 13.4, 1.4, 3.3, 0, 3, 2);
  for (const x of [1.0, 2.4, 11.2, 12.6]) {
    pano('frente', x, x + 0.8, 0.2, 0.68, -0.02, 'metal', 0xb9b4aa);
    for (let k = 1; k < 4; k++) pano('frente', x, x + 0.8, 0.2 + k * 0.12, 0.23 + k * 0.12, -0.03, 'metal', 0x716c65);
  }
  // recessed entrance, steps, planters
  caja(3.9, 10.5, 0, 0.9, 0.3, 1.4, 'ladrillo', LAD2);
  for (let i = 0; i < 5; i++) caja(5.6, 8.4, 0, 0.9 - i * 0.18, 0.3 - (i + 1) * 0.3, 0.3 - i * 0.3, 'ladrillo', LAD2);
  caja(3.9, 5.6, 0, 0.75, -0.6, 0.3, 'ladrillo', LAD);
  caja(8.4, 10.5, 0, 0.75, -0.6, 0.3, 'ladrillo', LAD);
  caja(4.0, 5.5, 0.75, 1.1, -0.5, 0.2, 'liso', 0x4c6238);
  caja(8.5, 10.4, 0.75, 1.1, -0.5, 0.2, 'liso', 0x4c6238);
  win('frente', 3.95, 5.8, 0.95, 3.45, 1.4, 2, 1);
  win('frente', 5.85, 8.2, 0.92, 3.45, 1.4, 4, 1, { marco: 0xc9c7c0 });
  win('frente', 8.25, 10.45, 0.95, 3.45, 1.4, 2, 1);
  caja(5.65, 5.72, 0.9, 1.9, -0.3, 0.4, 'metal', 0x9b9b98);
  caja(8.28, 8.35, 0.9, 1.9, -0.3, 0.4, 'metal', 0x9b9b98);

  // grey textured spandrel, sign and second-floor glazing
  caja(0.7, 14.0, 3.72, 5.2, -0.4, 0, 'concreto', GRIS);
  for (let k = 1; k < 7; k++) pano('frente', 0.7, 14.0, 3.72 + k * 0.21, 3.75 + k * 0.21, -0.415, 'concreto', GRISO);
  aviso('frente', 4.2, 9.9, 3.42, 3.7, -0.03, 'UNIVERSIDAD SERGIO ARBOLEDA - POSGRADOS', { fondo: LAD2, tinta: 0xd8c8b4 });
  const f2 = [[0.8, 3.65, 2], [3.95, 6.45, 2], [6.75, 10.55, 3], [10.85, 13.5, 2]];
  for (const w of f2) win('frente', w[0], w[1], 5.25, 7.0, 0, w[2], 1);
  for (const x of [3.67, 6.47, 10.57]) caja(x, x + 0.26, 5.2, 7.1, -0.25, 0, 'concreto', BEI);

  // projecting upper brick frame
  caja(0, 14.2, 7.1, 9.1, -0.9, 0, 'ladrillo', LAD);
  caja(0, 1, 9.1, 19.7, -0.9, 0, 'ladrillo', LAD);
  caja(13.2, 14.2, 9.1, 19.7, -0.9, 0, 'ladrillo', LAD);
  caja(0, 14.2, 19.7, H, -0.9, 0, 'ladrillo', LAD);
  pano('frente', 0, 14.2, 7.1, 7.22, -0.915, 'ladrillo', LAD2);
  pano('frente', 0.9, 13.3, 8.98, 9.1, -0.915, 'ladrillo', LAD2);
  // recessed bay with grey spandrels
  caja(1, 13.2, 9.1, 19.7, -0.4, 0, 'concreto', GRIS);
  const f3 = [[1.05, 3.3, 2], [3.6, 6.5, 2], [6.8, 10.0, 2], [10.3, 13.15, 2]];
  for (const w of f3) win('frente', w[0], w[1], 9.12, 10.75, -0.4, w[2], 1, { vidrio: 0x6b7780 });
  for (const x of [3.32, 6.52, 10.02]) caja(x, x + 0.26, 9.1, 10.95, -0.6, -0.4, 'concreto', BEI);
  for (const yc of [12.8, 15.9]) {
    win('frente', 1.05, 3.35, yc - 0.75, yc + 0.75, -0.4, 3, 1, { vidrio: 0x7d858a });
    win('frente', 10.85, 13.15, yc - 0.75, yc + 0.75, -0.4, 3, 1, { vidrio: 0x7d858a });
  }
  for (const w of f3) win('frente', w[0], w[1], 18.3, 19.6, -0.4, w[2], 1, { vidrio: 0x7d858a });
  // brick box carrying the coat of arms
  caja(3.4, 10.8, 10.95, 13.1, -1.0, -0.4, 'ladrillo', LAD);
  caja(3.4, 10.8, 17.5, 18.25, -1.0, -0.4, 'ladrillo', LAD);
  caja(3.4, 4.8, 13.1, 17.5, -1.0, -0.4, 'ladrillo', LAD);
  caja(9.4, 10.8, 13.1, 17.5, -1.0, -0.4, 'ladrillo', LAD);
  pano('frente', 4.8, 9.4, 13.1, 17.5, -0.42, 'metal', 0xb3b5b2);
  for (let i = 1; i < 23; i++) pano('frente', 4.8 + i * 0.2 - 0.03, 4.8 + i * 0.2 + 0.03, 13.1, 17.5, -0.44, 'metal', 0x7c7f7f);
  // shield
  const AZ = 0x27305f, AM = 0xe3d33c, cx = 7.1;
  const escudo = (w, yt, yb, yp, z, c) => {
    caja(cx - w, cx + w, yb, yt, z, -0.42, 'liso', c);
    cuad([cx - w, yb, z], [cx, yp, z], [cx + w, yb, z], [cx, yb, z], 'liso', c);
    cuad([cx - w, yb, z], [cx, yp, z], [cx, yp, -0.42], [cx - w, yb, -0.42], 'liso', c);
    cuad([cx + w, yb, z], [cx, yp, z], [cx, yp, -0.42], [cx + w, yb, -0.42], 'liso', c);
  };
  escudo(1.75, 17.15, 14.6, 13.35, -0.62, AZ);
  escudo(1.52, 16.95, 14.7, 13.65, -0.65, AM);
  const zt = -0.67;
  const rama = (x0, y0, x1, y1, g) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy), nx = -dy / l * g, ny = dx / l * g;
    cuad([x0 + nx, y0 + ny, zt], [x1 + nx, y1 + ny, zt], [x1 - nx, y1 - ny, zt], [x0 - nx, y0 - ny, zt], 'liso', AZ);
  };
  rama(cx, 13.7, cx, 16.95, 0.15);
  for (const s of [-1, 1]) {
    rama(cx, 14.7, cx + s * 1.4, 15.45, 0.08);
    rama(cx, 15.3, cx + s * 1.4, 16.1, 0.08);
    rama(cx, 15.9, cx + s * 0.85, 16.45, 0.07);
    rama(cx + s * 0.5, 15.55, cx + s * 0.45, 16.9, 0.06);
    rama(cx + s * 0.95, 15.8, cx + s * 0.9, 16.9, 0.06);
    rama(cx + s * 0.8, 15.1, cx + s * 1.35, 14.85, 0.06);
  }

  // roof terrace with dark pergola
  techo(0, 14.2, -0.9, F, H + 0.02, 'concreto', 0x8d877d);
  baranda('frente', 0.1, 14.1, H, -0.75, { alto: 0.95, color: 0x55585a, vidrio: 0x8fa0a8 });
  baranda('izq', -0.75, 9, H, 0.1, { alto: 0.95, color: 0x55585a, vidrio: 0x8fa0a8 });
  caja(0.6, 13.6, H, 22.9, 3.2, 9, 'vidrio', 0x55646c);
  for (let i = 0; i <= 6; i++) {
    const x = 0.3 + i * 2.2;
    caja(x, x + 0.12, H, 22.55, -0.5, -0.38, 'metal', OSC);
    caja(x, x + 0.12, H, 23.05, 3.1, 3.22, 'metal', OSC);
  }
  inclinado(0.1, 14.1, 22.5, -0.8, 23.4, 9.1, 'metal', 0x4c4a48);
  cuad([0.1, 22.48, -0.8], [14.1, 22.48, -0.8], [14.1, 23.38, 9.1], [0.1, 23.38, 9.1], 'metal', 0x3a3836);
  caja(0.1, 14.1, 22.4, 22.55, -0.85, -0.75, 'metal', OSC);
  for (let i = 0; i <= 14; i++) {
    const x = 0.1 + i;
    cuad([x - 0.04, 22.53, -0.8], [x + 0.04, 22.53, -0.8], [x + 0.04, 23.43, 9.1], [x - 0.04, 23.43, 9.1], 'metal', 0x9a9a96);
  }

  // ---------- LINK BAY ----------
  caja(14.2, 17.5, 0, H, 0, F, 'ladrillo', LAD);
  caja(14.3, 14.38, 0, 7.1, -0.08, 0, 'metal', OSC);
  for (const yc of pisos) {
    win('frente', 15.1, 16.9, yc - 0.8, yc + 0.8, 0, 3, 2);
    pano('frente', 15.0, 17.0, yc + 0.8, yc + 1.0, -0.015, 'ladrillo', LAD2);
  }
  // publications display window
  caja(14.6, 17.4, 0.45, 1.35, -0.3, 0, 'liso', 0xd08d75);
  caja(14.6, 17.4, 3.75, 3.95, -0.3, 0, 'liso', 0xd08d75);
  caja(14.6, 14.85, 1.35, 3.75, -0.3, 0, 'liso', 0xd08d75);
  caja(17.15, 17.4, 1.35, 3.75, -0.3, 0, 'liso', 0xd08d75);
  win('frente', 14.85, 17.15, 1.35, 3.75, -0.12, 2, 1);
  aviso('frente', 14.95, 17.05, 3.35, 3.68, -0.2, 'PUBLICACIONES', { fondo: 0x24413f, tinta: 0xe8e4d8 });

  // ---------- GREY TOWER WITH BOOKSHOP ----------
  caja(17.5, 25.9, 4.0, 21.2, 0.1, F, 'concreto', GRIS);
  caja(17.5, 20.1, 0, 4.0, 0.1, F, 'concreto', GRIS);
  caja(23.6, 25.9, 0, 4.0, 0.1, F, 'concreto', GRIS);
  caja(20.1, 23.6, 0, 4.0, 2.2, F, 'liso', SAL);
  for (let k = 1; k < 53; k++) { // block coursing
    const y = k * 0.4;
    pano('frente', 17.5, 19.6, y, y + 0.03, 0.085, 'concreto', GRISO);
    pano('frente', 24.2, 25.9, y, y + 0.03, 0.085, 'concreto', GRISO);
  }
  // brick portal
  caja(19.6, 20.1, 0, 4.05, -0.3, 0.1, 'ladrillo', LAD2);
  caja(23.6, 24.1, 0, 4.05, -0.3, 0.1, 'ladrillo', LAD2);
  caja(20.1, 23.6, 3.55, 4.05, -0.3, 0.1, 'ladrillo', LAD2);
  pano('der', 0.1, 2.2, 0, 4.0, 20.12, 'liso', SAL);
  pano('izq', 0.1, 2.2, 0, 4.0, 23.58, 'liso', SAL);
  aviso('frente', 20.6, 23.1, 3.62, 3.98, -0.33, 'LIBRERIA', { fondo: LAD2, tinta: 0xd2cdc4 });
  caja(20.1, 23.6, 0, 1.14, 0.7, 2.2, 'ladrillo', LAD2);
  for (let i = 0; i < 6; i++) {
    const a = i > 3 ? 19.6 : 20.1, b = i > 3 ? 24.1 : 23.6;
    caja(a, b, 0, 0.96 - i * 0.17, 0.7 - (i + 1) * 0.3, 0.7 - i * 0.3, 'ladrillo', i % 2 ? LAD2 : LAD);
  }
  win('frente', 21.8, 23.5, 1.16, 3.45, 2.2, 3, 1, { marco: 0xcfcac0 });
  // floor 2 glazing in the shadow of the bay
  win('frente', 20.3, 23.7, 5.3, 7.15, 0.1, 3, 1, { vidrio: 0x252d33 });
  caja(18.8, 20.0, 5.3, 6.1, -0.05, 0.1, 'liso', 0x9c9f9e);
  // third-floor projecting box
  caja(19.5, 24.3, 7.4, 9.0, -1.2, 0.1, 'ladrillo', LAD);
  pano('frente', 19.5, 24.3, 7.4, 7.52, -1.215, 'ladrillo', LAD2);
  pano('frente', 19.5, 24.3, 8.86, 9.0, -1.215, 'ladrillo', LAD2);
  caja(19.6, 24.2, 9.0, 10.75, -1.05, 0.1, 'liso', OSC);
  win('frente', 19.65, 24.15, 9.02, 10.7, -1.05, 4, 2);
  win('der', -1.0, 0.05, 9.02, 10.7, 24.2, 2, 2);
  win('izq', -1.0, 0.05, 9.02, 10.7, 19.6, 2, 2);
  // upper brick bay, stepped jambs, grey infill
  caja(19.5, 24.3, 10.75, 11.9, -1.0, 0.1, 'ladrillo', LAD);
  caja(19.5, 20.2, 11.9, 20.2, -1.0, 0.1, 'ladrillo', LAD);
  caja(23.6, 24.3, 11.9, 20.2, -1.0, 0.1, 'ladrillo', LAD);
  caja(19.5, 24.3, 20.2, 21.2, -1.0, 0.1, 'ladrillo', LAD);
  caja(20.2, 23.6, 11.9, 20.2, -0.65, 0.1, 'concreto', GRIS);
  caja(20.2, 20.6, 18.0, 20.2, -0.85, -0.65, 'ladrillo', LAD);
  caja(23.2, 23.6, 18.0, 20.2, -0.85, -0.65, 'ladrillo', LAD);
  win('frente', 20.25, 23.55, 12.0, 13.6, -0.65, 3, 2);
  win('frente', 20.25, 23.55, 15.1, 16.7, -0.65, 3, 2);
  win('frente', 20.65, 23.15, 18.1, 19.7, -0.65, 3, 2);
  // gable
  const gx0 = 19.5, gx1 = 24.3, gm = 21.9, gy = 21.2, gp = 22.7;
  for (const z of [-1.0, 3]) cuad([gx0, gy, z], [gm, gy, z], [gx1, gy, z], [gm, gp, z], 'ladrillo', LAD);
  cuad([gx0, gy, -1.0], [gm, gp, -1.0], [gm, gp, 3], [gx0, gy, 3], 'ladrillo', LAD2);
  cuad([gx1, gy, -1.0], [gm, gp, -1.0], [gm, gp, 3], [gx1, gy, 3], 'ladrillo', LAD2);
  cuad([gx0, gy, -1.03], [gx0 + 0.45, gy, -1.03], [gm, gp - 0.28, -1.03], [gm, gp, -1.03], 'ladrillo', LAD2);
  cuad([gx1, gy, -1.03], [gx1 - 0.45, gy, -1.03], [gm, gp - 0.28, -1.03], [gm, gp, -1.03], 'ladrillo', LAD2);

  // ---------- RIGHT BRICK BAY ----------
  caja(25.9, 29, 0, 21.2, 0, F, 'ladrillo', LAD);
  for (const yc of pisos) {
    win('frente', 26.6, 28.35, yc - 0.8, yc + 0.8, 0, 3, 2);
    pano('frente', 26.5, 28.45, yc + 0.8, yc + 1.0, -0.015, 'ladrillo', LAD2);
    pano('frente', 26.5, 28.45, yc - 0.93, yc - 0.8, -0.015, 'ladrillo', LAD2);
  }
  pano('frente', 25.9, 29, 21.0, 21.2, -0.015, 'ladrillo', LAD2);
  // bookshop display window
  caja(26.05, 28.85, 0.6, 0.8, -0.35, 0, 'liso', CLA);
  caja(26.05, 28.85, 3.8, 3.95, -0.35, 0, 'liso', CLA);
  caja(26.05, 26.2, 0.8, 3.8, -0.35, 0, 'liso', CLA);
  caja(28.7, 28.85, 0.8, 3.8, -0.35, 0, 'liso', CLA);
  win('frente', 26.2, 28.7, 0.8, 3.8, -0.2, 2, 1);
  aviso('frente', 26.22, 28.68, 3.05, 3.76, -0.29, 'SUSPENSO, OBSESIÓN Y SECRETOS EN CADA PÁGINA', { fondo: 0x2b2340, tinta: 0xf0ecf4 });
  const lib = [0xd8c9a0, 0xb5483c, 0xe6e2d8, 0x4d7f94, 0xd99a3e, 0x6b8c5a, 0xc7b7c9];
  for (let j = 0; j < 3; j++) {
    pano('frente', 26.28, 28.62, 0.93 + j * 0.55, 0.98 + j * 0.55, -0.23, 'liso', CLA);
    for (let i = 0; i < 9; i++) {
      const x = 26.32 + i * 0.255;
      pano('frente', x, x + 0.19, 0.98 + j * 0.55, 1.26 + j * 0.55 + (i % 3) * 0.04, -0.23, 'liso', lib[(i * 3 + j * 2) % 7]);
    }
  }
  caja(26.1, 28.8, 0.05, 0.3, -0.03, 0, 'liso', OSC);

  // roof of the right half
  techo(14.2, 17.5, 0, F, H + 0.02, 'concreto', 0x8d877d);
  techo(17.5, 29, 0.1, F, 21.22, 'concreto', 0x8d877d);
  baranda('frente', 24.4, 28.9, 21.2, 0.2, { alto: 0.6, color: 0x8d9294, vidrio: 0x9fb0b8 });
  baranda('der', 0.2, 10, 21.2, 28.9, { alto: 0.6, color: 0x8d9294, vidrio: 0x9fb0b8 });
  caja(27.35, 27.45, 21.2, 22.0, 0.8, 0.9, 'metal', OSC);
  caja(27.1, 27.7, 21.9, 22.4, 0.65, 1.05, 'metal', OSC);
  caja(16, 21, H, 23.2, 13, 19, 'ladrillo', LAD2);
  techo(16, 21, 13, 19, 23.22, 'concreto', 0x8d877d);
  win('frente', 17, 20, 21.7, 22.8, 13, 3, 1);
  caja(3, 5, H, 22, 15, 17, 'metal', 0x9a9c9a);
  caja(24, 26, 21.2, 22.1, 14, 16, 'metal', 0x9a9c9a);

  // ---------- REAR WING behind the right neighbour ----------
  caja(29, 37, 0, 18.6, 12, F, 'ladrillo', LAD);
  techo(29, 37, 12, F, 18.62, 'concreto', 0x8d877d);
  baranda('frente', 29.1, 36.9, 18.6, 12.1, { alto: 0.6, color: 0x8d9294, vidrio: 0x9fb0b8 });
  baranda('der', 12.1, 23.9, 18.6, 36.9, { alto: 0.6, color: 0x8d9294, vidrio: 0x9fb0b8 });
  win('frente', 29.4, 30.4, 15.1, 16.5, 12, 1, 2);
  rejilla(13, 23, 4.8, 17.6, 3, 4, (a0, a1, y0, y1) => win('der', a0, a1, y0, y1, 37, 3, 2), { margenX: 0.8, margenY: 0.8 });

  // ---------- LOWER BACK VOLUMES (hidden from the street, fill the depth and width of the lot) ----------
  const XR = 54.32, ZR = 35.72, XC = 22, ZL = 27, HC = 14.4, HL = 11.2;
  caja(XC, 37, 0, HC, F, ZR, 'ladrillo', LAD);
  techo(XC, 37, F, ZR, HC + 0.02, 'concreto', 0x8d877d);
  caja(37, XR, 0, HL, ZL, ZR, 'ladrillo', LAD);
  techo(37, XR, ZL, ZR, HL + 0.02, 'concreto', 0x8d877d);
  // parapets
  caja(XC, 37, HC, HC + 0.6, ZR - 0.2, ZR, 'ladrillo', LAD2);
  caja(XC, XC + 0.2, HC, HC + 0.6, F, ZR - 0.2, 'ladrillo', LAD2);
  caja(36.8, 37, HC, HC + 0.6, F, ZR - 0.2, 'ladrillo', LAD2);
  caja(37, XR, HL, HL + 0.6, ZL, ZL + 0.2, 'ladrillo', LAD2);
  caja(37, XR, HL, HL + 0.6, ZR - 0.2, ZR, 'ladrillo', LAD2);
  caja(XR - 0.2, XR, HL, HL + 0.6, ZL + 0.2, ZR - 0.2, 'ladrillo', LAD2);
  // windows
  rejilla(XC + 0.4, 36.6, 0.8, 14.0, 4, 4, (a0, a1, y0, y1) => win('fondo', a0, a1, y0, y1, ZR, 3, 2), { margenX: 0.8, margenY: 0.8 });
  rejilla(F + 0.6, ZR - 0.4, 0.8, 14.0, 3, 4, (a0, a1, y0, y1) => win('izq', a0, a1, y0, y1, XC, 3, 2), { margenX: 0.8, margenY: 0.8 });
  rejilla(37.6, XR - 0.4, 0.8, 10.8, 5, 3, (a0, a1, y0, y1) => {
    win('frente', a0, a1, y0, y1, ZL, 3, 2);
    win('fondo', a0, a1, y0, y1, ZR, 3, 2);
  }, { margenX: 0.8, margenY: 0.8 });

  // ---------- SIDES AND BACK ----------
  // right party wall: a few small openings on the top floors
  for (const yc of [15.9, 18.9]) for (const z of [4, 8]) win('der', z, z + 1.1, yc - 0.6, yc + 0.6, 29, 2, 1);
  // slab lines on the blank party walls
  for (const y of [4.4, 7.8, 11.1, 14.3, 17.4]) {
    pano('izq', 0, F, y, y + 0.2, -0.0, 'concreto', 0xa58a78);
    pano('der', 0, 12, y, y + 0.2, 29.015, 'concreto', 0xa58a78);
    pano('fondo', 0, y > 15 ? 29 : XC, y, y + 0.2, F + 0.015, 'concreto', 0xa58a78);
  }
  // back facade (windows only where the lower back volume does not cover it)
  rejilla(0.6, 28.4, 4.6, 20.6, 8, 5, (a0, a1, y0, y1) => {
    if (a1 < XC || y0 > HC + 0.6) win('fondo', a0, a1, y0, y1, F, 3, 2);
  }, { margenX: 0.75, margenY: 0.8 });
  rejilla(0.6, 28.4, 0.6, 4.2, 8, 1, (a0, a1, y0, y1, i) => {
    if (a1 > XC) return;
    if (i === 3) {
      pano('fondo', a0, a1, 0, 2.8, F + 0.03, 'metal', 0x5b5d5e);
    } else {
      win('fondo', a0, a1, y0 + 0.5, y1, F, 3, 1);
    }
  }, { margenX: 0.75, margenY: 0.5 });
  rejilla(29.4, 36.8, 15.0, 18.2, 2, 1, (a0, a1, y0, y1) => win('fondo', a0, a1, y0, y1, F, 3, 2), { margenX: 0.8, margenY: 0.8 });
}
