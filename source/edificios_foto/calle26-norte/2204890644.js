export const medidas = { ancho: 2.8, fondo: 12.3, alto: 3.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb9835f, BRICK2 = 0xa8664a, JOINT = 0x7d4c39, CONC = 0xa39c8e, CONC2 = 0x857f74;
  const BLACK = 0x1d1e21, DARK = 0x2a3136, WHITE = 0xe9ece8, GREEN = 0x86b83c;
  const ZW = 8.3; // end of the curved brick wall

  // ---- low brick volume ----
  caja(0, 1.75, 0, 2.62, 0, ZW, 'ladrillo', BRICK);
  // soldier-course coping around the low roof
  caja(0, 1.72, 2.62, 2.82, -0.03, 0.22, 'ladrillo', BRICK2);
  caja(0, 0.2, 2.62, 2.82, 0.22, ZW, 'ladrillo', BRICK2);
  techo(0.2, 1.72, 0.22, ZW, 2.65, 'concreto', CONC2);
  for (let x = 0.12; x < 1.6; x += 0.12) pano('frente', x, x + 0.012, 2.62, 2.82, -0.035, 'liso', JOINT);
  caja(0, 1.93, 0, 0.12, -0.03, 0.02, 'concreto', CONC2);

  // ---- tall curved brick wall ----
  const xo = z => 1.95 + 0.27 * Math.sin(Math.PI * z / ZW);
  const top = z => 3.93 - 0.3 * (z / ZW);
  const N = 18, T = 0.3, B = 0.3;
  for (let i = 0; i < N; i++) {
    const z0 = ZW * i / N, z1 = ZW * (i + 1) / N;
    const a = xo(z0), b = xo(z1), t0 = top(z0), t1 = top(z1);
    cuad([a, 0, z0], [b, 0, z1], [b, t1 - B, z1], [a, t0 - B, z0], 'ladrillo', BRICK);
    cuad([a + 0.03, t0 - B, z0], [b + 0.03, t1 - B, z1], [b + 0.03, t1, z1], [a + 0.03, t0, z0], 'ladrillo', BRICK2);
    cuad([a, t0 - B, z0], [b, t1 - B, z1], [b + 0.03, t1 - B, z1], [a + 0.03, t0 - B, z0], 'ladrillo', BRICK2);
    cuad([a - T, 2.4, z0], [b - T, 2.4, z1], [b - T, t1, z1], [a - T, t0, z0], 'ladrillo', BRICK);
    cuad([a - T, t0, z0], [b - T, t1, z1], [b + 0.03, t1, z1], [a + 0.03, t0, z0], 'ladrillo', BRICK2);
    // vertical joints of the soldier course
    for (let k = 0; k < 4; k++) {
      const f = k / 4, z = z0 + (z1 - z0) * f, x = a + (b - a) * f + 0.035;
      cuad([x, top(z) - B, z], [x, top(z) - B, z + 0.014], [x, top(z), z + 0.014], [x, top(z), z], 'liso', JOINT);
    }
  }
  // front and rear ends of the curved wall
  cuad([1.65, 0, -0.005], [1.95, 0, -0.005], [1.95, 3.63, -0.005], [1.65, 3.63, -0.005], 'ladrillo', BRICK);
  cuad([1.65, 3.63, -0.01], [1.98, 3.63, -0.01], [1.98, 3.93, -0.01], [1.65, 3.93, -0.01], 'ladrillo', BRICK2);
  cuad([1.65, 2.4, ZW], [1.95, 2.4, ZW], [1.95, 3.63, ZW], [1.65, 3.63, ZW], 'ladrillo', BRICK);

  // ---- notice boards on the front ----
  ventana('frente', 0.42, 0.95, 1.3, 2.0, 0, {vidrio: 0xb9c6c4, marco: WHITE, grosor: 0.03, saliente: 0.03});
  aviso('frente', 0.45, 0.92, 1.5, 1.97, -0.035, 'MOTOS', {fondo: WHITE, tinta: 0x2d7fc0});
  aviso('frente', 0.45, 0.92, 1.33, 1.5, -0.035, 'PARQUEADERO', {fondo: GREEN, tinta: 0xffffff});
  ventana('frente', 1.03, 1.6, 1.45, 2.05, 0, {vidrio: 0xb9c6c4, marco: WHITE, grosor: 0.03, saliente: 0.03});
  aviso('frente', 1.06, 1.57, 1.48, 2.02, -0.035, 'REGLAMENTO', {fondo: 0xdde3de, tinta: 0x4d6a68});
  ventana('frente', 1.03, 1.6, 0.98, 1.36, 0, {vidrio: 0xb9c6c4, marco: WHITE, grosor: 0.03, saliente: 0.03});
  aviso('frente', 1.06, 1.57, 1.01, 1.33, -0.035, 'TARIFAS', {fondo: 0xdde3de, tinta: 0x33403f});

  // ---- door and window on the curved wall ----
  caja(1.9, 2.17, 0, 2.2, 1.0, 2.1, 'metal', BLACK);
  ventana('der', 1.06, 2.04, 0.9, 2.12, 2.17, {vidrio: DARK, marco: BLACK, grosor: 0.05, saliente: 0.03, nx: 3, ny: 1});
  caja(1.9, 2.25, 0.55, 2.2, 4.5, 6.1, 'metal', BLACK);
  ventana('der', 4.55, 6.05, 0.6, 2.15, 2.25, {vidrio: DARK, marco: BLACK, grosor: 0.05, saliente: 0.03, nx: 4, ny: 1});

  // street number plate
  caja(1.9, 2.16, 3.06, 3.36, 1.7, 2.35, 'liso', 0x2f7560);
  aviso('der', 1.71, 2.34, 3.07, 3.35, 2.165, '100-70', {fondo: 0x2f7560, tinta: 0xffffff});

  // ---- black steel fence ----
  const XF = 2.55;
  caja(XF - 0.1, XF + 0.1, 0, 0.12, 0, ZW + 0.2, 'concreto', CONC2);
  caja(1.9, XF + 0.1, 0, 0.12, 0, 0.2, 'concreto', CONC2);
  caja(XF - 0.04, XF, 0.45, 0.55, 0.03, ZW + 0.2, 'metal', BLACK);
  caja(XF - 0.04, XF, 1.85, 1.97, 0.03, ZW + 0.2, 'metal', BLACK);
  for (let z = 0.16; z < ZW; z += 0.17)
    caja(XF - 0.02, XF + 0.04, 0.1, 2.6, z, z + 0.06, 'metal', BLACK);
  // heavier gate posts
  for (const z of [0.02, 1.15, 2.3])
    caja(XF - 0.06, XF + 0.06, 0, 2.62, z, z + 0.1, 'metal', BLACK);
  caja(XF - 0.05, XF + 0.06, 1.75, 2.0, 1.2, 3.0, 'metal', BLACK);
  // front return of the fence, with dark glazed leaf
  caja(1.9, XF, 0.1, 2.25, 0.13, 0.18, 'metal', BLACK);
  ventana('frente', 1.98, 2.5, 0.2, 2.2, 0.13, {vidrio: DARK, marco: BLACK, grosor: 0.05, saliente: 0.02});
  caja(1.9, XF, 0.45, 0.55, 0.06, 0.13, 'metal', BLACK);
  caja(1.9, XF, 1.85, 2.03, 0.05, 0.13, 'metal', BLACK);
  for (let x = 2.02; x < 2.5; x += 0.16)
    caja(x, x + 0.05, 0.1, 2.6, 0.03, 0.09, 'metal', BLACK);

  // sign hung on the fence
  caja(XF, 2.62, 1.2, 2.1, 4.7, 5.6, 'liso', WHITE);
  aviso('der', 4.72, 5.58, 1.45, 2.08, 2.625, 'BICICLETAS', {fondo: WHITE, tinta: 0x2d7fc0});
  aviso('der', 4.72, 5.58, 1.22, 1.45, 2.625, 'PARQUEADERO', {fondo: GREEN, tinta: 0xffffff});

  // yellow / black striped kerb
  caja(2.5, 2.78, 0, 0.6, 3.6, 8.0, 'concreto', 0xe0b22c);
  for (let i = 0; i < 11; i++) {
    const z = 3.62 + i * 0.39;
    cuad([2.787, 0, z + 0.14], [2.787, 0, z + 0.33], [2.787, 0.6, z + 0.19], [2.787, 0.6, z], 'liso', BLACK);
    cuad([2.5, 0.607, z], [2.787, 0.607, z], [2.787, 0.607, z + 0.19], [2.5, 0.607, z + 0.19], 'liso', BLACK);
  }
  caja(2.48, 2.79, 0, 0.65, 8.0, 8.3, 'concreto', CONC2);

  // ---- rear guard booth under the heavy concrete canopy ----
  caja(0, 2.2, 0, 2.2, ZW, 12.1, 'ladrillo', BRICK);
  caja(0, 2.8, 2.15, 3.4, ZW, 12.3, 'concreto', CONC);
  techo(0.12, 2.68, ZW + 0.12, 12.18, 3.41, 'concreto', CONC2);
  // board-formed vertical marks on the concrete
  for (let z = ZW + 0.3; z < 12.2; z += 0.3)
    pano('der', z, z + 0.025, 2.15, 3.4, 2.797, 'concreto', CONC2);
  for (let x = 2.1; x < 2.75; x += 0.2)
    pano('frente', x, x + 0.02, 2.62, 3.4, ZW - 0.004, 'concreto', CONC2);
  caja(2.5, 2.75, 0, 2.15, 11.95, 12.2, 'concreto', CONC);
  caja(2.5, 2.6, 0, 2.6, ZW, ZW + 0.1, 'metal', BLACK);
  ventana('der', 8.6, 10.4, 0.95, 2.05, 2.2, {vidrio: DARK, marco: BLACK, nx: 3, ny: 1});
  caja(2.15, 2.4, 0.85, 0.93, 8.6, 10.4, 'concreto', CONC);
  ventana('der', 10.7, 11.6, 0.03, 2.08, 2.2, {vidrio: DARK, marco: BLACK, nx: 1, ny: 2});
  ventana('fondo', 0.6, 1.7, 1.0, 1.95, 12.1, {vidrio: DARK, marco: BLACK, nx: 2, ny: 1});

  // floodlight at the canopy corner
  caja(2.52, 2.58, 2.55, 2.85, ZW - 0.08, ZW + 0.02, 'metal', BLACK);
  caja(2.36, 2.74, 2.8, 3.1, ZW - 0.14, ZW + 0.01, 'metal', BLACK);
  pano('frente', 2.4, 2.7, 2.84, 3.06, ZW - 0.146, 'liso', 0xf1f3ee);
}
