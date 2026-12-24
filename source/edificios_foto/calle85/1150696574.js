export const medidas = { ancho: 20, fondo: 36.7, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2c30, NEGRO2 = 0x222327, AZUL = 0x17275f, AZUL2 = 0x101c48;
  const BLANCO = 0xe9e9e6, CREMA = 0xc9c5bb, PIEDRA = 0x9a9086, GRIS = 0x85837e;
  const VID = 0x39444b, MARCO = 0x1c1d20, ALU = 0xb5b8ba;
  const W = 0.6;   // recessed wall plane
  const F = 0.1;   // front skin plane
  const B = -0.4;  // blue portal plane

  // flat silhouette built from vertical strips [x, yBottom, yTop]
  const silueta = (pts, p, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      cuad([a[0], a[1], p], [b[0], b[1], p], [b[0], b[2], p], [a[0], a[2], p], 'liso', color);
    }
  };
  const disco = (cx, cy, rx, ry, p, color) => {
    const pts = [];
    for (let i = 0; i <= 8; i++) {
      const t = Math.PI * i / 8;
      const h = Math.max(0.01, Math.sin(t)) * ry;
      pts.push([cx - Math.cos(t) * rx, cy - h, cy + h]);
    }
    silueta(pts, p, color);
  };

  // ---------- MASSING ----------
  caja(0, 20, 0, 5.95, W, 8.2, 'liso', NEGRO2);
  caja(0, 7, 0, 5.4, 8.2, 23.7, 'concreto', CREMA);
  caja(0, 10.8, 0, 5.4, 23.7, 27.45, 'concreto', CREMA);
  caja(0, 4.9, 0, 3.3, 27.45, 36.5, 'concreto', CREMA);

  // ---------- PLINTH / STEPS ----------
  caja(0, 3.4, 0, 0.35, -0.3, W, 'concreto', PIEDRA);
  caja(3.4, 14.6, 0, 0.35, -0.75, W, 'concreto', PIEDRA);
  caja(5.3, 7.1, 0, 0.17, -1.05, -0.75, 'concreto', PIEDRA);
  for (let x = 4.2; x < 14.5; x += 0.8) {
    if (x > 5.2 && x < 7.2) continue;
    pano('frente', x, x + 0.015, 0.02, 0.33, -0.76, 'liso', 0x6d655d);
  }

  // ---------- BLACK FRONT SKIN ----------
  const tramos = [[0, 3.95], [8.8, 20]];
  for (const [a, b] of tramos) {
    caja(a, b, 5.25, 6.4, F, W + 0.1, 'liso', NEGRO);
    caja(a, b, 3.0, 3.6, F, W, 'liso', NEGRO);
    caja(a, b, 6.38, 6.45, F - 0.03, W + 0.13, 'metal', 0x3a3b40);
    caja(a, b, 3.56, 3.62, F - 0.05, W, 'metal', 0x3d3e42);
  }
  caja(0, 0.6, 0, 5.25, F, W, 'liso', NEGRO);
  caja(8.8, 9.0, 0.3, 5.25, F, W, 'liso', NEGRO);
  caja(13.4, 14.3, 3.6, 5.25, F, W, 'liso', NEGRO);
  caja(14.0, 14.8, 0, 3.0, F, W, 'liso', NEGRO);
  caja(18.1, 20, 0, 3.0, F, W, 'liso', NEGRO);
  caja(19.0, 20, 3.6, 5.25, F, W, 'liso', NEGRO);
  // panel joints
  for (const x of [2.0, 11.2, 13.4, 15.6, 17.8]) {
    pano('frente', x, x + 0.02, 5.27, 6.37, F - 0.01, 'liso', 0x1a1b1e);
  }

  // ---------- VALLIE SHOP ----------
  aviso('frente', 1.3, 3.65, 5.68, 6.18, F - 0.02, 'VALLIE', {fondo: NEGRO, tinta: 0xf2f0ea});
  aviso('frente', 1.95, 3.0, 5.38, 5.62, F - 0.02, 'handmade', {fondo: NEGRO, tinta: 0xe6e2da});
  ventana('frente', 0.65, 3.92, 3.7, 5.18, W, {vidrio: 0xb9c3c0, marco: MARCO, grosor: 0.06, nx: 1, ny: 1});
  caja(0.75, 3.85, 3.78, 5.1, 0.5, W, 'liso', 0xc2cbc6);
  aviso('frente', 1.2, 3.4, 4.45, 4.95, 0.48, 'COMING', {fondo: 0xc2cbc6, tinta: 0x34383a});
  aviso('frente', 1.75, 2.85, 4.15, 4.42, 0.48, 'SOON', {fondo: 0xc2cbc6, tinta: 0x34383a});
  ventana('frente', 0.65, 3.92, 0.38, 2.96, W, {vidrio: 0x59605f, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
  // round red sign
  caja(3.32, 3.68, 3.12, 3.48, 0.0, F, 'metal', 0xd8d8d8);
  disco(3.5, 3.3, 0.24, 0.24, -0.02, 0xe8e4e2);
  disco(3.5, 3.3, 0.2, 0.2, -0.04, 0xb3202c);

  // ---------- BLUE PORTAL ----------
  caja(3.95, 8.8, 3.05, 6.7, B, 1.3, 'liso', AZUL);
  caja(3.95, 4.7, 0, 3.05, B, W, 'liso', AZUL);
  caja(8.25, 8.8, 0, 3.05, B, W, 'liso', AZUL);
  caja(3.91, 8.84, 6.68, 6.77, B - 0.04, 1.34, 'metal', AZUL2);
  for (const y of [4.35, 5.55]) pano('frente', 3.97, 8.78, y, y + 0.015, B - 0.01, 'liso', AZUL2);
  for (const x of [4.75, 7.95]) pano('frente', x, x + 0.015, 4.36, 6.66, B - 0.01, 'liso', AZUL2);

  // dog, cat and heart logo, traced from the photo
  const lx = px => 4.0 + (px - 313) / 57.7;
  const ly = py => 6.7 - (py - 443) / 62;
  const traza = (l, p, c) => silueta(l.map(q => [lx(q[0]), ly(q[2]), ly(q[1])]), p, c);
  const perro = [[362,576,584],[366,532,584],[375,513,584],[395,503,584],[430,499,584],[455,491,584],
    [470,478,584],[480,462,584],[490,455,584],[493,454,570],[499,453,532],[505,453,500],[511,454,493],[519,460,491],[526,469,484]];
  traza(perro.map(q => [q[0] + 2, q[1] + 2, q[2] + 2]), B - 0.02, 0x0b1231);
  traza(perro, B - 0.045, 0xe4e7e8);
  traza([[394,567,572],[402,559,569],[410,549,582],[422,541,582],[438,537,582],[450,532,582],[454,517,582],
    [460,524,582],[470,524,582],[477,517,582],[479,532,560]], B - 0.065, 0x2446a0);
  traza([[416,567,570],[420,562,575],[426,562,580],[434,567,585],[442,562,580],[448,562,575],[452,567,570]], B - 0.085, 0xe4e7e8);
  aviso('frente', 4.0, 8.75, 3.62, 4.3, B - 0.02, 'Sintiendo Huellas', {fondo: AZUL, tinta: 0xf4f4f4});
  aviso('frente', 4.2, 8.7, 3.13, 3.56, B - 0.02, 'Veterinaria 24 horas', {fondo: AZUL, tinta: 0xf4f4f4});

  // entrance: side glazing, dark doorway, open glass leaves
  ventana('frente', 4.72, 5.55, 0.38, 3.0, W, {vidrio: VID, marco: ALU, grosor: 0.05});
  ventana('frente', 5.55, 6.95, 0.38, 3.0, W, {vidrio: 0x23282b, marco: 0x55585a, grosor: 0.05, nx: 2});
  ventana('frente', 6.95, 8.23, 0.38, 3.0, W, {vidrio: 0x2b3338, marco: MARCO, grosor: 0.05});
  for (const x of [5.55, 6.95]) {
    caja(x - 0.02, x + 0.02, 0.36, 2.9, -0.2, W, 'vidrio', 0x56636a);
    caja(x - 0.03, x + 0.03, 0.35, 0.45, -0.2, W, 'metal', ALU);
    caja(x - 0.03, x + 0.03, 2.82, 2.92, -0.2, W, 'metal', ALU);
    caja(x - 0.06, x + 0.06, 1.0, 2.2, -0.14, -0.1, 'metal', 0xd5d7d8);
  }
  caja(4.85, 5.42, 1.62, 2.12, 0.5, W, 'liso', 0xb8bcbd);
  aviso('frente', 4.82, 5.45, 2.14, 2.4, 0.49, 'Compras 24/7', {fondo: 0x8f2a26, tinta: 0xffffff});
  aviso('frente', 7.2, 8.1, 2.15, 2.4, 0.5, 'Sintiendo Huellas', {fondo: 0x20262b, tinta: 0xf0f0f0});
  aviso('frente', 7.2, 8.1, 1.88, 2.1, 0.5, 'Lunes - Sábado', {fondo: 0x20262b, tinta: 0xf0f0f0});
  aviso('frente', 7.2, 8.1, 1.62, 1.84, 0.5, 'Domingo y Festivo', {fondo: 0x20262b, tinta: 0xf0f0f0});

  // white dog statue on the step
  const zs = -0.5;
  for (const x of [7.24, 7.72]) {
    caja(x, x + 0.07, 0.35, 0.98, zs - 0.09, zs - 0.02, 'liso', BLANCO);
    caja(x + 0.05, x + 0.12, 0.35, 0.98, zs + 0.05, zs + 0.12, 'liso', BLANCO);
  }
  caja(7.2, 7.86, 0.88, 1.15, zs - 0.1, zs + 0.13, 'liso', BLANCO);
  caja(7.2, 7.36, 1.1, 1.6, zs - 0.06, zs + 0.08, 'liso', BLANCO);
  caja(7.17, 7.33, 1.55, 1.8, zs - 0.06, zs + 0.08, 'liso', BLANCO);
  cuad([7.84, 1.1, zs], [8.12, 0.86, zs], [8.12, 0.9, zs], [7.84, 1.15, zs], 'liso', BLANCO);

  // ---------- RIGHT SHOP ----------
  aviso('frente', 9.05, 12.1, 5.62, 6.05, F - 0.02, 'VETERINARIA 24/7', {fondo: NEGRO, tinta: 0xeeeeee});
  aviso('frente', 12.45, 14.45, 5.62, 6.05, F - 0.02, 'GROOMING', {fondo: NEGRO, tinta: 0xeeeeee});
  aviso('frente', 14.85, 16.75, 5.62, 6.05, F - 0.02, 'DAYCARE', {fondo: NEGRO, tinta: 0xeeeeee});

  const poster = (a, b) => {
    caja(a, b, 3.78, 5.2, 0.48, W, 'metal', 0x17181b);
    pano('frente', a + 0.06, b - 0.06, 3.86, 5.12, 0.465, 'liso', 0x121c40);
    const n = Math.floor((b - a) / 0.42);
    for (let i = 0; i < n; i++) {
      const r = 0.07 + 0.035 * ((i * 5) % 4);
      disco(a + 0.3 + i * 0.41, 4.1 + 0.25 * ((i * 3) % 4), r, r, 0.455, i % 2 ? 0x2c55a8 : 0x23418a);
    }
  };
  const mascota = (x, h, piel, manto, gorro) => {
    silueta([[x - 0.36, 3.88, 3.98], [x - 0.2, 3.88, 3.88 + h * 0.62], [x + 0.2, 3.88, 3.88 + h * 0.62], [x + 0.36, 3.88, 3.98]], 0.445, manto);
    disco(x, 3.88 + h * 0.74, 0.24, 0.24, 0.435, gorro);
    disco(x, 3.88 + h * 0.68, 0.18, 0.18, 0.425, piel);
    disco(x - 0.07, 3.92 + h * 0.68, 0.022, 0.025, 0.415, 0x15110f);
    disco(x + 0.07, 3.92 + h * 0.68, 0.022, 0.025, 0.415, 0x15110f);
    disco(x, 3.8 + h * 0.68, 0.035, 0.025, 0.415, 0x3a2622);
  };
  poster(9.02, 13.38);
  mascota(10.3, 0.95, 0xcdbba9, 0x79a9c4, 0xd8c8b8);
  mascota(10.98, 1.12, 0xe0d8c4, 0x6f9c86, 0x6f9c86);
  mascota(11.72, 0.98, 0xd8d0c6, 0xd9dcd8, 0xe2bf3d);
  mascota(12.4, 1.15, 0x201c1c, 0x6fb4c2, 0x6fb4c2);
  poster(14.35, 18.95);
  mascota(15.0, 1.0, 0xe8e6df, 0xdedcd4, 0xe8e6df);
  mascota(15.6, 1.05, 0xa58a68, 0x8b7355, 0xa58a68);
  mascota(16.3, 0.95, 0xd9c6a4, 0x79a9c4, 0xd9c6a4);

  ventana('frente', 9.0, 13.98, 0.38, 2.96, W, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 3, ny: 1});
  aviso('frente', 10.9, 12.2, 2.3, 2.52, 0.5, 'Domicilios 24H', {fondo: 0x2c3a44, tinta: 0xffffff});
  aviso('frente', 10.95, 12.15, 2.1, 2.28, 0.5, '3114957277', {fondo: 0x2c3a44, tinta: 0xffffff});
  aviso('frente', 10.95, 12.15, 1.9, 2.08, 0.5, '3025494088', {fondo: 0x2c3a44, tinta: 0xffffff});
  disco(9.25, 1.42, 0.18, 0.22, 0.5, 0xc53a34);
  disco(9.45, 2.1, 0.14, 0.16, 0.5, 0xd9b98a);
  disco(9.75, 2.0, 0.14, 0.16, 0.5, 0xd9b98a);
  pano('frente', 9.5, 9.85, 1.2, 1.75, 0.5, 'liso', 0xd4d2c4);
  aviso('frente', 9.2, 9.85, 0.5, 1.02, 0.5, 'Pet Potty', {fondo: 0x9cb8cc, tinta: 0x20303c});
  disco(13.95, 3.12, 0.16, 0.13, F - 0.03, 0xe0b929);

  // ---------- WHITE GARAGE GATE ----------
  const g0 = 14.8, g1 = 18.1, gp = 0.42;
  pano('frente', g0, g1, 0, 3.0, W - 0.01, 'liso', 0x15161a);
  const barra = (a, b, y0, y1) => caja(a, b, y0, y1, gp, W, 'metal', 0xd9d9d4);
  barra(g0, g1, 2.72, 2.84);
  const hojas = [[g0, 15.95], [15.95, 17.05], [17.05, g1]];
  for (const [a, b] of hojas) {
    barra(a, a + 0.08, 0.05, 2.72);
    barra(b - 0.08, b, 0.05, 2.72);
    barra(a + 0.08, b - 0.08, 0.05, 0.25);
    barra(a + 0.08, b - 0.08, 1.3, 1.65);
    barra(a + 0.08, b - 0.08, 2.6, 2.72);
    for (let i = 1; i < 8; i++) {
      const x = a + 0.08 + (b - a - 0.16) * i / 8;
      caja(x - 0.02, x + 0.02, 0.25, 1.3, gp + 0.04, W, 'metal', 0xd9d9d4);
      caja(x - 0.02, x + 0.02, 1.65, 2.6, gp + 0.04, W, 'metal', 0xd9d9d4);
    }
  }
  caja(15.72, 15.86, 1.35, 1.55, gp - 0.03, gp, 'metal', 0x4a4a4a);
  caja(16.5, 17.0, 2.0, 2.66, gp - 0.03, gp + 0.06, 'metal', 0x23221c);
  aviso('frente', 16.53, 16.97, 2.12, 2.55, gp - 0.045, 'P', {fondo: 0xd9c49a, tinta: 0x1c1a18});
  // service panel right of the gate
  caja(18.7, 19.6, 0.1, 2.5, F - 0.03, F, 'metal', 0x3b3c41);

  // ---------- ROOFS AND PARAPETS ----------
  techo(0.2, 19.8, 1.3, 8.0, 5.97, 'concreto', GRIS);
  caja(0, 0.2, 5.95, 6.4, W, 8.2, 'liso', NEGRO);
  caja(19.8, 20, 5.95, 6.4, W, 8.2, 'liso', NEGRO);
  caja(0.2, 19.8, 5.95, 6.25, 8.0, 8.2, 'concreto', CREMA);
  techo(0.15, 6.85, 8.25, 27.3, 5.42, 'concreto', GRIS);
  techo(6.85, 10.65, 23.85, 27.3, 5.42, 'concreto', GRIS);
  caja(0, 0.15, 5.4, 5.7, 8.2, 27.45, 'concreto', CREMA);
  caja(6.85, 7, 5.4, 5.7, 8.2, 23.85, 'concreto', CREMA);
  caja(7, 10.8, 5.4, 5.7, 23.7, 23.85, 'concreto', CREMA);
  caja(10.65, 10.8, 5.4, 5.7, 23.85, 27.45, 'concreto', CREMA);
  caja(0.15, 10.65, 5.4, 5.7, 27.3, 27.45, 'concreto', CREMA);
  inclinado(0, 4.9, 3.62, 27.45, 3.32, 36.5, 'metal', 0x8b8f90);
  // rooftop equipment and skylights
  caja(11.0, 12.2, 5.95, 6.6, 5.0, 5.9, 'metal', 0xa9acac);
  caja(16.0, 17.0, 5.95, 6.5, 5.4, 6.2, 'metal', 0xa9acac);
  for (const z of [11, 15, 19]) caja(2.5, 4.5, 5.4, 5.62, z, z + 1.4, 'vidrio', 0x71838b);

  // ---------- SIDES AND BACK (inferred) ----------
  pano('fondo', 7.05, 19.98, 0, 5.95, 8.215, 'concreto', CREMA);
  rejilla(7.6, 19.6, 0.4, 5.7, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 8.22, {vidrio: 0x46525a, marco: 0x6a6c6d, nx: 2});
  }, {margenX: 0.6, margenY: 0.6});
  rejilla(9.0, 23.2, 0.4, 5.2, 5, 2, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 7, {vidrio: 0x46525a, marco: 0x6a6c6d, nx: 2});
  }, {margenX: 0.6, margenY: 0.55});
  for (const y of [0.9, 3.4]) {
    ventana('der', 24.6, 26.6, y, y + 1.3, 10.8, {vidrio: 0x46525a, marco: 0x6a6c6d, nx: 2});
    ventana('fondo', 6.2, 9.6, y, y + 1.3, 27.45, {vidrio: 0x46525a, marco: 0x6a6c6d, nx: 3});
  }
  ventana('fondo', 0.6, 2.4, 1.0, 2.4, 36.5, {vidrio: 0x46525a, marco: 0x6a6c6d, nx: 2});
  caja(3.1, 4.1, 0, 2.2, 36.5, 36.55, 'metal', 0x5d6062);
  for (const z of [29, 32.5]) {
    ventana('der', z, z + 1.8, 1.0, 2.4, 4.9, {vidrio: 0x46525a, marco: 0x6a6c6d, nx: 2});
  }
}
