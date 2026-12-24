export const medidas = { ancho: 7.0, fondo: 17.3, alto: 7.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d6cd, NARANJA = 0xb87450, OSCURO = 0x80503a, MARRON = 0x4b372b, MARRON2 = 0x5a4335;
  const NEGRO = 0x2b2725, TEJA = 0xb57560, TEJA2 = 0x9c6353, TEJA3 = 0xc4866f, CUBIERTA = 0x77736c;

  // ---------- Main two-storey volume ----------
  caja(0, 7, 0, 5.2, 7.2, 17.2, 'concreto', BLANCO);
  // upper brick facades
  caja(0, 3.4, 2.7, 5.12, 7.17, 7.25, 'ladrillo', NARANJA);
  caja(3.4, 7, 2.7, 5.12, 7.16, 7.25, 'ladrillo', OSCURO);
  caja(0, 3.4, 2.62, 2.72, 7.12, 7.25, 'concreto', 0xb9b3a8);

  // left upper window: white frame and security grille
  ventana('frente', 0.72, 2.5, 3.5, 4.65, 7.17, {vidrio: 0x8d979b, marco: 0xe6e4de, grosor: 0.07, saliente: 0.05, nx: 2, ny: 1});
  for (let i = 1; i < 8; i++) {
    const x = 0.72 + i * 1.78 / 8;
    caja(x - 0.01, x + 0.01, 3.54, 4.61, 7.115, 7.17, 'metal', 0xe6e4de);
  }
  for (let j = 1; j < 5; j++) {
    const y = 3.5 + j * 1.15 / 5;
    caja(0.76, 2.46, y - 0.01, y + 0.01, 7.11, 7.17, 'metal', 0xe6e4de);
  }
  caja(0.66, 2.56, 3.42, 3.5, 7.1, 7.2, 'concreto', 0xd8d3c8);

  // right upper window: dark frame and bars
  ventana('frente', 4.45, 6.2, 3.5, 4.65, 7.16, {vidrio: 0x34383a, marco: NEGRO, grosor: 0.09, saliente: 0.07, nx: 3, ny: 1});
  for (let i = 1; i < 12; i++) {
    const x = 4.45 + i * 1.75 / 12;
    caja(x - 0.009, x + 0.009, 3.55, 4.6, 7.08, 7.16, 'metal', 0x3a302b);
  }
  caja(4.4, 6.25, 3.42, 3.5, 7.06, 7.2, 'concreto', 0x6b4636);

  // downpipe between both halves
  caja(3.36, 3.45, 2.7, 5.15, 7.1, 7.2, 'metal', NEGRO);

  // ground floor of the set-back left half
  caja(0.35, 1.3, 0, 2.15, 7.13, 7.22, 'liso', MARRON);
  caja(0.43, 1.22, 0.1, 1.0, 7.11, 7.14, 'liso', MARRON2);
  caja(0.43, 1.22, 1.1, 2.05, 7.11, 7.14, 'liso', MARRON2);
  ventana('frente', 1.65, 3.1, 0.9, 2.15, 7.2, {vidrio: 0x6f7c82, marco: 0xe6e4de, nx: 3, ny: 1});

  // ---------- Main roof: corrugated sheets, shallow gable ----------
  inclinado(0, 3.4, 5.23, 7.1, 6.0, 12.2, 'concreto', CUBIERTA);
  inclinado(3.4, 7, 5.23, 7.0, 6.0, 12.2, 'concreto', 0x6d6963);
  inclinado(0, 7, 6.0, 12.2, 5.2, 17.2, 'concreto', CUBIERTA);
  for (const x of [0, 7]) {
    cuad([x, 6.0, 12.2], [x, 5.2, 7.2], [x, 5.2, 12.2], [x, 5.2, 17.2], 'concreto', BLANCO);
  }
  caja(0, 7, 5.96, 6.05, 12.05, 12.35, 'concreto', 0x68645e);
  // dark fascia and corrugated edge
  caja(0, 3.4, 5.06, 5.22, 7.1, 7.25, 'liso', NEGRO);
  caja(3.4, 7, 5.08, 5.22, 7.0, 7.25, 'liso', 0x352d29);
  for (let i = 0; i < 35; i++) {
    const x = 0.05 + i * 0.2, z = x < 3.35 ? 7.1 : 7.0;
    caja(x, x + 0.1, 5.2, 5.28, z, z + 0.3, 'concreto', 0x817d75);
  }

  // ---------- Water tank ----------
  caja(1.75, 2.65, 5.35, 5.72, 8.55, 9.45, 'concreto', 0x5c5852);
  const N = 12, cx = 2.2, cz = 9.0;
  const anillo = (r0, r1, y0, y1, col) => {
    for (let i = 0; i < N; i++) {
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)], [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)], [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'concreto', col);
    }
  };
  anillo(0.4, 0.42, 5.7, 6.35, 0x67635a);
  anillo(0.46, 0.46, 6.33, 6.41, 0x57534c);
  anillo(0.46, 0.02, 6.41, 6.47, 0x6f6b62);
  // pipe frame around the tank
  for (const x of [1.55, 2.95]) {
    caja(x - 0.015, x + 0.015, 5.4, 6.2, 8.75, 8.78, 'metal', 0x55504b);
    caja(Math.min(x, 2.2), Math.max(x, 2.2), 6.17, 6.2, 8.75, 8.78, 'metal', 0x55504b);
  }

  // ---------- Chimney ----------
  caja(6.15, 6.9, 5.2, 6.88, 8.8, 9.45, 'concreto', 0xd2cec3);
  caja(6.03, 7.0, 6.88, 6.95, 8.65, 9.6, 'concreto', 0x5a524b);
  for (let i = 0; i < 5; i++) {
    caja(6.06 + i * 0.19, 6.17 + i * 0.19, 6.94, 7.01, 8.65, 9.6, 'concreto', 0x6b6158);
  }

  // ---------- Satellite dish ----------
  caja(6.57, 6.62, 3.75, 4.25, 7.08, 7.18, 'metal', 0x77736e);
  caja(6.57, 6.62, 4.17, 4.23, 6.7, 7.18, 'metal', 0x77736e);
  const P = [];
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) * Math.PI / 4, dy = 0.27 * Math.sin(a);
    P.push([6.6 + 0.36 * Math.cos(a), 4.22 + dy, 6.72 + dy * 0.3]);
  }
  cuad(P[0], P[1], P[2], P[3], 'liso', 0xd5d3cc);
  cuad(P[0], P[3], P[4], P[7], 'liso', 0xd5d3cc);
  cuad(P[4], P[5], P[6], P[7], 'liso', 0xd5d3cc);
  caja(6.585, 6.61, 4.0, 4.03, 6.45, 6.72, 'metal', 0x55504b);

  // ---------- Front garage (right half, up to the street) ----------
  caja(3.4, 7, 0, 0.05, 0.1, 7.2, 'concreto', 0x77716a);
  caja(3.4, 3.55, 0, 2.62, 0.2, 7.2, 'concreto', BLANCO);
  caja(6.85, 7, 0, 2.62, 0.2, 7.2, 'concreto', BLANCO);
  caja(3.4, 7, 2.6, 2.72, 0.15, 7.2, 'concreto', 0x8a857d);
  for (let i = 0; i < 18; i++) {
    caja(3.45 + i * 0.2, 3.54 + i * 0.2, 2.71, 2.76, 0.5, 7.16, 'concreto', 0x969189);
  }

  // stucco piers
  caja(3.4, 4.4, 0, 2.62, 0, 0.25, 'concreto', 0xdedbd2);
  caja(6.8, 7, 0, 2.62, 0, 0.25, 'concreto', 0xdedbd2);
  // meter cabinet with grille
  caja(3.58, 4.2, 1.25, 1.95, -0.04, 0.02, 'metal', MARRON);
  pano('frente', 3.64, 4.14, 1.31, 1.89, -0.045, 'liso', 0x33271f);
  caja(3.8, 4.0, 1.56, 1.8, -0.06, -0.03, 'liso', 0x8b9288);
  for (let i = 1; i < 5; i++) {
    const x = 3.6 + i * 0.116;
    caja(x, x + 0.015, 1.28, 1.92, -0.08, -0.03, 'metal', MARRON2);
  }
  for (let j = 1; j < 4; j++) {
    caja(3.6, 4.18, 1.25 + j * 0.175, 1.265 + j * 0.175, -0.08, -0.03, 'metal', MARRON2);
  }

  // lintel and gate frame
  caja(4.4, 6.8, 2.34, 2.62, 0.02, 0.2, 'metal', MARRON);
  caja(4.4, 4.52, 0, 2.36, 0.02, 0.16, 'metal', MARRON);
  caja(6.7, 6.8, 0, 2.36, 0.02, 0.16, 'metal', MARRON);
  caja(4.5, 6.72, 0.04, 0.14, 0.05, 0.13, 'metal', MARRON);

  // open barred leaf
  for (let i = 0; i < 7; i++) {
    const x = 4.6 + i * 0.125;
    caja(x, x + 0.035, 0.1, 2.36, 0.06, 0.11, 'metal', MARRON2);
  }
  caja(4.5, 5.45, 1.02, 1.12, 0.05, 0.12, 'metal', MARRON);

  // solid folded-sheet leaf
  caja(5.42, 6.15, 0.08, 2.36, 0.07, 0.13, 'metal', MARRON);
  for (let i = 0; i < 6; i++) {
    const x = 5.45 + i * 0.12;
    caja(x, x + 0.065, 0.1, 2.34, 0.035, 0.08, 'metal', MARRON2);
  }
  // pedestrian leaf with translucent panes
  caja(6.15, 6.72, 0.08, 2.36, 0.08, 0.13, 'metal', MARRON);
  for (const x of [6.23, 6.47]) {
    pano('frente', x, x + 0.17, 1.2, 2.2, 0.07, 'vidrio', 0x85807a);
    pano('frente', x, x + 0.17, 0.25, 1.05, 0.07, 'vidrio', 0x6f6962);
  }
  for (const x of [6.15, 6.42, 6.66]) {
    caja(x, x + 0.04, 0.08, 2.34, 0.03, 0.09, 'metal', MARRON2);
  }
  caja(6.15, 6.7, 1.08, 1.16, 0.03, 0.09, 'metal', MARRON2);
  caja(6.08, 6.12, 0.95, 1.15, -0.01, 0.05, 'metal', 0x8a7350);

  // house number
  aviso('frente', 5.6, 5.86, 2.42, 2.54, 0.01, '65 35', {fondo: 0x3a332c, tinta: 0xd8d2c0});

  // ---------- Clay tile coping over the front wall ----------
  const yb = 2.6, zb = -0.38, yt = 2.92, zt = 0.12;
  caja(3.4, 7, 2.56, 2.64, -0.3, 0.3, 'liso', 0x4a3a31);
  inclinado(3.4, 7, yb, zb, yt, zt, 'liso', 0x7d4c40);
  inclinado(3.4, 7, yt, zt, 2.7, 0.55, 'liso', TEJA2);
  for (const x of [3.4, 7]) {
    cuad([x, yb, zb], [x, yt, zt], [x, 2.7, 0.55], [x, 2.6, 0.3], 'liso', TEJA2);
  }
  const nT = 16, w = 3.6 / nT;
  const cols = [TEJA, TEJA3, TEJA, TEJA2, TEJA3];
  for (let i = 0; i < nT; i++) {
    const x0 = 3.4 + i * w + 0.01, col = cols[(i * 3) % 5];
    const perfil = [[0, 0], [0.045, 0.07], [0.155, 0.07], [0.2, 0]];
    for (let k = 0; k < 3; k++) {
      const a = perfil[k], b = perfil[k + 1];
      cuad([x0 + a[0], yb + a[1], zb], [x0 + b[0], yb + b[1], zb], [x0 + b[0], yt + b[1], zt], [x0 + a[0], yt + a[1], zt], 'liso', col);
    }
    cuad([x0, yb, zb], [x0 + 0.045, yb + 0.07, zb], [x0 + 0.155, yb + 0.07, zb], [x0 + 0.2, yb, zb], 'liso', 0x6b4036);
  }
  // ridge tiles
  for (let i = 0; i < 9; i++) {
    const x = 3.4 + i * 0.4;
    caja(x + 0.005, x + 0.39, 2.88, 3.03 + (i % 2) * 0.015, 0.03, 0.26, 'liso', i % 3 === 0 ? 0x8a5a4e : TEJA2);
  }

  // ---------- Back facade ----------
  rejilla(0, 7, 0, 5.2, 2, 2, (a0, a1, y0, y1, i, j) => {
    if (y0 < 1 && i === 0) {
      caja(1.2, 2.2, 0, 2.15, 17.15, 17.24, 'liso', MARRON);
    } else {
      ventana('fondo', a0 + 0.9, a1 - 0.9, y0 + 0.95, y0 + 2.1, 17.2, {vidrio: 0x6f7c82, marco: 0xd8d6d0, saliente: 0.04, nx: 2, ny: 1});
    }
  }, {margenX: 0, margenY: 0});
}
