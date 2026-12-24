export const medidas = { ancho: 12.9, fondo: 27.1, alto: 16.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8654a, BR2 = 0x9c5c43, BRD = 0x87503c;
  const MARCO = 0x241c1b, PARDO = 0x3b2321, GL = 0x6f7f88, GLO = 0x2a2d3a, LOSA = 0x77706a;
  const R = 14.3, P = 15.0;
  const X0 = 0.5, X1 = 10.3, X2 = 12.1, X3 = 12.9, F = 27.1;
  const op = { vidrio: GL, marco: MARCO, grosor: 0.08, saliente: 0.06 };
  const base = [4.2, 6.9, 9.6, 12.3];

  // horizontal underside of overhanging volumes
  const bajo = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- main volumes ----------
  caja(X0, X1, 0, R, 0, F, 'ladrillo', BR);
  caja(X1, X2, 0, R, 6.3, 25, 'ladrillo', BR);
  caja(X2, X3, 0, R, 14, 23.5, 'ladrillo', BR2);

  // left brick volumes, cantilevered above the ground floor
  caja(0, X0, 3.1, P, 1.9, 12, 'ladrillo', BR);
  bajo(0, X0, 1.9, 12, 3.1, BRD);
  caja(0.2, X0, 3.1, P, 12.6, 22, 'ladrillo', BR2);
  bajo(0.2, X0, 12.6, 22, 3.1, BRD);

  // ---------- roof and parapets ----------
  techo(X0 + 0.25, X1 - 0.25, 0.3, F - 0.25, R + 0.02, 'concreto', LOSA);
  techo(X1, X2 - 0.25, 6.55, 24.75, R + 0.02, 'concreto', LOSA);
  techo(X2, X3 - 0.25, 14.25, 23.25, R + 0.02, 'concreto', LOSA);
  caja(X0, X1, R, P, 0, 0.3, 'ladrillo', BR);
  caja(X0, X0 + 0.25, R, P, 0.3, F - 0.25, 'ladrillo', BR);
  caja(X1 - 0.25, X1, R, P, 0.3, 6.3, 'ladrillo', BR);
  caja(X0, X1, R, P, F - 0.25, F, 'ladrillo', BR);
  caja(X1 - 0.25, X1, R, P, 25, F - 0.25, 'ladrillo', BR);
  caja(X1, X2, R, P, 6.3, 6.55, 'ladrillo', BR);
  caja(X1, X2, R, P, 24.75, 25, 'ladrillo', BR);
  caja(X2 - 0.25, X2, R, P, 6.55, 14, 'ladrillo', BR);
  caja(X2 - 0.25, X2, R, P, 23.5, 24.75, 'ladrillo', BR);
  caja(X2, X3, R, P, 14, 14.25, 'ladrillo', BR2);
  caja(X2, X3, R, P, 23.25, 23.5, 'ladrillo', BR2);
  caja(X3 - 0.25, X3, R, P, 14.25, 23.25, 'ladrillo', BR2);
  // soldier course crowning the facade
  pano('frente', X0, X1, P - 0.24, P, -0.012, 'ladrillo', BRD);
  // tall brick fin on the right front corner
  caja(X1 - 0.38, X1, P, 16.25, 0, 3, 'ladrillo', BR);
  caja(X1 - 0.38, X1, 16.25, 16.3, 0, 3, 'concreto', 0x6e5a50);
  // stair / lift housing
  caja(4.2, 7.8, R, 16.2, 11, 15.5, 'ladrillo', BR2);
  techo(4.2, 7.8, 11, 15.5, 16.22, 'concreto', LOSA);
  ventana('der', 12.3, 13.2, R + 0.1, 16.0, 7.8, { vidrio: GLO, marco: MARCO });

  // ---------- main facade: brick wall windows ----------
  for (let i = 0; i < 3; i++) {
    const y = base[i];
    ventana('frente', 3.2, 5.0, y, y + 1.35, 0, op);
    caja(3.55, 3.61, y + 0.06, y + 1.29, -0.05, 0, 'metal', MARCO);
  }
  // fifth floor: long window that continues behind the top of the bay
  ventana('frente', 3.2, 9.3, 12.3, 13.4, 0, { vidrio: GL, marco: MARCO, grosor: 0.08, saliente: 0.06, nx: 4 });
  // ground floor window with interior-looking vertical grille
  ventana('frente', 5.9, 9.3, 1.35, 2.85, 0, { vidrio: 0x7d8078, marco: MARCO, grosor: 0.1, saliente: 0.07 });
  for (let i = 1; i < 20; i++) {
    const x = 5.95 + i * 0.165;
    pano('frente', x - 0.012, x + 0.012, 1.45, 2.75, -0.06, 'metal', 0xa7a598);
  }
  aviso('frente', 9.46, 10.18, 2.45, 2.72, -0.02, '11A-36', { fondo: BR, tinta: 0x221815 });

  // ---------- projecting glass bay, floors 2 to 4 ----------
  const b0 = 5.5, b1 = 9.5, bz = -0.9;
  caja(b0, b1, 3.1, 12.5, bz, 0, 'vidrio', 0x84939a);
  bajo(b0 - 0.02, b1 + 0.02, bz - 0.02, 0, 3.09, PARDO);
  const banda = (y0, y1, mat, c) => caja(b0 - 0.025, b1 + 0.025, y0, y1, bz - 0.025, 0, mat, c);
  banda(3.1, 3.65, 'metal', PARDO);
  banda(5.7, 6.3, 'metal', PARDO);
  banda(8.4, 9.0, 'vidrio', GLO);
  banda(11.1, 12.5, 'vidrio', GLO);
  // horizontal profiles
  const hs = [3.1, 3.62, 4.15, 5.67, 6.27, 6.8, 8.37, 8.97, 9.5, 11.07, 11.8, 12.44];
  for (const y of hs) caja(b0 - 0.05, b1 + 0.05, y, y + 0.06, bz - 0.05, 0, 'metal', MARCO);
  // vertical profiles on the front, paired near both corners
  for (const x of [5.5, 5.98, 6.2, 7.5, 8.8, 9.02, 9.5])
    caja(x - 0.035, x + 0.035, 3.1, 12.5, bz - 0.07, bz + 0.03, 'metal', MARCO);
  // vertical profiles on both cheeks
  for (const z of [-0.5, -0.04]) {
    caja(b0 - 0.07, b0 + 0.02, 3.1, 12.5, z - 0.03, z + 0.03, 'metal', MARCO);
    caja(b1 - 0.02, b1 + 0.07, 3.1, 12.5, z - 0.03, z + 0.03, 'metal', MARCO);
  }
  techo(b0, b1, bz, 0, 12.52, 'metal', PARDO);
  // sale banner in the fourth floor glass
  aviso('frente', 7.62, 8.62, 10.0, 10.75, bz - 0.04, 'SE VENDE', { fondo: 0xf0eeee, tinta: 0xc3272f });

  // ---------- dark glazed vertical strips on the sides ----------
  const tira = (x0, x1, z0, z1, y0, y1, der) => {
    caja(x0, x1, y0, y1, z0, z1, 'vidrio', 0x56636b);
    bajo(x0, x1, z0, z1, y0 - 0.005, PARDO);
    const a = der ? x0 : x0 - 0.03, b = der ? x1 + 0.03 : x1;
    caja(a, b, y0, y0 + 0.5, z0 - 0.03, z1, 'metal', PARDO);
    for (let i = 1; i < 4; i++) {
      const y = 3.0 + i * 2.7;
      caja(a, b, y, y + 0.6, z0 - 0.03, z1, 'metal', PARDO);
      caja(a, b, y + 1.15, y + 1.2, z0 - 0.03, z1, 'metal', MARCO);
    }
    caja(a, b, y1 - 0.4, y1, z0 - 0.03, z1, 'metal', PARDO);
    // corner and middle mullions
    const e = der ? x1 : x0;
    caja(e - 0.04, e + 0.04, y0, y1, z0 - 0.04, z0 + 0.04, 'metal', MARCO);
    const zm = (z0 + z1) / 2, xm = (x0 + x1) / 2;
    caja(e - 0.04, e + 0.04, y0, y1, zm - 0.03, zm + 0.03, 'metal', MARCO);
    caja(xm - 0.03, xm + 0.03, y0, y1, z0 - 0.04, z0 + 0.04, 'metal', MARCO);
  };
  tira(0.12, X0, 0.55, 1.9, 3.1, 14.0, false);
  tira(X1, 11.2, 4.5, 6.3, 3.0, 14.2, true);
  tira(X2, 12.55, 12.5, 14, 3.0, 14.0, true);

  // ---------- entrance on the right, below the glazed strip ----------
  ventana('frente', 10.42, 11.25, 0.55, 2.8, 6.3, { vidrio: 0x23272b, marco: PARDO, grosor: 0.09, saliente: 0.06 });
  ventana('der', 4.75, 6.05, 0.75, 2.8, X1, { vidrio: 0x23272b, marco: PARDO, grosor: 0.09, nx: 2 });
  caja(X1, 11.35, 0, 0.54, 4.9, 6.3, 'ladrillo', BRD);
  caja(X1, 11.6, 0, 0.36, 4.6, 6.3, 'ladrillo', BRD);
  caja(X1, 11.85, 0, 0.18, 4.3, 6.3, 'ladrillo', BRD);
  // ventilation grille near the corner
  pano('der', 0.5, 1.1, 2.4, 2.95, X1 + 0.015, 'metal', 0x4e332b);
  pano('der', 0.7, 1.1, 0.3, 0.65, X1 + 0.015, 'metal', 0x4e332b);

  // ---------- stepped right side ----------
  const pisos = [1.35, 4.2, 6.9, 9.6, 12.3];
  for (const y of pisos) {
    const h = 1.25;
    // windows facing the street on the step
    if (y > 2) ventana('frente', 11.28, 12.0, y, y + h, 6.3, op);
    else ventana('frente', 11.38, 12.0, y, y + h, 6.3, op);
    // side windows
    ventana('der', 7.4, 9.0, y, y + h, X2, { ...op, nx: 2 });
    ventana('der', 10.2, 11.6, y, y + h, X2, { ...op, nx: 2 });
    ventana('der', 15.4, 17.0, y, y + h, X3, { ...op, nx: 2 });
    ventana('der', 18.6, 20.2, y, y + h, X3, { ...op, nx: 2 });
    ventana('der', 21.4, 22.6, y, y + h, X3, op);
  }

  // ---------- left side: mostly blank brick ----------
  ventana('izq', 0.6, 1.8, 0.9, 2.7, X0, { ...op, nx: 2 });
  ventana('izq', 4.5, 6.0, 1.5, 2.6, X0, { ...op, nx: 2 });
  ventana('izq', 8.0, 9.5, 1.5, 2.6, X0, { ...op, nx: 2 });
  // dark vertical joint between the two brick volumes
  pano('izq', 12, 12.6, 3.1, R, X0 - 0.015, 'metal', PARDO);
  for (let i = 0; i < 4; i++)
    ventana('izq', 23.4, 25.2, base[i], base[i] + 1.25, X0, { ...op, nx: 2 });

  // ---------- back ----------
  for (const y of pisos) {
    ventana('fondo', 1.5, 3.6, y, y + 1.3, F, { ...op, nx: 2 });
    ventana('fondo', 4.7, 6.1, y, y + 1.3, F, op);
    ventana('fondo', 7.2, 9.3, y, y + 1.3, F, { ...op, nx: 2 });
    ventana('fondo', 10.7, 11.7, y, y + 1.3, 25, op);
  }
}
