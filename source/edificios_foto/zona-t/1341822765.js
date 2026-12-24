export const medidas = { ancho: 16.1, fondo: 14.3, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdedcd7, BL2 = 0xcfcdc8, RO = 0x8e1f2b, GR = 0x9a9ca0, OS = 0x2b2e32;
  const VI = 0x39434b, MA = 0xc4c6c8, JU = 0xaeaca7, CR = 0xcfc6b6, NE = 0x17181a;
  const TOP = 9.2;

  // ---------- MAIN VOLUMES ----------
  caja(0.15, 4.75, 0, TOP, 2.6, 8, 'liso', BL);            // Archie's tower
  caja(0.2, 4.75, 0, 7.7, 8, 14.2, 'liso', BL2);           // rear left body
  caja(4.75, 11.5, 0, 7.7, 5.2, 14.2, 'liso', BL);         // main body
  caja(9.6, 11.5, 0, 7.7, 4.7, 5.2, 'liso', BL);           // corner block, street side
  // corner block, side skin with a real recess
  caja(11.5, 11.95, 0, 3.2, 4.7, 8.9, 'liso', BL);
  caja(11.5, 11.95, 4.5, 7.7, 4.7, 8.9, 'liso', BL);
  caja(11.5, 11.95, 3.2, 4.5, 4.7, 5.9, 'liso', BL);
  caja(11.5, 11.95, 3.2, 4.5, 7.3, 8.9, 'liso', BL);
  cuad([11.94, 3.2, 5.9], [11.52, 3.2, 6.3], [11.52, 4.5, 6.3], [11.94, 4.5, 5.9], 'liso', BL2);
  ventana('der', 6.32, 7.25, 3.25, 4.45, 11.5, {vidrio: VI, marco: 0x55585b});
  caja(11.5, 11.95, 5.85, 7.7, 13.4, 14.2, 'liso', BL);    // end pier

  // ---------- TOP FASCIA AND ROOF ----------
  caja(4.75, 12, 7.6, 7.75, 4.6, 14.2, 'liso', BL2);
  caja(4.75, 12, 7.75, TOP, 4.6, 4.85, 'liso', BL);
  caja(11.75, 12, 7.75, TOP, 4.85, 14.2, 'liso', BL);
  for (let i = 1; i < 6; i++) {
    const x = 4.75 + i * 1.208;
    pano('frente', x - 0.012, x + 0.012, 7.62, TOP, 4.585, 'liso', JU);
  }
  for (let i = 1; i < 8; i++) {
    const z = 4.6 + i * 1.2;
    pano('der', z - 0.012, z + 0.012, 7.62, TOP, 12.012, 'liso', JU);
  }
  inclinado(4.75, 11.75, 9.0, 4.85, 8.3, 14.2, 'metal', 0x55595d);
  inclinado(0.2, 4.75, 8.76, 8, 8.3, 14.2, 'metal', 0x55595d);
  caja(0.2, 11.75, 7.7, 8.15, 13.9, 14.15, 'liso', BL2);
  caja(0.2, 12, 8.1, 8.32, 13.9, 14.25, 'metal', OS);
  caja(0.2, 0.45, 7.7, 8.9, 8, 14.2, 'liso', BL2);
  techo(0.35, 4.55, 2.8, 7.8, TOP + 0.015, 'concreto', 0x8b8a86);
  caja(6.5, 7.7, 8.4, 9.15, 10, 11.2, 'metal', 0x8d9194);

  // ---------- TOWER: WHITE FRONT, RED SIDE ----------
  pano('der', 2.6, 5.2, 0, TOP, 4.765, 'liso', RO);
  for (let j = 1; j < 8; j++) {
    const y = j * 1.15;
    pano('frente', 0.15, 4.75, y - 0.012, y + 0.012, 2.585, 'liso', JU);
    pano('der', 2.6, 5.2, y - 0.012, y + 0.012, 4.777, 'liso', 0x6d1620);
  }
  [1.7, 3.2].forEach(x => pano('frente', x - 0.012, x + 0.012, 0, TOP, 2.585, 'liso', JU));
  pano('der', 3.89, 3.914, 0, TOP, 4.777, 'liso', 0x6d1620);
  aviso('frente', 0.6, 3.7, 4.1, 5.1, 2.56, "Archie's", {fondo: BL, tinta: 0xb01c30});
  ventana('der', 4.05, 4.65, 3.3, 4.35, 4.77, {vidrio: VI, marco: MA});

  // ---------- STREET FACADE: UPPER GLAZING ----------
  const px = [[4.9, 5.6], [5.6, 6.55], [6.55, 7.5], [7.65, 8.55], [8.55, 9.5]];
  px.forEach(a => ventana('frente', a[0], a[1], 5.75, 7.4, 5.2, {vidrio: VI, marco: MA, grosor: 0.05}));
  caja(7.5, 7.65, 5.7, 7.6, 5.08, 5.2, 'liso', BL);
  caja(4.78, 9.6, 7.42, 7.5, 5.02, 5.2, 'metal', 0x55585b);
  ventana('frente', 9.78, 11.88, 5.1, 7.58, 4.7, {vidrio: 0x2f393f, marco: MA, grosor: 0.05});

  // tubular louvres
  pano('frente', 4.78, 9.6, 4.35, 5.7, 5.18, 'liso', 0x55585c);
  pano('frente', 6.95, 8.5, 3.2, 4.35, 5.18, 'liso', 0x55585c);
  for (let i = 0; i < 8; i++) {
    const y = 4.38 + i * 0.17;
    caja(4.78, 9.6, y, y + 0.115, 4.95, 5.2, 'metal', GR);
  }
  for (let i = 0; i < 6; i++) {
    const y = 3.36 + i * 0.17;
    caja(6.95, 8.5, y, y + 0.115, 4.95, 5.2, 'metal', GR);
  }
  ventana('frente', 4.95, 6.9, 3.25, 4.3, 5.2, {vidrio: VI, marco: MA, nx: 2});
  ventana('frente', 8.55, 9.55, 3.25, 4.3, 5.2, {vidrio: VI, marco: MA});

  // ---------- SIDE FACADE (RIGHT) ----------
  // colourful mural over the corner glass
  const m0 = 4.78, m1 = 8.65, n0 = 5.1, n1 = 7.58;
  pano('der', m0, m1, n0, n1, 11.962, 'vidrio', 0x20242c);
  const NX = 24, NY = 15, dz = (m1 - m0) / NX, dy = (n1 - n0) / NY;
  const rings = [0xc9a227, 0x1c1d26, 0x3f9a4a, 0x23252e, 0xb52d2a, 0x2f62b8, 0xb52d2a];
  for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) {
    const d1 = Math.hypot(i - 14, (j - 6) * 0.9), d2 = Math.hypot(i - 21, j - 12), d3 = Math.hypot(i - 22, j - 3);
    let c;
    if (d2 < 4) c = rings[(Math.floor(d2) + 2) % 7];
    else if (d3 < 4) c = rings[(Math.floor(d3) + 4) % 7];
    else if (d1 < 7) c = rings[Math.floor(d1)];
    else if (i < 7) c = (i % 4 === 3) ? 0x2f62b8 : ((j % 5 === 2) ? 0xd0a030 : ((i + j) % 6 === 0 ? 0x24252d : 0xb8322c));
    else c = [0x2f62b8, 0x24252d, 0x3f9a4a, 0xb8322c][(i + 2 * j) % 4];
    const a = m0 + i * dz, b = n0 + j * dy;
    pano('der', a, a + dz, b, b + dy * 0.86, 11.975, 'liso', c);
  }
  aviso('der', 5.0, 5.6, 4.76, 4.98, 11.97, 'SALIDA', {fondo: 0x1f6b45, tinta: 0xffffff});
  aviso('der', 4.95, 5.75, 4.5, 4.7, 11.97, '<----', {fondo: 0x24443a, tinta: 0xffffff});

  for (let i = 0; i < 3; i++)
    ventana('der', 9.0 + i * 1.46, 10.46 + i * 1.46, 5.95, 7.5, 11.5, {vidrio: VI, marco: MA, grosor: 0.05});
  pano('der', 8.9, 14.18, 3.7, 5.85, 11.52, 'liso', 0x55585c);
  pano('der', 8.9, 10.4, 3.2, 3.7, 11.52, 'liso', RO);
  pano('der', 10.4, 14.18, 3.2, 3.7, 11.52, 'liso', 0x55585c);
  for (let i = 0; i < 15; i++) {
    const y = 3.27 + i * 0.172;
    caja(11.5, 11.86, y, y + 0.115, i < 3 ? 10.4 : 8.9, 14.18, 'metal', GR);
  }

  // ---------- GROUND FLOOR BEHIND THE TERRACE ----------
  pano('frente', 4.78, 9.6, 0, 3.05, 5.185, 'liso', CR);
  pano('frente', 9.6, 11.95, 0, 3.05, 4.685, 'liso', CR);
  pano('der', 4.7, 8.9, 0, 3.05, 11.962, 'liso', CR);
  ventana('frente', 5.4, 7.1, 0.1, 2.4, 5.18, {vidrio: 0x2a3034, marco: OS, nx: 2});
  ventana('frente', 8.2, 9.5, 0.8, 2.4, 5.18, {vidrio: 0x2a3034, marco: OS, nx: 2});
  ventana('frente', 9.8, 11.0, 0.8, 2.4, 4.68, {vidrio: 0x2a3034, marco: OS, nx: 2});
  // red leaf decorations
  [7.45, 7.8, 11.35, 11.7].forEach((x, k) => {
    const z = k < 2 ? 5.17 : 4.67;
    for (let s = -1; s <= 1; s++)
      cuad([x - 0.03, 1.1, z], [x + 0.03, 1.1, z], [x + s * 0.17 + 0.03, 2.1 - Math.abs(s) * 0.2, z], [x + s * 0.17 - 0.03, 2.0 - Math.abs(s) * 0.2, z], 'liso', RO);
  });
  // heaters
  caja(5.6, 6.7, 2.6, 2.78, 4.95, 5.2, 'metal', NE);
  caja(7.9, 9.0, 2.6, 2.78, 4.95, 5.2, 'metal', NE);
  caja(10.0, 11.1, 2.6, 2.78, 4.45, 4.7, 'metal', NE);
  aviso('frente', 8.7, 9.0, 2.44, 2.57, 5.1, 'SALIDA', {fondo: 0x1f6b45, tinta: 0xffffff});
  // screen, side entrance
  caja(11.95, 12.05, 1.7, 2.55, 5.1, 6.6, 'liso', NE);
  ventana('der', 7.1, 8.6, 0.1, 2.4, 11.965, {vidrio: 0x2a3034, marco: OS, nx: 2});
  pano('der', 8.9, 9.5, 0, 3.05, 11.515, 'liso', RO);
  ventana('der', 9.55, 10.05, 0.9, 2.3, 11.5, {vidrio: VI, marco: OS});

  // ---------- TERRACE ----------
  caja(4.8, 13.6, 0, 0.1, 0.7, 5.2, 'liso', 0x6f5a50);
  caja(11.95, 15.2, 0, 0.1, 2.4, 10.1, 'liso', 0x6f5a50);

  // canopy: grey top, timber underside, thin metal edge
  const T = 3.22, B = 3.06;
  const A = [4.8, 0.12], P = [15.6, 0.62], Q = [15.77, 4.7], C = [15.95, 10.2], D = [11.9, 10.2], E = [11.9, 4.7], F = [4.8, 4.7];
  const h = (p, y) => [p[0], y, p[1]];
  [[T, 0xa7a5a0], [B, 0x9a6b3f]].forEach(k => {
    cuad(h(A, k[0]), h(P, k[0]), h(Q, k[0]), h(F, k[0]), 'liso', k[1]);
    cuad(h(E, k[0]), h(Q, k[0]), h(C, k[0]), h(D, k[0]), 'liso', k[1]);
  });
  caja(4.8, 9.6, B, T, 4.7, 5.2, 'liso', 0xa7a5a0);
  [[A, P], [P, Q], [Q, C], [C, D], [F, A]].forEach(e =>
    cuad(h(e[0], B), h(e[1], B), h(e[1], T), h(e[0], T), 'metal', 0x8b8983));
  for (let i = 0; i < 9; i++) {
    const x = 5.2 + i * 1.25;
    caja(x, x + 0.07, 2.95, B + 0.01, 0.75, 4.7, 'liso', 0x7d5632);
  }
  for (let i = 0; i < 4; i++) {
    const z = 5.6 + i * 1.3;
    caja(11.95, 15.6, 2.95, B + 0.01, z, z + 0.07, 'liso', 0x7d5632);
  }
  [[4.9, 0.8], [7.65, 0.8], [10.6, 0.8], [13.5, 0.8], [15.1, 2.6], [15.1, 4.9], [15.3, 6.4], [15.3, 10.0]].forEach(p =>
    caja(p[0], p[0] + 0.08, 0, B + 0.01, p[1], p[1] + 0.08, 'metal', NE));

  // planters: metal panels, hedge and glass screen
  const PL = 0xa9adad, V1 = 0x3f5a2a, V2 = 0x56733a;
  const jardX = (x0, x1, n) => {
    const w = (x1 - x0) / n;
    caja(x0, x1, 0, 0.12, 0.56, 1.0, 'liso', 0x6d6f70);
    for (let i = 0; i < n; i++) caja(x0 + i * w + 0.012, x0 + (i + 1) * w - 0.012, 0.1, 1.0, 0.5, 1.05, 'metal', PL);
    const m = Math.round((x1 - x0) / 0.4), v = (x1 - x0) / m;
    for (let i = 0; i < m; i++)
      caja(x0 + i * v, x0 + (i + 1) * v, 0.98, 1.32 + ((i * 7) % 5) * 0.06, 0.6 + (i % 2) * 0.05, 1.0, 'liso', i % 3 ? V1 : V2);
    baranda('frente', x0, x1, 1.0, 0.54, {alto: 0.85, color: 0x9aa0a0, vidrio: 0xb9c6c4});
  };
  const jardZ = (z0, z1, x, n) => {
    const w = (z1 - z0) / n;
    caja(x - 0.5, x - 0.05, 0, 0.12, z0, z1, 'liso', 0x6d6f70);
    for (let i = 0; i < n; i++) caja(x - 0.55, x, 0.1, 1.0, z0 + i * w + 0.012, z0 + (i + 1) * w - 0.012, 'metal', PL);
    const m = Math.round((z1 - z0) / 0.4), v = (z1 - z0) / m;
    for (let i = 0; i < m; i++)
      caja(x - 0.5, x - 0.1 - (i % 2) * 0.05, 0.98, 1.34 + ((i * 7) % 5) * 0.06, z0 + i * v, z0 + (i + 1) * v, 'liso', i % 3 ? V1 : V2);
    baranda('der', z0, z1, 1.0, x - 0.04, {alto: 0.85, color: 0x9aa0a0, vidrio: 0xb9c6c4});
  };
  jardX(4.85, 6.6, 2);
  jardX(7.6, 13.7, 5);
  jardZ(2.3, 5.0, 15.3, 2);
  jardZ(6.3, 10.1, 15.75, 3);
  // chamfered corner planter
  const prisma = (a, b, c, d, y0, y1, mat, col) => {
    [[a, b], [b, c], [c, d], [d, a]].forEach(e => cuad(h(e[0], y0), h(e[1], y0), h(e[1], y1), h(e[0], y1), mat, col));
    cuad(h(a, y1), h(b, y1), h(c, y1), h(d, y1), mat, col);
  };
  prisma([13.7, 0.5], [15.3, 2.3], [14.75, 2.3], [13.7, 1.05], 0, 1.0, 'metal', PL);
  prisma([13.75, 0.68], [15.12, 2.25], [14.85, 2.25], [13.75, 0.98], 0.98, 1.45, 'liso', V1);

  // dark screen closing the terrace towards the neighbour
  caja(11.5, 15.6, 0, B + 0.01, 10.1, 10.16, 'vidrio', 0x24282b);
  for (let i = 0; i < 4; i++) {
    const x = 12 + i * 1.17;
    caja(x, x + 0.06, 0, B + 0.01, 10.06, 10.18, 'metal', NE);
  }

  // ---------- REAR (inferred) ----------
  rejilla(0.6, 11.3, 4.4, 7.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.6, y1 - 0.5, 14.2, {vidrio: VI, marco: MA, nx: 2, saliente: 0.04});
  }, {margenX: 0.6, margenY: 0.1});
  ventana('fondo', 1.2, 2.6, 1.0, 2.4, 14.2, {vidrio: VI, marco: MA, nx: 2, saliente: 0.04});
  pano('fondo', 8.6, 9.7, 0, 2.3, 14.215, 'metal', 0x55585b);
}
