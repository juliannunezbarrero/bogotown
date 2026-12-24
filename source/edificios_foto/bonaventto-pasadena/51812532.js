export const medidas = { ancho: 9.0, fondo: 19.3, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xecebe6, BL2 = 0xdedcd5, SOMBRA = 0xc9c7c0, ZOC = 0xb5b0a6;
  const TEJ = [0xb5694a, 0xa65c40, 0xc07a58, 0x9c5a42, 0xb87052];
  const VID = 0x3d4a52, MAR = 0xd9d9d4, REJA = 0x55585a;
  const X0 = 0.1, X1 = 9.0, ZF = 4.9, ZL = 6.0, ZB = 14.5;

  // Clay barrel tiles: a->b is the eave line, d->c the upper line
  const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
  const sube = (p) => [p[0], p[1] + 0.07, p[2]];
  function teja(a, b, c, d, n){
    for (let i = 0; i < n; i++){
      const t0 = i / n, tm = (i + 0.5) / n, t1 = (i + 1) / n;
      const col = TEJ[(i * 3 + (i % 4)) % 5];
      const e0 = mix(a, b, t0), em = sube(mix(a, b, tm)), e1 = mix(a, b, t1);
      const r0 = mix(d, c, t0), rm = sube(mix(d, c, tm)), r1 = mix(d, c, t1);
      cuad(e0, em, rm, r0, 'liso', col);
      cuad(em, e1, r1, rm, 'liso', col);
    }
  }
  // Barred window on a front-facing wall
  function ventReja(a0, a1, y0, y1, p, n){
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    for (let i = 1; i < n; i++){
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, p - 0.1, p - 0.03, 'metal', REJA);
    }
    for (const f of [0.3, 0.7]){
      const y = y0 + (y1 - y0) * f;
      caja(a0, a1, y - 0.012, y + 0.012, p - 0.1, p - 0.03, 'metal', REJA);
    }
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.1, y0, p - 0.12, p, 'liso', SOMBRA);
  }

  // ---------- Main body ----------
  caja(X0, X1, 0, 2.95, ZF, ZB, 'liso', BL);
  caja(X0, X1, 2.95, 5.5, ZL, ZB, 'liso', BL);
  caja(X0, 2.4, 2.95, 5.5, ZF, ZL, 'liso', BL);
  caja(5.6, X1, 2.95, 5.5, ZF, ZL, 'liso', BL);
  caja(2.4, 5.6, 5.2, 5.5, ZF, ZL, 'liso', BL);
  // Loggia parapet and posts
  caja(2.4, 5.6, 2.95, 3.45, ZF, ZF + 0.14, 'liso', BL);
  caja(2.4, 5.6, 3.45, 3.5, ZF - 0.03, ZF + 0.17, 'liso', BL2);
  caja(2.9, 3.03, 3.5, 5.2, ZF, ZF + 0.13, 'liso', BL);
  caja(5.3, 5.43, 3.5, 5.2, ZF, ZF + 0.13, 'liso', BL);

  // Upper floor openings
  ventReja(0.6, 1.5, 3.7, 4.95, ZF, 6);
  ventReja(2.5, 3.4, 3.65, 4.95, ZL, 6);
  ventana('frente', 3.8, 5.5, 3.0, 5.0, ZL, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  ventReja(6.85, 7.75, 3.7, 4.95, ZF, 6);

  // ---------- Front wing, one storey ----------
  caja(X0, 2.9, 0, 2.6, 0.6, ZF, 'liso', BL);
  caja(X0, 3.12, 2.4, 2.62, 0.28, ZF, 'liso', BL);
  ventReja(0.85, 2.15, 1.05, 2.1, 0.6, 8);
  ventana('der', 2.1, 3.1, 1.15, 2.1, 2.9, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  for (let i = 1; i < 6; i++){
    const z = 2.1 + i / 6;
    caja(2.93, 3.0, 1.15, 2.1, z - 0.012, z + 0.012, 'metal', REJA);
  }
  caja(2.9, 3.02, 1.05, 1.15, 2.02, 3.18, 'liso', SOMBRA);
  // Hipped tile roof
  teja([X0, 2.62, 0.22], [3.2, 2.62, 0.22], [1.32, 3.4, 1.7], [1.28, 3.4, 1.7], 13);
  teja([3.2, 2.62, 0.22], [3.2, 2.62, ZF], [1.3, 3.4, ZF], [1.3, 3.4, 1.7], 19);
  teja([X0, 2.62, ZF], [X0, 2.62, 0.22], [1.3, 3.4, 1.7], [1.3, 3.4, ZF], 19);
  caja(1.2, 1.4, 3.36, 3.5, 1.65, ZF, 'liso', 0xa65c40);

  // ---------- Tiled canopy between floors ----------
  caja(2.9, X1, 2.4, 2.62, 4.52, ZF, 'liso', BL);
  teja([3.0, 2.63, 4.46], [X1, 2.63, 4.46], [X1, 3.0, ZF], [3.0, 3.0, ZF], 25);

  // ---------- Ground floor, main facade ----------
  // White slatted door
  caja(3.1, 4.75, 0, 2.3, ZF - 0.05, ZF, 'metal', 0xe4e4e0);
  for (let i = 0; i < 9; i++){
    const x = 3.22 + i * 0.17;
    pano('frente', x, x + 0.06, 1.3, 2.15, ZF - 0.055, 'liso', 0x4a4d50);
    pano('frente', x, x + 0.06, 0.2, 1.1, ZF - 0.055, 'liso', 0xc4c4c0);
  }
  ventReja(5.3, 6.9, 0.95, 2.15, ZF, 10);
  // Entrance door
  caja(7.45, 8.5, 0, 2.25, ZF - 0.04, ZF, 'liso', BL2);
  pano('frente', 7.53, 8.42, 0.03, 2.17, ZF - 0.045, 'liso', 0x6b4a36);
  ventana('frente', 7.75, 8.2, 1.2, 2.0, ZF - 0.04, {vidrio: VID, marco: 0x6b4a36, grosor: 0.05, saliente: 0.04});
  // Plinths
  caja(4.75, 7.45, 0, 0.25, ZF - 0.03, ZF, 'concreto', ZOC);
  caja(8.5, X1, 0, 0.25, ZF - 0.03, ZF, 'concreto', ZOC);
  caja(X0, 2.9, 0, 0.25, 0.57, 0.6, 'concreto', ZOC);
  caja(2.9, 2.93, 0, 0.25, 0.6, ZF - 0.05, 'concreto', ZOC);

  // ---------- Main gabled roof ----------
  const ZR = 9.7, YR = 6.8;
  for (const x of [X0, X1]){
    cuad([x, 5.5, ZF], [x, YR, ZR], [x, 5.5, ZB], [x, 5.5, ZR], 'liso', BL);
  }
  caja(X0, X1, 5.27, 5.4, 4.54, ZF, 'liso', BL2);
  caja(X0, X1, 5.27, 5.4, ZB, 14.86, 'liso', BL2);
  for (let i = 0; i < 18; i++){
    const x = 0.25 + i * 0.5;
    caja(x, x + 0.08, 5.17, 5.27, 4.6, ZF, 'liso', BL);
  }
  teja([X0, 5.41, 4.5], [X1, 5.41, 4.5], [X1, YR, ZR], [X0, YR, ZR], 38);
  teja([X1, 5.41, 14.9], [X0, 5.41, 14.9], [X0, YR, ZR], [X1, YR, ZR], 38);
  caja(X0, X1, YR - 0.05, YR + 0.12, ZR - 0.12, ZR + 0.12, 'liso', 0xa65c40);

  // ---------- Rear one-storey volume ----------
  caja(X0, X1, 0, 2.8, ZB, 19.2, 'liso', BL2);
  techo(X0 + 0.12, X1 - 0.12, ZB, 19.08, 2.82, 'concreto', 0x9a968d);
  caja(X0, X1, 2.8, 3.05, 19.08, 19.2, 'liso', BL2);
  caja(X0, X0 + 0.12, 2.8, 3.05, ZB, 19.08, 'liso', BL2);
  caja(X1 - 0.12, X1, 2.8, 3.05, ZB, 19.08, 'liso', BL2);
  // Rear openings
  for (const a of [1.0, 3.9, 6.8]){
    ventana('fondo', a, a + 1.3, 3.7, 4.95, ZB, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }
  ventana('fondo', 1.0, 2.6, 1.0, 2.2, 19.2, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  ventana('fondo', 5.8, 7.8, 1.0, 2.2, 19.2, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  pano('fondo', 3.7, 4.6, 0, 2.15, 19.22, 'liso', 0x6b4a36);
}
