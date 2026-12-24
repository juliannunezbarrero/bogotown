export const medidas = { ancho: 25.3, fondo: 26.6, alto: 10.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BR2 = 0x96593f, CON = 0xb9b09c, CON2 = 0xa39a87;
  const GL = 0x2b2a2a, MAR = 0x2a2420, NEG = 0x1b1b1d, OSC = 0x171615;
  const zG = 2.0, zF = 1.72, zPB = 5.5;
  const yS = 3.9, yV = 4.9, yT = 9.25, yR = 9.7;

  // ---------- main volumes ----------
  caja(1.02, 24.08, 0, yR, zPB, 26.5, 'ladrillo', BR);
  caja(2.9, 24.4, yS, yT, zG, zPB + 0.1, 'liso', 0x3a332d);
  // recessed brick wall on the left and projecting brick fin
  caja(0.1, 2.9, 0, 9.5, 2.6, 3.6, 'ladrillo', BR);
  caja(0.1, 2.45, 9.5, yR, 2.55, 3.6, 'concreto', CON);
  caja(2.42, 3.0, 0, yT, 1.0, 3.6, 'ladrillo', BR);
  // brick pier at the right end
  caja(24.4, 25.2, 0, yT, 1.75, 3.0, 'ladrillo', BR);

  // oblique party walls following the lot
  cuad([0.1, 0, 2.6], [1.0, 0, 26.5], [1.0, yR, 26.5], [0.1, yR, 2.6], 'ladrillo', BR);
  cuad([25.2, 0, 1.75], [24.09, 0, 26.5], [24.09, yR, 26.5], [25.2, yR, 1.75], 'ladrillo', BR);

  // ---------- roof ----------
  caja(2.42, 25.2, yT, yR, zF, 3.0, 'concreto', CON);
  caja(2.42, 3.0, yT, yR, 0.95, zF, 'concreto', CON);
  cuad([0.1, yR + 0.01, 2.6], [25.2, yR + 0.01, 2.6], [24.09, yR + 0.01, 26.5], [1.0, yR + 0.01, 26.5], 'concreto', 0x8d877b);
  caja(10, 14, yR, 10.3, 18, 22, 'ladrillo', BR2);
  techo(10, 14, 18, 22, 10.3, 'concreto', CON2);

  // ---------- fascia, lettering and soffit ----------
  caja(3.0, 24.4, yS, yV, zF, zG + 0.1, 'concreto', CON);
  caja(3.0, 24.4, yV - 0.08, yV, zF - 0.02, zG, 'concreto', 0xc9c1ae);
  cuad([3.0, yS - 0.01, zF], [24.4, yS - 0.01, zF], [24.4, yS - 0.01, zPB], [3.0, yS - 0.01, zPB], 'liso', 0x8b8272);
  aviso('frente', 10.1, 13.4, 4.2, 4.65, zF - 0.03, 'EDIFICIO DEL RETIRO', {fondo: CON, tinta: 0x4a4238});
  caja(9.75, 9.88, 4.25, 4.55, zF - 0.02, zF + 0.02, 'metal', NEG);
  caja(13.62, 13.75, 4.25, 4.55, zF - 0.02, zF + 0.02, 'metal', NEG);

  // ---------- two-storey dark curtain wall: 18 modules ----------
  const n = 18, gx0 = 3.0, gx1 = 24.4, w = (gx1 - gx0) / n;
  for (let i = 0; i < n; i++) {
    const a = gx0 + i * w, b = a + w;
    const v1 = i % 5 === 2 ? 0x3c3a37 : GL;
    const v2 = i % 4 === 1 ? 0x37332f : 0x262526;
    ventana('frente', a, b, yV, 6.8, zG, {vidrio: v1, marco: MAR, grosor: 0.05, saliente: 0.06});
    // slab edge seen through the glass
    pano('frente', a + 0.04, b - 0.04, 6.86, 7.42, zG - 0.02, 'vidrio', i % 3 === 0 ? 0x62574a : 0x564b3f);
    ventana('frente', a, b, 7.42, yT, zG, {vidrio: v2, marco: MAR, grosor: 0.05, saliente: 0.06});
  }
  for (let i = 0; i <= n; i++) {
    const c = Math.min(gx1 - 0.04, Math.max(gx0 + 0.04, gx0 + i * w));
    caja(c - 0.035, c + 0.035, yV, yT, zG - 0.13, zG, 'metal', MAR);
  }
  caja(gx0, gx1, 6.8, 6.87, zG - 0.1, zG, 'metal', MAR);

  // ---------- semi-basement and raised ground floor ----------
  const lados = [[3.0, 9.4], [14.0, 24.4]];
  for (const [a, b] of lados) {
    caja(a, b, 0, 1.5, 3.7, zPB, 'liso', OSC);
    caja(a, b, 1.45, 2.05, 2.9, zPB, 'concreto', CON2);
    techo(a, b, 2.9, zPB, 2.06, 'concreto', 0x8f8778);
    const m = Math.round((b - a) / 1.6), s = (b - a) / m;
    for (let i = 0; i < m; i++) {
      ventana('frente', a + i * s, a + (i + 1) * s, 2.1, 3.85, zPB,
        {vidrio: 0x33302d, marco: MAR, grosor: 0.07, ny: 2});
    }
    // vertical grille of the parking level
    for (let x = a + 0.4; x < b - 0.1; x += 0.4) {
      caja(x - 0.02, x + 0.02, 0, 1.45, 3.6, 3.7, 'metal', 0x35322f);
    }
  }
  // columns
  for (const c of [5.6, 9.4, 14.0, 19.4]) {
    caja(c - 0.2, c + 0.2, 0, yS, 2.4, 2.95, 'concreto', 0x8f7f6c);
  }

  // ---------- entrance: brick ramp between brick parapets ----------
  inclinado(9.6, 13.8, 0.03, 2.0, 2.05, 5.0, 'ladrillo', 0xb0745a);
  caja(9.6, 13.8, 0, 2.05, 5.0, zPB, 'ladrillo', BR2);
  techo(9.6, 13.8, 5.0, zPB, 2.06, 'ladrillo', 0xb0745a);
  for (const x of [9.45, 13.75]) {
    const x2 = x + 0.2;
    cuad([x, 0, 2.0], [x, 0, zPB], [x, 2.9, zPB], [x, 1.1, 2.0], 'ladrillo', BR);
    cuad([x2, 0, 2.0], [x2, 0, zPB], [x2, 2.9, zPB], [x2, 1.1, 2.0], 'ladrillo', BR);
    cuad([x, 1.1, 2.0], [x2, 1.1, 2.0], [x2, 2.9, zPB], [x, 2.9, zPB], 'concreto', CON2);
    pano('frente', x, x2, 0, 1.1, 2.0, 'ladrillo', BR);
    // globe lamps on posts
    for (const z of [2.12, 3.3]) {
      const xm = x + 0.1;
      caja(xm - 0.03, xm + 0.03, 0.9, 3.0, z - 0.03, z + 0.03, 'metal', NEG);
      caja(xm - 0.16, xm + 0.16, 3.04, 3.28, z - 0.1, z + 0.1, 'liso', 0xf3f0e6);
      caja(xm - 0.1, xm + 0.1, 2.98, 3.34, z - 0.16, z + 0.16, 'liso', 0xf3f0e6);
    }
  }
  ventana('frente', 9.7, 10.9, 2.08, 3.85, zPB, {vidrio: 0x33302d, marco: MAR});
  ventana('frente', 10.9, 12.5, 2.08, 3.85, zPB, {vidrio: 0x46413b, marco: 0x4a3a2c, grosor: 0.1, nx: 2});
  ventana('frente', 12.5, 13.7, 2.08, 3.85, zPB, {vidrio: 0x33302d, marco: MAR});
  // brick planter to the left of the ramp
  caja(8.0, 9.45, 0, 1.75, 2.3, 2.95, 'ladrillo', BR);
  caja(8.1, 9.4, 1.75, 2.15, 2.4, 2.85, 'liso', 0x5e7040);

  // ---------- black steel fence and gate ----------
  const zR = 1.8;
  baranda('frente', 0.15, 2.42, 0, zR, {alto: 2.4, color: NEG, cada: 0.17});
  baranda('frente', 3.0, 9.4, 0, zR, {alto: 2.4, color: NEG, cada: 0.17});
  baranda('frente', 9.5, 13.9, 0, zR, {alto: 2.3, color: NEG, cada: 0.17});
  baranda('frente', 14.0, 24.4, 0, zR, {alto: 2.4, color: NEG, cada: 0.17});
  for (const x of [0.2, 3.1, 6.2, 9.4, 11.7, 14.0, 17.4, 20.9, 24.3]) {
    caja(x - 0.06, x + 0.06, 0, 2.5, zR - 0.06, zR + 0.06, 'metal', NEG);
  }
  for (const [a, b] of [[0.15, 2.42], [3.0, 24.4]]) {
    caja(a, b, 0.12, 0.18, zR - 0.025, zR + 0.025, 'metal', NEG);
    caja(a, b, 2.1, 2.15, zR - 0.025, zR + 0.025, 'metal', NEG);
  }

  // ---------- back facade (inferred) ----------
  const zB = 26.5;
  for (const [y0, y1] of [[2.3, 3.7], [5.1, 6.6], [7.6, 9.0]]) {
    rejilla(1.8, 23.3, y0, y1, 8, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, zB, {vidrio: 0x34383a, marco: MAR, nx: 2});
    }, {margenX: 0.35, margenY: 0});
  }
  for (const y of [3.95, 6.85, 9.4]) {
    caja(1.02, 24.08, y, y + 0.28, zB - 0.05, zB + 0.05, 'concreto', CON);
  }
}
