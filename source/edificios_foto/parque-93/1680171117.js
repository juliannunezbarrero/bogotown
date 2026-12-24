export const medidas = { ancho: 12.8, fondo: 29.8, alto: 17.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x2f4a47, JUNTA = 0x223634;
  const TONOS = [0x2f4b48, 0x35524e, 0x2b4543, 0x385650, 0x304d4b];
  const BLANCO = 0xd6d0c6, FRANJA = 0x35504c, NEGRO = 0x1d1e21;
  const VID = 0x8196a3, VIDOSC = 0x2c3336, GRIS = 0x77756f;
  const G0 = 1.03, G1 = 11.7, F = 0.9, TOP = 16.4, ROOF = 16.0;

  // storey levels: window strips, and the pale bands between them
  const VENT = [[4.4, 5.9], [7.3, 8.9], [10.4, 12.0], [13.5, 15.1]];
  const BANDAS = [[0, 4.4], [5.9, 7.3], [8.9, 10.4], [12.0, 13.5], [15.1, TOP]];

  // green marble slabs with thin joints
  function losas(cara, a0, a1, y0, y1, p, nx, ny, s) {
    const w = (a1 - a0) / nx, h = (y1 - y0) / ny, m = 0.008;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      pano(cara, a0 + i * w + m, a0 + (i + 1) * w - m, y0 + j * h + m, y0 + (j + 1) * h - m,
        p, 'liso', TONOS[(i * 3 + j * 2 + i * j + s) % 5]);
    }
  }
  // rhythm: narrow vent, large pane, narrow vent...
  function tira(a0, a1, y0, y1, p, n, N, vid) {
    const L = (a1 - a0 - (n + 1) * N) / n;
    let x = a0;
    for (let i = 0; i <= n; i++) {
      ventana('frente', x, x + N, y0, y1, p, { vidrio: 0x55656f, marco: NEGRO, grosor: 0.045, saliente: 0.07 });
      x += N;
      if (i < n) {
        ventana('frente', x, x + L, y0, y1, p, { vidrio: vid, marco: NEGRO, grosor: 0.05, saliente: 0.05 });
        x += L;
      }
    }
  }

  // ---------- MASSING ----------
  caja(G0, G1, 0, ROOF, F, 10.8, 'liso', VERDE);
  caja(G0, 10, 0, ROOF, 10.8, 13.6, 'liso', BLANCO);
  caja(G0, 12.6, 0, ROOF, 13.6, 15.8, 'liso', BLANCO);
  caja(0.1, 12.6, 0, ROOF, 15.8, 29.6, 'liso', BLANCO);

  // ---------- PROJECTING GREEN FRAME (storeys 3 to 5) ----------
  const O0 = 2.25, O1 = 10.4;
  caja(G0, O0, 5.9, TOP, 0, F, 'liso', JUNTA);
  caja(O1, G1, 5.9, TOP, 0, F, 'liso', JUNTA);
  caja(O0, O1, 5.9, 7.3, 0, F, 'liso', JUNTA);
  caja(O0, O1, 15.1, TOP, 0, F, 'liso', JUNTA);
  caja(O0, O1, 7.3, 15.1, 0.45, F, 'liso', NEGRO);
  losas('frente', G0, O0, 7.3, 15.1, -0.01, 1, 9, 0);
  losas('frente', O1, G1, 7.3, 15.1, -0.01, 1, 9, 2);
  losas('frente', G0, G1, 5.9, 7.3, -0.01, 9, 2, 1);
  losas('frente', G0, G1, 15.1, TOP, -0.01, 9, 2, 3);
  losas('izq', 0, 1.4, 5.9, TOP, G0 - 0.01, 1, 12, 1);
  losas('der', 0, 1.4, 5.9, TOP, G1 + 0.01, 1, 12, 4);
  // pale soffit under the overhang
  caja(G0 + 0.03, G1 - 0.03, 5.84, 5.9, 0.03, F, 'liso', 0xc3beb5);

  for (let k = 1; k < 4; k++) tira(O0, O1, VENT[k][0], VENT[k][1], 0.44, 6, 0.25, VID);
  // pale spandrels with green stripe
  for (const [y0, y1] of [[8.9, 10.4], [12.0, 13.5]]) {
    caja(O0, O1, y0, y1, 0.2, 0.46, 'liso', BLANCO);
    const m = (y0 + y1) / 2;
    pano('frente', O0, O1, m - 0.1, m + 0.1, 0.19, 'liso', FRANJA);
    for (let i = 1; i < 6; i++) {
      const x = O0 + (O1 - O0) * i / 6;
      pano('frente', x - 0.006, x + 0.006, y0, y1, 0.185, 'liso', 0xaaa59c);
    }
  }
  // open vents on the 4th storey
  const LG = (O1 - O0 - 7 * 0.25) / 6;
  for (const i of [0, 4, 5, 6]) {
    const x = O0 + i * (LG + 0.25) + 0.03;
    cuad([x, 10.45, 0.42], [x + 0.12, 10.45, 0.06], [x + 0.12, 11.95, 0.06], [x, 11.95, 0.42], 'vidrio', 0x39444b);
    caja(x + 0.1, x + 0.14, 10.45, 11.95, 0.04, 0.09, 'metal', NEGRO);
    caja(x, x + 0.14, 10.42, 10.47, 0.04, 0.45, 'metal', NEGRO);
    caja(x, x + 0.14, 11.93, 11.98, 0.04, 0.45, 'metal', NEGRO);
  }

  // ---------- SECOND STOREY STRIP ----------
  pano('frente', G0, G1, 4.4, 5.84, F - 0.01, 'liso', NEGRO);
  tira(G0, G1, 4.4, 5.84, F - 0.015, 8, 0.25, 0x74838b);
  ventana('der', F, 1.4, 4.4, 5.84, G1, { vidrio: 0x74838b, marco: NEGRO, grosor: 0.05 });
  ventana('izq', F, 1.4, 4.4, 5.84, G0, { vidrio: 0x74838b, marco: NEGRO, grosor: 0.05, saliente: 0.03 });

  // ---------- GROUND FLOOR ----------
  const L0 = 2.4, L1 = 10.35, CX = 8.35;
  losas('frente', G0, G1, 2.65, 4.4, F - 0.012, 9, 2, 2);
  losas('frente', G0, L0, 0, 2.65, F - 0.012, 1, 3, 0);
  losas('frente', L1, G1, 0, 2.65, F - 0.012, 1, 3, 3);
  losas('der', F, 1.4, 0, 4.4, G1 + 0.01, 1, 5, 1);
  ventana('frente', L0, 7.3, 0.12, 2.65, F - 0.012, { vidrio: VIDOSC, marco: NEGRO, grosor: 0.05, nx: 3 });
  ventana('frente', 7.3, 9.4, 0, 2.65, F - 0.012, { vidrio: VIDOSC, marco: NEGRO, grosor: 0.05 });
  ventana('frente', 9.4, L1, 0.12, 2.65, F - 0.012, { vidrio: VIDOSC, marco: NEGRO, grosor: 0.05 });
  caja(L0, 7.3, 0, 0.12, F - 0.06, F, 'liso', 0x3a3d3d);
  caja(9.4, L1, 0, 0.12, F - 0.06, F, 'liso', 0x3a3d3d);

  // revolving door drum
  const R = 1.0, ND = 8;
  const arc = (rx, rz, t) => [CX - rx * Math.cos(t), F - rz * Math.sin(t)];
  for (let i = 0; i < ND; i++) {
    const a = arc(R, R, Math.PI * i / ND), b = arc(R, R, Math.PI * (i + 1) / ND);
    const tint = (i === 3 || i === 4) ? 0x1f2527 : 0x46525a;
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 2.62, b[1]], [a[0], 2.62, a[1]], 'vidrio', tint);
    for (const [y0, y1] of [[0, 0.12], [2.4, 2.62]]) {
      const c = arc(R + 0.015, R + 0.015, Math.PI * i / ND), d = arc(R + 0.015, R + 0.015, Math.PI * (i + 1) / ND);
      cuad([c[0], y0, c[1]], [d[0], y0, d[1]], [d[0], y1, d[1]], [c[0], y1, c[1]], 'metal', NEGRO);
    }
  }
  for (let i = 0; i <= ND; i++) {
    const a = arc(R, R, Math.PI * i / ND);
    caja(a[0] - 0.03, a[0] + 0.03, 0, 2.62, a[1] - 0.03, a[1] + 0.03, 'metal', NEGRO);
  }
  // push bar of the door leaves
  caja(CX - 0.36, CX + 0.36, 1.0, 1.06, F - R - 0.03, F - R + 0.08, 'metal', 0x3a3b3e);

  // curved dark metal canopy
  const RX = 1.5, RZ = 1.4, NC = 24, C0 = 2.6, C1 = 3.4;
  for (let i = 0; i < NC; i++) {
    const t0 = Math.PI * i / NC, t1 = Math.PI * (i + 1) / NC;
    const a = arc(RX, RZ, t0), b = arc(RX, RZ, t1);
    cuad([a[0], C0, a[1]], [b[0], C0, b[1]], [b[0], C1, b[1]], [a[0], C1, a[1]], 'metal', i % 2 ? 0x2b2c31 : 0x34353b);
    for (const y of [C0, C1])
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y, F + 0.05], [a[0], y, F + 0.05], 'metal', 0x26272b);
    const c = arc(RX + 0.03, RZ + 0.03, t0), d = arc(RX + 0.03, RZ + 0.03, t1);
    for (const y of [C0, C1 - 0.08])
      cuad([c[0], y, c[1]], [d[0], y, d[1]], [d[0], y + 0.08, d[1]], [c[0], y + 0.08, c[1]], 'metal', 0x1a1b1e);
  }

  // street number, small sign, wall lamp
  aviso('frente', 10.55, 11.45, 2.2, 2.52, F - 0.03, '13-44', { fondo: 0x304d4b, tinta: 0xd0b060 });
  aviso('frente', 9.98, 10.24, 2.2, 2.46, F - 0.09, 'Sn', { fondo: 0xc9a63c, tinta: 0x2a2415 });
  caja(10.92, 11.04, 2.85, 3.2, F - 0.13, F, 'metal', 0x3b3020);

  // ---------- LATERAL BAYS: pale bands and glass ----------
  const Z0 = 1.5;
  caja(G1, 12.55, 0, ROOF, Z0, 10.75, 'liso', NEGRO);
  caja(0.15, G0, 0, ROOF, Z0, 8.75, 'liso', NEGRO);
  BANDAS.forEach(([y0, y1], k) => {
    caja(G1, 12.67, y0, y1, Z0 - 0.1, 10.8, 'liso', BLANCO);
    caja(0.03, G0, y0, y1, Z0 - 0.1, 8.8, 'liso', BLANCO);
    const m = k === 0 ? 3.4 : (y0 + y1) / 2;
    pano('der', Z0 - 0.1, 10.8, m - 0.1, m + 0.1, 12.685, 'liso', FRANJA);
    pano('izq', Z0 - 0.1, 8.8, m - 0.1, m + 0.1, 0.015, 'liso', FRANJA);
    pano('frente', G1, 12.67, m - 0.1, m + 0.1, Z0 - 0.115, 'liso', FRANJA);
    pano('frente', 0.03, G0, m - 0.1, m + 0.1, Z0 - 0.115, 'liso', FRANJA);
    pano('fondo', G1, 12.67, m - 0.1, m + 0.1, 10.815, 'liso', FRANJA);
  });
  VENT.forEach(([y0, y1], k) => {
    const v = k === 0 ? 0x5c676b : VID;
    const o = { vidrio: v, marco: NEGRO, grosor: 0.05, saliente: 0.05 };
    ventana('der', Z0, 10.75, y0, y1, 12.55, { ...o, nx: 7 });
    ventana('izq', Z0, 8.75, y0, y1, 0.15, { ...o, nx: 5 });
    ventana('frente', G1, 12.55, y0, y1, Z0, o);
    ventana('frente', 0.15, G0, y0, y1, Z0, o);
  });

  // ---------- LIGHT WELLS AND REAR BLOCK ----------
  VENT.forEach(([y0, y1]) => {
    const o = { vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.05 };
    ventana('der', 11.2, 13.2, y0, y1, 10, { ...o, nx: 2 });
    ventana('izq', 9.4, 15.2, y0, y1, G0, { ...o, nx: 4, saliente: 0.03 });
    ventana('der', 14.3, 28.9, y0, y1, 12.6, { ...o, nx: 10 });
    ventana('izq', 16.5, 28.9, y0, y1, 0.1, { ...o, nx: 9 });
    ventana('fondo', 1.0, 11.7, y0, y1, 29.6, { ...o, nx: 8 });
  });
  BANDAS.forEach(([y0, y1], k) => {
    const m = k === 0 ? 3.4 : (y0 + y1) / 2;
    pano('der', 13.6, 29.6, m - 0.1, m + 0.1, 12.62, 'liso', FRANJA);
    pano('izq', 15.8, 29.6, m - 0.1, m + 0.1, 0.08, 'liso', FRANJA);
    pano('fondo', 0.1, 12.6, m - 0.1, m + 0.1, 29.62, 'liso', FRANJA);
  });
  ventana('fondo', 1.5, 5.5, 0.9, 2.5, 29.6, { vidrio: VIDOSC, marco: NEGRO, nx: 3 });
  ventana('fondo', 8.5, 9.6, 0, 2.3, 29.6, { vidrio: VIDOSC, marco: NEGRO });

  // ---------- ROOF ----------
  techo(G0, G1, F, 10.8, ROOF + 0.02, 'concreto', GRIS);
  techo(G0, 10, 10.8, 13.6, ROOF + 0.02, 'concreto', GRIS);
  techo(G0, 12.6, 13.6, 15.8, ROOF + 0.02, 'concreto', GRIS);
  techo(0.1, 12.6, 15.8, 29.6, ROOF + 0.02, 'concreto', GRIS);
  const T = 0.2;
  const pret = (x0, x1, z0, z1, c) => caja(x0, x1, ROOF, TOP, z0, z1, 'liso', c);
  pret(G0, G0 + T, F, 1.4, VERDE);
  pret(G1 - T, G1, F, 1.4, VERDE);
  pret(G0, G0 + T, 8.8, 15.8, BLANCO);
  pret(10, G1, 10.8 - T, 10.8, BLANCO);
  pret(10 - T, 10, 10.8, 13.6, BLANCO);
  pret(10, 12.6, 13.6, 13.6 + T, BLANCO);
  pret(12.6 - T, 12.6, 13.6 + T, 29.6, BLANCO);
  pret(0.1, G0, 15.8, 15.8 + T, BLANCO);
  pret(0.1, 0.1 + T, 15.8 + T, 29.6, BLANCO);
  pret(0.1 + T, 12.6 - T, 29.6 - T, 29.6, BLANCO);
  // stair and lift housing, set well back from the street
  caja(4.2, 8.2, ROOF, 17.7, 12.5, 17, 'liso', 0xc4beb4);
  caja(4.1, 8.3, 17.7, 17.8, 12.4, 17.1, 'concreto', 0x8b8880);
  ventana('fondo', 5.6, 6.5, ROOF + 0.02, 17.5, 17, { vidrio: VIDOSC, marco: NEGRO });
  caja(3.0, 4.4, ROOF, 16.9, 21, 22.6, 'metal', 0x9a9c9b);
  caja(7.6, 9.0, ROOF, 16.9, 21, 22.6, 'metal', 0x9a9c9b);
}
