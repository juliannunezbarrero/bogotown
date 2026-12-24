export const medidas = { ancho: 26.8, fondo: 9.1, alto: 5.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xcf9a7c, LAD2 = 0xbd8468, CAP = 0xd8b59c, BL = 0xeeeeea;
  const CREMA = 0xe9e4d8, ESTUCO = 0xc9c0b0, TEJA = 0xc4a093, GRIS = 0x9b9a96;
  const VID = 0x4a5a66, H = 2.5, SILL = 0.78;

  // Yard slab, following the lot outline
  caja(0.5, 25.6, 0, 0.08, 2.3, 9.05, 'concreto', 0xa9a597);
  caja(8.0, 14.25, 0, 0.08, 0.15, 2.3, 'concreto', 0xa9a597);

  // Brick street wall with openings filled by white steel grilles
  function reja(a, b, z) {
    const n = Math.round((b - a) / 0.15);
    for (let i = 0; i <= n; i++) {
      const x = a + 0.03 + (b - a - 0.06) * i / n;
      caja(x - 0.025, x + 0.025, SILL, H + 0.12, z - 0.025, z + 0.025, 'metal', BL);
    }
    caja(a, b, SILL + 0.12, SILL + 0.18, z - 0.04, z + 0.04, 'metal', BL);
    caja(a, b, H - 0.22, H - 0.16, z - 0.04, z + 0.04, 'metal', BL);
  }
  function muro(x0, x1, z, huecos) {
    const z1 = z + 0.2;
    caja(x0, x1, 0, SILL, z, z1, 'ladrillo', LAD);
    let x = x0;
    const pilar = (a, b) => {
      caja(a, b, SILL, H, z, z1, 'ladrillo', LAD);
      caja(a, b, H, H + 0.05, z, z1, 'concreto', CAP);
    };
    for (const [a, b] of huecos) {
      pilar(x, a);
      reja(a, b, z + 0.1);
      caja(a, b, SILL, SILL + 0.04, z - 0.03, z1, 'concreto', CAP);
      x = b;
    }
    pilar(x, x1);
    caja(x0, x1, 0, 0.18, z - 0.03, z, 'concreto', 0xb3a594);
  }
  muro(0.56, 7.95, 2.25, [[1.3, 3.4], [5.2, 7.3]]);
  muro(7.95, 14.25, 0.14, [[10.05, 12.15]]);
  muro(14.25, 26.65, 2.25, [[15.3, 17.4], [19.4, 21.5], [23.5, 25.6]]);

  // Short returns joining the advanced stretch
  caja(7.95, 8.15, 0, H, 0.34, 2.45, 'ladrillo', LAD);
  caja(7.95, 8.15, H, H + 0.05, 0.34, 2.45, 'concreto', CAP);
  caja(14.05, 14.25, 0, H, 0.34, 2.45, 'ladrillo', LAD);
  caja(14.05, 14.25, H, H + 0.05, 0.34, 2.45, 'concreto', CAP);

  // Oblique side walls
  const xi = z => 0.5 - (z - 2.1) / 14 + 0.07;
  const xd = z => 26.8 - (z - 2.1) * 1.2 / 7 - 0.07;
  function lateral(f, s, z0, z1, y0, y1, color) {
    const a = f(z0), b = f(z1), t = 0.2 * s;
    cuad([a, y0, z0], [b, y0, z1], [b, y1, z1], [a, y1, z0], 'ladrillo', color);
    cuad([a + t, y0, z0], [b + t, y0, z1], [b + t, y1, z1], [a + t, y1, z0], 'ladrillo', color);
    cuad([a, y1, z0], [b, y1, z1], [b + t, y1, z1], [a + t, y1, z0], 'concreto', CAP);
    cuad([a, y0, z0], [a + t, y0, z0], [a + t, y1, z0], [a, y1, z0], 'ladrillo', color);
    cuad([b, y0, z1], [b + t, y0, z1], [b + t, y1, z1], [b, y1, z1], 'ladrillo', color);
  }
  lateral(xi, 1, 2.25, 3.0, 0, H + 0.15, LAD2);
  lateral(xi, 1, 5.8, 9.03, 0, H, LAD);
  lateral(xd, -1, 2.25, 9.03, 0, H, LAD);

  // White vehicle gate on the side street
  {
    const g = z => xi(z) + 0.08;
    cuad([g(3), 0, 3], [g(5.8), 0, 5.8], [g(5.8), 2.35, 5.8], [g(3), 2.35, 3], 'metal', BL);
    for (let i = 0; i <= 8; i++) {
      const z = 3.04 + i * 0.335;
      caja(g(z) - 0.04, g(z) + 0.03, 0, 2.42, z - 0.025, z + 0.025, 'metal', 0xd9dad8);
    }
  }
  // Rear boundary wall
  caja(0.12, 25.5, 0, H, 8.88, 9.05, 'ladrillo', LAD2);
  caja(0.12, 25.5, H, H + 0.05, 8.88, 9.05, 'concreto', CAP);

  // Main house: low, ridge parallel to the street
  const X0 = 11, X1 = 22, Z0 = 4.1, Z1 = 8.8, ZM = 6.45, E = 3.15, R = 4.5;
  caja(X0, X1, 0, E, Z0, Z1, 'liso', CREMA);
  function hastial(x, color) {
    const ym = (E + R) / 2;
    cuad([x, E, Z0], [x, E, ZM], [x, R, ZM], [x, ym, (Z0 + ZM) / 2], 'concreto', color);
    cuad([x, E, Z1], [x, E, ZM], [x, R, ZM], [x, ym, (Z1 + ZM) / 2], 'concreto', color);
  }
  hastial(X0, CREMA);
  hastial(X1, ESTUCO);
  pano('der', Z0, Z1, 0, E, X1 + 0.015, 'concreto', ESTUCO);
  const m = (R - E) / (ZM - Z0), al = 0.3;
  const RF = R + 0.05, EF = E + 0.05 - m * al;
  cuad([X0, EF, Z0 - al], [X1 + 0.12, EF, Z0 - al], [X1 + 0.12, RF, ZM], [X0, RF, ZM], 'liso', TEJA);
  cuad([X0, E + 0.05, Z1], [X1 + 0.12, E + 0.05, Z1], [X1 + 0.12, RF, ZM], [X0, RF, ZM], 'liso', TEJA);
  caja(X0, X1 + 0.12, EF - 0.1, EF, Z0 - al, Z0 - al + 0.06, 'liso', 0xe2ded5);
  caja(X0, X1 + 0.12, R, R + 0.12, ZM - 0.1, ZM + 0.1, 'liso', 0xa98374);
  // Raised seams of the roof sheets
  for (let i = 1; i < 14; i++) {
    const x = X0 + i * (X1 - X0) / 14;
    cuad([x - 0.03, EF + 0.03, Z0 - al], [x + 0.03, EF + 0.03, Z0 - al],
         [x + 0.03, RF + 0.03, ZM], [x - 0.03, RF + 0.03, ZM], 'liso', 0xae897b);
  }
  // Masonry stack at the end of the ridge
  caja(21.05, 21.85, 3.4, 4.88, 6.7, 7.5, 'concreto', 0xb9ad9c);
  caja(20.97, 21.93, 4.88, 5.0, 6.62, 7.58, 'concreto', 0x9f978a);

  // Main house openings
  for (const a of [11.6, 15.4, 17.5, 19.7]) {
    ventana('frente', a, a + 1.6, 0.95, 2.65, Z0, {vidrio: VID, marco: BL, nx: 3, ny: 2});
    caja(a - 0.08, a + 1.68, 0.85, 0.93, Z0 - 0.1, Z0, 'concreto', 0xd4cec2);
  }
  caja(13.8, 14.75, 0.08, 2.3, Z0 - 0.05, Z0, 'metal', 0xe3e3df);
  ventana('frente', 13.8, 14.75, 2.35, 2.7, Z0, {vidrio: VID, marco: BL});

  // Small wing at the left, gable facing the street
  const W0 = 7.6, W1 = 11, WM = 9.3, WZ = 3.5, WE = 3.0, WR = 4.0;
  caja(W0, W1, 0, WE, WZ, 8.8, 'liso', 0xf0ece3);
  for (const z of [WZ, 8.8]) {
    cuad([W0, WE, z], [WM, WE, z], [WM, WR, z], [(W0 + WM) / 2, (WE + WR) / 2, z], 'liso', 0xf0ece3);
    cuad([W1, WE, z], [WM, WE, z], [WM, WR, z], [(W1 + WM) / 2, (WE + WR) / 2, z], 'liso', 0xf0ece3);
  }
  cuad([W0 - 0.2, WE - 0.07, WZ - 0.25], [WM, WR + 0.05, WZ - 0.25], [WM, WR + 0.05, 8.8], [W0 - 0.2, WE - 0.07, 8.8], 'liso', 0xb98d7e);
  cuad([W1 + 0.1, WE - 0.01, WZ - 0.25], [WM, WR + 0.05, WZ - 0.25], [WM, WR + 0.05, 8.8], [W1 + 0.1, WE - 0.01, 8.8], 'liso', 0xb98d7e);
  ventana('frente', 8.4, 10.2, 1.0, 2.65, WZ, {vidrio: VID, marco: BL, nx: 3, ny: 2});
  ventana('izq', 4.6, 6.0, 1.0, 2.5, W0, {vidrio: VID, marco: BL, nx: 2});
  ventana('izq', 6.8, 8.0, 1.0, 2.5, W0, {vidrio: VID, marco: BL, nx: 2});

  // Low lean-to at the right with a grey corrugated roof
  caja(X1, 25.3, 0, 2.5, 5.2, 8.88, 'concreto', 0xd2cabd);
  cuad([X1, 2.5, 5.2], [X1, 2.9, 8.88], [X1, 2.5, 8.88], [X1, 2.5, 7], 'concreto', ESTUCO);
  cuad([25.3, 2.5, 5.2], [25.3, 2.9, 8.88], [25.3, 2.5, 8.88], [25.3, 2.5, 7], 'concreto', ESTUCO);
  pano('fondo', X1, 25.3, 2.5, 2.9, 8.88, 'concreto', ESTUCO);
  inclinado(X1, 25.35, 2.5, 5.0, 2.93, 8.88, 'metal', GRIS);
  for (let i = 1; i < 8; i++) {
    const x = X1 + i * 0.41;
    inclinado(x - 0.03, x + 0.03, 2.53, 5.0, 2.96, 8.88, 'metal', 0x858580);
  }
  ventana('frente', 22.7, 24.5, 1.0, 2.2, 5.2, {vidrio: VID, marco: BL, nx: 3});
}
