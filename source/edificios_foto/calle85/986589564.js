export const medidas = { ancho: 20.6, fondo: 39.9, alto: 50.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const WALL = 0xaaa499, RIB = 0x858070, TAN = 0x92794f, TAN2 = 0x8d8067;
  const FRAME = 0xd3d5d2, DARK = 0x5e5a50, ROOF = 0x77746d, SOFFIT = 0x98938a;
  const GL = [0x6f8290, 0xa9b4b8, 0x53636e, 0x8799a3, 0xbcc3c3, 0x64757f, 0x95a4aa];
  const Y0 = 3.3, H = 2.75;
  const top16 = Y0 + 16 * H, top15 = Y0 + 15 * H;

  // Box attached to a wall plane, projecting outwards by d
  function saliente(cara, a0, a1, y0, y1, p, d, mat, color){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, mat, color);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + d, mat, color);
    else if (cara === 'izq') caja(p - d, p + 0.02, y0, y1, a0, a1, mat, color);
    else caja(p - 0.02, p + d, y0, y1, a0, a1, mat, color);
  }
  function fuera(cara, p, d){
    return (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  }

  // Volume with its underside, roof and parapet
  function volumen(x0, x1, z0, z1, yt){
    caja(x0, x1, Y0, yt, z0, z1, 'concreto', WALL);
    cuad([x0, Y0, z0], [x1, Y0, z0], [x1, Y0, z1], [x0, Y0, z1], 'liso', SOFFIT);
    techo(x0 + 0.2, x1 - 0.2, z0 + 0.2, z1 - 0.2, yt + 0.03, 'concreto', ROOF);
    const t = yt + 0.6, g = 0.2;
    caja(x0, x1, yt, t, z0, z0 + g, 'concreto', WALL);
    caja(x0, x1, yt, t, z1 - g, z1, 'concreto', WALL);
    caja(x0, x0 + g, yt, t, z0 + g, z1 - g, 'concreto', WALL);
    caja(x1 - g, x1, yt, t, z0 + g, z1 - g, 'concreto', WALL);
  }

  // Continuous vertical strip: tan spandrels, two-pane windows, light mullions
  function columna(cara, a0, a1, p, n, doble, semilla){
    const yt = Y0 + n * H, m = (a0 + a1) / 2;
    const q = fuera(cara, p, 0.025);
    pano(cara, a0, a1, Y0 + 0.05, Y0 + 5 * H, q, 'liso', TAN);
    pano(cara, a0, a1, Y0 + 5 * H, yt, q, 'liso', TAN2);
    for (let i = 0; i < n; i++){
      const y0 = Y0 + i * H + 1.08, y1 = Y0 + (i + 1) * H - 0.06;
      const c = GL[(i * 3 + semilla * 5 + ((i * i) % 4)) % GL.length];
      if (doble){
        const c2 = GL[(i * 5 + semilla * 2 + 1) % GL.length];
        ventana(cara, a0, m, y0, y1, q, {vidrio: c, marco: FRAME, grosor: 0.06, saliente: 0.05});
        ventana(cara, m, a1, y0, y1, q, {vidrio: c2, marco: FRAME, grosor: 0.06, saliente: 0.05});
      } else {
        ventana(cara, a0, a1, y0, y1, q, {vidrio: c, marco: FRAME, grosor: 0.06, saliente: 0.05});
      }
    }
    saliente(cara, m - 0.035, m + 0.035, Y0 + 0.02, yt, p, 0.09, 'metal', FRAME);
    saliente(cara, a0 - 0.05, a0 + 0.02, Y0 + 0.02, yt, p, 0.09, 'metal', FRAME);
    saliente(cara, a1 - 0.02, a1 + 0.05, Y0 + 0.02, yt, p, 0.09, 'metal', FRAME);
  }
  function costilla(cara, a, p, yt, w){
    saliente(cara, a - w / 2, a + w / 2, Y0 - 0.05, yt + 0.85, p, 0.14, 'concreto', RIB);
  }

  // ---------- Massing ----------
  volumen(9.6, 20.45, 0, 17.4, top16);        // front tower
  volumen(0.25, 9.6, 3.4, 17.4, top15);       // set-back left wing
  volumen(6.3, 14.5, 17.4, 25.7, top15);      // connecting core
  volumen(8.9, 20.45, 25.7, 39.6, top16);     // rear tower
  volumen(0.75, 8.9, 25.7, 36.4, top15);      // rear left wing

  // ---------- Main facade ----------
  columna('frente', 12.2, 14.9, 0, 16, true, 1);
  columna('frente', 16.1, 18.9, 0, 16, true, 4);
  costilla('frente', 15.5, 0, top16, 0.32);
  costilla('frente', 9.78, 0, top16, 0.3);

  columna('frente', 5.75, 8.9, 3.4, 15, true, 2);
  costilla('frente', 5.1, 3.4, top15, 0.4);
  costilla('frente', 0.45, 3.4, top15, 0.36);
  for (let i = 0; i < 15; i++){
    const y = Y0 + i * H + 1.5;
    ventana('frente', 3.05, 4.15, y, y + 0.75, 3.4,
      {vidrio: 0x59666c, marco: 0x77705f, grosor: 0.13, saliente: 0.17});
  }

  // ---------- Right side, front tower ----------
  columna('der', 3.9, 6.6, 20.45, 16, false, 3);
  columna('der', 7.3, 10.0, 20.45, 16, false, 5);
  columna('der', 11.1, 13.8, 20.45, 16, false, 6);
  costilla('der', 3.45, 20.45, top16, 0.34);
  costilla('der', 10.55, 20.45, top16, 0.34);
  costilla('der', 14.3, 20.45, top16, 0.34);

  // ---------- Right side, rear tower ----------
  columna('der', 29.2, 31.9, 20.45, 16, false, 2);
  columna('der', 33.4, 36.1, 20.45, 16, false, 4);
  costilla('der', 28.75, 20.45, top16, 0.34);
  costilla('der', 32.65, 20.45, top16, 0.34);
  costilla('der', 36.6, 20.45, top16, 0.34);

  // ---------- Right court ----------
  columna('der', 20.2, 22.9, 14.5, 15, false, 1);

  // ---------- Left side ----------
  columna('izq', 6.2, 8.9, 0.25, 15, false, 3);
  columna('izq', 11.4, 14.1, 0.25, 15, false, 6);
  costilla('izq', 10.15, 0.25, top15, 0.34);
  columna('izq', 29.6, 32.3, 0.75, 15, false, 5);
  costilla('izq', 29.0, 0.75, top15, 0.34);
  costilla('izq', 32.9, 0.75, top15, 0.34);
  for (let i = 0; i < 15; i++){
    const y = Y0 + i * H + 1.4;
    ventana('izq', 20.9, 22.2, y, y + 0.85, 6.3,
      {vidrio: 0x59666c, marco: 0x77705f, grosor: 0.1, saliente: 0.1});
  }

  // ---------- Back ----------
  columna('fondo', 10.7, 13.4, 39.6, 16, false, 2);
  columna('fondo', 15.6, 18.3, 39.6, 16, false, 5);
  costilla('fondo', 14.5, 39.6, top16, 0.34);
  columna('fondo', 3.3, 6.0, 36.4, 15, false, 1);

  // ---------- Open ground floor on columns ----------
  const pilares = [
    [10.1, 0.7], [15.5, 0.7], [19.95, 0.7],
    [0.8, 4.2], [5.1, 4.2],
    [19.95, 6.0], [19.95, 11.4], [19.95, 16.7], [15.5, 16.7],
    [0.8, 10.2], [0.8, 16.7], [5.1, 10.2], [5.1, 16.7],
    [15.5, 26.5], [19.95, 26.5], [19.95, 32.6], [19.95, 38.8],
    [15.5, 38.8], [9.6, 38.8],
    [1.3, 26.5], [1.3, 35.6], [5.1, 26.5], [5.1, 35.6]
  ];
  for (const [x, z] of pilares){
    caja(x - 0.3, x + 0.3, 0, Y0, z - 0.5, z + 0.5, 'concreto', RIB);
  }

  // Edge beam bands under the towers
  caja(9.6, 20.45, Y0 - 0.3, Y0, 0.25, 0.6, 'concreto', SOFFIT);
  caja(0.35, 9.6, Y0 - 0.3, Y0, 3.65, 4.0, 'concreto', SOFFIT);
  caja(20.0, 20.35, Y0 - 0.3, Y0, 0.6, 17.2, 'concreto', SOFFIT);
  caja(20.0, 20.35, Y0 - 0.3, Y0, 25.9, 39.4, 'concreto', SOFFIT);

  // Recessed lobby and service core
  caja(7.2, 14.4, 0, Y0, 6.5, 35.5, 'concreto', 0x9b9588);
  ventana('frente', 7.7, 10.3, 0.3, 2.8, 6.5, {vidrio: 0x46545c, marco: DARK, nx: 3});
  ventana('frente', 11.2, 13.9, 0.05, 2.8, 6.5, {vidrio: 0x46545c, marco: DARK, nx: 2});
  ventana('der', 8.5, 12.5, 0.8, 2.7, 14.4, {vidrio: 0x46545c, marco: DARK, nx: 4});
  ventana('der', 20.0, 23.0, 0.05, 2.7, 14.4, {vidrio: 0x46545c, marco: DARK, nx: 3});
  ventana('der', 28.5, 32.0, 0.8, 2.7, 14.4, {vidrio: 0x46545c, marco: DARK, nx: 3});
  ventana('izq', 10.0, 13.0, 1.2, 2.6, 7.2, {vidrio: 0x46545c, marco: DARK, nx: 3});

  // Side entrance canopy in the right court
  caja(14.35, 20.3, 2.85, 3.1, 19.2, 23.8, 'concreto', DARK);
  cuad([14.4, 2.85, 19.2], [20.3, 2.85, 19.2], [20.3, 2.85, 23.8], [14.4, 2.85, 23.8], 'liso', SOFFIT);
  caja(19.8, 20.05, 0, 2.85, 19.5, 19.75, 'metal', DARK);
  caja(19.8, 20.05, 0, 2.85, 23.25, 23.5, 'metal', DARK);

  // ---------- Rooftop lift and tank room ----------
  caja(8.2, 13.2, top15, 50.1, 18.4, 24.7, 'concreto', 0x9d978b);
  caja(8.1, 13.3, 50.1, 50.3, 18.3, 24.8, 'concreto', RIB);
  ventana('der', 20.4, 22.6, 48.2, 49.2, 13.2, {vidrio: 0x59666c, marco: DARK, nx: 2});
}
