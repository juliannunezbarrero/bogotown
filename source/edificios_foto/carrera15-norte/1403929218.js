export const medidas = { ancho: 25.9, fondo: 19.8, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d4d8, AMARILLO = 0xe0b01c, MAGENTA = 0x9c3a74, NEGRO = 0x1b1b1e;
  const BRONCE = 0x6b5638, ORO = 0xb08a3a, GRIS = 0x8f8f8c, VID = 0x2c3438, VIDCLARO = 0x7f9094;
  const TEJA = 0x6f6c69, MURO = 0xbdb9b0, LAD = 0x8a5a48;

  // disc on a plane facing the street
  const disco = (cx, cy, r, z, color, ry = r) => {
    const n = 16;
    const pt = i => {
      const a = i * 2 * Math.PI / n;
      return [cx + r * Math.cos(a), cy + ry * Math.sin(a), z];
    };
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], pt(i), pt(i + 1), pt(i + 2), 'liso', color);
  };
  // four-sided roof with a ridge along z (or a pyramid if the ridge has no length)
  const cubierta = (x0, x1, z0, z1, y0, y1, zr0, zr1, color, mat) => {
    const xm = (x0 + x1) / 2, zm = (z0 + z1) / 2;
    if (zr1 - zr0 > 0.01) {
      cuad([x0, y0, z0], [x0, y0, z1], [xm, y1, zr1], [xm, y1, zr0], mat, color);
      cuad([x1, y0, z0], [x1, y0, z1], [xm, y1, zr1], [xm, y1, zr0], mat, color);
    } else {
      cuad([x0, y0, z0], [x0, y0, zm], [x0, y0, z1], [xm, y1, zr0], mat, color);
      cuad([x1, y0, z0], [x1, y0, zm], [x1, y0, z1], [xm, y1, zr0], mat, color);
    }
    cuad([x0, y0, z0], [xm, y0, z0], [x1, y0, z0], [xm, y1, zr0], mat, color);
    cuad([x0, y0, z1], [xm, y0, z1], [x1, y0, z1], [xm, y1, zr1], mat, color);
  };

  // ───────── MAIN MASSES ─────────
  caja(0.1, 5.9, 0, 4.1, 1.7, 19.35, 'liso', BLANCO);
  caja(5.9, 13.4, 0, 4.1, 0.5, 19.4, 'liso', MURO);
  caja(13.4, 18.6, 0, 4.1, 1.5, 19.5, 'liso', MURO);
  caja(18.6, 25.8, 0, 4.1, 0.9, 19.5, 'liso', MURO);
  techo(0.15, 25.75, 1.75, 19.3, 4.12, 'concreto', 0x85837f);
  // side and rear parapets
  caja(0.1, 0.3, 4.1, 4.4, 1.7, 19.35, 'liso', BLANCO);
  caja(25.6, 25.8, 4.1, 4.6, 0.9, 19.5, 'liso', MURO);
  caja(0.1, 25.8, 4.1, 4.4, 19.15, 19.35, 'liso', MURO);

  // ───────── 1. ARTES Y BRONCES (set back) ─────────
  caja(0.1, 5.9, 4.1, 4.4, 1.7, 1.95, 'liso', BLANCO);
  caja(0.05, 5.9, 4.3, 4.42, 1.63, 2.0, 'liso', 0xa9adb5);
  caja(0.12, 5.75, 2.98, 4.12, 1.62, 1.7, 'liso', NEGRO);
  aviso('frente', 1.0, 5.65, 3.05, 4.05, 1.6, 'ARTES Y BRONCES', {fondo: 0x1b1b1e, tinta: 0xe4e4e4});
  pano('frente', 0.14, 0.95, 3.0, 4.1, 1.6, 'liso', 0xc6a262);
  aviso('frente', 0.45, 0.93, 3.4, 3.9, 1.585, 'AB', {fondo: 0xc6a262, tinta: 0x4a6a80});
  caja(0.26, 0.36, 3.15, 3.8, 1.585, 1.62, 'liso', 0x3b2c1c);
  disco(0.31, 3.88, 0.08, 1.585, 0x3b2c1c);
  ventana('frente', 0.5, 2.6, 0.3, 2.75, 1.7, {vidrio: VIDCLARO, marco: 0xbfc2c4, nx: 2, ny: 1});
  caja(0.42, 2.68, 2.75, 2.95, 1.62, 1.7, 'metal', 0xb8babd);
  ventana('frente', 3.05, 5.1, 0.1, 2.75, 1.7, {vidrio: VIDCLARO, marco: 0xbfc2c4, nx: 3, ny: 1});
  caja(2.97, 5.18, 2.75, 2.95, 1.62, 1.7, 'metal', 0xb8babd);
  caja(4.32, 4.36, 0.9, 1.5, 1.6, 1.7, 'metal', 0xdddddd);
  caja(0.1, 5.88, 0, 0.12, 1.64, 1.7, 'concreto', 0x77777a);
  caja(5.35, 5.6, 2.35, 2.6, 1.64, 1.7, 'metal', 0x9a9a9a);

  // ───────── 2. DOG'S SCHOOL CLUB ─────────
  caja(5.9, 9.3, 3.15, 4.5, 0, 0.7, 'liso', AMARILLO);
  caja(5.9, 9.3, 4.5, 4.62, -0.08, 0.75, 'liso', 0xc99a14);
  caja(5.9, 9.3, 3.12, 3.22, -0.06, 0.1, 'liso', 0xc99a14);
  caja(5.9, 6.3, 0, 3.15, 0, 0.5, 'liso', AMARILLO);
  caja(9.1, 9.3, 0, 3.15, 0, 0.5, 'liso', AMARILLO);
  caja(5.9, 5.95, 0, 4.5, 0.5, 1.7, 'liso', AMARILLO);
  for (let k = 0; k < 3; k++) {
    const y = 3.52 + k * 0.2;
    caja(5.92, 6.6, y, y + 0.05, -0.03, 0, 'liso', NEGRO);
    caja(8.95, 9.28, y, y + 0.05, -0.03, 0, 'liso', NEGRO);
  }
  aviso('frente', 7.12, 8.92, 3.62, 4.05, -0.02, "Dog's School Club", {fondo: 0xf2efe6, tinta: 0x1b1b1e});
  aviso('frente', 8.35, 8.85, 3.38, 3.6, -0.02, 'Spa', {fondo: AMARILLO, tinta: 0x1b1b1e});
  disco(6.85, 3.82, 0.27, -0.02, 0xf2efe6);
  disco(6.85, 3.82, 0.21, -0.035, 0xe0a020);
  disco(6.85, 3.77, 0.09, -0.05, 0xf2efe6);
  for (let k = 0; k < 3; k++) disco(6.75 + k * 0.1, 3.91, 0.035, -0.05, 0xf2efe6);
  caja(6.1, 9.25, 2.65, 3.12, -0.06, 0.5, 'liso', NEGRO);
  aviso('frente', 6.2, 7.5, 2.7, 3.07, -0.08, '304 3495072', {fondo: 0x1b1b1e, tinta: 0xf0f0f0});
  aviso('frente', 7.65, 9.2, 2.7, 3.07, -0.08, 'Agenda tu cita', {fondo: 0x1b1b1e, tinta: 0xe0b01c});
  ventana('frente', 6.35, 7.45, 0.08, 2.6, 0.5, {vidrio: 0x23282b, marco: 0x222222, nx: 1, ny: 1});
  // white security grille on the door
  for (let k = 0; k < 7; k++) caja(6.4, 7.42, 0.15 + k * 0.19, 0.175 + k * 0.19, 0.38, 0.42, 'metal', 0xe6e6e6);
  for (let k = 0; k < 5; k++) caja(6.4 + k * 0.25, 6.425 + k * 0.25, 0.08, 1.32, 0.38, 0.5, 'metal', 0xe6e6e6);
  caja(7.45, 9.1, 0, 0.4, 0.2, 0.5, 'liso', AMARILLO);
  ventana('frente', 7.55, 9.05, 0.42, 2.6, 0.5, {vidrio: VID, marco: 0x222222, nx: 2, ny: 1});

  // ───────── 3. ALIX DECORACIONES ─────────
  caja(9.3, 13.4, 3.05, 4.5, 0, 0.7, 'liso', MAGENTA);
  caja(9.3, 13.4, 4.5, 4.6, -0.08, 0.75, 'liso', 0x7d2b5c);
  caja(9.3, 9.6, 0, 3.05, 0, 0.5, 'liso', MAGENTA);
  caja(12.98, 13.4, 0, 3.05, 0, 0.5, 'liso', MAGENTA);
  caja(9.5, 13.25, 3.08, 4.4, -0.1, 0, 'liso', 0x1c1c4c);
  aviso('frente', 9.55, 10.75, 3.95, 4.25, -0.12, 'ARTE Y', {fondo: 0x1c1c4c, tinta: 0xffffff});
  aviso('frente', 9.55, 10.75, 3.67, 3.95, -0.12, 'DISEÑO CON', {fondo: 0x1c1c4c, tinta: 0xffffff});
  aviso('frente', 9.55, 10.75, 3.38, 3.67, -0.12, 'GLOBOS', {fondo: 0x1c1c4c, tinta: 0xffffff});
  aviso('frente', 11.9, 13.2, 3.85, 4.15, -0.12, 'TIENDA DE', {fondo: 0x2a1c5c, tinta: 0xffffff});
  aviso('frente', 11.9, 13.2, 3.52, 3.85, -0.12, 'REGALOS', {fondo: 0x2a1c5c, tinta: 0xffffff});
  aviso('frente', 9.6, 13.15, 3.12, 3.29, -0.12, '@alix_decoraciones   @alix_decoraciones', {fondo: 0x1c1c4c, tinta: 0xe8e8ff});
  disco(11.33, 3.84, 0.5, -0.12, 0xf4f4f4);
  const arco = [0xe0484c, 0xf0a030, 0xf2dc50, 0x58b868, 0x4a9ad8, 0xf4f4f4];
  for (let k = 0; k < arco.length; k++) disco(11.33, 3.96, 0.31 - k * 0.04, -0.132 - k * 0.009, arco[k]);
  aviso('frente', 10.98, 11.68, 3.6, 3.86, -0.2, 'ALIX', {fondo: 0xf4f4f4, tinta: 0xd0508c});
  // address band with balloons
  caja(9.5, 13.25, 2.45, 3.05, -0.08, 0.1, 'liso', 0x6a5278);
  const globos = [0xe07a50, 0xe8c050, 0x58a8a0, 0xc05090, 0x7a90d0, 0x9cc060];
  for (let k = 0; k < 15; k++) disco(9.68 + k * 0.245, 2.83 + ((k * 7) % 3 - 1) * 0.07, 0.1, -0.095, globos[k % 6]);
  aviso('frente', 10.4, 12.4, 2.47, 2.7, -0.115, 'AV. CRA 15 #105A-82', {fondo: 0xf0eef0, tinta: 0x2a2a50});
  ventana('frente', 9.65, 11.95, 0.12, 2.42, 0.5, {vidrio: VID, marco: 0x2a2428, nx: 4, ny: 1});
  ventana('frente', 12.0, 12.93, 0.05, 2.42, 0.5, {vidrio: 0x1f2426, marco: 0x1c1c1c, nx: 1, ny: 1});
  for (let k = 0; k < 7; k++) caja(12.08 + k * 0.125, 12.1 + k * 0.125, 0.05, 2.42, 0.4, 0.5, 'metal', 0x1c1c1c);
  aviso('frente', 12.05, 12.65, 1.42, 1.64, 0.38, 'ABIERTO', {fondo: 0xf2f2f2, tinta: 0xc02030});
  caja(9.6, 12.98, 0, 0.12, 0.3, 0.5, 'concreto', 0x6b5a56);

  // ───────── 4. TOSTAO' ─────────
  caja(13.4, 18.6, 3.35, 4.9, 0, 1.6, 'liso', NEGRO);
  caja(13.4, 18.6, 4.9, 5.0, -0.08, 1.65, 'liso', 0x2a2a2d);
  caja(13.65, 18.35, 3.5, 4.65, -0.12, 0, 'metal', 0xd4d5d8);
  for (let k = 0; k < 46; k++) {
    const x = 13.7 + k * 0.1;
    pano('frente', x, x + 0.03, 3.52, 4.63, -0.13, 'liso', 0xa9abb0);
  }
  aviso('frente', 14.95, 17.05, 3.9, 4.45, -0.15, "TOSTAO'", {fondo: 0xd4d5d8, tinta: 0x151515});
  aviso('frente', 15.55, 16.45, 3.66, 3.86, -0.15, 'Café & Pan', {fondo: 0xd4d5d8, tinta: 0x151515});
  // piers: concrete at the bottom, gold above
  for (const [a, b] of [[13.4, 13.75], [16.1, 16.4], [18.3, 18.6]]) {
    caja(a, b, 0, 1.3, 0, 1.5, 'concreto', 0x8c8c8a);
    caja(a, b, 1.3, 3.35, 0.03, 1.5, 'liso', a < 14 ? 0xc8a850 : ORO);
  }
  // recessed entrance
  caja(13.75, 16.1, 2.5, 2.6, 0.1, 1.5, 'metal', 0xc9c9c6);
  ventana('frente', 13.8, 16.05, 2.62, 3.32, 0.35, {vidrio: 0x9aa6a4, marco: 0xc9c9c6, nx: 2, ny: 1});
  caja(13.75, 16.1, 2.6, 3.35, 0.35, 1.5, 'liso', 0xd8d6ce);
  ventana('frente', 13.85, 16.0, 0.08, 2.46, 1.5, {vidrio: 0x2a2624, marco: 0x8a8a88, nx: 3, ny: 1});
  // open glass leaf
  caja(15.98, 16.04, 0.05, 2.45, 0.15, 1.3, 'vidrio', 0x8fa09c);
  caja(13.5, 16.3, 0, 0.1, -0.9, 0.1, 'concreto', 0xa39d92);
  // shop window
  caja(16.4, 18.3, 0, 3.35, 0.35, 1.5, 'liso', 0x3a3a38);
  caja(16.4, 18.3, 0, 0.3, 0.1, 0.35, 'concreto', 0x7d7d7b);
  ventana('frente', 16.45, 18.25, 0.35, 1.35, 0.35, {vidrio: 0x3a3733, marco: ORO, nx: 2, ny: 1});
  ventana('frente', 16.45, 18.25, 1.4, 3.3, 0.35, {vidrio: 0x5b6a68, marco: ORO, nx: 2, ny: 1});
  aviso('frente', 17.75, 18.2, 2.5, 3.1, 0.27, 'MAÑANA', {fondo: 0xe9ece0, tinta: 0x3c6a3a});
  aviso('frente', 17.75, 18.2, 1.6, 2.4, 0.27, 'COMBOS', {fondo: 0xc9d8a8, tinta: 0x7a3a20});
  aviso('frente', 17.05, 17.5, 1.85, 2.15, 0.27, 'MENÚ', {fondo: 0xf0dc90, tinta: 0x3a2a18});
  disco(16.68, 2.05, 0.15, 0.27, 0x2f7a5c);

  // ───────── 5. BRONZE PORTAL WITH THE SHEEP LOGO ─────────
  caja(18.6, 20.95, 3.05, 5.7, -0.25, 1.2, 'liso', BRONCE);
  caja(18.5, 21.05, 5.7, 5.88, -0.38, 1.3, 'liso', 0x59472e);
  caja(18.6, 18.98, 0, 3.05, -0.25, 0.9, 'liso', BRONCE);
  caja(20.57, 20.95, 0, 3.05, -0.25, 0.9, 'liso', BRONCE);
  caja(18.92, 20.63, 3.25, 5.5, -0.32, -0.25, 'liso', 0x151517);
  caja(18.6, 20.95, 2.95, 3.08, -0.42, -0.2, 'liso', 0x7d6644);
  // logo: clippers at the sides, wool, face and glasses
  const lx = 19.78, ly = 4.42;
  caja(lx - 0.76, lx - 0.52, ly - 0.32, ly + 0.32, -0.35, -0.32, 'liso', 0xe8e8e8);
  caja(lx + 0.52, lx + 0.76, ly - 0.32, ly + 0.32, -0.35, -0.32, 'liso', 0xe8e8e8);
  disco(lx, ly, 0.62, -0.36, 0xf0f0f0);
  disco(lx, ly, 0.54, -0.372, 0x1a1a1a);
  for (let k = 0; k < 9; k++) {
    const a = k * 2 * Math.PI / 9;
    disco(lx + 0.31 * Math.cos(a), ly + 0.06 + 0.29 * Math.sin(a), 0.15, -0.384, 0xe6e6e6);
  }
  disco(lx, ly + 0.05, 0.3, -0.396, 0xe6e6e6);
  disco(lx + 0.05, ly - 0.1, 0.2, -0.408, 0x28282a, 0.27);
  disco(lx - 0.07, ly + 0.02, 0.1, -0.42, 0x0c0c0c, 0.07);
  disco(lx + 0.17, ly + 0.02, 0.1, -0.42, 0x0c0c0c, 0.07);
  pano('frente', lx - 0.03, lx + 0.13, ly - 0.25, ly - 0.22, -0.42, 'liso', 0xe6e6e6);
  // recessed door
  ventana('frente', 19.02, 20.1, 0.12, 2.5, 0.9, {vidrio: 0x353a38, marco: ORO, grosor: 0.1, nx: 1, ny: 1});
  ventana('frente', 19.02, 20.1, 2.55, 2.95, 0.9, {vidrio: 0x4a504c, marco: ORO, nx: 1, ny: 1});
  pano('frente', 20.12, 20.57, 0.1, 2.95, 0.88, 'liso', 0x242424);
  caja(19.92, 19.96, 0.8, 1.7, 0.78, 0.9, 'metal', 0xc8a860);
  // rounded step
  caja(18.65, 21.4, 0, 0.1, -0.5, 0.9, 'concreto', 0xb0aca4);
  caja(18.95, 21.1, 0, 0.1, -0.78, -0.5, 'concreto', 0xb0aca4);
  caja(19.4, 20.65, 0, 0.1, -0.95, -0.78, 'concreto', 0xb0aca4);

  // ───────── 6. CARTIAN BARBER & LOUNGE ─────────
  caja(20.95, 25.8, 3.1, 4.8, 0, 1.1, 'liso', 0x17171a);
  caja(20.95, 25.8, 4.8, 4.9, -0.08, 1.15, 'liso', 0x29292c);
  aviso('frente', 21.15, 23.35, 3.78, 4.35, -0.02, 'CARTIAN', {fondo: 0x17171a, tinta: 0xf4f4f4});
  aviso('frente', 21.6, 23.35, 3.42, 3.7, -0.02, 'BARBER & LOUNGE', {fondo: 0x17171a, tinta: 0xa8a8a8});
  caja(20.95, 21.3, 0, 3.1, 0, 0.9, 'liso', 0x2a2723);
  caja(23.5, 23.8, 0, 3.1, 0, 0.9, 'liso', 0x17171a);
  caja(25.6, 25.8, 0, 3.1, 0, 0.9, 'liso', 0x17171a);
  caja(21.3, 23.5, 0, 0.35, 0.25, 0.9, 'liso', 0x8a733f);
  caja(21.3, 23.5, 0.35, 3.1, 0.45, 0.9, 'liso', 0xb8b8b2);
  ventana('frente', 21.35, 23.45, 0.4, 3.05, 0.45, {vidrio: 0x87938f, marco: 0x3a342a, nx: 2, ny: 1});
  aviso('frente', 21.9, 22.95, 2.1, 2.55, 0.36, 'BARBER', {fondo: 0x1c1c1c, tinta: 0xe8e8e8});
  // black roller shutter
  caja(23.8, 25.6, 0, 2.7, 0.3, 0.9, 'metal', 0x232327);
  for (let k = 0; k < 17; k++) caja(23.82, 25.58, 0.1 + k * 0.15, 0.13 + k * 0.15, 0.27, 0.3, 'metal', 0x38383d);
  caja(23.8, 25.6, 2.7, 3.1, 0.1, 0.9, 'liso', 0x202023);
  aviso('frente', 23.75, 24.7, 2.78, 3.12, -0.03, 'ARRIENDO', {fondo: 0xc23038, tinta: 0xffffff});
  aviso('frente', 24.7, 25.65, 2.78, 3.12, -0.03, '304 397 7643', {fondo: 0xe8e4e4, tinta: 0xb02030});
  // barber pole
  caja(21.05, 21.21, 2.3, 3.0, -0.2, -0.04, 'liso', 0xf0f0f0);
  for (let k = 0; k < 4; k++) {
    const y = 2.34 + k * 0.16;
    cuad([21.05, y, -0.21], [21.21, y + 0.06, -0.21], [21.21, y + 0.11, -0.21], [21.05, y + 0.05, -0.21], 'liso', k % 2 ? 0x2a50a8 : 0xc8283a);
  }
  caja(21.02, 21.24, 2.22, 2.3, -0.23, 0, 'metal', 0xb8b8b8);
  caja(21.02, 21.24, 3.0, 3.08, -0.23, 0, 'metal', 0xb8b8b8);
  disco(21.13, 3.19, 0.12, -0.12, 0xf6f6f2);
  caja(21.09, 21.17, 3.06, 3.2, -0.12, 0, 'liso', 0xf6f6f2);

  // ───────── ROOFS ─────────
  // old house: raised body, eaves and hipped roof
  caja(2.7, 8.7, 4.1, 4.95, 4.2, 16.5, 'liso', 0xc9c4b8);
  caja(2.4, 9.0, 4.95, 5.07, 3.9, 16.8, 'liso', 0x8a8a8a);
  cubierta(2.4, 9.0, 3.9, 16.8, 5.07, 6.2, 7.2, 13.5, TEJA, 'concreto');
  ventana('frente', 3.4, 4.5, 4.35, 4.85, 4.2, {vidrio: VID, marco: 0xe0e0e0, nx: 3, ny: 1});
  // low gabled roof over the right-hand shops
  const xa = 14.2, xb = 25.4, za = 6.2, zm = 11.5, zb = 16.8;
  caja(xa, xb, 4.1, 4.45, za, zb, 'liso', MURO);
  inclinado(xa, xb, 4.45, za, 5.45, zm, 'concreto', 0x85807a);
  inclinado(xa, xb, 4.45, zb, 5.45, zm, 'concreto', 0x85807a);
  for (const x of [xa, xb]) cuad([x, 4.45, za], [x, 4.45, zm], [x, 4.45, zb], [x, 5.45, zm], 'liso', MURO);
  // brick turrets with light pyramid caps
  for (const [cx, cz] of [[11.1, 4.2], [15.4, 4.2]]) {
    caja(cx - 0.6, cx + 0.6, 4.1, 5.95, cz - 0.6, cz + 0.6, 'ladrillo', LAD);
    caja(cx - 0.8, cx + 0.8, 5.95, 6.1, cz - 0.8, cz + 0.8, 'liso', 0xd6d4cc);
    cubierta(cx - 0.8, cx + 0.8, cz - 0.8, cz + 0.8, 6.1, 6.6, cz, cz, 0xbdbcb6, 'liso');
    caja(cx - 0.1, cx + 0.1, 6.5, 6.72, cz - 0.1, cz + 0.1, 'liso', 0xd6d4cc);
  }
  // roof equipment
  caja(12.3, 13.1, 4.1, 4.8, 8, 9, 'metal', 0xa4a6a6);
  caja(10.0, 11.6, 4.1, 4.65, 11, 13, 'metal', 0x9a9c9c);

  // ───────── LEFT SIDE ─────────
  for (let k = 0; k < 4; k++) {
    const z = 3.2 + k * 4;
    ventana('izq', z, z + 2, 1.1, 2.6, 0.1, {vidrio: VID, marco: 0xc4c6c8, nx: 2, ny: 1});
  }
  caja(0.05, 0.1, 0, 0.35, 1.75, 19.3, 'concreto', 0x85868a);

  // ───────── BACK ─────────
  const puertas = [[1, 5.9, 19.35], [5.9, 13.4, 19.4], [13.4, 18.6, 19.5], [18.6, 25.8, 19.5]];
  for (const [a, b, p] of puertas) {
    const m = (a + b) / 2;
    ventana('fondo', m + 0.3, m + 1.9, 1.3, 2.6, p, {vidrio: VID, marco: 0x9a9c9e, nx: 2, ny: 1});
    caja(m - 1.3, m - 0.35, 0, 2.2, p, p + 0.05, 'metal', 0x5c5e60);
  }
}
