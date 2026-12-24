export const medidas = { ancho: 9.0, fondo: 7.9, alto: 5.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.0, D = 7.9;
  const ROJO = 0xd3262b, GRIS = 0x85857f, GRISOSC = 0x55564f, COL = 0xa3a5a6;
  const CLARO = 0xc3c5c5, NEGRO = 0x24272a, BLANCO = 0xe6e6e2, VID = 0x2c3a42;

  // ---------- forecourt slab ----------
  caja(0, W, 0, 0.05, 0, D, 'concreto', 0x8f8d86);

  // ---------- canopy with rounded corners ----------
  const c = 0.65, N = 5;
  const centros = [
    [c, c, Math.PI], [W - c, c, 1.5 * Math.PI],
    [W - c, D - c, 0], [c, D - c, 0.5 * Math.PI]
  ];
  const anillo = (r) => {
    const pts = [];
    for (const [cx, cz, a] of centros) {
      for (let i = 0; i <= N; i++) {
        const t = a + (Math.PI / 2) * i / N;
        pts.push([cx + r * Math.cos(t), cz + r * Math.sin(t)]);
      }
    }
    return pts;
  };
  const faja = (r0, y0, r1, y1, mat, color) => {
    const A = anillo(r0), B = anillo(r1);
    for (let i = 0; i < A.length; i++) {
      const j = (i + 1) % A.length;
      cuad([A[i][0], y0, A[i][1]], [A[j][0], y0, A[j][1]],
           [B[j][0], y1, B[j][1]], [B[i][0], y1, B[i][1]], mat, color);
    }
  };
  const tapa = (r, y, mat, color) => {
    const e = c - r;
    const rect = (x0, x1, z0, z1) =>
      cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, color);
    rect(c, W - c, e, D - e);
    rect(e, c, c, D - c);
    rect(W - c, W - e, c, D - c);
    const P = anillo(r);
    for (let k = 0; k < 4; k++) {
      const [cx, cz] = centros[k];
      for (let i = 0; i < N; i++) {
        const p = P[k * (N + 1) + i], q = P[k * (N + 1) + i + 1];
        const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
        cuad([cx, y, cz], [p[0], y, p[1]], [m[0], y, m[1]], [q[0], y, q[1]], mat, color);
      }
    }
  };
  // solid core, soffit, red band, flared grey crown
  caja(0.45, W - 0.45, 4.66, 5.7, 0.45, D - 0.45, 'metal', GRISOSC);
  tapa(0.33, 4.62, 'liso', 0x66675f);
  faja(0.33, 4.6, 0.33, 5.14, 'liso', ROJO);
  faja(0.33, 5.14, 0.36, 5.18, 'metal', 0x4a4b47);
  faja(0.36, 5.18, 0.52, 5.48, 'metal', GRIS);
  faja(0.52, 5.48, 0.64, 5.76, 'metal', 0x92928c);
  faja(0.64, 5.76, 0.64, 5.84, 'metal', 0xa9a9a3);
  tapa(0.64, 5.84, 'metal', 0x8c8d89);
  // roof seams
  for (let x = 1.0; x < 8.3; x += 0.75) caja(x, x + 0.05, 5.8, 5.88, 0.7, D - 0.7, 'metal', 0x777874);
  // soffit slats and lights
  for (let z = 0.7; z < D - 0.5; z += 0.3) caja(0.5, W - 0.5, 4.59, 4.64, z, z + 0.04, 'liso', 0x45463f);
  caja(4.28, 4.42, 4.53, 4.65, 0.6, D - 0.6, 'metal', 0xb4b5b0);
  for (const x of [2.2, 6.4]) for (const z of [1.3, 3.95, 6.6])
    caja(x, x + 0.6, 4.55, 4.65, z - 0.25, z + 0.25, 'liso', 0xf0efe4);

  // ---------- Terpel logo, left end of the front fascia ----------
  caja(0.75, 3.05, 5.16, 5.72, 0.03, 0.5, 'liso', ROJO);
  caja(3.05, 3.2, 5.23, 5.65, 0.05, 0.5, 'liso', ROJO);
  caja(0.65, 0.75, 5.23, 5.65, 0.05, 0.5, 'liso', ROJO);
  aviso('frente', 1.28, 2.95, 5.2, 5.68, 0.015, 'terpel', {fondo: ROJO, tinta: 0xffffff});
  caja(0.86, 1.2, 5.32, 5.56, 0.01, 0.06, 'liso', 0xf3b32c);
  caja(0.92, 1.14, 5.27, 5.61, 0.005, 0.06, 'liso', 0xf6c64a);

  // ---------- columns, islands, portals and dispensers ----------
  const isla = (xc, z, dir) => {
    const x0 = dir < 0 ? xc - 1.95 : xc - 0.4;
    const x1 = dir < 0 ? xc + 0.4 : xc + 1.95;
    caja(x0, x1, 0, 0.2, z - 0.5, z + 0.5, 'concreto', 0xaaa79d);
    caja(x0 - 0.03, x1 + 0.03, 0.04, 0.13, z - 0.53, z + 0.53, 'liso', 0xd2a82f);
    // column
    caja(xc - 0.25, xc + 0.25, 0.1, 4.7, z - 0.25, z + 0.25, 'metal', COL);
    caja(xc - 0.3, xc + 0.3, 0.18, 0.4, z - 0.3, z + 0.3, 'metal', 0x7d8082);
    pano('frente', xc - 0.15, xc + 0.15, 1.45, 1.95, z - 0.26, 'liso', BLANCO);
    pano('frente', xc - 0.11, xc + 0.11, 1.75, 1.9, z - 0.27, 'liso', ROJO);
    pano('fondo', xc - 0.15, xc + 0.15, 1.45, 1.95, z + 0.26, 'liso', BLANCO);
    // grey portal
    const a = dir < 0 ? xc - 1.85 : xc + 0.2;
    const b = dir < 0 ? xc - 0.2 : xc + 1.85;
    caja(a, b, 2.12, 2.36, z - 0.2, z + 0.2, 'metal', CLARO);
    const px = dir < 0 ? a : b - 0.16;
    caja(px, px + 0.16, 0.18, 2.14, z - 0.16, z + 0.16, 'metal', CLARO);
    // dispenser
    const d0 = dir < 0 ? a + 0.24 : a + 0.16;
    const d1 = d0 + 1.15;
    caja(d0, d1, 0.18, 1.12, z - 0.3, z + 0.3, 'metal', 0xd5d6d3);
    caja(d0, d1, 1.12, 1.78, z - 0.26, z + 0.26, 'liso', NEGRO);
    caja(d0 + 0.05, d1 - 0.05, 1.78, 1.9, z - 0.22, z + 0.22, 'liso', ROJO);
    caja(d0 + 0.1, d0 + 0.18, 1.88, 2.14, z - 0.05, z + 0.05, 'metal', COL);
    caja(d1 - 0.18, d1 - 0.1, 1.88, 2.14, z - 0.05, z + 0.05, 'metal', COL);
    for (const s of [-1, 1]) {
      const cara = s < 0 ? 'frente' : 'fondo';
      ventana(cara, d0 + 0.06, d1 - 0.06, 1.2, 1.74, z + s * 0.26,
        {vidrio: VID, marco: 0x4a4e50, grosor: 0.05, saliente: 0.04, nx: 2});
      pano(cara, d0 + 0.3, d1 - 0.3, 0.32, 0.98, z + s * 0.31, 'liso', 0xf1efe8);
      pano(cara, d0 + 0.42, d1 - 0.42, 0.52, 0.82, z + s * 0.32, 'liso', 0xe99a2c);
      pano(cara, d0 + 0.49, d1 - 0.49, 0.59, 0.75, z + s * 0.33, 'liso', ROJO);
      // nozzles and hoses
      for (const hx of [d0 + 0.08, d1 - 0.18]) {
        const za = s < 0 ? z - 0.4 : z + 0.28;
        caja(hx, hx + 0.1, 0.86, 1.14, za, za + 0.12, 'liso', NEGRO);
        const zb = s < 0 ? z - 0.37 : z + 0.33;
        caja(hx + 0.03, hx + 0.07, 0.35, 0.9, zb, zb + 0.04, 'liso', 0x151515);
        caja(hx + 0.03, hx + 0.07, 0.33, 0.38, s < 0 ? z - 0.37 : z + 0.28, s < 0 ? z - 0.28 : z + 0.37, 'liso', 0x151515);
      }
    }
    // protective bollard at the island end
    const bx = dir < 0 ? x0 + 0.02 : x1 - 0.1;
    for (const bz of [z - 0.42, z + 0.34])
      caja(bx, bx + 0.08, 0.15, 0.95, bz, bz + 0.08, 'metal', 0xd9b73a);
  };
  for (const z of [2.1, 5.7]) {
    isla(2.65, z, -1);
    isla(6.1, z, 1);
  }

  // ---------- fridge and lubricant display at the back right ----------
  caja(7.05, 7.75, 0.04, 1.65, 7.1, 7.7, 'liso', ROJO);
  ventana('frente', 7.11, 7.69, 0.3, 1.38, 7.1, {vidrio: 0x55666c, marco: 0xc9cccc, grosor: 0.05, ny: 3});
  aviso('frente', 7.1, 7.7, 1.42, 1.62, 7.08, 'terpel', {fondo: ROJO, tinta: 0xffffff});
  caja(7.85, 8.75, 0.04, 2.1, 7.1, 7.7, 'metal', 0x33383b);
  ventana('frente', 7.92, 8.68, 0.25, 1.95, 7.1, {vidrio: VID, marco: 0x5b6063, grosor: 0.05, nx: 2, ny: 4});
  inclinado(7.8, 8.8, 2.1, 6.7, 2.4, 7.5, 'metal', 0x2b2e30);
  caja(7.85, 8.75, 2.08, 2.38, 7.46, 7.54, 'metal', 0x2b2e30);
  for (const x of [7.85, 8.71])
    cuad([x, 2.08, 7.1], [x, 2.1, 6.7], [x, 2.4, 7.5], [x, 2.08, 7.5], 'metal', 0x2b2e30);

  // service cabinet at the back left
  caja(0.5, 1.2, 0.04, 1.75, 7.1, 7.7, 'metal', 0xb9bcbb);
  for (let i = 0; i < 8; i++)
    pano('frente', 0.58, 1.12, 0.3 + i * 0.16, 0.36 + i * 0.16, 7.09, 'metal', 0x777b7c);
}
