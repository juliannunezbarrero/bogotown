export const medidas = { ancho: 11.6, fondo: 32.4, alto: 7.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcda, BEIGE = 0xb9ab92, LADR = 0x94694f, LADR2 = 0x85604b;
  const ROJO = 0x6e2b25, TEJA = 0xa06a4e, TEJA2 = 0xb57f61, MADERA = 0x5e3328;
  const GRIS = 0x62676b, NEGRO = 0x26262a, VID = 0x56646c, LETRERO = 0xc9cac8;

  // ---------- Main two-storey house ----------
  caja(0, 8.15, 0, 6.12, 0.4, 14, 'ladrillo', LADR);
  // white plaster: left bay full height, band under the brick on the right
  caja(0, 5.0, 0, 6.12, 0.3, 0.42, 'liso', BLANCO);
  caja(5.0, 8.2, 0, 3.75, 0.3, 0.42, 'liso', BLANCO);
  caja(8.13, 8.2, 0, 3.75, 0.3, 2.3, 'liso', BLANCO);
  // unpainted beige plaster on the ground floor
  pano('frente', 4.5, 7.95, 0, 2.95, 0.285, 'concreto', BEIGE);
  pano('frente', 3.9, 4.5, 0, 1.5, 0.285, 'concreto', BEIGE);
  // grey plinth
  pano('frente', 0, 0.75, 0, 0.3, 0.28, 'liso', 0xaaa9a5);
  pano('frente', 3.4, 3.9, 0, 0.3, 0.28, 'liso', 0xaaa9a5);

  // roller shutter
  caja(0.75, 3.35, 0, 2.55, 0.24, 0.32, 'metal', 0x3a3a3d);
  for (let i = 0; i < 16; i++) {
    caja(0.85, 3.25, 0.06 + i * 0.15, 0.15 + i * 0.15, 0.21, 0.25, 'metal', 0x505154);
  }

  // upper windows of the main facade
  ventana('frente', 1.55, 2.65, 5.2, 5.95, 0.3, {vidrio: VID, marco: MADERA, nx: 2, ny: 1});
  ventana('frente', 6.1, 7.4, 4.68, 5.9, 0.4, {vidrio: VID, marco: MADERA, grosor: 0.1, nx: 3, ny: 2});

  // round medallion sign
  const disco = (cx, cy, r, z, col) => {
    const n = 32, P = (i) => {
      const a = i * 2 * Math.PI / n;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), z];
    };
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], P(i), P(i + 1), P(i + 2), 'liso', col);
  };
  const mx = 2.05, my = 4.25, mr = 0.88;
  for (let i = 0; i < 32; i++) {
    const a = i * Math.PI / 16, b = (i + 1) * Math.PI / 16;
    const xa = mx + mr * Math.cos(a), ya = my + mr * Math.sin(a);
    const xb = mx + mr * Math.cos(b), yb = my + mr * Math.sin(b);
    cuad([xa, ya, 0.3], [xb, yb, 0.3], [xb, yb, 0.14], [xa, ya, 0.14], 'liso', 0x77777a);
  }
  disco(mx, my, mr, 0.14, 0x8a8886);
  disco(mx, my, mr - 0.06, 0.13, 0xd6d3cc);
  aviso('frente', mx - 0.55, mx + 0.55, my + 0.32, my + 0.54, 0.12, 'THE WINE', {fondo: 0xd6d3cc, tinta: 0xb5473f});
  aviso('frente', mx - 0.45, mx + 0.45, my - 0.56, my - 0.34, 0.12, 'STORE', {fondo: 0xd6d3cc, tinta: 0xb5473f});
  // compass star
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4, L = k % 2 ? 0.2 : 0.3, w = 0.045;
    const c = Math.cos(a), s = Math.sin(a);
    cuad([mx, my, 0.115], [mx + c * 0.1 - s * w, my + s * 0.1 + c * w, 0.115],
      [mx + c * L, my + s * L, 0.115], [mx + c * 0.1 + s * w, my + s * 0.1 - c * w, 0.115], 'liso', 0xc2a45f);
  }

  // wrap-around light box sign
  caja(4.1, 8.4, 3.68, 4.62, 0.08, 0.42, 'metal', 0x8b8d8e);
  caja(8.1, 8.4, 3.68, 4.62, 0.08, 4.5, 'metal', 0x8b8d8e);
  pano('frente', 4.15, 8.35, 3.73, 4.57, 0.065, 'liso', LETRERO);
  aviso('frente', 4.3, 8.25, 4.12, 4.54, 0.05, 'THE WINE STORE', {fondo: LETRERO, tinta: 0xb3201f});
  aviso('frente', 5.9, 8.25, 3.77, 4.1, 0.05, 'THE WINE BAR', {fondo: LETRERO, tinta: 0x4a4a4c});
  pano('der', 0.13, 4.45, 3.73, 4.57, 8.415, 'liso', LETRERO);
  aviso('der', 0.25, 4.3, 4.12, 4.54, 8.43, 'THE WINE STORE', {fondo: LETRERO, tinta: 0xb3201f});
  aviso('der', 1.9, 4.3, 3.77, 4.1, 8.43, 'THE WINE BAR', {fondo: LETRERO, tinta: 0x8a8a8a});

  // relocation banners
  aviso('frente', 3.05, 5.5, 3.02, 3.6, 0.265, 'NOS TRASLADAMOS', {fondo: NEGRO, tinta: 0xf0f0f0});
  aviso('frente', 3.05, 4.35, 2.68, 3.02, 0.265, 'NUEVA DIRECCION', {fondo: 0x7a2036, tinta: 0xf0f0f0});
  aviso('frente', 4.35, 5.5, 2.68, 3.02, 0.265, 'CL 81 # 11-41', {fondo: 0xe2e2e0, tinta: 0x333333});
  aviso('der', 0.45, 2.25, 3.0, 3.6, 8.22, 'NOS TRASLADAMOS', {fondo: NEGRO, tinta: 0xf0f0f0});
  aviso('der', 0.45, 2.25, 2.7, 3.0, 8.22, 'NUEVA DIRECCION', {fondo: 0x7a2036, tinta: 0xf0f0f0});

  // boarded shop window with paper notice
  ventana('frente', 5.3, 7.25, 1.2, 2.4, 0.285, {vidrio: 0xa58058, marco: 0x6f5137, grosor: 0.09});
  aviso('frente', 5.8, 6.95, 1.85, 2.22, 0.2, 'NOS TRASLADAMOS', {fondo: 0xe6e6e2, tinta: 0x333333});
  aviso('frente', 5.8, 6.95, 1.55, 1.85, 0.2, 'CALLE 81 # 11-41', {fondo: 0xe6e6e2, tinta: 0x333333});
  caja(5.8, 6.95, 1.35, 2.22, 0.21, 0.29, 'liso', 0xe6e6e2);

  // low white wall edging the forecourt
  caja(4.8, 8.2, 0, 0.32, -0.9, -0.76, 'liso', BLANCO);
  cuad([4.8, 0.32, -0.9], [8.2, 0.32, -0.9], [8.2, 0.65, -0.9], [4.8, 0.34, -0.9], 'liso', BLANCO);
  cuad([4.8, 0.32, -0.76], [8.2, 0.32, -0.76], [8.2, 0.65, -0.76], [4.8, 0.34, -0.76], 'liso', BLANCO);
  cuad([4.8, 0.34, -0.9], [8.2, 0.65, -0.9], [8.2, 0.65, -0.76], [4.8, 0.34, -0.76], 'liso', 0xe6e6e3);
  caja(8.06, 8.2, 0, 0.65, -0.9, 0.32, 'liso', BLANCO);

  // ---------- Right side facade (brick) ----------
  caja(8.14, 8.26, 1.35, 2.05, 1.0, 1.55, 'metal', 0x8d9190);
  pano('der', 1.08, 1.47, 1.6, 1.95, 8.27, 'liso', 0x4c5254);
  // upper window with sloping awning
  ventana('der', 5.2, 6.7, 4.35, 5.4, 8.15, {vidrio: VID, marco: MADERA, grosor: 0.09, nx: 2, ny: 2});
  cuad([8.15, 5.75, 5.0], [8.15, 5.75, 6.9], [8.75, 5.4, 6.9], [8.75, 5.4, 5.0], 'liso', 0x6a3b35);
  cuad([8.75, 5.4, 5.0], [8.75, 5.4, 6.9], [8.75, 5.27, 6.9], [8.75, 5.27, 5.0], 'liso', 0x59302b);
  ventana('der', 9.3, 10.6, 4.2, 5.5, 8.15, {vidrio: VID, marco: 0x3f3a38, nx: 3, ny: 3});
  ventana('der', 11.8, 12.9, 4.2, 5.5, 8.15, {vidrio: VID, marco: 0x3f3a38, nx: 2, ny: 3});
  // ground floor behind the gate
  caja(8.13, 8.2, 0, 2.3, 5.4, 6.5, 'liso', MADERA);
  ventana('der', 7.6, 9.2, 1.0, 2.3, 8.15, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
  ventana('der', 10.6, 12.2, 1.0, 2.3, 8.15, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
  // concrete floor band, conduits and downpipes
  caja(8.13, 8.2, 3.2, 3.38, 4.5, 14, 'concreto', 0x7e6555);
  caja(8.13, 8.23, 3.55, 3.61, 4.5, 13.9, 'metal', 0x3c3a3a);
  caja(8.13, 8.25, 0, 6.12, 8.2, 8.32, 'metal', 0x4d3a34);
  caja(8.13, 8.25, 0, 6.12, 13.4, 13.52, 'metal', 0x4d3a34);
  caja(8.13, 8.25, 4.6, 6.12, 0.55, 0.67, 'metal', ROJO);

  // side yard: grey metal gate and brick pier
  caja(8.15, 10.1, 0.08, 2.2, 4.36, 4.42, 'metal', GRIS);
  for (let i = 0; i <= 4; i++) {
    const x = 8.2 + i * 0.46;
    caja(x, x + 0.06, 0, 2.28, 4.31, 4.44, 'metal', 0x4c5155);
  }
  caja(8.15, 10.1, 2.16, 2.24, 4.31, 4.44, 'metal', 0x4c5155);
  caja(8.15, 10.1, 1.05, 1.12, 4.31, 4.44, 'metal', 0x4c5155);
  caja(10.08, 11.6, 0, 2.75, 4.31, 4.65, 'ladrillo', 0xa8755a);
  caja(10.05, 11.6, 2.75, 2.83, 4.28, 4.68, 'ladrillo', 0x8b5d47);
  caja(11.42, 11.6, 0, 2.5, 4.6, 14.05, 'ladrillo', LADR2);
  caja(8.1, 11.6, 0, 0.06, 4.4, 14.05, 'concreto', 0x8f8c86);
  // satellite dish on the sign end
  caja(8.13, 8.75, 3.0, 3.05, 4.7, 4.75, 'metal', 0x777777);
  caja(8.7, 8.75, 3.0, 3.3, 4.7, 4.75, 'metal', 0x777777);
  for (let i = 0; i < 12; i += 2) {
    const q = (k) => {
      const a = k * Math.PI / 6;
      return [8.72 + 0.33 * Math.cos(a), 3.3 + 0.42 * Math.sin(a), 4.68];
    };
    cuad([8.72, 3.3, 4.74], q(i), q(i + 1), q(i + 2), 'liso', 0xd5d5d2);
  }

  // ---------- Clay tile hipped roof ----------
  const E = 6.27, R = 7.5, X1 = 8.6, Z0 = -0.35, Z1 = 14.2;
  const RA = 3.95, RB = 4.35, ZA = 4.0, ZB = 10.0;
  caja(0, X1, 6.08, E, Z0, Z1, 'liso', ROJO);
  // gutters
  caja(5.0, X1, 6.12, 6.25, Z0 - 0.1, Z0 + 0.01, 'metal', 0x7c302a);
  caja(X1 - 0.01, X1 + 0.1, 6.12, 6.25, Z0, Z1, 'metal', 0x5a3530);
  cuad([0, E, Z0], [X1, E, Z0], [RB, R, ZA], [RA, R, ZA], 'liso', TEJA);
  cuad([0, E, Z1], [X1, E, Z1], [RB, R, ZB], [RA, R, ZB], 'liso', TEJA);
  cuad([0, E, Z0], [0, E, Z1], [RA, R, ZB], [RA, R, ZA], 'liso', TEJA);
  cuad([X1, E, Z0], [X1, E, Z1], [RB, R, ZB], [RB, R, ZA], 'liso', TEJA);
  caja(RA, RB, R - 0.06, R + 0.09, ZA, ZB, 'liso', 0x8f5a42);
  // tile rolls: from the eave (ax, az) towards the ridge (dx, dz), fraction t
  const teja = (ax, az, dx, dz, t, wx, wz, col) => {
    const bx = ax + dx * t, bz = az + dz * t, by = E + (R - E) * t, h = 0.07;
    cuad([ax - wx, E, az - wz], [ax, E + h, az], [bx, by + h, bz], [bx - wx, by, bz - wz], 'liso', col);
    cuad([ax + wx, E, az + wz], [ax, E + h, az], [bx, by + h, bz], [bx + wx, by, bz + wz], 'liso', col);
  };
  const tonos = [TEJA2, 0xa8705a, 0xbb8a6c, 0x98614a];
  for (let i = 0; i < 30; i++) {
    const x = 0.2 + i * 0.282;
    const t = Math.min(1, x / RA, (X1 - x) / (X1 - RB));
    teja(x, Z0, 0, ZA - Z0, t, 0.09, 0, tonos[(i * 7) % 4]);
    teja(x, Z1, 0, ZB - Z1, t, 0.09, 0, tonos[(i * 5) % 4]);
  }
  for (let i = 0; i < 48; i++) {
    const z = Z0 + 0.2 + i * 0.3;
    const t = Math.min(1, (z - Z0) / (ZA - Z0), (Z1 - z) / (Z1 - ZB));
    teja(X1, z, RB - X1, 0, t, 0, 0.09, tonos[(i * 7) % 4]);
    // keep the left rolls inside the lot line
    teja(0, z, RA, 0, t, 0, 0.09, tonos[(i * 5) % 4]);
  }

  // ---------- Rear wing (inferred), full lot width ----------
  caja(0, 11.6, 0, 5.75, 14, 32.1, 'ladrillo', LADR2);
  techo(0.15, 11.45, 14.3, 31.95, 5.77, 'concreto', 0x8a8580);
  caja(0, 0.15, 5.75, 6.05, 14.2, 32.1, 'concreto', 0x9b958c);
  caja(11.45, 11.6, 5.75, 6.05, 14, 32.1, 'concreto', 0x9b958c);
  caja(0, 11.6, 5.75, 6.05, 31.95, 32.1, 'concreto', 0x9b958c);
  caja(8.6, 11.6, 5.75, 6.05, 14, 14.15, 'concreto', 0x9b958c);
  // wall closing the side yard
  ventana('frente', 9.0, 10.8, 4.0, 5.2, 14, {vidrio: VID, marco: 0x3f3a38, nx: 3, ny: 2});
  ventana('frente', 9.0, 10.8, 1.0, 2.3, 14, {vidrio: VID, marco: 0x3f3a38, nx: 3, ny: 2});
  // back facade
  rejilla(0.4, 11.2, 3.3, 5.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 32.1, {vidrio: VID, marco: 0x4a4340, nx: 2, ny: 2});
  }, {margenX: 0.55, margenY: 0.4});
  rejilla(3.1, 11.2, 0.6, 2.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 32.1, {vidrio: VID, marco: 0x4a4340, nx: 2, ny: 2});
  }, {margenX: 0.55, margenY: 0.35});
  caja(1.1, 2.2, 0, 2.2, 32.08, 32.15, 'liso', MADERA);
  caja(0, 11.6, 2.85, 3.03, 32.08, 32.15, 'concreto', 0x9b958c);
  // roof lights and water tank
  caja(3.2, 5.2, 5.75, 6.15, 18, 20.5, 'concreto', 0x9b958c);
  techo(3.3, 5.1, 18.1, 20.4, 6.17, 'vidrio', 0x7d8f97);
  caja(6.6, 8.6, 5.75, 6.15, 23, 25.5, 'concreto', 0x9b958c);
  techo(6.7, 8.5, 23.1, 25.4, 6.17, 'vidrio', 0x7d8f97);
  caja(1.2, 2.6, 5.75, 6.95, 28.5, 29.9, 'liso', 0x55595c);
}
