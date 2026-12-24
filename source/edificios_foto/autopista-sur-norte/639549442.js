export const medidas = { ancho: 14.3, fondo: 15.7, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e6e3, BL2 = 0xf0f0ed, SOM = 0xc9cac8, NEG = 0x25262b, NEG2 = 0x2f3035;
  const TEJ = 0x5a5b5e, VID = 0x55636a, VOSC = 0x343c42, GRIS = 0x9b9a96, RIEL = 0x8d8798;
  const X0 = 0.25, X1 = 12.95, F = 0.6, B = 15.45;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, 1.55, F, B, 'liso', BL);
  caja(X0, X1, 1.55, 4.15, F, B, 'ladrillo', BL);
  // stepped cornice / eaves
  caja(X0 - 0.12, X1 + 0.12, 4.1, 4.25, F - 0.18, B + 0.1, 'liso', SOM);
  caja(0, 13.2, 4.25, 4.5, 0.25, 15.68, 'liso', BL2);

  // ---------- Black mansard ----------
  const yb = 4.5, yt = 7.1;
  const bx0 = 0.15, bx1 = 13.05, bz0 = 0.45, bz1 = 15.55;
  const tx0 = 0.85, tx1 = 12.35, tz0 = 1.15, tz1 = 14.85;
  caja(tx0 + 0.1, tx1 - 0.1, yb, yt - 0.05, tz0 + 0.1, tz1 - 0.1, 'liso', NEG);
  cuad([bx0, yb, bz0], [bx1, yb, bz0], [tx1, yt, tz0], [tx0, yt, tz0], 'concreto', NEG);
  cuad([bx1, yb, bz1], [bx0, yb, bz1], [tx0, yt, tz1], [tx1, yt, tz1], 'concreto', NEG);
  cuad([bx0, yb, bz1], [bx0, yb, bz0], [tx0, yt, tz0], [tx0, yt, tz1], 'concreto', NEG);
  cuad([bx1, yb, bz0], [bx1, yb, bz1], [tx1, yt, tz1], [tx1, yt, tz0], 'concreto', NEG2);
  // rim between mansard and upper roof
  caja(tx0 - 0.05, tx1 + 0.05, yt - 0.08, yt + 0.02, tz0 - 0.05, tz1 + 0.05, 'liso', 0x3a3b40);
  // low hipped roof
  const rx = 6.6, ra = 5.6, rb = 10.4, ry = 7.92, y2 = yt + 0.02;
  cuad([tx0, y2, tz0], [tx1, y2, tz0], [rx, ry, ra], [rx, ry, ra], 'concreto', TEJ);
  cuad([tx1, y2, tz1], [tx0, y2, tz1], [rx, ry, rb], [rx, ry, rb], 'concreto', TEJ);
  cuad([tx0, y2, tz1], [tx0, y2, tz0], [rx, ry, ra], [rx, ry, rb], 'concreto', TEJ);
  cuad([tx1, y2, tz0], [tx1, y2, tz1], [rx, ry, rb], [rx, ry, ra], 'concreto', TEJ);
  caja(rx - 0.09, rx + 0.09, ry - 0.08, ry + 0.02, ra, rb, 'liso', 0x4a4b4e);

  // ---------- Dormers ----------
  const N = 10;
  const arco = (t) => 0.2 * (1 - t * t);
  function mansarda(cara, c) {
    const h = 1.02, d0 = 5.12, d1 = 6.72;
    const frente = cara === 'frente';
    const p = frente ? 0.55 : cara === 'fondo' ? 15.45 : cara === 'der' ? 12.95 : 0.25;
    const s = (frente || cara === 'izq') ? 1 : -1;
    const enX = frente || cara === 'fondo';
    const bloque = (a0, a1, y0, y1, q0, q1, col) => {
      const u = Math.min(p + s * q0, p + s * q1), v = Math.max(p + s * q0, p + s * q1);
      if (enX) caja(a0, a1, y0, y1, u, v, 'liso', col);
      else caja(u, v, y0, y1, a0, a1, 'liso', col);
    };
    bloque(c - h, c + h, d0, d1, 0, 0.95, BL2);
    bloque(c - h - 0.07, c + h + 0.07, d0 - 0.1, d0 + 0.02, -0.1, 0.4, BL2);
    // shallow curved lid
    const w = h + 0.12;
    for (let i = 0; i < N; i++) {
      const t0 = -1 + 2 * i / N, t1 = -1 + 2 * (i + 1) / N;
      bloque(c + t0 * w, c + t1 * w, d1 - 0.03, d1 + 0.07 + arco((t0 + t1) / 2), -0.12, 1.0, BL2);
    }
    // wide central pane with narrow side lights
    ventana(cara, c - 0.88, c - 0.6, d0 + 0.12, d1 - 0.1, p, {vidrio: VOSC, marco: BL2, grosor: 0.04});
    ventana(cara, c - 0.58, c + 0.58, d0 + 0.12, d1 - 0.1, p, {vidrio: VID, marco: BL2, grosor: 0.05});
    ventana(cara, c + 0.6, c + 0.88, d0 + 0.12, d1 - 0.1, p, {vidrio: VOSC, marco: BL2, grosor: 0.04});
  }
  const cx = [1.55, 4.65, 7.75, 10.85];
  for (const c of cx) mansarda('frente', c);
  mansarda('der', 10.9);
  mansarda('izq', 5);
  mansarda('izq', 10.9);
  mansarda('fondo', 3.2);
  mansarda('fondo', 6.6);
  mansarda('fondo', 10);

  // paper signs in the two left dormers
  caja(1.3, 1.8, 5.85, 6.2, 0.49, 0.56, 'liso', 0xd8c832);
  aviso('frente', 1.3, 1.8, 5.85, 6.2, 0.48, 'ARRIENDO', {fondo: 0xd8c832, tinta: 0x222222});
  caja(4.3, 5.0, 5.3, 6.45, 0.49, 0.56, 'liso', 0xe9e4e0);
  aviso('frente', 4.3, 5.0, 6.15, 6.45, 0.48, 'VENDO', {fondo: 0xc23a35, tinta: 0xffffff});
  aviso('frente', 4.3, 5.0, 5.87, 6.13, 0.48, '313', {fondo: 0xe9e4e0, tinta: 0xc02a2a});
  aviso('frente', 4.3, 5.0, 5.59, 5.85, 0.48, '885', {fondo: 0xe9e4e0, tinta: 0xc02a2a});
  aviso('frente', 4.3, 5.0, 5.31, 5.57, 0.48, '1993', {fondo: 0xe9e4e0, tinta: 0xc02a2a});

  // ---------- Main floor: white lattice windows ----------
  const cel = (cara, a0, a1, y0, y1, p, nx, ny) =>
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VOSC, marco: BL2, grosor: 0.05, saliente: 0.05, nx, ny});
  cel('frente', 0.6, 1.4, 2.2, 4.0, F, 4, 8);
  cel('frente', 1.4, 3.0, 3.3, 4.0, F, 8, 3);
  cel('frente', 4.0, 5.9, 3.3, 4.0, F, 9, 3);
  cel('frente', 6.4, 8.35, 3.3, 4.0, F, 9, 3);
  cel('frente', 9.8, 11.6, 3.3, 4.0, F, 8, 3);
  cel('frente', 11.6, 12.65, 2.3, 4.0, F, 5, 7);

  // ---------- Banners ----------
  caja(1.4, 5.3, 1.8, 3.5, F - 0.09, F, 'liso', 0xd9a62c);
  aviso('frente', 1.4, 5.3, 2.67, 3.5, F - 0.1, 'VENDO', {fondo: 0xc4302b, tinta: 0xf5f2ee});
  aviso('frente', 1.4, 5.3, 1.8, 2.67, F - 0.1, '313 885 1993', {fondo: 0xdca92e, tinta: 0x1c1a18});
  caja(6.95, 11.55, 1.8, 3.55, F - 0.09, F, 'liso', 0xe8d92a);
  aviso('frente', 6.95, 11.55, 2.7, 3.55, F - 0.1, 'SE ARRIENDA', {fondo: 0xe8d92a, tinta: 0xc8501f});
  aviso('frente', 6.95, 11.55, 1.8, 2.7, F - 0.1, '300 236 1310', {fondo: 0xe8d92a, tinta: 0x1c1a18});

  // ---------- Semi-basement ----------
  caja(X0, X1, 1.53, 1.62, F - 0.05, F, 'liso', BL2);
  // glass-block strips on both sides of the service door
  ventana('frente', 6.4, 8.78, 1.08, 1.5, F, {vidrio: 0x4d5a62, marco: SOM, grosor: 0.04, nx: 12, ny: 2});
  ventana('frente', 10.12, 12.45, 1.08, 1.5, F, {vidrio: 0x4d5a62, marco: SOM, grosor: 0.04, nx: 12, ny: 2});
  // service door with louvre above
  caja(8.84, 10.06, 0, 1.52, F - 0.05, F, 'liso', SOM);
  caja(8.92, 9.98, 0, 1.06, F - 0.08, F, 'liso', BL2);
  pano('frente', 8.92, 9.98, 1.12, 1.48, F - 0.055, 'liso', 0x55585a);
  for (let i = 0; i < 4; i++) caja(8.92, 9.98, 1.14 + i * 0.09, 1.185 + i * 0.09, F - 0.09, F - 0.04, 'liso', BL2);
  caja(9.8, 9.87, 0.55, 0.62, F - 0.12, F - 0.07, 'metal', 0x777777);
  // left louvre strip
  pano('frente', 2.9, 5.9, 1.05, 1.48, F - 0.01, 'liso', 0x5b5e60);
  for (let i = 0; i < 5; i++) caja(2.9, 5.9, 1.06 + i * 0.09, 1.105 + i * 0.09, F - 0.05, F, 'liso', BL2);
  for (let i = 0; i < 4; i++) caja(2.87 + i * 1.0, 2.93 + i * 1.0, 1.03, 1.5, F - 0.06, F, 'liso', BL2);
  // left garage door with slats
  caja(0.55, 2.7, 0, 1.5, F - 0.04, F, 'liso', SOM);
  for (let i = 0; i < 9; i++) caja(0.62, 2.63, 0.05 + i * 0.16, 0.17 + i * 0.16, F - 0.07, F - 0.03, 'liso', BL2);

  // low sloping walls flanking the basement access
  function murete(x0, x1, h0, h1) {
    const za = -1.1, zb = F;
    cuad([x0, 0, za], [x0, 0, zb], [x0, h1, zb], [x0, h0, za], 'liso', BL);
    cuad([x1, 0, za], [x1, 0, zb], [x1, h1, zb], [x1, h0, za], 'liso', BL);
    cuad([x0, 0, za], [x1, 0, za], [x1, h0, za], [x0, h0, za], 'liso', BL);
    inclinado(x0 - 0.03, x1 + 0.03, h0 + 0.01, za, h1 + 0.01, zb, 'liso', BL2);
  }
  murete(6.05, 6.3, 0.55, 1.05);
  murete(12.6, 12.9, 0.5, 0.95);

  // ---------- Right side: access ramp ----------
  const rz0 = 0.6, rz1 = 7.0, rh = 1.35, rX = 14.0;
  inclinado(X1, rX, 0.02, rz0, rh, rz1, 'concreto', 0x9a8578);
  caja(X1, rX, 0, rh, rz1, B, 'concreto', 0x9a8578);
  // white outer parapet following the slope
  const pz0 = 1.6, ph = 0.45;
  const yr = (z) => z >= rz1 ? rh : rh * (z - rz0) / (rz1 - rz0);
  for (const x of [rX, rX + 0.18])
    cuad([x, 0, pz0], [x, 0, rz1], [x, rh + ph, rz1], [x, yr(pz0) + ph, pz0], 'liso', BL);
  cuad([rX, 0, pz0], [rX + 0.18, 0, pz0], [rX + 0.18, yr(pz0) + ph, pz0], [rX, yr(pz0) + ph, pz0], 'liso', BL);
  inclinado(rX, rX + 0.18, yr(pz0) + ph, pz0, rh + ph, rz1, 'liso', BL2);
  caja(rX, rX + 0.18, 0, rh + ph, rz1, B, 'liso', BL);
  // railing
  const xm = rX + 0.09;
  for (let i = 0; i <= 5; i++) {
    const z = pz0 + 0.05 + i * (rz1 - pz0 - 0.1) / 5;
    caja(xm - 0.025, xm + 0.025, yr(z) + ph - 0.05, yr(z) + ph + 0.62, z - 0.025, z + 0.025, 'metal', RIEL);
  }
  for (let k = 0; k < 4; k++) {
    const o = ph + 0.14 + k * 0.15;
    const a = yr(pz0) + o, b = rh + o;
    cuad([xm, a, pz0], [xm, b, rz1], [xm, b + 0.045, rz1], [xm, a + 0.045, pz0], 'metal', RIEL);
    inclinado(xm - 0.025, xm + 0.025, a + 0.045, pz0, b + 0.045, rz1, 'metal', RIEL);
  }
  baranda('der', rz1, B, rh + ph, xm, {alto: 0.62, color: RIEL, cada: 0.5});

  // side openings: small vents, double door, lattice windows
  for (const z of [1.3, 3.1, 4.4]) cel('der', z, z + 0.4, 3.6, 3.95, X1, 2, 2);
  caja(X1, X1 + 0.05, rh, 3.75, 7.1, 9.3, 'liso', SOM);
  caja(X1, X1 + 0.08, rh, 3.65, 7.2, 8.17, 'liso', BL2);
  caja(X1, X1 + 0.08, rh, 3.65, 8.23, 9.2, 'liso', BL2);
  caja(X1 + 0.07, X1 + 0.13, 2.35, 2.5, 8.05, 8.11, 'metal', 0x666666);
  cel('der', 10.0, 12.0, 2.2, 3.9, X1, 8, 7);
  cel('der', 12.8, 14.6, 2.2, 3.9, X1, 7, 7);

  // ---------- Left side (inferred) ----------
  cel('izq', 1.5, 2.6, 2.3, 4.0, X0, 5, 7);
  cel('izq', 4.6, 6.4, 3.3, 4.0, X0, 8, 3);
  cel('izq', 8.2, 10.0, 3.3, 4.0, X0, 8, 3);
  cel('izq', 12.0, 13.8, 3.3, 4.0, X0, 8, 3);

  // ---------- Back (inferred) ----------
  for (const c of [2.4, 5.2, 10.8]) cel('fondo', c - 0.9, c + 0.9, 2.5, 3.9, B, 6, 5);
  caja(7.4, 8.6, 0, 2.2, B, B + 0.06, 'liso', GRIS);
  caja(7.48, 8.52, 0, 2.12, B, B + 0.09, 'liso', BL2);
  ventana('fondo', 2.0, 5.6, 0.95, 1.4, B, {vidrio: VOSC, marco: BL2, grosor: 0.04, nx: 10, ny: 2});
}
