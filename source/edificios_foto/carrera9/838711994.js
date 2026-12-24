export const medidas = { ancho: 28.9, fondo: 26.3, alto: 6.98 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xeceae4, BL2 = 0xdedbd3, CON = 0xb3a898, CONO = 0x8d8478;
  const TEJA = 0xa5503c, TEJA2 = 0x8a4030, PUERTA = 0xa8482a, PUERTA2 = 0x823520;
  const VID = 0x3b464c, OSC = 0x34373a, REJA = 0xf2f2ee, ZOC = 0x9a958c;

  // ---------- main volumes, stepped along the lot ----------
  caja(18.2, 28.7, 0, 3.3, 1.4, 12, 'liso', BL);
  caja(13.5, 18.2, 0, 3.3, 5.5, 12, 'liso', BL);
  caja(6.4, 13.5, 0, 3.8, 9.9, 19.1, 'liso', BL);
  caja(13.5, 28.7, 0, 3.4, 12, 25.1, 'liso', BL);
  caja(6.4, 13.5, 0, 3.4, 19.1, 25.1, 'liso', BL);
  caja(0.25, 6.4, 0, 3.7, 14.1, 25, 'liso', BL);

  // ---------- flat concrete roof slabs with deep eaves ----------
  caja(18.12, 28.75, 3.3, 3.8, -0.9, 12, 'concreto', CON);
  caja(18.12, 28.75, 3.8, 3.86, -0.95, -0.7, 'metal', CONO);
  techo(18.4, 28.5, -0.6, 11.9, 3.82, 'concreto', CONO);
  caja(13.5, 18.12, 3.3, 3.8, 4.6, 12, 'concreto', CON);
  techo(13.7, 18, 4.8, 11.9, 3.82, 'concreto', CONO);

  // raised clerestory over the entrance hall
  caja(14.2, 20.6, 3.8, 4.45, 7, 12, 'liso', BL2);
  caja(13.8, 21, 4.45, 4.7, 6.5, 12, 'concreto', CON);
  rejilla(14.4, 20.4, 3.87, 4.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 7, {vidrio: VID, marco: BL2, grosor: 0.05});
  }, {margenX: 0.06, margenY: 0});

  // ---------- street facade, right wing ----------
  // white pier, slatted screen and glass behind it
  caja(18.2, 19, 0, 3.3, 0, 1.4, 'liso', BL);
  caja(22.35, 22.65, 0, 3.3, 0, 1.4, 'liso', BL);
  ventana('frente', 19.1, 22.25, 0.3, 3.1, 1.4, {vidrio: VID, marco: OSC, nx: 4, ny: 2});
  caja(19, 22.35, 0, 0.25, 0.1, 0.3, 'concreto', ZOC);
  for (let i = 0; i < 16; i++) {
    const x = 19.1 + i * 0.205;
    caja(x, x + 0.06, 0.25, 3.3, 0.15, 0.22, 'metal', REJA);
  }
  caja(19, 22.35, 1.6, 1.67, 0.13, 0.24, 'metal', REJA);

  // plinth
  caja(22.65, 24.6, 0, 0.2, 1.33, 1.4, 'concreto', ZOC);
  caja(27, 28.7, 0, 0.2, 1.33, 1.4, 'concreto', ZOC);

  // timber garage door
  caja(24.6, 24.7, 0, 3.05, 1.28, 1.4, 'liso', PUERTA2);
  caja(26.9, 27, 0, 3.05, 1.28, 1.4, 'liso', PUERTA2);
  caja(24.6, 27, 2.95, 3.05, 1.28, 1.4, 'liso', PUERTA2);
  pano('frente', 24.7, 26.9, 0, 2.95, 1.36, 'liso', PUERTA);
  for (let i = 1; i < 11; i++) {
    const x = 24.7 + i * 0.2;
    pano('frente', x - 0.015, x + 0.015, 0, 2.95, 1.345, 'liso', PUERTA2);
  }

  // stepped diamond lattice either side of the door
  const rombo = (cx, cy) => {
    const s = 0.2;
    for (let r = -5; r <= 5; r++) {
      for (let c = -2; c <= 2; c++) {
        if (Math.abs(r) + Math.abs(c) > 5) continue;
        const x = cx + c * s * 1.15, y = cy + r * s;
        if ((r + c) % 2 === 0) {
          caja(x - 0.115, x + 0.115, y - 0.1, y + 0.1, 1.33, 1.4, 'liso', OSC);
        } else {
          pano('frente', x - 0.115, x + 0.115, y - 0.1, y + 0.1, 1.38, 'liso', 0x8f908d);
        }
      }
    }
  };
  rombo(23.65, 1.75);
  rombo(27.85, 1.75);

  // ---------- second step, x 13.5 to 18.1 ----------
  caja(13.5, 13.75, 0, 3.3, 4.7, 5.5, 'liso', BL);
  ventana('frente', 13.95, 16.5, 0.5, 2.9, 5.5, {vidrio: VID, marco: REJA, nx: 4, ny: 2});
  caja(16.8, 17.8, 0, 2.6, 5.42, 5.5, 'liso', PUERTA);
  ventana('izq', 2.2, 4.4, 1, 2.7, 18.2, {vidrio: VID, marco: REJA, nx: 2});
  ventana('izq', 6.4, 9, 0.9, 2.7, 13.5, {vidrio: VID, marco: REJA, nx: 3});

  // ---------- third step, tiled roof ----------
  rejilla(6.7, 13.2, 0.7, 2.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 9.9, {vidrio: VID, marco: REJA, nx: 3, ny: 2});
  }, {margenX: 0.2, margenY: 0});
  caja(6.35, 13.45, 3.55, 3.8, 9.2, 9.95, 'concreto', CON);
  inclinado(6.35, 13.45, 3.8, 9.2, 5.25, 14.5, 'ladrillo', TEJA);
  inclinado(6.35, 13.45, 3.8, 19.6, 5.25, 14.5, 'ladrillo', TEJA);
  caja(6.35, 13.45, 3.6, 3.8, 19.05, 19.6, 'concreto', CON);
  caja(6.35, 13.45, 5.18, 5.32, 14.38, 14.62, 'ladrillo', TEJA2);
  for (const x of [6.42, 13.42]) {
    cuad([x, 3.8, 9.2], [x, 3.8, 14.5], [x, 5.25, 14.5], [x, 4.525, 11.85], 'liso', BL);
    cuad([x, 3.8, 14.5], [x, 3.8, 19.6], [x, 4.525, 17.05], [x, 5.25, 14.5], 'liso', BL);
  }

  // ---------- left set-back wing ----------
  caja(0.2, 6.4, 3.7, 4, 14.05, 14.3, 'liso', BL2);
  caja(0.2, 0.45, 3.7, 4, 14.3, 25, 'liso', BL2);
  caja(0.45, 6.4, 3.7, 4, 24.75, 25, 'liso', BL2);
  techo(0.45, 6.4, 14.3, 24.75, 3.72, 'concreto', CONO);
  ventana('frente', 0.9, 2.9, 0.9, 2.6, 14.1, {vidrio: VID, marco: REJA, nx: 2});
  ventana('frente', 3.7, 5.7, 0.9, 2.6, 14.1, {vidrio: VID, marco: REJA, nx: 2});

  // ---------- white gabled hall behind ----------
  const gx0 = 13.5, gx1 = 24.5, gm = 19, ye = 4.3, yp = 6.8, gz0 = 12, gz1 = 24.9;
  caja(gx0, gx1, 3.4, ye, gz0, gz1, 'liso', BL);
  for (const z of [gz0, gz1]) {
    cuad([gx0, ye, z], [gm, ye, z], [gm, yp, z], [(gx0 + gm) / 2, (ye + yp) / 2, z], 'liso', BL);
    cuad([gm, ye, z], [gx1, ye, z], [(gx1 + gm) / 2, (ye + yp) / 2, z], [gm, yp, z], 'liso', BL);
  }
  const rz0 = 11.75, rz1 = 25.05, yb = 4.18;
  cuad([13.2, yb, rz0], [gm, yp + 0.04, rz0], [gm, yp + 0.04, rz1], [13.2, yb, rz1], 'ladrillo', TEJA);
  cuad([gm, yp + 0.04, rz0], [24.8, yb, rz0], [24.8, yb, rz1], [gm, yp + 0.04, rz1], 'ladrillo', TEJA);
  // white verge boards and ridge
  cuad([13.2, yb - 0.18, rz0], [gm, yp - 0.14, rz0], [gm, yp + 0.06, rz0], [13.2, yb + 0.02, rz0], 'liso', BL2);
  cuad([gm, yp - 0.14, rz0], [24.8, yb - 0.18, rz0], [24.8, yb + 0.02, rz0], [gm, yp + 0.06, rz0], 'liso', BL2);
  caja(gm - 0.13, gm + 0.13, yp - 0.05, yp + 0.13, rz0, rz1, 'ladrillo', TEJA2);
  aviso('frente', 18.3, 19.7, 5.2, 5.95, 11.96, 'IG', {fondo: BL, tinta: 0x2d3f66});

  // ---------- rear right flat roof ----------
  caja(24.5, 28.7, 3.4, 3.8, 12, 25.1, 'concreto', CON);
  techo(24.9, 28.5, 12.1, 24.9, 3.82, 'concreto', CONO);
  caja(25.6, 27.2, 3.8, 4.15, 15, 17, 'liso', BL2);
  techo(25.7, 27.1, 15.1, 16.9, 4.17, 'vidrio', 0x8fa3aa);
  caja(26, 27.1, 3.8, 5, 20.5, 21.6, 'concreto', CON);
  // rear left flat roof
  techo(6.4, 13.5, 19.6, 25.1, 3.42, 'concreto', CONO);

  // ---------- back facade ----------
  rejilla(7, 28.2, 0.9, 2.6, 7, 1, (a0, a1, y0, y1, i) => {
    if (i === 3) {
      caja(a0 + 0.5, a0 + 1.5, 0, 2.4, 25.1, 25.16, 'liso', PUERTA);
    } else {
      ventana('fondo', a0, a1, y0, y1, 25.1, {vidrio: VID, marco: REJA, nx: 2});
    }
  }, {margenX: 0.5, margenY: 0});
  ventana('fondo', 2.2, 4.4, 0.9, 2.6, 25, {vidrio: VID, marco: REJA, nx: 2});
}
