export const medidas = { ancho: 14.0, fondo: 25.4, alto: 9.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5825f, BR2 = 0xa67453, AM = 0xc9a548, BL = 0xe4e2dc, VI = 0x59656c;
  const TE = 0x9b8d80, GR = 0x8b8984, OS = 0x4a4744;
  const L = 0.08, R = 13.92, M = 6.9, B = 25.1;
  const ZB = 12;                       // back of the tall front block
  const XP = 3.2, HL = 8.1, HP = 9.35, HR = 8.8, HW = 7.4;
  const zf = x => x * 0.8 / 6.9;       // oblique main facade
  const P = (x, y, d) => [x, y, zf(x) - d];

  // ---------- Tall front block ----------
  caja(L, M, 0, HL, 0.8, ZB, 'ladrillo', BR);
  caja(XP, M, HL, HR, 0.8, ZB, 'ladrillo', BR);
  // oblique facade
  cuad(P(L, 0, 0), P(XP, 0, 0), P(XP, HP, 0), P(L, HL, 0), 'ladrillo', BR);
  cuad(P(XP, 0, 0), P(M, 0, 0), P(M, HR, 0), P(XP, HR, 0), 'ladrillo', BR);
  // left return between the oblique facade and the box
  cuad(P(L, 0, 0), [L, 0, 0.8], [L, HL, 0.8], P(L, HL, 0), 'ladrillo', BR);
  // lean-to roof, its high side wall and back gable
  cuad(P(L, HL, 0), P(XP, HP, 0), [XP, HP, ZB], [L, HL, ZB], 'liso', TE);
  cuad(P(XP, HL, 0), P(XP, HP, 0), [XP, HP, ZB], [XP, HL, ZB], 'ladrillo', BR);
  cuad([L, HL, ZB], [XP, HL, ZB], [XP, HP, ZB], [L, HL + 0.01, ZB], 'ladrillo', BR);
  // flat roof
  cuad(P(XP, HR + 0.01, 0), P(M, HR + 0.01, 0), [M, HR + 0.01, ZB], [XP, HR + 0.01, ZB], 'concreto', GR);
  // brick-on-edge coping
  cuad(P(L, HL - 0.13, 0.03), P(XP, HP - 0.13, 0.03), P(XP, HP, 0.03), P(L, HL, 0.03), 'ladrillo', BR2);
  cuad(P(L, HL, 0.03), P(XP, HP, 0.03), P(XP, HP, 0), P(L, HL, 0), 'ladrillo', BR2);
  cuad(P(XP, HR - 0.13, 0.03), P(M, HR - 0.13, 0.03), P(M, HR, 0.03), P(XP, HR, 0.03), 'ladrillo', BR2);
  cuad(P(XP, HR, 0.03), P(M, HR, 0.03), P(M, HR, 0), P(XP, HR, 0), 'ladrillo', BR2);
  caja(M, M + 0.03, HR - 0.13, HR, 0.8, ZB, 'ladrillo', BR2);

  // window on the oblique facade, with frame, sill and security bars
  const vob = (a0, a1, y0, y1, bars, rails) => {
    const g = 0.06, d = 0.06;
    const q = (x0, x1, b0, b1, dd, mat, col) =>
      cuad(P(x0, b0, dd), P(x1, b0, dd), P(x1, b1, dd), P(x0, b1, dd), mat, col);
    q(a0, a1, y0, y1, 0.02, 'vidrio', VI);
    q(a0, a0 + g, y0, y1, d, 'metal', BL);
    q(a1 - g, a1, y0, y1, d, 'metal', BL);
    q(a0, a1, y0, y0 + g, d, 'metal', BL);
    q(a0, a1, y1 - g, y1, d, 'metal', BL);
    // frame returns
    cuad(P(a0, y0, 0), P(a0, y0, d), P(a0, y1, d), P(a0, y1, 0), 'metal', BL);
    cuad(P(a1, y0, 0), P(a1, y0, d), P(a1, y1, d), P(a1, y1, 0), 'metal', BL);
    cuad(P(a0, y1, 0), P(a1, y1, 0), P(a1, y1, d), P(a0, y1, d), 'metal', BL);
    for (let i = 1; i < bars; i++) {
      const x = a0 + (a1 - a0) * i / bars;
      q(x - 0.013, x + 0.013, y0, y1, d + 0.01, 'metal', BL);
    }
    for (let j = 1; j <= rails; j++) {
      const y = y0 + (y1 - y0) * j / (rails + 1);
      q(a0, a1, y - 0.015, y + 0.015, d + 0.012, 'metal', BL);
    }
    // brick sill
    q(a0 - 0.08, a1 + 0.08, y0 - 0.1, y0, 0.09, 'ladrillo', BR2);
    cuad(P(a0 - 0.08, y0, 0.09), P(a1 + 0.08, y0, 0.09), P(a1 + 0.08, y0, 0), P(a0 - 0.08, y0, 0), 'ladrillo', BR2);
  };
  vob(3.08, 3.74, 6.4, 7.8, 5, 1);      // narrow top-floor window
  vob(4.65, 5.8, 4.0, 5.4, 9, 2);       // barred middle-floor window
  vob(1.2, 2.4, 1.0, 2.3, 9, 2);        // ground floor, behind the hedge
  vob(4.65, 5.8, 1.0, 2.3, 9, 2);

  // conduit near the right corner
  cuad(P(6.62, 0, 0.05), P(6.68, 0, 0.05), P(6.68, 6.7, 0.05), P(6.62, 6.7, 0.05), 'metal', 0x77706a);
  cuad(P(6.62, 0, 0), P(6.62, 0, 0.05), P(6.62, 6.7, 0.05), P(6.62, 6.7, 0), 'metal', 0x77706a);
  cuad(P(6.68, 0, 0), P(6.68, 0, 0.05), P(6.68, 6.7, 0.05), P(6.68, 6.7, 0), 'metal', 0x77706a);

  // small vent on the roof
  caja(3.7, 4.0, HR, HR + 0.4, 2.2, 2.5, 'metal', GR);

  // ---------- Set-back wing and rear body ----------
  const ZW = 5.3, ZR = 15, HRG = 8.3;
  caja(M, R, 0, HW, ZW, B, 'ladrillo', BR);
  caja(L, M, 0, HW, ZB, B, 'ladrillo', BR);
  const h12 = HW + (HRG - HW) * (ZB - ZW) / (ZR - ZW);
  inclinado(M, R, HW + 0.02, ZW, HRG, ZR, 'liso', TE);
  inclinado(L, M, h12, ZB, HRG, ZR, 'liso', TE);
  inclinado(L, R, HRG, ZR, HW + 0.02, B, 'liso', TE);
  cuad([R, HW, ZW], [R, HRG, ZR], [R, HW, B], [R, HW, ZR], 'ladrillo', BR);
  cuad([L, HW, ZB], [L, h12, ZB], [L, HRG, ZR], [L, HW, B], 'ladrillo', BR);
  cuad([M, HW, ZW], [M, h12, ZB], [M, HW, ZB], [M, HW, ZB - 1], 'ladrillo', BR);
  // pale eaves and gutters
  caja(M, R, HW - 0.08, HW + 0.08, ZW - 0.14, ZW + 0.05, 'metal', 0xd5d3ce);
  caja(L, R, HW - 0.08, HW + 0.08, B - 0.05, B + 0.12, 'metal', 0xd5d3ce);
  caja(13.72, 13.8, 0, HW, ZW - 0.08, ZW, 'metal', 0xc9c6c0);

  // wing front windows
  const wo = { vidrio: VI, marco: BL };
  for (const y of [6.0, 3.4]) {
    ventana('frente', 7.05, 7.45, y, y + 1.25, ZW, { vidrio: VI, marco: BL, grosor: 0.05, ny: 2 });
    for (const x of [8.9, 11.6]) {
      ventana('frente', x, x + 1.4, y, y + 1.2, ZW, { vidrio: VI, marco: BL, nx: y < 5 ? 7 : 2, grosor: 0.05 });
      caja(x - 0.08, x + 1.48, y - 0.1, y, ZW - 0.09, ZW, 'ladrillo', BR2);
    }
  }
  // ground floor: door and windows
  caja(7.5, 8.55, 0, 2.25, ZW - 0.05, ZW, 'metal', OS);
  ventana('frente', 7.7, 8.35, 1.4, 2.05, ZW - 0.05, { vidrio: VI, marco: OS, grosor: 0.04, saliente: 0.03 });
  caja(7.3, 8.75, 2.4, 2.5, ZW - 0.6, ZW, 'concreto', GR);
  ventana('frente', 9.3, 10.9, 0.9, 2.2, ZW, { vidrio: VI, marco: BL, nx: 4 });
  ventana('frente', 11.7, 13.2, 0.9, 2.2, ZW, { vidrio: VI, marco: BL, nx: 4 });

  // satellite dish beside the tall block
  const dx = 7.4, dy = 8.0, dz = 5.55;
  caja(dx - 0.03, dx + 0.03, HW - 0.02, dy, dz, dz + 0.06, 'metal', GR);
  const c = [dx, dy, dz], N = 12;
  const rim = k => {
    const a = k * Math.PI * 2 / N;
    return [dx + 0.36 * Math.cos(a), dy + 0.36 * Math.sin(a), dz - 0.1 + 0.1 * Math.sin(a)];
  };
  for (let k = 0; k < N; k += 2) cuad(c, rim(k), rim(k + 1), rim(k + 2), 'metal', 0x8f9092);

  // ---------- Left side ----------
  pano('izq', 8.6, 11.8, 5.7, 7.9, L - 0.015, 'liso', AM);
  ventana('izq', 9.4, 10.9, 6.2, 7.4, L - 0.015, { vidrio: VI, marco: BL, nx: 2, saliente: 0.05 });
  for (const z of [13.6, 17.4, 21.2]) {
    ventana('izq', z, z + 1.4, 3.6, 4.9, L, { vidrio: VI, marco: BL, nx: 3 });
    ventana('izq', z, z + 1.4, 1.0, 2.2, L, { vidrio: VI, marco: BL, nx: 3 });
  }
  pano('izq', 13.0, 24.0, 5.7, 7.2, L - 0.015, 'liso', AM);
  for (const z of [13.6, 17.4, 21.2])
    ventana('izq', z, z + 1.4, 5.95, 7.0, L - 0.015, { vidrio: VI, marco: BL, nx: 2, saliente: 0.05 });

  // ---------- Right side of the wing: mostly party wall ----------
  ventana('der', 8.5, 9.2, 6.0, 7.1, R, wo);
  ventana('der', 18.0, 18.7, 6.0, 7.1, R, wo);

  // ---------- Back ----------
  pano('fondo', 0.6, 6.4, 5.7, 7.2, B + 0.015, 'liso', AM);
  pano('fondo', 7.6, 13.4, 5.7, 7.2, B + 0.015, 'liso', AM);
  for (const x of [1.1, 4.3, 8.1, 11.3]) {
    ventana('fondo', x, x + 1.6, 5.95, 7.0, B + 0.015, { vidrio: VI, marco: BL, nx: 2 });
    ventana('fondo', x, x + 1.6, 3.5, 4.8, B, { vidrio: VI, marco: BL, nx: 2 });
    ventana('fondo', x, x + 1.6, 0.3, 2.3, B, { vidrio: VI, marco: BL, nx: 2 });
  }
}
