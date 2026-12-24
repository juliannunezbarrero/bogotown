export const medidas = { ancho: 13.0, fondo: 25.5, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13, D = 25.5, R = 6;
  const BLANCO = 0xdcdcd8, GRIS = 0xb9b8b2, AZUL = 0x1f5c9e, AZULOSC = 0x24407c;
  const ROJO = 0xb23a2c, NEGRO = 0x1d1f22, DURAZNO = 0xdba584, AMAR = 0xf0d773;
  const MORADO = 0x65356f, LONA = 0xd6d7da;

  // ---------- Massing: shed with a real recessed workshop bay ----------
  caja(0, W, 0, 5.1, R, D, 'concreto', GRIS);
  caja(0, 2.4, 0, 4.1, 0, R, 'liso', BLANCO);
  caja(7.5, W, 0, 4.1, 0, R, 'liso', BLANCO);
  caja(0, W, 4.1, 5.1, 0, R, 'liso', BLANCO);
  caja(0, W, 5.1, 5.6, 0, 0.3, 'liso', BLANCO);

  // ---------- Low gabled corrugated roof ----------
  const zr = 13, yr = 6.8, ye = 5.2;
  const TEJA = 0xa98078, TEJA2 = 0x8f6a64;
  cuad([0, ye, 0.3], [W, ye, 0.3], [W, yr, zr], [0, yr, zr], 'metal', TEJA);
  cuad([0, ye, D], [W, ye, D], [W, yr, zr], [0, yr, zr], 'metal', TEJA);
  for (let i = 0; i < 26; i++) {
    const x = 0.2 + i * 0.5;
    cuad([x, ye + 0.02, 0.3], [x + 0.1, ye + 0.02, 0.3], [x + 0.1, yr + 0.02, zr], [x, yr + 0.02, zr], 'metal', TEJA2);
    cuad([x, ye + 0.02, D], [x + 0.1, ye + 0.02, D], [x + 0.1, yr + 0.02, zr], [x, yr + 0.02, zr], 'metal', TEJA2);
  }
  // translucent roof sheets
  for (const x of [2.8, 6.3, 9.8]) {
    const a = 0.25, b = 0.75, h = yr - ye;
    cuad([x, ye + h * a + 0.03, 0.3 + (zr - 0.3) * a], [x + 0.9, ye + h * a + 0.03, 0.3 + (zr - 0.3) * a],
         [x + 0.9, ye + h * b + 0.03, 0.3 + (zr - 0.3) * b], [x, ye + h * b + 0.03, 0.3 + (zr - 0.3) * b], 'liso', 0xc9cdc8);
    cuad([x, ye + h * a + 0.03, D + (zr - D) * a], [x + 0.9, ye + h * a + 0.03, D + (zr - D) * a],
         [x + 0.9, ye + h * b + 0.03, D + (zr - D) * b], [x, ye + h * b + 0.03, D + (zr - D) * b], 'liso', 0xc9cdc8);
  }
  caja(0, W, 6.72, 6.9, zr - 0.18, zr + 0.18, 'metal', TEJA2);
  // gable ends
  for (const x of [0, W]) {
    cuad([x, 5.05, 0.3], [x, 5.05, zr], [x, yr, zr], [x, ye, 0.3], 'concreto', GRIS);
    cuad([x, 5.05, D], [x, 5.05, zr], [x, yr, zr], [x, ye, D], 'concreto', GRIS);
  }
  cuad([0, 5.05, D], [W, 5.05, D], [W, ye, D], [0, ye, D], 'concreto', GRIS);

  // ---------- Painted end pilasters ----------
  const pilastra = (a, b) => {
    caja(a, b, 0, 1.1, -0.06, 0, 'liso', ROJO);
    caja(a, b, 1.1, 1.5, -0.06, 0, 'liso', AZULOSC);
    caja(a, b, 1.5, 4.1, -0.06, 0, 'liso', BLANCO);
  };
  pilastra(0, 0.5);
  pilastra(12.45, W);
  aviso('frente', 0.08, 0.38, 2.85, 3.1, -0.08, '5', {fondo: 0xd9cf3c, tinta: 0x222222});
  // slim columns either side of the open bay
  caja(2.18, 2.42, 0, 4.1, -0.08, 0, 'liso', 0xe6e6e2);
  caja(7.48, 7.8, 0, 4.1, -0.08, 0, 'liso', 0xe6e6e2);

  // ---------- Slatted gate (left) ----------
  pano('frente', 0.5, 2.18, 0, 4.1, -0.01, 'liso', 0x4a504f);
  ventana('frente', 0.55, 2.15, 0.1, 4.0, -0.02, {vidrio: 0x36413f, marco: 0xa9aea8, grosor: 0.09, saliente: 0.07});
  const nl = 17;
  for (let i = 0; i < nl; i++) {
    const y = 0.2 + i * 0.22;
    caja(0.62, 2.08, y, y + 0.125, -0.07, -0.01, 'metal', 0xc3c8c2);
  }
  caja(0.62, 0.68, 0.1, 4.0, -0.08, -0.01, 'metal', 0xa9aea8);
  caja(2.02, 2.08, 0.1, 4.0, -0.08, -0.01, 'metal', 0xa9aea8);
  caja(0.66, 0.98, 1.95, 2.1, -0.1, -0.01, 'metal', 0xd8d8d4);

  // ---------- Open workshop bay ----------
  techo(2.4, 7.5, 0, R, 0.03, 'liso', 0x1f62b4);
  for (const x of [3.7, 6.0]) techo(x, x + 0.1, 0.5, R - 0.2, 0.045, 'liso', 0xd4b545);
  techo(2.4, 7.5, 0.02, 0.14, 0.045, 'liso', 0xb8b6ae);
  pano('frente', 2.4, 7.5, 0, 4.1, R - 0.02, 'liso', 0x303236);
  pano('izq', 0.05, R, 0, 4.1, 7.48, 'liso', 0x8d8f90);
  pano('der', 0.05, R, 0, 4.1, 2.42, 'liso', 0x8d8f90);
  caja(2.4, 7.5, 2.45, 2.7, R - 0.25, R, 'liso', 0xb4b5b3);
  caja(4.0, 4.2, 0, 2.45, R - 0.2, R, 'liso', 0xb4b5b3);
  ventana('frente', 2.6, 3.8, 1.0, 2.3, R - 0.04, {vidrio: 0x3d4a52, marco: 0xa5a8a8, nx: 2});
  ventana('frente', 4.4, 7.2, 0.9, 2.3, R - 0.04, {vidrio: 0x2f3a42, marco: 0x85898b, nx: 4});
  ventana('frente', 2.55, 3.2, 2.9, 3.8, R - 0.04, {vidrio: 0x66757c, marco: 0xb5b8b8, nx: 2, ny: 2});
  aviso('frente', 3.4, 7.1, 2.8, 3.9, R - 0.06, 'NEXEN TIRE', {fondo: 0x2b1c30, tinta: 0xe2dfe4});
  // roof beams and hanging lamps in the bay
  for (const z of [1.6, 3.6]) caja(2.4, 7.5, 3.9, 4.1, z, z + 0.14, 'metal', 0x606468);
  for (const x of [4.6, 5.6]) {
    caja(x - 0.02, x + 0.02, 3.7, 3.95, 1.63, 1.67, 'metal', NEGRO);
    caja(x - 0.17, x + 0.17, 3.5, 3.7, 1.48, 1.82, 'metal', 0xb9bcbc);
  }
  // small poster beside the entrance
  caja(2.42, 2.85, 0, 1.45, 0.35, 0.6, 'liso', 0x4d565b);
  aviso('frente', 2.44, 2.83, 1.45, 2.35, 0.45, 'OFERTA', {fondo: 0xc9ddc4, tinta: 0x2f7d46});
  pano('fondo', 2.44, 2.83, 1.45, 2.35, 0.46, 'liso', 0xc9ddc4);

  // ---------- Printed roller shutter (right) ----------
  const s0 = 7.8, s1 = 12.45;
  pano('frente', s0, s1, 0, 4.1, -0.015, 'liso', LONA);
  // green landscape corner
  cuad([11.2, 3.6, -0.025], [s1, 3.6, -0.025], [s1, 2.75, -0.025], [11.9, 3.0, -0.025], 'liso', 0x8ba05a);
  // grey diagonal and purple panel
  cuad([10.45, 2.5, -0.025], [10.95, 3.1, -0.025], [10.3, 0.0, -0.025], [9.75, 0.0, -0.025], 'liso', 0xb0afb6);
  cuad([s0, 2.5, -0.03], [10.5, 2.5, -0.03], [9.75, 0, -0.03], [s0, 0, -0.03], 'liso', MORADO);
  // tyre standing on its tread mark
  cuad([10.75, 1.7, -0.028], [12.0, 1.7, -0.028], [11.75, 0.45, -0.028], [10.45, 0.45, -0.028], 'liso', 0x77757a);
  cuad([11.2, 1.7, -0.034], [11.35, 1.7, -0.034], [11.65, 0.45, -0.034], [11.5, 0.45, -0.034], 'liso', 0xd2c48c);
  cuad([10.6, 1.95, -0.04], [10.6, 2.8, -0.04], [12.35, 2.8, -0.04], [12.35, 1.95, -0.04], 'liso', 0x3b3c40);
  cuad([10.6, 2.8, -0.04], [10.8, 3.05, -0.04], [12.15, 3.05, -0.04], [12.35, 2.8, -0.04], 'liso', 0x3b3c40);
  cuad([10.6, 1.95, -0.04], [10.8, 1.65, -0.04], [12.15, 1.65, -0.04], [12.35, 1.95, -0.04], 'liso', 0x3b3c40);
  for (let i = 0; i < 6; i++) {
    const x = 10.85 + i * 0.25;
    pano('frente', x, x + 0.04, 1.72, 2.98, -0.048, 'liso', 0x77797d);
  }
  // shutter ribs
  for (let i = 1; i < 18; i++) {
    const y = i * 0.2;
    pano('frente', s0, s1, y, y + 0.014, -0.052, 'liso', 0x9c9ba2);
  }
  // shutter lettering
  aviso('frente', 7.85, 8.55, 3.62, 4.02, -0.06, 'Oil', {fondo: 0xd9502f, tinta: AMAR});
  aviso('frente', 8.55, 11.6, 3.62, 4.02, -0.06, "Filter's Motos", {fondo: AZULOSC, tinta: 0xffffff});
  aviso('frente', 11.6, s1, 3.62, 4.02, -0.06, 'MOTO', {fondo: AZULOSC, tinta: 0xc8d8ee});
  aviso('frente', 8.2, 10.5, 2.8, 3.08, -0.06, 'NEXEN TIRE', {fondo: LONA, tinta: 0x4b3b55});
  aviso('frente', 8.2, 10.4, 2.57, 2.76, -0.06, 'POR LA COMPRA DE 4 LLANTAS', {fondo: LONA, tinta: 0x55505c});
  aviso('frente', 8.2, 10.05, 2.05, 2.42, -0.06, 'GRATIS', {fondo: MORADO, tinta: 0xffffff});
  aviso('frente', 8.2, 10.05, 1.74, 2.04, -0.06, 'MONTAJE', {fondo: MORADO, tinta: 0xffffff});
  aviso('frente', 8.2, 10.0, 1.46, 1.73, -0.06, 'Y BALANCEO', {fondo: MORADO, tinta: 0xffffff});
  aviso('frente', 10.0, s1, 0.04, 0.44, -0.06, "OilFilter's  www.oilfilters.com.co", {fondo: AZULOSC, tinta: 0xf0e6c0});
  caja(s0, s1, 0, 0.04, -0.07, 0, 'metal', 0x8c8f92);

  // ---------- Full-width projecting sign ----------
  const zs = -0.35, zt = -0.37;
  caja(0, W, 4.1, 5.6, zs, 0, 'liso', AZUL);
  pano('frente', 0, 1.25, 4.5, 5.6, zs - 0.01, 'liso', DURAZNO);
  pano('izq', zs, 0, 4.5, 5.6, 0, 'liso', DURAZNO);
  caja(0, W, 5.58, 5.63, zs - 0.02, 0.02, 'metal', 0x3d6da5);
  caja(0, W, 4.07, 4.12, zs - 0.02, 0, 'metal', 0x18457c);
  aviso('frente', 0.3, 1.24, 4.68, 5.4, zt, 'Oil', {fondo: DURAZNO, tinta: 0xf4e08a});
  aviso('frente', 1.27, 3.4, 4.68, 5.4, zt, "Filter's", {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 3.5, 5.4, 4.68, 5.0, zt, 'Más Kilómetros', {fondo: AZUL, tinta: 0xe8eef6});
  aviso('frente', 6.2, 8.3, 5.02, 5.42, zt, 'EXPERTOS', {fondo: AZUL, tinta: 0xeee07a});
  aviso('frente', 6.2, 8.3, 4.66, 5.02, zt, 'EN SERVICIO', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 10.8, 11.85, 4.78, 5.16, zt, 'Mobil', {fondo: AZUL, tinta: 0xc6dcf3});
  // vehicle pictograms: motorcycle, car, truck
  const ic = 0xc6dcf3;
  const rueda = (x, y, r) => cuad([x - r, y, zt - 0.01], [x, y + r, zt - 0.01], [x + r, y, zt - 0.01], [x, y - r, zt - 0.01], 'liso', ic);
  rueda(8.58, 4.84, 0.1); rueda(8.92, 4.84, 0.1);
  cuad([8.58, 4.86, zt], [8.65, 5.03, zt], [8.87, 5.0, zt], [8.92, 4.86, zt], 'liso', ic);
  pano('frente', 9.1, 9.72, 4.84, 4.97, zt, 'liso', ic);
  cuad([9.2, 4.97, zt], [9.3, 5.1, zt], [9.52, 5.1, zt], [9.62, 4.97, zt], 'liso', ic);
  rueda(9.24, 4.83, 0.07); rueda(9.58, 4.83, 0.07);
  pano('frente', 9.85, 10.35, 4.84, 5.18, zt, 'liso', ic);
  pano('frente', 10.38, 10.6, 4.84, 5.06, zt, 'liso', ic);
  rueda(9.98, 4.82, 0.08); rueda(10.46, 4.82, 0.08);
  // round brand mark on the right
  rueda(12.4, 5.0, 0.2);
  aviso('frente', 12.05, 12.75, 4.62, 4.78, zt, 'NEXEN', {fondo: AZUL, tinta: ic});
  // services strip
  const serv = [
    [0.35, 2.35, 'CAMBIO DE ACEITE'], [2.65, 5.35, 'ALINEACIÓN Y BALANCEO'],
    [5.8, 6.9, 'LLANTAS'], [7.25, 9.3, 'MECÁNICA EXPRESS'],
    [9.65, 11.1, 'NITRÓGENO'], [11.45, 12.75, 'BATERÍAS']
  ];
  serv.forEach((s, i) => {
    aviso('frente', s[0], s[1], 4.18, 4.44, zt, s[2], {fondo: AZUL, tinta: 0xffffff});
    if (i < serv.length - 1) {
      const m = (s[1] + serv[i + 1][0]) / 2;
      pano('frente', m - 0.015, m + 0.015, 4.18, 4.44, zt, 'liso', 0xe4ecf5);
    }
  });
  // floodlights on top of the sign
  for (const x of [2.35, 7.0]) {
    caja(x - 0.03, x + 0.03, 5.6, 5.7, -0.22, -0.16, 'metal', NEGRO);
    caja(x - 0.16, x + 0.16, 5.68, 5.9, -0.32, -0.08, 'metal', NEGRO);
  }

  // ---------- Party walls: blank with shallow structural piers ----------
  for (let i = 0; i < 5; i++) {
    const z = R + 0.2 + i * 4.7;
    pano('izq', z, z + 0.3, 0, 5.1, -0, 'concreto', 0xa5a49e);
    pano('der', z, z + 0.3, 0, 5.1, W, 'concreto', 0xa5a49e);
  }

  // ---------- Rear facade (inferred) ----------
  rejilla(0.6, 12.4, 3.0, 4.3, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.3, a1 - 0.3, y0, y1, D - 0.07, {vidrio: 0x4c5a62, marco: 0x8b8f90, nx: 3, saliente: 0.06});
  });
  pano('fondo', 5.6, 7.0, 0, 2.3, D, 'metal', 0x70777a);
}
