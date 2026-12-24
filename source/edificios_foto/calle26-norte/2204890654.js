export const medidas = { ancho: 8.6, fondo: 18.8, alto: 11.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.05, X1 = 8.5, ZB = 18.7;
  const STONE = 0xdcd9d3, JOINT = 0xc3c0ba, WHITE = 0xe6e6e3, CREAM = 0xd2c8b4;
  const DARK = 0x2b2d30, BLUE = 0x27408f, GLASS3 = 0xa9c4c4, GLASS2 = 0x4f7470;
  const ROOF = 0xa6a8a6, FASCIA = 0xd6d8d8, SOFFIT = 0x8f8983;
  const FR = 0x6f8582;
  const ZV = 10.5, YV = 9.9, T = 0.22;
  // butterfly roof: high at the street, valley, slight rise to the back
  const top = z => z <= ZV ? 11.9 - (z + 1.5) * (2 / 12) : YV + (z - ZV) * (0.6 / 8.3);
  const und = z => top(z) - T;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 8.2, 0, 6, 'liso', WHITE);
  caja(X0, X1, 0, 9.6, 6, ZB, 'liso', WHITE);
  // side walls following the roof slope
  for (const x of [X0, X1]) {
    cuad([x, 9.55, 6], [x, 9.55, ZV], [x, und(ZV) + 0.02, ZV], [x, und(6) + 0.02, 6], 'liso', WHITE);
    cuad([x, 9.55, ZV], [x, 9.55, ZB], [x, und(ZB) + 0.02, ZB], [x, und(ZV) + 0.02, ZV], 'liso', WHITE);
  }
  pano('fondo', X0, X1, 9.55, und(ZB) + 0.02, ZB, 'liso', WHITE);
  cuad([X0, 9.55, 6], [X1, 9.55, 6], [X1, und(6) + 0.02, 6], [X0, und(6) + 0.02, 6], 'liso', WHITE);

  // ---------- terrace parapets ----------
  caja(X0, X1, 8.2, 9.0, 0, 0.2, 'liso', STONE);
  caja(X0, X0 + 0.18, 8.2, 9.0, 0.2, 2.5, 'liso', WHITE);
  caja(X1 - 0.18, X1, 8.2, 9.0, 0.2, 2.5, 'liso', WHITE);
  caja(X0, X0 + 0.18, 8.2, 9.75, 2.5, 6, 'liso', WHITE);
  caja(X1 - 0.18, X1, 8.2, 9.75, 2.5, 6, 'liso', WHITE);
  techo(X0 + 0.18, X1 - 0.18, 0.2, 6, 8.215, 'concreto', 0x9a958d);

  // ---------- front stone cladding ----------
  pano('frente', X0, X1, 2.75, 8.25, -0.006, 'liso', STONE);
  pano('frente', X0, X1, 0, 2.75, -0.006, 'liso', CREAM);

  const bays = [[0.55, 2.6], [3.0, 3.8], [4.9, 5.7], [6.0, 8.05]];
  const F2 = [3.2, 5.35], F3 = [6.05, 8.0];
  const piers = [[X0, 0.55], [2.6, 3.0], [3.8, 4.9], [5.7, 6.0], [8.05, X1]];
  for (let k = 0; k < 15; k++) {
    const y = 3.15 + k * 0.4;
    if (y > 8.95) break;
    const inWin = (y > F2[0] - 0.05 && y < F2[1] + 0.05) || (y > F3[0] - 0.05 && y < F3[1] + 0.05);
    const segs = inWin ? piers : [[X0, X1]];
    for (const s of segs) pano('frente', s[0], s[1], y, y + 0.014, -0.012, 'liso', JOINT);
  }
  for (let i = 1; i < 11; i++) {
    const x = X0 + i * 0.77;
    pano('frente', x, x + 0.012, 5.42, 5.98, -0.012, 'liso', JOINT);
  }
  for (const x of [4.12, 4.55]) pano('frente', x, x + 0.012, 3.15, 8.0, -0.012, 'liso', JOINT);

  // ---------- upper windows ----------
  bays.forEach((b, i) => {
    const wide = i === 0 || i === 3;
    ventana('frente', b[0], b[1], F3[0], F3[1], 0, {vidrio: GLASS3, marco: FR, grosor: 0.035, saliente: 0.04, nx: 1, ny: 4});
    ventana('frente', b[0], b[1], F2[0], F2[1], 0, {vidrio: GLASS2, marco: 0x49605c, grosor: 0.035, saliente: 0.04, nx: 1, ny: wide ? 2 : 3});
    if (wide) {
      const w = 0.42;
      const rows = [[F3, 0.55, GLASS3, FR], [F2, 0.6, GLASS2, 0x49605c]];
      for (const r of rows) {
        const y0 = r[0][0], y1 = r[0][1];
        for (const x of [b[0] + w, b[1] - w])
          caja(x - 0.014, x + 0.014, y0, y1, -0.045, 0, 'metal', r[3]);
        for (const x of [b[0] + 0.02, b[1] - w])
          ventana('frente', x, x + w - 0.02, y0 + r[1], y0 + r[1] + 0.52, -0.03, {vidrio: r[2], marco: 0xe2e6e5, grosor: 0.04, saliente: 0.05});
      }
    }
  });
  // dark ledge above the third-floor windows
  caja(0.5, 8.1, 8.03, 8.08, -0.08, 0, 'metal', 0x3f4a55);

  // ---------- main sign and logo ----------
  aviso('frente', 1.6, 7.85, 8.18, 8.86, -0.04, 'CENTRO AÉREO DE CARGA', {fondo: STONE, tinta: BLUE});
  caja(0.82, 1.48, 8.16, 8.88, -0.07, 0, 'metal', 0x8d9298);
  pano('frente', 0.87, 1.43, 8.21, 8.83, -0.075, 'liso', 0xd5d8dc);
  {
    const cx = 1.15, cy = 8.52, r = 0.2, n = 12;
    for (let i = 0; i < n; i += 2) {
      const p = a => [cx + r * Math.cos(a * 2 * Math.PI / n), cy + r * Math.sin(a * 2 * Math.PI / n), -0.085];
      cuad([cx, cy, -0.085], p(i), p(i + 1), p(i + 2), 'liso', BLUE);
    }
    for (const x of [0.9, 1.37]) for (let k = 0; k < 4; k++)
      pano('frente', x, x + 0.03, 8.27 + k * 0.15, 8.31 + k * 0.15, -0.082, 'liso', 0x5a6068);
  }

  // ---------- tenant signs ----------
  aviso('frente', 0.5, 2.65, 2.91, 3.13, -0.03, 'AEROCHARTER CARGA LTDA', {fondo: STONE, tinta: BLUE});
  aviso('frente', 3.8, 5.0, 2.89, 3.17, -0.03, 'AEROSUR', {fondo: STONE, tinta: 0x1f5fb8});
  aviso('frente', 6.35, 8.25, 2.91, 3.13, -0.03, 'AERO CARGA LTDA', {fondo: STONE, tinta: BLUE});
  cuad([6.08, 2.92, -0.03], [6.2, 2.92, -0.03], [6.27, 3.14, -0.03], [6.18, 3.14, -0.03], 'liso', BLUE);
  cuad([6.2, 3.02, -0.035], [6.29, 3.02, -0.035], [6.33, 3.15, -0.035], [6.22, 3.15, -0.035], 'liso', 0xc92a2a);

  // ---------- ground floor ----------
  ventana('frente', 0.55, 2.6, 0.05, 2.35, 0, {vidrio: 0x5c6a68, marco: 0x8f9496, grosor: 0.06, saliente: 0.05, nx: 4, ny: 1});
  caja(0.5, 2.65, 2.35, 2.55, -0.06, 0, 'metal', 0xa9aaa8);
  for (const x of [1.5, 1.65]) caja(x - 0.015, x + 0.015, 0.9, 1.4, -0.1, 0, 'metal', 0xc8cccc);
  // grey service door
  caja(3.9, 4.8, 0, 2.45, -0.05, 0, 'metal', 0x858a8d);
  pano('frente', 3.97, 4.73, 0.03, 2.38, -0.056, 'metal', 0x9a9fa2);
  caja(4.6, 4.66, 1.0, 1.15, -0.1, 0, 'metal', DARK);
  // right shopfront
  ventana('frente', 6.05, 8.1, 0.12, 2.3, 0, {vidrio: 0x55736a, marco: 0xa9adad, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});
  caja(6.0, 8.15, 2.3, 2.52, -0.06, 0, 'metal', 0xb2b3b0);
  caja(6.0, 8.15, 0, 0.12, -0.06, 0, 'concreto', 0x8c8881);
  pano('frente', 3.05, 3.2, 2.15, 2.3, -0.015, 'liso', 0xd2a52a);

  // ---------- steel and glass entrance canopy ----------
  caja(X0, X1, 2.6, 2.76, -1.4, -1.32, 'metal', DARK);
  caja(X0, X1, 2.7, 2.82, -0.07, 0, 'metal', DARK);
  for (let i = 0; i <= 10; i++) {
    const x = X0 + i * (X1 - X0 - 0.05) / 10;
    caja(x, x + 0.05, 2.68, 2.76, -1.34, 0, 'metal', DARK);
  }
  inclinado(X0, X1, 2.775, -1.4, 2.8, -0.02, 'vidrio', 0x8b9da0);
  for (const x of [0.1, 5.0, 8.36]) caja(x, x + 0.1, 0, 2.64, -1.41, -1.31, 'metal', DARK);

  // ---------- roof slab ----------
  const L = 0, R = 8.6, ZF = -1.5, ZE = 18.8;
  for (const s of [[ZF, ZV], [ZV, ZE]]) {
    const a = s[0], b = s[1];
    cuad([L, top(a), a], [R, top(a), a], [R, top(b), b], [L, top(b), b], 'metal', ROOF);
    cuad([L, und(a), a], [R, und(a), a], [R, und(b), b], [L, und(b), b], 'liso', SOFFIT);
    for (const x of [L, R])
      cuad([x, und(a), a], [x, und(b), b], [x, top(b), b], [x, top(a), a], 'metal', FASCIA);
  }
  pano('frente', L, R, und(ZF), top(ZF), ZF, 'metal', FASCIA);
  pano('fondo', L, R, und(ZE), top(ZE), ZE, 'metal', FASCIA);
  // roof sheet seams and valley gutter
  for (let i = 1; i < 12; i++) {
    const x = i * 8.6 / 12;
    cuad([x, top(-1.4) + 0.004 - 0.002, -1.4], [x + 0.03, top(-1.4) + 0.002, -1.4], [x + 0.03, top(ZV) + 0.006, ZV], [x, top(ZV) + 0.006, ZV], 'metal', 0x85888a);
  }
  techo(0.1, 8.5, ZV - 0.15, ZV + 0.15, YV + 0.035, 'metal', 0x6f7375);
  // dark joints between soffit slats
  for (let i = 1; i < 27; i++) {
    const x = i * 8.6 / 27, za = -1.46, zb = 1.0;
    cuad([x - 0.017, und(za) - 0.008, za], [x + 0.017, und(za) - 0.008, za], [x + 0.017, und(zb) - 0.008, zb], [x - 0.017, und(zb) - 0.008, zb], 'liso', 0x393533);
  }

  // ---------- penthouse under the roof ----------
  const PX0 = 2.45, PX1 = 7.45, PZ = 1.3;
  caja(PX0, PX1, 8.2, 10.4, PZ, 6, 'liso', 0xcfcdc7);
  for (const x of [PX0, PX1])
    cuad([x, 10.35, PZ], [x, 10.35, 6], [x, und(6) + 0.02, 6], [x, und(PZ) + 0.02, PZ], 'liso', 0xcfcdc7);
  ventana('frente', PX0 + 0.05, 3.2, 8.75, 10.35, PZ, {vidrio: 0x7f8f8e, marco: 0x55595b, grosor: 0.05});
  ventana('frente', 3.3, 6.2, 8.5, 10.35, PZ, {vidrio: 0x7f8f8e, marco: 0xd5d7d6, grosor: 0.05, nx: 3, ny: 1});
  ventana('frente', 6.3, PX1 - 0.05, 8.5, 10.35, PZ, {vidrio: 0x7f8f8e, marco: 0x55595b, grosor: 0.05});
  ventana('izq', 1.6, 5.4, 8.5, 10.2, PX0, {vidrio: 0x7f8f8e, marco: 0x55595b, grosor: 0.05, nx: 3, ny: 1});
  // white transverse beam and closure up to the soffit
  caja(0.1, 8.45, 10.4, 10.75, 1.05, 1.3, 'liso', 0xdedfdd);
  cuad([0.1, 10.7, 1.2], [8.45, 10.7, 1.2], [8.45, und(1.2) + 0.02, 1.2], [0.1, und(1.2) + 0.02, 1.2], 'liso', 0xb5b1aa);

  // steel columns and inclined struts carrying the overhang
  for (const x of [0.25, 3.2, 6.2, 7.35]) {
    caja(x - 0.05, x + 0.05, 8.2, und(0.4) + 0.02, 0.3, 0.4, 'metal', DARK);
    caja(x - 0.04, x + 0.04, 10.45, 10.6, 0.35, 1.1, 'metal', DARK);
    const ya = 9.85, za = 0.35, zb = -1.05, yb = und(zb) + 0.02, h = 0.045;
    for (const s of [-h, h])
      cuad([x + s, ya - 0.06, za], [x + s, ya + 0.06, za], [x + s, yb, zb + 0.08], [x + s, yb, zb - 0.08], 'metal', DARK);
    cuad([x - h, ya - 0.06, za], [x + h, ya - 0.06, za], [x + h, yb, zb - 0.08], [x - h, yb, zb - 0.08], 'metal', DARK);
    cuad([x - h, ya + 0.06, za], [x + h, ya + 0.06, za], [x + h, yb, zb + 0.08], [x - h, yb, zb + 0.08], 'metal', DARK);
  }

  // ---------- left side ----------
  ventana('izq', 1.9, 4.6, 5.6, 7.1, X0, {vidrio: 0x4a7772, marco: 0x4d5d5b, grosor: 0.04, saliente: 0.04, nx: 2, ny: 1});
  ventana('izq', 7.0, 8.5, 8.45, 9.85, X0, {vidrio: 0x6d7a7b, marco: 0xd0d3d2, grosor: 0.05, saliente: 0.04, nx: 1, ny: 3});
  ventana('izq', 13.0, 14.9, 8.3, 9.75, X0, {vidrio: 0x6d7a7b, marco: 0xd0d3d2, grosor: 0.05, saliente: 0.04, nx: 3, ny: 2});
  for (const z of [16.6, 17.5]) pano('izq', z, z + 0.28, 8.75, 9.0, X0 - 0.012, 'liso', 0x5a5c5c);
  pano('izq', 7.4, 8.1, 7.1, 7.28, X0 - 0.012, 'liso', 0x9b9c9a);
  pano('izq', ZV - 0.02, ZV + 0.02, 0, 9.6, X0 - 0.012, 'liso', 0xbfc0bd);
  for (const y of [3.0, 5.8]) pano('izq', 0, ZB, y, y + 0.02, X0 - 0.01, 'liso', 0xd2d3d0);

  // ---------- right side: mostly blank party wall ----------
  pano('der', ZV - 0.02, ZV + 0.02, 0, 9.6, X1 + 0.012, 'liso', 0xbfc0bd);
  for (const y of [3.0, 5.8]) pano('der', 0, ZB, y, y + 0.02, X1 + 0.01, 'liso', 0xd2d3d0);
  ventana('der', 13.0, 14.9, 8.3, 9.6, X1, {vidrio: 0x6d7a7b, marco: 0xd0d3d2, grosor: 0.05, saliente: 0.04, nx: 3, ny: 1});

  // ---------- back ----------
  for (const y of [3.7, 6.7])
    rejilla(0.7, 7.9, y, y + 1.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x6d7a7b, marco: 0xd0d3d2, grosor: 0.05, nx: 2, ny: 1});
    }, {margenX: 0.35, margenY: 0});
  caja(3.7, 4.7, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x858a8d);
  ventana('fondo', 5.6, 7.4, 1.0, 2.2, ZB, {vidrio: 0x6d7a7b, marco: 0xd0d3d2, grosor: 0.05, nx: 2, ny: 1});

  // small security cameras on the facade corners
  for (const x of [0.2, 8.3]) {
    caja(x - 0.02, x + 0.02, 8.4, 8.44, -0.3, 0, 'metal', 0xb8bbbb);
    caja(x - 0.05, x + 0.05, 8.36, 8.46, -0.46, -0.28, 'metal', 0xe0e2e2);
  }
}
