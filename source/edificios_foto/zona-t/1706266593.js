export const medidas = { ancho: 9.8, fondo: 12.8, alto: 6.56 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.8, D = 12.8;
  const blanco = 0xe9e9ea, blanco2 = 0xdcdddf, negro = 0x1b1b1d, gris = 0x55575a;
  const oscuro = 0x2a3034, amarillo = 0xe0a02c, alum = 0xc9ccce, vidrioO = 0x39434a;

  // ---------- MASSING ----------
  caja(0, W, 2.5, 6.1, 0, D, 'liso', blanco);        // upper floor
  caja(0, W, 0, 2.5, 0.9, D, 'liso', blanco);        // ground floor core
  // parapets and coping
  caja(0, W, 6.1, 6.5, 0, 0.22, 'liso', blanco);
  caja(0, W, 6.1, 6.5, D - 0.2, D, 'liso', blanco2);
  caja(0, 0.2, 6.1, 6.5, 0.22, D - 0.2, 'liso', blanco2);
  caja(W - 0.2, W, 6.1, 6.5, 0.22, D - 0.2, 'liso', blanco2);
  caja(0, W, 6.5, 6.55, -0.03, 0.25, 'liso', 0xc4c6c8);
  caja(0, W, 6.5, 6.55, D - 0.23, D, 'liso', 0xc4c6c8);
  caja(0, 0.23, 6.5, 6.55, 0.25, D - 0.23, 'liso', 0xc4c6c8);
  caja(W - 0.23, W, 6.5, 6.55, 0.25, D - 0.23, 'liso', 0xc4c6c8);

  // ground floor front: piers and recessed planes
  caja(0, 0.3, 0, 2.5, 0, 0.9, 'liso', blanco);
  caja(0.3, 2.86, 0, 2.5, 0.25, 0.9, 'liso', blanco2);
  caja(2.86, 3.3, 0, 2.5, 0, 0.9, 'liso', blanco);
  caja(3.3, 4.95, 0, 2.5, 0.4, 0.9, 'liso', blanco2);
  caja(4.95, 6.46, 0, 2.5, 0, 0.9, 'liso', blanco);
  caja(6.46, 8.25, 0, 2.5, 0.22, 0.9, 'liso', blanco2);
  caja(8.2, 8.7, 0, 2.5, 0.25, 0.9, 'liso', blanco);
  caja(9.5, W, 0, 2.5, 0, 0.9, 'liso', blanco);
  // soffit over the recesses
  cuad([0.3, 2.495, 0], [9.5, 2.495, 0], [9.5, 2.495, 0.9], [0.3, 2.495, 0.9], 'liso', blanco2);

  // curved jambs and round column
  const curva = (cx, cz, rx, rz, g0, g1, n) => {
    for (let i = 0; i < n; i++) {
      const a = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      const b = (g0 + (g1 - g0) * (i + 1) / n) * Math.PI / 180;
      const xa = cx + rx * Math.cos(a), za = cz - rz * Math.sin(a);
      const xb = cx + rx * Math.cos(b), zb = cz - rz * Math.sin(b);
      cuad([xa, 0, za], [xb, 0, zb], [xb, 2.5, zb], [xa, 2.5, za], 'liso', blanco);
    }
  };
  curva(3.3, 0.4, 0.35, 0.4, 90, 0, 7);
  curva(4.95, 0.4, 0.35, 0.4, 180, 90, 7);
  curva(8.45, 0.25, 0.25, 0.25, 180, 0, 12);

  // slanted fin at the right end, flaring towards the street
  const fx = 9.6, zt = -0.03, zb = -1.3;
  cuad([fx, 0, 0], [fx, 0, zb], [fx, 6.5, zt], [fx, 6.5, 0], 'liso', blanco);
  cuad([W, 0, 0], [W, 0, zb], [W, 6.5, zt], [W, 6.5, 0], 'liso', blanco2);
  cuad([fx, 0, zb], [W, 0, zb], [W, 6.5, zt], [fx, 6.5, zt], 'liso', blanco);
  caja(9.57, W, 0, 0.24, -1.33, 0, 'liso', 0x242528);

  // ---------- UPPER FLOOR ----------
  const marcoV = { vidrio: vidrioO, marco: alum, grosor: 0.05, saliente: 0.05 };
  // left window
  ventana('frente', 0.3, 0.84, 3.36, 4.98, -0.01, marcoV);
  ventana('frente', 0.84, 2.63, 3.36, 4.98, -0.01, marcoV);
  caja(0.25, 2.68, 3.29, 3.36, -0.09, 0, 'liso', blanco2);
  // centre window
  ventana('frente', 3.72, 5.5, 3.85, 5.0, -0.01, { vidrio: 0x30332f, marco: 0xb5b7b8, grosor: 0.05, saliente: 0.05 });
  aviso('frente', 3.88, 5.34, 4.32, 4.52, -0.03, 'ENRIQUE TRUJILLO', { fondo: 0x3a3c38, tinta: 0x111111 });
  caja(3.67, 5.55, 3.78, 3.85, -0.09, 0, 'liso', blanco2);
  // right window with sliding sashes
  ventana('frente', 6.58, 8.36, 3.32, 4.94, -0.01, marcoV);
  ventana('frente', 8.36, 8.63, 3.32, 4.94, -0.01, marcoV);
  ventana('frente', 8.63, 8.82, 3.32, 4.94, -0.01, marcoV);
  caja(6.53, 8.87, 3.26, 3.32, -0.09, 0, 'liso', blanco2);
  // shallow plaster panel next to the right window
  caja(6.14, 6.48, 3.55, 5.0, -0.025, 0, 'liso', 0xe2e3e4);

  // main lettering
  aviso('frente', 2.2, 2.92, 6.12, 6.27, -0.015, 'Recamier', { fondo: blanco, tinta: 0x222222 });
  caja(2.16, 2.86, 5.54, 6.11, -0.06, 0, 'liso', negro);
  for (let i = 0; i < 5; i++) {
    pano('frente', 2.2, 2.46, 5.6 + i * 0.1, 5.625 + i * 0.1, -0.065, 'liso', 0x6a6b6d);
  }
  pano('frente', 2.52, 2.545, 5.58, 6.07, -0.065, 'liso', 0x8a8b8d);
  pano('frente', 2.66, 2.685, 5.58, 6.07, -0.065, 'liso', 0x8a8b8d);
  aviso('frente', 3.0, 6.1, 5.78, 6.22, -0.02, 'ENRIQUE TRUJILLO', { fondo: blanco, tinta: 0x1c1d1f });
  aviso('frente', 3.08, 6.0, 5.49, 5.73, -0.02, 'ARTISTAS DE PELO Y MAQUILLAJE', { fondo: blanco, tinta: 0x1c1d1f });

  // downpipes
  const tubo = (x, y0, y1) => {
    caja(x - 0.05, x + 0.05, y0, y1, -0.1, 0, 'liso', 0xe2e3e5);
    caja(x - 0.075, x + 0.075, y1 - 0.12, y1, -0.13, 0, 'liso', blanco);
    for (let y = y0 + 0.4; y < y1 - 0.3; y += 1.2) {
      caja(x - 0.075, x + 0.075, y, y + 0.05, -0.115, 0, 'liso', 0xbfc1c3);
    }
  };
  tubo(3.16, 2.45, 5.28);
  tubo(5.95, 0.05, 5.28);
  caja(5.78, 5.83, 2.6, 5.1, -0.05, 0, 'liso', 0xd4d5d7);

  // ---------- ROCKGOTA SHOP (left) ----------
  caja(0.1, 2.88, 2.55, 3.28, -0.14, 0, 'liso', amarillo);
  caja(0.2, 2.72, 2.66, 3.17, -0.18, -0.14, 'liso', 0xf4f4f4);
  caja(0.3, 0.72, 2.72, 3.11, -0.2, -0.18, 'liso', amarillo);
  aviso('frente', 0.33, 0.69, 2.75, 3.08, -0.205, 'R', { fondo: 0xf0cf90, tinta: 0x5a3a1c });
  aviso('frente', 0.78, 2.66, 2.86, 3.14, -0.19, 'ROCKGOTÁ', { fondo: 0xf4f4f4, tinta: 0x17203a });
  aviso('frente', 0.82, 2.6, 2.69, 2.85, -0.19, '#WEAREROCKGOTA', { fondo: 0xf4f4f4, tinta: 0x2b3350 });
  caja(2.76, 2.88, 0, 2.55, -0.03, 0.25, 'liso', blanco);
  caja(0.3, 1.98, 0, 0.12, 0.08, 0.25, 'liso', amarillo);
  ventana('frente', 0.3, 1.52, 0.12, 2.43, 0.23, { vidrio: 0x4a5557, marco: 0xd5d7d8, grosor: 0.05 });
  ventana('frente', 1.52, 1.98, 0.12, 2.43, 0.23, { vidrio: 0x596466, marco: 0xd5d7d8, grosor: 0.05 });
  aviso('frente', 0.4, 1.46, 1.92, 2.1, 0.2, 'PURO CONTENIDO', { fondo: 0x4a5557, tinta: 0xffffff });
  aviso('frente', 0.4, 1.46, 1.72, 1.9, 0.2, 'SIN PSICOLOGÍA', { fondo: 0x4a5557, tinta: 0xffffff });
  pano('frente', 1.62, 1.88, 1.25, 1.75, 0.2, 'liso', 0xe9e5d8);
  ventana('frente', 1.98, 2.76, 0.05, 2.43, 0.23, { vidrio: 0x33291f, marco: 0x4a3b2c, grosor: 0.05 });
  caja(1.98, 2.76, 0, 0.05, 0.05, 0.25, 'liso', gris);

  // ---------- SALON ENTRANCE (centre) ----------
  caja(3.45, 4.8, 0, 0.08, -0.12, 0.4, 'liso', 0x2c2d30);
  ventana('frente', 3.67, 4.58, 0.08, 2.46, 0.38, { vidrio: 0x4a5250, marco: 0x8b8e90, grosor: 0.05 });
  aviso('frente', 3.86, 4.42, 2.02, 2.3, 0.35, 'ENRIQUE TRUJILLO', { fondo: 0xc79a55, tinta: 0x3a2a18 });
  aviso('frente', 3.96, 4.24, 1.74, 1.88, 0.35, 'ABIERTO', { fondo: 0x2a78b8, tinta: 0xffffff });
  caja(4.42, 4.46, 0.75, 1.65, 0.28, 0.38, 'metal', 0xd2d4d5);
  aviso('frente', 4.88, 5.46, 2.96, 3.16, -0.015, '82 16', { fondo: blanco, tinta: 0x2a2a2c });
  caja(4.93, 5.11, 2.48, 2.78, -0.16, 0, 'metal', negro);

  // meter cabinet grille
  caja(5.38, 5.86, 0.75, 2.07, -0.05, 0, 'metal', 0xa9acae);
  rejilla(5.4, 5.84, 0.78, 2.04, 2, 5, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.055, 'liso', 0x5e6265);
  }, { margenX: 0.03, margenY: 0.03 });

  // ---------- FUME BAR (right) ----------
  caja(6.2, 9.44, 2.52, 3.24, -0.16, 0, 'liso', 0x17161a);
  aviso('frente', 6.26, 7.22, 2.58, 2.95, -0.17, 'fume', { fondo: 0x17161a, tinta: 0xffffff });
  // cloud outline above the lettering
  const nube = (cx, cy, r, p, g0, g1) => {
    const n = 9, t = 0.03;
    for (let i = 0; i < n; i++) {
      const a = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      const b = (g0 + (g1 - g0) * (i + 1) / n) * Math.PI / 180;
      cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), p],
        [cx + r * Math.cos(b), cy + r * Math.sin(b), p],
        [cx + (r - t) * Math.cos(b), cy + (r - t) * Math.sin(b), p],
        [cx + (r - t) * Math.cos(a), cy + (r - t) * Math.sin(a), p], 'liso', 0xffffff);
    }
  };
  nube(6.78, 3.0, 0.19, -0.175, 20, 190);
  nube(7.04, 2.93, 0.14, -0.175, -60, 110);
  // purple panel
  const morados = [0x3b2148, 0x5d3278, 0x7d479c, 0x9358ae, 0x7d479c, 0x5d3278, 0x3b2148];
  for (let i = 0; i < 7; i++) {
    const a = 7.32 + i * 2.04 / 7;
    pano('frente', a, a + 2.04 / 7, 2.6, 3.17, -0.166, 'liso', morados[i]);
  }
  aviso('frente', 7.8, 8.88, 2.91, 3.14, -0.175, 'QRJOY', { fondo: 0x2a1933, tinta: 0xffffff });
  aviso('frente', 7.5, 9.18, 2.63, 2.88, -0.175, 'By Vulcano Vapes', { fondo: 0x643881, tinta: 0xffffff });
  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 2; j++) {
      const x = 7.34 + i * 1.94, y = 2.65 + j * 0.42;
      pano('frente', x, x + 0.05, y, y + 0.05, -0.172, 'liso', 0xe8e8e8);
    }
  }

  // shop window
  caja(6.46, 8.2, 0, 0.15, 0.1, 0.22, 'liso', 0x2a2b2d);
  ventana('frente', 6.48, 8.2, 0.15, 2.45, 0.2, { vidrio: 0x23272b, marco: negro, grosor: 0.05 });
  for (let i = 0; i < 14; i++) {
    const a = 6.54 + i * 1.6 / 14;
    cuad([a, 2.4, 0.17], [a + 1.6 / 14, 2.4, 0.17], [a + 1.6 / 14, 2.16, 0.13], [a, 2.16, 0.13],
      'liso', i % 2 ? 0xe6dcdc : 0xb8485a);
  }
  aviso('frente', 6.95, 7.75, 1.5, 1.83, 0.17, 'fume', { fondo: 0x23272b, tinta: 0xffffff });
  nube(7.35, 1.88, 0.18, 0.165, 15, 190);
  nube(7.6, 1.8, 0.14, 0.165, -60, 110);
  aviso('frente', 6.9, 7.84, 1.0, 1.42, 0.17, 'BAR', { fondo: 0x23272b, tinta: 0xffffff });
  pano('frente', 6.82, 7.92, 0.95, 0.98, 0.165, 'liso', 0xffffff);
  const notas = [[7.92, 1.75, 0xc9b27a], [8.02, 1.45, 0xd8d3c6], [7.9, 1.2, 0x8a5aa0], [8.0, 0.8, 0xd1a24c], [7.8, 0.62, 0xd8d3c6], [6.58, 1.85, 0xc9b27a]];
  for (const n of notas) pano('frente', n[0], n[0] + 0.12, n[1], n[1] + 0.16, 0.168, 'liso', n[2]);

  // recessed side entrance
  caja(8.7, 9.5, 0, 0.06, 0, 0.9, 'liso', gris);
  ventana('frente', 8.72, 8.95, 0.06, 2.43, 0.88, { vidrio: oscuro, marco: 0x9fa8a4, grosor: 0.04 });
  caja(8.95, 9.48, 0.06, 2.43, 0.83, 0.9, 'liso', 0xc3cec9);
  caja(9.02, 9.06, 1.0, 1.3, 0.77, 0.83, 'metal', 0x77797b);

  // dark plinth on piers
  caja(0, 0.3, 0, 0.1, -0.02, 0, 'liso', gris);
  caja(2.88, 3.3, 0, 0.1, -0.02, 0, 'liso', gris);
  caja(4.95, 6.46, 0, 0.1, -0.02, 0, 'liso', gris);

  // ---------- ROOF ----------
  techo(0.2, W - 0.2, 0.22, D - 0.2, 6.115, 'concreto', 0x8d8f90);
  for (let i = 0; i < 2; i++) {
    const x = 2.2 + i * 3.4;
    caja(x, x + 1.6, 6.1, 6.3, 5, 7.4, 'metal', 0xb5b8ba);
    techo(x + 0.08, x + 1.52, 5.08, 7.32, 6.31, 'vidrio', 0x6f8790);
  }
  caja(7.9, 8.8, 6.1, 6.5, 9.6, 10.3, 'metal', 0xc3c5c6);

  // ---------- REAR (inferred); side walls are blank party walls ----------
  rejilla(0.7, 9.1, 3.5, 4.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, { vidrio: vidrioO, marco: alum, nx: 2 });
    // surround touching the wall
    pano('fondo', a0 - 0.06, a1 + 0.06, y0 - 0.1, y0 - 0.02, D, 'liso', 0xc4c6c8);
    ventana('fondo', a0, a1, y0, y1, D - 0.065 + 0.005, { vidrio: vidrioO, marco: alum, nx: 2, saliente: 0.06 });
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, D, 'vidrio', vidrioO);
  }, { margenX: 0.45, margenY: 0 });
  pano('fondo', 1.2, 2.2, 0.02, 2.2, D, 'metal', 0x6c7073);
  pano('fondo', 4.0, 6.2, 1.0, 2.2, D, 'vidrio', vidrioO);
}
