export const medidas = { ancho: 13.9, fondo: 37.6, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcfc8ae, CREMA2 = 0xc4bda3, BANDA = 0xbdb599, TERRA = 0x9c5238;
  const MARCO = 0x3a2a22, VID = 0x3d3b38, MADERA = 0x4a2a20, TEJA = 0x8d8573, NEGRO = 0x1c1816;
  const W = { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.05 };
  const w = (nx, ny) => ({ vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.05, nx: nx, ny: ny || 1 });
  const PISO = 2.7, Y1 = 3.0, HV = 1.62, BASE = 2.1, TOP = 13.2;

  // ---------- Massing: terracotta plinth and cream storeys ----------
  const vols = [
    [0, 10.9, 0.15, 3.2],
    [0, 12.4, 3.2, 7],
    [0, 13.7, 7, 19],
    [2.5, 12.4, 19, 24],
    [0, 13.7, 24, 37.3]
  ];
  for (const [x0, x1, z0, z1] of vols) {
    caja(x0, x1, 0, BASE, z0, z1, 'liso', TERRA);
    caja(x0, x1, BASE, TOP, z0, z1, 'liso', CREMA);
    techo(x0, x1, z0, z1, TOP + 0.01, 'concreto', TEJA);
  }

  // ---------- Main facade ----------
  caja(0, 10.9, 0, BASE, -0.04, 0.15, 'liso', TERRA);
  // projecting full-height piers
  for (const [a, b] of [[0, 1.4], [3.8, 5.25], [9.35, 10.9]]) {
    caja(a, b, BASE, 12.8, 0, 0.15, 'liso', CREMA);
  }
  // plinth slits
  for (const x of [4.25, 8.1, 9.4]) {
    ventana('frente', x - 0.14, x + 0.14, 0.75, 1.6, -0.04, { vidrio: NEGRO, marco: MARCO, grosor: 0.04, saliente: 0.03 });
  }
  for (let i = 0; i < 4; i++) {
    const y = Y1 + i * PISO;
    ventana('frente', 1.42, 3.78, y, y + HV, 0.15, W);
    ventana('frente', 5.27, 7.3, y, y + HV, 0.15, W);
    ventana('frente', 7.3, 7.85, y, y + HV, 0.15, W);
    ventana('frente', 7.85, 9.33, y, y + HV, 0.15, W);
    // sills
    caja(1.4, 3.8, y - 0.07, y, 0.05, 0.15, 'liso', CREMA2);
    caja(5.25, 9.35, y - 0.07, y, 0.05, 0.15, 'liso', CREMA2);
  }
  // security bars on the first level
  for (const [a, b, n] of [[1.5, 3.7, 12], [5.35, 9.25, 22]]) {
    for (let k = 0; k <= n; k++) {
      const x = a + (b - a) * k / n;
      pano('frente', x - 0.012, x + 0.012, Y1, Y1 + HV, 0.08, 'metal', 0x57483c);
    }
    caja(a - 0.08, b + 0.08, Y1 + 0.8, Y1 + 0.83, 0.07, 0.15, 'metal', 0x57483c);
  }

  // ---------- Deep top band, overhanging the recess at the right ----------
  caja(0, 12.6, 12.8, 14.4, -0.12, 7, 'concreto', BANDA);
  caja(0, 12.64, 14.34, 14.42, -0.16, 7, 'liso', CREMA2);
  caja(10.9, 12.55, 12.7, 12.8, -0.05, 3.2, 'liso', MADERA);
  techo(0.2, 12.4, 0.1, 6.9, 14.43, 'concreto', TEJA);
  // weather stains
  pano('frente', 2.5, 2.68, 12.95, 13.35, -0.13, 'liso', 0x94886a);
  pano('frente', 2.85, 3.05, 12.95, 13.3, -0.13, 'liso', 0x94886a);

  // address on the return wall
  aviso('der', 1.0, 2.3, 5.5, 6.0, 10.93, '15-36', { fondo: CREMA, tinta: 0x3a3026 });

  // ---------- Garage and terrace at the right ----------
  caja(10.9, 13.7, 1.85, 2.35, 0.5, 7, 'liso', TERRA);
  caja(13.4, 13.7, 0, 1.85, 0.5, 7, 'liso', TERRA);
  caja(10.9, 13.4, 0, 1.85, 1.5, 3.2, 'metal', 0x2a1d18);
  for (let k = 1; k < 6; k++) {
    const x = 10.9 + 2.5 * k / 6;
    caja(x - 0.03, x + 0.03, 0, 1.85, 1.44, 1.5, 'metal', 0x40291f);
  }
  caja(10.9, 13.4, 0.9, 0.97, 1.44, 1.5, 'metal', 0x40291f);
  baranda('frente', 10.95, 13.65, 2.35, 0.58, { alto: 0.8, color: MADERA, cada: 0.16 });
  baranda('der', 0.6, 6.9, 2.35, 13.6, { alto: 0.8, color: MADERA, cada: 0.2 });

  // ---------- Stepped bays, right side ----------
  for (let i = 0; i < 4; i++) {
    const y = Y1 + i * PISO, t = y + HV;
    ventana('frente', 10.98, 12.36, y, t, 3.2, w(2));
    ventana('der', 3.28, 6.2, y, t, 12.4, w(3));
    ventana('frente', 12.5, 13.66, y, t, 7, w(2));
    ventana('der', 7.08, 11.2, y, t, 13.7, w(4));
    ventana('der', 13.2, 17.4, y, t, 13.7, w(4));
    if (i > 0) ventana('der', 20.2, 22.8, y, t, 12.4, w(2));
    ventana('frente', 12.5, 13.66, y, t, 24, w(1));
    ventana('der', 24.08, 28, y, t, 13.7, w(4));
    ventana('der', 30.5, 35, y, t, 13.7, w(4));
    // light well on the left
    ventana('izq', 20, 23, y, t, 2.5, w(2));
    // rear
    ventana('fondo', 1.3, 5.3, y, t, 37.3, w(3));
    ventana('fondo', 6.4, 7.6, y + 0.5, t, 37.3, w(1));
    ventana('fondo', 8.7, 12.6, y, t, 37.3, w(3));
    // thin sills
    caja(12.4, 12.47, y - 0.07, y, 3.2, 6.3, 'liso', CREMA2);
    caja(13.7, 13.77, y - 0.07, y, 7, 17.5, 'liso', CREMA2);
    caja(13.7, 13.77, y - 0.07, y, 24, 35.1, 'liso', CREMA2);
  }
  for (const z of [9, 11.5, 14, 16.5, 26, 29, 32, 35]) {
    ventana('der', z - 0.14, z + 0.14, 0.75, 1.6, 13.7, { vidrio: NEGRO, marco: MARCO, grosor: 0.04, saliente: 0.03 });
  }
  // residents' entrance in the side recess
  ventana('der', 20.4, 22.6, 0, 2.5, 12.4, w(3));
  caja(12.4, 13.6, 2.9, 3.2, 19, 24, 'liso', CREMA2);
  for (let k = 0; k < 2; k++) {
    caja(13.35, 13.6, 0, 2.9, 19.3 + k * 4.1, 19.55 + k * 4.1, 'liso', CREMA);
  }

  // ---------- Roof ----------
  // main gable, set back behind the band
  const gx0 = 2.7, gx1 = 9.8, cx = 6.1, gy = 14.0, gt = 17.2, g0 = 2.5, g1 = 18;
  for (const z of [g0, g1]) {
    cuad([gx0, gy, z], [gx1, gy, z], [cx + 0.05, gt, z], [cx - 0.05, gt, z], 'liso', CREMA2);
  }
  cuad([gx0, gy, g0], [gx0, gy, g1], [cx - 0.05, gt, g1], [cx - 0.05, gt, g0], 'concreto', TEJA);
  cuad([gx1, gy, g0], [gx1, gy, g1], [cx + 0.05, gt, g1], [cx + 0.05, gt, g0], 'concreto', TEJA);
  techo(cx - 0.05, cx + 0.05, g0, g1, gt, 'liso', CREMA2);
  // light coping along the front rakes
  cuad([gx0, gy + 0.02, g0 - 0.02], [cx, gt + 0.02, g0 - 0.02], [cx, gt - 0.14, g0 - 0.02], [gx0, gy - 0.14, g0 - 0.02], 'liso', 0xa79f88);
  cuad([cx, gt + 0.02, g0 - 0.02], [gx1, gy + 0.02, g0 - 0.02], [gx1, gy - 0.14, g0 - 0.02], [cx, gt - 0.14, g0 - 0.02], 'liso', 0xa79f88);

  // left lean-to rising toward the gable
  cuad([0.3, 14.4, 2.5], [2.7, 14.4, 2.5], [2.7, 15.6, 2.5], [0.3, 14.6, 2.5], 'liso', CREMA2);
  cuad([0.3, 14.4, 7], [2.7, 14.4, 7], [2.7, 15.6, 7], [0.3, 14.6, 7], 'liso', CREMA2);
  cuad([0.3, 14.6, 2.5], [2.7, 15.6, 2.5], [2.7, 15.6, 7], [0.3, 14.6, 7], 'concreto', TEJA);
  pano('izq', 2.5, 7, 14.4, 14.6, 0.3, 'liso', CREMA2);
  pano('der', 2.5, 7, 14.4, 15.6, 2.7, 'liso', CREMA2);

  // dark curved skylight in front of the gable
  const n = 8, sx0 = 6.1, sx1 = 9.7;
  const arco = k => 14.45 + 0.75 * Math.sin(Math.PI * k / n);
  for (let k = 0; k < n; k++) {
    const a = sx0 + (sx1 - sx0) * k / n, b = sx0 + (sx1 - sx0) * (k + 1) / n;
    const ya = arco(k), yb = arco(k + 1);
    cuad([a, 14.38, 1.2], [b, 14.38, 1.2], [b, yb, 1.2], [a, ya, 1.2], 'vidrio', 0x37332f);
    cuad([a, ya, 1.2], [b, yb, 1.2], [b, yb, 3.2], [a, ya, 3.2], 'metal', 0x4a3c34);
  }

  // chimneys with sloped caps and dark vents
  const chimenea = (x0, x1, y0, y1, z0, z1) => {
    caja(x0, x1, y0, y1, z0, z1, 'liso', CREMA);
    pano('frente', x0 + 0.15, x1 - 0.15, y1 - 0.42, y1 - 0.2, z0 - 0.015, 'liso', NEGRO);
    pano('der', z0 + 0.15, z1 - 0.15, y1 - 0.42, y1 - 0.2, x1 + 0.015, 'liso', NEGRO);
    cuad([x0, y1, z0], [x1, y1, z0], [x1, y1 + 0.35, z0], [x0, y1 + 0.05, z0], 'liso', CREMA);
    cuad([x0, y1, z1], [x1, y1, z1], [x1, y1 + 0.35, z1], [x0, y1 + 0.05, z1], 'liso', CREMA);
    cuad([x0, y1 + 0.05, z0], [x1, y1 + 0.35, z0], [x1, y1 + 0.35, z1], [x0, y1 + 0.05, z1], 'liso', CREMA2);
    pano('der', z0, z1, y1, y1 + 0.35, x1, 'liso', CREMA);
  };
  chimenea(10.0, 10.8, 14.3, 16.7, 3.6, 4.6);
  chimenea(11.7, 12.5, 13.1, 17.0, 9.6, 10.6);
  chimenea(9.8, 11.4, 13.1, 16.6, 13.5, 14.6);

  // attic storeys set back from the terraces
  caja(1.5, 12.2, TOP, 15.5, 9, 18, 'liso', CREMA);
  techo(1.5, 12.2, 9, 18, 15.51, 'concreto', TEJA);
  ventana('der', 11.4, 16.8, 13.4, 15.1, 12.2, w(4));
  caja(1.5, 12.2, TOP, 15.6, 25.5, 35, 'liso', CREMA);
  inclinado(1.5, 12.2, 15.6, 25.5, 16.8, 30.25, 'concreto', TEJA);
  inclinado(1.5, 12.2, 16.8, 30.25, 15.6, 35, 'concreto', TEJA);
  for (const x of [1.5, 12.2]) {
    cuad([x, 15.6, 25.5], [x, 15.6, 35], [x, 16.8, 30.3], [x, 16.8, 30.2], 'liso', CREMA2);
  }
  ventana('der', 26.5, 33.5, 13.5, 15.1, 12.2, w(5));
  ventana('fondo', 3, 10.7, 13.5, 15.1, 35, w(5));

  // terrace parapets and railings
  caja(12.6, 13.7, TOP, 13.5, 7, 7.15, 'liso', CREMA2);
  caja(13.55, 13.7, TOP, 13.5, 7.15, 19, 'liso', CREMA2);
  caja(13.55, 13.7, TOP, 13.5, 24, 37.3, 'liso', CREMA2);
  caja(0, 13.55, TOP, 13.5, 37.15, 37.3, 'liso', CREMA2);
  caja(0, 0.15, TOP, 13.8, 7, 19, 'liso', CREMA2);
  caja(0, 0.15, TOP, 13.8, 24, 37.15, 'liso', CREMA2);
  baranda('frente', 12.65, 13.65, 13.5, 7.08, { alto: 0.6, color: MADERA, cada: 0.18 });
  baranda('der', 7.1, 18.9, 13.5, 13.62, { alto: 0.6, color: MADERA, cada: 0.25 });
  baranda('der', 24.1, 37.1, 13.5, 13.62, { alto: 0.6, color: MADERA, cada: 0.25 });
}
