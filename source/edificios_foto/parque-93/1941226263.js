export const medidas = { ancho: 19, fondo: 35, alto: 18.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9634a, BR2 = 0x8f4c38, ST = 0xd3c7ac, ST2 = 0xc2b08c, ST3 = 0xdcd3be;
  const GL = 0x4f7672, GD = 0x35484c, GS = 0x7fa598, AL = 0xb9bcb8, DK = 0x3a3431, TILE = 0x9c6a58;
  const L = 3.1, R = 14.9, F = 0.6, RZ = 1.6, G = 3.4, RF = 15.5, TOP = 16.3;
  const Y0 = 4.5, H = 2.8;

  // ---------- main volumes ----------
  caja(L, R, G, RF, RZ, 14, 'ladrillo', BR);
  caja(0.1, 18.9, 0, RF, 14, 34.8, 'ladrillo', BR);
  caja(R, 18.9, 0, RF, 12.2, 14, 'ladrillo', BR);
  techo(L + 0.2, R - 0.2, RZ, 14, RF + 0.02, 'concreto', 0x8b8780);
  techo(0.3, 18.7, 14, 34.6, RF + 0.02, 'concreto', 0x8b8780);

  // front brick piers
  caja(L, 4.65, G, RF, F, RZ, 'ladrillo', BR);
  caja(8.05, 9.7, G, RF, F, RZ, 'ladrillo', BR);
  caja(14.2, R, G, RF, F, RZ, 'ladrillo', BR);
  // lintels above the tall window and above the recessed bay
  caja(4.65, 5.35, 14.75, RF, F, RZ, 'ladrillo', BR);
  caja(7.1, 8.05, 14.75, RF, F, RZ, 'ladrillo', BR);
  caja(9.7, 14.2, 14.75, RF, F, RZ, 'ladrillo', BR);
  cuad([9.7, 14.74, F], [14.2, 14.74, F], [14.2, 14.74, RZ], [9.7, 14.74, RZ], 'liso', ST3);

  // stepped front parapet
  caja(L, 5.35, RF, TOP, F, 1.0, 'ladrillo', BR);
  caja(L, 5.35, TOP, TOP + 0.12, F - 0.06, 1.05, 'ladrillo', BR2);
  caja(5.35, 7.1, 14.75, 16.1, F + 0.08, 1.0, 'concreto', ST);
  caja(5.35, 7.1, 14.75, RF, 1.0, RZ, 'concreto', ST);
  caja(5.35, 7.1, 16.1, 16.17, F + 0.03, 1.05, 'liso', ST2);
  caja(7.1, 9.7, RF, 16.65, F, 1.0, 'ladrillo', BR);
  caja(7.1, 9.7, 16.65, 16.77, F - 0.06, 1.05, 'ladrillo', BR2);
  caja(9.7, R, RF, TOP, F, 1.0, 'ladrillo', BR);
  caja(9.7, R, TOP, TOP + 0.12, F - 0.06, 1.05, 'ladrillo', BR2);

  // side and rear parapets
  const par = (x0, x1, z0, z1, h) => {
    caja(x0, x1, RF, h, z0, z1, 'ladrillo', BR);
    caja(x0, x1, h, h + 0.1, z0, z1, 'ladrillo', BR2);
  };
  par(L, L + 0.25, 1.0, 14, TOP);
  par(R - 0.25, R, 1.0, 4.1, TOP);
  caja(R - 0.25, R, RF, 16.1, 4.1, 5.3, 'concreto', ST);
  pano('der', 4.1, 5.3, 14.75, RF, R + 0.02, 'concreto', ST);
  par(R - 0.25, R, 5.3, 12.2, TOP);
  par(R, 18.9, 12.2, 12.45, 16.1);
  par(18.65, 18.9, 12.45, 34.8, 16.1);
  par(0.1, L, 14, 14.25, 16.1);
  par(0.1, 0.35, 14.25, 34.8, 16.1);
  par(0.35, 18.65, 34.55, 34.8, 16.1);

  // roof: stair / lift housing and small equipment
  caja(7.2, 11.2, RF, 17.9, 17, 22, 'ladrillo', BR);
  caja(7.1, 11.3, 17.9, 18.1, 16.9, 22.1, 'concreto', 0x9b958a);
  pano('frente', 8.6, 9.5, RF + 0.05, 17.5, 16.98, 'metal', 0x6d706e);
  caja(12.8, 14.6, RF, 16.5, 18, 20, 'metal', 0x9a9d9c);

  // ---------- tall glazed opening ----------
  caja(4.65, 8.05, Y0, 14.75, 0.95, RZ, 'concreto', ST);
  caja(4.65, 4.87, Y0, 14.75, F - 0.04, 0.95, 'concreto', ST);
  caja(7.83, 8.05, Y0, 14.75, F - 0.04, 0.95, 'concreto', ST);
  caja(4.65, 8.05, 14.53, 14.79, F - 0.04, 0.95, 'concreto', ST);
  for (let i = 0; i < 4; i++) {
    const y = Y0 + 0.02 + i * H;
    const vt = i === 3 ? 14.51 : y + 2.08;
    const gc = [GD, GL, 0x40605d, GL][i];
    ventana('frente', 5.22, 7.48, y, vt, 0.94, { vidrio: gc, marco: AL, grosor: 0.05, nx: 2, ny: 1 });
    ventana('frente', 4.88, 5.21, y, vt, 0.94, { vidrio: GD, marco: AL, grosor: 0.05 });
    ventana('frente', 7.49, 7.82, y, vt, 0.94, { vidrio: GD, marco: AL, grosor: 0.05 });
    if (i < 3) {
      ventana('frente', 5.22, 7.48, vt, y + H, 0.94, { vidrio: GS, marco: AL, grosor: 0.045 });
      ventana('frente', 4.88, 5.21, vt, y + H, 0.94, { vidrio: GL, marco: AL, grosor: 0.045 });
      ventana('frente', 7.49, 7.82, vt, y + H, 0.94, { vidrio: GL, marco: AL, grosor: 0.045 });
    }
  }

  // ---------- recessed right bay: windows and stone spandrels ----------
  for (let i = 0; i < 4; i++) {
    const y = Y0 + 0.05 + i * H;
    const wt = i === 3 ? 14.6 : y + 1.8;
    ventana('frente', 9.95, 12.5, y + 0.25, wt, RZ - 0.01, { vidrio: i === 1 ? GL : (i === 0 ? 0x496b5d : GD), marco: AL, grosor: 0.06, nx: 2, ny: 1 });
    ventana('frente', 9.95, 12.5, y, y + 0.25, RZ - 0.01, { vidrio: GD, marco: AL, grosor: 0.05 });
    if (i < 3) {
      caja(9.7, 12.65, y + 1.85, y + H - 0.02, 0.98, RZ, 'concreto', ST);
      caja(9.7, 12.65, y + H - 0.08, y + H - 0.01, 0.93, RZ, 'liso', ST2);
      cuad([9.7, y + 1.845, 0.98], [12.65, y + 1.845, 0.98], [12.65, y + 1.845, RZ], [9.7, y + 1.845, RZ], 'liso', ST2);
    }
    // little awning windows on the return of the brick pier
    ventana('der', 0.68, 0.95, y + 1.1, y + 1.65, 9.71, { vidrio: GD, marco: 0xd8d8d2, grosor: 0.05, saliente: 0.1 });
  }

  // ---------- giant stone column ----------
  caja(12.65, 14.2, 0, 14.2, 0.2, RZ, 'concreto', ST);
  caja(12.55, 14.3, 0, 0.95, 0.1, RZ, 'concreto', ST3);
  caja(12.6, 14.25, 0.95, 1.05, 0.14, RZ, 'concreto', ST2);
  caja(12.6, 14.25, 14.1, 14.25, 0.13, RZ, 'concreto', ST2);
  caja(12.55, 14.3, 14.25, 14.5, 0.08, RZ, 'concreto', ST);
  caja(12.42, 14.42, 14.5, 14.76, -0.02, RZ, 'concreto', ST2);
  // irregular ochre stone slabs
  const slabs = [[0, 4.9, 1], [1, 6.1, 0], [0, 7.4, 0], [1, 8.3, 1], [0, 9.6, 1], [1, 10.4, 0], [1, 11.6, 1], [0, 12.5, 0], [1, 13.2, 0], [0, 1.4, 0]];
  for (const [c, y, t] of slabs) {
    pano('frente', 12.67 + c * 0.77, 13.41 + c * 0.77, y, y + 0.62, 0.185, 'concreto', t ? 0xcdb184 : 0xdacdb0);
  }
  aviso('frente', 12.85, 14.0, 2.55, 2.98, 0.17, '93B-29', { fondo: 0xd3c7ac, tinta: 0x24483a });

  // ---------- projecting stone band over the ground floor ----------
  caja(3.0, 12.65, G, Y0, 0, RZ, 'concreto', ST3);
  caja(3.0, 12.65, Y0 - 0.06, Y0 + 0.02, -0.05, F, 'liso', ST2);
  cuad([3.0, G - 0.01, 0], [12.65, G - 0.01, 0], [12.65, G - 0.01, RZ], [3.0, G - 0.01, RZ], 'liso', 0xb9ad98);
  cuad([L, G - 0.01, RZ], [R, G - 0.01, RZ], [R, G - 0.01, 14], [L, G - 0.01, 14], 'liso', 0xa39a8c);
  cuad([12.65, G - 0.01, F], [R, G - 0.01, F], [R, G - 0.01, RZ], [12.65, G - 0.01, RZ], 'liso', 0xa39a8c);

  // ---------- recessed ground floor ----------
  caja(3.8, 9.7, 0, G, 2.0, 14, 'ladrillo', BR);
  caja(9.7, 13.6, 0, G, 4.5, 14, 'ladrillo', BR2);
  caja(12.75, 13.3, 0, G, RZ, 4.5, 'ladrillo', BR2);
  // display window with deep stone surround
  caja(4.85, 5.1, 0.8, 3.15, 1.8, 2.0, 'concreto', ST);
  caja(7.8, 8.05, 0.8, 3.15, 1.8, 2.0, 'concreto', ST);
  caja(5.1, 7.8, 2.92, 3.15, 1.8, 2.0, 'concreto', ST);
  caja(5.1, 7.8, 0.8, 1.05, 1.8, 2.0, 'concreto', ST);
  ventana('frente', 5.1, 5.4, 1.05, 2.92, 1.98, { vidrio: GD, marco: AL, grosor: 0.05 });
  ventana('frente', 5.4, 7.8, 1.05, 2.92, 1.98, { vidrio: 0x2f4140, marco: AL, grosor: 0.05 });
  aviso('frente', 8.2, 9.55, 2.0, 2.85, 1.97, 'MEMORIAL BUSINESS CENTER', { fondo: 0x9d5c45, tinta: 0x1f2f2a });
  caja(8.6, 9.0, 2.98, 3.12, 1.82, 2.0, 'metal', 0x5b2f22);

  // entrance: glass lobby at the back of the porch
  pano('frente', 9.7, 12.75, 0.7, G - 0.02, 4.48, 'liso', DK);
  ventana('frente', 9.85, 10.7, 0.7, 2.95, 4.46, { vidrio: GD, marco: 0x55504a, grosor: 0.06 });
  ventana('frente', 10.7, 12.0, 0.7, 2.95, 4.46, { vidrio: 0x4a5a5a, marco: AL, grosor: 0.06, nx: 2, ny: 1 });
  ventana('frente', 12.0, 12.7, 0.7, 2.95, 4.46, { vidrio: GD, marco: 0x55504a, grosor: 0.06 });

  // raised entrance floor and four risers
  caja(9.7, 12.75, 0, 0.7, -0.3, 4.5, 'ladrillo', TILE);
  techo(10.2, 12.3, 0.1, 1.7, 0.71, 'liso', 0xb39a84);
  techo(10.4, 12.1, 0.25, 1.55, 0.72, 'liso', TILE);
  cuad([11.25, 0.73, 0.65], [11.6, 0.73, 0.9], [11.25, 0.73, 1.15], [10.9, 0.73, 0.9], 'liso', 0xc9b596);
  for (let k = 1; k <= 3; k++) {
    const z = -1.4 + (k - 1) * 0.366;
    caja(9.7, 13.2, 0, 0.175 * k, z, -0.3, 'ladrillo', TILE);
    caja(9.7, 13.2, 0.175 * k - 0.04, 0.175 * k + 0.005, z - 0.03, z + 0.05, 'ladrillo', 0x74372f);
  }
  caja(12.75, 13.2, 0, 0.7, -0.3, 0.2, 'ladrillo', TILE);

  // brick planters that form the base of the building
  caja(L, 9.7, 0, 0.75, -1.4, 2.0, 'ladrillo', BR);
  caja(L, 9.7, 0.75, 0.87, -1.45, -1.15, 'ladrillo', BR2);
  caja(L, L + 0.25, 0.75, 0.87, -1.15, 2.0, 'ladrillo', BR2);
  caja(9.45, 9.7, 0.75, 0.87, -1.15, 2.0, 'ladrillo', BR2);
  techo(L + 0.25, 9.45, -1.15, 1.8, 0.78, 'liso', 0x40562f);
  caja(13.2, R, 0, 0.8, -1.4, 0.1, 'ladrillo', BR);
  caja(13.2, R, 0.8, 0.92, -1.45, -1.15, 'ladrillo', BR2);
  techo(13.2, R, -1.15, 0.1, 0.82, 'liso', 0x40562f);

  // ---------- right side ----------
  // low stone wall beneath the overhang
  caja(14.6, R, 0, 1.0, 0.1, 9.2, 'concreto', ST3);
  caja(14.2, 14.6, 0, 1.0, 0.1, 0.5, 'concreto', ST3);
  caja(14.55, R, 1.0, 1.07, 0.1, 9.2, 'liso', ST2);
  ventana('der', 5.2, 8.6, 1.1, 3.0, 13.61, { vidrio: GD, marco: 0x55504a, nx: 3, ny: 1 });
  // structural support at the rear of the overhang
  caja(14.2, R, 0, G, 11.4, 12.2, 'concreto', ST);
  for (let i = 0; i < 4; i++) {
    const y = Y0 + 0.2 + i * H;
    ventana('der', 3.0, 5.9, y, y + 1.75, R + 0.005, { vidrio: 0x587784, marco: 0x6b6f6e, nx: 2, ny: 1 });
    ventana('der', 7.2, 11.3, y, y + 1.75, R + 0.005, { vidrio: 0x587784, marco: 0x6b6f6e, nx: 3, ny: 1 });
    // wider rear body, face towards the street
    ventana('frente', 15.6, 18.2, y, y + 1.75, 12.19, { vidrio: 0x587784, marco: 0x6b6f6e, nx: 2, ny: 1 });
    // rear right side
    for (let k = 0; k < 4; k++) {
      const z = 15 + k * 4.9;
      ventana('der', z, z + 2.9, y, y + 1.75, 18.905, { vidrio: 0x587784, marco: 0x6b6f6e, nx: 2, ny: 1 });
    }
    // left side: blank brick near the street, windows further back
    ventana('izq', 8.6, 11.4, y, y + 1.6, L - 0.005, { vidrio: GD, marco: 0x6b6f6e, nx: 2, ny: 1 });
    ventana('frente', 0.8, 2.4, y, y + 1.6, 13.99, { vidrio: GD, marco: 0x6b6f6e });
  }
  // garage / service gate
  caja(15.2, 18.6, 2.75, 3.1, 12.02, 12.2, 'concreto', ST);
  pano('frente', 15.4, 18.4, 0.05, 2.75, 12.17, 'metal', 0x4b4742);
  for (let k = 1; k < 9; k++) caja(15.4, 18.4, k * 0.3, k * 0.3 + 0.04, 12.13, 12.2, 'metal', 0x35322f);
  pano('frente', 0.9, 2.2, 0.05, 2.3, 13.97, 'metal', 0x4b4742);

  // ---------- back ----------
  rejilla(0.8, 18.2, Y0, Y0 + 4 * H, 5, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.2, y0 + 1.95, 34.805, { vidrio: 0x587784, marco: 0x6b6f6e, nx: 2, ny: 1 });
  }, { margenX: 0.45, margenY: 0 });
  rejilla(0.8, 18.2, 0.9, 2.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 34.805, { vidrio: GD, marco: 0x6b6f6e, nx: 2, ny: 1 });
  }, { margenX: 0.45, margenY: 0 });
}
