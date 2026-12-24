export const medidas = { ancho: 23.6, fondo: 15.5, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xd9481c, PANEL = 0xe0662a, TRANS = 0xc9683f, GRIS = 0x8b93a6, MARCO = 0xa9a9ac;
  const ZOC = 0xa39d92, NEGRO = 0x1c1a1c, PLATA = 0x9c9a99, TEJA = 0x7d4a38, TEJA2 = 0x5f382c;
  const PF = 0.2; // shopfront plane

  // ---------- main massing ----------
  caja(0, 23.5, 0, 4.6, 1.2, 15.4, 'liso', GRIS);
  caja(0, 15.7, 0, 3.7, PF, 1.2, 'liso', PANEL);
  caja(17.35, 23.5, 0, 3.7, PF, 1.2, 'liso', PANEL);
  caja(15.7, 17.35, 2.7, 3.7, PF, 1.2, 'liso', TRANS);
  caja(15.7, 17.35, 0, 0.1, 0.05, 1.2, 'concreto', ZOC);

  // orange fascia and parapets
  caja(0, 23.6, 3.7, 4.6, -0.1, 1.2, 'liso', NAR);
  caja(0, 23.6, 4.6, 4.9, -0.1, 0.15, 'liso', NAR);
  caja(23.3, 23.6, 3.7, 4.9, 0.15, 6.9, 'liso', NAR);
  caja(0, 0.2, 4.6, 4.9, 0.15, 15.4, 'liso', GRIS);
  caja(0.2, 17, 4.6, 4.9, 15.2, 15.4, 'liso', GRIS);
  caja(0, 23.6, 4.9, 4.94, -0.12, 0.17, 'metal', 0x9a4a30);
  // low metal deck roof
  techo(0.2, 23.3, 0.15, 6.9, 4.62, 'metal', 0x8d9090);
  techo(0.2, 17, 6.9, 15.2, 4.62, 'metal', 0x8d9090);
  for (let x = 1; x < 17; x += 1) caja(x, x + 0.06, 4.6, 4.67, 0.15, 15.2, 'metal', 0x7c8080);
  caja(11.8, 13.6, 4.6, 5.0, 2.5, 4.2, 'metal', 0x757b7e);

  // fascia seams
  [1.6, 4.2, 6.7, 9.2, 11.8, 14.3, 15.6, 18.0, 19.6, 21.9].forEach(x =>
    pano('frente', x, x + 0.025, 3.72, 4.88, -0.105, 'liso', 0xa93814));
  [2.2, 4.5].forEach(z => pano('der', z, z + 0.025, 3.72, 4.88, 23.6, 'liso', 0xa93814));

  // ---------- pillars ----------
  const pilar = (a, b) => {
    caja(a, b, 0, 3.7, 0, 0.4, 'liso', GRIS);
    pano('frente', a, b, 2.72, 2.75, -0.005, 'liso', 0x6f7788);
  };
  pilar(0, 0.2); pilar(4.9, 5.4); pilar(11.2, 11.7); pilar(15.25, 15.7);
  pilar(19.05, 19.55); pilar(23.1, 23.6);

  // plinths
  [[0.2, 4.9], [5.4, 11.2], [11.7, 15.25], [17.35, 19.05], [19.55, 23.1]].forEach(b =>
    caja(b[0], b[1], 0, 0.25, 0.06, PF, 'concreto', ZOC));

  // ---------- shopfront panels ----------
  const celdas = [[0.2, 2.35], [2.35, 4.9], [5.4, 6.95], [6.95, 8.5], [8.5, 11.2],
    [11.7, 13.5], [13.5, 15.25], [15.7, 17.35], [17.35, 19.05], [19.55, 21.35], [21.35, 23.1]];
  celdas.forEach((c, i) => {
    ventana('frente', c[0], c[1], 2.75, 3.68, PF, { vidrio: TRANS, marco: MARCO, grosor: 0.04, saliente: 0.05 });
    if (i < 7) {
      const top = i === 4 ? 2.62 : 2.72;
      caja(c[0], c[0] + 0.04, 0.25, 2.75, 0.14, PF, 'metal', MARCO);
      caja(c[1] - 0.04, c[1], 0.25, 2.75, 0.14, PF, 'metal', MARCO);
      caja(c[0], c[1], top, top + 0.06, 0.13, PF, 'metal', MARCO);
      caja(c[0], c[1], 0.25, 0.31, 0.13, PF, 'metal', MARCO);
    }
  });

  // ---------- entrance ----------
  ventana('frente', 15.7, 17.35, 0.1, 2.7, 1.2, { vidrio: 0x17191c, marco: 0x3a3a3c, grosor: 0.06, nx: 2, ny: 1 });
  caja(15.7, 15.76, 0.1, 2.7, 0.14, 0.3, 'metal', 0x4a4a4c);
  caja(17.29, 17.35, 0.1, 2.7, 0.14, 0.3, 'metal', 0x4a4a4c);
  caja(15.7, 17.35, 2.64, 2.72, 0.14, 0.3, 'metal', 0x4a4a4c);
  // notice on the pillar next to the door
  aviso('frente', 15.27, 15.68, 2.25, 2.65, -0.012, 'ara', { fondo: 0xd8703a, tinta: 0xffe2c8 });
  pano('frente', 15.27, 15.68, 1.9, 2.25, -0.012, 'liso', 0xd8703a);

  // ---------- green poster ----------
  const VER = 0x55a52c;
  pano('frente', 17.38, 19.03, 0.25, 2.72, 0.18, 'liso', VER);
  aviso('frente', 17.7, 18.15, 2.32, 2.55, 0.165, 'En', { fondo: VER, tinta: 0xffffff });
  aviso('frente', 17.7, 18.3, 2.05, 2.32, 0.165, 'ara', { fondo: VER, tinta: 0xffffff });
  aviso('frente', 17.65, 18.45, 1.3, 2.05, 0.165, 'Sí', { fondo: VER, tinta: 0xffffff });
  aviso('frente', 17.55, 18.85, 0.68, 0.95, 0.165, 'te alcanza', { fondo: VER, tinta: 0xffffff });
  aviso('frente', 17.55, 18.85, 0.4, 0.67, 0.165, 'para TODO', { fondo: VER, tinta: 0xffffff });
  const rombo = (x, y, r, h, col, z) =>
    cuad([x - r, y, z], [x, y - h, z], [x + r, y, z], [x, y + h, z], 'liso', col);
  rombo(18.65, 2.3, 0.12, 0.17, 0xe9c33a, 0.16);
  rombo(18.45, 2.15, 0.09, 0.13, 0xf2efe4, 0.16);
  rombo(18.8, 2.0, 0.11, 0.15, 0x2f6fb5, 0.16);
  rombo(18.6, 1.8, 0.12, 0.12, 0xe7a02c, 0.16);
  rombo(18.82, 1.62, 0.1, 0.14, 0x23507e, 0.16);
  rombo(18.5, 1.5, 0.1, 0.12, 0xf0e2b0, 0.16);
  cuad([18.02, 1.02, 0.16], [18.38, 1.06, 0.16], [18.44, 1.3, 0.16], [17.96, 1.26, 0.16], 'liso', 0xb5402a);

  // ---------- grey grilles, right bay ----------
  [[19.55, 21.35], [21.35, 23.1]].forEach(c => {
    const a = c[0], b = c[1];
    pano('frente', a, b, 0.25, 2.72, 0.185, 'vidrio', 0x4d5355);
    const n = 13, w = (b - a - 0.08) / n;
    for (let i = 0; i < n; i++) {
      const x = a + 0.04 + i * w;
      caja(x + w * 0.3, x + w * 0.55, 0.3, 2.7, 0.14, 0.19, 'metal', 0x8b9091);
      for (let j = 0; j < 4; j++) {
        const y = 0.55 + j * 0.55 + (i % 2) * 0.22;
        pano('frente', x + 0.01, x + w - 0.01, y, Math.min(y + 0.26, 2.68), 0.16, 'metal', 0x7e8485);
      }
    }
    caja(a, a + 0.05, 0.25, 2.75, 0.1, PF, 'metal', MARCO);
    caja(b - 0.05, b, 0.25, 2.75, 0.1, PF, 'metal', MARCO);
    caja(a, b, 2.68, 2.75, 0.1, PF, 'metal', MARCO);
    caja(a, b, 0.25, 0.32, 0.1, PF, 'metal', MARCO);
  });

  // ---------- graffiti ----------
  const elipse = (cx, cy, rx, ry, z, col) => {
    const n = 6;
    for (let i = 0; i < n; i++) {
      const t0 = -Math.PI / 2 + 0.12 + (Math.PI - 0.24) * i / n;
      const t1 = -Math.PI / 2 + 0.12 + (Math.PI - 0.24) * (i + 1) / n;
      const y0 = cy + ry * Math.sin(t0), y1 = cy + ry * Math.sin(t1);
      const w0 = rx * Math.cos(t0), w1 = rx * Math.cos(t1);
      cuad([cx - w0, y0, z], [cx + w0, y0, z], [cx + w1, y1, z], [cx - w1, y1, z], 'liso', col);
    }
  };
  const trazo = (pts, g, col, z) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * g / 2, ny = dx / l * g / 2;
      cuad([a[0] - nx, a[1] - ny, z], [b[0] - nx, b[1] - ny, z],
        [b[0] + nx, b[1] + ny, z], [a[0] + nx, a[1] + ny, z], 'liso', col);
    }
  };
  // round letters, left bay
  [[2.78, 1.28, 0.3, 0.45], [3.32, 1.2, 0.33, 0.5], [4.0, 1.22, 0.47, 0.56], [3.35, 1.95, 0.22, 0.22]].forEach((e, i) => {
    elipse(e[0], e[1], e[2], e[3], 0.188 - i * 0.004, NEGRO);
    elipse(e[0] - 0.02, e[1] + 0.02, e[2] - 0.06, e[3] - 0.06, 0.186 - i * 0.004, PLATA);
  });
  elipse(2.78, 1.3, 0.09, 0.18, 0.166, NEGRO);
  elipse(3.95, 1.3, 0.13, 0.18, 0.166, NEGRO);
  // white tag, far left
  trazo([[0.75, 1.0], [0.7, 1.7], [1.0, 1.75]], 0.05, 0xd9cfc8, 0.18);
  trazo([[0.72, 1.35], [0.95, 1.4]], 0.05, 0xd9cfc8, 0.18);
  trazo([[1.1, 1.0], [1.15, 1.65], [1.3, 1.3], [1.45, 1.7], [1.5, 1.0]], 0.05, 0xd9cfc8, 0.18);
  trazo([[1.7, 1.0], [1.7, 1.7]], 0.05, 0xd9cfc8, 0.18);
  trazo([[2.0, 1.7], [1.72, 1.35], [2.05, 1.0]], 0.05, 0xd9cfc8, 0.18);
  // small dark red tag
  trazo([[5.75, 1.98], [5.55, 1.9], [5.72, 1.8], [5.52, 1.72]], 0.035, 0x7a1626, 0.18);
  trazo([[5.8, 1.75], [5.9, 1.98], [5.98, 1.75], [6.08, 1.95], [6.18, 1.78], [6.3, 2.0], [6.36, 1.78], [6.5, 1.95], [6.58, 1.78], [6.8, 1.88]], 0.035, 0x7a1626, 0.18);
  trazo([[5.7, 1.66], [6.3, 1.7], [6.6, 1.64]], 0.03, 0x7a1626, 0.18);
  // big silver piece
  [[7.6, 1.75, 0.5, 0.42], [7.8, 1.2, 0.42, 0.42], [8.4, 1.5, 0.42, 0.68], [9.0, 1.3, 0.42, 0.68],
    [9.5, 1.55, 0.42, 0.62], [9.55, 1.0, 0.45, 0.4], [10.05, 1.75, 0.42, 0.42], [10.6, 1.05, 0.27, 0.27]].forEach((e, i) => {
    elipse(e[0], e[1], e[2], e[3], 0.19 - i * 0.003, NEGRO);
    elipse(e[0], e[1], e[2] - 0.055, e[3] - 0.055, 0.1885 - i * 0.003, PLATA);
  });
  trazo([[7.0, 1.6], [7.3, 1.95], [7.2, 2.25], [8.4, 2.2], [9.6, 2.28], [10.4, 2.18], [10.55, 1.6], [10.95, 1.3], [10.9, 0.8], [10.5, 0.68], [10.1, 0.85], [9.8, 0.55], [8.8, 0.6], [7.6, 0.7], [7.55, 0.95], [7.0, 1.6]], 0.045, NEGRO, 0.16);
  trazo([[8.4, 1.75], [8.38, 1.25]], 0.05, NEGRO, 0.16);
  trazo([[9.0, 1.3], [8.98, 0.9]], 0.05, NEGRO, 0.16);
  trazo([[10.62, 1.6], [10.72, 1.78], [10.8, 1.6], [10.92, 1.76]], 0.03, NEGRO, 0.16);
  // outline letters, third bay
  const LIN = 0x3a2220;
  trazo([[12.1, 0.95], [12.35, 2.05], [12.75, 2.1], [12.85, 1.0], [12.6, 0.95], [12.55, 1.25], [12.4, 1.25], [12.35, 0.9], [12.1, 0.95]], 0.045, LIN, 0.17);
  trazo([[12.5, 1.55], [12.6, 1.8], [12.65, 1.55], [12.5, 1.55]], 0.04, LIN, 0.17);
  trazo([[13.4, 2.1], [12.95, 2.05], [12.9, 1.5], [13.2, 1.4], [12.9, 1.2], [13.0, 0.8], [13.45, 0.95], [13.45, 1.55], [13.2, 1.7], [13.4, 1.8], [13.4, 2.1]], 0.045, LIN, 0.17);
  trazo([[13.6, 0.9], [13.6, 2.15], [13.82, 2.15], [13.85, 1.7], [14.1, 2.15], [14.3, 2.0], [14.05, 1.5], [14.35, 0.95], [14.1, 0.8], [13.85, 1.2], [13.8, 0.85], [13.6, 0.9]], 0.045, LIN, 0.17);
  trazo([[14.4, 0.8], [14.5, 2.1], [14.95, 2.15], [15.1, 0.85], [14.85, 0.8], [14.8, 1.2], [14.65, 1.2], [14.6, 0.75], [14.4, 0.8]], 0.045, LIN, 0.17);
  trazo([[11.95, 0.85], [12.7, 0.75], [13.6, 0.62], [14.5, 0.6], [15.1, 0.7]], 0.035, LIN, 0.17);

  // ---------- "ara" logo ----------
  caja(16.7, 17.75, 3.92, 4.42, -0.17, -0.1, 'liso', 0xf4f1ee);
  caja(16.72, 17.95, 3.8, 3.94, -0.17, -0.1, 'liso', 0xf4f1ee);
  aviso('frente', 16.74, 17.6, 3.94, 4.4, -0.18, 'ara', { fondo: 0xf4f1ee, tinta: 0xc81f35 });
  aviso('frente', 16.74, 17.93, 3.81, 3.93, -0.18, 'Alegría al mejor precio', { fondo: 0xf4f1ee, tinta: 0xc81f35 });
  const L = -0.15;
  cuad([17.55, 4.2, L], [17.95, 3.84, L], [18.2, 3.84, L], [17.85, 4.55, L], 'liso', 0xf4f1ee);
  cuad([17.7, 4.2, L], [17.95, 4.05, L], [18.2, 4.55, L], [18.17, 4.82, L], 'liso', 0xf4f1ee);
  cuad([17.7, 4.2, L], [18.17, 4.82, L], [17.95, 4.8, L], [17.72, 4.5, L], 'liso', 0xf4f1ee);
  caja(17.7, 18.0, 3.95, 4.5, -0.15, -0.1, 'liso', 0xf4f1ee);
  elipse(17.62, 4.52, 0.17, 0.15, -0.16, 0xf4f1ee);
  elipse(17.62, 4.52, 0.1, 0.09, -0.165, 0xd8d5d2);
  rombo(17.5, 4.49, 0.06, 0.04, 0xe8a21f, -0.17);
  cuad([17.75, 4.25, -0.18], [17.92, 4.15, -0.18], [18.15, 4.55, -0.18], [18.13, 4.77, -0.18], 'liso', 0xe8842a);
  cuad([17.75, 4.27, -0.182], [17.86, 4.3, -0.182], [18.12, 4.77, -0.182], [17.95, 4.7, -0.182], 'liso', 0xd9392b);
  cuad([17.74, 4.25, -0.184], [17.95, 4.15, -0.184], [18.14, 3.88, -0.184], [18.0, 3.9, -0.184], 'liso', 0x5fa53a);
  cuad([17.68, 4.3, -0.186], [17.84, 4.22, -0.186], [18.0, 3.92, -0.186], [17.86, 4.0, -0.186], 'liso', 0x6b3f86);

  // floodlights and corner street plate
  [3.4, 7.4, 11.6, 16.0, 19.7].forEach(x => {
    caja(x - 0.03, x + 0.03, 4.22, 4.28, -0.2, -0.1, 'metal', 0x2a2a2a);
    caja(x - 0.1, x + 0.1, 4.24, 4.4, -0.27, -0.17, 'metal', 0x2a2a2a);
    pano('frente', x - 0.07, x + 0.07, 4.26, 4.37, -0.275, 'liso', 0xd6d6d0);
  });
  caja(19.25, 19.35, 4.24, 4.34, -0.2, -0.1, 'metal', 0x5a2a20);
  aviso('frente', 22.95, 23.55, 3.74, 3.95, -0.115, 'Carrera', { fondo: 0x1f5a43, tinta: 0xffffff });

  // ---------- right side ----------
  caja(23.45, 23.58, 0, 0.25, 0.4, 6.9, 'concreto', ZOC);
  pano('der', 0.6, 2.4, 0.25, 3.7, 23.53, 'liso', PANEL);
  caja(23.45, 23.57, 0.25, 3.7, 1.47, 1.53, 'metal', MARCO);
  caja(23.45, 23.57, 2.7, 2.76, 0.6, 2.4, 'metal', MARCO);
  caja(23.4, 23.6, 0, 3.7, 2.4, 2.8, 'liso', GRIS);
  caja(23.4, 23.6, 0, 3.7, 6.5, 6.9, 'liso', GRIS);
  ventana('der', 3.5, 4.7, 2.7, 3.3, 23.5, { vidrio: 0x46525c, marco: MARCO, nx: 2, ny: 1 });
  pano('der', 9, 9.95, 0, 2.2, 23.52, 'metal', 0x6d7482);
  ventana('der', 11, 12.2, 1.4, 2.5, 23.5, { vidrio: 0x46525c, marco: 0x6a5040, nx: 2, ny: 1 });

  // ---------- rear house with tiled roof ----------
  const XM = 20.05;
  caja(17, 23.1, 4.6, 5.5, 7, 12, 'liso', 0xcf6238);
  [7, 12].forEach(z => cuad([XM, 5.5, z], [23.1, 5.5, z], [XM, 6.6, z], [17, 5.5, z], 'liso', 0xcf6238));
  const z0 = 6.75, z1 = 12.2, ye = 5.45, yc = 6.65;
  [16.6, 23.5].forEach(xe => {
    cuad([xe, ye, z0], [xe, ye, z1], [XM, yc, z1], [XM, yc, z0], 'liso', TEJA);
    cuad([xe, ye - 0.12, z0], [xe, ye - 0.12, z1], [XM, yc - 0.12, z1], [XM, yc - 0.12, z0], 'liso', TEJA2);
    [z0, z1].forEach(z => cuad([xe, ye - 0.12, z], [XM, yc - 0.12, z], [XM, yc, z], [xe, ye, z], 'liso', TEJA2));
    cuad([xe, ye - 0.12, z0], [xe, ye - 0.12, z1], [xe, ye, z1], [xe, ye, z0], 'liso', TEJA2);
    for (let z = z0 + 0.1; z < z1 - 0.1; z += 0.27)
      cuad([xe, ye + 0.02, z], [xe, ye + 0.02, z + 0.1], [XM, yc + 0.02, z + 0.1], [XM, yc + 0.02, z], 'liso', 0x935a44);
  });
  caja(XM - 0.1, XM + 0.1, yc - 0.05, yc + 0.07, z0, z1, 'liso', TEJA2);
  // lower rear wing
  caja(17, 23.1, 4.6, 4.8, 12, 15.3, 'liso', 0xc9a184);
  [17, 23.1].forEach(x => cuad([x, 4.75, 12], [x, 4.75, 15.3], [x, 4.8, 15.3], [x, 5.36, 12], 'liso', 0xc9a184));
  inclinado(16.7, 23.5, 4.78, 15.48, 5.38, 12, 'liso', TEJA);
  cuad([16.7, 4.68, 15.48], [23.5, 4.68, 15.48], [23.5, 4.78, 15.48], [16.7, 4.78, 15.48], 'liso', TEJA2);
  [16.7, 23.5].forEach(x => cuad([x, 4.68, 15.48], [x, 5.28, 12], [x, 5.38, 12], [x, 4.78, 15.48], 'liso', TEJA2));
  for (let x = 16.8; x < 23.4; x += 0.3)
    cuad([x, 4.8, 15.48], [x + 0.1, 4.8, 15.48], [x + 0.1, 5.4, 12], [x, 5.4, 12], 'liso', 0x935a44);

  // chimney with open top and tiled cap
  caja(19.1, 19.8, 4.6, 6.85, 6.55, 7.15, 'liso', 0xcf6238);
  [19.1, 19.65].forEach(x => caja(x, x + 0.15, 6.85, 7.2, 6.55, 7.15, 'liso', 0xcf6238));
  caja(18.95, 19.95, 7.2, 7.3, 6.4, 7.3, 'liso', TEJA2);
  caja(19.1, 19.8, 7.3, 7.4, 6.53, 7.17, 'liso', TEJA);
  caja(19.27, 19.63, 7.4, 7.5, 6.68, 7.02, 'liso', TEJA2);

  // ---------- back ----------
  [2, 6, 10, 14].forEach(x =>
    ventana('fondo', x, x + 1.6, 2.4, 3.2, 15.4, { vidrio: 0x46525c, marco: MARCO, nx: 2, ny: 1 }));
  pano('fondo', 18.5, 20.3, 0, 2.4, 15.42, 'metal', 0x6d7482);
  ventana('fondo', 21, 22.4, 1.3, 2.5, 15.4, { vidrio: 0x46525c, marco: 0x6a5040, nx: 2, ny: 1 });
}
