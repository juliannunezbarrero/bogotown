export const medidas = { ancho: 17.3, fondo: 27.5, alto: 8.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.3, D = 27.5;
  const PANEL = 0xb7d0c9, JUNTA = 0x8fa9a3, CANTO = 0xd3e4df;
  const MURO = 0xb4b5b1, VID = 0x2b383d, ACERO = 0xb9c2c2;
  const AZUL = 0x1d3f8f, ROJO = 0xc93a3c, BLANCO = 0xf1f3f3;
  const H = 8.2, HG = 6.1, B = 0.3, ZG = 0.3, XL = 0.85, XR = 16.45;

  // ---------- Main volumes ----------
  caja(0, W, 0, 7.3, ZG, D, 'concreto', MURO);
  // pale green glass-panel portal framing the shopfront
  caja(0, XL, 0, H, 0, ZG, 'liso', PANEL);
  caja(XR, W, 0, H, 0, ZG, 'liso', PANEL);
  caja(XL, XR, HG, H, 0, ZG, 'liso', PANEL);
  caja(XL, XR, 0, B, 0, ZG, 'concreto', 0x8d8c87);
  // thin coping
  caja(0, W, H, H + 0.05, 0, ZG, 'metal', CANTO);

  // ---------- Curtain wall ----------
  const ejes = [XL, 2.3, 5.1, 7.42, 9.85, 12.2, 14.95, XR];
  for (let i = 0; i < ejes.length - 1; i++) {
    pano('frente', ejes[i], ejes[i + 1], B, HG, ZG - 0.02, 'vidrio', VID);
  }
  for (let i = 1; i < ejes.length - 1; i++) {
    const x = ejes[i];
    // structural fins and their fixings
    caja(x - 0.03, x + 0.03, B, HG, 0.06, ZG, 'metal', ACERO);
    for (const y of [1.7, 3.35, 4.9]) {
      caja(x - 0.09, x + 0.09, y - 0.03, y + 0.03, 0.2, ZG, 'metal', 0xd5dada);
    }
    // joints of the upper fascia
    pano('frente', x - 0.015, x + 0.015, HG, H, -0.01, 'liso', JUNTA);
  }
  for (const y of [3.35]) {
    for (let i = 0; i < ejes.length - 1; i++) {
      caja(ejes[i], ejes[i + 1], y - 0.012, y + 0.012, 0.25, ZG, 'metal', 0x829092);
    }
  }
  // lower and upper profiles of the opening
  caja(XL, XR, B, B + 0.08, 0.18, ZG, 'metal', 0x7f8988);
  caja(XL, XR, HG - 0.07, HG, 0.15, ZG, 'metal', 0x9fb0ac);
  // joints on the side jambs
  for (const y of [3.75, HG]) {
    pano('frente', 0, XL, y - 0.012, y + 0.012, -0.01, 'liso', JUNTA);
    pano('frente', XR, W, y - 0.012, y + 0.012, -0.01, 'liso', JUNTA);
  }

  // ---------- Glass doors ----------
  function puerta(a0, a1) {
    const m = (a0 + a1) / 2, yT = 2.75;
    caja(a0, a1, yT - 0.05, yT + 0.05, 0.14, ZG, 'metal', ACERO);
    for (const x of [a0 + 0.35, m, a1 - 0.35]) {
      caja(x - 0.025, x + 0.025, B, yT, 0.16, ZG, 'metal', ACERO);
    }
    for (const s of [-1, 1]) {
      const x = m + s * 0.14;
      caja(x - 0.02, x + 0.02, 1.0, 1.9, 0.12, ZG, 'metal', 0xe2e6e6);
    }
  }
  puerta(2.33, 5.07);
  puerta(12.23, 14.92);

  // ---------- Graphics and displays against the glass ----------
  const ZD = ZG - 0.04;
  aviso('frente', 8.0, 9.7, 3.5, 3.82, ZD, 'Computadores', {fondo: 0x2a5cab, tinta: 0xffffff});
  aviso('frente', 8.0, 9.7, 3.18, 3.5, ZD, 'y Celulares', {fondo: 0x2a5cab, tinta: 0xffffff});
  pano('frente', 8.0, 9.7, 3.06, 3.18, ZD, 'liso', ROJO);
  for (const [a, b] of [[5.3, 7.2], [7.7, 9.6], [10.1, 12.0], [15.1, 16.3]]) {
    aviso('frente', a, b, 1.3, 1.52, ZD, 'www.ktronix.com', {fondo: 0x35434a, tinta: 0xe8eeee});
  }
  // cartons and posters
  pano('frente', 1.2, 2.2, 0.38, 1.1, ZD, 'liso', 0x8f7358);
  pano('frente', 7.6, 9.3, 0.38, 1.22, ZD, 'liso', 0x9c7e60);
  pano('frente', 7.8, 8.7, 0.55, 1.12, ZD - 0.01, 'liso', 0x5f9bd0);
  pano('frente', 10.2, 11.8, 0.38, 1.22, ZD, 'liso', 0x94775b);
  pano('frente', 10.45, 11.0, 0.6, 1.0, ZD - 0.01, 'liso', 0xd8d3c8);
  pano('frente', 6.6, 7.2, 0.38, 1.25, ZD, 'liso', 0xc5d2dc);
  pano('frente', 6.65, 7.15, 0.45, 0.75, ZD - 0.01, 'liso', 0x4a7fc0);

  // ---------- Vertical parking banners ----------
  function pendon(a0, a1) {
    const z = -0.07;
    caja(a0, a1, B, 3.65, -0.06, 0.02, 'liso', AZUL);
    const r = {fondo: ROJO, tinta: 0xffffff}, b = {fondo: AZUL, tinta: 0xffffff};
    aviso('frente', a0, a1, 3.45, 3.65, z, 'PARQUEADERO', r);
    aviso('frente', a0, a1, 3.25, 3.45, z, 'EXCLUSIVO', r);
    aviso('frente', a0, a1, 3.05, 3.25, z, 'CLIENTES', r);
    aviso('frente', a0, a1, 2.75, 2.95, z, 'Encuéntralo', b);
    aviso('frente', a0, a1, 2.55, 2.75, z, 'al respaldo', b);
    aviso('frente', a0, a1, 2.35, 2.55, z, 'por la', b);
    aviso('frente', a0, a1, 2.12, 2.35, z, 'CARRERA 15A', b);
    pano('frente', a0, a1, 1.72, 2.02, z, 'liso', BLANCO);
    const w = a1 - a0;
    for (let i = 0; i < 4; i++) {
      const x = a0 + w * (0.12 + i * 0.2);
      pano('frente', x, x + w * 0.13, 1.77, 1.97, z - 0.01, 'liso', i === 2 ? ROJO : 0x26345c);
    }
    aviso('frente', a0, a1, 1.2, 1.5, z, 'K·TRONIX', {fondo: BLANCO, tinta: AZUL});
    aviso('frente', a0, a1, 1.0, 1.2, z, 'ponle Smart', b);
    aviso('frente', a0, a1, 0.62, 0.84, z, 'PARQUEADERO', r);
    aviso('frente', a0, a1, 0.3, 0.62, z, 'CLIENTES', r);
  }
  pendon(0.06, 1.08);
  pendon(16.24, 17.24);

  // ---------- Main projecting sign, softened corners ----------
  const S0 = 5.65, S1 = 11.25, Y0 = 6.62, Y1 = 8.35;
  caja(S0, S1, Y0 + 0.14, Y1 - 0.14, -0.3, 0, 'liso', AZUL);
  caja(S0 + 0.05, S1 - 0.05, Y0 + 0.05, Y0 + 0.14, -0.3, 0, 'liso', AZUL);
  caja(S0 + 0.05, S1 - 0.05, Y1 - 0.14, Y1 - 0.05, -0.3, 0, 'liso', AZUL);
  caja(S0 + 0.14, S1 - 0.14, Y0, Y0 + 0.05, -0.3, 0, 'liso', 0x17316f);
  caja(S0 + 0.14, S1 - 0.14, Y1 - 0.05, Y1, -0.3, 0, 'liso', 0x17316f);
  aviso('frente', S0 + 0.2, S1 - 0.2, Y0 + 0.2, Y1 - 0.2, -0.32, 'K·TRONIX', {fondo: AZUL, tinta: 0xffffff});

  // ---------- Entrance steps (left) and ramp (right) ----------
  const XS = 9.3, GRIS = 0x8b8a86, AMAR = 0xd9a928;
  caja(0, XS, 0, 0.15, -1.3, 0, 'concreto', GRIS);
  caja(0, XS, 0.15, B, -0.65, 0, 'concreto', GRIS);
  pano('frente', 0.1, XS, 0.02, 0.15, -1.31, 'liso', AMAR);
  techo(0.1, XS, -1.3, -1.16, 0.16, 'liso', AMAR);
  pano('frente', 2.0, 5.3, 0.17, B, -0.66, 'liso', AMAR);
  techo(2.0, 5.3, -0.65, -0.52, B + 0.01, 'liso', AMAR);
  inclinado(XS, W, 0, -1.4, B, 0, 'concreto', 0x969590);
  cuad([W, 0, -1.4], [W, 0, 0], [W, B, 0], [W, B / 2, -0.7], 'concreto', GRIS);
  cuad([XS, 0, -1.4], [XS, 0, 0], [XS, B, 0], [XS, B / 2, -0.7], 'concreto', GRIS);

  // ---------- Roof: low metal gable behind parapets ----------
  const E = 7.3, R = 7.9, M = W / 2, P = 0.2, ZB = D - P, TECHO = 0x9aa0a0;
  caja(0, P, E, 7.75, ZG, D, 'concreto', MURO);
  caja(W - P, W, E, 7.75, ZG, D, 'concreto', MURO);
  caja(P, W - P, E, 7.75, ZB, D, 'concreto', MURO);
  cuad([P, E, ZG], [M, R, ZG], [M, R, ZB], [P, E, ZB], 'metal', TECHO);
  cuad([M, R, ZG], [W - P, E, ZG], [W - P, E, ZB], [M, R, ZB], 'metal', TECHO);
  cuad([P, E, ZB], [M, E, ZB], [W - P, E, ZB], [M, R, ZB], 'metal', TECHO);
  const yr = (x) => E + (R - E) * (1 - Math.abs(x - M) / (M - P));
  // standing seams
  for (let i = 1; i < 26; i++) {
    const z = ZG + i * (ZB - ZG) / 26;
    for (const [a, b] of [[P, M], [M, W - P]]) {
      cuad([a, yr(a) + 0.015, z - 0.03], [b, yr(b) + 0.015, z - 0.03],
           [b, yr(b) + 0.015, z + 0.03], [a, yr(a) + 0.015, z + 0.03], 'metal', 0x7f8686);
    }
  }
  // translucent skylights
  for (const z of [5, 11, 17]) {
    for (const [a, b] of [[2.5, 6.8], [10.5, 14.8]]) {
      cuad([a, yr(a) + 0.03, z], [b, yr(b) + 0.03, z],
           [b, yr(b) + 0.03, z + 1], [a, yr(a) + 0.03, z + 1], 'vidrio', 0xb9cccd);
    }
  }
  caja(M - 0.15, M + 0.15, R - 0.05, R + 0.05, ZG, ZB, 'metal', 0x8a9191);
  // air-conditioning units
  for (const x of [3, 5.4, 11.2, 13.6]) {
    caja(x, x + 1.4, E, 8.25, 22.5, 23.9, 'metal', 0xc3c7c6);
    pano('fondo', x + 0.15, x + 1.25, 7.8, 8.15, 23.92, 'metal', 0x596062);
  }

  // ---------- Party walls: construction joints ----------
  for (let i = 1; i < 6; i++) {
    const z = i * D / 6;
    pano('izq', z - 0.02, z + 0.02, 0, 7.75, 0, 'liso', 0x969893);
    pano('der', z - 0.02, z + 0.02, 0, 7.75, W, 'liso', 0x969893);
  }

  // ---------- Back: customer parking side ----------
  pano('fondo', 1.2, 6.2, 0, 3.4, D - 0.0, 'metal', 0x858c8e);
  pano('fondo', 7.6, 8.8, 0, 2.3, D - 0.0, 'metal', 0x4b5356);
  pano('fondo', 10.2, 15.8, 0.4, 2.7, D - 0.0, 'vidrio', VID);
  rejilla(1.2, 16.1, 4.7, 6.1, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.06, {vidrio: 0x3a484d, marco: 0x9aa3a3, nx: 2, saliente: 0.05});
  }, {margenX: 0.35, margenY: 0.05});
}
