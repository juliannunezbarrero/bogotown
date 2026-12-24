export const medidas = { ancho: 20.8, fondo: 16.8, alto: 13.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 20.8;
  const XO = 6.6; // boundary between the orange body and the black glass body
  const GRIS = 0x596066, GRIS_OSC = 0x3d4348, JUNTA = 0x383d42;
  const NEGRO = 0x141518, VID = 0x171a21, NAR = 0xee8420, NAR_J = 0xb9611a;
  const CLARO = 0xb9bab7, MURO = 0x8d8f8e, BLANCO = 0xf4f4f2, AZUL = 0x2c2a9c;

  // ---------- main massing ----------
  caja(0.1, 20.7, 0, 2.95, 0.3, 16.7, 'concreto', MURO);
  caja(0.1, 20.7, 2.95, 10.9, 0, 16.7, 'liso', MURO);
  techo(0.1, 20.7, 1.2, 16.7, 10.92, 'concreto', 0x74777a);

  // ---------- projecting crown ----------
  caja(0, XO, 10.9, 12.1, -1.1, 1.2, 'liso', NAR);
  caja(XO, W, 10.9, 12.1, -1.1, 1.2, 'liso', GRIS);
  caja(0.15, 20.65, 10.82, 10.9, -1.0, 0.02, 'liso', NEGRO);
  pano('frente', 0, XO, 11.49, 11.515, -1.106, 'liso', NAR_J);
  pano('frente', XO, W, 11.49, 11.515, -1.106, 'liso', JUNTA);
  for (let i = 1; i < 6; i++) {
    const x = i * 1.1;
    pano('frente', x - 0.012, x + 0.012, 10.9, 12.1, -1.106, 'liso', NAR_J);
  }
  for (let i = 0; i < 12; i++) {
    const x = XO + i * (W - XO) / 12;
    pano('frente', x - 0.012, x + 0.012, 10.9, 12.1, -1.106, 'liso', JUNTA);
  }
  // glass balustrade, posts and floodlights
  baranda('frente', XO, 20.7, 12.1, -0.85, {alto: 0.48, color: 0x9aa3a8, vidrio: 0xbfcdd3});
  for (let i = 0; i <= 12; i++) {
    const x = XO + 0.1 + i * 1.155;
    caja(x - 0.025, x + 0.025, 12.1, 12.62, -0.94, -0.88, 'metal', 0x8b9296);
    caja(x - 0.12, x + 0.12, 12.44, 12.48, -0.96, -0.88, 'metal', 0x8b9296);
  }
  for (const x of [1.2, 4.6, 8.2, 11.6, 15.4, 19.3]) {
    caja(x - 0.04, x + 0.04, 12.1, 12.24, -1.0, -0.92, 'metal', 0x25272a);
    caja(x - 0.21, x + 0.21, 12.2, 12.36, -1.09, -0.86, 'metal', 0x25272a);
  }

  // ---------- orange body ----------
  caja(0, XO, 4.5, 9.85, -0.3, 1.2, 'liso', NAR);
  pano('frente', 0.1, XO, 9.85, 10.82, -0.02, 'vidrio', VID);
  for (let i = 1; i < 6; i++) {
    const x = i * 1.1;
    pano('frente', x - 0.012, x + 0.012, 4.5, 9.85, -0.306, 'liso', NAR_J);
    caja(x - 0.025, x + 0.025, 9.85, 10.82, -0.06, 0, 'metal', 0x30343a);
  }
  for (let j = 1; j < 9; j++) {
    const y = 4.5 + j * 5.35 / 9;
    pano('frente', 0, XO, y - 0.011, y + 0.011, -0.306, 'liso', NAR_J);
  }

  // slanted "M" logo made of three strokes
  const logo = (x, y, w, h, p, color) => {
    for (const [b0, b1, t0, t1] of [[0, 0.22, 0.38, 0.6], [0.34, 0.54, 0.6, 0.8], [0.76, 1, 0.6, 0.84]]) {
      cuad([x + b0 * w, y, p], [x + b1 * w, y, p], [x + t1 * w, y + h, p], [x + t0 * w, y + h, p], 'liso', color);
    }
  };
  const anillo = (cx, cy, rx, ry, gx, gy, p, color) => {
    const n = 18;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      cuad([cx + rx * Math.cos(a), cy + ry * Math.sin(a), p],
           [cx + rx * Math.cos(b), cy + ry * Math.sin(b), p],
           [cx + (rx - gx) * Math.cos(b), cy + (ry - gy) * Math.sin(b), p],
           [cx + (rx - gx) * Math.cos(a), cy + (ry - gy) * Math.sin(a), p], 'liso', color);
    }
  };
  logo(1.3, 7.7, 3.3, 1.35, -0.33, AZUL);
  aviso('frente', 0.45, 5.5, 6.7, 7.45, -0.33, 'MONTALVO', {fondo: NAR, tinta: AZUL});
  aviso('frente', 0.45, 3.5, 6.12, 6.58, -0.33, 'ACADEMIA', {fondo: NAR, tinta: BLANCO});
  aviso('frente', 0.45, 3.95, 5.62, 6.08, -0.33, 'DE BELLEZA', {fondo: NAR, tinta: BLANCO});

  // ---------- black curtain wall ----------
  const GX = 19.25, GY0 = 4.5, GY1 = 10.82;
  pano('frente', XO, GX, GY0, GY1, -0.02, 'vidrio', VID);
  pano('frente', GX, 20.15, 9.75, GY1, -0.02, 'vidrio', VID);
  const NC = 11, NR = 5, cw = (GX - XO) / NC, ch = (GY1 - GY0) / NR;
  for (let i = 0; i <= NC; i++) {
    const x = XO + i * cw;
    caja(x - 0.018, x + 0.018, GY0, GY1, -0.045, 0, 'metal', 0x343941);
  }
  for (let j = 1; j < NR; j++) {
    const y = GY0 + j * ch;
    caja(XO, j === NR - 1 ? 20.15 : GX, y - 0.018, y + 0.018, -0.045, 0, 'metal', 0x343941);
  }
  // linear lights at the foot and head of the glass
  for (let i = 0; i < NC; i += 2) {
    const x = XO + i * cw + 0.15;
    caja(x, x + 0.85, 4.5, 4.56, -0.2, 0, 'metal', 0xd9dcdc);
  }
  for (const x of [11.4, 14.6]) caja(x, x + 0.95, 10.77, 10.83, -0.4, -0.32, 'liso', 0xe6ebee);
  // open awning pane in the top row
  const vx0 = XO + 9 * cw + 0.03, vx1 = XO + 10 * cw - 0.03;
  pano('frente', vx0, vx1, 9.62, 10.72, -0.03, 'liso', 0x0a0b0d);
  cuad([vx0, 10.74, -0.03], [vx1, 10.74, -0.03], [vx1, 9.78, -0.48], [vx0, 9.78, -0.48], 'vidrio', 0x59636c);
  cuad([vx0, 9.86, -0.45], [vx1, 9.86, -0.45], [vx1, 9.78, -0.49], [vx0, 9.78, -0.49], 'metal', 0xaeb4b8);
  // security camera
  caja(18.4, 18.52, 8.98, 9.2, -0.18, 0, 'liso', BLANCO);

  // ---------- grey panelled right-hand frame ----------
  caja(GX, W, 4.5, 9.75, -0.18, 1.2, 'liso', GRIS);
  caja(20.15, W, 9.75, 10.9, -0.18, 1.2, 'liso', GRIS);
  for (let j = 1; j < 5; j++) {
    const y = 4.5 + j * 1.05;
    pano('frente', GX, W, y - 0.012, y + 0.012, -0.186, 'liso', JUNTA);
  }
  pano('frente', 20.14, 20.165, 4.5, 9.75, -0.186, 'liso', JUNTA);

  // ---------- continuous black sign band ----------
  caja(0, W, 2.95, 4.5, -0.35, 0.35, 'liso', NEGRO);
  pano('frente', XO - 0.015, XO + 0.015, 2.95, 4.5, -0.356, 'liso', 0x34363a);
  anillo(1.95, 3.75, 0.45, 0.52, 0.13, 0.07, -0.37, BLANCO);
  aviso('frente', 2.55, 4.55, 3.68, 4.2, -0.37, 'organic', {fondo: NEGRO, tinta: BLANCO});
  aviso('frente', 2.6, 4.5, 3.3, 3.6, -0.37, 'N A I L S', {fondo: NEGRO, tinta: BLANCO});
  logo(7.4, 3.4, 1.65, 0.72, -0.37, BLANCO);
  aviso('frente', 9.2, 14.4, 3.35, 4.17, -0.37, 'MONTALVO', {fondo: NEGRO, tinta: BLANCO});
  anillo(17.34, 3.95, 0.29, 0.25, 0.12, 0.11, -0.37, BLANCO);
  cuad([17.05, 3.35, -0.37], [17.19, 3.42, -0.37], [17.19, 3.95, -0.37], [17.05, 3.95, -0.37], 'liso', BLANCO);
  aviso('frente', 17.75, 19.95, 3.6, 4.2, -0.37, 'Probela', {fondo: NEGRO, tinta: BLANCO});
  aviso('frente', 18.75, 19.9, 3.38, 3.56, -0.37, 'PROFESSIONAL', {fondo: NEGRO, tinta: BLANCO});

  // ---------- ground floor ----------
  // pillars
  for (const [a, b] of [[0.1, 1.45], [5.8, 6.2], [11.75, 12.2], [16.3, 16.7], [20.2, 20.7]]) {
    caja(a, b, 0, 2.95, 0, 0.4, 'liso', CLARO);
  }
  // roller shutter housings and thresholds
  for (const [a, b] of [[1.45, 5.8], [6.2, 11.75], [12.2, 16.3], [16.7, 20.2]]) {
    caja(a, b, 2.58, 2.95, 0.06, 0.4, 'metal', 0xa7a9a8);
    pano('frente', a, b, 2.75, 2.77, 0.052, 'liso', 0x7c7f80);
    caja(a, b, 0, 0.1, 0.05, 0.4, 'concreto', 0x9b9b96);
  }
  const vid = {vidrio: 0x3a4448, marco: 0xc3c6c6, grosor: 0.06};
  // Organic Nails
  ventana('frente', 1.5, 3.6, 0.1, 2.56, 0.3, vid);
  ventana('frente', 3.65, 5.75, 0.1, 2.56, 0.3, {vidrio: 0x3a4448, marco: 0xc3c6c6, grosor: 0.06, nx: 2});
  // Montalvo entrance
  ventana('frente', 6.25, 7.8, 0.1, 2.56, 0.3, vid);
  caja(7.8, 7.98, 0.1, 2.58, 0.1, 0.4, 'metal', 0xa7a9a8);
  ventana('frente', 8.0, 10.0, 0.1, 2.56, 0.3, {vidrio: 0x2f3538, marco: 0xc3c6c6, grosor: 0.07, nx: 2});
  caja(9.52, 9.56, 0.95, 1.45, 0.16, 0.3, 'metal', 0xdadada);
  caja(8.44, 8.48, 0.95, 1.45, 0.16, 0.3, 'metal', 0xdadada);
  caja(10.0, 10.18, 0.1, 2.58, 0.1, 0.4, 'metal', 0xa7a9a8);
  ventana('frente', 10.2, 11.7, 0.1, 2.56, 0.3, {vidrio: 0x3a4448, marco: 0xc3c6c6, grosor: 0.06, ny: 2});
  // display windows covered by course posters
  ventana('frente', 12.25, 14.2, 0.1, 2.56, 0.3, vid);
  ventana('frente', 14.3, 16.25, 0.1, 2.56, 0.3, vid);
  pano('frente', 12.35, 14.1, 0.45, 2.45, 0.225, 'liso', 0xe57a2c);
  aviso('frente', 12.35, 14.1, 2.02, 2.45, 0.215, 'CURSOS', {fondo: 0x2b3f8f, tinta: BLANCO});
  for (let k = 0; k < 4; k++) {
    pano('frente', 12.5, 13.95, 0.75 + k * 0.32, 0.93 + k * 0.32, 0.215, 'liso', k % 2 ? 0x2b3f8f : 0xf0e6da);
  }
  pano('frente', 12.35, 14.1, 0.45, 0.65, 0.215, 'liso', 0x2b3f8f);
  pano('frente', 14.4, 16.15, 0.45, 2.45, 0.225, 'liso', 0xd8dcdf);
  aviso('frente', 14.4, 16.15, 2.02, 2.45, 0.215, 'BÁSICOS', {fondo: 0xe57a2c, tinta: BLANCO});
  for (const y of [1.45, 0.88]) {
    pano('frente', 14.55, 14.85, y, y + 0.32, 0.215, 'liso', 0xe57a2c);
    pano('frente', 14.98, 15.95, y + 0.19, y + 0.26, 0.215, 'liso', 0x4b5570);
    pano('frente', 14.98, 15.7, y + 0.05, y + 0.12, 0.215, 'liso', 0x4b5570);
  }
  aviso('frente', 14.4, 16.15, 0.45, 0.72, 0.215, 'INSCRIPCIONES', {fondo: 0x2b3f8f, tinta: BLANCO});
  // Probela shop
  ventana('frente', 16.75, 18.2, 0.1, 2.56, 0.3, {vidrio: 0x2b2f33, marco: 0xb7babb, grosor: 0.06, nx: 2});
  ventana('frente', 18.3, 20.15, 0.1, 2.56, 0.3, {vidrio: 0x3a4448, marco: 0xb7babb, grosor: 0.06, nx: 2});
  caja(17.52, 17.56, 0.95, 1.4, 0.16, 0.3, 'metal', 0xdadada);
  pano('frente', 18.55, 19.1, 0.75, 1.7, 0.22, 'liso', 0xd5d3cf);
  pano('frente', 19.35, 19.9, 0.75, 1.7, 0.22, 'liso', 0xd5d3cf);
  caja(16.4, 20.6, 2.55, 2.93, -0.08, 0.1, 'liso', 0xb23c4e);
  aviso('frente', 16.45, 18.3, 2.6, 2.88, -0.1, 'PROBELA', {fondo: 0xb23c4e, tinta: BLANCO});
  aviso('frente', 18.4, 20.55, 2.6, 2.88, -0.1, 'Tu belleza profesional', {fondo: 0xb23c4e, tinta: BLANCO});

  // ---------- left side: exposed wall with modest windows ----------
  for (const y of [4.45, 7.65]) {
    caja(0.04, 0.12, y, y + 0.08, 1.2, 16.7, 'liso', 0x6f7274);
  }
  for (const y0 of [5.3, 8.4]) {
    rejilla(2.2, 15.8, y0, y0 + 1.5, 4, 1, (a0, a1, b0, b1) => {
      ventana('izq', a0, a1, b0, b1, 0.1, {vidrio: 0x29313a, marco: 0x4a4e52, nx: 2});
    }, {margenX: 0.7, margenY: 0});
  }

  // ---------- right side: blank party wall with floor joints ----------
  for (const y of [4.45, 7.65]) {
    caja(20.68, 20.76, y, y + 0.08, 1.2, 16.7, 'liso', 0x6f7274);
  }

  // ---------- back ----------
  for (const y of [3.6, 7.2]) {
    caja(0.1, 20.7, y, y + 0.1, 16.65, 16.78, 'liso', 0x6f7274);
  }
  for (const y0 of [4.8, 8.3]) {
    rejilla(0.8, 20.0, y0, y0 + 1.6, 6, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 16.7, {vidrio: 0x29313a, marco: 0x4a4e52, nx: 2});
    }, {margenX: 0.45, margenY: 0});
  }
  for (const x of [4.5, 12.5, 15.7]) {
    ventana('fondo', x, x + 2, 1.2, 2.6, 16.7, {vidrio: 0x29313a, marco: 0x4a4e52, nx: 2});
  }
  caja(9.2, 10.3, 0, 2.3, 16.65, 16.76, 'metal', 0x44494d);

  // ---------- roof ----------
  caja(0.1, 0.3, 10.9, 11.6, 1.2, 16.7, 'liso', MURO);
  caja(20.5, 20.7, 10.9, 11.6, 1.2, 16.7, 'liso', MURO);
  caja(0.3, 20.5, 10.9, 11.6, 16.5, 16.7, 'liso', MURO);
  // stair head
  caja(14.6, 18.4, 10.9, 13.15, 11.4, 15.4, 'liso', GRIS_OSC);
  caja(14.5, 18.5, 13.15, 13.28, 11.3, 15.5, 'concreto', 0x6d7072);
  pano('frente', 15.0, 15.95, 10.95, 12.95, 11.38, 'metal', 0x9a9fa2);
  ventana('frente', 16.5, 17.9, 11.9, 12.8, 11.4, {vidrio: 0x29313a, marco: 0x4a4e52, nx: 2});
  // skylight
  caja(8.4, 11.6, 10.9, 11.2, 6.4, 9.6, 'liso', 0x7d8083);
  inclinado(8.4, 11.6, 11.2, 6.4, 11.65, 8.0, 'vidrio', 0x4d5c66);
  inclinado(8.4, 11.6, 11.65, 8.0, 11.2, 9.6, 'vidrio', 0x4d5c66);
  for (const x of [8.4, 11.6]) {
    cuad([x, 11.2, 6.4], [x, 11.2, 9.6], [x, 11.65, 8.0], [x, 11.65, 8.0], 'metal', 0x8b9296);
  }
  // air-conditioning units
  for (const [x, z] of [[2.6, 12.2], [4.4, 12.2], [2.6, 9.6]]) {
    caja(x, x + 1.2, 10.9, 11.75, z, z + 0.9, 'metal', 0xb4b8b9);
    pano('frente', x + 0.15, x + 1.05, 11.05, 11.62, z - 0.01, 'metal', 0x4b5054);
  }
}
