export const medidas = { ancho: 18, fondo: 23.1, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e7ea, GRIS = 0x4b505b, GRIS2 = 0x3b3f48, NEGRO = 0x1f2125;
  const BASE = 0x34373f, MEDIANERA = 0xb4b5b4, MARCO = 0x25272b;
  const Y0 = 4.1, H = 2.75, HB = 1.35, N = 4;
  const YT = Y0 + H * N;      // top of the last row of windows (15.1)
  const YC = 15.8, YP = 16.2; // cornice
  const ZI = 0.9, ZD = 1.2, ZG = 1.5, ZR = 2.1;
  const BX0 = 5.9, BX1 = 12.1;
  const GL = [0x8d959b, 0x7b838a, 0x9aa0a3, 0x737b83];

  // window divided into unequal panes
  function hojas(cara, a, b, y0, y1, p, cortes, vidrio){
    let s = a;
    for (let i = 0; i < cortes.length; i++){
      const e = i === cortes.length - 1 ? b : s + (b - a) * cortes[i];
      ventana(cara, s, e, y0, y1, p, {vidrio: vidrio, marco: MARCO, grosor: 0.055, saliente: 0.05});
      s = e;
    }
  }

  // ---------- MAIN VOLUMES (with side light wells) ----------
  caja(0, 18, 0, 1.6, ZR, 10.2, 'liso', BASE);
  caja(0, 18, 1.6, Y0, ZR, 10.2, 'liso', BLANCO);
  caja(0, 18, Y0, 15.9, ZG, 10.2, 'liso', MEDIANERA);
  caja(0, 3.1, 0, 15.9, 10.2, 10.8, 'liso', MEDIANERA);
  caja(3.1, 13.6, 0, 15.9, 10.2, 13.8, 'liso', MEDIANERA);
  caja(13.6, 18, 0, 15.9, 13.0, 13.8, 'liso', MEDIANERA);
  caja(0, 18, 0, 15.9, 13.8, 23.0, 'liso', MEDIANERA);

  // ---------- GROUND FLOOR ----------
  const alas = [[0, 5.65], [12.35, 18]];
  for (const [a, b] of alas) caja(a, b, 1.6, Y0, ZG, ZR, 'liso', BLANCO);
  caja(0, 5.65, 0, 1.6, 1.3, ZR, 'liso', BASE);
  caja(11.15, 18, 0, 1.6, 1.3, ZR, 'liso', BASE);
  // projecting dark ledge
  caja(0.3, 5.65, 1.42, 1.6, 0.95, 1.32, 'liso', GRIS2);
  caja(11.15, 17.7, 1.42, 1.6, 0.95, 1.32, 'liso', GRIS2);
  caja(0.3, 5.65, 1.6, 1.72, 1.42, 1.52, 'liso', GRIS2);
  caja(12.35, 17.7, 1.6, 1.72, 1.42, 1.52, 'liso', GRIS2);
  // barred basement windows
  const sot = [[1.2, 2.9], [4.3, 5.5], [12.5, 13.7], [15.1, 16.8]];
  for (const [a, b] of sot){
    ventana('frente', a, b, 0.32, 1.32, 1.3, {vidrio: 0x14161a, marco: NEGRO, grosor: 0.05, saliente: 0.05});
    const n = Math.round((b - a) / 0.14);
    for (let i = 1; i < n; i++){
      const x = a + (b - a) * i / n;
      pano('frente', x - 0.012, x + 0.012, 0.35, 1.3, 1.25, 'metal', NEGRO);
    }
    pano('frente', a, b, 0.8, 0.83, 1.245, 'metal', NEGRO);
  }
  // cladding joints on the base
  for (const x of [0.9, 3.4, 14.2, 14.75, 17.2]) pano('frente', x, x + 0.02, 0, 1.42, 1.29, 'liso', 0x24262c);
  // dark gate below the entrance level
  pano('frente', 10.42, 11.13, 0, 1.45, 2.08, 'metal', NEGRO);

  // large ground floor windows
  const VB = 0x5d5342;
  hojas('frente', 12.5, 14.7, 2.35, 4.02, ZG, [0.2, 0.8], VB);
  hojas('frente', 14.86, 17.2, 2.35, 4.02, ZG, [0.17, 0.66, 0.17], VB);
  hojas('frente', 0.8, 3.14, 2.35, 4.02, ZG, [0.17, 0.66, 0.17], VB);
  hojas('frente', 3.3, 5.5, 2.35, 4.02, ZG, [0.8, 0.2], VB);
  // decorative grille with staggered pattern
  for (const [a, b] of [[15.28, 16.78], [1.22, 2.72]]){
    for (let i = 1; i < 8; i++){
      const x = a + (b - a) * i / 8;
      pano('frente', x - 0.01, x + 0.01, 2.42, 3.95, ZG - 0.055, 'metal', 0x857861);
    }
    rejilla(a, b, 2.42, 3.95, 8, 3, (x0, x1, y0, y1, i, j) => {
      const y = y0 + (i % 2 ? 0.14 : 0.36);
      pano('frente', x0, x1, y, y + 0.02, ZG - 0.057, 'metal', 0x857861);
    });
  }

  // recessed entrance
  ventana('frente', 11.3, 12.1, 2.35, 4.02, ZR, {vidrio: 0x6b6454, marco: MARCO, nx: 2});
  ventana('frente', 5.9, 6.7, 2.35, 4.02, ZR, {vidrio: 0x6b6454, marco: MARCO, nx: 2});
  ventana('frente', 8.75, 10.5, 1.6, 4.02, ZR, {vidrio: 0x24272b, marco: NEGRO, grosor: 0.08, nx: 3});
  for (let i = 1; i < 14; i++){
    const x = 8.75 + 1.75 * i / 14;
    pano('frente', x - 0.012, x + 0.012, 1.62, 4.0, ZR - 0.07, 'metal', 0x0f1012);
  }
  for (const y of [2.1, 2.65, 3.45]) pano('frente', 8.75, 10.5, y, y + 0.04, ZR - 0.075, 'metal', 0x0f1012);
  aviso('frente', 7.5, 8.5, 3.42, 3.62, ZR - 0.02, 'EDIFICIO', {fondo: BLANCO, tinta: 0x222222});
  aviso('frente', 7.6, 8.4, 3.17, 3.37, ZR - 0.02, 'MILAN', {fondo: BLANCO, tinta: 0x222222});
  pano('frente', 7.0, 7.25, 3.2, 3.42, ZR - 0.02, 'liso', 0xd1b13c);

  // curved brackets beside the entrance
  function arco(x, s){
    const r = 0.85, n = 8, yt = Y0 + 0.02;
    for (let i = 0; i < n; i++){
      const t0 = Math.PI / 2 * i / n, t1 = Math.PI / 2 * (i + 1) / n;
      const xa = x + s * r * (1 - Math.cos(t0)), xb = x + s * r * (1 - Math.cos(t1));
      const ya = Y0 - r + r * Math.sin(t0), yb = Y0 - r + r * Math.sin(t1);
      cuad([xa, ya, ZG], [xb, yb, ZG], [xb, yt, ZG], [xa, yt, ZG], 'liso', BLANCO);
      cuad([xa, ya, ZG], [xb, yb, ZG], [xb, yb, ZR], [xa, ya, ZR], 'liso', 0xd2d3d6);
    }
  }
  arco(12.35, -1);
  arco(5.65, 1);

  // dark end strips, flaring out at the top
  for (const [a, b] of [[0, 0.35], [17.65, 18]]){
    const zt = a === 0 ? ZI : ZD;
    caja(a, b, 0, Y0, 1.27, ZG + 0.02, 'liso', GRIS);
    for (let i = 0; i < 5; i++){
      const t = (i + 1) / 5;
      const z = 1.27 - (1.27 - zt) * t * t;
      caja(a, b, 3.4 + 0.14 * i, Y0, z, 1.3, 'liso', GRIS);
    }
  }

  // ---------- STAIR ----------
  const SX = 5.2, EX = 8.2, NP = 9, ZS0 = -1.2, ZS1 = 0.6;
  for (let i = 0; i < NP; i++){
    const a = SX + (EX - SX) * i / NP;
    caja(a, a + (EX - SX) / NP, 0, 1.6 * (i + 1) / (NP + 1), ZS0, ZS1, 'liso', i % 2 ? 0x2f3238 : 0x34373e);
  }
  caja(EX, 10.4, 0, 1.6, ZS0, ZR, 'liso', BASE);
  for (const z of [ZS0 + 0.05, ZS1 - 0.08]){
    for (let i = 0; i < NP; i++){
      const x = SX + (EX - SX) * (i + 0.5) / NP, y = 1.6 * (i + 1) / (NP + 1);
      caja(x - 0.018, x + 0.018, y, y + 0.88, z, z + 0.036, 'metal', NEGRO);
    }
    const xa = SX + (EX - SX) * 0.5 / NP, ya = 1.6 / (NP + 1);
    const xb = EX, yb = 1.6 * (NP + 0.5) / (NP + 1);
    for (const h of [0.2, 0.5, 0.84]){
      cuad([xa, ya + h, z + 0.018], [xb, yb + h, z + 0.018], [xb, yb + h + 0.05, z + 0.018], [xa, ya + h + 0.05, z + 0.018], 'metal', NEGRO);
    }
  }
  baranda('frente', EX, 10.4, 1.6, ZS0 + 0.05, {alto: 0.92, color: NEGRO, cada: 0.16});
  baranda('der', ZS0 + 0.05, 2.0, 1.6, 10.35, {alto: 0.92, color: NEGRO, cada: 0.16});

  // ---------- UPPER FLOORS: DARK SKINS ----------
  caja(0, BX0, Y0, YC, ZI, ZG, 'liso', GRIS);
  caja(BX1, 18, Y0, YC, ZD, ZG, 'liso', GRIS);
  // central bay core
  caja(BX0 + 0.06, BX1 - 0.06, Y0, 15.7, 0.08, ZG, 'liso', GRIS);

  for (let f = 0; f <= N; f++){
    const y = Y0 + H * f;
    const yb = f === N ? 15.75 : y + HB;
    // white bands: bay and right wing
    caja(BX0, BX1, y, yb, 0, ZG, 'liso', BLANCO);
    caja(BX1, 17.6, y, yb, ZD - 0.05, ZD + 0.1, 'liso', BLANCO);
    // cladding joints
    if (f > 0){
      pano('frente', 0, BX0, y - 0.015, y + 0.015, ZI - 0.008, 'liso', 0x2f333b);
      pano('frente', 17.6, 18, y - 0.015, y + 0.015, ZD - 0.008, 'liso', 0x2f333b);
    }
    if (f === N) break;
    const v0 = y + HB, v1 = y + H, g = GL[f], g2 = GL[(f + 1) % 4];
    // bay: two window groups and glazed corners
    hojas('frente', BX0 + 0.08, 8.78, v0, v1, 0.08, [0.42, 0.16, 0.42], g);
    hojas('frente', 9.22, BX1 - 0.08, v0, v1, 0.08, [0.42, 0.16, 0.42], g2);
    ventana('izq', 0.1, ZI - 0.02, v0, v1, BX0 + 0.06, {vidrio: 0x5f666d, marco: MARCO, grosor: 0.06, saliente: 0.05});
    ventana('der', 0.1, ZD - 0.06, v0, v1, BX1 - 0.06, {vidrio: 0x7c8387, marco: MARCO, grosor: 0.06, saliente: 0.05});
    // right wing
    ventana('frente', 12.75, 13.25, v0, v1 - 0.04, ZD, {vidrio: 0x9da3a4, marco: MARCO, grosor: 0.06});
    hojas('frente', 14.67, 17.07, v0, v1 - 0.02, ZD, [0.17, 0.66, 0.17], f === 0 ? 0xb3b8bc : g);
    // left wing
    ventana('frente', 4.75, 5.22, v0, v1 - 0.04, ZI, {vidrio: 0x8b9194, marco: MARCO, grosor: 0.06});
    hojas('frente', 0.95, 3.3, v0, v1 - 0.02, ZI, [0.17, 0.66, 0.17], g2);
  }
  // vents and security camera
  pano('frente', 1.0, 1.25, 15.35, 15.55, ZI - 0.01, 'metal', 0x2e3036);
  pano('frente', 16.3, 16.55, 15.4, 15.58, ZD - 0.06, 'metal', 0xa9abad);
  caja(17.7, 17.8, 4.75, 4.85, 0.95, ZD, 'liso', 0xe8e8e8);

  // ---------- CORNICE AND PARAPETS ----------
  caja(0, BX1, YC, YP, ZI - 0.1, ZG + 0.1, 'liso', GRIS2);
  caja(BX1, 18, YC, YP, ZD - 0.1, ZG + 0.1, 'liso', GRIS2);
  caja(0, BX1, YP - 0.08, YP, ZI - 0.2, ZI, 'metal', NEGRO);
  caja(BX1, 18, YP - 0.08, YP, ZD - 0.2, ZD, 'metal', NEGRO);
  techo(0.15, 17.85, 1.6, 10.05, 15.92, 'concreto', 0x85827c);
  techo(0.15, 17.85, 13.95, 22.85, 15.92, 'concreto', 0x85827c);
  techo(3.25, 13.45, 10.05, 13.95, 15.92, 'concreto', 0x85827c);
  const P = [
    [0, 0.15, 1.6, 10.8], [17.85, 18, 1.6, 10.2], [0, 3.1, 10.65, 10.8], [13.6, 18, 10.05, 10.2],
    [3.1, 3.25, 10.65, 13.95], [13.45, 13.6, 10.05, 13.15], [0, 3.1, 13.8, 13.95], [13.45, 18, 13.0, 13.15],
    [0, 0.15, 13.95, 23.0], [17.85, 18, 13.15, 23.0], [0.15, 17.85, 22.85, 23.0]
  ];
  for (const [a, b, c, d] of P) caja(a, b, 15.9, YP, c, d, 'liso', 0xa6a7a6);

  // ---------- ROOF TERRACE AND PENTHOUSE ----------
  baranda('frente', 0.1, 17.9, YP, 1.45, {alto: 0.6, color: NEGRO, cada: 0.6});
  caja(2.6, 13.4, 15.9, 18.0, 2.5, 9.6, 'liso', GRIS2);
  caja(2.4, 13.6, 18.0, 18.14, 2.2, 9.8, 'metal', NEGRO);
  rejilla(2.7, 13.3, 16.5, 17.9, 8, 1, (a, b, y0, y1) => {
    ventana('frente', a, b, y0, y1, 2.5, {vidrio: 0x6d767e, marco: NEGRO, nx: 2});
  });
  rejilla(3.4, 12.6, 16.6, 17.8, 4, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, 9.6, {vidrio: 0x6d767e, marco: MARCO, nx: 2});
  }, {margenX: 0.3});
  // pergolas at both ends
  for (const [a, b, n] of [[0.2, 2.45, 5], [13.55, 17.8, 9]]){
    for (const z of [2.3, 5.4]){
      for (const x of [a, (a + b) / 2, b - 0.08]) caja(x, x + 0.08, 15.9, 17.8, z, z + 0.08, 'metal', NEGRO);
      caja(a, b, 17.72, 17.84, z, z + 0.08, 'metal', NEGRO);
    }
    for (let i = 0; i < n; i++){
      const x = a + (b - a - 0.06) * i / (n - 1);
      caja(x, x + 0.06, 17.82, 17.94, 2.0, 5.7, 'metal', 0x2b2c30);
    }
  }
  // stair tower, water tank and chimney
  caja(7, 11, 15.9, 18.3, 14.4, 18.2, 'liso', MEDIANERA);
  caja(6.9, 11.1, 18.3, 18.4, 14.3, 18.3, 'concreto', 0x7c7a75);
  pano('fondo', 8.4, 9.3, 15.92, 17.95, 18.21, 'metal', 0x50545a);
  caja(12.5, 14.3, 15.9, 17.2, 15, 16.8, 'concreto', 0x9a9892);
  caja(17.4, 17.6, 15.9, 17.95, 1.75, 1.95, 'metal', 0x6d7075);

  // ---------- REAR FACADE AND LIGHT WELLS ----------
  for (let f = 0; f <= N; f++){
    const y = f === 0 ? 2.4 : Y0 + H * (f - 1) + HB;
    const y1 = y + 1.35;
    for (const [a, b] of [[1.2, 3.8], [5.4, 7.6], [10.4, 12.6], [14.2, 16.8]]){
      ventana('fondo', a, b, y, y1, 23.0, {vidrio: 0x7d868c, marco: MARCO, nx: 3});
    }
    ventana('fondo', 8.7, 9.3, y + 0.4, y1, 23.0, {vidrio: 0x8d9598, marco: MARCO});
    pano('fondo', 0, 18, y - 0.95, y - 0.9, 23.01, 'liso', 0x8f9090);
    ventana('fondo', 14.6, 16.8, y, y1, 10.2, {vidrio: 0x737c82, marco: MARCO, nx: 2});
    ventana('frente', 14.6, 16.8, y, y1, 13.0, {vidrio: 0x737c82, marco: MARCO, nx: 2});
    ventana('der', 11.0, 12.2, y, y1, 13.6, {vidrio: 0x737c82, marco: MARCO, nx: 2});
    ventana('fondo', 0.8, 2.3, y, y1, 10.8, {vidrio: 0x737c82, marco: MARCO, nx: 2});
    ventana('frente', 0.8, 2.3, y, y1, 13.8, {vidrio: 0x737c82, marco: MARCO, nx: 2});
    ventana('izq', 11.7, 12.9, y, y1, 3.1, {vidrio: 0x737c82, marco: MARCO, nx: 2});
  }
  pano('fondo', 8.3, 9.7, 0, 2.2, 23.02, 'metal', 0x3a3d42);
}
