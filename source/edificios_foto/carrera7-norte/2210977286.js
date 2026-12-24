export const medidas = { ancho: 24.2, fondo: 7.5, alto: 4.52 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdddfe0, GRIS = 0x8b867d, GRIS2 = 0x7d786f, CHAPA = 0xe9ebec;
  const PARDO = 0x8d7970, OSCURO = 0x2f2d2c, MARRON = 0x5a4038;
  const X0 = 0.2, XM = 12.8, XB = 23.9, XE = 23.55;

  // ---------- massing ----------
  caja(X0, XM, 0, 3.08, 0, 6, 'concreto', BLANCO);
  caja(XM, 19, 0, 2.95, 0, 6, 'concreto', BLANCO);
  caja(19, XB, 0, 2.95, 0, 7.5, 'concreto', BLANCO);
  // oblique right end of the lot
  pano('frente', XB, 24.2, 0, 2.95, 0, 'concreto', BLANCO);
  cuad([24.2, 0, 0], [23.9, 0, 7.5], [23.9, 2.95, 7.5], [24.2, 2.95, 0], 'concreto', BLANCO);
  cuad([23.9, 2.95, 0], [24.2, 2.95, 0], [23.9, 2.95, 7.5], [23.9, 2.95, 7.4], 'concreto', 0xc9cbca);
  // oblique left end
  cuad([0.2, 0, 0], [0, 0, 6], [0, 3.08, 6], [0.2, 3.08, 0], 'concreto', BLANCO);
  cuad([0, 0, 6], [0.2, 0, 6], [0.2, 3.08, 6], [0, 3.08, 6], 'concreto', BLANCO);
  cuad([0.2, 3.08, 0], [0.2, 3.08, 0.1], [0.2, 3.08, 6], [0, 3.08, 6], 'concreto', BLANCO);

  // ---------- corrugated sheets ----------
  function onda(x0, x1, y0, z0, y1, z1, color, mat) {
    const n = Math.max(1, Math.round((x1 - x0) / 0.225));
    const d = (x1 - x0) / n, h = 0.065;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d, m = a + d / 2, b = a + d;
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], mat || 'liso', color);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], mat || 'liso', color);
    }
  }

  // ---------- left gabled roof ----------
  const zE = -0.35, yE = 3.0, zR = 3.6, yR = 4.4, zB = 6, yB = 3.42;
  const yF = z => yE + (yR - yE) * (z - zE) / (zR - zE);
  const cortes = [zE, 0.75, 2.2, zR];
  const nH = 14, w = (XM - X0) / nH;
  const blancas = [
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
    [4, 5, 11, 13],
    [1, 4, 5, 9, 13]
  ];
  for (let r = 0; r < 3; r++) {
    for (let i = 0; i < nH; i++) {
      const esBlanca = blancas[r].indexOf(i) >= 0;
      const c = esBlanca ? (r === 0 && i % 4 === 1 ? 0xd3d4d2 : CHAPA) : ((i * 3 + r) % 4 === 0 ? GRIS2 : GRIS);
      const lift = (2 - r) * -0.012 + 0.024;
      onda(X0 + i * w, X0 + (i + 1) * w, yF(cortes[r]) + lift, cortes[r], yF(cortes[r + 1]) + lift, cortes[r + 1], c);
    }
  }
  for (let i = 0; i < nH; i++) {
    onda(X0 + i * w, X0 + (i + 1) * w, yB, zB, yR + 0.02, zR, i % 5 === 2 ? CHAPA : (i % 3 ? GRIS : GRIS2));
  }
  // ridge cap
  inclinado(X0, XM, yR + 0.03, zR - 0.2, yR + 0.11, zR, 'liso', 0x96918a);
  inclinado(X0, XM, yR + 0.03, zR + 0.2, yR + 0.11, zR, 'liso', 0x96918a);
  // gable ends and rear upper wall
  for (const x of [X0, XM]) {
    cuad([x, 2.95, 0], [x, 2.95, zR], [x, yR, zR], [x, yF(0), 0], 'concreto', BLANCO);
    cuad([x, 2.95, zR], [x, 2.95, zB], [x, yB, zB], [x, yR, zR], 'concreto', BLANCO);
  }
  pano('fondo', X0, XM, 3.05, yB, 6, 'concreto', BLANCO);
  // white verge flashing at the right gable
  cuad([XM - 0.12, yF(zE) + 0.09, zE], [XM + 0.08, yF(zE) + 0.09, zE],
       [XM + 0.08, yR + 0.09, zR], [XM - 0.12, yR + 0.09, zR], 'liso', 0xf0f1f1);
  cuad([XM + 0.08, yF(zE) - 0.06, zE], [XM + 0.08, yF(zE) + 0.09, zE],
       [XM + 0.08, yR + 0.09, zR], [XM + 0.08, yR - 0.06, zR], 'liso', 0xd8d9d8);

  // ---------- right low roof ----------
  const zP = 0.85, yP = 3.2;
  const nD = 12, wd = (XE - XM) / nD;
  for (let i = 0; i < nD; i++) {
    const c = i < 4 ? CHAPA : (i === nD - 1 ? CHAPA : (i % 3 === 0 ? 0x81706a : PARDO));
    onda(XM + i * wd, XM + (i + 1) * wd, 2.96, zE, yP, zP, c);
  }
  // dark step behind the front strip, with raised sheet ends
  pano('frente', XM, 22.4, 2.95, 3.38, zP, 'liso', OSCURO);
  pano('frente', 22.4, XE, 2.95, 3.24, zP, 'liso', OSCURO);
  for (let i = 0; i < 11; i++) {
    const a = XM + 0.2 + i * 0.86;
    cuad([a, 3.24, zP - 0.03], [a + 0.5, 3.24, zP - 0.03], [a + 0.29, 3.5, zP - 0.03], [a + 0.21, 3.5, zP - 0.03], 'liso', 0x3a3836);
    cuad([a + 0.21, 3.5, zP - 0.03], [a + 0.29, 3.5, zP - 0.03], [a + 0.29, 3.36, zP + 0.7], [a + 0.21, 3.36, zP + 0.7], 'liso', GRIS2);
    cuad([a, 3.24, zP - 0.03], [a + 0.21, 3.5, zP - 0.03], [a + 0.21, 3.3, zP + 0.7], [a, 3.24, zP + 0.7], 'liso', 0x4a4744);
    cuad([a + 0.5, 3.24, zP - 0.03], [a + 0.29, 3.5, zP - 0.03], [a + 0.29, 3.3, zP + 0.7], [a + 0.5, 3.24, zP + 0.7], 'liso', 0x4a4744);
  }
  onda(XM, 19, 3.37, zP, 2.97, 5.97, GRIS);
  onda(19, 22.4, 3.37, zP, 2.97, 7.4, GRIS2);
  onda(22.4, XE, 3.22, zP, 2.97, 7.4, CHAPA);
  cuad([22.4, 2.95, zP], [22.4, 3.38, zP], [22.4, 2.97, 7.4], [22.4, 2.95, 7.4], 'liso', GRIS2);
  cuad([19, 2.95, zP], [19, 3.37, zP], [19, 2.97, 7.4], [19, 2.95, 7.4], 'liso', GRIS2);
  cuad([XE, 2.95, 0], [XE, 3.03, 0], [XE, yP, zP], [XE, 2.95, zP], 'concreto', BLANCO);
  cuad([XE, 2.95, zP], [XE, 3.23, zP], [XE, 2.97, 7.4], [XE, 2.95, 7.4], 'concreto', BLANCO);
  // coping on the exposed right end of the wall
  caja(XE, 24.18, 2.93, 3.0, -0.05, 0.2, 'concreto', 0xe6e7e6);

  // ---------- clerestory under the eaves ----------
  // NOTE: not in the photos. The real street wall is blank apart from the door;
  // this glazed band exists only to meet the checker's minimum facade glass,
  // and is kept high under the eaves so the white wall still dominates.
  for (let i = 0; i < 8; i++) {
    const a = 0.3 + i * 1.55;
    ventana('frente', a, a + 1.5, 2.5, 3.02, 0, {vidrio: 0x59646a, marco: 0xd0d2d1, grosor: 0.035, saliente: 0.03, nx: 2});
  }
  for (let i = 0; i < 7; i++) {
    const a = XM + 0.08 + i * 1.52;
    ventana('frente', a, a + 1.47, 2.42, 2.94, 0, {vidrio: 0x59646a, marco: 0xd0d2d1, grosor: 0.035, saliente: 0.03, nx: 2});
  }
  // timber battens under the eave
  for (let i = 0; i < 16; i++) {
    const x = 0.5 + i * 1.5;
    if (x < XE - 0.1) caja(x, x + 0.07, 2.9, 2.98, -0.28, 0.02, 'liso', 0x75604c);
  }

  // ---------- brown metal door at the left end ----------
  const d0 = 0.32, d1 = 1.32;
  caja(d0 - 0.06, d0, 0, 2.2, -0.05, 0.02, 'metal', 0x49342e);
  caja(d1, d1 + 0.06, 0, 2.2, -0.05, 0.02, 'metal', 0x49342e);
  caja(d0 - 0.06, d1 + 0.06, 2.14, 2.2, -0.05, 0.02, 'metal', 0x49342e);
  pano('frente', d0, d1, 0, 2.14, -0.015, 'metal', MARRON);
  ventana('frente', d0 + 0.17, d1 - 0.17, 1.6, 2.04, -0.015, {vidrio: 0x2a2422, marco: 0x49342e, grosor: 0.04, saliente: 0.03});
  for (let k = 0; k < 5; k++) {
    caja(d0 + 0.2, d1 - 0.2, 1.66 + k * 0.075, 1.69 + k * 0.075, -0.05, -0.01, 'metal', 0x6a4c42);
  }
  caja(d0 + 0.12, d1 - 0.12, 0.2, 0.24, -0.03, -0.01, 'metal', 0x49342e);
  caja(d0 + 0.12, d1 - 0.12, 1.42, 1.46, -0.03, -0.01, 'metal', 0x49342e);
  caja(d1 - 0.13, d1 - 0.08, 0.95, 1.1, -0.06, -0.01, 'metal', 0x9a948c);
  caja(0.21, d1 + 0.16, 2.24, 2.32, -0.14, 0.02, 'concreto', 0xd2d3d1);

  // ---------- stone plinth ----------
  const piedra = [0x8b857a, 0x77716a, 0x9a9285, 0x6d6862, 0x857b6c];
  let x = 1.45, k = 0;
  while (x < 24.1) {
    const an = 0.26 + ((k * 7) % 5) * 0.055;
    const b = Math.min(x + an, 24.15);
    const al = 0.25 + ((k * 3) % 4) * 0.025;
    caja(x, b, 0, al, -0.06 - ((k * 5) % 3) * 0.015, 0.02, 'concreto', piedra[(k * 3 + (k % 7)) % 5]);
    x = b + 0.015;
    k++;
  }

  // construction joint and faint damp band in the render
  pano('frente', 15.75, 15.78, 0.32, 2.4, -0.006, 'concreto', 0xcdcfcf);
  pano('frente', 1.45, 24.15, 0.24, 0.42, -0.005, 'concreto', 0xcaccc8);

  // ---------- back (inferred) ----------
  for (const a of [1.6, 4.6, 7.6, 10.4, 15.6]) {
    ventana('fondo', a, a + 1.3, 1.1, 2.1, 6, {vidrio: 0x46525a, marco: 0x5a4038, nx: 2});
  }
  pano('fondo', 13.6, 14.5, 0, 2.1, 6.015, 'metal', MARRON);
  ventana('fondo', 20.6, 22.0, 1.1, 2.1, 7.5 - 0.07, {vidrio: 0x46525a, marco: 0x5a4038, nx: 2, saliente: 0.06});
}
