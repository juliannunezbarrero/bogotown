export const medidas = { ancho: 51.4, fondo: 25.8, alto: 39.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb98562, LAD2 = 0xa87353, PIE = 0xc6c1b0, CON = 0x8f9085, GRIS = 0x74736b;
  const MAD = 0x4b2a22, VID = 0x64747f, VCL = 0xa9b8bd, VOS = 0x2f3a3f, MAR = 0x8b8a82, OSC = 0x35332f, ACE = 0xa3a5a4;
  const G = 3.3, H = 2.75, TOP = G + 12 * H;
  const fy = k => G + (k - 2) * H;

  // prism with an oblique front from (x0,z0) to (x1,z1), flat back at zb
  function banda(x0, z0, x1, z1, y0, y1, zb, mat, col) {
    cuad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], mat, col);
    cuad([x0, y1, z0], [x1, y1, z1], [x1, y1, zb], [x0, y1, zb], mat, col);
    cuad([x0, y0, z0], [x1, y0, z1], [x1, y0, zb], [x0, y0, zb], mat, col);
    cuad([x0, y0, zb], [x0, y0, z0], [x0, y1, z0], [x0, y1, zb], mat, col);
    cuad([x1, y0, z1], [x1, y0, zb], [x1, y1, zb], [x1, y1, z1], mat, col);
  }
  function sofito(x0, x1, z0, z1, y, col) {
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);
  }
  // cheap window for hardly visible sides
  function simple(cara, a0, a1, y0, y1, p) {
    const s = (cara === 'fondo' || cara === 'der') ? 1 : -1;
    pano(cara, a0 - 0.07, a1 + 0.07, y0 - 0.07, y1 + 0.07, p + s * 0.02, 'metal', MAR);
    pano(cara, a0, a1, y0, y1, p + s * 0.04, 'vidrio', VID);
  }
  // railing with horizontal cables
  function reja(a0, a1, y, p, alto) {
    baranda('frente', a0, a1, y, p, { alto: alto, color: ACE, cada: 1.5 });
    for (let i = 1; i < 5; i++) {
      const h = y + alto * i / 5;
      pano('frente', a0, a1, h, h + 0.025, p, 'metal', ACE);
    }
  }

  // ---------- LOW ANNEX WITH TERRACE ----------
  caja(0.2, 9.0, 0, 5.0, 4.1, 24.9, 'ladrillo', LAD);
  techo(0.2, 9.0, 4.1, 24.9, 5.02, 'concreto', 0x8a8780);
  pano('frente', 0.2, 9, 4.8, 5.0, 4.08, 'ladrillo', LAD2);
  pano('frente', 0.2, 9, 0, 0.2, 4.08, 'concreto', 0x77736b);
  ventana('frente', 3.9, 6.6, 0.5, 3.1, 4.1, { vidrio: VOS, marco: MAR, nx: 2, ny: 4 });
  ventana('frente', 0.9, 2.9, 0.5, 3.1, 4.1, { vidrio: VOS, marco: MAR, nx: 2, ny: 4 });
  pano('frente', 7.5, 8.15, 3.4, 3.6, 4.07, 'metal', 0xb5afa3);
  reja(0.3, 8.9, 5.0, 4.2, 1.15);
  baranda('izq', 4.2, 24.8, 5.0, 0.3, { alto: 1.15, color: ACE, cada: 2.5 });
  baranda('fondo', 0.3, 8.9, 5.0, 24.8, { alto: 1.15, color: ACE, cada: 2.2 });
  // pergola
  [[2.9, 4.5], [8.7, 4.5], [2.9, 9.4], [8.7, 9.4]].forEach(q =>
    caja(q[0], q[0] + 0.13, 5.0, 7.0, q[1], q[1] + 0.13, 'metal', OSC));
  caja(2.8, 8.95, 6.95, 7.12, 4.4, 4.55, 'metal', OSC);
  caja(2.8, 8.95, 6.95, 7.12, 9.4, 9.55, 'metal', OSC);
  caja(2.8, 2.95, 6.95, 7.12, 4.4, 9.55, 'metal', OSC);
  caja(8.8, 8.95, 6.95, 7.12, 4.4, 9.55, 'metal', OSC);
  for (let i = 0; i < 12; i++) {
    const z = 4.7 + i * 0.4;
    caja(2.8, 8.95, 7.02, 7.14, z, z + 0.17, 'metal', 0x46423a);
  }

  // ---------- GROUND FLOOR ----------
  caja(9.0, 40.0, 0, G, 3.7, 19.0, 'ladrillo', LAD2);
  caja(9.0, 32.2, 0, 5.0, 19.0, 25.0, 'ladrillo', LAD);
  techo(9.0, 32.2, 19.0, 25.0, 5.02, 'concreto', 0x8a8780);
  caja(32.2, 40.0, 0, G, 19.0, 25.5, 'ladrillo', LAD);
  caja(40.0, 44.1, 0, G, 5.2, 25.5, 'ladrillo', LAD2);
  caja(44.1, 50.9, 0, G, 10.0, 25.5, 'ladrillo', LAD);
  sofito(9.0, 21.8, 3.0, 3.75, G - 0.01, 0xb5b2a8);
  sofito(21.8, 32.2, 2.1, 3.75, G - 0.01, 0xb5b2a8);
  sofito(32.2, 50.9, 5.4, 10.1, G - 0.01, 0xc6c3b9);

  ventana('frente', 9.6, 14.4, 0.5, 3.2, 3.7, { vidrio: VOS, marco: MAR, nx: 2, ny: 4 });
  ventana('frente', 15.6, 20.5, 0.5, 3.2, 3.7, { vidrio: VOS, marco: MAR, nx: 3, ny: 3 });
  ventana('frente', 21.7, 26.8, 0.5, 3.2, 3.7, { vidrio: VOS, marco: MAR, nx: 3, ny: 3 });
  ventana('frente', 28.0, 31.2, 0.45, 3.1, 3.7, { vidrio: 0x46545a, marco: OSC, nx: 4 });
  ventana('frente', 32.3, 36.2, 0.5, 3.2, 3.7, { vidrio: VOS, marco: MAR, nx: 2, ny: 3 });
  ventana('frente', 37.2, 39.95, 0.5, 3.2, 3.7, { vidrio: VOS, marco: MAR, nx: 2, ny: 3 });
  // timber slatted columns
  [[9.0, 9.55, 3.02], [14.4, 15.6, 3.02], [20.5, 21.7, 3.02], [26.8, 27.8, 2.5], [31.3, 32.2, 2.5], [36.25, 37.15, 2.3]].forEach(c => {
    caja(c[0], c[1], 0, G, c[2], 3.75, 'liso', MAD);
    for (let i = 0; i < 14; i++) {
      const y = 0.25 + i * 0.215;
      pano('frente', c[0], c[1], y, y + 0.11, c[2] - 0.02, 'liso', 0x6d3c2e);
    }
  });
  // brick ledges with slate
  [[9.55, 26.8, 2.75], [32.2, 40.0, 2.2]].forEach(c => {
    caja(c[0], c[1], 0, 0.4, c[2], 3.7, 'ladrillo', LAD);
    techo(c[0], c[1], c[2] + 0.15, 3.68, 0.42, 'concreto', 0x4c4d4c);
  });
  // entrance steps
  for (let i = 0; i < 3; i++) caja(27.8, 31.3, 0, 0.14 * (i + 1), 2.3 + i * 0.4, 3.7, 'ladrillo', 0xb08a72);

  // open right corner: pool, stone piers, planters
  caja(40.2, 42.7, 0, 0.35, 1.5, 5.2, 'liso', 0x25272a);
  caja(40.2, 42.7, 0, 0.75, 3.0, 5.2, 'liso', 0x1d1f22);
  caja(42.7, 44.1, 0, G, 1.4, 5.3, 'concreto', PIE);
  caja(44.1, 47.0, 0, 0.45, 2.0, 3.6, 'ladrillo', LAD);
  caja(44.1, 48.6, 0, 1.2, 6.5, 10.0, 'ladrillo', LAD);
  caja(49.2, 50.9, 0, G, 2.0, 6.4, 'concreto', PIE);

  // ---------- LEFT TOWER ----------
  caja(9.0, 18.9, G, TOP, 3.0, 19.0, 'ladrillo', LAD);
  pano('frente', 9, 18.9, G, G + 0.22, 2.98, 'ladrillo', LAD2);
  caja(18.9, 21.8, G, TOP, 4.3, 19.0, 'ladrillo', LAD2);
  caja(21.8, 27.6, G, TOP, 2.1, 19.0, 'concreto', GRIS);
  caja(27.6, 32.2, G, TOP, 2.2, 19.0, 'ladrillo', LAD);

  // column 1: balconies, small window, large window (floors 2-8)
  for (let k = 2; k <= 8; k++) {
    const y = fy(k);
    ventana('frente', 10.25, 12.35, y + 0.3, y + 2.4, 3.0, { vidrio: k % 3 === 0 ? VCL : VID, marco: MAR, nx: 2 });
    caja(9.8, 13.8, y - 0.15, y + 0.45, 1.8, 3.0, 'concreto', CON);
    sofito(9.8, 13.8, 1.8, 3.0, y - 0.16, 0x6b6b64);
    reja(9.85, 13.75, y + 0.45, 1.87, 0.85);
    baranda('izq', 1.87, 2.98, y + 0.45, 9.87, { alto: 0.85, color: ACE, cada: 1.2 });
    baranda('der', 1.87, 2.98, y + 0.45, 13.73, { alto: 0.85, color: ACE, cada: 1.2 });
    ventana('frente', 14.0, 15.1, y + 1.85, y + 2.4, 3.0, { vidrio: VID, marco: MAR });
    ventana('frente', 16.5, 18.6, y + 0.95, y + 2.4, 3.0, { vidrio: VCL, marco: MAR });
    pano('frente', 18.2, 18.25, y + 0.95, y + 2.4, 2.93, 'metal', MAR);
  }
  // planters of floor 2
  caja(10.3, 11.5, G + 0.45, G + 0.85, 2.0, 2.4, 'liso', 0x2b2b2d);
  caja(11.8, 13.0, G + 0.45, G + 0.85, 2.0, 2.4, 'liso', 0x2b2b2d);
  // projecting stone block (floors 9-13)
  const yb = fy(9) - 0.1;
  caja(8.6, 18.9, yb, TOP + 0.8, 2.2, 7.0, 'concreto', PIE);
  sofito(8.6, 18.9, 2.2, 7.0, yb - 0.01, 0x55524b);
  pano('frente', 8.6, 18.9, yb, yb + 0.18, 2.18, 'liso', 0x6a665d);
  for (let k = 9; k <= 13; k++) {
    const y = fy(k);
    ventana('frente', 10.2, 12.2, y + 0.95, y + 2.35, 2.2, { vidrio: VID, marco: MAR });
    ventana('frente', 13.4, 14.4, y + 1.85, y + 2.35, 2.2, { vidrio: VID, marco: MAR });
    ventana('frente', 15.9, 18.0, y + 0.95, y + 2.35, 2.2, { vidrio: VID, marco: MAR });
    pano('frente', 8.6, 18.9, y + 0.35, y + 0.39, 2.18, 'liso', 0x9b9687);
    pano('izq', 2.2, 7.0, y + 0.35, y + 0.39, 8.58, 'liso', 0x9b9687);
  }
  // left side windows
  for (let k = 3; k <= 13; k++) {
    const y = fy(k);
    [4.6, 8.2, 11.6, 15.4].forEach((z, i) => {
      if (k >= 9 && i === 0) return;
      simple('izq', z, z + (i % 2 ? 1.7 : 1.1), y + 0.95, y + 2.35, 9.0);
    });
  }

  // column 2: recessed balconies
  for (let k = 2; k <= 13; k++) {
    const y = fy(k);
    ventana('frente', 19.2, 21.5, y + 0.1, y + 2.4, 4.3, { vidrio: VOS, marco: MAR, nx: 2 });
    caja(18.75, 21.8, y - 0.15, y + 0.45, 1.9, 4.3, 'concreto', GRIS);
    sofito(18.75, 21.8, 1.9, 4.3, y - 0.16, 0x4f4e49);
    reja(18.8, 21.75, y + 0.45, 1.97, 0.8);
  }
  caja(19.0, 20.0, G + 0.45, G + 0.8, 2.1, 2.5, 'liso', 0x2b2b2d);
  caja(20.3, 21.4, G + 0.45, G + 0.8, 2.1, 2.5, 'liso', 0x2b2b2d);
  caja(18.9, 21.8, TOP, TOP + 0.8, 2.3, 4.6, 'concreto', GRIS);
  sofito(18.9, 21.8, 2.3, 4.6, TOP - 0.01, 0x4f4e49);

  // glazed column in its grey frame, bands every two storeys
  caja(21.8, 22.4, G - 0.15, TOP + 1.0, 1.65, 2.15, 'concreto', GRIS);
  caja(26.85, 27.6, G - 0.15, TOP + 1.0, 1.65, 2.25, 'concreto', GRIS);
  caja(22.4, 26.85, G - 0.15, G + 0.4, 1.7, 2.1, 'concreto', GRIS);
  sofito(21.8, 27.6, 1.65, 2.15, G - 0.16, 0x4f4e49);
  for (let k = 2; k <= 13; k++) {
    const y = fy(k), lo = k % 2 === 0 ? 0.4 : 0.02, hi = k % 2 === 0 ? 2.73 : 2.45;
    ventana('frente', 22.42, 26.83, y + lo + 0.7, y + hi, 2.1, { vidrio: k === 2 ? VCL : 0x8da0aa, marco: MAR, nx: 2 });
    ventana('frente', 22.42, 26.83, y + lo, y + lo + 0.68, 2.1, { vidrio: 0xb7c4c6, marco: MAR, nx: 2 });
    if (k % 2 === 1) caja(22.4, 26.85, y + 2.45, y + H + (k === 13 ? 0.8 : 0.4), 1.8, 2.1, 'concreto', GRIS);
  }

  // brick strip with two window columns of alternating size
  for (let k = 2; k <= 13; k++) {
    const y = fy(k), b = k % 2 === 1 ? 0.9 : 1.4;
    ventana('frente', 28.15, 29.6, y + b, y + 2.4, 2.2, { vidrio: VID, marco: MAR, nx: k % 2 ? 1 : 2 });
    ventana('frente', 30.55, 32.0, y + b, y + 2.4, 2.2, { vidrio: VID, marco: MAR, nx: k % 2 ? 1 : 2 });
    if (k % 2 === 0) {
      pano('frente', 28.5, 29.2, y + 0.55, y + 0.69, 2.17, 'metal', 0x6f6257);
      pano('frente', 30.9, 31.6, y + 0.55, y + 0.69, 2.17, 'metal', 0x6f6257);
    }
  }

  // ---------- RIGHT TOWER ----------
  caja(32.2, 44.1, G, TOP, 2.9, 25.5, 'ladrillo', LAD);
  caja(44.1, 49.9, G, TOP, 1.6, 5.5, 'ladrillo', LAD);
  caja(44.1, 50.9, G, TOP, 5.5, 25.5, 'ladrillo', LAD);

  const zA = x => 1.7 - 0.25 * (x - 32.2);
  const zB = x => 0.5 - (x - 37) * 0.4 / 7.1;
  // concrete band under floor 2
  banda(32.2, 1.7, 37.0, 0.5, G - 0.3, G + 0.45, 5.5, 'concreto', CON);
  banda(37.0, 0.5, 44.1, 0.1, G - 0.3, G + 0.45, 5.5, 'concreto', CON);
  banda(44.1, 0.1, 51.35, 0.0, G - 0.3, G + 0.45, 5.5, 'concreto', CON);

  function oblicuo(x0, x1, y0, y1, d, mat, col) {
    cuad([x0, y0, zA(x0) - d], [x1, y0, zA(x1) - d], [x1, y1, zA(x1) - d], [x0, y1, zA(x0) - d], mat, col);
  }
  function rejaObl(x0, x1, zf, y) {
    for (let i = 1; i <= 5; i++) {
      const h = y + 0.85 * i / 5, e = i === 5 ? 0.06 : 0.025;
      cuad([x0, h - e, zf(x0) + 0.08], [x1, h - e, zf(x1) + 0.08], [x1, h, zf(x1) + 0.08], [x0, h, zf(x0) + 0.08], 'metal', ACE);
    }
    const n = Math.max(2, Math.round((x1 - x0) / 1.5));
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.05) * i / n, z = zf(x) + 0.06;
      caja(x, x + 0.05, y - 0.03, y + 0.85, z, z + 0.05, 'metal', ACE);
    }
  }

  for (let k = 2; k <= 13; k++) {
    const y = fy(k), s = k === 2 ? 0.45 : 0.25;
    // bay A: alternates stone box / balcony
    if (k % 2 === 1) {
      banda(32.2, 1.7, 37.0, 0.5, y - 0.4, y + H + 0.25, 3.0, 'concreto', PIE);
      oblicuo(33.1, 35.5, y + 0.85, y + 2.35, 0.03, 'metal', MAR);
      oblicuo(33.17, 33.5, y + 0.92, y + 2.28, 0.05, 'vidrio', VID);
      oblicuo(33.57, 35.43, y + 0.92, y + 2.28, 0.05, 'vidrio', VID);
      oblicuo(32.2, 37.0, y + 0.3, y + 0.34, 0.02, 'liso', 0x9b9687);
    } else {
      ventana('frente', 33.0, 35.9, y + s, y + 2.35, 2.9, { vidrio: VOS, marco: MAR, nx: 2 });
      rejaObl(32.25, 36.8, zA, y + s);
      caja(36.8, 37.05, y + s - 0.02, y + H - 0.38, 0.75, 2.95, 'ladrillo', LAD);
    }
    // bay B: deep recessed terraces
    if (k > 2) banda(37.0, 0.5, 44.1, 0.1, y - 0.4, y + 0.25, 3.0, 'concreto', PIE);
    ventana('frente', 37.35, 39.2, y + 1.35, y + 2.3, 2.9, { vidrio: VOS, marco: MAR, nx: 2 });
    ventana('frente', 40.2, 42.8, y + s, y + 2.3, 2.9, { vidrio: VID, marco: MAR, nx: 2 });
    pano('frente', 38.0, 38.6, y + 0.5, y + 0.64, 2.87, 'metal', 0xb5afa3);
    rejaObl(37.1, 44.05, zB, y + s);
    // bay C: balconies on 2-3 and 10-11
    const balcon = k <= 3 || k === 10 || k === 11;
    if (balcon) {
      if (k === 3 || k === 11) banda(44.1, 0.1, 51.35, 0.0, y - 0.4, y + 0.25, 5.5, 'concreto', PIE);
      caja(44.1, 44.8, y + s - 0.02, y + H - 0.38, 0.3, 1.65, 'ladrillo', LAD);
      ventana('frente', 45.0, 46.8, y + s, y + 2.3, 1.6, { vidrio: k === 2 ? VCL : VID, marco: MAR, nx: 2 });
      ventana('frente', 47.4, 49.7, y + s, y + 2.3, 1.6, { vidrio: k === 2 ? VCL : VID, marco: MAR, nx: 2 });
      reja(44.8, 51.25, y + s, 0.12, 0.85);
      baranda('der', 0.12, 5.45, y + s, 51.25, { alto: 0.85, color: ACE, cada: 1.5 });
    } else {
      ventana('frente', 44.75, 46.6, y + 0.95, y + 2.35, 0.06, { vidrio: VCL, marco: MAR, saliente: 0.1 });
      ventana('frente', 47.4, 50.1, y + 0.95, y + 2.35, 0.03, { vidrio: VCL, marco: MAR, saliente: 0.1 });
      pano('frente', 44.1, 51.35, y + 0.3, y + 0.34, -0.02, 'liso', 0x9b9687);
    }
  }
  // stone volumes of bay C
  banda(44.1, 0.1, 51.35, 0.0, fy(4) - 0.4, fy(10) + 0.25, 5.5, 'concreto', PIE);
  banda(44.1, 0.1, 51.35, 0.0, fy(12) - 0.4, TOP + 0.8, 5.5, 'concreto', PIE);
  pano('der', 1.2, 5.5, fy(4) + 0.25, fy(10) - 0.4, 51.37, 'ladrillo', LAD);
  pano('der', 1.2, 5.5, fy(12) + 0.25, TOP, 51.37, 'ladrillo', LAD);
  // top bands of bays A and B
  banda(32.2, 1.7, 37.0, 0.5, TOP + 0.25, TOP + 0.8, 3.0, 'concreto', PIE);
  banda(37.0, 0.5, 44.1, 0.1, TOP - 0.4, TOP + 0.8, 3.0, 'concreto', PIE);

  // ---------- RIGHT SIDE ----------
  for (let k = 2; k <= 13; k++) {
    const y = fy(k);
    ventana('der', 7.2, 8.0, y + 1.7, y + 2.3, 50.9, { vidrio: VID, marco: MAR });
    ventana('der', 10.4, 12.6, y + 0.95, y + 2.35, 50.9, { vidrio: VCL, marco: MAR });
    ventana('der', 15.0, 16.6, y + 0.4, y + 2.35, 50.9, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('der', 17.5, 19.0, y + 0.95, y + 2.35, 50.9, { vidrio: VID, marco: MAR });
    ventana('der', 21.9, 24.3, y + 0.3, y + 2.35, 50.9, { vidrio: VID, marco: MAR, nx: 2 });
    caja(50.9, 51.35, y - 0.15, y + 0.3, 21.3, 25.0, 'concreto', PIE);
    sofito(50.9, 51.35, 21.3, 25.0, y - 0.16, 0x77756d);
    baranda('der', 21.35, 24.95, y + 0.3, 51.28, { alto: 0.85, color: ACE, cada: 1.8 });
  }
  ventana('der', 11.0, 13.0, 0.9, 2.9, 50.9, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('der', 15.0, 16.6, 0.9, 2.9, 50.9, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('der', 17.5, 19.0, 1.2, 2.9, 50.9, { vidrio: VID, marco: MAR });
  ventana('der', 21.9, 24.3, 0.9, 2.9, 50.9, { vidrio: VID, marco: MAR, nx: 2 });

  // ---------- BACK (inferred) ----------
  for (let k = 2; k <= 13; k++) {
    const y = fy(k);
    [33.6, 37.2, 40.8, 44.4, 47.8].forEach((x, i) =>
      simple('fondo', x, x + (i % 2 ? 1.3 : 2.1), y + 0.9, y + 2.35, 25.5));
    if (k > 2) [10.4, 14.0, 17.6, 21.2, 24.8, 28.4].forEach((x, i) =>
      simple('fondo', x, x + (i % 2 ? 1.3 : 2.1), y + 0.9, y + 2.35, 19.0));
    if (k > 2) simple('izq', 21.2, 23.2, y + 0.9, y + 2.35, 32.2);
  }

  // ---------- ROOF ----------
  techo(9.0, 32.2, 3.0, 19.0, TOP + 0.03, 'concreto', 0x86837b);
  techo(32.2, 50.9, 2.9, 25.5, TOP + 0.03, 'concreto', 0x86837b);
  const P = TOP + 0.8;
  caja(9.0, 9.25, TOP, P, 7.0, 19.0, 'ladrillo', LAD);
  caja(9.0, 32.2, TOP, P, 18.75, 19.0, 'ladrillo', LAD);
  caja(27.6, 32.2, TOP, P, 2.2, 2.45, 'ladrillo', LAD);
  caja(32.2, 32.45, TOP, P, 19.0, 25.5, 'ladrillo', LAD);
  caja(32.2, 50.9, TOP, P, 25.25, 25.5, 'ladrillo', LAD);
  caja(50.65, 50.9, TOP, P, 5.5, 25.5, 'ladrillo', LAD);
  caja(23.0, 31.0, TOP, 39.2, 9.0, 15.5, 'ladrillo', LAD2);
  techo(23.0, 31.0, 9.0, 15.5, 39.2, 'concreto', 0x7d7a73);
  caja(38.0, 43.5, TOP, 38.6, 12.0, 17.0, 'ladrillo', LAD2);
  simple('frente', 24.5, 26.0, TOP + 1.3, TOP + 2.2, 9.0);
}
