export const medidas = { ancho: 12, fondo: 24.6, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9563a, BR2 = 0xa8694a, BLANCO = 0xe6e5e0, REMATE = 0xcfcac0;
  const GRIS = 0x8d877f, VID = 0x55656a, NEGRO = 0x222222, OSC = 0x2a2725;
  const ZW = 6, ZB = 20.6;

  // ---------- main massing ----------
  caja(0, 12, 0, 8.3, ZW, ZB, 'ladrillo', BR);
  // parapet and pale coping
  caja(0, 12, 8.3, 8.5, ZW, ZW + 0.2, 'ladrillo', BR);
  caja(0, 12, 8.3, 8.5, ZB - 0.2, ZB, 'ladrillo', BR);
  caja(0, 0.2, 8.3, 8.5, ZW + 0.2, ZB - 0.2, 'ladrillo', BR);
  caja(11.8, 12, 8.3, 8.5, ZW + 0.2, ZB - 0.2, 'ladrillo', BR);
  caja(0, 12, 8.5, 8.58, ZW - 0.06, ZW + 0.24, 'concreto', REMATE);
  caja(0, 12, 8.5, 8.58, ZB - 0.24, ZB, 'concreto', REMATE);
  caja(0, 0.24, 8.5, 8.58, ZW + 0.24, ZB - 0.24, 'concreto', REMATE);
  caja(11.76, 12, 8.5, 8.58, ZW + 0.24, ZB - 0.24, 'concreto', REMATE);
  techo(0.2, 11.8, ZW + 0.2, ZB - 0.2, 8.32, 'concreto', 0x8a8781);
  // party wall between both halves, stair heads and skylights
  caja(5.9, 6.1, 8.3, 8.55, ZW + 0.2, ZB - 0.2, 'ladrillo', BR);
  caja(4.4, 7.6, 8.3, 9.5, 13, 15.6, 'ladrillo', BR);
  caja(4.3, 7.7, 9.5, 9.6, 12.9, 15.7, 'concreto', REMATE);
  caja(1.8, 3.2, 8.3, 8.6, 11, 12.8, 'metal', 0xb5b8b8);
  techo(1.9, 3.1, 11.1, 12.7, 8.62, 'vidrio', 0x9fb4ba);
  caja(8.8, 10.2, 8.3, 8.6, 11, 12.8, 'metal', 0xb5b8b8);
  techo(8.9, 10.1, 11.1, 12.7, 8.62, 'vidrio', 0x9fb4ba);

  // chamfered projecting prism against the front wall
  function prisma(x0, x1, ch, z, y0, y1, mat, col){
    const b = ZW + 0.05, a0 = x0 + ch, a1 = x1 - ch;
    cuad([a0, y0, z], [a1, y0, z], [a1, y1, z], [a0, y1, z], mat, col);
    cuad([x0, y0, b], [a0, y0, z], [a0, y1, z], [x0, y1, b], mat, col);
    cuad([a1, y0, z], [x1, y0, b], [x1, y1, b], [a1, y1, z], mat, col);
    cuad([x0, y1, b], [a0, y1, z], [a1, y1, z], [x1, y1, b], mat, col);
    cuad([x0, y0, b], [x1, y0, b], [a1, y0, z], [a0, y0, z], mat, col);
  }

  // ---------- left bay: large chamfered windows ----------
  const LX0 = 0.45, LX1 = 3.0, LC = 0.35, LZ = 5.45;
  prisma(LX0, LX1, LC, LZ, 3.5, 4.0, 'ladrillo', BR);
  prisma(LX0, LX1, LC, LZ, 5.9, 6.32, 'ladrillo', BR);
  prisma(LX0, LX1, LC, LZ, 8.08, 8.5, 'ladrillo', BR);
  prisma(LX0 - 0.05, LX1 + 0.05, LC, LZ - 0.06, 8.5, 8.58, 'concreto', REMATE);
  [[4.0, 5.9], [6.32, 8.08]].forEach(function(r){
    const y0 = r[0], y1 = r[1];
    prisma(LX0, LX1, LC, LZ + 0.02, y0, y1, 'vidrio', VID);
    prisma(LX0 - 0.05, LX1 + 0.05, LC, LZ - 0.07, y0 - 0.03, y0 + 0.07, 'liso', BLANCO);
    prisma(LX0 - 0.03, LX1 + 0.03, LC, LZ - 0.04, y1 - 0.07, y1 + 0.03, 'liso', BLANCO);
    ventana('frente', LX0 + LC, LX1 - LC, y0 + 0.4, y1 - 0.05, LZ, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1, grosor: 0.06});
    ventana('frente', LX0 + LC, LX1 - LC, y0 + 0.06, y0 + 0.4, LZ, {vidrio: 0x8b9da0, marco: BLANCO, nx: 2, ny: 1, grosor: 0.05});
    // white posts at the bends and against the wall
    [LX0 + LC, LX1 - LC].forEach(function(x){
      caja(x - 0.05, x + 0.05, y0, y1, LZ - 0.04, LZ + 0.08, 'liso', BLANCO);
    });
    caja(LX0 - 0.04, LX0 + 0.05, y0, y1, ZW - 0.09, ZW + 0.02, 'liso', BLANCO);
    caja(LX1 - 0.05, LX1 + 0.04, y0, y1, ZW - 0.09, ZW + 0.02, 'liso', BLANCO);
    // transom on the angled panes
    const t = y0 + 0.4;
    cuad([LX0, t, ZW - 0.02], [LX0 + LC, t, LZ - 0.01], [LX0 + LC, t + 0.06, LZ - 0.01], [LX0, t + 0.06, ZW - 0.02], 'liso', BLANCO);
    cuad([LX1 - LC, t, LZ - 0.01], [LX1, t, ZW - 0.02], [LX1, t + 0.06, ZW - 0.02], [LX1 - LC, t + 0.06, LZ - 0.01], 'liso', BLANCO);
  });

  // ---------- blank projecting brick shaft ----------
  prisma(3.45, 5.3, 0.22, 5.4, 0, 8.6, 'ladrillo', BR);
  prisma(3.4, 5.35, 0.22, 5.34, 8.6, 8.68, 'concreto', REMATE);
  caja(4.45, 4.7, 6.75, 6.95, 5.36, 5.42, 'metal', 0x7a4a35);

  // ---------- centre bay: strip windows and brick aprons ----------
  const CX0 = 4.85, CX1 = 8.3, CC = 0.28, CZ = 5.0;
  prisma(CX0, CX1, CC, CZ, 3.5, 5.08, 'ladrillo', BR2);
  prisma(CX0, CX1, CC, CZ + 0.12, 5.08, 5.92, 'ladrillo', BR);
  prisma(CX0, CX1, CC, CZ, 5.92, 7.55, 'ladrillo', BR2);
  prisma(CX0, CX1, CC, CZ + 0.12, 7.55, 8.3, 'ladrillo', BR);
  prisma(CX0, CX1, CC, CZ, 8.3, 8.62, 'ladrillo', BR);
  prisma(CX0 - 0.05, CX1 + 0.05, CC, CZ - 0.06, 8.62, 8.7, 'concreto', REMATE);
  [[5.12, 5.9], [7.6, 8.28]].forEach(function(r){
    prisma(CX0 - 0.05, CX1 + 0.05, CC, CZ - 0.09, r[0] - 0.08, r[0], 'concreto', BLANCO);
    ventana('frente', CX0 + CC + 0.05, CX1 - CC - 0.05, r[0], r[1], CZ + 0.12, {vidrio: 0x6d8584, marco: BLANCO, nx: 4, ny: 1, grosor: 0.07});
  });
  // blinds seen as pale horizontal lines behind the second-floor strip
  for (let i = 0; i < 4; i++) {
    pano('frente', 5.25, 6.5, 5.25 + i * 0.15, 5.28 + i * 0.15, CZ + 0.09, 'liso', 0xa9b5b1);
  }

  // ---------- right bay: strip above, tall window below ----------
  const RX0 = 8.75, RX1 = 11.65, RC = 0.28, RZ = 5.2;
  prisma(RX0, RX1, RC, RZ, 3.5, 3.95, 'ladrillo', BR);
  prisma(RX0, RX1, RC, RZ + 0.1, 3.95, 6.0, 'ladrillo', BR);
  prisma(RX0, RX1, RC, RZ, 6.0, 7.55, 'ladrillo', BR2);
  prisma(RX0, RX1, RC, RZ + 0.1, 7.55, 8.3, 'ladrillo', BR);
  prisma(RX0, RX1, RC, RZ, 8.3, 8.62, 'ladrillo', BR);
  prisma(RX0 - 0.05, RX1 + 0.05, RC, RZ - 0.06, 8.62, 8.7, 'concreto', REMATE);
  prisma(RX0 - 0.05, RX1 + 0.05, RC, RZ - 0.09, 7.52, 7.6, 'concreto', BLANCO);
  prisma(RX0 - 0.05, RX1 + 0.05, RC, RZ - 0.09, 3.9, 4.0, 'concreto', BLANCO);
  prisma(RX0 - 0.03, RX1 + 0.03, RC, RZ - 0.05, 5.95, 6.03, 'concreto', BLANCO);
  ventana('frente', RX0 + RC + 0.04, RX1 - RC - 0.04, 7.6, 8.28, RZ + 0.1, {vidrio: 0x6d8584, marco: BLANCO, nx: 3, ny: 1});
  ventana('frente', RX0 + RC + 0.04, RX1 - RC - 0.04, 4.0, 5.95, RZ + 0.1, {vidrio: 0x5f7472, marco: BLANCO, nx: 2, ny: 1, grosor: 0.09});
  for (let i = 0; i < 10; i++) {
    const y = 4.2 + i * 0.17;
    pano('frente', RX0 + RC + 0.14, 10.13, y, y + 0.05, RZ + 0.07, 'liso', 0x9ba9a5);
    pano('frente', 10.27, RX1 - RC - 0.14, y, y + 0.05, RZ + 0.07, 'liso', 0x9ba9a5);
  }

  // small roof drains and downpipe
  [3.2, 3.8, 4.6, 8.5, 11.8].forEach(function(x){
    const z = x > 3.6 && x < 5 ? 5.4 : ZW;
    caja(x - 0.04, x + 0.04, 8.28, 8.36, z - 0.2, z + 0.02, 'liso', REMATE);
  });
  caja(4.9, 4.95, 3.5, 6.4, 5.32, 5.42, 'metal', BLANCO);

  // ---------- ground floor of the house, under the carport ----------
  caja(0.6, 2.9, 0, 2.6, ZW - 0.05, ZW + 0.02, 'liso', OSC);
  caja(0.48, 0.6, 0, 2.7, ZW - 0.12, ZW + 0.02, 'liso', BLANCO);
  caja(2.9, 3.1, 0, 2.7, ZW - 0.12, ZW + 0.02, 'liso', BLANCO);
  caja(0.48, 3.1, 2.6, 2.72, ZW - 0.12, ZW + 0.02, 'liso', BLANCO);
  ventana('frente', 3.9, 4.85, 1.1, 2.4, 5.4, {vidrio: 0x3f4b4e, marco: BLANCO, nx: 2, ny: 1});
  caja(5.45, 6.35, 0, 2.3, ZW - 0.07, ZW + 0.02, 'liso', 0x5a3524);
  ventana('frente', 6.7, 8.3, 0.9, 2.5, ZW, {vidrio: 0x3f4b4e, marco: BLANCO, nx: 3, ny: 2});
  for (let i = 0; i < 9; i++) {
    const x = 6.8 + i * 0.17;
    caja(x, x + 0.025, 0.9, 2.5, ZW - 0.11, ZW - 0.05, 'metal', BLANCO);
  }
  caja(8.9, 11.3, 0, 2.6, ZW - 0.05, ZW + 0.02, 'liso', OSC);
  caja(8.78, 8.9, 0, 2.7, ZW - 0.12, ZW + 0.02, 'liso', BLANCO);
  caja(11.3, 11.42, 0, 2.7, ZW - 0.12, ZW + 0.02, 'liso', BLANCO);
  caja(8.78, 11.42, 2.6, 2.72, ZW - 0.12, ZW + 0.02, 'liso', BLANCO);

  // ---------- carport: floor, sloping corrugated roof ----------
  caja(0, 12, 0, 0.05, 0, ZW, 'concreto', 0x9a5a47);
  const yF = 2.8, yB = 3.65;
  inclinado(0, 12, yF, 0.02, yB, ZW, 'metal', 0x7b746c);
  cuad([0, yF - 0.05, 0.02], [12, yF - 0.05, 0.02], [12, yB - 0.05, ZW], [0, yB - 0.05, ZW], 'liso', 0x69635d);
  for (let i = 0; i < 60; i++) {
    const x = 0.05 + i * 0.2;
    inclinado(x, x + 0.09, yF + 0.025, 0.02, yB + 0.025, ZW, 'metal', i % 3 ? 0x8f8880 : 0x68625b);
  }
  caja(0, 12, 2.68, 2.82, 0.0, 0.1, 'metal', 0xb9b7b1);
  caja(0, 12, 3.62, 3.72, 5.88, ZW + 0.01, 'metal', 0xaeb0b0);
  // roof beams
  [0.02, 3.0, 6.1, 9.0, 11.92].forEach(function(x){
    cuad([x, 2.6, 0.06], [x, 3.45, ZW], [x, 3.6, ZW], [x, 2.76, 0.06], 'metal', BLANCO);
  });

  // ---------- front enclosure: posts ----------
  [0, 2.6, 4.25, 5.45, 6.4].forEach(function(x){
    caja(x, x + 0.12, 0, 2.72, 0, 0.12, 'metal', BLANCO);
  });
  [9.1, 11.88].forEach(function(x){
    caja(x, x + 0.12, 0, 2.72, 0, 0.12, 'metal', NEGRO);
  });

  // white gate leaves: bars with a solid sheet panel in the middle
  function reja(a0, a1, col, panel){
    [0.12, 0.45, 1.4, 2.35].forEach(function(y){
      caja(a0, a1, y, y + 0.06, 0.03, 0.09, 'metal', col);
    });
    if (panel) caja(a0, a1, 0.48, 1.42, 0.05, 0.08, 'metal', col);
    const n = Math.round((a1 - a0) / 0.155);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.017, x + 0.017, 0.06, 2.6, 0.02, 0.055, 'metal', col);
    }
  }
  reja(0.12, 2.6, BLANCO, true);
  reja(2.72, 4.25, BLANCO, true);
  reja(5.57, 6.4, BLANCO, true);
  // pedestrian door with letter box
  caja(4.37, 5.45, 0.08, 1.45, 0.04, 0.09, 'metal', 0xdedfdc);
  caja(4.37, 5.45, 2.2, 2.3, 0.03, 0.09, 'metal', BLANCO);
  for (let i = 0; i < 7; i++) {
    const x = 4.48 + i * 0.14;
    caja(x, x + 0.03, 1.4, 2.6, 0.03, 0.07, 'metal', BLANCO);
  }
  caja(4.95, 5.35, 1.25, 1.95, 0.01, 0.08, 'metal', BLANCO);
  pano('frente', 5.0, 5.3, 1.72, 1.76, 0.005, 'liso', 0x777777);
  pano('frente', 5.0, 5.3, 1.45, 1.49, 0.005, 'liso', 0x777777);
  caja(5.46, 5.56, 1.45, 1.75, 0.0, 0.03, 'metal', 0x8b8d8d);
  caja(4.42, 4.5, 1.1, 1.25, 0.01, 0.05, 'metal', 0x666666);
  // black railing of the right-hand half
  reja(6.52, 9.1, NEGRO, false);
  reja(9.22, 11.88, NEGRO, false);

  // ---------- carport sides ----------
  caja(0, 0.12, 0, 0.6, 0.12, ZW, 'ladrillo', 0x96533c);
  caja(0.02, 0.08, 0.6, 0.68, 0.12, ZW, 'metal', BLANCO);
  caja(0.02, 0.08, 1.6, 1.66, 0.12, ZW, 'metal', BLANCO);
  for (let i = 0; i < 36; i++) {
    const z = 0.2 + i * 0.16;
    caja(0.02, 0.06, 0.6, 2.74 + 0.85 * z / ZW, z, z + 0.09, 'metal', BLANCO);
  }
  caja(11.88, 12, 0, 2.6, 0.12, ZW, 'concreto', 0xd6d3ca);
  cuad([11.94, 2.6, 0.12], [11.94, 2.6, ZW], [11.94, 3.6, ZW], [11.94, 2.78, 0.12], 'liso', 0xd6d3ca);
  // divider between the two parking areas
  caja(6.42, 6.5, 0, 1.6, 0.12, ZW, 'ladrillo', BR);

  // ---------- back facade (inferred) and rear patio ----------
  [3.9, 6.6].forEach(function(y){
    rejilla(0.5, 11.5, y, y + 1.4, 4, 1, function(a0, a1, y0, y1){
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
      caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, ZB - 0.02, ZB + 0.1, 'concreto', REMATE);
    }, {margenX: 0.45, margenY: 0});
  });
  ventana('fondo', 1.2, 4.2, 0.1, 2.4, ZB, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  ventana('fondo', 7.8, 10.8, 0.1, 2.4, ZB, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  caja(0, 12, 0, 0.05, ZB, 24.6, 'concreto', GRIS);
  caja(0, 0.15, 0, 2.6, ZB, 24.6, 'ladrillo', BR);
  caja(11.85, 12, 0, 2.6, ZB, 24.6, 'ladrillo', BR);
  caja(0.15, 11.85, 0, 2.6, 24.45, 24.6, 'ladrillo', BR);
  caja(5.92, 6.08, 0, 2.6, ZB, 24.45, 'ladrillo', BR);
}
