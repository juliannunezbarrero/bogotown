export const medidas = { ancho: 10.0, fondo: 20.6, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5a45, LADO = 0x7f4938, CON = 0xa39a8c, REV = 0xb9ae97;
  const OSC = 0x23262a, VID = 0x39444c, BLA = 0xdcdcd6, GRI = 0x85888a;
  const AMA = 0xe6d535, VER = 0x2f9a78, AZU = 0x2b4a9a;
  const ZT = 1.6; // setback of the third floor

  // ---------- massing ----------
  caja(0, 10, 0, 3.3, 0.9, 13.3, 'concreto', 0x8d867b);
  caja(0, 10, 3.3, 6.2, 0, 13.3, 'ladrillo', LAD);
  caja(0, 10, 6.2, 8.3, ZT, 13.3, 'ladrillo', LAD);
  caja(0, 5.9, 0, 6.2, 13.3, 16.4, 'ladrillo', LADO);
  caja(0, 9.9, 0, 6.2, 16.4, 20.15, 'ladrillo', LADO);
  // underside of the first floor over the recessed shopfronts
  cuad([0, 3.29, 0], [10, 3.29, 0], [10, 3.29, 0.9], [0, 3.29, 0.9], 'concreto', 0x77726a);

  // ---------- ground floor ----------
  caja(0, 10, 0, 0.12, 0.05, 0.9, 'concreto', 0x9b958b);
  const pilares = [[0, 0.28], [3.55, 3.9], [5.35, 5.8], [9.72, 10]];
  for (const [a, b] of pilares) caja(a, b, 0, 3.3, 0, 0.9, 'concreto', 0x9c968c);
  // left shop
  ventana('frente', 0.35, 3.5, 0.15, 2.65, 0.9, {vidrio: OSC, marco: 0x6b6f70, nx: 4, ny: 2});
  // middle entrance
  ventana('frente', 3.95, 5.3, 0.12, 2.65, 0.9, {vidrio: 0x2b3032, marco: 0x55595b, nx: 2, ny: 1});
  // right shop
  ventana('frente', 5.88, 7.85, 0.12, 2.65, 0.9, {vidrio: OSC, marco: 0x55595b, nx: 2, ny: 1});
  ventana('frente', 7.95, 9.68, 0.15, 2.65, 0.9, {vidrio: OSC, marco: 0x55595b, nx: 2, ny: 2});
  // roller shutter housings
  caja(0.28, 3.55, 2.75, 3.3, 0.12, 0.9, 'metal', 0x4d5557);
  caja(3.9, 5.35, 2.75, 3.3, 0.12, 0.9, 'metal', 0x3f6a62);
  caja(5.8, 9.72, 2.75, 3.3, 0.12, 0.9, 'metal', 0x4a4e52);
  // folded security grilles
  baranda('frente', 0.3, 0.95, 0.12, 0.2, {alto: 2.63, color: 0xd2a52c, cada: 0.13});
  baranda('frente', 8.0, 9.7, 0.12, 0.2, {alto: 2.63, color: 0x34383b, cada: 0.15});
  // small phone sign
  aviso('frente', 2.0, 3.5, 2.88, 3.2, 0.1, 'Cel: 319 548 0112', {fondo: 0x1f6b52, tinta: 0xf2f2e6});

  // ---------- GRIVAL sign, left bay ----------
  caja(0.02, 3.75, 3.2, 4.55, -0.14, 0, 'liso', AMA);
  aviso('frente', 0.3, 3.6, 3.83, 4.5, -0.155, 'GRIVAL', {fondo: AMA, tinta: 0x2c8a5c});
  const N = 14;
  for (let k = 0; k < 2; k++) {
    const yb = 3.66 - k * 0.17;
    for (let i = 0; i < N; i++) {
      const xa = 0.15 + i * 3.4 / N, xb = 0.15 + (i + 1) * 3.4 / N;
      const ya = yb + 0.055 * Math.sin(i * 0.9), yc = yb + 0.055 * Math.sin((i + 1) * 0.9);
      cuad([xa, ya - 0.05, -0.155], [xb, yc - 0.05, -0.155], [xb, yc + 0.05, -0.155], [xa, ya + 0.05, -0.155], 'liso', VER);
    }
  }
  aviso('frente', 0.2, 3.6, 3.22, 3.4, -0.155, 'Grifos y Repuestos', {fondo: AMA, tinta: 0x25405c});
  // yellow panels flanking the window
  caja(0.02, 0.52, 4.55, 5.95, -0.07, 0, 'liso', 0xd9cf55);
  caja(3.23, 3.75, 4.55, 5.95, -0.07, 0, 'liso', 0xd9cf55);
  pano('frente', 0.1, 0.44, 4.7, 5.2, -0.08, 'liso', 0x6fae94);
  pano('frente', 3.31, 3.67, 4.7, 5.2, -0.08, 'liso', 0x6fae94);
  pano('frente', 3.31, 3.67, 5.35, 5.8, -0.08, 'liso', 0x9fb873);

  // ---------- Grifos Center / GRIVAL sign, right bay ----------
  caja(5.75, 9.98, 3.2, 4.5, -0.14, 0, 'liso', 0xc6c9cd);
  aviso('frente', 6.65, 7.35, 3.95, 4.42, -0.155, 'G', {fondo: 0xc6c9cd, tinta: 0x26386e});
  aviso('frente', 6.0, 8.0, 3.58, 3.92, -0.155, 'Grifos Center', {fondo: 0xc6c9cd, tinta: 0x3a4350});
  aviso('frente', 6.1, 7.9, 3.27, 3.43, -0.155, 'www.grifoscenter.com', {fondo: 0xc6c9cd, tinta: 0x5a6068});
  pano('frente', 8.2, 9.96, 3.52, 4.48, -0.15, 'liso', AMA);
  aviso('frente', 8.25, 9.4, 3.75, 4.25, -0.16, 'GRIVAL', {fondo: AMA, tinta: 0x2c8a5c});
  pano('frente', 9.55, 9.85, 3.65, 3.95, -0.16, 'liso', AZU);

  // ---------- second floor windows ----------
  const v2 = [[0.6, 3.15, 4.65, 5.85, 4], [4.35, 5.6, 4.5, 5.8, 2], [6.9, 9.25, 4.6, 5.85, 4]];
  for (const [a, b, c, d, n] of v2) {
    ventana('frente', a, b, c, d, 0, {vidrio: VID, marco: BLA, nx: n, ny: 1});
    if (n === 2) pano('frente', a + 0.07, b - 0.07, d - 0.4, d - 0.35, -0.05, 'metal', BLA);
    caja(a - 0.08, b + 0.08, c - 0.1, c, -0.1, 0, 'concreto', CON);
  }
  // white bars on the right-hand window
  baranda('frente', 6.95, 9.2, 4.63, -0.09, {alto: 1.15, color: BLA, cada: 0.2});

  // ---------- terrace slab and balustrade ----------
  caja(0, 10, 6.02, 6.2, -0.4, 0.05, 'concreto', 0x8a7466);
  cuad([0, 6.015, -0.4], [10, 6.015, -0.4], [10, 6.015, 0], [0, 6.015, 0], 'concreto', 0x77685d);
  caja(0, 10, 6.2, 6.42, -0.4, -0.22, 'ladrillo', LAD);
  techo(0, 10, -0.22, ZT, 6.21, 'concreto', 0x94705f);
  const np = 6;
  for (let i = 0; i < np; i++) {
    const x = i * (10 - 0.24) / (np - 1);
    caja(x, x + 0.24, 6.2, 7.15, -0.42, -0.18, 'ladrillo', LADO);
    caja(x, x + 0.24, 7.15, 7.2, -0.44, -0.16, 'concreto', 0x9a7c6c);
    if (i < np - 1) {
      const xb = (i + 1) * (10 - 0.24) / (np - 1);
      baranda('frente', x + 0.24, xb, 6.42, -0.3, {alto: 0.62, color: 0xc9c6bd, cada: 0.16});
      // diagonal ornament of the ironwork
      const m = (x + 0.24 + xb) / 2;
      for (const s of [-1, 1]) {
        cuad([m + s * 0.65, 6.44, -0.32], [m + s * 0.59, 6.44, -0.32], [m - 0.03 * s, 7.0, -0.32], [m + 0.03 * s, 7.0, -0.32], 'metal', 0xc9c6bd);
      }
    }
  }
  // side returns of the terrace
  caja(0, 0.15, 6.2, 7.1, -0.2, ZT, 'ladrillo', LADO);
  caja(9.85, 10, 6.2, 7.1, -0.2, ZT, 'ladrillo', LADO);

  // ---------- third floor, set back ----------
  ventana('frente', 0.9, 3.4, 6.95, 7.9, ZT, {vidrio: 0x56636a, marco: BLA, nx: 4, ny: 2});
  ventana('frente', 5.0, 5.95, 6.22, 7.95, ZT, {vidrio: 0x5b6870, marco: 0xe8e8e4, grosor: 0.1, nx: 2, ny: 3});
  ventana('frente', 6.8, 9.3, 6.95, 7.9, ZT, {vidrio: 0x56636a, marco: BLA, nx: 4, ny: 2});
  caja(0.82, 3.48, 6.86, 6.95, ZT - 0.09, ZT, 'concreto', CON);
  caja(6.72, 9.38, 6.86, 6.95, ZT - 0.09, ZT, 'concreto', CON);
  // projecting eave
  caja(0, 10, 8.05, 8.2, ZT - 0.5, ZT + 0.05, 'concreto', 0x7d6154);
  cuad([0, 8.045, ZT - 0.5], [10, 8.045, ZT - 0.5], [10, 8.045, ZT], [0, 8.045, ZT], 'concreto', 0x68544a);

  // ---------- roof, parapets and brick piers ----------
  techo(0.2, 9.8, ZT, 13.1, 8.31, 'concreto', 0x8f8b84);
  caja(0, 10, 8.2, 8.62, ZT - 0.5, ZT - 0.28, 'ladrillo', LAD);
  techo(0, 10, ZT - 0.3, ZT + 0.05, 8.205, 'concreto', 0x8f8b84);
  caja(0, 0.2, 8.2, 8.62, ZT - 0.28, 13.3, 'ladrillo', LAD);
  caja(9.8, 10, 8.2, 8.62, ZT - 0.28, 13.3, 'ladrillo', LAD);
  caja(0.2, 9.8, 8.3, 8.62, 13.1, 13.3, 'ladrillo', LAD);
  for (let i = 0; i < 6; i++) {
    const x = i * (10 - 0.3) / 5;
    caja(x, x + 0.3, 8.2, 8.95, ZT - 0.52, ZT - 0.22, 'ladrillo', LADO);
  }
  caja(9.75, 10, 8.62, 8.95, 5, 5.3, 'ladrillo', LADO);
  caja(0, 0.25, 8.62, 8.95, 5, 5.3, 'ladrillo', LADO);

  // water tank on its brick base
  const cx = 5.3, cz = 4.2, r = 0.58, L = 12;
  caja(cx - 0.65, cx + 0.65, 8.3, 8.6, cz - 0.65, cz + 0.65, 'ladrillo', LADO);
  for (let i = 0; i < L; i++) {
    const a = i * 2 * Math.PI / L, b = (i + 1) * 2 * Math.PI / L;
    const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
    const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
    cuad([xa, 8.6, za], [xb, 8.6, zb], [xb, 9.42, zb], [xa, 9.42, za], 'liso', GRI);
    const q = 0.3;
    cuad([xa, 9.42, za], [xb, 9.42, zb],
      [cx + q * (xb - cx), 9.58, cz + q * (zb - cz)],
      [cx + q * (xa - cx), 9.58, cz + q * (za - cz)], 'liso', 0x74777a);
  }
  caja(cx - 0.17, cx + 0.17, 9.4, 9.59, cz - 0.17, cz + 0.17, 'liso', 0x74777a);

  // ---------- party walls: exposed floor slabs and render ----------
  for (const y of [3.2, 6.05]) {
    pano('izq', 0.9, 20.1, y, y + 0.2, -0.0, 'concreto', CON);
    pano('der', 0.9, 13.25, y, y + 0.2, 10.0, 'concreto', CON);
  }
  pano('der', 5, 13.25, 3.4, 6.05, 10.0, 'concreto', REV);
  pano('izq', 5, 16.3, 3.4, 6.05, 0, 'concreto', REV);

  // ---------- courtyard and rear ----------
  for (const y of [1.0, 4.2]) {
    ventana('fondo', 6.5, 7.7, y, y + 1.2, 13.3, {vidrio: VID, marco: BLA, nx: 2});
    ventana('fondo', 8.2, 9.4, y, y + 1.2, 13.3, {vidrio: VID, marco: BLA, nx: 2});
    ventana('der', 14.2, 15.6, y, y + 1.2, 5.9, {vidrio: VID, marco: BLA, nx: 2});
  }
  ventana('fondo', 1.2, 2.8, 6.8, 7.9, 13.3, {vidrio: VID, marco: BLA, nx: 2});
  ventana('fondo', 7.0, 8.6, 6.8, 7.9, 13.3, {vidrio: VID, marco: BLA, nx: 2});
  rejilla(0.6, 9.3, 3.9, 5.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.6, a1 - 0.6, y0 + 0.2, y1 - 0.2, 20.15, {vidrio: VID, marco: BLA, nx: 2});
  }, {margenX: 0.1, margenY: 0.1});
  pano('fondo', 0, 9.9, 3.1, 3.3, 20.16, 'concreto', CON);
  // rear roof and its low parapets
  techo(0.15, 5.75, 13.3, 16.55, 6.21, 'concreto', 0x8f8b84);
  techo(0.15, 9.75, 16.5, 20.0, 6.215, 'concreto', 0x8f8b84);
  caja(0, 0.15, 6.2, 6.6, 13.3, 20.15, 'ladrillo', LADO);
  caja(5.75, 5.9, 6.2, 6.6, 13.3, 16.55, 'ladrillo', LADO);
  caja(5.9, 9.9, 6.2, 6.6, 16.4, 16.55, 'ladrillo', LADO);
  caja(9.75, 9.9, 6.2, 6.6, 16.55, 20.15, 'ladrillo', LADO);
  caja(0.15, 9.75, 6.2, 6.6, 20.0, 20.15, 'ladrillo', LADO);
}
