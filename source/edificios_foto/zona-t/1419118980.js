export const medidas = { ancho: 23.7, fondo: 35.0, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb97c56, LAD2 = 0xa9694a, MURO = 0xb0623f, BLANCO = 0xe3e1da, CONC = 0xb9b5a9;
  const TEJA = 0xaaa9a2, TEJA2 = 0x8d8c86, VID = 0x66747b, NEGRO = 0x24262a, VERDE = 0x7fa39b;
  const X0 = 4.36, X1 = 20.2, ZF = 0.6, ZG = 1.4, ZB = 10, ZM = 5.3;

  // ---------- Main two-storey house ----------
  // ground floor, set back, with a deeper entrance recess
  caja(X0, 11.1, 0, 2.6, ZG, ZB, 'ladrillo', LAD);
  caja(13.5, X1, 0, 2.6, ZG, ZB, 'ladrillo', LAD);
  caja(11.1, 13.5, 0, 2.6, 2.3, ZB, 'ladrillo', LAD2);
  caja(11.1, 13.5, 0, 0.12, 1.2, 2.3, 'concreto', CONC);
  caja(X0, 11.1, 0, 0.18, ZG - 0.05, ZG, 'concreto', CONC);
  caja(13.5, X1, 0, 0.18, ZG - 0.05, ZG, 'concreto', CONC);
  // upper floor
  caja(X0, X1, 2.6, 5.5, ZF, ZB, 'ladrillo', LAD);
  // white slab band
  caja(X0, X1 + 0.05, 2.55, 3.03, ZF - 0.12, ZG + 0.05, 'liso', BLANCO);
  caja(X0, X1 + 0.05, 2.97, 3.05, ZF - 0.17, ZF, 'liso', 0xcfccc2);
  // eave: soffit, fascia and gutter
  caja(X0, X1 + 0.12, 5.13, 5.42, 0.12, ZF + 0.02, 'liso', BLANCO);
  caja(X0, X1 + 0.12, 5.36, 5.5, 0.03, 0.16, 'metal', 0xc9c8c2);
  caja(X0, X1 + 0.12, 5.25, 5.48, ZB - 0.02, ZB + 0.35, 'liso', BLANCO);

  // gable ends
  for (const x of [X0, X1]) {
    cuad([x, 5.5, ZF], [x, 7.02, ZM], [x, 5.5, ZB], [x, 5.5, ZM], 'ladrillo', LAD);
  }
  // roof slopes
  const RX0 = X0 - 0.02, RX1 = X1 + 0.14, YR = 7.1;
  inclinado(RX0, RX1, 5.5, 0.03, YR, ZM, 'concreto', TEJA);
  inclinado(RX0, RX1, YR, ZM, 5.48, ZB + 0.35, 'concreto', TEJA);
  const nT = 52, pasoT = (RX1 - RX0) / nT;
  for (let i = 0; i < nT; i++) {
    const a = RX0 + i * pasoT;
    inclinado(a, a + pasoT * 0.35, 5.515, 0.03, YR + 0.015, ZM, 'concreto', TEJA2);
    inclinado(a, a + pasoT * 0.35, YR + 0.015, ZM, 5.495, ZB + 0.35, 'concreto', TEJA2);
  }
  caja(RX0, RX1, 7.0, 7.16, ZM - 0.14, ZM + 0.14, 'concreto', TEJA2);
  // verge boards on both gables
  for (const [a, b] of [[RX0, X0 + 0.02], [X1, RX1]]) {
    const x = a === RX0 ? a : b;
    cuad([x, 5.32, 0.03], [x, 5.5, 0.03], [x, YR, ZM], [x, YR - 0.18, ZM], 'liso', 0xc4c0b6);
    cuad([x, YR - 0.18, ZM], [x, YR, ZM], [x, 5.48, ZB + 0.35], [x, 5.3, ZB + 0.35], 'liso', 0xc4c0b6);
  }
  // black water tank on the rear slope
  caja(16.75, 17.85, 6.2, 7.55, 6.1, 6.9, 'liso', NEGRO);
  caja(16.9, 17.7, 6.2, 7.55, 5.95, 7.05, 'liso', NEGRO);
  caja(16.7, 17.9, 7.55, 7.65, 6.0, 7.0, 'liso', 0x17191c);
  caja(17.0, 17.6, 7.65, 7.75, 6.2, 6.8, 'liso', 0x17191c);

  // ---------- Front windows ----------
  function reja(a0, a1, y0, y1, p, filas) {
    const n = Math.max(2, Math.round((a1 - a0) / 0.2));
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.01, x + 0.01, y0, y1, p - 0.05, p, 'metal', 0xd5d6d2);
    }
    for (let j = 1; j < filas; j++) {
      const y = y0 + (y1 - y0) * j / filas;
      caja(a0, a1, y - 0.01, y + 0.01, p - 0.05, p, 'metal', 0xd5d6d2);
    }
  }
  const altas = [[4.75, 7.25], [10.3, 12.4], [13.7, 15.8], [17.0, 19.1]];
  for (const [a, b] of altas) {
    const m = a + (b - a) * 0.62;
    ventana('frente', a, m, 3.5, 4.95, ZF, {vidrio: VID, marco: BLANCO, grosor: 0.06, nx: 1, ny: 1});
    ventana('frente', m, b, 3.5, 4.95, ZF, {vidrio: VID, marco: BLANCO, grosor: 0.06, nx: 1, ny: 2});
    reja(a + 0.05, b - 0.05, 3.54, 4.91, ZF, 5);
    caja(a - 0.08, b + 0.08, 3.42, 3.5, ZF - 0.1, ZF, 'liso', BLANCO);
  }
  // ground floor windows
  for (const [a, b] of [[5.95, 7.95], [16.75, 19.2]]) {
    ventana('frente', a, b, 0.55, 2.42, ZG, {vidrio: VID, marco: BLANCO, grosor: 0.06, nx: 3, ny: 1});
    reja(a + 0.05, b - 0.05, 0.6, 2.37, ZG, 2);
    caja(a - 0.08, b + 0.08, 0.47, 0.55, ZG - 0.1, ZG, 'liso', BLANCO);
  }
  // recessed entrance: dark doors with glazed centre
  ventana('frente', 11.15, 11.95, 0.12, 2.5, 2.3, {vidrio: 0x2c3438, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 11.95, 12.65, 0.12, 2.5, 2.3, {vidrio: 0x87969a, marco: BLANCO, nx: 1, ny: 2});
  ventana('frente', 12.65, 13.45, 0.12, 2.5, 2.3, {vidrio: 0x2c3438, marco: NEGRO, nx: 2, ny: 1});
  caja(12.52, 12.56, 1.0, 1.4, 2.2, 2.3, 'metal', 0xb8babb);

  // white downpipes, both storeys
  for (const x of [8.85, 16.15]) {
    caja(x - 0.05, x + 0.05, 3.0, 5.2, ZF - 0.1, ZF, 'liso', BLANCO);
    caja(x - 0.09, x + 0.09, 5.0, 5.16, ZF - 0.14, ZF, 'liso', BLANCO);
    caja(x - 0.05, x + 0.05, 0, 2.6, ZG - 0.1, ZG, 'liso', BLANCO);
  }
  // small address plates
  pano('frente', 19.4, 19.78, 4.0, 4.22, ZF - 0.015, 'liso', 0x1f6b4a);
  pano('frente', 19.86, 19.98, 4.0, 4.2, ZF - 0.015, 'liso', 0x8a3b52);

  // ---------- Side details ----------
  caja(X0 - 0.03, X0, 4.98, 5.24, 0.62, 7.1, 'concreto', 0xd3cfc4);
  caja(X0 - 0.01, X0 + 0.02, 4.98, 5.24, 7.1, ZB, 'concreto', 0xd3cfc4);
  ventana('izq', 5.4, 6.5, 4.1, 4.75, X0, {vidrio: VID, marco: BLANCO, saliente: 0.03, nx: 2, ny: 1});
  caja(X1, X1 + 0.07, 2.9, 5.5, 0.95, 1.02, 'metal', 0x4a4a48);

  // ---------- Left single-storey annex ----------
  caja(0.23, X0, 0, 2.65, 0.75, 7.1, 'ladrillo', LAD);
  caja(0.21, X0, 2.65, 2.95, 0.68, 7.15, 'concreto', CONC);
  techo(0.4, X0, 0.9, 7.0, 2.96, 'concreto', 0x8f8d86);
  caja(0.23, 0.5, 0, 2.65, 0.69, 0.75, 'concreto', 0xcbc6b9);
  caja(2.1, 2.4, 0, 2.65, 0.69, 0.75, 'concreto', 0xcbc6b9);
  caja(0.23, X0, 0, 0.2, 0.7, 0.75, 'concreto', CONC);

  // ---------- Right glazed annex ----------
  caja(X1, 22.9, 0, 2.55, 1.6, ZB, 'ladrillo', LAD);
  caja(X1, 23.0, 2.5, 2.95, 1.0, ZB, 'concreto', CONC);
  caja(X1, 23.04, 2.9, 3.0, 0.94, 1.2, 'concreto', 0x8c8a82);
  techo(X1, 22.95, 1.2, ZB, 2.97, 'concreto', 0x8f8d86);
  caja(22.65, 22.9, 0, 2.5, 1.2, 1.6, 'liso', BLANCO);
  rejilla(20.25, 22.63, 0.08, 2.48, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.6, {vidrio: VERDE, marco: 0xa9bdb6, grosor: 0.05, nx: 1, ny: 3});
  }, {margenX: 0.01, margenY: 0});
  // brick wall closing the lot on the right, with meter box
  caja(22.9, 23.6, 0, 2.6, 1.5, 1.75, 'ladrillo', LAD2);
  caja(22.9, 23.63, 2.6, 2.7, 1.45, 1.8, 'concreto', CONC);
  caja(22.98, 23.4, 1.35, 1.95, 1.3, 1.5, 'metal', 0xc5c6c0);
  pano('frente', 23.05, 23.33, 1.6, 1.85, 1.29, 'vidrio', 0x4b5559);

  // ---------- Rear one-storey wing, ridge running into the lot ----------
  const wx0 = 14, wx1 = 23.05, wz1 = 20, wm = 18.5, we = 2.9, wr = 4.35;
  caja(wx0, wx1, 0, we, ZB, wz1, 'ladrillo', LAD);
  for (const z of [ZB + 0.01, wz1]) {
    cuad([wx0, we, z], [wm, wr - 0.05, z], [wx1, we, z], [wm, we, z], 'ladrillo', LAD);
  }
  cuad([wx0 - 0.2, we - 0.03, ZB], [wm, wr, ZB], [wm, wr, wz1 + 0.2], [wx0 - 0.2, we - 0.03, wz1 + 0.2], 'concreto', 0x9c6a50);
  cuad([wm, wr, ZB], [wx1 + 0.1, we - 0.03, ZB], [wx1 + 0.1, we - 0.03, wz1 + 0.2], [wm, wr, wz1 + 0.2], 'concreto', 0x9c6a50);
  caja(wm - 0.12, wm + 0.12, wr - 0.08, wr + 0.06, ZB, wz1 + 0.2, 'concreto', 0x865a45);
  rejilla(ZB + 0.6, wz1 - 0.4, 0.9, 2.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, wx0, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  }, {margenX: 0.5, margenY: 0});
  ventana('fondo', 15.2, 17.4, 0.9, 2.3, wz1, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  ventana('fondo', 19.4, 21.6, 0.1, 2.3, wz1, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});

  // ---------- Back facade of the main house ----------
  for (const [a, b] of [[5.2, 7.3], [8.8, 10.9], [12.4, 14.5], [16.6, 18.7]]) {
    // the last two bays sit above the rear wing roof: high, shorter windows
    const y0 = a > 12 ? 4.42 : 3.5;
    ventana('fondo', a, b, y0, 5.0, ZB, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  }
  ventana('fondo', 5.2, 7.3, 0.7, 2.3, ZB, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  ventana('fondo', 8.8, 11.4, 0.05, 2.3, ZB, {vidrio: VID, marco: BLANCO, nx: 4, ny: 1});
  caja(X0, wx0, 2.6, 2.9, ZB, ZB + 0.08, 'liso', BLANCO);

  // ---------- Garden perimeter wall, painted brick with pilasters ----------
  const H = 2.9;
  caja(4.4, 4.6, 0, H, ZB, 34.85, 'ladrillo', MURO);
  caja(22.93, 23.13, 0, H, wz1, 34.85, 'ladrillo', MURO);
  caja(4.4, 23.13, 0, H, 34.65, 34.85, 'ladrillo', MURO);
  caja(4.37, 4.63, H, H + 0.09, ZB, 34.9, 'ladrillo', 0x8f4c33);
  caja(22.9, 23.16, H, H + 0.09, wz1 + 0.2, 34.9, 'ladrillo', 0x8f4c33);
  caja(4.37, 23.16, H, H + 0.09, 34.6, 34.92, 'ladrillo', 0x8f4c33);
  for (let i = 0; i < 6; i++) {
    const x = 4.4 + i * (18.73 - 0.35) / 5;
    caja(x, x + 0.35, 0, H, 34.85, 34.96, 'liso', 0xa85a3b);
  }
  for (let i = 0; i < 6; i++) {
    const z = 11 + i * 4.5;
    caja(4.6, 4.7, 0, H, z, z + 0.35, 'liso', 0xa85a3b);
  }
}
