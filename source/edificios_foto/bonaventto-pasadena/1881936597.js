export const medidas = { ancho: 12, fondo: 19, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e7ec, BL2 = 0xd3d7de, MAR = 0x3a2023, ROJO = 0x7d3a30;
  const LAD = 0x86483a, LADO = 0x6d382d, CEM = 0xd6d2c6, TEJA = 0x74726e;
  const VID = 0x8494a0, OSC = 0x20242a, HIE = 0xeceeee;
  const F = 0.1;    // house facade plane
  const S = 4.0;    // upper floor level
  const H = 6.35;   // roof level

  // ---------- Main volumes ----------
  caja(0, 12, 0, H, F, 12, 'liso', BL);
  caja(0, 5.9, 0, H - 0.25, 12, 19, 'liso', BL2);
  techo(0.15, 11.85, F + 0.1, 11.9, H + 0.02, 'concreto', 0x8f8d88);
  techo(0.15, 5.75, 12.1, 18.85, H - 0.23, 'concreto', 0x8f8d88);

  // Parapets with a thin reddish edge
  caja(0, 12, H, H + 0.14, F - 0.1, F + 0.15, 'liso', ROJO);
  caja(0, 0.15, H, H + 0.14, F + 0.15, 12, 'liso', ROJO);
  caja(11.85, 12, H, H + 0.14, F + 0.15, 12, 'liso', ROJO);
  caja(0.15, 11.85, H, H + 0.14, 11.85, 12, 'liso', ROJO);
  caja(0, 0.15, H - 0.25, H - 0.1, 12, 19, 'liso', ROJO);
  caja(5.75, 5.9, H - 0.25, H - 0.1, 12, 19, 'liso', ROJO);
  caja(0.15, 5.75, H - 0.25, H - 0.1, 18.85, 19, 'liso', ROJO);

  // Water tank on the roof
  caja(0.75, 1.75, H, H + 0.2, 1.3, 2.3, 'concreto', 0x8a8780);
  const cx = 1.25, cz = 1.8, r = 0.45, n = 12;
  const y0 = H + 0.2, y1 = H + 1.0;
  for (let i = 0; i < n; i++) {
    const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
    const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
    const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'liso', 0x35383b);
    cuad([xa, y1, za], [xb, y1, zb], [cx, y1 + 0.18, cz], [cx, y1 + 0.18, cz], 'liso', 0x44474a);
  }

  // ---------- Balcony ----------
  caja(0, 11.3, S - 0.24, S, -0.95, F, 'liso', MAR);
  caja(0, 11.3, S - 0.05, S + 0.03, -1.0, F, 'liso', BL2);
  baranda('frente', 0.05, 11.25, S + 0.03, -0.92, { alto: 0.95, color: HIE, cada: 0.15 });
  baranda('izq', -0.9, F, S + 0.03, 0.05, { alto: 0.95, color: HIE, cada: 0.15 });
  baranda('der', -0.9, F, S + 0.03, 11.25, { alto: 0.95, color: HIE, cada: 0.15 });

  // ---------- Upper floor windows ----------
  const op = { vidrio: VID, marco: 0xf1f3f5, grosor: 0.07, saliente: 0.06 };
  const T = 5.52, W = 5.95;
  function modulo(a0, a1, puerta) {
    ventana('frente', a0, a1, T, W, F, op);
    if (puerta) {
      ventana('frente', a0, a1, S + 0.06, T, F, { vidrio: VID, marco: 0xf1f3f5, grosor: 0.12, saliente: 0.08 });
      caja(a0 + 0.1, a1 - 0.1, S + 0.06, S + 0.4, F - 0.07, F, 'liso', 0xf1f3f5);
    } else {
      ventana('frente', a0, a1, S + 0.3, T, F, op);
      ventana('frente', a0, a1, S + 0.06, S + 0.3, F, op);
    }
  }
  function grande(a0, a1) {
    ventana('frente', a0, a1, S + 0.3, W, F, { vidrio: 0x9aa3a8, marco: 0xf1f3f5, grosor: 0.07, saliente: 0.06, nx: 2 });
    ventana('frente', a0, a1, S + 0.06, S + 0.3, F, { vidrio: VID, marco: 0xf1f3f5, grosor: 0.06, saliente: 0.06, nx: 2 });
  }
  modulo(0.5, 1.33, false);
  modulo(1.33, 2.2, true);
  grande(2.2, 4.2);
  modulo(4.2, 4.95, false);
  modulo(5.8, 6.5, false);
  grande(6.5, 8.72);
  modulo(8.72, 9.65, true);
  modulo(9.65, 10.52, false);
  // Wall lamp between the two window groups
  caja(5.3, 5.44, 5.6, 5.78, F - 0.12, F, 'metal', 0x9a9c9e);

  // ---------- Ground floor of the house ----------
  // Barred clerestory above the garage
  pano('frente', 0.1, 5.0, 3.18, 3.68, F - 0.01, 'vidrio', 0x4a5158);
  caja(0.1, 5.0, 3.12, 3.19, F - 0.06, F, 'liso', HIE);
  caja(0.1, 5.0, 3.67, 3.74, F - 0.06, F, 'liso', HIE);
  for (let i = 0; i <= 20; i++) {
    const x = 0.1 + i * 0.2425;
    caja(x, x + 0.05, 3.19, 3.67, F - 0.05, F, 'liso', HIE);
  }
  // White folding garage door with narrow dark slots
  caja(0.1, 5.1, 0, 3.05, F - 0.05, F, 'metal', 0xdfe3e8);
  for (let i = 0; i < 7; i++) {
    const a = 0.13 + i * 0.71;
    caja(a, a + 0.03, 0.05, 3.0, F - 0.07, F - 0.05, 'metal', 0xb2b8be);
    pano('frente', a + 0.28, a + 0.46, 1.25, 2.6, F - 0.06, 'vidrio', OSC);
  }
  // Entrance and its clerestory
  pano('frente', 5.9, 8.3, 3.18, 3.68, F - 0.01, 'vidrio', 0x4a5158);
  caja(5.9, 8.3, 3.12, 3.19, F - 0.06, F, 'liso', HIE);
  caja(5.9, 8.3, 3.67, 3.74, F - 0.06, F, 'liso', HIE);
  for (let i = 0; i <= 10; i++) {
    const x = 5.9 + i * 0.235;
    caja(x, x + 0.05, 3.19, 3.67, F - 0.05, F, 'liso', HIE);
  }
  caja(5.95, 7.0, 0, 3.05, F - 0.07, F, 'liso', 0xe9ebee);
  pano('frente', 6.12, 6.83, 1.3, 2.75, F - 0.08, 'vidrio', 0x3c444b);
  ventana('frente', 7.1, 8.3, 0.9, 3.05, F, { vidrio: 0x5d6870, marco: HIE, nx: 2 });
  aviso('frente', 6.85, 7.25, 3.78, 3.95, -0.97, '101', { fondo: 0x1d1d1d, tinta: 0xf0f0e8 });
  // Large window facing the garden
  ventana('frente', 9.15, 11.5, 0.7, 3.65, F, { vidrio: 0x555f66, marco: HIE, nx: 3, ny: 2 });

  // ---------- Front enclosure, brought close to the house ----------
  const Z0 = -1.4, Z1 = -1.1, ZR = -1.25;
  function pilar(a0, a1, h) {
    caja(a0, a1, 0, h, Z0, Z1 + 0.05, 'ladrillo', LAD);
  }
  // Side returns joining the enclosure to the house
  caja(0, 0.22, 0, 2.3, Z0, F, 'ladrillo', LADO);
  caja(11.78, 12, 0, 1.6, Z0, F, 'ladrillo', LADO);
  pilar(0, 0.4, 2.3);
  pilar(5.75, 6.15, 2.3);
  pilar(6.95, 7.45, 2.3);
  // Lintel and sloping shingle canopy
  caja(0, 7.45, 2.27, 2.5, -1.45, -0.85, 'liso', CEM);
  inclinado(0, 7.45, 2.5, -1.5, 2.8, -1.1, 'concreto', TEJA);
  inclinado(0, 7.45, 2.8, -1.1, 2.5, -0.75, 'concreto', TEJA);
  caja(0, 7.45, 2.47, 2.51, -1.5, -0.75, 'concreto', 0x5e5c59);
  for (const x of [0, 7.45])
    cuad([x, 2.5, -1.5], [x, 2.8, -1.1], [x, 2.5, -0.75], [x, 2.5, -0.75], 'concreto', TEJA);
  aviso('frente', 3.78, 4.12, 2.33, 2.46, -1.46, '48-41', { fondo: 0x1c2620, tinta: 0xf2f2e6 });

  // Wrought-iron scrolls, flat strips in the plane of the railing
  function aro(x, y, rad, desde, hasta) {
    const m = 9, g = 0.022, z = ZR - 0.035;
    for (let i = 0; i < m; i++) {
      const a = desde + (hasta - desde) * i / m, b = desde + (hasta - desde) * (i + 1) / m;
      const p = (q, k) => [x + k * Math.cos(q), y + k * Math.sin(q), z];
      cuad(p(a, rad), p(b, rad), p(b, rad - g), p(a, rad - g), 'metal', HIE);
    }
  }
  function adorno(x, y, e) {
    for (const s of [-1, 1]) for (const t of [-1, 1]) {
      const c = s * t > 0 ? 0 : Math.PI / 2;
      aro(x + s * 0.13 * e, y + t * 0.13 * e, 0.13 * e, c, c + 5.2);
      aro(x + s * 0.38 * e, y + t * 0.09 * e, 0.09 * e, c, c + 5.2);
      aro(x + s * 0.09 * e, y + t * 0.34 * e, 0.09 * e, c, c + 5.2);
    }
  }
  function reja(a0, a1, b, h) {
    baranda('frente', a0, a1, b, ZR, { alto: h - b, color: HIE, cada: 0.13 });
    caja(a0, a1, b, b + 0.05, ZR - 0.025, ZR + 0.025, 'metal', HIE);
    caja(a0, a0 + 0.05, b, h, ZR - 0.025, ZR + 0.025, 'metal', HIE);
    caja(a1 - 0.05, a1, b, h, ZR - 0.025, ZR + 0.025, 'metal', HIE);
  }
  // Vehicle gate (three leaves) and pedestrian gate
  const hojas = [0.4, 2.1, 3.9, 5.75];
  for (let i = 0; i < 3; i++) {
    const a = hojas[i], b = hojas[i + 1];
    reja(a, b, 0.03, 2.28);
    caja(a, b, 0.85, 0.89, ZR - 0.03, ZR + 0.02, 'metal', HIE);
    caja(a, b, 1.55, 1.59, ZR - 0.03, ZR + 0.02, 'metal', HIE);
    adorno((a + b) / 2, 1.22, 1);
  }
  caja(3.84, 3.98, 1.15, 1.4, ZR - 0.06, ZR + 0.03, 'metal', 0xdadddd);
  reja(6.15, 6.95, 0.03, 2.28);
  caja(6.15, 6.95, 0.85, 0.89, ZR - 0.03, ZR + 0.02, 'metal', HIE);
  adorno(6.55, 1.25, 0.8);
  // Intercom and letter slot
  caja(5.87, 6.05, 1.4, 1.66, Z0 - 0.04, Z0, 'metal', 0x25282a);
  caja(7.05, 7.35, 1.42, 1.54, Z0 - 0.02, Z0, 'metal', 0x25282a);

  // Low brick wall with railings and white-capped piers
  caja(7.45, 11.8, 0, 1.15, Z0 + 0.03, Z1, 'ladrillo', LAD);
  caja(7.45, 11.8, 1.15, 1.2, Z0, Z1 + 0.03, 'ladrillo', LADO);
  function remate(a0, a1) {
    pilar(a0, a1, 2.32);
    const xa = a0 - 0.03, xb = a1 + 0.03, za = Z0 - 0.03, zb = Z1 + 0.08;
    const xm = (xa + xb) / 2, zm = (za + zb) / 2, h = 2.38, t = 2.55;
    caja(xa, xb, 2.32, h, za, zb, 'liso', 0xe8e8e4);
    const c = [xm, t, zm];
    cuad([xa, h, za], [xb, h, za], c, c, 'liso', 0xf0f0ec);
    cuad([xb, h, za], [xb, h, zb], c, c, 'liso', 0xe2e2de);
    cuad([xb, h, zb], [xa, h, zb], c, c, 'liso', 0xe2e2de);
    cuad([xa, h, zb], [xa, h, za], c, c, 'liso', 0xe2e2de);
  }
  remate(8.85, 9.3);
  remate(11.5, 11.95);
  reja(7.45, 8.85, 1.2, 2.25);
  adorno(8.15, 1.75, 0.85);
  reja(9.3, 11.5, 1.2, 2.25);
  adorno(10.4, 1.75, 0.85);

  // ---------- Sides and back ----------
  // Left side: party wall with a floor line
  caja(0, 0.02, S - 0.1, S, F, 19, 'liso', 0xc3c7cd);
  // Right side: small upper windows
  for (const z of [2.6, 6.2, 9.4])
    ventana('der', z, z + 1.1, 4.95, 5.85, 11.94, { vidrio: VID, marco: HIE, saliente: 0.06 });
  for (const z of [2.6, 6.2, 9.4])
    pano('der', z + 0.07, z + 1.03, 5.02, 5.78, 12, 'vidrio', VID);
  // Back of the right half
  ventana('fondo', 6.7, 8.5, 4.7, 5.9, 12, { vidrio: VID, marco: HIE, nx: 2 });
  ventana('fondo', 9.4, 11.2, 4.7, 5.9, 12, { vidrio: VID, marco: HIE, nx: 2 });
  ventana('fondo', 6.7, 9.2, 0.1, 2.5, 12, { vidrio: VID, marco: HIE, nx: 3 });
  ventana('fondo', 9.9, 11.2, 1.0, 2.5, 12, { vidrio: VID, marco: HIE, nx: 2 });
  // Rear wing: courtyard side and end wall
  for (const z of [13.0, 15.9]) {
    ventana('der', z, z + 1.7, 4.7, 5.75, 5.9, { vidrio: VID, marco: HIE, nx: 2 });
    ventana('der', z, z + 1.7, 1.0, 2.5, 5.9, { vidrio: VID, marco: HIE, nx: 2 });
  }
  rejilla(0.5, 5.4, 4.6, 5.8, 2, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 18.94, { vidrio: VID, marco: HIE, nx: 2, saliente: 0.06 });
    pano('fondo', a0 + 0.07, a1 - 0.07, b0 + 0.07, b1 - 0.07, 19, 'vidrio', VID);
  }, { margenX: 0.35, margenY: 0.05 });
}
