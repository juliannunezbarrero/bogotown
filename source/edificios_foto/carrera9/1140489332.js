export const medidas = { ancho: 13.0, fondo: 16.8, alto: 8.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e2dc, CREMA = 0xcfc8b6, MADERA = 0x3b2a23, MADERA2 = 0x4a352b;
  const GRIS = 0x9a9890, OSCURO = 0x2a2826, VIDRIO = 0x3a444a, AZUL = 0x1f5796;
  const TEJA_ALTA = [0xa9795c, 0xb58a6b, 0x966450, 0xc09a7c, 0x8a5a47];
  const TEJA_BAJA = [0x8f4a3b, 0x7c3d33, 0xa05a47, 0x86473c, 0x6d382f];

  // Clay tile slope: base plane plus ribs split into overlapping courses
  function tejas(x0, x1, ya, za, yb, zb, filas, pal){
    inclinado(x0, x1, ya, za, yb, zb, 'liso', pal[4]);
    const n = Math.round((x1 - x0) / 0.24), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, b = a + w * 0.84, m = (a + b) / 2;
      for (let j = 0; j < filas; j++) {
        const t0 = j / filas, t1 = (j + 1) / filas;
        const y0 = ya + (yb - ya) * t0, y1 = ya + (yb - ya) * t1;
        const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
        const c = pal[(i * 7 + j * 3 + i * j) % pal.length];
        cuad([a, y0, z0], [m, y0 + 0.11, z0], [m, y1 + 0.07, z1], [a, y1, z1], 'liso', c);
        cuad([m, y0 + 0.11, z0], [b, y0, z0], [b, y1, z1], [m, y1 + 0.07, z1], 'liso', c);
      }
    }
  }

  // ---------- MASSING ----------
  caja(0.1, 13.0, 0, 3.3, 0.35, 10.6, 'liso', BLANCO);
  caja(3.4, 11.7, 0, 3.3, 10.6, 15.4, 'liso', BLANCO);
  techo(3.95, 13.0, 8.0, 10.6, 3.32, 'concreto', GRIS);
  techo(3.4, 11.7, 10.6, 15.4, 3.32, 'concreto', GRIS);
  caja(3.8, 11.9, 3.3, 5.5, 1.3, 8.0, 'liso', BLANCO);
  caja(0.25, 3.4, 0, 7.3, 7.5, 16.7, 'liso', BLANCO);

  // ---------- GROUND FLOOR FRONT ----------
  const pilares = [[0.02, 0.3], [3.2, 3.65], [6.5, 7.4], [8.5, 8.95], [12.85, 13.0]];
  for (const q of pilares) caja(q[0], q[1], 0, 2.65, 0, 0.35, 'liso', BLANCO);
  caja(0.02, 13.0, 2.65, 3.3, 0, 0.35, 'liso', BLANCO);

  // Bakery
  caja(0.3, 3.2, 0, 0.12, 0.05, 0.35, 'concreto', 0xb5b1a8);
  ventana('frente', 0.3, 3.2, 0.12, 2.6, 0.35, {vidrio: VIDRIO, marco: 0x55585a, nx: 3, ny: 1});
  pano('frente', 2.75, 3.12, 0.2, 1.5, 0.27, 'liso', AZUL);
  caja(0.02, 3.3, 2.5, 2.9, -0.55, 0, 'liso', 0xd9d6cd);
  caja(0.02, 3.4, 2.88, 3.72, -0.8, -0.5, 'liso', 0x173f6e);
  aviso('frente', 0.06, 3.36, 2.93, 3.67, -0.82, 'HOJALDRES & POSTRES', {fondo: AZUL, tinta: 0xf2f4f6});
  caja(0.02, 3.4, 3.2, 3.32, -0.5, 0, 'liso', GRIS);
  // Projecting left side wall with its mural
  caja(0.02, 0.17, 0, 2.9, -1.45, 0, 'liso', BLANCO);
  aviso('der', -1.35, -0.2, 0.9, 2.15, 0.19, 'MERENGON', {fondo: 0xe9e6c8, tinta: 0x27408f});

  // Tailor shop
  caja(3.65, 6.5, 0, 0.4, 0.05, 0.35, 'liso', BLANCO);
  ventana('frente', 3.65, 6.5, 0.4, 2.6, 0.35, {vidrio: VIDRIO, marco: MADERA, grosor: 0.1, nx: 2, ny: 1});
  caja(3.62, 6.55, 2.55, 2.92, -0.1, 0, 'liso', 0x8f8d86);
  aviso('frente', 3.64, 6.53, 2.57, 2.9, -0.12, 'ARREGLO DE CALZADO Y MALETAS', {fondo: 0xa19f97, tinta: 0x24211f});
  caja(3.6, 7.0, 2.95, 3.62, -0.88, -0.7, 'liso', 0xaaa89f);
  aviso('frente', 3.63, 6.97, 2.98, 3.59, -0.9, 'SASTRERIA', {fondo: 0xb9b8ae, tinta: 0x2c4a3c});

  // Wooden entrance door
  caja(7.4, 8.5, 0, 2.65, 0.25, 0.35, 'liso', MADERA);
  for (let i = 0; i < 6; i++) {
    const a = 7.44 + i * 0.176;
    caja(a, a + 0.14, 0.05, 2.6, 0.21, 0.25, 'liso', MADERA2);
  }
  aviso('frente', 7.75, 8.1, 2.8, 2.95, -0.02, '107-13', {fondo: 0x26382c, tinta: 0xe8e8e0});

  // Garage door: four leaves, raised panels, small high panes
  caja(8.95, 12.85, 0, 2.65, 0.22, 0.35, 'liso', MADERA);
  rejilla(8.98, 12.82, 0.05, 2.62, 4, 1, (a0, a1) => {
    caja(a0 + 0.02, a1 - 0.02, 0.05, 2.62, 0.18, 0.22, 'liso', 0x46322a);
    rejilla(a0 + 0.07, a1 - 0.07, 0.12, 2.15, 3, 6, (b0, b1, y0, y1) => {
      caja(b0, b1, y0, y1, 0.15, 0.18, 'liso', 0x523b31);
    }, {margenX: 0.03, margenY: 0.03});
    rejilla(a0 + 0.07, a1 - 0.07, 2.25, 2.52, 4, 1, (b0, b1, y0, y1) => {
      pano('frente', b0, b1, y0, y1, 0.17, 'vidrio', 0x1d2226);
    }, {margenX: 0.025, margenY: 0.01});
  }, {margenX: 0, margenY: 0});
  aviso('frente', 9.12, 9.9, 1.95, 2.5, 0.13, 'SE VENDE', {fondo: 0xf0eeea, tinta: 0xb3262a});
  aviso('frente', 12.0, 12.3, 1.75, 2.15, 0.13, 'P', {fondo: 0xe6e2d2, tinta: 0x4a4238});
  caja(9.7, 11.9, 2.74, 3.06, -0.06, 0, 'liso', 0xb8b79a);
  aviso('frente', 9.72, 11.88, 2.76, 3.04, -0.08, 'Restaurante', {fondo: 0xc6c6a8, tinta: 0x4c6b3c});

  // ---------- LOWER TILE ROOF ----------
  caja(3.55, 13.0, 3.24, 3.3, -0.6, 0, 'liso', 0xc9c4b8);
  for (let i = 0; i < 12; i++) {
    const a = 3.75 + i * 0.81;
    caja(a, a + 0.1, 3.1, 3.24, -0.55, 0, 'liso', MADERA);
  }
  caja(3.55, 13.0, 3.2, 3.36, -0.72, -0.6, 'metal', 0xd8d8d4);
  caja(12.86, 12.94, 0, 3.22, -0.08, 0, 'metal', 0xd8d8d4);
  tejas(3.55, 13.0, 3.36, -0.66, 4.02, 1.3, 4, TEJA_BAJA);
  caja(3.8, 13.0, 3.3, 3.98, 1.3, 1.5, 'liso', BLANCO);
  for (const x of [3.55, 12.99])
    cuad([x, 3.28, -0.6], [x, 3.38, -0.6], [x, 4.0, 1.3], [x, 3.28, 1.3], 'liso', BLANCO);

  // ---------- UPPER FLOOR FRONT ----------
  pano('frente', 3.8, 11.9, 3.95, 5.15, 1.28, 'liso', 0x40342d);
  const tramos = [[3.98, 5.22, 2], [5.34, 7.2, 3], [7.36, 9.42, 3], [9.58, 11.62, 3]];
  for (const t of tramos)
    ventana('frente', t[0], t[1], 4.12, 5.08, 1.27, {vidrio: 0x5b6058, marco: MADERA, grosor: 0.06, nx: t[2], ny: 1});
  for (const x of [3.8, 5.22, 7.2, 9.42, 11.66])
    caja(x, x + 0.14, 3.95, 5.2, 1.08, 1.3, 'liso', x === 7.2 || x === 9.42 ? 0xb9b2a2 : MADERA);
  // Security bars
  caja(3.85, 11.75, 4.08, 4.12, 1.1, 1.3, 'metal', OSCURO);
  caja(3.85, 11.75, 4.58, 4.61, 1.1, 1.14, 'metal', OSCURO);
  caja(3.85, 11.75, 5.06, 5.1, 1.1, 1.3, 'metal', OSCURO);
  for (let i = 0; i < 60; i++) {
    const a = 3.95 + i * 0.13;
    pano('frente', a, a + 0.022, 4.08, 5.1, 1.11, 'metal', OSCURO);
  }
  aviso('frente', 6.25, 6.85, 4.72, 5.08, 1.07, 'SE VENDE', {fondo: 0xf0eeea, tinta: 0xb3262a});
  // Header beam and rafter tails
  caja(3.8, 11.9, 5.12, 5.42, 1.04, 1.3, 'liso', CREMA);
  for (let i = 0; i < 14; i++) {
    const a = 3.9 + i * 0.6;
    caja(a, a + 0.09, 5.2, 5.32, 0.78, 1.04, 'liso', MADERA);
  }

  // ---------- UPPER GABLE ROOF ----------
  tejas(3.7, 12.1, 5.32, 0.7, 6.9, 4.6, 9, TEJA_ALTA);
  tejas(3.7, 12.1, 5.32, 8.5, 6.9, 4.6, 3, TEJA_ALTA);
  caja(3.7, 12.1, 6.86, 7.02, 4.5, 4.7, 'liso', 0x9c6b54);
  for (const x of [3.8, 11.9]) {
    cuad([x, 5.45, 1.3], [x, 5.55, 1.3], [x, 6.88, 4.6], [x, 5.45, 4.6], 'liso', BLANCO);
    cuad([x, 5.45, 8.0], [x, 5.51, 8.0], [x, 6.88, 4.6], [x, 5.45, 4.6], 'liso', BLANCO);
  }
  // Skylight
  caja(8.9, 10.2, 6.4, 7.06, 3.9, 4.75, 'liso', 0x8c8a84);
  techo(8.95, 10.15, 3.95, 4.7, 7.08, 'vidrio', 0x8c979c);
  // Rooftop restaurant sign
  caja(5.25, 5.7, 5.5, 7.1, 4.4, 4.75, 'liso', 0xc4bca6);
  caja(4.65, 6.3, 7.0, 7.78, 4.42, 4.68, 'liso', 0x6d6048);
  aviso('frente', 4.69, 6.26, 7.04, 7.74, 4.4, 'Restaurante', {fondo: 0xc9bd97, tinta: 0x4a4030});
  caja(5.2, 5.7, 7.7, 8.05, 4.75, 5.2, 'liso', OSCURO);
  caja(5.25, 5.65, 6.7, 7.7, 4.75, 5.15, 'liso', GRIS);

  // ---------- CORRUGATED ROOF OVER THE BAKERY ----------
  inclinado(0.1, 3.8, 3.32, -0.45, 4.8, 7.5, 'metal', 0x9b9a94);
  for (let i = 0; i < 18; i++) {
    const a = 0.12 + i * 0.204, b = a + 0.12, m = a + 0.06;
    cuad([a, 3.33, -0.45], [m, 3.39, -0.45], [m, 4.87, 7.5], [a, 4.81, 7.5], 'liso', 0xb3b1a9);
    cuad([m, 3.39, -0.45], [b, 3.33, -0.45], [b, 4.81, 7.5], [m, 4.87, 7.5], 'liso', 0x8c8a83);
  }
  for (const x of [0.1, 3.79])
    cuad([x, 3.25, -0.45], [x, 3.32, -0.45], [x, 4.8, 7.5], [x, 3.25, 7.5], 'liso', BLANCO);

  // ---------- REAR LEFT WHITE BLOCK ----------
  ventana('frente', 0.75, 2.5, 5.0, 5.4, 7.5, {vidrio: 0x23282b, marco: 0x6b6660, nx: 3, ny: 1});
  ventana('frente', 1.95, 2.2, 6.1, 6.5, 7.5, {vidrio: 0x23282b, marco: 0x6b6660, grosor: 0.04});
  techo(0.25, 3.4, 7.5, 16.7, 7.32, 'concreto', 0x9a9489);
  tejas(0.22, 3.42, 7.28, 7.4, 7.46, 8.1, 1, TEJA_BAJA);
  caja(0.25, 3.4, 7.3, 7.44, 8.0, 8.12, 'liso', BLANCO);
  // Chimney
  caja(3.4, 3.92, 3.3, 8.1, 7.45, 8.05, 'concreto', 0x8e8d88);
  caja(3.35, 3.97, 8.1, 8.22, 7.4, 8.1, 'concreto', 0x75746f);
  // Water tanks on their stand
  caja(0.85, 1.15, 7.3, 7.85, 9.1, 9.5, 'concreto', GRIS);
  caja(2.15, 2.45, 7.3, 7.85, 9.1, 9.5, 'concreto', GRIS);
  caja(0.55, 2.75, 7.83, 7.95, 8.9, 9.7, 'liso', 0x4a4038);
  for (const cx of [1.0, 2.3]) {
    const cz = 9.3, N = 10;
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + ca * 0.29, 7.94, cz + sa * 0.29], [cx + cb * 0.29, 7.94, cz + sb * 0.29],
           [cx + cb * 0.38, 8.6, cz + sb * 0.38], [cx + ca * 0.38, 8.6, cz + sa * 0.38], 'liso', 0x25282b);
      cuad([cx + ca * 0.38, 8.6, cz + sa * 0.38], [cx + cb * 0.38, 8.6, cz + sb * 0.38],
           [cx + cb * 0.1, 8.7, cz + sb * 0.1], [cx + ca * 0.1, 8.7, cz + sa * 0.1], 'liso', 0x303438);
    }
    techo(cx - 0.1, cx + 0.1, cz - 0.1, cz + 0.1, 8.7, 'liso', 0x303438);
  }

  // ---------- BACK (inferred) ----------
  rejilla(4.1, 11.6, 4.1, 5.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 8.0, {vidrio: VIDRIO, marco: 0x6b6660, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.02});
  rejilla(5.6, 11.5, 1.0, 2.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 15.4, {vidrio: VIDRIO, marco: 0x6b6660, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.02});
  caja(4.1, 5.0, 0, 2.2, 15.4, 15.45, 'liso', MADERA2);
  for (const y of [1.0, 3.6, 5.6])
    ventana('fondo', 1.0, 2.6, y, y + 1.1, 16.7, {vidrio: VIDRIO, marco: 0x6b6660, saliente: 0.05, nx: 2, ny: 1});
  // Parapet around the rear flat roof
  caja(3.4, 11.7, 3.3, 3.6, 15.25, 15.4, 'liso', BLANCO);
  caja(11.55, 11.7, 3.3, 3.6, 10.6, 15.25, 'liso', BLANCO);
  caja(12.85, 13.0, 3.3, 3.6, 1.5, 10.6, 'liso', BLANCO);
}
