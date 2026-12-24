export const medidas = { ancho: 16.8, fondo: 9.6, alto: 5.95 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb8704f, BRICK2 = 0xa8644a, HOLE = 0x2b1a14, CONC = 0x9a9187;
  const ROOF = 0xb4b7b6, DARK = 0x332d29, WOOD = 0x8a6242;
  const XL = 0.15, XR = 16.65, XC = 8.5, HB = 3.1, HL = 3.15, HR = 3.4, HC = 5.7;
  const ZB = 9.5, ZF = -0.35, ZR = 9.6;
  const D0 = 5.35, D1 = 8.1, DH = 2.95, REC = 0.6;
  const h = x => x <= XC
    ? HL + (x - XL) * (HC - HL) / (XC - XL)
    : HR + (XR - x) * (HC - HR) / (XR - XC);

  // ---------- Walls, with a real recess at the entrance ----------
  caja(XL, XR, 0, HB, REC, ZB, 'ladrillo', BRICK2);
  caja(XL, D0, 0, HB, 0, REC, 'ladrillo', BRICK);
  caja(D1, XR, 0, HB, 0, REC, 'ladrillo', BRICK);
  caja(D0, D1, DH, HB, 0, REC, 'concreto', CONC);

  // Gables, front and back
  for (const [z, c] of [[0, BRICK], [ZB, BRICK2]]) {
    cuad([XL, HB, z], [XC, HB, z], [XC, HC, z], [XL, HL, z], 'ladrillo', c);
    cuad([XC, HB, z], [XR, HB, z], [XR, HR, z], [XC, HC, z], 'ladrillo', c);
  }
  // Side wall strips up to the eaves
  pano('izq', 0, ZB, HB, HL, XL, 'ladrillo', BRICK2);
  pano('der', 0, ZB, HB, HR, XR, 'ladrillo', BRICK2);

  // ---------- Two-slope corrugated roof, ridge running to the back ----------
  const T = 0.08;
  for (const [a, b] of [[0, XC], [XC, 16.8]]) {
    const n = 10, dz = (ZR - ZF) / n;
    for (let i = 0; i < n; i++) {
      const z0 = ZF + i * dz, z1 = z0 + dz;
      const tones = [ROOF, 0xa6aaaa, 0xbfc1be, 0x9fa19e];
      const c = tones[(i * 3 + (a > 0 ? 1 : 0)) % 4];
      cuad([a, h(a) + T, z0], [b, h(b) + T, z0], [b, h(b) + T, z1], [a, h(a) + T, z1], 'metal', c);
    }
    // underside
    cuad([a, h(a), ZF], [b, h(b), ZF], [b, h(b), ZR], [a, h(a), ZR], 'metal', 0x5b5651);
    // corrugation ribs
    for (let z = ZF + 0.1; z < ZR - 0.12; z += 0.3) {
      const t = T + 0.045;
      cuad([a, h(a) + T, z], [b, h(b) + T, z], [b, h(b) + t, z + 0.05], [a, h(a) + t, z + 0.05], 'metal', 0xc6c8c6);
      cuad([a, h(a) + t, z + 0.05], [b, h(b) + t, z + 0.05], [b, h(b) + T, z + 0.1], [a, h(a) + T, z + 0.1], 'metal', 0x8f9392);
    }
    // dark front and back edges
    for (const z of [ZF, ZR]) {
      cuad([a, h(a) - 0.07, z], [b, h(b) - 0.07, z], [b, h(b) + T + 0.03, z], [a, h(a) + T + 0.03, z], 'liso', DARK);
    }
    // timber rafter against the facade
    cuad([a, h(a) - 0.1, -0.04], [b, h(b) - 0.1, -0.04], [b, h(b), -0.04], [a, h(a), -0.04], 'liso', 0x40342c);
  }
  // eave edges
  pano('izq', ZF, ZR, h(0) - 0.04, h(0) + T, 0, 'metal', 0x77736d);
  pano('der', ZF, ZR, h(16.8) - 0.04, h(16.8) + T, 16.8, 'metal', 0x77736d);
  // ridge cap
  const yr = HC + T + 0.12;
  cuad([XC - 0.3, h(XC - 0.3) + T + 0.05, ZF], [XC, yr, ZF], [XC, yr, ZR], [XC - 0.3, h(XC - 0.3) + T + 0.05, ZR], 'metal', 0x8d8f8d);
  cuad([XC, yr, ZF], [XC + 0.3, h(XC + 0.3) + T + 0.05, ZF], [XC + 0.3, h(XC + 0.3) + T + 0.05, ZR], [XC, yr, ZR], 'metal', 0x8d8f8d);
  // purlin ends under the front overhang
  for (const x of [1.2, 2.9, 4.6, 6.3, 10.6, 12.3, 14.0, 15.7]) {
    caja(x - 0.05, x + 0.05, h(x) - 0.13, h(x) - 0.02, -0.3, 0.02, 'liso', 0x4a3a2e);
  }

  // ---------- Clay block tonal variation ----------
  const tonos = [0xc98262, 0x9c5840, 0xc27752, 0x8f5a48, 0xd08f6c];
  const bw = 0.4, bh = 0.23;
  for (let j = 0; j < 23; j++) {
    for (let i = 0; i < 41; i++) {
      const k = (i * 37 + j * 53 + i * j * 7) % 19;
      if (k > 3) continue;
      const x0 = XL + 0.03 + i * bw + (j % 2) * 0.2, x1 = x0 + bw - 0.03;
      const y0 = 0.1 + j * bh, y1 = y0 + bh - 0.03;
      if (x1 > XR) continue;
      if (y1 > Math.min(h(x0), h(x1)) - 0.12) continue;
      if (x1 > D0 - 0.05 && x0 < D1 + 0.35 && y0 < HB) continue;
      pano('frente', x0, x1, y0, y1, -0.008, 'ladrillo', tonos[(i + j * 2) % 5]);
    }
  }

  // ---------- Ventilation gaps left between the blocks ----------
  const filas = [3.28, 3.62, 3.96, 4.3, 4.64, 4.98];
  for (let j = 0; j < filas.length; j++) {
    const y = filas[j];
    for (let x = 0.6 + (j % 2) * 0.33; x < 16.3; x += 0.66) {
      const x1 = x + 0.15;
      if (y + 0.2 > Math.min(h(x), h(x1)) - 0.14) continue;
      if (x1 > 6.75 && x < 10.35 && y + 0.2 > 3.98) continue; // sign
      if (x1 > 4.7 && x < 8.45 && y < 3.7) continue;         // canopy
      pano('frente', x, x1, y, y + 0.19, -0.014, 'liso', HOLE);
    }
  }
  // stepped gaps right below the roof line
  for (let x = 1.4; x < 16; x += 0.52) {
    const y = Math.min(h(x), h(x + 0.16)) - 0.33;
    if (x > 6.6 && x < 10.4) continue;
    pano('frente', x, x + 0.16, y, y + 0.17, -0.016, 'liso', HOLE);
  }

  // ---------- Entrance ----------
  caja(D1, D1 + 0.3, 0, HB, -0.05, 0.1, 'concreto', 0xa39a8e);
  caja(D0 - 0.08, D0, 0, DH, -0.05, 0.1, 'metal', 0x6b6a68);
  // dark glazed back of the recess
  ventana('frente', D0 + 0.03, D1 - 0.03, 0.05, DH - 0.03, REC, {vidrio: 0x1d2022, marco: 0x3a322c, grosor: 0.06, saliente: 0.05, nx: 3, ny: 2});
  // white glazed inner door
  caja(6.5, 7.1, 0, 2.05, REC - 0.14, REC, 'liso', 0xd9d6cc);
  ventana('frente', 6.6, 7.0, 0.95, 1.92, REC - 0.14, {vidrio: 0x59656a, marco: 0xe4e1d8, grosor: 0.04, saliente: 0.03, ny: 2});
  // boards stored just inside
  caja(5.42, 5.62, 0, 2.5, 0.25, REC, 'liso', 0x9b7650);
  caja(5.66, 5.86, 0, 2.2, 0.35, REC, 'liso', 0xb08a60);
  caja(7.65, 7.85, 0, 1.35, 0.3, REC, 'liso', 0xb98f62);

  // Folded-back barred gate, left of the opening
  const g0 = 3.5, g1 = 5.27, gz = -0.14;
  for (const y of [0.1, 0.95, 1.8, 2.7]) caja(g0, g1, y, y + 0.05, gz, 0, 'metal', 0x9b9995);
  for (let i = 0; i <= 13; i++) {
    const x = g0 + i * (g1 - g0 - 0.03) / 13;
    caja(x, x + 0.03, 0.04, 2.8, gz - 0.02, gz + 0.02, 'metal', i % 13 === 0 ? 0x7c7a77 : 0xaaa8a3);
  }

  // Sloping sheet-metal canopy
  const c0 = 4.8, c1 = 8.3, cz = -1.0, cy0 = 3.06, cy1 = 3.56;
  inclinado(c0, c1, cy0 + 0.04, cz, cy1 + 0.04, 0, 'metal', 0x7d8b9b);
  cuad([c0, cy0, cz], [c1, cy0, cz], [c1, cy1, 0], [c0, cy1, 0], 'metal', 0x4d555e);
  pano('frente', c0, c1, cy0 - 0.03, cy0 + 0.05, cz, 'metal', 0x5c6874);
  for (let i = 0; i <= 14; i++) {
    const x = c0 + i * (c1 - c0 - 0.05) / 14;
    cuad([x, cy0 + 0.06, cz], [x + 0.05, cy0 + 0.06, cz], [x + 0.05, cy1 + 0.06, 0], [x, cy1 + 0.06, 0], 'metal', 0x97a4b1);
  }
  for (const x of [c0, c1]) {
    cuad([x, cy0, cz], [x, cy0 + 0.05, cz], [x, cy1 + 0.05, 0], [x, cy1 - 0.02, 0], 'metal', 0x5c6874);
    cuad([x, 2.75, 0], [x, 2.81, 0], [x, cy0 + 0.05, cz + 0.05], [x, cy0 - 0.01, cz + 0.05], 'metal', 0x4d4a47);
  }

  // ---------- Carpentry sign ----------
  caja(6.85, 10.25, 3.98, 5.06, -0.12, 0.02, 'liso', 0xb9c67f);
  aviso('frente', 6.89, 10.21, 4.3, 5.03, -0.13, 'CARPINTERÍA', {fondo: 0xc5d188, tinta: 0x3b5a34});
  aviso('frente', 6.89, 10.21, 4.01, 4.29, -0.13, '316 750 6731', {fondo: 0xc5d188, tinta: 0x2d4637});

  // ---------- Facade details ----------
  // rough plaster patch
  pano('frente', 8.9, 10.05, 0.45, 2.6, -0.018, 'concreto', 0xc9b9ab);
  pano('frente', 9.12, 9.82, 0.75, 2.35, -0.022, 'concreto', 0xb09a8b);
  // timber sheets against the left side
  caja(2.6, 3.42, 0, 2.7, -0.08, 0, 'liso', WOOD);
  caja(2.2, 2.62, 0, 2.25, -0.05, 0, 'liso', 0x7a5a45);
  // dark slabs leaning on the right side
  const losas = [[10.1, 10.6, 2.7], [10.68, 11.25, 1.75], [11.3, 11.75, 1.95], [11.8, 12.3, 2.65], [12.36, 12.85, 2.2], [12.92, 13.35, 2.7], [14.95, 15.5, 1.7]];
  for (let i = 0; i < losas.length; i++) {
    const [a, b, y] = losas[i];
    caja(a, b, 0, y, -0.1 - (i % 2) * 0.05, 0, 'liso', i % 2 ? 0x2f343b : 0x24282e);
  }
  // pipe down from the roof line
  caja(12.62, 12.7, 2.5, h(12.7) - 0.03, -0.09, 0, 'metal', 0x4b4038);
  // vertical painted sign at the right end
  caja(15.85, 16.6, 0.4, 2.45, -0.05, 0, 'liso', 0xc9a13c);
  aviso('frente', 15.88, 16.57, 1.45, 2.4, -0.06, 'ASADERO', {fondo: 0xc9a13c, tinta: 0x8e2a1f});
  aviso('frente', 15.88, 16.57, 0.45, 1.4, -0.06, 'CARNE', {fondo: 0xc9a13c, tinta: 0x8e2a1f});
  // damp, dirty base course
  pano('frente', XL, 2.2, 0, 0.3, -0.02, 'concreto', 0x80675a);
  pano('frente', 8.4, 10.1, 0, 0.3, -0.024, 'concreto', 0x80675a);
  pano('frente', 13.35, 15.85, 0, 0.3, -0.02, 'concreto', 0x80675a);

  // ---------- Party walls and back: concrete tie columns ----------
  for (const z of [0.1, 3.2, 6.3, 9.2]) {
    caja(XL - 0.03, XL + 0.1, 0, HB, z, z + 0.25, 'concreto', CONC);
    caja(XR - 0.1, XR + 0.03, 0, HB, z, z + 0.25, 'concreto', CONC);
  }
  for (const x of [0.2, 4.3, 8.4, 12.5, 16.35]) {
    caja(x, x + 0.25, 0, HB, ZB - 0.1, ZB + 0.03, 'concreto', CONC);
  }
  caja(XL, XR, HB - 0.2, HB, ZB - 0.1, ZB + 0.03, 'concreto', CONC);
  ventana('fondo', 5.6, 7.0, 1.5, 2.5, ZB, {vidrio: 0x4d5a60, marco: 0x6b6a68, nx: 2});
  ventana('fondo', 10.0, 11.4, 1.5, 2.5, ZB, {vidrio: 0x4d5a60, marco: 0x6b6a68, nx: 2});
}
