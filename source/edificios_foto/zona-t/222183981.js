export const medidas = { ancho: 13.0, fondo: 15.9, alto: 18.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a7d63, LAD2 = 0xa98c70, MARRON = 0x54433e, MARRON2 = 0x463833;
  const LATERAL = 0x74645b, JUNTA = 0x5d4f48, OSC = 0x33292a, NEGRO = 0x1c1c20;
  const CONC = 0x87857b, CONC2 = 0x74736a, AMAR = 0xe0a040, VID = 0x9fb0a8, CREMA = 0xe9e0cc;
  const W = 13, yb = 4.0, H = 2.7, yt = 15.0, ytop = 15.7, zg = 0.6, zm = 0.3, xb = 10.0, zf = 15.8;

  // ---------- Main volumes ----------
  caja(0.04, W - 0.04, 0, yb, zg, zf, 'liso', OSC);
  caja(0.04, W - 0.04, yb, yt, 0.35, zf, 'liso', LATERAL);
  caja(0, xb, yb, yt, 0, 0.4, 'ladrillo', LAD);            // projecting brick screen
  caja(xb, W, yb, yt, zm, 0.45, 'liso', MARRON);           // recessed brown bay
  caja(0, xb, yb, yb + 0.14, -0.03, 0.05, 'ladrillo', LAD2);
  for (let i = 1; i < 4; i++) caja(xb, W, yb + i * H - 0.02, yb + i * H + 0.02, zm - 0.015, zm + 0.02, 'liso', MARRON2);

  // Parapet and roof
  caja(0, xb, yt, ytop, 0.02, 0.3, 'liso', MARRON);
  caja(xb, W, yt, ytop, 0.27, 0.5, 'liso', MARRON);
  caja(0.04, 0.26, yt, ytop, 0.3, zf, 'liso', LATERAL);
  caja(W - 0.26, W - 0.04, yt, ytop, 0.45, zf, 'liso', LATERAL);
  caja(0.04, W - 0.04, yt, ytop, zf - 0.22, zf, 'liso', LATERAL);
  caja(0, xb, ytop - 0.06, ytop, -0.02, 0.32, 'metal', MARRON2);
  caja(xb, W, ytop - 0.06, ytop, 0.24, 0.52, 'metal', MARRON2);
  techo(0.26, W - 0.26, 0.5, zf - 0.22, yt + 0.02, 'concreto', 0x8b8984);

  // Set-back rooftop volume (stairs and lift)
  caja(0.6, 6.2, yt, 17.95, 7.6, 13.2, 'liso', MARRON);
  caja(0.5, 6.3, 17.95, 18.1, 7.5, 13.3, 'liso', MARRON2);
  caja(6.2, 6.26, yt + 0.02, yt + 2.1, 9.2, 10.1, 'metal', 0x6e6e6c);
  ventana('frente', 2.6, 4.2, 16.2, 17.2, 7.6, {vidrio: VID, marco: NEGRO, nx: 2});
  caja(8.2, 9.4, yt, yt + 0.9, 10.2, 11.2, 'metal', 0x9a9c9c);
  caja(9.9, 11.1, yt, yt + 0.9, 10.2, 11.2, 'metal', 0x9a9c9c);
  caja(8.4, 9.6, yt, yt + 0.35, 4.6, 5.8, 'concreto', 0x9b9993);
  techo(8.5, 9.5, 4.7, 5.7, yt + 0.37, 'vidrio', 0x8ca0a6);

  // ---------- Brick facade: 3 x 4 windows in projecting concrete boxes ----------
  const cen = [1.95, 4.78, 7.65], hw = 0.82, t = 0.075, sal = -0.32;
  for (let j = 0; j < 4; j++) {
    const y0 = yb + j * H + 0.98, y1 = y0 + 1.55;
    for (let i = 0; i < 3; i++) {
      const a = cen[i] - hw, b = cen[i] + hw;
      caja(a, a + t, y0, y1, sal, 0.03, 'concreto', CONC);
      caja(b - t, b, y0, y1, sal, 0.03, 'concreto', CONC);
      caja(a, b, y1 - t, y1, sal, 0.03, 'concreto', CONC);
      caja(a, b, y0, y0 + t, sal, 0.03, 'concreto', CONC);
      // splayed inner reveals
      const g0 = a + 0.17, g1 = b - 0.17, h0 = y0 + t, h1 = y1 - 0.2;
      cuad([a + t, h0, sal + 0.01], [g0, h0, -0.02], [g0, h1, -0.02], [a + t, y1 - t, sal + 0.01], 'concreto', CONC2);
      cuad([b - t, h0, sal + 0.01], [g1, h0, -0.02], [g1, h1, -0.02], [b - t, y1 - t, sal + 0.01], 'concreto', CONC2);
      cuad([a + t, y1 - t, sal + 0.01], [b - t, y1 - t, sal + 0.01], [g1, h1, -0.02], [g0, h1, -0.02], 'concreto', CONC2);
      ventana('frente', g0, g1, h0, h1, -0.01, {vidrio: VID, marco: NEGRO, grosor: 0.055, saliente: 0.05});
      // uneven mullion and low hopper sash
      const left = i > 0;
      const m = left ? g0 + (g1 - g0) * 0.4 : g0 + (g1 - g0) * 0.6;
      caja(m - 0.04, m + 0.04, h0, h1, -0.07, 0, 'metal', NEGRO);
      caja(left ? g0 : m, left ? m : g1, h0 + 0.3, h0 + 0.36, -0.065, 0, 'metal', NEGRO);
      // casements standing open in the photos
      if (i === 0 && (j === 1 || j === 3)) {
        const q0 = h0 + 0.38, q1 = h1 - 0.05, e = g1 - 0.2;
        cuad([m + 0.04, q0, -0.06], [e, q0, -0.3], [e, q1, -0.3], [m + 0.04, q1, -0.06], 'vidrio', 0x7f908c);
        caja(e - 0.03, e + 0.02, q0, q1, -0.31, -0.27, 'metal', NEGRO);
        cuad([m + 0.04, q0, -0.065], [e, q0, -0.305], [e, q0 + 0.05, -0.305], [m + 0.04, q0 + 0.05, -0.065], 'metal', NEGRO);
        cuad([m + 0.04, q1 - 0.05, -0.065], [e, q1 - 0.05, -0.305], [e, q1, -0.305], [m + 0.04, q1, -0.065], 'metal', NEGRO);
      }
    }
  }

  // ---------- Brown bay: tall windows, railings on the three upper floors ----------
  for (let j = 0; j < 4; j++) {
    const y0 = yb + j * H + (j === 0 ? 0.75 : 0.5), y1 = yb + j * H + 2.45;
    ventana('frente', 10.6, 12.3, y0, y1, zm, {vidrio: VID, marco: NEGRO, grosor: 0.07, saliente: 0.05, nx: 2});
    if (j > 0) {
      caja(10.45, 12.45, y0 - 0.07, y0, 0.06, zm + 0.02, 'metal', NEGRO);
      baranda('frente', 10.47, 12.43, y0, 0.1, {alto: 0.8, color: NEGRO, cada: 0.11});
      caja(10.45, 10.5, y0 + 0.72, y0 + 0.78, 0.08, zm + 0.02, 'metal', NEGRO);
      caja(12.4, 12.45, y0 + 0.72, y0 + 0.78, 0.08, zm + 0.02, 'metal', NEGRO);
    }
  }

  // ---------- Ground floor ----------
  caja(0.04, W - 0.04, 2.86, yb, zg - 0.06, zg + 0.02, 'liso', MARRON2);
  caja(0.04, 7.75, 2.64, 2.86, zg - 0.16, zg + 0.02, 'liso', AMAR);
  caja(7.75, W - 0.04, 2.58, 2.82, zg - 0.22, zg + 0.02, 'liso', AMAR);
  caja(0.04, 1.05, 0, 2.64, zg - 0.05, zg + 0.02, 'liso', MARRON2);
  caja(3.5, 4.05, 0, 2.64, zg - 0.05, zg + 0.02, 'liso', MARRON);
  caja(7.68, 7.95, 0, 2.6, zg - 0.05, zg + 0.02, 'liso', MARRON);
  caja(12.7, W - 0.04, 0, 2.6, zg - 0.05, zg + 0.02, 'liso', MARRON);

  // Glazed entrance and transom
  ventana('frente', 1.1, 2.5, 0.04, 2.6, zg - 0.01, {vidrio: 0x6f7c7e, marco: 0x55565a, grosor: 0.05, saliente: 0.03});
  ventana('frente', 2.5, 3.46, 0.04, 2.6, zg - 0.01, {vidrio: 0x7b898a, marco: 0x55565a, grosor: 0.05, saliente: 0.03});
  caja(2.4, 2.44, 0.8, 1.6, zg - 0.09, zg, 'metal', 0xc8c8c4);
  ventana('frente', 1.05, 3.25, 2.92, 3.48, zg - 0.06, {vidrio: 0x87918f, marco: 0x6b625c, grosor: 0.04, saliente: 0.03, nx: 2});
  caja(1.15, 1.34, 3.6, 3.75, zg - 0.08, zg, 'metal', NEGRO);
  caja(1.42, 1.61, 3.6, 3.75, zg - 0.08, zg, 'metal', NEGRO);

  // Address, intercom and round plaque
  aviso('frente', 3.53, 4.02, 2.12, 2.3, zg - 0.065, 'CRA 14', {fondo: MARRON, tinta: CREMA});
  aviso('frente', 3.53, 4.02, 1.9, 2.1, zg - 0.065, '80 - 23', {fondo: MARRON, tinta: CREMA});
  caja(3.84, 3.94, 1.05, 1.5, zg - 0.08, zg, 'metal', 0xa7a7a2);
  for (let k = 0; k < 8; k++) {
    const u = k * Math.PI / 4, v = (k + 1) * Math.PI / 4, z = zg - 0.065, r = 0.13;
    cuad([3.84, 0.62, z], [3.84 + r * Math.cos(u), 0.62 + r * Math.sin(u), z],
         [3.84 + r * Math.cos(v), 0.62 + r * Math.sin(v), z], [3.84, 0.62, z], 'metal', 0xb09a62);
  }

  // Garage shutter
  pano('frente', 4.05, 7.68, 0, 2.64, zg - 0.015, 'metal', 0x141418);
  for (let k = 0; k < 20; k++)
    caja(4.1, 7.63, 0.06 + k * 0.128, 0.135 + k * 0.128, zg - 0.05, zg, 'metal', 0x2a2a30);
  for (const x of [4.05, 5.84, 7.6]) caja(x, x + 0.08, 0, 2.62, zg - 0.065, zg, 'metal', NEGRO);

  // Louvred gates on the right
  pano('frente', 7.95, 12.7, 0, 2.58, zg - 0.015, 'metal', 0x121216);
  const n = 4, gw = (12.7 - 7.95) / n;
  for (let i = 0; i < n; i++) {
    const a = 7.95 + i * gw, b = a + gw;
    caja(a, a + 0.09, 0, 2.58, zg - 0.08, zg, 'metal', NEGRO);
    caja(b - 0.09, b, 0, 2.58, zg - 0.08, zg, 'metal', NEGRO);
    caja(a, b, 0, 0.18, zg - 0.08, zg, 'metal', NEGRO);
    caja(a, b, 2.46, 2.58, zg - 0.08, zg, 'metal', NEGRO);
    for (let k = 0; k < 14; k++)
      caja(a + 0.09, b - 0.09, 0.25 + k * 0.158, 0.335 + k * 0.158, zg - 0.06, zg, 'metal', 0x3a3b42);
  }
  caja(9.35, 9.65, 1.75, 1.98, zg - 0.09, zg, 'liso', 0xe58a35);
  caja(9.4, 9.68, 1.38, 1.6, zg - 0.09, zg, 'liso', 0xe58a35);
  caja(10.5, 10.9, 1.7, 2.0, zg - 0.09, zg, 'liso', 0xe58a35);
  caja(10.55, 10.95, 1.4, 1.62, zg - 0.09, zg, 'liso', 0xe58a35);

  // Logo (sun) and hotel name
  const lx = 7.95, ly = 3.4, lz = zg - 0.08;
  for (let k = 0; k < 18; k++) {
    const u = k * Math.PI / 9, c = Math.cos(u), s = Math.sin(u), w1 = 0.014, w2 = 0.032;
    cuad([lx + 0.13 * c - w1 * s, ly + 0.13 * s + w1 * c, lz], [lx + 0.13 * c + w1 * s, ly + 0.13 * s - w1 * c, lz],
         [lx + 0.32 * c + w2 * s, ly + 0.32 * s - w2 * c, lz], [lx + 0.32 * c - w2 * s, ly + 0.32 * s + w2 * c, lz], 'liso', CREMA);
  }
  aviso('frente', 8.4, 12.5, 3.08, 3.72, zg - 0.08, 'ATLANTIS HOME', {fondo: MARRON2, tinta: CREMA});

  // ---------- Side party walls: render joints ----------
  for (let j = 0; j < 5; j++) {
    const y = yb + j * H;
    caja(0.015, 0.06, y - 0.025, y + 0.025, 0.7, zf, 'liso', JUNTA);
    caja(W - 0.06, W - 0.015, y - 0.025, y + 0.025, 0.7, zf, 'liso', JUNTA);
  }

  // ---------- Rear facade ----------
  rejilla(0.6, W - 0.6, yb, yb + 4 * H, 4, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, zf, {vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.05, nx: 2});
  }, {margenX: 0.65, margenY: 0.65});
  for (let j = 0; j < 5; j++)
    caja(0.04, W - 0.04, yb + j * H - 0.03, yb + j * H + 0.03, zf - 0.02, zf + 0.02, 'liso', JUNTA);
  caja(5.9, 6.9, 0, 2.2, zf - 0.02, zf + 0.04, 'metal', 0x4a4a4c);
  ventana('fondo', 1.6, 3.6, 1.2, 2.4, zf, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('fondo', 9.4, 11.4, 1.2, 2.4, zf, {vidrio: VID, marco: NEGRO, nx: 2});
}
