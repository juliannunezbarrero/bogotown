export const medidas = { ancho: 109.3, fondo: 111.0, alto: 11.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8674a, LAD2 = 0x96583f, CON = 0xaaa59a, CLA = 0xd6d0bf;
  const VID = 0x37444b, MAR = 0x3a3b3a, ROOF = 0x8b8880, OSC = 0x2b2c2d;

  // ---------- helpers ----------
  function prisma(p, y0, y1, mat, col, colTop){
    for (let i = 0; i < 4; i++){
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]],
      colTop === undefined ? mat : 'concreto', colTop === undefined ? col : colTop);
  }
  // Two-storey facade on an oblique wall from P to Q; C is an interior point
  function oblicua(P, Q, C, n){
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    let nx = uz, nz = -ux;
    if ((C[0] - P[0]) * nx + (C[1] - P[1]) * nz > 0){ nx = -nx; nz = -nz; }
    const pt = (s, d) => [P[0] + ux * s + nx * d, P[1] + uz * s + nz * d];
    const band = (s0, s1, y0, y1, d, mat, col) =>
      prisma([pt(s0, -0.05), pt(s1, -0.05), pt(s1, d), pt(s0, d)], y0, y1, mat, col);
    band(0.4, L - 0.4, 3.4, 3.95, 0.2, 'concreto', CON);
    band(0.4, L - 0.4, 7.45, 7.98, 0.2, 'concreto', CON);
    const m = 2.2, w = (L - 2 * m) / n;
    for (let i = 0; i < n; i++){
      const s0 = m + i * w + 0.25, s1 = m + (i + 1) * w - 0.25;
      for (const [y0, y1] of [[1.0, 3.2], [5.1, 7.2]]){
        band(s0, s1, y0, y1, 0.04, 'metal', MAR);
        const half = (s1 - s0) / 2;
        for (let k = 0; k < 2; k++)
          band(s0 + k * half + 0.07, s0 + (k + 1) * half - 0.07, y0 + 0.07, y1 - 0.07, 0.07, 'vidrio', VID);
      }
    }
  }

  // ---------- rear and side volumes ----------
  function volumen(x0, x1, z0, z1, h){
    caja(x0, x1, 0, h, z0, z1, 'ladrillo', LAD);
    techo(x0 + 0.3, x1 - 0.3, z0 + 0.3, z1 - 0.3, h + 0.03, 'concreto', ROOF);
  }
  volumen(14.5, 30.7, 30, 104.0, 7.7);
  volumen(79.2, 96.1, 30, 104.2, 7.7);
  volumen(14.6, 96.0, 50, 67.4, 7.6);
  volumen(44.6, 65.4, 17, 103.5, 7.8);

  function filas(cara, a0, a1, p, n){
    rejilla(a0, a1, 0, 7.6, n, 2, (b0, b1, y0, y1, i, j) => {
      const y = j === 0 ? 1.0 : 5.0;
      ventana(cara, b0 + 0.35, b1 - 0.35, y, y + 2.1, p, {vidrio: VID, marco: MAR, nx: 2});
    });
  }
  filas('izq', 38, 103, 14.5, 14);
  filas('der', 38, 103, 96.1, 14);
  filas('der', 69, 103, 30.7, 7);
  filas('izq', 69, 103, 79.2, 7);
  filas('izq', 69, 102.5, 44.6, 7);
  filas('der', 69, 102.5, 65.4, 7);
  filas('fondo', 15.5, 29.7, 104.0, 3);
  filas('fondo', 80.2, 95.1, 104.2, 3);
  filas('fondo', 45.6, 64.4, 103.5, 4);
  filas('fondo', 32, 43.5, 67.4, 2);
  filas('fondo', 66.5, 78, 67.4, 2);
  filas('der', 31, 49, 30.7, 4);
  filas('izq', 31, 49, 79.2, 4);
  filas('izq', 26, 49, 44.6, 5);
  filas('der', 26, 49, 65.4, 5);

  // ---------- oblique corner wings ----------
  const LA = [21.2, 0.45], LB = [0.5, 12.15], LC = [14.5, 36.2], LD = [35, 24.5];
  const RA = [89.1, 0.55], RB = [108.3, 12.25], RC = [95.9, 36.0], RD = [76, 24.5];
  prisma([LA, LB, LC, LD], 0, 7.9, 'ladrillo', LAD, ROOF);
  prisma([RA, RB, RC, RD], 0, 7.9, 'ladrillo', LAD, ROOF);
  oblicua(LA, LB, [18, 18], 5);
  oblicua(LB, LC, [18, 18], 6);
  oblicua(RA, RB, [92, 18], 5);
  oblicua(RB, RC, [92, 18], 6);

  // ---------- main front bar ----------
  caja(21.2, 69, 0, 8.0, 1.0, 18, 'ladrillo', LAD);
  caja(69, 78, 0, 8.0, 3.0, 18, 'ladrillo', LAD);
  caja(78, 89.0, 0, 8.0, 0.6, 18, 'ladrillo', LAD);
  techo(21.6, 88.6, 3.2, 17.7, 8.04, 'concreto', ROOF);
  filas('fondo', 36, 44, 18, 2);
  filas('fondo', 66, 75.5, 18, 2);

  // Ribbon-window section: recessed glass between projecting bands
  function cinta(x0, x1, n){
    caja(x0, x1, 0, 0.7, 0.55, 1.0, 'ladrillo', LAD2);
    caja(x0, x1, 3.3, 3.95, 0.15, 1.0, 'concreto', CON);
    caja(x0, x1, 3.95, 5.0, 0.35, 1.0, 'ladrillo', LAD);
    caja(x0, x1, 7.1, 8.12, 0.2, 1.0, 'concreto', CON);
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w, b = a + w;
      ventana('frente', a + 0.06, b - 0.06, 5.0, 7.1, 1.0, {vidrio: VID, marco: MAR, nx: 2});
      ventana('frente', a + 0.12, b - 0.12, 0.7, 3.3, 1.0, {vidrio: VID, marco: MAR, nx: 2, ny: 2});
      if (i > 0) caja(a - 0.14, a + 0.14, 0, 3.3, 0.45, 1.0, 'concreto', CON);
    }
  }
  function macizo(x0, x1){
    caja(x0, x1, 0, 8.2, 0.2, 1.05, 'ladrillo', LAD);
    caja(x0, x1, 8.2, 8.32, 0.17, 1.1, 'concreto', CON);
  }
  cinta(21.6, 28.2, 3);
  macizo(28.2, 35.2);
  cinta(35.2, 52, 7);
  macizo(52, 55.6);
  cinta(55.6, 60.4, 2);
  macizo(60.4, 62.2);
  cinta(62.2, 67.6, 2);
  macizo(67.6, 69);

  // Set-back cream volumes above the roof
  caja(22.2, 27.6, 8.0, 10.2, 4, 12, 'liso', CLA);
  caja(22.0, 27.8, 10.2, 10.4, 3.8, 12.2, 'concreto', CON);
  caja(24.2, 26.6, 10.4, 11.3, 6, 10, 'concreto', CON);
  caja(37, 52, 8.0, 9.7, 5, 14, 'liso', CLA);
  caja(36.8, 52.2, 9.7, 9.88, 4.8, 14.2, 'concreto', CON);
  for (let i = 0; i < 5; i++)
    ventana('frente', 38 + i * 2.8, 40 + i * 2.8, 8.6, 9.4, 5, {vidrio: VID, marco: MAR, nx: 2});
  caja(55.2, 64.5, 8.0, 10.1, 4, 13, 'liso', CLA);
  caja(55.0, 64.7, 10.1, 10.28, 3.8, 13.2, 'concreto', CON);

  // ---------- main entrance ----------
  // dark glazed ground floor, deeply recessed
  for (let i = 0; i < 4; i++)
    ventana('frente', 69.15 + i * 1.72, 69.15 + (i + 1) * 1.72 - 0.05, 0.05, 3.2, 3.0,
      {vidrio: 0x263238, marco: OSC, nx: 2, ny: 1});
  // projecting concrete tray / canopy
  caja(69, 78, 3.2, 4.6, 0.15, 3.0, 'concreto', CON);
  // recessed upper windows
  for (let i = 0; i < 4; i++)
    ventana('frente', 69.15 + i * 1.5, 69.15 + (i + 1) * 1.5 - 0.05, 4.6, 6.9, 3.0,
      {vidrio: VID, marco: MAR, nx: 2});
  caja(71.9, 72.15, 4.6, 6.9, 0.8, 1.1, 'concreto', CON);
  // roof fascia
  caja(69, 78, 6.9, 8.1, 0.3, 3.0, 'concreto', CON);
  // brick panel and tall concrete pier
  caja(75.1, 76.3, 0, 6.9, 0.5, 3.0, 'ladrillo', LAD);
  caja(76.3, 77.5, 0, 9.6, 0.13, 1.4, 'concreto', 0xb5b0a5);
  caja(77.5, 78, 0, 6.9, 0.6, 3.0, 'ladrillo', LAD);
  caja(69.0, 69.4, 0, 3.2, 0.5, 0.9, 'concreto', CON);
  // cream box over the entrance
  caja(68.4, 78.6, 8.0, 10.7, 1.1, 12, 'liso', CLA);
  caja(68.2, 78.8, 10.7, 10.9, 0.9, 12.2, 'concreto', 0x8f8b81);

  // ---------- brick block right of the entrance ----------
  caja(78, 89.0, 7.75, 8.15, 0.35, 0.65, 'concreto', CON);
  // dark hanging banner with pale text lines
  caja(78.5, 81.7, 2.6, 6.6, 0.45, 0.6, 'liso', 0x35302f);
  for (let i = 0; i < 4; i++)
    pano('frente', 78.8, 81.4 - (i % 2) * 0.5, 4.9 - i * 0.55, 5.15 - i * 0.55, 0.43, 'liso', 0xc9c4ba);
  caja(82.6, 88.4, 3.4, 3.95, 0.3, 0.65, 'concreto', CON);
  for (let i = 0; i < 3; i++){
    const a = 82.7 + i * 1.9;
    ventana('frente', a, a + 1.75, 5.0, 7.1, 0.6, {vidrio: VID, marco: MAR, nx: 2});
    ventana('frente', a, a + 1.75, 0.9, 3.2, 0.6, {vidrio: VID, marco: MAR, nx: 2});
  }

  // ---------- roof equipment and skylights ----------
  for (let i = 0; i < 4; i++){
    caja(20, 25, 7.7, 8.4, 56 + i * 12, 59 + i * 12, 'metal', 0x9a9d9c);
    caja(85, 90, 7.7, 8.4, 56 + i * 12, 59 + i * 12, 'metal', 0x9a9d9c);
  }
  caja(51, 59, 7.8, 9.8, 54, 62, 'liso', CLA);
  caja(50.8, 59.2, 9.8, 9.95, 53.8, 62.2, 'concreto', CON);
  for (let i = 0; i < 3; i++){
    caja(52, 58, 7.8, 8.3, 72 + i * 10, 76 + i * 10, 'concreto', CON);
    techo(52.3, 57.7, 72.3 + i * 10, 75.7 + i * 10, 8.33, 'vidrio', 0x5d7078);
  }
}
