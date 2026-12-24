export const medidas = { ancho: 12, fondo: 21, alto: 9.22 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12, ZB = 20.9, R = 0.25;
  const BLANCO = 0xe6e5e1, AZUL = 0x1c2a80, AZULV = 0x213f8c, MARCO = 0xe2e5e8;
  const LADO = 0xcfccc4, TEJA = 0x9b9a94, TEJA2 = 0x85847e, GRIS = 0xb9bcc0;

  // ---- main volume, behind the facade skin ----
  caja(0, W, 0, 8.3, R, ZB, 'concreto', LADO);

  // ---- facade skin with real openings ----
  function fila(y0, y1, huecos, color){
    let x = 0;
    for (const h of huecos){
      if (h[0] > x) caja(x, h[0], y0, y1, 0, R, 'liso', color);
      x = h[1];
    }
    if (x < W) caja(x, W, y0, y1, 0, R, 'liso', color);
  }
  const PUERTA = [0.6, 1.75], VENT1 = [2.12, 5.2], ACCESO = [5.75, 7.65], VENT2 = [9.2, 11.88];
  const ALTAS = [
    [0.08, 1.35, [0.72]],
    [2.4, 4.5, [0.155, 0.79]],
    [5.3, 8.15, [0.1, 0.49, 0.88]],
    [9.25, 11.6, [0.1, 0.48, 0.86]]
  ];
  fila(0, 0.6, [PUERTA, ACCESO], AZUL);
  fila(0.6, 2.4, [PUERTA, VENT1, ACCESO, VENT2], BLANCO);
  fila(2.4, 3.8, [], BLANCO);
  fila(3.8, 4.85, ALTAS, BLANCO);
  fila(4.85, 8.97, [], BLANCO);

  // ---- upper floor strip windows ----
  for (const v of ALTAS){
    const a = v[0], b = v[1];
    ventana('frente', a, b, 3.8, 4.85, R, {vidrio: AZULV, marco: MARCO, grosor: 0.05, saliente: 0.08});
    for (const f of v[2]){
      const m = a + (b - a) * f;
      caja(m - 0.025, m + 0.025, 3.83, 4.82, R - 0.08, R, 'metal', MARCO);
    }
    caja(a, b, 3.76, 3.8, -0.04, 0.02, 'liso', 0xd3d2ce);
  }

  // ---- ground floor windows: three rows, top row split in four ----
  for (const v of [VENT1, VENT2]){
    const a = v[0], b = v[1], y0 = 0.6, y1 = 2.4, h = (y1 - y0) / 3;
    ventana('frente', a, b, y0, y1, R, {vidrio: AZULV, marco: MARCO, grosor: 0.06, saliente: 0.08, nx: 2, ny: 3});
    for (const f of [0.25, 0.75]){
      const m = a + (b - a) * f;
      caja(m - 0.02, m + 0.02, y0 + 2 * h, y1 - 0.03, R - 0.08, R, 'metal', MARCO);
    }
    // dark clear panes in the top row
    pano('frente', a + 0.08, a + (b - a) * 0.23, y0 + 2 * h + 0.05, y1 - 0.08, R - 0.02, 'vidrio', 0x1a2438);
    pano('frente', a + (b - a) * 0.77, b - 0.08, y0 + 2 * h + 0.05, y1 - 0.08, R - 0.02, 'vidrio', 0x1a2438);
  }

  // ---- white service door ----
  caja(PUERTA[0], PUERTA[1], 2.25, 2.4, 0, R, 'liso', BLANCO);
  caja(PUERTA[0], PUERTA[1], 0, 2.25, 0.12, R, 'liso', 0xd2d2ce);
  caja(PUERTA[0] + 0.05, PUERTA[1] - 0.05, 0.03, 2.2, 0.08, 0.13, 'liso', 0xf0f0ec);
  caja(PUERTA[0] + 0.11, PUERTA[0] + 0.17, 1.0, 1.14, 0.03, 0.09, 'metal', 0x77797c);

  // ---- recessed double glass entrance ----
  ventana('frente', ACCESO[0], ACCESO[1], 0.02, 2.4, R, {vidrio: 0x61716e, marco: 0x8d9695, grosor: 0.05, saliente: 0.05});
  const mc = (ACCESO[0] + ACCESO[1]) / 2;
  caja(mc - 0.012, mc + 0.012, 0.05, 2.36, R - 0.03, R, 'metal', 0x3d4847);
  for (const s of [-1, 1]){
    caja(mc + s * 0.13 - 0.02, mc + s * 0.13 + 0.02, 0.9, 1.4, R - 0.09, R, 'metal', 0xd5d8da);
    caja(mc + s * 0.45 - 0.42, mc + s * 0.45 + 0.42, 0.05, 0.13, R - 0.03, R, 'metal', 0xa5abab);
  }

  // ---- meter boxes ----
  for (const c of [[1.81, 2.07, 1.2, 1.9], [8.8, 9.06, 1.2, 1.95]]){
    caja(c[0], c[1], c[2], c[3], -0.1, 0.01, 'metal', 0xd9dad8);
    pano('frente', c[0] + 0.05, c[1] - 0.05, c[3] - 0.32, c[3] - 0.1, -0.11, 'vidrio', 0x4b5358);
    caja(c[0] + 0.05, c[1] - 0.05, c[2] + 0.12, c[2] + 0.15, -0.12, -0.09, 'metal', 0x8a8d8f);
  }

  // ---- main sign ----
  const SX0 = 0.35, SX1 = 6.7, SY0 = 2.6, SY1 = 3.64, SZ = -0.18, TINTA = 0xc9ccd2;
  caja(SX0, SX1, SY0, SY1, SZ, 0.01, 'liso', AZUL);
  aviso('frente', 1.66, 6.45, 2.89, 3.54, SZ - 0.01, 'CLÍNICA MEDICAL', {fondo: AZUL, tinta: TINTA});
  aviso('frente', 5.42, 6.42, 2.65, 2.86, SZ - 0.01, 'Sede Norte', {fondo: AZUL, tinta: TINTA});
  caja(1.74, 5.34, 2.75, 2.79, SZ - 0.03, SZ + 0.01, 'metal', TINTA);
  // logo cross
  caja(0.76, 0.98, 2.78, 3.46, SZ - 0.04, SZ + 0.01, 'metal', TINTA);
  caja(0.6, 0.76, 3.01, 3.23, SZ - 0.04, SZ + 0.01, 'metal', TINTA);
  caja(0.98, 1.1, 3.01, 3.23, SZ - 0.04, SZ + 0.01, 'metal', TINTA);
  aviso('frente', 1.11, 1.62, 3.01, 3.23, SZ - 0.01, 'Medical', {fondo: AZUL, tinta: TINTA});

  // ---- projecting blue band ----
  caja(0, W, 7.75, 8.28, -0.45, 0.01, 'liso', AZUL);
  caja(0, W, 8.28, 8.34, -0.5, 0.01, 'liso', 0x17226a);
  caja(0, W, 7.69, 7.75, -0.4, 0.01, 'liso', 0xd6d5d1);

  // ---- small wall details: hanging conduit, camera on its arm ----
  caja(0.3, 0.33, 5.75, 7.7, -0.03, 0.01, 'metal', 0xc4c4c0);
  caja(8.45, 8.55, 4.55, 4.68, -0.06, 0.01, 'metal', 0x55585c);
  caja(8.48, 8.52, 4.6, 4.64, -0.42, -0.05, 'metal', 0x55585c);
  caja(8.44, 8.56, 4.48, 4.61, -0.55, -0.35, 'metal', GRIS);

  // ---- folded sheet roof, sloping to the back, zigzag edge to the street ----
  const N = 15, P = W / N, ZF = -0.1;
  const VF = 9.0, CF = 9.22, VB = 8.4, CB = 8.62;
  for (let i = 0; i < N; i++){
    const a = i * P, m = a + P / 2, b = a + P;
    cuad([a, VF, ZF], [m, CF, ZF], [m, CB, ZB], [a, VB, ZB], 'concreto', TEJA);
    cuad([m, CF, ZF], [b, VF, ZF], [b, VB, ZB], [m, CB, ZB], 'concreto', TEJA2);
    cuad([a, VF, ZF], [m, VF, ZF], [b, VF, ZF], [m, CF, ZF], 'concreto', 0xa9a79f);
    cuad([a, VB, ZB], [m, VB, ZB], [b, VB, ZB], [m, CB, ZB], 'concreto', TEJA2);
  }
  // underside of the front overhang
  caja(0, W, 8.94, 9.0, ZF, 0.02, 'concreto', 0xb4b2aa);
  // wedge walls between the volume and the sloping roof
  for (const x of [0, W]){
    cuad([x, 8.3, R], [x, 8.99, R], [x, VB, ZB], [x, 8.3, ZB], 'concreto', LADO);
  }
  cuad([0, 8.3, ZB], [W, 8.3, ZB], [W, VB, ZB], [0, VB, ZB], 'concreto', LADO);

  // ---- back facade (inferred) ----
  pano('fondo', 0, W, 0, 0.6, ZB + 0.01, 'liso', AZUL);
  rejilla(0.6, 11.4, 3.7, 4.95, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: AZULV, marco: MARCO, nx: 3});
  }, {margenX: 0.35, margenY: 0.08});
  ventana('fondo', 1.0, 3.2, 1.0, 2.3, ZB, {vidrio: AZULV, marco: MARCO, nx: 2, ny: 2});
  ventana('fondo', 8.8, 11.0, 1.0, 2.3, ZB, {vidrio: AZULV, marco: MARCO, nx: 2, ny: 2});
  caja(5.4, 6.5, 0, 2.2, ZB - 0.02, ZB + 0.05, 'metal', 0xd4d5d2);
}
