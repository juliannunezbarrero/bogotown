export const medidas = { ancho: 8.1, fondo: 13.7, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x18191c, NEGRO2 = 0x26282c, BLANCO = 0xdcdcd6, ACERO = 0x84898a;
  const AMARILLO = 0xd9a93a, VID = 0x46545a, VIDALTO = 0x8a979b, VIDOSC = 0x2b3439;
  const TECHOV = 0xc9d0d2, LADR = 0x8a4f3c, GRIS = 0x8f8f8a;
  const X = 8.04;            // side glass plane
  const CX = 6.85, CZ = 1.2; // chamfer: (CX,0) -> (X,CZ)
  const BX = 6.9, BZ = 1.2;  // black upper volume, set back behind the gallery
  const Y0 = 0.25, YM = 2.2, YV = 4.1, YT = 4.9, ZF = 13.7;

  // ---------- massing ----------
  caja(0, BX, 0, YT, BZ, ZF, 'liso', 0xc8c8c2);
  caja(0, BX, YT, 5.7, BZ, ZF, 'liso', NEGRO);
  caja(0, 7.05, 5.7, 7.3, 1.05, ZF, 'liso', NEGRO);

  // brick-edged base and planter
  caja(0, CX, 0, Y0, -0.5, BZ, 'ladrillo', LADR);
  caja(CX, X, 0, Y0, CZ, ZF, 'ladrillo', LADR);
  cuad([CX, 0, -0.5], [X, 0, 0.7], [X, Y0, 0.7], [CX, Y0, -0.5], 'ladrillo', LADR);
  cuad([X, 0, 0.7], [X, 0, CZ], [X, Y0, CZ], [X, Y0, 0.7], 'ladrillo', LADR);
  cuad([CX, Y0, -0.5], [X, Y0, 0.7], [X, Y0, CZ], [CX, Y0, CZ], 'ladrillo', LADR);
  techo(0.08, CX - 0.1, -0.4, -0.08, Y0 + 0.01, 'liso', 0x4d5a34);

  // party walls closing the gallery ends
  caja(0, 0.12, Y0, YV, 0.02, BZ, 'liso', BLANCO);
  cuad([0, YV, 0], [0, YV, BZ], [0, YT, BZ], [0, (YV + YT) / 2, BZ / 2], 'liso', BLANCO);
  caja(BX, X, Y0, YV, ZF - 0.15, ZF, 'liso', BLANCO);
  cuad([X, YV, ZF], [BX, YV, ZF], [BX, YT, ZF], [(BX + X) / 2, (YV + YT) / 2, ZF], 'liso', BLANCO);

  // ---------- front glass gallery ----------
  const fx = [0.04, 0.55, 2.65, 4.75, CX];
  for (let i = 0; i < fx.length - 1; i++) {
    const a = fx[i], b = fx[i + 1];
    pano('frente', a, b, Y0, YM, 0, 'vidrio', VID);
    pano('frente', a, b, YM, YV, 0, 'vidrio', VIDALTO);
  }
  // dark first-floor openings seen on the white inner wall
  pano('frente', 1.5, 2.6, 2.95, 3.95, -0.012, 'vidrio', VIDOSC);
  pano('frente', 2.7, 4.7, 2.95, 3.95, -0.012, 'vidrio', VIDOSC);
  pano('frente', 4.8, 6.2, 2.95, 3.95, -0.012, 'vidrio', VIDOSC);
  // white columns behind the glazing line
  pano('frente', 1.05, 1.42, Y0, YV, -0.018, 'liso', BLANCO);
  pano('frente', 6.32, 6.76, Y0, YV, -0.018, 'liso', BLANCO);

  for (const f of fx) caja(f - 0.04, f + 0.04, Y0, YV, -0.07, 0.03, 'metal', ACERO);
  caja(0, CX, Y0, Y0 + 0.1, -0.06, 0.03, 'metal', ACERO);
  caja(0, CX, YM - 0.04, YM + 0.04, -0.06, 0.03, 'metal', ACERO);
  caja(0, CX, YV - 0.05, YV + 0.05, -0.08, 0.03, 'metal', ACERO);

  // yellow / white chequered frieze over the middle rail
  const nq = 30, wq = (CX - 0.1) / nq;
  pano('frente', 0.05, CX - 0.05, 2.26, 2.5, -0.024, 'liso', BLANCO);
  for (let i = 0; i < nq; i++) {
    const j = i % 2, a = 0.05 + i * wq;
    pano('frente', a, a + wq, 2.26 + j * 0.12, 2.38 + j * 0.12, -0.032, 'liso', AMARILLO);
  }
  aviso('frente', 2.95, 4.35, 2.54, 2.82, -0.03, 'CHEVROLET', {fondo: 0xdcdcd6, tinta: 0xb98a22});

  // sloped glazed roof of the front gallery
  inclinado(0, CX, YV, 0, YT, BZ, 'vidrio', TECHOV);
  cuad([CX, YV, 0], [BX, YV, 0.05], [BX, YT, BZ], [CX, YT, BZ], 'vidrio', TECHOV);
  for (const f of fx) {
    cuad([f - 0.035, YV + 0.04, 0], [f + 0.035, YV + 0.04, 0],
         [f + 0.035, YT + 0.04, BZ], [f - 0.035, YT + 0.04, BZ], 'metal', ACERO);
  }
  caja(0, BX + 0.05, YT - 0.03, YT + 0.07, BZ - 0.06, BZ, 'metal', ACERO);

  // ---------- chamfered corner ----------
  const P = (t, y, o) => [CX + (X - CX) * t + o * 0.71, y, CZ * t - o * 0.71];
  const banda = (t0, t1, y0, y1, o, m, c) =>
    cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), m, c);
  banda(0, 1, Y0, YM, 0, 'vidrio', VID);
  banda(0, 1, YM, YV, 0, 'vidrio', VIDALTO);
  banda(0, 1, Y0, Y0 + 0.1, 0.03, 'metal', ACERO);
  banda(0, 1, YM - 0.04, YM + 0.04, 0.03, 'metal', ACERO);
  banda(0, 1, YV - 0.05, YV + 0.05, 0.03, 'metal', ACERO);
  for (let i = 0; i < 8; i++) {
    banda(i / 8, (i + 1) / 8, 2.26, 2.5, 0.015, 'liso', i % 2 ? BLANCO : AMARILLO);
  }
  for (let i = 1; i < 3; i++) {
    const c = P(i / 3, 0, 0);
    caja(c[0] - 0.03, c[0] + 0.03, Y0, YV, c[2] - 0.03, c[2] + 0.03, 'metal', ACERO);
    // rafters converging on the corner of the black volume
    cuad([c[0] - 0.025, YV + 0.03, c[2] - 0.025], [c[0] + 0.025, YV + 0.03, c[2] + 0.025],
         [BX + 0.02, YT + 0.03, BZ], [BX, YT + 0.03, BZ - 0.02], 'metal', ACERO);
  }
  cuad([CX, YV, 0], [(CX + X) / 2, YV, CZ / 2], [X, YV, CZ], [BX, YT, BZ], 'vidrio', TECHOV);

  // ---------- right side glass gallery (side street) ----------
  const nb = 6, z1 = ZF - 0.15, dz = (z1 - CZ) / nb;
  for (let i = 0; i < nb; i++) {
    const a = CZ + i * dz, b = a + dz;
    pano('der', a, b, Y0, YM, X, 'vidrio', VID);
    pano('der', a, b, YM, YV, X, 'vidrio', VIDALTO);
    pano('der', a + 0.5, b - 0.12, 2.95, 3.95, X + 0.01, 'vidrio', VIDOSC);
    if (i % 2 === 0) pano('der', a + 0.08, a + 0.44, Y0, YV, X + 0.016, 'liso', BLANCO);
  }
  for (let i = 0; i <= nb; i++) {
    const c = CZ + i * dz;
    caja(X - 0.03, X + 0.06, Y0, YV, c - 0.04, c + 0.04, 'metal', ACERO);
    cuad([X, YV + 0.04, c - 0.035], [X, YV + 0.04, c + 0.035],
         [BX, YT + 0.04, c + 0.035], [BX, YT + 0.04, c - 0.035], 'metal', ACERO);
  }
  caja(X - 0.03, X + 0.05, Y0, Y0 + 0.1, CZ, ZF, 'metal', ACERO);
  caja(X - 0.03, X + 0.05, YM - 0.04, YM + 0.04, CZ, ZF, 'metal', ACERO);
  caja(X - 0.03, X + 0.06, YV - 0.05, YV + 0.05, CZ, ZF, 'metal', ACERO);
  cuad([X, YV, CZ], [X, YV, ZF], [BX, YT, ZF], [BX, YT, BZ], 'vidrio', TECHOV);
  caja(BX, BX + 0.06, YT - 0.03, YT + 0.07, BZ, ZF, 'metal', ACERO);

  const ns = 54, ws = (z1 - CZ) / ns;
  pano('der', CZ, z1, 2.26, 2.5, X + 0.022, 'liso', BLANCO);
  for (let i = 0; i < ns; i++) {
    const j = i % 2, a = CZ + i * ws;
    pano('der', a, a + ws, 2.26 + j * 0.12, 2.38 + j * 0.12, X + 0.03, 'liso', AMARILLO);
  }
  // glazed double door in the side gallery
  const dA = CZ + 3 * dz + 0.15;
  ventana('der', dA, dA + 1.75, Y0, 2.15, X,
    {vidrio: VIDOSC, marco: 0x5c6162, grosor: 0.07, saliente: 0.05, nx: 2, ny: 1});

  // ---------- black fascia ----------
  // black and white chequered strip on the front
  const nc = 36, wc = 7.05 / nc;
  for (let i = 0; i < nc; i++) {
    const j = i % 2, a = i * wc;
    pano('frente', a, a + wc, 5.74 + j * 0.13, 5.87 + j * 0.13, 1.035, 'liso', 0xe4e4de);
  }
  caja(0, 7.07, 6.0, 6.04, 1.01, 1.05, 'metal', 0xa9acab);
  // cladding joints
  for (let k = 0; k < 4; k++) {
    const y = 6.3 + k * 0.3;
    pano('frente', 0, 7.05, y, y + 0.02, 1.04, 'liso', NEGRO2);
  }
  // yellow double line on the side street fascia
  pano('der', 1.05, 9.7, 5.92, 6.04, 7.062, 'liso', AMARILLO);
  pano('der', 1.05, 9.7, 5.76, 5.83, 7.062, 'liso', AMARILLO);
  // signs on the side street
  aviso('der', 1.9, 6.3, 6.2, 7.3, 7.075, 'AUTOS 67', {fondo: NEGRO, tinta: 0xd8d6cc});
  aviso('der', 10.0, 13.4, 6.55, 7.3, 7.075, 'TATIANAUTOS', {fondo: NEGRO, tinta: 0xc8402f});
  aviso('der', 10.0, 13.4, 5.8, 6.55, 7.075, 'USADOS', {fondo: NEGRO, tinta: 0xe6e6e2});

  // ---------- parapet and roof ----------
  caja(0, 7.05, 7.3, 7.7, 1.05, 1.23, 'liso', NEGRO);
  caja(6.87, 7.05, 7.3, 7.7, 1.23, ZF, 'liso', NEGRO);
  caja(0, 0.18, 7.3, 7.7, 1.23, ZF, 'liso', NEGRO);
  caja(0.18, 6.87, 7.3, 7.7, ZF - 0.18, ZF, 'liso', NEGRO);
  caja(0, 7.08, 7.7, 7.75, 1.02, 1.25, 'metal', NEGRO2);
  caja(6.85, 7.08, 7.7, 7.75, 1.25, ZF, 'metal', NEGRO2);
  techo(0.18, 6.87, 1.23, ZF - 0.18, 7.32, 'concreto', GRIS);
  for (let i = 1; i < 6; i++) {
    const z = 1.23 + i * 2.05;
    caja(0.18, 6.87, 7.3, 7.37, z - 0.04, z + 0.04, 'metal', 0x747877);
  }

  // ---------- back: plain party wall with small service windows ----------
  pano('fondo', 0, BX, 0, YT, ZF, 'concreto', 0xa6a49c);
  for (let i = 0; i < 3; i++) {
    const a = 0.9 + i * 2.05;
    ventana('fondo', a, a + 1.1, 3.0, 3.8, ZF - 0.05,
      {vidrio: VIDOSC, marco: ACERO, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
  }
}
