export const medidas = { ancho: 17.0, fondo: 22.2, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcdc6ae, CREMA2 = 0xc2bba3, BLANCO = 0xdcdad2, NEGRO = 0x1d1c1e;
  const TEJA = 0xa8694c, TEJA2 = 0x8f563e, TEJAV = 0x5f4a3c, MADERA = 0x3d3029;
  const VID = 0x2c353b, MARCO = 0xd8d8d4, OSC = 0x25272a, ORO = 0xc9a54a, PIEDRA = 0xbdb6a2;
  const F = 1.5;    // house facade plane
  const S = 2.0;    // left shop facade plane
  const XL = 5.3, XR = 15.5, ZB = 13.0;

  // main roof profile, gable facing the street
  const L = x => 6.7 + 0.469 * (x - 5.0);
  const R = x => 6.3 + 0.348 * (16.0 - x);
  const RX = 9.2, RY = 8.67;

  // tile ribs running down the slope along x
  const ribX = (xa, ya, xb, yb, z, col) => {
    const w = 0.09, h = 0.07;
    cuad([xa, ya, z - w], [xb, yb, z - w], [xb, yb + h, z], [xa, ya + h, z], 'liso', col);
    cuad([xa, ya + h, z], [xb, yb + h, z], [xb, yb, z + w], [xa, ya, z + w], 'liso', col);
  };
  // tile ribs running down the slope along z
  const ribZ = (x, ya, za, yb, zb, col) => {
    const w = 0.08, h = 0.07;
    cuad([x - w, ya, za], [x - w, yb, zb], [x, yb + h, zb], [x, ya + h, za], 'liso', col);
    cuad([x, ya + h, za], [x, yb + h, zb], [x + w, yb, zb], [x + w, ya, za], 'liso', col);
  };

  // ---------- MAIN HOUSE: volumes ----------
  // ground floor, right part set back under the upper floor
  caja(XL, 11.75, 0, 3.45, F, 7.6, 'concreto', CREMA);
  caja(11.75, XR, 0, 3.45, F + 0.6, 7.6, 'concreto', CREMA);
  // upper floor with recessed balcony
  caja(XL, 9.35, 3.45, 6.2, F, 2.7, 'concreto', CREMA);
  caja(11.35, XR, 3.45, 6.2, F, 2.7, 'concreto', CREMA);
  caja(9.35, 11.35, 5.7, 6.2, F, 2.7, 'concreto', CREMA);
  caja(9.35, 11.35, 3.45, 3.75, F, 2.7, 'concreto', CREMA);
  caja(XL, XR, 3.45, 6.2, 2.7, 7.6, 'concreto', CREMA);
  // rear part of the house
  caja(7.1, XR, 0, 6.2, 7.6, ZB, 'concreto', CREMA);

  // gable walls
  const t = 0.12;
  const gable = z => {
    const a = z === F ? XL : 7.1;
    cuad([a, 6.2, z], [8.2, 6.2, z], [8.2, L(8.2) - t, z], [a, L(a) - t, z], 'concreto', CREMA);
    cuad([8.2, 6.2, z], [10.4, 6.2, z], [10.4, R(10.4) - t, z], [8.2, L(8.2) - t, z], 'concreto', CREMA);
    cuad([10.4, 6.2, z], [XR, 6.2, z], [XR, R(XR) - t, z], [10.4, R(10.4) - t, z], 'concreto', CREMA);
  };
  gable(F);
  gable(ZB);
  cuad([8.2, L(8.2) - t, ZB], [10.4, R(10.4) - t, ZB], [RX, RY, ZB], [RX, RY, ZB], 'concreto', CREMA);
  cuad([XL, 6.2, 7.6], [7.1, 6.2, 7.6], [7.1, L(7.1), 7.6], [XL, L(XL), 7.6], 'concreto', CREMA);
  pano('izq', F, 7.6, 6.2, L(XL), XL, 'concreto', CREMA);
  pano('izq', 7.6, ZB, 6.2, L(7.1), 7.1, 'concreto', CREMA);
  pano('der', F, ZB, 6.2, R(XR), XR, 'concreto', CREMA);

  // ---------- MAIN ROOF ----------
  const ZF = 1.0, ZH = 2.2, ZE = 13.2;
  cuad([5.0, L(5.0), ZF], [8.2, L(8.2), ZF], [8.2, L(8.2), 7.6], [5.0, L(5.0), 7.6], 'liso', TEJA);
  cuad([7.1, L(7.1), 7.6], [8.2, L(8.2), 7.6], [8.2, L(8.2), ZE], [7.1, L(7.1), ZE], 'liso', TEJA);
  cuad([8.2, L(8.2), ZF], [RX, RY, ZH], [RX, RY, ZE], [8.2, L(8.2), ZE], 'liso', TEJA);
  cuad([16.0, R(16.0), ZF], [10.4, R(10.4), ZF], [10.4, R(10.4), ZE], [16.0, R(16.0), ZE], 'liso', TEJA);
  cuad([10.4, R(10.4), ZF], [RX, RY, ZH], [RX, RY, ZE], [10.4, R(10.4), ZE], 'liso', TEJA);
  // small clipped hip over the street gable
  cuad([8.2, L(8.2), ZF], [10.4, R(10.4), ZF], [RX, RY, ZH], [RX, RY, ZH], 'liso', TEJAV);
  for (let i = 0; i < 6; i++) {
    const x = 8.38 + i * 0.36;
    caja(x - 0.09, x + 0.09, 8.14, 8.29, ZF - 0.05, ZF + 0.25, 'liso', TEJAV);
  }
  for (let i = 0; i < 30; i++) {
    const z = ZF + 0.1 + i * 0.41;
    const col = i % 3 === 1 ? TEJA2 : TEJA;
    const xi = z < 7.5 ? 5.0 : 7.1;
    if (z < ZH) {
      ribX(xi, L(xi), 8.2, L(8.2), z, TEJAV);
      ribX(16.0, R(16.0), 10.4, R(10.4), z, TEJAV);
    } else {
      ribX(xi, L(xi), RX, RY, z, col);
      ribX(16.0, R(16.0), RX, RY, z, col);
    }
  }
  caja(RX - 0.14, RX + 0.14, RY - 0.08, RY + 0.12, ZH, ZE, 'liso', TEJA2);
  // dark verge board and soffit
  const verge = (xa, ya, xb, yb) => {
    const h = 0.2;
    cuad([xa, ya - h, ZF], [xb, yb - h, ZF], [xb, yb, ZF], [xa, ya, ZF], 'liso', MADERA);
    cuad([xa, ya - h, ZF], [xb, yb - h, ZF], [xb, yb - h, F], [xa, ya - h, F], 'liso', MADERA);
  };
  verge(5.0, L(5.0), 8.2, L(8.2));
  verge(8.2, L(8.2), 10.4, R(10.4));
  verge(10.4, R(10.4), 16.0, R(16.0));
  // right and left eaves
  pano('der', ZF, ZE, 6.12, 6.3, 16.0, 'liso', MADERA);
  cuad([XR, 6.12, ZF], [16.0, 6.12, ZF], [16.0, 6.12, ZE], [XR, 6.12, ZE], 'liso', MADERA);
  pano('izq', ZF, 7.6, 6.5, 6.7, 5.0, 'liso', MADERA);
  cuad([5.0, 6.5, ZF], [XL, 6.5, ZF], [XL, 6.5, 7.6], [5.0, 6.5, 7.6], 'liso', MADERA);

  // ---------- MAIN HOUSE: front, upper floor ----------
  ventana('frente', 6.9, 7.3, 4.45, 5.6, F, {vidrio: VID, marco: OSC, grosor: 0.05});
  ventana('frente', 7.3, 8.55, 4.45, 5.6, F, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 8.55, 9.0, 4.45, 5.6, F, {vidrio: 0x59656b, marco: MARCO, grosor: 0.05});
  ventana('frente', 12.2, 14.1, 4.5, 5.7, F, {vidrio: 0x4b575e, marco: MARCO, grosor: 0.06, nx: 3});
  caja(12.1, 14.2, 4.42, 4.5, F - 0.08, F, 'concreto', CREMA2);
  caja(6.85, 9.05, 4.37, 4.45, F - 0.08, F, 'concreto', CREMA2);
  // balcony recess
  pano('frente', 9.35, 11.35, 3.75, 5.7, 2.69, 'liso', BLANCO);
  pano('frente', 9.9, 10.85, 5.2, 5.5, 2.67, 'vidrio', OSC);
  ventana('frente', 9.75, 11.0, 3.77, 5.05, 2.69, {vidrio: 0x6d7678, marco: BLANCO, nx: 2});
  // projecting balcony slab with brick edge
  caja(9.0, 11.75, 3.45, 3.75, 0.9, F, 'ladrillo', 0x7d4a3f);
  baranda('frente', 9.03, 11.72, 3.75, 0.95, {alto: 0.95, color: 0xe6e6e2, cada: 0.13});
  baranda('izq', 0.95, F, 3.75, 9.03, {alto: 0.95, color: 0xe6e6e2, cada: 0.13});
  baranda('der', 0.95, F, 3.75, 11.72, {alto: 0.95, color: 0xe6e6e2, cada: 0.13});
  // tiled canopy over the balcony
  cuad([8.85, 5.95, 0.8], [11.8, 5.95, 0.8], [11.8, 6.3, F], [8.85, 6.3, F], 'liso', TEJAV);
  cuad([8.85, 5.85, 0.8], [11.8, 5.85, 0.8], [11.8, 6.0, F], [8.85, 6.0, F], 'liso', MADERA);
  pano('frente', 8.85, 11.8, 5.85, 5.95, 0.8, 'liso', MADERA);
  cuad([8.85, 5.85, 0.8], [8.85, 5.95, 0.8], [8.85, 6.3, F], [8.85, 6.0, F], 'liso', MADERA);
  cuad([11.8, 5.85, 0.8], [11.8, 5.95, 0.8], [11.8, 6.3, F], [11.8, 6.0, F], 'liso', MADERA);
  for (let i = 0; i < 12; i++) ribZ(8.97 + i * 0.246, 5.95, 0.8, 6.3, F, i % 2 ? TEJAV : 0x4d3f35);

  // Mac Pollo sign and its spotlights
  caja(5.4, 9.0, 3.4, 4.35, F - 0.14, F, 'liso', NEGRO);
  aviso('frente', 5.45, 8.95, 3.45, 4.3, F - 0.16, 'Mac Pollo', {fondo: NEGRO, tinta: ORO});
  for (const x of [6.45, 7.2, 7.75]) {
    caja(x - 0.02, x + 0.02, 4.3, 4.65, F - 0.12, F - 0.08, 'metal', OSC);
    caja(x - 0.02, x + 0.02, 4.61, 4.65, F - 0.4, F - 0.08, 'metal', OSC);
    caja(x - 0.09, x + 0.09, 4.5, 4.63, F - 0.5, F - 0.34, 'metal', OSC);
  }

  // ---------- MAIN HOUSE: front, ground floor ----------
  ventana('frente', 6.75, 9.15, 1.4, 3.15, F, {vidrio: 0x262b2e, marco: OSC, grosor: 0.06, nx: 2});
  // leaf-pattern screen lines
  for (let i = 0; i < 7; i++) {
    const x = 6.95 + i * 0.29;
    cuad([x, 1.5, F - 0.05], [x + 0.03, 1.5, F - 0.05], [x + 0.28, 3.05, F - 0.05], [x + 0.25, 3.05, F - 0.05], 'liso', 0x4a4f51);
  }
  ventana('frente', 12.2, 14.6, 1.15, 3.15, F + 0.6, {vidrio: 0x30373a, marco: OSC, grosor: 0.06, nx: 3});
  baranda('frente', 12.1, 14.8, 1.05, F + 0.45, {alto: 0.65, color: 0xe6e6e2, cada: 0.14});
  // edge line of the overhanging storey
  caja(11.75, XR, 3.4, 3.5, F - 0.04, F + 0.6, 'concreto', CREMA2);
  // downpipe between house and shop
  caja(XL + 0.02, XL + 0.1, 0, 6.6, F - 0.08, F, 'metal', 0xb5ae9a);

  // ---------- PLANTER ----------
  caja(4.6, XR, 0, 1.15, 0, 0.28, 'concreto', PIEDRA);
  caja(4.6, 4.88, 0, 1.15, 0.28, S, 'concreto', PIEDRA);
  caja(15.25, XR, 0, 1.15, 0.28, F + 0.6, 'concreto', PIEDRA);
  caja(4.88, 15.25, 0, 1.05, 0.28, F, 'liso', 0x5c7038);
  caja(4.88, XL, 0, 1.05, F, S, 'liso', 0x5c7038);
  caja(11.75, 15.25, 0, 1.05, F, F + 0.6, 'liso', 0x5c7038);

  // ---------- CORNER STAIRS AND SIDE TERRACE ----------
  for (let i = 0; i < 6; i++)
    caja(XR, 17.0, i * 0.15, (i + 1) * 0.15, i * 0.32, 2.0, 'concreto', i % 2 ? 0xd0c8b0 : 0xc4bba2);
  caja(XR, 17.0, 0, 0.9, 2.0, 8.4, 'concreto', 0xc8c0aa);
  caja(16.82, 17.0, 0.9, 1.15, 2.0, 8.4, 'concreto', PIEDRA);
  caja(XR, 17.0, 0, 0.6, 8.4, 8.75, 'concreto', 0xc4bba2);
  caja(XR, 17.0, 0, 0.3, 8.75, 9.1, 'concreto', 0xd0c8b0);

  // ---------- RIGHT SIDE (cross street) ----------
  caja(XR, XR + 0.14, 3.2, 4.15, 2.3, 7.2, 'liso', NEGRO);
  aviso('der', 2.35, 7.15, 3.25, 4.1, XR + 0.16, 'Mac Pollo', {fondo: NEGRO, tinta: ORO});
  ventana('der', 2.7, 4.3, 1.3, 3.0, XR, {vidrio: VID, marco: OSC, nx: 2});
  pano('der', 4.6, 7.2, 0.9, 3.2, XR + 0.02, 'liso', 0x2b2725);
  ventana('der', 4.8, 7.0, 0.92, 3.05, XR + 0.02, {vidrio: VID, marco: OSC, nx: 3});
  ventana('der', 2.6, 3.9, 4.5, 5.7, XR, {vidrio: VID, marco: MARCO, nx: 2});
  for (const z of [5.6, 7.6, 9.2, 10.8])
    ventana('der', z, z + 0.6, 4.45, 5.75, XR, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('der', 9.6, 11.4, 1.3, 2.8, XR, {vidrio: VID, marco: MARCO, nx: 3});

  // ---------- LEFT SHOP, two storeys ----------
  caja(0, XL, 0, 5.4, S, 7.6, 'concreto', BLANCO);
  pano('frente', 0.05, 5.25, 0, 3.2, S - 0.02, 'liso', 0x29282a);
  ventana('frente', 0.4, 2.0, 0.35, 2.35, S - 0.02, {vidrio: VID, marco: OSC, nx: 2});
  ventana('frente', 2.45, 4.6, 0.05, 2.4, S - 0.02, {vidrio: 0x23292c, marco: 0x111214, nx: 4});
  caja(1.45, 2.2, 0, 1.75, S - 0.12, S, 'liso', 0xd9d5cb);
  caja(0.15, 5.0, 2.45, 3.1, S - 0.12, S, 'liso', NEGRO);
  aviso('frente', 0.9, 3.7, 2.48, 3.08, S - 0.14, 'Mac Pollo', {fondo: NEGRO, tinta: 0xe9e6e0});
  // tiled awning above the shopfront
  cuad([0, 3.2, S - 0.75], [XL, 3.2, S - 0.75], [XL, 3.55, S], [0, 3.55, S], 'liso', TEJA);
  cuad([0, 3.1, S - 0.75], [XL, 3.1, S - 0.75], [XL, 3.15, S], [0, 3.15, S], 'liso', MADERA);
  pano('frente', 0, XL, 3.1, 3.2, S - 0.75, 'liso', MADERA);
  cuad([0, 3.1, S - 0.75], [0, 3.2, S - 0.75], [0, 3.55, S], [0, 3.15, S], 'liso', MADERA);
  for (let i = 0; i < 21; i++) ribZ(0.13 + i * 0.25, 3.2, S - 0.75, 3.55, S, i % 3 ? TEJA : 0xc08862);
  // upper ribbon window above white parapet
  caja(0, XL, 4.2, 4.3, S - 0.08, S, 'concreto', 0xc9c7bf);
  rejilla(0.25, 5.15, 4.33, 5.3, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, S, {vidrio: 0x5b666b, marco: 0xb9bab6, grosor: 0.05});
  });
  // shop tiled roof
  const zr = 4.8, yr = 6.2;
  cuad([0, 5.35, S - 0.35], [XL, 5.35, S - 0.35], [XL, yr, zr], [0, yr, zr], 'liso', TEJA);
  cuad([0, 5.35, 7.6], [XL, 5.35, 7.6], [XL, yr, zr], [0, yr, zr], 'liso', TEJA);
  cuad([0, 5.35, S - 0.35], [XL, 5.35, S - 0.35], [XL, 5.35, S], [0, 5.35, S], 'liso', MADERA);
  cuad([0, 5.35, S - 0.35], [0, 5.35, 7.6], [0, yr, zr], [0, yr, zr], 'concreto', BLANCO);
  for (let i = 0; i < 15; i++) {
    const x = 0.15 + i * 0.355;
    ribZ(x, 5.35, S - 0.35, yr, zr, i % 3 ? TEJA : TEJA2);
    ribZ(x, 5.35, 7.6, yr, zr, i % 3 ? TEJA : TEJA2);
  }
  caja(0, XL, yr - 0.05, yr + 0.1, zr - 0.12, zr + 0.12, 'liso', TEJA2);
  ventana('fondo', 1.2, 2.6, 3.9, 5.0, 7.6, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- REAR WHITE VOLUME (cross street) ----------
  const X2 = 16.4;
  const Q = x => 5.7 + (16.8 - x) * 0.17;
  caja(7.1, X2, 0, 5.5, ZB, 22.2, 'concreto', BLANCO);
  for (const z of [ZB, 22.2])
    cuad([7.1, 5.5, z], [X2, 5.5, z], [X2, Q(X2), z], [7.1, Q(7.1), z], 'concreto', BLANCO);
  pano('izq', ZB, 22.2, 5.5, Q(7.1), 7.1, 'concreto', BLANCO);
  pano('der', ZB, 22.2, 5.5, Q(X2), X2, 'concreto', BLANCO);
  cuad([7.1, Q(7.1), ZB], [16.8, 5.7, ZB], [16.8, 5.7, 22.2], [7.1, Q(7.1), 22.2], 'liso', TEJA);
  pano('der', ZB, 22.2, 5.55, 5.7, 16.8, 'liso', MADERA);
  cuad([X2, 5.55, ZB], [16.8, 5.55, ZB], [16.8, 5.55, 22.2], [X2, 5.55, 22.2], 'liso', MADERA);
  for (let i = 0; i < 22; i++)
    ribX(16.8, 5.7, 7.1, Q(7.1), ZB + 0.2 + i * 0.415, i % 3 === 1 ? TEJA2 : TEJA);
  ventana('der', 13.6, 15.2, 3.7, 4.9, X2, {vidrio: VID, marco: 0x8b8f90, nx: 2});
  ventana('der', 16.2, 18.2, 3.7, 4.9, X2, {vidrio: VID, marco: 0x8b8f90, nx: 3});
  ventana('der', 19.4, 21.2, 3.7, 4.9, X2, {vidrio: VID, marco: 0x8b8f90, nx: 2});
  ventana('der', 13.7, 15.1, 0.05, 2.5, X2, {vidrio: VID, marco: OSC, nx: 2});
  ventana('der', 16.0, 18.4, 0.6, 2.6, X2, {vidrio: VID, marco: OSC, nx: 3});
  caja(X2, X2 + 0.05, 0, 2.7, 19.0, 21.6, 'metal', 0x3a3c3e);
  for (let i = 1; i < 6; i++) caja(X2 + 0.05, X2 + 0.07, i * 0.45, i * 0.45 + 0.03, 19.0, 21.6, 'metal', 0x595c5e);
  caja(X2, X2 + 0.08, 3.0, 3.12, ZB, 22.2, 'concreto', 0xb9b7af);

  // ---------- REAR LEFT VOLUME, behind the patio ----------
  caja(0, 7.1, 0, 5.2, 10.1, 22.2, 'concreto', CREMA2);
  techo(0.15, 6.95, 10.25, 22.05, 5.22, 'concreto', 0x8f8b82);
  caja(0, 7.1, 5.2, 5.5, 10.1, 10.25, 'concreto', CREMA2);
  caja(0, 7.1, 5.2, 5.5, 22.05, 22.2, 'concreto', CREMA2);
  caja(0, 0.15, 5.2, 5.5, 10.25, 22.05, 'concreto', CREMA2);
  for (const y of [1.0, 3.7]) {
    ventana('frente', 1.0, 2.8, y, y + 1.2, 10.1, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 4.2, 6.0, y, y + 1.2, 10.1, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- BACK ----------
  for (const y of [1.0, 3.7]) {
    for (const x of [1.2, 4.2, 8.4, 11.2, 14.0])
      ventana('fondo', x, x + 1.6, y, y + 1.2, 22.14, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.06});
  }
}
