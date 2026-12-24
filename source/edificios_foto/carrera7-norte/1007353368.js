export const medidas = { ancho: 57.2, fondo: 12.8, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xb3202c, BLANCO = 0xd9dadb, GRIS = 0x8b9196, GRISOSC = 0x6d7378,
        VID = 0x2a343b, ALU = 0xb4b8bb, AZUL = 0x1c2f8c, NAVY = 0x141b38, AMAR = 0xf0c92a;

  // ---------- helpers ----------
  // prism over a 4-point footprint [x,z]
  const prisma = (p, y0, y1, mat, col, colTecho) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad(...p.map(q => [q[0], y1, q[1]]), mat, colTecho === undefined ? col : colTecho);
    if (y0 > 0.05) cuad(...p.map(q => [q[0], y0, q[1]]), mat, col);
  };
  // oblique workshop frame: u along its facade, w inward
  const P = (u, w) => [34.55 + 0.99066 * u + 0.13633 * w, 4.45 - 0.13633 * u + 0.99066 * w];
  const obox = (u0, u1, y0, y1, w0, w1, mat, col) =>
    prisma([P(u0, w0), P(u1, w0), P(u1, w1), P(u0, w1)], y0, y1, mat, col);
  const opano = (u0, u1, y0, y1, w, mat, col) => {
    const a = P(u0, w), b = P(u1, w);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  };
  const oventana = (u0, u1, y0, y1, w, n) => {
    opano(u0, u1, y0, y1, w - 0.02, 'vidrio', VID);
    const g = 0.07;
    obox(u0, u1, y0, y0 + g, w - 0.07, w, 'metal', ALU);
    obox(u0, u1, y1 - g, y1, w - 0.07, w, 'metal', ALU);
    for (let i = 0; i <= n; i++) {
      const c = u0 + (u1 - u0 - g) * i / n;
      obox(c, c + g, y0, y1, w - 0.07, w, 'metal', ALU);
    }
  };
  const disco = (cx, cy, r, z, mat, col) => {
    const k = r * 0.4142;
    cuad([cx - k, cy - r, z], [cx + k, cy - r, z], [cx + r, cy - k, z], [cx - r, cy - k, z], mat, col);
    cuad([cx - r, cy - k, z], [cx + r, cy - k, z], [cx + r, cy + k, z], [cx - r, cy + k, z], mat, col);
    cuad([cx - r, cy + k, z], [cx + r, cy + k, z], [cx + k, cy + r, z], [cx - k, cy + r, z], mat, col);
  };
  // glass strip on an oblique back wall
  const vfondo = (a, b, t0, t1, y0, y1) => {
    const q = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + 0.04];
    const m = q(t0), n = q(t1);
    cuad([m[0], y0, m[1]], [n[0], y0, n[1]], [n[0], y1, n[1]], [m[0], y1, m[1]], 'vidrio', VID);
  };

  // ================= 1. STAR MART (left wing) =================
  prisma([[0.7, 1.5], [15, 1.5], [15, 11.65], [0.7, 9.95]], 0, 4.6, 'liso', 0xc3c5c6, 0x8f9090);
  // parapets
  caja(0.7, 15, 4.6, 4.9, 1.5, 1.8, 'liso', BLANCO);
  caja(0.7, 0.95, 4.6, 4.9, 1.8, 9.9, 'liso', BLANCO);
  // plinth
  caja(0.7, 7.4, 0, 0.3, 1.38, 1.5, 'concreto', GRISOSC);
  caja(12.1, 15, 0, 0.3, 1.38, 1.5, 'concreto', GRISOSC);
  // silver band, red fascia, white cap
  caja(0.7, 15, 2.65, 3.3, 1.25, 1.5, 'metal', 0xc6c9cb);
  caja(0.7, 15, 3.3, 4.75, 1.32, 1.5, 'liso', BLANCO);
  caja(1.7, 7.4, 3.35, 4.7, 1.25, 1.32, 'liso', ROJO);
  caja(12.1, 14.1, 3.35, 4.7, 1.25, 1.32, 'liso', ROJO);
  caja(0.7, 15, 4.75, 4.9, 1.22, 1.5, 'liso', 0xe3e4e4);
  // shopfront glazing
  ventana('frente', 1.3, 7.3, 0.3, 2.65, 1.5, {vidrio: VID, marco: 0x55595c, nx: 4, ny: 1});
  ventana('frente', 12.2, 14.95, 0.3, 2.65, 1.5, {vidrio: VID, marco: 0x55595c, nx: 2, ny: 1});
  aviso('frente', 2.3, 5.0, 2.05, 2.5, 1.42, 'EL CORRAL', {fondo: 0x2a1614, tinta: 0xd8492a});
  for (const cx of [2.05, 3.55, 6.5]) {
    disco(cx, 1.3, 0.3, 1.43, 'liso', 0xd8d3cc);
    disco(cx, 1.3, 0.2, 1.41, 'liso', 0xa8322a);
  }
  // entrance portal
  caja(7.4, 8.15, 0, 2.6, 1.0, 1.5, 'liso', 0xb9bcbe);
  caja(11.35, 12.1, 0, 2.6, 1.0, 1.5, 'liso', 0xb9bcbe);
  caja(7.4, 12.1, 2.6, 3.2, 0.95, 1.5, 'liso', 0xc9ccce);
  caja(7.55, 11.95, 3.2, 5.05, 0.95, 1.8, 'liso', 0x8c1f2a);
  caja(7.45, 12.05, 5.05, 5.15, 0.9, 1.8, 'metal', 0x6b2329);
  caja(7.55, 11.95, 3.2, 3.6, 0.92, 0.95, 'liso', 0x5b2024);
  aviso('frente', 7.8, 10.75, 3.75, 4.8, 0.91, 'STAR MART', {fondo: 0x8c1f2a, tinta: 0xffffff});
  disco(11.3, 4.28, 0.4, 0.92, 'liso', 0xffffff);
  disco(11.3, 4.28, 0.32, 0.905, 'liso', 0xc2202d);
  caja(11.08, 11.52, 4.38, 4.48, 0.88, 0.95, 'liso', 0xffffff);
  caja(11.25, 11.35, 4.04, 4.48, 0.88, 0.95, 'liso', 0xffffff);
  for (let i = 0; i < 4; i++) {
    const cx = 8.15 + i * 1.07;
    disco(cx, 2.9, 0.22, 0.93, 'metal', 0x5e6264);
    disco(cx, 2.9, 0.15, 0.91, 'liso', 0xe9dfb8);
  }
  ventana('frente', 8.15, 10.5, 0.02, 2.6, 1.5, {vidrio: 0x303a40, marco: 0xd0d3d5, nx: 2, ny: 1, grosor: 0.09});
  ventana('frente', 10.5, 11.35, 0.02, 2.6, 1.5, {vidrio: 0x303a40, marco: 0xd0d3d5, nx: 1, ny: 2});
  // left side wall
  caja(0.62, 0.7, 3.3, 4.75, 1.5, 9, 'liso', BLANCO);
  ventana('izq', 4, 5.6, 1.7, 2.5, 0.7, {vidrio: VID, marco: ALU, nx: 2});
  ventana('izq', 6.8, 8.4, 1.7, 2.5, 0.7, {vidrio: VID, marco: ALU, nx: 2});
  // back
  for (let i = 0; i < 3; i++) vfondo([0.7, 9.95], [15, 11.65], 0.15 + i * 0.28, 0.27 + i * 0.28, 2.2, 2.9);
  // roof equipment and flue
  caja(12.3, 12.65, 4.6, 5.6, 2.6, 2.95, 'metal', 0x9da0a1);
  caja(12.2, 12.75, 5.6, 5.72, 2.5, 3.05, 'metal', 0x777a7b);
  caja(4, 5.6, 4.6, 5.4, 6, 7.2, 'metal', 0xa9adae);
  caja(8.6, 9.8, 4.6, 5.3, 7, 8.2, 'metal', 0xa9adae);

  // ================= 2. GREY TILED TWO-STOREY BLOCK =================
  prisma([[15, 1.35], [20.75, 1.35], [20.75, 12.38], [15, 11.65]], 0, 6.0, 'concreto', GRIS, 0x858686);
  // red crown: front and both sides
  caja(15, 20.85, 5.15, 6.2, 1.2, 1.5, 'liso', ROJO);
  caja(20.75, 20.85, 5.15, 6.2, 1.5, 6.1, 'liso', ROJO);
  caja(14.92, 15.05, 5.15, 6.2, 1.2, 4.2, 'liso', ROJO);
  caja(14.94, 15.05, 4.6, 6.2, 4.2, 11.5, 'liso', 0xb5b7b8);
  // upper ribbon window and ground floor glazing
  ventana('frente', 16.5, 20.6, 4.0, 5.1, 1.35, {vidrio: VID, marco: 0x44494d, nx: 4});
  ventana('frente', 16.5, 18.5, 0.55, 2.65, 1.35, {vidrio: VID, marco: ALU, nx: 2});
  ventana('frente', 18.7, 19.7, 0.02, 2.65, 1.35, {vidrio: 0x303a40, marco: 0xd0d3d5, grosor: 0.09});
  ventana('frente', 19.8, 20.6, 0.55, 2.65, 1.35, {vidrio: VID, marco: ALU});
  // tile joints
  for (let i = 0; i < 6; i++) pano('frente', 16.4, 20.75, 2.8 + i * 0.2, 2.82 + i * 0.2, 1.335, 'liso', GRISOSC);
  for (let i = 0; i < 8; i++) pano('frente', 16.6 + i * 0.55, 16.62 + i * 0.55, 2.68, 3.98, 1.33, 'liso', GRISOSC);
  // El Corral pier
  caja(15, 16.35, 0, 3.75, 1.15, 1.35, 'concreto', 0x9ba0a3);
  caja(15, 16.35, 3.1, 3.75, 1.08, 1.15, 'liso', 0xd23a27);
  caja(15, 16.35, 1.85, 3.1, 1.08, 1.15, 'liso', 0xe8e4da);
  for (let i = 0; i < 9; i++) for (const b of [0, 1])
    pano('frente', 15 + i * 0.15, 15.15 + i * 0.15, (i % 2 ? 1.85 : 1.97) + b * 1.01, (i % 2 ? 1.97 : 2.09) + b * 1.01, 1.065, 'liso', 0x222222);
  aviso('frente', 15.05, 16.3, 2.2, 2.75, 1.06, 'EL CORRAL', {fondo: 0xe0602a, tinta: 0xfff2d0});
  // right side
  ventana('der', 2, 5.6, 4.0, 5.1, 20.75, {vidrio: VID, marco: 0x44494d, nx: 4});
  ventana('der', 2.2, 5.4, 0.55, 2.65, 20.75, {vidrio: VID, marco: ALU, nx: 3});
  // roof: dish and air conditioning
  caja(15.7, 15.78, 6.0, 6.7, 2.5, 2.58, 'metal', 0x999999);
  cuad([15.35, 6.45, 2.45], [16.05, 6.45, 2.5], [16.1, 7.0, 2.7], [15.4, 7.0, 2.65], 'metal', 0xd8d8d8);
  caja(17.5, 19, 6.0, 7.1, 7, 8.4, 'metal', 0xa9adae);
  vfondo([15, 11.65], [20.75, 12.38], 0.2, 0.45, 4.1, 5.0);
  vfondo([15, 11.65], [20.75, 12.38], 0.6, 0.85, 4.1, 5.0);

  // ================= 3. RECESSED LINK =================
  prisma([[20.75, 8.9], [23, 8.9], [23, 12.68], [20.75, 12.38]], 0, 6.0, 'concreto', GRIS, 0x858686);
  prisma([[23, 8.9], [35.3, 8.9], [35.3, 11.65], [23, 12.68]], 0, 6.0, 'concreto', GRIS, 0x858686);
  caja(20.75, 35.3, 5.2, 6.2, 8.77, 9.1, 'liso', ROJO);
  caja(35.2, 35.36, 5.2, 6.2, 9.1, 11.6, 'liso', ROJO);
  caja(22.7, 35.2, 2.75, 3.65, 8.78, 8.9, 'liso', ROJO);
  aviso('frente', 28.3, 33.6, 2.82, 3.58, 8.75, 'ELIMINACION ROBOTICA', {fondo: 0xeeeeee, tinta: 0xb3202c});
  rejilla(22.9, 34.9, 4.05, 5.1, 6, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 8.9, {vidrio: VID, marco: 0x44494d, nx: 2}), {margenX: 0.15, margenY: 0});
  ventana('frente', 23.2, 25.2, 0.02, 2.5, 8.9, {vidrio: 0x2b3238, marco: 0x4b5054, nx: 2});
  for (let i = 0; i < 4; i++)
    ventana('frente', 26.2 + i * 2.2, 27.6 + i * 2.2, 1.5, 2.45, 8.9, {vidrio: VID, marco: ALU, nx: 2});
  for (let i = 0; i < 6; i++) pano('frente', 25.4, 34.7, 0.2 + i * 0.2, 0.22 + i * 0.2, 8.88, 'liso', GRISOSC);
  for (let i = 0; i < 4; i++) vfondo([23, 12.68], [35.3, 11.65], 0.08 + i * 0.23, 0.2 + i * 0.23, 4.1, 5.0);

  // ================= 4. GOODYEAR WORKSHOP (oblique right wing) =================
  const U = 21.6, B = 4.6;
  // roof slab over everything
  prisma([P(0.15, 0.12), P(U, 0.12), P(U, 8.15), P(0.15, 7.15)], 3.95, 4.75, 'liso', 0xd3d5d6, 0xa7abad);
  // fascia: blue with white top on the left, white to the right
  obox(0.12, 14.2, 3.9, 4.55, 0.04, 0.14, 'liso', AZUL);
  obox(0.12, 14.2, 4.55, 4.9, 0.04, 0.3, 'liso', 0xe6e8ea);
  obox(14.2, U, 3.9, 4.9, 0.04, 0.3, 'liso', 0xd9dcdf);
  // TEXACO lettering box on the fascia
  {
    const a = P(0.4, 0.04), b = P(2.2, 0.04);
    caja(a[0], b[0], 4.02, 4.45, b[1], a[1] + 0.15, 'liso', AZUL);
    aviso('frente', a[0], b[0], 4.02, 4.45, b[1] - 0.015, 'TEXACO', {fondo: AZUL, tinta: 0xffffff});
  }
  // office
  prisma([P(0.15, 1.0), P(5, 1.0), P(5, 7.35), P(0.15, 7.15)], 0, 3.95, 'metal', 0x8f979d);
  for (let i = 0; i < 8; i++) obox(4.0 + i * 0.125, 4.05 + i * 0.125, 0, 3.9, 0.96, 1.0, 'metal', 0x767e84);
  oventana(0.4, 1.6, 0.7, 2.3, 1.0, 2);
  oventana(1.7, 2.7, 0.02, 2.3, 1.0, 1);
  oventana(2.8, 3.8, 0.7, 2.3, 1.0, 1);
  {
    const a = P(0.4, 0.95), b = P(3.8, 0.95);
    caja(a[0], b[0], 3.15, 3.88, b[1], a[1] + 0.1, 'liso', 0x17256e);
    aviso('frente', a[0], b[0], 3.15, 3.88, b[1] - 0.02, 'GOODYEAR', {fondo: 0x17256e, tinta: AMAR});
    caja(a[0], b[0], 2.4, 3.1, b[1], a[1] + 0.1, 'liso', AMAR);
    aviso('frente', a[0], b[0] - 1.15, 2.4, 3.1, b[1] - 0.02, 'BATERIAS', {fondo: AMAR, tinta: 0x1b1b1b});
    aviso('frente', b[0] - 1.1, b[0] - 0.05, 2.48, 3.02, b[1] - 0.03, 'MAC', {fondo: 0x1b1b1b, tinta: AMAR});
  }
  // rear body: dark back wall of the open bays
  prisma([P(5, B), P(U, B), P(U, 8.15), P(5, 7.35)], 0, 3.95, 'liso', 0x8c8f92);
  opano(5, U - 0.3, 0, 3.95, B - 0.03, 'liso', NAVY);
  opano(5, U - 0.3, 2.75, 2.9, B - 0.05, 'liso', AMAR);
  // right end wall
  obox(U - 0.3, U, 0, 3.95, 0.3, B, 'concreto', 0xa3a5a5);
  // bays: columns, hanging signs, rear glazing and equipment
  const n = 4, paso = (U - 0.3 - 5) / n;
  for (let i = 0; i < n; i++) {
    const u0 = 5 + i * paso;
    if (i > 0) {
      obox(u0 - 0.13, u0 + 0.13, 0, 3.95, 0.7, 0.96, 'metal', 0x4a5056);
      obox(u0 - 0.15, u0 + 0.15, 0, 0.9, 0.67, 0.99, 'liso', AMAR);
      obox(u0 - 0.22, u0 + 0.22, 2.35, 2.75, 0.62, 0.7, 'liso', AMAR);
    }
    obox(u0 + 0.25, u0 + paso - 0.25, 3.5, 3.95, 0.6, 0.7, 'liso', NAVY);
    opano(u0 + 0.4, u0 + 0.75, 3.56, 3.88, 0.58, 'liso', AMAR);
    opano(u0 + 0.95, u0 + 2.5, 3.66, 3.8, 0.58, 'liso', 0xd8dade);
    opano(u0 + paso - 0.75, u0 + paso - 0.4, 3.56, 3.88, 0.58, 'liso', AMAR);
    oventana(u0 + 0.8, u0 + paso - 0.8, 1.5, 2.6, B - 0.04, 3);
    obox(u0 + 0.5, u0 + 1.3, 0, 1.4, B - 0.6, B, 'metal', 0x5f666c);
    obox(u0 + 2.4, u0 + 3.6, 0, 0.9, B - 0.6, B, 'metal', 0x9a2b2b);
  }
  // back wall high windows
  {
    const a = P(5, 7.35), b = P(U, 8.15);
    for (let i = 0; i < 5; i++) vfondo(a, b, 0.06 + i * 0.19, 0.17 + i * 0.19, 2.6, 3.4);
  }
  // roof seams and extractors
  for (let i = 1; i < 14; i++) obox(i * 1.5, i * 1.5 + 0.06, 4.75, 4.81, 0.3, 7.1, 'metal', 0x8d9294);
  for (const u of [7, 12.4, 17.8]) {
    obox(u, u + 0.8, 4.75, 5.3, 4.2, 5.0, 'metal', 0x9da2a5);
    obox(u - 0.1, u + 0.9, 5.3, 5.4, 4.1, 5.1, 'metal', 0x7f8487);
  }
}
