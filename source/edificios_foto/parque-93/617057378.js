export const medidas = { ancho: 38.3, fondo: 32.4, alto: 27.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 38.3, H = 3.05;
  const BR = 0xc4a27c, BR2 = 0xb8946e, CLARO = 0xd0b18b, PISO = 0x9c8468;
  const VID = 0x6f7f88, VOSC = 0x3d474c, PERSIANA = 0xb9c4c2;
  const MARCO = 0x4a4540, MADERA = 0x4a2a20, TUBO = 0x9a958a, REJA = 0x4d4f48;
  const FL = k => k === 1 ? 0 : 3.3 + (k - 2) * H; // floor level of storey k
  const ROOF = FL(9);
  const ZW = 2.6, ZB = 30, ZC = 1.7;
  const BX = 13.2; // width of each balcony wing
  const mir = (m, a, b) => m ? [W - b, W - a] : [a, b];

  // ---------- main mass ----------
  caja(0, W, 0, ROOF, ZW, ZB, 'ladrillo', BR);

  // ---------- brick balcony tray, front ----------
  function bandeja(x0, x1, y, z0, z1) {
    caja(x0, x1, y - 0.35, y, z0, z1, 'ladrillo', BR);
    caja(x0, x1, y, y + 0.95, z0, z0 + 0.25, 'ladrillo', BR);
    caja(x0, x0 + 0.25, y, y + 0.95, z0 + 0.25, z1, 'ladrillo', BR);
    caja(x1 - 0.25, x1, y, y + 0.95, z0 + 0.25, z1, 'ladrillo', BR);
    // soldier courses along the top and bottom edges
    pano('frente', x0, x1, y + 0.83, y + 0.95, z0 - 0.012, 'ladrillo', CLARO);
    pano('frente', x0, x1, y - 0.35, y - 0.25, z0 - 0.012, 'ladrillo', BR2);
  }
  function tubos(x0, x1, y, z) {
    const n = Math.round((x1 - x0) / 1.7);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.04) * i / n;
      caja(x, x + 0.04, y, y + 0.42, z, z + 0.04, 'metal', TUBO);
    }
    caja(x0, x1, y + 0.18, y + 0.22, z, z + 0.04, 'metal', TUBO);
    caja(x0, x1, y + 0.40, y + 0.46, z - 0.01, z + 0.05, 'metal', TUBO);
  }

  // ---------- balcony wings, storeys 2 to 6 ----------
  for (let m = 0; m < 2; m++) {
    for (let k = 2; k <= 6; k++) {
      const y = FL(k), b = mir(m, 0, BX);
      bandeja(b[0], b[1], y, 0, ZW);
      if (k <= 3) tubos(b[0] + 0.1, b[1] - 0.1, y + 0.95, 0.1);
      else baranda('frente', b[0] + 0.1, b[1] - 0.1, y + 0.95, 0.12, {alto: 0.75, color: TUBO, vidrio: 0x9fb0bd});
    }
    // walls behind the balconies
    for (let k = 2; k <= 8; k++) {
      const y = FL(k);
      if (k === 2) {
        // alternating glass and sliding timber screens
        const vs = [[1.5, 3.95], [6.35, 8.75]], ms = [[3.95, 6.35], [8.75, 11.4]];
        for (const v of vs) {
          const q = mir(m, v[0], v[1]);
          ventana('frente', q[0], q[1], y + 0.05, y + 2.5, ZW, {vidrio: PERSIANA, marco: MARCO});
        }
        for (const v of ms) {
          const q = mir(m, v[0], v[1]);
          caja(q[0], q[1], y, y + 2.55, ZW - 0.14, ZW, 'liso', MADERA);
          const n = 10;
          for (let i = 1; i < n; i++) {
            const x = q[0] + (q[1] - q[0]) * i / n;
            pano('frente', x - 0.015, x + 0.015, y, y + 2.55, ZW - 0.15, 'liso', 0x2e1913);
          }
        }
      } else {
        const q = mir(m, 1.3, 11);
        ventana('frente', q[0], q[1], y + 0.05, y + 2.5, ZW, {vidrio: k === 3 ? VOSC : VID, marco: MARCO, nx: k === 3 ? 4 : 5});
      }
    }
    // ground floor, in the shade of the first balcony
    const g = mir(m, 4, 10.3);
    ventana('frente', g[0], g[1], 0.15, 2.6, ZW, {vidrio: VOSC, marco: 0x35302b, nx: 4});
    const p = mir(m, 11.5, BX);
    caja(p[0], p[1], 0, FL(2) - 0.35, 1.2, ZW, 'ladrillo', BR);
    const l = mir(m, 0, 3.7);
    caja(l[0], l[1], 0, FL(2) - 0.35, 1.9, ZW, 'ladrillo', BR);
  }

  // ---------- central wall with deep recessed openings ----------
  const TOPC = FL(7) - 0.35;
  const huecos = [[13.8, 15.5], [17.4, 20.9], [22.8, 24.5]];
  const pilares = [[BX, 13.8], [15.5, 17.4], [20.9, 22.8], [24.5, W - BX]];
  for (const q of pilares) caja(q[0], q[1], 0, TOPC, ZC, ZW, 'ladrillo', BR);
  for (let h = 0; h < 3; h++) {
    const a = huecos[h][0], b = huecos[h][1];
    for (let k = 1; k <= 6; k++) {
      const y = FL(k), t = y + (k === 1 ? 2.6 : 2.3);
      caja(a, b, t, k === 6 ? TOPC : FL(k + 1), ZC, ZW, 'ladrillo', BR);
      if (k === 1) {
        if (h === 1) {
          // timber entrance doors with glass sidelights
          caja(a + 0.6, b - 0.6, 0, t, ZW - 0.14, ZW, 'liso', MADERA);
          for (let i = 1; i < 8; i++) {
            const x = a + 0.6 + (b - a - 1.2) * i / 8;
            pano('frente', x - 0.015, x + 0.015, 0, t, ZW - 0.15, 'liso', 0x2a1510);
          }
          const c = (a + b) / 2;
          caja(c - 0.14, c - 0.09, 0.8, 1.7, ZW - 0.2, ZW - 0.14, 'metal', TUBO);
          caja(c + 0.09, c + 0.14, 0.8, 1.7, ZW - 0.2, ZW - 0.14, 'metal', TUBO);
          ventana('frente', a, a + 0.6, 0.05, t, ZW, {vidrio: VOSC, marco: MARCO});
          ventana('frente', b - 0.6, b, 0.05, t, ZW, {vidrio: VOSC, marco: MARCO});
        } else {
          ventana('frente', a, b, 0.05, t, ZW, {vidrio: VOSC, marco: MARCO});
        }
      } else {
        ventana('frente', a, b, y + 0.02, t, ZW, {vidrio: h === 1 ? PERSIANA : VID, marco: MARCO, nx: h === 1 ? 2 : 1});
        baranda('frente', a, b, y, ZC + 0.08, {alto: 0.85, color: REJA, cada: 0.16});
      }
    }
  }
  // central glazing on the top two storeys
  for (let k = 7; k <= 8; k++)
    ventana('frente', 14, W - 14, FL(k) + 0.05, FL(k) + 2.5, ZW, {vidrio: VID, marco: MARCO, nx: 5});

  // ---------- continuous top bands ----------
  bandeja(0, W, FL(7), 0, ZW);
  baranda('frente', 0.1, W - 0.1, FL(7) + 0.95, 0.12, {alto: 0.75, color: TUBO, vidrio: 0x9fb0bd});
  bandeja(0, W, FL(8), 0.9, ZW);
  baranda('frente', 0.1, W - 0.1, FL(8) + 0.95, 1.02, {alto: 0.6, color: TUBO, vidrio: 0x9fb0bd});
  // brick fins dividing the upper terraces
  for (const x of [BX - 0.2, W - BX - 0.2]) {
    caja(x, x + 0.4, FL(7), FL(8) - 0.35, 0.9, ZW, 'ladrillo', BR);
    caja(x, x + 0.4, FL(8), ROOF - 0.35, 1.5, ZW, 'ladrillo', BR);
  }

  // ---------- roof ----------
  caja(0, W, ROOF - 0.35, ROOF + 0.85, 1.5, ZW, 'ladrillo', BR);
  pano('frente', 0, W, ROOF + 0.73, ROOF + 0.85, 1.488, 'ladrillo', CLARO);
  caja(0, 0.25, ROOF, ROOF + 0.85, ZW, ZB, 'ladrillo', BR);
  caja(W - 0.25, W, ROOF, ROOF + 0.85, ZW, ZB, 'ladrillo', BR);
  caja(0.25, W - 0.25, ROOF, ROOF + 0.85, ZB - 0.25, ZB, 'ladrillo', BR);
  techo(0.25, W - 0.25, ZW, ZB - 0.25, ROOF + 0.02, 'concreto', PISO);
  // lift and stair housing, tanks and chimneys
  caja(15, 23.3, ROOF, 27.25, 11, 19, 'ladrillo', BR);
  caja(14.85, 23.45, 27.25, 27.4, 10.85, 19.15, 'concreto', 0xa89880);
  ventana('frente', 16, 18.4, ROOF + 1, ROOF + 2, 11, {vidrio: VID, marco: MARCO, nx: 3});
  caja(20.5, 21.5, ROOF, ROOF + 2.1, 10.93, 11, 'metal', 0x6b665e);
  for (const x of [5.5, 11, 26.1, 31.6]) {
    caja(x, x + 1.2, ROOF, ROOF + 1.75, 5, 6, 'ladrillo', BR);
    caja(x - 0.08, x + 1.28, ROOF + 1.75, ROOF + 1.87, 4.92, 6.08, 'concreto', 0xa89880);
  }
  for (const x of [7, 29]) {
    caja(x, x + 2.4, ROOF, ROOF + 0.35, 14, 16.4, 'concreto', 0xa89880);
    techo(x + 0.15, x + 2.25, 14.15, 16.25, ROOF + 0.37, 'vidrio', VID);
  }

  // ---------- side facades ----------
  for (const cara of ['izq', 'der']) {
    const p = cara === 'izq' ? 0 : W;
    const s = cara === 'izq' ? -1 : 1;
    for (let k = 1; k <= 8; k++) {
      const y = FL(k);
      const cols = [[5.2, 6.6], [10, 12.4], [15.6, 17], [20.2, 22.6], [25.8, 27.2]];
      for (const c of cols)
        ventana(cara, c[0], c[1], y + (k === 1 ? 1.2 : 0.75), y + 2.35, p, {vidrio: VID, marco: MARCO, nx: c[1] - c[0] > 2 ? 2 : 1});
      if (k > 1) pano(cara, ZW, ZB, y - 0.3, y - 0.18, p + s * 0.012, 'ladrillo', BR2);
    }
  }

  // ---------- back facade ----------
  for (let k = 1; k <= 8; k++) {
    const y = FL(k);
    for (let m = 0; m < 2; m++) {
      const q = mir(m, 2, 10.5), b = mir(m, 1, 11.5);
      ventana('fondo', q[0], q[1], y + 0.1, y + 2.45, ZB, {vidrio: VID, marco: MARCO, nx: 4});
      if (k > 1) {
        caja(b[0], b[1], y - 0.35, y, ZB, ZB + 1.6, 'ladrillo', BR);
        caja(b[0], b[1], y, y + 0.9, ZB + 1.35, ZB + 1.6, 'ladrillo', BR);
        caja(b[0], b[0] + 0.25, y, y + 0.9, ZB, ZB + 1.35, 'ladrillo', BR);
        caja(b[1] - 0.25, b[1], y, y + 0.9, ZB, ZB + 1.35, 'ladrillo', BR);
      }
    }
    rejilla(13.2, 25.1, y + 0.8, y + 2.35, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO});
    }, {margenX: 0.6, margenY: 0});
  }
}
