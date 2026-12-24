export const medidas = { ancho: 25, fondo: 12.4, alto: 21.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The painted facade with the glass strip looks to the left side (x = 4.8),
  // behind a fenced and roofed front yard (x = 0..4.8). Long sides are party walls.
  const AZUL = 0x2c3263, AZUL2 = 0x232850, MURO = 0x8f8c86, GRIS = 0x8b9297, BLANCO = 0xd5d8da;
  const H = 20, XF = 4.8, XB = 24.9, YR = H - 0.55;
  const zf = x => 2.3 - (x - 0.1) * 2.3 / 24.9 + 0.06;
  const zb = x => 11.4 + x * 0.04 - 0.03;
  const PISO = 2.6, S0 = 4.0, HV = 1.38;

  // ---------- Tower massing ----------
  caja(XF + 0.1, XB - 0.1, 0, YR - 0.05, 3.35, 11.45, 'concreto', MURO);
  const bloque = (xa, xb, za, zc, colA) => {
    const ba = zb(xa), bb = zb(xb);
    cuad([xa, 0, za], [xb, 0, zc], [xb, H, zc], [xa, H, za], 'concreto', MURO);
    cuad([xa, 0, ba], [xb, 0, bb], [xb, H, bb], [xa, H, ba], 'concreto', MURO);
    cuad([xa, YR, za], [xb, YR, zc], [xb, YR, bb], [xa, YR, ba], 'concreto', 0x77756f);
  };
  bloque(XF, 13, zf(XF), zf(13));
  bloque(13, 17, 3.2, 3.2);
  bloque(17, XB, zf(17), zf(XB));
  // light well cheeks
  cuad([13, 0, zf(13)], [13, 0, 3.2], [13, H, 3.2], [13, H, zf(13)], 'concreto', 0x9b9892);
  cuad([17, 0, zf(17)], [17, 0, 3.2], [17, H, 3.2], [17, H, zf(17)], 'concreto', 0x9b9892);
  // street facade and rear wall
  const Z0 = zf(XF), Z1 = zb(XF);
  pano('izq', Z0, Z1, 0, H, XF, 'liso', AZUL);
  pano('der', zf(XB), zb(XB), 0, H, XB, 'concreto', MURO);
  // parapet caps
  caja(XF, XF + 0.2, YR - 0.1, H + 0.05, Z0 + 0.02, Z1, 'liso', AZUL2);
  caja(XB - 0.2, XB, YR - 0.1, H + 0.05, zf(XB) + 0.02, zb(XB) - 0.02, 'concreto', 0x86837d);

  // ---------- Street facade ----------
  const rA = Z0 + 1.0, rB = Z0 + 3.2;     // right window column
  const gA = Z0 + 4.0, gB = Z0 + 6.3;     // glass strip
  const lA = Z0 + 7.0, lB = Z0 + 9.05;    // left window column

  // panel joints
  for (let i = 0; i < 7; i++) {
    const y = S0 - 0.35 + i * PISO;
    pano('izq', Z0, gA, y, y + 0.035, XF - 0.012, 'liso', AZUL2);
    pano('izq', gB, Z1, y, y + 0.035, XF - 0.012, 'liso', AZUL2);
  }

  // continuous glass strip
  const gy0 = 3.35, gy1 = H - 0.75;
  caja(XF - 0.07, XF, gy0, gy1, gA, gB, 'vidrio', 0x8fa9c4);
  caja(XF - 0.12, XF, gy0, gy1, gA - 0.06, gA, 'metal', 0xb9c0c6);
  caja(XF - 0.12, XF, gy0, gy1, gB, gB + 0.06, 'metal', 0xb9c0c6);
  caja(XF - 0.12, XF, gy1, gy1 + 0.06, gA - 0.06, gB + 0.06, 'metal', 0xb9c0c6);
  pano('izq', (gA + gB) / 2 - 0.012, (gA + gB) / 2 + 0.012, gy0, gy1, XF - 0.078, 'metal', 0x7c93aa);
  for (let i = 1; i < 12; i++) {
    const y = gy0 + i * (gy1 - gy0) / 12;
    pano('izq', gA, gB, y - 0.01, y + 0.01, XF - 0.078, 'metal', 0x7c93aa);
  }
  // open vent pane in the strip
  {
    const a = (gA + gB) / 2 - 0.2, b = a + 0.45, y0 = S0 + 1.65 * PISO, y1 = y0 + 1.2;
    cuad([XF - 0.4, y0, a], [XF - 0.4, y0, b], [XF - 0.07, y1, b], [XF - 0.07, y1, a], 'vidrio', 0x6f8296);
    cuad([XF - 0.4, y0, a], [XF - 0.07, y0, a], [XF - 0.07, y1, a], [XF - 0.07, y1, a], 'metal', 0x3c434c);
    cuad([XF - 0.4, y0, b], [XF - 0.07, y0, b], [XF - 0.07, y1, b], [XF - 0.07, y1, b], 'metal', 0x3c434c);
  }

  const vidDer = [0xb4bcc0, 0xc6ccce, 0xb9bcb8, 0xaeb4b6, 0xc2c8ca, 0x99a5ae];
  const vidIzq = [0x8f9ba3, 0x4d5868, 0x566070, 0xa9adab, 0x5c6675, 0x4b5566];
  for (let i = 0; i < 6; i++) {
    const y = S0 + i * PISO, y1 = y + HV;
    // right column: large pane plus narrow white casement on the right
    ventana('izq', rA + 0.48, rB, y, y1, XF, {vidrio: vidDer[i], marco: 0x9ca2a8, grosor: 0.05});
    ventana('izq', rA, rA + 0.48, y, y1, XF, {vidrio: 0x8c98a4, marco: BLANCO, grosor: 0.07, saliente: 0.09, ny: 3});
    // left column
    ventana('izq', lA, lB, y, y1, XF, {vidrio: vidIzq[i], marco: 0x5d6472, grosor: 0.05, nx: 2});
    // sills
    caja(XF - 0.1, XF, y - 0.06, y, rA - 0.03, rB + 0.03, 'liso', AZUL2);
    caja(XF - 0.1, XF, y - 0.06, y, lA - 0.03, lB + 0.03, 'liso', AZUL2);
    // small gas vents under the right windows
    if (i > 0) caja(XF - 0.05, XF, y - 0.36, y - 0.12, rA + 0.02, rA + 0.34, 'metal', 0x9b9fa6);
    // projecting metal brackets
    caja(XF - 0.65, XF, y1 + 0.12, y1 + 0.18, Z1 - 0.32, Z1 - 0.26, 'metal', 0x454a5c);
    caja(XF - 0.65, XF, y1 + 0.12, y1 + 0.18, Z0 + 0.5, Z0 + 0.56, 'metal', 0x454a5c);
  }

  // building name
  aviso('izq', rA + 0.7, rB - 0.4, 3.77, 3.92, XF - 0.03, 'EDIFICIO', {fondo: AZUL, tinta: 0xe8e8ea});
  aviso('izq', rA + 0.1, rB + 0.2, 3.52, 3.77, XF - 0.03, 'PORTAL 26', {fondo: AZUL, tinta: 0xf2f2f2});
  aviso('izq', rA, rB + 0.3, 3.36, 3.51, XF - 0.03, 'CALLE 25B Nº 37-59', {fondo: AZUL, tinta: 0xe8e8ea});

  // ground floor behind the fence
  ventana('izq', gA + 0.2, gB - 0.2, 0.02, 2.5, XF, {vidrio: 0x46525e, marco: GRIS, nx: 2});
  ventana('izq', lA, lB, 0.9, 2.4, XF, {vidrio: 0x46525e, marco: GRIS, nx: 3});
  caja(XF - 0.06, XF, 0, 2.5, rA - 0.3, rB + 0.3, 'metal', 0x4a5058);
  for (let i = 1; i < 8; i++) {
    pano('izq', rA - 0.3, rB + 0.3, i * 0.31, i * 0.31 + 0.03, XF - 0.07, 'metal', 0x33383f);
  }

  // ---------- Fenced front yard ----------
  const FX = 0.2, FA = 2.42, FB = 11.3;
  cuad([FX, 0.03, FA], [XF, 0.03, Z0], [XF, 0.03, Z1], [FX, 0.03, FB], 'concreto', 0x8a857d);
  // front fence with gates
  caja(FX, FX + 0.08, 0, 0.14, FA, FB, 'concreto', 0x6f7076);
  for (const y of [0.2, 1.2, 2.3, 2.7]) caja(FX, FX + 0.06, y, y + 0.07, FA, FB, 'metal', GRIS);
  const NB = 44;
  for (let i = 1; i < NB; i++) {
    const z = FA + i * (FB - FA) / NB;
    caja(FX + 0.01, FX + 0.05, 0.1, 2.75, z - 0.022, z + 0.022, 'metal', 0x9aa1a5);
  }
  for (const z of [FA, 4.6, 6.7, 7.8, 9.5, FB - 0.12]) {
    caja(FX - 0.03, FX + 0.1, 0, 2.86, z, z + 0.12, 'metal', 0x7d858b);
  }
  // solid lower gate panels
  for (const z of [4.8, 7.95]) caja(FX - 0.01, FX + 0.05, 0.2, 0.75, z, z + 0.75, 'metal', GRIS);

  // side returns: blue dwarf wall with bars above
  const lado = (f, s) => {
    const a = f(FX), b = f(XF);
    cuad([FX, 0, a], [XF, 0, b], [XF, 1.45, b], [FX, 1.45, a], 'liso', AZUL);
    cuad([FX, 0, a + s * 0.15], [XF, 0, b + s * 0.15], [XF, 1.45, b + s * 0.15], [FX, 1.45, a + s * 0.15], 'liso', AZUL);
    cuad([FX, 1.45, a], [XF, 1.45, b], [XF, 1.45, b + s * 0.15], [FX, 1.45, a + s * 0.15], 'liso', AZUL2);
    cuad([FX, 0, a], [FX, 0, a + s * 0.15], [FX, 1.45, a + s * 0.15], [FX, 1.45, a], 'liso', AZUL);
    const m = s * 0.04;
    for (const y of [1.45, 2.68]) {
      cuad([FX, y, a + m], [XF, y, b + m], [XF, y + 0.11, b + m], [FX, y + 0.11, a + m], 'metal', GRIS);
    }
    for (let i = 0; i <= 20; i++) {
      const x = FX + 0.03 + i * (XF - FX - 0.1) / 20, z = f(x) + s * 0.075;
      const top = 2.85 + 0.4 * (x - 0.13) / (XF - 0.13);
      caja(x - 0.025, x + 0.025, 1.43, top, z - 0.03, z + 0.03, 'metal', GRIS);
    }
  };
  lado(zf, 1);
  lado(zb, -1);

  // corrugated canopy, alternating blue and translucent sheets
  const CX = 0.13, y0 = 2.88, y1 = 3.3, NC = 22;
  const ca = zf(CX), cb = zb(CX);
  for (let i = 0; i < NC; i++) {
    const t = i / NC, u = (i + 1) / NC;
    const p = ca + (cb - ca) * t, q = ca + (cb - ca) * u;
    const r = Z0 + (Z1 - Z0) * t, s = Z0 + (Z1 - Z0) * u;
    cuad([CX, y0, p], [CX, y0, q], [XF, y1, s], [XF, y1, r], 'metal', i % 3 === 2 ? 0x8ea6c6 : 0x2355b4);
  }
  caja(CX, CX + 0.05, y0 - 0.13, y0 + 0.02, ca + 0.01, cb - 0.01, 'metal', 0x2150ac);
  cuad([CX, y0 - 0.14, ca], [XF, y1 - 0.14, Z0], [XF, y1 + 0.03, Z0], [CX, y0 + 0.03, ca], 'metal', 0x1f57c4);
  cuad([CX, y0 - 0.14, cb], [XF, y1 - 0.14, Z1], [XF, y1 + 0.03, Z1], [CX, y0 + 0.03, cb], 'metal', 0x1f57c4);

  // ---------- Long side (oblique) and light well windows, inferred ----------
  const oblicua = (xa, xb, ya, yb) => {
    const pl = (a, b, c, d, o, mat, col) => cuad([a, c, zf(a) - o], [b, c, zf(b) - o], [b, d, zf(b) - o], [a, d, zf(a) - o], mat, col);
    pl(xa - 0.07, xb + 0.07, ya - 0.07, yb + 0.07, 0.02, 'metal', 0x747a80);
    pl(xa, xb, ya, yb, 0.035, 'vidrio', 0x7d8c99);
    const m = (xa + xb) / 2;
    pl(m - 0.025, m + 0.025, ya, yb, 0.045, 'metal', 0x747a80);
  };
  for (let i = 0; i < 6; i++) {
    const y = S0 + i * PISO;
    for (const x of [7.2, 10.2, 18.6, 21.8]) oblicua(x, x + 1.6, y, y + HV);
    for (const x of [13.35, 15.25]) {
      ventana('frente', x, x + 1.4, y, y + HV, 3.2, {vidrio: 0x7d8c99, marco: 0x747a80, nx: 2});
    }
    // rear windows
    for (const z of [1.5, 5.3, 9.1]) {
      ventana('der', z, z + 1.8, y, y + HV, XB, {vidrio: 0x7d8c99, marco: 0x747a80, nx: 2, saliente: 0.05});
    }
  }

  // ---------- Roof ----------
  caja(12.5, 16.5, YR - 0.1, 21.8, 5.2, 8.6, 'concreto', 0x95928b);
  caja(12.4, 16.6, 21.75, 21.9, 5.1, 8.7, 'concreto', 0x75736d);
  pano('izq', 6.2, 7.1, YR, YR + 2, 12.48, 'metal', 0x565c63);
  caja(18.5, 20.3, YR - 0.1, YR + 1.3, 5.6, 7.4, 'liso', 0x3d4248);
}
