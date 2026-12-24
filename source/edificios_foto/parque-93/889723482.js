export const medidas = { ancho: 20.0, fondo: 26.9, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb27a60, LAD2 = 0xa66f57, CON = 0xb9b09a, CLARO = 0xc9c5b8;
  const VID = 0x34414b, MAR = 0x25272a, NEGRO = 0x1b1c1e, ROOF = 0x85817a;
  const F = [3.3, 6.2, 9.1, 12.0];
  const T = 14.9, P = 15.8;      // front block: roof slab and parapet
  const TR = 12.0, PR = 12.8;    // lower rear wing
  const X1 = 19.88, ZF = 0.6, ZC = 1.1, ZM = 14.5, ZB = 26.7;

  const soffit = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- MASSING ----------
  caja(4.92, X1, 0, 3.3, 2.2, 5.6, 'ladrillo', LAD2);
  caja(4.92, X1, 3.3, T, ZC, 5.6, 'ladrillo', LAD);
  caja(4.25, X1, 0, T, 5.6, ZM, 'ladrillo', LAD);
  // set-back concrete corner strip, full height
  caja(4.22, 4.92, 0, P, 1.65, 5.6, 'concreto', CON);
  // rear wing, one storey lower
  caja(0.1, X1, 0, TR, ZM, ZB, 'ladrillo', LAD);
  // single-storey volume with terrace on the left
  caja(0.1, 4.25, 0, 3.3, 5.9, ZM, 'liso', CLARO);

  // ---------- MAIN FACADE: brick skin ----------
  const cols = [[6.3, 8.4], [10.3, 14.7], [16.4, 18.6]];
  const piers = [[4.92, 6.3], [8.4, 10.3], [14.7, 16.4], [18.6, X1]];
  for (const [a, b] of piers) caja(a, b, 3.3, P, ZF, ZC, 'ladrillo', LAD);
  cols.forEach(([a, b], c) => {
    for (let i = 0; i < 4; i++) {
      const y0 = F[i] + 0.35, y1 = F[i] + 2.2;
      const below = i === 0 ? 3.3 : F[i - 1] + 2.2;
      const conc = i < 2 || c === 1;
      caja(a, b, below, y0, ZF + 0.06, ZC, conc ? 'concreto' : 'ladrillo', conc ? CLARO : LAD);
      soffit(a, b, ZF + 0.06, ZC, below, conc ? CLARO : LAD2);
      ventana('frente', a, b, y0, y1, ZC, {vidrio: VID, marco: MAR, nx: c === 1 ? 4 : 2, ny: 1});
      baranda('frente', a + 0.02, b - 0.02, y0, ZF + 0.14, {alto: 0.75, color: NEGRO, cada: 0.2});
    }
    caja(a, b, F[3] + 2.2, P, ZF, ZC, 'ladrillo', LAD);
    soffit(a, b, ZF, ZC, F[3] + 2.2, LAD2);
  });

  // ---------- GROUND FLOOR ----------
  caja(4.92, 6.0, 0, 3.3, ZF, 2.2, 'ladrillo', LAD);
  caja(8.0, 10.2, 0, 3.3, ZF, 2.2, 'ladrillo', LAD);
  caja(14.8, X1, 0, 3.3, ZF, 2.2, 'ladrillo', LAD);
  soffit(6.0, 8.0, ZF, 2.2, 3.29, CLARO);
  soffit(10.2, 14.8, ZF, 2.2, 3.29, CLARO);
  // concrete lintels
  caja(10.2, 14.8, 2.75, 3.65, ZF - 0.06, ZF + 0.35, 'concreto', CLARO);
  soffit(10.2, 14.8, ZF - 0.06, ZF + 0.35, 2.75, CLARO);
  caja(6.0, 8.0, 3.0, 3.65, ZF - 0.03, ZF + 0.35, 'concreto', CLARO);
  soffit(6.0, 8.0, ZF - 0.03, ZF + 0.35, 3.0, CLARO);
  // brick brackets beside the garage
  for (const x of [9.75, 14.8]) {
    caja(x, x + 0.45, 2.75, 3.3, ZF - 0.22, ZF, 'ladrillo', LAD2);
    cuad([x, 2.75, ZF - 0.22], [x + 0.45, 2.75, ZF - 0.22], [x + 0.45, 2.2, ZF], [x, 2.2, ZF], 'ladrillo', LAD2);
  }
  // entrance steps, landing and door
  for (let i = 0; i < 4; i++)
    caja(5.5, 8.0, i * 0.16, (i + 1) * 0.16, -0.7 + i * 0.32, ZF, 'ladrillo', 0x9c5e4c);
  caja(6.0, 8.0, 0, 0.64, ZF, 2.2, 'ladrillo', 0x9c5e4c);
  ventana('frente', 6.05, 7.95, 0.64, 2.95, 2.2, {vidrio: 0x20262b, marco: NEGRO, nx: 2, ny: 1, grosor: 0.1});
  for (const x of [6.88, 7.08]) caja(x, x + 0.04, 1.3, 2.1, 2.08, 2.2, 'metal', 0xb0a78c);
  // concrete cheek walls
  caja(4.95, 5.5, 0, 0.85, -0.8, ZF, 'concreto', CON);
  caja(8.0, 9.9, 0, 0.95, -0.8, ZF, 'concreto', CON);
  // street number
  aviso('frente', 8.25, 9.65, 2.0, 2.5, ZF - 0.03, '93B-51', {fondo: LAD, tinta: 0xe8e2d2});
  // garage grille
  pano('frente', 10.2, 14.8, 0, 3.0, 2.17, 'metal', NEGRO);
  for (let i = 0; i < 13; i++)
    caja(10.2, 14.8, 0.12 + i * 0.21, 0.18 + i * 0.21, 2.08, 2.18, 'metal', 0x3a3b3d);
  for (const x of [10.2, 11.7, 13.22, 14.7])
    caja(x, x + 0.1, 0, 2.9, 2.03, 2.18, 'metal', 0x2a2b2d);
  // planter on the right
  caja(15.2, X1, 0, 1.05, -0.8, ZF, 'concreto', CON);
  caja(15.35, X1 - 0.15, 1.05, 1.3, -0.65, ZF - 0.05, 'liso', 0x64803a);

  // ---------- LEFT LOW VOLUME AND TERRACE ----------
  caja(0.1, 0.6, 0, 3.6, 5.85, 6.2, 'ladrillo', LAD);
  ventana('frente', 0.9, 3.9, 1.35, 2.75, 5.9, {vidrio: 0x252c31, marco: NEGRO, nx: 4, ny: 1});
  techo(0.1, 4.25, 5.9, ZM, 3.32, 'concreto', 0xa39a8b);
  caja(0.1, 4.22, 3.3, 3.75, 5.9, 6.08, 'liso', CLARO);
  caja(0.1, 0.28, 3.3, 3.75, 6.08, ZM, 'liso', CLARO);
  baranda('izq', 6.0, ZM, 3.75, 0.19, {alto: 0.5, color: NEGRO, cada: 0.25});

  // ---------- LEFT SIDE, FRONT BLOCK ----------
  for (const [a, b] of [[6.3, 8.9], [10.6, 13.4]]) {
    for (let i = 0; i < 4; i++) {
      const y0 = F[i] + 0.95, y1 = F[i] + 2.4;
      caja(4.19, 4.25, F[i] + 0.05, y0, a, b, 'concreto', CLARO);
      ventana('izq', a, b, y0, y1, 4.25, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
    }
  }
  for (let i = 0; i < 4; i++)
    ventana('izq', 3.7, 5.3, F[i] + 0.7, F[i] + 2.4, 4.22, {vidrio: VID, marco: MAR, nx: 2, ny: 1});

  // ---------- LEFT SIDE, REAR WING ----------
  pano('izq', ZM, ZB, 0, 3.3, 0.08, 'liso', CLARO);
  for (const a of [15.4, 19.2, 23.0]) {
    for (let i = 0; i < 3; i++) {
      const y0 = F[i] + 0.95, y1 = F[i] + 2.4;
      caja(0.04, 0.1, F[i] + 0.05, y0, a, a + 2.7, 'concreto', CLARO);
      ventana('izq', a, a + 2.7, y0, y1, 0.1, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
    }
  }
  // rear wing face over the terrace
  for (let i = 0; i < 3; i++) {
    const y0 = i === 0 ? 3.4 : F[i] + 0.95;
    if (i > 0) caja(1.0, 3.5, F[i] + 0.05, y0, ZM - 0.06, ZM, 'concreto', CLARO);
    ventana('frente', 1.0, 3.5, y0, F[i] + 2.4, ZM, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  }

  // ---------- BACK ----------
  for (let c = 0; c < 5; c++) {
    const a = 1.0 + c * 3.85;
    for (let i = 0; i < 3; i++) {
      const y0 = F[i] + 0.95;
      caja(a, a + 2.6, F[i] + 0.05, y0, ZB, ZB + 0.06, 'concreto', CLARO);
      ventana('fondo', a, a + 2.6, y0, F[i] + 2.4, ZB, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
    }
    ventana('fondo', a + 0.4, a + 2.2, 1.2, 2.5, ZB, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }
  for (const [a, b] of [[6.5, 9.5], [13.5, 16.5]])
    ventana('fondo', a, b, 13.0, 14.3, ZM, {vidrio: VID, marco: MAR, nx: 3, ny: 1});

  // ---------- RIGHT SIDE: mostly blank party wall ----------
  for (let i = 1; i < 4; i++)
    ventana('der', 8.0, 9.6, F[i] + 1.0, F[i] + 2.3, X1, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  for (let i = 1; i < 3; i++)
    ventana('der', 19.5, 21.1, F[i] + 1.0, F[i] + 2.3, X1, {vidrio: VID, marco: MAR, nx: 2, ny: 1});

  // ---------- ROOFS AND PARAPETS ----------
  techo(4.92, X1, ZC, 5.6, T + 0.02, 'concreto', ROOF);
  techo(4.25, X1, 5.6, ZM, T + 0.02, 'concreto', ROOF);
  caja(4.92, 5.12, T, P, ZC, 1.65, 'ladrillo', LAD);
  caja(4.25, 4.45, T, P, 5.6, ZM, 'ladrillo', LAD);
  caja(X1 - 0.2, X1, T, P, ZC, ZM, 'ladrillo', LAD);
  caja(4.45, X1 - 0.2, T, P, ZM - 0.2, ZM, 'ladrillo', LAD);
  // thin concrete copings
  caja(4.92, X1, P, P + 0.08, ZF, ZC, 'concreto', CON);
  caja(4.25, 4.45, P, P + 0.08, 5.6, ZM, 'concreto', CON);
  caja(X1 - 0.2, X1, P, P + 0.08, ZC, ZM, 'concreto', CON);
  caja(4.45, X1 - 0.2, P, P + 0.08, ZM - 0.2, ZM, 'concreto', CON);

  techo(0.1, X1, ZM, ZB, TR + 0.02, 'concreto', ROOF);
  caja(0.1, 0.3, TR, PR, ZM, ZB, 'ladrillo', LAD);
  caja(X1 - 0.2, X1, TR, PR, ZM, ZB, 'ladrillo', LAD);
  caja(0.3, X1 - 0.2, TR, PR, ZB - 0.2, ZB, 'ladrillo', LAD);
  caja(0.3, 4.25, TR, PR, ZM, ZM + 0.2, 'ladrillo', LAD);
  caja(0.1, 0.3, PR, PR + 0.07, ZM, ZB, 'concreto', CON);
  caja(X1 - 0.2, X1, PR, PR + 0.07, ZM, ZB, 'concreto', CON);
  caja(0.3, X1 - 0.2, PR, PR + 0.07, ZB - 0.2, ZB, 'concreto', CON);

  // stair and lift housing, plus roof equipment
  caja(11.0, 14.6, T, 16.8, 9.2, 13.0, 'ladrillo', LAD2);
  caja(10.95, 14.65, 16.8, 16.9, 9.15, 13.05, 'concreto', CON);
  pano('frente', 12.2, 13.1, T + 0.03, 16.6, 9.17, 'metal', 0x55585a);
  caja(7.0, 8.4, T, 15.7, 9.5, 10.7, 'metal', 0x9a9d9e);
  caja(8.0, 9.6, TR, 12.7, 19.0, 20.4, 'metal', 0x9a9d9e);
}
