export const medidas = { ancho: 19.7, fondo: 56.5, alto: 39.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb97d5e, BR2 = 0xa96f53, BR3 = 0xc58b6b, GR = 0x96928c, BEI = 0xc9ab92;
  const GL = 0x9fb4bd, GD = 0x4d5b62, FR = 0xd8d6d0, FD = 0x3c3a38, IV = 0x3d5a2c, IV2 = 0x4c6b35, ROOF = 0x8d8379;
  const H = 2.95;

  // vertical prism with a convex footprint (even number of points)
  function prisma(pts, y0, y1, mat, col, colTop, matTop){
    const n = pts.length;
    for (let i = 0; i < n; i++){
      const a = pts[i], b = pts[(i + 1) % n];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    for (const y of [y0, y1]){
      if (y === 0) continue;
      for (let i = 1; i + 2 < n; i += 2){
        const a = pts[0], b = pts[i], c = pts[i + 1], d = pts[i + 2];
        cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]],
          y === y1 && matTop ? matTop : mat, y === y1 && colTop ? colTop : col);
      }
    }
  }
  // battered (leaning) base block: b = bottom, t = top as [x0,x1,z0,z1]
  function talud(b, t, y1, col){
    const P = r => [[r[0], r[2]], [r[1], r[2]], [r[1], r[3]], [r[0], r[3]]];
    const B = P(b), T = P(t);
    for (let i = 0; i < 4; i++){
      const k = (i + 1) % 4;
      cuad([B[i][0], 0, B[i][1]], [B[k][0], 0, B[k][1]], [T[k][0], y1, T[k][1]], [T[i][0], y1, T[i][1]], 'ladrillo', col);
    }
    techo(t[0], t[1], t[2], t[3], y1, 'concreto', BEI);
  }
  // glass on an oblique wall going from a to b (outside is on the +x / -z side)
  function vOblicua(a, b, m0, m1, y0, y1, vid, marco){
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L, nz = -dx / L;
    const q = (s, e, o, ya, yb, mat, col) => cuad(
      [a[0] + dx * s + nx * o, ya, a[1] + dz * s + nz * o], [a[0] + dx * e + nx * o, ya, a[1] + dz * e + nz * o],
      [a[0] + dx * e + nx * o, yb, a[1] + dz * e + nz * o], [a[0] + dx * s + nx * o, yb, a[1] + dz * s + nz * o], mat, col);
    q(m0, m1, 0.03, y0, y1, 'metal', marco);
    const g = 0.07 / L;
    q(m0 + g, m1 - g, 0.06, y0 + 0.07, y1 - 0.07, 'vidrio', vid);
  }

  // ---------- BASE ----------
  caja(3, 13, 0, 9, 3.2, 29, 'ladrillo', BR);
  talud([6.6, 14.6, 0.3, 5.2], [6.6, 13, 2.2, 5.2], 9, BR);
  talud([8, 13.9, 5, 9.6], [8, 13, 5, 9.6], 9, BR2);

  // curved garden wall on the left, with ivy
  prisma([[0.2, 3.6], [1.4, 1.7], [3.5, 0.8], [6.7, 0.55], [6.7, 9], [0.2, 9]], 0, 3.2, 'ladrillo', BR2, IV, 'liso');
  prisma([[0.1, 3.5], [1.35, 1.6], [3.5, 0.68], [6.75, 0.42], [6.75, 3.3], [0.1, 5]], 2.95, 3.6, 'liso', IV, IV2, 'liso');
  caja(0.9, 2.6, 3.5, 4.5, 3, 5, 'liso', IV2);
  caja(3.2, 5.9, 3.5, 4.9, 1.6, 3.2, 'liso', IV);

  // garden wall with ivy along the side street
  prisma([[12.8, 9], [14.8, 9], [18.6, 30], [19, 41.4], [12.8, 41.4], [12.8, 25]], 0, 1.8, 'ladrillo', BR2);
  prisma([[12.8, 9.1], [14.65, 9.1], [17.6, 26], [17.6, 28], [12.8, 28], [12.8, 20]], 1.8, 4.4, 'liso', IV, IV2, 'liso');
  caja(13, 14.4, 4.4, 5.1, 10, 13, 'liso', IV2);

  // planters with hedges
  for (let i = 0; i < 4; i++){
    const x = 7 + i * 1.75;
    caja(x, x + 1.65, 0, 0.6, -0.45, 0.45, 'concreto', 0x9b8469);
    caja(x + 0.05, x + 1.6, 0.6, 1.3, -0.4, 0.6, 'liso', IV);
  }
  for (let i = 0; i < 3; i++){
    const z = 5.4 + i * 1.5;
    caja(13.5, 14.7, 0, 0.6, z, z + 1.4, 'concreto', 0x9b8469);
    caja(13.4, 14.65, 0.6, 1.25, z + 0.05, z + 1.35, 'liso', IV);
  }

  // ---------- FRONT TOWER ----------
  const S0 = 12.4, HT = 36;
  const yb = 26.6, yt = 32.5;
  const F = [[7.8, 2.2], [12, 2.2], [13, 3.2], [13, 16], [10, 16], [7.8, 16]];
  caja(3, 7.8, 8.9, 35.4, 3.2, 16, 'ladrillo', BR);
  prisma(F, 8.9, yb, 'ladrillo', BR);
  prisma(F, yt, HT, 'ladrillo', BR, ROOF, 'concreto');
  caja(7.8, 12.2, yb, yt, 4, 16, 'ladrillo', BR2);
  caja(12, 13, yb, yt, 5.1, 16, 'ladrillo', BR);
  prisma([[7.8, 2.2], [12, 2.2], [13, 3.2], [13, 5.2], [10, 5.2], [7.8, 5.2]], yb + H - 0.3, yb + H, 'ladrillo', BR);
  // the two open balcony floors
  for (let k = 0; k < 2; k++){
    const y = yb + k * H;
    caja(7.8, 12, y, y + 0.8, 2.2, 2.4, 'ladrillo', BR);
    cuad([12, y, 2.2], [13, y, 3.2], [13, y + 0.8, 3.2], [12, y + 0.8, 2.2], 'ladrillo', BR);
    caja(12.8, 13, y, y + 0.8, 3.2, 5.2, 'ladrillo', BR);
    baranda('frente', 7.9, 12, y + 0.8, 2.3, {alto: 0.3, color: FR, cada: 1.4});
    ventana('frente', 8.2, 12, y + 0.1, y + 2.4, 4, {vidrio: GD, marco: FR, nx: 3});
  }
  // piers
  caja(7.2, 7.95, 8.9, 37, 1.95, 4.4, 'ladrillo', BR3);
  caja(2.8, 3.35, 0, 36, 2.95, 4.2, 'ladrillo', BR3);
  caja(12.3, 13.1, HT - 0.1, 36.7, 5, 9.6, 'ladrillo', BR);

  for (let j = 0; j < 8; j++){
    const y = S0 + j * H, open = j === 5 || j === 6;
    ventana('frente', 3.6, 7, y, y + 1.7, 3.2, {vidrio: GL, marco: FR, nx: 3});
    if (!open){
      const h = j === 7 ? 2.1 : 1.7;
      ventana('frente', 8.1, 11.95, y, y + h, 2.2, {vidrio: GL, marco: FR, nx: 3});
      vOblicua(F[1], F[2], 0.02, 0.98, y, y + h, GL, FR);
      ventana('der', 3.25, 4.9, y, y + h, 13, {vidrio: GL, marco: FR});
    }
    pano('der', 5.4, 7.9, y - 0.35, y + 0.15, 13.02, 'concreto', GR);
    ventana('der', 8.2, 9.2, y, y + 1.5, 13, {vidrio: GD, marco: FD});
    // left side
    ventana('izq', 4.6, 7, y, y + 1.6, 3, {vidrio: GL, marco: FR, nx: 2});
    ventana('izq', 9.2, 10.2, y, y + 1.4, 3, {vidrio: GD, marco: FD});
    ventana('izq', 12, 14.8, y, y + 1.6, 3, {vidrio: GL, marco: FR, nx: 2});
  }
  // grey bands on the blank base
  for (const y of [9.25, 11]){
    pano('frente', 8, 11.95, y, y + 0.5, 2.17, 'concreto', GR);
    pano('der', 3.3, 9.9, y, y + 0.5, 13.02, 'concreto', GR);
    cuad([12.02, y, 2.18], [13.02, y, 3.18], [13.02, y + 0.5, 3.18], [12.02, y + 0.5, 2.18], 'concreto', GR);
  }
  // parapets, roof
  caja(3, 7.2, 35.4, 35.9, 3.2, 3.45, 'ladrillo', BR);
  caja(3, 3.25, 35.4, 35.9, 3.4, 16, 'ladrillo', BR);
  techo(3.25, 7.8, 3.45, 16, 35.43, 'concreto', ROOF);
  caja(5.5, 11.5, 35.3, 38.2, 9, 14.5, 'ladrillo', BR2);
  techo(5.5, 11.5, 9, 14.5, 38.22, 'concreto', ROOF);

  // ---------- CANTILEVERED BAY ----------
  caja(12.8, 14.3, 11.8, 33.6, 10, 16.4, 'ladrillo', BR);
  caja(12.8, 14.5, 11.5, 11.85, 9.9, 16.5, 'concreto', 0x8a5f49);
  caja(14.2, 14.55, 11.8, 34.1, 12.8, 13.2, 'ladrillo', BR3);
  for (let j = 0; j < 7; j++){
    const y = S0 + 0.1 + j * H;
    ventana('der', 10.5, 12.5, y, y + 2, 14.3, {vidrio: GD, marco: FD, nx: 2});
    ventana('der', 13.5, 15.9, y, y + 2, 14.3, {vidrio: GD, marco: FD, nx: 2});
    ventana('frente', 13.2, 14.1, y, y + 1.9, 10, {vidrio: GD, marco: FD});
  }

  // ---------- ROUND STAIR TOWER ----------
  const cx = 12.6, cz = 19.2, R = 2.6, C = [];
  for (let i = 0; i < 12; i++){
    const a = (i * 30 - 45) * Math.PI / 180;
    C.push([cx + R * Math.cos(a), cz + R * Math.sin(a)]);
  }
  prisma(C, 0, 35, 'ladrillo', BR3, ROOF, 'concreto');
  for (let j = 0; j < 10; j++){
    const y = 6.6 + j * 2.85;
    vOblicua(C[0], C[1], 0.12, 0.85, y, y + 1.3, GD, FR);
  }

  // ---------- LINK + MIDDLE SLAB ----------
  caja(5, 12.8, 0, 35.2, 15.9, 21.6, 'ladrillo', BR2);
  techo(5, 12.8, 16, 21, 35.22, 'concreto', ROOF);
  caja(7, 14.2, 0, 36.6, 21.4, 30, 'ladrillo', BR);
  techo(7, 14.2, 21.4, 30, 36.62, 'concreto', ROOF);
  caja(13.9, 14.7, 0, 37.2, 24, 24.6, 'ladrillo', BR3);
  for (let j = 0; j < 10; j++){
    const y = 7.6 + j * 2.9;
    ventana('der', 22.5, 23.5, y, y + 1.5, 14.2, {vidrio: GD, marco: FD});
    ventana('der', 28, 29.1, y, y + 1.5, 14.2, {vidrio: GD, marco: FD});
    if (j % 2 === 0) pano('der', 24.6, 27.8, y - 0.3, y + 0.25, 14.22, 'concreto', GR);
    ventana('izq', 17.5, 20, y, y + 1.5, 5, {vidrio: GL, marco: FR, nx: 2});
    ventana('izq', 23, 25, y, y + 1.5, 7, {vidrio: GL, marco: FR, nx: 2});
    ventana('izq', 26.5, 28.5, y, y + 1.5, 7, {vidrio: GL, marco: FR, nx: 2});
  }

  // ---------- REAR TOWER ----------
  const T0 = 8, HF = 2.9;
  caja(8, 13.5, 0, 38, 29.8, 51, 'ladrillo', BR);
  techo(8, 13.5, 29.8, 51, 38.02, 'concreto', ROOF);
  caja(13.4, 16.1, 0, 39, 29.6, 30.75, 'ladrillo', BR3);
  caja(13.4, 19.5, 0, 39, 41.25, 42.5, 'ladrillo', BR3);
  // concave run of balconies
  const A = [[15.8, 30.7], [16.2, 33.5], [17, 36.3], [18.1, 39], [19.2, 41.3]];
  const xi = 13.4, D = 1.6;
  for (let i = 0; i < 4; i++){
    const a = A[i], b = A[i + 1];
    const plano = (y, mat, col) => cuad([xi, y, a[1]], [a[0], y, a[1]], [b[0], y, b[1]], [xi, y, b[1]], mat, col);
    const muro = (o, y0, y1, mat, col) => cuad([a[0] - o, y0, a[1]], [b[0] - o, y0, b[1]], [b[0] - o, y1, b[1]], [a[0] - o, y1, a[1]], mat, col);
    muro(0, 0, T0, 'ladrillo', BR);
    for (let j = 0; j < 10; j++){
      const y = T0 + j * HF;
      plano(y, 'concreto', BEI);
      if (j < 8){
        muro(0, y - 0.3, y + 0.6, 'ladrillo', BR);
        muro(0.18, y, y + 0.6, 'ladrillo', BR2);
        cuad([a[0], y + 0.6, a[1]], [b[0], y + 0.6, b[1]], [b[0] - 0.18, y + 0.6, b[1]], [a[0] - 0.18, y + 0.6, a[1]], 'ladrillo', BR3);
        muro(0.08, y + 0.93, y + 1.0, 'metal', 0x55534f);
        cuad([a[0] - 0.08, y + 0.55, a[1]], [a[0] - 0.08, y + 0.55, a[1] + 0.06], [a[0] - 0.08, y + 1, a[1] + 0.06], [a[0] - 0.08, y + 1, a[1]], 'metal', 0x55534f);
        muro(D, y, y + 2.35, 'vidrio', GD);
        muro(D, y + 2.35, y + HF, 'ladrillo', BR2);
        cuad([a[0] - D + 0.03, y, a[1]], [a[0] - D + 0.05, y, a[1] + 0.12], [a[0] - D + 0.05, y + 2.35, a[1] + 0.12], [a[0] - D + 0.03, y + 2.35, a[1]], 'metal', FR);
      } else {
        // glazed top floors
        muro(0, y - 0.3, y + 0.5, 'ladrillo', BR);
        vOblicua(a, b, 0.01, 0.5, y + 0.5, y + HF - 0.3, GL, FR);
        vOblicua(a, b, 0.5, 0.99, y + 0.5, y + HF - 0.3, GL, FR);
      }
    }
    const yr = T0 + 10 * HF;
    muro(0, yr - 0.3, yr + 0.5, 'ladrillo', BR);
    plano(yr + 0.5, 'concreto', ROOF);
  }

  // end wing with grey bands
  caja(13.4, 19.1, 0, 35.6, 42.4, 51, 'ladrillo', BR);
  techo(13.4, 19.1, 42.4, 51, 35.62, 'concreto', ROOF);
  caja(13.4, 18.5, 35.5, 38, 42.4, 50, 'ladrillo', BR2);
  techo(13.4, 18.5, 42.4, 50, 38.02, 'concreto', ROOF);
  ventana('der', 43, 49.6, 35.9, 37.7, 18.5, {vidrio: GL, marco: FR, nx: 5});
  for (let j = 0; j < 10; j++){
    const y = T0 + 0.7 + j * 2.75;
    ventana('der', 43, 44, y, y + 1.4, 19.1, {vidrio: GD, marco: FD});
    ventana('der', 48.8, 50.7, y, y + 1.5, 19.1, {vidrio: GL, marco: FR, nx: 2});
    if (j % 2 === 0) pano('der', 44.4, 48.5, y - 0.3, y + 0.25, 19.12, 'concreto', GR);
  }

  // left side and back of the rear tower
  for (let j = 0; j < 10; j++){
    const y = T0 + j * HF;
    ventana('izq', 32, 34.6, y + 0.8, y + 2.4, 8, {vidrio: GL, marco: FR, nx: 2});
    ventana('izq', 46.5, 49.2, y + 0.8, y + 2.4, 8, {vidrio: GL, marco: FR, nx: 2});
    ventana('izq', 37.2, 43.8, y + 0.1, y + 2.4, 8, {vidrio: GD, marco: FR, nx: 4});
    caja(6.7, 8.05, y - 0.2, y, 36.8, 44.2, 'concreto', BEI);
    caja(6.7, 6.85, y, y + 0.55, 36.8, 44.2, 'ladrillo', BR);
    baranda('izq', 36.8, 44.2, y + 0.55, 6.78, {alto: 0.45, color: FR, cada: 1.8});
    if (j < 9){
      ventana('fondo', 9, 11.8, y + 0.8, y + 2.4, 51, {vidrio: GL, marco: FR, nx: 2});
      ventana('fondo', 13.2, 14.2, y + 0.9, y + 2.2, 51, {vidrio: GD, marco: FD});
      ventana('fondo', 15.5, 18.3, y + 0.8, y + 2.4, 51, {vidrio: GL, marco: FR, nx: 2});
    }
  }

  // roof machine room
  caja(9, 12.8, 37.9, 39.6, 33, 39, 'ladrillo', BR2);
  techo(9, 12.8, 33, 39, 39.6, 'concreto', ROOF);

  // ---------- SIDE ENTRANCE + REAR PODIUM ----------
  caja(10, 19.2, 0, 4.5, 50.9, 56.3, 'ladrillo', BR2);
  techo(10, 19.2, 51, 56.3, 4.52, 'concreto', ROOF);
  ventana('der', 43.1, 45.3, 0.1, 2.7, 19.1, {vidrio: GD, marco: FD, nx: 2});
  pano('der', 46, 50.4, 0, 2.8, 19.13, 'metal', 0x6b5a4c);
  for (let i = 1; i < 5; i++) pano('der', 46, 50.4, i * 0.55, i * 0.55 + 0.05, 19.15, 'metal', 0x4a3f37);
  caja(19, 19.65, 3, 3.3, 42.6, 50.8, 'concreto', BEI);
  ventana('der', 43.2, 50.2, 4.6, 6.1, 19.1, {vidrio: GD, marco: FD, nx: 5});
}
