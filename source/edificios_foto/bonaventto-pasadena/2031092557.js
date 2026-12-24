export const medidas = { ancho: 24.1, fondo: 23.1, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa2664b, BRD = 0x8a4f3a, BRS = 0x965a43;
  const CREMA = 0xb9ad9b, CREMA2 = 0xa89c8a, MARCO = 0x5b5142, PIEDRA = 0xb5a488;
  const ROOF = 0x8b8680, OSC = 0x3f4a50, CLARO = 0xb9c0be, MEDIO = 0x88949a;
  const SOF = 3.0, PISO = 3.03, ZG = 1.2, ZR = 0.3, TECHO = 15.6;

  // ---------- Main volumes ----------
  caja(0.1, 24.0, 0, SOF, 2.0, 10.25, 'ladrillo', BR);
  caja(0.1, 24.0, SOF, TECHO, ZR, 10.25, 'ladrillo', BR);
  caja(3.15, 20.95, 0, TECHO, 10.25, 13.95, 'ladrillo', BR);
  caja(0.1, 24.0, 0, TECHO, 13.95, 22.95, 'ladrillo', BR);

  // Ground floor front wall, open at the entrance and the garage
  caja(0.1, 5.1, 0, SOF, ZG, 2.0, 'ladrillo', BR);
  caja(8.0, 10.8, 0, SOF, ZG, 2.0, 'ladrillo', BR);
  caja(14.3, 23.3, 0, SOF, ZG, 2.0, 'ladrillo', BR);

  // Shallow projecting bays of the upper floors
  caja(0.1, 4.95, SOF, 15.75, 0, ZR, 'ladrillo', BR);
  caja(8.1, 15.15, SOF, 16.0, 0, ZR, 'ladrillo', BR);
  caja(18.2, 23.3, SOF, 15.75, 0, ZR, 'ladrillo', BR);

  // Right-hand pilaster, running down to the ground
  caja(23.3, 24.0, 0, 17.0, 0, 1.3, 'ladrillo', BR);
  caja(23.3, 24.0, 0, SOF, 1.3, 2.0, 'ladrillo', BR);
  caja(23.7, 24.0, TECHO, 16.4, 1.3, 3.6, 'ladrillo', BR);
  caja(23.27, 24.03, 17.0, 17.08, 0, 1.33, 'concreto', CREMA2);

  // Soffits under the overhang
  const soffit = (a, b, z) => cuad([a, SOF, z], [b, SOF, z], [b, SOF, 2.0], [a, SOF, 2.0], 'concreto', 0x7d6a5c);
  soffit(0.1, 4.95, 0);
  soffit(4.95, 8.1, ZR);
  soffit(8.1, 15.15, 0);
  soffit(15.15, 18.2, ZR);
  soffit(18.2, 23.3, 0);

  // Soldier course along the lower edge of the overhang
  const banda = (a, b, z) => caja(a, b, SOF, SOF + 0.24, z - 0.03, z, 'ladrillo', BRD);
  banda(0.1, 4.95, 0);
  banda(4.95, 8.1, ZR);
  banda(8.1, 15.15, 0);
  banda(15.15, 18.2, ZR);
  banda(18.2, 23.3, 0);

  // ---------- Cornices and parapets ----------
  const cornisa = (a, b, y, z) => {
    caja(a, b, y - 0.02, y + 0.2, z - 0.1, z + 0.3, 'concreto', CREMA2);
    caja(Math.max(0, a - 0.06), b + 0.06, y + 0.2, y + 0.42, z - 0.2, z + 0.32, 'concreto', CREMA);
  };
  caja(4.95, 8.1, TECHO, 15.65, ZR, ZR + 0.3, 'ladrillo', BR);
  caja(15.15, 18.2, TECHO, 15.65, ZR, ZR + 0.3, 'ladrillo', BR);
  caja(0.1, 4.95, TECHO, 15.75, ZR, ZR + 0.25, 'ladrillo', BR);
  caja(18.2, 23.3, TECHO, 15.75, ZR, ZR + 0.25, 'ladrillo', BR);
  caja(8.1, 15.15, TECHO, 16.0, ZR, ZR + 0.25, 'ladrillo', BR);
  cornisa(0.1, 4.95, 15.75, 0);
  cornisa(5.02, 8.03, 15.65, ZR);
  cornisa(8.1, 15.15, 16.0, 0);
  cornisa(15.22, 18.13, 15.65, ZR);
  cornisa(18.2, 23.23, 15.75, 0);

  const murete = (x0, x1, z0, z1) => {
    caja(x0, x1, TECHO, 16.05, z0, z1, 'ladrillo', BR);
    caja(x0, x1, 16.05, 16.13, z0, z1, 'concreto', CREMA2);
  };
  murete(0.1, 0.3, 0.6, 10.25);
  murete(23.8, 24.0, 3.6, 10.25);
  murete(0.3, 3.15, 10.05, 10.25);
  murete(20.95, 23.8, 10.05, 10.25);
  murete(3.15, 3.35, 10.25, 13.95);
  murete(20.75, 20.95, 10.25, 13.95);
  murete(0.3, 3.15, 13.95, 14.15);
  murete(20.95, 23.8, 13.95, 14.15);
  murete(0.1, 0.3, 13.95, 22.95);
  murete(23.8, 24.0, 13.95, 22.95);
  murete(0.3, 23.8, 22.75, 22.95);

  // ---------- Roof ----------
  techo(0.3, 23.7, 0.7, 10.05, TECHO + 0.02, 'concreto', ROOF);
  techo(3.35, 20.75, 10.05, 14.15, TECHO + 0.02, 'concreto', ROOF);
  techo(0.3, 23.8, 14.15, 22.75, TECHO + 0.02, 'concreto', ROOF);

  // Set-back rooftop rooms with clerestory windows
  const atico = (a, b) => {
    caja(a, b, TECHO, 17.65, 0.9, 5.2, 'concreto', CREMA);
    caja(a - 0.1, b + 0.1, 17.65, 17.85, 0.75, 5.3, 'concreto', CREMA2);
    ventana('frente', a + 0.35, b - 0.2, 16.35, 17.5, 0.9, {vidrio: OSC, marco: MARCO, nx: 4, ny: 1});
    ventana('fondo', a + 0.6, b - 0.6, 16.4, 17.4, 5.2, {vidrio: MEDIO, marco: MARCO, nx: 2});
  };
  atico(0.6, 3.4);
  atico(20.3, 23.1);
  // Stair and lift head
  caja(10.0, 14.2, TECHO, 17.95, 10.6, 14.0, 'ladrillo', BR);
  caja(9.9, 14.3, 17.95, 18.12, 10.5, 14.1, 'concreto', CREMA2);
  pano('fondo', 11.5, 12.4, TECHO + 0.05, 17.65, 14.02, 'metal', 0x5a5a58);

  // ---------- Upper-floor windows ----------
  const dintel = (a, b, y0, y1, z) => {
    caja(a - 0.08, b + 0.08, y1 + 0.02, y1 + 0.27, z - 0.025, z, 'ladrillo', BRD);
    caja(a - 0.08, b + 0.08, y0 - 0.15, y0 - 0.01, z - 0.08, z, 'ladrillo', BRD);
  };
  const ventanal = (a, b, y0, y1, z, vid, barra) => {
    ventana('frente', a, b, y0, y1, z, {vidrio: vid, marco: MARCO, grosor: 0.07, saliente: 0.06});
    const w = b - a, m1 = a + w * 0.16, m2 = b - w * 0.16;
    caja(m1 - 0.035, m1 + 0.035, y0 + 0.04, y1 - 0.04, z - 0.055, z, 'metal', MARCO);
    caja(m2 - 0.035, m2 + 0.035, y0 + 0.04, y1 - 0.04, z - 0.055, z, 'metal', MARCO);
    if (barra) caja(a + 0.04, b - 0.04, y0 + 0.26, y0 + 0.31, z - 0.05, z, 'metal', MARCO);
    else caja((a + b) / 2 - 0.015, (a + b) / 2 + 0.015, y0 + 0.05, y1 - 0.05, z - 0.035, z, 'metal', 0x82796a);
    dintel(a, b, y0, y1, z);
  };
  // x0, x1, wall plane, low bar, glass colour by floor (2nd to 5th)
  const cols = [
    [0.35, 2.55, 0, false, [MEDIO, CLARO, CLARO, MEDIO]],
    [5.4, 7.85, ZR, false, [MEDIO, CLARO, CLARO, OSC]],
    [8.4, 11.1, 0, true, [0x6f6a5c, CLARO, CLARO, OSC]],
    [12.1, 14.8, 0, true, [CLARO, 0xc3c5c0, MEDIO, 0x59646c]],
    [15.6, 17.9, ZR, false, [CLARO, 0xb0b5b4, MEDIO, 0x59646c]],
    [20.4, 23.05, 0, false, [0xc3c5c0, CLARO, CLARO, 0x93a3a6]]
  ];
  for (let j = 0; j < 4; j++) {
    const y0 = 4.2 + j * PISO, y1 = y0 + 1.75;
    for (const c of cols) ventanal(c[0], c[1], y0, y1, c[2], c[4][j], c[3]);
    // Small bathroom windows with an open sash
    const s0 = y0 + 1.1, s1 = y1 - 0.02;
    ventana('frente', 3.1, 4.3, s0, s1, 0, {vidrio: OSC, marco: MARCO, grosor: 0.05});
    caja(3.5, 3.55, s0, s1, -0.055, 0, 'metal', MARCO);
    cuad([3.52, s0 + 0.03, -0.05], [3.28, s0 + 0.03, -0.3], [3.28, s1 - 0.03, -0.3], [3.52, s1 - 0.03, -0.05], 'vidrio', OSC);
    dintel(3.1, 4.3, s0, s1, 0);
    ventana('frente', 18.75, 19.9, s0, s1, 0, {vidrio: OSC, marco: MARCO, grosor: 0.05});
    caja(19.5, 19.55, s0, s1, -0.055, 0, 'metal', MARCO);
    cuad([19.52, s0 + 0.03, -0.05], [19.76, s0 + 0.03, -0.3], [19.76, s1 - 0.03, -0.3], [19.52, s1 - 0.03, -0.05], 'vidrio', OSC);
    dintel(18.75, 19.9, s0, s1, 0);
  }

  // ---------- Building name ----------
  aviso('frente', 5.9, 7.2, 3.76, 3.95, ZR - 0.03, 'EDIFICIO', {fondo: BRS, tinta: 0x2b2526});
  aviso('frente', 5.15, 7.95, 3.48, 3.76, ZR - 0.03, 'PASADENA REAL', {fondo: BRS, tinta: 0x2b2526});
  aviso('frente', 5.4, 7.6, 3.27, 3.48, ZR - 0.03, 'CRA 51 N 104B-28', {fondo: BRS, tinta: 0x2b2526});

  // ---------- Ground floor ----------
  const baja = (a, b, vid) => {
    ventana('frente', a, b, 1.2, 2.9, ZG, {vidrio: vid, marco: MARCO});
    const w = b - a;
    for (const t of [0.24, 0.76]) {
      const m = a + w * t;
      caja(m - 0.03, m + 0.03, 1.24, 2.86, ZG - 0.055, ZG, 'metal', MARCO);
    }
    caja(a - 0.08, b + 0.08, 1.04, 1.19, ZG - 0.08, ZG, 'ladrillo', BRD);
  };
  baja(1.5, 4.0, MEDIO);
  baja(8.6, 10.35, 0x7b8583);
  baja(16.1, 17.45, 0x8b979a);

  // Entrance: stone jamb, step and frameless glass doors
  caja(5.1, 5.7, 0, SOF, ZG - 0.05, 2.0, 'concreto', PIEDRA);
  caja(5.7, 8.0, 0, 0.18, ZG, 2.0, 'concreto', PIEDRA);
  ventana('frente', 5.72, 7.98, 0.18, 2.92, 1.97, {vidrio: 0x66756f, marco: 0x6f7471, grosor: 0.05, nx: 3});
  caja(6.98, 7.02, 1.0, 1.7, 1.84, 1.97, 'metal', 0xc4c6c4);

  // Garage: two brown slatted leaves
  caja(10.8, 14.3, 0, 0.12, ZG, 2.0, 'concreto', 0x85827d);
  pano('frente', 10.8, 14.3, 0.12, SOF, 1.75, 'metal', 0x8a6a55);
  caja(10.8, 14.3, 2.82, SOF, 1.6, 2.0, 'metal', 0x3f271e);
  for (const g of [[10.8, 12.53], [12.57, 14.3]]) {
    caja(g[0], g[0] + 0.09, 0.12, 2.82, 1.62, 2.0, 'metal', 0x452b20);
    caja(g[1] - 0.09, g[1], 0.12, 2.82, 1.62, 2.0, 'metal', 0x452b20);
    for (let k = 0; k < 14; k++) {
      const y = 0.14 + k * 0.192;
      caja(g[0] + 0.09, g[1] - 0.09, y, y + 0.155, 1.67, 1.77, 'metal', 0x553426);
    }
  }
  caja(12.53, 12.57, 0.12, 2.82, 1.68, 2.0, 'metal', 0x2c1b15);
  aviso('frente', 12.05, 12.48, 1.85, 2.0, 1.655, 'GARAJE', {fondo: 0xc23a35, tinta: 0xffffff});
  aviso('frente', 12.05, 12.48, 1.7, 1.85, 1.655, 'NO PARQUEAR', {fondo: 0xf0eeea, tinta: 0xb02a2a});

  // Small wall lamps
  caja(14.5, 14.72, 2.78, 2.88, ZG - 0.14, ZG, 'metal', 0x2a2a2a);
  caja(19.2, 19.35, 2.78, 2.9, ZG - 0.14, ZG, 'metal', 0xd0d0cc);

  // ---------- Back facade (inferred) ----------
  rejilla(0.8, 23.3, 0, 5 * PISO, 7, 5, (a, b, y0, y1, i, j) => {
    const chica = i === 1 || i === 5;
    const m = (a + b) / 2, w = chica ? 0.55 : 1.15;
    const s0 = y0 + (chica ? 1.95 : 1.15), s1 = y0 + 2.75;
    ventana('fondo', m - w, m + w, s0, s1, 22.95, {
      vidrio: (i + j) % 3 === 0 ? MEDIO : CLARO, marco: MARCO, nx: chica ? 2 : 3
    });
    caja(m - w - 0.08, m + w + 0.08, s0 - 0.14, s0 - 0.01, 22.95, 23.0, 'ladrillo', BRD);
  }, {margenX: 0, margenY: 0});

  // ---------- Side light wells (inferred); party walls remain blank ----------
  for (let j = 0; j < 5; j++) {
    const y = j * PISO + 1.25;
    ventana('izq', 11.0, 13.2, y, y + 1.45, 3.15, {vidrio: MEDIO, marco: MARCO, nx: 3});
    ventana('der', 11.0, 13.2, y, y + 1.45, 20.95, {vidrio: MEDIO, marco: MARCO, nx: 3});
    ventana('fondo', 0.9, 2.4, y, y + 1.45, 10.25, {vidrio: CLARO, marco: MARCO, nx: 2});
    ventana('fondo', 21.7, 23.2, y, y + 1.45, 10.25, {vidrio: CLARO, marco: MARCO, nx: 2});
    ventana('frente', 0.9, 2.4, y, y + 1.45, 13.95, {vidrio: CLARO, marco: MARCO, nx: 2});
    ventana('frente', 21.7, 23.2, y, y + 1.45, 13.95, {vidrio: CLARO, marco: MARCO, nx: 2});
  }
}
