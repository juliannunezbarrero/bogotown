export const medidas = { ancho: 12, fondo: 18.3, alto: 12.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24262b, NEGRO2 = 0x1c1e22, JUNTA = 0x111216, PIEDRA = 0x2b2a2a;
  const GRIS = 0xb4b2ab, GRIS2 = 0xc6c4bd, VID = 0x3b4852, VIDO = 0x20272d, MARCO = 0x15171a;
  const PERF = 0x8b9296, MADERA = 0x5b5049, ORO = 0xc9a55a;
  const W = 12, Y1 = 3.8, YT = 10.5, ZB = 18.15;

  // ---------- main volumes ----------
  caja(0.06, W - 0.06, 0, Y1, 1.2, ZB, 'concreto', GRIS);
  caja(0.06, W - 0.06, Y1, 9.9, 0.9, ZB, 'concreto', GRIS);
  caja(0, W, 0, Y1, 1.0, 1.2, 'liso', NEGRO2);
  caja(0, W, Y1, YT, 0.3, 0.9, 'liso', NEGRO);
  // soffit of the overhanging black box
  cuad([0, Y1, 0], [W, Y1, 0], [W, Y1, 1.0], [0, Y1, 1.0], 'liso', NEGRO2);

  // ---------- black front frame around the L-shaped window ----------
  const xa = 0.9, xm = 6.3, xb = 11.0, ya = 4.75, ym = 7.3, yb = 9.6;
  caja(0, W, Y1, ya, 0, 0.3, 'liso', NEGRO);
  caja(0, xa, ya, YT, 0, 0.3, 'liso', NEGRO);
  caja(xb, W, ya, YT, 0, 0.3, 'liso', NEGRO);
  caja(xa, xm, ym, YT, 0, 0.3, 'liso', NEGRO);
  caja(xm, xb, yb, YT, 0, 0.3, 'liso', NEGRO);
  // undersides of the upper reveals
  cuad([xa, ym, 0], [xm, ym, 0], [xm, ym, 0.3], [xa, ym, 0.3], 'liso', NEGRO2);
  cuad([xm, yb, 0], [xb, yb, 0], [xb, yb, 0.3], [xm, yb, 0.3], 'liso', NEGRO2);

  // L-shaped glazing
  ventana('frente', xa, xm, ya, ym, 0.3, {vidrio: VID, marco: PERF, grosor: 0.05, saliente: 0.06, nx: 6, ny: 3});
  ventana('frente', xm, xb, ya, yb, 0.3, {vidrio: VID, marco: PERF, grosor: 0.05, saliente: 0.06, nx: 3, ny: 5});

  // thin raised border following the L
  const B = 0.07, zb = -0.04;
  caja(xa - B, xb + B, ya - B, ya, zb, 0, 'metal', MARCO);
  caja(xa - B, xa, ya, ym + B, zb, 0, 'metal', MARCO);
  caja(xa, xm, ym, ym + B, zb, 0, 'metal', MARCO);
  caja(xm - B, xm, ym + B, yb + B, zb, 0, 'metal', MARCO);
  caja(xm, xb + B, yb, yb + B, zb, 0, 'metal', MARCO);
  caja(xb, xb + B, ya, yb, zb, 0, 'metal', MARCO);

  // cladding panel joints
  const jv = (x, y0, y1) => pano('frente', x - 0.012, x + 0.012, y0, y1, -0.01, 'liso', JUNTA);
  const jh = (x0, x1, y) => pano('frente', x0, x1, y - 0.012, y + 0.012, -0.01, 'liso', JUNTA);
  for (let i = 1; i < 8; i++) {
    const x = i * 1.5;
    jv(x, 9.75, YT);
    jv(x, Y1, ya - B);
    if (x < xm - 0.2) {
      jv(x, ym + B, 8.15);
      jv(x, 9.0, 9.75);
    }
  }
  jh(0, W, 9.75);
  jh(0, xm - B, 9.0);
  jh(0, xm - B, 8.15);
  jh(0, W, 4.3);
  jh(0, xa - B, 6.0);
  jh(0, xa - B, 7.3);
  jv(11.5, 4.3, 9.75);

  // main sign
  aviso('frente', 1.2, 5.2, 8.2, 8.95, -0.03, 'BANNDALO', {fondo: NEGRO, tinta: 0xe2e3e4});

  // ---------- ground floor ----------
  // stone piers
  caja(0, 0.8, 0, Y1, 0.6, 1.0, 'liso', PIEDRA);
  caja(7.25, 8.1, 0, Y1, 0.6, 1.0, 'liso', PIEDRA);
  caja(11.65, W, 0, Y1, 0.6, 1.0, 'liso', PIEDRA);
  for (let k = 1; k < 9; k++) {
    const y = k * 0.42;
    pano('frente', 0, 0.8, y, y + 0.02, 0.59, 'liso', 0x45423f);
    pano('frente', 7.25, 8.1, y, y + 0.02, 0.59, 'liso', 0x45423f);
    pano('frente', 11.65, W, y, y + 0.02, 0.59, 'liso', 0x45423f);
  }
  // fascia over the shopfront with the address
  caja(0.8, 7.25, 3.2, Y1, 0.8, 1.0, 'liso', NEGRO2);
  aviso('frente', 5.2, 7.15, 3.33, 3.68, 0.78, 'CRA 14 # 81-03', {fondo: NEGRO2, tinta: ORO});
  // shopfront glass, doors in the middle
  ventana('frente', 0.8, 2.6, 0.5, 3.2, 1.0, {vidrio: VIDO, marco: MARCO, grosor: 0.06, nx: 3, ny: 4});
  caja(2.6, 2.85, 0.5, 3.2, 0.85, 1.0, 'liso', NEGRO2);
  ventana('frente', 2.85, 3.95, 0.5, 3.2, 1.0, {vidrio: VIDO, marco: MARCO, grosor: 0.06, nx: 2, ny: 4});
  ventana('frente', 3.95, 5.75, 0.5, 3.2, 1.0, {vidrio: VIDO, marco: MARCO, grosor: 0.09, saliente: 0.09, nx: 2, ny: 4});
  ventana('frente', 5.75, 7.25, 0.5, 3.2, 1.0, {vidrio: VIDO, marco: MARCO, grosor: 0.06, nx: 2, ny: 4});
  caja(4.72, 4.76, 1.3, 2.1, 0.86, 1.0, 'metal', PERF);
  caja(4.94, 4.98, 1.3, 2.1, 0.86, 1.0, 'metal', PERF);

  // panelled garage door
  caja(8.1, 11.65, 3.5, Y1, 0.8, 1.0, 'liso', NEGRO2);
  caja(8.1, 11.65, 0, 3.5, 0.94, 1.0, 'liso', 0x17181a);
  rejilla(8.15, 11.6, 0.35, 3.45, 4, 6, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.89, 0.94, 'liso', 0x26272a);
  }, {margenX: 0.06, margenY: 0.05});
  pano('frente', 9.79, 9.96, 2.2, 2.38, 0.88, 'metal', ORO);

  // ---------- entrance deck and step ----------
  caja(0, 7.3, 0, 0.5, -1.15, 1.0, 'liso', MADERA);
  caja(0, 2.8, 0, 0.25, -1.5, -1.15, 'liso', 0x514740);
  caja(2.8, 7.3, 0, 0.5, -1.5, -1.15, 'liso', MADERA);
  for (let k = 0; k < 8; k++) {
    const z = -1.05 + k * 0.22;
    techo(0, 7.3, z, z + 0.02, 0.51, 'liso', 0x3b332e);
  }
  // white planter beside the entrance
  caja(6.75, 7.15, 0.5, 0.75, 0.1, 0.5, 'liso', 0xc9c3b6);
  caja(6.68, 7.22, 0.75, 1.65, 0.03, 0.57, 'liso', 0xd6d0c3);
  caja(6.78, 7.12, 1.65, 2.05, 0.13, 0.47, 'liso', 0x3a3530);

  // striped garage ramp
  const ry = z => 0.02 + 0.28 * (z + 1.5) / 2.5;
  inclinado(7.3, W, ry(-1.5), -1.5, ry(1.0), 1.0, 'concreto', 0x37383a);
  caja(11.8, W, 0, 0.38, -1.5, 0.6, 'concreto', 0x3c3d40);
  for (let k = 0; k < 4; k++) {
    const z = -1.5 + k * 0.5, d = 0.5, g = 0.22, e = 0.015;
    cuad([7.3, ry(z) + e, z], [9.55, ry(z + d) + e, z + d], [9.55, ry(z + d + g) + e, z + d + g], [7.3, ry(z + g) + e, z + g], 'liso', 0xd8bd74);
    cuad([9.55, ry(z + d) + e, z + d], [11.8, ry(z) + e, z], [11.8, ry(z + g) + e, z + g], [9.55, ry(z + d + g) + e, z + d + g], 'liso', 0xd8bd74);
  }

  // ---------- set-back black crown ----------
  caja(0, 11.8, 9.9, 12.2, 2.6, 2.9, 'liso', NEGRO);
  caja(11.5, 11.8, 9.9, 12.2, 0.9, 2.6, 'liso', NEGRO);
  for (let i = 1; i < 8; i++) {
    pano('frente', i * 1.5 - 0.012, i * 1.5 + 0.012, 9.9, 12.2, 2.59, 'liso', JUNTA);
  }
  pano('frente', 0, 11.5, 11.4, 11.424, 2.59, 'liso', JUNTA);
  // braces behind the crown
  for (let i = 0; i < 5; i++) {
    const x = 0.4 + i * 2.7;
    cuad([x, 9.9, 4.3], [x, 9.9, 4.4], [x, 11.8, 2.9], [x, 11.65, 2.9], 'metal', 0x4a4d50);
  }

  // ---------- light side walls with relief grid ----------
  for (const s of [0, 1]) {
    const x0 = s ? W - 0.06 : 0, x1 = s ? W : 0.06;
    for (let i = 0; i <= 6; i++) {
      const z = 1.2 + i * 2.8;
      caja(x0, x1, 0, 9.9, z, z + 0.14, 'concreto', GRIS2);
    }
    for (const y of [3.7, 5.7, 7.7, 9.7]) {
      caja(x0, x1, y, y + 0.14, 1.2, ZB, 'concreto', GRIS2);
    }
  }

  // ---------- roof ----------
  techo(0.2, W - 0.2, 2.9, ZB - 0.2, 9.92, 'concreto', 0x85847f);
  techo(0.2, 11.5, 0.9, 2.6, 9.92, 'concreto', 0x6e6e6c);
  caja(0.06, 0.26, 9.9, 10.4, 0.9, ZB, 'concreto', GRIS);
  caja(W - 0.26, W - 0.06, 9.9, 10.4, 2.9, ZB, 'concreto', GRIS);
  caja(0.26, W - 0.26, 9.9, 10.4, ZB - 0.2, ZB, 'concreto', GRIS);
  // stair head, skylight and air conditioning
  caja(8.2, 11.2, 9.9, 11.9, 13.2, 16.4, 'concreto', GRIS2);
  pano('frente', 9.2, 10.1, 9.92, 11.7, 13.19, 'metal', 0x55595c);
  caja(3.0, 6.0, 9.9, 10.2, 7.5, 11.0, 'metal', 0x6d7275);
  techo(3.12, 5.88, 7.62, 10.88, 10.22, 'vidrio', VID);
  for (let i = 0; i < 3; i++) {
    const x = 1.4 + i * 1.6;
    caja(x, x + 1.1, 9.9, 10.8, 14.2, 15.0, 'metal', 0xa9adae);
    pano('frente', x + 0.15, x + 0.95, 10.05, 10.65, 14.19, 'metal', 0x4c5052);
  }

  // ---------- inferred rear facade ----------
  for (const y of [4.8, 7.6]) {
    rejilla(0.8, 11.2, y, y + 1.5, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: 0x4a4d50, nx: 2, ny: 1});
    }, {margenX: 0.3, margenY: 0});
  }
  pano('fondo', 1.3, 2.4, 0, 2.3, ZB + 0.02, 'metal', 0x44484b);
  ventana('fondo', 3.8, 10.6, 1.1, 2.6, ZB, {vidrio: VID, marco: 0x4a4d50, nx: 5, ny: 1});
  pano('fondo', 0.06, W - 0.06, 3.7, 3.84, ZB + 0.02, 'concreto', GRIS2);
}
