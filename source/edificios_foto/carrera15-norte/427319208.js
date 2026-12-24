export const medidas = { ancho: 33.1, fondo: 25.9, alto: 14.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9e8, REPISA = 0x776b5d, MARCO = 0x3b332d, PIEDRA = 0xa38a6c;
  const OSCURO = 0x34363a, CORTINA = 0x766f66, PERSIANA = 0x8a7c68;
  const CUBIERTA = 0x8d8a84, ACERO = 0x8b8d8c, CRISTAL = 0xa9b4b5, SOMBRA = 0x4a4038;

  // box attached to a wall plane, projecting d metres outwards
  function losa(cara, a0, a1, y0, y1, p, d, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p + 0.02, y0, y1, a0, a1, mat, col);
    else caja(p - 0.02, p + d, y0, y1, a0, a1, mat, col);
  }
  // ribbon window: panes at the given fractions, with sill and lintel
  function banda(cara, a0, a1, sill, h, p, cortes, colores){
    const L = a1 - a0;
    for (let i = 0; i < cortes.length - 1; i++){
      ventana(cara, a0 + L * cortes[i], a0 + L * cortes[i + 1], sill, sill + h, p,
        { vidrio: colores[i % colores.length], marco: MARCO, grosor: 0.06, saliente: 0.05 });
    }
    losa(cara, a0, a1, sill - 0.13, sill, p, 0.12, 'liso', REPISA);
    losa(cara, a0, a1, sill + h, sill + h + 0.06, p, 0.07, 'liso', REPISA);
  }

  // ---------- MASSING ----------
  // plinth
  caja(0, 14.4, 0, 0.7, 1.6, 16.4, 'concreto', PIEDRA);
  caja(14.4, 15.5, 0, 0.7, 1.6, 14.4, 'concreto', PIEDRA);
  caja(15.5, 32.2, 0, 0.7, 0, 14.4, 'concreto', PIEDRA);
  caja(17, 32.95, 0, 0.55, 14.4, 25.7, 'concreto', PIEDRA);
  // entrance steps
  caja(15.6, 24.4, 0, 0.47, -0.4, 0, 'concreto', 0x91867a);
  caja(15.6, 24.4, 0, 0.23, -0.8, -0.4, 'concreto', 0x91867a);

  // recessed ground floors
  caja(0, 14.4, 0.7, 3.4, 2.7, 16.4, 'liso', PIEDRA);
  caja(14.4, 15.5, 0.7, 3.4, 2.7, 14.4, 'liso', PIEDRA);
  caja(15.5, 24.5, 0.7, 3.4, 4.2, 14.4, 'liso', SOMBRA);
  caja(24.5, 31.4, 0.7, 3.4, 1.2, 14.4, 'liso', PIEDRA);
  caja(17, 32.2, 0.55, 3.0, 14.4, 25.7, 'liso', PIEDRA);

  // upper volumes
  caja(0, 14.4, 3.4, 13.4, 1.6, 16.4, 'liso', BLANCO);
  caja(14.4, 15.5, 3.4, 13.4, 1.6, 14.4, 'liso', BLANCO);
  caja(15.5, 31.4, 3.4, 13.0, 0, 1.4, 'liso', BLANCO);
  caja(15.5, 32.2, 3.4, 13.0, 1.4, 14.4, 'liso', BLANCO);
  caja(17, 32.95, 3.0, 12.1, 14.4, 25.7, 'liso', BLANCO);

  // ---------- LEFT WING ----------
  const cIzq = [0, 0.205, 0.27, 0.49, 0.565, 0.78, 1];
  const sIzq = [4.6, 6.95, 9.3, 11.6];
  const colIzq = [
    [OSCURO, OSCURO, 0x2c2f33, OSCURO, 0x3c4143, 0x3a3f3c],
    [CORTINA, OSCURO, CORTINA, OSCURO, CORTINA, CORTINA],
    [0x4a4846, OSCURO, 0x4a4846, OSCURO, 0x454444, OSCURO],
    [0x413d3b, OSCURO, 0x413d3b, OSCURO, 0x4c4947, OSCURO]
  ];
  for (let i = 0; i < 4; i++) banda('frente', 0.75, 15.35, sIzq[i], 1.3, 1.6, cIzq, colIzq[i]);
  // paper sign in a top floor window
  aviso('frente', 9.6, 11.3, 12.0, 12.65, 1.5, 'VENDO', { fondo: 0xb9b3a6, tinta: 0x4a4540 });

  // parapets, coping and roof
  caja(0, 15.5, 13.4, 13.72, 1.6, 1.85, 'liso', BLANCO);
  caja(0, 0.25, 13.4, 13.72, 1.85, 16.4, 'liso', BLANCO);
  caja(0.25, 14.4, 13.4, 13.72, 16.15, 16.4, 'liso', BLANCO);
  caja(0, 15.5, 13.72, 13.8, 1.52, 1.9, 'liso', REPISA);
  caja(0, 0.3, 13.72, 13.8, 1.9, 16.4, 'liso', REPISA);
  caja(0.3, 14.4, 13.72, 13.8, 16.1, 16.42, 'liso', REPISA);
  techo(0.25, 14.4, 1.85, 16.15, 13.42, 'concreto', CUBIERTA);
  caja(14.5, 15.5, 13.4, 14.2, 2.1, 6, 'liso', BLANCO);
  caja(5.5, 8.5, 13.4, 14.7, 9, 12.5, 'liso', 0xd5d4d0);

  // ---------- RIGHT WING, FRONT ----------
  const cDer = [0, 0.1, 0.2, 0.3, 0.32, 0.47, 0.55, 0.70, 0.735, 0.77, 0.92, 1];
  const sDer = [4.9, 7.6, 10.35];
  const colDer = [
    [CORTINA, 0x5f5850, CORTINA, OSCURO, 0x6b655d, OSCURO, CORTINA, OSCURO, OSCURO, 0x8b867e, CORTINA],
    [0x625b54, CORTINA, CORTINA, OSCURO, CORTINA, 0x504b46, CORTINA, OSCURO, OSCURO, 0x77716a, CORTINA],
    [PERSIANA, PERSIANA, CORTINA, OSCURO, 0x857e76, 0x57514c, 0x8e8478, OSCURO, OSCURO, 0x4d4e4e, OSCURO]
  ];
  for (let i = 0; i < 3; i++){
    const s = sDer[i];
    banda('frente', 15.5, 31.4, s, 1.45, 0, cDer, colDer[i]);
    // windows wrap around both corners
    banda('izq', 0, 1.5, s, 1.45, 15.5, [0, 0.5, 1], [i === 2 ? PERSIANA : 0x5a524b]);
    banda('der', 0, 1.3, s, 1.45, 31.4, [0, 1], [0x5d5953]);
    // small windows at the far end of the blank side wall
    banda('der', 11.2, 13.7, s, 1.45, 32.2, [0, 0.3, 1], [OSCURO, 0x7d7a76]);
  }
  // downpipe in the corner step
  caja(31.42, 31.52, 3.4, 13.0, 1.28, 1.4, 'metal', 0xd2d2d0);
  // coping
  caja(15.4, 31.5, 13.0, 13.08, -0.1, 0.4, 'liso', REPISA);
  caja(31.1, 31.5, 13.0, 13.08, 0.4, 1.4, 'liso', REPISA);
  caja(31.4, 32.3, 13.0, 13.08, 1.3, 1.7, 'liso', REPISA);
  caja(31.9, 32.3, 13.0, 13.08, 1.7, 14.4, 'liso', REPISA);
  techo(15.5, 31.9, 0.4, 14.4, 13.02, 'concreto', CUBIERTA);

  // set-back penthouse
  caja(15.8, 29.4, 13.0, 14.9, 3, 14.2, 'liso', 0xdededb);
  techo(15.8, 29.4, 3, 14.2, 14.92, 'concreto', CUBIERTA);
  rejilla(16, 29.2, 13.15, 14.35, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3, { vidrio: OSCURO, marco: MARCO });
  }, { margenX: 0.3, margenY: 0 });

  // glazed terrace: front, in two stepped sections
  function coronaFrente(x0, x1, n, yt){
    pano('frente', x0, x1, 13.08, yt, 0.2, 'vidrio', CRISTAL);
    caja(x0, x1, yt - 0.04, yt + 0.05, 0.12, 0.22, 'metal', ACERO);
    inclinado(x0 - 0.08, x1 + 0.08, yt + 0.04, -0.2, 14.84, 3.02, 'vidrio', 0x9aa3a3);
    caja(x0 - 0.08, x1 + 0.08, yt, yt + 0.06, -0.22, 0.2, 'metal', 0x77736b);
    for (let i = 0; i <= n; i++){
      const x = x0 + (x1 - x0) * i / n;
      const a = Math.max(x0, x - 0.03), b = Math.min(x1, x + 0.03);
      caja(a, b, 13.05, yt, 0.14, 0.22, 'metal', 0xc6c8c6);
      inclinado(a, b, yt + 0.07, -0.2, 14.87, 3.02, 'metal', ACERO);
    }
  }
  coronaFrente(15.6, 25.2, 9, 14.28);
  coronaFrente(25.2, 31.3, 6, 14.5);
  pano('izq', 0.2, 3, 13.08, 14.3, 15.6, 'vidrio', CRISTAL);
  pano('der', 0.2, 1.5, 13.08, 14.5, 31.3, 'vidrio', CRISTAL);
  pano('frente', 31.3, 32.1, 13.08, 14.4, 1.5, 'vidrio', CRISTAL);

  // glazed terrace: right side (generic for both side volumes)
  function coronaLado(xp, xi, z0, z1, n, yb, yt, yi){
    pano('der', z0, z1, yb, yt, xp, 'vidrio', CRISTAL);
    caja(xp - 0.02, xp + 0.2, yt, yt + 0.06, z0, z1, 'metal', 0x77736b);
    const e = xp + 0.2;
    cuad([e, yt + 0.04, z0], [e, yt + 0.04, z1], [xi, yi, z1], [xi, yi, z0], 'vidrio', 0x9aa3a3);
    for (let i = 0; i <= n; i++){
      const z = z0 + (z1 - z0) * i / n;
      const a = Math.max(z0, z - 0.03), b = Math.min(z1, z + 0.03);
      caja(xp - 0.02, xp + 0.06, yb - 0.03, yt, a, b, 'metal', 0xc6c8c6);
      cuad([e, yt + 0.07, a], [e, yt + 0.07, b], [xi, yi + 0.03, b], [xi, yi + 0.03, a], 'metal', ACERO);
    }
  }
  coronaLado(32.1, 29.38, 1.5, 14.2, 12, 13.08, 14.4, 14.84);
  pano('fondo', 29.4, 32.1, 13.08, 14.4, 14.2, 'vidrio', CRISTAL);

  // ---------- REAR SIDE VOLUME ----------
  const sTras = [4.2, 6.9, 9.6];
  const cTras = [0, 0.14, 0.2, 0.36, 0.42, 0.58, 0.64, 0.82, 1];
  for (let i = 0; i < 3; i++){
    banda('der', 14.45, 24.6, sTras[i], 1.4, 32.95, cTras, [OSCURO, 0x4b4845, CORTINA, OSCURO, 0x8b8882, OSCURO, CORTINA, 0x55524e]);
    ventana('frente', 32.25, 32.95, sTras[i], sTras[i] + 1.4, 14.4, { vidrio: OSCURO, marco: MARCO });
  }
  caja(32.55, 33.05, 12.1, 12.18, 14.4, 25.7, 'liso', REPISA);
  techo(17, 32.55, 14.4, 25.7, 12.12, 'concreto', CUBIERTA);
  caja(17.3, 30.2, 12.1, 13.75, 14.4, 25.3, 'liso', 0xdededb);
  techo(17.3, 30.2, 14.4, 25.3, 13.77, 'concreto', CUBIERTA);
  coronaLado(32.8, 30.18, 14.45, 25.4, 10, 12.18, 13.35, 13.7);
  pano('frente', 32.2, 32.8, 12.18, 13.35, 14.45, 'vidrio', CRISTAL);
  pano('fondo', 30.2, 32.8, 12.12, 13.35, 25.4, 'vidrio', CRISTAL);

  // ---------- GROUND FLOOR, LEFT SHOPS ----------
  // Farmacenter
  aviso('frente', 0.4, 7.5, 2.9, 3.38, 2.6, 'farmacenter', { fondo: 0x1455a4, tinta: 0xffffff });
  ventana('frente', 0.4, 3.1, 0.75, 2.88, 2.7, { vidrio: 0x4d6470, marco: 0x55585a, nx: 2 });
  ventana('frente', 3.1, 5.0, 0.72, 2.88, 2.7, { vidrio: 0x25292c, marco: 0x55585a, nx: 2 });
  ventana('frente', 5.0, 7.5, 0.75, 2.88, 2.7, { vidrio: 0x4d6470, marco: 0x55585a, nx: 2 });
  // Prontas
  aviso('frente', 8.2, 14.9, 3.05, 3.38, 2.62, 'PRONTAS', { fondo: 0x6a5a48, tinta: 0xe4dccb });
  ventana('frente', 8.2, 10.0, 0.72, 3.02, 2.7, { vidrio: 0x59645f, marco: 0x8b8d8c, nx: 2 });
  ventana('frente', 10.0, 14.9, 0.75, 3.02, 2.7, { vidrio: 0xb4beb6, marco: 0xa5a7a5 });
  aviso('frente', 10.2, 12.4, 2.0, 2.75, 2.61, 'PRONTAS', { fondo: 0xd5dcd4, tinta: 0x3b3b3b });
  // stone piers
  const pilares = [0, 7.6, 15.0];
  for (let i = 0; i < pilares.length; i++)
    caja(pilares[i], pilares[i] + 0.4, 0.7, 3.4, 2.35, 2.72, 'concreto', PIEDRA);

  // ---------- ENTRANCE PORTICO ----------
  const cols = [15.7, 19.7, 24.05];
  for (let i = 0; i < cols.length; i++)
    caja(cols[i], cols[i] + 0.45, 0.7, 3.4, 0.9, 1.4, 'concreto', 0x9a8062);
  caja(15.5, 24.5, 3.15, 3.4, 4.0, 4.2, 'liso', 0x5d4d3d);
  const puertas = [[15.7, 17.6], [17.9, 19.4], [19.7, 21.2], [21.5, 24.3]];
  for (let i = 0; i < puertas.length; i++){
    ventana('frente', puertas[i][0], puertas[i][1], 0.72, 3.1, 4.2,
      { vidrio: 0x23262a, marco: 0x6b5540, nx: i === 3 ? 3 : 2 });
    if (i < 3) caja(puertas[i][1], puertas[i + 1][0], 0.7, 3.15, 4.0, 4.2, 'concreto', 0x8e7558);
  }
  ventana('izq', 1.6, 4.0, 0.75, 3.1, 24.5, { vidrio: 0x2d3136, marco: MARCO, nx: 2 });

  // ---------- WHIRLPOOL STORE ----------
  ventana('frente', 25.0, 30.8, 0.75, 3.3, 1.2, { vidrio: 0x24282c, marco: 0x4a4540, nx: 3 });
  aviso('frente', 25.5, 27.2, 2.85, 3.15, 1.11, 'Whirlpool', { fondo: 0x24282c, tinta: 0xe8e8e8 });
  aviso('frente', 26.0, 28.3, 1.75, 2.65, 1.11, 'HOY', { fondo: 0x1f3037, tinta: 0x9fdcf2 });
  aviso('frente', 26.0, 28.3, 1.3, 1.65, 1.11, 'LA MISION ES AHORRAR AGUA', { fondo: 0x24282c, tinta: 0xe9cf5a });
  // side windows of the store
  ventana('der', 2.0, 5.0, 0.75, 3.2, 31.4, { vidrio: 0x3a4043, marco: 0x4a4540, nx: 2 });
  aviso('der', 2.2, 3.7, 1.95, 2.4, 31.49, 'XPERT ECO', { fondo: 0x1d1f21, tinta: 0xffffff });
  ventana('der', 5.6, 10.4, 0.75, 3.2, 31.4, { vidrio: 0x2f3133, marco: 0x4a4540, nx: 2 });
  aviso('der', 5.8, 8.4, 2.05, 3.0, 31.49, 'EVOLUCIONA TU AHORRO', { fondo: 0x2b2c2e, tinta: 0xf0912a });
  // roller shutter
  pano('der', 11.0, 13.8, 0.72, 3.1, 31.43, 'metal', 0x55575a);
  for (let i = 0; i < 7; i++)
    losa('der', 11.0, 13.8, 0.95 + i * 0.32, 0.98 + i * 0.32, 31.42, 0.04, 'metal', 0x3f4144);
  // corner sign and street plates
  aviso('der', 0.05, 1.27, 3.5, 3.95, 31.47, 'Whirlpool', { fondo: 0xf2f2f0, tinta: 0x222222 });
  pano('frente', 29.9, 30.65, 4.0, 4.3, -0.02, 'liso', 0x2f6b52);
  pano('der', 3.6, 4.2, 3.95, 4.25, 32.22, 'liso', 0x2f6b52);

  // rear side volume ground floor
  rejilla(14.8, 25.3, 0.7, 2.85, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('der', a0, a1, y0, y1, 32.2, { vidrio: i % 2 ? 0x3a4043 : OSCURO, marco: MARCO, nx: 2 });
  }, { margenX: 0.25, margenY: 0 });

  // ---------- BACK FACADES (inferred) ----------
  for (let f = 0; f < 4; f++){
    rejilla(0.8, 13.8, sIzq[f], sIzq[f] + 1.3, 4, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, 16.4, { vidrio: (i + f) % 3 ? OSCURO : CORTINA, marco: MARCO, nx: 2 });
      losa('fondo', a0, a1, y0 - 0.1, y0, 16.4, 0.08, 'liso', REPISA);
    }, { margenX: 0.45, margenY: 0 });
  }
  for (let f = 0; f < 3; f++){
    rejilla(17.6, 32.4, sTras[f], sTras[f] + 1.4, 5, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, 25.7, { vidrio: (i + f) % 3 ? OSCURO : CORTINA, marco: MARCO, nx: 2 });
      losa('fondo', a0, a1, y0 - 0.1, y0, 25.7, 0.08, 'liso', REPISA);
    }, { margenX: 0.4, margenY: 0 });
    rejilla(17, 25.3, sTras[f], sTras[f] + 1.4, 3, 1, (a0, a1, y0, y1, i) => {
      ventana('izq', a0, a1, y0, y1, 17, { vidrio: (i + f) % 2 ? OSCURO : CORTINA, marco: MARCO, nx: 2 });
      losa('izq', a0, a1, y0 - 0.1, y0, 17, 0.08, 'liso', REPISA);
    }, { margenX: 0.45, margenY: 0 });
  }
  ventana('fondo', 3, 6, 1.5, 2.8, 16.4, { vidrio: OSCURO, marco: MARCO, nx: 3 });
  pano('fondo', 9, 10.2, 0.72, 2.9, 16.43, 'metal', 0x5b5e60);
  ventana('fondo', 19, 23, 1.4, 2.7, 25.7, { vidrio: OSCURO, marco: MARCO, nx: 3 });
  pano('fondo', 26, 29, 0.57, 2.8, 25.73, 'metal', 0x5b5e60);
}
