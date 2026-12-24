export const medidas = { ancho: 26, fondo: 36, alto: 19.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xcbc6c4, CLARO = 0xdcd9d7, LAD = 0xb06c4c, LAD2 = 0x9a5a42, OSC = 0x2a2a2d;
  const ROJO = 0x7d3a30, NEGRO = 0x1a1817, TECHO = 0x8b8884, BORDE = 0x55555c;
  const CORT = [0x8f979c, 0x7d868d, 0x9aa0a3, 0x6d7780, 0x878f92];
  const VERDE = [0x6f8278, 0x72857b];
  const X0 = 0.6, XF = 25.85, XM = 20.4, XB = 25.7;
  const ZF = 0.2, Z1 = 13.15, Z2 = 25.5, ZB = 35.6;
  const HR = 14.9, HP = 15.4;
  const sill = [2.1, 5.0, 7.7, 10.4, 13.1];

  // ---------- Massing ----------
  caja(X0, 14.2, 0, 3.9, ZF, Z1, 'liso', GRIS);
  caja(19.9, XF, 0, 3.9, ZF, Z1, 'liso', GRIS);
  caja(14.2, 19.9, 0, 3.9, 4, Z1, 'liso', 0x6e6864);
  caja(X0, XF, 3.9, HR, ZF, Z1, 'liso', GRIS);
  caja(X0, XM, 0, HR, Z1, Z2, 'liso', GRIS);
  caja(X0, XB, 0, HR, Z2, ZB, 'liso', GRIS);

  // roof surfaces
  techo(X0, XF, ZF, Z1, HR + 0.02, 'concreto', TECHO);
  techo(X0, XM, Z1, Z2, HR + 0.02, 'concreto', TECHO);
  techo(X0, XB, Z2, ZB, HR + 0.02, 'concreto', TECHO);

  // parapets with dark metal coping
  const T = 0.2;
  const parapeto = (a, b, c, d) => {
    caja(a, b, HR, HP, c, d, 'liso', GRIS);
    caja(a, b, HP, HP + 0.08, c, d, 'metal', BORDE);
  };
  parapeto(X0, XF, ZF, ZF + T);
  parapeto(X0, X0 + T, ZF + T, ZB - T);
  parapeto(X0, XB, ZB - T, ZB);
  parapeto(XF - T, XF, ZF + T, Z1 - T);
  parapeto(XM, XF, Z1 - T, Z1);
  parapeto(XM - T, XM, Z1 - T, Z2 + T);
  parapeto(XM, XB, Z2, Z2 + T);
  parapeto(XB - T, XB, Z2 + T, ZB - T);
  baranda('frente', X0 + 0.1, 10.6, HP + 0.08, ZF + 0.1, {alto: 0.22, color: BORDE, cada: 1.5});
  baranda('frente', 20.4, 25.4, HP + 0.08, ZF + 0.1, {alto: 0.22, color: BORDE, cada: 1.5});

  // ---------- Front windows ----------
  const vf = (a0, a1, y0, y1, frac, col) => {
    ventana('frente', a0, a1, y0, y1, ZF, {vidrio: col, marco: OSC, grosor: 0.06, saliente: 0.06});
    if (frac > 0) {
      const m = a0 + (a1 - a0) * frac;
      caja(m - 0.03, m + 0.03, y0 + 0.04, y1 - 0.04, ZF - 0.06, ZF, 'metal', OSC);
    }
  };
  const reja = (a0, a1, y0, y1) => {
    const w = a1 - a0, h = y1 - y0, s = 0.32, g = 0.022, z = ZF - 0.09;
    for (let c = -h + s / 2; c < w; c += s) {
      const u0 = Math.max(0, c), u1 = Math.min(w, h + c);
      if (u1 - u0 < 0.08) continue;
      const v0 = u0 - c, v1 = u1 - c;
      cuad([a0 + u0 - g, y0 + v0, z], [a0 + u0 + g, y0 + v0, z],
           [a0 + u1 + g, y0 + v1, z], [a0 + u1 - g, y0 + v1, z], 'liso', 0xd2d0ca);
      cuad([a0 + u0 - g, y1 - v0, z], [a0 + u0 + g, y1 - v0, z],
           [a0 + u1 + g, y1 - v1, z], [a0 + u1 - g, y1 - v1, z], 'liso', 0xd2d0ca);
    }
    caja(a0 - 0.03, a1 + 0.03, y0 - 0.05, y0, ZF - 0.11, ZF, 'metal', OSC);
    caja(a0 - 0.03, a1 + 0.03, y1, y1 + 0.05, ZF - 0.11, ZF, 'metal', OSC);
    caja(a0 - 0.05, a0, y0, y1, ZF - 0.11, ZF, 'metal', OSC);
    caja(a1, a1 + 0.05, y0, y1, ZF - 0.11, ZF, 'metal', OSC);
  };

  for (let f = 0; f < 5; f++) {
    const y0 = sill[f], y1 = y0 + 1.35;
    const c = k => f < 2 ? VERDE[(f + k) % 2] : CORT[(f * 2 + k) % 5];
    // left wing: three windows, narrow - wide - narrow
    vf(1.35, 3.35, y0, y1, 0.22, c(0));
    vf(4.5, 7.8, y0, y1, 0.14, f === 3 ? 0x3d4c5c : c(1));
    vf(8.05, 9.95, y0, y1, 0.25, c(2));
    pano('frente', 3.42, 4.43, y0, y1, ZF - 0.015, 'liso', CLARO);
    if (f > 0) {
      // central bay between the brick shafts
      const b0 = y0 - 0.15, b1 = b0 + 1.75;
      vf(13.72, 15.5, b0, b1, 0.66, f === 2 || f === 3 ? 0x4c565e : CORT[(f + 1) % 5]);
      vf(15.75, 17.85, b0, b1, 0.27, CORT[(f + 3) % 5]);
      baranda('frente', 13.78, 15.44, b0 + 0.03, ZF - 0.09, {alto: 0.42, color: OSC, cada: 0.28});
      baranda('frente', 15.81, 17.79, b0 + 0.03, ZF - 0.09, {alto: 0.42, color: OSC, cada: 0.28});
      // right wing
      vf(20.45, 22.15, y0, y1 + 0.05, 0.8, CORT[(f + 2) % 5]);
      vf(23.05, 25.0, y0, y1 + 0.05, 0.2, CORT[(f + 4) % 5]);
      pano('frente', 22.22, 22.98, y0, y1 + 0.05, ZF - 0.015, 'liso', CLARO);
      // faint slab joint
      pano('frente', X0, 10.5, y0 - 0.62, y0 - 0.58, ZF - 0.012, 'liso', 0xb5b0ae);
      pano('frente', 20.4, 25.4, y0 - 0.62, y0 - 0.58, ZF - 0.012, 'liso', 0xb5b0ae);
      pano('frente', 13.6, 17.95, y0 - 0.62, y0 - 0.58, ZF - 0.012, 'liso', 0xb5b0ae);
    }
  }
  // flower pot on the second floor
  caja(16.3, 16.5, 4.88, 5.05, ZF - 0.2, ZF, 'liso', 0xb5532f);
  caja(16.27, 16.53, 5.05, 5.25, ZF - 0.2, ZF, 'liso', 0x4d7a38);

  // ground floor windows with diamond grilles
  vf(10.9, 13.5, 1.7, 3.5, 0.3, 0x4a5358);
  reja(10.9, 13.5, 1.7, 3.5);
  vf(20.95, 22.6, 1.75, 3.6, 0, 0x4a5358);
  reja(20.95, 22.6, 1.75, 3.6);
  vf(23.2, 25.0, 2.1, 3.6, 0, 0x4a5358);
  reja(23.2, 25.0, 2.1, 3.6);

  // brick plinth and red kerb
  caja(X0, 14.2, 0, 0.95, ZF - 0.08, ZF, 'ladrillo', LAD2);
  caja(19.9, 25.4, 0, 1.1, ZF - 0.08, ZF, 'ladrillo', LAD2);
  caja(X0, 14.2, 0, 0.14, ZF - 0.25, ZF, 'liso', ROJO);
  caja(19.9, 25.4, 0, 0.14, ZF - 0.25, ZF, 'liso', ROJO);

  // ---------- Entrance recess ----------
  cuad([14.2, 3.88, ZF], [19.9, 3.88, ZF], [19.9, 3.88, 4], [14.2, 3.88, 4], 'liso', 0x8c8783);
  // stairs up to the lobby
  for (let i = 0; i < 6; i++) {
    caja(14.2, 15.4, 0, 0.18 * (i + 1), 0.3 + i * 0.3, 0.6 + i * 0.3, 'ladrillo', i % 2 ? LAD2 : 0x8a4c38);
  }
  caja(14.2, 15.4, 0, 1.08, 2.1, 4, 'ladrillo', LAD2);
  pano('der', ZF, 4, 0, 1.9, 14.215, 'ladrillo', LAD2);
  ventana('frente', 14.35, 15.3, 1.1, 3.4, 4, {vidrio: 0x3a4348, marco: OSC, nx: 2});
  // pier between stairs and garage
  caja(15.4, 16.1, 0, 3.9, 0.05, 4, 'ladrillo', LAD);
  aviso('frente', 15.55, 15.95, 2.35, 2.6, 0.03, '45-66', {fondo: 0x2f5a45, tinta: 0xffffff});
  // garage
  techo(16.1, 19.9, ZF, 4, 0.02, 'concreto', 0x4a4643);
  pano('frente', 16.1, 19.9, 0, 3.88, 3.98, 'liso', NEGRO);
  pano('izq', ZF, 4, 0, 3.88, 19.885, 'liso', 0x3a3431);
  ventana('frente', 16.4, 18.3, 2.3, 3.4, 3.97, {vidrio: 0x2d3336, marco: OSC, nx: 3});
  for (let i = 0; i < 8; i++) {
    caja(16.2 + i * 0.48, 16.25 + i * 0.48, 0, 2.2, 3.9, 3.98, 'metal', 0x3a3a3c);
  }
  caja(19.65, 19.9, 0, 3.9, 0.12, 0.45, 'metal', OSC);

  // ---------- Brick canopy with the building name ----------
  const CZ = -1.3;
  caja(9.75, 20.75, 3.8, 4.65, CZ, ZF, 'ladrillo', LAD);
  caja(9.72, 20.78, 4.58, 4.66, CZ - 0.04, ZF, 'ladrillo', LAD2);
  cuad([9.75, 3.79, CZ], [20.75, 3.79, CZ], [20.75, 3.79, ZF], [9.75, 3.79, ZF], 'liso', 0xa9a39f);
  aviso('frente', 12.5, 17.3, 4.2, 4.55, CZ - 0.02, 'EDIFICIO MARANDUA', {fondo: LAD, tinta: 0x1c1512});
  aviso('frente', 13.4, 16.4, 3.87, 4.16, CZ - 0.02, 'AV 116 45-66', {fondo: LAD, tinta: 0x1c1512});

  // ---------- Brick shafts (chimneys) of the front ----------
  const torreF = (a, b, n) => {
    const z0 = -0.7, top = 17.1;
    caja(a, b, 4.65, top - 0.22, z0, ZF + 0.5, 'ladrillo', LAD);
    caja(a - 0.07, b + 0.07, top - 0.22, top, z0 - 0.07, ZF + 0.57, 'ladrillo', LAD2);
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const m = a + (i + 0.5) * w;
      pano('frente', m - 0.14, m + 0.14, top - 0.54, top - 0.25, z0 - 0.015, 'liso', NEGRO);
      pano('fondo', m - 0.14, m + 0.14, top - 0.54, top - 0.25, ZF + 0.515, 'liso', NEGRO);
    }
    for (let i = 0; i < 2; i++) {
      const m = z0 + 0.4 + i * 0.6;
      pano('izq', m - 0.13, m + 0.13, top - 0.54, top - 0.25, a - 0.015, 'liso', NEGRO);
      pano('der', m - 0.13, m + 0.13, top - 0.54, top - 0.25, b + 0.015, 'liso', NEGRO);
    }
  };
  torreF(10.55, 13.6, 6);
  torreF(17.95, 20.35, 5);

  // brick fin at the right-hand boundary
  caja(25.4, 25.68, 0, 15.9, -0.5, 1.4, 'ladrillo', LAD);
  caja(25.68, 25.85, 0, 15.9, -0.4, 1.4, 'concreto', 0xb98a70);

  // ---------- Left side facade ----------
  const chimIzq = (a, b) => {
    const top = 16.9, x = 0.1;
    caja(x, X0 + 0.7, 0, top - 0.2, a, b, 'ladrillo', LAD);
    caja(x - 0.06, X0 + 0.76, top - 0.2, top, a - 0.06, b + 0.06, 'ladrillo', LAD2);
    for (let i = 0; i < 4; i++) {
      const m = a + (i + 0.5) * (b - a) / 4;
      pano('izq', m - 0.15, m + 0.15, top - 0.52, top - 0.23, x - 0.015, 'liso', NEGRO);
      pano('der', m - 0.15, m + 0.15, top - 0.52, top - 0.23, X0 + 0.715, 'liso', NEGRO);
    }
    for (let i = 0; i < 2; i++) {
      const m = x + 0.35 + i * 0.5;
      pano('frente', m - 0.12, m + 0.12, top - 0.52, top - 0.23, a - 0.015, 'liso', NEGRO);
      pano('fondo', m - 0.12, m + 0.12, top - 0.52, top - 0.23, b + 0.015, 'liso', NEGRO);
    }
  };
  chimIzq(11.6, 14.0);
  chimIzq(20.8, 23.2);
  chimIzq(29.8, 32.0);
  const colsIzq = [[2.2, 4.2], [5.6, 7.8], [8.9, 11.2], [14.4, 16.6], [18.2, 20.4], [23.6, 25.8], [27.2, 29.4]];
  for (let f = 0; f < 5; f++) {
    const y0 = sill[f] - 0.1, y1 = y0 + 1.6;
    colsIzq.forEach((c, k) => {
      ventana('izq', c[0], c[1], y0, y1, X0, {vidrio: (f + k) % 3 ? 0x5f6e7c : CORT[(f + k) % 5], marco: OSC, grosor: 0.06, nx: 2});
    });
    ventana('izq', 33.3, 34.1, y0 + 0.4, y0 + 1.2, X0, {vidrio: 0x4c5761, marco: OSC, grosor: 0.06});
  }
  // pale piers between paired windows
  caja(X0 - 0.12, X0, 0.8, HR, 17.0, 17.8, 'liso', CLARO);
  caja(X0 - 0.12, X0, 0.8, HR, 26.1, 26.9, 'liso', CLARO);
  caja(X0 - 0.06, X0, 0, 0.8, ZF, ZB, 'ladrillo', LAD2);

  // ---------- Right side: light court ----------
  for (let f = 0; f < 5; f++) {
    const y0 = sill[f], y1 = y0 + 1.35;
    for (let k = 0; k < 3; k++) {
      const a = 14.4 + k * 3.7;
      ventana('der', a, a + 2.1, y0, y1, XM, {vidrio: CORT[(f + k) % 5], marco: OSC, nx: 2});
    }
    ventana('fondo', 21.8, 24.2, y0, y1, Z1, {vidrio: CORT[(f + 1) % 5], marco: OSC, nx: 2});
    ventana('frente', 21.8, 24.2, y0, y1, Z2, {vidrio: CORT[(f + 3) % 5], marco: OSC, nx: 2});
  }

  // ---------- Back facade ----------
  const colsF = [[1.8, 3.8], [5.0, 8.0], [9.4, 11.4], [13.2, 15.2], [16.8, 19.8], [21.8, 24.2]];
  for (let f = 0; f < 5; f++) {
    colsF.forEach((c, k) => {
      ventana('fondo', c[0], c[1], sill[f], sill[f] + 1.35, ZB, {vidrio: CORT[(f + k * 2) % 5], marco: OSC, nx: 2});
    });
  }
  caja(X0, XB, 0, 0.9, ZB, ZB + 0.05, 'ladrillo', LAD2);

  // ---------- Roof volumes ----------
  // brick penthouse volume and glazed room at the back left
  caja(3.0, 11.5, HR, 17.3, 24.5, 31.0, 'ladrillo', LAD);
  caja(2.9, 11.6, 17.3, 17.45, 24.4, 31.1, 'concreto', 0x6d6864);
  caja(2.4, 8.5, HR, 16.9, 31.0, 34.2, 'liso', GRIS);
  caja(2.3, 8.6, 16.9, 17.05, 31.0, 34.3, 'metal', BORDE);
  ventana('izq', 31.3, 34.0, 15.3, 16.75, 2.4, {vidrio: 0x3f5560, marco: OSC, nx: 3});
  ventana('fondo', 2.7, 8.2, 15.3, 16.75, 34.2, {vidrio: 0x3f5560, marco: OSC, nx: 5});
  // stair and lift head
  caja(13.5, 17.5, HR, 17.0, 14.5, 18.5, 'liso', GRIS);
  caja(13.4, 17.6, 17.0, 17.12, 14.4, 18.6, 'concreto', TECHO);
  pano('der', 15.6, 16.5, HR, 16.9, 17.515, 'metal', 0x5b5f63);
  // plant room with telecom antennas
  caja(2.6, 6.6, HR, 16.6, 6.5, 10.5, 'concreto', 0xbdb9b5);
  baranda('izq', 6.6, 10.4, 16.6, 2.7, {alto: 0.8, color: 0x8d9094, cada: 0.6});
  baranda('frente', 2.7, 6.5, 16.6, 6.6, {alto: 0.8, color: 0x8d9094, cada: 0.6});
  const mastil = (x, z, h) => {
    caja(x - 0.04, x + 0.04, 16.6, h, z - 0.04, z + 0.04, 'metal', 0x8d9094);
    caja(x - 0.17, x + 0.17, h - 1.7, h - 0.2, z - 0.2, z - 0.04, 'liso', 0xd9dadb);
  };
  mastil(3.2, 7.2, 19.0);
  mastil(4.4, 7.6, 19.2);
  mastil(5.6, 7.2, 18.8);
  mastil(3.4, 9.6, 19.0);
  caja(4.57, 4.63, 16.6, 19.6, 8.97, 9.03, 'metal', 0x8d9094);
}
