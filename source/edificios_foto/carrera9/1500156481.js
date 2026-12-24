export const medidas = { ancho: 13.6, fondo: 19.7, alto: 7.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e6e4, BL2 = 0xd8d8d4, ROJO = 0xa9525c, ROJO2 = 0x8a3d48;
  const TEJA = 0xb99590, TEJA2 = 0x9c7773, VERDE = 0x17302b, VERDE2 = 0x25443d;
  const REPISA = 0x8b8580, OSC = 0x2b3033, REJA = 0xe4e0d6;
  const XM = 4.8, XP = 7.2, XD = 13.35;   // wing | middle | projecting block
  const ZP = 2.9, ZG = 3.8, ZW = 4.6, ZB = 19.2;
  const ZR = 11, HE = 6.2, HR = 7.1;

  // ---------- massing ----------
  caja(XM, XD, 0, HE, ZG, ZB, 'concreto', BL);
  caja(XP, XD, 3.0, HE, ZP, ZG, 'concreto', BL);
  cuad([XP, 3.0, ZP], [XD, 3.0, ZP], [XD, 3.0, ZG], [XP, 3.0, ZG], 'liso', BL2);
  caja(0.1, XM, 0, 4.7, ZW, ZB, 'concreto', BL);
  // base course
  caja(XM, XD, 0, 0.12, ZG - 0.04, ZG, 'concreto', 0xa7a49e);
  caja(0.1, XM, 0, 0.12, ZW - 0.04, ZW, 'concreto', 0xa7a49e);

  // ---------- gabled roofs ----------
  function tejado(x0, x1, zf, zb, he, hr, paso) {
    cuad([x0, he, zf], [x1, he, zf], [x1, hr, ZR], [x0, hr, ZR], 'liso', TEJA);
    cuad([x0, he, zb], [x1, he, zb], [x1, hr, ZR], [x0, hr, ZR], 'liso', TEJA);
    const n = Math.floor((x1 - x0) / paso);
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, b = a + w * 0.45;
      cuad([a, he + 0.03, zf], [b, he + 0.03, zf], [b, hr + 0.03, ZR], [a, hr + 0.03, ZR], 'liso', TEJA2);
      cuad([a, he + 0.03, zb], [b, he + 0.03, zb], [b, hr + 0.03, ZR], [a, hr + 0.03, ZR], 'liso', TEJA2);
    }
    // eave edges and ridge cap
    caja(x0, x1, he - 0.05, he + 0.03, zf, zf + 0.05, 'liso', TEJA);
    caja(x0, x1, he - 0.05, he + 0.03, zb - 0.05, zb, 'liso', TEJA);
    caja(x0, x1, hr - 0.05, hr + 0.08, ZR - 0.14, ZR + 0.14, 'liso', TEJA2);
  }
  function hastial(x, z0, z1, he, hr) {
    cuad([x, he, z0], [x, hr, ZR], [x, he, z1], [x, he, (z0 + z1) / 2], 'concreto', BL);
  }
  tejado(XM - 0.2, XD + 0.03, 2.35, 19.42, HE, HR, 0.24);
  hastial(XM, 2.9, ZB, HE, HR);
  hastial(XD, 2.9, ZB, HE, HR);
  tejado(0.02, XM, 4.1, 19.42, 4.7, 5.5, 0.24);
  hastial(0.1, ZW, ZB, 4.7, 5.5);

  // rafter ends under the eaves
  for (let x = XM + 0.1; x < XD - 0.1; x += 0.6) {
    caja(x, x + 0.1, HE - 0.13, HE + 0.01, 2.42, x > XP - 0.1 ? ZP : ZG, 'liso', BL2);
    caja(x, x + 0.1, HE - 0.13, HE + 0.01, ZB, 19.36, 'liso', BL2);
  }
  for (let x = 0.3; x < XM - 0.1; x += 0.6) {
    caja(x, x + 0.1, 4.57, 4.71, 4.16, ZW, 'liso', BL2);
  }

  // ---------- red corrugated canopy between floors ----------
  function alero(x0, x1, yb, zb, yf, zf) {
    cuad([x0, yf, zf], [x1, yf, zf], [x1, yb, zb], [x0, yb, zb], 'liso', ROJO);
    const n = Math.round((x1 - x0) / 0.2), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, b = a + w * 0.35;
      cuad([a, yf + 0.03, zf], [b, yf + 0.03, zf], [b, yb + 0.03, zb], [a, yb + 0.03, zb], 'liso', ROJO2);
    }
    caja(x0, x1, yf - 0.05, yf + 0.03, zf, zf + 0.04, 'liso', ROJO);
  }
  alero(XM - 0.35, XP, 3.5, ZG, 2.9, 2.35);
  alero(XP, XD, 3.2, ZP, 2.9, 2.35);
  // canopy side closure
  cuad([XM - 0.35, 2.87, 2.35], [XM - 0.35, 3.5, ZG], [XM - 0.35, 3.42, ZG], [XM - 0.35, 2.84, 2.4], 'liso', ROJO2);
  caja(XM - 0.35, XM, 2.75, 3.5, ZG, ZW, 'concreto', BL);
  // canopy joists
  for (let x = XM - 0.2; x < XD - 0.1; x += 0.6) {
    caja(x, x + 0.09, 2.74, 2.88, 2.42, ZG, 'liso', BL2);
  }

  // ---------- louvre helper ----------
  function persiana(x0, x1, y0, y1, z, paso) {
    caja(x0, x1, y0, y1, z - 0.04, z, 'metal', VERDE);
    const n = Math.round((y1 - y0 - 0.12) / paso), h = (y1 - y0 - 0.12) / n;
    for (let i = 0; i < n; i++) {
      const y = y0 + 0.06 + i * h;
      inclinado(x0 + 0.06, x1 - 0.06, y, z - 0.085, y + h * 0.7, z - 0.045, 'metal', VERDE2);
    }
    caja(x0, x0 + 0.06, y0, y1, z - 0.09, z - 0.04, 'metal', VERDE);
    caja(x1 - 0.06, x1, y0, y1, z - 0.09, z - 0.04, 'metal', VERDE);
  }

  // ---------- upper floor: big window with louvred ends ----------
  persiana(7.72, 8.36, 4.28, 5.65, ZP, 0.085);
  ventana('frente', 8.36, 11.9, 4.28, 5.65, ZP, {vidrio: 0xc3d0c9, marco: VERDE, grosor: 0.07, saliente: 0.08});
  persiana(11.9, 12.55, 4.28, 5.65, ZP, 0.085);
  caja(7.62, 12.65, 5.65, 5.71, ZP - 0.1, ZP, 'metal', VERDE);
  caja(7.3, 12.62, 4.17, 4.28, ZP - 0.16, ZP, 'concreto', REPISA);

  // upper floor, recessed left: long low dark window
  ventana('frente', 5.05, 6.05, 5.02, 5.5, ZG, {vidrio: 0x3a4347, marco: OSC, grosor: 0.05, nx: 2});
  persiana(6.05, 6.55, 5.02, 5.5, ZG, 0.08);
  ventana('frente', 6.55, 7.17, 5.02, 5.5, ZG, {vidrio: 0x3a4347, marco: OSC, grosor: 0.05});
  caja(5.0, 7.2, 4.94, 5.02, ZG - 0.1, ZG, 'concreto', REPISA);

  // ---------- ground floor: entrance behind white diamond grille ----------
  const gx0 = 4.88, gx1 = 7.6, gy0 = 0.05, gy1 = 2.55, gz = ZG - 0.17;
  ventana('frente', gx0, 5.55, gy0, gy1, ZG, {vidrio: 0x54615e, marco: REJA, grosor: 0.05, ny: 3});
  persiana(5.55, 6.25, gy0, 2.1, ZG, 0.12);
  persiana(6.25, 6.95, gy0, 2.1, ZG, 0.12);
  ventana('frente', 5.55, 6.95, 2.1, gy1, ZG, {vidrio: 0x54615e, marco: REJA, grosor: 0.05, nx: 2});
  ventana('frente', 6.95, gx1, gy0, gy1, ZG, {vidrio: 0x54615e, marco: REJA, grosor: 0.05, ny: 3});
  const postes = [gx0, 5.53, 6.22, 6.91, gx1 - 0.05];
  for (const x of postes) caja(x, x + 0.05, 0, gy1, gz - 0.02, ZG, 'metal', REJA);
  for (const y of [gy0, 2.1, gy1 - 0.05]) caja(gx0, gx1, y, y + 0.05, gz - 0.02, gz + 0.03, 'metal', REJA);
  rejilla(gx0 + 0.03, gx1 - 0.03, gy0 + 0.03, 2.12, 12, 5, (a, b, c, d) => {
    const t = 0.014;
    cuad([a - t, c, gz], [a + t, c, gz], [b + t, d, gz], [b - t, d, gz], 'metal', REJA);
    cuad([b - t, c, gz], [b + t, c, gz], [a + t, d, gz], [a - t, d, gz], 'metal', REJA);
  }, {margenX: 0, margenY: 0});
  for (let x = gx0 + 0.17; x < gx1 - 0.1; x += 0.17) {
    caja(x, x + 0.018, 2.12, gy1 - 0.02, gz - 0.01, gz + 0.01, 'metal', REJA);
  }

  // ---------- ground floor: dark green louvred garage door ----------
  caja(9.6, 12.6, 0, 2.62, ZG - 0.05, ZG, 'metal', 0x10201d);
  persiana(9.68, 11.08, 0.04, 2.0, ZG - 0.05, 0.1);
  persiana(11.12, 12.52, 0.04, 2.0, ZG - 0.05, 0.1);
  persiana(9.68, 11.08, 2.04, 2.56, ZG - 0.05, 0.1);
  persiana(11.12, 12.52, 2.04, 2.56, ZG - 0.05, 0.1);
  caja(10.08, 10.66, 2.42, 2.53, ZG - 0.17, ZG - 0.05, 'liso', 0xa08a35);

  // ---------- low left wing (mostly hidden by the tree) ----------
  ventana('frente', 1.0, 3.6, 0.95, 2.2, ZW, {vidrio: 0x5c6b6c, marco: VERDE, nx: 4});
  caja(0.9, 3.7, 0.86, 0.95, ZW - 0.12, ZW, 'concreto', REPISA);
  ventana('frente', 1.3, 3.3, 3.4, 4.2, ZW, {vidrio: 0x5c6b6c, marco: VERDE, nx: 3});
  caja(1.2, 3.4, 3.32, 3.4, ZW - 0.1, ZW, 'concreto', REPISA);

  // ---------- back facade ----------
  for (const x of [5.6, 8.3, 11.0]) {
    ventana('fondo', x, x + 1.6, 4.0, 5.3, ZB, {vidrio: 0x5c6b6c, marco: VERDE, nx: 2});
    caja(x - 0.08, x + 1.68, 3.92, 4.0, ZB, ZB + 0.1, 'concreto', REPISA);
  }
  ventana('fondo', 5.6, 7.2, 1.0, 2.3, ZB, {vidrio: 0x5c6b6c, marco: VERDE, nx: 2});
  ventana('fondo', 8.3, 12.0, 0.08, 2.4, ZB, {vidrio: 0x5c6b6c, marco: VERDE, nx: 4});
  ventana('fondo', 1.4, 3.4, 1.0, 2.3, ZB, {vidrio: 0x5c6b6c, marco: VERDE, nx: 2});

  // ---------- sides: left with small windows, right blank party wall ----------
  // The left wall sits 0.1 m inside the lot, so frames stay within bounds.
  for (const z of [7.2, 11.6, 15.8]) {
    ventana('izq', z, z + 1.3, 3.2, 4.2, 0.1, {vidrio: 0x5c6b6c, marco: VERDE, saliente: 0.05, nx: 2});
  }
}
