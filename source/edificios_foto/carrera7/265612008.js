export const medidas = { ancho: 13.9, fondo: 20.1, alto: 15.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9694b, BR2 = 0x9c6146, CON = 0x9d978a, CON2 = 0x77736a;
  const DK = 0x2d2927, GL = 0x55656f, GLD = 0x272d30, WOOD = 0x8a6840;
  const XL = 0.4, XW = 4.0, XJ = 9.7, XR = 13.9;
  const ZW = 0.2, ZM = 2.3, ZG = 2.8, ZL = 6.9, ZB = 19.7;
  const S = [4.6, 7.3, 10.0], H = 1.25;

  // ---------- Volumes ----------
  caja(XW, XR, 0, 3.2, ZG, ZB, 'ladrillo', BR2);          // recessed ground floor
  caja(XW, XR, 3.2, 3.4, ZM - 0.05, ZB, 'concreto', CON); // slab edge
  caja(XW, XR, 3.4, 13.8, ZM, ZB, 'ladrillo', BR);        // main body
  caja(XL, XW, 0, 13.8, ZL, ZB, 'ladrillo', BR);          // left rear body
  caja(XW, XJ, 3.2, 3.4, ZW - 0.05, ZM, 'concreto', CON); // projecting wing slab
  caja(XW, XJ, 3.4, 11.4, ZW, ZM, 'ladrillo', BR);        // projecting wing
  caja(XW - 0.04, XJ + 0.04, 11.4, 11.65, ZW - 0.05, ZM, 'concreto', CON);

  // Roof: concrete fascia, parapets, stair house
  caja(XW - 0.08, XR, 13.8, 14.3, ZM - 0.1, ZB, 'concreto', CON);
  caja(XL - 0.08, XW - 0.08, 13.8, 14.3, ZL - 0.1, ZB, 'concreto', CON);
  techo(XL + 0.1, XR - 0.1, ZL + 0.1, ZB - 0.1, 14.32, 'concreto', 0x6f6c66);
  techo(XW + 0.1, XR - 0.1, ZM + 0.1, ZL + 0.1, 14.32, 'concreto', 0x6f6c66);
  caja(XR - 0.18, XR, 14.3, 14.6, ZM, ZB, 'ladrillo', BR2);
  caja(XL, XR - 0.18, 14.3, 14.6, ZB - 0.18, ZB, 'ladrillo', BR2);
  caja(7.6, 10.8, 14.3, 15.75, 11, 15, 'ladrillo', BR2);
  caja(7.5, 10.9, 15.75, 15.9, 10.9, 15.1, 'concreto', CON);
  pano('frente', 8.7, 9.6, 14.32, 15.65, 10.97, 'metal', 0x4a4a48);

  // ---------- Ground floor, main facade ----------
  // Concrete columns under the overhang
  caja(13.42, XR, 0, 3.2, ZG - 0.18, ZG, 'concreto', CON2);
  caja(9.45, 9.95, 0, 3.2, ZG - 0.18, ZG, 'concreto', CON2);
  caja(XW, 4.4, 0, 3.2, ZG - 0.18, ZG, 'concreto', CON2);
  ventana('frente', 9.98, 13.4, 1.98, 3.15, ZG, {vidrio: GLD, marco: DK, nx: 2});
  ventana('frente', 4.43, 9.42, 1.98, 3.15, ZG, {vidrio: GLD, marco: DK, nx: 4});
  caja(9.95, 13.42, 1.88, 1.98, ZG - 0.08, ZG, 'ladrillo', 0x7d4a37);
  caja(4.4, 9.45, 1.88, 1.98, ZG - 0.08, ZG, 'ladrillo', 0x7d4a37);
  // Low concrete plinth
  caja(XW, XR, 0, 0.18, ZG - 0.28, ZG, 'concreto', 0x858177);

  // ---------- Upper floors, main facade ----------
  for (let k = 0; k < 3; k++) {
    const y = S[k], t = y + H;
    // Projecting wing: glazed front, wrapping round the right corner
    ventana('frente', XW + 0.35, XJ, y, t, ZW, {vidrio: GL, marco: DK, nx: 4});
    ventana('der', ZW, ZM, y, t, XJ, {vidrio: GL, marco: DK});
    caja(XJ, XJ + 0.05, y, t, ZM - 0.55, ZM - 0.48, 'metal', DK);
    caja(XW + 0.25, XJ + 0.07, t, t + 0.15, ZW - 0.08, ZW, 'concreto', CON);
    caja(XJ, XJ + 0.07, t, t + 0.15, ZW, ZM, 'concreto', CON);
    // Recessed right-hand section
    const a = k === 0 ? XJ + 0.05 : 10.2;
    const b = k === 0 ? 13.1 : 13.2;
    ventana('frente', a, b, y, t, ZM, {vidrio: GL, marco: DK});
    const m = a + (k === 0 ? 0.55 : 0.22);
    caja(m, m + 0.07, y, t, ZM - 0.06, ZM, 'metal', DK);
    caja(a, b + 0.06, t, t + 0.15, ZM - 0.1, ZM, 'concreto', CON);
  }

  // Set-back top floor and planted terrace
  ventana('frente', 4.5, 9.3, 11.95, 13.75, ZM, {vidrio: GL, marco: WOOD, nx: 5});
  ventana('frente', 10.2, 13.2, 12.6, 13.75, ZM, {vidrio: GL, marco: DK, nx: 3});
  baranda('frente', XW + 0.1, XJ - 0.1, 11.65, ZW + 0.1, {alto: 0.8, color: DK, cada: 0.3});
  baranda('der', ZW + 0.1, ZM, 11.65, XJ - 0.1, {alto: 0.8, color: DK, cada: 0.3});
  baranda('izq', ZW + 0.1, ZM, 11.65, XW + 0.1, {alto: 0.8, color: DK, cada: 0.3});
  caja(4.4, 9.3, 11.65, 11.95, 0.42, 0.85, 'concreto', 0x6b5a4a);
  for (let i = 0; i < 9; i++) {
    const x = 4.45 + i * 0.53;
    caja(x, x + 0.48, 11.95, 12.25 + ((i * 7) % 5) * 0.09, 0.45, 0.82, 'liso', i % 2 ? 0x59713a : 0x748442);
  }

  // ---------- Left side of the front wing (x = 4) ----------
  ventana('izq', 0.9, 5.3, 4.45, 5.85, XW, {vidrio: GLD, marco: DK, nx: 4});
  caja(XW - 0.08, XW, 5.85, 6.0, 0.75, 5.45, 'concreto', CON);
  for (let k = 1; k < 3; k++) {
    const y = S[k], t = y + H;
    ventana('izq', 4.2, 5.8, y - 0.1, t, XW, {vidrio: GL, marco: WOOD, nx: 2});
    caja(XW - 0.1, XW, t, t + 0.15, 4.05, 5.95, 'concreto', CON);
    caja(XW - 0.38, XW, y - 0.4, y, 4.1, 5.9, 'metal', 0x252525);
    for (let i = 0; i < 6; i++) {
      const z = 4.15 + i * 0.285;
      caja(XW - 0.33, XW - 0.08, y, y + 0.2 + ((i * 3) % 4) * 0.08, z, z + 0.25, 'liso', i % 2 ? 0x6d7d3e : 0x86894f);
    }
  }
  // Green wall in its dark frame
  caja(XW - 0.12, XW, 6.25, 11.3, 0.45, 3.5, 'metal', 0x292a28);
  const verdes = [0x4c6237, 0x5d4a4b, 0x6b8a3d, 0x59424c, 0x71805a, 0x445635];
  for (let i = 0; i < 6; i++) for (let j = 0; j < 9; j++) {
    const z = 0.52 + i * 0.485, y = 6.35 + j * 0.54;
    const c = verdes[(Math.floor((i * 2 + j) / 2) + (i * j) % 2) % 6];
    caja(XW - 0.2 - ((i * 5 + j * 3) % 4) * 0.03, XW - 0.12, y, y + 0.54, z, z + 0.485, 'liso', c);
  }
  ventana('izq', 3.0, 6.5, 12.6, 13.75, XW, {vidrio: GL, marco: WOOD, nx: 4});
  ventana('izq', 5.0, 5.35, 1.3, 1.65, XW, {vidrio: GLD, marco: DK, grosor: 0.04});

  // ---------- Set-back front of the left body (z = 6.9) ----------
  for (let k = 0; k < 4; k++) {
    const y = 1.5 + k * 2.7;
    ventana('frente', 3.1, 3.55, y, y + 1.6, ZL, {vidrio: GLD, marco: DK, grosor: 0.05});
  }
  ventana('frente', 1.0, 3.6, 12.6, 13.75, ZL, {vidrio: GL, marco: WOOD, nx: 3});

  // ---------- Left facade (x = 0.4) ----------
  // White slatted garage gate
  caja(XL - 0.05, XL, 0, 2.4, 8.2, 13.2, 'metal', 0x3a3a39);
  for (let i = 0; i < 20; i++) {
    const z = 8.25 + i * 0.247;
    caja(XL - 0.1, XL - 0.05, 0.05, 2.3, z, z + 0.15, 'metal', 0xdedfdc);
  }
  caja(XL - 0.12, XL, 2.4, 2.65, 8.0, 13.4, 'concreto', CON);
  // Planter ledge above the gate
  caja(XL - 0.25, XL, 2.65, 3.2, 7.4, 18.6, 'ladrillo', BR2);
  for (let i = 0; i < 14; i++) {
    const z = 7.5 + i * 0.78;
    caja(XL - 0.22, XL, 3.2, 3.4 + ((i * 3) % 4) * 0.08, z, z + 0.72, 'liso', i % 2 ? 0x4c6434 : 0x5f7540);
  }
  const lado = [
    [8.0, 10.2, 3.75, 5.85, 3],
    [13.0, 16.5, 4.6, 5.85, 3],
    [8.0, 12.4, 7.3, 8.55, 4],
    [14.2, 17.8, 7.3, 8.55, 3],
    [8.6, 11.6, 10.0, 11.25, 3],
    [14.2, 17.2, 10.0, 11.25, 3]
  ];
  for (const [a, b, y0, y1, n] of lado) {
    ventana('izq', a, b, y0, y1, XL, {vidrio: GL, marco: WOOD, nx: n});
    caja(XL - 0.1, XL, y1, y1 + 0.16, a - 0.15, b + 0.15, 'concreto', CON);
  }
  ventana('izq', 7.5, 18.9, 12.6, 13.75, XL, {vidrio: GL, marco: WOOD, nx: 10});

  // ---------- Back facade ----------
  for (let k = 0; k < 4; k++) {
    const y = 4.6 + k * 2.7, t = y + (k === 3 ? 1.15 : H);
    const col = [[1.2, 3.6], [5.0, 8.4], [9.8, 13.0]];
    for (const [a, b] of col) {
      ventana('fondo', a, b, y, t, ZB, {vidrio: GL, marco: DK, nx: 3});
      if (k < 3) caja(a - 0.1, b + 0.1, t, t + 0.15, ZB, ZB + 0.06, 'concreto', CON);
    }
  }
  ventana('fondo', 5.0, 8.4, 1.4, 2.7, ZB, {vidrio: GLD, marco: DK, nx: 3});
  caja(10.4, 11.4, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x4a4a48);
}
