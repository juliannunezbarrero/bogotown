export const medidas = { ancho: 9.0, fondo: 23.8, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e3de, BLANCO2 = 0xd3d2cc, LADRILLO = 0x9a5a44, TEJA = 0xa9674c, TEJA2 = 0xb9795c;
  const GRIS = 0x8b8c8a, GRIS2 = 0x9b9c99, HIERRO = 0x1c1d1e, SETO = 0x2b3426, VIDRIO = 0x39434a, MARCO = 0xe8e8e4;

  // sloped roof with raised ribs (clay tiles or corrugated sheets)
  const cubierta = (x0, x1, y0, z0, y1, z1, paso, h, mat, c1, c2) => {
    inclinado(x0, x1, y0, z0, y1, z1, mat, c1);
    const n = Math.max(1, Math.round((x1 - x0) / paso)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + w * 0.12, b = x0 + (i + 1) * w - w * 0.12;
      const m0 = a + (b - a) * 0.3, m1 = b - (b - a) * 0.3;
      cuad([a, y0, z0], [m0, y0 + h, z0], [m0, y1 + h, z1], [a, y1, z1], mat, c2);
      cuad([m0, y0 + h, z0], [m1, y0 + h, z0], [m1, y1 + h, z1], [m0, y1 + h, z1], mat, c2);
      cuad([m1, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m1, y1 + h, z1], mat, c2);
      cuad([a, y0, z0], [b, y0, z0], [m1, y0 + h, z0], [m0, y0 + h, z0], mat, c1);
    }
  };

  // ---------- FRONT LEFT: white wall on the street line, low volume behind ----------
  caja(0.1, 4.6, 0, 2.5, 0, 6.5, 'concreto', BLANCO);
  caja(0.1, 4.6, 0, 0.22, -0.03, 0, 'concreto', 0xa9a8a2);
  caja(0.1, 4.6, 2.22, 2.36, -0.08, 0, 'liso', BLANCO);
  caja(0.1, 4.6, 2.36, 2.5, -0.18, 0, 'liso', BLANCO2);

  // grilled opening with dark foliage behind
  ventana('frente', 0.65, 3.65, 0.95, 2.02, 0, {vidrio: SETO, marco: HIERRO, grosor: 0.04, saliente: 0.04});
  for (let i = 0; i <= 20; i++) {
    const x = 0.7 + i * 0.145;
    caja(x - 0.011, x + 0.011, 0.95, 2.02, -0.075, -0.05, 'metal', HIERRO);
  }
  for (const y of [1.08, 1.48, 1.88]) caja(0.65, 3.65, y - 0.015, y + 0.015, -0.08, 0, 'metal', HIERRO);

  // clay tile coping
  cubierta(0.1, 4.2, 2.5, -0.32, 2.98, 0.75, 0.23, 0.075, 'liso', TEJA, TEJA2);
  cuad([0.1, 2.5, -0.32], [4.2, 2.5, -0.32], [4.2, 2.5, 0], [0.1, 2.5, 0], 'liso', BLANCO2);
  cuad([0.1, 2.5, -0.32], [0.1, 2.98, 0.75], [0.1, 2.5, 0.75], [0.1, 2.5, 0.2], 'liso', BLANCO);
  caja(0.1, 4.2, 2.93, 3.07, 0.68, 0.86, 'liso', TEJA);

  // end pier with its own tiled cap
  caja(4.16, 4.6, 0, 2.95, -0.06, 0.8, 'concreto', BLANCO);
  caja(4.1, 4.6, 2.95, 3.03, -0.14, 0.86, 'liso', BLANCO2);
  cubierta(4.1, 4.6, 3.03, -0.16, 3.2, 0.86, 0.25, 0.06, 'liso', TEJA, TEJA2);
  cuad([4.1, 3.03, -0.16], [4.1, 3.2, 0.86], [4.1, 3.03, 0.86], [4.1, 3.03, 0.3], 'liso', TEJA);
  cuad([4.6, 3.03, -0.16], [4.6, 3.2, 0.86], [4.6, 3.03, 0.86], [4.6, 3.03, 0.3], 'liso', TEJA);
  cuad([4.1, 3.03, 0.86], [4.6, 3.03, 0.86], [4.6, 3.2, 0.86], [4.1, 3.2, 0.86], 'liso', TEJA);

  // grey corrugated roof of the low volume, rising to the house
  cubierta(0.1, 4.6, 2.9, 0.8, 3.65, 6.5, 0.25, 0.045, 'concreto', GRIS, GRIS2);
  for (const x of [0.1, 4.6])
    cuad([x, 2.5, 0.8], [x, 2.9, 0.8], [x, 3.65, 6.5], [x, 2.5, 6.5], 'concreto', BLANCO);

  // ---------- FRONT RIGHT: set-back garden wall with arched opening ----------
  const zm = 4.4, zt = 4.62, ax0 = 5.45, ax1 = 8.05, ay = 0.75, yr = 1.25, fl = 0.72, hm = 2.35;
  caja(4.6, 9, 0, ay, zm, zt, 'concreto', BLANCO);
  caja(4.6, ax0, ay, hm, zm, zt, 'concreto', BLANCO);
  caja(ax1, 9, ay, hm, zm, zt, 'concreto', BLANCO);
  const arco = x => {
    const t = (x - (ax0 + ax1) / 2) / ((ax1 - ax0) / 2);
    return yr + fl * Math.sqrt(Math.max(0, 1 - t * t));
  };
  const NA = 20;
  for (let i = 0; i < NA; i++) {
    const a = ax0 + (ax1 - ax0) * i / NA, b = ax0 + (ax1 - ax0) * (i + 1) / NA;
    const ya = arco(a), yb = arco(b);
    for (const z of [zm, zt]) cuad([a, ya, z], [b, yb, z], [b, hm, z], [a, hm, z], 'concreto', BLANCO);
    cuad([a, ya, zm], [b, yb, zm], [b, yb, zt], [a, ya, zt], 'concreto', BLANCO2);
    cuad([a, ya - 0.05, zm + 0.05], [b, yb - 0.05, zm + 0.05], [b, yb, zm + 0.05], [a, ya, zm + 0.05], 'metal', HIERRO);
    cuad([a, ya - 0.2, zm + 0.05], [b, yb - 0.2, zm + 0.05], [b, yb - 0.17, zm + 0.05], [a, ya - 0.17, zm + 0.05], 'metal', HIERRO);
  }
  pano('frente', ax0, ax1, ay, yr + fl, zm + 0.13, 'vidrio', SETO);
  for (let i = 1; i < 18; i++) {
    const x = ax0 + (ax1 - ax0) * i / 18;
    caja(x - 0.011, x + 0.011, ay, arco(x), zm + 0.04, zm + 0.065, 'metal', HIERRO);
  }
  for (const y of [0.83, 1.22]) caja(ax0, ax1, y - 0.015, y + 0.015, zm + 0.035, zm + 0.07, 'metal', HIERRO);

  // tiled coping, sloping to both sides
  caja(4.6, 9, hm, hm + 0.08, zm - 0.1, zt + 0.1, 'liso', BLANCO2);
  cubierta(4.6, 9, hm + 0.08, zm - 0.22, hm + 0.36, zm + 0.11, 0.23, 0.07, 'liso', TEJA, TEJA2);
  cubierta(4.6, 9, hm + 0.36, zm + 0.11, hm + 0.08, zt + 0.22, 0.23, 0.07, 'liso', TEJA, TEJA2);
  caja(4.6, 9, hm + 0.32, hm + 0.45, zm + 0.04, zm + 0.18, 'liso', TEJA);
  cuad([9, hm + 0.08, zm - 0.22], [9, hm + 0.36, zm + 0.11], [9, hm + 0.08, zt + 0.22], [9, hm + 0.08, zm + 0.11], 'liso', TEJA);

  // patio floor and party wall
  caja(4.6, 9, 0, 0.06, zt, 5.5, 'concreto', 0x8f8c84);
  caja(8.88, 9, 0, hm, zt, 5.5, 'concreto', BLANCO);

  // ground floor behind the patio, with sloped grey roof
  caja(4.6, 9, 0, 2.8, 5.5, 6.5, 'concreto', BLANCO);
  ventana('frente', 6.3, 8.5, 0.95, 2.3, 5.5, {vidrio: VIDRIO, marco: MARCO, nx: 4});
  caja(5.05, 5.95, 0.06, 2.2, 5.45, 5.5, 'liso', 0x5b3c2a);
  caja(4.6, 9, 2.68, 2.9, 5.15, 5.5, 'liso', MARCO);
  cubierta(4.6, 9, 2.9, 5.12, 3.55, 6.5, 0.25, 0.045, 'concreto', GRIS, GRIS2);
  for (const x of [4.6, 9])
    cuad([x, 2.8, 5.5], [x, 2.9, 5.15], [x, 3.55, 6.5], [x, 2.8, 6.5], 'concreto', BLANCO);

  // ---------- MAIN TWO-STOREY HOUSE ----------
  caja(0.1, 9, 0, 5.6, 6.5, 15.0, 'concreto', BLANCO2);
  caja(0.1, 9, 3.4, 5.3, 6.42, 6.5, 'ladrillo', LADRILLO);
  caja(0.1, 9, 5.3, 5.6, 6.1, 6.5, 'liso', MARCO);
  caja(0.1, 9, 5.52, 5.62, 6.0, 6.12, 'metal', 0xb5b7b6);

  // upper windows with white security bars and sill
  const ventanaAlta = (a, b, n) => {
    ventana('frente', a, b, 4.1, 5.2, 6.42, {vidrio: VIDRIO, marco: MARCO, grosor: 0.08, nx: n});
    caja(a - 0.12, b + 0.12, 3.98, 4.1, 6.28, 6.42, 'liso', MARCO);
    const k = Math.round((b - a) / 0.16);
    for (let i = 1; i < k; i++) {
      const x = a + (b - a) * i / k;
      caja(x - 0.01, x + 0.01, 4.1, 5.2, 6.32, 6.345, 'metal', MARCO);
    }
    for (const y of [4.4, 4.85]) caja(a, b, y - 0.012, y + 0.012, 6.32, 6.42, 'metal', MARCO);
  };
  ventanaAlta(0.9, 2.3, 2);
  ventanaAlta(5.7, 8.4, 4);

  // gabled corrugated roof
  const zr = 10.6, yr2 = 6.68;
  cubierta(0.1, 9, 5.62, 6.0, yr2, zr, 0.25, 0.05, 'concreto', GRIS, GRIS2);
  cubierta(0.1, 9, yr2, zr, 5.6, 15.05, 0.25, 0.05, 'concreto', GRIS, GRIS2);
  caja(0.1, 9, yr2 - 0.05, yr2 + 0.1, zr - 0.13, zr + 0.13, 'concreto', 0x7c7d7b);
  for (const x of [0.1, 9])
    cuad([x, 5.6, 6.05], [x, yr2, zr], [x, 5.6, 15.0], [x, 5.6, zr], 'concreto', BLANCO2);

  // rear face of the main house
  ventana('fondo', 0.9, 2.6, 3.9, 5.1, 15.0, {vidrio: VIDRIO, marco: MARCO, nx: 3});
  ventana('fondo', 3.2, 4.6, 3.9, 5.1, 15.0, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  ventana('fondo', 0.8, 3.0, 0.3, 2.3, 15.0, {vidrio: VIDRIO, marco: MARCO, nx: 3});

  // ---------- REAR WING ----------
  caja(5.2, 9, 0, 4.9, 15.0, 23.65, 'concreto', BLANCO2);
  cubierta(5.2, 9, 5.45, 15.0, 4.95, 23.7, 0.25, 0.045, 'concreto', GRIS, GRIS2);
  for (const x of [5.2, 9])
    cuad([x, 4.9, 15.0], [x, 5.45, 15.0], [x, 4.95, 23.65], [x, 4.9, 23.65], 'concreto', BLANCO2);
  caja(5.2, 9, 4.75, 4.95, 23.65, 23.72, 'liso', MARCO);
  for (let k = 0; k < 3; k++) {
    const z = 16.2 + k * 2.6;
    ventana('izq', z, z + 1.5, 3.5, 4.5, 5.2, {vidrio: VIDRIO, marco: MARCO, nx: 2});
    ventana('izq', z, z + 1.5, 0.9, 2.2, 5.2, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  }
  ventana('fondo', 6.1, 8.1, 3.4, 4.5, 23.65, {vidrio: VIDRIO, marco: MARCO, nx: 3});
  ventana('fondo', 6.1, 8.1, 0.9, 2.2, 23.65, {vidrio: VIDRIO, marco: MARCO, nx: 3});
}
