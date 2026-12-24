export const medidas = { ancho: 22.7, fondo: 20.5, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb87d5e, LADOSC = 0x8a5a45, CON = 0x858471, CONOSC = 0x66655a;
  const NEG = 0x26272b, PANEL = 0x3b3c40, ZOC = 0x595650, VID = 0x8698a5, VIDC = 0xc9d2d5, VIDO = 0x56636d;
  const X0 = 5.0, X1 = 22.5, ZF = 19.3;

  // box projecting d metres outwards from a wall plane
  const sal = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p + 0.02, y0, y1, a0, a1, mat, col);
    else caja(p - 0.02, p + d, y0, y1, a0, a1, mat, col);
  };

  // ---------- MASSING ----------
  caja(X0, 22.0, 0, 4.2, 0.5, ZF, 'ladrillo', LAD);          // recessed ground floor
  caja(X0, X1, 4.2, 14.2, 0, ZF, 'ladrillo', LAD);           // upper floors
  caja(17.5, 20.1, 0, 15.6, ZF - 0.1, 20.2, 'ladrillo', LAD); // rear stair volume
  caja(0.2, X0 + 0.05, 0, 5.3, 1.2, 18.9, 'ladrillo', LAD);  // left annex
  caja(0.2, X0, 5.3, 5.4, 1.15, 18.95, 'concreto', CONOSC);

  // slab edge between ground floor and upper floors
  caja(X0, 22.65, 4.05, 4.25, -0.13, ZF + 0.1, 'concreto', CON);
  // parapet edge
  caja(X0, 22.55, 14.18, 14.27, -0.05, ZF + 0.05, 'concreto', CONOSC);

  // ---------- GROUND FLOOR, FRONT ----------
  caja(X0, 22.05, 0.93, 1.05, 0.38, 0.52, 'concreto', CON);
  pano('frente', X0 + 0.05, 21.95, 0.7, 0.93, 0.48, 'liso', 0x25221f);
  for (let i = 0; i < 5; i++) {
    const x = 5.1 + i * 4.15;
    caja(x, x + 0.28, 0.65, 0.94, 0.4, 0.52, 'concreto', 0xb9b6aa);
  }
  const tira = (a0, a1) => {
    ventana('frente', a0, a1, 2.95, 4.0, 0.5, {vidrio: VIDO, marco: NEG, grosor: 0.1, saliente: 0.08, nx: 7, ny: 1});
    pano('frente', a0 + 0.08, a1 - 0.08, 3.2, 3.26, 0.42, 'metal', NEG);
  };
  tira(5.7, 9.3);
  tira(13.9, 17.9);
  const mirador = (a0, a1, vid, rejas) => {
    caja(a0, a1, 1.3, 4.05, 0.12, 0.52, 'liso', ZOC);
    caja(a0 - 0.04, a1 + 0.04, 1.25, 1.33, 0.06, 0.52, 'metal', NEG);
    caja(a0 - 0.02, a1 + 0.02, 2.33, 2.41, 0.06, 0.52, 'metal', NEG);
    ventana('frente', a0 + 0.03, a0 + 0.36, 2.41, 4.0, 0.12, {vidrio: VIDO, marco: NEG, grosor: 0.07});
    ventana('frente', a1 - 0.36, a1 - 0.03, 2.41, 4.0, 0.12, {vidrio: VIDO, marco: NEG, grosor: 0.07});
    ventana('frente', a0 + 0.36, a1 - 0.36, 2.41, 4.0, 0.12, {vidrio: vid, marco: NEG, grosor: 0.08, nx: rejas ? 6 : 1, ny: rejas ? 5 : 1});
    ventana('izq', 0.15, 0.48, 2.41, 4.0, a0, {vidrio: VIDO, marco: NEG, grosor: 0.05, saliente: 0.03});
    ventana('der', 0.15, 0.48, 2.41, 4.0, a1, {vidrio: VIDO, marco: NEG, grosor: 0.05, saliente: 0.03});
  };
  mirador(9.6, 13.4, 0x91a4a4, true);
  mirador(18.2, 21.95, 0x8fa9ae, false);

  // ---------- LEFT ANNEX ----------
  ventana('frente', 0.5, 4.75, 2.5, 4.05, 1.2, {vidrio: 0xc3cbc8, marco: 0x4a4a46, nx: 7, ny: 3});
  sal('frente', 0.2, 4.98, 4.05, 4.2, 1.2, 0.08, 'concreto', CON);
  sal('frente', 0.4, 4.85, 2.38, 2.5, 1.2, 0.08, 'concreto', CON);
  caja(3.3, 4.3, 5.35, 7.0, 3.2, 4.0, 'ladrillo', LAD);
  caja(3.2, 4.4, 7.0, 7.1, 3.1, 4.1, 'concreto', CONOSC);
  caja(3.5, 4.1, 7.1, 7.35, 3.35, 3.85, 'metal', 0x3a3632);
  ventana('fondo', 1.0, 4.2, 2.0, 3.8, 18.9, {vidrio: VID, marco: NEG, nx: 3});

  // ---------- UPPER FLOORS ----------
  const pisos = [5.55, 8.4, 11.25];
  const H = 1.6;

  // standard window: large pane, narrow casement, concrete lintel and sill
  const hueco = (cara, a0, a1, y, p, vid, rejas, hojaIni) => {
    const h = 0.5;
    const g0 = hojaIni ? a0 + h : a0, g1 = hojaIni ? a1 : a1 - h;
    const c0 = hojaIni ? a0 : a1 - h, c1 = hojaIni ? a0 + h : a1;
    ventana(cara, g0, g1, y, y + H, p, {vidrio: vid, marco: NEG, nx: rejas ? 7 : 1, ny: rejas ? 4 : 1});
    ventana(cara, c0, c1, y, y + H, p, {vidrio: VIDO, marco: NEG, grosor: 0.09, ny: 2});
    sal(cara, a0 - 0.1, a1 + 0.1, y - 0.17, y, p, 0.18, 'concreto', CON);
    sal(cara, a0 - 0.05, a1 + 0.05, y + H, y + H + 0.13, p, 0.12, 'concreto', CON);
  };

  const B0 = 9.8, B1 = 18.4, P0 = 13.1, P1 = 15.1, BZ = -0.42;
  const vIzq = [VIDO, VIDC, 0xa3b0b5];
  const vDer = [0x6d6257, 0xd3d8d8, 0xc4cfd3];
  pisos.forEach((y, k) => {
    hueco('frente', 5.15, 7.25, y, 0, [0x66727a, VIDC, VID][k], k === 0, false);
    hueco('frente', 20.5, 22.35, y, 0, [VIDO, VIDC, VID][k], k === 0, true);

    // projecting central bay
    caja(B0, B1, y - 0.1, y + H, BZ, 0.02, 'liso', PANEL);
    caja(B0 - 0.15, B1 + 0.15, y - 0.24, y - 0.04, BZ - 0.2, 0.02, 'concreto', CON);
    caja(B0 - 0.06, B1 + 0.06, y + H, y + H + 0.2, BZ - 0.14, 0.02, 'concreto', CON);
    // shaded brick band above the lintel
    pano('frente', B0, B1, y + H + 0.2, y + H + (k < 2 ? 0.98 : 0.24), -0.015, 'ladrillo', LADOSC);
    ventana('frente', B0, P0, y - 0.04, y + H, BZ, {vidrio: vIzq[k], marco: 0x55585a, grosor: 0.05, nx: k === 1 ? 2 : 1});
    ventana('frente', P1, B1, y - 0.04, y + H, BZ, {vidrio: vDer[k], marco: 0x55585a, grosor: 0.05, nx: 2});
    ventana('izq', BZ + 0.02, -0.02, y - 0.04, y + H, B0, {vidrio: VID, marco: 0x55585a, grosor: 0.04, saliente: 0.03});
    ventana('der', BZ + 0.02, -0.02, y - 0.04, y + H, B1, {vidrio: VID, marco: 0x55585a, grosor: 0.04, saliente: 0.03});
    // vertical boards of the dark centre panel
    for (let i = 0; i <= 10; i++) {
      const x = P0 + 0.06 + i * (P1 - P0 - 0.15) / 10;
      caja(x, x + 0.03, y - 0.04, y + H, BZ - 0.025, BZ + 0.01, 'metal', 0x2b2c30);
    }
    if (k === 2) {
      ventana('frente', 14.72, P1, y - 0.04, y + H, BZ, {vidrio: VIDO, marco: 0x4b4038, grosor: 0.06});
    }
  });

  // sloped soffit under the lowest bay
  const yb = pisos[0] - 0.24, zb = BZ - 0.15;
  const s0 = B0 - 0.12, s1 = B1 + 0.12;
  caja(s0, s1, yb - 0.3, yb, zb, 0.02, 'concreto', CONOSC);
  cuad([s0, yb - 0.3, zb], [s1, yb - 0.3, zb], [s1, yb - 0.72, 0], [s0, yb - 0.72, 0], 'concreto', CONOSC);
  cuad([s0, yb - 0.3, zb], [s0, yb - 0.3, 0], [s0, yb - 0.72, 0], [s0, yb - 0.5, zb / 2], 'concreto', CONOSC);
  cuad([s1, yb - 0.3, zb], [s1, yb - 0.3, 0], [s1, yb - 0.72, 0], [s1, yb - 0.5, zb / 2], 'concreto', CONOSC);

  // downpipe
  caja(20.12, 20.19, 4.2, 14.2, -0.06, 0.02, 'metal', 0xb79a86);

  // ---------- SIDES AND BACK ----------
  pisos.forEach((y, k) => {
    // left side: small balconies above the annex
    [[3.0, 6.0], [11.5, 14.5]].forEach(([a, b]) => {
      caja(4.2, X0 + 0.02, y - 0.12, y + 0.05, a, b, 'concreto', CON);
      baranda('izq', a + 0.05, b - 0.05, y + 0.05, 4.27, {alto: 0.9, color: 0xd5d5cf, cada: 0.2});
      baranda('frente', 4.27, X0, y + 0.05, a + 0.05, {alto: 0.9, color: 0xd5d5cf, cada: 0.2});
      baranda('fondo', 4.27, X0, y + 0.05, b - 0.05, {alto: 0.9, color: 0xd5d5cf, cada: 0.2});
      ventana('izq', a + 0.3, b - 0.3, y + 0.05, y + 2.0, X0, {vidrio: VID, marco: NEG, nx: 2});
    });
    hueco('izq', 7.7, 9.8, y, X0, VIDO, false, false);
    hueco('izq', 16.0, 18.2, y, X0, VID, false, false);
    // right side
    hueco('der', 0.8, 2.9, y, X1, VID, k === 0, true);
    hueco('der', 5.0, 8.0, y, X1, VIDC, false, true);
    hueco('der', 10.8, 13.8, y, X1, VID, false, false);
    hueco('der', 16.0, 18.2, y, X1, VIDO, false, false);
    // back
    hueco('fondo', 5.8, 8.4, y, ZF, VID, false, false);
    hueco('fondo', 9.6, 12.6, y, ZF, VIDC, false, false);
    hueco('fondo', 13.8, 16.6, y, ZF, VID, false, true);
    hueco('fondo', 20.5, 22.1, y, ZF, VIDO, false, true);
    ventana('fondo', 18.3, 19.3, y + 0.7, y + 1.8, 20.2, {vidrio: VIDO, marco: NEG, ny: 2});
  });
  // right side ground floor with entrance
  ventana('der', 1.2, 4.6, 2.95, 4.0, 22.0, {vidrio: VIDO, marco: NEG, nx: 5});
  ventana('der', 5.6, 7.6, 2.4, 4.0, 22.0, {vidrio: VID, marco: NEG, nx: 3});
  caja(21.95, 22.5, 0, 1.0, 8.4, 11.6, 'ladrillo', LADOSC);
  ventana('der', 8.8, 11.2, 1.0, 3.6, 22.0, {vidrio: VIDO, marco: NEG, grosor: 0.1, nx: 3});
  sal('der', 8.5, 11.5, 3.65, 3.85, 22.0, 0.6, 'concreto', CON);
  ventana('der', 13.0, 17.5, 2.95, 4.0, 22.0, {vidrio: VIDO, marco: NEG, nx: 6});
  // back ground floor
  ventana('fondo', 6.0, 10.0, 2.0, 3.8, ZF, {vidrio: VID, marco: NEG, nx: 4});
  ventana('fondo', 11.5, 16.5, 2.0, 3.8, ZF, {vidrio: VID, marco: NEG, nx: 5});
  pano('fondo', 18.2, 19.3, 0, 2.2, 20.22, 'metal', PANEL);

  // ---------- GLAZED PENTHOUSE ----------
  const T0 = X0 + 0.1, T1 = X1 - 0.1, YG = 15.42, YT = 16.0, ZC = 3.0;
  caja(T0, T1, 14.2, YG, 0.25, ZC + 0.05, 'liso', 0x4a4c50);
  caja(T0, T1, 14.2, YT, ZC, ZF - 0.2, 'ladrillo', LAD);
  const n = 16, paso = (T1 - T0) / n;
  for (let i = 0; i < n; i++) {
    const a = T0 + i * paso;
    ventana('frente', a, a + paso, 14.27, YG, 0.25, {vidrio: i % 3 === 1 ? 0x5a656c : 0x74828c, marco: i === 8 || i === 10 ? 0x8d6a50 : 0x35343a, grosor: 0.045});
  }
  // sloping glass roof of the gallery
  inclinado(T0, T1, YG + 0.08, 0.12, YT + 0.04, ZC, 'vidrio', 0x5d6a73);
  [T0, T1].forEach(x => cuad([x, YG - 0.02, 0.2], [x, YG - 0.02, ZC], [x, YT, ZC], [x, YG + 0.08, 0.2], 'vidrio', VIDO));
  for (let i = 0; i <= n; i++) {
    const a = Math.min(T0 + i * paso, T1 - 0.06);
    cuad([a, YG + 0.1, 0.12], [a + 0.06, YG + 0.1, 0.12], [a + 0.06, YT + 0.06, ZC], [a, YT + 0.06, ZC], 'metal', 0x4b3a34);
  }
  caja(X0, X1, YG, YG + 0.12, 0.08, 0.28, 'metal', 0x5b4038);
  aviso('frente', 14.95, 15.85, 14.85, 15.22, 0.17, '315 785 4415', {fondo: 0xf0f0ec, tinta: 0x30353c});

  ventana('izq', 0.35, 2.9, 14.3, 15.38, T0, {vidrio: VIDO, marco: NEG, nx: 3});
  ventana('der', 0.35, 2.9, 14.3, 15.38, T1, {vidrio: VIDO, marco: NEG, nx: 3});
  [[4, 8], [10, 14]].forEach(([a, b]) => {
    ventana('izq', a, b, 14.35, 15.6, T0, {vidrio: VID, marco: NEG, nx: 4});
    ventana('der', a, b, 14.35, 15.6, T1, {vidrio: VID, marco: NEG, nx: 4});
  });
  ventana('fondo', 6, 11, 14.35, 15.6, ZF - 0.2, {vidrio: VID, marco: NEG, nx: 5});
  ventana('fondo', 12, 17, 14.35, 15.6, ZF - 0.2, {vidrio: VID, marco: NEG, nx: 5});
  caja(X0 + 0.02, X1 - 0.02, YT, YT + 0.1, ZC, ZF - 0.1, 'concreto', 0x74706a);
  caja(17.45, 20.15, 15.6, 15.72, ZF - 0.12, 20.25, 'concreto', CONOSC);

  // ---------- CHIMNEYS ----------
  const chim = (a0, a1, z0, z1, top, abierta) => {
    if (abierta) {
      caja(a0, a1, YT, top - 0.75, z0, z1, 'ladrillo', LAD);
      caja(a0 + 0.15, a1 - 0.15, top - 0.75, top - 0.35, z0 + 0.15, z1 - 0.15, 'liso', 0x2a2523);
      [[a0, z0], [a1 - 0.2, z0], [a0, z1 - 0.2], [a1 - 0.2, z1 - 0.2]].forEach(([x, z]) =>
        caja(x, x + 0.2, top - 0.75, top - 0.35, z, z + 0.2, 'ladrillo', LAD));
      caja(a0 - 0.06, a1 + 0.06, top - 0.35, top, z0 - 0.06, z1 + 0.06, 'ladrillo', LAD);
    } else {
      caja(a0, a1, YT, top - 0.4, z0, z1, 'ladrillo', LAD);
      caja(a0 - 0.07, a1 + 0.07, top - 0.4, top - 0.05, z0 - 0.07, z1 + 0.07, 'ladrillo', LAD);
      caja(a0, a1, top - 0.05, top, z0, z1, 'concreto', CONOSC);
    }
  };
  chim(8.1, 9.9, 4.2, 5.6, 17.8, false);
  chim(11.0, 12.6, 4.0, 5.4, 18.4, false);
  chim(13.0, 14.1, 4.0, 5.2, 18.35, true);
  chim(17.2, 18.8, 5.0, 6.3, 17.6, false);
  chim(12.0, 13.6, 13.0, 14.3, 17.8, false);
}
