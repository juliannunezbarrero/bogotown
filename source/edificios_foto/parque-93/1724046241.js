export const medidas = { ancho: 19.2, fondo: 33.7, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BR2 = 0x935a41, BR3 = 0x7d4a36;
  const CO = 0x9c988e, MA = 0x3a3430, GL = 0x56636b, GC = 0xaab3b6, OS = 0x2a2826;
  const VE = 0x4f7033, RO = 0x86807a;
  const sills = [3.8, 6.8, 9.8], tops = [5.9, 8.9, 11.9];

  // vertical prism over a 4-point plan
  function prisma(p, y0, y1, mat, col){
    for (let i = 0; i < 4; i++){
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    for (const y of [y0, y1])
      cuad([p[0][0], y, p[0][1]], [p[1][0], y, p[1][1]], [p[2][0], y, p[2][1]], [p[3][0], y, p[3][1]], mat, col);
  }
  // oblique window from plan point A to B
  function oblicua(A, B, y0, y1, vid){
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L * 0.04, nz = -dx / L * 0.04, g = 0.07 / L;
    cuad([A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], 'vidrio', vid);
    const q = (t0, t1, h0, h1) => {
      const P = (t, h) => [A[0] + dx * t + nx, h, A[1] + dz * t + nz];
      cuad(P(t0, h0), P(t1, h0), P(t1, h1), P(t0, h1), 'metal', MA);
    };
    q(0, 1, y0, y0 + 0.07); q(0, 1, y1 - 0.07, y1);
    q(0, g, y0, y1); q(1 - g, 1, y0, y1);
  }

  // ---------- main masses ----------
  // ground floor with recessed entrance
  caja(0.4, 1.9, 0, 2.6, 1.7, 3.7, 'ladrillo', BR);
  caja(5.2, 15.6, 0, 2.6, 1.7, 3.7, 'ladrillo', BR);
  caja(0.4, 15.6, 0, 2.6, 3.7, 11.7, 'ladrillo', BR);
  // upper floors
  caja(0.4, 15.6, 2.6, 12.4, 1.7, 11.7, 'ladrillo', BR);
  caja(3.5, 15.6, 0, 12.4, 11.7, 15.7, 'ladrillo', BR);
  caja(0.4, 15.6, 0, 12.4, 15.7, 32.5, 'ladrillo', BR);

  // roof and parapets
  techo(0.4, 15.6, 1.7, 11.7, 12.42, 'concreto', RO);
  techo(3.5, 15.6, 11.7, 15.7, 12.42, 'concreto', RO);
  techo(0.4, 15.6, 15.7, 32.5, 12.42, 'concreto', RO);
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, 12.4, 12.92, z0, z1, 'ladrillo', BR);
    caja(x0, x1, 12.92, 13.0, z0, z1, 'ladrillo', BR3);
  };
  par(0.4, 15.6, 1.7, 1.95);
  par(0.4, 0.65, 1.95, 11.45);
  par(0.4, 3.75, 11.45, 11.7);
  par(3.5, 3.75, 11.7, 15.7);
  par(0.4, 3.75, 15.7, 15.95);
  par(0.4, 0.65, 15.95, 32.25);
  par(0.4, 15.6, 32.25, 32.5);
  par(15.35, 15.6, 1.95, 32.25);

  // ---------- left balconies (chamfered brick bands) ----------
  const balc = [[1.6, 1.7], [2.4, 0.65], [4.8, 0.65], [4.8, 1.7]];
  const bandas = [[2.6, 3.8], [5.9, 6.8], [8.9, 9.8], [11.9, 13.0]];
  for (const [b0, b1] of bandas){
    prisma(balc, b0, b1, 'ladrillo', BR);
    // soldier course at the lower edge
    caja(2.4, 4.8, b0, b0 + 0.22, 0.62, 0.65, 'ladrillo', BR2);
  }
  caja(2.4, 4.8, 12.92, 13.0, 0.62, 0.65, 'ladrillo', BR3);
  for (let k = 0; k < 3; k++){
    const s = sills[k], t = tops[k];
    ventana('frente', 0.85, 2.05, s, t, 1.7, {vidrio: k === 0 ? 0x4a4038 : GC, marco: MA});
    ventana('frente', 2.05, 4.8, s, t, 1.7, {vidrio: GL, marco: MA, nx: 3});
    // concrete rail
    const r0 = s + 0.35, r1 = s + 0.58;
    caja(2.4, 4.8, r0, r1, 0.65, 0.8, 'concreto', CO);
    prisma([[1.6, 1.7], [2.4, 0.65], [2.5, 0.8], [1.82, 1.7]], r0, r1, 'concreto', CO);
    caja(2.45, 2.57, s, r0, 0.67, 0.79, 'metal', MA);
    caja(3.6, 3.7, s, r0, 0.67, 0.79, 'metal', MA);
  }
  // third storey balcony is enclosed with glass
  ventana('frente', 2.52, 4.8, 6.8, 8.9, 0.88, {vidrio: 0x8fa3b2, marco: MA, nx: 3, grosor: 0.05});
  oblicua([1.9, 1.7], [2.52, 0.88], 6.8, 8.9, 0x8fa3b2);
  // balcony plants
  caja(3.0, 3.4, 3.8, 4.2, 0.95, 1.35, 'concreto', CO);
  caja(3.14, 3.26, 4.2, 4.75, 1.09, 1.21, 'liso', 0x6b5138);
  cuad([2.6, 4.65, 1.1], [3.2, 4.75, 1.0], [3.8, 4.65, 1.1], [3.2, 5.15, 1.2], 'liso', 0x7f9440);
  cuad([3.2, 4.75, 0.85], [3.6, 4.95, 1.15], [3.2, 5.1, 1.5], [2.8, 4.95, 1.15], 'liso', VE);
  caja(4.2, 4.6, 3.8, 4.3, 0.9, 1.3, 'liso', VE);

  // ---------- projecting shaft and chimney ----------
  caja(4.8, 7.0, 3.6, 15.5, 0.4, 1.9, 'ladrillo', BR);
  caja(4.8, 7.0, 15.5, 15.6, 0.4, 1.9, 'ladrillo', BR3);
  pano('der', 0.75, 1.55, 14.85, 15.35, 7.02, 'liso', OS);
  pano('izq', 0.75, 1.55, 14.85, 15.35, 4.78, 'liso', OS);
  caja(4.8, 7.0, 2.6, 3.6, 1.0, 1.7, 'ladrillo', BR);
  for (let i = 0; i < 4; i++)
    caja(4.8 + 0.07 * i, 7.0 - 0.07 * i, 3.45 - 0.15 * i, 3.6 - 0.15 * i, 0.5 + 0.12 * i, 1.0, 'ladrillo', i % 2 ? BR2 : BR3);

  // ---------- right part with chamfered corner ----------
  const bay = [[7.0, 1.0], [13.0, 1.0], [14.6, 1.7], [7.0, 1.7]];
  const C1 = [12.97, 1.15], C2 = [14.225, 1.7];
  for (const [b0, b1] of bandas){
    prisma(bay, b0, b1, 'ladrillo', BR);
  }
  // darker coping and lintel courses
  caja(7.0, 13.0, 12.92, 13.0, 0.97, 1.0, 'ladrillo', BR3);
  caja(7.0, 13.0, 12.1, 12.3, 0.98, 1.0, 'ladrillo', BR2);
  for (let k = 0; k < 3; k++){
    const s = sills[k], t = tops[k], v = k === 2 ? 0xb9c0c2 : GC;
    caja(7.0, 7.4, s, t, 1.0, 1.7, 'ladrillo', BR);
    if (k < 2){
      caja(8.9, 10.6, s, t, 1.0, 1.7, 'ladrillo', BR);
      ventana('frente', 7.4, 8.9, s, t, 1.15, {vidrio: k === 0 ? 0x65564a : 0x8d9698, marco: MA, ny: 2});
    } else {
      caja(7.4, 10.6, s, 10.6, 1.0, 1.7, 'ladrillo', BR);
      ventana('frente', 7.4, 10.6, 10.6, t, 1.15, {vidrio: v, marco: MA, nx: 2});
    }
    // bay window wrapping the chamfer
    ventana('frente', 10.6, 12.97, s, t, 1.15, {vidrio: v, marco: MA});
    oblicua(C1, C2, s, t, v);
    // dark metal lintel
    caja(k < 2 ? 10.6 : 7.4, 13.0, t - 0.08, t, 0.96, 1.15, 'metal', MA);
    // concrete rail
    caja(10.6, 13.0, s + 0.3, s + 0.55, 0.97, 1.15, 'concreto', CO);
    prisma([[13.0, 0.97], [14.6, 1.68], [14.225, 1.7], [12.97, 1.15]], s + 0.3, s + 0.55, 'concreto', CO);
    // concrete planter
    const p0 = s - 0.4, p1 = s + 0.55;
    caja(7.05, 9.05, p0, p1 - 0.3, 0.5, 1.0, 'concreto', CO);
    caja(7.05, 9.05, p1 - 0.3, p1, 0.42, 0.55, 'concreto', 0xa9a59a);
    caja(7.05, 7.2, p1 - 0.3, p1, 0.55, 1.0, 'concreto', CO);
    caja(8.9, 9.05, p1 - 0.3, p1, 0.55, 1.0, 'concreto', CO);
    if (k < 2) caja(7.25, 8.85, p1 - 0.3, p1 + 0.1, 0.57, 0.98, 'liso', VE);
  }
  // hanging greenery on the lowest planter
  caja(7.0, 8.8, 3.75, 4.42, 0.33, 0.5, 'liso', 0x57792f);
  caja(7.6, 8.85, 3.4, 3.8, 0.35, 0.5, 'liso', VE);

  // ---------- ground floor ----------
  caja(5.2, 7.3, 0, 2.6, 1.0, 1.7, 'ladrillo', BR);
  caja(10.3, 10.9, 0, 2.6, 1.0, 1.7, 'ladrillo', BR);
  caja(7.3, 10.3, 0, 0.5, 1.0, 1.7, 'ladrillo', BR);
  prisma([[10.9, 1.0], [13.0, 1.0], [14.6, 1.7], [10.9, 1.7]], 0, 0.5, 'ladrillo', BR);
  ventana('frente', 7.3, 10.3, 0.5, 2.6, 1.15, {vidrio: 0x87949a, marco: MA, nx: 3});
  ventana('frente', 10.9, 12.97, 0.5, 2.6, 1.15, {vidrio: 0x87949a, marco: MA, nx: 2});
  oblicua(C1, C2, 0.5, 2.6, 0x87949a);
  ventana('frente', 0.75, 1.55, 0.6, 2.3, 1.7, {vidrio: GL, marco: MA});
  // recessed entrance
  pano('frente', 1.9, 5.2, 0, 2.6, 3.68, 'ladrillo', BR3);
  ventana('frente', 2.4, 4.7, 0, 2.4, 3.66, {vidrio: 0x3c3632, marco: 0x4a3226, nx: 3});
  caja(1.9, 5.2, 0, 0.12, 1.5, 3.7, 'ladrillo', BR2);
  // name and address
  aviso('frente', 2.55, 4.65, 3.32, 3.72, 0.6, 'Plaza Museo', {fondo: BR, tinta: 0x2b1d16});
  aviso('frente', 2.55, 4.65, 2.98, 3.26, 0.6, 'Carrera 10 No. 93A-52', {fondo: BR, tinta: 0x2b1d16});
  aviso('frente', 12.1, 12.75, 2.98, 3.32, 0.97, 'Kr 10', {fondo: 0x1f6b45, tinta: 0xffffff});

  // ---------- low annex on the right ----------
  caja(15.6, 18.95, 0, 3.4, 1.9, 32.5, 'ladrillo', BR);
  techo(15.6, 18.95, 1.9, 32.5, 3.42, 'concreto', RO);
  caja(15.6, 18.95, 3.4, 3.75, 1.9, 2.1, 'ladrillo', BR2);
  caja(18.75, 18.95, 3.4, 3.75, 2.1, 32.5, 'ladrillo', BR2);
  ventana('frente', 16.1, 17.0, 0.7, 2.7, 1.9, {vidrio: 0x87949a, marco: MA, ny: 2});

  // ---------- left side ----------
  caja(0.05, 1.5, 0, 15.1, 9.5, 11.0, 'ladrillo', BR);
  caja(0.05, 1.5, 15.1, 15.2, 9.5, 11.0, 'ladrillo', BR3);
  pano('frente', 0.4, 1.15, 14.45, 14.95, 9.48, 'liso', OS);
  pano('izq', 9.85, 10.65, 14.45, 14.95, 0.03, 'liso', OS);
  for (let k = 0; k < 3; k++){
    const s = sills[k], t = tops[k];
    ventana('izq', 3.0, 9.1, s, t, 0.4, {vidrio: k === 0 ? 0x453f3a : GL, marco: MA, nx: 3});
    caja(0.28, 0.4, t, t + 0.22, 2.9, 9.2, 'ladrillo', BR2);
    caja(0.3, 0.4, s - 0.12, s, 2.9, 9.2, 'ladrillo', BR2);
    // side court and rear part
    ventana('izq', 12.5, 14.9, s, t, 3.5, {vidrio: GL, marco: MA, nx: 2});
    rejilla(17.0, 31.5, s, t, 4, 1, (a0, a1, y0, y1) => {
      ventana('izq', a0, a1, y0 + 0.3, y1, 0.4, {vidrio: GL, marco: MA, nx: 2});
    }, {margenX: 0.75, margenY: 0});
    // right side
    for (const [z0, z1] of [[4.5, 6.0], [9.0, 11.4], [14.5, 16.0], [19.0, 21.4], [25.5, 27.9]])
      ventana('der', z0, z1, s + 0.3, t, 15.6, {vidrio: GL, marco: MA, nx: 2});
    // back
    for (const [x0, x1] of [[1.4, 4.8], [6.0, 7.4], [8.6, 10.0], [11.2, 14.6]])
      ventana('fondo', x0, x1, s, t, 32.5, {vidrio: GL, marco: MA, nx: x1 - x0 > 2 ? 3 : 1});
    caja(0.4, 15.6, t + 0.05, t + 0.25, 32.5, 32.56, 'ladrillo', BR2);
  }
  // garage opening and grille on the left side
  pano('izq', 3.2, 8.8, 0, 2.4, 0.38, 'metal', OS);
  for (let i = 0; i <= 14; i++)
    caja(0.32, 0.38, 0, 2.4, 3.2 + i * 0.39, 3.25 + i * 0.39, 'metal', 0x1c1c1c);
  caja(0.3, 0.4, 2.4, 2.6, 3.1, 8.9, 'ladrillo', BR2);
  // back ground floor
  ventana('fondo', 1.4, 6.5, 0.2, 2.5, 32.5, {vidrio: GL, marco: MA, nx: 4});
  ventana('fondo', 9.5, 14.6, 0.2, 2.5, 32.5, {vidrio: GL, marco: MA, nx: 4});

  // ---------- roof elements ----------
  caja(7.2, 11.2, 12.4, 14.6, 13.0, 18.0, 'ladrillo', BR);
  caja(7.1, 11.3, 14.6, 14.75, 12.9, 18.1, 'concreto', CO);
  ventana('izq', 14.6, 15.6, 12.45, 14.3, 7.2, {vidrio: GL, marco: MA});
  for (const [x, z] of [[4.0, 7.0], [10.5, 7.0], [4.0, 24.0], [10.5, 24.0]]){
    caja(x, x + 1.8, 12.4, 12.75, z, z + 1.8, 'concreto', CO);
    techo(x + 0.12, x + 1.68, z + 0.12, z + 1.68, 12.77, 'vidrio', 0x8fa3b2);
  }
  caja(14.0, 15.35, 12.4, 14.9, 21.0, 22.4, 'ladrillo', BR);
  caja(14.0, 15.35, 14.9, 15.0, 21.0, 22.4, 'ladrillo', BR3);
}
