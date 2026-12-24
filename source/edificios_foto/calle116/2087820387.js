export const medidas = { ancho: 21.1, fondo: 37, alto: 19.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 21.1, H = 16.1, F = 5, PISO = 2.75;
  const BLANCO = 0xd6d5cf, BLANCO2 = 0xc6c5bf, LADR = 0x9c5f48, LADR2 = 0x8a523e;
  const VID = 0x30353b, VID2 = 0x474a4c, MARCO = 0x2b2725, NEGRO = 0x222428, GRIS = 0x77787a;
  const ZW = 1.0;    // white wall plane, behind the brick piers
  const ZR = 2.0;    // stairwell recess plane
  const ZB = 17, ZF = 36.5, XB = 3;
  const y0f = i => 2.2 + i * PISO;
  const y1f = i => 3.65 + i * PISO;

  // ---------- Massing ----------
  caja(0, 13.1, 0, H, ZW, ZB, 'liso', BLANCO);
  caja(13.1, 16.0, 0, H, ZR, ZB, 'liso', BLANCO2);
  caja(16.0, W, 0, H, ZW, ZB, 'liso', BLANCO);
  caja(13.1, 16.0, 15.75, H, ZW + 0.1, ZR, 'liso', BLANCO);
  caja(XB, W, 0, 15.6, ZB, ZF, 'liso', BLANCO2);

  // ---------- Brick piers, rising above the roof ----------
  const pilas = [[2.1, 4.1], [11.1, 13.1], [16.0, 17.8]];
  for (const [a, b] of pilas) {
    caja(a, b, 0, 18.4, 0, 2.6, 'ladrillo', LADR);
    caja(a, b, 18.4, 18.48, 0, 2.6, 'concreto', 0x6e5a50);
    pano('der', 1.0, 1.5, 17.5, 18.0, b + 0.02, 'liso', 0x1d1b1a);
    pano('izq', 1.0, 1.5, 17.5, 18.0, a - 0.02, 'liso', 0x1d1b1a);
  }

  // ---------- Projecting white bands between window rows ----------
  const bandas = (a, b) => {
    for (let i = 0; i <= F; i++) {
      const lo = i === 0 ? 0 : y1f(i - 1);
      const hi = i === F ? H : y0f(i);
      caja(a, b, lo, hi, ZW - 0.1, ZW + 0.02, 'liso', BLANCO);
    }
    caja(a, b, 0, 0.35, ZW - 0.14, ZW, 'concreto', 0x77736c);
    caja(a, b, H - 0.02, H + 0.08, ZW - 0.16, ZW + 0.3, 'metal', 0x55565a);
  };
  bandas(4.1, 11.1);
  bandas(17.8, W);

  // ---------- Main facade windows ----------
  for (let i = 0; i < F; i++) {
    const a = y0f(i), b = y1f(i);
    const v = i % 2 ? VID2 : VID;
    ventana('frente', 4.15, 6.05, a, b, ZW, {vidrio: i === 2 ? 0x6b6a66 : VID, marco: MARCO, nx: 2});
    if (i === F - 1) {
      ventana('frente', 6.7, 11.05, a, b, ZW, {vidrio: VID, marco: MARCO, nx: 4});
    } else {
      ventana('frente', 6.7, 9.4, a, b, ZW, {vidrio: v, marco: MARCO, nx: 3});
      ventana('frente', 9.6, 11.05, a, b, ZW, {vidrio: VID2, marco: MARCO, nx: 2});
    }
    ventana('frente', 17.95, 20.95, a, b, ZW, {vidrio: i === 0 ? 0x8398a0 : v, marco: MARCO, nx: 2});
    if (i === 0) {
      // vertical blinds of the ground floor window
      for (let k = 0; k < 13; k++) {
        const x = 18.15 + k * 0.215;
        pano('frente', x, x + 0.06, a + 0.1, b - 0.1, ZW - 0.03, 'liso', 0xb4c3c6);
      }
    }
  }
  // small wall lamps under the parapet
  for (const x of [5.1, 9.6, 19.4]) caja(x - 0.12, x + 0.12, 15.1, 15.28, ZW - 0.26, ZW - 0.08, 'metal', 0x3a3a3a);

  // ---------- Left corner bay: dark glazing wrapping the corner ----------
  const zc = 4.0;
  caja(-0, 2.1, 14.85, H, ZW - 0.1, ZW + 0.02, 'liso', BLANCO);
  caja(0, 2.1, H - 0.02, H + 0.08, ZW - 0.16, ZW + 0.3, 'metal', 0x55565a);
  pano('frente', 0, 2.1, 0.4, 14.85, ZW - 0.02, 'liso', NEGRO);
  pano('izq', ZW, zc, 0.4, 14.85, 0.0, 'liso', NEGRO);
  caja(0, 2.1, 0, 0.4, ZW - 0.1, ZW + 0.02, 'concreto', 0x77736c);
  for (let i = 0; i < F; i++) {
    const a = 1.75 + i * PISO, b = a + 1.95;
    ventana('frente', 0.08, 2.05, a, b, ZW - 0.03, {vidrio: i === 2 || i === 3 ? 0x62635f : VID2, marco: NEGRO, nx: 2});
    // side glazing sits in a shallow frame kept inside the lot line
    pano('izq', ZW + 0.1, 2.45, a, b, 0.0, 'vidrio', VID2);
    pano('izq', 2.55, zc - 0.1, a, b, 0.0, 'vidrio', VID2);
  }

  // ---------- Stairwell recess between piers 2 and 3 ----------
  pano('frente', 14.2, 16.0, 1.45, 15.0, ZR - 0.02, 'liso', NEGRO);
  for (let i = 0; i < F; i++) {
    const a = 1.6 + i * PISO, b = a + 1.95;
    ventana('frente', 14.22, 15.97, a, b, ZR - 0.03, {vidrio: i === 3 ? 0x343a48 : VID, marco: NEGRO, nx: 2});
    // barred service openings
    const c = y0f(i) - 0.1, d = y1f(i) - 0.15;
    pano('frente', 13.3, 14.08, c, d, ZR - 0.02, 'vidrio', 0x25282b);
    for (let k = 0; k < 6; k++) {
      const x = 13.3 + k * 0.145;
      caja(x, x + 0.05, c, d, ZR - 0.09, ZR, 'metal', 0xc9c8c1);
    }
    caja(13.25, 14.13, c - 0.07, c, ZR - 0.12, ZR, 'liso', BLANCO);
  }
  caja(14.12, 14.22, 1.45, 15.0, ZR - 0.14, ZR, 'metal', 0x55544f);
  caja(13.1, 16.0, 0, 1.45, ZR - 0.5, ZR, 'liso', BLANCO);

  // flue running up the side of pier 2, with its dark cap
  caja(13.1, 13.28, 0, 18.9, 0.7, 0.88, 'metal', 0x8b8579);
  caja(13.0, 13.4, 18.8, 19.35, 0.58, 1.0, 'metal', 0x2a2a2b);

  // ---------- Plates and lettering on the piers ----------
  pano('frente', 2.35, 2.95, 4.25, 4.6, -0.02, 'liso', 0x2f5f86);
  for (let k = 0; k < 8; k++) {
    const x = 2.35 + k * 0.19;
    pano('frente', x, x + 0.12, 3.85, 4.05, -0.02, 'metal', 0x3a302b);
  }
  for (let k = 0; k < 5; k++) {
    const x = 2.4 + k * 0.28;
    pano('frente', x, x + 0.19, 2.75, 3.05, -0.02, 'metal', 0x3a302b);
  }
  pano('frente', 12.2, 12.55, 2.75, 3.1, -0.02, 'liso', 0x2c4fa0);
  caja(12.3, 12.46, 3.3, 3.5, -0.14, 0, 'metal', 0x333333);

  // ---------- Pitched corrugated roof over the front block ----------
  const zA = 1.3, zM = 8.8, zN = 9.2, zD = 16.8, yE = H, yR = 17.35;
  const n = 42;
  for (let k = 0; k < n; k++) {
    const a = k * W / n, b = (k + 1) * W / n;
    const c = k % 2 ? 0x63625f : 0x7b7a76;
    inclinado(a, b, yE, zA, yR, zM, 'metal', c);
    inclinado(a, b, yE, zD, yR, zN, 'metal', c);
  }
  techo(0, W, zM, zN, yR, 'metal', 0x5b5a58);
  for (const x of [0, W]) {
    cuad([x, yE, zA], [x, yE, zD], [x, yR, zN], [x, yR, zM], 'liso', BLANCO2);
  }

  // white chimneys
  caja(1.3, 2.0, 16, 18.1, 2.4, 3.2, 'liso', BLANCO);
  caja(1.45, 1.85, 18.1, 18.6, 2.6, 3.0, 'metal', 0x353536);
  caja(6.5, 7.05, 16, 17.7, 2.4, 3.1, 'liso', BLANCO);
  caja(6.42, 7.13, 17.7, 17.8, 2.32, 3.18, 'concreto', 0xb5b3ac);
  // low dark rooftop edge at the right, next to pier 3
  caja(17.8, 20.6, 16.0, 16.5, 1.7, 2.6, 'metal', 0x5a5045);
  caja(14.0, 15.4, 16.0, 16.55, 2.0, 3.2, 'liso', 0x8c8d88);
  // TV antenna
  caja(10.3, 10.36, 16.2, 18.5, 5.0, 5.06, 'metal', GRIS);
  caja(9.9, 10.76, 18.3, 18.34, 5.01, 5.05, 'metal', GRIS);
  caja(10.0, 10.66, 18.0, 18.04, 5.01, 5.05, 'metal', GRIS);

  // ---------- Left side facade ----------
  const M = 0.02;
  for (let i = 0; i < F; i++) {
    const a = y0f(i), b = y1f(i);
    for (const [c, d] of [[5.2, 7.4], [8.2, 9.4], [10.4, 12.6], [13.6, 15.8]]) {
      if (i === 0 && c === 8.2) continue;
      pano('izq', c, d, a, b, 0, 'liso', MARCO);
      const m = (c + d) / 2;
      pano('izq', c + 0.07, m - 0.03, a + 0.07, b - 0.07, 0, 'vidrio', VID);
      pano('izq', m + 0.03, d - 0.07, a + 0.07, b - 0.07, 0, 'vidrio', VID2);
    }
  }
  // side entrance from the driveway
  pano('izq', 8.0, 9.6, 0, 2.5, 0, 'vidrio', 0x33383c);

  // ---------- Rear block: left side, back, and step wall ----------
  for (let i = 0; i < F; i++) {
    const a = y0f(i), b = y1f(i);
    for (let k = 0; k < 5; k++) {
      const z = 18.3 + k * 3.65;
      ventana('izq', z, z + (k % 2 ? 1.3 : 2.4), a, b, XB, {vidrio: k % 2 ? VID2 : VID, marco: MARCO, nx: 2});
    }
    for (let k = 0; k < 5; k++) {
      const x = XB + 0.8 + k * 3.5;
      ventana('fondo', x, x + (k === 2 ? 1.4 : 2.5), a, b, ZF, {vidrio: k % 2 ? VID : VID2, marco: MARCO, nx: 2});
    }
    ventana('fondo', 0.7, 2.3, a, b, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  }
  caja(XB + 7.8, XB + 9.2, 0, 2.05, ZF, ZF + 0.06, 'metal', 0x4a4a4a);
  caja(XB, W, 0, 0.35, ZF, ZF + 0.05, 'concreto', 0x77736c);

  // ---------- Rear flat roof with parapets ----------
  techo(XB, W, ZB, ZF, 15.6 + M, 'concreto', 0x85837d);
  caja(XB, XB + 0.2, 15.6, H, ZB, ZF, 'liso', BLANCO2);
  caja(W - 0.2, W, 15.6, H, ZB, ZF, 'liso', BLANCO2);
  caja(XB + 0.2, W - 0.2, 15.6, H, ZF - 0.2, ZF, 'liso', BLANCO2);
  // stair and tank room, skylights
  caja(12.5, 16.5, 15.6, 18.0, 21, 25, 'liso', BLANCO2);
  caja(12.4, 16.6, 18.0, 18.15, 20.9, 25.1, 'concreto', 0x7d7b75);
  pano('izq', 22.5, 23.4, 15.65, 17.6, 12.48, 'metal', 0x55565a);
  for (const z of [27.5, 31.5]) {
    caja(7, 9, 15.6, 16.0, z, z + 1.6, 'metal', 0x6b6c6e);
    techo(7.1, 8.9, z + 0.1, z + 1.5, 16.02, 'vidrio', 0x5d6a72);
  }
}
