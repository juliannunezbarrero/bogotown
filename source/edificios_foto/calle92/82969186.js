export const medidas = { ancho: 10, fondo: 34.3, alto: 30 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a836c, BRICK2 = 0x8d7761, DARK = 0x3f4143, RIB = 0x8a8c8e;
  const SOFFIT = 0xbab7ae, FRAME = 0x8f9396, GLASS = 0x8fa3ad, DGLASS = 0x2c3338;
  const F0 = 3.5, H = 3.05, N = 8;
  const ROOF = F0 + H * N; // 27.9
  const XL = 0.35, XR = 9.65, ZB = 34;

  // ---------- Main volumes ----------
  caja(XL, XR, 0, 3.15, 1.6, ZB, 'ladrillo', BRICK2);
  caja(XL, XR, 3.15, ROOF, 0.6, ZB, 'ladrillo', BRICK);
  techo(XL, XR, 0.6, ZB, ROOF + 0.02, 'concreto', 0x85837d);

  // Brick piers on both sides: [z0, z1, top]
  const piers = [
    [0, 1.6, 28.6], [5.6, 6.9, 28.6], [10.7, 12.8, 29.4], [13.2, 15.2, 29.4],
    [19, 20.4, 28.8], [24, 26, 29.2], [30, ZB, 28.8]
  ];
  piers.forEach((q, i) => {
    const wl = i === 0 ? 1.1 : 0.7;
    const wr = i === 0 ? 8.6 : 9.3;
    caja(0, wl, 0, q[2], q[0], q[1], 'ladrillo', BRICK);
    caja(wr, 10, 0, q[2], q[0], q[1], 'ladrillo', BRICK);
  });

  // Parapets
  caja(XL, 0.6, ROOF, 28.4, 0.6, ZB, 'ladrillo', BRICK);
  caja(9.4, XR, ROOF, 28.4, 0.6, ZB, 'ladrillo', BRICK);
  caja(XL, XR, ROOF, 28.4, ZB - 0.25, ZB, 'ladrillo', BRICK);
  caja(1.1, 8.6, ROOF, 28.4, 0.6, 0.85, 'ladrillo', BRICK);

  // Rooftop stair and lift housing
  caja(3, 7, ROOF, 30, 13.5, 19.5, 'ladrillo', BRICK2);
  techo(3, 7, 13.5, 19.5, 30, 'concreto', 0x7d7b76);
  caja(3.6, 5.6, ROOF, 29.1, 23, 25.5, 'metal', 0x8b8e90);

  // ---------- Front balconies with ribbed metal bands ----------
  for (let i = 0; i <= N; i++) {
    const f = F0 + H * i;
    const b = f - 0.35, t = f + 0.65;
    // slab
    caja(0.75, 9.25, f - 0.3, f, -1.42, 0.65, 'concreto', 0x9c9991);
    cuad([0.05, f, 0], [0.75, f, -1.46], [9.25, f, -1.46], [9.95, f, 0], 'concreto', 0x9c9991);
    // light soffit
    cuad([0.05, b, 0], [0.75, b, -1.46], [9.25, b, -1.46], [9.95, b, 0], 'liso', SOFFIT);
    const zs = i === 0 ? 1.6 : 0.62;
    cuad([1.1, b, 0], [8.6, b, 0], [8.6, b, zs], [1.1, b, zs], 'liso', SOFFIT);
    // band with angled ends
    cuad([0.75, b, -1.46], [9.25, b, -1.46], [9.25, t, -1.46], [0.75, t, -1.46], 'metal', DARK);
    cuad([0.05, b, 0], [0.75, b, -1.46], [0.75, t, -1.46], [0.05, t, 0], 'metal', DARK);
    cuad([9.25, b, -1.46], [9.95, b, 0], [9.95, t, 0], [9.25, t, -1.46], 'metal', DARK);
    // horizontal ribs
    const nr = 9, step = (t - b - 0.08) / nr;
    for (let k = 0; k < nr; k++) {
      const y0 = b + 0.1 + k * step, y1 = y0 + step * 0.48;
      pano('frente', 0.73, 9.27, y0, y1, -1.49, 'metal', RIB);
      cuad([0.02, y0, 0], [0.73, y0, -1.49], [0.73, y1, -1.49], [0.02, y1, 0], 'metal', RIB);
      cuad([9.27, y0, -1.49], [9.98, y0, 0], [9.98, y1, 0], [9.27, y1, -1.49], 'metal', RIB);
    }
    if (i < N) {
      // glass balustrade rising behind the band
      baranda('frente', 0.95, 9.05, f, -1.32, { alto: 1.05, color: 0xb5babd, vidrio: 0xb4c4cc });
      // full-width living room glazing, three panes
      ventana('frente', 1.1, 8.6, f + 0.02, f + 2.62, 0.6,
        { vidrio: GLASS, marco: 0xa3a7a9, grosor: 0.1, saliente: 0.08, nx: 3, ny: 1 });
      // built-in planters at the balcony ends
      caja(8.65, 9.25, f, f + 0.6, -0.95, 0, 'concreto', 0x5c5a55);
      caja(8.7, 9.2, f + 0.6, f + 0.95, -0.9, -0.05, 'liso', 0x4d6233);
      caja(0.75, 1.15, f, f + 0.6, -0.8, 0, 'concreto', 0x5c5a55);
      caja(0.8, 1.1, f + 0.6, f + 0.85, -0.75, -0.05, 'liso', 0x55693a);
    }
  }

  // ---------- Recessed ground floor ----------
  ventana('frente', 1.1, 4.3, 0.05, 3.1, 1.6,
    { vidrio: DGLASS, marco: 0x2a2b2c, grosor: 0.08, nx: 3, ny: 1 });
  caja(4.3, 4.8, 0, 3.15, 0.9, 1.6, 'concreto', 0xb5ae94); // pale column
  ventana('frente', 4.8, 5.8, 0.05, 3.1, 1.6,
    { vidrio: DGLASS, marco: 0x2a2b2c, grosor: 0.08 });
  // wooden pivot door
  caja(5.8, 7.8, 0, 2.95, 1.48, 1.6, 'liso', 0x6b3625);
  caja(5.8, 7.8, 2.95, 3.15, 1.46, 1.6, 'metal', 0x2a2b2c);
  for (let k = 1; k < 9; k++) {
    pano('frente', 5.84, 7.76, k * 0.33, k * 0.33 + 0.015, 1.472, 'liso', 0x4d2519);
  }
  pano('frente', 6.36, 6.375, 0.03, 2.93, 1.47, 'liso', 0x3b1c13);
  caja(6.5, 6.56, 0.4, 2.7, 1.38, 1.48, 'metal', 0xc9cccd); // long pull handle
  ventana('frente', 7.8, 8.6, 0.05, 3.1, 1.6,
    { vidrio: DGLASS, marco: 0x2a2b2c, grosor: 0.08 });
  // street number on the right pier
  aviso('frente', 8.85, 9.75, 2.4, 2.75, -0.015, '1616', { fondo: BRICK, tinta: 0x26221f });

  // ---------- Side facades: windows and ribbed spandrels between piers ----------
  const bays = [[1.6, 5.6, 3], [6.9, 10.7, 3], [15.2, 19, 3], [20.4, 24, 3], [26, 30, 3]];
  bays.forEach((q) => {
    const z0 = q[0], z1 = q[1];
    for (let i = 0; i < N; i++) {
      const f = F0 + H * i;
      const b = f - 0.35, t = f + 0.95;
      caja(9.6, 9.84, b, t, z0, z1, 'metal', DARK);
      caja(0.16, 0.4, b, t, z0, z1, 'metal', DARK);
      for (let k = 0; k < 7; k++) {
        const y0 = b + 0.1 + k * 0.17;
        pano('der', z0, z1, y0, y0 + 0.065, 9.86, 'metal', 0x65686a);
        pano('izq', z0, z1, y0, y0 + 0.065, 0.14, 'metal', 0x65686a);
      }
      const op = { vidrio: GLASS, marco: FRAME, grosor: 0.08, saliente: 0.07, nx: q[2], ny: 1 };
      ventana('der', z0, z1, t, f + 2.66, XR, op);
      ventana('izq', z0, z1, t, f + 2.66, XL, op);
    }
  });

  // ---------- Back facade ----------
  for (let i = 0; i < N; i++) {
    const f = F0 + H * i;
    caja(1.2, 8.8, f - 0.35, f + 0.95, ZB - 0.05, ZB + 0.12, 'metal', DARK);
    for (let k = 0; k < 4; k++) {
      const y0 = f - 0.2 + k * 0.3;
      pano('fondo', 1.2, 8.8, y0, y0 + 0.1, ZB + 0.14, 'metal', 0x65686a);
    }
    rejilla(1.2, 8.8, f + 0.95, f + 2.65, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 });
    }, { margenX: 0.12, margenY: 0 });
  }
  ventana('fondo', 1.5, 5, 0.9, 2.6, ZB, { vidrio: DGLASS, marco: 0x3a3b3c, nx: 3, ny: 1 });
  caja(6.5, 7.6, 0, 2.3, ZB - 0.05, ZB + 0.06, 'metal', 0x3d3f41);
}
