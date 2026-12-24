export const medidas = { ancho: 218.2, fondo: 175.7, alto: 17.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcd8, BLANCO2 = 0xcfd0cd, LAD = 0xb0714f, CREMA = 0xc9b78e, CREMA2 = 0xe0d6ba;
  const VID = 0x28323a, VID2 = 0x1b2329, MARCO = 0xcfd4d6, GRIS = 0x666c70, AZUL = 0x202f6e, OSC = 0x20262b;
  const TECHO = 0xa9aaa6;

  // vertical prism over a four-point footprint
  const prisma = (p, y0, y1, mat, col) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], 'concreto', TECHO);
  };

  // ---------- GLAZED CORNER: core with recessed entrance ----------
  caja(4.5, 25, 3.4, 14.2, 3.5, 25, 'liso', OSC);
  caja(4.5, 8.3, 0, 3.4, 3.5, 25, 'liso', OSC);
  caja(13.8, 25, 0, 3.4, 3.5, 25, 'liso', OSC);
  caja(8.3, 13.8, 0, 3.4, 5.5, 25, 'liso', OSC);
  cuad([8.3, 3.39, 3.5], [13.8, 3.39, 3.5], [13.8, 3.39, 5.5], [8.3, 3.39, 5.5], 'liso', 0xb9bcbc);

  // front curtain wall
  ventana('frente', 4.5, 6, 0, 13, 3.5, {vidrio: GRIS, marco: MARCO, grosor: 0.12, saliente: 0.1, nx: 1, ny: 8});
  ventana('frente', 6, 16, 3.4, 13, 3.5, {vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.1, nx: 8, ny: 6});
  ventana('frente', 6, 8.3, 0, 3.4, 3.5, {vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.1, nx: 2, ny: 1});
  ventana('frente', 13.8, 16, 0, 3.4, 3.5, {vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.1, nx: 2, ny: 2});
  // entrance
  ventana('frente', 8.3, 13.8, 0, 3.4, 5.5, {vidrio: VID2, marco: MARCO, grosor: 0.1, saliente: 0.08, nx: 4, ny: 1});
  pano('frente', 8.7, 9.6, 0.4, 2.5, 5.38, 'liso', 0xe6e8ea);
  caja(6.7, 6.95, 0, 3.55, 3.1, 3.5, 'metal', 0xe2e4e4);
  caja(14.35, 14.6, 0, 3.55, 3.1, 3.5, 'metal', 0xe2e4e4);
  caja(6.7, 14.6, 3.35, 3.6, 3.0, 3.5, 'metal', 0xe2e4e4);
  caja(9.6, 12.4, 3.6, 4.3, 3.2, 3.5, 'liso', AZUL);
  aviso('frente', 9.6, 12.4, 3.6, 4.3, 3.17, '1  Entrada', {fondo: AZUL, tinta: 0xffffff});

  // front signs
  caja(5.85, 15.15, 8.55, 12.75, 3.1, 3.5, 'metal', 0xd5d9dc);
  aviso('frente', 5.95, 15.05, 8.65, 12.65, 3.07, 'CAFAM', {fondo: AZUL, tinta: 0xffffff});
  caja(10.2, 14.6, 5.8, 8.0, 3.25, 3.5, 'liso', VID2);
  aviso('frente', 10.2, 14.6, 6.45, 8.0, 3.22, 'floresta', {fondo: VID2, tinta: 0xffffff});
  aviso('frente', 10.9, 14.6, 5.8, 6.45, 3.22, 'Centro Comercial', {fondo: VID2, tinta: 0xffffff});
  pano('frente', 12.0, 12.25, 7.65, 7.95, 3.19, 'liso', 0xd22d35);
  pano('frente', 12.3, 12.6, 7.75, 7.97, 3.19, 'liso', 0x5fa63c);
  for (let i = 0; i < 3; i++) {
    const x = 7.4 + i * 3.1;
    caja(x - 0.15, x + 0.15, 8.25, 8.45, 2.6, 3.5, 'metal', 0x24282b);
  }

  // rounded bay, front right
  caja(19.6, 24.5, 0, 13.65, 0.8, 3.5, 'liso', OSC);
  ventana('frente', 19.6, 24.5, 0, 13.6, 0.8, {vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.08, nx: 4, ny: 8});
  ventana('der', 0.8, 3.5, 0, 13.6, 24.5, {vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.08, nx: 2, ny: 8});
  const N = 10;
  const arco = (k, e) => {
    const t = (k / N) * Math.PI / 2;
    return [19.6 - (3.6 + e) * Math.cos(t), 3.5 - (2.7 + e) * Math.sin(t)];
  };
  for (let k = 0; k < N; k++) {
    const a = arco(k, 0), b = arco(k + 1, 0), c = arco(k, 0.06), d = arco(k + 1, 0.06);
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 13.65, b[1]], [a[0], 13.65, a[1]], 'vidrio', VID2);
    for (let j = 0; j <= 8; j++) {
      const y = Math.min(j * 1.7, 13.5);
      cuad([c[0], y, c[1]], [d[0], y, d[1]], [d[0], y + 0.1, d[1]], [c[0], y + 0.1, c[1]], 'metal', 0xaeb4b7);
    }
  }

  // left curtain wall
  ventana('izq', 3.5, 5, 0, 13, 4.5, {vidrio: GRIS, marco: MARCO, grosor: 0.12, saliente: 0.1, nx: 1, ny: 8});
  ventana('izq', 5, 17, 0, 13, 4.5, {vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.1, nx: 10, ny: 8});
  caja(4.1, 4.5, 8.55, 12.75, 5.6, 14.9, 'metal', 0xd5d9dc);
  aviso('izq', 5.7, 14.8, 8.65, 12.65, 4.07, 'CAFAM', {fondo: AZUL, tinta: 0xffffff});
  caja(4.25, 4.5, 5.8, 8.0, 5.8, 10.2, 'liso', VID2);
  aviso('izq', 5.8, 10.2, 6.45, 8.0, 4.22, 'floresta', {fondo: VID2, tinta: 0xffffff});
  aviso('izq', 5.8, 9.5, 5.8, 6.45, 4.22, 'Centro Comercial', {fondo: VID2, tinta: 0xffffff});
  // rectangular projecting bay, left side
  caja(1.5, 4.5, 0, 13.7, 17, 24.5, 'liso', OSC);
  ventana('izq', 17, 24.5, 0, 13.6, 1.5, {vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.08, nx: 6, ny: 8});
  ventana('frente', 1.5, 4.5, 0, 13.6, 17, {vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.08, nx: 3, ny: 8});
  ventana('fondo', 1.5, 4.5, 0, 13.6, 24.5, {vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.08, nx: 3, ny: 8});

  // ---------- LARGE WINGED EAVE ----------
  const ex0 = 0.2, ex1 = 29, ez0 = -1.3, ez1 = 29, ye = 14.2;
  cuad([ex0, ye, ez0], [ex1, ye, ez0], [25, 13, 3.5], [4.5, 13, 3.5], 'liso', CREMA);
  cuad([ex0, ye, ez0], [4.5, 13, 3.5], [4.5, 13, 25], [ex0, ye, ez1], 'liso', CREMA);
  cuad([ex1, ye, ez0], [25, 13, 3.5], [25, 13, 25], [ex1, ye, ez1], 'liso', CREMA);
  cuad([ex0, ye, ez1], [ex1, ye, ez1], [25, 13, 25], [4.5, 13, 25], 'liso', CREMA);
  caja(ex0, ex1, ye, 14.65, ez0, ez1, 'liso', CREMA2);
  // white box set back above the eave
  caja(5.5, 25, 14.65, 17.5, 5, 26, 'liso', BLANCO);
  caja(5.4, 25.1, 17.5, 17.65, 4.9, 26.1, 'metal', 0xb9bcbc);
  for (let i = 1; i < 6; i++) {
    pano('frente', 5.5 + i * 3.25 - 0.03, 5.5 + i * 3.25 + 0.03, 14.65, 17.5, 4.98, 'liso', 0xb4b6b4);
    pano('izq', 5 + i * 3.5 - 0.03, 5 + i * 3.5 + 0.03, 14.65, 17.5, 5.48, 'liso', 0xb4b6b4);
  }

  // ---------- MAIN SHOPPING CENTRE VOLUMES ----------
  const H = 12.5, HB = 11.5;
  caja(25, 134, 0, H, 5, 50, 'liso', BLANCO);
  caja(6, 25, 0, H, 25, 38, 'liso', BLANCO);
  caja(18.3, 25, 0, H, 38, 50, 'liso', BLANCO);
  caja(18.3, 165.7, 0, HB, 50, 175.6, 'liso', BLANCO2);
  caja(165.7, 182.4, 0, HB, 50, 137, 'liso', BLANCO2);
  caja(182.4, 211.8, 0, HB, 65.8, 136.8, 'liso', BLANCO2);
  prisma([[134, 5], [134.7, 5], [141, 50], [134, 50]], 0, H, 'liso', BLANCO);
  prisma([[165.7, 136.8], [211, 136.8], [205, 139.6], [165.7, 156.4]], 0, HB, 'liso', BLANCO2);
  prisma([[211.8, 65.8], [217.2, 65.8], [211.95, 134], [211.8, 134]], 0, HB, 'liso', BLANCO2);
  prisma([[172, 50], [181.9, 13], [182.3, 13], [182.3, 50]], 0, 5, 'liso', BLANCO2);

  // main facade: white upper band over brick piers and tall glazing
  caja(25, 134, 7.7, H, 4.2, 5, 'liso', BLANCO);
  caja(25, 134, 7.45, 7.7, 3.9, 5, 'metal', 0xb8bbba);
  caja(25, 134, H, H + 0.15, 4.15, 5, 'metal', 0xb9bcbc);
  for (let x = 31; x < 134; x += 6) {
    pano('frente', x - 0.03, x + 0.03, 7.7, H, 4.18, 'liso', 0xb9bbb8);
  }
  pano('frente', 25, 134, 10.05, 10.11, 4.18, 'liso', 0xbfc1be);
  let previo = 25;
  const vano = (a, b) => {
    if (b - a < 1) return;
    ventana('frente', a, b, 0, 7.45, 5, {vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.1, nx: Math.max(2, Math.round((b - a) / 1.4)), ny: 5});
  };
  for (let k = 0; k < 5; k++) {
    const pilas = [[35 + 23 * k, 38 + 23 * k], [43.5 + 23 * k, 50 + 23 * k]];
    for (const q of pilas) {
      if (q[0] >= 134) continue;
      const fin = Math.min(q[1], 134);
      vano(previo, q[0]);
      caja(q[0], fin, 0, 7.45, 4.4, 5, 'ladrillo', LAD);
      previo = fin;
    }
  }
  vano(previo, 134);
  // secondary entrance canopy
  caja(73.5, 80.5, 3.3, 3.6, 2.8, 5, 'metal', 0xd5d8d8);

  // tenant signs
  caja(38.8, 47.6, 9.7, 12.9, 3.85, 4.2, 'liso', 0x1f4735);
  aviso('frente', 38.8, 47.6, 9.7, 12.9, 3.82, 'Dollarcity', {fondo: 0x1f4735, tinta: 0xf0d23c});
  caja(40.5, 46.9, 7.3, 9.6, 3.7, 4.2, 'liso', 0x2b2e30);
  aviso('frente', 40.5, 46.9, 8.45, 9.6, 3.67, 'BODY', {fondo: 0x2b2e30, tinta: 0xf2f2f2});
  aviso('frente', 40.5, 46.9, 7.3, 8.45, 3.67, 'TECH', {fondo: 0x2b2e30, tinta: 0xf2f2f2});
  caja(38.3, 43.2, 0.3, 3.4, 4.75, 5, 'liso', 0xe6d3da);
  pano('frente', 38.8, 40.6, 0.8, 2.6, 4.73, 'liso', 0xb84a7d);
  pano('frente', 41, 42.6, 1.3, 2.9, 4.73, 'liso', 0x8c3f74);
  caja(58, 73, 9.2, 12.4, 3.9, 4.2, 'liso', 0xe3b22c);

  // ---------- LEFT SIDE ----------
  ventana('izq', 25.4, 37.6, 0.4, 7.4, 6, {vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.1, nx: 8, ny: 5});
  caja(5.7, 6, 7.5, 7.75, 25, 38, 'metal', 0xb8bbba);
  ventana('fondo', 7.5, 17, 0.4, 7.4, 38, {vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.1, nx: 6, ny: 4});
  for (let i = 0; i < 13; i++) {
    const z = 44 + i * 10;
    // stay behind the oblique lot edge
    pano('izq', z - 0.6, z + 0.6, 0, 7.4, 18.27, 'ladrillo', LAD);
    ventana('izq', z + 1.4, z + 8.6, 1, 6.6, 18.3, {vidrio: VID, marco: MARCO, nx: 5, ny: 3});
  }
  pano('izq', 42, 175.5, 7.5, 7.75, 18.26, 'metal', 0xb0b3b2);

  // ---------- RIGHT SIDE ----------
  cuad([134.76, 0, 5.2], [141.04, 0, 49.8], [141.04, 3, 49.8], [134.76, 3, 5.2], 'ladrillo', LAD);
  for (let i = 0; i < 5; i++) {
    const t0 = 0.06 + i * 0.19, t1 = t0 + 0.12;
    const xa = 134.8 + 6.3 * t0, xb = 134.8 + 6.3 * t1, za = 5 + 45 * t0, zb = 5 + 45 * t1;
    cuad([xa, 3.6, za], [xb, 3.6, zb], [xb, 6.8, zb], [xa, 6.8, za], 'vidrio', VID);
  }
  for (let i = 0; i < 4; i++) {
    ventana('frente', 142.5 + i * 7, 147.5 + i * 7, 0.3, 6.6, 50, {vidrio: VID, marco: MARCO, nx: 4, ny: 4});
    ventana('frente', 184 + i * 7, 189 + i * 7, 0.6, 5.6, 65.8, {vidrio: VID, marco: MARCO, nx: 4, ny: 3});
  }
  for (let i = 0; i < 6; i++) {
    const t0 = 0.05 + i * 0.16, t1 = t0 + 0.09;
    const P = t => [217.24 - 5.25 * t, 65.8 + 68.2 * t];
    const a = P(t0), b = P(t1);
    cuad([a[0], 4, a[1]], [b[0], 4, b[1]], [b[0], 6.5, b[1]], [a[0], 6.5, a[1]], 'vidrio', VID);
  }

  // ---------- BACK: service facade ----------
  for (let i = 0; i < 9; i++) {
    const x = 24 + i * 16;
    pano('fondo', x, x + 5, 0, 4.4, 175.64, 'metal', 0x8b9194);
    ventana('fondo', x + 7, x + 12, 6.5, 8.3, 175.6, {vidrio: VID, marco: MARCO, saliente: 0.04, nx: 4, ny: 1});
  }
  pano('fondo', 18.3, 165.7, 5, 5.25, 175.63, 'metal', 0xb0b3b2);

  // ---------- ROOFS ----------
  techo(29.2, 133.8, 5.3, 49.8, H + 0.03, 'concreto', TECHO);
  techo(18.6, 165.4, 50.3, 175.3, HB + 0.03, 'concreto', TECHO);
  techo(165.4, 182.4, 50.3, 136.7, HB + 0.03, 'concreto', TECHO);
  techo(182.4, 211.6, 66.1, 136.5, HB + 0.03, 'concreto', TECHO);
  // perimeter parapets
  caja(18.3, 18.6, HB, HB + 0.8, 50, 175.6, 'liso', BLANCO);
  caja(18.6, 165.7, HB, HB + 0.8, 175.3, 175.6, 'liso', BLANCO);
  caja(165.4, 165.7, HB, HB + 0.8, 156.5, 175.3, 'liso', BLANCO);
  caja(182.4, 211.8, HB, HB + 0.8, 65.8, 66.1, 'liso', BLANCO);
  // central skylight over the mall
  for (let i = 0; i < 6; i++) {
    const x = 45 + i * 18;
    caja(x, x + 13, HB, HB + 0.7, 88, 96, 'metal', 0xc4c8c9);
    inclinado(x, x + 13, HB + 0.7, 88, HB + 2.4, 92, 'vidrio', 0x6d8794);
    inclinado(x, x + 13, HB + 2.4, 92, HB + 0.7, 96, 'vidrio', 0x6d8794);
    for (const e of [x, x + 13]) {
      cuad([e, HB + 0.7, 88], [e, HB + 0.7, 96], [e, HB + 2.4, 92.05], [e, HB + 2.4, 91.95], 'metal', 0xc4c8c9);
    }
  }
  // rooftop plant
  for (let i = 0; i < 7; i++) {
    const x = 36 + i * 18;
    caja(x, x + 4, HB, HB + 1.8, 125, 128, 'metal', 0x9ea4a6);
    caja(x + 7, x + 10, HB, HB + 1.5, 150, 153, 'metal', 0xb1b5b6);
  }
  for (let i = 0; i < 4; i++) {
    caja(55 + i * 20, 58.5 + i * 20, H, H + 1.5, 32, 35, 'metal', 0x9ea4a6);
  }
}
