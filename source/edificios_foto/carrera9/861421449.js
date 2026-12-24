export const medidas = { ancho: 12, fondo: 18, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe3e1d9, ZOCALO = 0xb9b5ab, TEJA = 0xa3664a, TEJA2 = 0xb87a5a, TEJAB = 0x7d4c38;
  const MADERA = 0x49301f, MADERA2 = 0x5d3f2a, VID = 0x2b343a, LOSA = 0x9a958b;

  // Tiled slope with thickness and raised tile rows: a0-a1 upper edge, b0-b1 eave
  const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
  const baja = (p, d) => [p[0], p[1] - d, p[2]];
  function faldon(a0, a1, b0, b1, n) {
    const g = 0.12;
    cuad(a0, a1, b1, b0, 'liso', TEJA);
    cuad(baja(a0, g), baja(a1, g), baja(b1, g), baja(b0, g), 'liso', MADERA2);
    cuad(b0, b1, baja(b1, g), baja(b0, g), 'liso', TEJAB);
    cuad(a0, b0, baja(b0, g), baja(a0, g), 'liso', TEJAB);
    cuad(a1, b1, baja(b1, g), baja(a1, g), 'liso', TEJAB);
    for (let i = 0; i < n; i++) {
      const t0 = (i + 0.15) / n, tm = (i + 0.5) / n, t1 = (i + 0.85) / n;
      const am = baja(mix(a0, a1, tm), -0.07), bm = baja(mix(b0, b1, tm), -0.07);
      cuad(mix(a0, a1, t0), am, bm, mix(b0, b1, t0), 'liso', i % 3 === 0 ? TEJA2 : TEJA);
      cuad(am, mix(a0, a1, t1), mix(b0, b1, t1), bm, 'liso', i % 4 === 1 ? TEJAB : TEJA2);
    }
  }

  // ---------- Volumes ----------
  caja(0.1, 9.6, 0, 6.2, 0.6, 5.2, 'ladrillo', BLANCO);
  caja(3.3, 9.6, 0, 6.2, 5.2, 8.2, 'ladrillo', BLANCO);
  caja(0.1, 9.6, 0, 6.2, 8.2, 13.2, 'ladrillo', BLANCO);
  caja(0.1, 4.8, 0, 3.0, 13.2, 14.0, 'ladrillo', BLANCO);
  techo(0.1, 4.8, 13.2, 14.0, 3.02, 'concreto', LOSA);
  caja(9.6, 12, 0, 5.8, 3.0, 11.3, 'ladrillo', BLANCO);
  caja(9.1, 12, 0, 3.1, 11.3, 17.8, 'ladrillo', BLANCO);
  techo(9.1, 12, 13.3, 17.8, 3.12, 'concreto', LOSA);
  // patio
  techo(0.1, 3.3, 5.2, 8.2, 0.05, 'concreto', LOSA);
  caja(0.1, 0.25, 0, 2.6, 5.2, 8.2, 'ladrillo', BLANCO);

  // ---------- Main roof: asymmetric gable facing the street ----------
  const XC = 3.7, YC = 7.7, YE = 6.25, XD = 9.75;
  faldon([XC, YC, 0.1], [XC, YC, 5.3], [0, YE, 0.1], [0, YE, 5.3], 17);
  faldon([XC, YC, 8.1], [XC, YC, 13.3], [0, YE, 8.1], [0, YE, 13.3], 17);
  faldon([XC, YC, 0.1], [XC, YC, 13.3], [XD, YE, 0.1], [XD, YE, 13.3], 42);
  caja(XC - 0.12, XC + 0.12, YC - 0.1, YC + 0.08, 0.1, 13.3, 'liso', TEJAB);
  // central body wall up to the ridge
  caja(3.3, 3.75, 6.2, 7.6, 5.2, 8.2, 'ladrillo', BLANCO);
  techo(3.3, 3.75, 5.2, 8.2, 7.62, 'liso', TEJA);
  // gable walls
  for (const z of [0.6, 5.2, 8.2, 13.2]) {
    cuad([0.1, 6.15, z], [XC, 6.15, z], [XC, YC - 0.05, z], [0.1, 6.22, z], 'ladrillo', BLANCO);
    if (z === 0.6 || z === 13.2)
      cuad([XC, 6.15, z], [9.6, 6.15, z], [9.6, 6.22, z], [XC, YC - 0.05, z], 'ladrillo', BLANCO);
  }

  // ---------- Right wing roof ----------
  faldon([9.6, 7.1, 7.15], [12, 7.1, 7.15], [9.6, 5.8, 2.5], [12, 5.8, 2.5], 8);
  faldon([9.6, 7.1, 7.15], [12, 7.1, 7.15], [9.6, 5.8, 11.6], [12, 5.8, 11.6], 8);
  caja(9.6, 12, 7.0, 7.18, 7.03, 7.27, 'liso', TEJAB);
  for (const x of [9.62, 11.98]) {
    cuad([x, 5.75, 3.0], [x, 5.75, 7.15], [x, 7.05, 7.15], [x, 5.88, 3.0], 'ladrillo', BLANCO);
    cuad([x, 5.75, 7.15], [x, 5.75, 11.3], [x, 5.84, 11.3], [x, 7.05, 7.15], 'ladrillo', BLANCO);
  }

  // ---------- Chimney and water tank ----------
  caja(1.6, 2.4, 6.3, 8.4, 1.8, 2.5, 'ladrillo', 0xb58a68);
  caja(1.5, 2.5, 8.4, 8.52, 1.7, 2.6, 'concreto', 0xa57b5c);
  caja(1.7, 2.3, 8.52, 8.68, 1.9, 2.4, 'liso', 0x3a302a);
  caja(1.5, 2.5, 8.68, 8.8, 1.7, 2.6, 'liso', TEJA);
  caja(7.9, 9.0, 6.2, 6.85, 3.6, 4.7, 'concreto', 0xa9a49a);
  caja(8.0, 8.9, 6.85, 7.75, 3.7, 4.6, 'liso', 0x25282a);
  caja(8.2, 8.7, 7.75, 7.87, 3.9, 4.4, 'liso', 0x1d1f21);

  // ---------- Tiled skirt between storeys ----------
  faldon([0.05, 3.6, 0.6], [9.6, 3.6, 0.6], [0.05, 3.15, -0.25], [9.6, 3.15, -0.25], 32);
  for (let i = 0; i <= 12; i++) {
    const x = 0.15 + i * 0.77;
    caja(x, x + 0.1, 2.95, 3.12, -0.1, 0.6, 'liso', MADERA);
  }
  faldon([9.6, 3.6, 3.0], [12, 3.6, 3.0], [9.6, 3.15, 2.2], [12, 3.15, 2.2], 8);

  // ---------- Upper floor, front ----------
  ventana('frente', 2.05, 2.8, 4.1, 5.7, 0.6, {vidrio: VID, marco: MADERA, nx: 1, ny: 3});
  caja(1.95, 2.9, 3.98, 4.1, 0.48, 0.6, 'liso', BLANCO);
  // large projecting timber window
  caja(4.0, 7.3, 3.75, 5.85, 0.22, 0.6, 'liso', MADERA);
  ventana('frente', 4.08, 7.22, 4.35, 5.72, 0.22, {vidrio: VID, marco: MADERA2, nx: 8, ny: 3, grosor: 0.08});
  rejilla(4.08, 7.22, 3.82, 4.3, 8, 1, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.18, 0.22, 'liso', MADERA2);
  }, {margenX: 0.04, margenY: 0.03});
  caja(3.92, 7.38, 5.85, 5.95, 0.14, 0.6, 'liso', MADERA2);
  ventana('frente', 8.3, 9.35, 4.1, 5.7, 0.6, {vidrio: VID, marco: MADERA, nx: 2, ny: 3});
  caja(8.2, 9.45, 3.98, 4.1, 0.48, 0.6, 'liso', BLANCO);

  // recessed right wing: dark timber glazing
  ventana('frente', 9.8, 11.9, 3.75, 5.55, 3.0, {vidrio: VID, marco: MADERA, nx: 4, ny: 2, grosor: 0.1});
  baranda('frente', 9.7, 11.95, 3.6, 2.95, {alto: 0.85, color: MADERA, cada: 0.2});

  // ---------- Ground floor, front ----------
  caja(0.1, 0.6, 0, 0.35, 0.54, 0.6, 'concreto', ZOCALO);
  caja(5.35, 9.6, 0, 0.35, 0.54, 0.6, 'concreto', ZOCALO);
  // garage door
  caja(0.6, 3.5, 0, 2.6, 0.52, 0.6, 'liso', MADERA);
  rejilla(0.7, 3.4, 0.08, 2.5, 9, 1, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.48, 0.52, 'liso', MADERA2);
  }, {margenX: 0.025, margenY: 0});
  // entrance
  caja(4.0, 5.3, 0, 2.6, 0.5, 0.6, 'liso', MADERA);
  caja(4.1, 4.95, 0.1, 2.15, 0.45, 0.5, 'liso', MADERA2);
  caja(4.8, 4.86, 1.0, 1.2, 0.4, 0.45, 'metal', 0xb59a5a);
  ventana('frente', 4.1, 5.2, 2.2, 2.52, 0.5, {vidrio: VID, marco: MADERA, nx: 3, ny: 1, grosor: 0.04});
  caja(3.9, 5.4, 0, 0.1, 0.15, 0.6, 'concreto', LOSA);
  // windows with security bars
  for (const [a, b] of [[5.8, 7.2], [7.9, 9.2]]) {
    ventana('frente', a, b, 0.95, 2.5, 0.6, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
    caja(a - 0.1, b + 0.1, 0.83, 0.95, 0.46, 0.6, 'liso', BLANCO);
    const n = 8;
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.03) * i / n;
      caja(x, x + 0.03, 0.95, 2.5, 0.48, 0.51, 'metal', 0x2a2a2a);
    }
    caja(a, b, 2.42, 2.46, 0.48, 0.6, 'metal', 0x2a2a2a);
  }
  // right wing: door and window
  caja(9.85, 10.75, 0, 2.3, 2.93, 3.0, 'liso', 0x3f5f78);
  ventana('frente', 11.0, 11.8, 0.95, 2.4, 3.0, {vidrio: VID, marco: MADERA, nx: 2, ny: 2});

  // ---------- Side of the front body beside the recess ----------
  ventana('der', 1.3, 2.3, 4.2, 5.6, 9.6, {vidrio: VID, marco: MADERA, nx: 2, ny: 2});

  // ---------- Patio ----------
  ventana('izq', 5.7, 7.7, 3.9, 5.5, 3.3, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
  ventana('izq', 5.7, 7.7, 0.3, 2.4, 3.3, {vidrio: VID, marco: MADERA, nx: 3, ny: 1});
  ventana('fondo', 1.0, 2.4, 3.9, 5.4, 5.2, {vidrio: VID, marco: MADERA, nx: 2, ny: 2});
  ventana('frente', 1.0, 2.4, 3.9, 5.4, 8.2, {vidrio: VID, marco: MADERA, nx: 2, ny: 2});

  // ---------- Back ----------
  for (const [a, b] of [[0.9, 2.5], [3.4, 4.9], [6.0, 8.2]])
    ventana('fondo', a, b, 4.0, 5.5, 13.2, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
  ventana('fondo', 5.5, 8.5, 0.1, 2.4, 13.2, {vidrio: VID, marco: MADERA, nx: 4, ny: 1});
  ventana('fondo', 1.2, 3.6, 1.0, 2.3, 14.0, {vidrio: VID, marco: MADERA, nx: 3, ny: 1});
  ventana('fondo', 10.0, 11.6, 4.0, 5.3, 11.3, {vidrio: VID, marco: MADERA, nx: 2, ny: 2});
  ventana('fondo', 9.8, 11.3, 1.0, 2.3, 17.8, {vidrio: VID, marco: MADERA, nx: 2, ny: 1});
  ventana('izq', 14.2, 16.6, 0.9, 2.4, 9.1, {vidrio: VID, marco: MADERA, nx: 3, ny: 1});
}
