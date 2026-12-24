export const medidas = { ancho: 17.9, fondo: 7.5, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a6b52, ROJO = 0x96493c, BANDA = 0x9c444a, BLANCO = 0xd9d5cb;
  const OCRE = 0x7f7552, OCRE2 = 0x6b6244, OSC = 0x3a322c, VID = 0x46525a;
  const LAD2 = 0x84443a, NAR = 0xbd8558, REJA = 0xb9b29a;
  const X0 = 0.72, XM = 10.4, ZB = 7.4;
  // oblique left wall
  const X = z => X0 - 0.08 * z;
  const ob = (z0, z1, y0, y1, off, mat, col) =>
    cuad([X(z0) - off, y0, z0], [X(z1) - off, y0, z1], [X(z1) - off, y1, z1], [X(z0) - off, y1, z0], mat, col);
  const obVent = (z0, z1, y0, y1, n, marco) => {
    ob(z0, z1, y0, y1, 0.03, 'metal', marco);
    const w = (z1 - z0 - 0.06) / n;
    for (let i = 0; i < n; i++)
      ob(z0 + 0.06 + i * w, z0 + (i + 1) * w, y0 + 0.07, y1 - 0.07, 0.05, 'vidrio', VID);
  };

  // ================= CORNER HOUSE =================
  // ground floor
  caja(X0, XM, 0, 3.0, 0, ZB, 'liso', ROJO);
  // upper floor: core and front layer with a real recess
  caja(X0, XM, 3.0, 5.55, 0.7, ZB, 'ladrillo', LAD);
  caja(X0, 4.4, 3.0, 5.55, 0, 0.7, 'ladrillo', LAD);
  caja(5.6, XM, 3.0, 5.55, 0, 0.7, 'ladrillo', LAD);
  caja(4.4, 5.6, 3.0, 3.3, 0, 0.7, 'ladrillo', LAD);
  caja(4.4, 5.6, 5.4, 5.55, 0, 0.7, 'ladrillo', LAD);
  // side wall and its closure at the back
  ob(0, ZB, 0, 3.0, 0, 'liso', ROJO);
  ob(0, ZB, 3.0, 5.55, 0, 'ladrillo', LAD);
  cuad([X(ZB), 0, ZB], [X0, 0, ZB], [X0, 5.55, ZB], [X(ZB), 5.55, ZB], 'ladrillo', LAD);
  // pink band
  caja(X0 - 0.06, XM, 2.8, 3.05, -0.08, 0, 'liso', BANDA);
  ob(0, ZB, 2.8, 3.05, 0.06, 'liso', BANDA);
  cuad([X0, 3.05, 0], [X(ZB), 3.05, ZB], [X(ZB) - 0.06, 3.05, ZB], [X0 - 0.06, 3.05, 0], 'liso', BANDA);
  // darker plinth
  pano('frente', X0, 1.1, 0, 0.35, -0.01, 'liso', 0x7d3a30);
  pano('frente', 2.45, 6.6, 0, 0.35, -0.01, 'liso', 0x7d3a30);
  ob(0, 3.5, 0, 0.35, 0.012, 'liso', 0x7d3a30);
  ob(4.6, ZB, 0, 0.35, 0.012, 'liso', 0x7d3a30);
  // white terrace slab
  caja(X0 - 0.1, XM, 5.55, 5.8, -0.15, ZB, 'concreto', BLANCO);
  ob(-0.15, ZB, 5.55, 5.8, 0.1, 'concreto', BLANCO);
  for (const y of [5.55, 5.8])
    cuad([X0, y, 0], [X0 - 0.1, y, -0.15], [X(ZB) - 0.1, y, ZB], [X0, y, ZB], 'concreto', y > 5.6 ? 0xa89c8e : BLANCO);
  cuad([X(ZB) - 0.1, 5.55, ZB], [X0, 5.55, ZB], [X0, 5.8, ZB], [X(ZB) - 0.1, 5.8, ZB], 'concreto', BLANCO);

  // upper windows, front: corner window wraps around the corner
  ventana('frente', X0, 3.1, 3.9, 5.45, 0, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  obVent(0, 1.2, 3.9, 5.45, 1, OSC);
  caja(X0 - 0.06, X0 + 0.06, 3.9, 5.45, -0.06, 0.05, 'metal', OSC);
  ventana('frente', 6.9, 9.4, 3.75, 5.4, 0, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  // recessed little balcony
  pano('frente', 4.4, 5.6, 3.3, 5.4, 0.69, 'liso', BLANCO);
  pano('der', 0.01, 0.69, 3.3, 5.4, 4.41, 'liso', BLANCO);
  pano('izq', 0.01, 0.69, 3.3, 5.4, 5.59, 'liso', BLANCO);
  ventana('frente', 4.55, 5.2, 3.32, 5.2, 0.68, {vidrio: VID, marco: 0x8a8377, nx: 1, ny: 2});
  baranda('frente', 4.4, 5.6, 3.3, 0.06, {alto: 0.75, color: OSC, cada: 0.13});

  // ground floor, front
  pano('frente', 1.1, 2.45, 0, 2.45, -0.015, 'liso', 0x241f1d);
  ventana('frente', 1.15, 2.4, 2.02, 2.45, -0.01, {vidrio: 0x2e3438, marco: 0xd8d6d0, nx: 2, ny: 1});
  baranda('frente', 1.15, 2.4, 0.03, -0.05, {alto: 2.0, color: 0xe4e2dc, cada: 0.13});
  caja(1.0, 2.55, 0, 0.1, -0.25, 0, 'concreto', 0x9d968c);
  ventana('frente', 3.65, 5.6, 1.05, 2.5, 0, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  baranda('frente', 3.7, 5.55, 1.08, -0.08, {alto: 1.38, color: REJA, cada: 0.15});
  // garage door
  caja(6.6, 9.75, 0, 2.7, -0.04, 0, 'metal', OCRE);
  for (let i = 0; i <= 14; i++) {
    const x = 6.62 + i * 0.219;
    caja(x, x + 0.05, 0.03, 2.67, -0.07, -0.04, 'metal', OCRE2);
  }
  caja(6.6, 9.75, 1.95, 2.03, -0.075, -0.04, 'metal', OCRE2);
  // shop posters and plates
  pano('frente', 0.78, 1.05, 1.75, 2.15, -0.02, 'liso', 0xe6e2d8);
  pano('frente', 0.78, 1.05, 1.1, 1.65, -0.02, 'liso', 0xcfd3d2);
  pano('frente', 2.55, 2.85, 2.35, 2.7, -0.02, 'liso', 0xd6a23a);
  pano('frente', 2.6, 3.0, 1.95, 2.3, -0.02, 'liso', 0xc3262b);
  pano('frente', 2.55, 2.9, 0.75, 1.7, -0.02, 'liso', 0xdedcd6);
  pano('frente', 3.0, 3.4, 1.3, 1.8, -0.02, 'liso', 0xe9e8e4);
  pano('frente', 3.15, 3.5, 1.95, 2.45, -0.02, 'liso', 0xd9853f);
  pano('frente', 0.85, 1.4, 3.15, 3.42, -0.02, 'liso', 0x2f6b57);

  // side street facade
  obVent(0.8, 2.75, 1.05, 2.5, 3, OSC);
  for (let i = 0; i <= 11; i++) {
    const z = 0.86 + i * 0.165;
    ob(z, z + 0.025, 1.08, 2.47, 0.075, 'metal', REJA);
  }
  const ban = [0xe0c34a, 0x4f9e6a, 0xd0607f, 0x5a8fc0, 0xe08a3c, 0x8fbf5a];
  for (let i = 0; i < 6; i++)
    ob(1.25 + i * 0.23, 1.42 + i * 0.23, 1.85, 2.1, 0.09, 'liso', ban[i]);
  ob(0.85, 1.15, 1.45, 2.2, 0.09, 'liso', 0x3b5590);
  ob(3.5, 4.6, 0, 2.5, 0.02, 'metal', OCRE2);
  for (let i = 0; i < 14; i++)
    ob(3.57, 4.53, 0.08 + i * 0.17, 0.2 + i * 0.17, 0.04, 'metal', 0x8b8468);
  obVent(5.2, 6.5, 1.15, 2.5, 2, OSC);
  for (let i = 0; i <= 7; i++) {
    const z = 5.26 + i * 0.165;
    ob(z, z + 0.025, 1.18, 2.47, 0.075, 'metal', REJA);
  }
  obVent(4.7, 6.8, 3.85, 5.35, 3, OSC);

  // terrace: brick piers and railings
  const pier = (x, z) => {
    caja(x - 0.17, x + 0.17, 5.8, 6.8, z - 0.17, z + 0.17, 'ladrillo', LAD);
    caja(x - 0.2, x + 0.2, 6.8, 6.87, z - 0.2, z + 0.2, 'concreto', 0xa5775c);
  };
  const px = [0.92, 4.1, 7.2, 10.2];
  for (const x of px) pier(x, 0.08);
  for (let i = 0; i < 3; i++)
    baranda('frente', px[i] + 0.17, px[i + 1] - 0.17, 5.8, 0.06, {alto: 0.9, color: 0xcfc8ae, cada: 0.17});
  const pz = [0.08, 2.4, 4.8, 7.18];
  for (let i = 1; i < 4; i++) pier(X(pz[i]) + 0.16, pz[i]);
  for (let i = 0; i < 3; i++)
    baranda('izq', pz[i] + 0.17, pz[i + 1] - 0.17, 5.8, X((pz[i] + pz[i + 1]) / 2) + 0.14, {alto: 0.9, color: 0xdcd8cc, cada: 0.17});
  baranda('der', 0.25, 2.2, 5.8, 10.3, {alto: 0.9, color: 0x9a9276, cada: 0.17});
  // flower pots on the terrace edge
  for (const x of [1.9, 3.0, 5.2, 6.3, 8.4]) {
    caja(x, x + 0.25, 5.8, 6.02, 0.25, 0.5, 'liso', 0x9a5236);
    caja(x - 0.04, x + 0.29, 6.02, 6.4, 0.21, 0.54, 'liso', 0x4d6636);
  }

  // set-back top storey
  const ax = 1.9, bx = 8.9, az = 1.5, bz = 7.3;
  caja(ax, bx, 5.8, 8.0, az, bz, 'liso', NAR);
  pano('frente', ax, bx, 8.0, 8.32, az, 'liso', NAR);
  cuad([ax, 8.0, az], [ax, 8.0, bz], [ax, 8.0, bz], [ax, 8.32, az], 'liso', NAR);
  cuad([bx, 8.0, az], [bx, 8.0, bz], [bx, 8.0, bz], [bx, 8.32, az], 'liso', 0xad453e);
  pano('der', az, bz, 5.8, 8.0, bx + 0.01, 'liso', 0xad453e);
  ventana('der', 2.1, 4.0, 6.6, 7.7, bx + 0.01, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  pano('frente', 2.5, 3.3, 5.8, 7.85, az - 0.02, 'liso', 0x3b2d25);
  ventana('frente', 3.95, 4.85, 5.85, 7.75, az, {vidrio: VID, marco: OSC, nx: 2, ny: 2});
  ventana('frente', 5.6, 8.1, 6.55, 7.7, az, {vidrio: VID, marco: 0x5b4433, nx: 4, ny: 1});
  ventana('izq', 2.4, 3.9, 6.6, 7.7, ax, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  // corrugated roof with eaves
  const rx0 = 1.5, rx1 = 9.2, rz0 = 1.05, rz1 = 7.4;
  const ry = z => 8.35 - (z - rz0) * 0.052;
  for (let i = 0; i < 22; i++) {
    const w = (rx1 - rx0) / 22, x = rx0 + i * w;
    cuad([x, ry(rz0), rz0], [x + w, ry(rz0), rz0], [x + w, ry(rz1), rz1], [x, ry(rz1), rz1], 'metal', i % 2 ? 0x6d6862 : 0x5a5550);
  }
  pano('frente', rx0, rx1, 8.24, 8.35, rz0, 'liso', 0x4a3a30);
  for (const x of [rx0, rx1])
    cuad([x, ry(rz0) - 0.11, rz0], [x, ry(rz1) - 0.11, rz1], [x, ry(rz1), rz1], [x, ry(rz0), rz0], 'liso', 0x4a3a30);
  // chimney and water tank
  caja(2.3, 2.52, 7.95, 9.2, 5.6, 5.82, 'metal', 0x77797a);
  caja(2.24, 2.58, 9.2, 9.3, 5.54, 5.88, 'metal', 0x5d5f60);
  caja(3.2, 4.2, 7.95, 8.7, 5.0, 6.0, 'liso', 0x26282a);
  caja(3.3, 4.1, 8.7, 8.8, 5.1, 5.9, 'liso', 0x303335);

  // exposed grey party wall
  pano('der', 0, 2.2, 0, 5.8, XM + 0.01, 'concreto', 0xc4c0b6);

  // ================= SET-BACK MIDDLE HOUSE =================
  const mz = 2.2, xr = 17.45;
  caja(XM, xr, 0, 5.2, mz, ZB, 'ladrillo', LAD2);
  pano('frente', XM, xr, 0, 3.0, mz - 0.01, 'liso', 0xd2cec4);
  pano('der', mz, ZB, 0, 5.2, xr + 0.01, 'concreto', 0xb9b4aa);
  // upper windows
  const wins = [[10.65, 11.4, 1], [12.2, 14.3, 3], [15.05, 17.35, 3]];
  for (const [a, b, n] of wins) {
    ventana('frente', a, b, 3.8, 5.0, mz, {vidrio: 0x6d7c86, marco: 0x9b9379, nx: n, ny: 1});
    caja(a - 0.08, Math.min(b + 0.08, xr), 3.7, 3.8, mz - 0.12, mz, 'concreto', BLANCO);
  }
  // ground floor openings behind the grille
  ventana('frente', 10.9, 12.6, 1.0, 2.4, mz - 0.01, {vidrio: VID, marco: OSC, nx: 4, ny: 2});
  pano('frente', 13.2, 14.15, 0, 2.2, mz - 0.03, 'metal', 0x4c4436);
  ventana('frente', 14.8, 16.9, 1.0, 2.4, mz - 0.01, {vidrio: VID, marco: OSC, nx: 5, ny: 2});
  // white slab band
  caja(XM, xr, 5.2, 5.4, mz - 0.3, ZB, 'concreto', BLANCO);
  // brick lattice parapet
  const lz = mz - 0.2;
  caja(XM, xr, 5.4, 5.48, lz, lz + 0.15, 'ladrillo', LAD2);
  caja(XM, xr, 5.82, 5.92, lz, lz + 0.15, 'ladrillo', LAD2);
  pano('frente', XM, xr, 5.48, 5.82, lz + 0.13, 'liso', 0x33211c);
  const nL = 22, lw = (xr - XM) / nL;
  for (let i = 0; i < nL; i++) {
    const a = XM + i * lw, m = a + lw / 2, b = a + lw, t = 0.075;
    cuad([a, 5.48, lz + 0.01], [a + t, 5.48, lz + 0.01], [m + t / 2, 5.82, lz + 0.01], [m - t / 2, 5.82, lz + 0.01], 'liso', 0xa35443);
    cuad([b - t, 5.48, lz + 0.01], [b, 5.48, lz + 0.01], [m + t / 2, 5.82, lz + 0.01], [m - t / 2, 5.82, lz + 0.01], 'liso', 0xa35443);
  }
  baranda('frente', XM, xr, 5.92, lz + 0.07, {alto: 0.85, color: 0x9a9276, cada: 0.15});
  // covered terrace: walls, posts, roof
  caja(XM, XM + 0.15, 5.4, 7.85, mz, ZB, 'liso', 0xdedbd3);
  caja(xr - 0.15, xr, 5.4, 7.85, mz + 0.3, ZB, 'liso', 0xc9c5bb);
  caja(XM, xr, 5.4, 7.85, 5.6, ZB, 'liso', 0xcfcbc1);
  ventana('frente', 11.6, 13.2, 6.3, 7.4, 5.6, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  pano('frente', 14.6, 15.5, 5.4, 7.5, 5.58, 'liso', 0x5b4433);
  for (const x of [XM + 0.02, 14.25, xr - 0.1])
    caja(x, x + 0.08, 5.92, 7.95, lz + 0.03, lz + 0.11, 'metal', 0x9a9276);
  const qz0 = 1.7, qy0 = 7.95, qy1 = 8.25, nR = 14, rw = (xr - XM) / nR;
  for (let i = 0; i < nR; i++) {
    const x = XM + i * rw, luz = i === 8 || i === 10;
    cuad([x, qy0, qz0], [x + rw, qy0, qz0], [x + rw, qy1, ZB], [x, qy1, ZB], luz ? 'liso' : 'metal', luz ? 0xd8d3bd : (i % 2 ? 0x59636a : 0x4d565c));
  }
  caja(XM, xr, 7.83, 7.97, qz0 - 0.1, qz0 + 0.02, 'metal', 0xcfccc4);
  caja(XM, xr, 7.8, 7.93, lz, lz + 0.1, 'metal', 0x6b6244);
  pano('fondo', XM, xr, 7.85, 8.25, ZB, 'liso', 0xcfcbc1);
  for (const x of [XM + 0.01, xr])
    cuad([x, 7.85, qz0], [x, 7.85, ZB], [x, qy1, ZB], [x, qy0, qz0], 'liso', 0xc9c5bb);
  // white pier and downpipe beside the corner house
  caja(XM, XM + 0.25, 5.4, 6.9, lz - 0.05, mz, 'concreto', BLANCO);
  caja(XM + 0.05, XM + 0.13, 3.1, 7.9, mz - 0.33, mz - 0.25, 'metal', 0xc4c0b6);

  // ================= CARPORT =================
  const fz = -1.1, fx0 = 10.5, fx1 = 17.75;
  // corrugated sheets, uneven colours
  const cols = [0xc9c4b4, 0x7d878d, 0x67727b, 0xb9ae94, 0x6f7a82, 0x5d6871, 0x858e93, 0x65707a, 0xc2b79c, 0x6a757e, 0x77828a, 0x5f6a73];
  const nC = 24, cx0 = 10.42, cw = (17.85 - cx0) / nC;
  for (let i = 0; i < nC; i++) {
    const x = cx0 + i * cw, d = i % 2 ? 0.03 : 0;
    cuad([x, 2.42 + d, -1.3], [x + cw, 2.42 + d, -1.3], [x + cw, 3.12 + d, mz], [x, 3.12 + d, mz], 'metal', cols[(i >> 1) % 12]);
  }
  caja(15.6, 17.0, 2.86, 2.96, 0.6, 0.85, 'liso', 0xb59868);
  // frame
  caja(fx0, fx1, 2.3, 2.42, fz, fz + 0.1, 'metal', OCRE2);
  for (const x of [fx0, fx1 - 0.1])
    cuad([x + 0.05, 2.3, fz], [x + 0.05, 2.98, mz], [x + 0.05, 3.1, mz], [x + 0.05, 2.44, fz], 'metal', OCRE2);
  const posts = [fx0, 12.3, 14.1, 15.9, fx1 - 0.12];
  for (const x of posts) caja(x, x + 0.12, 0, 2.35, fz, fz + 0.12, 'metal', OCRE);
  // front: sheet base, vertical bars above
  for (let i = 0; i < 4; i++) {
    const a = posts[i] + 0.12, b = posts[i + 1];
    caja(a, b, 0, 0.9, fz + 0.03, fz + 0.08, 'metal', OCRE);
    for (let k = 1; k < 8; k++) {
      const x = a + (b - a) * k / 8;
      caja(x - 0.015, x + 0.015, 0.03, 0.87, fz + 0.01, fz + 0.03, 'metal', OCRE2);
    }
    baranda('frente', a, b, 0.9, fz + 0.06, {alto: 1.42, color: OCRE, cada: 0.14});
  }
  // sides
  caja(fx0 + 0.02, fx0 + 0.07, 0, 0.9, fz + 0.1, 0.05, 'metal', OCRE);
  baranda('izq', fz + 0.12, 0.05, 0.9, fx0 + 0.05, {alto: 1.5, color: OCRE, cada: 0.14});
  caja(fx1 - 0.08, fx1 - 0.03, 0, 0.9, fz + 0.1, mz, 'metal', OCRE);
  baranda('der', fz + 0.12, mz, 0.9, fx1 - 0.05, {alto: 1.5, color: OCRE, cada: 0.16});
  caja(fx1 - 0.35, fx1 - 0.03, 0, 2.9, mz - 0.06, mz + 0.05, 'concreto', 0xc4c0b6);

  // ================= BACK =================
  for (const a of [1.6, 4.6, 7.6, 11.4, 14.6]) {
    ventana('fondo', a, a + 1.4, 3.9, 5.1, ZB, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
    ventana('fondo', a, a + 1.4, 1.1, 2.3, ZB, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  }
}
