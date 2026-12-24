export const medidas = { ancho: 12.0, fondo: 58.4, alto: 11.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa6a7ae, GRIS2 = 0x9a9ba3, OSC = 0x4e4c50, MARRON = 0x3d3735;
  const VERDE = 0x2f4b39, VERDE2 = 0x263d2f, BLANCO = 0xd6d7d6, NEGRO = 0x2a2a2c;
  const VID = 0x39434b, ZOC = 0x66666b;
  const ALERO = 8.5, TOPE = 11.3, INS = 0.85;
  const piso = f => 0.3 + 2.7 * f;

  // Steep mansard roof: each side has its own inset
  function mansarda(x0, x1, z0, z1, il, ir, if_, ib) {
    const a = [x0, ALERO, z0], b = [x1, ALERO, z0], c = [x1, ALERO, z1], d = [x0, ALERO, z1];
    const A = [x0 + il, TOPE, z0 + if_], B = [x1 - ir, TOPE, z0 + if_];
    const C = [x1 - ir, TOPE, z1 - ib], D = [x0 + il, TOPE, z1 - ib];
    cuad(a, b, B, A, 'liso', VERDE);
    cuad(b, c, C, B, 'liso', VERDE);
    cuad(c, d, D, C, 'liso', VERDE);
    cuad(d, a, A, D, 'liso', VERDE);
    techo(x0 + il, x1 - ir, z0 + if_, z1 - ib, TOPE, 'concreto', 0x59605a);
  }
  // Mansard window with its dormer box, on a long side
  function buharda(cara, z0, z1, px, nx) {
    const y0 = 9.05, y1 = 10.7;
    if (cara === 'izq') {
      caja(px + 0.12, px + 1.1, y0 - 0.1, y1 + 0.1, z0 - 0.12, z1 + 0.12, 'liso', VERDE2);
      ventana('izq', z0, z1, y0, y1, px + 0.12, {vidrio: VID, marco: BLANCO, nx: nx, ny: 1});
    } else {
      caja(px - 1.1, px - 0.12, y0 - 0.1, y1 + 0.1, z0 - 0.12, z1 + 0.12, 'liso', VERDE2);
      ventana('der', z0, z1, y0, y1, px - 0.12, {vidrio: VID, marco: BLANCO, nx: nx, ny: 1});
    }
  }
  // Window with sill, on a long side
  function vlat(cara, z0, z1, y0, y1, px, nx, marco) {
    ventana(cara, z0, z1, y0, y1, px, {vidrio: VID, marco: marco, nx: nx, ny: 1});
    if (cara === 'izq') caja(px - 0.09, px + 0.05, y0 - 0.12, y0, z0 - 0.08, z1 + 0.08, 'concreto', 0xb9babd);
    else caja(px - 0.05, px + 0.09, y0 - 0.12, y0, z0 - 0.08, z1 + 0.08, 'concreto', 0xb9babd);
  }

  // ---------- Main volumes ----------
  const XI = 1.3, XD = 11.75, XR = 11.15, ZF = 1.25, ZM = 11.2, ZB = 57.1;
  caja(XI, XD, 0, ALERO, ZF, ZM, 'ladrillo', GRIS2);
  caja(XI, XR, 0, ALERO, ZM, ZB, 'ladrillo', GRIS);
  mansarda(XI, XD, ZF, ZM, INS, INS, INS, 0);
  mansarda(XI, XR, ZM, ZB, INS, INS, 0, INS);
  // eaves
  caja(XI - 0.08, XD + 0.07, ALERO - 0.14, ALERO + 0.05, ZF - 0.08, ZM + 0.05, 'liso', VERDE2);
  caja(XI - 0.08, XR + 0.08, ALERO - 0.14, ALERO + 0.05, ZM, ZB + 0.08, 'liso', VERDE2);
  // roof edge trim
  caja(XI + INS, XD - INS, TOPE - 0.05, TOPE + 0.07, ZF + INS, ZF + INS + 0.15, 'liso', VERDE2);

  // ---------- Street end: dark painted wall ----------
  pano('frente', XI, XD, 0, ALERO - 0.14, ZF - 0.02, 'ladrillo', OSC);
  const BX0 = 2.85, BX1 = 7.8, BZ = 0.35;
  caja(BX0 + 0.15, BX1 - 0.15, 0, 0.7, BZ + 0.45, ZF, 'concreto', 0x252324);
  caja(BX0, BX1, 0.65, ALERO, BZ, ZF + 0.05, 'ladrillo', MARRON);
  caja(BX0 - 0.05, BX1 + 0.05, 0.55, 0.7, BZ - 0.05, ZF, 'concreto', 0x2b2727);
  caja(BX0 - 0.06, BX1 + 0.06, ALERO - 0.14, ALERO + 0.05, BZ - 0.07, ZF, 'liso', VERDE2);
  mansarda(BX0, BX1, BZ, 3.2, 0, 0, INS, 0);
  for (let f = 0; f < 3; f++) {
    const y = piso(f);
    // narrow windows on the set-back dark wall
    ventana('frente', 1.95, 2.42, y + 1.1, y + 2.15, ZF - 0.02, {vidrio: 0x22282d, marco: NEGRO, nx: 1, ny: 2});
    ventana('frente', 8.45, 8.95, y + 1.1, y + 2.15, ZF - 0.02, {vidrio: VID, marco: NEGRO, nx: 1, ny: 2});
    // wide white window with light side panels
    pano('frente', 3.6, 5.1, y + 0.7, y + 2.3, BZ - 0.02, 'liso', 0xbdbbb4);
    ventana('frente', 4.03, 4.67, y + 0.75, y + 2.25, BZ - 0.03, {vidrio: VID, marco: BLANCO, nx: 1, ny: 2});
    // narrow white window
    ventana('frente', 6.1, 6.6, y + 1.1, y + 2.15, BZ, {vidrio: VID, marco: BLANCO, nx: 1, ny: 2});
  }
  // front mansard windows
  caja(3.65, 5.05, 9.0, 10.65, BZ + 0.12, BZ + 1.1, 'liso', VERDE2);
  ventana('frente', 3.77, 4.93, 9.1, 10.55, BZ + 0.12, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  caja(6.0, 6.75, 9.2, 10.55, BZ + 0.12, BZ + 1.1, 'liso', VERDE2);
  ventana('frente', 6.1, 6.65, 9.3, 10.45, BZ + 0.12, {vidrio: VID, marco: BLANCO, nx: 1, ny: 2});

  // ---------- Left side: projecting stacked bays ----------
  const izq = [
    [5.9, 9.6, 0.15], [11.1, 14.8, 0.15], [17.0, 20.7, 0.65],
    [24.8, 28.5, 0.2], [30.0, 33.7, 0.25], [36.6, 40.3, 0.95],
    [42.4, 46.1, 0.8], [48.6, 52.3, 0.5]
  ];
  for (const b of izq) {
    const z0 = b[0], z1 = b[1], x = b[2];
    caja(x, XI + 0.1, 0, ALERO, z0, z1, 'ladrillo', GRIS);
    caja(x - 0.07, XI, ALERO - 0.14, ALERO + 0.05, z0 - 0.07, z1 + 0.07, 'liso', VERDE2);
    mansarda(x, 3.2, z0, z1, INS, 0, 0, 0);
    for (let f = 0; f < 3; f++) {
      const y = piso(f);
      vlat('izq', z0 + 0.55, z1 - 0.55, y + 0.8, y + 2.25, x, 3, BLANCO);
    }
    buharda('izq', z0 + 0.65, z1 - 0.65, x, 3);
  }
  // recessed wall stretches: [z0, z1, width in panes]
  const huecosI = [
    [2.0, 2.45, 1], [3.5, 5.0, 2], [15.5, 16.5, 1], [21.6, 23.4, 2],
    [34.7, 35.8, 1], [40.9, 41.8, 1], [46.9, 47.8, 1], [53.7, 55.3, 2]
  ];
  for (const h of huecosI) {
    for (let f = 0; f < 3; f++) {
      const y = piso(f);
      vlat('izq', h[0], h[1], y + 1.0, y + 2.2, XI, h[2], NEGRO);
    }
    if (h[2] === 2) buharda('izq', h[0], h[1], XI, 2);
  }
  // slim piers between bays
  for (const z of [10.35, 29.25]) {
    caja(XI - 0.3, XI + 0.05, 0, ALERO, z - 0.2, z + 0.2, 'liso', 0x8e8f96);
  }

  // ---------- Right side ----------
  // front stretch, flush with the corner
  for (const h of [[2.3, 3.9], [6.6, 8.2]]) {
    for (let f = 0; f < 3; f++) {
      const y = piso(f);
      vlat('der', h[0], h[1], y + 0.9, y + 2.25, XD, 2, NEGRO);
      // dark shutters
      pano('der', h[0] - 0.42, h[0] - 0.04, y + 0.9, y + 2.25, XD + 0.025, 'liso', 0x34383a);
      pano('der', h[1] + 0.04, h[1] + 0.42, y + 0.9, y + 2.25, XD + 0.025, 'liso', 0x34383a);
    }
  }
  buharda('der', 2.7, 3.6, XD, 1);
  buharda('der', 6.9, 7.9, XD, 1);

  const der = [[14.0, 17.7], [20.2, 23.9], [27.6, 31.3], [33.8, 37.5], [41.2, 44.9], [47.4, 51.1]];
  for (const b of der) {
    const z0 = b[0], z1 = b[1];
    caja(XR - 0.1, XD, 0, ALERO, z0, z1, 'ladrillo', GRIS);
    caja(XR, XD + 0.07, ALERO - 0.14, ALERO + 0.05, z0 - 0.07, z1 + 0.07, 'liso', VERDE2);
    mansarda(9.2, XD, z0, z1, 0, INS, 0, 0);
    for (let f = 0; f < 3; f++) {
      const y = piso(f);
      vlat('der', z0 + 0.55, z1 - 0.55, y + 0.8, y + 2.25, XD, 3, BLANCO);
    }
    buharda('der', z0 + 0.65, z1 - 0.65, XD, 3);
  }
  // recessed stretches with stair windows and entrances
  const huecosD = [
    [12.0, 13.1, 0], [18.3, 19.6, 1], [25.0, 26.5, 0], [32.0, 33.1, 1],
    [38.6, 40.1, 0], [45.5, 46.8, 1], [52.6, 54.4, 0]
  ];
  for (const h of huecosD) {
    for (let f = 0; f < 3; f++) {
      const y = piso(f);
      if (h[2] && f === 0) {
        ventana('der', h[0], h[1], 0.05, 2.4, XR, {vidrio: 0x2c3338, marco: NEGRO, nx: 2, ny: 1});
        caja(XR - 0.05, XD, 2.5, 2.65, h[0] - 0.25, h[1] + 0.25, 'concreto', 0x7b7c80);
      } else {
        vlat('der', h[0], h[1], y + 1.0, y + 2.2, XR, 2, NEGRO);
      }
    }
    if (!h[2]) buharda('der', h[0], h[1], XR, 2);
  }

  // ---------- Back end ----------
  caja(4.0, 9.0, 0, ALERO, ZB - 0.05, 57.85, 'ladrillo', GRIS2);
  caja(3.94, 9.06, ALERO - 0.14, ALERO + 0.05, ZB, 57.92, 'liso', VERDE2);
  mansarda(4.0, 9.0, 55.0, 57.85, 0, 0, 0, INS);
  for (let f = 0; f < 3; f++) {
    const y = piso(f);
    ventana('fondo', 2.3, 2.8, y + 1.1, y + 2.15, ZB, {vidrio: VID, marco: NEGRO, nx: 1, ny: 2});
    ventana('fondo', 9.8, 10.3, y + 1.1, y + 2.15, ZB, {vidrio: VID, marco: NEGRO, nx: 1, ny: 2});
    ventana('fondo', 4.7, 6.1, y + 0.8, y + 2.25, 57.85, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    ventana('fondo', 7.5, 8.0, y + 1.1, y + 2.15, 57.85, {vidrio: VID, marco: BLANCO, nx: 1, ny: 2});
  }
  caja(4.65, 6.15, 9.0, 10.65, 56.75, 57.73, 'liso', VERDE2);
  ventana('fondo', 4.77, 6.03, 9.1, 10.55, 57.73, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});

  // ---------- Plinth on the long sides ----------
  pano('izq', ZF, 5.9, 0, 0.35, XI - 0.02, 'concreto', ZOC);
  pano('der', ZF, ZM, 0, 0.35, XD + 0.02, 'concreto', ZOC);
  for (const b of izq) pano('izq', b[0], b[1], 0, 0.35, b[2] - 0.02, 'concreto', ZOC);
  for (const b of der) pano('der', b[0], b[1], 0, 0.35, XD + 0.02, 'concreto', ZOC);
}
