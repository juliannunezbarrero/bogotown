export const medidas = { ancho: 26.1, fondo: 32.6, alto: 22.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe9e4d3, CREMA2 = 0xd8cda6, LAD = 0xb96a4b, LAD2 = 0xa65a3f, BLANCO = 0xf1f1ee;
  const NEGRO = 0x23262a, VID = 0x6f8794, VCLARO = 0xb4c1c6, ALU = 0xc3c7c8, GRIS = 0x8d8c86, SILL = 0xddd4b4;
  const Y0 = 3.4, H = 2.7, N = 6, YT = 20.0, YP = 20.7, ZC = 9, ZB = 32.2;
  const yf = i => 3.8 + H * i;

  // four-sided prism, for the oblique balconies
  function prisma(p, y0, y1, mat, col){
    for (let k = 0; k < 4; k++){
      const a = p[k], b = p[(k + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], mat, col);
    cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], 'liso', BLANCO);
  }
  function reja(a, b, y, n){
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L * 0.025, uz = dz / L * 0.025;
    for (let k = 0; k < 5; k++){
      const h = y + 0.14 + k * 0.17, t = k === 4 ? 0.06 : 0.03;
      cuad([a[0], h, a[1]], [b[0], h, b[1]], [b[0], h + t, b[1]], [a[0], h + t, a[1]], 'metal', NEGRO);
    }
    for (let k = 0; k <= n; k++){
      const x = a[0] + dx * k / n, z = a[1] + dz * k / n;
      cuad([x - ux, y - 0.02, z - uz], [x + ux, y - 0.02, z + uz], [x + ux, y + 0.88, z + uz], [x - ux, y + 0.88, z - uz], 'metal', NEGRO);
    }
  }
  function soffit(x0, x1, z0, z1){
    cuad([x0, Y0, z0], [x1, Y0, z0], [x1, Y0, z1], [x0, Y0, z1], 'liso', BLANCO);
  }

  // ---------- MASSING ----------
  caja(4.2, 22.1, 0, YT, ZC, ZB, 'liso', CREMA);
  // stepped front volumes, following the oblique street line
  const vols = [
    [4.0, 5.4, 3.6, 'liso', CREMA2],
    [5.4, 8.8, 2.9, 'liso', CREMA],
    [8.8, 13.6, 4.4, 'liso', CREMA],
    [13.6, 17.2, 5.6, 'ladrillo', LAD],
    [17.2, 20.2, 8.2, 'liso', CREMA],
    [20.2, 22.1, 7.15, 'liso', CREMA]
  ];
  vols.forEach((v, i) => {
    caja(v[0], v[1], Y0, YT, v[2], ZC + 0.1, v[3], v[4]);
    soffit(v[0], v[1], v[2], ZC + 0.1);
    caja(v[0], v[1], YT, YP, v[2], v[2] + 0.2, v[3], v[4]);
    if (i !== 4) caja(v[0], v[1], Y0 - 0.02, 3.75, v[2] - 0.07, v[2] + 0.1, 'liso', BLANCO);
    baranda('frente', v[0] + 0.05, v[1] - 0.05, YP, v[2] + 0.1, {alto: 0.85, vidrio: 0xa9c0c8, color: ALU});
    if (i > 0){
      const u = vols[i - 1], za = Math.min(u[2], v[2]), zb = Math.max(u[2], v[2]) + 0.2;
      const w = u[2] < v[2] ? u : v;
      const xa = u[2] < v[2] ? v[0] - 0.2 : v[0];
      caja(xa, xa + 0.2, YT, YP, za, zb, w[3], w[4]);
    }
  });

  // left balcony bay
  caja(0.3, 4.2, Y0, YT, 2.9, 8.05, 'liso', CREMA2);
  soffit(0, 4.2, 1.9, 8.05);
  caja(0, 0.45, Y0, YP, 1.9, 5.0, 'ladrillo', LAD);
  caja(0.12, 0.45, Y0, YP, 5.0, 5.25, 'liso', CREMA2);
  caja(0, 0.45, Y0, YP, 5.25, 8.1, 'ladrillo', LAD);
  caja(0.3, 4.2, Y0, YP, 7.9, 8.12, 'ladrillo', LAD);
  caja(0.45, 4.2, YT, YP, 2.9, 3.1, 'liso', CREMA2);
  baranda('izq', 2.0, 8.0, YP, 0.2, {alto: 0.85, vidrio: 0xa9c0c8, color: ALU});

  // ---------- BALCONIES ----------
  const bA = [[0.05, 0.5], [4.0, 1.5], [4.0, 2.95], [0.05, 2.95]];
  const bE = [[17.2, 5.75], [20.2, 7.0], [20.2, 8.25], [17.2, 8.25]];
  prisma([[0.12, 0.6], [3.95, 1.6], [3.95, 2.95], [0.12, 2.95]], 3.33, 3.6, 'liso', BLANCO);
  prisma([[17.2, 5.7], [20.2, 6.95], [20.2, 8.25], [17.2, 8.25]], 3.33, 3.7, 'liso', BLANCO);
  for (let i = 0; i <= N; i++){
    const y = yf(i);
    prisma(bA, y - 0.25, i < N ? y + 0.5 : YP, 'ladrillo', LAD);
    prisma(bE, y - 0.25, i < N ? y + 0.42 : YP, 'liso', CREMA);
    if (i === N) continue;
    reja([0.12, 0.6], [3.93, 1.57], y + 0.5, 4);
    reja([3.93, 1.57], [3.93, 2.9], y + 0.5, 1);
    reja([0.12, 0.6], [0.12, 1.92], y + 0.5, 1);
    reja([17.22, 5.85], [20.12, 7.06], y + 0.42, 4);
    reja([20.12, 7.06], [20.12, 8.2], y + 0.42, 1);
    ventana('frente', 0.9, 3.5, y + 0.3, y + 2.35, 2.9, {vidrio: VID, marco: ALU, nx: 3});
    ventana('frente', 17.35, 20.1, y + 0.3, y + 2.4, 8.2, {vidrio: VCLARO, marco: ALU, nx: 3});
  }

  // ---------- FRONT WINDOWS ----------
  for (let i = 0; i < N; i++){
    const y = yf(i);
    // cream volume, wide corner window
    ventana('frente', 5.5, 8.4, y + 0.75, y + 2.35, 2.9, {vidrio: VID, marco: ALU});
    ventana('izq', 2.95, 3.52, y + 0.75, y + 2.35, 5.4, {vidrio: VID, marco: ALU});
    caja(5.35, 8.5, y + 0.63, y + 0.75, 2.78, 3.0, 'liso', SILL);
    // second cream volume, off-centre slider
    ventana('frente', 9.4, 12.2, y + 0.75, y + 2.3, 4.4, {vidrio: 0x9aa9b0, marco: ALU, nx: 2});
    caja(9.25, 12.35, y + 0.62, y + 0.75, 4.27, 4.5, 'liso', SILL);
    pano('frente', 8.82, 13.58, y - 0.02, y + 0.01, 4.385, 'liso', 0xc9c4b2);
    // brick tower, one narrow window per floor
    ventana('frente', 14.9, 16.05, y + 0.6, y + 2.4, 5.6, {vidrio: VID, marco: 0x9a9d9c});
    pano('frente', 14.8, 16.15, y + 2.4, y + 2.63, 5.585, 'ladrillo', LAD2);
    caja(14.8, 16.15, y + 0.48, y + 0.6, 5.47, 5.7, 'liso', SILL);
    caja(15.75, 16.0, y + 0.2, y + 0.42, 5.55, 5.7, 'metal', 0xb9ad94);
    // glazed right corner with white spandrels
    ventana('frente', 20.25, 22.05, y + 0.5, y + 2.25, 7.15, {vidrio: VCLARO, marco: ALU});
    ventana('der', 7.2, 9.0, y + 0.5, y + 2.25, 22.1, {vidrio: VCLARO, marco: ALU});
    caja(20.2, 22.2, y + 0.4, y + 0.5, 7.03, 7.3, 'liso', SILL);
  }
  // soldier-course band at the tower foot
  pano('frente', 13.62, 17.18, 3.76, 4.1, 5.58, 'ladrillo', LAD2);

  // ---------- GROUND FLOOR: garage ----------
  caja(0.1, 0.5, 0, Y0, 6.0, 8.05, 'liso', CREMA2);
  caja(3.8, 4.25, 0, Y0, 3.3, ZC + 0.1, 'liso', CREMA2);
  caja(3.4, 4.35, 0, 0.8, 2.9, 3.9, 'ladrillo', LAD);
  pano('frente', 4.7, 8.4, 0, 2.1, ZC - 0.03, 'liso', 0x17181a);
  ventana('frente', 5.4, 8.3, 2.25, 3.25, ZC, {vidrio: 0x7f8b8c, marco: ALU, nx: 3});

  // ---------- GROUND FLOOR: sign wall and meters ----------
  caja(8.8, 13.5, 0, Y0, 4.9, ZC + 0.1, 'ladrillo', LAD);
  pano('izq', 4.92, ZC, 0, Y0, 8.78, 'liso', CREMA2);
  aviso('frente', 9.1, 12.5, 2.5, 2.85, 4.87, 'EDIFICIO SANTA SOFIA 140', {fondo: LAD, tinta: 0x2a1d18});
  aviso('frente', 9.9, 11.8, 2.2, 2.42, 4.87, 'CRA. 9ª Nº 140-69', {fondo: LAD, tinta: 0x2a1d18});
  caja(10.6, 10.9, 3.05, 3.25, 4.75, 4.95, 'metal', 0xd8d8d0);
  caja(8.8, 11.9, 1.35, 1.5, 4.68, 4.95, 'ladrillo', LAD2);
  rejilla(8.85, 11.85, 0.3, 1.35, 3, 1, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 4.8, 4.95, 'metal', 0x35383a);
    rejilla(a0 + 0.05, a1 - 0.05, y0 + 0.1, y1 - 0.1, 3, 2, (b0, b1, c0, c1) => {
      caja(b0, b1, c0, c1, 4.74, 4.82, 'metal', 0xb9b39f);
    }, {margenX: 0.05, margenY: 0.08});
  }, {margenX: 0.03, margenY: 0});

  // ---------- GROUND FLOOR: stairs, entrance, lobby ----------
  caja(13.4, 15.7, 0, Y0, 7.8, ZC + 0.1, 'ladrillo', LAD);
  for (let k = 0; k < 7; k++){
    caja(13.7, 15.5, 0, 1.2 * (k + 1) / 7, 5.05 + 0.3 * k, 7.85, 'concreto', 0x737a80);
  }
  ventana('frente', 13.65, 15.4, 1.2, 3.3, 7.8, {vidrio: 0x37444a, marco: 0x7b8082, nx: 2});
  pano('frente', 13.75, 15.3, 2.1, 2.25, 7.71, 'liso', 0xc6cecf);
  caja(13.4, 13.7, 0, 0.75, 5.05, 7.0, 'ladrillo', LAD);
  caja(15.5, 15.8, 0, 1.0, 5.3, 6.8, 'ladrillo', LAD);
  [13.78, 15.42].forEach(x => {
    cuad([x, 1.05, 5.15], [x, 2.1, 7.1], [x, 2.16, 7.1], [x, 1.11, 5.15], 'metal', 0x6b6f72);
    [5.17, 6.1, 7.05].forEach(z => {
      const t = (z - 5.15) / 1.95;
      caja(x - 0.02, x + 0.02, 0.1, 1.08 + 1.05 * t, z - 0.02, z + 0.02, 'metal', 0x6b6f72);
    });
  });
  caja(15.55, 18.6, 0, Y0, 6.6, ZC + 0.1, 'ladrillo', LAD);
  ventana('frente', 15.8, 18.45, 1.15, 3.25, 6.6, {vidrio: 0x5b7079, marco: 0x55595b, nx: 3});
  pano('frente', 16.75, 18.35, 1.3, 2.4, 6.51, 'vidrio', 0xa3b2b8);
  ventana('izq', 6.75, 7.65, 1.25, 3.25, 15.55, {vidrio: 0x5b7079, marco: 0x55595b});
  ventana('der', 6.7, 8.1, 1.15, 3.25, 18.6, {vidrio: 0x5b7079, marco: 0x55595b});
  caja(18.5, 22.1, 0, Y0, 8.2, ZC + 0.1, 'ladrillo', LAD);
  caja(19.0, 19.2, 2.75, 3.0, 8.05, 8.25, 'metal', NEGRO);
  caja(20.6, 20.9, 2.75, 2.95, 8.0, 8.25, 'metal', 0xd8d8d0);
  // single-storey brick wing on the right
  caja(22.0, 25.95, 0, 3.2, 8.45, 11.85, 'ladrillo', LAD);
  caja(22.1, 26.0, 3.2, 3.3, 8.42, 11.88, 'concreto', 0xa9826c);
  // brick planters attached to the front
  caja(15.8, 18.6, 0, 0.55, 6.0, 6.65, 'ladrillo', LAD);
  techo(15.9, 18.5, 6.1, 6.6, 0.57, 'liso', 0x8f9a35);
  caja(18.6, 22.0, 0, 0.55, 7.15, 8.25, 'ladrillo', LAD);
  techo(18.7, 21.9, 7.25, 8.2, 0.57, 'liso', 0x8f9a35);

  // ---------- LEFT SIDE (x = 4.2) ----------
  caja(4.1, 4.4, 0, YP, 15.2, 21.2, 'ladrillo', LAD);
  caja(4.12, 4.4, 0, YP, 28.0, ZB, 'ladrillo', LAD);
  // ---------- RIGHT SIDE (x = 22.1) ----------
  caja(21.9, 22.18, 0, YP, 13.0, 17.0, 'ladrillo', LAD);
  caja(21.9, 22.18, 0, YP, 25.5, ZB, 'ladrillo', LAD);
  for (let i = 0; i < N; i++){
    const y = yf(i);
    [[8.7, 11.3], [12.0, 14.6], [21.8, 24.2], [24.9, 27.4]].forEach(w => {
      ventana('izq', w[0], w[1], y + 0.8, y + 2.25, 4.2, {vidrio: VID, marco: ALU, nx: 2});
      caja(4.08, 4.3, y + 0.68, y + 0.8, w[0] - 0.1, w[1] + 0.1, 'liso', SILL);
    });
    [[10.0, 12.4], [17.8, 20.4], [21.9, 24.5]].forEach(w => {
      ventana('der', w[0], w[1], y + 0.8, y + 2.25, 22.1, {vidrio: VID, marco: ALU, nx: 2});
      caja(22.0, 22.2, y + 0.68, y + 0.8, w[0] - 0.1, w[1] + 0.1, 'liso', SILL);
    });
    // ---------- BACK ----------
    [[5.2, 7.8], [8.6, 10.6], [15.7, 17.7], [18.5, 21.1]].forEach(w => {
      ventana('fondo', w[0], w[1], y + 0.8, y + 2.25, ZB, {vidrio: VID, marco: ALU, nx: 2});
    });
    ventana('fondo', 12.6, 13.7, y + 0.6, y + 2.3, ZB + 0.1, {vidrio: VID, marco: ALU});
  }
  caja(11.3, 15.0, 0, YP, ZB - 0.2, ZB + 0.1, 'ladrillo', LAD);
  ventana('fondo', 5.5, 8.5, 1.0, 2.6, ZB, {vidrio: VID, marco: ALU, nx: 3});
  ventana('fondo', 17.8, 20.8, 1.0, 2.6, ZB, {vidrio: VID, marco: ALU, nx: 3});

  // ---------- ROOF ----------
  caja(4.2, 4.4, YT, YP, 8.0, ZB, 'liso', CREMA);
  caja(21.9, 22.1, YT, YP, 7.15, ZB, 'liso', CREMA);
  caja(4.2, 22.1, YT, YP, ZB - 0.2, ZB, 'liso', CREMA);
  techo(4.4, 21.9, 9.1, ZB - 0.2, YT + 0.02, 'concreto', GRIS);
  baranda('izq', 8.2, ZB - 0.1, YP, 4.3, {alto: 0.85, vidrio: 0xa9c0c8, color: ALU});
  baranda('der', 7.3, ZB - 0.1, YP, 22.0, {alto: 0.85, vidrio: 0xa9c0c8, color: ALU});
  baranda('fondo', 4.4, 21.9, YP, ZB - 0.1, {alto: 0.85, vidrio: 0xa9c0c8, color: ALU});
  // stair and lift housing, set back out of view from the street
  caja(11.0, 15.4, YT, 22.45, 17.5, 22.5, 'ladrillo', LAD);
  caja(10.9, 15.5, 22.45, 22.6, 17.4, 22.6, 'concreto', 0xb5b1a5);
  pano('frente', 12.6, 13.5, YT, 22.1, 17.48, 'metal', 0x5d6264);
}
