export const medidas = { ancho: 19.6, fondo: 66.9, alto: 46.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xd9dadb, BL2 = 0xcfd1d3, GR = 0xb4b7ba, JU = 0xa3a7ab, TE = 0x8d9092;
  const MA = 0x8c9294, VI = 0x71827f, VO = 0x3b4648, VP = 0x5f7274;
  const tonos = [0x778985, 0x84958f, 0x6b7c7b, 0x7b8d8a, 0x93a19b, 0x707f7a, 0x6f6a5d];

  // ---------- FRONT PAVILION: glazed portal ----------
  caja(6.2, 13.8, 0, 9.05, 4.4, 13.2, 'liso', BL);
  caja(6.2, 7.35, 0, 8.0, 3.8, 4.4, 'liso', BL);
  caja(12.65, 13.8, 0, 8.0, 3.8, 4.4, 'liso', BL);
  caja(6.2, 13.8, 8.0, 9.2, 3.8, 4.4, 'liso', BL);
  techo(6.4, 13.6, 4.4, 13.1, 9.08, 'concreto', TE);
  ventana('frente', 7.35, 12.65, 3.15, 8.0, 4.4, {vidrio: VP, marco: MA, nx: 4, ny: 2});
  ventana('frente', 7.35, 8.67, 0.05, 2.95, 4.4, {vidrio: VO, marco: MA});
  ventana('frente', 8.67, 10.0, 0.05, 2.95, 4.4, {vidrio: VO, marco: MA});
  ventana('frente', 10.0, 11.33, 0.05, 2.95, 4.4, {vidrio: VO, marco: MA});
  ventana('frente', 11.33, 12.65, 0.05, 2.95, 4.4, {vidrio: VO, marco: MA});
  caja(7.35, 12.65, 2.95, 3.15, 4.25, 4.45, 'metal', 0xaeb3b5);
  caja(9.82, 9.87, 0.9, 1.7, 4.27, 4.4, 'metal', 0xd5d8da);
  caja(10.13, 10.18, 0.9, 1.7, 4.27, 4.4, 'metal', 0xd5d8da);

  // portal cladding joints and plaques
  for (const y of [1.6, 3.2, 4.8, 6.4, 8.0]) {
    pano('frente', 6.2, 7.35, y - 0.015, y + 0.015, 3.78, 'liso', JU);
    pano('frente', 12.65, 13.8, y - 0.015, y + 0.015, 3.78, 'liso', JU);
    pano('der', 3.8, 4.9, y - 0.015, y + 0.015, 13.82, 'liso', JU);
  }
  for (const x of [7.35, 8.67, 10, 11.33, 12.65])
    pano('frente', x - 0.015, x + 0.015, 8.0, 9.2, 3.78, 'liso', JU);
  pano('frente', 13.0, 13.45, 2.8, 3.08, 3.77, 'liso', 0xc39b80);
  pano('frente', 6.55, 7.0, 2.8, 3.08, 3.77, 'liso', 0xc39b80);

  // portal side glazing
  ventana('der', 4.9, 10.6, 0.15, 8.0, 13.8, {vidrio: VP, marco: MA, nx: 3, ny: 3});
  ventana('izq', 4.9, 10.8, 5.6, 8.0, 6.2, {vidrio: VP, marco: MA, nx: 4, ny: 1});

  // ---------- LOW LEFT WING ----------
  caja(0.1, 6.2, 0, 5.3, 4.1, 13.2, 'liso', BL);
  techo(0.3, 6.15, 4.3, 13.1, 5.33, 'concreto', TE);
  ventana('frente', 1.75, 5.95, 0.1, 3.15, 4.1, {vidrio: VO, marco: MA, nx: 4, ny: 1});
  pano('frente', 0.1, 6.2, 3.36, 3.39, 4.08, 'liso', JU);
  for (const x of [1.7, 3.2, 4.7])
    pano('frente', x - 0.015, x + 0.015, 3.39, 5.3, 4.08, 'liso', JU);
  pano('frente', 0.1, 1.7, 1.68, 1.71, 4.08, 'liso', JU);

  // ---------- PODIUM AND REAR LOW BUILDING ----------
  caja(13.5, 16.1, 0, 7.8, 11, 15.1, 'liso', BL);
  pano('frente', 13.8, 16.1, 3.9, 3.93, 10.98, 'liso', JU);
  ventana('der', 11.8, 14.4, 3.8, 5.8, 16.1, {vidrio: VO, marco: MA, nx: 2});
  caja(0.1, 16.15, 0, 6.2, 13.1, 62, 'liso', BL2);
  techo(0.3, 6.1, 13.3, 61.8, 6.23, 'concreto', TE);
  techo(6.1, 16.0, 50.1, 61.8, 6.23, 'concreto', TE);
  for (let i = 0; i < 9; i++) {
    const z = 26.5 + i * 3.8;
    ventana('der', z, z + 2.8, 3.7, 5.5, 16.15, {vidrio: VO, marco: MA, nx: 3});
    ventana('der', z, z + 2.8, 0.9, 2.6, 16.15, {vidrio: VO, marco: MA, nx: 3});
  }
  rejilla(0.8, 15.6, 0.6, 5.9, 5, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 62, {vidrio: VO, marco: MA, nx: 3});
  }, {margenX: 0.35, margenY: 0.45});

  // ---------- RIGHT PASSAGE: bridge, planter, sign wall ----------
  caja(16.1, 19.35, 3.1, 5.1, 20, 24, 'liso', GR);
  pano('frente', 16.15, 19.3, 0, 3.1, 23.6, 'liso', 0x25292b);
  pano('frente', 17.7, 17.73, 3.1, 5.1, 19.98, 'liso', JU);
  caja(19.3, 19.55, 0, 4.4, 3.8, 26, 'liso', 0xe2e3e4);
  caja(18.1, 19.3, 0, 0.8, 9.5, 19.5, 'ladrillo', 0xa89f8c);
  techo(18.25, 19.25, 9.7, 19.3, 0.83, 'liso', 0x4f6b38);
  aviso('izq', 5.2, 9.2, 1.9, 2.8, 19.27, 'Credifamilia', {fondo: 0xe2e3e4, tinta: 0x4a5052});
  // green hexagonal logo
  const lx = 19.26, lz = 7.2, ly = 3.4;
  cuad([lx, ly - 0.5, lz], [lx, ly - 0.25, lz - 0.45], [lx, ly + 0.25, lz - 0.45], [lx, ly + 0.5, lz], 'liso', 0x3fa648);
  cuad([lx, ly - 0.5, lz], [lx, ly - 0.25, lz + 0.45], [lx, ly + 0.25, lz + 0.45], [lx, ly + 0.5, lz], 'liso', 0x237a38);

  // ---------- TOWER ----------
  const X0 = 6.2, X1 = 16.2, Y0 = 6.2, H = 3.5, S = 1.9, ZC = 15, ZP = 13.5, XM = 11.2;

  // ribbon-window block: glass core with projecting white spandrels
  function bloque(z0, z1, n, atras) {
    const top = Y0 + n * H, zg = atras ? z1 - 0.15 : z1;
    caja(X0 + 0.15, X1 - 0.15, 6, top + 0.5, z0 + 0.12, zg, 'vidrio', VI);
    const m = Math.round((z1 - z0) / 1.25), d = (z1 - z0 - 0.3) / m;
    for (let i = 0; i <= n; i++) {
      const y = Y0 + i * H, y2 = i < n ? y + S : top + 1.1;
      caja(X0, X1, y, y2, z0, z1, 'liso', BL);
      for (let k = 3; k < m; k += 3) {
        const z = z0 + 0.15 + k * d;
        pano('izq', z - 0.015, z + 0.015, y, y2, X0 - 0.02, 'liso', JU);
        pano('der', z - 0.015, z + 0.015, y, y2, X1 + 0.02, 'liso', JU);
      }
      if (i === n) continue;
      const w0 = y + S, w1 = y + H;
      for (let k = 0; k <= m; k++) {
        const z = z0 + 0.15 + k * d;
        pano('izq', z - 0.03, z + 0.03, w0, w1, X0 + 0.1, 'metal', MA);
        pano('der', z - 0.03, z + 0.03, w0, w1, X1 - 0.1, 'metal', MA);
        if (k < m && (i * 5 + k * 3) % 4 === 0) {
          pano('izq', z + 0.03, z + d - 0.03, w0, w1, X0 + 0.12, 'vidrio', tonos[(i + k) % 7]);
          pano('der', z + 0.03, z + d - 0.03, w0, w1, X1 - 0.12, 'vidrio', tonos[(i + k + 3) % 7]);
        }
      }
      if (atras) for (let k = 0; k <= 8; k++) {
        const x = X0 + 0.2 + k * (X1 - X0 - 0.4) / 8;
        pano('fondo', x - 0.03, x + 0.03, w0, w1, z1 - 0.1, 'metal', MA);
      }
    }
    techo(X0 + 0.2, X1 - 0.2, z0 + 0.2, z1 - 0.2, top + 1.13, 'concreto', TE);
    return top + 1.1;
  }
  const altoT = bloque(ZC, 30, 10, false);

  // shallow V-shaped prow on the street end: two oblique facets
  const caras = [
    {a: [X0, ZC], b: [XM, ZP], c: [X0 + 0.15, ZC + 0.11], d: [XM, ZP + 0.16]},
    {a: [XM, ZP], b: [X1, ZC], c: [XM, ZP + 0.16], d: [X1 - 0.15, ZC + 0.11]}
  ];
  const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  function faceta(p, q, y0, y1, dz, mat, col) {
    cuad([p[0], y0, p[1] - dz], [q[0], y0, q[1] - dz], [q[0], y1, q[1] - dz], [p[0], y1, p[1] - dz], mat, col);
  }
  caras.forEach((f, s) => {
    for (let i = 0; i <= 10; i++) {
      const y = Y0 + i * H, y2 = i < 10 ? y + S : altoT;
      faceta(f.a, f.b, y, y2, 0, 'liso', s ? BL2 : BL);
      for (const t of [0.333, 0.667])
        faceta(mix(f.a, f.b, t - 0.003), mix(f.a, f.b, t + 0.003), y, y2, 0.02, 'liso', JU);
      // window head soffit
      cuad([f.a[0], y, f.a[1]], [f.b[0], y, f.b[1]], [f.d[0], y, f.d[1]], [f.c[0], y, f.c[1]], 'liso', GR);
      if (i === 10) continue;
      // sill
      cuad([f.a[0], y2, f.a[1]], [f.b[0], y2, f.b[1]], [f.d[0], y2, f.d[1]], [f.c[0], y2, f.c[1]], 'liso', GR);
      const w1 = y + H;
      for (let k = 0; k < 5; k++) {
        faceta(mix(f.c, f.d, k / 5), mix(f.c, f.d, (k + 1) / 5), y2, w1, 0, 'vidrio',
          i === 0 ? 0x6f6a5d : tonos[(i * 3 + k * 2 + s) % 6]);
      }
      for (let k = 0; k <= 5; k++) {
        const t0 = Math.max(0, k / 5 - 0.007), t1 = Math.min(1, k / 5 + 0.007);
        faceta(mix(f.c, f.d, t0), mix(f.c, f.d, t1), y2, w1, 0.04, 'metal', MA);
      }
      faceta(f.c, f.d, y2, y2 + 0.06, 0.03, 'metal', MA);
    }
  });
  cuad([X0, altoT, ZC], [XM, altoT, ZP], [X1, altoT, ZC], [XM, altoT, ZC], 'concreto', TE);

  // recessed vertical slot between the front block and the core
  caja(7.0, 16.1, 6, 41.6, 29.9, 31.6, 'liso', 0x8f9598);
  for (let i = 0; i < 10; i++) {
    const y = Y0 + i * H;
    pano('izq', 30.15, 31.35, y + S, y + H - 0.1, 6.97, 'vidrio', VO);
    pano('der', 30.15, 31.35, y + S, y + H - 0.1, 16.13, 'vidrio', VO);
  }

  // blank service core, projecting to the left
  const CT = 43.3;
  caja(4.8, 16.2, 6, CT, 31.5, 37.6, 'liso', BL2);
  techo(5.0, 16.0, 31.7, 37.4, CT + 0.03, 'concreto', TE);
  for (let i = 1; i <= 21; i++) {
    const y = Y0 + i * 1.75;
    if (y > CT - 0.3) continue;
    pano('izq', 31.5, 37.6, y - 0.015, y + 0.015, 4.78, 'liso', JU);
    pano('der', 31.5, 37.6, y - 0.015, y + 0.015, 16.22, 'liso', JU);
    pano('frente', 4.8, 7.0, y - 0.015, y + 0.015, 31.48, 'liso', JU);
  }
  for (const z of [33.5, 35.5]) {
    pano('izq', z - 0.015, z + 0.015, 6.2, CT, 4.78, 'liso', JU);
    pano('der', z - 0.015, z + 0.015, 6.2, CT, 16.22, 'liso', JU);
  }

  // slightly lower rear block with the same ribbons
  bloque(37.6, 50, 9, true);

  // ---------- ROOFTOP ----------
  caja(8.5, 14, altoT, altoT + 1.7, 25, 30, 'concreto', 0xa9acad);
  caja(9, 13, 38.8, 40.4, 41, 45, 'concreto', 0xa9acad);
  caja(6.0, 6.08, CT, 46.3, 33, 33.08, 'metal', 0x777c7f);
  caja(7.2, 7.26, CT, 45.4, 35, 35.06, 'metal', 0x777c7f);
  caja(15.0, 15.06, altoT, altoT + 1.3, 16, 16.06, 'metal', 0x555a5d);
}
