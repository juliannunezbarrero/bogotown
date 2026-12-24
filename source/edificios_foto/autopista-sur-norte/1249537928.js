export const medidas = { ancho: 24.4, fondo: 37.2, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe2e2de, BL2 = 0xcfcfca, SUC = 0xb9b8b1, CUB = 0x8f8e88, OSC = 0x4a4b4c;
  const VID = 0x3c4950, MAR = 0xeeeeea, NAVY = 0x35404f, ROJO = 0xb5303a;

  // ---------- helpers for oblique walls ----------
  // local frame of a wall A->B (left to right seen from outside): s along, y up, o outward
  const eje = (A, B) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return (s, y, o) => [A[0] + ux * s + uz * o, y, A[1] + uz * s - ux * o];
  };
  // four-cornered prism with a height per corner
  const prisma = (p, b, t, mat, col, colTop) => {
    const lo = p.map((q, i) => [q[0], b[i], q[1]]);
    const hi = p.map((q, i) => [q[0], t[i], q[1]]);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(lo[i], lo[j], hi[j], hi[i], mat, col);
    }
    cuad(hi[0], hi[1], hi[2], hi[3], mat, colTop === undefined ? col : colTop);
    if (b[0] > 0.05) cuad(lo[0], lo[1], lo[2], lo[3], mat, col);
  };
  const bloque = (f, s0, s1, y0, y1, o0, o1, mat, col, colTop) => {
    const p = [f(s0, 0, o1), f(s1, 0, o1), f(s1, 0, o0), f(s0, 0, o0)].map(q => [q[0], q[2]]);
    prisma(p, [y0, y0, y0, y0], [y1, y1, y1, y1], mat, col, colTop);
  };
  const placa = (f, s0, s1, y0, y1, o, mat, col) =>
    cuad(f(s0, y0, o), f(s1, y0, o), f(s1, y1, o), f(s0, y1, o), mat, col);
  const ventO = (f, s0, s1, y0, y1, o, marco, nx) => {
    const g = 0.07, e = o + 0.07;
    placa(f, s0, s1, y0, y1, o + 0.025, 'vidrio', VID);
    bloque(f, s0 - g, s1 + g, y0 - g, y0, o - 0.02, e, 'liso', marco);
    bloque(f, s0 - g, s1 + g, y1, y1 + g, o - 0.02, e, 'liso', marco);
    bloque(f, s0 - g, s0, y0, y1, o - 0.02, e, 'liso', marco);
    bloque(f, s1, s1 + g, y0, y1, o - 0.02, e, 'liso', marco);
    for (let i = 1; i < (nx || 1); i++) {
      const s = s0 + (s1 - s0) * i / nx;
      bloque(f, s - 0.03, s + 0.03, y0, y1, o - 0.02, e - 0.02, 'liso', marco);
    }
  };
  const graf = (f, s0, s1, y0, y1, o, col) => {
    const n = Math.max(3, Math.round((s1 - s0) / 0.28));
    const w = (s1 - s0) / n;
    for (let i = 0; i < n; i++) {
      const a = s0 + i * w, up = i % 2 === 0;
      const ya = (up ? y0 : y1) + 0.09 * ((i * 7) % 3 - 1);
      const yb = (up ? y1 : y0) + 0.09 * ((i * 5) % 3 - 1);
      cuad(f(a, ya, o), f(a + 0.07, ya, o), f(a + w + 0.07, yb, o), f(a + w, yb, o), 'liso', col);
      if (i % 3 === 0) placa(f, a, a + w * 1.2, (y0 + y1) / 2, (y0 + y1) / 2 + 0.07, o + 0.004, 'liso', col);
    }
  };

  const F = eje([11.3, 0.05], [22.1, 5.4]);    // oblique main front (recess + C.I.F. box)
  const K = eje([22.1, 5.4], [19.5, 10.65]);   // right side of the box
  const G = eje([19.6, 10.7], [24.4, 13.0]);   // front of right rear wing
  const H = eje([24.4, 13.0], [20.9, 19.7]);   // side of right rear wing
  const R = eje([0, 0], [11.3, 0]);            // straight street front

  // ---------- low left volume ----------
  caja(0, 5.6, 0, 4.2, 0.12, 12, 'concreto', BL2);
  caja(0, 5.6, 3.45, 4.25, 0, 0.3, 'concreto', BL);
  techo(0.1, 5.5, 0.35, 11.9, 4.22, 'concreto', CUB);
  ventana('frente', 0.25, 2.65, 2.7, 3.35, 0.12, { vidrio: 0x4b3d3c, marco: 0x8a8580, nx: 3 });
  ventana('frente', 2.95, 5.35, 2.7, 3.35, 0.12, { vidrio: 0x4b3d3c, marco: 0x8a8580, nx: 3 });
  for (const a of [0.25, 2.95]) {
    pano('frente', a, a + 2.4, 0.08, 2.55, 0.09, 'metal', 0xb4b6b5);
    for (let i = 1; i < 4; i++) pano('frente', a + i * 0.6 - 0.015, a + i * 0.6 + 0.015, 0.08, 2.55, 0.08, 'liso', 0x85888a);
    pano('frente', a, a + 2.4, 1.72, 1.76, 0.08, 'liso', 0x85888a);
    graf(R, a + 0.15, a + 2.15, 0.85, 1.6, -0.07, 0x2b2c30);
  }
  baranda('frente', 0.1, 5.5, 4.25, 0.15, { alto: 1.0, color: 0x6a6c6c, cada: 0.2 });
  baranda('izq', 0.2, 11.9, 4.2, 0.1, { alto: 1.0, color: 0x6a6c6c, cada: 0.35 });

  // ---------- straight tall front, behind the trees ----------
  caja(5.6, 11.3, 0, 5.8, 0.35, 12, 'concreto', BL);
  caja(5.6, 11.3, 5.8, 6.95, 0.1, 12, 'concreto', BL, CUB);
  caja(5.6, 11.3, 5.8, 7.4, 0, 0.22, 'concreto', BL);
  caja(5.6, 5.8, 5.8, 7.4, 0.22, 12, 'concreto', BL);
  ventana('frente', 6.2, 8.4, 4.0, 5.4, 0.35, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('frente', 8.8, 11.0, 4.0, 5.4, 0.35, { vidrio: VID, marco: MAR, nx: 2 });
  caja(5.6, 11.3, 0, 0.35, 0.28, 0.4, 'concreto', SUC);

  // ---------- oblique body ----------
  bloque(F, 0, 1.68, 0, 5.8, -5.86, -0.3, 'concreto', BL);
  bloque(F, 1.6, 12.0, 0, 5.8, -5.86, -1.9, 'concreto', BL2);
  prisma([[8.7, 5.3], [19.5, 10.65], [19.5, 12.1], [8.7, 12.1]], [0, 0, 0, 0], [6.9, 6.9, 6.9, 6.9], 'concreto', BL2, CUB);

  // recessed entrance
  bloque(F, 1.68, 6.0, 0, 0.25, -1.95, -0.35, 'concreto', 0xa09d95);
  bloque(F, 1.9, 4.1, 0.25, 3.6, -1.95, -1.84, 'liso', 0xc3c5c2);
  for (let i = 1; i < 6; i++) placa(F, 1.9, 4.1, 0.25 + i * 0.56, 0.28 + i * 0.56, -1.83, 'liso', 0x94979a);
  placa(F, 2.98, 3.02, 0.25, 3.6, -1.83, 'liso', 0x94979a);
  graf(F, 2.1, 3.9, 0.75, 1.9, -1.82, 0x33343a);
  ventO(F, 4.4, 5.6, 0.32, 2.6, -1.9, 0x6b6e70, 2);
  ventO(F, 1.95, 5.6, 4.05, 5.45, -1.9, 0x9a9c9c, 3);

  // ---------- C.I.F. box ----------
  bloque(F, 6.0, 11.85, 0, 2.5, -5.86, -0.75, 'concreto', 0xc6c6c1);
  bloque(F, 5.78, 11.9, 2.5, 5.8, -5.86, -0.2, 'concreto', BL);
  bloque(F, 5.7, 12.05, 2.5, 3.95, -5.8, -0.05, 'liso', BL);
  bloque(F, 5.66, 12.09, 3.95, 4.05, -5.8, 0, 'liso', 0xf0f0ec);
  ventO(F, 6.1, 6.42, 4.2, 5.55, -0.2, MAR, 1);
  ventO(F, 6.68, 8.5, 4.2, 5.55, -0.2, MAR, 1);
  ventO(F, 8.76, 9.08, 4.2, 5.55, -0.2, MAR, 1);
  ventO(F, 9.34, 11.7, 4.2, 5.55, -0.2, MAR, 1);
  ventO(K, 0.4, 1.45, 4.2, 5.55, -0.15, MAR, 1);
  // ground floor under the box
  ventO(F, 6.5, 7.9, 0.15, 2.2, -0.75, 0x7b7d7e, 2);
  graf(F, 8.3, 11.5, 0.7, 1.95, -0.73, 0x2f3338);

  // logo
  const petalo = (ang, r, col) => {
    const cx = 6.95, cy = 2.95, c = Math.cos(ang), n = Math.sin(ang), w = 0.085, o = -0.03;
    const q = (d, e) => F(cx + c * d - n * e, cy + n * d + c * e, o);
    cuad(q(0.1, 0), q(r * 0.72, w), q(r, 0), q(r * 0.72, -w), 'liso', col);
  };
  for (let i = 0; i < 7; i++) petalo(Math.PI * (0.14 + 0.12 * i), 0.8, ROJO);
  petalo(Math.PI * 0.03, 0.64, NAVY);
  petalo(Math.PI * 0.97, 0.64, NAVY);
  placa(F, 6.92, 6.98, 2.65, 3.1, -0.025, 'liso', NAVY);
  const L = (s0, s1, y0, y1) => placa(F, s0, s1, y0, y1, -0.03, 'liso', NAVY);
  // C
  L(7.95, 8.13, 2.98, 3.52);
  L(8.07, 8.65, 3.5, 3.67);
  L(8.07, 8.65, 2.83, 3.0);
  L(8.5, 8.68, 3.37, 3.52);
  L(8.5, 8.68, 2.98, 3.13);
  L(8.82, 8.96, 2.83, 2.97);
  // I
  L(9.22, 9.41, 2.83, 3.67);
  L(9.58, 9.72, 2.83, 2.97);
  // F
  L(9.98, 10.17, 2.83, 3.67);
  L(10.17, 10.62, 3.5, 3.67);
  L(10.17, 10.52, 3.17, 3.33);

  // ---------- deep continuous roof band ----------
  bloque(F, 0, 11.95, 5.78, 7.0, -5.75, -0.05, 'concreto', BL2, CUB);
  bloque(F, 0, 12.1, 5.75, 7.4, -0.22, 0, 'concreto', BL);
  bloque(F, 11.88, 12.1, 5.75, 7.4, -5.86, -0.22, 'concreto', BL);
  bloque(F, 5.0, 11.88, 6.8, 7.4, -5.86, -5.66, 'concreto', BL);
  placa(F, 0.05, 12.05, 6.42, 6.45, 0.01, 'liso', 0xa7a69f);
  placa(F, 0, 12.1, 7.34, 7.4, 0.012, 'liso', 0xa09f98);
  placa(K, 0.05, 5.7, 6.42, 6.45, 0.06, 'liso', 0xa7a69f);

  // chimney and duct
  bloque(F, 11.5, 12.3, 0, 8.2, -6.4, -5.6, 'concreto', BL);
  bloque(F, 9.6, 11.5, 7.8, 8.15, -6.2, -5.8, 'concreto', BL);
  bloque(F, 8.8, 9.7, 6.8, 8.15, -6.4, -5.5, 'concreto', BL2);

  // ---------- right rear wing with pitched roof ----------
  const planta = (s1, o0, o1) => [G(0, 0, o1), G(s1, 0, o1), G(s1, 0, o0), G(0, 0, o0)].map(q => [q[0], q[2]]);
  prisma(planta(5.05, -7.2, -0.25), [0, 0, 0, 0], [6.6, 6.6, 5.85, 5.85], 'concreto', BL);
  prisma(planta(5.3, -7.3, 0), [6.55, 6.55, 5.8, 5.8], [6.85, 6.85, 6.1, 6.1], 'concreto', 0xebebe7, 0xa3a29c);
  ventO(G, 1.2, 1.75, 4.0, 5.5, -0.25, MAR, 1);
  ventO(G, 2.0, 2.9, 4.0, 5.5, -0.25, MAR, 1);
  ventO(G, 1.2, 2.9, 1.0, 2.4, -0.25, MAR, 2);
  ventO(H, 4.6, 5.8, 3.9, 5.1, -0.25, MAR, 2);

  // ---------- main rear volume ----------
  caja(4.3, 20.9, 0, 6.0, 11.9, 28.3, 'concreto', BL2);
  techo(4.5, 20.7, 12.1, 28.1, 6.03, 'concreto', CUB);
  caja(4.3, 20.9, 6.0, 6.35, 28.1, 28.3, 'concreto', BL);
  caja(4.3, 4.5, 6.0, 6.35, 12, 28.1, 'concreto', BL);
  caja(20.7, 20.9, 6.0, 6.35, 19.8, 28.1, 'concreto', BL);
  caja(9, 11.2, 6.0, 7.1, 19, 21.4, 'concreto', BL2);
  caja(14.5, 15.7, 6.0, 6.5, 22, 23.2, 'vidrio', 0x6f8087);

  rejilla(20.4, 27.9, 0.6, 5.7, 3, 2, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 20.9, { vidrio: VID, marco: MAR, nx: 2 });
  }, { margenX: 0.5, margenY: 0.55 });
  rejilla(4.6, 20.6, 0.6, 5.7, 5, 2, (a0, a1, y0, y1, i, j) => {
    if (i === 2 && y0 < 2.5) return;
    ventana('fondo', a0, a1, y0, y1, 28.3, { vidrio: VID, marco: MAR, nx: 2 });
  }, { margenX: 0.7, margenY: 0.55 });
  pano('fondo', 12.0, 13.2, 0, 2.3, 28.33, 'metal', 0x6f7375);
  rejilla(13, 28, 3.7, 5.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 4.3, { vidrio: VID, marco: MAR, nx: 2 });
  }, { margenX: 1.0, margenY: 0.3 });

  // ---------- low rear-left strip and tail of the lot ----------
  caja(0, 4.3, 0, 3.2, 12, 28.3, 'concreto', BL2);
  techo(0.1, 4.2, 12.1, 28.2, 3.23, 'concreto', CUB);
  prisma([[0, 28.3], [4.3, 28.3], [1.0, 37.2], [0, 37.2]], [0, 0, 0, 0], [3.0, 3.0, 3.0, 3.0], 'concreto', BL2, CUB);
}
