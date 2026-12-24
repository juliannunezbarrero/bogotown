export const medidas = { ancho: 5.2, fondo: 11.4, alto: 5.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xc4252c, ROJO2 = 0xa81e26, BLANCO = 0xe4e4e0, GRIS = 0x92969b;
  const OSC = 0x34373b, VID = 0x35424c, CONC = 0xb0aca2;
  const yS = 4.6, yT = 5.7, yD = 5.4;

  // ---------- Canopy, following the oblique lot outline ----------
  const P = [[0.03, 0.04], [4.24, 0.14], [5.11, 11.28], [0.03, 11.03]];
  const Q = [[0.19, 0.2], [4.09, 0.3], [4.93, 11.11], [0.19, 10.87]];
  // solid core, tucked inside the fascia
  caja(0.2, 4.08, yS + 0.02, yD - 0.02, 0.32, 10.85, 'metal', 0xc9cac8);
  for (let i = 0; i < 4; i++) {
    const a = P[i], b = P[(i + 1) % 4], c = Q[i], d = Q[(i + 1) % 4];
    const col = i === 0 || i === 2 ? ROJO : ROJO2;
    // red fascia with a thin pale edge at the bottom
    cuad([a[0], yS + 0.07, a[1]], [b[0], yS + 0.07, b[1]], [b[0], yT, b[1]], [a[0], yT, a[1]], 'liso', col);
    cuad([a[0], yS, a[1]], [b[0], yS, b[1]], [b[0], yS + 0.07, b[1]], [a[0], yS + 0.07, a[1]], 'liso', 0xd8d5d0);
    // coping and inner face of the parapet
    cuad([a[0], yT, a[1]], [b[0], yT, b[1]], [d[0], yT, d[1]], [c[0], yT, c[1]], 'metal', 0xb23a3c);
    cuad([c[0], yD, c[1]], [d[0], yD, d[1]], [d[0], yT, d[1]], [c[0], yT, c[1]], 'metal', 0xa9aaa8);
  }
  // soffit and roof deck
  cuad([P[0][0], yS, P[0][1]], [P[1][0], yS, P[1][1]], [P[2][0], yS, P[2][1]], [P[3][0], yS, P[3][1]], 'liso', BLANCO);
  cuad([Q[0][0], yD, Q[0][1]], [Q[1][0], yD, Q[1][1]], [Q[2][0], yD, Q[2][1]], [Q[3][0], yD, Q[3][1]], 'metal', 0xb4b5b2);
  // roof sheet ribs
  for (let i = 0; i < 10; i++) {
    const z = 1 + i * 1.03;
    caja(0.22, 4.06, yD - 0.02, yD + 0.05, z, z + 0.06, 'metal', 0x9da09f);
  }
  // recessed-looking soffit lights and panel joints
  for (let i = 0; i < 4; i++) {
    const z = 1.2 + i * 2.2;
    caja(0.75, 1.2, yS - 0.05, yS + 0.03, z, z + 0.45, 'liso', 0xfafaf2);
    caja(3.1, 3.55, yS - 0.05, yS + 0.03, z, z + 0.45, 'liso', 0xfafaf2);
  }
  for (let i = 0; i < 7; i++) {
    const x = 0.5 + i * 0.55;
    caja(x, x + 0.02, yS - 0.01, yS + 0.02, 0.35, 9.35, 'liso', 0xbfc0bd);
  }

  // ---------- Pump island ----------
  caja(1.5, 2.8, 0, 0.17, 0.9, 8.6, 'concreto', CONC);
  caja(1.46, 2.84, 0, 0.1, 0.86, 8.64, 'liso', 0xd8d5ca);

  // ---------- Two thick round columns ----------
  const columna = (cx, cz, r, y0, y1, mat, col, n) => {
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const x0 = cx + r * Math.cos(a), z0 = cz + r * Math.sin(a);
      const x1 = cx + r * Math.cos(b), z1 = cz + r * Math.sin(b);
      cuad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], mat, col);
    }
  };
  for (const z of [2.9, 7.2]) {
    columna(2.15, z, 0.36, 0.15, yS + 0.01, 'liso', GRIS, 16);
    columna(2.15, z, 0.39, 0.15, 0.5, 'liso', 0x6f7377, 16);
    columna(2.15, z, 0.39, yS - 0.12, yS + 0.01, 'liso', 0xb3b6b8, 16);
  }

  // ---------- Fuel dispensers ----------
  const surtidor = (z) => {
    const x0 = 1.72, x1 = 2.58, z1 = z + 0.62;
    caja(x0, x1, 0.15, 1.15, z, z1, 'metal', 0xc2a672);
    caja(x0 + 0.04, x1 - 0.04, 1.15, 1.95, z + 0.03, z1 - 0.03, 'liso', 0xd9d3c4);
    caja(x0 - 0.03, x1 + 0.03, 1.95, 2.17, z - 0.02, z1 + 0.02, 'liso', ROJO);
    ventana('frente', x0 + 0.13, x1 - 0.13, 1.3, 1.82, z + 0.03, {vidrio: VID, marco: 0x55585a, grosor: 0.05, saliente: 0.03});
    ventana('izq', z + 0.12, z1 - 0.12, 1.3, 1.82, x0 + 0.04, {vidrio: VID, marco: 0x55585a, grosor: 0.05, saliente: 0.03});
    ventana('der', z + 0.12, z1 - 0.12, 1.3, 1.82, x1 - 0.04, {vidrio: VID, marco: 0x55585a, grosor: 0.05, saliente: 0.03});
    // nozzles and hoses on both service sides
    for (let k = 0; k < 2; k++) {
      const h = z + 0.12 + k * 0.28;
      caja(x0 - 0.09, x0 + 0.02, 0.8, 1.08, h, h + 0.1, 'liso', 0x25272a);
      caja(x1 - 0.02, x1 + 0.09, 0.8, 1.08, h, h + 0.1, 'liso', 0x25272a);
      caja(x0 - 0.05, x0 + 0.01, 0.3, 0.82, h + 0.03, h + 0.07, 'liso', 0x17181a);
      caja(x1 - 0.01, x1 + 0.05, 0.3, 0.82, h + 0.03, h + 0.07, 'liso', 0x17181a);
    }
  };
  surtidor(1.65);
  surtidor(4.7);

  // white bollards and grey waste bin at the island ends
  for (const x of [1.64, 2.66]) {
    columna(x, 1.06, 0.09, 0.1, 1.1, 'liso', 0xe9e9e6, 8);
    caja(x - 0.065, x + 0.065, 1.03, 1.1, 0.995, 1.125, 'liso', 0xe9e9e6);
    columna(x, 8.4, 0.09, 0.1, 1.1, 'liso', 0xe9e9e6, 8);
    caja(x - 0.065, x + 0.065, 1.03, 1.1, 8.335, 8.465, 'liso', 0xe9e9e6);
  }
  caja(1.9, 2.4, 0.15, 0.95, 3.6, 4.05, 'liso', 0x74797b);
  caja(1.87, 2.43, 0.95, 1.03, 3.57, 4.08, 'liso', 0x505558);

  // ---------- Lubrication shop beneath the rear of the canopy ----------
  const zf = 9.45, xr = 4.92;
  caja(0.1, xr, 0, yS + 0.01, zf, 10.95, 'liso', OSC);
  caja(0.1, xr, 0, 0.22, zf - 0.05, zf + 0.05, 'concreto', 0x77766f);
  // dark sign band
  caja(0.1, xr, 3.3, 4.3, zf - 0.13, zf + 0.02, 'liso', 0x25282c);
  aviso('frente', 0.2, 2.15, 3.45, 4.15, zf - 0.15, 'Havoline', {fondo: 0x25282c, tinta: 0xe6c52e});
  aviso('frente', 2.5, 4.82, 3.6, 4.1, zf - 0.15, 'CENTRO DE LUBRICACION', {fondo: 0xd9d5d2, tinta: 0x7a2730});
  caja(2.22, 2.42, 3.3, 4.3, zf - 0.16, zf - 0.1, 'liso', 0xd8b92c);
  aviso('frente', 0.25, 2.0, 2.65, 3.2, zf - 0.03, 'MONTALLANTAS ALINEACION', {fondo: 0x2c2f33, tinta: 0xe8e8e4});
  aviso('frente', 2.65, 4.75, 2.8, 3.2, zf - 0.03, 'LUBRICACION', {fondo: 0x1d1f22, tinta: 0xf0eee6});
  // glazed shopfront and entrance
  ventana('frente', 0.25, 2.05, 0.28, 2.55, zf, {vidrio: VID, marco: 0x8b8f92, nx: 3, ny: 2});
  ventana('frente', 2.3, 3.3, 0.22, 2.65, zf, {vidrio: VID, marco: 0x8b8f92, nx: 2});
  ventana('frente', 3.45, 4.8, 0.28, 2.65, zf, {vidrio: VID, marco: 0x8b8f92, nx: 2, ny: 2});
  // yellow and black safety stripes on the bay jamb
  for (let i = 0; i < 8; i++) {
    caja(2.12, 2.24, 0.22 + i * 0.3, 0.52 + i * 0.3, zf - 0.04, zf + 0.02, 'liso', i % 2 ? 0x202224 : 0xd9b72b);
  }
  // plain sides and simple service rear
  pano('izq', 9.5, 10.9, 0.05, 1.1, 0.085, 'liso', 0x8d2b2e);
  pano('der', 9.5, 10.9, 0.05, 1.1, xr + 0.015, 'liso', 0x8d2b2e);
  pano('fondo', 0.5, 1.45, 0.05, 2.2, 10.97, 'metal', 0x777c80);
  ventana('fondo', 2.2, 4.2, 2.2, 3.1, 10.95, {vidrio: VID, marco: 0x8b8f92, nx: 3});
}
