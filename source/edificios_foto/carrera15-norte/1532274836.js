export const medidas = { ancho: 20, fondo: 35, alto: 5.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1d21, NEGRO2 = 0x25282d, REJA = 0x111214, GRIS = 0x8e8d88;
  const BLANCO = 0xe9e9e6, ORO = 0xb98a3c, MARFIL = 0xa99b78, ESMERIL = 0x8d9ba1;

  // ---------- helpers ----------
  const linea = (pts, w, z, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      cuad([ax + nx, ay + ny, z], [bx + nx, by + ny, z], [bx - nx, by - ny, z], [ax - nx, ay - ny, z], 'liso', color);
    }
  };
  const barrasX = (x0, x1, y0, y1, z, paso, g, color) => {
    const n = Math.max(1, Math.round((x1 - x0) / paso));
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - g) * i / n;
      caja(x, x + g, y0, y1, z, z + g, 'metal', color);
    }
  };
  const barrasZ = (z0, z1, y0, y1, x, paso, g, color) => {
    const n = Math.max(1, Math.round((z1 - z0) / paso));
    for (let i = 0; i <= n; i++) {
      const z = z0 + (z1 - z0 - g) * i / n;
      caja(x, x + g, y0, y1, z, z + g, 'metal', color);
    }
  };
  const soffit = (x0, x1, z0, z1, y, color) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', color);

  // ---------- main volumes ----------
  caja(0.1, 9.5, 0, 3.5, 0.3, 10.4, 'concreto', 0x55565a);
  caja(0.1, 5.8, 0, 3.3, 10.4, 35, 'concreto', 0xb3b0a8);
  caja(14.4, 20, 0, 3.5, 0.6, 10.4, 'concreto', 0x4a4b4f);
  caja(14.4, 20, 0, 3.3, 10.4, 29.4, 'concreto', 0xb3b0a8);
  caja(5.8, 20, 0, 3.9, 29.4, 35, 'concreto', 0xa5a29a);

  // flat front roofs with low side and rear parapets
  techo(0.1, 9.5, 0.3, 10.4, 3.52, 'concreto', 0x777673);
  techo(14.4, 20, 0.6, 10.4, 3.52, 'concreto', 0x777673);
  caja(0.1, 0.28, 3.5, 3.95, 0.3, 10.4, 'concreto', GRIS);
  caja(19.82, 20, 3.5, 3.95, 0.6, 10.4, 'concreto', GRIS);
  caja(9.32, 9.5, 3.5, 3.8, 0.3, 10.4, 'liso', NEGRO2);
  caja(14.4, 14.58, 3.5, 3.8, 0.6, 10.4, 'liso', NEGRO2);
  caja(0.1, 9.5, 3.5, 3.95, 10.22, 10.4, 'concreto', GRIS);
  caja(14.4, 20, 3.5, 3.95, 10.22, 10.4, 'concreto', GRIS);

  // corrugated mono-pitch roofs of the side wings
  const ala = (xAlto, xBajo, z0, z1) => {
    const n = Math.round(z1 - z0);
    for (let i = 0; i < n; i++) {
      const a = z0 + (z1 - z0) * i / n, b = z0 + (z1 - z0) * (i + 1) / n;
      cuad([xAlto, 3.85, a], [xBajo, 3.32, a], [xBajo, 3.32, b], [xAlto, 3.85, b], 'metal',
        i % 6 === 3 ? 0xc3cbc8 : (i % 2 ? 0x8b8f8f : 0x979b9a));
    }
    const xm = (xAlto + xBajo) / 2;
    for (const z of [z0, z1])
      cuad([xAlto, 3.3, z], [xAlto, 3.85, z], [xm, 3.585, z], [xBajo, 3.3, z], 'concreto', GRIS);
    cuad([xAlto, 3.3, z0], [xAlto, 3.85, z0], [xAlto, 3.85, z1], [xAlto, 3.3, z1], 'concreto', GRIS);
  };
  ala(0.1, 5.8, 10.4, 35);
  ala(20, 14.4, 10.4, 29.4);

  // rear building roof
  techo(5.8, 20, 29.4, 35, 3.92, 'concreto', 0x7f7e7a);
  caja(5.8, 20, 3.9, 4.2, 29.4, 29.58, 'concreto', GRIS);
  caja(5.8, 20, 3.9, 4.2, 34.82, 35, 'concreto', GRIS);
  caja(5.8, 5.98, 3.9, 4.2, 29.58, 34.82, 'concreto', GRIS);
  caja(19.82, 20, 3.9, 4.2, 29.58, 34.82, 'concreto', GRIS);

  // small rooftop elements
  caja(2.2, 3.4, 3.5, 3.95, 5, 6.2, 'metal', 0x9da0a0);
  caja(6.6, 7.6, 3.5, 4.0, 6.5, 7.4, 'metal', 0xb0b2b0);
  caja(16.4, 17.5, 3.5, 4.0, 6, 7, 'metal', 0xa4a7a6);

  // ---------- POLLO OLYMPICO ----------
  caja(0.1, 4.95, 2.75, 4.15, -0.15, 0.35, 'liso', 0x2b2016);
  soffit(0.1, 4.95, -0.15, 0.35, 2.74, 0x2b2016);
  for (let i = 0; i < 11; i++) {
    const y = 2.79 + i * 0.122;
    caja(0.12, 4.93, y, y + 0.075, -0.21, -0.15, 'liso', ORO);
  }
  caja(1.45, 3.35, 3.0, 3.86, -0.27, -0.2, 'liso', 0x17182b);
  aviso('frente', 1.78, 2.55, 3.58, 3.83, -0.285, 'POLLO', {fondo: 0x17182b, tinta: 0xf2ead2});
  aviso('frente', 1.48, 2.82, 3.06, 3.56, -0.285, 'Olympico', {fondo: 0x17182b, tinta: 0xffffff});
  // rooster emblem
  const zg = -0.29;
  cuad([2.86, 3.08, zg], [3.26, 3.08, zg], [3.3, 3.42, zg], [3.0, 3.4, zg], 'liso', 0xe0a92e);
  cuad([3.0, 3.4, zg], [3.3, 3.42, zg], [3.2, 3.68, zg], [2.98, 3.68, zg], 'liso', 0xe0a92e);
  cuad([2.84, 3.52, zg], [2.99, 3.46, zg], [2.99, 3.6, zg], [2.92, 3.59, zg], 'liso', 0xf0c44d);
  cuad([2.98, 3.68, zg], [3.2, 3.68, zg], [3.15, 3.8, zg], [3.02, 3.77, zg], 'liso', 0xb5432a);
  cuad([3.06, 3.55, zg - 0.005], [3.12, 3.55, zg - 0.005], [3.12, 3.61, zg - 0.005], [3.06, 3.61, zg - 0.005], 'liso', 0x17182b);

  // ground floor
  caja(0.1, 0.4, 0, 2.75, 0, 0.3, 'ladrillo', 0x7d4434);
  caja(4.85, 5.05, 0, 2.75, 0, 0.3, 'liso', MARFIL);
  caja(0.4, 4.85, 0, 0.08, 0.02, 0.3, 'concreto', 0x77736c);
  rejilla(0.4, 4.85, 2.38, 2.74, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.3, {vidrio: 0x59605d, marco: MARFIL, grosor: 0.05});
  }, {margenX: 0, margenY: 0});
  ventana('frente', 0.4, 1.15, 0.08, 2.38, 0.3, {vidrio: 0x6d716a, marco: MARFIL, ny: 2});
  ventana('frente', 1.15, 1.9, 0.08, 2.38, 0.3, {vidrio: 0x6d716a, marco: MARFIL, ny: 2});
  barrasX(0.45, 1.85, 0.08, 2.38, 0.17, 0.14, 0.025, MARFIL);
  caja(0.4, 1.9, 1.15, 1.2, 0.16, 0.3, 'metal', MARFIL);
  // dark open entrance
  pano('frente', 1.9, 3.35, 0.08, 2.38, 0.29, 'liso', 0x17130f);
  caja(1.88, 1.96, 0, 2.4, 0.12, 0.3, 'metal', MARFIL);
  caja(3.3, 3.38, 0, 2.4, 0.12, 0.3, 'metal', MARFIL);
  // poster panel and door
  ventana('frente', 3.38, 4.1, 0.08, 2.38, 0.3, {vidrio: 0x6b6a5d, marco: MARFIL});
  barrasX(3.45, 4.05, 0.08, 1.2, 0.17, 0.12, 0.025, MARFIL);
  pano('frente', 3.5, 3.98, 1.75, 2.28, 0.21, 'liso', 0xdedbd0);
  pano('frente', 3.5, 3.98, 1.28, 1.7, 0.21, 'liso', 0xc99a3a);
  pano('frente', 3.58, 3.9, 1.35, 1.52, 0.2, 'liso', 0x8a3527);
  ventana('frente', 4.14, 4.85, 0.08, 2.38, 0.3, {vidrio: 0x81888a, marco: MARFIL});
  barrasX(4.22, 4.78, 0.08, 2.38, 0.17, 0.12, 0.025, MARFIL);

  // ---------- black shop ----------
  caja(4.95, 9.5, 2.75, 4.12, -0.12, 0.35, 'liso', NEGRO2);
  soffit(4.95, 9.5, -0.12, 0.35, 2.74, NEGRO);
  caja(4.95, 9.5, 4.12, 4.18, -0.15, 0.37, 'metal', NEGRO);
  // framed blank panel on the fascia
  pano('frente', 6.42, 8.38, 3.03, 3.93, -0.13, 'liso', 0x17191d);
  caja(6.36, 8.44, 3.93, 3.99, -0.18, -0.12, 'liso', 0x2d3036);
  caja(6.36, 8.44, 2.97, 3.03, -0.18, -0.12, 'liso', 0x2d3036);
  caja(6.36, 6.42, 3.03, 3.93, -0.18, -0.12, 'liso', 0x2d3036);
  caja(8.38, 8.44, 3.03, 3.93, -0.18, -0.12, 'liso', 0x2d3036);

  caja(5.05, 5.15, 0, 2.75, 0.05, 0.3, 'metal', REJA);
  caja(9.2, 9.5, 0, 2.75, 0, 0.3, 'liso', NEGRO);
  caja(5.15, 9.2, 0, 0.12, 0.05, 0.3, 'concreto', 0x55534f);
  const vanos = [[5.15, 6.45], [6.45, 7.8], [7.95, 9.2]];
  for (const [a, b] of vanos) {
    ventana('frente', a, b, 2.36, 2.74, 0.3, {vidrio: 0x4d565a, marco: REJA, nx: 2});
    ventana('frente', a, b, 0.12, 2.36, 0.3, {vidrio: ESMERIL, marco: REJA});
  }
  caja(7.78, 7.97, 0, 2.75, 0.08, 0.3, 'metal', REJA);
  barrasX(5.2, 7.75, 0.12, 2.74, 0.14, 0.15, 0.022, REJA);
  barrasX(8.02, 9.15, 0.12, 2.74, 0.14, 0.15, 0.022, REJA);
  for (const y of [0.85, 1.6, 2.33]) caja(5.15, 9.2, y, y + 0.035, 0.13, 0.17, 'metal', REJA);
  caja(8.05, 8.1, 1.0, 1.3, 0.08, 0.14, 'metal', 0xa8a8a4);
  pano('frente', 5.22, 5.68, 0.2, 0.68, 0.12, 'liso', 0xdededb);
  pano('frente', 5.38, 5.56, 1.78, 1.96, 0.12, 'liso', 0xe3c62c);
  pano('frente', 8.93, 9.09, 1.95, 2.11, 0.12, 'liso', 0xe3c62c);

  // side facing the driveway: barred shop windows
  for (let i = 0; i < 6; i++) {
    const a = 0.65 + i * 1.58;
    ventana('der', a, a + 1.5, 0.15, 2.65, 9.5, {vidrio: ESMERIL, marco: REJA, saliente: 0.04});
  }
  barrasZ(0.65, 10.05, 0, 2.75, 9.55, 0.24, 0.025, REJA);
  caja(9.5, 9.58, 2.65, 2.75, 0.6, 10.1, 'metal', REJA);
  pano('der', 0.3, 10.4, 2.75, 3.5, 9.515, 'liso', NEGRO2);
  // vertical AUTOLAVADO lettering
  caja(9.5, 9.56, 0, 2.75, 0.05, 0.5, 'liso', NEGRO);
  const letras = 'AUTOLAVADO';
  for (let i = 0; i < letras.length; i++)
    aviso('der', 0.12, 0.43, 2.4 - i * 0.235, 2.63 - i * 0.235, 9.575, letras[i], {fondo: NEGRO, tinta: 0xf4f4f4});

  // ---------- portal over the driveway and AUTOSALE sign ----------
  caja(9.5, 14.4, 2.85, 4.1, 0, 0.35, 'liso', NEGRO2);
  soffit(9.5, 14.4, 0, 0.35, 2.84, NEGRO);
  caja(9.2, 13.1, 2.85, 5.3, -0.35, 0.1, 'liso', NEGRO);
  soffit(9.2, 13.1, -0.35, 0.1, 2.84, NEGRO);
  for (const x of [9.8, 11.1, 12.4])
    cuad([x, 5.1, 0.1], [x + 0.08, 5.1, 0.1], [x + 0.08, 4.1, 0.33], [x, 4.1, 0.33], 'metal', 0x4b4d50);
  const zs = -0.375, ROJO = 0xc3272d;
  aviso('frente', 10.62, 12.62, 4.55, 4.96, -0.365, 'AUTOSALE', {fondo: NEGRO, tinta: ROJO});
  linea([[9.77, 4.5], [10.08, 5.08], [10.41, 4.5]], 0.12, zs, ROJO);
  linea([[9.93, 4.48], [10.41, 4.48]], 0.1, zs, ROJO);
  linea([[9.96, 4.64], [10.25, 4.64]], 0.07, zs, ROJO);
  linea([[10.02, 4.77], [10.2, 4.77]], 0.06, zs, ROJO);
  // washing arch and drops
  linea([[10.35, 4.02], [10.65, 4.15], [11.0, 4.22], [11.4, 4.22], [11.8, 4.14], [12.12, 4.0]], 0.045, zs, 0xb9c9e6);
  linea([[11.2, 4.22], [11.2, 4.36]], 0.07, zs, BLANCO);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 8; i++) {
    const x = 10.52 + i * 0.2 + r * 0.05, y = 4.02 - r * 0.1;
    linea([[x, y], [x - 0.02, y + 0.065]], 0.035, zs, 0x3f62b5);
  }
  // car silhouette
  linea([[10.25, 3.56], [10.28, 3.7], [10.55, 3.77], [10.85, 3.82], [11.12, 3.94], [11.5, 3.95], [11.8, 3.84], [12.1, 3.8], [12.17, 3.65], [12.12, 3.56]], 0.04, zs, BLANCO);
  linea([[10.85, 3.8], [11.3, 3.79], [11.78, 3.82]], 0.025, zs, BLANCO);
  linea([[10.75, 3.56], [11.62, 3.56]], 0.035, zs, BLANCO);
  for (const cx of [10.53, 11.85])
    linea([[cx - 0.15, 3.54], [cx - 0.1, 3.65], [cx, 3.69], [cx + 0.1, 3.65], [cx + 0.15, 3.54]], 0.032, zs, BLANCO);
  aviso('frente', 9.65, 12.75, 3.09, 3.46, -0.365, 'AUTO LAVADO & SPA', {fondo: NEGRO, tinta: 0xffffff});
  linea([[9.75, 3.04], [12.65, 3.04]], 0.03, zs, BLANCO);
  caja(9.72, 11.3, 2.67, 2.87, -0.3, -0.25, 'liso', BLANCO);
  aviso('frente', 9.74, 11.28, 2.68, 2.86, -0.315, 'Profesionales', {fondo: BLANCO, tinta: 0x33363a});

  // ---------- SERVIENTREGA ----------
  caja(14.0, 20, 2.8, 4.3, -0.18, 0.65, 'liso', NEGRO);
  soffit(14.0, 20, -0.18, 0.65, 2.79, NEGRO);
  for (let i = 0; i < 9; i++) {
    const y = 2.84 + i * 0.163;
    caja(14.0, 20, y, y + 0.11, -0.22, -0.18, 'metal', 0x202226);
  }
  const VERDE = 0x2f8a43;
  caja(14.7, 18.75, 3.1, 4.05, -0.34, -0.21, 'liso', 0xd5ddd5);
  pano('frente', 14.74, 18.71, 3.14, 4.01, -0.35, 'liso', VERDE);
  aviso('frente', 15.6, 18.62, 3.2, 3.95, -0.36, 'servientrega', {fondo: VERDE, tinta: 0xffffff});
  const zl = -0.37;
  linea([[14.9, 3.86], [15.4, 3.86], [15.5, 3.76], [15.5, 3.4], [15.38, 3.28], [15.0, 3.28], [14.9, 3.4], [14.9, 3.86]], 0.04, zl, 0xffffff);
  linea([[15.37, 3.74], [15.1, 3.74], [15.03, 3.67], [15.08, 3.6], [15.32, 3.54], [15.37, 3.47], [15.3, 3.4], [15.03, 3.4]], 0.05, zl, 0xffffff);

  // recessed glazed shopfront
  caja(14.4, 14.55, 0, 2.8, 0, 0.6, 'liso', NEGRO);
  caja(19.8, 20, 0, 2.8, 0, 0.6, 'liso', NEGRO);
  caja(14.55, 19.8, 0, 0.1, 0.02, 0.6, 'concreto', 0x77756f);
  ventana('frente', 14.55, 15.7, 0.1, 2.78, 0.6, {vidrio: 0x46545a, marco: 0x2a2c2f});
  ventana('frente', 15.7, 16.55, 0.1, 2.78, 0.6, {vidrio: 0x50626a, marco: 0x9da3a5, grosor: 0.04});
  ventana('frente', 16.55, 17.35, 0.1, 2.78, 0.6, {vidrio: 0x50626a, marco: 0x9da3a5, grosor: 0.04});
  caja(17.35, 18.3, 0.1, 2.79, 0.5, 0.6, 'liso', 0xd9dbd9);
  ventana('frente', 18.3, 19.8, 0.1, 2.78, 0.6, {vidrio: 0x5b6b70, marco: 0x9da3a5, grosor: 0.04, nx: 2});
  pano('frente', 15.75, 17.3, 1.18, 1.24, 0.52, 'liso', 0xd8c437);
  caja(16.45, 16.49, 0.95, 1.5, 0.48, 0.6, 'metal', 0xc5c8c8);

  // folding black gates, partly open
  const hoja = (a, b) => {
    barrasX(a, b, 0, 2.8, 0.08, 0.115, 0.05, REJA);
    for (const y of [0.12, 1.35, 2.6]) caja(a, b, y, y + 0.06, 0.07, 0.14, 'metal', REJA);
  };
  hoja(14.55, 15.65);
  hoja(18.4, 19.8);

  // driveway side of the right-hand shop
  for (let i = 0; i < 4; i++)
    ventana('izq', 0.8 + i * 1.6, 2.32 + i * 1.6, 0.15, 2.65, 14.4, {vidrio: 0x59686d, marco: REJA, saliente: 0.04});
  barrasZ(0.75, 7.2, 0, 2.75, 14.32, 0.24, 0.03, REJA);
  caja(14.32, 14.4, 2.65, 2.75, 0.7, 7.25, 'metal', REJA);
  pano('izq', 0.65, 10.4, 2.75, 3.5, 14.385, 'liso', NEGRO2);

  // ---------- inner courtyard ----------
  for (let i = 0; i < 5; i++) {
    const z = 11.8 + i * 3.5;
    pano('der', z, z + 2.6, 0, 2.6, 5.98 - 0.165, 'metal', i % 2 ? 0x4a4e52 : 0x3a3d41);
    ventana('izq', z, z + 2.0, 1.0, 2.4, 14.4, {vidrio: 0x55646b, marco: 0x2a2c2f, nx: 2});
  }
  // rear service bays at the end of the driveway
  pano('frente', 5.8, 14.4, 2.75, 3.9, 29.385, 'liso', NEGRO2);
  for (let i = 0; i < 3; i++) {
    const a = 6.1 + i * 2.75;
    pano('frente', a, a + 2.4, 0, 2.65, 29.38, 'liso', 0x15171a);
    caja(a - 0.12, a, 0, 2.75, 29.28, 29.4, 'metal', 0x37393d);
  }
  // rear of the front-left shop
  ventana('fondo', 6.4, 7.6, 1.2, 2.4, 10.4, {vidrio: 0x55646b, marco: 0x2a2c2f, nx: 2});
  pano('fondo', 8.1, 9.0, 0, 2.2, 10.415, 'metal', 0x3a3d41);

  // ---------- back facade ----------
  rejilla(0.8, 19.4, 1.5, 2.6, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 35, {vidrio: 0x5a686e, marco: 0x3a3d40, nx: 2, saliente: 0});
  }, {margenX: 0.7, margenY: 0});
}
