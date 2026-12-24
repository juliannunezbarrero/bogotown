export const medidas = { ancho: 138.5, fondo: 144.1, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d4d4, BLANCO2 = 0xbfc1c2, AZUL = 0x1f56b4, AZUL2 = 0x194a9e, AZULP = 0x1b4fb0;
  const BEIGE = 0xb7b09f, GRIS = 0x8d8c88, MARCO = 0xd5d8da, LAMA = 0xb4b8ba, OSCURO = 0x1c1f24;
  const AMAR = 0xe6b91e, AMAR2 = 0xb98f12, ROJO = 0xc5282f;
  const VID = [0x4d5b63, 0x596a72, 0x42505a, 0x64757b];
  const H = 11.5, YB = 6.3;

  // ---------- MASSING ----------
  caja(0.2, 94.7, 0, 11.0, 0.5, 133, 'liso', BEIGE);
  caja(0.2, 69.9, 0, 11.0, 133, 143.8, 'liso', BEIGE);
  caja(88.7, 94.7, 0, 11.0, 133, 143.6, 'liso', BEIGE);
  cuad([69.9,0,133.1],[88.7,0,143.6],[88.7,11,143.6],[69.9,11,133.1],'liso',BEIGE);
  cuad([69.9,11,133],[69.9,11,133.1],[88.7,11,143.6],[88.7,11,133],'metal',0xa9acad);
  // yellow "Constructor" building, set back
  caja(94.7, 120, 0, 7.8, 32.05, 138.8, 'liso', AMAR);
  caja(120, 138.35, 0, 7.55, 32.6, 138.8, 'liso', AMAR);
  caja(94.7, 134.2, 0, 7.55, 138.8, 143.6, 'liso', AMAR);

  // ---------- UPPER CLADDING, FRONT ----------
  const XA = 56.5;
  caja(0.1, XA, 7.7, H, 0.3, 0.8, 'liso', BLANCO);
  caja(0.1, XA, YB, 7.7, 0.3, 0.8, 'liso', AZUL);
  caja(XA, 94.9, 9.8, H, 0.3, 0.8, 'liso', BLANCO);
  caja(XA, 94.9, YB, 9.8, 0.3, 0.8, 'liso', AZUL);
  for (let x = 1; x < 94.5; x += 0.9) {
    const yc = x < XA ? 7.7 : 9.8;
    pano('frente', x, x + 0.06, yc, H - 0.1, 0.27, 'liso', BLANCO2);
    pano('frente', x, x + 0.06, YB, yc, 0.27, 'liso', AZUL2);
  }
  caja(0.1, 94.9, H, H + 0.12, 0.22, 0.85, 'metal', 0x9fa3a5);
  caja(0.1, 94.9, YB - 0.1, YB, 0.25, 0.6, 'metal', AZUL2);

  // ---------- UPPER CLADDING, RIGHT SIDE ----------
  caja(94.4, 94.9, YB, 9.8, 0.8, 3.3, 'liso', AZUL);
  caja(94.4, 94.9, 9.8, H, 0.8, 3.3, 'liso', BLANCO);
  caja(94.4, 94.9, YB, 7.7, 3.3, 32.05, 'liso', AZUL);
  caja(94.4, 94.9, 7.7, H, 3.3, 32.05, 'liso', BLANCO);
  caja(94.4, 94.9, 7.8, H, 32.05, 143.6, 'liso', BLANCO);
  caja(94.35, 94.95, H, H + 0.12, 0.85, 143.6, 'metal', 0x9fa3a5);
  for (let z = 1.4; z < 31.5; z += 1.2) {
    const yc = z < 3.3 ? 9.8 : 7.7;
    pano('der', z, z + 0.06, yc, H - 0.1, 94.93, 'liso', BLANCO2);
    pano('der', z, z + 0.06, YB, yc, 94.93, 'liso', AZUL2);
  }

  // ---------- LEFT SIDE AND BACK CLADDING ----------
  caja(0.12, 0.6, 7.7, H, 0.8, 143.8, 'liso', BLANCO);
  caja(0.12, 0.6, YB, 7.7, 0.8, 143.8, 'liso', AZUL);
  caja(0.12, 69.9, 7.7, H, 143.4, 143.88, 'liso', BLANCO);
  caja(0.12, 69.9, YB, 7.7, 143.4, 143.88, 'liso', AZUL);
  caja(69.5, 70, 7.7, H, 133.1, 143.88, 'liso', BLANCO);
  caja(88.7, 94.9, 7.8, H, 143.2, 143.65, 'liso', BLANCO);
  for (let z = 6; z < 143; z += 6) caja(0.12, 0.3, 0, YB, z - 0.15, z + 0.15, 'concreto', 0xa39c8c);
  for (let i = 0; i < 5; i++) {
    ventana('izq', 13 + i * 24, 16.5 + i * 24, 3.6, 5.2, 0.19, {vidrio: 0x4d5b63, marco: MARCO, nx: 3});
    pano('izq', 19.5 + i * 24, 21 + i * 24, 0, 2.3, 0.16, 'metal', 0x767b7e);
  }
  for (let i = 0; i < 6; i++) {
    const x = 6 + i * 10.5;
    caja(x - 0.2, x + 4.4, 0, 4.7, 143.8, 143.87, 'metal', 0x7b8084);
    pano('fondo', x, x + 4.2, 0, 4.5, 143.92, 'metal', 0xb3b7b9);
    for (let k = 1; k < 9; k++) pano('fondo', x, x + 4.2, k * 0.5, k * 0.5 + 0.05, 143.95, 'metal', 0x85898c);
  }

  // ---------- CURTAIN WALL ----------
  const filas = [0.6, 1.5, 2.35, 3.3, 4.3, 5.5];
  const lamas = (a0, a1, y0, y1, n) => {
    pano('frente', a0, a1, y0, y1, 0.42, 'metal', 0x7f8588);
    const p = (y1 - y0) / n;
    for (let k = 0; k < n; k++) caja(a0, a1, y0 + k * p + 0.03, y0 + k * p + p * 0.65, 0.33, 0.46, 'metal', LAMA);
  };
  const tramo = (x0, x1, conLamas) => {
    const n = Math.round((x1 - x0) / 1.83), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < 5; j++) {
      if (conLamas && (j === 0 || j === 2)) continue;
      pano('frente', x0 + i * w, x0 + (i + 1) * w, filas[j], filas[j + 1], 0.42, 'vidrio', VID[(i * 7 + j * 5 + i * j) % 4]);
    }
    if (conLamas) { lamas(x0, x1, filas[0], filas[1], 4); lamas(x0, x1, filas[2], filas[3], 4); }
    lamas(x0, x1, 5.5, YB - 0.1, 5);
    for (let i = 0; i <= n; i++) {
      const x = Math.min(x1 - 0.05, Math.max(x0 + 0.05, x0 + i * w)), g = i % 2 ? 0.035 : 0.06;
      caja(x - g, x + g, 0.6, YB - 0.1, 0.24, 0.5, 'metal', MARCO);
    }
    for (let j = 0; j < 6; j++) caja(x0, x1, filas[j] - 0.045, filas[j] + 0.045, 0.27, 0.5, 'metal', MARCO);
    caja(x0, x1, 0, 0.55, 0.3, 0.5, 'concreto', GRIS);
  };
  tramo(14, 55, true);
  tramo(67.5, 73.6, true);
  tramo(81.8, 94.7, false);
  // plain wall at far left
  caja(0.2, 14, 0, 0.55, 0.35, 0.5, 'concreto', GRIS);
  for (let x = 3.5; x < 14; x += 3.5) pano('frente', x, x + 0.05, 0.55, YB - 0.1, 0.46, 'liso', 0x9a9384);
  // notices beside the entrance and bank sign
  pano('frente', 69.2, 71.1, 1.45, 2.3, 0.21, 'liso', 0xd9dde0);
  pano('frente', 71.4, 72.5, 1.45, 2.3, 0.21, 'liso', 0x2b62b8);
  aviso('frente', 90.3, 93.2, 2.42, 2.95, 0.21, 'Banco Falabella', {fondo: 0x23423a, tinta: 0xdfe8df});

  // right side glazing
  const fz = 13, nz = 7, wz = (fz - 0.5) / nz;
  for (let i = 0; i < nz; i++) for (let j = 0; j < 5; j++)
    pano('der', 0.5 + i * wz, 0.5 + (i + 1) * wz, filas[j], filas[j + 1], 94.75, 'vidrio', VID[(i * 5 + j * 3 + i * j) % 4]);
  pano('der', 0.5, fz, 5.5, YB, 94.75, 'metal', 0x7f8588);
  for (let k = 0; k < 5; k++) caja(94.7, 94.83, 5.53 + k * 0.15, 5.62 + k * 0.15, 0.5, fz, 'metal', LAMA);
  for (let i = 0; i <= nz; i++) {
    const z = 0.5 + i * wz;
    caja(94.65, 94.9, 0.55, YB, z - 0.05, z + 0.05, 'metal', MARCO);
  }
  for (let j = 0; j < 6; j++) caja(94.65, 94.87, filas[j] - 0.045, filas[j] + 0.045, 0.45, fz, 'metal', MARCO);
  caja(94.65, 94.85, 0, 0.55, 0.45, fz, 'concreto', GRIS);
  for (let z = 16; z < 32; z += 3) pano('der', z, z + 0.05, 0, YB, 94.74, 'liso', 0x9a9384);
  ventana('der', 22, 27.5, 0.4, 2.9, 94.72, {vidrio: 0x53646c, marco: MARCO, nx: 5, ny: 3});

  // ---------- ENTRANCE PORTAL ----------
  caja(73.6, 74.75, 0, 5.2, -0.9, 0.5, 'liso', AZULP);
  caja(80.65, 81.8, 0, 5.2, -0.9, 0.5, 'liso', AZULP);
  caja(74.75, 80.65, 2.9, 5.2, -0.9, 0.5, 'liso', AZULP);
  caja(73.55, 81.85, 5.2, 5.28, -0.95, 0.5, 'metal', AZUL2);
  pano('frente', 74.75, 80.65, 0, 2.9, 0.46, 'liso', OSCURO);
  for (let i = 0; i < 4; i++)
    ventana('frente', 74.85 + i * 1.43, 76.2 + i * 1.43, 0.05, 2.75, 0.42, {vidrio: 0x262d33, marco: 0x4a5056, grosor: 0.05});
  for (let i = 0; i < 6; i++) {
    const x = 75.6 + i * 0.85;
    caja(x - 0.05, x + 0.05, 0, 0.8, -0.35, -0.25, 'metal', 0xb9bdc0);
    caja(x - 0.055, x + 0.055, 0.8, 1.15, -0.355, -0.245, 'liso', 0xd8492e);
  }
  caja(74.65, 80.85, 3.3, 4.2, -1.0, -0.9, 'metal', 0xc8ccd0);
  aviso('frente', 74.72, 78.4, 3.36, 4.14, -1.04, 'Bienvenidos', {fondo: 0x1c479c, tinta: 0xffffff});
  pano('frente', 78.4, 80.78, 3.36, 4.14, -1.03, 'liso', 0xe8693a);
  aviso('frente', 79.15, 80.7, 3.77, 4.07, -1.06, 'Compra online', {fondo: 0xe8693a, tinta: 0xffffff});
  aviso('frente', 79.15, 80.7, 3.43, 3.73, -1.06, 'Retira en tienda', {fondo: 0xe8693a, tinta: 0xffffff});
  pano('frente', 78.65, 79.0, 3.68, 3.9, -1.06, 'liso', 0xffffff);
  pano('frente', 78.7, 78.78, 3.52, 3.6, -1.06, 'liso', 0xffffff);
  pano('frente', 78.88, 78.96, 3.52, 3.6, -1.06, 'liso', 0xffffff);

  // ---------- SHAPES HELPERS (front plane) ----------
  const q = (a, b, c, d, z, col) => cuad([a[0],a[1],z],[b[0],b[1],z],[c[0],c[1],z],[d[0],d[1],z],'liso',col);
  const oval = (cx, cy, rx, ry, z, col) => {
    const a = 0.45 * rx, b = 0.5 * ry;
    q([cx-a,cy-ry],[cx+a,cy-ry],[cx+rx,cy-b],[cx-rx,cy-b],z,col);
    q([cx-rx,cy-b],[cx+rx,cy-b],[cx+rx,cy+b],[cx-rx,cy+b],z,col);
    q([cx-rx,cy+b],[cx+rx,cy+b],[cx+a,cy+ry],[cx-a,cy+ry],z,col);
  };

  // ---------- FOOTBALL MURAL ----------
  caja(55, 67.5, 0.6, YB - 0.1, 0.3, 0.5, 'liso', 0xd9a52a);
  caja(55, 67.5, 0, 0.6, 0.3, 0.5, 'concreto', GRIS);
  const jugador = (cx, tope, hombro, w, base, z, piel, camisa) => {
    const hr = (tope - hombro) * 0.42, cy = tope - hr;
    // shirt
    q([cx-w,base],[cx+w,base],[cx+w,hombro-1.1],[cx-w,hombro-1.1],z,camisa);
    q([cx-w,hombro-1.1],[cx+w,hombro-1.1],[cx+w*0.3,hombro+0.1],[cx-w*0.3,hombro+0.1],z,camisa);
    // sleeve shadows and shoulder stripes
    q([cx-w*0.72,base],[cx-w*0.68,base],[cx-w*0.62,hombro-1.2],[cx-w*0.66,hombro-1.2],z-0.03,0xb98a1c);
    q([cx+w*0.68,base],[cx+w*0.72,base],[cx+w*0.66,hombro-1.2],[cx+w*0.62,hombro-1.2],z-0.03,0xb98a1c);
    q([cx-w*0.95,hombro-1.05],[cx-w*0.85,hombro-1.05],[cx-w*0.32,hombro],[cx-w*0.38,hombro],z-0.03,0xc8402c);
    q([cx+w*0.85,hombro-1.05],[cx+w*0.95,hombro-1.05],[cx+w*0.38,hombro],[cx+w*0.32,hombro],z-0.03,0xc8402c);
    // neck, hair, face
    q([cx-hr*0.45,hombro-0.3],[cx+hr*0.45,hombro-0.3],[cx+hr*0.4,cy-hr*0.5],[cx-hr*0.4,cy-hr*0.5],z-0.03,piel);
    oval(cx, cy + 0.12, hr * 0.78, hr * 0.92, z - 0.03, 0x1d1815);
    oval(cx, cy - 0.14, hr * 0.66, hr * 0.84, z - 0.06, piel);
    q([cx-hr*0.42,cy+0.1],[cx-hr*0.14,cy+0.1],[cx-hr*0.14,cy+0.2],[cx-hr*0.42,cy+0.2],z-0.08,0x2a1d17);
    q([cx+hr*0.14,cy+0.1],[cx+hr*0.42,cy+0.1],[cx+hr*0.42,cy+0.2],[cx+hr*0.14,cy+0.2],z-0.08,0x2a1d17);
    q([cx-hr*0.2,cy-hr*0.58],[cx+hr*0.2,cy-hr*0.58],[cx+hr*0.3,cy-hr*0.44],[cx-hr*0.3,cy-hr*0.44],z-0.08,0xeee4da);
    // brand and crest
    q([cx-w*0.5,hombro-1.9],[cx-w*0.22,hombro-1.9],[cx-w*0.3,hombro-1.4],[cx-w*0.38,hombro-1.5],z-0.03,0x24438f);
    oval(cx + w * 0.38, hombro - 1.65, 0.33, 0.38, z - 0.03, ROJO);
    oval(cx + w * 0.38, hombro - 1.65, 0.16, 0.2, z - 0.05, 0xe9b9a0);
  };
  jugador(57.7, 11.1, 8.3, 2.4, 3.6, 0.22, 0xc08a68, 0xe3ae2b);
  jugador(63.0, 11.45, 8.6, 3.2, 3.6, 0.2, 0x80543c, 0xe6b22c);
  q([65.3,8.2],[66.3,8.0],[67.4,9.6],[66.6,10.0],0.18,0x80543c);
  oval(66.4, 9.9, 0.65, 0.4, 0.16, 0x80543c);
  jugador(58.7, 7.2, 4.5, 3.5, 0.65, 0.08, 0x6d4633, 0xe2ab28);
  jugador(64.3, 7.5, 4.7, 3.1, 0.65, 0.0, 0x8a5b42, 0xeab62e);
  oval(61.3, 2.6, 0.75, 0.6, -0.04, 0x6d4633);
  oval(56.2, 2.0, 0.8, 0.45, -0.02, 0x6d4633);

  // ---------- HOMECENTER SIGN ----------
  aviso('frente', 29, 44.2, 8.6, 10.9, 0.22, 'HOMECENTER', {fondo: BLANCO, tinta: 0x24408f});
  aviso('frente', 44.6, 49.2, 8.5, 11.1, 0.22, 'GO', {fondo: BLANCO, tinta: ROJO});
  aviso('frente', 37.5, 44, 7.8, 8.5, 0.22, 'SODIMAC', {fondo: BLANCO, tinta: ROJO});

  // ---------- BILLBOARD ----------
  caja(83.7, 93.3, 6.8, 11.55, -0.05, 0.3, 'metal', 0x33251f);
  caja(83.6, 93.4, 6.6, 6.8, -0.35, 0.3, 'metal', AZUL2);
  pano('frente', 83.8, 88.9, 6.9, 11.45, -0.08, 'liso', 0x7a5d47);
  pano('frente', 84.0, 85.3, 9.6, 11.3, -0.1, 'liso', 0xb9b09a);
  pano('frente', 86.3, 87.7, 10.1, 11.4, -0.1, 'liso', 0xd2c8ae);
  pano('frente', 83.8, 88.9, 6.9, 7.7, -0.1, 'liso', 0x2c4c82);
  const gente = [[84.4,8.9,0x46586f],[85.3,9.0,0xe0b22c],[86.0,9.7,0xe0b22c],[86.6,8.7,0x2f427c],[87.4,8.9,0xbe2f31],[88.3,10.2,0xe6bd38]];
  gente.forEach((g, i) => {
    const z = -0.12 - i * 0.015;
    q([g[0]-0.5,7.2],[g[0]+0.5,7.2],[g[0]+0.36,g[1]],[g[0]-0.36,g[1]],z,g[2]);
    oval(g[0], g[1] + 0.28, 0.22, 0.32, z - 0.01, i % 2 ? 0x6e4430 : 0xa87252);
    q([g[0]+0.25,g[1]-0.25],[g[0]+0.4,g[1]-0.3],[g[0]+0.6,g[1]+0.7],[g[0]+0.46,g[1]+0.72],z,0x96634a);
  });
  aviso('frente', 89.1, 93.0, 9.6, 10.55, -0.1, 'YO PONGO', {fondo: 0x33251f, tinta: 0xffffff});
  aviso('frente', 89.7, 92.6, 8.8, 9.6, -0.1, 'LA CASA', {fondo: 0x33251f, tinta: 0xf0d22c});
  pano('frente', 90.0, 92.4, 8.68, 8.75, -0.1, 'liso', ROJO);
  pano('frente', 90.65, 93.15, 6.95, 8.2, -0.1, 'liso', 0xf0f0ee);
  pano('frente', 91.0, 91.4, 7.45, 7.75, -0.13, 'liso', ROJO);
  pano('frente', 91.4, 91.8, 7.45, 7.75, -0.13, 'liso', 0xe8bd22);
  q([90.92,7.75],[91.88,7.75],[91.6,8.05],[91.2,8.05],-0.13,0x24408f);
  oval(92.5, 7.75, 0.28, 0.3, -0.13, ROJO);

  // ---------- RIGHT SIDE LOGO ----------
  const qs = (a, b, c, d, x, col) => cuad([x,a[1],a[0]],[x,b[1],b[0]],[x,c[1],c[0]],[x,d[1],d[0]],'liso',col);
  qs([7.0,8.0],[10.2,8.0],[10.2,9.6],[7.0,9.6],94.95,0x1d1d22);
  qs([6.8,9.6],[10.5,9.6],[9.2,11.0],[8.0,11.0],94.95,0x1d1d22);
  qs([7.6,8.25],[9.4,8.25],[9.4,9.5],[7.6,9.5],94.97,ROJO);
  qs([7.15,8.2],[7.45,8.2],[7.45,9.6],[7.15,9.6],94.97,0xe8bd22);
  qs([7.2,9.7],[8.3,9.7],[8.5,10.8],[8.1,10.8],94.97,0xe8bd22);
  qs([8.5,9.7],[10.3,9.7],[9.15,10.85],[8.7,10.85],94.97,0x2450b0);
  aviso('der', 10.9, 24.5, 8.7, 10.5, 94.96, 'HOMECENTER', {fondo: BLANCO, tinta: 0x24408f});
  aviso('der', 17.5, 24.3, 7.85, 8.55, 94.96, 'SODIMAC corona', {fondo: BLANCO, tinta: ROJO});

  // ---------- YELLOW BUILDING ----------
  for (let y = 0.45; y < 7.5; y += 0.42) {
    pano('frente', 95, 120, y, y + 0.05, 32.01, 'liso', AMAR2);
    pano('frente', 120, 138.35, y, y + 0.05, 32.56, 'liso', AMAR2);
    pano('der', 32.6, 138.8, y, y + 0.05, 138.39, 'liso', AMAR2);
    pano('fondo', 94.7, 134.2, y, y + 0.05, 143.64, 'liso', AMAR2);
  }
  caja(94.95, 120.05, 7.8, 7.92, 31.95, 32.4, 'metal', AMAR2);
  caja(120.05, 138.4, 7.55, 7.67, 32.5, 32.9, 'metal', AMAR2);
  caja(138.0, 138.42, 7.55, 7.67, 32.9, 138.8, 'metal', AMAR2);
  ventana('frente', 95.6, 103.4, 0.1, 3.8, 32.0, {vidrio: 0x2b3136, marco: 0x24272a, nx: 5, ny: 2});
  ventana('frente', 105.2, 109.6, 0.7, 3.8, 32.0, {vidrio: 0x2b3136, marco: 0x24272a, nx: 3, ny: 2});
  ventana('frente', 111, 114.8, 0.05, 3.8, 32.0, {vidrio: 0x2b3136, marco: 0x24272a, nx: 4, ny: 2});
  ventana('frente', 120.6, 125.7, 0.7, 3.8, 32.55, {vidrio: 0x2b3136, marco: 0x24272a, nx: 3, ny: 2});
  ventana('frente', 128.5, 134.5, 0.7, 3.8, 32.55, {vidrio: 0x2b3136, marco: 0x24272a, nx: 4, ny: 2});
  aviso('frente', 104.3, 119.6, 5.25, 7.2, 31.96, 'CONSTRUCTOR', {fondo: AMAR, tinta: 0x1c1b1a});
  aviso('frente', 111.8, 116, 4.3, 5.1, 31.96, 'SODIMAC', {fondo: AMAR, tinta: ROJO});
  aviso('frente', 116.1, 119.6, 4.3, 5.1, 31.96, 'corona', {fondo: AMAR, tinta: 0x24408f});
  pano('frente', 110.7, 111.5, 4.35, 4.8, 31.96, 'liso', ROJO);
  q([110.5,4.8],[111.7,4.8],[111.3,5.15],[110.9,5.15],31.96,0x24408f);
  for (let i = 0; i < 6; i++)
    ventana('der', 42 + i * 16, 47 + i * 16, 3.6, 5.2, 138.37, {vidrio: 0x3b444a, marco: 0x24272a, nx: 3});
  for (let i = 0; i < 3; i++)
    pano('fondo', 99 + i * 11, 104 + i * 11, 0, 4.4, 143.68, 'metal', 0x8f9497);

  // ---------- ROOFS ----------
  const nR = 5, dR = (132.6 - 0.9) / nR;
  for (let r = 0; r < nR; r++) {
    const z0 = 0.9 + r * dR, zm = z0 + dR / 2, z1 = z0 + dR;
    inclinado(0.65, 94.35, 11.03, z0, 11.45, zm, 'metal', 0xa9acad);
    inclinado(0.65, 94.35, 11.45, zm, 11.03, z1, 'metal', 0xa2a5a7);
    for (let i = 0; i < 8; i++) {
      const x = 7 + i * 11;
      inclinado(x, x + 1.4, 11.13, z0 + 2, 11.45, zm - 1.2, 'vidrio', 0x9fb2ba);
    }
  }
  techo(0.65, 69.5, 133, 143.4, 11.04, 'metal', 0xa9acad);
  techo(94.95, 119.9, 32.5, 138.8, 7.84, 'metal', 0xa5a8a8);
  techo(120.1, 137.9, 33, 138.8, 7.6, 'metal', 0xa5a8a8);
  for (let i = 0; i < 6; i++) {
    techo(99, 117, 42 + i * 16, 43.6 + i * 16, 7.89, 'vidrio', 0x9fb2ba);
    techo(122, 136, 42 + i * 16, 43.6 + i * 16, 7.65, 'vidrio', 0x9fb2ba);
  }
  // rooftop plant and the extractor visible over the parapet
  caja(57.6, 58.8, 11, 12.7, 5, 6.2, 'metal', 0x9a9d9e);
  caja(57.4, 59.0, 12.7, 13.0, 4.8, 6.4, 'metal', 0x808486);
  for (let i = 0; i < 4; i++) {
    caja(16 + i * 18, 20 + i * 18, 11, 12.9, 60, 62.6, 'metal', 0xb0b3b4);
    caja(16.6 + i * 18, 19.4 + i * 18, 12.9, 13.1, 60.4, 62.2, 'metal', 0x5e6365);
  }
  caja(106, 109, 7.8, 9.3, 80, 82.5, 'metal', 0xb0b3b4);
  caja(126, 129, 7.5, 9.1, 80, 82.5, 'metal', 0xb0b3b4);

  // ---------- FLOODLIGHTS AND MAST ----------
  const luces = [8, 16, 24, 32, 40, 48, 56, 64, 71.5, 75.8, 81.6, 85.1, 88.5, 91.7];
  luces.forEach((x) => {
    caja(x - 0.04, x + 0.04, H, 12.1, 0.4, 0.48, 'metal', 0x6d7174);
    caja(x - 0.03, x + 0.03, 12.04, 12.1, -0.9, 0.48, 'metal', 0x6d7174);
    caja(x - 0.22, x + 0.22, 11.98, 12.16, -1.25, -0.88, 'metal', 0x4b4f52);
  });
  caja(93.85, 93.92, H, 13.55, 0.45, 0.52, 'metal', 0x8b8f91);
  caja(94.1, 94.18, H, 13.1, 0.45, 0.53, 'metal', 0xc5c8c9);
  caja(94.1, 94.85, 13.02, 13.1, 0.45, 0.53, 'metal', 0xc5c8c9);
  caja(94.65, 94.88, 12.78, 13.02, 0.37, 0.61, 'metal', 0x2c2f32);
}
