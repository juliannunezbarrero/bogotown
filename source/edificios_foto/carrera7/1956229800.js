export const medidas = { ancho: 17.4, fondo: 27.6, alto: 21.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8614a, LAD2 = 0x9c5742, CON = 0xa9a597, CON2 = 0xbab8ae;
  const MAR = 0x3b2f2a, VID = 0x55646e, CLARO = 0x9fb0b0, OSC = 0x2b2928, TECHO = 0x77746d;

  // four-point prism with top and bottom caps
  const prisma = (p, y0, y1, mat, col) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    for (const y of [y0, y1])
      cuad([p[0][0], y, p[0][1]], [p[1][0], y, p[1][1]], [p[2][0], y, p[2][1]], [p[3][0], y, p[3][1]], mat, col);
  };
  const bloque = (x0, x1, y0, y1, z0, z1, mat, col) =>
    prisma([[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y0, y1, mat, col);
  // panel on an oblique wall A->B
  const obl = (A, B, t0, t1, y0, y1, off, mat, col) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L * off, nz = -dx / L * off;
    const P = (t, y) => [A[0] + dx * t + nx, y, A[1] + dz * t + nz];
    cuad(P(t0, y0), P(t1, y0), P(t1, y1), P(t0, y1), mat, col);
  };
  const ventObl = (A, B, t0, t1, y0, y1, n, col) => {
    obl(A, B, t0, t1, y0, y1, 0.03, 'metal', MAR);
    const w = (t1 - t0) / n, g = 0.015;
    for (let i = 0; i < n; i++)
      obl(A, B, t0 + i * w + g, t0 + (i + 1) * w - g, y0 + 0.08, y1 - 0.08, 0.06, 'vidrio', col);
  };
  // wide panes with a narrow opening sash, as on the facade
  const ventanal = (a0, a1, y0, y1, p, col, f) => {
    const w = a1 - a0, m0 = a0 + w * f, m1 = m0 + w * 0.11;
    ventana('frente', a0, m0, y0, y1, p, {vidrio: col, marco: MAR});
    ventana('frente', m0, m1, y0, y1, p, {vidrio: col, marco: MAR, ny: 2});
    ventana('frente', m1, a1, y0, y1, p, {vidrio: col, marco: MAR, nx: 2});
  };

  // ---------- LEFT TOWER: LOWER FLOORS ----------
  caja(1.2, 3.8, 0, 5.3, 2.3, 8, 'ladrillo', LAD);
  caja(3.8, 6.0, 0, 5.3, 3.0, 8, 'concreto', CON);
  prisma([[6, 3], [7.7, 4.5], [7.7, 8], [6, 8]], 0, 5.3, 'concreto', CON);
  caja(1.3, 13.2, 0, 5.3, 8, 22, 'ladrillo', LAD2);
  aviso('frente', 1.5, 3.1, 2.35, 3.25, 2.26, '92A-28', {fondo: LAD, tinta: 0x3a2722});
  ventana('frente', 3.9, 5.95, 0.25, 2.1, 3.0, {vidrio: CLARO, marco: MAR, nx: 3});
  ventana('frente', 3.9, 5.95, 3.6, 5.2, 3.0, {vidrio: VID, marco: MAR, nx: 2});
  // planter and window bars
  prisma([[3.2, 1.65], [6.5, 1.65], [7.1, 3.99], [3.2, 3.99]], 2.1, 3.65, 'ladrillo', LAD);
  baranda('frente', 3.9, 5.95, 3.65, 2.8, {alto: 1.5, color: 0x4a403a, cada: 0.17});
  aviso('frente', 5.0, 5.6, 4.0, 4.45, 2.75, 'SE VENDE', {fondo: 0xb3262b, tinta: 0xffffff});
  // recessed garage access at the left
  caja(0.05, 1.3, 0, 3.6, 5, 12, 'ladrillo', LAD2);
  pano('frente', 0.12, 1.15, 0, 2.4, 4.96, 'metal', OSC);
  for (let i = 0; i < 6; i++)
    caja(0.16 + i * 0.17, 0.2 + i * 0.17, 0, 2.4, 4.91, 4.97, 'metal', 0x15151a);

  // ---------- LEFT TOWER: UPPER FLOORS ----------
  caja(1.3, 5.7, 5.3, 16.5, 2.0, 22, 'ladrillo', LAD);
  prisma([[4.5, 1.5], [6, 1.5], [7.65, 4.5], [4.5, 4.5]], 5.3, 15.1, 'ladrillo', LAD);
  bloque(0.02, 4.5, 5.3, 6.9, 1.5, 7, 'ladrillo', LAD);
  for (const y of [8.4, 11.1, 13.8])
    bloque(0.85, 4.5, y, y + 1.3, 1.5, 5.5, 'ladrillo', LAD);
  for (const y of [6.9, 9.7, 12.4]) {
    const h = y === 6.9 ? 1.5 : 1.4;
    ventanal(1.35, 4.48, y, y + h, 2.0, VID, 0.32);
    ventana('izq', 2.05, 4.6, y, y + h, 1.3, {vidrio: VID, marco: MAR, nx: 2});
  }
  // top floor: recessed, glazed around the corner
  const T0 = [5.7, 2.0], T1 = [7.2, 4.6];
  prisma([[1.35, 2.02], T0, T1, [1.35, 4.6]], 15.1, 16.5, 'ladrillo', LAD);
  ventanal(1.35, 5.65, 15.1, 16.5, 2.0, CLARO, 0.33);
  ventObl(T0, T1, 0.02, 0.45, 15.12, 16.48, 2, CLARO);
  ventana('izq', 2.05, 4.6, 15.1, 16.5, 1.3, {vidrio: CLARO, marco: MAR, nx: 2});

  // ---------- CONCRETE VOLUME ----------
  caja(7.6, 16.8, 0, 9.6, 4.5, 15, 'concreto', CON);
  bloque(7.6, 16.85, 9.45, 9.62, 4.44, 4.8, 'concreto', 0x969287);
  techo(14.05, 16.7, 4.9, 14.9, 9.63, 'concreto', TECHO);
  ventanal(9.2, 14.2, 6.9, 8.35, 4.5, CLARO, 0.2);
  ventana('frente', 9.0, 9.6, 3.35, 5.2, 4.5, {vidrio: CLARO, marco: MAR});
  ventana('frente', 9.6, 11.65, 3.35, 5.2, 4.5, {vidrio: CLARO, marco: MAR, nx: 2});
  ventana('frente', 9.0, 11.35, 0.2, 2.3, 4.5, {vidrio: 0x4b4a46, marco: MAR, nx: 3});
  baranda('frente', 9.05, 11.3, 0.2, 4.4, {alto: 2.05, color: 0x4a3a32, cada: 0.17});

  // ---------- FRONT RIGHT BRICK BLOCK ----------
  const F0 = [11.4, 4.6], F1 = [12.3, 0.05];
  const planta = [F1, [17.3, 0.05], [17.3, 4.6], F0];
  prisma(planta, 0, 3.2, 'ladrillo', LAD);
  prisma(planta, 5.3, 7.2, 'ladrillo', LAD);
  bloque(15.7, 17.3, 3.2, 5.3, 0.05, 4.6, 'ladrillo', LAD);
  const G0 = [11.65, 4.6], G1 = [12.5, 0.3];
  prisma([G1, [15.7, 0.3], [15.7, 4.6], G0], 3.2, 5.3, 'liso', 0x55524d);
  ventana('frente', 12.5, 15.2, 3.2, 5.3, 0.3, {vidrio: CLARO, marco: MAR, nx: 2});
  ventana('frente', 15.2, 15.7, 3.2, 5.3, 0.3, {vidrio: VID, marco: MAR});
  ventObl(G0, G1, 0.01, 0.99, 3.22, 5.28, 4, CLARO);
  ventObl(F0, F1, 0.03, 0.55, 0.9, 2.3, 3, 0x4b4a46);
  // concrete plinth and soldier course coping
  caja(12.3, 17.3, 0, 0.25, 0, 0.3, 'concreto', 0x8e887c);
  caja(12.27, 17.32, 7.0, 7.24, 0.01, 0.3, 'ladrillo', LAD2);
  obl(F0, F1, 0, 1, 7.0, 7.23, 0.03, 'ladrillo', LAD2);
  techo(12.35, 17.25, 0.35, 4.45, 7.22, 'concreto', TECHO);

  // ---------- RIGHT UPPER TOWER ----------
  caja(5.7, 13.2, 5.3, 16.5, 5.0, 22, 'ladrillo', LAD);
  bloque(7.2, 8.8, 9.6, 16.5, 4.52, 5.2, 'ladrillo', LAD);
  for (const y of [11.1, 13.8])
    prisma([[8.8, 4.52], [13.4, 4.52], [13.75, 5.0], [13.75, 5.95]], y, y + 1.3, 'ladrillo', LAD);
  for (const y of [11.1, 13.8])
    bloque(8.8, 13.3, y + 0.01, y + 1.29, 4.54, 5.1, 'ladrillo', LAD);
  for (const y of [9.65, 12.4, 15.1]) {
    ventanal(8.82, 13.2, y, y + 1.4, 5.0, VID, 0.36);
    ventana('der', 5.05, 5.88, y, y + 1.4, 13.2, {vidrio: VID, marco: MAR});
  }

  // concrete party wall on the right
  caja(13.15, 14.0, 9.5, 20.6, 5.9, 16, 'concreto', CON2);
  for (const y of [10.2, 12.9, 15.6]) {
    ventana('der', 12.6, 14.2, y, y + 1.3, 14.0, {vidrio: VID, marco: MAR, nx: 2});
    ventana('der', 17.2, 20.6, y, y + 1.2, 13.2, {vidrio: VID, marco: MAR, nx: 3});
  }

  // ---------- CORNICE AND TERRACE ----------
  const C0 = [6.2, 1.0], C1 = [8.0, 3.9];
  prisma([[0.4, 1.0], C0, C1, [0.4, 3.9]], 16.5, 18.1, 'ladrillo', LAD);
  bloque(0.4, 13.8, 16.5, 18.1, 3.9, 5.89, 'ladrillo', LAD);
  bloque(0.4, 13.2, 16.5, 18.1, 5.89, 8, 'ladrillo', LAD);
  caja(1.3, 13.2, 16.5, 18.1, 8, 22, 'ladrillo', LAD);
  techo(0.7, 6.0, 1.3, 3.9, 18.12, 'concreto', TECHO);
  techo(0.7, 13.1, 4.2, 8, 18.12, 'concreto', TECHO);
  techo(1.5, 13.0, 8, 21.8, 18.12, 'concreto', TECHO);
  const br = {alto: 0.6, color: 0x2c2c2e, cada: 0.45};
  baranda('frente', 0.5, 6.15, 18.1, 1.12, br);
  baranda('izq', 1.12, 7.9, 18.1, 0.5, br);
  baranda('frente', 7.95, 13.7, 18.1, 4.02, br);
  baranda('der', 4.02, 5.85, 18.1, 13.7, br);
  obl(C0, C1, 0, 1, 18.64, 18.7, -0.1, 'metal', 0x2c2c2e);
  for (let i = 0; i <= 7; i++)
    obl(C0, C1, i / 7 * 0.98, i / 7 * 0.98 + 0.012, 18.1, 18.7, -0.1, 'metal', 0x2c2c2e);

  // ---------- PENTHOUSE AND STAIR TOWER ----------
  caja(8.3, 13.15, 18.1, 19.3, 6.5, 15.5, 'ladrillo', LAD2);
  ventana('frente', 8.6, 13.0, 18.15, 19.25, 6.5, {vidrio: VID, marco: MAR, nx: 5});
  bloque(8.1, 13.14, 19.25, 20.55, 5.5, 15.6, 'ladrillo', LAD);
  techo(8.3, 13.1, 5.7, 15.4, 20.57, 'concreto', TECHO);
  caja(5.4, 8.05, 18.1, 21.5, 7.6, 11.5, 'concreto', 0xc9c8c1);
  for (let i = 0; i < 4; i++) {
    const x = 5.7 + i * 0.55;
    ventana('frente', x, x + 0.38, 20.75, 21.1, 7.6, {vidrio: OSC, marco: 0x77756f, grosor: 0.04, saliente: 0.03});
  }

  // ---------- LEFT SIDE, BACK, REAR ANNEX ----------
  for (const y of [6.9, 9.7, 12.4, 15.1]) {
    for (const z of [10, 14, 18])
      ventana('izq', z, z + 1.6, y, y + 1.3, 1.3, {vidrio: VID, marco: MAR, nx: 2});
    for (const x of [2, 5.8, 9.6])
      ventana('fondo', x, x + 2.8, y, y + 1.4, 22, {vidrio: VID, marco: MAR, nx: 3});
  }
  caja(1.3, 13.2, 0, 3.2, 22, 27.4, 'ladrillo', LAD2);
  techo(1.5, 13.0, 22.1, 27.2, 3.22, 'concreto', TECHO);
  for (const x of [2.2, 6, 9.8])
    ventana('fondo', x, x + 2.4, 0.9, 2.5, 27.4, {vidrio: VID, marco: MAR, nx: 2});
}
