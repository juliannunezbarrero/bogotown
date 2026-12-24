export const medidas = { ancho: 27.7, fondo: 29.1, alto: 9.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8583a, LAD2 = 0x8f4a32, CON = 0xb9b4a8, BLA = 0xdfe3e4;
  const AZU = 0x9fc0d0, VID = 0x5f7f90, MAR = 0xe4e6e6, MOR = 0x5b3f86, OSC = 0x3a3d42;
  const X0 = 0.12, X1 = 27.58, ZW = 1.85, ZB = 28.98, ZF = 0.15, C0 = 7.2, C1 = 20.8;

  // Main volumes: full-width body and projecting centre
  caja(X0, X1, 0, 8.5, ZW, ZB, 'ladrillo', LAD);
  caja(C0, C1, 0, 8.5, ZF, ZW, 'ladrillo', LAD);

  // Parapets
  caja(X0, C0, 8.5, 9.0, ZW, ZW + 0.25, 'ladrillo', LAD);
  caja(C1, X1, 8.5, 9.0, ZW, ZW + 0.25, 'ladrillo', LAD);
  caja(C0, C1, 8.5, 9.2, ZF, ZF + 0.25, 'ladrillo', LAD);
  caja(C0, C0 + 0.25, 8.5, 9.2, ZF + 0.25, ZW + 0.25, 'ladrillo', LAD);
  caja(C1 - 0.25, C1, 8.5, 9.2, ZF + 0.25, ZW + 0.25, 'ladrillo', LAD);
  caja(X0, X0 + 0.25, 8.5, 9.0, ZW + 0.25, ZB, 'ladrillo', LAD);
  caja(X1 - 0.25, X1, 8.5, 9.0, ZW + 0.25, ZB, 'ladrillo', LAD);
  caja(X0 + 0.25, X1 - 0.25, 8.5, 9.0, ZB - 0.25, ZB, 'ladrillo', LAD);

  // Copings
  caja(0.02, C0, 9.0, 9.1, ZW - 0.1, ZW + 0.3, 'concreto', CON);
  caja(C1, 27.68, 9.0, 9.1, ZW - 0.1, ZW + 0.3, 'concreto', CON);
  caja(C0 - 0.08, C1 + 0.08, 9.2, 9.3, ZF - 0.12, ZF + 0.3, 'concreto', CON);
  caja(C0 - 0.08, C0 + 0.3, 9.2, 9.3, ZF + 0.3, ZW + 0.3, 'concreto', CON);
  caja(C1 - 0.3, C1 + 0.08, 9.2, 9.3, ZF + 0.3, ZW + 0.3, 'concreto', CON);
  caja(0.02, 0.42, 9.0, 9.1, ZW + 0.3, 29.08, 'concreto', CON);
  caja(27.28, 27.68, 9.0, 9.1, ZW + 0.3, 29.08, 'concreto', CON);
  caja(0.42, 27.28, 9.0, 9.1, ZB - 0.3, 29.08, 'concreto', CON);

  // Low-pitched metal roof behind the parapet
  const r0 = 0.5, r1 = 27.2, za = 2.3, zb = 28.6, zm0 = 15.1, zm1 = 15.8, yr = 9.8;
  inclinado(r0, r1, 8.5, za, yr, zm0, 'metal', 0x9a5a48);
  inclinado(r0, r1, 8.5, zb, yr, zm1, 'metal', 0x9a5a48);
  techo(r0, r1, zm0, zm1, yr, 'metal', 0x7e4a3d);
  for (const x of [r0, r1])
    cuad([x, 8.5, za], [x, 8.5, zb], [x, yr, zm1], [x, yr, zm0], 'liso', 0x8a6a5c);
  for (let i = 0; i < 4; i++) {
    const x = 4 + i * 6;
    cuad([x, 8.72, 4], [x + 1.2, 8.72, 4], [x + 1.2, 9.73, 13.95], [x, 9.73, 13.95], 'liso', 0xd5dcd8);
  }

  // Plinth and slab line
  caja(C0 - 0.05, C1 + 0.05, 0, 0.5, ZF - 0.06, ZF, 'concreto', 0x8b8880);
  caja(X0, C0, 0, 0.5, ZW - 0.06, ZW, 'concreto', 0x8b8880);
  caja(C1, X1, 0, 0.5, ZW - 0.06, ZW, 'concreto', 0x8b8880);
  caja(C0 - 0.05, C1 + 0.05, 4.0, 4.3, ZF - 0.1, ZF, 'concreto', CON);
  caja(X0, C0, 4.0, 4.3, ZW - 0.1, ZW, 'concreto', CON);
  caja(C1, X1, 4.0, 4.3, ZW - 0.1, ZW, 'concreto', CON);

  // Upper floor, left wing: mostly brick
  rejilla(0.7, 6.8, 5.0, 7.2, 2, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, ZW, {vidrio: VID, marco: MAR, nx: 3, ny: 2}), {margenX: 0.35, margenY: 0});

  // Upper floor, centre: long white and pale blue band
  caja(9.8, C1, 4.5, 7.4, ZF - 0.08, ZF, 'liso', BLA);
  rejilla(10.0, 20.6, 4.75, 7.15, 5, 1, (a, b, c, d, i) =>
    ventana('frente', a, b, c, d, ZF - 0.08, {vidrio: i < 2 ? 0xc3d2d8 : AZU, marco: MAR, nx: 3, ny: 2, saliente: 0.05}), {margenX: 0.08, margenY: 0});
  ventana('frente', 7.8, 9.3, 5.0, 7.2, ZF, {vidrio: VID, marco: MAR, nx: 2, ny: 2});

  // Upper floor, right wing: band continues, then the grey panel
  caja(C1, 27.4, 4.5, 7.4, ZW - 0.08, ZW, 'liso', BLA);
  rejilla(20.95, 24.7, 4.75, 7.15, 2, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, ZW - 0.08, {vidrio: AZU, marco: MAR, nx: 3, ny: 2}), {margenX: 0.08, margenY: 0});
  caja(24.9, 27.3, 4.6, 7.3, ZW - 0.16, ZW - 0.08, 'metal', 0x777b80);
  for (let i = 0; i < 4; i++)
    pano('frente', 25.15 + i * 0.52, 25.45 + i * 0.52, 4.9, 7.0, ZW - 0.17, 'liso', 0x4c5056);

  // Ground floor, left wing
  rejilla(0.7, 6.8, 1.2, 3.3, 2, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, ZW, {vidrio: VID, marco: MAR, nx: 3, ny: 2}), {margenX: 0.35, margenY: 0});

  // Ground floor, centre: windows, glazed entrance and canopy
  for (const x of [7.8, 10.1])
    ventana('frente', x, x + 1.8, 1.2, 3.3, ZF, {vidrio: VID, marco: MAR, nx: 2, ny: 2});
  ventana('frente', 12.5, 15.5, 0.05, 3.1, ZF - 0.06, {vidrio: 0x46606c, marco: OSC, nx: 4, ny: 2});
  caja(12.1, 15.9, 3.35, 3.55, -0.9, ZF, 'metal', OSC);
  caja(16.4, C1, 0.5, 1.9, ZF - 0.05, ZF, 'liso', MOR);
  rejilla(16.5, 20.7, 2.0, 3.5, 2, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, ZF, {vidrio: VID, marco: MAR, nx: 3}), {margenX: 0.12, margenY: 0});

  // Ground floor, right wing with purple base
  caja(C1, X1, 0.5, 1.9, ZW - 0.05, ZW, 'liso', MOR);
  rejilla(21.0, 27.4, 2.0, 3.5, 3, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, ZW, {vidrio: VID, marco: MAR, nx: 2}), {margenX: 0.12, margenY: 0});

  // Brick piers
  for (const x of [C0, 9.45, 15.95])
    caja(x, x + 0.3, 0.5, x > 10 ? 4.0 : 8.5, ZF - 0.1, ZF, 'ladrillo', LAD2);
  for (const x of [X0, 3.6])
    caja(x, x + 0.3, 0.5, 8.5, ZW - 0.1, ZW, 'ladrillo', LAD2);
  caja(X1 - 0.18, X1, 0.5, 8.5, ZW - 0.1, ZW, 'ladrillo', LAD2);

  // Sides: regular bays on both floors
  for (const lado of [['izq', X0], ['der', X1]]) {
    const cara = lado[0], p = lado[1];
    for (let f = 0; f < 2; f++) {
      const y0 = f ? 5.0 : 1.3, y1 = f ? 7.2 : 3.3;
      rejilla(2.6, 28.4, y0, y1, 6, 1, (a, b, c, d) =>
        ventana(cara, a, b, c, d, p, {vidrio: VID, marco: MAR, nx: 3, ny: 2}), {margenX: 0.7, margenY: 0});
    }
    const s0 = cara === 'izq' ? 0.04 : X1, s1 = cara === 'izq' ? X0 : 27.66;
    caja(s0, s1, 4.0, 4.3, ZW, ZB, 'concreto', CON);
  }

  // Back
  for (let f = 0; f < 2; f++)
    rejilla(0.8, 26.9, f ? 5.0 : 1.3, f ? 7.2 : 3.3, 6, 1, (a, b, c, d, i) => {
      if (f === 0 && i === 3) return;
      ventana('fondo', a, b, c, d, ZB, {vidrio: VID, marco: MAR, nx: 3, ny: 2});
    }, {margenX: 0.8, margenY: 0});
  caja(14.8, 17.2, 0, 2.8, ZB, ZB + 0.06, 'metal', 0x6d7276);
  caja(X0, X1, 4.0, 4.3, ZB, ZB + 0.08, 'concreto', CON);
}
