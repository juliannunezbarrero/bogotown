export const medidas = { ancho: 18, fondo: 35.5, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8614a, LAD2 = 0x98553f, CON = 0xa9a59b, MAR = 0x6d695f, NEG = 0x24272a;
  const CLARO = 0xb9c4c8, CIELO = 0x93a7b6, OSC = 0x343b40, TECHO = 0x8b857b;
  const XI = 3.0, XD = 13.3;          // main block
  const ZF = 0.7, ZB = 0.9, ZP = 1.3; // brick skin, glass plane, recessed ground floor
  const ZT = 32, ZL = 35.3;           // back of tower, back of podium
  const H = 16.8, BASE = 5.2, HA = 6.1;
  const sill = [6.3, 9.0, 11.7, 14.4], AV = 1.5;

  // ---------- main volumes ----------
  caja(XI, XD, 0, BASE, ZP, ZL, 'ladrillo', LAD);
  caja(XI, XD, BASE, H, ZB, ZT, 'ladrillo', LAD);
  techo(XI, XD, ZT, ZL, BASE + 0.02, 'concreto', TECHO);
  // side podiums, one storey
  caja(0, XI, 0, HA, 4.2, ZL, 'ladrillo', LAD);
  caja(XD, 18, 0, HA, ZP, ZL, 'ladrillo', LAD);
  techo(0.2, XI, 4.4, ZL - 0.2, HA + 0.02, 'concreto', TECHO);
  techo(XD, 17.8, 1.5, ZL - 0.2, HA + 0.02, 'concreto', TECHO);

  // ---------- main facade: brick skin with recessed windows ----------
  const col = [[3.5, 6.8, 3, 0], [7.1, 8.5, 2, 1], [8.75, 10.15, 2, 1], [10.45, 13.0, 3, 0]];
  const pilares = [[XI, 3.5], [6.8, 7.1], [8.5, 8.75], [10.15, 10.45], [13.0, XD]];
  for (const [a, b] of pilares) caja(a, b, BASE, H, ZF, ZB, 'ladrillo', LAD);
  col.forEach(([a, b, nx, bajo], c) => {
    let y = BASE;
    for (let f = 0; f < 4; f++) {
      const y0 = sill[f] - (bajo ? 0.45 : 0), y1 = sill[f] + AV;
      caja(a, b, y, y0, ZF, ZB, 'ladrillo', LAD);
      const oscuro = f === 0 && c >= 2;
      const vid = oscuro ? OSC : ((f + c) % 3 === 0 ? CLARO : CIELO);
      ventana('frente', a, b, y0, y1, ZB, {vidrio: vid, marco: MAR, nx, ny: 1, grosor: 0.06, saliente: 0.06});
      if (bajo) {
        caja(a, b, y0 + 0.43, y0 + 0.48, ZB - 0.09, ZB, 'metal', MAR);
        baranda('frente', a + 0.04, b - 0.04, y0, ZB - 0.1, {alto: 0.45, color: 0x77766f, cada: 0.14});
      }
      y = y1;
    }
    caja(a, b, y, H, ZF, ZB, 'ladrillo', LAD);
  });
  // slab edge line under the overhang
  caja(XI, XD, BASE - 0.06, BASE, ZF, ZP, 'concreto', 0x8a7468);

  // ---------- ground floor ----------
  const reja = (a0, a1, y0, y1, p) => {
    const w = a1 - a0, h = y1 - y0, t = 0.018, z = p - 0.07;
    for (let c = 0.3; c < w + h; c += 0.3) {
      const u0 = Math.max(0, c - h), u1 = Math.min(w, c);
      if (u1 - u0 < 0.05) continue;
      const v0 = c - u0, v1 = c - u1;
      cuad([a0 + u0, y0 + v0 - t, z], [a0 + u1, y0 + v1 - t, z], [a0 + u1, y0 + v1 + t, z], [a0 + u0, y0 + v0 + t, z], 'metal', 0xc9c8c0);
      cuad([a1 - u0, y0 + v0 - t, z], [a1 - u1, y0 + v1 - t, z], [a1 - u1, y0 + v1 + t, z], [a1 - u0, y0 + v0 + t, z], 'metal', 0xc9c8c0);
    }
  };
  col.forEach(([a, b, nx, bajo], c) => {
    const y0 = bajo ? 2.9 : 3.4;
    ventana('frente', a, b, y0, 4.95, ZP, {vidrio: 0xb4bebf, marco: MAR, nx, ny: 1});
    if (bajo) caja(a, b, 3.36, 3.42, ZP - 0.07, ZP, 'metal', MAR);
    // venetian blinds
    if (c < 2) for (let y = 3.62; y < 4.85; y += 0.2) pano('frente', a + 0.08, b - 0.08, y, y + 0.025, ZP - 0.065, 'liso', 0x8f9998);
    if (c > 1) reja(a, b, y0, 4.95, ZP);
  });
  // garage door, dark green
  caja(5.4, 8.6, 0, 2.1, ZP - 0.05, ZP, 'metal', 0x1d3529);
  for (let x = 5.5; x < 8.6; x += 0.2) caja(x, x + 0.04, 0.05, 2.05, ZP - 0.08, ZP - 0.05, 'metal', 0x162a20);
  caja(5.3, 8.7, 2.1, 2.2, ZP - 0.1, ZP, 'concreto', 0x6f4a3d);
  // small sign beside the garage and downpipe at the corner
  aviso('frente', 6.75, 7.05, 2.4, 2.85, ZP - 0.03, 'P', {fondo: 0xe8e6e0, tinta: 0xb02a2a});
  caja(XD - 0.05, XD + 0.05, 0, BASE, ZP - 0.1, ZP, 'metal', 0x4d3a34);

  // right annex with latticed window
  ventana('frente', 13.75, 17.3, 3.2, 5.0, ZP, {vidrio: 0x7d878a, marco: 0xa3a199, nx: 3, ny: 2});
  reja(13.75, 17.3, 3.2, 5.0, ZP);
  caja(XD, 18, HA, HA + 0.1, ZP, ZP + 0.25, 'concreto', CON);
  caja(17.75, 18, HA, HA + 0.1, ZP + 0.25, ZL, 'concreto', CON);
  baranda('der', 1.6, 34.5, HA + 0.1, 17.88, {alto: 1.2, color: 0x2f3230, cada: 0.35});
  caja(17.35, 17.55, 5.55, 5.7, ZP - 0.2, ZP, 'metal', 0xd5d5d0);

  // ---------- entrance (left) ----------
  const ZE = 3.0, PISO = 1.62;
  caja(0, XI, 0, PISO, ZE, 4.2, 'ladrillo', LAD2);
  caja(0, 0.45, PISO, HA, ZE, 4.2, 'ladrillo', LAD);
  caja(0.45, XI, 4.75, HA, ZE, 4.2, 'ladrillo', LAD);
  caja(0.45, 0.9, PISO, 2.6, ZE, ZE + 0.25, 'ladrillo', LAD);
  caja(2.4, XI, PISO, 2.6, ZE, ZE + 0.25, 'ladrillo', LAD);
  caja(0.45, 0.9, 2.6, 2.68, ZE - 0.03, ZE + 0.28, 'concreto', CON);
  caja(2.4, XI, 2.6, 2.68, ZE - 0.03, ZE + 0.28, 'concreto', CON);
  baranda('frente', 0.45, 0.9, 2.68, ZE + 0.12, {alto: 2.07, color: NEG, cada: 0.12});
  baranda('frente', 2.4, XI, 2.68, ZE + 0.12, {alto: 2.07, color: NEG, cada: 0.12});
  ventana('frente', 0.5, 2.95, PISO, 4.7, 4.2, {vidrio: 0x2c3234, marco: NEG, nx: 3, ny: 1});
  caja(0, XI, HA, HA + 0.1, ZE, ZE + 0.25, 'concreto', CON);
  caja(0, 0.25, HA, HA + 0.1, ZE + 0.25, ZL, 'concreto', CON);
  aviso('frente', 0.85, 2.55, 5.45, 5.8, ZE - 0.03, 'CALLE 92', {fondo: LAD, tinta: 0x1e1a18});
  aviso('frente', 0.85, 2.55, 5.02, 5.37, ZE - 0.03, 'Nº19C-44', {fondo: LAD, tinta: 0x1e1a18});
  // steps
  for (let i = 0; i < 9; i++) {
    const z0 = 0.65 + i * 0.26;
    caja(0.9, 2.4, 0, 0.18 * (i + 1), z0, i === 8 ? ZE : z0 + 0.26, 'ladrillo', i % 2 ? 0x6b4138 : 0x744840);
  }
  // stepped side walls with concrete caps
  for (let i = 0; i < 3; i++) {
    const z0 = 0.65 + i * 0.78, z1 = i === 2 ? ZE : z0 + 0.78, h = 1.0 + i * 0.55;
    for (const x of [0.68, 2.4]) {
      caja(x, x + 0.22, 0, h, z0, z1, 'ladrillo', LAD);
      caja(x - 0.02, x + 0.24, h, h + 0.07, z0, z1, 'concreto', CON);
    }
  }

  // ---------- lateral bays ----------
  const bahias = [[6, 14, 15.0, 1.7], [22, 31, 15.8, 1.4]];
  for (const [z0, z1, xd, xi] of bahias) {
    caja(XD, xd, HA, H - 0.2, z0, z1, 'ladrillo', LAD);
    caja(xi, XI, HA, H - 0.2, z0, z1, 'ladrillo', LAD);
    techo(XD, xd, z0, z1, H - 0.18, 'concreto', TECHO);
    techo(xi, XI, z0, z1, H - 0.18, 'concreto', TECHO);
    for (let f = 0; f < 4; f++) {
      const a = sill[f] + (f === 0 ? 0.1 : 0), b = sill[f] + AV;
      const vid = f === 0 ? 0x8d9694 : (f % 2 ? CIELO : CLARO);
      const o = {vidrio: vid, marco: MAR, nx: 5, ny: 1};
      const e = {vidrio: vid, marco: MAR, nx: 1, ny: 1};
      ventana('der', z0 + 0.03, z1 - 0.5, a, b, xd, o);
      ventana('izq', z0 + 0.03, z1 - 0.5, a, b, xi, o);
      // glass wrapping the front corner
      ventana('frente', xd - 0.75, xd - 0.03, a, b, z0, e);
      ventana('frente', xi + 0.03, xi + 0.7, a, b, z0, e);
      // projecting sills
      caja(xd, xd + 0.08, a - 0.1, a, z0, z1 - 0.4, 'ladrillo', LAD2);
      caja(xi - 0.08, xi, a - 0.1, a, z0, z1 - 0.4, 'ladrillo', LAD2);
    }
  }
  // service / stair towers between the bays
  caja(XD, 14.6, HA, 17.4, 17, 20, 'ladrillo', LAD);
  caja(2.0, XI, HA, 17.4, 17, 20, 'ladrillo', LAD);
  caja(XI, XD, H, 17.4, 17, 20, 'ladrillo', LAD);
  caja(1.95, 14.65, 17.4, 17.5, 16.95, 20.05, 'concreto', CON);
  for (let f = 0; f < 4; f++) {
    const a = sill[f], b = a + AV;
    const o = {vidrio: 0x6f7f88, marco: MAR, nx: 2, ny: 1};
    const p = {vidrio: 0x55636b, marco: MAR, nx: 1, ny: 1};
    ventana('der', 14.7, 16.3, a, b, XD, o);
    ventana('izq', 14.7, 16.3, a, b, XI, o);
    ventana('der', 18.0, 19.0, a + 0.7, b, 14.6, p);
    ventana('izq', 18.0, 19.0, a + 0.7, b, 2.0, p);
    ventana('der', 20.4, 21.6, a + 0.3, b, XD, p);
    ventana('izq', 20.4, 21.6, a + 0.3, b, XI, p);
  }

  // ---------- back facade ----------
  for (let f = 0; f < 4; f++) {
    for (const [a, b, nx] of col) {
      ventana('fondo', a, b, sill[f], sill[f] + AV, ZT, {vidrio: f % 2 ? CLARO : CIELO, marco: MAR, nx, ny: 1});
    }
  }
  for (const [a, b] of [[0.8, 3.2], [4.6, 7.6], [10.2, 13.2], [14.6, 17.2]]) {
    ventana('fondo', a, b, 2.6, 4.4, ZL, {vidrio: 0x8b989d, marco: MAR, nx: 3, ny: 1});
  }

  // ---------- roof ----------
  techo(XI + 0.2, XD - 0.2, ZB, ZT - 0.2, H + 0.02, 'concreto', TECHO);
  caja(XI, XD, H, H + 0.08, ZF, ZF + 0.25, 'concreto', 0x94705f);
  caja(XI, XI + 0.22, H, H + 0.08, ZF + 0.25, 17, 'concreto', 0x94705f);
  caja(XD - 0.22, XD, H, H + 0.08, 6.6, 17, 'concreto', 0x94705f);
  caja(XI, XI + 0.22, H, H + 0.08, 20, ZT, 'concreto', 0x94705f);
  caja(XD - 0.22, XD, H, H + 0.08, 20, ZT, 'concreto', 0x94705f);
  caja(XI + 0.22, XD - 0.22, H, H + 0.08, ZT - 0.22, ZT, 'concreto', 0x94705f);
  baranda('frente', XI + 0.1, 10.6, H + 0.08, ZF + 0.12, {alto: 0.5, color: 0x33363a, cada: 1.2});
  baranda('izq', ZF + 0.12, 16.9, H + 0.08, XI + 0.1, {alto: 0.5, color: 0x33363a, cada: 1.2});

  // raised brick volume on the right corner, with sloped shoulders
  const PX = 10.6, PY = 18.2, S0 = 2.6, S1 = 5.0, S2 = 6.6;
  caja(PX, XD, H, PY, S0, S1, 'ladrillo', LAD);
  techo(PX, XD, S0, S1, PY + 0.02, 'concreto', TECHO);
  ventana('frente', 11.2, 12.2, 17.3, 17.85, S0, {vidrio: 0x5c6a72, marco: MAR, nx: 2, ny: 1});
  for (const x of [XD, XD - 0.25]) {
    cuad([x, H, ZF], [x, H, S0], [x, PY, S0], [x, H + 0.1, ZF], 'ladrillo', LAD);
  }
  inclinado(XD - 0.25, XD, H + 0.1, ZF, PY, S0, 'concreto', 0x94705f);
  for (const x of [XD, PX]) {
    cuad([x, H, S1], [x, H, S2], [x, H + 0.1, S2], [x, PY, S1], 'ladrillo', LAD);
  }
  cuad([PX, PY, S1], [XD, PY, S1], [XD, H + 0.1, S2], [PX, H + 0.1, S2], 'ladrillo', LAD2);
  cuad([PX, H, S2], [XD, H, S2], [XD, H + 0.1, S2], [PX, H + 0.1, S2], 'ladrillo', LAD2);
}
