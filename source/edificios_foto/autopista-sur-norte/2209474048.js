export const medidas = { ancho: 11.0, fondo: 20.2, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xb5444a, ROJO_OSC = 0x8c3036, MADERA = 0x7a3b28, MADERA_OSC = 0x4a2a20;
  const LADRI = 0x7d4034, BORDE = 0xb9b0a0, VID = 0x2b3338, VID2 = 0x77838a, BLANCO = 0xe6e4dc;

  // Roof slab: top, underside and four edges
  const losa = (a, b, c, d, th, col, borde) => {
    const l = p => [p[0], p[1] - th, p[2]];
    cuad(a, b, c, d, 'liso', col);
    cuad(l(a), l(b), l(c), l(d), 'liso', MADERA_OSC);
    const q = [a, b, c, d];
    for (let i = 0; i < 4; i++) {
      const p = q[i], r = q[(i + 1) % 4];
      cuad(p, r, l(r), l(p), 'liso', borde);
    }
  };

  // ---------- Front wing: gable towards the street ----------
  const CX = 3.95, YA = 6.2, YE = 2.4, S = 3.8 / 3.93;
  const Z0 = 0.12, Z1 = 17.9, ZF = 0.7, ZB = 17.5;
  const yw = x => YA - S * Math.abs(x - CX);

  caja(0.15, 7.75, 0, 0.12, 0.2, 17.7, 'ladrillo', 0x8a5a4a);
  caja(0.5, 7.4, 0, 2.72, ZF, ZB, 'liso', LADRI);
  cuad([0.5, 2.72, ZF], [CX, 2.72, ZF], [7.4, 2.72, ZF], [CX, 6.04, ZF], 'vidrio', VID);
  cuad([0.5, 2.72, ZB], [CX, 2.72, ZB], [7.4, 2.72, ZB], [CX, 6.04, ZB], 'liso', MADERA);

  losa([CX, YA, Z0], [CX, YA, Z1], [0.02, YE, Z1], [0.02, YE, Z0], 0.16, ROJO, BORDE);
  losa([CX, YA, Z0], [CX, YA, Z1], [7.88, YE, Z1], [7.88, YE, Z0], 0.16, ROJO, BORDE);
  caja(CX - 0.1, CX + 0.1, YA - 0.08, YA + 0.05, Z0, Z1, 'liso', ROJO_OSC);

  // Tile courses and ribs on the wing
  for (const s of [-1, 1]) {
    for (let y = 2.65; y < 6.1; y += 0.27) {
      const xa = CX + s * ((YA - y) / S + 0.02), xb = CX + s * ((YA - y - 0.035) / S + 0.02);
      cuad([xa, y, Z0], [xa, y, Z1], [xb, y + 0.035, Z1], [xb, y + 0.035, Z0], 'liso', ROJO_OSC);
    }
    for (let z = 0.5; z < 17.8; z += 0.4) {
      cuad([CX + s * 0.03, YA - 0.01, z], [CX + s * 0.03, YA - 0.01, z + 0.03],
           [CX + s * 3.92, YE + 0.03, z + 0.03], [CX + s * 3.92, YE + 0.03, z], 'liso', 0xa23b41);
    }
  }

  // Gable timber frame
  caja(0.5, 7.4, 2.4, 2.76, 0.5, 0.74, 'liso', 0x8a4128);
  for (const x of [1.65, 2.8, 5.1, 6.25]) {
    const alto = Math.min(yw(x - 0.06), yw(x + 0.06)) - 0.17;
    caja(x - 0.06, x + 0.06, 2.7, alto, 0.58, 0.72, 'liso', MADERA);
  }
  caja(2.7, 5.2, 4.74, 4.86, 0.58, 0.72, 'liso', MADERA);
  cuad([2.8, 4.86, 0.67], [CX, 4.86, 0.67], [5.1, 4.86, 0.67], [CX, 5.96, 0.67], 'vidrio', 0x59605f);
  for (const s of [-1, 1]) {
    cuad([CX, 6.04, 0.6], [CX, 5.86, 0.6], [CX + s * 3.27, 2.7, 0.6], [CX + s * 3.45, 2.7, 0.6], 'liso', MADERA);
  }

  // MOTO MART sign
  caja(2.92, 4.98, 2.84, 4.72, 0.52, 0.7, 'liso', 0x8b8a83);
  pano('frente', 2.98, 4.92, 2.9, 4.66, 0.51, 'liso', BLANCO);
  aviso('frente', 3.08, 4.82, 3.38, 3.84, 0.495, 'MOTO MART', {fondo: BLANCO, tinta: 0x1b1b1b});
  aviso('frente', 3.5, 4.4, 3.1, 3.33, 0.495, 'OFF-ROAD', {fondo: 0xd9a33a, tinta: 0x1b1b1b});
  const fel = (a, b, c, d) => cuad([...a, 0.49], [...b, 0.49], [...c, 0.49], [...d, 0.49], 'liso', 0x1d1d1d);
  fel([3.45, 4.02], [4.25, 4.12], [4.3, 4.28], [3.6, 4.16]);
  fel([4.2, 4.14], [4.5, 4.24], [4.46, 4.36], [4.22, 4.28]);
  fel([3.15, 3.94], [3.5, 4.03], [3.55, 4.12], [3.17, 3.98]);
  fel([4.1, 4.12], [4.22, 4.14], [4.6, 3.98], [4.55, 3.94]);

  // Small green sign and wall lamp
  caja(1.72, 2.12, 2.86, 3.08, 0.6, 0.7, 'liso', 0x2f7a5c);
  caja(1.15, 1.3, 2.78, 2.93, 0.5, 0.7, 'metal', 0x252525);

  // Street-level front: timber panels, glazed centre
  for (let i = 0; i < 6; i++) {
    const x = 0.56 + i * 0.3;
    caja(x, x + 0.26, 0.12, 2.4, 0.65, 0.72, 'liso', i % 2 ? 0x81402f : 0x74382a);
  }
  ventana('frente', 2.45, 3.6, 0.15, 2.36, 0.7, {vidrio: VID2, marco: MADERA, nx: 2, ny: 1});
  ventana('frente', 3.65, 4.8, 0.15, 2.36, 0.7, {vidrio: 0x8f999c, marco: MADERA, nx: 2, ny: 1});
  ventana('frente', 4.85, 6.0, 0.15, 2.36, 0.7, {vidrio: VID2, marco: MADERA, nx: 2, ny: 1});
  ventana('frente', 6.2, 7.25, 0.8, 2.3, 0.7, {vidrio: VID, marco: MADERA_OSC, nx: 2, ny: 1});
  for (const x of [0.5, 2.36, 6.06, 7.28]) {
    caja(x, x + 0.12, 0, 2.42, 0.52, 0.74, 'liso', MADERA_OSC);
  }

  // Wing sides and back
  for (const z of [1.4, 3.4, 5.3]) {
    ventana('der', z, z + 1.4, 0.7, 2.2, 7.4, {vidrio: VID, marco: MADERA_OSC, nx: 2, ny: 1});
  }
  for (const z of [1.6, 4.6, 7.6, 10.6, 13.6]) {
    ventana('izq', z, z + 1.5, 0.9, 2.2, 0.5, {vidrio: VID, marco: MADERA_OSC, nx: 2, ny: 1});
  }
  ventana('der', 14.4, 16.2, 0.9, 2.2, 7.4, {vidrio: VID, marco: MADERA_OSC, nx: 2, ny: 1});
  ventana('fondo', 1.3, 2.9, 0.9, 2.2, ZB, {vidrio: VID, marco: MADERA_OSC, nx: 2, ny: 1});
  ventana('fondo', 4.8, 5.8, 0.12, 2.2, ZB, {vidrio: VID, marco: MADERA_OSC});
  ventana('fondo', 3.1, 4.8, 3.1, 4.5, ZB, {vidrio: VID, marco: MADERA_OSC, nx: 2, ny: 1});

  // Hatch with raised cover on the right slope of the wing
  const W = (y, z, o) => [CX + (YA - y) / S + o, y, z];
  cuad(W(4.7, 2.5, 0.04), W(4.7, 3.7, 0.04), W(3.9, 3.7, 0.04), W(3.9, 2.5, 0.04), 'vidrio', VID);
  losa(W(4.75, 2.4, 0.03), W(4.75, 3.8, 0.03), [6.4, 4.55, 3.8], [6.4, 4.55, 2.4], 0.05, 0xc9c8c0, 0x8d8c86);
  for (const z of [2.45, 3.7]) caja(6.25, 6.3, 3.9, 4.55, z, z + 0.05, 'metal', 0x3a3a3a);

  // ---------- Main volume: tall steep roof, ridge parallel to the street ----------
  const RZ = 10.1, RY = 8.3, M = 5.8 / 3.38;
  const zm = (y, s) => RZ + s * (RY - y) / M;
  const XL = 3.6, XW = 9.8;

  caja(3.7, XW, 0, 3.31, 7.3, 12.9, 'liso', LADRI);
  cuad([XW, 3.31, 7.3], [XW, 3.31, RZ], [XW, 3.31, 12.9], [XW, 8.12, RZ], 'liso', MADERA);
  cuad([3.75, 3.31, 7.3], [3.75, 3.31, RZ], [3.75, 3.31, 12.9], [3.75, 8.12, RZ], 'liso', MADERA);

  for (const s of [-1, 1]) {
    losa([XL, 5.3, zm(5.3, s)], [10.0, 5.3, zm(5.3, s)], [10.0, 2.5, zm(2.5, s)], [XL, 2.5, zm(2.5, s)], 0.18, ROJO, BORDE);
    losa([XL, RY, RZ], [11.0, RY, RZ], [11.0, 5.3, zm(5.3, s)], [XL, 5.3, zm(5.3, s)], 0.18, ROJO, BORDE);
    for (let y = 2.75; y < 8.2; y += 0.29) {
      const x1 = y < 5.3 ? 10.0 : 11.0;
      const za = zm(y, s) + s * 0.02, zb = zm(y + 0.04, s) + s * 0.02;
      cuad([XL, y, za], [x1, y, za], [x1, y + 0.04, zb], [XL, y + 0.04, zb], 'liso', ROJO_OSC);
    }
    for (let x = 3.9; x < 10.95; x += 0.33) {
      const yb = x < 9.95 ? 2.53 : 5.33;
      cuad([x, 8.28, zm(8.28, s) + s * 0.015], [x + 0.03, 8.28, zm(8.28, s) + s * 0.015],
           [x + 0.03, yb, zm(yb, s) + s * 0.015], [x, yb, zm(yb, s) + s * 0.015], 'liso', 0xa23b41);
    }
  }
  caja(XL, 11.0, RY - 0.1, RY + 0.06, RZ - 0.11, RZ + 0.11, 'liso', ROJO_OSC);

  // Projecting attic on the right gable
  caja(9.75, 10.8, 5.2, 5.32, 8.5, 11.7, 'liso', 0xa89a86);
  cuad([10.7, 5.3, 8.46], [10.7, 5.3, RZ], [10.7, 5.3, 11.74], [10.7, 8.12, RZ], 'liso', MADERA);
  ventana('der', 9.45, 10.75, 5.65, 6.75, 10.7, {vidrio: VID, marco: MADERA_OSC, nx: 2, ny: 1});

  // Upper floor glazing and side balcony
  ventana('der', 8.75, 10.05, 3.1, 5.1, XW, {vidrio: VID, marco: MADERA_OSC, nx: 2, ny: 1});
  ventana('der', 10.15, 11.45, 3.1, 5.1, XW, {vidrio: VID, marco: MADERA_OSC, nx: 2, ny: 1});
  caja(9.75, 10.95, 2.82, 3.0, 8.0, 12.2, 'liso', MADERA);
  baranda('der', 8.05, 12.15, 3.0, 10.88, {alto: 0.95, color: 0xb8b3a6, cada: 0.2});
  baranda('frente', 9.85, 10.88, 3.0, 8.06, {alto: 0.95, color: 0xb8b3a6, cada: 0.2});
  baranda('fondo', 9.85, 10.88, 3.0, 12.14, {alto: 0.95, color: 0xb8b3a6, cada: 0.2});
  for (const z of [8.05, 12.0]) caja(10.72, 10.87, 0, 2.84, z, z + 0.15, 'liso', MADERA_OSC);

  // Ground floor of the main volume
  ventana('frente', 8.1, 9.5, 0.1, 2.3, 7.3, {vidrio: VID, marco: MADERA_OSC, nx: 2, ny: 1});
  caja(9.72, 9.86, 0, 2.62, 6.88, 7.02, 'liso', BLANCO);
  ventana('der', 7.8, 9.4, 0.7, 2.3, XW, {vidrio: VID, marco: MADERA_OSC, nx: 2, ny: 1});
  ventana('der', 10.0, 11.0, 0.05, 2.3, XW, {vidrio: VID, marco: MADERA_OSC});
  ventana('fondo', 8.2, 9.5, 0.9, 2.2, 12.9, {vidrio: VID, marco: MADERA_OSC, nx: 2, ny: 1});

  // Large skylight on the front slope
  const P = (x, y, o) => [x, y, zm(y, -1) - o];
  cuad(P(5.75, 7.95, 0.03), P(7.0, 7.95, 0.03), P(7.0, 6.5, 0.03), P(5.75, 6.5, 0.03), 'liso', 0x7a3a38);
  cuad(P(5.83, 7.87, 0.05), P(6.35, 7.87, 0.05), P(6.35, 6.6, 0.05), P(5.83, 6.6, 0.05), 'vidrio', 0x6d7371);
  cuad(P(6.4, 7.87, 0.05), P(6.92, 7.87, 0.05), P(6.92, 6.6, 0.05), P(6.4, 6.6, 0.05), 'vidrio', 0x6d7371);

  // Small dormer with corrugated white awning
  caja(8.25, 9.05, 6.6, 7.22, 9.0, 9.6, 'liso', 0x6b3a34);
  ventana('frente', 8.3, 9.0, 6.66, 7.08, 9.0, {vidrio: VID, marco: 0x5a3230, grosor: 0.05});
  losa([8.1, 7.38, 9.6], [9.2, 7.38, 9.6], [9.2, 7.08, 8.65], [8.1, 7.08, 8.65], 0.05, 0xdedcd4, 0xb0aea6);
  for (let i = 0; i < 7; i++) {
    const x = 8.17 + i * 0.15;
    cuad([x, 7.39, 9.6], [x + 0.05, 7.39, 9.6], [x + 0.05, 7.09, 8.65], [x, 7.09, 8.65], 'liso', 0xa9a79f);
  }

  // Vent on the ridge
  caja(6.13, 6.37, 8.2, 8.55, 9.98, 10.22, 'liso', ROJO_OSC);
  caja(6.05, 6.45, 8.55, 8.65, 9.9, 10.3, 'liso', 0x7a3034);
}
