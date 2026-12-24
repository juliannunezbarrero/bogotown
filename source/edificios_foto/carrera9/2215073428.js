export const medidas = { ancho: 8.9, fondo: 10.6, alto: 11.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc9c0b0, BEIGE2 = 0xb5ab9b, ROJO = 0x7b2b29, BLANCO = 0xe9e9e6;
  const AZUL = 0x2b48a6, AZUL2 = 0x6f8fc4, GRIS = 0x5d6064, LADR = 0x8f5a42;
  const VID = 0x6d7a82, OSC = 0x37342f, CELESTE = 0x8fb3c6, ZINC = 0x8e8d88;
  const F = 3.55, B = 10.35, R = 8.75, RB = 8.4; // front, back, right (upper), right (ground)
  const ry = z => 11.42 - (z - 3.4) * 0.1;       // roof height at depth z

  // ---------- main volumes ----------
  caja(0.02, RB, 0, 2.8, F, B, 'liso', BEIGE);
  caja(0.02, R, 2.8, 9.2, F, B, 'liso', BEIGE);
  cuad([RB - 0.05, 2.79, F], [R, 2.79, F], [R, 2.79, B], [RB - 0.05, 2.79, B], 'liso', BEIGE2);
  // slab lines
  for (const y of [2.8, 6.0]) {
    caja(0.02, R + 0.05, y, y + 0.12, F - 0.05, F, 'liso', BEIGE2);
    caja(R, R + 0.05, y, y + 0.12, F, B, 'liso', BEIGE2);
  }
  // terrace parapet
  caja(0.02, R, 9.2, 9.75, F, F + 0.15, 'liso', BEIGE);
  caja(R - 0.15, R, 9.2, 9.75, F + 0.15, 7.4, 'liso', BEIGE);
  caja(R - 0.15, R, 9.2, 9.5, 7.4, B, 'liso', BEIGE);
  caja(6, R - 0.15, 9.2, 9.5, B - 0.15, B, 'liso', BEIGE);

  // ---------- main facade windows ----------
  const marcoOscuro = (cara, a0, a1, y0, y1, p) => {
    const g = 0.09;
    if (cara === 'frente') caja(a0 - g, a1 + g, y0 - g, y1 + g, p - 0.03, p, 'liso', OSC);
    else caja(p, p + 0.03, y0 - g, y1 + g, a0 - g, a1 + g, 'liso', OSC);
  };
  const vent = (cara, a0, a1, y0, y1, p, nx) => {
    marcoOscuro(cara, a0, a1, y0, y1, p);
    ventana(cara, a0, a1, y0, y1, cara === 'frente' ? p - 0.035 : p + 0.035,
      {vidrio: VID, marco: BLANCO, grosor: 0.07, saliente: 0.05, nx: nx, ny: 2});
  };
  vent('frente', 0.6, 2.3, 7.0, 8.4, F, 4);
  vent('frente', 3.4, 5.1, 7.0, 8.4, F, 4);
  vent('frente', 6.2, 8.05, 7.0, 8.4, F, 4);
  vent('frente', 0.5, 1.9, 3.85, 5.15, F, 3);
  vent('frente', 3.05, 5.05, 3.85, 5.15, F, 4);
  vent('frente', 6.0, 8.15, 3.85, 5.15, F, 4);

  // ---------- right facade, upper floors ----------
  vent('der', 4.3, 6.0, 7.0, 8.4, R, 4);
  vent('der', 7.7, 9.4, 7.0, 8.4, R, 4);
  vent('der', 4.1, 5.45, 3.85, 5.15, R, 3);
  vent('der', 7.65, 9.1, 3.95, 5.15, R, 3);
  // small white sign, lettering not legible
  caja(R, R + 0.06, 3.02, 3.72, 7.6, 9.0, 'liso', 0xf0f0ec);
  pano('der', 7.8, 8.8, 3.45, 3.55, R + 0.07, 'liso', 0x6a6f78);
  pano('der', 7.95, 8.65, 3.22, 3.29, R + 0.07, 'liso', 0x8a8f96);

  // ---------- right facade, ground floor ----------
  caja(RB, RB + 0.04, 0, 2.78, F, B, 'liso', ROJO);
  const P = RB + 0.04;
  // entrance door
  caja(P, P + 0.05, 0, 2.4, 3.95, 4.9, 'metal', BLANCO);
  ventana('der', 4.08, 4.77, 1.5, 2.25, P + 0.05, {vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.03, nx: 2});
  pano('der', 4.1, 4.75, 0.25, 1.3, P + 0.06, 'metal', 0xd2d2ce);
  // window next to the door
  ventana('der', 4.95, 5.95, 1.15, 2.4, P, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
  // white garage door, four leaves
  caja(P, P + 0.05, 0, 2.5, 6.95, 9.25, 'metal', BLANCO);
  rejilla(7.02, 9.18, 0.1, 2.42, 4, 1, (a0, a1, y0, y1) => {
    pano('der', a0, a1, y0, 1.55, P + 0.06, 'metal', 0xd5d5d1);
    ventana('der', a0 + 0.03, a1 - 0.03, 1.65, y1 - 0.05, P + 0.05,
      {vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.03});
  }, {margenX: 0.05, margenY: 0});
  for (const z of [7.6, 8.1, 8.65]) pano('der', z - 0.012, z + 0.012, 0.05, 2.45, P + 0.07, 'liso', 0x8c8c88);

  // ---------- low lean-to in front (tin roof) ----------
  const L0 = 1.4, L1 = 7.9, Z0 = 0.25, h0 = 2.1, h1 = 2.62;
  caja(L0, L1, 0, h0, Z0, F, 'liso', CELESTE);
  cuad([L0, h0, Z0], [L0, h0, F], [L0, h1, F], [L0, h0, Z0], 'liso', CELESTE);
  cuad([L1, h0, Z0], [L1, h0, F], [L1, h1, F], [L1, h0, Z0], 'liso', CELESTE);
  cuad([1.34, h0 + 0.02, 0.12], [7.98, h0 + 0.02, 0.12], [7.98, h1 + 0.06, F], [1.34, h1 + 0.06, F], 'metal', ZINC);
  pano('frente', 1.34, 7.98, h0 - 0.06, h0 + 0.03, 0.12, 'metal', 0x6f6d69);
  for (let i = 0; i <= 16; i++) {
    const x = 1.38 + i * 0.408;
    cuad([x, h0 + 0.04, 0.12], [x + 0.06, h0 + 0.04, 0.12], [x + 0.06, h1 + 0.08, F], [x, h1 + 0.08, F],
      'metal', i % 3 ? 0xa3a19b : 0x7a6b5d);
  }
  // patched panels, door and window
  pano('frente', 1.4, 3.3, 0, h0 - 0.05, Z0 - 0.01, 'liso', 0x8d8f8c);
  caja(3.5, 4.4, 0, 1.98, Z0 - 0.05, Z0, 'metal', 0x6c7377);
  ventana('frente', 5.0, 6.1, 0.95, 1.8, Z0, {vidrio: VID, marco: 0xd0d4d4, nx: 2});
  pano('frente', 4.4, L1, 0, 0.35, Z0 - 0.01, 'liso', 0x71909f);
  pano('der', Z0, F, 0, 0.35, L1 + 0.01, 'liso', 0x71909f);
  caja(L1, L1 + 0.04, 0.9, 1.6, 1.4, 2.2, 'liso', 0xb9c9cf);

  // ---------- rooftop enclosure with blue panels ----------
  pano('frente', 0.02, R, 9.75, ry(F), F, 'liso', AZUL);
  cuad([R, 9.75, F], [R, 9.75, 7.4], [R, ry(7.4), 7.4], [R, ry(F), F], 'liso', AZUL2);
  cuad([R + 0.01, 9.75, F], [R + 0.01, 9.75, 7.4], [R + 0.01, 10.45, 7.4], [R + 0.01, 10.65, F], 'liso', AZUL);
  cuad([0.02, 9.2, F], [0.02, 9.2, B], [0.02, ry(B), B], [0.02, ry(F), F], 'concreto', GRIS);
  // grey end strip and mullions
  caja(0.02, 0.55, 9.75, ry(F) - 0.02, F - 0.03, F, 'liso', GRIS);
  for (let i = 0; i <= 6; i++) {
    const x = 0.55 + i * 1.355;
    caja(x, x + 0.06, 9.75, ry(F) - 0.02, F - 0.05, F, 'metal', 0xb8bdc6);
  }
  caja(0.02, R + 0.04, 9.7, 9.78, F - 0.06, F, 'metal', 0xa9adb3);
  caja(R, R + 0.05, 9.7, 9.78, F, 7.4, 'metal', 0xa9adb3);
  for (let i = 0; i <= 4; i++) {
    const z = F + i * 0.945;
    caja(R, R + 0.05, 9.75, ry(z + 0.06) - 0.02, z, z + 0.06, 'metal', 0x3d434c);
  }
  // partition towards the open terrace and rear brick room
  pano('fondo', 6, R, 9.2, ry(7.4), 7.4, 'ladrillo', LADR);
  caja(0.03, 6, 9.2, ry(B) - 0.02, 7.4, B, 'ladrillo', LADR);
  cuad([6, ry(B) - 0.02, 7.4], [6, ry(B) - 0.02, B], [6, ry(B), B], [6, ry(7.4), 7.4], 'ladrillo', LADR);
  caja(5.98, 6.04, 9.2, 10.5, 8.3, 9.2, 'metal', 0x4c4a48);
  // open terrace railing and roof posts
  baranda('der', 7.45, B - 0.05, 9.5, R - 0.07, {alto: 0.55, color: 0x3a3a3a, cada: 0.16});
  baranda('fondo', 6.05, R - 0.05, 9.5, B - 0.07, {alto: 0.55, color: 0x3a3a3a, cada: 0.2});
  caja(R - 0.13, R - 0.03, 9.5, ry(B), B - 0.13, B - 0.03, 'metal', 0x3f4144);
  caja(R - 0.13, R - 0.03, 9.5, ry(8.95), 8.85, 8.95, 'metal', 0x3f4144);

  // ---------- slightly sloping roof ----------
  const X0 = 0.02, X1 = 8.86, ZF = 3.42, ZB = 10.38, t = 0.1;
  cuad([X0, ry(ZF), ZF], [X1, ry(ZF), ZF], [X1, ry(ZB), ZB], [X0, ry(ZB), ZB], 'metal', 0x85888a);
  cuad([X0, ry(ZF) - t, ZF], [X1, ry(ZF) - t, ZF], [X1, ry(ZB) - t, ZB], [X0, ry(ZB) - t, ZB], 'metal', 0x55585b);
  pano('frente', X0, X1, ry(ZF) - t, ry(ZF), ZF, 'metal', 0x4a4d51);
  pano('fondo', X0, X1, ry(ZB) - t, ry(ZB), ZB, 'metal', 0x4a4d51);
  for (const x of [X0, X1])
    cuad([x, ry(ZF) - t, ZF], [x, ry(ZB) - t, ZB], [x, ry(ZB), ZB], [x, ry(ZF), ZF], 'metal', 0x4a4d51);
  for (let i = 1; i < 11; i++) {
    const x = X0 + i * 0.8;
    cuad([x, ry(ZF) + 0.02, ZF], [x + 0.05, ry(ZF) + 0.02, ZF], [x + 0.05, ry(ZB) + 0.02, ZB], [x, ry(ZB) + 0.02, ZB], 'metal', 0x6d7073);
  }

  // ---------- back (inferred) and left party wall ----------
  pano('fondo', 0.02, R, 2.8, 9.2, B + 0.01, 'concreto', 0xa79f92);
  for (const y of [3.95, 7.05]) {
    ventana('fondo', 1.4, 2.8, y, y + 1.2, B + 0.01, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('fondo', 5.8, 7.2, y, y + 1.2, B + 0.01, {vidrio: VID, marco: BLANCO, nx: 2});
  }
  pano('izq', F, B, 0, 9.2, 0.01, 'concreto', 0xa79f92);
}
