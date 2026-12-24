export const medidas = { ancho: 17.4, fondo: 32.1, alto: 20.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xc07a55, LAD2 = 0xad6a48, GRIS = 0x6b6d6b, CONC = 0x9a9a90, NEGRO = 0x1d1f21;
  const PIEDRA = 0x3d4043, VID = 0x5d6d78, VIDO = 0x2b3236, MARCO = 0x8d8a82, VERDE = 0x4f6b34;
  const B = 3.4, H = 2.9, TOP = B + 5 * H;
  const XW = 17.15, XV = 16.7, XC = 15.6, XL = 4.05, ZB = 27.9, ZF = 0.15, ZG = 1.3;

  // horizontal underside, visible from the street
  const bajo = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);
  const losa = (x0, x1, y0, y1, z0, z1, mat, col) => {
    caja(x0, x1, y0, y1, z0, z1, mat, col);
    bajo(x0, x1, z0, z1, y0 - 0.005, mat, col);
  };

  // ---------- MASSING ----------
  caja(XL, XC, B, TOP, ZG, ZB, 'ladrillo', LAD);
  caja(XC, XV, B, B + 3 * H, ZG, ZB, 'ladrillo', LAD);
  // 5th floor: recessed terraces at both ends
  caja(XC, XV, B + 3 * H, B + 4 * H, ZG, 1.9, 'ladrillo', LAD);
  caja(XC, XV, B + 3 * H, B + 4 * H, 4.2, 24.3, 'ladrillo', LAD);
  caja(XC, XV, B + 3 * H, B + 4 * H, 27.3, ZB, 'ladrillo', LAD);
  // 6th floor
  caja(XC, XV, B + 4 * H, TOP, ZG, 24.3, 'ladrillo', LAD);
  caja(XC, XV, B + 4 * H, TOP, 27.3, ZB, 'ladrillo', LAD);
  caja(16.4, XV, B, TOP, 1.02, ZG, 'ladrillo', LAD);
  bajo(XL, 16.35, ZF, 1.7, B - 0.01, 'concreto', CONC);
  bajo(XL, XW, 1.03, ZB, B - 0.015, 'concreto', CONC);

  // ---------- LONG FACADE: brick skin with deep openings ----------
  const G = (a, b, nx) => ({ a, b, s: 0.75, h: 2.6, nx, r: true });
  const P = (a, b) => ({ a, b, s: 1.15, h: 2.45, nx: 2, r: false });
  const V = (a, b) => ({ a, b, bal: true });
  const A = G(2.2, 4.7, 2), BB = G(5.8, 8.3, 2), C = G(9.3, 11.9, 2);
  const ancha = G(19.1, 27.3, 5);
  const pisos = [
    [A, BB, C, P(12.9, 13.85), P(14.8, 15.75), P(17, 17.95), ancha],
    [A, BB, C, P(12.9, 14), G(14.9, 18, 2), ancha],
    [A, BB, C, P(12.9, 14), G(14.9, 18, 2), ancha],
    [V(1.9, 8.5), C, P(15, 16), P(17, 18), V(19.1, 27.3)],
    [V(1.9, 8.5), C, P(13.3, 14.2), G(15.2, 18.1, 2), V(19.1, 27.3)]
  ];
  pisos.forEach((ops, k) => {
    const F = B + k * H;
    let prev = 1.02;
    ops.forEach((o) => {
      caja(XV, XW, F, F + H, prev, o.a, 'ladrillo', LAD);
      prev = o.b;
      if (o.bal) return;
      caja(XV, XW, F, F + o.s, o.a, o.b, 'ladrillo', LAD);
      losa(XV, XW, F + o.h, F + H, o.a, o.b, 'ladrillo', LAD);
      ventana('der', o.a, o.b, F + o.s, F + o.h, XV, { vidrio: k === 0 && o.nx === 5 ? VIDO : VID, marco: MARCO, nx: o.nx, ny: 1 });
      if (o.r) baranda('der', o.a, o.b, F + o.s, 17.1, { alto: 0.38, color: NEGRO, cada: 1.3 });
      // soldier-course lintel
      pano('der', o.a - 0.1, o.b + 0.1, F + o.h, F + o.h + 0.22, XW + 0.008, 'ladrillo', LAD2);
    });
    caja(XV, XW, F, F + H, prev, ZB, 'ladrillo', LAD);
  });
  // brick course over the ground floor
  pano('der', 1.02, ZB, B, B + 0.24, XW + 0.008, 'ladrillo', LAD2);

  // planter in the central column, 5th floor
  const F5 = B + 3 * H, F6 = B + 4 * H;
  caja(XV, 17.26, F5 + 0.65, F5 + 0.95, 9.3, 11.9, 'concreto', 0x6b4a3c);
  caja(16.8, 17.2, F5 + 0.95, F5 + 1.2, 9.4, 11.8, 'liso', VERDE);
  losa(XV, 17.26, F6 + 0.35, F6 + 0.6, 9.3, 11.9, 'concreto', GRIS);

  // end bays, 5th and 6th floors: grey slabs, glazing and terraces
  [F5, F6].forEach((F, i) => {
    [[1.9, 8.5], [19.1, 27.3]].forEach(([a, b], j) => {
      losa(XC, 17.18, F - 0.28, F + 0.02, a, b, 'concreto', GRIS);
      losa(XC, 17.27, F + 0.02, F + 0.3, a, b, 'concreto', GRIS);
      losa(XC, XW, F + 2.5, F + H, a, b, 'concreto', j === 0 && i === 1 ? CONC : GRIS);
      baranda('der', a, b, F + 0.3, 17.2, { alto: 0.8, color: NEGRO, cada: 0.9 });
    });
    // right bay: windows, brick pillar, open terrace
    ventana('der', 19.15, 23.2, F + 0.3, F + 2.5, XV, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
    ventana('der', 24.4, 27.2, F + 0.3, F + 2.5, XC, { vidrio: VIDO, marco: MARCO, nx: 2, ny: 1 });
  });
  ventana('der', 4.3, 8.45, F5 + 0.3, F5 + 2.5, XV, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  ventana('der', 2, 4.1, F5 + 0.3, F5 + 2.5, XC, { vidrio: VIDO, marco: MARCO, nx: 2, ny: 1 });
  ventana('der', 1.95, 8.45, F6 + 0.3, F6 + 2.5, XV, { vidrio: VID, marco: MARCO, nx: 5, ny: 1 });

  // ---------- NARROW MAIN FRONT ----------
  // brick volume, floors 2 to 4
  const YB = B + 3 * H;
  caja(XL, 10, B, YB, 0.55, ZG, 'ladrillo', LAD);
  for (let k = 0; k < 3; k++) {
    const F = B + k * H;
    caja(XL, 4.4, F, F + H, ZF, 0.55, 'ladrillo', LAD);
    caja(8, 10, F, F + H, ZF, 0.55, 'ladrillo', LAD);
    caja(4.4, 8, F, F + 0.75, ZF, 0.55, 'ladrillo', LAD);
    losa(4.4, 8, F + 2.6, F + H, ZF, 0.55, 'ladrillo', LAD);
    ventana('frente', 4.4, 8, F + 0.75, F + 2.6, 0.55, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    baranda('frente', 4.4, 8, F + 0.75, 0.22, { alto: 0.38, color: NEGRO, cada: 1.2 });
    // stacked balconies next to the corner pier
    losa(10, 16.35, F - (k ? 0.25 : 0), F + 0.35, ZF, ZG, 'concreto', k ? GRIS : CONC);
    ventana('frente', 10.3, 16.2, F + 0.35, F + 2.6, ZG, { vidrio: VIDO, marco: MARCO, nx: 4, ny: 1 });
    baranda('frente', 10, 16.35, F + 0.35, 0.22, { alto: 0.85, color: NEGRO, cada: 0.7 });
    baranda('der', ZF + 0.07, 1, F + 0.35, 16.28, { alto: 0.85, color: NEGRO, cada: 0.5 });
  }
  // continuous balconies, floors 5 and 6
  [F5, F6].forEach((F, i) => {
    losa(XL, 16.35, F - 0.25, F + 0.05, ZF + 0.12, ZG, 'concreto', GRIS);
    losa(XL, 16.35, F + 0.05, F + 0.35, ZF, ZG, 'concreto', GRIS);
    if (i === 0) {
      ventana('frente', 4.5, 16.2, F + 0.35, F + 2.6, ZG, { vidrio: VID, marco: MARCO, nx: 8, ny: 1 });
    } else {
      pano('frente', XL, 9, F + 0.35, F + 2.6, ZG - 0.01, 'concreto', CONC);
      ventana('frente', 6, 7.6, F + 0.9, F + 2.4, ZG - 0.02, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
      ventana('frente', 9.2, 16.2, F + 0.35, F + 2.6, ZG, { vidrio: VIDO, marco: MARCO, nx: 5, ny: 1 });
    }
    baranda('frente', XL, 16.35, F + 0.35, 0.22, { alto: 0.85, color: NEGRO, cada: 0.8 });
    baranda('der', ZF + 0.07, 1, F + 0.35, 16.28, { alto: 0.85, color: NEGRO, cada: 0.5 });
  });
  losa(XL, 16.35, TOP - 0.3, TOP + 0.4, ZF + 0.1, ZG, 'ladrillo', LAD);

  // ---------- GROUND FLOOR ----------
  const XE = 15.2, XG = 16.2;
  caja(XL, XE, 0, B, 1.7, 8.6, 'ladrillo', LAD);
  caja(XL, XG, 0, B, 8.6, ZB, 'ladrillo', LAD);
  caja(XG, XW, 0, B, 27.3, ZB, 'ladrillo', LAD);
  // round corner column
  const N = 12, cx = 16.65, cz = 1.6, R = 0.27;
  for (let i = 0; i < N; i++) {
    const t0 = i * 2 * Math.PI / N, t1 = (i + 1) * 2 * Math.PI / N;
    const xa = cx + R * Math.cos(t0), za = cz + R * Math.sin(t0);
    const xb = cx + R * Math.cos(t1), zb = cz + R * Math.sin(t1);
    cuad([xa, 0, za], [xb, 0, zb], [xb, B, zb], [xa, B, za], 'liso', NEGRO);
  }
  // front, ground level
  ventana('frente', 10.6, 14.6, 1.1, 3.1, 1.7, { vidrio: VIDO, marco: NEGRO, nx: 3, ny: 1 });
  ventana('frente', 5, 6.6, 1.4, 2.7, 1.7, { vidrio: VIDO, marco: NEGRO, nx: 1, ny: 6 });
  caja(XL, XE, 0.85, 1.03, 1.65, 1.72, 'liso', NEGRO);
  // lobby windows and entrance
  ventana('der', 2.6, 4.2, 1.05, 3.15, XE, { vidrio: VIDO, marco: NEGRO, nx: 1, ny: 2 });
  ventana('der', 4.75, 5.5, 1.05, 3.15, XE, { vidrio: VIDO, marco: NEGRO, nx: 1, ny: 2 });
  ventana('der', 6.3, 8.1, 1.02, 3.2, XE, { vidrio: VIDO, marco: NEGRO, nx: 2, ny: 1, grosor: 0.1 });
  caja(XE, XE + 0.12, 1.9, 2.2, 7.05, 7.12, 'metal', 0xb8b8b4);
  caja(XE, XE + 0.03, 1.03, 1.2, 1.7, 6.25, 'liso', NEGRO);
  // dark stone stairs
  for (let i = 0; i < 6; i++) {
    const x1 = 17.25 - i * 0.27, y1 = (i + 1) * 0.17;
    caja(XE, x1, i * 0.17, y1 - 0.05, 4.4 + i * 0.1, 8.6, 'concreto', 0x55585a);
    caja(XE, x1 + 0.03, y1 - 0.05, y1, 4.38 + i * 0.1, 8.6, 'concreto', PIEDRA);
  }
  // sign
  caja(XG, XG + 0.04, 1.45, 2.5, 8.75, 10.55, 'metal', 0x777b7a);
  aviso('der', 8.8, 10.5, 1.5, 2.45, XG + 0.05, 'ENTREPARQUES 93', { fondo: 0x777b7a, tinta: 0xf0f0ea });
  // ground-floor windows between brick piers
  ventana('der', 10.8, 13.9, 1.35, 3.2, XG, { vidrio: VIDO, marco: NEGRO, nx: 2, ny: 1 });
  ventana('der', 15.3, 18.1, 1.35, 3.2, XG, { vidrio: VIDO, marco: NEGRO, nx: 2, ny: 1 });
  [[10.55, 10.78], [13.95, 15.25], [18.15, 19.05]].forEach(([a, b]) =>
    caja(XG, XG + 0.25, 0, B, a, b, 'ladrillo', LAD));
  caja(XG, XG + 0.28, 1.1, 1.25, 13.95, 19.05, 'liso', NEGRO);
  // terraced stone planters
  caja(XG, 17.25, 0, 0.35, 8.6, 18.8, 'concreto', PIEDRA);
  caja(XG, 16.95, 0.35, 0.62, 8.6, 18.5, 'concreto', 0x55585a);
  caja(XG, 16.65, 0.62, 0.9, 8.6, 18.2, 'concreto', PIEDRA);
  techo(16.98, 17.2, 8.7, 18.7, 0.37, 'liso', VERDE);
  techo(16.68, 16.9, 8.7, 18.4, 0.64, 'liso', VERDE);
  techo(XG + 0.3, 16.6, 8.7, 18.1, 0.92, 'liso', VERDE);

  // black louvred garage gate
  const g0 = 19.1, g1 = 27.3, gw = (g1 - g0) / 4;
  pano('der', g0, g1, 0, B, XG + 0.02, 'metal', 0x141618);
  rejilla(g0, g1, 0.12, 3.25, 4, 18, (a, b, y0, y1) => {
    caja(XG, XG + 0.09, y0, y1, a, b, 'metal', 0x26292c);
  }, { margenX: 0.08, margenY: 0.03 });
  for (let i = 0; i <= 4; i++) {
    const c = Math.min(g1 - 0.06, Math.max(g0 + 0.06, g0 + i * gw));
    caja(XG, XG + 0.15, 0, B, c - 0.06, c + 0.06, 'metal', NEGRO);
  }
  [0.06, 2.1, 3.3].forEach((y) => caja(XG, XG + 0.13, y - 0.06, y + 0.06, g0, g1, 'metal', NEGRO));

  // ---------- LOW LEFT WING WITH TERRACE ----------
  const YL = 4.2;
  caja(0.06, XL, 0, YL, 1.28, 26, 'ladrillo', LAD);
  ventana('frente', 1.4, 2.8, 1.4, 2.7, 1.28, { vidrio: VIDO, marco: NEGRO, nx: 1, ny: 6 });
  pano('frente', 0.06, XL, 0.55, 0.85, 1.27, 'liso', NEGRO);
  techo(0.2, 3.9, 1.45, 25.8, YL + 0.02, 'concreto', 0x9c8f80);
  baranda('frente', 0.1, 4, YL, 1.35, { alto: 0.95, color: NEGRO, cada: 0.6 });
  baranda('izq', 1.35, 25.95, YL, 0.14, { alto: 0.95, color: NEGRO, cada: 1.2 });

  // left side above the terrace
  for (let k = 0; k < 5; k++) {
    const F = B + k * H;
    [[3.5, 6], [8.5, 9.5], [12, 14.5], [17, 18], [21, 23.5]].forEach(([a, b]) => {
      const grande = b - a > 1.5;
      ventana('izq', a, b, F + (grande ? 0.95 : 1.2), F + 2.55, XL, { vidrio: VID, marco: MARCO, nx: grande ? 2 : 1, ny: 1 });
    });
    // rear facade
    [[4.8, 7.4], [8.6, 9.6], [10.8, 13.4], [14.3, 16.6]].forEach(([a, b]) => {
      const grande = b - a > 1.5;
      ventana('fondo', a, b, F + (grande ? 0.95 : 1.2), F + 2.55, ZB, { vidrio: VID, marco: MARCO, nx: grande ? 2 : 1, ny: 1 });
    });
  }

  // ---------- LOW REAR ANNEX WITH GLASS CANOPY ----------
  const YA = 4.2;
  caja(6.96, 16.24, 0, YA, ZB, 31.94, 'ladrillo', LAD);
  caja(16.0, 16.24, YA, YA + 0.45, ZB, 31.94, 'ladrillo', LAD2);
  caja(6.96, 16.0, YA, YA + 0.45, 31.7, 31.94, 'ladrillo', LAD2);
  caja(XG, 16.27, 1.1, 1.25, ZB, 29.4, 'liso', NEGRO);
  techo(7, 16, 27.95, 31.7, YA + 0.02, 'concreto', 0x9c8f80);
  inclinado(7.2, 16.1, 6.75, 27.92, 5.75, 31.8, 'vidrio', 0x8b9a92);
  cuad([7.2, 6.73, 27.92], [16.1, 6.73, 27.92], [16.1, 5.73, 31.8], [7.2, 5.73, 31.8], 'liso', 0x8c9589);
  for (let i = 0; i < 4; i++) {
    const x = 7.3 + i * 2.9;
    caja(x - 0.04, x + 0.04, YA, 5.78, 31.72, 31.8, 'metal', GRIS);
    caja(x - 0.04, x + 0.04, YA, 6.76, 27.9, 27.98, 'metal', GRIS);
  }
  caja(7.2, 16.1, 5.68, 5.78, 31.72, 31.8, 'metal', GRIS);
  ventana('der', 28.1, 31.6, YA + 0.45, 5.7, 16.1, { vidrio: 0x7d8c88, marco: GRIS, nx: 3, ny: 1 });

  // ---------- ROOF ----------
  techo(XL + 0.2, XW - 0.25, ZG, ZB - 0.2, TOP + 0.02, 'concreto', 0x9b968c);
  const pp = 0.4;
  caja(XW - 0.25, XW, TOP, TOP + pp, 1.02, 8.5, 'concreto', CONC);
  caja(XW - 0.25, XW, TOP, TOP + pp, 8.5, 19.1, 'ladrillo', LAD);
  caja(XW - 0.25, XW, TOP, TOP + pp, 19.1, 27.3, 'concreto', GRIS);
  caja(XW - 0.25, XW, TOP, TOP + pp, 27.3, ZB, 'ladrillo', LAD);
  caja(XL, XL + 0.25, TOP, TOP + pp, ZG, ZB, 'ladrillo', LAD);
  caja(XL, XW, TOP, TOP + pp, ZB - 0.25, ZB, 'ladrillo', LAD);
  caja(16.3, XW, TOP, TOP + pp, 1.02, 1.3, 'ladrillo', LAD);
  const YP = TOP + pp;
  baranda('frente', XL + 0.1, 16.3, YP, 0.4, { alto: 0.85, color: 0xc5cccc, vidrio: 0xa9bcc2 });
  baranda('der', 1.1, 8.8, YP, 17.02, { alto: 0.85, color: 0xc5cccc, vidrio: 0xa9bcc2 });
  baranda('der', 8.8, 19, YP, 17.02, { alto: 0.6, color: 0x9aa3a5, vidrio: 0x7f9096 });
  baranda('izq', 1.4, 27.8, YP, XL + 0.12, { alto: 0.7, color: GRIS, cada: 1.4 });

  // dark slatted canopy over the central terrace
  for (let i = 0; i < 5; i++) {
    const z = 9 + i * 2.4;
    caja(16.6, 16.7, TOP, 19.3, z, z + 0.1, 'metal', NEGRO);
    caja(13.2, 13.3, TOP, 19.3, z, z + 0.1, 'metal', NEGRO);
    caja(13.2, 17, 19.3, 19.42, z, z + 0.1, 'metal', NEGRO);
  }
  for (let i = 0; i < 12; i++) {
    const x = 13.25 + i * 0.32;
    losa(x, x + 0.16, 19.42, 19.5, 8.9, 18.8, 'metal', 0x2c3034);
  }
  // red flowering planter on the parapet
  caja(16.72, 17, TOP, TOP + 0.75, 16.6, 18.2, 'liso', 0x8c3a48);

  // steel and glass pergola over the garage bay
  for (let i = 0; i <= 6; i++) {
    const z = 19.2 + i * 1.33;
    caja(16.92, 17, TOP, 20, z, z + 0.07, 'metal', 0x5c6464);
    caja(13.4, 13.48, TOP, 20, z, z + 0.07, 'metal', 0x5c6464);
    caja(13.4, 17, 19.93, 20, z, z + 0.07, 'metal', 0x5c6464);
  }
  [13.4, 14.6, 15.8, 16.92].forEach((x) =>
    caja(x, x + 0.08, 20, 20.07, 19.2, 27.25, 'metal', 0x5c6464));
  baranda('der', 19.2, 27.25, YP, 17.04, { alto: 0.8, color: 0x7d8686, vidrio: 0xa9bcc2 });

  // stair and lift housing, set back from the street
  caja(6.5, 11.5, TOP, 20.2, 12, 18.5, 'ladrillo', LAD);
  caja(6.4, 11.6, 20.2, 20.4, 11.9, 18.6, 'concreto', CONC);
  ventana('der', 13, 15, TOP + 0.6, TOP + 2, 11.5, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  caja(8, 8.8, TOP, 19.4, 22, 23, 'ladrillo', LAD2);
}
