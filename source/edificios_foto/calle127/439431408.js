export const medidas = { ancho: 13.1, fondo: 18.8, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.1, X1 = 13.08, C = 6.59;
  const CREMA = 0xd9d0bb, CREMA2 = 0xc9bfa8, LAD = 0x8a5140, NEGRO = 0x24262a;
  const BLANCO = 0xe6e6e2, VID = 0x9aa5a8, TEJA = 0xa9503f, GRIS = 0x8d8a84;
  const R0 = 5.5, R1 = 7.68, ZR = 1.9, PISO = 2.7;
  const ZB = 13.4, YF0 = 4.9, YF1 = 5.4, YT = 8.5, ZE = -0.6, ZT = 1.3;

  // --- Main volumes, with the recessed shared entrance in the middle
  caja(X0, R0, 0, YF0, 0, ZB, 'liso', CREMA);
  caja(R1, X1, 0, YF0, 0, ZB, 'liso', CREMA);
  caja(R0, R1, 0, YF0, ZR, ZB, 'liso', CREMA);
  // projecting slab / cream fascia
  caja(X0, X1, YF0, YF1, ZE, ZB, 'liso', CREMA);
  caja(X0, X1, YF1 - 0.07, YF1 + 0.02, ZE - 0.05, ZE + 0.1, 'liso', CREMA2);
  // upper floor behind the mansard
  caja(X0, X1, YF1, YT - 0.1, ZT, ZB, 'liso', CREMA);

  // --- Rear wings following the lot
  caja(X0, 4.7, 0, YF1, ZB, 16.0, 'liso', CREMA2);
  caja(X0, 2.0, 0, 2.9, 16.0, 18.6, 'liso', CREMA2);
  techo(X0, 4.7, ZB, 16.0, YF1 + 0.02, 'concreto', GRIS);
  techo(X0, 2.0, 16.0, 18.6, 2.92, 'concreto', GRIS);

  // --- Tiled mansard
  inclinado(X0, X1, YF1, ZE, YT, ZT, 'liso', 0x96463a);
  const tonos = [TEJA, 0xb05a48, 0xa14b3c, 0xb4604d, 0x9c483a];
  const filas = 15, cols = 38, paso = (X1 - X0) / cols;
  const dy = (YT - YF1) / filas, dz = (ZT - ZE) / filas;
  for (let f = 0; f < filas; f++) {
    const off = (f % 2) * paso / 2;
    for (let c = 0; c <= cols; c++) {
      const a = Math.max(X0, X0 + c * paso - off);
      const b = Math.min(X1, X0 + (c + 1) * paso - off - 0.02);
      if (b - a < 0.03) continue;
      const t = tonos[(c * 7 + f * 11 + ((c * f) % 3)) % 5];
      inclinado(a, b, YF1 + f * dy + 0.03, ZE + f * dz - 0.03,
        YF1 + (f + 1) * dy - 0.015, ZE + (f + 1) * dz - 0.015, 'liso', t);
    }
  }
  // mansard side gables
  for (const x of [X0, X1]) {
    cuad([x, YF1, ZE], [x, YF1, ZT], [x, YT, ZT], [x, (YF1 + YT) / 2, (ZE + ZT) / 2], 'liso', CREMA2);
  }
  // ridge cap, parapets and flat roof
  caja(X0, X1, YT - 0.12, YT + 0.08, ZT - 0.06, ZT + 0.2, 'concreto', 0x9a9186);
  for (let i = 0; i < 26; i++) {
    const a = X0 + i * (X1 - X0) / 26;
    caja(a + 0.02, a + 0.44, YT + 0.06, YT + 0.13, ZT - 0.04, ZT + 0.17, 'concreto', 0xa89d90);
  }
  techo(X0, X1, ZT, ZB, YT - 0.08, 'concreto', GRIS);
  caja(X0, X0 + 0.15, YT - 0.15, YT + 0.08, ZT, ZB, 'liso', CREMA2);
  caja(X1 - 0.15, X1, YT - 0.15, YT + 0.08, ZT, ZB, 'liso', CREMA2);
  caja(X0, X1, YT - 0.15, YT + 0.08, ZB - 0.15, ZB, 'liso', CREMA2);
  caja(C - 0.08, C + 0.08, YT - 0.15, YT + 0.05, ZT, ZB, 'liso', CREMA2);

  // --- Two mirrored houses
  for (const s of [-1, 1]) {
    // converts distances from the party axis into ordered x limits
    const m = (d0, d1) => s > 0 ? [C + d0, C + d1] : [C - d1, C - d0];
    let q;

    // dormer with thick cream surround
    q = m(1.9, 5.15);
    caja(q[0], q[1], 6.1, 7.65, -0.12, 0.85, 'liso', CREMA);
    caja(q[0] - 0.06, q[1] + 0.06, 7.58, 7.7, -0.24, 0.85, 'liso', CREMA);
    caja(q[0] - 0.06, q[1] + 0.06, 6.04, 6.16, -0.24, 0.1, 'liso', CREMA);
    caja(q[0] - 0.06, q[0] + 0.1, 6.1, 7.65, -0.24, 0.3, 'liso', CREMA);
    caja(q[1] - 0.1, q[1] + 0.06, 6.1, 7.65, -0.24, 0.3, 'liso', CREMA);
    ventana('frente', q[0] + 0.14, q[1] - 0.14, 6.22, 7.52, -0.12,
      {vidrio: VID, marco: BLANCO, nx: 3, ny: 1, grosor: 0.06});

    // brick around the entrance and at the outer edge
    q = m(1.09, 2.6);
    caja(q[0], q[1], PISO, YF0, -0.04, 0.02, 'ladrillo', LAD);
    q = m(6.2, 6.48);
    caja(q[0], q[1], PISO, YF0, -0.04, 0.02, 'ladrillo', LAD);
    // narrow sidelight
    q = m(1.42, 1.78);
    ventana('frente', q[0], q[1], 3.1, 4.75, -0.04, {vidrio: VID, marco: BLANCO, grosor: 0.05, ny: 2});
    // wide living-room window
    q = m(2.62, 6.18);
    ventana('frente', q[0], q[1], 3.2, 4.86, 0, {vidrio: VID, marco: BLANCO, nx: 4, ny: 1, grosor: 0.07});
    caja(q[0], q[1], 3.08, 3.2, -0.12, 0.02, 'liso', CREMA2);

    // garage door: white leaves with staggered dark slots
    q = m(1.35, 6.15);
    caja(q[0], q[1], 0, 2.35, -0.05, 0.02, 'liso', BLANCO);
    caja(q[0] - 0.06, q[1] + 0.06, 2.35, 2.43, -0.09, 0.02, 'liso', CREMA2);
    const n = 20, w = (q[1] - q[0]) / n;
    for (let i = 0; i < n; i++) {
      const a = q[0] + i * w + w * 0.25, b = a + w * 0.5;
      const alto = i % 2 === 0;
      pano('frente', a, b, alto ? 0.75 : 0.4, alto ? 2.1 : 1.75, -0.06, 'liso', 0x34383a);
    }
    for (let i = 1; i < 4; i++) {
      const a = q[0] + i * (q[1] - q[0]) / 4;
      caja(a - 0.025, a + 0.025, 0.05, 2.33, -0.08, -0.04, 'metal', 0xc8c9c6);
    }

    // white entrance door with slim glass strips
    q = m(0.18, 1.02);
    caja(q[0], q[1], PISO, 4.85, ZR - 0.06, ZR + 0.02, 'liso', BLANCO);
    const wd = q[1] - q[0];
    pano('frente', q[0] + wd * 0.2, q[0] + wd * 0.38, 3.0, 4.6, ZR - 0.07, 'vidrio', 0x59646a);
    pano('frente', q[0] + wd * 0.62, q[0] + wd * 0.8, 3.0, 4.6, ZR - 0.07, 'vidrio', 0x59646a);
    const pomo = s > 0 ? q[0] + 0.07 : q[1] - 0.07;
    caja(pomo - 0.025, pomo + 0.025, 3.6, 3.85, ZR - 0.12, ZR - 0.05, 'metal', 0x6c6a62);
  }
  // recess side walls and divider between both doors
  pano('der', 0, ZR, PISO, YF0, R0 + 0.01, 'ladrillo', LAD);
  pano('izq', 0, ZR, PISO, YF0, R1 - 0.01, 'ladrillo', LAD);
  caja(C - 0.12, C + 0.12, PISO, YF0, 1.15, ZR + 0.02, 'liso', 0x553a30);

  // --- Entrance stairs
  const N = 14, h = PISO / N, p = 0.18, ZS = -1.35;
  for (let i = 0; i < N; i++) {
    const z = ZS + i * p;
    caja(R0, R1, 0, (i + 1) * h, z, i === N - 1 ? ZR : z + p, 'ladrillo', 0x9a5644);
    caja(R0, R1, (i + 1) * h - 0.04, (i + 1) * h + 0.005, z - 0.02, z + 0.05, 'liso', 0xb07a66);
  }
  // sloping cream stringer walls
  for (const a of [R0 - 0.14, R1]) {
    const b = a + 0.14, y0 = 0.75, y1 = 2.65;
    for (const x of [a, b]) {
      cuad([x, 0, ZS], [x, 0, 0], [x, y1, 0], [x, y0, ZS], 'liso', CREMA);
    }
    pano('frente', a, b, 0, y0, ZS, 'liso', CREMA);
    inclinado(a, b, y0, ZS, y1, 0, 'liso', CREMA2);
  }

  // --- Forecourt and iron fence (kept within the permitted projection)
  caja(X0, X1, 0, 0.05, -1.48, 0.02, 'concreto', 0x9c978c);
  caja(X0, X0 + 0.12, 0, 1.2, -1.4, 0.02, 'liso', CREMA);
  caja(X1 - 0.12, X1, 0, 1.2, -1.4, 0.02, 'liso', CREMA);
  const F0 = -1.46, F1 = -1.4;
  for (const y of [0.1, 2.4]) caja(X0, X1, y, y + 0.09, F0, F1, 'metal', NEGRO);
  for (const x of [X0, 2.2, 3.85, 4.8, 5.75, 6.95, 10.0, X1 - 0.13]) {
    caja(x, x + 0.13, 0, 2.6, -1.49, -1.37, 'metal', NEGRO);
  }
  for (let i = 1; i < 88; i++) {
    const x = X0 + i * (X1 - X0) / 88;
    if (x > 4.85 && x < 5.8) continue;
    caja(x - 0.014, x + 0.014, 0.08, 2.65, -1.445, -1.415, 'metal', NEGRO);
  }
  // solid meter cabinet and gate lock plates
  caja(4.9, 5.78, 0, 2.55, -1.47, -1.38, 'metal', 0x2b2d31);
  caja(3.95, 4.82, 1.1, 1.4, -1.47, -1.39, 'metal', NEGRO);
  caja(5.85, 6.97, 1.1, 1.4, -1.47, -1.39, 'metal', NEGRO);

  // --- Rear facade (inferred)
  for (const r of [[5.3, 6.4], [7.2, 9.4], [10.2, 12.4]]) {
    ventana('fondo', r[0], r[1], 6.2, 7.6, ZB, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('fondo', r[0], r[1], 3.3, 4.7, ZB, {vidrio: VID, marco: BLANCO, nx: 2});
  }
  ventana('fondo', 7.2, 9.4, 0.1, 2.2, ZB, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 10.2, 12.4, 0.1, 2.2, ZB, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 1.2, 3.6, 6.2, 7.6, ZB, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 1.2, 3.6, 3.4, 4.7, 16.0, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 2.5, 4.2, 0.1, 2.2, 16.0, {vidrio: VID, marco: BLANCO, nx: 2});
}
