export const medidas = { ancho: 10, fondo: 27.3, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x85868a, GRIS2 = 0x76777b, AMA = 0xf0dc1e, NEGRO = 0x1d1d20,
        VID = 0x25282d, MARCO = 0x111113, TECHO = 0x6d6f72, BORDE = 0x4a4b4e;
  const F = 27.3, XT = 5.6, ZR = 0.6, YB = 15.2, YE = 15.3, YC = 16.2;

  // ---------- Volumes ----------
  // left tower, with recessed ground floor
  caja(0, XT, 3.6, YB, 0, F, 'concreto', GRIS);
  caja(0, XT, 0, 3.6, 0.8, F, 'concreto', GRIS2);
  caja(0, 0.45, 0, 3.6, 0, 0.8, 'concreto', GRIS);
  caja(5.15, XT, 0, 3.6, 0, 0.8, 'concreto', GRIS);
  // right body, set back, with a deep vehicle entrance
  caja(XT, 10, 6.3, YB, ZR, F, 'concreto', GRIS);
  caja(XT, 10, 0, 6.3, 2.8, F, 'liso', 0x2a2a2d);
  caja(9.6, 10, 0, 6.3, ZR, 2.8, 'concreto', GRIS);

  // ---------- Gable ends ----------
  cuad([0, YB, 0], [XT, YB, 0], [XT, YC, 0], [0, YE, 0], 'concreto', GRIS);
  cuad([XT, YB, ZR], [10, YB, ZR], [10, YE, ZR], [XT, YC, ZR], 'concreto', GRIS);
  cuad([XT, YB, 0], [XT, YB, ZR], [XT, YC, ZR], [XT, YC, 0], 'concreto', GRIS);
  cuad([0, YB, F], [XT, YB, F], [XT, YC, F], [0, YE, F], 'concreto', GRIS);
  cuad([XT, YB, F], [10, YB, F], [10, YE, F], [XT, YC, F], 'concreto', GRIS);

  // ---------- Pitched roof, ridge running front to back ----------
  const t = 0.14, z0 = -0.15, z1 = ZR - 0.15;
  cuad([0, YE + t, z0], [XT, YC + t, z0], [XT, YC + t, F], [0, YE + t, F], 'metal', TECHO);
  cuad([XT, YC + t, z1], [10, YE + t, z1], [10, YE + t, F], [XT, YC + t, F], 'metal', TECHO);
  // eave undersides and front edges
  cuad([0, YE, z0], [XT, YC, z0], [XT, YC, 0], [0, YE, 0], 'metal', BORDE);
  cuad([XT, YC, z1], [10, YE, z1], [10, YE, ZR], [XT, YC, ZR], 'metal', BORDE);
  cuad([0, YE, z0], [XT, YC, z0], [XT, YC + t, z0], [0, YE + t, z0], 'metal', BORDE);
  cuad([XT, YC, z1], [10, YE, z1], [10, YE + t, z1], [XT, YC + t, z1], 'metal', BORDE);
  cuad([XT, YC, z0], [XT, YC, z1], [XT, YC + t, z1], [XT, YC + t, z0], 'metal', BORDE);
  cuad([0, YE, F], [XT, YC, F], [XT, YC + t, F], [0, YE + t, F], 'metal', BORDE);
  cuad([XT, YC, F], [10, YE, F], [10, YE + t, F], [XT, YC + t, F], 'metal', BORDE);
  // side strips closing the walls up to the roof
  cuad([0, YB, z0 + 0.15], [0, YB, F], [0, YE + t, F], [0, YE + t, z0 + 0.15], 'concreto', GRIS);
  cuad([10, YB, ZR], [10, YB, F], [10, YE + t, F], [10, YE + t, ZR], 'concreto', GRIS);
  // translucent roof sheets
  const yIzq = x => YE + t + (YC - YE) * x / XT + 0.02;
  const yDer = x => YC + t - (YC - YE) * (x - XT) / (10 - XT) + 0.02;
  for (let k = 0; k < 4; k++) {
    const a = 4 + k * 6, b = a + 1;
    cuad([1, yIzq(1), a], [4.6, yIzq(4.6), a], [4.6, yIzq(4.6), b], [1, yIzq(1), b], 'liso', 0xb9c0c0);
    cuad([6.4, yDer(6.4), a], [9.2, yDer(9.2), a], [9.2, yDer(9.2), b], [6.4, yDer(6.4), b], 'liso', 0xb9c0c0);
  }

  // ---------- Four large bays with projecting yellow frames ----------
  const wx0 = 0.42, wx1 = 5.2, g = 0.15, s = -0.35;
  const bays = [[3.75, 6.45], [7.05, 9.55], [10.15, 12.45], [13.0, 15.05]];
  bays.forEach(([a, b], i) => {
    caja(wx0, wx1, a, a + g, s, 0, 'liso', AMA);
    caja(wx0, wx1, b - g, b, s, 0, 'liso', AMA);
    caja(wx0, wx0 + g, a + g, b - g, s, 0, 'liso', AMA);
    caja(wx1 - g, wx1, a + g, b - g, s, 0, 'liso', AMA);
    const x0 = wx0 + g, x1 = wx1 - g, y0 = a + g, y1 = b - g;
    if (i === 3) {
      // top bay: dark louvred panel
      pano('frente', x0, x1, y0, y1, -0.03, 'metal', 0x252427);
      const n = 9;
      for (let k = 1; k < n; k++) {
        const y = y0 + (y1 - y0) * k / n;
        caja(x0, x1, y - 0.025, y + 0.025, -0.1, 0, 'metal', 0x343337);
      }
    } else {
      ventana('frente', x0, x1, y0, y1, 0, {
        vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.07, nx: 5, ny: 3
      });
    }
  });

  // ---------- Tower ground floor ----------
  caja(0.45, 5.15, 3.1, 3.6, 0.45, 0.8, 'liso', 0xb9babb);
  caja(0.45, 5.15, 2.72, 2.84, 0.6, 0.8, 'metal', 0xc4c5c6);
  ventana('frente', 0.5, 2.0, 0.1, 2.7, 0.8, { vidrio: 0x2b2522, marco: 0x3a2a24, nx: 3, ny: 3 });
  ventana('frente', 2.05, 3.55, 0.05, 2.7, 0.8, { vidrio: 0x2b2522, marco: 0x3a2a24, nx: 2, ny: 1 });
  ventana('frente', 3.6, 5.1, 0.1, 2.7, 0.8, { vidrio: 0x2b2522, marco: 0x3a2a24, nx: 3, ny: 3 });
  aviso('frente', 0.08, 0.38, 2.0, 2.2, -0.02, '121', { fondo: 0x85868a, tinta: 0xf0dc1e });

  // ---------- Yellow wall and painted sign ----------
  pano('frente', XT + 0.02, 10, 6.4, 13.7, ZR - 0.02, 'liso', AMA);
  const zs = ZR - 0.04;
  const linea = (xa, ya, xb, yb, h) =>
    cuad([xa, ya, zs], [xb, yb, zs], [xb, yb + h, zs], [xa, ya + h, zs], 'liso', NEGRO);
  linea(6.2, 12.1, 7.55, 12.85, 0.15);
  linea(7.55, 12.85, 9.3, 12.1, 0.15);
  pano('frente', 6.32, 6.45, 11.85, 12.2, zs, 'liso', NEGRO);
  aviso('frente', 7.65, 8.95, 12.05, 12.38, zs, 'OIKOS', { fondo: AMA, tinta: NEGRO });
  aviso('frente', 6.25, 9.3, 11.2, 12.0, zs - 0.01, 'storage', { fondo: AMA, tinta: NEGRO });
  aviso('frente', 6.25, 9.3, 10.8, 11.15, zs, 'MINIBODEGAS', { fondo: NEGRO, tinta: 0xffffff });
  aviso('frente', 6.05, 9.6, 10.08, 10.72, zs, '333 600 4000', { fondo: AMA, tinta: NEGRO });
  aviso('frente', 6.3, 9.3, 9.8, 10.04, zs, 'WWW.OIKOSSTORAGE.COM', { fondo: AMA, tinta: NEGRO });
  // floodlights on short arms
  [7.4, 9.1].forEach(x => {
    caja(x - 0.03, x + 0.03, 6.95, 7.01, -0.1, ZR, 'metal', NEGRO);
    caja(x - 0.2, x + 0.2, 6.9, 7.12, -0.3, -0.1, 'metal', NEGRO);
  });

  // ---------- Vehicle entrance on the right ----------
  caja(XT, 9.6, 5.5, 6.3, ZR + 0.15, 2.8, 'liso', 0x242427);
  caja(XT, 9.6, 4.1, 4.35, 2.55, 2.8, 'metal', 0x55565a);
  ventana('frente', 5.8, 9.4, 4.4, 5.4, 2.8, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
  pano('frente', 5.8, 8.2, 0.05, 4.05, 2.77, 'metal', 0x3a3a3e);
  for (let k = 1; k < 12; k++) {
    caja(5.8, 8.2, k * 0.33, k * 0.33 + 0.04, 2.73, 2.8, 'metal', 0x4b4b50);
  }
  ventana('frente', 8.4, 9.4, 0.05, 2.6, 2.8, { vidrio: VID, marco: MARCO, nx: 1, ny: 2 });

  // ---------- Black street fence ----------
  const zf = -0.9;
  caja(0, 10, 0, 0.12, zf - 0.06, zf + 0.06, 'concreto', 0x5f6063);
  caja(0, 0.12, 0, 0.12, zf + 0.06, 0, 'concreto', 0x5f6063);
  caja(9.88, 10, 0, 0.12, zf + 0.06, ZR, 'concreto', 0x5f6063);
  baranda('frente', 0.05, 9.95, 0.1, zf, { alto: 3.4, color: NEGRO, cada: 0.16 });
  baranda('izq', zf, 0, 0.1, 0.06, { alto: 3.4, color: NEGRO, cada: 0.18 });
  baranda('der', zf, ZR, 0.1, 9.94, { alto: 3.4, color: NEGRO, cada: 0.18 });
  [0.06, 2.0, 3.6, 5.5, 7.7, 9.94].forEach(x =>
    caja(x - 0.05, x + 0.05, 0, 3.6, zf - 0.05, zf + 0.05, 'metal', NEGRO));
  [0.4, 1.8, 3.0].forEach(y =>
    caja(0.05, 9.95, y, y + 0.05, zf - 0.03, zf + 0.03, 'metal', NEGRO));

  // ---------- Party walls: structural relief ----------
  for (let k = 1; k < 5; k++) {
    const z = k * 5.46;
    pano('izq', z - 0.2, z + 0.2, 0, YB, 0, 'concreto', GRIS2);
    pano('der', z - 0.2, z + 0.2, 0, YB, 10, 'concreto', GRIS2);
  }

  // ---------- Back facade (inferred) ----------
  rejilla(0.6, 9.4, 3.8, 14.8, 3, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, F - 0.07, { vidrio: VID, marco: MARCO, saliente: 0.06, nx: 3, ny: 1 });
    // slim surround keeps the glazing flush with the lot limit
    pano('fondo', a0, a1, y0, y1, F, 'vidrio', VID);
  }, { margenX: 0.5, margenY: 0.8 });
  pano('fondo', 1.0, 4.2, 0, 3.0, F, 'metal', 0x3a3a3e);
  pano('fondo', 6.8, 7.8, 0, 2.3, F, 'metal', 0x3a3a3e);
}
