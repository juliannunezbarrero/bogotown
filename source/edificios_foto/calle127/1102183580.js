export const medidas = { ancho: 21.3, fondo: 13.5, alto: 8.2 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9c692, VINO = 0x6e1f27, ROJO = 0xa32b2e, PORTON = 0x3f1b1b;
  const TEJA = 0xa8623f, TEJA2 = 0x7d432c, ZINC = 0xd3d7d9, ZINC2 = 0xaab0b4;
  const BLANCO = 0xe2e2de, MADERA = 0x4a3021, VIDRIO = 0x2c3336, LADR = 0x96573f;

  // Sloped sheet: a-b is the lower edge, d-c the upper edge, with n raised ribs
  function faldon(a, b, c, d, n, col, col2, mat) {
    cuad(a, b, c, d, mat, col);
    const m = (p, q, t, h) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t + h, p[2] + (q[2] - p[2]) * t];
    for (let i = 0; i < n; i++) {
      const t0 = (i + 0.3) / n, t1 = (i + 0.65) / n;
      cuad(m(a, b, t0, 0.03), m(a, b, t1, 0.03), m(d, c, t1, 0.03), m(d, c, t0, 0.03), mat, col2);
    }
  }
  // Folding gate with vertical ribs
  function porton(x0, x1, y1, z, n) {
    caja(x0, x1, 0, y1, z - 0.06, z + 0.05, 'metal', PORTON);
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++)
      caja(x0 + w * (i + 0.3), x0 + w * (i + 0.7), 0.05, y1 - 0.05, z - 0.12, z - 0.05, 'metal', 0x582526);
  }

  // ---------- Main two-storey house, gable facing the street ----------
  const hx0 = 10, hx1 = 19, xr = 14.5, zf = 4.5, zb = 13.2, ye = 5.4, ya = 8;
  caja(hx0, hx1, 0, ye, zf, zb, 'liso', CREMA);
  for (const z of [zf - 0.02, zb + 0.02]) {
    cuad([hx0, 4, z], [xr, 4, z], [xr, ya, z], [hx0, ye, z], 'liso', CREMA);
    cuad([xr, 4, z], [hx1, 4, z], [hx1, ye, z], [xr, ya, z], 'liso', CREMA);
  }
  const rz0 = 4.05, rz1 = 13.45, s = (ya - ye) / 4.5, ov = 0.35;
  const yo = ye - s * ov + 0.05, yt = ya + 0.05;
  faldon([hx0 - ov, yo, rz0], [hx0 - ov, yo, rz1], [xr, yt, rz1], [xr, yt, rz0], 28, TEJA, TEJA2, 'liso');
  faldon([hx1 + ov, yo, rz0], [hx1 + ov, yo, rz1], [xr, yt, rz1], [xr, yt, rz0], 28, TEJA, TEJA2, 'liso');
  caja(xr - 0.12, xr + 0.12, ya - 0.05, 8.17, rz0, rz1, 'liso', TEJA2);
  // Rake boards and soffits
  for (const z of [rz0, rz1]) {
    cuad([hx0 - ov, yo - 0.2, z], [xr, yt - 0.2, z], [xr, yt, z], [hx0 - ov, yo, z], 'liso', 0x6b4a36);
    cuad([hx1 + ov, yo - 0.2, z], [xr, yt - 0.2, z], [xr, yt, z], [hx1 + ov, yo, z], 'liso', 0x6b4a36);
  }
  // Gable window with its small tiled canopy
  ventana('frente', 12.9, 16.1, 4.75, 5.95, zf - 0.02, {vidrio: VIDRIO, marco: MADERA, nx: 4, ny: 1, grosor: 0.09});
  faldon([12.5, 6.05, 3.85], [16.5, 6.05, 3.85], [16.5, 6.5, zf - 0.02], [12.5, 6.5, zf - 0.02], 13, TEJA, TEJA2, 'liso');
  caja(12.5, 16.5, 5.97, 6.05, 3.87, zf, 'liso', MADERA);
  // Rear windows
  rejilla(10.5, 18.5, 0.6, 5.2, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.3, y1 - 0.2, zb + 0.02, {vidrio: VIDRIO, marco: MADERA, nx: 2});
  }, {margenX: 0.5, margenY: 0.2});

  // ---------- Left wing, ridge parallel to the street ----------
  const wx = 3.5, we = 4.9, wa = 6.5, zr = 8.85;
  caja(wx, hx0, 0, we, zf, zb, 'liso', CREMA);
  cuad([wx - 0.01, 4, zf], [wx - 0.01, 4, zr], [wx - 0.01, wa, zr], [wx - 0.01, we, zf], 'liso', CREMA);
  cuad([wx - 0.01, 4, zr], [wx - 0.01, 4, zb], [wx - 0.01, we, zb], [wx - 0.01, wa, zr], 'liso', CREMA);
  faldon([wx - 0.35, we - 0.05, 4.15], [12.4, we - 0.05, 4.15], [12.4, wa + 0.05, zr], [wx - 0.35, wa + 0.05, zr], 26, TEJA, TEJA2, 'liso');
  faldon([wx - 0.35, we - 0.02, 13.45], [12.4, we - 0.02, 13.45], [12.4, wa + 0.05, zr], [wx - 0.35, wa + 0.05, zr], 26, TEJA, TEJA2, 'liso');
  caja(wx - 0.35, 12, wa - 0.03, wa + 0.14, zr - 0.12, zr + 0.12, 'liso', TEJA2);
  caja(wx - 0.35, hx0, we - 0.2, we - 0.05, 4.15, 4.25, 'liso', MADERA);
  caja(wx - 0.35, hx0, we - 0.18, we - 0.03, 4.25, zf, 'liso', MADERA);
  caja(4.6, 5.2, 5.5, 7.3, 9.6, 10.2, 'liso', 0x55483f); // chimney
  caja(4.5, 5.3, 7.3, 7.42, 9.5, 10.3, 'concreto', 0x7c7369);
  ventana('frente', 4, 5.7, 3.2, 4.4, zf, {vidrio: VIDRIO, marco: MADERA, nx: 2});
  ventana('frente', 4, 5.7, 0.9, 2.3, zf, {vidrio: VIDRIO, marco: MADERA, nx: 2});
  for (const z of [5.7, 10.2]) {
    ventana('izq', z, z + 1.7, 0.9, 2.2, wx, {vidrio: VIDRIO, marco: MADERA, nx: 2});
    ventana('izq', z, z + 1.7, 3.2, 4.4, wx, {vidrio: VIDRIO, marco: MADERA, nx: 2});
  }
  ventana('fondo', 4.3, 6, 3.2, 4.4, zb, {vidrio: VIDRIO, marco: MADERA, nx: 2});
  ventana('fondo', 7.4, 9.1, 3.2, 4.4, zb, {vidrio: VIDRIO, marco: MADERA, nx: 2});
  ventana('fondo', 7.4, 9.1, 0.9, 2.2, zb, {vidrio: VIDRIO, marco: MADERA, nx: 2});
  caja(4.5, 5.5, 0, 2.2, zb, zb + 0.08, 'liso', MADERA);

  // ---------- Small right volume, cream over wine ----------
  caja(hx1, 21.1, 0, 5.2, 5.2, zb, 'liso', CREMA);
  pano('frente', hx1, 21.1, 4, 4.7, 5.18, 'liso', VINO);
  faldon([hx1, 5.15, 4.9], [21.28, 5.15, 4.9], [21.28, 5.9, 9.2], [hx1, 5.9, 9.2], 7, TEJA, TEJA2, 'liso');
  faldon([hx1, 5.15, 13.45], [21.28, 5.15, 13.45], [21.28, 5.9, 9.2], [hx1, 5.9, 9.2], 7, TEJA, TEJA2, 'liso');
  cuad([21.1, 5.1, 5.2], [21.1, 5.1, 9.2], [21.1, 5.88, 9.2], [21.1, 5.2, 5.2], 'liso', CREMA);
  cuad([21.1, 5.1, 9.2], [21.1, 5.1, zb], [21.1, 5.2, zb], [21.1, 5.88, 9.2], 'liso', CREMA);
  ventana('fondo', 19.5, 20.6, 3.2, 4.4, zb, {vidrio: VIDRIO, marco: MADERA});

  // ---------- White wall and front fence, right end ----------
  caja(18, 21.1, 0, 4, 2.2, 5.2, 'ladrillo', BLANCO);
  caja(18, 21.15, 4, 4.1, 2.1, 5.2, 'liso', 0xc9c9c4);
  caja(18, 21.1, 0, 0.12, 0.2, 2.2, 'concreto', 0xa5a29b);
  baranda('frente', 18, 21.1, 0.12, 0.3, {alto: 2.2, color: 0xeeeeea, cada: 0.18});
  caja(20.98, 21.12, 0, 2.4, 0.22, 0.36, 'metal', 0xeeeeea);

  // ---------- Single-storey restaurant front ----------
  const yz = z => 3.2 + (z + 0.3) / 4.8; // height of the corrugated roof
  caja(6, 10, 0, 3.1, 0.35, zf, 'liso', VINO);
  caja(10, 13, 0, 3.1, 0.55, zf, 'liso', VINO);
  caja(13, 18, 0, 3.1, 0.25, zf, 'liso', VINO);
  caja(10, 18, 2.5, 3.12, 0, 0.6, 'liso', VINO);
  for (const x of [6, 18])
    cuad([x, 3.05, 0.35], [x, 3.05, zf], [x, yz(zf), zf], [x, yz(0.35), 0.35], 'liso', VINO);
  cuad([10, 3.1, 0], [18, 3.1, 0], [18, yz(0), 0], [10, yz(0), 0], 'liso', VINO);

  // White corrugated roof, with an old clay-coloured stretch on the right
  faldon([6, yz(0.9), 0.9], [10, yz(0.9), 0.9], [10, yz(zf), zf], [6, yz(zf), zf], 14, ZINC, ZINC2, 'metal');
  faldon([10, yz(-0.3), -0.3], [15.6, yz(-0.3), -0.3], [15.6, yz(zf), zf], [10, yz(zf), zf], 20, ZINC, ZINC2, 'metal');
  faldon([15.6, yz(-0.3), -0.3], [17.2, yz(-0.3), -0.3], [17.2, yz(zf), zf], [15.6, yz(zf), zf], 6, 0xa66b52, 0x84503e, 'liso');
  faldon([17.2, yz(-0.3), -0.3], [18.1, yz(-0.3), -0.3], [18.1, yz(zf), zf], [17.2, yz(zf), zf], 3, 0x71806c, 0x596858, 'metal');
  caja(10, 18.1, 3.08, 3.2, -0.3, 0.02, 'liso', 0x54191f);

  // Left gate between red pillars, under a clay tile canopy
  caja(6, 6.4, 0, 2.75, -0.05, 0.4, 'liso', ROJO);
  caja(9.6, 10.05, 0, 2.75, -0.05, 0.6, 'liso', ROJO);
  porton(6.4, 9.6, 2.5, 0.3, 16);
  caja(6, 10, 2.5, 2.75, -0.05, 0.4, 'liso', MADERA);
  faldon([5.8, 2.72, -0.55], [10.1, 2.72, -0.55], [10.1, 3.48, 0.92], [5.8, 3.48, 0.92], 17, 0xb56a45, TEJA2, 'liso');
  caja(5.8, 10.1, 2.62, 2.72, -0.53, -0.03, 'liso', MADERA);
  for (const x of [5.82, 10.08])
    cuad([x, 2.7, -0.5], [x, 2.7, 0.9], [x, 3.46, 0.9], [x, 2.74, -0.5], 'liso', VINO);
  aviso('frente', 9.66, 9.98, 1.7, 2.1, -0.07, '78', {fondo: 0xe8e4da, tinta: 0x333333});

  // Raised timber sign over the gate
  caja(7.05, 7.17, 0, 5.2, 0.95, 1.07, 'metal', 0x3a2a24);
  caja(9.03, 9.15, 0, 5.2, 0.95, 1.07, 'metal', 0x3a2a24);
  caja(6.9, 9.3, 3.85, 5.25, 0.83, 0.96, 'liso', 0x4b231a);
  aviso('frente', 6.98, 9.22, 4.5, 5.18, 0.81, 'El Viejo', {fondo: 0x4b231a, tinta: 0xd9a441});
  aviso('frente', 6.98, 9.22, 3.92, 4.5, 0.81, 'Bandoneón', {fondo: 0x4b231a, tinta: 0xd9a441});

  // Dining room opening: brick parapet, recessed glazing
  caja(10.05, 12.8, 0, 0.75, 0.05, 0.56, 'ladrillo', LADR);
  caja(10.05, 12.8, 0.75, 0.82, 0, 0.56, 'liso', 0x5a3526);
  ventana('frente', 10.1, 12.78, 0.84, 2.48, 0.53, {vidrio: VIDRIO, marco: 0x5a2420, nx: 4, ny: 2});
  caja(12.8, 13.1, 0, 2.5, 0, 0.56, 'liso', ROJO);

  // Large folding gate
  porton(13.1, 17.15, 2.5, 0.2, 22);
  caja(15.05, 15.2, 0, 2.5, 0.02, 0.26, 'metal', 0x32504c);
  caja(17.15, 18, 0, 3.1, -0.02, 0.4, 'liso', 0x6b3a2c);
  aviso('frente', 17.25, 17.9, 1.2, 2.3, -0.05, 'Bandoneón', {fondo: 0x3d1c16, tinta: 0xd9a441});

  // Fascia lettering
  aviso('frente', 10.6, 17, 2.54, 3.05, -0.03, 'El Viejo Bandoneón', {fondo: VINO, tinta: 0xe3b83e});

  // ---------- Walled garden on the chamfered left corner ----------
  caja(2.6, 6, 0, 0.1, 0, zf, 'concreto', 0x77705f);
  caja(0.3, 3.5, 0, 0.1, 3, 8, 'concreto', 0x77705f);
  cuad([0.3, 0.1, 3], [2.6, 0.1, 0], [2.6, 0.1, 3], [1.45, 0.1, 3], 'concreto', 0x77705f);
  caja(2.6, 6, 0, 0.55, 0, 0.25, 'ladrillo', 0x9c7458);
  caja(0.3, 0.55, 0, 0.55, 3, 8, 'ladrillo', 0x9c7458);
  cuad([0.3, 0, 3], [2.6, 0, 0], [2.6, 0.55, 0], [0.3, 0.55, 3], 'ladrillo', 0x9c7458);
  cuad([0.55, 0, 3.05], [2.65, 0, 0.25], [2.65, 0.55, 0.25], [0.55, 0.55, 3.05], 'ladrillo', 0x9c7458);
  cuad([0.3, 0.55, 3], [2.6, 0.55, 0], [2.65, 0.55, 0.25], [0.55, 0.55, 3.05], 'concreto', 0xa08a72);
  // Dark timber palisade
  for (let i = 0; i < 17; i++) {
    const x = 2.68 + i * 0.195;
    caja(x, x + 0.08, 0.5, 2.15 + (i % 3) * 0.06, 0.08, 0.16, 'liso', MADERA);
  }
  for (let i = 0; i < 24; i++) {
    const z = 3.1 + i * 0.2;
    caja(0.38, 0.46, 0.5, 2.15 + (i % 3) * 0.06, z, z + 0.08, 'liso', MADERA);
  }
  for (let i = 0; i < 17; i++) {
    const t = (i + 0.5) / 17, x = 0.42 + 2.2 * t, z = 3.05 - 2.93 * t;
    caja(x - 0.04, x + 0.04, 0.5, 2.15 + (i % 3) * 0.06, z - 0.04, z + 0.04, 'liso', MADERA);
  }
  for (const y of [0.9, 1.9]) {
    caja(2.6, 6, y, y + 0.08, 0.14, 0.2, 'liso', MADERA);
    caja(0.44, 0.5, y, y + 0.08, 3, 8, 'liso', MADERA);
    cuad([0.44, y, 3.05], [2.64, y, 0.14], [2.64, y + 0.08, 0.14], [0.44, y + 0.08, 3.05], 'liso', MADERA);
  }
  caja(2.5, 2.75, 0, 2.3, 0, 0.26, 'liso', ROJO);
  caja(0.28, 0.56, 0, 2.3, 2.9, 3.15, 'liso', ROJO);
  // Return wall linking the garden to the house
  caja(0.3, 3.55, 0, 2.3, 7.95, 8.15, 'liso', CREMA);
  caja(0.28, 3.55, 2.3, 2.38, 7.9, 8.2, 'liso', TEJA2);
}
