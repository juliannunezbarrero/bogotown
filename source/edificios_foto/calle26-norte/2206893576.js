export const medidas = { ancho: 79.5, fondo: 115.7, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const DARK = 0x37383c, DARK2 = 0x2a2b2f, WHITE = 0xd3d5d1, EDGE = 0xc6c8c2, SOFFIT = 0x73766f;
  const GLASS = 0x5b6771, GLASSD = 0x3d464e, FR = 0xdcdedc, FD = 0x2c2d31, GREY = 0x8b8e8b;
  const XL = 9.3, XR = 67, B = (XR - XL) / 12, F = 2.2, ZB = 16, ZB0 = 12.5;
  const X = k => XL + k * B;
  const XBOX = 22.9;            // end of the projecting glazed box on the left
  const D0 = 28.4, D1 = 43.3;   // central dark block
  const E0 = 33.3;              // start of the recessed entrance

  // box attached to a wall plane, projecting d outwards
  function sobre(cara, a0, a1, y0, y1, p, d, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.05, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.05, p + d, mat, col);
    else if (cara === 'der') caja(p - 0.05, p + d, y0, y1, a0, a1, mat, col);
    else caja(p - d, p + 0.05, y0, y1, a0, a1, mat, col);
  }

  // ---------- MASSING ----------
  // left end, stepped back at the rear to follow the lot
  caja(9.6, X(1), 0, 2.7, 3.4, ZB0, 'liso', DARK2);
  caja(9.6, X(1), 2.7, 7.1, F, ZB0, 'liso', DARK);
  caja(9.6, X(1), 7.1, 9.5, F, ZB0, 'liso', WHITE);
  caja(X(1), XBOX, 0, 2.7, 3.4, ZB, 'liso', DARK2);
  caja(X(1), XBOX, 2.7, 7.1, F, ZB, 'liso', WHITE);
  caja(X(1), XBOX, 7.1, 9.5, F, ZB, 'liso', WHITE);
  // white link
  caja(XBOX, D0, 0, 9.5, F, ZB, 'liso', WHITE);
  // central block core
  caja(D0, E0, 0, 9.5, F, ZB, 'liso', WHITE);
  caja(E0, D1, 0, 3.0, 4.2, ZB, 'liso', DARK2);
  caja(E0, D1, 3.0, 9.5, F, ZB, 'liso', WHITE);
  // right wing
  caja(D1, XR, 0, 9.5, F, ZB, 'liso', WHITE);

  // ---------- ROOF ----------
  const RL = 8.15, RR = 67.98, RF = 0.45, RB = 17, RB0 = 13.1;
  caja(RL, 13.2, 9.5, 9.9, RF, RB0, 'concreto', EDGE);
  caja(13.2, RR, 9.5, 9.9, RF, RB, 'concreto', EDGE);
  cuad([RL, 9.49, RF], [13.2, 9.49, RF], [13.2, 9.49, RB0], [RL, 9.49, RB0], 'liso', SOFFIT);
  cuad([13.2, 9.49, RF], [RR, 9.49, RF], [RR, 9.49, RB], [13.2, 9.49, RB], 'liso', SOFFIT);
  techo(RL + 0.35, 13.2, RF + 0.35, RB0 - 0.35, 9.93, 'concreto', 0x9a9c98);
  techo(13.2, RR - 0.35, RF + 0.35, RB - 0.35, 9.93, 'concreto', 0x9a9c98);
  // roof plant and aerials
  caja(36, 41, 9.88, 11.1, 10.5, 14, 'concreto', 0xb4b6b1);
  caja(50, 51.6, 9.88, 10.6, 11, 12.4, 'metal', 0x9da1a3);
  caja(53, 54.6, 9.88, 10.6, 11, 12.4, 'metal', 0x9da1a3);
  [[48.2, 8, 11.6], [48.8, 8, 11.8], [49.4, 8, 11.5], [57.3, 7, 12.6], [57.7, 7, 12.0]].forEach(m =>
    caja(m[0], m[0] + 0.07, 9.88, m[2], m[1], m[1] + 0.07, 'metal', 0x8d9194));
  caja(48.2, 49.47, 11.1, 11.17, 8, 8.07, 'metal', 0x8d9194);

  // ---------- LEFT END WALL (dark) ----------
  caja(XL, 9.9, 0, 7.4, 1.0, ZB0, 'liso', DARK);
  for (let i = 0; i < 3; i++){
    const a = F + 0.25 + i * 3.37;
    ventana('izq', a, a + 3.05, 7.6, 9.35, 9.6, {vidrio: GLASS, marco: FD, nx: 3});
    sobre('izq', a + 3.08, a + 3.34, 7.4, 9.5, 9.6, 0.14, 'liso', WHITE);
  }
  ventana('izq', 8.6, 10.0, 4.3, 5.9, XL, {vidrio: GLASS, marco: FR, ny: 2});
  ventana('izq', 8.6, 10.0, 1.0, 2.6, XL, {vidrio: GLASS, marco: FR, ny: 2});

  // ---------- LEFT PROJECTING GLAZED BOX ----------
  caja(9.9, XBOX, 2.7, 7.1, 1.0, F + 0.05, 'liso', DARK);
  cuad([9.9, 2.69, 1.0], [XBOX, 2.69, 1.0], [XBOX, 2.69, 3.4], [9.9, 2.69, 3.4], 'liso', DARK2);
  caja(9.9, XBOX, 7.1, 7.5, 0.85, F + 0.05, 'liso', WHITE);
  const pw = (XBOX - 0.15 - 10.05) / 7;
  for (let i = 0; i < 7; i++){
    const a = 10.05 + i * pw, abre = i === 1 || i === 3 || i === 5;
    ventana('frente', a, a + pw, 4.4, 6.5, 1.0, {vidrio: abre ? 0x6b7780 : GLASS, marco: abre ? FR : FD, grosor: abre ? 0.08 : 0.04});
    if (abre) ventana('frente', a + 0.1, a + pw - 0.1, 4.48, 4.98, 0.97, {vidrio: 0x7d8991, marco: FR, grosor: 0.06});
  }
  // recessed ground floor under the box
  for (let i = 0; i < 4; i++){
    const a = 10.2 + i * 3.15;
    ventana('frente', a, a + 2.8, 0.35, 2.5, 3.4, {vidrio: GLASSD, marco: FD, nx: 3});
  }
  caja(XBOX - 0.35, XBOX, 0, 2.7, 1.3, 3.45, 'liso', DARK);

  // ---------- THIRD FLOOR, LEFT HALF ----------
  for (let k = 0; k < 4; k++){
    const a = Math.max(X(k), 9.6) + 0.35, b = Math.min(X(k + 1), D0) - 0.3;
    ventana('frente', a, b, 7.6, 9.35, F, {vidrio: GLASS, marco: FD, nx: 3});
    if (k > 0){
      sobre('frente', X(k) - 0.14, X(k) + 0.14, 7.1, 9.5, F, 0.35, 'liso', DARK2);
    }
  }
  sobre('frente', 9.6, 9.9, 7.4, 9.5, F, 0.2, 'liso', WHITE);

  // ---------- WHITE LINK ----------
  sobre('frente', XBOX, D0, 7.1, 7.5, F, 0.55, 'liso', WHITE);
  sobre('frente', XBOX, D0, 6.95, 7.1, F, 0.03, 'liso', DARK2);
  for (let i = 0; i < 4; i++){
    const w = (D0 - XBOX) / 4, a = XBOX + i * w;
    ventana('frente', a + 0.12, a + w - 0.12, 4.5, 6.2, F, {vidrio: GLASS, marco: i % 2 ? FR : FD});
    ventana('frente', a + 0.12, a + w - 0.12, 1.3, 3.0, F, {vidrio: GLASSD, marco: FD});
    if (i > 0) sobre('frente', a - 0.05, a + 0.05, 0, 6.95, F, 0.22, 'liso', DARK2);
  }

  // ---------- CENTRAL DARK BLOCK ----------
  caja(D0, D1, 3.0, 7.55, 1.55, F + 0.05, 'liso', DARK);
  caja(D0, E0, 0, 3.0, 1.55, F + 0.05, 'liso', DARK);
  caja(D0 + 0.9, D0 + 0.94, 0, 3.0, 1.52, 1.6, 'liso', DARK2);
  for (let k = 4; k < 7; k++){
    ventana('frente', X(k) + 0.4, X(k + 1) - 0.3, 7.62, 9.35, F, {vidrio: GLASS, marco: FD, nx: 3});
    sobre('frente', X(k) - 0.14, X(k) + 0.14, 7.5, 9.5, F, 0.4, 'liso', DARK2);
    const g0 = X(k) + 0.32, paso = (B - 0.5) / 5;
    for (let i = 0; i < 5; i++){
      const a = g0 + i * paso, abre = (i + k) % 2 === 0;
      ventana('frente', a, a + paso - 0.16, 4.2, 5.98, 1.55, {vidrio: abre ? 0x6b7780 : GLASS, marco: abre ? FR : FD, grosor: 0.06});
      if (abre) ventana('frente', a + 0.07, a + paso - 0.23, 4.27, 4.75, 1.52, {vidrio: 0x7d8991, marco: FR, grosor: 0.05});
    }
  }
  sobre('frente', X(7) - 0.14, X(7) + 0.14, 7.5, 9.5, F, 0.4, 'liso', DARK2);

  // entrance: recessed glazing under the big white canopy
  cuad([E0, 2.99, 1.5], [D1, 2.99, 1.5], [D1, 2.99, 4.2], [E0, 2.99, 4.2], 'liso', GREY);
  ventana('frente', E0 + 0.3, 36.2, 0.3, 2.8, 4.2, {vidrio: GLASSD, marco: FD, nx: 3});
  ventana('frente', 36.5, 39.7, 0.05, 2.8, 4.2, {vidrio: GLASS, marco: FR, nx: 4});
  ventana('frente', 40.0, D1 - 0.3, 0.3, 2.8, 4.2, {vidrio: GLASSD, marco: FD, nx: 3});
  caja(D1 - 0.3, D1, 0, 3.0, 1.55, 4.25, 'liso', DARK);
  caja(E0 - 0.1, D1 + 0.3, 3.0, 3.42, -1.45, 1.6, 'liso', WHITE);
  caja(E0 + 0.15, D1 + 0.05, 2.88, 3.0, -1.2, 1.6, 'liso', GREY);
  cuad([E0 + 0.15, 2.87, -1.2], [D1 + 0.05, 2.87, -1.2], [D1 + 0.05, 2.87, 1.6], [E0 + 0.15, 2.87, 1.6], 'liso', GREY);
  [E0 + 0.9, 38.2, D1 - 0.8].forEach(x => caja(x, x + 0.14, 0, 2.9, -0.7, -0.56, 'metal', DARK2));

  // ---------- MODULAR WHITE FACADE (right wing, right side, back) ----------
  function modulo(cara, a0, a1, p, n, detalle){
    // third floor
    ventana(cara, a0 + 0.28, a1 - 0.28, 7.65, 9.3, p, {vidrio: GLASS, marco: FD, nx: 3});
    // projecting white sill beam and its shadow gap
    sobre(cara, a0 + 0.16, a1 - 0.16, 7.15, 7.55, p, detalle ? 0.55 : 0.25, 'liso', WHITE);
    sobre(cara, a0 + 0.16, a1 - 0.16, 6.98, 7.15, p, 0.03, 'liso', DARK2);
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++){
      const a = a0 + i * w + 0.12, b = a0 + (i + 1) * w - 0.12, abre = i % 2 === 1;
      ventana(cara, a, b, 4.5, 6.2, p, {vidrio: GLASSD, marco: abre ? FR : FD, grosor: 0.06});
      if (abre && detalle){
        const q = cara === 'frente' ? p - 0.03 : p + 0.03;
        ventana(cara, a + 0.06, b - 0.06, 4.56, 5.0, q, {vidrio: 0x74808a, marco: FR, grosor: 0.05});
      }
      ventana(cara, a, b, 1.3, 3.1, p, {vidrio: GLASSD, marco: FD, grosor: 0.06});
      if (i > 0) sobre(cara, a - 0.17, a - 0.07, 0, 6.98, p, 0.24, 'liso', DARK2);
    }
  }
  function columna(cara, a, p){
    sobre(cara, a - 0.16, a + 0.16, 0, 9.5, p, 0.45, 'liso', DARK2);
  }

  // right wing, main facade
  for (let k = 7; k < 12; k++){
    modulo('frente', k === 7 ? D1 : X(k), X(k + 1), F, 4, true);
    if (k > 7) columna('frente', X(k), F);
  }
  columna('frente', XR - 0.16, F);
  // white corbels under the roof slab
  [X(4), X(10)].forEach(x => caja(x - 0.17, x + 0.17, 9.1, 9.5, 0.6, F + 0.05, 'liso', WHITE));

  // right side
  const zs = (ZB - F) / 3;
  for (let i = 0; i < 3; i++){
    modulo('der', F + i * zs, F + (i + 1) * zs, XR, 4, true);
    if (i > 0) columna('der', F + i * zs, XR);
  }
  columna('der', F + 0.16, XR);
  columna('der', ZB - 0.16, XR);

  // back
  for (let k = 1; k < 12; k++){
    modulo('fondo', X(k), X(k + 1), ZB, 3, false);
    columna('fondo', k === 1 ? X(1) + 0.16 : X(k), ZB);
  }
  columna('fondo', XR - 0.16, ZB);
  // rear of the stepped left end
  ventana('fondo', 10.2, X(1) - 0.3, 7.65, 9.3, ZB0, {vidrio: GLASS, marco: FD, nx: 3});
  ventana('fondo', 10.2, X(1) - 0.3, 4.4, 6.2, ZB0, {vidrio: GLASS, marco: FD, nx: 3});
  ventana('fondo', 11.2, 12.8, 0.05, 2.4, ZB0, {vidrio: GLASSD, marco: FD, nx: 2});
  ventana('izq', 13.1, 15.4, 7.65, 9.3, X(1), {vidrio: GLASS, marco: FD, nx: 2});

  // ---------- REAR VOLUMES (inferred from the cadastre, lower than the front block) ----------
  // two-storey body with a projecting roof slab
  function cuerpo(x0, x1, z0, z1, h){
    caja(x0, x1, 0, h, z0, z1, 'liso', WHITE);
    caja(x0 - 0.3, x1 + 0.3, h, h + 0.35, z0 - 0.3, z1 + 0.3, 'concreto', EDGE);
    techo(x0, x1, z0, z1, h + 0.38, 'concreto', 0x9a9c98);
  }
  // framed windows on both storeys, with dark piers between bays
  function hileras(cara, a0, a1, p, n, h){
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++){
      const a = a0 + i * w;
      ventana(cara, a + 0.35, a + w - 0.35, 1.0, 2.8, p, {vidrio: GLASSD, marco: FD, nx: 3});
      ventana(cara, a + 0.35, a + w - 0.35, 4.1, 5.8, p, {vidrio: GLASS, marco: FD, nx: 3});
      if (i > 0) sobre(cara, a - 0.14, a + 0.14, 0, h, p, 0.2, 'liso', DARK2);
    }
  }
  // cheap glazing strips for the faces around the inner courtyard
  function franjas(cara, a0, a1, p){
    pano(cara, a0, a1, 1.0, 2.8, p, 'vidrio', GLASSD);
    pano(cara, a0, a1, 4.1, 5.7, p, 'vidrio', GLASS);
  }

  // spine joining the front block to the rear buildings
  const S0 = X(6) + 0.5, S1 = X(8) - 0.5;
  caja(S0, S1, 0, 6.1, ZB - 0.05, 50.05, 'liso', WHITE);
  caja(S0 - 0.3, S1 + 0.3, 6.1, 6.45, ZB - 0.05, 50.05, 'concreto', EDGE);
  techo(S0, S1, ZB + 0.6, 49.6, 6.48, 'concreto', 0x9a9c98);
  franjas('izq', 18, 48.5, S0 - 0.03);
  franjas('der', 18, 48.5, S1 + 0.03);
  for (let i = 1; i < 6; i++){
    const z = 18 + i * 30.5 / 6;
    sobre('izq', z - 0.14, z + 0.14, 0, 6.1, S0, 0.2, 'liso', DARK2);
    sobre('der', z - 0.14, z + 0.14, 0, 6.1, S1, 0.2, 'liso', DARK2);
  }

  // front and back bars of the rear complex
  cuerpo(3.6, 78.9, 50, 64, 6.4);
  cuerpo(3.6, 77.5, 100, 114.9, 6.4);
  // side wings closing the courtyard
  cuerpo(3.6, 15, 63.9, 100.1, 6.0);
  cuerpo(66, 77.5, 63.9, 100.1, 6.0);

  hileras('frente', 3.6, 78.9, 50, 8, 6.4);
  hileras('fondo', 3.6, 77.5, 114.9, 8, 6.4);
  hileras('izq', 50, 64, 3.6, 2, 6.4);
  hileras('der', 50, 64, 78.9, 2, 6.4);
  hileras('izq', 100, 114.9, 3.6, 2, 6.4);
  hileras('der', 100, 114.9, 77.5, 2, 6.4);

  franjas('izq', 65, 99, 3.57);
  franjas('der', 65, 99, 77.53);
  franjas('der', 65, 99, 15.03);
  franjas('izq', 65, 99, 65.97);
  franjas('fondo', 16, 65, 64.03);
  franjas('frente', 16, 65, 99.97);
  for (let i = 1; i < 6; i++){
    const z = 65 + i * 34 / 6;
    sobre('izq', z - 0.14, z + 0.14, 0, 6.0, 3.6, 0.2, 'liso', DARK2);
    sobre('der', z - 0.14, z + 0.14, 0, 6.0, 77.5, 0.2, 'liso', DARK2);
  }
}
