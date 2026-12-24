export const medidas = { ancho: 10.7, fondo: 19.6, alto: 7.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e9e8, W2 = 0xdcdedf, ROJO = 0xc9281f, ROJO2 = 0xb3211a, AM = 0xf6c928;
  const NEGRO = 0x1d1d20, TEJA = 0x85837f, OSC = 0x34302e, VID = 0x3b444c, LONA = 0xe4e6ee;
  const H = 6.85, XR = 9.0, ZF = 1.0;

  // ---- Main volumes (following the lot, with its left patio and rear step) ----
  caja(0, XR, 0, H, ZF, 6.8, 'liso', W);
  caja(2.35, XR, 0, H, 6.8, 9.0, 'liso', W);
  caja(0, XR, 0, H, 9.0, 14.7, 'liso', W);
  caja(3.45, XR, 0, H, 14.7, 19.55, 'liso', W);

  // ---- Dark eaves ----
  caja(0, 9.4, 6.68, 6.86, 0.6, ZF, 'liso', 0x2b2a2c);
  caja(XR, 9.4, 6.68, 6.86, ZF, 19.55, 'liso', 0x2b2a2c);
  // mouldings below the eaves
  caja(0, 9.04, 6.12, 6.2, 0.95, ZF, 'liso', W2);
  caja(XR, 9.05, 6.12, 6.2, ZF, 19.5, 'liso', W2);

  // ---- Low hipped roof ----
  const R = 7.6, rx = 4.7, rz = 5.3, E = 6.86;
  const hy = x => E + (R - E) * x / rx;
  cuad([0, E, 0.6], [9.4, E, 0.6], [rx, R, rz], [0, R, rz], 'concreto', TEJA);
  cuad([9.4, E, 0.6], [9.4, E, 19.55], [rx, R, 19.55], [rx, R, rz], 'concreto', TEJA);
  cuad([0, R, rz], [rx, R, rz], [rx, E, 6.8], [0, E, 6.8], 'concreto', TEJA);
  cuad([2.35, hy(2.35), 6.8], [rx, R, 6.8], [rx, R, 9], [2.35, hy(2.35), 9], 'concreto', TEJA);
  cuad([0, E, 9], [rx, R, 9], [rx, R, 14.7], [0, E, 14.7], 'concreto', TEJA);
  cuad([3.45, hy(3.45), 14.7], [rx, R, 14.7], [rx, R, 19.55], [3.45, hy(3.45), 19.55], 'concreto', TEJA);
  // closing gables
  cuad([0, E, 0.6], [0, R, rz], [0, E, 6.8], [0, E, 3.5], 'liso', W2);
  cuad([rx, R, rz], [rx, R, 6.8], [rx, E, 6.8], [rx, (R + E) / 2, 6.05], 'liso', W2);
  cuad([2.35, E, 6.8], [rx, E, 6.8], [rx, R, 6.8], [2.35, hy(2.35), 6.8], 'liso', W2);
  cuad([2.35, E, 6.8], [2.35, E, 9], [2.35, hy(2.35), 9], [2.35, hy(2.35), 6.8], 'liso', W2);
  cuad([0, E, 9], [1.2, E, 9], [2.35, E, 9], [2.35, hy(2.35), 9], 'liso', W2);
  cuad([0, E, 14.7], [1.7, E, 14.7], [3.45, E, 14.7], [3.45, hy(3.45), 14.7], 'liso', W2);
  cuad([3.45, E, 14.7], [3.45, E, 19.55], [3.45, hy(3.45), 19.55], [3.45, hy(3.45), 14.7], 'liso', W2);
  cuad([3.45, E, 19.55], [9.4, E, 19.55], [rx, R, 19.55], [3.45, hy(3.45), 19.55], 'liso', W2);

  // ---- Upper floor, main facade ----
  ventana('frente', 1.35, 2.62, 4.6, 6.08, ZF, {vidrio: 0xaeb4bb, marco: NEGRO, nx: 1, ny: 1});
  for (let i = 1; i < 8; i++) caja(1.42, 2.55, 4.6 + i * 0.18, 4.615 + i * 0.18, 0.97, ZF, 'liso', 0xd5d8dc);
  ventana('frente', 2.62, 3.2, 4.6, 6.08, ZF, {vidrio: VID, marco: NEGRO, nx: 2, ny: 4});
  for (let i = 0; i < 6; i++) caja(1.3, 3.25, 3.9 + i * 0.11, 3.925 + i * 0.11, 0.98, ZF, 'liso', 0xd2d3d3);
  caja(3.66, 3.78, 3.7, 6.68, 0.88, ZF, 'liso', 0xf2f2f2);
  caja(3.6, 3.84, 6.4, 6.68, 0.85, ZF, 'liso', 0xf2f2f2);

  // ---- Upper floor, side facade ----
  ventana('der', 4.6, 4.95, 4.65, 6.05, XR, {vidrio: VID, marco: NEGRO, nx: 1, ny: 4});
  ventana('der', 6.1, 7.2, 4.95, 6.05, XR, {vidrio: VID, marco: NEGRO, nx: 3, ny: 3});
  ventana('der', 8.7, 9.4, 4.6, 6.05, XR, {vidrio: VID, marco: NEGRO, nx: 2, ny: 4});
  ventana('der', 9.4, 10.5, 4.6, 6.05, XR, {vidrio: 0x8f979e, marco: NEGRO});
  ventana('der', 10.5, 11.2, 4.6, 6.05, XR, {vidrio: VID, marco: NEGRO, nx: 2, ny: 4});
  ventana('der', 13.5, 15.5, 4.6, 6.05, XR, {vidrio: VID, marco: NEGRO, nx: 5, ny: 3});
  ventana('der', 16.9, 18.9, 4.6, 5.95, XR, {vidrio: VID, marco: NEGRO, nx: 5, ny: 3});
  // small green crest
  caja(XR, 9.05, 4.95, 5.65, 12.3, 12.85, 'liso', 0x4f8a4c);
  caja(XR, 9.07, 5.1, 5.5, 12.42, 12.73, 'liso', 0xe8e2b0);
  // downpipes
  caja(XR, 9.12, 0, 6.68, 16.1, 16.22, 'liso', 0xf2f2f2);
  caja(XR, 9.12, 3.7, 6.68, 11.7, 11.8, 'liso', 0xf2f2f2);

  // ---- Red sign wrapping the corner ----
  const S0 = 3.3, S1 = 6.2;
  caja(5.9, 9.16, S0, S1, 0.84, ZF, 'liso', ROJO);
  caja(XR, 9.16, S0, S1, ZF, 3.75, 'liso', ROJO);
  aviso('frente', 6.3, 8.8, 4.5, 5.08, 0.825, 'PIZZAS YA', {fondo: ROJO, tinta: AM});
  aviso('frente', 7.1, 8.7, 3.95, 4.15, 0.825, 'DOMICILIOS', {fondo: ROJO, tinta: AM});
  aviso('frente', 6.95, 8.95, 3.65, 3.93, 0.825, '321 333 33 33', {fondo: ROJO, tinta: AM});
  aviso('der', 1.05, 3.55, 4.5, 5.08, 9.175, 'PIZZAS YA', {fondo: ROJO, tinta: AM});
  aviso('der', 1.6, 3.2, 3.95, 4.15, 9.175, 'DOMICILIOS', {fondo: ROJO, tinta: AM});
  aviso('der', 1.45, 3.45, 3.65, 3.93, 9.175, '321 333 33 33', {fondo: ROJO, tinta: AM});
  // pizza slice logo and phone icon on each face
  const cara = (f) => {
    cuad(f(-0.52, 5.2, 0), f(0.45, 5.2, 0), f(0.45, 5.4, 0), f(-0.3, 5.42, 0), 'liso', AM);
    cuad(f(-0.3, 5.42, 0), f(0.45, 5.4, 0), f(0.28, 5.7, 0), f(0.02, 5.85, 0), 'liso', AM);
    cuad(f(0.02, 5.85, 0), f(0.18, 5.88, 0), f(0.55, 5.5, 0), f(0.45, 5.4, 0), 'liso', AM);
    [[-0.15, 5.36], [0.18, 5.34], [0.1, 5.6]].forEach(q => {
      const r = 0.065;
      cuad(f(q[0] - r, q[1], 1), f(q[0], q[1] - r, 1), f(q[0] + r, q[1], 1), f(q[0], q[1] + r, 1), 'liso', ROJO);
    });
    const c = -0.82, d = 3.87, r = 0.17;
    cuad(f(c - r, d, 0), f(c, d - r, 0), f(c + r, d, 0), f(c, d + r, 0), 'liso', AM);
    cuad(f(c - 0.1, d, 1), f(c, d - 0.1, 1), f(c + 0.1, d, 1), f(c, d + 0.1, 1), 'liso', ROJO);
  };
  cara((u, y, k) => [7.6 + u, y, 0.825 - k * 0.012]);
  cara((u, y, k) => [9.175 + k * 0.012, y, 2.25 + u]);

  // ---- Ground floor set back behind the railings ----
  caja(0, 10.5, 0, 0.12, 0.15, ZF, 'concreto', 0x9a968e);
  caja(XR, 10.5, 0, 0.12, ZF, 16, 'concreto', 0x9a968e);
  caja(0.1, 5.55, 0.12, 2.95, 0.94, ZF, 'liso', OSC);
  for (let i = 0; i < 14; i++) caja(0.25 + i * 0.27, 0.29 + i * 0.27, 0.12, 2.9, 0.91, 0.94, 'liso', 0x5a504a);
  ventana('frente', 4.3, 5.2, 0.15, 2.5, 0.94, {vidrio: VID, marco: NEGRO, nx: 2, ny: 5});
  ventana('frente', 6.4, 8.8, 0.8, 2.6, ZF, {vidrio: VID, marco: NEGRO, nx: 4, ny: 2});
  ventana('der', 1.3, 3.6, 0.8, 2.6, XR, {vidrio: VID, marco: NEGRO, nx: 4, ny: 2});
  ventana('der', 4.6, 6.9, 0.7, 2.6, XR, {vidrio: VID, marco: NEGRO, nx: 4, ny: 2});
  ventana('der', 7.3, 8.9, 0.7, 2.6, XR, {vidrio: VID, marco: NEGRO, nx: 3, ny: 2});
  ventana('der', 10.1, 11.0, 0.12, 2.5, XR, {vidrio: VID, marco: NEGRO, nx: 2, ny: 4});
  ventana('der', 12.1, 15.3, 0.7, 2.6, XR, {vidrio: VID, marco: NEGRO, nx: 5, ny: 2});

  // pillars
  const PIL = 0xd9dde4;
  caja(0, 0.2, 0, 2.7, 0.15, 0.45, 'liso', PIL);
  caja(5.55, 6.3, 0, 2.9, 0.15, 0.5, 'ladrillo', PIL);
  caja(10.1, 10.5, 0, 2.85, 0.15, 0.55, 'liso', PIL);
  [[3.5, 4.4], [9.2, 10.0], [11.1, 11.8], [15.6, 16.0]].forEach(q =>
    caja(10.15, 10.5, 0, 2.75, q[0], q[1], 'liso', PIL));
  // low walls, railings and top rails
  [[0.2, 5.55, 0.3], [6.3, 10.1, 0.6]].forEach(q => {
    caja(q[0], q[1], 0, q[2], 0.17, 0.37, 'liso', PIL);
    baranda('frente', q[0], q[1], q[2], 0.27, {alto: 2.5 - q[2], color: NEGRO, cada: 0.15});
    caja(q[0], q[1], 1.45, 1.5, 0.24, 0.3, 'metal', NEGRO);
    caja(q[0], q[1], 2.48, 2.56, 0.23, 0.31, 'metal', NEGRO);
  });
  [[0.55, 3.5, 0.6], [4.4, 9.2, 0.6], [10.0, 11.1, 0.12], [11.8, 15.6, 0.6]].forEach(q => {
    caja(10.28, 10.48, 0, q[2], q[0], q[1], 'liso', PIL);
    baranda('der', q[0], q[1], q[2], 10.38, {alto: 2.5 - q[2], color: NEGRO, cada: 0.16});
    caja(10.35, 10.41, 1.45, 1.5, q[0], q[1], 'metal', NEGRO);
    caja(10.34, 10.42, 2.48, 2.56, q[0], q[1], 'metal', NEGRO);
  });
  // planting behind the front railing
  [[3.9, 5.4, 0.85], [6.5, 7.6, 1.0], [8.4, 9.8, 1.1]].forEach(q =>
    caja(q[0], q[1], 0.12, q[2], 0.42, 0.75, 'liso', 0x3f5234));

  // ---- Red awning, main facade ----
  cuad([0.02, 3.8, ZF], [5.6, 3.8, ZF], [5.6, 2.65, -0.35], [0.02, 2.65, -0.35], 'liso', ROJO);
  cuad([0.02, 2.65, -0.35], [5.6, 2.65, -0.35], [5.6, 2.33, -0.35], [0.02, 2.33, -0.35], 'liso', ROJO2);
  [0.02, 5.6].forEach(x =>
    cuad([x, 3.8, ZF], [x, 2.65, -0.35], [x, 2.33, -0.35], [x, 2.6, ZF], 'liso', ROJO2));
  aviso('frente', 0.3, 1.6, 2.37, 2.61, -0.365, 'PIZZAS YA', {fondo: ROJO2, tinta: AM});
  aviso('frente', 3.7, 5.3, 2.37, 2.61, -0.365, '321 333 33 33', {fondo: ROJO2, tinta: AM});

  // ---- White canopy at the corner ----
  cuad([5.6, 3.32, ZF], [XR, 3.32, ZF], [10.65, 2.85, 0.02], [5.6, 2.85, 0.02], 'liso', LONA);
  cuad([XR, 3.32, ZF], [XR, 3.32, 4], [10.65, 2.85, 4], [10.65, 2.85, 0.02], 'liso', LONA);
  cuad([5.6, 2.85, 0.02], [10.65, 2.85, 0.02], [10.65, 2.7, 0.02], [5.6, 2.7, 0.02], 'liso', 0xcfd2dc);
  cuad([10.65, 2.85, 0.02], [10.65, 2.85, 4], [10.65, 2.7, 4], [10.65, 2.7, 0.02], 'liso', 0xcfd2dc);

  // ---- Red awning, side facade ----
  cuad([XR, 3.8, 4], [XR, 3.8, 15.9], [10.65, 2.65, 15.9], [10.65, 2.65, 4], 'liso', ROJO);
  cuad([10.65, 2.65, 4], [10.65, 2.65, 15.9], [10.65, 2.33, 15.9], [10.65, 2.33, 4], 'liso', ROJO2);
  [4, 15.9].forEach(z =>
    cuad([XR, 3.8, z], [10.65, 2.65, z], [10.65, 2.33, z], [XR, 2.6, z], 'liso', ROJO2));
  aviso('der', 5.2, 6.7, 2.37, 2.61, 10.665, 'PIZZAS YA', {fondo: ROJO2, tinta: AM});
  aviso('der', 7.6, 9.4, 2.37, 2.61, 10.665, '321 333 33 33', {fondo: ROJO2, tinta: AM});
  aviso('der', 12.6, 14.1, 2.37, 2.61, 10.665, 'PIZZAS YA', {fondo: ROJO2, tinta: AM});

  // ---- Rear section of the side facade: entrance gate ----
  caja(XR, 9.05, 0, 2.6, 16.8, 19.1, 'metal', 0x4a4a4c);
  for (let i = 0; i < 12; i++) caja(9.05, 9.09, 0.05, 2.55, 16.88 + i * 0.19, 16.93 + i * 0.19, 'metal', 0xd8d8d8);
  caja(XR, 9.5, 2.75, 2.87, 16.6, 19.3, 'concreto', W2);

  // ---- Patio and rear (inferred) ----
  ventana('izq', 7.3, 8.5, 4.4, 5.8, 2.35, {vidrio: VID, marco: NEGRO, nx: 2, ny: 2});
  ventana('izq', 7.3, 8.5, 1.0, 2.4, 2.35, {vidrio: VID, marco: NEGRO, nx: 2, ny: 2});
  ventana('izq', 16.2, 17.8, 4.4, 5.8, 3.45, {vidrio: VID, marco: NEGRO, nx: 2, ny: 2});
  ventana('izq', 16.2, 17.8, 1.0, 2.4, 3.45, {vidrio: VID, marco: NEGRO, nx: 2, ny: 2});
  ventana('fondo', 0.9, 2.5, 4.4, 5.8, 14.7, {vidrio: VID, marco: NEGRO, nx: 2, ny: 2});
}
