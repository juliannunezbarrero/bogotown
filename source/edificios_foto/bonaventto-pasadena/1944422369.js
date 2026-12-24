export const medidas = { ancho: 12.1, fondo: 23.8, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa3674a, LAD2 = 0x8c563f, CON = 0x8d8c88, CON2 = 0xa3a19b;
  const VID = 0x54626a, VOSC = 0x2c3338, MAR = 0x3b3a38, ALU = 0xa9adb0, CORT = 0xcfd2cf;
  const X0 = 0.1, X1 = 12.05, ZF = 0.5, ZR = 1.9;
  const B0 = 2.65, TOP = 14.1, ROOF = 13.95;
  const F = [3.15, 5.85, 8.55, 11.25];

  const soffit = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // ---------- Main volumes ----------
  caja(X0, X1, B0, ROOF, ZR, 9.25, 'ladrillo', LAD);
  caja(X0, 6.2, 0, B0, 2.6, 9.25, 'ladrillo', LAD2);
  caja(6.2, X1, 0, B0, 7.5, 9.25, 'concreto', 0x4a4846);
  caja(11.85, X1, 0, B0, ZF, 7.5, 'ladrillo', LAD2);
  caja(3.75, 8.25, 0, ROOF, 9.25, 13.15, 'ladrillo', LAD);
  caja(X0, 11.95, 0, ROOF, 13.15, 23.6, 'ladrillo', LAD);
  soffit(X0, X1, ZF, 7.5, B0 - 0.01, 'concreto', 0x77746f);

  // ---------- Front layer ----------
  caja(X0, 3.9, B0, TOP, ZF, ZR, 'ladrillo', LAD);
  caja(6.3, 7.6, B0, TOP, ZF - 0.06, ZR, 'ladrillo', LAD);
  caja(9.8, X1, B0, 10.7, ZF, ZR, 'ladrillo', LAD);
  // soldier course along the bottom edge
  pano('frente', X0, 3.9, B0, B0 + 0.25, ZF - 0.015, 'ladrillo', LAD2);
  pano('frente', 9.8, X1, B0, B0 + 0.25, ZF - 0.015, 'ladrillo', LAD2);

  // chimney over the central pier
  caja(6.3, 7.6, TOP, 14.95, ZF - 0.06, ZR, 'ladrillo', LAD);
  caja(6.22, 7.68, 14.95, 15.07, ZF - 0.14, ZR + 0.08, 'concreto', CON);
  caja(6.55, 7.35, 15.07, 15.4, 0.75, 1.65, 'ladrillo', LAD2);
  caja(6.47, 7.43, 15.4, 15.5, 0.67, 1.73, 'concreto', CON);

  // top floor in concrete
  caja(3.9, 6.3, 10.7, TOP, ZF, ZR, 'concreto', CON);
  soffit(3.9, 6.3, ZF, ZR, 10.69, 'concreto', CON2);
  caja(7.6, X1, 10.7, F[3], ZF, ZR, 'concreto', CON);
  soffit(7.6, 9.8, ZF, ZR, 10.69, 'concreto', CON2);
  caja(7.6, X1, 13.4, TOP, ZF, ZR, 'concreto', CON);
  soffit(7.6, 11.7, ZF, ZR, 13.39, 'concreto', CON2);
  caja(11.7, X1, F[3], 13.4, ZF, ZR, 'concreto', CON);
  pano('frente', 7.6, 11.7, F[3], 13.4, ZR - 0.01, 'concreto', CON);

  // horizontal-bar railing
  const barras = (a0, a1, y) => {
    for (let k = 0; k < 4; k++) {
      const h = y + 0.2 + k * 0.23, g = k === 3 ? 0.05 : 0.025;
      caja(a0, a1, h, h + g, 0.55, 0.55 + g, 'metal', ALU);
    }
    const n = Math.max(2, Math.round((a1 - a0) / 0.8));
    for (let i = 0; i <= n; i++) {
      const x = a0 + 0.03 + (a1 - a0 - 0.1) * i / n;
      caja(x, x + 0.04, y, y + 0.9, 0.56, 0.6, 'metal', ALU);
    }
  };

  // balconies
  for (let i = 0; i < 3; i++) {
    const y = F[i];
    for (const [a, b] of [[3.9, 6.3], [7.6, 9.8]]) {
      caja(a, b, y - 0.5, y, ZF - 0.05, ZR, 'concreto', CON);
      soffit(a, b, ZF - 0.05, ZR, y - 0.51, 'concreto', CON2);
      ventana('frente', a + 0.12, b - 0.25, y + 0.03, y + 2.08, ZR, {vidrio: VID, marco: ALU, nx: 3, grosor: 0.05});
      pano('frente', a + 0.2, a + 0.78, y + 0.1, y + 2.0, ZR - 0.03, 'liso', CORT);
      barras(a, b, y);
    }
  }
  ventana('frente', 7.9, 11.3, F[3] + 0.03, 13.25, ZR - 0.01, {vidrio: VID, marco: ALU, nx: 4, grosor: 0.05});
  barras(7.6, 11.7, F[3]);

  // left brick windows, with blinds
  for (let i = 0; i < 4; i++) {
    const y = F[i] + 0.5;
    ventana('frente', 1.45, 3.0, y, y + 1.8, ZF, {vidrio: VID, marco: MAR, grosor: 0.06});
    const low = i === 3 ? 0.12 : i === 2 ? 0.45 : i === 1 ? 1.1 : 0.85;
    pano('frente', 1.52, 2.93, y + low, y + 1.73, ZF - 0.03, 'liso', CORT);
    caja(1.4, 3.05, y - 0.08, y, ZF - 0.06, ZF + 0.05, 'ladrillo', LAD2);
  }
  // window in the concrete panel
  ventana('frente', 4.45, 5.95, 11.85, 13.4, ZF, {vidrio: VID, marco: ALU, grosor: 0.06});
  caja(4.93, 4.98, 11.9, 13.35, ZF - 0.05, ZF + 0.02, 'metal', ALU);

  // small louvred windows at the right
  for (let i = 0; i < 3; i++) {
    const y = F[i] + 1.2;
    ventana('frente', 10.35, 11.75, y, y + 0.9, ZF, {vidrio: VOSC, marco: ALU, grosor: 0.05});
    for (let k = 0; k < 4; k++)
      caja(10.4, 11.7, y + 0.5 + k * 0.09, y + 0.54 + k * 0.09, ZF - 0.05, ZF + 0.01, 'metal', CORT);
  }

  // ---------- Ground floor: entrance ----------
  caja(X0, 5.3, 0, 0.75, 1.5, 2.6, 'concreto', CON);
  caja(X0, 0.35, 0, B0, ZF, 2.6, 'ladrillo', LAD2);
  caja(4.35, 5.15, 0, B0, 0.65, 1.35, 'ladrillo', LAD);
  caja(5.95, 6.2, 0, B0, 1.5, 7.5, 'ladrillo', LAD2);
  ventana('frente', 0.7, 2.7, 1.95, 2.5, 2.6, {vidrio: VID, marco: ALU, nx: 2});
  aviso('frente', 0.9, 2.7, 1.4, 1.82, 2.56, 'EL LAUREL 2', {fondo: 0x24211f, tinta: 0xd8d2c4});
  ventana('frente', 3.05, 4.75, 0.78, 2.5, 2.6, {vidrio: VOSC, marco: ALU, nx: 3});
  ventana('frente', 5.0, 5.8, 0.78, 2.4, 2.6, {vidrio: VOSC, marco: MAR});

  // steps up to the entrance
  for (let i = 0; i < 4; i++)
    caja(3.7, 5.2, 0, 0.15 * (i + 1), 0.1 + i * 0.35, 1.5, 'concreto', CON2);

  // sloping brick walls
  const muro = (x0, x1, z0, h0, z1, h1) => {
    for (const x of [x0, x1])
      cuad([x, 0, z0], [x, 0, z1], [x, h1, z1], [x, h0, z0], 'ladrillo', LAD);
    cuad([x0, h0, z0], [x1, h0, z0], [x1, h1, z1], [x0, h1, z1], 'ladrillo', 0xb27a5c);
    pano('frente', x0, x1, 0, h0, z0, 'ladrillo', LAD);
    cuad([x0, 0, z1], [x1, 0, z1], [x1, h1, z1], [x0, h1, z1], 'ladrillo', LAD);
  };
  muro(0.35, 0.6, -1.4, 0.8, 1.5, 1.5);
  muro(5.2, 5.6, -1.2, 0.85, 1.6, 1.6);
  muro(3.45, 3.7, -0.2, 0.8, 1.5, 1.35);
  // garage ramp wall, runs back into the garage rear wall (z = 7.5)
  muro(9.2, 9.5, -0.5, 0.95, 7.55, 1.5);

  // front planter
  caja(0.35, 5.6, 0, 0.8, -1.4, -1.15, 'ladrillo', LAD);
  caja(0.33, 5.62, 0.8, 0.88, -1.42, -1.13, 'ladrillo', 0xb27a5c);
  caja(0.6, 3.45, 0, 0.72, -1.15, 1.5, 'liso', 0x4b3b2c);
  caja(0.7, 3.4, 0.7, 1.12, -1.1, -0.55, 'liso', 0x7f8f35);
  caja(0.7, 3.4, 0.7, 1.22, -0.5, 0.4, 'liso', 0x4b4a34);
  caja(0.7, 3.4, 0.7, 1.35, 0.45, 1.3, 'liso', 0x3d5a30);

  // garage back wall
  pano('frente', 6.25, 11.8, 0.05, 2.55, 7.48, 'metal', 0x2b2b2b);
  for (let i = 0; i < 6; i++)
    caja(6.3 + i * 1.08, 6.36 + i * 1.08, 0, 2.6, 7.42, 7.5, 'metal', 0x45444a);

  // ---------- Roof and parapets ----------
  const RF = 0x7c7974;
  techo(X0, X1, ZR, 9.25, ROOF + 0.01, 'concreto', RF);
  techo(3.75, 8.25, 9.25, 13.15, ROOF + 0.01, 'concreto', RF);
  techo(X0, 11.95, 13.15, 23.6, ROOF + 0.01, 'concreto', RF);
  const pret = (x0, x1, z0, z1) => caja(x0, x1, ROOF - 0.05, TOP + 0.1, z0, z1, 'ladrillo', LAD2);
  pret(X0, X0 + 0.15, ZR, 9.25);
  pret(X1 - 0.15, X1, ZR, 9.25);
  pret(X0, 3.75, 9.1, 9.25);
  pret(8.25, X1, 9.1, 9.25);
  pret(3.75, 3.9, 9.25, 13.15);
  pret(8.1, 8.25, 9.25, 13.15);
  pret(X0, 3.75, 13.15, 13.3);
  pret(8.25, 11.95, 13.15, 13.3);
  pret(X0, X0 + 0.15, 13.3, 23.6);
  pret(11.8, 11.95, 13.3, 23.6);
  pret(X0, 11.95, 23.45, 23.6);
  // stair and lift head
  caja(4.4, 7.6, ROOF, 15.45, 9.8, 12.8, 'ladrillo', LAD);
  caja(4.3, 7.7, 15.45, 15.6, 9.7, 12.9, 'concreto', CON);
  ventana('frente', 5.4, 6.4, 14.05, 15.3, 9.8, {vidrio: VOSC, marco: MAR});

  // ---------- Rear facade and light wells ----------
  rejilla(0.5, 11.5, F[0], ROOF, 4, 4, (a0, a1, y0, y1, i, j) => {
    const wide = i === 1 || i === 2;
    const m = (a0 + a1) / 2, w = wide ? 1.0 : 0.75;
    ventana('fondo', m - w, m + w, y0 + (wide ? 0.4 : 0.8), y0 + 2.2, 23.6, {vidrio: VID, marco: ALU, nx: 2});
  });
  for (let i = 0; i < 4; i++)
    pano('fondo', X0, 11.95, F[i] - 0.3, F[i], 23.62, 'concreto', CON);
  ventana('fondo', 1.2, 4.2, 0.5, 2.3, 23.6, {vidrio: VID, marco: ALU, nx: 3});
  ventana('fondo', 7.8, 10.8, 0.1, 2.3, 23.6, {vidrio: VID, marco: ALU, nx: 3});

  for (let i = 0; i < 4; i++) {
    const y = F[i] + 0.8;
    for (const [a, b] of [[1.1, 2.7], [9.3, 10.9]]) {
      ventana('fondo', a, b, y, y + 1.4, 9.25, {vidrio: VID, marco: ALU, nx: 2});
      ventana('frente', a, b, y, y + 1.4, 13.15, {vidrio: VID, marco: ALU, nx: 2});
    }
    ventana('izq', 10.6, 11.8, y, y + 1.2, 3.75, {vidrio: VID, marco: ALU});
    ventana('der', 10.6, 11.8, y, y + 1.2, 8.25, {vidrio: VID, marco: ALU});
  }
}
