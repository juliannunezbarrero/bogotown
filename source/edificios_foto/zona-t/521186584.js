export const medidas = { ancho: 22.3, fondo: 28.7, alto: 24.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa96b4e, BR2 = 0x9a5c42, BRL = 0xb98468, CR = 0xd8c9a8, GL = 0x3c464b, GL2 = 0x59666c;
  const ME = 0x24262a, WD = 0x6e3b20, ST = 0xaaa595, RO = 0x8b8781, DK = 0x2b211d;
  const Y0 = 3.7, FH = 2.75, WB = 4.4, WH = 2.05, H = 21.7, PT = 22.4, F = 0.1;

  // Oblique entrance facade: s runs from the street corner to the back, d is outward offset
  const L = Math.sqrt(2.2 * 2.2 + 23.9 * 23.9), ux = -2.2 / L, uz = 23.9 / L;
  const P = (s, d) => [2.2 + ux * s - uz * d, 0.1 + uz * s + ux * d];
  const prisma = (pts, y0, y1, m, c, top) => {
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    }
    const t = pts.map(p => [p[0], y1, p[1]]), u = pts.map(p => [p[0], y0, p[1]]);
    cuad(t[0], t[1], t[2], t[3], m, top === undefined ? c : top);
    cuad(u[0], u[1], u[2], u[3], m, c);
  };
  const obox = (s0, s1, y0, y1, d0, d1, m, c) =>
    prisma([P(s0, d1), P(s1, d1), P(s1, d0), P(s0, d0)], y0, y1, m, c);
  const opano = (s0, s1, y0, y1, d, m, c) => {
    const a = P(s0, d), b = P(s1, d);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  };
  const omarco = (s0, s1, y0, y1, d0, d1, g, m, c) => {
    obox(s0, s1, y0, y0 + g, d0, d1, m, c);
    obox(s0, s1, y1 - g, y1, d0, d1, m, c);
    obox(s0, s0 + g, y0 + g, y1 - g, d0, d1, m, c);
    obox(s1 - g, s1, y0 + g, y1 - g, d0, d1, m, c);
  };
  // wedge between the oblique line at offset d and the plane x = xi
  const cuna = (s0, s1, d, xi, y0, y1, m, c, top) => {
    const a = P(s0, d), b = P(s1, d);
    prisma([a, b, [xi, b[1]], [xi, a[1]]], y0, y1, m, c, top);
  };

  // ---------- upper volumes ----------
  caja(4.2, 18.6, Y0, H, F, 4, 'ladrillo', BR);
  caja(4.2, 22.2, Y0, H, 4, 28.2, 'ladrillo', BR);
  caja(3.1, 4.2, Y0, H, 23.95, 28.2, 'ladrillo', BR);
  const e1 = P(4.3, -0.25);
  prisma([[2.45, F], e1, [4.2, e1[1]], [4.2, F]], Y0, H, 'ladrillo', BR, RO);
  cuna(4.3, 23.7, -1.7, 4.2, Y0, H, 'liso', 0xcfc3aa, RO);
  // soffits
  cuad([4.2, Y0 - 0.01, F], [18.6, Y0 - 0.01, F], [18.6, Y0 - 0.01, 4], [4.2, Y0 - 0.01, 4], 'liso', CR);
  cuad([3.1, Y0 - 0.01, 4], [22.2, Y0 - 0.01, 4], [22.2, Y0 - 0.01, 28.2], [3.1, Y0 - 0.01, 28.2], 'liso', CR);

  // ---------- roof ----------
  techo(4.2, 18.6, F, 4, H + 0.02, 'concreto', RO);
  techo(4.2, 22.2, 4, 28.2, H + 0.02, 'concreto', RO);
  caja(2.45, 18.6, H, PT, F, F + 0.25, 'ladrillo', BR);
  caja(18.35, 18.6, H, PT, F + 0.25, 4.25, 'ladrillo', BR);
  caja(18.6, 22.2, H, PT, 4, 4.25, 'ladrillo', BR);
  caja(21.95, 22.2, H, PT, 4.25, 27.95, 'ladrillo', BR);
  caja(3.1, 22.2, H, PT, 27.95, 28.2, 'ladrillo', BR);
  caja(3.1, 3.35, H, PT, 23.95, 27.95, 'ladrillo', BR);
  obox(0, 4.3, H, PT, -0.5, -0.25, 'ladrillo', BR);
  // chimney beside the balcony bay
  obox(4.3, 5.5, H, 23.8, -1.6, -0.2, 'ladrillo', BR);
  obox(4.25, 5.55, 23.8, 23.92, -1.65, -0.15, 'concreto', BRL);
  for (let i = 0; i < 3; i++) opano(4.45 + i * 0.33, 4.68 + i * 0.33, 23.35, 23.65, -0.18, 'liso', DK);
  // rooftop core
  caja(4.8, 9.6, H, 24.45, 16, 22, 'ladrillo', BR);
  caja(4.7, 9.7, 24.45, 24.6, 15.9, 22.1, 'concreto', BRL);
  for (let i = 0; i < 4; i++) pano('izq', 17.4 + i * 0.8, 17.9 + i * 0.8, 23.6, 23.9, 4.78, 'liso', DK);
  ventana('frente', 6.4, 8, 22.6, 23.8, 16, {vidrio: GL, marco: CR});
  caja(13, 15.5, H, 23.4, 12, 15, 'ladrillo', BR2);

  // ---------- main facade: windows ----------
  const grande = (a0, a1, y, z, n) => {
    ventana('frente', a0, a1, y, y + WH, z, {vidrio: GL2, marco: CR, grosor: 0.17, saliente: 0.08});
    const i0 = a0 + 0.17, i1 = a1 - 0.17, w = i1 - i0;
    for (let i = 1; i < n; i++) {
      const x = i0 + w * i / n;
      caja(x - 0.03, x + 0.03, y + 0.17, y + WH - 0.17, z - 0.05, z, 'metal', ME);
    }
    caja(i0, i1, y + 1.0, y + 1.06, z - 0.08, z, 'metal', ME);
    caja(i0, i1, y + 0.2, y + 0.24, z - 0.07, z, 'metal', ME);
    const nb = Math.round(w / 0.15);
    for (let i = 1; i < nb; i++) {
      const x = i0 + w * i / nb;
      pano('frente', x - 0.018, x + 0.018, y + 0.2, y + 1.0, z - 0.065, 'metal', ME);
    }
  };
  for (let k = 0; k < 6; k++) {
    const y = WB + k * FH;
    grande(2.95, 6.65, y, F, 3);
    grande(11.8, 14.75, y, F, 3);
    grande(15.05, 18.0, y, F, 3);
    [[6.98, 7.98], [8.1, 9.1], [9.85, 10.85]].forEach((w, i) => {
      ventana('frente', w[0], w[1], y + 0.95, y + WH, F, {vidrio: GL2, marco: CR, grosor: 0.13, saliente: 0.08});
      // dark top-hung sash
      const a = w[0] + 0.13, b = w[1] - 0.13, q = y + 1.08, r = y + WH - 0.13;
      caja(a, b, q, q + 0.05, F - 0.05, F, 'metal', ME);
      caja(a, b, r - 0.05, r, F - 0.05, F, 'metal', ME);
    });
    pano('frente', 11.2, 11.38, y + 0.3, y + 0.48, F - 0.015, 'liso', DK);
    grande(19.2, 21.6, y, 4, 2);
  }
  // soldier course at the bottom of the overhang
  pano('frente', 2.46, 18.6, Y0, Y0 + 0.24, F - 0.012, 'ladrillo', BRL);

  // ---------- entrance (left) facade ----------
  // brick spandrels
  for (let k = 0; k <= 6; k++) {
    const y0 = k === 0 ? Y0 : WB + (k - 1) * FH + WH;
    const y1 = k === 6 ? 22.1 : WB + k * FH;
    obox(4.3, 23.7, y0, y1, -1.7, -0.08, 'ladrillo', BR);
  }
  opano(4.3, 23.7, Y0, Y0 + 0.24, -0.065, 'ladrillo', BRL);
  obox(4.3, 5.0, WB, WB + 5 * FH + WH, -1.7, -0.081, 'ladrillo', BR);
  obox(23.1, 23.7, WB, WB + 5 * FH + WH, -1.7, -0.081, 'ladrillo', BR);
  obox(13.85, 14.25, Y0 + 0.3, WB + 5 * FH + WH + 0.15, -1.7, -0.04, 'liso', CR);

  const vidriera = (s0, s1, y0, y1) => {
    opano(s0, s1, y0, y1, -0.22, 'vidrio', GL);
    for (let i = 0; i <= 4; i++) {
      const s = s0 + 0.03 + (s1 - s0 - 0.06) * i / 4;
      obox(s - 0.03, s + 0.03, y0, y1, -0.26, -0.16, 'metal', ME);
    }
    obox(s0, s1, y0 + 0.55, y0 + 0.6, -0.26, -0.17, 'metal', ME);
  };
  const logia = (s0, s1, y0, y1) => {
    opano(s0 + 0.35, s1 - 0.35, y0 + 0.02, y1 - 0.15, -1.67, 'vidrio', GL);
    const m = (s0 + s1) / 2;
    [s0 + 0.35, m, s1 - 0.35].forEach(s => opano(s - 0.04, s + 0.04, y0, y1 - 0.15, -1.65, 'metal', ME));
    obox(s0, s1, y0 + 0.98, y0 + 1.04, -0.24, -0.16, 'metal', ME);
    obox(s0, s1, y0 + 0.1, y0 + 0.14, -0.22, -0.18, 'metal', ME);
    const n = Math.round((s1 - s0) / 0.15);
    for (let i = 1; i < n; i++) {
      const s = s0 + (s1 - s0) * i / n;
      opano(s - 0.018, s + 0.018, y0 + 0.1, y0 + 1.0, -0.2, 'metal', ME);
    }
  };
  for (let k = 0; k < 6; k++) {
    const y = WB + k * FH, a = y + 0.12, b = y + WH - 0.12;
    omarco(5.0, 13.88, y, y + WH, -0.4, -0.02, 0.12, 'liso', CR);
    omarco(14.22, 23.1, y, y + WH, -0.4, -0.02, 0.12, 'liso', CR);
    vidriera(5.12, 10.15, a, b);
    vidriera(17.95, 22.98, a, b);
    // glazed returns of the enclosed rooms
    obox(10.08, 10.16, y, y + WH, -1.7, -0.2, 'liso', 0x4a4a48);
    obox(17.94, 18.02, y, y + WH, -1.7, -0.2, 'liso', 0x4a4a48);
    logia(10.16, 13.85, y, y + WH);
    logia(14.25, 17.94, y, y + WH);
    // small square window next to the corner
    omarco(1.95, 3.6, y + 0.5, y + 2.05, -0.3, -0.16, 0.19, 'liso', CR);
    opano(2.14, 3.41, y + 0.69, y + 1.86, -0.225, 'vidrio', GL);
    obox(2.52, 2.57, y + 0.69, y + 1.86, -0.25, -0.19, 'metal', ME);
    // set-back rear wing
    ventana('izq', 24.6, 25.3, y + 0.6, y + 1.9, 3.1, {vidrio: GL, marco: CR, grosor: 0.12});
    ventana('izq', 26.2, 27.4, y + 0.6, y + 1.9, 3.1, {vidrio: GL, marco: CR, grosor: 0.12});
  }

  // ---------- ground floor volumes ----------
  caja(6, 8.9, 0, Y0, 0.8, 28.2, 'ladrillo', BR);
  caja(8.9, 18.2, 0, Y0, 1.8, 28.2, 'ladrillo', BR);
  caja(18.2, 22.2, 0, Y0, 4.3, 28.2, 'ladrillo', BR);
  caja(3.1, 6, 0, Y0, 24.05, 28.2, 'ladrillo', BR);
  cuna(0.6, 9.8, -1, 6, 0, Y0, 'ladrillo', BR);
  cuna(9.8, 16.1, -3.4, 6, 0, Y0, 'liso', CR);
  cuna(16.1, 20.6, -1, 6, 0, Y0, 'ladrillo', BR);
  cuna(20.6, 23.1, -3.7, 6, 0, Y0, 'ladrillo', 0x4b3026);
  prisma([P(23.1, -0.3), P(23.7, -0.3), [6, 24.08], [6, 23.4]], 0, Y0, 'ladrillo', BR);

  // main street ground floor
  ventana('frente', 4.3, 6.3, 0.75, 3.35, 0.8, {vidrio: GL, marco: CR, grosor: 0.16, saliente: 0.08});
  ventana('frente', 6.4, 8.4, 0.75, 3.35, 0.8, {vidrio: GL, marco: CR, grosor: 0.16, saliente: 0.08});
  caja(4.0, 8.7, 0, 0.6, 0.3, 0.8, 'ladrillo', BR2);
  caja(8.75, 9.15, 0, Y0, 0.3, 1.8, 'ladrillo', BR);
  caja(17.8, 18.2, 0, Y0, 0.3, 1.8, 'ladrillo', BR);
  ventana('frente', 10.6, 12.6, 1.4, 3.1, 1.8, {vidrio: GL, marco: CR, grosor: 0.14, nx: 2});
  ventana('frente', 14.2, 16.2, 1.4, 3.1, 1.8, {vidrio: GL, marco: CR, grosor: 0.14, nx: 2});
  ventana('frente', 19.3, 21.4, 1.2, 3.1, 4.3, {vidrio: GL, marco: CR, grosor: 0.14, nx: 2});

  // entrance: stairs, cream jambs, timber door and windows
  for (let i = 0; i < 8; i++)
    obox(9.82, 16.08, 0.16 * i, 0.16 * (i + 1), -3.4, -0.05 - 0.3 * i, 'concreto', i % 2 ? ST : 0xb4af9f);
  const E = 1.28;
  obox(9.75, 10.15, 0, Y0, -3.4, -0.95, 'liso', CR);
  obox(15.75, 16.15, 0, Y0, -3.4, -0.95, 'liso', CR);
  const madera = (s0, s1, y0, y1) => {
    omarco(s0, s1, y0, y1, -3.4, -3.3, 0.12, 'liso', WD);
    opano(s0 + 0.12, s1 - 0.12, y0 + 0.12, y1 - 0.12, -3.36, 'vidrio', GL);
  };
  madera(10.35, 11.95, E + 0.25, E + 2.15);
  madera(13.9, 15.5, E + 0.25, E + 2.15);
  omarco(12.3, 13.5, E, E + 2.2, -3.4, -3.28, 0.12, 'liso', WD);
  opano(12.42, 13.38, E, E + 2.08, -3.35, 'liso', 0x55290f);
  opano(12.62, 13.18, E + 0.7, E + 1.9, -3.33, 'vidrio', GL);
  obox(13.24, 13.29, E + 0.85, E + 1.25, -3.36, -3.27, 'metal', 0xb09a5c);
  // stair handrails
  [10.3, 15.6].forEach(s => {
    const a = P(s, -0.2), b = P(s, -2.3);
    cuad([a[0], 1.02, a[1]], [b[0], 2.2, b[1]], [b[0], 2.27, b[1]], [a[0], 1.09, a[1]], 'metal', ME);
    obox(s - 0.025, s + 0.025, 0.1, 1.09, -0.23, -0.18, 'metal', ME);
    obox(s - 0.025, s + 0.025, 0.6, 1.66, -1.25, -1.2, 'metal', ME);
    obox(s - 0.025, s + 0.025, 1.2, 2.27, -2.33, -2.28, 'metal', ME);
  });

  // brick planters attached to the wall
  obox(0.9, 9.0, 0, 1.4, -1.02, -0.2, 'ladrillo', 0xc2a48e);
  obox(0.85, 9.05, 1.4, 1.6, -1.02, -0.14, 'liso', CR);
  obox(16.2, 20.5, 0, 0.95, -1.02, -0.1, 'ladrillo', BR2);

  // building name
  const xs = P(18.7, -1)[0] - 0.03;
  caja(xs, xs + 0.3, 2.35, 3.25, 16.95, 18.75, 'ladrillo', BR);
  aviso('izq', 17.0, 18.7, 2.8, 3.2, xs - 0.02, 'El Nogal', {fondo: BR, tinta: 0x1d1a18});
  aviso('izq', 17.35, 18.35, 2.42, 2.76, xs - 0.02, '82-16', {fondo: BR, tinta: 0x1d1a18});
  opano(19.3, 19.6, 2.95, 3.25, -0.98, 'liso', DK);

  // garage gate in the set-back wing
  pano('izq', 24.4, 27.8, 0, 2.5, 3.08, 'liso', DK);
  for (let i = 0; i < 17; i++)
    caja(3.03, 3.12, 0.05, 2.45, 24.45 + i * 0.2, 24.57 + i * 0.2, 'liso', WD);
  caja(3.02, 3.12, 2.45, 2.6, 24.35, 27.85, 'metal', ME);

  // ---------- inferred back and right side ----------
  for (let k = 0; k < 6; k++) {
    const y = WB + k * FH;
    [[4.2, 6.8], [8, 9.2], [10.6, 13.4], [14.8, 16], [17.6, 20.4]].forEach(w => {
      const big = w[1] - w[0] > 2;
      ventana('fondo', w[0], w[1], y + (big ? 0.2 : 0.95), y + WH, 28.2,
        {vidrio: GL2, marco: CR, grosor: 0.13, nx: big ? 2 : 1});
    });
    [[9, 10.1], [16, 17.1], [22.5, 23.6]].forEach(w =>
      ventana('der', w[0], w[1], y + 0.95, y + WH, 22.2, {vidrio: GL2, marco: CR, grosor: 0.13}));
  }
  ventana('fondo', 5, 7, 1.2, 2.9, 28.2, {vidrio: GL, marco: CR, nx: 2});
  ventana('fondo', 15, 17, 1.2, 2.9, 28.2, {vidrio: GL, marco: CR, nx: 2});
  pano('fondo', 10.5, 11.6, 0, 2.3, 28.23, 'metal', 0x4a4038);
}
