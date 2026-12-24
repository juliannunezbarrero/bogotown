export const medidas = { ancho: 10, fondo: 13.3, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e3df, W2 = 0xd3d3d0, NAVY = 0x25323f, NAVY2 = 0x1b2630;
  const GL = 0x7f8f96, FR = 0xc9cccb, BLK = 0x1d1e20, TAN = 0x80685a, BRICK = 0xa4604c;
  const ZG = 3.4, ZU = 2.4, ZB = 1.8; // ground wall, upper wall, navy band

  // ---- Front yard and main volumes ----
  caja(0, 10, 0, 0.1, 0, ZG, 'concreto', 0xa39b92);
  techo(0.15, 2.4, 0.2, ZG - 0.05, 0.115, 'liso', 0x64804a);
  techo(4.5, 9.85, 0.2, ZG - 0.05, 0.115, 'ladrillo', BRICK);
  caja(0, 10, 0, 3.6, ZG, 13.3, 'liso', W);
  caja(0, 10, 3.6, 6.9, ZU, 13.3, 'liso', W);

  // ---- Parapet and roof ----
  caja(0, 10, 6.9, 7.4, ZU, ZU + 0.2, 'liso', W);
  caja(0, 0.2, 6.9, 7.4, ZU + 0.2, 13.3, 'liso', W);
  caja(9.8, 10, 6.9, 7.4, ZU + 0.2, 13.3, 'liso', W);
  caja(0.2, 9.8, 6.9, 7.2, 13.1, 13.3, 'liso', W);
  caja(0, 10, 7.4, 7.46, ZU - 0.05, ZU + 0.25, 'concreto', W2);
  inclinado(0.2, 9.8, 7.3, ZU + 0.2, 6.95, 13.1, 'metal', 0x9b9d9b);
  for (let i = 1; i < 12; i++) {
    const x = 0.2 + i * 0.8;
    cuad([x - 0.03, 7.33, ZU + 0.2], [x + 0.03, 7.33, ZU + 0.2],
         [x + 0.03, 6.98, 13.1], [x - 0.03, 6.98, 13.1], 'metal', 0x858886);
  }
  // white pipe along the top of the facade
  caja(0.35, 3.3, 7.08, 7.16, ZU - 0.1, ZU, 'metal', 0xf0f0ec);

  // ---- Navy projecting band under the upper windows ----
  caja(0, 10, 3.6, 4.8, ZB, ZU, 'liso', NAVY);
  caja(0, 10, 4.74, 4.82, ZB - 0.04, ZU, 'liso', NAVY2);
  caja(0, 10, 4.12, 4.17, ZB - 0.03, ZB, 'liso', NAVY2);
  caja(0, 10, 3.58, 3.66, ZB - 0.03, ZU, 'liso', NAVY2);
  // underside of the overhang
  caja(0, 10, 3.5, 3.6, ZB + 0.1, ZG, 'liso', W2);

  // ---- Slanted white fins above, brackets below ----
  const prisma = (x0, x1, y0, zf0, y1, zf1, zb, col) => {
    cuad([x0, y0, zf0], [x1, y0, zf0], [x1, y1, zf1], [x0, y1, zf1], 'liso', col);
    cuad([x0, y0, zf0], [x0, y0, zb], [x0, y1, zb], [x0, y1, zf1], 'liso', W2);
    cuad([x1, y0, zf0], [x1, y0, zb], [x1, y1, zb], [x1, y1, zf1], 'liso', W2);
    cuad([x0, y1, zf1], [x1, y1, zf1], [x1, y1, zb], [x0, y1, zb], 'liso', col);
    cuad([x0, y0, zf0], [x1, y0, zf0], [x1, y0, zb], [x0, y0, zb], 'liso', W2);
  };
  const fins = [[0, 0.4], [3.1, 3.5], [6.5, 6.9], [9.6, 10]];
  for (const [a, b] of fins) {
    prisma(a, b, 4.82, ZB, 7.4, ZU - 0.15, ZU, W);
    prisma(a, b, 2.1, ZG - 0.12, 3.6, ZB + 0.05, ZG, W);
    caja(a, b, 0, 2.1, ZG - 0.12, ZG, 'liso', W);
    // navy ribs crossing the band
    const c0 = Math.max(0, a), c1 = Math.min(10, b);
    caja(c0, c0 + 0.13, 3.6, 4.82, ZB - 0.12, ZB, 'liso', NAVY2);
    caja(c1 - 0.13, c1, 3.6, 4.82, ZB - 0.12, ZB, 'liso', NAVY2);
  }

  // ---- Upper windows, one per bay ----
  const bays = [[0.6, 2.95], [3.7, 6.3], [7.05, 9.4]];
  for (let i = 0; i < 3; i++) {
    const [a, b] = bays[i];
    ventana('frente', a, b, 4.85, 6.45, ZU,
      {vidrio: GL, marco: FR, grosor: 0.07, saliente: 0.06, nx: i === 0 ? 1 : 2, ny: 1});
    caja(a - 0.08, b + 0.08, 6.45, 6.55, ZU - 0.12, ZU, 'liso', W2);
  }
  aviso('frente', 0.95, 2.75, 5.65, 6.05, ZU - 0.07, 'Dr. Miguel Serrano', {fondo: 0x9aa6a9, tinta: 0x4d6367});
  aviso('frente', 0.95, 2.75, 5.35, 5.63, ZU - 0.07, 'Odontología Especializada', {fondo: 0x9aa6a9, tinta: 0x4d6367});

  // ---- Main sign ----
  caja(3.55, 6.45, 3.75, 5.4, ZB - 0.22, ZB, 'liso', 0x2b3a46);
  caja(3.8, 4.0, 4.8, 5.2, ZB, ZU, 'metal', NAVY2);
  caja(6.0, 6.2, 4.8, 5.2, ZB, ZU, 'metal', NAVY2);
  aviso('frente', 3.65, 6.35, 4.2, 5.32, ZB - 0.24, 'Ubibo', {fondo: 0x2b3a46, tinta: 0xf1f3f2});
  aviso('frente', 4.2, 6.2, 3.85, 4.12, ZB - 0.24, 'ODONTOLOGÍA', {fondo: 0x2b3a46, tinta: 0xb9c4c8});

  // ---- Raised ground floor: stairs, landing, entrance ----
  const n = 6, sx0 = 3.55, sx1 = 5.1;
  for (let i = 0; i < n; i++) {
    caja(sx0, sx1, 0.1, 0.1 + (i + 1) * 0.17, 0.95 + i * 0.27, 0.95 + (i + 1) * 0.27, 'concreto', i % 2 ? 0xb0aaa2 : 0xbbb5ad);
  }
  caja(sx0, 6.45, 0.1, 1.12, 0.95 + n * 0.27, ZG, 'concreto', 0xb0aaa2);
  // sloping stair handrails
  for (const x of [sx0 + 0.04, sx1 - 0.08]) {
    for (let i = 0; i < n; i++) {
      const z = 1.05 + i * 0.27, y = 0.1 + (i + 1) * 0.17;
      caja(x, x + 0.04, y, y + 0.9, z, z + 0.04, 'metal', 0xd9dad8);
    }
    for (const h of [0.45, 0.88]) {
      cuad([x + 0.02, 0.27 + h, 1.05], [x + 0.02, 0.34 + h, 1.05],
           [x + 0.02, 1.19 + h, 2.44], [x + 0.02, 1.12 + h, 2.44], 'metal', 0xe4e4e0);
      cuad([x - 0.01, 0.34 + h, 1.05], [x + 0.05, 0.34 + h, 1.05],
           [x + 0.05, 1.19 + h, 2.44], [x - 0.01, 1.19 + h, 2.44], 'metal', 0xe4e4e0);
    }
  }
  baranda('frente', sx1, 6.4, 1.12, 2.62, {alto: 0.9, color: 0xd9dad8, cada: 0.2});
  ventana('frente', 3.8, 5.0, 1.12, 3.3, ZG, {vidrio: 0x55656c, marco: NAVY, grosor: 0.09, nx: 2, ny: 1});
  ventana('frente', 5.15, 6.3, 1.7, 3.3, ZG, {vidrio: 0x62727a, marco: NAVY, nx: 1, ny: 1});
  ventana('frente', 0.6, 2.95, 1.4, 3.2, ZG, {vidrio: 0x62727a, marco: FR, nx: 3, ny: 1});
  ventana('frente', 7.05, 9.4, 1.4, 3.2, ZG, {vidrio: 0x62727a, marco: FR, nx: 3, ny: 1});
  caja(0.4, 3.1, 0.1, 0.7, ZG - 0.06, ZG, 'liso', NAVY);
  caja(6.9, 9.6, 0.1, 0.7, ZG - 0.06, ZG, 'liso', NAVY);
  // low brick planter in the right part of the yard
  caja(6.9, 9.6, 0.1, 0.6, 2.7, ZG - 0.06, 'ladrillo', BRICK);
  techo(7.0, 9.5, 2.8, ZG - 0.1, 0.615, 'liso', 0x56703f);

  // ---- Street fence: black at left, brown at right, open entrance between ----
  baranda('frente', 0.1, 3.4, 0.1, 0.12, {alto: 2.15, color: BLK, cada: 0.14});
  baranda('frente', 4.9, 9.9, 0.1, 0.12, {alto: 2.15, color: TAN, cada: 0.14});
  for (const x of [0.02, 1.7, 3.35]) caja(x, x + 0.09, 0, 2.3, 0.07, 0.16, 'metal', BLK);
  for (const x of [4.85, 6.5, 8.2, 9.88]) caja(x, x + 0.1, 0, 2.3, 0.07, 0.17, 'metal', x < 5 ? BLK : TAN);
  caja(0.05, 3.42, 0.25, 0.31, 0.09, 0.14, 'metal', BLK);
  caja(4.9, 9.95, 0.25, 0.31, 0.09, 0.14, 'metal', TAN);
  caja(4.9, 9.95, 1.95, 2.0, 0.09, 0.14, 'metal', TAN);
  // open gate leaf and side fences
  baranda('der', 0.15, 1.0, 0.1, 4.9, {alto: 2.1, color: BLK, cada: 0.14});
  baranda('izq', 0.15, ZG, 0.1, 0.08, {alto: 2.15, color: BLK, cada: 0.16});
  baranda('der', 0.15, ZG, 0.1, 9.92, {alto: 2.15, color: TAN, cada: 0.16});

  // ---- Party walls: blank, with a subtle floor joint ----
  pano('izq', ZU + 0.02, 13.28, 3.56, 3.64, -0 + 0, 'concreto', W2);
  pano('der', ZU + 0.02, 13.28, 3.56, 3.64, 10, 'concreto', W2);

  // ---- Back facade ----
  rejilla(0.5, 9.5, 4.6, 6.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 13.24, {vidrio: GL, marco: FR, saliente: 0.05, nx: 2, ny: 1});
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, 13.3, 'vidrio', GL);
  }, {margenX: 0.45, margenY: 0.1});
  pano('fondo', 1.0, 3.2, 1.2, 2.8, 13.3, 'vidrio', GL);
  pano('fondo', 6.8, 9.0, 1.2, 2.8, 13.3, 'vidrio', GL);
  pano('fondo', 4.5, 5.5, 0, 2.3, 13.3, 'metal', NAVY);
}
