export const medidas = { ancho: 34.4, fondo: 18.2, alto: 18.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0x9f9778, BEIGE2 = 0xaaa283, OLIVA = 0x857c5b, ROJO = 0x8f3b3b, ROJO2 = 0x7d3233;
  const JUNTA = 0x5f5a48, JUNTAR = 0x5a2527, MARCO = 0xb9bdb9, OSCURO = 0x3b3a36;
  const SOFITO = 0xc9c5b5, PIEDRA = 0xa27d59, BASE = 0x99937f, TEJADO = 0x8b8778, VERDE = 0x4d6b38;
  const VID = [0xa9b1b1, 0x8b979b, 0xb4b6ae, 0x7f8d92, 0x9aa5a6];
  const F0 = 4.0, H = 2.7, TOP = 15.3, ZG = 1.2, XG = 1.1, POD = 1.26;

  // ---------- helpers ----------
  const fuera = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  // modo: 0 simple, 1 narrow left leaf, 2 narrow leaves on both sides, 3 small two-part window
  function vent(cara, a0, a1, y0, y1, p, modo, k) {
    const vidrio = VID[k % VID.length];
    ventana(cara, a0, a1, y0, y1, p, { vidrio, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: 1, ny: modo === 3 ? 2 : 1 });
    const q = fuera(cara, p, 0.05), w = a1 - a0;
    if (modo === 1 || modo === 2) pano(cara, a0 + w * 0.17, a0 + w * 0.17 + 0.06, y0, y1, q, 'metal', MARCO);
    if (modo === 2) pano(cara, a1 - w * 0.15 - 0.06, a1 - w * 0.15, y0, y1, q, 'metal', MARCO);
    pano(cara, a0 - 0.04, a1 + 0.04, y0 - 0.08, y0, fuera(cara, p, 0.02), 'liso', OSCURO);
  }
  function juntas(cara, a0, a1, p, color) {
    for (let k = 0; k < 4; k++) {
      const y = F0 + 0.4 + k * H;
      pano(cara, a0, a1, y, y + 0.045, fuera(cara, p, 0.012), 'liso', color);
    }
  }
  function pisos(fn) {
    for (let k = 0; k < 4; k++) fn(F0 + k * H + 1.2, F0 + k * H + 2.7, k);
  }

  // ---------- main volumes ----------
  // recessed ground floor and basement
  caja(XG, 34.3, 0, F0, ZG, 15, 'concreto', OLIVA);
  caja(XG, 14, 0, F0, 15, 18.1, 'concreto', OLIVA);
  caja(22, 34.3, 0, F0, 15, 18.1, 'concreto', OLIVA);
  // upper floors
  caja(0.9, 34.3, F0, TOP, 0, 15, 'concreto', BEIGE);
  caja(0.9, 14, F0, TOP, 15, 18.1, 'concreto', BEIGE);
  caja(22, 34.3, F0, TOP, 15, 18.1, 'concreto', BEIGE);
  // corner volume and projecting red volumes
  caja(0.15, 0.9, F0, TOP, 0, 8.5, 'concreto', BEIGE);
  caja(0.35, 0.9, F0, TOP, 11, 14.8, 'concreto', ROJO);
  caja(10, 23.5, F0, TOP, -0.6, 0, 'concreto', ROJO);

  // soffits of the overhangs
  const sof = (x0, x1, z0, z1) => cuad([x0, F0 - 0.01, z0], [x1, F0 - 0.01, z0], [x1, F0 - 0.01, z1], [x0, F0 - 0.01, z1], 'liso', SOFITO);
  sof(XG, 10, 0, ZG);
  sof(10, 23.5, -0.6, ZG);
  sof(23.5, 34.3, 0, ZG);
  sof(0.15, XG, 0, 8.5);
  sof(0.9, XG, 8.5, 11);
  sof(0.35, XG, 11, 14.8);
  sof(0.9, XG, 14.8, 18.1);

  // ---------- main facade, upper floors ----------
  juntas('frente', 0.15, 10, 0, JUNTA);
  juntas('frente', 10, 23.5, -0.6, JUNTAR);
  juntas('frente', 23.5, 34.3, 0, JUNTA);
  pisos((y0, y1, k) => {
    // left beige section
    vent('frente', 1.1, 3.3, y0, y1, 0, 1, k);
    vent('frente', 5.0, 5.6, y0 + 0.45, y1 - 0.05, 0, 3, k + 3);
    vent('frente', 6.6, 9.4, y0, y1, 0, 2, k + 2);
    // red section
    vent('frente', 10.9, 14.0, y0, y1, -0.6, 2, k + 1);
    vent('frente', 15.3, 17.1, y0, y1, -0.6, 1, k + 4);
    vent('frente', 18.7, 20.55, y0, y1, -0.6, 1, k);
    vent('frente', 20.8, 22.65, y0, y1, -0.6, 0, k + 3);
    // side louvre of the last red window
    pano('frente', 22.25, 22.31, y0, y1, -0.65, 'metal', MARCO);
    for (let j = 1; j < 7; j++) pano('frente', 22.31, 22.6, y0 + j * 0.21, y0 + j * 0.21 + 0.05, -0.65, 'metal', MARCO);
    // right beige section
    vent('frente', 24.2, 27.0, y0, y1, 0, 2, k + 2);
    vent('frente', 28.6, 29.2, y0 + 0.45, y1 - 0.05, 0, 3, k + 1);
    vent('frente', 30.9, 33.1, y0, y1, 0, 1, k + 4);
  });
  // sign
  aviso('frente', 14.4, 16.0, 4.47, 4.8, -0.63, 'MILAN II', { fondo: ROJO, tinta: 0x3d3324 });
  aviso('frente', 14.2, 16.2, 4.1, 4.34, -0.63, 'Avenida 9  Nº 115-17', { fondo: ROJO, tinta: 0x3d3324 });
  // street plates at the corner
  pano('frente', 0.3, 0.75, 4.55, 4.8, -0.02, 'liso', 0x3f7068);
  pano('izq', 0.2, 0.75, 4.55, 4.8, 0.13, 'liso', 0x3f7068);

  // ---------- left facade ----------
  juntas('izq', 0, 8.5, 0.15, JUNTA);
  juntas('izq', 8.5, 11, 0.9, JUNTA);
  juntas('izq', 11, 14.8, 0.35, JUNTAR);
  juntas('izq', 14.8, 18.1, 0.9, JUNTA);
  pisos((y0, y1, k) => {
    vent('izq', 0.7, 3.95, y0, y1, 0.15, 2, k);
    vent('izq', 5.0, 7.7, y0, y1, 0.15, 2, k + 2);
    vent('izq', 8.8, 10.7, y0, y1, 0.9, 1, k + 1);
    vent('izq', 11.4, 13.3, y0, y1, 0.35, 1, k + 4);
    vent('izq', 13.9, 14.45, y0 + 0.55, y1 - 0.2, 0.35, 0, k + 3);
    vent('izq', 15.2, 17.7, y0, y1, 0.9, 2, k + 3);
  });
  // left ground floor
  vent('izq', 1.7, 4.2, 1.8, 3.8, XG, 1, 3);
  vent('izq', 5.0, 7.4, 1.8, 3.8, XG, 1, 1);
  vent('izq', 8.9, 10.6, 1.9, 3.7, XG, 0, 4);
  vent('izq', 11.5, 13.3, 1.9, 3.7, XG, 0, 3);
  vent('izq', 15.2, 17.6, 1.9, 3.7, XG, 1, 1);
  for (let j = 1; j < 9; j++) pano('izq', 11.5 + j * 0.2, 11.53 + j * 0.2, 1.9, 3.7, XG - 0.07, 'metal', 0xd0d0c8);

  // ---------- main ground floor ----------
  vent('frente', 1.7, 3.6, 1.8, 3.8, ZG, 1, 3);
  vent('frente', 5.2, 5.8, 2.7, 3.7, ZG, 3, 1);
  vent('frente', 6.9, 9.7, 1.8, 3.8, ZG, 2, 3);
  vent('frente', 11.5, 13.3, 1.8, 3.85, ZG, 1, 2);
  for (let j = 1; j < 9; j++) pano('frente', 11.5 + j * 0.2, 11.53 + j * 0.2, 1.8, 3.85, ZG - 0.07, 'metal', 0xc8c8c0);
  for (let j = 1; j < 14; j++) pano('frente', 6.9 + j * 0.2, 6.925 + j * 0.2, 1.8, 3.8, ZG - 0.07, 'metal', 0x9c9e96);
  // entrance and glazed lobby
  ventana('frente', 13.65, 15.5, POD, 3.92, ZG, { vidrio: 0x59666a, marco: 0x9da3a3, grosor: 0.05, nx: 2 });
  pano('frente', 13.7, 15.45, 2.42, 2.48, ZG - 0.07, 'liso', 0xcfd6d3);
  caja(14.66, 14.71, 1.7, 2.9, ZG - 0.12, ZG, 'metal', 0xd2d5d5);
  ventana('frente', 16.15, 23.3, 1.4, 3.92, ZG, { vidrio: 0x5f6d70, marco: 0x9da3a3, grosor: 0.05, nx: 4 });
  pano('frente', 16.2, 23.25, 2.42, 2.48, ZG - 0.07, 'liso', 0xcfd6d3);
  pano('frente', 16.2, 23.25, 2.54, 2.57, ZG - 0.07, 'liso', 0xcfd6d3);
  caja(15.2, 15.2 + 0.0 + 0.01 + 0.3, 3.75, 3.92, ZG - 0.05, ZG, 'metal', 0x9da3a3);
  aviso('frente', 15.72, 15.86, 2.6, 2.85, 0.97, '', { fondo: 0xd8d8d2, tinta: 0x333333 });
  // right side
  vent('frente', 24.5, 27.2, 1.8, 3.8, ZG, 2, 1);
  vent('frente', 28.6, 29.2, 2.7, 3.7, ZG, 3, 3);
  vent('frente', 30.8, 32.9, 1.8, 3.8, ZG, 1, 3);

  // pilasters with curved brackets carrying the overhang
  function mensula(x0, x1, zf) {
    caja(x0, x1, 0.5, F0, 1.0, ZG + 0.05, 'concreto', OLIVA);
    const d = 1.0 - zf;
    const pts = [[2.7, 1.0], [3.2, 1.0 - d * 0.12], [3.55, 1.0 - d * 0.36], [3.8, 1.0 - d * 0.68], [3.98, zf]];
    for (let i = 0; i < pts.length - 1; i++) {
      const [ya, za] = pts[i], [yb, zb] = pts[i + 1];
      cuad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], 'concreto', OLIVA);
      for (const x of [x0, x1]) cuad([x, ya, za], [x, yb, zb], [x, yb, 1.02], [x, ya, 1.02], 'concreto', OLIVA);
    }
  }
  mensula(1.1, 1.5, 0.08);
  mensula(4.3, 4.7, 0.08);
  mensula(10.1, 10.6, -0.5);
  mensula(15.55, 16.1, -0.5);
  mensula(23.4, 23.9, 0.08);
  mensula(29.8, 30.2, 0.08);
  mensula(33.8, 34.25, 0.08);

  // ---------- plinth: planters with basement vents ----------
  function jardinera(x0, x1) {
    caja(x0, x1, 0, POD, -1.35, ZG, 'concreto', BASE);
    caja(x0, x1, 0.76, 1.3, -1.43, -1.2, 'concreto', PIEDRA);
    caja(x0, x1, 1.3, 1.36, -1.47, -1.15, 'concreto', 0xb5ad99);
    techo(x0 + 0.05, x1, -1.15, ZG, 1.29, 'liso', VERDE);
    const n = Math.round((x1 - x0) / 0.6);
    rejilla(x0 + 0.2, x1 - 0.2, 0.34, 0.72, n, 1, (a0, a1, y0, y1) => {
      pano('frente', a0, a1, y0, y1, -1.365, 'vidrio', 0x3c4244);
    }, { margenX: 0.05, margenY: 0 });
  }
  jardinera(0.1, 10.4);
  jardinera(16.05, 34.3);
  // planter along the side street
  caja(0.1, XG, 0, POD, ZG, 18.1, 'concreto', BASE);
  caja(0.04, 0.3, 0.76, 1.3, -1.43, 18.1, 'concreto', PIEDRA);
  caja(0.01, 0.34, 1.3, 1.36, -1.45, 18.1, 'concreto', 0xb5ad99);
  techo(0.34, XG, ZG, 18.1, 1.29, 'liso', VERDE);
  rejilla(-1.1, 17.8, 0.34, 0.72, 30, 1, (a0, a1, y0, y1) => {
    pano('izq', a0, a1, y0, y1, 0.085, 'vidrio', 0x3c4244);
  }, { margenX: 0.05, margenY: 0 });

  // garage door beneath the left part of the red body
  caja(10.4, 13.5, 0, POD, 0.1, ZG, 'concreto', OLIVA);
  pano('frente', 10.8, 13.2, 0, 1.12, 0.08, 'metal', 0x73777a);
  for (let j = 0; j < 4; j++) pano('frente', 10.8, 13.2, 0.15 + j * 0.19, 0.18 + j * 0.19, 0.065, 'metal', 0x4b4f52);
  for (let j = 0; j < 15; j++) pano('frente', 10.9 + j * 0.15, 10.97 + j * 0.15, 0.9, 1.07, 0.065, 'liso', 0x25282a);

  // entrance stairs
  for (let i = 0; i < 7; i++) {
    const z = -1.48 + i * 0.27, y = 0.18 * (i + 1);
    caja(13.65, 15.85, 0, y, z, ZG, 'concreto', 0xa39d8d);
    techo(13.65, 15.85, z, i < 6 ? z + 0.27 : ZG, y + 0.006, 'liso', 0x9a4f3c);
    pano('frente', 13.65, 15.85, y - 0.05, y, z - 0.01, 'liso', 0xa8482f);
  }
  function zanca(x0, x1) {
    const za = -1.48, zb = 0.3, ya = 0.32, yb = 1.5;
    for (const x of [x0, x1]) cuad([x, 0, za], [x, ya, za], [x, yb, zb], [x, 0, zb], 'concreto', 0xb3ad9b);
    pano('frente', x0, x1, 0, ya, za, 'concreto', 0xb3ad9b);
    inclinado(x0, x1, ya, za, yb, zb, 'concreto', 0xbdb7a6);
    caja(x0, x1, 0, yb, zb, ZG, 'concreto', 0xb3ad9b);
    const xm = (x0 + x1) / 2;
    for (let i = 0; i < 3; i++) {
      const t = 0.06 + i * 0.44, z = za + (zb - za) * t, y = ya + (yb - ya) * t;
      caja(xm - 0.025, xm + 0.025, y - 0.1, y + 0.8, z - 0.025, z + 0.025, 'metal', 0xc3c7c8);
    }
    cuad([xm - 0.035, ya + 0.8, za], [xm + 0.035, ya + 0.8, za], [xm + 0.035, yb + 0.8, zb], [xm - 0.035, yb + 0.8, zb], 'metal', 0xd0d3d4);
    cuad([xm, ya + 0.75, za], [xm, ya + 0.82, za], [xm, yb + 0.82, zb], [xm, yb + 0.75, zb], 'metal', 0xd0d3d4);
  }
  zanca(13.42, 13.65);
  zanca(15.85, 16.05);

  // ---------- parapets and cornices ----------
  const PT = 16.0, PR = 15.85;
  // front
  caja(0.03, 10, 15.25, PT, -0.12, 0.2, 'concreto', BEIGE2);
  caja(23.5, 34.35, 15.25, PT, -0.12, 0.2, 'concreto', BEIGE2);
  caja(9.9, 23.6, 15.2, 15.42, -0.76, 0, 'concreto', ROJO2);
  caja(10, 23.5, 15.42, PR, -0.65, -0.4, 'concreto', ROJO);
  caja(10, 10.25, 15.42, PR, -0.4, 0.2, 'concreto', ROJO);
  caja(23.25, 23.5, 15.42, PR, -0.4, 0.2, 'concreto', ROJO);
  // left side
  caja(0.03, 0.4, 15.25, PT, 0.2, 8.5, 'concreto', BEIGE2);
  caja(0.4, 1.1, 15.25, PT, 8.25, 8.5, 'concreto', BEIGE2);
  caja(0.8, 1.1, 15.25, 15.8, 8.5, 11, 'concreto', BEIGE2);
  caja(0.24, 0.95, 15.2, 15.42, 10.9, 14.9, 'concreto', ROJO2);
  caja(0.33, 0.6, 15.42, PR, 11, 14.8, 'concreto', ROJO);
  caja(0.6, 1.1, 15.3, PR, 11, 11.2, 'concreto', ROJO);
  caja(0.6, 1.1, 15.3, PR, 14.6, 14.8, 'concreto', ROJO);
  caja(0.8, 1.1, 15.25, 15.8, 14.8, 18.1, 'concreto', BEIGE2);
  // right side and back
  caja(34.1, 34.35, 15.25, PT, 0.2, 18.1, 'concreto', BEIGE2);
  caja(0.9, 14, 15.25, 15.8, 17.9, 18.15, 'concreto', BEIGE2);
  caja(22, 34.3, 15.25, 15.8, 17.9, 18.15, 'concreto', BEIGE2);
  caja(14, 22, 15.25, 15.8, 14.8, 15.05, 'concreto', BEIGE2);
  // flat roof finish
  techo(0.4, 34.1, 0.2, 15, TOP + 0.015, 'concreto', TEJADO);
  techo(1.1, 14, 15, 17.9, TOP + 0.015, 'concreto', TEJADO);
  techo(22, 34.1, 15, 17.9, TOP + 0.015, 'concreto', TEJADO);

  // security spikes and terrace railings
  baranda('frente', 0.1, 10, PT, 0, { alto: 0.35, color: 0xa9aba8, cada: 0.3 });
  baranda('frente', 23.6, 34.2, PT, 0, { alto: 0.35, color: 0xa9aba8, cada: 0.3 });
  baranda('izq', 0, 8.4, PT, 0.15, { alto: 0.35, color: 0xa9aba8, cada: 0.3 });
  baranda('izq', 8.6, 10.9, 15.8, 0.95, { alto: 0.9, color: 0x55534d, cada: 0.3 });
  baranda('izq', 11.1, 14.7, PR, 0.46, { alto: 0.95, color: 0x55534d, cada: 0.6 });
  baranda('izq', 14.9, 18, 15.8, 0.95, { alto: 0.9, color: 0x55534d, cada: 0.3 });

  // ---------- pitched attic, set back ----------
  const ax0 = 4.5, ax1 = 29.5, az0 = 3, az1 = 14.4, zr = 8.2, ye = 16.5, yr = 18.75;
  caja(ax0, ax1, TOP, ye, az0, az1, 'concreto', BEIGE);
  inclinado(ax0, ax1, ye, az0, yr, zr, 'concreto', 0x86806c);
  cuad([ax0, ye, az1], [ax1, ye, az1], [ax1, yr, zr], [ax0, yr, zr], 'concreto', 0x86806c);
  for (const x of [ax0, ax1]) {
    cuad([x, ye, az0], [x, yr, zr], [x, ye, az1], [x, ye, zr], 'concreto', BEIGE);
    // dark coping along the gable
    const s = x === ax0 ? -0.02 : 0.02;
    cuad([x + s, ye - 0.12, az0], [x + s, ye, az0], [x + s, yr, zr], [x + s, yr - 0.12, zr], 'liso', 0x5e5a4d);
    cuad([x + s, ye - 0.12, az1], [x + s, ye, az1], [x + s, yr, zr], [x + s, yr - 0.12, zr], 'liso', 0x5e5a4d);
  }
  ventana('frente', 6, 9, 15.5, 16.4, az0, { vidrio: VID[3], marco: MARCO, nx: 3 });
  ventana('frente', 24.5, 27.5, 15.5, 16.4, az0, { vidrio: VID[3], marco: MARCO, nx: 3 });
  ventana('izq', 6.4, 10, 15.6, 16.5, ax0, { vidrio: VID[1], marco: MARCO, nx: 3 });

  // glazed terrace enclosure above the red body
  caja(12.3, 21.2, TOP, 16.75, 0.1, az0, 'concreto', 0xa79f8b);
  ventana('frente', 12.35, 21.15, 15.5, 16.7, 0.1, { vidrio: 0x93a0a2, marco: OSCURO, grosor: 0.08, nx: 9 });
  ventana('izq', 0.2, 2.9, 15.5, 16.7, 12.3, { vidrio: 0x93a0a2, marco: OSCURO, nx: 3 });
  ventana('der', 0.2, 2.9, 15.5, 16.7, 21.2, { vidrio: 0x93a0a2, marco: OSCURO, nx: 3 });
  caja(12.15, 21.35, 16.75, 16.85, -0.1, az0 + 0.6, 'metal', 0x4a4640);

  // ---------- back (inferred) ----------
  juntas('fondo', 0.9, 14, 18.1, JUNTA);
  juntas('fondo', 22, 34.3, 18.1, JUNTA);
  juntas('fondo', 14, 22, 15, JUNTA);
  pisos((y0, y1, k) => {
    vent('fondo', 2.2, 4.8, y0, y1, 18.1, 0, k);
    vent('fondo', 6.6, 7.2, y0 + 0.45, y1, 18.1, 3, k + 1);
    vent('fondo', 9.4, 12.2, y0, y1, 18.1, 0, k + 2);
    vent('fondo', 15, 17, y0, y1, 15, 0, k + 3);
    vent('fondo', 19, 21, y0, y1, 15, 0, k + 4);
    vent('fondo', 23.6, 26.4, y0, y1, 18.1, 0, k + 1);
    vent('fondo', 28.4, 29, y0 + 0.45, y1, 18.1, 3, k);
    vent('fondo', 30.6, 33, y0, y1, 18.1, 0, k + 3);
  });
  for (const a of [2.2, 9.4, 23.6, 30.6]) vent('fondo', a, a + 2.4, 1.9, 3.6, 18.1, 0, 3);
  ventana('fondo', 16.8, 19.2, 0, 2.5, 15, { vidrio: VID[3], marco: MARCO, nx: 2 });

  // ---------- right side: party wall with small service windows ----------
  juntas('der', 0, 18.1, 34.3, JUNTA);
  pisos((y0, y1, k) => {
    vent('der', 6.6, 7.3, y0 + 0.45, y1, 34.3, 3, k);
    vent('der', 11.4, 12.1, y0 + 0.45, y1, 34.3, 3, k + 2);
  });
}
