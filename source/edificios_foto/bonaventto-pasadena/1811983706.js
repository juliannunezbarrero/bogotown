export const medidas = { ancho: 9.0, fondo: 23.6, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xb9ad98, JUNTA = 0x9c917e, CORN = 0x9a9184, ALERO = 0xc2b8a6;
  const BLANCO = 0xe6e6e2, VID = 0x5d6e6c, LAMINA = 0xa3a7aa, TEJA = 0xb4b6b5;
  const LADR = 0x8c4a3a, OSC = 0x3a2c25, LATERAL = 0xa39a8a;
  const XL = 0.1, XM = 4.3, XR = 8.97, ZB = 18.15;

  // ---- Left volume: taller, upper floor over a recessed entrance ----
  caja(XL, XM, 3.75, 6.6, 0, ZB, 'concreto', PIEDRA);
  caja(XL, XM, 0, 3.75, 1.4, ZB, 'concreto', PIEDRA);
  caja(XL, 0.42, 0, 3.75, 0, 1.4, 'concreto', PIEDRA);
  // weathered cornice and parapet
  caja(XL, XM + 0.04, 6.55, 6.86, -0.22, 0.2, 'concreto', CORN);
  caja(XL, XM + 0.04, 6.86, 6.93, -0.26, 0.24, 'concreto', 0x77716a);
  caja(XL, 0.28, 6.6, 6.85, 0.2, ZB, 'concreto', CORN);
  caja(XM - 0.15, XM, 6.6, 6.85, 0.2, ZB, 'concreto', CORN);
  caja(XL, XM, 6.6, 6.85, ZB - 0.18, ZB, 'concreto', CORN);
  techo(0.28, XM - 0.15, 0.2, ZB - 0.18, 6.62, 'concreto', 0x85827c);
  // slab edge above the entrance
  caja(XL, XM, 3.72, 3.88, -0.05, 0.1, 'concreto', ALERO);

  // ---- Right volume: lower, with garage ----
  caja(XM, XR, 0, 5.5, 0, ZB, 'concreto', PIEDRA);
  // eave
  caja(XM - 0.1, XR, 5.46, 5.72, -0.42, 0.1, 'concreto', ALERO);
  caja(XM - 0.1, XR, 5.72, 5.78, -0.46, 0.1, 'concreto', 0x8a847b);
  // low pitched corrugated roof
  const ZR = 9, YR = 6.45;
  inclinado(XM, XR, 5.79, -0.42, YR, ZR, 'metal', TEJA);
  inclinado(XM, XR, YR, ZR, 5.6, ZB, 'metal', TEJA);
  cuad([XR, 5.5, 0], [XR, 5.5, ZB], [XR, 5.6, ZB], [XR, YR, ZR], 'concreto', LATERAL);
  cuad([XR, 5.5, 0], [XR, YR, ZR], [XR, 5.82, 0], [XR, 5.5, 0], 'concreto', LATERAL);
  pano('fondo', XM, XR, 5.5, 5.6, ZB, 'concreto', LATERAL);
  // sheet ribs following the front slope
  for (let i = 1; i < 16; i++) {
    const x = XM + i * (XR - XM) / 16;
    cuad([x - 0.03, 5.81, -0.42], [x + 0.03, 5.81, -0.42],
         [x + 0.03, YR + 0.02, ZR], [x - 0.03, YR + 0.02, ZR], 'metal', 0x969a9a);
  }
  // grey sheet cladding on the exposed side of the tall volume
  pano('der', 0.25, ZB - 0.2, 5.5, 6.84, XM + 0.015, 'metal', LAMINA);
  for (let z = 1.2; z < 17.5; z += 1.2) {
    caja(XM, XM + 0.035, 5.5, 6.84, z, z + 0.04, 'metal', 0x8b9093);
  }

  // ---- Windows: narrow sash / two wide panes / narrow sash ----
  function ventanal(a0, a1, y0, y1, n) {
    const w = a1 - a0, b = a0 + w * n, c = a1 - w * n;
    const yT = y1 - (y1 - y0) * 0.34;
    const o = { vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.06 };
    ventana('frente', a0, b, y0, yT, 0, o);
    ventana('frente', a0, b, yT, y1, 0, o);
    ventana('frente', b, c, y0, y1, 0,
      { vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.06, nx: 2, ny: 1 });
    ventana('frente', c, a1, y0, yT, 0, o);
    ventana('frente', c, a1, yT, y1, 0, o);
    // diamond security mesh, seen against the glass
    const m = (b + c) / 2, h = y1 - y0 - 0.12;
    const panes = [[b + 0.06, m - 0.04], [m + 0.04, c - 0.06]];
    for (const [p0, p1] of panes) {
      const s = (p1 - p0) / 4, r = h / 5, t = 0.009;
      for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) {
        const x0 = p0 + i * s, x1 = x0 + s, ya = y0 + 0.06 + j * r, yb = ya + r;
        const up = (i + j) % 2 === 0;
        const q0 = up ? ya : yb, q1 = up ? yb : ya;
        cuad([x0, q0 - t, -0.045], [x1, q1 - t, -0.045],
             [x1, q1 + t, -0.045], [x0, q0 + t, -0.045], 'liso', 0xb9beba);
      }
    }
    caja(a0 - 0.06, a1 + 0.06, y0 - 0.08, y0, -0.1, 0.02, 'concreto', ALERO);
  }
  ventanal(0.72, 3.72, 4.95, 6.2, 0.17);
  ventanal(4.85, 7.05, 3.6, 5.05, 0.2);

  // ---- Stone cladding joints ----
  function junta(a0, a1, y) {
    caja(a0, a1, y, y + 0.018, -0.012, 0.01, 'liso', JUNTA);
  }
  for (const y of [4.2, 4.55]) junta(XL, XM, y);
  for (const y of [5.25, 5.6, 5.95]) { junta(XL, 0.66, y); junta(3.78, XM, y); }
  for (const y of [2.95, 3.25]) junta(XM, XR, y);
  for (const y of [3.65, 4.0, 4.35, 4.7, 5.05]) {
    junta(XM, 4.79, y); junta(7.11, XR, y);
  }
  for (let k = 0; k < 5; k++) {
    const x = k % 2 ? 7.75 : 8.3, y = 3.65 + k * 0.35;
    caja(x, x + 0.015, y, y + 0.35, -0.012, 0.01, 'liso', JUNTA);
  }

  // ---- Recessed entrance on a raised landing ----
  caja(0.42, XM, 0, 1.05, 0.3, 1.4, 'concreto', 0x8f7768);
  caja(0.42, 2.45, 0, 1.2, 0, 0.3, 'ladrillo', LADR);
  caja(0.42, 2.45, 1.2, 1.27, -0.04, 0.34, 'concreto', ALERO);
  for (let i = 0; i < 5; i++) {
    caja(2.55, 4.2, 0, 0.21 * (i + 1) - (i === 4 ? 0.01 : 0), -1.0 + i * 0.27, 0.32,
      'concreto', i % 2 ? 0x94604f : 0x9b6857);
  }
  // brown wall around the front door
  pano('frente', 2.4, XM, 1.05, 3.75, 1.38, 'liso', 0x7d6654);
  caja(2.7, 3.75, 1.05, 3.3, 1.3, 1.4, 'liso', OSC);
  caja(2.79, 3.2, 1.15, 3.2, 1.27, 1.31, 'liso', 0x4d382c);
  caja(3.25, 3.66, 1.15, 3.2, 1.27, 1.31, 'liso', 0x4d382c);
  caja(3.27, 3.3, 1.95, 2.25, 1.22, 1.28, 'metal', 0xb09a62);
  caja(3.9, 4.02, 2.75, 2.98, 1.26, 1.39, 'liso', 0xe9dfc2);
  ventana('frente', 0.65, 2.2, 1.75, 3.35, 1.4,
    { vidrio: 0x3f4b4b, marco: BLANCO, nx: 3, ny: 1 });
  // house number plate
  caja(3.45, 3.75, 3.96, 4.1, -0.03, 0.01, 'liso', 0x4b5658);

  // ---- White metal garage doors with slender glazed slots ----
  const G0 = 4.6, G1 = 8.6, GH = 2.62;
  caja(G0 - 0.08, G1 + 0.08, 0, GH + 0.08, -0.05, 0.02, 'metal', 0xcfcfca);
  const n = 6, gw = (G1 - G0) / n;
  for (let i = 0; i < n; i++) {
    const a = G0 + i * gw + 0.02, b = a + gw - 0.04;
    caja(a, b, 0.05, GH, -0.09, -0.04, 'metal', BLANCO);
    for (let k = 0; k < 2; k++) {
      const c = a + (b - a) * (0.28 + 0.44 * k);
      pano('frente', c - 0.085, c + 0.085, 1.05, 2.4, -0.095, 'vidrio', 0x2d3436);
      caja(c - 0.012, c + 0.012, 1.05, 2.4, -0.115, -0.085, 'metal', BLANCO);
      for (const y of [1.35, 1.7, 2.05]) {
        caja(c - 0.06, c + 0.06, y, y + 0.06, -0.115, -0.085, 'metal', BLANCO);
      }
    }
    caja(a + 0.08, b - 0.08, 0.2, 0.85, -0.105, -0.085, 'metal', 0xdadad5);
  }

  // Downpipe at the right boundary and cable at the junction
  caja(8.8, 8.89, 0, 5.48, -0.1, 0.01, 'metal', 0x8d8375);
  caja(8.76, 8.93, 5.25, 5.48, -0.14, 0.01, 'metal', 0x7d7468);
  for (const y of [1.2, 2.9, 4.4]) caja(8.77, 8.92, y, y + 0.05, -0.115, 0.01, 'metal', 0x6f675c);
  caja(4.14, 4.17, 3.9, 6.55, -0.03, 0.01, 'liso', 0x35332f);
  caja(4.14, 4.42, 3.9, 3.93, -0.03, 0.01, 'liso', 0x35332f);

  // ---- Low rear wing following the L-shaped lot ----
  caja(6.55, XR, 0, 3.0, ZB, 23.45, 'concreto', LATERAL);
  caja(6.52, XR, 3.0, 3.15, ZB, 23.48, 'concreto', CORN);
  techo(6.55, XR, ZB, 23.45, 3.16, 'concreto', 0x85827c);
  ventana('fondo', 7.1, 8.4, 1.1, 2.3, 23.45, { vidrio: VID, marco: BLANCO, nx: 2, ny: 1 });
  ventana('izq', 19.4, 21.4, 1.0, 2.3, 6.55, { vidrio: VID, marco: BLANCO, nx: 3, ny: 1 });

  // ---- Rear facade onto the patio ----
  ventana('fondo', 0.8, 3.4, 4.75, 6.1, ZB, { vidrio: VID, marco: BLANCO, nx: 3, ny: 1 });
  ventana('fondo', 0.8, 3.4, 0.1, 2.4, ZB, { vidrio: VID, marco: BLANCO, nx: 3, ny: 1 });
  ventana('fondo', 4.7, 6.2, 0.9, 2.3, ZB, { vidrio: VID, marco: BLANCO, nx: 2, ny: 1 });
  ventana('fondo', 5.2, 7.8, 3.7, 5.0, ZB, { vidrio: VID, marco: BLANCO, nx: 3, ny: 1 });
}
