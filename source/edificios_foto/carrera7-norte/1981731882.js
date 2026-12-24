export const medidas = { ancho: 10.5, fondo: 19.4, alto: 6.62 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e2, GRIS = 0x7d838a, AZUL = 0x24386f, ROJO = 0xc2242c;
  const FRANJA = 0x2c5488, GRISAV = 0x65676b, NEGRO = 0x17181b, TINTA = 0xffffff;
  const XL = 0.04, XR = 10.44, ZB = 19.3;

  // flat polygon on the front, at depth z
  const f = (pts, z, col) => cuad(
    [pts[0][0], pts[0][1], z], [pts[1][0], pts[1][1], z],
    [pts[2][0], pts[2][1], z], [pts[3][0], pts[3][1], z], 'liso', col);

  // ---------- MASSING ----------
  caja(XL, XR, 0, 2.6, 7, ZB, 'liso', 0xd4d4d1);           // rear ground floor
  caja(XL, 0.3, 0, 2.6, 0.45, 7, 'liso', 0xc9cac9);        // workshop side walls
  caja(10.18, XR, 0, 2.6, 0.45, 7, 'liso', 0xdcdcda);
  caja(XL, XR, 2.6, 5.85, 0, ZB, 'liso', BLANCO);          // upper floor
  cuad([XL, 2.595, 0], [XR, 2.595, 0], [XR, 2.595, 7], [XL, 2.595, 7], 'liso', 0x34363a);

  // parapets and sheet roof
  caja(XL, XR, 5.85, 6.35, 0, 0.25, 'liso', BLANCO);
  caja(XL, 0.24, 5.85, 6.42, 0.25, ZB, 'liso', 0xd0d0cc);
  caja(10.24, XR, 5.85, 6.5, 0.25, ZB, 'liso', BLANCO);
  caja(0.24, 10.24, 5.85, 6.1, ZB - 0.2, ZB, 'liso', 0xd0d0cc);
  inclinado(0.24, 10.24, 6.25, 0.25, 5.9, ZB - 0.2, 'metal', 0x8f9496);
  for (let i = 1; i < 14; i++) {
    const x = 0.24 + i * 10 / 14;
    inclinado(x - 0.03, x + 0.03, 6.27, 0.25, 5.92, ZB - 0.2, 'metal', 0x74797c);
  }
  for (const z of [6, 12]) {
    for (const x of [2.4, 7.0]) {
      const yz = 6.25 - 0.35 * (z - 0.25) / 18.85;
      inclinado(x, x + 1.0, yz + 0.035, z, yz - 0.005, z + 2.2, 'liso', 0xc5d0d2);
    }
  }

  // ---------- GROUND FLOOR: THREE OPEN WORKSHOP BAYS ----------
  const pilares = [[XL, 0.42], [3.2, 3.7], [6.74, 7.2], [10.08, XR]];
  for (const [a, b] of pilares) {
    caja(a, b, 0, 2.6, 0, 0.45, 'liso', GRIS);
    pano('frente', a, b, 0, 0.14, -0.012, 'liso', 0x55595e);
  }
  caja(0.3, 10.18, 0, 0.04, 0.02, 7, 'liso', 0x285aa0);
  // back wall of the workshop
  pano('frente', 0.3, 10.18, 0.04, 1.0, 6.98, 'liso', 0x24406f);
  pano('frente', 0.3, 10.18, 1.0, 1.1, 6.97, 'liso', ROJO);
  pano('frente', 0.3, 10.18, 1.1, 2.58, 6.98, 'liso', 0x8e9192);
  pano('frente', 1.3, 1.9, 1.35, 2.2, 6.95, 'liso', 0xd8d8d4);
  pano('frente', 2.1, 2.6, 1.35, 2.2, 6.95, 'liso', 0xc8c9c7);
  pano('frente', 4.9, 5.3, 1.3, 2.3, 6.95, 'liso', 0xdadad6);
  caja(7.9, 9.4, 0.04, 2.1, 6.9, 7, 'metal', 0x3c4147);
  // side wall stripes
  pano('der', 0.45, 7, 0.04, 1.0, 0.315, 'liso', 0x24406f);
  pano('izq', 0.45, 7, 0.04, 1.0, 10.165, 'liso', 0x24406f);
  // vehicle ramps with yellow tips
  for (const [a, b] of [[4.35, 4.85], [5.75, 6.25]]) {
    caja(a, b, 0.04, 0.14, 0.75, 5.5, 'metal', 0x74777a);
    inclinado(a, b, 0.045, 0.35, 0.14, 0.75, 'liso', 0xe0ac35);
  }
  caja(4.85, 5.75, 0.04, 0.05, 0.75, 5.5, 'liso', 0x25272b);
  // painted floor stripes
  for (let i = 0; i < 9; i++) {
    const z = 0.9 + i * 0.42;
    techo(3.72, 4.25, z, z + 0.2, 0.05, 'liso', 0xd9dcdc);
  }
  // rolled shutters under the lintel
  const vanos = [[0.42, 3.2], [3.7, 6.74], [7.2, 10.08]];
  for (const [a, b] of vanos) {
    caja(a, b, 2.36, 2.6, 0.14, 0.42, 'metal', 0x303338);
    cuad([a, 2.36, 0.14], [b, 2.36, 0.14], [b, 2.36, 0.42], [a, 2.36, 0.42], 'liso', 0x202226);
    caja(a, a + 0.05, 0, 2.4, 0.18, 0.28, 'metal', 0x4a4e53);
    caja(b - 0.05, b, 0, 2.4, 0.18, 0.28, 'metal', 0x4a4e53);
  }

  // ---------- BLUE AND RED BELT ----------
  caja(XL, XR, 2.68, 2.96, -0.08, 0, 'liso', FRANJA);
  caja(XL, XR, 2.59, 2.68, -0.1, 0, 'liso', ROJO);
  cuad([XL, 2.59, -0.1], [XR, 2.59, -0.1], [XR, 2.59, 0], [XL, 2.59, 0], 'liso', 0x8c1c22);
  aviso('frente', 4.92, 5.45, 2.71, 2.86, -0.095, '126-23', {fondo: 0xe6e6e2, tinta: 0x15161a});

  // ---------- LARGE UPPER WINDOWS WITH VINYL GRAPHICS ----------
  const wy0 = 3.02, wy1 = 4.92;
  const op = {marco: 0xc9cccd, grosor: 0.05, saliente: 0.1};
  // Window 1: oil
  ventana('frente', 0.5, 3.2, wy0, wy1, 0, {...op, vidrio: 0x2a1a20});
  f([[1.25, 4.86], [3.14, 4.86], [3.14, 3.95], [2.3, 3.75]], -0.03, 0x20386f);
  f([[1.85, 3.08], [3.14, 3.08], [3.14, 4.25], [2.5, 3.72]], -0.04, 0xb3252d);
  f([[0.56, 3.95], [0.56, 4.35], [1.5, 4.05], [1.75, 3.85]], -0.03, 0x5a1c20);
  aviso('frente', 0.6, 1.72, 3.68, 3.84, -0.05, '-MECÁNICA RÁPIDA', {fondo: 0x24161b, tinta: TINTA});
  aviso('frente', 0.6, 1.45, 3.5, 3.65, -0.05, '-MECÁNICA', {fondo: 0x24161b, tinta: TINTA});
  aviso('frente', 0.66, 1.6, 3.35, 3.5, -0.05, 'ESPECIALIZADA', {fondo: 0x24161b, tinta: TINTA});
  aviso('frente', 0.6, 1.72, 3.15, 3.31, -0.05, '-CAMBIO DE ACEITE', {fondo: 0x24161b, tinta: TINTA});
  // oil bottle
  f([[2.12, 3.1], [2.92, 3.1], [2.92, 4.3], [2.12, 4.3]], -0.055, 0x54585e);
  f([[2.12, 4.3], [2.92, 4.3], [2.86, 4.62], [2.55, 4.62]], -0.055, 0x5d6167);
  f([[2.6, 4.62], [2.84, 4.62], [2.84, 4.82], [2.6, 4.82]], -0.055, 0x2c2e32);
  f([[2.2, 3.2], [2.84, 3.2], [2.84, 4.2], [2.2, 4.2]], -0.065, 0xd3d8de);
  aviso('frente', 2.2, 2.84, 3.98, 4.2, -0.075, 'ACDelco', {fondo: 0x1f3c86, tinta: TINTA});
  aviso('frente', 2.24, 2.8, 3.76, 3.92, -0.075, 'dexos1', {fondo: 0xd3d8de, tinta: 0x23262b});
  aviso('frente', 2.24, 2.8, 3.52, 3.68, -0.075, 'ENGINE OIL', {fondo: 0xd3d8de, tinta: 0x1f3c86});
  aviso('frente', 2.24, 2.8, 3.34, 3.5, -0.075, 'SAE 5W-30', {fondo: 0xd3d8de, tinta: 0x1f3c86});
  f([[2.2, 3.2], [2.84, 3.2], [2.84, 3.29], [2.2, 3.29]], -0.075, 0x1f3c86);

  // Window 2: batteries
  ventana('frente', 3.76, 6.7, wy0, wy1, 0, {...op, vidrio: 0x1c3260});
  f([[4.75, 3.08], [6.64, 3.08], [6.64, 4.84], [6.35, 4.55]], -0.03, 0xb3252d);
  f([[3.82, 3.08], [4.75, 3.08], [5.15, 3.45], [3.82, 3.6]], -0.03, 0x1b2c55);
  for (let i = 0; i < 4; i++)
    aviso('frente', 6.08, 6.62, 3.3 + i * 0.25, 3.5 + i * 0.25, -0.04, 'ACDelco', {fondo: 0xb3252d, tinta: 0x7c1a22});
  aviso('frente', 3.9, 4.84, 4.56, 4.78, -0.05, 'ACDelco', {fondo: 0x1c3260, tinta: TINTA});
  f([[3.92, 4.52], [4.8, 4.52], [4.8, 4.545], [3.92, 4.545]], -0.05, ROJO);
  aviso('frente', 3.88, 4.82, 4.2, 4.45, -0.05, 'VENTA DE', {fondo: 0x1c3260, tinta: TINTA});
  aviso('frente', 3.88, 4.84, 3.92, 4.17, -0.05, 'BATERÍAS', {fondo: 0x1c3260, tinta: TINTA});
  f([[5.2, 3.36], [6.1, 3.22], [6.1, 4.2], [5.2, 4.14]], -0.055, 0x1b1c1f);
  f([[6.1, 3.22], [6.45, 3.36], [6.45, 4.24], [6.1, 4.2]], -0.055, 0x0e0f11);
  f([[5.2, 4.14], [6.1, 4.2], [6.45, 4.24], [5.6, 4.3]], -0.055, 0x34363a);
  f([[5.28, 3.5], [6.02, 3.44], [6.02, 4.08], [5.28, 4.04]], -0.065, 0x292a2d);
  aviso('frente', 5.32, 5.82, 3.86, 4.01, -0.075, 'ACDelco', {fondo: 0x292a2d, tinta: TINTA});
  f([[5.48, 3.55], [5.72, 3.54], [5.72, 3.66], [5.48, 3.67]], -0.075, 0xe2e2de);
  f([[5.78, 3.56], [6.0, 3.54], [6.0, 3.84], [5.92, 3.84]], -0.075, 0xb9965a);

  // Window 3: suspension
  ventana('frente', 7.16, 10.02, wy0, wy1, 0, {...op, vidrio: 0x30191c});
  f([[8.8, 3.08], [9.96, 3.08], [9.96, 4.3], [9.55, 4.05]], -0.03, 0xb3252d);
  f([[7.22, 3.08], [8.95, 3.08], [9.6, 4.04], [7.22, 4.04]], -0.04, 0x20418b);
  f([[7.22, 4.45], [8.1, 4.3], [8.75, 4.5], [7.22, 4.62]], -0.03, 0x6e2226);
  f([[8.65, 4.12], [9.1, 4.12], [9.5, 4.8], [8.95, 4.72]], -0.03, 0x9a3230);
  f([[9.3, 4.2], [9.8, 4.35], [9.94, 4.84], [9.55, 4.8]], -0.03, 0x7f2828);
  f([[7.7, 4.68], [7.95, 4.62], [8.05, 4.84], [7.85, 4.84]], -0.03, 0xa83434);
  aviso('frente', 7.38, 8.3, 3.68, 3.89, -0.055, 'ACDelco', {fondo: 0x20418b, tinta: TINTA});
  f([[7.4, 3.64], [8.24, 3.64], [8.24, 3.665], [7.4, 3.665]], -0.055, ROJO);
  aviso('frente', 7.38, 8.15, 3.43, 3.57, -0.055, '-SUSPENSIÓN', {fondo: 0x20418b, tinta: TINTA});
  aviso('frente', 7.38, 8.72, 3.28, 3.42, -0.055, '-REVISIÓN DE FRENOS', {fondo: 0x20418b, tinta: TINTA});
  aviso('frente', 7.38, 8.13, 3.13, 3.27, -0.055, '-ALINEACIÓN', {fondo: 0x20418b, tinta: TINTA});
  for (let i = 0; i < 3; i++)
    aviso('frente', 9.3, 9.9, 3.14 + i * 0.25, 3.34 + i * 0.25, -0.04, 'ACDelco', {fondo: 0xb3252d, tinta: 0x7c1a22});

  // projecting sills
  for (const [a, b] of [[0.46, 3.24], [3.72, 6.74], [7.12, 10.06]])
    caja(a, b, 2.96, 3.02, -0.12, 0, 'liso', 0xd5d6d5);

  // small decal on the left pier
  pano('frente', 0.12, 0.34, 3.05, 3.27, -0.015, 'liso', NEGRO);
  f([[0.23, 3.08], [0.31, 3.16], [0.23, 3.24], [0.15, 3.16]], -0.025, 0xd9a92c);

  // ---------- CONTINUOUS PROJECTING SIGN ----------
  const zs = -0.35, sy0 = 5.3, sy1 = 6.3;
  caja(0, 10.5, sy0, sy1, zs, 0.02, 'liso', GRISAV);
  cuad([0, sy0, zs], [10.5, sy0, zs], [10.5, sy0, 0.02], [0, sy0, 0.02], 'liso', 0xb4b6b7);
  f([[0, 5.57], [4.7, 5.57], [5.35, 6.3], [0, 6.3]], zs - 0.015, AZUL);
  f([[4.7, 5.57], [10.5, 5.57], [10.5, 6.3], [5.35, 6.3]], zs - 0.015, ROJO);
  caja(0, 10.5, 5.27, 5.31, zs - 0.03, zs + 0.03, 'metal', 0xb9bcbe);
  aviso('frente', 0.35, 1.55, 5.92, 6.18, zs - 0.03, 'ACDelco', {fondo: AZUL, tinta: TINTA});
  f([[0.38, 5.875], [1.45, 5.875], [1.48, 5.905], [0.4, 5.905]], zs - 0.03, ROJO);
  aviso('frente', 0.3, 1.55, 5.67, 5.83, zs - 0.03, 'CENTRO AUTOMOTRIZ', {fondo: AZUL, tinta: TINTA});
  aviso('frente', 6.05, 7.95, 5.82, 6.02, zs - 0.03, 'Atendemos todas las marcas', {fondo: ROJO, tinta: TINTA});
  aviso('frente', 8.3, 10.2, 5.82, 6.12, zs - 0.03, 'QUICK STOP', {fondo: ROJO, tinta: TINTA});
  const serv = [[0.25, 1.4, 'CAMBIO DE ACEITE'], [2.65, 3.2, 'FILTROS'],
    [4.2, 5.55, 'PASTILLAS DE FRENOS'], [6.45, 7.1, 'BATERÍAS'], [8.2, 9.15, 'CONTACTO']];
  for (const [a, b, t] of serv)
    aviso('frente', a, b, 5.36, 5.51, zs - 0.015, t, {fondo: GRISAV, tinta: TINTA});
  f([[7.94, 5.43], [8.02, 5.36], [8.1, 5.43], [8.02, 5.5]], zs - 0.015, 0xe8e8e8);
  // brackets underneath
  for (const x of [0.45, 3.45, 6.95, 10.1])
    caja(x - 0.025, x + 0.025, 5.14, 5.3, -0.2, 0, 'metal', 0xa9acae);

  // white cap with rounded left end
  caja(0.42, 10.5, 6.3, 6.6, -0.31, 0.3, 'liso', 0xeeeeec);
  const curva = [[0.06, 6.3], [0.1, 6.42], [0.2, 6.52], [0.32, 6.58], [0.42, 6.6]];
  for (let i = 0; i < 4; i++) {
    const [xa, ya] = curva[i], [xb, yb] = curva[i + 1];
    for (const z of [-0.31, 0.3])
      cuad([xa, 6.3, z], [xb, 6.3, z], [xb, yb, z], [xa, ya, z], 'liso', 0xeeeeec);
    cuad([xa, ya, -0.31], [xb, yb, -0.31], [xb, yb, 0.3], [xa, ya, 0.3], 'liso', 0xeeeeec);
  }
  for (const x of [2.6, 5.2, 7.8])
    pano('frente', x, x + 0.015, 6.3, 6.6, -0.32, 'liso', 0xb9bab9);

  // ---------- RIGHT SIDE: WHITE WALL ----------
  pano('der', 0, ZB, 0, 1.95, 10.452, 'liso', 0xc4c6c6);
  pano('der', 0, ZB, 1.95, 2.2, 10.465, 'liso', 0xe0a526);
  caja(XR, 10.47, 5.3, 6.45, 0.35, 5.2, 'liso', 0x24292c);
  aviso('der', 0.7, 2.5, 5.85, 6.25, 10.482, 'ACDelco', {fondo: 0x24292c, tinta: 0xd5d8d8});
  aviso('der', 2.9, 4.9, 5.85, 6.2, 10.482, 'QUICK STOP', {fondo: 0x24292c, tinta: 0xb9bcbc});
  aviso('der', 0.7, 4.8, 5.45, 5.7, 10.482, 'CENTRO AUTOMOTRIZ', {fondo: 0x24292c, tinta: 0xaeb2b2});
  pano('der', 0.8, 2.5, 2.4, 3.6, 10.465, 'liso', 0x1d1d1c);
  pano('der', 0.95, 2.35, 3.05, 3.45, 10.478, 'liso', 0xd2a02c);
  pano('der', 0.95, 1.6, 2.55, 2.9, 10.478, 'liso', 0xb98c2a);
  pano('der', 1.75, 2.35, 2.55, 2.9, 10.478, 'liso', 0x77746a);
  caja(XR, 10.495, 0, 6.3, 6.0, 6.08, 'liso', 0xbfc1c1);

  // ---------- LEFT SIDE: BLANK PARTY WALL ----------
  pano('izq', 0.5, ZB, 0, 2.6, 0.025, 'concreto', 0xa9a8a2);
  pano('izq', 0.5, ZB, 2.6, 5.85, 0.025, 'concreto', 0xb8b7b1);

  // ---------- BACK (inferred) ----------
  rejilla(0.5, 10.0, 3.5, 4.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x46545c, marco: 0xb5b8b9, nx: 3, ny: 1});
  }, {margenX: 0.6, margenY: 0});
  caja(1.2, 2.2, 0, 2.15, ZB, ZB + 0.05, 'metal', 0x595e63);
  ventana('fondo', 4.3, 6.1, 1.2, 2.1, ZB, {vidrio: 0x46545c, marco: 0xb5b8b9, nx: 2});
  pano('fondo', XL, XR, 2.6, 2.78, ZB + 0.015, 'liso', 0xb9bab8);
}
