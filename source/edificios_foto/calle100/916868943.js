export const medidas = { ancho: 13.4, fondo: 14.1, alto: 10.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.9, ZF = 0.2, ZR = 2.8, ZC = 9, ZB = 13.9;
  const blanco = 0xdedcd4, blanco2 = 0xc9c7bf, teja = 0x303238, junta = 0x25272c;
  const borde = 0x24262a, vid = 0x3b4a54, marco = 0xf0eee8, zoc = 0x77736c, madera = 0x4e3626;
  const YE = 3, YC = 9.4, YB = 6.2;
  const k = (YC - YE) / (ZC - ZF);
  const R = z => YE + (z - ZF) * k;            // front slope
  const kb = (YB - YC) / (ZB - ZC);
  const Q = z => YC + (z - ZC) * kb;           // rear slope
  const T = 0.12;

  // ---------- ground floor volumes ----------
  caja(0, 6.2, 0, YE, ZF, ZR, 'liso', blanco);
  caja(9.7, W, 0, YE, ZF, ZR, 'liso', blanco);
  caja(0, W, 0, YE, ZR, ZB, 'liso', blanco);

  // ---------- upper body under the roof ----------
  for (const x of [0, W]) {
    cuad([x, 2.9, ZF], [x, 2.9, ZC], [x, YC, ZC], [x, YE, ZF], 'liso', blanco);
    cuad([x, 2.9, ZC], [x, 2.9, ZB], [x, YB, ZB], [x, YC, ZC], 'liso', blanco);
  }
  for (const x of [6.2, 9.7])
    cuad([x, 2.9, ZF], [x, 2.9, ZR], [x, R(ZR), ZR], [x, YE, ZF], 'liso', blanco);
  pano('frente', 6.2, 9.7, 2.9, R(ZR) + T, ZR, 'liso', blanco);
  pano('fondo', 0, W, 2.9, YB + T, ZB, 'liso', blanco);

  // ---------- steep dark roof ----------
  inclinado(0, 6.2, YE + T, ZF, R(ZR) + T, ZR, 'liso', teja);
  inclinado(9.7, W, YE + T, ZF, R(ZR) + T, ZR, 'liso', teja);
  inclinado(0, W, R(ZR) + T, ZR, YC + T, ZC, 'liso', teja);
  inclinado(0, W, YC + T, ZC, YB + T, ZB, 'liso', teja);
  // tile courses
  for (let i = 1; i < 22; i++) {
    const z = ZF + i * 0.4, y = R(z) + T + 0.015, y2 = R(z + 0.05) + T + 0.015;
    if (z < ZR) {
      inclinado(0, 6.2, y, z, y2, z + 0.05, 'liso', junta);
      inclinado(9.7, W, y, z, y2, z + 0.05, 'liso', junta);
    } else inclinado(0, W, y, z, y2, z + 0.05, 'liso', junta);
  }
  for (let i = 1; i < 12; i++) {
    const z = ZC + i * 0.4;
    inclinado(0, W, Q(z) + T + 0.015, z, Q(z + 0.05) + T + 0.015, z + 0.05, 'liso', junta);
  }
  // dark verges along both gables
  for (const x of [0, W]) {
    const e = x === 0 ? 0 : W + 0.015;
    cuad([e, YE - 0.18, ZF], [e, YC - 0.18, ZC], [e, YC + T, ZC], [e, YE + T, ZF], 'liso', borde);
    cuad([e, YC - 0.18, ZC], [e, YB - 0.18, ZB], [e, YB + T, ZB], [e, YC + T, ZC], 'liso', borde);
  }
  // eaves, ridge and gutters
  caja(0, 6.2, YE - 0.12, YE + T, 0.03, ZF + 0.03, 'liso', borde);
  caja(9.7, W, YE - 0.12, YE + T, 0.03, ZF + 0.03, 'liso', borde);
  caja(6.2, 9.7, R(ZR) - 0.1, R(ZR) + T, ZR - 0.17, ZR + 0.03, 'liso', borde);
  caja(0, W, YB - 0.1, YB + T, ZB - 0.03, ZB + 0.12, 'liso', borde);
  caja(0, W, YC + 0.02, YC + 0.2, ZC - 0.12, ZC + 0.12, 'liso', borde);

  // ---------- white box dormers stepping up the slope ----------
  const buhardilla = (x0, x1, z, top, nx) => {
    const zb = ZF + (top - YE) / k + 0.1, base = R(z);
    caja(x0, x1, base - 0.15, top, z, zb, 'liso', blanco);
    caja(x0 - 0.08, x1 + 0.08, top, top + 0.1, z - 0.1, zb, 'liso', blanco2);
    ventana('frente', x0 + 0.22, x1 - 0.22, base + 0.4, top - 0.2, z, {vidrio: vid, marco, nx, ny: 1});
  };
  buhardilla(0.9, 3.0, 1.9, 6.0, 2);
  buhardilla(3.8, 5.7, 1.9, 6.0, 2);
  buhardilla(10.2, 12.4, 1.9, 6.0, 2);
  buhardilla(2.1, 3.9, 5.4, 8.5, 2);
  buhardilla(9.0, 10.8, 5.4, 8.5, 2);

  // ---------- skylights lying on the slope ----------
  const claraboya = (x0, x1, z0, z1) => {
    const a = T + 0.04, b = T + 0.07;
    inclinado(x0 - 0.08, x1 + 0.08, R(z0 - 0.08) + a, z0 - 0.08, R(z1 + 0.08) + a, z1 + 0.08, 'metal', 0xb9bcbe);
    inclinado(x0, x1, R(z0) + b, z0, R(z1) + b, z1, 'vidrio', 0x9fb2bd);
  };
  claraboya(6.6, 7.4, 4.2, 5.4);
  claraboya(8.0, 8.8, 4.2, 5.4);
  claraboya(5.2, 6.0, 6.2, 7.3);
  claraboya(11.5, 12.2, 6.2, 7.3);

  // ---------- chimneys ----------
  caja(6.6, 7.8, 8.4, 10.05, 8.5, 9.5, 'liso', blanco);
  caja(6.5, 7.9, 10.05, 10.2, 8.4, 9.6, 'liso', borde);
  caja(0.5, 1.3, 7.6, 9.75, 9.6, 10.4, 'liso', blanco);
  caja(0.42, 1.38, 9.75, 9.87, 9.52, 10.48, 'liso', borde);

  // ---------- front, ground floor ----------
  caja(0, 6.2, 0, 0.35, 0.14, ZF, 'concreto', zoc);
  ventana('frente', 0.6, 2.8, 0.85, 2.45, ZF, {vidrio: vid, marco, nx: 3, ny: 1});
  ventana('frente', 3.5, 5.7, 0.85, 2.45, ZF, {vidrio: vid, marco, nx: 3, ny: 1});
  caja(0.5, 2.9, 0.72, 0.82, 0.08, ZF, 'liso', blanco2);
  caja(3.4, 5.8, 0.72, 0.82, 0.08, ZF, 'liso', blanco2);
  // garage door
  caja(10.0, 12.6, 0, 2.4, 0.15, ZF, 'metal', 0x4a4d50);
  for (let i = 1; i < 6; i++)
    pano('frente', 10.05, 12.55, i * 0.4, i * 0.4 + 0.04, 0.135, 'metal', 0x2c2e31);
  // recessed entrance
  caja(6.2, 9.7, 0, 0.15, 1.5, ZR, 'concreto', 0x9a958b);
  caja(7.1, 8.1, 0.15, 2.35, ZR - 0.06, ZR, 'liso', madera);
  caja(7.9, 7.98, 1.15, 1.35, ZR - 0.11, ZR - 0.06, 'metal', 0xc0c0c0);
  ventana('frente', 8.3, 9.3, 0.4, 2.35, ZR, {vidrio: vid, marco, nx: 1, ny: 2});
  caja(6.2, 9.7, 2.55, 2.7, 1.5, ZR, 'liso', borde);
  ventana('frente', 6.8, 9.1, 3.1, 4.4, ZR, {vidrio: vid, marco, nx: 3, ny: 1});

  // ---------- right gable: white wall, windows and balcony ----------
  ventana('der', 1.2, 2.6, 0.9, 2.3, W, {vidrio: vid, marco, nx: 2, ny: 1});
  ventana('der', 4.4, 6.4, 0.9, 2.3, W, {vidrio: vid, marco, nx: 2, ny: 1});
  ventana('der', 8.0, 10.0, 0.9, 2.3, W, {vidrio: vid, marco, nx: 2, ny: 1});
  ventana('der', 11.4, 13.0, 0.9, 2.3, W, {vidrio: vid, marco, nx: 2, ny: 1});
  ventana('der', 4.6, 6.2, 3.7, 5.1, W, {vidrio: vid, marco, nx: 2, ny: 1});
  ventana('der', 7.6, 10.2, 3.5, 5.3, W, {vidrio: vid, marco, nx: 3, ny: 1});
  ventana('der', 11.4, 13.0, 3.7, 5.1, W, {vidrio: vid, marco, nx: 2, ny: 1});
  ventana('der', 8.0, 10.2, 6.1, 8.0, W, {vidrio: vid, marco, nx: 2, ny: 1});
  caja(W, 13.14, 5.75, 5.95, 7.6, 10.6, 'liso', blanco2);
  baranda('der', 7.65, 10.55, 5.95, 13.08, {alto: 0.9, color: 0x3a3d40, cada: 0.25});
  caja(W, 13.0, 2.85, 3.0, 3.0, 13.6, 'liso', blanco2);

  // ---------- left gable ----------
  ventana('izq', 4.6, 6.2, 0.9, 2.3, 0, {vidrio: vid, marco, nx: 2, ny: 1, saliente: 0.02});
  ventana('izq', 8.4, 10.0, 0.9, 2.3, 0, {vidrio: vid, marco, nx: 2, ny: 1, saliente: 0.02});
  ventana('izq', 5.4, 7.0, 3.7, 5.1, 0, {vidrio: vid, marco, nx: 2, ny: 1, saliente: 0.02});
  ventana('izq', 8.6, 10.2, 3.7, 5.1, 0, {vidrio: vid, marco, nx: 2, ny: 1, saliente: 0.02});
  ventana('izq', 8.3, 9.7, 6.4, 7.8, 0, {vidrio: vid, marco, nx: 2, ny: 1, saliente: 0.02});

  // ---------- back ----------
  rejilla(0.5, 12.4, 0.2, 5.9, 4, 2, (a0, a1, y0, y1, i, j) => {
    if (i === 1 && y0 < 2)
      ventana('fondo', a0, a1, 0.15, 2.4, ZB, {vidrio: vid, marco, nx: 2, ny: 1});
    else
      ventana('fondo', a0, a1, y0 + 0.1, y1 - 0.1, ZB, {vidrio: vid, marco, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0.6});
  caja(0, W, 2.9, 3.05, ZB, ZB + 0.08, 'liso', blanco2);
}
