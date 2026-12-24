export const medidas = { ancho: 16, fondo: 29.5, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8674a, LAD2 = 0x9a5a40, BL = 0xe3e1dc, GRIS = 0x8f8d88;
  const VID = 0x8d9899, OSC = 0x363c40, MAR = 0xe9e8e4, ESC = 0xa9523d;
  const XI = 0.2, XD = 15.88, ZP = 1.0, ZB = 9.6, H = 13.4;

  // window strip split into unequal panes
  function tira(cara, cortes, y0, y1, p, o){
    for (let i = 0; i < cortes.length - 1; i++) ventana(cara, cortes[i], cortes[i + 1], y0, y1, p, o);
  }

  // ---------- MASSING ----------
  // lower floors, set back under the overhang, with the entrance recess
  caja(XI, 7.0, 0, 4.4, ZP, ZB, 'liso', BL);
  caja(9.4, XD, 0, 4.4, ZP, ZB, 'liso', BL);
  caja(7.0, 9.4, 0, 4.4, 2.8, ZB, 'liso', BL);
  // projecting upper floors
  caja(XI, XD, 4.4, H, 0, ZB, 'ladrillo', LAD);
  // soffit of the overhang
  cuad([0.12, 4.395, -0.2], [15.98, 4.395, -0.2], [15.98, 4.395, 2.8], [0.12, 4.395, 2.8], 'liso', 0xcfcdc7);
  // link between the light wells, and rear volume
  caja(4.2, 11.4, 0, H, ZB, 12.7, 'ladrillo', LAD);
  caja(0.1, 15.9, 0, H, 12.7, 29.3, 'ladrillo', LAD);

  // ---------- WHITE SLAB BANDS ----------
  caja(0.12, 15.98, 4.4, 5.0, -0.2, 2.0, 'liso', BL);
  const bandas = [[7.3, 7.7], [10.0, 10.5], [12.5, 13.15]];
  for (const b of bandas) {
    caja(0.14, 15.97, b[0], b[1], -0.1, 2.0, 'liso', BL);
    cuad([0.14, b[0], -0.1], [15.97, b[0], -0.1], [15.97, b[0], 0], [0.14, b[0], 0], 'liso', 0xcfcdc7);
  }
  // white end wall at the left of the lower floors
  caja(0.12, 0.4, 0, 4.4, 0, ZP, 'liso', BL);

  // ---------- UPPER FLOOR WINDOWS ----------
  const pisos = [[5.9, 7.3], [8.65, 10.0], [11.25, 12.5]];
  pisos.forEach(function(f, k){
    const o = { vidrio: VID, marco: MAR, grosor: 0.06, ny: 1 };
    const persiana = { vidrio: 0x9da5a4, marco: MAR, grosor: 0.06, ny: k === 0 ? 6 : 1 };
    tira('frente', [0.5, 1.7, 3.2, 3.6, 5.0, 5.45, 6.9], f[0], f[1], 0, o);
    tira('frente', [7.4, 9.15, 10.9], f[0], f[1], 0, persiana);
    tira('frente', [11.5, 13.0, 14.5, 15.86], f[0], f[1], 0, persiana);
    // corner window returning on the right side
    ventana('der', 0.03, 1.5, f[0], f[1], XD, persiana);
    // thin sills
    caja(0.45, 6.95, f[0] - 0.08, f[0], -0.09, 0, 'liso', BL);
    caja(7.35, 10.95, f[0] - 0.08, f[0], -0.09, 0, 'liso', BL);
    caja(11.45, 15.95, f[0] - 0.08, f[0], -0.09, 1.55, 'liso', BL);
  });

  // building number on the white band
  aviso('frente', 7.85, 9.05, 4.52, 4.88, -0.215, '95 37', { fondo: BL, tinta: 0x3a3a3a });

  // ---------- FIRST FLOOR ----------
  caja(0.4, 6.75, 2.0, 2.9, 0.92, ZP, 'ladrillo', LAD);
  caja(9.65, XD, 2.0, 2.9, 0.92, ZP, 'ladrillo', LAD);
  caja(0.4, 6.75, 1.72, 2.0, 0.8, ZP, 'liso', BL);
  caja(9.65, XD, 1.72, 2.0, 0.8, ZP, 'liso', BL);
  const op = { vidrio: 0x9ba4a4, marco: MAR, grosor: 0.06 };
  tira('frente', [0.5, 1.9, 3.2], 2.95, 4.35, ZP, op);
  tira('frente', [3.45, 4.4, 5.3, 6.75], 2.95, 4.35, ZP, op);
  // barred dark windows on the right
  const rej = { vidrio: OSC, marco: 0xd2d1cc, grosor: 0.06 };
  for (const v of [[9.75, 11.25], [11.25, 12.6], [12.95, 14.25], [14.25, 15.6]]) {
    ventana('frente', v[0], v[1], 2.95, 4.3, ZP, rej);
    baranda('frente', v[0] + 0.05, v[1] - 0.05, 2.95, 0.93, { alto: 1.3, color: 0x55585a, cada: 0.2 });
  }

  // ---------- GARAGE AND SEMI-BASEMENT, LEFT ----------
  ventana('frente', 0.75, 1.65, 0.85, 1.5, ZP, { vidrio: OSC, marco: MAR, nx: 2 });
  pano('frente', 2.1, 5.15, 0.02, 1.7, 0.985, 'liso', 0x35373a);
  for (let i = 0; i <= 17; i++) {
    const x = 2.1 + i * 0.176;
    caja(x, x + 0.08, 0, 1.72, 0.9, ZP, 'metal', 0xf0efec);
  }
  caja(2.1, 5.17, 0.12, 0.2, 0.88, ZP, 'metal', 0xf0efec);
  caja(2.1, 5.17, 1.5, 1.58, 0.88, ZP, 'metal', 0xf0efec);
  ventana('frente', 5.4, 6.5, 0.75, 1.5, ZP, { vidrio: OSC, marco: MAR, nx: 5 });
  // brick planters with low shrubs
  for (const j of [[0.4, 1.7], [5.75, 6.74]]) {
    caja(j[0], j[1], 0, 0.6, -0.4, ZP, 'ladrillo', LAD2);
    caja(j[0] + 0.1, j[1] - 0.1, 0.6, 0.85, -0.3, 0.8, 'liso', 0x7d9140);
    caja(j[0] + 0.25, j[1] - 0.25, 0.85, 1.0, -0.15, 0.6, 'liso', 0x93a43f);
  }

  // ---------- ENTRANCE STAIR ----------
  const n = 11, r = 0.19, d = 0.25;
  for (let i = 0; i < n; i++) {
    const z = -1.5 + i * d;
    caja(7.0, 9.4, i * r, (i + 1) * r, z, 2.8, 'ladrillo', i % 2 ? ESC : 0xb05b45);
  }
  // sloping brick parapets with white handrails
  function pretil(x0, x1){
    const za = -1.48, zb = ZP, ya = 0.75, yb = 2.75;
    for (const x of [x0, x1])
      cuad([x, 0, za], [x, 0, zb], [x, yb, zb], [x, ya, za], 'ladrillo', LAD);
    pano('frente', x0, x1, 0, ya, za, 'ladrillo', LAD);
    inclinado(x0, x1, ya, za, yb, zb, 'concreto', 0xc9b3a2);
    const xm = (x0 + x1) / 2;
    for (let i = 0; i < 5; i++) {
      const t = 0.02 + i * 0.235, z = za + (zb - za) * t, y = ya + (yb - ya) * t;
      caja(xm - 0.02, xm + 0.02, y - 0.05, y + 0.42, z, z + 0.04, 'metal', 0xe6e6e3);
    }
    inclinado(xm - 0.035, xm + 0.035, ya + 0.42, za, yb + 0.42, zb, 'metal', 0xe6e6e3);
    for (const s of [-0.035, 0.035])
      cuad([xm + s, ya + 0.36, za], [xm + s, yb + 0.36, zb], [xm + s, yb + 0.42, zb], [xm + s, ya + 0.42, za], 'metal', 0xe6e6e3);
  }
  pretil(6.75, 7.0);
  pretil(9.4, 9.65);
  // recessed door
  ventana('frente', 7.2, 7.75, 2.1, 4.2, 2.8, { vidrio: 0x5f696b, marco: MAR });
  ventana('frente', 7.75, 8.65, 2.1, 4.2, 2.8, { vidrio: 0x30363a, marco: MAR, grosor: 0.09, nx: 2 });
  ventana('frente', 8.65, 9.2, 2.1, 4.2, 2.8, { vidrio: 0x5f696b, marco: MAR });

  // ---------- SHOPS, RIGHT ----------
  caja(10.2, 15.5, 0, 1.72, 0.94, ZP, 'liso', 0x25272a);
  ventana('frente', 10.3, 11.7, 0.1, 1.65, 0.94, { vidrio: 0x3f4d55, marco: 0x3a3c3e, nx: 2 });
  ventana('frente', 11.7, 12.6, 0.05, 1.65, 0.94, { vidrio: 0x2c3338, marco: 0xb9bbbb });
  ventana('frente', 14.5, 15.4, 0.05, 1.65, 0.94, { vidrio: 0x3f4d55, marco: 0x3a3c3e, nx: 2 });
  ventana('frente', 12.6, 14.5, 0.1, 1.65, 0.94, { vidrio: 0x1d2327, marco: 0x8f9293 });
  // white apple emblem on the dark shopfront
  const ax = 13.55, ay = 0.82, az = 0.86;
  caja(12.95, 14.15, 0.4, 1.4, 0.87, 0.94, 'liso', 0x15181a);
  pano('frente', ax - 0.27, ax + 0.27, ay - 0.14, ay + 0.16, az, 'liso', 0xf4f4f4);
  cuad([ax - 0.27, ay + 0.16, az], [ax + 0.27, ay + 0.16, az], [ax + 0.16, ay + 0.26, az], [ax - 0.16, ay + 0.26, az], 'liso', 0xf4f4f4);
  cuad([ax - 0.27, ay - 0.14, az], [ax + 0.27, ay - 0.14, az], [ax + 0.13, ay - 0.3, az], [ax - 0.13, ay - 0.3, az], 'liso', 0xf4f4f4);
  cuad([ax, ay + 0.26, az], [ax + 0.1, ay + 0.31, az], [ax + 0.13, ay + 0.45, az], [ax + 0.02, ay + 0.39, az], 'liso', 0xf4f4f4);
  // sign row over the shops
  caja(10.6, 15.6, 2.02, 2.82, 0.76, 0.92, 'metal', 0x1b1d20);
  pano('frente', 10.65, 11.25, 2.07, 2.77, 0.745, 'liso', 0xc9c05a);
  pano('frente', 10.78, 11.12, 2.22, 2.62, 0.735, 'liso', 0x2f5a3a);
  aviso('frente', 11.3, 12.7, 2.35, 2.77, 0.745, 'CASIO', { fondo: 0x15171a, tinta: 0xf2f2f2 });
  pano('frente', 11.3, 12.7, 2.07, 2.32, 0.745, 'liso', 0xd8b73c);
  pano('frente', 12.77, 13.75, 2.07, 2.77, 0.745, 'liso', 0x23508f);
  pano('frente', 12.87, 13.65, 2.46, 2.64, 0.735, 'liso', 0xe8e8e8);
  pano('frente', 12.87, 13.45, 2.2, 2.32, 0.735, 'liso', 0xd8b73c);
  pano('frente', 13.82, 14.8, 2.07, 2.77, 0.745, 'liso', 0x24272b);
  pano('frente', 14.1, 14.5, 2.42, 2.68, 0.735, 'liso', 0xf0f0f0);
  pano('frente', 13.95, 14.67, 2.18, 2.3, 0.735, 'liso', 0xe0e0e0);
  pano('frente', 14.87, 15.55, 2.07, 2.77, 0.745, 'liso', 0x2c66b5);
  pano('frente', 15.05, 15.37, 2.25, 2.6, 0.735, 'liso', 0xe9eef5);

  // ---------- ROOF AND PARAPETS ----------
  techo(XI, XD, 0, ZB, H + 0.02, 'concreto', GRIS);
  techo(4.2, 11.4, ZB, 12.7, H + 0.02, 'concreto', GRIS);
  techo(0.1, 15.9, 12.7, 29.3, H + 0.02, 'concreto', GRIS);
  function muro(x0, x1, z0, z1){
    caja(x0, x1, H, 14.05, z0, z1, 'ladrillo', LAD);
    caja(x0, x1, 14.05, 14.13, z0, z1, 'concreto', 0xb9b2a8);
  }
  muro(XI, XD, 0, 0.2);
  muro(XI, XI + 0.2, 0.2, ZB);
  muro(XD - 0.2, XD, 0.2, ZB);
  muro(XI + 0.2, 4.2, ZB - 0.2, ZB);
  muro(11.4, XD - 0.2, ZB - 0.2, ZB);
  muro(4.2, 4.4, ZB, 12.7);
  muro(11.2, 11.4, ZB, 12.7);
  muro(0.1, 4.2, 12.7, 12.9);
  muro(11.4, 15.9, 12.7, 12.9);
  muro(0.1, 0.3, 12.9, 29.3);
  muro(15.7, 15.9, 12.9, 29.3);
  muro(0.3, 15.7, 29.1, 29.3);

  // set-back penthouse
  caja(0.5, 11.8, H, 15.75, 2.0, 9.3, 'ladrillo', LAD2);
  caja(0.4, 11.95, 15.75, 15.95, 1.75, 9.4, 'metal', 0x4b4745);
  techo(0.4, 11.95, 1.75, 9.4, 15.96, 'concreto', GRIS);
  for (const v of [[1.0, 3.4], [4.2, 6.8], [7.6, 9.2], [9.6, 11.4]])
    ventana('frente', v[0], v[1], 14.15, 15.45, 2.0, { vidrio: 0x5d686c, marco: 0xcfcfca, nx: 3 });
  ventana('der', 3.0, 5.6, 13.6, 15.4, 11.8, { vidrio: 0x5d686c, marco: 0xcfcfca, nx: 3 });
  // lower brick volume on the right terrace
  caja(11.8, 14.6, H, 15.0, 5.0, 9.3, 'ladrillo', LAD);
  techo(11.8, 14.6, 5.0, 9.3, 15.01, 'concreto', GRIS);
  // lift/tank housing and chimney
  caja(7.9, 10.4, 15.9, 17.3, 5.0, 8.2, 'concreto', 0xd3d1cb);
  caja(7.8, 10.5, 17.3, 17.42, 4.9, 8.3, 'concreto', 0xb5b2ab);
  techo(7.8, 10.5, 4.9, 8.3, 17.43, 'concreto', GRIS);
  caja(6.7, 7.4, 15.9, 17.2, 4.6, 5.3, 'ladrillo', LAD);
  caja(6.62, 7.48, 17.2, 17.34, 4.52, 5.38, 'concreto', 0x9a8f86);
  // satellite dish
  caja(13.75, 13.82, 15.0, 15.75, 5.5, 5.57, 'metal', 0x777777);
  cuad([13.45, 15.6, 5.45], [13.8, 15.4, 5.4], [14.15, 15.75, 5.5], [13.8, 16.05, 5.6], 'metal', 0x6d7073);
  // rear stair housing
  caja(6.0, 10.0, H, 15.6, 17.0, 21.0, 'ladrillo', LAD2);
  techo(6.0, 10.0, 17.0, 21.0, 15.61, 'concreto', GRIS);

  // ---------- LIGHT WELLS AND BACK ----------
  const filas = [[2.95, 4.3], [5.9, 7.25], [8.65, 9.95], [11.25, 12.45]];
  const os = { vidrio: 0x78858a, marco: 0xd9d8d3, nx: 2 };
  for (const f of filas) {
    ventana('fondo', 1.2, 3.2, f[0], f[1], ZB, os);
    ventana('fondo', 12.6, 14.8, f[0], f[1], ZB, os);
    ventana('frente', 1.2, 3.2, f[0], f[1], 12.7, os);
    ventana('frente', 12.6, 14.8, f[0], f[1], 12.7, os);
    ventana('izq', 10.5, 11.8, f[0], f[1], 4.2, os);
    ventana('der', 10.5, 11.8, f[0], f[1], 11.4, os);
    for (const v of [[0.8, 3.9], [4.7, 7.5], [8.5, 11.3], [12.1, 15.2]])
      ventana('fondo', v[0], v[1], f[0], f[1], 29.3, { vidrio: VID, marco: MAR, nx: 3 });
    caja(0.1, 15.9, f[1] + 0.06, f[1] + 0.42, 29.3, 29.4, 'liso', BL);
  }
  ventana('fondo', 1.0, 3.6, 0.6, 1.8, 29.3, { vidrio: OSC, marco: MAR, nx: 3 });
  ventana('fondo', 12.4, 15.0, 0.6, 1.8, 29.3, { vidrio: OSC, marco: MAR, nx: 3 });
  ventana('fondo', 7.4, 8.6, 0.05, 2.2, 29.3, { vidrio: OSC, marco: MAR, nx: 2 });
}
