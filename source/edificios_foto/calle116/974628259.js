export const medidas = { ancho: 10, fondo: 26.6, alto: 7.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AM = 0xf0d81c, AM2 = 0xd9c21a, NEGRO = 0x17171a, OSC = 0x25272a, MARCO = 0x3a3d40;
  const GRIS = 0x8f8d88, VID = 0x2c3438, ROJO = 0xc4232b;
  const W = 10, F = 26.6, ZB = 1.6;

  // ---- Main volume ----
  caja(0, W, 0, 6.3, ZB, F, 'concreto', 0xa9a59b);

  // ---- Yellow portal: piers and tall fascia ----
  caja(0, 0.5, 0, 5.3, 0, ZB, 'liso', AM);
  caja(9.0, W, 0, 5.3, 0, ZB, 'liso', AM);
  caja(0, W, 5.3, 7.05, 0, ZB, 'liso', AM);
  caja(0, W, 7.05, 7.13, -0.05, ZB, 'metal', AM2);
  // worn plinths
  caja(0, 0.5, 0, 0.25, -0.03, 0.1, 'concreto', 0x6d6a5c);
  caja(9.0, W, 0, 0.25, -0.03, 0.1, 'concreto', 0x6d6a5c);

  // ---- Brand panel band and transom glazing ----
  caja(0.5, 9.0, 3.1, 5.3, 0.25, ZB, 'liso', OSC);
  const pw = 8.5 / 4;
  const fondos = [0xdbe7ee, 0xeceeee, 0xcfe0ea, 0xe3e6dc];
  for (let i = 0; i < 4; i++) {
    const a = 0.5 + i * pw, b = a + pw;
    caja(a + 0.02, b - 0.02, 4.12, 5.27, 0.12, 0.26, 'liso', fondos[i]);
    ventana('frente', a + 0.02, b - 0.02, 3.14, 4.08, 0.25, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
  }
  aviso('frente', 0.75, 2.4, 4.72, 5.17, 0.11, 'TOYO', {fondo: fondos[0], tinta: 0x1f5fa8});
  aviso('frente', 0.75, 2.4, 4.24, 4.69, 0.11, 'TIRES', {fondo: fondos[0], tinta: 0x1f5fa8});
  aviso('frente', 2.72, 4.65, 4.4, 5.0, 0.11, 'MAXXIS', {fondo: fondos[1], tinta: 0xe0452f});
  aviso('frente', 4.85, 6.78, 4.4, 5.0, 0.11, 'FALKEN', {fondo: fondos[2], tinta: 0x2f6fb5});
  aviso('frente', 7.0, 8.88, 4.4, 5.0, 0.11, 'DUNLOP', {fondo: fondos[3], tinta: 0xe2cf62});
  caja(0.5, 9.0, 4.07, 4.13, 0.1, 0.26, 'metal', MARCO);

  // ---- Side shop windows ----
  caja(0.5, 2.7, 0, 3.1, 0.4, ZB, 'liso', OSC);
  caja(6.8, 9.0, 0, 3.1, 0.4, ZB, 'liso', OSC);
  ventana('frente', 0.53, 2.67, 0.12, 3.05, 0.4, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2, ny: 2});
  ventana('frente', 6.83, 8.97, 0.12, 3.05, 0.4, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2, ny: 2});

  // ---- Recessed central entrance ----
  pano('frente', 2.7, 6.8, 0, 3.1, ZB - 0.02, 'liso', 0x121315);
  ventana('frente', 2.75, 6.75, 0.03, 3.06, ZB - 0.03, {vidrio: 0x1d2224, marco: 0x2b2d30, grosor: 0.08, nx: 4, ny: 1});
  ventana('der', 0.5, 1.5, 0.12, 3.0, 2.7, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('izq', 0.5, 1.5, 0.12, 3.0, 6.8, {vidrio: VID, marco: MARCO, grosor: 0.05});
  caja(2.68, 2.78, 0, 3.1, 0.3, 0.42, 'metal', MARCO);
  caja(6.72, 6.82, 0, 3.1, 0.3, 0.42, 'metal', MARCO);
  // rolled-up shutter housing
  caja(2.7, 6.8, 2.85, 3.12, 0.3, 0.6, 'metal', 0x4a4d50);
  techo(2.7, 6.8, 0.1, ZB, 0.02, 'concreto', 0x77736c);

  // ---- Main sign: DUNLOP ----
  aviso('frente', 1.05, 6.75, 5.72, 6.58, -0.02, 'DUNLOP', {fondo: AM, tinta: NEGRO});
  // red TIRE JAG lettering, lower right
  aviso('frente', 7.0, 9.1, 5.42, 6.02, -0.02, 'TIRE JAG', {fondo: AM, tinta: ROJO});
  // Dunlop arrow emblem
  const z1 = -0.03, z2 = -0.05, z3 = -0.06;
  cuad([0.12, 6.72, z1], [0.4, 6.72, z1], [1.0, 6.17, z1], [0.62, 6.17, z1], 'liso', NEGRO);
  cuad([0.12, 5.62, z1], [0.4, 5.62, z1], [1.0, 6.17, z1], [0.62, 6.17, z1], 'liso', NEGRO);
  const disco = (cx, cy, r, z, col) => {
    const p = [];
    for (let k = 0; k < 12; k++) {
      const t = k * Math.PI / 6;
      p.push([cx + r * Math.cos(t), cy + r * Math.sin(t), z]);
    }
    for (let k = 0; k < 5; k++) cuad(p[k], p[k + 1], p[10 - k], p[(11 - k) % 12], 'liso', col);
  };
  disco(0.42, 6.17, 0.31, z2, 0xf2f0e8);
  disco(0.42, 6.17, 0.27, z3, ROJO);
  aviso('frente', 0.28, 0.56, 6.02, 6.32, -0.07, 'D', {fondo: ROJO, tinta: 0xffffff});

  // ---- Side and rear parapets ----
  caja(0, 0.2, 6.3, 6.95, ZB, F, 'concreto', 0xa39f95);
  caja(W - 0.2, W, 6.3, 6.95, ZB, F, 'concreto', 0xa39f95);
  caja(0.2, W - 0.2, 6.3, 6.95, F - 0.2, F, 'concreto', 0xa39f95);
  caja(0, 0.24, 6.95, 7.0, ZB, F, 'metal', GRIS);
  caja(W - 0.24, W, 6.95, 7.0, ZB, F, 'metal', GRIS);
  caja(0.24, W - 0.24, 6.95, 7.0, F - 0.24, F, 'metal', GRIS);

  // ---- Low gabled sheet roof hidden behind the parapets ----
  const rz0 = ZB, rz1 = F - 0.2, ye = 6.36, yr = 6.85;
  cuad([0.2, ye, rz0], [5, yr, rz0], [5, yr, rz1], [0.2, ye, rz1], 'metal', 0x9a9c9b);
  cuad([W - 0.2, ye, rz0], [5, yr, rz0], [5, yr, rz1], [W - 0.2, ye, rz1], 'metal', 0x9a9c9b);
  caja(4.88, 5.12, 6.8, 6.9, rz0, rz1, 'metal', 0x858786);
  // translucent roof strips
  const yt = x => ye + (yr - ye) * (x - 0.2) / 4.8 + 0.015;
  for (let i = 0; i < 4; i++) {
    const a = 6.5 + i * 5, b = a + 0.9;
    cuad([0.8, yt(0.8), a], [4.6, yt(4.6), a], [4.6, yt(4.6), b], [0.8, yt(0.8), b], 'liso', 0xcfd8d6);
    cuad([9.2, yt(0.8), a], [5.4, yt(4.6), a], [5.4, yt(4.6), b], [9.2, yt(0.8), b], 'liso', 0xcfd8d6);
  }
  // low brick upstand just visible above the fascia
  caja(2.4, 4.6, 6.3, 7.35, 2.6, 4.2, 'ladrillo', 0xa8643f);

  // ---- Party walls: exposed concrete frame, flush and blank ----
  for (let i = 0; i <= 5; i++) {
    const a = ZB + 0.05 + i * 4.9, b = a + 0.35;
    pano('izq', a, b, 0, 6.3, -0.005 + 0.005, 'concreto', 0x8d8a82);
    pano('der', a, b, 0, 6.3, W, 'concreto', 0x8d8a82);
  }

  // ---- Rear facade ----
  rejilla(0.6, 9.4, 4.0, 5.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, F - 0.07, {vidrio: 0x46545a, marco: 0x6a6d6e, nx: 3, ny: 1, saliente: 0.06});
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, F, 'vidrio', 0x46545a);
  }, {margenX: 0.25, margenY: 0.1});
  pano('fondo', 1.0, 4.0, 0, 3.0, F, 'metal', 0x5d6164);
  pano('fondo', 7.4, 8.4, 0, 2.2, F, 'metal', 0x4c5053);
}
